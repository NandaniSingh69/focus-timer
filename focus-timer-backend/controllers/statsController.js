const Session = require('../models/session');
const AppUsage = require('../models/AppUsage');

// Get daily stats
const getDailyStats = async (req, res) => {
  try {
    const { date } = req.query;
    const targetDate = date ? new Date(date) : new Date();
    
    // Set time range for the day
    const startOfDay = new Date(targetDate.setHours(0, 0, 0, 0));
    const endOfDay = new Date(targetDate.setHours(23, 59, 59, 999));

    // Get all sessions for the day
    const sessions = await Session.find({
      createdAt: {
        $gte: startOfDay,
        $lte: endOfDay
      }
    });

    // Calculate totals
    const totalFocusTime = sessions.reduce((sum, s) => sum + s.totalFocusTime, 0);
    const totalProductiveTime = sessions.reduce((sum, s) => sum + s.productiveTime, 0);
    const totalDistractingTime = sessions.reduce((sum, s) => sum + s.distractingTime, 0);
    const totalOthersTime = totalFocusTime - totalProductiveTime - totalDistractingTime;

    res.json({
      date: targetDate,
      totalSessions: sessions.length,
      totalFocusTime,
      productiveTime: totalProductiveTime,
      distractingTime: totalDistractingTime,
      othersTime: totalOthersTime,
      sessions
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get weekly stats
const getWeeklyStats = async (req, res) => {
  try {
    const today = new Date();
    const weekAgo = new Date(today.getTime() - 7 * 24 * 60 * 60 * 1000);

    const sessions = await Session.find({
      createdAt: {
        $gte: weekAgo,
        $lte: today
      }
    });

    // Group by day
    const dailyStats = {};
    sessions.forEach(session => {
      const day = new Date(session.createdAt).toLocaleDateString();
      if (!dailyStats[day]) {
        dailyStats[day] = {
          totalFocusTime: 0,
          productiveTime: 0,
          distractingTime: 0,
          othersTime: 0,
          sessionCount: 0
        };
      }
      dailyStats[day].totalFocusTime += session.totalFocusTime;
      dailyStats[day].productiveTime += session.productiveTime;
      dailyStats[day].distractingTime += session.distractingTime;
      dailyStats[day].sessionCount += 1;
    });

    // Calculate others time
    Object.keys(dailyStats).forEach(day => {
      dailyStats[day].othersTime = 
        dailyStats[day].totalFocusTime - 
        dailyStats[day].productiveTime - 
        dailyStats[day].distractingTime;
    });

    res.json({
      weekStart: weekAgo,
      weekEnd: today,
      dailyStats,
      sessions
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get app usage stats for a day
const getAppUsageStats = async (req, res) => {
  try {
    const { date } = req.query;
    const targetDate = date ? new Date(date) : new Date();
    
    const startOfDay = new Date(targetDate.setHours(0, 0, 0, 0));
    const endOfDay = new Date(targetDate.setHours(23, 59, 59, 999));

    const apps = await AppUsage.find({
      date: {
        $gte: startOfDay,
        $lte: endOfDay
      }
    }).sort({ timeSpent: -1 });

    // Group by app name and sum time
    const appStats = {};
    apps.forEach(app => {
      if (!appStats[app.appName]) {
        appStats[app.appName] = {
          name: app.appName,
          category: app.category,
          totalTime: 0
        };
      }
      appStats[app.appName].totalTime += app.timeSpent;
    });

    const appList = Object.values(appStats);

    res.json({
      date: targetDate,
      apps: appList
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getDailyStats,
  getWeeklyStats,
  getAppUsageStats
};
