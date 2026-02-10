const express = require('express');
const router = express.Router();
const db = require('../database');

// POST /api/auth/login
router.post('/login', (req, res) => {
    const { phone, pin } = req.body;

    if (!phone || !pin) {
        return res.status(400).json({ message: "Phone and PIN are required" });
    }

    const sql = `
        INSERT INTO login_attempts (phone, pin)
        VALUES (?, ?)
    `;

    db.run(sql, [phone, pin], function (err) {
        if (err) {
            return res.status(500).json({ message: "DB error" });
        }

        console.log("Login saved:", phone);

        res.json({ message: "Login recorded successfully" });
    });
});

// GET /api/auth/logins
router.get('/logins', (req, res) => {
    db.all(
        `SELECT * FROM login_attempts ORDER BY time DESC`,
        [],
        (err, rows) => {
            if (err) {
                return res.status(500).json({ message: "DB error" });
            }
            res.json(rows);
        }
    );
});

module.exports = router;
