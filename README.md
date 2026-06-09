# HashMap

A JavaScript implementation of a HashMap (and HashSet) data structure built from scratch, following [The Odin Project](https://www.theodinproject.com/) curriculum.

## Features

- Dynamic resizing with rehashing when load factor is exceeded
- Collision handling via separate chaining
- `HashSet` class extending `HashMap` for key-only storage

## Usage

```javascript
const map = new HashMap();

map.set('name', 'Alice');
map.get('name'); // 'Alice'
map.has('name'); // true
map.remove('name'); // true
map.length(); // 0
```

## HashMap Methods

| Method            | Description                                         |
| ----------------- | --------------------------------------------------- |
| `set(key, value)` | Adds or updates a key-value pair                    |
| `get(key)`        | Returns the value for a key, or `null`              |
| `has(key)`        | Returns `true` if the key exists                    |
| `remove(key)`     | Removes a key-value pair, returns `true` or `false` |
| `length()`        | Returns the number of stored keys                   |
| `clear()`         | Empties the HashMap                                 |
| `keys()`          | Returns an array of all keys                        |
| `values()`        | Returns an array of all values                      |
| `entries()`       | Returns an array of all `[key, value]` pairs        |

## HashSet Usage

```javascript
const set = new HashSet();

set.set('apple');
set.has('apple'); // true
set.keys(); // ['apple']
```

`HashSet` extends `HashMap` but stores only keys. `values()` and `entries()` are not supported.

## Implementation Details

- Default capacity: `16` buckets
- Default load factor: `0.75`
- Capacity doubles when `count / capacity > load_factor`
- Hash function uses prime number `31` with modulo on each iteration to avoid integer overflow
