const users = require('../models/userModel');

exports.register = (req, res) => {
    const { name, email, password } = req.body;

    // Check if user already exists
    const existingUser = users.find(u => u.email === email);
    if (existingUser) {
        return res.status(400).json({
            success: false,
            message: "User already exists with this email."
        });
    }

    // In a real app, you would hash the password here (e.g., using bcrypt)
    const newUser = { id: users.length + 1, name, email, password };
    users.push(newUser);

    res.status(201).json({
        success: true,
        message: "Auth Success: User created.",
        user: { id: newUser.id, name: newUser.name, email: newUser.email }
    });
};

exports.login = (req, res) => {
    const { email, password } = req.body;

    const user = users.find(u => u.email === email && u.password === password);

    if (!user) {
        return res.status(401).json({
            success: false,
            message: "Invalid credentials."
        });
    }

    res.status(200).json({
        success: true,
        message: "Login successful!",
        token: "simulated-jwt-token" // In a real app, you'd generate a real JWT here
    });
};