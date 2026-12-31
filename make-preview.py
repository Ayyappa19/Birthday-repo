import re, pathlib, base64, mimetypes, sys
root=pathlib.Path(__file__).parent
dist=root/'dist'
opening=root/'public/opening'
def uri(p):
 typ=mimetypes.guess_type(p.name)[0] or 'application/octet-stream'
 return 'data:'+typ+';base64,'+base64.b64encode(p.read_bytes()).decode()
def safe_script(x): return re.sub(r'</script',r'<\\/script',x,flags=re.I)
# Embed the original Shizu-ka document and all of its local CSS, JS and images.
shizu=(opening/'index.html').read_text()
shizu=re.sub(r'<link rel="stylesheet" href="(css/[^"]+)">',lambda m:'<style>'+ (opening/m[1]).read_text()+'</style>',shizu)
shizu=re.sub(r'<script src="([^"]+)"></script>',lambda m:'<script>'+safe_script((opening/m[1]).read_text())+'</script>',shizu)
for p in (opening/'assets/images').glob('*'):
 shizu=shizu.replace('assets/images/'+p.name,uri(p))
# Replace every fixed public reference with its exact source image.
js=next((dist/'assets').glob('*.js')).read_text()
css=next((dist/'assets').glob('*.css')).read_text()
for p in (root/'public/stickers').glob('*'):
 u=uri(p)
 js=js.replace('/stickers/'+p.name,u)
 css=css.replace('/stickers/'+p.name,u)
# Keep original external font declarations. Make the HTML independent of all other assets.
# The original fonts load when internet is available; local font fallbacks remain intact.
encoded=base64.b64encode(shizu.encode()).decode()
out='''<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><meta name="robots" content="noindex"><title>A surprise for you — actual repository preview</title><style>'''+css+'''</style></head><body><div id="root"></div><script>window.__SHIZU_DOC=new TextDecoder().decode(Uint8Array.from(atob("'''+encoded+'''"),c=>c.charCodeAt(0)));</script><script type="module">'''+safe_script(js)+'''</script></body></html>'''
pathlib.Path(sys.argv[1] if len(sys.argv)>1 else 'Integrated-Birthday-Preview.html').write_text(out)
print('Preview HTML bytes:',len(out.encode()))
