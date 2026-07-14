import User from '../models/User.js';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken'; 

// ==========================================
// 1. ---- REGISTER STUDENT (Sign-Up) ----
// ==========================================
export const registerUser = async (req, res) => {
    try {
        const { name, email, password, classCategory } = req.body;

        // Check karna ke kya user pehle se register toh nahi hai
        const userExists = await User.findOne({ email });
        if (userExists) {
            return res.status(400).json({ message: 'Yeh email pehle se register hai!' });
        }

        // Password ko secure (Hash) karna
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        // Naya User database mein save karna
        const newUser = await User.create({
            name,
            email,
            password: hashedPassword,
            classCategory
        });

        // Response dena
        res.status(201).json({
            message: 'Account successfully ban gaya hai! 🎉',
            user: {
                id: newUser._id, // Note: standard MongoDB mein _id hota hai, _index nahi
                name: newUser.name,
                email: newUser.email,
                classCategory: newUser.classCategory
            }
        });

    } catch (error) {
        res.status(500).json({ message: 'Server mein koi masla aaya hai', error: error.message });
    }
}; // <-- Register function yahan khatam ho gaya!


// ==========================================
// 2. ---- LOGIN STUDENT (Sign-In) ----
// ==========================================
export const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;

        // Check karna ke kya user is email se maujood hai?
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(400).json({ message: 'Ghalt Email ya Password!' });
        }

        // Password match karna (Frontend ka password vs Database ka hashed password)
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).json({ message: 'Ghalt Email ya Password!' });
        }

        // Agar password sahi hai, toh JWT Token banana
        const token = jwt.sign(
            { id: user._id, role: user.role }, 
            process.env.JWT_SECRET,           
            { expiresIn: '3d' }               
        );

        // Response mein token aur user ka data bhejna
        res.status(200).json({
            message: 'Login kamyab raha! 🔑',
            token,
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                classCategory: user.classCategory,
                role: user.role
            }
        });

    } catch (error) {
        res.status(500).json({ message: 'Server mein koi masla aaya hai', error: error.message });
    }
}; // <-- Login function yahan khatam ho gaya!