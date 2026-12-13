const express = require("express");

const app = express();

app.get("/",(req, res) => {
    res.status(200).json({
        message: "Welcome to my DevOps CI Pipeline Project!!!",
        satus: "Application is running successfully"
    });
});

app.get("/health", (req, res) => {
    res.status(200).json({
        status: "OK"

    });
});

module.exports = app;