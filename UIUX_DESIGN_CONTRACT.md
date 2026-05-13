# Design Implementation Contract

- Version: `1.0`
- Project ID: `04027f8d-56bf-40c9-b7be-a9962f71d610`
- Session ID: `b882c3f8-9d20-4c36-aceb-506d4e3b59cb`
- Generated at: `2026-05-13T20:56:19.626280+00:00`
- Figma file: https://www.figma.com/design/FkqUfGFTHxwD9UqUZ0JjoY

## Implementation Goal

Implement the approved Figma design faithfully. The frontend developer should be able to reproduce layout, visual hierarchy, tokens, components, responsive behavior, and interactions from this contract without additional UI/UX conversation context.

## Fidelity Requirements

- Match spacing, sizing, typography, colors, radii, effects, and component states 1:1.
- Preserve Figma hierarchy and section order unless impossible in the target framework.
- Use Code Connect mappings when present before inventing new components.
- Prefer existing project components and design-system tokens when they match the Figma variables.
- Use screenshots as visual regression references during implementation.
- Document any unavoidable deviation with the affected Figma node ID.

## Source Of Truth Order

1. Figma screenshots and get_design_context output
2. Figma metadata/XML node hierarchy
3. Figma variables/styles
4. Code Connect mappings
5. UI/UX design_bundle and refinement history
6. Owner/Architect project context

## Design Bundle

```json
{
  "visual_direction": "Dashboard profesional y limpio para logística, con énfasis en claridad de datos operativos. Paleta basada en azul corporativo (#2563EB) como color primario, con acentos verdes para estados positivos y rojos para alertas. Tipografía sans-serif moderna (Inter). Modo oscuro/claro con transiciones suaves. Gráficos con colores distintivos por planta. Badges de estado con colores semánticos.",
  "design_tokens": {
    "colors": {
      "primary": "#2563EB",
      "primary_hover": "#1D4ED8",
      "primary_light": "#DBEAFE",
      "success": "#16A34A",
      "success_light": "#DCFCE7",
      "warning": "#EAB308",
      "warning_light": "#FEF9C3",
      "danger": "#DC2626",
      "danger_light": "#FEE2E2",
      "info": "#3B82F6",
      "info_light": "#DBEAFE",
      "background_light": "#F9FAFB",
      "background_dark": "#111827",
      "surface_light": "#FFFFFF",
      "surface_dark": "#1F2937",
      "text_primary_light": "#111827",
      "text_primary_dark": "#F9FAFB",
      "text_secondary_light": "#6B7280",
      "text_secondary_dark": "#9CA3AF",
      "border_light": "#E5E7EB",
      "border_dark": "#374151",
      "chart_colors": [
        "#2563EB",
        "#16A34A",
        "#EAB308",
        "#DC2626",
        "#8B5CF6",
        "#EC4899"
      ]
    },
    "typography": {
      "font_family": "Inter, sans-serif",
      "headings": {
        "h1": {
          "size": "24px",
          "weight": 700,
          "line_height": "32px"
        },
        "h2": {
          "size": "20px",
          "weight": 600,
          "line_height": "28px"
        },
        "h3": {
          "size": "16px",
          "weight": 600,
          "line_height": "24px"
        }
      },
      "body": {
        "size": "14px",
        "weight": 400,
        "line_height": "20px"
      },
      "small": {
        "size": "12px",
        "weight": 400,
        "line_height": "16px"
      },
      "kpi_value": {
        "size": "32px",
        "weight": 700,
        "line_height": "40px"
      },
      "kpi_label": {
        "size": "14px",
        "weight": 500,
        "line_height": "20px"
      }
    },
    "spacing": {
      "xs": "4px",
      "sm": "8px",
      "md": "16px",
      "lg": "24px",
      "xl": "32px",
      "2xl": "48px"
    },
    "border_radius": {
      "sm": "4px",
      "md": "8px",
      "lg": "12px",
      "full": "9999px"
    },
    "shadows": {
      "card": "0 1px 3px rgba(0,0,0,0.1), 0 1px 2px rgba(0,0,0,0.06)",
      "card_hover": "0 4px 6px rgba(0,0,0,0.1), 0 2px 4px rgba(0,0,0,0.06)",
      "dropdown": "0 10px 15px rgba(0,0,0,0.1), 0 4px 6px rgba(0,0,0,0.05)"
    },
    "icon_image_style": "Lucide icons, 20px default size, stroke width 2, rounded caps",
    "motion_interaction": "Transiciones de 300ms para hover y tema oscuro/claro. Tooltips con fade in 200ms. Spinner de carga animado."
  },
  "page_structure": [
    "Dashboard principal (única página SPA)"
  ],
  "base_components": [
    {
      "name": "Header",
      "description": "Barra superior con logo/nombre 'DistroViz', subtítulo 'Dashboard de Distribución', y botón de toggle tema (sol/luna). Fondo primary en modo claro, surface_dark en modo oscuro."
    },
    {
      "name": "FilterBar",
      "description": "Contenedor con dos selectores: 'Planta de Origen' (opción 'Todas' + lista dinámica) y 'Estado de Orden' (opción 'Todos' + delivered/in_transit/pending/cancelled). Alineados horizontalmente con gap md."
    },
    {
      "name": "KpiCard",
      "description": "Tarjeta con icono (Lucide), valor numérico grande, etiqueta descriptiva. Fondo surface, borde sutil, sombra card. Loading state con skeleton."
    },
    {
      "name": "TrendChart",
      "description": "Gráfico de líneas (Recharts LineChart) con tooltip, leyenda, eje X de meses, eje Y de unidades. Colores de chart_colors."
    },
    {
      "name": "PlantChart",
      "description": "Gráfico de barras (Recharts BarChart) con tooltip, una barra por planta, colores distintivos."
    },
    {
      "name": "OrdersTable",
      "description": "Tabla con columnas: Planta, Centro Destino, Cantidad, Estado (badge), Fecha Despacho, Fecha Entrega. Paginación de 10 filas. Filas alternadas. Badge de estado con colores semánticos."
    },
    {
      "name": "OrderForm",
      "description": "Formulario modal o inline con campos: planta (select), centro destino (select), cantidad (number), estado (select), fecha despacho (date), fecha entrega (date opcional). Validación local con mensajes de error. Botón 'Crear Orden' (primary)."
    },
    {
      "name": "Toast",
      "description": "Notificación temporal (5s) con icono y mensaje. Variantes: success (verde), error (rojo), info (azul). Posición superior derecha."
    },
    {
      "name": "ErrorBanner",
      "description": "Banner de error con mensaje y botón 'Reintentar'. Fondo danger_light, texto danger. Se muestra cuando la API no responde."
    },
    {
      "name": "PrimaryButton",
      "description": "Botón con fondo primary, texto blanco, border radius md, padding sm md. Hover: primary_hover. Deshabilitado: opacidad 50%."
    },
    {
      "name": "Select",
      "description": "Selector estilizado con borde, border radius md, padding sm, icono de chevron. Variante con label flotante o placeholder."
    },
    {
      "name": "Badge",
      "description": "Etiqueta pequeña con border radius full, padding xs sm. Colores: delivered=success, in_transit=info, pending=warning, cancelled=danger."
    }
  ],
  "figma_layout_plan": {
    "frames": [
      {
        "name": "Dashboard principal (única página SPA)"
      }
    ],
    "responsive_notes": "Diseño mobile-first con Tailwind. En desktop los KPIs ocupan 4 columnas iguales, gráficos 50% cada uno. En tablet KPIs 2x2, gráficos apilados al 100%. En mobile todo apilado. Tabla con scroll horizontal en mobile. Formulario en modal para no ocupar espacio.",
    "layout_strategy": "Layout de una sola columna con secciones apiladas. Uso de contenedores con max-width y padding responsive. Grid para KPIs y gráficos. Flexbox para filtros. La tabla ocupa todo el ancho disponible. El formulario se abre como modal overlay para mantener la vista limpia."
  },
  "phase_1_recap": {
    "preliminary_spec": {
      "visual_references": [],
      "constraints": [],
      "sections_or_pages": [],
      "confirmed_assumptions": [],
      "ready_for_phase_2": true,
      "status": "complete",
      "open_questions": [],
      "gaps_to_resolve": []
    },
    "inherited_project_brief": {
      "context_snippets": [
        "distroviz",
        "DistroViz es un dashboard web full-stack para visualizar la distribución de producto terminado en manufactura, desarrollado con React, FastAPI y SQLite. El problema actual es la falta de visibilidad en tiempo real de los despachos desde plantas hacia centros de distribución, lo que obliga a los equipos de logística a usar reportes manuales y datos dispersos. La solución propuesta ofrece un panel con KPIs (total unidades despachadas, órdenes completadas, tiempo promedio de entrega, tasa de cumplimiento), gráficos de tendencias mensuales y volumen por planta, una tabla de órdenes paginada con filtros combinables, y un formulario para crear nuevas órdenes. El proyecto se implementará en fases: primero el MVP con funcionalidades core, luego mejoras de UX y posiblemente autenticación. Los beneficios esperados incluyen reducción del tiempo de entrega en un 15% y aumento de la tasa de cumplimie",
        "completed",
        "Desarrollar un dashboard web (DistroViz) para visualizar la distribución de producto terminado en manufactura, permitiendo a los equipos de logística y gerencia monitorear métricas clave de despachos desde plantas hacia centros de distribución. El problema actual es la falta de visibilidad en tiempo real sobre el estado de las órdenes, lo que genera retrasos en la toma de decisiones y dificulta la identificación de cuellos de botella. Los afectados son los planificadores de distribución, gerentes de operaciones y equipos de logística, quienes dependen de reportes manuales o datos dispersos. La solución proporcionará un panel unificado con KPIs, gráficos de tendencias y tabla de órdenes, permitiendo filtrar por planta y estado. Se alinea con el objetivo estratégico de mejorar la eficiencia operativa y la capacidad de respuesta. Se priorizará la funcionalidad de visualización de datos en t",
        "Usuarios Primarios: Planificadores de distribución y gerentes de logística, quienes necesitan monitorear el flujo de órdenes diariamente para ajustar despachos y detectar anomalías. Frecuencia de uso: varias veces al día. Cantidad aproximada: 10-15 usuarios iniciales, con proyección de crecimiento a 30-50 si se expande a otras regiones. Usuarios Secundarios: Gerentes de planta y analistas de operaciones, que consultan el dashboard semanalmente para reportes. Administradores: Equipo de IT que gestiona el despliegue local y mantenimiento, sin autenticación. Dispositivos: Acceso desde navegadores web en escritorios y laptops, con diseño responsive para tablets.",
        "KPI 1: Reducir el tiempo promedio de entrega en un 15% en los primeros 3 meses post-implementación, medido contra el baseline de datos históricos. KPI 2: Incrementar la tasa de cumplimiento (órdenes entregadas a tiempo) del 60% actual al 80% en 6 meses. KPI 3: Satisfacción del usuario medida mediante encuesta NPS trimestral, con objetivo de alcanzar +50. KPI 4: Adopción: al menos 80% de los usuarios objetivo activos semanalmente después del primer mes. KPI 5: Performance: tiempo de carga del dashboard < 2 segundos en el percentil 95. Herramientas: Google Analytics para adopción, logs de API para performance, encuestas internas para NPS.",
        "- Sponsor Ejecutivo: Director de Operaciones - responsable de aprobar presupuesto y alinear con objetivos estratégicos. Product Owner: PM de Logística - define prioridades y valida entregas. Usuarios Finales: Equipo de Logística (8 personas) y Gerencia de Operaciones (3 personas) - uso diario. Equipo de IT: Administradores de sistemas locales - responsables de instalación y soporte. Proveedores Externos: Ninguno - todo es desarrollo interno.",
        "- Presupuesto: Sin límite explícito - pero se asume ajustado al ser un proyecto interno sin aprobación de gastos externos. Timeline: MVP debe estar listo en 3 meses (junio 2026) - con releases quincenales. Tecnológicas: Integración obligatoria con base de datos SQLite local - sin autenticación. Regulatorias: No aplica normativa externa - pero se deben seguir políticas internas de manejo de datos. Recursos: Equipo de 3 desarrolladores (1 frontend - 1 backend - 1 fullstack) y 1 QA. Infraestructura: Despliegue local en servidor Windows - sin cloud.",
        "Baja adopción por usabilidad",
        "Baja adopción por parte de usuarios si la interfaz no es intuitiva o los datos no son confiables.",
        "Alto",
        "Media",
        "Realizar pruebas de usabilidad con usuarios reales en fase beta y validar datos con fuentes oficiales.",
        "Retrasos en desarrollo",
        "Retrasos en el desarrollo por falta de claridad en requerimientos o cambios de alcance.",
        "Medio",
        "Alta",
        "Establecer reuniones semanales de refinamiento y priorizar backlog con PO."
      ],
      "guardrails": [
        "Treat inherited Owner/Architect context as authoritative over short confirmation messages.",
        "Use context_snippets to determine the product domain and design direction."
      ]
    },
    "conversation_history": [
      {
        "role": "user",
        "content": "SI ADELANTE"
      },
      {
        "role": "assistant",
        "content": "¡Perfecto! Con tu confirmación y toda la documentación técnica que ya tenemos (requerimientos, estructura de datos, componentes frontend, datos semilla), avanzo a la Fase 2 de diseño UI/UX. Resumen de lo acordado:\n\n- **Producto**: DistroViz, dashboard web para visualizar distribución de producto terminado en manufactura.\n- **Audiencia**: Planificadores de distribución, gerentes de logística y operaciones (10-15 usuarios iniciales).\n- **Tono**: Profesional, claro, enfocado en datos operativos.\n- **Secciones**: Encabezado con toggle de tema, filtros combinables (planta y estado), 4 tarjetas KPI, gráfico de líneas (tendencia mensual), gráfico de barras (volumen por planta), tabla de órdenes paginada, formulario de creación.\n- **Funcionalidades clave**: KPIs en tiempo real, filtros, gráficos Recharts, tabla con badges de estado, formulario con validación, modo oscuro/claro, diseño responsive.\n- **Stack**: React + Vite + Tailwind CSS + Recharts + Lucide React (frontend), FastAPI + SQLite (backend).\n\nPasamos a la fase de diseño visual. ¡Allá vamos!"
      }
    ]
  },
  "shared_ui_contract": {
    "product_name": "distroviz",
    "site_goal": null,
    "audience": null,
    "canonical_screens": [
      {
        "key": "dashboard principal (única página spa)",
        "canonical_title": "Dashboard principal (única página SPA)",
        "purpose": "",
        "sections": [],
        "variants": [
          {
            "page_name": "Dashboard principal (única página SPA)",
            "viewport": "default"
          }
        ]
      }
    ],
    "navigation_labels": [
      "Dashboard principal (única página SPA)"
    ],
    "component_names": [
      "Header",
      "FilterBar",
      "KpiCard",
      "TrendChart",
      "PlantChart",
      "OrdersTable",
      "OrderForm",
      "Toast",
      "ErrorBanner",
      "PrimaryButton",
      "Select",
      "Badge"
    ],
    "content_consistency_rules": [
      "Use these exact canonical screen titles and navigation labels across every viewport.",
      "For mobile/tablet/desktop variants of the same screen, preserve the same content, terminology, CTAs, entities, and section order; only layout density may change.",
      "Do not translate, rename, abbreviate, or invent synonyms for product features, menu labels, cards, or CTAs between pages.",
      "If a page brief is sparse, reuse the canonical sections and purpose from this contract instead of inventing unrelated content."
    ]
  },
  "figma_project": {
    "file_key": "FkqUfGFTHxwD9UqUZ0JjoY",
    "file_url": "https://www.figma.com/design/FkqUfGFTHxwD9UqUZ0JjoY",
    "node_id": "4:2",
    "source": "existing_figma_file"
  },
  "figma_frame_specs": [
    {
      "page": "Design System",
      "frames": [
        {
          "name": "Design System Overview",
          "type": "FRAME",
          "width": 1200,
          "height": 10,
          "background": "#F9FAFB",
          "sections": [
            {
              "name": "Overview Header",
              "type": "FRAME",
              "width": 1104,
              "height": 10,
              "layout": "VERTICAL",
              "fill": "#000000",
              "children": [
                "DistroViz Design System",
                "Dashboard profesional para distribucion de producto terminado: KPIs operativos, tendencias, volumen por planta, tabla de ordenes y creacion de despachos."
              ]
            },
            {
              "name": "Color Palette",
              "type": "FRAME",
              "width": 1104,
              "height": 10,
              "layout": "VERTICAL",
              "fill": "#FFFFFF",
              "children": [
                "Color Palette",
                "Token Swatches"
              ]
            },
            {
              "name": "Typography Scale",
              "type": "FRAME",
              "width": 1104,
              "height": 10,
              "layout": "VERTICAL",
              "fill": "#FFFFFF",
              "children": [
                "Typography Scale",
                "Type / h1",
                "Type / h2",
                "Type / h3",
                "Type / body",
                "Type / small",
                "Type / kpi_value",
                "Type / kpi_label"
              ]
            },
            {
              "name": "Spacing, Radius, Shadows",
              "type": "FRAME",
              "width": 1104,
              "height": 10,
              "layout": "VERTICAL",
              "fill": "#FFFFFF",
              "children": [
                "Spacing, Radius, Shadows",
                "Spacing Tokens",
                "Radius Tokens",
                "Shadow Examples"
              ]
            },
            {
              "name": "Component Reference Grid",
              "type": "FRAME",
              "width": 1104,
              "height": 10,
              "layout": "VERTICAL",
              "fill": "#FFFFFF",
              "children": [
                "Component Reference Grid",
                "Base Components"
              ]
            },
            {
              "name": "Product and Domain Notes",
              "type": "FRAME",
              "width": 1104,
              "height": 10,
              "layout": "VERTICAL",
              "fill": "#FFFFFF",
              "children": [
                "Product and Domain Notes",
                "Producto: DistroViz, dashboard web full-stack para manufactura y logistica.",
                "Usuarios: planificadores de distribucion, gerentes de logistica, gerentes de planta y analistas de operaciones.",
                "Prioridad UX: lectura rapida de KPIs, filtros combinables, estados claros y deteccion de cuellos de botella.",
                "Direccion visual: profesional, limpio, corporativo, con modo claro/oscuro y transiciones suaves.",
                "Iconografia: Lucide icons, 20px default, stroke width 2, rounded caps.",
                "Interacciones: hover 300ms, tooltips fade 200ms, spinner de carga animado."
              ]
            }
          ]
        }
      ]
    },
    {
      "page": "Dashboard principal (única página SPA)",
      "frames": [
        {
          "name": "Dashboard principal (única página SPA) - Desktop",
          "type": "FRAME",
          "width": 1200,
          "height": 1680,
          "background": "#F9FAFB",
          "sections": [
            {
              "name": "Header",
              "type": "FRAME",
              "width": 1200,
              "height": 92,
              "fill": "#2563EB",
              "children": [
                "DistroViz",
                "Dashboard de Distribución",
                "Nav item/Dashboard principal (única página SPA)",
                "Theme toggle"
              ]
            },
            {
              "name": "Dashboard principal (única página SPA)",
              "type": "TEXT",
              "width": 540,
              "height": 32,
              "fill": "#111827"
            },
            {
              "name": "Visibilidad en tiempo real de despachos de...",
              "type": "TEXT",
              "width": 620,
              "height": 20,
              "fill": "#6B7280"
            },
            {
              "name": "ErrorBanner/API degradada",
              "type": "FRAME",
              "width": 318,
              "height": 54,
              "fill": "#FEE2E2",
              "children": [
                "API sin respuesta · Reintentar"
              ]
            },
            {
              "name": "FilterBar",
              "type": "FRAME",
              "width": 1064,
              "height": 96,
              "fill": "#FFFFFF",
              "children": [
                "Planta de Origen",
                "Select/Planta de Origen",
                "Estado de Orden",
                "Select/Estado de Orden",
                "Badge/Actualizado"
              ]
            },
            {
              "name": "KpiCard/Unidades despachadas",
              "type": "FRAME",
              "width": 250,
              "height": 132,
              "fill": "#FFFFFF",
              "children": [
                "↗ icon",
                "Unidades despachadas",
                "42,860",
                "+8.2% esta semana"
              ]
            },
            {
              "name": "KpiCard/Órdenes completadas",
              "type": "FRAME",
              "width": 250,
              "height": 132,
              "fill": "#FFFFFF",
              "children": [
                "✓ icon",
                "Órdenes completadas",
                "318",
                "+24 completadas"
              ]
            },
            {
              "name": "KpiCard/Tiempo promedio",
              "type": "FRAME",
              "width": 250,
              "height": 132,
              "fill": "#FFFFFF",
              "children": [
                "⏱ icon",
                "Tiempo promedio",
                "2.4d",
                "-15% vs baseline"
              ]
            },
            {
              "name": "KpiCard/Tasa de cumplimiento",
              "type": "FRAME",
              "width": 250,
              "height": 132,
              "fill": "#FFFFFF",
              "children": [
                "★ icon",
                "Tasa de cumplimiento",
                "78%",
                "+18 pts hacia meta"
              ]
            },
            {
              "name": "TrendChart/Tendencia mensual",
              "type": "FRAME",
              "width": 640,
              "height": 330,
              "fill": "#FFFFFF",
              "children": [
                "Tendencia mensual de unidades despachadas",
                "Unidades por mes, comparativo operativo",
                "Grid line",
                "Grid line",
                "Grid line",
                "Grid line",
                "Grid line",
                "Despachos line segment",
                "Despachos line segment",
                "Despachos line segment",
                "Despachos line segment",
                "Despachos line segment",
                "Dato Ene",
                "Ene",
                "Dato Feb",
                "Feb",
                "Dato Mar",
                "Mar",
                "Dato Abr",
                "Abr",
                "Dato May",
                "May",
                "Dato Jun",
                "Jun",
                "Badge/+12.4% vs ant."
              ]
            },
            {
              "name": "PlantChart/Volumen por planta",
              "type": "FRAME",
              "width": 400,
              "height": 330,
              "fill": "#FFFFFF",
              "children": [
                "Volumen por planta",
                "Unidades despachadas esta semana",
                "Bar/Norte",
                "Norte",
                "2790",
                "Bar/Centro",
                "Centro",
                "2160",
                "Bar/Sur",
                "Sur",
                "1728",
                "Bar/Pacífico",
                "Pacífico",
                "1296"
              ]
            },
            {
              "name": "OrdersTable/Órdenes recientes",
              "type": "FRAME",
              "width": 1064,
              "height": 382,
              "fill": "#FFFFFF",
              "children": [
                "Órdenes recientes",
                "Despachos desde plantas hacia centros de d...",
                "PrimaryButton/Crear Orden",
                "Table header",
                "Norte",
                "CD Monterrey",
                "1,240",
                "Badge/Entregada",
                "12 May 2026",
                "13 May 2026",
                "Alternate row",
                "Centro",
                "CD Bajío",
                "860",
                "Badge/En tránsito",
                "12 May 2026",
                "14 May 2026",
                "Sur",
                "CD Mérida",
                "520",
                "Badge/Pendiente",
                "13 May 2026",
                "15 May 2026",
                "Alternate row",
                "Pacífico",
                "CD Tijuana",
                "310",
                "Badge/Cancelada",
                "11 May 2026",
                "-",
                "Norte",
                "CD Saltillo",
                "1,080",
                "Badge/Entregada",
                "10 May 2026",
                "12 May 2026",
                "Mostrando 1-5 de 42 órdenes",
                "Página 1 de 5"
              ]
            },
            {
              "name": "OrderForm/Crear nueva orden",
              "type": "FRAME",
              "width": 1064,
              "height": 244,
              "fill": "#FFFFFF",
              "children": [
                "Crear nueva orden",
                "Formulario rápido para registrar un despac...",
                "Planta",
                "Select/Planta",
                "Centro destino",
                "Select/Centro destino",
                "Estado",
                "Select/Estado",
                "Fecha despacho",
                "Select/Fecha despacho",
                "Cantidad",
                "Input/Cantidad",
                "PrimaryButton/Guardar",
                "Toast/Orden creada"
              ]
            },
            {
              "name": "DistroViz · logística manufactura · MVP lo...",
              "type": "TEXT",
              "width": 500,
              "height": 16,
              "fill": "#6B7280"
            }
          ]
        }
      ]
    }
  ],
  "/figma_frame_specs/1/frames/0/sections/4/children/3": "Select/Volumen por Planta",
  "/figma_frame_specs/1/frames/0/sections/4/children": [
    "Planta de Origen",
    "Select/Planta de Origen",
    "Estado de Orden",
    "Select/Estado de Orden",
    "Volumen por Planta",
    "Select/Volumen por Planta",
    "Badge/Actualizado"
  ]
}
```

## Figma MCP Artifacts

### get_metadata

```json
{
  "success": true,
  "result": {
    "success": true,
    "action": "get_metadata",
    "auth_required": false,
    "message": "Retrieved top-level Figma document metadata.",
    "figma": {
      "file_key": "FkqUfGFTHxwD9UqUZ0JjoY",
      "file_url": "https://www.figma.com/design/FkqUfGFTHxwD9UqUZ0JjoY",
      "metadata": "No nodeId was provided. Listing the top-level pages of the document. Call get_metadata again with one of the page ids below (or any node id underneath) to get the XML metadata for that subtree.\n\nTop-level pages of the document:\n- 0:1: Design System"
    }
  },
  "auth_required": false,
  "provider": "codex",
  "return_code": 0,
  "model": null
}
```

### get_design_context

```json
{
  "success": true,
  "result": {
    "success": true,
    "action": "get_design_context",
    "auth_required": false,
    "message": "Retrieved React + TypeScript + Tailwind design context for the Design System Overview frame.",
    "figma": {
      "file_key": "FkqUfGFTHxwD9UqUZ0JjoY",
      "file_url": "https://www.figma.com/design/FkqUfGFTHxwD9UqUZ0JjoY",
      "page": {
        "node_id": "0:1",
        "name": "Design System"
      },
      "node": {
        "node_id": "3:2",
        "name": "Design System Overview"
      },
      "context_summary": {
        "component": "DesignSystemOverview",
        "frameworks": "React",
        "languages": "TypeScript",
        "implementation_target": "React + TypeScript + Tailwind CSS",
        "tokens": {
          "primary": "#2563EB",
          "primary_hover": "#1D4ED8",
          "primary_light": "#DBEAFE",
          "success": "#16A34A",
          "warning": "#EAB308",
          "danger": "#DC2626",
          "background_light": "#F9FAFB",
          "background_dark": "#111827",
          "surface_light": "#FFFFFF",
          "surface_dark": "#1F2937",
          "text_primary_light": "#111827",
          "text_secondary_light": "#6B7280",
          "border_light": "#E5E7EB"
        },
        "typography": [
          "Inter Bold 32/40",
          "Inter Semi Bold 20/28",
          "Inter Semi Bold 16/24",
          "Inter Regular 14/20",
          "Inter Regular 12/16"
        ],
        "spacing": [
          "xs 4px",
          "sm 8px",
          "md 16px",
          "lg 24px",
          "xl 32px",
          "2xl 48px"
        ],
        "radii": [
          "sm 4px",
          "md 8px",
          "lg 12px",
          "full 9999px"
        ],
        "base_components": [
          "Header",
          "FilterBar",
          "KpiCard",
          "TrendChart",
          "PlantChart",
          "OrdersTable",
          "OrderForm",
          "Toast",
          "ErrorBanner",
          "PrimaryButton",
          "Select",
          "Badge"
        ],
        "product_notes": "DistroViz is a professional distribution/manufacturing logistics dashboard focused on KPIs, filters, order states, bottleneck detection, light/dark mode, Lucide icons, and smooth interactions."
      }
    }
  },
  "auth_required": false,
  "provider": "codex",
  "return_code": 0,
  "model": null
}
```

### get_variable_defs

```json
{
  "success": true,
  "result": {
    "success": true,
    "action": "get_variable_defs",
    "auth_required": false,
    "message": "No Figma variables or styles were found for the file; the file contains one top-level page named \"Design System\".",
    "figma": {
      "file_key": "FkqUfGFTHxwD9UqUZ0JjoY",
      "file_url": "https://www.figma.com/design/FkqUfGFTHxwD9UqUZ0JjoY",
      "node_id": "0:1",
      "pages": [
        {
          "node_id": "0:1",
          "name": "Design System"
        }
      ],
      "variables": {},
      "styles": {},
      "notes": [
        "get_variable_defs was called for node 0:1; the tool reported no selected layer requirement for variable extraction.",
        "A design system asset search for variables/styles returned empty arrays."
      ]
    }
  },
  "auth_required": false,
  "provider": "codex",
  "return_code": 0,
  "model": null
}
```

### get_code_connect_map

```json
{
  "success": false,
  "result": {
    "success": false,
    "action": "get_code_connect_map",
    "auth_required": false,
    "message": "Unable to retrieve Code Connect mappings: the authenticated Figma account needs a Developer seat in an Organization or Enterprise plan to access Code Connect.",
    "figma": {
      "file_key": "FkqUfGFTHxwD9UqUZ0JjoY",
      "debug_uuid": "5254505c-a21e-4656-9696-2632c2c0d3a7",
      "code_connect_map": null
    }
  },
  "auth_required": false,
  "provider": "codex",
  "return_code": 0,
  "model": null,
  "error": "Unable to retrieve Code Connect mappings: the authenticated Figma account needs a Developer seat in an Organization or Enterprise plan to access Code Connect."
}
```

### get_screenshot

```json
{
  "success": true,
  "result": {
    "success": true,
    "action": "get_screenshot",
    "auth_required": false,
    "message": "Screenshot generated for Figma file root node 0:1.",
    "figma": {
      "file_key": "FkqUfGFTHxwD9UqUZ0JjoY",
      "node_id": "0:1",
      "image_url": "https://www.figma.com/api/mcp/asset/d4eb49e2-01e8-4bbf-ab02-ee1bba1b3453",
      "width": 1200,
      "height": 10,
      "format": "png",
      "original_width": 1200,
      "original_height": 10
    }
  },
  "auth_required": false,
  "provider": "codex",
  "return_code": 0,
  "model": null
}
```

### create_design_system_rules

```json
{
  "success": true,
  "result": {
    "success": true,
    "action": "create_design_system_rules",
    "auth_required": false,
    "message": "Generated React + TypeScript + Tailwind design system translation rules from the Figma file metadata.",
    "figma": {
      "file_key": "FkqUfGFTHxwD9UqUZ0JjoY",
      "file_url": "https://www.figma.com/design/FkqUfGFTHxwD9UqUZ0JjoY",
      "suggested_path": "docs/design-system-rules.md",
      "rules_content": "# Design System Implementation Rules\n\nTarget stack: React + TypeScript + Tailwind CSS.\n\nUse the DistroViz design system as the source of truth. Implement a professional logistics/manufacturing dashboard focused on KPIs, distribution trends, plant volume, order tables, and order creation workflows.\n\n## Tokens\nMap Figma colors to Tailwind theme tokens: primary #2563EB, primary_hover #1D4ED8, primary_light #DBEAFE, success #16A34A, success_light #DCFCE7, warning #EAB308, warning_light #FEF9C3, danger #DC2626, danger_light #FEE2E2, info #3B82F6, background_light #F9FAFB, background_dark #111827, surface_light #FFFFFF, surface_dark #1F2937, text_primary_light #111827, text_primary_dark #F9FAFB, text_secondary_light #6B7280, text_secondary_dark #9CA3AF, border_light #E5E7EB, border_dark #374151. Chart colors: #2563EB, #16A34A, #EAB308, #DC2626, #8B5CF6, #EC4899.\n\n## Typography\nUse Inter. H1: 24px/32px bold. H2: 20px/28px semibold. H3: 16px/24px semibold. Body: 14px/20px regular. Small: 12px/16px regular. KPI value: 32px/40px bold. KPI label: 14px/20px medium.\n\n## Spacing And Shape\nUse spacing tokens xs 4px, sm 8px, md 16px, lg 24px, xl 32px, 2xl 48px. Radius tokens: sm 4px, md 8px, lg 12px, full 9999px. Prefer md radius for cards, inputs, and dashboard panels.\n\n## Components\nCreate reusable React components for Header, FilterBar, KpiCard, TrendChart, PlantChart, OrdersTable, OrderForm, Toast, ErrorBanner, PrimaryButton, Select, and Badge. Components should accept typed props, expose loading/error states where relevant, and use tokens rather than hard-coded one-off styles.\n\n## UI Behavior\nUse Lucide icons at 20px, stroke width 2. Apply hover transitions around 300ms, tooltip fades around 200ms, and animated loading spinners. Support light and dark mode using token pairs. Keep layouts dense, readable, and operational rather than marketing-oriented.\n\n## Tailwind Guidance\nExtend tailwind.config with semantic token names, then consume classes like bg-primary, text-text-primary-light, border-border-light, and dark:bg-surface-dark. Avoid arbitrary colors unless a Figma token is missing. Use responsive grid layouts for KPI cards and dashboard charts, preserving hierarchy and scanability."
    }
  },
  "auth_required": false,
  "provider": "codex",
  "return_code": 0,
  "model": null
}
```