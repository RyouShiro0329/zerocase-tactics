"""只由本版保留的敵人原圖建立透明 PNG，不重畫、不縮放、不修改 RGB。"""
from pathlib import Path
from io import BytesIO
import numpy as np
from PIL import Image
from scipy import ndimage

ROOT = Path(__file__).resolve().parent.parent

def background_alpha(rgb):
    peak = rgb.max(axis=2)
    spread = peak.astype(np.int16) - rgb.min(axis=2).astype(np.int16)
    dark = (peak <= 16) & (spread <= 10)
    labels, count = ndimage.label(dark)
    sizes = np.bincount(labels.ravel())
    sums = np.bincount(labels.ravel(), weights=peak.ravel())
    means = sums / np.maximum(1, sizes)
    chosen = (sizes >= 128) & (means <= 4)
    chosen[np.unique(np.concatenate((labels[0], labels[-1], labels[:, 0], labels[:, -1])))] = True
    chosen[0] = False
    background = chosen[labels]
    # 僅在已確認背景相鄰一個像素處柔化黑底的原有邊緣；深色本體內部不變。
    fringe = ndimage.binary_dilation(background) & ~background & (peak <= 32) & (spread <= 18)
    alpha = np.full(peak.shape, 255, dtype=np.uint8)
    alpha[background] = 0
    alpha[fringe] = np.clip((peak[fringe].astype(float) - 16) * 255 / 16, 0, 255).astype(np.uint8)
    return alpha

if __name__ == '__main__':
    for source in sorted((ROOT / 'assets/enemies').rglob('*.png')):
        if source.stem.endswith('-transparent'):
            continue
        with Image.open(source) as image:
            rgb = np.asarray(image.convert('RGB'))
        alpha = background_alpha(rgb)
        target = source.with_name(source.stem + '-transparent.png')
        payload = BytesIO()
        Image.fromarray(np.dstack((rgb, alpha))).save(payload, format='PNG')
        content = payload.getvalue()
        with Image.open(BytesIO(content)) as check:
            check.load()
        target.write_bytes(content)
        with Image.open(target) as check:
            check.load()
        print('已建立：' + target.relative_to(ROOT).as_posix())
