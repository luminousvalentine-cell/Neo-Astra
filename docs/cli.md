# Command-line reference

The `astra` command checks, formats, builds, and inspects Neo Astra projects. `nova` runs projects during development, and `nopm` manages packages.

## astra

Run `astra --help` or `astra help` for the complete option list.

### `astra check`

```sh
astra check .
astra check path/to/project --json
```

Discovers the project, validates the manifests and source code, and reports diagnostics. Use `--json` when another tool needs machine-readable output.

### `astra build`

```sh
astra build .
astra build . --target js
astra build . --target c --emit staticlib
astra build . --json
```

Builds the configured target or the target given by `--target`. `--emit` accepts `executable`, `staticlib`, or `cdylib` where the backend supports it. `--no-download` prevents a missing pinned toolchain from being downloaded.

### `astra fmt`

```sh
astra fmt .
astra fmt src/main.ns
astra fmt . --check
```

Formats source and the package manifest. `--check` reports differences without writing. The formatter follows the project's selected edition.

### `astra doctor`

```sh
astra doctor
astra doctor . --json
```

Reports the C toolchain resolution ladder and the selected compiler. `--no-download` keeps a missing pinned toolchain unresolved instead of downloading it.

### `astra ast`

```sh
astra ast src/main.ns
astra ast .
astra ast . --json
```

Prints the parsed syntax tree for a file or the project entry. `--json` prints the full compiler response.

### `astra explain`

```sh
astra explain .
astra explain . --mode app
astra explain . --json
```

Explains mode and capability inference, including the declarations and built-ins that forced the result. `--mode` treats an explicit mode as the active mode and reports conflicts. `--target` provides a target hint.

### `astra migrate`

```sh
astra migrate . --dry-run
astra migrate .
astra migrate . --check
```

Rewrites edition `0.1` source into canonical edition `0.2` syntax. `--check` reports whether a rewrite is needed, and `--dry-run` prints the plan without changing files. `--change-edition` updates the package manifest after a successful migration.

## nova

`nova` is the development runtime. It uses the same typed frontend as the compiler.

```sh
nova run
nova run src/main.ns --watch
nova eval "println(1 + 2)"
nova watch
nova repl
nova test
nova test tests --watch
nova version
```

`nova run` uses the project's `nova.entry` when no file is given. `nova test` runs `@test` functions in `*.test.ns` files and falls back to `main` when no tests are present.

## nopm

NoPM manages package graphs, lockfiles, the package store, and source adapters.

```sh
nopm add path:../shared
nopm add npm:react@19
nopm lock .
nopm tree .
nopm install . --locked
nopm update .
nopm remove react
nopm search http
nopm audit serde
nopm why serde
```

Supported adapters are `path`, `git`, `npm`, `cargo`, `pypi`, `nuget`, and `oci`. The `sys:` source can install system tools such as git, cmake, or clang.

`nopm install --locked` verifies the existing lockfile and fails if it is stale. `--frozen` is also available for CI.

## Environment

| Variable | Effect |
| --- | --- |
| `ASTRA_CC` | Overrides the C compiler used by `native` and `c` builds |
| `ASTRA_COMPILER_BIN` | Selects the compiler binary used by the CLI |
| `ASTRA_MODE` | Selects `core`, `app`, `web`, or `system` when no explicit mode is given |

## Exit codes

`astra` and `nopm` use:

- `0` for success.
- `1` for invalid input, a project error, or a build or package failure.
- `2` for a usage error where the command reports one.

`nova` uses `0` for success, `1` for a source or runtime failure, and `2` for a usage error.

## JSON output

Commands that accept `--json` return a single report on standard output. Diagnostics use stable `NS` codes and include a severity, message, file, line, and column when a source location is known. Treat the JSON shape as stable for tooling, and use `--json` rather than parsing human-readable output.
