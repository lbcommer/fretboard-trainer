# Encontrar con la guitarra en WebKitGTK, que comparte motor con Safari (no es Safari de iOS).
# Uso: xvfb-run -a dbus-run-session /usr/bin/python3.12 tests/webkit.py inject|mock
#   inject: notas de guitarra inyectadas · mock: el getUserMedia de verdad, con un tono de prueba
# Requiere: apt-get install -y webkit2gtk-driver xvfb gir1.2-webkit2-4.1 gstreamer1.0-plugins-good gstreamer1.0-plugins-bad
import os,gi,sys,json,threading,http.server,re
gi.require_version('Gtk','3.0');gi.require_version('WebKit2','4.1')
from gi.repository import Gtk,WebKit2,GLib
D=os.path.dirname(os.path.abspath(__file__))
html=open(D+'/../index.html','rb').read()
class H(http.server.BaseHTTPRequestHandler):
    def do_GET(s):s.send_response(200);s.send_header('content-type','text/html');s.end_headers();s.wfile.write(html)
    def log_message(s,*a):pass
sv=http.server.HTTPServer(('localhost',0),H);threading.Thread(target=sv.serve_forever,daemon=True).start()
mode=sys.argv[1]
st=WebKit2.Settings();st.set_enable_media_stream(True);st.set_enable_mock_capture_devices(True);st.set_enable_write_console_messages_to_stdout(True)
pre="localStorage.setItem('diapason-v1',JSON.stringify({v:4,mic:true,strings:[5],fr:[3],mode:'find'}));window.onerror=(m)=>console.log('ERRJS '+m);window.onunhandledrejection=e=>console.log('RECH '+e.reason);"
if mode=='inject':
    e=open(D+'/e2e.js').read();i=e.index('const init=()=>{')+len('const init=()=>{');j=e.index('\n};\nlet fails');pre+="(()=>{"+e[i:j]+"})();"
    lib=open(D+'/sonidos/electric_guitar_clean.js').read();b={n:re.search(r'"%s": "data:audio/mp3;base64,([^"]+)"'%n,lib)[1] for n in('C3','D3')}
    pre+="window.__b=%s;"%json.dumps(b)
cm=WebKit2.UserContentManager();cm.add_script(WebKit2.UserScript(pre,WebKit2.UserContentInjectedFrames.TOP_FRAME,WebKit2.UserScriptInjectionTime.START,None,None))
v=WebKit2.WebView(user_content_manager=cm,settings=st)
v.connect('permission-request',lambda w,r:(print('permiso pedido',type(r).__name__),r.allow(),True)[2])
w=Gtk.Window();w.set_default_size(390,844);w.add(v);w.show_all()
js=lambda s:v.evaluate_javascript(s,-1,None,None,None,None)
rep="console.log(%s+' | '+document.querySelector('#stats').textContent+' | '+document.querySelector('#micT').textContent+' | nivel '+document.querySelector('#mic .lv i').style.transform+' | '+document.querySelector('#prompt').innerText.replace(/\\n/g,' / '));"
if mode=='inject':
    plan=[(1500,"console.log(navigator.userAgent,'audioSession' in navigator);document.querySelector('#start').click()"),(2500,rep%"'inicio'"),(2600,"__pluck(__b.C3)"),(3100,rep%"'C3'"),(4300,rep%"'sigue sonando'"),(4400,"__pluck(__b.D3)"),(4900,rep%"'D3 (mal)'"),(5300,"__pluck(__b.C3)"),(6400,rep%"'corregida'"),(6500,"document.querySelector('#back').click()"),(6700,"console.log('pistas '+__t.tracks.map(t=>t.readyState))")]
else:
    plan=[(1500,"document.querySelector('#start').click()")]+[(2000+500*i,rep%"'mock'") for i in range(8)]
for t,s in plan:GLib.timeout_add(t,lambda s=s:(js(s),False)[1])
GLib.timeout_add(8000,Gtk.main_quit)
v.load_uri('http://localhost:%d/'%sv.server_port);Gtk.main()
