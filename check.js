global.window=global;global.COURSE_DATA={};
const fs=require('fs');const ids=process.argv.slice(2);
for(const id of ids)for(const l of['ru','en','hy']){const f=__dirname+`/data/${id}.${l}.js`;if(!fs.existsSync(f)){console.log(id,l,'MISSING');continue;}
try{eval(fs.readFileSync(f,'utf8'));const L=COURSE_DATA[id+'.'+l].lessons;let bad=0;
L.forEach((x,i)=>{if(!x.t||!x.key||!x.task||!x.ans||!x.body.length)bad++;x.q.forEach(q=>{if(q.length!==6)bad++;});});
console.log(id,l,'lessons',L.length,'q',L.reduce((a,x)=>a+x.q.length,0),bad?'BAD '+bad:'ok');}catch(e){console.log(id,l,'ERR',e.message)}}
