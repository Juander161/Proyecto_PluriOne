# Guía de Contribución — PluriOne

¡Gracias por tu interés en contribuir al proyecto PluriOne! 🎉

Esta guía describe el proceso para contribuir de manera efectiva.

---

## 📋 Tabla de Contenidos

- [Código de Conducta](#código-de-conducta)
- [Cómo Reportar un Bug](#cómo-reportar-un-bug)
- [Cómo Proponer una Mejora](#cómo-proponer-una-mejora)
- [Flujo de Trabajo Git](#flujo-de-trabajo-git)
- [Convenciones de Código](#convenciones-de-código)
- [Convenciones de Commits](#convenciones-de-commits)
- [Revisión de Pull Requests](#revisión-de-pull-requests)

---

## 📜 Código de Conducta

Este proyecto sigue el [Código de Conducta de Contributor Covenant](https://www.contributor-covenant.org/es/version/2/1/code_of_conduct/).
Al participar, se espera que respetes este código.

---

## 🐛 Cómo Reportar un Bug

1. Verifica que el bug no haya sido reportado previamente en los [Issues](https://github.com/Juander161/Proyecto_PluriOne/issues).
2. Abre un nuevo Issue con el template **Bug Report**.
3. Incluye:
   - Descripción clara del problema
   - Pasos para reproducirlo
   - Comportamiento esperado vs. actual
   - Capturas de pantalla (si aplica)
   - Navegador y versión

---

## 💡 Cómo Proponer una Mejora

1. Abre un nuevo Issue con el template **Feature Request**.
2. Describe la mejora con detalle.
3. Explica el valor que aportaría al proyecto.
4. Si tienes mockups o referencias visuales, inclúyelas.

---

## 🔀 Flujo de Trabajo Git

Este proyecto utiliza **GitHub Flow** con la siguiente estructura de ramas:

```
main                    ← Rama estable y de producción
├── feature/auth        ← Módulo de autenticación
├── feature/dashboard   ← Módulo del dashboard
├── feature/transfers   ← Módulo de transferencias
├── feature/payments    ← Módulo de pagos
├── feature/cards       ← Módulo de tarjetas
├── feature/history     ← Módulo de historial
├── feature/design-system ← Sistema de diseño CSS
├── docs/documentation  ← Documentación general
├── docs/diagrams       ← Diagramas del sistema
└── hotfix/*            ← Correcciones urgentes
```

### Pasos para contribuir

1. **Fork** el repositorio
2. **Clona** tu fork localmente:
   ```bash
   git clone https://github.com/TU_USUARIO/Proyecto_PluriOne.git
   ```
3. **Crea una rama** desde `main`:
   ```bash
   git checkout -b feature/mi-nueva-funcion
   ```
4. **Realiza tus cambios** siguiendo las convenciones de código
5. **Commitea** con mensajes descriptivos:
   ```bash
   git commit -m "feat(auth): agregar validación de doble factor"
   ```
6. **Push** a tu fork:
   ```bash
   git push origin feature/mi-nueva-funcion
   ```
7. Abre un **Pull Request** hacia `main`

---

## 📝 Convenciones de Código

### HTML
- Usa HTML5 semántico (`<header>`, `<main>`, `<section>`, etc.)
- Atributos en minúsculas
- Usa `id` únicos y descriptivos para elementos interactivos
- Incluye atributos `aria-*` para accesibilidad

### CSS
- Utiliza las variables CSS definidas en `design-system.css`
- Sigue la metodología BEM para nombrar clases: `.bloque__elemento--modificador`
- Evita estilos inline
- Agrupa propiedades: posicionamiento → box model → tipografía → visual

### JavaScript
- ES6+ (const/let, arrow functions, template literals)
- Nombres descriptivos para variables y funciones en camelCase
- Comenta funciones complejas con JSDoc
- Evita variables globales

---

## 💬 Convenciones de Commits

Seguimos el estándar **Conventional Commits**:

```
<tipo>(<ámbito>): <descripción corta>

[cuerpo opcional]

[notas de pie opcionales]
```

### Tipos permitidos

| Tipo | Descripción |
|------|-------------|
| `feat` | Nueva funcionalidad |
| `fix` | Corrección de bug |
| `docs` | Cambios en documentación |
| `style` | Cambios de formato (sin afectar lógica) |
| `refactor` | Refactorización de código |
| `test` | Añadir o corregir tests |
| `chore` | Mantenimiento, build, dependencias |
| `perf` | Mejoras de rendimiento |
| `ci` | Cambios en CI/CD |

### Ejemplos

```bash
feat(auth): implementar flujo de recuperación de contraseña
fix(transfers): corregir validación de monto máximo
docs(readme): actualizar instrucciones de instalación
style(css): ordenar propiedades CSS según convención
refactor(data): extraer transformadores de datos a módulo separado
```

---

## 🔍 Revisión de Pull Requests

- Todo PR debe referenciar el Issue correspondiente: `Closes #123`
- El PR debe incluir descripción de los cambios
- Los cambios deben pasar revisión de al menos 1 miembro del equipo
- No hacer merge de PRs con conflictos sin resolver
- Mantener los PRs pequeños y enfocados en un solo cambio

---

## 🙏 ¡Gracias!

Tu contribución hace que este proyecto sea mejor para todos. ¡Apreciamos tu tiempo y esfuerzo!
