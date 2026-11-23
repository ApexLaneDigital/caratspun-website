const crypto = require('node:crypto');
const { onCall, HttpsError } = require('firebase-functions/v2/https');
const { defineSecret } = require('firebase-functions/params');

const cloudinaryApiSecret = defineSecret('CLOUDINARY_API_SECRET');
const CLOUDINARY_CLOUD_NAME = 'hvgjqgpj';
const CLOUDINARY_API_KEY = '777845641632519';
const ADMIN_ROLES = new Set(['admin', 'super_admin', 'store_manager', 'content_editor', 'staff']);

exports.createCloudinaryUploadSignature = onCall(
  {
    region: 'asia-south1',
    secrets: [cloudinaryApiSecret],
    maxInstances: 3,
  },
  (request) => {
    if (!request.auth) {
      throw new HttpsError('unauthenticated', 'Sign in to upload product images.');
    }

    const role = request.auth.token.role;
    const email = String(request.auth.token.email || '').toLowerCase();
    const isAuthorizedAdmin = ADMIN_ROLES.has(role) || email === 'admin@caratspun.com';
    if (!isAuthorizedAdmin) {
      throw new HttpsError('permission-denied', 'Administrator access is required to upload images.');
    }

    const timestamp = Math.floor(Date.now() / 1000);
    const folder = 'caratspun/products';
    const signaturePayload = `folder=${folder}&timestamp=${timestamp}${cloudinaryApiSecret.value()}`;
    const signature = crypto.createHash('sha1').update(signaturePayload).digest('hex');

    return {
      cloudName: CLOUDINARY_CLOUD_NAME,
      apiKey: CLOUDINARY_API_KEY,
      timestamp,
      folder,
      signature,
    };
  },
);
