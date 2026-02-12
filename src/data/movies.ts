export interface FilmingLocation {
  name: string
  location: string
  country: string
  description: string
  sceneDescription: string
}

export interface Recipe {
  name: string
  description: string
  cuisine: string
  difficulty: 'Easy' | 'Medium' | 'Hard'
  servings: number
  keyIngredients: string[]
}

export interface MerchandiseLink {
  name: string
  url: string
  type: 'Clothing' | 'Collectibles' | 'Home' | 'Books' | 'Media' | 'Accessories'
}

export interface SoundtrackLink {
  platform: string
  url: string
}

export interface Movie {
  id: string
  title: string
  year: number
  description: string
  coolFacts: string[]
  filmGrabUrl: string
  letterboxdUrl: string
  soundtrackLinks: SoundtrackLink[]
  merchandiseLinks: MerchandiseLink[]
  fillingLocations: FilmingLocation[]
  recipes: Recipe[]
}

export const movies: Movie[] = [
  {
    id: 'lotr',
    title: 'The Lord of the Rings',
    year: 2001,
    description: 'Epic fantasy adventure through Middle-earth',
    coolFacts: [
      'The entire trilogy was filmed in New Zealand over 438 days across 14 years of production, with Peter Jackson adapting all three books into a cinematic masterpiece.',
      'Many of the actor\'s injuries were real and kept in the film - Viggo Mortensen broke his toe kicking an orc\'s head and even broke his arm during one scene, but continued filming!'
    ],
    filmGrabUrl: 'https://film-grab.com/tag/the-lord-of-the-rings/',
    letterboxdUrl: 'https://letterboxd.com/film/the-lord-of-the-rings-the-fellowship-of-the-ring/',
    soundtrackLinks: [
      { platform: 'Spotify', url: 'https://open.spotify.com/album/0Y0x5lZL5D5SYlOxRQwZ56' },
      { platform: 'Apple Music', url: 'https://music.apple.com/us/album/the-lord-of-the-rings/id1440869669' },
      { platform: 'YouTube Music', url: 'https://music.youtube.com/search?q=lord+of+the+rings+soundtrack' }
    ],
    merchandiseLinks: [
      { name: '4K Ultra HD Trilogy Box Set', url: 'https://amazon.com/s?k=lord+of+the+rings+4k+blu+ray', type: 'Media' },
      { name: 'Official Funko Pop Figures', url: 'https://www.funko.com', type: 'Collectibles' },
      { name: 'Replica Rings & Jewelry', url: 'https://www.etsy.com/search?q=lord+of+the+rings+ring', type: 'Accessories' },
      { name: 'T-Shirts & Apparel', url: 'https://www.redbubble.com/shop/lotr', type: 'Clothing' },
      { name: 'Home Decor & Posters', url: 'https://www.amazon.com/s?k=lord+of+the+rings+poster', type: 'Home' }
    ],
    fillingLocations: [
      {
        name: 'Hobbiton Movie Set',
        location: 'Matamata',
        country: 'New Zealand',
        description: 'The iconic Shire village where the hobbits lived. A fully functional set that\'s now a major tourist attraction.',
        sceneDescription: 'Frodo\'s home and the starting point of the fellowship'
      },
      {
        name: 'Tongariro National Park',
        location: 'Waikato Region',
        country: 'New Zealand',
        description: 'The stunning volcanic landscape that doubled as Mount Doom and various Middle-earth terrains.',
        sceneDescription: 'The epic journey through Mordor'
      },
      {
        name: 'Arrowtown',
        location: 'Central Otago',
        country: 'New Zealand',
        description: 'A picturesque autumn setting that appeared in various scenes throughout the trilogy.',
        sceneDescription: 'Autumn scenes and hobbit villages'
      },
      {
        name: 'Putangirua Pinnacles',
        location: 'Wellington',
        country: 'New Zealand',
        description: 'Dramatic badlands used for the Rohan and Gondor regions, featuring otherworldly rock formations.',
        sceneDescription: 'The barren landscapes of Middle-earth'
      },
      {
        name: 'Mangapohoe Reserve',
        location: 'Auckland Region',
        country: 'New Zealand',
        description: 'Forest location used in various scenes featuring the Fellowship\'s journeys through nature.',
        sceneDescription: 'Ancient forests and woodland scenes'
      }
    ],
    recipes: [
      {
        name: 'Lembas Bread',
        description: 'The iconic elvish waybread from the movies - a sweet, honey-infused shortbread that\'s surprisingly simple to make.',
        cuisine: 'Fantasy/Medieval',
        difficulty: 'Easy',
        servings: 12,
        keyIngredients: ['Butter', 'Honey', 'Flour', 'Almonds', 'Sea salt']
      },
      {
        name: 'Hobbit Second Breakfast',
        description: 'A hearty spread featuring bacon, eggs, mushrooms, and fresh bread - the perfect hobbit indulgence.',
        cuisine: 'British',
        difficulty: 'Easy',
        servings: 2,
        keyIngredients: ['Eggs', 'Bacon', 'Mushrooms', 'Bread', 'Butter']
      },
      {
        name: 'Roasted Vegetables from Rivendell',
        description: 'Colorful roasted root vegetables inspired by the elven feasts in Rivendell.',
        cuisine: 'Vegetarian',
        difficulty: 'Easy',
        servings: 4,
        keyIngredients: ['Carrots', 'Parsnips', 'Potatoes', 'Olive oil', 'Rosemary']
      },
      {
        name: 'Arkenstone Dessert',
        description: 'A golden, jewel-like dessert featuring layers of honey cake and cream to mimic the legendary treasure.',
        cuisine: 'Medieval',
        difficulty: 'Medium',
        servings: 8,
        keyIngredients: ['Honey', 'Eggs', 'Heavy cream', 'Gold dust', 'Almonds']
      },
      {
        name: 'Mead of the Rohirrim',
        description: 'A honey-based fermented drink inspired by the warrior culture of Rohan.',
        cuisine: 'Medieval Beverage',
        difficulty: 'Hard',
        servings: 10,
        keyIngredients: ['Honey', 'Water', 'Yeast', 'Spices', 'Herbs']
      }
    ]
  },
  {
    id: 'thehobbit',
    title: 'The Hobbit',
    year: 2012,
    description: 'Bilbo\'s adventure to reclaim treasure from a dragon',
    coolFacts: [
      'Martin Freeman\'s hands had to be filmed separately from the main actors because his hands were too large to appear as a hobbit, so they used a scale double for close-ups.',
      'The dragon Smaug took 4 years to design and animate, making it one of the most detailed CGI creations ever made for cinema at the time.'
    ],
    filmGrabUrl: 'https://film-grab.com/tag/the-hobbit/',
    letterboxdUrl: 'https://letterboxd.com/film/the-hobbit-an-unexpected-journey/',
    soundtrackLinks: [
      { platform: 'Spotify', url: 'https://open.spotify.com/album/2mEpHXmVILiOgrVnJJ0Fmb' },
      { platform: 'Apple Music', url: 'https://music.apple.com/us/album/the-hobbit-an-unexpected-journey/id580844155' },
      { platform: 'YouTube Music', url: 'https://music.youtube.com/search?q=the+hobbit+soundtrack' }
    ],
    merchandiseLinks: [
      { name: 'The Hobbit Trilogy Blu-ray', url: 'https://amazon.com/s?k=the+hobbit+blu+ray+trilogy', type: 'Media' },
      { name: 'Smaug Dragon Collectibles', url: 'https://www.etsy.com/search?q=hobbit+smaug+figure', type: 'Collectibles' },
      { name: 'Dwarf Costume & Props', url: 'https://www.amazon.com/s?k=hobbit+dwarf+axe+costume', type: 'Clothing' },
      { name: 'Movie Art & Posters', url: 'https://www.amazon.com/s?k=the+hobbit+poster', type: 'Home' },
      { name: 'Action Figures', url: 'https://www.toysrus.com/search?query=hobbit', type: 'Collectibles' }
    ],
    fillingLocations: [
      {
        name: 'Hobbiton (Again)',
        location: 'Matamata',
        country: 'New Zealand',
        description: 'The same beloved Shire set where Bilbo\'s journey begins.',
        sceneDescription: 'Bag End and the Shire'
      },
      {
        name: 'Helm\'s Deep-inspired valleys',
        location: 'Wellington Region',
        country: 'New Zealand',
        description: 'Mountain valleys used for Misty Mountains sequences.',
        sceneDescription: 'The treacherous mountain paths'
      },
      {
        name: 'Rotorua Geothermal Area',
        location: 'Bay of Plenty',
        country: 'New Zealand',
        description: 'The geothermal landscape used for goblin tunnels and volcanic scenes.',
        sceneDescription: 'Goblin hideouts and underground realms'
      },
      {
        name: 'Takaka Hill',
        location: 'Tasman Region',
        country: 'New Zealand',
        description: 'Dense forests and limestone formations perfect for dramatic adventure scenes.',
        sceneDescription: 'Forest encounters and adventures'
      },
      {
        name: 'Lake Rotoiti',
        location: 'Nelson Lakes',
        country: 'New Zealand',
        description: 'Beautiful alpine lake with surrounding forests used for establishing shots.',
        sceneDescription: 'Lakeside and forest vistas'
      }
    ],
    recipes: [
      {
        name: 'Dwarf Bread',
        description: 'Heavy, dark bread that fuels dwarven journeys - dense and satisfying.',
        cuisine: 'Medieval',
        difficulty: 'Medium',
        servings: 8,
        keyIngredients: ['Rye flour', 'Whole wheat', 'Caraway seeds', 'Salt', 'Molasses']
      },
      {
        name: 'Goldberry\'s Fish Stew',
        description: 'A hearty fish stew inspired by the river-maiden\'s magical home.',
        cuisine: 'Medieval European',
        difficulty: 'Medium',
        servings: 4,
        keyIngredients: ['Fish', 'Potatoes', 'Onions', 'Herbs', 'Cream']
      },
      {
        name: 'Tauriel\'s Woodland Salad',
        description: 'Fresh, vibrant salad with wild greens and berries from Mirkwood.',
        cuisine: 'Elven/Vegetarian',
        difficulty: 'Easy',
        servings: 4,
        keyIngredients: ['Mixed greens', 'Berries', 'Nuts', 'Edible flowers', 'Olive oil']
      },
      {
        name: 'Smaug\'s Gold Treasure Cake',
        description: 'A decadent gold-dusted chocolate cake fit for a dragon\'s hoard.',
        cuisine: 'Dessert',
        difficulty: 'Medium',
        servings: 10,
        keyIngredients: ['Dark chocolate', 'Butter', 'Sugar', 'Eggs', 'Gold leaf']
      },
      {
        name: 'Lake-town Smoked Fish',
        description: 'Smoked fish inspired by the riverside city of Lake-town.',
        cuisine: 'Medieval/Smoking',
        difficulty: 'Hard',
        servings: 6,
        keyIngredients: ['Salmon', 'Wood chips', 'Salt', 'Sugar', 'Spices']
      }
    ]
  },
  {
    id: 'harrypotter',
    title: 'Harry Potter and the Philosopher\'s Stone',
    year: 2001,
    description: 'A young wizard discovers his magical heritage at Hogwarts',
    coolFacts: [
      'Daniel Radcliffe\'s glasses had no lenses because the camera reflections would be problematic - he had to wear contact lenses instead, though he was only 11 years old!',
      'The Philosophers Stone was actually filmed in Scotland, with Glenfinnan Viaduct being the iconic bridge used for the Hogwarts Express shots - you can still visit it today!'
    ],
    filmGrabUrl: 'https://film-grab.com/tag/harry-potter/',
    letterboxdUrl: 'https://letterboxd.com/film/harry-potter-and-the-philosophers-stone/',
    soundtrackLinks: [
      { platform: 'Spotify', url: 'https://open.spotify.com/album/6nB9lqGxsBlQ6Iu2Pqh7oY' },
      { platform: 'Apple Music', url: 'https://music.apple.com/us/album/harry-potter-and-the-philosophers-stone/id314157479' },
      { platform: 'YouTube Music', url: 'https://music.youtube.com/search?q=harry+potter+soundtrack' }
    ],
    merchandiseLinks: [
      { name: 'Complete Harry Potter Collection DVD/Blu-ray', url: 'https://amazon.com/s?k=harry+potter+complete+collection+blu+ray', type: 'Media' },
      { name: 'Harry Potter Wand Collection', url: 'https://www.harrypottershop.com', type: 'Accessories' },
      { name: 'Hogwarts House Robes', url: 'https://www.etsy.com/search?q=harry+potter+robes', type: 'Clothing' },
      { name: 'Funko Pop Figures', url: 'https://www.funko.com/products/search?query=harry+potter', type: 'Collectibles' },
      { name: 'Decorative Posters & Art', url: 'https://www.amazon.com/s?k=harry+potter+poster', type: 'Home' }
    ],
    fillingLocations: [
      {
        name: 'Alnwick Castle',
        location: 'Northumberland',
        country: 'England',
        description: 'The primary location for Hogwarts exterior shots. A real working castle open to visitors.',
        sceneDescription: 'Hogwarts Castle exterior'
      },
      {
        name: 'Gloucester Cathedral',
        location: 'Gloucestershire',
        country: 'England',
        description: 'The cloisters of this historic cathedral became Hogwarts\' corridors.',
        sceneDescription: 'Hogwarts corridors and halls'
      },
      {
        name: 'Platform Nine and Three-Quarters',
        location: 'King\'s Cross Station',
        country: 'England',
        description: 'The real King\'s Cross platform where Harry\'s journey begins. Fan favorite photo spot!',
        sceneDescription: 'The magical train station'
      },
      {
        name: 'Glenfinnan Viaduct',
        location: 'Scottish Highlands',
        country: 'Scotland',
        description: 'The famous bridge where the Hogwarts Express travels across the valley.',
        sceneDescription: 'Hogwarts Express scenes'
      },
      {
        name: 'Christ Church, Oxford',
        location: 'Oxford',
        country: 'England',
        description: 'The dining hall inspired the Great Hall with its iconic ceiling and long tables.',
        sceneDescription: 'Hogwarts Great Hall inspiration'
      }
    ],
    recipes: [
      {
        name: 'Butterbeer',
        description: 'The iconic magical drink served at Hogsmeade - creamy, sweet, and utterly magical.',
        cuisine: 'Fantasy Beverage',
        difficulty: 'Easy',
        servings: 4,
        keyIngredients: ['Butterscotch', 'Cream', 'Soda', 'Sugar', 'Vanilla']
      },
      {
        name: 'Chocolate Frogs',
        description: 'Molded chocolate frogs that would almost convince you they\'re alive!',
        cuisine: 'Dessert/Candy',
        difficulty: 'Medium',
        servings: 12,
        keyIngredients: ['Dark chocolate', 'Cocoa powder', 'Sugar', 'Mint', 'Molds']
      },
      {
        name: 'Pumpkin Juice',
        description: 'Fresh pumpkin juice served at the Great Hall feasts.',
        cuisine: 'Beverage',
        difficulty: 'Easy',
        servings: 6,
        keyIngredients: ['Pumpkin', 'Cinnamon', 'Nutmeg', 'Apple juice', 'Honey']
      },
      {
        name: 'Treacle Tart',
        description: 'Harry\'s favorite dessert - a golden, syrupy tart with breadcrumbs and lemon.',
        cuisine: 'British Dessert',
        difficulty: 'Medium',
        servings: 8,
        keyIngredients: ['Shortcrust pastry', 'Golden syrup', 'Breadcrumbs', 'Eggs', 'Lemon']
      },
      {
        name: 'Cauldron Cakes',
        description: 'Chocolate cakes shaped like cauldrons, served on the Hogwarts Express.',
        cuisine: 'Dessert',
        difficulty: 'Medium',
        servings: 12,
        keyIngredients: ['Chocolate', 'Butter', 'Sugar', 'Flour', 'Eggs']
      }
    ]
  }
]

export const getMovieById = (id: string): Movie | undefined => {
  return movies.find(movie => movie.id === id)
}

export const searchMovies = (query: string): Movie[] => {
  const lowerQuery = query.toLowerCase()
  return movies.filter(movie => 
    movie.title.toLowerCase().includes(lowerQuery) ||
    movie.description.toLowerCase().includes(lowerQuery)
  )
}
