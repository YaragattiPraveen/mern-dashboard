function RightStat({
  name,
  amount,
  percent,
}: {
  name: string;
  amount: number;
  percent: number;
}) {
  return (
    <div>
      <div className="flex items-center justify-between text-sm">
        <span className="text-slate-600">{name}</span>
        <span className="text-slate-700 font-medium">
          {new Intl.NumberFormat("id-ID").format(amount)}
        </span>
      </div>
      <div className="mt-2 h-2 w-full rounded-full bg-slate-200">
        <div
          className="h-2 rounded-full bg-emerald-500"
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  );
}

export default RightStat