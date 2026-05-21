import { Invoice } from '../../types/invoice';
import { Alert, AlertSummary } from '../../types/alert';
import { detectExactDuplicates } from './detect-exact-duplicates';
import { detectFuzzyDuplicates } from './detect-fuzzy-duplicates';
import { detectSplitPayments } from './detect-split-payments';
import { detectMissingPO } from './detect-missing-po';

export function buildAlerts(invoices: Invoice[]): Alert[] {
  const alerts: Alert[] = [];

  // Run all detection algorithms
  alerts.push(...detectExactDuplicates(invoices));
  alerts.push(...detectFuzzyDuplicates(invoices));
  alerts.push(...detectSplitPayments(invoices));
  alerts.push(...detectMissingPO(invoices));

  // Sort by risk level (CRÍTICO > ALTO > MEDIO > BAJO)
  const riskOrder = { 'CRÍTICO': 0, 'ALTO': 1, 'MEDIO': 2, 'BAJO': 3 };
  
  alerts.sort((a, b) => {
    const orderA = riskOrder[a.nivel_riesgo];
    const orderB = riskOrder[b.nivel_riesgo];
    
    if (orderA !== orderB) {
      return orderA - orderB;
    }
    
    // If same risk level, sort by amount (descending)
    return b.monto - a.monto;
  });

  return alerts;
}

export function getAlertSummary(alerts: Alert[]): AlertSummary {
  return {
    total: alerts.length,
    criticos: alerts.filter(a => a.nivel_riesgo === 'CRÍTICO').length,
    altos: alerts.filter(a => a.nivel_riesgo === 'ALTO').length,
    medios: alerts.filter(a => a.nivel_riesgo === 'MEDIO').length,
  };
}

// Made with Bob
