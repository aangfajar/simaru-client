import { useState, useEffect } from "react";
import api from "../api/axiosInstance";

const useAdminStats = () => {
    const [stats, setStats] = useState({
        totalRooms: 0,
        pendingBookings: 0,
        activeToday: 0,
        totalUsers: 0 // Kalau nanti ada endpoint users
    });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            setLoading(true);
            try {
                // Kita panggil 2 API sekaligus secara paralel biar cepat
                const [roomsRes, bookingsRes] = await Promise.all([
                    api.get("/rooms"),
                    api.get("/reservations/all")
                ]);

                const rooms = roomsRes.data.data;
                const bookings = bookingsRes.data.data;

                // --- HITUNG STATISTIK ---
                
                // 1. Total Ruangan
                const totalRooms = rooms.length;

                // 2. Booking Pending (Perlu di-approve)
                const pendingBookings = bookings.filter(b => b.status === 'pending').length;

                // 3. Booking Aktif Hari Ini (Sedang berlangsung / akan berlangsung hari ini)
                const today = new Date().toDateString();
                const activeToday = bookings.filter(b => {
                    const bookingDate = new Date(b.start_time).toDateString();
                    return b.status === 'approved' && bookingDate === today;
                }).length;

                setStats({ totalRooms, pendingBookings, activeToday });

            } catch (error) {
                console.error("Gagal memuat statistik admin:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, []);

    return { stats, loading };
};

export default useAdminStats;