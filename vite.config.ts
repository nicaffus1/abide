import {execSync} from 'node:child_process';
import {defineConfig} from 'vite';
const sha=process.env.GITHUB_SHA||(()=>{try{return execSync('git rev-parse HEAD',{encoding:'utf8'}).trim()}catch{return 'local'}})();
export default defineConfig({define:{'import.meta.env.VITE_ABIDE_BUILD':JSON.stringify(sha.slice(0,7))},root:'foundation',base:'./',build:{outDir:'../dist',emptyOutDir:true}});
