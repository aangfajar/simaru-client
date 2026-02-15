import { Link, useLocation } from "react-router-dom";
// Import Icon tambahan (FiGrid, FiCheckSquare) untuk menu admin
import { FiHome, FiList, FiPlusSquare, FiClock, FiUser, FiSettings, FiGrid, FiCheckSquare } from "react-icons/fi";

const Sidebar = ({ user, logout }) => {
    const location = useLocation();

    // 1. Menu untuk User Biasa (Mahasiswa/Dosen)
    const userMenus = [
        { name: "Beranda", path: "/dashboard", icon: <FiHome /> },
        { name: "Daftar ruangan", path: "/rooms", icon: <FiList /> },
        { name: "Ajukan peminjaman", path: "/booking", icon: <FiPlusSquare /> },
        { name: "Riwayat peminjaman", path: "/history", icon: <FiClock /> },
        { name: "Akun", path: "/profile", icon: <FiUser /> },
    ];

    // 2. Menu Khusus Admin
    const adminMenus = [
        { name: "Dashboard Admin", path: "/admin/dashboard", icon: <FiHome /> }, // Dashboard sama aja dulu
        { name: "Kelola Ruangan", path: "/admin/rooms", icon: <FiGrid /> },
        { name: "Persetujuan", path: "/admin/approvals", icon: <FiCheckSquare /> },
        // Admin juga butuh akses akun sendiri
        { name: "Akun Saya", path: "/profile", icon: <FiUser /> },
    ];

    // 3. Logic Penentu Menu
    // Kalau role-nya 'admin', pakai adminMenus. Selain itu userMenus.
    const menus = user?.role === 'admin' ? adminMenus : userMenus;

    return (
        <aside className="w-64 flex-shrink-0 bg-[#1e1e1e] flex flex-col justify-between border-r border-gray-800 transition-all duration-300">
            <div>

                {/* --- PROFILE HEADER --- */}
                <div className="p-6 flex items-center justify-between">
                    <div className="flex items-center gap-3">

                        {/* Foto Profil (Logic Avatar yang tadi) */}
                        <div className={`h-8 w-8 rounded-full overflow-hidden shrink-0 border ${user?.role === 'admin' ? 'border-red-500' : 'border-gray-600'
                            }`}>
                            {user?.avatar ? (
                                <img
                                    src={user.avatar}
                                    alt="User"
                                    className="h-full w-full object-cover"
                                />
                            ) : (
                                <div className={`h-full w-full flex items-center justify-center text-white font-bold text-xs ${user?.role === 'admin' ? 'bg-red-600' : 'bg-blue-500'
                                    }`}>
                                    {user?.username?.charAt(0).toUpperCase()}
                                </div>
                            )}
                        </div>

                        <div className="overflow-hidden">
                            <span className="block font-semibold text-sm text-gray-200 truncate max-w-[120px]" title={user?.username}>
                                {user?.username || "Guest"}
                            </span>

                            {/* Badge Administrator */}
                            {user?.role === 'admin' && (
                                <span className="text-[10px] text-red-400 font-mono uppercase tracking-wider block -mt-0.5">
                                    Administrator
                                </span>
                            )}
                        </div>
                    </div>
                    <FiSettings className="cursor-pointer text-gray-400 hover:text-white transition" />
                </div>

                {/* --- MENU LIST --- */}
                <div className="px-4">
                    <nav className="space-y-1">
                        {menus.map((menu) => {
                            const isActive = location.pathname === menu.path;
                            return (
                                <Link
                                    key={menu.name}
                                    to={menu.path}
                                    className={`flex items-center gap-3 rounded-lg px-4 py-3 text-sm transition-all duration-200 
                                            ${isActive
                                            ? "bg-[#3a3a3a] text-white font-medium shadow-md"
                                            : "text-gray-400 hover:bg-[#2a2a2a] hover:text-gray-200"}`}
                                >
                                    <span className="text-lg">{menu.icon}</span>
                                    <span>{menu.name}</span>
                                </Link>
                            );
                        })}
                    </nav>
                </div>
            </div>

            {/* --- LOGOUT BUTTON --- */}
            <div className="p-6">
                <button
                    onClick={logout}
                    className=" cursor-pointer w-full rounded bg-[#4a4a4a] py-2 text-sm font-semibold text-gray-200 hover:bg-[#5a5a5a] hover:text-white transition shadow-sm"
                >
                    LogOut
                </button>
            </div>
        </aside>
    );
};

export default Sidebar;