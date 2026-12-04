# Comparison

## Features

| | Assert | Respect\Validation | Laravel validation | webmozart/assert |
|---|---|---|---|---|
| Rules are objects you build once and reuse | yes | yes | arrays of rule strings | no, functions |
| One field compared with another | any rule, any operand | through a callback | some rules (`gte:field`, `same:field`, ...) | no |
| Negation of any rule | `not()`, composites by De Morgan | `not()` | no | no |
| All failures at once | yes | `assert()` | yes | no, stops at the first |
| Failure as data | code, path, parameters | a tree of exceptions | messages by field | an exception message |
| PHP | 8.3+ | 8.5+ for 3.x | 8.3+ for 13.x | |

## Speed

The [benchmark](https://github.com/EugeneErg/Assert/tree/main/benchmarks) validates an order with N lines, each checked for a SKU pattern and a quantity between 1 and a limit taken from the order. PHP 8.3.6, illuminate/validation 13.45, respect/validation 2.5 (3.x needs PHP 8.5). Time is the median of one validation.

### Valid order

| Lines | Assert | Assert, [compiled](./compiling) | Laravel | Respect |
|---:|---:|---:|---:|---:|
| 10 | 0.10 ms | 0.01 ms | 1.8 ms | 0.09 ms |
| 100 | 0.99 ms | 0.04 ms | 18 ms | 0.55 ms |
| 1 000 | 8.7 ms | 0.40 ms | 157 ms | 6.0 ms |
| 10 000 | 120 ms | 4.0 ms | 1 871 ms | 49 ms |

### Every line invalid, all errors collected

| Lines | Assert | Laravel | Respect |
|---:|---:|---:|---:|
| 100 | 1.9 ms | 22 ms | 9.9 ms, 4.4 MB |
| 1 000 | 15 ms, 2.0 MB | 219 ms, 2.6 MB | 121 ms, 44 MB |
| 10 000 | 260 ms, 20 MB | 2 407 ms, 27 MB | 1 059 ms, 441 MB |

- **Compiled**, Assert checks valid data about 12× faster than Respect and about 20× faster than its own rules. Compiling does not change invalid data: the rule collects the violations.
- **Against Laravel**, plain Assert is about 15× faster on valid data and 13× faster on invalid data.
- **Against Respect**, plain Assert is about 2× slower on valid data: each of its rules resolves its operands, because any of them can be a reference into the data. On invalid data it is about 6× faster and uses about 20× less memory, because Respect builds a tree of exceptions for its messages.

The numbers depend on the machine; the script is in the repository, so you can run it on yours.

## When to pick something else

- **You only guard function arguments** and want Psalm to narrow types after the check, or want no objects at all: webmozart/assert. With PHPStan, Assert [narrows types too](./phpstan).
- **You are inside Laravel forms** and want its error bags, translations and `old()` input: Laravel validation.
- **You need one of 150+ ready rules** (phone numbers, credit cards, ISBN): Respect\Validation.
