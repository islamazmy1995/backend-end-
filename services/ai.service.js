const axios = require('axios');

const analyzeCV = async (cvText) => {
  try {
    const response = await axios.post(`${process.env.AI_SERVICE_URL}/analyze`, { text: cvText });
    const data = response.data;
    
    // Map Python snake_case to JS camelCase
    return {
      score: data.score,
      summary: data.summary,
      suggestions: data.suggestions,
      missingKeywords: data.missing_keywords, // Mapping missing_keywords to missingKeywords
      signals: data.signals
    };
  } catch (error) {
    console.error('AI Service Error (Analyze):', error.message);
    throw new Error('Failed to analyze CV via AI service');
  }
};

const matchJob = async (cvText, jobDescription) => {
  try {
    const response = await axios.post(`${process.env.AI_SERVICE_URL}/match`, { 
      cv_text: cvText, 
      job_description: jobDescription 
    });
    const data = response.data;

    return {
      matchScore: data.match_score,
      summary: data.summary,
      overlapTerms: data.overlap_terms,
      missingInCV: data.jd_heavy_terms_missing_in_cv
    };
  } catch (error) {
    console.error('AI Service Error (Match):', error.message);
    throw new Error('Failed to match Job via AI service');
  }
};

module.exports = {
  analyzeCV,
  matchJob
};
