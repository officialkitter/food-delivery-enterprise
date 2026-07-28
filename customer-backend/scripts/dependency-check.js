require('dotenv').config();

const {
  establishMongoConnection,
  closeMongoConnection,
  testMongoConnection,
  testSupabaseConnection,
} = require('../config/database');
const { testCloudinaryConnection } = require('../config/cloudinary');

async function run() {
  try {
    await establishMongoConnection();

    const [supabase, mongodb, cloudinary] = await Promise.all([
      testSupabaseConnection(),
      testMongoConnection(),
      testCloudinaryConnection(),
    ]);

    const result = {
      timestamp: new Date().toISOString(),
      dependencies: { supabase, mongodb, cloudinary },
    };

    console.log(JSON.stringify(result, null, 2));

    const failed = [supabase, mongodb, cloudinary].some((item) => !item.ok);
    if (failed) {
      process.exitCode = 1;
    }
  } catch (error) {
    console.error('Dependency check failed:', error.message);
    process.exitCode = 1;
  } finally {
    await closeMongoConnection();
  }
}

run();
