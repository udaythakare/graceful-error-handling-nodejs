const express = require('express');
const usersRoutes = require('./routes/users.routes');


const app = express();


app.use(express.json());


app.use('/api/users', usersRoutes);


app.use((req, res) => {
    res.status(404).json({ message: 'Route not found' });
});

app.use((err, req, res, next) => {
    if (err.code === 'SQLITE_CONSTRAINT') {
        return res.status(409).json({
            message: 'Email already exists'
        });
    }

    const status = err.statusCode || 500;
    const message = err.isOperational
        ? err.message
        : 'Internal server error';

    res.status(status).json({ message });
});



module.exports = app;