const axios = require('axios');

exports.analyzeReviewSentiment = async (chatLogs) => {
  try {
    const response = await axios.post(`${process.env.PYTHON_ENGINE_URL}/analyze-review`, {
      logs: chatLogs
    });
    return response.data; // Returns parsed structured analytical matrix
  } catch (error) {
    console.error("Python Bridge Handshake Interrupted:", error.message);
    return null;
  }
};
