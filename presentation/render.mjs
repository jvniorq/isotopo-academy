import {chromium} from "playwright";
import {createServer} from "node:http";
import {readFile,mkdir,writeFile,stat} from "node:fs/promises";
import {resolve,extname,sep} from "node:path";
import {execFileSync} from "node:child_process";
const root=resolve(".");
const mime={".html":"text/html",".js":"text/javascript",".css":"text/css",".svg":"image/svg+xml",".json":"application/json"};
const server=createServer(async(req,res)=>{
 try{
  const path=resolve(root,"."+decodeURIComponent(new URL(req.url,"http://localhost").pathname));
  if(!path.startsWith(root+sep)){res.writeHead(403).end();return;}
  const body=await readFile(path);res.writeHead(200,{"Content-Type":mime[extname(path)]||"application/octet-stream"});res.end(body);
 }catch{res.writeHead(404).end();}
});
await new Promise(done=>server.listen(4173,"127.0.0.1",done));
await mkdir("media",{recursive:true});await mkdir("presentation/raw",{recursive:true});
const browser=await chromium.launch({headless:true});
const context=await browser.newContext({viewport:{width:1080,height:1920},recordVideo:{dir:"presentation/raw",size:{width:1080,height:1920}},locale:"es-PE",colorScheme:"dark"});
const page=await context.newPage();const captureStart=Date.now();
const errors=[];page.on("pageerror",e=>errors.push(e.message));
await page.goto("http://127.0.0.1:4173/presentation/reel.html");
const frame=page.frames().find(f=>f.url().includes("/index.html"));
if(!frame)throw Error("Website frame missing");
await frame.locator(".neutron").waitFor();
await frame.evaluate(()=>document.fonts.ready);
await page.waitForTimeout(1800);
const startOffset=(Date.now()-captureStart)/1000;
const recordingStart=Date.now();
async function route(hash){await frame.goto("http://127.0.0.1:4173/index.html#"+hash);await frame.locator("#main h1").waitFor();await page.waitForTimeout(350);}
async function center(selector){await frame.locator(selector).first().evaluate(el=>el.scrollIntoView({behavior:"smooth",block:"center"}));await page.waitForTimeout(800);}
async function chapter(n,title,caption,duration,action){
 const begin=Date.now();console.log("Scene",n,title);
 await page.evaluate(({n,title,caption})=>{document.querySelector("#counter").textContent=String(n).padStart(2,"0")+" / 09";document.querySelector("#title").textContent=title;document.querySelector("#caption").textContent=caption;document.querySelector(".bar").style.width=((n-1)/9*100)+"%";},{n,title,caption});
 await action();
 const remaining=duration*1000-(Date.now()-begin);if(remaining>0)await page.waitForTimeout(remaining);
}
await chapter(1,"Un universo para aprender.","Cursos para estudiantes de Ingeniería Nuclear B25.",5,async()=>{});
await chapter(2,"Conoce a Iso.","Tu compañero de aprendizaje, lleno de vida.",7,async()=>{
 await center(".neutron");await frame.getByRole("button",{name:"Saludar",exact:true}).click();await page.waitForTimeout(1500);
 await frame.getByRole("button",{name:"Estudiar",exact:true}).click();await page.waitForTimeout(1400);
 await page.screenshot({path:"media/isotopo-reel-poster.jpg",type:"jpeg",quality:90});
 await frame.getByRole("button",{name:"Celebrar",exact:true}).click();
});
await chapter(3,"40 cursos. Muchas posibilidades.","Física nuclear, medicina, energía, metrología e investigación.",8,async()=>{
 await route("/cursos");await center(".course-grid");await page.waitForTimeout(1800);
 await frame.evaluate(()=>window.scrollBy({top:330,behavior:"smooth"}));
});
await chapter(4,"Encuentra lo que necesitas.","Busca por tema y filtra por costo, idioma o nivel.",7,async()=>{
 await route("/cursos");await frame.locator("#course-search").pressSequentially("física",{delay:120});
 await frame.locator("#filter-toggle").click();await frame.locator('[data-filter="cost"]').selectOption("gratis");
 await page.waitForTimeout(1200);await center("#course-results");
});
await chapter(5,"Cada curso, con contexto.","Temas, requisitos y acceso a la institución de origen.",7,async()=>{
 await route("/curso/37");await page.waitForTimeout(1200);await center(".enroll-card");await page.waitForTimeout(1400);await center(".topic-list");
});
await chapter(6,"Elige tu especialidad.","Siete áreas conectadas por la ingeniería nuclear.",7,async()=>{
 await route("/especialidades");await center(".specialty-grid");await page.waitForTimeout(1600);await frame.evaluate(()=>window.scrollBy({top:380,behavior:"smooth"}));
});
await chapter(7,"Construye tu propia ruta.","Guarda cursos y vuelve a tus próximos pasos.",7,async()=>{
 await route("/rutas");await center(".route-card");
 await frame.locator("[data-save-route]").first().click();
 await page.waitForTimeout(1200);await route("/mi-aprendizaje");await center(".course-grid");
});
await chapter(8,"Crea tu espacio.","Registro directo. Guías y sincronización con tu cuenta.",7,async()=>{
 await route("/registro");await center("#account-form");
});
await chapter(9,"Tu próximo descubrimiento.","",5,async()=>{
 await page.evaluate(()=>{document.querySelector(".cover").hidden=false;document.querySelector(".bar").style.width="100%";});
});
const elapsed=(Date.now()-recordingStart)/1000;
const video=page.video();await context.close();const source=await video.path();await browser.close();server.close();
if(errors.length)throw Error("Browser errors: "+errors.join(" | "));
execFileSync("ffmpeg",["-y","-ss",String(Math.max(0,startOffset)),"-i",source,"-f","lavfi","-i","anullsrc=channel_layout=stereo:sample_rate=48000","-t","60","-vf","fps=30,format=yuv420p,fade=t=in:st=0:d=0.3,fade=t=out:st=59.5:d=0.5","-c:v","libx264","-preset","medium","-crf","21","-c:a","aac","-b:a","128k","-movflags","+faststart","-shortest","media/isotopo-reel.mp4"],{stdio:"inherit"});
execFileSync("ffmpeg",["-y","-i","media/isotopo-reel.mp4","-vf","fps=1/7,scale=270:480,tile=3x3","-frames:v","1","media/isotopo-reel-contact.jpg"],{stdio:"inherit"});
const info=JSON.parse(execFileSync("ffprobe",["-v","quiet","-print_format","json","-show_format","-show_streams","media/isotopo-reel.mp4"],{encoding:"utf8"}));
const stream=info.streams.find(s=>s.codec_type==="video");
if(stream.width!==1080||stream.height!==1920||Number(info.format.duration)<59)throw Error("Unexpected export");
await writeFile("media/isotopo-reel-info.json",JSON.stringify({width:1080,height:1920,duration:Number(info.format.duration),fps:30,codec:stream.codec_name,bytes:(await stat("media/isotopo-reel.mp4")).size,recordedSeconds:elapsed,audio:"Silent AAC track; no narration or music",created:new Date().toISOString()},null,2));
console.log("Vertical reel exported and validated");
