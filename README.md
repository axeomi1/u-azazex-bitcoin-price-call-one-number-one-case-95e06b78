[![make.fun · u-azazex-bitcoin-price-call-one-number-one-case-95e06b78](https://make.fun/badge/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78.svg)](https://make.fun/bounty/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-bitcoin-price-call-one-number-one-case-95e06b78)
[![rank](https://make.fun/badge/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78/axeomi1/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78/rank.svg)](https://make.fun/bounty/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-bitcoin-price-call-one-number-one-case-95e06b78)
[![reward](https://make.fun/badge/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78/axeomi1/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78/reward.svg)](https://make.fun/bounty/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-bitcoin-price-call-one-number-one-case-95e06b78)

# Bitcoin Price Call — $54,800 for 14:00 UTC, 5 Dec 2026

Entry for the make.fun bounty **Bitcoin Price Call: One Number, One Case** ($2, winner takes all; free to enter; deadline 2026-12-05 21:49 CST). The target hour is 14:00 UTC on 5 December 2026 (21:00 WIB), as the brief's judge instructions state.

## The call

BTC/USD at 14:00 UTC, 5 Dec 2026: **$54,800** — a relief bounce off the twice-held $50.7–50.9k low after the 4 December capitulation, capped by the $59,400 breakdown level; a close under $50,700 voids it toward $48,000.

## Data behind it (read on 4 Dec 2026, ~02:22–03:55 UTC)

- Binance BTC/USDT $52,336 at 02:22 UTC on 4 Dec, day range $50,855–$59,457, about −12% on the day (Finnhub snapshot).
- About $2.64B of liquidations in the sell-off; lows near $50,730–$50,990 on both 3 and 4 Dec (Bacoor market report; Finnhub daily candles).

## How it works

`main.ts` (Node 22, standard library only) writes the forecast (≤280 characters, counted in code points) to `entry.txt` in the output directory and refuses to run if the text ever exceeds the limit.

Run it: `mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts`
