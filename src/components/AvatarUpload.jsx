import { useRef } from "react";
import { FiCamera } from "react-icons/fi";

const AvatarUpload = ({ user, onUpload }) => {
    const fileInputRef = useRef(null);

    // Helper Inisial Nama (Misal: "Budi" -> "B")
    const getInitials = (name) => {
        return name ? name.charAt(0).toUpperCase() : "?";
    };

    // Trigger klik input file rahasia
    const handleCameraClick = () => {
        fileInputRef.current.click();
    };

    // Saat file dipilih
    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            onUpload(file); // Lempar file ke Logic (Hook)
        }
    };

    return (
        <div className="relative group">
            {/* Container Foto Bulat */}
            <div className="h-32 w-32 rounded-full bg-[#121212] p-1.5 transition-transform hover:scale-105">
                {user?.avatar ? (
                    // Jika punya foto
                    <img
                        src={user.avatar}
                        alt="Profile"
                        className="h-full w-full rounded-full object-cover border-4 border-[#1e1e1e]"
                    />
                ) : (
                    // Jika tidak punya foto (Inisial)
                    <div className="h-full w-full rounded-full bg-blue-600 flex items-center justify-center text-4xl font-bold text-white border-4 border-[#1e1e1e]">
                        {getInitials(user?.username)}
                    </div>
                )}
            </div>

            {/* Tombol Kamera */}
            <button
                onClick={handleCameraClick}
                className="absolute bottom-2 right-2 p-2 bg-gray-800 rounded-full text-white hover:bg-blue-600 border border-gray-600 shadow-lg cursor-pointer transition active:scale-95"
                title="Ganti Foto Profil"
            >
                <FiCamera size={16} />
            </button>

            {/* Input File Rahasia (Hidden) */}
            <input
                type="file"
                ref={fileInputRef}
                onChange={handleFileChange}
                className="hidden"
                accept="image/*"
            />
        </div>
    );
};

export default AvatarUpload;