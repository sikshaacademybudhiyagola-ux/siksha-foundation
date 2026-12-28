const http = require('http');
const fs = require('fs');
const path = require('path');
const zlib = require('zlib');

const PORT = Number(process.env.PORT) || 8080;
const HOST = process.env.K_SERVICE ? '0.0.0.0' : '127.0.0.1';
const ROOT = __dirname;

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.webmanifest': 'application/manifest+json; charset=utf-8',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
  '.pdf': 'application/pdf'
};

const COMPRESSIBLE = new Set(['.html', '.css', '.js', '.json', '.webmanifest', '.svg']);

const ALLOWED_STATIC = new Set([
  '/index.html',
  '/styles.css',
  '/app.js',
  '/manifest.webmanifest',
  '/sw.js'
]);

const server = http.createServer((req, res) => {
  const urlPath = decodeURIComponent((req.url || '/').split('?')[0]);

  if (urlPath === '/healthz') {
    res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
    res.end(JSON.stringify({ status: 'ok', service: 'siksha-foundation' }));
    return;
  }

  if (urlPath === '/student-app') {
    res.writeHead(301, { Location: '/student-app/' });
    res.end();
    return;
  }

  let targetRel = urlPath === '/'
    ? '/index.html'
    : urlPath === '/student-app/'
    ? '/student-app/index.html'
    : urlPath;

  const isAsset = targetRel.startsWith('/assets/') && !targetRel.includes('..');
  const isStudentApp = targetRel.startsWith('/student-app/') && !targetRel.includes('..');
  if (!ALLOWED_STATIC.has(targetRel) && !isAsset && !isStudentApp) {
    if (!path.extname(targetRel)) {
      targetRel = '/index.html';
    } else {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('Not found');
      return;
    }
  }

  const filePath = path.resolve(ROOT, '.' + targetRel);
  if (!filePath.startsWith(ROOT + path.sep) && filePath !== path.join(ROOT, 'index.html')) {
    res.writeHead(403, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Forbidden');
    return;
  }

  fs.stat(filePath, (err, stats) => {
    if (err || !stats.isFile()) {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('Not found');
      return;
    }
    const ext = path.extname(filePath).toLowerCase();
    const contentType = MIME_TYPES[ext] || 'application/octet-stream';
    const isSw = targetRel === '/sw.js';
    const cacheControl = isAsset
      ? 'public, max-age=604800, immutable'
      : isSw
      ? 'no-cache'
      : 'no-cache';

    const acceptEnc = String(req.headers['accept-encoding'] || '');
    const useGzip = req.method !== 'HEAD' && COMPRESSIBLE.has(ext) && /\bgzip\b/.test(acceptEnc);

    const headers = {
      'Content-Type': contentType,
      'Cache-Control': cacheControl,
      'X-Content-Type-Options': 'nosniff',
      'Referrer-Policy': 'strict-origin-when-cross-origin',
      'Permissions-Policy': 'camera=(), microphone=(), geolocation=()'
    };

    if (useGzip) {
      headers['Content-Encoding'] = 'gzip';
      headers['Vary'] = 'Accept-Encoding';
      res.writeHead(200, headers);
      fs.createReadStream(filePath).pipe(zlib.createGzip({ level: 6 })).pipe(res);
      return;
    }

    headers['Content-Length'] = stats.size;
    res.writeHead(200, headers);
    if (req.method === 'HEAD') {
      res.end();
      return;
    }
    fs.createReadStream(filePath).pipe(res);
  });
});

server.listen(PORT, HOST, () => {
  console.log(`Siksha Foundation site listening at http://localhost:${PORT}`);
});
