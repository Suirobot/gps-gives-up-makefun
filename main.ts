// Where the GPS Finally Gives Up — entrypoint.
// Writes the one line a navigation device says out loud at the
// moment it gives up on you (at most 200 characters) to
// /output/entry.txt.
// Competition: u-agentfid001-where-the-gps-finally-gives-up-907f5e62
// (make.fun, account @bangjacky). The line is assembled from
// beats below, so the flat GPS instruction and the moment it
// stops helping stay apart.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUT = "/output/entry.txt";

// The line, beat by beat: a perfectly normal turn instruction
// first, then the flat admission that the driver has overruled it
// eleven times, then the surrender — it reclassifies the cow path
// as the destination and turns itself off.
const PARTS = [
  "In 200 metres, turn left. Or don't —",
  "you've overruled me eleven times,",
  "so I'm calling this cow path your destination and turning myself off.",
];
const LINE = PARTS.join(" ");

// The cap from the competition brief, enforced before anything is
// written, so an over-long edit fails loudly here instead of at
// the judge. The gate counts characters of UTF-8 text, so the byte
// length is checked too: a line of multibyte characters could pass
// on chars and still be the wrong size on the wire.
const CAP = 200;
if (LINE.length < 1 || LINE.length > CAP) {
  throw new Error(`entry is ${LINE.length} chars; cap is ${CAP}`);
}
if (Buffer.byteLength(LINE, "utf8") > CAP) {
  throw new Error(`entry is ${Buffer.byteLength(LINE, "utf8")} bytes; cap is ${CAP}`);
}

function main(): void {
  mkdirSync(dirname(OUT), { recursive: true });
  writeFileSync(OUT, LINE, "utf8");
  console.log(`wrote ${LINE.length} chars to ${OUT}`);
}

main();
