
require("dotenv").config();

const pool = require("./config/db");

const express = require("express");
const cors = require("cors");
const helmet = require("helmet");

const app = express();

app.use(helmet());

app.use(cors({
    origin: process.env.FRONTEND_URL || "http://localhost:5500",
    credentials: true
}));

app.use(express.json());

app.get("/", (req, res) => {
    res.json({
        success: true,
        message: "Welcome to NexusTech API",
        version: "1.0.0"
    });
});

app.get("/api/v1/health", (req, res) => {
    res.json({
        success: true,
        service: "NexusTech Backend",
        status: "Operational"
    });
});
app.get("/api/v1/db-check", async (req, res) => {
    try {
        const result = await pool.query(
            "SELECT NOW() AS current_time, current_database() AS database"
        );

        res.json({
            success: true,
            message: "NexusTech database connected!",
            database: result.rows[0].database,
            time: result.rows[0].current_time
        });

    } catch (error) {
        console.error("Database error:", error.message);

        res.status(500).json({
            success: false,
            message: "Database connection failed"
        });
    }
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`NexusTech API running on port ${PORT}`);
});
