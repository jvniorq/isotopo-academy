import {execFileSync,spawnSync} from 'node:child_process';
import {readFile,writeFile,rename,stat} from 'node:fs/promises';
import {createHash} from 'node:crypto';
const source='media/isotopo-desktop.mp4';
function hash(path){return createHash('sha256').update(execFileSync('ffmpeg',['-v','error','-i',path,'-map','0:v:0','-c:v','copy','-f','h264','-'],{maxBuffer:40*1024*1024})).digest('hex');}
const before=hash(source);
for(const [audio,name] of [['mix','isotopo-desktop'],['narration','isotopo-desktop-nomusic']]){
 execFileSync('ffmpeg',['-y','-loglevel','warning','-i',source,'-i','production/raw/'+audio+'.wav','-map','0:v:0','-map','1:a:0','-c:v','copy','-af','loudnorm=I=-16:TP=-1.5:LRA=9','-c:a','aac','-b:a','192k','-t','72','-movflags','+faststart','production/raw/'+name+'.mp4'],{stdio:'inherit'});
 if(hash('production/raw/'+name+'.mp4')!==before)throw Error('Picture changed during remix');
}
const probe=JSON.parse(execFileSync('ffprobe',['-v','quiet','-print_format','json','-show_format','-show_streams','production/raw/isotopo-desktop.mp4'],{encoding:'utf8'}));
const v=probe.streams.find(s=>s.codec_type==='video');
if(v.width!==1920||v.height!==1080||Number(probe.format.duration)!==72||!probe.streams.some(s=>s.codec_type==='audio'))throw Error('Invalid export');
const m=spawnSync('ffmpeg',['-hide_banner','-i','production/raw/isotopo-desktop.mp4','-af','loudnorm=I=-16:TP=-1.5:LRA=9:print_format=json','-vn','-f','null','-'],{encoding:'utf8'});
if(m.status!==0)throw Error('Measurement failed');
const measured=JSON.parse(m.stderr.match(/\{[\s\S]*"input_i"[\s\S]*\}/)[0]);
if(Number(measured.input_tp)>-.8||Number(measured.input_i)<-20||Number(measured.input_i)>-13)throw Error('Invalid mix level');
for(const name of ['isotopo-desktop','isotopo-desktop-nomusic'])await rename('production/raw/'+name+'.mp4','media/'+name+'.mp4');
await writeFile('media/isotopo-desktop-audio.json',JSON.stringify(measured,null,2));
const info=JSON.parse(await readFile('media/isotopo-desktop-info.json','utf8'));
Object.assign(info,{audio:'Original 75 BPM lo-fi + male es-MX-JorgeNeural Spanish narration',voiceRate:'-2%',timeCompression:false,pictureUnchanged:true,pictureSha256:before,bytes:(await stat(source)).size,created:new Date().toISOString()});
await writeFile('media/isotopo-desktop-info.json',JSON.stringify(info,null,2));
await writeFile('media/isotopo-desktop-voice.json',await readFile('production/raw/voice-settings.json'));
const p='presentation/desktop/index.html';
let html=await readFile(p,'utf8');
html=html.replace(/isotopo-desktop\.mp4(?:\?v=[^"]*)?/g,'isotopo-desktop.mp4?v=male-1').replace(/isotopo-desktop-nomusic\.mp4(?:\?v=[^"]*)?/g,'isotopo-desktop-nomusic.mp4?v=male-1').replace('Narración en español y música lo-fi original','Voz masculina en español y música lo-fi original');
await writeFile(p,html);
console.log('Male narration published; identical video stream verified');
