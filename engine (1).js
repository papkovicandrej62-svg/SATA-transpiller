const LANG_EXT = {
  python: '.py', javascript: '.js', typescript: '.ts', pascal: '.pas',
  cpp: '.cpp', csharp: '.cs', java: '.java', rust: '.rs', go: '.go',
  php: '.php', lua: '.lua', ruby: '.rb', kotlin: '.kt', swift: '.swift'
};

const TPLS = [
  {name:'🏎 SVG Гонки (Неон)',lang:'python',game:'race',code:'# Векторные гонки SATA\nspeed = 120\nfor lap in range(1, 4):\n    speed = speed + 35\n    print("Круг:", lap, "Скорость:", speed)\nprint("Жми Запуск для старта гонки!")'},
  {name:'🐍 SVG Змейка',lang:'python',game:'snake',code:'# Векторная Змейка\nscore = 0\nfor i in range(1, 5):\n    score = score + 10\n    print("Очки:", score)'},
  {name:'⚔️ Мини-RPG Бой',lang:'python',code:'# AI RPG Боевая система\ndef attack(hp, dmg):\n    if dmg >= hp:\n        print("Враг побеждён!")\n        return 0\n    else:\n        rem = hp - dmg\n        print("Осталось HP:", rem)\n        return rem\n\nattack(100, 35)'},
  {name:'🔍 Бинарный поиск',lang:'python',code:'# Бинарный поиск в отсортированном списке\narr = [5, 12, 23, 38, 56, 72, 91]\ntarget = 56\nlow = 0\nhigh = 6\nwhile low <= high:\n    mid = (low + high) // 2\n    if arr[mid] == target:\n        print("Найдено на позиции:", mid)\n        break\n    else:\n        if arr[mid] < target:\n            low = mid + 1\n        else:\n            high = mid - 1'},
  {name:'🔐 Шифр Цезаря',lang:'python',code:'# Шифрование строки сдвигом\ntext = "SATA"\nshift = 3\nres = ""\nfor i in range(0, 4):\n    code = ord(text[i]) + shift\n    res = res + chr(code)\nprint("Зашифровано:", res)'},
  {name:'🌀 Фибоначчи (While)',lang:'python',code:'# Последовательность Фибоначчи через while\na = 0\nb = 1\ncount = 0\nwhile count < 8:\n    print(a)\n    nxt = a + b\n    a = b\n    b = nxt\n    count = count + 1'},
  {name:'🧮 Калькулятор',lang:'python',game:'calc',code:'a = 144\nb = 12\nprint("Результат:", a / b)'}
];

// Расширенная база знаний AI-синтезатора SATA v3.2
const AI_KNOWLEDGE = [
  {
    keys: ['бинар', 'поиск', 'search', 'найти'],
    title: 'Бинарный поиск (O(log n))',
    game: null,
    code: '# AI: Алгоритм бинарного поиска\narr = [4, 11, 19, 27, 42, 68, 85, 99]\ntarget = 68\nlow = 0\nhigh = 7\nwhile low <= high:\n    mid = (low + high) // 2\n    if arr[mid] == target:\n        print("Элемент найден, индекс:", mid)\n        break\n    else:\n        if arr[mid] < target:\n            low = mid + 1\n        else:\n            high = mid - 1'
  },
  {
    keys: ['сорт', 'пузыр', 'sort', 'упорядоч'],
    title: 'Сортировка массива',
    game: null,
    code: '# AI: Сортировка списка по возрастанию\nnums = [64, 25, 12, 22, 11, 90]\nn = 6\nfor i in range(0, n):\n    for j in range(0, n - i - 1):\n        if nums[j] > nums[j + 1]:\n            tmp = nums[j]\n            nums[j] = nums[j + 1]\n            nums[j + 1] = tmp\nprint("Отсортировано:", nums)'
  },
  {
    keys: ['rpg', 'рпг', 'бой', 'урон', 'враг', 'игр', 'hp', 'здоров'],
    title: 'Игровая боевая система RPG',
    game: null,
    code: '# AI: Система расчёта урона и критических ударов\ndef battle_turn(hp, attack, armor):\n    dmg = attack - armor\n    if dmg < 1:\n        dmg = 1\n    hp = hp - dmg\n    if hp <= 0:\n        print("Победа! Противник повержен.")\n        return 0\n    else:\n        print("Нанесено урона:", dmg, "HP врага:", hp)\n        return hp\n\nhp = 80\nhp = battle_turn(hp, 30, 5)\nhp = battle_turn(hp, 65, 5)'
  },
  {
    keys: ['шифр', 'цезар', 'парол', 'crypt', 'хэш', 'безопас'],
    title: 'Криптография и генерация токенов',
    game: null,
    code: '# AI: Генератор защищённого ключа доступа\nalphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"\ntoken = ""\nseed = 17\nfor i in range(0, 12):\n    idx = (i * seed + 9) % 32\n    token = token + alphabet[idx]\nprint("Сгенерированный ключ:", token)'
  },
  {
    keys: ['матриц', 'таблиц', 'сетк', 'matrix', '2d'],
    title: 'Работа с 2D-матрицей',
    game: null,
    code: '# AI: Генерация и сумма диагонали матрицы 3x3\nmatrix = [[1, 2, 3], [4, 5, 6], [7, 8, 9]]\ndiag_sum = 0\nfor i in range(0, 3):\n    diag_sum = diag_sum + matrix[i][i]\n    print("Строка:", matrix[i])\nprint("Сумма главной диагонали:", diag_sum)'
  },
  {
    keys: ['гон', 'машин', 'race', 'car', 'нитро'],
    title: 'Векторные гонки на SVG',
    game: 'race',
    code: TPLS[0].code
  },
  {
    keys: ['змей', 'snake', 'аркад'],
    title: 'Векторная Змейка на SVG',
    game: 'snake',
    code: TPLS[1].code
  },
  {
    keys: ['фиб', 'прост', 'факториал', 'матем', 'числ'],
    title: 'Математический генератор (Фибоначчи)',
    game: null,
    code: TPLS[5].code
  }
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

    // Объявление функций
    let fn = l.match(/^(?:def|function|func|fun|fn)\s+([a-zA-Z0-9_]+)\s*\(([^)]*)\)\s*[:{]?$/);
    if (fn) {
      let [, name, args] = fn;
      if (d === 'python') out.push(pad() + `def ${name}(${args}):`);
      else if (['lua','javascript','typescript'].includes(d)) out.push(pad() + `function ${name}(${args}) {`);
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

    // Цикл while
    let wm = l.match(/^while\s*\(?(.+?)\)?\s*(?:do|:|\{)?$/i);
    if (wm) {
      let cond = wm[1].trim();
      if (d === 'python') out.push(pad() + `while ${cond}:`);
      else if (d === 'pascal') out.push(pad() + `while (${cond}) do begin`);
      else if (d === 'lua') out.push(pad() + `while ${cond} do`);
      else if (d === 'ruby') out.push(pad() + `while ${cond}`);
      else if (d === 'go') out.push(pad() + `for ${cond} {`);
      else if (d === 'rust') out.push(pad() + `while ${cond} {`);
      else out.push(pad() + `while (${cond}) {`);
      ind++; continue;
    }

    // Условия if / else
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

    let ret = l.match(/^return\s+(.+)$/);
    if (ret) {
      out.push(pad() + `return ${ret[1]}` + (['python','ruby','lua','go','rust','swift','kotlin'].includes(d) ? '' : ';'));
      continue;
    }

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
    let js = (s === 'javascript' ? code : transpile(code, s, 'javascript'))
      .replace(/console\.log\(/g, '__p(')
      .replace(/\/\//g, '/');
    new Function('__p', js)((...a) => log('  ' + a.join(' '), 'ok'));
  } catch (e) {
    log('ℹ Симуляция: ' + e.message, 'wrn');
  }
}

// =========================================================================
// AI ENGINE v3.2: Генерация, Авто-фикс, Оптимизация и Объяснение кода
// =========================================================================
function aiDetectTargetLang(q) {
  const map = [
    ['rust', 'раст', 'rust'], ['cpp', 'c++', 'си++'], ['csharp', 'c#', 'си#'],
    ['go', 'golang'], ['typescript', 'ts'], ['javascript', 'js', 'скрипт'],
    ['pascal', 'паскал'], ['java', 'джав'], ['kotlin', 'котлин'],
    ['swift', 'свифт'], ['lua', 'луа'], ['ruby', 'руби'], ['php', 'пхп']
  ];
  for (const [id, ...aliases] of map) {
    if (aliases.some(a => q.includes(a))) return id;
  }
  return null;
}

function aiGenerate() {
  const rawQ = document.getElementById('aiIn').value.trim();
  const q = rawQ.toLowerCase();
  showTab('vTerm');

  if (!q) {
    log('🤖 AI: Введите описание задачи в поле выше (например: "бинарный поиск на Rust").', 'ai-msg');
    return;
  }

  const targetLang = aiDetectTargetLang(q);
  if (targetLang) {
    document.getElementById('dLang').value = targetLang;
  }

  let matched = AI_KNOWLEDGE.find(item => item.keys.some(k => q.includes(k)));
  let generatedCode = '';
  let taskTitle = '';

  if (matched) {
    generatedCode = matched.code;
    taskTitle = matched.title;
    curGame = matched.game || null;
  } else {
    // Динамический синтез функции по произвольному запросу
    const numMatch = q.match(/(\d+)/);
    const limit = numMatch ? Math.min(50, Math.max(3, Number(numMatch[1]))) : 5;
    taskTitle = `Пользовательский алгоритм (${rawQ})`;
    curGame = null;
    generatedCode = `# AI Синтез: ${rawQ}\ndef solve_task(limit):\n    total = 0\n    for i in range(1, limit + 1):\n        total = total + i * 2\n        print("Шаг:", i, "Накоплено:", total)\n    return total\n\nsolve_task(${limit})`;
  }

  document.getElementById('sLang').value = 'python';
  document.getElementById('src').value = generatedCode;
  doTranspile();

  log(`🤖 AI Сгенерировал: <b>${taskTitle}</b>` + (targetLang ? ` ➔ переведено на <b>${targetLang.toUpperCase()}</b>` : ''), 'ai-msg');
}

function aiAutoFix() {
  showTab('vTerm');
  const srcEl = document.getElementById('src');
  const lang = document.getElementById('sLang').value;
  let lines = srcEl.value.split('\n');
  let fixes = 0;

  lines = lines.map(raw => {
    let l = raw;
    const tr = l.trim();
    if (!tr || tr.startsWith('#') || tr.startsWith('//')) return l;

    // 1. Исправление пропущенного двоеточия в Python (if, for, while, def, else)
    if (lang === 'python' && /^(def|if|elif|else|for|while)\b/.test(tr) && !tr.endsWith(':')) {
      l = l + ':';
      fixes++;
    }
    // 2. Исправление одинарного '=' внутри условия if (if x = 5 -> if x == 5)
    if (/^\s*if\b/.test(l) && /[^=!<>]=[^=]/.test(l)) {
      l = l.replace(/([^=!<>])=([^=])/, '$1==$2');
      fixes++;
    }
    // 3. Балансировка незакрытых круглых скобок '(' -> ')'
    const openP = (l.match(/\(/g) || []).length;
    const closeP = (l.match(/\)/g) || []).length;
    if (openP > closeP) {
      l = l + ')'.repeat(openP - closeP);
      fixes++;
    }
    return l;
  });

  srcEl.value = lines.join('\n');
  doTranspile();
  if (fixes > 0) log(`🛠 AI-Фикс: исправлено проблем синтаксиса — <b>${fixes}</b>.`, 'ai-msg');
  else log('🛠 AI-Фикс: грубых синтаксических ошибок не обнаружено, код в порядке!', 'ok');
}

function aiOptimize() {
  showTab('vTerm');
  const srcEl = document.getElementById('src');
  let lines = srcEl.value.split('\n');
  let cleaned = [];
  let saved = 0;

  for (let raw of lines) {
    let l = raw.replace(/\s+$/, '');
    // Удаляем лишние пустые строки подряд
    if (!l.trim() && cleaned.length > 0 && !cleaned[cleaned.length - 1].trim()) {
      saved++;
      continue;
    }
    // Упрощаем x = x + 1 -> x += 1
    const inc = l.match(/^(\s*)([a-zA-Z0-9_]+)\s*=\s*\2\s*\+\s*(.+)$/);
    if (inc) {
      l = `${inc[1]}${inc[2]} += ${inc[3]}`;
      saved++;
    }
    cleaned.push(l);
  }

  srcEl.value = cleaned.join('\n');
  doTranspile();
  log(`⚡ AI-Оптимизатор: код очищен и сокращён (улучшений: <b>${saved}</b>).`, 'ai-msg');
}

function aiExplain() {
  showTab('vTerm');
  const code = document.getElementById('src').value;
  const lines = code.split('\n').map(l => l.trim()).filter(l => l && !l.startsWith('#') && !l.startsWith('//'));

  const funcs = lines.filter(l => /^(def|function|func|fun|fn)\b/.test(l)).length;
  const loops = lines.filter(l => /^(for|while)\b/.test(l)).length;
  const conds = lines.filter(l => /^if\b/.test(l)).length;
  const prints = lines.filter(l => /^(print|console\.log|writeln|fmt\.Println|cout)/.test(l)).length;

  log('🧠 <b>AI-Разбор текущего алгоритма:</b>', 'ai-msg');
  log(`  • Активных строк кода: <b>${lines.length}</b>`, 'inf');
  log(`  • Объявлено функций: <b>${funcs}</b> | Циклов: <b>${loops}</b> | Условий: <b>${conds}</b>`, 'inf');
  log(`  • Точек вывода данных: <b>${prints}</b>`, 'inf');
  if (loops >= 2) log('  • Сложность: обнаружены вложенные/множественные циклы (проверьте нагрузку).', 'wrn');
  else log('  • Сложность: линейная или логарифмическая — работает максимально быстро.', 'ok');
}

// =========================================================================
// Векторный игровой SVG-движок
// =========================================================================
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

function loadTpl(t) {
  document.getElementById('sLang').value = t.lang;
  document.getElementById('src').value = t.code;
  curGame = t.game || null;
  doTranspile();
}

function initApp() {
  const sSel = document.getElementById('sLang');
  const dSel = document.getElementById('dLang');

  const cg = document.getElementById('cgrid');
  let cExp = '';
  ['C','(',')','/','7','8','9','*','4','5','6','-','1','2','3','+','0','.','%','='].forEach(k => {
    const b = document.createElement('button');
    b.type = 'button';
    b.textContent = k;
    b.onclick = () => {
      const sc = document.getElementById('cscr');
      if (k === 'C') { cExp = ''; sc.textContent = '0'; }
      else if (k === '=') { try { cExp = String(Function('return (' + cExp + ')')()); sc.textContent = cExp; } catch { sc.textContent = 'Err'; cExp = ''; } }
      else { cExp += k; sc.textContent = cExp; }
    };
    cg.appendChild(b);
  });

  document.addEventListener('click', e => {
    const btn = e.target.closest('button');
    if (!btn) return;

    if (btn.id === 'btnTranspile') doTranspile();
    else if (btn.id === 'btnRun') runCode();
    else if (btn.id === 'btnFlow') buildFlow();
    else if (btn.id === 'btnAi') aiGenerate();
    else if (btn.id === 'btnAiFix') aiAutoFix();
    else if (btn.id === 'btnAiOpt') aiOptimize();
    else if (btn.id === 'btnAiExplain') aiExplain();
    else if (btn.id === 'btnSwap') {
      [sSel.value, dSel.value] = [dSel.value, sSel.value];
      document.getElementById('src').value = document.getElementById('dst').value;
      doTranspile();
    } else if (btn.id === 'btnExport') {
      const ext = LANG_EXT[dSel.value] || '.txt';
      const a = document.createElement('a');
      a.href = URL.createObjectURL(new Blob([document.getElementById('dst').value], { type: 'text/plain' }));
      a.download = 'sata_output' + ext;
      a.click();
    } else if (btn.id === 'btnDocs') {
      document.getElementById('ideView').style.display = 'none';
      document.getElementById('aiBar').style.display = 'none';
      document.getElementById('docsView').classList.add('act');
    } else if (btn.id === 'btnBackIde') {
      document.getElementById('docsView').classList.remove('act');
      document.getElementById('ideView').style.display = 'grid';
      document.getElementById('aiBar').style.display = 'flex';
    } else if (btn.dataset.tpl !== undefined) {
      loadTpl(TPLS[Number(btn.dataset.tpl)]);
    } else if (btn.dataset.copy) {
      navigator.clipboard?.writeText(document.getElementById(btn.dataset.copy).value);
      const old = btn.textContent;
      btn.textContent = 'Готово!';
      setTimeout(() => btn.textContent = old, 900);
    } else if (btn.dataset.v) {
      showTab(btn.dataset.v);
    } else if (btn.id === 'padLeft') handleMove('L');
    else if (btn.id === 'padRight') handleMove('R');
    else if (btn.id === 'padUp') handleMove('U');
    else if (btn.id === 'padDown') handleMove('D');
  });

  document.getElementById('aiIn').addEventListener('keydown', e => {
    if (e.key === 'Enter') aiGenerate();
  });

  window.addEventListener('keydown', e => {
    if (document.activeElement.tagName === 'TEXTAREA' || document.activeElement.tagName === 'INPUT') return;
    if (['ArrowLeft','KeyA'].includes(e.code)) handleMove('L');
    if (['ArrowRight','KeyD'].includes(e.code)) handleMove('R');
    if (['ArrowUp','KeyW','Space'].includes(e.code)) handleMove('U');
    if (['ArrowDown','KeyS'].includes(e.code)) handleMove('D');
  });

  sSel.onchange = doTranspile;
  dSel.onchange = doTranspile;
  document.getElementById('src').oninput = doTranspile;

  loadTpl(TPLS[0]);
  log('🚀 SATA-transp Lite v3.2 (AI Engine) готова!', 'ok');
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initApp);
} else {
  initApp();
}
