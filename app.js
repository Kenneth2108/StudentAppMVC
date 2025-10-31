const express = require('express');
const multer = require('multer');
const path = require('path');
const app = express();

// Set up multer for file uploads (store images with unique names & validate type)
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, path.join(__dirname, 'public', 'images')),
  filename: (req, file, cb) => {
    const unique = Date.now() + '-' + Math.round(Math.random() * 1e9);
    cb(null, unique + path.extname(file.originalname));
  }
});

const upload = multer({
  storage,
  fileFilter: (req, file, cb) => {
    if (file.mimetype && file.mimetype.startsWith('image/')) cb(null, true);
    else cb(new Error('Only image files are allowed'));
  },
  limits: { fileSize: 5 * 1024 * 1024 } // 5MB
});

// Import the student controller (MVC)
const studentController = require('./controllers/studentControllers');

// View engine & middleware
app.set('view engine', 'ejs');
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.urlencoded({ extended: false }));
app.use(express.json());

// Multer error handler
app.use((err, req, res, next) => {
  if (err && err.message && err.message.includes('Only image files')) {
    return res.status(400).render('error', { error: err.message });
  }
  if (err && err.code === 'LIMIT_FILE_SIZE') {
    return res.status(400).render('error', { error: 'File too large' });
  }
  next(err);
});

// Routes using controller methods

// List all students
app.get('/', studentController.list);

// Show single student (view)
app.get('/student/:id', studentController.getById);

// Render add-student form
app.get('/addStudent', (req, res) => res.render('addStudent'));

// Handle add student (with file upload)
app.post('/addStudent', upload.single('image'), studentController.add);

// Render edit form for a student
app.get('/editStudent/:id', studentController.getById);

// Handle update student (with file upload)
app.post('/editStudent/:id', upload.single('image'), studentController.update);


app.get('/deleteStudent/:id', studentController.delete); // add this line
// Delete student (use POST to perform the action from a form)
app.post('/deleteStudent/:id', studentController.delete);

// Generic error handler (fallback)
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).render('error', { error: 'Internal Server Error' });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));