import Subject from '../models/Subject.js';

// 1. ---- NAYA SUBJECT ADD KARNA (Admin ke liye) ----
export const addSubject = async (req, res) => {
    try {
        const { name, classCategory, description } = req.body;

        const newSubject = await Subject.create({
            name,
            classCategory,
            description
        });

        res.status(201).json({
            message: 'Subject successfully add ho gaya! 📚',
            subject: newSubject
        });
    } catch (error) {
        res.status(500).json({ message: 'Subject add karne mein masla aaya', error: error.message });
    }
};

// 2. ---- CLASS KE MUTABIQ SUBJECTS GET KARNA (Student ke liye) ----
export const getSubjectsByClass = async (req, res) => {
    try {
        const { className } = req.params; // URL se class ka naam uthayenge (e.g., /10th)

        // Database mein sirf us class ke subjects dhoondna
        const subjects = await Subject.find({ classCategory: className });

        res.status(200).json({
            count: subjects.length,
            subjects
        });
    } catch (error) {
        res.status(500).json({ message: 'Subjects lane mein masla aaya', error: error.message });
    }
};