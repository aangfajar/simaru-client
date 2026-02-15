const StatsCard = ({ label, value, icon, color = "blue" }) => {

    // Mapping warna biar kodingan CSS-nya rapi
    const styleMap = {
        blue: { border: "border-blue-600", text: "text-blue-500", bgIcon: "bg-blue-900/30 text-blue-400" },
        green: { border: "border-green-600", text: "text-green-500", bgIcon: "bg-green-900/30 text-green-400" },
        red: { border: "border-red-600", text: "text-red-500", bgIcon: "bg-red-900/30 text-red-400" },
        yellow: { border: "border-yellow-600", text: "text-yellow-500", bgIcon: "bg-yellow-900/30 text-yellow-400" },
        purple: { border: "border-purple-600", text: "text-purple-500", bgIcon: "bg-purple-900/30 text-purple-400" },
        cyan: { border: "border-cyan-600", text: "text-cyan-500", bgIcon: "bg-cyan-900/30 text-cyan-400" },
    };

    const theme = styleMap[color] || styleMap.blue; // Default blue

    return (
        <div className={`relative flex flex-col justify-between rounded-xl bg-[#1e1e1e] p-6 border-l-4 shadow-md ${theme.border} hover:bg-[#252525] transition`}>
            <div className="flex justify-between items-start">
                <div>
                    <h3 className="text-4xl font-bold text-white">{value}</h3>
                    <p className="text-gray-400 text-xs font-medium uppercase tracking-wider mt-1">{label}</p>
                </div>

                {/* Render Icon kalau ada */}
                {icon && (
                    <div className={`p-3 rounded-lg ${theme.bgIcon}`}>
                        {icon}
                    </div>
                )}
            </div>
        </div>
    );
};

export default StatsCard;