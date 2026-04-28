import mongoose from 'mongoose';

const MONGODB_URI = process.env.MONGODB_URI || '';

if (!MONGODB_URI) {
  console.warn('MONGODB_URI not set. Set environment variable to connect to MongoDB.');
}

let cached: {conn: typeof mongoose | null} = { conn: null };

export async function connectMongoose() {
  if (cached.conn) return cached.conn;
  const conn = await mongoose.connect(MONGODB_URI, {
    // options are typed in mongoose 7
  } as any);
  cached.conn = conn;
  return conn;
}

export default mongoose;
