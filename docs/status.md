# Release status

The current release is **1.3.0**, published on 2026-11-30. This page describes that release only.

## Support levels

- **Stable:** the surface is intended for normal use and its behavior is covered by release checks.
- **Partial:** the core path works, but parts of the mode or tool are still missing.
- **Preview:** usable for evaluation and feedback, with known gaps.
- **Planned:** not available in this release.

## Language and targets

| Area | Status | Notes |
| --- | --- | --- |
| `core` mode | Stable | Portable libraries and shared code |
| `app` mode | Partial | Console built-ins such as `print`, `println`, and `dbg` work; other application libraries are still in development |
| `web` mode | Preview | Required for browser APIs such as `fetch`; browser libraries are still in development |
| `system` mode | Preview | Required for filesystem access, FFI, and manual memory; native libraries are still in development |
| Native target | Stable | Builds a host executable through the C backend |
| C17 target | Stable | Executables, static libraries, and shared libraries |
| JavaScript target | Stable | Readable ES modules |
| TypeScript target | Stable | Readable TypeScript ES modules |
| `high` mode | Planned | Not part of 1.3.0 |

Additional backends, including Rust, Go, Lua, Ruby, Java, WebAssembly, and the first-party machine-code backend, are under development. They are not part of the 1.3.0 release. Do not depend on their syntax or output until they appear in release notes.

## Tools

| Tool | Status | Notes |
| --- | --- | --- |
| `astra` CLI | Stable | `check`, `fmt`, `build`, `doctor`, `ast`, `explain`, and `migrate` |
| `nova` development runtime | Stable | `run`, `eval`, `watch`, `repl`, and `test` |
| NoPM | Stable | Path, Git, npm, Cargo, PyPI, NuGet, OCI, and `sys:` sources; registry publishing is not implemented |
| Language server | Preview | Diagnostics, formatting, and project-aware mode inference; available from source, not packaged in the release archives |
| Scoped tasks and channels | Preview | Uses JavaScript and TypeScript Web Workers for capture-free spawn bodies, with an eager Node fallback |

The plugin host and the Wasm execution backend are planned. They are not part of this release.

## Platforms

Release archives are available for:

- Windows x64
- Linux x64
- macOS arm64

Other platforms can build from source, but are not official release targets for 1.3.0.

## Known limitations

- `app` mode is partial.
- `web` and `system` are previews.
- The language server is not packaged in the release archives.
- NoPM registry publishing is not implemented.
- Rust, Go, Lua, Ruby, Java, WebAssembly, and machine-code targets are not released.
- `high` mode is planned.

Report a bug with the exact version, host platform, target, and a minimal reproduction. See [CONTRIBUTING.md](../CONTRIBUTING.md) and [security policy](../SECURITY.md) for the right channel.
