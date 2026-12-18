// Cards for the /destinations/ hub. Every indexable public/destinations/<slug>/index.html
// needs an entry here: a test fails if a guide in the sitemap has no card.

export type DestinationRegion =
  | 'Europe'
  | 'Middle East'
  | 'Asia'
  | 'Africa and the Indian Ocean'
  | 'Americas'
  | 'Congo';

export interface DestinationCard {
  slug: string;
  name: string;
  region: DestinationRegion;
  image: string;
  alt: string;
  blurb: string;
  /** Matching Karibu Congo guide, for the Congo group (Karibu Congo leads on the two Congos). */
  karibuCongoUrl?: string;
}

export const destinationRegions: DestinationRegion[] = [
  'Europe',
  'Middle East',
  'Asia',
  'Africa and the Indian Ocean',
  'Americas',
  'Congo',
];

export const destinationCards: DestinationCard[] = [
  // Europe
  { slug: 'london', name: 'London', region: 'Europe', image: '/destinations/london/images/Thames-river-view-from-the-Shard.jpg', alt: 'Thames river view from the Shard in London', blurb: 'Royal history, world-class theatre, and a skyline rebuilt one century at a time' },
  { slug: 'manchester', name: 'Manchester', region: 'Europe', image: '/destinations/manchester/images/Manchester_Cathedral.jpg', alt: 'Manchester Cathedral and city skyline', blurb: 'Football rivalries, free museums, and the sound that never left Madchester' },
  { slug: 'paris', name: 'Paris', region: 'Europe', image: '/destinations/paris/images/eiffel-tower-trocadero.jpg', alt: 'Eiffel Tower at dusk', blurb: 'A two-hour lunch, a world-class museum, and a floodlit iron tower, all before dinner' },
  { slug: 'rome', name: 'Rome', region: 'Europe', image: '/destinations/rome/images/colosseum-rome.jpg', alt: 'The Colosseum in Rome', blurb: 'Ancient ruins, Baroque fountains, and a plate of cacio e pepe on every corner' },
  { slug: 'barcelona', name: 'Barcelona', region: 'Europe', image: '/destinations/barcelona/images/casa-mila-la-pedrera.webp', alt: 'Casa Milà (La Pedrera) in Barcelona', blurb: "Gaudí's landmarks, medieval lanes and tapas in a walkable seaside city" },
  { slug: 'istanbul', name: 'Istanbul', region: 'Europe', image: '/destinations/istanbul/images/hagia-sophia.jpg', alt: 'Hagia Sophia and the Istanbul skyline', blurb: 'Domes, bazaars, and ferries between two continents' },
  { slug: 'brussels', name: 'Brussels', region: 'Europe', image: '/destinations/brussels/images/atomium.webp', alt: 'The Atomium in Brussels', blurb: 'A giant steel atom, a gilded square and Belgian chocolate, all within a short ride' },

  // Middle East
  { slug: 'dubai', name: 'Dubai', region: 'Middle East', image: '/destinations/dubai/images/dubai-international-airport-dxb.jpg', alt: 'Dubai skyline', blurb: 'Record-breaking towers, desert dunes, and souks in between' },
  { slug: 'abu-dhabi', name: 'Abu Dhabi', region: 'Middle East', image: '/destinations/abu-dhabi/images/sheikh-zayed-grand-mosque.jpg', alt: 'Sheikh Zayed Grand Mosque', blurb: "Marble mosques, a palace turned museum, and Yas Island's theme parks" },
  { slug: 'doha', name: 'Doha', region: 'Middle East', image: '/destinations/doha/images/Doha-Corniche.webp', alt: 'Doha skyline from the Corniche', blurb: 'Souqs, skyline towers, and desert safaris in the same afternoon' },

  // Asia
  { slug: 'tokyo', name: 'Tokyo', region: 'Asia', image: '/destinations/tokyo/images/Tokyo-Skytree-Mount-Fuji.jpg', alt: 'Tokyo Skytree with Mount Fuji behind', blurb: 'Neon crossings, quiet gardens, temple courtyards and some of the best food on earth' },
  { slug: 'singapore', name: 'Singapore', region: 'Asia', image: '/destinations/singapore/images/marina-bay-sands-night.jpg', alt: 'Marina Bay Sands skyline at night in Singapore', blurb: 'Supertrees, chili crab, and a skyline that looks unreal even in person' },
  { slug: 'kuala-lumpur', name: 'Kuala Lumpur', region: 'Asia', image: '/destinations/kuala-lumpur/images/petronas-towers-skyline.webp', alt: 'The Petronas Twin Towers rising above the Kuala Lumpur skyline at dusk', blurb: "A rainforest-fringed skyline, a night market a street away from every hotel, and Malaysia's best food packed into one walkable city." },

  // Africa and the Indian Ocean
  { slug: 'marrakech', name: 'Marrakech', region: 'Africa and the Indian Ocean', image: '/destinations/marrakech/images/koutoubia-mosque-gardens.jpg', alt: 'Koutoubia Mosque and gardens in Marrakech', blurb: 'Rose-red palaces, a night market that never sits still, and desert sunsets within reach' },
  { slug: 'cairo', name: 'Cairo', region: 'Africa and the Indian Ocean', image: '/destinations/cairo/images/citadel-muhammad-ali-mosque.webp', alt: 'Mosque of Muhammad Ali at the Cairo Citadel', blurb: 'Pyramids, the Grand Egyptian Museum and a medieval bazaar, all within a short ride' },
  { slug: 'johannesburg', name: 'Johannesburg', region: 'Africa and the Indian Ocean', image: '/destinations/johannesburg/images/johannesburg-skyline-hero.webp', alt: 'Johannesburg city skyline', blurb: "Soweto's history, Sandton's skyline, and safari parks an hour from the airport" },
  { slug: 'kenya', name: 'Kenya', region: 'Africa and the Indian Ocean', image: '/destinations/kenya/images/giraffe-manor.jpg', alt: 'Giraffes at Giraffe Manor in Kenya', blurb: 'Safari plains, Nairobi giraffes, and white-sand coast' },
  { slug: 'zanzibar', name: 'Zanzibar', region: 'Africa and the Indian Ocean', image: '/destinations/zanzibar/images/nakupenda-sandbank.jpg', alt: 'Nakupenda sandbank off Zanzibar', blurb: 'Stone Town, sandbanks, and white-sand beaches' },
  { slug: 'seychelles', name: 'Seychelles', region: 'Africa and the Indian Ocean', image: '/destinations/seychelles/images/anse-source-dargent.jpg', alt: "Anse Source d'Argent beach, Seychelles", blurb: 'Granite boulders, jungle-backed beaches, and a rainforest older than the dinosaurs' },
  { slug: 'mauritius', name: 'Mauritius', region: 'Africa and the Indian Ocean', image: '/destinations/mauritius/images/flic-en-flac-beach.jpg', alt: 'Flic en Flac beach, Mauritius', blurb: 'Lagoon-blue water, a mountain shaped like a fortress, and a patch of hillside that comes in seven colours' },
  { slug: 'maldives', name: 'Maldives', region: 'Africa and the Indian Ocean', image: '/destinations/maldives/images/sandbank-lagoon.webp', alt: 'Sandbank and lagoon in the Maldives', blurb: 'Turquoise lagoons, house reefs and sandbanks that vanish at high tide' },

  // Americas
  { slug: 'new-york', name: 'New York', region: 'Americas', image: '/destinations/new-york/images/times-square.webp', alt: 'Times Square New York', blurb: 'Skyscrapers, world-class museums, and a Broadway marquee on every corner' },
  { slug: 'los-angeles', name: 'Los Angeles', region: 'Americas', image: '/destinations/los-angeles/images/Griffith-Observatory.jpg', alt: 'Griffith Observatory above Los Angeles', blurb: 'Film sets, hillside views, art-filled museums and a coastline that stretches for miles' },

  // Congo (Karibu Congo is the lead site for these)
  { slug: 'kinshasa', name: 'Kinshasa', region: 'Congo', image: '/destinations/kinshasa/images/kinshasa-financial-district.jpg', alt: 'Kinshasa skyline', blurb: "Rumba, river life, and the pulse of Central Africa's biggest city", karibuCongoUrl: 'https://www.karibucongo.com/destinations/kinshasa/' },
  { slug: 'brazzaville', name: 'Brazzaville', region: 'Congo', image: '/destinations/brazzaville/images/brazzaville-basilique-sainte-anne.jpg', alt: 'Basilique Sainte-Anne-du-Congo, Brazzaville', blurb: 'Riverside terraces, a green-roofed basilica, and Kinshasa shimmering across the water', karibuCongoUrl: 'https://www.karibucongo.com/destinations/brazzaville/' },
  { slug: 'pointe-noire', name: 'Pointe-Noire', region: 'Congo', image: '/destinations/pointe-noire/images/pointe-noire-port-autonome-hq.webp', alt: 'Port Autonome headquarters in Pointe-Noire', blurb: 'Atlantic beaches, the red cliffs of Diosso Gorge, fresh seafood, and whales off the Congolese coast', karibuCongoUrl: 'https://www.karibucongo.com/destinations/pointe-noire/' },
  { slug: 'muanda', name: 'Muanda', region: 'Congo', image: '/destinations/muanda/images/hero-beach-aerial.jpg', alt: 'Aerial view of the beach at Muanda', blurb: 'Atlantic beaches, river-mouth mangroves and nesting sea turtles on the DRC coast', karibuCongoUrl: 'https://www.karibucongo.com/destinations/muanda/' },
  { slug: 'conkouati', name: 'Conkouati-Douli National Park', region: 'Congo', image: '/destinations/conkouati/images/hero-whales.jpg', alt: 'Humpback whales off Conkouati-Douli National Park', blurb: 'Gorillas, forest elephants, chimpanzee islands and humpback whales where the rainforest meets the sea', karibuCongoUrl: 'https://www.karibucongo.com/discover-congo/conkouati/' },
];
