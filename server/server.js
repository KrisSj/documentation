// Liten intern server för dokumentationen: serverar de statiska filerna och räknar tumme upp/ner.
// Node.js 22 eller senare, inga externa paket. Start: node server/server.js
// Inställningar: PORT (standard 8080) och DATA_DIR (standard ./data). Rösterna sparas i DATA_DIR/votes.json.
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import {fileURLToPath} from 'node:url';

const ROOT=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const PORT=+process.env.PORT||8080;
const DATA=path.resolve(process.env.DATA_DIR||path.join(ROOT,'data'));
const FILE=path.join(DATA,'votes.json');
const STATIC=new Set(['index.html','css','js']);
const TYPES={'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.svg':'image/svg+xml','.png':'image/png','.ico':'image/x-icon'};

// Rösterna: { "<artikelId>": { "<väljarId>": 1 | -1 } }. Läses vid start och hålls i minnet.
fs.mkdirSync(DATA,{recursive:true});
let votes={};
try{votes=JSON.parse(fs.readFileSync(FILE,'utf8'))}catch(e){if(e.code!='ENOENT'){console.error('Kunde inte läsa',FILE,e.message);process.exit(1)}}

// Skriv till en temporär fil och döp om den, så att votes.json aldrig blir halvskriven. Skrivningar köas.
let writing=Promise.resolve();
function save(){
  const data=JSON.stringify(votes);
  writing=writing.then(async()=>{const tmp=FILE+'.tmp';await fs.promises.writeFile(tmp,data);await fs.promises.rename(tmp,FILE)}).catch(e=>console.error('Kunde inte spara rösterna:',e.message));
  return writing;
}

const tally=(id,me)=>{const v=votes[id]||{};let upp=0,ner=0;for(const x of Object.values(v))x==1?upp++:ner++;return {upp,ner,min:v[me]||0}};

// En enkel gräns: högst 30 röster per minut och väljare.
const hits=new Map();
function limited(me){const t=Date.now(),l=(hits.get(me)||[]).filter(x=>t-x<60000);l.push(t);hits.set(me,l);return l.length>30}
setInterval(()=>{const t=Date.now();for(const [k,l] of hits)if(!l.some(x=>t-x<60000))hits.delete(k)},60000).unref();

function voter(req,res){
  const m=/(?:^|;\s*)dokv=([a-f0-9]{32})/.exec(req.headers.cookie||'');
  if(m)return m[1];
  const id=crypto.randomBytes(16).toString('hex');
  const secure=req.headers['x-forwarded-proto']=='https'||req.socket.encrypted?'; Secure':'';
  res.setHeader('Set-Cookie',`dokv=${id}; Path=/; Max-Age=31536000; HttpOnly; SameSite=Strict${secure}`);
  return id;
}
const json=(res,code,obj)=>{res.writeHead(code,{'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store'});res.end(JSON.stringify(obj))};

// Läser in anropets data. För stora anrop läses till slut men sparas inte, så att klienten får svaret 413.
function readBody(req,max){return new Promise((ok,fail)=>{let n=0,b=[];req.on('data',c=>{n+=c.length;if(n<=max)b.push(c)});req.on('end',()=>n>max?fail(Object.assign(new Error('för stor'),{code:413})):ok(Buffer.concat(b).toString('utf8')));req.on('error',fail)})}

async function api(req,res,url){
  const me=voter(req,res);
  if(req.method=='GET'&&url.pathname=='/api/votes'){
    const out={};for(const id of Object.keys(votes))out[id]=tally(id,me);return json(res,200,out);
  }
  const m=/^\/api\/votes\/(\d{1,9})$/.exec(url.pathname);
  if(req.method=='POST'&&m){
    if(req.headers['x-requested-with']!='dok')return json(res,403,{fel:'Saknar header'});
    let body;try{body=JSON.parse(await readBody(req,1024))}catch(e){return json(res,e.code==413?413:400,{fel:e.code==413?'För stor':'Ogiltig JSON'})}
    const v=body&&body.v;if(![1,-1,0].includes(v))return json(res,400,{fel:'v måste vara 1, -1 eller 0'});
    if(limited(me))return json(res,429,{fel:'För många röster, vänta en stund'});
    const id=m[1];votes[id]=votes[id]||{};
    if(v)votes[id][me]=v;else{delete votes[id][me];if(!Object.keys(votes[id]).length)delete votes[id]}
    await save();
    return json(res,200,tally(id,me));
  }
  json(res,404,{fel:'Finns inte'});
}

function file(req,res,url){
  let rel=decodeURIComponent(url.pathname).replace(/^\/+/,'')||'index.html';
  const top=rel.split('/')[0];
  const full=path.resolve(ROOT,rel);
  if(!STATIC.has(top)||!full.startsWith(ROOT+path.sep)){res.writeHead(404);return res.end('Finns inte')}
  fs.readFile(full,(err,data)=>{
    if(err){res.writeHead(404);return res.end('Finns inte')}
    // Märk sidan så att frontenden vet att servern finns och hämtar rösterna (js/votes.js).
    if(rel=='index.html')data=data.toString('utf8').replace('</head>','<meta name="dok-api" content="1">\n</head>');
    res.writeHead(200,{'Content-Type':TYPES[path.extname(full)]||'application/octet-stream','Cache-Control':'no-cache'});res.end(data);
  });
}

http.createServer((req,res)=>{
  const url=new URL(req.url,'http://x');
  if(url.pathname.startsWith('/api/'))api(req,res,url).catch(e=>{console.error(e);json(res,500,{fel:'Serverfel'})});
  else if(req.method=='GET'||req.method=='HEAD')file(req,res,url);
  else{res.writeHead(405);res.end()}
}).listen(PORT,()=>console.log(`Dokumentationen körs på http://localhost:${PORT} (röster i ${FILE})`));
