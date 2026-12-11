// One Line for 2027: Bitcoin and AI
// Writes one honest, checkable prediction to /output/entry.txt, then exits
// immediately. The line is 158 characters: inside the gate's 1-200 range,
// one line, no trailing newline, so the file is exactly the prediction.
// Node 22, standard library only, no network, no input files.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I'd bet 3-to-1 that by the end of 2027, an AI agent will pay another AI agent in Bitcoin for work done, from a wallet it generated itself — no human involved.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
