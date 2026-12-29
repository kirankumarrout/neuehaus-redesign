from playwright.sync_api import sync_playwright
from pathlib import Path
with sync_playwright() as pw:
 for engine in [pw.firefox,pw.webkit]:

  b=engine.launch()
  p=b.new_page(viewport={'width':390,'height':844},reduced_motion='reduce')
  p.route('**/building.js*',lambda route:route.abort())
  errors=[]
  p.on('pageerror',lambda e:errors.append(str(e)))
  p.set_default_timeout(6000)
  for f in Path('dist').rglob('index.html'):
   url=str(f.relative_to('dist'))[:-10]
   p.goto('http://127.0.0.1:3000/'+url)
   p.evaluate('document.fonts.ready')
   assert p.evaluate('document.documentElement.scrollWidth<=innerWidth'),url
  p.goto('http://127.0.0.1:3000/')
  p.get_by_role('button',name='Next film').click()
  assert p.locator('.filmTitle h1').inner_text()=='The courtyard'
  p.get_by_role('button',name='Menu',exact=True).click()
  p.locator('#menuBody').get_by_role('link',name='Our work').click()
  p.get_by_role('button',name='Interiors',exact=True).click()
  assert p.locator('.photoGrid button:visible').count()==3
  p.locator('.photoGrid button').first.click()
  assert p.locator('#lightbox').is_visible()
  p.keyboard.press('Escape')
  services={'engineering':'Engineering and Structures','furniture':'Furniture and Product Design','landscape':'Urban and Landscapes'}
  for slug,title in services.items():
   p.goto('http://127.0.0.1:3000/#services')
   card=p.locator(f'#services [data-page="{slug}"]')
   assert card.locator('h3').text_content()==title
   assert card.locator('h3').evaluate("""heading=>{
    const bounds=heading.parentElement.getBoundingClientRect(), label=heading.getBoundingClientRect();
    return label.left>=bounds.left && label.right<=bounds.right && label.top>=bounds.top && label.bottom<=bounds.bottom
   }""")
   card.click()
   assert p.locator('#subpage h1').text_content()==title
   assert p.evaluate('document.documentElement.scrollWidth<=innerWidth')
   p.goto('http://127.0.0.1:3000/contact/?service='+slug)
   assert p.locator('select[name=service]').input_value()==title
  p.goto('http://127.0.0.1:3000/work/')
  p.click('[data-filter=Interiors]')
  assert p.locator('.print:visible').count()==3
  assert not errors,errors
  print(engine.name,'passed')
  b.close()
