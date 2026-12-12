## [2.2.1](https://github.com/pengzhanbo/rspack-plugin-mock/compare/v2.2.0...v2.2.1) (2026-12-12)

### Bug Fixes

- don't pass `watch` to `rspack()` in createCompiler ([#18](https://github.com/pengzhanbo/rspack-plugin-mock/issues/18)) ([d3972eb](https://github.com/pengzhanbo/rspack-plugin-mock/commit/d3972eb988f1c6b352891c12865860cb20d8f528))

### Features

- enhance error handling ([b9fb9a3](https://github.com/pengzhanbo/rspack-plugin-mock/commit/b9fb9a34311c63c1903392dbc9f35f2a06e44f31))

# [2.2.0](https://github.com/pengzhanbo/rspack-plugin-mock/compare/v2.1.0...v2.2.0) (2026-08-10)

### Bug Fixes

- fix incorrectly merge req.headers data into request ([b2480fb](https://github.com/pengzhanbo/rspack-plugin-mock/commit/b2480fb2b1c18e7b3dd6fc5721ae851ea40d048a))
- fix path filter ([4aa7fc9](https://github.com/pengzhanbo/rspack-plugin-mock/commit/4aa7fc9e1fe1e3b8dab8beb2f7d7bc66405d66d9))

### Features

- remove `is-core-module`,migrate to `isBuiltin` ([2d37183](https://github.com/pengzhanbo/rspack-plugin-mock/commit/2d371835850f3dacb58ab4dfae9f84aa7bec8ff2))
- upgrade `cookies` ([180ab52](https://github.com/pengzhanbo/rspack-plugin-mock/commit/180ab52347184d8351df3f501d29678ead3e56ac))

# [2.1.0](https://github.com/pengzhanbo/rspack-plugin-mock/compare/v2.0.0...v2.1.0) (2026-05-05)

### Features

- align all features of `vite-plugin-mock-dev-server` ([cf1fdec](https://github.com/pengzhanbo/rspack-plugin-mock/commit/cf1fdec4e07b7af8e994cae971094fd90639b0de))

# [2.0.0](https://github.com/pengzhanbo/rspack-plugin-mock/compare/v1.3.0...v2.0.0) (2026-05-03)

### Features

- [rsbuild] support mock service in preview mode ([f7cc61d](https://github.com/pengzhanbo/rspack-plugin-mock/commit/f7cc61d9ffbd46228c7a306e36432f5cbe8e0292))
- adapt rspack&rsbuild 2.0 ([1344068](https://github.com/pengzhanbo/rspack-plugin-mock/commit/134406865708a361179c72c0c2d5ee969a6b3f44))

### Performance Improvements

- update deps to latest ([64068ef](https://github.com/pengzhanbo/rspack-plugin-mock/commit/64068ef9d57848ce725b72fca035170c3fcd391e))

# [1.3.0](https://github.com/pengzhanbo/rspack-plugin-mock/compare/v1.2.0...v1.3.0) (2025-12-25)

### Performance Improvements

- update deps to latest ([38cc1c6](https://github.com/pengzhanbo/rspack-plugin-mock/commit/38cc1c6f321dcf74afa2e07af8f3989f09b09831))

# [1.2.0](https://github.com/pengzhanbo/rspack-plugin-mock/compare/v1.1.0...v1.2.0) (2025-07-03)

### Features

- upgrade `formidable` to `3.5.4`, close [#13](https://github.com/pengzhanbo/rspack-plugin-mock/issues/13) ([937ec26](https://github.com/pengzhanbo/rspack-plugin-mock/commit/937ec2673ef7d2b87abba0a270078fc36d7075de))

### Performance Improvements

- update deps to latest ([38182b8](https://github.com/pengzhanbo/rspack-plugin-mock/commit/38182b89ea4edb3c79e6f7c8121c85cfd4e760d1))
- update deps to latest ([2885c4e](https://github.com/pengzhanbo/rspack-plugin-mock/commit/2885c4ee9668945e161261b6ee604ac01e9b7000))

# [1.1.0](https://github.com/pengzhanbo/rspack-plugin-mock/compare/v1.0.1...v1.1.0) (2025-04-15)

### Performance Improvements

- update deps to latest ([2435b6d](https://github.com/pengzhanbo/rspack-plugin-mock/commit/2435b6d2855a1da6935330f334331e673310bea9))

## [1.0.1](https://github.com/pengzhanbo/rspack-plugin-mock/compare/v1.0.0...v1.0.1) (2024-12-18)

### Features

- lock `path-to-regexp` version to `6.3.0` ([0630b6e](https://github.com/pengzhanbo/rspack-plugin-mock/commit/0630b6e1ac74fadf75a370022ad0f879b4e61643))

# [1.0.0](https://github.com/pengzhanbo/rspack-plugin-mock/compare/v0.5.0...v1.0.0) (2024-12-12)

### Bug Fixes

- rename `isObject` to `isPlainObject`, close [#7](https://github.com/pengzhanbo/rspack-plugin-mock/issues/7) ([25a2aa8](https://github.com/pengzhanbo/rspack-plugin-mock/commit/25a2aa859c4ea76715f72227668a5d15929035f5))

### Features

- add `Server-Sent Events` mock support ([161cafa](https://github.com/pengzhanbo/rspack-plugin-mock/commit/161cafa9b4421cc5155c6ba5ef24fd361cb95b89))

### Performance Improvements

- update deps to latest ([485d3a2](https://github.com/pengzhanbo/rspack-plugin-mock/commit/485d3a24129827a06a024ba83e2ca41d6deebcfa))

# [0.5.0](https://github.com/pengzhanbo/rspack-plugin-mock/compare/v0.4.1...v0.5.0) (2024-11-12)

### Features

- improve types exports, close [#6](https://github.com/pengzhanbo/rspack-plugin-mock/issues/6) ([d2ad9d1](https://github.com/pengzhanbo/rspack-plugin-mock/commit/d2ad9d1b560c31353ccdd3c785e7f2f0bc4a54ee))

### Performance Improvements

- update deps to latest ([a1aa37f](https://github.com/pengzhanbo/rspack-plugin-mock/commit/a1aa37f44a7e8c45007e56b1cc429ddf827db6a2))

## [0.4.1](https://github.com/pengzhanbo/rspack-plugin-mock/compare/v0.4.0...v0.4.1) (2024-10-16)

### Bug Fixes

- fix the ineffective `prefix`, close [#4](https://github.com/pengzhanbo/rspack-plugin-mock/issues/4) ([292275c](https://github.com/pengzhanbo/rspack-plugin-mock/commit/292275cb1403de8075ea4bbb213b05c8f95c8285))

### Performance Improvements

- update deps to latest ([28d7408](https://github.com/pengzhanbo/rspack-plugin-mock/commit/28d74082414b3600f819cb51e18a61476297aa35))

# [0.4.0](https://github.com/pengzhanbo/rspack-plugin-mock/compare/v0.3.4...v0.4.0) (2024-09-07)

### Bug Fixes

- incorrect resolve `alias` ([06e05d9](https://github.com/pengzhanbo/rspack-plugin-mock/commit/06e05d9d8cab4ec4766659c8bb04b0d3d738065d))

### Features

- add `defineMockData` ([ca3126d](https://github.com/pengzhanbo/rspack-plugin-mock/commit/ca3126d5f86e4b0d5b7758fa847bc16749eb5333))

### Performance Improvements

- update deps to latest ([aa2c59b](https://github.com/pengzhanbo/rspack-plugin-mock/commit/aa2c59b6d5d9f2e3ed51379cde3be56b0a5a4f89))

## [0.3.4](https://github.com/pengzhanbo/rspack-plugin-mock/compare/v0.3.3...v0.3.4) (2024-08-14)

### Bug Fixes

- incorrect filepath resolution during `dynamic import` ([a35ec4f](https://github.com/pengzhanbo/rspack-plugin-mock/commit/a35ec4fb6b3a5fbac790325ecc98f2a528305d91))

## [0.3.3](https://github.com/pengzhanbo/rspack-plugin-mock/compare/v0.3.2...v0.3.3) (2024-08-07)

### Features

- improve `json5-loader` imports ([5c4e08a](https://github.com/pengzhanbo/rspack-plugin-mock/commit/5c4e08a92e38317c57f67a2cf8a8500c732d7bb4))

## [0.3.2](https://github.com/pengzhanbo/rspack-plugin-mock/compare/v0.3.1...v0.3.2) (2024-08-05)

### Performance Improvements

- improve `build` output ([62fe057](https://github.com/pengzhanbo/rspack-plugin-mock/commit/62fe05799f392414f6f95f13455f755bd0ef676d))

## [0.3.1](https://github.com/pengzhanbo/rspack-plugin-mock/compare/v0.3.0...v0.3.1) (2024-08-05)

### Performance Improvements

- improve `build` output ([9f435eb](https://github.com/pengzhanbo/rspack-plugin-mock/commit/9f435ebb84aa9043b2dbebd9a583eafa967a0ae8))

# [0.3.0](https://github.com/pengzhanbo/rspack-plugin-mock/compare/v0.2.0...v0.3.0) (2024-08-05)

### Features

- add support for `build` ([2bf1786](https://github.com/pengzhanbo/rspack-plugin-mock/commit/2bf1786a6beefc7a071f2a966dba565ea561bab8))

### Performance Improvements

- update deps to latest ([8d55448](https://github.com/pengzhanbo/rspack-plugin-mock/commit/8d554482b33665bb0669635a097d8a6adf16be4e))

# [0.2.0](https://github.com/pengzhanbo/rspack-plugin-mock/compare/v0.1.0...v0.2.0) (2024-08-04)

### Features

- add support for `websocket` mock ([188ddc0](https://github.com/pengzhanbo/rspack-plugin-mock/commit/188ddc0f78f6ce7c7b2fc82f0fe8a5b7515f36dd))

# 0.1.0 (2024-08-02)

### Features

- add compiler `extensions` ([5d3f6da](https://github.com/pengzhanbo/rspack-plugin-mock/commit/5d3f6dada83ed69e56b028b5aa4ad6d40f6890b0))
