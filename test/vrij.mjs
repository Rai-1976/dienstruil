import http from 'http';import fs from 'fs';import {chromium,devices} from 'playwright';
let src=fs.readFileSync('../dienstruil/index.html','utf8');src=src.replace(/(SUPABASE_URL ?= ?)'[^']*'/,"$1''");
src=src.replace('async function vrijStuur(){','window.__e=x=>eval(x);\nasync function vrijStuur(){');const ev=(f,a)=>p.evaluate(([f,a])=>__e('('+f+')')(a),[f.toString(),a]);
http.createServer((q,r)=>{r.setHeader('content-type','text/html');r.end(q.url==='/'?src:'')}).listen(8125);
const br=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
const c=await br.newContext({...devices['iPhone 13'],defaultBrowserType:undefined,locale:'nl-NL',timezoneId:'Europe/Amsterdam'});const p=await c.newPage();p.setDefaultTimeout(5000);p.on('pageerror',e=>console.log('PAGINAFOUT',e.message));
let g=0,f=0;const T=(n,ok,x='')=>{ok?g++:(f++,console.log('FOUT',n,x))},dt=()=>p.locator('#blad').innerText(),w=t=>p.waitForTimeout(t||250);
const day=n=>{const d=new Date();d.setDate(d.getDate()+n);return d.toLocaleDateString('sv')};
await p.goto('http://localhost:8125/');await w(600);
if(await p.locator('#inlogform').count()){await p.fill('#naam','Test');await p.fill('#mail','t@x.nl');await p.selectOption('#stal','Koningsweg');await p.fill('#pin','1234');await p.tap('form .knop.p');await w(500)}
// zonder rooster
await p.tap('nav [data-a=nieuw]');await p.tap('#blad [data-a=vrijvraag]');await p.fill('#f_datum',day(40));await p.selectOption('#f_dienst','V3');
T('geen tips zonder rooster',await p.locator('#v_tips').count()===0);T('uitleg',(await dt()).includes('Kies minstens 2 dagen'));
const kies=async d=>{for(let i=0;i<3&&!(await p.locator(`.vkal [data-d="${d}"]`).count());i++)await p.locator('[data-a=vmaand]').last().tap();await p.tap(`.vkal [data-d="${d}"]`)};
await kies(day(41));T('nog 1',(await dt()).includes('Kies er nog 1'),await dt());await p.tap('#vrijform .knop.p');await w();T('een dag geweigerd',(await dt()).includes('Kies minstens 2 dagen waarop'));
await kies(day(42));T('teller weg',!(await dt()).includes('Kies er nog'));await p.screenshot({path:'a1.png'});await p.tap('#vrijform .knop.p');await w();T('twee dagen geplaatst',(await dt()).includes('Jouw eigen dienst'),await dt());
await p.tap('#blad [data-a=wijzig]');T('wijzigen',(await dt()).includes('Wijzigen')&&(await dt()).includes('2 dagen gekozen'));await p.tap('#blad .dkop [data-a=dicht]');
// alles / weggeven
for(const h of['alles','geen']){await p.tap('nav [data-a=nieuw]');await p.tap('#blad [data-a=vrijvraag]');await p.fill('#f_datum',day(h==='alles'?50:52));await p.selectOption('#f_dienst','V3');await p.tap(`[data-h=${h}]`);await p.tap('#vrijform .knop.p');await w();T(h+' mag',(await dt()).includes('Jouw eigen dienst'),await dt());await p.tap('#blad .dkop [data-a=dicht]')}
// gewone formulier met een dag
await p.tap('nav [data-a=nieuw]');await p.fill('#f_datum',day(60));await p.selectOption('#f_dienst','L1');await p.selectOption('#w_k_0','vrij');await p.selectOption('#w_wanneer_0','dag');await p.fill('#w_dag_0',day(62));await p.fill('#f_opm','Feest');await p.tap('#dienstform .knop.p');await w();
let t=await dt();T('door naar kalender',t.includes('Dag vrij vragen')&&t.includes('Kies nog een dag')&&t.includes('1 dag gekozen'),t);T('ingevuld',await p.inputValue('#f_datum')===day(60)&&await p.inputValue('#f_dienst')==='L1'&&await p.inputValue('#f_opm')==='Feest');await p.screenshot({path:'a2.png'});
await kies(day(63));await p.tap('#vrijform .knop.p');await w();T('daarna geplaatst',(await dt()).includes('Jouw eigen dienst'),await dt());await p.tap('#blad .dkop [data-a=dicht]');
// week of dienst blijft gewoon werken
await p.tap('nav [data-a=nieuw]');await p.fill('#f_datum',day(70));await p.selectOption('#f_dienst','L1');await p.selectOption('#w_k_0','vrij');await p.tap('#dienstform .knop.p');await w();T('hele week mag',(await dt()).includes('Jouw eigen dienst'));await p.tap('#blad .dkop [data-a=dicht]');
// met rooster
await ev(()=>{const d={},c=['V1','V1','VRIJ','L1','L1','VRIJ','VRIJ','D','D','VRIJ','V2','V2','V2','VRIJ'];for(let i=0;i<90;i++)d[plus(vandaag(),i)]=c[i%14];RO={echt:{dagen:d,tijden:{}},wens:null,niet:[plus(vandaag(),33)],max:null,weg:null,extra:true};vrijVraag(plus(vandaag(),31))});await w();
t=await p.locator('#v_tips button').evaluateAll(l=>l.map(x=>x.dataset.d));const off=t.map(d=>Math.round((new Date(d)-new Date(day(0)))/864e5));console.log('tips dag',off);
T('zes tips',t.length===6);T('alleen vrij',off.every(o=>[2,5,6,9,13].includes(o%14)),off);T('niet-ruilen telt',!off.includes(33));
T('rust echt genoeg',await ev(l=>l.every(n=>Object.entries(CODES).some(([c,x])=>bestaat(c,n)&&rustOk(met({[plus(vandaag(),31)]:null,[n]:{van:x[1],tot:x[2]}}),n))),t));
await p.locator('#v_tips button').nth(0).tap();await p.locator('#v_tips button').nth(1).tap();T('twee tips gekozen',(await dt()).includes('2 dagen gekozen')&&await p.locator('#v_tips [aria-pressed=true]').count()===2);
await p.locator('#v_kal').scrollIntoViewIfNeeded();await p.screenshot({path:'a3.png'});await p.selectOption('#v_dienst','laat');await w();const t2=await p.locator('#v_tips button').evaluateAll(l=>l.map(x=>x.dataset.d));T('andere dienst rekent opnieuw',await ev(l=>l.every(n=>['L1','L2','L3'].some(c=>rustOk(met({[plus(vandaag(),31)]:null,[n]:{van:CODES[c][1],tot:CODES[c][2]}}),n))),t2),t2.join());
T('breedte',await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));await p.tap('#vrijform .knop.p');await w();T('met rooster geplaatst',(await dt()).includes('Jouw eigen dienst'),await dt());
console.log('GOED',g,'FOUT',f);process.exit()
