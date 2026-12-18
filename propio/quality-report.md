# Informe de calidad — iconos de BookOS

Especificación: `ESPECIFICACION.md`. Medición: `python3 -I fuente/medir.py fuente/icons.json`
(renderiza cada icono a 96 px con `rsvg-convert` y mide caja y cobertura).

## Iteración de consistencia (2026-12-16)

Medido antes de tocar nada:
- 11 iconos con lado mayor < 15 (aspa 13,5, parar 12, reproducir 14,5…) frente a más 16,5.
- Trazos de 2, 2,2, 2,4 y 2,6 mezclados.
- Fallo: el build pasaba el blanco de las máscaras del panel a `currentColor`;
  usuario, cable y centro de control salían vacíos en `rsvg-convert` y
  desaparecían en tema claro.

Cambios:
- Un solo trazo `W` = 2,4; `F` = 1,8 solo en cifras, colgantes, patas e insignias.
- Piezas compartidas: tachado, insignia abajo a la derecha, marca en círculo,
  lupa, flecha y chevron (las cuatro flechas y los cuatro chevrons son el mismo
  dibujo girado).
- Redibujados a sus líneas guía: aspa, más, menos, check, marcas en círculo,
  información, exclamación, reloj, sonrisa, prohibido, globo, contraste,
  flechas, chevrons, más opciones, menú, descargar, subir, abrir externo,
  compartir, ajustes, girar, copiar, controles de ventana, reproducir, pausa,
  parar, siguiente, anterior, campana con aviso, carpeta nueva y de descargas,
  foto más y menos, tecla ctrl, editar cuadro, memoria, procesador, termómetro.
- Lupa: aro r 7 y ± de ±2,3; con ±2,6 se veía macizo en Chrome.
- build.js: el blanco dentro de `<mask>` se queda blanco.

Medido después:
- Lado mayor < 15: solo procesador (panel), aspa (14,5, a propósito por ser
  diagonal), flecha diagonal (14,5) y parar (14, como `stop.fill`).
- Fuera del área viva 2–22: solo los que vienen del panel (wifi, volumen,
  brillo, rayo, batería).
- Ningún icono vacío en `rsvg-convert`.

Revisión visual: los 195 en Chrome, a 56 px, sobre oscuro y claro a la vez.

## Ampliación (2026-12-16, segunda pasada)

Referencia: la filosofía de SF Symbols (un juego grande que se lee como uno
solo, variantes sistemáticas y modos por capas), sin copiar ningún dibujo.

- 55 glifos nuevos propios en seis categorías nuevas (Comunicación, Tiempo
  atmosférico, Transporte y lugares, Comercio, Salud, Objetos, Formas), más
  negrita, cursiva, subrayado, tamaño de texto, tab y esc.
- 93 variantes generadas (círculo, tachado, más, comprobado). En total 343.
- Corregidos en Chrome:
  - la GPU, que parecía una cara;
  - la llama, que parecía un gancho;
  - en sol con nube, el sol quedaba tapado.
  - Seis tachados descartados.
- Medido: fuera del área viva solo quedan los del panel; ningún icono vacío.

## Pendiente

- `flecha-subida`/`flecha-bajada` (panel) duplican `flecha-arriba`/`abajo`.

## Revisión a 240 px (2026-12-17)

Con `python3 -I fuente/zoom.py fuente/icons.json <carpeta> [nombres]` se generan
hojas con cada glifo a 240 px sobre la rejilla 24 y el área viva marcada. Se
revisaron los 248 iconos base uno a uno, más una muestra de las variantes.

Corregidos:
- auriculares: el arco sobresalía 0,7 de las copas y formaba un escalón.
- papelera: el asa en trazo dejaba un hueco de 0,1 que se veía como una raya.
- mano: dedos separados 0,2, que parecían pelos; ahora la separación es 1.
- carpeta abierta: asomaba un pico de la hoja trasera.
- lista-cola, mayúsculas, proyectar: triángulos con esquinas vivas; ahora redondeadas como el resto.
- tecla supr: era el único icono en contorno; ahora es borrar-atrás en espejo.
- herramientas: la boca de la llave estaba rota.
- regalo: el lazo era un contorno de pelo.
- mapa: tenía una muesca en el pliegue central.
- copo: las puntas se fundían en bolas.
- sol con nube: rayos sueltos partidos por el halo.
- nube con tormenta: el rayo quedaba pequeño y torcido.
- bicicleta: se leía como una mancha; ahora va entera en `F`.
- Variantes con «más» y comprobado: quitados carrito (la insignia se comía una rueda) y portátil (dejaba una astilla de la base).

Se queda así a propósito: en micrófono silenciado queda un trozo corto del soporte a la derecha del tachado, igual que en el tachado de cualquier forma con brazos.
