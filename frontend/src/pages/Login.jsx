import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { login } from "../api/jobApi";
import "../Styles/login.css";

export default function Login() {

    const [form, setForm] = useState({
        username: "",
        password: ""
    });

    const navigate = useNavigate();

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    const handleLogin = async (e) => {
        e.preventDefault();

        try {
            const res = await login(form);

            console.log("LOGIN RESPONSE:", res);

            const token = res?.token;
            const role = (res?.role ?? "USER").trim().toUpperCase();

            if (!token) {
                alert("Token missing from backend");
                return;
            }

            localStorage.setItem("token", token);
            localStorage.setItem("role", role);

            console.log("SAVED ROLE:", role);

            if (role === "ADMIN") {
                navigate("/admin");
            } else {
                navigate("/");
            }

        } catch (err) {
            console.error(err);
            alert(err.message || "Login failed");
        }
    };

    return (
        <div className="login-page">
            <form className="login-box" onSubmit={handleLogin}>
                <h2>Login</h2>

                <input
                    name="username"
                    placeholder="Username"
                    value={form.username}
                    onChange={handleChange}
                    required
                />

                <input
                    name="password"
                    type="password"
                    placeholder="Password"
                    value={form.password}
                    onChange={handleChange}
                    required
                />

                <button type="submit">
                    Login
                </button>
            </form>
        </div>
    );
}