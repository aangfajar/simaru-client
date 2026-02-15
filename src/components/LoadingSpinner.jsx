const LoadingSpinner = () => {
    return (
        // Container: Flexbox biar di tengah-tengah layar (secara vertikal & horizontal)
        <div className="flex min-h-[60vh] w-full items-center justify-center">

            {/* Lingkaran Spinner */}
            <div className="relative h-16 w-16">

                {/* Lingkaran Luar (Abu-abu diam) */}
                <div className="absolute h-full w-full rounded-full border-4 border-gray-700 opacity-50"></div>

                {/* Lingkaran Dalam (Biru muter) */}
                <div className="absolute h-full w-full animate-spin rounded-full border-4 border-blue-500 border-t-transparent"></div>

            </div>
        </div>
    );
};

export default LoadingSpinner;