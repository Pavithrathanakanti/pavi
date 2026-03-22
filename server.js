const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = 3000;
const JWT_SECRET = 'sparkloop_secret_key'; // In production, use env var

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname))); // Serve frontend files

// Database setup
const db = new sqlite3.Database('sparkloop.db');
db.serialize(() => {
  db.run(`CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT UNIQUE NOT NULL,
    password TEXT NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )`);
  console.log('Database initialized');
});

// Register
app.post('/api/register', async (req, res) => {
  const { name, email, password } = req.body;
  
  try {
    const hashedPassword = await bcrypt.hash(password, 10);
    db.run('INSERT INTO users (name, email, password) VALUES (?, ?, ?)', 
      [name, email, hashedPassword],
      function(err) {
        if (err) {
          return res.status(400).json({ error: 'Email already exists' });
        }
        res.json({ message: 'User created successfully' });
      }
    );
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Login
app.post('/api/login', (req, res) => {
  const { email, password } = req.body;
  
  db.get('SELECT * FROM users WHERE email = ?', [email], async (err, user) => {
    if (err || !user) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }
    
    const validPassword = await bcrypt.compare(password, user.password);
    if (!validPassword) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }
    
    const token = jwt.sign({ userId: user.id, email: user.email }, JWT_SECRET, { expiresIn: '1h' });
    res.json({ token, user: { id: user.id, name: user.name, email: user.email } });
  });
});

// Protected middleware
const authenticateToken = (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) return res.status(401).json({ error: 'No token provided' });
  jwt.verify(token, JWT_SECRET, (err, user) => {
    if (err) return res.status(401).json({ error: 'Invalid token' });
    req.user = user;
    next();
  });
};

// Protected profile
app.get('/api/profile', authenticateToken, (req, res) => {
  res.json({ message: 'Profile data', user: req.user });
});

// AI Ideas API
app.post('/api/ideas', authenticateToken, (req, res) => {
  const { idea } = req.body;
  // Mock AI/ML response for client questions
  const response = `
    <h3>AI Analysis for: "${idea}"</h3>
    <ul>
      <li>🔍 <strong>Solution:</strong> Break into steps: Research → Practice → Build</li>
      <li>📖 <strong>Study Materials:</strong> 
        Day 1: Theory (${idea} basics)<br>
        Day 2: Hands-on coding<br>
        Day 3: Real project
      </li>
      <li>⏱️ <strong>Schedule:</strong> 2h/day, Pomodoro technique</li>
      <li>🎯 <strong>Success Tips:</strong> Track progress daily</li>
    </ul>
    <p><strong>Resources:</strong> YouTube, official docs, GitHub examples</p>
  `;
  res.json({ response });
});

// Serve index.html for all non-API routes
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.listen(PORT, () => {
  console.log(`SparkLoop server running on http://localhost:${PORT}`);
  console.log('Database: sparkloop.db');
});
