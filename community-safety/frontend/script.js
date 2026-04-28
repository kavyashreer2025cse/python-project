const API = "http://localhost:5000/api";


// ================= REGISTER =================
async function register(){
    try{
        await fetch(`${API}/auth/register`, {
            method:"POST",
            headers:{"Content-Type":"application/json"},
            body: JSON.stringify({
                name: document.getElementById("name").value,
                email: document.getElementById("email").value,
                password: document.getElementById("password").value
            })
        });

        alert("Registered successfully");

    }catch(err){
        console.error(err);
        alert("Registration failed");
    }
}


// ================= LOGIN =================
async function login(){
    try{
        const res = await fetch(`${API}/auth/login`, {
            method:"POST",
            headers:{"Content-Type":"application/json"},
            body: JSON.stringify({
                email: document.getElementById("loginEmail").value.trim(),
                password: document.getElementById("loginPass").value
            })
        });

        const data = await res.json();

        if(!res.ok){
            alert(data.message || "Login failed");
            return;
        }

        localStorage.setItem("user", JSON.stringify(data));

        // 🔥 ADMIN REDIRECT
        if(data.user.role === "admin"){
            window.location.href = "admin.html";
        }else{
            window.location.href = "dashboard.html";
        }

    }catch(err){
        console.error(err);
        alert("Server not reachable");
    }
}


// ================= LOAD USER REPORTS =================
async function loadReports(){
    try{
        const res = await fetch(`${API}/reports`);
        const data = await res.json();

        const reportsDiv = document.getElementById("reports");

        reportsDiv.innerHTML = data.map(r => `
        <div class="report-card">
            <h3>${r.title}</h3>
            <p>${r.description}</p>
            <p><b>Location:</b> ${r.location || "N/A"}</p>
            <p><b>Severity:</b> ${r.severity}</p>
            <p><b>Status:</b> ${r.status}</p>

            ${r.image ? `<img src="http://localhost:5000/uploads/${r.image}" width="200">` : ""}

            <br><br>

            <button onclick="upvote('${r._id}')">
                Upvote (${r.upvotes})
            </button>
        </div>
        `).join("");

    }catch(err){
        console.error(err);
        alert("Failed to load reports");
    }
}


// ================= ADMIN REPORTS =================
async function loadAdminReports(){
    try{
        const res = await fetch(`${API}/reports`);
        const data = await res.json();

        const reportsDiv = document.getElementById("reports");

        reportsDiv.innerHTML = data.map(r => `
        <div class="report-card">
            <h3>${r.title}</h3>
            <p>${r.description}</p>
            <p><b>Status:</b> ${r.status}</p>

            ${r.image ? `<img src="http://localhost:5000/uploads/${r.image}" width="200">` : ""}

            <br><br>

            <button onclick="updateStatus('${r._id}','resolved')">Resolve</button>
            <button onclick="updateStatus('${r._id}','pending')">Pending</button>
            <button onclick="deleteReport('${r._id}')">Delete</button>
        </div>
        `).join("");

    }catch(err){
        console.error(err);
        alert("Failed to load admin reports");
    }
}


// ================= SUBMIT REPORT =================
async function submitReport(){
    try{
        const formData = new FormData();

        formData.append("title", document.getElementById("title").value);
        formData.append("description", document.getElementById("desc").value);
        formData.append("location", document.getElementById("location").value);
        formData.append("severity", document.getElementById("severity").value);

        const imageInput = document.getElementById("image");
        if(imageInput.files.length > 0){
            formData.append("image", imageInput.files[0]);
        }

        await fetch(`${API}/reports`, {
            method:"POST",
            body: formData
        });

        alert("Report submitted successfully");
        window.location.href = "dashboard.html";

    }catch(err){
        console.error(err);
        alert("Failed to submit report");
    }
}


// ================= UPVOTE =================
async function upvote(id){
    try{
        await fetch(`${API}/reports/upvote/${id}`, { method:"PUT" });
        loadReports();
    }catch(err){
        console.error(err);
    }
}


// ================= ADMIN ACTIONS =================
async function updateStatus(id, status){
    try{
        const user = JSON.parse(localStorage.getItem("user"));

        await fetch(`${API}/reports/status/${id}`, {
            method:"PUT",
            headers:{
                "Content-Type":"application/json",
                "Authorization": user.token
            },
            body: JSON.stringify({ status })
        });

        loadAdminReports();

    }catch(err){
        console.error(err);
    }
}


async function deleteReport(id){
    try{
        const user = JSON.parse(localStorage.getItem("user"));

        await fetch(`${API}/reports/${id}`, {
            method:"DELETE",
            headers:{
                "Authorization": user.token
            }
        });

        loadAdminReports();

    }catch(err){
        console.error(err);
    }
}