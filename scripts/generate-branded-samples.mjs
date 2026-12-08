import fs from 'node:fs'
import path from 'node:path'

const root = path.resolve(process.cwd())
const base = path.join(root, 'public', 'images', 'samples')
const colors = ['#F28CA2', '#F4C28B', '#C3A5CC', '#E8B18C', '#C89D7B', '#E99AA6', '#A9C9A0', '#BCA69D', '#E6CE8A', '#D8B7C6']
let updated = 0

for (const directory of fs.readdirSync(base, { withFileTypes: true }).filter((entry) => entry.isDirectory())) {
  const title = directory.name.split('-').map((word) => word.charAt(0).toUpperCase() + word.slice(1)).join(' ')
  for (const file of fs.readdirSync(path.join(base, directory.name)).filter((name) => name.endsWith('.svg'))) {
    const numberMatch = file.match(/^(\d{2})-/)
    const number = numberMatch ? Number(numberMatch[1]) : 1
    const color = colors[(number - 1) % colors.length]
    const dark = '#57372F'
    let presentation = ''

    if (number === 1) {
      presentation = `<rect x="205" y="195" width="390" height="430" rx="55" fill="#FFFDF8" stroke="${dark}" stroke-width="10"/><ellipse cx="400" cy="195" rx="195" ry="62" fill="${color}" stroke="#FFF" stroke-width="14"/><rect x="280" y="125" width="240" height="82" rx="18" fill="${dark}"/><text x="400" y="177" text-anchor="middle" fill="#FFF" font-family="Arial" font-size="28" font-weight="700">YUMBERRY</text>`
    } else if (number === 2) {
      presentation = `<rect x="260" y="170" width="280" height="480" rx="58" fill="#FFFDF8" stroke="${dark}" stroke-width="10"/><rect x="260" y="170" width="280" height="390" rx="58" fill="${color}"/><ellipse cx="400" cy="170" rx="140" ry="42" fill="${dark}"/><rect x="285" y="360" width="230" height="150" rx="18" fill="#FFF"/><text x="400" y="421" text-anchor="middle" fill="${dark}" font-family="Arial" font-size="26" font-weight="700">YUMBERRY</text>`
    } else if (number === 3) {
      presentation = `<rect x="300" y="145" width="200" height="520" rx="45" fill="#FFFDF8" stroke="#D7C0A8" stroke-width="12"/><rect x="300" y="145" width="200" height="430" rx="45" fill="${color}"/><ellipse cx="400" cy="145" rx="100" ry="34" fill="${dark}"/><circle cx="400" cy="390" r="78" fill="#FFF"/><text x="400" y="384" text-anchor="middle" fill="${dark}" font-family="Arial" font-size="22" font-weight="700">YUMBERRY</text><text x="400" y="414" text-anchor="middle" fill="${dark}" font-family="Arial" font-size="16">${title}</text>`
    } else if (number === 4) {
      presentation = `<path d="M220 250h360l-40 400c-8 55-55 85-140 85s-132-30-140-85Z" fill="${color}" stroke="${dark}" stroke-width="10"/><ellipse cx="400" cy="250" rx="180" ry="58" fill="#FFF"/><rect x="270" y="390" width="260" height="150" rx="20" fill="#FFF"/><text x="400" y="450" text-anchor="middle" fill="${dark}" font-family="Arial" font-size="28" font-weight="700">YUMBERRY</text><text x="400" y="487" text-anchor="middle" fill="${dark}" font-family="Arial" font-size="18">${title}</text>`
    } else if (number === 5) {
      presentation = `<ellipse cx="400" cy="585" rx="245" ry="70" fill="#D4B999"/><ellipse cx="400" cy="380" rx="250" ry="155" fill="#FFFDF8" stroke="${dark}" stroke-width="10"/><ellipse cx="400" cy="355" rx="210" ry="118" fill="${color}"/><path d="M300 300c70-70 170-20 170 55-55 45-140 45-170-55Z" fill="#FFF"/><text x="400" y="365" text-anchor="middle" fill="${dark}" font-family="Arial" font-size="24" font-weight="700">${title} YOGURT</text>`
    } else if (number === 6) {
      presentation = `<ellipse cx="400" cy="610" rx="220" ry="55" fill="#D5BFA7"/><path d="M220 300h360l-40 310c-10 55-60 85-140 85s-130-30-140-85Z" fill="#FFFDF8" stroke="${dark}" stroke-width="10"/><ellipse cx="400" cy="300" rx="180" ry="58" fill="${color}"/><circle cx="280" cy="260" r="48" fill="${color}" stroke="#FFF" stroke-width="8"/><circle cx="380" cy="215" r="55" fill="${color}" stroke="#FFF" stroke-width="8"/><circle cx="500" cy="260" r="42" fill="${color}" stroke="#FFF" stroke-width="8"/>`
    } else if (number === 7) {
      presentation = `<ellipse cx="400" cy="610" rx="220" ry="55" fill="#D5BFA7"/><path d="M220 300h360l-40 310c-10 55-60 85-140 85s-130-30-140-85Z" fill="#FFFDF8" stroke="${dark}" stroke-width="10"/><ellipse cx="400" cy="300" rx="180" ry="58" fill="${color}"/><path d="M260 360c90-90 190 90 280-10M250 450c110-90 220 70 300-20" fill="none" stroke="${color}" stroke-width="28"/><text x="400" y="530" text-anchor="middle" fill="${dark}" font-family="Arial" font-size="24" font-weight="700">${title} SWIRL</text>`
    } else if (number === 8) {
      presentation = `<ellipse cx="400" cy="610" rx="220" ry="55" fill="#D5BFA7"/><rect x="220" y="260" width="360" height="390" rx="50" fill="#FFFDF8" stroke="${dark}" stroke-width="10"/><rect x="220" y="260" width="360" height="95" rx="50" fill="${color}"/><rect x="220" y="355" width="360" height="95" fill="#FFF7EE"/><rect x="220" y="450" width="360" height="95" fill="${color}" opacity=".78"/><text x="400" y="565" text-anchor="middle" fill="${dark}" font-family="Arial" font-size="24" font-weight="700">LAYERED ${title}</text>`
    } else if (number === 9) {
      presentation = `<ellipse cx="400" cy="610" rx="220" ry="55" fill="#D5BFA7"/><ellipse cx="400" cy="360" rx="260" ry="150" fill="#FFFDF8" stroke="${dark}" stroke-width="10"/><ellipse cx="400" cy="335" rx="218" ry="112" fill="${color}"/><g fill="#C9A56A"><circle cx="285" cy="300" r="16"/><circle cx="330" cy="260" r="14"/><circle cx="480" cy="300" r="17"/><circle cx="520" cy="360" r="13"/><circle cx="390" cy="280" r="12"/></g><text x="400" y="355" text-anchor="middle" fill="${dark}" font-family="Arial" font-size="24" font-weight="700">YUMBERRY GRANOLA</text>`
    } else {
      presentation = `<rect x="185" y="210" width="430" height="430" rx="35" fill="#FFFDF8" stroke="${dark}" stroke-width="10"/><rect x="185" y="210" width="430" height="150" rx="35" fill="${dark}"/><text x="400" y="300" text-anchor="middle" fill="#FFF" font-family="Arial" font-size="34" font-weight="700">YUMBERRY</text><ellipse cx="400" cy="470" rx="150" ry="90" fill="${color}"/><text x="400" y="535" text-anchor="middle" fill="${dark}" font-family="Arial" font-size="22" font-weight="700">${title} YOGURT</text>`
    }

    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 800"><rect width="800" height="800" rx="36" fill="#FBF7F0"/>${presentation}<rect x="270" y="700" width="260" height="62" rx="31" fill="${dark}"/><text x="400" y="739" text-anchor="middle" fill="#FFF" font-family="Arial" font-size="21" font-weight="700">${title} YOGURT</text></svg>`
    fs.writeFileSync(path.join(base, directory.name, file), svg)
    updated += 1
  }
}

console.log(`Updated ${updated} branded yogurt sample assets`)
