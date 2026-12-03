# DevHub — Hoja de ruta de funcionalidad

> **Documento de trabajo personal.**  
> Esta hoja de ruta te guía paso a paso para convertir DevHub, que hoy es una interfaz visual con datos estáticos, en una biblioteca personal de recursos completamente funcional.  
> No implementa nada por ti: te dice qué hacer, por qué y cómo comprobarlo.

---

## 1. Cómo usar este documento

- Trabaja **una sola tarea a la vez**.
- Marca cada tarea con `- [x]` solo cuando la hayas implementado **y** comprobado.
- Si una tarea te parece demasiado grande, divídela antes de empezar.
- Antes de cada commit, sigue el protocolo de `AGENTS.md`.
- Si tienes dudas, pregunta antes de tomar una decisión importante.
- Este documento se actualiza contigo: cuando termines una tarea, marcamos su casilla.

### Leyenda

- `- [x]` Tarea verificada como completada en el código.
- `- [ ]` Tarea pendiente.
- `*(Recomendada, no prioritaria)*` Tarea útil, pero que puede esperar si te bloquea.
- `*(Ya implementada)*` Reconocimiento explícito de trabajo ya hecho.

---

## 2. Objetivo final

Al terminar esta hoja de ruta, DevHub será una aplicación frontend funcional que permita:

- Guardar recursos en el navegador (sin backend).
- Editar y eliminar recursos.
- Marcar y desmarcar favoritos.
- Buscar recursos por texto.
- Filtrar por categoría y etiqueta.
- Ordenar recursos.
- Crear, editar y eliminar colecciones.
- Asignar recursos a colecciones.
- Ver el detalle actualizado de cada recurso.
- Validar formularios antes de guardar.
- Persistir los datos entre recargas usando `localStorage`.
- Mostrar estados vacíos, sin resultados y de error.
- Mantener accesibilidad y responsive.
- Tener pruebas automatizadas para la lógica importante.

Todo con el stack ya decidido: **React + TypeScript + Vite + Tailwind + React Router + Lucide**, usando `pnpm`.

---

## 3. Estado actual del proyecto (verificado en el código)

> Esta sección se basa en el código real, no solo en la documentación.

### 3.1. Ya implementado y verificado

- [x] Proyecto base con Vite, React, TypeScript estricto, Tailwind 4 y React Router. _(Ya implementada)_
- [x] Layout principal con sidebar en escritorio y menú lateral accesible en móvil. _(Ya implementada)_
- [x] Navegación entre las rutas actuales (`/`, `/resources`, `/favorites`, `/collections`, `/categories/:slug`, `/resources/:id`). _(Ya implementada)_
- [x] Página de inicio con estadísticas, categorías y recursos recientes. _(Ya implementada)_
- [x] Página "Todos los recursos" con vistas grid/list, buscador visual, filtros visuales, ordenación visual y contador. _(Ya implementada)_
- [x] Página de categoría con recursos de demostración y estado vacío. _(Ya implementada)_
- [x] Página de favoritos con estado vacío ilustrativo. _(Ya implementada)_
- [x] Página de colecciones con previews compuestas. _(Ya implementada)_
- [x] Página de detalle de recurso con metadatos, notas y enlace externo. _(Ya implementada)_
- [x] Modal visual para añadir recurso con estructura accesible y botón de guardado deshabilitado a propósito. _(Ya implementada)_
- [x] Datos estáticos de demostración en `src/data/`. _(Ya implementada)_
- [x] Previews ilustrativos por categoría en `ResourcePreview`. _(Ya implementada)_
- [x] Reducer de recursos en `src/context/resourcesReducer.ts` con acciones `resource/add`, `resource/update`, `resource/delete` y `resource/toggleFavorite`. _(Ya implementada)_
- [x] Pruebas del reducer en `src/context/resourcesReducer.test.ts` (5 pruebas pasando). _(Ya implementada)_
- [x] Configuración de Vitest (`pnpm test`). _(Ya implementada)_
- [x] Comprobaciones de calidad pasando: `pnpm lint`, `pnpm typecheck`, `pnpm build`, `pnpm test`. _(Ya implementada)_

### 3.2. No implementado todavía (lógica real)

- [ ] Estado global conectado a la interfaz (Context + Provider).
- [ ] Persistencia en `localStorage`.
- [ ] Búsqueda real.
- [ ] Filtros reales por categoría y etiqueta.
- [ ] Ordenación real.
- [ ] Favoritos funcionales.
- [ ] CRUD de recursos.
- [ ] Colecciones funcionales (crear, editar, eliminar, asignar recursos).
- [ ] Detalle de recurso conectado al estado global.
- [ ] Validación real de formularios.
- [ ] Estados vacíos y "sin resultados" conectados a datos reales.
- [ ] Pruebas de utilidades, contexto y componentes.

### 3.3. Rama actual

La rama de trabajo actual es `feat/estado-global`. El último commit relevante es `feat: implementar reducer de recursos y sus pruebas`.

---

## 4. Arquitectura y decisiones generales

Estas decisiones se mantienen para no cambiar el stack ni sobreingenierizar.

### 4.1. Gestión de estado

- Se usará **Context + `useReducer`** para el estado global.
- No se añadirán Redux, Zustand, TanStack Query ni librerías similares.
- El reducer ya existe para recursos; se reutilizará.
- Las colecciones tendrán su propio reducer/context cuando se necesiten, siguiendo el mismo patrón.

### 4.2. Persistencia

- Se usará `localStorage` del navegador.
- Clave recomendada para recursos: `devhub:resources`.
- Clave recomendada para colecciones: `devhub:collections`.
- El estado se inicializa desde `localStorage`; si no existe o falla, se usa `demoResources` / `collections` como fallback.
- El guardado será automático con `useEffect` cuando cambie el estado.

### 4.3. Identificadores

- Para recursos y colecciones nuevos se usará `crypto.randomUUID()` (disponible en navegadores modernos, sin dependencias).
- No se instalará ninguna librería de generación de IDs.

### 4.4. Datos y funciones puras

- Los datos estáticos de `src/data/` se mantienen como fallback y referencia.
- Las funciones de búsqueda, filtrado y ordenación serán **funciones puras** en `src/utils/`, fáciles de probar.
- Los componentes no contendrán lógica compleja de filtrado; solo llamarán a las funciones puras.

### 4.5. Formularios

- Se usarán componentes controlados con `useState`.
- No se instalará React Hook Form ni Zod.
- La validación será manual y explícita, con mensajes en español.

### 4.6. Componentes

- Componentes pequeños y con una sola responsabilidad.
- Evitar componentes gigantes.
- Reutilizar solo cuando tenga sentido real.

### 4.7. Accesibilidad

- HTML semántico.
- Foco visible.
- `aria-pressed` en toggles y filtros.
- Modales con trampa de foco (ya implementada en `AddResourceModal`).
- Mensajes de error asociados con `aria-describedby`.

### 4.8. Git

- Commits pequeños y descriptivos en español con Conventional Commits.
- Nunca commit ni push sin autorización explícita.

---

## 5. Fases de desarrollo

Orden recomendado por dependencias reales:

1. **Fase 0** — Verificación de la base actual (ya hecha).
2. **Fase 1** — Estado global de recursos (Context + Provider).
3. **Fase 2** — Persistencia en `localStorage`.
4. **Fase 3** — Conexión del estado a las pantallas de lectura.
5. **Fase 4** — Búsqueda, filtros y ordenación funcionales.
6. **Fase 5** — Favoritos funcionales.
7. **Fase 6** — Formularios y validación (base reutilizable).
8. **Fase 7** — Añadir recursos.
9. **Fase 8** — Editar recursos.
10. **Fase 9** — Eliminar recursos.
11. **Fase 10** — Colecciones funcionales.
12. **Fase 11** — Estados vacíos, sin resultados y errores.
13. **Fase 12** — Accesibilidad funcional.
14. **Fase 13** — Pruebas.
15. **Fase 14** — Revisión final y calidad.

---

## 6. Fases y tareas detalladas

### Fase 0 — Verificación de la base actual

> Esta fase ya está completada. Se deja como referencia.

- [x] **F0-T1 — Ejecutar comprobaciones de calidad baseline.** _(Ya implementada)_  
      **Objetivo:** Confirmar que el proyecto parte de un estado estable.  
      **Por qué:** No tiene sentido añadir funcionalidad sobre una base rota.  
      **Conceptos:** Pipeline de calidad (lint, tipos, build, tests).  
      **Qué debo hacer:**
  1. Ejecutar `pnpm lint`.
  2. Ejecutar `pnpm typecheck`.
  3. Ejecutar `pnpm test`.
  4. Ejecutar `pnpm build`.  
     **Archivos implicados:** `package.json`, configuración de ESLint/TypeScript/Vite.  
     **Cómo comprobarlo:** Los cuatro comandos terminan sin errores.  
     **Criterios de finalización:** 0 errores en lint, typecheck, tests y build.

- [x] **F0-T2 — Revisar estructura y dependencias instaladas.** _(Ya implementada)_  
      **Objetivo:** Conocer el proyecto real antes de cambiarlo.  
      **Por qué:** Evita asumir funcionalidades que solo existen en documentación.  
      **Conceptos:** Inventario de archivos y dependencias.  
      **Qué debo hacer:** Revisar carpetas, componentes, datos, reducer y pruebas.  
      **Archivos implicados:** Todo `src/`, `package.json`, `README.md`.  
      **Cómo comprobarlo:** Puedes explicar qué hace cada carpeta principal.  
      **Criterios de finalización:** Tienes un mapa mental del proyecto.

---

### Fase 1 — Estado global de recursos (Context + Provider)

**Objetivo de la fase:** Que cualquier componente pueda leer y modificar la lista de recursos a través de un estado compartido.

#### Tareas

- [x] **F1-T1 — Crear el Context y el Provider de recursos.**  
      **Objetivo:** Crear la "tubería" por la que fluirá el estado global de recursos.  
      **Por qué:** Hoy el reducer existe pero nadie lo usa. El Context permite compartir el estado sin pasar props por todos los componentes.  
      **Conceptos que necesito conocer:**
  - **Context:** mecanismo de React para pasar datos a toda una rama del árbol sin props.
  - **Provider:** componente que "provee" ese dato a sus hijos.
  - **`useReducer`:** hook que gestiona estado complejo con acciones, como un mini Redux.
  - **Hook personalizado:** función que encapsula `useContext` para usarlo con seguridad.  
    **Qué debo hacer:**
  1. Crear `src/context/ResourcesContext.tsx`.
  2. Importar `resourcesReducer` y su tipo de acción.
  3. Crear el contexto con `createContext`.
  4. Crear `ResourcesProvider` que use `useReducer(resourcesReducer, { resources: demoResources })`.
  5. Crear el hook `useResources()` que lance error si se usa fuera del Provider.
  6. Exportar provider y hook.  
     **Archivos implicados:**
  - Crear: `src/context/ResourcesContext.tsx`.
  - Consultar: `src/context/resourcesReducer.ts`, `src/data/resources.ts`.  
    **Cómo comprobarlo:** El archivo compila con `pnpm typecheck`.  
    **Criterios de finalización:** Existe un Provider y un hook tipados que exponen `state` y `dispatch`.

- [x] **F1-T2 — Conectar el Provider en la raíz de la aplicación.**  
      **Objetivo:** Que toda la app tenga acceso al estado global.  
      **Por qué:** El Provider debe envolver la aplicación para que cualquier página lo use.  
      **Conceptos:** Composición de componentes, punto de entrada.  
      **Qué debo hacer:**
  1. Abrir `src/main.tsx`.
  2. Envolver `<App />` con `<ResourcesProvider>`.
  3. Verificar que la app sigue arrancando con `pnpm dev`.  
     **Archivos implicados:**
  - Modificar: `src/main.tsx`.
  - Consultar: `src/context/ResourcesContext.tsx`.  
    **Cómo comprobarlo:** `pnpm dev` arranca sin errores y la interfaz se ve igual.  
    **Criterios de finalización:** El Provider envuelve la app y no rompe el renderizado.

- [x] **F1-T3 — Leer el estado global en una pantalla de prueba.**  
      **Objetivo:** Verificar que el Context funciona de verdad.  
      **Por qué:** Antes de construir funcionalidades, debes comprobar que los componentes pueden leer el estado.  
      **Conceptos:** Consumo de contexto, depuración básica.  
      **Qué debo hacer:**
  1. En `HomePage`, usar `useResources()` para leer `state.resources`.
  2. Mostrar temporalmente la cantidad de recursos en consola o en la interfaz.
  3. Confirmar que aparecen los 6 recursos de demostración.
  4. Dejar el código limpio al terminar (sin `console.log` permanentes).  
     **Archivos implicados:**
  - Modificar temporalmente: `src/pages/HomePage.tsx`.  
    **Cómo comprobarlo:** La consola muestra 6 recursos.  
    **Criterios de finalización:** La lectura desde Context funciona end-to-end.

- [x] **F1-T4 — Commit de la fase.** _(Recomendada)_  
      **Objetivo:** Guardar el avance con un commit descriptivo.  
      **Por qué:** Commits pequeños facilitan revisar y volver atrás.  
      **Conceptos:** Conventional Commits.  
      **Qué debo hacer:** Seguir el protocolo de `AGENTS.md` y proponer: `feat: añadir estado global de recursos con context y provider`.  
      **Archivos implicados:** Los creados/modificados en la fase.  
      **Cómo comprobarlo:** `git status` limpio tras el commit (con tu autorización).  
      **Criterios de finalización:** Commit creado solo con tu autorización explícita.

---

### Fase 2 — Persistencia en `localStorage`

**Objetivo de la fase:** Que los recursos sobrevivan a recargas de página.

#### Tareas

- [x] **F2-T1 — Crear funciones de carga y guardado en `localStorage`.**  
      **Objetivo:** Centralizar la lectura/escritura de datos en un único lugar.  
      **Por qué:** Evita repetir `JSON.parse`/`JSON.stringify` por la app y facilita las pruebas.  
      **Conceptos:**
  - **`localStorage`:** almacenamiento clave-valor del navegador que persiste entre sesiones.
  - **Serialización:** convertir objetos a texto (JSON) y viceversa.  
    **Qué debo hacer:**
  1. Crear `src/utils/resourceStorage.ts`.
  2. Implementar `loadResources(): Resource[]` que lea la clave `devhub:resources`.
  3. Implementar `saveResources(resources: Resource[]): void` que escriba la clave.
  4. Exportar ambas funciones.  
     **Archivos implicados:**
  - Crear: `src/utils/resourceStorage.ts`.
  - Consultar: `src/data/resources.ts` (tipo `Resource`).  
    **Cómo comprobarlo:** `pnpm typecheck` pasa.  
    **Criterios de finalización:** Funciones tipadas y compilando.

- [x] **F2-T2 — Inicializar el reducer desde `localStorage` con fallback.**  
      **Objetivo:** Que al arrancar la app se carguen los datos guardados o, si no hay, los datos de demostración.  
      **Por qué:** Así la app "recuerda" lo que el usuario guardó.  
      **Conceptos:** Inicializador perezoso de `useReducer`.  
      **Qué debo hacer:**
  1. En `ResourcesProvider`, pasar una función inicializadora a `useReducer`.
  2. Dentro, llamar a `loadResources()`.
  3. Si devuelve un array vacío o falla, usar `demoResources`.  
     **Archivos implicados:**
  - Modificar: `src/context/ResourcesContext.tsx`.
  - Consultar: `src/utils/resourceStorage.ts`.  
    **Cómo comprobarlo:** Añadir manualmente datos en `localStorage` desde DevTools y recargar; deben aparecer.  
    **Criterios de finalización:** La inicialización usa `localStorage` con fallback.

- [x] **F2-T3 — Guardar automáticamente cuando cambian los recursos.**  
      **Objetivo:** Persistir cada cambio sin que el usuario pulse "guardar".  
      **Por qué:** Evita pérdida de datos y simplifica la UX.  
      **Conceptos:** `useEffect`, dependencias, efectos secundarios.  
      **Qué debo hacer:**
  1. En `ResourcesProvider`, añadir un `useEffect` que llame a `saveResources(state.resources)` cuando `state.resources` cambie.
  2. Evitar guardar en el primer render si no hay cambios (opcional; no es crítico).  
     **Archivos implicados:**
  - Modificar: `src/context/ResourcesContext.tsx`.  
    **Cómo comprobarlo:** Modificar el estado (por ahora solo por código) y recargar; los cambios persisten.  
    **Criterios de finalización:** Cada cambio en `resources` se escribe en `localStorage`.

- [x] **F2-T4 — Manejar errores de lectura/escritura.**  
      **Objetivo:** Que un `localStorage` corrupto no rompa la aplicación.  
      **Por qué:** Los datos del navegador pueden estar dañados o ser de una versión antigua.  
      **Conceptos:** `try/catch`, degradación elegante (fallback).  
      **Qué debo hacer:**
  1. Envolver `JSON.parse` y `localStorage.getItem` en `try/catch`.
  2. Si falla, devolver `demoResources` y registrar un `console.warn`.
  3. Hacer lo mismo al guardar.  
     **Archivos implicados:**
  - Modificar: `src/utils/resourceStorage.ts`.  
    **Cómo comprobarlo:** Guardar JSON inválido en `localStorage` y recargar; la app debe arrancar con datos de demostración.  
    **Criterios de finalización:** No hay crashes por datos corruptos.

- [x] **F2-T5 — Prueba manual de persistencia.**  
      **Objetivo:** Verificar el flujo completo de guardado/recarga.  
      **Por qué:** La persistencia es crítica; debe probarse a mano.  
      **Conceptos:** Pruebas manuales, DevTools.  
      **Qué debo hacer:**
  1. Arrancar la app.
  2. Modificar `localStorage` o disparar una acción de prueba.
  3. Recargar la página.
  4. Confirmar que los datos persisten.  
     **Archivos implicados:** Navegador / DevTools.  
     **Cómo comprobarlo:** Los datos siguen ahí tras recargar.  
     **Criterios de finalización:** Flujo verificado manualmente.

- [x] **F2-T6 — Commit de la fase.** _(Recomendada)_  
      **Objetivo:** Guardar el avance.  
      **Qué debo hacer:** Proponer `feat: añadir persistencia de recursos en localStorage`.  
      **Criterios de finalización:** Commit solo con autorización explícita.

---

### Fase 3 — Conexión del estado a las pantallas de lectura

**Objetivo de la fase:** Que todas las pantallas lean del estado global en lugar de datos estáticos.

#### Tareas

- [x] **F3-T1 — Adaptar los helpers de `data/resources.ts` para recibir una lista.**  
      **Objetivo:** Hacer las funciones de búsqueda reutilizables y puras.  
      **Por qué:** Hoy usan `demoResources` directamente; deben aceptar cualquier lista.  
      **Conceptos:** Funciones puras, parámetros, inmutabilidad.  
      **Qué debo hacer:**
  1. Cambiar `findResourceById` para aceptar `(resources, id)`.
  2. Cambiar `findResourcesByCategory` para aceptar `(resources, categoryTo)`.
  3. Cambiar `findResourcesByIds` para aceptar `(resources, ids)`.
  4. Actualizar las llamadas existentes.  
     **Archivos implicados:**
  - Modificar: `src/data/resources.ts`.
  - Modificar: `src/pages/CategoryPage.tsx`, `src/pages/ResourceDetailPage.tsx`, `src/pages/CollectionsPage.tsx`.  
    **Cómo comprobarlo:** `pnpm typecheck` pasa.  
    **Criterios de finalización:** Los helpers son puros y tipados.

- [x] **F3-T2 — Conectar `HomePage` al estado global.**  
      **Objetivo:** Que las estadísticas y los recursos recientes reflejen los datos reales.  
      **Por qué:** Hoy `StatsGrid` usa `totalResourceCount` estático y favoritos fijos (24).  
      **Conceptos:** Props, derivación de datos.  
      **Qué debo hacer:**
  1. Hacer que `StatsGrid` reciba o lea los recursos y calcule total y favoritos.
  2. Hacer que `RecentResources` muestre los primeros 6 recursos (o todos si hay menos).
  3. Usar `useResources()` en los componentes o pasar props desde la página.  
     **Archivos implicados:**
  - Modificar: `src/pages/HomePage.tsx`, `src/components/dashboard/StatsGrid.tsx`, `src/components/dashboard/RecentResources.tsx`.  
    **Cómo comprobarlo:** Añadir/eliminar un recurso y ver que las estadísticas cambian.  
    **Criterios de finalización:** Home refleja el estado global.

- [x] **F3-T3 — Conectar `ResourcesPage` al estado global.**  
      **Objetivo:** Que la lista de recursos use el estado real.  
      **Por qué:** Hoy usa `demoResources` directamente.  
      **Conceptos:** Lectura de contexto, renderizado de listas.  
      **Qué debo hacer:**
  1. Reemplazar `demoResources` por `resources` de `useResources()`.
  2. Actualizar el contador para usar `resources.length`.  
     **Archivos implicados:**
  - Modificar: `src/pages/ResourcesPage.tsx`.  
    **Cómo comprobarlo:** Los recursos mostrados son los del estado global.  
    **Criterios de finalización:** La página ya no depende de `demoResources`.

- [x] **F3-T4 — Conectar `FavoritesPage` al estado global.**  
      **Objetivo:** Que la página de favoritos muestre los recursos marcados como favoritos.  
      **Por qué:** Hoy filtra `demoResources` estático.  
      **Conceptos:** Filtrado derivado del estado.  
      **Qué debo hacer:**
  1. Leer `resources` del contexto.
  2. Filtrar por `isFavorite`.
  3. Mostrar `FavoritesEmptyState` si no hay favoritos.  
     **Archivos implicados:**
  - Modificar: `src/pages/FavoritesPage.tsx`.  
    **Cómo comprobarlo:** Marcar un favorito y verlo aparecer.  
    **Criterios de finalización:** Favoritos dinámicos.

- [x] **F3-T5 — Conectar `CategoryPage` al estado global.**  
      **Objetivo:** Que cada categoría muestre sus recursos reales.  
      **Por qué:** Hoy usa `findResourcesByCategory` sobre datos estáticos.  
      **Conceptos:** Filtrado por propiedad.  
      **Qué debo hacer:**
  1. Leer `resources` del contexto.
  2. Filtrar por `categoryTo`.
  3. Usar `CategoryEmptyState` si no hay resultados.  
     **Archivos implicados:**
  - Modificar: `src/pages/CategoryPage.tsx`.  
    **Cómo comprobarlo:** Los recursos de una categoría coinciden con el estado.  
    **Criterios de finalización:** Categorías dinámicas.

- [x] **F3-T6 — Conectar `ResourceDetailPage` al estado global.**  
      **Objetivo:** Que el detalle muestre el recurso actual del estado.  
      **Por qué:** Hoy busca en `demoResources`; no reflejaría ediciones.  
      **Conceptos:** Búsqueda por id en estado.  
      **Qué debo hacer:**
  1. Leer `resources` del contexto.
  2. Buscar por `id` del parámetro de ruta.
  3. Mostrar `ResourceNotFound` si no existe.  
     **Archivos implicados:**
  - Modificar: `src/pages/ResourceDetailPage.tsx`.  
    **Cómo comprobarlo:** Editar un recurso y ver el detalle actualizado.  
    **Criterios de finalización:** Detalle dinámico.

- [x] **F3-T7 — Conectar `CollectionsPage` al estado global.**  
      **Objetivo:** Que las colecciones muestren recursos reales.  
      **Por qué:** Hoy usa `findResourcesByIds` sobre datos estáticos.  
      **Conceptos:** Mapeo de ids a recursos.  
      **Qué debo hacer:**
  1. Leer `resources` del contexto.
  2. Resolver los `resourceIds` de cada colección contra `resources`.  
     **Archivos implicados:**
  - Modificar: `src/pages/CollectionsPage.tsx`.  
    **Cómo comprobarlo:** Las previews se generan con recursos del estado.  
    **Criterios de finalización:** Colecciones dinámicas (lectura).

- [x] **F3-T8 — Commit de la fase.** _(Recomendada)_  
      **Objetivo:** Guardar el avance.  
      **Qué debo hacer:** Proponer `feat: conectar pantallas de lectura al estado global`.  
      **Criterios de finalización:** Commit solo con autorización explícita.

---

### Fase 4 — Búsqueda, filtros y ordenación funcionales

**Objetivo de la fase:** Que el usuario pueda encontrar recursos rápidamente.

#### Tareas

- [x] **F4-T1 — Convertir `SearchField` en componente controlado.**  
      **Objetivo:** Que el campo de búsqueda pueda recibir y emitir su valor.  
      **Por qué:** Hoy no acepta `value` ni `onChange`; no se puede controlar.  
      **Conceptos:** Componentes controlados vs no controlados.  
      **Qué debo hacer:**
  1. Añadir props `value` y `onChange` a `SearchField`.
  2. Conectar el `<input>` a esas props.
  3. Mantener la accesibilidad actual.  
     **Archivos implicados:**
  - Modificar: `src/components/shared/SearchField.tsx`.  
    **Cómo comprobarlo:** Escribir en el campo actualiza el estado del padre.  
    **Criterios de finalización:** `SearchField` es controlado.

- [x] **F4-T2 — Implementar búsqueda por texto.**  
      **Objetivo:** Filtrar recursos por nombre, descripción, etiquetas, URL y notas.  
      **Por qué:** Es la funcionalidad más usada de una biblioteca.  
      **Conceptos:** `useMemo`, normalización de texto (minúsculas, trim).  
      **Qué debo hacer:**
  1. Añadir estado `searchQuery` en `ResourcesPage`.
  2. Crear función pura `searchResources(resources, query)` en `src/utils/searchResources.ts`.
  3. Usar `useMemo` para calcular resultados.  
     **Archivos implicados:**
  - Crear: `src/utils/searchResources.ts`.
  - Modificar: `src/pages/ResourcesPage.tsx`.  
    **Cómo comprobarlo:** Escribir "react" muestra solo recursos relacionados.  
    **Criterios de finalización:** Búsqueda funcional y case-insensitive.

- [x] **F4-T3 — Convertir `FilterChips` en componente controlado.**  
      **Objetivo:** Que los chips de filtro puedan seleccionarse y notificar.  
      **Por qué:** Hoy `selectedId` es fijo y no hay `onClick`.  
      **Conceptos:** Eventos, props de control.  
      **Qué debo hacer:**
  1. Añadir prop `onSelect(id)`.
  2. Llamar a `onSelect` al hacer click.
  3. Usar `selectedId` para marcar el chip activo.  
     **Archivos implicados:**
  - Modificar: `src/components/resources/FilterChips.tsx`.  
    **Cómo comprobarlo:** Click en un chip lo marca como activo.  
    **Criterios de finalización:** `FilterChips` controlado.

- [x] **F4-T4 — Filtrar por categoría.**  
      **Objetivo:** Mostrar solo los recursos de la categoría seleccionada.  
      **Por qué:** Permite explorar la biblioteca por tema.  
      **Conceptos:** Estado derivado, filtros combinados.  
      **Qué debo hacer:**
  1. Añadir estado `selectedCategory` en `ResourcesPage` (inicial `'todas'`).
  2. Crear función pura `filterByCategory(resources, categoryTo)`.
  3. Combinar con la búsqueda.  
     **Archivos implicados:**
  - Crear/modificar: `src/utils/filterResources.ts` (o funciones separadas).
  - Modificar: `src/pages/ResourcesPage.tsx`.  
    **Cómo comprobarlo:** Seleccionar "Cursos" muestra solo cursos.  
    **Criterios de finalización:** Filtro por categoría funcional.

- [x] **F4-T5 — Filtrar por etiqueta.**  
      **Objetivo:** Mostrar solo los recursos que contienen la etiqueta seleccionada.  
      **Por qué:** Las etiquetas añaden otra dimensión de organización.  
      **Conceptos:** Filtrado por arrays.  
      **Qué debo hacer:**
  1. Añadir estado `selectedTag` (inicial `'todas'` o `null`).
  2. Filtrar recursos cuyo array `tags` incluye la etiqueta.
  3. Permitir deseleccionar (volver a "Todas").  
     **Archivos implicados:**
  - Modificar: `src/pages/ResourcesPage.tsx` y utilidades de filtro.  
    **Cómo comprobarlo:** Seleccionar una etiqueta filtra correctamente.  
    **Criterios de finalización:** Filtro por etiqueta funcional.

- [x] **F4-T6 — Ordenar recursos.**  
      **Objetivo:** Que el selector de ordenación cambie el orden real.  
      **Por qué:** El usuario necesita ver los más recientes, antiguos o por nombre.  
      **Conceptos:** Comparadores, inmutabilidad al ordenar (copiar array antes).  
      **Qué debo hacer:**
  1. Convertir `SortSelect` en componente controlado.
  2. Crear función pura `sortResources(resources, sortOption)`.
  3. Aplicarla sobre los resultados filtrados.  
     **Archivos implicados:**
  - Modificar: `src/components/resources/ResourceToolbar.tsx`.
  - Crear: `src/utils/sortResources.ts`.
  - Modificar: `src/pages/ResourcesPage.tsx`.  
    **Cómo comprobarlo:** Cambiar el orden cambia la lista.  
    **Criterios de finalización:** Ordenación funcional.

- [x] **F4-T7 — Mostrar contador real de resultados.**  
      **Objetivo:** Que el texto "Mostrando X de Y" sea correcto.  
      **Por qué:** Da feedback al usuario sobre el filtrado.  
      **Conceptos:** Datos derivados.  
      **Qué debo hacer:**
  1. Calcular `filteredResources.length` y `resources.length`.
  2. Actualizar el párrafo del contador.  
     **Archivos implicados:**
  - Modificar: `src/pages/ResourcesPage.tsx`.  
    **Cómo comprobarlo:** El contador cambia al filtrar.  
    **Criterios de finalización:** Contador preciso.

- [x] **F4-T8 — Estado "sin resultados".**  
      **Objetivo:** Mostrar un mensaje claro cuando no hay recursos que coincidan.  
      **Por qué:** Evita una pantalla vacía confusa.  
      **Conceptos:** Renderizado condicional.  
      **Qué debo hacer:**
  1. Crear un componente `NoResultsState` (o reutilizar uno existente).
  2. Mostrarlo cuando `filteredResources.length === 0`.
  3. Incluir un botón para limpiar filtros.  
     **Archivos implicados:**
  - Crear: `src/components/resources/NoResultsState.tsx` (o similar).
  - Modificar: `src/pages/ResourcesPage.tsx`.  
    **Cómo comprobarlo:** Buscar "zzzz" muestra el estado vacío.  
    **Criterios de finalización:** Estado sin resultados visible y accesible.

- [x] **F4-T9 — Commit de la fase.** _(Recomendada)_  
      **Qué debo hacer:** Proponer `feat: implementar búsqueda, filtros y ordenación de recursos`.  
      **Criterios de finalización:** Commit solo con autorización explícita.

---

### Fase 5 — Favoritos funcionales

**Objetivo de la fase:** Que el usuario pueda marcar y desmarcar favoritos y verlos reflejados en toda la app.

#### Tareas

- [ ] **F5-T1 — Añadir botón de favorito a `ResourceCard` sin HTML inválido.**  
      **Objetivo:** Permitir marcar favorito desde la tarjeta.  
      **Por qué:** Hoy la tarjeta entera es un `<Link>`; meter un `<button>` dentro sería HTML inválido.  
      **Conceptos:** Estructura semántica, eventos, `stopPropagation`.  
      **Qué debo hacer:**
  1. Refactorizar `ResourceCard` para que el enlace envuelva solo el contenido navegable.
  2. Añadir un `<button>` independiente para favorito.
  3. Al hacer click, despachar `resource/toggleFavorite` y evitar la navegación.  
     **Archivos implicados:**
  - Modificar: `src/components/shared/ResourceCard.tsx`.  
    **Cómo comprobarlo:** Click en la estrella no navega al detalle.  
    **Criterios de finalización:** Botón funcional y HTML válido.

- [ ] **F5-T2 — Añadir botón de favorito a `ResourceListItem`.**  
      **Objetivo:** Igual que en la tarjeta, pero en vista lista.  
      **Por qué:** Consistencia entre vistas.  
      **Conceptos:** Mismo patrón que F5-T1.  
      **Qué debo hacer:** Repetir el patrón de F5-T1 en la vista lista.  
      **Archivos implicados:**
  - Modificar: `src/components/shared/ResourceListItem.tsx`.  
    **Cómo comprobarlo:** Funciona en vista lista.  
    **Criterios de finalización:** Toggle funcional en lista.

- [ ] **F5-T3 — Añadir toggle de favorito en `ResourceDetailPage`.**  
      **Objetivo:** Marcar/desmarcar favorito desde el detalle.  
      **Por qué:** El detalle ya muestra el estado; debe permitir cambiarlo.  
      **Conceptos:** Acciones por id.  
      **Qué debo hacer:**
  1. Añadir un botón con la estrella.
  2. Despachar `resource/toggleFavorite` con el id del recurso.
  3. Actualizar el texto "Favorito / Sin marcar".  
     **Archivos implicados:**
  - Modificar: `src/pages/ResourceDetailPage.tsx`.  
    **Cómo comprobarlo:** El estado cambia y se persiste.  
    **Criterios de finalización:** Toggle funcional en detalle.

- [ ] **F5-T4 — Actualizar indicador visual de favorito en toda la app.**  
      **Objetivo:** Que la estrella refleje el estado real.  
      **Por qué:** La UI debe ser consecuente con el estado.  
      **Conceptos:** Renderizado condicional.  
      **Qué debo hacer:** Revisar `ResourceCard`, `ResourceListItem` y `ResourceDetailPage` para que la estrella se llene si `isFavorite`.  
      **Archivos implicados:** Los anteriores.  
      **Cómo comprobarlo:** Marcar favorito actualiza la estrella en todas las vistas.  
      **Criterios de finalización:** Indicador coherente.

- [ ] **F5-T5 — Commit de la fase.** _(Recomendada)_  
      **Qué debo hacer:** Proponer `feat: implementar favoritos funcionales`.  
      **Criterios de finalización:** Commit solo con autorización explícita.

---

### Fase 6 — Formularios y validación (base reutilizable)

**Objetivo de la fase:** Crear una base de validación reutilizable para los formularios de recursos.

#### Tareas

- [ ] **F6-T1 — Crear el tipo de valores del formulario.**  
      **Objetivo:** Tipar los datos que captura el formulario.  
      **Por qué:** Evita `any` y centraliza la forma del formulario.  
      **Conceptos:** Tipos TypeScript, separación de tipos de dominio y de formulario.  
      **Qué debo hacer:**
  1. Crear `src/types/resourceForm.ts`.
  2. Definir `ResourceFormValues` con los campos del modal.  
     **Archivos implicados:**
  - Crear: `src/types/resourceForm.ts`.  
    **Cómo comprobarlo:** `pnpm typecheck` pasa.  
    **Criterios de finalización:** Tipo definido y exportado.

- [ ] **F6-T2 — Crear función de validación.**  
      **Objetivo:** Validar los campos antes de guardar.  
      **Por qué:** Evita datos inválidos en el estado.  
      **Conceptos:** Validación, mensajes de error, funciones puras.  
      **Qué debo hacer:**
  1. Crear `src/utils/validateResourceForm.ts`.
  2. Validar: nombre requerido, URL válida (usar `URL` o regex simple), categoría requerida.
  3. Devolver un objeto de errores por campo.  
     **Archivos implicados:**
  - Crear: `src/utils/validateResourceForm.ts`.  
    **Cómo comprobarlo:** Probar casos válidos e inválidos.  
    **Criterios de finalización:** Función pura tipada.

- [ ] **F6-T3 — Extender `ModalField` para mostrar errores.**  
      **Objetivo:** Que los campos muestren errores accesibles.  
      **Por qué:** El usuario debe saber qué corregir.  
      **Conceptos:** `aria-invalid`, `aria-describedby`, asociación de mensajes.  
      **Qué debo hacer:**
  1. Añadir prop `error?: string` a `ModalField`.
  2. Mostrar el mensaje debajo del campo.
  3. Asociarlo con `aria-describedby`.  
     **Archivos implicados:**
  - Modificar: `src/components/resources/ModalField.tsx`.  
    **Cómo comprobarlo:** Un campo con error muestra el mensaje.  
    **Criterios de finalización:** Errores visibles y accesibles.

- [ ] **F6-T4 — Commit de la fase.** _(Recomendada)_  
      **Qué debo hacer:** Proponer `feat: añadir base de validación de formularios`.  
      **Criterios de finalización:** Commit solo con autorización explícita.

---

### Fase 7 — Añadir recursos (Create)

**Objetivo de la fase:** Que el modal "Añadir recurso" guarde un recurso real en el estado.

#### Tareas

- [ ] **F7-T1 — Convertir `AddResourceModal` en formulario controlado.**  
      **Objetivo:** Capturar los valores de todos los campos.  
      **Por qué:** Hoy los inputs no están controlados y el envío está deshabilitado.  
      **Conceptos:** `useState` para formulario, inputs controlados.  
      **Qué debo hacer:**
  1. Crear estado `values` de tipo `ResourceFormValues`.
  2. Conectar cada input/select/textarea a `values` y a un `handleChange`.
  3. Habilitar el botón de envío.  
     **Archivos implicados:**
  - Modificar: `src/components/resources/AddResourceModal.tsx`.  
    **Cómo comprobarlo:** Escribir en los campos actualiza el estado.  
    **Criterios de finalización:** Formulario controlado.

- [ ] **F7-T2 — Validar al enviar y mostrar errores.**  
      **Objetivo:** Que el formulario no se envíe si hay errores.  
      **Por qué:** Protege la calidad de los datos.  
      **Conceptos:** Validación on submit, estado de errores.  
      **Qué debo hacer:**
  1. Al hacer submit, llamar a `validateResourceForm`.
  2. Si hay errores, mostrarlos y no enviar.
  3. Si no hay errores, continuar.  
     **Archivos implicados:**
  - Modificar: `src/components/resources/AddResourceModal.tsx`.  
    **Cómo comprobarlo:** Enviar vacío muestra errores.  
    **Criterios de finalización:** Validación funcional.

- [ ] **F7-T3 — Generar el recurso final a partir del formulario.**  
      **Objetivo:** Transformar los valores del formulario en un `Resource`.  
      **Por qué:** El formulario no tiene todos los campos del modelo (id, savedAt, etc.).  
      **Conceptos:** Mapeo de datos, generación de id y fecha.  
      **Qué debo hacer:**
  1. Crear función `createResourceFromForm(values)` en `src/utils/createResource.ts`.
  2. Generar `id` con `crypto.randomUUID()`.
  3. Generar `savedAt` con la fecha actual en formato ISO (`YYYY-MM-DD`).
  4. Derivar `categoryLabel` desde `categoryTo` usando `categories`.
  5. Parsear etiquetas desde el texto separado por comas.  
     **Archivos implicados:**
  - Crear: `src/utils/createResource.ts`.
  - Consultar: `src/data/categories.ts`, `src/data/resources.ts`.  
    **Cómo comprobarlo:** La función devuelve un `Resource` válido.  
    **Criterios de finalización:** Mapeo tipado y probado.

- [ ] **F7-T4 — Despachar `resource/add` y cerrar el modal.**  
      **Objetivo:** Guardar el recurso en el estado global.  
      **Por qué:** Aquí se conecta el formulario con el reducer.  
      **Conceptos:** Dispatch de acciones, cierre de modal.  
      **Qué debo hacer:**
  1. Usar `useResources()` en el modal.
  2. Al validar correctamente, llamar a `dispatch({ type: 'resource/add', payload: newResource })`.
  3. Cerrar el modal con `onClose()`.  
     **Archivos implicados:**
  - Modificar: `src/components/resources/AddResourceModal.tsx`.  
    **Cómo comprobarlo:** El nuevo recurso aparece en "Todos los recursos".  
    **Criterios de finalización:** Creación funcional end-to-end.

- [ ] **F7-T5 — Limpiar el formulario al cerrar.**  
      **Objetivo:** Que el modal no conserve datos de un uso anterior.  
      **Por qué:** Evita confusión y datos mezclados.  
      **Conceptos:** Reset de estado.  
      **Qué debo hacer:**
  1. Resetear `values` y `errors` cuando se cierre el modal.
  2. Usar `useEffect` dependiente de `isOpen`.  
     **Archivos implicados:**
  - Modificar: `src/components/resources/AddResourceModal.tsx`.  
    **Cómo comprobarlo:** Abrir, escribir, cerrar y reabrir: campos vacíos.  
    **Criterios de finalización:** Reset funcional.

- [ ] **F7-T6 — Prueba manual de añadir recurso.**  
      **Objetivo:** Verificar el flujo completo.  
      **Por qué:** Debe funcionar en la práctica.  
      **Qué debo hacer:**
  1. Abrir modal, rellenar datos válidos, guardar.
  2. Ver el recurso en la lista.
  3. Recargar la página y confirmar persistencia.  
     **Archivos implicados:** Navegador.  
     **Cómo comprobarlo:** El recurso persiste.  
     **Criterios de finalización:** Flujo verificado.

- [ ] **F7-T7 — Commit de la fase.** _(Recomendada)_  
      **Qué debo hacer:** Proponer `feat: implementar creación de recursos`.  
      **Criterios de finalización:** Commit solo con autorización explícita.

---

### Fase 8 — Editar recursos

**Objetivo de la fase:** Que el usuario pueda modificar un recurso existente.

#### Tareas

- [ ] **F8-T1 — Añadir acción "Editar" en la página de detalle.**  
      **Objetivo:** Dar acceso a la edición desde el detalle.  
      **Por qué:** El detalle es el lugar natural para editar.  
      **Conceptos:** Estado local para abrir modal.  
      **Qué debo hacer:**
  1. Añadir botón "Editar recurso".
  2. Estado `isEditOpen` para controlar el modal.  
     **Archivos implicados:**
  - Modificar: `src/pages/ResourceDetailPage.tsx`.  
    **Cómo comprobarlo:** El botón abre un modal.  
    **Criterios de finalización:** Acción visible y accesible.

- [ ] **F8-T2 — Crear `EditResourceModal`.**  
      **Objetivo:** Formulario de edición reutilizando la base de validación.  
      **Por qué:** La edición requiere los mismos campos que la creación.  
      **Conceptos:** Reutilización, props iniciales.  
      **Qué debo hacer:**
  1. Crear `src/components/resources/EditResourceModal.tsx`.
  2. Aceptar prop `resource: Resource` e `isOpen`, `onClose`.
  3. Reutilizar `ModalField` y la validación.
  4. Precargar `values` con los datos del recurso.  
     **Archivos implicados:**
  - Crear: `src/components/resources/EditResourceModal.tsx`.
  - Consultar: `src/components/resources/AddResourceModal.tsx`, `src/components/resources/ModalField.tsx`.  
    **Cómo comprobarlo:** El modal muestra los datos actuales.  
    **Criterios de finalización:** Modal de edición funcional (visual + carga).

- [ ] **F8-T3 — Despachar `resource/update` al guardar.**  
      **Objetivo:** Aplicar los cambios al estado global.  
      **Por qué:** Aquí se conecta la edición con el reducer.  
      **Conceptos:** Acción `resource/update`, payload parcial.  
      **Qué debo hacer:**
  1. Al validar correctamente, despachar `resource/update` con `{ id, ...changes }`.
  2. Actualizar `categoryLabel` si cambió la categoría.
  3. Cerrar el modal.  
     **Archivos implicados:**
  - Modificar: `src/components/resources/EditResourceModal.tsx`.  
    **Cómo comprobarlo:** Los cambios aparecen en detalle y lista.  
    **Criterios de finalización:** Edición funcional end-to-end.

- [ ] **F8-T4 — (Opcional) Refactorizar para reutilizar un solo modal.** _(Recomendada, no prioritaria)_  
      **Objetivo:** Reducir duplicación entre añadir y editar.  
      **Por qué:** Ahora hay dos modales muy parecidos.  
      **Conceptos:** Componentes genéricos, props de modo.  
      **Qué debo hacer:** Evaluar si unificar en `ResourceFormModal` con prop `mode`.  
      **Archivos implicados:** `AddResourceModal.tsx`, `EditResourceModal.tsx`.  
      **Criterios de finalización:** Decisión documentada; refactor solo si aporta claridad.

- [ ] **F8-T5 — Prueba manual de edición.**  
      **Objetivo:** Verificar el flujo.  
      **Qué debo hacer:** Editar un recurso, guardar y comprobar en lista, detalle y tras recargar.  
      **Criterios de finalización:** Flujo verificado.

- [ ] **F8-T6 — Commit de la fase.** _(Recomendada)_  
      **Qué debo hacer:** Proponer `feat: implementar edición de recursos`.  
      **Criterios de finalización:** Commit solo con autorización explícita.

---

### Fase 9 — Eliminar recursos

**Objetivo de la fase:** Que el usuario pueda eliminar un recurso con confirmación.

#### Tareas

- [ ] **F9-T1 — Crear un `ConfirmDialog` accesible.**  
      **Objetivo:** Diálogo de confirmación reutilizable.  
      **Por qué:** Eliminar es destructivo; debe confirmarse.  
      **Conceptos:** Modal accesible, foco, `aria-modal`.  
      **Qué debo hacer:**
  1. Crear `src/components/shared/ConfirmDialog.tsx`.
  2. Props: `isOpen`, `title`, `description`, `confirmLabel`, `onConfirm`, `onCancel`.
  3. Reutilizar el patrón de foco de `AddResourceModal`.  
     **Archivos implicados:**
  - Crear: `src/components/shared/ConfirmDialog.tsx`.  
    **Cómo comprobarlo:** El diálogo abre, atrapa foco y se cierra con Escape.  
    **Criterios de finalización:** Componente accesible y reutilizable.

- [ ] **F9-T2 — Añadir acción "Eliminar" en el detalle.**  
      **Objetivo:** Dar acceso a la eliminación.  
      **Por qué:** El detalle es el lugar natural.  
      **Conceptos:** Estado local para abrir confirmación.  
      **Qué debo hacer:**
  1. Añadir botón "Eliminar recurso".
  2. Abrir `ConfirmDialog`.  
     **Archivos implicados:**
  - Modificar: `src/pages/ResourceDetailPage.tsx`.  
    **Cómo comprobarlo:** El botón abre el diálogo.  
    **Criterios de finalización:** Acción visible y accesible.

- [ ] **F9-T3 — Despachar `resource/delete` y navegar.**  
      **Objetivo:** Eliminar el recurso y salir del detalle.  
      **Por qué:** Tras eliminar, el detalle ya no tiene sentido.  
      **Conceptos:** Dispatch, navegación programática con `useNavigate`.  
      **Qué debo hacer:**
  1. En `onConfirm`, despachar `resource/delete` con el id.
  2. Navegar a `/resources`.  
     **Archivos implicados:**
  - Modificar: `src/pages/ResourceDetailPage.tsx`.  
    **Cómo comprobarlo:** El recurso desaparece de la lista.  
    **Criterios de finalización:** Eliminación funcional end-to-end.

- [ ] **F9-T4 — Limpiar referencias en colecciones (preparación).**  
      **Objetivo:** Evitar ids huérfanos si un recurso eliminado estaba en una colección.  
      **Por qué:** Las colecciones referencian ids de recursos.  
      **Conceptos:** Consistencia de datos.  
      **Qué debo hacer:** Si ya existen colecciones funcionales, al eliminar un recurso, quitar su id de todas las colecciones.  
      **Archivos implicados:** Depende de la implementación de colecciones.  
      **Criterios de finalización:** No quedan ids huérfanos.

- [ ] **F9-T5 — Prueba manual de eliminación.**  
      **Objetivo:** Verificar el flujo.  
      **Qué debo hacer:** Eliminar un recurso, comprobar que desaparece y persiste tras recargar.  
      **Criterios de finalización:** Flujo verificado.

- [ ] **F9-T6 — Commit de la fase.** _(Recomendada)_  
      **Qué debo hacer:** Proponer `feat: implementar eliminación de recursos`.  
      **Criterios de finalización:** Commit solo con autorización explícita.

---

### Fase 10 — Colecciones funcionales

**Objetivo de la fase:** Que el usuario pueda crear, editar, eliminar colecciones y asignar recursos.

#### Tareas

- [ ] **F10-T1 — Definir estado y reducer de colecciones.**  
      **Objetivo:** Gestionar colecciones con el mismo patrón que recursos.  
      **Por qué:** Las colecciones también necesitan estado global y acciones.  
      **Conceptos:** Reducer, Context, patrón repetible.  
      **Qué debo hacer:**
  1. Crear `src/context/collectionsReducer.ts` con acciones `collection/add`, `collection/update`, `collection/delete`, `collection/addResource`, `collection/removeResource`.
  2. Crear `src/context/CollectionsContext.tsx` con Provider y hook `useCollections()`.
  3. Inicializar con los datos de `src/data/collections.ts`.  
     **Archivos implicados:**
  - Crear: `src/context/collectionsReducer.ts`, `src/context/CollectionsContext.tsx`.
  - Consultar: `src/data/collections.ts`.  
    **Cómo comprobarlo:** `pnpm typecheck` pasa.  
    **Criterios de finalización:** Reducer y contexto tipados.

- [ ] **F10-T2 — Persistencia de colecciones en `localStorage`.**  
      **Objetivo:** Que las colecciones persistan.  
      **Por qué:** Igual que los recursos.  
      **Conceptos:** Reutilización de `resourceStorage` pattern.  
      **Qué debo hacer:**
  1. Crear `src/utils/collectionStorage.ts` (o generalizar el existente).
  2. Inicializar y guardar automáticamente.  
     **Archivos implicados:**
  - Crear: `src/utils/collectionStorage.ts`.
  - Modificar: `src/context/CollectionsContext.tsx`.  
    **Criterios de finalización:** Persistencia verificada manualmente.

- [ ] **F10-T3 — Conectar `CollectionsPage` al estado global.**  
      **Objetivo:** Que la página muestre colecciones reales.  
      **Por qué:** Hoy usa datos estáticos.  
      **Conceptos:** Lectura de contexto.  
      **Qué debo hacer:** Reemplazar `collections` estático por `useCollections()`.  
      **Archivos implicados:**
  - Modificar: `src/pages/CollectionsPage.tsx`.  
    **Criterios de finalización:** Lista dinámica.

- [ ] **F10-T4 — Crear modal para nueva colección.**  
      **Objetivo:** Permitir crear colecciones.  
      **Por qué:** Sin creación no hay funcionalidad.  
      **Conceptos:** Formulario simple, validación.  
      **Qué debo hacer:**
  1. Crear `src/components/collections/AddCollectionModal.tsx`.
  2. Campos: nombre (requerido), descripción (opcional).
  3. Despachar `collection/add` con id generado.  
     **Archivos implicados:**
  - Crear: `src/components/collections/AddCollectionModal.tsx`.  
    **Criterios de finalización:** Creación funcional.

- [ ] **F10-T5 — Editar colección.**  
      **Objetivo:** Modificar nombre y descripción.  
      **Por qué:** Las colecciones evolucionan.  
      **Conceptos:** Reutilizar patrón de edición.  
      **Qué debo hacer:** Crear modal de edición o reutilizar el de creación en modo edición.  
      **Archivos implicados:** `src/components/collections/`.  
      **Criterios de finalización:** Edición funcional.

- [ ] **F10-T6 — Eliminar colección.**  
      **Objetivo:** Borrar una colección con confirmación.  
      **Por qué:** Limpieza de la biblioteca.  
      **Conceptos:** Reutilizar `ConfirmDialog`.  
      **Qué debo hacer:** Añadir acción de eliminar en la tarjeta de colección.  
      **Archivos implicados:** `src/pages/CollectionsPage.tsx`.  
      **Criterios de finalización:** Eliminación funcional.

- [ ] **F10-T7 — Asignar recurso a colección.**  
      **Objetivo:** Añadir un recurso a una o varias colecciones.  
      **Por qué:** Es el propósito de las colecciones.  
      **Conceptos:** Relación muchos-a-muchos, ids.  
      **Qué debo hacer:**
  1. En `ResourceDetailPage`, añadir sección "Añadir a colección".
  2. Mostrar lista de colecciones con checkbox.
  3. Despachar `collection/addResource` o `collection/removeResource`.  
     **Archivos implicados:**
  - Modificar: `src/pages/ResourceDetailPage.tsx`.
  - Modificar: reducer de colecciones.  
    **Criterios de finalización:** Asignación funcional.

- [ ] **F10-T8 — Quitar recurso de colección.**  
      **Objetivo:** Desasignar un recurso.  
      **Por qué:** Complementa la asignación.  
      **Conceptos:** Acción inversa.  
      **Qué debo hacer:** Checkbox desmarcado despacha `collection/removeResource`.  
      **Archivos implicados:** `src/pages/ResourceDetailPage.tsx`.  
      **Criterios de finalización:** Desasignación funcional.

- [ ] **F10-T9 — Ver recursos de una colección.** _(Recomendada, no prioritaria)_  
      **Objetivo:** Poder abrir una colección y ver sus recursos.  
      **Por qué:** Hace las colecciones realmente útiles.  
      **Conceptos:** Nueva ruta `/collections/:id`, página de detalle.  
      **Qué debo hacer:**
  1. Crear `src/pages/CollectionDetailPage.tsx`.
  2. Añadir ruta en `AppRoutes.tsx`.
  3. Listar recursos cuyos ids están en la colección.  
     **Archivos implicados:**
  - Crear: `src/pages/CollectionDetailPage.tsx`.
  - Modificar: `src/routes/AppRoutes.tsx`.  
    **Criterios de finalización:** Vista de colección funcional.

- [ ] **F10-T10 — Actualizar `resourceCount` dinámicamente.**  
      **Objetivo:** Que el contador de recursos de cada colección sea real.  
      **Por qué:** Hoy es un número estático.  
      **Conceptos:** Derivación.  
      **Qué debo hacer:** Calcular `resourceIds.length` en lugar del campo estático (o mantener sincronizado).  
      **Archivos implicados:** `src/data/collections.ts`, `src/pages/CollectionsPage.tsx`.  
      **Criterios de finalización:** Contador correcto.

- [ ] **F10-T11 — Commit de la fase.** _(Recomendada)_  
      **Qué debo hacer:** Proponer `feat: implementar colecciones funcionales`.  
      **Criterios de finalización:** Commit solo con autorización explícita.

---

### Fase 11 — Estados vacíos, sin resultados y errores

**Objetivo de la fase:** Que la app comunique claramente cuando no hay datos o algo falla.

#### Tareas

- [ ] **F11-T1 — Estado vacío real en Favoritos.**  
      **Objetivo:** Mostrar `FavoritesEmptyState` cuando no haya favoritos.  
      **Por qué:** Ya existe el componente; falta conectarlo.  
      **Qué debo hacer:** Ya previsto en F3-T4; verificar que funciona.  
      **Criterios de finalización:** Se muestra al vaciar favoritos.

- [ ] **F11-T2 — Estado vacío real en Categoría.**  
      **Objetivo:** Mostrar `CategoryEmptyState` cuando la categoría no tenga recursos.  
      **Por qué:** Ya existe el componente.  
      **Qué debo hacer:** Verificar conexión de F3-T5.  
      **Criterios de finalización:** Se muestra correctamente.

- [ ] **F11-T3 — Estado vacío en Colecciones.**  
      **Objetivo:** Mostrar un mensaje cuando no haya colecciones.  
      **Por qué:** Evita pantalla vacía.  
      **Qué debo hacer:** Crear/reutilizar componente de estado vacío.  
      **Archivos implicados:** `src/pages/CollectionsPage.tsx`.  
      **Criterios de finalización:** Mensaje visible.

- [ ] **F11-T4 — Estado "sin resultados" en Resources.**  
      **Objetivo:** Ya previsto en F4-T8; verificar integración final.  
      **Criterios de finalización:** Funciona con búsqueda y filtros.

- [ ] **F11-T5 — Estado de error de `localStorage`.**  
      **Objetivo:** Informar si los datos no pudieron cargarse.  
      **Por qué:** Transparencia con el usuario.  
      **Conceptos:** Estado de error, mensajes no bloqueantes.  
      **Qué debo hacer:**
  1. Añadir estado `storageError` en el provider o en la página.
  2. Mostrar un banner discreto si falla la carga.  
     **Archivos implicados:** `src/context/ResourcesContext.tsx`, `src/pages/HomePage.tsx` (o layout).  
     **Criterios de finalización:** Error visible sin romper la app.

- [ ] **F11-T6 — Error boundary básico.** _(Recomendada, no prioritaria)_  
      **Objetivo:** Capturar errores de renderizado inesperados.  
      **Por qué:** Evita pantalla en blanco.  
      **Conceptos:** Error boundaries en React (clase o librería).  
      **Qué debo hacer:** Crear un `ErrorBoundary` simple o usar el de React Router.  
      **Criterios de finalización:** Error mostrado con opción de recargar.

- [ ] **F11-T7 — Evaluar estado de carga.** _(Recomendada, no prioritaria)_  
      **Objetivo:** Decidir si se necesita un estado de carga.  
      **Por qué:** Con `localStorage` síncrono no hay carga real; no conviene fingir.  
      **Conceptos:** Honestidad en UX.  
      **Qué debo hacer:** Documentar la decisión de no implementar carga ficticia.  
      **Criterios de finalización:** Decisión registrada.

- [ ] **F11-T8 — Commit de la fase.** _(Recomendada)_  
      **Qué debo hacer:** Proponer `feat: añadir estados vacíos y de error`.  
      **Criterios de finalización:** Commit solo con autorización explícita.

---

### Fase 12 — Accesibilidad funcional

**Objetivo de la fase:** Que las nuevas funcionalidades sean accesibles, no solo bonitas.

#### Tareas

- [ ] **F12-T1 — Auditoría de teclado en modales.**  
      **Objetivo:** Que todos los modales (añadir, editar, confirmar) atrapen foco y cierren con Escape.  
      **Por qué:** Ya hay un patrón en `AddResourceModal`; debe replicarse.  
      **Conceptos:** Focus trap, `tabIndex`, gestión de foco.  
      **Qué debo hacer:** Revisar todos los modales y aplicar el mismo patrón.  
      **Criterios de finalización:** Navegación por teclado completa.

- [ ] **F12-T2 — `aria-pressed` en filtros y favoritos.**  
      **Objetivo:** Que los toggles anuncien su estado.  
      **Por qué:** Los lectores de pantalla necesitan saber si está activo.  
      **Conceptos:** ARIA states.  
      **Qué debo hacer:** Verificar `FilterChips` y botones de favorito.  
      **Criterios de finalización:** Atributos presentes.

- [ ] **F12-T3 — Anuncios de cambios con `aria-live`.**  
      **Objetivo:** Que los cambios de resultados y favoritos se anuncien.  
      **Por qué:** Los usuarios de lector de pantalla no ven la actualización visual.  
      **Conceptos:** Regiones live.  
      **Qué debo hacer:** Añadir una región `aria-live="polite"` para el contador de resultados.  
      **Criterios de finalización:** Anuncio funcional.

- [ ] **F12-T4 — Gestión de foco tras eliminar.**  
      **Objetivo:** Que tras eliminar un recurso el foco vaya a un elemento sensato.  
      **Por qué:** Evita perderse en la página.  
      **Conceptos:** `useRef`, `focus()`.  
      **Qué debo hacer:** Al navegar a `/resources`, enfocar el encabezado o la lista.  
      **Criterios de finalización:** Foco gestionado.

- [ ] **F12-T5 — Contraste y `prefers-reduced-motion`.**  
      **Objetivo:** Verificar contraste y respeto por movimiento reducido.  
      **Por qué:** Requisito de accesibilidad.  
      **Conceptos:** WCAG, media queries.  
      **Qué debo hacer:** Revisar transiciones y animaciones.  
      **Criterios de finalización:** Sin problemas evidentes.

- [ ] **F12-T6 — Commit de la fase.** _(Recomendada)_  
      **Qué debo hacer:** Proponer `feat: mejorar accesibilidad de funcionalidades`.  
      **Criterios de finalización:** Commit solo con autorización explícita.

---

### Fase 13 — Pruebas

**Objetivo de la fase:** Cubrir la lógica importante con pruebas automatizadas.

#### Tareas

- [ ] **F13-T1 — Pruebas de utilidades de búsqueda, filtrado y ordenación.**  
      **Objetivo:** Asegurar que las funciones puras funcionan.  
      **Por qué:** Son fáciles de probar y críticas.  
      **Conceptos:** Pruebas unitarias con Vitest.  
      **Qué debo hacer:**
  1. Crear `src/utils/searchResources.test.ts`, etc.
  2. Cubrir casos normales y límite.  
     **Archivos implicados:** `src/utils/*.test.ts`.  
     **Criterios de finalización:** Tests pasando.

- [ ] **F13-T2 — Pruebas de almacenamiento.**  
      **Objetivo:** Probar carga/guardado y manejo de errores.  
      **Por qué:** La persistencia es crítica.  
      **Conceptos:** Mock de `localStorage`.  
      **Qué debo hacer:** Crear `src/utils/resourceStorage.test.ts`.  
      **Criterios de finalización:** Tests pasando.

- [ ] **F13-T3 — Pruebas del contexto/provider.** _(Recomendada)_  
      **Objetivo:** Probar que el provider inicializa y actualiza el estado.  
      **Por qué:** Valida la integración.  
      **Conceptos:** `renderHook` de Testing Library.  
      **Qué debo hacer:** Evaluar si merece la pena.  
      **Criterios de finalización:** Decisión documentada.

- [ ] **F13-T4 — Evaluar instalación de Testing Library.** _(Recomendada, no prioritaria)_  
      **Objetivo:** Decidir si instalar `@testing-library/react`.  
      **Por qué:** Necesario para probar componentes, pero añade dependencias.  
      **Conceptos:** Coste/beneficio de dependencias.  
      **Qué debo hacer:** Justificar la instalación antes de hacerla.  
      **Criterios de finalización:** Decisión documentada y, si se instala, con autorización.

- [ ] **F13-T5 — Pruebas de componentes clave.** _(Recomendada, no prioritaria)_  
      **Objetivo:** Probar modales y tarjetas.  
      **Por qué:** Aumenta confianza.  
      **Conceptos:** Tests de componentes.  
      **Criterios de finalización:** Solo si Testing Library está instalado.

- [ ] **F13-T6 — Commit de la fase.** _(Recomendada)_  
      **Qué debo hacer:** Proponer `test: añadir pruebas de funcionalidad`.  
      **Criterios de finalización:** Commit solo con autorización explícita.

---

### Fase 14 — Revisión final y calidad

**Objetivo de la fase:** Dejar el proyecto limpio, coherente y listo para portfolio.

#### Tareas

- [ ] **F14-T1 — Ejecutar todas las comprobaciones.**  
      **Objetivo:** Verificar que nada se rompió.  
      **Qué debo hacer:** `pnpm lint`, `pnpm typecheck`, `pnpm test`, `pnpm build`.  
      **Criterios de finalización:** Todo pasa.

- [ ] **F14-T2 — Revisar duplicación y refactor.**  
      **Objetivo:** Simplificar código duplicado (modales, helpers).  
      **Por qué:** Mejora mantenibilidad.  
      **Conceptos:** Refactor, DRY.  
      **Criterios de finalización:** Código más simple sin cambiar comportamiento.

- [ ] **F14-T3 — Revisar responsive.**  
      **Objetivo:** Probar en móvil, tablet y escritorio.  
      **Por qué:** La funcionalidad no debe romper el diseño.  
      **Criterios de finalización:** Sin desbordamientos.

- [ ] **F14-T4 — Actualizar `README.md`.**  
      **Objetivo:** Documentar el nuevo estado funcional.  
      **Por qué:** El README debe reflejar la realidad.  
      **Qué debo hacer:** Actualizar sección de estado, rutas y funcionalidades.  
      **Criterios de finalización:** README actualizado.

- [ ] **F14-T5 — Checklist final del proyecto.**  
      **Objetivo:** Verificar todos los puntos.  
      **Criterios de finalización:** Ver sección 7.

- [ ] **F14-T6 — Commit final y (opcional) PR.** _(Requiere autorización)_  
      **Qué debo hacer:** Seguir protocolo de `AGENTS.md`.  
      **Criterios de finalización:** Solo con autorización explícita.

---

## 7. Criterios para considerar cada fase terminada

Una fase está terminada cuando:

- Todas sus tareas obligatorias están marcadas como `[x]`.
- `pnpm typecheck` pasa.
- `pnpm lint` pasa.
- Las pruebas relevantes pasan.
- Has probado manualmente el flujo principal.
- Has hecho commit (con autorización).

Las tareas marcadas como "Recomendada, no prioritaria" pueden quedar pendientes sin bloquear la fase.

---

## 8. Checklist de finalización del proyecto

- [ ] Los recursos se guardan y persisten en `localStorage`.
- [ ] Se pueden añadir recursos nuevos.
- [ ] Se pueden editar recursos.
- [ ] Se pueden eliminar recursos con confirmación.
- [ ] Se pueden marcar y desmarcar favoritos.
- [ ] La búsqueda por texto funciona.
- [ ] Los filtros por categoría y etiqueta funcionan.
- [ ] La ordenación funciona.
- [ ] Se pueden crear, editar y eliminar colecciones.
- [ ] Se pueden asignar y quitar recursos de colecciones.
- [ ] El detalle muestra datos actualizados.
- [ ] Los formularios validan correctamente.
- [ ] Los estados vacíos y sin resultados se muestran.
- [ ] Los errores de `localStorage` no rompen la app.
- [ ] La navegación por teclado funciona.
- [ ] El foco es visible.
- [ ] El diseño es responsive.
- [ ] `pnpm lint` pasa.
- [ ] `pnpm typecheck` pasa.
- [ ] `pnpm test` pasa.
- [ ] `pnpm build` pasa.
- [ ] El `README.md` está actualizado.

---

## 9. Cómo vamos a trabajar a partir de este documento

Cuando trabajemos en una tarea:

1. Te indicaré cuál es la siguiente tarea pendiente.
2. Te explicaré qué vamos a conseguir y por qué.
3. Te enseñaré los conceptos necesarios antes de empezar.
4. Te daré instrucciones concretas y progresivas.
5. Tú escribirás el código.
6. Revisaré tu implementación como en una revisión de código senior.
7. Señalaré errores, malas prácticas y mejoras explicando el motivo.
8. Te ayudaré a corregirlos sin quitarte la oportunidad de aprender.
9. Te indicaré cómo probar lo que has hecho.
10. Cuando termines, ayudaremos a actualizar el progreso de este documento.

No avanzaremos varias tareas a la vez si todavía no has entendido o terminado la actual.

---

## 10. Notas finales del mentor

- No te preocupes si una tarea te lleva más tiempo del esperado. Aprender es el objetivo.
- Si una tarea se siente demasiado grande, párate y divídela.
- Prefiere código simple y claro antes que código "inteligente".
- Las pruebas y la accesibilidad no son extras: son parte del trabajo.
- Pregunta siempre que tengas dudas. Es mejor preguntar que asumir.

**Siguiente paso recomendado:** Fase 1, tarea F1-T1 (crear el Context y Provider de recursos).
