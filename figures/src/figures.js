/* Two Boards, One Chair: the four figures, drawn once.
   Gem Alpha house style: lines only; cream, ink, muted, rule; copper means the verdict and nothing else.
   make(palette) returns { fig1, fig2, fig3, fig4 }, each a function returning an SVG string.
   Used by figures/build.mjs (static SVGs for the repo) and by the diagram page (themed with CSS vars). */
(function (root) {
  function make(p) {
    const MONO = 'IBM Plex Mono, ui-monospace, Menlo, monospace';
    const SERIF = 'Source Serif 4, Georgia, serif';
    const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    const ink = `stroke="${p.ink}" stroke-width="1.4"`;
    const dash = `${ink} stroke-dasharray="5 4"`;
    const rule = `stroke="${p.rule}" stroke-width="1.2"`;
    const cu = `stroke="${p.copper}" stroke-width="2.6"`;
    const t = (x, y, s, o = {}) =>
      `<text x="${x}" y="${y}" font-family="${o.serif ? SERIF : MONO}" font-size="${o.size || 12}"` +
      (o.italic ? ' font-style="italic"' : '') + (o.weight ? ` font-weight="${o.weight}"` : '') +
      ` text-anchor="${o.anchor || 'start'}" fill="${o.fill || p.ink}" paint-order="stroke" stroke="${p.bg}" stroke-width="4" stroke-linejoin="round">${esc(s)}</text>`;
    const gloss = (x, y, s, a = 'middle', fill) => t(x, y, s, { serif: 1, italic: 1, size: 15, fill: fill || p.muted, anchor: a });
    const sm = (x, y, s, a = 'start', fill) => t(x, y, s, { size: 11, fill: fill || p.muted, anchor: a });
    const open = (w, h, label) =>
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(label)}">` +
      (p.bgRect ? `<rect width="${w}" height="${h}" fill="${p.bg}"/>` : '');

    /* Fig. 1 · the board table */
    function fig1() {
      let s = open(860, 450, 'The board table. You sit at the head with the only line to the decision. People sit along one side, agents along the other, the two challengers face each other, and home and life sits at the foot of the table facing you. Legend: solid square, person; dashed square, agent; copper line, your decision.');
      s += gloss(475, 26, 'People · backing and truth');
      s += `<rect x="260" y="150" width="430" height="150" rx="75" fill="none" ${ink}/>`;
      const top = ['SPONSOR', 'MENTOR', 'CHALLENGER', 'COACH', 'REVERSE|MENTOR'];
      const bot = ['SECRETARY', 'STRATEGIST', 'CHALLENGER', 'TUTOR', 'REHEARSAL'];
      const xs = [300, 385, 470, 555, 640];
      const lab = (w, x, y) => w.split('|').map((v, i) => t(x, y + i * 15, v, { anchor: 'middle' })).join('');
      s += `<line x1="470" y1="150" x2="470" y2="302" ${rule} stroke-dasharray="2 5"/>` + sm(478, 230, 'sharpen ↕ test');
      xs.forEach((x, i) => {
        s += `<rect x="${x - 20}" y="108" width="40" height="40" rx="6" fill="${p.bg}" ${ink}/>` + lab(top[i], x, top[i].includes('|') ? 78 : 92);
        s += `<rect x="${x - 20}" y="302" width="40" height="40" rx="6" fill="${p.bg}" ${dash}/>` + lab(bot[i], x, 364);
      });
      s += `<circle cx="215" cy="225" r="26" fill="none" ${ink}/>` + t(215, 229, 'YOU', { anchor: 'middle', weight: 500 });
      s += `<line x1="189" y1="225" x2="128" y2="225" ${cu}/><rect x="20" y="204" width="108" height="42" rx="2" fill="none" ${cu}/>`;
      s += t(74, 229, 'DECISION', { anchor: 'middle', weight: 500, fill: p.copper });
      s += sm(74, 268, 'only you', 'middle') + sm(74, 282, 'make the call', 'middle');
      s += `<rect x="684" y="203" width="44" height="44" rx="6" fill="${p.bg}" ${ink}/>`;
      s += t(748, 222, 'HOME &', {}) + t(748, 237, 'LIFE', {});
      s += sm(748, 256, 'faith · health', 'start') + sm(748, 270, 'money · home', 'start');
      s += `<rect x="24" y="392" width="14" height="14" rx="3" fill="none" ${ink}/>` + sm(44, 403, 'person', 'start', p.ink);
      s += `<rect x="24" y="414" width="14" height="14" rx="3" fill="none" ${dash}/>` + sm(44, 425, 'agent', 'start', p.ink);
      s += `<line x1="110" y1="399" x2="134" y2="399" ${cu}/>` + sm(140, 403, 'your decision', 'start', p.ink);
      s += gloss(475, 436, 'Agents · range and reps');
      return s + '</svg>';
    }

    /* Fig. 2 · the seating plan */
    function fig2() {
      const cx = 400, cy = 322, R = [0, 82, 150, 215], RA = 258;
      const seats = [
        ['CHALLENGER', 1, 150], ['COACH', 1, 210], ['HOME', 1, 0],
        ['SPONSOR', 2, 135], ['MENTOR', 2, 180], ['REVERSE MENTOR', 2, 225], ['FAITH OR MEANING', 2, 35], ['CLOSE FRIENDS', 2, -35],
        ['DORMANT TIES', 3, 160], ['ROLE MODELS', 3, 200], ['HEALTH (QUALIFIED)', 3, 18], ['MONEY (QUALIFIED)', 3, -18], ['GUIDES', 3, -52]
      ];
      const agents = ['SECRETARY', 'STRATEGIST', 'CHALLENGER', 'TUTOR', 'REHEARSAL'];
      const P = (r, a) => [+(cx + r * Math.cos(a * Math.PI / 180)).toFixed(1), +(cy - r * Math.sin(a * Math.PI / 180)).toFixed(1)];
      let s = open(800, 625, 'The seating plan. Rings of closeness around you, work seats on the left, life seats on the right, and agent seats orbiting outside the rings.');
      s += `<line x1="${cx}" y1="${cy - R[3] - 8}" x2="${cx}" y2="${cy + R[3] + 8}" ${rule}/>`;
      [1, 2, 3].forEach(i => { s += `<circle cx="${cx}" cy="${cy}" r="${R[i]}" fill="none" ${rule}/>`; });
      s += `<circle cx="${cx}" cy="${cy}" r="${RA}" fill="none" stroke="${p.muted}" stroke-width="1.4" stroke-dasharray="5 4"/>`;
      const rn = ['', 'inner · weekly', 'middle · monthly', 'outer · occasional'];
      [1, 2, 3].forEach(i => { s += sm(cx + 6, cy - R[i] + 15, rn[i]); });
      seats.forEach(([n, r, a]) => {
        const [x, y] = P(R[r], a), c = Math.cos(a * Math.PI / 180);
        const anc = c < -0.3 ? 'end' : c > 0.3 ? 'start' : 'middle';
        const dx = anc === 'end' ? -11 : anc === 'start' ? 11 : 0;
        s += `<circle cx="${x}" cy="${y}" r="5.5" fill="${p.ink}"/>` + t(x + dx, y + 4, n, { anchor: anc });
      });
      agents.forEach((n, i) => {
        const [x, y] = P(RA, 126 - i * 18);
        s += `<circle cx="${x}" cy="${y}" r="6" fill="${p.bg}" stroke="${p.ink}" stroke-width="1.4" stroke-dasharray="2 2"/>`;
        s += t(x, y - 13, n, { anchor: 'middle', size: 11 });
      });
      s += gloss(cx, 22, 'agents orbit outside · tools, not relationships');
      s += `<circle cx="${cx}" cy="${cy}" r="24" fill="${p.bg}" ${ink}/>` + t(cx, cy + 4, 'YOU', { anchor: 'middle', weight: 500 });
      s += gloss(40, 612, 'Work', 'start') + gloss(760, 612, 'Life', 'end');
      s += `<circle cx="318" cy="608" r="5" fill="${p.ink}"/>` + sm(328, 612, 'person', 'start', p.ink);
      s += `<circle cx="410" cy="608" r="5" fill="none" stroke="${p.ink}" stroke-width="1.4" stroke-dasharray="2 2"/>` + sm(420, 612, 'agent seat', 'start', p.ink);
      return s + '</svg>';
    }

    /* Fig. 3 · the chair protocol */
    function fig3() {
      const steps = [
        ['FRAME', 'you + secretary', 'Name the decision.', 'Add wait, small test.'],
        ['PRE-MORTEM', 'challenger', 'A year on it failed.', 'Why?'],
        ['ALONE', 'fresh chat, memory off', 'Answer before', 'seeing the others.'],
        ['COMPARE', 'secretary', 'Where they agree,', 'split, and why.'],
        ['HUMAN TEST', 'one real person', 'Ask someone who', 'really disagrees.'],
        ['DECIDE', 'the chair', 'You decide.', 'Only you.'],
        ['LOG', 'you + secretary', 'What, why, confidence,', 'review date.']
      ];
      const x0 = 75, dx = 125, X = i => x0 + i * dx;
      let s = open(900, 250, 'The chair protocol. Seven steps on one track: frame, pre-mortem, alone, map, human test, decide, log. Agents sharpen in steps two to four, a person tests in step five, and only step six, decide, is the chair.');
      s += `<line x1="${X(0)}" y1="80" x2="${X(6)}" y2="80" ${ink}/>`;
      steps.forEach((st, i) => {
        const x = X(i), v = i === 5;
        s += `<circle cx="${x}" cy="80" r="${v ? 8 : 6.5}" fill="${v ? p.copper : p.bg}" stroke="${v ? p.copper : p.ink}" stroke-width="1.4"/>`;
        s += t(x, 56, st[0], { anchor: 'middle', weight: 500, fill: v ? p.copper : p.ink });
        s += sm(x, 108, st[1], 'middle');
        s += t(x, 132, st[2], { serif: 1, size: 13, anchor: 'middle' }) + t(x, 149, st[3], { serif: 1, size: 13, anchor: 'middle' });
      });
      s += `<line x1="${X(1) - 40}" y1="190" x2="${X(3) + 40}" y2="190" fill="none" ${dash}/>` + gloss(X(2), 214, 'agents sharpen');
      s += `<line x1="${X(4) - 40}" y1="190" x2="${X(4) + 40}" y2="190" fill="none" ${ink}/>` + gloss(X(4), 214, 'a person tests');
      s += `<line x1="${X(5) - 40}" y1="190" x2="${X(5) + 40}" y2="190" ${cu}/>` + gloss(X(5), 214, 'you decide', 'middle', p.copper);
      return s + '</svg>';
    }

    /* Fig. 4 · the tending rhythm */
    function fig4() {
      const rows = [
        ['EACH WEEK', ['Give one person something:', 'an article, an introduction, thanks.'], ['Run one real decision through one seat.', 'Note when it simply agreed with you.']],
        ['EACH MONTH', ['One real conversation.', 'Ask a question, not a favour.'], ['Read the decision log.', 'Is the Challenger still challenging?']],
        ['EACH QUARTER', ['Redraw the map.', 'Test one hoped-for sponsor.'], ['Re-test every seat on a past decision.', 'Tune it or retire it.']],
        ['EACH YEAR', ['Sit on someone else’s board.', 'Sponsor someone not like you.'], ['Rebuild seats on the current model.', 'Re-read every guardrail.']]
      ];
      const top = 60, rh = 80, yRow = i => top + i * rh + 30;
      let s = open(900, 440, 'The tending rhythm. A two-lane calendar of what to do for people and for agents each week, month, quarter and year, looping back to the start: not set and forget.');
      s += t(200, 40, 'PEOPLE', { weight: 500 }) + `<line x1="200" y1="50" x2="520" y2="50" ${ink}/>`;
      s += t(560, 40, 'AGENTS', { weight: 500 }) + `<line x1="560" y1="50" x2="880" y2="50" fill="none" ${dash}/>`;
      rows.forEach((r, i) => {
        const y = yRow(i);
        s += `<circle cx="54" cy="${y - 4}" r="${3 + i * 2}" fill="none" ${ink}/>`;
        s += t(74, y, r[0]);
        r[1].forEach((l, j) => { s += t(200, y + j * 19, l, { serif: 1, size: 14 }); });
        r[2].forEach((l, j) => { s += t(560, y + j * 19, l, { serif: 1, size: 14 }); });
        s += `<line x1="74" y1="${top + (i + 1) * rh}" x2="880" y2="${top + (i + 1) * rh}" ${rule}/>`;
      });
      const y1 = yRow(0) - 4, y4 = yRow(3) - 4;
      s += `<path d="M 30 ${y4} C 6 ${y4}, 6 ${y1}, 30 ${y1}" fill="none" ${ink}/>`;
      s += `<path d="M 23 ${y1 - 5} L 31 ${y1} L 23 ${y1 + 5}" fill="none" ${ink}/>`;
      s += gloss(74, 420, 'Not set and forget. Fund it: decide what you will stop before you add a seat.', 'start');
      return s + '</svg>';
    }

    const arrow = (x1, y1, x2, y2, style = ink) => {
      const a = Math.atan2(y2 - y1, x2 - x1), h = 7;
      const p1 = [x2 - h * Math.cos(a - 0.45), y2 - h * Math.sin(a - 0.45)], p2 = [x2 - h * Math.cos(a + 0.45), y2 - h * Math.sin(a + 0.45)];
      return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" ${style}/><path d="M ${p1[0].toFixed(1)} ${p1[1].toFixed(1)} L ${x2} ${y2} L ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}" fill="none" ${ink}/>`;
    };

    /* Fig. 5 · the path: seven steps, set up once, then tend */
    function fig5() {
      const steps = [
        ['A DECISION', '5 min'], ['MAP PEOPLE', '15 min'], ['ASK + CALL', '30 min'], ['SORT GAPS', '10 min'],
        ['BUILD A SEAT', '30 min'], ['CHAIR IT', '45 min'], ['TEND', '15 min a week']
      ];
      const X = i => 40 + i * 120, W = 110, H = () => 64, top0 = i => 196 - i * 20, base = 250;
      let s = open(900, 310, 'The path: seven steps drawn as a rising staircase. One, pick a real decision, 5 minutes. Two, map your people, 15 minutes. Three, test hoped-for seats and reconnect, 30 minutes. Four, sort each gap into person or agent, 10 minutes. Five, build one agent seat, 30 minutes. Six, chair the decision, 45 minutes, where you give the verdict. Seven, tend both boards, 15 minutes a week. Setup takes just over two hours across a fortnight. All steps are drawn the same size.');
      steps.forEach(([name, time], i) => {
        const x = X(i), top = top0(i), tend = i === 6;
        s += `<rect x="${x}" y="${top}" width="${W}" height="${H(i)}" fill="none" ${tend ? dash : ink}/>`;
        s += t(x + 4, top - 28, name, { weight: 500 });
        s += sm(x + 4, top - 12, time);
        s += t(x + 10, top + H(i) - 14, String(i + 1), { serif: 1, size: 22, fill: p.muted });
      });
      const c6 = [X(5) + W - 16, top0(5) + 16];
      s += `<circle cx="${c6[0]}" cy="${c6[1]}" r="6" fill="${p.copper}"/>` + sm(X(5) + W / 2, top0(5) + H() + 16, 'you decide', 'middle', p.copper);
      const cx7 = X(6) + 64, cy7 = top0(6) + 36;
      s += `<path d="M ${cx7 + 16} ${cy7} A 16 16 0 1 1 ${cx7} ${cy7 - 16}" fill="none" ${ink}/>`;
      s += `<path d="M ${cx7 - 5} ${cy7 - 21} L ${cx7} ${cy7 - 16} L ${cx7 - 5} ${cy7 - 11}" fill="none" ${ink}/>`;
      s += `<line x1="${X(0)}" y1="272" x2="${X(5) + W}" y2="272" ${ink}/>` + gloss((X(0) + X(5) + W) / 2, 296, 'Set up · just over two hours, across a fortnight');
      s += `<line x1="${X(6)}" y1="272" x2="${X(6) + W}" y2="272" fill="none" ${dash}/>` + gloss(X(6) + W / 2, 296, 'then every week');
      return s + '</svg>';
    }

    /* Fig. 6 · a worked board map (example, not a real person's board) */
    function fig6() {
      const rows = [
        ['SPONSOR', 'A senior leader', 'Would they put my name forward?', 'never asked', 'hoped'],
        ['MENTOR', 'A former manager', 'Career guidance, references', 'two months ago', 'confirmed'],
        ['CHALLENGER', 'A peer who disagrees well', 'Tells me where plans are weak', 'last month', 'confirmed'],
        ['COACH', '', '', '', 'empty'],
        ['REVERSE MENTOR', '', '', '', 'empty'],
        ['HOME', 'Partner', 'Steadiness, honest perspective', 'this week', 'confirmed'],
        ['HEALTH', '', '', '', 'empty'],
        ['MONEY', '', '', '', 'empty'],
        ['DORMANT TIE', 'An ex-colleague, now in AI', 'A fresh view on my plans', 'years ago', 'reconnect']
      ];
      const cols = [40, 200, 430, 680, 800], y0 = 84, rh = 36;
      let s = open(900, 460, 'An example board map, not a real person’s board. Columns: seat, who, what they actually give, when they last helped, status. Mentor, challenger and home are confirmed. The sponsor is hoped for and never asked. Coach, reverse mentor, health and money are empty. A dormant tie, an ex-colleague now in AI, is marked to reconnect.');
      ['SEAT', 'WHO', 'WHAT THEY ACTUALLY GIVE', 'LAST HELPED', 'STATUS'].forEach((h, i) => { s += t(cols[i], 40, h, { size: 11, fill: p.muted }); });
      s += `<line x1="40" y1="52" x2="880" y2="52" ${ink}/>`;
      rows.forEach((r, i) => {
        const y = y0 + i * rh, empty = r[4] === 'empty';
        s += t(cols[0], y, r[0]);
        if (empty) s += `<line x1="${cols[1]}" y1="${y - 4}" x2="${cols[3] + 90}" y2="${y - 4}" stroke="${p.muted}" stroke-width="1.2" stroke-dasharray="3 5"/>`;
        else [1, 2, 3].forEach(c => { s += t(cols[c], y, r[c], { serif: 1, size: 14 }); });
        const sx = cols[4] + 6, sy = y - 4;
        if (r[4] === 'confirmed') s += `<circle cx="${sx}" cy="${sy}" r="5" fill="${p.ink}"/>`;
        else if (r[4] === 'hoped') s += `<circle cx="${sx}" cy="${sy}" r="5" fill="${p.bg}" ${ink}/><path d="M ${sx} ${sy - 5} A 5 5 0 0 1 ${sx} ${sy + 5} Z" fill="${p.ink}"/>`;
        else if (r[4] === 'empty') s += `<circle cx="${sx}" cy="${sy}" r="5" fill="none" stroke="${p.muted}" stroke-width="1.2" stroke-dasharray="2 2"/>`;
        else s += `<circle cx="${sx}" cy="${sy}" r="5" fill="none" ${ink}/>` + arrow(sx - 2, sy, sx + 3, sy);
        s += sm(sx + 12, y, r[4] === 'hoped' ? 'hoped for' : r[4], 'start', empty ? p.muted : p.ink);
        s += `<line x1="40" y1="${y + 14}" x2="880" y2="${y + 14}" ${rule}/>`;
      });
      s += gloss(40, 430, 'An example, not a real board. Empty is information: four gaps, one seat to ask, one tie to wake.', 'start');
      return s + '</svg>';
    }

    /* Fig. 7 · person or agent? sorting a gap */
    function fig7() {
      let s = open(900, 470, 'Sorting a gap on your map. First question: does it need trust, someone to vouch for you, care for you or bring lived experience? If yes, it is a person: sponsor, mentor, coach, home, faith. If no: does it need a qualification such as health, money or legal? If yes, a qualified person. If no: is it range or reps, such as research, preparation, rehearsal or a first critique? If yes, an agent seat. If no, it is probably not a board seat. Challenge needs both: an agent sharpens the question and a person tests it.');
      s += t(40, 36, 'A GAP ON YOUR MAP', { weight: 500 });
      s += arrow(80, 44, 80, 68);
      const qs = [
        ['Does it need trust? Someone to vouch for you,', 'care for you, or bring lived experience.', 'A PERSON', 'sponsor · mentor · coach · home · faith', ink],
        ['Does it need a qualification?', 'Health, money, legal.', 'A QUALIFIED PERSON', 'GP · adviser · accountant · lawyer', ink],
        ['Is it range or reps? Research, preparation,', 'rehearsal, a first critique.', 'AN AGENT SEAT', 'secretary · strategist · tutor · rehearsal', dash]
      ];
      qs.forEach(([a, b, o, ex, st], i) => {
        const y = 70 + i * 110;
        s += `<rect x="40" y="${y}" width="430" height="64" rx="4" fill="none" ${rule}/>`;
        s += t(56, y + 27, a, { serif: 1, size: 14 }) + t(56, y + 47, b, { serif: 1, size: 14 });
        s += arrow(470, y + 32, 556, y + 32) + sm(500, y + 24, 'yes', 'start', p.ink);
        s += `<rect x="560" y="${y}" width="310" height="64" rx="4" fill="none" ${st}/>`;
        s += t(576, y + 28, o, { weight: 500 }) + sm(576, y + 48, ex);
        s += arrow(80, y + 64, 80, y + 106 - (i === 2 ? 16 : 0)) + sm(90, y + 90, 'no', 'start', p.ink);
      });
      s += t(40, 406, 'Probably not a board seat. Leave it empty, or ask again next quarter.', { serif: 1, size: 14, fill: p.muted });
      s += `<line x1="40" y1="428" x2="870" y2="428" ${rule}/>`;
      s += gloss(40, 454, 'Challenge needs both: an agent sharpens the question, a person tests it.', 'start');
      return s + '</svg>';
    }

    /* Fig. 8 · anatomy of one agent seat */
    function fig8() {
      const rows = [
        ['LENS', 'An outsider paid to doubt me. A viewpoint, not a celebrity.'],
        ['ROLE', 'Find the strongest case against my plan.'],
        ['HOW WE WORK', 'Ask me up to three questions first. Advise, never decide.'],
        ['KNOWLEDGE', 'Only what I give it. Roles, not names. Nothing confidential.'],
        ['OUTPUT', 'Key assumptions, a pre-mortem, one alternative, who to ask.'],
        ['GUARDRAILS', 'No verdicts. Flag uncertainty. Stay in your lane.'],
        ['TEST', 'Run it on a past decision. New insight? Anything invented?'],
        ['REVIEW', 'Every quarter. Tune it or retire it.']
      ];
      const y0 = 104, rh = 44, Y = i => y0 + i * rh;
      let s = open(940, 480, 'Anatomy of one agent seat, the Challenger, drawn as a dashed card with eight rows: lens, role, how we work, knowledge, output, guardrails, test and review. Brackets group them: how we work is lead, don’t just prompt; knowledge, output and guardrails are context creates quality; test and review are build once, improve repeatedly.');
      s += `<rect x="40" y="30" width="620" height="420" rx="6" fill="none" ${dash}/>`;
      s += t(64, 64, 'AGENT SEAT · CHALLENGER', { weight: 500 });
      rows.forEach(([k, v], i) => {
        s += t(64, Y(i), k, { size: 11 }) + t(190, Y(i), v, { serif: 1, size: 14 });
        if (i < rows.length - 1) s += `<line x1="64" y1="${Y(i) + 18}" x2="636" y2="${Y(i) + 18}" ${rule}/>`;
      });
      const br = (a, b, label) => {
        const y1 = Y(a) - 16, y2 = Y(b) + 6;
        return `<path d="M 676 ${y1} L 684 ${y1} L 684 ${y2} L 676 ${y2}" fill="none" ${ink}/>` + gloss(698, (y1 + y2) / 2 + 5, label, 'start');
      };
      s += br(2, 2, 'lead, don’t just prompt') + br(3, 5, 'context creates quality') + br(6, 7, 'build once, improve repeatedly');
      return s + '</svg>';
    }

    return { fig1, fig2, fig3, fig4, fig5, fig6, fig7, fig8 };
  }

  const api = { make };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  root.TwoBoards = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);
