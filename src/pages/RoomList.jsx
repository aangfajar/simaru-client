import { useNavigate } from "react-router-dom";
import useRoomList from "../hooks/useRoomList"; // Import Logic
import RoomCard from "../components/RoomCard";   // Import UI Card
import RoomSearch from "../components/RoomSearch"; // Import UI Search
import { FiSearch } from "react-icons/fi";
import LoadingSpinner from "../components/LoadingSpinner";

const RoomListPage = () => {
    const navigate = useNavigate();

    // Panggil Hook (Logic)
    const { rooms, loading, searchTerm, setSearchTerm } = useRoomList();

    const handleBookClick = (room) => {
        navigate('/booking', { state: { room } });
    };

    return (
        <div className="mx-auto max-w-7xl animate-fade-in">

            {/* --- HEADER SECTION --- */}
            <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div>
                    <h1 className="text-3xl font-bold text-white">Daftar Ruangan</h1>
                    <p className="text-gray-400 mt-1">Cari dan temukan ruangan yang pas untuk kegiatanmu</p>
                </div>

                {/* Component Search dipasang disini */}
                <RoomSearch value={searchTerm} onChange={setSearchTerm} />
            </div>

            {/* --- CONTENT SECTION --- */}
            {loading ? (
                <div><LoadingSpinner /></div>
            ) : rooms.length > 0 ? (
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                    {rooms.map((room) => (
                        <RoomCard
                            key={room._id}
                            room={room}
                            onBook={handleBookClick}
                        />
                    ))}
                </div>
            ) : (
                // Empty State
                <div className="flex flex-col items-center justify-center py-20 text-gray-500">
                    <FiSearch className="text-4xl mb-4 opacity-50" />
                    <p>Tidak ada ruangan yang cocok dengan "{searchTerm}"</p>
                </div>
            )}
        </div>
    );
};

export default RoomListPage;