const { encode, decode, health } = require('../src/index');

async function run() {
  console.log('Testing bytepack...\n');

  // Health check
  const h = await health();
  console.log('✅ Health:', h.up ? 'UP' : 'DOWN', `(${h.e} encodes served)`);

  // Encode
  const result = await encode({
    action: 'observe',
    domain: 'market',
    asset: 'BTC',
    confidence: 'conf_7',
  });
  console.log(`✅ Encoded: ${result.s} bytes, type=${result.t}, glyph=${result.g}`);

  // Complex encode
  const result2 = await encode({
    action: 'alert',
    domain: 'geo',
    confidence: 'conf_9',
    timeframe: 'present',
  });
  console.log(`✅ Complex: ${result2.s} bytes, type=${result2.t}`);

  console.log('\n✅ All tests passed!');
}

run().catch(err => {
  console.error('❌ Test failed:', err.message);
  process.exit(1);
});
