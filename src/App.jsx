import { BrowserRouter as Router } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

// Import Peta Jalan yang baru kita buat
import AppRoutes from "./routes/AppRoutes"; 

function App() {
  return (
    <Router>
      <ToastContainer position="top-right" autoClose={3000} theme="colored" />
      <AppRoutes /> 
    </Router>
  );
}

export default App;