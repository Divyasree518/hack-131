const mongoose = require('mongoose');

const healthDataSchema = new mongoose.Schema({
  patient_id: { type: String, required: true },
  heart_rate: { type: Number, required: true },
  spo2: { type: Number, required: true },
  temperature: { type: Number, required: true },
  risk_level: { type: String, default: 'LOW' },
  timestamp: { type: Date, default: Date.now }
});

module.exports = mongoose.model('HealthData', healthDataSchema);
