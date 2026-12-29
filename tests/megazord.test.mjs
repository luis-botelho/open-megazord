import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { execFileSync } from 'node:child_process'
import { doctor, checkpoint, handoff, probe } from '../scripts/megazord.mjs'

function tmp(t) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'om-test-'))
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }))
  return dir
}

test('doctor detects but never starts tools', t => {
  const dir = tmp(t)
  const name = process.platform === 'win32' ? 'kilo.cmd' : 'kilo'
  fs.writeFileSync(path.join(dir, name), 'exit 99', { mode: 0o700 })
  const agents = doctor(dir)
  assert.ok(agents.find(a => a.id === 'kilo').found)
  assert.ok(!agents.find(a => a.id === 'opencode').found)
  assert.equal(new Set(agents.map(a => a.id)).size, agents.length)
})

test('checkpoint detects work, redacts paths and excludes linked docs', t => {
  const dir = tmp(t)
  const git = (...args) => execFileSync('git', args, { cwd: dir })
  git('init', '-q')
  git('-c','user.name=Test','-c','user.email=test@example.com','commit','--allow-empty','-qm','start')
  assert.equal(checkpoint(dir).dirty, false)
  fs.writeFileSync(path.join(dir, 'AGENTS.md'), 'SECRET')
  fs.writeFileSync(path.join(dir, 'SECRET.txt'), 'SECRET')
  if (process.platform !== 'win32') fs.symlinkSync('AGENTS.md', path.join(dir,'STATE.md'))
  const snapshot = checkpoint(dir)
  assert.equal(snapshot.dirty, true)
  assert.deepEqual(snapshot.documents, ['AGENTS.md'])
  assert.doesNotMatch(handoff(snapshot), /SECRET/)
  fs.mkdirSync(path.join(dir, 'sub'))
  assert.throws(() => checkpoint(path.join(dir, 'sub')))
})

for (const id of ['kilo','opencode']) {
  test(id + ' requests initialize only, without inherited tokens', async t => {
    const file = path.join(tmp(t), id + '.mjs')
    fs.writeFileSync(file, `
      process.stdin.once('data', data => {
        const req = JSON.parse(data)
        if (req.method !== 'initialize' || process.argv[2] !== 'acp' ||
            process.env.OM_TEST_TOKEN || Object.keys(req.params.clientCapabilities).length) process.exit(1)
        console.log(JSON.stringify({jsonrpc:'2.0',id:req.id,result:{
          protocolVersion:1,agentCapabilities:{loadSession:true},privateData:'SECRET'}}))
      })`)
    process.env.OM_TEST_TOKEN = 'SECRET'
    try {
      assert.deepEqual(await probe(id, file), { id, protocolVersion:1, loadSession:true })
    } finally { delete process.env.OM_TEST_TOKEN }
  })
}

test('rejects unsupported agent, wrappers and arbitrary command lines', async () => {
  await assert.rejects(probe('pi', process.execPath))
  await assert.rejects(probe('kilo', 'kilo && echo unsafe'))
  await assert.rejects(probe('opencode', path.resolve('opencode.cmd')))
})

test('rejects invalid response, mismatched id, timeout and large response', async t => {
  const file = path.join(tmp(t), 'kilo.mjs')
  for (const source of ['console.log("bad")',
    'console.log(JSON.stringify({jsonrpc:"2.0",id:2,result:{protocolVersion:1}}))',
    'console.log("X".repeat(70000))','setInterval(()=>{},10000)']) {
    fs.writeFileSync(file, source)
    await assert.rejects(probe('kilo',file,700))
  }
})

test('installer dry run does not create target', {skip:process.platform === 'win32'}, t => {
  const target = path.join(tmp(t),'absent')
  execFileSync('bash', ['scripts/install.sh','--target',target,'--dry-run'])
  assert.ok(!fs.existsSync(target))
})
