const path=require('path');const {spawn}=require('child_process');const http=require('http');const fs=require('fs');
exports.start=async function(htmlPath,port,dbg,viewport){
 const isDir=fs.existsSync(htmlPath)&&fs.statSync(htmlPath).isDirectory();const MT={'.html':'text/html','.js':'text/javascript','.json':'application/json','.png':'image/png','.txt':'text/plain','.webmanifest':'application/manifest+json','.xml':'text/xml'};
 const srv=http.createServer((q,r)=>{if(isDir){const u=q.url.split('?')[0];const f=path.join(htmlPath,u==='/'?'index.html':u);if(f.startsWith(htmlPath)&&fs.existsSync(f)&&fs.statSync(f).isFile()){r.setHeader('content-type',MT[path.extname(f)]||'application/octet-stream');r.end(fs.readFileSync(f))}else{r.statusCode=404;r.end('no')}return}if(q.url==='/'||q.url.startsWith('/?')){r.setHeader('content-type','text/html');r.end(fs.readFileSync(htmlPath))}else if(q.url.startsWith('/pro-keys.json')&&process.env.KEYS_FILE&&fs.existsSync(process.env.KEYS_FILE)){r.setHeader('content-type','application/json');r.end(fs.readFileSync(process.env.KEYS_FILE))}else{r.statusCode=404;r.end('no')}}).listen(port);
 const dir='/tmp/prof'+port;fs.rmSync(dir,{recursive:true,force:true});
 const ch=spawn('google-chrome',['--headless=new','--no-sandbox','--remote-debugging-port='+dbg,'--user-data-dir='+dir,'--disable-gpu','--enable-precise-memory-info','--disable-background-timer-throttling','--disable-backgrounding-occluded-windows','--disable-renderer-backgrounding','--disable-features=CalculateNativeWinOcclusion','--js-flags=--expose-gc','about:blank'],{stdio:'ignore'});
 const sleep=ms=>new Promise(r=>setTimeout(r,ms));
 let tg;for(let i=0;i<40;i++){try{tg=await (await fetch('http://127.0.0.1:'+dbg+'/json')).json();if(tg.length)break}catch(e){}await sleep(300)}
 const ws=new WebSocket(tg.find(t=>t.type==='page').webSocketDebuggerUrl);await new Promise(r=>ws.onopen=r);
 let id=0;const pend={};const logs=[],reqs=[];
 ws.onmessage=m=>{const d=JSON.parse(m.data);if(d.id&&pend[d.id])pend[d.id](d);else if(d.method==='Runtime.exceptionThrown')logs.push('EXC '+((d.params.exceptionDetails.exception&&d.params.exceptionDetails.exception.description)||d.params.exceptionDetails.text));else if(d.method==='Runtime.consoleAPICalled')logs.push('LOG '+d.params.args.map(a=>a.value).join(' '));else if(d.method==='Network.requestWillBeSent')reqs.push(d.params.request.url);else if(d.method==='Log.entryAdded')logs.push('LOGENTRY '+d.params.entry.text.slice(0,160));else if(d.method==='Page.javascriptDialogOpening'){logs.push('DIALOG '+d.params.message);send('Page.handleJavaScriptDialog',{accept:true})}};
 const send=(method,params={})=>new Promise(r=>{const i=++id;pend[i]=r;ws.send(JSON.stringify({id:i,method,params}))});
 const ev=async(expr)=>{const r=await send('Runtime.evaluate',{expression:expr,awaitPromise:true,returnByValue:true});if(r.result.exceptionDetails)return 'ERR '+JSON.stringify((r.result.exceptionDetails.exception&&r.result.exceptionDetails.exception.description)||r.result.exceptionDetails.text);return r.result.result.value};
 const waitFor=async(expr,ms=30000)=>{const t0=Date.now();while(Date.now()-t0<ms){const v=await ev(expr);if(v&&!String(v).startsWith('ERR'))return v;await sleep(150)}return false};
 await send('Runtime.enable');await send('Page.enable');await send('Network.enable');await send('Log.enable');await send('DOM.enable');
 if(viewport)await send('Emulation.setDeviceMetricsOverride',{width:viewport[0],height:viewport[1],deviceScaleFactor:2,mobile:true});
 const setFiles=async(sel,paths)=>{const doc=await send('DOM.getDocument');const n=await send('DOM.querySelector',{nodeId:doc.result.root.nodeId,selector:sel});await send('DOM.setFileInputFiles',{nodeId:n.result.nodeId,files:paths})};
 const shot=async(f)=>{const r=await send('Page.captureScreenshot');fs.writeFileSync(f,Buffer.from(r.result.data,'base64'))};
 return {send,ev,waitFor,sleep,logs,reqs,setFiles,shot,close:()=>{ch.kill();srv.close()}};
};
