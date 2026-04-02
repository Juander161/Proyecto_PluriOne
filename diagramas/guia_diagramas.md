# Guía de Diagramas — Proyecto Bancario Digital
**Versión:** 1.0 | **Fecha:** Marzo 2026 | **Proyecto:** Optimización UX Canal Digital Bancario

> Esta guía describe la estructura textual de cada diagrama para su recreación en plataformas como Lucidchart, Miro, draw.io, Figma o cualquier herramienta de diagramación. Los archivos HTML/CSS de esta carpeta son versiones visuales de referencia para captura de pantalla.

---

## Diagrama 1: Flujo General del Proceso de Desarrollo (BPMN 2.0)

**Tipo:** Diagrama de proceso con carriles (Swimlane / Pool BPMN 2.0)
**Notación:** BPMN 2.0 o Flujograma estándar coloreado por carril

### Descripción General
Muestra el ciclo de vida completo del proyecto desde el análisis del brief inicial hasta el despliegue en GitHub Pages, con cuatro actores representados como carriles horizontales.

### Carriles (Swimlanes)
| # | Carril | Color sugerido |
|---|--------|----------------|
| 1 | Practicante / Equipo de Diseño | Azul claro (#E3F0FF) |
| 2 | Instructores PluriOne | Verde claro (#E8F5E9) |
| 3 | Stakeholders Bancarios | Amarillo claro (#FFF9E3) |
| 4 | Herramientas (Figma, Maze, GitHub) | Gris claro (#F5F5F5) |

### Nodos y Flujo

```
[INICIO] ◯ (evento de inicio — carril Practicante)
   │
   ▼
[Análisis del Brief] □ (carril Practicante)
   │
   ▼
[Investigación UX / Benchmarking] □ (carril Practicante)
   │──────────────────────────────────────► [Confluence / Notion: Documento de investigación] □ (carril Herramientas)
   ▼
[Definición de Personas y User Stories] □ (carril Practicante)
   │
   ▼
[Wireframes de baja fidelidad] □ (carril Practicante)
   │
   ▼
◇ ¿Wireframes aprobados por Instructores? (carril Instructores)
   │ NO ──► [Revisar y ajustar wireframes] □ (carril Practicante) ──► (vuelve al rombo)
   │ SÍ
   ▼
[Diseño de alta fidelidad en Figma] □ (carril Practicante)
   │──────────────────────────────────────► [Figma: archivo de diseño] □ (carril Herramientas)
   ▼
◇ ¿Diseño aprobado por Stakeholders? (carril Stakeholders Bancarios)
   │ NO ──► [Incorporar feedback de negocio] □ (carril Practicante) ──► (vuelve al rombo)
   │ SÍ
   ▼
[Desarrollo del prototipo HTML/CSS/JS] □ (carril Practicante)
   │──────────────────────────────────────► [VS Code / GitHub: repositorio] □ (carril Herramientas)
   ▼
[Configuración de pruebas de usabilidad] □ (carril Practicante)
   │──────────────────────────────────────► [Maze / Hotjar: setup de test] □ (carril Herramientas)
   ▼
[Ejecución de pruebas con usuarios reales] □ (carril Practicante)
   │
   ▼
◇ ¿Métricas cumplen KPIs? (SUS ≥ 70, Completion Rate ≥ 85%) (carril Instructores)
   │ NO ──► [Iterar diseño según hallazgos] □ (carril Practicante) ──► (vuelve a diseño Figma)
   │ SÍ
   ▼
[Documentación final y reporte de hallazgos] □ (carril Practicante)
   │
   ▼
◇ ¿Entregables finales aprobados? (carril Instructores + Stakeholders)
   │ NO ──► [Ajustes finales de documentación] □
   │ SÍ
   ▼
[Despliegue en GitHub Pages] □ (carril Practicante)
   │──────────────────────────────────────► [GitHub Pages: URL pública] □ (carril Herramientas)
   ▼
[FIN] ◯ (evento de fin)
```

### Decisiones clave (rombos)
1. **¿Wireframes aprobados?** — por Instructores PluriOne
2. **¿Diseño aprobado por Stakeholders?** — por área de negocio bancario
3. **¿KPIs cumplidos?** — SUS ≥ 70, Completion Rate ≥ 85%, Error Rate ≤ 5%
4. **¿Entregables finales aprobados?** — revisión conjunta Instructores + Stakeholders

### Elementos de apoyo
- Adjuntar nota de referencia al PRD sección 12.1 (Fases del proyecto)
- Incluir hito de timeline por semanas (Semanas 1-10)

---

## Diagrama 2: Flujo de Autenticación — UC-001

**Tipo:** Diagrama de flujo estándar (Flowchart)
**Caso de uso:** UC-001 User Login | PRD RF01, RF03, RF04

### Descripción General
Documenta el proceso completo de login del usuario desde que abre la app hasta que accede al dashboard o gestiona errores de credenciales.

### Nodos y Flujo

```
[INICIO] ◯
   │
   ▼
[Usuario abre la aplicación bancaria] □
   │
   ▼
[Sistema muestra pantalla de login] □ (estado: index.html)
   │
   ▼
[Usuario ingresa email y contraseña] □
   │
   ▼
[Usuario hace clic en "Ingresar"] □
   │
   ▼
[Sistema muestra estado: CARGANDO] □ (spinner de validación)
   │
   ▼
◇ ¿Credenciales válidas? (validación en AUTH.login())
   │
   ├── SÍ ──────────────────────────────────────────────────────────────────────►
   │                                                                              │
   │                                                                              ▼
   │                                                            [Sistema crea sesión en sessionStorage] □
   │                                                                              │
   │                                                                              ▼
   │                                                   [Sistema inicia temporizador 15 min (AUTH._startTimer)] □
   │                                                                              │
   │                                                                              ▼
   │                                                            [Redirección a dashboard.html] □
   │                                                                              │
   │                                                                              ▼
   │                                                                       [FIN — ÉXITO] ◯
   │
   └── NO
         │
         ▼
        ◇ ¿Es el tercer intento fallido?
         │
         ├── SÍ ──► [Sistema bloquea formulario temporalmente] □
         │               │
         │               ▼
         │          [Muestra mensaje: "Cuenta bloqueada temporalmente"] □
         │               │
         │               ▼
         │          [Opción: "¿Olvidó su contraseña?"] □
         │               │
         │               ▼
         │         [Usuario hace clic en recuperar contraseña] □
         │               │
         │               ▼
         │          [Sistema muestra formulario de recuperación] □
         │               │
         │               ▼
         │          [Usuario ingresa email de recuperación] □
         │               │
         │               ▼
         │          [Sistema envía (simula) email de recuperación] □
         │               │
         │               ▼
         │          [FIN — FLUJO ALTERNATIVO] ◯
         │
         └── NO ──► [Sistema muestra error: "Credenciales incorrectas"] □
                        │
                        ▼
                   [Incrementa contador de intentos] □
                        │
                        ▼
                   [Formulario permanece activo para reintento] □
                        │
                        └──────────────────────────────────► (vuelve a "Usuario ingresa email y contraseña")
```

### Estados del sistema
| Estado | Descripción | UI correspondiente |
|--------|-------------|-------------------|
| Carga | Validando credenciales | Spinner / botón deshabilitado |
| Error leve | 1er o 2do intento fallido | Mensaje rojo bajo el formulario |
| Error bloqueante | 3er intento fallido | Formulario bloqueado + opción recuperación |
| Éxito | Credenciales válidas | Redirección a dashboard con sesión activa |

### Notas técnicas
- Lógica en `AUTH.login()` → `js/auth.js`
- Sesión guardada en `sessionStorage` con clave `banco_session`
- Timeout de sesión: 15 minutos de inactividad
- Flujo de recuperación: simulado (no conectado a backend real)

---

## Diagrama 3: Flujo de Transferencia Bancaria — UC-002

**Tipo:** Diagrama de flujo estándar (Flowchart)
**Caso de uso:** UC-002 Execute Transfer | PRD RF08, RF09, RF10

### Descripción General
Muestra el proceso completo de una transferencia bancaria desde que el usuario selecciona "Transferir" en el dashboard hasta que ve el comprobante final.

### Nodos y Flujo

```
[INICIO] ◯ (usuario autenticado en dashboard)
   │
   ▼
[Usuario selecciona "Transferir" en el menú] □ (dashboard.html → transferencias.html)
   │
   ▼
═══════════════════ PASO 1: Datos de la Transferencia ═══════════════════
   │
   ▼
[Sistema muestra el formulario de transferencia (Paso 1/3)] □
   │
   ▼
[Usuario selecciona cuenta de origen] □ (dropdown con saldo disponible)
   │
   ▼
[Sistema muestra saldo disponible de la cuenta] □
   │
   ▼
[Usuario selecciona destinatario] □ (dropdown MOCK_RECIPIENTS)
   │
   ▼
[Usuario ingresa monto a transferir] □
   │
   ▼
[Usuario ingresa concepto/descripción] □
   │
   ▼
[Usuario hace clic en "Continuar"] □
   │
   ▼
◇ ¿Todos los campos están completos?
   │ NO ──► [Sistema muestra errores de validación por campo] □ ──► (vuelve al formulario)
   │ SÍ
   ▼
◇ ¿Saldo suficiente? (amount ≤ srcAcc.available)
   │ NO ──► [Error: "Fondos insuficientes. Disponible: Q XX,XXX.XX"] □ ──► (vuelve al formulario)
   │ SÍ
   ▼

═══════════════════ PASO 2: Confirmación ═══════════════════
   │
   ▼
[Sistema muestra resumen de la operación] □
   │  - Cuenta origen + número
   │  - Destinatario
   │  - Monto
   │  - Concepto
   │  - Saldo resultante post-transferencia
   │  - Número de referencia
   │
   ▼
◇ ¿Usuario confirma la operación?
   │ NO (Regresar) ──► [Regresa a Paso 1 con datos conservados] □
   │ SÍ (Confirmar)
   ▼

═══════════════════ PASO 3: Procesamiento ═══════════════════
   │
   ▼
[Sistema muestra estado: PROCESANDO (1.8 segundos)] □ (loader animado)
   │
   ▼
[Sistema actualiza saldo en mock data (updateMockBalance)] □
   │
   ▼
[Sistema agrega transacción al historial (MOCK_TRANSACTIONS)] □
   │
   ▼
[Sistema muestra COMPROBANTE DE ÉXITO] □
   │  - Monto transferido
   │  - Nombre del destinatario
   │  - Número de referencia (REF-timestamp)
   │  - Toast: "¡Transferencia realizada con éxito!"
   │
   ▼
◇ ¿Qué desea hacer el usuario?
   ├── "Nueva Transferencia" ──► [Reinicia el wizard, limpia datos] □ ──► (vuelve a Paso 1)
   └── "Ir al Dashboard" ──► [Redirección a dashboard.html] □
                                    │
                                    ▼
                               [FIN] ◯
```

### Validaciones en el flujo
| Validación | Condición | Mensaje de error |
|------------|-----------|-----------------|
| Cuenta origen | Requerido | "Seleccione la cuenta de origen" |
| Destinatario | Requerido | "Seleccione o ingrese el destinatario" |
| Monto | > 0 y numérico | "Ingrese un monto válido mayor a Q 0.00" |
| Concepto | No vacío | "El concepto de la transferencia es requerido" |
| Fondos | amount ≤ available | "Fondos insuficientes. Disponible: Q XX" |

### Notas técnicas
- Lógica en `js/transfers.js` — funciones: `validateStep()`, `renderConfirmation()`, `processTransfer()`
- Wizard de 3 pasos: formulario → confirmación → comprobante
- Procesamiento simulado con `setTimeout(1800ms)`

---

## Diagrama 4: Flujo de Consulta de Cuenta — UC-003

**Tipo:** Diagrama de flujo estándar (Flowchart)
**Caso de uso:** UC-003 View Account Details | PRD RF05, RF06, RF07

### Descripción General
Representa el proceso de consulta de saldos y movimientos desde el dashboard hasta la navegación por el historial con filtros.

### Nodos y Flujo

```
[INICIO] ◯ (usuario llega al dashboard)
   │
   ▼

═══════════════════ VISTA DASHBOARD ═══════════════════
   │
   ▼
[Sistema solicita datos de cuentas al mock (MOCK_ACCOUNTS)] □
   │
   ▼
[Estado: CARGANDO — Skeleton screens animados] □
   │
   ▼
◇ ¿Datos cargados correctamente?
   │ NO (error de conectividad simulado)
   │      │
   │      ▼
   │ [Sistema muestra error de conectividad] □
   │      │
   │      ▼
   │ [Botón "Reintentar"] □
   │      │
   │      └──────────────────────────────────► (vuelve a solicitar datos)
   │
   │ SÍ
   ▼
[Sistema muestra tarjetas de cuenta con saldos] □
   │  - Cuenta de Ahorros + saldo total + disponible
   │  - Cuenta Corriente + saldo total + disponible
   │  - Tarjeta de Crédito + límite + disponible
   │
   ▼
[Usuario visualiza resumen de movimientos recientes] □
   │
   ▼
◇ ¿El usuario quiere ver más movimientos?
   │ NO ──► [Usuario permanece en dashboard] □ ──► [FIN parcial]
   │ SÍ
   ▼

═══════════════════ VISTA HISTORIAL (historial.html) ═══════════════════
   │
   ▼
[Usuario hace clic en una cuenta específica o en "Ver historial"] □
   │
   ▼
[Sistema carga historial de movimientos (MOCK_TRANSACTIONS)] □
   │
   ▼
[Estado: CARGANDO — Skeleton screens de filas de transacciones] □
   │
   ▼
◇ ¿Transacciones cargadas?
   │ NO ──► [Error: "No se pudieron cargar los movimientos"] □ + botón Reintentar
   │ SÍ
   ▼
[Sistema muestra lista de movimientos cronológicos] □
   │  Columnas: Fecha | Descripción | Categoría | Monto (débito/crédito)
   │
   ▼
◇ ¿Usuario aplica filtros?
   │ NO ──► [Muestra todos los movimientos] □
   │ SÍ
   ▼
[Sistema muestra panel de filtros] □
   │  - Filtro por tipo (débito / crédito / todos)
   │  - Filtro por fecha (rango)
   │  - Filtro por categoría (transferencia, pago, servicio)
   │
   ▼
[Sistema actualiza lista según filtros aplicados] □
   │
   ▼
◇ ¿Usuario selecciona un movimiento individual?
   │ NO ──► [Permanece en lista filtrada] □
   │ SÍ
   ▼
[Sistema muestra detalle del movimiento] □
   │  - Referencia / ID
   │  - Fecha y hora exacta
   │  - Descripción completa
   │  - Monto y saldo posterior
   │  - Categoría
   │
   ▼
[Usuario puede volver a la lista o al dashboard] □
   │
   ▼
[FIN] ◯
```

### Estados del sistema
| Estado | Descripción | UI |
|--------|-------------|-----|
| Cargando | Obteniendo datos mock | Skeleton screens (rectángulos animados) |
| Error conectividad | Falla en lectura de datos | Banner de error + botón Reintentar |
| Sin movimientos | Cuenta sin transacciones | Estado vacío con ilustración |
| Éxito | Datos cargados | Lista de transacciones + filtros activos |

### Notas técnicas
- Datos en `js/data.js` → objetos `MOCK_ACCOUNTS` y `MOCK_TRANSACTIONS`
- Vista: `historial.html`
- Filtros: operan sobre el array de transacciones en memoria del cliente

---

## Diagrama 5: Arquitectura Técnica del Prototipo

**Tipo:** Diagrama de arquitectura por capas
**Referencia:** PRD sección 10.2 Architecture

### Descripción General
Muestra las tres capas del sistema prototipo y sus componentes internos, con las integraciones entre capas.

### Estructura de Capas

```
╔══════════════════════════════════════════════════════════════════════╗
║                   CAPA DE PRESENTACIÓN                              ║
║                                                                      ║
║  ┌─────────────────┐  ┌─────────────────┐  ┌──────────────────────┐ ║
║  │      FIGMA      │  │  Design System  │  │   Assets / Recursos  │ ║
║  │  • Prototipos   │  │  • Tokens CSS   │  │  • Iconos SVG        │ ║
║  │    alta fid.    │  │  • Paleta       │  │  • Fuente Inter      │ ║
║  │  • Wireframes   │  │    #0066CC      │  │  • Imágenes mock     │ ║
║  │  • Componentes  │  │  • Tipografía   │  │  • Animaciones CSS   │ ║
║  │  • User Flows   │  │    Inter        │  │                      │ ║
║  └─────────────────┘  └─────────────────┘  └──────────────────────┘ ║
╚══════════════════════════════╤═══════════════════════════════════════╝
                               │
                   [Especificaciones de diseño]
                   [Tokens CSS / Variables]
                               │
                               ▼
╔══════════════════════════════════════════════════════════════════════╗
║                   CAPA DE DATOS MOCK                                ║
║                                                                      ║
║  ┌─────────────────┐  ┌─────────────────┐  ┌──────────────────────┐ ║
║  │ JSON Templates  │  │   Mock API      │  │  State Simulator     │ ║
║  │  • MOCK_USERS   │  │  • AUTH.login() │  │  • sessionStorage    │ ║
║  │  • MOCK_ACCOUNTS│  │  • AUTH.logout()│  │  • Estado de UI      │ ║
║  │  • MOCK_TRANS.  │  │  • Validaciones │  │  • Timer de sesión   │ ║
║  │  • MOCK_RECIP.  │  │  • Transfers.js │  │    (15 min)          │ ║
║  │    (data.js)    │  │  • CRUD mock    │  │  • Balance updates   │ ║
║  └─────────────────┘  └─────────────────┘  └──────────────────────┘ ║
╚══════════════════════════════╤═══════════════════════════════════════╝
                               │
                   [Eventos de usuario / métricas]
                   [Grabaciones de sesión]
                               │
                               ▼
╔══════════════════════════════════════════════════════════════════════╗
║                   CAPA DE VALIDACIÓN                                ║
║                                                                      ║
║  ┌─────────────────┐  ┌─────────────────┐  ┌──────────────────────┐ ║
║  │      MAZE       │  │     HOTJAR      │  │      POSTMAN         │ ║
║  │  • Tests de     │  │  • Heatmaps     │  │  • Validación de     │ ║
║  │    usabilidad   │  │  • Grabaciones  │  │    flujos mock       │ ║
║  │  • Métricas NPS │  │    de sesión    │  │  • Endpoints         │ ║
║  │  • Task success │  │  • Embudos de   │  │    simulados         │ ║
║  │  • Click maps   │  │    conversión   │  │  • Contratos API     │ ║
║  └─────────────────┘  └─────────────────┘  └──────────────────────┘ ║
╚══════════════════════════════════════════════════════════════════════╝
```

### Integraciones entre capas (flechas etiquetadas)
| Origen | Destino | Etiqueta / Protocolo |
|--------|---------|----------------------|
| Capa Presentación → Capa Datos | Especificaciones CSS | Variables CSS (design-system.css) |
| Capa Presentación → Capa Datos | Llamadas JS | Funciones AUTH, MOCK_DATA |
| Capa Datos → Capa Presentación | Respuesta datos | JSON → render DOM |
| Capa Datos → Capa Validación | Eventos DOM | Clics, navegación, errores |
| Capa Validación → Capa Presentación | Feedback iteración | Hallazgos de usabilidad → rediseño |

### Componentes detallados
| Componente | Tecnología | Archivos relacionados |
|------------|------------|----------------------|
| Prototipo Web | HTML5 / CSS3 / JS ES6+ | `index.html`, `dashboard.html`, `transferencias.html`, `historial.html` |
| Design System | CSS Variables | `css/design-system.css` |
| Componentes UI | CSS + JS | `css/components.css` |
| Mock Data | JavaScript Objects | `js/data.js` |
| Auth Simulator | JavaScript | `js/auth.js` |
| Transfer Logic | JavaScript | `js/transfers.js` |
| Hosting | GitHub Pages | Repositorio público |

---

## Convenciones de Diagramación

### Formas estándar utilizadas
| Forma | Símbolo | Significado |
|-------|---------|-------------|
| Círculo pequeño | ◯ | Evento de inicio / fin |
| Rectángulo | □ | Actividad / Proceso |
| Rombo | ◇ | Decisión (gateway) |
| Rectángulo redondeado | (—) | Estado del sistema |
| Rectángulo con líneas | ▤ | Documento / Artefacto |
| Rectángulo con subdivisiones | ╔╗ | Pool / Carril (BPMN) |

### Paleta de colores sugerida para diagramas
| Elemento | Color HEX | Uso |
|----------|-----------|-----|
| Actividad principal | #0066CC | Acciones del usuario |
| Decisión | #FFC107 | Rombos de gateway |
| Estado de éxito | #28A745 | Flujos positivos |
| Estado de error | #DC3545 | Flujos de error / rechazo |
| Estado de carga | #6C757D | Estados intermedios |
| Fondo de carril | #F5F7FA | Áreas de swimlane |

---

*Generado para el Proyecto: Optimización UX Canal Digital Bancario — Marzo 2026*
*Referencia: PRD v1.0 | UC-001, UC-002, UC-003*
