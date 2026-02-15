import { useState } from "react";
import { FiX, FiCheckCircle } from "react-icons/fi";

const ApproveModal = ({ isOpen, onClose, onConfirm }) => {
    const [note, setNote] = useState("");

    if (!isOpen) return null;

    const handleSubmit = (e) => {
        e.preventDefault();
        // Kirim note (bisa kosong karena opsional)
        onConfirm(note || "Disetujui Admin");
        setNote("");
        onClose();
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm animate-fade-in p-4">
            <div className="w-full max-w-md rounded-xl bg-[#1e1e1e] border border-gray-700 shadow-2xl p-6 relative transform transition-all scale-100">

                {/* Tombol Close */}
                <button
                    onClick={onClose}
                    className=" cursor-pointer absolute top-4 right-4 text-gray-400 hover:text-white transition"
                >
                    <FiX size={20} />
                </button>

                {/* Header Hijau */}
                <div className="text-center mb-6">
                    <div className="mx-auto w-12 h-12 bg-green-900/30 text-green-500 rounded-full flex items-center justify-center mb-3 border border-green-900/50">
                        <FiCheckCircle size={24} />
                    </div>
                    <h3 className="text-xl font-bold text-white">Setujui Peminjaman?</h3>
                    <p className="text-sm text-gray-400 mt-1">
                        Pastikan jadwal dan ruangan sudah sesuai sebelum menyetujui.
                    </p>
                </div>

                {/* Form Catatan */}
                <form onSubmit={handleSubmit}>
                    <div className="mb-6">
                        <label className="block text-xs font-semibold text-gray-300 uppercase tracking-wider mb-2">
                            Catatan Tambahan (Opsional)
                        </label>
                        <textarea
                            rows="2"
                            className="w-full rounded-lg bg-[#2a2a2a] border border-gray-600 px-4 py-3 text-white placeholder-gray-500 focus:border-green-500 focus:ring-1 focus:ring-green-500 focus:outline-none transition resize-none"
                            placeholder="Contoh: Kunci ambil di pos satpam..."
                            value={note}
                            onChange={(e) => setNote(e.target.value)}
                        />
                    </div>

                    <div className="flex gap-3">
                        <button
                            type="button"
                            onClick={onClose}
                            className="cursor-pointer flex-1 px-4 py-2.5 rounded-lg border border-gray-600 text-gray-300 hover:bg-gray-800 transition font-medium text-sm"
                        >
                            Batal
                        </button>
                        <button
                            type="submit"
                            className=" cursor-pointer flex-1 px-4 py-2.5 rounded-lg bg-green-600 text-white hover:bg-green-700 transition font-medium text-sm shadow-lg shadow-green-900/20"
                        >
                            Setujui Sekarang
                        </button>
                    </div>
                </form>

            </div>
        </div>
    );
};

export default ApproveModal;