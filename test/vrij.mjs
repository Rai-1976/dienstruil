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
await ev(()=>{S.rooster=true});
await p.tap('nav [data-a=nieuw]');await p.tap('#blad [data-a=vrijvraag]');await p.fill('#f_datum',day(40));await p.selectOption('#f_dienst','V3');
T('tip rooster inlezen',await p.locator('#v_rtip').count()===1);T('twaalf maanden',await p.locator('.vkal').count()===12);await p.screenshot({path:'b1.png'});T('knop onder laatste maand',await p.evaluate(()=>document.querySelector('#vrijform .knop.p').getBoundingClientRect().top>[...document.querySelectorAll('.vkal')].pop().getBoundingClientRect().bottom));
const kies=async d=>p.tap(`.vkal [data-d="${d}"]`);
await kies(day(41));T('een dag: alleen een tip',(await dt()).includes('Kun je er nog een bij kiezen')&&(await dt()).includes('Het hoeft niet'),await dt());await p.tap('#vrijform .knop.p');await w();T('een dag mag',(await dt()).includes('Jouw eigen dienst'),await dt());await p.tap('#blad [data-a=wijzig]');T('een dag wijzigen in zelfde scherm',(await dt()).includes('1 dag gekozen'));
await kies(day(42));T('tip weg',!(await dt()).includes('nog een bij kiezen'));await p.screenshot({path:'a1.png'});await p.tap('#vrijform .knop.p');await w();T('twee dagen geplaatst',(await dt()).includes('Jouw eigen dienst'),await dt());
await p.tap('#blad [data-a=wijzig]');T('wijzigen',(await dt()).includes('Wijzigen')&&(await dt()).includes('2 dagen gekozen'));await p.tap('#blad .dkop [data-a=dicht]');
await ev(()=>{RO={echt:null,wens:null,niet:[]};eigen(mijn().find(a=>!matches(a).length).id)});await w();T('roostertip bij geen match',await p.locator('#e_rtip').count()===1);await p.screenshot({path:'c1.png'});await p.tap('#blad .dkop [data-a=dicht]');
// alles / weggeven
for(const h of['alles','geen']){await p.tap('nav [data-a=nieuw]');await p.tap('#blad [data-a=vrijvraag]');await p.fill('#f_datum',day(h==='alles'?50:52));await p.selectOption('#f_dienst','V3');await p.tap(`[data-h=${h}]`);await p.tap('#vrijform .knop.p');await w();T(h+' mag',(await dt()).includes('Jouw eigen dienst'),await dt());await p.tap('#blad .dkop [data-a=dicht]')}
// gewone formulier met een dag
await p.tap('nav [data-a=nieuw]');await p.fill('#f_datum',day(60));await p.selectOption('#f_dienst','L1');await p.selectOption('#w_k_0','vrij');await p.selectOption('#w_wanneer_0','dag');await p.fill('#w_dag_0',day(62));await p.fill('#f_opm','Feest');await p.tap('#dienstform .knop.p');await w();
let t=await dt();T('gewoon formulier: een dag wordt meteen geplaatst',t.includes('Jouw eigen dienst')&&t.includes('werken op'),t);await p.screenshot({path:'a2.png'});await p.tap('#blad .dkop [data-a=dicht]');
await p.tap('nav [data-a=nieuw]');await p.tap('#blad [data-a=vrijvraag]');await p.fill('#f_datum',day(65));await p.selectOption('#f_dienst','L1');T('vorige keuze klaar',(await p.locator('.gekozen').count())===3);await kies(day(63));await p.tap('#vrijform .knop.p');await w();T('daarna geplaatst',(await dt()).includes('Jouw eigen dienst'),await dt());await p.tap('#blad .dkop [data-a=dicht]');
// week of dienst blijft gewoon werken
await p.tap('nav [data-a=nieuw]');await p.fill('#f_datum',day(70));await p.selectOption('#f_dienst','L1');await p.selectOption('#w_k_0','vrij');await p.tap('#dienstform .knop.p');await w();T('hele week mag',(await dt()).includes('Jouw eigen dienst'));await p.tap('#blad .dkop [data-a=dicht]');
// met rooster
await ev(()=>{const d={},c=['V1','V1','VRIJ','L1','L1','VRIJ','VRIJ','D','D','VRIJ','V2','V2','V2','VRIJ'];for(let i=0;i<90;i++)d[plus(vandaag(),i)]=c[i%14];RO={echt:{dagen:d,tijden:{}},wens:null,niet:[plus(vandaag(),33)],max:null,weg:null,extra:true};vrijVraag(plus(vandaag(),31))});await w();

const dagen=()=>p.locator('.vkal button:not([disabled])').evaluateAll(l=>l.map(x=>x.dataset.d));const kan=await dagen();
T('geen roostertip met rooster',await p.locator('#v_rtip').count()===0);T('alleen vrije dagen te kiezen',await ev(l=>l.length>20&&l.every(d=>!codeOp(d)||isVrij(codeOp(d)))&&!l.some(d=>dienstOp(d)),kan));
T('rust klopt',await ev(l=>l.every(n=>Object.entries(CODES).some(([c,x])=>bestaat(c,n)&&rustOk(met({[plus(vandaag(),31)]:null,[n]:{van:x[1],tot:x[2]}}),n))),kan));
T('alleen roostermaanden',await p.locator('.vkal').count()>=3&&await p.locator('.vkal').count()<=5);
const n0=await p.locator('.gekozen').count();const k=p.locator('[data-a=vheel]').nth(1);await k.scrollIntoViewIfNeeded();const y1=(await k.boundingBox()).y;await k.tap();const y2=(await k.boundingBox()).y;T('scherm verspringt niet',Math.abs(y1-y2)<3,y1+' '+y2);T('hele maand',await p.locator('.gekozen').count()>n0+5&&(await k.innerText()).includes('leeg'));await p.screenshot({path:'b2.png'});
for(const x of await p.locator('[data-a=vheel]').all())if(!(await x.innerText()).includes('leeg'))await x.tap();const alle=await p.locator('.gekozen').count();
await p.locator('#v_tel').scrollIntoViewIfNeeded();await p.screenshot({path:'b3.png'});await p.selectOption('#v_dienst','laat');await w();const l2=await dagen();T('late dienst: rust klopt',l2.length<kan.length&&await ev(l=>l.every(n=>['L1','L2','L3'].some(c=>rustOk(met({[plus(vandaag(),31)]:null,[n]:{van:CODES[c][1],tot:CODES[c][2]}}),n))),l2),kan.length+' '+l2.length);await p.selectOption('#v_dienst','*');await w();
for(const x of await p.locator('[data-a=vheel]').all())if(!(await x.innerText()).includes('leeg'))await x.tap();await p.selectOption('#f_dienst','V2').catch(()=>{});
await p.tap('#vrijform .knop.p');await w();t=await dt();T('geplaatst met korte tekst',t.includes('Jouw eigen dienst')&&/een van \d+ dagen tussen/.test(t),t);await p.tap('summary');await p.screenshot({path:'b4.png'});T('alle dagen te zien',(await dt()).includes('op een van deze dagen'));
await p.tap('#blad [data-a=wijzig]');T('wijzigen houdt dagen',await p.locator('.gekozen').count()===alle,alle);await p.tap('#blad .dkop [data-a=dicht]');
await p.evaluate(()=>0);await ev(()=>vrijVraag(plus(vandaag(),45)));await w();T('volgende keer staat klaar',(await dt()).includes('Je keuze van vorige keer')&&await p.locator('.gekozen').count()>=alle-2);T('breedte',await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
await ev(()=>{RO={echt:{dagen:{[vandaag()]:'V1'},tijden:{}},wens:null,niet:[],lid:S.ik.id};eigen(mijn().find(a=>!matches(a).length).id)});await w();T('geen tip met rooster',await p.locator('#e_rtip').count()===0);
console.log('GOED',g,'FOUT',f);process.exit()
