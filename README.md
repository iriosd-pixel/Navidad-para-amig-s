# Una Navidad entre amigos

Esta página es independiente de la sorpresa anterior. Cuando se active GitHub Pages, su enlace público será `https://iriosd-pixel.github.io/Navidad-para-amig-s/`.

- La portada abre el **25 de diciembre de 2026 a las 00:00, hora de Ecuador**.
- El acceso temporal público fue retirado; antes de esa fecha las páginas personales redirigen a la portada.
- Al terminar el conteo aparece una ventana para escribir el nombre. Se aceptan el primer nombre o el nombre completo de Ismael, Sandra, Sthefania y Axel, con o sin tildes.
- Cada persona entra a su archivo `.html` con un diseño, seis regalos y mensajes distintos.
- Los mensajes, nombres y fecha se editan en [`config.js`](config.js). Los estilos están en [`styles.css`](styles.css) y la interacción en [`site.js`](site.js).
- Para probarla localmente antes de Navidad, abre la carpeta con **Go Live** en VS Code y visita `http://127.0.0.1:5500/index.html?vista-previa=1`.
- La portada incluye un juego de parejas y un contador al atrapar regalos. En cada rincón se pueden atrapar estrellas.
- El reproductor funciona en las cinco páginas: inicia al tocar **Reproducir**, permite cambiar canción y volumen o elegir un audio del dispositivo. Las pistas publicadas se leen de `https://iriosd-pixel.github.io/Navidad-/audios/`; si cambias esa carpeta en el otro repositorio, actualiza `musicTracks` en `config.js`.

**Privacidad:** la selección por nombre evita entrar por accidente al rincón de otra persona, pero no es una contraseña segura. GitHub Pages y el repositorio son públicos; cualquiera que conozca un nombre o inspeccione el código puede leer el contenido. Para acceso verdaderamente privado se necesita un servicio con autenticación en el servidor.
