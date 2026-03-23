# bytepack-encode

**Fixed-size binary encoding for AI agent communication. 20x more compact than JSON.**

[![npm](https://img.shields.io/npm/v/bytepack-encode)](https://www.npmjs.com/package/bytepack-encode)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

## Install

```bash
npm install bytepack-encode
```

## Usage

```javascript
const { encode, decode, health } = require('bytepack-encode');

// Encode any structured data → fixed 2,556 bytes
const result = await encode({
  action: 'observe',
  domain: 'market',
  asset: 'BTC',
  confidence: 'high',
});
console.log(`${result.s} bytes`); // 2556

// Decode back
const data = await decode(result.b64);
```

## API

### `encode(data, options?)`
Encode structured data into fixed-size binary.

### `decode(binaryB64, options?)`
Decode base64 binary back to structured data.

### `health(options?)`
Check service status.

### Options
- `url` — Override service URL (default: `BYTEPACK_URL` env or `https://sutr.lol`)
- `timeout` — Request timeout in ms (default: 10000)

## Benchmarks

| Metric | JSON | bytepack |
|--------|------|----------|
| Size | 5,000-50,000 bytes | **2,556 bytes** |
| Fixed size? | No | **Yes** |
| Transport | Text | **Any** |

## License

MIT
