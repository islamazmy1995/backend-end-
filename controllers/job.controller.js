const aiService = require('../services/ai.service');
const { sendSuccess, sendError } = require('../utils/response.util');

const matchJob = async (req, res) => {
  try {
    const { cvText, jobDescription } = req.body;

    if (!cvText || !jobDescription) {
      return sendError(res, 'Please provide both cvText and jobDescription', 400);
    }

    const matchResult = await aiService.matchJob(cvText, jobDescription);

    sendSuccess(res, matchResult);
  } catch (error) {
    sendError(res, error.message, 500);
  }
};

module.exports = { matchJob };
