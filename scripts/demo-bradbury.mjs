// ShipBounty v2 live run on Bradbury testnet (Phase 2): five independent validators read GitHub, F-Droid's API and
// metadata, and the App Store. Resumable: finished steps are kept in docs/bradbury/demo-run.json and skipped.
//
//   node scripts/demo-bradbury.mjs <contract-address>             # opening, claims, dispute, refused early confirm
//   CONFIRM=1 node scripts/demo-bradbury.mjs <contract-address>   # a day later: confirmations, withdrawals
//
// Test wallets (keys outside the repo, in ~/.config/genlayer-demos/), funded from the GenLayer testnet faucet. The
// bounties are DEMO bounties funded with test GEN, not offers to these developers; the issues, changes and builds are real.
//
// Bradbury reports each transaction's decision, execution result and votes, not the contract's return value, so every
// result below is read back from the contract. A round where the leader ran out of time changes nothing and is sent
// again (up to three times).

import { existsSync, mkdirSync, readFileSync, writeFileSync } from "fs";
import { accountFrom, balance, clientFor, gen, keyFile, read, write } from "./bradbury.mjs";

const [CONTRACT] = process.argv.slice(2);
if (!/^0x[0-9a-fA-F]{40}$/.test(CONTRACT || "")) throw new Error("usage: node scripts/demo-bradbury.mjs <contract-address>");
const GEN = 10n ** 18n;
const half = GEN / 2n;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const wallets = {
  funder: accountFrom(keyFile("fieldcall-bradbury-sponsor.json")),
  scout: accountFrom(keyFile("payclear-bradbury-auditor-a.json")),
  reviewer: accountFrom(keyFile("payclear-bradbury-auditor-b.json")),
};
const C = Object.fromEntries(Object.entries(wallets).map(([k, a]) => [k, clientFor(a)]));
const plain = (o) => JSON.parse(JSON.stringify(o instanceof Map ? Object.fromEntries(o) : o,
  (k, v) => (typeof v === "bigint" ? v.toString() : v instanceof Map ? Object.fromEntries(v) : v)));

const DIR = new URL("../docs/bradbury/", import.meta.url);
const OUT = new URL("demo-run.json", DIR);
mkdirSync(DIR, { recursive: true });
const run = existsSync(OUT) ? JSON.parse(readFileSync(OUT, "utf8"))
  : { network: "bradbury", version: "v2", contract: CONTRACT, accounts: Object.fromEntries(Object.entries(wallets).map(([k, a]) => [k, a.address])), steps: [], reconciliations: [] };
if (run.contract !== CONTRACT) throw new Error(`docs/bradbury/demo-run.json is for ${run.contract}`);
const save = () => writeFileSync(OUT, JSON.stringify(run, null, 2));
let rows = [];

async function send(who, functionName, args = [], opts = {}) {
  const { expect = "ok", ...rest } = opts;
  const quick = ["deposit", "withdraw", "back"].includes(functionName) ? { leader: 120n, validator: 120n } : {};
  const extra = functionName === "withdraw" ? { payee: wallets[who].address } : {};
  const r = await write(C[who], CONTRACT, functionName, args, { ...quick, ...extra, ...rest });
  const row = { who, call: `${functionName}(${args.map((a) => JSON.stringify(typeof a === "bigint" ? a.toString() : a)).join(", ")})`, value: gen(rest.value ?? 0n), ...r };
  rows.push(row);
  console.log(`${who.padEnd(8)} ${row.call.slice(0, 74).padEnd(74)} ${r.status} ${r.execution} [${r.votes.join("/")}] ${r.seconds}s ${r.hash}`);
  if (expect === "ok" && !r.ok) throw new Error(`${functionName} did not complete: ${r.status} ${r.execution}`);
  if (expect === "refused" && r.execution !== "FINISHED_WITH_ERROR") throw new Error(`${functionName} was expected to be refused, got ${r.status} ${r.execution}`);
  return r;
}

async function step(name, fn) {
  const done = run.steps.find((s) => s.name === name);
  if (done) {
    console.log(`skip ${name}`);
    return done.note;
  }
  console.log(`\n== ${name}`);
  rows = [];
  const note = await fn();
  run.steps.push({ name, at: new Date().toISOString(), note: note ?? null, txs: rows });
  save();
  if (note) console.log("  ->", JSON.stringify(note).slice(0, 400));
  return note;
}

async function reconcile(label) {
  // A withdraw's transfer leaves the contract only when the withdraw finalizes (about 30 minutes after acceptance on Bradbury).
  for (let i = 0; i < 12; i++) {
    const t = JSON.parse(await read(CONTRACT, "totals"));
    const onChain = await balance(C.funder, CONTRACT);
    const ok = BigInt(t.expected_balance) === onChain;
    if (ok || i === 11) {
      const row = { label, ...t, balance: onChain.toString(), ok };
      run.reconciliations.push(row);
      save();
      console.log(`  reconcile (${label}): expected ${gen(t.expected_balance)} GEN; contract balance ${gen(onChain)} GEN ${ok ? "OK" : "MISMATCH"}`);
      if (!ok) throw new Error("balance mismatch");
      return row;
    }
    await sleep(15000);
  }
}

const IMMICH = { repo: "immich-app/immich", apple: "1613945652", fdroid: "app.alextran.immich" };
const OM = { repo: "organicmaps/organicmaps", apple: "1567437057", fdroid: "app.organicmaps" };
const DEADLINE = "2027-02-28";
const count = async (fn) => (await read(CONTRACT, fn, [0, 200])).length;
const field = (o, k) => (o instanceof Map ? o.get(k) : o[k]);

async function open(app, issue, stores) {
  const id = `bounty_${await count("get_bounties")}`;
  await send("funder", "open_bounty", [app.repo, issue, stores.includes("ios") ? app.apple : "", stores.includes("android") ? app.fdroid : "", "", DEADLINE, 1, half]);
  const b = await read(CONTRACT, "get_bounty", [id]);
  return { id, app: field(b, "app"), apple_id: field(b, "apple_id"), fdroid_id: field(b, "fdroid_id"), retro: field(b, "retro"), link: JSON.parse(field(b, "history_json"))[0].link };
}
async function claim(bountyId) {
  const id = `claim_${await count("get_claims")}`;
  await send("scout", "claim", [bountyId]);
  const c = await read(CONTRACT, "get_claim", [id]);
  return { id, verdict: field(c, "verdict"), code: field(c, "code"), state: field(c, "state"), version: field(c, "version"),
           android_version: field(c, "android_version"), held_until: field(c, "held_until"), why: field(c, "why") };
}
const note = (name) => run.steps.find((s) => s.name === name)?.note;

console.log("contract", CONTRACT);
for (const [k, a] of Object.entries(wallets)) console.log(k.padEnd(8), a.address, gen(await balance(C.funder, a.address)), "GEN");

await step("funder deposits 1.6 GEN", () => send("funder", "deposit", [], { value: (16n * GEN) / 10n }).then(() => "ok"));
await step("refused: Immich's repo with Organic Maps' F-Droid package", () =>
  send("funder", "open_bounty", [IMMICH.repo, 31444, "", OM.fdroid, "", DEADLINE, 1, half], { expect: "refused", tries: 1 }).then(() => "refused"));
await step("open: Immich #31690, Android only", () => open(IMMICH, 31690, ["android"]));
await step("open: Immich #32040, both stores", () => open(IMMICH, 32040, ["ios", "android"]));
await step("open: Organic Maps #12661, Android only", () => open(OM, 12661, ["android"]));
await step("reconcile after opening", () => reconcile("three bounties open"));

await step("claim: Immich #31690", () => claim(note("open: Immich #31690, Android only").id));
await step("claim: Immich #32040", () => claim(note("open: Immich #32040, both stores").id));
await step("claim: Organic Maps #12661", () => claim(note("open: Organic Maps #12661, Android only").id));
await step("reconcile after claims", () => reconcile("shipped claims reserved"));

// The dispute goes against the first claim that shipped (the model's ruling on each claim is not known in advance).
const shipped = ["claim: Immich #32040", "claim: Immich #31690", "claim: Organic Maps #12661"].map(note).find((n) => n?.state === "held")?.id;
if (shipped) {
  await step("dispute: the reviewer stakes 10% against a shipped claim", async () => {
    // The stake is a tenth of the claim's amount, taken from the reviewer's credit.
    const stake = BigInt(field(await read(CONTRACT, "get_claim", [shipped]), "amount")) / 10n;
    const owed = BigInt(await read(CONTRACT, "owed_to", [wallets.reviewer.address]));
    if (owed < stake) await send("reviewer", "deposit", [], { value: stake - owed });
    await send("reviewer", "dispute", [shipped]);
    const c = await read(CONTRACT, "get_claim", [shipped]);
    return { claim: shipped, result: JSON.parse(field(c, "dispute_json")).verdict, bonus: String(field(c, "bonus")) };
  });
  await step("refused: confirming before the survival day is over", () =>
    send("scout", "confirm", [shipped], { expect: "refused", tries: 1 }).then(() => "refused"));
  await step("reconcile after the dispute", () => reconcile("after the dispute"));
}

if (process.env.CONFIRM) {
  for (const name of ["claim: Immich #31690", "claim: Immich #32040"]) {
    const n = note(name);
    if (n.state !== "held") continue;
    const until = field(await read(CONTRACT, "get_claim", [n.id]), "held_until");
    if (Date.parse(`${until}Z`) + 30_000 > Date.now()) {
      console.log(`${n.id}: confirmable from ${until} UTC; stopping here`);
      process.exit(0);
    }
    await step(`confirm: ${name.slice(7)}`, async () => {
      await send("scout", "confirm", [n.id]);
      const c = await read(CONTRACT, "get_claim", [n.id]);
      return { claim: n.id, state: field(c, "state"), confirm: JSON.parse(field(c, "confirm_json") || "{}") };
    });
  }
  await step("funder withdraws", () => send("funder", "withdraw", []).then(() => "ok"));
  // The reviewer lost the dispute, so its stake went to the claim and it is owed nothing.
  await step("refused: the reviewer withdraws after losing the dispute", () =>
    send("reviewer", "withdraw", [], { expect: "refused", tries: 1 }).then(() => "refused: nothing to withdraw"));
  await step("reconcile at the end", () => reconcile("end of run, after the withdrawals"));
}

run.bounties = {};
run.claims = {};
for (let i = 0; i < (await count("get_bounties")); i++) run.bounties[`bounty_${i}`] = plain(await read(CONTRACT, "get_bounty", [`bounty_${i}`]));
for (let i = 0; i < (await count("get_claims")); i++) run.claims[`claim_${i}`] = plain(await read(CONTRACT, "get_claim", [`claim_${i}`]));
run.totals = JSON.parse(await read(CONTRACT, "totals"));
save();
console.log("\nwrote docs/bradbury/demo-run.json");
