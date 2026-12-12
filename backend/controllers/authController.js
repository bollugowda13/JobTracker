const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const { pool } = require('../config/db');

// Helper for errors handled by central error middleware
function createError(message, statusCode) {
    const error = new Error(message);
    error.statusCode = statusCode;
    return error;
}

// Generate JWT token
function generateToken(user) {
    if (!process.env.JWT_SECRET) {
        throw createError('Authentication configuration error.', 500);
    }

    return jwt.sign(
        {
            id: user.id,
            email: user.email
        },
        process.env.JWT_SECRET,
        { expiresIn: '1d' }
    );
}

// USER REGISTRATION
async function register(req, res) {
    const { name, email, password } = req.body || {};

    // Validate input
    if (!name || !email || !password) {
        throw createError('All fields are required.', 400);
    }

    if (
        typeof name !== 'string' ||
        typeof email !== 'string' ||
        typeof password !== 'string'
    ) {
        throw createError('Invalid registration data.', 400);
    }

    const cleanName = name.trim();
    const normalizedEmail = email.trim().toLowerCase();

    if (!cleanName || !normalizedEmail) {
        throw createError('Name and email cannot be empty.', 400);
    }

    if (password.length < 8) {
        throw createError(
            'Password must be at least 8 characters.',
            400
        );
    }

    // Check whether email already exists
    const [existingUsers] = await pool.execute(
        'SELECT id FROM users WHERE email = ?',
        [normalizedEmail]
    );

    if (existingUsers.length > 0) {
        throw createError('Email already registered.', 409);
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Save user in database
    const [result] = await pool.execute(
        'INSERT INTO users (name, email, password_hash) VALUES (?, ?, ?)',
        [cleanName, normalizedEmail, hashedPassword]
    );

    const user = {
        id: result.insertId,
        name: cleanName,
        email: normalizedEmail
    };

    // Generate JWT token
    const token = generateToken(user);

    res.status(201).json({
        message: 'Registration successful',
        token,
        user
    });
}

// USER LOGIN
async function login(req, res) {
    const { email, password } = req.body || {};

    if (!email || !password) {
        throw createError(
            'Email and password are required.',
            400
        );
    }

    if (
        typeof email !== 'string' ||
        typeof password !== 'string'
    ) {
        throw createError('Invalid login data.', 400);
    }

    const normalizedEmail = email.trim().toLowerCase();

    // Find user
    const [users] = await pool.execute(
        'SELECT id, name, email, password_hash FROM users WHERE email = ?',
        [normalizedEmail]
    );

    if (users.length === 0) {
        throw createError('Invalid email or password.', 401);
    }

    const user = users[0];

    // Compare password with stored hash
    const isPasswordValid = await bcrypt.compare(
        password,
        user.password_hash
    );

    if (!isPasswordValid) {
        throw createError('Invalid email or password.', 401);
    }

    // Generate JWT token
    const token = generateToken(user);

    res.status(200).json({
        message: 'Login successful',
        token,
        user: {
            id: user.id,
            name: user.name,
            email: user.email
        }
    });
}

module.exports = {
    register,
    login
};
