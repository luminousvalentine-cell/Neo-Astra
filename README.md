# Neo Astra

Neo Astra is a statically typed language for web, app, and system development. Source files use the `.ns` extension, and the `astra` command-line tool is used to check and build projects.

This repository is the public source mirror. It contains the production source and the files needed to get started. Each release includes the language specification. See the linked docs for [installation](INSTALL.md), [contributing](CONTRIBUTING.md), and [security](SECURITY.md).

## Current status

Neo Astra `1.3.0` is available. This table shows the status of its modes, targets, and tools.

| Area | Status | Notes |
| --- | --- | --- |
| `core` mode | **Stable** | The stable language mode. |
| `app` mode | **Partial** | Provides the console built-ins `print`, `println`, and `dbg`. Other parts are still in development. |
| `web` mode | **Preview** | Required for `@tags(fetch)`. Browser libraries are still in development. |
| `system` mode | **Preview** | Required for `@tags(fs)`, `foreign module`, and `@memory:manual`. Native libraries are still in development. |
| `high` mode | **Planned** | Not included in version 1.3. |
| C17 target | **Shipped** | Builds executables, static libraries, and shared libraries. |
| JavaScript ESM target | **Shipped** | Generates readable JavaScript ES modules. |
| TypeScript ESM target | **Shipped** | Generates readable TypeScript ES modules. |
| Rust target | **Preview (1.4)** | Generates a Rust binary without dependencies from the shared typed IR. `foreign module` calls use the C ABI. Tasks and channels, `@script:*`, and manual memory are not supported yet. |
| Go / Lua / Ruby / Java targets | **Preview (1.4)** | Generates source and a manifest for each language. Tests compile Java output with `javac`. Go, Lua, and Ruby output is checked structurally because those toolchains are not bundled. |
| WebAssembly managed target | **Preview (1.4)** | Generates WAT with managed linear memory and mark-and-sweep garbage collection. Release checks require a WebAssembly toolchain. |
| First-party machine-code backend | **Preview (1.4)** | Generates x86-64 and AArch64 machine code for constant-return programs. It includes an SSA-like IR and verifier; the C backend remains the default fallback. |
| Nova runtime | **Shipped** | Provides `run`, `eval`, `watch`, `repl`, and `test` during development. |
| NoPM | **Shipped** | Manages package graphs, lockfiles, the package store, and source adapters. |
| Language server (LSP) | **Shipped** | Version 1.3 includes diagnostics, formatting, and project-aware mode inference. |
| Plugin host | **Later** | Not available yet. |
| Wasm execution backend | **Later** | Not available yet. |
| Scoped tasks / channels | **Preview** | Uses JavaScript and TypeScript Web Workers for capture-free spawn bodies, with an eager Node fallback. |

The compiler infers modes from annotations and built-ins. It reports `NS5001` if an explicit `@requires` is narrower than the features a project uses, `NS5006` if a project needs both `web` and `system`, and `NS5002` if a scoped block tries to add a mode.

Version `1.3.0` release archives are available for **Windows x64**, **Linux x64**, and **macOS arm64**. Other platforms may build from source, but are not official release targets.

In version `1.3.0`, `astra` and `nopm` are native Rust binaries. The `check`, `fmt`, `ast`, `explain`, and `doctor` commands, C and native builds, and NoPM path operations do not need Node.js or npm at runtime. JavaScript and TypeScript builds use an isolated Node bridge when needed.

Edition `0.1` remains the default and is unchanged. Edition `0.2` adds `if let` and `while let`, ranges (`a..b`, `a..=b`), integer bitwise operators, `char` literals, immediate lambdas, and the full numeric suffix table. These features are enabled through the edition setting. See the language specification included with each release.

## Install Neo Astra

To install with npm, you need Node.js 22 or newer:

```sh
npm install --global neo-astra
astra --version
nopm --version
nova version
```

The npm package installs native binaries for your machine. After installation, Neo Astra runs without Node.js, npm, Cargo, or a source checkout. Do not use `--ignore-scripts`; the install script is needed to place the binaries.

You can also download and unpack a release archive from GitHub:

```sh
tar -xf neo-astra-*.tar.gz
./neo-astra-*/bin/astra --version
```

See [`INSTALL.md`](INSTALL.md) for prerequisites, archive contents, checksums, C toolchain setup, upgrades, and troubleshooting.

## Create a project

Create a directory for the project:

```sh
mkdir hello
cd hello
```

Add a `core.json` file:

```json
{
  "package": { "name": "hello" }
}
```

Add a `build.json` file:

```json
{
  "build": { "defaultTarget": "native", "defaultMode": "core" },
  "nova": { "entry": "src/main.ns" }
}
```

Create `src/main.ns`:

```ns
module app.main //optional

pub fn main() -> i32 {
    println("Hello World")
    return 0
}
```

Check and build the project:

```sh
astra check .
astra build . --target native
```

Native builds require a C compiler on your `PATH` or a pinned toolchain in `build.json`. See [`INSTALL.md`](INSTALL.md) for setup instructions. The [`examples/hello`](examples/hello) directory contains a ready-to-run copy of this project.

## Included in the release

- A statically typed frontend with a lexer, parser, resolver, capability and mode inference, type checker, error effects, and structured diagnostics.
- Edition `0.2` features, including `if let` and `while let`, ranges in loops and slices, integer bitwise operators, `char` and scalar literals, immediate lambdas, and the full integer and float suffix table. These features are gated by the edition setting.
- The `astra` CLI, with `check`, `fmt`, `build`, `doctor`, `ast`, and `explain`.
- Ten target IDs: native, C, JavaScript, TypeScript, Rust, Go, Lua, Ruby, Java, and WebAssembly. The 1.4 targets and the opt-in first-party machine-code backend are previews. Inline `@script:js`, `@script:ts`, `@script:c`, and `@script:cpp` blocks are emitted with boundary validation. Other script targets are rejected.
- The `nova` development runtime.
- NoPM package management, with support for path, Git, npm, Cargo, PyPI, NuGet, OCI, and `sys:` sources.
- Standalone, stripped release archives for the three supported platforms.

The plugin host, Wasm execution backend, and `high` mode are still planned.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) for the full review and branch process.

Branch model:

- master is release-only and protected. Only the repository owner can push or merge into it.
- main is the public branch for collaboration. Contributors open pull requests against main.
- source is the owner-only sanitized mirror automation branch. Contributors do not push or open pull requests against it.
- Contributors create their own feature branches, such as your-name/short-change.
- Merging main into master requires the owner's permission.
- To request master permission or a release merge, contact the owner on Discord: **@alicia_vi_nirvana**.

Apache-2.0 does not require commercial users to contribute, but fixes, tests, documentation, and maintenance are welcome.

## Security

Report vulnerabilities privately through the repository's security advisory flow. Do not open a public issue about an unresolved vulnerability. See [`SECURITY.md`](SECURITY.md) for details.

## License

Neo Astra is released under the Apache License 2.0. See [`LICENSE`](LICENSE), [`NOTICE`](NOTICE), and [`CONTRIBUTORS.md`](CONTRIBUTORS.md).

The public source mirror removes comments from source files, and compiler output is also comment-free. Put explanations in the documentation rather than source comments.