// One-line late excuse, built as setup + payoff. 160 characters max.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const setup = "Sorry I'm late — my neighbour's parrot learned my doorbell, rang it for twenty minutes,";
const payoff = " and I kept opening the door to nobody while it watched from the fence.";

const joke = [setup, payoff].join("");
const cap = 160;
if (joke.length > cap) throw new Error(`${joke.length} chars exceeds cap of ${cap}`);
if (joke.trim().length === 0 || joke.includes("\n")) {
  throw new Error("joke must be a non-empty single line");
}

const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(out, { recursive: true });
writeFileSync(join(out, "entry.txt"), joke, "utf8");
