const express = require('express');
const os = require('os');
const app = express();
const PORT = 3000;

let requestCount = 0;
let startTime = Date.now();

app.get('/', (req, res) => {
    requestCount++;
    const uptime = Math.floor((Date.now() - startTime) / 1000);
    
    res.json({
        message: 'Hello from Chaos Demo App!',
        hostname: os.hostname(),
        platform: os.platform(),
        uptime: `${uptime}s`,
        requestCount: requestCount,
        timestamp: new Date().toISOString(),
        memoryUsage: process.memoryUsage(),
        loadAverage: os.loadavg()
    });
});

app.get('/health', (req, res) => {
    res.status(200).json({
        status: 'healthy',
        timestamp: new Date().toISOString()
    });
});

app.get('/stress', (req, res) => {
    // Simulate some CPU work
    const start = Date.now();
    while (Date.now() - start < 1000) {
        Math.sqrt(Math.random());
    }
    res.json({ message: 'Stress test completed' });
});

app.listen(PORT, () => {
    console.log(`Chaos Demo App running on port ${PORT}`);
    console.log(`Pod: ${os.hostname()}`);
});