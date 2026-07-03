import { useCallback } from "react";
import { useQueryClient } from "@tanstack/react-query";

import { applicationApi } from "@/services/applicationApi";
import { notificationApi } from "@/services/notificationApi";

export function useMarkJobPostApplicationNotificationsRead(jobPostId: number) {
  const queryClient = useQueryClient();

  return useCallback(async () => {
    if (!jobPostId) return;

    const [applications, notifications] = await Promise.all([
      applicationApi.getJobPostApplications(jobPostId),
      notificationApi.getMyNotifications(),
    ]);
    const applicationIds = new Set(
      applications
        .map((application) => application.applicationId)
        .filter((applicationId): applicationId is number =>
          typeof applicationId === "number",
        ),
    );
    const unreadApplicationNotifications = notifications.filter(
      (notification) =>
        !notification.isRead &&
        notification.referenceType === "APPLICATION" &&
        typeof notification.referenceId === "number" &&
        applicationIds.has(notification.referenceId),
    );

    if (!unreadApplicationNotifications.length) return;

    await Promise.all(
      unreadApplicationNotifications.map((notification) =>
        notificationApi.markAsRead(notification.notificationId),
      ),
    );
    await Promise.all([
      queryClient.invalidateQueries({ queryKey: ["notifications", "my"] }),
      queryClient.invalidateQueries({ queryKey: ["my-job-posts"] }),
    ]);
  }, [jobPostId, queryClient]);
}
