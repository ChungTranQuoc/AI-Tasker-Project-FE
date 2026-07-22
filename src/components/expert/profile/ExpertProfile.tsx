import ExpertProfileForm from "./ExpertProfileForm";

function ExpertProfile() {
  return (
    <div className="space-y-6">
      <div className="text-center">
        <h1 className="text-3xl font-bold text-foreground">Hồ sơ chuyên gia</h1>

        <p className="mt-1 text-muted-foreground">
          Quản lý tài khoản và thông tin chuyên môn của bạn
        </p>
      </div>

      <ExpertProfileForm />
    </div>
  );
}

export default ExpertProfile;
