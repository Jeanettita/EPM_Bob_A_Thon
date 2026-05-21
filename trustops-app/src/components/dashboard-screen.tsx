"use client"

import { AlertTriangle, DollarSign, CheckCircle, FileDown } from "lucide-react"
import { Alert, RiskLevel } from "../types/alert"

interface DashboardScreenProps {
  alerts: Alert[]
  totalInvoices: number
  onViewDetail: (alertId: string) => void
}

function RiskBadge({ risk }: { risk: RiskLevel }) {
  const colors = {
    "CRÍTICO": "#EF4444",
    "ALTO": "#F97316",
    "MEDIO": "#F8E9B0",
    "BAJO": "#22C55E",
  }
  
  const textColors = {
    "CRÍTICO": "#FFFFFF",
    "ALTO": "#FFFFFF",
    "MEDIO": "#0F1923",
    "BAJO": "#FFFFFF",
  }

  return (
    <span
      className="px-3 py-1 rounded-full text-xs font-bold"
      style={{ 
        backgroundColor: colors[risk], 
        color: textColors[risk] 
      }}
    >
      {risk}
    </span>
  )
}

export default function DashboardScreen({ alerts, totalInvoices, onViewDetail }: DashboardScreenProps) {
  const criticalCount = alerts.filter(a => a.nivel_riesgo === "CRÍTICO").length
  const highCount = alerts.filter(a => a.nivel_riesgo === "ALTO").length
  const totalAtRisk = alerts.reduce((sum, a) => sum + a.monto, 0)
  const cleanCount = totalInvoices - alerts.length

  return (
    <div>
      {/* Metric cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {/* Alerts card */}
        <div 
          className="p-6 rounded-xl border"
          style={{ backgroundColor: "#1A2535", borderColor: "#2A3A50" }}
        >
          <div className="flex items-center gap-3 mb-2">
            <AlertTriangle className="w-6 h-6" style={{ color: "#EF4444" }} />
            <span style={{ color: "#94A3B8" }}>Alertas detectadas</span>
          </div>
          <p className="text-4xl font-bold" style={{ color: "#EF4444" }}>
            {alerts.length} {alerts.length === 1 ? 'Alerta' : 'Alertas'}
          </p>
          <p className="text-sm mt-2" style={{ color: "#94A3B8" }}>
            {criticalCount} críticas, {highCount} altas
          </p>
        </div>

        {/* At risk card */}
        <div 
          className="p-6 rounded-xl border"
          style={{ backgroundColor: "#1A2535", borderColor: "#2A3A50" }}
        >
          <div className="flex items-center gap-3 mb-2">
            <DollarSign className="w-6 h-6" style={{ color: "#F8E9B0" }} />
            <span style={{ color: "#94A3B8" }}>Monto en riesgo</span>
          </div>
          <p className="text-4xl font-bold" style={{ color: "#F8E9B0" }}>
            ${totalAtRisk.toLocaleString()}
          </p>
        </div>

        {/* Clean card */}
        <div 
          className="p-6 rounded-xl border"
          style={{ backgroundColor: "#1A2535", borderColor: "#2A3A50" }}
        >
          <div className="flex items-center gap-3 mb-2">
            <CheckCircle className="w-6 h-6" style={{ color: "#22C55E" }} />
            <span style={{ color: "#94A3B8" }}>Facturas limpias</span>
          </div>
          <p className="text-4xl font-bold" style={{ color: "#22C55E" }}>
            {cleanCount} {cleanCount === 1 ? 'Limpia' : 'Limpias'}
          </p>
        </div>
      </div>

      {/* Findings list */}
      <div 
        className="rounded-xl border overflow-hidden"
        style={{ backgroundColor: "#1A2535", borderColor: "#2A3A50" }}
      >
        <div className="p-4 border-b" style={{ borderColor: "#2A3A50" }}>
          <h2 className="text-lg font-semibold" style={{ color: "#F1F5F9" }}>
            Hallazgos detectados
          </h2>
        </div>
        
        {alerts.length === 0 ? (
          <div className="p-8 text-center" style={{ color: "#94A3B8" }}>
            No se detectaron alertas en las facturas analizadas
          </div>
        ) : (
          <div className="divide-y" style={{ borderColor: "#2A3A50" }}>
            {alerts.map((alert) => (
              <div 
                key={alert.id}
                className="p-4 flex items-center justify-between hover:bg-opacity-50 transition-colors"
                style={{ borderColor: "#2A3A50" }}
              >
                <div className="flex items-center gap-4">
                  <RiskBadge risk={alert.nivel_riesgo} />
                  <div>
                    <p className="font-medium" style={{ color: "#F1F5F9" }}>
                      {alert.titulo}
                    </p>
                    <p className="text-sm" style={{ color: "#94A3B8" }}>
                      {alert.proveedor}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <span className="font-semibold" style={{ color: "#F8E9B0" }}>
                    ${alert.monto.toLocaleString()}
                  </span>
                  <button
                    onClick={() => onViewDetail(alert.id)}
                    className="px-4 py-2 rounded-lg font-medium transition-colors hover:opacity-90"
                    style={{ backgroundColor: "#5A6D8C", color: "#F1F5F9" }}
                  >
                    Ver detalle
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Export button */}
      <div className="mt-6 flex justify-end">
        <button
          className="px-6 py-3 rounded-lg font-medium flex items-center gap-2 transition-colors hover:opacity-90"
          style={{ backgroundColor: "#5A6D8C", color: "#F1F5F9" }}
        >
          <FileDown className="w-5 h-5" />
          Exportar PDF
        </button>
      </div>
    </div>
  )
}

// Made with Bob
