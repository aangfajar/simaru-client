import { useState, useEffect } from "react";
import api from "../api/axiosInstance";
import { toast } from "react-toastify";

const useAdminRooms = () => {
    const [rooms, setRooms] = useState([]);
    const [loading, setLoading] = useState(true);
    

    const toFormData = (data) => {
        const formData = new FormData();
        // Loop semua key di object data
        Object.keys(data).forEach((key) => {
            // Kalau key-nya 'image', dan ada isinya (File Object), masukkan
            if (key === 'image' && data[key]) {
                formData.append('image', data[key]);
            } 
            // Kalau bukan image, masukkan sebagai teks
            else if (key !== 'image') {
                formData.append(key, data[key]);
            }
        });
        return formData;
    };

    // 1. Fetch Data
    const fetchRooms = async () => {
        setLoading(true);
        try {
            const response = await api.get("/rooms");
            setRooms(response.data.data);
        // eslint-disable-next-line no-unused-vars
        } catch (error) {
            toast.error("Gagal mengambil data ruangan");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchRooms();
    }, []);

    // 2. Create Room
    const createRoom = async (dataPayload) => {
        try {
            // Convert ke FormData
            const formData = toFormData(dataPayload);
            
            // Header 'Content-Type': 'multipart/form-data' otomatis dihandle axios kalau datanya FormData
            await api.post("/rooms", formData);
            
            toast.success("Ruangan berhasil ditambahkan!");
            fetchRooms();
            return true;
        } catch (error) {
            toast.error(error.response?.data?.message || "Gagal menambah ruangan");
            return false;
        }
    };

    // 3. Update Room
    const updateRoom = async (id, dataPayload) => {
        try {
            const formData = toFormData(dataPayload);
            await api.put(`/rooms/${id}`, formData);
            toast.success("Ruangan berhasil diupdate!");
            fetchRooms();
            return true;
        } catch (error) {
            toast.error(error.response?.data?.message || "Gagal update ruangan");
            return false;
        }
    };

    // 4. Delete Room
    const deleteRoom = async (id) => {
        if (!window.confirm("Yakin ingin menghapus ruangan ini?")) return;

        try {
            await api.delete(`/rooms/${id}`);
            toast.success("Ruangan berhasil dihapus!");
            fetchRooms();
        // eslint-disable-next-line no-unused-vars
        } catch (error) {
            toast.error("Gagal menghapus ruangan");
        }
    };

    return { rooms, loading, createRoom, updateRoom, deleteRoom };
};

export default useAdminRooms;