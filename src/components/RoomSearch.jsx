import { FiSearch } from "react-icons/fi";

const RoomSearch = ({ value, onChange }) => {
    return (
        <div className="relative w-full md:w-72">
            <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
            <input
                type="text"
                placeholder="Cari nama ruangan..."
                className="w-full rounded-lg bg-[#1e1e1e] border border-gray-700 py-2.5 pl-10 pr-4 text-white placeholder-gray-500 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 transition"
                value={value}
                onChange={(e) => onChange(e.target.value)}
            />
        </div>
    );
};

export default RoomSearch;