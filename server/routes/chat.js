const express = require('express');
const protect = require('../middleware/auth');
const rateLimit = require('../middleware/rateLimit');
const Conversation = require('../models/Conversation');
const { getAIResponse } = require('../services/aiService');

const router = express.Router();

router.post('/', protect, rateLimit, async (req, res) => {
  try {
    const { message, conversationId } = req.body;

    if (!message) {
      return res.status(400).json({ message: 'Message is required' });
    }

    let conversation;

    if (conversationId) {
      conversation = await Conversation.findOne({ _id: conversationId, userId: req.userId });
      if (!conversation) {
        return res.status(404).json({ message: 'Conversation not found' });
      }
    } else {
      conversation = await Conversation.create({
        userId: req.userId,
        title: message.slice(0, 40),
        messages: []
      });
    }

    conversation.messages.push({ role: 'user', content: message });

    const aiReply = await getAIResponse(message);

    conversation.messages.push({ role: 'assistant', content: aiReply });

    await conversation.save();

    res.json({
      conversationId: conversation._id,
      reply: aiReply,
      usage: req.usage
    });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

router.get('/', protect, async (req, res) => {
  const conversations = await Conversation.find({ userId: req.userId })
    .select('title createdAt updatedAt')
    .sort('-updatedAt');
  res.json({ conversations });
});

router.get('/:id', protect, async (req, res) => {
  const conversation = await Conversation.findOne({ _id: req.params.id, userId: req.userId });
  if (!conversation) {
    return res.status(404).json({ message: 'Conversation not found' });
  }
  res.json({ conversation });
});

module.exports = router;