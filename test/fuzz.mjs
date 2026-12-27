import {PGlite} from '@electric-sql/pglite';import {pgcrypto} from '@electric-sql/pglite/contrib/pgcrypto';import fs from 'fs';
const db=new PGlite({extensions:{pgcrypto}});await db.exec('create role anon;create role authenticated;');await db.exec(fs.readFileSync('../dienstruil/database.sql','utf8'));
const s=fs.readFileSync('../dienstruil/index.html','utf8'),a=s.indexOf('const SOORT='),b=s.indexOf('/* ---------- Verbinding');
const S={ik:{id:'x'},aanbod:[]};const f=new Function('S','mijn','anderen',s.slice(a,b)+';return{keus,precieseKeus,CODES,paarKan}')(S,()=>[],()=>[]);
await db.exec("insert into leden(id,naam,email,stalling,pin_hash) values('00000000-0000-0000-0000-000000000001','a','a@b.nl','K','x')");
const R=n=>Math.floor(Math.random()*n),P=l=>l[R(l.length)],D=['2027-03-01','2027-03-02','2027-03-03','2027-03-07','2027-03-08'];
const wens=(v,d)=>{const t=v?P(['dienst','vrij','vrij']):P(['dienst','vrij','vrij','geen']);return{wat:t,wanneer:t==='vrij'?P(['week','dag','alles']):'zelfde',dag:'',dienst:v&&t==='vrij'?'*':P(['*','vroeg','laat','gebroken','V1','V2','L1','L3','D','T','G2'])}};
const mk=()=>{const v=R(5)<2,c=P(Object.keys(f.CODES)),d=P(D),x=f.CODES[c];return{datum:d,code:v?'VRIJ':c,soort:v?'vrij':x[0],van:v?'00:00':x[1],tot:v?'00:00':x[2],wensen:Array.from({length:1+R(2)},()=>{const w=wens(v,d);if(w.wanneer==='dag')w.dag=P(D.filter(z=>z!==d));return w})}};
let n=0,mis=0,m=0;for(let i=0;i<6000;i++){const x=mk(),y=mk();const q=async(p,r)=>(await db.query(`select _past(p,q,true) r,_past(p,q,false) e from jsonb_populate_record(null::aanbod,$1) p,jsonb_populate_record(null::aanbod,$2) q`,[p,r])).rows[0];
 const s1=await q(x,y),j1=[f.keus(x,y)>=0,f.precieseKeus(x,y)>=0];n++;if(s1.r!==j1[0]||s1.e!==j1[1]){mis++;if(mis<4)console.log(JSON.stringify([x,y]),s1,j1)}if(j1[0]&&f.keus(y,x)>=0){m++;if(!f.paarKan(x,y)){console.log('match kan niet geruild worden',JSON.stringify([x,y]))}}}
console.log('vergeleken',n,'verschillen',mis,'matches',m);
/* Roosters: vindt de database (_helpt) dezelfde helpers als de app (roosterHits)? */
{const i=s.indexOf('let RO=null'),j=s.indexOf('/* Alles wat collega');const van=s.slice(i,j).replace('let RO=null','RO=null').replace(/async function haalRooster[^\n]*\n/,'').replace(/\/\* Wijzigingen gaan[^\n]*\nfunction bewaarRooster[^\n]*\n/,'').replace('RO=null,','');
const g=new Function('S','aan','let RO=null;const mijn=()=>[],anderen=()=>aan.l,mijnMatches=()=>[];'+s.slice(a,b)+';let '+van+';return{hits:(e,l,n,m)=>{RO={echt:e,wens:null,niet:n,max:m};aan.l=l;return roosterHits()},CODES,plus,bestaat,ma}')({ik:{id:'x',naam:'x',stalling:''}},{l:[]});
const A='00000000-0000-0000-0000-000000000001',H='00000000-0000-0000-0000-000000000002';await db.exec(`insert into leden(id,naam,email,stalling,pin_hash) values('${H}','h','h@b.nl','K','x')`);
const C=[...Object.keys(g.CODES),'VRIJ','VRIJ','VRIJ','VRIJ','VRIJ','ATV','VERL'],D0='2027-04-20',dg=Array.from({length:30},(_,k)=>g.plus(D0,k));let n=0,mis=0,ja=0;
for(let k=0;k<2500;k++){const dagen={};for(const d of dg){let c=P(C);if(!g.bestaat(c,d))c='G2';dagen[d]=c}const d=dg[12+R(6)],c=P(Object.keys(g.CODES).filter(q=>g.bestaat(q,d))),x=g.CODES[c],niet=R(4)?[]:[P(dg)];
 const wensen=Array.from({length:1+R(3)},()=>{const t=R(9)?'vrij':'geen',q=P(['dag','dag','week','alles']);return{wat:t,wanneer:t==='geen'?'zelfde':q,dag:t==='vrij'&&q==='dag'?P(dg.filter(z=>z!==d)):'',dienst:t==='geen'?'*':P(['*','*','vroeg','laat','V2','L1','D','T','gebroken'])}});
 const o={id:'00000000-0000-0000-0000-0000000000aa',lid:A,naam:'a',datum:d,code:c,soort:x[0],van:x[1],tot:x[2],wensen,opmerking:'',nummer:'',stalling:'K',openbaar:true,status:'open'};
 const mx=P([null,2,3,4]);await db.query(`insert into roosters(lid,echt,niet,max_dagen,extra) values($1,$2,$3,$4,true) on conflict(lid) do update set echt=excluded.echt,niet=excluded.niet,max_dagen=excluded.max_dagen`,[H,{dagen,tijden:{}},JSON.stringify(niet),mx]);
 const q=(await db.query(`select dag::text from _helpt(jsonb_populate_record(null::aanbod,$1))`,[o])).rows,h=g.hits({dagen,tijden:{}},[o],niet,mx).filter(z=>!z.m||z.m.datum!==d);n++;if(q.length)ja++;const ok=!!q.length===!!h.length&&(!q.length||h[0].opties.includes(q[0].dag||''));if(!ok){mis++;if(mis<4)console.log('rooster verschil',d,c,JSON.stringify(wensen),q,h[0]?.opties)}}
console.log('roosters vergeleken',n,'verschillen',mis,'met helper',ja)}
