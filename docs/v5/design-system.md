# Sistema de Diseño Consolidado — MateTic v5 (`[DS-01]`..`[DS-15]`)

Este documento define los tokens, superficies, tipografía, espaciado, elevaciones, estados interactivos y reglas de uso implementados en `css/variables.css` y `css/v5-redesign.css`.

## 1. Paleta Cromática (`[DS-01]`, `[DS-02]`)
Se conserva la personalidad **menta, azul, índigo y morado**, refinada para claridad editorial y contraste WCAG AA (`≥ 4.5:1` en texto normal, `≥ 3:1` en componentes UI).

| Rol | Token | Claro | Oscuro (`[data-theme="dark"]` / `prefers-color-scheme`) |
|---|---|---|---|
| Primario (Índigo) | `--v5-accent` | `#4338ca` | `#818cf8` |
| Primario Hover | `--v5-accent-hover` | `#3730a3` | `#a5b4fc` |
| Acento Menta | `--v5-mint` | `#0d9488` | `#2dd4bf` |
| Acento Menta Suave | `--v5-mint-soft` | `rgba(13, 148, 136, 0.12)` | `rgba(45, 212, 191, 0.16)` |
| Acento Azul | `--v5-blue` | `#1d4ed8` | `#60a5fa` |
| Acento Morado (IA) | `--v5-violet` | `#6d28d9` | `#a78bfa` |
| Éxito | `--v5-success` | `#047857` | `#34d399` |
| Advertencia | `--v5-warning` | `#b45309` | `#fbbf24` |
| Error / Destructivo | `--v5-danger` | `#b91c1c` | `#f87171` |
| Información | `--v5-info` | `#0369a1` | `#38bdf8` |

## 2. Superficies (3 Niveles Diferenciados `[DS-03]`, `[DS-13]`)
- **Nivel 0 (Lienzo / Canvas):** `--v5-surface-canvas` (`#f3f6fb` claro / `#090e1a` oscuro)
- **Nivel 1 (Superficie Elevada / Tarjeta):** `--v5-surface-card` (`#ffffff` claro / `#111827` oscuro)
- **Nivel 2 (Superficie Sutil / Agrupación):** `--v5-surface-subtle` (`#e9eff7` claro / `#182235` oscuro)

## 3. Tipografía y Escala (`[DS-05]`, `[DS-06]`)
Máximo 2 familias de interfaz (`--font-sans` y `--font-mono`) + tipografía matemática dedicada (`--font-math` + KaTeX).
- `--v5-text-h1`: `clamp(1.35rem, 2vw + 0.85rem, 1.95rem)`
- `--v5-text-h2`: `clamp(1.1rem, 1.3vw + 0.75rem, 1.42rem)`
- `--v5-text-h3`: `clamp(0.98rem, 0.8vw + 0.75rem, 1.15rem)`
- `--v5-text-body`: `clamp(0.94rem, 0.3vw + 0.85rem, 1rem)` (`≥ 14px`)
- `--v5-text-label`: `0.8125rem` (`13px`)
- `--v5-text-aux`: `0.75rem` (`12px` mínimo `[RES-07]`)

## 4. Espaciado, Radios y Elevación (`[DS-07]`..`[DS-09]`)
- **Espaciado base 4/8 px:** `--v5-sp-1: 4px`, `--v5-sp-2: 8px`, `--v5-sp-3: 12px`, `--v5-sp-4: 16px`, `--v5-sp-5: 24px`, `--v5-sp-6: 32px`.
- **Radios (4 valores):** `--v5-r-sm: 8px`, `--v5-r-md: 12px`, `--v5-r-lg: 18px`, `--v5-r-pill: 9999px`.
- **Elevaciones (3 niveles):** `--v5-elev-1` (sutil), `--v5-elev-2` (tarjetas activas), `--v5-elev-3` (modales/hojas).

## 5. Estados Interactivos, Movimiento y Breakpoints (`[DS-10]`..`[DS-12]`)
- `hover`, `active` (`transform: translateY(1px)`), `disabled` (`opacity: 0.52; cursor: not-allowed`), `focus-visible` (`outline: 2.5px solid var(--v5-focus-color); outline-offset: 2px`), `.is-loading`.
- `@media (prefers-reduced-motion: reduce)` desactiva transiciones y animaciones no esenciales.
- **Breakpoints:** Móvil `≤ 767px` (compacto `320px`), Tablet `768px–1023px`, Escritorio `≥ 1024px` (amplio `≥ 1440px`).
