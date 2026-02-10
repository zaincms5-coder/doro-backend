const User = require('../models/User'); // Check karein ke path sahi hai
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// --- LOGIN ---
exports.login = async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await User.findOne({ where: { email } });

        if (!user) return res.status(404).json({ message: "User not found!" });

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) return res.status(401).json({ message: "Invalid credentials!" });

        const token = jwt.sign(
            { id: user.id, email: user.email, role: user.role }, 
            process.env.JWT_SECRET || 'doro_secret_key_2026',
            { expiresIn: '1d' }
        );

        res.status(200).json({
            message: "Login successful!",
            token,
            user: { id: user.id, name: user.name, role: user.role }
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// --- FORCE RESET ---
exports.forceResetPassword = async (req, res) => {
    try {
        const { email, newPassword } = req.body;
        // Password ko hash karna mat bhooliyega
        const hashedPassword = await bcrypt.hash(newPassword, 10);

        const [updated] = await User.update(
            { password: hashedPassword },
            { where: { email } }
        );

        if (updated === 0) return res.status(404).json({ message: "User nahi mila!" });

        res.status(200).json({ message: `Password updated for ${email}` });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// --- SIGNUP (Optional, agar zaroorat ho) ---
exports.signup = async (req, res) => {
    try {
        const { name, email, password, role } = req.body;
        const hashedPassword = await bcrypt.hash(password, 10);
        const newUser = await User.create({
            name,
            email,
            password: hashedPassword,
            role: role || 'student'
        });
        res.status(201).json({ message: "User created!", user: newUser });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};