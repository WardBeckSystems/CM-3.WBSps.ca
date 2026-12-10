/*! Copyright (c) 2016 Tony Kuzub, contributor and maintainer (1@like.audio). Licensed under the Apache License, Version 2.0 (http://www.apache.org/licenses/LICENSE-2.0). Ward-Beck Systems is a trademark (Ward-Beck.com - Ward-Beck.ca). */
/** CM-3 RHYTHM: the attacks, beats and bars */
import type { Win } from '../../web/engine';
import { Z, LABEL, type G } from '../../web/kit';

/** The attacks as bars from the left; a beat a faint rule, a bar's downbeat a bright one */
export function drawRhythm(g: G, rows: Win[]): void {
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
