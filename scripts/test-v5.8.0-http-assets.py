from pathlib import Path
import http.server,threading,urllib.request,json,hashlib,io,concurrent.futures,subprocess,re
from PIL import Image
root=Path(__file__).resolve().parent.parent
class Handler(http.server.SimpleHTTPRequestHandler):
 def __init__(self,*args,**kwargs):super().__init__(*args,directory=str(root.parent),**kwargs)
 def log_message(self,*args):pass
server=http.server.ThreadingHTTPServer(('127.0.0.1',0),Handler)
thread=threading.Thread(target=server.serve_forever,daemon=True);thread.start()
base=f'http://127.0.0.1:{server.server_port}/{root.name}/'
assets=json.loads((root/'build/external-assets.json').read_text())['assets']
styles=json.loads((root/'build/external-styles.json').read_text())['styles']
modules=json.loads((root/'build/standalone-modules.json').read_text())['modules']
paths=['index.html']+modules+[s['path'] for s in styles]+[a['path'] for a in assets]
def request(p):
 with urllib.request.urlopen(base+p,timeout=20) as r:
  b=r.read();assert r.status==200
  assert b==(root/p).read_bytes(),p+' HTTP bytes 不符'
  return p,b,r.headers.get_content_type()
try:
 with concurrent.futures.ThreadPoolExecutor(max_workers=8) as pool:results=list(pool.map(request,paths))
 class RootHandler(http.server.SimpleHTTPRequestHandler):
  def __init__(self,*args,**kwargs):super().__init__(*args,directory=str(root),**kwargs)
  def log_message(self,*args):pass
 root_server=http.server.ThreadingHTTPServer(('127.0.0.1',0),RootHandler)
 root_thread=threading.Thread(target=root_server.serve_forever,daemon=True);root_thread.start()
 root_base=f'http://127.0.0.1:{root_server.server_port}/'
 try:
  for p in paths:
   with urllib.request.urlopen(root_base+p,timeout=20) as r:assert r.status==200 and r.read()==(root/p).read_bytes()
  for sty in styles:
   for m in re.finditer(r'url\(\s*["\']?([^\s"\')]+)["\']?\s*\)',(root/sty['path']).read_text()):
    with urllib.request.urlopen(urllib.parse.urljoin(root_base+sty['path'],m[1]),timeout=20) as r:assert r.status==200; r.read()
 finally:root_server.shutdown();root_server.server_close()
 images=0;audio=0
 for p,b,mime in results:
  entry=next((a for a in assets if a['path']==p),None)
  if entry is None:continue
  assert mime.replace('audio/x-wav','audio/wav')==entry['mime'],(p,mime,entry['mime'])
  if mime.startswith('image/'):
   if mime=='image/svg+xml':
    import os
    code="const sharp=require(process.env.CODEX_PRIMARY_RUNTIME_NODE_MODULES+'/sharp');sharp(process.argv[1]).png().toBuffer().then(b=>process.stdout.write(b)).catch(e=>{console.error(e);process.exit(1)});"
    r=subprocess.run(['node','-e',code,str(root/p)],capture_output=True,timeout=20)
    assert r.returncode==0,(p,r.stderr.decode());b=r.stdout
   im=Image.open(io.BytesIO(b));im.load();assert im.width>0 and im.height>0;images+=1
  else:
   r=subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','json',str(root/p)],capture_output=True,text=True,timeout=20)
   assert r.returncode==0,(p,r.stderr)
   assert float(json.loads(r.stdout)['format']['duration'])>0;audio+=1
 for s in styles:
  text=(root/s['path']).read_text()
  for m in re.finditer(r'url\(\s*["\']?([^\s"\')]+)["\']?\s*\)',text):
   url=urllib.parse.urljoin(base+s['path'],m[1])
   with urllib.request.urlopen(url,timeout=20) as r:assert r.status==200; r.read()
 report={'結果':'通過','HTTP方式':'本機 HTTP 伺服器、網站根目錄與子目錄相對路徑','HTTP檔案數':len(results)*2,'圖片完整解碼':images,'音訊metadata解碼':audio,'實際瀏覽器畫面':'未測試：沒有可用的瀏覽器執行檔','Android／Termux實機':'未測試'}
 
 print(json.dumps(report,ensure_ascii=False))
finally:server.shutdown();server.server_close()
