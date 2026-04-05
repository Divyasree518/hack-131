const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const axios = require('axios');
const HealthData = require('./models/HealthData');

const app = express();
app.use(cors());
app.use(express.json());

const PORT = 3001;
const ML_API_URL = 'http://localhost:5000/predict';

// MongoDB Connection
mongoose.connect('mongodb://localhost:27017/health_monitoring')
  .then(() => console.log('Connected to MongoDB'))
  .catch(err => console.error('MongoDB connection error:', err));

let clients = [];

// POST /api/health-data
app.post('/api/health-data', async (req, res) => {
  try {
    const { patient_id, heart_rate, spo2, temperature } = req.body;
    
    // Default risk level if ML goes down
    let risk_level = 'LOW';
    
    try {
      // Call ML service for prediction
      const mlResponse = await axios.post(ML_API_URL, { heart_rate, spo2, temperature });
      risk_level = mlResponse.data.risk;
    } catch (mlError) {
      console.warn('ML Service unreachable, using dummy response...');
    }
    
    // Alert logic implementation when SpO2 < 90 or Heart rate > 120
    let alertHighRisk = false;
    if (spo2 < 90 || heart_rate > 120) {
      alertHighRisk = true;
      console.log(`[ALERT] HIGH RISK Triggered for ${patient_id}! (HR: ${heart_rate}, SpO2: ${spo2})`);
      risk_level = 'HIGH'; // Force to HIGH if thresholds are met
    }
    
    if (risk_level === 'HIGH') {
        alertHighRisk = true;
    }

    // Save to MongoDB
    const newRecord = new HealthData({
      patient_id,
      heart_rate,
      spo2,
      temperature,
      risk_level
    });
    
    await newRecord.save();
    
    // Prepare broadcast data
    const broadcastData = {
        ...newRecord.toObject(),
        alert: alertHighRisk
    };

    // Push to SSE clients safely
    clients.forEach(client => {
      client.res.write(`data: ${JSON.stringify(broadcastData)}\n\n`);
    });

    res.status(201).json(broadcastData);

  } catch (error) {
    console.error('Error saving health data:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

// GET /api/health-data
app.get('/api/health-data', async (req, res) => {
  try {
    const data = await HealthData.find().sort({ timestamp: -1 }).limit(50);
    // Reverse so the oldest is first for charting purposes
    res.json(data.reverse()); 
  } catch (error) {
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

// SSE Stream Endpoint
app.get('/api/stream', (req, res) => {
  res.setHeader('Content-Type', 'text/event-stream');
  res.setHeader('Cache-Control', 'no-cache');
  res.setHeader('Connection', 'keep-alive');
  
  const clientId = Date.now();
  const newClient = { id: clientId, res };
  clients.push(newClient);
  
  req.on('close', () => {
    clients = clients.filter(client => client.id !== clientId);
  });
});

app.listen(PORT, () => {
  console.log(`Backend System listening at http://localhost:${PORT}`);
});
