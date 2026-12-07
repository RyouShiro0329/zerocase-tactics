"""正式三張動畫圖集完整解碼、真透明、每幀邊界與來源／manifest核對。"""
from pathlib import Path
from PIL import Image
import hashlib,json,os
root=Path(os.environ.get('ZERO_CASE_TEST_ROOT',Path(__file__).resolve().parent.parent))
manifest={a['path']:a for a in json.loads((root/'build/external-assets.json').read_text())['assets']}
results=[]
for name in ['flight','impact','fire']:
    path=f'assets/vfx/molotov/{name}-v5.10.1.png';raw=(root/path).read_bytes()
    assert raw==(root/f'docs/molotov-v5.10.1/source-images/{name}.png').read_bytes(),'原稿與正式圖片不同'
    with Image.open(root/path) as im:
        im.load();assert im.mode=='RGBA','缺少真實Alpha';w,h=im.size;a=im.getchannel('A');hist=a.histogram()
        assert hist[0]/(w*h)>.2 and sum(hist[200:])>w*h*.05,'背景透明或圖案不合格'
        frames=[]
        for i in range(8):
            box=(round((i%4)*w/4),round((i//4)*h/2),round((i%4+1)*w/4),round((i//4+1)*h/2));tile=a.crop(box);tw,th=tile.size
            assert tile.getextrema()[1]>200,'空白影格'
            # 圖集尺寸為奇數；一個Alpha量化值的抗鋸齒不構成底色，背景另驗證實際Alpha0。
            assert all(tile.getpixel(p)<=1 for p in [(0,0),(tw-1,0),(0,th-1),(tw-1,th-1)]),'影格背景不透明'
            frames.append(hashlib.sha256(tile.tobytes()).hexdigest())
        assert len(set(frames))==8,'影格缺少變化'
        for x in [int(w/4),int(w/2),int(w*3/4)]:assert all(a.getpixel((x,y))<=3 for y in range(h)),'影格跨欄'
        assert all(a.getpixel((x,int(h/2)))<=3 for x in range(w)),'影格跨列'
    digest=hashlib.sha256(raw).hexdigest();assert manifest[path]['sha256']==digest and manifest[path]['size']==len(raw)
    results.append({'圖片':path,'結果':'通過','尺寸':[w,h],'透明像素比例':hist[0]/(w*h),'影格數':8,'SHA-256':digest})
print(json.dumps(results,ensure_ascii=False,indent=2))
