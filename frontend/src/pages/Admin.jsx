import "../Styles/admin.css";
import { useEffect, useState, useRef } from "react";
import { useNavigate } from "react-router-dom";

import {
    getAllJobs,
    addJob,
    updateJob,
    deleteJob,
    getApplications,
    updateApplicationStatus,
    downloadResume,
    getContacts,
    sendEmailReply,
    sendWhatsAppReply
} from "../api/jobApi";

export default function Admin() {

    const [jobs, setJobs] = useState([]);
    const [applications, setApplications] = useState([]);
    const [contacts, setContacts] = useState([]);

    const [job, setJob] = useState({
        title: "",
        description: "",
        location: "",
        type: ""
    });

    const [replyText, setReplyText] = useState({});
    const [toast, setToast] = useState("");
    const [currentPage, setCurrentPage] = useState(1);

    const [filters, setFilters] = useState({
        title: "",
        location: ""
    });

    const jobsPerPage = 5;
    const navigate = useNavigate();
    const token = localStorage.getItem("token");

    // ✅ refs added
    const jobsRef = useRef(null);
    const applicationsRef = useRef(null);
    const inquiriesRef = useRef(null);

    const handleLogout = () => {
        localStorage.removeItem("token");
        navigate("/login");
    };

    const fetchContacts = async () => {
        try {
            const data = await getContacts();
            setContacts(Array.isArray(data) ? data : []);
        } catch (err) {
            console.log(err);
        }
    };

    const fetchJobs = async () => {
        try {
            const data = await getAllJobs();
            setJobs(data);
        } catch (err) {
            console.log(err);
        }
    };

    const fetchApplications = async () => {
        try {
            const data = await getApplications();
            setApplications(Array.isArray(data) ? data : []);
        } catch (err) {
            console.log(err);
        }
    };

    useEffect(() => {
        if (!token) {
            navigate("/login");
            return;
        }

        fetchJobs();
        fetchApplications();
        fetchContacts();

        const interval = setInterval(() => {
            fetchApplications();
            fetchContacts();
        }, 5000);

        return () => clearInterval(interval);

    }, []);

    const showToast = (msg) => {
        setToast(msg);
        setTimeout(() => setToast(""), 2000);
    };

    const handleChange = (e) => {
        setJob({ ...job, [e.target.name]: e.target.value });
    };

    const addJobHandler = async (e) => {
        e.preventDefault();
        await addJob(job);
        setJob({ title: "", description: "", location: "", type: "" });
        fetchJobs();
        showToast("Job Added");
    };

    const deleteHandler = async (id) => {
        const confirmDelete = window.confirm("Are you sure?");
        if (!confirmDelete) return;

        await deleteJob(id);
        fetchJobs();
        showToast("Deleted");
    };

    const openEdit = (job) => {
        setEditJob({ ...job });
    };

    const updateHandler = async () => {
        await updateJob(editJob);
        setEditJob(null);
        fetchJobs();
        showToast("Updated");
    };

    const filteredJobs = jobs.filter((j) => {
        return (
            j.title?.toLowerCase().includes(filters.title.toLowerCase()) &&
            j.location?.toLowerCase().includes(filters.location.toLowerCase())
        );
    });

    const indexOfLast = currentPage * jobsPerPage;
    const currentJobs = filteredJobs.slice(indexOfLast - jobsPerPage, indexOfLast);
    const totalPages = Math.ceil(filteredJobs.length / jobsPerPage);

    return (
        <div className="admin-page">

            {toast && <div className="toast">{toast}</div>}

            <div className="admin-header">
                <h2>Admin Dashboard</h2>
                <button className="logout-btn" onClick={handleLogout}>
                    Logout
                </button>
            </div>

            {/* ✅ UPDATED STATS */}
            <div className="stats">
                <div
                    className="card"
                    onClick={() => jobsRef.current?.scrollIntoView({ behavior: "smooth" })}
                >
                    Jobs: {jobs.length}
                </div>

                <div
                    className="card"
                    onClick={() => applicationsRef.current?.scrollIntoView({ behavior: "smooth" })}
                >
                    Applications: {applications.length}
                </div>

                <div
                    className="card"
                    onClick={() => inquiriesRef.current?.scrollIntoView({ behavior: "smooth" })}
                >
                    Inquiries: {contacts.length}
                </div>
            </div>

            <div className="admin-container">

                {/* ADD JOB */}
                <form className="admin-form" onSubmit={addJobHandler}>
                    <h3>Add Job</h3>

                    <input name="title" value={job.title} onChange={handleChange} placeholder="Title" />
                    <textarea name="description" value={job.description} onChange={handleChange} placeholder="Description" />
                    <input name="location" value={job.location} onChange={handleChange} placeholder="Location" />

                    <select name="type" value={job.type} onChange={handleChange}>
                        <option value="">Select Type</option>
                        <option value="Noida">Noida</option>
                        <option value="Gurgaon">Gurgaon</option>
                        <option value="Pan India">Pan India</option>
                    </select>

                    <button>Add Job</button>
                </form>

                {/* JOB TABLE */}
                <div className="admin-table" ref={jobsRef}>
                    <h3>Jobs</h3>

                    <div className="filter-box">
                        <input placeholder="Search Title" value={filters.title}
                               onChange={(e) => setFilters({ ...filters, title: e.target.value })} />

                        <input placeholder="Search Location" value={filters.location}
                               onChange={(e) => setFilters({ ...filters, location: e.target.value })} />
                    </div>

                    <table>
                        <thead>
                        <tr>
                            <th>Title</th>
                            <th>Location</th>
                            <th>Type</th>
                            <th>Actions</th>
                        </tr>
                        </thead>

                        <tbody>
                        {currentJobs.map((j) => (
                            <tr key={j.id}>
                                <td>{j.title}</td>
                                <td>{j.location}</td>
                                <td>{j.type}</td>
                                <td>
                                    <button className="edit-btn">Edit</button>
                                    <button className="delete-btn" onClick={() => deleteHandler(j.id)}>Delete</button>
                                </td>
                            </tr>
                        ))}
                        </tbody>
                    </table>

                    <div className="pagination">
                        {Array.from({ length: totalPages }, (_, i) => (
                            <button key={i}
                                    className={currentPage === i + 1 ? "active" : ""}
                                    onClick={() => setCurrentPage(i + 1)}>
                                {i + 1}
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            {/* APPLICATIONS */}
            <div className="admin-table applications-section" ref={applicationsRef} style={{ marginTop: "30px" }}>
                <h3>Applications</h3>

                <table className="applications-table">
                    <thead>
                    <tr>
                        <th>Name</th>
                        <th>Job</th>
                        <th>Email</th>
                        <th>Status</th>
                        <th>Resume</th>
                    </tr>
                    </thead>

                    <tbody>
                    {applications.map((a) => (
                        <tr key={a.id}>
                            <td>{a.name}</td>
                            <td>{a.jobTitle}</td>
                            <td>{a.email}</td>

                            <td>
                                <select
                                    className="status-select"
                                    value={a.status}
                                    onChange={async (e) => {
                                        await updateApplicationStatus(a.id, e.target.value);
                                        fetchApplications();
                                    }}>
                                    <option>Pending</option>
                                    <option>Selected</option>
                                    <option>Rejected</option>
                                </select>
                            </td>

                            <td>
                                <button
                                    className="download-btn"
                                    onClick={() => downloadResume(a.resumePath)}>
                                    Download
                                </button>
                            </td>
                        </tr>
                    ))}
                    </tbody>
                </table>
            </div>

            {/* INQUIRIES */}
            <div className="admin-table applications-section" ref={inquiriesRef} style={{ marginTop: "30px" }}>
                <h3>Inquiries</h3>

                <table className="inquiry-table">
                    <thead>
                    <tr>
                        <th>User</th>
                        <th>Message</th>
                        <th>Reply</th>
                        <th>Actions</th>
                    </tr>
                    </thead>

                    <tbody>
                    {contacts.map((c) => (
                        <tr key={c.id}>
                            <td className="user-cell">
                                <div className="user-block">
                                    <span className="user-name">{c.name}</span>
                                    <span className="user-email">{c.email}</span>
                                    <span className="user-phone">{c.phone}</span>
                                </div>
                            </td>

                            <td className="message-cell">{c.message}</td>

                            <td>
                                <textarea
                                    className="reply-box"
                                    placeholder="Write reply..."
                                    value={replyText[c.id] || ""}
                                    onChange={(e) =>
                                        setReplyText({
                                            ...replyText,
                                            [c.id]: e.target.value
                                        })
                                    }
                                />
                            </td>

                            <td className="action-buttons">
                                <button
                                    className="email-btn"
                                    onClick={async () => {
                                        if (!replyText[c.id]) return showToast("Write reply first");

                                        try {
                                            await sendEmailReply(c.id, replyText[c.id]);
                                            showToast("Email Sent ✅");
                                            fetchContacts();
                                        } catch (err) {
                                            console.error(err);
                                            showToast("Email Failed ❌");
                                        }
                                    }}
                                >
                                    Email
                                </button>

                                <button
                                    className="whatsapp-btn"
                                    onClick={async () => {
                                        if (!replyText[c.id]) return showToast("Write reply first");

                                        try {
                                            await sendWhatsAppReply(c.id, replyText[c.id]);
                                            showToast("WhatsApp Sent ✅");
                                        } catch (err) {
                                            console.error(err);
                                            showToast("WhatsApp Failed ❌");
                                        }
                                    }}
                                >
                                    WhatsApp
                                </button>
                            </td>
                        </tr>
                    ))}
                    </tbody>
                </table>
            </div>

        </div>
    );
}