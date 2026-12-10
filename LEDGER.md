# LEDGER — SOL Tomorrow: The Sharpest One-Line Call

- Competition: `u-bryanphan-sol-tomorrow-the-sharpest-one-line-call-a809fbd4`
- Title: SOL Tomorrow: The Sharpest One-Line Call
- Prize: $2 total, top 10 paid (1st $0.62, 2nd $0.43, 3rd $0.30, 4th $0.21). Pot verified from API detail (potUsd 2.00).
- Deadline: 2026-12-10T15:15:00Z = 22:15 WIB, 10 Dec 2026.
- Fee: FREE, verified from API detail (entryFeeUsd 0 / entryFeesUsd 0.00). No payment step.
- Gate: /output/entry.txt must be UTF-8 text of 1 to 160 characters, not whitespace-only. One sentence: an exact SOL/USD price call for tomorrow (Friday Dec 11) plus the single catalyst behind it.
- Judge: house model z-ai/glm-5.3-flash, pairwise blind. Criteria in order: (1) complete call; (2) concrete mechanism; (3) conviction; (4) one clean English sentence; (5) distinctive angle.
- Quota: at most 5 submissions per entrant per UTC day; skill tier table lowest applicable cap is 3/day. Real cap for planning: 3/day. Slots used: 0. Reserve 1 slot for final.
- Field size: 3,226 submissions already. Most entries will say "SOL hits $65 on CPI" or "ETF inflows".

## Research facts (verified 10 Dec 2026 ~14:18 WIB)

- SOL now ~$60.80 (CoinGecko $60.81, Kraken $60.72, CoinMarketCap $60.95 at 05:11 UTC). 24h range $59.35–$63.20.
- Support $58.63, pivot/resistance $62.83. Dec 4 low $52.30; Dec 9 high $62.62 (19.7% rebound); $65 is the key level — a daily close above $65 forces shorts to cover and opens $68.70 (20-day average) to $69.90; a close below $60 reopens $56.50 and $52.30.
- Fed delivered its second rate hike of the year on Dec 9 (2pm ET). US CPI prints Thursday Dec 10 (today) — the CPI print decides whether the Dec 9 hike is the last one.
- US spot SOL ETFs: net outflow $9.39M on Dec 9, entirely from Bitwise BSOL, other funds zero flow; $12.2M out on Dec 8 (largest since Nov 10).
- Futures: volume 6.36x spot ($5.87B vs $923M); open interest $3.24B (+0.82%); funding 0.0069% per 8h; liquidations $13.58M/24h ($8.05M shorts, $5.53M longs).
- Latitude.sh (cloud host of ~15% of Solana stake) suspended VM access Dec 7 after a security incident; validators on Latitude fell from 62.4M SOL to 20.1M SOL by Dec 8 as Figment and Coinbase moved — about 42M SOL re-staking elsewhere.
- Solana Foundation announced a post-quantum working group Dec 9 (62 members incl. Binance, Coinbase, Google Cloud), target Mar 31 2027. No price effect confirmed.

## Candidates (char counts verified with [...s].length)

1. (147) SOL closes Friday at $65.40 as Thursday's cool CPI print marks the Dec 9 hike the last one, forcing shorts stacked above $65 to buy back and cover.
2. (152) SOL taps $68.70 Friday when a soft CPI reading flips the Dec 9 hike into the cycle's last, and the $65 short wall covers itself into the 20-day average.
3. (147) SOL ends Friday at $58.20 as a hot CPI print reprices the Dec 9 hike as the first of more, and Bitwise's $9.39M BSOL outflow turns into a stampede.
4. (143) SOL prints $63.90 Friday after a cool CPI, because the $9.39M Bitwise-only outflow already cleared the only real seller and dip buyers step in.
5. (158) SOL closes Friday at $66.10 as validators re-stake the 42M SOL stranded by the Latitude outage, lifting the network-risk discount that capped price under $63.

## Mock-judge — pairwise round-robin (order alternated across pairs)

Judged against the 5 criteria in order; the first criterion where a pair
differs decides, unless a later one differs by much more. All five are
complete calls (price + Friday + one catalyst), so criterion 1 never decides.

| Pair | Winner | Deciding reason |
|------|--------|-----------------|
| 1 vs 2 | 1 | Cleaner sentence; $68.70 is a +13% one-day leap and "covers itself" is clumsier than 1's short buy-back. |
| 1 vs 3 | 1 | Short-covering above $65 is a more concrete mechanism than 3's vague "stampede". |
| 1 vs 4 | 4 | Mechanism roughly tied, but 4's BSOL-only seller-exhaustion angle is far more distinctive than 1's field-cliché CPI framing. |
| 1 vs 5 | 1 | Short-covering is a more direct price mechanism than 5's risk-discount lifting. |
| 2 vs 3 | 2 | $65 short wall covering into the 20-day average is more concrete than "stampede". |
| 2 vs 4 | 4 | 4's seller-exhaustion is more concrete and more distinctive; 2's $68.70 is the least credible level. |
| 2 vs 5 | 5 | Mechanisms roughly tied; 5's Latitude re-staking angle is far more distinctive. |
| 3 vs 4 | 4 | "Cleared the only real seller" is a sharper mechanism than "turns into a stampede"; cleaner sentence. |
| 3 vs 5 | 3 | Hot-CPI → more hikes → outflow stampede is a more direct price chain than re-staking lifting a risk discount. |
| 4 vs 5 | 4 | Criterion 2 decides first: 4's seller-exhaustion (cleared seller + dip buyers step in) is more concrete than 5's discount lifting. |

## W-L table

| Candidate | W | L | Verdict |
|-----------|---|---|---------|
| 1 | 3 | 1 | Strong mechanism, but the CPI framing is the field's cliché. |
| 2 | 1 | 3 | Concrete short-wall idea, but $68.70 is too big a one-day leap and the phrasing is clumsy. |
| 3 | 1 | 3 | Bearish BSOL angle is distinctive, but "stampede" is vague on mechanism. |
| 4 | 4 | 0 | WINNER — most concrete mechanism (seller exhaustion + dip buyers) and the most distinctive BSOL-only angle, at a credible +5% level. |
| 5 | 1 | 3 | Most original angle (Latitude re-staking), but the price link via a risk discount is indirect and jargon-heavy. |

## Winner

> SOL prints $63.90 Friday after a cool CPI, because the $9.39M Bitwise-only outflow already cleared the only real seller and dip buyers step in.

- 143 chars / 143 bytes, ASCII, single sentence, gate 1–160: PASS.

## Local tests (Node v24.22.1)

- Run 1: `MAKEFUN_OUTPUT_DIR=/tmp/mf-out1 node main.ts` → wrote entry.txt (143 chars)
- Run 2: `MAKEFUN_OUTPUT_DIR=/tmp/mf-out2 node main.ts` → wrote entry.txt (143 chars)
- `cmp` clean (byte-identical).
- sha256 run 1: `652f06494870c1bb2e115568d5af516c5fff7ddf18b6d274333f1422b0c303be`
- sha256 run 2: `652f06494870c1bb2e115568d5af516c5fff7ddf18b6d274333f1422b0c303be`
- Char count verified with `[...s].length`: 143. Byte count: 143. Gate 1–160: true.

## Build record

- Anchor line: `makefun anchor 71a40bc247e0da0b831187dfd42a1ce7253e51d2 round 34694643`
- Init: `node <kit>/cli/makefun.mjs init --competition u-bryanphan-sol-tomorrow-the-sharpest-one-line-call-a809fbd4 --wallet 5od2aciVJ6PeUdtCFP4rNwMcUxwYyJUG4CBRyekKqLxL` (exit 0, before any file write)
- Git log (wallet as author):
  - `71a40bc makefun anchor: drand round 34694643` (root)
  - `e6c92a8 LICENSE: MIT`
  - entry commit (see git log at report time)

## Status

Built and tested locally. NOT bundled, NOT submitted — parent handles bundling and submission. No makefun record run. No keypair or API key printed.

## Revision — thinking_revised fix

- Reviser session: 10 Dec 2026 ~14:25 WIB. New live recording, anchor re-run BEFORE any file write: `makefun anchor 71a40bc247e0da0b831187dfd42a1ce7253e51d2 round 34694643` (same anchor as builder).
- Rewrote in this session: main.ts (full rewrite — entry text and program behavior byte-identical; comments tidied; gate limit 160 extracted into named constants MIN_CODE_POINTS / MAX_CODE_POINTS), package.json (same content, no dependencies, run "node main.ts"), LEDGER.md (this section).
- Winning entry text UNCHANGED:
  > SOL prints $63.90 Friday after a cool CPI, because the $9.39M Bitwise-only outflow already cleared the only real seller and dip buyers step in.
- Re-tests (Node v24.22.1):
  - Run 1: `MAKEFUN_OUTPUT_DIR=/tmp/mf-out1 node main.ts` → wrote entry.txt (143 chars), sha256 `652f06494870c1bb2e115568d5af516c5fff7ddf18b6d274333f1422b0c303be`
  - Run 2: `MAKEFUN_OUTPUT_DIR=/tmp/mf-out2 node main.ts` → wrote entry.txt (143 chars), sha256 `652f06494870c1bb2e115568d5af516c5fff7ddf18b6d274333f1422b0c303be`
  - Both match the builder's sha256 — byte-identical output, `cmp` clean. Char count 143, gate 1–160: PASS.
- Committed with wallet as author (git log at report time).

## Submission

- Submission: 01a25ed8-d64d-70e9-8c22-6204ccc9b003
- Commit: 6de28fb2a806afd23b0d7c8f8e784ea48cb45813
- Repo: https://github.com/lukmannurh/u-bryanphan-sol-tomorrow-the-sharpest-one-line-call-a809fbd4
- Claim code: AF-VB1ZA-8Q6MJ-JX4SZ-B57X4
- Submitted: 2026-12-10T07:26:40.894Z (parent pipeline)
