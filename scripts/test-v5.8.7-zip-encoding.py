"""以真實 ZIP 驗證：缺標記、檔名／內容不符、漏檔必須阻擋。"""
import hashlib
import importlib.util
import json
from pathlib import Path
import struct
import tempfile
import unittest
import zipfile


class ZipEncodingTest(unittest.TestCase):
    def setUp(self):
        self.temp = tempfile.TemporaryDirectory()
        self.addCleanup(self.temp.cleanup)
        self.root = Path(self.temp.name)
        self.archive = self.root / 'ZeroCase_v1.0.1.zip'
        self.files = {
            'index.html': b'<html></html>',
            'docs/使用說明.md': '保留原始內容。'.encode(),
            'RELEASE_IDENTITY.json': json.dumps({'version': '1.0.1', 'release': {'zip': self.archive.name}}).encode(),
        }
        self.manifest = 'SHA256SUMS_v1.0.1.txt'
        self.files[self.manifest] = ''.join(hashlib.sha256(b).hexdigest() + '  ' + n + '\n' for n, b in sorted(self.files.items())).encode()
        self.files[self.manifest + '.sha256'] = (hashlib.sha256(self.files[self.manifest]).hexdigest() + '  ' + self.manifest + '\n').encode()

    def write(self, files=None):
        with zipfile.ZipFile(self.archive, 'w', zipfile.ZIP_DEFLATED) as z:
            for n, b in (self.files if files is None else files).items():
                z.writestr(n, b)

    def test_valid_chinese_zip_and_standard_extraction(self):
        self.write()
        result = checker.validate_zip(self.archive)
        self.assertEqual(result['檔案數'], 5)
        self.assertEqual(result['非ASCII檔名數'], 1)
        with zipfile.ZipFile(self.archive) as z:
            z.extractall(self.root / 'fresh')
        self.assertEqual((self.root / 'fresh/docs/使用說明.md').read_bytes(), self.files['docs/使用說明.md'])

    def test_missing_utf8_flag_is_rejected_in_each_header(self):
        self.write()
        raw = self.archive.read_bytes()
        for header in ['local', 'central', 'both']:
            data = bytearray(raw)
            for signature, offset in [(b'PK\x03\x04', 6), (b'PK\x01\x02', 8)]:
                if header == 'local' and offset == 8 or header == 'central' and offset == 6:
                    continue
                start = 0
                while True:
                    pos = data.find(signature, start)
                    if pos < 0:
                        break
                    flags = struct.unpack_from('<H', data, pos + offset)[0]
                    struct.pack_into('<H', data, pos + offset, flags & ~0x800)
                    start = pos + 4
            self.archive.write_bytes(data)
            with self.subTest(header=header), self.assertRaisesRegex(ValueError, 'UTF-8|標頭'):
                checker.validate_zip(self.archive)

    def test_missing_changed_unlisted_and_duplicate_files_are_rejected(self):
        for mode in ['missing', 'changed', 'unlisted', 'duplicate']:
            files = dict(self.files)
            if mode == 'missing':
                del files['docs/使用說明.md']
            elif mode == 'changed':
                files['docs/使用說明.md'] = b'changed'
            elif mode == 'unlisted':
                files['extra.txt'] = b'extra'
            self.write(files)
            if mode == 'duplicate':
                import warnings
                with warnings.catch_warnings():
                    warnings.simplefilter('ignore')
                    with zipfile.ZipFile(self.archive, 'a') as z:
                        z.writestr('index.html', b'duplicate')
            with self.subTest(mode=mode), self.assertRaises(ValueError):
                checker.validate_zip(self.archive)

    def test_mojibake_even_with_valid_utf8_flag_is_rejected(self):
        files = dict(self.files)
        files['docs/使用說明.md'.encode().decode('cp437')] = files.pop('docs/使用說明.md')
        self.write(files)
        with self.assertRaisesRegex(ValueError, '清單|檔名'):
            checker.validate_zip(self.archive)

    def test_manifest_self_checksum_and_archive_name_are_checked(self):
        self.write()
        wrong = self.root / 'wrong.zip'
        wrong.write_bytes(self.archive.read_bytes())
        with self.assertRaisesRegex(ValueError, 'ZIP 名稱'):
            checker.validate_zip(wrong)
        files = dict(self.files)
        files[self.manifest + '.sha256'] = b'0' * 64 + ('  ' + self.manifest + '\n').encode()
        self.write(files)
        with self.assertRaisesRegex(ValueError, '自身'):
            checker.validate_zip(self.archive)

    def test_packager_rejects_incomplete_source_before_creating_zip(self):
        # 真實封裝入口不得在來源漏檔或多出未列檔案時產生正式 ZIP。
        spec = importlib.util.spec_from_file_location('packager', Path(__file__).with_name('package-release.py'))
        packager = importlib.util.module_from_spec(spec)
        spec.loader.exec_module(packager)
        source = self.root / 'source'
        source.mkdir()
        for n, b in self.files.items():
            p = source / n
            p.parent.mkdir(parents=True, exist_ok=True)
            p.write_bytes(b)
        (source / 'docs/使用說明.md').unlink()
        output = self.root / 'output'
        with self.assertRaisesRegex(ValueError, '來源檔案與 SHA 清單'):
            packager.package(source, output)
        self.assertFalse((output / self.archive.name).exists())


if __name__ == '__main__':
    spec = importlib.util.spec_from_file_location('checker', Path(__file__).with_name('check-release-zip.py'))
    if spec is None or not Path(spec.origin).is_file():
        raise AssertionError('失敗：尚無 ZIP 編碼／完整性發布閘門，無法阻擋錯誤封裝。')
    checker = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(checker)
    unittest.main(verbosity=2)
