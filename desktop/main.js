const {app,BrowserWindow}=require('electron'),http=require('http'),fs=require('fs'),path=require('path');
const root=path.join(__dirname,'web'),types={'.html':'text/html; charset=utf-8','.js':'text/javascript','.json':'application/json','.jpg':'image/jpeg','.png':'image/png'};
const PORT=47321;
if(!app.requestSingleInstanceLock())app.quit();else app.whenReady().then(()=>{
 http.createServer((q,r)=>{let f=path.join(root,decodeURIComponent(q.url.split('?')[0]));if(!f.startsWith(root)){r.writeHead(403);return r.end()}if(f===root||f===root+path.sep)f=path.join(root,'index.html');
  fs.readFile(f,(e,d)=>{if(e){r.writeHead(404);return r.end()}r.writeHead(200,{'Content-Type':types[path.extname(f)]||'application/octet-stream'});r.end(d)})}).listen(PORT,'127.0.0.1',()=>{
  const w=new BrowserWindow({width:1280,height:720,autoHideMenuBar:true,title:'Sandstorm'});w.maximize();w.loadURL('http://127.0.0.1:'+PORT+'/index.html')});
});
app.on('window-all-closed',()=>app.quit());
