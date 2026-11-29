import http from 'node:http';
import declaration from './extension.json' with { type: 'json' };
import { createCanvas, joinSession } from '@github/copilot-sdk/extension';
import { createArchitecturePage } from './page.mjs';

const servers = new Map();

const createServer = async () => {
  const page = createArchitecturePage();
  const server = http.createServer((request, response) => {
    if (request.method !== 'GET' || (request.url !== '/' && request.url !== '/index.html')) {
      response.writeHead(404, { 'content-type': 'text/plain; charset=utf-8' });
      response.end('Not found');
      return;
    }

    response.writeHead(200, {
      'content-type': 'text/html; charset=utf-8',
      'cache-control': 'no-store',
    });
    response.end(page);
  });

  await new Promise((resolve, reject) => {
    server.once('error', reject);
    server.listen(0, '127.0.0.1', resolve);
  });

  const address = server.address();
  return { server, url: `http://127.0.0.1:${address.port}/` };
};

const session = await joinSession({
  canvases: declaration.canvases.map((canvas) =>
    createCanvas({
      ...canvas,
      open: async ({ instanceId }) => {
        const existing = servers.get(instanceId);
        if (existing?.server.listening) {
          return { url: existing.url, title: 'Chapter10 Architektur' };
        }

        const liveServer = await createServer();
        servers.set(instanceId, liveServer);
        return { url: liveServer.url, title: 'Chapter10 Architektur' };
      },
      onClose: async ({ instanceId }) => {
        const liveServer = servers.get(instanceId);
        if (!liveServer) return;
        servers.delete(instanceId);
        await new Promise((resolve) => liveServer.server.close(resolve));
      },
    }),
  ),
});
