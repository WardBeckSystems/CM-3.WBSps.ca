# CM-3.WBSps.ca

**CM-3 RHYTHM**, a Code Module (software only) of the Ward-Beck XTM's SCANALYZERS bucket, 2 units wide: the tempo; four lamps for the beat in the bar: the attacks, a rule on every beat, red on each downbeat.

It listens to what the XTM meters: the sound card, a browser tab or a flow from the Ward-Beck Audio Tap. It changes no sound.
It works only while it is on the screen.

To reuse it: the drawing is a plain function over a list of analysed windows. The analysis (`ScanEngine`) is in
[Scanalyzers.WBSps.ca](https://github.com/WardBeckSystems/Scanalyzers.WBSps.ca) (`web/engine.ts`), so take that repo with its modules.

## Controls

| Control | What it does |
|---|---|
| Screen | the tempo in BPM; `---` until it finds one |
| Lamps 1 … 4 | the beat in the bar |
| The history | the newest at the top, 0.1 s a step, 5 minutes at most. Wheel, or one finger: back in time. Ctrl+wheel, or two fingers: zoom. Double click: back to now |

## Files

| File | Job |
|---|---|
| `module.json` | the card of the module: its board, its steps and its README come from it |
| `docs/example.ts` | the analysis and the drawing, without the bucket |
| `web/CM-3.ts` | the module's face and its drawing, mounted in [Scanalyzers.WBSps.ca](https://github.com/WardBeckSystems/Scanalyzers.WBSps.ca) as `CM-3.WBSps.ca/`; it draws from that bucket's shared engine (`Scanalyzers.WBSps.ca/web/`), which the bucket's view runs once for all its modules |

See [TEST.md](TEST.md) for the test.

## Licence

Copyright (c) 2016 Tony Kuzub, contributor and maintainer (i@like.audio). Licensed under the Apache License, Version 2.0 (http://www.apache.org/licenses/LICENSE-2.0). Ward-Beck Systems is a trademark (Ward-Beck.com - Ward-Beck.ca).
