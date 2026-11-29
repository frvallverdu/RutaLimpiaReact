# Manual de usuario de Ruta Limpia

Ruta Limpia permite revisar productos relacionados con el reciclaje, solicitar una cotización de retiro y enviar consultas al equipo de atención.

## Acceso a la aplicación

Abre [http://localhost:5173/](http://localhost:5173/) en Brave, Chrome o Edge. En el menú superior encontrarás Inicio, Productos, Cotizar retiro, Contacto, Iniciar sesión y Mensajes.

![Página de inicio de Ruta Limpia](capturas/01-inicio.png)

## Revisar productos

En **Productos** puedes recorrer el catálogo. Cada tarjeta incluye una imagen, nombre, categoría y botón **Ver detalle**. En la ficha del artículo encontrarás su descripción y el botón **Volver al catálogo**.

El catálogo disponible incluye Bolsas Bio, Compostera, Contenedor 120L y Set Papeleras. Los productos se muestran como catálogo informativo; la aplicación no procesa compras.

![Catálogo de productos](capturas/02-catalogo-1.png)

![Detalle de un producto](capturas/03-detalle-producto.png)

## Solicitar una cotización de retiro

1. Selecciona **Cotizar retiro** en el menú o en la página de inicio.
2. Escribe la dirección donde se encuentran los materiales.
3. Selecciona el tipo de material: botellas plásticas, latas y vidrios, o cartones y papeles.
4. Ingresa el peso como un número mayor que cero.
5. Escribe un correo electrónico válido.
6. Presiona **Cotizar retiro** y espera la respuesta.

Todos los campos son obligatorios. Si falta información o el correo o peso no son válidos, la aplicación muestra un aviso para corregirlos. Cuando la solicitud se guarda correctamente, aparece un mensaje de confirmación y se limpian los campos.

![Formulario de cotización de retiro](capturas/04-formulario-retiro.png)

![Formulario de retiro completado](capturas/05-retiro-completo.png)

![Confirmación de solicitud de retiro](capturas/06-retiro-confirmacion.png)

## Enviar una consulta

1. Abre **Contacto** desde el menú.
2. Completa tu nombre, correo electrónico y mensaje.
3. Presiona **Enviar mensaje**.

La aplicación solicita los tres datos y valida el formato del correo. Cuando el mensaje se envía correctamente, muestra una confirmación y limpia el formulario.

![Formulario de contacto](capturas/07-contacto.png)

![Confirmación de envío del mensaje](capturas/08-contacto-confirmacion.png)

## Revisar mensajes recibidos

La sección **Mensajes** muestra los mensajes guardados con el nombre, correo y contenido. Para cargar la información debe estar activo el servicio de mensajería.

![Listado de mensajes recibidos](capturas/09-mensajes.png)

## Iniciar sesión

En **Iniciar sesión**, ingresa un correo válido y una contraseña de al menos ocho caracteres. La pantalla actual valida los datos ingresados y muestra un aviso; no realiza autenticación contra una cuenta del backend.

![Pantalla de inicio de sesión](capturas/10-inicio-sesion.png)

## Si algo no funciona

- Si no abre la página, comprueba que la interfaz esté ejecutándose en `localhost:5173`.
- Si falla una solicitud de retiro, comprueba que MySQL esté activo y que el servicio de retiros esté disponible en el puerto `8083`.
- Si falla el envío de un mensaje o no carga **Mensajes**, comprueba MySQL y el servicio de mensajería en el puerto `8082`.
- Si un formulario indica un error, completa todos los campos y revisa el formato del correo y el valor del peso.

La aplicación usa las bases de datos MySQL `retiro` y `mensajeria`.
