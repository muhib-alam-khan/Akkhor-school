require('dotenv').config();
const dns = require('dns');
dns.setServers(['8.8.8.8', '1.1.1.1']);

const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const multer = require('multer');
const path = require('path');
const app = express();

const storage = multer.diskStorage({
    destination: 'uploads/',
    filename: (req, file, cb) => {
        cb(null, Date.now() + path.extname(file.originalname));
    }
});
const upload = multer({ storage });
app.use('/uploads', express.static('uploads'));

app.use(cors());
app.use(express.json());
app.use(express.static(__dirname));

mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log("MongoDB Connected"))
    .catch(err => console.log(err));

const Student = require('./models/student');

app.get('/', (req, res) => {
    res.send("School System Backend is Running!");
});

// ټول Students راوړل
app.get('/api/students', async (req, res) => {
    try {
        const students = await Student.find();
        res.json(students);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.post('/api/upload', upload.single('photo'), (req, res) => {
    res.json({ photoUrl: '/uploads/' + req.file.filename });
});

// نوی Student اضافه کول
app.post('/api/students', async (req, res) => {
    console.log("DATA AVAIL:", req.body);
    try {
        const newStudent = new Student(req.body);
        await newStudent.save();
        console.log("SAVE:", newStudent);
        res.json(newStudent);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Delet Student
app.delete('/api/students/:id', async (req, res) => {
    try {
        await Student.findByIdAndDelete(req.params.id);
        res.json({ message: "Deleted" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

if (require.main === module) {
    app.listen(5000, () => console.log("Server running on 5000"));
}

module.exports = app;