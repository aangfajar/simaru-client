import { useState } from "react";
import api from "../api/axiosInstance";
import { toast } from "react-toastify";

const useProfile = () => {
    const [loading, setLoading] = useState(false);

    const uploadAvatar = async (file) => {
        // 1. Validasi File (Harus Gambar)
        if (!file) return;
        if (!file.type.startsWith("image/")) {
            toast.error("File harus berupa gambar (JPG/PNG)!");
            return;
        }

        // 2. Siapkan FormData
        const formData = new FormData();
        formData.append("avatar", file);

        setLoading(true);
        const toastId = toast.loading("Mengupload foto...");

        try {
            // 3. Hit API Backend
            const response = await api.put("/users/avatar", formData, {
                headers: { "Content-Type": "multipart/form-data" },
        });

        // 4. Update Sukses
        toast.update(toastId, { 
            render: "Foto berhasil diganti!", 
            type: "success", 
            isLoading: false, 
            autoClose: 2000 
        });

        // 5. Update LocalStorage & Reload (Supaya data user sinkron)
        const currentUser = JSON.parse(localStorage.getItem("user"));
        currentUser.avatar = response.data.data.avatar;
        localStorage.setItem("user", JSON.stringify(currentUser));
        
        // Reload halaman agar AuthContext membaca data terbaru
        window.location.reload();

        } catch (error) {
            console.error(error);
            toast.update(toastId, { 
                render: error.response?.data?.message || "Gagal upload gambar", 
                type: "error", 
                isLoading: false, 
                autoClose: 3000 
        });
        } finally {
            setLoading(false);
        }
    };

    return { uploadAvatar, loading };
};

export default useProfile;