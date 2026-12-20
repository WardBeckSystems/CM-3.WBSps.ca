/*! Copyright (c) 2016 Tony Kuzub, contributor and maintainer (i@like.audio). Licensed under the Apache License, Version 2.0 (http://www.apache.org/licenses/LICENSE-2.0). Ward-Beck Systems is a trademark (Ward-Beck.com - Ward-Beck.ca). */
/**
 * CM-3 RHYTHM: the history of the attacks, the beats and the bars.
 *
 * Why: one module, one repo (CM = Code Module, software only). Used by: Scanalyzers.WBSps.ca/web/index.ts (the rack), where this repo is mounted as `CM-3.WBSps.ca/`.
 */
import type { AnalysisWindow } from '../../web/engine';
import { Z, LABEL, type G } from '../../web/kit';

/** Draws the attacks as bars from the left, each beat as a faint line, and each downbeat as a bright red line. Why: the history of CM-3. */
export function drawRhythm(g: G, rows: AnalysisWindow[]): void {
  const { ctx, w, h } = g;
  let bar = 0;
  rows.forEach((r, k) => {
    const y = k * Z.row;
    if (y > h) return;
    if (r.beat) {
      ctx.fillStyle = r.beat === 2 ? g.red : g.dim;
      ctx.fillRect(0, y, w, r.beat === 2 ? 2 : 1);
      if (r.beat === 2 && ++bar) { ctx.fillStyle = g.ink; ctx.font = LABEL; ctx.textAlign = 'right'; ctx.fillText('▸', w - 2, y + 9); }
    }
    if (r.onset > 0) { ctx.fillStyle = g.mark; ctx.fillRect(0, y, Math.max(3, r.onset * w * 0.85), Math.max(4, Z.row)); }
  });
}
