import mongoose from 'mongoose';

const subjectSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Subject ka naam likhna zaroori hai'],
        trim: true
    },
    classCategory: {
        type: String,
        required: [true, 'Yeh batana zaroori hai ke yeh kis class ka subject hai'],
        enum: ['9th', '10th', '1st year', '2nd year'] // Hamari wahi fixed classes list
    },
    description: {
        type: String,
        default: 'Is subject ka course material jald upload kiya jayega.'
    }
}, { timestamps: true });

const Subject = mongoose.model('Subject', subjectSchema);
export default Subject;