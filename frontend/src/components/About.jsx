import "../Styles/about.css";
export default function About() {
    return (
        <section className="about" id="about">

            {/* TOP CONTENT */}
            <div className="about-container">

                {/* LEFT → ONLY HEADING */}
                <div className="about-left">
                    <h2>Connecting Talent with Opportunities</h2>
                </div>

                {/* RIGHT → TEXT + STATS */}
                <div className="about-right">

                    <p>
                        Happyrays Consultants provides tailored recruitment solutions,
                        aligning top-tier talent with industry leaders, ensuring growth
                        and success for both employers and professionals.
                    </p>

                    <div className="about-stats">
                        <div className="stat">
                            <h3>100+</h3>
                            <span>Proven Success</span>
                        </div>

                        <div className="stat">
                            <h3>5+</h3>
                            <span>Trusted by Clients</span>
                        </div>
                    </div>

                </div>

            </div>

            {/* IMAGE BELOW */}
            <div className="about-image">
                <img
                    src="https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=1440,h=499,fit=crop/YleQq21jK2u6p0gp/gemini_generated_image_narr8onarr8onarr-A0xj1WBX0wf1OO35.png"
                    alt="about"
                />
            </div>

        </section>
    );
}