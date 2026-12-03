# Recipes

## An order with lines

```php
$order = Assert::all(
    Assert::greaterThan(Assert::count(Assert::ref('lines')), 0),
    Assert::each(Assert::ref('lines'), Assert::all(
        Assert::isString(Assert::ref('sku')),
        Assert::between(Assert::ref('qty'), 1, Assert::parent(2, 'maxQty')),
    )),
);

$order->violations(['maxQty' => 10, 'lines' => [['sku' => 'A', 'qty' => 2], ['sku' => 5, 'qty' => 11]]]);
// lines[1].sku must be of type string, int given
// lines[1].qty must be greater than or equal to 1 and less than or equal to maxQty
```

## A date range

Dates compare with dates:

```php
$period = Assert::all(
    Assert::instanceOf(Assert::ref('from'), DateTimeInterface::class),
    Assert::instanceOf(Assert::ref('to'), DateTimeInterface::class),
    Assert::lessThanOrEqual(Assert::ref('from'), Assert::ref('to')),
);
// from must be less than or equal to to
```

## A status from a list

```php
Assert::in(Assert::ref('status'), ['draft', 'published']);
// status must be one of ["draft", "published"]
```

With a backed enum, check the value against its cases: `Assert::in(Assert::ref('status'), array_column(Status::cases(), 'value'))`.

## A partial update

In a PATCH, every field is optional, but a field that is sent must be valid:

```php
$patch = Assert::all(
    Assert::optional(Assert::ref('name'), Assert::between(Assert::length(Assert::ref('name')), 1, 100)),
    Assert::optional(Assert::ref('email'), Assert::matchesRegularExpression(Assert::ref('email'), '/^[^@\s]+@[^@\s]+$/')),
);
```

## At least one admin

```php
Assert::some(Assert::ref('roles'), Assert::equal(Assert::value(), 'admin'));
```

## Arguments of a function

Rules work on literals too, so they also serve as guard clauses:

```php
function transfer(int $amount, int $balance): void
{
    Assert::between($amount, 1, $balance)->assert();
    // ...
}
```

## Reusing rules

Rules are immutable, so build them once:

```php
final class Rules
{
    public static function money(Ref $field): Rule
    {
        return Assert::all(Assert::isInteger($field), Assert::greaterThanOrEqual($field, 0));
    }
}

Assert::each(Assert::ref('prices'), Rules::money(Assert::value()));
```
