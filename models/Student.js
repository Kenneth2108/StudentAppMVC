const db = require('../db');

const Student = {
  getAll(callback) {
    const sql = 'SELECT * FROM students';
    db.query(sql, (err, results) => callback(err, results));
  },

  getById(studentId, callback) {
    const sql = 'SELECT * FROM students WHERE studentId = ?';
    db.query(sql, [studentId], (err, results) => {
      if (err) return callback(err);
      callback(null, results && results[0]);
    });
  },

  add(student, callback) {
    const { name, dob, contact, image } = student;
    const sql = 'INSERT INTO students (name, dob, contact, image) VALUES (?, ?, ?, ?)';
    db.query(sql, [name, dob, contact, image], (err, result) => callback(err, result));
  },

  update(studentId, student, callback) {
    // If image provided, update it; otherwise leave image unchanged
    const { name, dob, contact, image } = student;
    let sql, params;

    if (typeof image !== 'undefined' && image !== null) {
      sql = 'UPDATE students SET name = ?, dob = ?, contact = ?, image = ? WHERE studentId = ?';
      params = [name, dob, contact, image, studentId];
    } else {
      sql = 'UPDATE students SET name = ?, dob = ?, contact = ? WHERE studentId = ?';
      params = [name, dob, contact, studentId];
    }

    db.query(sql, params, (err, result) => callback(err, result));
  },

  delete(studentId, callback) {
    const sql = 'DELETE FROM students WHERE studentId = ?';
    db.query(sql, [studentId], (err, result) => callback(err, result));
  }
};

module.exports = Student;