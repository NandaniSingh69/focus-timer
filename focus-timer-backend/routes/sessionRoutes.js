const express = require('express');
const router = express.Router();
const {
  getAllSessions,
  createSession,
  getSessionById
} = require('../controllers/sessionController');

router.get('/sessions', getAllSessions);
router.post('/sessions', createSession);
router.get('/sessions/:id', getSessionById);

module.exports = router;
