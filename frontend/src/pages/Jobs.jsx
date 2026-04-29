import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getJobsByType, applyJob } from "../api/jobApi";
import "../Styles/jobs.css";

export default function Jobs() {

    const { type } = useParams();

    const [jobs, setJobs] = useState([]);
    const [selectedJob, setSelectedJob] = useState(null);

    const [form, setForm] = useState({
        name: "",
        email: "",
        phone: "",
        qualification: "",
        resume: null
    });

    const [toast, setToast] = useState("");

    useEffect(() => {
        window.scrollTo({ top: 0, behavior: "smooth" });

        const fetchJobs = async () => {
            if (type) {
                const data = await getJobsByType(type);
                setJobs(data);
            }
        };

        fetchJobs();
    }, [type]);

    const showToast = (msg) => {
        setToast(msg);
        setTimeout(() => setToast(""), 2500);
    };

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleApply = async () => {

        if (!form.name || !form.email || !form.phone || !form.qualification || !form.resume) {
            showToast("All fields including resume are required");
            return;
        }

        const formData = new FormData();

        formData.append("name", form.name);
        formData.append("email", form.email);
        formData.append("phone", form.phone);
        formData.append("qualification", form.qualification);
        formData.append("jobTitle", selectedJob.title);
        formData.append("location", selectedJob.location);
        formData.append("resume", form.resume);

        try {
            await applyJob(formData);

            showToast("Application submitted successfully!");

            setSelectedJob(null);
            setForm({
                name: "",
                email: "",
                phone: "",
                qualification: "",
                resume: null
            });

        } catch (error) {
            showToast("Something went wrong!");
        }
    };

    return (
        <div className="jobs-page">

            {toast && <div className="toast">{toast}</div>}

            <h1>{type} Opportunities</h1>

            <div className="jobs-container">

                {jobs.length > 0 ? (
                    jobs.map((job) => (
                        <div className="job-card" key={job.id}>
                            <h3>{job.title}</h3>
                            <p>{job.description}</p>
                            <span>{job.location}</span>

                            <button
                                className="apply-job-btn"
                                onClick={() => {
                                    setSelectedJob(job);
                                    window.scrollTo({ top: 0, behavior: "smooth" }); // ✅ better UX
                                }}
                            >
                                Apply Now
                            </button>
                        </div>
                    ))
                ) : (
                    <p>No jobs available</p>
                )}

            </div>

            {/* APPLY FORM */}
            {selectedJob && (
                <div className="apply-form">

                    <div className="form-box">

                        {/* CLOSE BUTTON */}
                        <button
                            className="close-btn"
                            onClick={() => setSelectedJob(null)}
                        >
                            ✕
                        </button>

                        <h2>Apply for {selectedJob.title}</h2>

                        <input
                            type="text"
                            name="name"
                            placeholder="Your Name"
                            value={form.name}
                            onChange={handleChange}
                        />

                        <input
                            type="email"
                            name="email"
                            placeholder="Your Email"
                            value={form.email}
                            onChange={handleChange}
                        />

                        <input
                            type="text"
                            name="phone"
                            placeholder="Your Phone"
                            value={form.phone}
                            onChange={handleChange}
                        />

                        <input
                            type="text"
                            name="qualification"
                            placeholder="Highest Qualification"
                            value={form.qualification}
                            onChange={handleChange}
                        />

                        <input
                            type="file"
                            onChange={(e) =>
                                setForm({ ...form, resume: e.target.files[0] })
                            }
                        />

                        <button onClick={handleApply}>
                            Submit Application
                        </button>

                    </div>

                </div>
            )}

        </div>
    );
}