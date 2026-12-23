# Submission package — BNB Chain Privacy Hackathon (AnomaPay track)

**Project:** PrivateSplit — split the bill, not your privacy
**Deadline:** 15 Jan 2027, 23:59 UTC (16 Jan 2027, 06:59 WIB)
**Track:** AnomaPay ($10,000 pool; technical / LLM-assisted / non-code entries welcome)

## Required links (HackQuest)
1. Codebase: https://github.com/sarjitos/privatesplit
2. App website: https://sarjitos.github.io/privatesplit/
3. X post: PENDING — one short post from the user's phone browser near the deadline (x.com is blocked from cloud). Draft below.
4. Video pitch: PENDING — screen capture + captions, no own-voice requirement in official sources. Script below.

## HackQuest fields (English, ready to paste)
- Project name: PrivateSplit
- Tagline: Split a group bill into private AnomaPay payment intents — and see exactly what shielding hides, what it does not, and where the fingerprints are.
- Description: PrivateSplit turns the most familiar group-payment pattern (split bill / rotating savings pool) into a privacy-first flow. Enter a total and members (with optional weights); the deterministic planner allocates shares that always sum exactly to the total (largest-remainder method), produces one AnomaPay shielded payment intent per member, and prints a plain-English disclosure receipt: what stays hidden from the public (who paid whom, each share, the member list), what is still visible (that a shielded transfer happened, deposit/withdrawal boundaries), who can still see what (the AnomaPay backend that builds the proof, anyone you share a receipt with), and the timing/amount fingerprint warning at the edges. It rejects 0x recipients with an explicit explanation — a 0x address would make it a public withdrawal, not a shielded payment. Honest scope: intent-only. Real shielded settlement needs recipient Pay Addresses and AnomaPay backend/indexer credentials issued by Heliax; this prototype does not fake settlement, custody, or SDK validation. No wallet, no keys, no network calls — everything runs locally, and the core logic is unit-tested (10 tests).
- Tech stack: Vanilla JavaScript (ES modules), static HTML, Node test runner. No dependencies.
- Track: AnomaPay

## X post draft (user posts from phone, attach demo screenshot/video)
Built PrivateSplit for the @BNBCHAIN Privacy Hackathon (AnomaPay track): split a group bill into private payment intents, with a plain-English receipt of what shielding hides — and what it doesn't. Live demo: https://sarjitos.github.io/privatesplit/ Code: https://github.com/sarjitos/privatesplit

## Video pitch script (≤2 min, screen capture + captions)
1. (0:00) Title card: "PrivateSplit — split the bill, not your privacy."
2. (0:10) Problem caption: "Splitting a bill onchain today publishes who owes whom, and how much. Forever."
3. (0:25) Live demo: enter total 90, members Ana / Budi / Citra,2 → click Plan.
4. (0:45) Zoom the receipt: hidden vs public vs still-visible-to, fingerprint warning.
5. (1:05) Caption: "0x recipient? Rejected — that would be a public withdrawal, not a shielded payment."
6. (1:20) Honest scope caption: "Intent-only today. Settlement needs Pay Addresses + Heliax backend credentials. We don't fake it."
7. (1:40) Close: links to live demo + repo, "10 unit tests, zero dependencies, runs fully locally."
