import "../Styles/services.css";

import { Link } from "react-router-dom";
export default function Services() {
    return (
        <section id="services" className="services">

            <h2 className="section-title">Tailored Recruitment Solutions</h2>

            <p className="section-subtitle">
                Looking for top-tier talent without the stress and guesswork? We deliver customized, efficient, and results-driven hiring solutions tailored to your unique business needs. From sourcing and screening to onboarding, we streamline the entire recruitment process—so you can focus on growth.
                We connect you with the right talent through customized strategies
                built around your unique hiring needs.
            </p>

            <div className="services-grid">

                {/* CARD 1 */}
                <div className="service-card">
                    <img
                        src="https://images.unsplash.com/photo-1598870784088-35e7058da12c?auto=format&fit=crop&w=800&q=80"
                        alt="Talent Assessment"
                    />

                    <div className="service-content">
                        <h3>Talent Assessment Solutions</h3>
                        <p>
                            Our experienced team identifies hiring needs, sources candidates and screens them.
                        </p>

                        <a href="#contact" className="service-btn learn-btn">
                            Learn More
                        </a>
                    </div>
                </div>

                {/* CARD 2 */}
                <div className="service-card">
                    <img
                        src="https://images.unsplash.com/photo-1588601515934-48cd862f9955?auto=format&fit=crop&w=800&q=80"
                        alt="Executive Search"
                    />

                    <div className="service-content">
                        <h3>Executive Search Services</h3>
                        <p>
                            We specialize in identifying and placing top executives for leadership roles.
                        </p>

                        <Link to="/apply-now" className="service-btn apply-btn">
                            Apply Now
                        </Link>
                    </div>
                </div>

            </div>

        </section>
    );
}