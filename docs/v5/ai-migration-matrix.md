# Matriz de Inventario y Migración de MateTic AI Local (`[IA-01]`..`[IA-05]`)

**Fecha:** 2026-12-15  
**Archivo fuente de presentación:** `js/tools/ai-assistant-ui.js` (2,396 líneas) + `css/components.css`  
**Regla de no pérdida (`[IA-03]`):** Ningún elemento funcional, ID, `data-*` o ajuste desaparece.  
**Regla de acceso (`[IA-04]`):** Ninguna función que se alcanzaba en `≤ 2` toques pasa a requerir más.

---

## 1. Inventario de componentes y matriz de migración

| Control / Elemento (antes) | ID / Selector actual | Función | Ubicación nueva (v5) | Toques (antes → después) | Estado |
|---|---|---|---|---|---|
| Botón flotante de acceso rápido (FAB) | `#btn-floating-matetic-ai` / `.floating-ai-fab` | Abrir MateTic AI desde cualquier pantalla | Esquina inferior derecha (`bottom/right` con `safe-area-inset-*`), apariencia intacta | `1 → 1` | `HECHO-VERIFICADO` |
| Acceso en menú lateral | `#btn-sidebar-matetic-ia` | Abrir MateTic AI con logo oficial | Sidebar lateral (misma ubicación, estilo unificado) | `1 → 1` | `HECHO-VERIFICADO` |
| Cabecera de IA | `#ai-gemini-topbar` | Estado, acceso a chats, selector modelo, nuevo chat | Zona de Estado compacta (`56px`) arriba del canvas | `0 → 0` | `HECHO-VERIFICADO` |
| Botón abrir panel de chats | `#btn-ai-toggle-chats` | Abrir/cerrar historial | Barra de estado (móvil/colapso) + sidebar fijo `272px` en escritorio | `1 → 0 (escritorio) / 1 (móvil)` | `HECHO-VERIFICADO` |
| Chip de modelo/motor activo | `#btn-ai-toggle-models` / `#ai-model-chip-label` | Mostrar modelo activo y abrir catálogo | Chip prominente con indicador de estado en Zona de Estado + botón «Modelos» | `1 → 1` | `HECHO-VERIFICADO` |
| Indicador descarga en curso | `#ai-status-dot` / `#ai-model-chip-label` | Mostrar progreso si descarga sigue activa | Badge persistente en Zona de Estado con % en vivo (`[IA-36]`) | `0 → 0` | `HECHO-VERIFICADO` |
| Panel/Catálogo de modelos | `#ai-models-panel` / `#ai-models-list` | Ver, buscar, filtrar, descargar, activar y borrar modelos | Slide-over escritorio / Bottom-sheet amplio móvil + acceso directo desde bienvenida | `1 → 1` | `HECHO-VERIFICADO` |
| Buscador y filtros de modelos | `#ai-models-search` / `#ai-models-filters` | Filtrar catálogo (Todos/Descargados/Por tipo) | Cabecera fija del Catálogo de Modelos | `1 → 1` | `HECHO-VERIFICADO` |
| Tarjeta de modelo individual | `.ai-model-card` (`data-ai-model-origin`, etc.) | Descargar, Activar, Usar, Pausar/Cancelar, Borrar, Info `!` | Tarjeta grande táctil con 1 CTA contextual + barra progreso + badge «Activo» | `1 → 1` | `HECHO-VERIFICADO` |
| Aviso de plataforma | `#ai-platform-notice` | Informar soporte web vs Android | Banner compacto en cabecera del Catálogo y bienvenida primer uso | `0 → 0` | `HECHO-VERIFICADO` |
| Banner activar modelo descargado | `#ai-activate-banner` / `#btn-ai-quick-activate` | Activar rápidamente modelo ya descargado | Banner contextual en Zona de Estado/Conversación | `1 → 1` | `HECHO-VERIFICADO` |
| Panel de chats guardados | `#ai-chats-panel` / `#ai-chats-list` | Listar, buscar, abrir, renombrar, borrar, nuevo chat | Columna izquierda persistente (`272px`) en escritorio; drawer en móvil | `1 → 0 (escritorio) / 1 (móvil)` | `HECHO-VERIFICADO` |
| Acciones por chat | `#btn-ai-new-chat`, `[data-ai-open-chat]`, `[data-ai-rename-chat]`, `[data-ai-delete-chat]`, `#btn-ai-delete-all-chats` | Gestión de conversaciones locales | Integradas en `#ai-chats-panel` con confirmación destructiva | `1 → 1` | `HECHO-VERIFICADO` |
| Hilo de conversación | `#ai-chat-thread` | Contenedor único de mensajes y bienvenida | Zona de Conversación (`max-width: 780px` centrado, scroll único) | `0 → 0` | `HECHO-VERIFICADO` |
| Bienvenida y sugerencias | `.ai-chat-empty` / `[data-ai-suggest]` | Saludo, 4 sugerencias y cita matemática | Hero editorial de bienvenida + tarjeta de catálogo si no hay modelo + grid 2×2 | `1 → 1` | `HECHO-VERIFICADO` |
| Guía inicial de privacidad | `#ai-how-it-works-box` / `#btn-ai-welcome-accept` / `#btn-ai-open-legal` | Aviso 1ra vez de privacidad local | Tarjeta limpia dismissible en bienvenida | `1 → 1` | `HECHO-VERIFICADO` |
| Burbujas usuario / IA + acciones | `.ai-chat-bubble`, `.ai-assistant-msg-row`, copiar/repetir/editar/regenerar | Lectura matemática y acciones de mensaje | Alineación diferenciada, estrella `matetic-ai-star.png`, KaTeX con scroll interno | `1 → 1` | `HECHO-VERIFICADO` |
| Compositor inferior | `#ai-gemini-dock` / `#ai-assistant-form` / `#ai-assistant-input` | Escribir consulta | Dock anclado inferior con `visualViewport` + chips rápidos arriba | `0 → 0` | `HECHO-VERIFICADO` |
| Botón enviar / detener | `#btn-ai-send` (`.is-stopping`) | Enviar consulta o detener generación | Acción primaria circular `≥ 44×44 px` | `1 → 1` | `HECHO-VERIFICADO` |
| Opciones (estilo, pensamiento, longitud) | `#ai-options-popover` / `#btn-ai-options-pill` (`data-ai-length`, etc.) | Elegir modo, esfuerzo y longitud | Chips resumen visibles en compositor + popover segmentado en 1 toque | `1 → 1` | `HECHO-VERIFICADO` |
| Editor y teclado matemático | `#ai-math-composer-panel`, `#btn-ai-toggle-math-kb`, `#ai-math-kb-notice`, `#ai-math-preview-visual`, `#ai-math-preview-text`, `#btn-ai-math-insert`, `#ai-math-visual-kb` | Construir expresiones e insertarlas | Panel/hoja encima del compositor sin tapar input ni envío; teclas `≥ 44×44 px` por pestañas | `1 → 1` | `HECHO-VERIFICADO` |
| Cámara / OCR y adjunto | `#btn-ai-attach-image`, `#ai-photo-source-popover`, `#btn-ai-photo-camera`, `#btn-ai-photo-gallery`, `#ai-image-preview-chip`, `#btn-ai-remove-image` | Adjuntar imagen o capturar con cámara | Botón en barra del compositor + popover cámara/galería + chip vista previa | `1 → 1` | `HECHO-VERIFICADO` |
| Visor de imagen (Lightbox) y Confirmación | `.ai-image-lightbox`, `.ai-confirm-overlay` | Zoom de foto y confirmación borrado | Conservados con `z-index > 10035` (por debajo de `.ML__keyboard: 10090`) | `1 → 1` | `HECHO-VERIFICADO` |
