// Import modul yang diperlukan
const express = require('express');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { Pool } = require('pg');
require('dotenv').config();

// Inisialisasi aplikasi express
const app = express();
const PORT = process.env.PORT || 5000;

// Konfigurasi koneksi database PostgreSQL
const pool = new Pool({
    user: process.env.DB_USER,
    host: process.env.DB_HOST,
    database: process.env.DB_DATABASE,
    password: process.env.DB_PASSWORD,
    port: process.env.DB_PORT,
});

// Middleware
app.use(cors()); // Mengizinkan cross-origin requests
app.use(express.json()); // Mem-parsing body request sebagai JSON

// Endpoint untuk Login
app.post('/api/login', async (req, res) => {
    const { username, password } = req.body;

    // Validasi input
    if (!username || !password) {
        return res.status(400).json({ message: 'Username dan password harus diisi' });
    }

    try {
        // Cari user di database berdasarkan username
        const result = await pool.query('SELECT * FROM users WHERE username = $1', [username]);
        const user = result.rows[0];

        // Jika user tidak ditemukan
        if (!user) {
            return res.status(404).json({ message: 'Username tidak ditemukan' });
        }

        // Bandingkan password yang diinput dengan yang ada di database
        const isPasswordValid = await bcrypt.compare(password, user.password);
        if (!isPasswordValid) {
            return res.status(401).json({ message: 'Password salah' });
        }

        // Jika password valid, buat JWT
        const token = jwt.sign(
            { id: user.id, username: user.username, role: user.role },
            process.env.JWT_SECRET,
            { expiresIn: '1h' } // Token berlaku selama 1 jam
        );

        // Kirim response sukses beserta token dan role
        res.status(200).json({
            message: 'Login berhasil',
            token,
            role: user.role
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Terjadi kesalahan pada server' });
    }
});


// Jalankan server
app.listen(PORT, () => {
    console.log(`Server backend berjalan di http://localhost:${PORT}`);
});