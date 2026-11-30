import {chromium} from "playwright";
import {createServer} from "node:http";
import {readFile,mkdir,writeFile,stat} from "node:fs/promises";
import {resolve,extname,sep} from "node:path";
import {spawn,execFileSync} from "node:child_process";
import {once} from "node:events";
const root=resolve(".");
const mime={".html":"text/html",".js":"text/javascript",".css":"text/css",".svg":"image/svg+xml",".json":"application/json",".png":"image/png",".mp4":"video/mp4",".jpg":"image/jpeg"};
const server=createServer(async(req,res)=>{try{const p=resolve(root,"."+decodeURIComponent(new URL(req.url,"http://localhost").pathname));if(!p.startsWith(root+sep)){res.writeHead(403).end();return;}const body=await readFile(p);res.writeHead(200,{"Content-Type":mime[extname(p)]||"application/octet-stream"});res.end(body);}catch{res.writeHead(404).end();}});
await new Promise(done=>server.listen(4173,"127.0.0.1",done));
await mkdir("production/vertical/raw",{recursive:true});await mkdir("media",{recursive:true});
const browser=await chromium.launch({headless:true});
const ctx=await browser.newContext({viewport:{width:540,height:780},deviceScaleFactor:2,locale:"es-PE",recordVideo:{dir:"production/vertical/raw",size:{width:540,height:780}}});
const page=await ctx.newPage();const captureStart=Date.now();
async function route(hash){await page.goto("http://127.0.0.1:4173/index.html#"+hash);await page.locator("#main h1").waitFor();await page.evaluate(()=>document.fonts.ready);await page.waitForTimeout(1200);}
async function center(sel){await page.locator(sel).first().evaluate(e=>e.scrollIntoView({block:"center",behavior:"instant"}));await page.waitForTimeout(1000);}
async function shot(name){await page.screenshot({path:"production/vertical/raw/"+name+".png"});console.log("Captured",name);}
await route("/");await shot("home");
await center(".neutron");
const isoStart=(Date.now()-captureStart)/1000;
await page.getByRole("button",{name:"Saludar",exact:true}).click();await page.waitForTimeout(2000);
await page.getByRole("button",{name:"Estudiar",exact:true}).click();await page.waitForTimeout(2500);await shot("iso");
await page.getByRole("button",{name:"Celebrar",exact:true}).click();await page.waitForTimeout(3500);await shot("iso2");
await route("/cursos");await center(".course-grid > :first-child");await shot("catalog");
await route("/cursos");await page.locator("#course-search").fill("física");await page.waitForTimeout(900);await shot("search");
await page.locator("#filter-toggle").click();await page.locator('[data-filter="cost"]').selectOption("gratis");await page.waitForTimeout(900);await center("#course-results");await shot("search2");
await route("/curso/37");await shot("detail");await center(".topic-list");await shot("detail2");
await route("/especialidades");await center(".specialty-grid > :first-child");await shot("specialties");
await route("/rutas");await center(".route-card");await shot("routes");
await page.locator("[data-save-route]").first().click();await page.waitForTimeout(900);
await route("/mi-aprendizaje");await center(".course-grid > :first-child");await shot("saved");
await route("/registro");await center("#account-form");await shot("signup");
const rawRecording=page.video();await ctx.close();
execFileSync("ffmpeg",["-y","-loglevel","warning","-ss",String(isoStart),"-i",await rawRecording.path(),"-vf","fps=30,tpad=stop_mode=clone:stop_duration=1","-frames:v","240","-q:v","3","production/vertical/raw/iso-%03d.jpg"],{stdio:"inherit"});
await stat("production/vertical/raw/iso-240.jpg");
const renderCtx=await browser.newContext({viewport:{width:1080,height:1920},deviceScaleFactor:1});
const film=await renderCtx.newPage();const errors=[];film.on("pageerror",e=>{errors.push(e.message);console.error("Browser:",e.message);});
await film.goto("http://127.0.0.1:4173/production/vertical/film.html");await film.waitForFunction(()=>window.ready===true);
const proc=spawn("ffmpeg",["-y","-loglevel","warning","-f","image2pipe","-vcodec","mjpeg","-r","30","-i","pipe:0","-an","-c:v","libx264","-preset","fast","-crf","22","-maxrate","2200k","-bufsize","4400k","-pix_fmt","yuv420p","-movflags","+faststart","production/vertical/raw/picture.mp4"],{stdio:["pipe","inherit","inherit"]});
const done=once(proc,"close");
for(let f=0;f<2160;f++){
 const data=await film.evaluate(async f=>{await window.renderFrame(f);return document.querySelector("canvas").toDataURL("image/jpeg",.94).split(",")[1];},f);
 if(!proc.stdin.write(Buffer.from(data,"base64")))await once(proc.stdin,"drain");
 if(f%240===90)await film.screenshot({path:"production/vertical/raw/scene-"+Math.floor(f/240)+".png"});
 if(f===90)await film.screenshot({path:"media/isotopo-reel-poster.jpg",type:"jpeg",quality:92});
 if(f%240===0)console.log("Rendered",f,"/2160");
}
proc.stdin.end();const [code]=await done;if(code!==0)throw Error("Encoder failed");
await browser.close();server.close();if(errors.length)throw Error(errors.join("\n"));
for(const [audio,out] of [["media/isotopo-desktop.mp4","isotopo-reel"],["media/isotopo-desktop-nomusic.mp4","isotopo-reel-nomusic"]]){
 execFileSync("ffmpeg",["-y","-loglevel","warning","-i","production/vertical/raw/picture.mp4","-i",audio,"-map","0:v:0","-map","1:a:0","-c:v","copy","-c:a","copy","-t","72","-movflags","+faststart","media/"+out+".mp4"],{stdio:"inherit"});
}
execFileSync("ffmpeg",["-y","-loglevel","warning","-i","media/isotopo-reel.mp4","-vf","select=eq(mod(n\\,240)\\,90),scale=270:480,tile=3x3","-frames:v","1","media/isotopo-reel-contact.jpg"],{stdio:"inherit"});
const info=JSON.parse(execFileSync("ffprobe",["-v","quiet","-print_format","json","-show_format","-show_streams","media/isotopo-reel.mp4"],{encoding:"utf8"}));
const v=info.streams.find(s=>s.codec_type==="video"),a=info.streams.find(s=>s.codec_type==="audio");
const size=(await stat("media/isotopo-reel.mp4")).size;
if(v.width!==1080||v.height!==1920||Number(info.format.duration)<71.9||!a||size>25*1024*1024)throw Error("Export validation failed");
for(const sec of [13,29,37,53]){
 execFileSync("ffmpeg",["-y","-loglevel","warning","-ss",String(sec),"-i","media/isotopo-reel.mp4","-frames:v","1","media/isotopo-reel-check-"+sec+".jpg"],{stdio:"inherit"});
}
const {spawnSync}=await import("node:child_process");
const measured=spawnSync("ffmpeg",["-hide_banner","-i","media/isotopo-reel.mp4","-af","loudnorm=I=-16:TP=-1.5:LRA=9:print_format=json","-vn","-f","null","-"],{encoding:"utf8"});
if(measured.status!==0)throw Error("Audio measurement failed");
const match=measured.stderr.match(/\{[\s\S]*"input_i"[\s\S]*\}/);
if(!match)throw Error("Missing loudness report");
const loudness=JSON.parse(match[0]);
if(Number(loudness.input_tp)>-.8||Number(loudness.input_i)<-20||Number(loudness.input_i)>-13)throw Error("Audio levels outside target");
await writeFile("media/isotopo-reel-audio.json",JSON.stringify(loudness,null,2));
await writeFile("media/isotopo-reel-info.json",JSON.stringify({width:v.width,height:v.height,fps:v.avg_frame_rate,duration:Number(info.format.duration),bytes:size,audio:"Original 75 BPM lo-fi + es-MX-JorgeNeural Spanish narration",source:"Real mobile website captures; deterministic canvas motion at 30 fps",chapters:9,created:new Date().toISOString()},null,2));
console.log("Vertical film complete",size);

await writeFile("media/isotopo-reel.srt",await readFile("media/isotopo-desktop.srt"));
await writeFile("presentation/index.html",await readFile("production/vertical/player.html"));
