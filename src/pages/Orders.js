const orders = [
    { id: "#CM9801", user: "Natali Craig", project: "Landing Page", address: "Meadow Lane Oakland", date: "Just now", status: "In Progress" },
    { id: "#CM9802", user: "Kate Morrison", project: "CRM Admin pages", address: "Larry San Francisco", date: "1 min ago", status: "Complete" },
    { id: "#CM9803", user: "Drew Cano", project: "Client Project", address: "Bagwell Avenue Ocala", date: "1 hr ago", status: "Pending" },
    { id: "#CM9804", user: "Orlando Diggs", project: "Admin Dashboard", address: "Washburn Baton Rouge", date: "Yesterday", status: "Approved" },
    { id: "#CM9805", user: "Andi Lane", project: "App Landing Page", address: "Nest Lane Olivette", date: "Feb 2, 2023", status: "Rejected" },
];

export default function Orders() {
    return (
        <div className="bg-[#141414] p-4 rounded-lg">
            <h3 className="mb-4 text-gray-300">Order List</h3>
            <table className="w-full text-sm text-gray-300">
                <thead>
                    <tr className="text-left border-b border-gray-700">
                        <th className="py-2">Order ID</th>
                        <th>User</th>
                        <th>Project</th>
                        <th>Address</th>
                        <th>Date</th>
                        <th>Status</th>
                    </tr>
                </thead>
                <tbody>
                    {orders.map((o) => (
                        <tr key={o.id} className="border-b border-gray-800">
                            <td className="py-2">{o.id}</td>
                            <td>{o.user}</td>
                            <td>{o.project}</td>
                            <td>{o.address}</td>
                            <td>{o.date}</td>
                            <td>
                                <span
                                    className={`px-2 py-1 rounded text-xs ${o.status === "Complete"
                                            ? "bg-green-600"
                                            : o.status === "In Progress"
                                                ? "bg-blue-600"
                                                : o.status === "Pending"
                                                    ? "bg-yellow-600"
                                                    : o.status === "Approved"
                                                        ? "bg-purple-600"
                                                        : "bg-red-600"
                                        }`}
                                >
                                    {o.status}
                                </span>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
