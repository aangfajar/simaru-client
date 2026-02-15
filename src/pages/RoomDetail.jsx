import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import useRoomDetail from "../hooks/useRoomDetail";
import Calendar from "react-calendar";
import { FiMapPin, FiUsers, FiCheckCircle, FiInfo } from "react-icons/fi"; // Tambah Icon Info
import LoadingSpinner from "../components/LoadingSpinner";
import { isWithinInterval, parseISO, startOfDay, endOfDay, setHours, setMinutes } from "date-fns";

const RoomDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { room, bookings, loading } = useRoomDetail(id);
    const [date, setDate] = useState(new Date());

    if (loading) return <LoadingSpinner />;
    if (!room) return <div className="text-white text-center p-10">Ruangan tidak ditemukan</div>;

    // --- LOGIC 1: KALENDER DOT ---
    // Kita ganti logikanya: Titik di kalender artinya "ADA KEGIATAN" (Bukan penuh)
    // Warnanya kita ganti jadi Oranye biar gak menakutkan
    const hasBooking = (dateToCheck) => {
        return bookings.some((b) => {
            const start = startOfDay(parseISO(b.start_time));
            const end = endOfDay(parseISO(b.end_time));
            return isWithinInterval(dateToCheck, { start, end });
        });
    };

    // --- LOGIC 2: CEK SLOT JAM (FITUR BARU) ---
    // Fungsi untuk mengecek apakah Jam tertentu (misal 08:00) sedang dipakai?
    const isSlotBooked = (hour) => {
        // Buat objek waktu berdasarkan tanggal yang dipilih di kalender + jam yg dicek
        const timeToCheck = setMinutes(setHours(date, hour), 0);

        return bookings.some((b) => {
            const start = parseISO(b.start_time);
            const end = parseISO(b.end_time);
            // Cek apakah jam tsb ada di dalam range booking
            return isWithinInterval(timeToCheck, { start, end });
        });
    };

    // Kita generate list jam operasional (misal 07:00 s/d 21:00)
    const operationalHours = Array.from({ length: 15 }, (_, i) => i + 7);

    return (
        <div className="mx-auto max-w-6xl animate-fade-in pb-10">
            <button onClick={() => navigate(-1)} className="mb-4 text-gray-400 hover:text-white text-sm">
                &larr; Kembali
            </button>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

                {/* KOLOM KIRI (Info) - Biarkan Tetap Sama */}
                <div className="lg:col-span-2 space-y-6">
                    <div className="rounded-2xl overflow-hidden h-64 md:h-96 w-full relative group">
                        <img
                            src={room.image_url || "https://via.placeholder.com/800x600"}
                            alt={room.room_name}
                            className="w-full h-full object-cover transition duration-700 group-hover:scale-105"
                        />
                        <div className="absolute top-4 right-4 bg-green-500 text-white px-3 py-1 rounded-full text-xs font-bold uppercase flex items-center gap-1 shadow-lg">
                            <FiCheckCircle /> Available
                        </div>
                    </div>
                    <div>
                        <h1 className="text-3xl font-bold text-white mb-2">{room.room_name}</h1>
                        <div className="flex items-center gap-4 text-gray-400 text-sm mb-4">
                            <span className="flex items-center gap-1"><FiMapPin /> {room.location}</span>
                            <span className="flex items-center gap-1"><FiUsers /> {room.capacity} Orang</span>
                        </div>
                        <p className="text-gray-300 leading-relaxed">
                            {room.description || "Tidak ada deskripsi detail untuk ruangan ini."}
                        </p>
                    </div>
                    <div>
                        <h3 className="text-white font-semibold mb-3">Fasilitas Ruangan</h3>
                        <div className="flex flex-wrap gap-3">
                            {room.facilities.map((item, idx) => (
                                <span key={idx} className="px-3 py-1.5 bg-[#2a2a2a] text-gray-300 rounded-lg text-sm border border-gray-700">
                                    {item}
                                </span>
                            ))}
                        </div>
                    </div>
                </div>

                {/* KOLOM KANAN (Kalender & Slot) */}
                <div className="space-y-6">

                    {/* 1. KALENDER */}
                    <div className="bg-[#1e1e1e] p-6 rounded-2xl shadow-lg border border-gray-800">
                        <h3 className="text-white font-semibold mb-4 text-center">Kalender Ruangan</h3>
                        <Calendar
                            onChange={setDate}
                            value={date}
                            tileClassName={({ date }) => hasBooking(date) ? 'booked-date' : null}
                        />

                        {/* Legend Sederhana */}
                        <div className="mt-4 flex items-center justify-center gap-4 text-xs text-gray-400">
                            <span className="flex items-center gap-1">
                                <div className="w-2 h-2 bg-orange-500 rounded-full"></div> Ada Kegiatan
                            </span>
                            <span className="flex items-center gap-1">
                                <div className="w-2 h-2 bg-gray-600 rounded-full border border-gray-500"></div> Kosong
                            </span>
                        </div>
                    </div>

                    {/* 2. VISUALISASI SLOT JAM (FITUR BARU) */}
                    <div className="bg-[#1e1e1e] p-6 rounded-2xl shadow-lg border border-gray-800">
                        <div className="flex items-center justify-between mb-4">
                            <h4 className="text-gray-200 text-sm font-semibold">
                                Status: {date.toLocaleDateString("id-ID", { day: 'numeric', month: 'long' })}
                            </h4>
                            <span className="text-[10px] text-gray-500 bg-gray-800 px-2 py-1 rounded">07:00 - 21:00</span>
                        </div>

                        {/* Grid Kotak-kotak Jam */}
                        <div className="grid grid-cols-5 gap-2">
                            {operationalHours.map((hour) => {
                                const booked = isSlotBooked(hour);
                                return (
                                    <div
                                        key={hour}
                                        className={`text-center py-2 rounded text-xs font-bold transition-all cursor-default
                                            ${booked
                                                ? "bg-red-900/40 text-red-500 border border-red-900/50"
                                                : "bg-green-900/30 text-green-400 border border-green-900/50 hover:bg-green-900/50"
                                            }`}
                                        title={booked ? "Terisi" : "Tersedia"}
                                    >
                                        {hour < 10 ? `0${hour}` : hour}:00
                                    </div>
                                );
                            })}
                        </div>

                        <div className="mt-4 text-xs text-gray-500 flex gap-2 items-start">
                            <FiInfo className="mt-0.5 shrink-0" />
                            <p>Kotak <span className="text-green-400">Hijau</span> menandakan jam tersebut kosong & bisa dibooking.</p>
                        </div>
                    </div>

                    {/* 3. Tombol Booking */}
                    <button
                        onClick={() => navigate('/booking', { state: { room } })}
                        className="cursor-pointer w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl shadow-lg shadow-blue-900/20 transition transform active:scale-95"
                    >
                        Ajukan Peminjaman
                    </button>

                </div>
            </div>
        </div>
    );
};

export default RoomDetail;