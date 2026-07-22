import { Card, CardContent } from "@/components/ui/card";

function ExpertNotice() {
  return (
    <Card>
      <CardContent className="p-5 text-sm text-muted-foreground">
        <p>Bạn đang xem dịch vụ AI này với vai trò chuyên gia.</p>
        <p className="mt-2">
          Bạn có thể xem thông tin công khai tại đây. Tài khoản chuyên gia không thể mua dịch vụ.
        </p>
      </CardContent>
    </Card>
  );
}

export default ExpertNotice;
