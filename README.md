# 🏦 PluriOne — Prototipo de Banca Digital

[![Estado del Proyecto](https://img.shields.io/badge/Estado-En%20Desarrollo-blue)](https://github.com/Juander161/Proyecto_PluriOne)
[![Versión](https://img.shields.io/badge/Versión-1.0-green)](https://github.com/Juander161/Proyecto_PluriOne/releases)
[![Licencia](https://img.shields.io/badge/Licencia-MIT-yellow)](LICENSE)

> Prototipo funcional de alta fidelidad para la **Optimización de la Experiencia de Usuario** en el canal digital bancario de **PluriOne Bank**.

---

## 📋 Tabla de Contenidos

- [Descripción General](#descripción-general)
- [Características](#características)
- [Estructura del Proyecto](#estructura-del-proyecto)
- [Tecnologías Utilizadas](#tecnologías-utilizadas)
- [Instalación y Uso](#instalación-y-uso)
- [Flujos Principales](#flujos-principales)
- [Capturas de Pantalla](#capturas-de-pantalla)
- [Diagramas del Sistema](#diagramas-del-sistema)
- [Documentación Técnica](#documentación-técnica)
- [Contribución](#contribución)
- [Equipo](#equipo)

---

## 📌 Descripción General

**PluriOne** es un prototipo de banca digital desarrollado como parte de un proyecto de investigación UX para optimizar la experiencia de usuario en canales digitales bancarios. El prototipo simula los flujos principales de una aplicación bancaria real:

- ✅ Autenticación segura
- ✅ Dashboard con resumen de cuentas
- ✅ Transferencias entre cuentas
- ✅ Pago de servicios y facturas
- ✅ Administración de tarjetas
- ✅ Historial de transacciones

> **⚠️ IMPORTANTE:** Este es un prototipo funcional con datos simulados. No procesa datos financieros reales.

---

## ✨ Características

| Característica | Descripción |
|----------------|-------------|
| 🔐 Autenticación | Flujo completo de login con validación |
| 📊 Dashboard | Vista consolidada de cuentas y saldo total |
| 💸 Transferencias | Transferencias entre cuentas con validación |
| 💳 Tarjetas | Gestión de tarjetas de débito y crédito |
| 📜 Historial | Historial completo de transacciones filtrable |
| 📱 Responsivo | Diseño adaptado a móvil, tablet y escritorio |
| ♿ Accesible | Cumple WCAG 2.1 Nivel AA |
| 🎨 Diseño Formal | Paleta corporativa profesional |

---

## 📁 Estructura del Proyecto

```
Proyecto_Bancario/
│
├── 📄 index.html              # Página de inicio / Login
├── 📄 dashboard.html          # Panel principal del usuario
├── 📄 transferencias.html     # Módulo de transferencias
├── 📄 pagos.html              # Módulo de pagos y servicios
├── 📄 tarjetas.html           # Módulo de tarjetas
├── 📄 historial.html          # Historial de transacciones
│
├── 📁 css/
│   ├── design-system.css      # Tokens del sistema de diseño
│   ├── layout.css             # Estructura y distribución
│   └── components.css         # Componentes reutilizables
│
├── 📁 js/
│   ├── app.js                 # Lógica principal de la aplicación
│   ├── auth.js                # Módulo de autenticación
│   ├── data.js                # Datos mock y estado de la app
│   └── transfers.js           # Lógica de transferencias
│
├── 📁 diagramas/
│   ├── guia_diagramas.md              # Guía de lectura de diagramas
│   ├── diagrama1_flujo_general.html   # Flujo general del desarrollo
│   ├── diagrama2_autenticacion.html   # Flujo de autenticación
│   ├── diagrama3_transferencia.html   # Flujo de transferencias
│   ├── diagrama4_consulta_cuenta.html # Flujo de consulta de cuenta
│   └── diagrama5_arquitectura.html    # Arquitectura técnica
│
├── 📄 requerimientos.md       # PRD - Documento de requerimientos
├── 📄 README.md               # Este archivo
├── 📄 CHANGELOG.md            # Registro de cambios
└── 📄 CONTRIBUTING.md         # Guía de contribución
```

---

## 🛠️ Tecnologías Utilizadas

| Tecnología | Versión | Uso |
|------------|---------|-----|
| HTML5 | — | Estructura semántica |
| CSS3 | — | Estilos y animaciones |
| JavaScript | ES6+ | Lógica e interactividad |
| Inter (Google Fonts) | — | Tipografía |
| SVG | — | Iconografía |

> El proyecto **no tiene dependencias externas** ni requiere instalación de paquetes. Es un prototipo puro de front-end.

---

## 🚀 Instalación y Uso

### Opción 1: Abrir directamente

1. Clona el repositorio:
   ```bash
   git clone https://github.com/Juander161/Proyecto_PluriOne.git
   ```

2. Navega al directorio:
   ```bash
   cd Proyecto_PluriOne
   ```

3. Abre `index.html` en tu navegador.

### Opción 2: Servidor local (recomendado)

```bash
# Con Python 3
python -m http.server 8080

# Con Node.js (npx)
npx serve .
```

Luego visita `http://localhost:8080`

### Credenciales de prueba

| Usuario | Contraseña |
|---------|------------|
| `usuario@banco.com` | `1234` |
| `admin@banco.com` | `admin` |

---

## 🔄 Flujos Principales

### 1. Autenticación
```
Login → Validación → Dashboard
         ↓ (error)
      Mensaje de error → Retry
```

### 2. Transferencia
```
Dashboard → Transferencias → Seleccionar cuenta origen
         → Ingresar cuenta destino → Ingresar monto
         → Confirmar → Resultado
```

### 3. Consulta de Historial
```
Dashboard → Historial → Filtros → Detalle de transacción
```

---

## 📊 Diagramas del Sistema

El proyecto incluye **5 diagramas interactivos** en la carpeta `/diagramas`:

| Diagrama | Descripción |
|----------|-------------|
| [Flujo General](diagramas/diagrama1_flujo_general.html) | Mapa completo del ciclo de desarrollo |
| [Autenticación](diagramas/diagrama2_autenticacion.html) | Flujo detallado del proceso de login |
| [Transferencias](diagramas/diagrama3_transferencia.html) | Pasos del flujo de transferencia |
| [Consulta de Cuenta](diagramas/diagrama4_consulta_cuenta.html) | Flujo de consulta de saldos |
| [Arquitectura](diagramas/diagrama5_arquitectura.html) | Arquitectura técnica del prototipo |

---

## 📚 Documentación Técnica

- 📄 [Requerimientos del Producto (PRD)](requerimientos.md)
- 📊 [Guía de Diagramas](diagramas/guia_diagramas.md)
- 🔄 [CHANGELOG](CHANGELOG.md)
- 🤝 [Guía de Contribución](CONTRIBUTING.md)

---

## 🤝 Contribución

¿Quieres contribuir? Lee nuestra [Guía de Contribución](CONTRIBUTING.md).

---

## 👥 Equipo

| Rol | Responsabilidad |
|-----|----------------|
| Product Owner | Definición de requerimientos y visión |
| UX Designer | Diseño de interfaces y flujos |
| Frontend Developer | Implementación del prototipo |
| UX Researcher | Pruebas de usabilidad |

---

## 📄 Licencia

Este proyecto está bajo la Licencia MIT. Ver el archivo [LICENSE](LICENSE) para más detalles.

---

*© 2026 PluriOne Bank — Proyecto de Investigación UX*
