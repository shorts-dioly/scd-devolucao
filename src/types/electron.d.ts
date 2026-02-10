export {}

declare global {
  interface Window {
    api: {
      loadDatabase: () => Promise<any[]>
      saveDatabase: (data: any[]) => Promise<void>
      clearDatabase: () => Promise<void>
      generatePdf: (data: any[]) => Promise<string>
    }
  }
}
