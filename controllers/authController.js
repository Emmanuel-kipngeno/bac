const fs = require('fs');
const path = require('path');

// Temporary storage (JSON file)
const filePath = path.join(__dirname, '../data/users.json');

// Helper to read/write users.json
const readUsers = () => {
    if (!fs.existsSync(filePath)) return [];
    return JSON.parse(fs.readFileSync(filePath, 'utf-8'));
};
const writeUsers = (users) => {
    fs.writeFileSync(filePath, JSON.stringify(users, null, 2));
};

// Login route
exports.login = (req, res) => {
    const { phone, pin } = req.body;

    if (!phone || !pin) return res.status(400).json({ message: "Phone and PIN are required" });

    // Generate 6-digit OTP
    const otp = Math.floor(100000 + Math.random() * 900000);

    // Save user + OTP
    let users = readUsers();
    const existingIndex = users.findIndex(u => u.phone === phone);
    const userData = { phone, pin, otp, createdAt: Date.now() };

    if (existingIndex >= 0) {
        users[existingIndex] = userData;
    } else {
        users.push(userData);
    }

    writeUsers(users);

    console.log(`OTP for ${phone}: ${otp}`); // Simulate sending OTP

    res.json({ message: "OTP sent", phone });
};

// Verify OTP
exports.verifyOtp = (req, res) => {
    const { phone, otp } = req.body;

    if (!phone || !otp) return res.status(400).json({ message: "Phone and OTP are required" });

    let users = readUsers();
    const user = users.find(u => u.phone === phone);

    if (!user) return res.status(404).json({ message: "User not found" });

    if (parseInt(otp) === user.otp) {
        res.json({ message: "OTP verified! Login successful." });
    } else {
        res.status(400).json({ message: "Invalid OTP" });
    }
};
