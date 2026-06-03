import teeImg from '../assets/photos/tee.jpg'
import hoodieImg from '../assets/photos/hoodie.jpg'
import joggersImg from '../assets/photos/joggers.jpg'
import cargoImg from '../assets/photos/cargo.jpg'
import capImg from '../assets/photos/cap.jpg'
import bagImg from '../assets/photos/bag.jpg'
import socksImg from '../assets/photos/socks.jpg'
import beanieImg from '../assets/photos/beanie.jpg'

export const BRAND = {
  name: 'Northloom',
  currency: 'USD',
  freeShippingThreshold: 60,
  shippingFlatRate: 6.99,
  discountCodes: {
    WELCOME10: { type: 'percent', value: 10 },
  },
}

export const COLLECTIONS = [
  {
    handle: 'essentials',
    title: 'Essentials',
    description: 'Daily tees, tanks, and layers built to last.',
    tag: 'Core',
    image: teeImg,
  },
  {
    handle: 'hoodies',
    title: 'Hoodies',
    description: 'Heavyweight warmth with a clean, boxy fit.',
    tag: 'Best for winter',
    image: hoodieImg,
  },
  {
    handle: 'bottoms',
    title: 'Bottoms',
    description: 'Relaxed joggers and cargos designed for comfort.',
    tag: 'New fits',
    image: cargoImg,
  },
  {
    handle: 'accessories',
    title: 'Accessories',
    description: 'Caps, bags, socks - simple upgrades to every look.',
    tag: 'Finish',
    image: bagImg,
  },
]

export const PRODUCTS = [
  {
    id: 'tee-oversized',
    handle: 'oversized-essential-tee',
    title: 'Oversized Essential Tee',
    collection: 'essentials',
    image: teeImg,
    price: 32,
    compareAt: 44,
    badge: 'Bestseller',
    variants: ['Black', 'Grey', 'White'],
    sizes: ['S', 'M', 'L', 'XL'],
    details: [
      'Relaxed silhouette with clean finish',
      'Soft-touch cotton feel',
      'True-to-size oversized fit',
    ],
  },
  {
    id: 'hoodie-heavyweight',
    handle: 'heavyweight-hoodie',
    title: 'Heavyweight Hoodie',
    collection: 'hoodies',
    image: hoodieImg,
    price: 68,
    compareAt: 84,
    badge: 'Heavyweight',
    variants: ['Black', 'Charcoal'],
    sizes: ['S', 'M', 'L', 'XL'],
    details: [
      'Thick fleece blend for structure',
      'Minimal branding',
      'Warm, premium hand-feel',
    ],
  },
  {
    id: 'joggers-relaxed',
    handle: 'relaxed-joggers',
    title: 'Relaxed Joggers',
    collection: 'bottoms',
    image: joggersImg,
    price: 54,
    compareAt: 69,
    badge: 'New',
    variants: ['Black', 'Grey'],
    sizes: ['S', 'M', 'L', 'XL'],
    details: ['Relaxed taper', 'Deep pockets', 'Everyday comfort'],
  },
  {
    id: 'cargo-utility',
    handle: 'utility-cargo-pant',
    title: 'Utility Cargo Pant',
    collection: 'bottoms',
    image: cargoImg,
    price: 74,
    compareAt: 92,
    badge: 'Limited',
    variants: ['Black', 'Olive'],
    sizes: ['28', '30', '32', '34', '36'],
    details: ['Clean cargo profile', 'Durable weave', 'Comfort stretch'],
  },
  {
    id: 'cap-minimal',
    handle: 'minimal-cap',
    title: 'Minimal Cap',
    collection: 'accessories',
    image: capImg,
    price: 24,
    compareAt: 0,
    badge: 'Everyday',
    variants: ['Black'],
    sizes: ['One size'],
    details: ['Low-profile crown', 'Adjustable strap', 'Embroidered mark'],
  },
  {
    id: 'bag-crossbody',
    handle: 'crossbody-tech-bag',
    title: 'Crossbody Tech Bag',
    collection: 'accessories',
    image: bagImg,
    price: 46,
    compareAt: 0,
    badge: 'Organizer',
    variants: ['Black'],
    sizes: ['One size'],
    details: ['Water-resistant fabric', 'Cable + wallet pockets', 'Smooth zips'],
  },
  {
    id: 'socks-3pack',
    handle: 'crew-socks-3-pack',
    title: 'Crew Socks (3-Pack)',
    collection: 'accessories',
    image: socksImg,
    price: 18,
    compareAt: 0,
    badge: 'Bundle',
    variants: ['White', 'Black'],
    sizes: ['M', 'L'],
    details: ['Cushioned sole', 'Ribbed cuff', 'Breathable knit'],
  },
  {
    id: 'beanie-knit',
    handle: 'knit-beanie',
    title: 'Knit Beanie',
    collection: 'accessories',
    image: beanieImg,
    price: 22,
    compareAt: 0,
    badge: 'Cold weather',
    variants: ['Black'],
    sizes: ['One size'],
    details: ['Soft knit', 'Foldable cuff', 'Clean finish'],
  },
]

export function findProductByHandle(handle) {
  return PRODUCTS.find((p) => p.handle === handle) || null
}
