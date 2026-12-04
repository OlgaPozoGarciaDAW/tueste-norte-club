# Especificación: pausa temporal de suscripciones

## 1. Contexto

Los socios de Tueste Norte necesitan poder indicar desde su cuenta que su suscripción está temporalmente pausada y volver a activarla sin cancelarla.

Esta funcionalidad gestiona exclusivamente el estado de la suscripción. El proyecto no dispone actualmente de sistemas de cobro ni de generación automática de pedidos; por tanto, la pausa no implica ni garantiza que se bloqueen cobros o pedidos.

## 2. Objetivo

Permitir que cada usuario autenticado consulte y gestione únicamente el estado de su propia suscripción, con una pausa de duración limitada, reactivación manual y reactivación automática al llegar su fecha de finalización.

## 3. Requisitos

### 3.1. Requisitos funcionales

- El usuario debe haber iniciado sesión para consultar o gestionar su suscripción.
- El usuario podrá pausar una suscripción activa durante uno, dos o tres meses.
- Una suscripción solo podrá tener una pausa activa a la vez. Después de reactivarla, el usuario podrá volver a pausarla.
- La pausa comenzará inmediatamente después de que el servidor confirme correctamente la operación; ese instante será la fecha de inicio guardada.
- La duración se calculará en meses naturales: uno, dos o tres meses después de la fecha de inicio, según la opción elegida.
- Si el día equivalente no existe en el mes de destino, la fecha de finalización será el último día de ese mes.
- La fecha de finalización representa el instante a partir del cual la suscripción puede volver a estar activa.
- Las fechas de inicio y finalización se almacenarán en UTC.
- El usuario podrá reactivar manualmente la suscripción antes de la fecha de finalización prevista.
- Si no se reactiva manualmente, la suscripción volverá al estado activo mediante una tarea programada en la primera ejecución del cron en o después de la fecha de finalización.
- Desde su perfil, el usuario podrá consultar el estado de la suscripción y, mientras esté pausada, su fecha prevista de reactivación.
- Cada usuario solo podrá consultar y gestionar su propia suscripción.
- Si el usuario no tiene una suscripción asociada, no podrá realizar operaciones de pausa o reactivación.
- Los pedidos existentes no se modificarán.
- La pausa modifica el estado de la suscripción únicamente. No controla ni bloquea cobros ni la creación de pedidos.

### 3.2. Requisitos de interfaz

- En el perfil del usuario aparecerá una opción para pausar su suscripción activa.
- Se podrá elegir una duración de uno, dos o tres meses y, antes de confirmar, se mostrará la duración seleccionada.
- Cuando la suscripción esté pausada, el perfil mostrará un aviso con su estado y la fecha prevista de reactivación.
- Mientras esté pausada, la opción para pausar se sustituirá por una opción para reactivar.
- Al confirmar la reactivación manual, se mostrará un mensaje indicando que la suscripción vuelve a estar activa.
- Si el usuario no tiene una suscripción, se mostrará un mensaje informativo y no se ofrecerán operaciones de pausa o reactivación.

### 3.3. Requisitos de seguridad

- El servidor comprobará la sesión antes de cada operación de consulta, pausa o reactivación.
- El identificador del usuario se obtendrá de la sesión y no de datos enviados por el navegador.
- El servidor comprobará que la suscripción pertenece al usuario autenticado.
- La duración se validará en el servidor y solo se aceptarán los valores de uno, dos o tres meses.
- El servidor rechazará pausar una suscripción que ya esté pausada y reactivar una que ya esté activa.
- La interfaz no será la única responsable de validar permisos, duración o estado.

## 4. Criterios de aceptación

1. Un usuario autenticado con una suscripción puede consultar su estado desde su perfil.
2. El usuario puede pausar una suscripción activa durante uno, dos o tres meses.
3. El servidor rechaza duraciones inferiores a un mes, superiores a tres meses o que no sean una de las opciones permitidas.
4. La pausa comienza inmediatamente después de que el servidor confirme correctamente la operación.
5. Una pausa de uno, dos o tres meses finaliza en la fecha equivalente del mes natural correspondiente.
6. Si el día equivalente no existe en el mes de destino, se utiliza el último día de ese mes.
7. La fecha de finalización representa el instante a partir del cual la suscripción puede volver a estar activa.
8. Las fechas de inicio y finalización se almacenan en UTC.
9. Al confirmar la pausa, se guarda el estado pausado y las fechas de inicio y finalización.
10. Una suscripción solo puede tener una pausa activa a la vez; después de reactivarla, puede pausarse de nuevo.
11. Mientras la suscripción está pausada, el perfil muestra su estado y la fecha prevista de reactivación.
12. El usuario puede reactivar manualmente una suscripción pausada antes de la fecha de finalización.
13. Si no se reactiva manualmente, la suscripción vuelve al estado activo en la primera ejecución diaria del cron que ocurra en o después de la fecha de finalización; la reactivación puede demorarse hasta la siguiente ejecución programada.
14. Un usuario sin sesión no puede consultar ni pausar o reactivar una suscripción.
15. Un usuario no puede consultar ni modificar la suscripción de otra persona manipulando una petición.
16. No se puede pausar una suscripción que ya esté pausada.
17. No se puede reactivar una suscripción que ya esté activa.
18. Si el usuario no tiene una suscripción, no puede realizar operaciones de pausa o reactivación.
19. Las operaciones de pausa y reactivación no modifican pedidos existentes.
20. La interfaz y los mensajes no afirman que la pausa bloquee cobros o la generación de pedidos.

## 5. Fuera de alcance

- Integración con pasarelas de pago.
- Gestión, ejecución o bloqueo de cobros.
- Generación automática de pedidos o bloqueo de dicha generación.
- Modificación de pedidos existentes.
- Cambios de plan.
- Cancelación definitiva de la suscripción.
- Modificación de datos personales o de la dirección de entrega.
- Devoluciones de importes ya cobrados.

## 6. Nota técnica para la reactivación automática

La configuración actual de Wrangler declara como entrada principal `.open-next/worker.js` y no tiene tareas programadas configuradas. Para implementar la reactivación automática:

1. Añadir un Cron Trigger diario en `wrangler.jsonc` mediante `triggers.crons` (por ejemplo, `0 0 * * *`, a medianoche UTC).
2. Al confirmar la pausa correctamente, usar el instante actual del servidor como fecha de inicio UTC. Calcular la fecha de finalización sumando uno, dos o tres meses naturales a esa fecha; si el día equivalente no existe en el mes de destino, utilizar su último día. Guardar ambas fechas en UTC.
3. La fecha de finalización es el primer instante en que la suscripción puede volver a estar activa. Asegurar que el entrypoint desplegado del Worker exporta un manejador `scheduled()` que consulte la base D1 vinculada y reactive de forma idempotente las suscripciones pausadas cuya fecha de finalización UTC sea menor o igual a la hora UTC de ejecución.
4. Mantener el manejo HTTP de OpenNext. Si el worker generado por OpenNext no expone directamente `scheduled()`, añadir un entrypoint propio que delegue las peticiones HTTP al worker generado y que implemente el evento programado. No se debe editar directamente `.open-next/worker.js`, porque es un archivo generado.
5. Probar localmente el cálculo de meses naturales, incluidos los cambios de año y los meses sin día equivalente, y la ejecución programada. Al ser diario, el cron reactiva la suscripción en la primera ejecución programada en o después de la fecha de finalización; por ello, la reactivación puede demorarse hasta la siguiente ejecución y no necesariamente ocurrir en el instante exacto de dicha fecha.

El Cron Trigger y la tarea solo actualizan el estado de la suscripción; no generan pedidos ni procesan cobros.
