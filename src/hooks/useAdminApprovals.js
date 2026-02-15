import { useState, useEffect } from "react";
import api from "../api/axiosInstance";
import { toast } from "react-toastify";

const useAdminApprovals = () => {
    const [approvals, setApprovals] = useState([]);
    const [loading, setLoading] = useState(true);

    // 1. Fetch Data (Cuma yang statusnya 'pending')
    const fetchPending = async () => {
        setLoading(true);
        try {
            const response = await api.get("/reservations/all");
            // Filter di frontend (atau backend kalau support filter query)
            const pendingData = response.data.data.filter(r => r.status === 'pending');
            setApprovals(pendingData);
        } catch (error) {
            console.error("Gagal ambil data approval:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchPending();
    }, []);

    // 2. Action Process (Approve/Reject)
    const processBooking = async (id, status, reason = "") => {
        try {
            await api.put(`/reservations/process/${id}`, {
                status,
                reason
        });

        toast.success(`Booking berhasil di-${status === 'approved' ? 'setujui' : 'tolak'}!`);
        
        // Refresh data (hapus item yang sudah diproses dari list biar gesit)
        setApprovals((prev) => prev.filter((item) => item._id !== id));
        
        } catch (error) {
            toast.error(error.response?.data?.message || "Gagal memproses data");
        }
    };

    return { approvals, loading, processBooking };
};

export default useAdminApprovals;