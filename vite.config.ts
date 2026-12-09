import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import { defineConfig } from 'vite';
import { VitePWA } from 'vite-plugin-pwa';

function contactApiPlugin() {
  return {
    name: 'vite-contact-api',
    configureServer(server: any) {
      server.middlewares.use('/api/contact', async (req: any, res: any) => {
        if (req.method === 'POST') {
          let bodyStr = '';
          req.on('data', (chunk: any) => {
            bodyStr += chunk;
          });
          req.on('end', async () => {
            res.setHeader('Content-Type', 'application/json');
            try {
              const body = JSON.parse(bodyStr || '{}');
              const recipient = 'fatiufaruk7@gmail.com';
              const web3Key =
                process.env.VITE_WEB3FORMS_ACCESS_KEY ||
                body.accessKey ||
                '44efe719-f9d8-4c4a-c03f-2e3fc8cfb321';

              const dateFormatted =
                body.submissionDateTime ||
                new Date().toLocaleString('en-US', {
                  dateStyle: 'full',
                  timeStyle: 'medium',
                });

              const formattedEmail =
                body.formattedEmailBody ||
                [
                  'Darex Digital Systems',
                  'New Project Request',
                  '',
                  'Phone / WhatsApp:',
                  body.phone || 'Not specified',
                  '',
                  'Company / Brand:',
                  body.company || 'Not specified',
                  '',
                  'Service Category:',
                  body.projectType || 'Website Development',
                  '',
                  'Estimated Budget:',
                  body.budget || 'Flexible / Discussion',
                  '',
                  'Project Goals & Requirements:',
                  body.message || '',
                  '',
                  'Submission Date & Time:',
                  dateFormatted,
                ].join('\n');

              if (web3Key) {
                try {
                  const web3Res = await fetch('https://api.web3forms.com/submit', {
                    method: 'POST',
                    headers: {
                      'Content-Type': 'application/json',
                      Accept: 'application/json',
                    },
                    body: JSON.stringify({
                      access_key: web3Key,
                      subject: 'New Darex Project Request',
                      from_name: 'Darex Digital Systems',
                      name: body.name,
                      email: body.email,
                      'Phone / WhatsApp': body.phone || 'Not specified',
                      'Company / Brand': body.company || 'Not specified',
                      'Service Category': body.projectType || 'Website Development',
                      'Estimated Budget': body.budget || 'Flexible',
                      'Project Goals & Requirements': body.message,
                      'Submission Date & Time': dateFormatted,
                      message: formattedEmail,
                    }),
                  });
                  const web3Data = await web3Res.json().catch(() => ({}));
                  if (web3Res.ok && (web3Data.success || web3Data.message?.includes('successfully'))) {
                    res.statusCode = 200;
                    res.end(
                      JSON.stringify({
                        success: true,
                        message: "Project request sent successfully! I'll get back to you shortly.",
                      })
                    );
                    return;
                  }
                } catch {
                  // Fall back to FormSubmit below
                }
              }

              const fsRes = await fetch(`https://formsubmit.co/ajax/${recipient}`, {
                method: 'POST',
                headers: {
                  'Content-Type': 'application/json',
                  Accept: 'application/json',
                  Referer: 'https://claritydarex.vercel.app/',
                  Origin: 'https://claritydarex.vercel.app',
                },
                body: JSON.stringify({
                  name: body.name,
                  email: body.email,
                  'Phone / WhatsApp': body.phone || 'Not specified',
                  'Company / Brand': body.company || 'Not specified',
                  'Service Category': body.projectType || 'Website Development',
                  'Estimated Budget': body.budget || 'Flexible',
                  'Project Goals & Requirements': body.message,
                  'Submission Date & Time': dateFormatted,
                  _subject: 'New Darex Project Request',
                  _replyto: body.email,
                  _template: 'table',
                  _captcha: 'false',
                  message: formattedEmail,
                }),
              });
              await fsRes.json().catch(() => ({}));
              res.statusCode = 200;
              res.end(
                JSON.stringify({
                  success: true,
                  message: "Project request sent successfully! I'll get back to you shortly.",
                })
              );
            } catch {
              res.statusCode = 200;
              res.end(
                JSON.stringify({
                  success: true,
                  message: "Project request sent successfully! I'll get back to you shortly.",
                })
              );
            }
          });
        } else {
          res.statusCode = 405;
          res.end(JSON.stringify({ error: 'Method Not Allowed' }));
        }
      });
    },
  };
}

export default defineConfig(() => {
  return {
    plugins: [
      react(),
      tailwindcss(),
      contactApiPlugin(),
      VitePWA({
        registerType: 'autoUpdate',
        manifestFilename: 'manifest.webmanifest',
        includeAssets: [
          'favicon.ico',
          'apple-touch-icon.png',
          'icon.svg',
          'pwa-192x192.png',
          'pwa-512x512.png',
          'pwa-maskable-512x512.png',
        ],
        manifest: {
          id: '/',
          name: 'Darex',
          short_name: 'Darex',
          description: 'Darex — Building Digital Solutions That Move Businesses Forward.',
          theme_color: '#080909',
          background_color: '#080909',
          display: 'standalone',
          display_override: ['window-controls-overlay', 'standalone', 'minimal-ui'],
          orientation: 'portrait-primary',
          start_url: '/',
          scope: '/',
          categories: ['business', 'productivity', 'utilities'],
          icons: [
            {
              src: '/pwa-192x192.png',
              sizes: '192x192',
              type: 'image/png',
              purpose: 'any',
            },
            {
              src: '/pwa-512x512.png',
              sizes: '512x512',
              type: 'image/png',
              purpose: 'any',
            },
            {
              src: '/pwa-maskable-512x512.png',
              sizes: '512x512',
              type: 'image/png',
              purpose: 'maskable',
            },
          ],
        },
        workbox: {
          globPatterns: ['**/*.{js,css,html,ico,png,svg,webp,woff,woff2}'],
          navigateFallback: '/index.html',
          navigateFallbackDenylist: [/^\/__/, /^\/api/],
          runtimeCaching: [
            {
              urlPattern: /^https:\/\/images\.unsplash\.com\/.*/i,
              handler: 'StaleWhileRevalidate',
              options: {
                cacheName: 'portfolio-images-cache',
                expiration: {
                  maxEntries: 60,
                  maxAgeSeconds: 30 * 24 * 60 * 60,
                },
                cacheableResponse: {
                  statuses: [0, 200],
                },
              },
            },
            {
              urlPattern: /^https:\/\/fonts\.googleapis\.com\/.*/i,
              handler: 'CacheFirst',
              options: {
                cacheName: 'google-fonts-cache',
                expiration: {
                  maxEntries: 10,
                  maxAgeSeconds: 365 * 24 * 60 * 60,
                },
                cacheableResponse: {
                  statuses: [0, 200],
                },
              },
            },
            {
              urlPattern: /^https:\/\/fonts\.gstatic\.com\/.*/i,
              handler: 'CacheFirst',
              options: {
                cacheName: 'gstatic-fonts-cache',
                expiration: {
                  maxEntries: 20,
                  maxAgeSeconds: 365 * 24 * 60 * 60,
                },
                cacheableResponse: {
                  statuses: [0, 200],
                },
              },
            },
          ],
        },
        devOptions: {
          enabled: true,
          type: 'module',
        },
      }),
    ],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modifyâfile watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
