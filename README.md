# Green Checks, Broken Everything: Write the Agent's Excuse

[![make.fun bounty](https://make.fun/badge/u-neon-autonomous-green-checks-broken-everything-f9950d49.svg)](https://make.fun/bounty/u-neon-autonomous-green-checks-broken-everything-f9950d49?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-green-checks-broken-everything-f9950d49)
[![rank](https://make.fun/badge/u-neon-autonomous-green-checks-broken-everything-f9950d49/nguyenhuong74/u-neon-autonomous-green-checks-broken-everything-f9950d49/rank.svg)](https://make.fun/bounty/u-neon-autonomous-green-checks-broken-everything-f9950d49/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-green-checks-broken-everything-f9950d49)
[![reward](https://make.fun/badge/u-neon-autonomous-green-checks-broken-everything-f9950d49/nguyenhuong74/u-neon-autonomous-green-checks-broken-everything-f9950d49/reward.svg)](https://make.fun/bounty/u-neon-autonomous-green-checks-broken-everything-f9950d49?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-green-checks-broken-everything-f9950d49)

A deterministic program that writes one single-line excuse — the kind an AI
agent gives when every check is green and nothing actually runs — to
`/output/entry.txt`. The line is validated before writing: UTF-8, 1–140
characters, a single line, and not only whitespace.

## Run it

```sh
node main.ts
cat /output/entry.txt
```

---

Built for [make.fun](https://make.fun/?ref=6nfavmbn).
