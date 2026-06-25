function NotFoundPage() {
  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#f8fafc] px-6 text-slate-950">
      <div className="absolute left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rotate-[-12deg] border border-slate-200/80" />
      <div className="absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full border border-slate-200/80" />
      <div className="absolute left-1/2 top-1/2 h-60 w-60 -translate-x-1/2 -translate-y-1/2 rotate-45 border border-slate-200/80" />

      <section className="relative z-10 max-w-xl text-center">
        <h1 className="text-[7rem] font-black leading-none tracking-tight text-slate-950 sm:text-[9rem]">
          404
        </h1>
        <p className="mt-5 text-2xl font-bold">Page Not Found</p>
        <p className="mx-auto mt-5 max-w-md text-sm leading-6 text-slate-500">
          Sorry, the page you are looking for does not exist or has been moved.
          Please check the URL or return to the dashboard.
        </p>
      </section>
    </main>
  );
}

export default NotFoundPage;
