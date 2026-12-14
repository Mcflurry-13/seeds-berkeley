# -*- coding: utf-8 -*-
from pathlib import Path
import json,base64
ROOT=Path(__file__).resolve().parent
screens=json.loads((ROOT/'screens.json').read_text())
copy=json.loads((ROOT/'ui-copy.json').read_text())
assert len({s['id'] for s in screens})==len(screens)
assert all(s['next'] in {x['id'] for x in screens} for s in screens)
assert all(s['id'] in copy for s in screens)
docs={k:(ROOT/v).read_text() for k,v in {'prd':'PRD.md','dev':'DEV_SPEC.md','source':'video-workflow-summary.md','changes':'CHANGELOG.md'}.items()}
data='const screens='+json.dumps(screens,ensure_ascii=False)+';const uiCopy='+json.dumps(copy,ensure_ascii=False)+';const docs='+json.dumps(docs,ensure_ascii=False)+';\n'
data+='const terrainPoints='+ (ROOT/'assets/terrain-points.json').read_text()+';'
data+='const campusDEM='+ (ROOT/'assets/berkeley-elevation.json').read_text()+';const campusTexture="data:image/jpeg;base64,'+base64.b64encode((ROOT/'assets/berkeley-aerial.jpg').read_bytes()).decode()+'";'
data+='const machineClips={front:"'+base64.b64encode((ROOT/'assets/machine-front.webp').read_bytes()).decode()+'",pop:"'+base64.b64encode((ROOT/'assets/machine-pop.webp').read_bytes()).decode()+'"};'
data+='const machineMeshMeta='+(ROOT/'assets/machine-mesh.json').read_text()+';const machineMesh="'+base64.b64encode((ROOT/'assets/machine-mesh.bin').read_bytes()).decode()+'";'
data+='const campusDepth='+(ROOT/'assets/photo-depth/campus.json').read_text()+';'
js=(ROOT/'src/photo-cloud.js').read_text()+'\n'+(ROOT/'src/seed-tile-data.js').read_text()+'\n'+(ROOT/'src/seed-tile.js').read_text()+'\n'+(ROOT/'src/seasons.js').read_text()+'\n'+(ROOT/'src/collection.js').read_text()+'\n'+(ROOT/'src/machine.js').read_text()+'\n'+(ROOT/'src/campus.js').read_text()+'\n'+(ROOT/'src/archive.js').read_text()+'\n'+(ROOT/'src/terrain.js').read_text()+'\n'+(ROOT/'src/field-states.js').read_text()+'\n'+(ROOT/'src/journey.js').read_text()+'\n'+(ROOT/'src/app.js').read_text()
css=(ROOT/'src/styles.css').read_text()+'\n'+(ROOT/'src/visual-v02.css').read_text()
html=(ROOT/'src/template.html').read_text().replace('__CSS__',css).replace('__DATA__',data.replace('</','<\\/')).replace('__JS__',js)
(ROOT/'index.html').write_text(html)
md='# Screen specifications / 页面规格\n\nGenerated from screens.json. Edit screens.json, not this file.\n\n'
for lang in ['zh','en']:
 md+='## '+('中文' if lang=='zh' else 'English')+'\n\n'
 for s in screens:
  md+='### '+s['id']+' / '+s[lang]+' / '+s['requirement']+'\n\n'
  for key in ['entry','hierarchy','cta','exception']:md+='- **'+key+'**: '+s[key+'_'+lang]+'\n'
  md+='- **next**: '+s['next']+'\n\n'
(ROOT/'screen-specs.md').write_text(md)
print('Built index.html and screen-specs.md:',len(screens),'screens')

mobile=html.replace('<html lang="zh-CN">','<html lang="en" class="mobile">').replace('initial-scale=1','initial-scale=1,viewport-fit=cover')
mobile=mobile.replace(css,css.replace('#phone>',':is(#phone,.mobile-scroll)>'))
mobile=mobile[:mobile.index('<title>')]+'<title>Seeds · Berkeley</title>'+mobile[mobile.index('</title>')+8:]
appmeta='<meta name="mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-status-bar-style" content="default"><meta name="apple-mobile-web-app-title" content="Seeds"><meta name="theme-color" content="#ffffff"><link rel="apple-touch-icon" href="assets/seeds-180.png">'
(ROOT/'mobile.html').write_text(mobile.replace('</head>',appmeta+'<link rel="manifest" href="assets/mobile.webmanifest"></head>'))

# Presentation shares the live prototype but omits the review panels and documents.
head=mobile.split('<title>',1)[0].replace('class="mobile"','class="present"')
head+=appmeta.replace('content="Seeds"','content="Seeds Demo"')+'<link rel="manifest" href="assets/presentation.webmanifest">'
shell='''<title>Seeds · Presentation</title><style>'''+css+(ROOT/'src/presentation.css').read_text()+'''</style></head>
<body><main><aside id="nav" aria-label="Demo steps"></aside>
<section class="stage" id="stage"><div class="phone" id="phone"></div>
<button id="expand" aria-label="Full screen" hidden><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 3H3v6m12-6h6v6M3 15v6h6m6 0h6v-6"/></svg></button></section></main><script>'''
steps=[{k:s[k] for k in ('id','en','next','requirement','cta_en','exception_en')} for s in screens]
demo='const screens='+json.dumps(steps)+';const uiCopy='+json.dumps(copy,ensure_ascii=False)+';\nconst terrainPoints='+data.split('const terrainPoints=',1)[1]
(ROOT/'presentation.html').write_text(head+shell+demo.replace('</','<\\/')+js+'\n'+(ROOT/'src/presentation.js').read_text()+'</script></body></html>')
