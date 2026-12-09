
const express = require('express');
const mongoose = require('mongoose');

const app = express();

app.use(express.json());

// MongoDB connection
mongoose.connect('mongodb://127.0.0.1:27017/STUDENTS')
.then(() => console.log('MongoDB connected successfully'))
.catch((err) => console.log('MongoDB error:', err.message));

// Student Schema
const studentSchema = new mongoose.Schema({
    name: String,
    age: Number,
    course: String,
    marks: Number
});

// Student Model
// Database: STUDENTS
// Collection: DATA

const Student = mongoose.model('Student', studentSchema, 'DATA');

// GET - All students
app.get('/students', async (req, res) => {
    const students = await Student.find();
    res.json(students);
});

// GET - Single student
app.get('/students/:id', async (req, res) => {
    try {
        const student = await Student.findById(req.params.id);

        if (!student) {
            return res.status(404).json({
                message: 'Student not found'
            });
        }

        res.json(student);

    } catch (err) {
        res.status(400).json({
            message: 'Invalid ID'
        });
    }
});

// POST - Add new student
app.post('/students', async (req, res) => {
    try {
        const student = await Student.create(req.body);

        res.status(201).json(student);

    } catch (err) {
        res.status(400).json({
            message: err.message
        });
    }
});

// PUT - Update student
app.put('/students/:id', async (req, res) => {
    try {
        const student = await Student.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );

        if (!student) {
            return res.status(404).json({
                message: 'Student not found'
            });
        }

        res.json(student);

    } catch (err) {
        res.status(400).json({
            message: 'Invalid ID'
        });
    }
});

// DELETE - Delete student
app.delete('/students/:id', async (req, res) => {
    try {
        const student = await Student.findByIdAndDelete(req.params.id);

        if (!student) {
            return res.status(404).json({
                message: 'Student not found'
            });
        }

        res.json({
            message: 'Student deleted successfully',
            student
        });

    } catch (err) {
        res.status(400).json({
            message: 'Invalid ID'
        });
    }
});

// Start server after MongoDB connection
app.listen(5001, () => {
    console.log('Server running on http://localhost:5001');
});
