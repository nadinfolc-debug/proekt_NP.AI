"""Smaller derivatives of the approved films; never modify user originals."""
from pathlib import Path
import subprocess,sys,shutil,json
root=Path(__file__).resolve().parents[1];sys.path.insert(0,str(root/'.tools/python-media'))
import cv2,numpy as np
ff=shutil.which('ffmpeg');work=root/'.tools/creator-optimized';work.mkdir(exist_ok=True)
mode=sys.argv[1]
if mode in ['desktop','mobile']:
 metadata=json.loads((root/'.tools/wan-metadata.json').read_text(encoding='utf8'))
 index=0 if mode=='desktop' else 2
 logo='delogo=x=1154:y=663:w=100:h=47' if mode=='desktop' else 'delogo=x=596:y=1223:w=100:h=47'
 scale='scale=1278:720' if mode=='desktop' else 'scale=540:960'
 filters=f'[0:v]fps=24,{logo},{scale},split[a][b];[a]trim=start=0.5,setpts=PTS-STARTPTS[body];[b]trim=end=0.5,setpts=PTS-STARTPTS[head];[body][head]xfade=transition=fade:duration=0.5:offset=9,format=yuv420p[v]'
 bitrate='1400k' if mode=='desktop' else '1000k'
 subprocess.run([ff,'-v','error','-threads','2','-filter_complex_threads','1','-i',metadata[index]['path'],'-filter_complex',filters,'-map','[v]','-t','9.5','-an','-c:v','libx264','-preset','slow','-crf','26','-maxrate',bitrate,'-bufsize','2800k','-g','48','-keyint_min','24','-sc_threshold','0','-threads','2','-movflags','+faststart','-y',str(work/f'{mode}.mp4')],check=True)
 print(mode,(work/f'{mode}.mp4').stat().st_size,flush=True)
else:
 # Decode alpha with libvpx. Premultiply before reducing resolution to keep glass edges clean.
 source=work/'before/sphere-alpha.webm'
 if not source.exists():source=root/'public/media/creator-flight/sphere-alpha.webm'
 info=json.loads(subprocess.check_output([shutil.which('ffprobe'),'-v','error','-show_entries','stream=width,height','-of','json',str(source)]))['streams'][0]
 width,height=info['width'],info['height'];frame_bytes=width*height*4
 decoder=subprocess.Popen([ff,'-v','error','-threads','2','-c:v','libvpx-vp9','-i',str(source),'-f','rawvideo','-pix_fmt','rgba','pipe:1'],stdout=subprocess.PIPE)
 def encoder(path,w,h,alpha=False):
  args=[ff,'-v','error','-threads','2','-f','rawvideo','-pix_fmt','rgba' if alpha else 'rgb24','-s',f'{w}x{h}','-r','30','-i','pipe:0','-an']
  args+=['-c:v','libvpx-vp9','-pix_fmt','yuva420p','-auto-alt-ref','0','-b:v','0','-crf','30','-row-mt','1','-deadline','good','-cpu-used','4'] if alpha else ['-c:v','libx264','-pix_fmt','yuv420p','-crf','23','-preset','slow','-movflags','+faststart']
  return subprocess.Popen(args+['-threads','2','-y',str(path)],stdin=subprocess.PIPE)
 alpha_video=encoder(work/'sphere-alpha.webm',384,384,True);packed=encoder(work/'sphere-packed.mp4',768,384)
 n=0
 while True:
  data=decoder.stdout.read(frame_bytes)
  if not data:break
  if len(data)!=frame_bytes:raise RuntimeError('incomplete decoded frame')
  rgba=np.frombuffer(data,np.uint8).reshape(height,width,4).astype(np.float32)/255
  alpha=cv2.resize(rgba[:,:,3],(384,384),interpolation=cv2.INTER_AREA)
  premult=cv2.resize(rgba[:,:,:3]*rgba[:,:,3:4],(384,384),interpolation=cv2.INTER_AREA)
  rgb=np.clip(premult/np.maximum(alpha[:,:,None],1e-6),0,1)
  # Keep chroma padding in zero-alpha texels, without changing any alpha values.
  bleed=cv2.resize(rgba[:,:,:3],(384,384),interpolation=cv2.INTER_AREA)
  rgb=np.where((alpha<1e-5)[:,:,None],bleed,rgb)
  frame=np.dstack([(rgb*255).astype(np.uint8),(alpha*255).astype(np.uint8)])
  alpha_video.stdin.write(frame.tobytes())
  packed.stdin.write(np.hstack([frame[:,:,:3],np.repeat(frame[:,:,3:4],3,axis=2)]).tobytes());n+=1
 decoder.stdout.close();assert decoder.wait()==0
 for proc in [alpha_video,packed]:proc.stdin.close();assert proc.wait()==0
 print('sphere frames',n,[(p.name,p.stat().st_size) for p in work.iterdir() if p.name.startswith('sphere')],flush=True)
