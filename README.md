# Nuestros lugares

Un pequeño mundo élfico en 3D para marcar los lugares donde habéis estado. Cada lugar que marcáis levanta un pueblo o una ciudad de torres blancas en medio del bosque, y su foto de recuerdo se queda flotando encima, colgada de un hilo dorado, dentro de un marco único.

## Qué hace

- Un planeta 3D suave cubierto de bosque de copas pastel (menos en los desiertos), con agua turquesa, nubes, dos lunas, luciérnagas y barquitos.
- **Niebla sutil** sobre todo el mapa: se intuye lo que hay debajo. Al marcar un lugar, su zona se desbloquea con un destello y una onda de luz, y el pueblo o la ciudad crece desde el suelo.
- Las ciudades y los pueblos solo aparecen donde habéis estado: calles en cuadrícula, edificios más altos en el centro y torres élficas. El tamaño depende de la ciudad.
- **Monumentos** en unas 70 ciudades de más de un millón de habitantes (área metropolitana): Sagrada Família, Puerta de Alcalá, Giralda, Big Ben, Torre Eiffel, Coliseo, Duomo, Atomium, Noria del Prater, Taj Mahal, Pirámides, Taipei 101, Ópera de Sídney, Golden Gate, Cristo Redentor y muchos más. Lista completa en `src/landmarks.js`.
- **Ver de cerca**: desde un recuerdo, con «Ver de cerca», o con doble toque sobre una zona desbloqueada, la cámara baja a la ciudad y puedes girarla con los dedos para ver el monumento desde cualquier lado.
- Buscador con unos 170.000 ciudades, pueblos y aldeas, que también entiende los nombres en castellano de las ciudades grandes (Londres, Kioto, Nueva York…). Si un lugar no está, se marca tocando el mapa.
- Cada lugar guarda nombre, fecha, nota y una foto. La foto flota encima del lugar dentro de un marco generado para ella: cambian el color, la trama y la forma.
- **Música**: un vinilo en la esquina que gira y hace de visualizador. Trae 6 canciones originales que se generan en el navegador con Web Audio (Bosque élfico, Nana de luna, Viaje en tren, Mar en calma, Fiesta de pueblo y Noche de estrellas). También se puede subir una canción propia.
- **Regalo**: eliges entre 6 papeles, escribes la dedicatoria y compartes un enlace. Quien lo abre ve el regalo envuelto, lo desenvuelve, lee la carta y después se revela el mundo, con todas las fotos.
- **Cuentas** con Google o con email y contraseña (Firebase). Se puede invitar a otra persona para que edite el mismo mundo.

## Cómo probarlo en local

No hace falta compilar nada: es HTML, CSS y JavaScript que se sirven tal cual. Three.js se carga desde jsDelivr.

```bash
npm start
```

O cualquier servidor estático, por ejemplo `python3 -m http.server`, y abrir `http://localhost:8000`. Abrir `index.html` directamente con doble clic no funciona porque el navegador bloquea la carga de módulos y de `data/places.tsv` desde `file://`.

## Publicarlo con GitHub Pages

1. Sube el repo a GitHub.
2. En **Settings → Pages**, elige la rama `main` y la carpeta `/ (root)`.
3. En un par de minutos estará en `https://<tu-usuario>.github.io/<nombre-del-repo>/`.

## Cuentas y guardado (Firebase)

La web usa Firebase Authentication para las cuentas y Cloud Firestore para guardar el mundo. Las fotos se guardan comprimidas dentro de Firestore, así que basta con el plan gratuito (Spark), sin Storage.

Mientras `src/firebase-config.js` esté vacío, la web funciona sin cuenta y guarda en el navegador.

### Ponerlo en marcha

1. Entra en [console.firebase.google.com](https://console.firebase.google.com) y crea un proyecto.
2. **Authentication → Sign-in method**: activa **Google** y **Correo electrónico/contraseña**.
3. **Authentication → Settings → Authorized domains**: añade el dominio donde publiques la web, por ejemplo `sunsiesstudio.github.io`.
4. **Firestore Database → Crear base de datos** (modo producción, región `eur3` por ejemplo).
5. **Firestore → Reglas**: pega el contenido de `firestore.rules` y publica.
6. **Configuración del proyecto → Tus apps → Web (</>)**: registra una app y copia el objeto `firebaseConfig` en `src/firebase-config.js` (con `apiKey`, `authDomain`, `projectId` y `appId` basta). Estos valores no son secretos; la seguridad la ponen las reglas.

### Cómo se guarda

```
users/{uid}                  mundo de cada persona
worlds/{wid}                 título, música, miembros, regalo
worlds/{wid}/places/{pid}    lugares
worlds/{wid}/photos/{pid}    foto de cada lugar (JPEG comprimido, < 1 MB)
worlds/{wid}/gifts/{gid}     regalos
invites/{code}               invitaciones para editar juntos
```

- Al entrar por primera vez se crea vuestro mundo. Si había lugares guardados en ese navegador sin cuenta, se suben solos.
- **Invitar**: en Cuenta → «Crear enlace de invitación». Quien lo abra y entre con su cuenta pasa a compartir el mismo mundo.
- **Regalo**: el enlace es `#regalo=<mundo>.<regalo>`. Quien lo abre no necesita cuenta: ve el mundo en modo lectura, con todas las fotos.

### Dentro de Claude

Como artefacto de Claude, la página no usa Firebase: guarda en la base de datos del artefacto y las cuentas son las de Claude. El código detecta el entorno solo (`window.claude`).

### Sin cuenta

Con «Probar sin cuenta», o sin configuración de Firebase, todo se guarda en el navegador (IndexedDB). En ese modo el enlace del regalo lleva los lugares dentro y como mucho 16 fotos en pequeñito.

## Estructura

```
index.html              Estructura de la página
src/style.css           Estilos
src/main.js             Escena 3D, ciudades, marcos, buscador, guardado y regalo
src/cloud.js            Cuentas y guardado en Firebase
src/firebase-config.js  Configuración de tu proyecto de Firebase
src/fog.js              Niebla con huecos donde habéis estado
src/landmarks.js        Monumentos de cada ciudad
src/music.js            Vinilo y visualizador
src/songs.js            Las 6 canciones generativas
src/gift.js             Papeles de regalo y animación de abrirlo
src/land.js             Máscara de tierra (generada)
data/places.tsv         Lista de lugares para el buscador (generada)
scripts/build-data.mjs  Regenera data/places.tsv y src/land.js
firestore.rules         Reglas de seguridad de Firestore
```

Para regenerar los datos:

```bash
npm install
npm run build-data
```

## Datos y créditos

- Lugares: [GeoNames](https://www.geonames.org/), licencia [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), a través del paquete [cities.json](https://github.com/lutangar/cities.json).
- Costas: [Natural Earth](https://www.naturalearthdata.com/) (dominio público), a través de [world-atlas](https://github.com/topojson/world-atlas).
- 3D: [three.js](https://threejs.org/) (MIT).
- Tipografías: Cormorant Garamond y Nunito, de Google Fonts (SIL Open Font License).
- Cuentas y base de datos: [Firebase](https://firebase.google.com/).
