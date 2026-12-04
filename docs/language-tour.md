# Language tour

This is a practical introduction to Neo Astra 1.3.0. It is not a complete language specification. If a guide and the compiler disagree, the compiler and its diagnostics are authoritative.

## A first program

```ns
module app.main

pub fn main() -> i32 {
    println("Hello, world!")
    return 0
}
```

A source file starts with a module declaration. Functions use `fn`, parameters and return types are written after `:`, and `pub` marks a declaration as part of the module surface.

`println` is a console built-in. The compiler treats console output as an `app` capability, so it infers `app` mode unless the project explicitly selects another mode.

## Values and functions

```ns
fn add(left: i32, right: i32) -> i32 {
    return left + right
}

pub fn main() -> i32 {
    let total = add(2, 3)
    let mut count = 0
    count = count + 1

    println(total)
    println(count)
    return 0
}
```

Bindings are immutable unless declared with `mut`. Numeric types are explicit; there are no implicit numeric conversions, no implicit truthiness, and no implicit stringification.

## Structs, enums, and matching

```ns
struct User {
    id: u64
    name: str
}

enum Status {
    Pending
    Active(reason: str)
}

fn describe(status: Status) -> str {
    return match status {
        Status.Pending => "pending"
        Status.Active(reason) => reason
    }
}

pub fn main() -> i32 {
    let user = User { id: 1, name: "Astra" }
    println(user.name)
    println(describe(Status.Pending))
    return 0
}
```

`match` is exhaustive. A missing case is a compile-time error, not a runtime fallthrough.

## Errors are effects

A fallible function declares the error types it can produce after `!`:

```ns
struct InvalidAge(str)

fn parse_age(input: str) -> i32 ! InvalidAge {
    if input.is_empty() {
        return !InvalidAge("age cannot be empty")
    }
    return 42
}

pub fn main() -> i32 {
    match parse_age("42") {
        Ok(age) => println(age)
        Err(error) => println("invalid age")
    }
    return 0
}
```

A call to a fallible function must either handle the error or propagate it. A caller cannot silently ignore an error. The C backend currently supports one error type per function; broader error sets are available on the JavaScript and TypeScript targets.

Edition `0.2` uses `fail Error(...)` to construct a failure and postfix `?` to propagate one. Edition `0.1`, the default, uses `!Error(...)` and postfix `!`.

## Capabilities and modes

Neo Astra has four built-in modes:

| Mode | Purpose |
| --- | --- |
| `core` | Portable libraries and shared code |
| `app` | Applications, console output, and general program entry points |
| `web` | Browser APIs, fetch, and workers |
| `system` | Filesystem, networking, FFI, and manual memory |

Requirements can be declared on a module or a scope:

```ns
@requires(app)
module app.main

pub fn main() -> i32 {
    println("hello")
    return 0
}
```

The compiler infers the least-privileged mode from annotations, capability-bearing built-ins, FFI declarations, manual-memory scopes, and the static call graph. An explicit mode is authoritative. Use `astra explain` to see why a mode was selected:

```text
Resolved mode: app (explicit)
  - app via explicit @requires(app)
  - app via console built-in 'println' [console]
```

`web` and `system` are separate capabilities. A project that needs both has no single built-in mode and is rejected with `NS5006`.

## Managed and manual memory

Managed memory is the default. Manual memory is available in `system` code when the target supports it:

```ns
pub fn main() -> i32 {
    {@mode:system;
        {@memory:manual;
            let buffer = Memory.alloc<u8>(1024)
            defer Memory.free(buffer)

            buffer.write(0, 255)
            println(buffer.read(0))
        }
    }
    return 0
}
```

`Ptr<T>` is not a garbage-collected reference. Manual pointers must not capture GC-managed values, and manual allocation cannot use an element type that contains GC-managed references. Use `Region` for scoped allocation that is released together.

## Tasks and channels

```ns
pub fn main() -> i32 {
    let channel = Channel.create<str>()

    spawn || {
        match channel.send("hello from a task") {
            Ok(_) => {}
            _ => println("send failed")
        }
    }

    match channel.receive() {
        Ok(message) => println(message)
        _ => println("receive failed")
    }
    return 0
}
```

`spawn` creates a task owned by the enclosing scope. A task handle cannot be copied across a task boundary; the compiler reports `NS4019`. The C backend requires the fallible channel calls to be handled with `match` inside a spawn body.

## Editions

Edition `0.1` is the default and keeps the original v0.1 syntax. Edition `0.2` adds the cleanup syntax and additive language features:

- `fail Error(...)` instead of `!Error(...)`
- postfix `?` instead of postfix `!`
- `::<...>` turbofish for explicit type arguments
- canonical `@mode(name) { ... }` and `@memory(name) { ... }` blocks
- `if let`, `while let`, ranges, integer bitwise operators, `char` literals, immediate lambdas, and the complete numeric suffix table

Set the edition in `core.json` or `core.toml`:

```json
{
  "package": {
    "name": "hello",
    "version": "0.1.0",
    "edition": "0.2"
  }
}
```

Use `astra migrate` to rewrite edition `0.1` source into canonical edition `0.2` syntax:

```sh
astra migrate . --dry-run
astra migrate .
```

The formatter is edition-aware. It emits canonical syntax for the project's selected edition.

## Next steps

- [Projects and manifests](projects.md)
- [Command-line reference](cli.md)
- [Release status](status.md)
- [Examples](../examples/README.md)
