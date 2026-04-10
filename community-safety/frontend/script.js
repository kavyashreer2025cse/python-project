const API = "http://localhost:5000/api";

// Register
async function register(){
    await fetch(`${API}/auth/register`, {
        method:"POST",
        headers:{"Content-Type":"application/json"},
        body: JSON.stringify({
            name: name.value,
            email: email.value,
            password: password.value
        })
    });
    alert("Registered");
}

// Login
async function login(){
    const res = await fetch(`${API}/auth/login`, {
        method:"POST",
        headers:{"Content-Type":"application/json"},
        body: JSON.stringify({
            email: loginEmail.value,
            password: loginPass.value
        })
    });

    const data = await res.json();
    localStorage.setItem("user", JSON.stringify(data));
    window.location = "dashboard.html";
}

// Load reports
async function loadReports(){
    const res = await fetch(`${API}/reports`);
    const data = await res.json();

    document.getElementById("reports").innerHTML =
        data.map(r => `
        <div class="report-card">
        <h3>${r.title}</h3>
        <p>${r.description}</p>
        <p><b>Location:</b> ${r.location}</p>
        <p><b>Severity:</b> ${r.severity}</p>
        <button onclick="upvote('${r._id}')">Upvote (${r.upvotes})</button>
        </div>
        `).join("");
}

// Submit report
async function submitReport(){
    await fetch(`${API}/reports`, {
        method:"POST",
        headers:{"Content-Type":"application/json"},
        body: JSON.stringify({
            title: document.getElementById("title").value,
            description: document.getElementById("desc").value,
            location: document.getElementById("location").value,
            severity: document.getElementById("severity").value
        })
    });

    alert("Report submitted");
    window.location = "dashboard.html";
}

// Upvote
async function upvote(id){
    await fetch(`${API}/reports/upvote/${id}`, {method:"PUT"});
    loadReports();
}