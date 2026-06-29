import { writeFileSync, mkdirSync } from 'fs';
import { dirname } from 'path';

const apiUrl = process.env.API_BASE_URL || 'https://localhost:5111';
const target = 'public/env.js';

mkdirSync(dirname(target), { recursive: true });

writeFileSync(target, `window.__env = { apiUrl: "${apiUrl}" };\n`);
console.log(`[generate-env] API base URL: ${apiUrl}`);
