import { useEffect, useMemo, useRef, useState } from "react";

type UseInvitationDeadlineCountdownOptions = {
  deadline?: string | null;
  enabled?: boolean;
  onExpire?: () => void;
};

function parseDeadline(deadline?: string | null) {
  if (!deadline) return null;

  const timestamp = new Date(deadline).getTime();
  return Number.isNaN(timestamp) ? null : timestamp;
}

function formatRemainingTime(milliseconds: number) {
  const totalSeconds = Math.max(0, Math.floor(milliseconds / 1000));
  const days = Math.floor(totalSeconds / 86_400);
  const hours = Math.floor((totalSeconds % 86_400) / 3_600);
  const minutes = Math.floor((totalSeconds % 3_600) / 60);
  const seconds = totalSeconds % 60;

  const time = [hours, minutes, seconds]
    .map((value) => String(value).padStart(2, "0"))
    .join(":");

  return days > 0 ? `${days}d ${time}` : time;
}

export function useInvitationDeadlineCountdown({
  deadline,
  enabled = true,
  onExpire,
}: UseInvitationDeadlineCountdownOptions) {
  const deadlineTime = useMemo(() => parseDeadline(deadline), [deadline]);
  const [now, setNow] = useState(() => Date.now());
  const expiredDeadlineRef = useRef<number | null>(null);

  useEffect(() => {
    if (!enabled || deadlineTime == null) {
      expiredDeadlineRef.current = null;
      return;
    }

    expiredDeadlineRef.current = null;

    const intervalId = window.setInterval(() => {
      setNow(Date.now());
    }, 1000);

    return () => window.clearInterval(intervalId);
  }, [deadlineTime, enabled]);

  const remainingMs =
    enabled && deadlineTime != null ? Math.max(deadlineTime - now, 0) : 0;

  useEffect(() => {
    if (!enabled || deadlineTime == null) {
      expiredDeadlineRef.current = null;
      return;
    }

    // Countdown is only for the UI. When it reaches zero, FE refetches so BE
    // validates by server time and persists the authoritative invitation status.
    if (remainingMs === 0 && expiredDeadlineRef.current !== deadlineTime) {
      expiredDeadlineRef.current = deadlineTime;
      onExpire?.();
    }
  }, [deadlineTime, enabled, onExpire, remainingMs]);

  return {
    isExpired: enabled && deadlineTime != null && remainingMs === 0,
    label: formatRemainingTime(remainingMs),
    remainingMs,
  };
}
