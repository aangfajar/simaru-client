import useAdminApprovals from "../../hooks/useAdminApprovals";
import ApprovalTable from "../../components/admin/ApprovalTable";
import LoadingSpinner from "../../components/LoadingSpinner";

const AdminApproval = () => {
    const { approvals, loading, processBooking } = useAdminApprovals();

    if (loading) return <LoadingSpinner />;

    return (
        <div className="animate-fade-in pb-10">
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-white">Persetujuan Peminjaman</h1>
                <p className="text-gray-400 mt-1">
                    Ada <span className="font-bold text-blue-400">{approvals.length}</span> pengajuan yang menunggu konfirmasi Anda.
                </p>
            </div>

            {/* Panggil Component Tabel */}
            <ApprovalTable data={approvals} onProcess={processBooking} />

        </div>
    );
};

export default AdminApproval;