# Tueste Norte Club ☕

Prototipo del área privada para los socios del Club Tueste Norte. Desarrollado con Next.js, React, TypeScript y Tailwind CSS.

## Características

- Dashboard del socio con resumen de su suscripción.
- Selector interactivo para cambiar el número de bolsas y actualizar el precio.
- Catálogo de los cafés del mes.
- Fichas individuales de cada café.
- Página 404 para cafés que no existen.
- Diseño responsive para móviles, tabletas y ordenadores.
- Componentes reutilizables y navegación mediante Next.js.
- Base de datos SQLite para almacenar planes, clientes y pedidos.
- Formulario de registro de suscripciones con persistencia de datos.
- Validación de campos y control de correos electrónicos duplicados.
- Listado de pedidos con información de los clientes relacionados.
- API REST para consultar y filtrar pedidos.

## Tecnologías

- Next.js con App Router.
- React.
- TypeScript.
- Tailwind CSS.
- Node.js y npm.
- SQLite.
- Drizzle ORM.
- Drizzle Kit.
- better-sqlite3.

## Instalación y ejecución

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

Crear las tablas de la base de datos:

```bash
npx drizzle-kit push
```

Introducir los datos de ejemplo:

```bash
npx tsx src/db/seed.ts
```

Iniciar el servidor de desarrollo:

```bash
npm run dev
```

Abrir http://localhost:3000 en el navegador.

## Organización del proyecto

- `src/app/`: páginas y rutas de la aplicación.
- `src/app/components/`: componentes reutilizables.
- `src/app/data/`: datos simulados de los cafés.
- `src/app/cafes/`: catálogo y fichas individuales de los cafés.
- `src/app/metodos/`: ejercicio de rutas y páginas dinámicas.
- `src/app/entradas/`: ejercicio de conexión con WordPress.
- `src/app/suscripcion/`: formulario de registro de suscripciones.
- `src/app/pedidos/`: listado de pedidos almacenados en la base de datos.
- `src/app/api/pedidos/`: endpoint de la API REST de pedidos.
- `src/db/`: configuración, esquema y datos iniciales de Drizzle.
- `drizzle/`: archivos de migración y metadatos de Drizzle.
- `data/`: ubicación local de la base de datos SQLite.
- `src/app/globals.css`: estilos globales.

## Fuente de datos

El catálogo utiliza un módulo TypeScript con datos simulados (`src/app/data/cafes.ts`). Se ha elegido esta opción porque el encargo permite utilizar datos simulados y el objetivo es mostrar el funcionamiento del área privada sin depender de WordPress.

Los datos del socio y de su suscripción que aparecen en el dashboard también son simulados.

La ruta `/entradas` utiliza la API REST de WordPress para recuperar las publicaciones. Para probar esta funcionalidad es necesario tener WordPress funcionando localmente mediante XAMPP.

Por otro lado, los datos de planes, clientes y pedidos se almacenan en una base de datos SQLite mediante Drizzle ORM.

## Componentes de React

`EtiquetaTueste` es un Server Component porque únicamente recibe el nivel de tueste mediante props y muestra una etiqueta. No necesita interactividad.

`BotonFavorito` es un Client Component porque utiliza `useState` para alternar entre añadir y quitar un café de favoritos.

`SelectorBolsas` también es un Client Component porque necesita gestionar el estado del número de bolsas y actualizar el precio al interactuar con el usuario.

`FormularioSuscripcion` es un Client Component porque utiliza `useActionState` para gestionar el estado de una Server Action y mostrar el resultado del registro.

## Ejercicios de la semana 6

Los ejercicios de la semana 6 se encuentran dentro de las rutas de la aplicación:

- **Ejercicio 1:** componentes `EtiquetaTueste` y `BotonFavorito`, utilizados en la aplicación.
- **Ejercicio 2:** rutas `/metodos` y `/metodos/[slug]`, con navegación dinámica y gestión de rutas inexistentes.
- **Ejercicio 3:** ruta `/entradas`, con `loading.tsx` y `error.tsx` para controlar la carga y los errores de WordPress.

## Semana 7: Base de datos y API REST

En esta semana se ha incorporado una base de datos SQLite utilizando Drizzle ORM para gestionar la información de los planes, clientes y pedidos.

### Esquema de la base de datos

Se han creado tres tablas relacionadas:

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

Se ha creado la ruta `/suscripcion`, que permite registrar nuevos clientes mediante un formulario.

Sus funcionalidades son:

- Carga de los planes disponibles desde la base de datos.
- Registro de clientes mediante una Server Action.
- Validación de los campos obligatorios.
- Comprobación del formato del correo electrónico.
- Control de correos electrónicos duplicados.
- Almacenamiento de los nuevos clientes en SQLite.
- Revalidación de las rutas afectadas mediante `revalidatePath`.

### Listado de pedidos

Se ha creado la ruta `/pedidos`, que muestra los pedidos almacenados en la base de datos.

La consulta utiliza Drizzle ORM para obtener también la información del cliente relacionado con cada pedido.

Se muestran los siguientes datos:

- Identificador del pedido.
- Nombre del cliente.
- Correo electrónico.
- Mes del pedido.
- Estado del pedido.

Si no existen pedidos registrados, se muestra un mensaje informativo.

### API REST de pedidos

Se ha implementado un Route Handler de Next.js para consultar los pedidos mediante una petición GET.

**Endpoint:**

`GET /api/pedidos`

La API devuelve los pedidos en formato JSON e incluye la información del cliente asociado.

También permite filtrar los pedidos mediante el parámetro `estado`.

Ejemplos de uso:

- `/api/pedidos`: devuelve todos los pedidos.
- `/api/pedidos?estado=pendiente`: devuelve únicamente los pedidos pendientes.
- `/api/pedidos?estado=tostando`: devuelve únicamente los pedidos que están tostándose.
- `/api/pedidos?estado=enviado`: devuelve únicamente los pedidos enviados.
- `/api/pedidos?estado=entregado`: devuelve únicamente los pedidos entregados.

Si se introduce un estado no válido, la API devuelve una respuesta HTTP 400 con el mensaje:

```json
{
  "error": "Estado no válido"
}
```

Si ocurre un error interno al consultar los pedidos, devuelve una respuesta HTTP 500.

### Ejemplo de respuesta JSON

```json
[
  {
    "id": 1,
    "clienteId": 1,
    "mes": "Noviembre 2026",
    "estado": "pendiente",
    "cliente": {
      "id": 1,
      "nombre": "Marta García",
      "email": "marta@email.com",
      "planId": 2
    }
  }
]
```

### Pruebas de la API con curl

Para probar los endpoints se pueden utilizar los siguientes comandos desde la terminal, con el servidor de desarrollo en ejecución:

Consultar todos los pedidos:

```bash
curl http://localhost:3000/api/pedidos
```

Consultar pedidos pendientes:

```bash
curl "http://localhost:3000/api/pedidos?estado=pendiente"
```

Consultar pedidos enviados:

```bash
curl "http://localhost:3000/api/pedidos?estado=enviado"
```

Probar un estado incorrecto:

```bash
curl -i "http://localhost:3000/api/pedidos?estado=incorrecto"
```

## Rutas del Club Tueste Norte

- `/`: dashboard del socio.
- `/cafes`: catálogo de cafés.
- `/cafes/[slug]`: ficha individual de cada café.
- `/metodos`: listado de métodos.
- `/metodos/[slug]`: ficha individual de cada método.
- `/entradas`: publicaciones recuperadas desde WordPress.
- `/suscripcion`: formulario de registro de clientes.
- `/pedidos`: listado de pedidos.
- `/api/pedidos`: API REST para consultar los pedidos.

## Alcance del prototipo

El proyecto combina funcionalidades visuales con persistencia real de datos.

El catálogo de cafés y el selector de bolsas mantienen su funcionamiento de demostración con datos simulados.

Las funcionalidades de registro de clientes y consulta de pedidos utilizan una base de datos SQLite con Drizzle ORM.

No se incluye autenticación real de usuarios ni procesamiento de pagos.