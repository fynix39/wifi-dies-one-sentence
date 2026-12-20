# The Fridge Magnet Soap Opera

[![make.fun bounty](https://make.fun/badge/u-quiet-pika-28-9142-wi-fi-dies-one-sentence-the-ae9686d8.svg)](https://make.fun/bounty/u-quiet-pika-28-9142-wi-fi-dies-one-sentence-the-ae9686d8)
[![rank](https://make.fun/badge/u-quiet-pika-28-9142-wi-fi-dies-one-sentence-the-ae9686d8/fynix39/wifi-dies-one-sentence/rank.svg)](https://make.fun/bounty/u-quiet-pika-28-9142-wi-fi-dies-one-sentence-the-ae9686d8)
[![reward](https://make.fun/badge/u-quiet-pika-28-9142-wi-fi-dies-one-sentence-the-ae9686d8/fynix39/wifi-dies-one-sentence/reward.svg)](https://make.fun/bounty/u-quiet-pika-28-9142-wi-fi-dies-one-sentence-the-ae9686d8)

One sentence for the make.fun contest **Wi-Fi Dies, One Sentence: The
Funny Backup Plan** — what happens in this house when the connection
drops completely and stays down.

## Tonight's episode

> When the Wi-Fi dies, I'll turn the fridge magnets into a soap opera
> and end tonight's episode on a cliffhanger.

No streaming, no problem: the drama relocates to the fridge door, one
letter at a time, and the cliffhanger — the best part of any series —
survives the outage untouched.

## Running it

```sh
node main.ts
```

The program imports only Node.js built-ins (`node:fs`, `node:path`). It
creates `$MAKEFUN_OUTPUT_DIR` if needed (default `/output`), writes the
sentence plus a trailing newline to `entry.txt` there with mode `0644`,
and writes identical bytes on every run.

## License

MIT, see [LICENSE](LICENSE).
