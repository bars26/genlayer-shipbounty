# ShipBounty

[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](https://opensource.org/license/mit/)

<img src="assets/shipbounty-logo.png" alt="ShipBounty logo" width="80" align="right" />

**Issue bounties for open-source iOS and Android apps, escrowed in GEN and paid when the fix ships: GenLayer
validators follow it from the GitHub issue to the change that closed it, to the release, to the version the App Store
or F-Droid actually offers.**

Bounty platforms pay when a pull request is merged. Users of an app do not care about merges: a fix helps them when it
is in the version they can download, and for a mobile app that can be weeks later, or never (a release that fails
App Review, a build F-Droid has not published, a branch that is abandoned). Open-source mobile apps publish everything
needed to tell the difference: GitHub records which change closed an issue and which release contains it, Apple's App
Store lookup says which version iPhone users get, and F-Droid publishes, for every Android version it offers, the exact
commit it built the APK from. ShipBounty turns that into a contract:

1. **Users back an issue** of an open-source mobile app: the repository, the issue number, the stores it must ship
   in (an App Store id, an F-Droid package, or both), a deadline and a survival period. Validators check that **each
   store's app belongs to the repository**: the repository names the App Store app (its README or homepage links the
   app's id, or the app's seller website is the repository's homepage), and F-Droid's own build metadata for the
   package builds it from this GitHub repository. So a bounty cannot pay for one project with another app's releases. Anyone can add GEN to it. An issue already fixed makes the bounty
   **retroactive**: a thank-you for work done.
2. **A developer fixes it**; the maintainers merge the change and close the issue.
3. Anyone **claims**. **Every validator** reads:
   - the **issue**: closed as completed (not "not planned", not a duplicate);
   - the **change that closed it**: the commit on the issue's closing event (and that commit's pull request), or a
     merged pull request that says "fixes #N". On a bounty opened before the fix, only a change merged after the
     bounty counts;
   - on **iOS**, the **App Store**: the version users get today and when it was released; and the **releases**: the
     newest published release whose version is at most the App Store's, and (with GitHub's compare) whether it
     contains the change. The App Store build must also be released after the merge;
   - on **Android**, **F-Droid**: the version code F-Droid offers users (its suggested version, which must also be
     published), the build recipe for that code in F-Droid's metadata, and (with GitHub's compare) whether the commit
     F-Droid built it from contains the change. A fix in a newer build F-Droid has not published yet waits;
   - a bounty naming **both stores** ships only when **both** do;
   - the **model** reads the issue and the change and says whether the change delivers what was asked, in part, or
     not at all. Only a full delivery is paid.
4. A **shipped** claim **reserves** the pot. Until confirmation anyone may **dispute** it with 10% of the pot at stake:
   validators make the whole ruling again. Upheld: the stake back plus 10%, the rest returns to the bounty. Dismissed:
   the stake joins the author's payment.
5. Once the shipping version has been out the **survival period** (on Android counted from the claim, since F-Droid
   publishes no release date), anyone **confirms**: validators check the issue is still closed and each store still
   offers a version with the fix. The author of the change is paid at the
   **GenLayer wallet in their GitHub bio** ("GenLayer wallet: 0x…"); until they add one the payment is **held** and
   anyone can send it once the wallet appears; after 90 days it goes back to the backers. A bounty nobody claims by
   its deadline is refunded to every backer, pro rata. GEN leaves the contract only through `withdraw()`, to the caller.

**Try it in 5 minutes:** [docs/TRY-IT.md](docs/TRY-IT.md). **Live app:** [shipbounty-bars26.vercel.app](https://shipbounty-bars26.vercel.app). Paste any GitHub issue (or pick an
example) to see, without a wallet, the change that closed it, the release that has it, the App Store version and
whether the author has a wallet; then open (for the App Store, F-Droid or both), back or claim a bounty with MetaMask
on GenLayer Studio and **Test GEN** from the header.

**Contracts (v2):**

| Network | Address | Source |
|---|---|---|
| GenLayer Studio | [`0x7B327c09C4A75D0ca9a3a891AB26c2C6c99BaAF0`](https://explorer-studio.genlayer.com/address/0x7B327c09C4A75D0ca9a3a891AB26c2C6c99BaAF0) | `contracts/ship_bounty.py` (`node scripts/verify-code.mjs <address>`) |
| Bradbury testnet (Phase 3) | [`0x1708570edd72debfE8cD45e2361eFE1F6eb0eb29`](https://scan.bradbury.genlayer.com/address/0x1708570edd72debfE8cD45e2361eFE1F6eb0eb29) | `contracts/ship_bounty.bradbury.py` (`node scripts/verify-code-bradbury.mjs <address>`) |

The Bradbury file is the same program with the GenVM v0.4 header that Bradbury Phase 3 runs, without comments
(`scripts/bradbury_source.py` writes it and CI checks the two have the same syntax tree); the direct tests run on both
runners. v1 (iOS only) is at [`0xBA2344C91B9dd284a82Ae692f11BfDB0756552f8`](https://explorer-studio.genlayer.com/address/0xBA2344C91B9dd284a82Ae692f11BfDB0756552f8) on Studio.

## v2: Android, through F-Droid

F-Droid builds every APK it publishes from source, and its build recipes are public: for each version of an app,
[`fdroiddata`](https://gitlab.com/fdroid/fdroiddata) names the repository and the exact commit or tag it built. That
makes "is the fix in the Android version users get?" a question of record, like the App Store's:

- **The package belongs to the repository.** When a bounty names an F-Droid package, validators read its metadata:
  `Repo`/`SourceCode` must be this GitHub repository. A bounty on Immich's issues with Organic Maps' package is refused.
- **The version users get.** F-Droid's API gives the *suggested* version code, the one its client installs, and the
  versions actually published; the code must be both.
- **Built from a commit with the fix.** The metadata's build for that code names its commit; GitHub's compare must find
  the change in it (`behind` or `identical`). A fix built into a newer version that F-Droid has not published yet is
  `fdroid_not_published`: the claim waits, nothing is reserved. No build containing the fix is `not_on_fdroid`.
- **Two stores, both shipped.** A bounty may name the App Store, F-Droid or both; with both, every store must ship.
- **Survival from the claim.** F-Droid publishes no release date for a version, so an Android bounty's survival period
  counts from the shipped claim; confirmation reads F-Droid again and needs a version that still has the fix.
- Unreadable F-Droid or GitHub responses decide nothing (the transaction is refused, nothing is taken).

## Verified live in v2: GenLayer Studio and Bradbury

Demo bounties funded by test wallets with test GEN (not offers to these developers), on real issues of
[Immich](https://github.com/immich-app/immich) and [Organic Maps](https://github.com/organicmaps/organicmaps), two apps
published on both the App Store and F-Droid. Every transaction, ruling and reconciliation is in
[`docs/REPRODUCTION-v2.md`](docs/REPRODUCTION-v2.md).

**Bradbury testnet (Phase 3)**, five independent validators, `scripts/demo-bradbury.mjs`:

| Claim | Issue (real) | Ruling |
|---|---|---|
| `claim_0` | Immich #31690, long images squished on Android (F-Droid only): PR #32213, in F-Droid 3.4.2 (built from b6b4b80) | **INELIGIBLE** `partial`: the model found the PR caps long images as a workaround that may still fail on devices with lower GPU limits, so it does not fully deliver the issue |
| `claim_1` | Immich #32040, a year shown like a number (App Store **and** F-Droid): PR #32159, in release v3.4.2, App Store v3.4.2 and F-Droid 3.4.2 | **SHIPPED** in both stores; disputed, **dismissed** (the stake joined the payment); **confirmed** after the survival day (validators read again: issue still closed, App Store v3.4.2 and F-Droid 3.4.2 still have the fix), 0.55 GEN held for the author's wallet |
| `claim_2` | Organic Maps #12661, place page hidden in fullscreen (F-Droid only): PR #14481, merged 2026-12-01, built in F-Droid's metadata but not in the version F-Droid offers (2026.11.11, built from 5c0c5ec) | **UNCLEAR** `fdroid_not_published`: waits, nothing reserved |

- **Refused, taking nothing:** a bounty on Immich's repository with Organic Maps' F-Droid package; confirming before
  the survival day is over; a withdrawal by the reviewer who lost the dispute (its stake had joined the payment, so it
  was owed nothing).
- The funder withdrew its refund. `totals()` matched the contract's on-chain balance at every step. On Bradbury a
  withdrawal's GEN leaves when the transaction **finalizes** (about 30 minutes after acceptance), so the final check
  was made after that; one check made in between shows the 0.1 GEN still on its way, and is kept in the record.
- **A MetaMask test from the live app on Bradbury** (`docs/bradbury/ui-test.json`): the tester deposited 0.1 GEN, opened
  a two-store bounty on Immich #32337 (OCR text cached twice in the mobile app; `bounty_3`) and claimed it: **SHIPPED**,
  PR #32611 in release v3.4.2, App Store v3.4.2 and F-Droid 3.4.2, the model found it delivers the issue. Three
  transactions, accepted by the five validators; the books matched afterwards.

**GenLayer Studio**, `scripts/demo-v2.mjs`, the same three cases plus one more, with the same rulings:

| Claim | Issue (real) | Ruling |
|---|---|---|
| `claim_0` | Immich #31690 (F-Droid only): PR #32213 | **INELIGIBLE** `partial`, as on Bradbury |
| `claim_1` | Immich #32040 (App Store **and** F-Droid, two backers, 1 GEN): PR #32159 | **SHIPPED** in both stores; disputed with 0.1 GEN, **dismissed** (the stake joined the payment); **confirmed** after the survival day, 1.1 GEN held for the author's wallet |
| `claim_2` | Organic Maps #12661 (F-Droid only): PR #14481 | **UNCLEAR** `fdroid_not_published` |
| `claim_3` | Immich #25236 (F-Droid only): PR #33768, merged 2026-11-30, after the build F-Droid offers (3.4.2) | **UNCLEAR** `not_on_fdroid`: no F-Droid build contains the change yet |

- **Refused, taking nothing:** the same package mismatch and
  confirming before the survival day.
- The funder withdrew 1 GEN. `totals()` matched the contract's on-chain balance at every step.


## Why GenLayer

- **"Shipped" is read from three independent records.** The issue tracker, the release history and the App Store are
  run by different parties; every validator reads all three itself. Neither the backer nor the developer supplies
  evidence, and a merged-but-unreleased fix is not paid.
- **Whether a change delivers an issue is a judgement.** A commit titled "Fix notifications" may or may not fix the
  refresh bug a user reported; a broad commit that closes ten issues may only touch one. The model reads the issue and
  the change; every validator must agree.
- **The model decides only what needs judgement.** The issue's state, the closing change, the versions, the compare,
  the dates, the wallet and every state change are code; validators must agree exactly on all of them and on the
  model's answer.

## Verified live, on real apps

`scripts/demo.mjs` ran ShipBounty on GenLayer Studio on 2026-11-26 with demo bounties (test wallets, test GEN; not
offers to these developers) on real issues of [Ice Cubes](https://github.com/Dimillian/IceCubesApp) and the
[official Mastodon iOS app](https://github.com/mastodon/mastodon-ios). Every transaction, ruling and reconciliation is
in [`docs/REPRODUCTION.md`](docs/REPRODUCTION.md).

| Claim | Issue (real) | Ruling |
|---|---|---|
| `claim_0` | Ice Cubes #2512, blocked and muted lists repeat the first page: PR #2514 by ivan-magda, in release 2.1.6, App Store 2.1.6 | **SHIPPED**; disputed, **dismissed** (the stake joined the payment); confirmed, 1.1 GEN held for the author's wallet |
| `claim_1` | Ice Cubes #2469, the Mac app doesn't display quoted posts (two backers): PR #2472, merged in August, in 2.1.6 | **SHIPPED**; confirmed, held for the author |
| `claim_2` | Mastodon #511, "always expand content warnings" not working: closed by commit c2990666 (no pull request), release 2026.08, App Store 2026.08 | **SHIPPED**; confirmed, held for the author |
| `claim_3` | Mastodon #297, a "show all media" setting: closed by the same commit | **SHIPPED** (the model found the commit also honours the media preference); reserved |
| `claim_4` | Mastodon #1554, refreshing notifications: closed as completed, but no commit or merged PR closed it | INELIGIBLE `no_change` |
| `claim_5` | Mastodon #1575: closed as not planned | INELIGIBLE `not_completed` |
| `claim_6` | Ice Cubes #2551: still open | INELIGIBLE `not_closed` |

- **Refused, taking nothing:** a bounty on NetNewsWire's repository with Ice Cubes' App Store id (the repository does not
  name that app), a second dispute of the same claim, sending a payment before the author has a wallet, refunding a
  bounty before its deadline, backing a bounty already paid out.
- `totals()` matched the contract's on-chain balance at **every** step, the last after the funder's withdrawal finalized.
- **A MetaMask test from the live app** (`docs/ui-test.json`): the tester opened their own retroactive bounty on Ice
  Cubes #2511 (`bounty_7`), claimed it (**SHIPPED**: PR #2513, in 2.1.6), confirmed it (held for the author's wallet)
  and backed `bounty_6`. Six transactions, all finalized; the books matched afterwards.
- GitHub's keyless limit refused a reading eight times during the run (the transaction is refused, nothing taken); each
  was sent again 15 minutes later and went through.

## Who can do what (and the attacks this blocks)

| Rule | Why |
|---|---|
| The repository must name the App Store app (README or homepage link to its id, or the seller website is the repo's homepage) | A bounty cannot be paid with another app's releases |
| The issue must be closed as completed, by a change GitHub links to it | "Not planned", duplicates and issues closed by hand are not paid |
| On a non-retroactive bounty, the change must be merged after the bounty opened | Nobody opens a bounty on work already done to pay themselves |
| The App Store's version must correspond to a published release that contains the change, and be released after the merge | Merged is not shipped; a build with the same number from before the merge does not count |
| F-Droid's metadata must build the package from this repository | An Android bounty cannot be paid with another app's builds |
| The version F-Droid offers (suggested and published) must be built from a commit that contains the change | Built but unpublished, or published without the fix, is not shipped |
| A bounty naming both stores needs both to ship | A fix that reached only one platform is not the fix that was paid for |
| The model must find the change delivers the whole issue | A partial or unrelated change is not paid |
| Payment only after the survival period, if the issue is still closed and the App Store still has the release | A fix reverted or pulled from the store is not paid |
| Disputes stake 10%; dismissed stakes go to the author | Challenging a good claim costs the challenger |
| Paid only to the wallet in the change author's own GitHub bio; two addresses count as none | Nobody can redirect a developer's payment, including the claimer |
| Unreadable GitHub, App Store or F-Droid responses decide nothing (the transaction is refused, nothing taken) | An outage or a rate limit never decides a payout |
| Pots come from deposits; every payment is credited; only `withdraw` sends GEN | No GEN rides on a reading, and no payout can fail halfway |
| `totals()` keeps running totals that must equal the contract's balance | Anyone can reconcile the books |

## Run it

```bash
python -m venv .venv && source .venv/bin/activate && pip install -r requirements.txt
genvm-lint check contracts/ship_bounty.py
python -m pytest tests/direct -q                          # direct-mode tests (GitHub, the App Store, F-Droid and the model mocked)
SHIPBOUNTY_NETWORK=bradbury python -m pytest tests/direct -q   # the same tests on the Bradbury runner (genlayer-test 0.30.2)
npm install                                               # genlayer-js 2.0 for Studio, 2.2 for Bradbury (patched on postinstall)
node scripts/deploy.mjs                                   # deploys to GenLayer Studio, prints the address
DEMO_KEYS=<file> node scripts/demo.mjs <address>          # the live run (paced for GitHub's keyless limit); writes docs/demo-run.json
node scripts/reproduction.mjs                             # renders docs/REPRODUCTION.md
node scripts/verify-code.mjs <address>
node scripts/demo-v2.mjs <address>                        # v2 on Studio: Android and two-store bounties; CONFIRM=1 a day later
python scripts/bradbury_source.py                         # writes contracts/ship_bounty.bradbury.py (GenVM v0.4 header)
node scripts/deploy-bradbury.mjs                          # Bradbury testnet (Phase 3, genlayer-js 2.2); key file outside the repo
node scripts/demo-bradbury.mjs <address>                  # the Bradbury run; CONFIRM=1 a day later; writes docs/bradbury/demo-run.json
node scripts/reproduction-v2.mjs                          # renders docs/REPRODUCTION-v2.md
cd frontend && npm install && npm run dev                 # the app on localhost:3000 (GITHUB_TOKEN optional, for the preview only)
```

## Limits

- Validators read GitHub's keyless API, limited to 60 requests an hour per address and shared on Studio with every other
  contract. A reading GitHub refuses changes nothing; the claim can be sent again later. The contract keeps its calls
  low (the README from `raw.githubusercontent.com`, at most two compares per claim).
- iOS: apps whose releases on GitHub follow the App Store's version numbers (optionally with a tag prefix such as
  `iOS-`). Android: apps F-Droid builds from a GitHub repository. Google Play publishes neither the commit a build came
  from nor a public version API, so Play-only apps cannot be checked.
- F-Droid metadata without an `AutoName` (Organic Maps') shows the package name as the app's name.
- The site's issue preview (`/api/issue`) runs the same rules without validators; it is a preview, not a ruling.
- The author paid is the author of the change GitHub links to the issue. Co-authors and reviewers are not paid; a
  maintainer who squash-merges someone else's work is credited only if GitHub keeps the original author.
- Developers do not put GenLayer wallets in their GitHub bios yet, so payments are held; the collect path is covered by
  the tests.
- Bradbury's GenVM v0.4 runner stores the source on-chain at deploy; the Bradbury file is kept under 37 KB.

Issues, changes and releases are the projects' own public GitHub data; versions are from Apple's public App Store
lookup, read as published.
