#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

const args = process.argv.slice(2);

if (args.includes('--help') || args.includes('-h')) {
  console.log(`json-pretty - format JSON with configurable indentation

Usage: json-pretty [options] <file>

Options:
  -h, --help       Show this help
  -i, --indent N   Spaces for indentation (default: 2)
  -t, --tabs       Use tabs instead of spaces
  -s, --sort       Sort object keys alphabetically
  -c, --compact    Output minified JSON
  -o, --output F   Write to file instead of stdout

Examples:
  json-pretty data.json
  json-pretty -i 4 config.json
  json-pretty --sort --tabs input.json -o output.json
  cat data.json | json-pretty -c
`);
  process.exit(0);
}

let indent = 2;
let useTabs = false;
let sortKeys = false;
let compact = false;
let outputFile = null;
let inputFile = null;

for (let i = 0; i < args.length; i++) {
  const arg = args[i];
  if (arg === '-i' || arg === '--indent') {
    indent = parseInt(args[++i], 10) || 2;
  } else if (arg === '-t' || arg === '--tabs') {
    useTabs = true;
  } else if (arg === '-s' || arg === '--sort') {
    sortKeys = true;
  } else if (arg === '-c' || arg === '--compact') {
    compact = true;
  } else if (arg === '-o' || arg === '--output') {
    outputFile = args[++i];
  } else if (!arg.startsWith('-')) {
    inputFile = arg;
  }
}

function sortObject(obj) {
  if (Array.isArray(obj)) {
    return obj.map(sortObject);
  }
  if (obj !== null && typeof obj === 'object') {
    return Object.keys(obj)
      .sort()
      .reduce((acc, key) => {
        acc[key] = sortObject(obj[key]);
        return acc;
      }, {});
  }
  return obj;
}

function format(data) {
  let parsed = JSON.parse(data);
  if (sortKeys) {
    parsed = sortObject(parsed);
  }
  if (compact) {
    return JSON.stringify(parsed);
  }
  const space = useTabs ? '\t' : indent;
  return JSON.stringify(parsed, null, space);
}

function run(input) {
  try {
    const result = format(input);
    if (outputFile) {
      fs.writeFileSync(outputFile, result + '\n');
      console.error(`Written to ${outputFile}`);
    } else {
      console.log(result);
    }
  } catch (err) {
    console.error('Error:', err.message);
    process.exit(1);
  }
}

if (inputFile) {
  const content = fs.readFileSync(inputFile, 'utf8');
  run(content);
} else if (!process.stdin.isTTY) {
  let data = '';
  process.stdin.setEncoding('utf8');
  process.stdin.on('data', chunk => data += chunk);
  process.stdin.on('end', () => run(data));
} else {
  console.error('No input. Use --help for usage.');
  process.exit(1);
}
