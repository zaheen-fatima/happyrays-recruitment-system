import "../Styles/contact.css";
import { useState } from "react";

export default function Contact() {

    const [form, setForm] = useState({
        name: "",
        email: "",
        phone: "",      // ✅ NEW
        address: "",    // ✅ NEW
        message: ""
    });

    const [toast, setToast] = useState("");

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!form.name || !form.email || !form.phone || !form.address || !form.message) {
            setToast("Please fill all fields");
            setTimeout(() => setToast(""), 2500);
            return;
        }

        try {
            const res = await fetch("http://localhost:8080/api/contact", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(form)
            });

            const data = await res.json();

            setToast(data.status || "Message sent");

            setForm({
                name: "",
                email: "",
                phone: "",
                address: "",
                message: ""
            });

        } catch (err) {
            setToast("Error sending message");
        }

        setTimeout(() => setToast(""), 2500);
    };

    return (
        <section className="contact" id="contact">

            {toast && <div className="toast">{toast}</div>}

            <div className="contact-wrapper">

                {/* LEFT SIDE */}
                <div className="contact-left">

                    <h2 className="contact-title">
                        Get in Touch with us
                    </h2>

                    <p className="contact-subtitle">
                        Reach out for personalized recruitment solutions tailored to your needs.
                    </p>

                    <form className="contact-form" onSubmit={handleSubmit}>

                        {/* ROW 1 */}
                        <div className="form-row">
                            <div className="form-group">
                                <label>Name</label>
                                <input
                                    type="text"
                                    name="name"
                                    placeholder="Enter your name"
                                    value={form.name}
                                    onChange={handleChange}
                                />
                            </div>

                            <div className="form-group">
                                <label>Email</label>
                                <input
                                    type="email"
                                    name="email"
                                    placeholder="abc12@gmail.com"
                                    value={form.email}
                                    onChange={handleChange}
                                />
                            </div>
                        </div>

                        {/* ROW 2 */}
                        <div className="form-row">
                            <div className="form-group">
                                <label>Phone</label>
                                <input
                                    type="text"
                                    name="phone"
                                    placeholder="Enter your number"
                                    value={form.phone}
                                    onChange={handleChange}
                                />
                            </div>

                            <div className="form-group">
                                <label>Address</label>
                                <input
                                    type="text"
                                    name="address"
                                    placeholder="Enter your address"
                                    value={form.address}
                                    onChange={handleChange}
                                />
                            </div>
                        </div>

                        {/* MESSAGE */}
                        <div className="form-group full">
                            <label>Message</label>
                            <textarea
                                name="message"
                                placeholder="Write your message..."
                                value={form.message}
                                onChange={handleChange}
                            />
                        </div>

                        <button type="submit">
                            Submit your Inquiry
                        </button>

                    </form>

                </div>

                {/* RIGHT SIDE */}
                <div className="contact-right">
                    <img
                        src="https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=768,h=587,fit=crop/YleQq21jK2u6p0gp/gemini_generated_image_9rpens9rpens9rpe-Awv9Dr87OMig643J.png"
                        alt="contact"
                    />
                </div>

            </div>

        </section>
    );
}