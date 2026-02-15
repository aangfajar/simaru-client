export const getGreeting = () => {
  const hour = new Date().getHours(); // Ambil jam saat ini (0-23)

    if (hour >= 5 && hour < 12) {
        return "Good Morning";    // 05.00 - 11.59
    } else if (hour >= 12 && hour < 18) {
        return "Good Afternoon";  // 12.00 - 17.59
    } else if (hour >= 18 && hour < 22) {
        return "Good Evening";    // 18.00 - 21.59
    } else {
        return "Good Night";      // 22.00 - 04.59
    }
};

export const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString("id-ID", {
        weekday: 'long', 
        day: 'numeric', 
        month: 'long'
    });
};

export const isToday = (dateString) => {
    const date = new Date(dateString);
    const today = new Date();

    return (
        date.getDate() === today.getDate() &&
        date.getMonth() === today.getMonth() &&
        date.getFullYear() === today.getFullYear()
    );
};