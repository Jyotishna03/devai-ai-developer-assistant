const express = require('express');
const protect = require('../middleware/auth');
const rateLimit = require('../middleware/rateLimit');
const Analysis = require('../models/Analysis');
const { getTestCases } = require('../services/aiService');

const router = express.Router();

router.post('/', protect, rateLimit, async (req, res) => {
  try {
    const { code, language } = req.body;

    if (!code) {
      return res.status(400).json({ message: 'code is required' });
    }

    const result = await getTestCases(code, language);

    await Analysis.create({
      userId: req.userId,
      type: 'testgen',
      language,
      input: code,
      result
    });

    res.json({ result, usage: req.usage });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

router.get('/history', protect, async (req, res) => {
  const items = await Analysis.find({ userId: req.userId, type: 'testgen' }).sort('-createdAt');
  res.json({ items });
});

module.exports = router;