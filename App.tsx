import React, { useState, useMemo, useEffect } from 'react';
import { PRODUCTS } from './constants';
import { Product, CartItem, Category } from './types';
import IntroAnimation from './components/IntroAnimation';

// Offers Data (Initial)
const INITIAL_OFFERS = [
  {
    id: 101,
    name: "عرض القهوة الملكي",
    originalPrice: 15.00,
    price: 10.00,
    image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?q=80&w=1000&auto=format&fit=crop",
    description: "3 كيلو قهوة سادة + علبة هيل مجاناً",
    category: 'Offers' // Special category identifier
  },
  {
    id: 102,
    name: "سلة الفطور",
    originalPrice: 8.50,
    price: 6.00,
    image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=1000&auto=format&fit=crop",
    description: "لبنة، جبنة، زيت وزعتر وخبز طازج",
    category: 'Offers'
  },
  {
    id: 103,
    name: "صندوق المونة",
    originalPrice: 25.00,
    price: 19.99,
    image: "https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=1000&auto=format&fit=crop",
    description: "أرز، سكر، زيت قلي، ومعلبات مشكلة",
    category: 'Offers'
  }
];

function App() {
  const [showIntro, setShowIntro] = useState(true);
  
  // --- Database Logic (LocalStorage Persistence) ---
  // Updated keys to '_v2' to force loading the new "Huge Database"
  const [products, setProducts] = useState<Product[]>(() => {
    const saved = localStorage.getItem('souq_products_v2');
    return saved ? JSON.parse(saved) : PRODUCTS;
  });

  const [offers, setOffers] = useState<any[]>(() => {
    const saved = localStorage.getItem('souq_offers_v2');
    return saved ? JSON.parse(saved) : INITIAL_OFFERS;
  });

  // Save to DB (LocalStorage) whenever data changes
  useEffect(() => {
    localStorage.setItem('souq_products_v2', JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem('souq_offers_v2', JSON.stringify(offers));
  }, [offers]);

  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  
  // Admin State
  const [isAdmin, setIsAdmin] = useState(false);
  const [isAdminLoginOpen, setIsAdminLoginOpen] = useState(false);
  const [passwordInput, setPasswordInput] = useState('');
  const [loginError, setLoginError] = useState('');

  // Changed default category from 'All' to 'Offers'
  const [selectedCategory, setSelectedCategory] = useState<Category | 'Offers'>('Offers');
  const [searchTerm, setSearchTerm] = useState('');

  // Add/Edit Product State
  const [isProductModalOpen, setIsProductModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null); // If null, we are adding. If number, we are editing.
  const [isEditingOffer, setIsEditingOffer] = useState(false);

  const [productForm, setProductForm] = useState<{
    name: string;
    category: Category | 'Offers' | '';
    price: string;
    originalPrice?: string; // For offers
    image: string;
    description: string;
  }>({
    name: '',
    category: '',
    price: '',
    originalPrice: '',
    image: '',
    description: ''
  });

  const addToCart = (product: any) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => 
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { 
        id: product.id, 
        name: product.name, 
        price: product.price, 
        category: product.category,
        image: product.image,
        description: product.description,
        quantity: 1 
      }];
    });
    setIsCartOpen(true);
  };

  const removeFromCart = (id: number) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  // Delete function called from within the modal
  const handleDeleteProduct = (e?: React.MouseEvent) => {
    // Prevent form submission or other default events
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }

    if (editingId === null || editingId === undefined) return;

    const confirmed = window.confirm('هل أنت متأكد من حذف هذا المنتج نهائياً؟ هذا الإجراء لا يمكن التراجع عنه.');
    if (confirmed) {
        // Convert to string to ensure safe comparison regardless of data type (number/string)
        const targetId = String(editingId);

        // Remove from offers if exists
        setOffers(prev => prev.filter(o => String(o.id) !== targetId));
        // Remove from products if exists
        setProducts(prev => prev.filter(p => String(p.id) !== targetId));
        // Remove from cart if exists
        setCart(prev => prev.filter(item => String(item.id) !== targetId));
        
        // Close the modal and reset state
        setIsProductModalOpen(false);
        setEditingId(null);
    }
  };

  const handleManualSave = () => {
    localStorage.setItem('souq_products_v2', JSON.stringify(products));
    localStorage.setItem('souq_offers_v2', JSON.stringify(offers));
    alert('تم حفظ التعديلات في متصفحك فقط.');
  };

  // NEW: Feature to bridge the gap between LocalStorage and Source Code
  const handleExportData = () => {
    // We want to export the 'products' array formatted as typescript code
    // so the user can paste it into constants.ts
    const jsonContent = JSON.stringify(products, null, 2);
    // Wrap it in the export constant syntax
    const tsCode = `import { Product, Category } from './types';\n\nexport const PRODUCTS: Product[] = ${jsonContent};`;
    
    navigator.clipboard.writeText(tsCode).then(() => {
        alert(
            'تم نسخ كود قاعدة البيانات الجديدة إلى الحافظة!\n\n' + 
            'لجعل التعديلات تظهر للجميع:\n' + 
            '1. اذهب إلى ملف "constants.ts" في هذا المشروع.\n' + 
            '2. احذف كل الكود الموجود فيه.\n' + 
            '3. الصق الكود الجديد الذي نسخته للتو (Ctrl+V).\n' +
            '4. سيتم تحديث الموقع للجميع بهذه البيانات.'
        );
    }).catch(err => {
        console.error('Failed to copy', err);
        alert('فشل النسخ التلقائي. يرجى المحاولة مرة أخرى.');
    });
  };

  const openAddModal = () => {
      setEditingId(null);
      setIsEditingOffer(false);
      setProductForm({ name: '', category: '', price: '', image: '', description: '', originalPrice: '' });
      setIsProductModalOpen(true);
  };

  const openEditModal = (item: any, isOffer: boolean) => {
      setEditingId(item.id);
      setIsEditingOffer(isOffer);
      setProductForm({
          name: item.name,
          category: isOffer ? 'Offers' : item.category,
          price: item.price.toString(),
          originalPrice: item.originalPrice ? item.originalPrice.toString() : '',
          image: item.image,
          description: item.description || ''
      });
      setIsProductModalOpen(true);
  };

  const updateQuantity = (id: number, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.id === id) {
        const newQty = Math.max(0, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    }).filter(item => item.quantity > 0));
  };

  const handleAdminLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (passwordInput === 'osamanather123') {
        setIsAdmin(true);
        setIsAdminLoginOpen(false);
        setPasswordInput('');
        setLoginError('');
    } else {
        setLoginError('كلمة المرور غير صحيحة');
    }
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setProductForm(prev => ({ ...prev, image: reader.result as string }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleProductFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!productForm.name || !productForm.price || !productForm.category) return;

    const priceNum = parseFloat(productForm.price);
    const originalPriceNum = productForm.originalPrice ? parseFloat(productForm.originalPrice) : undefined;
    const isOffer = productForm.category === 'Offers';

    if (editingId) {
        // --- UPDATE EXISTING ---
        const updatedItem = {
            id: editingId,
            name: productForm.name,
            price: priceNum,
            originalPrice: isOffer ? originalPriceNum : undefined,
            image: productForm.image || 'https://via.placeholder.com/300?text=No+Image',
            description: productForm.description,
            category: productForm.category
        };

        if (isOffer) {
            setOffers(prev => prev.map(o => o.id === editingId ? updatedItem : o));
        } else {
            setProducts(prev => prev.map(p => p.id === editingId ? { ...updatedItem, category: productForm.category as Category } : p));
        }

    } else {
        // --- CREATE NEW ---
        const newItem = {
            id: Date.now(),
            name: productForm.name,
            price: priceNum,
            originalPrice: isOffer ? originalPriceNum : undefined,
            category: productForm.category,
            image: productForm.image || 'https://via.placeholder.com/300?text=No+Image',
            description: productForm.description || 'منتج جديد'
        };

        if (isOffer) {
            setOffers(prev => [newItem, ...prev]);
        } else {
            setProducts(prev => [newItem as Product, ...prev]);
        }
    }

    setIsProductModalOpen(false);
  };

  const cartTotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  // Filter Logic: Category + Search
  const displayedItems = useMemo(() => {
    let items: any[] = [];
    
    // 1. Select Source
    if (selectedCategory === 'Offers') {
      items = offers;
    } else {
      items = products.filter(p => p.category === selectedCategory);
    }

    // 2. Apply Search
    if (searchTerm.trim() !== '') {
      items = items.filter(item => 
        item.name.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    return items;
  }, [selectedCategory, products, offers, searchTerm]);

  if (showIntro) {
    return <IntroAnimation onComplete={() => setShowIntro(false)} />;
  }

  return (
    // Creative Background: Warm Cream with subtle geometric pattern
    <div className="min-h-screen bg-[#FFFBF0] text-gray-800 font-sans relative overflow-x-hidden" dir="rtl">
      
      {/* Decorative Pattern Overlay */}
      <div className="fixed inset-0 z-0 pointer-events-none opacity-[0.03]" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%238B0000' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        backgroundSize: '60px 60px'
      }}></div>
      
      {/* Radial Gradient overlay for warmth */}
      <div className="fixed inset-0 z-0 pointer-events-none bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-amber-100/20 via-transparent to-transparent"></div>

      <div className="relative z-10">
      {/* Navbar */}
      <nav className="sticky top-0 z-30 bg-brand-red text-white shadow-lg border-b-4 border-brand-gold">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            {/* Dallah Icon - Trigger for Admin Login */}
            <div 
                onClick={() => !isAdmin && setIsAdminLoginOpen(true)}
                className={`cursor-pointer transition-transform duration-300 hover:scale-110 ${isAdmin ? 'opacity-100' : 'opacity-90'}`}
                title="لوحة التحكم"
            >
                <svg className="w-10 h-10 text-brand-gold drop-shadow-md" viewBox="0 0 500 600" fill="currentColor">
                    <path d="M150,450 Q150,520 250,520 Q350,520 350,450 Q360,350 320,300 L180,300 Q140,350 150,450 Z" />
                    <path d="M180,300 L320,300 L330,250 L170,250 Z" />
                    <path d="M170,250 L330,250 L310,160 L190,160 Z" />
                    <path d="M300,220 Q380,200 420,120 L410,130 Q350,250 320,280 Z" />
                    <path d="M190,160 Q250,90 310,160 Z" />
                </svg>
            </div>
            <div className="flex flex-col">
                <h1 className="text-2xl font-bold text-brand-gold tracking-wide leading-none">سوق دلة</h1>
                {isAdmin && (
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-[10px] text-white bg-green-600 px-2 py-0.5 rounded-full shadow-sm">وضع المسؤول</span>
                    <button 
                        onClick={handleManualSave}
                        className="text-[10px] text-white bg-blue-600 hover:bg-blue-700 px-2 py-0.5 rounded-full shadow-sm transition-colors border border-blue-400"
                        title="حفظ التعديلات في المتصفح"
                    >
                        حفظ محلي
                    </button>
                    <button 
                        onClick={handleExportData}
                        className="text-[10px] text-brand-red bg-brand-gold hover:bg-yellow-400 px-2 py-0.5 rounded-full shadow-sm transition-colors border border-yellow-600 font-bold"
                        title="نسخ الكود لوضعه في الملفات"
                    >
                        نسخ قاعدة البيانات (للمطور)
                    </button>
                    <button 
                        onClick={() => setIsAdmin(false)}
                        className="text-[10px] text-brand-gold hover:text-white underline decoration-dotted transition-colors"
                        title="تسجيل الخروج من وضع المسؤول"
                    >
                        خروج
                    </button>
                  </div>
                )}
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            {/* Only Show 'Add Product' if Admin */}
            {isAdmin && (
                <button 
                onClick={openAddModal}
                className="hidden md:flex bg-brand-gold text-brand-red px-4 py-1.5 rounded-full text-sm font-bold hover:bg-yellow-400 transition shadow-md"
                >
                + إضافة منتج
                </button>
            )}

            <button 
              onClick={() => setIsCartOpen(true)}
              className="relative p-2 hover:bg-red-800 rounded-full transition-colors"
            >
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-7 h-7 text-brand-gold">
                <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 00-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 00-16.536-1.84M7.5 14.25L5.106 5.272M6 20.25a.75.75 0 11-1.5 0 .75.75 0 011.5 0zm12.75 0a.75.75 0 11-1.5 0 .75.75 0 011.5 0z" />
              </svg>
              {cart.length > 0 && (
                <span className="absolute top-0 left-0 bg-brand-gold text-brand-red text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
                  {cart.length}
                </span>
              )}
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="relative h-64 md:h-80 bg-brand-red overflow-hidden shadow-2xl">
        <div className="absolute inset-0 opacity-40 bg-[url('https://images.unsplash.com/photo-1583258292688-d0213dc5a3a8?q=80&w=1974&auto=format&fit=crop')] bg-cover bg-center"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-brand-red via-brand-red/50 to-transparent"></div>
        <div className="relative container mx-auto px-4 h-full flex flex-col justify-center items-start text-white">
          <h2 className="text-4xl md:text-5xl font-bold mb-2 text-brand-gold drop-shadow-lg">ادلل .. كلنا بنعزك</h2>
        </div>
      </div>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        
        {/* Categories Tabs & Search */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
            {/* Category Buttons */}
            <div className="flex flex-wrap gap-2 justify-center md:justify-start">
                {/* Offers Button (Replaces All) */}
                <button 
                    onClick={() => {
                        setSelectedCategory('Offers');
                        setSearchTerm(''); // Clear search on category change
                    }}
                    className={`px-6 py-2 rounded-full border shadow-sm transition-all font-bold flex items-center gap-2 ${selectedCategory === 'Offers' ? 'bg-brand-gold text-brand-red border-brand-gold transform scale-105' : 'bg-white text-gray-700 border-gray-200 hover:border-brand-gold'}`}
                >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M5 2a1 1 0 011 1v1h1a1 1 0 010 2H6v1a1 1 0 01-2 0V6H3a1 1 0 010-2h1V3a1 1 0 011-1zm0 5a1 1 0 011 1v1h1a1 1 0 010 2H6v1a1 1 0 01-2 0v-1H3a1 1 0 010-2h1V8a1 1 0 011-1zm5-5a1 1 0 011 1v1h1a1 1 0 010 2h-1v1a1 1 0 01-2 0V6h-1a1 1 0 010-2h1V3a1 1 0 011-1zm0 5a1 1 0 011 1v1h1a1 1 0 010 2h-1v1a1 1 0 01-2 0v-1h-1a1 1 0 010-2h1V8a1 1 0 011-1z" clipRule="evenodd" />
                    </svg>
                    العروض
                </button>

                {/* Other Categories */}
                {Object.values(Category).map(cat => (
                    <button 
                    key={cat}
                    onClick={() => {
                        setSelectedCategory(cat);
                        setSearchTerm('');
                    }}
                    className={`px-4 py-2 rounded-full border shadow-sm transition-all ${selectedCategory === cat ? 'bg-brand-red text-brand-gold border-brand-red' : 'bg-white text-gray-700 border-gray-200 hover:border-brand-red hover:text-brand-red'}`}
                    >
                    {cat}
                    </button>
                ))}
            </div>

            {/* Search Bar - Specific for current section */}
            <div className="relative w-full md:w-auto min-w-[300px]">
                <input 
                    type="text" 
                    placeholder={`ابحث في ${selectedCategory === 'Offers' ? 'العروض' : selectedCategory}...`}
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-4 pr-10 py-2.5 rounded-full border-2 border-brand-gold/30 focus:border-brand-gold focus:outline-none focus:ring-1 focus:ring-brand-gold bg-white shadow-sm transition-all"
                />
                <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-brand-gold">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                </div>
            </div>
        </div>

        {/* Product Grid (Unified for Offers and Products) */}
        {displayedItems.length === 0 ? (
            <div className="text-center py-20 text-gray-400">
                <p className="text-xl">لا توجد منتجات مطابقة للبحث في هذا القسم</p>
            </div>
        ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {displayedItems.map(item => {
                const isOffer = !!item.originalPrice; // Check if it's an offer item
                return (
                    <div key={item.id} className={`bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all border group flex flex-col h-full relative transform hover:-translate-y-1 ${isOffer ? 'border-brand-gold/50' : 'border-brand-gold/10'}`}>
                    
                    <div className="h-48 overflow-hidden relative">
                        <img src={item.image} alt={item.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                        
                        {/* Category Label */}
                        <span className={`absolute top-2 right-2 text-xs font-bold text-white px-2 py-1 rounded-full shadow-sm ${isOffer ? 'bg-brand-gold text-brand-red' : 'bg-brand-red/90'}`}>
                            {isOffer ? 'عرض خاص' : item.category}
                        </span>

                        {/* Admin Controls: Edit Button Only (Delete is inside) */}
                        {isAdmin && (
                            <div className="absolute top-2 left-2 flex gap-1 z-10">
                                <button 
                                    type="button"
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        openEditModal(item, isOffer);
                                    }}
                                    className="bg-blue-600/90 text-white hover:bg-blue-700 p-1.5 rounded-full shadow-md transition-all cursor-pointer z-20"
                                    title="تعديل / حذف المنتج"
                                >
                                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                                      <path strokeLinecap="round" strokeLinejoin="round" d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L10.582 16.07a4.5 4.5 0 01-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 011.13-1.897l8.932-8.931zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0115.75 21H5.25A2.25 2.25 0 013 18.75V8.25A2.25 2.25 0 015.25 6H10" />
                                    </svg>
                                </button>
                            </div>
                        )}
                    </div>

                    <div className="p-5 flex-1 flex flex-col">
                        <div className="flex justify-between items-start mb-2">
                        <h3 className="font-bold text-lg text-gray-800 leading-tight">{item.name}</h3>
                        <div className="flex flex-col items-end">
                            {isOffer && (
                                <span className="text-gray-400 line-through text-xs mb-1">{item.originalPrice.toFixed(2)} د.أ</span>
                            )}
                            <span className="font-bold text-brand-red text-lg whitespace-nowrap bg-gray-50 px-2 py-1 rounded-lg border border-gray-100">{item.price.toFixed(2)} د.أ</span>
                        </div>
                        </div>
                        <p className="text-gray-500 text-sm mb-6 flex-1 line-clamp-2">{item.description}</p>
                        <button 
                        onClick={() => addToCart(item)}
                        className={`w-full text-white py-2.5 rounded-lg font-semibold transition-colors flex items-center justify-center gap-2 mt-auto shadow-md hover:shadow-lg ${isOffer ? 'bg-brand-gold text-brand-red hover:bg-yellow-500' : 'bg-brand-red hover:bg-red-900'}`}
                        >
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                        </svg>
                        أضف للسلة
                        </button>
                    </div>
                    </div>
                );
            })}
            </div>
        )}
      </main>

      {/* Shopping Cart Sidebar */}
      {isCartOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setIsCartOpen(false)}></div>
          <div className="absolute inset-y-0 left-0 max-w-md w-full bg-white shadow-2xl flex flex-col transform transition-transform duration-300 ease-in-out border-r border-brand-gold">
            <div className="p-4 bg-brand-red text-white flex justify-between items-center shadow-md">
              <h2 className="text-xl font-bold">سلة المشتريات</h2>
              <button onClick={() => setIsCartOpen(false)} className="text-white hover:text-brand-gold">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50">
              {cart.length === 0 ? (
                <div className="text-center text-gray-500 mt-10">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-16 h-16 mx-auto mb-4 text-gray-300">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 00-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 00-16.536-1.84M7.5 14.25L5.106 5.272M6 20.25a.75.75 0 11-1.5 0 .75.75 0 011.5 0zm12.75 0a.75.75 0 11-1.5 0 .75.75 0 011.5 0z" />
                  </svg>
                  <p>السلة فارغة حالياً</p>
                </div>
              ) : (
                cart.map(item => (
                  <div key={item.id} className="flex gap-4 border-b border-gray-200 pb-4 items-center bg-white p-3 rounded-lg shadow-sm">
                     <img src={item.image} alt={item.name} className="w-16 h-16 object-cover rounded-md" />
                    <div className="flex-1">
                      <h4 className="font-bold text-gray-800 text-sm">{item.name}</h4>
                      <p className="text-brand-red font-semibold text-sm">{item.price.toFixed(2)} د.أ</p>
                    </div>
                    
                    <div className="flex items-center gap-2">
                        <button onClick={() => updateQuantity(item.id, -1)} className="bg-gray-100 w-8 h-8 rounded-full flex items-center justify-center hover:bg-gray-200 border border-gray-300">-</button>
                        <span className="font-bold w-6 text-center">{item.quantity}</span>
                        <button onClick={() => updateQuantity(item.id, 1)} className="bg-gray-100 w-8 h-8 rounded-full flex items-center justify-center hover:bg-gray-200 border border-gray-300">+</button>
                    </div>
                    
                    <button onClick={() => removeFromCart(item.id)} className="text-red-500 hover:text-red-700 p-2">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0" />
                        </svg>
                    </button>
                  </div>
                ))
              )}
            </div>
            
            <div className="p-4 border-t bg-white shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.1)]">
              <div className="flex justify-between items-center mb-4 text-xl font-bold">
                <span>المجموع:</span>
                <span className="text-brand-red">{cartTotal.toFixed(2)} د.أ</span>
              </div>
              <button className="w-full bg-brand-gold text-brand-red font-bold py-3 rounded-lg hover:bg-yellow-500 transition-colors shadow-lg">
                إتمام الشراء
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Admin Login Modal */}
      {isAdminLoginOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={() => setIsAdminLoginOpen(false)}></div>
          <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-sm p-6 border-2 border-brand-gold animate-zoom-in">
             <div className="flex justify-center mb-4">
                 <div className="bg-brand-red p-3 rounded-full text-brand-gold">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z" />
                    </svg>
                 </div>
             </div>
             <h2 className="text-xl font-bold text-center mb-1">تسجيل دخول المسؤول</h2>
             <p className="text-gray-500 text-center text-sm mb-6">يرجى إدخال كلمة المرور للتحكم في المنتجات</p>
             
             <form onSubmit={handleAdminLogin}>
                 <input 
                    type="password" 
                    value={passwordInput}
                    onChange={(e) => setPasswordInput(e.target.value)}
                    className="w-full border rounded-lg px-3 py-2 text-center focus:ring-2 focus:ring-brand-gold focus:outline-none mb-2"
                    placeholder="كلمة المرور"
                    autoFocus
                 />
                 {loginError && <p className="text-red-500 text-xs text-center mb-3">{loginError}</p>}
                 
                 <button type="submit" className="w-full bg-brand-gold text-brand-red font-bold py-2 rounded-lg hover:bg-yellow-500 transition shadow-md">
                     دخول
                 </button>
             </form>
          </div>
        </div>
      )}

      {/* Add/Edit Product Modal (Admin Only) */}
      {isProductModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={() => setIsProductModalOpen(false)}></div>
          <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-md p-6 border-2 border-brand-gold animate-zoom-in max-h-[90vh] overflow-y-auto">
            <h2 className="text-2xl font-bold text-brand-red mb-6 text-center border-b pb-2 border-brand-gold/30">
                {editingId ? 'تعديل المنتج' : 'إضافة منتج جديد'}
            </h2>
            
            <form onSubmit={handleProductFormSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-bold text-brand-red mb-1">اسم المنتج</label>
                <input 
                  type="text" 
                  value={productForm.name}
                  onChange={e => setProductForm({...productForm, name: e.target.value})}
                  className="w-full bg-white border-2 border-gray-300 text-gray-900 rounded-lg px-3 py-2 focus:border-brand-gold focus:outline-none focus:ring-2 focus:ring-brand-gold/50 transition-colors shadow-inner"
                  placeholder="مثال: أرز تايجر 5 كغم"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-bold text-brand-red mb-1">القسم</label>
                  <select 
                    value={productForm.category}
                    onChange={e => setProductForm({...productForm, category: e.target.value as any})}
                    className="w-full bg-white border-2 border-gray-300 text-gray-900 rounded-lg px-3 py-2 focus:border-brand-gold focus:outline-none transition-colors shadow-inner"
                    required
                  >
                    <option value="" disabled>اختر القسم</option>
                    <option value="Offers">العروض (Special)</option>
                    {Object.values(Category).map(cat => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-bold text-brand-red mb-1">السعر (د.أ)</label>
                  <input 
                    type="number" 
                    step="0.01"
                    min="0"
                    value={productForm.price}
                    onChange={e => setProductForm({...productForm, price: e.target.value})}
                    className="w-full bg-white border-2 border-gray-300 text-gray-900 rounded-lg px-3 py-2 focus:border-brand-gold focus:outline-none transition-colors shadow-inner"
                    placeholder="0.00"
                    required
                  />
                </div>
              </div>
              
              {productForm.category === 'Offers' && (
                  <div>
                    <label className="block text-sm font-bold text-gray-500 mb-1">السعر الأصلي (قبل الخصم)</label>
                    <input 
                      type="number" 
                      step="0.01"
                      min="0"
                      value={productForm.originalPrice}
                      onChange={e => setProductForm({...productForm, originalPrice: e.target.value})}
                      className="w-full bg-white border-2 border-gray-300 text-gray-900 rounded-lg px-3 py-2 focus:border-brand-gold focus:outline-none transition-colors shadow-inner"
                      placeholder="0.00"
                    />
                  </div>
              )}

              <div>
                <label className="block text-sm font-bold text-brand-red mb-1">وصف المنتج (التفاصيل)</label>
                <textarea 
                  value={productForm.description}
                  onChange={e => setProductForm({...productForm, description: e.target.value})}
                  className="w-full bg-white border-2 border-gray-300 text-gray-900 rounded-lg px-3 py-2 focus:border-brand-gold focus:outline-none transition-colors h-24 resize-none shadow-inner"
                  placeholder="أدخل تفاصيل المنتج هنا..."
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-brand-red mb-1">صورة المنتج</label>
                <div className="flex gap-2">
                    <input 
                      type="text" 
                      value={productForm.image}
                      onChange={e => setProductForm({...productForm, image: e.target.value})}
                      className="flex-1 bg-white border-2 border-gray-300 text-gray-900 rounded-lg px-3 py-2 focus:border-brand-gold focus:outline-none text-right transition-colors shadow-inner"
                      placeholder="رابط الصورة أو اختر ملف..."
                    />
                    <label className="cursor-pointer bg-brand-gold text-brand-red px-3 py-2 rounded-lg font-bold hover:bg-yellow-400 transition whitespace-nowrap flex items-center shadow-sm">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5 ml-1">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 001.5-1.5V6a1.5 1.5 0 00-1.5-1.5H3.75A1.5 1.5 0 002.25 6v12a1.5 1.5 0 001.5 1.5zm10.5-11.25h.008v.008h-.008V8.25zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z" />
                        </svg>
                        تصفح
                        <input type="file" accept="image/*" className="hidden" onChange={handleImageChange} />
                    </label>
                </div>
                {productForm.image && (
                    <div className="mt-2 text-center">
                        <img src={productForm.image} alt="Preview" className="h-20 mx-auto rounded-lg border border-brand-gold" />
                    </div>
                )}
              </div>

              <div className="flex items-center justify-between mt-6 pt-2 gap-3">
                {editingId !== null && (
                    <button 
                        type="button" 
                        onClick={handleDeleteProduct}
                        className="bg-red-50 text-red-600 font-bold py-2 px-6 rounded-lg hover:bg-red-100 hover:text-red-700 transition border-2 border-red-200 shadow-sm flex items-center gap-2"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0" />
                        </svg>
                        حذف المنتج
                    </button>
                )}
                
                <div className="flex gap-3 flex-1 justify-end">
                    <button 
                        type="button" 
                        onClick={() => setIsProductModalOpen(false)}
                        className="px-6 bg-gray-100 text-brand-red font-bold py-2 rounded-lg hover:bg-gray-200 transition border border-gray-200"
                    >
                        إلغاء
                    </button>
                    <button 
                        type="submit" 
                        className="flex-1 bg-brand-red text-white font-bold py-2 rounded-lg hover:bg-red-900 transition shadow-md"
                    >
                        {editingId ? 'حفظ التعديلات' : 'حفظ المنتج'}
                    </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Floating Action Button for Add Product (Mobile) - Admin Only */}
      {isAdmin && (
        <button 
            onClick={openAddModal}
            className="md:hidden fixed bottom-6 left-6 bg-brand-gold text-brand-red p-4 rounded-full shadow-lg z-40 border-2 border-brand-red"
        >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
            </svg>
        </button>
      )}

      {/* Footer */}
      <footer className="bg-brand-red text-white py-10 mt-12 border-t-4 border-brand-gold">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-brand-gold mb-3">سوق دلة</h2>
          <p className="mb-4 text-brand-cream text-lg">نعتز بخدمتكم في كل وقت</p>
          
          <div className="flex flex-col items-center justify-center gap-2 mb-6 text-sm opacity-90 bg-black/20 p-4 rounded-xl max-w-lg mx-auto border border-brand-gold/20">
             <div className="flex items-center gap-2">
               <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-brand-gold" viewBox="0 0 20 20" fill="currentColor">
                 <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
               </svg>
               <span className="font-semibold">موقعنا:</span>
             </div>
             <p className="text-brand-goldLight">الزرقاء - الزواهرة - دوار الدلة - بجانب بنك القاهرة عمان</p>
          </div>

          <div className="border-t border-white/10 pt-4">
             <p className="text-sm opacity-75">&copy; 2025 جميع الحقوق محفوظة لأسواق دلة</p>
          </div>
        </div>
      </footer>
      </div>

    </div>
  );
}

export default App;