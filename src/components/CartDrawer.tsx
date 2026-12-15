import { useState, type FormEvent } from 'react';
import { Check, Minus, Plus, Trash2, X } from 'lucide-react';
import { BRAND_INFO, formatVnd } from '../data/lasConcept';
import { ResilientImage } from './ResilientImage';

export interface CartItem {
  key: string;
  id: string;
  name: string;
  subtitle: string;
  price: number;
  quantity: number;
  image?: string;
}

interface CartDrawerProps {
  open: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQty: (key: string, delta: number) => void;
  onRemove: (key: string) => void;
  onClearCart: () => void;
}

const FREE_SHIPPING_THRESHOLD = 8_000_000;

interface ConfirmedOrder {
  code: string;
  customerName: string;
  phone: string;
  address: string;
  payment: 'cod' | 'bank';
  total: number;
  itemCount: number;
}

export function CartDrawer({
  open,
  items,
  onClose,
  onUpdateQty,
  onRemove,
  onClearCart,
}: CartDrawerProps) {
  const [step, setStep] = useState<'cart' | 'checkout' | 'done'>('cart');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [payment, setPayment] = useState<'cod' | 'bank'>('cod');
  const [formError, setFormError] = useState<string | null>(null);
  const [receipt, setReceipt] = useState<ConfirmedOrder | null>(null);

  if (!open) return null;

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const freeShipping = subtotal >= FREE_SHIPPING_THRESHOLD;
  const remainingForFree = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const shippingFee = subtotal === 0 || freeShipping ? 0 : 250000;
  const total = subtotal + shippingFee;

  const handleClose = () => {
    if (step === 'done') {
      setStep('cart');
      setReceipt(null);
    }
    onClose();
  };

  const handlePlaceOrder = (e: FormEvent) => {
    e.preventDefault();
    const trimmedPhone = phone.replace(/\s+/g, '');
    if (name.trim().length < 2) {
      setFormError('Vui lòng nhập họ và tên người nhận.');
      return;
    }
    if (!/^(0|\+84)[0-9]{8,10}$/.test(trimmedPhone)) {
      setFormError('Số điện thoại chưa hợp lệ (ví dụ: 0912 345 678).');
      return;
    }
    if (address.trim().length < 8) {
      setFormError('Vui lòng nhập địa chỉ giao hàng và lắp đặt cụ thể.');
      return;
    }
    setFormError(null);
    const code = `LC-${Math.floor(1000 + Math.random() * 9000)}`;
    setReceipt({
      code,
      customerName: name.trim(),
      phone: phone.trim(),
      address: address.trim(),
      payment,
      total,
      itemCount: items.reduce((s, i) => s + i.quantity, 0),
    });
    onClearCart();
    setStep('done');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#141618]/60 backdrop-blur-xs"
      onClick={handleClose}
      role="dialog"
      aria-modal="true"
      aria-label="Giỏ hàng LAS Concept"
    >
      <div
        className="w-full max-w-md bg-white h-full flex flex-col border-l border-[#E2E4E8] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 py-4 bg-[#1E2023] border-b border-[#2F3237] flex items-center justify-between">
          <div>
            <h2 className="text-base font-semibold text-white">
              {step === 'cart'
                ? 'Giỏ hàng & Báo giá'
                : step === 'checkout'
                  ? 'Thông tin giao lắp'
                  : 'Xác nhận đơn hàng'}
            </h2>
            {step === 'cart' && (
              <div className="text-xs text-[#E5AF37] font-mono tabular-nums mt-0.5">
                {items.reduce((s, i) => s + i.quantity, 0)} sản phẩm
              </div>
            )}
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Đóng giỏ hàng"
            className="w-9 h-9 flex items-center justify-center rounded-full text-[#C8CCD2] hover:bg-[#2F3237] hover:text-white transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-6 py-5">
          {step === 'done' && receipt ? (
            <div className="space-y-5 py-4">
              <div className="w-11 h-11 rounded-full bg-[#1E2023] text-[#E5AF37] flex items-center justify-center">
                <Check className="w-5 h-5" />
              </div>
              <div>
                <div className="text-xs font-mono text-[#8F6300] font-semibold">
                  Đơn hàng #{receipt.code} đã tiếp nhận
                </div>
                <h3 className="mt-1 font-serif-display text-2xl font-semibold text-[#1E2023]">
                  Cảm ơn {receipt.customerName}
                </h3>
                <p className="mt-2 text-sm text-[#4E535A] leading-relaxed">
                  Xưởng {BRAND_INFO.name} sẽ liên hệ xác nhận màu ván, lịch giao lắp qua số{' '}
                  <span className="font-mono text-[#1E2023]">{receipt.phone}</span> trong vòng 2
                  giờ làm việc. Cần hỗ trợ gấp vui lòng gọi{' '}
                  {BRAND_INFO.hotlines.map((h, idx) => (
                    <span key={h.tel}>
                      {idx > 0 && ' hoặc '}
                      <a
                        href={`tel:${h.tel}`}
                        className="font-mono font-semibold text-[#8F6300] underline underline-offset-2"
                      >
                        {h.name} ({h.phone})
                      </a>
                    </span>
                  ))}
                  .
                </p>
              </div>
              <dl className="p-4 bg-[#F4F5F6] border border-[#E2E4E8] rounded-lg space-y-2 text-xs">
                <div className="flex justify-between gap-4">
                  <dt className="text-[#666C74]">Số lượng</dt>
                  <dd className="font-mono tabular-nums text-[#1E2023]">
                    {receipt.itemCount} sản phẩm
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-[#666C74]">Thanh toán</dt>
                  <dd className="text-[#1E2023]">
                    {receipt.payment === 'cod'
                      ? 'Thanh toán khi nghiệm thu (COD)'
                      : 'Chuyển khoản ngân hàng'}
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-[#666C74]">Địa chỉ lắp đặt</dt>
                  <dd className="text-[#1E2023] text-right">{receipt.address}</dd>
                </div>
                <div className="pt-2 border-t border-[#E2E4E8] flex justify-between gap-4 text-sm font-semibold">
                  <dt className="text-[#1E2023]">Tổng cộng</dt>
                  <dd className="font-mono tabular-nums text-[#1E2023]">
                    {formatVnd(receipt.total)}
                  </dd>
                </div>
              </dl>
              <button
                type="button"
                onClick={handleClose}
                className="w-full py-2.5 text-sm font-semibold text-[#181A1C] bg-[#D49617] rounded-lg hover:bg-[#E2A624] transition-colors"
              >
                Tiếp tục xem sản phẩm
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="py-16 text-center space-y-3">
              <p className="text-sm font-medium text-[#1E2023]">Giỏ hàng của bạn đang trống</p>
              <p className="text-xs text-[#666C74] max-w-xs mx-auto leading-relaxed">
                Chọn tủ áo, tủ giày, giường ngủ, tab hoặc tủ tivi để xem tổng dự toán trọn gói từ
                xưởng {BRAND_INFO.name}.
              </p>
              <button
                type="button"
                onClick={handleClose}
                className="mt-2 px-4 py-2 text-xs font-medium text-[#1E2023] bg-[#F4F5F6] border border-[#D8DCE2] rounded-lg hover:bg-[#E9ECEF] transition-colors"
              >
                Xem danh mục sản phẩm
              </button>
            </div>
          ) : step === 'cart' ? (
            <div className="space-y-5">
              {/* Free installation threshold notice */}
              <div className="p-3.5 bg-[#F4F5F6] border border-[#E2E4E8] rounded-lg text-xs">
                {freeShipping ? (
                  <div className="text-[#8F6300] font-semibold">
                    Đơn hàng đủ điều kiện miễn phí vận chuyển &amp; lắp đặt tại TP. Đà Nẵng.
                  </div>
                ) : (
                  <div className="text-[#4E535A]">
                    Thêm{' '}
                    <span className="font-mono font-semibold tabular-nums text-[#1E2023]">
                      {formatVnd(remainingForFree)}
                    </span>{' '}
                    để miễn phí vận chuyển &amp; lắp đặt tại TP. Đà Nẵng.
                  </div>
                )}
                <div className="mt-2 h-1.5 bg-[#E2E4E8] rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[#D49617] transition-all"
                    style={{
                      width: `${Math.min(100, Math.round((subtotal / FREE_SHIPPING_THRESHOLD) * 100))}%`,
                    }}
                  />
                </div>
              </div>

              <ul className="divide-y divide-[#ECEEF1]">
                {items.map((item) => (
                  <li key={item.key} className="py-4 flex gap-3.5">
                    {item.image ? (
                      <ResilientImage
                        src={item.image}
                        alt={item.name}
                        className="w-20 h-16 object-cover rounded-md border border-[#E2E4E8] shrink-0"
                      />
                    ) : (
                      <div className="w-20 h-16 rounded-md bg-[#1E2023] border border-[#2F3237] flex items-center justify-center text-[11px] font-semibold text-[#E5AF37] shrink-0">
                        Combo
                      </div>
                    )}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <div className="text-sm font-medium text-[#1E2023] leading-snug">
                          {item.name}
                        </div>
                        <button
                          type="button"
                          onClick={() => onRemove(item.key)}
                          aria-label={`Xóa ${item.name}`}
                          className="text-[#848B94] hover:text-[#B91C1C] transition-colors p-0.5"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <div className="mt-0.5 text-xs text-[#666C74]">{item.subtitle}</div>
                      <div className="mt-2.5 flex items-center justify-between gap-3">
                        <div className="inline-flex items-center bg-[#F4F5F6] border border-[#D8DCE2] rounded-md h-7">
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.key, -1)}
                            aria-label="Giảm"
                            className="w-7 h-full flex items-center justify-center text-[#4E535A] hover:text-[#1E2023]"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="w-7 text-center font-mono text-xs tabular-nums text-[#1E2023]">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.key, 1)}
                            aria-label="Tăng"
                            className="w-7 h-full flex items-center justify-center text-[#4E535A] hover:text-[#1E2023]"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                        <span className="font-mono text-sm font-semibold tabular-nums text-[#1E2023]">
                          {formatVnd(item.price * item.quantity)}
                        </span>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          ) : (
            <form id="las-checkout-form" onSubmit={handlePlaceOrder} className="space-y-4">
              <button
                type="button"
                onClick={() => setStep('cart')}
                className="text-xs text-[#666C74] hover:text-[#1E2023] underline underline-offset-4"
              >
                Quay lại giỏ hàng
              </button>

              <label className="block">
                <span className="text-xs font-medium text-[#1E2023]">Họ và tên *</span>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Nguyễn Minh Anh"
                  className="mt-1.5 w-full px-3.5 py-2.5 text-sm bg-[#F4F5F6] border border-[#D8DCE2] rounded-lg text-[#1E2023] focus:outline-none focus:bg-white focus:border-[#D49617]"
                />
              </label>

              <label className="block">
                <span className="text-xs font-medium text-[#1E2023]">Số điện thoại *</span>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="0912 345 678"
                  className="mt-1.5 w-full px-3.5 py-2.5 text-sm font-mono bg-[#F4F5F6] border border-[#D8DCE2] rounded-lg text-[#1E2023] focus:outline-none focus:bg-white focus:border-[#D49617]"
                />
              </label>

              <label className="block">
                <span className="text-xs font-medium text-[#1E2023]">
                  Địa chỉ giao hàng &amp; lắp đặt *
                </span>
                <textarea
                  rows={3}
                  required
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="Số nhà / Căn hộ, Phường, Quận/Huyện, Tỉnh/Thành phố"
                  className="mt-1.5 w-full px-3.5 py-2.5 text-sm bg-[#F4F5F6] border border-[#D8DCE2] rounded-lg text-[#1E2023] focus:outline-none focus:bg-white focus:border-[#D49617]"
                />
              </label>

              <div className="space-y-2 pt-1">
                <div className="text-xs font-medium text-[#1E2023]">Phương thức thanh toán</div>
                <label className="flex items-start gap-2.5 p-3 border border-[#E2E4E8] rounded-lg cursor-pointer hover:bg-[#F4F5F6]">
                  <input
                    type="radio"
                    name="payment"
                    checked={payment === 'cod'}
                    onChange={() => setPayment('cod')}
                    className="mt-0.5 accent-[#1E2023]"
                  />
                  <div className="text-xs">
                    <div className="font-medium text-[#1E2023]">
                      Thanh toán khi nghiệm thu (COD)
                    </div>
                    <div className="text-[#666C74] mt-0.5">
                      Kiểm tra chất lượng gỗ và lắp đặt hoàn thiện trước khi thanh toán.
                    </div>
                  </div>
                </label>
                <label className="flex items-start gap-2.5 p-3 border border-[#E2E4E8] rounded-lg cursor-pointer hover:bg-[#F4F5F6]">
                  <input
                    type="radio"
                    name="payment"
                    checked={payment === 'bank'}
                    onChange={() => setPayment('bank')}
                    className="mt-0.5 accent-[#1E2023]"
                  />
                  <div className="text-xs">
                    <div className="font-medium text-[#1E2023]">Chuyển khoản ngân hàng</div>
                    <div className="text-[#666C74] mt-0.5">
                      Nhận thông tin tài khoản xác nhận cùng hóa đơn từ {BRAND_INFO.name}.
                    </div>
                  </div>
                </label>
              </div>

              {formError && (
                <div className="p-3 bg-red-50 border border-red-200 rounded-lg text-xs text-red-800">
                  {formError}
                </div>
              )}
            </form>
          )}
        </div>

        {/* Footer totals & CTA */}
        {items.length > 0 && step !== 'done' && (
          <div className="px-6 py-4 border-t border-[#E2E4E8] bg-[#F4F5F6] space-y-3">
            <div className="space-y-1.5 text-xs">
              <div className="flex justify-between text-[#666C74]">
                <span>Tạm tính</span>
                <span className="font-mono tabular-nums text-[#1E2023]">
                  {formatVnd(subtotal)}
                </span>
              </div>
              <div className="flex justify-between text-[#666C74]">
                <span>Vận chuyển &amp; lắp đặt</span>
                <span className="font-mono tabular-nums text-[#1E2023]">
                  {shippingFee === 0 ? 'Miễn phí' : formatVnd(shippingFee)}
                </span>
              </div>
              <div className="pt-2 border-t border-[#E2E4E8] flex justify-between text-sm font-semibold text-[#1E2023]">
                <span>Tổng dự toán</span>
                <span className="font-mono tabular-nums text-[#1E2023]">{formatVnd(total)}</span>
              </div>
            </div>

            {step === 'cart' ? (
              <button
                type="button"
                onClick={() => setStep('checkout')}
                className="w-full py-3 text-sm font-semibold text-[#181A1C] bg-[#D49617] rounded-lg hover:bg-[#E2A624] transition-colors"
              >
                Đặt hàng &amp; Xác nhận lịch lắp đặt
              </button>
            ) : (
              <button
                type="submit"
                form="las-checkout-form"
                className="w-full py-3 text-sm font-semibold text-[#181A1C] bg-[#D49617] rounded-lg hover:bg-[#E2A624] transition-colors"
              >
                Xác nhận đơn hàng · {formatVnd(total)}
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
