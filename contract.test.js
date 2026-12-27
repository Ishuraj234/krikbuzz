// Run against a started server: BASE=http://localhost:3000 npm test
import test from 'node:test';
import assert from 'node:assert';
const BASE = process.env.BASE || 'http://localhost:3000';

test('health, signup, ordered replay', async () => {
  assert.deepEqual(await (await fetch(BASE + '/api/health')).json(), { status: 'ok' });
  const r = await fetch(BASE + '/api/auth/signup', { method: 'POST', headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ email: `t${Date.now()}@x.com`, password: 'secret123', name: 'T' }) });
  assert.ok((await r.json()).token);
  const { balls } = await (await fetch(BASE + '/api/matches/demo/balls?since=0')).json();
  balls.forEach((b, i) => i && assert.ok(b.seq > balls[i - 1].seq));
});
