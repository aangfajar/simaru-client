import { useLocation, useNavigate } from "react-router-dom";
import useBooking from "../hooks/useBooking"; // Logic
import BookingForm from "../components/BookingForm"; // UI

const BookingPage = () => {
    const location = useLocation();
    const navigate = useNavigate();

    // Panggil Logic
    const { submitBooking, loading } = useBooking();

    // Ambil data ruangan yang dikirim dari halaman List
    const room = location.state?.room;

    // Proteksi: Kalau user buka link langsung tanpa pilih ruangan
    if (!room) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[50vh] text-center">
                <h2 className="text-2xl font-bold text-white mb-2">Ups! Pilih Ruangan Dulu</h2>
                <p className="text-gray-400 mb-6">Kamu belum memilih ruangan mana yang mau dipinjam.</p>
                <button
                    onClick={() => navigate('/rooms')}
                    className="cursor-pointer px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
                >
                    Lihat Daftar Ruangan
                </button>
            </div>
        );
    }

    // Gabungkan Logic & UI
    const handleFormSubmit = (formData) => {
        submitBooking(room._id, formData);
    };

    return (
        <div className="mx-auto max-w-3xl animate-fade-in pt-10">
            <BookingForm
                roomName={room.room_name}
                onSubmit={handleFormSubmit}
                loading={loading}
            />
        </div>
    );
};

export default BookingPage;