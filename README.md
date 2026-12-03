# Tueste Norte Club ☕

Aplicación web para gestionar el área privada de socios del Club Tueste Norte. Desarrollada con Next.js, React, TypeScript y Tailwind CSS.

## 🌐 Despliegues

- **Aplicación principal:** [https://tueste-norte-club.hola-workers-olga.workers.dev](https://tueste-norte-club.hola-workers-olga.workers.dev)
- **Práctica Hola Workers:** [https://hola-workers.hola-workers-olga.workers.dev](https://hola-workers.hola-workers-olga.workers.dev)

## Características

- Dashboard del socio.
- Catálogo de cafés de origen y fichas individuales.
- Información sobre métodos de preparación.
- Diseño responsive para móviles, tabletas y ordenadores.
- Componentes reutilizables de React.
- Registro e inicio de sesión mediante Better Auth.
- Autenticación con correo electrónico y contraseña.
- Perfil privado del usuario.
- Cierre de sesión.
- Protección de las rutas privadas del club.
- Visualización de los pedidos asociados al usuario.
- Separación de los datos de cada usuario.
- Formulario de suscripción con validación de datos.
- API REST para consultar y filtrar pedidos.
- Base de datos Cloudflare D1.
- Drizzle ORM para gestionar la base de datos.
- Despliegue mediante Cloudflare Workers y OpenNext.

## Tecnologías

- Next.js con App Router.
- React.
- TypeScript.
- Tailwind CSS.
- Node.js y npm.
- Better Auth.
- Drizzle ORM.
- Drizzle Kit.
- Cloudflare D1.
- Cloudflare Workers.
- Wrangler.
- OpenNext.

## Instalación y ejecución local

Clonar el repositorio:

```bash
git clone https://github.com/OlgaPozoGarciaDAW/tueste-norte-club.git
```

Acceder a la carpeta del proyecto:

```bash
cd tueste-norte-club
```

Instalar las dependencias:

```bash
npm install
```

Configurar las variables de entorno necesarias para Better Auth en `.env.local`:

```env
BETTER_AUTH_URL=http://localhost:3000
BETTER_AUTH_SECRET=TU_SECRETO
```

Iniciar el servidor de desarrollo:

```bash
npm run dev
```

Abrir [http://localhost:3000](http://localhost:3000) en el navegador.

## Base de datos

La aplicación utiliza Cloudflare D1 como base de datos y Drizzle ORM para realizar las consultas.

Las tablas principales son:

- **planes:** almacena los planes de suscripción, el precio y la cantidad de café.
- **clientes:** almacena los datos de los clientes y su relación con las cuentas de usuario.
- **pedidos:** almacena los pedidos asociados a cada cliente.
- **user:** almacena los usuarios registrados.
- **session:** almacena las sesiones de los usuarios.
- **account:** almacena las cuentas de autenticación.
- **verification:** almacena los datos de verificación.

Las relaciones entre las tablas permiten asociar los clientes con sus planes y pedidos, y vincular cada cliente con su cuenta de usuario.

Las migraciones se encuentran en la carpeta `drizzle/`.

Para generar nuevas migraciones:

```bash
npx drizzle-kit generate
```

Para aplicar las migraciones a la base de datos remota:

```bash
npx wrangler d1 migrations apply tueste-norte-club-db --remote
```

## Autenticación y seguridad

Se utiliza Better Auth para gestionar el registro, el inicio y el cierre de sesión.

La autenticación permite acceder al área privada del club mediante correo electrónico y contraseña.

Las rutas privadas requieren una sesión iniciada. Si un usuario intenta acceder sin estar autenticado, se le redirige a la página de inicio de sesión.

Cada usuario está relacionado con su propio cliente mediante el identificador de usuario (`userId`). Las consultas de pedidos utilizan esta relación para mostrar únicamente los datos correspondientes al usuario autenticado.

Los secretos de autenticación se configuran en Cloudflare mediante Wrangler:

```bash
npx wrangler secret put BETTER_AUTH_SECRET
npx wrangler secret put BETTER_AUTH_URL
```

No se deben subir secretos ni archivos `.env.local` al repositorio.

## Despliegue en Cloudflare

El proyecto utiliza OpenNext para preparar la aplicación Next.js para Cloudflare Workers.

Para compilar y desplegar la aplicación:

```bash
npm run deploy
```

La base de datos D1 está vinculada al Worker mediante la configuración de `wrangler.jsonc`.

La aplicación principal está publicada en:

[https://tueste-norte-club.hola-workers-olga.workers.dev](https://tueste-norte-club.hola-workers-olga.workers.dev)

## Rutas principales

- `/`: página principal.
- `/cafes`: catálogo de cafés.
- `/cafes/[slug]`: ficha individual de cada café.
- `/metodos`: listado de métodos de preparación.
- `/metodos/[slug]`: ficha individual de cada método.
- `/entradas`: publicaciones recuperadas desde WordPress.
- `/suscripcion`: formulario de suscripción.
- `/login`: inicio de sesión.
- `/registro`: creación de una cuenta.
- `/club/perfil`: perfil privado del usuario.
- `/pedidos`: listado de pedidos del usuario autenticado.
- `/api/auth/[...all]`: rutas de autenticación de Better Auth.
- `/api/pedidos`: API REST para consultar y filtrar pedidos.

## Organización del proyecto

- `src/app/`: páginas y rutas de la aplicación.
- `src/app/components/`: componentes reutilizables.
- `src/app/data/`: datos de los cafés.
- `src/app/cafes/`: catálogo y fichas individuales de los cafés.
- `src/app/metodos/`: rutas y páginas de métodos de preparación.
- `src/app/entradas/`: conexión con WordPress.
- `src/app/suscripcion/`: formulario de suscripción.
- `src/app/login/`: inicio de sesión.
- `src/app/registro/`: registro de usuarios.
- `src/app/club/`: área privada de los socios.
- `src/app/pedidos/`: listado de pedidos.
- `src/app/api/`: rutas de la API.
- `src/db/`: configuración, esquema y datos iniciales de Drizzle.
- `src/lib/`: configuración de Better Auth.
- `drizzle/`: archivos de migración y metadatos de Drizzle.
- `public/`: imágenes y recursos estáticos.
- `wrangler.jsonc`: configuración de Cloudflare Workers y D1.
- `open-next.config.ts`: configuración de OpenNext.

## Ejercicios de la semana 6

Los ejercicios de la semana 6 se encuentran dentro de las rutas de la aplicación:

- **Ejercicio 1:** componentes `EtiquetaTueste` y `BotonFavorito`, utilizados en la aplicación.
- **Ejercicio 2:** rutas `/metodos` y `/metodos/[slug]`, con navegación dinámica y gestión de rutas inexistentes.
- **Ejercicio 3:** ruta `/entradas`, con `loading.tsx` y `error.tsx` para controlar la carga y los errores de WordPress.

## Semana 7: Base de datos y API REST

En esta semana se incorporó una base de datos para gestionar la información de los planes, clientes y pedidos mediante Drizzle ORM.

### Esquema de la base de datos

Se crearon tres tablas principales:

- **planes:** almacena los planes de suscripción, el precio y la cantidad de café.
- **clientes:** almacena el nombre, el correo electrónico y el plan contratado por cada cliente.
- **pedidos:** almacena los pedidos de los clientes, el mes correspondiente y su estado.

Las relaciones entre las tablas se establecen mediante claves foráneas:

- Un cliente pertenece a un plan.
- Un plan puede tener varios clientes.
- Un cliente puede tener varios pedidos.
- Cada pedido pertenece a un cliente.

El correo electrónico de los clientes tiene una restricción de unicidad para evitar registros duplicados.

### Registro de suscripciones

Se creó la ruta `/suscripcion`, que permite gestionar las suscripciones mediante un formulario.

Sus funcionalidades son:

- Carga de los planes disponibles desde la base de datos.
- Registro de clientes mediante una Server Action.
- Validación de los campos obligatorios.
- Comprobación del formato del correo electrónico.
- Control de correos electrónicos duplicados.
- Revalidación de las rutas afectadas mediante `revalidatePath`.

### Listado de pedidos

Se creó la ruta `/pedidos`, que muestra los pedidos almacenados en la base de datos.

La consulta utiliza Drizzle ORM para obtener también la información del cliente relacionado con cada pedido.

Se muestran los datos de los pedidos correspondientes al usuario autenticado.

Si no existen pedidos registrados para el usuario, se muestra un mensaje informativo.

### API REST de pedidos

Se implementó un Route Handler de Next.js para consultar los pedidos mediante una petición GET.

**Endpoint:**

`GET /api/pedidos`

La API permite consultar los pedidos del usuario autenticado y filtrarlos mediante el parámetro `estado`.

Ejemplos de uso:

- `/api/pedidos`
- `/api/pedidos?estado=pendiente`
- `/api/pedidos?estado=tostando`
- `/api/pedidos?estado=enviado`
- `/api/pedidos?estado=entregado`

Si se introduce un estado no válido, la API devuelve una respuesta HTTP 400.

Si el usuario no ha iniciado sesión, devuelve una respuesta HTTP 401.

## Semana 8: Autenticación y despliegue

En esta semana se incorporó Better Auth para gestionar las cuentas de usuario y las sesiones.

Se implementaron las siguientes funcionalidades:

- Registro de nuevos usuarios.
- Inicio de sesión con correo electrónico y contraseña.
- Cierre de sesión.
- Página de perfil privado.
- Protección de las rutas del club.
- Visualización del usuario conectado en la barra de navegación.
- Asociación de las cuentas de usuario con los clientes existentes.
- Separación de los pedidos según el usuario autenticado.

También se adaptó la aplicación para utilizar Cloudflare D1 como base de datos y se configuró el despliegue mediante OpenNext y Cloudflare Workers.

### Pruebas realizadas

- Registro de una cuenta nueva.
- Inicio de sesión.
- Cierre de sesión.
- Acceso al perfil con sesión iniciada.
- Redirección al login al acceder al perfil sin sesión.
- Comprobación de que los usuarios no ven los pedidos de otras cuentas.
- Despliegue de la aplicación en Cloudflare Workers.

## Fuente de datos

El catálogo utiliza un módulo TypeScript con datos simulados (`src/app/data/cafes.ts`). Se ha elegido esta opción porque el objetivo es mostrar el funcionamiento del catálogo sin depender de WordPress.

La ruta `/entradas` utiliza la API REST de WordPress para recuperar las publicaciones. Para probar esta funcionalidad es necesario tener WordPress funcionando localmente mediante XAMPP.

Los datos de planes, clientes y pedidos se almacenan en Cloudflare D1 mediante Drizzle ORM.

## Componentes de React

`EtiquetaTueste` es un Server Component porque únicamente recibe el nivel de tueste mediante props y muestra una etiqueta. No necesita interactividad.

`BotonFavorito` es un Client Component porque utiliza `useState` para alternar entre añadir y quitar un café de favoritos.

`SelectorBolsas` también es un Client Component porque necesita gestionar el estado del número de bolsas y actualizar el precio al interactuar con el usuario.

`FormularioSuscripcion` es un Client Component porque utiliza `useActionState` para gestionar el estado de una Server Action y mostrar el resultado del registro.

## Autoría

Proyecto realizado como práctica del ciclo formativo de Desarrollo de Aplicaciones Web (DAW).