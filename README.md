# Manual de usuario de Tienditaa Ruta Limpia

**Versión:** 1.0  
**Aplicación:** Ruta Limpia  
**Dirección de acceso:** http://localhost:5173/

## 1. Propósito

Este manual explica cómo recorrer la tienda Ruta Limpia, revisar los productos disponibles, solicitar una cotización de retiro y enviar un mensaje de contacto. Las capturas de pantalla se insertan en los espacios indicados en este documento. Guarda cada imagen en una carpeta llamada `capturas`, junto al archivo Markdown, y conserva los nombres propuestos.

## 2. Requisitos para usar la aplicación

Para navegar por las páginas públicas basta con abrir la dirección de acceso en un navegador actualizado. Para enviar formularios y guardar la información también deben estar activos los servicios backend correspondientes y MySQL.

| Componente | Dirección o puerto | Uso |
|---|---|---|
| Interfaz Tienditaa | `http://localhost:5173/` | Páginas de la tienda |
| Servicio de retiros | `http://localhost:8083` | Guarda solicitudes de retiro |
| Servicio de mensajería | `http://localhost:8082` | Guarda y lista mensajes de contacto |
| MySQL | `localhost:3306` | Persistencia de solicitudes y mensajes |

Si al enviar un formulario aparece un error, comprueba que Laragon/MySQL y el backend indicado estén ejecutándose. La tienda utiliza dos bases de datos: `retiro` y `mensajeria`.

## 3. Iniciar y recorrer la aplicación

1. Abre Brave, Chrome o Edge.
2. Escribe `http://localhost:5173/` en la barra de direcciones y presiona Enter.
3. Usa el menú superior para ir a **Inicio**, **Productos**, **Cotizar retiro**, **Contacto**, **Iniciar sesión** o **Mensajes**.
4. En una ventana estrecha, el menú se muestra como un botón. Presiónalo para desplegar las opciones.

### Pantallazo 1. Página de inicio y menú

**Qué debe mostrar:** la barra superior con el nombre Ruta Limpia, el mensaje principal y los botones **Explorar productos** y **Cotizar retiro**. En escritorio, intenta que también se vea el menú completo.

**Dónde ponerlo:** guarda la imagen como `capturas/01-inicio.png` e insértala aquí, reemplazando este bloque:

> **[PONER AQUÍ EL PANTALLAZO 1: inicio de Ruta Limpia y opciones de navegación]**
>
> ![Pantallazo 1. Página de inicio](capturas/01-inicio.png)

**Cómo tomarla:** abre `http://localhost:5173/`, deja visible la parte superior y captura la ventana del navegador. Si el menú está contraído, haz otra captura con el menú desplegado o amplía la ventana para mostrar sus opciones.

## 4. Revisar el catálogo de productos

1. Desde Inicio, presiona **Explorar productos** o elige **Productos** en el menú.
2. Revisa las tarjetas del catálogo. Cada tarjeta muestra una imagen, nombre, categoría y botón **Ver detalle**.
3. Presiona **Ver detalle** en el producto que quieras consultar.
4. En la ficha, lee la descripción y usa **Volver al catálogo** para regresar.

El catálogo actual muestra cuatro artículos: Bolsas Bio, Compostera, Contenedor 120L y Set Papeleras. En esta versión la información del catálogo está definida en la aplicación; las tarjetas permiten revisar detalles, pero no procesar compras.

### Pantallazo 2. Catálogo de productos

**Qué debe mostrar:** el título **Catálogo de productos** y las tarjetas con sus nombres, categorías e imágenes. Si no caben todas en una sola captura, toma dos capturas: parte superior y parte inferior.

**Dónde ponerlo:** guarda las imágenes como `capturas/02-catalogo-1.png` y, si hace falta, `capturas/02-catalogo-2.png`.

> **[PONER AQUÍ EL PANTALLAZO 2: catálogo con las tarjetas de productos]**
>
> ![Pantallazo 2. Catálogo de productos](capturas/02-catalogo-1.png)

### Pantallazo 3. Detalle de un producto

**Qué debe mostrar:** la imagen, nombre, categoría, descripción y botón **Volver al catálogo** de un producto.

**Dónde ponerlo:** guarda la imagen como `capturas/03-detalle-producto.png`.

> **[PONER AQUÍ EL PANTALLAZO 3: ficha de producto]**
>
> ![Pantallazo 3. Detalle del producto](capturas/03-detalle-producto.png)

## 5. Solicitar una cotización de retiro

1. Elige **Cotizar retiro** en el menú o el botón de la página de inicio.
2. En **Dirección de retiro**, escribe la dirección donde se encuentran los materiales.
3. En **Tipo de material**, selecciona una opción: botellas plásticas, latas y vidrios o cartones y papeles.
4. En **Peso**, ingresa una cantidad numérica mayor que cero.
5. En **Correo electrónico**, escribe una dirección válida para recibir respuesta.
6. Presiona **Cotizar retiro** una sola vez y espera el resultado.

La aplicación valida que la dirección y el tipo de material estén informados, que el peso sea positivo y que el correo tenga un formato válido. Si falta un dato, aparecerá un aviso para corregirlo. Si el envío es aceptado, se muestra el mensaje **Solicitud de retiro ingresada correctamente** y el formulario se limpia. Si no se puede conectar al servicio, aparecerá **No se pudo enviar la solicitud. Intente nuevamente.**

### Pantallazo 4. Formulario de cotización vacío

**Qué debe mostrar:** los campos Dirección de retiro, Tipo de material, Peso y Correo electrónico, junto al botón **Cotizar retiro**.

**Dónde ponerlo:** guarda la imagen como `capturas/04-formulario-retiro.png`.

> **[PONER AQUÍ EL PANTALLAZO 4: formulario de retiro vacío]**
>
> ![Pantallazo 4. Formulario de retiro](capturas/04-formulario-retiro.png)

### Pantallazo 5. Formulario completo y confirmación

**Qué debe mostrar:** preferentemente una captura con datos de ejemplo ya escritos antes del envío, y otra del mensaje de confirmación después de un envío de prueba exitoso. Usa datos ficticios, no información personal. El mensaje solo aparecerá cuando el backend de retiros y MySQL estén disponibles.

**Dónde ponerlas:** guarda la captura del formulario completo como `capturas/05-retiro-completo.png` y la confirmación como `capturas/06-retiro-confirmacion.png`.

> **[PONER AQUÍ EL PANTALLAZO 5: formulario completo con datos de ejemplo]**
>
> ![Pantallazo 5. Formulario completo](capturas/05-retiro-completo.png)
>
> **[PONER AQUÍ EL PANTALLAZO 6: mensaje de envío exitoso]**
>
> ![Pantallazo 6. Confirmación de retiro](capturas/06-retiro-confirmacion.png)

## 6. Enviar un mensaje de contacto

1. Elige **Contacto** en el menú.
2. Escribe tu nombre en **Nombre completo**.
3. Escribe tu dirección de correo en **Correo electrónico**.
4. Describe tu consulta en **Mensaje**.
5. Presiona **Enviar mensaje**.

La aplicación revisa que los tres campos tengan contenido y que el correo sea válido. Si el servicio acepta el mensaje, aparece **Formulario enviado correctamente** y los campos se limpian. Si ocurre un problema de conexión, revisa que el backend de mensajería esté ejecutándose y vuelve a intentarlo.

### Pantallazo 7. Formulario de contacto completo

**Qué debe mostrar:** los campos de contacto y el botón **Enviar mensaje**. Para la captura de ejemplo, usa datos ficticios.

**Dónde ponerlo:** guarda la imagen como `capturas/07-contacto.png`.

> **[PONER AQUÍ EL PANTALLAZO 7: formulario de contacto]**
>
> ![Pantallazo 7. Formulario de contacto](capturas/07-contacto.png)

### Pantallazo 8. Mensaje de contacto enviado

**Qué debe mostrar:** el aviso de envío exitoso, generado después de enviar una consulta de prueba con el backend disponible.

**Dónde ponerlo:** guarda la imagen como `capturas/08-contacto-confirmacion.png`.

> **[PONER AQUÍ EL PANTALLAZO 8: confirmación de contacto]**
>
> ![Pantallazo 8. Confirmación de contacto](capturas/08-contacto-confirmacion.png)

## 7. Revisar mensajes recibidos

1. Elige **Mensajes** en el menú superior.
2. La página consulta el servicio de mensajería y muestra los mensajes que este devuelve, con nombre, correo y contenido.
3. Si aparece un aviso de que no se pudieron cargar los contactos, comprueba que el servicio de mensajería esté activo en el puerto `8082`.

Esta página presenta mensajes de contacto; no es un listado de solicitudes de retiro.

### Pantallazo 9. Listado de mensajes

**Qué debe mostrar:** la página **Mensajes recibidos** con uno o más registros de prueba. Toma la captura cuando el backend tenga datos disponibles.

**Dónde ponerlo:** guarda la imagen como `capturas/09-mensajes.png`.

> **[PONER AQUÍ EL PANTALLAZO 9: listado de mensajes recibidos]**
>
> ![Pantallazo 9. Mensajes recibidos](capturas/09-mensajes.png)

## 8. Inicio de sesión

1. Elige **Iniciar sesión** en el menú.
2. Completa el correo y la contraseña.
3. Presiona **Iniciar sesión** y sigue el aviso de validación que aparece.

La pantalla actual verifica que el correo tenga formato válido y que se ingrese una contraseña de al menos ocho caracteres. En esta versión, el formulario muestra un aviso de validación en la interfaz; no confirma autenticación mediante una cuenta del backend.

### Pantallazo 10. Pantalla de inicio de sesión

**Qué debe mostrar:** los campos Correo electrónico y Contraseña y el botón **Iniciar sesión**. No incluyas contraseñas reales en la captura.

**Dónde ponerlo:** guarda la imagen como `capturas/10-inicio-sesion.png`.

> **[PONER AQUÍ EL PANTALLAZO 10: pantalla de inicio de sesión]**
>
> ![Pantallazo 10. Inicio de sesión](capturas/10-inicio-sesion.png)

## 9. Problemas frecuentes

| Problema | Qué revisar |
|---|---|
| No abre `localhost:5173` | Comprueba que Vite esté ejecutándose en la carpeta de `tienditaa`. |
| No se envía una solicitud de retiro | Comprueba MySQL y el backend de retiros en el puerto `8083`. Revisa que el correo y peso sean válidos. |
| No se envía el mensaje de contacto | Comprueba MySQL y el backend de mensajería en el puerto `8082`. |
| La página Mensajes muestra error | Verifica que el backend de mensajería responda y que haya registros de contacto. |
| El formulario solicita corregir datos | Completa todos los campos obligatorios y corrige el correo o peso indicado. |

## 10. Dónde guardar las capturas

En la raíz del repositorio, deja este archivo Markdown junto a una carpeta llamada `capturas`. Guarda dentro de `capturas` las imágenes usando los nombres indicados en cada sección. La estructura final debe quedar así:

```text
tienditaa/
├── README.md
└── capturas/
    ├── 01-inicio.png
    ├── 02-catalogo-1.png
    ├── 03-detalle-producto.png
    ├── 04-formulario-retiro.png
    ├── 05-retiro-completo.png
    ├── 06-retiro-confirmacion.png
    ├── 07-contacto.png
    ├── 08-contacto-confirmacion.png
    ├── 09-mensajes.png
    └── 10-inicio-sesion.png
```

En cada espacio de este manual, reemplaza la línea `[PONER AQUÍ EL PANTALLAZO ...]` por la imagen correspondiente o conserva el enlace Markdown que ya está debajo. Para que las imágenes se vean en GitHub, sube también la carpeta `capturas` junto al archivo `.md`.




