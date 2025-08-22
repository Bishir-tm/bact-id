// auth.js
const express = require('express');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');
const cors = require('cors');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

// MongoDB models and schema (replace with user model)
const User = require('./models/User.model');

const authRouter = express.Router();

authRouter.use(cors());
authRouter.use(bodyParser.json());


// Connect to MongoDB (if not already connected)
// mongoose.connect('mongodb://localhost:27017/database-name', { useNewUrlParser: true, useUnifiedTopology: true });

// Authentication routes
authRouter.post('/signup', async (req, res) => {
    const { fullname, email, password } = req.body;
  
    try {
      const hashedPassword = await bcrypt.hash(password, 10);
      const newUser = new User({ fullname, email, password: hashedPassword });
      await newUser.save();
      res.status(201).json({ message: 'User created successfully' });
    } catch (error) {
      console.error(error);
      res.status(500).json({ message: 'Internal server error' });
    }
});
  
authRouter.post('/login', async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await User.findOne({ email });

    if (!user) {
      res.status(401).json({ message: 'Authentication failed' });
      return;
    }

    const passwordMatch = await bcrypt.compare(password, user.password);

    if (!passwordMatch) {
      res.status(401).json({ message: 'Authentication failed' });
      return;
    }

    const token = jwt.sign({ userId: user._id }, 'your-secret-key', { expiresIn: '1h' });

    res.status(200).json({ token, expiresIn: 3600 }); // 1 hour expiration time
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

module.exports = authRouter;
