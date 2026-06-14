import "./index.css";

/* GLOBAL STYLES */
import "./Styles/nav.css";
import "./Styles/hero.css";
import "./Styles/services.css";
import "./Styles/about.css";
import "./Styles/contact.css";
import "./Styles/footer.css";
import "./Styles/login.css";
import "./Styles/jobs.css";

/* FEATURE STYLES */
import "./Styles/admin.css";
import "./Styles/applynow.css";
import "./Styles/status.css";

/* COMPONENTS */
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";

/* PAGES */
import Home from "./pages/Home";
import ApplyNow from "./pages/ApplyNow";
import Jobs from "./pages/Jobs";
import Admin from "./pages/Admin";
import Login from "./pages/Login";

/* ROUTE GUARD */
import AdminRoute from "./routes/AdminRoute.jsx";

import { Routes, Route } from "react-router-dom";
import CheckStatus from "./pages/CheckStatus";
function App() {
    return (
        <>
            <Navbar />

            <Routes>

                {/* ===================== */}
                {/* PUBLIC ROUTES */}
                {/* ===================== */}
                <Route path="/" element={<Home />} />
                <Route path="/apply-now" element={<ApplyNow />} />
                <Route path="/jobs/:type" element={<Jobs />} />

                {/* ===================== */}
                {/* AUTH ROUTES */}
                {/* ===================== */}
                <Route path="/login" element={<Login />} />

                {/* ===================== */}
                {/* ADMIN ROUTE (PROTECTED) */}
                {/* ===================== */}
                <Route
                    path="/admin"
                    element={
                        <AdminRoute>
                            <Admin />
                        </AdminRoute>
                    }
                />
                <Route
                    path="/check-status"
                    element={<CheckStatus />}
                />
            </Routes>

            <Footer />
            <ScrollToTop />
        </>
    );
}

export default App;