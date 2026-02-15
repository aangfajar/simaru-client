import useAdminStats from "../../hooks/useAdminStats";
import StatsCard from "../../components/StatsCard"; // <--- SEKARANG KITA PAKAI INI
import LoadingSpinner from "../../components/LoadingSpinner";
import { useAuth } from "../../context/AuthContext";
import { FiGrid, FiCheckSquare, FiCalendar } from "react-icons/fi";

const AdminDashboard = () => {
    const { user } = useAuth();
    const { stats, loading } = useAdminStats();

    if (loading) return <LoadingSpinner />;

    return (
        <div className="animate-fade-in pb-10">

            {/* HEADER */}
            <div className="mb-10 text-center md:text-left">
                <h1 className="text-3xl font-bold text-white">
                    Admin Dashboard
                </h1>
                <p className="text-gray-400 mt-2">
                    Selamat datang, {user?.username}. Berikut ringkasan sistem hari ini.
                </p>
            </div>

            {/* GRID STATISTIK (CLEAN CODE) */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">

                {/* Card 1: Pending */}
                <StatsCard
                    label="Perlu Persetujuan"
                    value={stats.pendingBookings}
                    color="cyan"
                    icon={<FiCheckSquare size={24} />}
                />

                {/* Card 2: Ruangan */}
                <StatsCard
                    label="Total Ruangan"
                    value={stats.totalRooms}
                    color="purple"
                    icon={<FiGrid size={24} />}
                />

                {/* Card 3: Aktif Hari Ini */}
                <StatsCard
                    label="Jadwal Hari Ini"
                    value={stats.activeToday}
                    color="green"
                    icon={<FiCalendar size={24} />}
                />

            </div>

            <div className="p-8 border border-dashed border-gray-700 rounded-xl text-center text-gray-500 bg-[#1e1e1e]/50">
                <p>Grafik Aktivitas / Log Sistem akan ditampilkan di sini (Next Development)</p>
            </div>

        </div>
    );
};

export default AdminDashboard;