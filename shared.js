// Shared JavaScript for Vasam Vantalu Premium Catering Store
const PRODUCTS_KEY = 'vasam_vantalu_products';
const CART_KEY = 'vasam_vantalu_cart';
const ORDERS_KEY = 'vasam_vantalu_orders';

const defaultProducts = [
  {
    id: "chicken_biryani",
    name: "Chicken Dum Biryani",
    price: 650,
    unit: "kg",
    description: "Authentic Hyderabadi spice blend, slow-cooked in clay pots with long-grain Basmati rice and tender chicken.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDxo5KBOlinJL9U16M3QAKMm7KubKYIXabWGSm56MsJGdbClFIvqUjZE8HPk2OhghA3nnLoyLj0PYuQnmnF62A-7x1v6YUyacxQdsVVtFDr2q6a-ZN3eARA5ROxFL2_3SlgTz_GbSZbDz33Hf55pgCAIB_cWGYFSfNOtHnwQq4EZ9EhxxJMaNSJVUiw4wLKH_ON1WmoCorhTqElOhGSWua4MYTdoAXkQI69-U3b3VhYGxdly0qEjfM8JG9iWuo87c2Nv9uX2V_uaRc_",
    category: "Rice & Pulao",
    type: "NON-VEG"
  },
  {
    id: "paneer_masala",
    name: "Paneer Butter Masala",
    price: 520,
    unit: "kg",
    description: "Velvety tomato gravy enriched with farm-fresh paneer cubes, butter, and authentic Vasam secret spices.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuC0JTpEMWXROTjSI3yobmEcHm_j6pGbGt3u8DmNlh32C2HEKFoQ6vTB_JSQ1GwtyV9ScRBustKeatg_thnqyJlw67Pfe9yK6lY5ICVcg3bfWt91AIaHo7Nfhb1uNjYZ5B1s4vgMF6gsbVA_9i28jF32qDd6MXLqyNMUqJQeDx_-vN-sj8_68-UF5g3ngMn7VX1HYbHEdpdI_7-Kjf4UOUHKMs0IaPszBnheV0sWrs9bWDJBK0bP6mwGMd5Qki24N2SCvyBawizlizvg",
    category: "Veg Curries",
    type: "VEG"
  },
  {
    id: "snacks_box",
    name: "Assorted Snacks Box",
    price: 380,
    unit: "platter",
    description: "A crisp medley of Wada, Bajji, and Samosas served on traditional banana leaf with tangy chutney.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDTV02VKG8RGWfWsE7PG5qoQs9ULXa-HjFB9AjB_4lInwG6g3tDTW3ffSw21g0_lWxxHexsLuFs0XK0izQXATtaeJ4uaoaodVoOqdjPfe3B-Ml-7IIhqyu6nOmvH_FjYbQ-DlvAfBhUDHgnCea-m_CR5BtUGFekqFSRn9uLhFgg716oSxj6zFmO0GAlQbx0d3PcQkT8PmJTjE9Nge5viw1Mzd5ZBLr8zU1G7uHftKT8p2Ct8Gw0cBW7vg2N-d1D10YcQ4rumbCFxpG8",
    category: "Snacks",
    type: "VEG"
  },
  {
    id: "rose_jamun",
    name: "Rose Essence Jamun",
    price: 300,
    unit: "6pc",
    description: "Deep-fried milk solids soaked in a delicate saffron and rose-infused sugar syrup. Pure decadence.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCa53UkzFSV4iwPoo7-Ac_BN2_Xc6lGyoMorZ10CmDGrgns8mFz-wIiNv4ZYzwEBiXnFLIyG1EZLdnlBpkZjpDkjvvTiwA1nHL-9PKYHTEV8rTRneglV3E_WlN-ou4mx61gMtxdjzJ2o8HVF0_TWYuwPrnKaOlREne93NfWixCLZEFpGijB7VWSl1NsgbKwh41pk7kMf_Ewchv8Mfq9nJFt87TpacnOAIF1N71U2X7bvow-QURhs_JUNcuZyicgNsTiAF3AHGX0yjPM",
    category: "Desserts",
    type: "VEG"
  },
  {
    id: "tomato_pappu",
    name: "Tomato Pappu",
    price: 400,
    unit: "kg",
    description: "Home-style lentils cooked with tangy tomatoes, tempered with mustard seeds and fresh curry leaves.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDKfzIU0HTVwfKPxafFFS1jf7CExfmyUx8F8tTOhijtPor5_g9MByDpNUJz35wVtEDclZiMnRZAg9NwM5qbkxEmy_GlURyYzPm4RM-KWin8_7CUdXdd4_Da07ff9i8v8UwByRQ84fPwsr1GJ0zMyFvsx5SowfsWzLzhKPy0BjIKqFId9vApaQcb64t-2CmwATIPBh6nlU0SnXuJaJ3FH0PQH5mNwn9rzABsQ-kVsuWb3fgJJy4PMLzV5cPB5ayzYcWtYCtz8fmrHUrZ",
    category: "Veg Curries",
    type: "VEG"
  },
  {
    id: "mutton_biryani",
    name: "Shahi Mutton Biryani",
    price: 749,
    unit: "kg",
    description: "Aged Basmati, Saffron, Hand-picked Spices, slow-cooked to perfection with tender mutton.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCuozbEGDb-YStEh3_RGf2IndXHRgftcW64ZvGVeSS4Kaf9lWmIuqzUbPnJ8RCjqtff1g-biVJDu_ZJLpzdTonZwDm7s_u3hyhBbMt1KXgQbCuyOGQnyEyQjw9Z1DDPGMWQRwi0OjohHrtEYHVuXhN5KcS79h_8V4ojhMHV3KFaj_0b9tzezlByrZHtHWRW9ylLPj0p5gNC4e3JKTW_ys2SnXKFMemoEu2wPbZ-lkwWTU1X2maBc1CY2161BNVcg3Z7anJS4QUGz6cB",
    category: "Rice & Pulao",
    type: "NON-VEG"
  },
  {
    id: "murgh_makhani",
    name: "Murgh Makhani",
    price: 599,
    unit: "kg",
    description: "Chargrilled chicken in velvety tomato gravy with butter and cream.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDm0wawihAa7FgRLcwbHNaigAw_tMPbtakzYN0JC8ahXel4D7TUT3p-WZjAmyTtTpEEgbiKSdZDfdB1RudqEI4JhZ1rPN5IsmRqzHxJDTOoxiD1JUzrLDtRG_uLghQ5sOHe7ehQY3HwGMZPpGZ6CKVydJwS5fuCAj_QO7g5XCms9xQnLvMu8kCcI8SSOI-HmbTKGAhqJSPYMu1g-Q3V8SUm9aj03anuf5yue4N2A6FeT8XFfAP8thE0mqD4wVDD0Jsfr16uazKO8WCb",
    category: "Non-Veg",
    type: "NON-VEG"
  },
  {
    id: "garlic_naan",
    name: "Garlic Butter Naan",
    price: 180,
    unit: "set",
    description: "Set of 2 • Hand-stretched Tandoori bread, baked in a tandoor with fresh garlic and butter.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBI5Lp5mpVa41fq1M-UMB0aKOVjaLvdlSpE_GO1jxN3skVUjjMKOni7bQN3adEaWUlVPTw8a0mtvzp92PBU3RAv-_g17F-BHNKIWeWQs88EyVoaJRsXEGFNQZFMb26E2FyohaUORYEDzC0gOzGEQk3F1PbsBwGx2w5fVjoxXPgVdYEXKNhHoA6Xb1gSNlKx1YZXjL0Lrvax0b-91cYEFvo__eizwA_3e2CyVhPkHc2mgKUvoDgV0vxzP_P7igtH_4DDkK_zI3xfGMgn",
    category: "Veg Curries",
    type: "VEG"
  },
  {
    id: "gongura_chicken",
    name: "Gongura Chicken",
    price: 320,
    unit: "kg",
    description: "Vibrant red Gongura Chicken curry with green sorrel leaves and tender chicken pieces.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuALLHJfSh5hL5UP936ZJuByb-2AUUt-BYrWDRgwUBLqqxOAtbnsliI2rR_AKfxapeUeBI5U32smomXfP9kxqw5xwN8QJhy9NVIzFdzmTunWT_cq5cXa5FZIxe9Iaf0C7lQcUPdXJa1njUSby1Sf3fSTQgyuRo_kEbnGFwQCZnTJqo3e3i4pg0ZdwtCnRzlb0oSAoD0J7uRoUIUcjMfP-jrTrALSsc4o4UV4JgI8r1LKq58UWIEPxuPZSSVKP6EkcOWGnS3eyOt8qfT-",
    category: "Non-Veg",
    type: "NON-VEG"
  }
];

const seedOrders = [
  {
    id: "VV-12401",
    customer: "Ananya Sharma",
    phone: "+91 9988776655",
    address: "Apt 4B, Signature Towers, Madhapur, Hyderabad - 500081",
    items: "Tomato Pappu (1), Garlic Butter Naan (2)",
    total: 760,
    status: "Pending",
    timestamp: new Date(Date.now() - 1000 * 60 * 15).toISOString()
  },
  {
    id: "VV-12398",
    customer: "Suresh Kumar",
    phone: "+91 9876543210",
    address: "H.No 12-3, Film Nagar, Hyderabad - 500096",
    items: "Chicken Dum Biryani (2), Rose Essence Jamun (1)",
    total: 1600,
    status: "Delivered",
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 4).toISOString()
  },
  {
    id: "VV-12395",
    customer: "Megha Rao",
    phone: "+91 8877665544",
    address: "G3, Marvel Residency, Gachibowli, Hyderabad - 500032",
    items: "Paneer Butter Masala (1), Murgh Makhani (1)",
    total: 1119,
    status: "Delivered",
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString()
  }
];

// Helper Functions
function getProducts() {
  const p = localStorage.getItem(PRODUCTS_KEY);
  if (!p) {
    localStorage.setItem(PRODUCTS_KEY, JSON.stringify(defaultProducts));
    return defaultProducts;
  }
  return JSON.parse(p);
}

function saveProducts(products) {
  localStorage.setItem(PRODUCTS_KEY, JSON.stringify(products));
}

function getCart() {
  const c = localStorage.getItem(CART_KEY);
  return c ? JSON.parse(c) : [];
}

function saveCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  updateCartBadges();
  window.dispatchEvent(new Event('cartUpdated'));
}

function addToCart(productId, quantity = 1) {
  const products = getProducts();
  const product = products.find(p => p.id === productId);
  if (!product) return;

  const cart = getCart();
  const existing = cart.find(item => item.id === productId);
  if (existing) {
    existing.quantity += quantity;
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      unit: product.unit,
      image: product.image,
      category: product.category,
      type: product.type,
      quantity: quantity
    });
  }
  saveCart(cart);
}

function removeFromCart(productId) {
  let cart = getCart();
  cart = cart.filter(item => item.id !== productId);
  saveCart(cart);
}

function updateCartQuantity(productId, quantity) {
  const cart = getCart();
  const existing = cart.find(item => item.id === productId);
  if (existing) {
    existing.quantity = parseInt(quantity);
    if (existing.quantity <= 0) {
      removeFromCart(productId);
      return;
    }
  }
  saveCart(cart);
}

function clearCart() {
  localStorage.removeItem(CART_KEY);
  updateCartBadges();
  window.dispatchEvent(new Event('cartUpdated'));
}

function getOrders() {
  const o = localStorage.getItem(ORDERS_KEY);
  if (!o) {
    localStorage.setItem(ORDERS_KEY, JSON.stringify(seedOrders));
    return seedOrders;
  }
  return JSON.parse(o);
}

function saveOrders(orders) {
  localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
}

function addOrder(order) {
  const orders = getOrders();
  orders.unshift(order);
  saveOrders(orders);
}

// Update badges on the screen
function updateCartBadges() {
  const cart = getCart();
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  
  // Update header badges
  const headerBadges = document.querySelectorAll('#cart-badge-header');
  headerBadges.forEach(badge => {
    badge.innerText = totalItems;
    if (totalItems > 0) {
      badge.classList.remove('hidden');
    } else {
      badge.classList.add('hidden');
    }
  });

  // Update other generic badge counters if any
  const textCounters = document.querySelectorAll('#cart-count-text');
  textCounters.forEach(counter => {
    counter.innerText = totalItems;
  });
}

// Auto-run badge updates on DOM Content Loaded
document.addEventListener('DOMContentLoaded', () => {
  updateCartBadges();
});
