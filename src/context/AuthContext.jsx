import { createContext, useState, useEffect, useContext } from "react";
import api from "../api/axiosInstance";
import { toast } from "react-toastify";

// 1. Bikin Context (Wadah data global)
const AuthContext = createContext();

// 2. Bikin Provider (Penyedia data untuk seluruh aplikasi)
export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true); // Cek status loading awal

    // Efek Samping: Pas web pertama dibuka, cek LocalStorage
    useEffect(() => {
        const checkUserLoggedIn = async () => {
            const storedToken = localStorage.getItem("token");
            const storedUser = localStorage.getItem("user");

            if (storedToken && storedUser) {
                // Kalau ada data tersimpan, masukkan ke State aplikasi
                setUser(JSON.parse(storedUser));
            }
            setLoading(false); // Selesai loading
        };

        checkUserLoggedIn();
    }, []);

    // --- FUNGSI LOGIN ---
    const login = async (identifier, password) => {
        try {
        const response = await api.post("/users/login", { identifier, password });
        
        const { token, ...userData } = response.data.data;

        localStorage.setItem("token", token);
        localStorage.setItem("user", JSON.stringify(userData));

        setUser(userData);
        
        toast.success("Login Berhasil! 🔥");
        
        // PERUBAHAN DISINI:
        // Kembalikan object userData, biar LoginPage bisa baca role-nya
        return userData; 

        } catch (error) {
            const msg = error.response?.data?.message || "Login Gagal";
            toast.error(msg);
            return null; // Kembalikan null kalau gagal
        }
    };

    // --- FUNGSI LOGOUT ---
    const logout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        setUser(null);
        toast.info("Anda telah logout 👋");
        window.location.href = "/login"; // Redirect paksa
    };

    // Data/Fungsi yang bisa dipakai komponen lain
    const value = {
        user,
        loading,
        login,
        logout,
    };

    return (
        <AuthContext.Provider value={value}>
            {!loading && children} 
        </AuthContext.Provider>
    );
};

// 3. Custom Hook biar gampang manggilnya
// Nanti di halaman lain tinggal ketik: const { user } = useAuth();
export const useAuth = () => {
    return useContext(AuthContext);
};