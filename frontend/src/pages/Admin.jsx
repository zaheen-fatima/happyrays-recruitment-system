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
    const [editJob, setEditJob] = useState(null);
    const [replyText, setReplyText] = useState({});
    const [toast, setToast] = useState("");
    const [currentPage, setCurrentPage] = useState(1);
    const [appCurrentPage, setAppCurrentPage] = useState(1);
    const [inqCurrentPage, setInqCurrentPage] = useState(1);


    const [filters, setFilters] = useState({
        title: "",
        location: ""
    });

    const jobsPerPage = 5;
    const applicationsPerPage = 5;
    const inquiriesPerPage = 5;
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
        const confirmDelete = window.confirm("Are you sure you want to delete this job?");
        if (!confirmDelete) return;

        try {
            await deleteJob(id);
            setJobs((prev) => prev.filter(job => job.id !== id));
            showToast("Deleted successfully");
        } catch (err) {
            console.log(err);
            showToast("Delete failed (check backend/token)");
        }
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

    // ================= APPLICATION PAGINATION =================
    const appIndexLast = appCurrentPage * applicationsPerPage;
    const appIndexFirst = appIndexLast - applicationsPerPage;

    const currentApplications = applications.slice(appIndexFirst, appIndexLast);
    const appPages = Math.ceil(applications.length / applicationsPerPage);

    // ================= INQUIRY PAGINATION =================
    const inqIndexLast = inqCurrentPage * inquiriesPerPage;
    const inqIndexFirst = inqIndexLast - inquiriesPerPage;

    const currentContacts = contacts.slice(inqIndexFirst, inqIndexLast);
    const inqPages = Math.ceil(contacts.length / inquiriesPerPage);

    return (
        <div className="admin-page">

            {toast && <div className="toast">{toast}</div>}

            <div className="admin-header">
                <h2>Admin Dashboard</h2>
                <button className="logout-btn" onClick={handleLogout}>
                    Logout
                </button>
            </div>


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
                                    <button
                                        className="edit-btn"
                                        onClick={() => openEdit(j)}
                                    >
                                        Edit
                                    </button>                                    <button className="delete-btn" onClick={() => deleteHandler(j.id)}>Delete</button>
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
                        <th>Ref No.</th>
                        <th>Name</th>
                        <th>Job</th>
                        <th>Email</th>
                        <th>Status</th>
                        <th>Resume</th>
                    </tr>
                    </thead>

                    <tbody>
                    {currentApplications.map((a) => (
                        <tr key={a.id}>
                            <td>{a.referenceNumber}</td>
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
                <div className="pagination">
                    {Array.from({ length: appPages }, (_, i) => (
                        <button
                            key={i}
                            className={appCurrentPage === i + 1 ? "active" : ""}
                            onClick={() => setAppCurrentPage(i + 1)}
                        >
                            {i + 1}
                        </button>
                    ))}
                </div>
            </div>

            {/* INQUIRIES */}

            <div
                className="admin-table applications-section"
                ref={inquiriesRef}
                style={{ marginTop: "30px" }}
            >
                <h3>Inquiries</h3>

                <table className="inquiry-table">
                    <thead>
                    <tr>
                        <th>User</th>
                        <th>Message</th>
                        <th>Status</th>
                        <th>Reply</th>
                        <th>Actions</th>
                    </tr>
                    </thead>

                    <tbody>
                    {currentContacts.map((c) => (
                        <tr key={c.id}>

                            {/* USER */}
                            <td className="user-cell">
                                <div className="user-block">
                                    <span className="user-name">{c.name}</span>
                                    <span className="user-email">{c.email}</span>
                                    <span className="user-phone">{c.phone}</span>
                                </div>
                            </td>

                            {/* MESSAGE */}
                            <td className="message-cell">
                                {c.message}
                            </td>

                            {/* STATUS */}
                            <td className="status-cell">
                    <span
                        className={
                            c.status === "REPLIED"
                                ? "status-badge replied"
                                : "status-badge pending"
                        }
                    >
                        {c.status || "PENDING"}
                    </span>
                            </td>

                            {/* REPLY BOX */}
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

                            {/* ACTIONS */}
                            <td className="action-buttons">

                                <button
                                    className="email-btn"
                                    onClick={async () => {

                                        if (!replyText[c.id])
                                            return showToast("Write reply first");

                                        try {

                                            await sendEmailReply(
                                                c.id,
                                                replyText[c.id]
                                            );

                                            showToast("Email Sent ✅");

                                            fetchContacts();

                                        } catch (err) {

                                            showToast("Email Failed ❌");

                                        }
                                    }}
                                >
                                    Email
                                </button>

                                <button
                                    className="whatsapp-btn"
                                    onClick={async () => {

                                        if (!replyText[c.id])
                                            return showToast("Write reply first");

                                        try {

                                            await sendWhatsAppReply(
                                                c.id,
                                                replyText[c.id]
                                            );

                                            showToast("WhatsApp Sent ✅");

                                        } catch (err) {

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
                <div className="pagination">
                    {Array.from({ length: inqPages }, (_, i) => (
                        <button
                            key={i}
                            className={inqCurrentPage === i + 1 ? "active" : ""}
                            onClick={() => setInqCurrentPage(i + 1)}
                        >
                            {i + 1}
                        </button>
                    ))}
                </div>
            </div>

{editJob && (
    <div className="modal">
        <div className="modal-content">

            <h3>Edit Job</h3>

            <input
                type="text"
                value={editJob.title}
                onChange={(e) =>
                    setEditJob({
                        ...editJob,
                        title: e.target.value
                    })
                }
                placeholder="Title"
            />

            <textarea
                value={editJob.description}
                onChange={(e) =>
                    setEditJob({
                        ...editJob,
                        description: e.target.value
                    })
                }
                placeholder="Description"
            />

            <input
                type="text"
                value={editJob.location}
                onChange={(e) =>
                    setEditJob({
                        ...editJob,
                        location: e.target.value
                    })
                }
                placeholder="Location"
            />

            <select
                value={editJob.type}
                onChange={(e) =>
                    setEditJob({
                        ...editJob,
                        type: e.target.value
                    })
                }
            >
                <option value="Noida">Noida</option>
                <option value="Gurgaon">Gurgaon</option>
                <option value="Pan India">Pan India</option>
            </select>

            <div className="modal-actions">

                <button
                    onClick={updateHandler}>
                    Save
                </button>

                <button
                     onClick={() => setEditJob(null)}
                >
                    Cancel
                </button>

            </div>

        </div>
    </div>
)}
        </div>
    );
}