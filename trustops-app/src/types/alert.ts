import { Invoice } from './invoice';

export type RiskLevel = 'CRÍTICO' | 'ALTO' | 'MEDIO' | 'BAJO';

export type AlertType = 
  | 'DUPLICADO_EXACTO'
  | 'DUPLICADO_FUZZY'
  | 'PAGO_FRACCIONADO'
  | 'SIN_ORDEN_COMPRA';

export interface Alert {
  id: string;
  tipo: AlertType;
  nivel_riesgo: RiskLevel;
  proveedor: string;
  monto: number;
  titulo: string;
  explicacion: string;
  evidencia: Invoice[];
  recomendacion: string;
}

export interface AlertSummary {
  total: number;
  criticos: number;
  altos: number;
  medios: number;
}

// Made with Bob
