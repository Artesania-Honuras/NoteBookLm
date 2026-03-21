# NoteBookLM Project

Repositorio de documentación y herramientas para NotebookLM con integración MCP (Model Context Protocol) y aplicaciones educativas.

## Estructura del Repositorio

```
NoteBookLm/
├── docs/
│   ├── setup/           # Guías de configuración
│   └── content/         # Documentación de contenido
├── apps/
│   └── hipotevi/        # Aplicación web de simulación hipotecaria
├── .claude/             # Configuración de agentes Claude
└── README.md
```

## Contenido

### Documentación

- **Setup de NotebookLM**: Guía de configuración para integrar NotebookLM con Google Antigravity via MCP
- **Masterclass Antigravity**: Documentación sobre sistemas multiagente con Google Antigravity

### Aplicaciones

#### HipoTevi

Simulador interactivo de hipotecas con las siguientes funcionalidades:

- Calculadora de solvencia financiera (DTI)
- Simulador de ahorro necesario para compra de vivienda
- Comparativa de estrategias de interés (Mixta vs Fija)
- Proyecciones del Euribor 2023-2027
- Quiz educativo sobre hipotecas
- Hoja de ruta para planificación financiera

Ver [apps/hipotevi/README.md](apps/hipotevi/README.md) para más detalles.

## Instalación

```bash
# Clonar el repositorio
git clone https://github.com/tu-usuario/NoteBookLm.git
cd NoteBookLm
```

Para usar la aplicación HipoTevi, simplemente abre `apps/hipotevi/index.html` en un navegador web.

## Tecnologías

- HTML5, CSS3, JavaScript (ES6+)
- Chart.js (visualización de datos)
- Google Fonts (Outfit)

## Contribución

1. Haz un fork del proyecto
2. Crea una rama para tu feature (`git checkout -b feature/nueva-funcionalidad`)
3. Haz commit de tus cambios (`git commit -m 'Agrega nueva funcionalidad'`)
4. Push a la rama (`git push origin feature/nueva-funcionalidad`)
5. Abre un Pull Request

## Autor

Proyecto desarrollado para uso educativo y de investigación.

## Derechos

Todos los derechos reservados.