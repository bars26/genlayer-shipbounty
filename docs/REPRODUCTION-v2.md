# ShipBounty v2: live runs

Demo bounties funded by test wallets with test GEN, not offers to these developers. The issues, changes, App Store
versions and F-Droid builds are real and were read by the validators at the times shown. Rendered by
`scripts/reproduction-v2.mjs` from the JSON each run writes.

## GenLayer Studio

Contract [`0x7B327c09C4A75D0ca9a3a891AB26c2C6c99BaAF0`](https://explorer-studio.genlayer.com/address/0x7B327c09C4A75D0ca9a3a891AB26c2C6c99BaAF0) · `scripts/demo-v2.mjs` · accounts: funder `0x97503C29Af925a731129806193aE36054742E3E9`, backer `0xe1F92a0027A27128D50b5ED8671920DdBfD94739`, scout `0x5c30cB80106cf3611cCe210e83655b560aF762E1`, reviewer `0x8B46Bc5Df92cF9C40acDE6Eff10E3849C5501f31`

### Bounties

| Bounty | Issue (real) | App | Stores | Retroactive | State |
|---|---|---|---|---|---|
| bounty_0 | [immich-app/immich#31690](https://github.com/immich-app/immich/issues/31690): Long images are squished when originals are loaded | Immich | [F-Droid](https://f-droid.org/packages/app.alextran.immich/) | yes | open |
| bounty_1 | [immich-app/immich#32040](https://github.com/immich-app/immich/issues/32040): [mobile] Year-only date range is formatted like a number | Immich | [App Store](https://apps.apple.com/app/id1613945652) + [F-Droid](https://f-droid.org/packages/app.alextran.immich/) | yes | paid |
| bounty_2 | [organicmaps/organicmaps#12661](https://github.com/organicmaps/organicmaps/issues/12661): [android] Place page view is incorrectly clipped | app.organicmaps | [F-Droid](https://f-droid.org/packages/app.organicmaps/) | yes | open |
| bounty_3 | [immich-app/immich#25236](https://github.com/immich-app/immich/issues/25236): Zoom panning jumping around with reduced animations android | Immich | [F-Droid](https://f-droid.org/packages/app.alextran.immich/) | yes | open |

### Claims

| Claim | Change | Shipping version read | Model | Ruling | State |
|---|---|---|---|---|---|
| claim_0 (bounty_0) | [PR #32213](https://github.com/immich-app/immich/pull/32213) by santoshakil, merged 2026-10-08 17:10:41 | F-Droid 3.4.2 (3040299), built from [b6b4b80df1](https://github.com/immich-app/immich/commit/b6b4b80df113656bfa4872cab31c7319e89438a9) | PARTIAL | **INELIGIBLE** partial | refused |
| claim_1 (bounty_1) | [PR #32159](https://github.com/immich-app/immich/pull/32159) by devyourown, merged 2026-10-08 10:33:38 | App Store v3.4.2, release v3.4.2; F-Droid 3.4.2 (3040299), built from [b6b4b80df1](https://github.com/immich-app/immich/commit/b6b4b80df113656bfa4872cab31c7319e89438a9) | FULL | **SHIPPED** shipped | awaiting_wallet (from 2026-12-06 01:23:35) |
| claim_2 (bounty_2) | [PR #14481](https://github.com/organicmaps/organicmaps/pull/14481) by strider-dunadan, merged 2026-12-01 22:25:07 | F-Droid 2026.11.11-39-FDroid (26111139), built from [5c0c5ec0a7](https://github.com/organicmaps/organicmaps/commit/5c0c5ec0a706b9bea17b4d5b0b40e7b60f916a13) | — | **UNCLEAR** fdroid_not_published | refused |
| claim_3 (bounty_3) | [PR #33768](https://github.com/immich-app/immich/pull/33768) by santoshakil, merged 2026-11-30 18:23:03 | F-Droid 3.4.2 (3040299), built from [b6b4b80df1](https://github.com/immich-app/immich/commit/b6b4b80df113656bfa4872cab31c7319e89438a9) | — | **UNCLEAR** not_on_fdroid | refused |

- **claim_0**: INELIGIBLE: The change only partly does what the issue asked. PR #32213 by santoshakil (fix(mobile): stop long images squishing on android), merged 2026-10-08 17:10:41 UTC. F-Droid: 3.4.2 (3040299) built from b6b4b80df113. Model: PARTIAL, It extends the iOS-style long-side cap to Android so very long images no longer squish on most devices, but the issue asks for an actual solution rather than a size-limiting workaround, and the PR adm
- **claim_1**: SHIPPED: Closed by a change that delivers it, in every store named. PR #32159 by devyourown (fix(mobile): format year filter chip without thousands separator), merged 2026-10-08 10:33:38 UTC. In release v3.4.2. App Store: v3.4.2 since 2026-11-19. F-Droid: 3.4.2 (3040299) built from b6b4b80df113. Model: FULL, The change overrides the year message parameter to remain a string, preventing MessageFormat from adding a thousands separator and producing the correctly localized year-only filter chip. **Disputed** at 2026-12-05T04:00:25 UTC: read again, DISMISSED (still shipped); the stake, 0.1 GEN, joined the author's payment. Confirmed at 2026-12-06T14:19:25 UTC: issue still closed, App Store v3.4.2, F-Droid 3.4.2; wallet in devyourown's GitHub bio: none yet.
- **claim_2**: UNCLEAR: F-Droid built the change but does not offer it yet. PR #14481 by strider-dunadan ([android] Fix place page hidden over the map in fullscreen mode), merged 2026-12-01 22:25:07 UTC. F-Droid: 2026.11.11-39-FDroid (26111139) built from 5c0c5ec0a706.
- **claim_3**: UNCLEAR: No F-Droid build contains the change. PR #33768 by santoshakil (fix(mobile): keep the glide after a pan when animations are disabled), merged 2026-11-30 18:23:03 UTC. F-Droid: 3.4.2 (3040299) built from b6b4b80df113.

### Steps

| UTC | Step | Result | Transactions |
|---|---|---|---|
| 2026-12-05 00:14 | funder deposits 3 GEN | ok | [0xf5c9a5a1…](https://explorer-studio.genlayer.com/tx/0xf5c9a5a14530468d33eb2728034dc2fa74fb2ea4bb20259dc016d0be1852f133) ACCEPTED |
| 2026-12-05 00:15 | open: Immich #31690, Android only (F-Droid app.alextran.immich) | bounty_0 | [0x60814314…](https://explorer-studio.genlayer.com/tx/0x6081431493cd5551ce2823778c6a589080a856a69080aa97a575f4152d7b8aa8) ACCEPTED |
| 2026-12-05 00:16 | open: Immich #32040, both stores (App Store + F-Droid) | bounty_1 | [0x418b2ddf…](https://explorer-studio.genlayer.com/tx/0x418b2ddfc252aac4da2d90c63c5bf84ef48c2f38fcc7e06515140dfffa103e6e) ACCEPTED |
| 2026-12-05 00:18 | open: Organic Maps #12661, Android only | bounty_2 | [0xdd829553…](https://explorer-studio.genlayer.com/tx/0xdd8295531cc39a1cd2d47d83599c6a3e63b39c916aa6abcfabf357223244752f) ACCEPTED |
| 2026-12-05 00:19 | open: Immich #25236, Android only | bounty_3 | [0xacbc51ce…](https://explorer-studio.genlayer.com/tx/0xacbc51ce4649bd71e274764859fc6740791f3989a608417498276132e3070b84) ACCEPTED |
| 2026-12-05 00:19 | refused: Immich's repo with Organic Maps' F-Droid package | F-Droid builds app.organicmaps from organicmaps/organicmaps, not immich-app/immich | [0x2673e76a…](https://explorer-studio.genlayer.com/tx/0x2673e76a1385d408af327fb54ac7e934f55f83502d0d2a8923b96acbcd4cce50) ACCEPTED |
| 2026-12-05 00:19 | backer adds 0.5 GEN to the two-store bounty | ok | [0x1b2153db…](https://explorer-studio.genlayer.com/tx/0x1b2153db4f2051feea481cde81b500200b7573d59f121d4361a945eee955e9f4) ACCEPTED, [0x8f7c4188…](https://explorer-studio.genlayer.com/tx/0x8f7c4188ff0e581604d3e2f020574b4d009c1a9eed26906625c594d98b004c2b) ACCEPTED |
| 2026-12-05 00:20 | reconcile after opening | books match |  |
| 2026-12-05 00:37 | claim: Immich #31690 (PR #32213; F-Droid 3.4.2) | INELIGIBLE partial | [0x660de9ec…](https://explorer-studio.genlayer.com/tx/0x660de9ecfc932eab59b11378dac5e9bbb2ffa047de6e8bcc4ed49229c0b10263) UNDETERMINED, [0x3f9da820…](https://explorer-studio.genlayer.com/tx/0x3f9da8205b92f4e6a4e6a1a65f54919a2cae5603a7623d4ecb702fa6724be4dd) ACCEPTED |
| 2026-12-05 01:24 | claim: Immich #32040 (PR #32159; App Store v3.4.2 + F-Droid 3.4.2) | SHIPPED shipped | [0xae4d25a5…](https://explorer-studio.genlayer.com/tx/0xae4d25a55629affd3e72e84a15e483ac8fa8a85fdfdff9759f7100ccc7d56119) ACCEPTED, [0xae2b7f8f…](https://explorer-studio.genlayer.com/tx/0xae2b7f8f71999db0c4e363a7d3e55e70c6060c4161ebc15cb721e79c6ff1c67c) ACCEPTED, [0x336f2197…](https://explorer-studio.genlayer.com/tx/0x336f219702b98adf3002ea8dc46aa2b1fb97bc140b014219a3fd1891923c46d6) ACCEPTED, [0xf7e32a6b…](https://explorer-studio.genlayer.com/tx/0xf7e32a6b06176b273b84f838f8b1a19568c0af0ba0e9a509a90e2eab2ac54b04) ACCEPTED |
| 2026-12-05 01:26 | claim: Organic Maps #12661 (PR #14481, merged 2026-12-01) | UNCLEAR fdroid_not_published | [0x4d068df7…](https://explorer-studio.genlayer.com/tx/0x4d068df7bc6b42ad2cfe12412c400b63e28c6f0d9835d18410ded054d1388388) ACCEPTED |
| 2026-12-05 01:27 | claim: Immich #25236 (PR #33768, merged 2026-11-30) | UNCLEAR not_on_fdroid | [0xb77be10f…](https://explorer-studio.genlayer.com/tx/0xb77be10ffec6d35fd98840271b91ce3a7e90c8ebc0b66c0da32713d3881252f3) ACCEPTED |
| 2026-12-05 01:27 | reconcile after claims | books match |  |
| 2026-12-05 04:01 | dispute: the reviewer stakes 10% against a shipped claim | dispute SHIPPED | [0x22b336e2…](https://explorer-studio.genlayer.com/tx/0x22b336e2e66071d1f916e0cd9f90066e56f8b1c23cdd7588c8c720d32ab7bcf4) ACCEPTED, [0xd956f935…](https://explorer-studio.genlayer.com/tx/0xd956f93535883663411ebb78e14af4e341a12d40ed21e540d5bb648ffee40ece) ACCEPTED |
| 2026-12-05 04:01 | refused: confirming before the survival day is over | The claim is confirmed from 2026-12-06 01:23:35 UTC | [0x31dc462e…](https://explorer-studio.genlayer.com/tx/0x31dc462e0065264210178acc6cac71bd00e7a9e658f9c8e4ce19f9e0099903b7) ACCEPTED |
| 2026-12-05 04:02 | reconcile after the dispute | books match |  |
| 2026-12-06 14:20 | confirm: Immich #32040 (PR #32159; App Store v3.4.2 + F-Droid 3.4.2) |  | [0x5072c316…](https://explorer-studio.genlayer.com/tx/0x5072c316b290e85fe36b6511610978f0340cc4ec001e24776f9cd2fb4cf5253a) ACCEPTED |
| 2026-12-06 14:20 | funder withdraws | ok | [0xfcc5281e…](https://explorer-studio.genlayer.com/tx/0xfcc5281eea833fc7eb853e2ff3187680fbd757f726131d0540f9367e507d18df) ACCEPTED |
| 2026-12-06 14:21 | reconcile at the end | books match |  |

### Books

| After | totals() expects | Contract balance | |
|---|---|---|---|
| four bounties open | 3.5 GEN | 3.5 GEN | OK |
| two shipped claims reserved | 3.5 GEN | 3.5 GEN | OK |
| after the dispute | 3.6 GEN | 3.6 GEN | OK |
| end of run | 2.6 GEN | 2.6 GEN | OK |

## Bradbury testnet (Phase 3)

Contract [`0x1708570edd72debfE8cD45e2361eFE1F6eb0eb29`](https://scan.bradbury.genlayer.com/address/0x1708570edd72debfE8cD45e2361eFE1F6eb0eb29) · `scripts/demo-bradbury.mjs` · accounts: funder `0x8A52cD7EE73EA27BFA45BD908607860a24E661F8`, scout `0x1cfF3f6F0E1aeA4665D1E133372171637e6f0Fc2`, reviewer `0x463Dc91Ce7fFDDade35866d89E0a4EbA410f62d6`

### Bounties

| Bounty | Issue (real) | App | Stores | Retroactive | State |
|---|---|---|---|---|---|
| bounty_0 | [immich-app/immich#31690](https://github.com/immich-app/immich/issues/31690): Long images are squished when originals are loaded | Immich | [F-Droid](https://f-droid.org/packages/app.alextran.immich/) | yes | open |
| bounty_1 | [immich-app/immich#32040](https://github.com/immich-app/immich/issues/32040): [mobile] Year-only date range is formatted like a number | Immich | [App Store](https://apps.apple.com/app/id1613945652) + [F-Droid](https://f-droid.org/packages/app.alextran.immich/) | yes | paid |
| bounty_2 | [organicmaps/organicmaps#12661](https://github.com/organicmaps/organicmaps/issues/12661): [android] Place page view is incorrectly clipped | app.organicmaps | [F-Droid](https://f-droid.org/packages/app.organicmaps/) | yes | open |
| bounty_3 | [immich-app/immich#32337](https://github.com/immich-app/immich/issues/32337): OCR caching bug in mobile app | Immich | [App Store](https://apps.apple.com/app/id1613945652) + [F-Droid](https://f-droid.org/packages/app.alextran.immich/) | yes | held |

### Claims

| Claim | Change | Shipping version read | Model | Ruling | State |
|---|---|---|---|---|---|
| claim_0 (bounty_0) | [PR #32213](https://github.com/immich-app/immich/pull/32213) by santoshakil, merged 2026-10-08 17:10:41 | F-Droid 3.4.2 (3040299), built from [b6b4b80df1](https://github.com/immich-app/immich/commit/b6b4b80df113656bfa4872cab31c7319e89438a9) | PARTIAL | **INELIGIBLE** partial | refused |
| claim_1 (bounty_1) | [PR #32159](https://github.com/immich-app/immich/pull/32159) by devyourown, merged 2026-10-08 10:33:38 | App Store v3.4.2, release v3.4.2; F-Droid 3.4.2 (3040299), built from [b6b4b80df1](https://github.com/immich-app/immich/commit/b6b4b80df113656bfa4872cab31c7319e89438a9) | FULL | **SHIPPED** shipped | awaiting_wallet (from 2026-12-06 00:24:59) |
| claim_2 (bounty_2) | [PR #14481](https://github.com/organicmaps/organicmaps/pull/14481) by strider-dunadan, merged 2026-12-01 22:25:07 | F-Droid 2026.11.11-39-FDroid (26111139), built from [5c0c5ec0a7](https://github.com/organicmaps/organicmaps/commit/5c0c5ec0a706b9bea17b4d5b0b40e7b60f916a13) | — | **UNCLEAR** fdroid_not_published | refused |
| claim_3 (bounty_3) | [PR #32611](https://github.com/immich-app/immich/pull/32611) by F-Ethan, merged 2026-10-29 09:31:55 | App Store v3.4.2, release v3.4.2; F-Droid 3.4.2 (3040299), built from [b6b4b80df1](https://github.com/immich-app/immich/commit/b6b4b80df113656bfa4872cab31c7319e89438a9) | FULL | **SHIPPED** shipped | held (from 2026-12-12 07:35:25) |

- **claim_0**: INELIGIBLE: The change only partly does what the issue asked. PR #32213 by santoshakil (fix(mobile): stop long images squishing on android), merged 2026-10-08 17:10:41 UTC. F-Droid: 3.4.2 (3040299) built from b6b4b80df113. Model: PARTIAL, The change fixes the squishing on Android for the tested/common case by capping long images, but it is still a workaround that may fail on devices with lower GPU limits and does not fully solve the un
- **claim_1**: SHIPPED: Closed by a change that delivers it, in every store named. PR #32159 by devyourown (fix(mobile): format year filter chip without thousands separator), merged 2026-10-08 10:33:38 UTC. In release v3.4.2. App Store: v3.4.2 since 2026-11-19. F-Droid: 3.4.2 (3040299) built from b6b4b80df113. Model: FULL, The change directly fixes the mobile year-only date range chip by preventing thousands separators in the year formatting and adds a test verifying the correct output. **Disputed** at 2026-12-05T00:27:30 UTC: read again, DISMISSED (still shipped); the stake, 0.05 GEN, joined the author's payment. Confirmed at 2026-12-06T14:19:20 UTC: issue still closed, App Store v3.4.2, F-Droid 3.4.2; wallet in devyourown's GitHub bio: none yet.
- **claim_2**: UNCLEAR: F-Droid built the change but does not offer it yet. PR #14481 by strider-dunadan ([android] Fix place page hidden over the map in fullscreen mode), merged 2026-12-01 22:25:07 UTC. F-Droid: 2026.11.11-39-FDroid (26111139) built from 5c0c5ec0a706.
- **claim_3**: SHIPPED: Closed by a change that delivers it, in every store named. PR #32611 by F-Ethan (fix(mobile): ocr delete by asset), merged 2026-10-29 09:31:55 UTC. In release v3.4.2. App Store: v3.4.2 since 2026-11-19. F-Droid: 3.4.2 (3040299) built from b6b4b80df113. Model: FULL, The change fixes the mobile sync deletion logic so cached OCR rows are removed by asset ID before updated OCR is applied, directly addressing the overlapping stale OCR text bug.

### Steps

| UTC | Step | Result | Transactions |
|---|---|---|---|
| 2026-12-05 00:22 | funder deposits 1.6 GEN | ok | [0x243262df…](https://scan.bradbury.genlayer.com/tx/0x243262df96f1974a0cf2bd7c94de7d04b4ea8f2e80f5cec6ff984bbf2ac2a034) ACCEPTED [RETURN/RETURN/RETURN/RETURN/RETURN] |
| 2026-12-05 00:22 | refused: Immich's repo with Organic Maps' F-Droid package | refused | [0xf4e209f9…](https://scan.bradbury.genlayer.com/tx/0xf4e209f97c5c7ba9ab08b965c7b8d9fa49c336f318e9d8fec677729e78ad9837) ACCEPTED [ERROR/ERROR/ERROR/ERROR/ERROR] |
| 2026-12-05 00:23 | open: Immich #31690, Android only | bounty_0 | [0x8ca8977a…](https://scan.bradbury.genlayer.com/tx/0x8ca8977acae0b189dacee435b9d7adc0eda927aaa5a5597e0ffa8f4e1e4c5e57) ACCEPTED [RETURN/RETURN/RETURN/RETURN/RETURN] |
| 2026-12-05 00:23 | open: Immich #32040, both stores | bounty_1 | [0x5f4fda41…](https://scan.bradbury.genlayer.com/tx/0x5f4fda419c6641c964c3aecc2c03a785ec26ee33019bb5ccff9e5d8511998066) ACCEPTED [RETURN/RETURN/RETURN/RETURN/RETURN] |
| 2026-12-05 00:24 | open: Organic Maps #12661, Android only | bounty_2 | [0xbe553394…](https://scan.bradbury.genlayer.com/tx/0xbe55339423be87166c74856b6aa4d44b40b53156e7db6b1af2b5d77a6da75d82) ACCEPTED [RETURN/RETURN/RETURN/RETURN/RETURN] |
| 2026-12-05 00:24 | reconcile after opening | books match |  |
| 2026-12-05 00:24 | claim: Immich #31690 | INELIGIBLE partial | [0xb15ecee1…](https://scan.bradbury.genlayer.com/tx/0xb15ecee12fe6e026d78627ec4480a172a74b4e006686ea79f2d5c844467f6556) ACCEPTED [RETURN/RETURN/RETURN/RETURN/TIMEOUT] |
| 2026-12-05 00:25 | claim: Immich #32040 | SHIPPED shipped | [0xe329ff6b…](https://scan.bradbury.genlayer.com/tx/0xe329ff6b9ddd81abc426828274714d14574ebf70a95aeb14cf1b44bbbf64ae97) ACCEPTED [RETURN/RETURN/RETURN/NONDET_DISAGREE/RETURN] |
| 2026-12-05 00:26 | claim: Organic Maps #12661 | UNCLEAR fdroid_not_published | [0xa05e51fe…](https://scan.bradbury.genlayer.com/tx/0xa05e51feea6a0b9a8e899a884a4d16485f17b606f297c24482f7d111b69fa7ea) ACCEPTED [RETURN/RETURN/RETURN/RETURN/RETURN] |
| 2026-12-05 00:26 | reconcile after claims | books match |  |
| 2026-12-05 00:28 | dispute: the reviewer stakes 10% against a shipped claim | dispute SHIPPED | [0x3fc040eb…](https://scan.bradbury.genlayer.com/tx/0x3fc040eb80cb7416d8b1c6cac6b4940d90b111c77f14c4781f896d2b8e60c2f9) ACCEPTED [NONDET_DISAGREE/RETURN/RETURN/RETURN/RETURN] |
| 2026-12-05 00:28 | refused: confirming before the survival day is over | refused | [0x5fe8af0e…](https://scan.bradbury.genlayer.com/tx/0x5fe8af0e57d9c8c60d6ab240c79515239ef9087a16e74bddeec1640af0c74c43) ACCEPTED [ERROR/ERROR/ERROR/ERROR/ERROR] |
| 2026-12-05 00:28 | reconcile after the dispute | books match |  |
| 2026-12-06 14:19 | confirm: Immich #32040 |  | [0x23b54777…](https://scan.bradbury.genlayer.com/tx/0x23b54777787a75308148b012c689de50368ad704b1a96595fef49f6092812967) ACCEPTED [RETURN/RETURN/RETURN/RETURN/RETURN] |
| 2026-12-06 14:20 | funder withdraws | ok | [0xcc413f39…](https://scan.bradbury.genlayer.com/tx/0xcc413f39c9ba0d7e841dbf9a0f42386009d53c67ae1da3b37b616f77065ee081) ACCEPTED [RETURN/RETURN/RETURN/RETURN/RETURN] |
| 2026-12-06 14:20 | refused: the reviewer withdraws after losing the dispute | refused: nothing to withdraw | [0x4c30e001…](https://scan.bradbury.genlayer.com/tx/0x4c30e001a101031159edb7e0e57c8035fdb6a2b8907e5444f0def448085ff65e) ACCEPTED [ERROR/ERROR/ERROR/ERROR/ERROR] |
| 2026-12-06 14:51 | reconcile at the end | books match |  |

### Books

| After | totals() expects | Contract balance | |
|---|---|---|---|
| three bounties open | 1.6 GEN | 1.6 GEN | OK |
| shipped claims reserved | 1.6 GEN | 1.6 GEN | OK |
| after the dispute | 1.65 GEN | 1.65 GEN | OK |
| withdraw accepted, its transfer not yet sent (Bradbury sends it when the withdraw finalizes) | 1.65 GEN | 1.75 GEN | MISMATCH |
| end of run, after the withdrawals | 1.65 GEN | 1.65 GEN | OK |
