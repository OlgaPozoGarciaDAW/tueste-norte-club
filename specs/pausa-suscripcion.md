# Spec: Pausa temporal de suscripciones

## 1. Contexto

Actualmente, los socios de Tueste Norte tienen una suscripción para recibir café periódicamente. Algunos socios necesitan dejar de recibir café durante un tiempo porque se van de vacaciones o porque todavía tienen café en casa.

Hasta ahora estas situaciones se gestionan manualmente. Queremos que cada socio pueda gestionar la pausa desde su propia cuenta, sin tener que cancelar definitivamente la suscripción.

## 2. Objetivo

Permitir que los socios puedan pausar temporalmente su suscripción y reactivarla cuando quieran desde su área privada.

La funcionalidad debe ser sencilla y evitar que un socio pueda modificar la suscripción de otra persona.

## 3. Requisitos

### 3.1. Requisitos funcionales

- El socio debe haber iniciado sesión para gestionar su suscripción.
- Solo se podrá pausar una suscripción que esté activa.
- La pausa podrá tener una duración de uno, dos o tres meses.
- El socio podrá elegir la duración de la pausa.
- La pausa se aplicará desde el siguiente ciclo de facturación o envío que todavía no esté en preparación.
- Los pedidos que ya estén en preparación o enviados no se modificarán.
- Mientras la suscripción esté pausada, no se generarán nuevos pedidos ni se realizarán nuevos cobros de esa suscripción.
- El socio podrá consultar el estado de su suscripción y la fecha prevista de reactivación.
- El socio podrá reactivar manualmente la suscripción antes de que termine el periodo de pausa.
- Si llega la fecha de finalización de la pausa y el socio no la ha reactivado manualmente, la suscripción volverá a estar activa.
- Cada socio solo podrá gestionar su propia suscripción.
- No se permitirá crear varias pausas para una misma suscripción.

### 3.2. Requisitos de interfaz

- En el área privada del socio aparecerá un botón para pausar la suscripción.
- Antes de confirmar la pausa, se mostrará la duración seleccionada.
- Cuando la suscripción esté pausada, se mostrará un aviso indicando su estado y la fecha prevista de reactivación.
- Mientras esté pausada, el botón de pausa será sustituido por una opción para reactivar la suscripción.
- Al reactivar, se mostrará un mensaje de confirmación.

### 3.3. Requisitos de seguridad

- El servidor comprobará la sesión del usuario antes de realizar cualquier operación.
- El identificador del socio se obtendrá de la sesión y no de los datos enviados por el navegador.
- Se comprobará que la suscripción pertenece al usuario que realiza la petición.
- Se validará la duración de la pausa en el servidor.
- No se confiará únicamente en las comprobaciones realizadas en la interfaz.

## 4. Criterios de aceptación

1. Un socio que haya iniciado sesión puede consultar su suscripción.
2. Un socio puede pausar una suscripción activa durante uno, dos o tres meses.
3. No se puede seleccionar una duración inferior a un mes ni superior a tres meses.
4. Al confirmar la pausa, se guarda el nuevo estado y la fecha prevista de reactivación.
5. Una suscripción pausada no genera nuevos pedidos ni cobros.
6. Los pedidos que ya estén en preparación o hayan sido enviados no se modifican.
7. El socio puede ver en su perfil que su suscripción está pausada y cuándo se reactivará.
8. El socio puede reactivar su suscripción antes de la fecha prevista.
9. Al llegar la fecha de finalización, la suscripción vuelve a estar activa.
10. Un usuario sin sesión no puede pausar ni reactivar una suscripción.
11. Un socio no puede modificar la suscripción de otro socio manipulando las peticiones.
12. No se puede pausar una suscripción que ya esté pausada.
13. No se puede reactivar una suscripción que ya esté activa.
14. Si el socio no tiene una suscripción, no puede realizar estas operaciones.

## 5. Fuera de alcance

- Cambiar de un plan de café a otro.
- Cancelar definitivamente una suscripción.
- Solicitar devoluciones de pedidos ya cobrados.
- Modificar los datos personales del socio.
- Cambiar la dirección de entrega.
- Modificar pedidos que ya estén en preparación o hayan sido enviados.

