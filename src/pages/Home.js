import StatCard from "../components/StatCard";
import { LineChart, Line, XAxis, YAxis, Tooltip, BarChart, Bar } from "recharts";

const lineData = [
    { month: "Jan", current: 10, previous: 20 },
    { month: "Feb", current: 15, previous: 25 },
    { month: "Mar", current: 20, previous: 22 },
    { month: "Apr", current: 25, previous: 28 },
    { month: "May", current: 28, previous: 30 },
];

const barData = [
    { month: "Jan", actual: 20 },
    { month: "Feb", actual: 25 },
    { month: "Mar", actual: 22 },
    { month: "Apr", actual: 28 },
    { month: "May", actual: 30 },
];

export default function Home() {
    return (
        <div className="grid gap-6">
            {/* Stats */}
            <div className="grid grid-cols-4 gap-4">
                <StatCard title="Customers" value="3,781" change="+11.01%" positive />
                <StatCard title="Orders" value="1,219" change="-0.33%" />
                <StatCard title="Revenue" value="$695" change="+15.03%" positive />
                <StatCard title="Growth" value="30.1%" change="+6.08%" positive />
            </div>

            {/* Charts */}
            <div className="grid grid-cols-2 gap-6">
                <div className="bg-[#141414] p-4 rounded-lg">
                    <h3 className="mb-2 text-gray-300">Revenue</h3>
                    <LineChart width={400} height={200} data={lineData}>
                        <XAxis dataKey="month" stroke="#888" />
                        <YAxis stroke="#888" />
                        <Tooltip />
                        <Line type="monotone" dataKey="current" stroke="#4ade80" />
                        <Line type="monotone" dataKey="previous" stroke="#60a5fa" />
                    </LineChart>
                </div>

                <div className="bg-[#141414] p-4 rounded-lg">
                    <h3 className="mb-2 text-gray-300">Projections vs Actuals</h3>
                    <BarChart width={400} height={200} data={barData}>
                        <XAxis dataKey="month" stroke="#888" />
                        <YAxis stroke="#888" />
                        <Tooltip />
                        <Bar dataKey="actual" fill="#60a5fa" />
                    </BarChart>
                </div>
            </div>
        </div>
    );
}
