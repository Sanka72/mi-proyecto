const express = require('express');
const { SerialPort } = require('serialport');
const cors = require('cors');

const app = express();
app.use(express.json());
app.use(cors());
app.use(express.static('public'));

// Array simple per guardar horaris
let schedules = [];

// IMPORTANT: posa aquí el teu port real
const port = new SerialPort({
    path: '/dev/ttyACM0',
    baudRate: 9600
});

// Rebre nova pastilla
app.post('/add-pill', (req, res) => {

    const { name, time, container } = req.body;

    schedules.push({ name, time, container });

    // Missatge cap a Arduino
    const message = `SCHEDULE,${time},${container}\n`;
    port.write(message);

    console.log("Enviat a Arduino:", message);

    res.json({ status: "OK" });
});

// Sincronitzar hora RTC
app.post('/sync-time', (req, res) => {

    const now = new Date();

    const formatted =
        now.getFullYear() + "," +
        (now.getMonth()+1) + "," +
        now.getDate() + "," +
        now.getHours() + "," +
        now.getMinutes();

    port.write(`SETTIME,${formatted}\n`);

    res.json({ status: "Hora enviada" });
});

// Consultar horaris
app.get('/schedules', (req, res) => {
    res.json(schedules);
});

app.listen(3000, () => {
    console.log("Servidor funcionant a http://localhost:3000");
});
