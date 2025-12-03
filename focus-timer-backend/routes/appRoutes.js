const express = require('express');
const router = express.Router();
const {
  getAllApps,
  createAppUsage,
  updateAppCategory,
  getAppsByCategory,
  getTimeBycategory
} = require('../controllers/appController');

router.get('/apps', getAllApps);
router.post('/apps', createAppUsage);
router.put('/apps/category', updateAppCategory);
router.get('/apps/category/:category', getAppsByCategory);
router.get('/apps/stats', getTimeBycategory);

module.exports = router;
