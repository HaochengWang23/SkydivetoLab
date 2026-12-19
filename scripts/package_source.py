"""Build a portable source release without local environments or hosting identity."""
import pathlib
import zipfile
import json
import re

root = pathlib.Path(__file__).resolve().parents[1]
version = json.loads((root/'package.json').read_text())['version']
if not re.fullmatch(r'\d+\.\d+\.\d+',version):
    raise ValueError('Release version must be a numeric semantic version')
out = root / f'dist/downloads/skydivetolab-v{version}.zip'
if out.exists():
    raise FileExistsError('Keep existing release archives immutable; choose a new release version')
out.parent.mkdir(parents=True, exist_ok=True)
allowed = {'.gitignore', 'README.md', 'README.zh-CN.md', 'LICENSE', 'CONTRIBUTING.md',
           'THIRD_PARTY_NOTICES.md', 'package.json', 'scripts', 'tests',
           'adapters', 'docs', 'dist', 'evidence'}
guidance_files = {'research/guidance/'+name+'.txt' for name in ('eds','sem','xrd')}
files = []
for item in sorted(root.rglob('*')):
    rel = item.relative_to(root)
    if (rel.parts[0] not in allowed and rel.as_posix() not in guidance_files) or not item.is_file():
        continue
    if any(part in {'.local', '.venv', '.git', 'node_modules', '__pycache__', 'private', 'downloads'} for part in rel.parts):
        continue
    if rel.parts[:2] == ('dist', 'static') or rel.as_posix() == 'dist/instrument-runtime.json':
        continue
    if item.suffix in {'.pyc', '.zip'}:
        continue
    files.append(item)
with zipfile.ZipFile(out, 'x', zipfile.ZIP_DEFLATED) as archive:
    for item in files:
        archive.write(item, pathlib.Path(f'skydivetolab-v{version}') / item.relative_to(root))
print(f'Portable source release: {out} ({len(files)} files, {out.stat().st_size} bytes)')
