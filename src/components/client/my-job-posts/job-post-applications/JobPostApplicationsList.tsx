import type {
  ExpertApplicationResponse,
  JobPostBasicInfo,
} from "@/types/application.type";

import ApplicationsFeedback from "./ApplicationsFeedback";
import JobPostApplicationItem from "./JobPostApplicationItem";
import type {
  ApplicationsTab,
  UnlockApplicationHandler,
} from "./jobPostApplications.types";
import { getApplicationKey } from "../../../../utils/jobPostApplications.utils";

type JobPostApplicationsListProps = {
  jobPost: JobPostBasicInfo;
  applications: ExpertApplicationResponse[];
  activeTab: ApplicationsTab;
  isLoading: boolean;
  isError: boolean;
  isReadOnly: boolean;
  invitedApplicationIds: Set<number>;
  isCheckingInvitations: boolean;
  onRetry: () => void;
  onUnlock: UnlockApplicationHandler;
};

/**
 * Điều phối trạng thái query và render danh sách application.
 */
function JobPostApplicationsList({
  jobPost,
  applications,
  activeTab,
  isLoading,
  isError,
  isReadOnly,
  invitedApplicationIds,
  isCheckingInvitations,
  onRetry,
  onUnlock,
}: JobPostApplicationsListProps) {
  if (isLoading) {
    return <ApplicationsFeedback status="loading" />;
  }

  if (isError) {
    return <ApplicationsFeedback status="error" onRetry={onRetry} />;
  }

  if (applications.length === 0) {
    return <ApplicationsFeedback status="empty" activeTab={activeTab} />;
  }

  return (
    <div className="space-y-4">
      {applications.map((application, index) => (
        <JobPostApplicationItem
          key={getApplicationKey(application, index)}
          jobPost={jobPost}
          application={application}
          isReadOnly={isReadOnly}
          isInvited={
            application.applicationId != null &&
            invitedApplicationIds.has(application.applicationId)
          }
          isCheckingInvitation={isCheckingInvitations}
          onUnlock={onUnlock}
        />
      ))}
    </div>
  );
}

export default JobPostApplicationsList;
