# Two Boards, One Chair: starter kit

Build two small boards and chair both yourself. **People** give you backing and truth. **Agents** give you range and reps. **You** give the verdict. Then you tend both, because a board is not a tool you install.

This kit goes with the Gem Alpha essay [*Two Boards, One Chair*](https://gemalpha.app/editions/two-boards-one-chair), which walks through the seven steps with the evidence behind each one. You need nothing but a notes app and whichever AI assistant you are already allowed to use. You don't need code, accounts or installs.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="figures/1-board-table-dark.svg">
  <img src="figures/1-board-table-light.svg" alt="The board table: people on one side, agents on the other, and only the chair has a line to the decision." width="100%">
</picture>

## The path

There are seven steps. Setup takes just over two hours across a fortnight, then fifteen minutes a week.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="figures/5-the-path-dark.svg">
  <img src="figures/5-the-path-light.svg" alt="The path: seven steps, from a real decision to tending both boards." width="100%">
</picture>

## The 30-minute quickstart

| Minutes | Do this | File |
|---|---|---|
| 5 | Pick **one real leadership problem** you face this month. Write it in two sentences. This is your board's first agenda item. | [`00-start/first-problem.md`](00-start/first-problem.md) |
| 10 | Draw your human board map. One line per person. Mark each seat confirmed, hoped for or empty. | [`01-map/board-map.md`](01-map/board-map.md) |
| 5 | Send one reconnection message to someone you have lost touch with. | [`02-people/reconnect.md`](02-people/reconnect.md) |
| 10 | Build **one** agent seat, the Challenger, by pasting its prompt into your assistant. Run it on your problem. | [`03-agents/seats/challenger.md`](03-agents/seats/challenger.md) |

Then put 45 minutes in your calendar three months from today, called "Redraw the board". Before you close the calendar, write down what you will stop doing to fund it.

That's it. Everything else in the kit is there for when you want to go deeper.

## What's in the kit

```
00-start/        first-problem.md      pick a real problem (outcome before tool)
01-map/          board-map.md          the human board map template
02-people/       seats.md              the human seats and what each gives
                 reconnect.md          scripts for dormant ties
                 sponsor-test.md       the sponsor conversation
03-agents/       seat-spec.md          the eight-part seat template
                 where-to-put-it.md    Claude Projects, Custom GPTs, Copilot, Gems
                 seats/                five copy-and-paste seats
04-chair/        chair-protocol.md     seven steps, a prompt for each
                 decision-log.md       one line per decision
05-tend/         rhythm.md             weekly, monthly, quarterly, yearly
                 quarterly-review.md   the review prompt
PRINCIPLES.md    the chair's six rules
figures/         the eight diagrams (light and dark SVG) and their source
```

## The diagrams

**Where each seat sits.** Distance from you shows how close the tie is. Work seats sit on one side and life seats on the other. Agents orbit outside: always on, never in the inner circle.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="figures/2-seating-plan-dark.svg">
  <img src="figures/2-seating-plan-light.svg" alt="Seating plan: rings of closeness around you, with work seats on the left, life seats on the right, and agents orbiting outside." width="100%">
</picture>

**Person or agent?** Three questions sort every gap on your map.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="figures/7-person-or-agent-dark.svg">
  <img src="figures/7-person-or-agent-light.svg" alt="Person or agent: trust needs a person, a qualification needs a qualified person, range and reps can be an agent." width="100%">
</picture>

**The chair protocol.** There are seven steps. Agents sharpen the question, a person tests it, and only you decide. The prompts for every step are in [`04-chair/chair-protocol.md`](04-chair/chair-protocol.md).

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="figures/3-chair-protocol-dark.svg">
  <img src="figures/3-chair-protocol-light.svg" alt="Chair protocol: frame, pre-mortem, alone, map, human test, decide, log." width="100%">
</picture>

**The tending rhythm.** A board is not set and forget. The details are in [`05-tend/rhythm.md`](05-tend/rhythm.md).

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="figures/4-tending-rhythm-dark.svg">
  <img src="figures/4-tending-rhythm-light.svg" alt="Tending rhythm: what to do for people and for agents each week, month, quarter and year." width="100%">
</picture>

The diagrams are drawn from one source file, [`figures/src/figures.js`](figures/src/figures.js). To rebuild them after an edit, run `node figures/build.mjs`.

## The six rules (short version)

1. **Outcome before the tool.** Start with a genuine leadership problem, not a demo.
2. **Context creates quality.** Give every seat your standards, sources and boundaries.
3. **Challenge before accepting.** Critical checking is part of the work, every time.
4. **Build once, improve repeatedly.** One reusable seat, tuned every quarter.
5. **Lead AI, don't just prompt it.** Delegate clearly, invite questions, stay accountable, keep the guardrails on.
6. **Make room to think.** Every new priority is funded by taking time from another.

The full version is in [`PRINCIPLES.md`](PRINCIPLES.md).

## Four rules the prompts enforce

- **Safety first.** Every prompt starts with: use only your organisation's approved AI tool, describe people by role, never by name, leave out anything confidential, and turn memory off.

- **Every seat asks before it answers.** Each prompt tells the agent to ask you up to three clarifying questions first. That's rule 5: you delegate like a leader, and you don't fire off a query.
- **No seat gives a verdict.** Seats give options, risks and questions. Only you decide.
- **Seats answer alone.** In the chair protocol, each seat answers before it sees any other seat's answer. Debate between agents adds little, while independent first answers add a lot.

## Safety and privacy

- At work, use only the AI tool your organisation has approved, and keep confidential material inside it.
- Keep your human board map somewhere private. It names real people and what you think of them, so it doesn't belong in a shared drive or in an AI tool you don't control.
- Agents are not qualified advisers. Health, money and legal seats on your **human** board should be qualified people.

## Part of Harness in a Box

This kit is the human-and-agent board module for [Harness in a Box](https://github.com/RubyWolff27/harness-in-a-box). If you run the harness, use this kit alongside `core/board/` (personal) and the business edition's board of digital directors. You can also use it on its own.

## Licence and contributions

The text, templates, prompts and diagrams are licensed [CC BY 4.0](LICENSE): use and adapt them freely, with credit to Ruby Wolff and a link back here. The diagram code in `figures/` is [MIT](figures/LICENSE). Improvements are welcome as pull requests. Please don't add famous-person personas: the kit's rule is seats, not celebrities.
