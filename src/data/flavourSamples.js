import { products } from './products.js'
import { flavourPhotos } from './flavourPhotos.js'

const sampleImageOverrides = {
  'YGT-001-S01': '/images/samples/strawberry/01-transparent-glass-jar.jpg',
  'YGT-001-S02': '/images/samples/strawberry/02-branded-plastic-bottle.jpg',
  'YGT-001-S06': '/images/samples/strawberry/06-fresh-fruit-toppings.png',
  'YGT-003-S05': '/images/samples/blueberry/05-creamy-serving-bowl.png',
}

const presentationStyles = [
  ['glass-jar', 'Transparent glass jar'],
  ['plastic-bottle', 'Branded plastic bottle'],
  ['premium-bottle', 'Premium glass bottle'],
  ['takeaway-cup', 'Takeaway cup'],
  ['serving-bowl', 'Creamy serving bowl'],
  ['fresh-fruit', 'Fresh fruit toppings'],
  ['fruit-swirls', 'Fruit swirl presentation'],
  ['layered', 'Layered yogurt'],
  ['granola', 'Granola topping'],
  ['premium-pack', 'Premium packaging'],
]

export const flavourSamples = products.flatMap((product) =>
  presentationStyles.map(([style, name], index) => {
    const flavourSlug = product.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')
    return {
      id: `${product.id}-S${String(index + 1).padStart(2, '0')}`,
      flavourId: product.id,
      name: `${name} - ${product.name}`,
      image: sampleImageOverrides[`${product.id}-S${String(index + 1).padStart(2, '0')}`]
        || (index === 5 ? flavourPhotos[flavourSlug] : null)
        || `/images/samples/${flavourSlug}/${String(index + 1).padStart(2, '0')}-${style}.svg`,
      presentation: name,
      style,
      description: `A distinct ${name.toLowerCase()} presentation of ${product.name} yogurt.`,
      available: product.available,
    }
  })
)

export const presentationOptions = presentationStyles.map(([, name]) => name)
export function getSamplesForFlavour(flavourId) {
  return flavourSamples.filter((sample) => sample.flavourId === flavourId)
}
