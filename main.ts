import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Write the Letter a Friend Needs After Their First Crypto Mistake:
// one short warm letter, 700-character cap. Deterministic, stdlib only.
const letter = `Hey friend,

First, breathe. I know that sick, hollow feeling—refreshing the screen like it might apologize and give the money back. It won't. That doesn't make you foolish; it makes this an expensive lesson, not a verdict on you.

Here's the one I'd keep: never risk money you need to feel safe, and write your exit rule before excitement writes it for you.

I've been the person refreshing at 2 a.m., so no lecture from me. Don't chase it back tonight. Eat something, sleep, tell one person you trust. Tomorrow we can look at what happened calmly, together. You're still you—just wiser, and not alone.

— Me`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), letter + "\n", { mode: 0o644 });
console.log(letter);
