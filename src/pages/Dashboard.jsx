import { useAuth } from "../context/AuthContext";
import { getGreeting } from "../utils/timeHelper";
import { FiClock, FiCalendar, FiBell, FiCheckCircle, FiXCircle, FiGrid } from "react-icons/fi";
import useDashboardData from "../hooks/useDashboard";

// Import Components UI
import StatsCard from "../components/StatsCard";
import UpcomingSchedule from "../components/UpcomingSchedule";
import NotificationList from "../components/NotificationList";
import LoadingSpinner from "../components/LoadingSpinner";

const Dashboard = () => {
  const { user } = useAuth();
  const { reservations, stats, loading } = useDashboardData();
  const greeting = getGreeting();

  if (loading) {
    return <div className="py-20"><LoadingSpinner /></div>;
  }

  return (
    <div className="mx-auto max-w-6xl animate-fade-in">
      <div className="mb-8 text-center">
        <h1 className="text-3xl font-bold text-white">
          {greeting}, {user?.username}
        </h1>
      </div>

      {/* 1. STATISTIK */}
      <div className="mb-2 flex items-center gap-2 text-sm text-gray-500">
        <FiClock /> Statistik Peminjaman Ruangan
      </div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 mb-8">
        <StatsCard
          label="Menunggu"
          value={stats.pending}
          color="blue"
          icon={<FiClock size={24} />}
        />
        <StatsCard
          label="Disetujui"
          value={stats.approved}
          color="green"
          icon={<FiCheckCircle size={24} />}
        />
        <StatsCard
          label="Ditolak"
          value={stats.rejected}
          color="red"
          icon={<FiXCircle size={24} />}
        />
        <StatsCard
          label="Total Pinjam"
          value={stats.total}
          color="yellow"
          icon={<FiGrid size={24} />}
        />
      </div>

      {/* 2. JADWAL MENDATANG */}
      <div className="mb-2 flex items-center gap-2 text-sm text-gray-500">
        <FiCalendar /> Jadwal Mendatang
      </div>
      <UpcomingSchedule reservations={reservations} />

      {/* 3. NOTIFIKASI */}
      <div className="mb-2 flex items-center gap-2 text-sm text-gray-500">
        <FiBell /> Notifikasi
      </div>
      <NotificationList reservations={reservations} />
    </div>
  );
};

export default Dashboard;