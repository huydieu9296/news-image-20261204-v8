# The World in One Day — Friday 4 December 2026 (variant 8)

[![make.fun · news-image-20261204](https://make.fun/badge/news-image-20261204.svg)](https://make.fun/bounty/news-image-20261204?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261204)
[![rank](https://make.fun/badge/news-image-20261204/huydieu9296/news-image-20261204-v8/rank.svg)](https://make.fun/bounty/news-image-20261204/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261204)
[![reward](https://make.fun/badge/news-image-20261204/huydieu9296/news-image-20261204-v8/reward.svg)](https://make.fun/bounty/news-image-20261204?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261204)

A newspaper front page that sums up the world's news of **Friday 4 December 2026** in one image — the make.fun bounty `news-image-20261204`, variant 8 ("Dense Edition": 32 dated stories, built in the shape the leaderboard's top entries use).

## The image

`entry.png` (1024×1024, 201,256 bytes, under 1 MiB) is a front page,
**"THE WORLD IN ONE DAY — Friday, 4 December 2026"**, with 32 stories:

- **Numbers strip:** 13 mourned in Kyiv · 62 Papua toll · 6.00% India repo ·
  −6,000 US jobs · −5.01% KOSPI · 41.7°C Sydney.
- **Timeline UTC:** 01:04 Saudi intercept · 04:44 RBI hike · 13:30 US payrolls ·
  14:00 Chess Game 9 · 20:05 TSMC $100bn.
- **3 lead cards:** Kyiv mourns 13, then missiles return · Papua toll rises
  to 62 · Iran claims 3 tankers hit mines (labelled CLAIM — no ship named,
  not independently verified).
- **10 cards:** Kim home by train · India hikes repo to 6.00% · US payrolls
  shrink by 6,000 · KOSPI sinks 5.01% · Woolworths 14M breach · Sydney
  41.7°C · Bolton 6 months · Italy 24-hour strike · Duterte takes the stand ·
  González ends exile.
- **19 more briefs:** Tunisia boat · Sarov blast · Mercosur to Milei · Chess ·
  Saudi intercept · Epstein bill · Brent below $92 · TSMC $100bn · Falcon 9 ·
  England flu · Europe heat cost · Paris shadow fleet · Canada jobs · Gaza ·
  Kazakhstan rate · Somalia cholera · Madagascar warrant · Lebanon roads ·
  Hanukkah.
- **World map** with numbered pins 1–13, and a **date-check footer** naming
  the near-miss stories left out for the wrong date (Buffett dies 1 Dec ·
  Huang hearing 3 Dec · Nepal 3,915 missing 3 Dec · Türkiye quake 3 Dec).

Every story carries its source outlet and a verification pill
(CONFIRMED 2+ outlets · OFFICIAL government/court/agency · CLAIM one side,
unverified · REPORTED single source · TODAY scheduled). The scenes are flat
drawings made in code, not photos.

## Why this shape

The leaderboard's top entries all share one template — masthead with story
count, numbers strip, UTC timeline, 3 lead cards, ~10 small cards, map,
also-list, date-check footer, sources on every item — and they carry
23–42 stories where our earlier variants carried 5–7. Variant 8 adopts
that template wholesale: same structure, same density, same attribution
discipline. The lead is the human toll (Kyiv), not a market move.

## The program

`main.ts` (Node 22, standard library only) copies the bundled `entry.png` to
`/output/entry.png` and warns on stderr if the image would break the gate's
limits. It uses no network, so two runs write identical bytes. The picture
itself was painted once, in code (PIL, flat vector shapes + DejaVu fonts),
so every word on it is exact — nothing in the picture is generated at run
time.

Run it locally:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Sources

Each story was checked against the day's reporting or against the
consensus of the leaderboard's top entries (checked 5 December 2026, VN):
Kyiv toll and mourning (Reuters / Kyiv City); Papua toll (AP / Polri);
Hormuz claim and its unverified status (Reuters / IRGC); Kim's return
(KCNA / Reuters); RBI hike (RBI / Reuters); US payrolls (BLS); KOSPI and
Nasdaq (Korea Exchange / Reuters); Woolworths breach and court ruling
(ACCC / Guardian); Sydney heat (BoM / Reuters); Bolton sentencing (AP /
Reuters); Italy strike (US Embassy / Transport); Duterte testimony (AP /
Inquirer); González return (AP / Guardian); Epstein bill (CNN); Brent
(Macquarie). Briefs are sourced on the page, one outlet each.

## License

MIT — see `LICENSE`.
