"""Bundle an offline HTML from the checked-in local sources. Python 3.9+."""
import json, pathlib, re
root=pathlib.Path(__file__).resolve().parent
def read(name): return (root/name).read_text(encoding='utf-8')
def js(obj): return json.dumps(obj,ensure_ascii=False,separators=(',',':')).replace('<',r'\u003c')
sources=['geometry','svg','main','interface','canvas','events','files','boot']
data={k.stem:k.read_text(encoding='utf-8') for k in sorted((root/'motif').glob('*.svg'))}
parts={'STYLE':read('src/style.css'),'ICONS':js(json.loads(read('src/icons.json'))),'SCRIPTS':'\n'.join(read('src/'+f+'.js') for f in sources),'ASSETS':js(data),'LICENSE':read('LICENSE-Lucide.txt').replace('--','- -')}
html=re.sub(r'/\*(\w+)\*/',lambda m:parts[m.group(1)],read('src/template.html'))
(root/'index.html').write_text(html,encoding='utf-8')
print('index.html', (root/'index.html').stat().st_size,'bytes')
