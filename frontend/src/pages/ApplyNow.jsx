import "../Styles/applynow.css";

import { Link } from "react-router-dom";
import { useEffect } from "react";

export default function ApplyNow() {

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <div className="apply-page" id="apply">

            {/* HERO */}
            <div className="apply-hero">
                <div className="apply-hero-overlay"></div>

                <img
                    src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d"
                    alt="Apply Now"
                    className="apply-hero-img"
                />

                <h1 className="apply-hero-text">
                    APPLY NOW – LET'S GET YOU PLACED
                </h1>
            </div>

            {/* TITLE */}
            <div className="apply-info">
                <h2>Explore Job Opportunities</h2>
                <p>Find jobs according to your preferred location</p>
            </div>

            {/* CARDS */}
            <div className="apply-cards">

                {/* GURGAON */}
                <div className="apply-card">
                    <img src="https://images.unsplash.com/photo-1695667424131-a9680e0307ee" alt="" />
                    <div className="apply-card-content">
                        <h3>GURGAON</h3>
                        <p>Find the Right Job, Right Here in Gurgaon.</p>
                        <Link to="/jobs/Gurgaon">See more</Link>
                    </div>
                </div>

                {/* NOIDA */}
                <div className="apply-card">
                    <img src="https://images.unsplash.com/photo-1661858435242-ed971767e954" alt="" />
                    <div className="apply-card-content">
                        <h3>NOIDA</h3>
                        <p>Jobs That Fit. Right Here in Noida.</p>
                        <Link to="/jobs/Noida">See more</Link>                    </div>
                </div>

                {/* PAN INDIA */}
                <div className="apply-card">
                    <img src="https://images.unsplash.com/photo-1579596249184-a56e5c60f62d" alt="" />
                    <div className="apply-card-content">
                        <h3>PAN INDIA</h3>
                        <p>India’s Jobs. Your Future.</p>

                        <Link to="/jobs/Pan%20India">See more</Link>                    </div>
                </div>

            </div>
        </div>
    );
}