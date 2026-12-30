import mongoose from 'mongoose';

const globalCache = globalThis.__mongooseCache ?? {
  conn: null,
  promise: null,
};

globalThis.__mongooseCache = globalCache;

/**
 * Connects to MongoDB using a cached connection so both local Express
 * and serverless Vercel invocations reuse an existing socket safely.
 */
export async function connectToDatabase() {
  const uri = process.env.MONGODB_URI?.trim();
  if (!uri) {
    return {
      connected: false,
      reason: 'MONGODB_URI environment variable is not configured.',
    };
  }

  if (mongoose.connection.readyState === 1 && globalCache.conn) {
    return { connected: true, connection: globalCache.conn };
  }

  if (!globalCache.promise) {
    globalCache.promise = mongoose
      .connect(uri, {
        bufferCommands: false,
        serverSelectionTimeoutMS: 5000,
      })
      .then((instance) => instance)
      .catch((err) => {
        globalCache.promise = null;
        throw err;
      });
  }

  try {
    globalCache.conn = await globalCache.promise;
    return { connected: true, connection: globalCache.conn };
  } catch (error) {
    return {
      connected: false,
      reason:
        error instanceof Error
          ? error.message
          : 'Unable to establish connection to MongoDB.',
    };
  }
}

export function getDatabaseState() {
  const configured = Boolean(process.env.MONGODB_URI?.trim());
  const readyState = mongoose.connection.readyState;
  const states = {
    0: 'disconnected',
    1: 'connected',
    2: 'connecting',
    3: 'disconnecting',
  };

  return {
    configured,
    state: states[readyState] ?? 'unknown',
  };
}
