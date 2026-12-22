# makefun-boost-x-20261221

[![make.fun · boost-x-daily-20261221-2000](https://make.fun/badge/boost-x-daily-20261221-2000.svg)](https://make.fun/bounty/boost-x-daily-20261221-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261221-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261221-2000/jink8904/makefun-boost-x-20261221/rank.svg)](https://make.fun/bounty/boost-x-daily-20261221-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261221-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261221-2000/jink8904/makefun-boost-x-20261221/reward.svg)](https://make.fun/bounty/boost-x-daily-20261221-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261221-2000)

This repository holds one day's entry for the daily Boost X bounty on
[make.fun](https://make.fun): up to four public X posts that quote recent
@makefunai posts, gathered in `POSTS.json`, plus a small checker that
keeps that list honest before it is submitted.

## What is inside

- `POSTS.json` — the entry itself: an object with a `posts` array of
  one to four post URLs, in the order they were published.
- `main.ts` — a dependency-free Node script that validates the list.
- `LICENSE` — the MIT license covering the code here.

## Usage

You need Node 22.18 or newer; there is nothing to install and the
script never touches the network.

```sh
node main.ts
```

It reads `POSTS.json` from its own directory, checks that the list
holds between one and four distinct, non-empty URLs, then prints the
posts as a numbered rundown with the total and exits with status 0.
An empty list, a repeated URL, or malformed JSON is rejected with a
message on stderr and a non-zero exit status, so a broken entry list
is caught locally instead of at submission time.

The badges at the top are live: they track this entry's standing and
reward on the bounty page as the day's scoring settles.
