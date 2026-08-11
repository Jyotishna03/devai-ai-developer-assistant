const express = require('express');
const protect = require('../middleware/auth');
const rateLimit = require('../middleware/rateLimit');
const Analysis = require('../models/Analysis');
const { getDebugResponse } = require('../services/aiService');

const router = express.Router();

router.post('/', protect, rateLimit, async (req, res) => {
  try {
    const { errorMessage, code } = req.body;

    if (!errorMessage) {
      return res.status(400).json({ message: 'errorMessage is required' });
    }

    const result = await getDebugResponse(errorMessage, code);

    await Analysis.create({
      userId: req.userId,
      type: 'debug',
      input: code || '',
      errorMessage,
      result
    });

    res.json({ result, usage: req.usage });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

router.get('/history', protect, async (req, res) => {
  const items = await Analysis.find({ userId: req.userId, type: 'debug' }).sort('-createdAt');
  res.json({ items });
});

module.exports = router;