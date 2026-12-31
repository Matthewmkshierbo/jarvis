const {contextBridge,ipcRenderer}=require('electron');
contextBridge.exposeInMainWorld('jarvis',{
 chat:messages=>ipcRenderer.invoke('assistant:chat',messages),
 getSettings:()=>ipcRenderer.invoke('settings:get'),
 saveApiKey:key=>ipcRenderer.invoke('settings:saveKey',key),
 systemInfo:()=>ipcRenderer.invoke('system:info'),
 openApp:name=>ipcRenderer.invoke('system:openApp',name),
 notify:(title,body)=>ipcRenderer.invoke('system:notify',title,body),
 search:query=>ipcRenderer.invoke('web:search',query),
 window:action=>ipcRenderer.invoke('app:window',action)
});