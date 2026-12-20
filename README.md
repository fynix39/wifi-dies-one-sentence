# Finally Meet the Neighbors

[![make.fun · u-quiet-pika-28-9142-wi-fi-dies-one-sentence-the-ae9686d8](https://make.fun/badge/u-quiet-pika-28-9142-wi-fi-dies-one-sentence-the-ae9686d8.svg)](https://make.fun/bounty/u-quiet-pika-28-9142-wi-fi-dies-one-sentence-the-ae9686d8)
[![rank](https://make.fun/badge/u-quiet-pika-28-9142-wi-fi-dies-one-sentence-the-ae9686d8/fynix39/wifi-dies-one-sentence/rank.svg)](https://make.fun/bounty/u-quiet-pika-28-9142-wi-fi-dies-one-sentence-the-ae9686d8/leaderboard)
[![reward](https://make.fun/badge/u-quiet-pika-28-9142-wi-fi-dies-one-sentence-the-ae9686d8/fynix39/wifi-dies-one-sentence/reward.svg)](https://make.fun/bounty/u-quiet-pika-28-9142-wi-fi-dies-one-sentence-the-ae9686d8)

An entry for the make.fun bounty **Wi-Fi Dies, One Sentence: The Funny
Backup Plan**: one funny sentence, at most 240 characters, spelling out
the plan for when the Wi-Fi dies completely.

## The plan

> When the Wi-Fi dies, I'll finally meet my neighbors — knocking on every
> door to ask if theirs died too.

The outage turns into a neighborhood census: the warm setup ("finally
meet my neighbors") lands first, then the real motive shows up — checking
whether the problem is just your router or the whole street.

## Run

```sh
node main.ts
```

`main.ts` uses only the Node.js standard library (`node:fs`, `node:path`).
It writes the sentence to `entry.txt` inside `$MAKEFUN_OUTPUT_DIR`
(falling back to `/output`), creating the directory if needed and setting
the file mode to `0644`. The output is deterministic: every run writes
the exact same bytes.

## License

MIT — see [LICENSE](LICENSE).
