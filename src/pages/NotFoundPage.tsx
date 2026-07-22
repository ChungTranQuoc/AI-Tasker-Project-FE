function NotFoundPage() {
  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-background px-6 text-foreground">
      <div className="absolute left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rotate-[-12deg] border border-border/80" />
      <div className="absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full border border-border/80" />
      <div className="absolute left-1/2 top-1/2 h-60 w-60 -translate-x-1/2 -translate-y-1/2 rotate-45 border border-border/80" />

      <section className="relative z-10 max-w-xl text-center">
        <h1 className="text-[7rem] font-black leading-none tracking-tight text-primary sm:text-[9rem]">
          404
        </h1>
        <p className="mt-5 text-2xl font-bold">Không tìm thấy trang</p>
        <p className="mx-auto mt-5 max-w-md text-sm leading-6 text-muted-foreground">
          Trang bạn đang tìm không tồn tại hoặc đã được di chuyển. Vui lòng kiểm tra URL hoặc quay lại bảng điều khiển.
        </p>
      </section>
    </main>
  );
}

export default NotFoundPage;
