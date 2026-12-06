# Where to put a seat

Any assistant that saves instructions will do. One seat is one saved assistant.

| Tool | Where the seat spec goes | Where KNOWLEDGE goes |
|---|---|---|
| Claude | Projects → project instructions | Project knowledge (upload files) |
| ChatGPT | GPTs → Create → Instructions | Knowledge files |
| Microsoft 365 Copilot | Agents (Copilot Studio or the agent builder) → instructions | Grounding sources your organisation allows |
| Gemini | Gems → instructions | Gem files |

## No tool that saves instructions? Start here anyway

Keep each seat spec in a notes file and paste it at the start of a new chat. It's clunky, but it works, and the notes file stays your master copy when tools change.

## Turn memory off

ChatGPT and Claude can remember across chats. For the chair protocol, use a temporary chat or turn memory off, so each seat answers on its own and nothing personal carries over.

## Known quirks

| Tool | Quirk | Fix |
|---|---|---|
| Microsoft 365 Copilot | Often answers straight away instead of asking questions first | Reply: "Questions first, please" |
| ChatGPT | Memory can carry context between chats | Use a temporary chat for seats |
| Gemini | May ignore word limits | Ask for "no more than five bullet points" instead |
| Any tool | A model update can make a seat agree again | Re-run the seat's TEST after any visible change |

## Work rules

- At work, use **only** your organisation's approved tool. Build the seats there.
- Confidential material stays inside the approved tool. Never paste it into a personal account.
- Read your organisation's AI policy before you upload documents as KNOWLEDGE.

## Model monoculture

Seats built on one model tend to agree with each other, because models trained the same way narrow towards the same answers (ICLR 2025). If you can use two different model families, put your Challenger on a different one from your other seats. If you can't, the human test in the chair protocol matters even more.
