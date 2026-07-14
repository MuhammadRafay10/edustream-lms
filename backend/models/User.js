import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Naam likhna zaroori hai']
    },
    email: {
        type: String,
        required: [true, 'Email likhna zaroori hai'],
        unique: true, // Aik email se do account nahi ban sakte
        lowercase: true
    },
    password: {
        type: String,
        required: [true, 'Password zaroori hai'],
        minlength: [6, 'Password kam az kam 6 characters ka hona chahiye']
    },
    classCategory: {
        type: String,
        required: [true, 'Apni class select karein'],
        enum: ['9th', '10th', '1st year', '2nd year'] // Student sirf inhi me se select kar sakta hai
    },
    role: {
        type: String,
        enum: ['student', 'admin'],
        default: 'student' // By default har koi student hi hoga
    }
}, { timestamps: true }); // Is se register hone ka time khud hi save ho jayega

const User = mongoose.model('User', userSchema);
export default User;
