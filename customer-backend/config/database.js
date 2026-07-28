const { createClient } = require('@supabase/supabase-js');
const { MongoClient } = require('mongodb');
require('dotenv').config();

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_ANON_KEY;
const mongoUri = process.env.MONGO_URI;

if (!supabaseUrl || !supabaseKey) {
  console.warn('[DB] SUPABASE_URL or SUPABASE_ANON_KEY missing. Running in degraded mode until env is configured.');
}

const supabase = createClient(
  supabaseUrl || 'https://example.supabase.co',
  supabaseKey || 'placeholder_key'
);

function createFallbackMongoDb() {
  const createCursor = () => ({
    sort: () => createCursor(),
    limit: () => createCursor(),
    toArray: async () => [],
  });

  return {
    collection: (collectionName) => ({
      find: () => createCursor(),
      findOne: async () => null,
      insertOne: async (payload) => {
        console.warn(`[DB] Mock insertOne on ${collectionName}.`);
        return { insertedId: 'mock_id', acknowledged: true, payload };
      },
      insertMany: async (payloads) => {
        console.warn(`[DB] Mock insertMany on ${collectionName}.`);
        return { insertedCount: Array.isArray(payloads) ? payloads.length : 0, acknowledged: true };
      },
      updateOne: async () => ({ matchedCount: 1, modifiedCount: 1, acknowledged: true }),
      deleteMany: async () => ({ deletedCount: 0, acknowledged: true }),
      aggregate: () => ({ toArray: async () => [] }),
    }),
  };
}

let mongoDb = createFallbackMongoDb();
let mongoClient = null;
let mongoConnected = false;

async function establishMongoConnection() {
  try {
    if (!mongoUri) {
      throw new Error('MONGO_URI not configured');
    }

    mongoClient = new MongoClient(mongoUri, {
      serverSelectionTimeoutMS: 5000,
      connectTimeoutMS: 10000,
      maxPoolSize: 30,
      minPoolSize: 3,
    });

    await mongoClient.connect();
    const mongoDatabaseName = process.env.MONGO_DB_NAME;
    mongoDb = mongoDatabaseName ? mongoClient.db(mongoDatabaseName) : mongoClient.db();
    mongoConnected = true;

    console.log('[DB] MongoDB connected.');
  } catch (error) {
    console.warn(`[DB] MongoDB unavailable: ${error.message}. Using in-memory mock layer.`);
    mongoDb = createFallbackMongoDb();
    mongoConnected = false;
  }
}

function getMongoInstance() {
  return mongoDb;
}

async function closeMongoConnection() {
  if (!mongoClient) {
    return;
  }
  await mongoClient.close();
  mongoClient = null;
  mongoConnected = false;
}

async function testMongoConnection() {
  if (!mongoConnected || !mongoDb || typeof mongoDb.command !== 'function') {
    return {
      ok: false,
      mode: 'fallback',
      message: 'MongoDB is in fallback mode. Check MONGO_URI and MONGO_DB_NAME.',
    };
  }

  try {
    await mongoDb.command({ ping: 1 });
    return {
      ok: true,
      mode: 'connected',
      message: 'MongoDB ping successful.',
    };
  } catch (error) {
    return {
      ok: false,
      mode: 'connected',
      message: error.message,
    };
  }
}

function isReachableSupabaseError(message) {
  const value = String(message || '');
  return (
    value.includes('does not exist') ||
    value.includes('permission denied') ||
    value.includes('JWT') ||
    value.includes('Invalid API key')
  );
}

async function testSupabaseConnection() {
  if (!supabaseUrl || !supabaseKey) {
    return {
      ok: false,
      mode: 'missing-env',
      message: 'SUPABASE_URL or SUPABASE_ANON_KEY is missing.',
    };
  }

  try {
    const { error } = await supabase.from('vendors').select('id').limit(1);

    if (!error) {
      return {
        ok: true,
        mode: 'connected',
        message: 'Supabase query successful.',
      };
    }

    const isReachable = isReachableSupabaseError(error.message);
    return {
      ok: isReachable,
      mode: isReachable ? 'reachable' : 'error',
      message: error.message,
    };
  } catch (error) {
    return {
      ok: false,
      mode: 'error',
      message: error.message,
    };
  }
}

function getDatabaseRuntimeState() {
  return {
    supabaseConfigured: Boolean(supabaseUrl && supabaseKey),
    mongoConfigured: Boolean(mongoUri),
    mongoConnected,
  };
}

module.exports = {
  supabase,
  establishMongoConnection,
  getMongoInstance,
  closeMongoConnection,
  testMongoConnection,
  testSupabaseConnection,
  getDatabaseRuntimeState,
};
