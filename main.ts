// The World in One Day — 3 December 2026.
// The entry is the image in entry.png beside this file. This program only
// delivers it: it copies entry.png to /output/entry.png, the one file the
// gate and the judge read. Outside the grader's container, set
// MAKEFUN_OUTPUT_DIR to the folder that stands in for /output.

import { copyFileSync } from 'node:fs';
import { join } from 'node:path';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
copyFileSync(new URL('./entry.png', import.meta.url), join(outDir, 'entry.png'));
// The copy is byte for byte: the judge sees exactly the file in this repo.
