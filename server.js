const express = require('express');
const axios = require('axios').default;

const app = express();
const port = 9000;


app.get('/', async (req, res) => {
    const response = await axios.get(
        'https://api.open-meteo.com/v1/forecast?latitude=12.823080&longitude=80.041303&current=temperature_2m,wind_speed_10m,relative_humidity_2m',
    );
    const weather = response.data.current;
    res.json({
        place: "Chengalpattu",
        temperature: weather.temperature_2m,
        humidity: weather.relative_humidity_2m,
        windSpeed: weather.wind_speed_10m
    });
});

app.listen(port, () => {
    console.log(`server running on port ${port}`);
});