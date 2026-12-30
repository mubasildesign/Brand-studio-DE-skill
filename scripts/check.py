"""Offline package integrity checks. Run from any directory."""
from pathlib import Path
import re,json
root=Path(__file__).resolve().parents[1]
entries=json.loads((root/'catalog/skills.json').read_text())
router=(root/'SKILL.md').read_text()
errors=[]
for item in entries:
 p=root/item['path']
 if not p.exists() or p.parent.name!=item['name'] or item['path'] not in router:
  errors.append(item['name'])
 elif 'name: '+item['name']+'\n' not in p.read_text(): errors.append(str(p))
if {x['path'] for x in entries}!={str(p.relative_to(root)) for p in root.glob('skills/*/SKILL.md')} or len(entries)!=len({x['name'] for x in entries}):errors.append('Catalog mismatch')
for p in [root/'SKILL.md',root/'README.md',root/'CHECKLIST.md',*root.glob('skills/**/*.md'),*root.glob('references/**/*.md')]:
 body=re.sub(r'```.*?```','',p.read_text(),flags=re.S)
 for href in re.findall(r'\]\(([^)]+)\)',body):
  path=href.split('#')[0]
  if path and ':' not in path and not (p.parent/path).exists():errors.append(f'{p.name} -> {path}')
if errors:raise SystemExit('\n'.join(errors))
print(f'{len(entries)} modules, router, catalog and local Markdown links OK')
