// u-azazex-bitcoin-price-call — one number, one case, at most 280 characters.
//
// The forecast below calls BTC/USD for 14:00 UTC on 5 December 2026
// (21:00 WIB, the hour the brief names). It was written on 4 December 2026
// from the spot tape of that morning: Binance BTC/USDT printed $52,336 at
// 02:22 UTC on 4 Dec (Finnhub snapshot), down about 12% on the day, with a
// $50,855–$59,457 range, roughly $2.6B of liquidations in the sell-off
// (Bacoor market report, 4 Dec), and the $50.7–50.9k low zone tested on
// both 3 and 4 Dec without a close below it.
//
// This program writes the forecast to entry.txt, counts it the way the
// gate does, and fails loudly rather than ship an over-long text.
// Local test:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

export const FORECAST =
  'BTC/USD at 14:00 UTC, 5 Dec 2026: $54,800. The 4 Dec flush to $50,855 flushed $2.6B of liquidations and that low held twice, so leverage is reset and a relief bounce leads into Friday; $59,400, the breakdown level, caps it. A close under $50,700 voids this and opens $48,000.';

const LIMIT = 280;
const chars = [...FORECAST].length;
if (chars === 0 || FORECAST.trim() === '') throw new Error('forecast is empty');
if (chars > LIMIT) throw new Error(`forecast is ${chars} characters, over the ${LIMIT} limit`);
if (!FORECAST.includes('54,800')) throw new Error('forecast lost its price');
if (!FORECAST.includes('14:00 UTC, 5 Dec 2026')) throw new Error('forecast lost its target hour');
if (!FORECAST.includes('$')) throw new Error('forecast must name the price in dollars');

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), FORECAST, 'utf8');
console.error(`main.ts: wrote entry.txt (${chars}/${LIMIT} characters)`);
