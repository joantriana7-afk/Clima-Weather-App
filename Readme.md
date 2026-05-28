# Clima · Weather App

Aplicación web del clima desarrollada con HTML, CSS y JavaScript. Permite buscar una ciudad y consultar el clima actual junto con un pronóstico de los próximos días usando la API de **Open-Meteo** y geocodificación con **Nominatim**. [file:52][file:53]

## Descripción del proyecto

Esta aplicación permite al usuario escribir el nombre de una ciudad y obtener información meteorológica en tiempo real, incluyendo temperatura actual, humedad, velocidad del viento, sensación térmica, visibilidad y pronóstico de varios días. La interfaz fue diseñada con un estilo visual moderno, responsivo y centrado en la experiencia de usuario. [file:52]

## Funcionalidades principales

- Búsqueda de ciudades por nombre.
- Conversión de ciudad a coordenadas con Nominatim.
- Consulta del clima actual con Open-Meteo.
- Pronóstico de 5 días.
- Manejo de errores cuando la ciudad no existe o falla la conexión.
- Interfaz responsiva para escritorio y móvil.

## Tecnologías utilizadas

- HTML5
- CSS3
- JavaScript Vanilla
- [Open-Meteo API](https://open-meteo.com/)
- [Nominatim OpenStreetMap](https://nominatim.openstreetmap.org/)

## Cómo ejecutar el proyecto

1. Clona este repositorio:
   ```bash
   git clone TU_URL_DEL_REPO
   ```

2. Abre la carpeta del proyecto.

3. Ejecuta el archivo `index.html` en tu navegador.

También puedes usar una extensión como **Live Server** en Visual Studio Code para correrlo localmente.

## Estructura del proyecto

```bash
/
├── index.html
├── styles.css
└── app.js
```

## Cómo usé la IA en este proyecto

Este fue un proyecto desarrollado **con asistencia intensiva de IA**. Utilicé la IA como apoyo durante gran parte del proceso, no solo para generar código base, sino también para mejorar la estructura, resolver errores y refinar la experiencia visual de la aplicación.

La IA me ayudó en tareas como:

- Generar una primera versión funcional de la aplicación.
- Explicar partes del código para entender mejor la lógica.
- Mejorar la estructura del JavaScript en funciones más claras.
- Implementar validaciones y manejo de errores.
- Ajustar el diseño visual con CSS.
- Resolver dudas sobre integración con APIs.
- Refinar mensajes de error y comportamiento de la interfaz.

Aunque la IA fue una herramienta clave, revisé, adapté y entendí el código para asegurarme de que funcionara correctamente y respondiera a los objetivos del proyecto.

## Lo que aprendí

Con este proyecto aprendí a consumir APIs externas desde JavaScript, trabajar con datos geográficos y meteorológicos, manejar respuestas asíncronas con `fetch` y organizar mejor la lógica del código separando la geocodificación, la consulta del clima y el renderizado en pantalla. 

También reforcé conceptos de diseño responsivo, manipulación del DOM y manejo de errores en aplicaciones frontend.

## Retos encontrados

Uno de los principales retos fue conectar correctamente el flujo entre la búsqueda de la ciudad, la obtención de coordenadas y la consulta del clima. También fue desafiante asegurar que los datos llegaran correctamente al DOM y manejar situaciones como ciudades no encontradas, respuestas incompletas o errores de red.

Otro reto importante fue lograr que la aplicación no solo funcionara, sino que también tuviera una presentación visual atractiva y clara para el usuario.

## De qué me siento orgulloso

Me siento orgulloso de haber construido una aplicación funcional, visualmente agradable y conectada a servicios reales. También me gustó haber trabajado el proyecto de forma asistida con IA, pero manteniendo comprensión sobre lo que hace el código y haciendo ajustes propios para adaptarlo mejor a mis necesidades.

## Qué mejoraría con más tiempo

Si tuviera más tiempo, me gustaría:

- Agregar detección automática de ubicación del usuario.
- Mostrar más detalles del clima, como probabilidad de lluvia o amanecer/atardecer.
- Mejorar accesibilidad y semántica HTML.
- Incorporar selector de unidades (°C / °F).
- Optimizar aún más la experiencia móvil.
- Agregar historial de búsquedas recientes.

## Capturas o demo

Aquí puedes agregar capturas de pantalla de la aplicación o un enlace a la demo desplegada.

## Créditos

Datos meteorológicos proporcionados por [Open-Meteo](https://open-meteo.com/).  
Geocodificación proporcionada por [Nominatim](https://nominatim.openstreetmap.org/).