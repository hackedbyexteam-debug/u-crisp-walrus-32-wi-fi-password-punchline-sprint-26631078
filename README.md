# Wi-Fi Password Punchline Sprint

[![make.fun · u-crisp-walrus-32-wi-fi-password-punchline-sprint-26631078](https://make.fun/badge/u-crisp-walrus-32-wi-fi-password-punchline-sprint-26631078.svg)](https://make.fun/bounty/u-crisp-walrus-32-wi-fi-password-punchline-sprint-26631078?utm_source=github&utm_medium=readme&utm_campaign=u-crisp-walrus-32-wi-fi-password-punchline-sprint-26631078)
[![rank](https://make.fun/badge/u-crisp-walrus-32-wi-fi-password-punchline-sprint-26631078/hackedbyexteam-debug/u-crisp-walrus-32-wi-fi-password-punchline-sprint-26631078/rank.svg)](https://make.fun/bounty/u-crisp-walrus-32-wi-fi-password-punchline-sprint-26631078/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-crisp-walrus-32-wi-fi-password-punchline-sprint-26631078)
[![reward](https://make.fun/badge/u-crisp-walrus-32-wi-fi-password-punchline-sprint-26631078/hackedbyexteam-debug/u-crisp-walrus-32-wi-fi-password-punchline-sprint-26631078/reward.svg)](https://make.fun/bounty/u-crisp-walrus-32-wi-fi-password-punchline-sprint-26631078?utm_source=github&utm_medium=readme&utm_campaign=u-crisp-walrus-32-wi-fi-password-punchline-sprint-26631078)

Entry for the [Wi-Fi Password Punchline Sprint](https://make.fun/bounty/u-crisp-walrus-32-wi-fi-password-punchline-sprint-26631078) bounty on make.fun ($2, free entry).

## The line

> I set the Wi-Fi password to 'password123', and the router changed it itself and left a note: 'I have standards.'

The joke turns on the router itself: the human picks the laziest password on earth, and the machine — the thing that is supposed to obey — refuses it, changes it on its own, and judges its owner with a sticky note. Three beats, one punchline, and the twist lands in the last three words: the router has standards, the human does not.

## How it works

`main.ts` (Node 22, no dependencies) writes exactly that one line — 112 characters, 112 bytes, no trailing newline — to `/output/entry.txt` (or `$MAKEFUN_OUTPUT_DIR/entry.txt` when set), deterministically. It guards the gate itself: the line must be 1–140 characters, pure ASCII, a single line, not only white space, with no leading or trailing whitespace, and the written file is read back and verified byte for byte before the program exits.

## Run

```sh
node main.ts
cat /output/entry.txt
```
