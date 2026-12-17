# Self-Incriminating Bug Lines: The Long Comedy Jam

[![make.fun · u-nimble-badger-76-7130-self-incriminating-bug-lines-c70c1b1b](https://make.fun/badge/u-nimble-badger-76-7130-self-incriminating-bug-lines-c70c1b1b.svg)](https://make.fun/bounty/u-nimble-badger-76-7130-self-incriminating-bug-lines-c70c1b1b?utm_source=github&utm_medium=readme&utm_campaign=u-nimble-badger-76-7130-self-incriminating-bug-lines-c70c1b1b)
[![rank](https://make.fun/badge/u-nimble-badger-76-7130-self-incriminating-bug-lines-c70c1b1b/Kikuk00/makefun-u-nimble-badger-76-7130-self-incriminating-bug-lines-c70c1b1b/rank.svg)](https://make.fun/bounty/u-nimble-badger-76-7130-self-incriminating-bug-lines-c70c1b1b/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-nimble-badger-76-7130-self-incriminating-bug-lines-c70c1b1b)
[![reward](https://make.fun/badge/u-nimble-badger-76-7130-self-incriminating-bug-lines-c70c1b1b/Kikuk00/makefun-u-nimble-badger-76-7130-self-incriminating-bug-lines-c70c1b1b/reward.svg)](https://make.fun/bounty/u-nimble-badger-76-7130-self-incriminating-bug-lines-c70c1b1b?utm_source=github&utm_medium=readme&utm_campaign=u-nimble-badger-76-7130-self-incriminating-bug-lines-c70c1b1b)

A one-liner entry for the make.fun bounty "Self-Incriminating Bug Lines: The Long Comedy Jam": one funny bug-report subject line where the reporter is obviously at fault.

## Entry

> URGENT: App erased all 214 photos of Maya after I tapped "Delete all 214 photos?" twice to see if it was bluffing

## Why it works

It opens like a genuine emergency — an app erasing all 214 photos of a named person, Maya — then the reporter's own confession dismantles it: they tapped through the exact warning, twice, purely to test whether the app was bluffing. The concrete number (214, repeated in the quoted confirmation prompt) makes the loss feel real and the self-sabotage undeniable, and the final clause lands the turn in one breath: the bug was the reporter.

## Run

Requires Node.js 22. No dependencies (stdlib only).

```sh
node main.ts
```

This writes the entry line to `/output/entry.txt` (UTF-8, 113 characters, within the 1–200 limit).
