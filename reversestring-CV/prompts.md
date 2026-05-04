# Prompts

**Chatbot:** Claude  
**Modelo:** Claude Sonnet 4.6

---

1. Tengo una aplicación web con los siguientes archivos:

   - index.html:
   ```html
   <!DOCTYPE html>
   <html lang="en">
   <head>
       <meta charset="UTF-8">
       <meta name="viewport" content="width=device-width, initial-scale=1.0">
       <title>Reverse String</title>    
   </head>
   <body>
   <script src="script.js"></script>
   </body>
   </html>
   ```

   - script.js (vacío)

   Como desarrollador fullstack senior, tu rol es detallar los cambios a realizar para:

   1. Agregar los controles necesarios en la página web para que el usuario pueda
     - ingresar un texto
     - desencadenar un proceso de inversión de caracteres
     - visualizar el resultado del proceso por pantalla.

   2. Agregar la lógica en javascript que invierta el orden de una cadena de texto.

   3. Contemplar y enumerar los posibles puntos de falla de la aplicación.

---

2. Agregá validaciones antes de realizar la inversión de caracteres:

   * Si el input está vacío o solo contiene espacios, limpialo y mostrá un mensaje al usuario para que ingrese contenido.
   * Usar un maxlenght de 1000 caracteres para el input, si el usuario lo supera mostrá un mensaje de advertencia
   * Verifica que no haya caracteres que rompan el proceso de inversión, si es así mostrá un mensaje al usuario informando los caracteres inválidos utilizados.

---

3. El input debe ocupar todo el ancho disponible en la pantalla.
   El botón Invertir ubicalo debajo del input y en la misma línea agregá un botón limpiar que deje la pantalla en su estado inicial.

---

4. En la aplicación quiero agregar además:

   * Un checkbox (inicialmente desmarcado) con el texto "Invertir en tiempo real"
   * Si el checkbox está marcado, el botón Invertir se oculta y la cadena se invierte a medida que el usuario modifica el input.
   * Si se utiliza el botón Invertir, mostrarlo inicialmente deshabilitado y habilitalo cuando se hayan ingresado al menos 3 caracteres que no sean espacios.
   * No permitas ingresar espacios al inicio.
   * Tené en cuenta el estado inicial del nuevo checkbox en el botón limpiar.

---

5. Crea un archivo llamado prompts.md:
   - especifica el chatbot y el modelo utilizado (sólo el nombre, sin más detalles)
   - incluye el texto de todos los prompts utilizados en este chat (incluido este), debe contener el prompt completo sin las respuestas, enuméralos según fueron utilizados.
