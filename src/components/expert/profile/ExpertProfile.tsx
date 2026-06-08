import ExpertProfileForm from "./ExpertProfileForm";

function ExpertProfile() {
  return (
    <div className="space-y-6">
      <div className="text-center">
        <h1 className="text-3xl font-bold text-foreground">Expert Profile</h1>

        <p className="mt-1 text-muted-foreground">
          Manage your account and professional information
        </p>
      </div>

      <ExpertProfileForm />
    </div>
  );
}

export default ExpertProfile;
