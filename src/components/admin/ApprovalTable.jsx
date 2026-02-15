import { useState } from "react";
import { FiCheck, FiX, FiClock, FiMapPin } from "react-icons/fi";
import RejectModal from "./RejectModal";
import ApproveModal from "./ApproveModal"; // <--- Import Modal Baru

const ApprovalTable = ({ data, onProcess }) => {

    // State Modal Tolak
    const [isRejectModalOpen, setIsRejectModalOpen] = useState(false);
    const [rejectId, setRejectId] = useState(null);

    // State Modal Terima (BARU)
    const [isApproveModalOpen, setIsApproveModalOpen] = useState(false);
    const [approveId, setApproveId] = useState(null);

    // --- HANDLER TOLAK ---
    const handleRejectClick = (id) => {
        setRejectId(id);
        setIsRejectModalOpen(true);
    };

    const handleConfirmReject = (reason) => {
        if (rejectId) onProcess(rejectId, "rejected", reason);
    };

    // --- HANDLER TERIMA (UPDATE INI) ---
    const handleApproveClick = (id) => {
        setApproveId(id);
        setIsApproveModalOpen(true); // Buka modal hijau
    };

    const handleConfirmApprove = (note) => {
        if (approveId) onProcess(approveId, "approved", note);
    };

    if (data.length === 0) {
        return (
            <div className="text-center py-20 text-gray-500 border border-dashed border-gray-700 rounded-xl bg-[#1e1e1e]/50">
                <p>Tidak ada pengajuan yang menunggu persetujuan.</p>
            </div>
        );
    }

    return (
        <>
            <div className="bg-[#1e1e1e] rounded-xl border border-gray-800 shadow-xl overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm text-gray-400">
                        {/* ... Bagian THEAD dan TBODY sama persis seperti sebelumnya ... */}
                        <thead className="bg-[#2a2a2a] text-gray-200 uppercase font-bold text-xs border-b border-gray-700">
                            <tr>
                                <th className="px-6 py-4">Pemohon</th>
                                <th className="px-6 py-4">Ruangan</th>
                                <th className="px-6 py-4">Waktu & Keperluan</th>
                                <th className="px-6 py-4 text-right">Aksi</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-800">
                            {data.map((item) => (
                                <tr key={item._id} className="hover:bg-[#252525] transition">
                                    {/* ... Kolom data lainnya sama ... */}
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-3">
                                            <div className="h-8 w-8 rounded-full bg-blue-900/50 text-blue-400 flex items-center justify-center font-bold text-xs border border-blue-800">
                                                {item.user_id?.username?.charAt(0).toUpperCase()}
                                            </div>
                                            <div>
                                                <div className="font-bold text-white">{item.user_id?.username}</div>
                                                <div className="text-xs text-gray-500">{item.user_id?.email}</div>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="font-medium text-white">{item.room_id?.room_name}</div>
                                        <div className="text-xs flex items-center gap-1 mt-1">
                                            <FiMapPin /> {item.room_id?.location}
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="flex flex-col gap-1">
                                            <div className="text-xs font-mono text-blue-400 flex items-center gap-2">
                                                <FiClock />
                                                {new Date(item.start_time).toLocaleDateString("id-ID", { day: 'numeric', month: 'short' })} •
                                                {new Date(item.start_time).toLocaleTimeString("id-ID", { hour: '2-digit', minute: '2-digit' })}
                                            </div>
                                            <div className="text-gray-300 italic">"{item.purpose}"</div>
                                        </div>
                                    </td>

                                    {/* KOLOM AKSI */}
                                    <td className="px-6 py-4 text-right">
                                        <div className="flex items-center justify-end gap-2">
                                            <button
                                                onClick={() => handleApproveClick(item._id)} // Panggil handler baru
                                                className="cursor-pointer p-2 bg-green-900/20 text-green-400 border border-green-800/50 rounded hover:bg-green-900/50 transition shadow-lg group relative"
                                                title="Setujui"
                                            >
                                                <FiCheck size={18} />
                                            </button>

                                            <button
                                                onClick={() => handleRejectClick(item._id)}
                                                className="cursor-pointer p-2 bg-red-900/20 text-red-400 border border-red-800/50 rounded hover:bg-red-900/50 transition shadow-lg"
                                                title="Tolak"
                                            >
                                                <FiX size={18} />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* --- PASANG KEDUA MODAL --- */}

            {/* Modal Tolak (Merah) */}
            <RejectModal
                isOpen={isRejectModalOpen}
                onClose={() => setIsRejectModalOpen(false)}
                onConfirm={handleConfirmReject}
            />

            {/* Modal Terima (Hijau) - BARU */}
            <ApproveModal
                isOpen={isApproveModalOpen}
                onClose={() => setIsApproveModalOpen(false)}
                onConfirm={handleConfirmApprove}
            />
        </>
    );
};

export default ApprovalTable;