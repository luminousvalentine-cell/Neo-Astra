# Installing Neo Astra

Neo Astra 1.3.0 is distributed as native binaries. You can install it with npm or from a release archive. After installation, `astra`, `nopm`, and `nova` run without Node.js, npm, or Cargo.

## Supported platforms

- Windows x64
- Linux x64
- macOS arm64

Other platforms can build from source, but are not official release targets for 1.3.0.

## Install with npm

You need Node.js 22 or newer for installation:

```sh
npm install --global neo-astra
astra --version
nopm --version
nova version
```

Do not use `--ignore-scripts`; the install script places the native binaries. Once installed, the commands run without Node.js or npm.

## Install from a release archive

Download the archive for your platform from the GitHub releases page, along with its matching `.sha256` file.

On Linux or macOS:

```sh
sha256sum -c neo-astra-*.sha256
tar -xf neo-astra-*.tar.gz
./neo-astra-*/bin/astra --version
```

On Windows, use PowerShell:

```powershell
Get-FileHash .\neo-astra-1.3.0-win32-x64.zip -Algorithm SHA256
Expand-Archive .\neo-astra-1.3.0-win32-x64.zip
.\neo-astra-1.3.0-win32-x64\bin\astra.exe --version
```

The archive contains:

- `bin/astra` (`.exe` on Windows): the command-line tool.
- `bin/nopm` (`.exe` on Windows): the package manager.
- `bin/astra-compiler`: the native compiler.
- `bin/nova`: the development runtime.
- `typescript/tsc`: the pinned TypeScript compiler used by `@script:ts` projects.

The binaries are compiled and stripped. The archive does not include source files, source maps, or debug symbols.

The `.sha256` file detects a corrupted download. It does not by itself prove who published the archive. If an attestation is available, verify it with the GitHub CLI:

```sh
gh attestation verify neo-astra-*.tar.gz --repo luminousvalentine-cell/Neo-Astra
```

## Verify the installation

```sh
astra doctor
```

`astra doctor` reports how Astra resolves a C compiler. You only need one for `native` and `c` builds.

## Create a project

A project needs one package manifest (`core.json` or `core.toml`). A build manifest (`build.json` or `build.toml`) is optional.

```sh
mkdir hello
cd hello
```

Add `core.json`:

```json
{
  "package": {
    "name": "hello",
    "version": "0.1.0",
    "edition": "0.1"
  }
}
```

Add `build.json`:

```json
{
  "build": {
    "defaultTarget": "native"
  },
  "nova": {
    "entry": "src/main.ns"
  }
}
```

Add `src/main.ns`:

```ns
module app.main

pub fn main() -> i32 {
    println("Hello, world!")
    return 0
}
```

Check and build the project:

```sh
astra check .
astra build .
```

The executable is written to `dist/native/main`, or `dist/native/main.exe` on Windows. The [`examples/hello`](examples/hello) directory contains a ready-to-run copy of this project.

## Requirements

- **Node.js 22 or later with npm** for npm installation and source builds. Installed packages do not need Node.js at runtime.
- **Rust stable** for source builds.
- **A C compiler** for `native` and `c` builds: `clang`, `gcc`, or `cc`. On Windows, you also need a linker, such as MSVC build tools or a complete MinGW toolchain.
- **Git** for Git package sources. NoPM can also use npm, Cargo, or system package managers when a project depends on them.

## C toolchain

`astra doctor` searches for a C compiler in this order:

1. `ASTRA_CC`, if set.
2. A pinned local cache under `<project>/.tools/toolchain/<id>/`.
3. `clang`, `gcc`, or `cc` on `PATH`, preferring a compiler that passes the hosted probe.

Set the toolchain policy in `build.json` or `build.toml`:

```json
{
  "toolchain": {
    "c": "auto"
  }
}
```

`auto` selects a hosted compiler from `PATH`. A family pin such as `clang` or `gcc` uses the cache if an entry is available and may fall back to `PATH`. A versioned pin, such as `zig@0.13.0` or `clang@18`, uses the specified version instead of a compiler found on `PATH`.

For a versioned pin, Astra downloads the official archive for your operating system and architecture, checks its size and SHA-256 hash, extracts it with the system `tar` command, and installs it in the project. Use `--no-download` to skip the download. If installation fails, the error identifies the archive and explains how to install it manually.

## Upgrade

With npm:

```sh
npm update --global neo-astra
astra --version
```

For an archive install, download the new version, verify its checksum, and replace the old unpacked directory.

All package versions are kept in sync. If `astra --version` does not match the package metadata, reinstall rather than changing one version by hand.

## Uninstall

With npm:

```sh
npm uninstall --global neo-astra
```

For an archive install, delete the unpacked directory.

Each project stores its package data and toolchain cache in `.astra/` and `.tools/`. Remove those directories only if you no longer need them.

## Troubleshooting

| Diagnostic | Meaning |
| --- | --- |
| `NS9001` | The project is missing a package manifest, or has both `core.json` and `core.toml`. Exactly one is required. |
| `NS9003` | Astra could not find the `astra-compiler` binary. Reinstall the package. |
| `NS9101` | The `toolchain.c` setting is malformed. |
| `NS9102` | A pinned toolchain cache entry is missing, does not match, or is incomplete. |
| `NS9103` | `ASTRA_CC` does not point to a usable C compiler. |
| `NS4019` | A task handle would be copied across a task boundary. |

If Astra silently falls back or accepts a build it should reject, report it as a bug. Include the output of `astra --version`, the host platform, and the exact commands you ran.
