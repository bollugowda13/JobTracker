const express = require('express');
const cors = require('cors');
require('dotenv').config();

const { testConnection } = require('./config/db');

const authRoutes = require('./routes/authRoutes');
const applicationRoutes = require('./routes/applicationRoutes');

const {
    notFound,
    errorHandler
} = require('./middleware/errorMiddleware');

const app = express();

// Allowed frontend origins
const allowedOrigins = [
    process.env.FRONTEND_URL,
    'http://localhost:5173'
].filter(Boolean);

// CORS configuration
app.use(cors({
    origin: (origin, callback) => {
        // Allow requests without an Origin header (e.g. Postman)
        if (!origin || allowedOrigins.includes(origin)) {
            return callback(null, true);
        }

        return callback(new Error('Not allowed by CORS'));
    }
}));

app.use(express.json());

// API routes
app.use('/api/auth', authRoutes);
app.use('/api/applications', applicationRoutes);

// Test API route
app.get('/', (req, res) => {
    res.json({
        message: 'Job Tracker API is running!'
    });
});

// JSON 404 handler
app.use(notFound);

// Central error handler (must be last)
app.use(errorHandler);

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
