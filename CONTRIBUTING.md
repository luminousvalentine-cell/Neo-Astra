# Contributing to Neo Astra

The project owner reviews contributions. Please submit changes through a pull request. Published tags and release files cannot be changed.

## Branch model

Neo Astra uses four branch classes:

1. master — release-only and protected. Only the repository owner can push or merge into master.
2. main — public integration branch. Contributors open pull requests against main.
3. source — owner-only sanitized mirror automation. Contributors do not push to it directly.
4. Personal feature branches — contributors create their own branch, such as your-name/short-change.

There are no per-release permanent branches in the public repository. Releases are marked by immutable tags.

If a change needs to move from main into master, it requires the owner's permission. To request permission, a release merge, or an exception, contact the owner on Discord: **@alicia_vi_nirvana**.

## Before you start

- Check the status table in [`README.md`](README.md) before describing a feature. `app` mode is partial; `web` and `system` are previews.
- Keep pull requests focused so they’re easier to review and maintain.
- Don’t include generated files, build output, secrets, or private test files.

## License and sign-off

Neo Astra is licensed under Apache-2.0. By submitting a pull request, you agree to license your contribution under Apache-2.0 and confirm that you have the right to submit it.

Sign off on each commit:

```sh
git commit -s -m "describe the change"
```

The sign-off certifies the Developer Certificate of Origin. A separate CLA is not required.

## About the public mirror

This repository mirrors the production source. It removes comments from source files, including `.ns` examples, and does not include the private test suite, conformance corpus, or internal planning documents. After a tag is published, the mirror is append-only.

Explain behavior in documentation or tests rather than source comments. Comments are removed from the mirror and aren’t part of its public contract.

## Pull request checklist

- [ ] The change targets main, not master.
- [ ] The change addresses one problem.
- [ ] Tests cover the expected behavior and relevant failure cases.
- [ ] `cargo fmt --all --check` passes.
- [ ] `cargo clippy --workspace --all-targets -- -D warnings` passes.
- [ ] The relevant test suite passes.
- [ ] Public claims match the project’s actual support status.
- [ ] No published tag or release archive has been changed.

Maintainers run additional private checks before merging. Documentation-only pull requests may not need tests; changes to compiler behavior do.

## For commercial users

Apache-2.0 allows companies to use, modify, and distribute Neo Astra without contributing changes back. Contributions such as fixes, tests, documentation, and maintenance are welcome. For a support or maintenance agreement, contact the repository owner; the license does not include one.

## Code of conduct

Be direct about the code and respectful toward other contributors. Harassment, personal attacks, and sharing private reports are not acceptable.