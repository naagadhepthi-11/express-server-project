const express = require("express");
const moment = require("moment");
const path = require("path");

const app = express();
const PORT = 3000;

/* Middleware */
app.use(express.json()); // To read JSON body
app.use(express.urlencoded({ extended: true }));

/* Serve Static Files */
app.use(express.static("public"));

/* Sample In-Memory Users */
let users = [
    { id: 1, name: "Naaga" },
    { id: 2, name: "Varun" }
];

/* Home Route */
app.get("/", (req, res) => {
    res.send("Express Server Running 🚀");
});

/* /time Route */
app.get("/time", (req, res) => {
    const formattedTime = moment().format("MMMM Do YYYY, h:mm:ss a");
    res.send(`<h1>Current Time</h1><p>${formattedTime}</p>`);
});

/* ========== /weather/:city Route ========== */
app.get("/weather/:city", (req, res) => {
    const city = req.params.city;

    res.json({
        city: city,
        temp: "30°C"
    });
});

/* ========== GET USERS ========== */
app.get("/api/users", (req, res) => {
    res.json(users);
});

/* ========== POST USER ========== */
app.post("/api/users", (req, res) => {
    const newUser = {
        id: users.length + 1,
        name: req.body.name
    };

    users.push(newUser);

    res.json({
        message: "User added successfully",
        user: newUser
    });
});

/* Start Server */
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});