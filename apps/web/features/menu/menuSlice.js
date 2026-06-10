import { createSlice } from '@reduxjs/toolkit';

const mockDishes = [
  {
    id: '1',
    name: 'Shahi Mutton Biryani',
    description: 'A royal delicacy of tender mutton cooked with fragrant basmati rice and secret Nawabi spices.',
    price: 350,
    category: 'Biryani',
    image: 'https://images.unsplash.com/photo-1631515243349-e0cb75fb8d3a?q=80&w=800&auto=format&fit=crop', // Stable Biryani link
    ingredients: ['Basmati Rice', 'Mutton', 'Saffron', 'Rose Water', 'Garam Masala', 'Ghee'],
  },
  {
    id: '2',
    name: 'Galouti Kebab',
    description: 'Melt-in-the-mouth minced meat kebabs infused with aromatic spices, a true Awadhi marvel.',
    price: 280,
    category: 'Kebabs',
    image: 'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?q=80&w=800&auto=format&fit=crop', // Stable Kebab link
    ingredients: ['Minced Lamb', 'Raw Papaya', 'Roasted Gram Flour', 'Mace', 'Cardamom', 'Ghee'],
  },
  {
    id: '3',
    name: 'Nihari Gosht',
    description: 'Slow-cooked mutton stew with bone marrow, simmered overnight in a rich, spicy gravy.',
    price: 420,
    category: 'Mughlai',
    image: 'https://images.unsplash.com/photo-1604329760661-e71dc83f8f26?q=80&w=800&auto=format&fit=crop', // Nihari image
    ingredients: ['Mutton Shanks', 'Bone Marrow', 'Wheat Flour', 'Mustard Oil', 'Nihari Masala'],
  },
  {
    id: '4',
    name: 'Chicken Tikka Masala',
    description: 'Charcoal-grilled chicken pieces in a luscious, creamy tomato and butter sauce.',
    price: 320,
    category: 'Mughlai',
    image: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?q=80&w=800&auto=format&fit=crop',
    ingredients: ['Chicken', 'Yogurt', 'Tomato Puree', 'Cream', 'Butter', 'Kasuri Methi'],
  },
  {
    id: '5',
    name: 'Hyderabadi Chicken Dum Biryani',
    description: 'Authentic kachchi yakhni biryani layered with marinated chicken and half-boiled basmati.',
    price: 300,
    category: 'Biryani',
    image: 'https://images.unsplash.com/photo-1631515243349-e0cb75fb8d3a?q=80&w=800&auto=format&fit=crop',
    ingredients: ['Chicken', 'Basmati Rice', 'Fried Onions', 'Mint', 'Yogurt', 'Whole Spices'],
  },
  {
    id: '6',
    name: 'Seekh Kebab',
    description: 'Spiced minced chicken skewers grilled over charcoal to smoky perfection.',
    price: 250,
    category: 'Kebabs',
    image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?q=80&w=800&auto=format&fit=crop', // Highly stable meat image
    ingredients: ['Minced Chicken', 'Onion', 'Green Chilli', 'Coriander', 'Cumin'],
  },
  {
    id: '7',
    name: 'Haleem',
    description: 'A slow-cooked, thick savory porridge made of wheat, barley, meat, and lentils.',
    price: 200,
    category: 'Local Specials',
    image: 'https://images.unsplash.com/photo-1588165171080-c89acfa5ee83?q=80&w=800&auto=format&fit=crop', // Haleem/Stew link
    ingredients: ['Wheat', 'Mutton', 'Lentils', 'Ghee', 'Fried Onions', 'Spices'],
  },
  {
    id: '8',
    name: 'Mutton Korma',
    description: 'A classic rich Mughal dish where meat is braised with yogurt, cream, and nut paste.',
    price: 380,
    category: 'Mughlai',
    image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?q=80&w=800&auto=format&fit=crop',
    ingredients: ['Mutton', 'Yogurt', 'Cashew Paste', 'Brown Onions', 'Kewra Water'],
  }
];

const initialState = {
  items: mockDishes,
  categories: ['All', 'Mughlai', 'Biryani', 'Kebabs', 'Local Specials'],
  selectedCategory: 'All',
};

const menuSlice = createSlice({
  name: 'menu',
  initialState,
  reducers: {
    setCategory: (state, action) => {
      state.selectedCategory = action.payload;
    },
  },
});

export const { setCategory } = menuSlice.actions;

export const selectMenu = (state) => state.menu.items;
export const selectCategories = (state) => state.menu.categories;
export const selectSelectedCategory = (state) => state.menu.selectedCategory;

export const selectFilteredMenu = (state) => {
  const items = state.menu.items;
  const category = state.menu.selectedCategory;
  if (category === 'All') return items;
  return items.filter(item => item.category === category);
};

export const selectDishById = (state, dishId) =>
  state.menu.items.find(item => item.id === dishId);

export default menuSlice.reducer;
