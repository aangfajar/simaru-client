import { useState, useEffect, useRef } from "react";
import { FiX, FiUpload, FiImage } from "react-icons/fi";

const RoomFormModal = ({ isOpen, onClose, onSubmit, initialData }) => {
    const fileInputRef = useRef(null);

    const [formData, setFormData] = useState({
        room_name: "",
        location: "",
        capacity: "",
        description: "",
        facilities: "",
        image: null,
        status: "tersedia"
    });

    const [preview, setPreview] = useState(null); // Untuk menampilkan preview gambar

    useEffect(() => {
        if (initialData) {
            // eslint-disable-next-line react-hooks/set-state-in-effect
            setFormData({
                ...initialData,
                facilities: initialData.facilities.join(", "),
                image: null,
                status: initialData.status
            });
            setPreview(initialData.image_url); // Tampilkan gambar lama
        } else {
            setFormData({
                room_name: "", location: "", capacity: "", description: "", facilities: "", image: null, status: "tersedia"
            });
            setPreview(null);
        }
    }, [initialData, isOpen]);

    // Handle File Change
    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setFormData({ ...formData, image: file });
            // Buat preview lokal
            setPreview(URL.createObjectURL(file));
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        // Kirim formData apa adanya ke Hook (Hook yang akan convert ke FormData object)
        const success = await onSubmit(formData);
        if (success) onClose();
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm animate-fade-in p-4">
            <div className="w-full max-w-lg rounded-xl bg-[#1e1e1e] border border-gray-700 shadow-2xl p-6 relative flex flex-col max-h-[90vh]">

                <div className="flex justify-between items-center mb-6 border-b border-gray-700 pb-4 shrink-0">
                    <h2 className="text-xl font-bold text-white">
                        {initialData ? "Edit Ruangan" : "Tambah Ruangan Baru"}
                    </h2>
                    <button onClick={onClose} className=" cursor-pointer text-gray-400 hover:text-white">
                        <FiX size={24} />
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4 overflow-y-auto pr-2 flex-1">

                    {/* --- INPUT GAMBAR (BARU) --- */}
                    <div>
                        <label className="block text-xs font-medium text-gray-400 mb-2">Foto Ruangan</label>

                        <div
                            onClick={() => fileInputRef.current.click()}
                            className="border-2 border-dashed border-gray-600 rounded-lg p-4 flex flex-col items-center justify-center cursor-pointer hover:border-blue-500 hover:bg-gray-800/50 transition h-40 relative overflow-hidden group"
                        >
                            {preview ? (
                                <>
                                    <img src={preview} alt="Preview" className="w-full h-full object-cover absolute inset-0" />
                                    <div className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition">
                                        <span className="text-white text-sm font-medium flex items-center gap-2"><FiUpload /> Ganti Foto</span>
                                    </div>
                                </>
                            ) : (
                                <div className="text-center text-gray-500">
                                    <FiImage size={32} className="mx-auto mb-2" />
                                    <span className="text-sm">Klik untuk upload gambar</span>
                                </div>
                            )}
                        </div>

                        <input
                            type="file"
                            ref={fileInputRef}
                            onChange={handleFileChange}
                            className="hidden"
                            accept="image/*"
                        />
                    </div>

                    {/* Input Nama */}
                    <div>
                        <label className="block text-xs font-medium text-gray-400 mb-1">Nama Ruangan</label>
                        <input
                            type="text"
                            className="w-full rounded bg-[#2a2a2a] border border-gray-600 px-3 py-2 text-white focus:border-blue-500 focus:outline-none"
                            value={formData.room_name}
                            onChange={(e) => setFormData({ ...formData, room_name: e.target.value })}
                            required
                        />
                    </div>

                    {/* Grid Lokasi & Kapasitas */}
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-xs font-medium text-gray-400 mb-1">Lokasi</label>
                            <input
                                type="text"
                                className="w-full rounded bg-[#2a2a2a] border border-gray-600 px-3 py-2 text-white focus:border-blue-500 focus:outline-none"
                                value={formData.location}
                                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                                required
                            />
                        </div>
                        <div>
                            <label className="block text-xs font-medium text-gray-400 mb-1">Kapasitas</label>
                            <input
                                type="number"
                                className="w-full rounded bg-[#2a2a2a] border border-gray-600 px-3 py-2 text-white focus:border-blue-500 focus:outline-none"
                                value={formData.capacity}
                                onChange={(e) => setFormData({ ...formData, capacity: e.target.value })}
                                required
                            />
                        </div>

                        {/* --- 3. INPUT STATUS BARU --- */}
                        <div className="col-span-1">
                            <label className="block text-xs font-medium text-gray-400 mb-1">Status</label>
                            <select
                                className="w-full rounded bg-[#2a2a2a] border border-gray-600 px-3 py-2 text-white focus:border-blue-500 focus:outline-none appearance-none cursor-pointer"
                                value={formData.status}
                                onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                            >
                                <option value="tersedia">Tersedia</option>
                                <option value="maintenance">Maintenance</option>
                            </select>
                        </div>
                    </div>

                    {/* Fasilitas */}
                    <div>
                        <label className="block text-xs font-medium text-gray-400 mb-1">Fasilitas (Pisahkan koma)</label>
                        <input
                            type="text"
                            className="w-full rounded bg-[#2a2a2a] border border-gray-600 px-3 py-2 text-white focus:border-blue-500 focus:outline-none"
                            value={formData.facilities}
                            onChange={(e) => setFormData({ ...formData, facilities: e.target.value })}
                        />
                    </div>

                    {/* Deskripsi */}
                    <div>
                        <label className="block text-xs font-medium text-gray-400 mb-1">Deskripsi</label>
                        <textarea
                            rows="3"
                            className="w-full rounded bg-[#2a2a2a] border border-gray-600 px-3 py-2 text-white focus:border-blue-500 focus:outline-none"
                            value={formData.description}
                            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                        />
                    </div>

                    <button
                        type="submit"
                        className=" cursor-pointer w-full rounded bg-blue-600 py-3 font-bold text-white hover:bg-blue-700 transition shadow-lg mt-2"
                    >
                        {initialData ? "Simpan Perubahan" : "Simpan Ruangan"}
                    </button>

                </form>
            </div>
        </div>
    );
};

export default RoomFormModal;