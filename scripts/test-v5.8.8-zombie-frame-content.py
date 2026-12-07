#!/usr/bin/env python3
"""驗證原圖每個非透明像素均唯一歸屬一幀，且不切斷非透明主體。"""
import json,re
from pathlib import Path
from PIL import Image,ImageDraw,ImageChops
root=Path(__file__).resolve().parent.parent
source=(root/'js/core/game-runtime.js').read_text()
registry=json.loads(re.search(r'const ZERO_CASE_ZOMBIE_VFX = (\{[\s\S]*?\});\nconst zeroCaseZombieSheetLoads',source).group(1))
paths=sorted({cfg['src'] for cfg in registry.values()})
for path in paths:
 image=Image.open(root/path);alpha=image.getchannel('A');w,h=image.size
 ownership=Image.new('L',(w,h));union=Image.new('L',(w,h));frame_id=0
 for cfg in registry.values():
  if cfg['src']!=path:continue
  assert len(cfg.get('masks',[]))==len(cfg['frames']),f'{path} 缺少實際內容遮罩'
  for (x,y,fw,fh),rects in zip(cfg['frames'],cfg['masks']):
   frame_id+=1;mask=Image.new('L',(w,h));draw=ImageDraw.Draw(mask)
   for rx,ry,rw,rh in rects:
    assert rx>=0 and ry>=0 and rw>0 and rh>0 and rx+rw<=fw and ry+rh<=fh,'遮罩超出裁切矩形'
    draw.rectangle((x+rx,y+ry,x+rx+rw-1,y+ry+rh-1),fill=255)
   assert ImageChops.multiply(ImageChops.multiply(mask,union),alpha).getbbox() is None,f'{path} 混入其他幀像素'
   ownership.paste(frame_id,mask=mask);union=ImageChops.lighter(union,mask)
 assert ImageChops.multiply(ImageChops.invert(union),alpha).getbbox() is None,f'{path} 切掉非透明像素'
 a=alpha.tobytes();owner=ownership.tobytes()
 for i,value in enumerate(a):
  if value<=64:continue
  if i%w and a[i-1]>64:assert owner[i]==owner[i-1],f'{path} 左右裁切線穿過主體'
  if i>=w and a[i-w]>64:assert owner[i]==owner[i-w],f'{path} 上下裁切線穿過主體'
 print(path,'每個非透明像素唯一歸屬且主體未截斷：通過')
