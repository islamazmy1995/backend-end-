const pdfParse = require('pdf-parse');
const CV = require('../models/cv.model');
const aiService = require('../services/ai.service');
const { sendSuccess, sendError } = require('../utils/response.util');

const uploadCV = async (req, res) => {
  try {
    if (!req.file) {
      return sendError(res, 'Please upload a PDF file', 400);
    }

    const dataBuffer = req.file.buffer;
    const data = await pdfParse(dataBuffer);
    const extractedText = data.text;

    const cv = await CV.create({
      userId: req.user._id,
      originalFilename: req.file.originalname,
      extractedText
    });

    sendSuccess(res, {
      cvId: cv._id,
      originalFilename: cv.originalFilename,
      extractedTextPreview: extractedText.substring(0, 200) + '...'
    }, 201);
  } catch (error) {
    sendError(res, error.message, 500);
  }
};

const analyzeCV = async (req, res) => {
  try {
    const { cvText, cvId } = req.body;
    let textToAnalyze = cvText;

    if (cvId) {
      const cv = await CV.findById(cvId);
      if (!cv) return sendError(res, 'CV not found', 404);
      textToAnalyze = cv.extractedText;
    }

    if (!textToAnalyze) {
      return sendError(res, 'Please provide cvText or cvId', 400);
    }

    const analysisResult = await aiService.analyzeCV(textToAnalyze);

    sendSuccess(res, analysisResult);
  } catch (error) {
    sendError(res, error.message, 500);
  }
};

module.exports = { uploadCV, analyzeCV };
