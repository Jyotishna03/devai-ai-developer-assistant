const express = require('express');
const protect = require('../middleware/auth');
const Conversation = require('../models/Conversation');
const Analysis = require('../models/Analysis');

const router = express.Router();

router.get('/stats', protect, async (req, res) => {
  try {
    const userId = req.userId;

    const [chatCount, reviewCount, testgenCount, docsgenCount, debugCount] = await Promise.all([
      Conversation.countDocuments({ userId }),
      Analysis.countDocuments({ userId, type: 'review' }),
      Analysis.countDocuments({ userId, type: 'testgen' }),
      Analysis.countDocuments({ userId, type: 'docsgen' }),
      Analysis.countDocuments({ userId, type: 'debug' })
    ]);

    const recentAnalyses = await Analysis.find({ userId })
      .sort('-createdAt')
      .limit(5)
      .select('type input errorMessage createdAt');

    const recentChats = await Conversation.find({ userId })
      .sort('-updatedAt')
      .limit(5)
      .select('title updatedAt');

    res.json({
      stats: {
        queries: chatCount,
        reviews: reviewCount,
        tests: testgenCount,
        docs: docsgenCount,
        debugs: debugCount
      },
      recentAnalyses,
      recentChats
    });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

module.exports = router;