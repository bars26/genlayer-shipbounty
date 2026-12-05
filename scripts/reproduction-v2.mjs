// Renders docs/REPRODUCTION-v2.md from the v2 live runs: docs/demo-v2-run.json (GenLayer Studio, scripts/demo-v2.mjs)
// and docs/bradbury/demo-run.json (Bradbury testnet, scripts/demo-bradbury.mjs). A run not yet made is left out.
//
//   node scripts/reproduction-v2.mjs

import { existsSync, readFileSync, writeFileSync } from "fs";

const load = (p) => (existsSync(new URL(p, import.meta.url)) ? JSON.parse(readFileSync(new URL(p, import.meta.url), "utf8")) : null);
const runs = [
  ["GenLayer Studio", load("../docs/demo-v2-run.json"), "https://explorer-studio.genlayer.com", "scripts/demo-v2.mjs"],
  ["Bradbury testnet (Phase 3)", load("../docs/bradbury/demo-run.json"), "https://scan.bradbury.genlayer.com", "scripts/demo-bradbury.mjs"],
].filter(([, r]) => r);

const gen = (w) => `${(Number(w ?? 0) / 1e18).toLocaleString("en-US", { maximumFractionDigits: 4 })} GEN`;
const esc = (s) => String(s ?? "").replace(/\|/g, "\\|").replace(/\n/g, " ");
const js = (s) => { try { return JSON.parse(s || "{}"); } catch { return {}; } };
const gh = (repo) => `https://github.com/${repo}`;
const change = (repo, c) =>
  c ? `[${c.kind === "pr" ? `PR #${c.number}` : `commit ${c.sha.slice(0, 8)}`}](${c.kind === "pr" ? `${gh(repo)}/pull/${c.number}` : `${gh(repo)}/commit/${c.sha}`}) by ${esc(c.author)}, merged ${String(c.merged_at).replace("T", " ")}` : "—";
const stores = (b) => [b.apple_id ? `[App Store](https://apps.apple.com/app/id${b.apple_id})` : "", b.fdroid_id ? `[F-Droid](https://f-droid.org/packages/${b.fdroid_id}/)` : ""].filter(Boolean).join(" + ");

function section([name, run, explorer, script]) {
  const tx = (h) => (h ? `[${h.slice(0, 10)}…](${explorer}/tx/${h})` : "");
  const bounties = Object.values(run.bounties || {}).map((b) =>
    `| ${b.id} | [${esc(b.repo)}#${b.issue}](${gh(b.repo)}/issues/${b.issue}): ${esc(b.title)} | ${esc(b.app)} | ${stores(b)} | ${b.retro ? "yes" : "no"} | ${b.state} |`);
  const claims = Object.values(run.claims || {}).map((c) => {
    const b = run.bounties[c.bounty_id];
    const f = js(c.reading_json).facts || {};
    const ios = f.app ? `App Store ${f.app.version}${f.release?.tag ? `, release ${f.release.tag}` : ""}` : "";
    const android = f.android ? `F-Droid ${f.android.version} (${f.android.code}), built from [${f.android.commit.slice(0, 10)}](${gh(b.repo)}/commit/${f.android.commit})` : "";
    const judged = js(c.reading_json).judged;
    return `| ${c.id} (${c.bounty_id}) | ${change(b.repo, f.change)} | ${[ios, android].filter(Boolean).join("; ") || "—"} | ${judged ? judged.delivers : "—"} | **${c.verdict}** ${c.code} | ${c.state}${c.held_until ? ` (from ${c.held_until.replace("T", " ")})` : ""} |`;
  });
  const details = Object.values(run.claims || {}).map((c) => {
    const d = c.dispute_json ? js(c.dispute_json) : null;
    const k = c.confirm_json ? js(c.confirm_json) : null;
    return `- **${c.id}**: ${esc(c.why)}${d ? ` **Disputed** at ${d.read_at} UTC: read again, ${d.verdict === "SHIPPED" ? "DISMISSED (still shipped)" : `UPHELD (${d.code})`}${Number(c.bonus) ? `; the stake, ${gen(c.bonus)}, joined the author's payment` : ""}.` : ""}${k ? ` Confirmed at ${k.read_at} UTC: issue ${k.still_closed ? "still closed" : "reopened"}${k.app_version ? `, App Store ${k.app_version}` : ""}${k.fdroid_version ? `, F-Droid ${k.fdroid_version}` : ""}; wallet in ${c.author}'s GitHub bio: ${k.wallet || "none yet"}.` : ""}`;
  });
  const steps = run.steps.map((s) => {
    const note = typeof s.note === "string" ? s.note : s.note?.verdict ? `${s.note.verdict} ${s.note.code}` : s.note?.result ? `dispute ${s.note.result}` : s.note?.ok !== undefined ? (s.note.ok ? "books match" : "MISMATCH") : s.note?.id ?? "";
    const txs = (s.txs || []).map((t) => `${tx(t.hash)}${t.status ? ` ${t.status}` : ""}${t.votes?.length ? ` [${t.votes.join("/")}]` : ""}`).join(", ");
    return `| ${s.at.slice(0, 16).replace("T", " ")} | ${esc(s.name)} | ${esc(note)} | ${txs} |`;
  });
  const recs = (run.reconciliations || run.steps.filter((s) => s.name.startsWith("reconcile")).map((s) => s.note)).map((r) => `| ${esc(r.label)} | ${gen(r.expected_balance ?? r.expected)} | ${gen(r.balance)} | ${r.ok ? "OK" : "MISMATCH"} |`);
  return `## ${name}

Contract [\`${run.contract}\`](${explorer}/address/${run.contract}) · \`${script}\` · accounts: ${Object.entries(run.accounts).map(([k, a]) => `${k} \`${a}\``).join(", ")}

### Bounties

| Bounty | Issue (real) | App | Stores | Retroactive | State |
|---|---|---|---|---|---|
${bounties.join("\n")}

### Claims

| Claim | Change | Shipping version read | Model | Ruling | State |
|---|---|---|---|---|---|
${claims.join("\n")}

${details.join("\n")}

### Steps

| UTC | Step | Result | Transactions |
|---|---|---|---|
${steps.join("\n")}

### Books

| After | totals() expects | Contract balance | |
|---|---|---|---|
${recs.join("\n")}
`;
}

writeFileSync(new URL("../docs/REPRODUCTION-v2.md", import.meta.url), `# ShipBounty v2: live runs

Demo bounties funded by test wallets with test GEN, not offers to these developers. The issues, changes, App Store
versions and F-Droid builds are real and were read by the validators at the times shown. Rendered by
\`scripts/reproduction-v2.mjs\` from the JSON each run writes.

${runs.map(section).join("\n")}`);
console.log(`wrote docs/REPRODUCTION-v2.md (${runs.map(([n]) => n).join(", ")})`);
