# Lock the Character, Lock the Look

[![make.fun](https://make.fun/badge/u-jackxyz72-lock-the-character-lock-the-look-5384e976.svg)](https://make.fun/bounty/u-jackxyz72-lock-the-character-lock-the-look-5384e976?utm_source=github&utm_medium=readme&utm_campaign=lock-the-character)
[![rank](https://make.fun/badge/u-jackxyz72-lock-the-character-lock-the-look-5384e976/1touhou/lock-the-character/rank.svg)](https://make.fun/bounty/u-jackxyz72-lock-the-character-lock-the-look-5384e976?utm_source=github&utm_medium=readme&utm_campaign=lock-the-character)
[![reward](https://make.fun/badge/u-jackxyz72-lock-the-character-lock-the-look-5384e976/1touhou/lock-the-character/reward.svg)](https://make.fun/bounty/u-jackxyz72-lock-the-character-lock-the-look-5384e976?utm_source=github&utm_medium=readme&utm_campaign=lock-the-character)

One reusable AI-video formula (975 characters) that keeps an original animated
character recognizable in every shot, with a steady cloned voice, clean sound
levels and a polished export:

> LOCK THE LOOK: any-tool formula
> 1 SHEET: Original Mika: round face, amber eyes, teal bob+white streak, freckles, mustard hoodie, navy shorts, red sneakers, 1:4 head:body, teal/mustard/navy. Front/3-4/profile+neutral/smile/shock on white; 3 hero refs.
> 2 SHOT: '[anchors verbatim]+[action]+[35mm push-in]+[soft key, warm rim]+[flat 2D cel, bold lines]'. Neg: extra fingers, warped face, outfit change, text, morphing. 5s, 24fps, 16:9.
> 3 LOCK: Seed fixed/scene (+1/shot); char-ref .85, style .5; LoRA if avail. (20 crops, 1500 steps). Wardrobe/props/bg fixed; last frame=next first; cut on action, match eyeline.
> 4 SOUND: Cloned voice (30s sample, +2st, rate .95). VO first, lip-sync to it; <=12 chars/s, .3s pauses. Dialogue -14LUFS, music -18, ambience -28, peak -1dBTP; SFX=action.
> 5 QC: Upscale 2x1080p, interp. 24fps, deflicker, inpaint hands/faces; H.264 CRF18, AAC320k, SRT.
> FIX: drift>ref .95; swap>anchors first; lip lag>shift VO 2f; flicker>less motion; voice>reclone.

## What it does

`main.ts` (Node standard library only) holds the formula, validates it in code
(non-blank, 1–1000 characters by JS `.length`), writes it to
`process.env.OUTPUT ?? "/output/entry.txt"` (creating the parent directory),
reads it back and byte-verifies it, then prints it.

## Run

```sh
OUTPUT=/tmp/lock-entry.txt node --experimental-strip-types main.ts
```

<sub>Built for the make.fun bounty above · ref=3bes5xfn</sub>
