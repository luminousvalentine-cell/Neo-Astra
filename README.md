# Neo Astra

Neo Astra is a statically typed language for building apps, command-line tools, and systems software. It checks types, effects, capabilities, and memory use before your program runs.

The current release is **1.3.0**. You can compile native programs through C17 or build JavaScript and TypeScript modules.

[Install](INSTALL.md) · [Documentation](docs/README.md) · [Examples](examples/README.md) · [Contributing](CONTRIBUTING.md) · [Changelog](CHANGELOG.md)

## Why use Neo Astra?

Neo Astra checks which platform capabilities your program needs and infers the least-privileged mode. Run `astra explain` to see what led to that choice.

The same source can be built as a native executable, a C library, or an ES module. Memory is managed by default, with manual allocation, regions, and raw pointers available to system code when the target supports them.

The release includes `astra`, the `nova` development runtime, NoPM, and a formatter. The source tree also contains a language server.

## Install

Install Neo Astra with npm:

```sh
npm install --global neo-astra
astra --version
```

Node.js 22 or newer is required for installation. Afterward, the Neo Astra commands run without Node.js, npm, or Cargo. You can also install from a release archive; see [INSTALL.md](INSTALL.md).

## Hello, world

Start with a project containing these files:

```text
hello/
  core.json
  build.json
  src/main.ns
```

Add the package details to `core.json`:

```json
{
  "package": {
    "name": "hello",
    "version": "0.1.0",
    "edition": "0.1"
  }
}
```

Set the build target and entry point in `build.json`:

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

Then add the program in `src/main.ns`:

```ns
module app.main

pub fn main() -> i32 {
    println("Hello, world!")
    return 0
}
```

Check and build the project, then run the executable:

```sh
astra check .
astra build .
./dist/native/main
```

On Windows, run `.\dist\native\main.exe`. Building for the native target requires a C compiler on your `PATH`, or a pinned toolchain configured in `build.json`. If you don’t have one, you can build for JavaScript:

```sh
astra build . --target js
```

## Documentation

- [Installation](INSTALL.md)
- [Language tour](docs/language-tour.md)
- [Projects and manifests](docs/projects.md)
- [Command-line reference](docs/cli.md)
- [Release status](docs/status.md)
- [Changelog](CHANGELOG.md)

The documentation covers the current release. If it differs from the compiler’s behavior, follow the compiler and its diagnostics.

## Release status

Version 1.3.0 is the current release. `core` is stable, `app` is partial, and `web` and `system` are previews. The [release status page](docs/status.md) lists supported targets and known limitations.

## Contributing

Contributions go to the `main` branch. The `master` branch is reserved for releases. See [CONTRIBUTING.md](CONTRIBUTING.md) for details on the branch model, development setup, and review process.

## License

Neo Astra is released under the Apache License 2.0. See [LICENSE](LICENSE), [NOTICE](NOTICE), and [CONTRIBUTORS.md](CONTRIBUTORS.md).