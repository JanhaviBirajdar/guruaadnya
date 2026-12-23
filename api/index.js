import { connectDatabase } from '../server/src/config/db.js';
import { createApp } from '../server/src/app.js';

const app = createApp();

export default async function handler(req, res) {
  await connectDatabase();
  return app(req, res);
}
