import "../Styles/applynow.css";

import { Link } from "react-router-dom";
import { useEffect } from "react";

export default function ApplyNow() {

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <div className="apply-page" id="apply">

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

            <div className="apply-info">

                <h2>Explore Job Opportunities</h2>

                <p>
                    Find jobs according to your preferred location
                </p>

            </div>

            <div className="apply-cards">

                <div className="apply-card">
                    <img
                        src="https://images.unsplash.com/photo-1695667424131-a9680e0307ee"
                        alt=""
                    />

                    <div className="apply-card-content">

                        <h3>GURGAON</h3>

                        <p>
                            Find the Right Job, Right Here in Gurgaon.
                        </p>

                        <Link to="/jobs/Gurgaon">
                            See More
                        </Link>

                    </div>
                </div>

                <div className="apply-card">

                    <img
                        src="https://images.unsplash.com/photo-1661858435242-ed971767e954"
                        alt=""
                    />

                    <div className="apply-card-content">

                        <h3>NOIDA</h3>

                        <p>
                            Jobs That Fit. Right Here in Noida.
                        </p>

                        <Link to="/jobs/Noida">
                            See More
                        </Link>

                    </div>
                </div>

                <div className="apply-card">

                    <img
                        src="https://images.unsplash.com/photo-1579596249184-a56e5c60f62d"
                        alt=""
                    />

                    <div className="apply-card-content">

                        <h3>PAN INDIA</h3>

                        <p>
                            India’s Jobs. Your Future.
                        </p>

                        <Link to="/jobs/Pan%20India">
                            See More
                        </Link>

                    </div>
                </div>

            </div>

            <div className="track-section">

                <h2>Already Applied?</h2>

                <p>
                    Check your application status using
                    your reference number.
                </p>

                <Link
                    to="/check-status"
                    className="track-btn"
                >
                    Check Application Status
                </Link>

            </div>

        </div>
    );
}