# Trabajo práctico 02: Módulos, Asincronía y NPM

## Descripción
Aplicación de consola desarrollada en Node.js que procesa un catálogo de juegos de mesa almacenado en un archivo JSON, transforma sus registros mediante lógica modular y genera de forma automática un informe de texto formateado.

## Instalación
1. Clonar el repositorio en la computadora.
2. Abrir una terminal en la carpeta raíz del proyecto.
3. Ejecutar el siguiente comando para instalar las dependencias necesarias:
   ```bash
   npm install

## Ejecución
Para validar la sintaxis de todos los archivos del proyecto, ejecutar:
Bash
npm run check

Para poner en marcha la aplicación y generar el catálogo, ejecutar:
Bash
npm start

## Estructura del proyecto
```text
tp-02-modulos-asincronia-npm/
├── datos/
│   └── juegos.json
├── src/
│   ├── archivos.js
│   ├── juegos.js
│   └── index.js
├── salida/
├── .gitignore
├── package.json
├── package-lock.json
└── README.md

## Flujo asíncrono
El programa utiliza la API basada en promesas de Node.js (node:fs/promises). La función principal main es declarada como async, lo que permite utilizar await para pausar la ejecución de forma no bloqueante mientras se lee el archivo JSON del disco y posteriormente se escribe el informe de salida. En caso de ocurrir algún fallo previsible (como la ausencia del archivo de datos), este es capturado de manera segura mediante un bloque try/catch

## Dependencias
El proyecto utiliza la librería externa picocolors para estilizar y dar formato visual con colores a los mensajes informativos y de error mostrados en la consola.

1. ¿Qué responsabilidad tiene cada módulo?

archivos.js: Se encarga de la interacción con el sistema de archivos (lectura del JSON y escritura de textos de salida).

juegos.js: Contiene la lógica de dominio, recibe los datos crudos y los transforma en el formato de texto correspondiente para el informe.

index.js: Funciona como el coordinador general del programa, uniendo los módulos anteriores, manejando las rutas absolutas y controlando el flujo de ejecución y los errores.

2. ¿Qué diferencia existe entre exportar una función y ejecutarla?
Exportar una función (module.exports = { miFuncion }) comparte la referencia de la función para que otro módulo pueda invocarla cuando lo requiera. En cambio, ejecutarla al exportar (module.exports = miFuncion()) corre el código inmediatamente en el momento de la importación y solo transmite el valor resultante de esa ejecución.

3. ¿Qué representa la promesa devuelta por fs.readFile?
Representa la expectativa de un resultado futuro. Indica que la operación de lectura en el disco se inició y que eventualmente se completará con éxito cumplida devolviendo el contenido, o bien fallará rechazada generando un error.

4. ¿Por qué await se utiliza dentro de una función async?
Porque la palabra reservada await pausa la ejecución de la función asíncrona hasta que la promesa se resuelva, y JavaScript exige por diseño que esta pausa controlada ocurra únicamente dentro de un ámbito marcado como async.

5. ¿Qué errores pueden llegar al catch de main?
Errores previsibles durante la ejecución, tales como que el archivo juegos.json no exista en la ruta especificada, problemas de permisos en el disco o fallas de sintaxis en el archivo JSON al intentar ser interpretado por JSON.parse.

6. ¿Por qué se publican package.json y package-lock.json, pero no node_modules?
Porque package.json y package-lock.json son archivos declarativos y muy livianos que especifican exactamente qué dependencias necesita el proyecto. La carpeta node_modules, en cambio, contiene miles de archivos pesados que no deben subirse ya que pueden reconstruirse de forma automática en cualquier entorno ejecutando npm install.

7. ¿Para qué se utiliza picocolors y por qué figura en dependencies?
Se utiliza para formatear y colorear los mensajes devueltos en la terminal. Figura en dependencies porque la aplicación requiere obligatoriamente de esta librería instalada para funcionar y mostrar su interfaz de consola correctamente en producción.