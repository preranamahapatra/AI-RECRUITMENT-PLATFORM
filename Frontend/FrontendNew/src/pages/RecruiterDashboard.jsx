import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

function RecruiterDashboard() {

    const navigate = useNavigate();

    const [user, setUser] = useState(null);
    const [jobs, setJobs] = useState([]);

    const [job, setJob] = useState({
        title: "",
        company: "",
        location: "",
        type: "Full Time",
        salary: "",
        description: ""
    });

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

            console.error(error);
        }
    };

    const handleChange = (e) => {

        setJob({
            ...job,
            [e.target.name]: e.target.value
        });
    };

    const createJob = async (e) => {

        e.preventDefault();

        try {

            await api.post("/jobs", job);

            alert("Job created successfully");

            setJob({
                title: "",
                company: "",
                location: "",
                type: "Full Time",
                salary: "",
                description: ""
            });

            loadJobs();

        } catch (error) {

            alert(
                error.response?.data?.message ||
                "Failed to create job"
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

                <h2>Recruiter Dashboard</h2>

                <button onClick={logout}>
                    Logout
                </button>

            </nav>

            <main className="dashboard">

                <h1>
                    Welcome, {user?.name}
                </h1>

                <section className="job-form">

                    <h2>Post New Job</h2>

                    <form onSubmit={createJob}>

                        <input
                            name="title"
                            placeholder="Job Title"
                            value={job.title}
                            onChange={handleChange}
                            required
                        />

                        <input
                            name="company"
                            placeholder="Company"
                            value={job.company}
                            onChange={handleChange}
                            required
                        />

                        <input
                            name="location"
                            placeholder="Location"
                            value={job.location}
                            onChange={handleChange}
                            required
                        />

                        <select
                            name="type"
                            value={job.type}
                            onChange={handleChange}
                        >
                            <option>
                                Full Time
                            </option>

                            <option>
                                Part Time
                            </option>

                            <option>
                                Internship
                            </option>
                        </select>

                        <input
                            name="salary"
                            placeholder="Salary"
                            value={job.salary}
                            onChange={handleChange}
                        />

                        <textarea
                            name="description"
                            placeholder="Job Description"
                            value={job.description}
                            onChange={handleChange}
                            required
                        />

                        <button type="submit">
                            Post Job
                        </button>

                    </form>

                </section>

                <section>

                    <h2>Your Job Listings</h2>

                    {jobs.map((item) => (

                        <div
                            className="job-card"
                            key={item._id}
                        >

                            <h3>{item.title}</h3>

                            <p>
                                {item.company}
                            </p>

                            <p>
                                {item.location}
                            </p>

                        </div>

                    ))}

                </section>

            </main>

        </div>
    );
}

export default RecruiterDashboard;