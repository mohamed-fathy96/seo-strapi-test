export default [
  'strapi::logger',
  'strapi::errors',
  {
    name: 'strapi::security',
    config: {
      contentSecurityPolicy: {
        useDefaults: true,
        directives: {
          'script-src': ["'self'", '*.tinymce.com', '*.tiny.cloud', 'https:'],
          'connect-src': ["'self'", '*.tinymce.com', '*.tiny.cloud', 'blob:', '*.strapi.io'],

          // ⬇️ ADDED your S3 bucket + regional wildcard
          'img-src': [
            "'self'",
            '*.tinymce.com',
            '*.tiny.cloud',
            'data:',
            'blob:',
            'dl.airtable.com',
            'strapi.io',
            's3.amazonaws.com',
            'cdn.jsdelivr.net',
            'seo-strapi-test.s3.eu-west-2.amazonaws.com',   // ← ADDED
            '*.s3.eu-west-2.amazonaws.com'                   // ← ADDED
          ],

          // ⬇️ ADDED media-src so videos/audio also preview correctly
          'media-src': [
            "'self'",
            'data:',
            'blob:',
            'seo-strapi-test.s3.eu-west-2.amazonaws.com',   // ← ADDED
            '*.s3.eu-west-2.amazonaws.com'                  // ← ADDED
          ],

          'style-src': ["'self'", "'unsafe-inline'", '*.tinymce.com', '*.tiny.cloud'],
          'font-src': ["'self'", '*.tinymce.com', '*.tiny.cloud'],
        },
        upgradeInsecureRequests: null,
      },
    },
  },
  'strapi::cors',
  'strapi::poweredBy',
  'strapi::query',
  'strapi::body',
  'strapi::session',
  'strapi::favicon',
  'strapi::public',
];
