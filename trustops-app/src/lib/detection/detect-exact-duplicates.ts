import { Invoice } from '../../types/invoice';
import { Alert } from '../../types/alert';

export function detectExactDuplicates(invoices: Invoice[]): Alert[] {
  const alerts: Alert[] = [];
  const seen = new Map<string, Invoice[]>();

  // Group invoices by unique key (numero_factura + proveedor + monto)
  for (const invoice of invoices) {
    const key = `${invoice.numero_factura}|${invoice.proveedor}|${invoice.monto}`;
    
    if (!seen.has(key)) {
      seen.set(key, []);
    }
    seen.get(key)!.push(invoice);
  }

  // Find duplicates (groups with more than 1 invoice)
  for (const [key, group] of seen.entries()) {
    if (group.length > 1) {
      const firstInvoice = group[0];
      
      alerts.push({
        id: `DUP-EXACT-${key}`,
        tipo: 'DUPLICADO_EXACTO',
        nivel_riesgo: 'CRÍTICO',
        proveedor: firstInvoice.proveedor,
        monto: firstInvoice.monto * group.length,
        titulo: `Factura duplicada detectada: ${firstInvoice.numero_factura}`,
        explicacion: `Se encontraron ${group.length} facturas idénticas con el mismo número de factura (${firstInvoice.numero_factura}), proveedor (${firstInvoice.proveedor}) y monto ($${firstInvoice.monto.toLocaleString()}). Esto indica un posible error de procesamiento o intento de fraude.`,
        evidencia: group,
        recomendacion: 'Verificar inmediatamente con el departamento de cuentas por pagar. Revisar si el pago ya fue procesado. Contactar al proveedor para confirmar la validez de las facturas.'
      });
    }
  }

  return alerts;
}

// Made with Bob
