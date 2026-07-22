import ExpertVerificationStatusCard from "@/components/expert/profile/ExpertVerificationStatusCard";

function ExpertVerificationPage() {
  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">
          Xác minh chuyên gia
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Theo dõi trạng thái xét duyệt chứng chỉ và gửi lại tệp PDF mới khi cần.
        </p>
      </div>

      <ExpertVerificationStatusCard />
    </div>
  );
}

export default ExpertVerificationPage;
