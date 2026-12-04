# Projects and manifests

A Neo Astra project has a small, explicit layout:

```text
hello/
  core.json          package identity and dependencies
  build.json         optional build, target, and entry configuration
  src/
    main.ns
  core.lock.json     generated lockfile
  dist/              generated artifacts
```

Each manifest can be JSON or TOML. Use one format per manifest kind:

- Exactly one of `core.json` or `core.toml` is required.
- At most one of `build.json` or `build.toml` is optional.
- Do not put build keys in the package manifest or package keys in the build manifest.
- Unknown keys, duplicate keys, and wrong value types are rejected.

## Package manifest

`core.json` or `core.toml` describes the package:

```json
{
  "package": {
    "name": "hello",
    "version": "0.1.0",
    "edition": "0.1"
  }
}
```

The `package.name` field is required. `package.version` is the package version, not the compiler version. The `edition` field selects the language edition:

- `"0.1"` is the default.
- `"0.2"` enables the cleanup syntax and additive edition features.

Dependencies, package sources, registries, FFI mappings, and package capabilities also belong in the package manifest.

## Build manifest

`build.json` or `build.toml` describes how to build and run the project:

```json
{
  "build": {
    "defaultTarget": "native",
    "defaultMode": "app"
  },
  "targets": {
    "native": {
      "backend": "native",
      "outDir": "dist/native"
    },
    "js": {
      "backend": "js",
      "outDir": "dist/js"
    }
  },
  "nova": {
    "entry": "src/main.ns"
  },
  "toolchain": {
    "c": "auto"
  }
}
```

- `build.defaultTarget` selects the target used by `astra build` when `--target` is not given.
- `build.defaultMode` selects `core`, `app`, `web`, or `system`. If it is omitted, the compiler infers the least-privileged mode.
- `targets` configures each target. A target can set its backend, output directory, and emission options.
- `nova.entry` selects the development runtime entry point. The default is `src/main.ns`.
- `toolchain.c` controls C compiler resolution for `native` and `c` builds.

## Targets

The 1.3.0 release includes these targets:

| Target | Output |
| --- | --- |
| `native` | A host-native executable through the C backend |
| `c` | C17 source, or an executable, static library, or shared library |
| `js` | JavaScript ES modules |
| `ts` | TypeScript ES modules |

Build a target explicitly:

```sh
astra build . --target js
astra build . --target native
```

Choose an artifact kind for C and native builds:

```sh
astra build . --target c --emit staticlib
astra build . --target native --emit cdylib
```

The default output directory is under `dist/`. Build output is replaced when it is regenerated.

## C toolchain

Native and C builds need a C compiler. `astra doctor` reports the resolution ladder:

```sh
astra doctor
```

The policy can be `auto`, a compiler family such as `clang` or `gcc`, or a pinned version such as `zig@0.13.0`. The resolved toolchain is recorded in the lockfile.

See [INSTALL.md](../INSTALL.md#c-toolchain) for the full resolution order and pinned-download behavior.

## Development runtime

`nova` runs and inspects the project during development:

```sh
nova run
nova test
nova repl
```

The development runtime and compiled targets share the same typed frontend. They are not separate language implementations.

## Lockfile and local state

`core.lock.json` records resolved packages, source-qualified package identities, manifest hashes, target scoping, capabilities, compiler metadata, and the resolved toolchain. Keep it with the project when you want reproducible installs.

Project-local state lives in:

- `.astra/` for package state and cached metadata.
- `.tools/` for the downloaded toolchain cache.

Both directories are local to the project. They are not required in version control.
