import { mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs'
import path from 'node:path'
import process from 'node:process'
import { fileURLToPath } from 'node:url'
import { format, resolveConfig } from 'prettier'

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const iconsDir = path.join(projectRoot, 'src/renderer/src/shared/assets/icons')
const spriteDir = path.join(iconsDir, 'sprite')

const files = readdirSync(iconsDir)
    .filter((file) => file.endsWith('.svg'))
    .sort()

const names = []
const symbols = files.map((file) => {
    const name = path.basename(file, '.svg')
    const source = readFileSync(path.join(iconsDir, file), 'utf8').replace(/<\?xml[^>]*\?>/g, '')
    const root = source.match(/<svg\b([^>]*)>([\s\S]*?)<\/svg>/i)

    if (!root) throw new Error(`Invalid SVG: ${file}`)

    const viewBox = root[1].match(/\bviewBox=["']([^"']+)["']/i)?.[1]

    if (!viewBox) throw new Error(`Missing viewBox: ${file}`)

    let content = root[2].trim()

    if (!name.endsWith('.static')) {
        content = content.replace(
            /\b(fill|stroke)=["'](#[0-9a-fA-F]{3,8})["']/g,
            '$1="currentColor"'
        )
        content = content.replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, (style) =>
            style.replace(/#[0-9a-fA-F]{3,8}\b/g, 'currentColor')
        )
    }

    names.push(name)
    return `    <symbol id="${name}" viewBox="${viewBox}">\n${content}\n    </symbol>`
})

mkdirSync(spriteDir, { recursive: true })
writeFileSync(
    path.join(spriteDir, 'sprite.svg'),
    `<svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true" style="position:absolute;width:0;height:0;overflow:hidden">\n${symbols.join('\n')}\n</svg>\n`
)
const typesPath = path.join(spriteDir, 'types.ts')
const types = await format(`export const iconNames = ${JSON.stringify(names)} as const\n`, {
    ...(await resolveConfig(typesPath)),
    filepath: typesPath
})
writeFileSync(typesPath, types)

process.stdout.write(`Generated SVG sprite with ${names.length} icon(s).\n`)
