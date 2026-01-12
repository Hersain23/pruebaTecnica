# PruebaTecnica

Este proyecto se realizpo con la version de  [Angular CLI](https://github.com/angular/angular-cli) version 20.0.0.

## Development server
Para poner en marcha la aplicación, asegúrate de tener instalado **Node.js** (v18+) y el **Angular CLI**.

Requisitos y Pasos para Correr

```bash
ng serve
```

Una vez que compile, abre tu navegador en `http://localhost:4200`.

## Code scaffolding

### ▪ Decisiones técnicas
A lo largo del desarrollo, tomé varias decisiones clave para que el código no solo funcione, sino que sea mantenible y rápido:

* **Programación Reactiva (RxJS):** Opté por usar `pipe async` y un flujo basado en Observables (`userData$` combinado con `valueChanges` del buscador). Esto evita tener que manejar suscripciones manuales y previene fugas de memoria, haciendo que la búsqueda se sienta instantánea.
* **Diseño con CSS Grid y Flexbox:** En lugar de usar frameworks CSS pesados que añaden código innecesario, personalicé los estilos para lograr un **Dark Mode** elegante. Usé `table-layout: fixed` y estrategias de ocultamiento de columnas para que la tabla sea realmente responsiva en móviles sin perder la estética.
* **Skeleton Loader:** Para mejorar la (Experiencia de Usuario), implementé un estado de carga visual. Así el usuario sabe que los datos vienen en camino y evitamos el "salto" brusco de contenido cuando la API responde.

Si tuviera unas horas extra para pulir el proyecto, me enfocaría en estos tres puntos:

1.  **Paginación y Virtual Scroll:** Si la lista de usuarios creciera a miles de registros, la tabla se volvería lenta. Implementaría una carga infinita o paginación desde el servidor para mantener el rendimiento al 100%.
3.  **Tests de Integración (E2E):** Además de las pruebas unitarias de Jasmine, añadiría un par de flujos con **Cypress** para asegurar que el modal se abre y se cierra correctamente y que el flujo de búsqueda no se rompa tras futuras actualizaciones.
4.  **Accesibilidad avanzada:** Refinaría el manejo del foco del teclado en el modal (focus trapping) para asegurar que un usuario que solo usa el teclado nunca se quede "perdido" al abrir los detalles.