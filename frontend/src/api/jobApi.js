const BASE_URL = "http://localhost:8080/api";

// =====================
// TOKEN HELPERS
// =====================
export const getToken = () => localStorage.getItem("token");

// =====================
// AUTH HELPERS
// =====================
export const isTokenExpired = (token) => {
    try {
        if (!token) return true;

        const payload = JSON.parse(atob(token.split(".")[1]));

        if (!payload.exp) return false;

        return Date.now() > payload.exp * 1000;
    } catch {
        return true;
    }
};

export const isLoggedIn = () => {
    const token = getToken();
    return token && !isTokenExpired(token);
};

// =====================
// AUTH API
// =====================
export const login = async (data) => {
    const res = await fetch(`${BASE_URL}/auth/login`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(data)
    });

    const text = await res.text(); // SAFE FIRST

    let json;
    try {
        json = JSON.parse(text);
    } catch {
        throw new Error("Backend returned invalid response: " + text);
    }

    if (!res.ok) {
        throw new Error(json.message || "Login failed");
    }

    return json;
};
// =====================
// JOB APIs
// =====================
export const getAllJobs = async () => {
    const res = await fetch(`${BASE_URL}/jobs`);
    return res.json();
};

export const getJobsByType = async (type) => {
    const res = await fetch(`${BASE_URL}/jobs/type/${encodeURIComponent(type)}`);
    return res.json();
};

export const addJob = async (job) => {
    const res = await fetch(`${BASE_URL}/jobs`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${getToken()}`
        },
        body: JSON.stringify(job)
    });

    return res.json();
};

export const updateJob = async (job) => {
    const res = await fetch(`${BASE_URL}/jobs/${job.id}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${getToken()}`
        },
        body: JSON.stringify(job)
    });

    return res.json();
};

export const deleteJob = async (id) => {
    const token = localStorage.getItem("token");

    const res = await fetch(`http://localhost:8080/api/jobs/${id}`, {
        method: "DELETE",
        headers: {
            "Authorization": `Bearer ${token}`
        }
    });

    if (!res.ok) {
        throw new Error("Delete failed");
    }

    return res.text();
};
// =====================
// APPLICATION APIs
// =====================
export const applyJob = async (formData) => {

    const res = await fetch(`${BASE_URL}/applications`, {
        method: "POST",
        body: formData
    });

    return res.json();
};

export const getApplications = async () => {
    const token = getToken();

    const res = await fetch(`${BASE_URL}/applications`, {
        headers: {
            Authorization: `Bearer ${token}`
        }
    });

    if (res.status === 401) {
        throw new Error("Unauthorized - token expired or invalid");
    }

    if (!res.ok) {
        throw new Error("Failed to fetch applications");
    }

    return res.json();
};export const updateApplicationStatus = async (id, status) => {
    const res = await fetch(
        `${BASE_URL}/applications/status/${id}?status=${status}`,
        {
            method: "PUT",
            headers: {
                Authorization: `Bearer ${getToken()}`
            }
        }
    );

    return res.json();
};

// =====================
// DOWNLOAD
// =====================
export const downloadResume = (filename) => {
    if (!filename) return;
    window.open(`${BASE_URL}/applications/download/${filename}`, "_blank");
};
// =====================
// CONTACT APIs
// =====================

export const getContacts = async () => {
    const token = getToken();

    const res = await fetch(`${BASE_URL}/contact`, {
        headers: {
            Authorization: `Bearer ${token}`
        }
    });

    return res.json();
};

export const replyContact = async (id, reply) => {
    const token = getToken();

    const res = await fetch(`${BASE_URL}/contact/reply/${id}`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({ reply })
    });

    return res.json();
};
// ================= EMAIL =================
export const sendEmailReply = async (id, reply) => {
    const token = getToken();

    const res = await fetch(`${BASE_URL}/contact/email/${id}`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({ reply })
    });

    return res.json();
};

// ================= WHATSAPP =================
export const sendWhatsAppReply = async (id, reply) => {
    const token = getToken();

    const res = await fetch(`${BASE_URL}/contact/whatsapp/${id}`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({ reply })
    });

    return res.json();
};
export const checkApplicationStatus = async (ref) => {

    const res = await fetch(
        `${BASE_URL}/applications/status-check/${ref}`
    );

    if (!res.ok) {
        throw new Error("Reference Number Not Found");
    }

    return res.json();
};