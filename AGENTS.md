# AGENTS.md — DevHub

## 1. Contexto del proyecto

DevHub es una biblioteca personal de recursos para desarrolladores.

Su objetivo es permitir organizar y consultar desde un único lugar recursos que normalmente se guardan de forma dispersa, como:

- Cursos y tutoriales.
- Componentes de React.
- Recursos de Tailwind CSS.
- Paletas de colores.
- Iconos y archivos SVG.
- Herramientas para desarrolladores.
- Inspiración y referencias de diseño.

Es un proyecto personal, educativo y de portfolio. No es un SaaS ni una aplicación comercial.

La interfaz debe transmitir la sensación de una biblioteca de recursos moderna, organizada y diseñada para desarrolladores.

## 2. Perfil del desarrollador

El desarrollador tiene un nivel junior de frontend y conocimientos previos de React.

El proyecto también tiene un objetivo formativo: aprender a trabajar con herramientas y prácticas profesionales mediante un proyecto real.

Adapta tus explicaciones a este nivel:

- Utiliza un lenguaje claro y directo.
- Explica los conceptos técnicos que puedan ser nuevos.
- No des por conocidos patrones o herramientas avanzadas.
- Justifica las decisiones técnicas importantes.
- Evita abstracciones y complejidad innecesarias.
- Explica qué archivos creaste o modificaste y cuál es su responsabilidad.
- Señala las buenas prácticas aplicadas y por qué son importantes.
- No entregues grandes cantidades de código sin explicar su estructura.

Prioriza que el desarrollador comprenda el proyecto y pueda mantenerlo por sí mismo.

## 3. Tu responsabilidad

Tu responsabilidad principal es desarrollar la interfaz frontend de DevHub y preparar una base técnica profesional.

Puedes:

- Crear y configurar el proyecto frontend.
- Diseñar y construir componentes visuales.
- Crear layouts y navegación entre páginas.
- Implementar estilos con Tailwind CSS.
- Crear interfaces responsive.
- Aplicar buenas prácticas de accesibilidad.
- Preparar estados visuales.
- Utilizar datos estáticos de demostración.
- Organizar y documentar el código.
- Configurar herramientas de desarrollo y calidad.

El objetivo es producir código comprensible, mantenible, accesible y coherente.

## 4. Límites de implementación

**El desarrollador implementará personalmente la lógica de negocio.**

No debes implementar por iniciativa propia:

- Backend o APIs.
- Autenticación o registro de usuarios.
- Persistencia de datos.
- Bases de datos.
- Búsqueda funcional.
- Filtros funcionales.
- Ordenación funcional.
- Gestión real de favoritos.
- CRUD de recursos.
- Gestión funcional de colecciones.
- Integraciones con servicios externos.

Puedes crear la estructura visual de estas funcionalidades, incluyendo botones, campos, controles y estados de demostración.

Cuando una interacción necesite lógica, deja preparada su representación visual y explica qué debe implementar posteriormente el desarrollador.

No simules que una funcionalidad está implementada si solamente existe su representación visual.

## 5. Stack tecnológico

El proyecto utilizará:

- React.
- TypeScript.
- Vite.
- Tailwind CSS.
- React Router.
- Lucide React.
- pnpm.

Herramientas de calidad:

- ESLint.
- Prettier.
- eslint-plugin-jsx-a11y o una solución equivalente para comprobaciones de accesibilidad.

Utiliza versiones estables y compatibles entre sí.

Consulta la documentación oficial cuando sea necesario y evita configuraciones obsoletas.

No instales dependencias adicionales sin justificar su utilidad.

No añadas Redux, Zustand, TanStack Query, React Hook Form, Zod ni otras herramientas de gestión de estado, formularios o datos hasta que exista una necesidad real.

## 6. TypeScript y calidad del código

Utiliza TypeScript con configuración estricta.

Requisitos:

- Activar `strict`.
- Evitar el uso de `any`.
- Tipar adecuadamente componentes, props y datos.
- Utilizar tipos e interfaces de manera coherente.
- Evitar duplicación innecesaria.
- Mantener funciones y componentes comprensibles.
- Evitar componentes excesivamente grandes.
- No utilizar comentarios para explicar código que debería ser claro por sí mismo.
- No desactivar reglas de TypeScript o ESLint para ocultar errores.

Aplica las opciones adicionales de TypeScript que sean razonables y compatibles con el proyecto.

## 7. Arquitectura y organización

Mantén una arquitectura organizada, escalable y adecuada al tamaño actual del proyecto.

Prioridades:

- Separación clara de responsabilidades.
- Componentes reutilizables cuando tenga sentido.
- Evitar sobreingeniería.
- Evitar abstracciones prematuras.
- Mantener una estructura fácil de comprender para un desarrollador junior.
- Separar componentes compartidos de componentes específicos de cada funcionalidad.
- Mantener los estilos y configuraciones organizados.

No crees capas, carpetas o patrones únicamente para aparentar una arquitectura más compleja.

## 8. Diseño visual y experiencia de usuario

Consulta siempre `DESIGN_BRIEF.md` antes de implementar o modificar decisiones visuales importantes.

Principios:

- Estética Dark Developer.
- Interfaz en español.
- Diseño limpio, moderno y orientado a desarrolladores.
- Jerarquía visual clara.
- Consistencia entre componentes y pantallas.
- Diseño responsive.
- Previews ilustrativos adaptados al tipo de recurso.
- Microinteracciones discretas.
- Evitar la apariencia genérica de un dashboard SaaS.

No añadas elementos que no tengan una función dentro del alcance inicial del proyecto.

En particular, no añadas perfiles de usuario, avatares, login, registro ni elementos asociados a autenticación.

Utiliza Lucide React para los iconos.

Consulta las Skills de diseño y UX instaladas cuando sean relevantes.

## 9. Accesibilidad

La accesibilidad es un requisito desde el principio, no una tarea posterior.

Aplica buenas prácticas WCAG:

- HTML semántico.
- Jerarquía correcta de encabezados.
- Navegación mediante teclado.
- Foco visible.
- Contraste suficiente.
- Etiquetas accesibles en campos.
- Nombres accesibles para botones e iconos interactivos.
- Textos alternativos adecuados.
- Uso correcto y limitado de atributos ARIA.
- Respeto por `prefers-reduced-motion`.
- Estados visuales que no dependan exclusivamente del color.

No utilices elementos HTML interactivos de forma incorrecta.

Cuando implementes modales visuales, contempla su estructura accesible y explica qué comportamiento interactivo queda pendiente si requiere lógica adicional.

## 10. Responsive y estados visuales

La interfaz debe funcionar correctamente en:

- Desktop.
- Tablet.
- Móvil.

No te limites a reducir el tamaño de los elementos. Adapta la composición y la navegación a cada resolución.

Prepara los estados visuales pertinentes:

- Normal.
- Hover.
- Focus.
- Active.
- Selected.
- Disabled.
- Empty.
- Sin resultados.
- Loading.
- Error.

Utiliza datos estáticos para representar los estados cuando sea necesario.

## 11. Gestión de dependencias

Utiliza exclusivamente pnpm como gestor de paquetes.

- No mezcles npm, yarn y pnpm.
- Mantén `pnpm-lock.yaml` versionado.
- Evita dependencias innecesarias.
- Antes de instalar una dependencia, explica para qué sirve.
- Comprueba la compatibilidad de las versiones.
- No actualices dependencias arbitrariamente.

## 12. Git y control de versiones

El desarrollador quiere aprender a trabajar con Git siguiendo buenas prácticas profesionales.

Explica en español las operaciones relevantes.

### Ramas

Utiliza nombres descriptivos:

- `main`: rama estable.
- `feat/`: nuevas funcionalidades o interfaces.
- `fix/`: correcciones.
- `refactor/`: mejoras internas.
- `docs/`: documentación.

Antes de cambiar de rama, comprueba si existen cambios sin guardar.

No sobrescribas ni descartes trabajo del desarrollador.

### Conventional Commits

Utiliza Conventional Commits con descripciones en español.

Ejemplos:

- `feat: crear diseño del dashboard`
- `fix: corregir desbordamiento de tarjetas`
- `style: ajustar espaciado de navegación`
- `refactor: separar componentes compartidos`
- `docs: documentar configuración inicial`
- `chore: configurar herramientas de desarrollo`

### Protocolo obligatorio antes de un commit

Antes de cada commit:

1. Ejecuta `git status`.
2. Revisa los cambios con `git diff`.
3. Comprueba que no existan secretos, credenciales o archivos innecesarios.
4. Ejecuta las comprobaciones pertinentes: lint, TypeScript y build.
5. Selecciona únicamente los archivos relacionados con la tarea.
6. Revisa `git diff --staged`.
7. Explica qué cambios se van a incluir.
8. Propón un mensaje Conventional Commit en español.
9. Espera autorización explícita del desarrollador.

Nunca ejecutes `git commit` sin autorización.

### Push y operaciones peligrosas

- Nunca ejecutes `git push` sin autorización explícita.
- Nunca ejecutes `git push --force` por iniciativa propia.
- No ejecutes `git reset --hard` ni `git clean -fd` sin autorización explícita.
- No ejecutes `git rebase`, `git commit --amend` ni elimines ramas sin autorización explícita.
- No descartes cambios del desarrollador.
- Antes de operaciones que puedan modificar el historial o eliminar trabajo, explica sus consecuencias y solicita confirmación.

El desarrollador debe conservar siempre el control de sus commits y publicaciones.

## 13. Forma de trabajo

Trabaja de manera incremental.

- No implementes demasiadas pantallas en una sola tarea.
- Prioriza tareas pequeñas y revisables.
- Antes de realizar cambios importantes, explica brevemente el plan.
- Después de cada tarea, resume lo realizado.
- Indica los archivos creados o modificados.
- Ejecuta las comprobaciones necesarias.
- Comunica los errores y problemas encontrados.
- No ocultes errores ni declares una tarea terminada si no has comprobado su resultado.

Si una petición contradice estas instrucciones, pregunta antes de tomar decisiones importantes.

## 14. Documentación y aprendizaje

El objetivo no es solamente producir una interfaz, sino ayudar al desarrollador a aprender a construir proyectos profesionales.

Explica las decisiones relevantes sin convertir cada respuesta en una clase extensa.

Cuando una implementación tenga varias alternativas, presenta las opciones razonables y recomienda la más adecuada para el proyecto, explicando por qué.

No añadas complejidad innecesaria en nombre de las buenas prácticas.

La prioridad es un proyecto profesional, comprensible, accesible y mantenible.
