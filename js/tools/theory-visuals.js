/* ==========================================================================
   MATETIC - Visualizaciones SVG Explicativas para Teoría (54 Temas)
   Archivo: js/tools/theory-visuals.js
   Genera diagramas vectoriales inline 100 % locales, matemáticamente precisos
   y adaptables a tema claro/oscuro e impresión mediante variables CSS.
   ========================================================================== */

window.MatInteractiva = window.MatInteractiva || {};

(function (ns) {
  'use strict';

  const SVG_NS = 'http://www.w3.org/2000/svg';

  const PAL = {
    primary: 'var(--primary-600, #4f46e5)',
    primarySoft: 'var(--primary-100, #e0e7ff)',
    primaryDeep: 'var(--primary-700, #4338ca)',
    cyan: 'var(--accent-cyan, #0284c7)',
    cyanSoft: 'var(--accent-cyan-light, #e0f2fe)',
    teal: 'var(--accent-teal, #0d9488)',
    tealSoft: 'var(--accent-teal-light, #f0fdfa)',
    success: 'var(--success-600, #059669)',
    successSoft: 'var(--success-100, #d1fae5)',
    warning: 'var(--warning-600, #d97706)',
    warningSoft: 'var(--warning-100, #fef3c7)',
    danger: 'var(--danger-600, #dc2626)',
    dangerSoft: 'var(--danger-100, #fee2e2)',
    text: 'var(--text-main, #0f172a)',
    textSec: 'var(--text-secondary, #1e293b)',
    muted: 'var(--text-muted, #475569)',
    light: 'var(--text-light, #64748b)',
    surface: 'var(--bg-surface-solid, #ffffff)',
    surfaceAlt: 'var(--bg-surface-alt, #f1f5f9)',
    grid: 'var(--border-light, #cbd5e1)',
    border: 'var(--border-medium, #94a3b8)',
    fontSans: "var(--font-sans, 'Inter', -apple-system, BlinkMacSystemFont, sans-serif)",
    fontMath: "var(--font-math, 'Cambria Math', Georgia, serif)",
    fontMono: "var(--font-mono, ui-monospace, Consolas, monospace)"
  };

  let uidCounter = 0;
  let activeSvgWidth = 560;
  function uid(prefix) {
    uidCounter += 1;
    return `tv-${prefix || 'id'}-${uidCounter}`;
  }

  function hasKatex() {
    return typeof window !== 'undefined' && Boolean(window.katex && typeof window.katex.renderToString === 'function');
  }

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function escSafeAttr(str) {
    return esc(latexToReadableUnicode(str));
  }

  function latexToReadableUnicode(str) {
    let s = String(str == null ? '' : str)
      .replace(/\$+/g, '')
      .replace(/\\text\{([^}]*)\}/g, '$1')
      .replace(/\\operatorname\{([^}]*)\}/g, '$1')
      .replace(/\\frac\{([^}]*)\}\{([^}]*)\}/g, '($1)/($2)')
      .replace(/\\sqrt\[([^\]]+)\]\{([^}]*)\}/g, '$1√($2)')
      .replace(/\\sqrt\{([^}]*)\}/g, '√($1)')
      .replace(/\\int_\{?([^}\s^]+)\}?\^\{?([^}\s]+)\}?/g, '∫[$1..$2] ')
      .replace(/\\int/g, '∫')
      .replace(/\\sum/g, '∑')
      .replace(/\\prod/g, '∏')
      .replace(/\\lim_\{([^}]*)\}/g, 'lím($1) ')
      .replace(/\\lim/g, 'lím')
      .replace(/\\alpha/g, 'α')
      .replace(/\\beta/g, 'β')
      .replace(/\\gamma/g, 'γ')
      .replace(/\\delta/g, 'δ')
      .replace(/\\Delta/g, 'Δ')
      .replace(/\\theta/g, 'θ')
      .replace(/\\lambda/g, 'λ')
      .replace(/\\mu/g, 'μ')
      .replace(/\\sigma/g, 'σ')
      .replace(/\\pi/g, 'π')
      .replace(/\\infty/g, '∞')
      .replace(/\\neq|\\ne/g, '≠')
      .replace(/\\leq|\\le/g, '≤')
      .replace(/\\geq|\\ge/g, '≥')
      .replace(/\\approx/g, '≈')
      .replace(/\\equiv/g, '≡')
      .replace(/\\pm/g, '±')
      .replace(/\\cdot/g, '·')
      .replace(/\\times/g, '×')
      .replace(/\\to|\\rightarrow/g, '→')
      .replace(/\\Rightarrow/g, '⇒')
      .replace(/\\Leftrightarrow/g, '⇔')
      .replace(/\\partial/g, '∂')
      .replace(/\\nabla/g, '∇')
      .replace(/\\mathbb\{([A-Z])\}/g, '$1')
      .replace(/\\,/g, ' ')
      .replace(/\\;/g, ' ')
      .replace(/\\!/g, '')
      .replace(/\\([a-zA-Z]+)/g, '$1')
      .replace(/_\{([^}]*)\}/g, '_$1')
      .replace(/\^\{([^}]*)\}/g, '^$1')
      .replace(/[{}]/g, '')
      .replace(/\s+/g, ' ')
      .trim();
    return s;
  }

  function hasMathForSvg(text) {
    const s = String(text || '');
    if (!s) return false;
    if (/\$[^$]+\$/.test(s)) return true;
    if (/^-?\d+(?:\.\d+)?%?$/.test(s.trim())) return false;
    if (/^[A-Za-zΩ]$/.test(s.trim())) return false;
    return /[=≠≤≥≈≡→⇒⇔↔∴∵∀∃∈∉⊂⊆∪∩∞√∛±∓×÷∂∇∫∑∏Δθπλσμκ⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻ⁿˣʸⁱᶜ₀₁₂₃₄₅₆₇₈₉ₐₑₒₓᵢₙⱼₖᵧᵇℕℤℚℝℂ½⅓¼¾^_]|(?:f|g|h|p|q|s|v|a|P|Q|R|T|z|Re|Im)\([^)]+\)|\b(?:sen|cos|tan|cot|sec|csc|ln|log|lim|det|exp|Dom|Ran|MCD|MCM)\b|\b[a-zA-Z]\/[a-zA-Z0-9]\b/.test(s);
  }

  function renderSvgRichHtml(str) {
    const raw = String(str == null ? '' : str);
    if (!raw) return '';
    if (!hasKatex()) return esc(latexToReadableUnicode(raw));

    const katexOpts = { displayMode: false, output: 'html', throwOnError: true, strict: false, trust: true };
    const useCachedRender = Boolean(ns.MathRenderer && typeof ns.MathRenderer.renderMath === 'function');
    const toLatex = (ns.MathRenderer && typeof ns.MathRenderer.unicodeMathToLatex === 'function')
      ? ns.MathRenderer.unicodeMathToLatex
      : null;

    const parts = raw.split(/(\$\$[\s\S]+?\$\$|\$[^$\n]+?\$)/g);
    return parts.map((part, idx) => {
      if (!part) return '';
      if (idx % 2 === 1) {
        const inner = part.replace(/^\$\$?|\$\$?$/g, '').trim();
        try {
          return useCachedRender ? ns.MathRenderer.renderMath(inner, false) : window.katex.renderToString(inner, katexOpts);
        } catch (_) {
          return esc(latexToReadableUnicode(inner));
        }
      }
      if (!toLatex || !hasMathForSvg(part)) {
        return esc(part);
      }
      // Si todo el fragmento es una expresión corta/título matemático o contiene tokens matemáticos claros
      const segRe = /(?:\[[a-zA-Z0-9_'()\s+\-−·*/]+\](?:\s*d[a-zA-Z])?|(?:[a-zA-Z](?:_[a-zA-Z0-9]+|[₀₁₂₃₄₅₆₇₈₉ₐₑₒₓᵢₙⱼₖᵧ]+|'|′)?(?:\([^()\n]{1,22}\))?|[⁰¹²³⁴⁵⁶⁷⁸⁹]+|[Δ∇∂ℕℤℚℝℂθπλσμκ∞])(?:\s*[+\-−·×÷]\s*[a-zA-Z0-9_⁰¹²³⁴⁵⁶⁷⁸⁹₀₁₂₃₄₅₆₇₈₉′'()√∛½⅓¼¾]+)*\s*(?:=|≠|≤|≥|≈|≡|→|⇒|⇔|∈|∉|⊂|⊆)\s*[a-zA-Z0-9_⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻ⁿˣʸⁱᶜ₀₁₂₃₄₅₆₇₈₉ₐₑₒₓᵢₙⱼₖᵧᵇ′'()[\]{}|√∛½⅓¼¾Δ∇∂ℕℤℚℝℂθπλσμκ∞+\-−·×÷/]+(?:(?:,\s*|\s*[+\-−·×÷]\s*)[a-zA-Z0-9_⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻ⁿˣʸⁱᶜ₀₁₂₃₄₅₆₇₈₉ₐₑₒₓᵢₙⱼₖᵧᵇ′'()[\]{}|√∛½⅓¼¾Δ∇∂ℕℤℚℝℂθπλσμκ∞+\-−·×÷/]+)*(?=[\s.,;:!?)]|$)|\b(?:d|∂)[a-zA-Z]\/(?:d|∂)[a-zA-Z]\b|[\(\[]\s*[-+−]?[0-9a-zA-Zπ∞]+\s*,\s*[-+−]?[0-9a-zA-Zπ∞]+\s*[\)\]](?:\s*[∪∩]\s*[\(\[]\s*[-+−]?[0-9a-zA-Zπ∞]+\s*,\s*[-+−]?[0-9a-zA-Zπ∞]+\s*[\)\]])?|(?:\b(?:sen|cos|tan|cot|sec|csc|ln|log|lim|det|exp|Dom|Ran|MCD|MCM)|\b[a-zA-Z](?:_[a-zA-Z0-9]+|[₀₁₂₃₄₅₆₇₈₉ₐₑₒₓᵢₙⱼₖᵧ]+|'|′){0,2})\([^()\n]{1,28}\)(?:\s*\/\s*(?:\([^()\n]{1,20}\)|[a-zA-Z0-9]+))?|(?:\(?[−\-]?[a-zA-Z0-9√∛]+(?:[⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻ⁿˣʸⁱᶜ]+(?:\/[⁰¹²³⁴⁵⁶⁷⁸⁹]+)?|[₀₁₂₃₄₅₆₇₈₉ₐₑₒₓᵢₙⱼₖᵧᵇ]+)\)?(?:\s*[+\-−∓·×]\s*[a-zA-Z0-9√∛⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻ⁿˣʸⁱᶜ₀₁₂₃₄₅₆₇₈₉]+)*)|ⁿ?[√∛]\([^()\n]{1,24}\)|ⁿ?[√∛][a-zA-Z0-9]+|\b\d+\s*×\s*\d+\b|±[a-zA-Z0-9]+\/[a-zA-Z0-9]+|[ℕℤℚℝℂ][⁰¹²³⁴⁵⁶⁷⁸⁹ⁿ]*|[⇒⇔↔∴∵→≠≤≥≈≡±∓∞∀∃∈∉⊂⊆∪∩■Δ∇∂πθφλσμκ])/g;
      let last = 0;
      let res = '';
      let m;
      while ((m = segRe.exec(part)) !== null) {
        if (m.index > last) res += esc(part.slice(last, m.index));
        const tok = m[0];
        const trimmed = tok.trim();
        const wordCheck = trimmed.replace(/(?:^|[^a-zA-Z])(sen|cos|tan|cot|sec|csc|ln|log|lim|det|exp|Dom|Ran|MCD|MCM|sup|inf)(?=$|[^a-zA-Z])/g, '');
        if (!trimmed || /[a-zA-ZáéíóúñÁÉÍÓÚÑ]{3,}/.test(wordCheck)) {
          res += esc(tok);
        } else {
          const ltx = toLatex(trimmed);
          let rendered = '';
          if (ltx) {
            try {
              rendered = useCachedRender ? ns.MathRenderer.renderMath(ltx, false) : window.katex.renderToString(ltx, katexOpts);
            } catch (_) {
              rendered = '';
            }
          }
          if (rendered) {
            const lead = tok.slice(0, tok.indexOf(trimmed));
            const trail = tok.slice(tok.indexOf(trimmed) + trimmed.length);
            res += esc(lead) + rendered + esc(trail);
          } else {
            res += esc(tok);
          }
        }
        last = m.index + tok.length;
      }
      if (last < part.length) res += esc(part.slice(last));
      return res;
    }).join('');
  }

  function svgHeader(w, text) {
    if (!text) return '';
    if (hasKatex()) {
      return `<foreignObject x="10" y="3" width="${fmt(w - 20)}" height="32"><div class="tv-fo-wrap" style="font-size:12px;"><div class="tv-fo-header">${renderSvgRichHtml(text)}</div></div></foreignObject>`;
    }
    const clean = latexToReadableUnicode(text);
    const maxW = w - 24;
    const estW = clean.length * 12.2 * 0.54;
    const fsz = estW > maxW ? Math.max(9.5, (12.2 * maxW) / estW) : 12.2;
    return txt(w / 2, 22, clean, { size: fsz, bold: true, color: PAL.text });
  }

  function fmt(n) {
    if (!Number.isFinite(n)) return '0';
    const r = Math.round(n * 100) / 100;
    return Object.is(r, -0) ? '0' : String(r);
  }

  function clamp(v, lo, hi) {
    return Math.max(lo, Math.min(hi, v));
  }

  function wrapSvg(w, h, ariaLabel, body, defs) {
    const safeW = Number.isFinite(w) && w > 0 ? w : 560;
    const safeH = Number.isFinite(h) && h > 0 ? h : 280;
    return [
      `<svg xmlns="${SVG_NS}" viewBox="0 0 ${fmt(safeW)} ${fmt(safeH)}" preserveAspectRatio="xMidYMid meet" role="img" aria-label="${esc(ariaLabel)}" class="theory-visual-svg">`,
      defs ? `<defs>${defs}</defs>` : '',
      `<rect x="2" y="2" width="${fmt(safeW - 4)}" height="${fmt(safeH - 4)}" rx="10" fill="${PAL.surfaceAlt}" fill-opacity="0.36" stroke="${PAL.grid}" stroke-width="0.9" stroke-opacity="0.65"/>`,
      body,
      '</svg>'
    ].join('');
  }

  function markerArrow(id, color) {
    return `<marker id="${esc(id)}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="${color}"/></marker>`;
  }

  function labelPill(x, y, text, opts) {
    const o = opts || {};
    const rawSize = Number(o.size) || 11.5;
    const size = rawSize < 11.5 ? Math.max(11.4, rawSize + 0.6) : rawSize;
    const anchor = o.anchor || 'middle';
    const color = o.color || PAL.text;
    const rawStr = String(text || '');

    if (hasKatex() && (o.math || hasMathForSvg(rawStr))) {
      const hasInt = rawStr.includes('∫');
      const boxW = Math.min(activeSvgWidth - 12, Math.max(110, rawStr.length * (size * 0.62) + 42));
      const boxH = Math.max(hasInt ? 34 : 30, size * (hasInt ? 2.7 : 2.35));
      let fx = x - boxW / 2;
      if (anchor === 'start') fx = x - 4;
      if (anchor === 'end') fx = x - boxW + 4;
      fx = clamp(fx, 4, Math.max(4, activeSvgWidth - boxW - 4));
      const fy = Math.max(2, y - boxH / 2);
      const alignCls = anchor === 'start' ? ' is-start' : (anchor === 'end' ? ' is-end' : '');
      const borderCol = o.stroke || PAL.grid;
      return `<foreignObject x="${fmt(fx)}" y="${fmt(fy)}" width="${fmt(boxW)}" height="${fmt(boxH)}"><div class="tv-fo-wrap${alignCls}" style="font-size:${fmt(size)}px;"><span class="tv-fo-pill" style="color:${color};border-color:${borderCol};">${renderSvgRichHtml(rawStr)}</span></div></foreignObject>`;
    }

    const str = latexToReadableUnicode(rawStr);
    const maxAvail = activeSvgWidth - 12;
    let adjSize = size;
    let estW = Math.max(26, str.length * (adjSize * 0.60) + 12);
    if (estW > maxAvail) {
      adjSize = Math.max(9.2, (adjSize * maxAvail) / estW);
      estW = maxAvail;
    }
    const estH = adjSize + 7;
    let rx = x - estW / 2;
    if (anchor === 'start') rx = x - 4;
    if (anchor === 'end') rx = x - estW + 4;
    rx = clamp(rx, 4, Math.max(4, activeSvgWidth - estW - 4));
    const tx = anchor === 'start' ? rx + 4 : (anchor === 'end' ? rx + estW - 4 : rx + estW / 2);
    const ry = y - estH / 2;
    const font = o.math ? PAL.fontMath : PAL.fontSans;
    const weight = o.bold ? '700' : '600';
    return [
      `<rect x="${fmt(rx)}" y="${fmt(ry)}" width="${fmt(estW)}" height="${fmt(estH)}" rx="5" fill="${PAL.surface}" fill-opacity="0.92" stroke="${o.stroke || PAL.grid}" stroke-width="0.9"/>`,
      `<text x="${fmt(tx)}" y="${fmt(y + adjSize * 0.34)}" text-anchor="${anchor}" fill="${color}" font-family="${font}" font-size="${fmt(adjSize)}" font-weight="${weight}">${esc(str)}</text>`
    ].join('');
  }

  function txt(x, y, text, opts) {
    const o = opts || {};
    const rawSize = Number(o.size) || 12;
    const size = rawSize < 11 ? Math.max(11.2, rawSize + 0.8) : (rawSize < 12 ? rawSize + 0.4 : rawSize);
    const anchor = o.anchor || 'middle';
    const color = o.color || PAL.text;
    const rawStr = String(text == null ? '' : text);

    if (hasKatex() && (hasMathForSvg(rawStr) || (o.math && rawStr.trim().length > 2))) {
      const hasInt = rawStr.includes('∫');
      const boxW = Math.min(activeSvgWidth - 12, Math.max(96, rawStr.length * (size * 0.62) + 34));
      const boxH = Math.max(hasInt ? 34 : 24, size * (hasInt ? 2.7 : 2.15));
      let fx = x - boxW / 2;
      if (anchor === 'start') fx = x - 2;
      if (anchor === 'end') fx = x - boxW + 2;
      fx = clamp(fx, 4, Math.max(4, activeSvgWidth - boxW - 4));
      const fy = Math.max(2, y - boxH * 0.62);
      const alignCls = anchor === 'start' ? ' is-start' : (anchor === 'end' ? ' is-end' : '');
      const fw = o.bold ? '700' : (o.weight || '500');
      return `<foreignObject x="${fmt(fx)}" y="${fmt(fy)}" width="${fmt(boxW)}" height="${fmt(boxH)}"><div class="tv-fo-wrap${alignCls}" style="font-size:${fmt(size)}px;font-weight:${fw};color:${color};"><span class="tv-fo-text">${renderSvgRichHtml(rawStr)}</span></div></foreignObject>`;
    }

    const clean = latexToReadableUnicode(rawStr);
    const font = o.math ? PAL.fontMath : (o.mono ? PAL.fontMono : PAL.fontSans);
    const weight = o.bold ? '700' : (o.weight || '500');
    const style = o.italic ? ' font-style="italic"' : '';
    let adjX = x;
    let adjSize = size;
    const estW = clean.length * adjSize * 0.55;
    if (anchor === 'middle') {
      if (estW > activeSvgWidth - 12) {
        adjSize = Math.max(9.2, (adjSize * (activeSvgWidth - 12)) / estW);
      }
      const hw = (clean.length * adjSize * 0.55) / 2;
      adjX = clamp(x, 6 + hw, Math.max(6 + hw, activeSvgWidth - 6 - hw));
    } else if (anchor === 'start' && x + estW > activeSvgWidth - 6) {
      adjX = Math.max(6, activeSvgWidth - 6 - estW);
    } else if (anchor === 'end' && x - estW < 6) {
      adjX = Math.min(activeSvgWidth - 6, 6 + estW);
    }
    return `<text x="${fmt(adjX)}" y="${fmt(y)}" text-anchor="${anchor}" fill="${color}" font-family="${font}" font-size="${fmt(adjSize)}" font-weight="${weight}"${style}>${esc(clean)}</text>`;
  }

  function toneColors(tone) {
    switch (tone) {
      case 'primary': return { fill: PAL.primarySoft, stroke: PAL.primary, text: PAL.primaryDeep };
      case 'cyan': return { fill: PAL.cyanSoft, stroke: PAL.cyan, text: PAL.cyan };
      case 'teal': return { fill: PAL.tealSoft, stroke: PAL.teal, text: PAL.teal };
      case 'success': return { fill: PAL.successSoft, stroke: PAL.success, text: PAL.success };
      case 'warning': return { fill: PAL.warningSoft, stroke: PAL.warning, text: PAL.warning };
      case 'danger': return { fill: PAL.dangerSoft, stroke: PAL.danger, text: PAL.danger };
      default: return { fill: PAL.surface, stroke: PAL.border, text: PAL.text };
    }
  }

  /* ========================================================================
     BUILDER 1: svgCartesianPlot
     ======================================================================== */
  function svgCartesianPlot(cfg) {
    const w = cfg.w || 560;
    const h = cfg.h || 290;
    const prevW = activeSvgWidth;
    activeSvgWidth = w;
    const pad = cfg.pad || { l: 46, r: 26, t: 24, b: 36 };
    const pw = w - pad.l - pad.r;
    const ph = h - pad.t - pad.b;
    const [xMin, xMax] = cfg.xRange || [-5, 5];
    const [yMin, yMax] = cfg.yRange || [-4, 4];
    const xSpan = xMax - xMin || 1;
    const ySpan = yMax - yMin || 1;

    const sx = (x) => pad.l + ((x - xMin) / xSpan) * pw;
    const sy = (y) => pad.t + ((yMax - y) / ySpan) * ph;

    const clipId = uid('clip');
    const arrAxis = uid('arr-ax');
    const arrPri = uid('arr-p');
    const arrCyan = uid('arr-c');
    const arrWarn = uid('arr-w');
    const arrSucc = uid('arr-s');
    const arrDang = uid('arr-d');

    const defs = [
      `<clipPath id="${clipId}"><rect x="${fmt(pad.l)}" y="${fmt(pad.t)}" width="${fmt(pw)}" height="${fmt(ph)}"/></clipPath>`,
      markerArrow(arrAxis, PAL.muted),
      markerArrow(arrPri, PAL.primary),
      markerArrow(arrCyan, PAL.cyan),
      markerArrow(arrWarn, PAL.warning),
      markerArrow(arrSucc, PAL.success),
      markerArrow(arrDang, PAL.danger)
    ].join('');

    const pickArrow = (col) => {
      if (col === PAL.cyan) return arrCyan;
      if (col === PAL.warning) return arrWarn;
      if (col === PAL.success) return arrSucc;
      if (col === PAL.danger) return arrDang;
      return arrPri;
    };

    const parts = [];
    // Plot frame background
    parts.push(`<rect x="${fmt(pad.l)}" y="${fmt(pad.t)}" width="${fmt(pw)}" height="${fmt(ph)}" fill="${PAL.surface}" stroke="${PAL.grid}" stroke-width="1"/>`);

    // Gridlines
    const xStep = cfg.xStep || (xSpan <= 6 ? 1 : (xSpan <= 14 ? 2 : Math.ceil(xSpan / 8)));
    const yStep = cfg.yStep || (ySpan <= 6 ? 1 : (ySpan <= 14 ? 2 : Math.ceil(ySpan / 6)));

    if (cfg.grid !== false) {
      const xStart = Math.ceil(xMin / xStep) * xStep;
      for (let x = xStart; x <= xMax + 1e-6; x += xStep) {
        const px = sx(x);
        parts.push(`<line x1="${fmt(px)}" y1="${fmt(pad.t)}" x2="${fmt(px)}" y2="${fmt(pad.t + ph)}" stroke="${PAL.grid}" stroke-width="0.7" stroke-opacity="0.65"/>`);
      }
      const yStart = Math.ceil(yMin / yStep) * yStep;
      for (let y = yStart; y <= yMax + 1e-6; y += yStep) {
        const py = sy(y);
        parts.push(`<line x1="${fmt(pad.l)}" y1="${fmt(py)}" x2="${fmt(pad.l + pw)}" y2="${fmt(py)}" stroke="${PAL.grid}" stroke-width="0.7" stroke-opacity="0.65"/>`);
      }
    }

    // Bands (epsilon-delta, confidence, shaded strips)
    const clipped = [];
    (cfg.bands || []).forEach((b) => {
      if (b.type === 'hband') {
        const y1 = sy(b.y0 + b.eps);
        const y2 = sy(b.y0 - b.eps);
        clipped.push(`<rect x="${fmt(pad.l)}" y="${fmt(Math.min(y1, y2))}" width="${fmt(pw)}" height="${fmt(Math.abs(y2 - y1))}" fill="${b.color || PAL.warning}" fill-opacity="${b.opacity || 0.16}"/>`);
        clipped.push(`<line x1="${fmt(pad.l)}" y1="${fmt(y1)}" x2="${fmt(pad.l + pw)}" y2="${fmt(y1)}" stroke="${b.color || PAL.warning}" stroke-width="1.1" stroke-dasharray="4 3"/>`);
        clipped.push(`<line x1="${fmt(pad.l)}" y1="${fmt(y2)}" x2="${fmt(pad.l + pw)}" y2="${fmt(y2)}" stroke="${b.color || PAL.warning}" stroke-width="1.1" stroke-dasharray="4 3"/>`);
      } else if (b.type === 'vband') {
        const x1 = sx(b.x0 - b.delta);
        const x2 = sx(b.x0 + b.delta);
        clipped.push(`<rect x="${fmt(Math.min(x1, x2))}" y="${fmt(pad.t)}" width="${fmt(Math.abs(x2 - x1))}" height="${fmt(ph)}" fill="${b.color || PAL.cyan}" fill-opacity="${b.opacity || 0.14}"/>`);
        clipped.push(`<line x1="${fmt(x1)}" y1="${fmt(pad.t)}" x2="${fmt(x1)}" y2="${fmt(pad.t + ph)}" stroke="${b.color || PAL.cyan}" stroke-width="1.1" stroke-dasharray="4 3"/>`);
        clipped.push(`<line x1="${fmt(x2)}" y1="${fmt(pad.t)}" x2="${fmt(x2)}" y2="${fmt(pad.t + ph)}" stroke="${b.color || PAL.cyan}" stroke-width="1.1" stroke-dasharray="4 3"/>`);
      }
    });

    // Shaded areas (definite integral, between curves, Riemann bars)
    (cfg.areas || []).forEach((ar) => {
      const col = ar.color || PAL.primary;
      const op = ar.opacity != null ? ar.opacity : 0.22;
      if (ar.type === 'riemann') {
        const n = Math.max(2, ar.n || 8);
        const dx = (ar.b - ar.a) / n;
        for (let i = 0; i < n; i += 1) {
          const xL = ar.a + i * dx;
          const xR = xL + dx;
          const xEval = ar.mode === 'right' ? xR : (ar.mode === 'mid' ? (xL + xR) / 2 : xL);
          const yVal = ar.fn(xEval);
          if (!Number.isFinite(yVal)) continue;
          const px1 = sx(xL);
          const px2 = sx(xR);
          const py0 = sy(0);
          const py1 = sy(yVal);
          clipped.push(`<rect x="${fmt(Math.min(px1, px2))}" y="${fmt(Math.min(py0, py1))}" width="${fmt(Math.abs(px2 - px1))}" height="${fmt(Math.abs(py1 - py0))}" fill="${col}" fill-opacity="${op}" stroke="${col}" stroke-width="1.1"/>`);
        }
      } else {
        const steps = ar.steps || 72;
        const ptsTop = [];
        const ptsBot = [];
        const fnTop = ar.fnTop || ar.fn;
        const fnBot = ar.fnBottom || (() => 0);
        for (let i = 0; i <= steps; i += 1) {
          const x = ar.a + ((ar.b - ar.a) * i) / steps;
          const yt = fnTop(x);
          const yb = fnBot(x);
          if (Number.isFinite(yt) && Number.isFinite(yb)) {
            ptsTop.push(`${fmt(sx(x))},${fmt(sy(yt))}`);
            ptsBot.push(`${fmt(sx(x))},${fmt(sy(yb))}`);
          }
        }
        if (ptsTop.length >= 2) {
          const d = `M ${ptsTop.join(' L ')} L ${ptsBot.reverse().join(' L ')} Z`;
          clipped.push(`<path d="${d}" fill="${col}" fill-opacity="${op}" stroke="none"/>`);
        }
      }
    });

    // Asymptotes
    (cfg.asymptotes || []).forEach((as) => {
      const col = as.color || PAL.danger;
      if (as.type === 'v' && Number.isFinite(as.x)) {
        const px = sx(as.x);
        clipped.push(`<line x1="${fmt(px)}" y1="${fmt(pad.t)}" x2="${fmt(px)}" y2="${fmt(pad.t + ph)}" stroke="${col}" stroke-width="1.6" stroke-dasharray="6 4"/>`);
      } else if (as.type === 'h' && Number.isFinite(as.y)) {
        const py = sy(as.y);
        clipped.push(`<line x1="${fmt(pad.l)}" y1="${fmt(py)}" x2="${fmt(pad.l + pw)}" y2="${fmt(py)}" stroke="${col}" stroke-width="1.6" stroke-dasharray="6 4"/>`);
      } else if (as.type === 'oblique') {
        const m = as.m || 0;
        const b = as.b || 0;
        clipped.push(`<line x1="${fmt(sx(xMin))}" y1="${fmt(sy(m * xMin + b))}" x2="${fmt(sx(xMax))}" y2="${fmt(sy(m * xMax + b))}" stroke="${col}" stroke-width="1.5" stroke-dasharray="6 4"/>`);
      }
    });

    // Curves y = f(x)
    (cfg.curves || []).forEach((c) => {
      const cMin = c.xMin != null ? c.xMin : xMin;
      const cMax = c.xMax != null ? c.xMax : xMax;
      const steps = c.steps || 180;
      const col = c.color || PAL.primary;
      const width = c.width || 2.5;
      const dash = c.dashed ? ' stroke-dasharray="6 4"' : '';
      let d = '';
      let prevY = null;
      let started = false;
      const jumpLimit = ySpan * 0.72;
      for (let i = 0; i <= steps; i += 1) {
        const x = cMin + ((cMax - cMin) * i) / steps;
        const y = c.fn(x);
        if (!Number.isFinite(y) || y < yMin - ySpan * 0.45 || y > yMax + ySpan * 0.45) {
          started = false;
          prevY = null;
          continue;
        }
        if (prevY !== null && Math.abs(y - prevY) > jumpLimit) {
          started = false;
        }
        const px = sx(x);
        const py = sy(y);
        d += started ? ` L ${fmt(px)} ${fmt(py)}` : ` M ${fmt(px)} ${fmt(py)}`;
        started = true;
        prevY = y;
      }
      if (d) {
        clipped.push(`<path d="${d.trim()}" fill="none" stroke="${col}" stroke-width="${fmt(width)}" stroke-linecap="round" stroke-linejoin="round"${dash}/>`);
      }
    });

    // Parametric curves (x(t), y(t))
    (cfg.parametric || []).forEach((pc) => {
      const steps = pc.steps || 180;
      const col = pc.color || PAL.primary;
      const width = pc.width || 2.5;
      const dash = pc.dashed ? ' stroke-dasharray="6 4"' : '';
      let d = '';
      let started = false;
      for (let i = 0; i <= steps; i += 1) {
        const t = pc.tMin + ((pc.tMax - pc.tMin) * i) / steps;
        const x = pc.fx(t);
        const y = pc.fy(t);
        if (!Number.isFinite(x) || !Number.isFinite(y)) {
          started = false;
          continue;
        }
        d += started ? ` L ${fmt(sx(x))} ${fmt(sy(y))}` : ` M ${fmt(sx(x))} ${fmt(sy(y))}`;
        started = true;
      }
      if (d) {
        clipped.push(`<path d="${d.trim()}" fill="${pc.fill || 'none'}" fill-opacity="${pc.fillOpacity || 0.14}" stroke="${col}" stroke-width="${fmt(width)}" stroke-linecap="round" stroke-linejoin="round"${dash}/>`);
      }
      if (Array.isArray(pc.arrowTs)) {
        pc.arrowTs.forEach((t0) => {
          const dt = (pc.tMax - pc.tMin) * 0.015;
          const x1 = pc.fx(t0);
          const y1 = pc.fy(t0);
          const x2 = pc.fx(t0 + dt);
          const y2 = pc.fy(t0 + dt);
          if (Number.isFinite(x1) && Number.isFinite(y1) && Number.isFinite(x2) && Number.isFinite(y2)) {
            clipped.push(`<line x1="${fmt(sx(x1))}" y1="${fmt(sy(y1))}" x2="${fmt(sx(x2))}" y2="${fmt(sy(y2))}" stroke="${col}" stroke-width="2.2" marker-end="url(#${pickArrow(col)})"/>`);
          }
        });
      }
    });

    // Segments (secants, tangents, normals, right triangles, vectors)
    (cfg.segments || []).forEach((sg) => {
      const col = sg.color || PAL.cyan;
      const width = sg.width || 1.9;
      const dash = sg.dashed ? ' stroke-dasharray="5 4"' : '';
      const mk = sg.arrow ? ` marker-end="url(#${pickArrow(col)})"` : '';
      clipped.push(`<line x1="${fmt(sx(sg.x1))}" y1="${fmt(sy(sg.y1))}" x2="${fmt(sx(sg.x2))}" y2="${fmt(sy(sg.y2))}" stroke="${col}" stroke-width="${fmt(width)}" stroke-linecap="round"${dash}${mk}/>`);
    });

    // Custom extra SVG inside plot clip
    if (typeof cfg.extraClipped === 'function') {
      clipped.push(cfg.extraClipped({ sx, sy, pad, pw, ph }));
    }

    parts.push(`<g clip-path="url(#${clipId})">${clipped.join('')}</g>`);

    // Axes
    const yAxisZero = sy(0);
    const xAxisZero = sx(0);
    if (yMin <= 0 && yMax >= 0) {
      parts.push(`<line x1="${fmt(pad.l)}" y1="${fmt(yAxisZero)}" x2="${fmt(pad.l + pw + 4)}" y2="${fmt(yAxisZero)}" stroke="${PAL.muted}" stroke-width="1.5" marker-end="url(#${arrAxis})"/>`);
    }
    if (xMin <= 0 && xMax >= 0) {
      parts.push(`<line x1="${fmt(xAxisZero)}" y1="${fmt(pad.t + ph)}" x2="${fmt(xAxisZero)}" y2="${fmt(pad.t - 4)}" stroke="${PAL.muted}" stroke-width="1.5" marker-end="url(#${arrAxis})"/>`);
    }

    // Axis ticks
    if (Array.isArray(cfg.xTicks)) {
      cfg.xTicks.forEach(([val, lbl]) => {
        const px = sx(val);
        const py = clamp(yAxisZero, pad.t, pad.t + ph);
        parts.push(`<line x1="${fmt(px)}" y1="${fmt(py - 3.5)}" x2="${fmt(px)}" y2="${fmt(py + 3.5)}" stroke="${PAL.muted}" stroke-width="1.1"/>`);
        parts.push(txt(px, pad.t + ph + 15, lbl, { size: 10.5, color: PAL.muted, math: true }));
      });
    } else if (cfg.showTicks !== false) {
      const xStart = Math.ceil(xMin / xStep) * xStep;
      for (let x = xStart; x <= xMax + 1e-6; x += xStep) {
        if (Math.abs(x) < 1e-6 && xMin < 0 && xMax > 0) continue;
        const px = sx(x);
        const py = clamp(yAxisZero, pad.t, pad.t + ph);
        parts.push(`<line x1="${fmt(px)}" y1="${fmt(py - 3)}" x2="${fmt(px)}" y2="${fmt(py + 3)}" stroke="${PAL.muted}" stroke-width="1"/>`);
        parts.push(txt(px, pad.t + ph + 14, fmt(x), { size: 10, color: PAL.muted }));
      }
    }

    if (Array.isArray(cfg.yTicks)) {
      cfg.yTicks.forEach(([val, lbl]) => {
        const py = sy(val);
        parts.push(`<line x1="${fmt(pad.l - 3.5)}" y1="${fmt(py)}" x2="${fmt(pad.l + 3.5)}" y2="${fmt(py)}" stroke="${PAL.muted}" stroke-width="1.1"/>`);
        parts.push(txt(pad.l - 8, py + 3.5, lbl, { size: 10.5, color: PAL.muted, anchor: 'end', math: true }));
      });
    } else if (cfg.showTicks !== false) {
      const yStart = Math.ceil(yMin / yStep) * yStep;
      for (let y = yStart; y <= yMax + 1e-6; y += yStep) {
        if (Math.abs(y) < 1e-6 && yMin < 0 && yMax > 0) continue;
        const py = sy(y);
        parts.push(`<line x1="${fmt(pad.l - 3)}" y1="${fmt(py)}" x2="${fmt(pad.l + 3)}" y2="${fmt(py)}" stroke="${PAL.muted}" stroke-width="1"/>`);
        parts.push(txt(pad.l - 7, py + 3.5, fmt(y), { size: 10, color: PAL.muted, anchor: 'end' }));
      }
    }

    // Axis titles
    const xLbl = String(cfg.xLabel || 'x');
    const xLblX = xLbl.length > 2 ? pad.l + pw - 2 : pad.l + pw + 8;
    const xLblAnchor = xLbl.length > 2 ? 'end' : 'start';
    const xLblY = xLbl.length > 2 ? clamp(yAxisZero, pad.t + 16, pad.t + ph - 10) - 8 : clamp(yAxisZero, pad.t + 12, pad.t + ph - 4) + 4;
    parts.push(txt(xLblX, xLblY, xLbl, { size: 11.5, color: PAL.text, anchor: xLblAnchor, math: true, italic: xLbl.length <= 2, bold: true }));
    parts.push(txt(clamp(xAxisZero, pad.l + 10, pad.l + pw - 10), pad.t - 9, cfg.yLabel || 'y', { size: 11.5, color: PAL.text, math: true, italic: true, bold: true }));

    // Points (solid or open holes) rendered above axes
    (cfg.points || []).forEach((pt) => {
      const px = sx(pt.x);
      const py = sy(pt.y);
      const col = pt.color || PAL.primary;
      const r = pt.r || 4.8;
      if (pt.hole) {
        parts.push(`<circle cx="${fmt(px)}" cy="${fmt(py)}" r="${fmt(r)}" fill="${PAL.surface}" stroke="${col}" stroke-width="2.3"/>`);
      } else {
        parts.push(`<circle cx="${fmt(px)}" cy="${fmt(py)}" r="${fmt(r)}" fill="${col}" stroke="${PAL.surface}" stroke-width="1.6"/>`);
      }
      if (pt.label) {
        parts.push(labelPill(px + (pt.dx || 0), py + (pt.dy || -16), pt.label, {
          size: 10.5,
          color: pt.labelColor || col,
          anchor: pt.anchor || 'middle',
          math: true,
          bold: true
        }));
      }
    });

    // Annotations
    (cfg.annotations || []).forEach((an) => {
      const px = an.px != null ? an.px : sx(an.x);
      const py = an.py != null ? an.py : sy(an.y);
      if (an.bg !== false) {
        parts.push(labelPill(px, py, an.text, {
          size: an.size || 11,
          color: an.color || PAL.text,
          anchor: an.anchor || 'middle',
          math: an.math !== false,
          bold: an.bold !== false,
          stroke: an.stroke || PAL.grid
        }));
      } else {
        parts.push(txt(px, py, an.text, {
          size: an.size || 11.5,
          color: an.color || PAL.text,
          anchor: an.anchor || 'middle',
          math: an.math !== false,
          bold: an.bold
        }));
      }
    });

    activeSvgWidth = prevW;
    return wrapSvg(w, h, cfg.ariaLabel || 'Gráfica cartesiana explicativa', parts.join(''), defs);
  }

  /* ========================================================================
     BUILDER 2: svgNumberLine
     ======================================================================== */
  function svgNumberLine(cfg) {
    const w = cfg.w || 560;
    const h = cfg.h || 220;
    const prevW = activeSvgWidth;
    activeSvgWidth = w;
    const arrId = uid('nl-arr');
    const defs = markerArrow(arrId, PAL.muted);
    const parts = [];

    if (cfg.header) {
      parts.push(svgHeader(w, cfg.header));
    }

    (cfg.lines || []).forEach((ln) => {
      const xL = ln.xL || 44;
      const xR = ln.xR || (w - 44);
      const y = ln.y || h / 2;
      const min = ln.min != null ? ln.min : -5;
      const max = ln.max != null ? ln.max : 5;
      const span = max - min || 1;
      const mapX = (v) => xL + ((v - min) / span) * (xR - xL);

      if (ln.title) {
        parts.push(txt(xL, y - 34, ln.title, { size: 11.5, anchor: 'start', bold: true, color: ln.titleColor || PAL.textSec }));
      }

      // Main real line with arrows on both ends
      parts.push(`<line x1="${fmt(xL - 10)}" y1="${fmt(y)}" x2="${fmt(xR + 10)}" y2="${fmt(y)}" stroke="${PAL.muted}" stroke-width="1.8" marker-start="url(#${arrId})" marker-end="url(#${arrId})"/>`);

      // Ticks
      const step = ln.step || 1;
      if (Array.isArray(ln.ticks)) {
        ln.ticks.forEach(([val, lbl]) => {
          const px = mapX(val);
          parts.push(`<line x1="${fmt(px)}" y1="${fmt(y - 5)}" x2="${fmt(px)}" y2="${fmt(y + 5)}" stroke="${PAL.muted}" stroke-width="1.2"/>`);
          parts.push(txt(px, y + 20, lbl, { size: 10.5, color: PAL.muted, math: true }));
        });
      } else {
        for (let v = Math.ceil(min / step) * step; v <= max + 1e-6; v += step) {
          const px = mapX(v);
          parts.push(`<line x1="${fmt(px)}" y1="${fmt(y - 4.5)}" x2="${fmt(px)}" y2="${fmt(y + 4.5)}" stroke="${PAL.muted}" stroke-width="1.1"/>`);
          parts.push(txt(px, y + 19, fmt(v), { size: 10.5, color: PAL.muted }));
        }
      }

      // Highlighted intervals / rays
      (ln.intervals || []).forEach((iv) => {
        const px1 = iv.fromInf ? xL - 8 : mapX(iv.a);
        const px2 = iv.toInf ? xR + 8 : mapX(iv.b);
        const col = iv.color || PAL.primary;
        parts.push(`<line x1="${fmt(px1)}" y1="${fmt(y)}" x2="${fmt(px2)}" y2="${fmt(y)}" stroke="${col}" stroke-width="6" stroke-opacity="0.35" stroke-linecap="round"/>`);
        parts.push(`<line x1="${fmt(px1)}" y1="${fmt(y)}" x2="${fmt(px2)}" y2="${fmt(y)}" stroke="${col}" stroke-width="3" stroke-linecap="round"/>`);
        if (iv.label) {
          parts.push(labelPill((px1 + px2) / 2, y - 19, iv.label, { size: 10.5, color: col, bold: true, math: true }));
        }
      });

      // Distance arches (e.g. |x - a| < r)
      (ln.arches || []).forEach((ar) => {
        const px1 = mapX(ar.a);
        const px2 = mapX(ar.b);
        const midX = (px1 + px2) / 2;
        const arcH = ar.height || 26;
        const col = ar.color || PAL.cyan;
        parts.push(`<path d="M ${fmt(px1)} ${fmt(y - 6)} Q ${fmt(midX)} ${fmt(y - arcH - 12)} ${fmt(px2)} ${fmt(y - 6)}" fill="none" stroke="${col}" stroke-width="1.7" stroke-dasharray="4 3"/>`);
        if (ar.label) {
          parts.push(labelPill(midX, y - arcH - 6, ar.label, { size: 10.5, color: col, bold: true, math: true }));
        }
      });

      // Sign chart regions
      (ln.signs || []).forEach((sg) => {
        const px1 = sg.a == null ? xL : mapX(sg.a);
        const px2 = sg.b == null ? xR : mapX(sg.b);
        const midX = (px1 + px2) / 2;
        const isPos = sg.sign === '+';
        const col = isPos ? PAL.success : PAL.danger;
        const bg = isPos ? PAL.successSoft : PAL.dangerSoft;
        parts.push(`<rect x="${fmt(px1 + 3)}" y="${fmt(y - 31)}" width="${fmt(Math.max(18, px2 - px1 - 6))}" height="21" rx="6" fill="${bg}" stroke="${col}" stroke-width="1.1"/>`);
        parts.push(txt(midX, y - 16.5, sg.text || sg.sign, { size: 11.5, bold: true, color: col }));
      });

      // Points (open / closed)
      (ln.points || []).forEach((pt) => {
        const px = mapX(pt.x);
        const col = pt.color || PAL.primary;
        if (pt.open) {
          parts.push(`<circle cx="${fmt(px)}" cy="${fmt(y)}" r="5.5" fill="${PAL.surface}" stroke="${col}" stroke-width="2.4"/>`);
        } else {
          parts.push(`<circle cx="${fmt(px)}" cy="${fmt(y)}" r="5.5" fill="${col}" stroke="${PAL.surface}" stroke-width="1.5"/>`);
        }
        if (pt.label) {
          parts.push(labelPill(px, y + (pt.below ? 35 : -19), pt.label, { size: 10.5, color: col, bold: true, math: true }));
        }
      });
    });

    if (typeof cfg.extra === 'function') {
      parts.push(cfg.extra({ w, h }));
    }

    activeSvgWidth = prevW;
    return wrapSvg(w, h, cfg.ariaLabel || 'Diagrama de recta numérica', parts.join(''), defs);
  }

  /* ========================================================================
     BUILDER 3: svgFlowSchema
     ======================================================================== */
  function svgFlowSchema(cfg) {
    const w = cfg.w || 560;
    const h = cfg.h || 260;
    const prevW = activeSvgWidth;
    activeSvgWidth = w;
    const arrId = uid('fl-arr');
    const arrPri = uid('fl-pri');
    const defs = markerArrow(arrId, PAL.muted) + markerArrow(arrPri, PAL.primary);
    const parts = [];

    if (cfg.header) {
      parts.push(svgHeader(w, cfg.header));
    }

    const nodeMap = {};
    (cfg.nodes || []).forEach((nd) => {
      nodeMap[nd.id] = nd;
    });

    // Edges first (behind nodes)
    (cfg.edges || []).forEach((eg) => {
      const a = nodeMap[eg.from];
      const b = nodeMap[eg.to];
      if (!a || !b) return;
      const ax = a.x + a.w / 2;
      const ay = a.y + a.h / 2;
      const bx = b.x + b.w / 2;
      const by = b.y + b.h / 2;
      let x1 = ax, y1 = ay, x2 = bx, y2 = by;
      const dx = bx - ax;
      const dy = by - ay;
      if (Math.abs(dx) >= Math.abs(dy)) {
        x1 = dx >= 0 ? a.x + a.w : a.x;
        x2 = dx >= 0 ? b.x - 2 : b.x + b.w + 2;
      } else {
        y1 = dy >= 0 ? a.y + a.h : a.y;
        y2 = dy >= 0 ? b.y - 2 : b.y + b.h + 2;
      }
      const col = eg.color || PAL.muted;
      const dash = eg.dashed ? ' stroke-dasharray="5 3"' : '';
      const mk = eg.primary ? arrPri : arrId;
      const mkStart = eg.bidi ? ` marker-start="url(#${mk})"` : '';
      parts.push(`<line x1="${fmt(x1)}" y1="${fmt(y1)}" x2="${fmt(x2)}" y2="${fmt(y2)}" stroke="${col}" stroke-width="1.8"${dash}${mkStart} marker-end="url(#${mk})"/>`);
      if (eg.label) {
        parts.push(labelPill((x1 + x2) / 2, (y1 + y2) / 2 + (eg.dy || 0), eg.label, {
          size: 10.5,
          color: eg.labelColor || col,
          bold: true,
          math: true
        }));
      }
    });

    // Nodes
    (cfg.nodes || []).forEach((nd) => {
      const tc = toneColors(nd.tone);
      const rx = nd.rx != null ? nd.rx : 10;
      parts.push(`<rect x="${fmt(nd.x)}" y="${fmt(nd.y)}" width="${fmt(nd.w)}" height="${fmt(nd.h)}" rx="${fmt(rx)}" fill="${tc.fill}" stroke="${tc.stroke}" stroke-width="1.7"/>`);
      if (hasKatex()) {
        const badgeHtml = nd.badge ? `<div class="tv-fo-node-badge" style="color:${tc.stroke};">${renderSvgRichHtml(nd.badge)}</div>` : '';
        const titleHtml = `<div class="tv-fo-node-title" style="color:${tc.text};${nd.titleSize ? `font-size:${fmt(nd.titleSize)}px;` : ''}">${renderSvgRichHtml(nd.title)}</div>`;
        const subHtml = nd.sub ? `<div class="tv-fo-node-sub" style="${nd.subSize ? `font-size:${fmt(nd.subSize)}px;` : ''}">${renderSvgRichHtml(nd.sub)}</div>` : '';
        parts.push(`<foreignObject x="${fmt(nd.x + 5)}" y="${fmt(nd.y + 5)}" width="${fmt(Math.max(20, nd.w - 10))}" height="${fmt(Math.max(20, nd.h - 10))}"><div class="tv-fo-node">${badgeHtml}${titleHtml}${subHtml}</div></foreignObject>`);
      } else {
        const cx = nd.x + nd.w / 2;
        if (nd.badge) {
          parts.push(txt(cx, nd.y + 16, clipText(nd.badge, Math.floor((nd.w - 14) / 6)), { size: 9.2, bold: true, color: tc.stroke }));
        }
        const titleY = nd.badge
          ? (nd.sub ? nd.y + nd.h * 0.52 : nd.y + nd.h * 0.65)
          : (nd.sub ? nd.y + nd.h * 0.42 : nd.y + nd.h * 0.56);
        parts.push(txt(cx, titleY, clipText(nd.title, Math.floor((nd.w - 14) / 6.6)), { size: nd.titleSize || 11.5, bold: true, color: tc.text, math: nd.math }));
        if (nd.sub) {
          parts.push(txt(cx, nd.y + nd.h - 11, clipText(nd.sub, Math.floor((nd.w - 14) / 5.8)), { size: nd.subSize || 9.8, color: PAL.muted, math: nd.subMath !== false }));
        }
      }
    });

    if (typeof cfg.extra === 'function') {
      parts.push(cfg.extra({ w, h }));
    }

    activeSvgWidth = prevW;
    return wrapSvg(w, h, cfg.ariaLabel || 'Esquema conceptual matemático', parts.join(''), defs);
  }

  /* ========================================================================
     BUILDER 4: svgGeometryDiagram
     ======================================================================== */
  function svgGeometryDiagram(cfg) {
    const w = cfg.w || 560;
    const h = cfg.h || 280;
    const prevW = activeSvgWidth;
    activeSvgWidth = w;
    const arrId = uid('geo-arr');
    const defs = markerArrow(arrId, PAL.primary) + (cfg.defs || '');
    const parts = [];
    if (cfg.header) {
      parts.push(svgHeader(w, cfg.header));
    }
    if (typeof cfg.render === 'function') {
      parts.push(cfg.render({ w, h, arrId }));
    }
    activeSvgWidth = prevW;
    return wrapSvg(w, h, cfg.ariaLabel || 'Diagrama geométrico explicativo', parts.join(''), defs);
  }

  /* ========================================================================
     BUILDER 5: svgUnitCircle
     ======================================================================== */
  function svgUnitCircle(cfg) {
    const w = cfg.w || 560;
    const h = cfg.h || 290;
    const prevW = activeSvgWidth;
    activeSvgWidth = w;
    const cx = cfg.cx || 180;
    const cy = cfg.cy || 152;
    const r = cfg.r || 96;
    const theta = cfg.theta != null ? cfg.theta : Math.PI / 3;
    const arrId = uid('uc-arr');
    const defs = markerArrow(arrId, PAL.muted);
    const parts = [];

    if (cfg.header) {
      parts.push(svgHeader(w, cfg.header));
    }

    // Axes
    parts.push(`<line x1="${fmt(cx - r - 28)}" y1="${fmt(cy)}" x2="${fmt(cx + r + 32)}" y2="${fmt(cy)}" stroke="${PAL.muted}" stroke-width="1.4" marker-end="url(#${arrId})"/>`);
    parts.push(`<line x1="${fmt(cx)}" y1="${fmt(cy + r + 24)}" x2="${fmt(cx)}" y2="${fmt(cy - r - 26)}" stroke="${PAL.muted}" stroke-width="1.4" marker-end="url(#${arrId})"/>`);
    parts.push(txt(cx + r + 38, cy + 4, 'x', { size: 12, bold: true, italic: true, math: true }));
    parts.push(txt(cx, cy - r - 30, 'y', { size: 12, bold: true, italic: true, math: true }));

    // Unit circle
    parts.push(`<circle cx="${fmt(cx)}" cy="${fmt(cy)}" r="${fmt(r)}" fill="${PAL.surface}" fill-opacity="0.7" stroke="${PAL.primary}" stroke-width="2.2"/>`);

    // Quadrant ASTC tags
    if (cfg.showASTC !== false) {
      parts.push(txt(cx + r * 0.56, cy - r * 0.56, 'I (+,+)', { size: 10, color: PAL.muted }));
      parts.push(txt(cx - r * 0.56, cy - r * 0.56, 'II (-,+)', { size: 10, color: PAL.muted }));
      parts.push(txt(cx - r * 0.56, cy + r * 0.62, 'III (-,-)', { size: 10, color: PAL.muted }));
      parts.push(txt(cx + r * 0.56, cy + r * 0.62, 'IV (+,-)', { size: 10, color: PAL.muted }));
    }

    // Cardinal points
    parts.push(txt(cx + r + 14, cy + 14, '(1,0)', { size: 9.5, color: PAL.muted }));
    parts.push(txt(cx - r - 18, cy + 14, '(-1,0)', { size: 9.5, color: PAL.muted }));
    parts.push(txt(cx + 18, cy - r - 6, '(0,1)', { size: 9.5, color: PAL.muted }));

    // Point on unit circle & projection triangle
    const px = cx + r * Math.cos(theta);
    const py = cy - r * Math.sin(theta);

    // Angle arc
    const arcR = 26;
    const ax1 = cx + arcR;
    const ay1 = cy;
    const ax2 = cx + arcR * Math.cos(theta);
    const ay2 = cy - arcR * Math.sin(theta);
    parts.push(`<path d="M ${fmt(cx)} ${fmt(cy)} L ${fmt(ax1)} ${fmt(ay1)} A ${fmt(arcR)} ${fmt(arcR)} 0 0 0 ${fmt(ax2)} ${fmt(ay2)} Z" fill="${PAL.warningSoft}" stroke="${PAL.warning}" stroke-width="1.3"/>`);
    parts.push(txt(cx + 35 * Math.cos(theta / 2), cy - 35 * Math.sin(theta / 2) + 4, 'θ', { size: 12, bold: true, color: PAL.warning, math: true }));

    // Right triangle projections
    parts.push(`<line x1="${fmt(cx)}" y1="${fmt(cy)}" x2="${fmt(px)}" y2="${fmt(cy)}" stroke="${PAL.cyan}" stroke-width="2.8"/>`);
    parts.push(`<line x1="${fmt(px)}" y1="${fmt(cy)}" x2="${fmt(px)}" y2="${fmt(py)}" stroke="${PAL.success}" stroke-width="2.8"/>`);
    parts.push(`<line x1="${fmt(cx)}" y1="${fmt(cy)}" x2="${fmt(px)}" y2="${fmt(py)}" stroke="${PAL.primary}" stroke-width="2.4"/>`);

    // Right angle square
    const sq = 8;
    const sgnX = px >= cx ? -1 : 1;
    const sgnY = py <= cy ? -1 : 1;
    parts.push(`<path d="M ${fmt(px + sgnX * sq)} ${fmt(cy)} L ${fmt(px + sgnX * sq)} ${fmt(cy + sgnY * sq)} L ${fmt(px)} ${fmt(cy + sgnY * sq)}" fill="none" stroke="${PAL.muted}" stroke-width="1.2"/>`);

    // Point dot & labels
    parts.push(`<circle cx="${fmt(px)}" cy="${fmt(py)}" r="5" fill="${PAL.primary}" stroke="${PAL.surface}" stroke-width="1.6"/>`);
    parts.push(labelPill(px + 42, py - 12, 'P(cos θ, sen θ)', { size: 10.5, color: PAL.primary, bold: true, math: true }));
    parts.push(txt((cx + px) / 2, cy + 16, 'cos θ', { size: 11, bold: true, color: PAL.cyan, math: true }));
    parts.push(txt(px + 22, (cy + py) / 2 + 4, 'sen θ', { size: 11, bold: true, color: PAL.success, math: true }));
    parts.push(txt((cx + px) / 2 - 12, (cy + py) / 2 - 8, 'r = 1', { size: 10.5, bold: true, color: PAL.primary, math: true }));

    if (typeof cfg.extra === 'function') {
      parts.push(cfg.extra({ w, h, cx, cy, r, px, py, theta }));
    }

    activeSvgWidth = prevW;
    return wrapSvg(w, h, cfg.ariaLabel || 'Círculo unitario trigonométrico', parts.join(''), defs);
  }

  /* ========================================================================
     BUILDER 6: svgConicDiagram
     ======================================================================== */
  function svgConicDiagram(cfg) {
    // Thin specialized wrapper over svgCartesianPlot or polar grid
    if (cfg.polar) {
      const w = cfg.w || 560;
      const h = cfg.h || 290;
      const prevW = activeSvgWidth;
      activeSvgWidth = w;
      const cx = cfg.cx || 210;
      const cy = cfg.cy || 152;
      const maxR = cfg.maxR || 105;
      const rings = cfg.rings || 4;
      const parts = [];

      if (cfg.header) parts.push(svgHeader(w, cfg.header));

      // Polar grid
      for (let i = 1; i <= rings; i += 1) {
        const rr = (maxR * i) / rings;
        parts.push(`<circle cx="${fmt(cx)}" cy="${fmt(cy)}" r="${fmt(rr)}" fill="none" stroke="${PAL.grid}" stroke-width="0.9" stroke-dasharray="3 3"/>`);
      }
      for (let k = 0; k < 12; k += 1) {
        const ang = (k * Math.PI) / 6;
        parts.push(`<line x1="${fmt(cx)}" y1="${fmt(cy)}" x2="${fmt(cx + maxR * Math.cos(ang))}" y2="${fmt(cy - maxR * Math.sin(ang))}" stroke="${PAL.grid}" stroke-width="0.8"/>`);
      }
      // Polar axis
      parts.push(`<line x1="${fmt(cx - maxR - 14)}" y1="${fmt(cy)}" x2="${fmt(cx + maxR + 18)}" y2="${fmt(cy)}" stroke="${PAL.muted}" stroke-width="1.4"/>`);
      parts.push(`<line x1="${fmt(cx)}" y1="${fmt(cy + maxR + 12)}" x2="${fmt(cx)}" y2="${fmt(cy - maxR - 14)}" stroke="${PAL.muted}" stroke-width="1.4"/>`);
      parts.push(txt(cx + maxR + 18, cy - 6, 'θ = 0', { size: 10, color: PAL.muted, math: true }));
      parts.push(txt(cx + 16, cy - maxR - 6, 'π/2', { size: 10, color: PAL.muted, math: true }));

      // Polar curves r(theta)
      (cfg.polarCurves || []).forEach((pc) => {
        const steps = pc.steps || 220;
        const scale = pc.scale || maxR;
        const tMin = pc.tMin != null ? pc.tMin : 0;
        const tMax = pc.tMax != null ? pc.tMax : Math.PI * 2;
        let d = '';
        for (let i = 0; i <= steps; i += 1) {
          const t = tMin + ((tMax - tMin) * i) / steps;
          const rVal = pc.fn(t);
          if (!Number.isFinite(rVal)) continue;
          const px = cx + rVal * scale * Math.cos(t);
          const py = cy - rVal * scale * Math.sin(t);
          d += i === 0 ? `M ${fmt(px)} ${fmt(py)}` : ` L ${fmt(px)} ${fmt(py)}`;
        }
        parts.push(`<path d="${d}" fill="${pc.fill || PAL.primary}" fill-opacity="${pc.fillOpacity || 0.14}" stroke="${pc.color || PAL.primary}" stroke-width="2.3"/>`);
      });

      if (typeof cfg.extra === 'function') {
        parts.push(cfg.extra({ w, h, cx, cy, maxR }));
      }
      activeSvgWidth = prevW;
      return wrapSvg(w, h, cfg.ariaLabel || 'Diagrama de cónica en coordenadas polares', parts.join(''), '');
    }
    return svgCartesianPlot(cfg);
  }

  /* ========================================================================
     BUILDER 7: svgVectorMatrixDiagram
     ======================================================================== */
  function svgVectorMatrixDiagram(cfg) {
    const w = cfg.w || 560;
    const h = cfg.h || 280;
    const prevW = activeSvgWidth;
    activeSvgWidth = w;
    const arrPri = uid('vm-p');
    const arrCyan = uid('vm-c');
    const arrSucc = uid('vm-s');
    const arrWarn = uid('vm-w');
    const arrDang = uid('vm-d');
    const arrMut = uid('vm-m');
    const defs = [
      markerArrow(arrPri, PAL.primary),
      markerArrow(arrCyan, PAL.cyan),
      markerArrow(arrSucc, PAL.success),
      markerArrow(arrWarn, PAL.warning),
      markerArrow(arrDang, PAL.danger),
      markerArrow(arrMut, PAL.muted)
    ].join('');
    const parts = [];
    if (cfg.header) {
      parts.push(svgHeader(w, cfg.header));
    }
    if (typeof cfg.render === 'function') {
      parts.push(cfg.render({
        w, h,
        arrows: { primary: arrPri, cyan: arrCyan, success: arrSucc, warning: arrWarn, danger: arrDang, muted: arrMut }
      }));
    }
    activeSvgWidth = prevW;
    return wrapSvg(w, h, cfg.ariaLabel || 'Diagrama vectorial y matricial', parts.join(''), defs);
  }

  /* ========================================================================
     BUILDER 8: svgStatsDiagram
     ======================================================================== */
  function svgStatsDiagram(cfg) {
    const w = cfg.w || 560;
    const h = cfg.h || 275;
    const prevW = activeSvgWidth;
    activeSvgWidth = w;
    const arrMut = uid('st-m');
    const defs = markerArrow(arrMut, PAL.muted);
    const parts = [];
    if (cfg.header) {
      parts.push(svgHeader(w, cfg.header));
    }
    if (typeof cfg.render === 'function') {
      parts.push(cfg.render({ w, h, arrMut }));
    }
    activeSvgWidth = prevW;
    return wrapSvg(w, h, cfg.ariaLabel || 'Diagrama estadístico y probabilístico', parts.join(''), defs);
  }

  /* ========================================================================
     BUILDER 9: svgCalcAdvancedDiagram
     ======================================================================== */
  function svgCalcAdvancedDiagram(cfg) {
    const w = cfg.w || 560;
    const h = cfg.h || 290;
    const prevW = activeSvgWidth;
    activeSvgWidth = w;
    const arrPri = uid('ca-p');
    const arrWarn = uid('ca-w');
    const arrCyan = uid('ca-c');
    const arrMut = uid('ca-m');
    const defs = [
      markerArrow(arrPri, PAL.primary),
      markerArrow(arrWarn, PAL.warning),
      markerArrow(arrCyan, PAL.cyan),
      markerArrow(arrMut, PAL.muted)
    ].join('');
    const parts = [];
    if (cfg.header) {
      parts.push(svgHeader(w, cfg.header));
    }
    if (typeof cfg.render === 'function') {
      parts.push(cfg.render({
        w, h,
        arrows: { primary: arrPri, warning: arrWarn, cyan: arrCyan, muted: arrMut }
      }));
    }
    activeSvgWidth = prevW;
    return wrapSvg(w, h, cfg.ariaLabel || 'Diagrama de cálculo avanzado', parts.join(''), defs);
  }

  /* ========================================================================
     CATÁLOGO COMPLETO DE VISUALIZACIONES (54 / 54 TEMAS DEL CURRÍCULO)
     ======================================================================== */
  const VISUAL_CATALOG = {
    /* ----------------------------------------------------------------------
       1. NOTACIÓN MATEMÁTICA (1 tema)
       ---------------------------------------------------------------------- */
    'not-1': () => ({
      hero: {
        id: 'not-1-hero',
        kind: 'schema',
        badge: 'Mapa de Conectores',
        title: 'Dirección lógica de ⇒, ⇔, ∴ y ∵ en demostraciones',
        ariaLabel: 'Esquema comparativo de conectores lógicos implicación, equivalencia, conclusión y justificación',
        svg: svgFlowSchema({
          w: 560, h: 265,
          header: 'Cómo enlazar cada paso matemático sin ambigüedad',
          nodes: [
            { id: 'imp', x: 24, y: 44, w: 244, h: 90, tone: 'primary', badge: 'IMPLICACIÓN (UN SOLO SENTIDO)', title: 'P  ⇒  Q   ("entonces")', sub: 'Ej.: x = 3  ⇒  x² = 9   (no al revés)', math: true },
            { id: 'eqv', x: 292, y: 44, w: 244, h: 90, tone: 'success', badge: 'EQUIVALENCIA (IDA Y VUELTA)', title: 'P  ⇔  Q   ("si y solo si")', sub: 'Ej.: 2x = 6  ⇔  x = 3   (reversible)', math: true },
            { id: 'por', x: 24, y: 154, w: 244, h: 90, tone: 'cyan', badge: 'CONCLUSIÓN FINAL', title: '∴   ("por lo tanto")', sub: 'Cierra el resultado deducido', math: true },
            { id: 'jus', x: 292, y: 154, w: 244, h: 90, tone: 'warning', badge: 'JUSTIFICACIÓN', title: '∵   ("porque / dado que")', sub: 'Cita el teorema o hipótesis usada', math: true }
          ],
          edges: [
            { from: 'imp', to: 'por', label: 'deduce', color: PAL.primary },
            { from: 'eqv', to: 'jus', label: 'fundamenta', color: PAL.success }
          ]
        }),
        legend: [
          { color: PAL.primary, label: '⇒ paso de ida (puede introducir soluciones extrañas)' },
          { color: PAL.success, label: '⇔ paso reversible con el mismo conjunto solución' },
          { color: PAL.cyan, label: '∴ remate de la conclusión' }
        ],
        caption: 'Usar ⇒ cuando elevas al cuadrado (irreversible) y ⇔ solo en transformaciones equivalentes evita errores de redacción y soluciones extrañas; reserva → únicamente para límites y funciones.'
      },
      deep: [
        {
          id: 'not-1-deep-1',
          kind: 'stats',
          badge: 'Conjuntos e Intervalos',
          title: 'Operaciones de conjuntos (∪, ∩, ⊂) y representación en intervalos',
          ariaLabel: 'Diagrama de Venn de unión e intersección de conjuntos junto con intervalo semiabierto en la recta real',
          svg: svgStatsDiagram({
            w: 560, h: 250,
            header: 'Relaciones entre conjuntos e intervalos numéricos',
            render: () => [
              `<rect x="26" y="38" width="246" height="192" rx="10" fill="${PAL.surface}" stroke="${PAL.grid}"/>`,
              txt(42, 56, 'Ω', { size: 12, bold: true, color: PAL.muted, math: true }),
              `<circle cx="118" cy="134" r="56" fill="${PAL.primary}" fill-opacity="0.18" stroke="${PAL.primary}" stroke-width="2"/>`,
              `<circle cx="180" cy="134" r="56" fill="${PAL.cyan}" fill-opacity="0.18" stroke="${PAL.cyan}" stroke-width="2"/>`,
              txt(90, 128, 'A', { size: 14, bold: true, color: PAL.primary, math: true }),
              txt(208, 128, 'B', { size: 14, bold: true, color: PAL.cyan, math: true }),
              txt(149, 138, 'A ∩ B', { size: 11, bold: true, color: PAL.text, math: true }),
              txt(149, 214, 'A ∪ B = todo lo sombreado', { size: 10.5, color: PAL.muted }),
              `<rect x="290" y="38" width="244" height="192" rx="10" fill="${PAL.surface}" stroke="${PAL.grid}"/>`,
              txt(412, 62, 'Intervalo semiabierto (-1, 3]', { size: 11.5, bold: true, color: PAL.text }),
              `<line x1="312" y1="126" x2="512" y2="126" stroke="${PAL.muted}" stroke-width="1.6"/>`,
              `<line x1="362" y1="126" x2="472" y2="126" stroke="${PAL.teal}" stroke-width="5"/>`,
              `<circle cx="362" cy="126" r="5.5" fill="${PAL.surface}" stroke="${PAL.teal}" stroke-width="2.3"/>`,
              `<circle cx="472" cy="126" r="5.5" fill="${PAL.teal}"/>`,
              txt(362, 148, '-1 (abierto)', { size: 10, color: PAL.teal }),
              txt(472, 148, '3 (cerrado)', { size: 10, color: PAL.teal }),
              labelPill(417, 98, '{ x ∈ ℝ | -1 < x ≤ 3 }', { size: 10.5, color: PAL.teal, math: true, bold: true }),
              txt(412, 186, '∀ = para todo   ·   ∃ = existe', { size: 10.5, bold: true, color: PAL.primary }),
              txt(412, 208, '= exacto   ·   ≈ aprox.   ·   ≡ identidad', { size: 10, color: PAL.muted })
            ].join('')
          }),
          caption: 'El paréntesis “(” y el círculo hueco ○ excluyen el extremo; el corchete “]” y el punto sólido ● lo incluyen en el conjunto.'
        }
      ]
    }),

    /* ----------------------------------------------------------------------
       2. ARITMÉTICA (3 temas)
       ---------------------------------------------------------------------- */
    'arit-1': () => ({
      hero: {
        id: 'arit-1-hero',
        kind: 'schema',
        badge: 'Conjuntos Numéricos',
        title: 'Jerarquía inclusiva de los números reales (ℕ ⊂ ℤ ⊂ ℚ ⊂ ℝ)',
        ariaLabel: 'Diagrama anidado de los conjuntos de números naturales, enteros, racionales, irracionales y reales',
        svg: svgGeometryDiagram({
          w: 560, h: 270,
          header: 'Estructura de los Números Reales (ℝ = ℚ ∪ 𝕀)',
          render: () => [
            `<rect x="24" y="38" width="512" height="212" rx="14" fill="${PAL.primarySoft}" fill-opacity="0.35" stroke="${PAL.primary}" stroke-width="2"/>`,
            txt(52, 58, 'ℝ (Reales)', { size: 12, bold: true, color: PAL.primaryDeep, anchor: 'start' }),
            `<rect x="42" y="68" width="328" height="164" rx="12" fill="${PAL.cyanSoft}" fill-opacity="0.65" stroke="${PAL.cyan}" stroke-width="1.8"/>`,
            txt(56, 88, 'ℚ (Racionales: p/q)', { size: 11.5, bold: true, color: PAL.cyan, anchor: 'start' }),
            txt(312, 88, '3/4, -0.25', { size: 10.5, color: PAL.muted }),
            `<rect x="60" y="98" width="236" height="118" rx="10" fill="${PAL.tealSoft}" stroke="${PAL.teal}" stroke-width="1.6"/>`,
            txt(74, 118, 'ℤ (Enteros)', { size: 11.5, bold: true, color: PAL.teal, anchor: 'start' }),
            txt(245, 118, '-5, -1, 0', { size: 10.5, color: PAL.muted }),
            `<rect x="78" y="130" width="150" height="70" rx="9" fill="${PAL.successSoft}" stroke="${PAL.success}" stroke-width="1.6"/>`,
            txt(153, 154, 'ℕ (Naturales)', { size: 11.5, bold: true, color: PAL.success }),
            txt(153, 178, '1, 2, 3, 4, ...', { size: 11, color: PAL.text, math: true }),
            `<rect x="386" y="68" width="134" height="164" rx="12" fill="${PAL.warningSoft}" stroke="${PAL.warning}" stroke-width="1.8"/>`,
            txt(453, 94, '𝕀 (Irracionales)', { size: 11.5, bold: true, color: PAL.warning }),
            txt(453, 128, '√2 ≈ 1.4142...', { size: 11, color: PAL.text, math: true }),
            txt(453, 154, 'π ≈ 3.14159...', { size: 11, color: PAL.text, math: true }),
            txt(453, 180, 'e ≈ 2.71828...', { size: 11, color: PAL.text, math: true }),
            txt(453, 210, 'Sin fracción exacta', { size: 9.8, color: PAL.muted })
          ].join('')
        }),
        legend: [
          { color: PAL.success, label: 'ℕ ⊂ ℤ ⊂ ℚ: números representables como razón p/q' },
          { color: PAL.warning, label: '𝕀: decimales infinitos no periódicos' }
        ],
        caption: 'Todo número real es racional (fracción exacta o decimal periódico) o irracional (decimal infinito no periódico como √2 o π), pero nunca ambos.'
      },
      deep: [
        {
          id: 'arit-1-deep-1',
          kind: 'schema',
          badge: 'Jerarquía y Exponentes',
          title: 'Orden de operaciones (PEMDAS) y puente exponente ↔ radical',
          ariaLabel: 'Diagrama piramidal de jerarquía de operaciones y reglas esenciales de exponentes negativos y racionales',
          svg: svgFlowSchema({
            w: 560, h: 255,
            header: 'Prioridad estricta de evaluación y leyes de exponentes',
            nodes: [
              { id: 'p1', x: 24, y: 42, w: 236, h: 42, tone: 'primary', title: '1. Agrupación: ( ), [ ], { }', sub: 'De adentro hacia afuera' },
              { id: 'p2', x: 24, y: 94, w: 236, h: 42, tone: 'cyan', title: '2. Potencias y Raíces: aⁿ, ⁿ√a', sub: 'Cuidado: -3² = -9 vs (-3)² = 9' },
              { id: 'p3', x: 24, y: 146, w: 236, h: 42, tone: 'teal', title: '3. Multiplicación y División', sub: 'Misma prioridad: izquierda → derecha' },
              { id: 'p4', x: 24, y: 198, w: 236, h: 42, tone: 'success', title: '4. Suma y Resta (+, −)', sub: 'Último paso al simplificar' },
              { id: 'e1', x: 292, y: 46, w: 244, h: 56, tone: 'warning', badge: 'EXPONENTE NEGATIVO', title: 'a⁻ⁿ = 1 / aⁿ   (a ≠ 0)', sub: 'Invierte la base; NO cambia su signo', math: true },
              { id: 'e2', x: 292, y: 114, w: 244, h: 56, tone: 'primary', badge: 'EXPONENTE RACIONAL', title: 'a^(m/n) = ⁿ√(aᵐ) = (ⁿ√a)ᵐ', sub: 'Numerador = potencia · Denominador = índice', math: true },
              { id: 'e3', x: 292, y: 182, w: 244, h: 56, tone: 'cyan', badge: 'PRODUCTO Y COCIENTE', title: 'aᵐ·aⁿ = aᵐ⁺ⁿ  |  aᵐ/aⁿ = aᵐ⁻ⁿ', sub: 'Requiere exactamente la misma base a', math: true }
            ],
            edges: [
              { from: 'p1', to: 'p2' },
              { from: 'p2', to: 'p3' },
              { from: 'p3', to: 'p4' }
            ]
          }),
          caption: 'Multiplicación y división tienen la misma jerarquía (se operan de izquierda a derecha), igual que suma y resta. Los exponentes racionales convierten cualquier raíz en potencia para derivar o integrar.'
        }
      ]
    }),

    'arit-2': () => ({
      hero: {
        id: 'arit-2-hero',
        kind: 'geometry',
        badge: 'Fracciones y Proporciones',
        title: 'Equivalencia de fracciones y regla de extremos y medios',
        ariaLabel: 'Barras visuales de fracciones equivalentes y esquema de productos cruzados para proporciones',
        svg: svgGeometryDiagram({
          w: 560, h: 265,
          header: 'Misma proporción visual · Regla de proporción a/b = c/d ⇔ a·d = b·c',
          render: () => {
            const bar = (y, partsN, filled, lbl) => {
              const bx = 34; const bw = 230; const bh = 28; const sw = bw / partsN;
              const segs = [];
              for (let i = 0; i < partsN; i += 1) {
                segs.push(`<rect x="${fmt(bx + i * sw)}" y="${fmt(y)}" width="${fmt(sw)}" height="${bh}" fill="${i < filled ? PAL.primary : PAL.surface}" fill-opacity="${i < filled ? 0.72 : 1}" stroke="${PAL.primaryDeep}" stroke-width="1.2"/>`);
              }
              segs.push(txt(bx + bw + 14, y + 18, lbl, { size: 12, bold: true, color: PAL.primaryDeep, anchor: 'start', math: true }));
              return segs.join('');
            };
            return [
              bar(52, 2, 1, '= 1/2'),
              bar(102, 4, 2, '= 2/4'),
              bar(152, 6, 3, '= 3/6'),
              txt(150, 212, 'Multiplicar numerador y denominador', { size: 10.5, color: PAL.muted }),
              txt(150, 228, 'por el mismo k ≠ 0 conserva el valor', { size: 10.5, color: PAL.muted }),
              `<rect x="336" y="48" width="198" height="190" rx="12" fill="${PAL.surface}" stroke="${PAL.cyan}" stroke-width="1.7"/>`,
              txt(435, 72, 'Extremos y Medios', { size: 12, bold: true, color: PAL.cyan }),
              txt(390, 118, 'a', { size: 16, bold: true, color: PAL.primary, math: true }),
              `<line x1="372" y1="126" x2="408" y2="126" stroke="${PAL.text}" stroke-width="1.6"/>`,
              txt(390, 146, 'b', { size: 16, bold: true, color: PAL.warning, math: true }),
              txt(435, 132, '=', { size: 16, bold: true, color: PAL.text }),
              txt(480, 118, 'c', { size: 16, bold: true, color: PAL.warning, math: true }),
              `<line x1="462" y1="126" x2="498" y2="126" stroke="${PAL.text}" stroke-width="1.6"/>`,
              txt(480, 146, 'd', { size: 16, bold: true, color: PAL.primary, math: true }),
              `<line x1="402" y1="114" x2="468" y2="142" stroke="${PAL.primary}" stroke-width="1.5" stroke-dasharray="4 3"/>`,
              `<line x1="402" y1="142" x2="468" y2="114" stroke="${PAL.warning}" stroke-width="1.5" stroke-dasharray="4 3"/>`,
              labelPill(435, 186, 'a · d  =  b · c', { size: 12, color: PAL.success, bold: true, math: true }),
              txt(435, 218, '(a/b) ÷ (c/d) = (a·d)/(b·c)', { size: 10.2, color: PAL.muted, math: true })
            ].join('');
          }
        }),
        caption: 'Amplificar o simplificar una fracción no altera la porción representada. En una proporción, el producto de los extremos iguala al producto de los medios.'
      },
      deep: [
        {
          id: 'arit-2-deep-1',
          kind: 'stats',
          badge: 'MCD y MCM',
          title: 'Diagrama de Venn de factores primos: MCD(24, 36) y MCM(24, 36)',
          ariaLabel: 'Diagrama de Venn de factores primos mostrando el máximo común divisor en la intersección y el mínimo común múltiplo en la unión',
          svg: svgStatsDiagram({
            w: 560, h: 240,
            header: '24 = 2³ · 3   y   36 = 2² · 3²',
            render: () => [
              `<circle cx="215" cy="128" r="76" fill="${PAL.primary}" fill-opacity="0.14" stroke="${PAL.primary}" stroke-width="2"/>`,
              `<circle cx="345" cy="128" r="76" fill="${PAL.teal}" fill-opacity="0.14" stroke="${PAL.teal}" stroke-width="2"/>`,
              txt(164, 96, 'Solo 24', { size: 10.5, bold: true, color: PAL.primary }),
              labelPill(164, 130, '2', { size: 13, color: PAL.primary, bold: true }),
              txt(396, 96, 'Solo 36', { size: 10.5, bold: true, color: PAL.teal }),
              labelPill(396, 130, '3', { size: 13, color: PAL.teal, bold: true }),
              txt(280, 96, 'Comunes', { size: 10.5, bold: true, color: PAL.success }),
              labelPill(280, 128, '2, 2, 3', { size: 12.5, color: PAL.success, bold: true }),
              labelPill(150, 218, 'MCD = 2² · 3 = 12 (intersección)', { size: 11, color: PAL.success, bold: true }),
              labelPill(405, 218, 'MCM = 2³ · 3² = 72 (unión)', { size: 11, color: PAL.primary, bold: true })
            ].join('')
          }),
          caption: 'El MCD toma únicamente los factores primos comunes con menor exponente (intersección); el MCM multiplica todos los factores de la unión con su mayor exponente.'
        }
      ]
    }),

    'arit-3': () => ({
      hero: {
        id: 'arit-3-hero',
        kind: 'cartesian',
        badge: 'Sucesiones',
        title: 'Progresión Aritmética (crecimiento lineal) vs. Geométrica (razón r)',
        ariaLabel: 'Gráfica discreta comparando una progresión aritmética de salto constante con una progresión geométrica de razón r',
        svg: svgCartesianPlot({
          w: 560, h: 285,
          xRange: [0, 7], yRange: [0, 18],
          xStep: 1, yStep: 3,
          xLabel: 'n', yLabel: 'aₙ',
          curves: [
            { fn: (x) => 2 + 2 * (x - 1), xMin: 1, xMax: 6, color: PAL.cyan, width: 1.5, dashed: true },
            { fn: (x) => 1 * Math.pow(1.75, x - 1), xMin: 1, xMax: 6, color: PAL.primary, width: 1.5, dashed: true },
            { fn: (x) => 12 * Math.pow(0.55, x - 1), xMin: 1, xMax: 6, color: PAL.success, width: 1.5, dashed: true }
          ],
          points: [
            ...[1, 2, 3, 4, 5, 6].map((n) => ({ x: n, y: 2 + 2 * (n - 1), color: PAL.cyan, r: 4.5 })),
            ...[1, 2, 3, 4, 5, 6].map((n) => ({ x: n, y: Math.pow(1.75, n - 1), color: PAL.primary, r: 4.5 })),
            ...[1, 2, 3, 4, 5, 6].map((n) => ({ x: n, y: 12 * Math.pow(0.55, n - 1), color: PAL.success, r: 4.5 }))
          ],
          annotations: [
            { x: 4.5, y: 15.8, text: 'PG (r > 1): aₙ = a₁·rⁿ⁻¹', color: PAL.primary },
            { x: 5.1, y: 10.6, text: 'PA (+d): aₙ = a₁ + (n-1)d', color: PAL.cyan },
            { x: 4.5, y: 3.6, text: 'PG (|r| < 1) → 0', color: PAL.success }
          ],
          ariaLabel: 'Comparación de progresión aritmética y progresiones geométricas divergente y convergente'
        }),
        legend: [
          { color: PAL.cyan, label: 'PA: diferencia constante d' },
          { color: PAL.primary, label: 'PG con r > 1: crece exponencialmente' },
          { color: PAL.success, label: 'PG con |r| < 1: converge y admite suma infinita a₁/(1-r)' }
        ],
        caption: 'Una progresión aritmética suma un paso fijo d en cada término; una geométrica multiplica por una razón fija r. Solo cuando |r| < 1 la serie infinita converge.'
      },
      deep: [
        {
          id: 'arit-3-deep-1',
          kind: 'schema',
          badge: 'Sumatorias y Conteo',
          title: 'Cancelación telescópica (Σ) y decisión Permutación vs. Combinación',
          ariaLabel: 'Esquema de suma telescópica y árbol de decisión entre permutaciones y combinaciones',
          svg: svgFlowSchema({
            w: 560, h: 250,
            header: 'Notación Σ y conteo combinatorio sin confundir orden',
            nodes: [
              { id: 'tel', x: 24, y: 42, w: 512, h: 64, tone: 'primary', badge: 'SUMA TELESCÓPICA', title: '∑ [f(k) − f(k+1)] = (f(1)−f(2)) + (f(2)−f(3)) + ... + (f(n)−f(n+1)) = f(1) − f(n+1)', sub: 'Todos los términos intermedios se cancelan en cadena', titleSize: 10.6, math: true },
              { id: 'q', x: 180, y: 124, w: 200, h: 40, tone: 'warning', title: '¿Importa el orden?', sub: 'Ej.: podio vs. comité' },
              { id: 'perm', x: 24, y: 180, w: 238, h: 56, tone: 'cyan', badge: 'SÍ IMPORTA → PERMUTACIÓN', title: 'P(n, r) = n! / (n − r)!', sub: 'AB ≠ BA (claves, puestos, filas)', math: true },
              { id: 'comb', x: 298, y: 180, w: 238, h: 56, tone: 'success', badge: 'NO IMPORTA → COMBINACIÓN', title: 'C(n, r) = n! / [r!(n − r)!]', sub: 'AB = BA (equipos, subconjuntos)', math: true }
            ],
            edges: [
              { from: 'q', to: 'perm', label: 'Sí' },
              { from: 'q', to: 'comb', label: 'No' }
            ]
          }),
          caption: 'Las combinaciones dividen entre r! porque reagrupar los mismos r elementos en distinto orden produce el mismo subconjunto.'
        }
      ]
    }),

    /* ----------------------------------------------------------------------
       3. ÁLGEBRA (5 temas)
       ---------------------------------------------------------------------- */
    'alg-1': () => ({
      hero: {
        id: 'alg-1-hero',
        kind: 'geometry',
        badge: 'Identidad Geométrica',
        title: 'Demostración visual de a² − b² = (a − b)(a + b)',
        ariaLabel: 'Demostración geométrica por reacomodo de áreas de la diferencia de cuadrados',
        svg: svgGeometryDiagram({
          w: 560, h: 270,
          header: 'Factorizar = reconstruir un área como base × altura',
          render: ({ arrId }) => [
            // Left square a x a with corner b x b cut out
            `<rect x="46" y="54" width="156" height="156" fill="${PAL.primarySoft}" stroke="${PAL.primary}" stroke-width="2"/>`,
            `<rect x="142" y="54" width="60" height="60" fill="${PAL.dangerSoft}" stroke="${PAL.danger}" stroke-width="1.8" stroke-dasharray="4 3"/>`,
            `<line x1="142" y1="114" x2="142" y2="210" stroke="${PAL.primary}" stroke-width="1.4" stroke-dasharray="4 3"/>`,
            txt(94, 140, 'a(a − b)', { size: 11.5, bold: true, color: PAL.primaryDeep, math: true }),
            txt(172, 166, 'b(a−b)', { size: 10, bold: true, color: PAL.teal, math: true }),
            txt(172, 88, '− b²', { size: 12, bold: true, color: PAL.danger, math: true }),
            txt(124, 228, 'a', { size: 12, bold: true, color: PAL.text, math: true }),
            txt(32, 136, 'a', { size: 12, bold: true, color: PAL.text, math: true }),
            txt(124, 248, 'Área restante = a² − b²', { size: 11, bold: true, color: PAL.primaryDeep }),
            // Arrow
            `<line x1="222" y1="132" x2="274" y2="132" stroke="${PAL.primary}" stroke-width="2.4" marker-end="url(#${arrId})"/>`,
            txt(248, 120, 'reacomoda', { size: 10, bold: true, color: PAL.primary }),
            // Right rectangle (a + b) x (a - b)
            `<rect x="296" y="84" width="156" height="96" fill="${PAL.primarySoft}" stroke="${PAL.primary}" stroke-width="2"/>`,
            `<rect x="452" y="84" width="60" height="96" fill="${PAL.tealSoft}" stroke="${PAL.teal}" stroke-width="2"/>`,
            txt(374, 136, 'a · (a − b)', { size: 11.5, bold: true, color: PAL.primaryDeep, math: true }),
            txt(482, 136, 'b(a−b)', { size: 10.2, bold: true, color: PAL.teal, math: true }),
            txt(404, 198, 'base = a + b', { size: 11.5, bold: true, color: PAL.text, math: true }),
            txt(528, 136, 'a−b', { size: 10.5, bold: true, color: PAL.text, math: true }),
            labelPill(404, 236, 'a² − b² = (a + b)(a − b)', { size: 12, color: PAL.success, bold: true, math: true })
          ].join('')
        }),
        caption: 'Al retirar el cuadrado b² de un cuadrado a² y girar la franja lateral, las dos piezas encajan exactamente en un rectángulo de lados (a + b) y (a − b).'
      },
      deep: [
        {
          id: 'alg-1-deep-1',
          kind: 'schema',
          badge: 'Ruta de Decisión',
          title: 'Árbol rápido para elegir el método de factorización',
          ariaLabel: 'Árbol de decisión de factorización según número de términos después del factor común',
          svg: svgFlowSchema({
            w: 560, h: 255,
            header: 'Paso 0 obligatorio: extrae SIEMPRE el Factor Común (incluyendo exponentes menores)',
            nodes: [
              { id: 'fc', x: 155, y: 40, w: 250, h: 42, tone: 'primary', title: '¿Cuántos términos quedan?', sub: 'Tras extraer el factor común' },
              { id: 't2', x: 20, y: 114, w: 162, h: 120, tone: 'cyan', badge: '2 TÉRMINOS', title: 'Binomios notables', sub: 'a²−b² | a³−b³ | a³+b³', subSize: 9.8 },
              { id: 't3', x: 199, y: 114, w: 162, h: 120, tone: 'teal', badge: '3 TÉRMINOS', title: 'Trinomios', sub: 'TCP · x²+bx+c · ax²+bx+c', subSize: 9.6 },
              { id: 't4', x: 378, y: 114, w: 162, h: 120, tone: 'warning', badge: '4+ TÉRMINOS', title: 'Agrupación / Ruffini', sub: 'Pares con factor común o raíces', subSize: 9.6 }
            ],
            edges: [
              { from: 'fc', to: 't2', label: '2' },
              { from: 'fc', to: 't3', label: '3' },
              { from: 'fc', to: 't4', label: '4+' }
            ]
          }),
          caption: 'Extraer primero el factor común (incluso potencias negativas o fraccionarias como x⁻¹/²) reduce instantáneamente la expresión a un patrón reconocible.'
        }
      ]
    }),

    'alg-2': () => ({
      hero: {
        id: 'alg-2-hero',
        kind: 'schema',
        badge: 'Truco del Conjugado',
        title: 'Cómo el conjugado elimina la raíz multiplicando por 1 inteligente',
        ariaLabel: 'Flujo algebraico de racionalización multiplicando numerador y denominador por el conjugado',
        svg: svgFlowSchema({
          w: 560, h: 245,
          header: 'Identidad clave: (√A − √B)(√A + √B) = A − B',
          nodes: [
            { id: 's1', x: 20, y: 58, w: 152, h: 118, tone: 'danger', badge: '1. EXPRESIÓN INICIAL', title: '(√x − 2) / (x − 4)', sub: 'En x = 4 da 0 / 0', math: true },
            { id: 's2', x: 196, y: 58, w: 168, h: 118, tone: 'warning', badge: '2. MULTIPLICAR POR 1', title: '× (√x + 2) / (√x + 2)', sub: 'Cambiar signo central', math: true },
            { id: 's3', x: 388, y: 58, w: 152, h: 118, tone: 'success', badge: '3. CANCELAR (x−4)', title: '1 / (√x + 2)', sub: 'En x = 4 vale 1/4', math: true }
          ],
          edges: [
            { from: 's1', to: 's2', primary: true },
            { from: 's2', to: 's3', primary: true }
          ],
          extra: () => labelPill(280, 212, 'El factor (x − 4) emerge en el numerador y se cancela limpiamente para x ≠ 4', { size: 10.5, color: PAL.primaryDeep })
        }),
        caption: 'Multiplicar por el conjugado sobre sí mismo equivale a multiplicar por 1: conserva el valor exacto y activa la diferencia de cuadrados para liberar el radicando.'
      },
      deep: [
        {
          id: 'alg-2-deep-1',
          kind: 'cartesian',
          badge: 'Aplicación en Límites',
          title: 'Gráfica de f(x) = (√x − 2)/(x − 4) con hueco removible en (4, 1/4)',
          ariaLabel: 'Curva suave de 1 sobre raíz de x más 2 con un círculo abierto en x igual 4',
          svg: svgCartesianPlot({
            w: 560, h: 255,
            xRange: [0, 9], yRange: [0, 0.7],
            xStep: 1, yStep: 0.25,
            yTicks: [[0.25, '1/4'], [0.5, '1/2']],
            curves: [
              { fn: (x) => (x >= 0 ? 1 / (Math.sqrt(x) + 2) : NaN), xMin: 0, xMax: 9, color: PAL.primary, width: 2.6 }
            ],
            segments: [
              { x1: 4, y1: 0, x2: 4, y2: 0.25, color: PAL.muted, dashed: true, width: 1.3 },
              { x1: 0, y1: 0.25, x2: 4, y2: 0.25, color: PAL.muted, dashed: true, width: 1.3 }
            ],
            points: [
              { x: 4, y: 0.25, color: PAL.danger, hole: true, r: 5.5, label: 'Hueco (4, 1/4)', dy: -18 }
            ],
            annotations: [
              { x: 6.7, y: 0.45, text: '1 / (√x + 2) para x ≠ 4', color: PAL.primary }
            ]
          }),
          caption: 'Racionalizar el numerador revela que f(x) coincide en todo punto con 1/(√x + 2) salvo por el hueco puntual en x = 4, donde el límite es exactamente 1/4.'
        }
      ]
    }),

    'alg-3': () => ({
      hero: {
        id: 'alg-3-hero',
        kind: 'cartesian',
        badge: 'Discriminante Δ',
        title: 'Significado geométrico del discriminante Δ = b² − 4ac',
        ariaLabel: 'Tres parábolas mostrando dos raíces reales, una raíz doble tangente y cero raíces reales',
        svg: svgCartesianPlot({
          w: 560, h: 285,
          xRange: [-3.5, 5.5], yRange: [-3, 5],
          xStep: 1, yStep: 1,
          curves: [
            { fn: (x) => (x - 1) * (x - 1) - 2, color: PAL.success, width: 2.4 },
            { fn: (x) => (x - 1) * (x - 1), color: PAL.warning, width: 2.4 },
            { fn: (x) => (x - 1) * (x - 1) + 2, color: PAL.danger, width: 2.4 }
          ],
          points: [
            { x: 1 - Math.sqrt(2), y: 0, color: PAL.success, r: 4.5 },
            { x: 1 + Math.sqrt(2), y: 0, color: PAL.success, r: 4.5 },
            { x: 1, y: 0, color: PAL.warning, r: 5 }
          ],
          annotations: [
            { x: 3.7, y: 4.1, text: 'Δ < 0 (0 cortes reales)', color: PAL.danger },
            { x: 3.9, y: 2.2, text: 'Δ = 0 (1 raíz doble)', color: PAL.warning },
            { x: 4.0, y: 0.7, text: 'Δ > 0 (2 raíces reales)', color: PAL.success }
          ]
        }),
        legend: [
          { color: PAL.success, label: 'Δ > 0: la parábola corta el eje x en 2 puntos' },
          { color: PAL.warning, label: 'Δ = 0: vértice tangente al eje x' },
          { color: PAL.danger, label: 'Δ < 0: raíces complejas conjugadas (sin corte real)' }
        ],
        caption: 'El signo de Δ = b² − 4ac anticipa cuántas veces la parábola y = ax² + bx + c intersecta al eje x antes de resolver la fórmula general.'
      },
      deep: [
        {
          id: 'alg-3-deep-1',
          kind: 'geometry',
          badge: 'Sistemas 2×2',
          title: 'Los 3 escenarios geométricos de dos rectas en el plano',
          ariaLabel: 'Tres paneles comparando rectas secantes, paralelas y coincidentes en sistemas lineales 2 por 2',
          svg: svgGeometryDiagram({
            w: 560, h: 220,
            header: 'Interpretación gráfica de un sistema lineal 2×2',
            render: () => {
              const panel = (x0, title, sub, col, content) => [
                `<rect x="${x0}" y="38" width="164" height="166" rx="10" fill="${PAL.surface}" stroke="${col}" stroke-width="1.5"/>`,
                txt(x0 + 82, 58, title, { size: 11.2, bold: true, color: col }),
                `<line x1="${x0 + 18}" y1="128" x2="${x0 + 146}" y2="128" stroke="${PAL.grid}" stroke-width="1"/>`,
                `<line x1="${x0 + 82}" y1="70" x2="${x0 + 82}" y2="168" stroke="${PAL.grid}" stroke-width="1"/>`,
                content,
                txt(x0 + 82, 190, sub, { size: 10, color: PAL.muted })
              ].join('');
              return [
                panel(18, 'Solución única', 'm₁ ≠ m₂ (Compatible det.)', PAL.success,
                  `<line x1="36" y1="158" x2="164" y2="82" stroke="${PAL.primary}" stroke-width="2.3"/>` +
                  `<line x1="36" y1="90" x2="164" y2="152" stroke="${PAL.cyan}" stroke-width="2.3"/>` +
                  `<circle cx="104" cy="118" r="4.8" fill="${PAL.success}" stroke="${PAL.surface}" stroke-width="1.4"/>`
                ),
                panel(198, 'Sin solución', 'm₁ = m₂, b₁ ≠ b₂ (Paralelas)', PAL.danger,
                  `<line x1="216" y1="146" x2="344" y2="80" stroke="${PAL.primary}" stroke-width="2.3"/>` +
                  `<line x1="216" y1="168" x2="344" y2="102" stroke="${PAL.danger}" stroke-width="2.3"/>`
                ),
                panel(378, 'Infinitas soluciones', 'Misma recta (m₁=m₂, b₁=b₂)', PAL.warning,
                  `<line x1="396" y1="156" x2="524" y2="84" stroke="${PAL.primary}" stroke-width="4.5" stroke-opacity="0.35"/>` +
                  `<line x1="396" y1="156" x2="524" y2="84" stroke="${PAL.warning}" stroke-width="2.1" stroke-dasharray="6 4"/>`
                )
              ].join('');
            }
          }),
          caption: 'Resolver un sistema 2×2 equivale a localizar la intersección de dos rectas: un punto único, ningún punto (paralelas) o toda la recta (ecuaciones proporcionales).'
        }
      ]
    }),

    'alg-4': () => ({
      hero: {
        id: 'alg-4-hero',
        kind: 'numberline',
        badge: 'Valor Absoluto',
        title: 'El valor absoluto como distancia al centro a en la recta real',
        ariaLabel: 'Dos rectas numéricas comparando |x-a| menor que r (intervalo acotado) y |x-a| mayor o igual que r (colas exteriores)',
        svg: svgNumberLine({
          w: 560, h: 255,
          header: '|x − a| mide la distancia entre x y el centro a',
          lines: [
            {
              y: 94, min: -2, max: 8, step: 1,
              title: 'Caso 1: |x − 3| < 2   ⇔   1 < x < 5   (distancia menor que 2)',
              titleColor: PAL.primaryDeep,
              intervals: [{ a: 1, b: 5, color: PAL.primary }],
              arches: [
                { a: 1, b: 3, label: 'r = 2', color: PAL.cyan, height: 18 },
                { a: 3, b: 5, label: 'r = 2', color: PAL.cyan, height: 18 }
              ],
              points: [
                { x: 1, open: true, color: PAL.primary },
                { x: 3, open: false, color: PAL.warning, label: 'a = 3', below: true },
                { x: 5, open: true, color: PAL.primary }
              ]
            },
            {
              y: 196, min: -2, max: 8, step: 1,
              title: 'Caso 2: |x − 3| ≥ 2   ⇔   x ≤ 1  o  x ≥ 5   (colas exteriores)',
              titleColor: PAL.teal,
              intervals: [
                { fromInf: true, b: 1, color: PAL.teal },
                { a: 5, toInf: true, color: PAL.teal }
              ],
              points: [
                { x: 1, open: false, color: PAL.teal },
                { x: 5, open: false, color: PAL.teal }
              ]
            }
          ],
          ariaLabel: 'Valor absoluto como intervalo interior y rayos exteriores en la recta real'
        }),
        caption: 'Pensar |x − a| como “distancia de x hasta a” convierte cualquier desigualdad con valor absoluto en un dibujo inmediato de vecindad interior (<) o exterior (>).'
      },
      deep: [
        {
          id: 'alg-4-deep-1',
          kind: 'numberline',
          badge: 'Tabla de Signos',
          title: 'Método de puntos críticos en inecuación racional (x − 2)/(x + 1) ≥ 0',
          ariaLabel: 'Recta de signos con punto crítico abierto en -1 y cerrado en 2 mostrando intervalos positivo, negativo y positivo',
          svg: svgNumberLine({
            w: 560, h: 190,
            header: 'Cementerio de signos: el denominador SIEMPRE es abierto (○)',
            lines: [
              {
                y: 112, min: -4, max: 5, step: 1,
                intervals: [
                  { fromInf: true, b: -1, color: PAL.success },
                  { a: 2, toInf: true, color: PAL.success }
                ],
                signs: [
                  { a: null, b: -1, sign: '+', text: '(−)/(−) = +' },
                  { a: -1, b: 2, sign: '-', text: '(−)/(+) = −' },
                  { a: 2, b: null, sign: '+', text: '(+)/(+) = +' }
                ],
                points: [
                  { x: -1, open: true, color: PAL.danger, label: 'x ≠ -1 (denom)', below: true },
                  { x: 2, open: false, color: PAL.success, label: 'x = 2 (cero)', below: true }
                ]
              }
            ]
          }),
          caption: 'Solución: (-∞, -1) ∪ [2, ∞). Nunca multipliques una inecuación racional por el denominador porque desconoces su signo; usa puntos críticos y deja abierto el cero del denominador.'
        }
      ]
    }),

    'alg-5': () => ({
      hero: {
        id: 'alg-5-hero',
        kind: 'cartesian',
        badge: 'Plano de Argand',
        title: 'Números complejos z = a + bi, módulo |z| y conjugado z̄ = a − bi',
        ariaLabel: 'Plano complejo mostrando z igual 3 más 2i, su conjugado 3 menos 2i, módulo y ángulo argumento',
        svg: svgCartesianPlot({
          w: 560, h: 280,
          xRange: [-1.5, 5.5], yRange: [-3.2, 3.2],
          xStep: 1, yStep: 1,
          xLabel: 'Re(z)', yLabel: 'Im(z)',
          segments: [
            { x1: 0, y1: 0, x2: 3, y2: 2, color: PAL.primary, width: 2.6, arrow: true },
            { x1: 0, y1: 0, x2: 3, y2: -2, color: PAL.cyan, width: 2.3, arrow: true, dashed: true },
            { x1: 3, y1: 0, x2: 3, y2: 2, color: PAL.muted, dashed: true, width: 1.3 },
            { x1: 3, y1: 0, x2: 3, y2: -2, color: PAL.muted, dashed: true, width: 1.3 }
          ],
          points: [
            { x: 3, y: 2, color: PAL.primary, label: 'z = 3 + 2i', dx: 42, dy: -4 },
            { x: 3, y: -2, color: PAL.cyan, label: 'z̄ = 3 − 2i', dx: 42, dy: 4 }
          ],
          annotations: [
            { x: 1.4, y: 1.5, text: '|z| = √(a² + b²)', color: PAL.primary },
            { x: 4.3, y: 0.45, text: 'z · z̄ = a² + b² ∈ ℝ', color: PAL.success }
          ]
        }),
        legend: [
          { color: PAL.primary, label: 'z = a + bi con módulo |z| = √(a²+b²)' },
          { color: PAL.cyan, label: 'z̄ = a − bi: espejo respecto al eje real' }
        ],
        caption: 'En polinomios con coeficientes reales, toda raíz compleja a + bi aparece siempre acompañada de su conjugada a − bi (simetría especular en el plano complejo).'
      },
      deep: [
        {
          id: 'alg-5-deep-1',
          kind: 'cartesian',
          badge: 'Teorema del Factor',
          title: 'Raíces reales de P(x) = (x+2)(x−1)(x−3) y ciclicidad de iⁿ',
          ariaLabel: 'Polinomio cúbico cruzando el eje x en sus tres raíces reales junto con el ciclo de potencias de la unidad imaginaria i',
          svg: svgCartesianPlot({
            w: 560, h: 255,
            xRange: [-3, 4.5], yRange: [-6, 8],
            xStep: 1, yStep: 2,
            curves: [
              { fn: (x) => (x + 2) * (x - 1) * (x - 3), color: PAL.primary, width: 2.5 }
            ],
            points: [
              { x: -2, y: 0, color: PAL.success, label: 'r₁ = -2', dy: -16 },
              { x: 1, y: 0, color: PAL.success, label: 'r₂ = 1', dy: -16 },
              { x: 3, y: 0, color: PAL.success, label: 'r₃ = 3', dy: -16 }
            ],
            annotations: [
              { x: 2.3, y: 6.2, text: 'P(c) = 0 ⇔ (x − c) divide a P(x)', color: PAL.primary },
              { x: -1.1, y: -4.4, text: 'Ciclo: i¹=i, i²=-1, i³=-i, i⁴=1', color: PAL.warning }
            ]
          }),
          caption: 'Por el Teorema del Factor y la Regla de Ruffini, cada cruce r en el eje x entrega un factor lineal (x − r) que reduce el grado del polinomio en 1.'
        }
      ]
    }),

    /* ----------------------------------------------------------------------
       4. GEOMETRÍA EUCLIDIANA (3 temas)
       ---------------------------------------------------------------------- */
    'geo-1': () => ({
      hero: {
        id: 'geo-1-hero',
        kind: 'geometry',
        badge: 'Teorema de Pitágoras',
        title: 'Relación de áreas a² + b² = c² en el triángulo rectángulo',
        ariaLabel: 'Triángulo rectángulo 3-4-5 con cuadrados de áreas a cuadrada, b cuadrada y c cuadrada sobre sus lados',
        svg: svgGeometryDiagram({
          w: 560, h: 304,
          header: 'La suma de las áreas sobre los catetos iguala al área sobre la hipotenusa',
          render: () => {
            // Triangle vertices: A=(116,200), B=(206,200), C=(116,132.5) -> a=67.5 (3u), b=90 (4u), c=112.5 (5u)
            return [
              // Square on leg a (left of AC: x from 48.5 to 116, y from 132.5 to 200)
              `<rect x="48.5" y="132.5" width="67.5" height="67.5" fill="${PAL.cyanSoft}" stroke="${PAL.cyan}" stroke-width="2"/>`,
              txt(82.25, 171, 'a² = 9', { size: 13, bold: true, color: PAL.cyan, math: true }),
              // Square on leg b (below AB: x from 116 to 206, y from 200 to 290)
              `<rect x="116" y="200" width="90" height="90" fill="${PAL.tealSoft}" stroke="${PAL.teal}" stroke-width="2"/>`,
              txt(161, 250, 'b² = 16', { size: 13.5, bold: true, color: PAL.teal, math: true }),
              // Square on hypotenuse BC: from (116,132.5) to (206,200), normal = (67.5, -90) -> top pts (183.5,42.5) and (273.5,110)
              `<polygon points="116,132.5 206,200 273.5,110 183.5,42.5" fill="${PAL.primarySoft}" stroke="${PAL.primary}" stroke-width="2.2"/>`,
              txt(195, 126, 'c² = 25', { size: 14, bold: true, color: PAL.primaryDeep, math: true }),
              // Triangle
              `<polygon points="116,200 206,200 116,132.5" fill="${PAL.warningSoft}" stroke="${PAL.warning}" stroke-width="2.4"/>`,
              `<path d="M 116 186 L 130 186 L 130 200" fill="none" stroke="${PAL.warning}" stroke-width="1.6"/>`,
              txt(121, 170, 'a=3', { size: 11.5, bold: true, color: PAL.text, anchor: 'start' }),
              txt(162, 194, 'b=4', { size: 11.5, bold: true, color: PAL.text }),
              txt(168, 160, 'c=5', { size: 11.5, bold: true, color: PAL.primaryDeep }),
              // Summary card on right
              `<rect x="316" y="64" width="218" height="176" rx="12" fill="${PAL.surface}" stroke="${PAL.grid}" stroke-width="1.2"/>`,
              txt(425, 98, 'a² + b² = c²', { size: 16, bold: true, color: PAL.primaryDeep, math: true }),
              txt(425, 130, '9 + 16 = 25', { size: 14, bold: true, color: PAL.success }),
              txt(425, 166, 'c = √(a² + b²)', { size: 13, color: PAL.text, math: true }),
              txt(425, 194, 'a = √(c² − b²)', { size: 13, color: PAL.text, math: true }),
              txt(425, 224, 'Solo en Δ rectángulos', { size: 11.5, color: PAL.muted })
            ].join('');
          }
        }),
        caption: 'El Teorema de Pitágoras vincula longitudes mediante áreas: sobre el cateto mayor, el menor y la hipotenusa se cumple siempre a² + b² = c².'
      },
      deep: [
        {
          id: 'geo-1-deep-1',
          kind: 'geometry',
          badge: 'Áreas y Volúmenes',
          title: 'Fórmulas geométricas base para optimización y cálculo',
          ariaLabel: 'Cuatro figuras con fórmulas de área y volumen para triángulo, trapecio, cilindro y cono',
          svg: svgGeometryDiagram({
            w: 560, h: 225,
            header: 'Figuras planas y sólidos más usados en modelación',
            render: () => [
              // 1. Triangle
              `<rect x="16" y="40" width="124" height="168" rx="10" fill="${PAL.surface}" stroke="${PAL.grid}"/>`,
              `<polygon points="34,132 122,132 84,64" fill="${PAL.cyanSoft}" stroke="${PAL.cyan}" stroke-width="1.8"/>`,
              `<line x1="84" y1="64" x2="84" y2="132" stroke="${PAL.danger}" stroke-width="1.3" stroke-dasharray="3 3"/>`,
              txt(92, 102, 'h', { size: 11, color: PAL.danger, bold: true, math: true }),
              txt(78, 146, 'b', { size: 11, color: PAL.cyan, bold: true, math: true }),
              txt(78, 174, 'A = ½·b·h', { size: 11.5, bold: true, color: PAL.text, math: true }),
              txt(78, 194, 'Triángulo', { size: 10, color: PAL.muted }),
              // 2. Trapezoid
              `<rect x="150" y="40" width="124" height="168" rx="10" fill="${PAL.surface}" stroke="${PAL.grid}"/>`,
              `<polygon points="168,132 256,132 238,74 186,74" fill="${PAL.tealSoft}" stroke="${PAL.teal}" stroke-width="1.8"/>`,
              `<line x1="186" y1="74" x2="186" y2="132" stroke="${PAL.danger}" stroke-width="1.3" stroke-dasharray="3 3"/>`,
              txt(212, 68, 'b', { size: 10.5, color: PAL.teal, bold: true }),
              txt(212, 146, 'B', { size: 10.5, color: PAL.teal, bold: true }),
              txt(212, 174, 'A = ½(B+b)h', { size: 11, bold: true, color: PAL.text, math: true }),
              txt(212, 194, 'Trapecio', { size: 10, color: PAL.muted }),
              // 3. Cylinder
              `<rect x="284" y="40" width="124" height="168" rx="10" fill="${PAL.surface}" stroke="${PAL.grid}"/>`,
              `<ellipse cx="346" cy="74" rx="34" ry="11" fill="${PAL.primarySoft}" stroke="${PAL.primary}" stroke-width="1.7"/>`,
              `<line x1="312" y1="74" x2="312" y2="132" stroke="${PAL.primary}" stroke-width="1.7"/>`,
              `<line x1="380" y1="74" x2="380" y2="132" stroke="${PAL.primary}" stroke-width="1.7"/>`,
              `<path d="M 312 132 A 34 11 0 0 0 380 132" fill="none" stroke="${PAL.primary}" stroke-width="1.7"/>`,
              `<path d="M 312 132 A 34 11 0 0 1 380 132" fill="none" stroke="${PAL.primary}" stroke-width="1.1" stroke-dasharray="3 3"/>`,
              txt(346, 174, 'V = π·r²·h', { size: 11.5, bold: true, color: PAL.text, math: true }),
              txt(346, 194, 'Cilindro', { size: 10, color: PAL.muted }),
              // 4. Cone
              `<rect x="418" y="40" width="124" height="168" rx="10" fill="${PAL.surface}" stroke="${PAL.grid}"/>`,
              `<line x1="480" y1="62" x2="446" y2="132" stroke="${PAL.warning}" stroke-width="1.8"/>`,
              `<line x1="480" y1="62" x2="514" y2="132" stroke="${PAL.warning}" stroke-width="1.8"/>`,
              `<ellipse cx="480" cy="132" rx="34" ry="10" fill="${PAL.warningSoft}" stroke="${PAL.warning}" stroke-width="1.6"/>`,
              `<line x1="480" y1="62" x2="480" y2="132" stroke="${PAL.danger}" stroke-width="1.2" stroke-dasharray="3 3"/>`,
              txt(480, 174, 'V = ⅓·π·r²·h', { size: 11.5, bold: true, color: PAL.text, math: true }),
              txt(480, 194, 'Cono circular', { size: 10, color: PAL.muted })
            ].join('')
          }),
          caption: 'Dominar estas áreas y volúmenes en función de sus dimensiones r, b y h permite formular restricciones y funciones objetivo en derivadas e integrales.'
        }
      ]
    }),

    'geo-2': () => ({
      hero: {
        id: 'geo-2-hero',
        kind: 'cartesian',
        badge: 'Tangente y Normal',
        title: 'Pendiente m, recta tangente y recta normal perpendicular (m_T · m_N = −1)',
        ariaLabel: 'Curva con recta tangente y recta normal perpendicular en el punto de tangencia con ángulo recto',
        svg: svgCartesianPlot({
          w: 560, h: 285,
          xRange: [-1, 5.5], yRange: [-1, 5.5],
          xStep: 1, yStep: 1,
          curves: [
            { fn: (x) => 0.35 * x * x + 0.6, color: PAL.primary, width: 2.6 },
            { fn: (x) => 1.4 * (x - 2) + 2, xMin: 0.2, xMax: 4.5, color: PAL.success, width: 2.3 },
            { fn: (x) => (-1 / 1.4) * (x - 2) + 2, xMin: -0.5, xMax: 5, color: PAL.danger, width: 2.2, dashed: true }
          ],
          segments: [
            { x1: 2, y1: 2, x2: 3, y2: 2, color: PAL.muted, dashed: true, width: 1.4 },
            { x1: 3, y1: 2, x2: 3, y2: 3.4, color: PAL.muted, dashed: true, width: 1.4 }
          ],
          points: [
            { x: 2, y: 2, color: PAL.warning, r: 5.5, label: 'P(x₀, y₀)', dx: -44, dy: -10 }
          ],
          annotations: [
            { x: 3.9, y: 4.6, text: 'Tangente: $m_T$', color: PAL.success },
            { x: 4.2, y: 0.55, text: 'Normal: $m_N = -1/m_T$', color: PAL.danger },
            { x: 3.35, y: 2.55, text: 'Δy/Δx', color: PAL.muted, size: 10 },
            { x: 1.85, y: 2.75, text: '90°', color: PAL.warning, size: 10 }
          ]
        }),
        legend: [
          { color: PAL.success, label: 'Tangente: y − y₀ = m_T(x − x₀)' },
          { color: PAL.danger, label: 'Normal: perpendicular (m_T · m_N = -1)' }
        ],
        caption: 'La recta normal forma 90° exactos con la tangente en el punto de contacto; por ello su pendiente es el recíproco negativo −1/m_T.'
      },
      deep: [
        {
          id: 'geo-2-deep-1',
          kind: 'geometry',
          badge: 'Tipos de Pendiente',
          title: 'Los 4 comportamientos posibles de la pendiente m = Δy / Δx',
          ariaLabel: 'Cuatro gráficas pequeñas mostrando pendiente positiva, negativa, cero e indefinida',
          svg: svgGeometryDiagram({
            w: 560, h: 195,
            header: 'Lectura inmediata del signo de la pendiente',
            render: () => {
              const box = (x, title, sub, col, line) => [
                `<rect x="${x}" y="38" width="124" height="140" rx="10" fill="${PAL.surface}" stroke="${col}" stroke-width="1.4"/>`,
                txt(x + 62, 58, title, { size: 11.5, bold: true, color: col }),
                line,
                txt(x + 62, 164, sub, { size: 10, color: PAL.muted })
              ].join('');
              return [
                box(16, 'm > 0', 'Sube → derecha', PAL.success, `<line x1="36" y1="136" x2="120" y2="78" stroke="${PAL.success}" stroke-width="2.6"/>`),
                box(150, 'm < 0', 'Baja → derecha', PAL.danger, `<line x1="170" y1="78" x2="254" y2="136" stroke="${PAL.danger}" stroke-width="2.6"/>`),
                box(284, 'm = 0', 'Horizontal (y = c)', PAL.cyan, `<line x1="304" y1="108" x2="388" y2="108" stroke="${PAL.cyan}" stroke-width="2.6"/>`),
                box(418, 'm indef.', 'Vertical (x = c)', PAL.warning, `<line x1="480" y1="74" x2="480" y2="142" stroke="${PAL.warning}" stroke-width="2.6" stroke-dasharray="5 3"/>`)
              ].join('');
            }
          }),
          caption: 'Una recta horizontal tiene cambio vertical Δy = 0 (m = 0); una vertical tiene Δx = 0, por lo que su pendiente no está definida.'
        }
      ]
    }),

    'geo-3': () => ({
      hero: {
        id: 'geo-3-hero',
        kind: 'geometry',
        badge: 'Circunferencia Euclidiana',
        title: 'Ángulo central (2α) vs. ángulo inscrito (α), cuerda y tangente',
        ariaLabel: 'Circunferencia con centro O, ángulo central 2 alfa, ángulo inscrito alfa sobre el mismo arco y recta tangente perpendicular al radio',
        svg: svgGeometryDiagram({
          w: 560, h: 280,
          header: 'Teorema del ángulo inscrito y elementos notables del círculo',
          render: () => {
            const cx = 195; const cy = 152; const r = 92;
            const pt = (deg) => [cx + r * Math.cos((deg * Math.PI) / 180), cy - r * Math.sin((deg * Math.PI) / 180)];
            const [ax, ay] = pt(-35);
            const [bx, by] = pt(35);
            const [px, py] = pt(175);
            const [tx, ty] = pt(-90);
            return [
              `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${PAL.surface}" stroke="${PAL.primary}" stroke-width="2.2"/>`,
              // Highlighted arc AB
              `<path d="M ${fmt(ax)} ${fmt(ay)} A ${r} ${r} 0 0 0 ${fmt(bx)} ${fmt(by)}" fill="none" stroke="${PAL.warning}" stroke-width="4.2"/>`,
              // Central angle
              `<line x1="${cx}" y1="${cy}" x2="${fmt(ax)}" y2="${fmt(ay)}" stroke="${PAL.danger}" stroke-width="1.9"/>`,
              `<line x1="${cx}" y1="${cy}" x2="${fmt(bx)}" y2="${fmt(by)}" stroke="${PAL.danger}" stroke-width="1.9"/>`,
              // Inscribed angle
              `<line x1="${fmt(px)}" y1="${fmt(py)}" x2="${fmt(ax)}" y2="${fmt(ay)}" stroke="${PAL.teal}" stroke-width="1.9"/>`,
              `<line x1="${fmt(px)}" y1="${fmt(py)}" x2="${fmt(bx)}" y2="${fmt(by)}" stroke="${PAL.teal}" stroke-width="1.9"/>`,
              // Tangent at bottom
              `<line x1="${cx}" y1="${cy}" x2="${fmt(tx)}" y2="${fmt(ty)}" stroke="${PAL.cyan}" stroke-width="1.7" stroke-dasharray="4 3"/>`,
              `<line x1="${cx - 86}" y1="${fmt(ty)}" x2="${cx + 86}" y2="${fmt(ty)}" stroke="${PAL.cyan}" stroke-width="2.1"/>`,
              `<path d="M ${cx} ${fmt(ty - 10)} L ${cx + 10} ${fmt(ty - 10)} L ${cx + 10} ${fmt(ty)}" fill="none" stroke="${PAL.cyan}" stroke-width="1.3"/>`,
              `<circle cx="${cx}" cy="${cy}" r="4" fill="${PAL.danger}"/>`,
              txt(cx - 12, cy - 8, 'O', { size: 11.5, bold: true, color: PAL.danger }),
              txt(cx + 28, cy + 4, '2α', { size: 12, bold: true, color: PAL.danger, math: true }),
              txt(px + 28, py + 5, 'α', { size: 12, bold: true, color: PAL.teal, math: true }),
              txt(bx + 12, by, 'B', { size: 11, bold: true }),
              txt(ax + 12, ay + 6, 'A', { size: 11, bold: true }),
              txt(cx + 66, ty + 15, 'Tangente ⊥ radio', { size: 10, bold: true, color: PAL.cyan }),
              // Right explanatory box
              `<rect x="334" y="54" width="202" height="190" rx="10" fill="${PAL.surface}" stroke="${PAL.grid}"/>`,
              txt(435, 80, 'Relaciones Clave', { size: 12, bold: true, color: PAL.primaryDeep }),
              labelPill(435, 114, '∡ inscrito = ½ · ∡ central', { size: 10.8, color: PAL.teal, bold: true }),
              txt(435, 148, 'Arco de 180° (diámetro)', { size: 10.5, color: PAL.muted }),
              txt(435, 166, '⇒ ángulo inscrito = 90°', { size: 11, bold: true, color: PAL.primary }),
              txt(435, 198, 'Potencia de un punto:', { size: 10.5, color: PAL.muted }),
              txt(435, 218, 'PA · PB = PC · PD = PT²', { size: 11, bold: true, color: PAL.warning, math: true })
            ].join('');
          }
        }),
        caption: 'Todo ángulo inscrito que abre el mismo arco AB mide exactamente la mitad del ángulo central; además, toda tangente es perpendicular al radio en el punto de contacto.'
      },
      deep: [
        {
          id: 'geo-3-deep-1',
          kind: 'geometry',
          badge: 'Arquímedes y Semejanza',
          title: 'Proporción 1 : 2 : 3 de Arquímedes (Cono, Esfera, Cilindro) y escalamiento k',
          ariaLabel: 'Comparación volumétrica 1 a 2 a 3 entre cono, esfera y cilindro de mismo radio y altura 2r',
          svg: svgGeometryDiagram({
            w: 560, h: 245,
            header: 'Sólidos inscritos de radio r y altura h = 2r  |  Semejanza: L→kL, A→k²A, V→k³V',
            render: () => [
              // Cone
              `<rect x="20" y="42" width="160" height="184" rx="10" fill="${PAL.surface}" stroke="${PAL.cyan}" stroke-width="1.5"/>`,
              `<line x1="100" y1="64" x2="62" y2="148" stroke="${PAL.cyan}" stroke-width="2"/>`,
              `<line x1="100" y1="64" x2="138" y2="148" stroke="${PAL.cyan}" stroke-width="2"/>`,
              `<ellipse cx="100" cy="148" rx="38" ry="11" fill="${PAL.cyanSoft}" stroke="${PAL.cyan}" stroke-width="1.8"/>`,
              txt(100, 184, 'Cono = ⅓·πr²(2r)', { size: 10.8, bold: true, color: PAL.cyan, math: true }),
              labelPill(100, 208, 'Proporción: 1', { size: 10.5, color: PAL.cyan, bold: true }),
              // Sphere
              `<rect x="200" y="42" width="160" height="184" rx="10" fill="${PAL.surface}" stroke="${PAL.primary}" stroke-width="1.5"/>`,
              `<circle cx="280" cy="108" r="42" fill="${PAL.primarySoft}" stroke="${PAL.primary}" stroke-width="2"/>`,
              `<ellipse cx="280" cy="108" rx="42" ry="13" fill="none" stroke="${PAL.primary}" stroke-width="1.3" stroke-dasharray="4 3"/>`,
              txt(280, 184, 'Esfera = ⅔·πr²(2r)', { size: 10.8, bold: true, color: PAL.primaryDeep, math: true }),
              labelPill(280, 208, 'Proporción: 2', { size: 10.5, color: PAL.primary, bold: true }),
              // Cylinder
              `<rect x="380" y="42" width="160" height="184" rx="10" fill="${PAL.surface}" stroke="${PAL.success}" stroke-width="1.5"/>`,
              `<ellipse cx="460" cy="72" rx="38" ry="11" fill="${PAL.successSoft}" stroke="${PAL.success}" stroke-width="1.8"/>`,
              `<line x1="422" y1="72" x2="422" y2="148" stroke="${PAL.success}" stroke-width="2"/>`,
              `<line x1="498" y1="72" x2="498" y2="148" stroke="${PAL.success}" stroke-width="2"/>`,
              `<path d="M 422 148 A 38 11 0 0 0 498 148" fill="none" stroke="${PAL.success}" stroke-width="2"/>`,
              `<path d="M 422 148 A 38 11 0 0 1 498 148" fill="none" stroke="${PAL.success}" stroke-width="1.1" stroke-dasharray="3 3"/>`,
              txt(460, 184, 'Cilindro = πr²(2r)', { size: 10.8, bold: true, color: PAL.success, math: true }),
              labelPill(460, 208, 'Proporción: 3', { size: 10.5, color: PAL.success, bold: true })
            ].join('')
          }),
          caption: 'Con el mismo radio r y altura 2r, el volumen de un cono más el de una esfera llena exactamente el cilindro circunscrito (1 + 2 = 3). Si escalas una figura por k, su volumen crece por k³.'
        }
      ]
    }),

    /* ----------------------------------------------------------------------
       5. GEOMETRÍA ANALÍTICA Y CÓNICAS (7 temas)
       ---------------------------------------------------------------------- */
    'ga-1': () => ({
      hero: {
        id: 'ga-1-hero',
        kind: 'cartesian',
        badge: 'Recta Avanzada',
        title: 'Ángulo θ entre dos rectas y distancia perpendicular de un punto a una recta',
        ariaLabel: 'Dos rectas formando ángulo theta y segmento perpendicular de distancia mínima desde un punto a una recta',
        svg: svgCartesianPlot({
          w: 560, h: 285,
          xRange: [-1, 6.5], yRange: [-1, 5],
          xStep: 1, yStep: 1,
          curves: [
            { fn: (x) => 0.4 * x + 0.8, color: PAL.primary, width: 2.5 },
            { fn: (x) => 1.5 * x - 1.4, color: PAL.cyan, width: 2.4 }
          ],
          segments: [
            // Perpendicular from P(1, 4) to y = 0.4x + 0.8 (0.4x - y + 0.8 = 0)
            // Foot: t = (0.4*1 - 4 + 0.8)/(0.16+1) = -2.8/1.16 = -2.4138 -> foot=(1 - 0.4*(-2.4138), 4 - (-1)*(-2.4138))=(1.965, 1.586)
            { x1: 1, y1: 4, x2: 1.965, y2: 1.586, color: PAL.danger, width: 2.2, dashed: true }
          ],
          points: [
            { x: 2, y: 1.6, color: PAL.warning, r: 4.8, label: 'Intersección', dx: 48, dy: 14 },
            { x: 1, y: 4, color: PAL.danger, r: 5, label: 'P(x₀, y₀)', dx: 0, dy: -16 }
          ],
          annotations: [
            { x: 4.8, y: 3.1, text: 'L₁ (m₁)', color: PAL.primary },
            { x: 4.2, y: 4.5, text: 'L₂ (m₂)', color: PAL.cyan },
            { x: 0.45, y: 2.55, text: 'd = |Ax₀+By₀+C|/√(A²+B²)', color: PAL.danger, anchor: 'start', size: 10 },
            { x: 3.05, y: 2.55, text: 'θ', color: PAL.warning, size: 12 }
          ]
        }),
        caption: 'La distancia mínima de un punto a una recta siempre se mide sobre la perpendicular; el ángulo agudo entre rectas secantes cumple tan θ = |(m₂ − m₁)/(1 + m₁m₂)|.'
      },
      deep: [
        {
          id: 'ga-1-deep-1',
          kind: 'cartesian',
          badge: 'División y Haz de Rectas',
          title: 'División de segmento en razón r = AP/PB y familia L₁ + kL₂ = 0',
          ariaLabel: 'Segmento AB dividido por punto P y haz de rectas concurrentes pasando por un mismo punto',
          svg: svgCartesianPlot({
            w: 560, h: 245,
            xRange: [-1, 7], yRange: [-1, 5],
            xStep: 1, yStep: 1,
            segments: [
              { x1: 0, y1: 1, x2: 3, y2: 4, color: PAL.primary, width: 2.8 },
              // Concurrent pencil at (5, 2)
              { x1: 3.5, y1: 0.5, x2: 6.5, y2: 3.5, color: PAL.cyan, width: 1.7 },
              { x1: 3.4, y1: 2.8, x2: 6.6, y2: 1.2, color: PAL.teal, width: 1.7 },
              { x1: 3.6, y1: 1.5, x2: 6.4, y2: 2.5, color: PAL.warning, width: 1.7, dashed: true },
              { x1: 4.3, y1: 0.2, x2: 5.7, y2: 3.8, color: PAL.primary, width: 1.5, dashed: true }
            ],
            points: [
              { x: 0, y: 1, color: PAL.primary, label: 'A(x₁,y₁)', dx: 24, dy: 16 },
              { x: 1, y: 2, color: PAL.success, label: 'P (r = 1:2)', dx: 42, dy: 8 },
              { x: 3, y: 4, color: PAL.primary, label: 'B(x₂,y₂)', dx: -26, dy: -14 },
              { x: 5, y: 2, color: PAL.danger, r: 5.2, label: 'Haz L₁+kL₂=0', dx: 0, dy: -22 }
            ]
          }),
          caption: 'Las coordenadas de P que divide AB en razón r son x = (x₁ + rx₂)/(1 + r). Todas las rectas L₁ + kL₂ = 0 concurren en la intersección de L₁ y L₂ sin necesidad de resolver el sistema.'
        }
      ]
    }),

    'ga-2': () => ({
      hero: {
        id: 'ga-2-hero',
        kind: 'conic',
        badge: 'La Circunferencia',
        title: 'Ecuación ordinaria (x − h)² + (y − k)² = r² y recta tangente',
        ariaLabel: 'Circunferencia con centro h, k, radio r y recta tangente perpendicular al radio en el punto de contacto',
        svg: svgConicDiagram({
          w: 560, h: 285,
          xRange: [-2.5, 6.5], yRange: [-1.5, 5.5],
          xStep: 1, yStep: 1,
          parametric: [
            { fx: (t) => 2 + 2 * Math.cos(t), fy: (t) => 2 + 2 * Math.sin(t), tMin: 0, tMax: Math.PI * 2, color: PAL.primary, width: 2.6, fill: PAL.primary, fillOpacity: 0.08 }
          ],
          curves: [
            // Tangent at P(2 + 2cos(37°), 2 + 2sin(37°)) = (3.6, 3.2): normal vector (1.6, 1.2) => slope -4/3
            { fn: (x) => 3.2 - (4 / 3) * (x - 3.6), xMin: 1.5, xMax: 5.5, color: PAL.success, width: 2.2 }
          ],
          segments: [
            { x1: 2, y1: 2, x2: 3.6, y2: 3.2, color: PAL.warning, width: 2.2 },
            { x1: 2, y1: 0, x2: 2, y2: 2, color: PAL.muted, dashed: true, width: 1.2 },
            { x1: 0, y1: 2, x2: 2, y2: 2, color: PAL.muted, dashed: true, width: 1.2 }
          ],
          points: [
            { x: 2, y: 2, color: PAL.danger, label: 'C(h, k)', dx: -26, dy: 14 },
            { x: 3.6, y: 3.2, color: PAL.success, label: 'P(x₁, y₁)', dx: 38, dy: -8 }
          ],
          annotations: [
            { x: 2.65, y: 2.9, text: 'r', color: PAL.warning, size: 12 },
            { x: 4.85, y: 1.2, text: 'Tangente ⊥ r', color: PAL.success }
          ]
        }),
        caption: 'Completando cuadrados en x² + y² + Dx + Ey + F = 0 obtienes el centro C(−D/2, −E/2) y el radio r = ½√(D² + E² − 4F).'
      },
      deep: [
        {
          id: 'ga-2-deep-1',
          kind: 'conic',
          badge: 'Eje Radical',
          title: 'Potencia de un punto y eje radical C₁ − C₂ = 0 de dos circunferencias',
          ariaLabel: 'Dos circunferencias secantes con su recta eje radical perpendicular a la línea de centros',
          svg: svgConicDiagram({
            w: 560, h: 250,
            xRange: [-3, 6], yRange: [-3, 3],
            xStep: 1, yStep: 1,
            parametric: [
              { fx: (t) => -0.4 + 2.1 * Math.cos(t), fy: (t) => 2.1 * Math.sin(t), tMin: 0, tMax: Math.PI * 2, color: PAL.primary, width: 2.3 },
              { fx: (t) => 2.5 + 1.8 * Math.cos(t), fy: (t) => 1.8 * Math.sin(t), tMin: 0, tMax: Math.PI * 2, color: PAL.cyan, width: 2.3 }
            ],
            asymptotes: [
              { type: 'v', x: 1.25, color: PAL.danger }
            ],
            segments: [
              { x1: -0.4, y1: 0, x2: 2.5, y2: 0, color: PAL.muted, dashed: true, width: 1.6 }
            ],
            points: [
              { x: -0.4, y: 0, color: PAL.primary, label: 'C₁', dy: 16 },
              { x: 2.5, y: 0, color: PAL.cyan, label: 'C₂', dy: 16 }
            ],
            annotations: [
              { x: 1.25, y: 2.45, text: 'Eje radical: C₁ − C₂ = 0', color: PAL.danger }
            ]
          }),
          caption: 'Restar las ecuaciones generales normalizadas de dos circunferencias elimina x² y y², produciendo la recta del eje radical perpendicular a la línea de centros.'
        }
      ]
    }),

    'ga-3': () => ({
      hero: {
        id: 'ga-3-hero',
        kind: 'conic',
        badge: 'La Parábola',
        title: 'Vértice V, Foco F, Directriz, parámetro p y Lado Recto (LR = 4p)',
        ariaLabel: 'Parábola horizontal y cuadrada igual 4px con vértice, foco, directriz, lado recto y distancias iguales desde un punto',
        svg: svgConicDiagram({
          w: 560, h: 285,
          xRange: [-3, 7], yRange: [-4.5, 4.5],
          xStep: 1, yStep: 1,
          parametric: [
            { fx: (t) => (t * t) / 4, fy: (t) => t, tMin: -4.2, tMax: 4.2, color: PAL.primary, width: 2.7 }
          ],
          asymptotes: [
            { type: 'v', x: -1, color: PAL.danger }
          ],
          segments: [
            // Latus rectum at x = 1, y from -2 to 2
            { x1: 1, y1: -2, x2: 1, y2: 2, color: PAL.teal, width: 2.1, dashed: true },
            // Equal distances from P(2.25, 3) to F(1,0) and D(-1,3)
            { x1: -1, y1: 3, x2: 2.25, y2: 3, color: PAL.warning, width: 2 },
            { x1: 1, y1: 0, x2: 2.25, y2: 3, color: PAL.warning, width: 2 }
          ],
          points: [
            { x: 0, y: 0, color: PAL.primary, label: 'V(0,0)', dx: -20, dy: 16 },
            { x: 1, y: 0, color: PAL.danger, label: 'F(p,0)', dx: 24, dy: 16 },
            { x: 2.25, y: 3, color: PAL.warning, label: 'P(x,y)', dx: 30, dy: -6 }
          ],
          annotations: [
            { x: -1.9, y: -3.4, text: 'Directriz x = -p', color: PAL.danger },
            { x: 2.1, y: -1.3, text: 'LR = |4p|', color: PAL.teal },
            { x: 0.65, y: 3.45, text: 'd(P,D) = d(P,F)', color: PAL.warning }
          ]
        }),
        legend: [
          { color: PAL.warning, label: 'Definición: d(P, F) = d(P, Directriz)' },
          { color: PAL.teal, label: 'Ancho focal (Lado Recto) = |4p|' }
        ],
        caption: 'Cada punto P de la parábola equidista del foco F y de la directriz; el vértice está justo a mitad de camino (distancia p a cada uno).'
      },
      deep: [
        {
          id: 'ga-3-deep-1',
          kind: 'conic',
          badge: 'Propiedad Óptica',
          title: 'Propiedad reflectora parabólica: rayos paralelos convergen al foco F',
          ariaLabel: 'Parábola reflejando rayos paralelos al eje hacia el punto foco F',
          svg: svgConicDiagram({
            w: 560, h: 245,
            xRange: [-1, 7], yRange: [-4, 4],
            xStep: 1, yStep: 1,
            parametric: [
              { fx: (t) => (t * t) / 4, fy: (t) => t, tMin: -3.8, tMax: 3.8, color: PAL.primary, width: 2.7 }
            ],
            segments: [
              { x1: 6.5, y1: 3, x2: 2.25, y2: 3, color: PAL.warning, width: 1.9, arrow: true },
              { x1: 2.25, y1: 3, x2: 1, y2: 0, color: PAL.success, width: 1.9, arrow: true },
              { x1: 6.5, y1: 1.8, x2: 0.81, y2: 1.8, color: PAL.warning, width: 1.9, arrow: true },
              { x1: 0.81, y1: 1.8, x2: 1, y2: 0, color: PAL.success, width: 1.9, arrow: true },
              { x1: 6.5, y1: -2.6, x2: 1.69, y2: -2.6, color: PAL.warning, width: 1.9, arrow: true },
              { x1: 1.69, y1: -2.6, x2: 1, y2: 0, color: PAL.success, width: 1.9, arrow: true }
            ],
            points: [
              { x: 1, y: 0, color: PAL.danger, r: 5.5, label: 'Foco F', dx: 28, dy: 0 }
            ],
            annotations: [
              { x: 5.1, y: 3.45, text: 'Rayos paralelos al eje', color: PAL.warning },
              { x: 4.5, y: -3.2, text: 'Antenas y faros parabólicos', color: PAL.success }
            ]
          }),
          caption: 'Cualquier rayo que entra paralelo al eje focal rebota en la curva directamente hacia el foco F (y viceversa en reflectores y linternas).'
        }
      ]
    }),

    'ga-4': () => ({
      hero: {
        id: 'ga-4-hero',
        kind: 'conic',
        badge: 'La Elipse',
        title: 'Semiejes a y b, focos c, relación a² = b² + c² y suma d₁ + d₂ = 2a',
        ariaLabel: 'Elipse centrada en el origen mostrando semiejes a y b, focos F1 y F2, triángulo rectángulo a-b-c y cuerda constante',
        svg: svgConicDiagram({
          w: 560, h: 285,
          xRange: [-5.5, 5.5], yRange: [-3.8, 3.8],
          xStep: 1, yStep: 1,
          parametric: [
            { fx: (t) => 4 * Math.cos(t), fy: (t) => 2.6 * Math.sin(t), tMin: 0, tMax: Math.PI * 2, color: PAL.primary, width: 2.7, fill: PAL.primary, fillOpacity: 0.08 }
          ],
          segments: [
            // Pythagorean triangle (0,0)-(c,0)-(0,b): c = sqrt(16 - 6.76) = 3.04
            { x1: 0, y1: 0, x2: 3.04, y2: 0, color: PAL.cyan, width: 2.2 },
            { x1: 0, y1: 0, x2: 0, y2: 2.6, color: PAL.teal, width: 2.2 },
            { x1: 0, y1: 2.6, x2: 3.04, y2: 0, color: PAL.warning, width: 2.2 },
            // String d1 + d2 to P(-2.2, 2.17)
            { x1: -3.04, y1: 0, x2: -2.2, y2: 2.17, color: PAL.success, width: 1.9, dashed: true },
            { x1: 3.04, y1: 0, x2: -2.2, y2: 2.17, color: PAL.success, width: 1.9, dashed: true }
          ],
          points: [
            { x: -3.04, y: 0, color: PAL.danger, label: 'F₁(-c,0)', dy: 16 },
            { x: 3.04, y: 0, color: PAL.danger, label: 'F₂(c,0)', dy: 16 },
            { x: 4, y: 0, color: PAL.primary, label: 'V(a,0)', dx: 18, dy: -16 },
            { x: 0, y: 2.6, color: PAL.teal, label: 'B(0,b)', dy: -14 },
            { x: -2.2, y: 2.17, color: PAL.success, label: 'P', dx: -12, dy: -10 }
          ],
          annotations: [
            { x: 1.9, y: 1.65, text: 'a', color: PAL.warning, size: 12 },
            { x: -3.2, y: 3.1, text: 'd₁ + d₂ = 2a', color: PAL.success },
            { x: 3.7, y: -2.9, text: 'a² = b² + c²', color: PAL.primary }
          ]
        }),
        legend: [
          { color: PAL.warning, label: 'Hipotenusa = semieje mayor a (a > b y a > c)' },
          { color: PAL.success, label: 'Cuerda constante d₁ + d₂ = 2a' }
        ],
        caption: 'En la elipse el semieje mayor a es siempre la hipotenusa del triángulo (b, c, a); la excentricidad e = c/a ∈ (0, 1) mide qué tan alargada es.'
      },
      deep: [
        {
          id: 'ga-4-deep-1',
          kind: 'conic',
          badge: 'Excentricidad e = c/a',
          title: 'Cómo cambia la forma de la elipse al variar la excentricidad e',
          ariaLabel: 'Tres elipses concéntricas con excentricidades 0, 0.6 y 0.9',
          svg: svgConicDiagram({
            w: 560, h: 245,
            xRange: [-5, 5], yRange: [-3.6, 3.6],
            xStep: 1, yStep: 1,
            parametric: [
              { fx: (t) => 3.2 * Math.cos(t), fy: (t) => 3.2 * Math.sin(t), tMin: 0, tMax: Math.PI * 2, color: PAL.cyan, width: 2, dashed: true },
              { fx: (t) => 3.2 * Math.cos(t), fy: (t) => 2.56 * Math.sin(t), tMin: 0, tMax: Math.PI * 2, color: PAL.primary, width: 2.4 },
              { fx: (t) => 3.2 * Math.cos(t), fy: (t) => 1.3 * Math.sin(t), tMin: 0, tMax: Math.PI * 2, color: PAL.warning, width: 2.4 }
            ],
            annotations: [
              { x: -3.2, y: 2.95, text: 'e = 0 (círculo)', color: PAL.cyan },
              { x: 3.3, y: 2.3, text: 'e = 0.6', color: PAL.primary },
              { x: 3.4, y: 0.7, text: 'e = 0.91 (achatada)', color: PAL.warning }
            ]
          }),
          caption: 'Cuando los focos se acercan al centro (c → 0), e → 0 y la elipse se vuelve circunferencia; cuando c → a, e → 1 y se estira hacia un segmento.'
        }
      ]
    }),

    'ga-5': () => ({
      hero: {
        id: 'ga-5-hero',
        kind: 'conic',
        badge: 'La Hipérbola',
        title: 'Vértices ±a, focos ±c, rectángulo fundamental 2a×2b y asíntotas',
        ariaLabel: 'Hipérbola horizontal con rectángulo central, asíntotas diagonales, vértices y focos',
        svg: svgConicDiagram({
          w: 560, h: 285,
          xRange: [-6, 6], yRange: [-4, 4],
          xStep: 1, yStep: 1,
          asymptotes: [
            { type: 'oblique', m: 0.75, b: 0, color: PAL.danger },
            { type: 'oblique', m: -0.75, b: 0, color: PAL.danger }
          ],
          curves: [
            { fn: (x) => (x >= 2 ? 1.5 * Math.sqrt((x * x) / 4 - 1) : NaN), xMin: 2, xMax: 6, color: PAL.primary, width: 2.7 },
            { fn: (x) => (x >= 2 ? -1.5 * Math.sqrt((x * x) / 4 - 1) : NaN), xMin: 2, xMax: 6, color: PAL.primary, width: 2.7 },
            { fn: (x) => (x <= -2 ? 1.5 * Math.sqrt((x * x) / 4 - 1) : NaN), xMin: -6, xMax: -2, color: PAL.primary, width: 2.7 },
            { fn: (x) => (x <= -2 ? -1.5 * Math.sqrt((x * x) / 4 - 1) : NaN), xMin: -6, xMax: -2, color: PAL.primary, width: 2.7 }
          ],
          segments: [
            { x1: -2, y1: -1.5, x2: 2, y2: -1.5, color: PAL.teal, dashed: true, width: 1.6 },
            { x1: -2, y1: 1.5, x2: 2, y2: 1.5, color: PAL.teal, dashed: true, width: 1.6 },
            { x1: -2, y1: -1.5, x2: -2, y2: 1.5, color: PAL.teal, dashed: true, width: 1.6 },
            { x1: 2, y1: -1.5, x2: 2, y2: 1.5, color: PAL.teal, dashed: true, width: 1.6 }
          ],
          points: [
            { x: -2, y: 0, color: PAL.primary, label: 'V₁(-a,0)', dy: 16 },
            { x: 2, y: 0, color: PAL.primary, label: 'V₂(a,0)', dy: 16 },
            { x: -2.5, y: 0, color: PAL.warning, label: 'F₁', dy: -16 },
            { x: 2.5, y: 0, color: PAL.warning, label: 'F₂', dy: -16 }
          ],
          annotations: [
            { x: 4.4, y: 3.4, text: 'y = ±(b/a)x', color: PAL.danger },
            { x: 0, y: 2.6, text: 'c² = a² + b²  (e > 1)', color: PAL.teal }
          ]
        }),
        caption: 'Las diagonales del rectángulo 2a × 2b fijan las asíntotas y = ±(b/a)x. A diferencia de la elipse, aquí la distancia focal c es la mayor: c² = a² + b².'
      },
      deep: [
        {
          id: 'ga-5-deep-1',
          kind: 'conic',
          badge: 'Hipérbola Equilátera',
          title: 'Caso especial xy = k (a = b, asíntotas = ejes coordenados)',
          ariaLabel: 'Hipérbola equilátera xy igual 2 en el primer y tercer cuadrantes con ejes como asíntotas',
          svg: svgConicDiagram({
            w: 560, h: 245,
            xRange: [-5, 5], yRange: [-4, 4],
            xStep: 1, yStep: 1,
            curves: [
              { fn: (x) => (Math.abs(x) > 0.08 ? 2 / x : NaN), color: PAL.cyan, width: 2.6 }
            ],
            segments: [
              { x1: -3.5, y1: -3.5, x2: 3.5, y2: 3.5, color: PAL.warning, dashed: true, width: 1.5 }
            ],
            points: [
              { x: Math.SQRT2, y: Math.SQRT2, color: PAL.primary, label: 'V(√k, √k)', dx: 42, dy: -8 },
              { x: -Math.SQRT2, y: -Math.SQRT2, color: PAL.primary }
            ],
            annotations: [
              { x: 3.2, y: 2.7, text: 'Eje focal y = x (45°)', color: PAL.warning },
              { x: -3.2, y: 2.4, text: 'xy = k  ⇒  e = √2', color: PAL.cyan }
            ]
          }),
          caption: 'La hipérbola equilátera xy = k corresponde a girar una hipérbola con a = b exactamente 45°; sus asíntotas coinciden con los ejes x e y.'
        }
      ]
    }),

    'ga-6': () => ({
      hero: {
        id: 'ga-6-hero',
        kind: 'conic',
        badge: 'Rotación de Ejes',
        title: 'Eliminación del término Bxy girando los ejes un ángulo θ',
        ariaLabel: 'Elipse rotada con ejes originales x,y y nuevos ejes rotados x prima, y prima a un ángulo theta',
        svg: svgConicDiagram({
          w: 560, h: 285,
          xRange: [-4.5, 4.5], yRange: [-3.5, 3.5],
          xStep: 1, yStep: 1,
          parametric: [
            {
              // Ellipse a=3.2, b=1.4 rotated by 35 deg
              fx: (t) => 3.2 * Math.cos(t) * Math.cos(0.61) - 1.4 * Math.sin(t) * Math.sin(0.61),
              fy: (t) => 3.2 * Math.cos(t) * Math.sin(0.61) + 1.4 * Math.sin(t) * Math.cos(0.61),
              tMin: 0, tMax: Math.PI * 2, color: PAL.primary, width: 2.7, fill: PAL.primary, fillOpacity: 0.1
            }
          ],
          segments: [
            { x1: -3.4, y1: -2.38, x2: 3.4, y2: 2.38, color: PAL.success, width: 2, arrow: true },
            { x1: 1.9, y1: -2.7, x2: -1.9, y2: 2.7, color: PAL.success, width: 2, arrow: true }
          ],
          annotations: [
            { x: 3.3, y: 2.7, text: "x'", color: PAL.success, size: 13 },
            { x: -2.2, y: 2.8, text: "y'", color: PAL.success, size: 13 },
            { x: 1.55, y: 0.55, text: 'θ', color: PAL.warning, size: 12 },
            { x: -2.6, y: -2.8, text: 'cot(2θ) = (A − C) / B', color: PAL.primary }
          ]
        }),
        caption: 'El término cruzado Bxy inclina la cónica respecto a los ejes coordenados. Girar el sistema un ángulo θ tal que cot(2θ) = (A − C)/B alinea los nuevos ejes (x′, y′) con la simetría de la curva.'
      },
      deep: [
        {
          id: 'ga-6-deep-1',
          kind: 'schema',
          badge: 'Discriminante Invariante',
          title: 'Clasificación de Ax² + Bxy + Cy² + Dx + Ey + F = 0 con I = B² − 4AC',
          ariaLabel: 'Esquema de clasificación de cónicas según el signo del invariante B cuadrada menos 4AC',
          svg: svgFlowSchema({
            w: 560, h: 240,
            header: 'Invariante bajo rotación: B′² − 4A′C′ = B² − 4AC',
            nodes: [
              { id: 'root', x: 145, y: 38, w: 270, h: 42, tone: 'primary', title: 'Calcula I = B² − 4AC', sub: 'Invariante ortogonal', math: true },
              { id: 'el', x: 20, y: 112, w: 162, h: 108, tone: 'cyan', badge: 'I < 0', title: 'Elipse / Círculo', sub: 'Degenera en punto o ∅', math: false },
              { id: 'pa', x: 199, y: 112, w: 162, h: 108, tone: 'warning', badge: 'I = 0', title: 'Parábola', sub: 'Degenera en rectas paralelas', math: false },
              { id: 'hi', x: 378, y: 112, w: 162, h: 108, tone: 'success', badge: 'I > 0', title: 'Hipérbola', sub: 'Degenera en 2 rectas secantes', math: false }
            ],
            edges: [
              { from: 'root', to: 'el' },
              { from: 'root', to: 'pa' },
              { from: 'root', to: 'hi' }
            ]
          }),
          caption: 'Sin rotar ni completar cuadrados, el signo de I = B² − 4AC identifica el género de la cónica de inmediato (salvo casos degenerados cuando el determinante 3×3 es Δ = 0).'
        }
      ]
    }),

    'ga-7': () => ({
      hero: {
        id: 'ga-7-hero',
        kind: 'conic',
        badge: 'Coordenadas Polares',
        title: 'Rosa polar r = cos(2θ) y conversión (r, θ) ↔ (x, y)',
        ariaLabel: 'Malla polar con rosa de cuatro pétalos r igual coseno de 2 theta y caja de fórmulas de conversión polar a cartesiana',
        svg: svgConicDiagram({
          w: 560, h: 285,
          polar: true,
          cx: 185, cy: 152, maxR: 100,
          header: 'Coordenadas Polares: posición por radio r y ángulo θ',
          polarCurves: [
            { fn: (t) => Math.cos(2 * t), scale: 96, color: PAL.primary, fill: PAL.primary, fillOpacity: 0.16 }
          ],
          extra: ({ cx, cy }) => {
            const ang = Math.PI / 6;
            const px = cx + 72 * Math.cos(ang);
            const py = cy - 72 * Math.sin(ang);
            return [
              `<line x1="${cx}" y1="${cy}" x2="${fmt(px)}" y2="${fmt(py)}" stroke="${PAL.danger}" stroke-width="2.2"/>`,
              `<circle cx="${fmt(px)}" cy="${fmt(py)}" r="4.5" fill="${PAL.danger}"/>`,
              txt(px + 22, py - 8, 'P(r, θ)', { size: 10.5, bold: true, color: PAL.danger, math: true }),
              `<rect x="330" y="48" width="208" height="202" rx="10" fill="${PAL.surface}" stroke="${PAL.grid}"/>`,
              txt(434, 74, 'Conversión Polar ↔ Cartesiana', { size: 11.2, bold: true, color: PAL.primaryDeep }),
              labelPill(434, 108, 'x = r·cos θ   |   y = r·sen θ', { size: 10.5, color: PAL.primary, bold: true, math: true }),
              labelPill(434, 142, 'r² = x² + y²   |   tan θ = y/x', { size: 10.5, color: PAL.cyan, bold: true, math: true }),
              txt(434, 178, 'Rosa r = a·cos(nθ):', { size: 10.5, bold: true, color: PAL.text }),
              txt(434, 198, 'n par → 2n pétalos (aquí 4)', { size: 10, color: PAL.muted }),
              txt(434, 216, 'n impar → n pétalos', { size: 10, color: PAL.muted }),
              txt(434, 236, 'Cardioide: r = a(1 + cos θ)', { size: 10, color: PAL.teal, bold: true })
            ].join('');
          },
          ariaLabel: 'Rosa polar de cuatro pétalos y fórmulas de conversión a cartesianas'
        }),
        caption: 'Las ecuaciones polares describen con enorme sencillez curvas con simetría radial (rosas, cardioides, espirales y cónicas con foco en el polo).'
      },
      deep: [
        {
          id: 'ga-7-deep-1',
          kind: 'cartesian',
          badge: 'Curvas Paramétricas',
          title: 'Trayectoria orientada (x(t), y(t)) = (2 cos t, sen 2t) al crecer t',
          ariaLabel: 'Curva paramétrica en forma de ocho con flechas indicando la orientación al aumentar el parámetro t',
          svg: svgCartesianPlot({
            w: 560, h: 245,
            xRange: [-2.8, 2.8], yRange: [-1.6, 1.6],
            xStep: 1, yStep: 0.5,
            parametric: [
              {
                fx: (t) => 2 * Math.cos(t),
                fy: (t) => Math.sin(2 * t),
                tMin: 0, tMax: Math.PI * 2,
                color: PAL.teal, width: 2.6,
                arrowTs: [0.45, 2.1, 3.6, 5.2]
              }
            ],
            points: [
              { x: 2, y: 0, color: PAL.danger, label: 't = 0', dx: 22, dy: -12 },
              { x: 0, y: 0, color: PAL.warning, label: 't = π/2, 3π/2', dx: 0, dy: -20 }
            ],
            annotations: [
              { x: -1.8, y: 1.25, text: 'Dirección según crece t', color: PAL.teal }
            ]
          }),
          caption: 'A diferencia de una gráfica y = f(x), una curva paramétrica puede cruzarse a sí misma e incorpora información de orientación y velocidad en cada instante t.'
        }
      ]
    }),

    /* ----------------------------------------------------------------------
       6. TRIGONOMETRÍA (3 temas)
       ---------------------------------------------------------------------- */
    'trig-1': () => ({
      hero: {
        id: 'trig-1-hero',
        kind: 'unitcircle',
        badge: 'Círculo Unitario',
        title: 'Coordenadas P(cos θ, sen θ), radianes y signos por cuadrante',
        ariaLabel: 'Círculo unitario con triángulo rectángulo proyectando coseno en x y seno en y, más tabla de ángulos notables',
        svg: svgUnitCircle({
          w: 560, h: 285,
          cx: 175, cy: 152, r: 94, theta: Math.PI / 3,
          header: 'En el círculo de radio 1:  x = cos θ,  y = sen θ,  tan θ = y/x',
          extra: () => [
            `<rect x="328" y="46" width="210" height="206" rx="10" fill="${PAL.surface}" stroke="${PAL.grid}"/>`,
            txt(433, 70, 'Ángulos Notables (Radianes)', { size: 11.2, bold: true, color: PAL.primaryDeep }),
            txt(360, 96, 'θ', { size: 10.5, bold: true, color: PAL.muted }),
            txt(412, 96, 'sen θ', { size: 10.5, bold: true, color: PAL.success }),
            txt(464, 96, 'cos θ', { size: 10.5, bold: true, color: PAL.cyan }),
            txt(512, 96, 'tan θ', { size: 10.5, bold: true, color: PAL.warning }),
            `<line x1="340" y1="104" x2="526" y2="104" stroke="${PAL.grid}"/>`,
            ...[
              ['0 (0°)', '0', '1', '0'],
              ['π/6 (30°)', '1/2', '√3/2', '√3/3'],
              ['π/4 (45°)', '√2/2', '√2/2', '1'],
              ['π/3 (60°)', '√3/2', '1/2', '√3'],
              ['π/2 (90°)', '1', '0', 'indef.']
            ].map((row, idx) => {
              const ry = 126 + idx * 26;
              return [
                txt(360, ry, row[0], { size: 9.8, bold: true, color: PAL.text }),
                txt(412, ry, row[1], { size: 10, color: PAL.success, math: true }),
                txt(464, ry, row[2], { size: 10, color: PAL.cyan, math: true }),
                txt(512, ry, row[3], { size: 10, color: PAL.warning, math: true })
              ].join('');
            })
          ].join('')
        }),
        legend: [
          { color: PAL.cyan, label: 'cos θ = cateto adyacente / 1 (eje x)' },
          { color: PAL.success, label: 'sen θ = cateto opuesto / 1 (eje y)' }
        ],
        caption: 'El círculo unitario extiende SOH-CAH-TOA a cualquier ángulo real (en radianes: π rad = 180°): el coseno es la abscisa y el seno es la ordenada.'
      },
      deep: [
        {
          id: 'trig-1-deep-1',
          kind: 'cartesian',
          badge: 'Desenrollado de Onda',
          title: 'De rotación en el círculo a las ondas periódicas sen(x) y cos(x)',
          ariaLabel: 'Gráfica de seno y coseno de x desde 0 hasta 2 pi mostrando desfase de pi medios',
          svg: svgCartesianPlot({
            w: 560, h: 245,
            xRange: [0, Math.PI * 2 + 0.2], yRange: [-1.45, 1.45],
            xTicks: [[0, '0'], [Math.PI / 2, 'π/2'], [Math.PI, 'π'], [1.5 * Math.PI, '3π/2'], [2 * Math.PI, '2π']],
            yTicks: [[-1, '-1'], [1, '1']],
            curves: [
              { fn: (x) => Math.sin(x), color: PAL.success, width: 2.6 },
              { fn: (x) => Math.cos(x), color: PAL.cyan, width: 2.3, dashed: true }
            ],
            annotations: [
              { x: 1.57, y: 1.24, text: 'y = sen(x)', color: PAL.success },
              { x: 5.5, y: 1.24, text: 'y = cos(x) = sen(x + π/2)', color: PAL.cyan }
            ]
          }),
          caption: 'Ambas funciones oscilan entre −1 y 1 con periodo 2π; cos(x) es la misma onda que sen(x) adelantada π/2 radianes.'
        }
      ]
    }),

    'trig-2': () => ({
      hero: {
        id: 'trig-2-hero',
        kind: 'geometry',
        badge: 'Leyes en Triángulos',
        title: 'Triángulo oblicuángulo: Ley de Senos y Ley de Cosenos',
        ariaLabel: 'Triángulo no rectángulo ABC con lados opuestos a, b y c mostrando fórmulas de Ley de Cosenos y Ley de Senos',
        svg: svgGeometryDiagram({
          w: 560, h: 270,
          header: 'Resolución de cualquier triángulo (sin necesidad de ángulo recto)',
          render: () => [
            `<polygon points="54,218 282,218 196,68" fill="${PAL.tealSoft}" stroke="${PAL.teal}" stroke-width="2.3"/>`,
            // Angle arcs
            `<path d="M 86 218 A 32 32 0 0 0 74 192" fill="none" stroke="${PAL.primary}" stroke-width="1.8"/>`,
            `<path d="M 254 218 A 28 28 0 0 1 268 194" fill="none" stroke="${PAL.cyan}" stroke-width="1.8"/>`,
            `<path d="M 181 94 A 28 28 0 0 0 212 94" fill="none" stroke="${PAL.warning}" stroke-width="1.8"/>`,
            txt(42, 224, 'A', { size: 13, bold: true, color: PAL.primary }),
            txt(294, 224, 'B', { size: 13, bold: true, color: PAL.cyan }),
            txt(196, 56, 'C', { size: 13, bold: true, color: PAL.warning }),
            txt(116, 136, 'b', { size: 13, bold: true, color: PAL.text, math: true }),
            txt(250, 136, 'a', { size: 13, bold: true, color: PAL.text, math: true }),
            txt(168, 236, 'c', { size: 13, bold: true, color: PAL.text, math: true }),
            // Right formulas card
            `<rect x="322" y="48" width="218" height="196" rx="10" fill="${PAL.surface}" stroke="${PAL.grid}"/>`,
            txt(431, 74, 'Ley de los Cosenos (LAL / LLL)', { size: 10.8, bold: true, color: PAL.warning }),
            labelPill(431, 106, 'c² = a² + b² − 2ab·cos C', { size: 11, color: PAL.primaryDeep, bold: true, math: true }),
            txt(431, 132, 'Si C = 90° ⇒ cos C = 0 ⇒ Pitágoras', { size: 9.6, color: PAL.muted }),
            `<line x1="340" y1="148" x2="522" y2="148" stroke="${PAL.grid}"/>`,
            txt(431, 170, 'Ley de los Senos (ALA / LLA)', { size: 10.8, bold: true, color: PAL.teal }),
            labelPill(431, 202, 'a / sen A = b / sen B = c / sen C', { size: 10.8, color: PAL.teal, bold: true, math: true })
          ].join('')
        }),
        caption: 'La Ley de Cosenos generaliza a Pitágoras añadiendo el término de corrección −2ab·cos C; la Ley de Senos relaciona cada lado con el seno de su ángulo opuesto.'
      },
      deep: [
        {
          id: 'trig-2-deep-1',
          kind: 'schema',
          badge: 'Identidades para Cálculo',
          title: 'Tríada pitagórica y fórmulas de ángulo doble / reducción de potencia',
          ariaLabel: 'Esquema de identidades pitagóricas y reducción de potencias usadas al derivar e integrar',
          svg: svgFlowSchema({
            w: 560, h: 240,
            header: 'Identidades que simplifican derivadas e integrales trigonométricas',
            nodes: [
              { id: 'pit', x: 160, y: 38, w: 240, h: 52, tone: 'primary', badge: 'IDENTIDAD MADRE', title: 'sen²θ + cos²θ = 1', sub: 'Pitágoras en el círculo unitario', math: true },
              { id: 'sec', x: 24, y: 122, w: 240, h: 52, tone: 'cyan', badge: 'DIVIDIENDO ENTRE cos²θ', title: 'tan²θ + 1 = sec²θ', sub: 'Clave para sustitución trigonométrica', math: true },
              { id: 'red', x: 296, y: 122, w: 240, h: 52, tone: 'success', badge: 'REDUCCIÓN DE POTENCIA', title: 'sen²θ = (1 − cos 2θ) / 2', sub: 'cos²θ = (1 + cos 2θ) / 2', math: true },
              { id: 'dob', x: 130, y: 186, w: 300, h: 44, tone: 'warning', title: 'sen(2θ) = 2 sen θ cos θ  |  cos(2θ) = cos²θ − sen²θ', math: true, titleSize: 10.5 }
            ],
            edges: [
              { from: 'pit', to: 'sec' },
              { from: 'pit', to: 'red' }
            ]
          }),
          caption: 'Las fórmulas de reducción de potencia convierten cuadrados (sen²x, cos²x) en expresiones lineales con cos(2x), haciéndolas integrables de forma inmediata.'
        }
      ]
    }),

    'trig-3': () => ({
      hero: {
        id: 'trig-3-hero',
        kind: 'cartesian',
        badge: 'Onda Periódica',
        title: 'Anatomía de y = A·sen(B(x − φ)) + D: amplitud, periodo y eje medio',
        ariaLabel: 'Onda senoidal con amplitud A, periodo T igual 2 pi entre B y línea media D etiquetadas',
        svg: svgCartesianPlot({
          w: 560, h: 285,
          xRange: [-0.4, 7], yRange: [-1.5, 4.8],
          xStep: 1, yStep: 1,
          curves: [
            { fn: (x) => 1.8 * Math.sin(1.5 * (x - 0.5)) + 1.5, color: PAL.primary, width: 2.7 }
          ],
          asymptotes: [
            { type: 'h', y: 1.5, color: PAL.muted }
          ],
          segments: [
            // Amplitude arrow at peak x = 0.5 + pi/3 = 1.547
            { x1: 1.55, y1: 1.5, x2: 1.55, y2: 3.3, color: PAL.danger, width: 2.2, arrow: true },
            // Period bar between two peaks: 1.55 to 1.55 + 2pi/1.5 = 5.74
            { x1: 1.55, y1: 3.75, x2: 5.74, y2: 3.75, color: PAL.success, width: 2.2, arrow: true }
          ],
          points: [
            { x: 1.55, y: 3.3, color: PAL.danger },
            { x: 5.74, y: 3.3, color: PAL.danger }
          ],
          annotations: [
            { x: 3.65, y: 4.25, text: 'Periodo T = 2π / |B|', color: PAL.success },
            { x: 2.35, y: 2.45, text: 'Amplitud |A|', color: PAL.danger },
            { x: 5.9, y: 1.1, text: 'Eje medio y = D', color: PAL.muted }
          ]
        }),
        caption: 'El parámetro |A| estira verticalmente la onda respecto a su línea media y = D, mientras que B comprime o alarga el periodo según T = 2π/|B|.'
      },
      deep: [
        {
          id: 'trig-3-deep-1',
          kind: 'geometry',
          badge: 'Inversas Trigonométricas',
          title: 'Rangos principales de arcsen, arccos y arctan en el círculo unitario',
          ariaLabel: 'Dos semicírculos mostrando los cuadrantes de rango principal de arcsen, arctan y arccos',
          svg: svgGeometryDiagram({
            w: 560, h: 230,
            header: 'Para que exista inversa (inyectiva) se restringe el ángulo a un semicírculo',
            render: () => [
              // Left: arcsin & arctan [-pi/2, pi/2]
              `<rect x="24" y="42" width="246" height="170" rx="10" fill="${PAL.surface}" stroke="${PAL.primary}" stroke-width="1.5"/>`,
              txt(147, 64, 'arcsen(x) y arctan(x)', { size: 11.5, bold: true, color: PAL.primaryDeep }),
              `<circle cx="147" cy="132" r="46" fill="none" stroke="${PAL.grid}" stroke-width="1.3"/>`,
              `<path d="M 147 86 A 46 46 0 0 1 147 178" fill="${PAL.primarySoft}" fill-opacity="0.55" stroke="${PAL.primary}" stroke-width="3.5"/>`,
              txt(147, 80, '+π/2', { size: 10, bold: true, color: PAL.primary }),
              txt(147, 192, '−π/2', { size: 10, bold: true, color: PAL.primary }),
              txt(214, 136, 'Q I y Q IV', { size: 10, bold: true, color: PAL.primary }),
              txt(147, 206, '[-π/2, π/2]  (abierto en arctan)', { size: 9.8, color: PAL.muted }),
              // Right: arccos [0, pi]
              `<rect x="290" y="42" width="246" height="170" rx="10" fill="${PAL.surface}" stroke="${PAL.teal}" stroke-width="1.5"/>`,
              txt(413, 64, 'arccos(x)', { size: 11.5, bold: true, color: PAL.teal }),
              `<circle cx="413" cy="132" r="46" fill="none" stroke="${PAL.grid}" stroke-width="1.3"/>`,
              `<path d="M 459 132 A 46 46 0 0 0 367 132" fill="${PAL.tealSoft}" stroke="${PAL.teal}" stroke-width="3.5"/>`,
              txt(474, 136, '0', { size: 10.5, bold: true, color: PAL.teal }),
              txt(354, 136, 'π', { size: 10.5, bold: true, color: PAL.teal }),
              txt(413, 114, 'Q I y Q II', { size: 10, bold: true, color: PAL.teal }),
              txt(413, 206, 'Rango principal: [0, π]', { size: 9.8, color: PAL.muted })
            ].join('')
          }),
          caption: 'Una calculadora solo devuelve el ángulo principal: en Q I/IV para arcsen y arctan, y en Q I/II para arccos. Las demás soluciones en [0, 2π) se obtienen por simetría.'
        }
      ]
    }),

    /* ----------------------------------------------------------------------
       7. FUNCIONES (3 temas)
       ---------------------------------------------------------------------- */
    'func-1': () => ({
      hero: {
        id: 'func-1-hero',
        kind: 'cartesian',
        badge: 'Simetría Inversa',
        title: 'Función f(x) y su inversa f⁻¹(x): reflexión exacta sobre y = x',
        ariaLabel: 'Gráfica de f de x igual x cuadrada para x mayor o igual a 0 y su inversa raíz de x simétricas respecto a la diagonal y igual x',
        svg: svgCartesianPlot({
          w: 560, h: 285,
          xRange: [-0.5, 5.5], yRange: [-0.5, 5.5],
          xStep: 1, yStep: 1,
          curves: [
            { fn: (x) => (x >= 0 ? x * x * 0.45 : NaN), xMin: 0, xMax: 3.5, color: PAL.primary, width: 2.7 },
            { fn: (x) => (x >= 0 ? Math.sqrt(x / 0.45) : NaN), xMin: 0, xMax: 5.3, color: PAL.teal, width: 2.7 },
            { fn: (x) => x, color: PAL.muted, width: 1.5, dashed: true }
          ],
          segments: [
            { x1: 2, y1: 1.8, x2: 1.8, y2: 2, color: PAL.warning, dashed: true, width: 1.4 },
            { x1: 3, y1: 4.05, x2: 4.05, y2: 3, color: PAL.warning, dashed: true, width: 1.6 }
          ],
          points: [
            { x: 3, y: 4.05, color: PAL.primary, label: '(a, b)', dx: -26, dy: -6 },
            { x: 4.05, y: 3, color: PAL.teal, label: '(b, a)', dx: 28, dy: 6 }
          ],
          annotations: [
            { x: 1.6, y: 4.6, text: 'y = f(x)', color: PAL.primary },
            { x: 4.7, y: 2.0, text: 'y = f⁻¹(x)', color: PAL.teal },
            { x: 4.8, y: 4.9, text: 'y = x', color: PAL.muted }
          ]
        }),
        legend: [
          { color: PAL.primary, label: 'f(x): lleva a → b' },
          { color: PAL.teal, label: 'f⁻¹(x): devuelve b → a (intercambia Dom y Rango)' }
        ],
        caption: 'Intercambiar las variables x ↔ y refleja geométricamente la gráfica respecto a la recta y = x; el dominio de f se convierte en el rango de f⁻¹.'
      },
      deep: [
        {
          id: 'func-1-deep-1',
          kind: 'schema',
          badge: 'Composición de Funciones',
          title: 'Cadena de máquinas (f ∘ g)(x) = f(g(x)) y restricciones de dominio',
          ariaLabel: 'Flujo de composición de funciones de x a g de x y luego a f de g de x',
          svg: svgFlowSchema({
            w: 560, h: 215,
            header: 'Evaluación de adentro hacia afuera: primero actúa g, luego f',
            nodes: [
              { id: 'x', x: 24, y: 66, w: 94, h: 66, tone: 'neutral', badge: 'ENTRADA', title: 'x', sub: '∈ Dom(g)', math: true },
              { id: 'g', x: 150, y: 58, w: 136, h: 82, tone: 'cyan', badge: '1. INTERNA', title: 'u = g(x)', sub: 'Salida u ∈ Dom(f)', math: true },
              { id: 'f', x: 318, y: 58, w: 136, h: 82, tone: 'primary', badge: '2. EXTERNA', title: 'y = f(u)', sub: '= f(g(x))', math: true },
              { id: 'out', x: 482, y: 66, w: 58, h: 66, tone: 'success', title: 'y', math: true }
            ],
            edges: [
              { from: 'x', to: 'g', primary: true },
              { from: 'g', to: 'f', primary: true },
              { from: 'f', to: 'out', primary: true }
            ],
            extra: () => labelPill(280, 178, 'En general (f ∘ g)(x) ≠ (g ∘ f)(x) · Recta horizontal verifica inyectividad', { size: 10, color: PAL.warning })
          }),
          caption: 'Para que x pertenezca al dominio de f ∘ g debe cumplir dos filtros simultáneos: existir en Dom(g) y que el resultado g(x) pertenezca a Dom(f).'
        }
      ]
    }),

    'func-2': () => ({
      hero: {
        id: 'func-2-hero',
        kind: 'cartesian',
        badge: 'Exponencial y Logaritmo',
        title: 'Dualidad inversa entre y = eˣ y y = ln(x) con sus asíntotas',
        ariaLabel: 'Gráfica conjunta de e a la x y logaritmo natural de x simétricas respecto a y igual x',
        svg: svgCartesianPlot({
          w: 560, h: 285,
          xRange: [-3, 5.5], yRange: [-3, 5.5],
          xStep: 1, yStep: 1,
          curves: [
            { fn: (x) => Math.exp(x), xMin: -3, xMax: 1.8, color: PAL.primary, width: 2.7 },
            { fn: (x) => (x > 0.02 ? Math.log(x) : NaN), xMin: 0.03, xMax: 5.5, color: PAL.success, width: 2.7 },
            { fn: (x) => x, color: PAL.muted, width: 1.4, dashed: true }
          ],
          asymptotes: [
            { type: 'h', y: 0, color: PAL.primary },
            { type: 'v', x: 0, color: PAL.success }
          ],
          points: [
            { x: 0, y: 1, color: PAL.primary, label: '(0, 1)', dx: -26, dy: -8 },
            { x: 1, y: 0, color: PAL.success, label: '(1, 0)', dx: 24, dy: 14 },
            { x: 1, y: Math.E, color: PAL.primary },
            { x: Math.E, y: 1, color: PAL.success }
          ],
          annotations: [
            { x: 0.7, y: 4.5, text: 'y = eˣ (A.H. y=0)', color: PAL.primary },
            { x: 3.9, y: 2.2, text: 'y = ln(x) (A.V. x=0)', color: PAL.success },
            { x: 4.6, y: 4.7, text: 'y = x', color: PAL.muted }
          ]
        }),
        legend: [
          { color: PAL.primary, label: 'eˣ > 0 para todo x ∈ ℝ (crecimiento explosivo)' },
          { color: PAL.success, label: 'ln(x) solo existe para x > 0 (crecimiento lento)' }
        ],
        caption: 'Como e^(ln x) = x y ln(eˣ) = x, sus características se invierten: la asíntota horizontal y = 0 de eˣ se transforma en la asíntota vertical x = 0 de ln(x).'
      },
      deep: [
        {
          id: 'func-2-deep-1',
          kind: 'cartesian',
          badge: 'Crecimiento vs. Decaimiento',
          title: 'Efecto de la base b en y = bˣ (b > 1 crecimiento vs. 0 < b < 1 decaimiento)',
          ariaLabel: 'Curvas exponenciales 2 a la x y un medio a la x cruzándose en (0, 1)',
          svg: svgCartesianPlot({
            w: 560, h: 240,
            xRange: [-3.5, 3.5], yRange: [-0.5, 6.5],
            xStep: 1, yStep: 1,
            curves: [
              { fn: (x) => Math.pow(2, x), color: PAL.primary, width: 2.6 },
              { fn: (x) => Math.pow(0.5, x), color: PAL.warning, width: 2.6 }
            ],
            points: [
              { x: 0, y: 1, color: PAL.danger, label: 'Pivote (0, 1)', dy: -16 }
            ],
            annotations: [
              { x: 2.1, y: 5.3, text: 'b > 1 (crece)', color: PAL.primary },
              { x: -2.1, y: 5.3, text: '0 < b < 1 (decae)', color: PAL.warning }
            ]
          }),
          caption: 'Todas las exponenciales puras bˣ pasan por (0, 1). Las propiedades logarítmicas convierten productos en sumas y potencias en coeficientes multiplicativos.'
        }
      ]
    }),

    'func-3': () => ({
      hero: {
        id: 'func-3-hero',
        kind: 'cartesian',
        badge: 'Racionales: Hueco vs. Asíntota',
        title: 'Factor cancelado (hueco ○) vs. factor persistente (asíntota vertical)',
        ariaLabel: 'Función racional con un hueco removible en x igual -1 y una asíntota vertical en x igual 2',
        svg: svgCartesianPlot({
          w: 560, h: 285,
          xRange: [-4, 6], yRange: [-5, 6],
          xStep: 1, yStep: 2,
          asymptotes: [
            { type: 'v', x: 2, color: PAL.danger },
            { type: 'h', y: 1, color: PAL.teal }
          ],
          curves: [
            { fn: (x) => (Math.abs(x - 2) > 0.08 ? (x + 2) / (x - 2) : NaN), color: PAL.primary, width: 2.6 }
          ],
          points: [
            { x: -1, y: -1 / 3, color: PAL.warning, hole: true, r: 5.5, label: 'Hueco (-1, -1/3)', dx: -24, dy: 20 }
          ],
          annotations: [
            { x: 2.9, y: 4.8, text: 'A.V. x = 2', color: PAL.danger },
            { x: -2.6, y: 2.1, text: 'A.H. y = 1', color: PAL.teal }
          ]
        }),
        legend: [
          { color: PAL.warning, label: 'Hueco ○: factor (x+1) presente arriba y abajo' },
          { color: PAL.danger, label: 'Asíntota vertical: cero exclusivo del denominador' }
        ],
        caption: 'No todo cero del denominador es una asíntota: si el factor (x − a) se cancela con el numerador, produce un hueco puntual; si sobrevive en el denominador, dispara la curva a ±∞.'
      },
      deep: [
        {
          id: 'func-3-deep-1',
          kind: 'cartesian',
          badge: 'Multiplicidad de Ceros',
          title: 'Multiplicidad impar (cruza el eje) vs. multiplicidad par (rebota)',
          ariaLabel: 'Polinomio f de x igual (x+2)(x-1) al cuadrado cruzando en -2 y rebotando tangente en 1',
          svg: svgCartesianPlot({
            w: 560, h: 245,
            xRange: [-3.5, 3.5], yRange: [-3, 5],
            xStep: 1, yStep: 1,
            curves: [
              { fn: (x) => 0.45 * (x + 2) * (x - 1) * (x - 1), color: PAL.primary, width: 2.6 }
            ],
            points: [
              { x: -2, y: 0, color: PAL.cyan, label: 'm=1 (cruza)', dx: -10, dy: -18 },
              { x: 1, y: 0, color: PAL.success, label: 'm=2 (rebota)', dx: 12, dy: -18 }
            ],
            annotations: [
              { x: 1.8, y: 3.6, text: 'f(x) = c(x+2)¹(x−1)²', color: PAL.primary }
            ]
          }),
          caption: 'En una raíz de multiplicidad impar la gráfica atraviesa el eje x cambiando de signo; en una de multiplicidad par toca el eje y rebota manteniendo el mismo signo.'
        }
      ]
    }),

    /* ----------------------------------------------------------------------
       8. LÍMITES (5 temas)
       ---------------------------------------------------------------------- */
    'lim-1': () => ({
      hero: {
        id: 'lim-1-hero',
        kind: 'cartesian',
        badge: 'Concepto ε-δ y Laterales',
        title: 'El límite depende de la vecindad (x → a⁻ y x → a⁺), NO de f(a)',
        ariaLabel: 'Función con hueco en (2, 2.5), punto desplazado f(2)=4, y bandas de tolerancia épsilon y delta',
        svg: svgCartesianPlot({
          w: 560, h: 290,
          xRange: [-0.5, 5], yRange: [-0.5, 5],
          xStep: 1, yStep: 1,
          bands: [
            { type: 'hband', y0: 2.5, eps: 0.65, color: PAL.warning, opacity: 0.16 },
            { type: 'vband', x0: 2, delta: 0.5, color: PAL.cyan, opacity: 0.14 }
          ],
          curves: [
            { fn: (x) => 0.45 * x * x + 0.7, xMin: 0, xMax: 4.5, color: PAL.primary, width: 2.7 }
          ],
          segments: [
            { x1: 1.15, y1: 0.25, x2: 1.82, y2: 0.25, color: PAL.teal, width: 2.2, arrow: true },
            { x1: 2.85, y1: 0.25, x2: 2.18, y2: 0.25, color: PAL.teal, width: 2.2, arrow: true }
          ],
          points: [
            { x: 2, y: 2.5, color: PAL.primary, hole: true, r: 5.8, label: 'Límite L = 2.5', dx: 56, dy: -4 },
            { x: 2, y: 4.1, color: PAL.danger, r: 5.2, label: 'f(a) = 4.1 (¡no afecta!)', dx: 68, dy: 0 }
          ],
          annotations: [
            { x: 0.45, y: 3.18, text: 'L + ε', color: PAL.warning, size: 10 },
            { x: 0.45, y: 1.82, text: 'L − ε', color: PAL.warning, size: 10 },
            { x: 2.0, y: 0.65, text: 'a − δ  |  a + δ', color: PAL.cyan, size: 10 }
          ]
        }),
        legend: [
          { color: PAL.warning, label: 'Banda horizontal (L − ε, L + ε)' },
          { color: PAL.cyan, label: 'Vecindad perforada 0 < |x − a| < δ' },
          { color: PAL.danger, label: 'El valor puntual f(a) puede diferir o no existir' }
        ],
        caption: 'Para cualquier tolerancia ε > 0 alrededor de L, existe δ > 0 tal que todo x cercano a a (con x ≠ a) cae dentro de la franja de L. El límite existe si L⁻ = L⁺.'
      },
      deep: [
        {
          id: 'lim-1-deep-1',
          kind: 'cartesian',
          badge: 'Unicidad Lateral',
          title: 'Cuándo NO existe el límite: salto finito con L⁻ ≠ L⁺',
          ariaLabel: 'Función a trozos con límite izquierdo 1.5 y límite derecho 3.5 mostrando que el límite global no existe',
          svg: svgCartesianPlot({
            w: 560, h: 245,
            xRange: [-1, 5], yRange: [0, 5],
            xStep: 1, yStep: 1,
            curves: [
              { fn: (x) => 0.4 * x + 0.7, xMin: -0.8, xMax: 1.98, color: PAL.cyan, width: 2.6 },
              { fn: (x) => 0.35 * (x - 2) + 3.4, xMin: 2.02, xMax: 4.8, color: PAL.primary, width: 2.6 }
            ],
            asymptotes: [
              { type: 'v', x: 2, color: PAL.muted }
            ],
            points: [
              { x: 2, y: 1.5, color: PAL.cyan, r: 5, label: 'L⁻ = 1.5', dx: -40, dy: -6 },
              { x: 2, y: 3.4, color: PAL.primary, hole: true, r: 5.5, label: 'L⁺ = 3.4', dx: 42, dy: -8 }
            ],
            annotations: [
              { x: 3.4, y: 1.1, text: 'Como L⁻ ≠ L⁺  ⇒  ∄ lim f(x)', color: PAL.danger }
            ]
          }),
          caption: 'Si al acercarte por la izquierda obtienes una altura (L⁻ = 1.5) distinta de la derecha (L⁺ = 3.4), los límites laterales existen pero el límite bilateral NO existe.'
        }
      ]
    }),

    'lim-2': () => ({
      hero: {
        id: 'lim-2-hero',
        kind: 'cartesian',
        badge: 'Indeterminación 0/0',
        title: 'Por qué cancelar (x − 2) en (x² − 4)/(x − 2) revela el límite exacto',
        ariaLabel: 'Recta y igual x más 2 con un hueco removible en (2, 4)',
        svg: svgCartesianPlot({
          w: 560, h: 280,
          xRange: [-1.5, 4.5], yRange: [-0.5, 6.2],
          xStep: 1, yStep: 1,
          curves: [
            { fn: (x) => x + 2, color: PAL.primary, width: 2.7 }
          ],
          segments: [
            { x1: 2, y1: 0, x2: 2, y2: 4, color: PAL.muted, dashed: true, width: 1.4 },
            { x1: 0, y1: 4, x2: 2, y2: 4, color: PAL.muted, dashed: true, width: 1.4 }
          ],
          points: [
            { x: 2, y: 4, color: PAL.danger, hole: true, r: 6, label: 'Hueco (2, 4) → L = 4', dx: 76, dy: -10 }
          ],
          annotations: [
            { x: 0.7, y: 5.1, text: '(x²−4)/(x−2) = x + 2  (si x ≠ 2)', color: PAL.primary }
          ]
        }),
        caption: 'En un límite x se aproxima a 2 pero NUNCA vale 2 (x − 2 ≠ 0). Por eso es 100 % válido factorizar y cancelar (x − 2) para leer la altura exacta del hueco.'
      },
      deep: [
        {
          id: 'lim-2-deep-1',
          kind: 'schema',
          badge: 'Caja de Herramientas 0/0',
          title: 'Qué técnica algebraica usar para desbloquear cada forma 0/0',
          ariaLabel: 'Diagrama de decisión para resolver límites 0 sobre 0 por factorización, conjugado o común denominador',
          svg: svgFlowSchema({
            w: 560, h: 235,
            header: 'Paso 1: sustituye x = a · Si sale 0/0, identifica la estructura',
            nodes: [
              { id: 'c0', x: 180, y: 38, w: 200, h: 40, tone: 'danger', title: 'Forma indeterminada 0 / 0', sub: 'Hay un factor (x − a) oculto' },
              { id: 'pol', x: 18, y: 112, w: 164, h: 102, tone: 'primary', badge: 'POLINOMIOS', title: 'Factorizar', sub: 'Diferencia / trinomio / Ruffini', subSize: 9.8 },
              { id: 'rad', x: 198, y: 112, w: 164, h: 102, tone: 'cyan', badge: 'RAÍCES √', title: 'Conjugado', sub: '× (√A + √B)/(√A + √B)', subSize: 9.8 },
              { id: 'fra', x: 378, y: 112, w: 164, h: 102, tone: 'teal', badge: 'FRACCIONES', title: 'Común denom.', sub: 'Combina y simplifica extremos', subSize: 9.8 }
            ],
            edges: [
              { from: 'c0', to: 'pol' },
              { from: 'c0', to: 'rad' },
              { from: 'c0', to: 'fra' }
            ]
          }),
          caption: 'Las tres técnicas persiguen el mismo objetivo: hacer visible el factor (x − a) en numerador y denominador para cancelarlo y reevaluar.'
        }
      ]
    }),

    'lim-3': () => ({
      hero: {
        id: 'lim-3-hero',
        kind: 'cartesian',
        badge: 'Asíntotas y Límites al ∞',
        title: 'Asíntota vertical x = 1 (f → ±∞) y asíntota horizontal y = 2 (x → ±∞)',
        ariaLabel: 'Gráfica de (2x+1)/(x-1) con asíntota vertical en x igual 1 y asíntota horizontal en y igual 2',
        svg: svgCartesianPlot({
          w: 560, h: 285,
          xRange: [-5, 7], yRange: [-5, 9],
          xStep: 2, yStep: 2,
          asymptotes: [
            { type: 'v', x: 1, color: PAL.danger },
            { type: 'h', y: 2, color: PAL.success }
          ],
          curves: [
            { fn: (x) => (Math.abs(x - 1) > 0.08 ? (2 * x + 1) / (x - 1) : NaN), color: PAL.primary, width: 2.7 }
          ],
          annotations: [
            { x: 2.5, y: 7.6, text: 'A.V. x = 1 (lim → ±∞)', color: PAL.danger },
            { x: -2.8, y: 3.6, text: 'A.H. y = 2 (x → ±∞)', color: PAL.success },
            { x: 4.9, y: 4.5, text: 'f(x) = (2x+1)/(x−1)', color: PAL.primary }
          ]
        }),
        legend: [
          { color: PAL.danger, label: 'Asíntota vertical: denominador → 0, numerador ≠ 0' },
          { color: PAL.success, label: 'Asíntota horizontal: comportamiento lejano x → ±∞' }
        ],
        caption: 'Dividiendo entre la mayor potencia de x vemos que (2 + 1/x)/(1 − 1/x) → 2/1 = 2 cuando x → ±∞, mientras cerca de x = 1 la curva se dispara verticalmente.'
      },
      deep: [
        {
          id: 'lim-3-deep-1',
          kind: 'schema',
          badge: 'Regla de los Grados',
          title: 'Atajo de grados para lim(x→∞) P(x)/Q(x) en funciones racionales',
          ariaLabel: 'Esquema comparando grado del numerador n frente a grado del denominador m en límites al infinito',
          svg: svgFlowSchema({
            w: 560, h: 230,
            header: 'Compara grado(P) = n  vs.  grado(Q) = m   cuando x → ±∞',
            nodes: [
              { id: 'c1', x: 18, y: 52, w: 164, h: 146, tone: 'cyan', badge: 'n < m (Domina abajo)', title: 'Límite = 0', sub: 'A.H. en y = 0 (eje x)', math: true },
              { id: 'c2', x: 198, y: 52, w: 164, h: 146, tone: 'success', badge: 'n = m (Empate)', title: 'Límite = aₙ / bₘ', sub: 'Cociente de coeficientes líderes', math: true },
              { id: 'c3', x: 378, y: 52, w: 164, h: 146, tone: 'warning', badge: 'n > m (Domina arriba)', title: 'Límite = ±∞', sub: 'Sin A.H. (oblicua si n = m+1)', math: true }
            ]
          }),
          caption: 'Cuando x crece sin límite, únicamente los términos de mayor potencia controlan el cociente porque todo término c/xᵏ tiende a cero.'
        }
      ]
    }),

    'lim-4': () => ({
      hero: {
        id: 'lim-4-hero',
        kind: 'cartesian',
        badge: 'Límite Trigonométrico Clave',
        title: 'La función sinc f(x) = sen(x)/x tiende a 1 cuando x → 0 (en radianes)',
        ariaLabel: 'Gráfica de seno de x sobre x oscilando amortiguada hacia el hueco removible en (0, 1)',
        svg: svgCartesianPlot({
          w: 560, h: 280,
          xRange: [-10, 10], yRange: [-0.4, 1.35],
          xTicks: [[-3 * Math.PI, '-3π'], [-2 * Math.PI, '-2π'], [-Math.PI, '-π'], [Math.PI, 'π'], [2 * Math.PI, '2π'], [3 * Math.PI, '3π']],
          yTicks: [[0.5, '0.5'], [1, '1']],
          curves: [
            { fn: (x) => (Math.abs(x) < 0.04 ? 1 : Math.sin(x) / x), color: PAL.primary, width: 2.7 },
            { fn: (x) => (Math.abs(x) > 0.8 ? 1 / Math.abs(x) : NaN), color: PAL.muted, width: 1.2, dashed: true },
            { fn: (x) => (Math.abs(x) > 0.8 ? -1 / Math.abs(x) : NaN), color: PAL.muted, width: 1.2, dashed: true }
          ],
          points: [
            { x: 0, y: 1, color: PAL.danger, hole: true, r: 5.5, label: 'Hueco (0, 1)', dx: 48, dy: 4 }
          ],
          annotations: [
            { x: -5.4, y: 1.05, text: 'lim(x→0) sen(x)/x = 1', color: PAL.primary }
          ]
        }),
        caption: 'Por el Teorema del Sándwich (cos x ≤ sen(x)/x ≤ 1 en radianes), la curva queda atrapada y converge exactamente a 1 al acercarse a x = 0.'
      },
      deep: [
        {
          id: 'lim-4-deep-1',
          kind: 'geometry',
          badge: 'Clasificación de Discontinuidades',
          title: 'Los 3 tipos de discontinuidad: Evitable, de Salto Finito y Esencial',
          ariaLabel: 'Tres minigráficas comparando discontinuidad removible de hueco, de salto finito y esencial con asíntota vertical',
          svg: svgGeometryDiagram({
            w: 560, h: 225,
            header: 'Continuidad en x = a exige: (1) ∃ f(a), (2) ∃ lim f(x), y (3) lim f(x) = f(a)',
            render: () => {
              const card = (x0, title, sub, col, body) => [
                `<rect x="${x0}" y="40" width="164" height="168" rx="10" fill="${PAL.surface}" stroke="${col}" stroke-width="1.5"/>`,
                txt(x0 + 82, 60, title, { size: 11.2, bold: true, color: col }),
                `<line x1="${x0 + 18}" y1="154" x2="${x0 + 146}" y2="154" stroke="${PAL.grid}"/>`,
                `<line x1="${x0 + 82}" y1="72" x2="${x0 + 82}" y2="162" stroke="${PAL.grid}" stroke-dasharray="3 3"/>`,
                body,
                txt(x0 + 82, 192, sub, { size: 9.8, color: PAL.muted })
              ].join('');
              return [
                card(18, '1. Evitable (Hueco)', 'L⁻ = L⁺, falla f(a)', PAL.warning,
                  `<path d="M 32 142 Q 100 84 166 106" fill="none" stroke="${PAL.primary}" stroke-width="2.4"/>` +
                  `<circle cx="100" cy="105" r="5" fill="${PAL.surface}" stroke="${PAL.warning}" stroke-width="2.2"/>` +
                  `<circle cx="100" cy="136" r="4" fill="${PAL.warning}"/>`
                ),
                card(198, '2. Salto Finito', 'L⁻ ≠ L⁺ (finitos)', PAL.cyan,
                  `<line x1="214" y1="136" x2="280" y2="124" stroke="${PAL.cyan}" stroke-width="2.5"/>` +
                  `<circle cx="280" cy="124" r="4.5" fill="${PAL.cyan}"/>` +
                  `<line x1="280" y1="88" x2="346" y2="78" stroke="${PAL.cyan}" stroke-width="2.5"/>` +
                  `<circle cx="280" cy="88" r="4.8" fill="${PAL.surface}" stroke="${PAL.cyan}" stroke-width="2.2"/>`
                ),
                card(378, '3. Esencial (Infinita)', 'Al menos un lateral → ±∞', PAL.danger,
                  `<path d="M 392 126 Q 448 124 456 164" fill="none" stroke="${PAL.danger}" stroke-width="2.4"/>` +
                  `<path d="M 464 74 Q 472 114 528 116" fill="none" stroke="${PAL.danger}" stroke-width="2.4"/>`
                )
              ].join('');
            }
          }),
          caption: 'Solo la discontinuidad evitable puede “repararse” redefiniendo f(a) = L; las de salto y las infinitas representan rupturas estructurales de la curva.'
        }
      ]
    }),

    'lim-5': () => ({
      hero: {
        id: 'lim-5-hero',
        kind: 'cartesian',
        badge: "Geometría de L'Hôpital",
        title: 'Por qué f(x)/g(x) → f′(a)/g′(a) en 0/0: aproximación por tangentes',
        ariaLabel: 'Dos curvas f y g cruzando el mismo cero (2, 0) junto con sus rectas tangentes cuyas pendientes determinan el cociente límite',
        svg: svgCartesianPlot({
          w: 560, h: 285,
          xRange: [0, 4.2], yRange: [-2.2, 3.8],
          xStep: 1, yStep: 1,
          curves: [
            { fn: (x) => 0.45 * (x * x - 4), color: PAL.primary, width: 2.7 },
            { fn: (x) => Math.log(x / 2) * 1.3, xMin: 0.35, xMax: 4.2, color: PAL.teal, width: 2.7 },
            { fn: (x) => 1.8 * (x - 2), xMin: 1.0, xMax: 3.4, color: PAL.primary, width: 1.5, dashed: true },
            { fn: (x) => 0.65 * (x - 2), xMin: 0.7, xMax: 3.8, color: PAL.teal, width: 1.5, dashed: true }
          ],
          points: [
            { x: 2, y: 0, color: PAL.danger, r: 5.5, label: '(a, 0): ambos = 0', dx: 48, dy: 18 }
          ],
          annotations: [
            { x: 3.3, y: 3.1, text: "f(x) ≈ f'(a)(x−a)", color: PAL.primary },
            { x: 3.4, y: 1.25, text: "g(x) ≈ g'(a)(x−a)", color: PAL.teal },
            { x: 1.25, y: 2.6, text: "lim f/g = f'(a)/g'(a)", color: PAL.warning }
          ]
        }),
        caption: 'Muy cerca de a, dos curvas suaves que valen 0 se comportan como sus rectas tangentes; al dividirlas, el factor (x − a) se cancela y queda exactamente el cociente de pendientes f′(a)/g′(a).'
      },
      deep: [
        {
          id: 'lim-5-deep-1',
          kind: 'cartesian',
          badge: 'Órdenes de Infinito',
          title: 'Jerarquía de crecimiento al infinito: ln(x) ≪ x² ≪ eˣ',
          ariaLabel: 'Comparación de tasas de crecimiento de logaritmo natural, potencia cuadrática y exponencial e a la x',
          svg: svgCartesianPlot({
            w: 560, h: 250,
            xRange: [0.1, 5.2], yRange: [-0.5, 22],
            xStep: 1, yStep: 5,
            curves: [
              { fn: (x) => Math.exp(x), xMin: 0.1, xMax: 3.2, color: PAL.danger, width: 2.6 },
              { fn: (x) => x * x, xMin: 0.1, xMax: 4.8, color: PAL.primary, width: 2.6 },
              { fn: (x) => Math.log(x), xMin: 0.2, xMax: 5.2, color: PAL.success, width: 2.6 }
            ],
            annotations: [
              { x: 2.4, y: 18.5, text: 'eˣ (exponencial domina)', color: PAL.danger },
              { x: 4.2, y: 14.5, text: 'x² (polinomio)', color: PAL.primary },
              { x: 4.1, y: 3.5, text: 'ln(x) (crece muy lento)', color: PAL.success }
            ]
          }),
          caption: 'Cuando x → ∞, cualquier exponencial aˣ (a > 1) aplasta a cualquier polinomio xᵖ, y este a su vez aplasta a cualquier logaritmo ln(x). Para 0·∞, ∞−∞ o 1^∞, reescribe primero a 0/0 o ∞/∞.'
        }
      ]
    }),

    /* ----------------------------------------------------------------------
       9. DERIVADAS (6 temas)
       ---------------------------------------------------------------------- */
    'der-1': () => ({
      hero: {
        id: 'der-1-hero',
        kind: 'cartesian',
        badge: 'Secante → Tangente',
        title: 'Definición geométrica de f′(a): la secante gira hacia la tangente al hacer h → 0',
        ariaLabel: 'Curva con recta secante entre a y a+h rotando hacia la recta tangente en a',
        svg: svgCartesianPlot({
          w: 560, h: 290,
          xRange: [-0.4, 4.6], yRange: [-0.4, 5.2],
          xStep: 1, yStep: 1,
          curves: [
            { fn: (x) => 0.35 * x * x + 0.5, xMin: 0, xMax: 4.1, color: PAL.primary, width: 2.8 },
            // Tangent at x=1.5: y(1.5)=1.2875, m=1.05
            { fn: (x) => 1.05 * (x - 1.5) + 1.2875, xMin: 0.2, xMax: 4.2, color: PAL.success, width: 2.3 },
            // Secant between 1.5 and 3.3: y(3.3)=4.3115, m=1.68
            { fn: (x) => 1.68 * (x - 1.5) + 1.2875, xMin: 0.7, xMax: 3.9, color: PAL.warning, width: 2.1, dashed: true }
          ],
          segments: [
            { x1: 1.5, y1: 1.2875, x2: 3.3, y2: 1.2875, color: PAL.cyan, dashed: true, width: 1.6 },
            { x1: 3.3, y1: 1.2875, x2: 3.3, y2: 4.3115, color: PAL.cyan, dashed: true, width: 1.6 }
          ],
          points: [
            { x: 1.5, y: 1.2875, color: PAL.success, r: 5.3, label: 'P(a, f(a))', dx: -44, dy: -8 },
            { x: 3.3, y: 4.3115, color: PAL.warning, r: 5, label: 'Q(a+h, f(a+h))', dx: -52, dy: -12 }
          ],
          annotations: [
            { x: 2.4, y: 0.85, text: 'Δx = h → 0', color: PAL.cyan },
            { x: 3.85, y: 2.8, text: 'Δy', color: PAL.cyan },
            { x: 3.65, y: 3.9, text: 'Tangente m = f′(a)', color: PAL.success, dy: 20 }
          ]
        }),
        legend: [
          { color: PAL.warning, label: 'Secante: tasa promedio [f(a+h) − f(a)] / h' },
          { color: PAL.success, label: 'Tangente: tasa instantánea f′(a) cuando h → 0' }
        ],
        caption: 'Al deslizar Q hacia P (h → 0), la pendiente promedio de la secante converge al número f′(a): la pendiente exacta de la recta tangente.'
      },
      deep: [
        {
          id: 'der-1-deep-1',
          kind: 'cartesian',
          badge: 'Cuándo NO es Derivable',
          title: 'Continua pero NO derivable: el pico en esquina de f(x) = |x|',
          ariaLabel: 'Gráfica en V de valor absoluto de x con pendiente -1 a la izquierda y +1 a la derecha en el vértice (0,0)',
          svg: svgCartesianPlot({
            w: 560, h: 245,
            xRange: [-3.5, 3.5], yRange: [-0.5, 3.8],
            xStep: 1, yStep: 1,
            curves: [
              { fn: (x) => Math.abs(x), color: PAL.primary, width: 2.7 }
            ],
            points: [
              { x: 0, y: 0, color: PAL.danger, r: 5.5, label: 'Pico en x=0: ∄ f′(0)', dx: 0, dy: -22 }
            ],
            annotations: [
              { x: -1.9, y: 2.4, text: "f′(0⁻) = −1", color: PAL.cyan },
              { x: 1.9, y: 2.4, text: "f′(0⁺) = +1", color: PAL.success }
            ]
          }),
          caption: 'Derivable siempre implica continua, pero continua NO garantiza derivabilidad: una esquina aguda como |x| tiene pendientes laterales distintas (−1 ≠ +1), así que no admite tangente única.'
        }
      ]
    }),

    'der-2': () => ({
      hero: {
        id: 'der-2-hero',
        kind: 'schema',
        badge: 'Regla de la Cadena',
        title: 'Multiplicación de razones de cambio: dy/dx = (dy/du) · (du/dx)',
        ariaLabel: 'Esquema de regla de la cadena mostrando el flujo de derivadas desde x hacia u y luego hacia y',
        svg: svgFlowSchema({
          w: 560, h: 245,
          header: 'Derivada de la capa externa (evaluada en u) × derivada de la capa interna',
          nodes: [
            { id: 'x', x: 24, y: 66, w: 98, h: 86, tone: 'neutral', badge: 'VARIABLE', title: 'x', sub: 'cambio dx', math: true },
            { id: 'u', x: 186, y: 60, w: 156, h: 98, tone: 'cyan', badge: 'INTERNA u = g(x)', title: 'u = 3x² + 1', sub: 'du/dx = 6x', math: true },
            { id: 'y', x: 404, y: 60, w: 136, h: 98, tone: 'primary', badge: 'EXTERNA y = f(u)', title: 'y = u⁵', sub: 'dy/du = 5u⁴', math: true }
          ],
          edges: [
            { from: 'x', to: 'u', label: '× du/dx', color: PAL.cyan, primary: false },
            { from: 'u', to: 'y', label: '× dy/du', color: PAL.primary, primary: true }
          ],
          extra: () => labelPill(280, 198, 'dy/dx = 5(3x² + 1)⁴ · (6x) = 30x(3x² + 1)⁴', { size: 11.5, color: PAL.success, bold: true, math: true })
        }),
        caption: 'Si u cambia 6x veces más rápido que x, e y cambia 5u⁴ veces más rápido que u, el efecto compuesto sobre x es exactamente el producto de ambas razones.'
      },
      deep: [
        {
          id: 'der-2-deep-1',
          kind: 'geometry',
          badge: 'Regla del Producto',
          title: 'Interpretación geométrica de (u·v)′ = u·v′ + v·u′ como área creciente',
          ariaLabel: 'Rectángulo de lados u y v con franjas incrementales u delta v y v delta u demostrando la regla del producto',
          svg: svgGeometryDiagram({
            w: 560, h: 250,
            header: 'Al crecer u → u + du y v → v + dv, el área gana DOS franjas (no solo du·dv)',
            render: () => [
              `<rect x="64" y="88" width="210" height="122" fill="${PAL.primarySoft}" stroke="${PAL.primary}" stroke-width="2"/>`,
              `<rect x="274" y="88" width="44" height="122" fill="${PAL.cyanSoft}" stroke="${PAL.cyan}" stroke-width="1.8"/>`,
              `<rect x="64" y="50" width="210" height="38" fill="${PAL.tealSoft}" stroke="${PAL.teal}" stroke-width="1.8"/>`,
              `<rect x="274" y="50" width="44" height="38" fill="${PAL.warningSoft}" stroke="${PAL.warning}" stroke-width="1.4" stroke-dasharray="3 3"/>`,
              txt(169, 154, 'Área = u · v', { size: 13, bold: true, color: PAL.primaryDeep, math: true }),
              txt(169, 73, '+ u · dv', { size: 11.5, bold: true, color: PAL.teal, math: true }),
              txt(296, 152, 'v·du', { size: 10.5, bold: true, color: PAL.cyan, math: true }),
              txt(296, 73, 'du·dv', { size: 9.5, color: PAL.warning, math: true }),
              txt(169, 228, 'u', { size: 12, bold: true, math: true }),
              txt(48, 152, 'v', { size: 12, bold: true, math: true }),
              `<rect x="348" y="54" width="190" height="158" rx="10" fill="${PAL.surface}" stroke="${PAL.grid}"/>`,
              txt(443, 82, 'd(u·v) = u·dv + v·du', { size: 12, bold: true, color: PAL.primaryDeep, math: true }),
              txt(443, 114, 'La esquina du·dv es de', { size: 10.5, color: PAL.muted }),
              txt(443, 132, 'orden infinitesimal O(dx²)', { size: 10.5, color: PAL.muted }),
              txt(443, 150, 'y desaparece al dividir por dx.', { size: 10.5, color: PAL.muted }),
              labelPill(443, 184, '¡NUNCA es u′ · v′!', { size: 10.8, color: PAL.danger, bold: true })
            ].join('')
          }),
          caption: 'El incremento de área del rectángulo u·v se compone de dos bandas de primer orden (u·dv + v·du); la esquinita du·dv se anula en el límite.'
        }
      ]
    }),

    'der-3': () => ({
      hero: {
        id: 'der-3-hero',
        kind: 'cartesian',
        badge: 'Derivación Implícita',
        title: 'Pendiente dy/dx = −x/y en la curva implícita x² + y² = 9',
        ariaLabel: 'Circunferencia de radio 3 con tangente y normal en un punto mostrando la pendiente implícita -x/y',
        svg: svgCartesianPlot({
          w: 560, h: 285,
          xRange: [-4.2, 5.2], yRange: [-3.8, 4.2],
          xStep: 1, yStep: 1,
          parametric: [
            { fx: (t) => 3 * Math.cos(t), fy: (t) => 3 * Math.sin(t), tMin: 0, tMax: Math.PI * 2, color: PAL.primary, width: 2.7, fill: PAL.primary, fillOpacity: 0.06 }
          ],
          curves: [
            // Point P(1.8, 2.4): dy/dx = -1.8/2.4 = -0.75
            { fn: (x) => 2.4 - 0.75 * (x - 1.8), xMin: -0.6, xMax: 4.8, color: PAL.success, width: 2.3 }
          ],
          segments: [
            { x1: 0, y1: 0, x2: 1.8, y2: 2.4, color: PAL.danger, width: 2, dashed: true }
          ],
          points: [
            { x: 1.8, y: 2.4, color: PAL.warning, r: 5.5, label: 'P(1.8, 2.4)', dx: 48, dy: -6 }
          ],
          annotations: [
            { x: 3.4, y: 3.4, text: 'dy/dx = −x / y = −3/4', color: PAL.success },
            { x: -2.4, y: 3.3, text: '2x + 2y·(dy/dx) = 0', color: PAL.primary }
          ]
        }),
        caption: 'En una ecuación implícita F(x, y) = 0 no hace falta despejar y: deriva ambos lados recordando multiplicar por dy/dx (Regla de la Cadena) cada vez que derives una y.'
      },
      deep: [
        {
          id: 'der-3-deep-1',
          kind: 'geometry',
          badge: 'Ciclo Trigonométrico y eˣ',
          title: 'Rueda cíclica de derivadas (sen → cos → −sen → −cos) y exponencial eˣ',
          ariaLabel: 'Ciclo circular de cuatro pasos de las derivadas de seno y coseno junto con la invarianza de e a la x',
          svg: svgGeometryDiagram({
            w: 560, h: 240,
            header: 'Regla mnemotécnica infalible para derivadas trigonométricas y logarítmicas',
            render: ({ arrId }) => [
              // Cycle on left
              `<circle cx="155" cy="134" r="62" fill="none" stroke="${PAL.grid}" stroke-width="1.6" stroke-dasharray="4 3"/>`,
              labelPill(155, 68, 'sen(x)', { size: 12, color: PAL.primary, bold: true, math: true }),
              labelPill(232, 134, 'cos(x)', { size: 12, color: PAL.cyan, bold: true, math: true }),
              labelPill(155, 200, '−sen(x)', { size: 12, color: PAL.warning, bold: true, math: true }),
              labelPill(76, 134, '−cos(x)', { size: 12, color: PAL.danger, bold: true, math: true }),
              txt(155, 138, 'd/dx ↻', { size: 11.5, bold: true, color: PAL.muted }),
              `<path d="M 192 78 A 60 60 0 0 1 218 108" fill="none" stroke="${PAL.primary}" stroke-width="2" marker-end="url(#${arrId})"/>`,
              `<path d="M 218 160 A 60 60 0 0 1 192 190" fill="none" stroke="${PAL.primary}" stroke-width="2" marker-end="url(#${arrId})"/>`,
              // Exponentials & logs card on right
              `<rect x="306" y="46" width="232" height="172" rx="10" fill="${PAL.surface}" stroke="${PAL.grid}"/>`,
              txt(422, 72, 'Exponenciales y Logaritmos', { size: 11.5, bold: true, color: PAL.primaryDeep }),
              labelPill(422, 106, 'd/dx (eᵘ) = eᵘ · u′', { size: 11.5, color: PAL.success, bold: true, math: true }),
              labelPill(422, 142, 'd/dx (ln u) = u′ / u', { size: 11.5, color: PAL.cyan, bold: true, math: true }),
              labelPill(422, 178, 'd/dx (aᵘ) = aᵘ · ln(a) · u′', { size: 10.8, color: PAL.warning, bold: true, math: true }),
              txt(422, 204, 'Co-funciones (cos, cot, csc) llevan signo −', { size: 9.6, color: PAL.danger })
            ].join('')
          }),
          caption: 'Seguir el reloj deriva (sen → cos → −sen → −cos → sen); recorrerlo en sentido contrario integra. Además, toda co-función (cos, cot, csc) produce signo negativo al derivar.'
        }
      ]
    }),

    'der-4': () => ({
      hero: {
        id: 'der-4-hero',
        kind: 'cartesian',
        badge: 'Extremos y Concavidad',
        title: 'Anatomía de f(x) = x³ − 3x: Máximo, Mínimo y Punto de Inflexión',
        ariaLabel: 'Curva cúbica x cúbica menos 3x marcando máximo local en (-1, 2), punto de inflexión en (0, 0) y mínimo local en (1, -2)',
        svg: svgCartesianPlot({
          w: 560, h: 290,
          xRange: [-2.6, 2.6], yRange: [-3.2, 3.2],
          xStep: 1, yStep: 1,
          curves: [
            { fn: (x) => x * x * x - 3 * x, color: PAL.primary, width: 2.8 }
          ],
          segments: [
            // Horizontal tangents at local max and min
            { x1: -1.65, y1: 2, x2: -0.35, y2: 2, color: PAL.success, width: 2, dashed: true },
            { x1: 0.35, y1: -2, x2: 1.65, y2: -2, color: PAL.cyan, width: 2, dashed: true }
          ],
          points: [
            { x: -1, y: 2, color: PAL.success, r: 5.5, label: 'Máx (-1, 2) f′=0, f″<0', dx: 18, dy: -16 },
            { x: 0, y: 0, color: PAL.warning, r: 5.5, label: 'Inflexión (0,0) f″=0', dx: 64, dy: -4 },
            { x: 1, y: -2, color: PAL.cyan, r: 5.5, label: 'Mín (1,-2) f′=0, f″>0', dx: -14, dy: 18 }
          ],
          annotations: [
            { x: -1.85, y: -0.8, text: 'f′>0 (crece)', color: PAL.success, size: 10 },
            { x: -1.1, y: 0.7, text: 'Cóncava ∩', color: PAL.danger, size: 10 },
            { x: 1.2, y: -0.7, text: 'Cóncava ∪', color: PAL.teal, size: 10 }
          ]
        }),
        legend: [
          { color: PAL.success, label: 'Máximo local: tangente horizontal (f′=0) y cóncava abajo (f″<0)' },
          { color: PAL.warning, label: 'Inflexión: cambia la concavidad (f″ cambia de signo)' },
          { color: PAL.cyan, label: 'Mínimo local: f′=0 y cóncava arriba (f″>0)' }
        ],
        caption: 'La primera derivada f′ controla si la curva sube (+) o baja (−); la segunda derivada f″ controla cómo se dobla: cóncava hacia arriba (∪, f″ > 0) o hacia abajo (∩, f″ < 0).'
      },
      deep: [
        {
          id: 'der-4-deep-1',
          kind: 'cartesian',
          badge: 'Alineación f, f′ y f″',
          title: 'Correspondencia vertical entre f(x), f′(x) = 3x² − 3 y f″(x) = 6x',
          ariaLabel: 'Gráfica conjunta de f, su primera derivada cuadrática y su segunda derivada lineal mostrando sus ceros alineados',
          svg: svgCartesianPlot({
            w: 560, h: 250,
            xRange: [-2.4, 2.4], yRange: [-4.5, 5.5],
            xStep: 1, yStep: 2,
            curves: [
              { fn: (x) => x * x * x - 3 * x, color: PAL.primary, width: 2.6 },
              { fn: (x) => 3 * x * x - 3, color: PAL.success, width: 2.1, dashed: true },
              { fn: (x) => 2 * x, color: PAL.warning, width: 1.8 }
            ],
            asymptotes: [
              { type: 'v', x: -1, color: PAL.muted },
              { type: 'v', x: 1, color: PAL.muted }
            ],
            points: [
              { x: -1, y: 0, color: PAL.success, label: 'f′(-1)=0', dx: -32, dy: 14 },
              { x: 1, y: 0, color: PAL.success, label: 'f′(1)=0', dx: 32, dy: 14 },
              { x: 0, y: 0, color: PAL.warning }
            ],
            annotations: [
              { x: 1.8, y: 4.5, text: 'f′(x) = 3x²−3', color: PAL.success },
              { x: -1.7, y: -3.2, text: 'f″(x) ∝ x', color: PAL.warning }
            ]
          }),
          caption: 'Exactamente en las abscisas x = ±1 donde f alcanza sus extremos locales, f′ cruza por cero; y donde f tiene inflexión (x = 0), f″ cruza por cero.'
        }
      ]
    }),

    'der-5': () => ({
      hero: {
        id: 'der-5-hero',
        kind: 'cartesian',
        badge: 'Polinomios de Taylor',
        title: 'Aproximaciones de Maclaurin P₁, P₃ y P₅ abrazando a y = sen(x)',
        ariaLabel: 'Seno de x junto con sus polinomios de Taylor de grados 1, 3 y 5 ajustándose progresivamente mejor alrededor de cero',
        svg: svgCartesianPlot({
          w: 560, h: 285,
          xRange: [-4.2, 4.2], yRange: [-2.2, 2.2],
          xTicks: [[-Math.PI, '-π'], [-Math.PI / 2, '-π/2'], [Math.PI / 2, 'π/2'], [Math.PI, 'π']],
          yTicks: [[-1, '-1'], [1, '1']],
          curves: [
            { fn: (x) => Math.sin(x), color: PAL.primary, width: 3 },
            { fn: (x) => x, xMin: -2.2, xMax: 2.2, color: PAL.muted, width: 1.6, dashed: true },
            { fn: (x) => x - (x * x * x) / 6, xMin: -3.2, xMax: 3.2, color: PAL.warning, width: 2 },
            { fn: (x) => x - (x * x * x) / 6 + Math.pow(x, 5) / 120, xMin: -4.0, xMax: 4.0, color: PAL.success, width: 2.1 }
          ],
          points: [
            { x: 0, y: 0, color: PAL.danger, label: 'Centro a = 0', dx: 46, dy: 16 }
          ],
          annotations: [
            { x: 1.6, y: 1.85, text: 'P₁ = x', color: PAL.muted },
            { x: 3.0, y: -1.45, text: 'P₃ = x − x³/6', color: PAL.warning },
            { x: -2.9, y: -1.55, text: 'P₅ ≈ sen(x)', color: PAL.success }
          ]
        }),
        legend: [
          { color: PAL.primary, label: 'Curva exacta y = sen(x)' },
          { color: PAL.warning, label: 'P₃(x): ajusta valor, pendiente y curvatura' },
          { color: PAL.success, label: 'P₅(x): alta precisión en todo [-π, π]' }
        ],
        caption: 'Cada término adicional f⁽ⁿ⁾(a)(x−a)ⁿ/n! iguala una derivada más en el centro a, extendiendo el intervalo donde el polinomio imita a la función real.'
      },
      deep: [
        {
          id: 'der-5-deep-1',
          kind: 'cartesian',
          badge: 'Diferencial dy vs. Δy',
          title: 'Comparación entre incremento real Δy y aproximación lineal dy = f′(x)dx',
          ariaLabel: 'Curva creciente con recta tangente mostrando la diferencia entre la altura sobre la tangente dy y el incremento real delta y',
          svg: svgCartesianPlot({
            w: 560, h: 245,
            xRange: [0.5, 4.5], yRange: [0.2, 5.2],
            xStep: 1, yStep: 1,
            curves: [
              { fn: (x) => 0.35 * x * x + 0.6, color: PAL.primary, width: 2.7 },
              { fn: (x) => 1.05 * (x - 1.5) + 1.3875, xMin: 0.7, xMax: 4.3, color: PAL.success, width: 2.2 }
            ],
            segments: [
              { x1: 1.5, y1: 1.3875, x2: 3.3, y2: 1.3875, color: PAL.muted, dashed: true, width: 1.5 },
              { x1: 3.3, y1: 1.3875, x2: 3.3, y2: 3.2775, color: PAL.success, width: 3 },
              { x1: 3.3, y1: 3.2775, x2: 3.3, y2: 4.4115, color: PAL.danger, width: 3 }
            ],
            points: [
              { x: 1.5, y: 1.3875, color: PAL.primary, label: '(x, f(x))', dx: -32, dy: -12 },
              { x: 3.3, y: 4.4115, color: PAL.primary },
              { x: 3.3, y: 3.2775, color: PAL.success }
            ],
            annotations: [
              { x: 2.4, y: 1.0, text: 'dx = Δx', color: PAL.muted },
              { x: 3.9, y: 2.35, text: 'dy = f′(x)dx', color: PAL.success },
              { x: 3.9, y: 3.9, text: 'Error |Δy−dy|', color: PAL.danger, size: 10 }
            ]
          }),
          caption: 'dy mide cuánto sube la recta tangente y Δy cuánto sube realmente la curva. Cuando dx es pequeño, dy ≈ Δy permite estimar cambios y errores de medición.'
        }
      ]
    }),

    'der-6': () => ({
      hero: {
        id: 'der-6-hero',
        kind: 'cartesian',
        badge: 'Curvatura y Círculo Osculador',
        title: 'Radio de curvatura R = 1/κ: círculo osculador tangente en un vértice',
        ariaLabel: 'Parábola con su círculo osculador interno en el vértice mostrando radio de curvatura R igual 1 sobre kappa',
        svg: svgCartesianPlot({
          w: 560, h: 285,
          xRange: [-3.5, 3.5], yRange: [-0.5, 4.2],
          xStep: 1, yStep: 1,
          curves: [
            { fn: (x) => 0.5 * x * x, color: PAL.primary, width: 2.8 }
          ],
          parametric: [
            // Osculating circle at (0,0) for y = 0.5 x^2: y''(0)=1, R = 1/1 = 1, center (0, 1)
            { fx: (t) => Math.cos(t), fy: (t) => 1 + Math.sin(t), tMin: 0, tMax: Math.PI * 2, color: PAL.warning, width: 2.2, dashed: true, fill: PAL.warning, fillOpacity: 0.1 }
          ],
          segments: [
            { x1: 0, y1: 1, x2: 0.85, y2: 1.52, color: PAL.danger, width: 2, arrow: true }
          ],
          points: [
            { x: 0, y: 0, color: PAL.success, r: 5.3, label: 'Contacto P', dx: 48, dy: 12 },
            { x: 0, y: 1, color: PAL.danger, r: 4.5, label: 'Centro C', dx: -40, dy: 0 }
          ],
          annotations: [
            { x: 0.65, y: 1.9, text: 'R = 1 / κ', color: PAL.danger },
            { x: 2.15, y: 3.4, text: 'κ = |y″| / (1 + y′²)^(3/2)', color: PAL.primary }
          ]
        }),
        caption: 'El círculo osculador es la circunferencia que mejor “besa” a la curva en P (mismo punto, tangente y concavidad). A mayor curvatura κ, menor radio R.'
      },
      deep: [
        {
          id: 'der-6-deep-1',
          kind: 'schema',
          badge: 'Fórmulas Paramétricas y Polares',
          title: 'Derivadas de 1.º y 2.º orden paramétricas y ángulo polar ψ',
          ariaLabel: 'Esquema con derivadas paramétricas primera y segunda y la fórmula del ángulo psi entre radio vector y tangente polar',
          svg: svgFlowSchema({
            w: 560, h: 235,
            header: 'Cálculo diferencial sobre curvas cónicas, paramétricas y polares',
            nodes: [
              { id: 'p1', x: 18, y: 48, w: 168, h: 152, tone: 'primary', badge: 'PARAMÉTRICAS', title: 'dy/dx = y′(t) / x′(t)', sub: 'd²y/dx² = [d(dy/dx)/dt] / x′(t)', subSize: 9.5, math: true },
              { id: 'p2', x: 196, y: 48, w: 168, h: 152, tone: 'teal', badge: 'POLARES r(θ)', title: 'tan ψ = r / (dr/dθ)', sub: 'Ángulo entre radio vector y tangente', subSize: 9.6, math: true },
              { id: 'p3', x: 374, y: 48, w: 168, h: 152, tone: 'warning', badge: 'DESDOBLAMIENTO', title: 'x² → x₁x · y² → y₁y', sub: 'Tangente instantánea a cónicas', subSize: 9.6, math: true }
            ]
          }),
          caption: 'En la segunda derivada paramétrica nunca olvides dividir nuevamente entre x′(t). Para tangentes a cónicas en (x₁, y₁), la regla de desdoblamiento coincide con la derivación implícita.'
        }
      ]
    }),

    /* ----------------------------------------------------------------------
       10. INTEGRALES (6 temas)
       ---------------------------------------------------------------------- */
    'int-1': () => ({
      hero: {
        id: 'int-1-hero',
        kind: 'cartesian',
        badge: 'Familia de Antiderivadas',
        title: '¿Por qué aparece + C? Familia vertical F(x) = x² + C con idéntica pendiente',
        ariaLabel: 'Tres parábolas desplazadas verticalmente x cuadrada más C con tangentes paralelas en la misma abscisa x igual 1',
        svg: svgCartesianPlot({
          w: 560, h: 285,
          xRange: [-2.8, 3.2], yRange: [-2.6, 5.5],
          xStep: 1, yStep: 1,
          curves: [
            { fn: (x) => x * x + 2, color: PAL.cyan, width: 2.3 },
            { fn: (x) => x * x, color: PAL.primary, width: 2.7 },
            { fn: (x) => x * x - 2, color: PAL.teal, width: 2.3 }
          ],
          segments: [
            // Parallel tangents at x=1 (slope m=2)
            { x1: 0.4, y1: 1.8, x2: 1.6, y2: 4.2, color: PAL.warning, width: 2 },
            { x1: 0.4, y1: -0.2, x2: 1.6, y2: 2.2, color: PAL.warning, width: 2 },
            { x1: 0.4, y1: -2.2, x2: 1.6, y2: 0.2, color: PAL.warning, width: 2 },
            { x1: 1, y1: -2.5, x2: 1, y2: 5.2, color: PAL.muted, dashed: true, width: 1.2 }
          ],
          points: [
            { x: 1, y: 3, color: PAL.cyan },
            { x: 1, y: 1, color: PAL.primary },
            { x: 1, y: -1, color: PAL.teal }
          ],
          annotations: [
            { x: -1.6, y: 4.6, text: 'C = +2', color: PAL.cyan },
            { x: -1.8, y: 2.6, text: 'C = 0', color: PAL.primary },
            { x: -1.6, y: 0.3, text: 'C = −2', color: PAL.teal },
            { x: 2.2, y: 2.5, text: 'Misma m = 2x en x=1', color: PAL.warning }
          ]
        }),
        caption: 'Trasladar una gráfica verticalmente (+C) no altera sus pendientes en ningún x. Por eso ∫ 2x dx representa toda una familia infinita de curvas paralelas F(x) = x² + C.'
      },
      deep: [
        {
          id: 'int-1-deep-1',
          kind: 'schema',
          badge: 'Operación Inversa',
          title: 'Puente inverso Derivación ↔ Integración indefinida',
          ariaLabel: 'Ciclo bidireccional entre derivar F de x más C y antiderivar f de x',
          svg: svgFlowSchema({
            w: 560, h: 205,
            header: 'Integrar revierte la derivación (siempre puedes comprobar derivando tu resultado)',
            nodes: [
              { id: 'F', x: 36, y: 60, w: 200, h: 92, tone: 'primary', badge: 'ANTIDERIVADA', title: 'F(x) + C', sub: 'Ej.: (1/3)x³ + C', math: true },
              { id: 'f', x: 324, y: 60, w: 200, h: 92, tone: 'success', badge: 'FUNCIÓN INTEGRANDO', title: 'f(x)', sub: 'Ej.: x²', math: true }
            ],
            edges: [
              { from: 'F', to: 'f', label: 'd/dx  (derivar)', color: PAL.primary, dy: -18, primary: true },
              { from: 'f', to: 'F', label: '∫ · dx  (integrar)', color: PAL.success, dy: 20 }
            ]
          }),
          caption: 'Una condición inicial F(x₀) = y₀ selecciona una única curva de la familia y fija el valor exacto de la constante C.'
        }
      ]
    }),

    'int-2': () => ({
      hero: {
        id: 'int-2-hero',
        kind: 'schema',
        badge: 'Estrategia de Integración',
        title: 'Cómo elegir entre Sustitución (u) e Integración por Partes (LIATE)',
        ariaLabel: 'Árbol de decisión entre cambio de variable por cadena y regla LIATE para integración por partes',
        svg: svgFlowSchema({
          w: 560, h: 255,
          header: 'Sustitución revierte la Regla de la Cadena · Partes revierte la Regla del Producto',
          nodes: [
            { id: 'q', x: 145, y: 36, w: 270, h: 42, tone: 'primary', title: '¿Aparece g(x) junto a su derivada g′(x)?', sub: 'Salvo factor constante' },
            { id: 'sub', x: 20, y: 112, w: 246, h: 122, tone: 'cyan', badge: 'SÍ → SUSTITUCIÓN u', title: '∫ f(g(x))·g′(x) dx = ∫ f(u) du', sub: 'u = g(x)  ⇒  du = g′(x) dx', math: true },
            { id: 'par', x: 294, y: 112, w: 246, h: 122, tone: 'warning', badge: 'NO (PRODUCTO MIXTO) → PARTES', title: '∫ u dv = u·v − ∫ v du', sub: 'Prioridad u (LIATE): Log · Inv · Alg · Trig · Exp', math: true, subSize: 9.4 }
          ],
          edges: [
            { from: 'q', to: 'sub', label: 'Sí' },
            { from: 'q', to: 'par', label: 'No' }
          ]
        }),
        caption: 'Antes de intentar integración por partes, busca siempre si la derivada del argumento interno ya está multiplicando (sustitución directa).'
      },
      deep: [
        {
          id: 'int-2-deep-1',
          kind: 'geometry',
          badge: 'Área de Partes',
          title: 'Demostración visual de ∫ u dv + ∫ v du = u·v en el plano (u, v)',
          ariaLabel: 'Rectángulo u por v dividido por una curva en dos áreas complementarias integral de u dv e integral de v du',
          svg: svgGeometryDiagram({
            w: 560, h: 240,
            header: 'El rectángulo completo de área u·v se divide en dos integrales complementarias',
            render: () => [
              `<rect x="115" y="54" width="210" height="142" fill="${PAL.surface}" stroke="${PAL.muted}" stroke-width="1.6"/>`,
              // Lower-right area: integral v du
              `<path d="M 115 196 Q 210 176 325 54 L 325 196 Z" fill="${PAL.cyanSoft}" stroke="${PAL.cyan}" stroke-width="1.5"/>`,
              // Upper-left area: integral u dv
              `<path d="M 115 54 L 325 54 Q 210 176 115 196 Z" fill="${PAL.primarySoft}" stroke="${PAL.primary}" stroke-width="1.5"/>`,
              `<path d="M 115 196 Q 210 176 325 54" fill="none" stroke="${PAL.primaryDeep}" stroke-width="2.6"/>`,
              txt(180, 106, '∫ u dv', { size: 13.5, bold: true, color: PAL.primaryDeep, math: true }),
              txt(264, 166, '∫ v du', { size: 13.5, bold: true, color: PAL.cyan, math: true }),
              txt(220, 214, 'u', { size: 12, bold: true, math: true }),
              txt(100, 128, 'v', { size: 12, bold: true, math: true }),
              `<rect x="355" y="64" width="180" height="122" rx="10" fill="${PAL.surface}" stroke="${PAL.grid}"/>`,
              txt(445, 96, 'Área total = u · v', { size: 12, bold: true, color: PAL.text, math: true }),
              labelPill(445, 134, '∫ u dv = u·v − ∫ v du', { size: 11.5, color: PAL.success, bold: true, math: true }),
              txt(445, 168, 'Intercambia una integral', { size: 10, color: PAL.muted }),
              txt(445, 181, 'difícil por otra más simple', { size: 10, color: PAL.muted })
            ].join('')
          }),
          caption: 'Visualizar la curva en el plano (u, v) explica al instante la fórmula de integración por partes: el área superior es el rectángulo u·v menos el área inferior.'
        }
      ]
    }),

    'int-3': () => ({
      hero: {
        id: 'int-3-hero',
        kind: 'cartesian',
        badge: 'Sumas de Riemann y TFC',
        title: 'Rectángulos de Riemann convergiendo al área exacta ∫ₐᵇ f(x) dx = F(b) − F(a)',
        ariaLabel: 'Curva con 8 rectángulos de Riemann y área sombreada bajo la curva entre a igual 0.5 y b igual 4.5',
        svg: svgCartesianPlot({
          w: 560, h: 285,
          xRange: [-0.2, 5.2], yRange: [-0.4, 4.6],
          xStep: 1, yStep: 1,
          areas: [
            { type: 'integral', fnTop: (x) => 0.18 * (x - 1) * (x - 1) + 1.2, a: 0.5, b: 4.5, color: PAL.primary, opacity: 0.16 },
            { type: 'riemann', fn: (x) => 0.18 * (x - 1) * (x - 1) + 1.2, a: 0.5, b: 4.5, n: 8, mode: 'mid', color: PAL.cyan, opacity: 0.25 }
          ],
          curves: [
            { fn: (x) => 0.18 * (x - 1) * (x - 1) + 1.2, xMin: 0, xMax: 5.0, color: PAL.primary, width: 2.8 }
          ],
          points: [
            { x: 0.5, y: 0, color: PAL.danger, label: 'a', dy: 16 },
            { x: 4.5, y: 0, color: PAL.danger, label: 'b', dy: 16 }
          ],
          annotations: [
            { x: 2.5, y: 3.9, text: 'lim(n→∞) ∑ f(xᵢ*)Δx = ∫ₐᵇ f(x) dx', color: PAL.primary },
            { x: 2.5, y: 0.6, text: 'Área neta = F(b) − F(a)', color: PAL.success }
          ]
        }),
        caption: 'Al multiplicar el número de rectángulos (n → ∞, Δx → 0), el error escalonado desaparece y el Teorema Fundamental del Cálculo evalúa el límite exacto mediante F(b) − F(a).'
      },
      deep: [
        {
          id: 'int-3-deep-1',
          kind: 'cartesian',
          badge: 'Área Neta vs. Área Total',
          title: 'Signo de la integral definida: regiones sobre (+) y bajo (−) el eje x',
          ariaLabel: 'Onda seno de x de 0 a 2 pi con lóbulo positivo sombreado verde y lóbulo negativo sombreado rojo',
          svg: svgCartesianPlot({
            w: 560, h: 245,
            xRange: [-0.2, 6.6], yRange: [-1.4, 1.4],
            xTicks: [[0, '0'], [Math.PI, 'π'], [2 * Math.PI, '2π']],
            yTicks: [[-1, '-1'], [1, '1']],
            areas: [
              { type: 'integral', fnTop: (x) => Math.sin(x), a: 0, b: Math.PI, color: PAL.success, opacity: 0.26 },
              { type: 'integral', fnTop: (x) => Math.sin(x), a: Math.PI, b: 2 * Math.PI, color: PAL.danger, opacity: 0.24 }
            ],
            curves: [
              { fn: (x) => Math.sin(x), xMin: 0, xMax: 2 * Math.PI, color: PAL.primary, width: 2.6 }
            ],
            annotations: [
              { x: 1.57, y: 0.5, text: 'A₁ = +2', color: PAL.success },
              { x: 4.71, y: -0.5, text: 'A₂ = −2', color: PAL.danger },
              { x: 4.6, y: 1.05, text: 'Integral neta = 0 | Área total = 4', color: PAL.primary }
            ]
          }),
          caption: 'La integral definida suma áreas con signo (aquí +2 − 2 = 0). Para hallar el área geométrica total, integra |f(x)| partiendo en los ceros de la función.'
        }
      ]
    }),

    'int-4': () => ({
      hero: {
        id: 'int-4-hero',
        kind: 'geometry',
        badge: 'Sustitución Trigonométrica',
        title: 'Los 3 triángulos rectángulos de referencia para eliminar raíces cuadradas',
        ariaLabel: 'Tres triángulos rectángulos correspondientes a las sustituciones x igual a seno, a tangente y a secante de theta',
        svg: svgGeometryDiagram({
          w: 560, h: 255,
          header: 'Construye el triángulo para regresar de θ a x sin memorizar tablas gigantes',
          render: () => {
            const triCard = (x0, title, sub, col, opp, adj, hyp) => [
              `<rect x="${x0}" y="42" width="166" height="196" rx="10" fill="${PAL.surface}" stroke="${col}" stroke-width="1.6"/>`,
              txt(x0 + 83, 64, title, { size: 11.2, bold: true, color: col, math: true }),
              `<polygon points="${x0 + 26},154 ${x0 + 136},154 ${x0 + 136},92" fill="${PAL.surfaceAlt}" stroke="${col}" stroke-width="2"/>`,
              `<path d="M ${x0 + 126} 154 L ${x0 + 126} 144 L ${x0 + 136} 144" fill="none" stroke="${col}" stroke-width="1.2"/>`,
              txt(x0 + 48, 148, 'θ', { size: 11, bold: true, color: col, math: true }),
              txt(x0 + 132, 126, opp, { size: 9.8, bold: true, color: PAL.text, anchor: 'end', math: true }),
              txt(x0 + 82, 169, adj, { size: 9.8, bold: true, color: PAL.text, math: true }),
              txt(x0 + 70, 114, hyp, { size: 9.8, bold: true, color: col, math: true }),
              labelPill(x0 + 83, 212, sub, { size: 10.5, color: col, bold: true, math: true })
            ].join('');
            return [
              triCard(16, '√(a² − x²)', 'x = a·sen θ', PAL.primary, 'x', '√(a²−x²)', 'a'),
              triCard(197, '√(a² + x²)', 'x = a·tan θ', PAL.teal, 'x', 'a', '√(a²+x²)'),
              triCard(378, '√(x² − a²)', 'x = a·sec θ', PAL.warning, '√(x²−a²)', 'a', 'x')
            ].join('');
          }
        }),
        caption: 'Cada radical pitagórico corresponde a uno de los lados del triángulo rectángulo; al terminar la integral en θ, lee sen θ, cos θ y tan θ directamente desde el triángulo.'
      },
      deep: [
        {
          id: 'int-4-deep-1',
          kind: 'schema',
          badge: 'Fracciones Parciales',
          title: 'Descomposición racional P(x)/Q(x) según factores del denominador',
          ariaLabel: 'Flujo de descomposición en fracciones parciales para factores lineales distintos, repetidos y cuadráticos irreducibles',
          svg: svgFlowSchema({
            w: 560, h: 235,
            header: 'Paso 0: si grado(P) ≥ grado(Q), divide primero los polinomios',
            nodes: [
              { id: 'f1', x: 18, y: 50, w: 164, h: 152, tone: 'primary', badge: 'LINEAL DISTINTO', title: 'A / (x − r)', sub: 'Usa cobertura de Heaviside', math: true },
              { id: 'f2', x: 198, y: 50, w: 164, h: 152, tone: 'cyan', badge: 'LINEAL REPETIDO (x−r)ᵏ', title: 'A₁/(x−r) + ... + Aₖ/(x−r)ᵏ', sub: 'Un término por cada potencia', math: true, titleSize: 10 },
              { id: 'f3', x: 378, y: 50, w: 164, h: 152, tone: 'warning', badge: 'CUADRÁTICO IRREDUC.', title: '(Ax + B) / (x² + px + q)', sub: 'Separa en ln(·) y arctan(·)', math: true, titleSize: 10.2 }
            ]
          }),
          caption: 'Factorizar Q(x) convierte una integral racional compleja en sumas de logaritmos naturales, potencias simples y arcotangentes.'
        }
      ]
    }),

    'int-5': () => ({
      hero: {
        id: 'int-5-hero',
        kind: 'advanced',
        badge: 'Discos y Arandelas',
        title: 'Rebanada perpendicular al eje de giro: V = π ∫ [R(x)² − r(x)²] dx',
        ariaLabel: 'Corte de sólido de revolución mostrando arandela con radio exterior R de x, radio interior r de x y espesor dx',
        svg: svgCalcAdvancedDiagram({
          w: 560, h: 280,
          header: 'Método de Arandelas (rebanada ⊥ al eje de rotación)',
          render: () => [
            // Axis of revolution
            `<line x1="36" y1="154" x2="340" y2="154" stroke="${PAL.muted}" stroke-width="1.6" stroke-dasharray="6 4"/>`,
            txt(348, 158, 'Eje x', { size: 10.5, bold: true, color: PAL.muted, anchor: 'start' }),
            // Upper & lower outer boundary curves
            `<path d="M 68 134 Q 170 54 298 78" fill="none" stroke="${PAL.primary}" stroke-width="2.5"/>`,
            `<path d="M 68 174 Q 170 254 298 230" fill="none" stroke="${PAL.primary}" stroke-width="1.7" stroke-dasharray="4 3"/>`,
            // Inner hole curve
            `<path d="M 68 142 Q 170 118 298 124" fill="none" stroke="${PAL.cyan}" stroke-width="2.2"/>`,
            `<path d="M 68 166 Q 170 190 298 184" fill="none" stroke="${PAL.cyan}" stroke-width="1.4" stroke-dasharray="4 3"/>`,
            // Washer slice at x=190
            `<ellipse cx="190" cy="154" rx="22" ry="74" fill="${PAL.primarySoft}" fill-opacity="0.72" stroke="${PAL.primary}" stroke-width="2.2"/>`,
            `<ellipse cx="190" cy="154" rx="10" ry="30" fill="${PAL.surface}" stroke="${PAL.cyan}" stroke-width="2"/>`,
            // Radius R and r arrows
            `<line x1="190" y1="154" x2="190" y2="80" stroke="${PAL.danger}" stroke-width="2"/>`,
            `<line x1="190" y1="154" x2="200" y2="128" stroke="${PAL.teal}" stroke-width="2"/>`,
            txt(174, 108, 'R(x)', { size: 11, bold: true, color: PAL.danger, math: true }),
            txt(214, 140, 'r(x)', { size: 10.5, bold: true, color: PAL.teal, math: true }),
            txt(190, 245, 'espesor dx', { size: 10.5, bold: true, color: PAL.primary }),
            // Formula panel right
            `<rect x="372" y="54" width="168" height="190" rx="10" fill="${PAL.surface}" stroke="${PAL.grid}"/>`,
            txt(456, 82, 'Área de la Arandela', { size: 11.2, bold: true, color: PAL.primaryDeep }),
            labelPill(456, 114, 'A(x) = π(R² − r²)', { size: 11.5, color: PAL.primary, bold: true, math: true }),
            txt(456, 148, 'Volumen total:', { size: 10.5, color: PAL.muted }),
            labelPill(456, 178, 'V = π ∫ₐᵇ (R² − r²) dx', { size: 10.8, color: PAL.success, bold: true, math: true }),
            txt(456, 218, 'Si r(x) = 0 ⇒ Disco sólido', { size: 9.8, color: PAL.muted })
          ].join('')
        }),
        caption: 'Cada arandela tiene área transversal π(R² − r²) y espesor diferencial dx; nunca confundas (R² − r²) con (R − r)².'
      },
      deep: [
        {
          id: 'int-5-deep-1',
          kind: 'advanced',
          badge: 'Cascarones Cilíndricos',
          title: 'Rebanada paralela al eje de giro: V = 2π ∫ x · h(x) dx (lámina desenrollada)',
          ariaLabel: 'Cilindro hueco de radio x y altura h de x desenrollado en una lámina rectangular de longitud 2 pi x',
          svg: svgCalcAdvancedDiagram({
            w: 560, h: 235,
            header: 'Método de Cascarones (rebanada ∥ al eje de giro)',
            render: ({ arrows }) => [
              // Hollow cylinder
              `<ellipse cx="135" cy="76" rx="46" ry="14" fill="${PAL.tealSoft}" stroke="${PAL.teal}" stroke-width="2"/>`,
              `<ellipse cx="135" cy="76" rx="36" ry="10" fill="${PAL.surface}" stroke="${PAL.teal}" stroke-width="1.3"/>`,
              `<line x1="89" y1="76" x2="89" y2="178" stroke="${PAL.teal}" stroke-width="2"/>`,
              `<line x1="181" y1="76" x2="181" y2="178" stroke="${PAL.teal}" stroke-width="2"/>`,
              `<path d="M 89 178 A 46 14 0 0 0 181 178" fill="none" stroke="${PAL.teal}" stroke-width="2"/>`,
              `<line x1="135" y1="48" x2="135" y2="200" stroke="${PAL.muted}" stroke-dasharray="4 3"/>`,
              `<line x1="135" y1="126" x2="181" y2="126" stroke="${PAL.danger}" stroke-width="2"/>`,
              txt(158, 118, 'r = x', { size: 10.5, bold: true, color: PAL.danger, math: true }),
              txt(68, 132, 'h(x)', { size: 11, bold: true, color: PAL.teal, math: true }),
              // Arrow
              `<line x1="204" y1="126" x2="262" y2="126" stroke="${PAL.primary}" stroke-width="2.2" marker-end="url(#${arrows.primary})"/>`,
              txt(233, 114, 'desenrolla', { size: 9.8, bold: true, color: PAL.primary }),
              // Unrolled slab
              `<rect x="282" y="84" width="242" height="86" fill="${PAL.tealSoft}" stroke="${PAL.teal}" stroke-width="2"/>`,
              txt(403, 128, 'dV = (2π · radio) · altura · dx', { size: 11.5, bold: true, color: PAL.teal, math: true }),
              txt(403, 74, 'circunferencia = 2πx', { size: 10.8, bold: true, color: PAL.danger, math: true }),
              txt(536, 130, 'h', { size: 11, bold: true, color: PAL.teal, math: true }),
              labelPill(403, 200, 'V = 2π ∫ₐᵇ x · h(x) dx', { size: 11.5, color: PAL.primary, bold: true, math: true })
            ].join('')
          }),
          caption: 'Cuando girar alrededor del eje y hace difícil despejar x(y), los cascarones cilíndricos permiten integrar directamente en x desenrollando cada capa en un rectángulo 2πx · h(x) · dx.'
        }
      ]
    }),

    'int-6': () => ({
      hero: {
        id: 'int-6-hero',
        kind: 'cartesian',
        badge: 'Longitud de Arco ds',
        title: 'Diferencial de arco ds = √(dx² + dy²) = √(1 + [f′(x)]²) dx',
        ariaLabel: 'Curva suave con triángulo diferencial ampliado de catetos dx y dy e hipotenusa ds',
        svg: svgCartesianPlot({
          w: 560, h: 285,
          xRange: [0, 5.2], yRange: [0, 4.4],
          xStep: 1, yStep: 1,
          curves: [
            { fn: (x) => 0.4 + 0.55 * x + 0.45 * Math.sin(1.2 * x), xMin: 0.3, xMax: 4.8, color: PAL.primary, width: 2.8 }
          ],
          segments: [
            // Differential right triangle between x=2.0 and x=3.2
            { x1: 2.0, y1: 1.8, x2: 3.2, y2: 1.8, color: PAL.cyan, width: 2.2 },
            { x1: 3.2, y1: 1.8, x2: 3.2, y2: 2.85, color: PAL.teal, width: 2.2 },
            { x1: 2.0, y1: 1.8, x2: 3.2, y2: 2.85, color: PAL.danger, width: 2.6 }
          ],
          points: [
            { x: 2.0, y: 1.8, color: PAL.primary },
            { x: 3.2, y: 2.85, color: PAL.primary }
          ],
          annotations: [
            { x: 2.6, y: 1.4, text: 'dx', color: PAL.cyan, size: 11.5 },
            { x: 3.55, y: 2.35, text: 'dy', color: PAL.teal, size: 11.5 },
            { x: 2.2, y: 2.6, text: 'ds', color: PAL.danger, size: 12 },
            { x: 2.7, y: 3.85, text: 'L = ∫ₐᵇ √(1 + [y′]²) dx', color: PAL.primary }
          ]
        }),
        caption: 'Aplicando Pitágoras a cada micro-tramo de curva se obtiene ds = √(dx² + dy²). Este mismo elemento ds es también la base para áreas de superficies de revolución.'
      },
      deep: [
        {
          id: 'int-6-deep-1',
          kind: 'cartesian',
          badge: 'Integrales Impropias',
          title: 'Colas infinitas: ∫₁^∞ (1/x²) dx = 1 (converge) vs. ∫₁^∞ (1/x) dx = ∞ (diverge)',
          ariaLabel: 'Comparación de áreas bajo 1 sobre x y 1 sobre x cuadrada para x mayor o igual a 1',
          svg: svgCartesianPlot({
            w: 560, h: 245,
            xRange: [0.4, 7.5], yRange: [-0.1, 1.35],
            xStep: 1, yStep: 0.5,
            areas: [
              { type: 'integral', fnTop: (x) => 1 / x, a: 1, b: 7.4, color: PAL.danger, opacity: 0.14 },
              { type: 'integral', fnTop: (x) => 1 / (x * x), a: 1, b: 7.4, color: PAL.success, opacity: 0.28 }
            ],
            curves: [
              { fn: (x) => (x > 0.3 ? 1 / x : NaN), xMin: 0.75, xMax: 7.5, color: PAL.danger, width: 2.4 },
              { fn: (x) => (x > 0.3 ? 1 / (x * x) : NaN), xMin: 0.85, xMax: 7.5, color: PAL.success, width: 2.6 }
            ],
            annotations: [
              { x: 4.5, y: 0.62, text: '1/x → Área infinita (p = 1)', color: PAL.danger },
              { x: 4.5, y: 0.25, text: '1/x² → Área finita = 1 (p = 2 > 1)', color: PAL.success }
            ]
          }),
          caption: 'Aunque ambas curvas tienden a 0, solo 1/xᵖ con p > 1 cae suficientemente rápido para encerrar un área finita en [1, ∞).'
        }
      ]
    }),

    /* ----------------------------------------------------------------------
       11. CÁLCULO DIFERENCIAL E INTEGRAL (6 temas)
       ---------------------------------------------------------------------- */
    'calc-1': () => ({
      hero: {
        id: 'calc-1-hero',
        kind: 'cartesian',
        badge: 'Área Entre Dos Curvas',
        title: 'Franja vertical [f_sup(x) − g_inf(x)] dx entre puntos de intersección',
        ariaLabel: 'Región sombreada encerrada entre la parábola hacia abajo y la recta secante desde sus dos intersecciones',
        svg: svgCartesianPlot({
          w: 560, h: 285,
          xRange: [-1.5, 4.5], yRange: [-1, 5.2],
          xStep: 1, yStep: 1,
          areas: [
            { type: 'integral', fnTop: (x) => 4 - (x - 1.5) * (x - 1.5), fnBottom: (x) => 0.5 * x + 1.75, a: 0, b: 2.5, color: PAL.primary, opacity: 0.24 }
          ],
          curves: [
            { fn: (x) => 4 - (x - 1.5) * (x - 1.5), color: PAL.primary, width: 2.7 },
            { fn: (x) => 0.5 * x + 1.75, color: PAL.teal, width: 2.5 }
          ],
          segments: [
            { x1: 1.4, y1: 2.45, x2: 1.4, y2: 3.99, color: PAL.warning, width: 3.5 }
          ],
          points: [
            { x: 0, y: 1.75, color: PAL.danger, label: 'a', dx: -30, dy: -16 },
            { x: 2.5, y: 3.0, color: PAL.danger, label: 'b', dx: 18, dy: -22 }
          ],
          annotations: [
            { x: 1.4, y: 4.65, text: 'f(x) superior', color: PAL.primary },
            { x: 4.42, y: 2.35, text: 'g(x) inferior', color: PAL.teal, anchor: 'end' },
            { x: 1.5, y: 0.9, text: 'A = ∫ₐᵇ [f(x) − g(x)] dx', color: PAL.warning }
          ]
        }),
        caption: 'Halla primero las intersecciones igualando f(x) = g(x) para obtener los límites a y b; luego integra siempre (curva superior − curva inferior).'
      },
      deep: [
        {
          id: 'calc-1-deep-1',
          kind: 'schema',
          badge: 'Síntesis Cinemática',
          title: 'Tríada Posición s(t) ↔ Velocidad v(t) ↔ Aceleración a(t)',
          ariaLabel: 'Diagrama bidireccional conectando posición, velocidad y aceleración mediante derivadas e integrales respecto al tiempo',
          svg: svgFlowSchema({
            w: 560, h: 215,
            header: 'Derivar avanza hacia tasas instantáneas · Integrar acumula el cambio total',
            nodes: [
              { id: 's', x: 20, y: 66, w: 146, h: 86, tone: 'primary', badge: 'POSICIÓN', title: 's(t)', sub: 'Desplazamiento Δs', math: true },
              { id: 'v', x: 207, y: 66, w: 146, h: 86, tone: 'cyan', badge: 'VELOCIDAD', title: 'v(t) = s′(t)', sub: 'Área = Δs · ∫|v| = dist.', math: true },
              { id: 'a', x: 394, y: 66, w: 146, h: 86, tone: 'warning', badge: 'ACELERACIÓN', title: 'a(t) = v′(t)', sub: 'Cambio de rapidez', math: true }
            ],
            edges: [
              { from: 's', to: 'v', label: 'd/dt', color: PAL.primary, dy: -16, primary: true },
              { from: 'v', to: 'a', label: 'd/dt', color: PAL.primary, dy: -16, primary: true },
              { from: 'a', to: 'v', label: '∫ dt', color: PAL.success, dy: 18 },
              { from: 'v', to: 's', label: '∫ dt', color: PAL.success, dy: 18 }
            ]
          }),
          caption: 'En una gráfica v(t), la pendiente representa la aceleración a(t), la integral neta ∫ v(t)dt da el desplazamiento y ∫ |v(t)|dt la distancia total recorrida.'
        }
      ]
    }),

    'calc-2': () => ({
      hero: {
        id: 'calc-2-hero',
        kind: 'cartesian',
        badge: 'Campo de Pendientes y EDO',
        title: 'Modelo exponencial dy/dt = k·y: crecimiento (k > 0) y decaimiento (k < 0)',
        ariaLabel: 'Campo de pendientes con curvas solución de crecimiento exponencial y decaimiento radiactivo partiendo de y sub cero',
        svg: svgCartesianPlot({
          w: 560, h: 285,
          xRange: [0, 5.2], yRange: [0, 6.2],
          xStep: 1, yStep: 1,
          xLabel: 't', yLabel: 'y(t)',
          curves: [
            { fn: (t) => 1.5 * Math.exp(0.32 * t), color: PAL.success, width: 2.7 },
            { fn: (t) => 4.8 * Math.exp(-0.42 * t), color: PAL.danger, width: 2.7 },
            { fn: (t) => 0.8 * Math.exp(0.32 * t), color: PAL.success, width: 1.4, dashed: true }
          ],
          extraClipped: ({ sx, sy }) => {
            // Slope field segments for dy/dt = 0.32 y
            const segs = [];
            for (let t = 0.5; t <= 4.7; t += 0.7) {
              for (let y = 0.7; y <= 5.5; y += 0.9) {
                const m = 0.32 * y;
                const len = 0.22;
                const ang = Math.atan(m);
                const dx = len * Math.cos(ang);
                const dy = len * Math.sin(ang);
                segs.push(`<line x1="${fmt(sx(t - dx))}" y1="${fmt(sy(y - dy))}" x2="${fmt(sx(t + dx))}" y2="${fmt(sy(y + dy))}" stroke="${PAL.muted}" stroke-opacity="0.35" stroke-width="1.2"/>`);
              }
            }
            return segs.join('');
          },
          points: [
            { x: 0, y: 1.5, color: PAL.success, label: 'y₀', dx: 16, dy: 0 },
            { x: 0, y: 4.8, color: PAL.danger, label: 'N₀', dx: 16, dy: 0 },
            { x: Math.log(2) / 0.42, y: 2.4, color: PAL.warning, label: 'Vida media t½', dx: 52, dy: -8 }
          ],
          annotations: [
            { x: 3.4, y: 5.2, text: 'k > 0: y = y₀eᵏᵗ', color: PAL.success },
            { x: 3.8, y: 1.5, text: 'k < 0: decaimiento', color: PAL.danger }
          ]
        }),
        caption: 'Un campo de pendientes dibuja la inclinación dy/dt en cada punto del plano; la condición inicial (0, y₀) selecciona una única trayectoria solución.'
      },
      deep: [
        {
          id: 'calc-2-deep-1',
          kind: 'cartesian',
          badge: 'Crecimiento Logístico',
          title: 'Curva logística en S: saturación asintótica hacia la capacidad de carga K',
          ariaLabel: 'Curva logística en forma de S con asíntota horizontal superior K y punto de inflexión en K medios',
          svg: svgCartesianPlot({
            w: 560, h: 240,
            xRange: [0, 8], yRange: [0, 6.2],
            xStep: 1, yStep: 1,
            xLabel: 't', yLabel: 'P(t)',
            asymptotes: [
              { type: 'h', y: 5, color: PAL.danger }
            ],
            curves: [
              { fn: (t) => 5 / (1 + 9 * Math.exp(-0.8 * t)), color: PAL.primary, width: 2.7 }
            ],
            points: [
              { x: Math.log(9) / 0.8, y: 2.5, color: PAL.warning, label: 'Máxima rapidez en P = K/2', dx: 82, dy: 8 }
            ],
            annotations: [
              { x: 5.8, y: 5.45, text: 'Capacidad de carga K', color: PAL.danger },
              { x: 1.9, y: 4.1, text: 'dP/dt = rP(1 − P/K)', color: PAL.primary }
            ]
          }),
          caption: 'Cuando existen recursos limitados, la población crece rápido al principio, alcanza su máxima velocidad en K/2 y se frena suavemente hacia la asíntota y = K.'
        }
      ]
    }),

    'calc-3': () => ({
      hero: {
        id: 'calc-3-hero',
        kind: 'cartesian',
        badge: 'Sumas Parciales $S_N$',
        title: 'Convergencia de ∑ (1/2)ⁿ → 2 frente a la divergencia armónica ∑ 1/n → ∞',
        ariaLabel: 'Sucesión de sumas parciales de serie geométrica tendiendo a la asíntota 2 comparada con la serie armónica que crece sin cota',
        svg: svgCartesianPlot({
          w: 560, h: 285,
          xRange: [0, 11], yRange: [0, 3.6],
          xStep: 2, yStep: 1,
          xLabel: 'N', yLabel: '$S_N$',
          asymptotes: [
            { type: 'h', y: 2, color: PAL.success }
          ],
          points: (() => {
            const pts = [];
            let gSum = 0; let hSum = 0;
            for (let n = 0; n < 10; n += 1) {
              gSum += Math.pow(0.5, n);
              hSum += 1 / (n + 1);
              pts.push({ x: n + 1, y: gSum, color: PAL.success, r: 4.4 });
              pts.push({ x: n + 1, y: hSum, color: PAL.danger, r: 4.4 });
            }
            return pts;
          })(),
          curves: [
            { fn: (x) => (x >= 1 ? 2 * (1 - Math.pow(0.5, x)) : NaN), xMin: 1, xMax: 10, color: PAL.success, width: 1.6, dashed: true },
            { fn: (x) => (x >= 1 ? Math.log(x) + 0.577 + 1 / (2 * x) : NaN), xMin: 1, xMax: 10, color: PAL.danger, width: 1.6, dashed: true }
          ],
          annotations: [
            { x: 7.4, y: 3.15, text: 'Armónica ∑ 1/n → ∞ (diverge)', color: PAL.danger },
            { x: 7.4, y: 1.55, text: 'Geométrica ∑ (1/2)ⁿ → 2 (converge)', color: PAL.success }
          ]
        }),
        caption: '¡Cuidado con la trampa clásica! Que aₙ → 0 es necesario pero NO suficiente: en ∑ 1/n los términos tienden a 0 pero sus sumas parciales crecen indefinidamente.'
      },
      deep: [
        {
          id: 'calc-3-deep-1',
          kind: 'numberline',
          badge: 'Radio de Convergencia R',
          title: 'Intervalo de convergencia de una serie de potencias ∑ cₙ(x − a)ⁿ',
          ariaLabel: 'Recta real mostrando el centro a, el radio de convergencia R y la revisión obligatoria de los extremos a-R y a+R',
          svg: svgNumberLine({
            w: 560, h: 185,
            header: 'Convergencia absoluta dentro de (a − R, a + R) · ¡Revisar extremos por separado!',
            lines: [
              {
                y: 112, min: -4, max: 6, step: 1,
                ticks: [[-2, 'a − R'], [1, 'a (centro)'], [4, 'a + R']],
                intervals: [{ a: -2, b: 4, color: PAL.primary }],
                arches: [
                  { a: -2, b: 1, label: 'R', color: PAL.teal, height: 18 },
                  { a: 1, b: 4, label: 'R', color: PAL.teal, height: 18 }
                ],
                points: [
                  { x: -2, open: true, color: PAL.warning, label: '¿○ o ●?', below: true },
                  { x: 1, open: false, color: PAL.primary },
                  { x: 4, open: false, color: PAL.warning, label: '¿○ o ●?', below: true }
                ]
              }
            ]
          }),
          caption: 'El criterio de la razón entrega el radio R; en los dos extremos exactos x = a ± R el criterio da L = 1 (no concluye) y debes sustituirlos manualmente.'
        }
      ]
    }),

    'calc-4': () => ({
      hero: {
        id: 'calc-4-hero',
        kind: 'advanced',
        badge: 'Curvas de Nivel y Gradiente',
        title: 'El vector gradiente ∇f = (fₓ, fᵧ) es siempre ⊥ a la curva de nivel y apunta cuesta arriba',
        ariaLabel: 'Mapa de curvas de nivel elípticas concéntricas con vector gradiente perpendicular apuntando hacia mayor altura',
        svg: svgCalcAdvancedDiagram({
          w: 560, h: 285,
          header: 'Mapa topográfico de z = f(x, y) y dirección de máximo ascenso ∇f',
          render: ({ arrows }) => {
            const cx = 215; const cy = 154;
            return [
              `<line x1="48" y1="${cy}" x2="372" y2="${cy}" stroke="${PAL.muted}" stroke-width="1.3" marker-end="url(#${arrows.muted})"/>`,
              `<line x1="${cx}" y1="254" x2="${cx}" y2="44" stroke="${PAL.muted}" stroke-width="1.3" marker-end="url(#${arrows.muted})"/>`,
              // Concentric level curves (ellipses)
              `<ellipse cx="${cx}" cy="${cy}" rx="126" ry="86" fill="${PAL.primary}" fill-opacity="0.06" stroke="${PAL.primary}" stroke-width="1.6"/>`,
              `<ellipse cx="${cx}" cy="${cy}" rx="92" ry="62" fill="${PAL.primary}" fill-opacity="0.10" stroke="${PAL.primary}" stroke-width="1.8"/>`,
              `<ellipse cx="${cx}" cy="${cy}" rx="56" ry="38" fill="${PAL.primary}" fill-opacity="0.14" stroke="${PAL.primary}" stroke-width="1.8"/>`,
              `<ellipse cx="${cx}" cy="${cy}" rx="22" ry="15" fill="${PAL.primary}" fill-opacity="0.22" stroke="${PAL.primary}" stroke-width="1.8"/>`,
              txt(cx + 104, cy + 56, 'c = 4', { size: 9.8, color: PAL.primary }),
              txt(cx + 68, cy + 44, 'c = 2', { size: 9.8, color: PAL.primary }),
              txt(cx + 34, cy + 28, 'c = 1', { size: 9.8, color: PAL.primary }),
              // Point on level curve c=2: angle -40 deg => (cx + 92cos, cy - 62sin) = (285, 114)
              // Tangent and normal (gradient)
              `<line x1="252" y1="84" x2="318" y2="144" stroke="${PAL.cyan}" stroke-width="2" stroke-dasharray="4 3"/>`,
              `<line x1="285" y1="114" x2="328" y2="76" stroke="${PAL.warning}" stroke-width="2.8" marker-end="url(#${arrows.warning})"/>`,
              `<circle cx="285" cy="114" r="4.8" fill="${PAL.danger}"/>`,
              labelPill(338, 66, '∇f = (fₓ, fᵧ)', { size: 11, color: PAL.warning, bold: true, math: true }),
              txt(256, 76, 'tangente', { size: 9.8, color: PAL.cyan }),
              // Summary card right
              `<rect x="386" y="54" width="154" height="190" rx="10" fill="${PAL.surface}" stroke="${PAL.grid}"/>`,
              txt(463, 80, 'Propiedades de ∇f', { size: 11.2, bold: true, color: PAL.primaryDeep }),
              txt(463, 110, '1. ∇f ⊥ curva de nivel', { size: 10.2, color: PAL.text }),
              txt(463, 134, '2. Máxima subida en u = ∇f/|∇f|', { size: 9.8, color: PAL.text }),
              txt(463, 160, '3. Derivada direccional:', { size: 10, color: PAL.muted }),
              labelPill(463, 188, 'Dᵤf = ∇f · u = |∇f|cos θ', { size: 10, color: PAL.warning, bold: true, math: true }),
              txt(463, 222, 'Si θ = 90° ⇒ Dᵤf = 0', { size: 9.8, color: PAL.cyan })
            ].join('');
          }
        }),
        caption: 'Moverse a lo largo de una curva de nivel mantiene constante z (cambio 0); moverse en la dirección perpendicular ∇f maximiza la tasa de ascenso con valor |∇f|.'
      },
      deep: [
        {
          id: 'calc-4-deep-1',
          kind: 'advanced',
          badge: 'Superficie 3D y Trazas',
          title: 'Paraboloide elíptico z = x² + y², trazas coordenadas y plano tangente',
          ariaLabel: 'Representación tridimensional de un paraboloide elíptico con secciones elípticas y plano tangente',
          svg: svgCalcAdvancedDiagram({
            w: 560, h: 245,
            header: 'Las derivadas parciales fₓ y fᵧ son las pendientes de las trazas x = cte y y = cte',
            render: ({ arrows }) => [
              // 3D axes centered at (220, 200)
              `<line x1="220" y1="205" x2="220" y2="42" stroke="${PAL.muted}" stroke-width="1.4" marker-end="url(#${arrows.muted})"/>`,
              `<line x1="220" y1="205" x2="360" y2="218" stroke="${PAL.muted}" stroke-width="1.4" marker-end="url(#${arrows.muted})"/>`,
              `<line x1="220" y1="205" x2="108" y2="232" stroke="${PAL.muted}" stroke-width="1.4" marker-end="url(#${arrows.muted})"/>`,
              txt(230, 48, 'z', { size: 11.5, bold: true, math: true }),
              txt(368, 222, 'y', { size: 11.5, bold: true, math: true }),
              txt(96, 236, 'x', { size: 11.5, bold: true, math: true }),
              // Paraboloid wireframe
              `<path d="M 136 86 Q 220 264 304 86" fill="${PAL.primarySoft}" fill-opacity="0.38" stroke="${PAL.primary}" stroke-width="2.3"/>`,
              `<ellipse cx="220" cy="86" rx="84" ry="20" fill="${PAL.primarySoft}" fill-opacity="0.35" stroke="${PAL.primary}" stroke-width="2"/>`,
              `<ellipse cx="220" cy="134" rx="58" ry="14" fill="none" stroke="${PAL.cyan}" stroke-width="1.5" stroke-dasharray="4 3"/>`,
              `<ellipse cx="220" cy="170" rx="34" ry="8" fill="none" stroke="${PAL.cyan}" stroke-width="1.3" stroke-dasharray="4 3"/>`,
              // Tangent plane patch at right flank
              `<polygon points="248,118 318,98 334,132 264,152" fill="${PAL.warningSoft}" fill-opacity="0.78" stroke="${PAL.warning}" stroke-width="1.6"/>`,
              `<circle cx="291" cy="125" r="4.5" fill="${PAL.danger}"/>`,
              txt(438, 92, 'Plano Tangente:', { size: 11.5, bold: true, color: PAL.warning }),
              labelPill(438, 124, 'z − z₀ = fₓ(x−x₀) + fᵧ(y−y₀)', { size: 10, color: PAL.primaryDeep, bold: true, math: true }),
              txt(438, 162, 'Diferencial total:', { size: 10.5, color: PAL.muted }),
              labelPill(438, 188, 'dz = fₓ dx + fᵧ dy', { size: 11, color: PAL.teal, bold: true, math: true })
            ].join('')
          }),
          caption: 'Fijar y = y₀ corta la superficie en una curva plana cuya tangente tiene pendiente fₓ; el plano tangente reúne ambas direcciones en una aproximación lineal 3D.'
        }
      ]
    }),

    'calc-5': () => ({
      hero: {
        id: 'calc-5-hero',
        kind: 'advanced',
        badge: 'Integrales Dobles',
        title: 'Dominio Tipo I (franja vertical dy dx) y Jacobiano polar dA = r dr dθ',
        ariaLabel: 'Dos paneles comparando integración iterada en región Tipo I y elemento de área polar r dr d theta',
        svg: svgCalcAdvancedDiagram({
          w: 560, h: 270,
          header: 'Cómo barrer una región plana D: coordenadas rectangulares vs. polares',
          render: ({ arrows }) => [
            // Left: Type I vertical strip
            `<rect x="18" y="38" width="256" height="214" rx="10" fill="${PAL.surface}" stroke="${PAL.grid}"/>`,
            txt(146, 58, 'Tipo I: $\\int_a^b \\int_{g_1(x)}^{g_2(x)} f\\,dy\\,dx$', { size: 10.5, bold: true, color: PAL.primaryDeep, math: true }),
            `<line x1="42" y1="216" x2="252" y2="216" stroke="${PAL.muted}" stroke-width="1.3"/>`,
            `<line x1="56" y1="226" x2="56" y2="74" stroke="${PAL.muted}" stroke-width="1.3"/>`,
            `<path d="M 78 186 Q 148 158 228 192 L 228 104 Q 152 68 78 122 Z" fill="${PAL.primarySoft}" fill-opacity="0.7" stroke="${PAL.primary}" stroke-width="2"/>`,
            `<line x1="152" y1="176" x2="152" y2="90" stroke="${PAL.warning}" stroke-width="3.2" marker-end="url(#${arrows.warning})"/>`,
            txt(152, 78, 'y = g₂(x)', { size: 10, bold: true, color: PAL.primary, math: true }),
            txt(152, 198, 'y = g₁(x)', { size: 10, bold: true, color: PAL.primary, math: true }),
            txt(78, 230, 'a', { size: 10, color: PAL.muted }),
            txt(228, 230, 'b', { size: 10, color: PAL.muted }),
            txt(172, 134, 'entra→sale', { size: 9.5, bold: true, color: PAL.warning, anchor: 'start' }),
            // Right: Polar element r dr dtheta
            `<rect x="286" y="38" width="256" height="214" rx="10" fill="${PAL.surface}" stroke="${PAL.grid}"/>`,
            txt(414, 58, 'Jacobiano Polar: dA = r · dr · dθ', { size: 10.8, bold: true, color: PAL.teal, math: true }),
            `<line x1="322" y1="214" x2="510" y2="214" stroke="${PAL.muted}" stroke-width="1.3"/>`,
            `<line x1="322" y1="214" x2="462" y2="92" stroke="${PAL.muted}" stroke-width="1.2" stroke-dasharray="3 3"/>`,
            `<line x1="322" y1="214" x2="496" y2="146" stroke="${PAL.muted}" stroke-width="1.2" stroke-dasharray="3 3"/>`,
            // Shaded polar patch
            `<path d="M 404 142 A 108 108 0 0 1 424 174 L 460 160 A 146 146 0 0 0 434 116 Z" fill="${PAL.tealSoft}" stroke="${PAL.teal}" stroke-width="2.2"/>`,
            txt(462, 132, 'r·dθ', { size: 10.5, bold: true, color: PAL.teal, anchor: 'start', math: true }),
            txt(442, 184, 'dr', { size: 10.5, bold: true, color: PAL.danger, math: true }),
            txt(360, 198, 'dθ', { size: 10.5, bold: true, color: PAL.primary, math: true }),
            labelPill(414, 234, '¡Nunca olvides el factor r!', { size: 10.2, color: PAL.danger, bold: true })
          ].join('')
        }),
        caption: 'En regiones circulares o anulares, cambiar a polares simplifica drásticamente los límites; el factor geométrico r aparece porque el ancho del arco crece con la distancia al origen (r·dθ).'
      },
      deep: [
        {
          id: 'calc-5-deep-1',
          kind: 'advanced',
          badge: 'Lagrange y Hessiano',
          title: 'Multiplicadores de Lagrange: en el óptimo los gradientes son paralelos (∇f = λ∇g)',
          ariaLabel: 'Curvas de nivel de f tangentes a la curva de restricción g igual k con gradientes paralelos',
          svg: svgCalcAdvancedDiagram({
            w: 560, h: 245,
            header: 'Optimización restringida (Lagrange) y criterio del Hessiano D = fₓₓfᵧᵧ − fₓᵧ²',
            render: ({ arrows }) => [
              `<circle cx="155" cy="144" r="82" fill="none" stroke="${PAL.primary}" stroke-width="1.4" stroke-dasharray="4 3"/>`,
              `<circle cx="155" cy="144" r="56" fill="${PAL.primarySoft}" fill-opacity="0.35" stroke="${PAL.primary}" stroke-width="2"/>`,
              `<circle cx="155" cy="144" r="30" fill="none" stroke="${PAL.primary}" stroke-width="1.4" stroke-dasharray="4 3"/>`,
              // Constraint curve tangent at (155 + 40, 144 - 39) = (195, 105)
              `<line x1="126" y1="54" x2="278" y2="184" stroke="${PAL.danger}" stroke-width="2.4"/>`,
              `<circle cx="195" cy="105" r="5" fill="${PAL.warning}"/>`,
              // Parallel gradients
              `<line x1="195" y1="105" x2="236" y2="66" stroke="${PAL.primary}" stroke-width="2.5" marker-end="url(#${arrows.primary})"/>`,
              `<line x1="195" y1="105" x2="220" y2="81" stroke="${PAL.warning}" stroke-width="2.4" marker-end="url(#${arrows.warning})"/>`,
              txt(252, 66, '∇f = λ∇g', { size: 11, bold: true, color: PAL.primaryDeep, math: true }),
              txt(268, 168, 'g(x,y) = k', { size: 10.5, bold: true, color: PAL.danger, math: true }),
              // Hessian summary right
              `<rect x="318" y="48" width="222" height="176" rx="10" fill="${PAL.surface}" stroke="${PAL.grid}"/>`,
              txt(429, 74, 'Criterio del Hessiano (sin restr.)', { size: 10.8, bold: true, color: PAL.primaryDeep }),
              txt(429, 104, 'D = fₓₓ·fᵧᵧ − (fₓᵧ)²', { size: 11.5, bold: true, color: PAL.text, math: true }),
              txt(429, 134, 'D > 0 y fₓₓ > 0  ⇒  Mínimo local', { size: 10.2, color: PAL.success, bold: true }),
              txt(429, 160, 'D > 0 y fₓₓ < 0  ⇒  Máximo local', { size: 10.2, color: PAL.cyan, bold: true }),
              txt(429, 186, 'D < 0  ⇒  Punto silla', { size: 10.2, color: PAL.danger, bold: true }),
              txt(429, 210, 'D = 0  ⇒  Criterio no concluyente', { size: 9.8, color: PAL.muted })
            ].join('')
          }),
          caption: 'En un extremo sujeto a g(x, y) = k, la curva de nivel de f no puede cruzar a g: debe ser tangente a ella, lo cual exige que sus vectores normales ∇f y ∇g sean colineales.'
        }
      ]
    }),

    'calc-6': () => ({
      hero: {
        id: 'calc-6-hero',
        kind: 'cartesian',
        badge: 'EDO de 2.º Orden',
        title: 'Los 3 regímenes de ar² + br + c = 0: Sobreamortiguado, Crítico y Subamortiguado',
        ariaLabel: 'Tres soluciones de ecuación diferencial de segundo orden mostrando decaimiento sobreamortiguado, crítico y oscilación amortiguada',
        svg: svgCartesianPlot({
          w: 560, h: 285,
          xRange: [0, 7.5], yRange: [-1.4, 2.4],
          xStep: 1, yStep: 1,
          xLabel: 't', yLabel: 'y(t)',
          curves: [
            // Overdamped (Δ > 0)
            { fn: (t) => 1.8 * Math.exp(-0.35 * t) + 0.2 * Math.exp(-1.5 * t), color: PAL.cyan, width: 2.3 },
            // Critically damped (Δ = 0)
            { fn: (t) => (2 + 1.4 * t) * Math.exp(-1.1 * t), color: PAL.success, width: 2.3, dashed: true },
            // Underdamped (Δ < 0)
            { fn: (t) => 2 * Math.exp(-0.42 * t) * Math.cos(2.4 * t), color: PAL.primary, width: 2.7 },
            // Decay envelope
            { fn: (t) => 2 * Math.exp(-0.42 * t), color: PAL.warning, width: 1.1, dashed: true },
            { fn: (t) => -2 * Math.exp(-0.42 * t), color: PAL.warning, width: 1.1, dashed: true }
          ],
          annotations: [
            { x: 4.5, y: 1.5, text: 'Δ > 0: eʳ¹ᵗ + eʳ²ᵗ', color: PAL.cyan },
            { x: 4.7, y: 0.72, text: 'Δ = 0: (c₁ + c₂t)eʳᵗ', color: PAL.success },
            { x: 4.7, y: -0.95, text: 'Δ < 0: eᵅᵗ cos(βt) (oscila)', color: PAL.primary }
          ]
        }),
        caption: 'El discriminante Δ = b² − 4ac de la ecuación característica decide la física del sistema: raíces reales decaen sin oscilar, mientras que raíces complejas α ± βi generan oscilaciones amortiguadas.'
      },
      deep: [
        {
          id: 'calc-6-deep-1',
          kind: 'schema',
          badge: 'Mapa de EDO 1.º Orden',
          title: 'Cómo identificar y resolver EDO de 1.º orden: Separable, Lineal o Exacta',
          ariaLabel: 'Esquema de clasificación para ecuaciones diferenciales de primer orden separables, lineales con factor integrante y exactas',
          svg: svgFlowSchema({
            w: 560, h: 230,
            header: 'Diagnóstico rápido para EDO de primer orden',
            nodes: [
              { id: 'e1', x: 18, y: 48, w: 164, h: 150, tone: 'cyan', badge: '1. SEPARABLE', title: 'dy/dx = g(x)·h(y)', sub: '∫ dy/h(y) = ∫ g(x) dx', math: true },
              { id: 'e2', x: 198, y: 48, w: 164, h: 150, tone: 'primary', badge: '2. LINEAL', title: 'y′ + P(x)y = Q(x)', sub: 'Factor μ(x) = e^(∫ P dx)', math: true },
              { id: 'e3', x: 378, y: 48, w: 164, h: 150, tone: 'teal', badge: '3. EXACTA', title: 'M dx + N dy = 0', sub: 'Verifica ∂M/∂y = ∂N/∂x', math: true }
            ]
          }),
          caption: 'Multiplicar una EDO lineal por el factor integrante μ(x) = e^(∫P dx) convierte el lado izquierdo exactamente en la derivada de un producto: (μ·y)′ = μ·Q(x).'
        }
      ]
    }),

    /* ----------------------------------------------------------------------
       12. ÁLGEBRA LINEAL Y VECTORES (3 temas)
       ---------------------------------------------------------------------- */
    'lin-1': () => ({
      hero: {
        id: 'lin-1-hero',
        kind: 'vectormatrix',
        badge: 'Vectores y Proyección',
        title: 'Suma vectorial (paralelogramo), ángulo θ y proyección ortogonal projᵥ(u)',
        ariaLabel: 'Diagrama vectorial en 2D mostrando vectores u y v, su suma por ley del paralelogramo y la proyección ortogonal de u sobre v',
        svg: svgVectorMatrixDiagram({
          w: 560, h: 280,
          header: 'Geometría del producto punto: u · v = |u| |v| cos θ',
          render: ({ arrows }) => {
            const ox = 86; const oy = 216;
            const ux = 198; const uy = 96;   // u = (112, -120)
            const vx = 312; const vy = 216;  // v = (226, 0)
            const sx = 424; const sy = 96;   // u + v
            return [
              // Subtle axes
              `<line x1="48" y1="${oy}" x2="466" y2="${oy}" stroke="${PAL.grid}" stroke-width="1.2"/>`,
              `<line x1="${ox}" y1="244" x2="${ox}" y2="48" stroke="${PAL.grid}" stroke-width="1.2"/>`,
              // Parallelogram dashed edges
              `<line x1="${ux}" y1="${uy}" x2="${sx}" y2="${sy}" stroke="${PAL.muted}" stroke-width="1.4" stroke-dasharray="5 4"/>`,
              `<line x1="${vx}" y1="${vy}" x2="${sx}" y2="${sy}" stroke="${PAL.muted}" stroke-width="1.4" stroke-dasharray="5 4"/>`,
              // Orthogonal projection dashed line
              `<line x1="${ux}" y1="${uy}" x2="${ux}" y2="${oy}" stroke="${PAL.danger}" stroke-width="1.6" stroke-dasharray="4 3"/>`,
              `<path d="M ${ux - 10} ${oy} L ${ux - 10} ${oy - 10} L ${ux} ${oy - 10}" fill="none" stroke="${PAL.danger}" stroke-width="1.2"/>`,
              // Projection vector on v
              `<line x1="${ox}" y1="${oy}" x2="${ux}" y2="${oy}" stroke="${PAL.danger}" stroke-width="4.2"/>`,
              // Main vectors u, v, u+v
              `<line x1="${ox}" y1="${oy}" x2="${ux}" y2="${uy}" stroke="${PAL.primary}" stroke-width="2.8" marker-end="url(#${arrows.primary})"/>`,
              `<line x1="${ox}" y1="${oy}" x2="${vx}" y2="${vy}" stroke="${PAL.cyan}" stroke-width="2.6" marker-end="url(#${arrows.cyan})"/>`,
              `<line x1="${ox}" y1="${oy}" x2="${sx}" y2="${sy}" stroke="${PAL.success}" stroke-width="2.6" marker-end="url(#${arrows.success})"/>`,
              // Angle arc
              `<path d="M ${ox + 34} ${oy} A 34 34 0 0 0 ${ox + 23} ${oy - 25}" fill="none" stroke="${PAL.warning}" stroke-width="1.8"/>`,
              txt(ox + 44, oy - 14, 'θ', { size: 12, bold: true, color: PAL.warning, math: true }),
              labelPill(128, 134, 'u', { size: 12.5, color: PAL.primary, bold: true, math: true }),
              labelPill(264, 236, 'v', { size: 12.5, color: PAL.cyan, bold: true, math: true }),
              labelPill(306, 130, 'u + v', { size: 12, color: PAL.success, bold: true, math: true }),
              labelPill(142, 238, 'projᵥ(u)', { size: 11, color: PAL.danger, bold: true, math: true }),
              labelPill(466, 178, 'u · v = 0 ⇔ u ⊥ v', { size: 10.8, color: PAL.primaryDeep, bold: true, math: true })
            ].join('');
          }
        }),
        caption: 'El producto punto mide cuánto de u apunta en la dirección de v: es positivo si θ < 90°, cero si son ortogonales (u ⊥ v) y negativo si θ > 90°.'
      },
      deep: [
        {
          id: 'lin-1-deep-1',
          kind: 'vectormatrix',
          badge: 'Producto Cruz en ℝ³',
          title: 'Vector normal u × v ⊥ plano(u, v) y área del paralelogramo = |u × v|',
          ariaLabel: 'Diagrama 3D del producto cruz u por v perpendicular al paralelogramo formado por u y v',
          svg: svgVectorMatrixDiagram({
            w: 560, h: 250,
            header: 'Regla de la mano derecha en ℝ³: u × v = −(v × u)',
            render: ({ arrows }) => {
              const ox = 160; const oy = 186;
              return [
                // Parallelogram spanned by u and v
                `<polygon points="${ox},${oy} 292,196 364,142 232,132" fill="${PAL.cyanSoft}" fill-opacity="0.72" stroke="${PAL.cyan}" stroke-width="1.6"/>`,
                // Vectors u, v
                `<line x1="${ox}" y1="${oy}" x2="292" y2="196" stroke="${PAL.primary}" stroke-width="2.8" marker-end="url(#${arrows.primary})"/>`,
                `<line x1="${ox}" y1="${oy}" x2="232" y2="132" stroke="${PAL.teal}" stroke-width="2.8" marker-end="url(#${arrows.success})"/>`,
                // Normal vector u x v
                `<line x1="${ox}" y1="${oy}" x2="${ox}" y2="62" stroke="${PAL.danger}" stroke-width="3" marker-end="url(#${arrows.danger})"/>`,
                `<path d="M ${ox} ${oy - 14} L ${ox + 14} ${oy - 12} L ${ox + 14} ${oy + 1}" fill="none" stroke="${PAL.danger}" stroke-width="1.3"/>`,
                labelPill(120, 96, 'u × v', { size: 12.5, color: PAL.danger, bold: true, math: true }),
                txt(232, 214, 'u', { size: 12.5, bold: true, color: PAL.primary, math: true }),
                txt(188, 146, 'v', { size: 12.5, bold: true, color: PAL.teal, math: true }),
                txt(268, 168, 'Área = |u × v|', { size: 10.8, bold: true, color: PAL.cyan, math: true }),
                // Plane equation box
                `<rect x="382" y="54" width="158" height="162" rx="10" fill="${PAL.surface}" stroke="${PAL.grid}"/>`,
                txt(461, 82, 'Ecuación del Plano', { size: 11.2, bold: true, color: PAL.primaryDeep }),
                txt(461, 108, 'Normal n = u × v', { size: 10.5, bold: true, color: PAL.danger }),
                labelPill(461, 142, 'n · (P − P₀) = 0', { size: 11, color: PAL.primary, bold: true, math: true }),
                txt(461, 178, 'Ax + By + Cz = D', { size: 11, bold: true, color: PAL.text, math: true }),
                txt(461, 202, '|u×v| = |u||v| sen θ', { size: 10, color: PAL.muted, math: true })
              ].join('');
            }
          }),
          caption: 'El producto cruz solo existe en ℝ³: produce un vector n = u × v perpendicular al plano generado por u y v, cuya longitud iguala exactamente el área del paralelogramo.'
        }
      ]
    }),

    'lin-2': () => ({
      hero: {
        id: 'lin-2-hero',
        kind: 'vectormatrix',
        badge: 'Producto Matricial A · B',
        title: 'Regla Fila i × Columna j → elemento cᵢⱼ y compatibilidad de dimensiones',
        ariaLabel: 'Multiplicación de matrices resaltando la fila i de A multiplicando la columna j de B para obtener la entrada c sub ij',
        svg: svgVectorMatrixDiagram({
          w: 560, h: 265,
          header: 'Dimensiones (m × n) · (n × p) = (m × p)  ·  En general A·B ≠ B·A',
          render: () => {
            const bracket = (x, y, w, h) => [
              `<path d="M ${x + 8} ${y} L ${x} ${y} L ${x} ${y + h} L ${x + 8} ${y + h}" fill="none" stroke="${PAL.text}" stroke-width="2"/>`,
              `<path d="M ${x + w - 8} ${y} L ${x + w} ${y} L ${x + w} ${y + h} L ${x + w - 8} ${y + h}" fill="none" stroke="${PAL.text}" stroke-width="2"/>`
            ].join('');
            return [
              // Matrix A (2x3)
              bracket(26, 66, 134, 96),
              `<rect x="36" y="76" width="114" height="32" rx="6" fill="${PAL.primarySoft}" stroke="${PAL.primary}" stroke-width="1.6"/>`,
              txt(58, 97, 'a₁₁', { size: 11.5, bold: true, color: PAL.primaryDeep, math: true }),
              txt(93, 97, 'a₁₂', { size: 11.5, bold: true, color: PAL.primaryDeep, math: true }),
              txt(128, 97, 'a₁₃', { size: 11.5, bold: true, color: PAL.primaryDeep, math: true }),
              txt(58, 138, 'a₂₁', { size: 11, color: PAL.muted, math: true }),
              txt(93, 138, 'a₂₂', { size: 11, color: PAL.muted, math: true }),
              txt(128, 138, 'a₂₃', { size: 11, color: PAL.muted, math: true }),
              txt(93, 184, 'A (2 × 3)', { size: 11, bold: true, color: PAL.primary }),
              txt(176, 120, '·', { size: 22, bold: true }),
              // Matrix B (3x2)
              bracket(192, 54, 102, 120),
              `<rect x="246" y="62" width="38" height="104" rx="6" fill="${PAL.cyanSoft}" stroke="${PAL.cyan}" stroke-width="1.6"/>`,
              txt(220, 86, 'b₁₁', { size: 11, color: PAL.muted, math: true }),
              txt(220, 118, 'b₂₁', { size: 11, color: PAL.muted, math: true }),
              txt(220, 150, 'b₃₁', { size: 11, color: PAL.muted, math: true }),
              txt(265, 86, 'b₁₂', { size: 11.5, bold: true, color: PAL.cyan, math: true }),
              txt(265, 118, 'b₂₂', { size: 11.5, bold: true, color: PAL.cyan, math: true }),
              txt(265, 150, 'b₃₂', { size: 11.5, bold: true, color: PAL.cyan, math: true }),
              txt(243, 194, 'B (3 × 2)', { size: 11, bold: true, color: PAL.cyan }),
              txt(314, 120, '=', { size: 18, bold: true }),
              // Matrix C (2x2)
              bracket(336, 66, 106, 96),
              `<rect x="392" y="76" width="40" height="32" rx="6" fill="${PAL.successSoft}" stroke="${PAL.success}" stroke-width="1.8"/>`,
              txt(364, 97, 'c₁₁', { size: 11, color: PAL.muted, math: true }),
              txt(412, 97, 'c₁₂', { size: 12, bold: true, color: PAL.success, math: true }),
              txt(364, 138, 'c₂₁', { size: 11, color: PAL.muted, math: true }),
              txt(412, 138, 'c₂₂', { size: 11, color: PAL.muted, math: true }),
              txt(389, 184, 'C (2 × 2)', { size: 11, bold: true, color: PAL.success }),
              // Formula callout
              labelPill(280, 232, 'c₁₂ = a₁₁·b₁₂ + a₁₂·b₂₂ + a₁₃·b₃₂   (producto punto Fila 1 · Columna 2)', { size: 11, color: PAL.success, bold: true, math: true }),
              // Compatibility indicator
              `<rect x="454" y="64" width="90" height="100" rx="8" fill="${PAL.warningSoft}" stroke="${PAL.warning}" stroke-width="1.3"/>`,
              txt(499, 92, 'Puente', { size: 10.5, bold: true, color: PAL.warning }),
              txt(499, 116, '(2×3)·(3×2)', { size: 10.5, bold: true, color: PAL.text, math: true }),
              txt(499, 138, '3 = 3 ✓', { size: 11.5, bold: true, color: PAL.success }),
              txt(499, 156, '→ sale 2×2', { size: 9.8, color: PAL.muted })
            ].join('');
          }
        }),
        caption: 'Para multiplicar A·B el número de columnas de A debe igualar al número de filas de B. Cada entrada cᵢⱼ es el producto punto de la fila i de A con la columna j de B.'
      },
      deep: [
        {
          id: 'lin-2-deep-1',
          kind: 'schema',
          badge: 'Eliminación Gauss-Jordan',
          title: 'De matriz aumentada [A | b] a Forma Escalonada (REF) y Reducida (RREF)',
          ariaLabel: 'Flujo de reducción por renglones desde matriz aumentada hasta matriz identidad y vector solución',
          svg: svgFlowSchema({
            w: 560, h: 225,
            header: 'Tres operaciones elementales de renglón preservan intactas las soluciones',
            nodes: [
              { id: 'm1', x: 18, y: 54, w: 158, h: 122, tone: 'neutral', badge: '1. SISTEMA', title: '[ A | b ]', sub: 'Matriz aumentada 3×4', math: true },
              { id: 'm2', x: 201, y: 54, w: 158, h: 122, tone: 'cyan', badge: '2. GAUSS (REF)', title: 'Ceros bajo pivotes', sub: 'Triangular superior', math: false },
              { id: 'm3', x: 384, y: 54, w: 158, h: 122, tone: 'success', badge: '3. JORDAN (RREF)', title: '[ I | x ]', sub: 'Pivotes = 1, ceros arriba/abajo', math: true }
            ],
            edges: [
              { from: 'm1', to: 'm2', primary: true },
              { from: 'm2', to: 'm3', primary: true }
            ],
            extra: () => labelPill(280, 202, 'Fila [0 0 0 | k≠0] ⇒ Sin solución   |   Fila [0 0 0 | 0] ⇒ Variable libre (∞ soluciones)', { size: 10, color: PAL.warning })
          }),
          caption: 'Gauss lleva la matriz a forma escalonada (ceros debajo de cada pivote); Gauss-Jordan continúa eliminando hacia arriba hasta leer directamente x₁, x₂, x₃ sin sustitución regresiva.'
        }
      ]
    }),

    'lin-3': () => ({
      hero: {
        id: 'lin-3-hero',
        kind: 'vectormatrix',
        badge: 'Determinante = Factor de Área',
        title: 'Significado geométrico de det(A): el cuadrado unitario se transforma en un paralelogramo',
        ariaLabel: 'Cuadrado unitario transformado por una matriz 2 por 2 en un paralelogramo cuya área es el valor absoluto del determinante',
        svg: svgVectorMatrixDiagram({
          w: 560, h: 275,
          header: '|det(A)| mide cuánto amplifica (o colapsa) la transformación lineal el área',
          render: ({ arrows }) => [
            // Left: Unit square
            `<rect x="26" y="42" width="194" height="212" rx="10" fill="${PAL.surface}" stroke="${PAL.grid}"/>`,
            txt(123, 62, 'Antes: Base Canónica', { size: 11, bold: true, color: PAL.muted }),
            `<line x1="56" y1="208" x2="202" y2="208" stroke="${PAL.grid}"/>`,
            `<line x1="76" y1="224" x2="76" y2="84" stroke="${PAL.grid}"/>`,
            `<rect x="76" y="138" width="70" height="70" fill="${PAL.cyanSoft}" stroke="${PAL.cyan}" stroke-width="1.6"/>`,
            `<line x1="76" y1="208" x2="146" y2="208" stroke="${PAL.primary}" stroke-width="2.6" marker-end="url(#${arrows.primary})"/>`,
            `<line x1="76" y1="208" x2="76" y2="138" stroke="${PAL.teal}" stroke-width="2.6" marker-end="url(#${arrows.success})"/>`,
            txt(111, 176, 'Área = 1', { size: 11, bold: true, color: PAL.cyan }),
            txt(148, 224, 'e₁', { size: 11, bold: true, color: PAL.primary, math: true }),
            txt(62, 144, 'e₂', { size: 11, bold: true, color: PAL.teal, math: true }),
            // Arrow A
            `<line x1="230" y1="146" x2="282" y2="146" stroke="${PAL.primary}" stroke-width="2.5" marker-end="url(#${arrows.primary})"/>`,
            labelPill(256, 126, 'T(x) = Ax', { size: 10.5, color: PAL.primary, bold: true, math: true }),
            // Right: Transformed parallelogram
            `<rect x="292" y="42" width="248" height="212" rx="10" fill="${PAL.surface}" stroke="${PAL.primary}" stroke-width="1.5"/>`,
            txt(416, 62, 'Después: Columnas de A', { size: 11, bold: true, color: PAL.primaryDeep }),
            `<line x1="316" y1="212" x2="522" y2="212" stroke="${PAL.grid}"/>`,
            `<line x1="336" y1="228" x2="336" y2="80" stroke="${PAL.grid}"/>`,
            `<polygon points="336,212 456,192 496,104 376,124" fill="${PAL.primarySoft}" stroke="${PAL.primary}" stroke-width="2"/>`,
            `<line x1="336" y1="212" x2="456" y2="192" stroke="${PAL.primary}" stroke-width="2.6" marker-end="url(#${arrows.primary})"/>`,
            `<line x1="336" y1="212" x2="376" y2="124" stroke="${PAL.teal}" stroke-width="2.6" marker-end="url(#${arrows.success})"/>`,
            txt(418, 160, 'Área = |det(A)|', { size: 11.5, bold: true, color: PAL.primaryDeep, math: true }),
            txt(462, 206, 'Ae₁', { size: 10.5, bold: true, color: PAL.primary, math: true }),
            txt(362, 118, 'Ae₂', { size: 10.5, bold: true, color: PAL.teal, math: true }),
            txt(416, 240, 'det(A) = 0 ⇒ colapso (sin inversa A⁻¹)', { size: 9.8, bold: true, color: PAL.danger })
          ].join('')
        }),
        caption: 'Si det(A) ≠ 0, la matriz es invertible y conserva la dimensión; si det(A) = 0, el plano se aplasta en una recta o punto y es imposible revertir la transformación.'
      },
      deep: [
        {
          id: 'lin-3-deep-1',
          kind: 'vectormatrix',
          badge: 'Valores y Vectores Propios',
          title: 'Geometría de Av = λv: el eigenvector conserva su recta, solo se escala por λ',
          ariaLabel: 'Vector propio v permaneciendo sobre la misma recta al aplicarse A mientras un vector genérico w gira a otra dirección',
          svg: svgVectorMatrixDiagram({
            w: 560, h: 245,
            header: 'Ecuación característica: det(A − λI) = 0',
            render: ({ arrows }) => {
              const ox = 148; const oy = 188;
              return [
                // Invariant span line
                `<line x1="78" y1="222" x2="334" y2="96" stroke="${PAL.success}" stroke-width="1.5" stroke-dasharray="5 4"/>`,
                // Non-eigenvector w and rotated Aw
                `<line x1="${ox}" y1="${oy}" x2="184" y2="112" stroke="${PAL.muted}" stroke-width="2.2" marker-end="url(#${arrows.muted})"/>`,
                `<line x1="${ox}" y1="${oy}" x2="110" y2="82" stroke="${PAL.danger}" stroke-width="2.2" stroke-dasharray="4 3" marker-end="url(#${arrows.danger})"/>`,
                // Eigenvector v and scaled Av = 2v
                `<line x1="${ox}" y1="${oy}" x2="226" y2="150" stroke="${PAL.cyan}" stroke-width="3" marker-end="url(#${arrows.cyan})"/>`,
                `<line x1="${ox}" y1="${oy}" x2="304" y2="111" stroke="${PAL.success}" stroke-width="2.6" marker-end="url(#${arrows.success})"/>`,
                labelPill(218, 170, 'v', { size: 11.5, color: PAL.cyan, bold: true, math: true }),
                labelPill(296, 94, 'Av = λv', { size: 11.5, color: PAL.success, bold: true, math: true }),
                txt(194, 114, 'w', { size: 11, bold: true, color: PAL.muted }),
                txt(92, 82, 'Aw (giró)', { size: 10, bold: true, color: PAL.danger }),
                // Info card
                `<rect x="358" y="48" width="182" height="172" rx="10" fill="${PAL.surface}" stroke="${PAL.grid}"/>`,
                txt(449, 76, 'Identidades Espectrales', { size: 11, bold: true, color: PAL.primaryDeep }),
                labelPill(449, 108, '∑ λᵢ = Traza(A)', { size: 11, color: PAL.primary, bold: true, math: true }),
                labelPill(449, 144, '∏ λᵢ = det(A)', { size: 11, color: PAL.teal, bold: true, math: true }),
                txt(449, 182, 'Diagonalización:', { size: 10, color: PAL.muted }),
                txt(449, 202, 'A = P · D · P⁻¹', { size: 11.5, bold: true, color: PAL.success, math: true })
              ].join('');
            }
          }),
          caption: 'Casi cualquier vector w cambia de dirección bajo A; los eigenvectores v son las direcciones privilegiadas donde la acción de A se reduce a un simple estiramiento escalar λ.'
        }
      ]
    }),

    /* ----------------------------------------------------------------------
       13. PROBABILIDAD Y ESTADÍSTICA (3 temas)
       ---------------------------------------------------------------------- */
    'prob-1': () => ({
      hero: {
        id: 'prob-1-hero',
        kind: 'stats',
        badge: 'Diagrama de Caja (Boxplot)',
        title: 'Cuartiles Q₁, Mediana, Q₃, rango intercuartílico IQR y detección de atípicos (Tukey)',
        ariaLabel: 'Diagrama de caja y bigotes mostrando mínimo, Q1, mediana, Q3, rango intercuartílico, valla de Tukey y dato atípico',
        svg: svgStatsDiagram({
          w: 560, h: 265,
          header: 'Resumen de 5 números y regla 1.5 · IQR para identificar valores atípicos',
          render: () => {
            const yAxis = 196;
            const yBox = 122;
            const xMin = 78; const xQ1 = 166; const xMe = 234; const xQ3 = 312; const xMax = 408; const xFence = 446; const xOut = 496;
            return [
              // Axis
              `<line x1="46" y1="${yAxis}" x2="520" y2="${yAxis}" stroke="${PAL.muted}" stroke-width="1.5"/>`,
              // Whiskers
              `<line x1="${xMin}" y1="${yBox}" x2="${xQ1}" y2="${yBox}" stroke="${PAL.primary}" stroke-width="2.2"/>`,
              `<line x1="${xQ3}" y1="${yBox}" x2="${xMax}" y2="${yBox}" stroke="${PAL.primary}" stroke-width="2.2"/>`,
              `<line x1="${xMin}" y1="${yBox - 18}" x2="${xMin}" y2="${yBox + 18}" stroke="${PAL.primary}" stroke-width="2.4"/>`,
              `<line x1="${xMax}" y1="${yBox - 18}" x2="${xMax}" y2="${yBox + 18}" stroke="${PAL.primary}" stroke-width="2.4"/>`,
              // IQR box
              `<rect x="${xQ1}" y="${yBox - 28}" width="${xQ3 - xQ1}" height="56" rx="4" fill="${PAL.primarySoft}" stroke="${PAL.primary}" stroke-width="2.4"/>`,
              // Median line
              `<line x1="${xMe}" y1="${yBox - 28}" x2="${xMe}" y2="${yBox + 28}" stroke="${PAL.warning}" stroke-width="3.2"/>`,
              // Tukey fence
              `<line x1="${xFence}" y1="68" x2="${xFence}" y2="${yAxis}" stroke="${PAL.danger}" stroke-width="1.6" stroke-dasharray="5 4"/>`,
              // Outlier dot
              `<circle cx="${xOut}" cy="${yBox}" r="6" fill="${PAL.danger}" stroke="${PAL.surface}" stroke-width="1.5"/>`,
              // IQR bracket above
              `<path d="M ${xQ1} 84 L ${xQ1} 74 L ${xQ3} 74 L ${xQ3} 84" fill="none" stroke="${PAL.teal}" stroke-width="1.8"/>`,
              labelPill((xQ1 + xQ3) / 2, 60, 'IQR = Q₃ − Q₁ (50 % central)', { size: 10.5, color: PAL.teal, bold: true }),
              // Labels
              txt(xMin, yAxis + 18, 'Mín', { size: 10.5, bold: true, color: PAL.muted }),
              txt(xQ1, yAxis + 18, 'Q₁ (25%)', { size: 10.5, bold: true, color: PAL.primary }),
              txt(xMe, yAxis + 18, 'Mediana', { size: 10.5, bold: true, color: PAL.warning }),
              txt(xQ3, yAxis + 18, 'Q₃ (75%)', { size: 10.5, bold: true, color: PAL.primary }),
              txt(xMax, yAxis + 18, 'Máx', { size: 10.5, bold: true, color: PAL.muted }),
              txt(xFence, 236, 'Valla: Q₃ + 1.5·IQR', { size: 10, bold: true, color: PAL.danger }),
              labelPill(xOut - 6, yBox - 28, 'Atípico', { size: 10, color: PAL.danger, bold: true })
            ].join('');
          }
        }),
        caption: 'La caja central encierra el 50 % medio de los datos (IQR = Q₃ − Q₁). Cualquier observación más allá de Q₁ − 1.5·IQR o Q₃ + 1.5·IQR se señala como atípico.'
      },
      deep: [
        {
          id: 'prob-1-deep-1',
          kind: 'cartesian',
          badge: 'Robustez vs. Sesgo',
          title: 'Por qué los valores atípicos jalan la Media (x̄) mientras la Mediana resiste',
          ariaLabel: 'Distribución sesgada a la derecha mostrando moda, mediana y media desplazada hacia la cola larga',
          svg: svgCartesianPlot({
            w: 560, h: 240,
            xRange: [0, 10], yRange: [0, 1.2],
            xStep: 2, yStep: 0.5,
            showTicks: false,
            xLabel: 'Dato', yLabel: 'Densidad',
            areas: [
              { type: 'integral', fnTop: (x) => (x > 0 ? 1.45 * x * Math.exp(-0.72 * x) * 1.45 : 0), a: 0, b: 9.8, color: PAL.primary, opacity: 0.16 }
            ],
            curves: [
              { fn: (x) => (x > 0 ? 1.45 * x * Math.exp(-0.72 * x) * 1.45 : 0), xMin: 0, xMax: 9.8, color: PAL.primary, width: 2.6 }
            ],
            segments: [
              { x1: 1.39, y1: 0, x2: 1.39, y2: 1.07, color: PAL.teal, width: 2, dashed: true },
              { x1: 2.33, y1: 0, x2: 2.33, y2: 0.92, color: PAL.success, width: 2.4 },
              { x1: 3.35, y1: 0, x2: 3.35, y2: 0.63, color: PAL.danger, width: 2.4 }
            ],
            annotations: [
              { x: 1.1, y: 1.12, text: 'Moda', color: PAL.teal, size: 10 },
              { x: 2.35, y: 1.04, text: 'Mediana', color: PAL.success, size: 10.5 },
              { x: 4.5, y: 0.72, text: 'Media x̄ (jalada por la cola)', color: PAL.danger, size: 10.5 }
            ]
          }),
          caption: 'En distribuciones asimétricas (como ingresos o precios), la media se desplaza hacia la cola larga; por ello la mediana y el IQR describen mejor el centro típico.'
        }
      ]
    }),

    'prob-2': () => ({
      hero: {
        id: 'prob-2-hero',
        kind: 'stats',
        badge: 'Árbol de Bayes',
        title: 'Diagrama de árbol para Probabilidad Total y Teorema de Bayes P(A | B)',
        ariaLabel: 'Árbol de probabilidad condicional ramificando evento A y su complemento hacia el resultado B para aplicar Bayes',
        svg: svgStatsDiagram({
          w: 560, h: 275,
          header: 'Multiplica a lo largo de cada rama · Suma las ramas que terminan en B',
          render: () => [
            // Root node
            `<circle cx="48" cy="146" r="7" fill="${PAL.text}"/>`,
            // First split: A and A^c
            `<line x1="55" y1="142" x2="178" y2="90" stroke="${PAL.primary}" stroke-width="2.4"/>`,
            `<line x1="55" y1="150" x2="178" y2="202" stroke="${PAL.muted}" stroke-width="2"/>`,
            labelPill(112, 102, 'P(A)', { size: 10.5, color: PAL.primary, bold: true, math: true }),
            labelPill(112, 192, 'P(Aᶜ)', { size: 10.5, color: PAL.muted, bold: true, math: true }),
            labelPill(188, 88, 'A', { size: 11.5, color: PAL.primary, bold: true }),
            labelPill(188, 204, 'Aᶜ', { size: 11.5, color: PAL.muted, bold: true }),
            // Second split from A
            `<line x1="204" y1="84" x2="342" y2="58" stroke="${PAL.success}" stroke-width="2.5"/>`,
            `<line x1="204" y1="92" x2="342" y2="118" stroke="${PAL.grid}" stroke-width="1.6"/>`,
            txt(274, 62, 'P(B | A)', { size: 10.5, bold: true, color: PAL.success, math: true }),
            txt(274, 114, 'P(Bᶜ | A)', { size: 10, color: PAL.muted, math: true }),
            // Second split from A^c
            `<line x1="204" y1="200" x2="342" y2="172" stroke="${PAL.warning}" stroke-width="2.4"/>`,
            `<line x1="204" y1="208" x2="342" y2="232" stroke="${PAL.grid}" stroke-width="1.6"/>`,
            txt(274, 176, 'P(B | Aᶜ)', { size: 10.5, bold: true, color: PAL.warning, math: true }),
            txt(274, 228, 'P(Bᶜ | Aᶜ)', { size: 10, color: PAL.muted, math: true }),
            // Leaf results
            labelPill(438, 58, 'P(A ∩ B) = P(A)·P(B|A)', { size: 10.2, color: PAL.success, bold: true, math: true }),
            txt(362, 122, 'Bᶜ', { size: 10, color: PAL.muted }),
            labelPill(438, 172, 'P(Aᶜ ∩ B) = P(Aᶜ)·P(B|Aᶜ)', { size: 10, color: PAL.warning, bold: true, math: true }),
            txt(362, 236, 'Bᶜ', { size: 10, color: PAL.muted }),
            // Bottom Bayes pill
            labelPill(280, 256, 'Bayes:  P(A | B) = P(A ∩ B) / [ P(A ∩ B) + P(Aᶜ ∩ B) ]', { size: 10.8, color: PAL.primaryDeep, bold: true, math: true })
          ].join('')
        }),
        caption: 'El Teorema de Bayes invierte la dirección condicional: sabiendo que ocurrió el efecto B, calcula qué fracción del total de B provino de la causa A.'
      },
      deep: [
        {
          id: 'prob-2-deep-1',
          kind: 'stats',
          badge: 'Probabilidad Condicional',
          title: 'Espacio muestral reducido en P(A | B) = P(A ∩ B) / P(B)',
          ariaLabel: 'Diagrama de Venn mostrando cómo condicionar en B reduce el universo al conjunto B',
          svg: svgStatsDiagram({
            w: 560, h: 230,
            header: 'Condicionar en B restringe el universo a B y mide qué porción de B está en A',
            render: () => [
              `<rect x="34" y="42" width="240" height="168" rx="10" fill="${PAL.surface}" stroke="${PAL.grid}"/>`,
              txt(50, 62, 'Ω', { size: 12, bold: true, color: PAL.muted }),
              `<circle cx="122" cy="128" r="52" fill="${PAL.primary}" fill-opacity="0.14" stroke="${PAL.primary}" stroke-width="2"/>`,
              `<circle cx="184" cy="128" r="52" fill="${PAL.cyan}" fill-opacity="0.28" stroke="${PAL.cyan}" stroke-width="2.6"/>`,
              txt(96, 130, 'A', { size: 13, bold: true, color: PAL.primary }),
              txt(210, 130, 'B', { size: 13, bold: true, color: PAL.cyan }),
              txt(153, 132, 'A∩B', { size: 10.5, bold: true, color: PAL.text }),
              `<rect x="294" y="42" width="240" height="168" rx="10" fill="${PAL.surface}" stroke="${PAL.grid}"/>`,
              txt(414, 70, 'Independencia vs. Mut. Excluyentes', { size: 10.8, bold: true, color: PAL.primaryDeep }),
              labelPill(414, 106, 'Indep.: P(A∩B) = P(A)·P(B)', { size: 10.5, color: PAL.success, bold: true, math: true }),
              labelPill(414, 144, 'Excluyentes: P(A∩B) = 0', { size: 10.5, color: PAL.danger, bold: true, math: true }),
              txt(414, 184, 'Dos eventos disjuntos con P>0', { size: 9.8, color: PAL.muted }),
              txt(414, 198, 'NUNCA son independientes', { size: 9.8, bold: true, color: PAL.danger })
            ].join('')
          }),
          caption: 'No confundas independencia con exclusión mutua: si A y B no pueden ocurrir juntos (A ∩ B = ∅), saber que ocurrió B garantiza que A no ocurrió (dependencia total).'
        }
      ]
    }),

    'prob-3': () => ({
      hero: {
        id: 'prob-3-hero',
        kind: 'cartesian',
        badge: 'Distribución Normal N(μ, σ²)',
        title: 'Campana de Gauss, Regla Empírica 68 % – 95 % – 99.7 % y puntaje Z',
        ariaLabel: 'Curva normal estándar con bandas sombreadas para 1, 2 y 3 desviaciones estándar cubriendo 68, 95 y 99.7 por ciento del área',
        svg: svgCartesianPlot({
          w: 560, h: 290,
          xRange: [-3.8, 3.8], yRange: [-0.04, 0.48],
          xTicks: [[-3, 'μ−3σ'], [-2, 'μ−2σ'], [-1, 'μ−1σ'], [0, 'μ (Z=0)'], [1, 'μ+1σ'], [2, 'μ+2σ'], [3, 'μ+3σ']],
          showTicks: false,
          xLabel: 'Z', yLabel: 'f(z)',
          areas: [
            { type: 'integral', fnTop: (z) => Math.exp(-0.5 * z * z) / Math.sqrt(2 * Math.PI), a: -3, b: 3, color: PAL.cyan, opacity: 0.14 },
            { type: 'integral', fnTop: (z) => Math.exp(-0.5 * z * z) / Math.sqrt(2 * Math.PI), a: -2, b: 2, color: PAL.primary, opacity: 0.18 },
            { type: 'integral', fnTop: (z) => Math.exp(-0.5 * z * z) / Math.sqrt(2 * Math.PI), a: -1, b: 1, color: PAL.primary, opacity: 0.28 }
          ],
          curves: [
            { fn: (z) => Math.exp(-0.5 * z * z) / Math.sqrt(2 * Math.PI), color: PAL.primary, width: 2.8 }
          ],
          segments: [
            { x1: 0, y1: 0, x2: 0, y2: 0.4, color: PAL.warning, width: 1.6, dashed: true }
          ],
          annotations: [
            { x: 0, y: 0.19, text: '68.3 % (±1σ)', color: PAL.primaryDeep },
            { x: 0, y: 0.08, text: '95.4 % (±2σ)', color: PAL.primary, size: 10 },
            { x: 2.35, y: 0.36, text: 'Z = (X − μ) / σ', color: PAL.warning },
            { x: -2.4, y: 0.36, text: '99.7 % en ±3σ', color: PAL.cyan }
          ]
        }),
        legend: [
          { color: PAL.primary, label: '68 % dentro de ±1σ · 95 % dentro de ±2σ' },
          { color: PAL.cyan, label: '99.7 % dentro de ±3σ · Área total = 1' }
        ],
        caption: 'En una variable continua la probabilidad es el área bajo la curva. Estandarizar mediante Z = (X − μ)/σ mapea cualquier distribución normal a la tabla universal N(0, 1).'
      },
      deep: [
        {
          id: 'prob-3-deep-1',
          kind: 'stats',
          badge: 'Modelo Binomial B(n, p)',
          title: 'Histograma discreto B(n = 8, p = 0.5) con esperanza E[X] = np = 4',
          ariaLabel: 'Gráfico de barras de la distribución binomial para n igual 8 y p igual 0.5 con esperanza centrada en 4',
          svg: svgStatsDiagram({
            w: 560, h: 245,
            header: 'P(X = k) = C(n, k) · pᵏ · (1 − p)ⁿ⁻ᵏ   |   E[X] = np   ·   σ = √(npq)',
            render: () => {
              const probs = [1, 8, 28, 56, 70, 56, 28, 8, 1].map((c) => c / 256);
              const x0 = 66; const baseY = 204; const barW = 42; const gap = 6; const scaleH = 440;
              const bars = probs.map((p, k) => {
                const bh = p * scaleH;
                const bx = x0 + k * (barW + gap);
                const isMean = k === 4;
                return [
                  `<rect x="${fmt(bx)}" y="${fmt(baseY - bh)}" width="${barW}" height="${fmt(bh)}" rx="4" fill="${isMean ? PAL.warning : PAL.primary}" fill-opacity="${isMean ? 0.78 : 0.48}" stroke="${isMean ? PAL.warning : PAL.primary}" stroke-width="1.5"/>`,
                  txt(bx + barW / 2, baseY + 16, String(k), { size: 10.5, bold: isMean, color: isMean ? PAL.warning : PAL.muted }),
                  bh > 24 ? txt(bx + barW / 2, baseY - bh - 6, `${(p * 100).toFixed(0)}%`, { size: 9.2, color: PAL.muted }) : ''
                ].join('');
              });
              return [
                `<line x1="48" y1="${baseY}" x2="516" y2="${baseY}" stroke="${PAL.muted}" stroke-width="1.5"/>`,
                ...bars,
                labelPill(280, 56, 'E[X] = n·p = 4  (centro de gravedad de las barras)', { size: 10.5, color: PAL.warning, bold: true })
              ].join('');
            }
          }),
          caption: 'La Binomial cuenta éxitos en n ensayos independientes con probabilidad fija p. Conforme n crece (np ≥ 5 y nq ≥ 5), sus barras adoptan la forma de la campana Normal.'
        }
      ]
    })
  };

  const SUPPORTED_TOPIC_IDS = Object.freeze(Object.keys(VISUAL_CATALOG));

  /* ========================================================================
     FALLBACK ELEGANTE PARA TEMAS FUTUROS
     ======================================================================== */
  function buildFallbackVisuals(topic, subj) {
    const tId = (topic && topic.id) || 'general';
    const title = (topic && topic.title) || 'Concepto Matemático';
    const subjName = (subj && subj.name) || 'Matemáticas';
    return {
      hero: {
        id: `${tId}-hero-fallback`,
        kind: 'cartesian',
        badge: subjName,
        title: `Mapa visual de ${title}`,
        ariaLabel: `Gráfica explicativa de referencia para ${title}`,
        svg: svgCartesianPlot({
          w: 560, h: 270,
          xRange: [-4, 4], yRange: [-3, 5],
          xStep: 1, yStep: 1,
          curves: [
            { fn: (x) => 0.35 * x * x - 1, color: PAL.primary, width: 2.7 },
            { fn: (x) => 0.7 * (x - 1) - 0.65, xMin: -1.5, xMax: 3.5, color: PAL.success, width: 2, dashed: true }
          ],
          points: [
            { x: 1, y: -0.65, color: PAL.warning, label: 'Punto de análisis', dx: 52, dy: 12 }
          ],
          annotations: [
            { x: -2.1, y: 3.8, text: title.slice(0, 38), color: PAL.primary }
          ]
        }),
        caption: `Representación visual de apoyo para ${title}. Abre el laboratorio interactivo para explorar parámetros y casos particulares.`
      },
      deep: [
        {
          id: `${tId}-deep-fallback`,
          kind: 'schema',
          badge: 'Ruta de Resolución',
          title: `Esquema metodológico de ${title}`,
          ariaLabel: `Esquema paso a paso para abordar ${title}`,
          svg: svgFlowSchema({
            w: 560, h: 210,
            header: 'Ciclo de comprensión y verificación matemática',
            nodes: [
              { id: 'f1', x: 20, y: 58, w: 156, h: 100, tone: 'primary', badge: '1. IDENTIFICAR', title: 'Datos y dominio', sub: 'Restricciones y forma' },
              { id: 'f2', x: 202, y: 58, w: 156, h: 100, tone: 'cyan', badge: '2. APLICAR', title: 'Método óptimo', sub: 'Transformación formal' },
              { id: 'f3', x: 384, y: 58, w: 156, h: 100, tone: 'success', badge: '3. VERIFICAR', title: 'Comprobar', sub: 'Sentido geométrico' }
            ],
            edges: [
              { from: 'f1', to: 'f2', primary: true },
              { from: 'f2', to: 'f3', primary: true }
            ]
          }),
          caption: 'Contrastar siempre el cálculo algebraico con la interpretación gráfica previene errores de signo, dominio y unidades.'
        }
      ]
    };
  }

  /* ========================================================================
     API PÚBLICA: getTopicVisuals, renderVisualFigure, renderHeroVisual, renderDeepVisuals
     ======================================================================== */
  function normalizeTopicArg(topic) {
    if (!topic) return { id: '', title: '' };
    if (typeof topic === 'string') return { id: topic, title: topic };
    return topic;
  }

  const topicVisualsCache = new Map();

  function clipText(str, maxLen) {
    const clean = latexToReadableUnicode(str);
    if (clean.length <= maxLen) return clean;
    return clean.slice(0, Math.max(0, maxLen - 1)).trimEnd() + '…';
  }

  function buildTopicMethodMapVisual(topic, subj) {
    const tId = (topic && topic.id) || 'tema';
    const title = (topic && topic.title) || 'Tema';
    const subjName = (subj && subj.name) || 'Matemáticas';
    const methods = (ns.getTopicMethods ? ns.getTopicMethods(topic) : (topic && (topic.methods || topic.solvingApproaches))) || [];
    const m1 = methods[0];
    const m2 = methods[1];
    const m3 = methods[2];
    const mistakes = (topic && topic.theory && Array.isArray(topic.theory.mistakes)) ? topic.theory.mistakes : [];
    const firstMistakeRaw = mistakes[0] ? (mistakes[0].title || mistakes[0].wrong || 'Verifica dominio y signos') : 'Verifica dominio y signos';
    const firstMistake = latexToReadableUnicode(firstMistakeRaw);

    const nodes = [
      {
        id: 'mm1',
        x: 16,
        y: 50,
        w: 204,
        h: 176,
        tone: 'primary',
        badge: m1 ? (m1.badge || 'FORMA 1') : '1. ANALIZAR',
        title: m1 ? m1.title : 'Identifica datos',
        sub: m1 ? (m1.when || 'Ruta directa') : 'Estructura y dominio',
        math: true
      },
      {
        id: 'mm2',
        x: 238,
        y: 50,
        w: 204,
        h: 176,
        tone: 'cyan',
        badge: m2 ? (m2.badge || 'FORMA 2') : '2. TRANSFORMAR',
        title: m2 ? m2.title : 'Aplica el método',
        sub: m2 ? (m2.when || 'Ruta alternativa') : 'Pasos justificados',
        math: true
      },
      {
        id: 'mm3',
        x: 460,
        y: 50,
        w: 204,
        h: 176,
        tone: m3 ? 'success' : 'warning',
        badge: m3 ? (m3.badge || 'FORMA 3') : '3. PREVENIR',
        title: m3 ? m3.title : 'Evita el error',
        sub: m3 ? (m3.when || 'Comprobación') : firstMistake,
        math: true
      }
    ];

    const extraCount = methods.length > 3 ? ` (+${methods.length - 3} más abajo)` : '';

    return {
      id: `${tId}-deep-methods-map`,
      kind: 'schema',
      badge: `Mapa de Métodos · ${subjName}`,
      title: `Rutas de resolución y punto crítico en ${title}`,
      ariaLabel: `Mapa visual de rutas de resolución para ${latexToReadableUnicode(title)}`,
      svg: svgFlowSchema({
        w: 680,
        h: 262,
        header: `Comparativa rápida de enfoques (${methods.length || 1} disponibles)${extraCount}`,
        nodes,
        edges: [
          { from: 'mm1', to: 'mm2', primary: true },
          { from: 'mm2', to: 'mm3', primary: true }
        ]
      }),
      caption: `Esquema comparativo de métodos para ${title}. Alerta frecuente: ${firstMistakeRaw}.`
    };
  }

  function getTopicVisuals(topic, subj) {
    const t = normalizeTopicArg(topic);
    const factory = t.id && VISUAL_CATALOG[t.id];
    if (typeof factory === 'function') {
      const cacheKey = `${t.id}:${hasKatex() ? 'K' : 'P'}`;
      if (topicVisualsCache.has(cacheKey)) {
        return topicVisualsCache.get(cacheKey);
      }
      const built = factory(t, subj);
      if (built && Array.isArray(built.deep)) {
        const hasMethodsMap = built.deep.some((d) => d && d.id && d.id.endsWith('-deep-methods-map'));
        if (!hasMethodsMap) {
          built.deep = built.deep.concat([buildTopicMethodMapVisual(t, subj)]);
        }
      }
      topicVisualsCache.set(cacheKey, built);
      return built;
    }
    return buildFallbackVisuals(t, subj);
  }

  function renderVisualFigure(spec, opts) {
    if (!spec || !spec.svg) return '';
    const o = opts || {};
    const variantClass = o.variantClass ? ` ${esc(o.variantClass)}` : '';
    const showLabButton = Boolean(o.showLabButton);
    const legendItems = Array.isArray(spec.legend) ? spec.legend : [];

    const renderRichOrEsc = (str) => {
      const s = String(str == null ? '' : str);
      if (ns.MathRenderer && typeof ns.MathRenderer.formatRichText === 'function') {
        return ns.MathRenderer.formatRichText(s);
      }
      return esc(latexToReadableUnicode(s));
    };

    const legendHtml = legendItems.length ? `
      <div class="theory-visual-legend" aria-label="Leyenda del diagrama">
        ${legendItems.map((item) => `
          <span class="theory-visual-legend-chip">
            <span class="theory-visual-swatch" style="background:${esc(item.color || PAL.primary)};" aria-hidden="true"></span>
            <span>${renderRichOrEsc(item.label)}</span>
          </span>
        `).join('')}
      </div>
    ` : '';

    const safeTitleAttr = escSafeAttr(spec.title || 'Visualización explicativa');
    const safeTitleHtml = renderRichOrEsc(spec.title || 'Visualización explicativa');

    return `
      <figure class="theory-visual-figure${variantClass}" data-visual-id="${esc(spec.id || 'visual')}" data-visual-kind="${esc(spec.kind || 'diagram')}">
        <div class="theory-visual-head">
          <div class="theory-visual-head-meta">
            <span class="theory-visual-badge">${renderRichOrEsc(spec.badge || 'Esquema visual')}</span>
            <strong class="theory-visual-title">${safeTitleHtml}</strong>
          </div>
          <div class="theory-visual-actions">
            <button type="button" class="btn btn-outline btn-sm theory-visual-zoom-btn" data-zoom-visual="true" aria-label="Ampliar figura: ${safeTitleAttr}">
              🔍 Ampliar
            </button>
            ${showLabButton ? `
              <button type="button" class="btn btn-outline btn-sm theory-visual-lab-btn" data-open-visual-lab="true">
                📈 Abrir laboratorio
              </button>
            ` : ''}
          </div>
        </div>
        <div class="theory-visual-svg-wrap" data-zoom-visual="true" role="button" tabindex="0" title="Toca para ampliar la figura" aria-label="Ampliar diagrama: ${safeTitleAttr}">
          ${spec.svg}
        </div>
        ${legendHtml}
        ${spec.caption ? `<figcaption class="theory-visual-caption">${renderRichOrEsc(spec.caption)}</figcaption>` : ''}
      </figure>
    `.trim();
  }

  function renderHeroVisual(topic, subj, opts) {
    const visuals = getTopicVisuals(topic, subj);
    if (!visuals || !visuals.hero) return '';
    const o = Object.assign({ showLabButton: true, variantClass: 'is-hero-visual' }, opts || {});
    return renderVisualFigure(visuals.hero, o);
  }

  function renderMethodsVisual(topic, subj, opts) {
    const visuals = getTopicVisuals(topic, subj);
    const list = visuals && Array.isArray(visuals.deep) ? visuals.deep : [];
    const target = list.find((d) => d && d.id && d.id.endsWith('-deep-methods-map')) || list[0];
    if (!target) return '';
    const o = Object.assign({ showLabButton: false, variantClass: 'is-methods-visual' }, opts || {});
    return renderVisualFigure(target, o);
  }

  function renderDeepVisuals(topic, subj, opts) {
    const visuals = getTopicVisuals(topic, subj);
    let list = visuals && Array.isArray(visuals.deep) ? visuals.deep : [];
    if (opts && opts.excludeMethodsMap && list.length > 1) {
      list = list.filter((d) => !(d && d.id && d.id.endsWith('-deep-methods-map')));
    }
    if (!list.length) return '';
    const o = Object.assign({ showLabButton: false, variantClass: 'is-deep-visual' }, opts || {});
    const figures = list.map((spec) => renderVisualFigure(spec, o)).filter(Boolean).join('\n');
    if (!figures) return '';
    return `<div class="theory-deep-visuals-grid" data-deep-visuals-count="${list.length}">\n${figures}\n</div>`;
  }

  ns.TheoryVisuals = {
    SUPPORTED_TOPIC_IDS,
    VISUAL_CATALOG,
    getTopicVisuals,
    renderVisualFigure,
    renderHeroVisual,
    renderMethodsVisual,
    renderDeepVisuals,
    builders: {
      svgCartesianPlot,
      svgNumberLine,
      svgFlowSchema,
      svgGeometryDiagram,
      svgUnitCircle,
      svgConicDiagram,
      svgVectorMatrixDiagram,
      svgStatsDiagram,
      svgCalcAdvancedDiagram
    }
  };
})(window.MatInteractiva);
