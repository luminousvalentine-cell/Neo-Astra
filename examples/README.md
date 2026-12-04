# Examples

Each directory is a self-contained Neo Astra project. Run commands from the project directory so Astra uses its manifests and local state.

## hello

A minimal program that prints a line and exits.

```sh
cd hello
astra check .
astra build .
```

The executable is written to `dist/native/main`, or `dist/native/main.exe` on Windows.

To try a source target instead:

```sh
astra build . --target js
```

The JavaScript modules are written under `dist/js`.
