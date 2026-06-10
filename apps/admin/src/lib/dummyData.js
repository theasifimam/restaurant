// Rich, premium dummy data for Mughl Console showcasing

export const DUMMY_DASHBOARD_METRICS = {
  totalRevenue: 248950,
  growth: 18.4,
  activeOrders: 14,
  activeBookings: 8,
  todayBookingsCount: 12,
  tableOccupancyRate: 67,
  monthlyRevenue: [45, 58, 62, 50, 78, 85, 92, 88, 95, 105, 115, 128],
  monthLabels: ['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec', 'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
  recentOrders: [
    { id: 'ORD-8924', customer: 'Aarav Mehta', amount: 3450.00, status: 'placed', time: '5 mins ago' },
    { id: 'ORD-8921', customer: 'Priyanka Sen', amount: 1850.50, status: 'delivered', time: '1 hour ago' },
    { id: 'ORD-8919', customer: 'Rohan Gupta', amount: 5600.00, status: 'delivered', time: '3 hours ago' },
    { id: 'ORD-8918', customer: 'Ananya Roy', amount: 2100.00, status: 'placed', time: '4 hours ago' },
    { id: 'ORD-8915', customer: 'Kabir Kapoor', amount: 4250.00, status: 'delivered', time: '1 day ago' }
  ]
};

export const DUMMY_ORDERS = [
  {
    _id: 'ord_66601f01de11a12345678901',
    createdAt: new Date(Date.now() - 5 * 60 * 1000).toISOString(), // 5 mins ago
    user: { name: 'Aarav Mehta', email: 'aarav.mehta@gmail.com' },
    items: [{ qty: 2 }, { qty: 1 }],
    finalAmount: 3450.00,
    orderStatus: 'placed',
    paymentStatus: 'pending',
    paymentMethod: 'UPI'
  },
  {
    _id: 'ord_66601f01de11a12345678902',
    createdAt: new Date(Date.now() - 60 * 60 * 1000).toISOString(), // 1 hour ago
    user: { name: 'Priyanka Sen', email: 'priyanka.sen@yahoo.com' },
    items: [{ qty: 1 }],
    finalAmount: 1850.50,
    orderStatus: 'delivered',
    paymentStatus: 'paid',
    paymentMethod: 'Card'
  },
  {
    _id: 'ord_66601f01de11a12345678903',
    createdAt: new Date(Date.now() - 3 * 3600 * 1000).toISOString(), // 3 hours ago
    user: { name: 'Rohan Gupta', email: 'rohan.gupta@outlook.com' },
    items: [{ qty: 3 }, { qty: 2 }],
    finalAmount: 5600.00,
    orderStatus: 'delivered',
    paymentStatus: 'paid',
    paymentMethod: 'UPI'
  },
  {
    _id: 'ord_66601f01de11a12345678904',
    createdAt: new Date(Date.now() - 4 * 3600 * 1000).toISOString(), // 4 hours ago
    user: { name: 'Ananya Roy', email: 'ananya.roy@gmail.com' },
    items: [{ qty: 1 }, { qty: 1 }],
    finalAmount: 2100.00,
    orderStatus: 'confirmed',
    paymentStatus: 'paid',
    paymentMethod: 'UPI'
  },
  {
    _id: 'ord_66601f01de11a12345678905',
    createdAt: new Date(Date.now() - 8 * 3600 * 1000).toISOString(), // 8 hours ago
    user: { name: 'Kabir Kapoor', email: 'kabir.k@gmail.com' },
    items: [{ qty: 4 }],
    finalAmount: 4250.00,
    orderStatus: 'shipped',
    paymentStatus: 'paid',
    paymentMethod: 'Card'
  },
  {
    _id: 'ord_66601f01de11a12345678906',
    createdAt: new Date(Date.now() - 24 * 3600 * 1000).toISOString(), // 1 day ago
    user: { name: 'Vikram Singh', email: 'vikram.singh@gmail.com' },
    items: [{ qty: 2 }],
    finalAmount: 3100.00,
    orderStatus: 'delivered',
    paymentStatus: 'paid',
    paymentMethod: 'COD'
  },
  {
    _id: 'ord_66601f01de11a12345678907',
    createdAt: new Date(Date.now() - 36 * 3600 * 1000).toISOString(), // 1.5 days ago
    user: { name: 'Meera Nair', email: 'meera.nair@icloud.com' },
    items: [{ qty: 1 }],
    finalAmount: 1450.00,
    orderStatus: 'cancelled',
    paymentStatus: 'refunded',
    paymentMethod: 'UPI'
  }
];

export const DUMMY_BOOKINGS = [
  {
    _id: 'book_000000000000000000000001',
    tableId: 'W1',
    name: 'Aarav Mehta',
    phone: '+91 98765 43210',
    time: '19:00',
    date: new Date().toISOString().split('T')[0],
    guests: 2,
    preOrder: true,
    bookingStatus: 'confirmed',
    paymentStatus: 'paid',
    paymentMethod: 'UPI',
    bookingFee: 500,
    vehicle: 'SUV',
    specialRequests: 'Window seat requested. Celebrating anniversary.'
  },
  {
    _id: 'book_000000000000000000000002',
    tableId: 'C2',
    name: 'Priya Sharma',
    phone: '+91 87654 32109',
    time: '19:30',
    date: new Date().toISOString().split('T')[0],
    guests: 4,
    preOrder: false,
    bookingStatus: 'confirmed',
    paymentStatus: 'paid',
    paymentMethod: 'Card',
    bookingFee: 1000,
    vehicle: 'Sedan',
    specialRequests: 'Need a high chair for child.'
  },
  {
    _id: 'book_000000000000000000000003',
    tableId: 'B1',
    name: 'Rohan Malhotra',
    phone: '+91 76543 21098',
    time: '20:00',
    date: new Date().toISOString().split('T')[0],
    guests: 6,
    preOrder: true,
    bookingStatus: 'confirmed',
    paymentStatus: 'paid',
    paymentMethod: 'UPI',
    bookingFee: 1500,
    vehicle: 'SUV',
    specialRequests: 'Lactose-free menu preference.'
  },
  {
    _id: 'book_000000000000000000000004',
    tableId: 'W3',
    name: 'Neha Gupta',
    phone: '+91 99999 88888',
    time: '19:00',
    date: new Date().toISOString().split('T')[0],
    guests: 2,
    preOrder: false,
    bookingStatus: 'pending',
    paymentStatus: 'pending',
    paymentMethod: 'UPI',
    bookingFee: 500,
    vehicle: 'None',
    specialRequests: 'None'
  },
  {
    _id: 'book_000000000000000000000005',
    tableId: 'C4',
    name: 'Siddharth Roy',
    phone: '+91 88888 77777',
    time: '21:00',
    date: new Date().toISOString().split('T')[0],
    guests: 4,
    preOrder: true,
    bookingStatus: 'completed',
    paymentStatus: 'paid',
    paymentMethod: 'UPI',
    bookingFee: 1000,
    vehicle: 'Sedan',
    specialRequests: 'None'
  },
  {
    _id: 'book_000000000000000000000006',
    tableId: 'B3',
    name: 'Anjali Verma',
    phone: '+91 77777 66666',
    time: '20:30',
    date: new Date().toISOString().split('T')[0],
    guests: 6,
    preOrder: false,
    bookingStatus: 'cancelled',
    paymentStatus: 'refunded',
    paymentMethod: 'Card',
    bookingFee: 1500,
    vehicle: 'SUV',
    specialRequests: 'Family gathering.'
  }
];

export const DUMMY_USERS = [
  {
    _id: 'user_000000000000000000000001',
    avatar: null,
    name: 'Aarav Mehta',
    email: 'aarav.mehta@gmail.com',
    role: 'admin',
    isEmailVerified: true,
    createdAt: '2025-01-15T10:00:00.000Z',
    isActive: true
  },
  {
    _id: 'user_000000000000000000000002',
    avatar: null,
    name: 'Priyanka Sen',
    email: 'priyanka.sen@yahoo.com',
    role: 'moderator',
    isEmailVerified: true,
    createdAt: '2025-02-20T11:30:00.000Z',
    isActive: true
  },
  {
    _id: 'user_000000000000000000000003',
    avatar: null,
    name: 'Rohan Gupta',
    email: 'rohan.gupta@outlook.com',
    role: 'user',
    isEmailVerified: true,
    createdAt: '2025-03-05T09:15:00.000Z',
    isActive: true
  },
  {
    _id: 'user_000000000000000000000004',
    avatar: null,
    name: 'Ananya Roy',
    email: 'ananya.roy@gmail.com',
    role: 'user',
    isEmailVerified: false,
    createdAt: '2025-04-12T14:20:00.000Z',
    isActive: false
  },
  {
    _id: 'user_000000000000000000000005',
    avatar: null,
    name: 'Kabir Kapoor',
    email: 'kabir.k@gmail.com',
    role: 'moderator',
    isEmailVerified: true,
    createdAt: '2025-05-18T16:45:00.000Z',
    isActive: true
  },
  {
    _id: 'user_000000000000000000000006',
    avatar: null,
    name: 'Vikram Singh',
    email: 'vikram.singh@gmail.com',
    role: 'user',
    isEmailVerified: true,
    createdAt: '2025-06-01T12:00:00.000Z',
    isActive: true
  }
];

export const DUMMY_SUBSCRIBERS = [
  {
    _id: 'sub_000000000000000000000001',
    email: 'newsletter.fan@gmail.com',
    isActive: true,
    createdAt: '2025-01-20T10:00:00.000Z'
  },
  {
    _id: 'sub_000000000000000000000002',
    email: 'gourmet.lover@yahoo.com',
    isActive: true,
    createdAt: '2025-02-22T14:30:00.000Z'
  },
  {
    _id: 'sub_000000000000000000000003',
    email: 'spicetraveler@outlook.com',
    isActive: true,
    createdAt: '2025-03-10T09:00:00.000Z'
  },
  {
    _id: 'sub_000000000000000000000004',
    email: 'highwayeats@gmail.com',
    isActive: false,
    createdAt: '2025-04-05T16:15:00.000Z'
  },
  {
    _id: 'sub_000000000000000000000005',
    email: 'royalmughlai@hotmail.com',
    isActive: true,
    createdAt: '2025-05-12T11:20:00.000Z'
  }
];

export const DUMMY_BANNERS = [
  {
    id: 'ban_000000000000000000000001',
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80',
    title: 'The Royal Mughlai Feast Campaign',
    status: 'Active',
    placement: 'Hero Banner',
    clicks: 1420,
    expiry: '2026-08-31T23:59:59.000Z'
  },
  {
    id: 'ban_000000000000000000000002',
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80',
    title: 'Weekend High-Road Dining Specials',
    status: 'Active',
    placement: 'Hero Banner',
    clicks: 840,
    expiry: '2026-07-15T23:59:59.000Z'
  },
  {
    id: 'ban_000000000000000000000003',
    image: 'https://images.unsplash.com/photo-1596797038530-2c107229654b?auto=format&fit=crop&w=800&q=80',
    title: 'Monsoon Sizzling Starters Launch',
    status: 'Scheduled',
    placement: 'Sidebar Banner',
    clicks: 0,
    expiry: '2026-09-30T23:59:59.000Z'
  }
];

export const DUMMY_PRODUCTS = [
  {
    _id: 'prod_000000000000000000000001',
    name: 'Mughlai Butter Chicken',
    sku: 'MUG-BTC-01',
    category: { name: 'Curries' },
    stock: 35,
    price: 349.00,
    isActive: true,
    images: ['https://images.unsplash.com/photo-1596797038530-2c107229654b?auto=format&fit=crop&w=800&q=80']
  },
  {
    _id: 'prod_000000000000000000000002',
    name: 'Tandoori Chicken Platter',
    sku: 'MUG-TCP-02',
    category: { name: 'Tandoor' },
    stock: 18,
    price: 499.00,
    isActive: true,
    images: ['https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80']
  },
  {
    _id: 'prod_000000000000000000000003',
    name: 'Shahi Paneer Tikka',
    sku: 'MUG-SPT-03',
    category: { name: 'Starters' },
    stock: 24,
    price: 299.00,
    isActive: true,
    images: ['https://images.unsplash.com/photo-1596797038530-2c107229654b?auto=format&fit=crop&w=800&q=80']
  },
  {
    _id: 'prod_000000000000000000000004',
    name: 'Zafrani Mutton Biryani',
    sku: 'MUG-ZMB-04',
    category: { name: 'Biryani' },
    stock: 0,
    price: 449.00,
    isActive: true,
    images: ['https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80']
  },
  {
    _id: 'prod_000000000000000000000005',
    name: 'Garlic Butter Naan',
    sku: 'MUG-GBN-05',
    category: { name: 'Breads' },
    stock: 120,
    price: 79.00,
    isActive: true,
    images: ['https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80']
  },
  {
    _id: 'prod_000000000000000000000006',
    name: 'Shahi Tukda',
    sku: 'MUG-STD-06',
    category: { name: 'Desserts' },
    stock: 5,
    price: 189.00,
    isActive: false,
    images: ['https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80']
  }
];
