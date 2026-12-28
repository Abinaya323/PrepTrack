console.log("PrepTrack JavaScript is connected!");
const goals = document.querySelectorAll(".goal");

const progressText = document.getElementById("progress");
const completedText = document.getElementById("completed");

function updateProgress() {
    let completedGoals = 0;

    goals.forEach(function (goal) {
        if (goal.checked) {
            completedGoals++;
        }
    });

    const percentage =
        goals.length > 0 ? Math.round((completedGoals / goals.length) * 100) : 0;

    progressText.textContent = percentage + "%";
    completedText.textContent = completedGoals + " / " + goals.length;
}

goals.forEach(function (goal) {
    goal.addEventListener("change", updateProgress);
});

async function loadDashboard() {
    try {
        const response = await fetch("http://localhost:3000/api/dashboard");

        if (!response.ok) {
            throw new Error("Server request failed");
        }

        const data = await response.json();

        document.getElementById("projectName").textContent = data.project;
        document.getElementById("serverMessage").textContent = data.message;
        document.getElementById("dailyTarget").textContent = data.dailyTarget;
        document.getElementById("totalSubjects").textContent =
    data.totalSubjects;
        console.log("Dashboard data:", data);
    } catch (error) {
        document.getElementById("serverMessage").textContent =
            "Unable to connect to backend.";
        console.error("Error:", error);
    }
}

loadDashboard();
