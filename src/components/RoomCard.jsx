import { FiUsers, FiMapPin, FiCheckCircle, FiXCircle } from "react-icons/fi";
import { useNavigate } from "react-router-dom";

const RoomCard = ({ room, onBook }) => {
    const navigate = useNavigate(); // Init
    const isAvailable = room.status === "tersedia";

    // Fungsi Pindah ke Detail
    const goToDetail = () => {
        navigate(`/rooms/${room._id}`);
    };

    return (
        <div className="group bg-[#1e1e1e] rounded-xl overflow-hidden border border-gray-800 hover:border-blue-500/50 transition-all duration-300 shadow-lg hover:shadow-blue-500/10 flex flex-col h-full">

            {/* 1. Bagian Gambar */}
            <div className="relative h-48 overflow-hidden cursor-pointer"
                onClick={goToDetail}
            >
                <img
                    src={room.image_url || "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80"} // Placeholder gambar kantor
                    alt={room.room_name}
                    className="w-full h-full object-cover group-hover:scale-110 transition duration-700"
                />

                {/* Badge Status di Pojok */}
                <div className="absolute top-3 right-3">
                    <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider flex items-center gap-1 shadow-sm ${isAvailable ? "bg-green-500 text-white" : "bg-red-500 text-white"
                        }`}>
                        {isAvailable ? <FiCheckCircle /> : <FiXCircle />}
                        {isAvailable ? "Available" : "Maintenance"}
                    </span>
                </div>
            </div>

            {/* 2. Bagian Info */}
            <div className="p-5 flex flex-col flex-1">
                <div className="flex justify-between items-start mb-2">
                    <h3 className="text-xl font-bold text-white group-hover:text-blue-400 transition cursor-pointer"
                        onClick={goToDetail}
                    >
                        {room.room_name}
                    </h3>
                </div>

                <p className="text-sm text-gray-400 mb-4 line-clamp-2 min-h-[40px]">
                    {room.description || "Tidak ada deskripsi ruangan."}
                </p>

                {/* Info Lokasi & Kapasitas */}
                <div className="flex items-center gap-4 text-sm text-gray-300 mb-4">
                    <div className="flex items-center gap-1.5">
                        <FiMapPin className="text-blue-500" />
                        <span>{room.location}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                        <FiUsers className="text-blue-500" />
                        <span>{room.capacity} Org</span>
                    </div>
                </div>

                {/* Fasilitas (Tags) */}
                <div className="flex flex-wrap gap-2 mb-6 flex-1 content-start">
                    {room.facilities?.slice(0, 3).map((item, idx) => (
                        <span key={idx} className="px-2 py-1 bg-gray-800 text-gray-400 text-[10px] rounded border border-gray-700">
                            {item}
                        </span>
                    ))}
                    {room.facilities?.length > 3 && (
                        <span className="px-2 py-1 bg-gray-800 text-gray-400 text-[10px] rounded border border-gray-700">
                            +{room.facilities.length - 3}
                        </span>
                    )}
                </div>

                {/* 3. Tombol Action */}
                <button
                    onClick={() => onBook(room)}
                    disabled={!isAvailable}
                    className={`cursor-pointer w-full py-2.5 rounded-lg font-semibold transition-all duration-200 ${isAvailable
                        ? "bg-blue-600 text-white hover:bg-blue-700 active:scale-95 shadow-lg shadow-blue-900/20"
                        : "bg-gray-700 text-gray-500 cursor-not-allowed opacity-50"
                        }`}
                >
                    {isAvailable ? "Ajukan Peminjaman" : "Tidak Tersedia"}
                </button>
            </div>
        </div>
    );
};

export default RoomCard;