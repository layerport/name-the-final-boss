# Name the Final Boss

[![make.fun bounty](https://make.fun/badge/u-shino-name-the-final-boss-bba81f6d.svg)](https://make.fun/bounty/u-shino-name-the-final-boss-bba81f6d)
[![rank](https://make.fun/badge/u-shino-name-the-final-boss-bba81f6d/layerport/name-the-final-boss/rank.svg)](https://make.fun/bounty/u-shino-name-the-final-boss-bba81f6d)
[![reward](https://make.fun/badge/u-shino-name-the-final-boss-bba81f6d/layerport/name-the-final-boss/reward.svg)](https://make.fun/bounty/u-shino-name-the-final-boss-bba81f6d)

Entry for the [Name the Final Boss](https://make.fun/bounty/u-shino-name-the-final-boss-bba81f6d) bounty on [make.fun](https://make.fun/bounty/u-shino-name-the-final-boss-bba81f6d).

## The entry

**Vexhalor the Unmade** — 19 characters, 3 words.

An invented name with hard consonants, paired with a title word that hints
at world-unmaking menace without explaining itself: a name a player could
repeat days later and still feel the weight of the last encounter in it.

## How it works

`main.ts` (Node 22) writes the name — and nothing else — to
`/output/entry.txt`. The name is a constant in the code, so every run
produces identical bytes. It first checks the name against the entry gate
(1–60 characters, 1–3 words, not blank) and fails loudly if it ever
stops meeting it.

Run it locally with an output override for testing:

```sh
ENTRY_OUTPUT=/tmp/entry.txt node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
