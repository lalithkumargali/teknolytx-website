import fs from 'fs'
import path from 'path'
import sharp from 'sharp'

async function makeWhiteTransparent(inputPath, outputPath, threshold = 245) {
  // Load image as raw RGBA pixels
  const { data, info } = await sharp(inputPath)
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true })

  const { width, height, channels } = info
  if (channels !== 4) {
    throw new Error(`Expected 4 channels (RGBA), got ${channels}`)
  }

  const out = Buffer.from(data) // copy
  // For each pixel, if it's close to white, set alpha to 0
  for (let i = 0; i < out.length; i += 4) {
    const r = out[i]
    const g = out[i + 1]
    const b = out[i + 2]
    // near-white threshold
    if (r >= threshold && g >= threshold && b >= threshold) {
      out[i + 3] = 0 // transparent
    }
  }

  await sharp(out, { raw: { width, height, channels: 4 } })
    .png()
    .toFile(outputPath)
}

async function run() {
  const root = process.cwd()
  const input = path.join(root, 'public', 'LOGO.png')
  const output = path.join(root, 'public', 'logo-transparent.png')

  if (!fs.existsSync(input)) {
    console.error(`Input not found: ${input}`)
    process.exit(1)
  }

  console.log('Converting white background to transparent...')
  await makeWhiteTransparent(input, output)
  console.log(`Done. Wrote: ${output}`)
}

run().catch((err) => {
  console.error(err)
  process.exit(1)
})
