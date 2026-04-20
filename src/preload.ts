import { contextBridge, ipcRenderer } from 'electron';

contextBridge.exposeInMainWorld('api', {
  increment: () => ipcRenderer.invoke('increment'),
  decrement: () => ipcRenderer.invoke('decrement'),
  reset: () => ipcRenderer.invoke('reset')
});