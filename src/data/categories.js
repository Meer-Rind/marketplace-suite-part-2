// Local structured datasets used by the mock AI engines.
// Each category carries realistic keyword fragments, price bands, and
// image-analysis tendencies so generated output matches the product entered.

export const CATEGORIES = {
  perfumes: {
    label: 'Perfumes & Fragrances',
    matchTerms: ['perfume', 'cologne', 'fragrance', 'edp', 'edt', 'eau de', 'sauvage', 'scent', 'parfum'],
    primary: ['eau de parfum', 'eau de toilette', 'mens cologne', 'womens perfume', 'fragrance gift set'],
    modifiers: ['for men', 'for women', 'travel size', 'gift set', 'long lasting', 'original', 'sample size', 'discovery set'],
    buyerIntent: ['best {p} for date night', 'buy {p} online', '{p} authentic', 'cheap {p} deal', '{p} near me'],
    backend: ['scent', 'notes', 'woody', 'citrus', 'niche fragrance', 'designer', 'unisex', 'atomizer', 'ml bottle'],
    trending: ['fall fragrance 2026', 'clean scent trend', 'niche perfume houses', 'refillable perfume'],
    priceBand: [35, 180],
    avgVolume: [8000, 60000],
  },
  electronics: {
    label: 'Electronics & Gadgets',
    matchTerms: ['mouse', 'keyboard', 'headphone', 'earbud', 'charger', 'cable', 'speaker', 'monitor', 'laptop', 'electronics', 'wireless', 'bluetooth'],
    primary: ['wireless mouse', 'bluetooth headphones', 'usb c charger', 'gaming keyboard', 'portable speaker'],
    modifiers: ['rechargeable', 'ergonomic', 'noise cancelling', 'fast charging', 'RGB', 'silent click', 'travel'],
    buyerIntent: ['best {p} 2026', '{p} vs wired', 'buy {p} cheap', '{p} for office', '{p} for gaming'],
    backend: ['dpi', 'usb receiver', 'battery life', 'plug and play', 'compatible', 'driver-free', 'ambidextrous'],
    trending: ['ergonomic office setup', 'silent click mouse', 'low latency wireless', 'usb-c everything'],
    priceBand: [12, 90],
    avgVolume: [15000, 90000],
  },
  fashion: {
    label: 'Fashion & Apparel',
    matchTerms: ['shirt', 'dress', 'jeans', 'jacket', 'hoodie', 'sneakers', 'shoes', 'apparel', 'clothing', 't-shirt'],
    primary: ['graphic t-shirt', 'slim fit jeans', 'oversized hoodie', 'running sneakers', 'summer dress'],
    modifiers: ['plus size', 'unisex', 'cotton', 'streetwear', 'breathable', 'limited edition', 'eco friendly'],
    buyerIntent: ['{p} outfit ideas', 'buy {p} online', '{p} size guide', '{p} on sale', 'best {p} brand'],
    backend: ['fabric', 'true to size', 'machine washable', 'stretch fit', 'seasonal', 'casual wear'],
    trending: ['Y2K fashion revival', 'sustainable streetwear', 'oversized fits', 'capsule wardrobe'],
    priceBand: [15, 90],
    avgVolume: [10000, 70000],
  },
  kitchen: {
    label: 'Kitchen & Dining',
    matchTerms: ['pan', 'pot', 'knife', 'blender', 'cookware', 'kitchen', 'utensil', 'air fryer', 'cutting board'],
    primary: ['non stick frying pan', 'stainless steel knife set', 'countertop air fryer', 'glass food container set'],
    modifiers: ['dishwasher safe', 'oven safe', 'space saving', 'BPA free', 'heavy duty', 'induction compatible'],
    buyerIntent: ['best {p} for small kitchen', 'buy {p} set', '{p} vs cast iron', '{p} review'],
    backend: ['non toxic', 'scratch resistant', 'even heating', 'ergonomic handle', 'stackable'],
    trending: ['air fryer meal prep', 'sustainable cookware', 'minimalist kitchen tools'],
    priceBand: [18, 120],
    avgVolume: [9000, 55000],
  },
  beauty: {
    label: 'Beauty & Skincare',
    matchTerms: ['serum', 'moisturizer', 'skincare', 'makeup', 'lipstick', 'foundation', 'cream', 'cleanser', 'beauty'],
    primary: ['vitamin c serum', 'hydrating face moisturizer', 'matte liquid lipstick', 'gentle daily cleanser'],
    modifiers: ['cruelty free', 'vegan', 'fragrance free', 'for sensitive skin', 'dermatologist tested', 'travel size'],
    buyerIntent: ['best {p} for acne', 'buy {p} online', '{p} before and after', '{p} routine'],
    backend: ['paraben free', 'non comedogenic', 'clean beauty', 'skin barrier', 'daily use'],
    trending: ['glass skin routine', 'clean beauty movement', 'skinimalism', 'barrier repair skincare'],
    priceBand: [10, 65],
    avgVolume: [12000, 80000],
  },
  sports: {
    label: 'Sports & Outdoors',
    matchTerms: ['yoga', 'dumbbell', 'resistance band', 'fitness', 'gym', 'sports', 'bike', 'tent', 'hiking'],
    primary: ['adjustable dumbbell set', 'yoga mat', 'resistance bands set', 'insulated water bottle', 'camping tent'],
    modifiers: ['non slip', 'lightweight', 'foldable', 'heavy duty', 'quick dry', 'all weather'],
    buyerIntent: ['best {p} for beginners', 'buy {p} for home gym', '{p} size guide', '{p} review'],
    backend: ['portable', 'durable', 'anti tear', 'eco friendly material', 'travel friendly'],
    trending: ['home gym setup 2026', 'outdoor fitness trend', 'minimalist camping gear'],
    priceBand: [15, 150],
    avgVolume: [7000, 45000],
  },
  jewelry: {
    label: 'Jewelry & Accessories',
    matchTerms: ['necklace', 'ring', 'bracelet', 'earrings', 'jewelry', 'pendant', 'gold', 'silver'],
    primary: ['sterling silver necklace', 'gold plated hoop earrings', 'minimalist ring', 'personalized name bracelet'],
    modifiers: ['hypoallergenic', 'waterproof', 'gift for her', 'engraved', 'dainty', '18k gold plated'],
    buyerIntent: ['best {p} gift idea', 'buy {p} online', '{p} that doesn\'t tarnish', '{p} for anniversary'],
    backend: ['tarnish resistant', 'adjustable size', 'gift box included', 'nickel free'],
    trending: ['dainty layered jewelry', 'personalized gifts trend', 'waterproof everyday jewelry'],
    priceBand: [12, 95],
    avgVolume: [8000, 50000],
  },
  home: {
    label: 'Home & Living',
    matchTerms: ['candle', 'pillow', 'rug', 'lamp', 'decor', 'home', 'furniture', 'storage', 'organizer'],
    primary: ['scented soy candle', 'throw pillow cover', 'area rug', 'led desk lamp', 'closet organizer'],
    modifiers: ['minimalist', 'boho', 'space saving', 'modern', 'handmade', 'set of 2'],
    buyerIntent: ['best {p} for small apartment', 'buy {p} online', '{p} decor ideas', '{p} on sale'],
    backend: ['machine washable', 'easy assembly', 'non toxic', 'multi purpose', 'stackable'],
    trending: ['cozy minimalism decor', 'small space organization', 'warm neutral home trend'],
    priceBand: [12, 80],
    avgVolume: [6000, 40000],
  },
  office: {
    label: 'Office & Productivity',
    matchTerms: ['desk', 'chair', 'planner', 'notebook', 'office', 'organizer', 'pen', 'monitor stand'],
    primary: ['ergonomic office chair', 'standing desk converter', 'daily planner notebook', 'monitor stand riser'],
    modifiers: ['adjustable', 'compact', 'ergonomic', 'space saving', 'lumbar support', 'wood finish'],
    buyerIntent: ['best {p} for wfh', 'buy {p} online', '{p} vs standing desk', '{p} review'],
    backend: ['ergonomic design', 'easy assembly', 'sturdy build', 'cable management', 'desk accessory'],
    trending: ['wfh ergonomic setup', 'productivity planner trend', 'minimalist desk setup'],
    priceBand: [15, 220],
    avgVolume: [7000, 42000],
  },
  generic: {
    label: 'General Merchandise',
    matchTerms: [],
    primary: ['premium quality product', 'best seller item', 'everyday essential', 'top rated product'],
    modifiers: ['durable', 'lightweight', 'best value', 'high quality', 'bestseller', 'customer favorite'],
    buyerIntent: ['best {p} 2026', 'buy {p} online', '{p} reviews', '{p} deal'],
    backend: ['reliable', 'value pack', 'top rated', 'everyday use', 'high demand'],
    trending: ['trending on marketplace', 'top seller this month', 'rising demand product'],
    priceBand: [10, 60],
    avgVolume: [4000, 30000],
  },
}

export const MARKETPLACES = [
  { value: 'amazon', label: 'Amazon', feePct: 0.15 },
  { value: 'etsy', label: 'Etsy', feePct: 0.065 },
  { value: 'ebay', label: 'eBay', feePct: 0.13 },
  { value: 'shopify', label: 'Shopify', feePct: 0.029 },
  { value: 'walmart', label: 'Walmart Marketplace', feePct: 0.15 },
  { value: 'noon', label: 'Noon', feePct: 0.14 },
]

export function detectCategory(productTitle = '') {
  const title = productTitle.toLowerCase().trim()
  if (!title) return CATEGORIES.generic

  let bestMatch = null
  let bestScore = 0

  for (const key of Object.keys(CATEGORIES)) {
    if (key === 'generic') continue
    const cat = CATEGORIES[key]
    const score = cat.matchTerms.reduce((acc, term) => (title.includes(term) ? acc + term.length : acc), 0)
    if (score > bestScore) {
      bestScore = score
      bestMatch = key
    }
  }

  return bestMatch ? { key: bestMatch, ...CATEGORIES[bestMatch] } : { key: 'generic', ...CATEGORIES.generic }
}

export function getCategoryByKey(key) {
  return { key, ...(CATEGORIES[key] || CATEGORIES.generic) }
}
