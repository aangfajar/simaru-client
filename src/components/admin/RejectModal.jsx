import { useState } from "react";
import { FiX, FiAlertTriangle } from "react-icons/fi";

const RejectModal = ({ isOpen, onClose, onConfirm }) => {
    const [reason, setReason] = useState("");

    if (!isOpen) return null;

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!reason.trim()) return; // Jangan kirim kalau kosong

        onConfirm(reason);
        setReason(""); // Reset form
        onClose();
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm animate-fade-in p-4">
            <div className="w-full max-w-md rounded-xl bg-[#1e1e1e] border border-gray-700 shadow-2xl p-6 relative transform transition-all scale-100">

                {/* Tombol Close Pojok */}
                <button
                    onClick={onClose}
                    className=" cursor-pointer absolute top-4 right-4 text-gray-400 hover:text-white transition"
                >
                    <FiX size={20} />
                </button>

                {/* Header */}
                <div className="text-center mb-6">
                    <div className="mx-auto w-12 h-12 bg-red-900/30 text-red-500 rounded-full flex items-center justify-center mb-3 border border-red-900/50">
                        <FiAlertTriangle size={24} />
                    </div>
                    <h3 className="text-xl font-bold text-white">Tolak Peminjaman?</h3>
                    <p className="text-sm text-gray-400 mt-1">
                        Tindakan ini tidak dapat dibatalkan. Mohon berikan alasan yang jelas kepada pemohon.
                    </p>
                </div>

                {/* Form Alasan */}
                <form onSubmit={handleSubmit}>
                    <div className="mb-6">
                        <label className="block text-xs font-semibold text-gray-300 uppercase tracking-wider mb-2">
                            Alasan Penolakan
                        </label>
                        <textarea
                            rows="3"
                            className="w-full rounded-lg bg-[#2a2a2a] border border-gray-600 px-4 py-3 text-white placeholder-gray-500 focus:border-red-500 focus:ring-1 focus:ring-red-500 focus:outline-none transition resize-none"
                            placeholder="Contoh: Ruangan akan dipakai Rapat Senat..."
                            value={reason}
                            onChange={(e) => setReason(e.target.value)}
                            required
                        />
                    </div>

                    <div className="flex gap-3">
                        <button
                            type="button"
                            onClick={onClose}
                            className=" cursor-pointer flex-1 px-4 py-2.5 rounded-lg border border-gray-600 text-gray-300 hover:bg-gray-800 transition font-medium text-sm"
                        >
                            Batal
                        </button>
                        <button
                            type="submit"
                            className=" cursor-pointer flex-1 px-4 py-2.5 rounded-lg bg-red-600 text-white hover:bg-red-700 transition font-medium text-sm shadow-lg shadow-red-900/20"
                        >
                            Tolak Peminjaman
                        </button>
                    </div>
                </form>

            </div>
        </div>
    );
};

export default RejectModal;