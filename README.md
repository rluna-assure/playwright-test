# Playwright Saucedemo Automation Project

Este proyecto contiene una suite de pruebas automatizadas profesional para el sitio [SauceDemo](https://www.saucedemo.com/) utilizando **Playwright** y el patrón de diseño **Page Object Model (POM)**.

## 🚀 Comandos Principales

| Comando | Descripción |
| --- | --- |
| `npx playwright test` | Ejecuta todas las pruebas (E2E y Visuales) en modo headless. |
| `npx playwright test --headed` | Ejecuta las pruebas abriendo el navegador. |
| `npx playwright show-report` | Abre el reporte HTML con resultados, capturas y videos. |
| `npx playwright test --ui` | **(Recomendado)** Abre la interfaz interactiva de Playwright. |

---

## 🏗️ Estructura del Proyecto (POM)

El proyecto está organizado para ser escalable y fácil de mantener:

*   **`pages/`**: Clases que representan las páginas. Aquí se definen los elementos (locators) y acciones.
    *   `LoginPage.ts`, `InventoryPage.ts`, `CartPage.ts`, `CheckoutPage.ts`.
*   **`tests/`**: Escenarios de prueba.
    *   `saucedemo-pom.spec.ts`: Pruebas de flujo completo (E2E).
    *   `visual.spec.ts`: Pruebas de regresión visual (Snapshots).
    *   `example.spec.ts`: Pruebas básicas iniciales corregidas.

---

## 👁️ Pruebas Visuales (Visual Regression)

Compara el diseño actual píxel por píxel con una imagen de referencia.
*   **Ubicación**: Las imágenes se guardan en `tests/visual.spec.ts-snapshots/`.
*   **Actualizar imágenes**: Si cambias el diseño y quieres que Playwright acepte las nuevas imágenes:
    ```bash
    npx playwright test --update-snapshots
    ```

---

## 🔍 Depuración y Análisis Forense

Si un test falla, tienes herramientas potentes para saber por qué:

### 1. Modo Debug
Ejecuta el test paso a paso con un inspector visual:
```bash
npx playwright test --debug
```

### 2. Trace Viewer (Caja Negra)
Graba todo lo que pasó en el test (red, consola, capturas):
1.  Graba el rastro: `npx playwright test --trace on`
2.  Abre el rastro: `npx playwright show-trace path/to/trace.zip`

---

## 📱 Funciones Avanzadas

### Emulación Móvil
Configurado en `playwright.config.ts`. Permite probar la web como si fuera un iPhone o un dispositivo Android.

### Intercepción de Red (Mocking)
Permite simular que el servidor falla o que el internet es lento usando `page.route()`.

### Extensión de VS Code (Recomendado)
Busca la extensión oficial **"Playwright Test"** de Microsoft. Te permite:
*   Correr tests con un clic (botón Play verde).
*   Ver los Traces visualmente.
*   Grabar nuevos tests directamente.

---

## 📄 Notas de Mantenimiento
*   Para agregar un nuevo caso, primero verifica si necesitas nuevos elementos en las clases de `pages/`.
*   Usa siempre `data-test` como selector preferido (Saucedemo los incluye por defecto).
