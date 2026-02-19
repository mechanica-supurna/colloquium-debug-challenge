const User = require('../models/User');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');

// Register a new user (for initial setup/demo)
exports.register = async (req, res) => {
    try {
        const { username, email, password, hintQuestions } = req.body;
        const user = new User({ username, email, password, hintQuestions });
        await user.save();
        res.status(201).json({ message: 'User registered successfully' });
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

// Step 1: Get hints for a username
exports.getHints = async (req, res) => {
    try {
        const { username } = req.body;
        const user = await User.findOne({ username });
        if (!user) return res.status(404).json({ error: 'Warrior not found' });

        // Return only the questions, not the hashed answers
        const questions = user.hintQuestions.map(h => h.question);
        res.json({ questions });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Step 2: Verify a hint answer
exports.verifyHint = async (req, res) => {
    try {
        const { username, questionIndex, answer } = req.body;
        const user = await User.findOne({ username });
        if (!user) return res.status(404).json({ error: 'User not found' });

        const hint = user.hintQuestions[questionIndex];
        if (!hint) return res.status(400).json({ error: 'Invalid question index' });

        const isMatch = await bcrypt.compare(answer, hint.answer);
        if (!isMatch) return res.status(401).json({ error: 'Wrong answer. The noose tightens...' });

        res.json({ message: 'Correct answer!' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Final Step: Login (after all hints are verified)
exports.login = async (req, res) => {
    try {
        const { username } = req.body;
        const user = await User.findOne({ username });
        if (!user) return res.status(404).json({ error: 'User not found' });

        const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '1h' });
        res.json({ token, user: { username: user.username, email: user.email } });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Forgot Password (simulation)
exports.forgotPassword = async (req, res) => {
    try {
        const { email } = req.body;
        const user = await User.findOne({ email });
        if (!user) return res.status(404).json({ error: 'Email not registered' });

        // In a real app, generate token and send email
        res.json({ message: 'Reset link sent to your warrior email' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};
