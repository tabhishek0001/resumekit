'use strict';
const fs=require('node:fs');
const path=require('node:path');
const root=path.resolve(__dirname,'..');
const pages=['resume-builder','ats-keyword-checker','fresher-resume-builder','student-resume-builder'];
for(const slug of pages){
 const file=path.join(root,'tools',slug,'index.html');
 if(!fs.existsSync(file)) throw new Error('Missing SEO page: '+slug);
 const html=fs.readFileSync(file,'utf8');
 const required=['<title>','</title>','<meta name="description"','<meta name="robots" content="index,follow">','<link rel="canonical" href="/tools/'+slug+'/">','application/ld+json','href="/"'];
 for(const item of required) if(!html.includes(item)) throw new Error(slug+' missing '+item);
}
const app=fs.readFileSync(path.join(root,'index.html'),'utf8');
if(!app.includes('ResumeKit')||!app.includes('tools/ats-keyword-checker/')) throw new Error('App metadata or SEO navigation missing');
console.log('ResumeKit SEO contract passed for '+pages.length+' landing pages.');
