export default function Navbar() {
    return (
        <header className="flex justify-between items-center bg-[#141414] px-6 py-3">
            <div className="text-sm text-gray-400">Dashboards / Default</div>
            <div className="flex items-center space-x-4">
                <input
                    type="text"
                    placeholder="Search"
                    className="bg-gray-800 rounded px-3 py-1 text-sm"
                />
                <span>🌙</span>
                <span>🔔</span>
                <span>👤</span>
            </div>
        </header>
    );
}
