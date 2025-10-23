Este repósitorio contiene nuestro Parcial 2 construído con Node.js y Express. Usamos endpoints para listar, buscar y calcular. Hacemos uso de una aplicación cómo Insomnia o Postman para realizar las pruebas de los endpoints. A continuación están los pasos a seguir para poder inicializar el proyecto de manera correcta:

Instrucciones para levantar este proyecto.
Paso 1: Tener instalados los programas necesarios: un IDE de tu preferencia(VSCode, Sublime, entre otros), una aplicación para realizar pruebas en los endpoints (Insomnia, Postman, etc.)

Paso 2: Clonar repositorio.

Paso 3: Instalar Node.js y npm. Luego, instala las dependencias (Express) dentro del proyecto.
1) npm init -y
2) npm install express

Paso 4: Una vez hayamos instalado las dependencias necesarias, debemos levantar el proyecto con el comando "node server.js", siempre en la misma terminal.

Una vez el proyecto esté levantado, abrimos Postman para realizar pruebas de los endpoints.

Paso 5: Creamos una nueva colección en Postman.

Paso 6: definimos la URL base para realizar todas las pruebas de la api en una variable llamada {base_URL}

Paso 7: Empezamos a probar cada endpoint.

Prueba de endpoints.

Método  	Endpoint    	                      Descripción
GET	      /cuentas	                          Lista todas las cuentas disponibles.	Parte I: Devuelve count y data.
GET	      /cuentas?queryParam=valor	          Búsqueda flexible por cualquier campo (ID, client, gender, balance, etc.).	Parte I: Devuelve account (único) o data (múltiple).
GET	      /cuentas/cuenta/:id	                Busca una cuenta específica por su _id único.	Parte I: Devuelve finded (true/false) y account.
GET	      /cuentasBalance	                    Calcula y devuelve la suma total de los balances solo de las cuentas donde isActive: true.	Parte II: Devuelve status y accountBalance

Para probar el endpoint de todas las cuentas escribimos en la peticion:
{{baseURL}}/cuentas

Para el endpoint que busca una cuenta por su id:
{{baseURL}}/cuentas/cuenta/<id que queremos buscar>

Para el endpoint que busca uan cuenta por un parametro:
{{baseURL}}/cuentas?queryParam=<parametro que queremos buscar>

Y por último, para el endpoint que calcula todo el balance, escribimos:
{{baseURL}}/cuentas/cuentasBalance

Siguiendo estos pasos podremos levantar el proyecto correctamente y realizar todas las pruebas que querramos en los endpoints. Si el proyecto no está inicializado, no podremos probar los endpoints en Postman o Insomnia.

Autor[
Nombre: Pablo Esteban Castellón Cerritos.
Carnet: 00190622.
Sección: 01.
]