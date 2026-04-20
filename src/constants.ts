import { Product, Review } from './types';

export const COLORS = {
  black: '#000000',
  white: '#FFFFFF',
  beige: '#F5F5DC',
  gold: '#D4AF37',
  goldDark: '#B8860B',
};

export const CONTACT_INFO = {
  address: 'Shop #G-24, Liaquatabad Main Market, Karachi, Pakistan',
  phone: '+92 300 1234567',
  whatsapp: '923001234567',
  email: 'info@bismillahfabrics.pk',
};

export const PRODUCTS: Product[] = [
  {
    id: 'lawn-01',
    name: 'Midnight Rose Embroidered Lawn',
    price: 3450,
    description: 'A premium 3-piece embroidered lawn suit with a digitally printed chiffon dupatta.',
    longDescription: 'Crafted with the finest quality cotton lawn, the Midnight Rose collection features intricate floral embroidery on the neckline and daman. Accompanied by a lightweight chiffon dupatta with vibrant digital prints and dyed cotton trousers. Perfect for summer afternoons and casual gatherings.',
    category: 'Lawn',
    images: [
      'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&q=80&w=800&h=1000',
      'https://images.unsplash.com/photo-1605763240000-7e93b172d754?auto=format&fit=crop&q=80&w=800&h=1000'
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Midnight Black', 'Deep Rose', 'Emerald'],
    fabric: 'Fine Pima Lawn'
  },
  {
    id: 'kurti-02',
    name: 'Vintage Gold Silk Kurti',
    price: 1800,
    description: 'Minimalist white kurti with gold thread work.',
    longDescription: 'A versatile silk kurti that blends traditional craftsmanship with modern cuts. Perfect for casual outings or office wear. Features subtle gold thread work that catches the light beautifully.',
    category: 'Kurti',
    images: [
      'https://images.unsplash.com/photo-1621116523116-26817d6d3c97?auto=format&fit=crop&q=80&w=800&h=1000',
      'https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&q=80&w=800&h=1000'
    ],
    sizes: ['S', 'M', 'L'],
    colors: ['Vintage Gold', 'Ivory White'],
    fabric: 'Silk Blend'
  },
  {
    id: 'formal-03',
    name: 'Royal Velvet Formal Ensemble',
    price: 12500,
    description: 'Luxury velvet dress with heavy zardozi handwork on sleeves and neckline.',
    longDescription: 'Step into luxury with our Royal Velvet Ensemble. This deep plum velvet shirt is adorned with traditional zardozi handwork using gold threads and pearls. It comes with a matching jamawar narrow-cut trouser and a heavily embroidered organza dupatta. A masterpiece for winter weddings.',
    category: 'Formal',
    images: [
      'https://images.unsplash.com/photo-1544006659-f0b21f04cb1d?auto=format&fit=crop&q=80&w=800&h=1000',
      'https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&q=80&w=800&h=1000'
    ],
    sizes: ['XS', 'S', 'M'],
    colors: ['Royal Plum', 'Maroon Red', 'Forest Green'],
    fabric: 'Micro Velvet 9000'
  },
  {
    id: 'casual-04',
    name: 'Azure Breeze Casual Tunic',
    price: 2500,
    description: 'Comfortable 2-piece linen suit for everyday style.',
    longDescription: 'Designed for daily comfort, the Azure Breeze tunic is made from breathable linen fabric. It features a soft sky-blue base with traditional block print motifs in white. Simple yet refreshing, it is the perfect outfit for Karachi\'s humid weather.',
    category: 'Casual',
    images: [
      'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&q=80&w=800&h=1000',
      'https://images.unsplash.com/photo-1445205170230-053b83016050?auto=format&fit=crop&q=80&w=800&h=1000'
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Azure Blue', 'Peach Puff', 'Soft Mint'],
    fabric: 'Organic Linen'
  },
  {
    id: 'lawn-05',
    name: 'Ivory Lace Summer Lawn',
    price: 3200,
    description: 'Pure white lawn suit with chicken-kari embroidery.',
    longDescription: 'Our signature Ivory Lace collection celebrates purity and elegance. Pure white lawn features delicate chicken-kari embroidery throughout the front, paired with a white-on-white embroidered dupatta and plain cotton trousers. A timeless classic.',
    category: 'Lawn',
    images: [
      'https://images.unsplash.com/photo-1618932260643-eee4a2f652a6?auto=format&fit=crop&q=80&w=800&h=1000',
      'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?auto=format&fit=crop&q=80&w=800&h=1000'
    ],
    sizes: ['S', 'M', 'L'],
    colors: ['Crisp White'],
    fabric: 'Pure Cotton Lawn'
  },
  {
    id: 'formal-06',
    name: 'Saffron Dusk Formal Gown',
    price: 8500,
    description: 'Heavily flared organza gown with silver thread work.',
    longDescription: 'A statement piece for any evening event. This saffron organza gown features a large flare and intricate silver tilla work. The inner lining is premium silk for a comfortable fit. Includes a silver-bordered organza dupatta.',
    category: 'Formal',
    images: [
      'https://images.unsplash.com/photo-1595777457583-91e0547b8516?auto=format&fit=crop&q=80&w=800&h=1000',
      'https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&q=80&w=800&h=1000'
    ],
    sizes: ['M', 'L', 'XL'],
    colors: ['Saffron Orange', 'Dusty Pink'],
    fabric: 'Premium Organza'
  }
];

export const REVIEWS: Review[] = [
  {
    id: 'r1',
    userName: 'Fatima Ahmed',
    rating: 5,
    comment: 'The fabric quality is amazing! Best lawn suits in Liaquatabad.',
    date: '2024-03-15',
  },
  {
    id: 'r2',
    userName: 'Zainab Khan',
    rating: 4,
    comment: 'Very fast delivery and the colors are exactly as shown in pictures.',
    date: '2024-03-10',
  },
  {
    id: 'r3',
    userName: 'Saira Pervez',
    rating: 5,
    comment: 'Ordered via WhatsApp, very easy process. Highly recommended!',
    date: '2024-03-05',
  }
];

export const FAQS = [
  {
    question: 'What is your delivery time?',
    answer: 'Standard delivery time is 2-3 business days within Karachi and 3-5 business days for other cities in Pakistan.',
  },
  {
    question: 'How do I pay for my order?',
    answer: 'We currently offer Cash on Delivery (COD) for all orders within Pakistan. You will pay the courier at the time of delivery.',
  },
  {
    question: 'What is your exchange policy?',
    answer: 'We offer an easy 7-day exchange policy for any manufacturing defects or sizing issues. Please ensure the tags are intact and the product is unused.',
  },
  {
    question: 'How do I place an order?',
    answer: 'Simply browse our catalog, click on the product you like, and hit the "Order on WhatsApp" button. A message with the product details will be pre-filled for you.',
  }
];
