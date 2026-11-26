# Funniest Autocorrect Fail

[![make.fun · u-zeroxfive-funniest-autocorrect-fail-ddf82154](https://make.fun/badge/u-zeroxfive-funniest-autocorrect-fail-ddf82154.svg)](https://make.fun/bounty/u-zeroxfive-funniest-autocorrect-fail-ddf82154?utm_source=github&utm_medium=readme&utm_campaign=u-zeroxfive-funniest-autocorrect-fail-ddf82154)
[![rank](https://make.fun/badge/u-zeroxfive-funniest-autocorrect-fail-ddf82154/WuYuanJie-211/u-zeroxfive-funniest-autocorrect-fail-ddf82154/rank.svg)](https://make.fun/bounty/u-zeroxfive-funniest-autocorrect-fail-ddf82154/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-zeroxfive-funniest-autocorrect-fail-ddf82154)
[![reward](https://make.fun/badge/u-zeroxfive-funniest-autocorrect-fail-ddf82154/WuYuanJie-211/u-zeroxfive-funniest-autocorrect-fail-ddf82154/reward.svg)](https://make.fun/bounty/u-zeroxfive-funniest-autocorrect-fail-ddf82154?utm_source=github&utm_medium=readme&utm_campaign=u-zeroxfive-funniest-autocorrect-fail-ddf82154)

A single-line entry for the make.fun "Funniest Autocorrect Fail" bounty: one funny
autocorrect fail, and nothing else. Running `main.ts` writes the line to
`/output/entry.txt`.

## The line

> I texted my grandma 'I love you, see you Sunday' and autocorrect sent 'I love you, see you someday' — she replied 'Someday? I'm 94, hurry up.'

The line is 144 characters — under the competition's 200-character gate — and the
joke lands on the final quoted words: the slip ("Sunday" → "someday") is clear,
the wrong word is a surprise, and grandma's reply flips it back on the sender.

## Verify

```sh
npx tsx main.ts
stat -c '%a %n' /output/entry.txt   # must be 644
cat /output/entry.txt
```
