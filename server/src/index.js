import 'dotenv/config';
import { connectDatabase } from './config/db.js';
import { createApp } from './app.js';

const PORT = Number(process.env.PORT) || 5000;

async function start() {
  await connectDatabase();
  const app = createApp();
  app.listen(PORT, () => {
    console.log(`[server] Guru Aadnya Charitable Trust API listening on http://localhost:${PORT}`);
  });
}

start();
