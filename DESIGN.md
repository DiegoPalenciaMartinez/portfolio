# Diseño del portfolio

La web es el **editor de un motor de juego**. Cada cosa que se enseña es un objeto que se selecciona y se inspecciona.

## Paneles

| Zona | Qué hace |
|---|---|
| Barra de menú | Nombre, accesos (Perfil, Proyectos, Contacto), idioma ES/EN, GitHub, LinkedIn |
| Jerarquía (solo escritorio) | Objetos de escena: Diego (perfil), Contacto y el modelo activo |
| Viewport | Pestañas Escena / Juego. Escena: modelo 3D + nombre, o la vista previa del proyecto. Juego: el proyecto web jugable dentro de un iframe escalado a 1280×800 |
| Inspector | Detalles del objeto seleccionado como componentes plegables |
| Recursos (explorador) | Árbol de carpetas (Proyectos › Juegos / Gráficos y simulación, Modelos 3D), ruta, buscador y tamaño de miniaturas |
| Barra de estado | Ruta de la selección, ubicación, disponibilidad |

En móvil se apila: menú, viewport, proyectos, inspector y estado. La jerarquía se oculta.

## Color

Tema Obsidiana: cromo de editor casi negro, al estilo de Unreal 5, y un acento que cambia con lo que se inspecciona (cada modelo y cada proyecto define el suyo en `src/data`). El acento vive en la variable CSS `--accent`.

| Token | Valor | Uso |
|---|---|---|
| `void` | `#0a0a0c` | Fondo del viewport |
| `panel` | `#121215` | Paneles |
| `raised` | `#1c1c21` | Cabeceras, hover |
| `line` | `#26262c` | Bordes |
| `ink` | `#ececef` | Texto principal |
| `dim` | `#9c9ca6` | Texto secundario |
| `faint` | `#6c6c76` | Iconos y texto decorativo |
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

1. Añade una entrada en `src/data/projects.ts` (textos en `es` y `en`) con su `category`.
2. Pon la miniatura en `public/projects/` (WebP, ~900 px).
3. Si es un juego web, rellena `playUrl` y se podrá jugar en la pestaña Juego.

## Contacto

Los enlaces están en `LINKS` (`src/components/editor/state.ts`). Si se rellena `email`, aparece en la vista de contacto con un botón de copiar.
