# ShipBounty v2: live runs

Demo bounties funded by test wallets with test GEN, not offers to these developers. The issues, changes, App Store
versions and F-Droid builds are real and were read by the validators at the times shown. Rendered by
`scripts/reproduction-v2.mjs` from the JSON each run writes.

## GenLayer Studio

Contract [`0x7B327c09C4A75D0ca9a3a891AB26c2C6c99BaAF0`](https://explorer-studio.genlayer.com/address/0x7B327c09C4A75D0ca9a3a891AB26c2C6c99BaAF0) · `scripts/demo-v2.mjs` · accounts: funder `0x97503C29Af925a731129806193aE36054742E3E9`, backer `0xe1F92a0027A27128D50b5ED8671920DdBfD94739`, scout `0x5c30cB80106cf3611cCe210e83655b560aF762E1`, reviewer `0x8B46Bc5Df92cF9C40acDE6Eff10E3849C5501f31`

### Bounties

| Bounty | Issue (real) | App | Stores | Retroactive | State |
|---|---|---|---|---|---|


### Claims

| Claim | Change | Shipping version read | Model | Ruling | State |
|---|---|---|---|---|---|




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

### Books

| After | totals() expects | Contract balance | |
|---|---|---|---|
| four bounties open | 3.5 GEN | 3.5 GEN | OK |

## Bradbury testnet (Phase 3)

Contract [`0x1708570edd72debfE8cD45e2361eFE1F6eb0eb29`](https://scan.bradbury.genlayer.com/address/0x1708570edd72debfE8cD45e2361eFE1F6eb0eb29) · `scripts/demo-bradbury.mjs` · accounts: funder `0x8A52cD7EE73EA27BFA45BD908607860a24E661F8`, scout `0x1cfF3f6F0E1aeA4665D1E133372171637e6f0Fc2`, reviewer `0x463Dc91Ce7fFDDade35866d89E0a4EbA410f62d6`

### Bounties

| Bounty | Issue (real) | App | Stores | Retroactive | State |
|---|---|---|---|---|---|


### Claims

| Claim | Change | Shipping version read | Model | Ruling | State |
|---|---|---|---|---|---|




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

### Books

| After | totals() expects | Contract balance | |
|---|---|---|---|
| three bounties open | 1.6 GEN | 1.6 GEN | OK |
