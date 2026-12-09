import { readFileSync, mkdirSync, mkdtempSync, rmSync, existsSync } from 'node:fs'
import { execFileSync } from 'node:child_process'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = fileURLToPath(new URL('../', import.meta.url))
const production = join(root, 'spec/home-card-art/production')
const assetDir = join(root, 'src/pages/home/assets/cards/chibi')
const { cards } = JSON.parse(readFileSync(join(production, 'animation-manifest.json'), 'utf8'))
const selected = process.argv.slice(2)
const targets = selected.length ? cards.filter(({ slug }) => selected.includes(slug)) : cards
if (selected.some((slug) => !cards.some((card) => card.slug === slug))) throw new Error('Unknown card slug')
for (const { slug } of targets) {
  if (!existsSync(join(production, 'animation-frames', `${slug}.png`))) throw new Error(`Missing local generated frame: ${slug}.png`)
}
mkdirSync(join(assetDir, 'animated'), { recursive: true })
const temp = mkdtempSync(join(tmpdir(), 'rex-card-animation-'))
const run = (cmd, args) => execFileSync(cmd, args.map(String), { stdio: 'inherit', cwd: root })
try {
  for (const { slug, region: [x, y, w, h], holdMs, motionMs } of targets) {
    const full = join(temp, `${slug}-full.webp`)
    const patch = join(temp, `${slug}-patch.webp`)
    const feathered = join(temp, `${slug}-patch.png`)
    // Normalize the generated frame, then encode only the changed face region.
    // The original full frame stays byte-identical; backgrounds never flicker.
    run('cwebp', ['-quiet', '-lossless', '-resize', 750, 1050, join(production, 'animation-frames', `${slug}.png`), '-o', full])
    // Feather only the patch boundary to avoid a rectangular color seam.
    run('ffmpeg', ['-y', '-v', 'error', '-i', full, '-vf', `crop=${w}:${h}:${x}:${y},format=rgba,geq=r='r(X,Y)':g='g(X,Y)':b='b(X,Y)':a='255*min(1,min(min(X,W-1-X),min(Y,H-1-Y))/6)'`, '-frames:v', 1, '-update', 1, feathered])
    run('cwebp', ['-quiet', '-q', 86, '-m', 6, feathered, '-o', patch])
    run('webpmux', ['-frame', join(assetDir, `${slug}.webp`), `+${holdMs}+0+0+0-b`, '-frame', patch, `+${motionMs}+${x}+${y}+0+b`, '-loop', 0, '-o', resolve(assetDir, 'animated', `${slug}.webp`)])
  }
} finally {
  rmSync(temp, { recursive: true, force: true })
}
