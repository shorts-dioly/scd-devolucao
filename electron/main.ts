import { app, BrowserWindow, ipcMain } from 'electron'
import path from 'path'

import {
  loadSpreadsheet,
  saveSpreadsheet,
  clearSpreadsheet
} from './ipc/spreadsheet'

import { generatePdfReport } from './ipc/reportPdf'

let mainWindow: BrowserWindow | null = null

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1200,
    height: 800,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js')
    }
  })

  mainWindow.loadURL('http://localhost:5173')
}

ipcMain.handle('db:load', loadSpreadsheet)
ipcMain.handle('db:save', (_event, data) => saveSpreadsheet(data))
ipcMain.handle('db:clear', clearSpreadsheet)

ipcMain.handle('report:pdf', (_event, data) =>
  generatePdfReport(data)
)

app.whenReady().then(createWindow)

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit()
  }
})
