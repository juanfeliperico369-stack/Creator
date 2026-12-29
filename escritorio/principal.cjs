// La ventana del juego para Windows, Mac y Linux. No abre conexiones: todo sale de esta carpeta.
const{app,BrowserWindow,protocol,shell,ipcMain,Menu,session}=require('electron'),{readFile}=require('node:fs/promises'),{readFileSync,writeFileSync}=require('node:fs'),path=require('node:path');
// Un origen fijo: si cambia, se pierden las partidas guardadas.
const ORIGEN='juego://existence',INDICE=path.join(__dirname,'index.html');
protocol.registerSchemesAsPrivileged([{scheme:'juego',privileges:{standard:true,secure:true,supportFetchAPI:true}}]);
app.commandLine.appendSwitch('disable-background-networking');
app.commandLine.appendSwitch('ignore-gpu-blocklist');
let v=null;
if(!app.requestSingleInstanceLock())app.quit();else{
  app.on('second-instance',()=>{if(v){if(v.isMinimized())v.restore();v.focus()}});
  app.on('window-all-closed',()=>app.quit());
  app.whenReady().then(()=>{
    const s=session.defaultSession,memo=path.join(app.getPath('userData'),'ventana.json');
    protocol.handle('juego',async r=>new URL(r.url).pathname==='/'?new Response(await readFile(INDICE),{headers:{'content-type':'text/html; charset=utf-8'}}):new Response('',{status:404}));
    s.webRequest.onBeforeRequest((d,f)=>f({cancel:!/^(juego|data|blob|devtools):/.test(d.url)}));
    s.setPermissionRequestHandler((w,p,f)=>f(p==='fullscreen'));
    s.setSpellCheckerEnabled(false);
    let m={width:1280,height:800};try{const q=JSON.parse(readFileSync(memo,'utf8'));if(q.width>399&&q.height>399)m=q}catch{}
    if(process.platform==='darwin')Menu.setApplicationMenu(Menu.buildFromTemplate([{role:'appMenu'},{role:'editMenu'},{role:'windowMenu'}]));else Menu.setApplicationMenu(null);
    v=new BrowserWindow({width:m.width,height:m.height,minWidth:400,minHeight:500,fullscreen:!!m.llena,backgroundColor:'#131028',title:'God of the Existence',icon:path.join(__dirname,'icono.png'),show:false,webPreferences:{preload:path.join(__dirname,'puente.cjs'),contextIsolation:true,sandbox:true,nodeIntegration:false,backgroundThrottling:true}});
    v.once('ready-to-show',()=>v.show());v.on('page-title-updated',e=>e.preventDefault());
    const llenar=()=>v.setFullScreen(!v.isFullScreen());
    v.webContents.on('before-input-event',(e,i)=>{if(i.type==='keyDown'&&!i.isAutoRepeat&&(i.key==='F11'||i.key==='Enter'&&i.alt)){e.preventDefault();llenar()}});
    v.webContents.setWindowOpenHandler(({url})=>{if(/^https:\/\//.test(url))shell.openExternal(url);return{action:'deny'}});
    v.webContents.on('will-navigate',(e,u)=>{if(!u.startsWith(ORIGEN))e.preventDefault()});
    ipcMain.on('salir',()=>v.close());ipcMain.on('llenar',llenar);
    // al cerrar, primero se guarda la partida
    let listo=false;v.on('close',e=>{if(listo)return;e.preventDefault();const b=v.getNormalBounds();try{writeFileSync(memo,JSON.stringify({width:b.width,height:b.height,llena:v.isFullScreen()}))}catch{}
      const fin=()=>{if(!listo){listo=true;v.destroy()}};setTimeout(fin,4000);v.webContents.executeJavaScript('window.__juego&&__juego.guardar()').then(fin,fin)});
    v.webContents.on('render-process-gone',()=>{listo=true;v.destroy()});
    v.loadURL(ORIGEN+'/')})}
