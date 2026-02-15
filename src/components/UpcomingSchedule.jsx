import { isToday } from "../utils/timeHelper";

const UpcomingSchedule = ({ reservations }) => {
    // LOGIC FILTER BARU:
    const upcomingList = reservations
        .filter((r) => 
        new Date(r.end_time) > new Date() && // 1. Waktunya belum lewat
        r.status === 'approved'              // 2. Statusnya WAJIB Approved <--- INI TAMBAHANNYA
        )
        .sort((a, b) => new Date(a.start_time) - new Date(b.start_time)) // Urutkan dari yang terdekat
        .slice(0, 3); // Ambil 3 teratas

    return (
        <div className="mb-8 rounded-xl bg-[#1e1e1e] p-6 shadow-md">
            <div className="space-y-4">
                {upcomingList.length > 0 ? (
                    upcomingList.map((res) => (
                        <div key={res._id} className="flex items-start justify-between border-b border-gray-800 pb-3 last:border-0 last:pb-0">
                            <div>
                                {/* --- LOGIKA WARNA DISINI --- */}
                                <p className={`text-sm font-semibold ${isToday(res.start_time)
                                        ? "text-red-500 animate-pulse" // Kalau hari ini: Merah + Efek kedip dikit biar eye catching
                                        : "text-white"                 // Kalau bukan: Putih
                                    }`}>

                                    {/* Teks Tanggal */}
                                    {isToday(res.start_time)
                                        ? `Hari ini, ${new Date(res.start_time).toLocaleDateString("id-ID", { day: 'numeric', month: 'long' })}`
                                        : new Date(res.start_time).toLocaleDateString("id-ID", { weekday: 'long', day: 'numeric', month: 'long' })
                                    }
                                </p>

                                <p className="text-xs text-gray-500 mt-1">
                                    {new Date(res.start_time).toLocaleTimeString("id-ID", { hour: '2-digit', minute: '2-digit' })} -
                                    {new Date(res.end_time).toLocaleTimeString("id-ID", { hour: '2-digit', minute: '2-digit' })}
                                </p>
                            </div>

                            <div className="text-right">
                                <p className="text-sm font-medium text-gray-200">
                                    {res.room_id?.room_name || "Ruangan Dihapus"}
                                </p>
                                <p className="text-xs text-gray-500 italic truncate max-w-[150px]">{res.purpose}</p>
                                <span className={`text-[10px] px-2 py-0.5 rounded ${res.status === 'approved' ? 'bg-green-900 text-green-300' : 'bg-yellow-900 text-yellow-300'
                                    }`}>
                                    {res.status}
                                </span>
                            </div>
                        </div>
                    ))
                ) : (
                    <p className="text-gray-500 text-sm text-center py-4">Tidak ada jadwal mendatang.</p>
                )}
            </div>
        </div>
    );
};

export default UpcomingSchedule;