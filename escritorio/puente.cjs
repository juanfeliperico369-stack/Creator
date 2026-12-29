const{contextBridge,ipcRenderer}=require('electron');
contextBridge.exposeInMainWorld('Puente',{salir:()=>ipcRenderer.send('salir'),llenar:()=>ipcRenderer.send('llenar')});
