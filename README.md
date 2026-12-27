# Siete vidas

Me gustan los gatos. Mucho. Así que cuando me puse a hacer juegos, todos me salieron con bigotes.

Siete vidas es una colección de siete juegos originales para el navegador, con un mismo elenco de ocho gatos: Mora, Tito, Pelusa, Carbón, Canela, Fideo, Niebla y Ñoqui.

| Juego | De qué va |
|---|---|
| [Siesta de gatos](siesta/) | Lógica, con una partida nueva por día |
| [Truco de gatos](truco/) | Truco argentino mano a mano contra rivales que mienten |
| [Gato en la mesada](mesada/) | Reflejos con un solo botón |
| [Mudanza de gatos](mudanza/) | Encastre, con 30 cajas y un generador sin límite |
| [¿Quién se comió el atún?](atun/) | Deducción, con doce casos y uno que siempre miente |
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
