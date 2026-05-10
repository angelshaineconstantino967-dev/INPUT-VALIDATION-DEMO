const express = require('express');
const { validateRegistration } = require('./middleware/validateInput');
const authController = require('./controllers/authController');

const app = express();
app.use(express.json());

// ROUTE: Register (Validate first, then Auth logic)
app.post('/register', validateRegistration, authController.register);

// ROUTE: Login
app.post('/login', authController.login);

app.listen(3000, () => console.log('Auth Server running on port 3000'));