/**
 * Writes snapshots/latest.json and latest.md, then lists what changed since the
 * previous run. Run quarterly with `npm run snapshot:answers`. See README.md.
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { buildSnapshot, changedIds, renderChecklist } from "./snapshot";

const folder = join(__dirname, "snapshots");
const file = join(folder, "latest.json");
const snapshot = buildSnapshot();
const changed = existsSync(file) ? changedIds(JSON.parse(readFileSync(file, "utf8")), snapshot) : null;

mkdirSync(folder, { recursive: true });
writeFileSync(file, JSON.stringify(snapshot, null, 2) + "\n");
writeFileSync(join(folder, "latest.md"), renderChecklist(snapshot));

console.log(`${snapshot.guides.length} guides, ${snapshot.pipeline.length} pipeline entries, ${snapshot.trials.length} trials.`);
if (changed) console.log(changed.length ? "Changed since the last snapshot:\n" + changed.map(id => "- " + id).join("\n") : "No changes since the last snapshot.");
