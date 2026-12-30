import 'dotenv/config';
import { createApp } from './app.js';
import { connectToDatabase } from './config/db.js';

const PORT = Number(process.env.PORT) || 5000;
const app = createApp();

async function startServer() {
  const db = await connectToDatabase();
  if (db.connected) {
    console.log('[server] Connected to MongoDB.');
  } else {
    console.log(`[server] MongoDB not connected: ${db.reason}`);
  }

  app.listen(PORT, () => {
    console.log(`[server] Express API listening on http://localhost:${PORT}`);
  });
}

startServer();
