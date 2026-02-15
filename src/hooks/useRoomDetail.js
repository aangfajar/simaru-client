import { useState, useEffect } from "react";
import api from "../api/axiosInstance";

const useRoomDetail = (roomId) => {
    const [room, setRoom] = useState(null);
    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!roomId) return;

        const fetchData = async () => {
        setLoading(true);
        try {
            const roomRes = await api.get(`/rooms/${roomId}`);
            setRoom(roomRes.data.data);

            const bookingRes = await api.get(`/reservations/room/${roomId}`);
            setBookings(bookingRes.data.data);

        } catch (error) {
            console.error("Error detail room:", error);
        } finally {
            setLoading(false);
        }
        };

        fetchData();
    }, [roomId]);

    return { room, bookings, loading };
};

export default useRoomDetail;