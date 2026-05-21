"use client"

import { useState } from "react"
import { useTrustOpsStore } from "../store/use-trustops-store"
import InicioScreen from "../components/inicio-screen"
import DashboardScreen from "../components/dashboard-screen"
import DetalleScreen from "../components/detalle-screen"

type Screen = "inicio" | "dashboard" | "detalle"

export default function Home() {
  const [currentScreen, setCurrentScreen] = useState<Screen>("inicio")
  const [selectedAlertId, setSelectedAlertId] = useState<string | null>(null)
  
  const { 
    facturas, 
    alertas, 
    cargando, 
    error,
    cargarFacturas, 
    usarDemoData,
    getAlertById 
  } = useTrustOpsStore()

  const handleFileSelect = async (file: File) => {
    const success = await cargarFacturas(file)
    if (success) {
      setCurrentScreen("dashboard")
    } else {
      alert(error || "Error al cargar el archivo")
    }
  }

  const handleUseSampleData = async () => {
    const success = await usarDemoData()
    if (success) {
      setCurrentScreen("dashboard")
    } else {
      alert(error || "Error al cargar datos de ejemplo")
    }
  }

  const handleViewDetail = (alertId: string) => {
    setSelectedAlertId(alertId)
    setCurrentScreen("detalle")
  }

  const handleBackToDashboard = () => {
    setSelectedAlertId(null)
    setCurrentScreen("dashboard")
  }

  const selectedAlert = selectedAlertId ? getAlertById(selectedAlertId) : null

  return (
    <main 
      className="min-h-screen p-8"
      style={{ backgroundColor: "#0F1923" }}
    >
      <div className="max-w-7xl mx-auto">
        {currentScreen === "inicio" && (
          <InicioScreen
            onFileSelect={handleFileSelect}
            onUseSampleData={handleUseSampleData}
            hasData={facturas.length > 0}
            isLoading={cargando}
          />
        )}

        {currentScreen === "dashboard" && (
          <DashboardScreen
            alerts={alertas}
            totalInvoices={facturas.length}
            onViewDetail={handleViewDetail}
          />
        )}

        {currentScreen === "detalle" && selectedAlert && (
          <DetalleScreen
            alert={selectedAlert}
            onBack={handleBackToDashboard}
          />
        )}
      </div>
    </main>
  )
}

// Made with Bob
