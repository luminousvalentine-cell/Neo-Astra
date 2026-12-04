# Changelog

## 1.3.0 - 2026-11-30

### Compiler

- Added conformance coverage for capability modes, semantic policies, managed and manual memory, structured concurrency, FFI, package management, Nova parity, and explainability.
- `astra explain` now honors an explicit `--mode` and reports conflicting requirements.
- FFI validation checks the active build target in both `check` and `build`, rejects symlinked bridge and source escapes, validates ESM exports, and emits TypeScript declarations for ESM bridges.

### Tooling

- NoPM lockfiles now bind both manifests, verify path-package bytes and cached content, enforce lifecycle and graph policy on `install --locked`, filter unselected targets before resolution, and use stable locale-independent ordering.
- Language server diagnostics are deduplicated, use standards-compliant URIs, and carry hint text.
- Stale build outputs are removed before generated artifacts are written.

### Release

- Published Windows x64, Linux x64, and macOS arm64 archives with SHA-256 sidecars.
- Published the `neo-astra` npm package and platform packages with provenance.
