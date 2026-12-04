# Spec: Pausa temporal de suscripciones

## 1. Contexto

Actualmente, los socios de Tueste Norte tienen una suscripción para recibir café periódicamente. Algunos socios han comentado que hay meses en los que no necesitan recibir café, por ejemplo, porque se van de vacaciones o porque todavía tienen café en casa.

Hasta ahora, estas peticiones se gestionan manualmente, lo que puede provocar confusiones y trabajo adicional. Por eso, se quiere añadir una opción para que cada socio pueda pausar su propia suscripción desde su cuenta.

## 2. Objetivo

El objetivo es permitir que los socios puedan pausar temporalmente su suscripción y reactivarla cuando quieran, sin tener que cancelar su cuenta ni contratar otra suscripción.

La gestión de la pausa se hará desde el área privada del socio.

## 3. Requisitos

### Requisitos funcionales

- El socio debe haber iniciado sesión para poder gestionar su suscripción.
- El socio podrá pausar su suscripción durante un periodo mínimo de un mes y máximo de tres meses.
- La pausa comenzará en el siguiente ciclo de facturación o envío, siempre que el pedido todavía no se esté preparando.
- Si el pedido ya está en preparación, la pausa se aplicará al siguiente ciclo disponible.
- El socio podrá consultar desde su perfil si su suscripción está activa o pausada.
- Mientras esté pausada, no se generarán nuevos pedidos ni se realizarán nuevos cobros de la suscripción.
- El socio podrá reactivar su suscripción antes de que termine el periodo de pausa.
- Si el socio no la reactiva antes de la fecha indicada, la suscripción volverá a estar activa automáticamente.
- El socio solo podrá gestionar su propia suscripción.

### Requisitos de la interfaz

- En el área privada aparecerá una opción para pausar la suscripción.
- Antes de confirmar la pausa, se mostrará un mensaje indicando cuánto tiempo estará pausada.
- Una vez pausada, se mostrará un aviso con la fecha prevista de reactivación.
- Mientras esté pausada, aparecerá una opción para reactivarla.
- Cuando se reactive, se mostrará un mensaje confirmando que la suscripción vuelve a estar activa.

## 4. Criterios de aceptación

1. Un socio que haya iniciado sesión puede acceder a la gestión de su suscripción.
2. Un socio puede pausar su suscripción durante uno, dos o tres meses.
3. No se permite seleccionar un periodo inferior a un mes ni superior a tres meses.
4. Si el socio confirma la pausa, el sistema guarda el estado de la suscripción y la fecha de reactivación.
5. Mientras la suscripción está pausada, no se crean nuevos pedidos ni se realizan nuevos cobros.
6. Si el socio entra en su perfil durante la pausa, puede ver que su suscripción está pausada y cuándo volverá a activarse.
7. El socio puede reactivar su suscripción antes de la fecha prevista.
8. Cuando termina el periodo de pausa, la suscripción vuelve a estar activa automáticamente.
9. Un usuario que no haya iniciado sesión no puede pausar ni reactivar una suscripción.
10. Un socio no puede pausar ni reactivar la suscripción de otro usuario modificando una petición o una dirección de la API.
11. Si el socio intenta pausar una suscripción que ya está pausada, el sistema no debe crear una segunda pausa.
12. Si no existe una suscripción asociada al socio, no se debe permitir realizar la operación.

## 5. Fuera de alcance

- Cambiar de un plan de café a otro. Esta funcionalidad se podría desarrollar más adelante.
- Cancelar definitivamente una suscripción.
- Modificar los datos personales del socio.
- Cambiar la dirección de entrega.
- Devolver importes de pedidos que ya se hayan cobrado.
- Pausar pedidos que ya estén en preparación o hayan sido enviados.

