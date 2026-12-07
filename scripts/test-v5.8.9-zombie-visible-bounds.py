#!/usr/bin/env python3
"""以原 PNG 與既有遮罩驗證每幀可見內容範圍，不修改任何素材。"""
import json,re,sys
from pathlib import Path
from PIL import Image,ImageDraw,ImageChops
root=Path(__file__).resolve().parent.parent
source=(root/'js/core/game-runtime.js').read_text();registry=json.loads(re.search(r'const ZERO_CASE_ZOMBIE_VFX = (\{[\s\S]*?\});\nconst zeroCaseZombieSheetLoads',source).group(1))
emit='--print' in sys.argv;actual={}
for key,cfg in registry.items():
 actual[key]=[]
 if not emit:assert len(cfg.get('visibleBounds',[]))==len(cfg['frames']),key+' 缺少可見範圍'
 alpha=Image.open(root/cfg['src']).getchannel('A').point(lambda a:255 if a>64 else 0)
 for i,((x,y,w,h),rects) in enumerate(zip(cfg['frames'],cfg['masks'])):
  mask=Image.new('L',(w,h));draw=ImageDraw.Draw(mask)
  for mx,my,mw,mh in rects:draw.rectangle((mx,my,mx+mw-1,my+mh-1),fill=255)
  core=ImageChops.multiply(alpha.crop((x,y,x+w,y+h)),mask);bounds=core.getbbox();assert bounds is not None
  left,top,right,bottom=bounds;value=[left,top,right-left,bottom-top];actual[key].append(value)
  if not emit:assert cfg['visibleBounds'][i]==value,key+' 可見尺寸與原圖內容不一致'
 if not emit:print(key,'原圖與遮罩的逐幀可見範圍：通過')
if emit:print(json.dumps(actual))
