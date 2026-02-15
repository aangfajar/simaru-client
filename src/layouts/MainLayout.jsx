import { Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import Sidebar from "../components/Sidebar";

const MainLayout = () => {
    const { user, logout } = useAuth();

    return (
        <div className="flex h-screen w-full bg-[#121212] text-gray-300 overflow-hidden font-sans">
            {/* Sidebar Component */}
            <Sidebar user={user} logout={logout} />
            {/* Konten Halaman */}
            <main className="flex-1 overflow-y-auto bg-[#121212] p-8">
                <Outlet />
            </main>
        </div>
    );
};

export default MainLayout;