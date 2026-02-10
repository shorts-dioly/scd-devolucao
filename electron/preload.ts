import { contextBridge, ipcRenderer } from 'electron'

contextBridge.exposeInMainWorld('api', {
  loadDatabase: () => ipcRenderer.invoke('db:load'),
  saveDatabase: (data: any[]) => ipcRenderer.invoke('db:save', data),
  clearDatabase: () => ipcRenderer.invoke('db:clear'),
  generatePdf: (data: any[]) => ipcRenderer.invoke('report:pdf', data)
})
