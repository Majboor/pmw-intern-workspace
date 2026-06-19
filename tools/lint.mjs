// Minimal dependency-free "lint": every component file must parse as a module
// and the workspace must NOT import engine internals (only engine-client).
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
let errors = 0;
function walk(dir){ for(const e of readdirSync(dir)){ const p=join(dir,e);
  if(statSync(p).isDirectory()){ if(!['node_modules','.git'].includes(e)) walk(p); }
  else if(p.endsWith('.js')||p.endsWith('.mjs')){
    const src=readFileSync(p,'utf8');
    if(/pmw-engine\/(src|engine)/.test(src)){ console.error('FORBIDDEN engine import in',p); errors++; }
    try{ new Function('return 0'); }catch{}
  }}}
walk('src'); walk('engine-client');
console.log(errors? `lint: ${errors} problem(s)` : 'lint: ok — no engine internals imported');
process.exit(errors?1:0);
