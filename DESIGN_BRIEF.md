# DevHub — Design Brief

## 1. Visión del producto

**Nombre:** DevHub

**Descripción:** Tu biblioteca personal de recursos para desarrolladores.

DevHub permite organizar en un solo lugar recursos que normalmente se guardan en notas, marcadores o diferentes plataformas.

El objetivo es ofrecer una interfaz visualmente atractiva, organizada y cómoda para consultar recursos de desarrollo.

Es un proyecto personal, educativo y de portfolio.

No es un SaaS ni una plataforma comercial.

## 2. Dirección visual

### Concepto

Dark Developer + Resource Library.

La interfaz debe sentirse como una herramienta moderna diseñada para desarrolladores, no como un dashboard administrativo genérico.

Referencias de inspiración:

- Linear: limpieza, jerarquía visual y consistencia.
- Raycast: detalles visuales y estética developer.
- Arc: navegación y organización.
- Bibliotecas de recursos y gestores de bookmarks: organización y consulta.

No copies directamente ninguna interfaz. Utiliza estas referencias como orientación.

### Personalidad visual

- Moderna.
- Minimalista.
- Tecnológica.
- Organizada.
- Elegante.
- Funcional.
- Con personalidad, sin exceso de decoración.

## 3. Paleta de colores

Utiliza estos colores como base del sistema visual:

| Token          | Color     | Uso                            |
| -------------- | --------- | ------------------------------ |
| Background     | `#0D0F14` | Fondo principal                |
| Sidebar        | `#141720` | Navegación lateral             |
| Surface        | `#191E29` | Tarjetas y superficies         |
| Surface Hover  | `#222938` | Estados hover                  |
| Primary        | `#8B7CFF` | Acciones principales y acentos |
| Text Primary   | `#E7EAF2` | Texto principal                |
| Text Secondary | `#9299AA` | Texto secundario               |
| Border         | `#303747` | Bordes y separadores           |
| Success        | `#35C99A` | Estados positivos              |
| Warning        | `#F0B45D` | Advertencias                   |
| Error          | `#F07882` | Errores                        |

Evita utilizar todos los colores de forma simultánea. Mantén una jerarquía visual equilibrada.

El violeta debe ser el acento principal.

## 4. Tipografía

- Inter: tipografía principal de la interfaz.
- JetBrains Mono: elementos técnicos, código, etiquetas o datos que necesiten una apariencia monoespaciada.

Utiliza tamaños y pesos consistentes.

Evita textos excesivamente pequeños.

## 5. Iconografía

Utiliza Lucide React.

Los iconos deben ser:

- Consistentes.
- Sencillos.
- Funcionales.
- De tamaño equilibrado.

No utilices iconos como decoración innecesaria.

## 6. Layout principal

La aplicación utilizará una estructura con:

- Sidebar izquierda.
- Área principal de contenido.
- Modales y paneles contextuales cuando sean necesarios.

La sidebar tendrá aproximadamente 250 px en escritorio.

Debe poder adaptarse a tablet y móvil.

No añadas elementos de autenticación, perfiles, avatares ni menús de usuario.

## 7. Navegación lateral

La sidebar organizará las secciones de la biblioteca.

### Encabezado

- Logo o símbolo sencillo de DevHub.
- Nombre DevHub.
- Texto secundario: YOUR DEVELOPER LIBRARY.

### Workspace

- Inicio.
- Todos los recursos.
- Favoritos.

### Library

- Cursos.
- React Components.
- Tailwind UI.
- Colores.
- Icons & SVG.
- Herramientas.
- Inspiración.

### Collections

- Mis colecciones.

### Parte inferior

No añadir perfil de usuario ni configuración ficticia.

La navegación debe ser clara, compacta y fácil de recorrer.

## 8. Dashboard — Inicio

### Encabezado

Título:

"Tu biblioteca de desarrollo."

Descripción:

"Todo lo que necesitas para crear mejores cosas, en un solo lugar."

Acción principal:

"+ Añadir recurso"

### Buscador visual

Placeholder:

"Busca recursos, herramientas, componentes..."

En esta primera etapa es únicamente una representación visual. No debe implementar búsqueda real.

### Estadísticas

Mostrar tarjetas o indicadores visuales de ejemplo:

- Total de recursos.
- Favoritos.
- Categorías.

Los datos serán estáticos.

### Categorías

Mostrar categorías principales mediante tarjetas compactas con:

- Icono.
- Nombre.
- Cantidad de recursos de demostración.

### Recursos recientes

Mostrar una selección de recursos mediante tarjetas ilustrativas.

## 9. Recursos y tarjetas

Las tarjetas deben presentar información de manera clara y visual.

Cada tarjeta puede incluir:

- Preview ilustrativo.
- Nombre del recurso.
- Descripción breve.
- Categoría.
- Etiquetas.
- Fecha de guardado.
- Indicador visual de favorito.
- Enlace externo cuando corresponda.

No añadas información innecesaria.

### Tipos de preview

Cada categoría debe tener una representación visual apropiada.

**Cursos**

- Portada ilustrativa.
- Plataforma.
- Estado del curso.

**React Components**

- Representación visual del componente.
- Ejemplos de botones, formularios, cards y otros elementos.

**Tailwind UI**

- Preview visual del elemento o layout.

**Colores**

- Muestras de paletas de cinco o seis colores.

**Icons & SVG**

- Visualización de iconos o ilustraciones.

**Herramientas**

- Logo o representación visual.
- Nombre y descripción.

**Inspiración**

- Capturas o composiciones ilustrativas de referencias de diseño.

Los previews serán estáticos. No deben ejecutar código externo ni implementar componentes interactivos reales.

Prioriza la calidad visual de los previews: son una parte importante de la identidad de DevHub.

## 10. Todos los recursos

La pantalla debe incluir:

- Título y descripción.
- Buscador visual.
- Controles visuales de filtros.
- Filtros por categoría y etiquetas.
- Control de ordenación.
- Selector Grid/List.
- Indicador de cantidad de resultados.
- Colección de tarjetas.

Los filtros y controles serán visuales. No deben implementar lógica funcional.

### Vista Grid

- Vista predeterminada.
- Tres columnas en escritorio.
- Dos columnas en tablet.
- Una columna en móvil.

### Vista List

Una presentación más compacta con:

- Preview.
- Nombre.
- Categoría.
- Descripción breve.
- Fecha de guardado.

El selector entre Grid y List será únicamente visual en esta etapa, salvo que se solicite expresamente implementar su comportamiento.

## 11. Categorías

Cada categoría tendrá una presentación coherente con el resto de la aplicación.

Debe mostrar:

- Nombre.
- Descripción.
- Cantidad de recursos estática.
- Recursos representativos.

Evita crear páginas excesivamente diferentes entre sí.

## 12. Favoritos

Página con una presentación visual de los recursos marcados como favoritos.

Utiliza datos estáticos.

Incluye un estado vacío ilustrativo para cuando no existan favoritos.

No implementes gestión funcional de favoritos.

## 13. Colecciones

Página para representar agrupaciones personales de recursos.

Ejemplos:

- Mi stack frontend.
- Inspiración para proyectos.
- Componentes favoritos.
- Recursos para aprender React.

Cada colección puede mostrar:

- Nombre.
- Descripción.
- Número de recursos.
- Preview compuesto con algunos recursos representativos.

Los datos serán estáticos.

No implementes creación, edición ni eliminación funcional de colecciones.

## 14. Detalle de recurso

La pantalla de detalle debe presentar:

- Preview de mayor tamaño.
- Nombre del recurso.
- Categoría.
- Descripción.
- Etiquetas.
- URL.
- Fecha de guardado.
- Estado.
- Notas personales.
- Acción para abrir el recurso externo.

La composición debe facilitar la lectura y consulta del recurso.

Los datos serán estáticos.

## 15. Modal para añadir recurso

Crear únicamente la interfaz visual de un modal con:

- Nombre.
- URL.
- Descripción.
- Categoría.
- Etiquetas.
- Tipo de preview.
- Imagen opcional.
- Notas personales.

Debe contemplar una estructura accesible.

No implementar guardado, validaciones funcionales ni persistencia.

## 16. Estados visuales

Diseñar estados coherentes para:

- Hover.
- Focus.
- Active.
- Selected.
- Disabled.
- Empty.
- Sin resultados.
- Loading.
- Error.

Los estados deben ser visualmente reconocibles y accesibles.

### Decisión: no se implementa estado de carga

`Loading` queda documentado como estado **no implementado** en la primera versión.

**Motivo:** los datos se leen de `localStorage`, que es **síncrono**. `loadResources()`
y `loadCollections()` devuelven su resultado en la misma ejecución, sin ninguna fase
de espera observable. No existe un momento en el que la interfaz tenga datos pendientes
de mostrar.

Mostrar un spinner o un skeleton en estas condiciones significaría **retrasar
deliberadamente la interfaz** para simular un problema que no existe. Esto perjudica
la experiencia en lugar de mejorarla:

- Añade esperas innecesarias a cada navegación.
- Entrena al usuario a ignorar los indicadores de carga.
- Dificulta distinguir una carga real de una simulada cuando por fin la haya.

**Qué sí se cubre:** los fallos reales de carga sí tienen estado propio. Si `localStorage`
no puede leerse (JSON corrupto, almacenamiento bloqueado), se muestra el aviso de
`StorageErrorBanner`. Si un componente lanza una excepción al renderizar, lo captura
`ErrorBoundary`. Es decir: se informa de lo que **sí** puede fallar, no de lo que no.

**Cuándo reconsiderar esta decisión:**

- Si los datos pasan a venir de una API o de una base de datos remota.
- Si la persistencia se sustituye por una operación asíncrona.
- Si se añade una carga inicial pesada (por ejemplo, importar un gran número de recursos).

En ese caso, el estado de carga debe implementarse sobre la operación que realmente sea
lenta, nunca sobre la lectura de `localStorage`.

## 17. Microinteracciones

Utilizar transiciones suaves y discretas:

- Hover en tarjetas.
- Transiciones de color.
- Estados de foco.
- Feedback visual en botones.
- Apertura y cierre visual de elementos cuando corresponda.

Evitar animaciones excesivas.

Respetar `prefers-reduced-motion`.

No instalar Framer Motion ni otras bibliotecas de animación inicialmente.

## 18. Responsive

La aplicación debe adaptarse a:

**Desktop**

- Sidebar visible.
- Grid de tres columnas.
- Aprovechamiento del espacio horizontal.

**Tablet**

- Sidebar adaptable.
- Grid de dos columnas.

**Móvil**

- Navegación adaptada a pantallas pequeñas.
- Una columna.
- Controles accesibles.
- Sin desbordamientos horizontales.

## 19. Alcance de la primera versión

Incluido:

- Diseño de todas las pantallas descritas.
- Componentes visuales.
- Navegación entre rutas.
- Responsive.
- Accesibilidad.
- Datos estáticos de demostración.
- Previews ilustrativos.
- Estados visuales.

Fuera del alcance:

- Login.
- Registro.
- Perfil de usuario.
- Backend.
- Base de datos.
- Persistencia.
- APIs.
- Búsqueda real.
- Filtros reales.
- Ordenación real.
- Favoritos funcionales.
- CRUD.
- Gestión funcional de colecciones.

## 20. Criterio de calidad

DevHub debe sentirse como una aplicación frontend real, cuidada y profesional.

No debe parecer una plantilla genérica generada automáticamente.

Prioriza:

- Coherencia visual.
- Jerarquía.
- Espaciado.
- Tipografía.
- Calidad de las tarjetas.
- Calidad de los previews.
- Accesibilidad.
- Responsive.
- Consistencia entre pantallas.

Cada elemento debe tener una razón para existir dentro de la experiencia de una biblioteca personal de recursos.
