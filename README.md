# DevHub

**DevHub** es una biblioteca personal de recursos para desarrolladores.

Permite organizar en un solo lugar recursos que normalmente se guardan de forma dispersa en notas, marcadores o diferentes plataformas: cursos, componentes de React, elementos de Tailwind CSS, paletas de colores, iconos, herramientas y referencias de diseño.

## Objetivo del proyecto

DevHub es un proyecto **personal, educativo y de portfolio**. No es una aplicación comercial ni un SaaS.

Sus objetivos son:

- Servir como base técnica profesional para construir una interfaz cuidada y accesible.
- Aprender a trabajar con herramientas y prácticas habituales del desarrollo frontend moderno.
- Explorar el diseño de una biblioteca de recursos con identidad visual propia.

## Tecnologías

| Tecnología     | Función                                              |
| -------------- | ---------------------------------------------------- |
| React          | Librería para construir la interfaz                  |
| TypeScript     | Tipado estático estricto del código                  |
| Vite           | Servidor de desarrollo y compilación de producción   |
| Tailwind CSS 4 | Utilidades de estilo mediante la integración oficial |
| React Router   | Navegación entre pantallas (modo declarativo)        |
| Lucide React   | Iconografía                                          |
| ESLint         | Detección de errores y buenas prácticas              |
| Prettier       | Formato de código consistente                        |
| pnpm           | Gestor de paquetes                                   |

## Requisitos previos

- **Node.js** 20.19 o superior (recomendado: la versión LTS más actual).
- **pnpm** 10 o superior.

Puedes comprobar tus versiones con:

```bash
node --version
pnpm --version
```

Si no tienes pnpm, instálalo con:

```bash
corepack enable pnpm
```

## Instalación

```bash
git clone https://github.com/juanfeoru/devhub.git
cd devhub
pnpm install
```

## Entorno de desarrollo

```bash
pnpm dev
```

Vite levantará un servidor local (normalmente en `http://localhost:5173`) con recarga automática.

## Scripts disponibles

| Script         | Comando             | Descripción                                           |
| -------------- | ------------------- | ----------------------------------------------------- |
| `dev`          | `pnpm dev`          | Inicia el servidor de desarrollo                      |
| `build`        | `pnpm build`        | Comprueba tipos y genera la compilación de producción |
| `preview`      | `pnpm preview`      | Previsualiza la compilación de producción             |
| `lint`         | `pnpm lint`         | Analiza el código con ESLint                          |
| `format`       | `pnpm format`       | Formatea el código con Prettier                       |
| `format:check` | `pnpm format:check` | Comprueba el formato sin modificar archivos           |
| `typecheck`    | `pnpm typecheck`    | Comprueba los tipos de TypeScript                     |

## Estructura del proyecto

```text
devhub/
├── public/                    # Recursos estáticos servidos por Vite (favicon)
├── src/
│   ├── components/
│   │   ├── category/          # Piezas de la pantalla de categoría
│   │   ├── dashboard/         # Bloques del inicio (estadísticas, categorías, recientes)
│   │   ├── favorites/         # Estado vacío de favoritos
│   │   ├── layout/            # Estructura general: sidebar y menú móvil
│   │   ├── resources/         # Toolbar, filtros y modal de añadir recurso
│   │   └── shared/            # Componentes reutilizados entre pantallas
│   ├── data/                  # Datos estáticos de demostración
│   ├── pages/                 # Un archivo por pantalla/ruta
│   ├── routes/                # Definición de las rutas de la aplicación
│   ├── styles/                # Hoja de estilos principal (Tailwind y tokens)
│   ├── utils/                 # Funciones auxiliares pequeñas
│   ├── App.tsx                # Componente raíz: configura el enrutador
│   └── main.tsx               # Punto de entrada de la aplicación
├── eslint.config.js           # Configuración de ESLint
├── .prettierrc                # Configuración de Prettier
├── .prettierignore            # Archivos excluidos de Prettier
├── index.html                 # Documento HTML principal
├── vite.config.ts             # Configuración de Vite y Tailwind
├── DESIGN_BRIEF.md            # Especificación del diseño visual
└── tsconfig*.json             # Configuración de TypeScript
```

### Responsabilidades principales

- **`src/routes/`**: declara qué URL corresponde a cada pantalla. Modifica solo este archivo para añadir o cambiar rutas.
- **`src/pages/`**: el contenido de cada pantalla. Un archivo por ruta, para que sea fácil localizar cada pantalla.
- **`src/components/`**: organizado por área. `shared/` reúne componentes usados por más de una pantalla; el resto de carpetas contienen componentes de una sola funcionalidad.
- **`src/data/`**: los datos estáticos de demostración (recursos, categorías y colecciones). Cambiarlos no requiere tocar los componentes.
- **`src/styles/`**: punto de entrada de los estilos. Aquí se importa Tailwind y se definen los tokens de diseño (colores, tipografía y superficies).
- **`src/utils/`**: funciones auxiliares pequeñas y genéricas, como el formateo de fechas.

## Rutas actuales

| Ruta                | Pantalla           |
| ------------------- | ------------------ |
| `/`                 | Inicio             |
| `/resources`        | Todos los recursos |
| `/favorites`        | Favoritos          |
| `/collections`      | Colecciones        |
| `/categories/:slug` | Categoría          |
| `/resources/:id`    | Detalle de recurso |

## Estado actual del desarrollo

**Fase: diseño de la primera versión.**

Todas las pantallas del `DESIGN_BRIEF.md` ya tienen diseño real:

- Inicio con estadísticas, categorías, recursos recientes y buscador visual.
- Todos los recursos con vista grid/list, buscador, filtros y ordenación visuales.
- Detalle de recurso, favoritos, colecciones y categoría con sus estados vacíos.
- Layout con sidebar en escritorio y menú lateral accesible en móvil.
- Datos estáticos de demostración e previews ilustrativos.
- Modal visual para añadir recurso (sin guardado).

Comprobaciones vigentes:

- `pnpm lint` — sin errores.
- `pnpm typecheck` — sin errores.
- `pnpm format:check` — formato correcto.
- `pnpm build` — compilación de producción correcta.

## Alcance de la primera versión

Incluido:

- Diseño de todas las pantallas del `DESIGN_BRIEF.md`.
- Componentes visuales y navegación entre rutas.
- Diseño responsive y accesibilidad.
- Datos estáticos de demostración.
- Previews ilustrativos y estados visuales.

Fuera del alcance:

- Login, registro y perfil de usuario.
- Backend, base de datos, persistencia y APIs.
- Búsqueda, filtros y ordenación reales.
- Favoritos funcionales.
- CRUD de recursos.
- Gestión funcional de colecciones.

## Pendientes

### Último tramo de diseño

- Estado "sin resultados" en la vista de recursos (`NoResultsState`).
- Estado de error de `localStorage` (`StorageErrorBanner`) y error boundary (`ErrorBoundary`).
- El estado de carga **no se implementa**: los datos se leen de forma síncrona desde `localStorage` y no hay nada que esperar. Decisión documentada en §16 del `DESIGN_BRIEF.md`.

### Funcionalidades por implementar

Hoy son únicamente **representación visual**: existen los controles y las pantallas, pero no la lógica detrás.

- Búsqueda, filtros y ordenación reales.
- Guardado de recursos desde el modal (el botón está deshabilitado a propósito).
- Favoritos funcionales.
- CRUD de recursos.
- Gestión funcional de colecciones.

> Los datos mostrados actualmente son estáticos (`src/data/`) y no se modifican en tiempo de ejecución.
