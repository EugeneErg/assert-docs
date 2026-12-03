# Getting started

## Install

```bash
composer require eugene-erg/assert
```

PHP 8.3+ with `ext-mbstring`. There are no other dependencies.

## The first rule

```php
use EugeneErg\Assert\Assert;
use EugeneErg\Assert\ValidationException;

$signup = Assert::all(
    Assert::isString(Assert::ref('email')),
    Assert::matchesRegularExpression(Assert::ref('email'), '/^[^@\s]+@[^@\s]+$/'),
    Assert::between(Assert::length(Assert::ref('password')), 8, 64),
    Assert::equal(Assert::ref('passwordRepeat'), Assert::ref('password')),
    Assert::optional(Assert::ref('age'), Assert::all(
        Assert::isInteger(Assert::ref('age')),
        Assert::greaterThanOrEqual(Assert::ref('age'), 18),
    )),
);
```

The first argument of every rule is its **subject**, the thing being checked. Here the subjects are keys of the data, reached with `Assert::ref()`.

## Run it

A rule can be run three ways:

```php
$signup->validate($data);    // bool
$signup->violations($data);  // list<Violation>, empty when the data is valid
$signup->assert($data);      // throws ValidationException when it is not
```

For `['email' => 'bob', 'password' => '123', 'passwordRepeat' => '124', 'age' => 16]`, `assert()` throws an exception with these messages:

```
email must match "/^[^@\\s]+@[^@\\s]+$/"
length of password must be greater than or equal to 8 and less than or equal to 64
passwordRepeat must be identical to password
age must be greater than or equal to 18
```

All failures come back at once, each with its [path, code and parameters](/guide/violations).

## Values you already have

Without references, a rule checks literals. This is handy for asserting arguments inside a function:

```php
Assert::lessThan($from, $to)->assert();  // "10 must be less than 5" when $from is 10 and $to is 5
```

## Next

- [Operands and references](/guide/operands): `value`, `ref`, `parent`, `length`, `count`.
- [Rules](/guide/rules): every rule with its message.
- [Negation](/guide/negation) and [conditions](/guide/conditions).
