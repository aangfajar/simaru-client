import { useState, useEffect } from "react";
import api from "../api/axiosInstance";

const useDashboardData = () => {
    const [reservations, setReservations] = useState([]);
    const [stats, setStats] = useState({ pending: 0, approved: 0, rejected: 0, total: 0 });
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchData = async () => {
        try {
            const response = await api.get("/reservations/my");
            const data = response.data.data;

            setReservations(data);

            // --- UPDATE LOGIC HITUNG STATISTIK ---
            setStats({
                pending: data.filter((r) => r.status === "pending").length,
                
                // REVISI: Gabungkan 'approved' + 'completed'
                approved: data.filter((r) => r.status === "approved" || r.status === "completed").length,
                
                rejected: data.filter((r) => r.status === "rejected").length,
                total: data.length,
            });

        } catch (err) {
            console.error("Error fetching dashboard data:", err);
            setError(err);
        } finally {
            setLoading(false);
        }
        };

        fetchData();
    }, []);

    return { reservations, stats, loading, error };
};

export default useDashboardData;