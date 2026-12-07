"""正式 ZIP 檔名編碼與完整性閘門；不猜測或自動修復輸入。"""
import argparse
import hashlib
import json
from pathlib import Path, PurePosixPath
import re
import struct
import zipfile


def safe_name(name):
    parts = PurePosixPath(name).parts
    if not name or '\\' in name or '\x00' in name or name.startswith('/') or '..' in parts or ':' in name:
        raise ValueError('ZIP 檔名路徑無效：' + name)
    if PurePosixPath(name).as_posix() != name.rstrip('/'):
        raise ValueError('ZIP 檔名未使用正式相對路徑：' + name)


def validate_zip(archive):
    archive = Path(archive)
    with zipfile.ZipFile(archive) as z, archive.open('rb') as raw:
        seen = set()
        files = {}
        non_ascii = 0
        for info in z.infolist():
            name = info.filename
            safe_name(name)
            if name in seen:
                raise ValueError('ZIP 檔名重複：' + name)
            seen.add(name)
            raw.seek(info.header_offset)
            header = raw.read(30)
            if len(header) != 30 or header[:4] != b'PK\x03\x04':
                raise ValueError('ZIP 本機標頭無效：' + name)
            flags = struct.unpack_from('<H', header, 6)[0]
            name_length = struct.unpack_from('<H', header, 26)[0]
            local_name = raw.read(name_length)
            encoded = name.encode('utf-8' if info.flag_bits & 0x800 else 'cp437')
            if local_name != encoded or flags != info.flag_bits:
                raise ValueError('ZIP 本機與中央標頭的檔名／UTF-8 標記不一致：' + name)
            if any(b >= 128 for b in local_name):
                non_ascii += 1
                if not flags & 0x800 or not info.flag_bits & 0x800:
                    raise ValueError('非 ASCII 檔名缺少 UTF-8 標記：' + name)
                local_name.decode('utf-8', errors='strict')
            if info.flag_bits & 1:
                raise ValueError('正式 ZIP 不得加密：' + name)
            if (info.external_attr >> 16) & 0o170000 == 0o120000:
                raise ValueError('正式 ZIP 不得包含符號連結：' + name)
            if not info.is_dir():
                files[name] = info
        if 'index.html' not in files or 'RELEASE_IDENTITY.json' not in files:
            raise ValueError('正式 ZIP 缺少根目錄入口或身分資料')
        identity = json.loads(z.read('RELEASE_IDENTITY.json').decode('utf-8'))
        version = identity.get('version', '')
        if not re.fullmatch(r'\d+\.\d+\.\d+', version):
            raise ValueError('正式版本無效')
        expected_name = 'ZeroCase_v' + version + '.zip'
        if archive.name != expected_name or identity.get('release', {}).get('zip') != expected_name:
            raise ValueError('ZIP 名稱與正式版本不一致')
        manifest = 'SHA256SUMS_v' + version + '.txt'
        checksum = manifest + '.sha256'
        if manifest not in files or checksum not in files:
            raise ValueError('缺少正式 SHA 清單或清單自身校驗')
        data = z.read(manifest)
        expected_check = hashlib.sha256(data).hexdigest() + '  ' + manifest
        if z.read(checksum).decode('utf-8').strip() != expected_check:
            raise ValueError('SHA 清單自身校驗失敗')
        listed = {}
        for line in data.decode('utf-8').splitlines():
            match = re.fullmatch(r'([0-9a-f]{64})  (.+)', line)
            if not match:
                raise ValueError('SHA 清單格式無效')
            digest, name = match.groups()
            safe_name(name)
            if name in listed or name in (manifest, checksum):
                raise ValueError('SHA 清單有重複或自我循環項目：' + name)
            listed[name] = digest
        expected_files = set(listed) | {manifest, checksum}
        if set(files) != expected_files:
            missing = sorted(expected_files - set(files))
            extra = sorted(set(files) - expected_files)
            raise ValueError('ZIP 檔名與 SHA 清單不一致；缺少=' + repr(missing) + '；額外=' + repr(extra))
        for name, digest in listed.items():
            if hashlib.sha256(z.read(name)).hexdigest() != digest:
                raise ValueError('ZIP 內容 SHA 不符：' + name)
        # 所有檔案均已實際讀取，zipfile 同時驗證解壓與 CRC。
        return {'結果': '通過', '版本': version, '檔案數': len(files), '非ASCII檔名數': non_ascii, 'SHA項目數': len(listed)}


def main():
    parser = argparse.ArgumentParser(description='驗證正式 ZIP 的 UTF-8 標記、檔名、標頭與完整 SHA。')
    parser.add_argument('archive', type=Path)
    args = parser.parse_args()
    try:
        print(json.dumps(validate_zip(args.archive), ensure_ascii=False))
    except (ValueError, OSError, KeyError, zipfile.BadZipFile) as error:
        parser.exit(1, '失敗：' + str(error) + '\n')


if __name__ == '__main__':
    main()
