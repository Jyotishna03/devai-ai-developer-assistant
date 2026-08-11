const User = require('../models/User');

const rateLimit = async (req, res, next) => {
  try {
    const user = await User.findById(req.userId);
    if (!user) {
      return res.status(401).json({ message: 'User not found' });
    }

    const today = new Date().toISOString().slice(0, 10); // YYYY-MM-DD

    if (user.requestDate !== today) {
      user.requestDate = today;
      user.requestCount = 0;
    }

    if (user.requestCount >= user.dailyLimit) {
      return res.status(429).json({
        message: `Daily limit of ${user.dailyLimit} AI requests reached. Try again tomorrow.`,
        limit: user.dailyLimit,
        used: user.requestCount
      });
    }

    user.requestCount += 1;
    await user.save();

    req.usage = { used: user.requestCount, limit: user.dailyLimit };
    next();
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

module.exports = rateLimit;