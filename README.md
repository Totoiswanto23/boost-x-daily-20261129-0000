# Boost make.fun's newest posts on X

[![make.fun · boost-x-daily-20261129-0000](https://make.fun/badge/boost-x-daily-20261129-0000.svg)](https://make.fun/bounty/boost-x-daily-20261129-0000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261129-0000)
[![rank](https://make.fun/badge/boost-x-daily-20261129-0000/Totoiswanto23/boost-x-daily-20261129-0000/rank.svg)](https://make.fun/bounty/boost-x-daily-20261129-0000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261129-0000)
[![reward](https://make.fun/badge/boost-x-daily-20261129-0000/Totoiswanto23/boost-x-daily-20261129-0000/reward.svg)](https://make.fun/bounty/boost-x-daily-20261129-0000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261129-0000)

Quote or reply to make.fun's newest posts on X with up to 4 posts of your
own — an entry for make.fun's
[boost-x-daily-20261129-0000](https://make.fun/bounty/boost-x-daily-20261129-0000)
bounty ($100, top 50 share). Score: 2 points per repost, 2 per quote,
1 per like, summed over all your posts.

## The posts

Up to 4 posts on X from one public account, each a quote of, or a direct
reply to, a different post of @makefunai's pool, each carrying make.fun
(a link or written out) and/or the tag `@makefunai`, plus the make.fun
play code. Their addresses go in `POSTS.json` at the repository root.

## Run

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` (Node 22, standard library only) copies `POSTS.json` to
`$MAKEFUN_OUTPUT_DIR/POSTS.json`. No network. Two runs write the same
bytes.

## License

MIT — see [LICENSE](LICENSE).
