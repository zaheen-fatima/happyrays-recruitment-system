// import { useNavigate } from "react-router-dom";
//
// export default function AdminNavbar() {
//     const navigate = useNavigate();
//
//     const handleLogout = () => {
//         const confirmLogout = window.confirm("Are you sure you want to logout?");
//
//         if (confirmLogout) {
//             localStorage.removeItem("token");
//             localStorage.removeItem("role"); // if you store role
//             navigate("/login");
//         }
//     };
//
//     return (
//         <div className="admin-navbar">
//             <h2>Admin Panel</h2>
//
//             <button className="logout-btn" onClick={handleLogout}>
//                 Logout
//             </button>
//         </div>
//     );
// }