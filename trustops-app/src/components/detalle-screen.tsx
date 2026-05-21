"use client"

import { ArrowLeft, AlertTriangle, Ban, CheckSquare } from "lucide-react"
import { Alert, RiskLevel } from "../types/alert"
import { Invoice } from "../types/invoice"

interface DetalleScreenProps {
  alert: Alert
  onBack: () => void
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
      className="px-4 py-2 rounded-full text-sm font-bold"
      style={{ 
        backgroundColor: colors[risk], 
        color: textColors[risk] 
      }}
    >
      {risk}
    </span>
  )
}

function InvoiceCard({ invoice, highlight = false }: { invoice: Invoice; highlight?: boolean }) {
  return (
    <div 
      className="rounded-lg border p-4"
      style={{ borderColor: highlight ? "#F8E9B0" : "#2A3A50" }}
    >
      <h3 className="font-semibold mb-3" style={{ color: "#94A3B8" }}>
        Factura #{invoice.numero_factura}
      </h3>
      <div className="space-y-2 text-sm">
        <div className="flex justify-between">
          <span style={{ color: "#94A3B8" }}>Fecha:</span>
          <span 
            className={highlight ? "px-2 py-0.5 rounded" : ""}
            style={highlight ? { backgroundColor: "#F8E9B020", color: "#F8E9B0" } : { color: "#F1F5F9" }}
          >
            {invoice.fecha}
          </span>
        </div>
        <div className="flex justify-between">
          <span style={{ color: "#94A3B8" }}>Proveedor:</span>
          <span style={{ color: "#F1F5F9" }}>{invoice.proveedor}</span>
        </div>
        <div className="flex justify-between">
          <span style={{ color: "#94A3B8" }}>Monto:</span>
          <span style={{ color: "#F1F5F9" }}>${invoice.monto.toLocaleString()}</span>
        </div>
        <div className="flex justify-between">
          <span style={{ color: "#94A3B8" }}>Orden de compra:</span>
          <span 
            className={!invoice.orden_de_compra ? "px-2 py-0.5 rounded" : ""}
            style={!invoice.orden_de_compra ? { backgroundColor: "#F8E9B020", color: "#F8E9B0" } : { color: "#F1F5F9" }}
          >
            {invoice.orden_de_compra || "Sin OC"}
          </span>
        </div>
      </div>
    </div>
  )
}

export default function DetalleScreen({ alert, onBack }: DetalleScreenProps) {
  return (
    <div>
      {/* Back button */}
      <button
        onClick={onBack}
        className="flex items-center gap-2 mb-6 font-medium transition-colors hover:opacity-80"
        style={{ color: "#94A3B8" }}
      >
        <ArrowLeft className="w-5 h-5" />
        Volver al dashboard
      </button>

      {/* Header */}
      <div className="flex items-center gap-4 mb-4">
        <RiskBadge risk={alert.nivel_riesgo} />
        <h1 className="text-2xl font-bold" style={{ color: "#F1F5F9" }}>
          {alert.titulo}
        </h1>
      </div>

      {/* Amount at risk */}
      <p className="text-xl font-semibold mb-8" style={{ color: "#F8E9B0" }}>
        Monto en riesgo: ${alert.monto.toLocaleString()}
      </p>

      {/* What we found section */}
      <div 
        className="rounded-xl border p-6 mb-6"
        style={{ backgroundColor: "#1A2535", borderColor: "#2A3A50" }}
      >
        <h2 className="text-lg font-semibold mb-4 flex items-center gap-2" style={{ color: "#F1F5F9" }}>
          <AlertTriangle className="w-5 h-5" style={{ color: "#F8E9B0" }} />
          ¿Qué encontramos?
        </h2>
        
        {/* Comparison grid */}
        <div className={`grid gap-4 ${alert.evidencia.length === 2 ? 'grid-cols-2' : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'}`}>
          {alert.evidencia.map((invoice, index) => (
            <InvoiceCard 
              key={invoice.numero_factura + index} 
              invoice={invoice}
              highlight={index > 0}
            />
          ))}
        </div>
      </div>

      {/* Why is it suspicious section */}
      <div 
        className="rounded-xl border p-6 mb-6"
        style={{ backgroundColor: "#1A2535", borderColor: "#2A3A50" }}
      >
        <h2 className="text-lg font-semibold mb-4" style={{ color: "#F1F5F9" }}>
          ¿Por qué es sospechoso?
        </h2>
        <p className="mb-4" style={{ color: "#94A3B8" }}>
          {alert.explicacion}
        </p>
      </div>

      {/* Recommended action section */}
      <div 
        className="rounded-xl border p-6 mb-8"
        style={{ backgroundColor: "#1A2535", borderColor: "#2A3A50" }}
      >
        <h2 className="text-lg font-semibold mb-4" style={{ color: "#F1F5F9" }}>
          Acción recomendada
        </h2>
        <p style={{ color: "#94A3B8" }}>
          {alert.recomendacion}
        </p>
      </div>

      {/* Action buttons */}
      <div className="flex gap-4">
        <button
          className="px-6 py-3 rounded-lg font-medium border-2 flex items-center gap-2 transition-colors hover:bg-opacity-10"
          style={{ 
            borderColor: "#5A6D8C", 
            color: "#5A6D8C",
            backgroundColor: "transparent"
          }}
        >
          <CheckSquare className="w-5 h-5" />
          Marcar como revisada
        </button>
        <button
          className="px-6 py-3 rounded-lg font-medium flex items-center gap-2 transition-colors hover:opacity-90"
          style={{ backgroundColor: "#EF4444", color: "#FFFFFF" }}
        >
          <Ban className="w-5 h-5" />
          Bloquear pago
        </button>
      </div>
    </div>
  )
}

// Made with Bob
