# Inventario de iconos de BookOS

Generado el 2026-12-16 leyendo el código de todas las apps del repo. Sirve de lista
de trabajo para el paquete de iconos propio.

**Cómo se obtuvo.** Los SVG de `assets/iconos` de las apps GPUI y del shell se
listaron tal cual. Los paths inline de las apps web se cruzaron con
`BookOS-HIG/heroicons` y `BookOS-HIG/lucide` para sacar el nombre real de cada
glifo. Los nombres de tema freedesktop salen de `.desktop`, QML y Rust. El
script está en el scratchpad de la sesión (`inv.py`).

**Límite.** El cruce es por path exacto. Un icono dibujado a mano, o con el path
retocado, no sale con nombre en la parte 2 y solo aparece si es un fichero SVG
(parte 3). BookOS-Player y Ajustes tienen cientos de paths sin identificar; se
incluyen los ficheros propios de Ajustes pero **no** el detalle de glifos
inline de Player.

---

## 1. Iconos de aplicación (lanzador) — ya existen en `Icons/bookos-src`

Hay 21 con fuente propia:
ai, audio, browser, calc, calendar, camera, clock, connect, explorer, fonts,
install, lumina, notepad, player, settings, shell, store, system-monitor, teclas,
viewer, voicerecorder.

Sin fuente en `bookos-src` pero con `Icon=` o SVG en su repo (el generador los
lee de `BOOKOS_EXTRA`, de hicolor o de cada `src-tauri/icons/icon.svg`):
- `bookos-new` (BookOS-New), `bookos-player`, `bookos-viewer`,
  `bookos-voicerecorder`, `bookos-shell`.
- Lanzadores que el código nombra y que no tienen fuente en el pack:
  `bookos-assistant`, `bookos-screencast`, `bookos-audio-compartido`,
  `bookos-cambiar-usuario`, `bookos-captura`, `bookos-share`, `bookos-plantilla`,
  `bookos-updater`, `bookos-welcome`, `bookos-launchpad` (widget),
  `bookos-menu` (widget).

El pack actual rebasa 8372 iconos de Papirus para apps de terceros; `places/` y
`status/` están **vacíos**. Eso es lo que falta de verdad para dejar de depender
de Papirus.

---

## 2. Glifos de interfaz: Heroicons 2.1.5 (el sistema B de la guía)

Es la base de casi todo: 124 glifos de Heroicons distintos. `24-outline` es el principal
(trazo 2); `24-solid` se usa en el sistema A (badge de color) y en reproductores.
`16-solid` aparece en transporte y chevrons pequeños.

### Los que usan 5 apps o más (prioridad 1)
x-mark, magnifying-glass, plus, chevron-right, chevron-down, trash, arrow-path,
cog-6-tooth, cog-8-tooth, eye, check, sun, clock, arrow-down-tray, chevron-left,
folder, musical-note, play, pause, moon, squares-2x2.

### Por familia

**Navegación y flechas:** arrow-down, arrow-left, arrow-right, arrow-up,
arrow-up-right, arrow-uturn-left, arrow-uturn-right, arrows-right-left,
arrows-up-down, arrows-pointing-in, arrows-pointing-out, chevron-down,
chevron-left, chevron-right, backward, forward, home, bars-3,
ellipsis-horizontal, ellipsis-vertical.

**Acciones:** plus, x-mark, check, check-circle, trash, pencil, pencil-square,
document-duplicate, clipboard, clipboard-document, backspace, arrow-down-tray,
arrow-up-tray, arrow-down-circle, arrow-top-right-on-square, arrow-up-on-square,
arrow-right-on-rectangle, arrow-right-start-on-rectangle, share, link,
magnifying-glass, magnifying-glass-plus, magnifying-glass-minus,
adjustments-horizontal, adjustments-vertical, arrow-path, archive-box-arrow-down.

**Archivos y lugares:** folder, folder-open, folder-plus, document,
document-text, photo, film, video-camera, musical-note, circle-stack,
computer-desktop, window, table-cells, view-columns, queue-list, list-bullet,
numbered-list, rectangle-stack, squares-2x2, server, swatch, code-bracket,
puzzle-piece, paint-brush, shopping-bag, bookmark, map-pin, calendar.

**Medios:** play, pause, stop, forward, backward, speaker-wave, speaker-x-mark,
microphone, heart, star.

**Sistema y estado:** battery-0, battery-50, battery-100, bolt, bolt-slash, bell,
bell-alert, cpu-chip, cloud, wifi, signal, lock-closed, finger-print, power,
shield-check, eye, eye-slash, sun, moon, sparkles, rocket-launch, scale, language,
globe-alt, camera, viewfinder-circle, cursor-arrow-rays, device-phone-mobile,
device-tablet, no-symbol.

**Avisos y usuario:** exclamation-circle, exclamation-triangle,
information-circle, user, user-circle, chart-bar, clock.

**Solo en el sistema A de la tienda (relleno sobre color):** star, grid, cog,
refresh, briefcase, wrench-screwdriver, globe-alt, film, document-text,
paint-brush, code-bracket, academic-cap, puzzle-piece, beaker, computer-desktop.

### Heroicons de 16 y 20 px
Solo hay `16-solid` en uso real (transporte, chevrons, check, calendar, clock,
heart, list-bullet, computer-desktop, cpu-chip). `20/solid` está vendorizado y
sin uso detectado.

---

## 3. Lucide (los huecos que Heroicons no cubre)

Se usa donde Heroicons no tiene el glifo. Es lo que primero conviene dibujar
propio, porque rompe la coherencia del trazo.

| Glifo | Dónde |
|---|---|
| bluetooth, bluetooth-connected, bluetooth-off, bluetooth-searching | shell, panel |
| wifi, wifi-high, wifi-low, wifi-off, wifi-sync | shell |
| volume, volume-1, volume-2, volume-x | shell, atmos |
| ethernet-port (cable) | shell |
| plane (modo avión) | shell |
| crop, highlighter | Viewer (editar) |
| image, image-plus, image-minus, list-checks, list-todo, scaling, square-pen | Bloc de notas |
| gpu, hard-drive, network, thermometer, settings | Monitor del sistema |
| skip-back, skip-forward | Link, explorador |
| mic, power, alert-triangle | atmos |
| contrast, coffee, leaf, lightbulb, flag, trophy, smile, smile-plus, heart-pulse | emojis/ajustes rápidos del shell |
| rotate-cw, loader, log-out, copy, download, upload, hand, corner-up-left | Ajustes |

---

## 4. SVG propios por app (los que hay que rehacer a mano)

### bookos-shell — escritorio (`assets/iconos`, 117 + 32 panel + 37 sólido)
Todos están referenciados desde `icono.rs`; no hay huérfanos.
**Ojo:** 117 de los 186 ficheros son copias exactas de Heroicons o Lucide, 5 mezclan y solo 51 son dibujo propio (teclas, arcos de wifi del panel, auriculares, buds, ratón, micro, terminal, brillo, launchpad). Los `emoji-*` son Lucide. Los nombres de alias de Lucide no son fiables.

- **Raíz (117):** abrir, acerca, ahorro, anterior, apagar, apariencia, avion,
  aviso, bateria-0/50/100/carga, bloquear, bluetooth(+apagado+conectado), borrar,
  brillo(+auto+automatico+bajo+medio), buscar, cable, camara, captura,
  carpeta(+nueva), cerrar, chevron-abajo/derecha/izquierda, compartir, comprimir,
  comprobado, control, copiar, cpu, cursor, documento, dormir, editar,
  emoji-clock/coffee/flag/heart/leaf/lightbulb/plane/smile/trophy, enlace(+flecha),
  fijar(+anclado), fondo, foto, guardar, hibernar, informacion, intro,
  launchpad(+claro+oscuro+cohete), mantener, mas, mayus(+fija), micro(+silencio),
  monitor, musica, noche, notificaciones(+aviso), ojo(+tachado), ordenar, pantalla,
  papelera, pausa, pegar, perfil-ahorro/equilibrado/rendimiento, preferencias,
  reiniciar, rejilla, reloj, reproducir, salir, seleccion, siguiente, sin-red,
  tachado, tecla-alt/cmd/ctrl/supr, teclado, terminal, tienda, touchpad, usuarios,
  ventana(+nueva), video, vista-anadir, vista-cerrar, volumen-alto/bajo/medio/silencio,
  wifi(+senal-1+senal-2).
- **panel (32):** altavoz, bluetooth(+enlace), cable, campana, chip(+1..4+patas),
  control, flecha-baja/sube, onda-1..3, rayo(+1..4+rayos), silencio, sol(+auto),
  tachado, usuario, wifi-arco-1..3, wifi-punto.
- **sólido (37):** ahorro, aleatorio, anterior, apagar, auriculares, bloquear,
  bluetooth(+apagado), brillo(+automatico), buds, captura, casco, compartir,
  corazon(+lleno), destello, mantener, movil, musica, noche, notificaciones,
  oscuro, pausa, preferencias, raton, repetir, reproducir, siguiente, sin-red,
  volumen-alto/bajo/medio/silencio, wifi(+1+2).
- **Marca y hardware (no son iconos de interfaz, pero van en el pack de marca):**
  bookos.svg, bookos-marca.svg, portatil.svg, portatil-book5-pro(.svg/.png),
  portatil-book5-pro-360.svg, buds (5 PNG), emojis/noto.png.

### Apps GPUI (`GPUI/assets/iconos`)
- **Calculadora (8):** ajustes, anadir, atras, borrar, historial, intercambiar,
  pantalla, papelera.
- **Reloj (20):** alarms, alarm, chev, clock, fullscreen, globe, info, minus, note,
  play, plus, settings, stopwatch, timer, trash, upload, world, ventana ×4.
- **Bloc de notas (19):** borrar-nota, caracteres, center, clear, close,
  imagen-btn, left, lineas, lista-btn, list, maximize, minimize, new-btn, number,
  open-btn, palabras, preview-btn, right, save-btn, settings-btn, tareas-btn.
- **Visor de imágenes (28):** abrir, acercar, ajustes, alejar, anterior, completa,
  dibujar, editar, foto, horizontal, mas, menos, paleta, papelera, recortar,
  restablecer, rotar-derecha, rotar-izquierda, siguiente, vertical, volver,
  ventana ×4.
- **BookOS-New (nuevo escritorio, 19):** actividades, actualizacion, apps, archivos,
  arranque, bateria, buscar, carpetas, escritorios, escritorio, lateral-escritorio,
  lateral-paleta, lateral-pantallas, lateral-ventanas, minimizar, nombre, paleta,
  panel, pantallas, ventanas.
- **Grabadora de voz (15):** arrow-down-tray, arrow-path, cog-6-tooth,
  document-text, folder-open, magnifying-glass, microphone, pause, play, star,
  stop, trash, ventana ×4. Son Heroicons con nombre original.
- **Calendario (22):** arrow-down-tray, arrow-path, arrow-up-tray, arrow-uturn-left,
  bars-3, bell, calendar, check, chevron-down/left/right, clock, cog-6-tooth,
  document-duplicate, magnifying-glass, map-pin, minus, pencil-square, plus,
  trash, window, x-mark. También Heroicons.
- **Cámara (6):** aviso, ruido, ventana ×4.
- **Explorador (46):** archivo-hoja, archivo-pliegue, back, carpeta-frontal,
  carpeta-trasera, check, check-circle, chevron, clock, close, compact, desktop,
  disk, documents, dots, downloads, eject, exclamation-circle, external, folder,
  fwd, grid, home, images, list, music, palette, pause, play, plus, refresh,
  salto-adelante-5, salto-atras-5, search, shared, split, storage, trash, up,
  videos, volumen, volumen-silencio, ventana ×4.
  Aquí viven los iconos de carpeta y archivo (sistema A, con color por tipo).
- **Teclas / remap (9):** arrow-up/down/left/right, bookos, cmd, nada, tecla, trash.
- **Monitor del sistema (8):** bateria, cpu, disco, filtros, gpu, otros, ram, red.
- **Atmos:** sin SVG propios; usa Heroicons y Lucide inline.
- **Controles de ventana (los repiten 8 apps):** ventana-cerrar, -maximizar,
  -minimizar, -restaurar. Una sola versión para todas.

### Ajustes (`BookOS-Settings/src/assets`) — iconos de categoría
about, accesibility (+without.round), accounts, advanced, aplications, assistant,
battery, brightness, connected, emergency, fingerprint, general, health, keyboard,
location, lockscreen, maintenance, notification, optimized, performance,
power-saver, recovery, search, security, settings, software, sound, start, themes,
tips, touchpad, wallpaper, wifi.
Ilustraciones de producto (no son iconos): buds2/3/4pro (cajas, auriculares),
generic_book2, update-*(estable/beta/dev, Albera claro/oscuro), channel-*.png,
book5-pro.webp.

### Widgets Plasma (`BookOS-Widgets`)
- **bookbar (10):** charging, control-bookbuds, liked-song, like-song, next-track,
  pause, play, previous-track, random, random-selected.
- **controlstation (13):** airplane, battery-protect, dark-mode, dnd, eye-comfort,
  keep-screen-on, moon, music, nearby-share, notifications-off, notifications-on,
  pwr, screenshot.
- **launchpad / menu:** launchpad, book-os, generic_book2, logo-on-dark/light.

### Bienvenida (`BookOS-Welcome`, 14)
fingerprint(+grey), wifi, pencil, check, check-circle, arrows-right-left,
squares-2x2, computer-desktop, arrows-pointing-out, arrow-left/right/up/down.
Son Heroicons.

### Link Android (`kdeconnect-android`, 22 `ic_bok_*`)
arrow_down_tray, arrow_path, arrow_up_tray, battery_100, bell, bell_alert, bolt,
check, chevron_right, clipboard_document, cog_6_tooth, computer_desktop,
device_phone_mobile, document, folder, link, magnifying_glass, photo, share,
signal, wifi, x_mark. Heroicons convertidos a Android.

### Link PC (`icons.js`, 13)
alert, check, chevron, clipboard, music, network, next, pause, phone, play,
previous, refresh, share. Heroicons (+ 2 de Lucide para saltar pista).

### GRUB (`BookOS-GRUB/icons`)
bookos, bookos-rescate, efi, firmware, gnu-linux, os, other, uefi, windows (PNG).

---

## 5. Nombres de tema freedesktop que pide el código

Son los que la pila (Rust, QML, notificaciones) busca en el tema y hoy resuelve
Papirus. Hay que cubrirlos en `status/`, `places/`, `devices/`, `actions/`,
`mimetypes/` si el tema propio va a ser autónomo.

- **Rust:** network-disconnect, audio-headset, audio-card, audio-volume-high,
  audio-volume-change, utilities-terminal, system-file-manager, system-auth,
  system-config-printer, input-keyboard, input-mouse, dialog-password,
  dialog-error, edit-copy, applications-other, list-updates, list-locales,
  list-timezones, list-x11-keymap-layouts.
- **QML (widgets, Link, menús):** list-add, edit-delete, edit-clear, edit-none,
  edit-rename, edit, configure(+symbolic), arrow-left/right, user-desktop,
  system-run, system-suspend-uninhibited, folder-open, folder-symbolic, favorite,
  document-properties, document-edit(+symbolic), document-open-folder,
  document-share-symbolic, audio-volume-muted, wifi, view-barcode-qr,
  video-display-brightness, speedometer, settings, power,
  preferences-system-bluetooth-symbolic, network-wireless-hotspot,
  media-skip-forward/backward(+symbolic), media-playlist-shuffle,
  media-playback-stop-symbolic, input-keyboard-brightness, dialog-information,
  application-menu.
- **`.desktop` ajenos:** preferences-desktop-remote-desktop, applets-screenshooter,
  org.freedesktop.libfprint.Demo.

---

## 6. Lo que sale de esto, por orden de trabajo

1. **Un solo trazo propio de ~125 glifos** que sustituya a Heroicons: los de la
   parte 2. Es el 80 % del uso y el sistema ya está regulado (trazo 2, viewBox 24).
2. **Los huecos de Lucide** (parte 3, 81 nombres con alias; unos 55 glifos reales): son donde hoy se nota la mezcla de
   estilos, sobre todo bluetooth, wifi, volumen y los del Bloc de notas.
3. **Conjunto del shell** (parte 4): solo 51 de 186 son propios, el resto hay que rehacerlo; hay que decidir
   si los 3 niveles (raíz/panel/sólido) se mantienen o se unifican en
   outline + solid, como Heroicons.
4. **Ventana ×4, flechas, chevrons, trash, plus, x-mark** están copiados en cada
   app. Un único origen evita la deriva.
5. **Tema freedesktop** (parte 5): `status/` y `places/` vacíos en el pack actual.
6. **Lanzadores** (parte 1): faltan los de `assistant`, `screencast`, `captura`,
   `share`, `updater`, `welcome`.

## 7. No inventariado

- Glifos inline de BookOS-Player y de Ajustes que no coinciden con Heroicons ni
  Lucide: hay unos 1100 y 450 paths sin identificar. Hace falta una pasada
  manual o renderizar la app para listarlos.
- Código de `Bookos-web` (sitio y panel de administración), `BookOSWallpaperEngine`
  y los temas de Plasma/SDDM/Anaconda más allá de lo ya citado.
- `BookOS-Player/android/bitchord` usa su propio sistema de iconos (web React);
  es una app de terceros integrada, no se ha contado.
