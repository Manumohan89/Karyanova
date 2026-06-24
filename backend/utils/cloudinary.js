/**
 * Centralised Cloudinary singleton.
 * Configure once at module load; import this everywhere instead of
 * calling cloudinarySDK.config() per-request.
 */
const cloudinarySDK = require('cloudinary').v2;

const {
  CLOUDINARY_CLOUD_NAME: cloud_name,
  CLOUDINARY_API_KEY:    api_key,
  CLOUDINARY_API_SECRET: api_secret,
} = process.env;

const configured = !!(cloud_name && api_key && api_secret);

if (configured) {
  cloudinarySDK.config({ cloud_name, api_key, api_secret });
  console.log('☁️  Cloudinary configured');
} else {
  console.warn('⚠️  Cloudinary env vars missing — file uploads will be unavailable');
}

/**
 * Upload a buffer to Cloudinary.
 * Returns the secure_url string, or throws with a clear message if not configured.
 */
function uploadBuffer(buffer, options = {}) {
  if (!configured) {
    return Promise.reject(new Error('Upload service not configured (missing Cloudinary credentials)'));
  }
  return new Promise((resolve, reject) => {
    const stream = cloudinarySDK.uploader.upload_stream(options, (err, result) => {
      if (err) return reject(err);
      resolve(result.secure_url);
    });
    stream.end(buffer);
  });
}

module.exports = { cloudinarySDK, configured, uploadBuffer };
