const { v2: cloudinary } = require('cloudinary');

const cloudName = process.env.CLOUDINARY_CLOUD_NAME;
const apiKey = process.env.CLOUDINARY_API_KEY;
const apiSecret = process.env.CLOUDINARY_API_SECRET;

const cloudinaryConfigured = Boolean(cloudName && apiKey && apiSecret);

if (cloudinaryConfigured) {
  cloudinary.config({
    cloud_name: cloudName,
    api_key: apiKey,
    api_secret: apiSecret,
    secure: true,
  });
} else {
  console.warn('[Cloudinary] Missing one or more Cloudinary environment values.');
}

function getCloudinaryPublicConfig() {
  return {
    configured: cloudinaryConfigured,
    cloudName: cloudName || null,
  };
}

function createSignedUploadPayload({ folder, publicId, timestamp, tags, context }) {
  if (!cloudinaryConfigured) {
    throw new Error('Cloudinary is not configured.');
  }

  const signedAt = timestamp || Math.floor(Date.now() / 1000);
  const payload = {
    timestamp: signedAt,
  };

  if (folder) payload.folder = folder;
  if (publicId) payload.public_id = publicId;
  if (tags) payload.tags = tags;
  if (context) payload.context = context;

  const signature = cloudinary.utils.api_sign_request(payload, apiSecret);

  return {
    cloudName,
    apiKey,
    ...payload,
    signature,
  };
}

async function testCloudinaryConnection() {
  if (!cloudinaryConfigured) {
    return {
      ok: false,
      mode: 'missing-env',
      message: 'Cloudinary env values are missing.',
    };
  }

  try {
    const result = await cloudinary.api.ping();
    return {
      ok: Boolean(result && result.status === 'ok'),
      mode: 'connected',
      message: result?.status || 'ok',
    };
  } catch (error) {
    return {
      ok: false,
      mode: 'error',
      message: error.message,
    };
  }
}

module.exports = {
  cloudinary,
  getCloudinaryPublicConfig,
  createSignedUploadPayload,
  testCloudinaryConnection,
};
