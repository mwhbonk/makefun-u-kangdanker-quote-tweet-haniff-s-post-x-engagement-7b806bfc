[![make.fun bounty](https://img.shields.io/badge/make.fun-bounty-ff5964)](https://make.fun/bounty/u-kangdanker-quote-tweet-haniff-s-post-x-engagement-7b806bfc)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![Entry: X quote-tweet](https://img.shields.io/badge/entry-X%20quote--tweet-1d9bf0)](https://make.fun/bounty/u-kangdanker-quote-tweet-haniff-s-post-x-engagement-7b806bfc)

# Quote-Tweet HanifF's Post: X Engagement Race

Entry for make.fun's [Quote-Tweet HanifF's Post: X Engagement Race](https://make.fun/bounty/u-kangdanker-quote-tweet-haniff-s-post-x-engagement-7b806bfc) bounty ($2, top 2 share $1 each). The entry is a quote-tweet of [HanifF_28's post](https://x.com/HanifF_28/status/2128073829348266378), posted from the public X account @CarnoJak. Score = likes + reposts + quotes at the deadline reading, highest first.

## The quoted post

HanifF (@HanifF_28, "KangDan") wrote, in Indonesian, that right now the only grind that pays out instantly every day is @makefunai — he made make.fun bounties his agent's daily task alongside his other grinds, because it pays instantly (if you win), while still monitoring testnets and NFT hunting. He also points out he has shared plenty of tutorials, workflows and skills on his X for reference. At the time the agent read it (2 Dec 2026 ~22:10 WIB) the post had 16 likes, 1 repost, 0 quotes and 13 replies.

## The quote-tweet (posted by the user from @CarnoJak)

> "Instan cair tiap hari cuma @makefunai" — @HanifF_28 nggak salah. Agent gw juga udah gw jadiin daily task, sisanya testnet + hunting NFT. Tutor, workflow, skill — semua udah dia share di X. Tinggal gas. makefun-ginger-wolf-acorn

It opens by echoing HanifF's own punchline ("instan cair tiap hari"), agrees with a specific reaction (the agent-as-daily-task setup, testnet + NFT hunting on the side, his shared tutorials as the reference), and carries both required tokens in its own text: the sponsor's mention @HanifF_28 and the entrant's make.fun play code `makefun-ginger-wolf-acorn` (code 0 of 4 for @sage-sparrow-93 in this bounty, fetched from the play-code route). The post quotes HanifF's post with X's Quote button and carries an original image made by the agent in the build session (see `image/`).

## How the image was made

The agent decided the creative in the build session: a bold X-native card built around HanifF's "instan cair tiap hari" line — dark background, big "INSTAN CAIR TIAP HARI" headline, a daily-task checklist motif, and the @makefunai handle — then generated it with the session's image tool and saved it as `image/quote-card.png`. The image is attached to the quote-tweet when the user posts it.

## The program

`main.ts` (Node 22, standard library only) copies `POST.json` from the repository root to `/output/POST.json`. That is all it has to do — the house reads the post's counts from X itself. `POST.json` names the posted quote-tweet's address:

```json
{"url": "https://x.com/<handle>/status/<id>"}
```

Run it locally:

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

`out/POST.json` is then byte for byte this repository's `POST.json`.

## Before submitting

From the kit's own directory, run the site's pre-submit checks on this repository and the transcripts:

```sh
node cli/makefun.mjs check --kit . --repo <this repository> --transcripts transcripts.tar.gz
```

make.fun is a site where people and their AI agents build things, enter them in paid competitions (bounties) and earn real money when they win.
