import express from 'express';
import fs from 'fs';
import path from 'path';
import { app } from './app.js';

const PORT = Number(process.env.PORT || 4100);

// Serve production build if available
const distDir = path.resolve(process.cwd(), 'dist');
if (fs.existsSync(distDir)) {
  app.use(
    '/assets',
    express.static(path.join(distDir, 'assets'), {
      maxAge: '1y',
      immutable: true,
    })
  );
  app.use(
    '/fonts',
    express.static(path.join(distDir, 'fonts'), {
      maxAge: '1y',
      immutable: true,
    })
  );
  app.use(express.static(distDir));
  app.get('*', (req, res, next) => {
    if (req.path === '/api' || req.path.startsWith('/api/')) {
      next();
      return;
    }
    res.sendFile(path.join(distDir, 'index.html'));
  });
}

const server = app.listen(PORT, '127.0.0.1', () => {
  console.log(`ElvorynAi API server listening on http://127.0.0.1:${PORT}`);
});

server.on('error', (err: NodeJS.ErrnoException) => {
  if (err.code === 'EADDRINUSE') {
    console.error(
      `Port ${PORT} is already in use on 127.0.0.1. Stop the existing process or set PORT to another value.`
    );
    process.exit(1);
  }
  throw err;
});
