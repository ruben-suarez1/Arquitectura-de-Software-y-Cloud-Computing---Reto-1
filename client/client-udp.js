// client-udp.js
const dgram = require('node:dgram');
const fs = require('node:fs');

const HOST = '127.0.0.1';
const PORT = 41234;

const ITERATIONS = 20000;
const WARMUP = 500;

function nowNs() {
  return process.hrtime.bigint();
}

function percentile(sorted, p) {
  const idx = Math.floor((p / 100) * (sorted.length - 1));
  return sorted[idx];
}

(async function main() {
  const socket = dgram.createSocket('udp4');

  socket.on('error', (err) => {
    console.error('[CLIENT ERROR]', err);
    socket.close();
    process.exit(1);
  });

  const rtts = [];
  let i = 0;
  let t0 = 0n;

  socket.on('message', () => {
    const t1 = nowNs();

    if (i >= WARMUP) rtts.push(t1 - t0);
    i++;

    if (i >= ITERATIONS) {
      socket.close();

      const sorted = rtts.sort((a, b) => (a < b ? -1 : 1));
      const min = sorted[0];
      const max = sorted[sorted.length - 1];

      let sum = 0n;
      for (const v of sorted) sum += v;
      const avg = sum / BigInt(sorted.length);

      const p50 = percentile(sorted, 50);
      const p95 = percentile(sorted, 95);
      const p99 = percentile(sorted, 99);

      const toUs = (ns) => Number(ns) / 1000;

      const report =
`UDP RTT Benchmark (localhost)
iterations_total=${ITERATIONS}
warmup_discarded=${WARMUP}
samples=${sorted.length}
min_us=${toUs(min).toFixed(2)}
avg_us=${toUs(avg).toFixed(2)}
p50_us=${toUs(p50).toFixed(2)}
p95_us=${toUs(p95).toFixed(2)}
p99_us=${toUs(p99).toFixed(2)}
max_us=${toUs(max).toFixed(2)}
timestamp=${new Date().toISOString()}
`;

      console.log('\n' + report);

      fs.mkdirSync('logs', { recursive: true });
      fs.writeFileSync('logs/resultados-udp.log', report, 'utf8');

      process.exit(0);
    }

    // siguiente estímulo
    t0 = nowNs();
    socket.send('ping', PORT, HOST);
  });

  // primer estímulo
  t0 = nowNs();
  socket.send('ping', PORT, HOST);
})();
