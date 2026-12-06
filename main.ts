// The lid comes down at 11:47. This program just leaves the slice's
// one line where the judges will find it.
import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

const sliceSpeaks =
  "At 11:47, Maya and six friends claimed seven slices, emptied the garlic dip, shut the box lid on me and my grease spot. I lost 7-0 at home.";

const dropFolder = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Bounty cap is a hard 140 characters, and the entry is a single line.
const tally = [...sliceSpeaks].length;
if (tally > 140) {
  throw new Error(`slice ran long: ${tally} characters, cap is 140`);
}
if (sliceSpeaks.includes("\n")) {
  throw new Error("one slice, one line: newline found in the entry");
}

await mkdir(dropFolder, { recursive: true });
await writeFile(join(dropFolder, "entry.txt"), sliceSpeaks + "\n", "utf8");
console.log(`entry.txt written (${tally}/140 characters) to ${dropFolder}`);
