// server-udp.js
const dgram = require('node:dgram');

const HOST = '127.0.0.1';
const PORT = 41234;

const server = dgram.createSocket('udp4');

server.on('message', (msg, rinfo) => {
  server.send('respuesta', rinfo.port, rinfo.address);
});

server.on('listening', () => {
  const addr = server.address();
  console.log(`[UDP SERVER] listening on ${addr.address}:${addr.port}`);
});

server.bind(PORT, HOST);
