import { useParams } from "react-router-dom";

import ExpertPublicProfile from "@/components/expert/public-profile/ExpertPublicProfile";

function ExpertPublicProfilePage() {
  const { expertProfileId } = useParams();
  const parsedExpertProfileId = Number(expertProfileId);

  if (!Number.isInteger(parsedExpertProfileId) || parsedExpertProfileId <= 0) {
    return (
      <div className="mx-auto flex min-h-[55vh] max-w-xl items-center justify-center px-5 text-center">
        <div>
          <h1 className="text-2xl font-extrabold">Invalid expert profile</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            The Expert Profile identifier is not valid.
          </p>
        </div>
      </div>
    );
  }

  return <ExpertPublicProfile expertProfileId={parsedExpertProfileId} />;
}

export default ExpertPublicProfilePage;
