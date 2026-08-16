import "./App.css";

function JobCard({ title, company, location }) {
    return (
        <div className="job-card">
            <h2>{title}</h2>
            <p>Company: {company}</p>
            <p>Location: {location}</p>
        </div>
    );
}

function App() {
    return (
        <div className="app">
            <h1>AI Recruitment System</h1>

            <JobCard
                title="Full Stack Developer"
                company="TechNova Solutions"
                location="Kolkata"
            />

            <JobCard
                title="Frontend Developer"
                company="ABC Technologies"
                location="Kolkata"
            />
        </div>
    );
}

export default App;