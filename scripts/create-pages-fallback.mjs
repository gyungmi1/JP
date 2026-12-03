import { copyFile, access } from 'node:fs/promises'
import { join } from 'node:path'

const outputDirectory = join(process.cwd(), 'dist')
const indexFile = join(outputDirectory, 'index.html')
const fallbackFile = join(outputDirectory, '404.html')

await access(indexFile)
await copyFile(indexFile, fallbackFile)
console.log('GitHub Pages SPA fallback created: dist/404.html')
