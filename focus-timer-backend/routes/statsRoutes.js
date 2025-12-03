const express = require('express');
const router = express.Router();
const {
  getDailyStats,
  getWeeklyStats,
  getAppUsageStats
} = require('../controllers/statsController');

router.get('/stats/daily', getDailyStats);
router.get('/stats/weekly', getWeeklyStats);
router.get('/stats/apps', getAppUsageStats);

module.exports = router;
