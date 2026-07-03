export const JOB_POST_APPLICATION_SEEN_EVENT =
  "job-post-application-seen-change";

type SeenCounts = Record<string, number>;

const STORAGE_PREFIX = "ai-tasker:job-post-application-seen";

export function getJobPostApplicationSeenStorageKey(userId?: number | null) {
  return `${STORAGE_PREFIX}:${userId ?? "anonymous"}`;
}

function readSeenCounts(storageKey: string): SeenCounts {
  if (typeof window === "undefined") return {};

  try {
    const rawValue = window.localStorage.getItem(storageKey);
    if (!rawValue) return {};

    const parsedValue = JSON.parse(rawValue) as unknown;
    if (!parsedValue || typeof parsedValue !== "object") return {};

    return Object.entries(parsedValue as Record<string, unknown>).reduce(
      (counts, [key, value]) => {
        const numericValue = Number(value);

        if (Number.isFinite(numericValue) && numericValue >= 0) {
          counts[key] = numericValue;
        }

        return counts;
      },
      {} as SeenCounts,
    );
  } catch {
    return {};
  }
}

function writeSeenCounts(storageKey: string, counts: SeenCounts) {
  if (typeof window === "undefined") return;

  window.localStorage.setItem(storageKey, JSON.stringify(counts));
  window.dispatchEvent(
    new CustomEvent(JOB_POST_APPLICATION_SEEN_EVENT, {
      detail: { storageKey },
    }),
  );
}

export function getSeenApplicationCount(
  userId: number | null | undefined,
  jobPostId: number,
) {
  const storageKey = getJobPostApplicationSeenStorageKey(userId);
  return readSeenCounts(storageKey)[String(jobPostId)] ?? 0;
}

export function markJobPostApplicationsSeen(
  userId: number | null | undefined,
  jobPostId: number,
  applicationCount: number,
) {
  const storageKey = getJobPostApplicationSeenStorageKey(userId);
  const counts = readSeenCounts(storageKey);
  const key = String(jobPostId);
  const nextCount = Math.max(counts[key] ?? 0, applicationCount);

  counts[key] = nextCount;
  writeSeenCounts(storageKey, counts);

  return nextCount;
}

export function getUnseenApplicationCount(
  userId: number | null | undefined,
  jobPostId: number,
  applicationCount: number,
) {
  return Math.max(
    applicationCount - getSeenApplicationCount(userId, jobPostId),
    0,
  );
}
