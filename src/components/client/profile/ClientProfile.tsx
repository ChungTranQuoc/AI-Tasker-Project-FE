import ClientProfileForm from "./ClientProfileForm";

function ClientProfile() {
  return (
    <div className="space-y-6">
      <div className="text-center">
        <h1 className="text-3xl font-bold text-foreground">Hồ sơ khách hàng</h1>
        <p className="mt-1 text-muted-foreground">
          Quản lý tài khoản và thông tin công ty của bạn
        </p>
      </div>

      <ClientProfileForm />
    </div>
  );
}

export default ClientProfile;
