# Diseño del portfolio

La web es el **editor de un motor de juego**. Cada cosa que se enseña es un objeto que se selecciona y se inspecciona.

## Paneles

| Zona | Qué hace |
|---|---|
| Barra de menú | Nombre, accesos (Perfil, Proyectos, Contacto), idioma ES/EN, GitHub, LinkedIn |
| Jerarquía (solo escritorio) | Árbol: Escena (Diego, Modelos) y Proyectos |
| Viewport | Pestañas Escena / Juego. Escena: modelo 3D + nombre, o la vista previa del proyecto. Juego: el proyecto web jugable dentro de un iframe escalado a 1280×800 |
| Inspector | Detalles del objeto seleccionado como componentes plegables |
| Recursos › Proyectos | Tarjetas de proyecto |
| Barra de estado | Ruta de la selección, ubicación, disponibilidad |

En móvil se apila: menú, viewport, proyectos, inspector y estado. La jerarquía se oculta.

## Color

Grises de editor y un acento que cambia con lo que se inspecciona (cada modelo y cada proyecto define el suyo en `src/data`). El acento vive en la variable CSS `--accent`.

| Token | Valor | Uso |
|---|---|---|
| `void` | `#1c1d21` | Fondo del viewport |
| `panel` | `#26272c` | Paneles |
| `raised` | `#303137` | Cabeceras, hover |
| `line` | `#3b3c43` | Bordes |
| `ink` | `#e6e6e9` | Texto principal |
| `dim` | `#a0a1aa` | Texto secundario |
| `faint` | `#73747e` | Iconos y texto decorativo |
| `onaccent` | `#16171a` | Texto sobre el acento |

## Tipografía

- **Archivo Variable**: interfaz a ancho normal; el nombre en ancho 125 % y peso 850.
- **IBM Plex Mono**: solo valores numéricos del inspector y teclas.
- Etiquetas en minúsculas normales (sin versalitas ni mayúsculas forzadas).

## Movimiento

- Una sola entrada orquestada: las letras del nombre al cargar.
- El modelo gira despacio; se detiene con `prefers-reduced-motion`.
- El resto del movimiento responde a acciones (hover en letras, cambio de selección).

## Añadir un proyecto

1. Añade una entrada en `src/data/projects.ts` (textos en `es` y `en`).
2. Pon la miniatura en `public/projects/` (WebP, ~900 px).
3. Si es un juego web, rellena `playUrl` y se podrá jugar en la pestaña Juego.
