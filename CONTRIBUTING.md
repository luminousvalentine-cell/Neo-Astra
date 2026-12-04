# Contributing to Neo Astra

Thank you for helping improve Neo Astra. Bug reports, documentation fixes, tests and compiler changes are all welcome.

## Before you start

- Check [release status](docs/status.md) before describing a feature. `app` mode is partial, and `web` and `system` are previews.
- Search existing issues before opening a new one.
- Keep pull requests focused. A change that touches the compiler, CLI, and documentation should explain why they belong together.
- Do not include secrets, generated build output, release archives, or private test fixtures.

## Branch model

| Branch | Purpose | Who writes to it |
| --- | --- | --- |
| `main` | Public integration branch | Contributors through pull requests |
| `master` | Release branch | Repository owner only |
| `source` | Sanitized source export used by the mirror automation | Repository owner automation |
| `your-name/short-change` | Your working branch | You |

Open pull requests against `main`, not `master` or `source`. Merging `main` into `master` requires the owner's permission. To request a release merge or an exception, contact the owner on Discord: **@alicia_vi_nirvana**.

## Development setup

The public repository contains the Rust compiler crates and the TypeScript tooling. Some private tests and planning documents are not part of the mirror.

You need:
- Rust stable
- Node.js 22 or newer
- A C compiler for native and C builds

```sh
git clone https://github.com/luminousvalentine-cell/Neo-Astra.git
cd Neo-Astra
npm ci
npm run build
cargo build --workspace
```

Useful checks:

```sh
cargo fmt --all --check
cargo clippy --workspace --all-targets -- -D warnings
```

If you change a language example, check it from its project directory:

```sh
astra check examples/hello
```

## Pull requests

A good pull request:

- Targets `main`.
- Explains the user-visible effect.
- Includes a minimal reproduction or example for behavior changes.
- Includes the expected output and the actual output for bug fixes.
- Updates the relevant Markdown documentation when behavior or support status changes.
- Does not rewrite a published tag or release asset.

Maintainers run the full private test suite before merging. You do not need to reproduce every internal test, but your report should make the failure repeatable.

## Code style

- Rust code follows `rustfmt` and passes Clippy with warnings denied.
- TypeScript code follows the existing package style and must typecheck.
- Public diagnostics keep their existing `NS` codes. Adding or changing a diagnostic code also updates the error documentation.
- Public documentation uses sentence-case headings, short paragraphs, and relative links.

## Documentation

Put explanations in Markdown or tests, not in source comments. The public mirror strips comments from source files, and compiler output is comment-free.

When a guide and the compiler disagree, the compiler and its diagnostics are authoritative. Fix the guide rather than documenting behavior that does not exist.

## Commit sign-off

Sign off on each commit:

```sh
git commit -s -m "describe the change"
```

The sign-off certifies the Developer Certificate of Origin. A separate CLA is not required. By submitting a pull request, you agree to license your contribution under Apache-2.0 and confirm that you have the right to submit it.

## Security

Do not open a public issue for an unresolved vulnerability. Follow [SECURITY.md](SECURITY.md) and use the repository's private advisory flow.

## Code of conduct

Be direct about the code and respectful toward other contributors. Harassment, personal attacks and sharing private reports are not acceptable.
