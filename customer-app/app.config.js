const fs = require('node:fs');
const path = require('node:path');

function loadEnvFile(filePath) {
  if (!fs.existsSync(filePath)) {
    return {};
  }

  const lines = fs.readFileSync(filePath, 'utf8').split(/\r?\n/);
  const values = {};

  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) {
      continue;
    }

    const separatorIndex = trimmed.indexOf('=');
    if (separatorIndex === -1) {
      continue;
    }

    const key = trimmed.slice(0, separatorIndex).trim();
    let value = trimmed.slice(separatorIndex + 1).trim();

    if ((value.startsWith('"') && value.endsWith('"')) || (value.startsWith("'") && value.endsWith("'"))) {
      value = value.slice(1, -1);
    }

    values[key] = value;
  }

  return values;
}

const backendEnvPath = path.resolve(__dirname, '../customer-backend/.env');
const backendEnv = loadEnvFile(backendEnvPath);

module.exports = {
  expo: {
    name: 'Customer App',
    slug: 'customer-app',
    version: '1.0.0',
    orientation: 'portrait',
    extra: {
      SUPABASE_URL: backendEnv.SUPABASE_URL || '',
      SUPABASE_ANON_KEY: backendEnv.SUPABASE_ANON_KEY || '',
    },
  },
};
