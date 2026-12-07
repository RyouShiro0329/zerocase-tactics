"""只驗證本次三張新增顯示資產；原始來源完全保留。"""
from pathlib import Path
import json, hashlib, os
from PIL import Image
root = Path(os.environ.get('ZERO_CASE_TEST_ROOT', Path(__file__).resolve().parent.parent))
mapping = {
    'assets/enemies/shotgun/collector-v5.10.0-transparent.png': 'collector',
    'assets/enemies/boss/owlchief-v5.10.0-transparent.png': 'owlchief',
    'assets/enemies/arsonist/arsonist-v5.10.0-transparent.png': 'arsonist',
}
manifest = {a['path']: a for a in json.loads((root/'build/external-assets.json').read_text())['assets']}
results = []
for name, source in mapping.items():
    raw = (root/name).read_bytes()
    assert raw == (root/f'docs/raiders-v5.10.0/source-images/{source}.png').read_bytes(), '原附件位元組不得改變'
    with Image.open(root/name) as im:
        im.load()
        assert im.mode == 'RGBA', '缺少Alpha'
        a = im.getchannel('A'); hist = a.histogram(); w,h = im.size
        assert hist[0]/(w*h) > .4 and sum(hist[250:])/(w*h) > .15, '背景或人物Alpha不合格'
        assert all(a.getpixel(p)==0 for p in [(0,0),(w-1,0),(0,h-1),(w-1,h-1)]), '角落有底色'
        # 背景必須接觸各邊；人物可碰邊，不要求整條邊皆透明。
        assert all(0 in a.crop(box).get_flattened_data() for box in [(0,0,w,1),(0,h-1,w,h),(0,0,1,h),(w-1,0,w,h)]), '透明背景未延伸至畫布邊界'
        digest = hashlib.sha256(raw).hexdigest()
        assert manifest[name]['sha256']==digest and manifest[name]['size']==len(raw)
        results.append({'圖片':name,'結果':'通過','尺寸':[w,h],'透明像素比例':hist[0]/(w*h),'SHA-256':digest})
print(json.dumps(results,ensure_ascii=False,indent=2))
