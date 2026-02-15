import { useState, useEffect } from "react";
import api from "../api/axiosInstance";

const useRoomList = () => {
    const [rooms, setRooms] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState("");

    // 1. Fetch Data
    useEffect(() => {
        const fetchRooms = async () => {
        try {
            const response = await api.get("/rooms");
            setRooms(response.data.data);
        } catch (error) {
            console.error("Gagal ambil data ruangan:", error);
        } finally {
            setLoading(false);
        }
        };

        fetchRooms();
    }, []);

    // 2. Filter Logic
    // Hook ini yang bertanggung jawab menyaring data
    const filteredRooms = rooms.filter((room) =>
        room.room_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        room.location.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return {
        rooms: filteredRooms, // Kembalikan data yang SUDAH difilter
        loading,
        searchTerm,
        setSearchTerm // Kembalikan fungsi setter biar UI bisa ubah search text
    };
};

export default useRoomList;