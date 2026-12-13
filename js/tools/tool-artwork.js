/* ==========================================================================
   MATETIC - Emblemas SVG Ilustrados para Herramientas No Teóricas
   Archivo: js/tools/tool-artwork.js
   Provee ilustraciones vectoriales limpias con gradientes únicos (sin URLs
   externas ni emojis planos) para Práctica Diaria, PrepMat, Editor,
   Graficador, Calculadora, Solucionador, Formularios y Cuaderno.
   ========================================================================== */

window.MatInteractiva = window.MatInteractiva || {};

(function (ns) {
  'use strict';

  let uidCounter = 0;

  function nextUid(prefix) {
    uidCounter += 1;
    return `${prefix}-${uidCounter}`;
  }

  const TOOL_PALETTES = {
    'practica-diaria': { c1: '#059669', c2: '#0d9488', c3: '#06b6d4', label: 'Práctica Diaria' },
    prepmat:           { c1: '#4338ca', c2: '#6366f1', c3: '#f59e0b', label: 'PrepMat Exámenes' },
    editor:            { c1: '#6d28d9', c2: '#4f46e5', c3: '#38bdf8', label: 'Editor Matemático' },
    graficador:        { c1: '#1d4ed8', c2: '#0284c7', c3: '#22d3ee', label: 'Graficador' },
    calculadora:       { c1: '#1e293b', c2: '#334155', c3: '#f59e0b', label: 'Calculadora Científica' },
    solucionador:      { c1: '#0f766e', c2: '#2563eb', c3: '#34d399', label: 'Resolución Guiada' },
    formularios:       { c1: '#1e40af', c2: '#3b82f6', c3: '#60a5fa', label: 'Formularios' },
    cuaderno:          { c1: '#0369a1', c2: '#2563eb', c3: '#818cf8', label: 'Cuaderno Imprimible' }
  };

  function buildInnerShapes(toolId, accentId) {
    switch (toolId) {
      case 'practica-diaria':
        return `
          <circle cx="24" cy="24" r="14.5" stroke="rgba(255,255,255,0.38)" stroke-width="1.8" stroke-dasharray="4 3"/>
          <circle cx="24" cy="24" r="9.5" stroke="rgba(255,255,255,0.75)" stroke-width="1.8"/>
          <path d="M25.5 11.5L17.5 24.5H23.8L22.2 36.5L31.5 22.8H25L25.5 11.5Z" fill="#ffffff" stroke="url(#${accentId})" stroke-width="1.1" stroke-linejoin="round"/>
          <circle cx="34.5" cy="13.5" r="2.2" fill="#fde047"/>
        `;
      case 'prepmat':
        return `
          <path d="M24 9.5L36 14.5V23.8C36 31 30.8 36.6 24 38.8C17.2 36.6 12 31 12 23.8V14.5L24 9.5Z" fill="rgba(255,255,255,0.16)" stroke="#ffffff" stroke-width="1.9" stroke-linejoin="round"/>
          <path d="M18.5 24.2L22.3 28L30.2 19.6" stroke="#fde047" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
          <circle cx="24" cy="15.2" r="1.6" fill="#ffffff"/>
        `;
      case 'editor':
        return `
          <rect x="9.5" y="10.5" width="29" height="27" rx="6" fill="rgba(255,255,255,0.14)" stroke="rgba(255,255,255,0.55)" stroke-width="1.5"/>
          <path d="M30.5 16.5H17.5L24.5 24L17.5 31.5H30.5" stroke="#ffffff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
          <circle cx="33.5" cy="14" r="2.2" fill="#67e8f9"/>
        `;
      case 'graficador':
        return `
          <path d="M11 35H37M14 11V38" stroke="rgba(255,255,255,0.65)" stroke-width="1.8" stroke-linecap="round"/>
          <path d="M14 31C18.5 16 23.5 16 26.5 24C29.5 32 33 28 36 14" stroke="#ffffff" stroke-width="2.5" stroke-linecap="round"/>
          <line x1="19" y1="26" x2="33" y2="14" stroke="#fde047" stroke-width="1.8" stroke-dasharray="3 2.5" stroke-linecap="round"/>
          <circle cx="26" cy="20" r="2.6" fill="#fde047"/>
        `;
      case 'calculadora':
        return `
          <rect x="13" y="9.5" width="22" height="29" rx="4.5" fill="rgba(255,255,255,0.14)" stroke="#ffffff" stroke-width="1.8"/>
          <rect x="16.5" y="13" width="15" height="6.5" rx="1.5" fill="#fde047"/>
          <circle cx="18.5" cy="24" r="1.7" fill="#ffffff"/>
          <circle cx="24" cy="24" r="1.7" fill="#ffffff"/>
          <circle cx="29.5" cy="24" r="1.7" fill="#fde047"/>
          <circle cx="18.5" cy="29.5" r="1.7" fill="#ffffff"/>
          <circle cx="24" cy="29.5" r="1.7" fill="#ffffff"/>
          <rect x="27.8" y="27.8" width="3.4" height="7.5" rx="1.4" fill="#fde047"/>
          <circle cx="18.5" cy="34.2" r="1.7" fill="#ffffff"/>
          <circle cx="24" cy="34.2" r="1.7" fill="#ffffff"/>
        `;
      case 'solucionador':
        return `
          <circle cx="24" cy="24" r="13.5" fill="rgba(255,255,255,0.12)" stroke="#ffffff" stroke-width="1.8"/>
          <polygon points="24,13 28.5,24 24,35 19.5,24" fill="rgba(255,255,255,0.22)" stroke="#ffffff" stroke-width="1.4" stroke-linejoin="round"/>
          <polygon points="24,13 28,24 24,24" fill="#fde047"/>
          <circle cx="24" cy="24" r="2.2" fill="#ffffff"/>
        `;
      case 'formularios':
        return `
          <rect x="12" y="10" width="24" height="28" rx="4" fill="rgba(255,255,255,0.14)" stroke="#ffffff" stroke-width="1.8"/>
          <path d="M17.5 19H30.5M20.5 19V29M27.5 19V29" stroke="#ffffff" stroke-width="2.2" stroke-linecap="round"/>
          <line x1="17" y1="33" x2="31" y2="33" stroke="#bae6fd" stroke-width="1.8" stroke-linecap="round"/>
        `;
      case 'cuaderno':
        return `
          <rect x="12.5" y="10" width="23" height="28" rx="4" fill="rgba(255,255,255,0.14)" stroke="#ffffff" stroke-width="1.8"/>
          <path d="M17 16H31M17 22H31M17 28H26" stroke="rgba(255,255,255,0.78)" stroke-width="1.7" stroke-linecap="round"/>
          <path d="M27.5 31.5L35 24L37.5 26.5L30 34H27.5V31.5Z" fill="#fde047" stroke="#ffffff" stroke-width="1" stroke-linejoin="round"/>
        `;
      default:
        return `
          <circle cx="24" cy="24" r="12" stroke="#ffffff" stroke-width="2"/>
          <path d="M18 24H30M24 18V30" stroke="#fde047" stroke-width="2.4" stroke-linecap="round"/>
        `;
    }
  }

  function getEmblem(toolId, size = 48) {
    const pal = TOOL_PALETTES[toolId] || TOOL_PALETTES['practica-diaria'];
    const bgId = nextUid('ta-bg');
    const accId = nextUid('ta-ac');
    const px = Math.max(18, Math.round(Number(size) || 48));
    return `
      <svg class="tool-artwork-svg" viewBox="0 0 48 48" width="${px}" height="${px}" fill="none" role="img" aria-label="${pal.label}">
        <defs>
          <linearGradient id="${bgId}" x1="4" y1="4" x2="44" y2="44" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="${pal.c1}"/>
            <stop offset="58%" stop-color="${pal.c2}"/>
            <stop offset="100%" stop-color="${pal.c3}"/>
          </linearGradient>
          <linearGradient id="${accId}" x1="12" y1="12" x2="36" y2="36" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#ffffff"/>
            <stop offset="100%" stop-color="#bae6fd"/>
          </linearGradient>
        </defs>
        <rect x="2" y="2" width="44" height="44" rx="13" fill="url(#${bgId})"/>
        <rect x="2.75" y="2.75" width="42.5" height="42.5" rx="12.25" stroke="rgba(255,255,255,0.30)" stroke-width="1.2"/>
        ${buildInnerShapes(toolId, accId)}
      </svg>
    `.trim();
  }

  function getMiniIcon(toolId) {
    return getEmblem(toolId, 24);
  }

  ns.ToolArtwork = {
    TOOL_PALETTES,
    getEmblem,
    getMiniIcon
  };
})(window.MatInteractiva);
