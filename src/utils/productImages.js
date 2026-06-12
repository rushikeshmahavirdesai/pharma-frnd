const categoryImages = {
  tablets: '/images/vectors/product-tablet.svg',
  capsules: '/images/vectors/product-capsule.svg',
  syrups: '/images/vectors/product-syrup.svg',
  injectables: '/images/vectors/product-injectable.svg',
  nutraceuticals: '/images/vectors/product-nutraceutical.svg',
}

export function getProductImage(product) {
  if (product.image?.startsWith('/images/products/')) return product.image
  if (product.image?.startsWith('/images/vectors/')) return product.image
  return categoryImages[product.category] || categoryImages.tablets
}
