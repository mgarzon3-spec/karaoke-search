# Karaoke Search

Buscador en español para encontrar versiones de karaoke en YouTube. Funciona con HTML, CSS y JavaScript, sin dependencias, claves de API, servidor ni base de datos.

## Uso local

Descarga el repositorio y abre `index.html` en un navegador con JavaScript habilitado. Mantén `styles.css` y `script.js` en la misma carpeta. Solo necesitas conexión a Internet para consultar YouTube.

Escribe una canción, un artista o ambos. Pulsa **Buscar karaoke** o **Enter**. Se añade la palabra «karaoke» y se abren los resultados en otra pestaña. La X aparece cuando hay texto y permite borrarlo.

## Comprobaciones manuales

- Prueba el botón sin texto y Enter con solo espacios. Debe aparecer un aviso sin abrir otra pestaña.
- Busca `Shakira` con el botón y `La bicicleta Carlos Vives` con Enter. Cada consulta debe terminar en «karaoke» y conservar el texto original en la aplicación.
- Prueba `Ana & José #1` y comprueba que YouTube recibe los símbolos y la tilde.
- Pulsa la X. El campo debe quedar vacío y enfocado, y la X debe desaparecer.
- Comprueba en móvil, tableta y ordenador que todos los controles sean accesibles sin desplazamiento horizontal.

## Publicación en GitHub Pages

Cuando se aprueben los cambios y se decida publicar:

1. Integra los cuatro archivos en la raíz de la rama `main` en GitHub.
2. En el repositorio, abre **Settings → Pages**.
3. En **Build and deployment**, selecciona **Deploy from a branch** en **Source**.
4. Selecciona la rama `main` y la carpeta `/ (root)`. Pulsa **Save**.
5. Espera a que termine el despliegue en **Actions**. En **Settings → Pages**, pulsa **Visit site** y repite las comprobaciones manuales.

La dirección predeterminada prevista es `https://mgarzon3-spec.github.io/karaoke-search/`. Una vez activado Pages, los cambios que lleguen a `main` se publicarán automáticamente.
