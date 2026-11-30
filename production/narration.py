import asyncio,json,subprocess
from pathlib import Path
import numpy as np
import soundfile as sf
import librosa
import edge_tts
from scipy.signal import butter,sosfilt
ROOT=Path("production"); RAW=ROOT/"raw"; RAW.mkdir(exist_ok=True)
scenes=json.loads((ROOT/"narration-scenes.json").read_text())
SR=44100; D=72; N=SR*D; rng=np.random.default_rng(2501)
music=np.zeros((N,2),dtype=np.float32)
def add(sig,start,gain=1,pan=0):
 i=int(start*SR)
 if i>=N:return
 sig=np.asarray(sig,dtype=np.float32)[:N-i]*gain
 music[i:i+len(sig),0]+=sig*np.sqrt((1-pan)/2)
 music[i:i+len(sig),1]+=sig*np.sqrt((1+pan)/2)
def note(midi,duration):
 t=np.arange(int(SR*duration))/SR; f=440*2**((midi-69)/12)
 env=(1-np.exp(-t*60))*np.exp(-t/1.5)*np.minimum(1,(duration-t)/.15)
 return (np.sin(2*np.pi*f*t+.8*np.sin(2*np.pi*f*2*t)*np.exp(-t*3))+.22*np.sin(2*np.pi*f*2.005*t))*env
# Original 75 BPM composition: warm electric keys, jazz sevenths, bass and swung drums.
chords=[[57,60,64,67],[53,57,60,64],[48,52,55,59],[55,59,62,65]]
beat=.8
for bar in range(23):
 chord=chords[bar%4]; start=bar*3.2
 for off,amp in [(0,.18),(1.68,.10)]:
  for k,m in enumerate(chord):add(note(m,3),start+off+k*.023,amp,(k-1.5)*.28)
 for off,m in [(0,chord[0]-24),(1.6,chord[0]-12),(2.4,chord[0]-24)]:
  t=np.arange(int(SR*.55))/SR; f=440*2**((m-69)/12)
  add(np.sin(2*np.pi*f*t)*(1-np.exp(-t*100))*np.exp(-t*5),start+off,.24)
 for b in range(4):
  s=start+b*beat
  if b in (0,2):
   t=np.arange(int(SR*.32))/SR
   add(np.sin(2*np.pi*(48*t+45*.035*(1-np.exp(-t/.035))))*np.exp(-t*17),s,.36)
  else:
   t=np.arange(int(SR*.18))/SR; noise=rng.normal(0,1,len(t))
   add((sosfilt(butter(2,1800,fs=SR,btype="highpass",output="sos"),noise)*.35+np.sin(2*np.pi*170*t)*.3)*np.exp(-t*27),s,.22)
  for sub in [0,.46]:
   t=np.arange(int(SR*.065))/SR
   add(sosfilt(butter(2,6500,fs=SR,btype="highpass",output="sos"),rng.normal(0,1,len(t)))*np.exp(-t*65),s+sub,.045,.4 if sub else -.3)
 # Restrained pentatonic response.
 if bar%2==1:
  for k,m in enumerate([chord[2]+12,chord[1]+12,chord[3]+12]):
   add(note(m,1.1),start+1.65+k*.4,.075,(-1)**k*.5)
music=sosfilt(butter(2,6500,fs=SR,output="sos"),music,axis=0)
delay=int(SR*.21); music[delay:,1]+=music[:-delay,0]*.10
music=np.tanh(music*1.2)*.55
fade=np.minimum(np.arange(N)/SR/1.5,1)*np.minimum((N-np.arange(N))/SR/2.4,1)
music*=fade[:,None]
sf.write(RAW/"lofi.wav",music,SR)
mono=music.mean(axis=1)
tempo,beats=librosa.beat.beat_track(y=librosa.resample(mono,orig_sr=SR,target_sr=22050),sr=22050,start_bpm=75,trim=False)
(RAW/"beat-analysis.json").write_text(json.dumps({"composedBpm":75,"detectedBpm":float(np.asarray(tempo).flat[0]),"beatSeconds":librosa.frames_to_time(beats,sr=22050).tolist(),"sceneCuts":[i*8 for i in range(9)]},indent=2))
async def narrate():
 for i,s in enumerate(scenes):
  p=RAW/f"voice-{i}.mp3"
  for attempt in range(3):
   try:
    await edge_tts.Communicate(s["text"],"es-MX-JorgeNeural",rate="-2%").save(str(p))
    break
   except Exception:
    if attempt==2:raise
    await asyncio.sleep(3)
  subprocess.run(["ffmpeg","-y","-loglevel","error","-i",str(p),"-ar",str(SR),"-ac","1",str(RAW/f"voice-{i}.wav")],check=True)
  wave,sample_rate=sf.read(RAW/f"voice-{i}.wav")
  if len(wave)/sample_rate>7.35:
   s["text"]=s["short"]
   await edge_tts.Communicate(s["text"],"es-MX-JorgeNeural",rate="-2%").save(str(p))
   subprocess.run(["ffmpeg","-y","-loglevel","error","-i",str(p),"-ar",str(SR),"-ac","1",str(RAW/f"voice-{i}.wav")],check=True)
  wave,sample_rate=sf.read(RAW/f"voice-{i}.wav")
  print(f"Chapter {i+1}: {len(wave)/sample_rate:.2f}s",flush=True)
asyncio.run(narrate())
voice=np.zeros(N,dtype=np.float32); timing=[]
for i,s in enumerate(scenes):
 p=RAW/f"voice-{i}.wav"; y,sr=sf.read(p)
 # Keep natural vocal timing: never time-compress speech to fit the edit.
 duration=len(y)/sr
 if duration>7.35: raise RuntimeError(f"Chapter {i+1} too long: {duration:.2f}s; shorten the line instead of accelerating it.")
 y=y.astype(np.float32); y*=.64/max(np.max(np.abs(y)),.01)
 start=int((i*8+.45)*SR); voice[start:start+len(y)]=y
 timing.append({"start":i*8+.45,"end":i*8+.45+len(y)/SR,"text":s["text"]})
sf.write(RAW/"narration.wav",voice,SR)
# Smooth voice ducking; preserve a quiet bed between sentences.
active=np.convolve((np.abs(voice[::441])>.015).astype(float),np.ones(31)/31,mode="same")
duck=np.interp(np.arange(N),np.arange(len(active))*441,np.clip(active*4,0,1))
mix=voice[:,None]+music*(.34-.23*duck[:,None])
sf.write(RAW/"mix.wav",np.clip(mix,-.98,.98),SR)
(RAW/"narration.json").write_text(json.dumps(timing,ensure_ascii=False,indent=2))
def stamp(x):
 h=int(x//3600);m=int(x//60)%60;s=int(x)%60;ms=int(round((x-int(x))*1000))
 return f"{h:02}:{m:02}:{s:02},{ms:03}"
Path("media").mkdir(exist_ok=True)
Path("media/isotopo-desktop.srt").write_text("\n\n".join(f"{i+1}\n{stamp(x['start'])} --> {stamp(x['end'])}\n{x['text']}" for i,x in enumerate(timing)),encoding="utf8")
print("Male narration generated without time compression",flush=True)
(RAW/"voice-settings.json").write_text(json.dumps({"voice":"es-MX-JorgeNeural","rate":"-2%","timeCompression":False,"chapters":timing},ensure_ascii=False,indent=2))
