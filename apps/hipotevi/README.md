# HipoTevi - Simulador Hipotecario

Aplicación web interactiva para planificación financiera de hipotecas en España.

## Funcionalidades

### 1. Analizador de Solvencia (DTI)
Calcula tu ratio de endeudamiento y determina si eres elegible para una hipoteca:
- **DTI < 35%**: Estado óptimo
- **DTI 35-40%**: Zona de riesgo
- **DTI > 40%**: Rechazo bancario probable

### 2. Simulador de Ahorro
Calcula el ahorro necesario para comprar vivienda:
- 20% para la entrada
- 10-12% para gastos e impuestos (ITP, notaría, registro)

### 3. Comparativa de Interés
Visualiza la evolución del Euribor y compara estrategias:
- **Hipoteca Mixta**: 3 años fijos + variable
- **Hipoteca Fija**: Cuota constante durante toda la vida del préstamo

### 4. Tabla de Simulación
Calcula la cuota mensual usando la fórmula PMT:
```
Cuota = P × (r(1+r)ⁿ) / ((1+r)ⁿ - 1)
```
Donde:
- P = Principal (capital prestado)
- r = Tasa mensual (anual / 12)
- n = Número de pagos (años × 12)

### 5. Quiz Educativo
5 preguntas sobre hipotecas para testear tus conocimientos:
- Estrategias de interés
- Documentación necesaria
- Tasaciones y blindaje

## Cómo Usar

1. Abre `index.html` en un navegador moderno (Chrome, Firefox, Edge)
2. Ajusta tus ingresos y deudas en el panel de Solvencia
3. Introduce el precio de la vivienda en el Simulador
4. Compara estrategias con los botones "Mixta" y "Fija"
5. Completa el quiz para consolidar conocimientos

## Tecnologías

- **HTML5**: Estructura semántica
- **CSS3**: Variables CSS, Glassmorphism, Responsive design
- **JavaScript ES6+**: Lógica de cálculo e interactividad
- **Chart.js 4.x**: Visualización de datos

## Estructura de Archivos

```
hipotevi/
├── index.html          # Página principal
├── README.md           # Esta documentación
├── assets/
│   ├── css/
│   │   └── index.css   # Estilos
│   └── js/
│       └── index.js    # Lógica JavaScript
└── data/
    └── quiz.json       # Preguntas del quiz
```

## Fórmulas Financieras

### Ratio DTI (Debt-to-Income)
```
DTI = (Deudas mensuales / Ingresos netos) × 100
```

### Ahorro Total Requerido
```
Ahorro = Precio × 0.20 + Precio × 0.12
       = Precio × 0.32
```

### Cuota Mensual (PMT)
```
Cuota = Capital × [r(1+r)ⁿ / ((1+r)ⁿ - 1)]
```

## Datos de Proyección

El gráfico de estrategia usa proyecciones del Euribor:
- 2023: 4.15%
- 2024: 3.65%
- 2025 (P): 2.35%
- 2026 (P): 2.22%
- 2027 (P): 2.10%

*Fuente: Estimaciones basadas en consensos de mercado.*

## Licencia

Todos los derechos reservados. Proyecto educativo de uso personal.