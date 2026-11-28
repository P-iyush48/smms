// healthController.js
// Logic for the health-check endpoint.
// Lets us confirm that the server is running.

const { sendSuccess } = require('../utils/apiResponse');

const getHealth = (req, res) => {
  sendSuccess(
    res,
    {
      status: 'ok',
      uptimeSeconds: Math.round(process.uptime()),
    },
    'SMMS backend is running'
  );
};

module.exports = { getHealth };