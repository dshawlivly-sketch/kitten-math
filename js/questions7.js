/* Question bank for Unit 7: Division Strategies with Multi-Digit Dividends and 1-Digit Divisors.
 *
 * Lessons 7-1 … 7-8, plus a mid-unit check-up and a unit review. Same question shape as
 * js/questions.js, with one more kind:
 *   kind: 'fields' — html holds [[0]], [[1]] … placeholders that become fill-in boxes,
 *                    and want[] lists the number each box must hold.
 */
(function () {
  'use strict';

  const { R, pick, fmt, B, shuffle, mc, BOX } = window.KM.util;
  const unitWord = (z) => ({ 10: 'tens', 100: 'hundreds', 1000: 'thousands' }[z]);

  /** Partial quotients by place value: 1,550 ÷ 5 → 5 × 300, then 5 × 10. */
  function pq(n, d) {
    let left = n;
    const steps = [];
    [1000, 100, 10, 1].forEach((z) => {
      const k = Math.floor(left / (d * z));
      if (k > 0) {
        steps.push({ part: k * z, prod: d * k * z, before: left, left: left - d * k * z });
        left -= d * k * z;
      }
    });
    return { steps, q: Math.floor(n / d), r: n % d };
  }
  /** Worked solution text for n ÷ d. */
  function solve(n, d) {
    const p = pq(n, d);
    const lines = p.steps.map((s) => `${d} × ${fmt(s.part)} = ${fmt(s.prod)}, leaving ${fmt(s.left)}`).join('; ');
    const sum = p.steps.length > 1 ? `${p.steps.map((s) => fmt(s.part)).join(' + ')} = ${fmt(p.q)}` : `${fmt(p.q)}`;
    return `${fmt(n)} ÷ ${d}: ${lines}. Partial quotients: ${sum}${p.r ? `, with a remainder of ${p.r}` : ''}.`;
  }

  /* number makers */
  const exact2 = () => { const d = R(2, 8); const q = R(11, Math.floor(99 / d)); return { d, q, n: d * q }; };
  const exact3 = () => {
    for (;;) { const d = R(3, 9); const q = R(12, 98); const n = d * q; if (n >= 104 && n <= 999 && q % 10 !== 0) return { d, q, n }; }
  };
  const exact4 = () => {
    for (;;) {
      const d = R(2, 9); const q = R(140, 3200); const n = d * q;
      if (n >= 1000 && n <= 9999 && pq(n, d).steps.length <= 3 && pq(n, d).steps.length >= 2) return { d, q, n };
    }
  };
  const rem = (lo, hi) => {
    for (;;) {
      const d = R(3, 9); const q = R(lo, hi); const r = R(1, d - 1); const n = d * q + r;
      if (r !== q && r !== q + 1 && pq(n, d).steps.length <= 3) return { d, q, r, n };
    }
  };

  /* ───────────────────────── 7-1 Divide multiples of 10, 100, 1,000 ───────────────────────── */

  const L1 = { skill: 'divmult', host: 'capybara' };
  const zeroTrap = (d, k) => ((d * k) % 10 === 0 ? ' Careful: the basic fact already ends in a zero, so don\'t just count zeros!' : '');

  function divBare() {
    const d = R(2, 9), k = R(2, 9), z = pick([10, 100, 1000]);
    const n = d * k * z;
    return {
      ...L1, word: false, kind: 'num', answer: k * z,
      text: `Use a basic fact and place value.<div class="eq">${fmt(n)} ÷ ${d} = ${BOX}</div>`,
      hints: [
        `There is a basic division fact hiding in this problem. Cover the zeros in ${B(n)} — what fact do you see?`,
        `${B(n)} is the same as ${d * k} ${unitWord(z)}. So you are sharing ${d * k} ${unitWord(z)} into ${d} equal groups.`,
        `Work out ${d * k} ÷ ${d} first. Your answer is that many <b>${unitWord(z)}</b> — write it as a regular number.${zeroTrap(d, k)}`,
      ],
      explain: `${d * k} ÷ ${d} = ${k}, so ${d * k} ${unitWord(z)} ÷ ${d} = ${k} ${unitWord(z)} = ${B(k * z)}.`,
    };
  }

  function divPattern() {
    const d = R(2, 9), k = R(2, 9), m = d * k;
    return {
      ...L1, word: false, kind: 'num', answer: k * 1000,
      text: `Finish the pattern.<div class="eq small">${m} ÷ ${d} = ${k}<br>${fmt(m * 10)} ÷ ${d} = ${k * 10}<br>` +
        `${fmt(m * 100)} ÷ ${d} = ${k * 100}<br>${fmt(m * 1000)} ÷ ${d} = ${BOX}</div>`,
      hints: [
        `Look down the pattern. What stays the same in every quotient, and what changes?`,
        `Each time the dividend gets 10 times as big, what happens to the quotient?`,
        `The last line is ${m} <b>thousands</b> ÷ ${d}. How many thousands is that? Now write that number.`,
      ],
      explain: `${m} ÷ ${d} = ${k}, so ${m} thousands ÷ ${d} = ${k} thousands = ${B(k * 1000)}.`,
    };
  }

  function divPlace() {
    const d = R(2, 9), k = R(2, 9), z = pick([10, 100]), m = d * k;
    return {
      ...L1, word: false, kind: 'fields', want: [k, k * z], answer: k * z,
      text: `Fill in both boxes.`,
      html: `<div class="inline-eq">${m} ${unitWord(z)} ÷ ${d} = [[0]] ${unitWord(z)}<br>so ${fmt(m * z)} ÷ ${d} = [[1]]</div>`,
      hints: [
        `Start with the first line. It is just a basic fact, with the word “${unitWord(z)}” after it.`,
        `${m} ÷ ${d} tells you how many ${unitWord(z)} are in each group.`,
        `For the second box, write your number of ${unitWord(z)} as a regular number.${zeroTrap(d, k)}`,
      ],
      explain: `${m} ${unitWord(z)} ÷ ${d} = ${k} ${unitWord(z)}, and ${k} ${unitWord(z)} = ${B(k * z)}.`,
    };
  }

  function divRelated() {
    const d = R(2, 9), k = R(2, 9), z = pick([10, 100, 1000]), n = d * k * z;
    return {
      ...L1, word: false, kind: 'num', answer: k * z,
      text: `Use multiplication to help you divide.<div class="eq small">${d} × ${BOX} = ${fmt(n)}<br>so ${fmt(n)} ÷ ${d} = ${BOX}</div>The same number goes in both boxes. What is it?`,
      hints: [
        `Multiplication and division are related. If you know the missing factor, you know the quotient.`,
        `Think about the basic fact: ${d} × ? = ${d * k}.`,
        `Now decide whether the missing factor is that many tens, hundreds, or thousands. Check by multiplying it by ${d}.`,
      ],
      explain: `${d} × ${k} = ${d * k}, so ${d} × ${fmt(k * z)} = ${fmt(n)}. That means ${fmt(n)} ÷ ${d} = ${B(k * z)}.`,
    };
  }

  function vocabParts() {
    const d = R(3, 9), k = R(3, 9), n = d * k;
    const which = pick([
      { num: n, word: 'dividend', why: 'the number being divided' },
      { num: d, word: 'divisor', why: 'the number you divide by' },
      { num: k, word: 'quotient', why: 'the answer to a division problem' },
    ]);
    if (d === k) return vocabParts();
    return mc({
      ...L1, word: false,
      text: `In the equation<div class="eq">${n} ÷ ${d} = ${k}</div>the number ${B(which.num)} is the…`,
      hints: [
        `Every division equation has three parts: the number being divided, the number you divide by, and the answer.`,
        `Where is ${which.num} in the equation — first, second, or after the equals sign?`,
        `“Divi<b>dend</b>” comes first, “divi<b>sor</b>” is what you divide by, and the “quotient” is the answer.`,
      ],
      explain: `${which.num} is the <b>${which.word}</b> — ${which.why}.`,
    }, which.word, ['dividend', 'divisor', 'quotient', 'remainder']);
  }

  function divWord(name) {
    const d = R(3, 9), k = R(2, 9), z = pick([10, 100, 100, 1000]);
    const n = d * k * z;
    const stories = {
      10: [
        `Cocoa bakes ${B(n)} gingerbread cookies and packs them equally into ${B(d)} tins. How many cookies go in each tin?`,
        `${name} hangs ${B(n)} candy canes equally on ${B(d)} trees. How many candy canes go on each tree?`,
        `The carolers sing for ${B(n)} minutes over ${B(d)} evenings. They sing the same amount each evening. How many minutes do they sing each evening?`,
      ],
      100: [
        `The elves wrap ${B(n)} presents in ${B(d)} days. They wrap the same number each day. How many presents do they wrap each day?`,
        `${B(n)} ornaments are packed equally into ${B(d)} crates. How many ornaments are in each crate?`,
        `Jingle Bell Village strings ${B(n)} lights equally along ${B(d)} streets. How many lights go on each street?`,
      ],
      1000: [
        `Santa's sleigh flies ${B(n)} miles in ${B(d)} hours. It flies the same distance each hour. How far does it fly in one hour?`,
        `The toy workshop uses ${B(n)} buttons to make ${B(d)} giant toy trains. Each train uses the same number. How many buttons are on each train?`,
        `The snow machine makes ${B(n)} snowflakes in ${B(d)} minutes, the same number each minute. How many snowflakes does it make each minute?`,
      ],
    };
    return {
      ...L1, word: true, kind: 'num', answer: k * z,
      text: pick(stories[z]),
      hints: [
        `Picture the story: one big amount is being split into ${d} equal groups. Which operation splits things into equal groups?`,
        `You need ${fmt(n)} ÷ ${d}. That looks big — can you spot a basic fact hiding inside ${fmt(n)}?`,
        `Find ${d * k} ÷ ${d} first. Then remember ${fmt(n)} is ${d * k} <b>${unitWord(z)}</b>, so your answer is that many ${unitWord(z)}.${zeroTrap(d, k)}`,
      ],
      explain: `${fmt(n)} ÷ ${d} = ${d * k} ${unitWord(z)} ÷ ${d} = ${k} ${unitWord(z)} = ${B(k * z)}.`,
    };
  }

  /* ───────────────────────── 7-2 Estimate quotients ───────────────────────── */

  const L2 = { skill: 'divest', host: 'capybara' };

  /** A dividend that sits clearly nearest to one compatible number (d × k × z). */
  function near() {
    for (;;) {
      const d = R(3, 9), k = R(2, 9), z = pick([10, 100]);
      const base = d * k * z, step = d * z;
      const off = R(Math.ceil(step * 0.06), Math.floor(step * 0.3)) * pick([-1, 1]);
      const n = base + off;
      if (n >= 104 && n % 10 !== 0 && n % d !== 0) return { d, k, z, base, n, step };
    }
  }
  /** A dividend between two compatible numbers, clearly closer to one of them. */
  function between() {
    for (;;) {
      const d = R(3, 9), k = R(2, 8), z = pick([10, 100]);
      const lowN = d * k * z, highN = d * (k + 1) * z, step = d * z;
      const up = Math.random() < 0.5;
      const n = up ? highN - R(Math.ceil(step * 0.1), Math.floor(step * 0.3)) : lowN + R(Math.ceil(step * 0.1), Math.floor(step * 0.3));
      if (n >= 104 && n % d !== 0) return { d, z, n, lowN, highN, low: k * z, high: (k + 1) * z, up };
    }
  }

  function estWordQ(name) {
    const { d, k, z, base, n } = near();
    const story = pick([
      `The elves have ${B(n)} toy cars to load equally onto ${B(d)} sleds. <b>About</b> how many toy cars go on each sled?`,
      `Cocoa pours ${B(n)} cups of hot cocoa over ${B(d)} nights at the café, about the same each night. <b>About</b> how many cups is that each night?`,
      `${name} has ${B(n)} holiday stickers to share equally among ${B(d)} friends. <b>About</b> how many stickers does each friend get?`,
      `The village collects ${B(n)} cans for the food drive and packs ${B(d)} cans in each bag. <b>About</b> how many bags do they need?`,
    ]);
    return {
      ...L2, word: true, kind: 'num', answer: k * z,
      text: story + `<div class="note">Estimate with a compatible number close to ${fmt(n)}.</div>`,
      hints: [
        `The word “about” tells you to <b>estimate</b>. You do not need the exact answer! Which two numbers will you divide?`,
        `A compatible number is close to ${fmt(n)} and easy to divide by ${d}. Think of basic facts for ${d}: which product is close to the front of ${fmt(n)}?`,
        `Once you swap ${fmt(n)} for a friendly multiple of ${d}, divide using the basic fact and place value.`,
      ],
      explain: `${fmt(n)} is close to ${fmt(base)}, and ${fmt(base)} ÷ ${d} = ${B(k * z)}. So the answer is about ${fmt(k * z)}.`,
    };
  }

  function estCompat() {
    const { d, k, z, base, n } = near();
    const good = `${fmt(base)} ÷ ${d}`;
    const r = (x) => Math.round(n / x) * x;
    const wrongs = shuffle([
      `${fmt(d * (k + (n > base ? -1 : 1)) * z)} ÷ ${d}`,
      `${fmt(r(z * 10) || z * 10)} ÷ ${d}`,
      `${fmt(r(z))} ÷ ${d}`,
      `${fmt(base)} ÷ ${d === 9 ? 10 : d + 1}`,
    ]);
    return mc({
      ...L2, word: false,
      text: `Which compatible numbers are the best choice for estimating<div class="eq">${fmt(n)} ÷ ${d}</div>`,
      hints: [
        `Compatible numbers should be <b>close</b> to the real numbers and <b>easy</b> to divide.`,
        `Keep the divisor ${d}. Then look for a number near ${fmt(n)} that ${d} divides evenly, using a basic fact.`,
        `Test each choice: can you divide it in your head with a basic fact? Is it still close to ${fmt(n)}?`,
      ],
      explain: `${fmt(base)} is close to ${fmt(n)} and uses the basic fact ${d * k} ÷ ${d} = ${k}. So ${B(good)} is the best choice.`,
    }, good, wrongs);
  }

  function estRange(name) {
    const { d, n, lowN, highN, low, high } = between();
    const story = pick([
      `The workshop packs ${B(n)} jingle bells equally into ${B(d)} boxes.`,
      `${B(n)} cookies are shared equally among ${B(d)} classrooms.`,
      `${name} strings ${B(n)} beads equally onto ${B(d)} garlands.`,
    ]);
    return {
      ...L2, word: true, kind: 'fields', want: [low, high], answer: high,
      text: `${story} Estimate a <b>range</b> for the quotient. Use one compatible number less than ${fmt(n)} and one greater.`,
      html: `<div class="inline-eq">${fmt(n)} ÷ ${d} is between [[0]] and [[1]]</div>`,
      hints: [
        `A range is two estimates: one that is too low and one that is too high. The real quotient is in between.`,
        `Count by basic facts of ${d}. Which two multiples of ${d} (with zeros) is ${fmt(n)} between?`,
        `Divide the smaller compatible number by ${d} for the first box, and the greater one by ${d} for the second box.`,
      ],
      explain: `${fmt(lowN)} ÷ ${d} = ${fmt(low)} and ${fmt(highN)} ÷ ${d} = ${fmt(high)}. Since ${fmt(n)} is between ${fmt(lowN)} and ${fmt(highN)}, the quotient is between ${B(low)} and ${B(high)}.`,
    };
  }

  function estCloser() {
    const { d, n, lowN, highN, low, high, up } = between();
    return mc({
      ...L2, word: false,
      text: `${fmt(lowN)} ÷ ${d} = ${fmt(low)} and ${fmt(highN)} ÷ ${d} = ${fmt(high)}. So ${B(`${fmt(n)} ÷ ${d}`)} is between ${fmt(low)} and ${fmt(high)}. Which is it <b>closer</b> to?`,
      hints: [
        `The quotient is closer to the estimate whose dividend is closer to ${fmt(n)}.`,
        `How far is ${fmt(n)} from ${fmt(lowN)}? How far is it from ${fmt(highN)}?`,
        `Subtract to find both distances on your sketchpad. The smaller distance wins.`,
      ],
      explain: `${fmt(n)} is closer to ${fmt(up ? highN : lowN)} than to ${fmt(up ? lowN : highN)}, so the quotient is closer to ${B(up ? high : low)}.`,
    }, `Closer to ${fmt(up ? high : low)}`, [`Closer to ${fmt(up ? low : high)}`, `Exactly halfway between`]);
  }

  function estReasonableDiv() {
    const { d, q, n } = exact3();
    const kind = pick(['ok', 'big', 'small']);
    const claim = kind === 'ok' ? q : kind === 'big' ? q * 10 : Math.max(1, Math.round(q / 10));
    const who = pick(['Mia', 'Leo', 'Ava', 'Kenji', 'Rosa']);
    const good = { ok: `Yes — it is close to an estimate`, big: `No — it is much too big`, small: `No — it is much too small` };
    return mc({
      ...L2, word: true,
      text: `${who} divided ${B(n)} ÷ ${B(d)} and got ${B(claim)}. Use an estimate to check. Is ${who}'s answer reasonable?`,
      hints: [
        `You don't need to divide exactly. An estimate can tell you if an answer makes sense.`,
        `Pick a compatible number close to ${n} that is easy to divide by ${d}. Write your estimate on the sketchpad.`,
        `Compare your estimate with ${fmt(claim)}. Are they close, or is one about 10 times the other?`,
      ],
      explain: `${n} ÷ ${d} is exactly ${q}. ${who}'s answer of ${fmt(claim)} is ` +
        (kind === 'ok' ? `right in line with an estimate, so it <b>is reasonable</b>.` : kind === 'big' ? `about 10 times too big, so it is <b>not reasonable</b>.` : `about 10 times too small, so it is <b>not reasonable</b>.`),
    }, good[kind], Object.values(good));
  }

  function vocabCompatDiv() {
    return mc({
      ...L2, word: false,
      text: `A <b>compatible number</b> is…`,
      hints: [
        `“Compatible” means things that work well together.`,
        `Think about estimating 3,358 ÷ 7. Why would you use 3,500 instead?`,
        `Look for the choice about a number that makes it <b>easy to find an estimate</b>.`,
      ],
      explain: `A compatible number is a number close to the real one that makes it easy to find an estimate — like using 3,500 ÷ 7 for 3,358 ÷ 7.`,
    }, `A number that makes it easy to find an estimate`,
    [`The amount left over after dividing`, `The number being divided`, `The exact answer to a division problem`]);
  }

  /* ───────────────────────── 7-3 Find equal shares (2-digit ÷ 1-digit) ───────────────────────── */

  const L3 = { skill: 'divshare', host: 'capybara' };
  const shareHints = (n, d) => [
    `What is being shared or grouped in the story? Which two numbers will you divide?`,
    `Try sharing ${n} in two rounds. First give each of the ${d} groups <b>10</b>. How many is that altogether, and how many are still left?`,
    `Now share what is left equally among the ${d} groups. Add that to the 10 each group already has.`,
  ];
  const shareExplain = (n, d, q) => `Give each group 10: ${d} × 10 = ${d * 10}, leaving ${n - d * 10}. Then ${n - d * 10} ÷ ${d} = ${q - 10}. So ${n} ÷ ${d} = 10 + ${q - 10} = ${B(q)}.`;
  const teen = () => { const d = R(3, 7); const q = R(11, Math.min(19, Math.floor(99 / d))); return { d, q, n: d * q }; };

  function shareBare() {
    const { d, q, n } = teen();
    return {
      ...L3, word: false, kind: 'num', answer: q,
      text: `Find the equal shares.<div class="eq">${n} ÷ ${d} = ${BOX}</div>`,
      hints: [`Think of ${n} counters shared equally into ${d} groups. You could draw them on your sketchpad!`, ...shareHints(n, d).slice(1)],
      explain: shareExplain(n, d, q),
    };
  }

  function shareWord(name) {
    const { d, q, n } = teen();
    const sharing = Math.random() < 0.55;
    const story = sharing ? pick([
      `${name} bakes ${B(n)} sugar cookies and shares them equally among ${B(d)} plates. How many cookies go on each plate?`,
      `${B(d)} elves equally share ${B(n)} jingle bells. How many bells does each elf get?`,
      `Holly uses ${B(n)} beads to make ${B(d)} bracelets. Each bracelet has the same number of beads. How many beads are in each bracelet?`,
      `Cocoa scores ${B(n)} points in ${B(d)} snowball games. He scores the same number each game. How many points does he score in each game?`,
    ]) : pick([
      `There are ${B(n)} singers in the holiday chorus. The conductor puts ${B(d)} singers in each row. How many rows are there?`,
      `${name} has ${B(n)} ornaments. She puts ${B(d)} ornaments in each box. How many boxes does she fill?`,
      `${B(n)} reindeer treats are packed with ${B(d)} treats in each bag. How many bags are there?`,
    ]);
    return { ...L3, word: true, kind: 'num', answer: q, text: story, hints: shareHints(n, d), explain: shareExplain(n, d, q) };
  }

  function shareError() {
    let d, ones, tens;
    do { d = pick([3, 4, 6, 7, 8]); ones = R(1, 3); tens = pick([10, 20]); } while (d * (tens + ones) > 99);
    const q = tens + ones, n = d * q;
    const who = pick(['Marcie', 'Theo', 'Nora']);
    return mc({
      ...L3, word: true,
      text: `${who} says ${B(`${n} ÷ ${d} = ${tens}`)}. Do you agree?`,
      hints: [
        `Check division with multiplication. What is ${d} × ${tens}?`,
        `Is ${d} × ${tens} equal to ${n}, or is something still left to share?`,
        `If some are left over, can they be shared equally among the ${d} groups too?`,
      ],
      explain: `${d} × ${tens} = ${d * tens}, but there are ${n}. The ${n - d * tens} left can be shared too: ${n - d * tens} ÷ ${d} = ${ones}. So ${n} ÷ ${d} = ${B(q)}, not ${tens}.`,
    }, `No — ${d} × ${tens} is only ${d * tens}, so there are still ${n - d * tens} left to share`,
    [`Yes — ${d} × ${tens} = ${n}`, `No — the quotient should be ${tens - ones}`, `Yes — you can ignore the ones`]);
  }

  function shareLeft() {
    const { d, n } = teen();
    return {
      ...L3, word: true, kind: 'num', answer: n - d * 10,
      text: `Holly has ${B(n)} apples to share equally into ${B(d)} baskets. She puts 1 apple into each basket, and does that ${B(10)} times. How many apples are still <b>left to share</b>?`,
      hints: [
        `Each time around, Holly uses 1 apple for every basket. How many apples is that for one time around?`,
        `She goes around 10 times. How many apples has she handed out so far?`,
        `Start with all the apples and take away the ones she already handed out.`,
      ],
      explain: `10 rounds of ${d} apples is ${d} × 10 = ${d * 10}. Then ${n} − ${d * 10} = ${B(n - d * 10)} apples left to share.`,
    };
  }

  function shareCheck() {
    const { d, q, n } = teen();
    return mc({
      ...L3, word: false,
      text: `Which multiplication equation can you use to <b>check</b><div class="eq">${n} ÷ ${d} = ${q}</div>`,
      hints: [
        `Multiplication undoes division. If ${n} is split into ${d} equal groups of ${q}…`,
        `…then ${d} groups of ${q} should put you right back at the total.`,
        `Which choice multiplies the divisor by the quotient and gives the dividend?`,
      ],
      explain: `${d} groups of ${q} make ${n}, so ${B(`${d} × ${q} = ${n}`)} checks the division.`,
    }, `${d} × ${q} = ${n}`, [`${d} × ${n} = ${d * n}`, `${q} × ${n} = ${fmt(q * n)}`, `${d} + ${q} = ${d + q}`]);
  }

  /* ───────────────────────── 7-4 / 7-5 Partial quotients ───────────────────────── */

  const L4 = { skill: 'divpq', host: 'capybara' };
  const L5 = { skill: 'div4', host: 'bunny' };

  function ladderHtml(n, d, p) {
    const rows = [`<span class="lnum">${fmt(n)}</span><span class="lnote"></span>`];
    p.steps.forEach((s, i) => {
      rows.push(`<span class="lnum sub">− ${fmt(s.prod)}</span><span class="lnote">(${d} × [[${i}]])</span>`);
      rows.push(`<span class="lnum">${fmt(s.left)}</span><span class="lnote"></span>`);
    });
    return `<div class="pq"><div class="ladder">${rows.join('')}</div>` +
      `<div class="pq-total"><span>Add the partial quotients:<br><b>${fmt(n)} ÷ ${d} =</b></span>[[${p.steps.length}]]</div></div>`;
  }
  function amdHtml(n, d, p) {
    return `<div class="pq"><div class="amd"><span class="amd-d">${d}</span>${p.steps.map((s, i) =>
      `<div class="amd-col" style="flex:${1 + String(s.prod).length}">[[${i}]]<div class="amd-box b${i}">${fmt(s.prod)}</div></div>`).join('')}</div>` +
      `<div class="pq-total"><span>Add the tops:<br><b>${fmt(n)} ÷ ${d} =</b></span>[[${p.steps.length}]]</div></div>`;
  }
  const pqHints = (n, d) => [
    `Partial quotients means dividing in easy chunks. Each chunk asks: “${d} times <i>what</i> gives this amount?”`,
    `Look at the number being subtracted on each line. Use a basic fact for ${d}, then count the zeros.`,
    `When every box in the steps is filled, add those partial quotients together to get the final quotient.`,
  ];

  function pqLadder(base, nums) {
    const { d, n } = nums();
    const p = pq(n, d);
    return {
      ...base, word: false, kind: 'fields', want: p.steps.map((s) => s.part).concat([p.q]), answer: p.q,
      text: `Fill in the partial quotients for ${B(`${fmt(n)} ÷ ${d}`)}.`,
      html: ladderHtml(n, d, p), hints: pqHints(n, d), explain: solve(n, d),
    };
  }
  function pqArea(name) {
    const { d, n } = exact4();
    const p = pq(n, d);
    return {
      ...L5, word: true, kind: 'fields', want: p.steps.map((s) => s.part).concat([p.q]), answer: p.q,
      text: `Holly's wrapping station has ${B(n)} bows. Each gift basket gets ${B(d)} bows. Fill in the area model to find how many baskets she can make.`,
      html: amdHtml(n, d, p),
      hints: [
        `In this area model the divisor ${d} is on the side and each box shows part of ${fmt(n)}. The top of each box is a partial quotient.`,
        `For each box ask: “${d} times <i>what</i> equals the number inside?” Use a basic fact, then count the zeros.`,
        `When all the tops are filled in, add them together. That sum is the quotient.`,
      ],
      explain: solve(n, d),
    };
  }

  function pqVocab() {
    return mc({
      ...L4, word: false,
      text: `What are <b>partial quotients</b>?`,
      hints: [
        `“Partial” means a <b>part</b> of something.`,
        `Think about 105 ÷ 5. First we took out 5 × 20, then 5 × 1. What were the 20 and the 1?`,
        `Look for the choice about <b>parts of the answer</b> found at each step and then added.`,
      ],
      explain: `Partial quotients are the partial answers you find at each step of dividing. You add them to get the final quotient.`,
    }, `Partial answers found at each step, which you add to get the quotient`,
    [`The amount left over after dividing`, `Numbers that are close to the real numbers`, `The number you divide by`]);
  }

  function pqChoice() {
    const { d, n } = exact3();
    const p = pq(n, d);
    if (p.steps.length !== 2) return pqChoice();
    const [t, o] = p.steps.map((s) => s.part);
    return mc({
      ...L4, word: false,
      text: `Which partial quotients can you add to find<div class="eq">${n} ÷ ${d}</div>`,
      hints: [
        `Start with tens. About how many tens of ${d}s fit into ${n}? Try ${d} × 10, ${d} × 20, ${d} × 30…`,
        `After you take out those tens, how much of ${n} is left? How many more ${d}s fit in that?`,
        `Check each choice by multiplying its sum by ${d}. Only one gets you back to ${n}.`,
      ],
      explain: `${d} × ${t} = ${d * t}, leaving ${n - d * t}. Then ${d} × ${o} = ${d * o}. So the partial quotients are ${B(`${t} + ${o}`)} = ${t + o}.`,
    }, `${t} + ${o}`, [`${t} + ${o * 10}`, `${t * 10} + ${o}`, `${t / 10} + ${o}`, `${t + 10} + ${o}`]);
  }

  function pqTooBig(base, nums, bigPart) {
    const { d, n } = nums();
    const small = bigPart / 10;
    const yes = Math.random() < 0.4;
    const part = yes ? small : bigPart;
    const who = pick(['Ralph', 'Marsha', 'Ivy', 'Owen']);
    const correct = yes
      ? `Yes — ${d} × ${fmt(part)} = ${fmt(d * part)}, which is less than ${fmt(n)}`
      : `No — ${d} × ${fmt(part)} = ${fmt(d * part)}, which is more than ${fmt(n)}`;
    return mc({
      ...base, word: true,
      text: `${who} wants to use ${B(part)} as the <b>first partial quotient</b> for ${B(`${fmt(n)} ÷ ${d}`)}. Can ${who} do that?`,
      hints: [
        `A partial quotient works only if its chunk fits inside the dividend.`,
        `How big is the chunk? Multiply ${d} × ${fmt(part)}.`,
        `Compare that product with ${fmt(n)}. You can only subtract a chunk that is not bigger than what you have.`,
      ],
      explain: `${d} × ${fmt(part)} = ${fmt(d * part)}. ` + (yes ? `That fits inside ${fmt(n)}, so it <b>can</b> be a partial quotient.` : `That is more than ${fmt(n)}, so it is <b>too big</b> to be a partial quotient.`),
    }, correct, [
      yes ? `No — ${fmt(part)} is too big` : `Yes — ${fmt(part)} is always a good first step`,
      yes ? `No — you must start with ${fmt(bigPart)}` : `Yes — because ${fmt(n)} has ${String(n).length} digits`,
      `No — partial quotients must be 1-digit numbers`,
    ]);
  }

  function pqWord(name) {
    const { d, q, n } = exact3();
    const story = pick([
      `The toy workshop has ${B(n)} toy soldiers. The elves put ${B(d)} soldiers in each box. How many boxes do they fill?`,
      `Cocoa puts ${B(n)} gumdrops equally onto ${B(d)} gingerbread houses. How many gumdrops go on each house?`,
      `${name} stacks ${B(n)} holiday cards into ${B(d)} equal piles. How many cards are in each pile?`,
      `${B(n)} helpers are divided into ${B(d)} equal teams to decorate the village. How many helpers are on each team?`,
      `${name} uses ${B(n)} beads to make ${B(d)} necklaces for her friends. Each necklace uses the same number. How many beads are on each necklace?`,
    ]);
    return {
      ...L4, word: true, kind: 'num', answer: q,
      text: story,
      hints: [
        `Is the story sharing equally or making equal groups? Either way, which two numbers do you divide?`,
        `Use partial quotients. Start with tens: what is the biggest ${d} × (some tens) that still fits inside ${n}?`,
        `Subtract that chunk on your sketchpad. Then ask how many ${d}s fit in what is left. Add your partial quotients.`,
      ],
      explain: solve(n, d),
    };
  }

  function bare4() {
    const { d, q, n } = exact4();
    return {
      ...L5, word: false, kind: 'num', answer: q,
      text: `Use partial quotients to solve.<div class="eq">${fmt(n)} ÷ ${d} = ${BOX}</div>`,
      hints: [
        `Think: how many ${d}s are in ${fmt(n)}? Start with the biggest easy chunk — hundreds or thousands.`,
        `Subtract that chunk on your sketchpad, then repeat with what is left: tens next, then ones.`,
        `Keep a list of your partial quotients at the side. When you reach 0, add the list.`,
      ],
      explain: solve(n, d),
    };
  }

  function word4(name) {
    const { d, q, n } = exact4();
    const story = pick([
      `The factory packs ${B(n)} ornaments. Each box holds ${B(d)} ornaments. How many boxes will the factory fill?`,
      `${B(n)} villagers come to the winter festival. They are split equally among ${B(d)} game stations. How many villagers are at each station?`,
      `${name} bought ${B(n)} inches of ribbon. She is wrapping ${B(d)} giant gifts, each with the same amount of ribbon. How many inches does she use for each gift?`,
      `The holiday fair sold ${B(n)} tickets in ${B(d)} weeks. The same number were sold each week. How many tickets were sold each week?`,
      `The village raised ${B('$' + fmt(n))} to share equally among ${B(d)} toy drives. How many dollars does each toy drive get?`,
    ]);
    return {
      ...L5, word: true, kind: 'num', answer: q,
      text: story,
      hints: [
        `One big total is split into equal parts. Which two numbers do you divide?`,
        `Use partial quotients. What is the biggest easy chunk of ${d}s — ${d} × 100? ${d} × 200? ${d} × 1,000? — that still fits in ${fmt(n)}?`,
        `Subtract the chunk, then keep going with what is left. Add all your partial quotients at the end.`,
      ],
      explain: solve(n, d),
    };
  }

  /* ───────────────────────── 7-6 Understand remainders ───────────────────────── */

  const L6 = { skill: 'divrem', host: 'bunny' };

  function qrBare(lo, hi) {
    const { d, q, r, n } = rem(lo, hi);
    return {
      ...L6, word: false, kind: 'fields', want: [q, r], answer: q,
      text: `Find the quotient and the remainder.`,
      html: `<div class="inline-eq big">${fmt(n)} ÷ ${d} = [[0]] R [[1]]</div>`,
      hints: [
        `Use partial quotients. Keep subtracting chunks of ${d}s until what is left is smaller than ${d}.`,
        `Start with the biggest easy chunk that fits in ${fmt(n)}. Subtract, then repeat.`,
        `The first box is the sum of your partial quotients. The second box is whatever is left at the very end — it must be less than ${d}.`,
      ],
      explain: `${solve(n, d)} So ${fmt(n)} ÷ ${d} = ${B(`${fmt(q)} R${r}`)}.`,
    };
  }

  function remTrue(name) {
    const { d, q, r, n } = rem(21, 60);
    const good = `${q} in each bag with ${r} left over`;
    return mc({
      ...L6, word: true,
      text: `${name} has ${B(n)} peppermints to put into ${B(d)} bags, with an equal number in each bag. Which statement is true?`,
      hints: [
        `Divide ${n} by ${d} with partial quotients on your sketchpad.`,
        `What is left at the end? That is the remainder — it must be less than ${d}.`,
        `Check a choice like this: (number in each bag × ${d}) + left over should equal ${n}.`,
      ],
      explain: `${solve(n, d)} So she can put ${B(good)}.`,
    }, good, [`${q + 1} in each bag with none left over`, `${q - 1} in each bag with ${r} left over`, `${q} in each bag with ${r === 1 ? 2 : r - 1} left over`]);
  }

  function remLeftWord(name) {
    const { d, q, r, n } = rem(12, 60);
    const story = pick([
      `The village school bought ${B(n)} candy canes. Each student gets ${B(d)} candy canes. How many candy canes will be <b>left over</b>?`,
      `Holly has ${B(n)} stockings and hangs ${B(d)} on each fireplace. After filling as many fireplaces as she can, how many stockings are <b>left over</b>?`,
      `${name} has ${B(n)} snowflake stickers. She puts ${B(d)} on each card. How many stickers are <b>left over</b>?`,
    ]);
    return {
      ...L6, word: true, kind: 'num', answer: r,
      text: story,
      hints: [
        `The question asks for what is <b>left over</b>, not how many groups. Which part of a division answer tells you that?`,
        `Divide ${n} by ${d} with partial quotients. Keep going until what is left is smaller than ${d}.`,
        `The number still sitting at the bottom of your work is the remainder. That is your answer.`,
      ],
      explain: `${solve(n, d)} The remainder is ${B(r)}, so ${r} ${r === 1 ? 'is' : 'are'} left over.`,
    };
  }

  function qrWord(name) {
    const { d, q, r, n } = rem(12, 90);
    const v = pick([
      { story: `The café has ${B('$' + n)} to buy boxes of cups. Each box costs ${B('$' + d)}.`, a: 'boxes it can buy', b: 'dollars left over' },
      { story: `${name} has ${B(n)} balloons for the holiday party. She ties ${B(d)} balloons to each table.`, a: 'tables with balloons', b: 'balloons left over' },
      { story: `Holly has ${B(n)} cookies. She packs ${B(d)} cookies in each tin.`, a: 'full tins', b: 'cookies left over' },
    ]);
    return {
      ...L6, word: true, kind: 'fields', want: [q, r], answer: q,
      text: `${v.story} Fill in both answers.`,
      html: `<div class="inline-eq"><span class="fl">[[0]] ${v.a}</span><span class="fl">[[1]] ${v.b}</span></div>`,
      hints: [
        `This story has two questions: how many equal groups, and how much is left over.`,
        `Divide ${n} by ${d} with partial quotients. Stop when what is left is smaller than ${d}.`,
        `The sum of your partial quotients answers the first box. What is left at the end answers the second box.`,
      ],
      explain: `${solve(n, d)} That is ${B(q)} ${v.a} and ${B(r)} ${v.b}.`,
    };
  }

  function remVocab() {
    return mc({
      ...L6, word: false,
      text: `A <b>remainder</b> is…`,
      hints: [
        `Think about “what remains.”`,
        `In 235 ÷ 8 = 29 R3, where did the 3 come from?`,
        `Look for the choice about the amount <b>left over</b>.`,
      ],
      explain: `A remainder is the amount left over after dividing, when a number cannot be divided evenly.`,
    }, `The amount left over after dividing`,
    [`The number being divided`, `The answer to a multiplication problem`, `A number that makes it easy to estimate`]);
  }

  function remTooBig() {
    const d = R(4, 8), q = R(6, 9), r = R(1, d - 1);
    const n = d * q + r;
    const who = pick(['Tia', 'Sam', 'Ravi']);
    return mc({
      ...L6, word: true,
      text: `${who} says ${B(`${n} ÷ ${d} = ${q - 1} R${r + d}`)}. What is wrong?`,
      hints: [
        `Look at the remainder. How does it compare with the divisor ${d}?`,
        `If ${r + d} are left over and each group needs ${d}, could ${who} make another group?`,
        `A remainder must always be <b>less than</b> the divisor.`,
      ],
      explain: `The remainder ${r + d} is bigger than the divisor ${d}, so one more group of ${d} fits. The answer is ${B(`${q} R${r}`)}.`,
    }, `The remainder is bigger than ${d}, so another group can be made`,
    [`Nothing — the answer is correct`, `A division answer can never have a remainder`, `The remainder should be bigger than the quotient`]);
  }

  /* ───────────────────────── 7-7 Make sense of a remainder ───────────────────────── */

  const L7 = { skill: 'divinterp', host: 'bunny' };
  const KINDS = {
    ignore: 'The remainder can be ignored',
    left: 'The remainder is the solution',
    up: 'The remainder forces the quotient to be the next whole number',
    frac: 'The remainder is partitioned as a fraction',
  };
  function interpStory(type, name, big) {
    const { d, q, r, n } = big ? rem(12, 60) : rem(4, 9);
    const s = {
      ignore: pick([
        { t: `Holly puts ${B(n)} ornaments into boxes. A box holds ${B(d)} ornaments. How many boxes can she <b>fill</b>?`, unit: 'full boxes' },
        { t: `A ribbon is ${B(n)} inches long. How many ${B(d)}-inch pieces can ${name} cut from it?`, unit: 'pieces' },
        { t: `${name} has ${B('$' + n)}. Snow cones cost ${B('$' + d)} each. How many snow cones can she buy?`, unit: 'snow cones' },
      ]),
      left: pick([
        { t: `Holly puts ${B(n)} paint jars into boxes. A box holds ${B(d)} jars. After she fills as many boxes as she can, how many jars are <b>left over</b>?`, unit: 'jars left over' },
        { t: `${name} shares ${B(n)} grapes equally among ${B(d)} friends and eats any extras herself. How many grapes does ${name} eat?`, unit: 'grapes' },
      ]),
      up: pick([
        { t: `Holly has ${B(n)} markers to put into cases. Each case holds ${B(d)} markers. How many cases does she need to hold <b>all</b> the markers?`, unit: 'cases' },
        { t: `${B(n)} villagers want a sleigh ride. A sleigh holds ${B(d)} people. How many sleigh trips are needed so <b>everyone</b> gets a ride?`, unit: 'trips' },
        { t: `${name} has ${B(n)} photos for her album. ${B(d)} photos fit on a page. What is the fewest number of pages she needs for all the photos?`, unit: 'pages' },
      ]),
    }[type];
    return { d, q, r, n, story: s.t, unit: s.unit, answer: { ignore: q, left: r, up: q + 1 }[type] };
  }
  const why = (type, d, q, r) => ({
    ignore: `Only full groups count, so the extra ${r} is ignored. The answer is ${B(q)}.`,
    left: `The question asks for what is left over, so the remainder is the answer: ${B(r)}.`,
    up: `${q} groups are not enough — the extra ${r} still need${r === 1 ? 's' : ''} a place. So one more is needed: ${B(q + 1)}.`,
  }[type]);

  function interpNum(name, type, big) {
    type = type || pick(['ignore', 'left', 'up']);
    const s = interpStory(type, name, big);
    return {
      ...L7, word: true, kind: 'num', answer: s.answer,
      text: s.story,
      hints: [
        `Divide first: ${s.n} ÷ ${s.d}. You will get a quotient <b>and</b> a remainder.`,
        `Now read the question again slowly. Is it asking about full groups, about the extras, or about making sure <b>everything</b> fits?`,
        `Decide what the remainder means in this story before you choose your final number. Picture the leftovers — where do they go?`,
      ],
      explain: `${s.n} ÷ ${s.d} = ${s.q} R${s.r}. ${why(type, s.d, s.q, s.r)}`,
    };
  }

  function interpKind(name) {
    const type = pick(['ignore', 'left', 'up']);
    const s = interpStory(type, name, false);
    return mc({
      ...L7, word: true,
      text: `${s.story}<div class="note">${s.n} ÷ ${s.d} = ${s.q} R${s.r}. What should you do with the remainder?</div>`,
      hints: [
        `The division is already done for you. Think about the ${s.r} extra — what happens to them in the story?`,
        `Is the question asking about full groups only, about the extras, or about fitting <b>everything</b>?`,
        `Say your answer as a sentence that fits the story. Does the remainder disappear, become the answer, or need one more group?`,
      ],
      explain: `${why(type, s.d, s.q, s.r)} So: <b>${KINDS[type]}</b>.`,
    }, KINDS[type], Object.values(KINDS));
  }

  function interpProbe(name) {
    const type = pick(['ignore', 'left', 'up']);
    const s = interpStory(type, name, false);
    return mc({
      ...L7, word: true,
      text: `${s.story} Which answer best fits the story?`,
      hints: [
        `Divide ${s.n} by ${s.d}. What are the quotient and the remainder?`,
        `Now read the question again. Does it want full groups, the extras, or enough groups for everything?`,
        `Try each choice in the story out loud. Only one makes sense for what is being asked.`,
      ],
      explain: `${s.n} ÷ ${s.d} = ${s.q} R${s.r}. ${why(type, s.d, s.q, s.r)}`,
    }, String(s.answer), [String(s.q), String(s.q + 1), String(s.r), `${s.q} with ${s.r} left over`]);
  }

  function interpFrac(name) {
    const q = R(2, 9), n = q * 2 + 1;
    const thing = pick(['oranges', 'sheets of wrapping paper', 'gingerbread cookies', 'yards of ribbon']);
    return mc({
      ...L7, word: true,
      text: `Two families share ${B(n)} ${thing} equally, and they share <b>all</b> of them. How many does each family get?`,
      hints: [
        `Divide ${n} by 2. There will be 1 left over.`,
        `The story says they share <b>all</b> of them. Can the last one be cut into equal pieces?`,
        `If 1 whole thing is split between 2 families, what fraction does each family get?`,
      ],
      explain: `${n} ÷ 2 = ${q} R1. The 1 left over is split in half, so each family gets ${B(`${q}½`)}. The remainder is written as a fraction.`,
    }, `${q}½`, [`${q}`, `${q + 1}`, `${q} R1`]);
  }

  /* ───────────────────────── 7-8 Multi-step problems ───────────────────────── */

  const L8 = { skill: 'divmulti', host: 'bunny' };
  const stepHints = (first, second) => [
    `This story has <b>more than one step</b>. Read it all, then ask: what do I need to know <i>before</i> I can divide?`,
    `Step 1: ${first}`,
    `Step 2: ${second} Check the question again — do you need to do anything about a remainder?`,
  ];

  function multi(name, forced) {
    const v = forced || pick(['addDiv', 'subIgnore', 'subUp', 'addUp', 'goalUp', 'twice']);
    if (v === 'addDiv') {
      const { d, q, n } = exact3();
      const a = R(Math.floor(n * 0.35), Math.floor(n * 0.6)), b = n - a;
      return {
        ...L8, word: true, kind: 'num', answer: q,
        text: `The village storeroom has ${B(a)} candles in one box and ${B(b)} candles in another box. The candles are shared equally among ${B(d)} shops. How many candles does each shop get?`,
        hints: stepHints(`find how many candles there are altogether. Which operation joins two amounts?`, `share that total equally among the ${d} shops with partial quotients.`),
        explain: `Step 1: ${a} + ${b} = ${n} candles. Step 2: ${solve(n, d)} Each shop gets ${B(q)}.`,
      };
    }
    if (v === 'subIgnore') {
      const { d, q, r, n } = rem(12, 40);
      const gave = R(11, 39), start = n + gave;
      return {
        ...L8, word: true, kind: 'num', answer: q,
        text: `${name} is making holiday bouquets with ${B(d)} poinsettias in each. She had ${B(start)} poinsettias and gave ${B(gave)} to her teacher. How many <b>full</b> bouquets can she make now?`,
        hints: stepHints(`find how many poinsettias she has after giving some away. Which operation is that?`, `divide what she has left by ${d} to make bouquets.`),
        explain: `Step 1: ${start} − ${gave} = ${n}. Step 2: ${n} ÷ ${d} = ${q} R${r}. Only full bouquets count, so she can make ${B(q)}.`,
      };
    }
    if (v === 'subUp') {
      const { d, q, r, n } = rem(5, 30);
      const bad = R(6, 19), start = n + bad;
      return {
        ...L8, word: true, kind: 'num', answer: q + 1,
        text: `Cocoa is packing bottles of eggnog into cartons. He can put ${B(d)} bottles in each carton. He had ${B(start)} bottles, but ${B(bad)} were cracked. How many cartons does he need to pack <b>all</b> the bottles that are not cracked?`,
        hints: stepHints(`find how many good bottles there are. Which operation takes away the cracked ones?`, `divide the good bottles by ${d}.`),
        explain: `Step 1: ${start} − ${bad} = ${n} good bottles. Step 2: ${n} ÷ ${d} = ${q} R${r}. The extra ${r} still need a carton, so he needs ${B(q + 1)} cartons.`,
      };
    }
    if (v === 'addUp') {
      const { d, q, r, n } = rem(20, 60);
      const a = R(Math.floor(n * 0.35), Math.floor(n * 0.6)), b = n - a;
      return {
        ...L8, word: true, kind: 'num', answer: q + 1,
        text: `${B(a)} children and ${B(b)} grown-ups are going on the sleigh parade. Each sleigh holds at most ${B(d)} riders. Everyone needs a seat. How many sleighs are needed?`,
        hints: stepHints(`find how many riders there are altogether.`, `divide the riders by ${d} to see how many sleighs fill up.`),
        explain: `Step 1: ${a} + ${b} = ${n} riders. Step 2: ${n} ÷ ${d} = ${q} R${r}. The extra ${r} need a sleigh too, so ${B(q + 1)} sleighs are needed.`,
      };
    }
    if (v === 'goalUp') {
      const { d, q, r, n } = rem(40, 110);
      const goal = pick([500, 800, 1000].filter((g) => g > n + 50)) || 1000;
      const done = goal - n;
      return {
        ...L8, word: true, kind: 'num', answer: q + 1,
        text: `${name} can fold ${B(d)} paper snowflakes each day. She has already made ${B(done)} snowflakes. How many more days until she has made ${B(goal)} snowflakes?`,
        hints: stepHints(`find how many snowflakes she still needs to make. How far is ${fmt(done)} from ${fmt(goal)}?`, `divide the snowflakes she still needs by ${d} a day.`),
        explain: `Step 1: ${fmt(goal)} − ${done} = ${n} still to make. Step 2: ${n} ÷ ${d} = ${q} R${r}. She needs one more day for the last ${r}, so ${B(q + 1)} days.`,
      };
    }
    // divide twice: boards, then packages
    const per = pick([3, 4, 5]), pack = pick([3, 4]);
    const boards = R(13, 29), feet = boards * per;
    if (boards % pack === 0) return multi(name, 'twice');
    const packs = Math.ceil(boards / pack);
    return {
      ...L8, word: true, kind: 'num', answer: packs,
      text: `Cocoa is building a ${B(feet)}-foot fence around the reindeer yard. Each board is ${B(per)} feet long. Boards are sold in packages of ${B(pack)}. How many packages should Cocoa order?`,
      hints: stepHints(`find how many boards he needs for ${feet} feet, if each board is ${per} feet long.`, `find how many packages of ${pack} hold that many boards.`),
      explain: `Step 1: ${feet} ÷ ${per} = ${boards} boards. Step 2: ${boards} ÷ ${pack} = ${Math.floor(boards / pack)} R${boards % pack}. He needs the extra boards too, so ${B(packs)} packages.`,
    };
  }

  function planFirst(name) {
    const d = R(4, 9), a = R(110, 280), b = R(110, 280);
    return mc({
      ...L8, word: true,
      text: `${name} has ${B(a)} stickers in one book and ${B(b)} stickers in another book. There are ${B(d)} stickers on each page. How many pages has she filled? What should you find <b>first</b>?`,
      hints: [
        `The last step will be dividing into pages of ${d}. What total do you need before you can do that?`,
        `There are two books. How do you find the stickers in both books together?`,
        `Look for the choice that joins the two books into one total.`,
      ],
      explain: `First add: ${a} + ${b} = ${a + b} stickers in all. Then divide by ${d} to find the pages.`,
    }, `${a} + ${b}, to find all the stickers`, [`${a} ÷ ${b}, to compare the books`, `${a} − ${b}, to find the difference`, `${d} × ${a}, to find the pages`]);
  }

  function meaning() {
    const { d, q, r, n } = rem(12, 40);
    const a = R(Math.floor(n * 0.7), n - 8), b = n - a;
    return mc({
      ...L8, word: true,
      text: `The holiday dinner needs tables for ${B(a)} children and ${B(b)} grown-ups. Each table seats ${B(d)}. Ryan writes:<div class="eq small">${a} + ${b} = ${n}<br>${n} ÷ ${d} = ${q} R${r}</div>What does the ${B(r)} stand for?`,
      hints: [
        `What does ${n} stand for? What does ${d} stand for?`,
        `${q} is how many tables fill up completely. So what is still left after those tables are full?`,
        `The remainder has the same “label” as the dividend. What was being divided — people or tables?`,
      ],
      explain: `${n} people fill ${q} tables, and ${r} ${r === 1 ? 'person is' : 'people are'} left without a seat. So they need ${q + 1} tables.`,
    }, `${r} ${r === 1 ? 'person who still needs' : 'people who still need'} a seat`, [`${r} extra tables`, `${r} empty seats`, `${r} grown-ups`]);
  }

  /* ───────────────────────── Round builders ───────────────────────── */

  const builders = {
    u7l1: (n) => [divBare(), divPattern(), divWord(n), vocabParts(), divWord(n), divPlace(), divWord(n), divRelated()],
    u7l2: (n) => [vocabCompatDiv(), estWordQ(n), estCompat(), estWordQ(n), estRange(n), estCloser(), estReasonableDiv(), estWordQ(n)],
    u7l3: (n) => [shareBare(), shareWord(n), shareCheck(), shareWord(n), shareError(), shareWord(n), shareLeft(), shareWord(n)],
    u7l4: (n) => [pqVocab(), pqLadder(L4, exact3), pqWord(n), pqChoice(), pqWord(n), pqTooBig(L4, exact3, 100), pqWord(n), pqWord(n)],
    u7l5: (n) => [pqLadder(L5, exact4), word4(n), pqArea(n), word4(n), pqTooBig(L5, exact4, pick([1000, 10000])), bare4(), word4(n), word4(n)],
    u7l6: (n) => [remVocab(), qrBare(12, 99), remLeftWord(n), remTrue(n), qrWord(n), remTooBig(), qrBare(120, 1200), remLeftWord(n)],
    u7l7: (n) => shuffle([interpNum(n, 'ignore'), interpNum(n, 'left'), interpNum(n, 'up')])
      .concat([interpKind(n), interpNum(n, 'up', true), interpProbe(n), interpFrac(n), interpNum(n, pick(['ignore', 'left']), true)]),
    u7l8: (n) => [multi(n, 'addDiv'), planFirst(n), multi(n, 'subIgnore'), multi(n, 'subUp'), meaning(), multi(n, 'addUp'), multi(n, 'goalUp'), multi(n, 'twice')],
    u7check: (n) => [divWord(n), estWordQ(n), shareWord(n), pqWord(n), estRange(n), pqLadder(L4, exact3), divWord(n), pqWord(n)],
    u7final: (n) => [
      divWord(n), estWordQ(n), pqWord(n), word4(n), qrWord(n), pick([vocabParts, remVocab, pqVocab])(),
      interpNum(n, 'up', true), interpNum(n, pick(['ignore', 'left']), true), multi(n, pick(['addDiv', 'subIgnore'])), multi(n, pick(['subUp', 'addUp', 'goalUp'])),
    ],
  };

  const retry = {
    divmult: (n) => divWord(n),
    divest: (n) => estWordQ(n),
    divshare: (n) => shareWord(n),
    divpq: (n) => pqWord(n),
    div4: (n) => word4(n),
    divrem: (n) => pick([remLeftWord, qrWord])(n),
    divinterp: (n) => interpNum(n),
    divmulti: (n) => multi(n),
  };

  window.KM.Questions.register(builders, retry);
})();
