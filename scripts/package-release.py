"""正式封裝入口：完整清單、發布閘門、UTF-8 ZIP、重新解壓回歸。"""
import argparse
import hashlib
import importlib.util
import json
from pathlib import Path
import re
import subprocess
import tempfile
import zipfile


def run(command, root):
    result = subprocess.run(command, cwd=root, text=True, stdout=subprocess.PIPE, stderr=subprocess.STDOUT)
    if result.returncode or re.search(r'\bSKIP(?:PED)?\b|未測試', result.stdout, re.I):
        raise ValueError('必要驗證未通過：' + ' '.join(command) + '\n' + result.stdout)


def required_checks(root):
    handoff = (root / 'CURRENT_HANDOFF.md').read_text(encoding='utf-8')
    section = re.search(r'## 接手前必做([\s\S]*?)(?=\n## |$)', handoff)
    if not section:
        raise ValueError('找不到接手前必要測試區段')
    commands = list(dict.fromkeys(re.findall(r'`(node [^`\n]+)`', section.group(1))))
    if not commands:
        raise ValueError('必要測試清單為空')
    for command in commands:
        run(command.split(), root)
    for source in sorted(root.rglob('*.js')):
        if 'history' not in source.relative_to(root).parts:
            run(['node', '--check', str(source)], root)
    return len(commands)


def package(root, output_dir):
    identity = json.loads((root / 'RELEASE_IDENTITY.json').read_text(encoding='utf-8'))
    version = identity['version']
    name = 'ZeroCase_v' + version + '.zip'
    if identity['release']['zip'] != name:
        raise ValueError('發布 ZIP 名稱與身分資料不符')
    if output_dir == root or root in output_dir.parents:
        raise ValueError('封裝輸出必須位於專案目錄外，避免把 ZIP 包進自己')
    manifest = 'SHA256SUMS_v' + version + '.txt'
    check = manifest + '.sha256'
    files = sorted(p for p in root.rglob('*') if p.is_file())
    if any(p.is_symlink() for p in root.rglob('*')):
        raise ValueError('正式來源含符號連結')
    listed = {}
    for line in (root / manifest).read_text(encoding='utf-8').splitlines():
        match = re.fullmatch(r'([0-9a-f]{64})  (.+)', line)
        if not match or match[2] in listed:
            raise ValueError('正式 SHA 清單格式或重複項目無效')
        listed[match[2]] = match[1]
    actual = {p.relative_to(root).as_posix() for p in files}
    if actual != set(listed) | {manifest, check}:
        raise ValueError('來源檔案與 SHA 清單不一致，禁止漏包或排除檔案')
    run(['sha256sum', '-c', check], root)
    run(['sha256sum', '-c', manifest], root)
    run(['node', 'scripts/check-version-consistency.js', '--release', '--target-zip=' + name], root)
    run(['node', 'scripts/check-runtime-owners.js'], root)
    run(['node', 'scripts/build-standalone.js', '--check'], root)
    count = required_checks(root)
    spec = importlib.util.spec_from_file_location('zip_checker', root / 'scripts/check-release-zip.py')
    checker = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(checker)
    output_dir.mkdir(parents=True, exist_ok=True)
    # 候選 ZIP 僅於驗證全部通過後搬到正式輸出路徑。
    with tempfile.TemporaryDirectory(prefix='zerocase-release-', dir=output_dir) as temp:
        candidate = Path(temp) / name
        with zipfile.ZipFile(candidate, 'w', zipfile.ZIP_DEFLATED, compresslevel=6) as z:
            for source in files:
                z.write(source, source.relative_to(root).as_posix())
        result = checker.validate_zip(candidate)
        fresh = Path(temp) / 'fresh'
        with zipfile.ZipFile(candidate) as z:
            z.extractall(fresh)
        run(['sha256sum', '-c', check], fresh)
        run(['sha256sum', '-c', manifest], fresh)
        run(['node', 'scripts/check-version-consistency.js', '--release', '--target-zip=' + name,
             '--archive=' + str(candidate)], fresh)
        run(['node', 'scripts/check-runtime-owners.js'], fresh)
        run(['node', 'scripts/build-standalone.js', '--check'], fresh)
        if required_checks(fresh) != count:
            raise ValueError('重新解壓後必要測試清單不一致')
        target = output_dir / name
        candidate.replace(target)
    result.update({'必要命令數': count, 'ZIP大小': target.stat().st_size,
                   'ZIP_SHA256': hashlib.sha256(target.read_bytes()).hexdigest()})
    return result


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description='建立通過完整回歸與檔名編碼檢查的正式 ZIP。')
    parser.add_argument('--output-dir', type=Path, required=True)
    args = parser.parse_args()
    try:
        print(json.dumps(package(Path(__file__).resolve().parent.parent, args.output_dir.resolve()), ensure_ascii=False))
    except (ValueError, OSError, KeyError, zipfile.BadZipFile) as error:
        parser.exit(1, '失敗：' + str(error) + '\n')
