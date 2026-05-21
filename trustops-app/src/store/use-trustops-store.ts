import { create } from 'zustand';
import { Invoice } from '../types/invoice';
import { Alert } from '../types/alert';
import { parseCSV, loadDemoData } from '../lib/csv/parse-csv';
import { buildAlerts } from '../lib/detection/build-alerts';

interface TrustOpsState {
  facturas: Invoice[];
  alertas: Alert[];
  cargando: boolean;
  error: string | null;
  
  // Actions
  cargarFacturas: (file: File) => Promise<boolean>;
  usarDemoData: () => Promise<boolean>;
  limpiar: () => void;
  getAlertById: (id: string) => Alert | undefined;
}

export const useTrustOpsStore = create<TrustOpsState>((set, get) => ({
  facturas: [],
  alertas: [],
  cargando: false,
  error: null,

  cargarFacturas: async (file: File) => {
    set({ cargando: true, error: null });

    try {
      const result = await parseCSV(file);

      if (!result.success || !result.data) {
        set({ 
          cargando: false, 
          error: result.error || 'Error desconocido al procesar el archivo' 
        });
        return false;
      }

      const facturas = result.data;
      const alertas = buildAlerts(facturas);

      set({ 
        facturas, 
        alertas, 
        cargando: false, 
        error: null 
      });

      return true;
    } catch (error) {
      set({ 
        cargando: false, 
        error: `Error inesperado: ${error}` 
      });
      return false;
    }
  },

  usarDemoData: async () => {
    set({ cargando: true, error: null });

    try {
      const result = await loadDemoData();

      if (!result.success || !result.data) {
        set({ 
          cargando: false, 
          error: result.error || 'Error al cargar datos de ejemplo' 
        });
        return false;
      }

      const facturas = result.data;
      const alertas = buildAlerts(facturas);

      set({ 
        facturas, 
        alertas, 
        cargando: false, 
        error: null 
      });

      return true;
    } catch (error) {
      set({ 
        cargando: false, 
        error: `Error al cargar datos de ejemplo: ${error}` 
      });
      return false;
    }
  },

  limpiar: () => {
    set({ 
      facturas: [], 
      alertas: [], 
      cargando: false, 
      error: null 
    });
  },

  getAlertById: (id: string) => {
    return get().alertas.find(alert => alert.id === id);
  }
}));

// Made with Bob
