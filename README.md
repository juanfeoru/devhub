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
| `test`         | `pnpm test`         | Ejecuta las pruebas con Vitest                        |
| `test:watch`   | `pnpm test:watch`   | Ejecuta las pruebas en modo vigilancia                |

## Estructura del proyecto

```text
devhub/
├── public/                    # Recursos estáticos servidos por Vite (favicon)
├── src/
│   ├── components/
│   │   ├── category/          # Piezas de la pantalla de categoría
│   │   ├── collections/       # Modal y piezas de las colecciones
│   │   ├── dashboard/         # Bloques del inicio (estadísticas, categorías, recientes)
│   │   ├── favorites/         # Estado vacío de favoritos
│   │   ├── layout/            # Estructura general: sidebar y menú móvil
│   │   ├── resources/         # Toolbar, filtros y modal de recurso
│   │   └── shared/            # Componentes reutilizados entre pantallas
│   ├── context/               # Estado global: providers de recursos y colecciones
│   ├── data/                  # Datos estáticos de demostración
│   ├── hooks/                 # Hooks propios (focus trap de los modales)
│   ├── pages/                 # Un archivo por pantalla/ruta
│   ├── routes/                # Definición de las rutas de la aplicación
│   ├── styles/                # Hoja de estilos principal (Tailwind y tokens)
│   ├── types/                 # Tipos compartidos (valores de formulario)
│   ├── utils/                 # Búsqueda, filtros, ordenación y almacenamiento
│   ├── App.tsx                # Componente raíz: configura el enrutador
│   └── main.tsx               # Punto de entrada de la aplicación
├── eslint.config.js           # Configuración de ESLint
├── .prettierrc                # Configuración de Prettier
├── .prettierignore            # Archivos excluidos de Prettier
├── index.html                 # Documento HTML principal
├── vite.config.ts             # Configuración de Vite y Tailwind
└── tsconfig*.json             # Configuración de TypeScript
```

### Responsabilidades principales

- **`src/routes/`**: declara qué URL corresponde a cada pantalla. Modifica solo este archivo para añadir o cambiar rutas.
- **`src/pages/`**: el contenido de cada pantalla. Un archivo por ruta, para que sea fácil localizar cada pantalla.
- **`src/components/`**: organizado por área. `shared/` reúne componentes usados por más de una pantalla; el resto de carpetas contienen componentes de una sola funcionalidad.
- **`src/context/`**: el estado global. `ResourcesProvider` y `CollectionsProvider` cargan los datos desde `localStorage` y los guardan en cada cambio; las pantallas los consumen con los hooks `useResources` y `useCollections`.
- **`src/data/`**: los datos estáticos de demostración (recursos, categorías y colecciones). Son el punto de partida que se carga en la primera visita.
- **`src/hooks/`**: hooks propios del proyecto, como `useFocusTrap` (foco dentro de los modales).
- **`src/styles/`**: punto de entrada de los estilos. Aquí se importa Tailwind y se definen los tokens de diseño (colores, tipografía y superficies).
- **`src/utils/`**: funciones puras y su persistencia: búsqueda, filtrado, ordenación, validación de formularios y lectura/escritura de `localStorage`.

## Rutas actuales

| Ruta                | Pantalla             |
| ------------------- | -------------------- |
| `/`                 | Inicio               |
| `/resources`        | Todos los recursos   |
| `/favorites`        | Favoritos            |
| `/collections`      | Colecciones          |
| `/collections/:id`  | Detalle de colección |
| `/categories/:slug` | Categoría            |
| `/resources/:id`    | Detalle de recurso   |

## Estado actual del desarrollo

**Fase: funcionalidad completa de la primera versión.**

La aplicación funciona de extremo a extremo y persiste en `localStorage`:

- **Recursos**: alta desde modal con validación, edición y eliminación con confirmación.
- **Favoritos**: marcado y desmarcado desde el detalle, la tarjeta y la lista.
- **Búsqueda, filtros y ordenación**: lógica real sobre los recursos guardados.
- **Colecciones**: creación, edición, eliminación y asignación de recursos, con vista de detalle.
- **Persistencia**: recursos y colecciones se guardan en `localStorage`; si el almacenamiento falla, se muestra un aviso no bloqueante.
- **Estados**: vacíos (favoritos, categoría, colecciones), "sin resultados" y de error (`StorageErrorBanner` y `ErrorBoundary`).
- **Accesibilidad**: skip link, focus trap en modales, `aria-pressed`, anuncios `aria-live`, gestión de foco tras eliminar y respeto por `prefers-reduced-motion`.
- **Pruebas**: pruebas automatizadas con Vitest sobre reducers, almacenamiento, utilidades, validación y el error boundary.

Comprobaciones vigentes:

- `pnpm lint` — sin errores.
- `pnpm typecheck` — sin errores.
- `pnpm test` — todas las pruebas pasan.
- `pnpm format:check` — formato correcto.
- `pnpm build` — compilación de producción correcta.

En la primera visita se cargan los datos de demostración; a partir de ahí, los cambios del usuario son los que se muestran y se guardan.

## Alcance de la primera versión

Incluido:

- Componentes visuales y navegación entre rutas.
- Diseño responsive y accesibilidad.
- CRUD de recursos con validación de formularios.
- Favoritos, búsqueda, filtros y ordenación funcionales.
- Colecciones con asignación y retirada de recursos.
- Persistencia en `localStorage` con manejo de errores.
- Estados vacíos, de error y "sin resultados".
- Pruebas automatizadas con Vitest.

Fuera del alcance:

- Login, registro y perfil de usuario.
- Backend, base de datos, APIs externas y sincronización entre dispositivos.
- Estado de carga (no aplica: `localStorage` es síncrono y no hay nada que esperar).
