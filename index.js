const express = require('express');
const path = require('path');

const app = express();

// Set EJS as view engine
app.set('view engine', 'ejs');

// Middleware to read form data
app.use(express.urlencoded({ extended: true }));

// Serve static files
app.use(express.static(path.join(__dirname, 'public')));

// Home page
app.get('/', (req, res) => {
    res.render('form');
});

// Handle form submission
app.post('/result', (req, res) => {
    console.log(req.body); // debug line

    const { name, email, mobile, college, year } = req.body;

    res.render('result', {
        name,
        email,
        mobile,
        college,
        year
    });
});

// Start server
app.listen(3000, () => {
    console.log('Server running at http://localhost:3000');
});
