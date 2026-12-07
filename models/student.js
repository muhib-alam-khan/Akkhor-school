const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema({
    name: { type: String, required: true },
    gender: { type: String, required: true },
    roll: { type: String, required: true },
    admissionId: { type: String, required: true },
    className: { type: String, required: true },
    photo: { type: String }
}, { timestamps: true });

module.exports = mongoose.model('Student', studentSchema);

