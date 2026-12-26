"""Build a portable dashboard from the cleaned CSV or a revised source sheet."""
from pathlib import Path
import csv, json, sys, base64, io

root = Path(__file__).resolve().parent
source = root / 'policies.csv'
headers = next(csv.reader(source.open(encoding='utf8')))
raw = (Path(sys.argv[1]) if len(sys.argv)>1 else source).read_bytes()
try:
    text = raw.decode('utf-8-sig')
except UnicodeDecodeError:
    text = raw.decode('cp1252')
rows = [r for r in csv.reader(io.StringIO(text)) if any(v.strip() for v in r)]
if not rows[0][0].strip():
    rows.pop(0)
if len(headers)!=28 or rows[0][:28]!=headers or rows[0][28:] not in ([],['Column1','Column2']):
    raise ValueError('Check the CSV headers against the revised sheet')
geo = json.loads((root/'map.json').read_text())
seen = set()
data = []
for row in rows[1:]:
    name = row[0].strip()
    if len(row)!=len(rows[0]) or name in seen or name not in {x[0] for x in geo}:
        raise ValueError('Check row width, duplicate or unknown jurisdiction: '+name)
    seen.add(name)
    data.append([name]+row[1:28])
if not data:
    raise ValueError('No policy records')
out = io.StringIO()
csv.writer(out).writerows([headers]+data)
if len(sys.argv)>1:
    source.write_bytes(out.getvalue().encode())
page = (root/'template.html').read_text()
for key, val in dict(FONT=base64.b64encode((root/'assets/inter.woff2').read_bytes()).decode(),
                     CSS=(root/'style.css').read_text(), JS=(root/'app.js').read_text(),
                     LICENSES='\n'.join(p.read_text() for p in sorted((root/'assets').glob('*.txt'))),
                     DATA=json.dumps([headers,data,geo,json.loads((root/'assets/icons.json').read_text()),out.getvalue()]).replace('<','\\u003c')).items():
    page = page.replace('@@'+key+'@@',val)
(root/'index.html').write_text(page)
