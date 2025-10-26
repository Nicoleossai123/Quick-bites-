const express = require('express');
const path = require('path');

const app = express();
const PORT = 3000;

// Serve static files (HTML, CSS, images, JS)
app.use(express.static(path.join(__dirname)));

// Route for the home page
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'food.html'));
});

// Route for any other pages (optional)
app.get('/about', (req, res) => {
  res.sendFile(path.join(__dirname, 'food.html'));
});

app.get('/order', (req, res) => {
  res.sendFile(path.join(__dirname, 'food.html'));
});

app.get('/near', (req, res) => {
  res.sendFile(path.join(__dirname, 'food.html'));
});

// Start the server
app.listen(PORT, () => {
  console.log(`Foodie Place server is running at http://localhost:${PORT}`);
  console.log(`Open your browser and visit: http://localhost:${PORT}`);
});