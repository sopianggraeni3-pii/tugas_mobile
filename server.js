const express = require('express');
const cors = require('cors');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const mysql = require('mysql2');

const app = express();
app.use(express.json());
app.use(cors());

// KONEKSI KE DATABASE 
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'bng-uts'
});

const SECRET_KEY = 'rahasia_barenglow_sopi';

// MIDDLEWARE JWT
const verifyToken = (req, res, next) => {
    const authHeader = req.headers.authorization;
    if (!authHeader) return res.status(403).json({ message: "Akses Ditolak!" });
    const token = authHeader.split(' ')[1];
    jwt.verify(token, SECRET_KEY, (err, decoded) => {
        if (err) return res.status(401).json({ message: "Token Expired" });
        req.user = decoded;
        next();
    });
};

// --- API AUTH ---
let refreshTokens = []; // Array untuk menyimpan refresh token

app.post('/api/register', async (req, res) => {
    const { username, password } = req.body;
    const hashed = await bcrypt.hash(password, 10);
    db.query('INSERT INTO users (username, password) VALUES (?, ?)', [username, hashed], (err) => {
        if (err) return res.status(400).json({ message: "Gagal Register" });
        res.status(201).json({ message: "Register Berhasil!" });
    });
});

app.post('/api/login', (req, res) => {
    const { username, password } = req.body;
    db.query('SELECT * FROM users WHERE username = ?', [username], async (err, results) => {
        if (results.length === 0 || !(await bcrypt.compare(password, results[0].password))) {
            return res.status(401).json({ message: "Username atau Password Salah" });
        }

        // Buat Access Token (Umur pendek) & Refresh Token (Umur panjang)
        const token = jwt.sign({ id: results[0].id, username }, SECRET_KEY, { expiresIn: '15m' });
        const refreshToken = jwt.sign({ id: results[0].id, username }, SECRET_KEY, { expiresIn: '7d' });

        refreshTokens.push(refreshToken); 
        res.json({ token, refreshToken });
    });
});

app.post('/api/refresh', (req, res) => {
    const { token } = req.body;
    if (!token) return res.status(401).json({ message: "Token tidak diberikan!" });
    if (!refreshTokens.includes(token)) return res.status(403).json({ message: "Refresh Token tidak valid!" });

    jwt.verify(token, SECRET_KEY, (err, user) => {
        if (err) return res.status(403).json({ message: "Token Expired atau Tidak Valid" });
        const newAccessToken = jwt.sign({ id: user.id, username: user.username }, SECRET_KEY, { expiresIn: '15m' });
        res.json({ token: newAccessToken });
    });
});

app.post('/api/logout', (req, res) => {
    const { token } = req.body;
    refreshTokens = refreshTokens.filter(t => t !== token);
    res.json({ message: "Logout Berhasil!" });
});

// --- API CRUD ---
app.get('/api/products', (req, res) => {
    const dummyProducts = [
        {
            id: 11,
            name: "Cover Cushion",
            price: "167000.00",
            description: "Premium Coverage",
            image_url: "https://i.pinimg.com/736x/80/c0/ce/80c0ce089597a33069c9298d5d0e95e2.jpg"
        },
        {
            id: 9,
            name: "Concealer",
            price: "65000.00",
            description: "Blurring imperfection",
            image_url: "https://i.pinimg.com/736x/21/45/61/214561dc0f3e708d5d8af71f828687d5.jpg"
        },
        {
            id: 7,
            name: "BNB Moist Tint",
            price: "68000.00",
            description: "Blurry and moist Tint for your Lips",
            image_url: "https://i.pinimg.com/1200x/48/d4/86/48d486801897439dd2565f198499c7e1.jpg"
        }
    ];
    res.json(dummyProducts);
});

app.post('/api/products', verifyToken, (req, res) => {
    const { name, price, description, image_url } = req.body;
    db.query('INSERT INTO products (name, price, description, image_url) VALUES (?, ?, ?, ?)',
        [name, price, description, image_url], (err) => {
            if (err) return res.status(500).json(err);
            res.status(201).json({ message: "Berhasil Tambah" });
        });
});

// FITUR EDIT (PUT) 
app.put('/api/products/:id', verifyToken, (req, res) => {
    const { name, price, description, image_url } = req.body;
    const productId = req.params.id;

    
    const query = "UPDATE products SET name = ?, price = ?, description = ?, image_url = ? WHERE id = ?";

    db.query(query, [name, price, description, image_url, productId], (err, result) => {
        if (err) {
            console.error(err);
            return res.status(500).json({ message: "Gagal Update di Database" });
        }
        res.json({ message: "Update Berhasil!" });
    });
});

app.delete('/api/products/:id', verifyToken, (req, res) => {
    db.query('DELETE FROM products WHERE id = ?', [req.params.id], (err) => {
        res.json({ message: "Terhapus" });
    });
});

app.listen(3001, () => {
    console.log("Server Bare N' Glow Aktif di Port 3001");
});

module.exports = app;