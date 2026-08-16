import { useEffect, useState } from "react";
import "./App.css";

function App() {
    const [jobs, setJobs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        fetch("http://localhost:5000/api/jobs")
            .then((response) => {
                if (!response.ok) {
                    throw new Error("Failed to fetch jobs");
                }

                return response.json();
            })
            .then((data) => {
                setJobs(data.jobs || data);
                setLoading(false);
            })
            .catch((error) => {
                console.error(error);
                setError("Unable to load jobs.");
                setLoading(false);
            });
    }, []);

    return (
        <div className="app">
            <h1>AI Recruitment System</h1>

            <h2>Available Jobs</h2>

            {loading && <p>Loading jobs...</p>}

            {error && <p>{error}</p>}

            {!loading && !error && jobs.length === 0 && (
                <p>No jobs available.</p>
            )}

            {jobs.map((job) => (
                <div className="job-card" key={job._id || job.id}>
                    <h3>{job.title}</h3>
                    <p>Company: {job.company}</p>
                    <p>Location: {job.location}</p>
                </div>
            ))}
        </div>
    );
}

export default App;