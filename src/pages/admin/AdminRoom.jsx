import { useState } from "react";
import useAdminRooms from "../../hooks/useAdminRooms";
import RoomFormModal from "../../components/admin/RoomFormModal";
import LoadingSpinner from "../../components/LoadingSpinner";
import { FiPlus, FiEdit, FiTrash2, FiMapPin, FiUsers } from "react-icons/fi";

const AdminRoom = () => {
    const { rooms, loading, createRoom, updateRoom, deleteRoom } = useAdminRooms();

    // State untuk Modal
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingRoom, setEditingRoom] = useState(null);

    // Handle Klik Tombol Edit
    const handleEditClick = (room) => {
        setEditingRoom(room);
        setIsModalOpen(true);
    };

    // Handle Klik Tombol Tambah
    const handleAddClick = () => {
        setEditingRoom(null); // Reset form jadi mode tambah
        setIsModalOpen(true);
    };

    // Handle Submit Form (Bisa Create atau Update)
    const handleFormSubmit = async (formData) => {
        if (editingRoom) {
            return await updateRoom(editingRoom._id, formData);
        } else {
            return await createRoom(formData);
        }
    };

    if (loading) return <LoadingSpinner />;

    return (
        <div className="animate-fade-in pb-10">

            {/* HEADER */}
            <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-white">Kelola Ruangan</h1>
                    <p className="text-gray-400 mt-1">Tambah, edit, atau hapus ruangan kampus.</p>
                </div>
                <button
                    onClick={handleAddClick}
                    className=" cursor-pointer flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-lg font-bold shadow-lg transition"
                >
                    <FiPlus /> Tambah Ruangan
                </button>
            </div>

            {/* TABEL RUANGAN */}
            <div className="bg-[#1e1e1e] rounded-xl border border-gray-800 shadow-xl overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm text-gray-400">
                        <thead className="bg-[#2a2a2a] text-gray-200 uppercase font-bold text-xs">
                            <tr>
                                <th className="px-6 py-4">Nama Ruangan</th>
                                <th className="px-6 py-4">Fasilitas</th>
                                <th className="px-6 py-4 text-center">Status</th>
                                <th className="px-6 py-4 text-right">Aksi</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-800">
                            {rooms.map((room) => (
                                <tr key={room._id} className="hover:bg-[#252525] transition">

                                    {/* Kolom Info Utama */}
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-4">
                                            <img
                                                src={room.image_url || "https://via.placeholder.com/100"}
                                                alt={room.room_name}
                                                className="w-12 h-12 rounded object-cover border border-gray-700"
                                            />
                                            <div>
                                                <div className="font-bold text-white text-base">{room.room_name}</div>
                                                <div className="flex items-center gap-3 text-xs mt-1">
                                                    <span className="flex items-center gap-1"><FiMapPin /> {room.location}</span>
                                                    <span className="flex items-center gap-1"><FiUsers /> {room.capacity}</span>
                                                </div>
                                            </div>
                                        </div>
                                    </td>

                                    {/* Kolom Fasilitas */}
                                    <td className="px-6 py-4 max-w-xs truncate">
                                        {room.facilities.join(", ")}
                                    </td>

                                    {/* Kolom Status */}
                                    <td className="px-6 py-4 text-center">
                                        <span className={`px-2 py-1 rounded text-[10px] font-bold uppercase border ${room.status === 'tersedia'
                                                ? 'bg-green-900/30 text-green-400 border-green-800'
                                                : 'bg-red-900/30 text-red-400 border-red-800'
                                            }`}>
                                            {room.status}
                                        </span>
                                    </td>

                                    {/* Kolom Aksi */}
                                    <td className="px-6 py-4 text-right">
                                        <div className="flex items-center justify-end gap-2">
                                            <button
                                                onClick={() => handleEditClick(room)}
                                                className="cursor-pointer p-2 bg-gray-700 text-blue-400 rounded hover:bg-blue-900/30 transition"
                                                title="Edit"
                                            >
                                                <FiEdit size={16} />
                                            </button>
                                            <button
                                                onClick={() => deleteRoom(room._id)}
                                                className="cursor-pointer p-2 bg-gray-700 text-red-400 rounded hover:bg-red-900/30 transition"
                                                title="Hapus"
                                            >
                                                <FiTrash2 size={16} />
                                            </button>
                                        </div>
                                    </td>

                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* MODAL POPUP */}
            <RoomFormModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                onSubmit={handleFormSubmit}
                initialData={editingRoom}
            />

        </div>
    );
};

export default AdminRoom;