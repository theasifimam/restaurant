import { createSlice } from "@reduxjs/toolkit";

const initialRestaurants = [
  {
    id: "highway-haveli-madhubani",
    name: "Highway haveli",
    rawName:
      "[Highway haveli madhubani](http://googleusercontent.com/map_location_reference/0)",
    mapRefUrl: "http://googleusercontent.com/map_location_reference/0",
    extraMapRefUrl: "http://googleusercontent.com/map_location_reference/1",
    address: "NH27, Narpati Nagar, Bihar 847239",
    rating: 4.2,
    phone_number: "+91 76677 34771",
    opening_hours: {
      Monday: "11:00 AM - 1:00 AM",
      Tuesday: "11:00 AM - 1:00 AM",
      Wednesday: "11:00 AM - 1:00 AM",
      Thursday: "11:00 AM - 1:00 AM",
      Friday: "11:00 AM - 1:00 AM",
      Saturday: "11:00 AM - 1:00 AM",
      Sunday: "11:00 AM - 1:00 AM",
    },
    url: "https://maps.google.com/?cid=4133572239761479969&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQ",
    colors: {
      light: "#d97706",
      dark: "#fbbf24",
    },
  },
  {
    id: "dilli-restaurant",
    name: "Dilli Restaurant",
    rawName:
      "[Dilli Restaurant](http://googleusercontent.com/map_location_reference/2)",
    mapRefUrl: "http://googleusercontent.com/map_location_reference/2",
    extraMapRefUrl: "http://googleusercontent.com/map_location_reference/3",
    address: "Muria Nh 57 post Vill, Muria, Bihar 847115",
    rating: 4.1,
    phone_number: "+91 99907 08040",
    opening_hours: {
      Monday: "12:00 PM - 2:00 AM",
      Tuesday: "12:00 PM - 2:00 AM",
      Wednesday: "12:00 PM - 2:00 AM",
      Thursday: "12:00 PM - 2:00 AM",
      Friday: "12:00 PM - 2:00 AM",
      Saturday: "12:00 PM - 2:00 AM",
      Sunday: "12:00 PM - 2:00 AM",
    },
    url: "https://maps.google.com/?cid=13878370170309760871&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQ",
    colors: {
      light: "#e11d48",
      dark: "#fb7185",
    },
  },
  {
    id: "koyla-kabab",
    name: "KOYLA KABAB",
    rawName:
      "[KOYLA KABAB](http://googleusercontent.com/map_location_reference/4)",
    mapRefUrl: "http://googleusercontent.com/map_location_reference/4",
    extraMapRefUrl: "http://googleusercontent.com/map_location_reference/5",
    address:
      "Infront Of, Ismailganj Rd, Petrolpump, Laheriasarai, Darbhanga, Bihar 846001",
    rating: 4.2,
    phone_number: null,
    opening_hours: {
      Monday: "4:00 PM - 12:00 AM",
      Tuesday: "4:00 PM - 12:00 AM",
      Wednesday: "4:00 PM - 12:00 AM",
      Thursday: "4:00 PM - 12:00 AM",
      Friday: "4:00 PM - 12:00 AM",
      Saturday: "4:00 PM - 12:00 AM",
      Sunday: "4:00 PM - 12:00 AM",
    },
    url: "https://maps.google.com/?cid=1442616415730092857&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQ",
    colors: {
      light: "#ea580c",
      dark: "#fb923c",
    },
  },
  {
    id: "flavours",
    name: "Flavours",
    rawName:
      "[Flavours](http://googleusercontent.com/map_location_reference/6)",
    mapRefUrl: "http://googleusercontent.com/map_location_reference/6",
    extraMapRefUrl: "http://googleusercontent.com/map_location_reference/7",
    address:
      "Acme Tower South West Corner Of, Jail Rd, Housing Board Colony, Laheriasarai, Darbhanga, Bihar 846001",
    rating: 4.1,
    phone_number: "+91 88771 22000",
    opening_hours: {
      Monday: "11:00 AM - 11:00 PM",
      Tuesday: "11:00 AM - 11:00 PM",
      Wednesday: "11:00 AM - 11:00 PM",
      Thursday: "11:00 AM - 11:00 PM",
      Friday: "11:00 AM - 11:00 PM",
      Saturday: "11:00 AM - 11:00 PM",
      Sunday: "11:00 AM - 11:00 PM",
    },
    url: "http://www.flavours.thesaraiinn.com/",
    colors: {
      light: "#059669",
      dark: "#34d399",
    },
  },
  {
    id: "atithi-family-restaurant",
    name: "Atithi Family",
    rawName:
      "[Atithi Family Restaurant](http://googleusercontent.com/map_location_reference/8)",
    mapRefUrl: "http://googleusercontent.com/map_location_reference/8",
    extraMapRefUrl: "http://googleusercontent.com/map_location_reference/9",
    address: "NH527A, Raza Nagar, Mangalbani, Madhubani, Bihar 847213",
    rating: 3.9,
    phone_number: "+91 6276 296 888",
    opening_hours: {
      Monday: "11:00 AM - 10:30 PM",
      Tuesday: "11:00 AM - 10:30 PM",
      Wednesday: "11:00 AM - 10:30 PM",
      Thursday: "11:00 AM - 10:30 PM",
      Friday: "11:00 AM - 10:30 PM",
      Saturday: "11:00 AM - 10:30 PM",
      Sunday: "11:00 AM - 10:30 PM",
    },
    url: "https://maps.google.com/?cid=12139600154656049949&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQ",
    colors: {
      light: "#4f46e5",
      dark: "#818cf8",
    },
  },
];

const initialState = {
  restaurants: initialRestaurants,
  activeRestaurantIndex: 0,
};

const restaurantSlice = createSlice({
  name: "restaurant",
  initialState,
  reducers: {
    setActiveRestaurantIndex: (state, action) => {
      state.activeRestaurantIndex = action.payload;
    },
  },
});

export const { setActiveRestaurantIndex } = restaurantSlice.actions;

export const selectAllRestaurants = (state) => state.restaurant.restaurants;
export const selectActiveRestaurantIndex = (state) =>
  state.restaurant.activeRestaurantIndex;
export const selectActiveRestaurant = (state) =>
  state.restaurant.restaurants[state.restaurant.activeRestaurantIndex];

export default restaurantSlice.reducer;
