import mongoose from "mongoose";

// connect the env file and mongodb url
const MONGODB_URI = process.env.MONGO_URL!;

// check out the url
if (!MONGODB_URI) {
  throw new Error("Please define MONGO_URL in your .env.local file");
}

// create a cached variable to store the connection and promise
const cached = globalThis as typeof globalThis & {
  mongooseCache?: {
    conn: typeof mongoose | null;
    promise: Promise<typeof mongoose> | null;
  };
};

// initialize the cached variable if it doesn't exist
if (!cached.mongooseCache) {
  cached.mongooseCache = {
    conn: null,
    promise: null,
  };
}

// connect to the database and return the connection
export async function connectDB() {
  const cache = cached.mongooseCache!;

// check if the connection already exists, if so return it
  if (cache.conn) {
    return cache.conn;
  }

//   check if the promise already exists, if so return it
  if (!cache.promise) {
    cache.promise = mongoose.connect(MONGODB_URI);
  }

// try to connect to the database and return the connection, if it fails reset the promise and throw the error
  try {
    cache.conn = await cache.promise;
    return cache.conn;
  } catch (error) {
    cache.promise = null;
    throw error;
  }
}