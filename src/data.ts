import { Destination, Hotel, UserReview } from './types';
// @ts-ignore
import louvreImage from './assets/images/louvre_palace_paris_1781610335683.jpg';

export const USER_REVIEWS: UserReview[] = [
  {
    id: 'rev-1',
    name: 'Alexandra Belmont',
    country: 'United Kingdom',
    rating: 5,
    review: 'Our private villa booking in Bali through Wanderly was nothing short of perfection. Every detail, from the airport limousine to the private dining arrangements, was customized ahead of our arrival. The epitome of travel refinement.',
    userImage: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&q=80'
  },
  {
    id: 'rev-2',
    name: 'Francois Laurent',
    country: 'France',
    rating: 5,
    review: 'The AI Trip Planner created an absolute masterpiece of an itinerary for our 10-day trip to Tokyo and Kyoto. It felt like having a Michelin-savvy local guide holding our hands. Worth every single penny.',
    userImage: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80'
  },
  {
    id: 'rev-3',
    name: 'Min-Kyu Park',
    country: 'South Korea',
    rating: 5,
    review: 'I have used several luxury concierge groups, but Wanderly’s digital platform represents a new standard. The booking is instantaneous, and the customer assistance team resolved our flight delay in minutes.',
    userImage: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80'
  },
  {
    id: 'rev-4',
    name: 'Sophia Sterling',
    country: 'United States',
    rating: 4.9,
    review: 'Aman Tokyo booking was flawless. The complimentary room upgrade on arrival and the private spa access coupon made our anniversary memorable. Wanderly’s brand reputation really precedes them.',
    userImage: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80'
  }
];

export const DESTINATIONS: Destination[] = [
  {
    id: 'dest-paris',
    name: 'Paris',
    country: 'France',
    region: 'Europe',
    rating: 4.9,
    startingPrice: 3200,
    duration: '6 Days',
    includedServices: ['5-Star Hotel', 'Private Louvre Tour', 'Helicopter Ride', 'Daily Champagne Breakfast'],
    heroImage: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=1200&q=80',
    description: 'The City of Light is a global center for art, fashion, gastronomy, and culture. Paris is home to magnificent neoclassical architecture, Michelin-starred bistros, and iconic luxury hotels lining the Seine.',
    bestTimeToVisit: 'Spring (April to June) or Autumn (September to October)',
    travelTips: [
      'Pre-book Michelin stars at least 3 months in advance.',
      'Hire a private driver to simplify your excursions between quarters.',
      'Check out the secret terrace at Saint-Germain-des-Prés.'
    ],
    travelStyle: 'Luxury',
    topAttractions: [
      {
        id: 'att-louvre',
        name: 'The Louvre Palace',
        description: 'Enjoy an exclusive, after-hours private tour of the world’s largest art museum guided by an art historian.',
        estimatedTime: '3 Hours',
        image: louvreImage,
        cost: 450
      },
      {
        id: 'att-seine',
        name: 'Private Seine Yacht Cruise',
        description: 'Sip legendary champagne on a vintage yacht while playing classical music as the sun sets behind the Eiffel Tower.',
        estimatedTime: '2 Hours',
        image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=600&q=80',
        cost: 850
      }
    ],
    weather: {
      temperature: 21,
      condition: 'Sunny',
      season: 'Summer',
      forecast: [
        { day: 'Mon', temp: 22, condition: 'Sunny' },
        { day: 'Tue', temp: 24, condition: 'Sunny' },
        { day: 'Wed', temp: 20, condition: 'Mild Rain' },
        { day: 'Thu', temp: 21, condition: 'Partly Cloudy' },
        { day: 'Fri', temp: 23, condition: 'Sunny' }
      ]
    },
    costBreakdown: {
      flights: 1200,
      hotels: 1500,
      food: 650,
      transportation: 350,
      activities: 850
    },
    coordinates: { lat: 48.8566, lng: 2.3522 }
  },
  {
    id: 'dest-tokyo',
    name: 'Tokyo',
    country: 'Japan',
    region: 'Asia',
    rating: 4.95,
    startingPrice: 4500,
    duration: '7 Days',
    includedServices: ['Luxurious Suite', 'Sushi Tasting Event', 'Private Tea Ceremony', 'Personal Concierge'],
    heroImage: 'https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=1200&q=80',
    description: 'An architectural marvel where high-tech neon skyscrapers sit alongside ancient wooden shrines. Tokyo offers the world’s finest hospitality, unmatched culinary precision, and immersive curated cultural experiences.',
    bestTimeToVisit: 'Autumn (October to December) or Spring Cherry Blossom Season',
    travelTips: [
      'Savor exclusive Omakase with tables reserved only for five-star travelers.',
      'Purchase custom kimonos under the guidance of 4th generation masters.',
      'Access panoramic helipads over Shibuya.'
    ],
    travelStyle: 'Luxury',
    topAttractions: [
      {
        id: 'att-sensoji',
        name: 'VIP Tea Ceremony in Senso-ji',
        description: 'Immerse yourself in Zen Buddhism with a quiet, private tea ritual away from crowds.',
        estimatedTime: '2 Hours',
        image: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=600&q=80',
        cost: 300
      },
      {
        id: 'att-teamlab',
        name: 'Private teamLab Planets Experience',
        description: 'Private access walkthrough of Tokyo’s famous digital art exhibitions with no queues.',
        estimatedTime: '2 Hours',
        image: 'https://images.unsplash.com/photo-1518156677180-95a2893f3e9f?auto=format&fit=crop&w=600&q=80',
        cost: 250
      }
    ],
    weather: {
      temperature: 25,
      condition: 'Sunny',
      season: 'Spring',
      forecast: [
        { day: 'Mon', temp: 25, condition: 'Sunny' },
        { day: 'Tue', temp: 26, condition: 'Sunny' },
        { day: 'Wed', temp: 24, condition: 'Windy' },
        { day: 'Thu', temp: 22, condition: 'Partly Cloudy' },
        { day: 'Fri', temp: 25, condition: 'Sunny' }
      ]
    },
    costBreakdown: {
      flights: 1600,
      hotels: 2200,
      food: 1100,
      transportation: 400,
      activities: 950
    },
    coordinates: { lat: 35.6762, lng: 139.6503 }
  },
  {
    id: 'dest-maldives',
    name: 'Maldives',
    country: 'Maldives',
    region: 'Asia',
    rating: 4.98,
    startingPrice: 6200,
    duration: '5 Days',
    includedServices: ['Overwater Sunrise Villa', 'Private Seaplane Flight', 'Personal Butler', 'Luxury Spa Package'],
    heroImage: 'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=1200&q=80',
    description: 'An idyllic paradise comprised of 1,200 pristine coral islands in the warm waters of the Indian Ocean. Stay in architectural masterpieces suspended over crystal turquoise lagoons.',
    bestTimeToVisit: 'Winter (November to April)',
    travelTips: [
      'Indulge in dining underneath the ocean lagoon structures.',
      'Book a bioluminescent shore stroll under the moonlight.',
      'Enjoy wellness retreats custom tailored by visiting Ayurvedic doctors.'
    ],
    travelStyle: 'Beach',
    topAttractions: [
      {
        id: 'att-marinesafari',
        name: 'Private Whale Shark Manta Safari',
        description: 'Swim alongside gentle whale sharks and manta rays in a protected marine reserve, led by a marine biologist.',
        estimatedTime: '4 Hours',
        image: 'https://images.unsplash.com/photo-1583212292454-1fe6229603b7?auto=format&fit=crop&w=600&q=80',
        cost: 900
      },
      {
        id: 'att-underwater',
        name: 'Sub-cean Gourmet Dining',
        description: 'Taste a 7-course Michelin-level lunch completely surrounded by active ocean marine life.',
        estimatedTime: '3 Hours',
        image: 'https://images.unsplash.com/photo-1578474846511-04ba529f0b88?auto=format&fit=crop&w=600&q=80',
        cost: 650
      }
    ],
    weather: {
      temperature: 30,
      condition: 'Tropical Breeze',
      season: 'Summer',
      forecast: [
        { day: 'Mon', temp: 30, condition: 'Sunny' },
        { day: 'Tue', temp: 31, condition: 'Sunny' },
        { day: 'Wed', temp: 30, condition: 'Sunny' },
        { day: 'Thu', temp: 29, condition: 'Brief Drizzle' },
        { day: 'Fri', temp: 30, condition: 'Sunny' }
      ]
    },
    costBreakdown: {
      flights: 1900,
      hotels: 3800,
      food: 950,
      transportation: 800,
      activities: 750
    },
    coordinates: { lat: 3.2028, lng: 73.2207 }
  },
  {
    id: 'dest-bali',
    name: 'Bali',
    country: 'Indonesia',
    region: 'Asia',
    rating: 4.88,
    startingPrice: 2800,
    duration: '8 Days',
    includedServices: ['Cliffside Pool Villa', 'Private Temple Tour', 'Saffron Massage Rituals', 'Sunset Yacht Tour'],
    heroImage: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1200&q=80',
    description: 'The Island of the Gods features endless emerald terraced terraced fields, dense volcanic jungles, spiritual retreats, and high-end beach clubs situated along white-sand bays.',
    bestTimeToVisit: 'Dry Season (May to September)',
    travelTips: [
      'Take a morning breathwork session over the Ubud gorge.',
      'Explore hidden waterfalls in northern Bali with a local guide.',
      'Pre-arrange custom wood carving or jewelry making classes.'
    ],
    travelStyle: 'Beach',
    topAttractions: [
      {
        id: 'att-templevibe',
        name: 'Uluwatu VIP Temple Blessing',
        description: 'Participate in a private sunset purification ritual with Uluwatu high priests.',
        estimatedTime: '2 Hours',
        image: 'https://images.unsplash.com/photo-1552674605-db6ffd4facb5?auto=format&fit=crop&w=600&q=80',
        cost: 250
      },
      {
        id: 'att-helicopterbali',
        name: 'Helicopter Coastline Tour',
        description: 'See the jaw-dropping dramatic cliffs of Nusa Penida and dynamic active volcanoes of Ubud from above.',
        estimatedTime: '1 Hour',
        image: 'https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?auto=format&fit=crop&w=600&q=80',
        cost: 600
      }
    ],
    weather: {
      temperature: 28,
      condition: 'Sunny',
      season: 'Dry Season',
      forecast: [
        { day: 'Mon', temp: 28, condition: 'Sunny' },
        { day: 'Tue', temp: 29, condition: 'Sunny' },
        { day: 'Wed', temp: 28, condition: 'Partly Cloudy' },
        { day: 'Thu', temp: 27, condition: 'Sunny' },
        { day: 'Fri', temp: 28, condition: 'Sunny' }
      ]
    },
    costBreakdown: {
      flights: 1100,
      hotels: 1600,
      food: 450,
      transportation: 250,
      activities: 600
    },
    coordinates: { lat: -8.4095, lng: 115.1889 }
  },
  {
    id: 'dest-dubai',
    name: 'Dubai',
    country: 'UAE',
    region: 'Middle East',
    rating: 4.92,
    startingPrice: 5100,
    duration: '5 Days',
    includedServices: ['Sky Penthouse Hotel', 'Desert Dune Safari', 'VIP Yacht Cruise', 'Fine Caviar Tasting'],
    heroImage: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1200&q=80',
    description: 'A global capital of luxury and modern engineering, Dubai shines brightly over the Persian Gulf. Discover astronomical shopping, Michelin dining hubs, and thrilling sand excursions.',
    bestTimeToVisit: 'Winter (November to March)',
    travelTips: [
      'Take advantage of personal styling rooms at the Dubai Mall.',
      'Reserve front-row seats layout at the fountain spectacular of Burj Khalifa.',
      'Opt for air-conditioned desert glamping structures.'
    ],
    travelStyle: 'Luxury',
    topAttractions: [
      {
        id: 'att-burj',
        name: 'Burj Khalifa Observation Private Lounge',
        description: 'Enjoy custom pastries and vintage tea on the 148th floor VIP viewing platform.',
        estimatedTime: '2 Hours',
        image: 'https://images.unsplash.com/photo-1582672060674-bc2bd808a8b5?auto=format&fit=crop&w=600&q=80',
        cost: 400
      },
      {
        id: 'att-safari',
        name: 'Private Range Rover Desert Safari',
        description: 'Blast across red dunes in absolute comfort, wrapping up with an Arabian stargazing feast.',
        estimatedTime: '6 Hours',
        image: 'https://images.unsplash.com/photo-1539650116574-8efeb43e2750?auto=format&fit=crop&w=600&q=80',
        cost: 800
      }
    ],
    weather: {
      temperature: 34,
      condition: 'Tropical Heat',
      season: 'Summer',
      forecast: [
        { day: 'Mon', temp: 34, condition: 'Sunny' },
        { day: 'Tue', temp: 35, condition: 'Sunny' },
        { day: 'Wed', temp: 34, condition: 'Sunny' },
        { day: 'Thu', temp: 33, condition: 'Partly Cloudy' },
        { day: 'Fri', temp: 34, condition: 'Sunny' }
      ]
    },
    costBreakdown: {
      flights: 1400,
      hotels: 2500,
      food: 900,
      transportation: 500,
      activities: 1100
    },
    coordinates: { lat: 25.2048, lng: 55.2708 }
  },
  {
    id: 'dest-seoul',
    name: 'Seoul',
    country: 'South Korea',
    region: 'Asia',
    rating: 4.87,
    startingPrice: 2900,
    duration: '6 Days',
    includedServices: ['Deluxe Heritage Suite', 'Private K-Beauty Workshop', 'Michelin Hanok Dinner', 'Personal Stylist Session'],
    heroImage: 'https://images.unsplash.com/photo-1517154421773-0529f29ea451?auto=format&fit=crop&w=1200&q=80',
    description: 'An eclectic metropolis where ancient Joseon palaces rub shoulders with futuristic smart towers and pulsating shopping neighborhoods.',
    bestTimeToVisit: 'Spring (March-May) or Autumn (September-November)',
    travelTips: [
      'Take a private evening walking tour of Bukchon Hanok historical village.',
      'Visit high-end design shops at Dongdaemun Digital Plaza.',
      'Sip tea at hidden 100-year-old wooden houses.'
    ],
    travelStyle: 'Luxury',
    topAttractions: [
      {
        id: 'att-palacev',
        name: 'Private Changdeokgung Secret Garden',
        description: 'Tour the sprawling UNESCO heritage royal garden in peace with a personal guide.',
        estimatedTime: '3 Hours',
        image: 'https://images.unsplash.com/photo-1524413840807-0c3cb6fa808d?auto=format&fit=crop&w=600&q=80',
        cost: 200
      },
      {
        id: 'att-wellnesss',
        name: 'Hanbang Premium Medical Spa',
        description: 'An ultra-luxe facial treatment relying on ginseng and Korean holistic practices.',
        estimatedTime: '2.5 Hours',
        image: 'https://images.unsplash.com/photo-1519699047748-de8e457a634e?auto=format&fit=crop&w=600&q=80',
        cost: 350
      }
    ],
    weather: {
      temperature: 18,
      condition: 'Clear Breeze',
      season: 'Spring',
      forecast: [
        { day: 'Mon', temp: 18, condition: 'Sunny' },
        { day: 'Tue', temp: 20, condition: 'Sunny' },
        { day: 'Wed', temp: 17, condition: 'Partly Cloudy' },
        { day: 'Thu', temp: 16, condition: 'Light Rain' },
        { day: 'Fri', temp: 19, condition: 'Sunny' }
      ]
    },
    costBreakdown: {
      flights: 1100,
      hotels: 1400,
      food: 700,
      transportation: 300,
      activities: 700
    },
    coordinates: { lat: 37.5665, lng: 126.9780 }
  },
  {
    id: 'dest-santorini',
    name: 'Santorini',
    country: 'Greece',
    region: 'Europe',
    rating: 4.91,
    startingPrice: 3800,
    duration: '5 Days',
    includedServices: ['Cliffside Sunset Suite', 'Private Greek Wine Tour', 'Catamaran Caldera Cruise', 'Scenic Photographer Tour'],
    heroImage: 'https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=1200&q=80',
    description: 'Famed for its dramatic volcanic caldera, blue-domed white houses, and some of the world’s most magnificent golden sunsets.',
    bestTimeToVisit: 'Late Spring (May) to Early Autumn (October)',
    travelTips: [
      'Catch the majestic Oia sunset from a private terrace away from the crowded alleys.',
      'Sip crisp Assyrtiko volcanic wines at centuries-old local wineries.',
      'Hire a luxury yacht for caldera swimming.'
    ],
    travelStyle: 'Beach',
    topAttractions: [
      {
        id: 'att-yachtc',
        name: 'VIP Private Sunset Catamaran',
        description: 'Sail the deep blue waters of the caldera, stop at volcanic hot springs, and dine on authentic seafood.',
        estimatedTime: '5 Hours',
        image: 'https://images.unsplash.com/photo-1516939884455-1445c8652f83?auto=format&fit=crop&w=600&q=80',
        cost: 700
      },
      {
        id: 'att-akrotiri',
        name: 'Exclusive Akrotiri Guided Walk',
        description: 'Learn history at the archaeological preservation of the Aegean bronze age town.',
        estimatedTime: '2 Hours',
        image: 'https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=600&q=80',
        cost: 180
      }
    ],
    weather: {
      temperature: 24,
      condition: 'Sunny Breeze',
      season: 'Summer',
      forecast: [
        { day: 'Mon', temp: 24, condition: 'Sunny' },
        { day: 'Tue', temp: 25, condition: 'Sunny' },
        { day: 'Wed', temp: 24, condition: 'Partly Cloudy' },
        { day: 'Thu', temp: 23, condition: 'Windy' },
        { day: 'Fri', temp: 26, condition: 'Sunny' }
      ]
    },
    costBreakdown: {
      flights: 1300,
      hotels: 1800,
      food: 600,
      transportation: 300,
      activities: 600
    },
    coordinates: { lat: 36.3932, lng: 25.4615 }
  },
  {
    id: 'dest-rome',
    name: 'Rome',
    country: 'Italy',
    region: 'Europe',
    rating: 4.89,
    startingPrice: 3400,
    duration: '6 Days',
    includedServices: ['Historical Grand Hotel', 'Private Colosseum After-Hours Tour', 'Vatican Exclusive Entry', 'Pasta Masterclass'],
    heroImage: 'https://images.unsplash.com/photo-1552832230-c0197dd311b5?auto=format&fit=crop&w=1200&q=80',
    description: 'Steeped in nearly 3,000 years of history, philosophy, and culinary magic. Wander past monumental ancient masterpieces and boutique fashion arcades.',
    bestTimeToVisit: 'Spring or Autumn when the weather is warm and pleasant.',
    travelTips: [
      'Enter the Vatican City in the early morning private queue.',
      'Savor award-winning carbonara in quiet residential neighborhoods of Trastevere.',
      'Walk alongside ancient roman ruins inside exclusive restricted levels.'
    ],
    travelStyle: 'Luxury',
    topAttractions: [
      {
        id: 'att-rome-col',
        name: 'Colosseum Private Arena Access',
        description: 'Step directly onto the gladiator arena floor with restricted access, skipping public lines.',
        estimatedTime: '3 Hours',
        image: 'https://images.unsplash.com/photo-1552832230-c0197dd311b5?auto=format&fit=crop&w=600&q=80',
        cost: 320
      },
      {
        id: 'att-rome-vatican',
        name: 'Sistine Chapel Private Walk',
        description: 'Contemplate Michelangelo’s beautiful ceilings in complete silence before public hours.',
        estimatedTime: '3 Hours',
        image: 'https://images.unsplash.com/photo-1531572753322-ad063cecc140?auto=format&fit=crop&w=600&q=80',
        cost: 650
      }
    ],
    weather: {
      temperature: 23,
      condition: 'Sunny',
      season: 'Autumn',
      forecast: [
        { day: 'Mon', temp: 23, condition: 'Sunny' },
        { day: 'Tue', temp: 24, condition: 'Sunny' },
        { day: 'Wed', temp: 22, condition: 'Partly Cloudy' },
        { day: 'Thu', temp: 20, condition: 'Showers' },
        { day: 'Fri', temp: 22, condition: 'Sunny' }
      ]
    },
    costBreakdown: {
      flights: 1200,
      hotels: 1600,
      food: 800,
      transportation: 300,
      activities: 700
    },
    coordinates: { lat: 41.9028, lng: 12.4964 }
  },
  {
    id: 'dest-switzerland',
    name: 'Switzerland',
    country: 'Switzerland',
    region: 'Europe',
    rating: 4.96,
    startingPrice: 4800,
    duration: '6 Days',
    includedServices: ['Alpine Chalet Resort', 'Glacier Express First Class', 'Private Heli-Ski Tour', 'Gourmet Cheese Fondue Event'],
    heroImage: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=80',
    description: 'Immerse in pure pristine landscapes, dramatic towering Alpine peaks, mirrored lakes, and peak winter luxury resorts.',
    bestTimeToVisit: 'Winter (December to March) or Summer (June to August)',
    travelTips: [
      'Travel in style on the iconic red panoramic peak express lines.',
      'Sip luxury drinking chocolate in Zurich’s historical chocolate boutiques.',
      'Soak in outdoor thermal pools overlooking snowy peaks.'
    ],
    travelStyle: 'Mountains',
    topAttractions: [
      {
        id: 'att-jungfrau',
        name: 'Top of Europe Jungfraujoch Private VIP Lounge',
        description: 'Ascend majestic snowy mountains on a private historic railway with access to the elite observation deck.',
        estimatedTime: '6 Hours',
        image: 'https://images.unsplash.com/photo-1454496522488-7a8e488e8606?auto=format&fit=crop&w=600&q=80',
        cost: 450
      },
      {
        id: 'att-zermatt',
        name: 'Matterhorn Heli-Sighting Tour',
        description: 'An adrenaline-filled luxury helicopter flight circling the legendary peak with a glacier landing.',
        estimatedTime: '2 Hours',
        image: 'https://images.unsplash.com/photo-1502680390469-be75c86b636f?auto=format&fit=crop&w=600&q=80',
        cost: 950
      }
    ],
    weather: {
      temperature: 12,
      condition: 'Snow Slopes',
      season: 'Winter',
      forecast: [
        { day: 'Mon', temp: 12, condition: 'Sunny' },
        { day: 'Tue', temp: 10, condition: 'Sunny' },
        { day: 'Wed', temp: 8, condition: 'Snowy' },
        { day: 'Thu', temp: 6, condition: 'Snowy' },
        { day: 'Fri', temp: 9, condition: 'Sunny' }
      ]
    },
    costBreakdown: {
      flights: 1400,
      hotels: 2400,
      food: 950,
      transportation: 650,
      activities: 950
    },
    coordinates: { lat: 46.8182, lng: 8.2275 }
  }
];

export const HOTELS: Hotel[] = [
  {
    id: 'hotel-aman-tokyo',
    name: 'Aman Tokyo',
    rating: 4.96,
    starRating: 5,
    address: '1-5-6 Otemachi, Chiyoda-ku, Tokyo, Japan',
    description: 'Suspended in the sky over the imperial gardens, Aman Tokyo is an architectural masterpiece of serenity. Seamlessly incorporating traditional Shouji dividers and basalt stone tubs with ultra-modern soaring high glass ceilings.',
    heroImage: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=600&q=80'
    ],
    pricePerNight: 1250,
    amenities: ['Free WiFi', 'Pool', 'Spa', 'Gym', 'Breakfast', '24/7 Concierge', 'Michelin Restaurant', 'Chauffeur Service'],
    roomTypes: [
      {
        id: 'room-aman-deluxe',
        name: 'Deluxe King Suite (Imperial Garden View)',
        capacity: 2,
        price: 1250,
        features: ['Immersive floor-to-ceiling glass views', 'O furo soaking stone tub', 'Integrated wellness iPad controller', 'Champagne arrival bar'],
        image: 'https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=600&q=80'
      },
      {
        id: 'room-aman-corner',
        name: 'The Aman Signature Penthouse',
        capacity: 3,
        price: 2400,
        features: ['2,500 sq ft corner master suite', 'Private panoramic sky hot pool', 'Assigned round-the-clock butler', 'In-room sushi chef dining'],
        image: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=600&q=80'
      }
    ],
    reviews: [
      {
        id: 'hrev-1',
        userName: 'Marcus Sterling',
        userImage: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80',
        country: 'United States',
        rating: 5,
        comment: 'Unbelievable. The view of Mount Fuji in the distance while soaking in the hand-sculpted stone pool is something I will replicate in my thoughts forever. Exemplary staff.',
        date: 'May 12, 2026'
      },
      {
        id: 'hrev-2',
        userName: 'Lady Penelope',
        userImage: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&q=80',
        country: 'United Kingdom',
        rating: 5,
        comment: 'A true temple of peaceful living. The spa treatments are extraordinary.',
        date: 'April 29, 2026'
      }
    ],
    coordinates: { lat: 35.6854, lng: 139.7634 }
  },
  {
    id: 'hotel-one-only-maldives',
    name: 'One&Only Reethi Rah',
    rating: 4.98,
    starRating: 5,
    address: 'North Malé Atoll, Malé, Maldives',
    description: 'An exclusive tropical island oasis wrapped in jewel-blue bays and sugary white sand shores. Reethi Rah features bespoke overwater and beachfront estates offering maximum discretion.',
    heroImage: 'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=crop&w=600&q=80'
    ],
    pricePerNight: 1850,
    amenities: ['Free WiFi', 'Pool', 'Spa', 'Gym', 'Breakfast', 'Pet Friendly', 'Butler', 'Private Beach', 'Water Sports Equipment'],
    roomTypes: [
      {
        id: 'room-oo-lagoon',
        name: 'Overwater Sunset Pool Villa',
        capacity: 2,
        price: 1850,
        features: ['Floating glass floor panels', 'Hammocks floating over turquoise lagoon', 'Infinity plunge pool', 'Overwater outdoor shower'],
        image: 'https://images.unsplash.com/photo-1439066615861-d1af74d74000?auto=format&fit=crop&w=600&q=80'
      },
      {
        id: 'room-oo-estate',
        name: 'Grand Sunset Beachfront Residence',
        capacity: 4,
        price: 3600,
        features: ['Two separate living pavilions', 'Stretching private white-sand beach rail', 'Premium wine vault stocked', 'Dedicated buggy and driver'],
        image: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=600&q=80'
      }
    ],
    reviews: [
      {
        id: 'hrev-3',
        userName: 'Hans Zimmer',
        userImage: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80',
        country: 'Germany',
        rating: 5,
        comment: 'Absolute stillness. The sand feels like face powder and our butler, Isaac, anticipated our requests for coconut water and iced lattes every afternoon ahead of time.',
        date: 'June 02, 2026'
      }
    ],
    coordinates: { lat: 4.7291, lng: 73.3644 }
  },
  {
    id: 'hotel-ritz-paris',
    name: 'Ritz Paris',
    rating: 4.93,
    starRating: 5,
    address: '15 Place Vendôme, 75001 Paris, France',
    description: 'Steeped in French history, Place Vendôme’s crown jewel is the pinnacle of grand continental hospitality. Residence of Coco Chanel and Ernest Hemingway, containing private gilt rooms and classic gardens.',
    heroImage: 'https://images.unsplash.com/photo-1499856871958-5b9647a640db?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1499856871958-5b9647a640db?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=1200&q=80'
    ],
    pricePerNight: 1400,
    amenities: ['Free WiFi', 'Pool', 'Spa', 'Gym', 'Breakfast', 'Michelin Lounge', 'Vendome Butler', 'Historical Library Access'],
    roomTypes: [
      {
        id: 'room-ritz-exec',
        name: 'Vendôme Executive Salon',
        capacity: 2,
        price: 1400,
        features: ['Authentic Louis XV antique furniture', 'Drapped silk wall finishes', 'Gilt gold marble bathroom fixtures', 'Stretching tall views of Place Vendôme'],
        image: 'https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=600&q=80'
      },
      {
        id: 'room-ritz-suite',
        name: 'The Coco Chanel Suite',
        capacity: 2,
        price: 2900,
        features: ['Designed in collaboration with Coco Chanel', 'Exclusive collection of original artworks', 'A private lounge bar', 'Gourmet caviar breakfast list'],
        image: 'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=600&q=80'
      }
    ],
    reviews: [
      {
        id: 'hrev-4',
        userName: 'Gabriella Rossi',
        userImage: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80',
        country: 'Italy',
        rating: 5,
        comment: 'To stay at the Ritz is to step directly into a beautiful classic oil painting. The service makes one feel like monarchic royalty. Truly magical.',
        date: 'May 20, 2026'
      }
    ],
    coordinates: { lat: 48.8682, lng: 2.3294 }
  },
  {
    id: 'hotel-banyan-bali',
    name: 'Banyan Tree Ungasan',
    rating: 4.89,
    starRating: 5,
    address: 'Jalan Raya Nusa Dua Selatan, Ungasan, Bali, Indonesia',
    description: 'Poised on dramatic cliffs 70 meters above the roaring Indian Ocean, Banyan Tree Ungasan offers tranquility, ultimate spiritual sanctuary, and pure ocean breezes.',
    heroImage: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1552674605-db6ffd4facb5?auto=format&fit=crop&w=600&q=80'
    ],
    pricePerNight: 750,
    amenities: ['Free WiFi', 'Pool', 'Spa', 'Gym', 'Breakfast', 'Private Villa Club', 'Clifftop Dining', 'Sunset Yoga Pavilions'],
    roomTypes: [
      {
        id: 'room-ban-breeze',
        name: 'Ocean Breeze Sanctuary Villa',
        capacity: 2,
        price: 750,
        features: ['10-meter private infinity jet pool', 'Jet-massage outdoor tub', 'Bose premium surround-sound systems', 'A private meditation pavilion'],
        image: 'https://images.unsplash.com/photo-1584132967334-10e028bd69f7?auto=format&fit=crop&w=600&q=80'
      }
    ],
    reviews: [
      {
        id: 'hrev-5',
        userName: 'Aiko Tanaka',
        userImage: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&q=80',
        country: 'Japan',
        rating: 5,
        comment: 'Listening to the ocean waves crash beneath our infinity deck from Ubud and Uluwatu cliffs was spectacular. Highly recommend the couples herbal therapy.',
        date: 'June 10, 2026'
      }
    ],
    coordinates: { lat: -8.8433, lng: 115.1583 }
  }
];

export const TEAM_MEMBERS = [
  {
    name: 'Julian Vance',
    role: 'Founder & CEO',
    bio: 'Former luxury hospitality executive at Aman Resorts with 20 years curated experience.',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80'
  },
  {
    name: 'Seraphina Sterling',
    role: 'Chief Hospitality Officer',
    bio: 'Brings elite boutique concierge philosophies to the modern digital web space.',
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80'
  },
  {
    name: 'Kenji Takahashi',
    role: 'Lead AI Engineer',
    bio: 'Pioneering contextual neural agents tailored to micro-itineraries and boutique discoveries.',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80'
  }
];
