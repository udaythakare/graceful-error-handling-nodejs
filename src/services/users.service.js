const db = require('../db');


exports.getAll = () => {
    return new Promise((resolve, reject) => {
        db.all('SELECT * FROM users', [], (err, rows) => {
            if (err) reject(err);
            resolve(rows);
        });
    });
};


exports.getById = (id) => {
    return new Promise((resolve, reject) => {
        db.get('SELECT * FROM users WHERE id = ?', [id], (err, row) => {
            if (err) reject(err);
            resolve(row);
        });
    });
};


exports.create = ({ name, email }) => {
    return new Promise((resolve, reject) => {
        const sql = 'INSERT INTO users (name, email) VALUES (?, ?)';
        db.run(sql, [name, email], function (err) {
            if (err) reject(err);
            resolve({ id: this.lastID, name, email });
        });
    });
};


exports.update = (id, { name, email }) => {
    return new Promise((resolve, reject) => {
        const sql = 'UPDATE users SET name = ?, email = ? WHERE id = ?';
        db.run(sql, [name, email, id], function (err) {
            if (err) reject(err);
            if (this.changes === 0) resolve(null);
            resolve({ id, name, email });
        });
    });
};


exports.remove = (id) => {
    return new Promise((resolve, reject) => {
        db.run('DELETE FROM users WHERE id = ?', [id], function (err) {
            if (err) reject(err);
            resolve(this.changes > 0);
        });
    });
};