import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import { defineConfig, type Plugin } from 'vite';

function apiDevMiddleware(): Plugin {
  return {
    name: 'api-dev-middleware',
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        if (req.url && (req.url === '/api/contact' || req.url.startsWith('/api/contact?'))) {
          const chunks: Buffer[] = [];
          req.on('data', (chunk) => chunks.push(Buffer.from(chunk)));
          req.on('end', async () => {
            const rawBody = Buffer.concat(chunks).toString('utf-8');
            let parsedBody: unknown = {};
            if (rawBody.trim()) {
              try {
                parsedBody = JSON.parse(rawBody);
              } catch {
                parsedBody = rawBody;
              }
            }

            try {
              const { default: handler } = await import('./api/contact.js');
              const vercelReq: any = Object.assign(req, {
                body: parsedBody,
                query: {},
                cookies: {},
              });

              let statusCode = 200;
              const vercelRes: any = Object.assign(res, {
                status(code: number) {
                  statusCode = code;
                  res.statusCode = code;
                  return vercelRes;
                },
                setHeader(name: string, value: string) {
                  res.setHeader(name, value);
                  return vercelRes;
                },
                json(data: any) {
                  if (!res.headersSent) {
                    res.statusCode = statusCode;
                    res.setHeader('Content-Type', 'application/json');
                    res.end(JSON.stringify(data));
                  }
                  return vercelRes;
                },
                send(data: any) {
                  if (!res.headersSent) {
                    res.statusCode = statusCode;
                    res.end(data);
                  }
                  return vercelRes;
                },
              });

              await handler(vercelReq, vercelRes);
            } catch (err) {
              console.error('[Vite Dev API] Error processing /api/contact:', err);
              if (!res.headersSent) {
                res.statusCode = 500;
                res.setHeader('Content-Type', 'application/json');
                res.end(JSON.stringify({ success: false, error: 'Internal server error in dev API middleware' }));
              }
            }
          });
        } else {
          next();
        }
      });
    },
  };
}

export default defineConfig(() => {
  return {
    plugins: [react(), tailwindcss(), apiDevMiddleware()],
    resolve: {
      alias: {
        '@': path.resolve(import.meta.dirname || '.', '.'),
      },
    },
    server: {
      hmr: process.env.DISABLE_HMR !== 'true',
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
