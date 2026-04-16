import React, { useState, useEffect } from 'react';
import { apiService } from '../services/api';
import { Product } from '../types';
import { Search, ShoppingCart, User, Menu, MapPin, ChevronDown, X } from 'lucide-react';

interface StorefrontProps {
  user: string | null;
  role: 'user' | 'admin' | null;
  onLogout: () => void;
  onGoToLogin?: () => void;
  onGoToAdmin?: () => void;
  onGoToUserDashboard?: () => void;
}

const Storefront: React.FC<StorefrontProps> = ({ 
  user, 
  role, 
  onLogout, 
  onGoToLogin, 
  onGoToAdmin,
  onGoToUserDashboard 
}) => {
  const [products, setProducts] = useState<Product[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  
  // Cart & Checkout State
  const [cartItems, setCartItems] = useState<{product: Product, quantity: number}[]>([]);
  const [cartFeedback, setCartFeedback] = useState<Record<string, boolean>>({});
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [checkoutStep, setCheckoutStep] = useState<0 | 1 | 2>(0); // 0 = viewing cart, 1 = payment, 2 = success
  const [paymentMethod, setPaymentMethod] = useState('Credit Card');
  const [isPlacingOrder, setIsPlacingOrder] = useState(false);
  const [displayLimit, setDisplayLimit] = useState(24);
  const [showNewArrivals, setShowNewArrivals] = useState(false);
  const [showSummerSale, setShowSummerSale] = useState(false);
  // New Delivery States
  const [shippingAddress, setShippingAddress] = useState('123 E-Commerce St, Tech Park, Bengaluru, KA 560001');
  const [phoneNumber, setPhoneNumber] = useState('+91 9876543210');

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const data = await apiService.getProducts({ limit: 500 });
        setProducts(data);
      } catch (err) {
        console.error('Error fetching products:', err);
      }
    };
    fetchProducts();
  }, []);

  const categories = [
    "All", "Electronics & Tech", "Fashion", "Home & Kitchen", "Books & Stationery", "Sports & Fitness", "Beauty & Health", "Grocery", "Baby Products", 
    "Toys & Games", "Automotive", "Office & Business", "Pet Supplies", 
    "Garden & Outdoor", "Tools & Improvement", "Musical Instruments", "Software & Digital", "Video Games", 
    "Arts & Crafts", "Luggage & Travel", "Handmade", "Amazon Services"
  ];

  const AMAZON_SECTIONS = [
    {
      title: "Electronics & Tech",
      items: [
        { label: "Mobiles", img: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=300&q=80" },
        { label: "Laptops", img: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=300&q=80" },
        { label: "Audio", img: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300&q=80" },
        { label: "Cameras", img: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=300&q=80" }
      ]
    },
    {
      title: "Fashion",
      items: [
        { label: "Men's Wear", img: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=300&q=80" },
        { label: "Women's Wear", img: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=300&q=80" },
        { label: "Shoes", img: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=300&q=80" },
        { label: "Watches", img: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=300&q=80" }
      ]
    },
    {
      title: "Home & Kitchen",
      items: [
        { label: "Furniture", img: "https://images.unsplash.com/photo-1505843490538-5133c6c7d0e1?w=300&q=80" },
        { label: "Plants", img: "https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?w=300&q=80" },
        { label: "Decor", img: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=300&q=80" },
        { label: "Lighting", img: "https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?w=300&q=80" }
      ]
    },
    {
      title: "Beauty & Health",
      items: [
        { label: "Skincare", img: "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=300&q=80" },
        { label: "Makeup", img: "https://images.unsplash.com/photo-1596462502278-27bfdc4033c8?w=300&q=80" },
        { label: "Haircare", img: "https://images.unsplash.com/photo-1560067174-c5a3a8f37060?w=300&q=80" },
        { label: "Hygiene", img: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=300&q=80" }
      ]
    },
    {
      title: "Grocery",
      items: [
        { label: "Snacks", img: "https://images.unsplash.com/photo-1599490659213-e2b9527bb087?w=600&q=80" },
        { label: "Beverages", img: "https://images.unsplash.com/photo-1595981267035-23c4cf5c2f5e?w=600&q=80" },
        { label: "Fresh Food", img: "https://images.unsplash.com/photo-1542838132-92c53300491e?w=600&q=80" },
        { label: "Breakfast", img: "https://images.unsplash.com/photo-1525351484163-7529414344d8?w=600&q=80" }
      ]
    },
    {
      title: "Baby Products",
      items: [
        { label: "Diapers", img: "https://images.unsplash.com/photo-1622290291468-a28f7a7ac6a8?w=600&q=80" },
        { label: "Clothing", img: "https://images.unsplash.com/photo-1515488764276-beab7607c1e6?w=600&q=80" },
        { label: "Toys", img: "https://images.unsplash.com/photo-1608460525763-8393b4f5927d?w=600&q=80" },
        { label: "Baby Gear", img: "https://images.unsplash.com/photo-1594913785202-58389bbc3379?w=600&q=80" }
      ]
    },
    {
      title: "Books & Stationery",
      items: [
        { label: "Fiction", img: "https://images.unsplash.com/photo-1544816155-12df9643f363?w=300&q=80" },
        { label: "Kindle", img: "https://images.unsplash.com/photo-1592434134753-a70baf7979d7?w=300&q=80" },
        { label: "Non-Fiction", img: "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=300&q=80" },
        { label: "Children", img: "https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?w=300&q=80" }
      ]
    },
    {
      title: "Sports & Fitness",
      items: [
        { label: "Gym", img: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=300&q=80" },
        { label: "Yoga", img: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=300&q=80" },
        { label: "Cycling", img: "https://images.unsplash.com/photo-1485965120184-e220f721d03e?w=300&q=80" },
        { label: "Camping", img: "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=300&q=80" }
      ]
    },
    {
      title: "Automotive",
      items: [
        { label: "Car Spares", img: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=300&q=80" },
        { label: "Power Tools", img: "https://images.unsplash.com/photo-1504148455328-c376907d081c?w=300&q=80" },
        { label: "Hand Tools", img: "https://images.unsplash.com/photo-1530124395896-33c9d444aee8?w=300&q=80" },
        { label: "Safety Gear", img: "https://images.unsplash.com/photo-1558981403-c5f9899a28bc?w=300&q=80" }
      ]
    },
    {
      title: "Office & Business",
      items: [
        { label: "Stationery", img: "https://images.unsplash.com/photo-1583522650570-07ec8fd9281a?w=300&q=80" },
        { label: "Furniture", img: "https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=300&q=80" },
        { label: "Printers", img: "https://images.unsplash.com/photo-1612815154858-60aa4c59eaa6?w=300&q=80" },
        { label: "Paper", img: "https://images.unsplash.com/photo-1583339734020-f4ae9c647dcb?w=300&q=80" }
      ]
    },
    {
      title: "Pet Supplies",
      items: [
        { label: "Dog Food", img: "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?w=300&q=80" },
        { label: "Pet Toys", img: "https://images.unsplash.com/photo-1576201836106-db1758fd1c97?w=300&q=80" },
        { label: "Aquarium", img: "https://images.unsplash.com/photo-1522069169874-c58ec4b76be5?w=300&q=80" },
        { label: "Grooming", img: "https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?w=300&q=80" }
      ]
    },
    {
      title: "Arts, Crafts & Handmade",
      items: [
        { label: "Painting", img: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=300&q=80" },
        { label: "Jewelry", img: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=300&q=80" },
        { label: "DIY Kits", img: "https://images.unsplash.com/photo-1544816155-12df9643f363?w=300&q=80" },
        { label: "Crafts", img: "https://images.unsplash.com/photo-1525201548942-d8b8bb097fb3?w=300&q=80" }
      ]
    },
    {
      title: "Musical Instruments",
      items: [
        { label: "Guitars", img: "https://images.unsplash.com/photo-1525201548942-d8b8bb097fb3?w=300&q=80" },
        { label: "Keyboards", img: "https://images.unsplash.com/photo-1552422535-c45813c61732?w=300&q=80" },
        { label: "Drums", img: "https://images.unsplash.com/photo-1519892300165-cb5542fb47c7?w=300&q=80" },
        { label: "Studio Gear", img: "https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=300&q=80" }
      ]
    },
    {
      title: "Video Games & Gaming",
      items: [
        { label: "Consoles", img: "https://images.unsplash.com/photo-1486401899880-4e9412363d42?w=300&q=80" },
        { label: "Accessories", img: "https://images.unsplash.com/photo-1605898960710-bb2300b914ca?w=300&q=80" },
        { label: "PC Gaming", img: "https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?w=300&q=80" },
        { label: "VR Gear", img: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=300&q=80" }
      ]
    },
    {
      title: "Luggage & Travel",
      items: [
        { label: "Suitcases", img: "https://images.unsplash.com/photo-1565026057447-bc90a3dceb87?w=300&q=80" },
        { label: "Backpacks", img: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=300&q=80" },
        { label: "Travel Kits", img: "https://images.unsplash.com/photo-1521191775240-0aa7b895ea23?w=300&q=80" },
        { label: "Organizers", img: "https://images.unsplash.com/photo-1578912953255-a4ce43f11467?w=300&q=80" }
      ]
    },
    {
      title: "Software & Digital Services",
      items: [
        { label: "Software", img: "https://images.unsplash.com/photo-1563986768609-322da13575f3?w=300&q=80" },
        { label: "Apps", img: "https://images.unsplash.com/photo-1622290291468-a28f7a7ac6a8?w=300&q=80" },
        { label: "Subscriptions", img: "https://images.unsplash.com/photo-1556155092-490a1ba16284?w=300&q=80" },
        { label: "Gift Cards", img: "https://images.unsplash.com/photo-1549463512-20571b9bb75b?w=300&q=80" }
      ]
    },
    {
      title: "Health & Wellness",
      items: [
        { label: "Vitamins", img: "https://images.unsplash.com/photo-1505751172107-1172107?w=300&q=80" },
        { label: "Medical", img: "https://images.unsplash.com/photo-1587854692152-cbe66cdeeb4a?w=300&q=80" },
        { label: "Fitness", img: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=300&q=80" },
        { label: "Relaxation", img: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=300&q=80" }
      ]
    },
    {
      title: "Amazon Services",
      items: [
        { label: "Pharmacy", img: "https://images.unsplash.com/photo-1587854692152-cbe66cdeeb4a?w=300&q=80" },
        { label: "Fresh", img: "https://images.unsplash.com/photo-1542838132-92c53300491e?w=300&q=80" },
        { label: "Warehouse", img: "https://images.unsplash.com/photo-1586528116311-ad86196230f8?w=300&q=80" },
        { label: "Business", img: "https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=300&q=80" }
      ]
    },
    {
      title: "Industrial & Scientific",
      items: [
        { label: "Lab Gear", img: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=300&q=80" },
        { label: "Janitorial", img: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=300&q=80" },
        { label: "Measurement", img: "https://images.unsplash.com/photo-1530124395896-33c9d444aee8?w=300&q=80" },
        { label: "Power", img: "https://images.unsplash.com/photo-1504148455328-c376907d081c?w=300&q=80" }
      ]
    },
    {
      title: "Handmade Products",
      items: [
        { label: "Decor", img: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=300&q=80" },
        { label: "Jewelry", img: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=300&q=80" },
        { label: "Gifts", img: "https://images.unsplash.com/photo-1549463512-20571b9bb75b?w=300&q=80" },
        { label: "Accessories", img: "https://images.unsplash.com/photo-1525201548942-d8b8bb097fb3?w=300&q=80" }
      ]
    },
    {
      title: "Garden & Outdoor",
      items: [
        { label: "Gardening Tools", img: "https://images.unsplash.com/photo-1504148455328-c376907d081c?w=300&q=80" },
        { label: "Outdoor Furniture", img: "https://images.unsplash.com/photo-1505843490538-5133c6c7d0e1?w=300&q=80" },
        { label: "Grills", img: "https://images.unsplash.com/photo-1556911220-bff31c812dba?w=300&q=80" },
        { label: "Pots & Planters", img: "https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?w=300&q=80" }
      ]
    },
    {
      title: "Toys & Games",
      items: [
        { label: "Board Games", img: "https://images.unsplash.com/photo-1610890716171-6b1bb98ffd09?w=300&q=80" },
        { label: "Action Figures", img: "https://images.unsplash.com/photo-1596461404969-9ae70fc2970a?w=300&q=80" },
        { label: "Puzzles", img: "https://images.unsplash.com/photo-1585336261022-680e295ce3fe?w=300&q=80" },
        { label: "Dolls", img: "https://images.unsplash.com/photo-1515488764276-beab7607c1e6?w=300&q=80" }
      ]
    },
    {
      title: "Outdoors & Hiking",
      items: [
        { label: "Backpacks", img: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=300&q=80" },
        { label: "Tents", img: "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=300&q=80" },
        { label: "Footwear", img: "https://images.unsplash.com/photo-1551632436-cbf8dd35adfa?w=300&q=80" },
        { label: "Accessories", img: "https://images.unsplash.com/photo-1525909002-1b05e0c869d8?w=300&q=80" }
      ]
    },
    {
      title: "Kitchen & Dining",
      items: [
        { label: "Cookware", img: "https://images.unsplash.com/photo-1532012197267-da84d127e765?w=300&q=80" },
        { label: "Cutlery", img: "https://images.unsplash.com/photo-1510137600163-2729bc6959a6?w=300&q=80" },
        { label: "Appliances", img: "https://images.unsplash.com/photo-1584990347449-39b57e7a2f6e?w=300&q=80" },
        { label: "Dining", img: "https://images.unsplash.com/photo-1516714435131-44d6b64dc3a2?w=300&q=80" }
      ]
    },
    {
      title: "Personal Care",
      items: [
        { label: "Oral Care", img: "https://images.unsplash.com/photo-1559591937-e68ac33c5fd3?w=300&q=80" },
        { label: "Shaving", img: "https://images.unsplash.com/photo-1533038590840-1cde6b66b7c6?w=300&q=80" },
        { label: "Hygiene", img: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=300&q=80" },
        { label: "Deodorant", img: "https://images.unsplash.com/photo-1619601673898-d7b1a6a61f52?w=300&q=80" }
      ]
    },
    {
      title: "Sign in for the best experience",
      items: [
        { label: "Sign In", img: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=300&q=80" },
        { label: "Your Orders", img: "https://images.unsplash.com/photo-1521737711867-ee1713ab0e79?w=300&q=80" },
        { label: "Your Lists", img: "https://images.unsplash.com/photo-1556742044-3c52d6e88102?w=300&q=80" },
        { label: "Settings", img: "https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=300&q=80" }
      ]
    }
  ];

  const featuredBanners = [
    { id: 1, title: 'Summer Sale', desc: 'Up to 50% off on latest electronics', color: 'from-orange-400 to-yellow-500', img: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=800&q=80', action: () => { setShowSummerSale(true); setShowNewArrivals(false); } },
    { id: 2, title: 'New Arrivals', desc: 'Freshly added products just for you', color: 'from-blue-500 to-purple-600', img: 'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=800&q=80', action: () => { setShowNewArrivals(true); setShowSummerSale(false); } }
  ];

  // New arrivals = last 20 products by insertion order
  const newArrivals = [...products].reverse().slice(0, 20);

  const filteredProducts = products.filter(p => {
    const targetCat = selectedCategory.toLowerCase().trim();
    const productCat = (p.category || "").toLowerCase().trim();

    // Superior flexible matching
    const targetWords = targetCat.split(/[&\s,]+/).filter(w => w.length > 2);
    
    const matchesCategory = selectedCategory === 'All' || 
       productCat === targetCat ||
       productCat.includes(targetCat) || 
       targetCat.includes(productCat) ||
       (targetWords.length > 0 && targetWords.some(w => productCat.includes(w)));

    const matchesSearch = !searchQuery || 
       p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
       p.description?.toLowerCase().includes(searchQuery.toLowerCase());
       
    return matchesCategory && matchesSearch;
  });

  const cartTotal = cartItems.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const handleAddToCart = (product: Product) => {
    const id = product._id || product.name;
    setCartItems(prev => {
      const existing = prev.find(item => (item.product._id || item.product.name) === id);
      if (existing) {
        return prev.map(item => (item.product._id || item.product.name) === id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { product, quantity: 1 }];
    });
    
    setCartFeedback(prev => ({ ...prev, [id]: true }));
    setTimeout(() => {
      setCartFeedback(prev => ({ ...prev, [id]: false }));
    }, 1500);
  };

  const updateCartQuantity = (id: string, delta: number) => {
    setCartItems(prev => prev.map(item => {
      if ((item.product._id || item.product.name) === id) {
        return { ...item, quantity: Math.max(0, item.quantity + delta) };
      }
      return item;
    }).filter(item => item.quantity > 0));
  };

  const handleCheckout = async () => {
    if (!user) {
      if (onGoToLogin) onGoToLogin();
      return;
    }
    
    setIsPlacingOrder(true);
    try {
      // Create a mock order structure for the backend
      const orderData = {
        user_id: user, // Fallback user info
        user_name: user,
        items: cartItems.map(item => ({
          product_id: item.product._id || 'mock_id',
          product_name: item.product.name,
          quantity: item.quantity,
          price: item.product.price,
          image: getProductImage(item.product.name, item.product._id || 'seed')
        })),
        total_amount: cartTotal,
        payment_method: paymentMethod,
        shipping_address: shippingAddress,
        phone_number: phoneNumber
      };
      
      try {
        await apiService.placeOrder(orderData);
      } catch (err) {
        console.warn('Backend placeOrder failed, falling back to local success state', err);
      }
      
      setCheckoutStep(2); // Success view
      setCartItems([]);
    } finally {
      setIsPlacingOrder(false);
    }
  };

  const getProductImage = (name: string, seed: string) => {
    const nameLower = name.toLowerCase();
    // Electronics
    if (nameLower.includes('macbook') || nameLower.includes('laptop')) return 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=800&q=80';
    if (nameLower.includes('headphone') || nameLower.includes('earphone')) return 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&q=80';
    if (nameLower.includes('ipad') || nameLower.includes('tablet')) return 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=800&q=80';
    if (nameLower.includes('monitor') || nameLower.includes('display')) return 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=800&q=80';
    if (nameLower.includes('mouse') || nameLower.includes('keyboard')) return 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=800&q=80';
    if (nameLower.includes('phone') || nameLower.includes('iphone') || nameLower.includes('samsung')) return 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800&q=80';
    if (nameLower.includes('camera')) return 'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=800&q=80';
    if (nameLower.includes('speaker') || nameLower.includes('audio') || nameLower.includes('speaker')) return 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=800&q=80';
    if (nameLower.includes('watch') || nameLower.includes('smartwatch')) return 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&q=80';
    if (nameLower.includes('earbuds') || nameLower.includes('airpods')) return 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=800&q=80';
    if (nameLower.includes('tv') || nameLower.includes('television')) return 'https://images.unsplash.com/photo-1593359677879-a4bb92f4834e?w=800&q=80';
    
    // Fashion
    if (nameLower.includes('jacket') || nameLower.includes('blazer') || nameLower.includes('coat')) return 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=800&q=80';
    if (nameLower.includes('sweater') || nameLower.includes('hoodie')) return 'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=800&q=80';
    if (nameLower.includes('pant') || nameLower.includes('jean') || nameLower.includes('chinos')) return 'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=800&q=80';
    if (nameLower.includes('shirt') || nameLower.includes('tshirt') || nameLower.includes('tee')) return 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&q=80';
    if (nameLower.includes('dress') || nameLower.includes('skirt')) return 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=800&q=80';
    if (nameLower.includes('shoe') || nameLower.includes('sneaker') || nameLower.includes('boot')) return 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&q=80';
    if (nameLower.includes('bag') || nameLower.includes('handbag') || nameLower.includes('backpack')) return 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=800&q=80';
    
    // Home & Kitchen
    if (nameLower.includes('coffee') || nameLower.includes('espresso')) return 'https://images.unsplash.com/photo-1517686469429-8bdb88b9f907?w=800&q=80';
    if (nameLower.includes('chair') || nameLower.includes('sofa') || nameLower.includes('stool')) return 'https://images.unsplash.com/photo-1505843490538-5133c6c7d0e1?w=800&q=80';
    if (nameLower.includes('lamp') || nameLower.includes('light')) return 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=800&q=80';
    if (nameLower.includes('cookware') || nameLower.includes('pan') || nameLower.includes('pot') || nameLower.includes('kitchen')) return 'https://images.unsplash.com/photo-1584990347449-39b57e7a2f6e?w=800&q=80';
    
    // Sports & Fitness
    if (nameLower.includes('bike') || nameLower.includes('cycle')) return 'https://images.unsplash.com/photo-1485965120184-e220f721d03e?w=800&q=80';
    if (nameLower.includes('yoga') || nameLower.includes('mat')) return 'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=800&q=80';
    if (nameLower.includes('gym') || nameLower.includes('workout') || nameLower.includes('dumbell')) return 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=800&q=80';
    
    // Stationery & Books (REFINED)
    if (nameLower.includes('sketchbook') || nameLower.includes('drawing pad') || nameLower.includes('artist')) return 'https://images.unsplash.com/photo-1580136608260-4eb11f4b24fe?w=800&q=80';
    if (nameLower.includes('journal') || nameLower.includes('notebook')) return 'https://images.unsplash.com/photo-1544816155-12df9643f363?w=800&q=80';
    if (nameLower.includes('pen') || nameLower.includes('pencil') || nameLower.includes('writing')) return 'https://images.unsplash.com/photo-1585336261022-680e295ce3fe?w=800&q=80';
    if (nameLower.includes('note') || nameLower.includes('sticky') || nameLower.includes('paper')) return 'https://images.unsplash.com/photo-1583339734020-f4ae9c647dcb?w=800&q=80';
    if (nameLower.includes('book') || nameLower.includes('fiction')) return 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=800&q=80';

    // Grocery
    if (nameLower.includes('food') || nameLower.includes('snack') || nameLower.includes('organic')) return 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=800&q=80';
    
    // Fallback: More robust selection
    const hash = seed.split('').reduce((acc, c) => acc + c.charCodeAt(0), 0);
    const fallbacks = [
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&q=80',
      'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=800&q=80',
      'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=800&q=80',
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&q=80',
    ];
    return fallbacks[hash % fallbacks.length];
  };

  // ═══════════════════════════════════════════════════════════════
  // DEDICATED NEW ARRIVALS PAGE
  // ═══════════════════════════════════════════════════════════════
  if (showNewArrivals) {
    return (
      <div className="min-h-screen bg-[#eaeded] font-sans relative">
        {/* Top Header - same as main storefront */}
        <header className="bg-[#131921] text-white flex items-center px-4 py-2 gap-4 sticky top-0 z-50">
          <div className="flex items-center cursor-pointer" onClick={() => { setShowNewArrivals(false); setShowSummerSale(false); }}>
            <h1 className="text-2xl font-bold tracking-tight text-white">E-<span className="text-[#f08804]">Commerce</span></h1>
            <span className="text-xs -mt-3 text-gray-400">.com</span>
          </div>
          <div className="flex-1 flex items-center bg-white rounded-md overflow-hidden h-10 ml-2 focus-within:ring-2 ring-[#f08804]">
            <input 
              type="text" 
              className="flex-1 pl-3 h-full text-black outline-none placeholder-gray-400"
              placeholder="Search new arrivals..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <button className="bg-[#febd69] hover:bg-[#f3a847] px-4 h-full text-black transition-colors">
              <Search size={20} />
            </button>
          </div>
          <div className="flex items-center cursor-pointer hover:outline outline-1 outline-white p-1 rounded-sm font-bold mt-2 relative" onClick={() => setIsCartOpen(true)}>
            <span className="absolute -top-3 left-3 text-[#f08804] text-xs font-bold w-4 text-center">{cartCount}</span>
            <ShoppingCart size={32} />
            <span className="text-sm mt-2">Cart</span>
          </div>
        </header>

        {/* Breadcrumb / Back Navigation */}
        <div className="bg-white border-b border-gray-200 px-6 py-3 flex items-center gap-3">
          <button
            onClick={() => { setShowNewArrivals(false); setShowSummerSale(false); }}
            className="flex items-center gap-2 text-[#007185] hover:text-[#c45500] hover:underline text-sm font-medium transition-colors"
          >
            ← Back to Store
          </button>
          <span className="text-gray-300">|</span>
          <span className="text-sm text-gray-500">Home</span>
          <span className="text-gray-300">/</span>
          <span className="text-sm font-bold text-gray-800">New Arrivals</span>
        </div>

        {/* Hero Banner */}
        <div className="relative w-full h-[200px] md:h-[280px] overflow-hidden">
          <img 
            src="https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=1600&q=80" 
            alt="New Arrivals" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-blue-600/80 to-purple-700/80"></div>
          <div className="absolute inset-0 flex flex-col justify-center px-10">
            <div className="flex items-center gap-3 mb-2">
              <span className="bg-white/20 backdrop-blur-sm text-white text-xs font-bold px-3 py-1 rounded-full border border-white/30">✨ JUST DROPPED</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-black text-white drop-shadow-lg">New Arrivals</h1>
            <p className="text-lg md:text-xl text-white/90 mt-2 font-medium">{newArrivals.length} freshly added products curated for you</p>
          </div>
        </div>

        {/* Filters & Sort Bar */}
        <div className="bg-white border-b border-gray-200 px-6 py-3 flex items-center justify-between sticky top-[52px] z-40 shadow-sm">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-sm font-bold text-gray-700">Filter by:</span>
            {['All', 'Electronics', 'Fashion', 'Home & Kitchen', 'Beauty & Personal Care', 'Books & Stationery'].map(cat => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`text-xs px-3 py-1.5 rounded-full border font-medium transition-all ${
                  selectedCategory === cat
                    ? 'bg-[#131921] text-white border-[#131921]'
                    : 'border-gray-300 text-gray-600 hover:border-[#c45500] hover:text-[#c45500]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
          <span className="text-sm text-gray-500 hidden md:block">
            Showing <span className="font-bold text-gray-900">{newArrivals.filter(p => selectedCategory === 'All' || p.category.includes(selectedCategory)).length}</span> products
          </span>
        </div>

        {/* Product Grid */}
        <div className="max-w-[1500px] mx-auto px-6 py-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-5">
            {newArrivals
              .filter(p => {
                const matchesCat = selectedCategory === 'All' || p.category.includes(selectedCategory);
                const matchesSearch = !searchQuery || p.name.toLowerCase().includes(searchQuery.toLowerCase());
                return matchesCat && matchesSearch;
              })
              .map((product, index) => {
                const seed = product._id || index.toString();
                const imgUrl = getProductImage(product.name, seed);
                const id = product._id || product.name;
                return (
                  <div key={seed} className="bg-white rounded-lg shadow-sm hover:shadow-lg transition-all duration-300 cursor-pointer group overflow-hidden border border-gray-100">
                    <div className="relative w-full h-52 overflow-hidden bg-gray-50">
                      <img 
                        src={imgUrl} 
                        alt={product.name} 
                        className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500" 
                        loading="lazy" 
                      />
                      <span className="absolute top-3 left-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white text-[10px] font-bold px-3 py-1 rounded-full shadow-md">NEW</span>
                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors duration-300"></div>
                    </div>
                    <div className="p-4">
                      <p className="text-xs text-gray-400 font-medium uppercase tracking-wider mb-1">{product.category}</p>
                      <h3 className="text-sm font-bold text-gray-900 line-clamp-2 leading-snug mb-2 group-hover:text-[#c45500] transition-colors">{product.name}</h3>
                      <div className="flex items-center text-[#ffa41c] text-xs mb-2">
                        {'★★★★'}{'☆'}
                        <span className="text-gray-400 ml-1">({Math.floor(Math.random() * 500 + 50)})</span>
                      </div>
                      <div className="flex items-baseline gap-1 mb-3">
                        <span className="text-xs text-gray-500">₹</span>
                        <span className="text-xl font-extrabold text-gray-900">{Math.floor(product.price).toLocaleString()}</span>
                      </div>
                      <p className={`text-xs font-bold mb-3 ${product.stock > 0 ? 'text-green-600' : 'text-red-500'}`}>
                        {product.stock > 0 ? '✓ In Stock' : '✗ Out of Stock'}
                      </p>
                      <button 
                        onClick={(e) => { e.stopPropagation(); handleAddToCart(product); }}
                        disabled={product.stock <= 0}
                        className={`w-full text-xs font-bold py-2.5 rounded-full shadow-sm transition-all duration-200 ${
                          cartFeedback[id]
                            ? 'bg-green-500 text-white scale-95'
                            : 'bg-[#ffd814] hover:bg-[#f7ca00] text-gray-900 hover:shadow-md'
                        } ${product.stock <= 0 && 'opacity-40 cursor-not-allowed'}`}
                      >
                        {cartFeedback[id] ? '✓ Added to Cart' : 'Add to Cart'}
                      </button>
                    </div>
                  </div>
                );
              })}
          </div>

          {newArrivals.filter(p => selectedCategory === 'All' || p.category.includes(selectedCategory)).length === 0 && (
            <div className="bg-white rounded-lg p-12 text-center shadow-sm">
              <p className="text-gray-400 text-lg font-bold">No new arrivals found in this category.</p>
              <button onClick={() => setSelectedCategory('All')} className="mt-4 text-[#007185] hover:text-[#c45500] hover:underline font-medium">View all new arrivals</button>
            </div>
          )}
        </div>

        {/* Footer CTA */}
        <div className="bg-white border-t border-gray-200 py-8 text-center">
          <h3 className="text-lg font-bold text-gray-800 mb-2">Looking for more?</h3>
          <p className="text-sm text-gray-500 mb-4">Browse our full catalog with thousands of products</p>
          <button 
            onClick={() => { setShowNewArrivals(false); setShowSummerSale(false); }}
            className="bg-[#131921] text-white font-bold py-3 px-8 rounded-full text-sm hover:bg-[#232f3e] transition-colors shadow-md"
          >
            Browse All Products
          </button>
        </div>
      </div>
    );
  }

  // ═══════════════════════════════════════════════════════════════
  // DEDICATED SUMMER SALE PAGE
  // ═══════════════════════════════════════════════════════════════
  if (showSummerSale) {
    const saleProducts = products.filter(p => p.price > 1000 || p.category === 'Electronics' || p.category === 'Fashion');

    return (
      <div className="min-h-screen bg-[#eaeded] font-sans relative">
        <header className="bg-[#131921] text-white flex items-center px-4 py-2 gap-4 sticky top-0 z-50">
          <div className="flex items-center cursor-pointer" onClick={() => setShowSummerSale(false)}>
            <h1 className="text-2xl font-bold tracking-tight text-white">E-<span className="text-[#f08804]">Commerce</span></h1>
            <span className="text-xs -mt-3 text-gray-400">.com</span>
          </div>
          <div className="flex-1 flex items-center bg-white rounded-md overflow-hidden h-10 ml-2 focus-within:ring-2 ring-[#f08804]">
            <input 
              type="text" 
              className="flex-1 pl-3 h-full text-black outline-none placeholder-gray-400"
              placeholder="Search in Summer Sale..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <button className="bg-[#febd69] hover:bg-[#f3a847] px-4 h-full text-black transition-colors">
              <Search size={20} />
            </button>
          </div>
          <div className="flex items-center cursor-pointer hover:outline outline-1 outline-white p-1 rounded-sm font-bold mt-2 relative" onClick={() => setIsCartOpen(true)}>
            <span className="absolute -top-3 left-3 text-[#f08804] text-xs font-bold w-4 text-center">{cartCount}</span>
            <ShoppingCart size={32} />
            <span className="text-sm mt-2">Cart</span>
          </div>
        </header>

        <div className="bg-white border-b border-gray-200 px-6 py-3 flex items-center gap-3">
          <button onClick={() => setShowSummerSale(false)} className="flex items-center gap-2 text-[#007185] hover:text-[#c45500] hover:underline text-sm font-medium transition-colors">← Back to Store</button>
          <span className="text-gray-300">|</span>
          <span className="text-sm text-gray-500">Home</span>
          <span className="text-gray-300">/</span>
          <span className="text-sm font-bold text-gray-800">Summer Sale</span>
        </div>

        <div className="relative w-full h-[250px] md:h-[350px] overflow-hidden">
          <img src="https://images.unsplash.com/photo-1498049794561-7780e7231661?w=1600&q=80" alt="Summer Sale" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-orange-500/80 to-yellow-600/80"></div>
          <div className="absolute inset-0 flex flex-col justify-center px-10">
            <h1 className="text-5xl md:text-7xl font-black text-white drop-shadow-lg">Summer Sale</h1>
            <p className="text-xl md:text-2xl text-white/90 mt-2 font-medium">Up to 60% Off on Top Brands</p>
            <div className="mt-4 flex gap-4">
               <span className="bg-white text-orange-600 px-4 py-2 rounded-md font-bold text-sm shadow-md">Limited Time Only</span>
               <span className="bg-orange-600 text-white px-4 py-2 rounded-md font-bold text-sm shadow-md border border-orange-400">Shop Electronics</span>
            </div>
          </div>
        </div>

        <div className="bg-white border-b border-gray-200 px-6 py-3 flex items-center justify-between sticky top-[52px] z-40 shadow-sm">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-sm font-bold text-gray-700">Explore Deals:</span>
            {['All Deals', 'Mobile & Accessories', 'Laptops', 'Fashion', 'Home Essentials'].map(cat => (
              <button key={cat} className="text-xs px-3 py-1.5 rounded-full border border-gray-300 text-gray-600 hover:border-orange-500 hover:text-orange-500 font-medium">
                {cat}
              </button>
            ))}
          </div>
          <span className="text-sm text-gray-500 font-bold italic text-orange-600 animate-pulse">Deals ending soon!</span>
        </div>

        <div className="max-w-[1500px] mx-auto px-6 py-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-5">
            {saleProducts
              .filter(p => !searchQuery || p.name.toLowerCase().includes(searchQuery.toLowerCase()))
              .map((product, index) => {
                const seed = product._id || index.toString();
                const imgUrl = getProductImage(product.name, seed);
                const id = product._id || product.name;
                const discount = Math.floor(Math.random() * 30) + 20; 
                return (
                  <div key={seed} className="bg-white rounded-lg shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer group overflow-hidden border border-orange-100 relative">
                    <div className="absolute top-2 right-2 z-10 bg-red-600 text-white text-[10px] font-bold px-2 py-1 rounded shadow-sm">
                      -{discount}%
                    </div>
                    <div className="relative w-full h-52 overflow-hidden bg-gray-50">
                      <img src={imgUrl} alt={product.name} className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500" />
                    </div>
                    <div className="p-4">
                      <h3 className="text-sm font-bold text-gray-900 line-clamp-2 leading-snug mb-2 group-hover:text-orange-600 transition-colors">{product.name}</h3>
                      <div className="flex items-center gap-2 mb-3">
                        <span className="text-xl font-extrabold text-gray-900">₹{Math.floor(product.price * (1 - discount/100)).toLocaleString()}</span>
                        <span className="text-xs text-gray-400 line-through">₹{Math.floor(product.price).toLocaleString()}</span>
                      </div>
                      <button 
                        onClick={(e) => { e.stopPropagation(); handleAddToCart(product); }}
                        className={`w-full text-xs font-bold py-2.5 rounded-full shadow-sm transition-all duration-200 ${
                          cartFeedback[id] ? 'bg-green-500 text-white' : 'bg-orange-500 hover:bg-orange-600 text-white'
                        }`}
                      >
                        {cartFeedback[id] ? '✓ Added' : 'Claim Deal'}
                      </button>
                    </div>
                  </div>
                );
              })}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#eaeded] font-sans relative">
      
      {/* Cart Overlay & Sidebar */}
      {isCartOpen && (
        <div className="fixed inset-0 z-[100] flex justify-end">
          <div className="absolute inset-0 bg-black opacity-50" onClick={() => { setIsCartOpen(false); setCheckoutStep(0); }}></div>
          <div className="relative w-full max-w-md bg-white h-full shadow-2xl flex flex-col animate-slide-in-right z-10">
            <div className="p-4 border-b flex justify-between items-center bg-gray-50">
              <h2 className="text-xl font-bold">Shopping Cart ({cartCount})</h2>
              <button onClick={() => { setIsCartOpen(false); setCheckoutStep(0); }} className="hover:bg-gray-200 p-2 rounded-full transition-colors"><X size={24} /></button>
            </div>
            
            <div className="flex-1 overflow-y-auto p-4">
              {checkoutStep === 0 && (
                <>
                  {cartItems.length === 0 ? (
                    <div className="flex flex-col items-center justify-center h-full text-gray-500">
                      <ShoppingCart size={64} className="mb-4 text-gray-300" />
                      <p className="text-lg font-bold">Your Cart is Empty</p>
                      <button onClick={() => setIsCartOpen(false)} className="mt-4 text-[#007185] hover:text-[#c45500] hover:underline">Continue shopping</button>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {cartItems.map(item => {
                        const id = item.product._id || item.product.name;
                        return (
                          <div key={id} className="flex gap-4 border-b pb-4">
                            <div className="w-20 h-20 bg-gray-100 rounded flex-shrink-0">
                               <img src={getProductImage(item.product.name, id)} alt={item.product.name} className="w-full h-full object-cover rounded" />
                            </div>
                            <div className="flex-1">
                               <h3 className="text-sm font-bold text-gray-900 line-clamp-2">{item.product.name}</h3>
                               <p className="font-bold text-[#b12704] mt-1">₹{item.product.price.toLocaleString()}</p>
                               <div className="flex items-center gap-3 mt-2">
                                  <div className="flex items-center border rounded">
                                    <button onClick={() => updateCartQuantity(id, -1)} className="px-2 py-1 bg-gray-100 hover:bg-gray-200 text-gray-600">-</button>
                                    <span className="px-3 text-sm font-medium">{item.quantity}</span>
                                    <button onClick={() => updateCartQuantity(id, 1)} className="px-2 py-1 bg-gray-100 hover:bg-gray-200 text-gray-600">+</button>
                                  </div>
                                  <button onClick={() => updateCartQuantity(id, -item.quantity)} className="text-xs text-[#007185] hover:text-[#c45500] hover:underline">Delete</button>
                               </div>
                            </div>
                          </div>
                        )
                      })}
                    </div>
                  )}
                </>
              )}

              {checkoutStep === 1 && (
                <div className="space-y-6 fade-in">
                  <h3 className="text-lg font-black border-b pb-4 text-gray-900 tracking-tight">Delivery & Payment Details</h3>
                  
                  <div className="space-y-4">
                    <div>
                      <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2 ml-1">Contact Phone</label>
                      <input 
                         type="text" 
                         value={phoneNumber}
                         onChange={(e) => setPhoneNumber(e.target.value)}
                         className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:ring-2 ring-[#f08804] outline-none"
                         placeholder="Enter your contact number"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2 ml-1">Shipping Address</label>
                      <textarea 
                         rows={3}
                         value={shippingAddress}
                         onChange={(e) => setShippingAddress(e.target.value)}
                         className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:ring-2 ring-[#f08804] outline-none resize-none"
                         placeholder="Flat no, Street Name, Landmark..."
                      />
                    </div>
                  </div>

                  <div className="pt-4">
                    <h4 className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-4 ml-1">Payment Method</h4>
                    <div className="space-y-3">
                      {['UPI / Net Banking', 'Credit/Debit Card', 'Cash on Delivery'].map((method) => (
                        <label key={method} className={`flex items-center p-4 border rounded-2xl cursor-pointer transition-all ${paymentMethod === method ? 'border-[#f08804] bg-[#fcf8e3] shadow-inner' : 'hover:bg-gray-50 border-gray-100'}`}>
                          <input 
                            type="radio" 
                            name="payment" 
                            value={method}
                            checked={paymentMethod === method}
                            onChange={(e) => setPaymentMethod(e.target.value)}
                            className="mr-3 w-4 h-4 text-[#f08804] focus:ring-[#f08804]"
                          />
                          <span className="font-bold text-sm text-gray-800">{method}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {checkoutStep === 2 && (
                <div className="flex flex-col items-center justify-center h-full text-center space-y-4 fade-in">
                   <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center">
                     <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                   </div>
                   <h2 className="text-2xl font-bold text-gray-900">Order Placed!</h2>
                   <p className="text-gray-600">Thank you for shopping with E-Commerce. Your order is being processed.</p>
                   <p className="text-sm font-bold text-gray-500 mt-2">Paid via {paymentMethod}</p>
                   <button 
                     onClick={() => { setIsCartOpen(false); setCheckoutStep(0); }}
                     className="mt-6 w-full py-2 bg-gray-100 hover:bg-gray-200 text-black font-semibold rounded"
                   >
                     Continue Shopping
                   </button>
                </div>
              )}
            </div>

            {/* Cart Footer */}
            {cartItems.length > 0 && checkoutStep !== 2 && (
              <div className="p-5 border-t bg-white shadow-[0_-10px_20px_rgba(0,0,0,0.02)]">
                <div className="space-y-3 mb-6">
                  <div className="flex justify-between items-center text-sm text-gray-500">
                    <span>Taxable Value (Subtotal)</span>
                    <span>₹{cartTotal.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between items-center text-sm text-gray-500">
                    <span>CGST (2.5%)</span>
                    <span>₹{(cartTotal * 0.025).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
                  </div>
                  <div className="flex justify-between items-center text-sm text-gray-500 pb-3 border-b border-dashed">
                    <span>SGST (2.5%)</span>
                    <span>₹{(cartTotal * 0.025).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base font-bold text-gray-900">Order Total:</span>
                    <div className="text-right">
                      <span className="text-xl font-black text-[#b12704]">₹{(cartTotal * 1.05).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
                      <p className="text-[10px] text-gray-400 font-black uppercase tracking-widest mt-1">Inclusive of GST</p>
                    </div>
                  </div>
                </div>
                
                {checkoutStep === 0 ? (
                  <button 
                    onClick={() => {
                      if (!user && onGoToLogin) {
                        onGoToLogin();
                      } else {
                        setCheckoutStep(1);
                      }
                    }}
                    className="w-full py-4 px-4 bg-gradient-to-b from-[#ffd814] to-[#f7ca00] hover:from-[#f7ca00] hover:to-[#ffd814] text-black font-black text-sm rounded-xl shadow-lg hover:shadow-xl transition-all transform active:scale-[0.98]"
                  >
                    Proceed to Buy
                  </button>
                ) : checkoutStep === 1 ? (
                  <div className="flex gap-3">
                    <button 
                      onClick={() => setCheckoutStep(0)}
                      className="flex-1 py-4 px-4 bg-gray-100 hover:bg-gray-200 text-gray-800 font-bold text-sm rounded-xl transition-all shadow-sm"
                    >
                      Back
                    </button>
                    <button 
                      onClick={handleCheckout}
                      disabled={isPlacingOrder}
                      className="flex-[2] py-4 px-4 bg-gradient-to-b from-[#ffd814] to-[#f7ca00] hover:from-[#f7ca00] hover:to-[#ffd814] text-black font-black text-sm rounded-xl shadow-lg hover:shadow-xl transition-all transform active:scale-[0.98]"
                    >
                      {isPlacingOrder ? 'Confirming Order...' : `Place Order & Pay`}
                    </button>
                  </div>
                ) : null}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Top Header */}
      <header className="bg-[#131921] text-white flex items-center px-4 py-2 gap-4 sticky top-0 z-50">
        <div className="flex items-center cursor-pointer" onClick={() => { setSelectedCategory('All'); setSearchQuery(''); }}>
          <h1 className="text-2xl font-bold tracking-tight text-white">E-<span className="text-[#f08804]">Commerce</span></h1>
          <span className="text-xs -mt-3 text-gray-400">.com</span>
        </div>

        <div className="hidden md:flex flex-col cursor-pointer hover:outline outline-1 outline-white p-1 rounded-sm">
          <span className="text-xs text-gray-300 ml-5">Deliver to</span>
          <div className="flex items-center text-sm font-bold">
            <MapPin size={16} className="mr-1" />
            <span>India</span>
          </div>
        </div>

        {/* Search Bar */}
        <div className="flex-1 flex items-center bg-white rounded-md overflow-hidden h-10 ml-2 focus-within:ring-2 ring-[#f08804]">
          <select 
            className="bg-gray-100 text-black px-2 h-full text-sm border-r border-gray-300 outline-none hidden md:block"
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
          >
            {categories.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
          <input 
            type="text" 
            className="flex-1 pl-3 h-full text-black outline-none placeholder-gray-400"
            placeholder="Search E-Commerce"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <button className="bg-[#febd69] hover:bg-[#f3a847] px-4 h-full text-black transition-colors">
            <Search size={20} />
          </button>
        </div>

        {/* Right Section */}
        <div className="flex items-center gap-4">
          <div className="hidden md:block cursor-pointer hover:outline outline-1 outline-white p-1 rounded-sm text-sm" onClick={user ? onGoToUserDashboard : onGoToLogin}>
            <p className="text-xs text-gray-300">{user ? `Hello, ${user}` : 'Hello, Sign in'}</p>
            <p className="font-bold flex items-center gap-1">Account & Lists <ChevronDown size={14} /></p>
          </div>
          
          <div className="hidden md:block cursor-pointer hover:outline outline-1 outline-white p-1 rounded-sm text-sm" onClick={user ? onGoToUserDashboard : onGoToLogin}>
            <p className="text-xs text-gray-300">Returns</p>
            <p className="font-bold">& Orders</p>
          </div>

          <div className="flex items-center cursor-pointer hover:outline outline-1 outline-white p-1 rounded-sm font-bold mt-2 relative" onClick={() => setIsCartOpen(true)}>
            <span className="absolute -top-3 left-3 text-[#f08804] text-xs font-bold w-4 text-center">{cartCount}</span>
            <ShoppingCart size={32} />
            <span className="text-sm mt-2">Cart</span>
          </div>

          <div className="flex flex-col items-center">
             {user ? (
               <button 
                 onClick={onLogout}
                 className="text-white text-xs hover:underline cursor-pointer opacity-80"
               >
                 Sign Out
               </button>
             ) : (
               <button 
                 onClick={onGoToLogin}
                 className="text-[#f08804] text-xs font-bold hover:underline cursor-pointer opacity-100"
               >
                 Sign In
               </button>
             )}
             {(user && role === 'admin' && onGoToAdmin) && (
               <button 
                 onClick={onGoToAdmin}
                 className="text-[#f08804] text-xs font-bold hover:underline cursor-pointer mt-1"
               >
                 Admin Panel
               </button>
             )}
          </div>
        </div>
      </header>

      {/* Sub Header */}
      <nav className="bg-[#232f3e] text-white text-sm flex items-center px-4 py-2 gap-4 overflow-x-auto whitespace-nowrap">
        <div className="flex items-center gap-1 font-bold cursor-pointer hover:outline outline-1 outline-white p-1 rounded-sm" onClick={() => setSelectedCategory('All')}>
          <Menu size={20} />
          All
        </div>
        {categories.slice(1).map(cat => (
          <span 
            key={cat} 
            className={`cursor-pointer hover:outline outline-1 outline-white p-1 rounded-sm text-sm ${selectedCategory === cat ? 'font-bold border-b-2 border-[#f08804]' : 'opacity-90'}`}
            onClick={() => { setSelectedCategory(cat); setSearchQuery(''); setShowNewArrivals(false); setShowSummerSale(false); }}
          >
            {cat}
          </span>
        ))}
        <span className="cursor-pointer hover:outline outline-1 outline-white p-1 rounded-sm text-sm ml-auto font-bold text-[#febd69]">
           Today's Deals
        </span>
      </nav>

      <main className="max-w-[1500px] mx-auto pb-10">
        {/* Banner Section */}
        <div className="relative h-[250px] md:h-[350px] w-full bg-gradient-to-b from-gray-800 to-[#eaeded] mb-4">
           <div className="absolute top-4 left-4 right-4 flex gap-4 h-[200px] md:h-[280px]">
             {featuredBanners.map((banner, idx) => (
                <div key={idx} className={`flex-1 rounded-md shadow-lg bg-cover bg-center p-8 text-white flex flex-col justify-center relative overflow-hidden cursor-pointer transform hover:scale-[1.01] transition-transform`} style={{ backgroundImage: `url(${banner.img})` }}>
                   <div className={`absolute inset-0 bg-gradient-to-r ${banner.color} opacity-80 mix-blend-multiply`}></div>
                   <div className="absolute inset-0 bg-black opacity-40"></div>
                   <h2 className="text-3xl md:text-5xl font-extrabold mb-2 z-10 drop-shadow-md">{banner.title}</h2>
                   <p className="text-lg md:text-xl font-medium z-10 drop-shadow-md">{banner.desc}</p>
                   <button onClick={banner.action} className="mt-4 bg-white text-black font-bold py-2 px-6 rounded-full w-max text-sm z-10 hover:bg-gray-100 transition-colors shadow-lg">Shop Now</button>
                </div>
             ))}
           </div>
        </div>

        {/* Amazon-style Category Multi-Grid - Only visible on 'All' view */}
        {selectedCategory === 'All' && !searchQuery && !showSummerSale && !showNewArrivals && (
          <div className="px-4 relative z-20 -mt-20 fade-in">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {AMAZON_SECTIONS.map((section, sIdx) => (
                <div key={sIdx} className="bg-white p-5 shadow-sm rounded flex flex-col h-full hover:shadow-md transition-shadow">
                  <h2 className="text-xl font-bold mb-4 text-gray-900">{section.title}</h2>
                  <div className={`grid ${section.items.length > 2 ? 'grid-cols-2' : 'grid-cols-1'} gap-3 flex-1`}>
                    {section.items.slice(0, 4).map((item, iIdx) => (
                      <div 
                        key={iIdx} 
                        className="flex flex-col cursor-pointer group" 
                        onClick={() => { setSelectedCategory(section.title); setSearchQuery(''); }}
                      >
                        <div className="aspect-square rounded overflow-hidden mb-1 bg-gray-50 border border-gray-100">
                          <img src={item.img} alt={item.label} className="object-cover w-full h-full group-hover:opacity-90 transition-opacity" />
                        </div>
                        <p className="text-[11px] font-medium text-gray-700 leading-tight group-hover:text-[#c45500]">{item.label}</p>
                      </div>
                    ))}
                  </div>
                  <p 
                    className="text-[#007185] hover:text-[#c45500] text-sm mt-4 cursor-pointer hover:underline font-medium"
                    onClick={() => setSelectedCategory(section.title)}
                  >
                    Shop now
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Search Results / Full Grid View */}
        {(selectedCategory !== 'All' || searchQuery || showSummerSale || showNewArrivals) && (
          <div className="px-4 mt-8 relative z-20 fade-in">
            <div className="bg-white p-4 shadow-sm rounded mb-6 flex justify-between items-center">
               <h2 className="text-xl font-bold text-gray-900 border-l-4 border-[#f08804] pl-3">
                 {searchQuery ? `Searching for "${searchQuery}"` : 
                  showSummerSale ? 'Summer Sale 2024' : 
                  showNewArrivals ? 'Latest Arrivals' : 
                  selectedCategory}
               </h2>
               <button onClick={() => { setSelectedCategory('All'); setSearchQuery(''); setShowNewArrivals(false); setShowSummerSale(false); }} className="text-sm text-blue-600 hover:underline">Clear all</button>
            </div>
            
            {filteredProducts.length === 0 ? (
              <div className="bg-white p-20 text-center rounded shadow-sm text-gray-500 font-bold border border-gray-100">
                <div className="text-5xl mb-4 opacity-20">🔍</div>
                No products found matching your criteria. Try another category or search term.
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-6">
                {filteredProducts.slice(0, displayLimit).map((product, index) => {
                  const seed = product._id || index.toString();
                  const imgUrl = getProductImage(product.name, seed);
                  const pid = product._id || index.toString();

                  return (
                    <div key={seed} className="bg-white p-5 h-full flex flex-col relative z-20 shadow-sm transition-transform cursor-pointer hover:shadow-md group rounded border border-gray-100 scale-in shadow-gray-200">
                      <div className="w-full h-56 mb-3 overflow-hidden bg-white rounded flex items-center justify-center relative">
                        <img 
                          src={imgUrl} 
                          alt={product.name} 
                          className="object-cover h-full w-full group-hover:scale-110 transition-transform duration-500"
                          loading="lazy"
                        />
                      </div>

                      <h2 className="text-base font-bold text-gray-900 mb-1 line-clamp-2 leading-tight group-hover:text-[#c45500]" title={product.name}>
                        {product.name}
                      </h2>

                      <div className="mt-auto pt-2">
                        <div className="flex items-center text-[#ffa41c] text-sm mb-1">
                          {'★'.repeat(5)} 
                          <span className="text-blue-500 hover:text-orange-600 text-xs ml-2">{(Math.random() * 800).toFixed(0)}</span>
                        </div>
                        
                        <div className="flex items-baseline mb-2 mt-1">
                          <span className="text-xs align-top font-bold text-gray-900">₹</span>
                          <span className="text-3xl font-black text-gray-900 tracking-tight">{Math.floor(product.price).toLocaleString()}</span>
                        </div>

                        <p className={`text-xs font-bold mb-4 ${product.stock > 0 ? 'text-green-700' : 'text-red-600'}`}>
                          {product.stock > 0 ? '✓ In stock' : 'Out of Stock'}
                        </p>
                        
                        <button 
                          onClick={(e) => { e.stopPropagation(); handleAddToCart(product); }}
                          className={`w-full text-sm font-bold py-3 rounded-full shadow-md transition-all active:scale-95 focus:ring-2 outline-none ${cartFeedback[pid] ? 'bg-green-600 text-white shadow-green-200' : 'bg-gradient-to-b from-[#ffd814] to-[#f7ca00] hover:from-[#f7ca00] hover:to-[#ffd814] text-black border border-[#a88734] shadow-yellow-100'}`}
                        >
                          {cartFeedback[pid] ? 'Added to Cart' : 'Add to cart'}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* Global Product Grid (only shown on 'All' view at bottom) */}
        {selectedCategory === 'All' && !searchQuery && !showSummerSale && !showNewArrivals && (
           <div className="px-4 mt-8 relative z-20">
              <h2 className="text-2xl font-bold mb-6 text-gray-900">Top Trending Deals</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-6">
                {products.slice(0, displayLimit).map((product, index) => (
                  <div key={index} className="bg-white p-5 cursor-pointer shadow-sm hover:shadow-md transition-shadow group border border-gray-100 rounded">
                     {/* ... simplified card ... */}
                     <div className="w-full h-40 overflow-hidden mb-3">
                       <img src={getProductImage(product.name, product._id || index.toString())} className="w-full h-full object-cover group-hover:scale-105 transition-transform" alt={product.name} />
                     </div>
                     <h3 className="font-bold text-sm mb-1 line-clamp-1">{product.name}</h3>
                     <p className="text-lg font-bold">₹{product.price.toLocaleString()}</p>
                     <p className="text-xs text-orange-600 font-bold mb-3">Deal of the Day</p>
                     <button onClick={() => handleAddToCart(product)} className="w-full py-2 bg-gray-100 rounded border hover:bg-gray-200 text-sm font-medium transition-colors">See options</button>
                  </div>
                ))}
              </div>
           </div>
        )}
      </main>

      {/* Footer */}
      <footer className="mt-10 bg-[#232f3e] text-white">
         <div className="bg-[#37475a] text-center py-4 cursor-pointer hover:bg-[#485769] transition-colors">
           <span className="text-sm font-bold">Back to top</span>
         </div>
         <div className="px-10 py-10 max-w-[1000px] mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
            <div>
               <h3 className="font-bold mb-3 text-base">Get to Know Us</h3>
               <ul className="text-sm text-gray-300 space-y-2">
                 <li className="hover:underline cursor-pointer">About Us</li>
                 <li className="hover:underline cursor-pointer">Careers</li>
                 <li className="hover:underline cursor-pointer">Press Releases</li>
                 <li className="hover:underline cursor-pointer">E-Commerce Science</li>
               </ul>
            </div>
            <div>
               <h3 className="font-bold mb-3 text-base">Connect with Us</h3>
               <ul className="text-sm text-gray-300 space-y-2">
                 <li className="hover:underline cursor-pointer">Facebook</li>
                 <li className="hover:underline cursor-pointer">Twitter</li>
                 <li className="hover:underline cursor-pointer">Instagram</li>
               </ul>
            </div>
            <div>
               <h3 className="font-bold mb-3 text-base">Make Money with Us</h3>
               <ul className="text-sm text-gray-300 space-y-2">
                 <li className="hover:underline cursor-pointer">Sell on E-Commerce</li>
                 <li className="hover:underline cursor-pointer">Global Selling</li>
                 <li className="hover:underline cursor-pointer">Become an Affiliate</li>
                 <li className="hover:underline cursor-pointer">Advertise Your Products</li>
               </ul>
            </div>
            <div>
               <h3 className="font-bold mb-3 text-base">Let Us Help You</h3>
               <ul className="text-sm text-gray-300 space-y-2">
                 <li className="hover:underline cursor-pointer">Your Account</li>
                 <li className="hover:underline cursor-pointer">Returns Centre</li>
                 <li className="hover:underline cursor-pointer">100% Purchase Protection</li>
                 <li className="hover:underline cursor-pointer" onClick={() => (window as any).scrollTo(0, 0) || (onGoToAdmin && onGoToAdmin())}>Staff Admin Login</li>
                 <li className="hover:underline cursor-pointer">Help</li>
               </ul>
            </div>
         </div>
         <div className="bg-[#131921] text-center py-6 text-xs text-gray-400">
           <p className="mb-2">Conditions of Use &amp; Sale &nbsp;&nbsp;&nbsp; Privacy Notice &nbsp;&nbsp;&nbsp; Interest-Based Ads</p>
           <p>© 2023-2026, E-Commerce.com, Inc. or its affiliates</p>
         </div>
      </footer>
    </div>
  );
};

export default Storefront;
