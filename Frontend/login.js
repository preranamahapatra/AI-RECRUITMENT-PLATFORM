const loginForm = document.getElementById("loginForm");

loginForm.addEventListener("submit", async function (event) {

    event.preventDefault();

    const email = document.getElementById("loginEmail").value.trim();
    const password = document.getElementById("loginPassword").value;

    try {

        const response = await fetch("http://localhost:5000/api/auth/login", {
            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                email: email,
                password: password
            })
        });

        const data = await response.json();

        if (!response.ok) {
            alert(data.message || "Login failed");
            return;
        }

        // Save login information
        localStorage.setItem("token", data.token);
        localStorage.setItem("user", JSON.stringify(data.user));

        alert("Login successful!");

        // Go to candidate dashboard
        if (data.user.role === "candidate") {
            window.location.href = "candidate-dashboard.html";
        }

        // Go to recruiter dashboard
        else if (data.user.role === "recruiter") {
            window.location.href = "recruiter-dashboard.html";
        }

    } catch (error) {

        console.error("Login error:", error);

        alert("Cannot connect to the backend.");
    }
});