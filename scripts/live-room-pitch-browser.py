import os,threading,json,functools
from http.server import ThreadingHTTPServer,SimpleHTTPRequestHandler
from playwright.sync_api import sync_playwright
ROOT=str(__import__('pathlib').Path(__file__).resolve().parents[1]);os.chdir(ROOT);OUT=os.environ.get('PITCH_EVIDENCE_DIR','/tmp/skybook-pitch-evidence');os.makedirs(OUT,exist_ok=True)
class Quiet(SimpleHTTPRequestHandler):
 def log_message(self,*a):pass
server=ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Quiet,directory=ROOT));threading.Thread(target=server.serve_forever,daemon=True).start()
base=f'http://127.0.0.1:{server.server_port}';route='/live-room/?fixture=2026-12-19-kobe-yokohama-fm'
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=os.environ.get('BROWSER_EXECUTABLE'),args=['--no-sandbox'])
 page=b.new_page(viewport={'width':1024,'height':1366});errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
 page.goto(base+route);page.wait_for_selector('#view-list');assert page.locator('#view-pitch').is_disabled();assert page.locator('.pitch-player').count()==0
 page.screenshot(path=OUT+'/tablet-list-default.png',full_page=True)
 page.locator('#schematic').click();assert page.locator('.pitch-player').count()==22
 assert '不是官方陣式或實際位置' in page.locator('.pitch-controls').inner_text()
 def coords():return page.locator('.pitch-player').evaluate_all('(es)=>es.map(e=>({id:e.dataset.player,x:parseFloat(e.style.left),y:parseFloat(e.style.top)}))')
 original=coords();page.locator('#swap-ends').click();swapped=coords()
 for a,z in zip(original,swapped):assert a['id']==z['id'] and abs(z['x']-(100-a['x']))<.01 and abs(z['y']-(100-a['y']))<.01
 page.locator('#swap-ends').click();assert coords()==original
 page.locator('#swap-ends').click();before=coords()
 # Use real full bench through the unchanged recording form.
 form=page.locator('form[data-sub="kobe"]');form.locator('..').locator('summary').click()
 out=before[0]['id'];form.locator('[name=out]').select_option(out);incoming=form.locator('[name=in] option').first.get_attribute('value');form.locator('[name=in]').select_option(incoming);form.locator('[name=minute]').fill('60');form.locator('button').click()
 after=coords();assert after[0]=={**before[0],'id':incoming};assert len(set(r['id'] for r in after))==22
 assert page.locator('.team[data-club=kobe] .lineup').first.locator(f'[data-player="{out}"]').count()==1
 page.locator(f'.pitch-player[data-player="{incoming}"]').click();assert page.locator('#quick').is_visible();page.locator('#close-quick').click()
 page.reload();page.wait_for_selector('.pitch-player');assert coords()==after
 # Simulate newer official metadata at the network boundary; local override/events must survive.
 def newer(r):
  data=json.loads(r.fetch().text());data['teams']['kobe']['lineup']['as_of']='2099-01-01 (test only)';r.fulfill(json=data)
 page.route('**/data/matches/2026-12-19-kobe-yokohama-fm.json',newer);page.locator('#refresh-source').click();page.wait_for_selector('.pitch-player');assert coords()==after;assert '有較新的官方來源' in page.locator('#room').inner_text()
 for width in [1024,768,600]:
  page.set_viewport_size({'width':width,'height':1024});page.locator('.pitch-controls').scroll_into_view_if_needed();page.screenshot(path=f'{OUT}/tablet-pitch-{width}.png')
  assert page.evaluate('document.documentElement.scrollWidth<=innerWidth')
  boxes=[loc.bounding_box() for loc in page.locator('.pitch-player').all()]
  for box in boxes:assert box['height']>=44
  for i,a in enumerate(boxes):
   for z in boxes[i+1:]:assert not (a['x']<z['x']+z['width'] and a['x']+a['width']>z['x'] and a['y']<z['y']+z['height'] and a['y']+a['height']>z['y']), (width,a,z)
 page.locator('#undo').click();assert coords()==before
 page.locator('#reset-open').click();page.locator('#confirm-reset').click();assert page.locator('.pitch-player').count()==0;page.locator('#undo').click();assert coords()==before
 # A distinct real fixture with no research record and no positional data keeps List and quick cards.
 index=json.load(open('data/matches/index.json'));research=json.load(open('live-room/research.json'));f=next(f for f in index['fixtures'] if f['file']=='2026-12-16-kashima-machida.json')
 def no_research(r):
  data=json.loads(r.fetch().text());data['fixtures'].pop(f['file'].removesuffix('.json'),None);r.fulfill(json=data)
 page.route('**/live-room/research.json',no_research)
 page.goto(base+'/live-room/?fixture='+f['file'].removesuffix('.json'))
 page.wait_for_selector('#view-list');assert page.locator('#view-pitch').is_disabled();assert page.locator('.pitch-player').count()==0
 page.locator('[data-player]').first.click();assert page.locator('#quick').is_visible();page.locator('#close-quick').click()
 assert not errors,errors
 print(json.dumps({'status':'pass','checks':['default List actual fixture','22 schematic slots explicitly estimated','both axes and two swaps','substitution current slot','official XI retained','tap quick card','reload','late official update protection','undo substitution','reset and undo','fixture without positions/research','1024/768/600 no page overflow and 44px targets'],'fallback_fixture':f['file'],'screenshots':os.listdir(OUT),'page_errors':errors},ensure_ascii=False))
 b.close()
server.shutdown()
