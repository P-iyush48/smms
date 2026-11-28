// healthRoutes.js
// Maps URLs to controller functions.
// Keeping routes thin makes the project easier to read and maintain.

const express = require('express');
const { getHealth } = require('../controllers/healthControllers');

const router = express.Router();

// Final URL: GET /api/health
router.get('/', getHealth);

module.exports = router;