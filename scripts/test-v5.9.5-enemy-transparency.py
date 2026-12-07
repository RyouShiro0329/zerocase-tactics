"""驗證全部九種敵人、十種外觀的真正透明 PNG 與唯一正式引用。"""
import json
from pathlib import Path
import subprocess
import sys
from PIL import Image, ImageChops

root = Path(next((x[7:] for x in sys.argv if x.startswith('--root=')), Path(__file__).resolve().parent.parent))
script = "const fs=require('fs'),vm=require('vm');const c={window:{},Math};vm.createContext(c);vm.runInContext(fs.readFileSync('js/enemies/enemy-registry.js','utf8'),c);const r=c.window.ZERO_CASE_ENEMY_REGISTRY;const paths=[...new Set(Object.values(r.definitions).flatMap(d=>[d.image,...(d.imageVariants||[])]))];for(const type of Object.keys(r.definitions)){const e=r.create(type,42);if(e.slot!==42||e.type!==type||!paths.includes(e.image))throw Error('實例圖片或種類錯誤');}c.Math=Object.create(Math);c.Math.random=()=>.999999;const female=r.create('infected',42);if(!female.image.includes('infected_female'))throw Error('女性感染者外觀遺失');c.Math.random=()=>0;if(!r.create('infected',42).image.includes('infected_male'))throw Error('男性感染者外觀遺失');console.log(JSON.stringify({count:Object.keys(r.definitions).length,paths}));"
result = subprocess.run(['node', '-e', script], cwd=root, capture_output=True, text=True)
assert result.returncode == 0, result.stdout + result.stderr
data = json.loads(result.stdout)
assert data['count'] == 11 and len(data['paths']) == 12, '九種原敵人與兩種新劫匪、十二張外觀必須完整保留'
manifest = {x['path']: x for x in json.loads((root / 'build/external-assets.json').read_text())['assets']}
for name in data['paths']:
    assert name.endswith('-transparent.png'), '正式圖片仍引用不透明舊圖：' + name
    file = root / name
    assert file.read_bytes().startswith(b'\x89PNG\r\n\x1a\n'), '副檔名與實際 PNG 格式不符'
    sources={'assets/enemies/shotgun/collector-v5.10.0-transparent.png':'docs/raiders-v5.10.0/source-images/collector.png','assets/enemies/boss/owlchief-v5.10.0-transparent.png':'docs/raiders-v5.10.0/source-images/owlchief.png','assets/enemies/arsonist/arsonist-v5.10.0-transparent.png':'docs/raiders-v5.10.0/source-images/arsonist.png'}
    with Image.open(file) as image, Image.open(root / sources.get(name,name.replace('-transparent.png', '.png'))) as original:
        image.load()
        assert image.mode == 'RGBA', '缺少真正 Alpha 通道：' + name
        assert image.size == original.size, '原尺寸不可改變：' + name
        assert ImageChops.difference(image.convert('RGB'), original.convert('RGB')).getbbox() is None, '角色 RGB 像素不可改變：' + name
        alpha = image.getchannel('A')
        histogram = alpha.histogram()
        total = image.width * image.height
        assert histogram[0] / total > .08, '背景未真正透明：' + name
        if name in sources:
            assert sum(histogram[250:]) / total > .1, '新附件人物本體須接近不透明且原Alpha保持：' + name
        else:
            assert histogram[255] / total > .1, '角色本體不應整張半透明：' + name
        assert all(alpha.getpixel(x) == 0 for x in [(0, 0), (image.width-1, 0), (0, image.height-1), (image.width-1, image.height-1)]), '角落仍有底色：' + name
    assert name in manifest and manifest[name]['mime'] == 'image/png', '未列入正式資產清單：' + name
    print('通過：' + name + '／真透明／原尺寸／RGB 完全一致／正式清單')
for consumer in ['js/core/game-runtime.js', 'js/terrain/terrain-assets.js']:
    assert 'e.image' in (root / consumer).read_text(), '既有圖片消費流程不得遺失'
assert json.loads((root / 'build/standalone-modules.json').read_text())['buildMode'] == 'external-http'
print('通過：九種正式實例、男女外觀選擇、HTTP 圖片共用與十張透明資產')

with Image.open(root/'assets/enemies/shotgun/collector-transparent.png') as retained, Image.open(root/'assets/enemies/shotgun/collector.png') as original:
    assert retained.mode=='RGBA' and retained.size==original.size
    assert ImageChops.difference(retained.convert('RGB'),original.convert('RGB')).getbbox() is None
    hist=retained.getchannel('A').histogram(); total=retained.width*retained.height
    assert hist[0]/total>.08 and hist[255]/total>.1, '既有索命客原圖透明標準保持'
