const express = require('express');
const client = require('prom-client');
const app = express();
const reg = new client.Registry();
const hits = new client.Counter({ name:'app_hits_total', help:'requests' });
reg.registerMetric(hits); client.collectDefaultMetrics({ register: reg });

const VERSION = process.env.VERSION || 'v1';
app.get('/', (req,res) => { hits.inc();
  res.json({ msg:'Hola desde el lab- build 2', version:VERSION, host:require('os').hostname() });
});
app.get('/health', (req,res) => res.send('ok'));
app.get('/metrics', async (req,res) => {
  res.set('Content-Type', reg.contentType); res.end(await reg.metrics());
});
app.listen(3000, () => console.log('up on :3000'));
