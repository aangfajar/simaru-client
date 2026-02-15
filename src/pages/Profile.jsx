import { useAuth } from "../context/AuthContext";
import useProfile from "../hooks/useProfile";       // Import Logic
import AvatarUpload from "../components/AvatarUpload"; // Import UI
import { FiUser, FiMail, FiShield } from "react-icons/fi";

const Profile = () => {
    const { user, logout } = useAuth();
    const { uploadAvatar } = useProfile(); // Panggil fungsi upload dari Hook

    return (
        <div className="mx-auto max-w-3xl animate-fade-in pt-10">

            <div className="rounded-2xl bg-[#1e1e1e] border border-gray-800 shadow-xl overflow-hidden relative">
                {/* Banner */}
                <div className="h-32 bg-gradient-to-r from-blue-900 to-purple-900"></div>

                <div className="px-8 pb-8">
                    <div className="cursor-pointer relative -mt-16 mb-6 flex justify-between items-end">

                        {/* --- COMPONENT AVATAR --- */}
                        {/* Kita tinggal pasang komponennya dan kasih data yang dibutuhkan */}
                        <AvatarUpload user={user} onUpload={uploadAvatar} />

                        {/* Tombol Logout */}
                        <button
                            onClick={logout}
                            className="cursor-pointer px-6 py-2 bg-red-900/30 text-red-400 border border-red-800 rounded-lg hover:bg-red-900/50 transition font-medium text-sm"
                        >
                            Log Out
                        </button>
                    </div>

                    <h1 className="text-3xl font-bold text-white mb-1">{user?.username}</h1>
                    <p className="text-gray-400">Mahasiswa Universitas Muhammadiyah Gresik</p>

                    {/* Grid Informasi Detail */}
                    <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">

                        {/* Info Username */}
                        <div className="p-4 rounded-xl bg-[#2a2a2a] border border-gray-700 flex items-start gap-4">
                            <div className="p-3 rounded-lg bg-blue-900/30 text-blue-400">
                                <FiUser size={20} />
                            </div>
                            <div>
                                <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">Username</p>
                                <p className="text-white font-medium">{user?.username}</p>
                            </div>
                        </div>

                        {/* Info Email */}
                        <div className="p-4 rounded-xl bg-[#2a2a2a] border border-gray-700 flex items-start gap-4">
                            <div className="p-3 rounded-lg bg-green-900/30 text-green-400">
                                <FiMail size={20} />
                            </div>
                            <div>
                                <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">Email Kampus</p>
                                <p className="text-white font-medium">{user?.email}</p>
                            </div>
                        </div>

                        {/* Info Role */}
                        <div className="p-4 rounded-xl bg-[#2a2a2a] border border-gray-700 flex items-start gap-4">
                            <div className="p-3 rounded-lg bg-purple-900/30 text-purple-400">
                                <FiShield size={20} />
                            </div>
                            <div>
                                <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">Status Akun</p>
                                <div className="flex items-center gap-2">
                                    <p className="text-white font-medium capitalize">{user?.role}</p>
                                    {user?.role === 'admin' && (
                                        <span className="px-2 py-0.5 rounded text-[10px] bg-red-600 text-white font-bold">ADMIN</span>
                                    )}
                                </div>
                            </div>
                        </div>

                    </div>
                </div>
            </div>

            <div className="mt-8 text-center text-gray-600 text-sm">
                <p>&copy; 2025 Simaru UMG. All rights reserved.</p>
                <p className="mt-1">Version 1.0.0</p>
            </div>

        </div>
    );
};

export default Profile;