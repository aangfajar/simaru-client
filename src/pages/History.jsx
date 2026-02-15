import useHistory from "../hooks/useHistory";
import StatusBadge from "../components/StatusBadge";
import LoadingSpinner from "../components/LoadingSpinner";
import { FiFilter, FiCalendar, FiClock, FiMapPin } from "react-icons/fi";

const History = () => {
    const { reservations, loading, filter, setFilter } = useHistory();

    if (loading) return <LoadingSpinner />;

    return (
        <div className="mx-auto max-w-6xl animate-fade-in pb-10">

            {/* HEADER & FILTER */}
            <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div>
                    <h1 className="text-3xl font-bold text-white">Riwayat Peminjaman</h1>
                    <p className="text-gray-400 mt-1">Daftar semua pengajuan peminjaman ruangan kamu.</p>
                </div>

                {/* Tombol Filter */}
                <div className="flex items-center gap-2 bg-[#1e1e1e] p-1 rounded-lg border border-gray-800">
                    {["all", "pending", "approved", "rejected", "cancelled", "completed"].map((status) => (
                        <button
                            key={status}
                            onClick={() => setFilter(status)}
                            className={`cursor-pointer px-4 py-1.5 rounded-md text-sm font-medium transition-all ${filter === status
                                ? "bg-gray-700 text-white shadow-sm"
                                : "text-gray-400 hover:text-white"
                                }`}
                        >
                            {status === "all" ? "Semua" : status.charAt(0).toUpperCase() + status.slice(1)}
                        </button>
                    ))}
                </div>
            </div>

            {/* TABEL LIST */}
            <div className="rounded-xl bg-[#1e1e1e] border border-gray-800 shadow-lg overflow-hidden">
                {reservations.length > 0 ? (
                    <div className="overflow-x-auto">
                        <table className="w-full text-left text-sm text-gray-400">
                            <thead className="bg-[#2a2a2a] text-gray-200 uppercase font-bold text-xs tracking-wider border-b border-gray-700">
                                <tr>
                                    <th className="px-6 py-4">Kode</th>
                                    <th className="px-6 py-4">Ruangan</th>
                                    <th className="px-6 py-4">Keperluan</th>
                                    <th className="px-6 py-4">Waktu Pelaksanaan</th>
                                    <th className="px-6 py-4">Status</th>
                                    <th className="px-6 py-4 text-right">Tanggal Pengajuan</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-800">
                                {reservations.map((res) => (
                                    <tr key={res._id} className="hover:bg-[#252525] transition">

                                        {/* Kode Peminjaman */}
                                        <td className="px-6 py-4">
                                            <span
                                                className="font-mono text-xs bg-gray-800 text-blue-300 px-2 py-1 rounded select-all cursor-pointer border border-gray-700 hover:border-blue-500 transition"
                                                title="Kode Booking Unik"
                                            >
                                                #{res._id.slice(-6).toUpperCase()}
                                            </span>
                                        </td>

                                        {/* Kolom Ruangan */}
                                        <td className="px-6 py-4">
                                            <div className="flex flex-col">
                                                <span className="font-bold text-white text-base">
                                                    {res.room_id?.room_name || "Ruangan Dihapus"}
                                                </span>
                                                <span className="text-xs flex items-center gap-1 mt-1">
                                                    <FiMapPin /> {res.room_id?.location}
                                                </span>
                                            </div>
                                        </td>

                                        {/* Kolom Keperluan */}
                                        <td className="px-6 py-4 max-w-xs truncate">
                                            {res.purpose}
                                            {res.status === 'rejected' && res.approval_info?.reason && (
                                                <div className="mt-1 text-xs text-red-400 italic">
                                                    Note: "{res.approval_info.reason}"
                                                </div>
                                            )}
                                        </td>

                                        {/* Kolom Waktu */}
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="flex flex-col gap-1">
                                                <div className="flex items-center gap-2 text-gray-300">
                                                    <FiCalendar className="text-blue-500" />
                                                    {new Date(res.start_time).toLocaleDateString("id-ID", { day: 'numeric', month: 'short', year: 'numeric' })}
                                                </div>
                                                <div className="flex items-center gap-2 text-xs">
                                                    <FiClock className="text-blue-500" />
                                                    {new Date(res.start_time).toLocaleTimeString("id-ID", { hour: '2-digit', minute: '2-digit' })} -
                                                    {new Date(res.end_time).toLocaleTimeString("id-ID", { hour: '2-digit', minute: '2-digit' })}
                                                </div>
                                            </div>
                                        </td>

                                        {/* Kolom Status */}
                                        <td className="px-6 py-4">
                                            <StatusBadge status={res.status} />
                                        </td>

                                        {/* Kolom Tanggal Pengajuan */}
                                        <td className="px-6 py-4 text-right text-xs text-gray-500">
                                            {new Date(res.createdAt).toLocaleDateString("id-ID", { day: 'numeric', month: 'short' })}
                                            <br />
                                            {new Date(res.createdAt).toLocaleTimeString("id-ID", { hour: '2-digit', minute: '2-digit' })}
                                        </td>

                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                ) : (
                    // Empty State kalau filter gak nemu hasil
                    <div className="flex flex-col items-center justify-center py-16 text-center">
                        <div className="bg-gray-800 p-4 rounded-full mb-4 opacity-50">
                            <FiFilter className="text-3xl text-gray-400" />
                        </div>
                        <h3 className="text-lg font-medium text-white">Tidak ada data ditemukan</h3>
                        <p className="text-gray-500 max-w-sm mt-1">
                            Belum ada riwayat peminjaman dengan status "{filter}".
                        </p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default History;