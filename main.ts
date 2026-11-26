// The Robot Pickup Line Championship — one pickup line, as
// delivered by a robot. make.fun entry for
// u-jolly-fox-32-the-robot-pickup-line-championship-3c177b1b.
// Writes the line, one line, to /output/entry.txt.
//
// The pickup line is funny because the robot's romance is a
// battery problem: it has been searching for a Wi-Fi signal for
// three hours and its battery is at 2%. The flirtation is also
// a cry for help, and the low battery is the deadline.

import * as fs from "node:fs";

const pickup =
  "Are you a Wi-Fi signal? Because I have been searching for you for three hours and my battery is at 2%. Charge me.";

const CEILING = 200;

function emit(text: string): void {
  if (text.length < 1 || text.length > CEILING) {
    throw new Error(`pickup line must be 1-${CEILING} characters; got ${text.length}`);
  }
  if (text.trim().length === 0 || text.includes("\n")) {
    throw new Error("pickup line must be a single non-blank line");
  }
  fs.mkdirSync("/output", { recursive: true });
  fs.writeFileSync("/output/entry.txt", text, "utf8");
}

emit(pickup);
console.log(`wrote /output/entry.txt (${pickup.length} characters)`);
console.log(pickup);
