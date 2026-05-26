// DOT STAR AI Kitchen - Product & Vendor Data

const VENDORS = [
  { id: 'amazon',     name: 'Amazon',     color: '#FF9900', bgColor: '#1a1a1a', badge: 'A' },
  { id: 'homedepot',  name: 'Home Depot', color: '#F96302', bgColor: '#1a1a1a', badge: 'HD' },
  { id: 'wayfair',    name: 'Wayfair',    color: '#7B2D8B', bgColor: '#1a1a1a', badge: 'WF' },
  { id: 'lowes',      name: "Lowe's",     color: '#004990', bgColor: '#1a1a1a', badge: 'LW' },
  { id: 'ikea',       name: 'IKEA',       color: '#0051BA', bgColor: '#FFDA1A', badge: 'IK' },
  { id: 'bestbuy',    name: 'Best Buy',   color: '#003B64', bgColor: '#FFE000', badge: 'BB' },
  { id: 'williams',   name: 'Williams-Sonoma', color: '#8B1A1A', bgColor: '#f5f0eb', badge: 'WS' },
  { id: 'ferguson',   name: 'Ferguson',   color: '#E31837', bgColor: '#1a1a1a', badge: 'FG' }
];

const PRODUCTS = {
  countertops: [
    {
      id: 'ct-001', name: 'Black Galaxy Granite', category: 'countertops',
      price: 85, unit: 'sq ft', vendor: 'homedepot', rating: 4.8,
      deliveryDays: 14, commissionRate: 0.08, sku: 'HD-CT-001',
      description: 'Premium black granite with gold flecks, scratch-resistant surface',
      cssTexture: 'linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 25%, #1a1a1a 50%, #333 75%, #1a1a1a 100%)',
      textureClass: 'texture-granite-black'
    },
    {
      id: 'ct-002', name: 'Calacatta White Marble', category: 'countertops',
      price: 120, unit: 'sq ft', vendor: 'wayfair', rating: 4.9,
      deliveryDays: 21, commissionRate: 0.10, sku: 'WF-CT-002',
      description: 'Luxurious Italian marble with subtle gray veining',
      cssTexture: 'linear-gradient(160deg, #f5f5f5 0%, #e8e8e8 30%, #f0f0f0 50%, #ddd 70%, #f5f5f5 100%)',
      textureClass: 'texture-marble-white'
    },
    {
      id: 'ct-003', name: 'Silestone Quartz White', category: 'countertops',
      price: 75, unit: 'sq ft', vendor: 'lowes', rating: 4.7,
      deliveryDays: 10, commissionRate: 0.09, sku: 'LW-CT-003',
      description: 'Engineered quartz, non-porous, 25-year warranty',
      cssTexture: 'linear-gradient(180deg, #f8f8f8 0%, #efefef 50%, #f8f8f8 100%)',
      textureClass: 'texture-quartz'
    },
    {
      id: 'ct-004', name: 'Butcher Block Walnut', category: 'countertops',
      price: 55, unit: 'sq ft', vendor: 'homedepot', rating: 4.6,
      deliveryDays: 7, commissionRate: 0.07, sku: 'HD-CT-004',
      description: 'Solid walnut end-grain, warm natural look, food-safe finish',
      cssTexture: 'repeating-linear-gradient(90deg, #5c3d1e 0px, #7a5230 4px, #5c3d1e 8px)',
      textureClass: 'texture-wood'
    },
    {
      id: 'ct-005', name: 'Laminate Oak Pattern', category: 'countertops',
      price: 25, unit: 'sq ft', vendor: 'ikea', rating: 4.2,
      deliveryDays: 5, commissionRate: 0.06, sku: 'IK-CT-005',
      description: 'Budget-friendly laminate with realistic oak pattern',
      cssTexture: 'repeating-linear-gradient(170deg, #c8a96e 0px, #d4b882 3px, #c8a96e 6px)',
      textureClass: 'texture-laminate'
    },
    {
      id: 'ct-006', name: 'Concrete Look Quartz', category: 'countertops',
      price: 90, unit: 'sq ft', vendor: 'wayfair', rating: 4.5,
      deliveryDays: 14, commissionRate: 0.09, sku: 'WF-CT-006',
      description: 'Industrial concrete aesthetic with quartz durability',
      cssTexture: 'linear-gradient(135deg, #8a8a8a 0%, #6e6e6e 40%, #7f7f7f 70%, #888 100%)',
      textureClass: 'texture-concrete'
    }
  ],
  cabinets: [
    {
      id: 'cab-001', name: 'Shaker White Maple', category: 'cabinets',
      price: 320, unit: 'linear ft', vendor: 'homedepot', rating: 4.7,
      deliveryDays: 21, commissionRate: 0.09, sku: 'HD-CAB-001',
      description: 'Classic shaker-style solid maple, soft-close hinges',
      cssTexture: 'linear-gradient(180deg, #f5f5f0 0%, #e8e8e3 100%)',
      textureClass: 'texture-shaker-white'
    },
    {
      id: 'cab-002', name: 'Modern Graphite Gray', category: 'cabinets',
      price: 380, unit: 'linear ft', vendor: 'wayfair', rating: 4.8,
      deliveryDays: 28, commissionRate: 0.10, sku: 'WF-CAB-002',
      description: 'Flat-panel modern design, matte graphite finish',
      cssTexture: 'linear-gradient(180deg, #4a4a4a 0%, #3a3a3a 100%)',
      textureClass: 'texture-modern-gray'
    },
    {
      id: 'cab-003', name: 'Natural Bamboo', category: 'cabinets',
      price: 290, unit: 'linear ft', vendor: 'williams', rating: 4.5,
      deliveryDays: 35, commissionRate: 0.11, sku: 'WS-CAB-003',
      description: 'Sustainable bamboo, eco-certified, warm natural grain',
      cssTexture: 'repeating-linear-gradient(90deg, #c8a96e 0px, #d4b882 2px, #c0a060 4px)',
      textureClass: 'texture-bamboo'
    },
    {
      id: 'cab-004', name: 'Navy Blue Lacquer', category: 'cabinets',
      price: 420, unit: 'linear ft', vendor: 'wayfair', rating: 4.9,
      deliveryDays: 30, commissionRate: 0.10, sku: 'WF-CAB-004',
      description: 'High-gloss navy lacquer, bold statement kitchen',
      cssTexture: 'linear-gradient(180deg, #1B3A6B 0%, #0d2847 100%)',
      textureClass: 'texture-navy'
    },
    {
      id: 'cab-005', name: 'Two-Tone Sage/White', category: 'cabinets',
      price: 360, unit: 'linear ft', vendor: 'lowes', rating: 4.6,
      deliveryDays: 25, commissionRate: 0.09, sku: 'LW-CAB-005',
      description: 'Upper cabinets sage green, lower cabinets crisp white',
      cssTexture: 'linear-gradient(180deg, #7a9e7e 0%, #5a7e5e 50%, #f0f0eb 50%, #e0e0db 100%)',
      textureClass: 'texture-two-tone'
    }
  ],
  appliances: [
    {
      id: 'app-001', name: 'Samsung 4-Door French Door Fridge', category: 'appliances',
      price: 2899, unit: 'unit', vendor: 'bestbuy', rating: 4.7,
      deliveryDays: 7, commissionRate: 0.04, sku: 'BB-APP-001',
      description: '36" counter-depth, Family Hub smart screen, 22.8 cu ft',
      cssTexture: 'linear-gradient(180deg, #c0c0c8 0%, #a0a0a8 50%, #c0c0c8 100%)',
      textureClass: 'texture-steel'
    },
    {
      id: 'app-002', name: 'GE Profile 30" Gas Range', category: 'appliances',
      price: 1899, unit: 'unit', vendor: 'homedepot', rating: 4.8,
      deliveryDays: 10, commissionRate: 0.05, sku: 'HD-APP-002',
      description: '5-burner gas range, true convection oven, self-cleaning',
      cssTexture: 'linear-gradient(135deg, #2a2a2a 0%, #3a3a3a 50%, #2a2a2a 100%)',
      textureClass: 'texture-matte-black'
    },
    {
      id: 'app-003', name: 'Bosch 800 Series Dishwasher', category: 'appliances',
      price: 1299, unit: 'unit', vendor: 'bestbuy', rating: 4.9,
      deliveryDays: 7, commissionRate: 0.05, sku: 'BB-APP-003',
      description: '44 dBA ultra-quiet, third rack, CrystalDry technology',
      cssTexture: 'linear-gradient(180deg, #d0d0d8 0%, #b8b8c0 100%)',
      textureClass: 'texture-steel-light'
    },
    {
      id: 'app-004', name: 'KitchenAid Artisan Stand Mixer', category: 'appliances',
      price: 449, unit: 'unit', vendor: 'williams', rating: 4.9,
      deliveryDays: 3, commissionRate: 0.06, sku: 'WS-APP-004',
      description: '5-qt bowl, 10-speed, 59 attachments compatible',
      cssTexture: 'linear-gradient(135deg, #C8860A 0%, #e09a20 50%, #C8860A 100%)',
      textureClass: 'texture-gold'
    },
    {
      id: 'app-005', name: 'Zephyr Hurricane Range Hood', category: 'appliances',
      price: 899, unit: 'unit', vendor: 'wayfair', rating: 4.6,
      deliveryDays: 14, commissionRate: 0.08, sku: 'WF-APP-005',
      description: '36" wall mount, 700 CFM, LED lighting, 3-speed',
      cssTexture: 'linear-gradient(180deg, #e0e0e0 0%, #c8c8c8 100%)',
      textureClass: 'texture-chrome'
    },
    {
      id: 'app-006', name: 'LG InstaView Door-in-Door Fridge', category: 'appliances',
      price: 3299, unit: 'unit', vendor: 'bestbuy', rating: 4.6,
      deliveryDays: 7, commissionRate: 0.04, sku: 'BB-APP-006',
      description: '36" french door, knock-to-see inside, craft ice maker',
      cssTexture: 'linear-gradient(180deg, #b8b8c0 0%, #a0a0a8 50%, #b8b8c0 100%)',
      textureClass: 'texture-steel'
    }
  ],
  flooring: [
    {
      id: 'fl-001', name: 'Porcelain Tile 24x24"', category: 'flooring',
      price: 4.5, unit: 'sq ft', vendor: 'homedepot', rating: 4.7,
      deliveryDays: 7, commissionRate: 0.07, sku: 'HD-FL-001',
      description: 'Large-format porcelain, light gray, through-body color',
      cssTexture: 'linear-gradient(135deg, #d0d0d0 0%, #c0c0c0 40%, #d0d0d0 60%, #c8c8c8 100%)',
      textureClass: 'texture-tile-gray'
    },
    {
      id: 'fl-002', name: 'Hardwood Oak 3/4"', category: 'flooring',
      price: 8.5, unit: 'sq ft', vendor: 'lowes', rating: 4.8,
      deliveryDays: 14, commissionRate: 0.08, sku: 'LW-FL-002',
      description: 'Solid red oak, 3/4" thick, natural finish, 25-year warranty',
      cssTexture: 'repeating-linear-gradient(5deg, #c8a87a 0px, #d4b484 8px, #c0a070 16px)',
      textureClass: 'texture-hardwood'
    },
    {
      id: 'fl-003', name: 'Luxury Vinyl Plank', category: 'flooring',
      price: 3.2, unit: 'sq ft', vendor: 'lowes', rating: 4.5,
      deliveryDays: 5, commissionRate: 0.06, sku: 'LW-FL-003',
      description: 'Waterproof LVP, 6mm wear layer, click-lock installation',
      cssTexture: 'repeating-linear-gradient(2deg, #a07840 0px, #b08450 6px, #a07840 12px)',
      textureClass: 'texture-lvp'
    },
    {
      id: 'fl-004', name: 'Concrete-Look Tile', category: 'flooring',
      price: 5.8, unit: 'sq ft', vendor: 'wayfair', rating: 4.6,
      deliveryDays: 10, commissionRate: 0.07, sku: 'WF-FL-004',
      description: 'Industrial concrete aesthetic, matte finish, slip-resistant',
      cssTexture: 'linear-gradient(135deg, #808080 0%, #6e6e6e 30%, #787878 60%, #888 100%)',
      textureClass: 'texture-concrete-floor'
    },
    {
      id: 'fl-005', name: 'Herringbone Marble Tile', category: 'flooring',
      price: 12, unit: 'sq ft', vendor: 'ferguson', rating: 4.9,
      deliveryDays: 21, commissionRate: 0.09, sku: 'FG-FL-005',
      description: 'Carrara marble herringbone pattern, honed finish',
      cssTexture: 'repeating-linear-gradient(45deg, #e8e8e8 0px, #f0f0f0 5px, #e0e0e0 10px)',
      textureClass: 'texture-marble-floor'
    }
  ],
  lighting: [
    {
      id: 'lt-001', name: 'Brass Pendant Cluster (3-pack)', category: 'lighting',
      price: 389, unit: 'set', vendor: 'wayfair', rating: 4.7,
      deliveryDays: 7, commissionRate: 0.12, sku: 'WF-LT-001',
      description: 'Brushed brass pendants, adjustable heights, E26 bulbs',
      cssTexture: 'radial-gradient(circle, #C8860A 0%, #a06808 70%, #805008 100%)',
      textureClass: 'texture-brass'
    },
    {
      id: 'lt-002', name: 'Recessed LED 6-Pack', category: 'lighting',
      price: 189, unit: 'set', vendor: 'amazon', rating: 4.6,
      deliveryDays: 3, commissionRate: 0.08, sku: 'AM-LT-002',
      description: '6" recessed, 2700K warm white, dimmable, IC-rated',
      cssTexture: 'radial-gradient(circle, #fff9e6 0%, #fff0b0 50%, #e0d090 100%)',
      textureClass: 'texture-led'
    },
    {
      id: 'lt-003', name: 'Under-Cabinet LED Strip', category: 'lighting',
      price: 129, unit: 'set', vendor: 'amazon', rating: 4.5,
      deliveryDays: 3, commissionRate: 0.08, sku: 'AM-LT-003',
      description: '16ft RGB+W strip, app-controlled, adhesive mount',
      cssTexture: 'linear-gradient(90deg, #ff0000, #ff8800, #ffff00, #00ff00, #0088ff, #8800ff)',
      textureClass: 'texture-rgb'
    },
    {
      id: 'lt-004', name: 'Industrial Cage Pendant', category: 'lighting',
      price: 249, unit: 'unit', vendor: 'homedepot', rating: 4.4,
      deliveryDays: 7, commissionRate: 0.09, sku: 'HD-LT-004',
      description: 'Black iron cage pendant, Edison bulb, industrial farmhouse',
      cssTexture: 'radial-gradient(circle, #3a3a3a 0%, #2a2a2a 60%, #1a1a1a 100%)',
      textureClass: 'texture-iron'
    }
  ],
  backsplash: [
    {
      id: 'bs-001', name: 'Classic Subway Tile White', category: 'backsplash',
      price: 2.8, unit: 'sq ft', vendor: 'homedepot', rating: 4.6,
      deliveryDays: 5, commissionRate: 0.07, sku: 'HD-BS-001',
      description: '3x6 white ceramic subway tile, timeless and versatile',
      cssTexture: 'repeating-linear-gradient(90deg, #f0f0f0 0px, #f8f8f8 28px, #e0e0e0 28px, #e0e0e0 30px)',
      textureClass: 'texture-subway'
    },
    {
      id: 'bs-002', name: 'Herringbone Gray Glass', category: 'backsplash',
      price: 8.5, unit: 'sq ft', vendor: 'wayfair', rating: 4.8,
      deliveryDays: 10, commissionRate: 0.10, sku: 'WF-BS-002',
      description: 'Gray glass mosaic herringbone, frosted finish',
      cssTexture: 'repeating-linear-gradient(45deg, #8a8a8a 0px, #9a9a9a 5px, #7a7a7a 10px)',
      textureClass: 'texture-herringbone'
    },
    {
      id: 'bs-003', name: 'Moroccan Blue Zellige', category: 'backsplash',
      price: 18, unit: 'sq ft', vendor: 'ferguson', rating: 4.9,
      deliveryDays: 21, commissionRate: 0.11, sku: 'FG-BS-003',
      description: 'Hand-crafted Moroccan zellige tile, irregular texture',
      cssTexture: 'linear-gradient(135deg, #1565C0 0%, #0d47a1 30%, #1976D2 60%, #1565C0 100%)',
      textureClass: 'texture-moroccan'
    },
    {
      id: 'bs-004', name: 'Arabesque Marble', category: 'backsplash',
      price: 14, unit: 'sq ft', vendor: 'wayfair', rating: 4.7,
      deliveryDays: 14, commissionRate: 0.10, sku: 'WF-BS-004',
      description: 'Arabesque-cut Carrara marble mosaic, hand-laid',
      cssTexture: 'linear-gradient(160deg, #e8e8e8 0%, #d8d8d8 40%, #e4e4e4 70%, #ddd 100%)',
      textureClass: 'texture-arabesque'
    },
    {
      id: 'bs-005', name: 'Brick Pattern Terracotta', category: 'backsplash',
      price: 6.5, unit: 'sq ft', vendor: 'lowes', rating: 4.5,
      deliveryDays: 7, commissionRate: 0.07, sku: 'LW-BS-005',
      description: 'Terracotta brick-look ceramic, warm earthy tones',
      cssTexture: 'repeating-linear-gradient(0deg, #c87050 0px, #d48060 20px, #b06040 20px, #b06040 22px)',
      textureClass: 'texture-terracotta'
    }
  ],
  sink_faucet: [
    {
      id: 'sf-001', name: 'Kohler Undermount SS Sink', category: 'sink_faucet',
      price: 649, unit: 'unit', vendor: 'homedepot', rating: 4.8,
      deliveryDays: 7, commissionRate: 0.07, sku: 'HD-SF-001',
      description: '33" single bowl undermount, 18-gauge stainless steel',
      cssTexture: 'linear-gradient(135deg, #d0d0d8 0%, #b8b8c0 50%, #c8c8d0 100%)',
      textureClass: 'texture-steel'
    },
    {
      id: 'sf-002', name: 'Farmhouse Apron Sink', category: 'sink_faucet',
      price: 899, unit: 'unit', vendor: 'wayfair', rating: 4.9,
      deliveryDays: 14, commissionRate: 0.09, sku: 'WF-SF-002',
      description: '33" fireclay apron-front, white, farmhouse style',
      cssTexture: 'linear-gradient(180deg, #f0f0f0 0%, #e8e8e8 100%)',
      textureClass: 'texture-fireclay'
    },
    {
      id: 'sf-003', name: 'Moen Align Pull-Down Faucet', category: 'sink_faucet',
      price: 389, unit: 'unit', vendor: 'lowes', rating: 4.7,
      deliveryDays: 5, commissionRate: 0.08, sku: 'LW-SF-003',
      description: 'Matte black, pull-down sprayer, Power Boost technology',
      cssTexture: 'linear-gradient(135deg, #2a2a2a 0%, #1a1a1a 60%, #2a2a2a 100%)',
      textureClass: 'texture-matte-black'
    },
    {
      id: 'sf-004', name: 'Waterstone Gantry Faucet', category: 'sink_faucet',
      price: 1299, unit: 'unit', vendor: 'ferguson', rating: 4.9,
      deliveryDays: 21, commissionRate: 0.10, sku: 'FG-SF-004',
      description: 'Unlacquered brass, high-arc, bridge style, artisan quality',
      cssTexture: 'linear-gradient(135deg, #C8860A 0%, #a07008 50%, #C8860A 100%)',
      textureClass: 'texture-brass'
    },
    {
      id: 'sf-005', name: 'Kraus Dual Mount Sink', category: 'sink_faucet',
      price: 449, unit: 'unit', vendor: 'amazon', rating: 4.6,
      deliveryDays: 3, commissionRate: 0.08, sku: 'AM-SF-005',
      description: '32" dual mount, 16-gauge, SilentShield sound-deadening',
      cssTexture: 'linear-gradient(160deg, #c8c8d0 0%, #b0b0b8 50%, #c0c0c8 100%)',
      textureClass: 'texture-steel'
    }
  ]
};

// Default BOM quantities based on typical kitchen sizes
const BOM_DEFAULTS = {
  countertops: { sqFt: 45, label: 'Countertops' },
  cabinets: { linearFt: 25, label: 'Cabinets' },
  appliances: { units: 1, label: 'Appliances' },
  flooring: { sqFt: 180, label: 'Flooring' },
  lighting: { sets: 1, label: 'Lighting' },
  backsplash: { sqFt: 28, label: 'Backsplash' },
  sink_faucet: { units: 1, label: 'Sink & Faucet' }
};

const KITCHEN_STYLES = [
  { id: 'modern',        name: 'Modern',         emoji: '⬛', gradient: 'linear-gradient(135deg, #2c2c2c 0%, #6c6c6c 100%)',       accent: '#ffffff' },
  { id: 'scandinavian',  name: 'Scandinavian',   emoji: '🌿', gradient: 'linear-gradient(135deg, #f5e6d3 0%, #e8d5c4 100%)',       accent: '#4a4a4a' },
  { id: 'farmhouse',     name: 'Farmhouse',      emoji: '🏡', gradient: 'linear-gradient(135deg, #8B5E3C 0%, #D4A574 100%)',       accent: '#ffffff' },
  { id: 'industrial',    name: 'Industrial',     emoji: '⚙️', gradient: 'linear-gradient(135deg, #2D2D2D 0%, #4A4A4A 100%)',       accent: '#C8860A' },
  { id: 'luxury',        name: 'Luxury',         emoji: '✨', gradient: 'linear-gradient(135deg, #1a1a2e 0%, #C5A028 100%)',       accent: '#ffffff' },
  { id: 'minimalist',    name: 'Minimalist',     emoji: '◻️', gradient: 'linear-gradient(135deg, #FAFAFA 0%, #E0E0E0 100%)',       accent: '#333333' },
  { id: 'traditional',   name: 'Traditional',    emoji: '🏺', gradient: 'linear-gradient(135deg, #8B4513 0%, #D2691E 100%)',       accent: '#ffffff' },
  { id: 'indian',        name: 'Indian',         emoji: '🌶️', gradient: 'linear-gradient(135deg, #FF6B35 0%, #F7931E 100%)',       accent: '#ffffff' },
  { id: 'mediterranean', name: 'Mediterranean',  emoji: '🌊', gradient: 'linear-gradient(135deg, #1565C0 0%, #E65100 100%)',       accent: '#ffffff' },
  { id: 'japanese',      name: 'Japanese',       emoji: '🍃', gradient: 'linear-gradient(135deg, #2D5016 0%, #8B9D5C 100%)',       accent: '#ffffff' }
];

const LAYOUT_TYPES = [
  {
    id: 'L',
    name: 'L-Shape',
    icon: '⌐',
    description: 'Two walls forming an L, great for corner spaces',
    ergonomicScore: 8.5,
    costMultiplier: 1.0
  },
  {
    id: 'U',
    name: 'U-Shape',
    icon: '⊔',
    description: 'Three walls for maximum storage and workspace',
    ergonomicScore: 9.2,
    costMultiplier: 1.3
  },
  {
    id: 'G',
    name: 'Galley',
    icon: '≡',
    description: 'Two parallel walls, efficient workflow corridor',
    ergonomicScore: 7.8,
    costMultiplier: 0.85
  }
];

const COMPETITOR_DATA = [
  { feature: 'AI Floor Plan Generation',    dotstar: true,  houzz: false, ikea: true,  planner5d: true  },
  { feature: 'Agentic Procurement',         dotstar: true,  houzz: false, ikea: false, planner5d: false },
  { feature: 'Live Budget Optimization',    dotstar: true,  houzz: false, ikea: false, planner5d: false },
  { feature: 'Multi-Vendor Comparison',     dotstar: true,  houzz: true,  ikea: false, planner5d: false },
  { feature: 'Affiliate Commission Tracking', dotstar: true, houzz: false, ikea: false, planner5d: false },
  { feature: 'Real-time BOM',               dotstar: true,  houzz: false, ikea: true,  planner5d: false },
  { feature: '3D Visualization',            dotstar: false, houzz: false, ikea: true,  planner5d: true  },
  { feature: 'Contractor Marketplace',      dotstar: true,  houzz: true,  ikea: false, planner5d: false },
  { feature: 'AR Preview',                  dotstar: false, houzz: false, ikea: true,  planner5d: true  },
  { feature: 'AI Style Matching',           dotstar: true,  houzz: false, ikea: false, planner5d: false }
];

// Export for module use
if (typeof module !== 'undefined') module.exports = { VENDORS, PRODUCTS, BOM_DEFAULTS, KITCHEN_STYLES, LAYOUT_TYPES, COMPETITOR_DATA };
