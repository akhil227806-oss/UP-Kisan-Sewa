import os, re

app_dir = r'c:\Users\dines\Downloads\Akhil sir Project\UP-Kisan-Sewa\frontend\src\app'
src_dir = r'c:\Users\dines\Downloads\Akhil sir Project\UP-Kisan-Sewa\frontend\src'

existing_routes = {'/'}
for root, dirs, files in os.walk(app_dir):
    if 'page.tsx' in files or 'page.ts' in files:
        rel = os.path.relpath(root, app_dir)
        if rel != '.':
            route = '/' + rel.replace('\\', '/')
            existing_routes.add(route)

print('Existing routes:', sorted(existing_routes))

hrefs = {}
for root, dirs, files in os.walk(src_dir):
    for f in files:
        if f.endswith(('.tsx', '.ts')):
            fpath = os.path.join(root, f)
            with open(fpath, 'r', encoding='utf-8', errors='ignore') as fp:
                content = fp.read()
                for m in re.findall(r'href=["\'](/[^"\'?#]*)', content):
                    hrefs.setdefault(m, []).append(os.path.relpath(fpath, src_dir))

missing = {}
for h, files in sorted(hrefs.items()):
    if h.startswith('/api/'):
        continue
    if h in existing_routes:
        continue
    parts = h.strip('/').split('/')
    if len(parts) == 2 and f'/{parts[0]}/[slug]' in existing_routes:
        continue
    missing[h] = sorted(set(files))

print('\nMissing/unbuilt hrefs:')
for h, files in missing.items():
    print(f'  {h} -> {files}')
