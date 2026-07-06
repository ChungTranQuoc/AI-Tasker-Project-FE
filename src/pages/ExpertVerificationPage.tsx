import ExpertVerificationStatusCard from "@/components/expert/profile/ExpertVerificationStatusCard";

function ExpertVerificationPage() {
  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">
          Expert Verification
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Track your certificate review status and resubmit a new PDF if needed.
        </p>
      </div>

      <ExpertVerificationStatusCard />
    </div>
  );
}

export default ExpertVerificationPage;
