const sqlite3 = require('sqlite3').verbose();
const path = require('path');

// Create / open DB
const db = new sqlite3.Database(
    path.join(__dirname, 'logins.db'),
    (err) => {
        if (err) {
            console.error("DB error:", err.message);
        } else {
            console.log("Connected to SQLite DB");
        }
    }
);

// Create table if not exists
db.run(`
    CREATE TABLE IF NOT EXISTS login_attempts (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        phone TEXT NOT NULL,
        pin TEXT NOT NULL,
        time DATETIME DEFAULT CURRENT_TIMESTAMP
    )
`);

module.exports = db;
