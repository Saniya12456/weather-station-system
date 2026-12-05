const express = require('express');
const bodyParser = require('body-parser');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// --- MIDDLEWARE ---
// Form data parse karne ke liye
app.use(bodyParser.urlencoded({ extended: true }));
// Static files (CSS) serve karne ke liye
app.use(express.static(path.join(__dirname, 'public')));

// Custom Middleware (Example: Request Logging)
app.use((req, res, next) => {
    console.log(`[${new Date().toISOString()}] Request aayi: ${req.method} ${req.url}`);
    next(); // Agle step par jao
});

// --- ROUTING & FORM PROCESSING ---

// 1. Home Route - Form dikhane ke liye
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'views', 'index.html'));
});

// 2. POST Route - Form data receive karne aur validate karne ke liye
app.post('/submit-weather', (req, res) => {
    const city = req.body.city;
    const temperature = req.body.temperature;

    // --- SERVER-SIDE VALIDATION ---
    if (!city || city.trim() === '') {
        return res.status(400).send('<h1>Error: City name is required!</h1><a href="/">Go Back</a>');
    }
    if (!temperature || isNaN(temperature)) {
        return res.status(400).send('<h1>Error: Temperature must be a valid number!</h1><a href="/">Go Back</a>');
    }

    // Agar sab sahi hai, toh result bhejo
    res.send(`
        <div style="font-family: Arial; text-align: center; margin-top: 50px;">
            <h1>Weather Station System</h1>
            <h2>City: ${city}</h2>
            <h2>Temperature: ${temperature}°C</h2>
            <br>
            <a href="/">Check Another City</a>
        </div>
    `);
});

// --- ERROR HANDLING ---
// 404 - Page Not Found
app.use((req, res) => {
    res.status(404).send('<h1>404 - Page Not Found</h1><a href="/">Go to Home</a>');
});

// Start Server
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});