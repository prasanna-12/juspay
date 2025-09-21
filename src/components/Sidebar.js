import { Link, useLocation } from "react-router-dom";

export default function Sidebar() {
    const location = useLocation();

    const links = [
        { path: "/", label: "Dashboard" },
        { path: "/orders", label: "Orders" },
        // { path: "/projects", label: "Projects" },
        // { path: "/courses", label: "Online Courses" },
    ];

    return (
        <aside className="w-56 bg-[#141414] p-4 space-y-4">
            <h1 className="text-lg font-bold">ByeWind</h1>
            <nav className="space-y-2">
                {links.map((l) => (
                    <Link
                        key={l.path}
                        to={l.path}
                        className={`block p-2 rounded ${location.pathname === l.path ? "bg-gray-700" : "hover:bg-gray-800"
                            }`}
                    >
                        {l.label}
                    </Link>
                ))}
            </nav>
        </aside>
    );
}
