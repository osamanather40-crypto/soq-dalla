import { Product, Category } from './types';

export const PRODUCTS: Product[] = [
  // --- Beverages ---
  {
    id: 1,
    name: "قهوة أردنية سادة",
    price: 4.50,
    category: Category.Beverages,
    image: "https://images.unsplash.com/photo-1559496417-e7f25cb247f3?q=80&w=800",
    description: "قهوة عربية أصيلة مطحونة مع الهيل."
  },
  {
    id: 9,
    name: "شاي الغزالين (100 كيس)",
    price: 3.25,
    category: Category.Beverages,
    image: "https://images.unsplash.com/photo-1594631252845-29fc4cc8cde9?q=80&w=800",
    description: "شاي سيلاني فاخر وسريع التحضير."
  },
  {
    id: 10,
    name: "عصير برتقال طبيعي (1 لتر)",
    price: 1.50,
    category: Category.Beverages,
    image: "https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?q=80&w=800",
    description: "عصير طازج بدون سكر مضاف."
  },
  {
    id: 11,
    name: "مياه معدنية (صندوق 6 عبوات)",
    price: 1.75,
    category: Category.Beverages,
    image: "https://images.unsplash.com/photo-1560023907-5f339617ea30?q=80&w=800",
    description: "مياه نقية من الجبال."
  },

  // --- Pantry ---
  {
    id: 2,
    name: "زيت زيتون بلدي (1 لتر)",
    price: 6.75,
    category: Category.Pantry,
    image: "https://images.unsplash.com/photo-1474979266404-7cadd259c308?q=80&w=800",
    description: "زيت زيتون بكر ممتاز عصرة أولى."
  },
  {
    id: 5,
    name: "جميد كركي (رأس)",
    price: 8.50,
    category: Category.Pantry,
    image: "https://muna.jo/wp-content/uploads/2020/12/Jameed.jpg",
    description: "جميد أصلي لتحضير المنسف الأردني."
  },
  {
    id: 8,
    name: "زعتر بلدي (500 غم)",
    price: 3.00,
    category: Category.Pantry,
    image: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?q=80&w=800",
    description: "خلطة زعتر ملكي مع سمسم وسماق."
  },
  {
    id: 12,
    name: "أرز بسمتي (5 كيلو)",
    price: 7.00,
    category: Category.Pantry,
    image: "https://images.unsplash.com/photo-1586201375761-83865001e31c?q=80&w=800",
    description: "أرز حبة طويلة فاخر للولائم."
  },
  {
    id: 13,
    name: "معكرونة سباغيتي (3 أكياس)",
    price: 1.25,
    category: Category.Pantry,
    image: "https://images.unsplash.com/photo-1612966809570-350868848e02?q=80&w=800",
    description: "معكرونة إيطالية عالية الجودة."
  },
  {
    id: 14,
    name: "سمن بلدي (1 كيلو)",
    price: 9.00,
    category: Category.Pantry,
    image: "https://images.unsplash.com/photo-1631451095765-2c91616fc9e6?q=80&w=800",
    description: "سمن حيواني بنكهة أصيلة."
  },

  // --- Dairy ---
  {
    id: 3,
    name: "جبنة بيضاء نابلسية",
    price: 5.25,
    category: Category.Dairy,
    image: "https://images.unsplash.com/photo-1624806992066-5d50616886e9?q=80&w=800",
    description: "جبنة بيضاء تقليدية مثالية للقلي أو الكنافة."
  },
  {
    id: 15,
    name: "لبنة جرشية (1 كيلو)",
    price: 4.50,
    category: Category.Dairy,
    image: "https://images.unsplash.com/photo-1577906096429-f71c2c9a941d?q=80&w=800",
    description: "لبنة حامضة بلدية مع زيت الزيتون."
  },
  {
    id: 16,
    name: "حليب طازج (2 لتر)",
    price: 2.10,
    category: Category.Dairy,
    image: "https://images.unsplash.com/photo-1563636619-e9143da7973b?q=80&w=800",
    description: "حليب أبقار طازج كامل الدسم."
  },
  {
    id: 17,
    name: "بيض مائدة (30 بيضة)",
    price: 3.50,
    category: Category.Dairy,
    image: "https://images.unsplash.com/photo-1582722872445-44dc5f7e3c8f?q=80&w=800",
    description: "بيض طازج حجم كبير."
  },

  // --- Bakery ---
  {
    id: 4,
    name: "خبز شراك (كيس)",
    price: 0.85,
    category: Category.Bakery,
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c7/Shrak_bread.jpg/1200px-Shrak_bread.jpg",
    description: "خبز رقيق طازج يومياً للمنسف والشاورما."
  },
  {
    id: 18,
    name: "خبز حمام (ربطة)",
    price: 0.35,
    category: Category.Bakery,
    image: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?q=80&w=800",
    description: "خبز سمسم طري للساندويشات."
  },
  {
    id: 19,
    name: "كعك بسمسم (كيلو)",
    price: 2.50,
    category: Category.Bakery,
    image: "https://images.unsplash.com/photo-1621251399763-8a306915f768?q=80&w=800",
    description: "كعك مقرمش طازج من الفرن."
  },

  // --- Fruits & Veg ---
  {
    id: 6,
    name: "بطيخ بلدي (للكيلو)",
    price: 0.45,
    category: Category.Fruits,
    image: "https://images.unsplash.com/photo-1589984662646-e7b2e4962f18?q=80&w=800",
    description: "بطيخ حلو أحمر طازج ومكفول."
  },
  {
    id: 20,
    name: "طماطم معلقة (كيلو)",
    price: 0.60,
    category: Category.Fruits,
    image: "https://images.unsplash.com/photo-1592924357228-91a4daadcfea?q=80&w=800",
    description: "بندورة حمراء قاسية للسلطة."
  },
  {
    id: 21,
    name: "خيار بلدي (كيلو)",
    price: 0.50,
    category: Category.Fruits,
    image: "https://images.unsplash.com/photo-1449300079323-02e209d9d3a6?q=80&w=800",
    description: "خيار صغير طازج."
  },
  {
    id: 22,
    name: "تفاح أحمر (كيلو)",
    price: 1.25,
    category: Category.Fruits,
    image: "https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?q=80&w=800",
    description: "تفاح سكري فاخر."
  },

  // --- Meat ---
  {
    id: 7,
    name: "لحم خاروف بلدي (1 كيلو)",
    price: 11.00,
    category: Category.Meat,
    image: "https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?q=80&w=800",
    description: "لحم طازج ذبح اليوم، بعظمه أو بدون."
  },
  {
    id: 23,
    name: "دجاج كامل طازج (1 كيلو)",
    price: 2.10,
    category: Category.Meat,
    image: "https://images.unsplash.com/photo-1587593810167-a84920ea0781?q=80&w=800",
    description: "دجاج النتافات منظف وجاهز."
  },
  {
    id: 24,
    name: "كباب بلدي جاهز للشوي (كيلو)",
    price: 9.50,
    category: Category.Meat,
    image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?q=80&w=800",
    description: "لحم مفروم متبل بخلطة دلة الخاصة."
  },

  // --- Snacks ---
  {
    id: 25,
    name: "شيبس عائلي مشكل",
    price: 1.00,
    category: Category.Snacks,
    image: "https://images.unsplash.com/photo-1566478919030-26bc913ac5a8?q=80&w=800",
    description: "نكهات متعددة، حجم توفير."
  },
  {
    id: 26,
    name: "شوكولاتة فاخرة (لوح كبير)",
    price: 1.50,
    category: Category.Snacks,
    image: "https://images.unsplash.com/photo-1511381978503-e96b28010c36?q=80&w=800",
    description: "شوكولاتة بالحليب والبندق."
  },
  {
    id: 27,
    name: "مكسرات مشكلة (500 غم)",
    price: 4.00,
    category: Category.Snacks,
    image: "https://images.unsplash.com/photo-1600189020930-5b96791d2000?q=80&w=800",
    description: "كاجو، فستق، لوز محمص طازج."
  },

  // --- Cleaning ---
  {
    id: 28,
    name: "مسحوق غسيل (3 كيلو)",
    price: 5.50,
    category: Category.Cleaning,
    image: "https://images.unsplash.com/photo-1585833696803-b1d5c5678825?q=80&w=800",
    description: "نظافة ناصعة ورائحة منعشة."
  },
  {
    id: 29,
    name: "سائل جلي (1 لتر)",
    price: 1.25,
    category: Category.Cleaning,
    image: "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?q=80&w=800",
    description: "قوة الليمون لإزالة الدهون."
  },
  {
    id: 30,
    name: "منظف أرضيات (2 لتر)",
    price: 2.75,
    category: Category.Cleaning,
    image: "https://images.unsplash.com/photo-1563453392212-326f5e854473?q=80&w=800",
    description: "تعقيم وتلميع برائحة الصنوبر."
  },

  // --- Personal Care ---
  {
    id: 31,
    name: "شامبو للشعر (400 مل)",
    price: 3.00,
    category: Category.Personal,
    image: "https://images.unsplash.com/photo-1535585209827-a15fcdbc4c2d?q=80&w=800",
    description: "يغذي الشعر ويمنحه لمعاناً."
  },
  {
    id: 32,
    name: "صابون يدين سائل",
    price: 1.00,
    category: Category.Personal,
    image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?q=80&w=800",
    description: "نعومة فائقة ورائحة الورد."
  },
  {
    id: 33,
    name: "معجون أسنان + فرشاة",
    price: 2.25,
    category: Category.Personal,
    image: "https://images.unsplash.com/photo-1559591937-e179e02c0d83?q=80&w=800",
    description: "حماية متكاملة للأسنان."
  }
];