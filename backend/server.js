
const express = require("express");
const cors = require("cors");

const app = express();

const PORT = 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Home route
app.get("/", (req, res) => {
    res.send("Welcome to PrepTrack Backend!");
});

// Dashboard API
app.get("/api/dashboard", (req, res) => {

    res.json({
        project: "PrepTrack",
        totalSubjects: 3,
        dailyTarget: "2 Hours",
        message: "Dashboard data loaded successfully!"
    });

});

// Start server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
