const express = require('express');
const {
  getCloudinaryPublicConfig,
  createSignedUploadPayload,
} = require('../config/cloudinary');

const router = express.Router();

router.get('/config', (req, res) => {
  return res.status(200).json({
    success: true,
    data: getCloudinaryPublicConfig(),
  });
});

router.post('/upload/sign', (req, res) => {
  try {
    const { folder, publicId, timestamp, tags, context } = req.body || {};
    const payload = createSignedUploadPayload({
      folder,
      publicId,
      timestamp,
      tags,
      context,
    });

    return res.status(200).json({
      success: true,
      data: payload,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: error.message,
    });
  }
});

module.exports = router;
