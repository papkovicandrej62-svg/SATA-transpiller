const LANGS = [
  ['python','Python','.py'],['javascript','JavaScript','.js'],['typescript','TypeScript','.ts'],
  ['pascal','PascalABC','.pas'],['cpp','C++','.cpp'],['csharp','C#','.cs'],
  ['java','Java','.java'],['rust','Rust','.rs'],['go','Go','.go'],
  ['php','PHP','.php'],['lua','Lua','.lua'],['ruby','Ruby','.rb'],
  ['kotlin','Kotlin','.kt'],['swift','Swift','.swift']
];

const TPLS = [
  {name:'🏎 SVG Гонки (Неон)',lang:'python',game:'race',code:'# Векторные гонки SATA
speed = 120
for lap in range(1, 4):
    speed = speed + 35
    print("Круг:", lap, "Скорость:", speed)
print("Жми Запуск для старта гонки!")'},
  {name:'🐍 SVG Змейка',lang:'python',game:'snake',code:'# Векторная Змейка
score = 0
for i in range(1, 5):
    score = score + 10
    print("Очки:", score)'},
  {name:'⚙ Функции и If/Else',lang:'python',code:'def check_level(xp):
    if xp >= 100:
        print("Уровень повышен!")
    else:
        print("Не хватает опыта")
    return xp

check_level(120)'},
  {name:'📦 Массивы и Циклы',lang:'javascript',code:'let items = [10, 25, 40, 85];
for (let i = 0; i < 4; i++) {
    console.log("Элемент:", items[i]);
}'},
  {name:'🌀 Фибоначчи (Pascal)',lang:'pascal',code:'program Fib;
var i, a, b, c: integer;
begin
  a := 0;
  b := 1;
  for i := 1 to 8 do
  begin
    writeln(a);
    c := a + b;
    a := b;
    b := c;
  end;
end.'},
  {name:'🐹 Старт на Go',lang:'go',code:'package main
import "fmt"
func main() {
    power := 50
    if power > 20 {
        fmt.Println("SATA Go Engine OK")
    }
}'},
  {name:'🧮 Калькулятор',lang:'python',game:'calc',code:'a = 144
b = 12
print("Результат:", a / b)'}
];

let curGame = 'race', loopId = null, state = {};

function transpile(code, s, d) {
  if (s === d) return code;
  let out = [], ind = 0;
  const pad = () => '    '.repeat(Math.max(0, ind));

  if (d === 'cpp') { out.push('#include <iostream>\n#include <vector>\nusing namespace std;\nint main() {'); ind = 1; }
  else if (d === 'csharp') { out.push('using System;\nclass Program {\n    static void Main() {'); ind = 2; }
  else if (d === 'java') { out.push('public class Main {\n    public static void main(String[] args) {'); ind = 2; }
  else if (d === 'pascal') { out.push('program SATA;\nbegin'); ind = 1; }
  else if (d === 'rust') { out.push('fn main() {'); ind = 1; }
  else if (d === 'go') { out.push('package main\nimport "fmt"\nfunc main() {'); ind = 1; }
  else if (d === 'kotlin') { out.push('fun main() {'); ind = 1; }
  else if (d === 'php') { out.push('<?php'); }

  for (let raw of code.split('\n')) {
    let l = raw.trim();
    if (!l || /^(#include|using|program|var|package|import|public class|static void Main|fn main|func main|fun main|<\?php)/i.test(l)) continue;

    if (l.startsWith('#') || l.startsWith('//') || l.startsWith('--')) {
      const cmt = l.replace(/^(#|\/\/|--)+\s*/, '');
      out.push(pad() + (['python','ruby'].includes(d) ? '# ' : d === 'lua' ? '-- ' : '// ') + cmt);
      continue;
    }

    if (l === '{' || /^begin$/i.test(l)) {
      if (!['python','ruby','lua'].includes(d)) out.push(pad() + (d === 'pascal' ? 'begin' : '{'));
      ind++; continue;
    }
    if (l === '}' || /^end[.;]?$/i.test(l)) {
      ind = Math.max(0, ind - 1);
      if (!['python','ruby','lua'].includes(d)) out.push(pad() + (d === 'pascal' ? 'end;' : '}'));
      else if (['ruby','lua'].includes(d)) out.push(pad() + 'end');
      continue;
    }
    l = l.replace(/;$/, '');

    // Functions
    let fn = l.match(/^(?:def|function|func|fun|fn)\s+([a-zA-Z0-9_]+)\s*\(([^)]*)\)\s*[:{]?$/);
    if (fn) {
      let [, name, args] = fn;
      if (d === 'python') out.push(pad() + `def ${name}(${args}):`);
      else if (d === 'lua' || d === 'javascript' || d === 'typescript') out.push(pad() + `function ${name}(${args}) {`);
      else if (d === 'ruby') out.push(pad() + `def ${name}(${args})`);
      else if (d === 'go') out.push(pad() + `func ${name}(${args}) {`);
      else if (d === 'rust') out.push(pad() + `fn ${name}(${args}) {`);
      else if (d === 'kotlin') out.push(pad() + `fun ${name}(${args}) {`);
      else if (d === 'swift') out.push(pad() + `func ${name}(${args}) {`);
      else if (d === 'php') out.push(pad() + `function ${name}(${args}) {`);
      else if (d === 'pascal') out.push(pad() + `procedure ${name}(${args});\nbegin`);
      else out.push(pad() + `auto ${name}(${args}) {`);
      ind++; continue;
    }

    // If / Else
    let ifm = l.match(/^if\s*\(?(.+?)\)?\s*(?:then|:|\{)?$/i);
    if (ifm && !l.startsWith('else')) {
      let cond = ifm[1].trim();
      if (d === 'python') out.push(pad() + `if ${cond}:`);
      else if (d === 'pascal') out.push(pad() + `if (${cond}) then begin`);
      else if (d === 'lua') out.push(pad() + `if ${cond} then`);
      else if (d === 'ruby') out.push(pad() + `if ${cond}`);
      else out.push(pad() + `if (${cond}) {`);
      ind++; continue;
    }
    if (/^\}?\s*else\s*[:{]?$/i.test(l)) {
      ind = Math.max(0, ind - 1);
      if (d === 'python') out.push(pad() + 'else:');
      else if (d === 'pascal') out.push(pad() + 'end else begin');
      else if (['lua','ruby'].includes(d)) out.push(pad() + 'else');
      else out.push(pad() + '} else {');
      ind++; continue;
    }

    // Return
    let ret = l.match(/^return\s+(.+)$/);
    if (ret) {
      out.push(pad() + `return ${ret[1]}` + (['python','ruby','lua','go','rust','swift','kotlin'].includes(d) ? '' : ';'));
      continue;
    }

    // Print
    let pm = l.match(/^(?:print|println|console\.log|writeln|fmt\.Println|Console\.WriteLine|System\.out\.println|echo|puts)\s*\(?(.*?)\)?$/i);
    if (pm) {
      let e = pm[1];
      const map = {
        python: `print(${e})`, javascript: `console.log(${e});`, typescript: `console.log(${e});`,
        pascal: `writeln(${e});`, cpp: `cout << ${e.replace(/,/g,' << " " << ')} << endl;`,
        csharp: `Console.WriteLine(${e});`, java: `System.out.println(${e});`,
        rust: `println!("{:?}", (${e}));`, go: `fmt.Println(${e})`,
        php: `echo ${e} . "\n";`, lua: `print(${e})`, ruby: `puts ${e}`,
        kotlin: `println(${e})`, swift: `print(${e})`
      };
      out.push(pad() + (map[d] || `print(${e})`));
      continue;
    }

    // For loops
    let fm = l.match(/^for\s+([a-z0-9_]+)\s+in\s+range\(([^,]+),\s*([^)]+)\):$/i)
          || l.match(/^for\s*\(?\s*(?:int|let|var)?\s*([a-z0-9_]+)\s*=\s*([^;]+);\s*\1\s*<=?\s*([^;]+);[^)]+\)?\s*\{?$/i)
          || l.match(/^for\s+([a-z0-9_]+)\s*:=\s*(.+?)\s+to\s+(.+?)\s+do$/i);
    if (fm) {
      let [, v, a, b] = fm;
      const fmap = {
        python: `for ${v} in range(${a}, ${b}):`, pascal: `for ${v} := ${a} to ${b} do begin`,
        rust: `for ${v} in ${a}..${b} {`, go: `for ${v} := ${a}; ${v} < ${b}; ${v}++ {`,
        lua: `for ${v} = ${a}, ${b} do`, ruby: `for ${v} in ${a}...${b}`,
        kotlin: `for (${v} in ${a} until ${b}) {`, swift: `for ${v} in ${a}..<${b} {`
      };
      out.push(pad() + (fmap[d] || `for (let ${v} = ${a}; ${v} < ${b}; ${v}++) {`));
      ind++; continue;
    }

    // Arrays & Variables
    let am = l.match(/^(?:let|const|var|int|auto|let mut|\$)?\s*([a-zA-Z0-9_]+)\s*(?::=|=)\s*(.+)$/);
    if (am && !l.includes('==') && !l.includes('>=') && !l.includes('<=')) {
      let [, k, v] = am;
      const vmap = {
        python: `${k} = ${v}`, javascript: `let ${k} = ${v};`, typescript: `let ${k}: any = ${v};`,
        pascal: `${k} := ${v};`, cpp: `auto ${k} = ${v};`, csharp: `var ${k} = ${v};`,
        java: `var ${k} = ${v};`, rust: `let mut ${k} = ${v};`, go: `${k} := ${v}`,
        php: `$${k} = ${v};`, lua: `local ${k} = ${v}`, ruby: `${k} = ${v}`,
        kotlin: `var ${k} = ${v}`, swift: `var ${k} = ${v}`
      };
      out.push(pad() + (vmap[d] || `${k} = ${v}`));
      continue;
    }

    out.push(pad() + l + (['python','ruby','lua','go','rust','swift','kotlin'].includes(d) ? '' : ';'));
  }

  const minInd = ['csharp','java'].includes(d) ? 2 : ['cpp','pascal','rust','go','kotlin'].includes(d) ? 1 : 0;
  while (ind > minInd) {
    ind--;
    if (!['python'].includes(d)) out.push(pad() + (d === 'pascal' ? 'end;' : ['ruby','lua'].includes(d) ? 'end' : '}'));
  }
  if (d === 'cpp') out.push('    return 0;\n}');
  else if (['csharp','java'].includes(d)) out.push('    }\n}');
  else if (d === 'pascal') out.push('end.');
  else if (['rust','go','kotlin'].includes(d)) out.push('}');
  return out.join('\n');
}

function doTranspile() {
  const s = document.getElementById('sLang').value;
  const d = document.getElementById('dLang').value;
  document.getElementById('sLbl').textContent = s.toUpperCase();
  document.getElementById('dLbl').textContent = d.toUpperCase();
  document.getElementById('dst').value = transpile(document.getElementById('src').value, s, d);
}

function log(m, cls = '') {
  const t = document.getElementById('term');
  t.innerHTML += `<div class="${cls}">${m}</div>`;
  t.scrollTop = t.scrollHeight;
}

function showTab(id) {
  document.querySelectorAll('.tab').forEach(b => b.classList.toggle('act', b.dataset.v === id));
  document.querySelectorAll('.view').forEach(v => v.classList.toggle('act', v.id === id));
}

function runCode() {
  showTab('vTerm');
  const s = document.getElementById('sLang').value;
  const code = document.getElementById('src').value;
  log(`▶ Запуск [${s.toUpperCase()}]...`, 'inf');
  if (curGame === 'calc') showTab('vCalc');
  else if (curGame) { showTab('vGame'); startSvgGame(curGame); }

  try {
    let js = (s === 'javascript' ? code : transpile(code, s, 'javascript')).replace(/console\.log\(/g, '__p(');
    new Function('__p', js)((...a) => log('  ' + a.join(' '), 'ok'));
  } catch (e) {
    log('ℹ Выполнено в режиме симуляции (' + e.message + ')', 'wrn');
  }
}

// --- ВЕКТОРНЫЙ SVG ДВИЖОК ---
function startSvgGame(mode) {
  if (loopId) clearInterval(loopId);
  const svg = document.getElementById('svgCanvas');
  const hud = document.getElementById('hud');

  if (mode === 'race') {
    state = { m: 'race', lane: 1, ey: -70, el: 0, ny: -180, nl: 2, score: 0, speed: 6, nitro: 100, offset: 0 };
    loopId = setInterval(() => {
      state.offset = (state.offset + state.speed) % 40;
      state.ey += state.speed;
      state.ny += state.speed * 0.85;
      state.score += Math.round(state.speed / 3);

      if (state.ey > 360) { state.ey = -70; state.el = Math.floor(Math.random() * 3); }
      if (state.ny > 360) { state.ny = -220; state.nl = Math.floor(Math.random() * 3); }

      const px = 42 + state.lane * 88;
      const ex = 42 + state.el * 88;
      const nx = 52 + state.nl * 88;

      if (state.el === state.lane && state.ey > 215 && state.ey < 305) {
        state.score = 0; state.ey = -70; state.speed = 6;
      }
      if (state.nl === state.lane && state.ny > 225 && state.ny < 305) {
        state.nitro = Math.min(100, state.nitro + 35); state.ny = -240;
      }

      hud.textContent = `🏎 Очки: ${state.score} | Нитро: ${state.nitro}%`;
      svg.innerHTML = `
        <rect width="300" height="340" fill="#090d16"/>
        <line x1="100" y1="0" x2="100" y2="340" stroke="#1e293b" stroke-width="3" stroke-dasharray="20 20" stroke-dashoffset="-${state.offset}"/>
        <line x1="200" y1="0" x2="200" y2="340" stroke="#1e293b" stroke-width="3" stroke-dasharray="20 20" stroke-dashoffset="-${state.offset}"/>
        <rect x="8" y="0" width="4" height="340" fill="#00f2fe"/>
        <rect x="288" y="0" width="4" height="340" fill="#ff0055"/>
        <polygon points="${nx+10},${state.ny} ${nx+20},${state.ny+14} ${nx+10},${state.ny+28} ${nx},${state.ny+14}" fill="#facc15"/>
        <g transform="translate(${ex},${state.ey})">
          <rect width="40" height="62" rx="8" fill="#ff0055"/>
          <rect x="6" y="14" width="28" height="14" rx="3" fill="#090d16"/>
        </g>
        <g transform="translate(${px},250)">
          <polygon points="10,62 20,76 30,62" fill="#00f2fe" opacity="0.85"/>
          <rect width="40" height="64" rx="9" fill="#00f2fe"/>
          <rect x="6" y="12" width="28" height="16" rx="4" fill="#090d16"/>
          <rect x="4" y="2" width="8" height="4" fill="#fff"/>
          <rect x="28" y="2" width="8" height="4" fill="#fff"/>
        </g>`;
    }, 30);
  } else if (mode === 'snake') {
    state = { m: 'snake', sn: [{x:7,y:8},{x:6,y:8},{x:5,y:8}], dx: 1, dy: 0, fd: {x:11,y:8}, score: 0 };
    loopId = setInterval(() => {
      const head = { x: (state.sn[0].x + state.dx + 15) % 15, y: (state.sn[0].y + state.dy + 17) % 17 };
      state.sn.unshift(head);
      if (head.x === state.fd.x && head.y === state.fd.y) {
        state.score += 10;
        state.fd = { x: Math.floor(Math.random() * 15), y: Math.floor(Math.random() * 17) };
      } else state.sn.pop();

      hud.textContent = `🐍 SVG Змейка | Счёт: ${state.score}`;
      let bodySvg = state.sn.map((p, i) =>
        `<rect x="${p.x*20+1}" y="${p.y*20+1}" width="18" height="18" rx="${i===0?6:4}" fill="${i===0?'#00f2fe':'#3fb950'}"/>`
      ).join('');
      svg.innerHTML = `<rect width="300" height="340" fill="#090d16"/>
        <circle cx="${state.fd.x*20+10}" cy="${state.fd.y*20+10}" r="7" fill="#ff0055"/>${bodySvg}`;
    }, 130);
  }
}

function handleMove(dir) {
  if (state.m === 'race') {
    if (dir === 'L' && state.lane > 0) state.lane--;
    if (dir === 'R' && state.lane < 2) state.lane++;
    if (dir === 'U' && state.nitro >= 10) { state.speed = 11; state.nitro -= 10; setTimeout(() => state.speed = 6, 500); }
  } else if (state.m === 'snake') {
    if (dir === 'U' && state.dy === 0) { state.dx = 0; state.dy = -1; }
    if (dir === 'D' && state.dy === 0) { state.dx = 0; state.dy = 1; }
    if (dir === 'L' && state.dx === 0) { state.dx = -1; state.dy = 0; }
    if (dir === 'R' && state.dx === 0) { state.dx = 1; state.dy = 0; }
  }
}

window.addEventListener('keydown', e => {
  if (['ArrowLeft','KeyA'].includes(e.code)) handleMove('L');
  if (['ArrowRight','KeyD'].includes(e.code)) handleMove('R');
  if (['ArrowUp','KeyW','Space'].includes(e.code)) handleMove('U');
  if (['ArrowDown','KeyS'].includes(e.code)) handleMove('D');
});

function buildFlow() {
  showTab('vFlow');
  const f = document.getElementById('flow');
  f.innerHTML = '<div class="fnode">🟢 НАЧАЛО АЛГОРИТМА</div>';
  document.getElementById('src').value.split('\n').forEach(raw => {
    const l = raw.trim();
    if (!l || l.startsWith('#') || l.startsWith('//')) return;
    const isCond = /^(if|for|while|else)/i.test(l);
    f.innerHTML += `<div>⬇</div><div class="fnode ${isCond?'cond':''}">${l.replace(/</g,'&lt;')}</div>`;
  });
  f.innerHTML += '<div>⬇</div><div class="fnode">🔴 КОНЕЦ</div>';
}

function aiBuild() {
  const q = document.getElementById('aiIn').value.toLowerCase();
  const hit = TPLS.find(t =>
    (q.includes('гон') && t.game === 'race') ||
    (q.includes('змей') && t.game === 'snake') ||
    (q.includes('функц') && t.name.includes('Функции')) ||
    (q.includes('услов') && t.name.includes('Функции')) ||
    (q.includes('массив') && t.name.includes('Массивы')) ||
    (q.includes('фиб') && t.name.includes('Фибоначчи'))
  );
  if (hit) loadTpl(hit);
  else {
    document.getElementById('sLang').value = 'python';
    document.getElementById('src').value = `# AI: ${q}\ndef process(n):\n    if n > 0:\n        print("Успешно:", n * 10)\n    else:\n        print("Ноль")\n\nprocess(5)`;
    curGame = null; doTranspile();
  }
}

function loadTpl(t) {
  document.getElementById('sLang').value = t.lang;
  document.getElementById('src').value = t.code;
  curGame = t.game || null;
  doTranspile();
}

// Инициализация интерфейса
const sSel = document.getElementById('sLang'), dSel = document.getElementById('dLang');
LANGS.forEach(([val, label]) => {
  sSel.add(new Option(label, val));
  dSel.add(new Option(label, val));
});
dSel.value = 'javascript';

const list = document.getElementById('tplList');
TPLS.forEach(t => {
  const b = document.createElement('button');
  b.className = 'tpl'; b.textContent = t.name;
  b.onclick = () => loadTpl(t);
  list.appendChild(b);
});

const cg = document.getElementById('cgrid'); let cExp = '';
['C','(',')','/','7','8','9','*','4','5','6','-','1','2','3','+','0','.','%','='].forEach(k => {
  const b = document.createElement('button'); b.textContent = k;
  b.onclick = () => {
    const sc = document.getElementById('cscr');
    if (k === 'C') { cExp = ''; sc.textContent = '0'; }
    else if (k === '=') { try { cExp = String(Function('return (' + cExp + ')')()); sc.textContent = cExp; } catch { sc.textContent = 'Err'; cExp = ''; } }
    else { cExp += k; sc.textContent = cExp; }
  };
  cg.appendChild(b);
});

document.getElementById('btnTranspile').onclick = doTranspile;
document.getElementById('btnRun').onclick = runCode;
document.getElementById('btnFlow').onclick = buildFlow;
document.getElementById('btnAi').onclick = aiBuild;
document.getElementById('btnSwap').onclick = () => {
  [sSel.value, dSel.value] = [dSel.value, sSel.value];
  document.getElementById('src').value = document.getElementById('dst').value;
  doTranspile();
};
document.getElementById('btnExport').onclick = () => {
  const found = LANGS.find(x => x[0] === dSel.value);
  const ext = found ? found[2] : '.txt';
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([document.getElementById('dst').value], { type: 'text/plain' }));
  a.download = 'sata_output' + ext; a.click();
};
document.getElementById('btnDocs').onclick = () => {
  document.getElementById('ideView').style.display = 'none';
  document.getElementById('aiBar').style.display = 'none';
  document.getElementById('docsView').classList.add('act');
};
document.getElementById('btnBackIde').onclick = () => {
  document.getElementById('docsView').classList.remove('act');
  document.getElementById('ideView').style.display = 'grid';
  document.getElementById('aiBar').style.display = 'flex';
};
document.querySelectorAll('[data-copy]').forEach(b => b.onclick = () => {
  navigator.clipboard?.writeText(document.getElementById(b.dataset.copy).value);
});
document.querySelectorAll('.tab').forEach(b => b.onclick = () => showTab(b.dataset.v));
document.getElementById('padLeft').onclick = () => handleMove('L');
document.getElementById('padRight').onclick = () => handleMove('R');
document.getElementById('padUp').onclick = () => handleMove('U');
document.getElementById('padDown').onclick = () => handleMove('D');

sSel.onchange = doTranspile;
dSel.onchange = doTranspile;
document.getElementById('src').oninput = doTranspile;

loadTpl(TPLS[0]);
log('🚀 SATA-transp Lite v3.0 (Модульная сборка) готова!', 'ok');
