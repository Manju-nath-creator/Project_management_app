const db = require("../db");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

// ==========================
// REGISTER USER
// ==========================
exports.registerUser = (req, res) => {
    const { username, password, role } = req.body;

    const userRole = role || "user"; // default role

    if (!username || !password) {
        return res.status(400).json({ error: "Username and password required" });
    }

    const hashedPassword = bcrypt.hashSync(password, 10);

    const query = `INSERT INTO users (username, password_hash, role) VALUES (?, ?, ?)`;

    db.query(query, [username, hashedPassword, userRole], (err) => {
        if (err) {
            console.error("DB Insert Error:", err);
            return res.status(500).json({ error: "Database error" });
        }

        res.json({ message: "User registered successfully" });
    });
};

//==============
// LOGIN USER
// ==========================
exports.loginUser = (req, res) => {
    const { username, password } = req.body;

    if (!username || !password) {
        return res.status(400).json({ error: "Username and password required" });
    }

    const query = `SELECT * FROM users WHERE username = ?`;

    db.query(query, [username], (err, results) => {
        console.log("DB error:", err);
        console.log("DB results:", results);

        // 1️⃣ Handle DB error
        if (err) {
            console.error("Database Query Error:", err);
            return res.status(500).json({ error: "Database query failed" });
        }

        // 2️⃣ Check results exists before accessing results.length
        if (!results || results.length === 0) {
            return res.status(400).json({ error: "User not found" });
        }

        const user = results[0];

        // 3️⃣ Compare password
        const isMatch = bcrypt.compareSync(password, user.password_hash);

        if (!isMatch) {
            return res.status(400).json({ error: "Incorrect password" });
        }

        // 4️⃣ Generate JWT token
        const token = jwt.sign(
            { id: user.id, role: user.role },
            process.env.JWT_SECRET,
            { expiresIn: "1d" }
        );

        res.json({
            message: "Login successful",
            token
        });
    });
};
