# NORTHSIDE — Barbería en Mar del Plata

Página web estática, rápida y adaptable a celulares y computadoras, diseñada para convertir visitas en reservas directas por WhatsApp.

## Estructura del proyecto

```
northside-barberia/
├── index.html          # Estructura semántica y SEO básico
├── css/
│   └── styles.css      # Paleta negro/blanco/beige, tipografía, responsive y animaciones
├── js/
│   ├── config.js       # Datos editables (WhatsApp, dirección, horarios, servicios y precios)
│   └── main.js         # Filtros, enlaces dinámicos de WhatsApp, lightbox, menú móvil y scroll reveal
├── assets/
│   └── images/         # Fotografías editoriales de barbería
└── README.md
```

## Cómo personalizar los datos del local

Abrí [`js/config.js`](js/config.js) y actualizá:

- `whatsappNumber`: número real en formato internacional sin `+` ni espacios (ej. `5492231234567`).
- `phoneDisplay`: cómo se muestra el teléfono al público.
- `addressShort`, `addressLine1`, `addressLine2`, `mapsUrl`: dirección exacta y enlace real de Google Maps.
- `instagramHandle`, `instagramUrl`: usuario y URL de Instagram.
- `hoursSummary` y `hoursSchedule`: horarios reales de atención.
- `services`: lista de servicios, duración, precio y descripción.

> Los valores incluidos actualmente (teléfono `5492230000000`, dirección de ejemplo y precios) son referencias editables para que no se invente información falsa.

## Cómo abrirla localmente

Podés abrir `index.html` directamente en el navegador o usar cualquier servidor estático local (por ejemplo `python -m http.server` dentro de esta carpeta).
