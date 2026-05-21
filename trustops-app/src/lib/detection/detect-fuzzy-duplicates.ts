import { Invoice } from '../../types/invoice';
import { Alert } from '../../types/alert';

export function detectFuzzyDuplicates(invoices: Invoice[]): Alert[] {
  const alerts: Alert[] = [];
  const seen = new Map<string, Invoice[]>();

  // Group invoices by proveedor + monto (ignoring numero_factura)
  for (const invoice of invoices) {
    const key = `${invoice.proveedor}|${invoice.monto}`;
    
    if (!seen.has(key)) {
      seen.set(key, []);
    }
    seen.get(key)!.push(invoice);
  }

  // Find potential duplicates (same provider and amount, different invoice numbers)
  for (const [key, group] of seen.entries()) {
    if (group.length > 1) {
      // Check if invoice numbers are actually different
      const uniqueInvoiceNumbers = new Set(group.map(inv => inv.numero_factura));
      
      if (uniqueInvoiceNumbers.size > 1) {
        const firstInvoice = group[0];
        const invoiceNumbers = Array.from(uniqueInvoiceNumbers).join(', ');
        
        alerts.push({
          id: `DUP-FUZZY-${key}`,
          tipo: 'DUPLICADO_FUZZY',
          nivel_riesgo: 'ALTO',
          proveedor: firstInvoice.proveedor,
          monto: firstInvoice.monto * group.length,
          titulo: `Posible duplicado: mismo monto y proveedor`,
          explicacion: `Se encontraron ${group.length} facturas del proveedor ${firstInvoice.proveedor} con el mismo monto ($${firstInvoice.monto.toLocaleString()}) pero diferentes números de factura (${invoiceNumbers}). Esto podría indicar facturas duplicadas con números modificados.`,
          evidencia: group,
          recomendacion: 'Revisar con el proveedor si se trata de facturas legítimas o duplicados. Verificar las fechas y conceptos de cada factura. Confirmar que los servicios/productos fueron entregados múltiples veces.'
        });
      }
    }
  }

  return alerts;
}

// Made with Bob
