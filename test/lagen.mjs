import http from 'http';import fs from 'fs';import {chromium,devices} from 'playwright';
const day=n=>{const d=new Date();d.setDate(d.getDate()+n);return d.toLocaleDateString('sv')};
const src=fs.readFileSync('../dienstruil/index.html','utf8').replace(/(SUPABASE_URL ?= ?)'[^']*'/,"$1'http://localhost:8128'");
const L=(id,lid,naam,n,code,w,tel)=>({id,lid,naam,datum:day(n),code,soort:code[0]==='V'?'vroeg':'laat',van:code[0]==='V'?'05:00':'13:00',tot:code[0]==='V'?'14:45':'23:30',nummer:'',stalling:'Koningsweg',wensen:w?[{wat:'dienst',wanneer:'zelfde',dag:'',dienst:w}]:[],opmerking:'',openbaar:true,status:'open',tel});
const A='aaaaaaaa-0000-4000-8000-000000000001',B='bbbbbbbb-0000-4000-8000-000000000002',id=x=>x+'-1111-4111-8111-111111111111';
const mijn1=L(id('10000001'),A,'Anna',20,'L1','V1'),bram1=L(id('20000001'),B,'Bram',20,'V1','L1','31612345678'),bram2=L(id('20000002'),B,'Bram',25,'V1','L1','31612345678'),g=L(id('10000003'),A,'Anna',30,'L1','V1'),b=L(id('20000003'),B,'Bram',30,'V1','L1'),g2=L(id('10000004'),A,'Anna',33,'L1','V1'),b2=L(id('20000004'),B,'Bram',33,'V1','L1');
const V=(i,van,naar,gv,gb,st)=>({id:id(i),status:st,vanLid:van,naarLid:naar,vanNaam:van===A?'Anna':'Bram',naarNaam:naar===A?'Anna':'Bram',tel:'31612345678',opmerking:'',gevraagd:gv,geboden:gb});
const O={wacht:false,wachten:0,code:'testcode12',mail:true,rooster:true,roosterOpen:true,ik:{id:A,naam:'Anna',beheerder:false,email:'a@x.nl',telefoon:'',stalling:'Koningsweg',mailen:true,appen:false},aanbod:[mijn1,bram1,bram2],voorstellen:[V('30000001',B,A,g,b,'open'),V('30000002',A,B,b2,g2,'open'),V('30000003',A,B,b2,g2,'akkoord')]};

const D={},W={};for(let i=0;i<120;i++){D[day(i)]=['V1','L1','VRIJ','D'][i%4];W[day(i)]=['V1','V2','VRIJ','VRIJ'][i%4]}
const zet=(n,e,w)=>{D[day(n)]=e;W[day(n)]=w};zet(30,'L1','V1');zet(33,'L1','L1');zet(40,'L3','VRIJ');zet(44,'VRIJ','D');zet(50,'VRIJ','V1');
const vr=(i,l,n)=>({...L(id(i),l,l===A?'Anna':'Bram',n,'V1'),code:'VRIJ',soort:'vrij',van:'00:00',tot:'00:00'});
let ROO={echt:{dagen:D,tijden:{}},wens:{dagen:W,tijden:{}},niet:[],mailen:false,max:3,extra:true};
O.voorstellen=[V('30000001',B,A,g,b,'akkoord'),V('30000002',B,A,L(id('10000005'),A,'Anna',40,'L1'),vr('20000005',B,40),'akkoord'),V('30000003',A,B,b2,g2,'open')];O.voorstellen[1].gevraagd.code='L3';
let geplaatst;http.createServer((q,r)=>{if(q.method!=='POST'){r.setHeader('content-type','text/html');return r.end(q.url.split('?')[0]==='/'?src:'')}let t='';q.on('data',d=>t+=d).on('end',()=>{const f=q.url.split('/').pop();r.setHeader('content-type','application/json');r.end(JSON.stringify(f==='ruil_overzicht'?O:f==='ruil_rooster'?ROO:f==='ruil_link'?{goed:true}:f==='ruil_inloggen'?{token:'tok'}:f==='ruil_voorstellen'?{id:id('30000009'),match:false}:{}))})}).listen(8128);
const br=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});let G=0,F=0;const T=(n,ok,x='')=>{ok?G++:(F++,console.log('FOUT',n,x))};
const nw=async(hash,in_=true)=>{const c=await br.newContext({...devices['iPhone 13'],defaultBrowserType:undefined,locale:'nl-NL'});if(in_)await c.addInitScript(()=>localStorage.setItem('ruil.token','"tok"'));const p=await c.newPage();p.setDefaultTimeout(5000);p.on('pageerror',e=>T('paginafout',false,e.message));await p.goto('http://localhost:8128/'+hash);await p.waitForTimeout(700);return p};
const blad=p=>p.locator('#blad').innerText(),kaart=async(p,i)=>p.evaluate(i=>{const e=document.querySelector('.ruil.doel'),r=e?.getBoundingClientRect();return !!e&&e.id.startsWith('v-'+i)&&r.top<innerHeight&&r.bottom>0},i);

const naar=async(p,n)=>{const l=()=>p.locator(`.kdag[data-d="${day(n)}"]`);for(let i=0;i<8&&!(await l().count());i++){const eerste=await p.locator('.kdag').first().getAttribute('data-d');await p.locator('[data-a=rmaand]')[day(n)<eerste?'first':'last']().tap()}return l()};
let p=await nw('');await p.tap('nav [data-tab=rooster]');await p.waitForTimeout(500);if(await p.locator('#blad[open]').count())await p.tap('#blad .knop.p');
let c=await naar(p,30);let x=await c.locator('b').allInnerTexts();T('wilde, werd, na ruil',x.length===3&&/^V1/.test(x[0])&&/^L1/.test(x[1])&&/^V1/.test(x[2]),x.join('>'));T('stippellijn zolang niet geregeld',await c.locator('b.lruil.open').count()===1);
await p.screenshot({path:'d1.png',fullPage:true});x=await (await naar(p,40)).locator('b').allInnerTexts();T('vrij na ruil',x[2]==='vrij',x.join('>'));
x=await (await naar(p,4)).locator('b').allInnerTexts();T('gelijk aan wens: een dienst',x.length===1,x.join('>'));x=await (await naar(p,5)).locator('b').allInnerTexts();T('anders dan wens: twee lagen',x.length===2&&/^V2/.test(x[0])&&/^L1/.test(x[1]),x.join('>'));
T('open voorstel telt niet als ruil',await (await naar(p,33)).locator('.lruil').count()===0);T('ruilenlijst',(await p.locator('body').innerText()).includes('Nog regelen met de planning'));
await (await naar(p,30)).tap();let t=await blad(p);T('dagscherm',t.includes('Dit wilde je')&&t.includes('Dit werd het')&&t.includes('Na je ruil met Bram')&&t.includes('Bekijk je ruil'),t);await p.screenshot({path:'d2.png'});await p.tap('[data-a=rruil]');await p.waitForTimeout(300);T('naar de ruil',await kaart(p,'30000001'));
/* geregeld: rooster aangepast, ruil na drie dagen uit de lijst */
D[day(30)]='V1';D[day(40)]='VRIJ';O.voorstellen=O.voorstellen.slice(2);await p.goto('http://localhost:8128/?n='+Math.random());await p.waitForTimeout(700);await p.tap('nav [data-tab=rooster]');await p.waitForTimeout(500);x=await (await naar(p,30)).locator('b').allInnerTexts();T('na regelen blijft oude dienst zichtbaar',x.length===3&&/^L1/.test(x[1])&&/^V1/.test(x[2]),x.join('>'));T('geen stippellijn meer',await (await naar(p,30)).locator('.lruil:not(.open)').count()===1);
/* teruggedraaid: niet meer in lijst en rooster niet aangepast */
D[day(30)]='L1';await p.goto('http://localhost:8128/?n='+Math.random());await p.waitForTimeout(700);
await p.tap('nav [data-tab=rooster]');await p.waitForTimeout(500);T('teruggedraaid: ruil weg',await (await naar(p,30)).locator('.lruil').count()===0);T('geen zijwaarts schuiven',await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
/* collega zonder extra opties: niets nieuws */
ROO={...ROO,extra:false};O.voorstellen=[V('30000001',B,A,g,b,'akkoord')];D[day(30)]='L1';p=await nw('');await p.tap('nav [data-tab=rooster]');await p.waitForTimeout(500);if(await p.locator('#blad[open]').count())await p.tap('#blad .knop.p');T('collega ziet gewoon rooster',await p.locator('.lagen,.lruil,.lwens').count()===0&&!(await p.locator('body').innerText()).includes('Jouw ruilen'));
console.log('LAGEN GOED',G,'FOUT',F);process.exit()
