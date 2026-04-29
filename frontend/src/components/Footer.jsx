import "../Styles/footer.css";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
export default function Footer() {
    const navigate = useNavigate();

    const goToContact = () => {
        navigate("/");
        setTimeout(() => {
            const el = document.getElementById("contact");
            if (el) {
                el.scrollIntoView({ behavior: "smooth" });
            }
        }, 100);
    };

    return (
        <footer className="footer">

            {/* CENTER CONTENT */}
            <div className="footer-top">
                <h2>HappyRays Consultants</h2>
                <p>
                    Connecting top talent with leading companies through
                    smart and reliable recruitment solutions.
                </p>
            </div>

            {/* BOTTOM ROW */}
            <div className="footer-bottom-content">

                {/* 1. LOCATION */}
                <div className="footer-box">
                    <h4>Location</h4>
                    <a
                        href="https://www.google.com/maps/place/HappyRays+Consultants+and+Services/@28.6229152,76.9849777,13z/data=!4m23!1m16!4m15!1m6!1m2!1s0x390d03e2775215d5:0x413c5d19a8b157c8!2sHappyRays+Consultants+and+Services,+Metro+pillar+666,+2nd+floor+Delhi+House,+wz-181,+Najafgarh+Rd,+Block+A,+Uttam+Nagar,+New+Delhi,+Delhi,+110059!2m2!1d77.0611986!2d28.6229088!1m6!1m2!1s0x390d03e2775215d5:0x413c5d19a8b157c8!2sHappyRays+Consultants+and+Services,+Metro+pillar+666,+2nd+floor+Delhi+House,+wz-181,+Najafgarh+Rd,+Block+A,+Uttam+Nagar,+New+Delhi,+Delhi,+110059!2m2!1d77.0611986!2d28.6229088!3e0!3m5!1s0x390d03e2775215d5:0x413c5d19a8b157c8!8m2!3d28.6229088!4d77.0611986!16s%2Fg%2F11whsdb3mq?hl=en&entry=ttu&g_ep=EgoyMDI2MDQyMi4wIKXMDSoASAFQAw%3D%3D"
                        target="_blank"
                        rel="noreferrer"
                    >
                        Metro pillar 666, 2nd floor Delhi House, wz-181, Najafgarh Rd, Block A, Uttam Nagar, New Delhi, Delhi, 110059
                    </a>
                </div>

                {/* 2. CONTACT + WHATSAPP */}
                <div className="footer-box" id="footer-box">
                    <h4>Contact Us</h4>

                    <a href="mailto:info@happyrays.in">
                        📧 info@happyrays.in
                    </a>

                    <a href="tel:+918178119337">
                        📞 +91 8178119337
                    </a>

                    <a
                        href="https://wa.me/8178119337"
                        target="_blank"
                        rel="noreferrer"
                        className="whatsapp-link"
                    >
                        💬 Chat on WhatsApp
                    </a>
                </div>

                {/* 3. ACTIONS */}
                <div className="footer-box">
                    <h4>Quick Actions</h4>

                    <Link
                        to="/apply-now"
                        className="apply-btn"
                        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                    >🚀 Apply Now</Link>

                    <a onClick={goToContact} className="getintouch-btn">
                        🤝 Get in Touch
                    </a>
                </div>

            </div>

            {/* COPYRIGHT */}
            <p className="footer-copy">
                © 2026 HappyRays Consultants. All rights reserved.
            </p>

        </footer>
    );
}