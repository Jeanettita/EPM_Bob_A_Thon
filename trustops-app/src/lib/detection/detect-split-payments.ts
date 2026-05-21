import { Invoice } from '../../types/invoice';
import { Alert } from '../../types/alert';

const APPROVAL_THRESHOLD = 5000;
const DAYS_WINDOW = 5;
const MIN_PAYMENTS = 3;

export function detectSplitPayments(invoices: Invoice[]): Alert[] {
  const alerts: Alert[] = [];
  
  // Group invoices by provider
  const byProvider = new Map<string, Invoice[]>();
  
  for (const invoice of invoices) {
    if (!byProvider.has(invoice.proveedor)) {
      byProvider.set(invoice.proveedor, []);
    }
    byProvider.get(invoice.proveedor)!.push(invoice);
  }

  // Check each provider for split payment patterns
  for (const [proveedor, providerInvoices] of byProvider.entries()) {
    // Sort by date
    const sorted = [...providerInvoices].sort((a, b) => 
      new Date(a.fecha).getTime() - new Date(b.fecha).getTime()
    );

    // Look for patterns: multiple payments below threshold in consecutive days
    for (let i = 0; i < sorted.length; i++) {
      const startDate = new Date(sorted[i].fecha);
      const endDate = new Date(startDate);
      endDate.setDate(endDate.getDate() + DAYS_WINDOW);

      // Find all invoices within the time window
      const windowInvoices: Invoice[] = [];
      let totalAmount = 0;

      for (let j = i; j < sorted.length; j++) {
        const invoiceDate = new Date(sorted[j].fecha);
        
        if (invoiceDate <= endDate) {
          // Only include invoices below threshold
          if (sorted[j].monto < APPROVAL_THRESHOLD) {
            windowInvoices.push(sorted[j]);
            totalAmount += sorted[j].monto;
          }
        } else {
          break;
        }
      }

      // Check if pattern matches: 3+ payments, each below threshold, total above threshold
      if (windowInvoices.length >= MIN_PAYMENTS && totalAmount > APPROVAL_THRESHOLD) {
        // Check if we haven't already reported this group
        const alertId = `SPLIT-${proveedor}-${windowInvoices[0].fecha}`;
        
        // Avoid duplicate alerts for overlapping windows
        if (!alerts.some(a => a.id === alertId)) {
          const invoiceNumbers = windowInvoices.map(inv => inv.numero_factura).join(', ');
          const dateRange = `${windowInvoices[0].fecha} a ${windowInvoices[windowInvoices.length - 1].fecha}`;
          
          alerts.push({
            id: alertId,
            tipo: 'PAGO_FRACCIONADO',
            nivel_riesgo: 'ALTO',
            proveedor: proveedor,
            monto: totalAmount,
            titulo: `Posible fraccionamiento de pagos detectado`,
            explicacion: `Se detectaron ${windowInvoices.length} pagos al proveedor ${proveedor} entre ${dateRange}. Cada pago individual es menor a $${APPROVAL_THRESHOLD.toLocaleString()} (umbral de aprobación), pero el total suma $${totalAmount.toLocaleString()}. Esto podría ser un intento de evadir controles de aprobación.`,
            evidencia: windowInvoices,
            recomendacion: 'Verificar si estos pagos corresponden a un mismo proyecto o contrato que debió ser aprobado como una sola transacción. Revisar con el área solicitante la justificación de múltiples pagos pequeños. Evaluar si se requiere aprobación de nivel superior.'
          });
        }
      }
    }
  }

  return alerts;
}

// Made with Bob
