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
- Resumen (total, completados, avance promedio, calificación promedio), búsqueda por nombre (ignora acentos).
- Botón **Actualizar** para volver a consultar sin usar la caché.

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
            └── components/        # inscription-card, inscriptions-filters, inscriptions-summary
```

### Decisiones técnicas

- **Componentes standalone** con `ChangeDetectionStrategy.OnPush` y **signals** (`signal`, `computed`, `input`, `output`, `model`). La app funciona sin zone.js, que es el modo por defecto en Angular 21.
- **Páginas contenedoras y componentes de presentación:** las páginas consultan los servicios y manejan el estado. Los componentes solo reciben `input`s y emiten `output`s.
- **Caché con `shareReplay`:** al volver a la pantalla se reutiliza la respuesta. El botón **Actualizar** fuerza una nueva consulta.
- **Tipado estricto:** `strict` y `strictTemplates` activos, interfaces para toda la respuesta del endpoint.
- **Estilos:** Tailwind CSS v4.

## Pruebas

```bash
npm test -- --watch=false
```

Incluye pruebas de:

- `InscriptionsService`: mapeo de la respuesta, descarte de registros incompletos, caché, reintento y mensaje de error.
- Reglas de validación de los cursos: nombre obligatorio, sector existente, calificación mayor a 0 y datos completos (rangos, fecha y color).
- `App`: creación y cabecera.
