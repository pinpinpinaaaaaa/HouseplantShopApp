// Every plant in the shop, grouped by category.
// id: stable slug used in URLs, cart and saved data. Never change it.
// care: general guidance. petFriendly is kept conservative (cats and dogs).
// cost: price in US dollars, as a number. Use formatPrice() to display it.
const plantsArray = [
  {
    category: 'Air Purifying Plants',
    plants: [
      {
        id: 'snake-plant',
        name: 'Snake Plant',
        image: 'https://cdn.pixabay.com/photo/2021/01/22/06/04/snake-plant-5939187_1280.jpg',
        description: 'Upright, patterned leaves that suit almost any room.',
        cost: 15,
        care: {
          light: 'Low to bright, indirect light',
          water: 'Every 2 to 3 weeks',
          difficulty: 'Easy',
          petFriendly: 'No',
        },
      },
      {
        id: 'spider-plant',
        name: 'Spider Plant',
        image: 'https://cdn.pixabay.com/photo/2018/07/11/06/47/chlorophytum-3530413_1280.jpg',
        description: 'Arching striped leaves that send out baby plants.',
        cost: 12,
        care: {
          light: 'Bright, indirect light',
          water: 'Once a week',
          difficulty: 'Easy',
          petFriendly: 'Yes',
        },
      },
      {
        id: 'peace-lily',
        name: 'Peace Lily',
        image: 'https://cdn.pixabay.com/photo/2019/06/12/14/14/peace-lilies-4269365_1280.jpg',
        description: 'Glossy dark leaves with elegant white blooms.',
        cost: 18,
        care: {
          light: 'Low to medium, indirect light',
          water: 'Once a week',
          difficulty: 'Easy',
          petFriendly: 'No',
        },
      },
      {
        id: 'boston-fern',
        name: 'Boston Fern',
        image: 'https://cdn.pixabay.com/photo/2020/04/30/19/52/boston-fern-5114414_1280.jpg',
        description: 'Full, feathery fronds that love a humid room.',
        cost: 20,
        care: {
          light: 'Bright, indirect light',
          water: 'Keep soil lightly moist',
          difficulty: 'Moderate',
          petFriendly: 'Yes',
        },
      },
      {
        id: 'rubber-plant',
        name: 'Rubber Plant',
        image: 'https://cdn.pixabay.com/photo/2020/02/15/11/49/flower-4850729_1280.jpg',
        description: 'Thick, shiny leaves on a tall, tidy plant.',
        cost: 17,
        care: {
          light: 'Bright, indirect light',
          water: 'Every 1 to 2 weeks',
          difficulty: 'Easy',
          petFriendly: 'No',
        },
      },
      {
        id: 'pothos',
        name: 'Pothos',
        image: 'https://cdn.pixabay.com/photo/2018/11/15/10/32/plants-3816945_1280.jpg',
        description: 'Fast-growing trailing vine for shelves and baskets.',
        cost: 10,
        care: {
          light: 'Low to bright, indirect light',
          water: 'Every 1 to 2 weeks',
          difficulty: 'Easy',
          petFriendly: 'No',
        },
      },
    ],
  },
  {
    category: 'Aromatic Fragrant Plants',
    plants: [
      {
        id: 'lavender',
        name: 'Lavender',
        image: 'https://images.unsplash.com/photo-1611909023032-2d6b3134ecba?q=80&w=600&auto=format&fit=crop',
        description: 'Purple flower spikes with a classic, calming scent.',
        cost: 20,
        care: {
          light: 'Full sun',
          water: 'Every 1 to 2 weeks',
          difficulty: 'Moderate',
          petFriendly: 'No',
        },
      },
      {
        id: 'jasmine',
        name: 'Jasmine',
        image: 'https://images.unsplash.com/photo-1592729645009-b96d1e63d14b?q=80&w=600&auto=format&fit=crop',
        description: 'Climbing vine with sweetly scented white flowers.',
        cost: 18,
        care: {
          light: 'Bright light, some direct sun',
          water: 'Once or twice a week',
          difficulty: 'Moderate',
          petFriendly: 'Yes',
        },
      },
      {
        id: 'rosemary',
        name: 'Rosemary',
        image: 'https://cdn.pixabay.com/photo/2019/10/11/07/12/rosemary-4541241_1280.jpg',
        description: 'Woody herb with a fresh scent, great for cooking.',
        cost: 15,
        care: {
          light: 'Full sun',
          water: 'Every 1 to 2 weeks',
          difficulty: 'Moderate',
          petFriendly: 'Yes',
        },
      },
      {
        id: 'mint',
        name: 'Mint',
        image: 'https://cdn.pixabay.com/photo/2016/01/07/18/16/mint-1126282_1280.jpg',
        description: 'Refreshing aroma, popular in teas and cooking.',
        cost: 12,
        care: {
          light: 'Full sun to part shade',
          water: 'Keep soil moist',
          difficulty: 'Easy',
          petFriendly: 'No',
        },
      },
      {
        id: 'lemon-balm',
        name: 'Lemon Balm',
        image: 'https://cdn.pixabay.com/photo/2019/09/16/07/41/balm-4480134_1280.jpg',
        description: 'Soft green leaves with a bright citrus scent.',
        cost: 14,
        care: {
          light: 'Full sun to part shade',
          water: 'Once or twice a week',
          difficulty: 'Easy',
          petFriendly: 'Yes',
        },
      },
      {
        id: 'hyacinth',
        name: 'Hyacinth',
        image: 'https://cdn.pixabay.com/photo/2019/04/07/20/20/hyacinth-4110726_1280.jpg',
        description: 'Colorful spring blooms with a sweet fragrance.',
        cost: 22,
        care: {
          light: 'Bright, indirect light',
          water: 'Once a week while in bloom',
          difficulty: 'Moderate',
          petFriendly: 'No',
        },
      },
    ],
  },
  {
    category: 'Insect Repellent Plants',
    plants: [
      {
        id: 'oregano',
        name: 'Oregano',
        image: 'https://cdn.pixabay.com/photo/2015/05/30/21/20/oregano-790702_1280.jpg',
        description: 'Kitchen herb with a strong scent many insects dislike.',
        cost: 10,
        care: {
          light: 'Full sun',
          water: 'Once a week',
          difficulty: 'Easy',
          petFriendly: 'No',
        },
      },
      {
        id: 'marigold',
        name: 'Marigold',
        image: 'https://cdn.pixabay.com/photo/2022/02/22/05/45/marigold-7028063_1280.jpg',
        description: 'Bright blooms, a traditional companion plant in gardens.',
        cost: 8,
        care: {
          light: 'Full sun',
          water: 'Once or twice a week',
          difficulty: 'Easy',
          petFriendly: 'With caution',
        },
      },
      {
        id: 'geraniums',
        name: 'Geraniums',
        image: 'https://cdn.pixabay.com/photo/2012/04/26/21/51/flowerpot-43270_1280.jpg',
        description: 'Cheerful flowers with leaves that have a bold scent.',
        cost: 20,
        care: {
          light: 'Full sun',
          water: 'Once a week',
          difficulty: 'Easy',
          petFriendly: 'No',
        },
      },
      {
        id: 'basil',
        name: 'Basil',
        image: 'https://cdn.pixabay.com/photo/2016/07/24/20/48/tulsi-1539181_1280.jpg',
        description: 'Fragrant kitchen herb, often grown near windows.',
        cost: 9,
        care: {
          light: 'Full sun',
          water: 'Keep soil lightly moist',
          difficulty: 'Easy',
          petFriendly: 'Yes',
        },
      },
      {
        id: 'catnip',
        name: 'Catnip',
        image: 'https://cdn.pixabay.com/photo/2015/07/02/21/55/cat-829681_1280.jpg',
        description: 'Minty herb that many insects avoid and most cats adore.',
        cost: 13,
        care: {
          light: 'Full sun',
          water: 'Once a week',
          difficulty: 'Easy',
          petFriendly: 'With caution',
        },
      },
      {
        id: 'peppermint',
        name: 'Peppermint',
        image: 'https://cdn.pixabay.com/photo/2017/07/12/12/23/peppermint-2496773_1280.jpg',
        description: 'Strong, cool scent that is traditionally used to deter ants.',
        cost: 11,
        care: {
          light: 'Full sun to part shade',
          water: 'Keep soil moist',
          difficulty: 'Easy',
          petFriendly: 'No',
        },
      },
    ],
  },
  {
    category: 'Low Maintenance Plants',
    plants: [
      {
        id: 'zz-plant',
        name: 'ZZ Plant',
        image: 'https://images.unsplash.com/photo-1632207691143-643e2a9a9361?q=80&w=600&auto=format&fit=crop',
        description: 'Thrives in low light and needs very little water.',
        cost: 25,
        care: {
          light: 'Low to bright, indirect light',
          water: 'Every 2 to 3 weeks',
          difficulty: 'Easy',
          petFriendly: 'No',
        },
      },
      {
        id: 'cast-iron-plant',
        name: 'Cast Iron Plant',
        image: 'https://cdn.pixabay.com/photo/2017/02/16/18/04/cast-iron-plant-2072008_1280.jpg',
        description: 'Hardy plant that tolerates neglect and low light.',
        cost: 20,
        care: {
          light: 'Low to medium, indirect light',
          water: 'Every 1 to 2 weeks',
          difficulty: 'Easy',
          petFriendly: 'Yes',
        },
      },
      {
        id: 'succulents',
        name: 'Succulents',
        image: 'https://cdn.pixabay.com/photo/2016/11/21/16/05/cacti-1846147_1280.jpg',
        description: 'Drought-tolerant plants with unique shapes.',
        cost: 18,
        care: {
          light: 'Bright light',
          water: 'Every 2 to 3 weeks',
          difficulty: 'Easy',
          petFriendly: 'Depends on the species',
        },
      },
      {
        id: 'aloe-vera',
        name: 'Aloe Vera',
        image: 'https://cdn.pixabay.com/photo/2018/04/02/07/42/leaf-3283175_1280.jpg',
        description: 'Sculptural, fleshy leaves that need little water.',
        cost: 14,
        care: {
          light: 'Bright light',
          water: 'Every 2 to 3 weeks',
          difficulty: 'Easy',
          petFriendly: 'No',
        },
      },
      {
        id: 'echinacea',
        name: 'Echinacea',
        image: 'https://cdn.pixabay.com/photo/2014/12/05/03/53/echinacea-557477_1280.jpg',
        description: 'Drought-tolerant bloom that attracts pollinators.',
        cost: 16,
        care: {
          light: 'Full sun',
          water: 'Once a week',
          difficulty: 'Easy',
          petFriendly: 'With caution',
        },
      },
      {
        id: 'calendula',
        name: 'Calendula',
        image: 'https://cdn.pixabay.com/photo/2019/07/15/18/28/flowers-4340127_1280.jpg',
        description: 'Easy-growing flower with warm orange petals.',
        cost: 12,
        care: {
          light: 'Full sun',
          water: 'Once or twice a week',
          difficulty: 'Easy',
          petFriendly: 'Yes',
        },
      },
    ],
  },
];

// Flat list of all plants, each with its category name
export const allPlants = plantsArray.flatMap(({ category, plants }) =>
  plants.map((plant) => ({ ...plant, category }))
);

export const findPlantById = (id) => allPlants.find((plant) => plant.id === id);

export default plantsArray;
