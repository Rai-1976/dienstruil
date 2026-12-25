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
