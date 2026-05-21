export type Creator = {
  id: string
  username: string
  name: string
  bio: string
  longBio: string
  specialty: string
  location: string
  followers: number
  postsCount: number
  rating: number
  reviewCount: number
  avatarColor: string
  coverColor: string
  tier1Price: number
  tier2Price: number
  tier3Price: number
  tags: string[]
  isVerified: boolean
  joinedDate: string
}

export type Post = {
  id: string
  creatorUsername: string
  title: string
  excerpt: string
  teaType: string
  isLocked: boolean
  likes: number
  comments: number
  date: string
  type: 'review' | 'recipe' | 'tutorial' | 'ceremony' | 'news'
  imageColor: string
}

export const creators: Creator[] = [
  {
    id: '1',
    username: 'macha-maven',
    name: 'Mei Lin',
    bio: 'Japanese tea ceremony master & matcha specialist with 15+ years of experience.',
    longBio:
      'I have spent over 15 years studying the art of Japanese tea ceremony in Kyoto and now share my knowledge with tea lovers worldwide. From perfecting your matcha whisking technique to sourcing the finest ceremonial-grade leaves, I cover it all.',
    specialty: 'Matcha & Japanese Ceremony',
    location: 'Kyoto, Japan',
    followers: 12400,
    postsCount: 187,
    rating: 4.9,
    reviewCount: 342,
    avatarColor: '#4A7856',
    coverColor: '#2D5016',
    tier1Price: 5,
    tier2Price: 12,
    tier3Price: 25,
    tags: ['matcha', 'ceremony', 'japanese', 'wellness'],
    isVerified: true,
    joinedDate: 'March 2022',
  },
  {
    id: '2',
    username: 'oolong-oracle',
    name: 'Chen Wei',
    bio: 'Taiwanese oolong connoisseur traveling the tea mountains to bring you the best.',
    longBio:
      'Born in the heart of Taiwan\'s tea country, I have dedicated my life to discovering and sharing the incredible diversity of oolong teas. Each post takes you on a journey through mountain farms, processing techniques, and tasting notes.',
    specialty: 'Oolong & Taiwanese Tea',
    location: 'Taipei, Taiwan',
    followers: 8900,
    postsCount: 143,
    rating: 4.8,
    reviewCount: 218,
    avatarColor: '#8B5E3C',
    coverColor: '#5C3A1E',
    tier1Price: 6,
    tier2Price: 14,
    tier3Price: 30,
    tags: ['oolong', 'taiwanese', 'gongfu', 'tasting'],
    isVerified: true,
    joinedDate: 'June 2022',
  },
  {
    id: '3',
    username: 'herb-witch',
    name: 'Sage Holloway',
    bio: 'Herbalist & wildcrafter blending ancient wisdom with modern wellness.',
    longBio:
      'I forage, grow, and blend herbal teas that heal and delight. My subscribers get exclusive blend recipes, foraging guides, and the stories behind each ingredient I use in my Appalachian garden.',
    specialty: 'Herbal & Wellness Blends',
    location: 'Vermont, USA',
    followers: 15600,
    postsCount: 224,
    rating: 4.7,
    reviewCount: 491,
    avatarColor: '#7A5C2E',
    coverColor: '#3D2B0E',
    tier1Price: 4,
    tier2Price: 10,
    tier3Price: 20,
    tags: ['herbal', 'wellness', 'foraging', 'blending'],
    isVerified: true,
    joinedDate: 'January 2022',
  },
  {
    id: '4',
    username: 'pu-erh-pilgrim',
    name: 'Dao Ming',
    bio: 'Aged tea collector & Yunnan explorer hunting rare vintage pu-erh cakes.',
    longBio:
      'The world of aged pu-erh is deep, complex, and endlessly fascinating. I travel to Yunnan province to source rare cakes directly from tea mountains, and share my collection with subscribers through monthly tastings and storage tips.',
    specialty: 'Pu-erh & Aged Teas',
    location: 'Kunming, China',
    followers: 6700,
    postsCount: 98,
    rating: 4.9,
    reviewCount: 167,
    avatarColor: '#6B4226',
    coverColor: '#3A2010',
    tier1Price: 8,
    tier2Price: 18,
    tier3Price: 40,
    tags: ['puerh', 'aged', 'yunnan', 'collector'],
    isVerified: false,
    joinedDate: 'September 2022',
  },
  {
    id: '5',
    username: 'darjeeling-dreams',
    name: 'Priya Sharma',
    bio: 'Darjeeling native & first flush fanatic. I bring the Himalayan gardens to your cup.',
    longBio:
      'Growing up surrounded by Darjeeling\'s misty tea gardens gave me an unmatched perspective on Indian teas. I now review, rate, and source exceptional teas directly from estates — sharing the stories of the farmers behind every flush.',
    specialty: 'Indian & Darjeeling Teas',
    location: 'Darjeeling, India',
    followers: 9200,
    postsCount: 156,
    rating: 4.8,
    reviewCount: 284,
    avatarColor: '#C4922A',
    coverColor: '#7A5A10',
    tier1Price: 5,
    tier2Price: 12,
    tier3Price: 22,
    tags: ['darjeeling', 'indian', 'firstflush', 'estate'],
    isVerified: true,
    joinedDate: 'April 2022',
  },
  {
    id: '6',
    username: 'chatime-chef',
    name: 'Yuki Tanaka',
    bio: 'Chef & tea pairer — exploring the art of matching teas with food.',
    longBio:
      'After training as a chef in Tokyo, I became obsessed with tea pairing. My content bridges the culinary and tea worlds — from recipe development using tea as an ingredient to creating perfect pairing menus for every occasion.',
    specialty: 'Tea Cuisine & Pairing',
    location: 'Tokyo, Japan',
    followers: 11300,
    postsCount: 201,
    rating: 4.6,
    reviewCount: 328,
    avatarColor: '#D4A853',
    coverColor: '#8B6820',
    tier1Price: 6,
    tier2Price: 15,
    tier3Price: 28,
    tags: ['food', 'pairing', 'recipes', 'culinary'],
    isVerified: true,
    joinedDate: 'February 2022',
  },
]

export const posts: Post[] = [
  {
    id: 'p1',
    creatorUsername: 'macha-maven',
    title: 'The Perfect Matcha: Whisking Technique Masterclass',
    excerpt: 'After years of practice, I have finally decoded the exact wrist motion that produces the smoothest, most consistent foam every time...',
    teaType: 'Matcha',
    isLocked: false,
    likes: 847,
    comments: 134,
    date: '2 days ago',
    type: 'tutorial',
    imageColor: '#4A7856',
  },
  {
    id: 'p2',
    creatorUsername: 'macha-maven',
    title: 'Exclusive: Uji vs. Nishio Matcha Blind Tasting Results',
    excerpt: 'I compared 12 ceremonial-grade matcha from both regions side by side. The results surprised even me...',
    teaType: 'Matcha',
    isLocked: true,
    likes: 1203,
    comments: 289,
    date: '5 days ago',
    type: 'review',
    imageColor: '#2D5016',
  },
  {
    id: 'p3',
    creatorUsername: 'oolong-oracle',
    title: 'Li Shan High Mountain Oolong: A Complete Guide',
    excerpt: 'Grown above 2,000 meters in Taiwan\'s central mountains, Li Shan oolong is one of the most sought-after teas in the world...',
    teaType: 'Oolong',
    isLocked: false,
    likes: 612,
    comments: 87,
    date: '1 day ago',
    type: 'review',
    imageColor: '#8B5E3C',
  },
  {
    id: 'p4',
    creatorUsername: 'herb-witch',
    title: 'Spring Blend #7: Lemon Balm, Rose & Ashwagandha',
    excerpt: 'This month\'s exclusive member blend recipe is here — designed for stress relief and sleep support, with full sourcing guide...',
    teaType: 'Herbal',
    isLocked: true,
    likes: 2140,
    comments: 412,
    date: '3 days ago',
    type: 'recipe',
    imageColor: '#7A5C2E',
  },
  {
    id: 'p5',
    creatorUsername: 'darjeeling-dreams',
    title: 'First Flush 2025: My Top 5 Estate Picks',
    excerpt: 'The 2025 first flush season has produced some exceptional teas. Here are the five estates I am most excited about this year...',
    teaType: 'Darjeeling',
    isLocked: false,
    likes: 934,
    comments: 156,
    date: '1 week ago',
    type: 'review',
    imageColor: '#C4922A',
  },
  {
    id: 'p6',
    creatorUsername: 'chatime-chef',
    title: 'Hojicha Tiramisu: Full Recipe & Tutorial',
    excerpt: 'I replaced espresso with roasted hojicha in the classic tiramisu, and the results are incredible. Smoky, sweet, and deeply satisfying...',
    teaType: 'Hojicha',
    isLocked: false,
    likes: 1567,
    comments: 243,
    date: '4 days ago',
    type: 'recipe',
    imageColor: '#D4A853',
  },
]

export function getCreatorByUsername(username: string): Creator | undefined {
  return creators.find((c) => c.username === username)
}

export function getPostsByCreator(username: string): Post[] {
  return posts.filter((p) => p.creatorUsername === username)
}

export const categories = [
  'All',
  'Matcha',
  'Oolong',
  'Pu-erh',
  'Herbal',
  'Darjeeling',
  'Ceremony',
  'Recipes',
  'Wellness',
]
