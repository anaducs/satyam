require('dotenv').config({ path: process.env.ENV_FILE || undefined });

const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const multer = require('multer');
const basicAuth = require('express-basic-auth');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = Number(process.env.PORT) || 3000;

const publicDir = path.join(__dirname, '../public');
const dataPath = process.env.DATA_FILE
    ? path.resolve(process.env.DATA_FILE)
    : path.join(__dirname, 'data.json');
const uploadsDir = process.env.UPLOADS_DIR
    ? path.resolve(process.env.UPLOADS_DIR)
    : path.join(publicDir, 'images');

fs.mkdirSync(uploadsDir, { recursive: true });
fs.mkdirSync(path.dirname(dataPath), { recursive: true });

// Middleware
app.use(cors());
app.use(bodyParser.json({ limit: '5mb' }));

// Basic Auth setup for Admin routes (configured via environment variables)
const adminUser = process.env.ADMIN_USER;
const adminPassword = process.env.ADMIN_PASSWORD;
const adminAuth = (req, res, next) => {
    if (!adminUser || !adminPassword) {
        return res.status(503).json({
            error: 'Admin authentication is not configured. Set ADMIN_USER and ADMIN_PASSWORD in .env.'
        });
    }
    return basicAuth({
        users: { [adminUser]: adminPassword },
        challenge: true,
        unauthorizedResponse: 'Unauthorized access'
    })(req, res, next);
};

// Protect admin pages before static file serving
app.get(['/admin', '/admin.html'], adminAuth, (req, res) => {
    res.sendFile(path.join(publicDir, 'admin.html'));
});

// Serve runtime uploaded images first, then version-controlled static assets
app.use('/images', express.static(uploadsDir));
app.use(express.static(publicDir));

// Configure Multer for image uploads
const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, uploadsDir);
    },
    filename: function (req, file, cb) {
        const safeName = path.basename(file.originalname).replace(/[^a-zA-Z0-9._-]/g, '_');
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
        cb(null, `${uniqueSuffix}-${safeName}`);
    }
});
const upload = multer({
    storage,
    limits: { fileSize: 10 * 1024 * 1024 }
});

// Helper to read JSON data safely
function readData(callback) {
    fs.readFile(dataPath, 'utf8', (err, data) => {
        if (err) {
            if (err.code === 'ENOENT') {
                return callback(null, {
                    carousel: [],
                    news: [],
                    team: [],
                    gallery: [],
                    whatWeDo: [],
                    newsletters: [],
                    certificates: []
                });
            }
            return callback(err);
        }
        try {
            return callback(null, JSON.parse(data));
        } catch (parseErr) {
            return callback(parseErr);
        }
    });
}

// --- Health & API Endpoints ---

app.get('/api/health', (req, res) => {
    res.json({
        status: 'ok',
        uptime: Math.floor(process.uptime())
    });
});

// Get all data
app.get('/api/data', (req, res) => {
    readData((err, data) => {
        if (err) {
            console.error(err);
            return res.status(500).json({ error: 'Failed to read data' });
        }
        res.json(data);
    });
});

// Get newsletters list
app.get('/api/newsletters', (req, res) => {
    readData((err, data) => {
        if (err) {
            console.error(err);
            return res.status(500).json({ error: 'Failed to read data' });
        }
        res.json(data.newsletters || []);
    });
});

// Update data (Protected)
app.post('/api/data', adminAuth, (req, res) => {
    const newData = req.body;
    fs.writeFile(dataPath, JSON.stringify(newData, null, 2), (err) => {
        if (err) {
            console.error(err);
            return res.status(500).json({ error: 'Failed to write data' });
        }
        res.json({ message: 'Data updated successfully' });
    });
});

// Upload image (Protected)
app.post('/api/upload', adminAuth, upload.single('image'), (req, res) => {
    if (!req.file) {
        return res.status(400).json({ error: 'No image provided' });
    }
    const imageUrl = `/images/${req.file.filename}`;
    res.json({ url: imageUrl });
});

// Root route
app.get('/', (req, res) => {
    res.sendFile(path.join(publicDir, 'index.html'));
});

// Start server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
