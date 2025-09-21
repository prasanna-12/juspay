export default function StatCard({ title, value, change, positive }) {
    return (
        <div className="bg-[#141414] p-4 rounded-lg flex flex-col">
            <span className="text-gray-400 text-sm">{title}</span>
            <span className="text-2xl font-bold">{value}</span>
            <span className={`text-sm ${positive ? "text-green-400" : "text-red-400"}`}>
                {positive ? "▲" : "▼"} {change}
            </span>
        </div>
    );
}
