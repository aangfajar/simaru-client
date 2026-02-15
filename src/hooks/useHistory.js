import { useState, useEffect } from "react";
import api from "../api/axiosInstance";

const useHistory = () => {
    const [reservations, setReservations] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filter, setFilter] = useState("all"); // Buat fitur filter nanti

    useEffect(() => {
        const fetchHistory = async () => {
        try {
            const response = await api.get("/reservations/my");
            // Urutkan dari yang paling baru dibuat
            const sortedData = response.data.data.sort(
            (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
            );
            setReservations(sortedData);
        } catch (error) {
            console.error("Gagal ambil history:", error);
        } finally {
            setLoading(false);
        }
        };

        fetchHistory();
    }, []);

    // Logic Filter di Frontend aja biar cepat
    const filteredData = filter === "all" 
        ? reservations 
        : reservations.filter((r) => r.status === filter);

    return { reservations: filteredData, loading, filter, setFilter };
};

export default useHistory;