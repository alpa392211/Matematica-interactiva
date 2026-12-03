/* ==========================================================================
   MATETIC - Motor de Derivación Simbólica con AST y Pasos Didácticos
   Archivo: js/engine/symbolic-diff.js
   Sin dependencias externas. Construye AST, simplifica algebraicamente,
   deriva simbólicamente (potencia, producto, cociente, cadena, trig, exp,
   ln, logarítmica, implícita, orden superior) y calcula recta tangente y normal.
   ========================================================================== */

window.MatInteractiva = window.MatInteractiva || {};

(function (ns) {
  'use strict';

  const KNOWN_FUNCS = new Set([
    'sin', 'cos', 'tan', 'sec', 'csc', 'cot',
    'asin', 'acos', 'atan',
    'ln', 'log', 'exp', 'sqrt', 'cbrt', 'abs'
  ]);

  const FUNC_ALIASES = {
    sen: 'sin',
    tg: 'tan',
    ctg: 'cot',
    cotg: 'cot',
    cosec: 'csc',
    arcsen: 'asin',
    arcsin: 'asin',
    arccos: 'acos',
    arctg: 'atan',
    arctan: 'atan',
    raiz: 'sqrt'
  };

  /* ------------------------------------------------------------------------
     1. Normalización y Tokenizador para AST Simbólico
     ------------------------------------------------------------------------ */
  function normalizeForAst(raw) {
    let s = String(raw ?? '').trim();
    if (!s) throw new Error('Ingresa una expresión matemática válida.');
    if (ns.MathParser && typeof ns.MathParser.normalizeExpression === 'function') {
      s = ns.MathParser.normalizeExpression(s);
    } else {
      s = s
        .replace(/×|·/g, '*')
        .replace(/÷/g, '/')
        .replace(/−|–/g, '-')
        .replace(/(\d+(\.\d+)?)\s*(?=[a-zA-Z(])/g, '$1*')
        .replace(/\)\s*(?=[a-zA-Z0-9(])/g, ')*')
        .replace(/\b(x|y|t|u|a|b|pi|e)\s*\(/g, '$1*(');
    }
    // Asegurar normalización de funciones en español incluso tras multiplicación implícita
    s = s
      .replace(/(\d+(\.\d+)?)\s*(?=[a-zA-Z(])/g, '$1*')
      .replace(/\barcsen\b|\barcsin\b/gi, 'asin')
      .replace(/\barccos\b/gi, 'acos')
      .replace(/\barctg\b|\barctan\b/gi, 'atan')
      .replace(/\bsen\b/gi, 'sin')
      .replace(/\btg\b/gi, 'tan')
      .replace(/\bctg\b|\bcotg\b/gi, 'cot')
      .replace(/\bcosec\b/gi, 'csc')
      .replace(/\braiz\b/gi, 'sqrt');
    return s;
  }

  function tokenizeAst(expr) {
    const s = normalizeForAst(expr);
    const tokens = [];
    let i = 0;

    while (i < s.length) {
      const ch = s[i];
      if (/\s/.test(ch)) {
        i++;
        continue;
      }
      if (/[0-9.]/.test(ch)) {
        let buf = '';
        while (i < s.length && /[0-9.]/.test(s[i])) buf += s[i++];
        const val = Number(buf);
        if (!isFinite(val)) throw new Error(`Número inválido: ${buf}`);
        tokens.push({ type: 'NUM', value: val });
        continue;
      }
      if (/[a-zA-Z_]/.test(ch)) {
        let id = '';
        while (i < s.length && /[a-zA-Z0-9_]/.test(s[i])) id += s[i++];
        const rawLow = id.toLowerCase();
        const low = FUNC_ALIASES[rawLow] || rawLow;
        if (KNOWN_FUNCS.has(low)) {
          tokens.push({ type: 'FUNC', value: low });
        } else if (low === 'pi' || low === 'e') {
          tokens.push({ type: 'CONST', value: low });
        } else {
          tokens.push({ type: 'VAR', value: low });
        }
        continue;
      }
      if ('+-*/^()'.includes(ch)) {
        tokens.push({ type: 'OP', value: ch });
        i++;
        continue;
      }
      throw new Error(`Símbolo no reconocido en la expresión: "${ch}"`);
    }
    return tokens;
  }

  /* ------------------------------------------------------------------------
     2. Constructores AST y Parser Descendente Recursivo
     ------------------------------------------------------------------------ */
  const N = {
    num: (value) => ({ type: 'num', value: Object.is(value, -0) ? 0 : value }),
    v: (name) => ({ type: 'var', name }),
    c: (name) => ({ type: 'const', name }),
    neg: (arg) => ({ type: 'neg', arg }),
    add: (left, right) => ({ type: 'add', left, right }),
    sub: (left, right) => ({ type: 'sub', left, right }),
    mul: (left, right) => ({ type: 'mul', left, right }),
    div: (left, right) => ({ type: 'div', left, right }),
    pow: (base, exp) => ({ type: 'pow', base, exp }),
    fn: (name, arg) => ({ type: 'fn', name, arg })
  };

  function parseAst(expr) {
    const tokens = tokenizeAst(expr);
    if (!tokens.length) throw new Error('Expresión vacía.');
    let pos = 0;

    function peek() { return tokens[pos] || null; }
    function consume() { return tokens[pos++]; }

    function parseExpr() {
      let node = parseTerm();
      while (peek() && peek().type === 'OP' && (peek().value === '+' || peek().value === '-')) {
        const op = consume().value;
        const right = parseTerm();
        node = op === '+' ? N.add(node, right) : N.sub(node, right);
      }
      return node;
    }

    function parseTerm() {
      let node = parseUnary();
      while (peek()) {
        const t = peek();
        if (t.type === 'OP' && (t.value === '*' || t.value === '/')) {
          const op = consume().value;
          const right = parseUnary();
          node = op === '*' ? N.mul(node, right) : N.div(node, right);
        } else if (t.type === 'VAR' || t.type === 'CONST' || t.type === 'FUNC' || (t.type === 'OP' && t.value === '(')) {
          // Multiplicación implícita de respaldo
          const right = parseUnary();
          node = N.mul(node, right);
        } else {
          break;
        }
      }
      return node;
    }

    function parseUnary() {
      if (peek() && peek().type === 'OP' && peek().value === '+') {
        consume();
        return parseUnary();
      }
      if (peek() && peek().type === 'OP' && peek().value === '-') {
        consume();
        return N.neg(parseUnary());
      }
      return parsePower();
    }

    function parsePower() {
      let base = parsePrimary();
      if (peek() && peek().type === 'OP' && peek().value === '^') {
        consume();
        const exp = parseUnary();
        return N.pow(base, exp);
      }
      return base;
    }

    function parsePrimary() {
      const t = peek();
      if (!t) throw new Error('Expresión incompleta al final.');

      if (t.type === 'NUM') {
        consume();
        return N.num(t.value);
      }
      if (t.type === 'VAR') {
        consume();
        return N.v(t.value);
      }
      if (t.type === 'CONST') {
        consume();
        return N.c(t.value);
      }
      if (t.type === 'FUNC') {
        const fnName = consume().value;
        let arg;
        if (peek() && peek().type === 'OP' && peek().value === '(') {
          consume();
          arg = parseExpr();
          if (!peek() || peek().type !== 'OP' || peek().value !== ')') {
            throw new Error(`Falta paréntesis de cierre en ${fnName}(...).`);
          }
          consume();
        } else {
          arg = parseUnary();
        }
        return N.fn(fnName, arg);
      }
      if (t.type === 'OP' && t.value === '(') {
        consume();
        const inner = parseExpr();
        if (!peek() || peek().type !== 'OP' || peek().value !== ')') {
          throw new Error('Falta un paréntesis de cierre ")".');
        }
        consume();
        return inner;
      }
      throw new Error(`Token inesperado: "${t.value}"`);
    }

    const ast = parseExpr();
    if (pos < tokens.length) {
      throw new Error(`Símbolo sobrante en la expresión: "${tokens[pos].value}"`);
    }
    return ast;
  }

  /* ------------------------------------------------------------------------
     3. Predicados, Igualdad Estructural, Evaluación y Simplificación
     ------------------------------------------------------------------------ */
  function dependsOn(node, variable) {
    if (!node) return false;
    switch (node.type) {
      case 'num':
      case 'const':
        return false;
      case 'var':
        return node.name === variable;
      case 'neg':
      case 'fn':
        return dependsOn(node.arg, variable);
      case 'add':
      case 'sub':
      case 'mul':
      case 'div':
        return dependsOn(node.left, variable) || dependsOn(node.right, variable);
      case 'pow':
        return dependsOn(node.base, variable) || dependsOn(node.exp, variable);
      default:
        return false;
    }
  }

  function astEqual(a, b) {
    if (!a || !b || a.type !== b.type) return false;
    switch (a.type) {
      case 'num': return Math.abs(a.value - b.value) < 1e-12;
      case 'var':
      case 'const': return a.name === b.name;
      case 'neg': return astEqual(a.arg, b.arg);
      case 'fn': return a.name === b.name && astEqual(a.arg, b.arg);
      case 'add':
      case 'mul':
        return (astEqual(a.left, b.left) && astEqual(a.right, b.right)) ||
          (astEqual(a.left, b.right) && astEqual(a.right, b.left));
      case 'sub':
      case 'div':
        return astEqual(a.left, b.left) && astEqual(a.right, b.right);
      case 'pow':
        return astEqual(a.base, b.base) && astEqual(a.exp, b.exp);
      default:
        return false;
    }
  }

  function gcdInt(a, b) {
    a = Math.abs(Math.round(a));
    b = Math.abs(Math.round(b));
    while (b !== 0) {
      const t = b;
      b = a % b;
      a = t;
    }
    return a || 1;
  }

  function isIntVal(n) {
    return typeof n === 'number' && isFinite(n) && Math.abs(n - Math.round(n)) < 1e-10;
  }

  function formatCleanNum(n) {
    if (!isFinite(n)) return String(n);
    if (Math.abs(n) < 1e-12) return '0';
    if (isIntVal(n)) return String(Math.round(n));
    return String(Number(n.toFixed(6)));
  }

  function isZero(n) { return n.type === 'num' && Math.abs(n.value) < 1e-12; }
  function isOne(n) { return n.type === 'num' && Math.abs(n.value - 1) < 1e-12; }
  function isNegOne(n) { return n.type === 'num' && Math.abs(n.value + 1) < 1e-12; }

  function splitNumericFactor(node) {
    if (node.type === 'num') return { coef: node.value, rest: N.num(1) };
    if (node.type === 'neg') {
      const inner = splitNumericFactor(node.arg);
      return { coef: -inner.coef, rest: inner.rest };
    }
    if (node.type === 'mul' && node.left.type === 'num') {
      return { coef: node.left.value, rest: node.right };
    }
    if (node.type === 'mul' && node.right.type === 'num') {
      return { coef: node.right.value, rest: node.left };
    }
    return { coef: 1, rest: node };
  }

  function simplifyOnce(node) {
    if (!node) return node;

    switch (node.type) {
      case 'num':
      case 'var':
      case 'const':
        return node;

      case 'neg': {
        const a = simplifyOnce(node.arg);
        if (a.type === 'num') return N.num(-a.value);
        if (a.type === 'neg') return a.arg;
        if (a.type === 'mul' && a.left.type === 'num') {
          return simplifyOnce(N.mul(N.num(-a.left.value), a.right));
        }
        return N.neg(a);
      }

      case 'add': {
        const l = simplifyOnce(node.left);
        const r = simplifyOnce(node.right);
        if (isZero(l)) return r;
        if (isZero(r)) return l;
        if (l.type === 'num' && r.type === 'num') return N.num(l.value + r.value);
        if (r.type === 'neg') return simplifyOnce(N.sub(l, r.arg));
        if (r.type === 'num' && r.value < 0) return simplifyOnce(N.sub(l, N.num(-r.value)));
        if (r.type === 'mul' && r.left.type === 'num' && r.left.value < 0) {
          return simplifyOnce(N.sub(l, N.mul(N.num(-r.left.value), r.right)));
        }
        const fl = splitNumericFactor(l);
        const fr = splitNumericFactor(r);
        if (astEqual(fl.rest, fr.rest)) {
          return simplifyOnce(N.mul(N.num(fl.coef + fr.coef), fl.rest));
        }
        return N.add(l, r);
      }

      case 'sub': {
        const l = simplifyOnce(node.left);
        const r = simplifyOnce(node.right);
        if (isZero(r)) return l;
        if (isZero(l)) return simplifyOnce(N.neg(r));
        if (l.type === 'num' && r.type === 'num') return N.num(l.value - r.value);
        if (astEqual(l, r)) return N.num(0);
        if (r.type === 'neg') return simplifyOnce(N.add(l, r.arg));
        if (r.type === 'num' && r.value < 0) return simplifyOnce(N.add(l, N.num(-r.value)));
        if (r.type === 'mul' && r.left.type === 'num' && r.left.value < 0) {
          return simplifyOnce(N.add(l, N.mul(N.num(-r.left.value), r.right)));
        }
        const fl = splitNumericFactor(l);
        const fr = splitNumericFactor(r);
        if (astEqual(fl.rest, fr.rest)) {
          return simplifyOnce(N.mul(N.num(fl.coef - fr.coef), fl.rest));
        }
        return N.sub(l, r);
      }

      case 'mul': {
        let l = simplifyOnce(node.left);
        let r = simplifyOnce(node.right);
        if (isZero(l) || isZero(r)) return N.num(0);
        if (isOne(l)) return r;
        if (isOne(r)) return l;
        if (isNegOne(l)) return simplifyOnce(N.neg(r));
        if (isNegOne(r)) return simplifyOnce(N.neg(l));
        if (l.type === 'num' && r.type === 'num') return N.num(l.value * r.value);

        // Colocar el coeficiente numérico siempre a la izquierda
        if (r.type === 'num' && l.type !== 'num') {
          const tmp = l; l = r; r = tmp;
        }
        // Negaciones en multiplicación
        if (l.type === 'neg' && r.type === 'neg') {
          return simplifyOnce(N.mul(l.arg, r.arg));
        }
        if (l.type === 'neg') {
          return simplifyOnce(N.neg(N.mul(l.arg, r)));
        }
        if (r.type === 'neg') {
          return simplifyOnce(N.neg(N.mul(l, r.arg)));
        }

        // Combinar coeficientes: c1 * (c2 * u) => (c1*c2) * u
        if (l.type === 'num' && r.type === 'mul' && r.left.type === 'num') {
          return simplifyOnce(N.mul(N.num(l.value * r.left.value), r.right));
        }
        if (l.type === 'mul' && l.left.type === 'num' && r.type === 'mul' && r.left.type === 'num') {
          return simplifyOnce(N.mul(N.num(l.left.value * r.left.value), N.mul(l.right, r.right)));
        }
        if (l.type === 'mul' && l.left.type === 'num') {
          return simplifyOnce(N.mul(l.left, N.mul(l.right, r)));
        }
        if (r.type === 'mul' && r.left.type === 'num') {
          return simplifyOnce(N.mul(r.left, N.mul(l, r.right)));
        }

        // a * (b / c) -> (a * b) / c cuando simplifica
        if (r.type === 'div' && l.type === 'num' && r.right.type === 'num') {
          const num = l.value;
          const den = r.right.value;
          if (isIntVal(num) && isIntVal(den) && Math.abs(den) > 0) {
            const g = gcdInt(num, den);
            if (g > 1) {
              return simplifyOnce(N.div(N.mul(N.num(num / g), r.left), N.num(den / g)));
            }
          }
        }
        if (l.type === 'div' && isOne(l.left)) {
          return simplifyOnce(N.div(r, l.right));
        }
        if (r.type === 'div' && isOne(r.left)) {
          return simplifyOnce(N.div(l, r.right));
        }

        // Misma base: u * u -> u^2, u^a * u^b -> u^(a+b)
        if (astEqual(l, r)) {
          return simplifyOnce(N.pow(l, N.num(2)));
        }
        if (l.type === 'pow' && astEqual(l.base, r) && l.exp.type === 'num') {
          return simplifyOnce(N.pow(l.base, N.num(l.exp.value + 1)));
        }
        if (r.type === 'pow' && astEqual(r.base, l) && r.exp.type === 'num') {
          return simplifyOnce(N.pow(r.base, N.num(r.exp.value + 1)));
        }
        if (l.type === 'pow' && r.type === 'pow' && astEqual(l.base, r.base) && l.exp.type === 'num' && r.exp.type === 'num') {
          return simplifyOnce(N.pow(l.base, N.num(l.exp.value + r.exp.value)));
        }

        return N.mul(l, r);
      }

      case 'div': {
        const l = simplifyOnce(node.left);
        const r = simplifyOnce(node.right);
        if (isZero(l)) return N.num(0);
        if (isOne(r)) return l;
        if (isNegOne(r)) return simplifyOnce(N.neg(l));
        if (astEqual(l, r)) return N.num(1);
        if (l.type === 'num' && r.type === 'num' && Math.abs(r.value) > 1e-12) {
          if (isIntVal(l.value) && isIntVal(r.value)) {
            let num = Math.round(l.value);
            let den = Math.round(r.value);
            if (den < 0) { num = -num; den = -den; }
            const g = gcdInt(num, den);
            num /= g;
            den /= g;
            return den === 1 ? N.num(num) : N.div(N.num(num), N.num(den));
          }
          return N.num(l.value / r.value);
        }
        if (l.type === 'mul' && l.left.type === 'num' && r.type === 'num' && isIntVal(l.left.value) && isIntVal(r.value)) {
          let num = Math.round(l.left.value);
          let den = Math.round(r.value);
          if (den < 0) { num = -num; den = -den; }
          const g = gcdInt(num, den);
          if (g > 1 || den === 1) {
            const newL = N.mul(N.num(num / g), l.right);
            return den / g === 1 ? simplifyOnce(newL) : simplifyOnce(N.div(newL, N.num(den / g)));
          }
        }
        if (l.type === 'mul' && l.left.type === 'num' && r.type === 'mul' && r.left.type === 'num' && isIntVal(l.left.value) && isIntVal(r.left.value)) {
          const g = gcdInt(l.left.value, r.left.value);
          if (g > 1) {
            return simplifyOnce(N.div(N.mul(N.num(l.left.value / g), l.right), N.mul(N.num(r.left.value / g), r.right)));
          }
        }
        return N.div(l, r);
      }

      case 'pow': {
        const b = simplifyOnce(node.base);
        const e = simplifyOnce(node.exp);
        if (isZero(e)) return N.num(1);
        if (isOne(e)) return b;
        if (isZero(b)) return N.num(0);
        if (isOne(b)) return N.num(1);
        if (b.type === 'num' && e.type === 'num' && isIntVal(e.value) && e.value >= 0 && e.value <= 8) {
          return N.num(Math.pow(b.value, e.value));
        }
        if (b.type === 'pow' && b.exp.type === 'num' && e.type === 'num') {
          return simplifyOnce(N.pow(b.base, N.num(b.exp.value * e.value)));
        }
        if (b.type === 'const' && b.name === 'e' && e.type === 'fn' && e.name === 'ln') {
          return e.arg;
        }
        return N.pow(b, e);
      }

      case 'fn': {
        const a = simplifyOnce(node.arg);
        if (node.name === 'ln' && a.type === 'const' && a.name === 'e') return N.num(1);
        if (node.name === 'ln' && isOne(a)) return N.num(0);
        if (node.name === 'exp' && isZero(a)) return N.num(1);
        if (node.name === 'sqrt' && a.type === 'num' && a.value >= 0) {
          const sq = Math.sqrt(a.value);
          if (isIntVal(sq)) return N.num(sq);
        }
        return N.fn(node.name, a);
      }

      default:
        return node;
    }
  }

  function simplify(node) {
    let cur = node;
    for (let i = 0; i < 6; i++) {
      const next = simplifyOnce(cur);
      if (astEqual(cur, next)) return next;
      cur = next;
    }
    return cur;
  }

  function evaluateAst(node, vars = {}) {
    switch (node.type) {
      case 'num': return node.value;
      case 'const': return node.name === 'pi' ? Math.PI : Math.E;
      case 'var': {
        if (Object.prototype.hasOwnProperty.call(vars, node.name)) return vars[node.name];
        return NaN;
      }
      case 'neg': return -evaluateAst(node.arg, vars);
      case 'add': return evaluateAst(node.left, vars) + evaluateAst(node.right, vars);
      case 'sub': return evaluateAst(node.left, vars) - evaluateAst(node.right, vars);
      case 'mul': return evaluateAst(node.left, vars) * evaluateAst(node.right, vars);
      case 'div': {
        const d = evaluateAst(node.right, vars);
        if (Math.abs(d) < 1e-14) return NaN;
        return evaluateAst(node.left, vars) / d;
      }
      case 'pow': {
        const bv = evaluateAst(node.base, vars);
        const ev = evaluateAst(node.exp, vars);
        if (bv < 0 && !isIntVal(ev)) {
          // Raíz impar como x^(1/3)
          if (Math.abs(ev * 3 - Math.round(ev * 3)) < 1e-9) {
            return -Math.pow(-bv, ev);
          }
          return NaN;
        }
        return Math.pow(bv, ev);
      }
      case 'fn': {
        const v = evaluateAst(node.arg, vars);
        switch (node.name) {
          case 'sin': return Math.sin(v);
          case 'cos': return Math.cos(v);
          case 'tan': return Math.tan(v);
          case 'sec': return 1 / Math.cos(v);
          case 'csc': return 1 / Math.sin(v);
          case 'cot': return 1 / Math.tan(v);
          case 'asin': return Math.asin(v);
          case 'acos': return Math.acos(v);
          case 'atan': return Math.atan(v);
          case 'ln': return Math.log(v);
          case 'log': return Math.log10(v);
          case 'exp': return Math.exp(v);
          case 'sqrt': return Math.sqrt(v);
          case 'cbrt': return Math.cbrt(v);
          case 'abs': return Math.abs(v);
          default: return NaN;
        }
      }
      default:
        return NaN;
    }
  }

  /* ------------------------------------------------------------------------
     4. Serializadores: AST -> LaTeX y AST -> CAS String
     ------------------------------------------------------------------------ */
  function precedence(node) {
    if (!node) return 100;
    switch (node.type) {
      case 'add':
      case 'sub': return 10;
      case 'neg': return 15;
      case 'mul':
      case 'div': return 20;
      case 'pow': return 30;
      default: return 40;
    }
  }

  function isSimpleAtom(node) {
    return node.type === 'var' || node.type === 'const' || (node.type === 'num' && node.value >= 0);
  }

  function toLatex(node, parentPrec = 0) {
    if (!node) return '';
    const p = precedence(node);
    let out = '';

    switch (node.type) {
      case 'num':
        out = formatCleanNum(node.value);
        break;
      case 'var':
        out = node.name;
        break;
      case 'const':
        out = node.name === 'pi' ? '\\pi' : 'e';
        break;
      case 'neg': {
        const inner = toLatex(node.arg, 16);
        out = (node.arg.type === 'add' || node.arg.type === 'sub')
          ? `-\\left(${toLatex(node.arg, 0)}\\right)`
          : `-${inner}`;
        break;
      }
      case 'add':
        out = `${toLatex(node.left, 10)} + ${toLatex(node.right, 10)}`;
        break;
      case 'sub': {
        const rightNeedsParen = node.right.type === 'add' || node.right.type === 'sub';
        const rStr = rightNeedsParen
          ? `\\left(${toLatex(node.right, 0)}\\right)`
          : toLatex(node.right, 11);
        out = `${toLatex(node.left, 10)} - ${rStr}`;
        break;
      }
      case 'mul': {
        const l = node.left;
        const r = node.right;
        const lStr = (l.type === 'add' || l.type === 'sub')
          ? `\\left(${toLatex(l, 0)}\\right)`
          : toLatex(l, 20);
        const rStr = (r.type === 'add' || r.type === 'sub')
          ? `\\left(${toLatex(r, 0)}\\right)`
          : toLatex(r, 20);

        const omitDot =
          (l.type === 'num' && (r.type === 'var' || r.type === 'const' || r.type === 'fn' || r.type === 'pow' || r.type === 'add' || r.type === 'sub')) ||
          (l.type === 'var' && (r.type === 'fn' || r.type === 'add' || r.type === 'sub')) ||
          ((l.type === 'add' || l.type === 'sub') && (r.type === 'add' || r.type === 'sub'));

        if (r.type === 'num' || (l.type === 'pow' && r.type === 'pow') || (l.type === 'fn' && r.type === 'fn')) {
          out = `${lStr} \\cdot ${rStr}`;
        } else {
          out = omitDot ? `${lStr}${rStr}` : `${lStr} \\cdot ${rStr}`;
        }
        break;
      }
      case 'div':
        out = `\\frac{${toLatex(node.left, 0)}}{${toLatex(node.right, 0)}}`;
        break;
      case 'pow': {
        const b = node.base;
        const baseNeedsParen = !(b.type === 'var' || b.type === 'const' || (b.type === 'num' && b.value >= 0));
        const bStr = baseNeedsParen ? `\\left(${toLatex(b, 0)}\\right)` : toLatex(b, 30);
        const eStr = toLatex(node.exp, 0);
        out = `${bStr}^{${eStr}}`;
        break;
      }
      case 'fn': {
        const argLatex = toLatex(node.arg, 0);
        if (node.name === 'sqrt') {
          out = `\\sqrt{${argLatex}}`;
        } else if (node.name === 'cbrt') {
          out = `\\sqrt[3]{${argLatex}}`;
        } else if (node.name === 'abs') {
          out = `\\left|${argLatex}\\right|`;
        } else if (node.name === 'exp') {
          out = `e^{${argLatex}}`;
        } else {
          const fnMap = {
            sin: '\\sin', cos: '\\cos', tan: '\\tan',
            sec: '\\sec', csc: '\\csc', cot: '\\cot',
            asin: '\\arcsin', acos: '\\arccos', atan: '\\arctan',
            ln: '\\ln', log: '\\log_{10}'
          };
          const fnTex = fnMap[node.name] || `\\operatorname{${node.name}}`;
          out = isSimpleAtom(node.arg) ? `${fnTex}(${argLatex})` : `${fnTex}\\left(${argLatex}\\right)`;
        }
        break;
      }
      default:
        out = '';
    }

    if (p < parentPrec) {
      return `\\left(${out}\\right)`;
    }
    return out;
  }

  function toCasString(node, parentPrec = 0) {
    if (!node) return '';
    const p = precedence(node);
    let out = '';

    switch (node.type) {
      case 'num':
        out = formatCleanNum(node.value);
        break;
      case 'var':
      case 'const':
        out = node.name;
        break;
      case 'neg':
        out = (node.arg.type === 'add' || node.arg.type === 'sub')
          ? `-(${toCasString(node.arg, 0)})`
          : `-${toCasString(node.arg, 16)}`;
        break;
      case 'add':
        out = `${toCasString(node.left, 10)} + ${toCasString(node.right, 10)}`;
        break;
      case 'sub': {
        const rStr = (node.right.type === 'add' || node.right.type === 'sub')
          ? `(${toCasString(node.right, 0)})`
          : toCasString(node.right, 11);
        out = `${toCasString(node.left, 10)} - ${rStr}`;
        break;
      }
      case 'mul':
        out = `${toCasString(node.left, 20)}*${toCasString(node.right, 20)}`;
        break;
      case 'div':
        out = `(${toCasString(node.left, 20)})/(${toCasString(node.right, 21)})`;
        break;
      case 'pow': {
        const baseNeed = !(node.base.type === 'var' || node.base.type === 'const' || (node.base.type === 'num' && node.base.value >= 0));
        const expNeed = !(node.exp.type === 'var' || node.exp.type === 'const' || (node.exp.type === 'num' && node.exp.value >= 0));
        const bStr = baseNeed ? `(${toCasString(node.base, 0)})` : toCasString(node.base, 30);
        const eStr = expNeed ? `(${toCasString(node.exp, 0)})` : toCasString(node.exp, 30);
        out = `${bStr}^${eStr}`;
        break;
      }
      case 'fn':
        out = `${node.name}(${toCasString(node.arg, 0)})`;
        break;
      default:
        out = '';
    }

    return p < parentPrec ? `(${out})` : out;
  }

  /* ------------------------------------------------------------------------
     5. Motor de Derivación Simbólica + Registro Didáctico de Reglas
     ------------------------------------------------------------------------ */
  function diffAst(node, v = 'x', rulesLog = []) {
    if (!dependsOn(node, v)) {
      return N.num(0);
    }

    switch (node.type) {
      case 'var':
        return N.num(node.name === v ? 1 : 0);

      case 'neg':
        return N.neg(diffAst(node.arg, v, rulesLog));

      case 'add': {
        rulesLog.push({
          rule: 'Linealidad (suma)',
          detail: `Separamos la derivada término a término: $\\frac{d}{d${v}}[u + w] = u' + w'$.`
        });
        return N.add(diffAst(node.left, v, rulesLog), diffAst(node.right, v, rulesLog));
      }

      case 'sub': {
        rulesLog.push({
          rule: 'Linealidad (resta)',
          detail: `Separamos la derivada término a término: $\\frac{d}{d${v}}[u - w] = u' - w'$.`
        });
        return N.sub(diffAst(node.left, v, rulesLog), diffAst(node.right, v, rulesLog));
      }

      case 'mul': {
        const lDep = dependsOn(node.left, v);
        const rDep = dependsOn(node.right, v);
        if (!lDep) {
          rulesLog.push({
            rule: 'Factor constante',
            detail: `Sacamos la constante $${toLatex(node.left)}$ fuera de la derivada.`
          });
          return N.mul(node.left, diffAst(node.right, v, rulesLog));
        }
        if (!rDep) {
          rulesLog.push({
            rule: 'Factor constante',
            detail: `Sacamos la constante $${toLatex(node.right)}$ fuera de la derivada.`
          });
          return N.mul(node.right, diffAst(node.left, v, rulesLog));
        }
        const du = diffAst(node.left, v, rulesLog);
        const dv = diffAst(node.right, v, rulesLog);
        rulesLog.push({
          rule: 'Regla del Producto',
          detail: `Aplicamos $(u \\cdot w)' = u'w + uw'$ con $u = ${toLatex(node.left)}$ y $w = ${toLatex(node.right)}$.`
        });
        return N.add(N.mul(du, node.right), N.mul(node.left, dv));
      }

      case 'div': {
        const lDep = dependsOn(node.left, v);
        const rDep = dependsOn(node.right, v);
        if (!rDep) {
          rulesLog.push({
            rule: 'División por constante',
            detail: `Mantenemos el denominador constante $${toLatex(node.right)}$ y derivamos el numerador.`
          });
          return N.div(diffAst(node.left, v, rulesLog), node.right);
        }
        const du = lDep ? diffAst(node.left, v, rulesLog) : N.num(0);
        const dv = diffAst(node.right, v, rulesLog);
        rulesLog.push({
          rule: 'Regla del Cociente',
          detail: `Aplicamos $\\left(\\frac{u}{w}\\right)' = \\frac{u'w - uw'}{w^2}$ con $u = ${toLatex(node.left)}$ y $w = ${toLatex(node.right)}$.`
        });
        return N.div(
          N.sub(N.mul(du, node.right), N.mul(node.left, dv)),
          N.pow(node.right, N.num(2))
        );
      }

      case 'pow': {
        const b = node.base;
        const e = node.exp;
        const bDep = dependsOn(b, v);
        const eDep = dependsOn(e, v);

        // Caso 1: u(x)^c -> Regla de la potencia (+ cadena)
        if (bDep && !eDep) {
          const db = diffAst(b, v, rulesLog);
          const isChain = !(b.type === 'var' && b.name === v);
          rulesLog.push({
            rule: isChain ? 'Regla de la Potencia y Cadena' : 'Regla de la Potencia',
            detail: isChain
              ? `Aplicamos $\\frac{d}{d${v}}[u^n] = n u^{n-1} u'$ con $u = ${toLatex(b)}$ y $n = ${toLatex(e)}$.`
              : `Aplicamos $\\frac{d}{d${v}}[${v}^n] = n${v}^{n-1}$ con $n = ${toLatex(e)}$.`
          });
          return N.mul(N.mul(e, N.pow(b, N.sub(e, N.num(1)))), db);
        }

        // Caso 2: c^g(x) -> Exponencial
        if (!bDep && eDep) {
          const de = diffAst(e, v, rulesLog);
          if (b.type === 'const' && b.name === 'e') {
            rulesLog.push({
              rule: 'Derivada Exponencial Natural',
              detail: `Aplicamos $\\frac{d}{d${v}}[e^u] = e^u \\cdot u'$ con $u = ${toLatex(e)}$.`
            });
            return N.mul(N.pow(b, e), de);
          }
          rulesLog.push({
            rule: 'Derivada Exponencial General',
            detail: `Aplicamos $\\frac{d}{d${v}}[a^u] = a^u \\ln(a) \\cdot u'$ con $a = ${toLatex(b)}$ y $u = ${toLatex(e)}$.`
          });
          return N.mul(N.mul(N.pow(b, e), N.fn('ln', b)), de);
        }

        // Caso 3: u(x)^v(x) -> Derivación logarítmica
        if (bDep && eDep) {
          const db = diffAst(b, v, rulesLog);
          const de = diffAst(e, v, rulesLog);
          rulesLog.push({
            rule: 'Derivación Logarítmica ($u^w$)',
            detail: `Para base y exponente variables usamos $(u^w)' = u^w\\left(w'\\ln(u) + w\\frac{u'}{u}\\right)$ con $u = ${toLatex(b)}$ y $w = ${toLatex(e)}$.`
          });
          return N.mul(
            N.pow(b, e),
            N.add(N.mul(de, N.fn('ln', b)), N.mul(e, N.div(db, b)))
          );
        }

        return N.num(0);
      }

      case 'fn': {
        const u = node.arg;
        const du = diffAst(u, v, rulesLog);
        const isChain = !(u.type === 'var' && u.name === v);
        const chainSuffix = isChain ? ` y multiplicamos por $u' = ${toLatex(simplify(du))}$ (Regla de la Cadena)` : '';

        let outer;
        switch (node.name) {
          case 'sin':
            rulesLog.push({ rule: 'Derivada del seno', detail: `Usamos $(\\sin u)' = \\cos(u)\\cdot u'$${chainSuffix}.` });
            outer = N.fn('cos', u);
            break;
          case 'cos':
            rulesLog.push({ rule: 'Derivada del coseno', detail: `Usamos $(\\cos u)' = -\\sin(u)\\cdot u'$${chainSuffix}.` });
            outer = N.neg(N.fn('sin', u));
            break;
          case 'tan':
            rulesLog.push({ rule: 'Derivada de la tangente', detail: `Usamos $(\\tan u)' = \\sec^2(u)\\cdot u'$${chainSuffix}.` });
            outer = N.pow(N.fn('sec', u), N.num(2));
            break;
          case 'sec':
            rulesLog.push({ rule: 'Derivada de la secante', detail: `Usamos $(\\sec u)' = \\sec(u)\\tan(u)\\cdot u'$${chainSuffix}.` });
            outer = N.mul(N.fn('sec', u), N.fn('tan', u));
            break;
          case 'csc':
            rulesLog.push({ rule: 'Derivada de la cosecante', detail: `Usamos $(\\csc u)' = -\\csc(u)\\cot(u)\\cdot u'$${chainSuffix}.` });
            outer = N.neg(N.mul(N.fn('csc', u), N.fn('cot', u)));
            break;
          case 'cot':
            rulesLog.push({ rule: 'Derivada de la cotangente', detail: `Usamos $(\\cot u)' = -\\csc^2(u)\\cdot u'$${chainSuffix}.` });
            outer = N.neg(N.pow(N.fn('csc', u), N.num(2)));
            break;
          case 'asin':
            rulesLog.push({ rule: 'Derivada de arcoseno', detail: `Usamos $(\\arcsin u)' = \\frac{u'}{\\sqrt{1 - u^2}}$${chainSuffix}.` });
            outer = N.div(N.num(1), N.fn('sqrt', N.sub(N.num(1), N.pow(u, N.num(2)))));
            break;
          case 'acos':
            rulesLog.push({ rule: 'Derivada de arcocoseno', detail: `Usamos $(\\arccos u)' = \\frac{-u'}{\\sqrt{1 - u^2}}$${chainSuffix}.` });
            outer = N.div(N.num(-1), N.fn('sqrt', N.sub(N.num(1), N.pow(u, N.num(2)))));
            break;
          case 'atan':
            rulesLog.push({ rule: 'Derivada de arcotangente', detail: `Usamos $(\\arctan u)' = \\frac{u'}{1 + u^2}$${chainSuffix}.` });
            outer = N.div(N.num(1), N.add(N.num(1), N.pow(u, N.num(2))));
            break;
          case 'ln':
            rulesLog.push({ rule: 'Derivada del logaritmo natural', detail: `Usamos $(\\ln u)' = \\frac{u'}{u}$${chainSuffix}.` });
            outer = N.div(N.num(1), u);
            break;
          case 'log':
            rulesLog.push({ rule: 'Derivada de logaritmo base 10', detail: `Usamos $(\\log_{10} u)' = \\frac{u'}{u \\ln(10)}$${chainSuffix}.` });
            outer = N.div(N.num(1), N.mul(u, N.fn('ln', N.num(10))));
            break;
          case 'exp':
            rulesLog.push({ rule: 'Derivada exponencial', detail: `Usamos $(e^u)' = e^u \\cdot u'$${chainSuffix}.` });
            outer = N.fn('exp', u);
            break;
          case 'sqrt':
            rulesLog.push({ rule: 'Derivada de raíz cuadrada', detail: `Usamos $(\\sqrt{u})' = \\frac{u'}{2\\sqrt{u}}$${chainSuffix}.` });
            outer = N.div(N.num(1), N.mul(N.num(2), N.fn('sqrt', u)));
            break;
          case 'cbrt':
            rulesLog.push({ rule: 'Derivada de raíz cúbica', detail: `Usamos $(\\sqrt[3]{u})' = \\frac{u'}{3\\left(\\sqrt[3]{u}\\right)^2}$${chainSuffix}.` });
            outer = N.div(N.num(1), N.mul(N.num(3), N.pow(N.fn('cbrt', u), N.num(2))));
            break;
          case 'abs':
            rulesLog.push({ rule: 'Derivada del valor absoluto', detail: `Usamos $(|u|)' = \\frac{u}{|u|} \\cdot u'$ (para $u \\neq 0$).` });
            outer = N.div(u, N.fn('abs', u));
            break;
          default:
            throw new Error(`Función no soportada para derivación simbólica: ${node.name}`);
        }
        return N.mul(outer, du);
      }

      default:
        return N.num(0);
    }
  }

  function dedupeRules(rulesLog) {
    const seen = new Set();
    const out = [];
    for (const item of rulesLog) {
      const key = `${item.rule}|${item.detail}`;
      if (!seen.has(key)) {
        seen.add(key);
        out.push(item);
      }
    }
    return out;
  }

  /* ------------------------------------------------------------------------
     6. Solucionadores Simbólicos de Alto Nivel
     ------------------------------------------------------------------------ */
  function differentiateWithSteps(exprStr, variable = 'x', x0Opt = null) {
    const ast = simplify(parseAst(exprStr));
    const origLatex = toLatex(ast);
    const rulesLog = [];
    const rawDeriv = diffAst(ast, variable, rulesLog);
    const simpDeriv = simplify(rawDeriv);
    const rawLatex = toLatex(rawDeriv);
    const derivLatex = toLatex(simpDeriv);
    const derivCas = toCasString(simpDeriv);
    const uniqueRules = dedupeRules(rulesLog);

    const steps = [
      {
        title: `Identificación de la función respecto a $${variable}$`,
        math: `f(${variable}) = ${origLatex}`,
        reason: `Analizamos la estructura algebraica y las operaciones exteriores para elegir las reglas de derivación.`
      }
    ];

    if (uniqueRules.length) {
      const summaryNames = [...new Set(uniqueRules.map((r) => r.rule))].join(', ');
      steps.push({
        title: `Aplicación de reglas simbólicas (${summaryNames})`,
        math: `\\frac{d}{d${variable}}\\left[${origLatex}\\right] = ${rawLatex}`,
        reason: uniqueRules.slice(0, 3).map((r) => r.detail).join(' ')
      });
    } else {
      steps.push({
        title: 'Aplicación de la regla de la constante',
        math: `\\frac{d}{d${variable}}\\left[${origLatex}\\right] = 0`,
        reason: `La expresión no depende de $${variable}$, por lo que su tasa de cambio es $0$.`
      });
    }

    steps.push({
      title: 'Simplificación algebraica de la derivada simbólica',
      math: `f'(${variable}) = ${derivLatex}`,
      reason: `Reducimos factores constantes, signos y potencias para obtener la expresión final limpia de $f'(${variable})$.`
    });

    let evalLine = '';
    if (x0Opt !== null && x0Opt !== undefined && String(x0Opt).trim() !== '') {
      const xVal = Number(x0Opt);
      if (isFinite(xVal)) {
        const val = evaluateAst(simpDeriv, { [variable]: xVal });
        if (isFinite(val)) {
          const cleanV = formatCleanNum(val);
          steps.push({
            title: `Evaluación exacta en $${variable}_0 = ${formatCleanNum(xVal)}$`,
            math: `f'(${formatCleanNum(xVal)}) = ${cleanV}`,
            reason: `Sustituimos $${variable} = ${formatCleanNum(xVal)}$ directamente en la derivada simbólica $f'(${variable})$.`
          });
          evalLine = `, \\quad f'(${formatCleanNum(xVal)}) = ${cleanV}`;
        }
      }
    }

    return {
      problemTitle: `Derivada simbólica de $f(${variable}) = ${origLatex}$`,
      problemMath: `\\frac{d}{d${variable}}\\left(${origLatex}\\right)`,
      steps,
      derivativeAst: simpDeriv,
      derivativeLatex: derivLatex,
      derivativeCas: derivCas,
      finalAnswer: derivCas,
      finalMath: `f'(${variable}) = ${derivLatex}${evalLine}`
    };
  }

  function expandLogAst(node) {
    if (node.type === 'pow') {
      return N.mul(node.exp, N.fn('ln', node.base));
    }
    if (node.type === 'mul') {
      return N.add(expandLogAst(node.left), expandLogAst(node.right));
    }
    if (node.type === 'div') {
      return N.sub(expandLogAst(node.left), expandLogAst(node.right));
    }
    return N.fn('ln', node);
  }

  function differentiateLogarithmic(exprStr, variable = 'x') {
    const ast = simplify(parseAst(exprStr));
    const origLatex = toLatex(ast);
    const expandedLn = simplify(expandLogAst(ast));
    const expandedLnLatex = toLatex(expandedLn);

    const rulesLog = [];
    const dLn = simplify(diffAst(expandedLn, variable, rulesLog));
    const dLnLatex = toLatex(dLn);

    const finalDeriv = simplify(N.mul(ast, dLn));
    const finalLatex = toLatex(finalDeriv);
    const finalCas = toCasString(finalDeriv);

    const steps = [
      {
        title: 'Tomamos logaritmo natural en ambos miembros',
        math: `y = ${origLatex} \\implies \\ln(y) = \\ln\\left(${origLatex}\\right)`,
        reason: 'La derivación logarítmica convierte exponentes variables y productos/cocientes largos en sumas y multiplicaciones simples.'
      },
      {
        title: 'Expandimos aplicando las leyes de los logaritmos',
        math: `\\ln(y) = ${expandedLnLatex}`,
        reason: 'Usamos $\\ln(u^w) = w\\ln(u)$, $\\ln(u \\cdot w) = \\ln u + \\ln w$ y $\\ln(u/w) = \\ln u - \\ln w$.'
      },
      {
        title: `Derivamos implícitamente respecto a $${variable}$`,
        math: `\\frac{y'}{y} = \\frac{d}{d${variable}}\\left[${expandedLnLatex}\\right] = ${dLnLatex}`,
        reason: 'El lado izquierdo siempre produce $\\frac{d}{dx}[\\ln y] = \\frac{y\'}{y}$ por Regla de la Cadena.'
      },
      {
        title: 'Despejamos $y\'$ multiplicando por $y = f(x)$',
        math: `y' = y \\cdot \\left(${dLnLatex}\\right) = ${finalLatex}`,
        reason: 'Sustituimos $y$ por la función original para dejar la derivada expresada exclusivamente en términos de $x$.'
      }
    ];

    return {
      problemTitle: `Derivación logarítmica de $y = ${origLatex}$`,
      problemMath: `y = ${origLatex}, \\quad \\text{hallar } \\frac{dy}{d${variable}}`,
      steps,
      derivativeAst: finalDeriv,
      derivativeLatex: finalLatex,
      derivativeCas: finalCas,
      finalAnswer: finalCas,
      finalMath: `\\frac{dy}{d${variable}} = ${finalLatex}`
    };
  }

  function differentiateImplicit(lhsStr, rhsStr = '0', point = null) {
    const lhsAst = simplify(parseAst(lhsStr));
    const rhsAst = simplify(parseAst(rhsStr || '0'));
    const F = simplify(N.sub(lhsAst, rhsAst));

    const fx = simplify(diffAst(F, 'x', []));
    const fy = simplify(diffAst(F, 'y', []));
    const dydx = simplify(N.div(N.neg(fx), fy));

    const eqLatex = `${toLatex(lhsAst)} = ${toLatex(rhsAst)}`;
    const FLatex = toLatex(F);
    const fxLatex = toLatex(fx);
    const fyLatex = toLatex(fy);
    const dydxLatex = toLatex(dydx);
    const dydxCas = toCasString(dydx);

    const steps = [
      {
        title: 'Reescribimos la curva en forma implícita $F(x, y) = 0$',
        math: `F(x, y) = ${FLatex} = 0`,
        reason: 'Pasamos todos los términos a un mismo miembro para aplicar la fórmula implícita $\\frac{dy}{dx} = -\\frac{F_x}{F_y}$.'
      },
      {
        title: 'Calculamos la derivada parcial $F_x$ (tratando a $y$ como constante)',
        math: `F_x = \\frac{\\partial F}{\\partial x} = ${fxLatex}`,
        reason: 'Derivamos $F(x, y)$ respecto a $x$ manteniendo $y$ fija.'
      },
      {
        title: 'Calculamos la derivada parcial $F_y$ (tratando a $x$ como constante)',
        math: `F_y = \\frac{\\partial F}{\\partial y} = ${fyLatex}`,
        reason: 'Derivamos $F(x, y)$ respecto a $y$ manteniendo $x$ fija.'
      },
      {
        title: 'Aplicamos el teorema de derivación implícita $\\frac{dy}{dx} = -\\frac{F_x}{F_y}$',
        math: `\\frac{dy}{dx} = -\\frac{${fxLatex}}{${fyLatex}} = ${dydxLatex}`,
        reason: 'El cociente negativo de derivadas parciales equivale al despeje algebraico de $y\'$ tras derivar término a término.'
      }
    ];

    let slopeTex = '';
    if (point && isFinite(Number(point.x0)) && isFinite(Number(point.y0))) {
      const x0 = Number(point.x0);
      const y0 = Number(point.y0);
      const fxVal = evaluateAst(fx, { x: x0, y: y0 });
      const fyVal = evaluateAst(fy, { x: x0, y: y0 });
      if (isFinite(fxVal) && isFinite(fyVal)) {
        if (Math.abs(fyVal) < 1e-10) {
          steps.push({
            title: `Pendiente en el punto $(${formatCleanNum(x0)}, ${formatCleanNum(y0)})$`,
            math: `F_y(${formatCleanNum(x0)}, ${formatCleanNum(y0)}) = 0 \\implies \\text{Tangente vertical: } x = ${formatCleanNum(x0)}, \\quad \\text{Normal horizontal: } y = ${formatCleanNum(y0)}`,
            reason: 'Como $F_y = 0$ y $F_x \\neq 0$, la recta tangente es vertical y la normal es horizontal.'
          });
          slopeTex = `, \\quad \\text{Tangente: } x = ${formatCleanNum(x0)}`;
        } else {
          const m = -fxVal / fyVal;
          const mStr = formatCleanNum(m);
          const bT = y0 - m * x0;
          const bTStr = bT >= 0 ? `+ ${formatCleanNum(bT)}` : `- ${formatCleanNum(Math.abs(bT))}`;
          let normalStr;
          if (Math.abs(m) < 1e-10) {
            normalStr = `x = ${formatCleanNum(x0)}`;
          } else {
            const mN = -1 / m;
            const bN = y0 - mN * x0;
            const bNStr = bN >= 0 ? `+ ${formatCleanNum(bN)}` : `- ${formatCleanNum(Math.abs(bN))}`;
            normalStr = `y = ${formatCleanNum(mN)}x ${bNStr}`;
          }
          steps.push({
            title: `Evaluación en $(${formatCleanNum(x0)}, ${formatCleanNum(y0)})$: Tangente y Normal`,
            math: `\\begin{aligned} m_T &= ${mStr} \\\\ \\text{Tangente: } & y = ${mStr}x ${bTStr} \\\\ \\text{Normal: } & ${normalStr} \\end{aligned}`,
            reason: 'Evaluamos $\\frac{dy}{dx}$ en el punto dado y usamos $m_N = -\\frac{1}{m_T}$ para la recta perpendicular.'
          });
          slopeTex = `, \\quad m_T(${formatCleanNum(x0)},${formatCleanNum(y0)}) = ${mStr}`;
        }
      }
    }

    return {
      problemTitle: `Derivación implícita de $${eqLatex}$`,
      problemMath: eqLatex,
      steps,
      derivativeAst: dydx,
      derivativeLatex: dydxLatex,
      derivativeCas: dydxCas,
      finalAnswer: dydxCas,
      finalMath: `\\frac{dy}{dx} = ${dydxLatex}${slopeTex}`
    };
  }

  function nthDerivative(exprStr, order = 2, variable = 'x') {
    const n = Math.max(1, Math.min(5, Math.round(Number(order) || 2)));
    let cur = simplify(parseAst(exprStr));
    const origLatex = toLatex(cur);
    const steps = [
      {
        title: `Función inicial de orden $0$`,
        math: `f(${variable}) = ${origLatex}`,
        reason: `Calcularemos sucesivamente hasta la derivada de orden $${n}$.`
      }
    ];

    for (let k = 1; k <= n; k++) {
      cur = simplify(diffAst(cur, variable, []));
      const primeNotation = k <= 3 ? "'".repeat(k) : `^{(${k})}`;
      steps.push({
        title: `Derivada de orden $${k}$`,
        math: `f${primeNotation}(${variable}) = ${toLatex(cur)}`,
        reason: `Derivamos simbólicamente el resultado del orden $${k - 1}$ respecto a $${variable}$ y simplificamos.`
      });
    }

    const finalCas = toCasString(cur);
    const finalLatex = toLatex(cur);
    const primeNotation = n <= 3 ? "'".repeat(n) : `^{(${n})}`;

    return {
      problemTitle: `Derivada de orden $${n}$ de $f(${variable}) = ${origLatex}$`,
      problemMath: `\\frac{d^{${n}}}{d${variable}^{${n}}}\\left(${origLatex}\\right)`,
      steps,
      derivativeAst: cur,
      derivativeLatex: finalLatex,
      derivativeCas: finalCas,
      finalAnswer: finalCas,
      finalMath: `f${primeNotation}(${variable}) = ${finalLatex}`
    };
  }

  function formatLineEquation(m, x0, y0) {
    if (Math.abs(m) < 1e-10) {
      return `y = ${formatCleanNum(y0)}`;
    }
    const b = y0 - m * x0;
    const mStr = Math.abs(m - 1) < 1e-10 ? '' : Math.abs(m + 1) < 1e-10 ? '-' : formatCleanNum(m);
    if (Math.abs(b) < 1e-10) {
      return `y = ${mStr}x`;
    }
    const bStr = b > 0 ? `+ ${formatCleanNum(b)}` : `- ${formatCleanNum(Math.abs(b))}`;
    return `y = ${mStr}x ${bStr}`;
  }

  function tangentAndNormal(exprStr, x0Input) {
    const x0 = Number(x0Input);
    if (!isFinite(x0)) {
      throw new Error('Ingresa un valor numérico real finito para x₀.');
    }

    const ast = simplify(parseAst(exprStr));
    const origLatex = toLatex(ast);
    const rulesLog = [];
    const derivAst = simplify(diffAst(ast, 'x', rulesLog));
    const derivLatex = toLatex(derivAst);

    let y0 = evaluateAst(ast, { x: x0 });
    if (!isFinite(y0) && ns.MathParser) {
      y0 = ns.MathParser.compileFunction(exprStr, 'RAD')(x0);
    }
    if (!isFinite(y0)) {
      throw new Error(`La función no está definida (o es infinita) en x₀ = ${x0}.`);
    }

    let mT = evaluateAst(derivAst, { x: x0 });
    let isVerticalTangent = false;

    if (!isFinite(mT)) {
      // Comprobar si la pendiente diverge mientras f es continua (ej. cbrt(x) en x=0)
      const h = 1e-6;
      const yR = evaluateAst(ast, { x: x0 + h });
      const yL = evaluateAst(ast, { x: x0 - h });
      const approxSlope = isFinite(yR) && isFinite(yL) ? (yR - yL) / (2 * h) : NaN;
      if (!isFinite(approxSlope) || Math.abs(approxSlope) > 1e3) {
        isVerticalTangent = true;
      } else {
        mT = approxSlope;
      }
    } else if (Math.abs(mT) > 1e7) {
      isVerticalTangent = true;
    }

    const sX0 = formatCleanNum(x0);
    const sY0 = formatCleanNum(y0);
    const x0Paren = x0 < 0 ? `(${sX0})` : sX0;
    const y0Paren = y0 < 0 ? `(${sY0})` : sY0;

    const steps = [
      {
        title: `Punto de tangencia $(x_0, y_0)$ sobre la curva`,
        math: `y_0 = f(${sX0}) = ${sY0} \\implies P(${sX0},\\; ${sY0})`,
        reason: `Evaluamos $f(x) = ${origLatex}$ en $x_0 = ${sX0}$ para ubicar el punto de contacto.`
      },
      {
        title: 'Derivada simbólica $f\'(x)$ para obtener la función pendiente',
        math: `f'(x) = ${derivLatex}`,
        reason: 'Calculamos simbólicamente $f\'(x)$ aplicando las reglas de derivación.'
      }
    ];

    let tangentLatex;
    let normalLatex;
    let finalAnswer;

    if (isVerticalTangent) {
      tangentLatex = `x = ${sX0}`;
      normalLatex = `y = ${sY0}`;
      finalAnswer = `x = ${sX0}`;

      steps.push({
        title: 'Detección de tangente vertical ($|f\'(x_0)| \\to \\infty$)',
        math: `\\lim_{x \\to ${sX0}} |f'(x)| = \\infty \\implies \\text{Recta Tangente: } x = ${sX0}`,
        reason: 'La derivada tiende a infinito aunque $f(x_0)$ es finita; la recta tangente es completamente vertical.'
      });
      steps.push({
        title: 'Recta Normal (caso especial horizontal)',
        math: `\\text{Recta Normal (perpendicular a vertical): } y = ${sY0}`,
        reason: 'Toda recta perpendicular a una vertical $x = x_0$ es horizontal de la forma $y = y_0$.'
      });
    } else {
      const sMT = formatCleanNum(mT);
      tangentLatex = formatLineEquation(mT, x0, y0);

      steps.push({
        title: `Pendiente tangente $m_T = f'(${sX0})$ y ecuación de la Recta Tangente`,
        math: `\\begin{aligned} m_T = f'(${sX0}) &= ${sMT} \\\\ y - ${y0Paren} &= ${sMT}(x - ${x0Paren}) \\\\ &\\implies ${tangentLatex} \\end{aligned}`,
        reason: 'Sustituimos $(x_0, y_0)$ y $m_T = f\'(x_0)$ en el molde punto-pendiente $y - y_0 = m_T(x - x_0)$.'
      });

      if (Math.abs(mT) < 1e-10) {
        normalLatex = `x = ${sX0}`;
        steps.push({
          title: 'Recta Normal (caso especial vertical porque $m_T = 0$)',
          math: `\\begin{aligned} m_T &= 0 \\text{ (tangente horizontal)} \\\\ \\text{Recta Normal: } & x = ${sX0} \\end{aligned}`,
          reason: 'Como la tangente es horizontal ($m_T = 0$), su perpendicular es la recta vertical $x = x_0$ (no existe $-1/0$).'
        });
      } else {
        const mN = -1 / mT;
        const sMN = formatCleanNum(mN);
        normalLatex = formatLineEquation(mN, x0, y0);
        steps.push({
          title: 'Pendiente normal $m_N = -\\frac{1}{m_T}$ y ecuación de la Recta Normal',
          math: `\\begin{aligned} m_N = -\\frac{1}{${sMT}} &= ${sMN} \\\\ y - ${y0Paren} &= ${sMN}(x - ${x0Paren}) \\\\ &\\implies ${normalLatex} \\end{aligned}`,
          reason: 'La recta normal es perpendicular a la tangente en $P(x_0, y_0)$, por lo que sus pendientes cumplen $m_T \\cdot m_N = -1$.'
        });
      }

      finalAnswer = tangentLatex.replace(/^y\s*=\s*/, '');
    }

    return {
      problemTitle: `Recta tangente y normal de $f(x) = ${origLatex}$ en $x_0 = ${sX0}$`,
      problemMath: `f(x) = ${origLatex}, \\quad P(${sX0},\\; ${sY0})`,
      steps,
      derivativeLatex: derivLatex,
      derivativeCas: toCasString(derivAst),
      point: { x0, y0 },
      slopeTangent: isVerticalTangent ? Infinity : mT,
      slopeNormal: isVerticalTangent ? 0 : (Math.abs(mT) < 1e-10 ? Infinity : -1 / mT),
      tangentLatex,
      normalLatex,
      finalAnswer,
      finalMath: `\\text{Tangente: } ${tangentLatex} \\quad ; \\quad \\text{Normal: } ${normalLatex}`
    };
  }

  ns.SymbolicDiff = {
    parseAst,
    simplify,
    evaluateAst,
    toLatex,
    toCasString,
    diffAst,
    differentiateWithSteps,
    differentiateLogarithmic,
    differentiateImplicit,
    nthDerivative,
    tangentAndNormal
  };
})(window.MatInteractiva);
