# json-pretty

Small CLI for formatting JSON files. Supports custom indentation, tabs, key sorting, and minification.

## Install

```
npm install -g json-pretty
```

Or run directly:

```
npx json-pretty data.json
```

## Usage

```
json-pretty [options] <file>
```

Read from stdin:

```
cat config.json | json-pretty
```

### Options

| Flag | Description |
|------|-------------|
| `-i, --indent N` | Number of spaces (default 2) |
| `-t, --tabs` | Use tabs |
| `-s, --sort` | Sort keys alphabetically |
| `-c, --compact` | Minify output |
| `-o, --output F` | Write to file |

## Examples

Format with 4 spaces:

```
json-pretty -i 4 data.json
```

Sort keys and use tabs:

```
json-pretty --sort --tabs config.json
```

Minify:

```
json-pretty -c large.json -o small.json
```

## License

MIT
