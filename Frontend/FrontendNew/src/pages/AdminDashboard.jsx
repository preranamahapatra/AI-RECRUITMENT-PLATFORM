import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

function AdminDashboard() {

    const navigate = useNavigate();

    const [user, setUser] = useState(null);
    const [jobs, setJobs] = useState([]);

    useEffect(() => {

        const savedUser = localStorage.getItem("user");

        if (!savedUser) {
            navigate("/login");
            return;
        }

        const currentUser = JSON.parse(savedUser);

        if (currentUser.role !== "admin") {
            navigate("/login");
            return;
        }

        setUser(currentUser);

        loadJobs();

    }, []);

    const loadJobs = async () => {

        try {

            const response = await api.get("/jobs");

            setJobs(response.data);

        } catch (error) {

            console.error("Unable to load jobs:", error);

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

                <h1>Admin Dashboard</h1>

                <p>
                    Welcome, {user?.name}
                </p>

                <div className="admin-cards">

                    <div className="admin-card">
                        <h2>Users</h2>
                        <p>Manage candidates and recruiters.</p>
                    </div>

                    <div className="admin-card">
                        <h2>Jobs</h2>
                        <p>{jobs.length} jobs currently available.</p>
                    </div>

                    <div className="admin-card">
                        <h2>Applications</h2>
                        <p>Monitor recruitment applications.</p>
                    </div>

                    <div className="admin-card">
                        <h2>AI Analytics</h2>
                        <p>View AI recruitment statistics.</p>
                    </div>

                </div>

                <section className="job-form">

                    <h2>All Jobs</h2>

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
                                    Company: {job.company}
                                </p>

                                <p>
                                    Location: {job.location}
                                </p>

                                <p>
                                    Type: {job.type}
                                </p>

                            </div>

                        ))

                    )}

                </section>

            </main>

        </div>
    );
}

export default AdminDashboard;