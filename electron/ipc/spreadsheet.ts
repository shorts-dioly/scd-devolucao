import { app } from 'electron'
import fs from 'fs'
import path from 'path'
import * as XLSX from 'xlsx'

const dbPath = path.join(app.getPath('userData'), 'database.xlsx')
const sheetName = 'Dados'

function ensureFile() {
  if (!fs.existsSync(dbPath)) {
    const wb = XLSX.utils.book_new()
    const ws = XLSX.utils.json_to_sheet([])
    XLSX.utils.book_append_sheet(wb, ws, sheetName)
    XLSX.writeFile(wb, dbPath)
  }
}

export function loadSpreadsheet() {
  ensureFile()
  const wb = XLSX.readFile(dbPath)
  const ws = wb.Sheets[sheetName]
  return XLSX.utils.sheet_to_json(ws)
}

export function saveSpreadsheet(data: any[]) {
  ensureFile()
  const wb = XLSX.readFile(dbPath)
  const ws = XLSX.utils.json_to_sheet(data)
  wb.Sheets[sheetName] = ws
  XLSX.writeFile(wb, dbPath)
  return true
}

export function clearSpreadsheet() {
  const wb = XLSX.utils.book_new()
  const ws = XLSX.utils.json_to_sheet([])
  XLSX.utils.book_append_sheet(wb, ws, sheetName)
  XLSX.writeFile(wb, dbPath)
  return true
}
