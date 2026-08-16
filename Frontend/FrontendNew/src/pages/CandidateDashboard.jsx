import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

function CandidateDashboard() {

    const navigate = useNavigate();

    const [user, setUser] = useState(null);
    const [jobs, setJobs] = useState([]);

    useEffect(() => {

        const savedUser = localStorage.getItem("user");

        if (!savedUser) {
            navigate("/login");
            return;
        }

        setUser(JSON.parse(savedUser));

        loadJobs();

    }, []);

    const loadJobs = async () => {

        try {

            const response = await api.get("/jobs");

            setJobs(response.data);

        } catch (error) {

            console.error(
                "Failed to load jobs:",
                error
            );
        }
    };

    const logout = () => {

        localStorage.removeItem("token");
        localStorage.removeItem("user");

        navigate("/login");
    };

    return (
        <div>

            <nav className="navbar">

                <h2>AI Recruitment System</h2>

                <button onClick={logout}>
                    Logout
                </button>

            </nav>

            <main className="dashboard">

                <h1>
                    Welcome, {user?.name}
                </h1>

                <h2>Available Jobs</h2>

                <div className="jobs">

                    {jobs.length === 0 ? (
                        <p>No jobs available.</p>
                    ) : (

                        jobs.map((job) => (

                            <div
                                className="job-card"
                                key={job._id}
                            >

                                <h3>{job.title}</h3>

                                <p>
                                    <strong>
                                        Company:
                                    </strong>{" "}
                                    {job.company}
                                </p>

                                <p>
                                    <strong>
                                        Location:
                                    </strong>{" "}
                                    {job.location}
                                </p>

                                <p>
                                    <strong>
                                        Type:
                                    </strong>{" "}
                                    {job.type}
                                </p>

                                <p>
                                    <strong>
                                        Salary:
                                    </strong>{" "}
                                    {job.salary}
                                </p>

                                <p>
                                    {job.description}
                                </p>

                                <button>
                                    Apply
                                </button>

                            </div>

                        ))

                    )}

                </div>

            </main>

        </div>
    );
}

export default CandidateDashboard;