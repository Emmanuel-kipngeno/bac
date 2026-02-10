// const express = require('express');
// const router = express.Router();

// // Temporary in-memory store for logins
// const loginSessions = {};

// // POST /api/auth/login
// router.post('/login', (req, res) => {
//     const { phone, pin } = req.body;

//     if (!phone || !pin) {
//         return res.status(400).json({ message: 'Phone and PIN are required' });
//     }

//     if (!/^[0-9]{4}$/.test(pin)) {
//         return res.status(400).json({ message: 'PIN must be 4 digits' });
//     }

//     // Generate 6-digit OTP
//     const otp = Math.floor(100000 + Math.random() * 900000);

//     // Store session in memory
//     loginSessions[phone] = { pin, otp, createdAt: Date.now() };

//     console.log(`OTP for ${phone}: ${otp}`);

//     return res.json({ message: 'OTP sent', phone });
// });

// // Optional: verify OTP
// router.post('/verify-otp', (req, res) => {
//     const { phone, otp } = req.body;

//     if (!phone || !otp) return res.status(400).json({ message: 'Phone and OTP are required' });

//     const session = loginSessions[phone];

//     if (!session) return res.status(400).json({ message: 'No OTP session found' });

//     if (session.otp != otp) return res.status(400).json({ message: 'Invalid OTP' });

//     return res.json({ message: 'OTP verified successfully' });
// });

// module.exports = router;
const express = require('express');
const router = express.Router();

// POST /api/auth/login
router.post('/login', (req, res) => {
    const { phone, pin } = req.body;

    if (!phone || !pin) {
        return res.status(400).json({ message: "Phone and PIN are required" });
    }

    // Store login attempt (for now just print to console)
    console.log("Login attempt:", { phone, pin, time: new Date() });

    // Respond with success
    return res.json({ message: "Login recorded successfully" });
});

module.exports = router;
