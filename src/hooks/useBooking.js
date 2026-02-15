import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axiosInstance";
import { toast } from "react-toastify";

const useBooking = () => {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);

    const submitBooking = async (roomId, formData) => {
        // 1. Validasi Input
        if (!roomId) {
            toast.error("Data ruangan tidak valid!");
            return;
        }

        if (!formData.purpose || !formData.start_time || !formData.end_time) {
            toast.error("Semua field wajib diisi!");
            return;
        }

        // 2. Validasi Logika Waktu
        const start = new Date(formData.start_time);
        const end = new Date(formData.end_time);
        const now = new Date();

        if (start < now) {
            toast.error("Waktu mulai tidak boleh di masa lalu!");
            return;
        }

        if (end <= start) {
            toast.error("Waktu selesai harus lebih akhir dari waktu mulai!");
            return;
        }

        // 3. Kirim ke API
        setLoading(true);
        try {
            await api.post("/reservations", {
                room_id: roomId,
                purpose: formData.purpose,
                start_time: formData.start_time,
                end_time: formData.end_time,
            });

            toast.success("Pengajuan berhasil! Menunggu persetujuan admin.");
            navigate("/dashboard"); // Redirect ke dashboard kalau sukses
            
        } catch (error) {
            const msg = error.response?.data?.message || "Gagal melakukan booking.";
            toast.error(msg);
        } finally {
            setLoading(false);
        }
    };

    return {
        submitBooking,
        loading
    };
};

export default useBooking;