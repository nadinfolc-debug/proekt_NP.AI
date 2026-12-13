from pathlib import Path
from PIL import Image
root=Path(__file__).resolve().parents[1]
folder=root/'public/media/works';out=folder/'optimized';out.mkdir(exist_ok=True)
names=['project-socvet','project-budget','обо мне']+[f'service-0{i}-{v}' for i,v in enumerate(['sites','apps','ai-visual','ai-video','content','support'],1)]
for name in names:
 source=folder/f'{name}.png';image=Image.open(source)
 image.thumbnail((1280,1280),Image.Resampling.LANCZOS)
 target=out/f'{name}.webp';image.save(target,'WEBP',quality=82,method=6)
 print(name,source.stat().st_size,target.stat().st_size,flush=True)
source=root/'src/assets/about/portrait.png';image=Image.open(source);image.thumbnail((900,1200),Image.Resampling.LANCZOS)
image.save(source.with_suffix('.webp'),'WEBP',quality=85,method=6)
