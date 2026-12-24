const express = require('express');
const router = express.Router();
const Account = require('../models/Account');
const User = require('../models/User');

// GET Dashboard Stats
router.get('/dashboard', async (req, res) => {
  const totalAccounts = await Account.countDocuments();
  const activeAccounts = await Account.countDocuments({ status: 'Active' });
  // Simulate downloads count from a separate counter or simple cache
  const totalDownloads = 1420; 

  res.json({ totalAccounts, activeAccounts, totalDownloads });
});

// POST Add Account
router.post('/accounts', async (req, res) => {
  try {
    const { platform, email, password } = req.body;
    const newAccount = new Account({ platform, email, password });
    await newAccount.save();
    res.status(201).json({ message: 'Account synced globally', account: newAccount });
  } catch (error) {
    res.status(500).json({ error: 'Failed to add account' });
  }
});

// PUT Update Settings (Global Config)
router.put('/settings', async (req, res) => {
  const { watchTime, likeProbability } = req.body;
  // In a real app, save to a Settings collection
  res.json({ message: 'Settings updated globally', watchTime, likeProbability });
});

module.exports = router;