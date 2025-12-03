const AppUsage = require('../models/AppUsage');

// Get all apps with their categories
const getAllApps = async (req, res) => {
  try {
    const apps = await AppUsage.find()
      .populate('sessionId')
      .sort({ timeSpent: -1 });
    res.json(apps);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Create app usage entry
const createAppUsage = async (req, res) => {
  try {
    const appUsage = new AppUsage(req.body);
    const savedApp = await appUsage.save();
    res.status(201).json(savedApp);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Update app category
const updateAppCategory = async (req, res) => {
  try {
    const { appName, category } = req.body;
    const result = await AppUsage.updateMany(
      { appName: appName },
      { category: category }
    );
    res.json({ message: 'App category updated', modifiedCount: result.modifiedCount });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Get apps by category
const getAppsByCategory = async (req, res) => {
  try {
    const { category } = req.params;
    const apps = await AppUsage.find({ category })
      .populate('sessionId')
      .sort({ timeSpent: -1 });
    res.json(apps);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get total time by category
const getTimeBycategory = async (req, res) => {
  try {
    const stats = await AppUsage.aggregate([
      {
        $group: {
          _id: '$category',
          totalTime: { $sum: '$timeSpent' },
          appCount: { $sum: 1 }
        }
      }
    ]);
    res.json(stats);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getAllApps,
  createAppUsage,
  updateAppCategory,
  getAppsByCategory,
  getTimeBycategory
};
