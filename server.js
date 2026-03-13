const express = require('express');
const cors = require('cors');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const mysql = require('mysql2');

const app = express();
app.use(express.json());
app.use(cors());

// KONEKSI KE DATABASE (Pastikan namanya bng-uts)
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
            return res.status(401).json({ message: "Salah" });
        }
        const token = jwt.sign({ id: results[0].id, username }, SECRET_KEY, { expiresIn: '1h' });
        res.json({ token });
    });
});

// --- API CRUD ---
app.get('/api/products', (req, res) => {
    db.query('SELECT * FROM products ORDER BY id DESC', (err, results) => {
        res.json(results);
    });
});

app.post('/api/products', verifyToken, (req, res) => {
    const { name, price, description, image_url } = req.body;
    db.query('INSERT INTO products (name, price, description, image_url) VALUES (?, ?, ?, ?)', 
    [name, price, description, image_url], (err) => {
        if (err) return res.status(500).json(err);
        res.status(201).json({ message: "Berhasil Tambah" });
    });
});

// FITUR EDIT (PUT) - INI YANG KITA PERBAIKI
app.put('/api/products/:id', verifyToken, (req, res) => {
    const { name, price, description, image_url } = req.body;
    const productId = req.params.id;
    
    // Pastikan urutan nama kolom sesuai dengan database bng-uts kamu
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