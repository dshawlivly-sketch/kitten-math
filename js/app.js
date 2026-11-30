/* Kitten Math Village — game flow, characters, animation, and progress. */
(function () {
  'use strict';

  const { Questions, Sketchpad } = window.KM;
  const $ = (sel, root) => (root || document).querySelector(sel);
  const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));
  const sprite = (who, pose) => `assets/sprites/${who}/${pose}.webp`;
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  const pick = (a) => a[Math.floor(Math.random() * a.length)];

  /* ───────── Cast ───────── */
  const CAST = {
    hero: { name: 'Champ', color: '#3a6fcb' },
    axolotl: { name: 'Professor Axel', color: '#c23e68' },
    llama: { name: 'Ms. Lulu', color: '#26795a' },
    kitten: { name: 'Professor Mittens', color: '#7a5cc0' },
    coach: { name: 'Coach', color: '#3b6fd6' },
    capybara: { name: 'Cocoa', color: '#a34a1c' },
    bunny: { name: 'Holly', color: '#b82a45' },
  };

  /* ───────── Worlds ───────── */
  const WORLDS = {
    u6: { tab: 'Unit 6', name: 'Snowflake Village', unit: 'Unit 6 · Multiplication' },
    u7: { tab: 'Unit 7 🎄', name: 'Jingle Bell Village', unit: 'Unit 7 · Division', theme: 'xmas' },
  };

  /* ───────── Mix & match accessories: one unlocks after each Unit 7 lesson ───────── */
  const ACCESSORIES = [
    { id: 'candy_cane', name: 'Candy Cane', slot: 'hand', level: 'u7l1' },
    { id: 'scarf', name: 'Winter Scarf', slot: 'neck', level: 'u7l2' },
    { id: 'gift', name: 'Gift Box', slot: 'hand', level: 'u7l3' },
    { id: 'reindeer', name: 'Reindeer Headband', slot: 'head', level: 'u7l4' },
    { id: 'pompoms', name: 'Pom-Poms', slot: 'hand', level: 'u7l5' },
    { id: 'wreath', name: 'Wreath', slot: 'hand', level: 'u7l6' },
    { id: 'capelet', name: 'Festive Capelet', slot: 'neck', level: 'u7l7' },
    { id: 'santa_hat', name: 'Santa Hat', slot: 'head', level: 'u7l8' },
  ];
  const accById = (id) => ACCESSORIES.find((a) => a.id === id);
  const accSprite = (id) => sprite('hero_festive', 'acc_' + id);
  /* Where each accessory sits on the dress-up doll, in % of the doll box (x, y = top-left; w = width). */
  const DOLL = {
    hero: {
      santa_hat: { x: 12, y: 5, w: 78 }, reindeer: { x: 21, y: -4, w: 58 },
      scarf: { x: 30, y: 49, w: 40 }, capelet: { x: 22, y: 48, w: 56 },
      candy_cane: { x: 70, y: 52, w: 24 }, gift: { x: 66, y: 58, w: 30 }, pompoms: { x: 60, y: 60, w: 42 }, wreath: { x: 66, y: 56, w: 32 },
    },
    hero_festive: {
      reindeer: { x: 22, y: -8, w: 56 }, scarf: { x: 32, y: 47, w: 36 },
      candy_cane: { x: 71, y: 52, w: 23 }, gift: { x: 67, y: 58, w: 29 }, pompoms: { x: 61, y: 60, w: 40 }, wreath: { x: 67, y: 56, w: 31 },
    },
  };

  /* ───────── Levels ───────── */
  const LEVELS = [
    {
      id: 'multiples', host: 'axolotl', place: 'Pattern Pond', topic: 'Multiply by 10s, 100s & 1,000s',
      trophy: 'Pattern Pond Trophy',
      intro: [
        ['talk', `Hello, {name}! Welcome to Pattern Pond. Today we multiply <b>big</b> numbers using <b>little</b> facts!`],
        ['point', `Look at <b>4 × 300</b>. Hiding inside is a basic fact: <b>4 × 3 = 12</b>.`],
        ['read', `300 is 3 <b>hundreds</b>. So 4 × 3 hundreds = 12 hundreds… and 12 hundreds is <b>1,200</b>!`],
        ['think', `Watch out for sneaky zeros! In 5 × 400, the fact 5 × 4 = 2<b>0</b> already has a zero. So 5 × 400 = 20 hundreds = <b>2,000</b>.`],
        ['cheer', `Find the basic fact, then think tens, hundreds, or thousands. Let's dive in!`],
      ],
    },
    {
      id: 'estimate', host: 'llama', place: 'Meadow Market', topic: 'Estimate Products',
      trophy: 'Meadow Market Trophy',
      intro: [
        ['talk', `Hi, {name}! At my market we don't always need an exact answer. Sometimes “<b>about</b> how many” is enough.`],
        ['point', `We use <b>compatible numbers</b> — friendly numbers that are close to the real ones and easy to multiply.`],
        ['read', `For <b>48 × 21</b>: 48 is close to <b>50</b>, and 21 is close to <b>20</b>. And 50 × 20 = <b>1,000</b>. So 48 × 21 is about 1,000.`],
        ['think', `Estimates help you check your work, too. If someone says 48 × 21 = 10,080… that is way too big!`],
        ['cheer', `When you see the word “about,” think <b>estimate</b>. Ready to shop?`],
      ],
    },
    {
      id: 'distributive', host: 'kitten', place: 'Yarn Library', topic: 'Distributive Property',
      trophy: 'Yarn Library Trophy',
      intro: [
        ['talk', `Welcome to my library, {name}! Big multiplication is easier when you <b>break it apart</b>, like a ball of yarn.`],
        ['point', `The <b>Distributive Property</b> says you can break apart a factor, multiply each piece, and add.`],
        ['read', `For <b>5 × 7</b>: break 7 into 5 + 2. Then (5 × 5) + (5 × 2) = 25 + 10 = <b>35</b>.`],
        ['read', `It works for bigger numbers too! <b>6 × 14</b> = (6 × 10) + (6 × 4) = 60 + 24 = <b>84</b>.`],
        ['think', `One more: the <b>Associative Property</b> lets you regroup factors. 4 × 30 = 4 × (3 × 10) = (4 × 3) × 10 = <b>120</b>.`],
        ['cheer', `Break it apart, multiply the pieces, add them up. Let's go!`],
      ],
    },
    {
      id: 'partial', host: 'coach', place: "Coach's Clubhouse", topic: 'Partial Products & Area Models',
      trophy: 'Clubhouse Trophy',
      intro: [
        ['talk', `Hey, {name}! Time for the big play: multiplying <b>two 2-digit numbers</b>. We'll use an <b>area model</b>.`],
        ['explain', `For <b>23 × 45</b>, break both numbers into tens and ones: 23 = 20 + 3 and 45 = 40 + 5.`],
        ['point', `Draw a box with 4 parts. Each part is a <b>partial product</b>:<br>20 × 40 = 800 · 20 × 5 = 100<br>3 × 40 = 120 · 3 × 5 = 15`],
        ['read', `Then add all four: 800 + 100 + 120 + 15 = <b>1,035</b>. That's the product!`],
        ['cheer', `Use your sketchpad to draw the box and line up your adding. You've got this!`],
      ],
    },
    {
      id: 'champ', host: 'coach', place: 'Snowflake Stadium', topic: 'Championship Game · Unit 6 Review',
      trophy: 'Championship Trophy', trophySprite: 'hero',
      intro: [
        ['talk', `This is it, {name} — the Championship Game! It's a mix of everything from Unit 6, just like your test.`],
        ['explain', `Most of these are <b>word problems</b>. Read the whole story first. Ask yourself: what is it asking me to find?`],
        ['point', `Then pick your strategy: a basic fact with zeros, an estimate, breaking apart, or an area model.`],
        ['cheer', `Take your time, show your work on the sketchpad, and tap me if you get stuck. Play ball!`],
      ],
    },
    /* ── Unit 7 · Jingle Bell Village ── */
    {
      id: 'u7l1', world: 'u7', lesson: '7-1', host: 'capybara', place: 'Candy Cane Lane', topic: 'Divide Multiples of 10, 100 & 1,000', reward: 'candy_cane',
      intro: [
        ['talk', `Happy holidays, {name}! I'm Cocoa. Welcome to Jingle Bell Village, where we <b>divide</b> big numbers using little facts.`],
        ['point', `In <b>24 ÷ 3 = 8</b>, 24 is the <b>dividend</b>, 3 is the <b>divisor</b>, and 8 is the <b>quotient</b>.`],
        ['read', `Now try <b>2,400 ÷ 3</b>. That's 24 <b>hundreds</b> ÷ 3 = 8 hundreds. So 2,400 ÷ 3 = <b>800</b>!`],
        ['think', `Watch out for sneaky zeros. In 4,000 ÷ 5, the fact is 40 ÷ 5 = 8. That's 40 hundreds ÷ 5 = 8 hundreds = <b>800</b>, not 8,000.`],
        ['cheer', `Find the basic fact, then think tens, hundreds, or thousands. Let's go!`],
      ],
    },
    {
      id: 'u7l2', world: 'u7', lesson: '7-2', host: 'capybara', place: 'Cocoa Café', topic: 'Estimate Quotients', reward: 'scarf',
      intro: [
        ['talk', `Welcome to my café, {name}! When a story says “<b>about</b> how many,” we can <b>estimate</b> the quotient.`],
        ['point', `Use a <b>compatible number</b>: one that is close to the dividend and easy to divide with a basic fact.`],
        ['read', `For <b>3,358 ÷ 7</b>: 3,358 is close to <b>3,500</b>, and 3,500 ÷ 7 = <b>500</b>. So the quotient is about 500.`],
        ['think', `You can also find a <b>range</b>. 2,800 ÷ 7 = 400 and 3,500 ÷ 7 = 500, so 3,358 ÷ 7 is between 400 and 500.`],
        ['cheer', `Think of basic facts for the divisor, then pick the closest one. Cocoa time!`],
      ],
    },
    {
      id: 'u7l3', world: 'u7', lesson: '7-3', host: 'capybara', place: 'Cookie Kitchen', topic: 'Find Equal Shares', reward: 'gift',
      intro: [
        ['talk', `Cookie time, {name}! Dividing means making <b>equal shares</b> — everyone gets the same amount.`],
        ['point', `Say we share <b>42</b> cookies among <b>3</b> plates. First give every plate <b>10</b>. That uses 30 cookies.`],
        ['read', `There are 12 left. 12 ÷ 3 = 4 more for each plate. So each plate gets 10 + 4 = <b>14</b>. 42 ÷ 3 = 14!`],
        ['think', `You can always check with multiplication: 3 × 14 = 42. ✔`],
        ['cheer', `Draw counters on your sketchpad if it helps. Let's share!`],
      ],
    },
    {
      id: 'u7l4', world: 'u7', lesson: '7-4', host: 'capybara', place: 'Toy Workshop', topic: 'Partial Quotients', reward: 'reindeer',
      intro: [
        ['talk', `In the workshop we divide bigger numbers in easy chunks, {name}. It's called <b>partial quotients</b>.`],
        ['point', `For <b>105 ÷ 5</b>, ask: how many 5s are in 105? Start with an easy chunk: 5 × <b>20</b> = 100.`],
        ['read', `105 − 100 = 5 left. One more 5 fits: 5 × <b>1</b> = 5. Now nothing is left.`],
        ['think', `Add the partial quotients: 20 + 1 = <b>21</b>. So 105 ÷ 5 = 21.`],
        ['cheer', `Subtract a chunk, write its partial quotient, repeat, then add. You've got this!`],
      ],
    },
    {
      id: 'u7check', world: 'u7', review: true, host: 'capybara', place: "Cocoa's Check-Up", topic: 'Review · Lessons 7-1 to 7-4',
      trophy: 'Workshop Trophy', trophySprite: 'capybara',
      intro: [
        ['talk', `Halfway there, {name}! Time for a check-up on everything from my four shops.`],
        ['point', `You'll see multiples of 10, 100, and 1,000, estimates, equal shares, and partial quotients.`],
        ['cheer', `Finish the check-up and my Workshop Trophy is yours!`],
      ],
    },
    {
      id: 'u7l5', world: 'u7', lesson: '7-5', host: 'bunny', place: 'Wrapping Station', topic: 'Divide 4-Digit Dividends', reward: 'pompoms',
      intro: [
        ['talk', `Hi, {name}! I'm Holly. At my wrapping station we divide really big numbers — with the same partial quotients you know.`],
        ['point', `For <b>1,550 ÷ 5</b>, think: how many 5s are in 1,550? A big chunk first: 5 × <b>300</b> = 1,500.`],
        ['read', `1,550 − 1,500 = 50 left. Then 5 × <b>10</b> = 50. Nothing left!`],
        ['think', `Add the partial quotients: 300 + 10 = <b>310</b>. An area model shows the same thing with boxes.`],
        ['cheer', `Start with hundreds or thousands, then tens, then ones. Let's wrap it up!`],
      ],
    },
    {
      id: 'u7l6', world: 'u7', lesson: '7-6', host: 'bunny', place: 'Stocking Shop', topic: 'Understand Remainders', reward: 'wreath',
      intro: [
        ['talk', `Sometimes things don't divide evenly, {name}. What's left over is called the <b>remainder</b>.`],
        ['point', `Try <b>235 ÷ 8</b>. 8 × 20 = 160, leaving 75. Then 8 × 9 = 72, leaving <b>3</b>.`],
        ['read', `3 is smaller than 8, so we can't make another group. We write <b>235 ÷ 8 = 29 R3</b>.`],
        ['think', `The remainder is <b>always less than the divisor</b>. If it isn't, another group still fits!`],
        ['cheer', `Divide with partial quotients and watch what's left at the end. Here we go!`],
      ],
    },
    {
      id: 'u7l7', world: 'u7', lesson: '7-7', host: 'bunny', place: 'Sleigh Garage', topic: 'Make Sense of a Remainder', reward: 'capelet',
      intro: [
        ['talk', `Here's a tricky one, {name}: the remainder can mean different things. It depends on the <b>question</b>.`],
        ['point', `98 scissors, 4 in a box. How many boxes can I <b>fill</b>? 98 ÷ 4 = 24 R2 → <b>24</b>. The extras are ignored.`],
        ['read', `How many are <b>left over</b>? Then the remainder <b>is</b> the answer: 2.`],
        ['think', `251 markers, 8 in a case. How many cases to hold them <b>all</b>? 31 R3 → the extras need a case too, so <b>32</b>.`],
        ['cheer', `Always read the question again after you divide. What do the leftovers mean?`],
      ],
    },
    {
      id: 'u7l8', world: 'u7', lesson: '7-8', host: 'bunny', place: 'North Pole Post Office', topic: 'Multi-Step Problems', reward: 'santa_hat',
      intro: [
        ['talk', `Last stop, {name}! Some stories need <b>more than one step</b> before you can answer.`],
        ['point', `Kim had 124 roses and gave away 18. She puts 6 in each bouquet. How many bouquets? First: 124 − 18 = <b>106</b> roses.`],
        ['read', `Then divide: 106 ÷ 6 = <b>17 R4</b>. She can make 17 bouquets, with 4 roses left.`],
        ['think', `Make a plan: what do I need to know first? Then which operation answers each part?`],
        ['cheer', `Write each step on your sketchpad. One step at a time!`],
      ],
    },
    {
      id: 'u7final', world: 'u7', review: true, host: 'bunny', place: 'Christmas Eve Parade', topic: 'Unit 7 Review',
      trophy: 'Christmas Eve Trophy', trophySprite: 'bunny',
      intro: [
        ['talk', `It's the Christmas Eve Parade, {name}! This round mixes everything from Unit 7, just like your test.`],
        ['point', `Read each story carefully. Decide: estimate or exact? Is there a remainder — and what does it mean?`],
        ['cheer', `Show your work on the sketchpad, and tap Coach if you get stuck. Let's shine!`],
      ],
    },
  ];
  LEVELS.forEach((l) => { l.world = l.world || 'u6'; });
  const levelById = (id) => LEVELS.find((l) => l.id === id);
  const TROPHY_LEVELS = LEVELS.filter((l) => l.trophy);

  /* ───────── Saved progress ───────── */
  const STORE = 'kittenMathVillage.v1';
  let save = { name: '', sound: true, levels: {}, rounds: {}, world: 'u6', outfit: 'softball', festive: false, wear: {} };
  try { save = Object.assign(save, JSON.parse(localStorage.getItem(STORE) || '{}')); } catch (e) { /* private mode */ }
  const persist = () => { try { localStorage.setItem(STORE, JSON.stringify(save)); } catch (e) { /* ignore */ } };
  /** Remember an unfinished round so it can be picked up later, even after closing the app. */
  function saveRound(nextIndex) {
    if (!quiz) return;
    save.rounds = save.rounds || {};
    save.rounds[quiz.level.id] = { questions: quiz.questions, i: nextIndex, firstTry: quiz.firstTry, total: quiz.total };
    persist();
  }
  const savedRound = (id) => {
    const r = save.rounds && save.rounds[id];
    return r && Array.isArray(r.questions) && r.questions.length && r.i > 0 ? r : null;
  };
  const playerName = () => (save.name || '').trim() || 'Champ';

  /* ───────── Sound (tiny WebAudio blips, no files) ───────── */
  let actx = null;
  function tone(freq, start, dur, type, vol) {
    if (!save.sound) return;
    try {
      actx = actx || new (window.AudioContext || window.webkitAudioContext)();
      if (actx.state === 'suspended') actx.resume();
      const o = actx.createOscillator(), g = actx.createGain();
      o.type = type || 'sine';
      o.frequency.value = freq;
      const t = actx.currentTime + start;
      g.gain.setValueAtTime(0, t);
      g.gain.linearRampToValueAtTime(vol || 0.12, t + 0.015);
      g.gain.exponentialRampToValueAtTime(0.001, t + dur);
      o.connect(g).connect(actx.destination);
      o.start(t);
      o.stop(t + dur + 0.02);
    } catch (e) { /* audio unavailable */ }
  }
  const sfx = {
    tap: () => tone(660, 0, 0.07, 'triangle', 0.06),
    key: () => tone(520, 0, 0.05, 'triangle', 0.05),
    talk: () => [0, 0.07, 0.14, 0.21].forEach((t) => tone(pick([392, 440, 494, 523, 587]), t, 0.06, 'square', 0.025)),
    right: () => [523, 659, 784, 1047].forEach((f, i) => tone(f, i * 0.09, 0.22, 'triangle', 0.11)),
    wrong: () => { tone(300, 0, 0.16, 'sine', 0.1); tone(240, 0.14, 0.22, 'sine', 0.1); },
    hint: () => { tone(587, 0, 0.1, 'triangle', 0.08); tone(784, 0.1, 0.16, 'triangle', 0.08); },
    fanfare: () => [523, 523, 523, 659, 784, 659, 784, 1047].forEach((f, i) => tone(f, i * 0.13, 0.3, 'triangle', 0.12)),
  };
  function syncSound() { $$('.sound-btn').forEach((b) => { b.textContent = save.sound ? '🔊' : '🔇'; }); }

  /* ───────── Screens ───────── */
  function show(id) {
    $$('.screen').forEach((s) => s.classList.toggle('active', s.id === id));
    if (id === 'map') renderMap();
    if (id === 'shelf') renderShelf();
    if (id === 'closet') renderCloset();
  }

  /** The hero wears whichever outfit is picked in the closet; the festive sheet has a few different poses. */
  const FESTIVE_POSES = { oops: 'think', talk: 'wave', read: 'present' };
  function poseSrc(who, pose) {
    if (who === 'hero' && save.outfit === 'festive') return sprite('hero_festive', FESTIVE_POSES[pose] || pose);
    return sprite(who, pose);
  }
  function setPose(img, who, pose) {
    img.dataset.who = who;
    img.dataset.pose = pose;
    img.src = poseSrc(who, pose);
  }

  function setWorld(id) {
    save.world = WORLDS[id] ? id : 'u6';
    document.body.classList.toggle('xmas', WORLDS[save.world].theme === 'xmas');
    if (save.world === 'u7' && !save.festive) {   // first visit: the festive outfit is a gift
      save.festive = true;
      save.outfit = 'festive';
    }
    persist();
  }

  /** The dress-up doll: hero front view plus whatever accessories she has on. */
  function dollHtml() {
    const base = save.outfit === 'festive' ? 'hero_festive' : 'hero';
    const layers = ['neck', 'hand', 'head'].map((slot) => {
      const id = save.wear && save.wear[slot];
      const p = id && save.levels[accById(id).level] && DOLL[base][id];
      return p ? `<img class="doll-acc" style="left:${p.x}%;top:${p.y}%;width:${p.w}%" src="${accSprite(id)}" alt="">` : '';
    }).join('');
    return `<div class="doll doll-${base}"><img class="doll-base" src="${sprite(base, 'turn_front')}" alt="">${layers}</div>`;
  }

  function preload(who) {
    ['idle', 'talk', 'point', 'think', 'read', 'cheer', 'victory', 'oops', 'explain',
      'cele1', 'cele2', 'cele3', 'cele4', 'cele5', 'cele6'].forEach((p) => {
      if (p === 'explain' && who !== 'coach') return;
      new Image().src = poseSrc(who, p);
    });
  }

  /** Play the 6-frame celebration from the character sheet, then settle into a pose. */
  let celeToken = 0;
  async function celebrate(img, who, after) {
    const token = ++celeToken;
    const box = img.parentElement;
    const lift = [0, 4, 30, 42, 6, 0];
    for (let i = 0; i < 6; i++) {
      if (token !== celeToken) return;
      setPose(img, who, 'cele' + (i + 1));
      box.style.setProperty('--lift', lift[i] + 'px');
      await wait(i === 3 ? 260 : 150);
    }
    box.style.setProperty('--lift', '0px');
    await wait(700);
    if (token === celeToken && after) setPose(img, who, after);
  }

  /* ───────── Confetti ───────── */
  const confettiCanvas = $('#confetti');
  let confettiBits = [], confettiRunning = false;
  function confetti(count) {
    const c = confettiCanvas, w = (c.width = innerWidth), h = (c.height = innerHeight);
    const colors = ['#ffd24a', '#ff8fab', '#8fd0ff', '#b9a4e6', '#7fd6a4', '#ffffff'];
    for (let i = 0; i < (count || 90); i++) {
      confettiBits.push({
        x: w / 2 + (Math.random() - 0.5) * w * 0.5, y: h * 0.35,
        vx: (Math.random() - 0.5) * 14, vy: -Math.random() * 13 - 4,
        s: 6 + Math.random() * 8, r: Math.random() * 6, vr: (Math.random() - 0.5) * 0.4,
        c: pick(colors), life: 0,
      });
    }
    if (confettiRunning) return;
    confettiRunning = true;
    const ctx = c.getContext('2d');
    (function frame() {
      ctx.clearRect(0, 0, w, h);
      confettiBits = confettiBits.filter((b) => b.y < h + 30 && b.life < 260);
      confettiBits.forEach((b) => {
        b.vy += 0.32; b.vx *= 0.99; b.x += b.vx; b.y += b.vy; b.r += b.vr; b.life++;
        ctx.save();
        ctx.translate(b.x, b.y); ctx.rotate(b.r);
        ctx.fillStyle = b.c;
        ctx.fillRect(-b.s / 2, -b.s / 3, b.s, b.s * 0.66);
        ctx.restore();
      });
      if (confettiBits.length) requestAnimationFrame(frame);
      else { confettiRunning = false; ctx.clearRect(0, 0, w, h); }
    })();
  }

  /* ───────── Stars ───────── */
  const starsHtml = (n) => [1, 2, 3].map((i) => `<span class="star${i <= n ? ' on' : ''}">★</span>`).join('');

  /* ───────── Title ───────── */
  const nameInput = $('#name-input');
  nameInput.value = save.name || '';
  $('#play-btn').addEventListener('click', () => {
    save.name = nameInput.value.trim();
    persist();
    nameInput.blur();
    sfx.right();
    show('map');
  });
  nameInput.addEventListener('keydown', (e) => { if (e.key === 'Enter') $('#play-btn').click(); });

  /* ───────── Map ───────── */
  function renderMap() {
    const world = WORLDS[save.world] ? save.world : 'u6';
    const levels = LEVELS.filter((l) => l.world === world);
    const earned = TROPHY_LEVELS.filter((l) => save.levels[l.id]).length;
    const doneHere = levels.filter((l) => save.levels[l.id]).length;
    $('#trophy-count').textContent = `${earned}/${TROPHY_LEVELS.length}`;
    $('#world-tabs').innerHTML = Object.keys(WORLDS).map((w) =>
      `<button class="tab${w === world ? ' active' : ''}" data-world="${w}">${WORLDS[w].tab}</button>`).join('');
    $('#map-doll').innerHTML = world === 'u7' ? dollHtml() : '';
    $('#map-greeting').innerHTML = `<b>${WORLDS[world].name}</b> · ${WORLDS[world].unit}<br>` + (
      doneHere === levels.length ? `You finished every stop, ${playerName()}! Keep practicing to earn 3 stars everywhere. ⭐`
        : world === 'u7' ? `Hi, ${playerName()}! Each lesson unlocks a new accessory for your closet. The two reviews win trophies!`
          : `Hi, ${playerName()}! Visit each friend to practice for your Unit 6 test and collect their trophy.`);
    let n = 0;
    $('#stops').className = `stops stops-${world}`;
    $('#stops').innerHTML = levels.map((l, i) => {
      const done = save.levels[l.id];
      const who = l.trophySprite || l.host;
      const face = l.id === 'champ' ? poseSrc('hero', 'victory') : sprite(l.host, l.review ? 'cheer' : 'idle');
      const prize = l.reward ? accSprite(l.reward) : sprite(who, 'trophy_front');
      const label = l.review || l.id === 'champ' ? '★' : l.lesson || ++n;
      return `<button class="stop stop-${l.id}${l.review ? ' stop-review' : ''}" data-level="${l.id}" style="--tag:${CAST[l.id === 'champ' ? 'hero' : l.host].color}">
        <span class="stop-num${String(label).length > 1 ? ' wide' : ''}">${label}</span>
        <img class="stop-host sprite-bob" style="animation-delay:${-i * 0.6}s" src="${face}" alt="">
        <span class="stop-info">
          <span class="stop-place">${l.place}</span>
          <span class="stop-topic">${l.topic}</span>
          ${savedRound(l.id) ? `<span class="chip resume">▶ Continue · question ${Math.min(savedRound(l.id).i + 1, savedRound(l.id).questions.length)} of ${savedRound(l.id).questions.length}</span>` : ''}
          <span class="stars">${starsHtml(done ? done.stars : 0)}</span>
        </span>
        <img class="stop-trophy${l.reward ? ' stop-acc' : ''}${done ? '' : ' locked'}" src="${prize}" alt="${done ? 'Prize earned' : 'Prize not earned yet'}">
      </button>`;
    }).join('');
  }
  $('#world-tabs').addEventListener('click', (e) => {
    const t = e.target.closest('.tab');
    if (!t) return;
    sfx.tap();
    setWorld(t.dataset.world);
    renderMap();
    $('.map-scroll').scrollTop = 0;
  });
  $('#stops').addEventListener('click', (e) => {
    const b = e.target.closest('.stop');
    if (!b) return;
    sfx.tap();
    const id = b.dataset.level;
    const r = savedRound(id);
    if (r && confirm(`Pick up where you left off (question ${Math.min(r.i + 1, r.questions.length)} of ${r.questions.length})?\n\nOK = keep going   ·   Cancel = start a new round`)) return startQuiz(id, true);
    if (r) { delete save.rounds[id]; persist(); }
    startLesson(id);
  });

  /* ───────── Lesson intro ───────── */
  let lesson = null;
  function startLesson(id) {
    const level = levelById(id);
    lesson = { level, i: 0 };
    preload(level.host); preload('hero'); preload('coach');
    $('#lesson-title').textContent = `${level.place} · ${level.topic}`;
    const tag = $('#lesson-name');
    tag.textContent = CAST[level.host].name;
    tag.style.background = CAST[level.host].color;
    show('lesson');
    lessonStep();
  }
  function lessonStep() {
    const { level, i } = lesson;
    const [pose, text] = level.intro[i];
    setPose($('#lesson-img'), level.host, pose);
    $('#lesson-text').innerHTML = text.replace('{name}', playerName());
    $('#lesson-next').textContent = i === level.intro.length - 1 ? "Let's play! ▶" : 'Next ▶';
    const b = $('#lesson-bubble');
    b.classList.remove('pop'); void b.offsetWidth; b.classList.add('pop');
    sfx.talk();
  }
  $('#lesson-next').addEventListener('click', () => {
    if (++lesson.i >= lesson.level.intro.length) startQuiz(lesson.level.id);
    else lessonStep();
  });
  $('#lesson-skip').addEventListener('click', () => { sfx.tap(); startQuiz(lesson.level.id); });

  /* ───────── Quiz ───────── */
  const pad = new Sketchpad($('#pad'));
  pad.onChange = () => $('#pad-empty').classList.toggle('hide', !pad.isEmpty);
  let quiz = null;

  const hostImg = $('#host-img'), heroImg = $('#hero-img');
  const answerArea = $('#answer-area'), keypad = $('#keypad');

  keypad.innerHTML = ['1', '2', '3', 'del', '4', '5', '6', '0', '7', '8', '9', 'ok']
    .map((k) => `<button class="key${k === 'ok' ? ' key-ok' : k === 'del' ? ' key-del' : ''}" data-key="${k}">${k === 'ok' ? 'Check' : k === 'del' ? '⌫' : k}</button>`)
    .join('');

  function startQuiz(id, resume) {
    const level = levelById(id);
    const saved = resume ? savedRound(id) : null;
    quiz = saved
      ? { level, questions: saved.questions, i: saved.i, firstTry: saved.firstTry, total: saved.total, locked: false }
      : { level, questions: Questions.build(id, playerName()), i: 0, firstTry: 0, total: 0, locked: false };
    if (!saved) quiz.total = quiz.questions.length;
    preload(level.host); preload('hero'); preload('coach');
    show('quiz');
    closeCoach();
    if (quiz.i >= quiz.questions.length) return finishQuiz();   // closed right after the last answer
    renderQuestion();
  }

  function renderProgress() {
    $('#progress').innerHTML = quiz.questions.map((q, i) =>
      `<i class="dot${i < quiz.i ? (q.result === 'first' ? ' first' : ' done') : i === quiz.i ? ' now' : ''}"></i>`).join('');
  }

  function renderQuestion() {
    const q = quiz.questions[quiz.i];
    Object.assign(quiz, { tries: 0, hintTier: 0, locked: false, value: '', field: 0, fields: null, fieldOk: null });
    saveRound(quiz.i);
    renderProgress();
    closeCoach();
    $('#feedback').classList.remove('show');
    $('#toast').classList.remove('show');
    $('#hint-btn').classList.remove('nudge');

    const host = q.host;
    quiz.host = host;
    setPose(hostImg, host, 'talk');
    setPose(heroImg, 'hero', 'think');
    const tag = $('#host-name');
    tag.textContent = CAST[host].name;
    tag.style.background = CAST[host].color;
    $('#q-text').innerHTML = (q.word ? '<span class="chip">Word problem</span>' : '') + q.text;
    const bubble = $('#q-bubble');
    bubble.classList.remove('pop'); void bubble.offsetWidth; bubble.classList.add('pop');
    sfx.talk();
    setTimeout(() => { if (quiz && quiz.questions[quiz.i] === q && !quiz.locked) setPose(hostImg, host, 'idle'); }, 1400);

    keypad.classList.toggle('off', q.kind === 'mc');
    $('#quiz').classList.toggle('mc-mode', q.kind === 'mc');
    $('#q-text').classList.toggle('long', q.text.replace(/<[^>]+>/g, '').length > 190);
    if (q.kind === 'mc') {
      answerArea.innerHTML = `<div class="choices">${q.choices.map((c, i) =>
        `<button class="choice" data-i="${i}">${c}</button>`).join('')}</div>`;
    } else if (q.kind === 'area') {
      const at = Math.floor(q.a / 10) * 10, ao = q.a % 10, bt = Math.floor(q.b / 10) * 10, bo = q.b % 10;
      quiz.fields = ['', '', '', '', ''];
      quiz.fieldOk = [false, false, false, false, false];
      answerArea.innerHTML = `<div class="area">
        <div class="area-grid">
          <span class="ax corner">×</span><span class="ax top">${bt}</span><span class="ax top">${bo}</span>
          <span class="ax side">${at}</span><button class="cell c0" data-f="0"></button><button class="cell c1" data-f="1"></button>
          <span class="ax side">${ao}</span><button class="cell c2" data-f="2"></button><button class="cell c3" data-f="3"></button>
        </div>
        <div class="area-total"><span>Add them up:<br><b>${q.a} × ${q.b} =</b></span><button class="cell total" data-f="4"></button></div>
      </div>`;
      selectField(0);
    } else if (q.kind === 'fields') {
      quiz.fields = q.want.map(() => '');
      quiz.fieldOk = q.want.map(() => false);
      answerArea.innerHTML = `<div class="fields">${q.html.replace(/\[\[(\d+)\]\]/g, (m, f) => `<button class="cell" data-f="${f}"></button>`)}</div>`;
      selectField(0);
    } else {
      answerArea.innerHTML = `<div class="display" id="display"><span class="display-label">Your answer</span><span class="display-val" id="display-val"></span></div>`;
      renderValue();
    }
    pad.clear();
  }

  function renderValue() {
    const el = $('#display-val');
    if (el) el.textContent = quiz.value ? Questions.fmt(Number(quiz.value)) : '';
  }

  function selectField(f) {
    quiz.field = f;
    $$('.cell', answerArea).forEach((c) => c.classList.toggle('sel', Number(c.dataset.f) === f));
  }
  function renderFields() {
    $$('.cell', answerArea).forEach((c) => {
      const f = Number(c.dataset.f);
      c.textContent = quiz.fields[f] ? Questions.fmt(Number(quiz.fields[f])) : '';
      c.classList.toggle('ok', quiz.fieldOk[f]);
    });
  }

  keypad.addEventListener('click', (e) => {
    const b = e.target.closest('.key');
    if (!b || !quiz || quiz.locked) return;
    const k = b.dataset.key;
    const q = quiz.questions[quiz.i];
    if (k === 'ok') return check();
    sfx.key();
    if (quiz.fields) {
      const f = quiz.field;
      if (quiz.fieldOk[f]) return;
      if (k === 'del') quiz.fields[f] = quiz.fields[f].slice(0, -1);
      else if (quiz.fields[f].length < 6) quiz.fields[f] = (quiz.fields[f] + k).replace(/^0+(?=\d)/, '');
      $$('.cell', answerArea).forEach((c) => c.classList.remove('bad'));
      renderFields();
    } else {
      if (k === 'del') quiz.value = quiz.value.slice(0, -1);
      else if (quiz.value.length < 7) quiz.value = (quiz.value + k).replace(/^0+(?=\d)/, '');
      renderValue();
    }
  });

  answerArea.addEventListener('click', (e) => {
    if (!quiz || quiz.locked) return;
    const cell = e.target.closest('.cell');
    if (cell) { sfx.tap(); return selectField(Number(cell.dataset.f)); }
    const choice = e.target.closest('.choice');
    if (choice && !choice.disabled) {
      const q = quiz.questions[quiz.i];
      const i = Number(choice.dataset.i);
      if (i === q.answer) { choice.classList.add('right'); onRight(); }
      else { choice.classList.add('wrong'); choice.disabled = true; onWrong(); }
    }
  });

  function check() {
    const q = quiz.questions[quiz.i];
    if (quiz.fields) {
      if (quiz.fields.every((f) => f === '')) return toast('Tap a box and type a number first.');
      const want = q.kind === 'area' ? q.cells.concat([q.answer]) : q.want;
      let allOk = true, firstBad = -1;
      want.forEach((w, f) => {
        const ok = quiz.fields[f] !== '' && Number(quiz.fields[f]) === w;
        quiz.fieldOk[f] = ok;
        if (!ok) {
          allOk = false;
          if (firstBad < 0) firstBad = f;
          if (quiz.fields[f] !== '') $(`.cell[data-f="${f}"]`, answerArea).classList.add('bad');
        }
      });
      renderFields();
      if (allOk) return onRight();
      selectField(firstBad);
      const blanks = quiz.fields.some((f) => f === '');
      const anyBad = want.some((w, f) => quiz.fields[f] !== '' && !quiz.fieldOk[f]);
      if (!anyBad && blanks) { sfx.tap(); return toast('Nice so far! Fill in the rest of the boxes.'); }
      return onWrong();
    }
    if (quiz.value === '') return toast('Type your answer first.');
    if (Number(quiz.value) === q.answer) onRight();
    else {
      const d = $('#display');
      d.classList.remove('shake'); void d.offsetWidth; d.classList.add('shake');
      onWrong();
    }
  }

  let toastTimer = 0;
  function toast(msg) {
    const t = $('#toast');
    t.innerHTML = msg;
    t.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove('show'), 6000);
  }

  const PRAISE = ['Home run!', 'You got it!', 'Fantastic!', 'Great thinking!', 'Nailed it!', 'Wonderful!', 'Super work!'];
  const TRY_AGAIN = [
    'Not quite — check your work and try again!',
    'Close! Look back at the problem and try once more.',
    'Hmm, not yet. Try writing it out on the sketchpad.',
  ];

  function onRight() {
    const q = quiz.questions[quiz.i];
    quiz.locked = true;
    q.result = quiz.tries === 0 ? 'first' : 'done';
    if (quiz.tries === 0 && !q.isRetry) quiz.firstTry++;
    saveRound(quiz.i + 1);
    closeCoach();
    $('#toast').classList.remove('show');
    $('#hint-btn').classList.remove('nudge');
    sfx.right();
    confetti(quiz.tries === 0 ? 70 : 35);
    celebrate(heroImg, 'hero', 'victory');
    setPose(hostImg, quiz.host, quiz.host === 'coach' ? 'cheer' : pick(['cheer', 'victory']));
    feedback('good', `🌟 ${pick(PRAISE)}`, q.explain);
  }

  function onWrong() {
    const q = quiz.questions[quiz.i];
    quiz.tries++;
    sfx.wrong();
    setPose(heroImg, 'hero', 'oops');
    setPose(hostImg, quiz.host, 'think');
    setTimeout(() => { if (quiz && !quiz.locked && quiz.questions[quiz.i] === q) setPose(heroImg, 'hero', 'think'); }, 1500);

    if (quiz.tries >= 3) {
      // Walk through it together, then come back to a fresh one like it later.
      quiz.locked = true;
      q.result = 'done';
      closeCoach();
      setPose(hostImg, quiz.host, quiz.host === 'coach' ? 'explain' : 'read');
      if (!q.isRetry && q.skill) {
        const again = Questions.retry(q.skill, playerName());
        again.isRetry = true;
        quiz.questions.push(again);
      }
      saveRound(quiz.i + 1);
      feedback('learn', `Let's look at this one together.`,
        `${q.explain}<br><span class="fb-note">That was a tricky one! You'll get another one like it at the end.</span>`);
      return;
    }
    toast(pick(TRY_AGAIN));
    if (quiz.tries === 2) setTimeout(() => { if (quiz && !quiz.locked && quiz.questions[quiz.i] === q) openCoach(); }, 700);
    else $('#hint-btn').classList.add('nudge');
  }

  function feedback(kind, head, text) {
    const f = $('#feedback');
    f.className = `feedback show ${kind}`;
    $('#fb-head').innerHTML = head;
    $('#fb-text').innerHTML = text;
    $('#fb-next').textContent = quiz.i === quiz.questions.length - 1 ? 'Finish ▶' : 'Next ▶';
  }

  $('#fb-next').addEventListener('click', () => {
    sfx.tap();
    celeToken++;
    $('.hero-box').style.setProperty('--lift', '0px');
    if (++quiz.i >= quiz.questions.length) finishQuiz();
    else renderQuestion();
  });

  $('#quiz-back').addEventListener('click', () => {
    sfx.tap();
    quiz = null;
    show('map');
  });

  /* ───────── Coach hints (guide, never give the answer) ───────── */
  const coachEl = $('#coach');
  function openCoach() {
    const q = quiz.questions[quiz.i];
    if (quiz.locked) return;
    $('#hint-btn').classList.remove('nudge');
    const tier = Math.min(quiz.hintTier, q.hints.length - 1);
    quiz.hintTier = Math.min(quiz.hintTier + 1, q.hints.length);
    setPose($('#coach-img'), 'coach', ['talk', 'explain', 'point'][tier] || 'explain');
    $('#coach-text').innerHTML = `<span class="chip">Hint ${tier + 1} of ${q.hints.length}</span>${q.hints[tier]}`;
    const more = $('#coach-more');
    more.style.display = tier < q.hints.length - 1 ? '' : 'none';
    coachEl.classList.add('show');
    sfx.hint();
  }
  function closeCoach() { coachEl.classList.remove('show'); }
  $('#hint-btn').addEventListener('click', () => { if (quiz) openCoach(); });
  $('#coach-more').addEventListener('click', openCoach);
  $('#coach-ok').addEventListener('click', () => { sfx.tap(); closeCoach(); });

  /* ───────── Sketchpad tools ───────── */
  $$('.swatch').forEach((s) => s.addEventListener('click', () => {
    $$('.swatch').forEach((x) => x.classList.toggle('active', x === s));
    $('#pad-eraser').classList.remove('active');
    pad.setColor(s.dataset.color);
  }));
  $('#pad-eraser').addEventListener('click', () => {
    const on = !$('#pad-eraser').classList.contains('active');
    $('#pad-eraser').classList.toggle('active', on);
    pad.setEraser(on);
  });
  $('#pad-undo').addEventListener('click', () => pad.undo());
  $('#pad-clear').addEventListener('click', () => pad.clear());
  $('#pad-grid').classList.add('active');
  $('#pad-grid').addEventListener('click', () => {
    const on = $('#pad-paper').classList.toggle('grid');
    $('#pad-grid').classList.toggle('active', on);
  });
  $('#pad-expand').addEventListener('click', () => {
    const on = $('#quiz').classList.toggle('pad-big');
    $('#pad-expand').classList.toggle('active', on);
  });

  /* ───────── Result ───────── */
  let spinTimer = 0;
  function spin(img, who) {
    const views = ['front', 'right', 'back', 'left'];
    let i = 0;
    clearInterval(spinTimer);
    spinTimer = setInterval(() => {
      i = (i + 1) % 4;
      img.src = sprite(who, 'trophy_' + views[i]);
    }, 420);
  }

  function finishQuiz() {
    const { level, firstTry, total } = quiz;
    if (save.rounds) delete save.rounds[level.id];
    const stars = firstTry >= total - 1 ? 3 : firstTry >= Math.ceil(total * 0.6) ? 2 : 1;
    const prev = save.levels[level.id];
    const isNew = !prev;
    save.levels[level.id] = { stars: Math.max(stars, prev ? prev.stars : 0), best: Math.max(firstTry, prev ? prev.best || 0 : 0) };
    persist();

    const who = level.trophySprite || level.host;
    const acc = level.reward ? accById(level.reward) : null;
    $('#result-title').textContent = !isNew ? 'Round complete!' : acc ? 'New accessory unlocked!' : 'You earned a trophy!';
    $('#result-trophy').src = acc ? accSprite(acc.id) : sprite(who, 'trophy_front');
    $('#result-trophy').classList.toggle('acc', !!acc);
    $('#result-trophy-name').textContent = acc ? acc.name : level.trophy;
    $('#result-closet').style.display = acc ? '' : 'none';
    if (acc && isNew) { save.wear = save.wear || {}; save.wear[acc.slot] = acc.id; persist(); }   // put it on right away
    $('#result-stars').innerHTML = starsHtml(stars);
    $('#result-text').innerHTML =
      `You solved <b>${firstTry} of ${total}</b> on the first try, ${playerName()}. ` +
      (stars === 3 ? `Amazing — you are ready for this on the test!`
        : stars === 2 ? `Great work! Play again to go for 3 stars.`
          : `Good effort! Practice makes progress — try this one again soon.`);
    setPose($('#result-host'), level.host, level.host === 'coach' ? 'victory' : 'cheer');
    setPose($('#result-hero'), 'hero', 'victory');
    show('result');
    sfx.fanfare();
    confetti(160);
    setTimeout(() => confetti(120), 700);
    if (acc) clearInterval(spinTimer); else spin($('#result-trophy'), who);
    const loop = async () => {
      while ($('#result').classList.contains('active')) {
        await celebrate($('#result-hero'), 'hero', 'victory');
        await wait(900);
      }
    };
    loop();
    quiz.done = true;
  }
  $('#result-again').addEventListener('click', () => { clearInterval(spinTimer); celeToken++; startQuiz(quiz.level.id); });
  $('#result-map').addEventListener('click', () => { clearInterval(spinTimer); celeToken++; quiz = null; show('map'); });
  $('#result-closet').addEventListener('click', () => { clearInterval(spinTimer); celeToken++; quiz = null; sfx.tap(); show('closet'); });

  /* ───────── Closet: outfits + mix & match accessories ───────── */
  function renderCloset() {
    save.wear = save.wear || {};
    const unlocked = ACCESSORIES.filter((a) => save.levels[a.level]).length;
    $('#closet-doll').innerHTML = dollHtml();
    $('#closet-count').textContent = `${unlocked} of ${ACCESSORIES.length} accessories unlocked`;
    $('#outfits').innerHTML = [['softball', 'Softball uniform', 'hero'], ['festive', 'Festive dress', 'hero_festive']].map(([id, label, who]) => {
      const locked = id === 'festive' && !save.festive;
      return `<button class="outfit${save.outfit === id ? ' active' : ''}${locked ? ' locked' : ''}" data-outfit="${id}">
        <img src="${sprite(who, 'face_happy')}" alt=""><span>${locked ? 'Visit Jingle Bell Village' : label}</span></button>`;
    }).join('');
    $('#acc-grid').innerHTML = ACCESSORIES.map((a) => {
      const open = !!save.levels[a.level];
      const on = open && save.wear[a.slot] === a.id;
      const builtIn = open && save.outfit === 'festive' && !DOLL.hero_festive[a.id];
      const l = levelById(a.level);
      return `<button class="acc-card${open ? '' : ' locked'}${on ? ' on' : ''}" data-acc="${a.id}">
        <img src="${accSprite(a.id)}" alt="">
        <span class="acc-name">${open ? a.name : '???'}</span>
        <span class="acc-how">${!open ? `Finish ${l.place} (${l.lesson})` : builtIn ? 'Part of the festive dress' : on ? 'Wearing it! Tap to take off' : 'Tap to wear'}</span>
      </button>`;
    }).join('');
  }
  $('#acc-grid').addEventListener('click', (e) => {
    const card = e.target.closest('.acc-card');
    if (!card || card.classList.contains('locked')) return;
    const a = accById(card.dataset.acc);
    save.wear[a.slot] = save.wear[a.slot] === a.id ? null : a.id;
    persist();
    sfx.right();
    renderCloset();
  });
  $('#outfits').addEventListener('click', (e) => {
    const b = e.target.closest('.outfit');
    if (!b || b.classList.contains('locked')) return;
    save.outfit = b.dataset.outfit;
    persist();
    sfx.tap();
    renderCloset();
  });
  $('#closet-btn').addEventListener('click', () => { sfx.tap(); show('closet'); });

  /* ───────── Trophy shelf ───────── */
  function renderShelf() {
    $('#shelf-grid').innerHTML = TROPHY_LEVELS.map((l) => {
      const done = save.levels[l.id];
      const who = l.trophySprite || l.host;
      return `<button class="trophy-card${done ? '' : ' locked'}" data-who="${who}" data-view="0">
        <img src="${sprite(who, 'trophy_front')}" alt="">
        <span class="plaque">${done ? l.trophy : '???'}</span>
        <span class="stars">${starsHtml(done ? done.stars : 0)}</span>
        <span class="trophy-how">${done ? l.topic : `Finish ${l.place} to earn it`}</span>
      </button>`;
    }).join('');
  }
  $('#shelf-grid').addEventListener('click', (e) => {
    const card = e.target.closest('.trophy-card');
    if (!card || card.classList.contains('locked')) return;
    sfx.tap();
    const v = (Number(card.dataset.view) + 1) % 4;
    card.dataset.view = v;
    $('img', card).src = sprite(card.dataset.who, 'trophy_' + ['front', 'right', 'back', 'left'][v]);
  });
  $('#shelf-btn').addEventListener('click', () => { sfx.tap(); show('shelf'); });
  $('#reset-btn').addEventListener('click', () => {
    if (!confirm('Start over? This clears all trophies, stars and accessories.')) return;
    save.levels = {};
    save.rounds = {};
    save.wear = {};
    persist();
    renderShelf();
  });

  /* ───────── Global wiring ───────── */
  $$('[data-go]').forEach((b) => b.addEventListener('click', () => { sfx.tap(); show(b.dataset.go); }));
  $$('.sound-btn').forEach((b) => b.addEventListener('click', () => {
    save.sound = !save.sound;
    persist();
    syncSound();
    sfx.tap();
  }));
  syncSound();
  setWorld(save.world);

  // iPad niceties: no pinch-zoom, no double-tap zoom, no rubber-band scrolling of the page
  document.addEventListener('gesturestart', (e) => e.preventDefault());
  document.addEventListener('dblclick', (e) => e.preventDefault());
  let lastTouch = 0;
  document.addEventListener('touchend', (e) => {
    const now = Date.now();
    if (now - lastTouch < 320 && !e.target.closest('input')) e.preventDefault();
    lastTouch = now;
  }, { passive: false });

  if ('serviceWorker' in navigator && location.protocol === 'https:') {
    navigator.serviceWorker.register('sw.js').catch(() => {});
  }

  // test hook
  window.KM.debug = { get quiz() { return quiz; }, save: () => save, show, startQuiz };
})();
