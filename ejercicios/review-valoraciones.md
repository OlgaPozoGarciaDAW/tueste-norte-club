# Code Review: API de valoraciones

## 1. Problema con el usuario que envía la valoración

El código permite que el usuario envíe su propio usuarioId desde el navegador. Esto no es seguro porque podría modificarlo y hacerse pasar por otro socio.

Para solucionarlo, el servidor debería comprobar quién ha iniciado sesión y obtener su identificador de la sesión, en lugar de confiar en los datos recibidos.

## 2. Problema con las consultas SQL

El código utiliza datos que introduce el usuario directamente dentro de una consulta SQL. Esto puede permitir que una persona introduzca código malicioso y modifique la consulta.

Para evitarlo, utilizaría consultas parametrizadas o los métodos de Drizzle, sin concatenar directamente los datos recibidos.

## 3. Problema con el token de administrador

El código tiene el token de administrador escrito directamente en el archivo. Esto es peligroso porque si el código se publica en GitHub, otras personas podrían verlo y utilizarlo.

Para solucionarlo, guardaría el token como un secreto o variable de entorno, en lugar de escribirlo directamente en el código.

## 4. Problema al borrar valoraciones

El endpoint DELETE comprueba un token, pero no verifica correctamente que la persona que realiza la petición sea un administrador autorizado.

Además, debería validar el identificador recibido antes de borrar el registro.

Para solucionarlo, comprobaría la sesión del usuario, su rol de administrador y que el identificador sea válido antes de ejecutar el borrado.

## 5. Otras mejoras

- Comprobar que la puntuación sea un número válido entre 1 y 5.
- Limitar la longitud del comentario para evitar textos demasiado largos.
- Comprobar que el café existe antes de guardar una valoración.
- Controlar los errores del servidor y devolver mensajes adecuados.
- Evitar que se guarden valoraciones vacías o con datos incorrectos.