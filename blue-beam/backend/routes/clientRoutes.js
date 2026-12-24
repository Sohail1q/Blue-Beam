const express = require('express');
const router = express.Router();
const Account = require('../models/Account');

// GET Sync: Fetch accounts assigned to this device OR unassigned ones
router.get('/sync/:deviceId', async (req, res) => {
  const { deviceId } = req.params;
  
  // Logic: Get accounts specifically assigned to this ID, 
  // plus any generic accounts marked as "Available"
  const accounts = await Account.find({
    $or: [
      { assignedToDeviceId: deviceId },
      { assignedToDeviceId: null }
    ]
  });
  
  res.json(accounts);
});

module.exports = router;