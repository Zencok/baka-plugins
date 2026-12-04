const { copyFileSync, existsSync, rmSync, mkdirSync } = require('node:fs')
const { join } = require('node:path')

const src = join(process.cwd())
const out = join(process.cwd(), 'dist')

if (existsSync(out)) {
  rmSync(out, { recursive: true })
}

mkdirSync(out, { recursive: true })

copyFileSync(join(src, '404.html'), join(out, '404.html'))
copyFileSync(join(src, 'index.html'), join(out, 'index.html'))
copyFileSync(join(src, 'music.svg'), join(out, 'music.svg'))
