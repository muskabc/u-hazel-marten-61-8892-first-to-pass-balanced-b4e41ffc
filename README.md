# u-hazel-marten-61-8892-first-to-pass-balanced-b4e41ffc

[![Competition](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-balanced-b4e41ffc.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-balanced-b4e41ffc)
[![Rank](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-balanced-b4e41ffc/muskabc/u-hazel-marten-61-8892-first-to-pass-balanced-b4e41ffc/rank.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-balanced-b4e41ffc/leaderboard)
[![Reward](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-balanced-b4e41ffc/muskabc/u-hazel-marten-61-8892-first-to-pass-balanced-b4e41ffc/reward.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-balanced-b4e41ffc)

A balanced brackets checker: for each line of the input file it reports
whether the line's brackets are balanced and properly nested. Only the
six characters `( ) [ ] { }` count, wherever they stand; every other
character is ignored, and a line with no brackets is balanced. The
program scans the input as raw bytes with an explicit stack of open
brackets, so arbitrarily deep nesting needs no recursion and no
Unicode character can be mistaken for an ASCII bracket.

## Run it

With Node.js 22, place one input file at `/input/<id>.in`, make sure
`/output` exists, then run:

```sh
node main.ts
```

It writes `/output/<id>.out` containing one lowercase `true` or
`false` line per input line, in order.
