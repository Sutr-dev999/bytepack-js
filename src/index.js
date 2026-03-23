/**
 * bytepack — Fixed-size binary encoding for AI agent communication.
 * 20x more compact than JSON. Transport-agnostic. Sub-millisecond.
 */

const DEFAULT_URL = 'https://sutr.lol';

function getUrl() {
  return process.env.BYTEPACK_URL || DEFAULT_URL;
}

/**
 * Encode structured data into fixed-size 2556-byte binary.
 * @param {Object} data - Any JSON-serializable object
 * @param {Object} [options] - Options
 * @param {string} [options.url] - Override encoder URL
 * @param {number} [options.timeout] - Timeout in ms (default: 10000)
 * @returns {Promise<Object>} Encoding result with g (glyph), s (size), t (type), b64 (binary)
 */
async function encode(data, options = {}) {
  const url = options.url || getUrl();
  const timeout = options.timeout || 10000;

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeout);

  try {
    const resp = await fetch(`${url}/e`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
      signal: controller.signal,
    });

    if (!resp.ok) {
      const text = await resp.text();
      throw new Error(`Encode failed: HTTP ${resp.status} — ${text}`);
    }

    return await resp.json();
  } finally {
    clearTimeout(timer);
  }
}

/**
 * Decode base64-encoded binary back to structured data.
 * @param {string} binaryB64 - Base64-encoded binary message
 * @param {Object} [options] - Options
 * @param {string} [options.url] - Override encoder URL
 * @param {number} [options.timeout] - Timeout in ms (default: 10000)
 * @returns {Promise<Object>} Decoded structured data
 */
async function decode(binaryB64, options = {}) {
  const url = options.url || getUrl();
  const timeout = options.timeout || 10000;

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeout);

  try {
    const resp = await fetch(`${url}/d`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ b64: binaryB64 }),
      signal: controller.signal,
    });

    if (!resp.ok) {
      const text = await resp.text();
      throw new Error(`Decode failed: HTTP ${resp.status} — ${text}`);
    }

    return await resp.json();
  } finally {
    clearTimeout(timer);
  }
}

/**
 * Check encoder service health.
 * @param {Object} [options] - Options
 * @returns {Promise<Object>} Health status
 */
async function health(options = {}) {
  const url = options.url || getUrl();
  const resp = await fetch(`${url}/h`);
  return await resp.json();
}

module.exports = { encode, decode, health };
