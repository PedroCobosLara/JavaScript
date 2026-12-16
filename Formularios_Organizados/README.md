# Ejercicios de Formularios JavaScript - Extraídos de la Chuleta JavaScript

Esta colección contiene todos los ejercicios de formularios extraídos del archivo `chuleta_javascript_v5(2).html`. Cada ejercicio está organizado en su propia carpeta con su HTML, CSS y JavaScript correspondientes.

## Lista de Ejercicios

### 1. Copia un texto en otro campo
- **Descripción**: Copia el contenido de un campo de texto a otro campo de solo lectura al hacer clic en un botón.
- **Archivos**: `index.html`, `script.js`, `estilos.css`

### 2. Copia mientras escribes
- **Descripción**: Copia el texto del primer campo al segundo en tiempo real mientras el usuario escribe, usando el evento `input`.
- **Archivos**: `index.html`, `script.js`, `estilos.css`

### 3. Aficiones marcadas en un textarea
- **Descripción**: Al marcar/desmarcar checkboxes con el mismo name, recoge los valores seleccionados y los muestra en un textarea, separados por nuevas líneas.
- **Archivos**: `index.html`, `script.js`, `estilos.css`

### 4. Conversor de dólares y euros
- **Descripción**: Convierte entre dólares y euros usando una tasa fija (0.83). Versión con dos parejas de campos y botones, y versión con una lista desplegable para elegir la conversión.
- **Archivos**: `index.html`, `script.js`, `estilos.css`

### 5. El botón Borrar se activa solo
- **Descripción**: Un botón de borrar se activa (quita el `disabled`) solo cuando ambos campos de texto tienen contenido. Al confirmar, borra los campos y desactiva el botón.
- **Archivos**: `index.html`, `script.js`, `estilos.css`

### 6. ¿Es un anagrama?
- **Descripción**: Comprueba si dos palabras son anagramas ordenando sus letras y comparando. Muestra un alert indicando el resultado. Los dos vacíos no cuentan como anagramas.
- **Archivos**: `index.html`, `script.js`

### 7. Países que entran y salen de la lista
- **Descripción**: Al marcar un checkbox, crea una opción en un select. Al desmarcarla, la elimina del select. Usa `createElement`, `appendChild` y `removeChild`.
- **Archivos**: `index.html`, `script.js`

### 8. Publicar textos en la página
- **Descripción**: Al pulsar un botón, crea un nuevo `div` con el texto del textarea (máximo 50 caracteres). Mientras se escribe, el textarea se limita a 100 caracteres.
- **Archivos**: `index.html`, `script.js`, `estilos.css`

### 9. El div cambia de color
- **Descripción**: Radios y una lista desplegable cambian el color de fondo de un `div`. Los valores son colores CSS (`red`, `green`, `blue`).
- **Archivos**: `index.html`, `script.js`

### 10. La letra del DNI al perder el foco
- **Descripción**: Valida un número de DNI al perder el foco (`blur`). Verifica que tenga 9 caracteres, que los 8 primeros sean números y que la letra coincida con la posición `número % 23` de la cadena oficial.
- **Archivos**: `index.html`, `script.js`

### 11. Marca y modelo en dos listas
- **Descripción**: Al cambiar la selección de una lista de marcas, la segunda lista de modelos se actualiza dinámicamente. Un botón comprueba que ambos campos tengan selección.
- **Archivos**: `index.html`, `script.js`

### 12. Formulario completo sin expresiones regulares
- **Descripción**: Valida un formulario completo en el evento `submit` sin usar regex. Valida: DNI (9 caracteres), nombre (1-2 palabras), apellidos (1-2 palabras), fecha (formato dd/mm/yyyy), web (debe empezar por https://), contraseña (8-12 caracteres). Si todo es correcto, el formulario navega a `ok.html`.
- **Archivos**: `index.html`, `script.js`, `correcto.html`

## Estructura

Cada ejercicio sigue un patrón consistente:
- `index.html`: Estructura del formulario
- `script.js`: Lógica JavaScript
- `estilos.css`: Estilos (para los ejercicios que los tienen)
- Algunos ejercicios tienen archivos adicionales (ej. `correcto.html` para el ejercicio 12)

## Características comunes

Todos los ejercicios:
- Utilizan `document.forms[0]` o `document.getElementById()` para acceder a los formularios
- Usan eventos como `click`, `input`, `blur`, `change`, `submit`
- Demostran manipulación del DOM con inputs, selects, textareas, checkboxes, radios
- No usan expresiones regulares (según el requisito)
- Están basados estrictamente en el contenido de la chuleta JavaScript
