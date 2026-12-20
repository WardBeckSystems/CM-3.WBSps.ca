/*! Copyright (c) 2016 Tony Kuzub, contributor and maintainer (i@like.audio). Licensed under the Apache License, Version 2.0 (http://www.apache.org/licenses/LICENSE-2.0). Ward-Beck Systems is a trademark (Ward-Beck.com - Ward-Beck.ca). */
/**
 * CM-3 RHYTHM: the history of the attacks, the beats and the bars.
 *
 * Why: one module, one repository (CM = Code Module, software only). Used by: Scanalyzers.WBSps.ca/web/index.ts (the rack), where this repository is mounted as `CM-3.WBSps.ca/`.
 */
import type { AnalysisWindow } from '../../web/engine';
import { zoom, LABEL, type Surface } from '../../web/kit';

/** Draws the attacks as bars from the left, each beat as a faint line, and each downbeat as a bright red line. Why: the history of CM-3. */
export function drawRhythm(surface: Surface, rows: AnalysisWindow[]): void {
  const { context, width, height } = surface;
  let bar = 0;
  rows.forEach((row, rowIndex) => {
    const top = rowIndex * zoom.row;
    if (top > height) return;
    if (row.beat) {
      context.fillStyle = row.beat === 2 ? surface.red : surface.dim;
      context.fillRect(0, top, width, row.beat === 2 ? 2 : 1);
      if (row.beat === 2 && ++bar) { context.fillStyle = surface.ink; context.font = LABEL; context.textAlign = 'right'; context.fillText('▸', width - 2, top + 9); }
    }
    if (row.onset > 0) { context.fillStyle = surface.mark; context.fillRect(0, top, Math.max(3, row.onset * width * 0.85), Math.max(4, zoom.row)); }
  });
}
