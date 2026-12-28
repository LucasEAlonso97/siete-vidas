# Siete vidas

Me gustan los gatos. Mucho. Así que cuando me puse a hacer juegos, todos me salieron con bigotes.

Siete vidas es una colección de siete juegos originales para el navegador, con un mismo elenco de siete gatos: Mora, Tito, Pelusa, Carbón, Fideo, Niebla y Ñoqui.

| Juego | De qué va |
|---|---|
| [Siesta de gatos](siesta/) | Lógica, con una partida nueva por día |
| [Truco de gatos](truco/) | Truco argentino mano a mano contra rivales que mienten |
| [Gato en la mesada](mesada/) | Reflejos con un solo botón |
| [Mudanza de gatos](mudanza/) | Encastre, con 30 cajas y un generador sin límite |
| [¿Quién se comió el atún?](atun/) | Deducción, con 30 casos y uno que siempre miente |
| [Las siete de la mañana](desayuno/) | Colas de informática (FIFO, round robin, prioridades) servidas como desayuno |
| [Salto a la heladera](salto/) | Puntería y física en 20 niveles |

Se juega en la compu o en el celular, gratis y sin registrarse.

## Cómo está hecho

HTML, CSS y JavaScript, sin frameworks ni paso de compilación. Cada juego es un solo archivo `index.html` en su carpeta.

Para probarlo en tu computadora:

```
python3 -m http.server 8000
```

y abrí `http://localhost:8000`.

## Sumar un juego

1. Poné el juego en una carpeta nueva con su `index.html`.
2. Guardá su vista previa en `img/`, en formato WebP de 960 × 600.
3. Agregá una línea a la lista `JUEGOS` de `index.html`. La grilla se acomoda sola.
4. Para contar sus partidas, cargá `/contador.js` con `data-juego="id"`, llamá a `window.partida?.()` en la primera jugada y sumá el id a la tabla `privado.juegos` de Supabase.

## Contador de partidas

`contador.js` suma cada partida en Supabase y muestra los totales. Cada navegador se identifica con un número al azar: no se guardan nombres, correos ni direcciones. En `localhost` no se cuenta nada.

## Lo que comparten los juegos

`comun.js` tiene el botón de sonido, la vibración, el álbum de gatos, los desafíos por enlace y la tabla de récords. `ayuda.js` tiene las reglas ilustradas de cada juego, que se abren solas la primera vez. `sw.js` guarda el sitio para jugar sin conexión.

- **Álbum:** se guarda en cada navegador.
- **Desafíos:** el enlace lleva el código de la partida y el resultado a superar.
- **Récords:** Gato en la mesada y el modo sin fin de Las siete de la mañana. El servidor abre cada partida y rechaza puntajes imposibles para el tiempo jugado.

Las fuentes están en `fuentes/` con licencia SIL Open Font License.

## La casa, tu gato y el truco online

- **La casa** (`casa/`): se compra con los sobrecitos que se ganan jugando. Tocando a cada gato se lee su historia, que se abre a medida que ganás en su juego.
- **Tu gato** (`mi-gato/`): un editor de colores y dibujo. Aparece en la casa, en Gato en la mesada y en el truco online. Se guarda en el navegador.
- **Truco online:** el código está en `servidor/`, una función de Supabase que reparte, valida cada jugada y manda a cada jugador solo lo que puede ver. `node servidor/prueba.js` simula 60 partidos y revisa que no se filtren cartas.
- **Fechas especiales:** están en `gatos.js`, en la función `fecha`.

## Fuentes del sitio

La carpeta `fuente/` tiene los originales con los que se arma lo que está publicado: los juegos sin la barra de arriba, la portada, la casa y lo compartido (`fuente/sitio/`), que no incluyen el servidor del truco, que está en `servidor/`. `fuente/armar.py` junta todo en `dist/`, saca las vistas previas con Chrome y revisa los enlaces. Antes de correrlo hay que ajustar la ruta `R` del principio y tener instalados Playwright, Pillow y las fuentes de `@fontsource`. Para cambiar algo, editá en `fuente/` y no en las carpetas publicadas, porque se pisan al armar.
