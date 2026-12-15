import { useEffect, useState } from 'react';
import { Check, Minus, Plus, X } from 'lucide-react';
import {
  formatVnd,
  getProductImageForFinish,
  type ProductItem,
  type WoodFinish,
} from '../data/lasConcept';
import { ResilientImage } from './ResilientImage';

interface ProductDetailModalProps {
  product: ProductItem | null;
  initialFinish?: WoodFinish;
  onFinishChange?: (productId: string, finish: WoodFinish) => void;
  onClose: () => void;
  onAddToCart: (product: ProductItem, finish: WoodFinish, quantity: number) => void;
}

export function ProductDetailModal({
  product,
  initialFinish,
  onFinishChange,
  onClose,
  onAddToCart,
}: ProductDetailModalProps) {
  const [selectedFinish, setSelectedFinish] = useState<WoodFinish | null>(null);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    if (product) {
      setSelectedFinish(initialFinish ?? product.finishes[0]);
      setQuantity(1);
      // Preload all finish variant photos for instant color switching
      Object.values(product.finishImages).forEach((src) => {
        const img = new Image();
        img.src = src;
      });
    }
    // Only reset selection & quantity when opening a different product
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [product]);

  useEffect(() => {
    if (!product) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [product, onClose]);

  if (!product) return null;

  const activeFinish = selectedFinish ?? initialFinish ?? product.finishes[0];
  const activeImageSrc = getProductImageForFinish(product, activeFinish);

  const handleSelectFinish = (finish: WoodFinish) => {
    setSelectedFinish(finish);
    onFinishChange?.(product.id, finish);
  };

  const handleConfirm = () => {
    onAddToCart(product, activeFinish, quantity);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#141618]/65 backdrop-blur-xs"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="pdp-modal-title"
    >
      <div
        className="relative w-full max-w-5xl max-h-[92vh] overflow-y-auto bg-white border border-[#E2E4E8] rounded-xl shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Đóng chi tiết sản phẩm"
          className="absolute right-4 top-4 z-10 w-10 h-10 flex items-center justify-center rounded-full bg-white/95 text-[#1E2023] border border-[#E2E4E8] hover:bg-[#F4F5F6] transition-colors"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-12 items-stretch">
          {/* Left: Full-visibility uncropped product stage */}
          <div className="md:col-span-7 bg-[#F4F5F6] p-5 sm:p-7 flex flex-col items-center justify-center gap-4 border-b md:border-b-0 md:border-r border-[#ECEEF1]">
            <div className="w-full rounded-xl overflow-hidden bg-white border border-[#E2E4E8] shadow-xs flex items-center justify-center">
              <ResilientImage
                src={activeImageSrc}
                alt={`${product.name} — màu ${activeFinish.name}`}
                fallbackLabel={product.name}
                className="w-full h-auto max-h-[480px] object-contain block"
              />
            </div>

            {/* Active finish indicator + quick preview switcher */}
            <div className="w-full flex flex-wrap items-center justify-between gap-3 px-1">
              <div className="flex items-center gap-2 text-xs text-[#4E535A]">
                <span
                  className="w-3.5 h-3.5 rounded-full shrink-0"
                  style={{
                    backgroundColor: activeFinish.hex,
                    border: `1px solid ${activeFinish.borderHex}`,
                  }}
                />
                <span>
                  Màu đang xem:{' '}
                  <strong className="font-semibold text-[#1E2023]">{activeFinish.name}</strong>
                </span>
              </div>

              <div className="flex items-center gap-2">
                {product.finishes.map((finish) => {
                  const selected = finish.id === activeFinish.id;
                  const thumbSrc = getProductImageForFinish(product, finish);
                  return (
                    <button
                      key={finish.id}
                      type="button"
                      onClick={() => handleSelectFinish(finish)}
                      aria-label={`Xem ảnh màu ${finish.name}`}
                      title={finish.name}
                      className={`w-14 h-10 rounded-md overflow-hidden border transition-all ${
                        selected
                          ? 'border-[#D49617] ring-2 ring-[#D49617]/35'
                          : 'border-[#D8DCE2] opacity-75 hover:opacity-100'
                      }`}
                    >
                      <img
                        src={thumbSrc}
                        alt={finish.name}
                        className="w-full h-full object-cover"
                      />
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right: Contiguous purchase module */}
          <div className="md:col-span-5 p-6 sm:p-7 flex flex-col justify-between gap-6">
            <div>
              <div className="flex items-center gap-2 text-xs text-[#666C74] pr-10">
                <span className="font-semibold text-[#8F6300]">{product.category}</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono tabular-nums">{product.sku}</span>
                <span aria-hidden="true">·</span>
                <span>{product.leadTime}</span>
              </div>

              <h2
                id="pdp-modal-title"
                className="mt-2 font-serif-display text-2xl sm:text-3xl font-semibold text-[#1E2023] leading-tight"
              >
                {product.name}
              </h2>

              <div className="mt-3 font-mono text-xl font-semibold tabular-nums text-[#1E2023]">
                {formatVnd(product.price)}
              </div>

              <p className="mt-4 text-sm text-[#4E535A] leading-relaxed">{product.summary}</p>

              {/* Specs table */}
              <dl className="mt-5 pt-5 border-t border-[#ECEEF1] space-y-2.5 text-xs">
                <div className="flex justify-between gap-4">
                  <dt className="text-[#666C74] shrink-0">Kích thước (D×R×C)</dt>
                  <dd className="font-mono tabular-nums text-[#1E2023] text-right">
                    {product.dimensions}
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-[#666C74] shrink-0">Chất liệu</dt>
                  <dd className="text-[#1E2023] text-right">{product.material}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-[#666C74] shrink-0">Phụ kiện</dt>
                  <dd className="text-[#1E2023] text-right">{product.hardware}</dd>
                </div>
              </dl>

              {/* Highlights */}
              <ul className="mt-5 pt-5 border-t border-[#ECEEF1] space-y-2">
                {product.details.map((line, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-xs text-[#4E535A]">
                    <Check className="w-3.5 h-3.5 text-[#8F6300] shrink-0 mt-0.5" />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>

              {/* Wood finish selector */}
              <div className="mt-5 pt-5 border-t border-[#ECEEF1]">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium text-[#1E2023]">Màu bề mặt Melamine</span>
                  <span className="font-medium text-[#8F6300]">{activeFinish.name}</span>
                </div>
                <div className="mt-2.5 flex items-center gap-2.5">
                  {product.finishes.map((finish) => {
                    const selected = finish.id === activeFinish.id;
                    return (
                      <button
                        key={finish.id}
                        type="button"
                        onClick={() => handleSelectFinish(finish)}
                        aria-label={`Chọn màu ${finish.name}`}
                        aria-pressed={selected}
                        title={finish.name}
                        className={`w-8 h-8 rounded-full transition-transform ${
                          selected
                            ? 'ring-2 ring-offset-2 ring-[#D49617] scale-105'
                            : 'hover:scale-105'
                        }`}
                        style={{
                          backgroundColor: finish.hex,
                          border: `1px solid ${finish.borderHex}`,
                        }}
                      />
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Action row */}
            <div className="pt-4 border-t border-[#ECEEF1] flex items-center gap-3">
              <div className="flex items-center bg-[#F4F5F6] border border-[#D8DCE2] rounded-lg h-11">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Giảm số lượng"
                  className="w-10 h-full flex items-center justify-center text-[#4E535A] hover:text-[#1E2023]"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="w-8 text-center font-mono text-sm tabular-nums text-[#1E2023]">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                  aria-label="Tăng số lượng"
                  className="w-10 h-full flex items-center justify-center text-[#4E535A] hover:text-[#1E2023]"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>

              <button
                type="button"
                onClick={handleConfirm}
                className="flex-1 h-11 px-4 text-sm font-semibold text-[#181A1C] bg-[#D49617] rounded-lg hover:bg-[#E2A624] transition-colors whitespace-nowrap"
              >
                Thêm vào giỏ · {formatVnd(product.price * quantity)}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
