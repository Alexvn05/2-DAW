// UT5. Ejercicios del modelo de objetos del navegador (BOM)
// Ejecutar cada ejercicio por separado, en el navegador (no en Node.js).

    // 3.1. Objeto window

        console.log("==============================");
        // Ejercicio 1. Dimensiones de la ventana
        {
            // Muestra el ancho y alto interiores de la ventana, sus dimensiones exteriores
            // y la diferencia entre ambos anchos y ambas alturas.
            // Cambia el tamaño de la ventana y vuelve a ejecutar el código.

        }

        console.log("==============================");
        // Ejercicio 2. Posición y características de la ventana
        {
            // 1. Muestra la posición horizontal y vertical de la ventana respecto a la pantalla.

            // 2. Muestra la relación entre píxeles físicos y píxeles CSS.

            // 3. Asigna a la ventana el nombre "practicasBOM" y comprueba su valor.

        }

        console.log("==============================");
        // Ejercicio 3. Desplazamiento del documento
        {
            // (usar la página de pruebas index.html)
            // 1. Consulta el desplazamiento actual del documento.

            // 2. Desplázate hasta la coordenada vertical 500.

            // 3. Baja otros 200 píxeles.

            // 4. Sube 100 píxeles.

            // 5. Vuelve al inicio.
            // (comprueba el desplazamiento después de cada operación)

        }

        console.log("==============================");
        // Ejercicio 4. Área de visualización e impresión
        {
            // 1. Crea una función que informe si el área visible es estrecha
            //    (menos de 768 px de ancho) o amplia.

            // 2. Muestra también el nombre de la ventana.

            // 3. Abre el cuadro de impresión mediante JavaScript.

        }

    // 3.2. Objeto navigator

        console.log("==============================");
        // Ejercicio 1. Información del navegador
        {
            // 1. Muestra la cadena de identificación del navegador.

            // 2. Muestra el idioma preferido.

            // 3. Muestra todos los idiomas configurados, uno por línea.

        }

        console.log("==============================");
        // Ejercicio 2. Conexión y cookies
        {
            // 1. Muestra un mensaje diferente según haya conexión de red o no.

            // 2. Indica si las cookies están habilitadas.
            // (prueba el modo sin conexión de las herramientas de desarrollo)

        }

        console.log("==============================");
        // Ejercicio 3. Capacidades del dispositivo
        {
            // 1. Muestra el número de procesadores lógicos disponibles.

            // 2. Muestra el máximo de puntos táctiles simultáneos.

            // 3. Indica si el navegador informa de capacidad táctil.

            // 4. Comprueba si dispone de las API de geolocalización y portapapeles
            //    (sin solicitar permisos).

        }

        console.log("==============================");
        // Ejercicio 4. Portapapeles (ampliación)
        {
            // Añade este botón al <body> de index.html (página en localhost o HTTPS):
            //   <button onclick="copiarIdioma()">Copiar idioma</button>
            //
            // function copiarIdioma() {
            //     1. Copia al portapapeles una cadena con el idioma del navegador.

            //     2. Muestra un mensaje si se realiza correctamente.

            //     3. Muestra un mensaje si se produce un error.

            // }
        }

    // 3.3. Objeto screen

        console.log("==============================");
        // Ejercicio 1. Dimensiones de la pantalla
        {
            // 1. Muestra el ancho y alto totales de la pantalla.

            // 2. Muestra el ancho y alto disponibles.

            // 3. Calcula la diferencia entre las dimensiones totales y las disponibles.

        }

        console.log("==============================");
        // Ejercicio 2. Profundidad de color
        {
            // 1. Muestra la profundidad de color y la profundidad de píxel.

            // 2. Comprueba si ambos valores coinciden.

        }

        console.log("==============================");
        // Ejercicio 3. Pantalla frente a ventana
        {
            // 1. Compara las dimensiones de la pantalla con las del área visible del documento.

            // 2. Calcula qué porcentaje del ancho de la pantalla representa el ancho del viewport.
            // (reduce manualmente la ventana y repite la prueba)

        }

        console.log("==============================");
        // Ejercicio 4. Orientación de la pantalla
        {
            // 1. Comprueba si la API de orientación está disponible.

            // 2. Si lo está, muestra el tipo de orientación y el ángulo.

            // 3. Indica si es horizontal o vertical.

        }

    // 3.4. Objeto location
    // (abrir la página con Live Server, p. ej.
    //  http://127.0.0.1:5500/UT5/objetoLocation.html?id=25&lang=es#detalle)

        console.log("==============================");
        // Ejercicio 1. Componentes de la URL
        {
            // 1. Muestra: dirección completa, protocolo, host, hostname, puerto, ruta,
            //    consulta, fragmento y origen.

            // 2. Comprueba que toString() devuelve la misma cadena que href.

        }

        console.log("==============================");
        // Ejercicio 2. Parámetros de la URL
        {
            // 1. Recupera los parámetros id y lang.

            // 2. Convierte el identificador a número si existe.

            // 3. Muestra si se ha incluido el parámetro categoria.

        }

        console.log("==============================");
        // Ejercicio 3. Navegación con fragmentos
        {
            // 1. Modifica el fragmento de la URL para desplazarte a la sección "detalle".

            // 2. Consulta el nuevo fragmento.

            // 3. Regresa al inicio con window.scrollTo().

        }

        console.log("==============================");
        // Ejercicio 4. Navegación, sustitución y recarga
        {
            // (crear productos.html y contacto.html en la misma carpeta,
            //  con títulos y encabezados distintos)
            // 1. Desde index.html, navega a productos mediante assign().

            // 2. Desde productos, navega a contacto mediante replace().

            // 3. Pulsa Atrás y comprueba qué página se recupera.

            // 4. Recarga el documento mediante JavaScript.

            // 5. Prueba también la asignación de href.

        }

    // 3.5. Objeto history

        console.log("==============================");
        // Ejercicio 1. Información del historial
        {
            // 1. Consulta el número de entradas del historial.
            console.log(history.length);
            // 2. Consulta el estado asociado a la entrada actual.
            console.log(history.state);
            // 3. Navega a otra página de la misma pestaña y vuelve a consultarlos.

        }

        console.log("==============================");
        // Ejercicio 2. Retroceder y avanzar
        {
            // (en una pestaña de pruebas: inicio → productos → contacto con location.assign())
            // 1. Retrocede una entrada.

            // 2. Avanza una entrada.

            // 3. Retrocede dos entradas.

        }

        console.log("==============================");
        // Ejercicio 3. Añadir entradas sin recargar
        {
            // (desde index.html servido por HTTP)
            // 1. Añade una entrada al historial para "catalogo" con un objeto { seccion }.

            // 2. Añade otra entrada para "ofertas" con un objeto { seccion }.

            // 3. Muestra el estado y la URL después de cada operación.

        }

        console.log("==============================");
        // Ejercicio 4. Sustituir una entrada del historial
        {
            // (continuando desde la entrada de catálogo del ejercicio anterior)
            // 1. Sustituye su estado y URL para representar la sección "informatica".

            // 2. Comprueba que la longitud del historial no aumenta.

            // 3. Consulta el nuevo estado.

        }

    // 3.6. Objeto document

        console.log("==============================");
        // Ejercicio 1. Información general del documento
        {
            // Muestra el título, la URL, la codificación de caracteres, el tipo MIME
            // y el estado de carga de la página.

        }

        console.log("==============================");
        // Ejercicio 2. Procedencia y modo de interpretación
        {
            // 1. Consulta la página de procedencia.

            // 2. Consulta la fecha de última modificación.

            // 3. Consulta el modo de interpretación del documento.
            // (prueba entrando directamente y siguiendo un enlace desde otra página del sitio)

        }

        console.log("==============================");
        // Ejercicio 3. Modificación del título
        {
            // 1. Guarda el título original en una variable.

            // 2. Cambia el título por "DWEC - Prácticas BOM".

            // 3. Comprueba el resultado en la pestaña.

            // 4. Restaura el título original.

        }

        console.log("==============================");
        // Ejercicio 4. Referencias a las partes del documento
        {
            // 1. Obtén y muestra las referencias a: raíz, cabecera y cuerpo.

            // 2. Comprueba si document y window.document representan el mismo objeto.

        }