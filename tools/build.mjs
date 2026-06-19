// "Build" = sanity check that the entry files exist and experience.json is valid.
import { readFileSync, existsSync } from 'node:fs';
for(const f of ['index.html','experience.json','engine-client/index.js']){
  if(!existsSync(f)){ console.error('missing',f); process.exit(1);} }
JSON.parse(readFileSync('experience.json','utf8'));
console.log('build: ok — entry files present, experience.json valid');
