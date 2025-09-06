
const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const jwt = require('jsonwebtoken');

const app = express();
const PORT = 5000;
const SECRET_KEY = 'your-secret-key'; 

app.use(cors());
app.use(bodyParser.json());


const USERS = [
  { id: 1, username: 'admin', password: 'password123' }
];


app.post('/api/login', (req, res) => {
  const { username, password } = req.body;

  const user = USERS.find(u => u.username === username && u.password === password);

  if (user) {

    const payload = {
      id: user.id,
      username: user.username
    };


    const token = jwt.sign(payload, SECRET_KEY, { expiresIn: '1h' });

    res.json({
      success: true,
      message: 'Login successful',
      token
    });
  } else {
    res.status(401).json({ success: false, message: 'Invalid credentials' });
  }
});


app.get('/api/protected', (req, res) => {
  const authHeader = req.headers['authorization'];

  if (!authHeader) return res.sendStatus(401);

  const token = authHeader.split(' ')[1];

  jwt.verify(token, SECRET_KEY, (err, user) => {
    if (err) return res.sendStatus(403);

    res.json({ message: 'Protected content', user });
  });
});

app.listen(PORT, () => {
  console.log(`Backend running on http://localhost:${PORT}`);
});



app.post('/api/register', (req, res) => {
  const { username, password } = req.body;


  if (!username || !password) {
    return res.status(400).json({ success: false, message: 'Username and password required' });
  }


  const existingUser = USERS.find(u => u.username === username);
  if (existingUser) {
    return res.status(409).json({ success: false, message: 'User already exists' });
  }


  const newUser = {
    id: USERS.length + 1,
    username,
    password
  };
  USERS.push(newUser);

  res.json({ success: true, message: 'User created', user: newUser });
});

