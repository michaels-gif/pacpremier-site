/* Runs a website command locally with drafts visible, using the signed-in user's session. The key is never printed. */
import {spawnSync} from 'node:child_process'
import path from 'node:path'
import {getCliClient} from 'sanity/cli'
const ALLOWED: Record<string, string[]> = {build: ['astro', 'build'], dev: ['astro', 'dev']}
const args = ALLOWED[process.env.SITE_CMD ?? '']
if (!args) { console.error('Set SITE_CMD to build or dev.'); process.exit(1) }
const token = getCliClient({apiVersion: '2025-02-19'}).config().token
if (!token) { console.error('Not signed in to Sanity on this computer.'); process.exit(1) }
const bin = path.resolve(process.cwd(), '../node_modules/.bin/astro')
const r = spawnSync(bin, args.slice(1), {cwd: path.resolve(process.cwd(), '..'), stdio: 'inherit', env: {...process.env, SANITY_READ_TOKEN: token}})
process.exit(r.status ?? 1)
