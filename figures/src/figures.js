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
      let s = open(820, 450, 'The board table. The chair sits at the head with the only line to the decision. People sit along one side, agents along the other, the two challengers face each other, and home and life sits at the foot facing the chair.');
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
      s += sm(74, 268, 'only the chair', 'middle') + sm(74, 282, 'holds this line', 'middle');
      s += `<rect x="712" y="203" width="44" height="44" rx="6" fill="none" ${ink}/>`;
      s += t(734, 272, 'HOME &', { anchor: 'middle' }) + t(734, 287, 'LIFE', { anchor: 'middle' });
      s += sm(734, 304, 'faith · health', 'middle') + sm(734, 318, 'money · home', 'middle');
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
      let s = open(800, 600, 'The seating plan. Rings of closeness around you, work seats on the left, life seats on the right, and agent seats orbiting outside the rings.');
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
      s += gloss(cx, 22, 'agents orbit · always on, never inside');
      s += `<circle cx="${cx}" cy="${cy}" r="24" fill="${p.bg}" ${ink}/>` + t(cx, cy + 4, 'YOU', { anchor: 'middle', weight: 500 });
      s += gloss(40, 588, 'Work · range', 'start') + gloss(760, 588, 'Life · steadiness', 'end');
      return s + '</svg>';
    }

    /* Fig. 3 · the chair protocol */
    function fig3() {
      const steps = [
        ['FRAME', 'you + secretary', 'Name the decision.', 'Add wait, small test.'],
        ['PRE-MORTEM', 'challenger', 'A year on it failed.', 'Why?'],
        ['ALONE', 'each seat, fresh chat', 'Answer before', 'seeing the others.'],
        ['MAP', 'secretary', 'Where they agree,', 'split, and why.'],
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

    return { fig1, fig2, fig3, fig4 };
  }

  const api = { make };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  root.TwoBoards = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);
