export const categories = [
  { id: 'cat-1', name: 'Electronics', slug: 'electronics' },
  { id: 'cat-2', name: 'Clothing', slug: 'clothing' },
  { id: 'cat-3', name: 'Home & Kitchen', slug: 'home-kitchen' },
  { id: 'cat-4', name: 'Sports', slug: 'sports' }
];

const generateProducts = () => {
  const products = [];
  const brands = ['Apple', 'Nike', 'Sony', 'Adidas', 'Samsung', 'LG', 'Puma', 'Yeti', 'Bose', 'Dyson'];
  const catSlugs = ['electronics', 'clothing', 'home-kitchen', 'sports'];
  
  for (let i = 1; i <= 35; i++) {
    const category = catSlugs[i % catSlugs.length];
    const brand = brands[i % brands.length];
    const isNew = i % 5 === 0;
    const isBestseller = i % 7 === 0;
    const price = Math.floor(Math.random() * 500) + 19;
    const hasDiscount = i % 3 === 0;
    
    const categoryImages = {
      electronics: [
        'https://images.unsplash.com/photo-1498049794561-7780e7231661?q=80&w=800&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=800&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1546868871-7041f2a55e12?q=80&w=800&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1583394838336-acd977736f90?q=80&w=800&auto=format&fit=crop'
      ],
      clothing: [
        'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=800&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?q=80&w=800&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?q=80&w=800&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1434389678232-04ce6c30df1c?q=80&w=800&auto=format&fit=crop'
      ],
      'home-kitchen': [
        'https://images.unsplash.com/photo-1556910103-1c02745aae4d?q=80&w=800&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?q=80&w=800&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1556911220-bff31c812dba?q=80&w=800&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1520256862855-398228c41684?q=80&w=800&auto=format&fit=crop'
      ],
      sports: [
        'https://images.unsplash.com/photo-1517649763962-0c623066013b?q=80&w=800&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1526512340740-9217d0159da9?q=80&w=800&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?q=80&w=800&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1515523110800-9415d13b84a8?q=80&w=800&auto=format&fit=crop'
      ]
    };
    
    const catImages = categoryImages[category];

    products.push({
      id: `prod-${i}`,
      slug: `product-${i}-${brand.toLowerCase()}-${category}`,
      name: `Premium ${brand} ${category === 'clothing' ? 'Jacket' : category === 'electronics' ? 'Device' : 'Item'} Model ${i}`,
      description: `Experience the best quality with this premium ${brand} product. Designed for durability and excellent performance. Perfect for everyday use and crafted with the highest standards in mind.`,
      price: price,
      compareAtPrice: hasDiscount ? price + Math.floor(Math.random() * 50) + 10 : null,
      currency: 'USD',
      category: category,
      brand: brand,
      images: [
        catImages[i % catImages.length],
        catImages[(i + 1) % catImages.length],
        catImages[(i + 2) % catImages.length]
      ],
      rating: (Math.random() * 2 + 3).toFixed(1), // 3.0 to 5.0
      reviewCount: Math.floor(Math.random() * 300) + 5,
      stock: Math.floor(Math.random() * 100),
      sku: `SKU-${brand.toUpperCase().substring(0,3)}-${i}000`,
      colors: ['Black', 'White', 'Silver'],
      sizes: category === 'clothing' ? ['S', 'M', 'L', 'XL'] : [],
      tags: [category, brand.toLowerCase(), 'premium'],
      featured: i % 10 === 0,
      bestseller: isBestseller,
      newArrival: isNew
    });
  }
  return products;
};

export const products = generateProducts();
