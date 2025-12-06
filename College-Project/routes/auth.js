const express = require('express');
const router = express.Router();
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const fs = require('fs');
const path = require('path');

const USE_FS = process.env.USE_FS === 'true';
const JWT_SECRET = process.env.JWT_SECRET || 'dev_secret_please_change';
const User = !USE_FS ? require('../models/User') : null;
const USERS_FILE = path.join(__dirname, '..', 'data', 'users.json');

if (USE_FS) {
  // ensure file exists
  if (!fs.existsSync(USERS_FILE)) {
    fs.mkdirSync(path.dirname(USERS_FILE), { recursive: true });
    fs.writeFileSync(USERS_FILE, JSON.stringify([]));
  }
}

function readUsersFromFile() {
  const raw = fs.readFileSync(USERS_FILE);
  return JSON.parse(raw.toString());
}
function writeUsersToFile(arr) {
  fs.writeFileSync(USERS_FILE, JSON.stringify(arr, null, 2));
}

router.post('/register', async (req, res) => {
  try {
    const { username, password, phone } = req.body;
    if (!username || !password) return res.status(400).json({ message: 'Username and password required' });
    const uname = username.toLowerCase();

    if (USE_FS) {
      const users = readUsersFromFile();
      if (users.some(u => u.username === uname)) return res.status(400).json({ message: 'Username already exists' });
      const hashed = await bcrypt.hash(password, 10);
      const newUser = { id: Date.now(), username: uname, password: hashed, phone: phone || '' };
      users.push(newUser);
      writeUsersToFile(users);
      return res.json({ message: 'Registered successfully' });
    } else {
      const existing = await User.findOne({ username: uname });
      if (existing) return res.status(400).json({ message: 'Username already exists' });
      const hashed = await bcrypt.hash(password, 10);
      const created = await User.create({ username: uname, password: hashed, phone: phone || '' });
      return res.json({ message: 'Registered successfully' });
    }
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Server error' });
  }
});

router.post('/login', async (req, res) => {
  try {
    const { username, password } = req.body;
    if (!username || !password) return res.status(400).json({ message: 'Username and password required' });
    const uname = username.toLowerCase();

    let user;
    if (USE_FS) {
      const users = readUsersFromFile();
      user = users.find(u => u.username === uname);
    } else {
      user = await User.findOne({ username: uname }).lean();
    }
    if (!user) return res.status(400).json({ message: 'Invalid credentials' });

    const ok = await bcrypt.compare(password, user.password);
    if (!ok) return res.status(400).json({ message: 'Invalid credentials' });

    const payload = { id: user._id || user.id, username: user.username };
    const token = jwt.sign(payload, JWT_SECRET, { expiresIn: '8h' });

    return res.json({ message: 'Login success', token, user: { username: user.username, phone: user.phone || '' } });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Server error' });
  }
});

router.get('/me', (req, res) => {
  try {
    const header = req.headers.authorization;
    if (!header) return res.status(401).json({ message: 'No token' });
    const token = header.replace('Bearer ', '');
    const payload = jwt.verify(token, JWT_SECRET);
    return res.json({ user: payload });
  } catch (err) {
    return res.status(401).json({ message: 'Invalid token' });
  }
});

module.exports = router;
