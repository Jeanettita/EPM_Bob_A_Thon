"use client"

import { Upload, Shield } from "lucide-react"
import { useRef } from "react"

interface InicioScreenProps {
  onFileSelect: (file: File) => void
  onUseSampleData: () => void
  hasData: boolean
  isLoading: boolean
}

export default function InicioScreen({ 
  onFileSelect, 
  onUseSampleData, 
  hasData,
  isLoading 
}: InicioScreenProps) {
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      onFileSelect(file)
    }
  }

  const handleClick = () => {
    fileInputRef.current?.click()
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    const file = e.dataTransfer.files?.[0]
    if (file && file.type === 'text/csv') {
      onFileSelect(file)
    }
  }

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh]">
      {/* Hero section */}
      <div className="text-center mb-12">
        <div className="flex items-center justify-center gap-3 mb-4">
          <Shield className="w-12 h-12" style={{ color: "#5A6D8C" }} />
          <h1 className="text-4xl font-bold" style={{ color: "#F1F5F9" }}>TrustOps</h1>
        </div>
        <p className="text-xl font-medium" style={{ color: "#F8E9B0" }}>
          Detecta fraude en facturas en segundos
        </p>
      </div>

      {/* Upload area */}
      <div
        onClick={handleClick}
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        className="w-full max-w-xl p-12 rounded-xl border-2 border-dashed flex flex-col items-center justify-center cursor-pointer hover:border-opacity-80 transition-colors mb-8"
        style={{ 
          borderColor: "#5A6D8C", 
          backgroundColor: "#1A2535" 
        }}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept=".csv"
          onChange={handleFileChange}
          className="hidden"
        />
        <Upload className="w-16 h-16 mb-4" style={{ color: "#5A6D8C" }} />
        <p className="text-lg font-medium mb-2" style={{ color: "#F1F5F9" }}>
          Arrastra tus archivos aquí
        </p>
        <p style={{ color: "#94A3B8" }}>
          o haz clic para seleccionar archivos CSV
        </p>
        {hasData && (
          <div className="mt-4 px-4 py-2 rounded-lg" style={{ backgroundColor: "#22C55E20", color: "#22C55E" }}>
            ✓ Datos cargados correctamente
          </div>
        )}
        {isLoading && (
          <div className="mt-4 px-4 py-2 rounded-lg" style={{ backgroundColor: "#5A6D8C20", color: "#5A6D8C" }}>
            Procesando...
          </div>
        )}
      </div>

      {/* Action buttons */}
      <div className="flex gap-4">
        <button
          onClick={onUseSampleData}
          disabled={isLoading}
          className="px-6 py-3 rounded-lg font-medium border-2 transition-colors hover:bg-opacity-10 disabled:opacity-50 disabled:cursor-not-allowed"
          style={{ 
            borderColor: "#5A6D8C", 
            color: "#5A6D8C",
            backgroundColor: "transparent"
          }}
        >
          Usar datos de ejemplo
        </button>
      </div>
    </div>
  )
}

// Made with Bob
