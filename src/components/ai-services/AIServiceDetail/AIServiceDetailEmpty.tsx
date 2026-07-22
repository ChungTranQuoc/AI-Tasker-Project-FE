import { Button } from "@/components/ui/button";

function AIServiceDetailEmpty() {
  return (
    <div className="mx-auto w-full max-w-3xl px-6 py-16 text-center">
      <p className="text-lg font-semibold text-foreground">Không tìm thấy dịch vụ</p>
      <p className="mt-2 text-sm text-muted-foreground">Dịch vụ AI bạn đang tìm không tồn tại hoặc không được công khai.</p>
      <Button type="button" className="mt-6 bg-primary text-primary-foreground hover:bg-primary-dark" onClick={() => window.history.back()}>
        Quay lại chợ dịch vụ
      </Button>
    </div>
  );
}

export default AIServiceDetailEmpty;
