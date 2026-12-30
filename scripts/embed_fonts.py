"""Verify native embedding relationships without rewriting the original deck."""
from zipfile import ZipFile
from xml.etree import ElementTree as ET
import posixpath,sys
with ZipFile(sys.argv[1]) as z:
 rels={r.get('Id'):r.get('Target') for r in ET.fromstring(z.read('ppt/_rels/presentation.xml.rels')) if r.get('Type','').endswith('/font')}
 faces=ET.fromstring(z.read('ppt/presentation.xml')).findall('.//{*}embeddedFont')
 if not faces:sys.exit('No embedded fonts found. Check embedding rights and export in the authoring app.')
 for face in faces:
  parts=[]
  for style in list(face)[1:]:
   key=next((v for k,v in style.attrib.items() if k.endswith('}id')),None)
   if key not in rels:sys.exit('Missing embedded font relationship')
   part=posixpath.normpath(posixpath.join('ppt',rels[key])).lstrip('/')
   if part not in z.namelist() or not z.getinfo(part).file_size:sys.exit('Missing font data')
   parts.append(part)
  if not parts:sys.exit('No embedded style parts')
  print(face[0].get('typeface'),parts)
