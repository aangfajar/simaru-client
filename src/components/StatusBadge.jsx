const StatusBadge = ({ status }) => {
    const styles = {
        pending: "bg-blue-900/30 text-blue-400 border-blue-800",
        approved: "bg-green-900/30 text-green-400 border-green-800",
        rejected: "bg-red-900/30 text-red-400 border-red-800",
        cancelled: "bg-gray-700 text-gray-400 border-gray-600",
        completed: "bg-purple-900/30 text-purple-400 border-purple-800",
    };

    const labels = {
        pending: "Menunggu",
        approved: "Disetujui",
        rejected: "Ditolak",
        cancelled: "Dibatalkan",
        completed: "Selesai",
    };

    return (
        <span className={`px-3 py-1 rounded-full text-xs font-medium border ${styles[status] || styles.pending} uppercase tracking-wide`}>
            {labels[status] || status}
        </span>
    );
};

export default StatusBadge;