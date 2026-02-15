import { useState } from "react";
import { FiCalendar, FiClock, FiFileText } from "react-icons/fi";

// 1. Import Library & Tema Gelapnya
import Flatpickr from "react-flatpickr";
import "flatpickr/dist/themes/dark.css"; // <--- Ini kuncinya biar gak putih

const BookingForm = ({ roomName, onSubmit, loading }) => {
    const [purpose, setPurpose] = useState("");

    // State kita pakai Date Object biar enak diolah Flatpickr
    const [startDate, setStartDate] = useState(new Date());
    const [startTime, setStartTime] = useState(new Date()); // Default jam sekarang

    const [endDate, setEndDate] = useState(new Date());
    const [endTime, setEndTime] = useState(new Date(new Date().setHours(new Date().getHours() + 1))); // Default +1 jam

    const handleSubmit = (e) => {
        e.preventDefault();

        // Helper: Gabungkan Tanggal dari Picker 1 + Jam dari Picker 2
        const combineDateAndTime = (dateObj, timeObj) => {
            const year = dateObj.getFullYear();
            const month = String(dateObj.getMonth() + 1).padStart(2, '0');
            const day = String(dateObj.getDate()).padStart(2, '0');

            const hours = String(timeObj.getHours()).padStart(2, '0');
            const minutes = String(timeObj.getMinutes()).padStart(2, '0');

            return `${year}-${month}-${day}T${hours}:${minutes}`;
        };

        onSubmit({
            purpose,
            start_time: combineDateAndTime(startDate, startTime),
            end_time: combineDateAndTime(endDate, endTime)
        });
    };

    // Settingan Custom untuk Flatpickr biar seragam sama Input kita
    const commonConfig = {
        className: "w-full bg-transparent text-white focus:outline-none cursor-pointer", // CSS Tailwind
        disableMobile: "true" // Paksa tampilan desktop yang keren
    };

    return (
        <div className="rounded-xl bg-[#1e1e1e] p-8 shadow-lg border border-gray-800">
            <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                Booking Ruangan: <span className="text-blue-500">{roomName}</span>
            </h2>

            <form onSubmit={handleSubmit} className="space-y-8">

                {/* KEPERLUAN */}
                <div>
                    <label className="block text-sm font-medium text-gray-400 mb-2">Keperluan</label>
                    <div className="relative">
                        <FiFileText className="absolute left-3 top-3 text-gray-500" />
                        <textarea
                            rows="2"
                            placeholder="Contoh: Rapat Hima..."
                            className="w-full rounded-lg bg-[#2a2a2a] border border-gray-700 py-2.5 pl-10 pr-4 text-white focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 transition"
                            value={purpose}
                            onChange={(e) => setPurpose(e.target.value)}
                            required
                        />
                    </div>
                </div>

                {/* --- BARIS MULAI --- */}
                <div>
                    <label className="block text-sm font-bold text-gray-300 mb-2 border-b border-gray-700 pb-1">
                        Waktu Mulai
                    </label>
                    <div className="grid grid-cols-2 gap-4">

                        {/* 1. PICKER TANGGAL */}
                        <div className="relative rounded-lg bg-[#2a2a2a] border border-gray-700 py-2.5 pl-10 pr-4 focus-within:border-blue-500 focus-within:ring-1 focus-within:ring-blue-500">
                            <FiCalendar className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
                            <Flatpickr
                                value={startDate}
                                onChange={([date]) => setStartDate(date)}
                                options={{ ...commonConfig, dateFormat: "d F Y" }}
                            />
                        </div>

                        {/* 2. PICKER JAM (Fleksibel!) */}
                        <div className="relative rounded-lg bg-[#2a2a2a] border border-gray-700 py-2.5 pl-10 pr-4 focus-within:border-blue-500 focus-within:ring-1 focus-within:ring-blue-500">
                            <FiClock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
                            <Flatpickr
                                value={startTime}
                                onChange={([date]) => setStartTime(date)}
                                options={{
                                    ...commonConfig,
                                    enableTime: true,
                                    noCalendar: true, // Cuma muncul jam
                                    dateFormat: "H:i", // Format 24 Jam
                                    time_24hr: true
                                }}
                            />
                        </div>
                    </div>
                </div>

                {/* --- BARIS SELESAI --- */}
                <div>
                    <label className="block text-sm font-bold text-gray-300 mb-2 border-b border-gray-700 pb-1">
                        Waktu Selesai
                    </label>
                    <div className="grid grid-cols-2 gap-4">

                        {/* 1. PICKER TANGGAL */}
                        <div className="relative rounded-lg bg-[#2a2a2a] border border-gray-700 py-2.5 pl-10 pr-4 focus-within:border-blue-500 focus-within:ring-1 focus-within:ring-blue-500">
                            <FiCalendar className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
                            <Flatpickr
                                value={endDate}
                                onChange={([date]) => setEndDate(date)}
                                options={{ ...commonConfig, dateFormat: "d F Y", minDate: startDate }}
                            />
                        </div>

                        {/* 2. PICKER JAM */}
                        <div className="relative rounded-lg bg-[#2a2a2a] border border-gray-700 py-2.5 pl-10 pr-4 focus-within:border-blue-500 focus-within:ring-1 focus-within:ring-blue-500">
                            <FiClock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
                            <Flatpickr
                                value={endTime}
                                onChange={([date]) => setEndTime(date)}
                                options={{
                                    ...commonConfig,
                                    enableTime: true,
                                    noCalendar: true,
                                    dateFormat: "H:i",
                                    time_24hr: true
                                }}
                            />
                        </div>
                    </div>
                </div>

                <button
                    type="submit"
                    disabled={loading}
                    className="cursor-pointer w-full rounded-lg bg-blue-600 py-3 font-bold text-white hover:bg-blue-700 disabled:opacity-50 transition shadow-lg shadow-blue-900/20"
                >
                    {loading ? "Sedang Mengajukan..." : "Ajukan Booking Sekarang"}
                </button>
            </form>
        </div>
    );
};

export default BookingForm;