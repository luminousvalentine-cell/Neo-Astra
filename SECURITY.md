# Security policy

## Supported versions

Security fixes are provided for the current `1.3.x` release line. If you are using an older version, we may ask you to upgrade before considering a fix for it.

## Reporting a vulnerability

Do not report an unresolved vulnerability in a public issue. Use the repository's private security advisory process:

1. Open the repository's **Security** tab.
2. Select **Report a vulnerability**.
3. Include the affected version and host, a minimal reproduction, and the potential impact.

If you cannot access the advisory process, contact the repository owner through the GitHub profile linked from the repository before sharing details publicly.

## What to expect

We will acknowledge your report and investigate it. We will tell you whether we have confirmed the issue. If we have, we will coordinate a fix and release with you. You will be credited in the release notes unless you prefer to remain anonymous.

## In scope

- Compiler crashes, hangs or parser failures caused by malformed source code.
- Incorrect code generation that changes the behavior of a valid program.
- Sandbox or capability-boundary escapes.
- Release archives that do not match their published checksums or attestations.
- A feature that is advertised as working but silently falls back to unsafe behavior.

## Out of scope

- A missing feature is not a security issue by itself.
- A checksum mismatch caused by a corrupted download is not by itself evidence that an archive was replaced maliciously.
- Vulnerabilities in third-party package registries or in the host C toolchain should be reported to the relevant project.
