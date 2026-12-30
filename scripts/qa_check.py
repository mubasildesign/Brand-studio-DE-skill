"""Check explicit font faces, forbidden strings and tagged mark ratios in PPTX."""
from zipfile import ZipFile
from xml.etree import ElementTree as ET
import sys,json,re
def audit(file,theme):
 allowed={theme['body'],theme['heading'],*theme.get('fallbacks',[])}
 errors=[]; logos=0; count=0
 with ZipFile(file) as z:
  aliases={}
  for name in z.namelist():
   if re.fullmatch(r'ppt/theme/theme\d+.xml',name):
    for role,prefix in [('majorFont','+mj-lt'),('minorFont','+mn-lt')]:
     el=ET.fromstring(z.read(name)).find('.//{*}'+role+'/{*}latin')
     if el is not None:aliases.setdefault(prefix,set()).add(el.get('typeface'))
  for name in z.namelist():
   if not re.fullmatch(r'ppt/slides/slide\d+.xml',name):continue
   count+=1
   root=ET.fromstring(z.read(name))
   for face in root.findall('.//{*}latin'):
    font=face.get('typeface')
    if not aliases.get(font,{font})<=allowed:errors.append((name,'Unexpected font',font))
   copy='\n'.join(''.join(t.text or '' for t in p.findall('.//{*}t')) for p in root.findall('.//{*}p'))
   for word in theme.get('forbidden',[]):
    if word.casefold() in copy.casefold():errors.append((name,'Restricted wording',word))
   for pic in root.findall('.//{*}pic'):
    if not any(x.get('name')=='BrandLogo' for x in pic.findall('.//{*}cNvPr')):continue
    logos+=1
    extent=pic.find('.//{*}xfrm/{*}ext')
    ratio=theme.get('logoRatio')
    if not ratio:errors.append((name,'Supply logoRatio for tagged logo'))
    elif extent is None or not int(extent.get('cy')) or abs(int(extent.get('cx'))/int(extent.get('cy'))/ratio-1)>.01:errors.append((name,'Logo aspect mismatch'))
 if not count:errors.append('Missing slides')
 if theme.get('requireLogo') and not logos:errors.append('No tagged logo')
 return dict(slides=count,taggedLogos=logos,issues=errors)
if __name__=='__main__':
 result=audit(sys.argv[1],json.load(open(sys.argv[2])))
 print(json.dumps(result,indent=2));sys.exit(bool(result['issues']))
