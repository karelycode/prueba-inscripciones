# Plataforma de cursos: Mis cursos

Aplicación en **Angular 21** que consume el endpoint de prueba

```
GET https://besvc.capacitateparaelempleo.org/old/api/inscriptions/TestReport
```

y muestra, desde la perspectiva del usuario de una plataforma de cursos, los cursos en los que está inscrito: avance, calificación, sector y fechas.

## Requisitos

- Node.js 20.19+ / 22.12+ / 24+ (probado con Node 24.12)
- npm 10+

## Instalación y ejecución

```bash
npm install
npm start          # equivale a: ng serve
```

Abre <http://localhost:4200>. La app redirige a `/mis-cursos`.

| Comando                     | Descripción                                    |
| --------------------------- | ---------------------------------------------- |
| `npm start`                 | Servidor de desarrollo con proxy al API        |
| `npm test -- --watch=false` | Ejecuta las pruebas unitarias (Vitest) una vez |
| `npm run build`             | Compilación de producción en `dist/`           |

## Sobre CORS y el proxy

El endpoint **no envía cabeceras CORS**, por lo que el navegador bloquea las peticiones directas desde `localhost`. Para resolverlo:

- **Desarrollo:** `ng serve` usa [proxy.conf.json](proxy.conf.json), que redirige `/old/api/*` hacia `https://besvc.capacitateparaelempleo.org`. La app llama a la ruta relativa definida en [environment.development.ts](src/environments/environment.development.ts).
- **Producción (Vercel):** [environment.ts](src/environments/environment.ts) también usa la ruta relativa `/old/api`. [vercel.json](vercel.json) la reenvía al backend con un *rewrite*, así que el navegador nunca hace una petición a otro dominio. El mismo archivo redirige cualquier otra ruta a `index.html` para que funcione recargar `/mis-cursos`.

## Funcionalidad

### Mis cursos (`/mis-cursos`)

- Consumo del endpoint mediante `HttpClient` en `InscriptionsService`.
- **Estados de carga, error y vacío:** spinner mientras carga, mensaje de error amigable con botón "Reintentar" y estado vacío cuando los filtros no tienen resultados.
- Manejo de errores: timeout de 15 s, un reintento automático y traducción de errores HTTP (sin conexión, 404, 5xx) a mensajes en español.
- Encabezado de perfil con el nombre y correo del alumno, y búsqueda de cursos por nombre (ignora acentos).
- Tarjetas con la imagen del curso, su avance y su calificación. Si el curso no trae imagen, se muestra su inicial sobre el color del sector.

### Reglas de validación

Las reglas del enunciado se aplican a los datos que devuelve el endpoint, en [inscription-guards.ts](src/app/core/utils/inscription-guards.ts). Un registro que no las cumple se descarta y la pantalla indica cuántos se omitieron.

| Regla del enunciado           | Cómo se aplica a los cursos                                                                     |
| ----------------------------- | ----------------------------------------------------------------------------------------------- |
| Nombre obligatorio            | El curso debe tener nombre y no puede estar en blanco                                           |
| Categoría existente           | El curso debe tener un sector válido (con `id` y nombre)                                        |
| Validación de datos completos | Deben venir el curso y una fecha de inscripción válida; avance entre 0 y 100; color del sector en formato hex |
| Precio mayor a 0              | El endpoint no incluye precios. Con el visto bueno de Talento TI ("aplica el criterio que consideres adecuado"), la regla se aplica a la calificación (`scoreCourse`): se descartan los cursos con calificación 0 (máximo 10) |

## Estructura del proyecto

```
src/
├── environments/                  # URL del API por entorno
└── app/
    ├── app.ts / app.html          # Shell: cabecera y <router-outlet>
    ├── app.config.ts              # HttpClient, router y locale es-MX
    ├── app.routes.ts              # Rutas con carga diferida (lazy loading)
    ├── core/                      # Lógica de negocio, sin UI
    │   ├── models/                # Interfaces tipadas (respuesta del API, estado de carga)
    │   ├── services/              # InscriptionsService (consumo del endpoint)
    │   └── utils/                 # Validación de registros del API y mapeo de errores HTTP
    ├── shared/                    # Piezas reutilizables
    │   └── components/            # loading-state, error-state, empty-state
    └── features/
        └── inscriptions/
            ├── pages/             # inscriptions-page (contenedor: carga y estado)
            └── components/        # inscription-card, inscriptions-filters, profile-header
```

### Decisiones técnicas

- **Componentes standalone** con `ChangeDetectionStrategy.OnPush` y **signals** (`signal`, `computed`, `input`, `output`, `model`). La app funciona sin zone.js, que es el modo por defecto en Angular 21.
- **Páginas contenedoras y componentes de presentación:** las páginas consultan los servicios y manejan el estado. Los componentes solo reciben `input`s y emiten `output`s.
- **Caché con `shareReplay`:** al volver a la pantalla se reutiliza la respuesta. El botón **Reintentar** del estado de error fuerza una nueva consulta.
- **Tipado estricto:** `strict` y `strictTemplates` activos, interfaces para toda la respuesta del endpoint.
- **Estilos:** Tailwind CSS v4.

### Diseño basado en la plataforma

Antes de diseñar la interfaz, navegué en la plataforma de Capacítate para el Empleo para tomar las decisiones visuales y de funcionamiento. El objetivo fue presentar los datos del endpoint de la forma más parecida posible a como ya los muestra la plataforma, para que la pantalla se sienta parte de ella y no un ejercicio aislado:

- **Encabezado de perfil:** avatar con la inicial del alumno, saludo, nombre y correo, como en la sección "Mis avances" de la plataforma.
- **Título "Mis avances" y pestaña "Tus cursos":** con el indicador verde de la pestaña activa, el buscador gris con línea inferior y el mensaje "No hay elementos para mostrar" cuando no hay resultados.
- **Imagen de cada curso en círculo:** con aro blanco, sombra y el color de su sector (`colorTheme`), igual que en el catálogo de cursos. La tarjeta agrega el avance y la calificación, que son los datos que el alumno consulta en esta pantalla.
- **Tipografía y colores:** Roboto, azul petróleo para títulos y verde para acentos, definidos como tokens en [styles.css](src/styles.css).

Solo se usan las imágenes que entrega el endpoint; no se copiaron logotipos ni otros recursos de la plataforma.

## Pruebas

```bash
npm test -- --watch=false
```

Incluye pruebas de:

- `InscriptionsService`: mapeo de la respuesta, descarte de registros incompletos, caché, reintento y mensaje de error.
- Reglas de validación de los cursos: nombre obligatorio, sector existente, calificación mayor a 0 y datos completos (rangos, fecha y color).
- `App`: creación y cabecera.

## Áreas de mejora

- **Proxy propio para el API:** hoy los *rewrites* de Vercel evitan el bloqueo de CORS. Lo ideal sería que el backend habilite CORS para el dominio de la app o tener un proxy propio, sin depender del proveedor de hosting.
- **Reglas de negocio de avance y calificación:** confirmar con backend qué significan exactamente. Por ejemplo, hay cursos con 100 % de avance y calificación 0, o con 0 % de avance y calificación. Con esa información se podría validar la consistencia entre ambos campos.
- **Interceptor HTTP:** centralizar el manejo de errores y los reintentos para todas las peticiones, en lugar de hacerlo en cada servicio.
- **Más pruebas:** de componentes (tarjeta, filtros, estados) y de punta a punta (Playwright o Cypress) sobre el flujo completo.
- **Paginación o carga progresiva:** si la lista de cursos crece, para no pintar todas las tarjetas a la vez.
- **Estado de carga con *skeletons*:** mostrar la forma de las tarjetas mientras llegan los datos, en lugar de un spinner.
- **Resto de pestañas de la plataforma:** certificados, rutas, diplomados y especialidades, cuando existan endpoints para ellas.
- **Auditoría de accesibilidad:** contraste de colores de los sectores, navegación con teclado y pruebas con lector de pantalla.
