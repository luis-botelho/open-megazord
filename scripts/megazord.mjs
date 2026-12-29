import fs from 'node:fs'
import path from 'node:path'
import os from 'node:os'
import { spawn, execFileSync } from 'node:child_process'
import { pathToFileURL } from 'node:url'

const catalog = JSON.parse(fs.readFileSync(new URL('../manifests/runtimes.json', import.meta.url))).items
const windows = process.platform === 'win32'
const docs = ['AGENTS.md', 'STATE.md', 'HANDOFF.md', 'TASK.md', 'docs/COMECE-AQUI.md',
  'docs/ESTADO-ATUAL.md', 'docs/STATUS.md', 'docs/STATE.md', 'docs/HANDOFF.md',
  'docs/continuidade/MISSAO-ATUAL.md', 'docs/handoff/00_LEIA_PRIMEIRO.md']

export function doctor(search = process.env.PATH || '') {
  const dirs = search.split(path.delimiter).filter(path.isAbsolute)
  return catalog.map(({ id, bin, status }) => {
    const extensions = windows ? ['.exe', '.cmd', '.ps1', '.bat'] : ['']
    const found = dirs.some(dir => extensions.some(ext => {
      try {
        const file = path.join(dir, bin + ext)
        fs.accessSync(file, fs.constants.X_OK)
        return fs.statSync(file).isFile()
      } catch { return false }
    }))
    return { id, found, status }
  })
}

// Never follow a project link to inspect files outside the requested root.
function regular(root, name) {
  let current = root
  for (const part of name.split('/')) {
    current = path.join(current, part)
    const info = fs.lstatSync(current, { throwIfNoEntry: false })
    if (!info || info.isSymbolicLink()) return false
  }
  return fs.lstatSync(current).isFile()
}

export function checkpoint(directory) {
  const root = fs.realpathSync(directory)
  const git = (...args) => execFileSync('git',
    ['--no-optional-locks', '-c', 'core.fsmonitor=false', '-c', 'core.untrackedCache=false', ...args],
    { cwd: root, stdio: ['ignore', 'pipe', 'ignore'], encoding: 'utf8', timeout: 10000,
      env: Object.fromEntries(Object.entries(process.env).filter(([k]) => !/^GIT_/i.test(k))) }).trim()
  if (fs.realpathSync(git('rev-parse', '--show-toplevel')) !== root) throw Error('Use a raiz Git')
  const head = git('rev-parse', '--verify', 'HEAD')
  const dirty = !!git('status', '--porcelain=v1', '--untracked-files=normal', '--ignore-submodules=all')
  if (head !== git('rev-parse', '--verify', 'HEAD')) throw Error('HEAD mudou')
  return { head, dirty, documents: docs.filter(name => regular(root, name)) }
}

export function handoff({head, dirty, documents}) {
  return ['# HANDOFF', '', 'HEAD ' + head,
    dirty ? 'Há alterações locais. Revisar antes de retomar.' : 'Árvore principal limpa.',
    'Submódulos e arquivos ignorados fora da verificação.',
    '', '## Arquivos disponíveis', ...documents.map(name => '- ' + name),
    '', '## Preencher antes de transferir', '- Missão e critério de aceite',
    '- Última ação confirmada e testes executados', '- Pendências e próxima ação autorizada',
    '- Conferir HEAD e diff local antes de editar.'].join('\n')
}

// Initialize only. No session/new, prompts, filesystem or terminal capabilities.
export async function probe(id, executable, timeout = 10000) {
  const agent = catalog.find(a => a.id === id && a.status === 'probe')
  if (!agent || !path.isAbsolute(executable)) throw Error('Informe agente e caminho absoluto')
  const filename = path.basename(executable)
  const native = filename === agent.bin + (windows ? '.exe' : '')
  const js = [agent.bin + '.js', agent.bin + '.mjs', agent.bin + '.cjs'].includes(filename)
  if ((!native && !js) || !fs.statSync(executable).isFile()) throw Error('Executável inválido')
  const temp = fs.mkdtempSync(path.join(os.tmpdir(), 'megazord-'))
  try {
    const env = { HOME: temp, USERPROFILE: temp, TMPDIR: temp, TEMP: temp, TMP: temp,
      APPDATA: temp, LOCALAPPDATA: temp, PATH: process.env.PATH }
    if (windows) env.SystemRoot = process.env.SystemRoot
    return await new Promise((resolve, reject) => {
      const child = spawn(js ? process.execPath : executable, js ? [executable, ...agent.args] : agent.args,
        { cwd: temp, env, shell: false, windowsHide: true, stdio: ['pipe', 'pipe', 'ignore'] })
      let buffer = '', settled = false, result
      const finish = value => {
        if (settled) return
        settled = true
        result = value
        clearTimeout(timer)
        child.kill('SIGKILL')
      }
      const timer = setTimeout(() => finish(null), timeout)
      child.once('close', () => {
        clearTimeout(timer)
        if (result) resolve(result)
        else reject(Error('Falha na negociação ACP'))
      })
      child.on('error', () => finish(null))
      child.stdin.on('error', () => finish(null))
      child.stdout.setEncoding('utf8')
      child.stdout.on('data', chunk => {
        if (settled) return
        buffer += chunk
        if (buffer.length > 65536) return finish(null)
        if (!buffer.includes('\n')) return
        try {
          const msg = JSON.parse(buffer.split('\n', 1)[0])
          if (msg.jsonrpc !== '2.0' || msg.id !== 1 || msg.error || msg.method ||
              msg.result?.protocolVersion !== 1) return finish(null)
          finish({ id, protocolVersion: 1, loadSession: msg.result.agentCapabilities?.loadSession === true })
        } catch { finish(null) }
      })
      child.stdin.write(JSON.stringify({ jsonrpc: '2.0', id: 1, method: 'initialize',
        params: { protocolVersion: 1, clientCapabilities: {} } }) + '\n')
    })
  } finally {
    fs.rmSync(temp, { recursive: true, force: true, maxRetries: 3 })
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const [command, ...args] = process.argv.slice(2)
  try {
    if (command === 'doctor' && !args.length) console.table(doctor())
    else if (command === 'handoff' && args.length === 1) console.log(handoff(checkpoint(args[0])))
    else if (command === 'probe' && args.length === 2) console.log(await probe(...args))
    else {
      console.log('node scripts/megazord.mjs doctor | handoff <raiz-git> | probe <id> <executável-absoluto>')
      if (command !== '--help') process.exitCode = 2
    }
  } catch {
    console.error('Operação interrompida. Verifique a raiz Git, o agente, o executável e o suporte a ACP v1.')
    process.exitCode = 1
  }
}
