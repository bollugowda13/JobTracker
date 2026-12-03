
const mysql = require('mysql2/promise');
const fs = require('fs');
const path = require('path');

require('dotenv').config();

const ssl = process.env.DB_SSL === 'true'
    ? {
        ca: fs.readFileSync(
            path.join(__dirname, '../certs/ca.pem'),
            'utf8'
        )
    }
    : undefined;

const pool = mysql.createPool({
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT || 3306),
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    ssl: ssl,
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

async function testConnection() {
    try {
        const connection = await pool.getConnection();

        console.log('MySQL Database Connected Successfully!');

        connection.release();
    } catch (error) {
        console.error('Database Connection Failed:', error.message);
        throw error;
    }
}

module.exports = { pool, testConnection };
