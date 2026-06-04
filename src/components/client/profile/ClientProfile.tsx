import ClientProfileForm from "./ClientProfileForm";

function ClientProfile() {
  return (
    <div className="space-y-6">
      <div className="text-center">
        <h1 className="text-3xl font-bold text-[#061f1a]">Client Profile</h1>
        <p className="mt-1 text-gray-500">
          Manage your account and company information
        </p>
      </div>

      <ClientProfileForm />
    </div>
  );
}

export default ClientProfile;
