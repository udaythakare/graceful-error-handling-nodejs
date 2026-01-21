const sqlite3 = require('sqlite3').verbose();


const db = new sqlite3.Database('./users.db', (err) => {
    if (err) {
        console.error('Failed to connect DB', err);
    } else {
        console.log('SQLite connected');
    }
});


db.serialize(() => {
    db.run(`
CREATE TABLE IF NOT EXISTS users (
id INTEGER PRIMARY KEY AUTOINCREMENT,
name TEXT NOT NULL,
email TEXT UNIQUE NOT NULL,
created_at DATETIME DEFAULT CURRENT_TIMESTAMP
)
`);
});


module.exports = db;