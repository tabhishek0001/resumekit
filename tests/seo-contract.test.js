'use strict';
const fs=require('node:fs');
const path=require('node:path');
const root=path.resolve(__dirname,'..');
const pages=['resume-builder','ats-keyword-checker','fresher-resume-builder','student-resume-builder'];
for(const slug of pages){
 const file=path.join(root,'tools',slug,'index.html');
 if(!fs.existsSync(file)) throw new Error('Missing SEO page: '+slug);
 const html=fs.readFileSync(file,'utf8');
 for(const [label,pattern] of [['title',/<title>[^<]+<\\/title>/i],['description',/<meta name="description" content="[^"]+">/i],['canonical',new RegExp('<link rel="canonical" href="/tools/'+slug+'/">')],['robots',/<meta name="robots" content="index,follow">/i],['structured data',/application\\/ld\\+json/],['tool CTA',/href="\\/"/]]){
  if(!pattern.test(html)) throw new Error(slug+' missing '+label);
 }
}
const app=fs.readFileSync(path.join(root,'index.html'),'utf8');
if(!app.includes('ResumeKit')||!app.includes('tools/ats-keyword-checker/')) throw new Error('App metadata or SEO navigation missing');
console.log('ResumeKit SEO contract passed for '+pages.length+' landing pages.');
