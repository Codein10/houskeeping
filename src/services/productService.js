// src/services/productService.js
const products = [
  {
    id: 1,
    name: 'Premium Floor Broom',
    price: 299,
    originalPrice: 399,
    discount: 25,
    image: 'https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=400&h=300&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=400&h=300&fit=crop',
      'https://images.unsplash.com/photo-1584464491033-06628f3a6b7b?w=400&h=300&fit=crop'
    ],
    description: 'Heavy-duty floor broom with synthetic bristles perfect for indoor and outdoor cleaning.',
    category: 'cleaning-tools',
    rating: 4.5,
    reviews: 128,
    sku: 'BR001',
    features: [
      'Synthetic bristles for durability',
      'Comfortable grip handle',
      'Suitable for all floor types',
      'Easy to clean and maintain'
    ],
    specifications: {
      'Material': 'Synthetic bristles, Wood handle',
      'Length': '120cm',
      'Weight': '0.5kg',
      'Warranty': '6 months'
    }
  },
  {
    id: 2,
    name: 'Microfiber Spin Mop',
    price: 599,
    originalPrice: 799,
    discount: 25,
    image: 'https://images.unsplash.com/photo-1565688534245-05d6b5be184a?w=400&h=300&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1565688534245-05d6b5be184a?w=400&h=300&fit=crop',
      'https://images.unsplash.com/photo-1584464491033-06628f3a6b7b?w=400&h=300&fit=crop',
      'https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=400&h=300&fit=crop'
    ],
    description: '360-degree spin mop with microfiber head and self-wringing bucket.',
    category: 'cleaning-tools',
    rating: 4.7,
    reviews: 95,
    sku: 'MP002',
    features: [
      '360-degree spinning head',
      'Microfiber technology',
      'Self-wringing bucket included',
      'Hands-free wringing mechanism',
      'Suitable for wet and dry cleaning'
    ],
    specifications: {
      'Material': 'Microfiber, Stainless steel, Plastic',
      'Mop Head Diameter': '18cm',
      'Handle Length': '130cm',
      'Bucket Capacity': '8L',
      'Weight': '2.1kg',
      'Warranty': '1 year'
    }
  },
  {
    id: 3,
    name: 'Multi-Surface Cleaner Spray',
    price: 149,
    originalPrice: 199,
    discount: 25,
    image: 'https://images.unsplash.com/photo-1563453392212-326f5e854473?w=400&h=300&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1563453392212-326f5e854473?w=400&h=300&fit=crop',
      'https://images.unsplash.com/photo-1584464491033-06628f3a6b7b?w=400&h=300&fit=crop'
    ],
    description: 'All-purpose cleaner suitable for glass, wood, metal, and plastic surfaces.',
    category: 'cleaning-solutions',
    rating: 4.3,
    reviews: 67,
    sku: 'CS003',
    features: [
      'Safe for all surfaces',
      'Streak-free formula',
      'Pleasant fresh scent',
      'Easy spray application',
      'Eco-friendly ingredients'
    ],
    specifications: {
      'Volume': '500ml',
      'Type': 'Spray bottle',
      'Fragrance': 'Fresh lemon',
      'pH Level': '7.0',
      'Warranty': '3 months'
    }
  },
  {
    id: 4,
    name: 'Vacuum Cleaner Handheld',
    price: 1299,
    originalPrice: 1599,
    discount: 19,
    image: 'https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=400&h=300&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=400&h=300&fit=crop',
      'https://images.unsplash.com/photo-1565688534245-05d6b5be184a?w=400&h=300&fit=crop',
      'https://images.unsplash.com/photo-1584464491033-06628f3a6b7b?w=400&h=300&fit=crop'
    ],
    description: 'Compact cordless handheld vacuum cleaner with powerful suction for quick cleanups.',
    category: 'vacuum-cleaners',
    rating: 4.6,
    reviews: 203,
    sku: 'VC004',
    features: [
      'Cordless operation',
      'Powerful 15000Pa suction',
      'HEPA filtration system',
      '30-minute runtime',
      'Multiple attachments included',
      'LED dust detection light'
    ],
    specifications: {
      'Battery Life': '30 minutes',
      'Charging Time': '3 hours',
      'Suction Power': '15000Pa',
      'Dust Capacity': '0.4L',
      'Weight': '1.2kg',
      'Noise Level': '<70dB',
      'Warranty': '2 years'
    }
  },
  {
    id: 5,
    name: 'Scrub Brush Set',
    price: 199,
    originalPrice: 249,
    discount: 20,
    image: 'https://images.unsplash.com/photo-1584464491033-06628f3a6b7b?w=400&h=300&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1584464491033-06628f3a6b7b?w=400&h=300&fit=crop',
      'https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=400&h=300&fit=crop'
    ],
    description: 'Set of 4 different sized scrub brushes for various cleaning tasks.',
    category: 'cleaning-tools',
    rating: 4.2,
    reviews: 84,
    sku: 'SB005',
    features: [
      '4 different brush sizes',
      'Ergonomic handles',
      'Durable bristles',
      'Multi-purpose use',
      'Easy to clean'
    ],
    specifications: {
      'Set Contents': '4 brushes (XS, S, M, L)',
      'Material': 'Plastic handle, Nylon bristles',
      'Largest Brush': '15cm length',
      'Smallest Brush': '5cm length',
      'Warranty': '6 months'
    }
  },
  {
    id: 6,
    name: 'Glass Cleaner Professional',
    price: 129,
    originalPrice: 159,
    discount: 19,
    image: 'https://images.unsplash.com/photo-1563453392212-326f5e854473?w=400&h=300&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1563453392212-326f5e854473?w=400&h=300&fit=crop'
    ],
    description: 'Professional-grade glass cleaner for crystal clear, streak-free results.',
    category: 'cleaning-solutions',
    rating: 4.8,
    reviews: 156,
    sku: 'GC006',
    features: [
      'Streak-free formula',
      'Ammonia-free',
      'Quick-drying',
      'Safe for tinted windows',
      'Professional strength'
    ],
    specifications: {
      'Volume': '750ml',
      'Type': 'Trigger spray',
      'Drying Time': '30 seconds',
      'Surface Compatibility': 'All glass types',
      'Warranty': '6 months'
    }
  },
  {
    id: 7,
    name: 'Kitchen Scrubber Set',
    price: 89,
    originalPrice: 119,
    discount: 25,
    image: 'https://images.unsplash.com/photo-1584464491033-06628f3a6b7b?w=400&h=300&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1584464491033-06628f3a6b7b?w=400&h=300&fit=crop'
    ],
    description: 'Set of 3 kitchen scrubbers for different cleaning tasks.',
    category: 'cleaning-tools',
    rating: 4.1,
    reviews: 45,
    sku: 'KS007',
    features: [
      '3 different scrubber types',
      'Safe for non-stick surfaces',
      'Durable and long-lasting',
      'Easy to clean and maintain'
    ],
    specifications: {
      'Set Contents': '3 scrubbers',
      'Material': 'Nylon and plastic',
      'Warranty': '3 months'
    }
  },
  {
    id: 8,
    name: 'Floor Cleaner Concentrate',
    price: 199,
    originalPrice: 249,
    discount: 20,
    image: 'https://images.unsplash.com/photo-1563453392212-326f5e854473?w=400&h=300&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1563453392212-326f5e854473?w=400&h=300&fit=crop'
    ],
    description: 'Concentrated floor cleaner for all types of flooring.',
    category: 'cleaning-solutions',
    rating: 4.4,
    reviews: 78,
    sku: 'FC008',
    features: [
      'Concentrated formula',
      'Safe for all floor types',
      'Long-lasting shine',
      'Pleasant fragrance'
    ],
    specifications: {
      'Volume': '1L concentrate',
      'Dilution': '1:10 ratio',
      'Coverage': 'Up to 100 sq ft per dilution',
      'Warranty': '6 months'
    }
  },
  {
    id: 9,
    name: 'Bathroom Cleaner',
    price: 179,
    originalPrice: 229,
    discount: 22,
    image: 'https://images.unsplash.com/photo-1563453392212-326f5e854473?w=400&h=300&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1563453392212-326f5e854473?w=400&h=300&fit=crop'
    ],
    description: 'Powerful bathroom cleaner for tiles, sinks, and fixtures.',
    category: 'bathroom-cleaning',
    rating: 4.6,
    reviews: 92,
    sku: 'BC009',
    features: [
      'Removes soap scum and hard water stains',
      'Safe for all bathroom surfaces',
      'Fresh mint fragrance',
      'Anti-bacterial formula'
    ],
    specifications: {
      'Volume': '750ml',
      'Type': 'Spray bottle',
      'Fragrance': 'Fresh mint',
      'Warranty': '6 months'
    }
  },
  {
    id: 10,
    name: 'Laundry Detergent',
    price: 299,
    originalPrice: 399,
    discount: 25,
    image: 'https://images.unsplash.com/photo-1563453392212-326f5e854473?w=400&h=300&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1563453392212-326f5e854473?w=400&h=300&fit=crop'
    ],
    description: 'Premium laundry detergent for all fabric types.',
    category: 'laundry-care',
    rating: 4.7,
    reviews: 156,
    sku: 'LD010',
    features: [
      'Suitable for all fabric types',
      'Long-lasting freshness',
      'Stain removal technology',
      'Eco-friendly formula'
    ],
    specifications: {
      'Volume': '2.5L',
      'Loads': 'Up to 25 loads',
      'Type': 'Liquid detergent',
      'Warranty': '12 months'
    }
  },
  {
    id: 11,
    name: 'Dishwashing Liquid',
    price: 89,
    originalPrice: 119,
    discount: 25,
    image: 'https://images.unsplash.com/photo-1563453392212-326f5e854473?w=400&h=300&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1563453392212-326f5e854473?w=400&h=300&fit=crop'
    ],
    description: 'Gentle yet effective dishwashing liquid.',
    category: 'kitchen-cleaning',
    rating: 4.3,
    reviews: 78,
    sku: 'DL011',
    features: [
      'Gentle on hands',
      'Cuts through grease',
      'Long-lasting suds',
      'Safe for all dishware'
    ],
    specifications: {
      'Volume': '500ml',
      'Type': 'Liquid',
      'Fragrance': 'Lemon fresh',
      'Warranty': '6 months'
    }
  },
  {
    id: 12,
    name: 'Air Freshener Spray',
    price: 129,
    originalPrice: 159,
    discount: 19,
    image: 'https://images.unsplash.com/photo-1563453392212-326f5e854473?w=400&h=300&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1563453392212-326f5e854473?w=400&h=300&fit=crop'
    ],
    description: 'Long-lasting air freshener for home and office.',
    category: 'air-fresheners',
    rating: 4.4,
    reviews: 67,
    sku: 'AF012',
    features: [
      'Long-lasting fragrance',
      'Non-toxic formula',
      'Suitable for all rooms',
      'Eco-friendly packaging'
    ],
    specifications: {
      'Volume': '300ml',
      'Type': 'Spray',
      'Fragrance': 'Ocean breeze',
      'Duration': 'Up to 8 hours',
      'Warranty': '6 months'
    }
  },
  {
    id: 13,
    name: 'Dusting Cloth Set',
    price: 149,
    originalPrice: 199,
    discount: 25,
    image: 'https://images.unsplash.com/photo-1584464491033-06628f3a6b7b?w=400&h=300&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1584464491033-06628f3a6b7b?w=400&h=300&fit=crop'
    ],
    description: 'Set of 5 microfiber dusting cloths for effective cleaning.',
    category: 'cleaning-tools',
    rating: 4.5,
    reviews: 89,
    sku: 'DC013',
    features: [
      '5 microfiber cloths',
      'Lint-free cleaning',
      'Reusable and washable',
      'Suitable for all surfaces'
    ],
    specifications: {
      'Set Contents': '5 cloths',
      'Material': 'Microfiber',
      'Size': '30cm x 30cm each',
      'Warranty': '12 months'
    }
  },
  {
    id: 14,
    name: 'Trash Bags',
    price: 199,
    originalPrice: 249,
    discount: 20,
    image: 'https://images.unsplash.com/photo-1584464491033-06628f3a6b7b?w=400&h=300&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1584464491033-06628f3a6b7b?w=400&h=300&fit=crop'
    ],
    description: 'Heavy-duty trash bags for kitchen and household use.',
    category: 'waste-management',
    rating: 4.2,
    reviews: 134,
    sku: 'TB014',
    features: [
      'Heavy-duty construction',
      'Leak-proof design',
      'Drawstring closure',
      'Suitable for all trash cans'
    ],
    specifications: {
      'Pack Size': '50 bags',
      'Capacity': '13 gallons each',
      'Material': 'High-density polyethylene',
      'Warranty': '6 months'
    }
  },
  {
    id: 15,
    name: 'Storage Bins Set',
    price: 399,
    originalPrice: 499,
    discount: 20,
    image: 'https://images.unsplash.com/photo-1584464491033-06628f3a6b7b?w=400&h=300&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1584464491033-06628f3a6b7b?w=400&h=300&fit=crop'
    ],
    description: 'Set of 3 collapsible storage bins for home organization.',
    category: 'storage-organization',
    rating: 4.6,
    reviews: 67,
    sku: 'SB015',
    features: [
      '3 collapsible bins',
      'Stackable design',
      'Easy to clean',
      'Space-saving when collapsed'
    ],
    specifications: {
      'Set Contents': '3 bins',
      'Material': 'Fabric and plastic',
      'Sizes': 'Small, Medium, Large',
      'Warranty': '12 months'
    }
  },
  {
    id: 16,
    name: 'Dishwasher Tablets',
    price: 249,
    originalPrice: 299,
    discount: 17,
    image: 'https://images.unsplash.com/photo-1563453392212-326f5e854473?w=400&h=300&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1563453392212-326f5e854473?w=400&h=300&fit=crop'
    ],
    description: 'Powerful dishwasher tablets for sparkling clean dishes.',
    category: 'kitchen-cleaning',
    rating: 4.5,
    reviews: 112,
    sku: 'DT016',
    features: [
      'All-in-one formula',
      'Removes tough stains',
      'Fresh lemon scent',
      'Suitable for all dishwashers'
    ],
    specifications: {
      'Pack Size': '30 tablets',
      'Type': 'Dishwasher tablets',
      'Fragrance': 'Fresh lemon',
      'Warranty': '6 months'
    }
  },
  {
    id: 17,
    name: 'Kitchen Sponge Set',
    price: 79,
    originalPrice: 99,
    discount: 20,
    image: 'https://images.unsplash.com/photo-1584464491033-06628f3a6b7b?w=400&h=300&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1584464491033-06628f3a6b7b?w=400&h=300&fit=crop'
    ],
    description: 'Set of 6 high-quality kitchen sponges.',
    category: 'kitchen-cleaning',
    rating: 4.2,
    reviews: 67,
    sku: 'KS017',
    features: [
      '6 sponges included',
      'Durable and long-lasting',
      'Safe for all surfaces',
      'Quick-drying design'
    ],
    specifications: {
      'Pack Size': '6 sponges',
      'Material': 'Cellulose and polyester',
      'Size': 'Standard kitchen sponge',
      'Warranty': '3 months'
    }
  },
  {
    id: 18,
    name: 'Toilet Bowl Cleaner',
    price: 159,
    originalPrice: 199,
    discount: 20,
    image: 'https://images.unsplash.com/photo-1563453392212-326f5e854473?w=400&h=300&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1563453392212-326f5e854473?w=400&h=300&fit=crop'
    ],
    description: 'Powerful toilet bowl cleaner with long-lasting freshness.',
    category: 'bathroom-cleaning',
    rating: 4.4,
    reviews: 89,
    sku: 'TBC018',
    features: [
      'Removes tough stains',
      'Long-lasting freshness',
      'Safe for septic systems',
      'Easy application'
    ],
    specifications: {
      'Volume': '500ml',
      'Type': 'Gel formula',
      'Fragrance': 'Ocean fresh',
      'Warranty': '6 months'
    }
  },
  {
    id: 19,
    name: 'Shower Head Cleaner',
    price: 129,
    originalPrice: 159,
    discount: 19,
    image: 'https://images.unsplash.com/photo-1563453392212-326f5e854473?w=400&h=300&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1563453392212-326f5e854473?w=400&h=300&fit=crop'
    ],
    description: 'Specialized cleaner for shower heads and faucets.',
    category: 'bathroom-cleaning',
    rating: 4.3,
    reviews: 56,
    sku: 'SHC019',
    features: [
      'Removes mineral deposits',
      'Safe for all metals',
      'Easy spray application',
      'Prevents future buildup'
    ],
    specifications: {
      'Volume': '300ml',
      'Type': 'Spray bottle',
      'Application': 'Spray and rinse',
      'Warranty': '6 months'
    }
  },
  {
    id: 20,
    name: 'Fabric Softener',
    price: 199,
    originalPrice: 249,
    discount: 20,
    image: 'https://images.unsplash.com/photo-1563453392212-326f5e854473?w=400&h=300&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1563453392212-326f5e854473?w=400&h=300&fit=crop'
    ],
    description: 'Gentle fabric softener for soft, fresh-smelling clothes.',
    category: 'laundry-care',
    rating: 4.6,
    reviews: 134,
    sku: 'FS020',
    features: [
      'Makes clothes soft and fluffy',
      'Long-lasting fragrance',
      'Safe for all fabrics',
      'Eco-friendly formula'
    ],
    specifications: {
      'Volume': '1.5L',
      'Loads': 'Up to 30 loads',
      'Fragrance': 'Spring fresh',
      'Warranty': '12 months'
    }
  },
  {
    id: 21,
    name: 'Stain Remover Spray',
    price: 149,
    originalPrice: 189,
    discount: 21,
    image: 'https://images.unsplash.com/photo-1563453392212-326f5e854473?w=400&h=300&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1563453392212-326f5e854473?w=400&h=300&fit=crop'
    ],
    description: 'Powerful stain remover for tough laundry stains.',
    category: 'laundry-care',
    rating: 4.5,
    reviews: 98,
    sku: 'SR021',
    features: [
      'Removes tough stains',
      'Safe for colored fabrics',
      'Pre-treat formula',
      'Easy application'
    ],
    specifications: {
      'Volume': '400ml',
      'Type': 'Spray bottle',
      'Application': 'Pre-treat before washing',
      'Warranty': '6 months'
    }
  },
  {
    id: 22,
    name: 'Room Deodorizer',
    price: 179,
    originalPrice: 229,
    discount: 22,
    image: 'https://images.unsplash.com/photo-1563453392212-326f5e854473?w=400&h=300&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1563453392212-326f5e854473?w=400&h=300&fit=crop'
    ],
    description: 'Long-lasting room deodorizer for fresh home environment.',
    category: 'air-fresheners',
    rating: 4.3,
    reviews: 78,
    sku: 'RD022',
    features: [
      'Long-lasting fragrance',
      'Neutralizes odors',
      'Safe for pets and children',
      'Eco-friendly formula'
    ],
    specifications: {
      'Volume': '250ml',
      'Type': 'Spray',
      'Fragrance': 'Lavender fields',
      'Duration': 'Up to 12 hours',
      'Warranty': '6 months'
    }
  },
  {
    id: 23,
    name: 'Carpet Deodorizer',
    price: 199,
    originalPrice: 249,
    discount: 20,
    image: 'https://images.unsplash.com/photo-1584464491033-06628f3a6b7b?w=400&h=300&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1584464491033-06628f3a6b7b?w=400&h=300&fit=crop'
    ],
    description: 'Powder carpet deodorizer for fresh-smelling carpets.',
    category: 'air-fresheners',
    rating: 4.4,
    reviews: 67,
    sku: 'CD023',
    features: [
      'Neutralizes carpet odors',
      'Easy application',
      'Safe for all carpet types',
      'Long-lasting freshness'
    ],
    specifications: {
      'Weight': '500g',
      'Type': 'Powder',
      'Coverage': 'Up to 200 sq ft',
      'Fragrance': 'Fresh linen',
      'Warranty': '6 months'
    }
  },
  {
    id: 24,
    name: 'Recycling Bins Set',
    price: 299,
    originalPrice: 399,
    discount: 25,
    image: 'https://images.unsplash.com/photo-1584464491033-06628f3a6b7b?w=400&h=300&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1584464491033-06628f3a6b7b?w=400&h=300&fit=crop'
    ],
    description: 'Set of 3 recycling bins for proper waste segregation.',
    category: 'waste-management',
    rating: 4.5,
    reviews: 89,
    sku: 'RB024',
    features: [
      '3 color-coded bins',
      'Stackable design',
      'Easy to clean',
      'Durable construction'
    ],
    specifications: {
      'Set Contents': '3 bins',
      'Capacity': '10L each',
      'Material': 'Plastic',
      'Colors': 'Blue, Green, Yellow',
      'Warranty': '12 months'
    }
  },
  {
    id: 25,
    name: 'Compost Bin',
    price: 399,
    originalPrice: 499,
    discount: 20,
    image: 'https://images.unsplash.com/photo-1584464491033-06628f3a6b7b?w=400&h=300&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1584464491033-06628f3a6b7b?w=400&h=300&fit=crop'
    ],
    description: 'Kitchen compost bin for organic waste management.',
    category: 'waste-management',
    rating: 4.6,
    reviews: 45,
    sku: 'CB025',
    features: [
      'Odor-free design',
      'Easy to clean',
      'Compact size',
      'Perfect for kitchen use'
    ],
    specifications: {
      'Capacity': '5L',
      'Material': 'Stainless steel',
      'Type': 'Kitchen compost bin',
      'Warranty': '12 months'
    }
  },
  {
    id: 26,
    name: 'Shoe Organizer',
    price: 249,
    originalPrice: 299,
    discount: 17,
    image: 'https://images.unsplash.com/photo-1584464491033-06628f3a6b7b?w=400&h=300&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1584464491033-06628f3a6b7b?w=400&h=300&fit=crop'
    ],
    description: 'Over-door shoe organizer for neat storage.',
    category: 'storage-organization',
    rating: 4.4,
    reviews: 78,
    sku: 'SO026',
    features: [
      'Over-door design',
      '12 shoe compartments',
      'Easy installation',
      'Durable fabric'
    ],
    specifications: {
      'Compartments': '12',
      'Material': 'Fabric',
      'Installation': 'Over-door',
      'Warranty': '12 months'
    }
  },
  {
    id: 27,
    name: 'Jewelry Organizer',
    price: 179,
    originalPrice: 229,
    discount: 22,
    image: 'https://images.unsplash.com/photo-1584464491033-06628f3a6b7b?w=400&h=300&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1584464491033-06628f3a6b7b?w=400&h=300&fit=crop'
    ],
    description: 'Compact jewelry organizer with multiple compartments.',
    category: 'storage-organization',
    rating: 4.3,
    reviews: 56,
    sku: 'JO027',
    features: [
      'Multiple compartments',
      'Travel-friendly',
      'Anti-tarnish lining',
      'Compact design'
    ],
    specifications: {
      'Compartments': '8',
      'Material': 'Fabric and plastic',
      'Size': '20cm x 15cm',
      'Warranty': '6 months'
    }
  },
  {
    id: 28,
    name: 'Cordless Vacuum Cleaner',
    price: 2499,
    originalPrice: 2999,
    discount: 17,
    image: 'https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=400&h=300&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=400&h=300&fit=crop'
    ],
    description: 'Advanced cordless vacuum cleaner with HEPA filtration.',
    category: 'vacuum-cleaners',
    rating: 4.7,
    reviews: 234,
    sku: 'CVC028',
    features: [
      'Cordless operation',
      'HEPA filtration',
      '60-minute runtime',
      'Multiple attachments',
      'LED headlight'
    ],
    specifications: {
      'Battery Life': '60 minutes',
      'Charging Time': '4 hours',
      'Dust Capacity': '0.6L',
      'Weight': '2.1kg',
      'Warranty': '2 years'
    }
  },
  {
    id: 29,
    name: 'Robot Vacuum Cleaner',
    price: 8999,
    originalPrice: 10999,
    discount: 18,
    image: 'https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=400&h=300&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=400&h=300&fit=crop'
    ],
    description: 'Smart robot vacuum cleaner with app control.',
    category: 'vacuum-cleaners',
    rating: 4.8,
    reviews: 189,
    sku: 'RVC029',
    features: [
      'WiFi connectivity',
      'App control',
      'Auto-docking',
      'Mapping technology',
      'Scheduled cleaning'
    ],
    specifications: {
      'Battery Life': '120 minutes',
      'Charging Time': '3 hours',
      'Dust Capacity': '0.4L',
      'Connectivity': 'WiFi + App',
      'Warranty': '2 years'
    }
  },
  {
    id: 30,
    name: 'Steam Mop',
    price: 899,
    originalPrice: 1099,
    discount: 18,
    image: 'https://images.unsplash.com/photo-1565688534245-05d6b5be184a?w=400&h=300&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1565688534245-05d6b5be184a?w=400&h=300&fit=crop'
    ],
    description: 'Steam mop for deep cleaning and sanitizing floors.',
    category: 'cleaning-tools',
    rating: 4.6,
    reviews: 145,
    sku: 'SM030',
    features: [
      'Steam cleaning technology',
      'Sanitizes without chemicals',
      'Adjustable steam levels',
      'Washable mop pads',
      'Cordless operation'
    ],
    specifications: {
      'Battery Life': '25 minutes',
      'Steam Temperature': '120°C',
      'Tank Capacity': '300ml',
      'Weight': '2.5kg',
      'Warranty': '1 year'
    }
  }
];

// Service functions
export const getAllProducts = () => products;

export const getProductById = (id) => {
  return products.find(product => product.id === parseInt(id));
};

export const getProductsByCategory = (category) => {
  return products.filter(product => product.category === category);
};

export const searchProducts = (query) => {
  const searchTerm = query.toLowerCase();
  return products.filter(product => 
    product.name.toLowerCase().includes(searchTerm) ||
    product.description.toLowerCase().includes(searchTerm) ||
    product.category.toLowerCase().includes(searchTerm)
  );
};

export const getCategories = () => {
  const categories = [...new Set(products.map(product => product.category))];
  return categories.map(category => ({
    value: category,
    label: category.split('-').map(word => 
      word.charAt(0).toUpperCase() + word.slice(1)
    ).join(' ')
  }));
};

export const getFeaturedProducts = () => {
  return products.filter(product => product.rating >= 4.5);
};

export const getDiscountedProducts = () => {
  return products.filter(product => product.discount > 0);
};

export const getProductsByPriceRange = (minPrice, maxPrice) => {
  return products.filter(product => 
    product.price >= minPrice && product.price <= maxPrice
  );
};

export const sortProducts = (products, sortBy) => {
  const sortedProducts = [...products];
  
  switch (sortBy) {
    case 'price-low':
      return sortedProducts.sort((a, b) => a.price - b.price);
    case 'price-high':
      return sortedProducts.sort((a, b) => b.price - a.price);
    case 'rating':
      return sortedProducts.sort((a, b) => b.rating - a.rating);
    case 'reviews':
      return sortedProducts.sort((a, b) => b.reviews - a.reviews);
    case 'discount':
      return sortedProducts.sort((a, b) => b.discount - a.discount);
    case 'name':
      return sortedProducts.sort((a, b) => a.name.localeCompare(b.name));
    default:
      return sortedProducts;
  }
};

export default {
  getAllProducts,
  getProductById,
  getProductsByCategory,
  searchProducts,
  getCategories,
  getFeaturedProducts,
  getDiscountedProducts,
  getProductsByPriceRange,
  sortProducts
};