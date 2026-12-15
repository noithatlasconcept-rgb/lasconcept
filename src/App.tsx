import { useEffect, useMemo, useState } from 'react';
import { ArrowRight, Check, Expand, MapPin, Phone, Search, ShoppingBag, X } from 'lucide-react';
import {
  BRAND_INFO,
  CATEGORIES,
  CRAFTSMANSHIP_PILLARS,
  formatVnd,
  getProductImageForFinish,
  HERO_IMAGE,
  PRODUCTS,
  ROOM_COMBOS,
  type ProductCategory,
  type ProductItem,
  type RoomCombo,
  type WoodFinish,
} from './data/lasConcept';
import { BrandLogo } from './components/BrandLogo';
import { FacebookIcon, ZaloIcon } from './components/SocialIcons';
import { ResilientImage } from './components/ResilientImage';
import { ProductDetailModal } from './components/ProductDetailModal';
import { CartDrawer, type CartItem } from './components/CartDrawer';
import { ConsultationForm } from './components/ConsultationForm';

const CART_STORAGE_KEY = 'las-concept-cart-v1';

type SortOption = 'default' | 'price-asc' | 'price-desc';

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState<'Tất cả' | ProductCategory>('Tất cả');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('default');
  const [cardFinishes, setCardFinishes] = useState<Record<string, WoodFinish>>({});
  const [activeProduct, setActiveProduct] = useState<ProductItem | null>(null);
  const [activeCombo, setActiveCombo] = useState<RoomCombo | null>(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [zaloMenuOpen, setZaloMenuOpen] = useState(false);
  const [recentlyAddedId, setRecentlyAddedId] = useState<string | null>(null);

  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem(CART_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as CartItem[]) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // ignore storage quota errors
    }
  }, [cart]);

  useEffect(() => {
    if (!activeCombo) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveCombo(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeCombo]);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = PRODUCTS.filter((p) => {
      const catMatch = selectedCategory === 'Tất cả' || p.category === selectedCategory;
      const queryMatch =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.summary.toLowerCase().includes(q);
      return catMatch && queryMatch;
    });

    if (sortBy === 'price-asc') {
      return [...list].sort((a, b) => a.price - b.price);
    }
    if (sortBy === 'price-desc') {
      return [...list].sort((a, b) => b.price - a.price);
    }
    return list;
  }, [selectedCategory, searchQuery, sortBy]);

  const cartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  const flashAdded = (id: string) => {
    setRecentlyAddedId(id);
    setTimeout(() => {
      setRecentlyAddedId((curr) => (curr === id ? null : curr));
    }, 1500);
  };

  const handleAddProduct = (product: ProductItem, finish: WoodFinish, quantity = 1) => {
    const key = `${product.id}::${finish.id}`;
    setCart((prev) => {
      const exists = prev.find((i) => i.key === key);
      if (exists) {
        return prev.map((i) =>
          i.key === key ? { ...i, quantity: i.quantity + quantity } : i
        );
      }
      return [
        ...prev,
        {
          key,
          id: product.id,
          name: product.name,
          subtitle: `${finish.name} · ${product.dimensions}`,
          price: product.price,
          quantity,
          image: getProductImageForFinish(product, finish),
        },
      ];
    });
    flashAdded(product.id);
    setCartOpen(true);
  };

  const handleAddCombo = (combo: RoomCombo) => {
    const key = `combo::${combo.id}`;
    setCart((prev) => {
      const exists = prev.find((i) => i.key === key);
      if (exists) {
        return prev.map((i) => (i.key === key ? { ...i, quantity: i.quantity + 1 } : i));
      }
      return [
        ...prev,
        {
          key,
          id: combo.id,
          name: combo.name,
          subtitle: combo.includes.join(' + '),
          price: combo.bundlePrice,
          quantity: 1,
          image: combo.image,
        },
      ];
    });
    flashAdded(combo.id);
    setCartOpen(true);
  };

  const handleUpdateQty = (key: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (key: string) => {
    setCart((prev) => prev.filter((item) => item.key !== key));
  };

  const getProductFinish = (product: ProductItem) =>
    cardFinishes[product.id] ?? product.finishes[0];

  return (
    <div className="min-h-screen bg-white text-[#1E2023] flex flex-col">
      {/* Top Bar Contract: 3 zones separated by gap-8 — Dark Charcoal (#1E2023) */}
      <header className="sticky top-0 z-30 bg-[#1E2023]/95 backdrop-blur-xs border-b border-[#2F3237]">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Official horizontal brand logo */}
          <a
            href="#top"
            aria-label={`${BRAND_INFO.name} — ${BRAND_INFO.slogan}`}
            className="inline-flex items-center shrink-0 focus-visible:outline-2 focus-visible:outline-[#E5AF37] rounded-sm"
          >
            <BrandLogo variant="horizontal" size="sm" />
          </a>

          {/* Zone 2: 4 concise single-line text links */}
          <nav
            aria-label="Điều hướng chính"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-[#C8CCD2]"
          >
            <a
              href="#san-pham"
              className="hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              Sản phẩm
            </a>
            <a
              href="#combo"
              className="hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              Combo tiết kiệm
            </a>
            <a
              href="#vat-lieu"
              className="hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              Vật liệu
            </a>
            <a
              href="#tu-van"
              className="hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              Tư vấn &amp; đo đạc
            </a>
          </nav>

          {/* Zone 3: 1 primary action in Signature Gold */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={() => setCartOpen(true)}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-[#181A1C] bg-[#D49617] rounded-lg hover:bg-[#E2A624] transition-colors whitespace-nowrap shrink-0"
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              <span>Giỏ hàng</span>
              {cartCount > 0 && (
                <span className="font-mono tabular-nums">({cartCount})</span>
              )}
            </button>
          </div>
        </div>
      </header>

      <main id="top" className="flex-1">
        {/* Section 1: Architectural Split Hero on Dark Charcoal (#1E2023) */}
        <section className="bg-[#1E2023] text-white">
          <div className="max-w-[1200px] mx-auto px-5 sm:px-8 pt-10 pb-14 sm:pt-14 sm:pb-18">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              <div className="lg:col-span-5 flex flex-col justify-center py-2">
                <div className="text-xs font-medium text-[#E5AF37] tracking-wide">
                  {BRAND_INFO.name} · {BRAND_INFO.slogan}
                </div>

                <h1
                  className="mt-4 font-serif-display font-semibold tracking-tight text-white leading-[1.12] [text-wrap:balance]"
                  style={{ fontSize: 'clamp(2.25rem, 4vw, 3.5rem)' }}
                >
                  Đơn giản, hiện đại cho tổ ấm vừa vặn.
                </h1>

                <p className="mt-5 text-[15px] sm:text-base text-[#C4C8CE] leading-relaxed max-w-md">
                  Tủ áo, tủ giày, giường ngủ, tab đầu giường và tủ tivi chế tác từ MDF lõi xanh
                  chống ẩm tại xưởng {BRAND_INFO.name} Đà Nẵng. Thiết kế chuẩn mô-đun gọn gàng,
                  công khai giá trực tiếp từ xưởng.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-5">
                  <a
                    href="#san-pham"
                    className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-[#181A1C] bg-[#D49617] rounded-lg hover:bg-[#E2A624] transition-colors whitespace-nowrap shrink-0"
                  >
                    Khám phá sản phẩm
                    <ArrowRight className="w-4 h-4" />
                  </a>
                  <a
                    href="#tu-van"
                    className="text-sm font-medium text-white underline underline-offset-4 decoration-[#D49617] hover:text-[#E5AF37] transition-colors whitespace-nowrap shrink-0"
                  >
                    Đặt lịch đo đạc miễn phí
                  </a>
                </div>
              </div>

              <div className="lg:col-span-7">
                <div className="w-full aspect-video rounded-2xl overflow-hidden bg-[#272A2E] border border-[#35393F] shadow-xl">
                  <ResilientImage
                    src={HERO_IMAGE}
                    alt="Không gian phòng ngủ tối giản với tủ áo, giường ngủ và tab đầu giường gỗ công nghiệp LAS Concept"
                    fallbackLabel="LAS Concept Interior"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>

            {/* Full-width 4-column proof strip in Dark Graphite (#272A2E) with Gold accents */}
            <div className="mt-12 p-6 sm:px-8 sm:py-7 rounded-2xl bg-[#272A2E] border border-[#35393F] grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
              <div>
                <div className="font-mono text-sm font-semibold tabular-nums text-[#E5AF37]">
                  MDF lõi xanh 17mm
                </div>
                <p className="mt-1 text-xs text-[#C4C8CE] leading-relaxed">
                  Chống ẩm chuẩn E1, bề mặt Melamine mờ chống trầy xước.
                </p>
              </div>
              <div>
                <div className="font-mono text-sm font-semibold tabular-nums text-[#E5AF37]">
                  Giá tại xưởng
                </div>
                <p className="mt-1 text-xs text-[#C4C8CE] leading-relaxed">
                  Niêm yết minh bạch từ 1.150.000 ₫, không qua trung gian.
                </p>
              </div>
              <div>
                <div className="font-mono text-sm font-semibold tabular-nums text-[#E5AF37]">
                  Giao lắp 3–5 ngày
                </div>
                <p className="mt-1 text-xs text-[#C4C8CE] leading-relaxed">
                  Miễn phí vận chuyển &amp; lắp đặt tại TP. Đà Nẵng cho đơn từ 8.000.000 ₫.
                </p>
              </div>
              <div>
                <div className="font-mono text-sm font-semibold tabular-nums text-[#E5AF37]">
                  Bảo hành 24 tháng
                </div>
                <p className="mt-1 text-xs text-[#C4C8CE] leading-relaxed">
                  Hỗ trợ bảo trì bản lề, ray trượt giảm chấn trọn vòng đời.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Section 2: Filterable Product Catalog on Crisp Light Gray / White (#F4F5F6) */}
        <section id="san-pham" className="bg-[#F4F5F6] border-b border-[#E2E4E8] py-16 sm:py-20">
          <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <div>
                <div className="text-xs font-semibold text-[#8F6300] tracking-wide uppercase">
                  Hệ sản phẩm gỗ công nghiệp
                </div>
                <h2 className="mt-1.5 font-serif-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#1E2023]">
                  Danh mục sản phẩm
                </h2>
                <p className="mt-2 text-sm text-[#4E535A]">
                  Chọn nhanh theo hạng mục, so sánh màu vân gỗ và xem kích thước thực tế từng mẫu.
                </p>
              </div>

              {/* Search + Sort */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                <div className="relative">
                  <Search className="w-4 h-4 text-[#7C828B] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Tìm tủ áo, giường, tủ tivi..."
                    aria-label="Tìm kiếm sản phẩm"
                    className="w-full sm:w-56 pl-9 pr-3 py-2 text-xs bg-white border border-[#D8DCE2] rounded-lg text-[#1E2023] placeholder:text-[#7C828B] focus:outline-none focus:border-[#D49617]"
                  />
                </div>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortOption)}
                  aria-label="Sắp xếp theo giá"
                  className="px-3 py-2 text-xs bg-white border border-[#D8DCE2] rounded-lg text-[#1E2023] focus:outline-none focus:border-[#D49617]"
                >
                  <option value="default">Sắp xếp: Tiêu biểu</option>
                  <option value="price-asc">Giá: Thấp đến cao</option>
                  <option value="price-desc">Giá: Cao đến thấp</option>
                </select>
              </div>
            </div>

            {/* Interactive category filter bar */}
            <div
              className="mt-7 flex items-center gap-1.5 overflow-x-auto pb-1"
              role="tablist"
              aria-label="Lọc theo danh mục sản phẩm"
            >
              {CATEGORIES.map((cat) => {
                const active = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-4 py-2 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                      active
                        ? 'bg-[#1E2023] text-[#E5AF37]'
                        : 'bg-white text-[#4E535A] border border-[#D8DCE2] hover:border-[#1E2023] hover:text-[#1E2023]'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>

            {/* Product Grid */}
            {filteredProducts.length === 0 ? (
              <div className="mt-10 p-12 bg-white border border-[#E2E4E8] rounded-xl text-center space-y-3">
                <p className="text-sm font-medium text-[#1E2023]">
                  Không tìm thấy sản phẩm phù hợp với &ldquo;{searchQuery}&rdquo;.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    setSelectedCategory('Tất cả');
                  }}
                  className="px-4 py-2 text-xs font-medium text-[#1E2023] bg-[#F4F5F6] border border-[#D8DCE2] rounded-lg hover:bg-[#E9ECEF]"
                >
                  Xem toàn bộ sản phẩm
                </button>
              </div>
            ) : (
              <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
                {filteredProducts.map((product) => {
                  const finish = getProductFinish(product);
                  const justAdded = recentlyAddedId === product.id;

                  return (
                    <article
                      key={product.id}
                      className="group bg-white border border-[#E2E4E8] rounded-xl overflow-hidden flex flex-col transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-md"
                    >
                      <button
                        type="button"
                        onClick={() => setActiveProduct(product)}
                        className="block w-full aspect-[4/3] bg-[#F4F5F6] overflow-hidden text-left focus-visible:outline-2 focus-visible:outline-[#D49617]"
                      >
                        <ResilientImage
                          src={getProductImageForFinish(product, finish)}
                          alt={`${product.name} — màu ${finish.name}`}
                          fallbackLabel={product.name}
                          className="w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.015]"
                        />
                      </button>

                      <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                        <div>
                          {/* Clean unboxed metadata */}
                          <div className="flex items-center justify-between gap-2 text-[11px] text-[#666C74]">
                            <span className="uppercase tracking-wider font-medium">
                              {product.category}
                            </span>
                            {product.tag && (
                              <span className="text-[#8F6300] font-semibold">{product.tag}</span>
                            )}
                          </div>

                          <button
                            type="button"
                            onClick={() => setActiveProduct(product)}
                            className="mt-1.5 text-left block w-full text-base font-semibold text-[#1E2023] hover:underline underline-offset-4"
                          >
                            {product.name}
                          </button>

                          <div className="mt-1 font-mono text-xs tabular-nums text-[#666C74]">
                            {product.dimensions}
                          </div>
                        </div>

                        <div className="pt-3.5 border-t border-[#ECEEF1] space-y-3">
                          <div className="flex items-center justify-between gap-3">
                            <span className="font-mono text-[15px] font-semibold tabular-nums text-[#1E2023]">
                              {formatVnd(product.price)}
                            </span>

                            {/* Swatches */}
                            <div className="flex items-center gap-1.5">
                              {product.finishes.map((f) => {
                                const selected = f.id === finish.id;
                                return (
                                  <button
                                    key={f.id}
                                    type="button"
                                    onClick={() =>
                                      setCardFinishes((prev) => ({ ...prev, [product.id]: f }))
                                    }
                                    aria-label={`Chọn màu ${f.name} cho ${product.name}`}
                                    aria-pressed={selected}
                                    title={f.name}
                                    className={`w-5 h-5 rounded-full transition-transform ${
                                      selected ? 'ring-1 ring-offset-2 ring-[#D49617] scale-105' : 'hover:scale-105'
                                    }`}
                                    style={{
                                      backgroundColor: f.hex,
                                      border: `1px solid ${f.borderHex}`,
                                    }}
                                  />
                                );
                              })}
                            </div>
                          </div>

                          <div className="text-[11px] text-[#666C74]">
                            Màu đang chọn:{' '}
                            <span className="font-medium text-[#1E2023]">{finish.name}</span>
                          </div>

                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => setActiveProduct(product)}
                              className="flex-1 py-2 text-xs font-medium text-[#1E2023] bg-[#F4F5F6] border border-[#D8DCE2] rounded-lg hover:bg-[#E9ECEF] transition-colors whitespace-nowrap"
                            >
                              Chi tiết
                            </button>
                            <button
                              type="button"
                              onClick={() => handleAddProduct(product, finish, 1)}
                              className="flex-1 py-2 text-xs font-medium text-white bg-[#1E2023] rounded-lg hover:bg-[#D49617] hover:text-[#181A1C] transition-colors whitespace-nowrap inline-flex items-center justify-center gap-1.5"
                            >
                              {justAdded ? (
                                <>
                                  <Check className="w-3.5 h-3.5" />
                                  Đã thêm
                                </>
                              ) : (
                                'Thêm vào giỏ'
                              )}
                            </button>
                          </div>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        </section>

        {/* Section 3: Curated Combos & Material Craftsmanship on Crisp White (#FFFFFF) */}
        <section id="combo" className="bg-white">
          <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-16 sm:py-20">
            <div className="max-w-xl">
              <div className="text-xs font-semibold text-[#8F6300] tracking-wide uppercase">
                Giải pháp đồng bộ căn hộ
              </div>
              <h2 className="mt-1.5 font-serif-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#1E2023]">
                Combo đồng bộ, tối ưu ngân sách
              </h2>
              <p className="mt-2.5 text-sm text-[#4E535A] leading-relaxed">
                Đặt theo bộ cùng một lô ván Melamine giúp màu sắc đồng nhất tuyệt đối cho cả căn hộ
                và tiết kiệm trực tiếp từ 350.000 ₫ đến 1.400.000 ₫.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 lg:grid-cols-3 gap-7">
              {ROOM_COMBOS.map((combo) => {
                const savings = combo.originalPrice - combo.bundlePrice;
                const justAdded = recentlyAddedId === combo.id;
                return (
                  <article
                    key={combo.id}
                    className="group bg-[#F9FAFB] border border-[#E2E4E8] rounded-xl overflow-hidden flex flex-col justify-between transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-md"
                  >
                    <div>
                      {/* Architectural Moodboard Preview */}
                      <button
                        type="button"
                        onClick={() => setActiveCombo(combo)}
                        aria-label={`Xem lớn moodboard ${combo.name}`}
                        className="relative block w-full aspect-[4/3] bg-[#F5F4F0] border-b border-[#E2E4E8] overflow-hidden text-left focus-visible:outline-2 focus-visible:outline-[#D49617]"
                      >
                        <ResilientImage
                          src={combo.image}
                          alt={combo.imageAlt}
                          fallbackLabel={combo.name}
                          className="w-full h-full object-contain transition-transform duration-300 group-hover:scale-[1.02]"
                        />
                        <span className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-[#1E2023]/85 text-white text-[11px] font-medium opacity-90 group-hover:opacity-100 group-hover:bg-[#1E2023] transition-opacity">
                          <Expand className="w-3 h-3 text-[#E5AF37]" />
                          <span>Xem moodboard</span>
                        </span>
                      </button>

                      <div className="p-6 pb-0">
                        <div className="text-xs text-[#666C74]">{combo.audience}</div>
                        <button
                          type="button"
                          onClick={() => setActiveCombo(combo)}
                          className="mt-1.5 text-left block w-full text-lg font-semibold text-[#1E2023] hover:underline underline-offset-4"
                        >
                          {combo.name}
                        </button>

                        <div className="mt-3.5 flex items-baseline gap-2.5">
                          <span className="font-mono text-2xl font-semibold tabular-nums text-[#1E2023]">
                            {formatVnd(combo.bundlePrice)}
                          </span>
                          <span className="font-mono text-xs tabular-nums text-[#848B94] line-through">
                            {formatVnd(combo.originalPrice)}
                          </span>
                        </div>
                        <div className="mt-1.5 text-xs text-[#8F6300] font-semibold font-mono tabular-nums">
                          Tiết kiệm {formatVnd(savings)} · {combo.leadTime}
                        </div>

                        <ul className="mt-5 pt-5 border-t border-[#E2E4E8] space-y-2">
                          {combo.includes.map((line) => (
                            <li
                              key={line}
                              className="flex items-start gap-2 text-xs text-[#4E535A]"
                            >
                              <Check className="w-3.5 h-3.5 text-[#8F6300] shrink-0 mt-0.5" />
                              <span>{line}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="p-6 pt-6">
                      <button
                        type="button"
                        onClick={() => handleAddCombo(combo)}
                        className="w-full py-2.5 text-xs font-semibold text-[#1E2023] bg-white border border-[#D8DCE2] rounded-lg hover:bg-[#1E2023] hover:text-[#E5AF37] hover:border-[#1E2023] transition-colors whitespace-nowrap"
                      >
                        {justAdded ? 'Đã thêm combo vào giỏ' : 'Chọn combo này'}
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>

            {/* Craftsmanship & Materials Block */}
            <div
              id="vat-lieu"
              className="mt-20 pt-16 border-t border-[#E2E4E8] grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start"
            >
              <div className="lg:col-span-5">
                <div className="text-xs font-semibold text-[#8F6300] uppercase tracking-wide">
                  {BRAND_INFO.slogan} · Tiêu chuẩn sản xuất
                </div>
                <h2 className="mt-2 font-serif-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#1E2023] leading-tight [text-wrap:balance]">
                  Tập trung vào vật liệu bền và đường nét tinh gọn.
                </h2>
                <p className="mt-4 text-sm text-[#4E535A] leading-relaxed">
                  {BRAND_INFO.name} lược bỏ các chi tiết rườm rà để dồn ngân sách vào cốt ván MDF
                  chống ẩm, đường dán cạnh chắc chắn và phụ kiện đóng mở êm hằng ngày.
                </p>
              </div>

              <div className="lg:col-span-7 divide-y divide-[#E2E4E8] border-y border-[#E2E4E8]">
                {CRAFTSMANSHIP_PILLARS.map((pillar) => (
                  <div
                    key={pillar.number}
                    className="py-5 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6 items-baseline"
                  >
                    <div className="sm:col-span-5 flex items-baseline gap-3">
                      <span className="font-mono text-xs font-semibold text-[#8F6300] tabular-nums">
                        {pillar.number}.
                      </span>
                      <h3 className="text-sm font-semibold text-[#1E2023]">{pillar.title}</h3>
                    </div>
                    <p className="sm:col-span-7 text-xs sm:text-sm text-[#4E535A] leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Section 4: Consultation & Workshop Contact on Dark Charcoal (#1E2023) */}
        <section id="tu-van" className="bg-[#1E2023] text-white border-t border-[#2F3237] py-16 sm:py-20">
          <div className="max-w-[1200px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-5 space-y-6">
              <div>
                <h2 className="text-xs font-semibold text-[#E5AF37] uppercase tracking-wide">
                  Đặt đóng theo kích thước thực tế
                </h2>
                <p className="mt-3 text-sm text-[#C4C8CE] leading-relaxed">
                  Gửi nhu cầu hoặc gọi trực tiếp kỹ thuật viên {BRAND_INFO.name} để tư vấn phương
                  án chia khoang tủ áo, tủ giày hay kệ tivi tối ưu nhất theo mặt bằng nhà bạn.
                </p>
              </div>

              {/* Direct Hotlines & Zalo */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {BRAND_INFO.hotlines.map((contact) => (
                  <div
                    key={contact.tel}
                    className="p-3.5 bg-[#272A2E] border border-[#363A40] rounded-xl hover:border-[#D49617] transition-colors flex items-center justify-between gap-2"
                  >
                    <a
                      href={`tel:${contact.tel}`}
                      className="flex items-center gap-3 min-w-0 flex-1 group"
                    >
                      <span className="w-9 h-9 rounded-lg bg-[#1E2023] border border-[#3B3F46] flex items-center justify-center text-[#E5AF37] shrink-0">
                        <Phone className="w-4 h-4" />
                      </span>
                      <span className="min-w-0">
                        <span className="block text-[11px] text-[#9DA3AB]">
                          Hotline · {contact.name}
                        </span>
                        <span className="block font-mono text-sm font-semibold tabular-nums text-white group-hover:text-[#E5AF37] transition-colors">
                          {contact.phone}
                        </span>
                      </span>
                    </a>
                    <a
                      href={contact.zaloUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Nhắn Zalo ${contact.name} (${contact.phone})`}
                      title={`Nhắn Zalo ${contact.name}`}
                      className="w-9 h-9 rounded-lg bg-[#1E2023] border border-[#3B3F46] flex items-center justify-center text-[#C8CCD2] hover:text-[#E5AF37] hover:border-[#D49617] transition-colors shrink-0"
                    >
                      <ZaloIcon className="w-5 h-5" />
                    </a>
                  </div>
                ))}
              </div>

              {/* Workshop Address & Brand Identity */}
              <div className="p-5 bg-[#272A2E] border border-[#363A40] rounded-xl space-y-4">
                <div className="flex items-center gap-4 pb-4 border-b border-[#363A40]">
                  <BrandLogo variant="vertical" size="sm" />
                  <div className="min-w-0">
                    <div className="text-sm font-semibold text-white">{BRAND_INFO.name}</div>
                    <div className="text-xs text-[#E5AF37] font-medium mt-0.5">
                      {BRAND_INFO.slogan}
                    </div>
                    <div className="mt-2 flex items-start gap-1.5 text-xs text-[#C4C8CE] leading-relaxed">
                      <MapPin className="w-3.5 h-3.5 text-[#E5AF37] shrink-0 mt-0.5" />
                      <span>Xưởng sản xuất: {BRAND_INFO.workshopAddress}</span>
                    </div>
                  </div>
                </div>

                <div className="space-y-2.5 text-xs text-[#C4C8CE]">
                  <div className="flex justify-between items-center gap-4">
                    <span className="text-[#9DA3AB] shrink-0">Facebook</span>
                    <a
                      href={BRAND_INFO.facebookUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-mono text-white hover:text-[#E5AF37] hover:underline truncate"
                    >
                      <FacebookIcon className="w-3.5 h-3.5 text-[#E5AF37] shrink-0" />
                      <span>{BRAND_INFO.facebookLabel}</span>
                    </a>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span className="text-[#9DA3AB] shrink-0">Email tư vấn</span>
                    <a
                      href={`mailto:${BRAND_INFO.email}`}
                      className="font-mono text-white hover:text-[#E5AF37] hover:underline truncate"
                    >
                      {BRAND_INFO.email}
                    </a>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span className="text-[#9DA3AB] shrink-0">Giờ làm việc</span>
                    <span className="font-mono tabular-nums text-white text-right">
                      {BRAND_INFO.workingHours}
                    </span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span className="text-[#9DA3AB] shrink-0">Quy trình</span>
                    <span className="text-white text-right">
                      Tư vấn mẫu ván → Đo thực tế → Sản xuất &amp; lắp đặt
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <ConsultationForm />
            </div>
          </div>
        </section>
      </main>

      {/* Quiet Footer on Deep Charcoal (#181A1C) */}
      <footer className="bg-[#181A1C] text-[#C4C8CE] border-t border-[#2B2E33]">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-10 space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
            <div className="md:col-span-5 space-y-3">
              <BrandLogo variant="horizontal" size="md" />
              <p className="text-xs font-medium text-[#E5AF37]">{BRAND_INFO.slogan}</p>
              <div className="pt-1 flex flex-wrap items-center gap-2.5">
                <a
                  href={BRAND_INFO.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook LAS Concept"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#272A2E] border border-[#363A40] text-xs text-[#C8CCD2] hover:text-[#E5AF37] hover:border-[#D49617] transition-colors"
                >
                  <FacebookIcon className="w-3.5 h-3.5" />
                  <span>Facebook</span>
                </a>
                {BRAND_INFO.hotlines.map((contact) => (
                  <a
                    key={contact.tel}
                    href={contact.zaloUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Zalo ${contact.name} (${contact.phone})`}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#272A2E] border border-[#363A40] text-xs text-[#C8CCD2] hover:text-[#E5AF37] hover:border-[#D49617] transition-colors"
                  >
                    <ZaloIcon className="w-4 h-4" />
                    <span>Zalo {contact.name}</span>
                  </a>
                ))}
              </div>
            </div>

            <div className="md:col-span-4 space-y-2 text-xs text-[#C4C8CE]">
              <div className="font-semibold text-white">Xưởng sản xuất &amp; Liên hệ</div>
              <p className="text-[#9DA3AB] leading-relaxed">{BRAND_INFO.workshopAddress}</p>
              <div className="pt-1 space-y-1.5">
                {BRAND_INFO.hotlines.map((contact) => (
                  <div key={contact.tel} className="flex items-center gap-2">
                    <span className="text-[#9DA3AB]">{contact.name}:</span>
                    <a
                      href={`tel:${contact.tel}`}
                      className="font-mono font-medium tabular-nums text-[#E5AF37] hover:underline"
                    >
                      {contact.phone}
                    </a>
                    <a
                      href={contact.zaloUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Nhắn Zalo ${contact.name}`}
                      title={`Nhắn Zalo ${contact.name}`}
                      className="text-[#9DA3AB] hover:text-[#E5AF37] transition-colors"
                    >
                      <ZaloIcon className="w-4 h-4" />
                    </a>
                  </div>
                ))}
              </div>
            </div>

            <div className="md:col-span-3 flex flex-wrap md:flex-col gap-x-6 gap-y-2 text-xs text-[#C4C8CE] md:items-end">
              <a href="#san-pham" className="hover:text-white transition-colors">
                Sản phẩm
              </a>
              <a href="#combo" className="hover:text-white transition-colors">
                Combo tiết kiệm
              </a>
              <a href="#vat-lieu" className="hover:text-white transition-colors">
                Vật liệu
              </a>
              <a href="#tu-van" className="hover:text-white transition-colors">
                Tư vấn &amp; đo đạc
              </a>
            </div>
          </div>

          <div className="pt-6 border-t border-[#2B2E33] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[#9DA3AB]">
            <span>© 2026 {BRAND_INFO.name}. All rights reserved.</span>
            <a
              href={`mailto:${BRAND_INFO.email}`}
              className="font-mono hover:text-[#E5AF37] transition-colors"
            >
              {BRAND_INFO.email}
            </a>
          </div>
        </div>
      </footer>

      {/* Floating Quick-Contact Dock (Facebook & Zalo) */}
      {!cartOpen && !activeProduct && !activeCombo && (
        <div className="fixed right-5 bottom-5 z-30 flex flex-col items-end gap-2.5">
          {zaloMenuOpen && (
            <div className="w-56 p-2 bg-[#1E2023] border border-[#363A40] rounded-xl shadow-xl space-y-1">
              <div className="px-2.5 py-1 text-[11px] font-medium text-[#E5AF37]">
                Nhắn Zalo tư vấn ngay
              </div>
              {BRAND_INFO.hotlines.map((contact) => (
                <a
                  key={contact.tel}
                  href={contact.zaloUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setZaloMenuOpen(false)}
                  className="flex items-center justify-between gap-2 px-2.5 py-2 rounded-lg text-xs text-white hover:bg-[#272A2E] transition-colors"
                >
                  <span className="font-medium">{contact.name}</span>
                  <span className="font-mono tabular-nums text-[#E5AF37]">{contact.phone}</span>
                </a>
              ))}
            </div>
          )}

          <button
            type="button"
            onClick={() => setZaloMenuOpen((prev) => !prev)}
            aria-label="Liên hệ Zalo LAS Concept"
            aria-expanded={zaloMenuOpen}
            title="Chat Zalo LAS Concept"
            className="w-11 h-11 rounded-full bg-[#1E2023] text-[#E5AF37] border border-[#D49617]/70 shadow-lg hover:bg-[#D49617] hover:text-[#181A1C] transition-colors flex items-center justify-center"
          >
            <ZaloIcon className="w-6 h-6" />
          </button>

          <a
            href={BRAND_INFO.facebookUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Fanpage Facebook LAS Concept"
            title="Facebook LAS Concept"
            className="w-11 h-11 rounded-full bg-[#1E2023] text-white border border-[#363A40] shadow-lg hover:border-[#D49617] hover:text-[#E5AF37] transition-colors flex items-center justify-center"
          >
            <FacebookIcon className="w-5 h-5" />
          </a>
        </div>
      )}

      {/* Modals & Drawers */}
      <ProductDetailModal
        product={activeProduct}
        initialFinish={activeProduct ? getProductFinish(activeProduct) : undefined}
        onFinishChange={(productId, finish) =>
          setCardFinishes((prev) => ({ ...prev, [productId]: finish }))
        }
        onClose={() => setActiveProduct(null)}
        onAddToCart={handleAddProduct}
      />

      {/* Combo Moodboard Lightbox Modal */}
      {activeCombo && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#141618]/70 backdrop-blur-xs"
          onClick={() => setActiveCombo(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="combo-modal-title"
        >
          <div
            className="relative w-full max-w-5xl max-h-[92vh] overflow-y-auto bg-white border border-[#E2E4E8] rounded-xl shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveCombo(null)}
              aria-label="Đóng xem moodboard combo"
              className="absolute right-4 top-4 z-10 w-10 h-10 flex items-center justify-center rounded-full bg-white/95 text-[#1E2023] border border-[#E2E4E8] hover:bg-[#F4F5F6] transition-colors"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="grid grid-cols-1 md:grid-cols-12 items-stretch">
              <div className="md:col-span-7 bg-[#F5F4F0] p-5 sm:p-7 flex items-center justify-center border-b md:border-b-0 md:border-r border-[#ECEEF1]">
                <div className="w-full rounded-xl overflow-hidden bg-white border border-[#E2E4E8] shadow-xs">
                  <ResilientImage
                    src={activeCombo.image}
                    alt={activeCombo.imageAlt}
                    fallbackLabel={activeCombo.name}
                    className="w-full h-auto max-h-[500px] object-contain block"
                  />
                </div>
              </div>

              <div className="md:col-span-5 p-6 sm:p-7 flex flex-col justify-between gap-6">
                <div>
                  <div className="text-xs font-semibold text-[#8F6300] pr-10">
                    Moodboard phối bộ · {activeCombo.audience}
                  </div>
                  <h2
                    id="combo-modal-title"
                    className="mt-2 font-serif-display text-2xl sm:text-3xl font-semibold text-[#1E2023] leading-tight"
                  >
                    {activeCombo.name}
                  </h2>

                  <div className="mt-4 flex items-baseline gap-2.5">
                    <span className="font-mono text-2xl font-semibold tabular-nums text-[#1E2023]">
                      {formatVnd(activeCombo.bundlePrice)}
                    </span>
                    <span className="font-mono text-xs tabular-nums text-[#848B94] line-through">
                      {formatVnd(activeCombo.originalPrice)}
                    </span>
                  </div>
                  <div className="mt-1.5 text-xs font-semibold font-mono tabular-nums text-[#8F6300]">
                    Tiết kiệm {formatVnd(activeCombo.originalPrice - activeCombo.bundlePrice)} ·{' '}
                    {activeCombo.leadTime}
                  </div>

                  <p className="mt-4 text-xs text-[#4E535A] leading-relaxed">
                    Toàn bộ các hạng mục trong combo được sản xuất từ cùng một lô ván MDF lõi xanh
                    chống ẩm phủ Melamine giúp đồng nhất vân gỗ và màu sắc cho không gian.
                  </p>

                  <div className="mt-5 pt-5 border-t border-[#ECEEF1]">
                    <div className="text-xs font-semibold text-[#1E2023]">
                      Danh mục sản phẩm trong bộ
                    </div>
                    <ul className="mt-3 space-y-2">
                      {activeCombo.includes.map((line) => (
                        <li
                          key={line}
                          className="flex items-start gap-2 text-xs text-[#4E535A]"
                        >
                          <Check className="w-3.5 h-3.5 text-[#8F6300] shrink-0 mt-0.5" />
                          <span>{line}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="pt-4 border-t border-[#ECEEF1]">
                  <button
                    type="button"
                    onClick={() => {
                      handleAddCombo(activeCombo);
                      setActiveCombo(null);
                    }}
                    className="w-full h-11 px-5 text-sm font-semibold text-[#181A1C] bg-[#D49617] rounded-lg hover:bg-[#E2A624] transition-colors whitespace-nowrap"
                  >
                    Chọn combo này · {formatVnd(activeCombo.bundlePrice)}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      <CartDrawer
        open={cartOpen}
        items={cart}
        onClose={() => setCartOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemove={handleRemoveItem}
        onClearCart={() => setCart([])}
      />
    </div>
  );
}
