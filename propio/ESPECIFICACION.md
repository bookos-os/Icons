# Especificación de los iconos de BookOS

Referencia: SF Symbols en variante rellena, más los iconos ya hechos del panel
superior (`bookos-shell/assets/iconos/panel`) y del sidebar de Ajustes. Un icono
nuevo solo entra si cumple todo lo de abajo; las cifras salen de medir el set
renderizado a 96 px (`medir.py`), no de mirarlo a ojo.

## Rejilla y líneas guía

| Forma | Caja (unidades de 24) | Ejemplos |
|---|---|---|
| Círculo | Ø20, centro (12,12) | información, reloj, check-círculo, globo |
| Cuadrado | 18 × 18 (3–21) | ventana, tabla, cuadrícula |
| Vertical | 16 × 20 (4–20 × 2–22) | documento, móvil, calculadora |
| Horizontal | 20 × 16 (2–22 × 4–20) | carpeta, foto, escritorio |
| Marca suelta | 16 (4–20) | más, menos, flechas; aspa 12 en diagonal (6–18) |

Área viva 2–22. Solo los iconos que ya vienen del panel (wifi, volumen,
brillo, rayo) salen de ella, porque se copian tal cual.

## Trazo, huecos y radios

| Constante | Valor | Dónde |
|---|---|---|
| `W` trazo | 2,4 | toda línea visible: marcas, flechas, chevrons, aros, lupa |
| `F` fino | 1,8 | solo cifras, colgantes, patas de chip y el glifo dentro de una insignia |
| `G` hueco | 1,6 | líneas recortadas dentro de un relleno (tapa, ranura, pliegue) |
| `H` aislamiento | 1,4 | aire entre dos piezas superpuestas: tachado, insignia, documento trasero |
| Radio grande | 3,5 | cuerpos ≥ 14 |
| Radio medio | 2,5 | cuerpos 8–14 |
| Radio pequeño | 1,2–1,6 | piezas < 8, barras con extremos redondos (alto/2) |

Puntas y uniones siempre redondas. Nada de contornos finos de 1–1,5.

## Piezas compartidas

- **Tachado**: diagonal (3,3)→(21,21) del panel, a `W`, con aislamiento `H`.
- **Insignia**: círculo r 4,5 en (17,5 17,5), abajo a la derecha, aislada `H`;
  su glifo va recortado a `F`. Aviso de notificación: punto arriba a la derecha.
- **Marca en círculo**: glifo recortado a `W` dentro del círculo Ø20, con ±4 de
  alcance (check, aspa, más, flecha, i, !).
- **Lupa**: aro r 7 en (10,5 10,5), mango hasta (20,5 20,5); el ± dentro
  alcanza ±2,3, lo que deja 2,3 de aire hasta el aro (con ±2,6 se veía
  macizo, comprobado en Chrome).
- **Flecha**: cabeza de brazos 6,5 a 45°, asta de 15,5.
- **Chevron**: 7,5 × 15.
- **Puntos**: rellenos r 2 (más opciones); recortados r 1,2.

## Óptica

- Los triángulos (reproducir, siguiente) se desplazan 0,8 hacia donde apuntan.
- El aspa es 12 en diagonal y el más 16 en recto: así pesan lo mismo.
- Capa secundaria al 50 % solo para «hay algo detrás» (usuarios, apilar,
  pantalla externa) y para niveles apagados.

## Color

Glifo en `currentColor`. Dentro de una máscara el blanco y el negro son fijos
(`#fff` / `#000`): si se tiñen, el icono desaparece en tema claro.

## Variantes

La cantidad sale de variantes sistemáticas, no de dibujos nuevos. Se generan en
`iconos.js` (`VAR`, `CON_VARIANTES`) desde el glifo base:

- `-circulo`: disco Ø20 con el glifo recortado a 0,55. El trazo del glifo
  sube a 3,3 antes de encoger, para que quede en `F` = 1,8; sin compensar
  salía a 1,3, más débil que el resto.
- `-tachado`: la barra común con su halo `H`. No se aplica a formas que caen
  sobre la diagonal (teléfono, luna) ni a las que tienen recortes interiores
  que la barra trocea (escudo, altavoz). Tampoco al reloj, que se confunde
  con «prohibido».
- `-mas` / `-comprobado`: insignia abajo a la derecha.

Para un glifo nuevo, la variante se añade a la lista y se mira en Chrome antes
de darla por buena.

## Referencia: el lienzo «Iconos del panel de Ajustes» (2026-12-17)

La estética la marcan los macizos ya dibujados en ese lienzo (artboard
«Dentro de los apartados», bloque «Identifican algo: macizos»). 52 de ellos
entran en el juego copiados tal cual: 45 sustituyen a los nuestros y 7 son
nuevos (notas, comprimido, diagnóstico, limpieza, accesibilidad, control
táctil y sin sonido). La batería no se toca: sigue siendo la píldora del panel.

Cambia lo que mandaba más arriba:
- **Área viva 1–23**, no 2–22. Medido a 96 px, los macizos del lienzo tenían el
  lado mayor en 21 de mediana, con una cobertura del 37,5 %. Los nuestros
  estaban en 18,5 y 25,9 %.
- Los dibujos propios se agrandan desde el centro (`AGRANDAR` en `iconos.js`),
  hasta ×1,135 o lo que quepa en 1,2–22,8, **sin** compensar el trazo. El peso
  efectivo pasa así de 2,4 a ~2,7, el del lienzo. Después del cambio la
  cobertura mediana es del 36,9 %.
- Para los recortes de los dibujos nuevos, usa 1,9 como en el lienzo.
