import type { Metadata } from "next"
import "./globals.css"

export const metadata: Metadata = {
  title: "TrustOps - Detección de Fraude en Facturas",
  description: "Sistema de detección automática de fraude en facturas",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  )
}

// Made with Bob
