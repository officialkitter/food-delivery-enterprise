const fs = require('fs');
const path = require('path');

const root = path.join(process.cwd(), 'customer-app', 'src');

function updateFile(filePath) {
  let text = fs.readFileSync(filePath, 'utf8');
  if (!text.includes('SafeAreaView')) return;

  const reactNativeImportRe = /import\s*\{([^}]*)\}\s*from\s*['"]react-native['"];?/g;
  let changed = false;

  text = text.replace(reactNativeImportRe, (match, imports) => {
    const original = imports;
    let cleaned = imports
      .replace(/\bSafeAreaView\b\s*,\s*/g, '')
      .replace(/\s*,\s*\bSafeAreaView\b/g, '')
      .replace(/\bSafeAreaView\b/g, '');
    cleaned = cleaned.replace(/\s+/g, ' ').trim();

    if (original.trim() !== cleaned) {
      changed = true;
      if (cleaned) {
        return `import { ${cleaned} } from 'react-native';`;
      }
      return '';
    }
    return match;
  });

  if (text.includes('SafeAreaView') && !text.includes("react-native-safe-area-context")) {
    const lines = text.split(/\r?\n/);
    let insertAt = 0;
    for (let i = 0; i < lines.length; i += 1) {
      if (/^import\s+/.test(lines[i])) {
        insertAt = i + 1;
      }
    }
    lines.splice(insertAt, 0, "import { SafeAreaView } from 'react-native-safe-area-context';");
    text = lines.join('\n');
    changed = true;
  }

  if (changed) fs.writeFileSync(filePath, text, 'utf8');
}

function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full);
    else if (entry.isFile() && full.endsWith('.js')) updateFile(full);
  }
}

walk(root);
