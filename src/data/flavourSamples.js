import { products } from './products.js'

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
      image: `/images/samples/${flavourSlug}/${String(index + 1).padStart(2, '0')}-${style}.svg`,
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
