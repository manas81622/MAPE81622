// backend/models/Report.js
const mongoose = require('mongoose');

const ReportSchema = new mongoose.Schema({
  location: {
    type: { type: String, enum: ['Point'], required: true },
    coordinates: { type: [Number], required: true }
  },
  address: { type: String, required: true },
  
  // 👇 CORRECTED OBJECT SCHEMAS
  building: {
    area: { type: String }, // Using String to accommodate .toFixed(2)
    coordinates: { type: Array }
  },
  road: {
    type: { type: String }, // This 'type' refers to the road type (e.g., 'residential')
    width: { type: String },
    distance: { type: String }
  },
  plot: {
    area: { type: String }
  },

  status: {
    type: String,
    enum: ['Newly Reported', 'Under Verification', 'Verified - Authorized', 'Verified - Action Taken'],
    default: 'Newly Reported'
  },

  // 👆 END OF CORRECTIONS

  description: { type: String, required: true },
  photos: [{ type: String, required: true }],
  user: { type: String, required: true },
  
}, { timestamps: true });

ReportSchema.index({ location: '2dsphere' });

module.exports = mongoose.model('Report', ReportSchema, 'Report');