#!/usr/bin/env node
/**
 * Gera `src/generated/aliases.ts` a partir do contrato OpenAPI da uazapi.
 *
 * Para cada operação do spec emite aliases nomeados (`<Op>Request`,
 * `<Op>Response`, `<Op>Query`, `<Op>Path`) apoiados nos helpers de
 * `src/api-types.ts`, além de um alias por schema de `components`.
 *
 * Uso: `npm run generate` (roda openapi-typescript antes deste script).
 */
import { readFileSync, writeFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const specPath = process.argv[2] ?? resolve(root, 'openapi/uazapi.json')
const outPath = resolve(root, 'src/generated/aliases.ts')

const spec = JSON.parse(readFileSync(specPath, 'utf8'))
const METHODS = ['get', 'post', 'put', 'patch', 'delete']

const pascal = (s) => s.charAt(0).toUpperCase() + s.slice(1)
const clean = (s) => String(s ?? '').replace(/\*\//g, '*\\/').replace(/\s+/g, ' ').trim()

const lines = [
  '/**',
  ' * ARQUIVO GERADO — não edite manualmente.',
  ` * Fonte: OpenAPI uazapi ${spec.info?.version ?? ''} (scripts/generate-aliases.mjs)`,
  ' */',
  '',
  "import type { components } from './openapi'",
  "import type { RequestBody, ResponseBody, QueryParams, PathParams } from '../api-types'",
  '',
  '// =============================================================================',
  '// Schemas',
  '// =============================================================================',
  '',
]

for (const name of Object.keys(spec.components?.schemas ?? {})) {
  const desc = clean(spec.components.schemas[name].description)
  if (desc) lines.push(`/** ${desc} */`)
  lines.push(`export type ${name} = components['schemas']['${name}']`)
}

lines.push(
  '',
  '// =============================================================================',
  '// Operações',
  '// =============================================================================',
)

let count = 0
for (const [path, item] of Object.entries(spec.paths)) {
  for (const method of METHODS) {
    const op = item[method]
    if (!op?.operationId) continue
    count++
    const id = op.operationId
    const P = pascal(id)
    const params = [...(item.parameters ?? []), ...(op.parameters ?? [])]
    const hasQuery = params.some((p) => p.in === 'query')
    const hasPath = params.some((p) => p.in === 'path')
    const hasBody = Boolean(op.requestBody)

    lines.push('', `// ${method.toUpperCase()} ${path} — ${clean(op.summary)}`)
    if (hasBody) lines.push(`export type ${P}Request = RequestBody<'${id}'>`)
    if (hasQuery) lines.push(`export type ${P}Query = QueryParams<'${id}'>`)
    if (hasPath) lines.push(`export type ${P}Path = PathParams<'${id}'>`)
    lines.push(`export type ${P}Response = ResponseBody<'${id}'>`)
  }
}

writeFileSync(outPath, lines.join('\n') + '\n')
console.log(`aliases: ${count} operações → ${outPath}`)
