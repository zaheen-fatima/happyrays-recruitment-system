import "../Styles/hero.css";
export default function Hero() {
    const scrollTo = (id) => {
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: "smooth" });
    };

    return (
        <section className="hero" id="home">

            {/* DARK OVERLAY */}
            <div className="hero-overlay" />

            {/* HERO CONTENT */}
            <div className="hero-content">
                <h1 className="hero-title">
                    BUILDING TEAMS,<br />
                    SHAPING FUTURE
                </h1>

                <p className="hero-subtitle">
                    Personalized recruitment solutions for employers and professionals.
                </p>

                <button className="hero-btn" onClick={() => scrollTo("services")}>
                    Explore
                </button>
            </div>

            <div className="hero-cards">

                <div className="hero-card">
                    <h3>Executive Search</h3>
                    <p>Tailored recruitment for top-tier professionals.</p>
                </div>

                <div className="hero-card">
                    <h3>Talent Assessment</h3>
                    <p>Assessing talent for optimal workforce planning.</p>
                </div>

                <div className="hero-card">
                    <h3>Workforce Planning</h3>
                    <p>Strategic solutions for organizational growth.</p>
                </div>

            </div>

        </section>
    );
}