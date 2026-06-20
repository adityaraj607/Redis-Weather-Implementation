const express = require('express');
const axios = require('axios').default;
const client = require('./client');

const app = express();
const port = 9000;

app.get('/', async (req, res) => {
    const cacheValue = await client.get('weather:chengalpattu');
    if (cacheValue) return res.json(cacheValue);
    const response = await axios.get(
        'https://api.open-meteo.com/v1/forecast?latitude=12.823080&longitude=80.041303&current=temperature_2m,wind_speed_10m,relative_humidity_2m'
    );
    const weather = response.data.current;
    const result = {
        place: "Chengalpattu",
        temperature: weather.temperature_2m,
        humidity: weather.relative_humidity_2m,
        windSpeed: weather.wind_speed_10m
    };
    await client.set('weather:chengalpattu', JSON.stringify(result));
    await client.expire('weather:chengalpattu', 600); // 10 minutes

});

app.listen(port, () => {
    console.log(`server running on port ${port}`);
});