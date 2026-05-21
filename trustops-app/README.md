# TrustOps - Sistema de Detección de Fraude en Facturas

Sistema automatizado para detectar patrones sospechosos en facturas utilizando algoritmos de detección de fraude.

## Características

- ✅ Detección de facturas duplicadas exactas
- ✅ Detección de duplicados difusos (mismo monto y proveedor)
- ✅ Detección de pagos fraccionados (evasión de límites de aprobación)
- ✅ Detección de facturas sin orden de compra
- ✅ Dashboard interactivo con métricas en tiempo real
- ✅ Vista detallada de cada alerta con evidencia
- ✅ Carga de archivos CSV personalizados
- ✅ Datos de ejemplo incluidos para pruebas

## Instalación

1. Instalar dependencias:
```bash
npm install
# o
yarn install
# o
pnpm install
```

2. Ejecutar el servidor de desarrollo:
```bash
npm run dev
# o
yarn dev
# o
pnpm dev
```

3. Abrir [http://localhost:3000](http://localhost:3000) en el navegador

## Uso

### Opción 1: Usar datos de ejemplo
1. En la pantalla de inicio, hacer clic en "Usar datos de ejemplo"
2. El sistema cargará automáticamente 20 facturas con casos de prueba
3. Se mostrarán las alertas detectadas en el dashboard

### Opción 2: Cargar archivo CSV propio
1. Preparar un archivo CSV con las siguientes columnas:
   - `numero_factura`: Número único de la factura
   - `proveedor`: Nombre del proveedor
   - `monto`: Monto numérico (sin símbolos)
   - `fecha`: Fecha en formato YYYY-MM-DD
   - `orden_de_compra`: Número de orden de compra (puede estar vacío)

2. Arrastrar el archivo a la zona de carga o hacer clic para seleccionarlo
3. El sistema procesará las facturas y mostrará las alertas detectadas

## Estructura del Proyecto

```
trustops-app/
├── public/
│   └── sample-data/
│       └── invoices-demo.csv      # Datos de ejemplo
├── src/
│   ├── app/
│   │   ├── globals.css            # Estilos globales
│   │   ├── layout.tsx             # Layout principal
│   │   └── page.tsx               # Página principal
│   ├── components/
│   │   ├── inicio-screen.tsx      # Pantalla de inicio
│   │   ├── dashboard-screen.tsx   # Dashboard de alertas
│   │   └── detalle-screen.tsx     # Detalle de alerta
│   ├── lib/
│   │   ├── csv/
│   │   │   └── parse-csv.ts       # Parser de CSV
│   │   └── detection/
│   │       ├── detect-exact-duplicates.ts
│   │       ├── detect-fuzzy-duplicates.ts
│   │       ├── detect-split-payments.ts
│   │       ├── detect-missing-po.ts
│   │       └── build-alerts.ts    # Agregador de alertas
│   ├── store/
│   │   └── use-trustops-store.ts  # Estado global (Zustand)
│   └── types/
│       ├── invoice.ts             # Tipos de facturas
│       └── alert.ts               # Tipos de alertas
├── package.json
├── tsconfig.json
├── tailwind.config.js
└── next.config.js
```

## Tipos de Alertas

### 🔴 CRÍTICO - Duplicados Exactos
Facturas con el mismo número, proveedor y monto. Indica posible error de procesamiento o fraude.

### 🟠 ALTO - Duplicados Difusos
Facturas del mismo proveedor con el mismo monto pero diferentes números. Posible intento de duplicación con números modificados.

### 🟠 ALTO - Pagos Fraccionados
Múltiples pagos pequeños al mismo proveedor que suman más del límite de aprobación ($5,000). Posible evasión de controles.

### 🟡 MEDIO - Sin Orden de Compra
Facturas sin orden de compra asociada. Riesgo de control interno.

## Tecnologías

- **Next.js 14** - Framework React
- **TypeScript** - Tipado estático
- **Zustand** - Gestión de estado
- **Papa Parse** - Parser de CSV
- **Tailwind CSS** - Estilos
- **Lucide React** - Iconos

## Desarrollo

Para agregar nuevos tipos de detección:

1. Crear un nuevo archivo en `src/lib/detection/`
2. Implementar la función de detección que reciba `Invoice[]` y retorne `Alert[]`
3. Agregar la detección en `build-alerts.ts`

## Licencia

MIT