/* ==========================================================================
   MATETIC - Emblemas SVG Minimalistas para Apartados, Herramientas y Materias
   Archivo: js/tools/tool-artwork.js
   Diseños geométricos minimalistas en zona segura (12..36 sobre 48x48)
   conservando el tono y color distintivo de cada apartado sin desbordes.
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
    dashboard:         { c1: '#4338ca', c2: '#5146e5', c3: '#06b6d4', label: 'Panel Principal' },
    'practica-diaria': { c1: '#059669', c2: '#0d9488', c3: '#14b8a6', label: 'Práctica Diaria' },
    diagnostico:       { c1: '#0d9488', c2: '#2563eb', c3: '#38bdf8', label: 'Mi Ruta y Diagnóstico' },
    prepmat:           { c1: '#4338ca', c2: '#5146e5', c3: '#f59e0b', label: 'PrepMat Exámenes' },
    editor:            { c1: '#6d28d9', c2: '#5146e5', c3: '#38bdf8', label: 'Editor Matemático' },
    graficador:        { c1: '#1d4ed8', c2: '#0284c7', c3: '#22d3ee', label: 'Graficador' },
    calculadora:       { c1: '#1e293b', c2: '#334155', c3: '#f59e0b', label: 'Calculadora Científica' },
    solucionador:      { c1: '#0f766e', c2: '#2563eb', c3: '#34d399', label: 'Resolución Guiada' },
    formularios:       { c1: '#1e40af', c2: '#3b82f6', c3: '#60a5fa', label: 'Formularios' },
    cuaderno:          { c1: '#0369a1', c2: '#2563eb', c3: '#818cf8', label: 'Cuaderno Imprimible' },
    milimetrica:       { c1: '#0369a1', c2: '#0284c7', c3: '#38bdf8', label: 'Hojas Milimétricas' },
    procedimiento:     { c1: '#0f766e', c2: '#0d9488', c3: '#2dd4bf', label: 'Hoja de Procedimiento' },
    hojas:             { c1: '#1d4ed8', c2: '#4f46e5', c3: '#818cf8', label: 'Hojas Raya / Cuadrícula' },
    legal:             { c1: '#334155', c2: '#1e293b', c3: '#0f172a', label: 'Legal y Privacidad' },
    'numerus-cas':     { c1: '#312e81', c2: '#4f46e5', c3: '#eab308', label: 'NUMERUS CAS' }
  };

  const SUBJECT_PALETTES = {
    'notacion-matematica': { c1: '#0f766e', c2: '#0d9488', c3: '#2dd4bf', label: 'Expresiones y Notación Matemática' },
    aritmetica:            { c1: '#2563eb', c2: '#3b82f6', c3: '#60a5fa', label: 'Aritmética' },
    algebra:               { c1: '#1d4ed8', c2: '#2563eb', c3: '#6366f1', label: 'Álgebra' },
    geometria:             { c1: '#0284c7', c2: '#0ea5e9', c3: '#38bdf8', label: 'Geometría Euclidiana' },
    'geometria-analitica': { c1: '#0369a1', c2: '#0284c7', c3: '#22d3ee', label: 'Geometría Analítica y Cónicas' },
    trigonometria:         { c1: '#0d9488', c2: '#14b8a6', c3: '#2dd4bf', label: 'Trigonometría' },
    funciones:             { c1: '#4f46e5', c2: '#6366f1', c3: '#818cf8', label: 'Funciones' },
    limites:               { c1: '#4338ca', c2: '#4f46e5', c3: '#818cf8', label: 'Límites' },
    derivadas:             { c1: '#1e40af', c2: '#1d4ed8', c3: '#3b82f6', label: 'Derivadas' },
    integrales:            { c1: '#1e3a8a', c2: '#1e40af', c3: '#3b82f6', label: 'Integrales' },
    calculo:               { c1: '#0f172a', c2: '#1e293b', c3: '#3b82f6', label: 'Cálculo diferencial e integral' },
    'algebra-lineal':      { c1: '#6d28d9', c2: '#7c3aed', c3: '#a78bfa', label: 'Álgebra Lineal y Vectores' },
    probabilidad:          { c1: '#047857', c2: '#059669', c3: '#34d399', label: 'Probabilidad y Estadística' }
  };

  function buildInnerShapes(toolId) {
    switch (toolId) {
      case 'dashboard':
        return `
          <rect x="13" y="13" width="9" height="9" rx="2.5" stroke="#ffffff" stroke-width="2.1"/>
          <rect x="26" y="13" width="9" height="9" rx="2.5" fill="rgba(255,255,255,0.22)" stroke="#ffffff" stroke-width="2.1"/>
          <rect x="13" y="26" width="9" height="9" rx="2.5" fill="rgba(255,255,255,0.22)" stroke="#ffffff" stroke-width="2.1"/>
          <rect x="26" y="26" width="9" height="9" rx="2.5" stroke="#a7f3d0" stroke-width="2.1"/>
        `;
      case 'practica-diaria':
        return `
          <circle cx="24" cy="24" r="11.5" stroke="rgba(255,255,255,0.45)" stroke-width="1.8"/>
          <path d="M25.5 13.5L18.5 24.5H24L22.5 34.5L29.5 23.5H24L25.5 13.5Z" fill="#ffffff" stroke="#ffffff" stroke-width="1.2" stroke-linejoin="round"/>
        `;
      case 'diagnostico':
        return `
          <circle cx="24" cy="24" r="11" stroke="rgba(255,255,255,0.55)" stroke-width="1.9"/>
          <polygon points="24,15 27.5,24 24,33 20.5,24" fill="none" stroke="#ffffff" stroke-width="1.8" stroke-linejoin="round"/>
          <polygon points="24,15 27.5,24 24,24" fill="#fde047"/>
          <circle cx="24" cy="24" r="1.8" fill="#ffffff"/>
        `;
      case 'prepmat':
        return `
          <path d="M24 12.5L34 16.5V23.5C34 29.6 29.6 34.2 24 36C18.4 34.2 14 29.6 14 23.5V16.5L24 12.5Z" fill="rgba(255,255,255,0.14)" stroke="#ffffff" stroke-width="2" stroke-linejoin="round"/>
          <path d="M19.5 24L22.6 27.2L29 20.4" stroke="#fde047" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
        `;
      case 'editor':
        return `
          <path d="M30.5 15.5H17.5L24.5 24L17.5 32.5H30.5" stroke="#ffffff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
          <circle cx="32.5" cy="15.5" r="2" fill="#67e8f9"/>
        `;
      case 'graficador':
        return `
          <path d="M13 33.5H35M14.5 13.5V35" stroke="rgba(255,255,255,0.6)" stroke-width="1.9" stroke-linecap="round"/>
          <path d="M15 30C19 18.5 23 18.5 26 24C29 29.5 32 26.5 34.5 16" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round"/>
          <circle cx="26" cy="24" r="2.3" fill="#fde047"/>
        `;
      case 'calculadora':
        return `
          <rect x="15" y="12.5" width="18" height="23" rx="3.5" fill="rgba(255,255,255,0.12)" stroke="#ffffff" stroke-width="1.9"/>
          <rect x="18" y="15.8" width="12" height="4.5" rx="1.2" fill="#fde047"/>
          <circle cx="19.5" cy="24.5" r="1.4" fill="#ffffff"/>
          <circle cx="24" cy="24.5" r="1.4" fill="#ffffff"/>
          <circle cx="28.5" cy="24.5" r="1.4" fill="#fde047"/>
          <circle cx="19.5" cy="29.8" r="1.4" fill="#ffffff"/>
          <circle cx="24" cy="29.8" r="1.4" fill="#ffffff"/>
          <circle cx="28.5" cy="29.8" r="1.4" fill="#fde047"/>
        `;
      case 'solucionador':
        return `
          <circle cx="16.5" cy="31.5" r="2.8" fill="#ffffff"/>
          <circle cx="24" cy="24" r="2.8" fill="#a7f3d0"/>
          <circle cx="31.5" cy="16.5" r="2.8" fill="#fde047"/>
          <path d="M18.6 29.4L21.9 26.1M26.1 21.9L29.4 18.6" stroke="#ffffff" stroke-width="2" stroke-linecap="round"/>
        `;
      case 'formularios':
        return `
          <rect x="14.5" y="13" width="19" height="22" rx="3" fill="rgba(255,255,255,0.12)" stroke="#ffffff" stroke-width="1.9"/>
          <path d="M19 20H29M21.5 20V28.5M26.5 20V28.5" stroke="#ffffff" stroke-width="2.1" stroke-linecap="round"/>
        `;
      case 'cuaderno':
        return `
          <rect x="14.5" y="13" width="19" height="22" rx="3" fill="rgba(255,255,255,0.12)" stroke="#ffffff" stroke-width="1.9"/>
          <path d="M18.5 19H29.5M18.5 24H29.5M18.5 29H25" stroke="#ffffff" stroke-width="1.9" stroke-linecap="round"/>
        `;
      case 'milimetrica':
        return `
          <rect x="14" y="14" width="20" height="20" rx="2.5" stroke="#ffffff" stroke-width="1.9"/>
          <path d="M20.6 14V34M27.3 14V34M14 20.6H34M14 27.3H34" stroke="rgba(255,255,255,0.65)" stroke-width="1.4"/>
        `;
      case 'procedimiento':
        return `
          <rect x="14.5" y="13" width="19" height="22" rx="3" stroke="#ffffff" stroke-width="1.9"/>
          <path d="M18.5 19.5L20.5 21.5L23.5 18M18.5 27.5L20.5 29.5L23.5 26M25.5 20H29.5M25.5 28H29.5" stroke="#ffffff" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/>
        `;
      case 'hojas':
        return `
          <rect x="14.5" y="13" width="19" height="22" rx="3" stroke="#ffffff" stroke-width="1.9"/>
          <path d="M18.5 18.5H29.5M18.5 24H29.5M18.5 29.5H29.5" stroke="rgba(255,255,255,0.85)" stroke-width="1.8" stroke-linecap="round"/>
        `;
      case 'legal':
        return `
          <path d="M24 14V33M17 33H31M16 19H32" stroke="#ffffff" stroke-width="2" stroke-linecap="round"/>
          <path d="M16 19L13.5 25H18.5L16 19ZM32 19L29.5 25H34.5L32 19Z" stroke="#cbd5e1" stroke-width="1.7" stroke-linejoin="round"/>
        `;
      case 'numerus-cas':
        return `
          <ellipse cx="24" cy="24" rx="11.5" ry="4.5" transform="rotate(-30 24 24)" stroke="rgba(255,255,255,0.75)" stroke-width="1.7"/>
          <ellipse cx="24" cy="24" rx="11.5" ry="4.5" transform="rotate(30 24 24)" stroke="rgba(255,255,255,0.75)" stroke-width="1.7"/>
          <circle cx="24" cy="24" r="2.8" fill="#fde047"/>
        `;
      default:
        return `
          <circle cx="24" cy="24" r="10" stroke="#ffffff" stroke-width="2"/>
          <path d="M19 24H29M24 19V29" stroke="#fde047" stroke-width="2.2" stroke-linecap="round"/>
        `;
    }
  }

  function buildSubjectShapes(subjectId) {
    switch (subjectId) {
      case 'notacion-matematica':
        return `
          <circle cx="24" cy="17.5" r="2.3" fill="#ffffff"/>
          <circle cx="17.5" cy="29" r="2.3" fill="#ffffff"/>
          <circle cx="30.5" cy="29" r="2.3" fill="#a7f3d0"/>
        `;
      case 'aritmetica':
        return `
          <line x1="15" y1="24" x2="33" y2="24" stroke="#ffffff" stroke-width="2.6" stroke-linecap="round"/>
          <circle cx="24" cy="16.5" r="2.3" fill="#ffffff"/>
          <circle cx="24" cy="31.5" r="2.3" fill="#bae6fd"/>
        `;
      case 'algebra':
        return `
          <path d="M16 18L26 30M26 18L16 30" stroke="#ffffff" stroke-width="2.6" stroke-linecap="round"/>
          <path d="M29.5 16.5C31.5 15 33.5 16 33.5 17.8C33.5 19.8 29.5 21.5 29.5 23H34" stroke="#bae6fd" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/>
        `;
      case 'geometria':
        return `
          <polygon points="24,14 34,32 14,32" fill="rgba(255,255,255,0.14)" stroke="#ffffff" stroke-width="2.3" stroke-linejoin="round"/>
          <path d="M18.5 32V27.5H23" stroke="#bae6fd" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
        `;
      case 'geometria-analitica':
        return `
          <circle cx="24" cy="24" r="9.5" stroke="#ffffff" stroke-width="2.1"/>
          <path d="M12.5 24H35.5M24 12.5V35.5" stroke="rgba(255,255,255,0.65)" stroke-width="1.7" stroke-linecap="round"/>
          <circle cx="24" cy="24" r="2.2" fill="#fde047"/>
        `;
      case 'trigonometria':
        return `
          <circle cx="24" cy="24" r="10.5" stroke="#ffffff" stroke-width="2.1"/>
          <line x1="15.5" y1="24" x2="32.5" y2="24" stroke="#a7f3d0" stroke-width="2" stroke-linecap="round"/>
        `;
      case 'funciones':
        return `
          <path d="M14 31C18 17 22 17 24 24C26 31 30 31 34 17" stroke="#ffffff" stroke-width="2.5" stroke-linecap="round"/>
          <circle cx="24" cy="24" r="2.2" fill="#c7d2fe"/>
        `;
      case 'limites':
        return `
          <path d="M14.5 24H29.5M25.5 19.5L30 24L25.5 28.5" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
          <circle cx="33" cy="24" r="2.4" stroke="#a5b4fc" stroke-width="2" fill="none"/>
        `;
      case 'derivadas':
        return `
          <path d="M14 31C18.5 19 29.5 19 34 29" stroke="rgba(255,255,255,0.6)" stroke-width="2" stroke-linecap="round"/>
          <line x1="15" y1="23" x2="33" y2="15" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round"/>
          <circle cx="24" cy="19" r="2.3" fill="#fde047"/>
        `;
      case 'integrales':
        return `
          <path d="M28.5 15C26 14 24.2 15.8 24 19L23.5 29C23.3 32.2 21.5 34 19 33" stroke="#ffffff" stroke-width="2.7" stroke-linecap="round"/>
          <path d="M28 29H33.5M30.8 26.2V31.8" stroke="#93c5fd" stroke-width="1.8" stroke-linecap="round"/>
        `;
      case 'calculo':
        return `
          <path d="M22.5 15.5C20.2 14.5 18.8 16.2 18.6 19.2L18.2 28.8C18 31.8 16.6 33.5 14.5 32.5" stroke="#ffffff" stroke-width="2.5" stroke-linecap="round"/>
          <path d="M27.5 20.5C30 18.5 33 20.5 33 25C33 29 30.5 31.5 28 31.5C25.8 31.5 25 29.8 25.5 27.8C26.2 25.5 29.8 25.2 32.5 26.8" stroke="#60a5fa" stroke-width="2.2" stroke-linecap="round"/>
        `;
      case 'algebra-lineal':
        return `
          <path d="M17.5 14.5H14.5V33.5H17.5M30.5 14.5H33.5V33.5H30.5" stroke="#ffffff" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/>
          <circle cx="20.5" cy="20.5" r="1.8" fill="#fde047"/>
          <circle cx="27.5" cy="20.5" r="1.8" fill="#ffffff"/>
          <circle cx="20.5" cy="27.5" r="1.8" fill="#ffffff"/>
          <circle cx="27.5" cy="27.5" r="1.8" fill="#fde047"/>
        `;
      case 'probabilidad':
        return `
          <path d="M14 31.5C18 31.5 20.5 16.5 24 16.5C27.5 16.5 30 31.5 34 31.5" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round"/>
          <line x1="24" y1="16.5" x2="24" y2="31.5" stroke="rgba(255,255,255,0.45)" stroke-width="1.5" stroke-dasharray="2.5 2.5"/>
        `;
      default:
        return `
          <circle cx="24" cy="24" r="9.5" stroke="#ffffff" stroke-width="2.2"/>
        `;
    }
  }

  function renderEmblemSvg(pal, innerMarkup, size = 48) {
    const bgId = nextUid('ta-bg');
    const px = Math.max(18, Math.round(Number(size) || 48));
    return `
      <svg class="tool-artwork-svg" viewBox="0 0 48 48" width="${px}" height="${px}" preserveAspectRatio="xMidYMid meet" fill="none" role="img" aria-label="${pal.label}">
        <defs>
          <linearGradient id="${bgId}" x1="4" y1="4" x2="44" y2="44" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="${pal.c1}"/>
            <stop offset="58%" stop-color="${pal.c2}"/>
            <stop offset="100%" stop-color="${pal.c3}"/>
          </linearGradient>
        </defs>
        <rect x="2" y="2" width="44" height="44" rx="13" fill="url(#${bgId})"/>
        <rect x="2.75" y="2.75" width="42.5" height="42.5" rx="12.25" stroke="rgba(255,255,255,0.24)" stroke-width="1"/>
        ${innerMarkup}
      </svg>
    `.trim();
  }

  function getEmblem(toolId, size = 48) {
    const pal = TOOL_PALETTES[toolId] || TOOL_PALETTES['practica-diaria'];
    return renderEmblemSvg(pal, buildInnerShapes(toolId), size);
  }

  function getMiniIcon(toolId) {
    return getEmblem(toolId, 24);
  }

  function getSubjectEmblem(subjectId, size = 48) {
    const pal = SUBJECT_PALETTES[subjectId] || TOOL_PALETTES.dashboard;
    return renderEmblemSvg(pal, buildSubjectShapes(subjectId), size);
  }

  function getSubjectMiniIcon(subjectId) {
    return getSubjectEmblem(subjectId, 24);
  }

  ns.ToolArtwork = {
    TOOL_PALETTES,
    SUBJECT_PALETTES,
    getEmblem,
    getMiniIcon,
    getSubjectEmblem,
    getSubjectMiniIcon
  };
})(window.MatInteractiva);
