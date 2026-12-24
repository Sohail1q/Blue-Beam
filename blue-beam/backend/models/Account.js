const mongoose = require('mongoose');

const accountSchema = new mongoose.Schema({
  platform: { 
    type: String, 
    enum: ['YouTube', 'Instagram', 'TikTok', 'Twitter', 'Facebook'],
    required: true 
  },
  email: { type: String, required: true },
  password: { type: String, required: true }, // In prod, encrypt this
  status: { 
    type: String, 
    enum: ['Active', 'Inactive', 'Banned'], 
    default: 'Active' 
  },
  assignedToDeviceId: { 
    type: String, 
    default: null // Null means available to any device
  },
  lastSynced: { type: Date, default: Date.now }
}, { timestamps: true });

module.exports = mongoose.model('Account', accountSchema);