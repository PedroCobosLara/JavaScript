# Explicación de `evento.target` en el Ejercicio 12

## ¿Qué es `.target`?

En la línea 132 del script.js del Ejercicio 12:
```javascript
let campo = evento.target;
```

`evento.target` es una propiedad del objeto de evento que **devuelve el elemento HTML exacto que disparó (originó) el evento**.

## Contexto en este ejercicio

Este código está en el listener del evento `input` (línea 131-136):

```javascript
formulario.addEventListener("input", function (evento) {
    let campo = evento.target;  // ← Aquí
    if (campo.getAttribute("aria-invalid") === "true") {
        mostrarError(campo, errorDelCampo(campo));
    }
});
```

### ¿Por qué es necesario?

1. **El evento `input` se dispara cuando el usuario escribe** en cualquier campo del formulario
2. **Necesitamos saber cuál campo fue modificado** para validarlo y mostrar/quitar el error correspondiente
3. **`evento.target` nos dice exactamente qué input fue escrito**

## Diferencia entre `evento.target` y `evento.currentTarget`

| Propiedad | Quien es | En este contexto |
|-----------|----------|------------------|
| **`evento.target`** | El elemento que originó el evento | El input específico que el usuario está escribiendo |
| **`evento.currentTarget`** | El elemento al que está attached el listener | Siempre es `formulario` (ya que el listener está en el form) |

En este caso, usamos `evento.target` porque:
- El listener está en el `<form>` (línea 131)
- Pero queremos saber cuál input específico está siendo editado
- `evento.target` nos da ese input concreto

## Flujo completo

1. Usuario escribe en el input "DNI"
2. Se dispara el evento `input`
3. El listener del formulario captura el evento
4. `evento.target` devuelve el input DNI
5. Verificamos si tiene `aria-invalid="true"`
6. Si sí, actualizamos el mensaje de error con `mostrarError()`

## Ejemplo práctico

Si el usuario escribe en el campo "nombre":
- `evento.target` → el input `<input name="nombre">`
- `evento.currentTarget` → el `<form>`

Si el usuario escribe en "clave":
- `evento.target` → el input `<input type="password" name="clave">`
- `evento.currentTarget` → el `<form>`

## ¿Por qué no usar `evento.currentTarget`?

Podríamos usar `evento.currentTarget`, pero siempre sería el formulario, así que no nos serviría para saber **cuál** campo específico fue modificado. Necesitamos `evento.target` para identificar el campo concreto.
