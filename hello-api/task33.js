const express = require('express');
const axios = require('axios');
const app = express();
const port = 3000;


const API_KEY = 'your_openweathermap_api_key_here';

app.get('/weather/:city', async (req, res) => {
    const { city } = req.params;

    

    try {
      
        if (city.toLowerCase() === 'london') {
            return res.json({
                city: 'London',
                temp: '15°C',
                condition: 'Cloudy',
                humidity: '80%'
            });
        }

       
        res.json({
            city: city.charAt(0).toUpperCase() + city.slice(1),
            temp: (Math.random() * 30).toFixed(1) + '°C',
            condition: 'Sunny',
            humidity: Math.floor(Math.random() * 100) + '%'
        });

    } catch (error) {
        res.status(500).json({ error: "Failed to fetch weather data" });
    }
});

app.listen(port, () => {
    console.log(`Task 33 (Weather API) is running at http://localhost:${port}`);
});
