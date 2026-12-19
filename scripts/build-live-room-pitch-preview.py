"""Build a self-contained review copy; never publishes or changes production data."""
import argparse,json,re
from pathlib import Path
parser=argparse.ArgumentParser();parser.add_argument('--output',required=True);args=parser.parse_args()
root=Path(__file__).resolve().parents[1]
read=lambda p:(root/p).read_text()
index=json.loads(read('data/matches/index.json'))
files=['2026-12-19-kobe-yokohama-fm.json','2026-12-16-kashima-machida.json']
index['fixtures']=[f for f in index['fixtures'] if f['file'] in files]
assets={'formations.json':json.loads(read('live-room/formations.json')),'../data/matches/index.json':index,'research.json':json.loads(read('live-room/research.json')),'../data/teams.json':json.loads(read('data/teams.json'))}
for f in index['fixtures']:
 assets['../data/matches/'+f['file']]=json.loads(read('data/matches/'+f['file']))
 for c in [f['home'],f['away']]:assets['../data/clubs/'+c+'.json']=json.loads(read('data/clubs/'+c+'.json'))
modules={f:read('live-room/'+f) for f in ['model.js','pitch.js','room.js']}
encoded=lambda obj:json.dumps(obj,ensure_ascii=False).replace('</','<\\/')
bootstrap='''const assets=ASSETS;const modules=MODULES;
window.fetch=async(path)=>{const v=assets[String(path)];return {ok:!!v,status:v?200:404,json:async()=>structuredClone(v)}};
const urls={};for(const file of ['model.js','pitch.js','room.js']){let code=modules[file];for(const [old,url] of Object.entries(urls))code=code.replaceAll("'./"+old+"'",JSON.stringify(url)).replaceAll("'./"+old+"?v=20261219-pitch'",JSON.stringify(url));urls[file]=URL.createObjectURL(new Blob([code],{type:'text/javascript'}));}await import(urls['room.js']);
'''.replace('ASSETS',encoded(assets)).replace('MODULES',encoded(modules))
html=read('live-room/index.html').replace('<head>','<head><base href="https://skybook.zkotti.com/live-room/">')
html=re.sub(r'<link rel="stylesheet"[^>]+>',lambda _:'<style>'+read('live-room/room.css')+'</style>',html)
html=html.replace('<h1>直播室</h1>','<h1>直播室・隔離預覽</h1>')
html=re.sub(r'<script type="module" src=[^>]+></script>',lambda _:'<script type="module">'+bootstrap+'</script>',html)
output=Path(args.output);output.parent.mkdir(parents=True,exist_ok=True);output.write_text(html)
print(f'{output}: {output.stat().st_size} bytes; embedded data, no production deployment')
