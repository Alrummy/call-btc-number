const fs = require('node:fs');
const path = require('node:path');

const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
fs.mkdirSync(outDir, { recursive: true });
// The bullish punchline: thin weekend liquidity turns a seller flush into a Monday rally.
const entry = '$48,640 at 00:00 UTC on 8 December 2026: the $46k capitulation flush exhausts leveraged sellers, spot bids reclaim the $48k shelf, and thin weekend books let that bid walk price up 5% into Monday.\n';
fs.writeFileSync(
  path.join(outDir, 'entry.txt'),
  entry,
  'utf8'
);
