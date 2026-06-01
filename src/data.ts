/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Vehicle, AirportRoute, CharteredTour, TrustFactor, EditorialFeature, Voucher } from './types';

export const VEHICLES: Vehicle[] = [
  {
    id: 'alphard',
    name: 'Toyota Alphard Executive Lounge',
    jpName: 'アルファード エグゼクティブ',
    type: 'van',
    image: 'https://images.unsplash.com/photo-1619767886558-efdc259cde1a?auto=format&fit=crop&q=80&w=800', // Luxury Japanese Van
    capacityPassengers: 6,
    capacityLuggage: 4,
    description: 'The definitive standard for VIP private transport in Japan. Offers plush leather captain seats with leg rests, dual sunroofs, dynamic ambient lighting, and absolute noise isolation.',
    features: ['Premium Leather Recliners', 'Complimentary High-Speed Wi-Fi', 'USB-C Charging at Every Seat', 'Privacy Tint & Curtains', 'Air Purifying System'],
    basePricePerKm: 280,
    baseHourlyRate: 9800
  },
  {
    id: 'sedan_crown',
    name: 'Toyota Crown Royal / Century',
    jpName: 'トヨタ クラウン・センチュリー',
    type: 'sedan',
    image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&q=80&w=800', // Luxury Crown/Lexus equivalent Sedan
    capacityPassengers: 3,
    capacityLuggage: 2,
    description: 'A legendary symbol of refined Japanese engineering. Perfect for solo executives, state dignitaries, or luxury business couples seeking silent, smooth, and dignified town travel.',
    features: ['Plush Soft Cushion Seating', 'Silent Hybrid Drivetrain', 'Rear Console Climate Controls', 'Sleek Corporate Styling', 'Dedicated Umbrellas Provided'],
    basePricePerKm: 220,
    baseHourlyRate: 8000
  },
  {
    id: 'mercedes_vclass',
    name: 'Mercedes-Benz V-Class Grand Tourer',
    jpName: 'メルセデス・ベンツ Vクラス',
    type: 'van',
    image: 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&q=80&w=800', // German VIP Van
    capacityPassengers: 7,
    capacityLuggage: 6,
    description: 'European prestige combined with spacious group utility. Features flexible conference-style face-to-face seating arrangements, immense cabin height, and Mercedes-Benz safety engineering.',
    features: ['Rotatable Conference Seating', 'Immense Luggage Storage', 'Double Electronic Sliding Doors', 'Foldable Work Tables', 'Harman Kardon Surround Sound'],
    basePricePerKm: 320,
    baseHourlyRate: 11000
  },
  {
    id: 'commuter_bus',
    name: 'Toyota Commuter VIP Minibus',
    jpName: 'トヨタ コミューター VIP',
    type: 'minibus',
    image: 'https://images.unsplash.com/photo-1570125909232-eb263c188f7e?auto=format&fit=crop&q=80&w=800', // Luxury Minibus
    capacityPassengers: 9,
    capacityLuggage: 10,
    description: 'Specially modified for large family groups or corporate teams. Our long-wheelbase high-roof VIP commuter includes upgraded seating, expansive storage, and multi-zone air filtration.',
    features: ['High Roof & Generous Headroom', 'Reclining Row Seating', 'Enormous Rear Luggage Hold', 'Smart LCD Entertainment Screen', 'Individual Air Conditioning Nozzles'],
    basePricePerKm: 380,
    baseHourlyRate: 13000
  }
];

export const AIRPORT_ROUTES: AirportRoute[] = [
  {
    id: 'narita_tokyo',
    name: 'Narita International Airport (NRT)',
    from: 'Narita NRT',
    to: 'Tokyo 23 Wards (Downtown)',
    basePriceYen: 25000,
    originalPriceYen: 28000,
    estimatedDurationMin: 75,
    features: ['Meet & Greet with Nameboard', '60 Mins Complimentary Waiting Time', 'All Shuto Expressway Tolls Included', 'Flight Delay Real-time Tracking']
  },
  {
    id: 'haneda_tokyo',
    name: 'Haneda Airport (HND)',
    from: 'Haneda HND',
    to: 'Tokyo Downtown (Shibuya/Roppongi/Chiyoda)',
    basePriceYen: 15000,
    originalPriceYen: 17000,
    estimatedDurationMin: 30,
    features: ['Direct Meet at Arrivals Gate', '45 Mins Complimentary Waiting Time', 'Metropolitan Express Fees Included', 'Immediate Flight Synchronization']
  },
  {
    id: 'kansai_osaka',
    name: 'Kansai International Airport (KIX)',
    from: 'Kansai KIX',
    to: 'Osaka Center (Umeda / Namba)',
    basePriceYen: 22000,
    originalPriceYen: 25000,
    estimatedDurationMin: 50,
    features: ['Professional Driver Gate Greeting', '60 Mins Complimentary Waiting Time', 'Hanshin Sky Gate Bridge Tolls Included', 'Automatic Flight Buffer Adjustments']
  },
  {
    id: 'kansai_kyoto',
    name: 'Kansai International Airport (KIX)',
    from: 'Kansai KIX',
    to: 'Kyoto Historic Center (Gion / Higashiyama)',
    basePriceYen: 32000,
    originalPriceYen: 35000,
    estimatedDurationMin: 90,
    features: ['Private Door-to-Door Sanctuary', '60 Mins Complimentary Waiting Time', 'Kinki Expressway Highways Covered', 'No Surcharges for Early or Late Flights']
  }
];

export const CHARTERED_TOURS: CharteredTour[] = [
  {
    id: 'autumn_nara',
    title: 'Historic Nara: Autumn Foliage & Deer Sanctuary',
    subtitle: 'Nara Park, Todai-ji & Mount Wakakusa Private Explorer',
    image: 'https://images.unsplash.com/photo-1542044896530-05d85be9b11a?auto=format&fit=crop&q=80&w=800',
    durationHours: 8,
    tags: ['Cultural Journey', 'Photography Spot', 'Family Friendly'],
    description: 'Traverse Japan\'s oldest capital in supreme luxury. Observe the sacred free-roaming Sika deer glowing against fire-red Momiji leaves, walk beneath the colossal wooden rafters of Todai-ji Temple, and ascend wakakusa for sweeping vistas of the Yamato Basin.',
    itinerary: [
      { name: 'Hotel Private Pickup', description: 'Your chauffeur boards your group directly from your lobby.', durationHours: 0.5 },
      { name: 'Todai-ji Giant Buddha', description: 'Skip line access to witness the world\'s largest bronze Buddha statue in its towering historic home.', durationHours: 2 },
      { name: 'Nara Park Deer Walk', description: 'Curated stroll with regional deer crackers. Feed, map, and interact with Nara\'s famous bowing residents.', durationHours: 1.5 },
      { name: 'Kasuga Taisha Stone Lanterns', description: 'Walk the lantern-clothed forested paths of Nara\'s mythical Shinto shrine.', durationHours: 1.5 },
      { name: 'Wakakusa Summit Tea Break', description: 'Gaze over Nara and Osaka landmarks while sipping fine traditional Shizuoka green tea.', durationHours: 1.5 },
      { name: 'Return Travel in Comfort', description: 'Sink into reclining leather lounge seats with cooling air conditioning.', durationHours: 1.0 }
    ],
    basePriceYen: 85000
  },
  {
    id: 'buddha_kamakura',
    title: 'Coastal Serenity: Buddha by the Beach & Enoshima',
    subtitle: 'Kamakura Great Shrine, Bamboo Valleys & Sagami Bay Drifts',
    image: 'https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&q=80&w=800',
    durationHours: 9,
    tags: ['Relic Sightseeing', 'Ocean Breeze', 'Photogenic'],
    description: 'Escape Tokyo for the majestic coastlines of Kamakura. Experience the oceanfront bronze Amida Buddha standing resilient for centuries, hike secret bamboo temples, and admire the Pacific surf as you glide elegantly along the Shonan Coastal Highway toward Mount Fuji view-points.',
    itinerary: [
      { name: 'Tokyo Downtown Collection', description: 'Arrive in comfort as your Mercedes or Alphard whisks you southward.', durationHours: 1 },
      { name: 'The Great Kotoku-in Buddha', description: 'Gaze up at the legendary 11-meter outdoor Buddha statue reflecting maritime elements.', durationHours: 1.5 },
      { name: 'Hokokuji Temple forest', description: 'Walk through deep valleys containing over 2,000 thick green Moso bamboo structures.', durationHours: 1.5 },
      { name: 'Shonan Coast Cruise & Enoshima', description: 'Scenic drive skirting the blue horizons of Sagami Bay, spotting Mt. Fuji across the water.', durationHours: 2.5 },
      { name: 'Komachi-dori Artisan Shopping', description: 'A relaxed wander through Kamakura\'s pristine gourmet and traditional pottery alleyways.', durationHours: 1.5 },
      { name: 'Tokyo Return Transit', description: 'Wind down with chilled water and high-fidelity entertainment paths.', durationHours: 1.0 }
    ],
    basePriceYen: 95000
  },
  {
    id: 'biwa_oldtown',
    title: 'Historic Shiga: Castles, Lake Biwa & Canal Drifts',
    subtitle: 'Hikone Samurai Castle & Merchant Canals of Omi Hachiman',
    image: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&q=80&w=800',
    durationHours: 10,
    tags: ['Samurai History', 'Lakeside Scenic', 'Feudal Merchant Trails'],
    description: 'Immerse in the secret heart of medieval Japan. Visit the intact mountain fortress of Hikone Castle, meet traditional Omi dryland weavers, and take a local reed roof flatboat tour along the exquisite, historically preserved merchant canals of old Omi Hachiman.',
    itinerary: [
      { name: 'Kyoto/Osaka Luxury Pickup', description: 'A seamless morning launch towards the quiet mountains of Shiga.', durationHours: 0.75 },
      { name: 'National Treasure Hikone Castle', description: 'Climb the original 400-year-old feudal ramparts and look out over giant Lake Biwa.', durationHours: 2.5 },
      { name: 'Lakeside Coastal Lunch', description: 'Savor world-renowned marbled A5 Omi Wagyu beef at a quiet waterfront estate.', durationHours: 1.5 },
      { name: 'Omi Hachiman Canal Tour', description: 'Ride a quiet human-poled barge down pristine reeds where ancient commerce flowed.', durationHours: 2.0 },
      { name: 'Shinmachi Feudal Town Walks', description: 'Photograph white-walled samurai merchant storehouses preserved perfectly.', durationHours: 1.75 },
      { name: 'Express Return Transfer', description: 'Rest on reclining leather lounges with custom heated lumbar support.', durationHours: 1.5 }
    ],
    basePriceYen: 110000
  },
  {
    id: 'fuji_hakone',
    title: 'Majestic Pinnacle: Mount Fuji & Hakone Onsen Loop',
    subtitle: 'Mt. Fuji 5th Station, Lake Ashi Pirate Cruise & Owakudani Valley',
    image: 'https://images.unsplash.com/photo-1490730141103-6cac27aaab94?auto=format&fit=crop&q=80&w=800',
    durationHours: 10,
    tags: ['Iconic Peak', 'Scenic Vistas', 'Hot Springs & Lakes'],
    description: 'Behold the sublime majesty of crown Japan. Ascend directly to high timber reserves on Mt. Fuji (weather permitting), cruise across the blue waters of volcanic Lake Ashi, stroll Hakone\'s ancient cedar-lined Tokaido path, and taste the longevity black eggs at Owakudani\'s active sulphur vents.',
    itinerary: [
      { name: 'Tokyo Station / Hotel Launch', description: 'Your private sanctuary departs Tokyo with panoramic scenic window guides.', durationHours: 1.5 },
      { name: 'Mt. Fuji 5th Station (2,305m)', description: 'Stand above the thick cloud layers of Japan\'s sacred pinnacle, feeling the thin fresh alpine air.', durationHours: 2.0 },
      { name: 'Lake Ashi & Torii Gate Walk', description: 'Stroll the quiet shores of Lake Ashi to photograph the water-bound red Shinto Torii Gate.', durationHours: 1.5 },
      { name: 'Owakudani Volcanic Gorge', description: 'Observe boiling active hot springs and thermal sulfur plumes venting heavy mineral mists.', durationHours: 1.5 },
      { name: 'Premium Gotemba Outlet or Onsen', description: 'Choose between custom tax-free boutique shopping or soaking in a luxury day-温泉.', durationHours: 2.0 },
      { name: 'Gliding Home to Tokyo', description: 'Enjoy ambient interior cabin lighting as you re-enter Tokyo\'s sparkling skyline.', durationHours: 1.5 }
    ],
    basePriceYen: 105000
  }
];

export const TRUST_FACTORS: TrustFactor[] = [
  {
    id: 'mlit',
    title: 'Japan MLIT Commercial License',
    subtitle: 'Green-plated legal fleet registered under Japan Ministry of Land, Infrastructure, Transport & Tourism.',
    iconName: 'ShieldAlert',
    verifiedBy: 'Okawa Co., Ltd. • MLIT registration License No. 1605'
  },
  {
    id: 'certified_drivers',
    title: 'Certified Chauffeurs',
    subtitle: 'Professional, background-tested, clean-record Japanese drivers holding premium Class II Commercial licenses.',
    iconName: 'UserCheck',
    verifiedBy: 'Class II Professional Chauffeurs Federation'
  },
  {
    id: 'all_inclusive',
    title: 'Transparent Upfront Pricing',
    subtitle: 'Flat, guaranteed tariffs with zero surprise surcharges. High-speed highway tolls, custom fuel, parking, and fees fully inclusive.',
    iconName: 'Receipt',
    verifiedBy: 'Zero Hidden Fees Policy'
  }
];

export const EDITORIAL_FEATURES: EditorialFeature[] = [
  {
    id: 'omotenashi',
    title: 'The Art of Omotenashi: Japanese Hospitality',
    subtitle: 'More than a private car service—an entire sanctuary on wheels.',
    description: 'At Zen Go, we embrace the legendary discipline of Japanese luxury care. Our background-checked drivers wear custom crisp uniforms, handle client items with premium white gloves, and provide cold face towels, premium ionized mineral waters, high-end umbrellas, and private local tips. We synchronize perfectly with flight systems to buffer for luggage delays, greeting you at the gate with a serene smile.',
    photoUrl: 'https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&q=80&w=800', // Luxury glove / door open
    highlightText: '"Our driver, Takeshi-san, did not just load our bags—he greeted us like family, spoke beautiful English, and transformed a long transit into a serene premium tour."',
    badge: 'LUXURY EXPERIENCE'
  },
  {
    id: 'sustainability',
    title: 'Eco-Luxury: Premium Zero-Emission Fleets',
    subtitle: 'Quiet electric cruisers paving a cleaner path through ancient roads.',
    description: 'We believe premium convenience should not clash with Japan\'s exquisite environmental heritage. Zen Go' + ' operates a rapidly growing fraction of zero-emission Tesla Model Y/X, pure-electric VIP vans, and low-acoustic hybrid executive cruisers. Ride through the pristine natural valleys of Nara and Hakone without emitting local pollutants or filling quiet mountain air with carbon roar.',
    photoUrl: 'https://images.unsplash.com/photo-1517524206127-48bbd363f3d7?auto=format&fit=crop&q=80&w=800', // High tech vehicle view
    highlightText: '"Gliding silently through traditional Kyoto historic streets in an electric cruiser was a majestic, eco-friendly experience we will never forget."',
    badge: 'SUSTAINABLE INITIATIVE'
  }
];

export const CURRENT_VOUCHERS: Voucher[] = [
  {
    id: 'welcome',
    title: 'Welcome First Booking Coupon',
    code: 'WELCOME2026',
    description: 'Get ¥3,000 off your very first premium airport transfer or city point-to-point booking. Real-time discount calculated.',
    benefit: '¥3,000 Off',
    expiry: 'Expires: Dec 31, 2026'
  },
  {
    id: 'bundle',
    title: 'Airport + Charter Luxury Bundle',
    code: 'ZENBUNDLE15',
    description: 'Combine any airport arrival transfer with an 8+ hour private tour and enjoy a grand 15% discount across both bookings.',
    benefit: '15% Off Total',
    expiry: 'Expires: Jun 30, 2026'
  },
  {
    id: 'esim',
    title: 'Free Japanese e-SIM Promotion',
    code: 'ZENESIM5G',
    description: 'Complimentary high-speed unlimited 5GB data Japanese eSIM voucher delivered instantly upon premium booking confirmation.',
    benefit: 'Free 5GB eSIM',
    expiry: 'Expires: While Supplies Last'
  }
];
