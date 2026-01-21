export default function StatCard({ title, value, percent, positive }) {
  return (
    <div className="bg-white rounded-xl shadow p-5 flex justify-between items-center">
      <div>
        <p className="text-sm text-gray-400">{title}</p>
        <h3 className="text-2xl font-bold">{value}</h3>
        <p className={`text-sm ${positive ? "text-green-500" : "text-red-500"}`}>
          {percent}
        </p>
      </div>

      <div className="w-12 h-12 bg-teal-400 rounded-full flex items-center justify-center text-white font-bold">
        $
      </div>
    </div>
  );
}
