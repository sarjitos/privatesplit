# PrivateSplit — BNB Privacy Hackathon (AnomaPay track)

Split a group bill into private AnomaPay payment intents, with a plain-English
disclosure receipt: what stays hidden, what is still visible, and where the
timing/amount fingerprints are.

## Honest scope
- Deterministic planner + privacy receipt. **Intent-only**: real shielded
  settlement needs recipient Pay Addresses and AnomaPay backend/indexer
  credentials issued by Heliax (per Anoma docs). This prototype does not fake
  settlement, custody, or SDK validation.
- No wallet, no keys, no network calls. Everything runs locally.

## Run
Open `index.html` (static, ES modules) or run tests: `node tests/test.mjs`

## Why AnomaPay track
Official track brief welcomes technical, LLM-assisted and non-code entries that
make onchain privacy easier to use or understand. PrivateSplit targets the
most familiar group-payment pattern (split bill / arisan-style pools) and
teaches the privacy boundary at the exact decision screen.
