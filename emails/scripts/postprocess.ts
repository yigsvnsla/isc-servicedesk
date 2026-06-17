import { readFileSync, writeFileSync, mkdirSync } from 'fs';

const input = readFileSync(0, 'utf-8');

const output = input
  .replace(/___GO:(\w+(?:\.\w+)*)___/g, '{{ .$1 }}')
  .replace(/___CONTENT___/g, '{{ template "content" . }}');

const remaining = output.match(/___GO:/g);
if (remaining) {
  console.error(`⚠️  ${remaining.length} placeholder(s) sin reemplazar`);
  process.exit(1);
}

mkdirSync('emails/dist', { recursive: true });
writeFileSync('emails/dist/template.html', output, 'utf-8');
console.log('✅ Template generado: emails/dist/template.html');
