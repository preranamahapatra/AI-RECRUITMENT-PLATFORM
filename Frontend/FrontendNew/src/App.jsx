import { useState } from "react";
import { BrowserRouter, Routes, Route, Navigate, useNavigate } from "react-router-dom";
import api from "./api";
import "./App.css";


function Login() {
    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleLogin = async (e) => {
        e.preventDefault();

        setError("");

        if (!email || !password) {
            setError("Please enter email and password");
            return;
        }

        try {
            setLoading(true);

            const response = await api.post("/auth/login", {
                email,
                password
            });

            const { token, user } = response.data;

            localStorage.setItem("token", token);
            localStorage.setItem("user", JSON.stringify(user));

            if (user.role === "candidate") {
                navigate("/candidate");
            } 
            else if (user.role === "recruiter") {
                navigate("/recruiter");
            } 
            else if (user.role === "admin") {
                navigate("/admin");
            } 
            else {
                setError("Unknown user role");
            }

        } catch (error) {
            console.error(error);

            if (error.response) {
                setError(
                    error.response.data.message ||
                    "Invalid email or password"
                );
            } else {
                setError(
                    "Cannot connect to backend. Make sure the backend is running."
                );
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="auth-page">

            <div className="auth-card">

                <h1>AI Recruitment System</h1>

                <h2>Login</h2>

                {error && (
                    <div className="error">
                        {error}
                    </div>
                )}

                <form onSubmit={handleLogin}>

                    <input
                        type="email"
                        placeholder="Email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    />

                    <input
                        type="password"
                        placeholder="Password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                    />

                    <button type="submit" disabled={loading}>
                        {loading ? "Logging in..." : "Login"}
                    </button>

                </form>

                <p>
                    Don't have an account?
                </p>

                <button
                    className="secondary"
                    onClick={() => navigate("/register")}
                >
                    Create Account
                </button>

            </div>

        </div>
    );
}


function Register() {
    const navigate = useNavigate();

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [role, setRole] = useState("candidate");

    const [message, setMessage] = useState("");
    const [error, setError] = useState("");

    const handleRegister = async (e) => {
        e.preventDefault();

        setMessage("");
        setError("");

        if (!name || !email || !password || !role) {
            setError("All fields are required");
            return;
        }

        try {

            const response = await api.post("/auth/register", {
                name,
                email,
                password,
                role
            });

            setMessage(response.data.message);

            setTimeout(() => {
                navigate("/login");
            }, 1000);

        } catch (error) {

            console.error(error);

            setError(
                error.response?.data?.message ||
                "Registration failed"
            );
        }
    };

    return (
        <div className="auth-page">

            <div className="auth-card">

                <h1>AI Recruitment System</h1>

                <h2>Create Account</h2>

                {message && (
                    <div className="success">
                        {message}
                    </div>
                )}

                {error && (
                    <div className="error">
                        {error}
                    </div>
                )}

                <form onSubmit={handleRegister}>

                    <input
                        type="text"
                        placeholder="Full Name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                    />

                    <input
                        type="email"
                        placeholder="Email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    />

                    <input
                        type="password"
                        placeholder="Password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                    />

                    <label>Register As</label>

                    <select
                        value={role}
                        onChange={(e) => setRole(e.target.value)}
                    >
                        <option value="candidate">
                            Candidate
                        </option>

                        <option value="recruiter">
                            Recruiter
                        </option>

                        <option value="admin">
                            Admin
                        </option>
                    </select>

                    <button type="submit">
                        Register
                    </button>

                </form>

                <p>
                    Already have an account?
                </p>

                <button
                    className="secondary"
                    onClick={() => navigate("/login")}
                >
                    Login
                </button>

            </div>

        </div>
    );
}


/* =========================
   CANDIDATE DASHBOARD
========================= */

function CandidateDashboard() {

    const user = JSON.parse(localStorage.getItem("user"));

    const logout = () => {
        localStorage.clear();
        window.location.href = "/login";
    };

    return (
        <DashboardLayout
            title="Candidate Dashboard"
            user={user}
            logout={logout}
        >

            <div className="dashboard-grid">

                <DashboardCard
                    title="AI Resume Builder"
                    text="Create a professional resume using AI."
                />

                <DashboardCard
                    title="Find Jobs"
                    text="Search and apply for jobs."
                />

                <DashboardCard
                    title="My Applications"
                    text="Track your job applications."
                />

                <DashboardCard
                    title="AI Job Matching"
                    text="Get jobs matched to your skills."
                />

            </div>

        </DashboardLayout>
    );
}


/* =========================
   RECRUITER DASHBOARD
========================= */

function RecruiterDashboard() {

    const user = JSON.parse(localStorage.getItem("user"));

    const logout = () => {
        localStorage.clear();
        window.location.href = "/login";
    };

    return (
        <DashboardLayout
            title="Recruiter Dashboard"
            user={user}
            logout={logout}
        >

            <div className="dashboard-grid">

                <DashboardCard
                    title="Post Jobs"
                    text="Create and publish new job vacancies."
                />

                <DashboardCard
                    title="Manage Jobs"
                    text="Edit and delete your job postings."
                />

                <DashboardCard
                    title="AI Candidate Shortlisting"
                    text="Let AI rank candidates according to job requirements."
                />

                <DashboardCard
                    title="Applications"
                    text="Review candidate applications."
                />

            </div>

        </DashboardLayout>
    );
}


/* =========================
   ADMIN DASHBOARD
========================= */

function AdminDashboard() {

    const user = JSON.parse(localStorage.getItem("user"));

    const logout = () => {
        localStorage.clear();
        window.location.href = "/login";
    };

    return (
        <DashboardLayout
            title="Admin Dashboard"
            user={user}
            logout={logout}
        >

            <div className="dashboard-grid">

                <DashboardCard
                    title="User Management"
                    text="Manage candidates, recruiters and administrators."
                />

                <DashboardCard
                    title="Job Management"
                    text="Monitor and manage all jobs."
                />

                <DashboardCard
                    title="Platform Analytics"
                    text="View recruitment platform statistics."
                />

                <DashboardCard
                    title="AI Management"
                    text="Monitor AI recruitment features."
                />

            </div>

        </DashboardLayout>
    );
}


/* =========================
   DASHBOARD LAYOUT
========================= */

function DashboardLayout({ title, user, logout, children }) {

    return (
        <div className="dashboard">

            <nav className="navbar">

                <h2>LinkNet</h2>

                <div>

                    <span>
                        {user?.name} ({user?.role})
                    </span>

                    <button onClick={logout}>
                        Logout
                    </button>

                </div>

            </nav>

            <main>

                <h1>{title}</h1>

                {children}

            </main>

        </div>
    );
}


/* =========================
   DASHBOARD CARD
========================= */

function DashboardCard({ title, text }) {

    return (
        <div className="dashboard-card">

            <h2>{title}</h2>

            <p>{text}</p>

            <button>
                Open
            </button>

        </div>
    );
}


/* =========================
   PROTECTED ROUTE
========================= */

function ProtectedRoute({ role, children }) {

    const token = localStorage.getItem("token");
    const user = JSON.parse(localStorage.getItem("user"));

    if (!token || !user) {
        return <Navigate to="/login" />;
    }

    if (user.role !== role) {
        return <Navigate to="/login" />;
    }

    return children;
}


/* =========================
   APP
========================= */

function App() {

    return (

        <BrowserRouter>

            <Routes>

                <Route
                    path="/"
                    element={<Navigate to="/login" />}
                />

                <Route
                    path="/login"
                    element={<Login />}
                />

                <Route
                    path="/register"
                    element={<Register />}
                />

                <Route
                    path="/candidate"
                    element={
                        <ProtectedRoute role="candidate">
                            <CandidateDashboard />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/recruiter"
                    element={
                        <ProtectedRoute role="recruiter">
                            <RecruiterDashboard />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/admin"
                    element={
                        <ProtectedRoute role="admin">
                            <AdminDashboard />
                        </ProtectedRoute>
                    }
                />

            </Routes>

        </BrowserRouter>

    );
}

export default App;