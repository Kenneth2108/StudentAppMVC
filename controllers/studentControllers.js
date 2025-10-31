const path = require('path');
const Student = require('../models/Student');

const studentController = {
  // List all students and render index view
  list(req, res) {
    Student.getAll((err, students) => {
      if (err) {
        console.error('Error fetching students:', err);
        return res.status(500).render('error', { error: 'Unable to fetch students' });
      }
      res.render('index', { students });
    });
  },

  // Get a single student and render either the student view or the edit form
  getById(req, res) {
    const id = req.params.id;
    Student.getById(id, (err, student) => {
      if (err) {
        console.error('Error fetching student:', err);
        return res.status(500).render('error', { error: 'Unable to fetch student' });
      }
      if (!student) return res.status(404).render('error', { error: 'Student not found' });

      // If route is edit form, render edit view; otherwise render student detail
      if (req.path && req.path.toLowerCase().includes('edit')) {
        return res.render('editStudent', { student });
      }
      res.render('student', { student });
    });
  },

  // Add a new student (handles file upload via multer on req.file)
  add(req, res) {
    const { name, dob, contact } = req.body;
    const image = req.file ? path.join('images', req.file.filename) : null;

    Student.add({ name, dob, contact, image }, (err) => {
      if (err) {
        console.error('Error adding student:', err);
        return res.status(500).render('error', { error: 'Unable to add student' });
      }
      res.redirect('/');
    });
  },

  // Update an existing student (handles optional file upload)
  update(req, res) {
    const id = req.params.id;
    const { name, dob, contact } = req.body;
    // If file uploaded, set image; if not provided, leave undefined so model won't overwrite
    const image = req.file ? path.join('images', req.file.filename) : undefined;

    Student.update(id, { name, dob, contact, image }, (err) => {
      if (err) {
        console.error('Error updating student:', err);
        return res.status(500).render('error', { error: 'Unable to update student' });
      }
      res.redirect('/');
    });
  },

  // Delete a student and redirect to list
  delete(req, res) {
    const id = req.params.id;
    Student.delete(id, (err) => {
      if (err) {
        console.error('Error deleting student:', err);
        return res.status(500).render('error', { error: 'Unable to delete student' });
      }
      res.redirect('/');
    });
  }
};

module.exports = studentController;