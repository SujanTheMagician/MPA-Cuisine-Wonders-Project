/* Menu data — one place to change dishes, prices and categories. */
'use strict';

const MENU_CATEGORY_LABELS = {
  all: 'all dishes',
  street: 'street food',
  starters: 'starters',
  mains: 'mains',
  desserts: 'desserts',
  drinks: 'drinks'
};

const MENU = [
  {
    id: 'atho',
    name: 'Atho',
    price: 120,
    category: 'street',
    veg: false,
    description: 'Burmese-style noodle bowl with cabbage, fried onion, chilli oil and a squeeze of lime.',
    image: 'assets/images/food1.png',
    imageAlt: 'A bowl of Atho noodles with lime and coriander'
  },
  {
    id: 'egg-bhejo',
    name: 'Egg Bhejo',
    price: 90,
    category: 'street',
    veg: false,
    description: 'Shredded parotta tossed with egg, onion and pepper on a hot griddle.',
    image: 'assets/images/menu1.jpg',
    imageAlt: 'Egg Bhejo — parotta tossed with egg and onion'
  },
  {
    id: 'kothu-parotta',
    name: 'Kothu Parotta',
    price: 130,
    category: 'street',
    veg: false,
    description: 'Parotta chopped and beaten with chicken salna, egg and curry leaves.',
    image: 'assets/images/menu2.jpg',
    imageAlt: 'Kothu parotta being chopped on a griddle'
  },
  {
    id: 'chicken-65',
    name: 'Chicken 65',
    price: 180,
    category: 'starters',
    veg: false,
    description: 'Boneless chicken fried crisp, tossed with curry leaves, garlic and Kashmiri chilli.',
    image: 'assets/images/menu3.jpg',
    imageAlt: 'Chicken 65 with curry leaves and fried chilli'
  },
  {
    id: 'mushroom-pepper-fry',
    name: 'Mushroom Pepper Fry',
    price: 150,
    category: 'starters',
    veg: true,
    description: 'Button mushrooms tossed in coarsely ground pepper and small onion.',
    image: 'assets/images/menu4.jpg',
    imageAlt: 'Mushroom pepper fry in a small cast-iron pan'
  },
  {
    id: 'paneer-65',
    name: 'Paneer 65',
    price: 165,
    category: 'starters',
    veg: true,
    description: 'Cubes of paneer, rice-flour crisp, with yoghurt-chilli marinade.',
    image: 'assets/images/food2.png',
    imageAlt: 'Paneer 65 with a chilli-yoghurt dip'
  },
  {
    id: 'veg-biryani',
    name: 'Vegetable Biryani',
    price: 190,
    category: 'mains',
    veg: true,
    description: 'Seeraga samba rice dum-cooked with vegetables, mint and fried cashew.',
    image: 'assets/images/menu5.jpg',
    imageAlt: 'Vegetable biryani served with raita'
  },
  {
    id: 'chicken-biryani',
    name: 'Chicken Biryani',
    price: 240,
    category: 'mains',
    veg: false,
    description: 'Chennai-style biryani with a boiled egg, onion raita and brinjal salna.',
    image: 'assets/images/food3.png',
    imageAlt: 'Chicken biryani with boiled egg and raita'
  },
  {
    id: 'chettinad-chicken',
    name: 'Chettinad Chicken',
    price: 230,
    category: 'mains',
    veg: false,
    description: 'Chicken slow-cooked in a dark Chettinad masala, finished with coconut.',
    image: 'assets/images/menu3.jpg',
    imageAlt: 'Chettinad chicken curry in a clay bowl'
  },
  {
    id: 'veg-meals',
    name: 'Vegetarian Meals',
    price: 200,
    category: 'mains',
    veg: true,
    description: 'Unlimited rice, sambar, rasam, three poriyals, appalam and curd.',
    image: 'assets/images/menu4.jpg',
    imageAlt: 'A vegetarian thali with rice, sambar and poriyal'
  },
  {
    id: 'jigarthanda',
    name: 'Jigarthanda',
    price: 90,
    category: 'desserts',
    veg: true,
    description: 'Madurai-style almond gum and sarsaparilla drink, thick and ice cold.',
    image: 'assets/images/food2.png',
    imageAlt: 'A tall glass of Jigarthanda'
  },
  {
    id: 'semiya-payasam',
    name: 'Semiya Payasam',
    price: 70,
    category: 'desserts',
    veg: true,
    description: 'Vermicelli simmered in milk with cardamom, ghee-fried cashew and raisin.',
    image: 'assets/images/menu5.jpg',
    imageAlt: 'Semiya payasam in a small bowl'
  },
  {
    id: 'filter-coffee',
    name: 'Filter Coffee',
    price: 40,
    category: 'drinks',
    veg: true,
    description: 'Decoction from a steel dabara, frothed with hot milk and jaggery on request.',
    image: 'assets/images/menu1.jpg',
    imageAlt: 'Filter coffee in a steel tumbler and davara'
  },
  {
    id: 'nannari-soda',
    name: 'Nannari Lime Soda',
    price: 60,
    category: 'drinks',
    veg: true,
    description: 'Sarsaparilla syrup, fresh lime and soda — the cure for a Chennai afternoon.',
    image: 'assets/images/food1.png',
    imageAlt: 'A glass of nannari lime soda with ice'
  }
];
