// SPDX-License-Identifier: MIT
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const entry = `LOCK THE LOOK: any-tool formula
1 SHEET: Original Mika: round face, amber eyes, teal bob+white streak, freckles, mustard hoodie, navy shorts, red sneakers, 1:4 head:body, teal/mustard/navy. Front/3-4/profile+neutral/smile/shock on white; 3 hero refs.
2 SHOT: '[anchors verbatim]+[action]+[35mm push-in]+[soft key, warm rim]+[flat 2D cel, bold lines]'. Neg: extra fingers, warped face, outfit change, text, morphing. 5s, 24fps, 16:9.
3 LOCK: Seed fixed/scene (+1/shot); char-ref .85, style .5; LoRA if avail. (20 crops, 1500 steps). Wardrobe/props/bg fixed; last frame=next first; cut on action, match eyeline.
4 SOUND: Cloned voice (30s sample, +2st, rate .95). VO first, lip-sync to it; <=12 chars/s, .3s pauses. Dialogue -14LUFS, music -18, ambience -28, peak -1dBTP; SFX=action.
5 QC: Upscale 2x1080p, interp. 24fps, deflicker, inpaint hands/faces; H.264 CRF18, AAC320k, SRT.
FIX: drift>ref .95; swap>anchors first; lip lag>shift VO 2f; flicker>less motion; voice>reclone.`;

if (entry.trim().length === 0) throw new Error("entry is blank");
if (entry.length < 1 || entry.length > 1000)
  throw new Error(`entry length ${entry.length} outside 1-1000`);

const out = process.env.OUTPUT ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, entry, "utf8");
const back = readFileSync(out, "utf8");
if (back !== entry) throw new Error("read-back mismatch");
console.log(entry);
console.error(`chars=${entry.length} written=${out}`);
