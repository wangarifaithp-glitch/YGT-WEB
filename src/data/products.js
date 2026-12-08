import { categories } from './categories.js'

const priceGroups = {
  'Classic and Fruity': { '250ml': 100, '500ml': 180, '1 litre': 330 },
  'Tropical and Exotic': { '250ml': 120, '500ml': 210, '1 litre': 380 },
  'Dessert Inspired': { '250ml': 130, '500ml': 230, '1 litre': 420 },
  'Premium and Mixed': { '250ml': 150, '500ml': 260, '1 litre': 480 },
}

const catalogue = [
  ['Classic and Fruity','Strawberry','Juicy berries blended into silky, naturally sweet yogurt.'],
  ['Classic and Fruity','Mango','Golden mango with a smooth, tropical creaminess.'],
  ['Classic and Fruity','Blueberry','Ripe blueberries folded into a rich cultured base.'],
  ['Classic and Fruity','Peach','Sun-ripened peach flavour with a delicate finish.'],
  ['Classic and Fruity','Passion Fruit','Bright, tangy passion fruit with fragrant notes.'],
  ['Classic and Fruity','Banana','Creamy banana yogurt with mellow natural sweetness.'],
  ['Classic and Fruity','Pineapple','Fresh pineapple notes in a refreshing yogurt blend.'],
  ['Classic and Fruity','Raspberry','Ripe raspberries blended into smooth, naturally tangy yogurt.'],
  ['Tropical and Exotic','Coconut','Silky coconut flavor with a cool tropical finish.'],
  ['Tropical and Exotic','Watermelon','Light, juicy watermelon flavor for refreshing breaks.'],
  ['Tropical and Exotic','Tropical Mix','A vibrant blend of pineapple, mango and exotic fruit.'],
  ['Tropical and Exotic','Kiwi','Zesty kiwi with a lively sweet-tart balance.'],
  ['Tropical and Exotic','Guava','Fragrant guava blended with smooth cultured yogurt.'],
  ['Tropical and Exotic','Lychee','Delicate lychee sweetness with a floral finish.'],
  ['Tropical and Exotic','Papaya','Soft papaya notes in a creamy tropical blend.'],
  ['Dessert Inspired','Chocolate','Deep chocolate richness in a velvety yogurt.'],
  ['Dessert Inspired','Caramel','Golden caramel with a balanced creamy sweetness.'],
  ['Dessert Inspired','Cookies and Cream','Crushed cookie pieces in classic creamy yogurt.'],
  ['Dessert Inspired','Coffee','Smooth coffee flavor with a rich, mellow finish.'],
  ['Dessert Inspired','Honey','Floral honey gently folded into fresh yogurt.'],
  ['Dessert Inspired','Peanut Butter','Nutty peanut butter in a rich, creamy yogurt.'],
  ['Dessert Inspired','Vanilla','Classic Madagascan-style vanilla and cultured cream.'],
  ['Premium and Mixed','Strawberry Banana','Strawberry and banana in a perfectly balanced blend.'],
  ['Premium and Mixed','Mango Passion','Mango and passion fruit with bright tropical notes.'],
  ['Premium and Mixed','Blueberry Vanilla','Juicy blueberries meet smooth vanilla yogurt.'],
  ['Premium and Mixed','Chocolate Coconut','Chocolate richness softened by tropical coconut.'],
  ['Premium and Mixed','Honey Almond','Floral honey and roasted almond in creamy yogurt.'],
  ['Premium and Mixed','Apple Cinnamon','Warm cinnamon spice with crisp apple flavor.'],
  ['Premium and Mixed','Mixed Berry','A vibrant medley of strawberry, blueberry and raspberry.'],
  ['Premium and Mixed','Lemon Cheesecake','Bright lemon curd notes meet a smooth cheesecake-inspired yogurt.'],
  ['Premium and Mixed','Mango Coconut','Golden mango and creamy coconut in a tropical blend.'],
  ['Premium and Mixed','Strawberry Cheesecake','Juicy strawberry layered with sweet cheesecake flavor.'],
]

const imageOverrides = {
  strawberry: '/images/strawberry-yogurt.jpg',
  raspberry: '/images/berry-breakfast.jpg',
  'mixed-berry': '/images/berry-breakfast.jpg',
  'strawberry-banana': '/images/strawberry-parfait.jpg',
  'strawberry-cheesecake': '/images/strawberry-yogurt.jpg',
  'mango-coconut': '/images/strawberry-parfait.jpg',
  'lemon-cheesecake': '/images/berry-yogurt-bowl.jpg',
}

export const products = catalogue.map(([category, name, description], index) => {
  const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, '-')
  const categoryInfo = categories.find((item) => item.key === category)
  return {
    id: `YGT-${String(index + 1).padStart(3, '0')}`,
    name,
    category,
    categoryId: categoryInfo.id,
    description,
    image: imageOverrides[slug] || `/images/samples/${slug}/01-transparent-glass-jar.svg`,
    availableSizes: ['250ml', '500ml', '1 litre'],
    prices: priceGroups[category],
    available: true,
    featured: [0, 1, 6, 8, 14, 20, 21, 27].includes(index),
    bestseller: [0, 2, 14, 20, 24, 27].includes(index),
    popularity: 100 - index,
    stock: 28 - (index % 9),
  }
})
