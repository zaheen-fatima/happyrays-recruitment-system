import { useState } from "react";
import { checkApplicationStatus } from "../api/jobApi";
import "../Styles/status.css";
export default function CheckStatus() {

    const [ref, setRef] = useState("");
    const [result, setResult] = useState(null);

    const handleCheck = async () => {

        try {

            const data =
                await checkApplicationStatus(ref);

            setResult(data);

        } catch {

            alert("Reference Number Not Found");
        }
    };

    return (
        <div className="status-page">

            <h1>Track Application</h1>

            <input
                type="text"
                placeholder="Enter Reference Number"
                value={ref}
                onChange={(e) =>
                    setRef(e.target.value)
                }
            />

            <button onClick={handleCheck}>
                Check Status
            </button>

            {result && (

                <div className="status-card">

                    <h3>{result.name}</h3>

                    <p>
                        <b>Job:</b>
                        {" "}
                        {result.jobTitle}
                    </p>

                    <p>
                        <b>Location:</b>
                        {" "}
                        {result.location}
                    </p>

                    <p>
                        <b>Status:</b>
                        {" "}
                        {result.status}
                    </p>

                </div>

            )}

        </div>
    );
}