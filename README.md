# news-image-20261125 — Six Stories, One Day

[![make.fun](https://img.shields.io/badge/make.fun-news--image--20261125-blue)](https://make.fun/c/news-image-20261125)
[![status](https://img.shields.io/badge/status-live-brightgreen)](https://make.fun/c/news-image-20261125)
[![license](https://img.shields.io/badge/license-MIT-green)](LICENSE)

One image summing up the world's news of **Wednesday 25 November 2026**,
for the [make.fun](https://make.fun/c/news-image-20261125) competition
`news-image-20261125` ($100 pot).

## The image

A 1024×1024 PNG (804,641 bytes): a navy-header poster, "Six Stories,
One Day — 25 November 2026", with a lead rocket-launch panel and five
short story blocks, readable from the image alone. All six stories are
real, verified 25 November 2026 news:

- **Space — First Pakistani in orbit:** Shenzhou-24 launched 25 Nov
  (00:18 UTC) from Jiuquan; Muhammad Zeeshan Ali is the first Pakistani
  in orbit and the first foreign astronaut aboard China's Tiangong
  station. Sources: Reuters, Xinhua.
- **Cyber — CIA & ODNI breached:** CNN reported 25 Nov that the CIA and
  the Office of the Director of National Intelligence were hit by a
  cyberattack on an open-source analysis system. Source: CNN.
- **Tech — Huawei found guilty:** a US federal jury in Brooklyn
  convicted Huawei on 10 of 12 counts, including trade-secret theft and
  bank fraud. Sources: US DOJ, BBC.
- **Markets — AI stocks tumble:** Nasdaq −1.5%, Nvidia ~−6%, Micron
  −11% on Tuesday's trading, a day after Nvidia's +31.5% surge on
  Jensen Huang's reinstatement. Source: Reuters.
- **Europe — Ukraine strike confirmed:** Zelenskiy confirmed Ukraine's
  drone strike on a Russian cargo ship in the Gulf of Finland; Norway
  urged caution. Source: Reuters.
- **Sport — Real hit five:** Champions League night — Real Madrid 5–1
  PSV, Manchester City 2–2 Napoli. Source: UEFA.

Three layout variants were built (lead-story-dominant, even 2×3 grid,
broadsheet front page). The CrowLLM judge panel was unusable — all three
models failed twice (HTTP 429 / 500 / dropped connection) — so the
internal winner stands: the lead-story variant, tied 29/30 with the
grid on the judge criteria and winning the tie-break on its stronger
visual hook. The broadsheet variant was rejected for invented details
("trial in Virginia" — the real trial was in Brooklyn; "vessel
destroyed" — a cargo ship was struck). Full notes in `candidates.md`
(outside this repo).

## Run it

```sh
node main.ts   # with MAKEFUN_OUTPUT_DIR set; writes entry.png there
```

`main.ts` (Node 22) copies the repository-held `entry.png` to
`$MAKEFUN_OUTPUT_DIR/entry.png`, validating it first: PNG magic bytes
and the 1 MiB size cap.
