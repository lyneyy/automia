import {spawnSync} from 'node:child_process';
import {mkdirSync,readFileSync,writeFileSync,cpSync,existsSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import path from 'node:path';
const root=fileURLToPath(new URL('../',import.meta.url));
const platform=process.platform==='win32'?'win32-x64':process.platform==='darwin'?`darwin-${process.arch}`:`linux-${process.arch}`;
const binary=path.join(root,'node_modules/@esbuild',platform,process.platform==='win32'?'esbuild.exe':'bin/esbuild');
if(!existsSync(binary))throw Error('Install dependencies first: npm ci --ignore-scripts');
mkdirSync(path.join(root,'local/public'),{recursive:true});
function build(args){const r=spawnSync(binary,args,{cwd:root,stdio:'inherit',windowsHide:true});if(r.error)throw r.error;if(r.status)throw Error('Build failed');}
build(['local/client.tsx','--bundle','--minify','--jsx=automatic','--target=es2022','--define:process.env.NODE_ENV="production"','--outfile=local/public/app.js']);
build(['local/server.ts','--bundle','--platform=node','--target=node24','--format=esm','--outfile=local/server.mjs']);
build(['local/core.ts','--bundle','--platform=node','--target=node24','--format=esm','--outfile=local/core.mjs']);
build(['lib/client-api.ts','--bundle','--platform=node','--target=node24','--format=esm','--outfile=local/client-api.mjs']);
writeFileSync(path.join(root,'local/public/app.css'),readFileSync(path.join(root,'app/globals.css'),'utf8').replace('@import "tailwindcss";',''));
cpSync(path.join(root,'public'),path.join(root,'local/public'),{recursive:true});
console.log('Automia local build ready. Run node local/server.mjs');
