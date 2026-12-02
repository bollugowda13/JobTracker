
const express = require('express');
const cors = require('cors');
require('dotenv').config();

const { testConnection } = require('./config/db');

const app = express();

const authRoutes = require('./routes/authRoutes');

const applicationRoutes = require('./routes/applicationRoutes');

// Middleware
app.use(cors());
app.use(express.json());
app.use('/api/auth', authRoutes);
app.use('/api/applications', applicationRoutes);

// Test API route
app.get('/', (req, res) => {
    res.json({
        message: 'Job Tracker API is running!'
    });
});

// Server configuration
const PORT = process.env.PORT || 5000;

async function startServer() {
    try {
        await testConnection();

        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });
    } catch (error) {
        console.error('Unable to start server:', error.message);
        process.exit(1);
    }
}

startServer();
