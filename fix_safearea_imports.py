from pathlib import Path
import re

root = Path('customer-app/src')
react_native_import_re = re.compile(r"import\s*\{(?P<imports>[^\}]*)\}\s*from ['\"]react-native['\"];", re.M)

for path in root.rglob('*.js'):
    text = path.read_text(encoding='utf-8')
    if 'SafeAreaView' not in text:
        continue

    new_text = text
    changed = False

    for match in list(react_native_import_re.finditer(new_text)):
        imports = match.group('imports')
        original_imports = imports
        imports = re.sub(r'\bSafeAreaView\b\s*,\s*', '', imports)
        imports = re.sub(r'\s*,\s*\bSafeAreaView\b', '', imports)
        imports = re.sub(r'\bSafeAreaView\b', '', imports)
        imports = ' '.join(imports.split())

        if imports:
            replacement = f"import {{ {imports} }} from 'react-native';"
        else:
            replacement = None

        if original_imports.strip() != imports:
            if replacement:
                new_text = new_text.replace(match.group(0), replacement, 1)
            else:
                new_text = new_text.replace(match.group(0), '', 1)
            changed = True

    if 'SafeAreaView' in new_text and "react-native-safe-area-context" not in new_text:
        lines = new_text.splitlines()
        insert_at = 0
        for i, line in enumerate(lines):
            if line.startswith('import '):
                insert_at = i + 1
        lines.insert(insert_at, "import { SafeAreaView } from 'react-native-safe-area-context';")
        new_text = '\n'.join(lines) + '\n'
        changed = True

    if changed:
        path.write_text(new_text, encoding='utf-8')
        print(path)
