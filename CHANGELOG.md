# Changelog

All notable changes to this project are documented here. Releases and this changelog are managed by [Release Please](https://github.com/googleapis/release-please).

## [7.8.0](https://github.com/mastermunj/to-words/compare/v7.7.6...v7.8.0) (2027-01-02)


### Features

* **locales:** add en-DZ (English Algeria) locale ([#2641](https://github.com/mastermunj/to-words/issues/2641)) ([dc3a2c0](https://github.com/mastermunj/to-words/commit/dc3a2c03903e4a3f4b25068829b36ab00d3b111e))


### Bug Fixes

* **currency:** honor zero forms for fractional units and Brazilian reais ([#2646](https://github.com/mastermunj/to-words/issues/2646)) ([1b231d1](https://github.com/mastermunj/to-words/commit/1b231d1662c5be98ee61d734b50b051bde76e3f5))
* **fr:** use singular currency denominations for zero ([#2645](https://github.com/mastermunj/to-words/issues/2645)) ([0cbb721](https://github.com/mastermunj/to-words/commit/0cbb721eaab512269e84503090c02d725f5acc52))
* **ko-KR:** read decimal digits one by one ([#2648](https://github.com/mastermunj/to-words/issues/2648)) ([4cd97c5](https://github.com/mastermunj/to-words/commit/4cd97c57660a89e172c2cc1845845c305ef58d9f))
* **locales:** Algerian dinar wording for one, two and zero ([#2642](https://github.com/mastermunj/to-words/issues/2642)) ([e654af1](https://github.com/mastermunj/to-words/commit/e654af19d604afc7c71e1d038cc1b92e356afed8))
* **locales:** Arabic amounts ending in one or two ([#2643](https://github.com/mastermunj/to-words/issues/2643)) ([dc4402b](https://github.com/mastermunj/to-words/commit/dc4402bef978263e03caeed93c653a8cb565084e))
* **locales:** read Thai and Indonesian decimal digits individually ([#2649](https://github.com/mastermunj/to-words/issues/2649)) ([b82f4d7](https://github.com/mastermunj/to-words/commit/b82f4d797bd083cf6f497cedc4c5d23d21205484))

## [7.7.6](https://github.com/mastermunj/to-words/compare/v7.7.5...v7.7.6) (2026-12-31)


### Bug Fixes

* **as-IN:** correct Assamese hundreds and compound ordinals ([#2628](https://github.com/mastermunj/to-words/issues/2628)) ([8c6e13b](https://github.com/mastermunj/to-words/commit/8c6e13b10ef23d345f8f62e1d7a225e53954ca6e))
* **bn:** correct compound ordinals and the Indian rupee symbol ([#2627](https://github.com/mastermunj/to-words/issues/2627)) ([905a9aa](https://github.com/mastermunj/to-words/commit/905a9aaf55072ec85c4011e5f4abfb7e13844255))
* correct Italian and French large-scale ordinals ([#2621](https://github.com/mastermunj/to-words/issues/2621)) ([b6c59c0](https://github.com/mastermunj/to-words/commit/b6c59c05ed696cadcf8c33f235e12d59110e5f31))
* disambiguate Swahili and Igbo numbers and add locale audits ([#2622](https://github.com/mastermunj/to-words/issues/2622)) ([ddb9e11](https://github.com/mastermunj/to-words/commit/ddb9e1154091883c8d102915c5d301525202af55))
* **docs:** distinguish grouped digits from the playground locale default ([#2638](https://github.com/mastermunj/to-words/issues/2638)) ([1e5297a](https://github.com/mastermunj/to-words/commit/1e5297a906c9f4f1d4a43c71deebacd347e2fe13))
* **fa-IR:** respect custom currency units and precision ([#2637](https://github.com/mastermunj/to-words/issues/2637)) ([ea27625](https://github.com/mastermunj/to-words/commit/ea276251ef98c44d6c140ecb8b734cfeabb63347))
* **fa-IR:** use یکم instead of اول in compound ordinals (بیست و یکم) ([#2619](https://github.com/mastermunj/to-words/issues/2619)) ([1e49298](https://github.com/mastermunj/to-words/commit/1e49298dc8e46e7dfa4ded565adbbdfe2b049413))
* **fi-FI:** write compound numbers as one word (Kolmekymmentäviisi) ([#2609](https://github.com/mastermunj/to-words/issues/2609)) ([ec49744](https://github.com/mastermunj/to-words/commit/ec49744a03aa0f148ea8f859a381d973ab86ae14))
* **fr:** drop "Un" from the ordinals of a million, a billion and a trillion ([#2618](https://github.com/mastermunj/to-words/issues/2618)) ([4f98f99](https://github.com/mastermunj/to-words/commit/4f98f9981ea7f6e9b48d90ef48042862586dae6b))
* **gu-IN:** use પૈસો for one paisa in Gujarati currency amounts ([#2626](https://github.com/mastermunj/to-words/issues/2626)) ([947c136](https://github.com/mastermunj/to-words/commit/947c1366c6555a3beaeedfc05ec0171d64f1f19c))
* **hi-IN:** correct the spelling of 51 (इक्यावन) ([#2623](https://github.com/mastermunj/to-words/issues/2623)) ([3b7107f](https://github.com/mastermunj/to-words/commit/3b7107f749d105cbed55cb50c0de07ad2fb3e928))
* **hi-IN:** standardize number spellings and correct compound ordinals ([#2624](https://github.com/mastermunj/to-words/issues/2624)) ([7c952a4](https://github.com/mastermunj/to-words/commit/7c952a4d48b73a910bb468f07834642ad1bb248a))
* **hu-HU:** write compound numbers as one word, with hyphens above 2000 (Kétezer-Egy) ([#2610](https://github.com/mastermunj/to-words/issues/2610)) ([7415692](https://github.com/mastermunj/to-words/commit/741569252120e009803f9c29c9db28d531ea41f8))
* **kn-IN:** correct Kannada ordinals for zero, compound numbers and crores ([#2631](https://github.com/mastermunj/to-words/issues/2631)) ([4431d31](https://github.com/mastermunj/to-words/commit/4431d310cd17d993eeb4cbf91ce8ef6b8bc55b21))
* **ml-IN:** correct Malayalam currency wording and ordinals ending in 900 ([#2632](https://github.com/mastermunj/to-words/issues/2632)) ([62c4dfd](https://github.com/mastermunj/to-words/commit/62c4dfdf5b1d16bb9df6b25aefacd7e33616a5b6))
* **mr-IN:** correct Marathi cardinal and ordinal spellings ([#2625](https://github.com/mastermunj/to-words/issues/2625)) ([ac4aae7](https://github.com/mastermunj/to-words/commit/ac4aae7e875091573f613100ec957d6183d9af25))
* **nl:** keep "een" inside a multiplier in ordinals (Honderdeenduizendste) ([#2613](https://github.com/mastermunj/to-words/issues/2613)) ([00edd8f](https://github.com/mastermunj/to-words/commit/00edd8f08da5b9fadd9c36befe653832689a56f5))
* omit Minus for negative currency amounts that round to zero ([#2611](https://github.com/mastermunj/to-words/issues/2611)) ([2609063](https://github.com/mastermunj/to-words/commit/2609063b069a16829813dad5844e518808221f13))
* omit the minus sign when ignoreDecimal truncates a number to zero ([#2635](https://github.com/mastermunj/to-words/issues/2635)) ([f83e6df](https://github.com/mastermunj/to-words/commit/f83e6df4c0f35aa1b4721e11791c56197b30503b))
* **or-IN:** correct Odia hundred forms and compound ordinals ([#2629](https://github.com/mastermunj/to-words/issues/2629)) ([d839157](https://github.com/mastermunj/to-words/commit/d839157e1891a09337d3b17525f29a26b5dde5b1))
* **pa-IN:** correct Punjabi number spellings and ordinal forms ([#2630](https://github.com/mastermunj/to-words/issues/2630)) ([b8d240d](https://github.com/mastermunj/to-words/commit/b8d240dc5f3edf9313f21f292f4b1968013eb502))
* parse hexadecimal inputs containing e or E as integers ([#2636](https://github.com/mastermunj/to-words/issues/2636)) ([6bf1374](https://github.com/mastermunj/to-words/commit/6bf1374c4ea4a9933d231a74d1c9552c41c7f1b0))
* **ta-IN:** correct Tamil number forms, ordinals and currency ([#2633](https://github.com/mastermunj/to-words/issues/2633)) ([0b78bff](https://github.com/mastermunj/to-words/commit/0b78bffedf7390f637b8746d8f91aebbc11394e1))
* **te-IN:** correct Telugu ordinals, negative numbers and decimal readings ([#2634](https://github.com/mastermunj/to-words/issues/2634)) ([78092f2](https://github.com/mastermunj/to-words/commit/78092f2f5c73c7aebc7753022318ce675eb9743d))
* use the locale digit style when a fraction has no denominator mapping ([#2639](https://github.com/mastermunj/to-words/issues/2639)) ([a29cd47](https://github.com/mastermunj/to-words/commit/a29cd479e656655636578db647a3627baa3ea922))

## [7.7.5](https://github.com/mastermunj/to-words/compare/v7.7.4...v7.7.5) (2026-12-22)


### Bug Fixes

* **ml-IN:** keep the multiplier in ordinals of round thousands ([#2603](https://github.com/mastermunj/to-words/issues/2603)) ([e926d8c](https://github.com/mastermunj/to-words/commit/e926d8c3cc6359630c7eaa1c3c5365489d8ed9ad))

## [7.7.4](https://github.com/mastermunj/to-words/compare/v7.7.3...v7.7.4) (2026-12-21)


### Bug Fixes

* refine npm keywords and document zero currency behavior ([#2601](https://github.com/mastermunj/to-words/issues/2601)) ([0bc0992](https://github.com/mastermunj/to-words/commit/0bc0992aa4e55cd458a9c1d8b06a025cf4cdbacd))

## [7.7.3](https://github.com/mastermunj/to-words/compare/v7.7.2...v7.7.3) (2026-12-19)


### Bug Fixes

* expand npm search keywords and improve invoice and migration guides ([#2594](https://github.com/mastermunj/to-words/issues/2594)) ([81dfa93](https://github.com/mastermunj/to-words/commit/81dfa93d76a4982f90fcd44da095d82ce2e6d448))

## [7.7.2](https://github.com/mastermunj/to-words/compare/v7.7.1...v7.7.2) (2026-12-18)


### Bug Fixes

* patch Vite for VitePress and simplify CI and pre-commit checks ([#2592](https://github.com/mastermunj/to-words/issues/2592)) ([703993d](https://github.com/mastermunj/to-words/commit/703993d727b9ff14a30a7710d788e6363cf6f804))

## [7.7.1](https://github.com/mastermunj/to-words/compare/v7.7.0...v7.7.1) (2026-12-17)


### Bug Fixes

* **docs:** clarify toCurrency behavior and refresh the README ([#2591](https://github.com/mastermunj/to-words/issues/2591)) ([33b9155](https://github.com/mastermunj/to-words/commit/33b9155b48e286944c5f84b7515a5523003c5aed))


### Documentation

* redesign the site and add interactive conversion tools ([#2589](https://github.com/mastermunj/to-words/issues/2589)) ([3e73992](https://github.com/mastermunj/to-words/commit/3e7399267d6dc069021894882c47a9d08b7a2d71))

## [7.7.0](https://github.com/mastermunj/to-words/compare/v7.6.0...v7.7.0) (2026-12-11)


### Features

* add Basque (eu-ES) locale ([#2571](https://github.com/mastermunj/to-words/issues/2571)) ([3cf45d8](https://github.com/mastermunj/to-words/commit/3cf45d88eb00ed0e76a406d0dec964ed29f3fa77))


### Bug Fixes

* correct scale inflection, ordinal gender, and CLI parsing ([010a653](https://github.com/mastermunj/to-words/commit/010a6530840d771f7af03bc9d0d9f77f8e2141e9))
* **he-IL:** correct masculine and feminine ordinals from 1 to 10 ([#2579](https://github.com/mastermunj/to-words/issues/2579)) ([f42bb20](https://github.com/mastermunj/to-words/commit/f42bb20b22e59e63373a0e86e7a80466b974c3c0))
* **ro-RO:** support feminine ordinals and correct scale connectors ([db80ff0](https://github.com/mastermunj/to-words/commit/db80ff098b1496fab6dfa8cf2db2345ca9effa7c))


### Documentation

* **eu-ES:** clarify eta in Basque number words ([#2581](https://github.com/mastermunj/to-words/issues/2581)) ([c324362](https://github.com/mastermunj/to-words/commit/c3243620c13dbf1e0787e9f2a1c9ffe3eaa61d1b))

## [7.6.0](https://github.com/mastermunj/to-words/compare/v7.5.1...v7.6.0) (2026-12-10)


### Features

* **currency:** add includeZeroFractional 'always' ([0a24406](https://github.com/mastermunj/to-words/commit/0a24406e0d5ad97725de0589175d5da3243411b6))


### Bug Fixes

* **ca-ES:** join tens and units with a hyphen (Trenta-Dos) ([0f19ae5](https://github.com/mastermunj/to-words/commit/0f19ae57c13eec8c0827c565fce1e62be3295171))
* **ca-ES:** restrict the new ordinal gender rules to Catalan ([cb03b21](https://github.com/mastermunj/to-words/commit/cb03b211533399ec65a36d86ee93e07e97b01bbb))
* **ca-ES:** return the feminine ordinal (Vint-I-Dosena), not the cardinal ([bc95171](https://github.com/mastermunj/to-words/commit/bc9517163f831b4dc26ce68ebd08c774db297990))


### Documentation

* clarify zero fractional currency behavior ([d60a2c9](https://github.com/mastermunj/to-words/commit/d60a2c9dce6e5beade161f899e1fcca46858a263))

## [7.5.1](https://github.com/mastermunj/to-words/compare/v7.5.0...v7.5.1) (2026-11-22)


### Bug Fixes

* **de-CH:** write ss instead of ß (Dreissig) ([0a71600](https://github.com/mastermunj/to-words/commit/0a716003b87a1fd8ee02dc69e037c3a7cea148d0))
* **de-CH:** write ss instead of ß (Dreissig) ([0368c3b](https://github.com/mastermunj/to-words/commit/0368c3b9bca85aac0d7964a1fd6c7dec0efec1f8)), closes [#2538](https://github.com/mastermunj/to-words/issues/2538)

## [7.5.0](https://github.com/mastermunj/to-words/compare/v7.4.2...v7.5.0) (2026-11-13)


### Bug Fixes

* **cjk:** write Chinese and Japanese numbers without spaces ([44d487e](https://github.com/mastermunj/to-words/commit/44d487e9d4e33e4d202b5d0f09986caf1ef8b28d))
* **cjk:** write Chinese and Japanese numbers without spaces ([79dfbd5](https://github.com/mastermunj/to-words/commit/79dfbd56c177b86f57a77b74ea9d171bde37ec4d))

## [7.4.2](https://github.com/mastermunj/to-words/compare/v7.4.1...v7.4.2) (2026-11-09)


### Bug Fixes

* **hu:** name the fillér so fractional amounts no longer end in a space ([746339f](https://github.com/mastermunj/to-words/commit/746339f7dffef8c5ea5122d5796b599bd4656e77))
* Italian one-word numbers ([#2522](https://github.com/mastermunj/to-words/issues/2522)) and currency, decimal and subunit fixes in 13 locales ([d0cc4d8](https://github.com/mastermunj/to-words/commit/d0cc4d8109a57a1a0b0f73fae2ce551d86a287b0))
* **it:** write numbers below a million as one word ([d713bb0](https://github.com/mastermunj/to-words/commit/d713bb0666ee048a5a48710ce9bef1bee8a150c7)), closes [#2522](https://github.com/mastermunj/to-words/issues/2522)
* **locales:** digit decimal styles agree the whole part in ru, uk, be, cs and sk ([746339f](https://github.com/mastermunj/to-words/commit/746339f7dffef8c5ea5122d5796b599bd4656e77))
* **locales:** join round scale amounts to the currency in it, pt and ca ([746339f](https://github.com/mastermunj/to-words/commit/746339f7dffef8c5ea5122d5796b599bd4656e77))
* **yue:** read tenths of a Hong Kong dollar as 毫 ([746339f](https://github.com/mastermunj/to-words/commit/746339f7dffef8c5ea5122d5796b599bd4656e77))

## [7.4.1](https://github.com/mastermunj/to-words/compare/v7.4.0...v7.4.1) (2026-10-24)


### Bug Fixes

* **locales:** join round French scale amounts to the currency with de ([50659ce](https://github.com/mastermunj/to-words/commit/50659ce5059cfa2205847f75255b0317c6372846))
* **locales:** join round French scale amounts to the currency with de ([789d43b](https://github.com/mastermunj/to-words/commit/789d43b9e7b8dd6946493396aabaf4109643f81d))

## [7.4.0](https://github.com/mastermunj/to-words/compare/v7.3.0...v7.4.0) (2026-10-19)


### Features

* add support for Dominican Republic locale (es-DO) and update locale counts ([8366bcf](https://github.com/mastermunj/to-words/commit/8366bcfe563474f2ab055e9166887f07a82ca34e))
* **locales:** add es-DO (Spanish Dominican Republic) locale ([909e691](https://github.com/mastermunj/to-words/commit/909e691ed0ae899709b9ee746a2c8936be7849b8))

## [7.3.0](https://github.com/mastermunj/to-words/compare/v7.2.0...v7.3.0) (2026-10-16)


### Features

* add casing, hyphenate and digit-by-digit decimal options ([d54edc0](https://github.com/mastermunj/to-words/commit/d54edc0576a632a8bac1debe2dbe257e2727b6d0))
* add casing, hyphenate and digit-by-digit decimal options ([c5a29a1](https://github.com/mastermunj/to-words/commit/c5a29a189509ceb6197f0b4d6dbd672aa61f8e77))


### Bug Fixes

* **ar:** ordinals from 100th up read the remainder first, then each larger group after بعد ([c5a29a1](https://github.com/mastermunj/to-words/commit/c5a29a189509ceb6197f0b4d6dbd672aa61f8e77))
* **th:** ถ้วน closes whole-baht amounts only, as in Excel BAHTTEXT ([c5a29a1](https://github.com/mastermunj/to-words/commit/c5a29a189509ceb6197f0b4d6dbd672aa61f8e77))
* **zh:** read tenths of a yuan as 角, a skipped 角 as 零, and 整 only without a fraction ([c5a29a1](https://github.com/mastermunj/to-words/commit/c5a29a189509ceb6197f0b4d6dbd672aa61f8e77))

## [7.2.0](https://github.com/mastermunj/to-words/compare/v7.1.0...v7.2.0) (2026-10-15)


### Features

* verify all 136 locales against independent sources ([8b75be5](https://github.com/mastermunj/to-words/commit/8b75be5c8c643f91d6f35289aa8aafb7de4e3b90))
* verify all 136 locales against independent sources ([f42d288](https://github.com/mastermunj/to-words/commit/f42d28864eee2eb7f0c1400ca5e28d681ad33458))


### Bug Fixes

* **zh:** space a lone hundred like other numbers ([0422252](https://github.com/mastermunj/to-words/commit/04222521af5e17ae5d67a8dd68948b02902136db))


### Documentation

* restructure README and refresh docs for current output ([708698a](https://github.com/mastermunj/to-words/commit/708698a0ee96e5f3587f5626a2f07f329670ad71))

## [7.1.0](https://github.com/mastermunj/to-words/compare/v7.0.0...v7.1.0) (2026-08-30)


### Features

* add Lao (lo-LA) locale ([7ec273f](https://github.com/mastermunj/to-words/commit/7ec273f34667b80e8e27373778bab5f67760c1f3))
* add Lao (lo-LA) locale ([5279b3f](https://github.com/mastermunj/to-words/commit/5279b3f2f72822dd80228e4232a2d234ac281f3b)), closes [#2443](https://github.com/mastermunj/to-words/issues/2443)

## [7.0.0](https://github.com/mastermunj/to-words/compare/v6.0.0...v7.0.0) (2026-08-28)


### ⚠ BREAKING CHANGES

* Remove the ee-EE and np-NP entry points and locale codes. Use et-EE and ne-NP instead. Conversion now defaults to strict range validation at each locale form's verified ceiling. Use rangeMode compose to retain legacy recursive composition. Public custom locale setup now validates the locale contract.

### Features

* establish v7 locale and conversion contracts ([#2441](https://github.com/mastermunj/to-words/issues/2441)) ([ca8ced6](https://github.com/mastermunj/to-words/commit/ca8ced62fcd2fb15d23d2472f0e4f16b1613343e))

## [6.0.0](https://github.com/mastermunj/to-words/compare/v5.7.0...v6.0.0) (2026-08-23)

## [6.0.0](https://github.com/mastermunj/to-words/compare/v5.7.0...v6.0.0) (2026-08-23)

### ⚠ BREAKING CHANGES

- Language-only locale tags now resolve to explicit regional defaults, including
  `en` → `en-US`, `es` → `es-ES`, `pt` → `pt-BR`, and `sw` → `sw-KE`.
- Initialized locale configurations are recursively frozen. Applications can
  inspect locale configuration, but can no longer mutate it after initialization.
- Public numeric utilities now use stricter, decimal-safe semantics for
  `toFixed()`, `isFloat()`, and `isNumberZero()`.
- The CLI now rejects unknown options, repeated locale options, and conflicting
  conversion modes.
- `LocaleManifestEntry` now requires generated numbering-system and named-range
  metadata.
- Invalid custom locale configurations that violate conversion invariants are
  now rejected.

See the [v6 migration guide](https://github.com/mastermunj/to-words/blob/main/MIGRATION.md)
for upgrade instructions.

### Features

- Add a compact locale capability manifest without loading conversion tables.
- Add public locale-contract validation for custom locale authors.
- Add generated numbering-system, grouping, named-range, and capability metadata.
- Add executable locale conformance and quality gates.
- Generate locale capability and quality documentation from shipped configuration.

### Bug Fixes

- Preserve exact large-number input and decimal precision without slowing hot paths.
- Apply decimal-safe currency rounding and preserve negative sub-unit signs.
- Correct Spanish ordinal gender behavior.
- Reset formal locale state between conversions.
- Enforce deterministic locale-table and conversion contracts.

### Performance Improvements

- Initialize per-locale functional helper instances lazily.
- Mark package modules as side-effect free for better tree-shaking.
- Reduce the full UMD bundle from 69.72 KiB to 68.46 KiB gzip.
- Add enforced gzip size budgets for the full and per-locale bundles.

### Release Quality

- Verify generated documentation, ESM and CommonJS entry points, runtime behavior,
  package contents, and bundle-size budgets before publishing.
- Preserve 100% test coverage across the complete test suite.

## [5.7.0](https://github.com/mastermunj/to-words/compare/v5.6.1...v5.7.0) (2026-08-02)

### Features

- add 3 new locale, update docs ([a37ca0a](https://github.com/mastermunj/to-words/commit/a37ca0a81999af5a80f05c2d6b88a9f0e4cc55e6))
- add 3 new locale, update docs ([51916b4](https://github.com/mastermunj/to-words/commit/51916b4e3d1a7c3a2b9c5e3d0eddfddb3ebb0eb4))

## [5.6.1](https://github.com/mastermunj/to-words/compare/v5.6.0...v5.6.1) (2026-06-11)

### Documentation

- create docs using vitepress ([8ab2efa](https://github.com/mastermunj/to-words/commit/8ab2efa935398e3ae3b873748d7c394dafcfa276))
- create docs using vitepress ([4243ac2](https://github.com/mastermunj/to-words/commit/4243ac23599f676897132ac38ecdfdbdbb47d41e))

## [5.6.0](https://github.com/mastermunj/to-words/compare/v5.5.1...v5.6.0) (2026-05-27)

### Features

- add ar-EG, ar-SD, ar-DZ, ar-IQ, ar-YE, en-IQ, fr-DZ, es-PE ([#2306](https://github.com/mastermunj/to-words/issues/2306)) ([bc0a491](https://github.com/mastermunj/to-words/commit/bc0a49199987fc5ac9da702e62693d741fd79d3b))

## [5.5.1](https://github.com/mastermunj/to-words/compare/v5.5.0...v5.5.1) (2026-05-25)

### Bug Fixes

- correct 3-decimal currency conversion for OMR ([#2304](https://github.com/mastermunj/to-words/issues/2304)) ([a64560b](https://github.com/mastermunj/to-words/commit/a64560b8f0f305d710818473f80c9d494f66d6f1))

## [5.5.0](https://github.com/mastermunj/to-words/compare/v5.4.0...v5.5.0) (2026-04-17)

### Features

- add support for spelld-out decimal ([cb2adc6](https://github.com/mastermunj/to-words/commit/cb2adc68e3af73a1544a43a783ae4e9098dc73c6))
- add support for spelld-out decimal ([01a09fa](https://github.com/mastermunj/to-words/commit/01a09fa5ca9cdfec2d711c222790697fad936ca7))

## [5.4.0](https://github.com/mastermunj/to-words/compare/v5.3.0...v5.4.0) (2026-04-03)

### Features

- add new locale ([6dec8a4](https://github.com/mastermunj/to-words/commit/6dec8a4e13893dadeedf286061200bd7f94b88a5))

## [5.3.0](https://github.com/mastermunj/to-words/compare/v5.2.1...v5.3.0) (2026-03-05)

### Features

- add support for zero fractional in currency ([#2182](https://github.com/mastermunj/to-words/issues/2182)) ([b614d06](https://github.com/mastermunj/to-words/commit/b614d06709dc10b9f1b9505f8d09526de4772bf5))

## [5.2.1](https://github.com/mastermunj/to-words/compare/v5.2.0...v5.2.1) (2026-03-04)

### Bug Fixes

- add codeowners ([ea5e648](https://github.com/mastermunj/to-words/commit/ea5e6484edf0127647692089d0a48d2cfe291ff3))

## [5.2.0](https://github.com/mastermunj/to-words/compare/v5.1.0...v5.2.0) (2026-03-04)

### Features

- add new locale, functional helpers, auto-detect ([#2177](https://github.com/mastermunj/to-words/issues/2177)) ([b17b33e](https://github.com/mastermunj/to-words/commit/b17b33ea8968478682fc9e9b1f4eb08dda125fa3))

## [5.1.0](https://github.com/mastermunj/to-words/compare/v5.0.0...v5.1.0) (2026-02-03)

### Features

- update demo with more features ([740a0e0](https://github.com/mastermunj/to-words/commit/740a0e03e3d73c7bc2c25ebdf5f5a2260fcad0aa))

## [5.0.0](https://github.com/mastermunj/to-words/compare/v4.10.0...v5.0.0) (2026-01-30)

### Features

- add bigint support ([#2150](https://github.com/mastermunj/to-words/issues/2150)) ([23e02b4](https://github.com/mastermunj/to-words/commit/23e02b4c61df63a0b5f05c088b6031c4c14ba484))
- mega update with lot of locale, performance and goodies ([#2153](https://github.com/mastermunj/to-words/issues/2153)) ([a82add8](https://github.com/mastermunj/to-words/commit/a82add8dfd3b8f50c184dc9f30c77ea5e9455b3c))

## [4.10.0](https://github.com/mastermunj/to-words/compare/v4.9.0...v4.10.0) (2026-01-07)

### Features

- add support for Morocco and Saudi Arabia locales ([4baeb3d](https://github.com/mastermunj/to-words/commit/4baeb3d5efd905e0242336065e032c4f3101bff5))

### Bug Fixes

- **tests:** fix prettier formatting for large number test entries ([de5fb86](https://github.com/mastermunj/to-words/commit/de5fb86bf9de74e2e5c2835d82bf280d8585cdbc))

## [4.9.0](https://github.com/mastermunj/to-words/compare/v4.8.0...v4.9.0) (2025-12-04)

### Features

- **locales:** add Arabic (UAE) locale with currency and number-specific forms ([d775d59](https://github.com/mastermunj/to-words/commit/d775d5911241bed4cebb8dd593f386985eb0be92))
- **ToWords:** improve pluralization logic adding support for dual and paucal forms ([c0f1fc0](https://github.com/mastermunj/to-words/commit/c0f1fc0e5efa89a396d717d8eb01bd650b0f040f))
- **types:** add support for number-specific forms and pluralization configurations ([d792ba0](https://github.com/mastermunj/to-words/commit/d792ba0b1244f33022fc644d5693a49f3a44e956))

## [4.8.0](https://github.com/mastermunj/to-words/compare/v4.7.0...v4.8.0) (2025-10-16)

## [4.7.0](https://github.com/mastermunj/to-words/compare/v4.6.0...v4.7.0) (2025-07-08)

### Features

- add Omani Rial (en-OM) ([59a6bdb](https://github.com/mastermunj/to-words/commit/59a6bdba9f04d9dacb5561e8d59ae042ec6244d0))

### Bug Fixes

- fix readme ([412dbff](https://github.com/mastermunj/to-words/commit/412dbff8b5b808ea97f8205e2c62012befbc182e))

## [4.6.0](https://github.com/mastermunj/to-words/compare/v4.5.1...v4.6.0) (2025-06-03)

### Features

- add support for singular value. Fix decimal tests ([cf838ef](https://github.com/mastermunj/to-words/commit/cf838efe5d5dd3d299b2c4b167a2b1b90ce0188f))
- fixed conflicts ([ac6fe1f](https://github.com/mastermunj/to-words/commit/ac6fe1f7099777f1d0f716a17512e9fbd246304d))
- update README.md to add Latvian locale ([d777b2d](https://github.com/mastermunj/to-words/commit/d777b2d62e88a0f1e9ae11a58061694ada7cf562))

### [4.5.1](https://github.com/mastermunj/to-words/compare/v4.5.0...v4.5.1) (2025-05-15)

### Bug Fixes

- **test:** fixed unit test to support Venezuelan Spanish language ([e9a3f79](https://github.com/mastermunj/to-words/commit/e9a3f79f091754fa33833ace6d71a697239627ee))

## [4.5.0](https://github.com/mastermunj/to-words/compare/v4.4.0...v4.5.0) (2025-04-20)

### Features

- add support for Bengali ([a39af4d](https://github.com/mastermunj/to-words/commit/a39af4db673a2903f577ef67da4d46134ac0a752))
- **locales:** add np_NP support ([232ec01](https://github.com/mastermunj/to-words/commit/232ec01f1669e754c4227c456b23852a326d8cf3))

## [4.4.0](https://github.com/mastermunj/to-words/compare/v4.3.1...v4.4.0) (2025-03-18)

### Features

- add support for Kannada ([bdd88ff](https://github.com/mastermunj/to-words/commit/bdd88ffa0282c44690f256dc41a60da181adcfbd))

### Bug Fixes

- locale class name ([a8dc67d](https://github.com/mastermunj/to-words/commit/a8dc67d33f024fa4b940ca2d4966110670331bd4))

### [4.3.1](https://github.com/mastermunj/to-words/compare/v4.3.0...v4.3.1) (2025-03-14)

## [4.3.0](https://github.com/mastermunj/to-words/compare/v4.2.0...v4.3.0) (2025-02-08)

### Features

- **locales:** add Pakistan Urdu language support ([93f4dbb](https://github.com/mastermunj/to-words/commit/93f4dbbc8f860dfcf22abd88acf3e2b0aa6dd6e4))

## [4.2.0](https://github.com/mastermunj/to-words/compare/v4.1.0...v4.2.0) (2024-12-11)

### Features

- added es-AR format support ([5f5ffb6](https://github.com/mastermunj/to-words/commit/5f5ffb659bcc504d6f69357bfcb5ae90c5da7777))
- added files and readme updated ([c3c02f5](https://github.com/mastermunj/to-words/commit/c3c02f573744bbf84721cc2297211f8a86e1fcbc))
- Argentinian currency added ([d28e351](https://github.com/mastermunj/to-words/commit/d28e35165413f91bd3f9bb976baca1aad9b4fe8e))

### Bug Fixes

- **pre-commit:** added again text ([85bdf0b](https://github.com/mastermunj/to-words/commit/85bdf0bb21de604d98f7779512ea1e24810de214))

## [4.1.0](https://github.com/mastermunj/to-words/compare/v4.0.1...v4.1.0) (2024-07-17)

### Features

- expose locales in an iterable capacity ([cb7b8cf](https://github.com/mastermunj/to-words/commit/cb7b8cfed2b9d728eb08383bfcd79f2332825a4a))
- **locales:** spanish support added ([20b7aa6](https://github.com/mastermunj/to-words/commit/20b7aa6c0f11480d314c0a1933aaed0635387d23))

### Bug Fixes

- add optional trailing variant to exactWordsMapping ([44fd000](https://github.com/mastermunj/to-words/commit/44fd000f193f0b9ac5409cbeaf453c026261c66e))
- annotate types of test macro entries properly ([37c7768](https://github.com/mastermunj/to-words/commit/37c7768a8e2194fdbfb3dbc6398c5964d0c9b404))
- use singular field of `CurrencyOptions` ([566ae94](https://github.com/mastermunj/to-words/commit/566ae94c7cb6e2a03daa11693fdddafdb3057963))

### [4.0.1](https://github.com/mastermunj/to-words/compare/v4.0.0...v4.0.1) (2024-03-12)

### Bug Fixes

- build the package ([2b006be](https://github.com/mastermunj/to-words/commit/2b006be43a8ab40ed87499ea2dc48d17143757a1))

## [4.0.0](https://github.com/mastermunj/to-words/compare/v3.7.0...v4.0.0) (2023-12-21)

## [3.7.0](https://github.com/mastermunj/to-words/compare/v3.6.1...v3.7.0) (2023-11-28)

### Features

- **locale:** add fr-BE support ([85de6d0](https://github.com/mastermunj/to-words/commit/85de6d0ae86f775205d99b01010b06e86f54489d))

### [3.6.1](https://github.com/mastermunj/to-words/compare/v3.6.0...v3.6.1) (2023-06-27)

### Bug Fixes

- Added PH entry ([e26d507](https://github.com/mastermunj/to-words/commit/e26d507cb9ef5f43dfc00d0b2ce094f0bad209b7))
- **impl:** include file ([004fe95](https://github.com/mastermunj/to-words/commit/004fe95ffd9ea0e34a26f92b8a21124541f02cdf))

## [3.6.0](https://github.com/mastermunj/to-words/compare/v3.5.1...v3.6.0) (2023-06-19)

### Features

- add support for only text to be in front of number words ([e96ca2f](https://github.com/mastermunj/to-words/commit/e96ca2fcd80f2366723b7ad43f8ecc8c046355c9))
- **locale:** add estonian (ee-EE) language support ([df44a3f](https://github.com/mastermunj/to-words/commit/df44a3f4d456edd83363393524a8a4e01e21bfef))

### [3.5.1](https://github.com/mastermunj/to-words/compare/v3.5.0...v3.5.1) (2023-04-24)

## [3.5.0](https://github.com/mastermunj/to-words/compare/v3.4.0...v3.5.0) (2023-02-27)

### Features

- **locale:** add support for en-NP locale ([c66759a](https://github.com/mastermunj/to-words/commit/c66759a0ffdc8411cdaec5c8dcfcf382cb90fa27))

## [3.4.0](https://github.com/mastermunj/to-words/compare/v3.3.2...v3.4.0) (2023-01-17)

### Features

- **locale:** add support to pt-BR locale ([b4061ef](https://github.com/mastermunj/to-words/commit/b4061ef0f55091e2fcea2834e893f1c14c860ce4))

### [3.3.2](https://github.com/mastermunj/to-words/compare/v3.3.1...v3.3.2) (2022-12-16)

### [3.3.1](https://github.com/mastermunj/to-words/compare/v3.3.0...v3.3.1) (2022-11-10)

### Bug Fixes

- add dist ([ca7e4c9](https://github.com/mastermunj/to-words/commit/ca7e4c915cb6b393e50b941f6fd3a5cfd1186463))

## [3.3.0](https://github.com/mastermunj/to-words/compare/v3.2.0...v3.3.0) (2022-08-02)

### Features

- allow overriding currency details per conversion ([380831e](https://github.com/mastermunj/to-words/commit/380831e7e8e07e7537db0351fba1906e328e2ee8))

## [3.2.0](https://github.com/mastermunj/to-words/compare/v3.1.1...v3.2.0) (2022-04-16)

### Features

- **language:** added support for dutch nl-SR language and currency ([#805](https://github.com/mastermunj/to-words/issues/805)) ([4ac84c3](https://github.com/mastermunj/to-words/commit/4ac84c3c53093838b8787c0f3d1749c127204d9f))

### [3.1.1](https://github.com/mastermunj/to-words/compare/v3.1.0...v3.1.1) (2022-03-28)

### Bug Fixes

- add includes of ignore one for words ([a289892](https://github.com/mastermunj/to-words/commit/a2898923e96a7dfbbde8518d6d794014bb81ba88))
- generate build ([6d08e8a](https://github.com/mastermunj/to-words/commit/6d08e8aaee3e55cbbab211894a87722254a7fe50))

## [3.1.0](https://github.com/mastermunj/to-words/compare/v3.0.3...v3.1.0) (2022-02-09)

### Features

- **GB:** added tests for GB support ([b9f488f](https://github.com/mastermunj/to-words/commit/b9f488f6fd787666c3f164db834763d76cdbca09))

### [3.0.3](https://github.com/mastermunj/to-words/compare/v3.0.2...v3.0.3) (2022-01-06)

### Bug Fixes

- remove deepsource config ([0ae7a59](https://github.com/mastermunj/to-words/commit/0ae7a59cd2058225eae44dabb4031737ba47de79))

### [3.0.2](https://github.com/mastermunj/to-words/compare/v3.0.1...v3.0.2) (2021-11-24)

### [3.0.1](https://github.com/mastermunj/to-words/compare/v3.0.0...v3.0.1) (2021-10-23)

## [3.0.0](https://github.com/mastermunj/to-words/compare/v2.5.0...v3.0.0) (2021-09-14)

### Features

- refactor and add new languages ([#526](https://github.com/mastermunj/to-words/issues/526)) ([0dc9c10](https://github.com/mastermunj/to-words/commit/0dc9c10d457982ea190fb127bb698f5307b23ffe))

## [3.0.0-alpha.0](https://github.com/mastermunj/to-words/compare/v2.5.0...v3.0.0-alpha.0) (2021-09-04)

### Features

- refactor and new languages ([ec68e6c](https://github.com/mastermunj/to-words/commit/ec68e6c35a1d9d2ad68a6dd741cb71682681ed79))

### Bug Fixes

- remove default class export to keep import syntax same ([bc15df6](https://github.com/mastermunj/to-words/commit/bc15df67836750a010531281f39ff21d5e79773c))
- resolve rebase issue ([2d175f2](https://github.com/mastermunj/to-words/commit/2d175f2d6f8a9f088ed1679817ee29298164bed1))

## [2.5.0](https://github.com/mastermunj/to-words/compare/v2.4.0...v2.5.0) (2021-08-24)

## [2.4.0](https://github.com/mastermunj/to-words/compare/v2.3.2...v2.4.0) (2021-08-06)

### Features

- support added for french (fr-FR) ([#512](https://github.com/mastermunj/to-words/issues/512)) ([ae19f85](https://github.com/mastermunj/to-words/commit/ae19f850f6a37f36cd12267ee2177adc8510e098))

### [2.3.2](https://github.com/mastermunj/to-words/compare/v2.3.1...v2.3.2) (2021-05-24)

### [2.3.1](https://github.com/mastermunj/to-words/compare/v2.3.0...v2.3.1) (2020-12-08)

### Bug Fixes

- change MMK to follow US numeral systems ([#265](https://github.com/mastermunj/to-words/issues/265)) ([a37d6f6](https://github.com/mastermunj/to-words/commit/a37d6f6f6012d6abb1627d6fdacb34f5dd62ecc8))

## [2.3.0](https://github.com/mastermunj/to-words/compare/v2.2.5...v2.3.0) (2020-11-20)

### Features

- add support for en-MM ([b48eade](https://github.com/mastermunj/to-words/commit/b48eade05b0b0272443ecf89acf6004c0d3f18aa))

### [2.2.5](https://github.com/mastermunj/to-words/compare/v2.2.4...v2.2.5) (2020-11-08)

### [2.2.4](https://github.com/mastermunj/to-words/compare/v2.2.3...v2.2.4) (2020-11-08)

### [2.2.3](https://github.com/mastermunj/to-words/compare/v2.2.2...v2.2.3) (2020-09-25)

### [2.2.2](https://github.com/mastermunj/to-words/compare/v2.2.1...v2.2.2) (2020-09-22)

### [2.2.1](https://github.com/mastermunj/to-words/compare/v2.2.0...v2.2.1) (2020-06-20)

### Bug Fixes

- build & add code for en-MU ([6e01b2b](https://github.com/mastermunj/to-words/commit/6e01b2b0b1bbb04ff94e9f82daad723f03628100))

## [2.2.0](https://github.com/mastermunj/to-words/compare/v2.1.1...v2.2.0) (2020-06-20)

### Features

- add Mauritius English locale ([cead7b4](https://github.com/mastermunj/to-words/commit/cead7b42b106c06404f8c7ef21f28262f353aa66))

### [2.1.1](https://github.com/mastermunj/to-words/compare/v2.1.0...v2.1.1) (2020-05-01)

### Bug Fixes

- add build files ([3c7b7e8](https://github.com/mastermunj/to-words/commit/3c7b7e8f0fe7a3f08dc853a93f7ee5210d1b1f61))

## [2.1.0](https://github.com/mastermunj/to-words/compare/v2.0.3...v2.1.0) (2020-05-01)

### Features

- improve .gitignore ([2e406d9](https://github.com/mastermunj/to-words/commit/2e406d90ced857b9c73cbff98c810172c26e9dd4))

### [2.0.3](https://github.com/mastermunj/to-words/compare/v2.0.2...v2.0.3) (2020-04-25)

### [2.0.2](https://github.com/mastermunj/to-words/compare/v2.0.1...v2.0.2) (2020-04-24)

### Bug Fixes

- lint rules ([74bfb9c](https://github.com/mastermunj/to-words/commit/74bfb9c8b91eda02dbcde9596b61d9de67737355))

### [2.0.1](https://github.com/mastermunj/to-words/compare/v2.0.0...v2.0.1) (2020-04-23)

## 2.0.0 (2020-04-23)

### ⚠ BREAKING CHANGES

- Rewrote the core into Typescript.

feat: added options ignoreDecimal, ignoreZeroCurrency

feat: added provision for i18n, currently supports en-IN (default) and en-US

fix: wrong conversion of fractional unit beginning with zero

docs: updated README

test: added unit tests with jest

### Bug Fixes

- fixed isValidNumber ([3224609](https://github.com/mastermunj/to-words/commit/3224609c6a09fa0ec66df0abe5daf43754389187))

- Rewrite in TypeScript with enahcements ([9617f26](https://github.com/mastermunj/to-words/commit/9617f261b8ba48bcedd3f72391776feebe7800df))

---
