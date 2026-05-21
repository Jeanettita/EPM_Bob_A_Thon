import Papa from 'papaparse';
import { Invoice, InvoiceRow } from '../../types/invoice';

export interface ParseResult {
  success: boolean;
  data?: Invoice[];
  error?: string;
}

const REQUIRED_COLUMNS = [
  'numero_factura',
  'proveedor',
  'monto',
  'fecha',
  'orden_de_compra'
];

export function parseCSV(file: File): Promise<ParseResult> {
  return new Promise((resolve) => {
    Papa.parse<InvoiceRow>(file, {
      header: true,
      skipEmptyLines: true,
      complete: (results) => {
        try {
          // Validate columns
          if (results.data.length === 0) {
            resolve({
              success: false,
              error: 'El archivo CSV está vacío'
            });
            return;
          }

          const headers = Object.keys(results.data[0]);
          const missingColumns = REQUIRED_COLUMNS.filter(
            col => !headers.includes(col)
          );

          if (missingColumns.length > 0) {
            resolve({
              success: false,
              error: `Columnas faltantes en el CSV: ${missingColumns.join(', ')}`
            });
            return;
          }

          // Parse and normalize data
          const invoices: Invoice[] = [];
          const errors: string[] = [];

          for (let i = 0; i < results.data.length; i++) {
            const row = results.data[i];
            const rowNum = i + 2; // +2 because of header and 0-index

            try {
              const monto = parseFloat(row.monto);
              
              if (isNaN(monto)) {
                errors.push(`Fila ${rowNum}: monto inválido "${row.monto}"`);
                continue;
              }

              // Validate date format (basic check)
              const dateRegex = /^\d{4}-\d{2}-\d{2}$/;
              if (!dateRegex.test(row.fecha)) {
                errors.push(`Fila ${rowNum}: fecha inválida "${row.fecha}" (use formato YYYY-MM-DD)`);
                continue;
              }

              invoices.push({
                numero_factura: row.numero_factura.trim(),
                proveedor: row.proveedor.trim(),
                monto: monto,
                fecha: row.fecha.trim(),
                orden_de_compra: row.orden_de_compra?.trim() || null
              });
            } catch (error) {
              errors.push(`Fila ${rowNum}: error al procesar - ${error}`);
            }
          }

          if (errors.length > 0 && invoices.length === 0) {
            resolve({
              success: false,
              error: `Errores al procesar el CSV:\n${errors.join('\n')}`
            });
            return;
          }

          resolve({
            success: true,
            data: invoices
          });
        } catch (error) {
          resolve({
            success: false,
            error: `Error al procesar el archivo: ${error}`
          });
        }
      },
      error: (error) => {
        resolve({
          success: false,
          error: `Error al leer el archivo: ${error.message}`
        });
      }
    });
  });
}

export async function loadDemoData(): Promise<ParseResult> {
  try {
    const response = await fetch('/sample-data/invoices-demo.csv');
    
    if (!response.ok) {
      return {
        success: false,
        error: 'No se pudo cargar el archivo de datos de ejemplo'
      };
    }

    const blob = await response.blob();
    const file = new File([blob], 'invoices-demo.csv', { type: 'text/csv' });
    
    return parseCSV(file);
  } catch (error) {
    return {
      success: false,
      error: `Error al cargar datos de ejemplo: ${error}`
    };
  }
}

// Made with Bob
