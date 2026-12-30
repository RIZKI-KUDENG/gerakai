import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const distDir = path.join(__dirname, 'dist');
const port = Number(process.env.PORT) || 8080;
const host = process.env.K_SERVICE ? '0.0.0.0' : '127.0.0.1';

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
  '.ico': 'image/x-icon',
  '.txt': 'text/plain; charset=utf-8',
};

// Kompresi hanya untuk HTML, CSS, JS, dan SVG. File .woff2 sudah terkompresi.
const COMPRESSIBLE_EXTS = new Set(['.html', '.css', '.js', '.mjs', '.svg']);
const compressedCache = new Map();

function pickEncoding(acceptEncoding) {
  if (!acceptEncoding) return null;
  if (/\bbr\b/i.test(acceptEncoding)) return 'br';
  if (/\bgzip\b/i.test(acceptEncoding)) return 'gzip';
  return null;
}

function getCompressed(filePath, encoding) {
  const key = `${filePath}:${encoding}`;
  const cached = compressedCache.get(key);
  if (cached) return cached;

  const raw = fs.readFileSync(filePath);
  const buffer =
    encoding === 'br'
      ? zlib.brotliCompressSync(raw, {
          params: { [zlib.constants.BROTLI_PARAM_QUALITY]: 5 },
        })
      : zlib.gzipSync(raw, { level: 6 });

  compressedCache.set(key, buffer);
  return buffer;
}

function resolveFile(rawUrl) {
  let urlPath;
  try {
    urlPath = decodeURIComponent((rawUrl || '/').split('?')[0]);
  } catch {
    return null;
  }
  const safePath = path.normalize(urlPath).replace(/^(\.\.(\/|\\|$))+/, '');
  const candidate = path.join(distDir, safePath);

  if (!candidate.startsWith(distDir)) return null;

  if (fs.existsSync(candidate)) {
    const stat = fs.statSync(candidate);
    if (stat.isFile()) return candidate;
    if (stat.isDirectory()) {
      const indexFile = path.join(candidate, 'index.html');
      if (fs.existsSync(indexFile)) return indexFile;
    }
  }

  const withIndex = path.join(candidate, 'index.html');
  if (fs.existsSync(withIndex) && fs.statSync(withIndex).isFile()) {
    return withIndex;
  }

  return null;
}

const server = http.createServer((req, res) => {
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    res.writeHead(405, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Method Not Allowed');
    return;
  }

  const filePath = resolveFile(req.url);
  if (!filePath) {
    res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' });
    res.end(
      '<!doctype html><html lang="id"><meta charset="utf-8"><title>404 — GerakAI</title><h1>Halaman tidak ditemukan</h1><p><a href="/">Kembali ke beranda GerakAI</a></p></html>',
    );
    return;
  }

  const ext = path.extname(filePath).toLowerCase();
  const contentType = MIME_TYPES[ext] || 'application/octet-stream';
  const isAsset = filePath.includes(`${path.sep}assets${path.sep}`);
  const headers = {
    'Content-Type': contentType,
    'Cache-Control': isAsset ? 'public, max-age=31536000, immutable' : 'public, max-age=300',
  };

  if (COMPRESSIBLE_EXTS.has(ext)) {
    headers.Vary = 'Accept-Encoding';
    const encoding = pickEncoding(req.headers['accept-encoding']);
    if (encoding) {
      const body = getCompressed(filePath, encoding);
      headers['Content-Encoding'] = encoding;
      headers['Content-Length'] = body.length;
      res.writeHead(200, headers);
      if (req.method === 'HEAD') {
        res.end();
        return;
      }
      res.end(body);
      return;
    }
  }

  const stat = fs.statSync(filePath);
  headers['Content-Length'] = stat.size;
  res.writeHead(200, headers);
  if (req.method === 'HEAD') {
    res.end();
    return;
  }

  fs.createReadStream(filePath).pipe(res);
});

server.listen(port, host, () => {
  console.log(`GerakAI listening on http://localhost:${port}`);
});
