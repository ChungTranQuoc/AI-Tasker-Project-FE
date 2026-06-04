const performanceData = [45, 70, 62, 95, 75, 45, 70];

function ExpertServicePerformance() {
  return (
    <div className="rounded-xl border bg-white p-6">
      <div className="flex items-start justify-between">
        <p className="text-sm font-medium uppercase text-zinc-600">
          Service <br /> Performance
        </p>

        <p className="text-sm font-semibold text-[#10251d]">Last 7 days</p>
      </div>

      <div className="mt-8 flex h-36 items-end gap-3">
        {performanceData.map((height, index) => (
          <div
            key={index}
            className="w-full rounded-t-sm bg-[#cfe3cc]"
            style={{ height: `${height}%` }}
          />
        ))}
      </div>

      <div className="mt-6 border-t pt-5">
        <div className="grid grid-cols-2 gap-5">
          <div>
            <p className="text-xs uppercase text-zinc-500">Service Views</p>
            <h3 className="mt-1 text-xl font-bold text-[#10251d]">4,821</h3>
          </div>

          <div>
            <p className="text-xs uppercase text-zinc-500">Total Orders</p>
            <h3 className="mt-1 text-xl font-bold text-[#10251d]">28</h3>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ExpertServicePerformance;