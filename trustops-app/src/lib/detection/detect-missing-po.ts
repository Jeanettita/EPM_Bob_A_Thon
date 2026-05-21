import { Invoice } from '../../types/invoice';
import { Alert } from '../../types/alert';

export function detectMissingPO(invoices: Invoice[]): Alert[] {
  const alerts: Alert[] = [];

  // Find all invoices without purchase order
  const missingPO = invoices.filter(invoice => 
    !invoice.orden_de_compra || invoice.orden_de_compra.trim() === ''
  );

  // Group by provider to create consolidated alerts
  const byProvider = new Map<string, Invoice[]>();
  
  for (const invoice of missingPO) {
    if (!byProvider.has(invoice.proveedor)) {
      byProvider.set(invoice.proveedor, []);
    }
    byProvider.get(invoice.proveedor)!.push(invoice);
  }

  // Create an alert for each provider with missing POs
  for (const [proveedor, providerInvoices] of byProvider.entries()) {
    const totalAmount = providerInvoices.reduce((sum, inv) => sum + inv.monto, 0);
    const invoiceNumbers = providerInvoices.map(inv => inv.numero_factura).join(', ');
    
    alerts.push({
      id: `MISSING-PO-${proveedor}`,
      tipo: 'SIN_ORDEN_COMPRA',
      nivel_riesgo: 'MEDIO',
      proveedor: proveedor,
      monto: totalAmount,
      titulo: `Facturas sin orden de compra`,
      explicacion: `Se encontraron ${providerInvoices.length} factura(s) del proveedor ${proveedor} sin orden de compra asociada (${invoiceNumbers}). El monto total es de $${totalAmount.toLocaleString()}. Las facturas sin orden de compra representan un riesgo de control interno y pueden indicar compras no autorizadas.`,
      evidencia: providerInvoices,
      recomendacion: 'Verificar con el área solicitante si existe una orden de compra que no fue registrada. Confirmar que la compra fue autorizada según las políticas de la empresa. Si no existe autorización previa, escalar al supervisor correspondiente.'
    });
  }

  return alerts;
}

// Made with Bob
