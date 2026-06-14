import "../Styles/nav.css";
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { useNavigate, useLocation, Link } from "react-router-dom";

export default function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    const navigate = useNavigate();
    const location = useLocation();

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const scrollTo = (id) => {
        if (location.pathname !== "/") {
            navigate("/", { state: { scrollTo: id } });
            setMenuOpen(false);
            return;
        }

        const el = document.getElementById(id);
        if (el) {
            el.scrollIntoView({ behavior: "smooth" });
            setMenuOpen(false);
        }
    };

    return (
        <header className={`navbar ${scrolled ? "scrolled" : ""}`}>
            <div className="nav-container">

                {/* LOGO */}
                <div className="logo" onClick={() => scrollTo("home")}>
                    <img
                        src="https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=375,fit=crop,q=95/YleQq21jK2u6p0gp/happyrays-logo-YD0wBD5bWBhnygVg.jpeg"
                        alt="logo"
                    />
                </div>

                {/* NAV LINKS */}
                <nav className="nav-links">
                    <a onClick={() => scrollTo("home")}>Home</a>
                    <a onClick={() => scrollTo("services")}>Services</a>

                    <Link to="/apply-now" onClick={() => setMenuOpen(false)}>
                        Apply Now
                    </Link>
                    <Link to="/check-status">
                        Check Status
                    </Link>
                  

                    <a onClick={() => scrollTo("footer-box")}>Contact Us</a>
                    <a onClick={() => scrollTo("about")}>About</a>
                </nav>

                {/* SOCIAL ICONS */}
                <div className="nav-social">

                    <a href="https://www.instagram.com/jobs.happyrays/" target="_blank" className="instagram">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M7 2C4.2 2 2 4.2 2 7v10c0 2.8 2.2 5 5 5h10c2.8 0 5-2.2 5-5V7c0-2.8-2.2-5-5-5H7zm5 4.5A5.5 5.5 0 1 1 6.5 12 5.5 5.5 0 0 1 12 6.5zm6-1.8a1.3 1.3 0 1 1-1.3 1.3A1.3 1.3 0 0 1 18 4.7zM12 8a4 4 0 1 0 4 4 4 4 0 0 0-4-4z"/>
                        </svg>
                    </a>

                    <a href="https://www.linkedin.com/" target="_blank" className="linkedin">
                        <svg width="18" height="18" viewBox="0 0 16 16" fill="currentColor">
                            <path d="M1.146 1.146C.417 1.875.417 3.025 1.146 3.754c.729.729 1.879.729 2.607 0 .729-.729.729-1.879 0-2.608-.728-.728-1.878-.728-2.607 0zM0 5h3v10H0V5zm5 0h2.8v1.4h.04c.39-.74 1.34-1.52 2.76-1.52C14.4 4.88 16 6.28 16 9.4V15h-3V9.9c0-1.2-.02-2.7-1.65-2.7-1.65 0-1.9 1.3-1.9 2.6V15H5V5z"/>
                        </svg>
                    </a>
                    <Link to="/admin" className="admin-nav-btn" onClick={() => setMenuOpen(false)}>
                       LogIn as Admin
                    </Link>
                </div>

                {/* MOBILE ICON */}
                <div className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)}>
                    {menuOpen ? <X /> : <Menu />}
                </div>
            </div>

            {/* MOBILE MENU */}
            <div className={`mobile-menu ${menuOpen ? "open" : ""}`}>
                <a onClick={() => scrollTo("home")}>Home</a>
                <a onClick={() => scrollTo("services")}>Services</a>

                <Link to="/apply-now" onClick={() => setMenuOpen(false)}>
                    Apply Now
                </Link>
                <Link to="/check-status">
                    Check Status
                </Link>


                <a onClick={() => scrollTo("contact")}>Contact</a>
                <a onClick={() => scrollTo("about")}>About</a>
                {/* 🔥 ADDED ADMIN IN MOBILE MENU */}
                <Link to="/admin" className="admin-nav-btn" onClick={() => setMenuOpen(false)}>
                    Admin
                </Link>
            </div>
        </header>
    );
}