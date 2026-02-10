import { app } from 'electron'
import fs from 'fs'
import path from 'path'
import PDFDocument from 'pdfkit'

export function generatePdfReport(data: any[]) {
  const filePath = path.join(
    app.getPath('documents'),
    'relatorio-diretoria.pdf'
  )

  const doc = new PDFDocument({
    margin: 50,
    size: 'A4'
  })

  doc.pipe(fs.createWriteStream(filePath))

  // Capa
  doc.fontSize(22).text('Relatório Executivo', {
    align: 'center'
  })
  doc.moveDown()

  doc.fontSize(12).text(
    `Gerado em: ${new Date().toLocaleDateString()}`,
    { align: 'center' }
  )

  doc.addPage()

  // Conteúdo
  doc.fontSize(16).text('Dados Consolidados', {
    underline: true
  })
  doc.moveDown()

  data.forEach((row, index) => {
    doc.fontSize(12).text(`Registro ${index + 1}`, {
      bold: true
    })

    Object.entries(row).forEach(([key, value]) => {
      doc.text(`${key}: ${value}`)
    })

    doc.moveDown()
  })

  doc.end()
  return filePath
}
