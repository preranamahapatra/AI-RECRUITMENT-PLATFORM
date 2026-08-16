import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

function Register() {

    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
        role: "candidate"
    });

    const [message, setMessage] = useState("");

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        setMessage("");

        try {

            await api.post(
                "/auth/register",
                formData
            );

            setMessage(
                "Registration successful. You can now login."
            );

            setTimeout(() => {
                navigate("/login");
            }, 1500);

        } catch (error) {

            setMessage(
                error.response?.data?.message ||
                "Registration failed"
            );
        }
    };

    return (
        <div className="auth-container">

            <div className="auth-card">

                <h1>AI Recruitment System</h1>

                <h2>Create Account</h2>

                {message && (
                    <p>{message}</p>
                )}

                <form onSubmit={handleSubmit}>

                    <input
                        type="text"
                        name="name"
                        placeholder="Full Name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                    />

                    <input
                        type="email"
                        name="email"
                        placeholder="Email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                    />

                    <input
                        type="password"
                        name="password"
                        placeholder="Password"
                        value={formData.password}
                        onChange={handleChange}
                        required
                    />

                   <select
    value={role}
    onChange={(e) => setRole(e.target.value)}
>
    <option value="candidate">Candidate</option>
    <option value="recruiter">Recruiter</option>
    <option value="admin">Admin</option>
</select>

                    <button type="submit">
                        Register
                    </button>

                </form>

                <p>
                    Already have an account?
                </p>

                <button
                    type="button"
                    onClick={() => navigate("/login")}
                >
                    Login
                </button>

            </div>

        </div>
    );
}

export default Register;