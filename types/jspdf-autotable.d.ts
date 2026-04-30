import { jsPDF } from 'jspdf'

declare module 'jspdf-autotable' {
  export interface AutoTableOptions {
    startY?: number
    head?: any[][]
    body?: any[][]
    theme?: 'striped' | 'grid' | 'plain'
    headStyles?: {
      fillColor?: number[]
      textColor?: number | number[]
      fontStyle?: string
    }
    styles?: {
      fontSize?: number
      cellPadding?: number
    }
    columnStyles?: {
      [key: number]: {
        cellWidth?: number | 'auto' | 'wrap'
      }
    }
  }
  
  export default function autoTable(doc: jsPDF, options: AutoTableOptions): void
}

declare module 'jspdf' {
  interface jsPDF {
    autoTable: (options: import('jspdf-autotable').AutoTableOptions) => jsPDF
    lastAutoTable: {
      finalY: number
    }
  }
}
