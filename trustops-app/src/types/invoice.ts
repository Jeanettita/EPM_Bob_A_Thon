export interface Invoice {
  numero_factura: string;
  proveedor: string;
  monto: number;
  fecha: string; // ISO date string (YYYY-MM-DD)
  orden_de_compra: string | null;
}

export interface InvoiceRow {
  numero_factura: string;
  proveedor: string;
  monto: string;
  fecha: string;
  orden_de_compra: string;
}

// Made with Bob
