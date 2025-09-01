import express from 'express';
import cors from 'cors';
import multer from 'multer';
import { readFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const app = express();
const upload = multer();

app.use(cors());
app.use(express.json());

const mockApiPath = join(__dirname, 'mock-api.json');
const mockApiData = JSON.parse(readFileSync(mockApiPath, 'utf-8'));

console.log('Loading mock API data:', Object.keys(mockApiData));

Object.entries(mockApiData).forEach(([path, data]) => {
  app.post(path, (req, res) => {
    res.json(data);
  });

  app.get(path, (req, res) => {
    res.json(data);
  });
});

app.get('/health', (req, res) => {
  res.json({ status: 'ok', message: 'Mock API server is running' });
});

app.use('*', (req, res) => {
  console.log(`Mock API: 404 - ${req.method} ${req.originalUrl}`);
  res.status(404).json({
    error: 'Not found',
    message: `No mock data found for ${req.method} ${req.originalUrl}`,
  });
});

const PORT = 3001;

app.listen(PORT, () => {
  console.log(`🚀 Mock API server running on port ${PORT}`);
  console.log('Available mock endpoints:');
  Object.keys(mockApiData).forEach(path => {
    const normalizedPath = path.startsWith('/') ? path : `/${path}`;
    console.log(`  - ${normalizedPath}`);
  });
});
