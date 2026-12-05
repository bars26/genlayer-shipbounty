// ShipBounty v2 live run on GenLayer Studio: Android bounties checked against F-Droid, and a bounty that names both
// stores. Real open-source apps (Immich, Organic Maps): GitHub issues, the changes that closed them, the App Store and
// the commits F-Droid builds its APKs from. Resumable: finished steps are kept in docs/demo-v2-run.json and skipped.
//
//   node scripts/demo-v2.mjs <contract-address>            (keys: ~/.config/genlayer-demos/shipbounty-v2-keys.json)
//
// The bounties are DEMO bounties funded by test wallets with Studio test GEN, not offers to these developers.

import { existsSync, mkdirSync, readFileSync, writeFileSync } from "fs";
import { homedir } from "os";
import { createAccount, generatePrivateKey } from "genlayer-js";
import { GEN, client, field, fund, log, read, reconcile, reconciliations, setContract, sleep, write } from "./studio.mjs";

const [CONTRACT] = process.argv.slice(2);
if (!/^0x[0-9a-fA-F]{40}$/.test(CONTRACT || "")) throw new Error("usage: node scripts/demo-v2.mjs <contract-address>");
setContract(CONTRACT);

const DIR = `${homedir()}/.config/genlayer-demos`;
const KEYS = `${DIR}/shipbounty-v2-keys.json`;
mkdirSync(DIR, { recursive: true, mode: 0o700 });
const keys = existsSync(KEYS) ? JSON.parse(readFileSync(KEYS, "utf8"))
  : { funder: generatePrivateKey(), backer: generatePrivateKey(), scout: generatePrivateKey(), reviewer: generatePrivateKey() };
writeFileSync(KEYS, JSON.stringify(keys), { mode: 0o600 });
const acct = Object.fromEntries(Object.entries(keys).map(([k, v]) => [k, createAccount(v)]));
const C = Object.fromEntries(Object.entries(acct).map(([k, a]) => [k, client(a)]));

const OUT = new URL("../docs/demo-v2-run.json", import.meta.url);
const run = existsSync(OUT) ? JSON.parse(readFileSync(OUT, "utf8"))
  : { network: "studio", contract: CONTRACT, accounts: Object.fromEntries(Object.entries(acct).map(([k, a]) => [k, a.address])), steps: [] };
if (run.contract !== CONTRACT) throw new Error(`docs/demo-v2-run.json is for ${run.contract}`);
const plain = (m) => JSON.parse(JSON.stringify(m instanceof Map ? Object.fromEntries(m) : m,
  (k, v) => (typeof v === "bigint" ? v.toString() : v instanceof Map ? Object.fromEntries(v) : v)));
const save = () => writeFileSync(OUT, JSON.stringify(run, null, 2));

async function step(name, fn) {
  const done = run.steps.find((s) => s.name === name);
  if (done) {
    console.log(`skip ${name}`);
    return done.note;
  }
  console.log(`\n== ${name}`);
  const before = log.length;
  const note = await fn();
  run.steps.push({ name, at: new Date().toISOString(), note: note ?? null, txs: log.slice(before) });
  save();
  if (note) console.log("  ->", typeof note === "string" ? note : JSON.stringify(note).slice(0, 400));
  return note;
}

// GitHub's keyless API allows 60 requests an hour per address, and Studio's validators share one address: a reading
// GitHub refuses changes nothing and is sent again later. Readings are spaced out.
const patiently = async (fn) => {
  for (let attempt = 1; ; attempt++) {
    try {
      const out = await fn();
      await sleep(60_000);
      return out;
    } catch (err) {
      const msg = String(err?.message);
      // Only an unreadable source is worth waiting for; any other refusal is the contract's answer.
      if (attempt >= 6 || !/ERROR/.test(msg) || (/ERROR: /.test(msg) && !/could not be read|try again/i.test(msg))) throw err;
      console.log("  a source could not be read (GitHub's keyless rate limit); waiting 15 minutes");
      await sleep(900_000);
    }
  }
};

const IMMICH = { repo: "immich-app/immich", apple: "1613945652", fdroid: "app.alextran.immich" };
const OM = { repo: "organicmaps/organicmaps", apple: "1567437057", fdroid: "app.organicmaps" };
const DEADLINE = "2027-02-28";
const half = GEN / 2n;

const count = async (fn) => (await read(C.funder, fn, [0, 200])).length;
async function open(app, issue, stores, amount, opts = {}) {
  const args = [app.repo, issue, stores.includes("ios") ? app.apple : "", stores.includes("android") ? app.fdroid : "", "", DEADLINE, 1, amount];
  if (opts.expectError) return (await write(C.funder, "funder", "open_bounty", args, 0n, opts)).refused;
  const id = `bounty_${await count("get_bounties")}`;
  await patiently(() => write(C.funder, "funder", "open_bounty", args));
  const b = await read(C.funder, "get_bounty", [id]);
  return { id, app: field(b, "app"), apple_id: field(b, "apple_id"), fdroid_id: field(b, "fdroid_id"), retro: field(b, "retro"),
           link: JSON.parse(field(b, "history_json"))[0].link };
}
async function claim(bountyId) {
  const id = `claim_${await count("get_claims")}`;
  await patiently(() => write(C.scout, "scout", "claim", [bountyId]));
  const c = await read(C.funder, "get_claim", [id]);
  return { id, verdict: field(c, "verdict"), code: field(c, "code"), state: field(c, "state"), version: field(c, "version"),
           android_version: field(c, "android_version"), held_until: field(c, "held_until"), why: field(c, "why") };
}
const id = (name) => run.steps.find((s) => s.name === name)?.note?.id;

if (!run.steps.length) {
  await fund(acct.funder.address, 10n);
  await fund(acct.backer.address, 3n);
  await fund(acct.scout.address, 3n);
  await fund(acct.reviewer.address, 3n);
  await sleep(3000);
}

await step("funder deposits 3 GEN", () => write(C.funder, "funder", "deposit", [], 3n * GEN).then(() => "ok"));
await step("open: Immich #31690, Android only (F-Droid app.alextran.immich)", () => open(IMMICH, 31690, ["android"], half));
await step("open: Immich #32040, both stores (App Store + F-Droid)", () => open(IMMICH, 32040, ["ios", "android"], half));
await step("open: Organic Maps #12661, Android only", () => open(OM, 12661, ["android"], half));
await step("open: Immich #25236, Android only", () => open(IMMICH, 25236, ["android"], half));
await step("refused: Immich's repo with Organic Maps' F-Droid package", () =>
  write(C.funder, "funder", "open_bounty", [IMMICH.repo, 31444, "", OM.fdroid, "", DEADLINE, 1, half], 0n, { expectError: true }).then((r) => r.refused));
await step("backer adds 0.5 GEN to the two-store bounty", async () => {
  await write(C.backer, "backer", "deposit", [], half);
  await write(C.backer, "backer", "back", [id("open: Immich #32040, both stores (App Store + F-Droid)"), half]);
  return "ok";
});
await step("reconcile after opening", () => reconcile(C.funder, "four bounties open").then(() => reconciliations.at(-1)));

await step("claim: Immich #31690 (PR #32213; F-Droid 3.4.2)", () => claim(id("open: Immich #31690, Android only (F-Droid app.alextran.immich)")));
await step("claim: Immich #32040 (PR #32159; App Store v3.4.2 + F-Droid 3.4.2)", () => claim(id("open: Immich #32040, both stores (App Store + F-Droid)")));
await step("claim: Organic Maps #12661 (PR #14481, merged 2026-12-01)", () => claim(id("open: Organic Maps #12661, Android only")));
await step("claim: Immich #25236 (PR #33768, merged 2026-11-30)", () => claim(id("open: Immich #25236, Android only")));
await step("reconcile after claims", () => reconcile(C.funder, "two shipped claims reserved").then(() => reconciliations.at(-1)));

// The dispute goes against the first claim that shipped (the model's ruling on each claim is not known in advance).
const claimSteps = ["claim: Immich #32040 (PR #32159; App Store v3.4.2 + F-Droid 3.4.2)", "claim: Immich #31690 (PR #32213; F-Droid 3.4.2)",
  "claim: Organic Maps #12661 (PR #14481, merged 2026-12-01)", "claim: Immich #25236 (PR #33768, merged 2026-11-30)"];
const shipped = claimSteps.map((n) => run.steps.find((s) => s.name === n)?.note).find((n) => n?.state === "held")?.id;
if (shipped) {
  await step("dispute: the reviewer stakes 10% against a shipped claim", async () => {
    // The stake is a tenth of the claim's amount, taken from the reviewer's credit.
    const stake = BigInt(field(await read(C.funder, "get_claim", [shipped]), "amount")) / 10n;
    const owed = BigInt(await read(C.funder, "owed_to", [acct.reviewer.address]));
    if (owed < stake) await write(C.reviewer, "reviewer", "deposit", [], stake - owed);
    await patiently(() => write(C.reviewer, "reviewer", "dispute", [shipped]));
    const c = await read(C.funder, "get_claim", [shipped]);
    return { claim: shipped, result: JSON.parse(field(c, "dispute_json")).verdict, bonus: field(c, "bonus").toString() };
  });
  await step("refused: confirming before the survival day is over", () =>
    write(C.scout, "scout", "confirm", [shipped], 0n, { expectError: true }).then((r) => r.refused));
  await step("reconcile after the dispute", () => reconcile(C.funder, "after the dispute").then(() => reconciliations.at(-1)));
}

// Confirmation: one day after each claim (F-Droid gives no publication date, so an Android bounty counts from the claim).
const ready = (claimId) => read(C.funder, "get_claim", [claimId]).then((c) => field(c, "held_until"));
if (process.env.CONFIRM) {
  for (const name of claimSteps) {
    const n = run.steps.find((s) => s.name === name)?.note;
    if (n?.state !== "held") continue;
    const until = await ready(n.id);
    if (Date.parse(`${until}Z`) + 30_000 > Date.now()) {
      console.log(`${n.id}: confirmable from ${until} UTC; stopping here`);
      process.exit(0);
    }
    await step(`confirm: ${name.slice(7)}`, async () => {
      await patiently(() => write(C.scout, "scout", "confirm", [n.id]));
      const c = await read(C.funder, "get_claim", [n.id]);
      return { claim: n.id, state: field(c, "state"), confirm: JSON.parse(field(c, "confirm_json") || "{}") };
    });
  }
  await step("funder withdraws", () => write(C.funder, "funder", "withdraw", []).then(() => "ok"));
  await step("reconcile at the end", () => reconcile(C.funder, "end of run").then(() => reconciliations.at(-1)));
}

run.bounties = {};
run.claims = {};
for (let i = 0; i < (await count("get_bounties")); i++) run.bounties[`bounty_${i}`] = plain(await read(C.funder, "get_bounty", [`bounty_${i}`]));
for (let i = 0; i < (await count("get_claims")); i++) run.claims[`claim_${i}`] = plain(await read(C.funder, "get_claim", [`claim_${i}`]));
run.totals = JSON.parse(await read(C.funder, "totals"));
save();
console.log("\nwrote docs/demo-v2-run.json");
