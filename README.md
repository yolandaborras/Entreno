# Mañanas de fuerza

Web app móvil con los entrenos de mañana de Yolanda y Helena para diciembre de 2026, en sala de pesas de Énergie Fitness Sabadell, ajustados a las clases de tarde.

## Publicarla con GitHub Pages

1. Crea un repositorio nuevo en GitHub, por ejemplo `mananas-fuerza`. Debe ser público para usar Pages en una cuenta gratuita.
2. Sube todo el contenido de esta carpeta a la raíz del repositorio, incluida la carpeta `img`. Desde la web: "Add file" → "Upload files" y arrastra los archivos y la carpeta.
3. Ve a Settings → Pages. En "Build and deployment", elige "Deploy from a branch", rama `main` y carpeta `/ (root)`. Guarda.
4. En uno o dos minutos tendrás la dirección: `https://TU-USUARIO.github.io/mananas-fuerza/`.

## Instalarla en el móvil

- iPhone (Safari): abre la dirección → botón Compartir → "Añadir a pantalla de inicio".
- Android (Chrome): abre la dirección → menú ⋮ → "Instalar app" o "Añadir a pantalla de inicio".

Se abre a pantalla completa, con su icono, y funciona sin conexión después de la primera visita.

## Datos

Las series y los kilos se guardan en el navegador de cada móvil, por separado para Yolanda y Helena. No se envían a ningún servidor. Si se borran los datos del navegador, se pierden los registros.

## Actualizar

Si cambias `index.html` o añades imágenes, sube la nueva versión y cambia `mananas-v1` por `mananas-v2` en `sw.js` para que los móviles descarguen la versión nueva.

## Créditos

Fotos de ejercicios: [Free Exercise DB](https://github.com/yuhonas/free-exercise-db), de dominio público. Calendarios de clases: Énergie Fitness Sabadell, diciembre de 2026.
