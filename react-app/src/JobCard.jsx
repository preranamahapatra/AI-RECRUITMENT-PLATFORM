function JobCard(props) {
    return (
        <div className="job-card">

            <h2>{props.title}</h2>

            <h3>{props.company}</h3>

            <p>📍 {props.location}</p>

            <p>💼 {props.type}</p>

            <p>💰 {props.salary}</p>

            <button>Apply Now</button>

        </div>
    );
}

export default JobCard;