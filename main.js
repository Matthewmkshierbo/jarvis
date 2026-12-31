const { app, BrowserWindow, ipcMain, safeStorage, shell, Notification, systemPreferences } = require('electron');
const path = require('node:path');
const fs = require('node:fs');
const os = require('node:os');
let win;
const dataDir = app.getPath('userData');
const keyFile = path.join(dataDir, 'api-key.bin');
function readKey() {
  try { const b = fs.readFileSync(keyFile); return safeStorage.isEncryptionAvailable() ? safeStorage.decryptString(b) : ''; } catch { return ''; }
}
function saveKey(key) {
  if (!safeStorage.isEncryptionAvailable()) throw new Error('Secure credential storage is unavailable on this computer.');
  fs.mkdirSync(dataDir, {recursive:true}); fs.writeFileSync(keyFile, safeStorage.encryptString(String(key)));
}
function createWindow() {
  win = new BrowserWindow({width:1440,height:920,minWidth:980,minHeight:680,backgroundColor:'#050b16',title:'JARVIS AI',show:false,webPreferences:{preload:path.join(__dirname,'preload.js'),contextIsolation:true,nodeIntegration:false,sandbox:true}});
  win.loadFile(path.join(__dirname,'renderer','index.html'));
  win.once('ready-to-show',()=>win.show());
}
app.whenReady().then(()=>{createWindow(); app.on('activate',()=>{if(!BrowserWindow.getAllWindows().length)createWindow();});});
app.on('window-all-closed',()=>{if(process.platform!=='darwin')app.quit();});
ipcMain.handle('app:window',(_,action)=>{if(!win)return false;if(action==='minimize')win.minimize();if(action==='maximize')win.isMaximized()?win.unmaximize():win.maximize();if(action==='close')win.close();if(action==='fullscreen')win.setFullScreen(!win.isFullScreen());return true;});
ipcMain.handle('settings:get',()=>({hasApiKey:!!readKey(),secureStorage:safeStorage.isEncryptionAvailable()}));
ipcMain.handle('settings:saveKey',(_,key)=>{saveKey(key);return {ok:true};});
ipcMain.handle('assistant:chat',async(_,messages)=>{
 const key=readKey(); if(!key) throw new Error('Add your API key in Settings first.');
 const response=await fetch('https://api.openai.com/v1/chat/completions',{method:'POST',headers:{'Authorization':'Bearer '+key,'Content-Type':'application/json'},body:JSON.stringify({model:'gpt-4o-mini',messages:messages.slice(-20),temperature:0.7})});
 const data=await response.json(); if(!response.ok) throw new Error(data.error?.message||'AI request failed.');
 return data.choices?.[0]?.message?.content||'I could not generate a response.';
});
ipcMain.handle('system:info',()=>({platform:process.platform,release:os.release(),arch:os.arch(),cpus:os.cpus().length,memoryGB:Math.round(os.totalmem()/1024**3),hostname:os.hostname()}));
ipcMain.handle('system:openApp',async(_,name)=>{
 const apps={notepad:'notepad.exe',calculator:'calc.exe',paint:'mspaint.exe',explorer:'explorer.exe'};
 if(!apps[name])throw new Error('This application is not on the approved list.');
 const {spawn}=require('node:child_process'); spawn(apps[name],[],{detached:true,stdio:'ignore'}).unref(); return true;
});
ipcMain.handle('system:notify',(_,title,body)=>{if(Notification.isSupported())new Notification({title:String(title).slice(0,80),body:String(body).slice(0,240)}).show();return true;});
ipcMain.handle('web:search',async(_,query)=>{const url='https://www.google.com/search?q='+encodeURIComponent(String(query).slice(0,300));await shell.openExternal(url);return true;});
