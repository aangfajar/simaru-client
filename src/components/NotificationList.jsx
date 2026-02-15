import { useState } from "react";
import { FiBell, FiChevronDown, FiChevronUp } from "react-icons/fi";

const NotificationList = ({ reservations }) => {
    const [showAll, setShowAll] = useState(false);

    const notifications = reservations
        .filter((r) => r.status !== 'pending')
        .sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt));

    const displayList = showAll ? notifications : notifications.slice(0, 3);

    // --- HELPER STATUS (REVISI) ---
    const getStatusBadge = (status) => {
        // KITA GABUNGKAN LOGIC 'approved' DAN 'completed'
        if (status === 'approved' || status === 'completed') {
            return (
                <span className="font-bold px-1.5 py-0.5 rounded text-xs uppercase tracking-wide bg-green-900/30 text-green-400 border border-green-900/50">
                    DISETUJUI
                </span>
            );
        }

        // Status Ditolak
        if (status === 'rejected') {
            return (
                <span className="font-bold px-1.5 py-0.5 rounded text-xs uppercase tracking-wide bg-red-900/30 text-red-400 border border-red-900/50">
                    DITOLAK
                </span>
            );
        }

        // Status Lain (Cancelled, dll)
        return (
            <span className="font-bold px-1.5 py-0.5 rounded text-xs uppercase tracking-wide bg-gray-700 text-gray-400 border border-gray-600">
                {status}
            </span>
        );
    };

    return (
        <div className="rounded-xl bg-[#1e1e1e] p-6 shadow-md border border-gray-800">

            <div className="flex items-center justify-between mb-4">
                <span className="text-xs text-gray-600 bg-gray-800 px-2 py-1 rounded-full">
                    {notifications.length} Total
                </span>
            </div>

            <div className="space-y-4">
                {displayList.length > 0 ? (
                    displayList.map((res) => (
                        <div key={res._id} className="flex gap-4 items-start animate-fade-in border-b border-gray-800/50 pb-3 last:border-0">

                            <div className="text-xs font-mono text-gray-500 min-w-[90px] mt-1">
                                {new Date(res.updatedAt).toLocaleDateString("id-ID", { day: 'numeric', month: 'short' })} •
                                {new Date(res.updatedAt).toLocaleTimeString("id-ID", { hour: '2-digit', minute: '2-digit' })}
                            </div>

                            <div className="text-sm text-gray-300 flex-1 leading-relaxed">
                                <p>
                                    Ruangan <span className="font-bold text-white">{res.room_id?.room_name}</span>

                                    <span className="text-gray-500 text-xs mx-1">ID</span>
                                    <span className="font-mono text-xs bg-gray-800 text-blue-300 px-1.5 py-0.5 rounded select-all cursor-pointer" title="ID Booking">
                                        #{res._id.slice(-6).toUpperCase()}
                                    </span>

                                    <span className="mx-1">status:</span>

                                    {/* PANGGIL FUNGSI HELPER BARU */}
                                    {getStatusBadge(res.status)}
                                </p>

                                {res.status === 'rejected' && res.approval_info?.reason && (
                                    <div className="mt-2 bg-red-900/10 border-l-2 border-red-500/50 p-2 rounded-r">
                                        <p className="text-xs text-red-300 italic">
                                            "Info: {res.approval_info.reason}"
                                        </p>
                                    </div>
                                )}

                                {/* Opsi Tambahan: Teks kecil penanda kalau sudah selesai (completed) */}
                                {res.status === 'completed' && (
                                    <span className="text-[10px] text-gray-500 ml-2 italic">(Selesai dilaksanakan)</span>
                                )}

                            </div>
                        </div>
                    ))
                ) : (
                    <p className="text-gray-500 text-sm text-center py-4">Belum ada notifikasi baru.</p>
                )}
            </div>

            {/* Tombol Show More ... (Sama seperti sebelumnya) */}
            {notifications.length > 3 && (
                <button
                    onClick={() => setShowAll(!showAll)}
                    className="w-full mt-4 flex items-center justify-center gap-2 text-xs font-medium text-gray-400 hover:text-white hover:bg-gray-800 py-2 rounded transition"
                >
                    {showAll ? (
                        <>Sembunyikan <FiChevronUp /></>
                    ) : (
                        <>Lihat Semua ({notifications.length - 3} lagi) <FiChevronDown /></>
                    )}
                </button>
            )}
        </div>
    );
};

export default NotificationList;