function ExpertEarningsCard() {
  return (
    <div className="rounded-xl border bg-white p-6">
      <p className="text-sm font-medium uppercase text-zinc-600">
        Total Earnings (MTD)
      </p>

      <h2 className="mt-4 text-5xl font-bold text-[#10251d]">$15,200</h2>

      <p className="mt-4 text-sm text-green-700">↗ +12.4% vs last month</p>

      <div className="my-28 border-t" />

      <div className="flex items-center justify-between text-sm">
        <div className="flex items-center gap-2 text-zinc-600">
          <span className="h-2 w-2 rounded-full bg-[#123f32]" />
          Withdrawal Pending
        </div>

        <p className="font-bold text-[#10251d]">$2,450.00</p>
      </div>
    </div>
  );
}

export default ExpertEarningsCard;