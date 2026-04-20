



const express = require('express');
const mongoose = require('mongoose');

const app = express();

// Middleware to parse incoming JSON data from HTTP requests
app.use(express.json()); 

// ==========================================
// 1. DATABASE CONNECTION
// ==========================================
// Connect to a local MongoDB database named 'collegeDB'
mongoose.connect('mongodb://127.0.0.1:27017/collegeDB')
    .then(() => console.log('✅ Connected to MongoDB'))
    .catch(err => console.error('❌ MongoDB connection error:', err));

// ==========================================
// 2. MONGOOSE MODEL
// ==========================================
// Define the structure of the Student document
const studentSchema = new mongoose.Schema({
    name: { type: String, required: true },
    rollNumber: { type: String, required: true },
    branch: { type: String, required: true }
});

// Create the model
const Student = mongoose.model('Student', studentSchema);

// ==========================================
// 3. RESTFUL API ROUTES (GET, POST, PUT, DELETE)
// ==========================================

// POST (Create): Add a new student to the database
app.post('/api/students', async (req, res) => {
    try {
        const newStudent = new Student(req.body);
        const savedStudent = await newStudent.save();
        res.status(201).json(savedStudent);
    } catch (error) {
        res.status(400).json({ message: "Error creating student", error });
    }
});

// GET (Read All): Retrieve all students
app.get('/api/students', async (req, res) => {
    try {
        const students = await Student.find();
        res.status(200).json(students);
    } catch (error) {
        res.status(500).json({ message: "Error fetching students", error });
    }
});

// GET (Read One): Retrieve a specific student by their MongoDB ID
app.get('/api/students/:id', async (req, res) => {
    try {
        const student = await Student.findById(req.params.id);
        if (!student) return res.status(404).json({ message: "Student not found" });
        res.status(200).json(student);
    } catch (error) {
        res.status(500).json({ message: "Error fetching student", error });
    }
});

// PUT (Update): Modify an existing student's details
app.put('/api/students/:id', async (req, res) => {
    try {
        const updatedStudent = await Student.findByIdAndUpdate(
            req.params.id, 
            req.body, 
            { new: true } // Returns the updated document instead of the old one
        );
        if (!updatedStudent) return res.status(404).json({ message: "Student not found" });
        res.status(200).json(updatedStudent);
    } catch (error) {
        res.status(400).json({ message: "Error updating student", error });
    }
});

// DELETE (Delete): Remove a student from the database
app.delete('/api/students/:id', async (req, res) => {
    try {
        const deletedStudent = await Student.findByIdAndDelete(req.params.id);
        if (!deletedStudent) return res.status(404).json({ message: "Student not found" });
        res.status(200).json({ message: "Student deleted successfully" });
    } catch (error) {
        res.status(500).json({ message: "Error deleting student", error });
    }
});

// ==========================================
// 4. START THE SERVER
// ==========================================
const PORT = 3000;
app.listen(PORT, () => {
    console.log(`🚀 Server is running on http://localhost:${PORT}`);
});