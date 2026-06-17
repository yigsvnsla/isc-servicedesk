#!/bin/bash
set -e

templates=("main" "conversation-assigned" "csat-request" "sla-breach-warning" "sla-breached" "mentioned")
mkdir -p emails/dist

for t in "${templates[@]}"; do
  echo "→ Rendering $t..."
  bun run emails/render.tsx "$t" | node -e "
const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8');
const output = input
  .replace(/___GO:(\w+(?:\.\w+)*)___/g, '{{ .\$1 }}')
  .replace(/___CONTENT___/g, '{{ template \"content\" . }}');
const remaining = output.match(/___GO:/g);
if (remaining) {
  console.error('⚠️  ' + remaining.length + ' placeholder(s) sin reemplazar');
  process.exit(1);
}
const name = '$t';
fs.writeFileSync('emails/dist/' + name + '.html', output, 'utf-8');
console.log('  → emails/dist/' + name + '.html');
"
done

echo ""
echo "✅ All templates generated:"
ls -1 emails/dist/
