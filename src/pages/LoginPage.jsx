import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate, Link } from "react-router-dom";

// Import gambar logo dari folder assets
// PASTIKAN kamu sudah menaruh file 'logo-simaru.png' di folder src/assets/
import logoSimaru from "../assets/images/logo.png";

const LoginPage = () => {
    const [identifier, setIdentifier] = useState("");
    const [password, setPassword] = useState("");

    const { login } = useAuth();
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();

        // Panggil fungsi login
        // Sekarang variabel 'userData' akan berisi { username, email, role, ... }
        const userData = await login(identifier, password);

        // Cek apakah login sukses (ada datanya)
        if (userData) {

            // LOGIKA REDIRECT BERDASARKAN ROLE
            if (userData.role === 'admin') {
                navigate("/admin/dashboard"); // Admin ke Dashboard Admin
            } else {
                navigate("/dashboard");       // User biasa ke Dashboard User
            }

        }
    };

    return (
        // Container Utama: Latar belakang gelap penuh layar
        <div className="flex min-h-screen flex-col items-center justify-center bg-[#1a1a1a] p-4">

            {/* Bagian Logo di atas Card */}
            <div className="mb-8 text-center">
                <img
                    src={logoSimaru}
                    alt="Simaru Logo"
                    className="w-48 mx-auto" // Atur lebar logo sesuai kebutuhan
                />
            </div>

            {/* Card Login: Kotak gelap dengan shadow */}
            <div className="w-full max-w-sm rounded-xl bg-[#2a2a2a] p-8 shadow-2xl border border-gray-800/50">
                <h2 className="mb-8 text-center text-3xl font-medium text-gray-300 font-sans">
                    Login
                </h2>

                <form onSubmit={handleLogin} className="space-y-5">
                    {/* Input Username */}
                    <div>
                        <input
                            type="text"
                            placeholder="Username"
                            className="w-full rounded-md bg-white px-4 py-3 text-gray-800 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-gray-500 transition"
                            value={identifier}
                            onChange={(e) => setIdentifier(e.target.value)}
                            required
                        />
                    </div>

                    {/* Input Password */}
                    <div>
                        <input
                            type="password"
                            placeholder="Password"
                            className="w-full rounded-md bg-white px-4 py-3 text-gray-800 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-gray-500 transition"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                    </div>

                    {/* Tombol Masuk */}
                    <button
                        type="submit"
                        className="w-full rounded-md bg-[#6b7280] py-3 font-bold text-gray-100 hover:bg-[#5a606b] transition duration-200 shadow-md mt-4"
                    >
                        Masuk
                    </button>
                </form>

                {/* Link Lupa Password */}
                <div className="mt-6 text-center">
                    <Link to="#" className="text-sm text-blue-400 hover:underline transition">
                        Lupa Password?
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default LoginPage;