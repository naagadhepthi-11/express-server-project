const express = require("express");
const moment = require("moment");

const app = express();
const PORT = 3000;

app.use(express.json());

let users = [
    { id: 1, name: "Rahul", age: 22, email: "rahul@email.com" },
    { id: 2, name: "Anita", age: 17, email: "anita@email.com" },
    { id: 3, name: "Varun", age: 25, email: "varun@email.com" }
];

/* Home route */
app.get("/", (req, res) => {
    res.send("Hello Server is Running 🚀");
});

/* Search route */
app.get("/users/search", (req, res) => {
    const name = req.query.name;

    if (!name) {
        return res.status(400).json({ message: "Name query parameter required" });
    }

    const result = users.filter(user =>
        user.name.toLowerCase() === name.toLowerCase()
    );

    res.json(result);
});

/* Start Server */
/* ========== ADULT USERS ROUTE ========== */
app.get("/users/adults", (req, res) => {
    const adults = users.filter(user => user.age >= 18);
    res.json(adults);
});
// Get only user emails
app.get("/users/emails", (req, res) => {
    const emails = users.map(user => user.email);
    res.json(emails);
});
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});