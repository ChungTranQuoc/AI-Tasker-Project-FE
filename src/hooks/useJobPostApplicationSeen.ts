import { useCallback, useEffect, useMemo, useState } from "react";
import { useSelector } from "react-redux";

import {
  getJobPostApplicationSeenStorageKey,
  getSeenApplicationCount,
  JOB_POST_APPLICATION_SEEN_EVENT,
  markJobPostApplicationsSeen,
} from "@/lib/jobPostApplicationSeen";
import type { RootState } from "@/redux/store";

export function useJobPostApplicationSeen(
  jobPostId: number,
  applicationCount: number,
) {
  const userId = useSelector(
    (state: RootState) => state.currentUser?.userId ?? null,
  );
  const storageKey = useMemo(
    () => getJobPostApplicationSeenStorageKey(userId),
    [userId],
  );
  const [, setSeenVersion] = useState(0);
  const seenCount = getSeenApplicationCount(userId, jobPostId);

  const syncSeenCount = useCallback(() => {
    setSeenVersion((current) => current + 1);
  }, []);

  useEffect(() => {
    const handleStorage = (event: StorageEvent) => {
      if (event.key === storageKey) {
        syncSeenCount();
      }
    };

    const handleSeenChange = (event: Event) => {
      const detail = (event as CustomEvent<{ storageKey?: string }>).detail;

      if (!detail?.storageKey || detail.storageKey === storageKey) {
        syncSeenCount();
      }
    };

    window.addEventListener("storage", handleStorage);
    window.addEventListener(
      JOB_POST_APPLICATION_SEEN_EVENT,
      handleSeenChange,
    );

    return () => {
      window.removeEventListener("storage", handleStorage);
      window.removeEventListener(
        JOB_POST_APPLICATION_SEEN_EVENT,
        handleSeenChange,
      );
    };
  }, [storageKey, syncSeenCount]);

  const markSeen = useCallback(() => {
    markJobPostApplicationsSeen(userId, jobPostId, applicationCount);
    syncSeenCount();
  }, [applicationCount, jobPostId, syncSeenCount, userId]);

  return {
    markSeen,
    seenCount,
    unseenCount: Math.max(applicationCount - seenCount, 0),
  };
}
