import { useState, type FormEvent } from 'react';
import { Check } from 'lucide-react';
import { BRAND_INFO, type ProductCategory } from '../data/lasConcept';

const SELECTABLE_ITEMS: ProductCategory[] = [
  'Tủ áo',
  'Tủ giày',
  'Giường ngủ',
  'Tab đầu giường',
  'Tủ tivi',
];

export function ConsultationForm() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [selectedCategories, setSelectedCategories] = useState<ProductCategory[]>([
    'Tủ áo',
    'Giường ngủ',
  ]);
  const [note, setNote] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState<{
    name: string;
    phone: string;
    items: ProductCategory[];
  } | null>(null);

  const toggleCategory = (cat: ProductCategory) => {
    setSelectedCategories((prev) =>
      prev.includes(cat) ? prev.filter((c) => c !== cat) : [...prev, cat]
    );
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleanedPhone = phone.replace(/\s+/g, '');
    if (name.trim().length < 2) {
      setError(`Vui lòng nhập họ tên để ${BRAND_INFO.name} tiện xưng hô.`);
      return;
    }
    if (!/^(0|\+84)[0-9]{8,10}$/.test(cleanedPhone)) {
      setError('Số điện thoại chưa đúng định dạng (ví dụ: 0912 345 678).');
      return;
    }
    if (selectedCategories.length === 0) {
      setError('Vui lòng chọn ít nhất một hạng mục bạn đang quan tâm.');
      return;
    }
    setError(null);
    setSubmitted({
      name: name.trim(),
      phone: phone.trim(),
      items: selectedCategories,
    });
  };

  if (submitted) {
    return (
      <div className="p-8 bg-white border border-[#E2E4E8] rounded-xl space-y-4">
        <div className="w-10 h-10 rounded-full bg-[#1E2023] text-[#E5AF37] flex items-center justify-center">
          <Check className="w-5 h-5" />
        </div>
        <h3 className="font-serif-display text-2xl font-semibold text-[#1E2023]">
          Đã ghi nhận yêu cầu tư vấn
        </h3>
        <p className="text-sm text-[#4E535A] leading-relaxed">
          Cảm ơn <strong className="text-[#1E2023]">{submitted.name}</strong>. Kỹ thuật viên{' '}
          {BRAND_INFO.name} sẽ liên hệ qua số{' '}
          <span className="font-mono text-[#1E2023]">{submitted.phone}</span> để gửi bảng màu ván
          MDF và báo giá chi tiết cho: {submitted.items.join(', ')}.
        </p>
        <p className="text-xs text-[#666C74]">
          Cần trao đổi ngay với xưởng:{' '}
          {BRAND_INFO.hotlines.map((h, idx) => (
            <span key={h.tel}>
              {idx > 0 && ' · '}
              <a
                href={`tel:${h.tel}`}
                className="font-mono font-semibold text-[#8F6300] hover:underline"
              >
                {h.name}: {h.phone}
              </a>
            </span>
          ))}
        </p>
        <button
          type="button"
          onClick={() => {
            setSubmitted(null);
            setNote('');
          }}
          className="px-4 py-2 text-xs font-medium text-[#1E2023] bg-[#F4F5F6] border border-[#D8DCE2] rounded-lg hover:bg-[#E9ECEF] transition-colors"
        >
          Gửi yêu cầu khác
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="p-6 sm:p-8 bg-white border border-[#35393F] rounded-xl space-y-5 shadow-lg"
      noValidate
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <label className="block">
          <span className="text-xs font-medium text-[#1E2023]">Họ và tên *</span>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Nguyễn Gia Huy"
            className="mt-1.5 w-full px-3.5 py-2.5 text-sm bg-[#F4F5F6] border border-[#D8DCE2] rounded-lg text-[#1E2023] placeholder:text-[#848B94] focus:outline-none focus:bg-white focus:border-[#D49617]"
          />
        </label>
        <label className="block">
          <span className="text-xs font-medium text-[#1E2023]">Số điện thoại / Zalo *</span>
          <input
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="0912 345 678"
            className="mt-1.5 w-full px-3.5 py-2.5 text-sm font-mono bg-[#F4F5F6] border border-[#D8DCE2] rounded-lg text-[#1E2023] placeholder:text-[#848B94] focus:outline-none focus:bg-white focus:border-[#D49617]"
          />
        </label>
      </div>

      <div>
        <div className="text-xs font-medium text-[#1E2023]">Hạng mục cần tư vấn *</div>
        <div className="mt-2 flex flex-wrap gap-2">
          {SELECTABLE_ITEMS.map((cat) => {
            const active = selectedCategories.includes(cat);
            return (
              <button
                key={cat}
                type="button"
                onClick={() => toggleCategory(cat)}
                className={`px-3.5 py-2 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-[#1E2023] text-white border-[#1E2023]'
                    : 'bg-[#F4F5F6] text-[#4E535A] border-[#D8DCE2] hover:border-[#1E2023] hover:text-[#1E2023]'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      <label className="block">
        <span className="text-xs font-medium text-[#1E2023]">
          Kích thước phòng hoặc yêu cầu riêng (không bắt buộc)
        </span>
        <textarea
          rows={3}
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="Ví dụ: Căn hộ 2PN cần đặt tủ áo kịch trần ngang 2m2 và tủ giày 1m2 tông sồi sáng..."
          className="mt-1.5 w-full px-3.5 py-2.5 text-sm bg-[#F4F5F6] border border-[#D8DCE2] rounded-lg text-[#1E2023] placeholder:text-[#848B94] focus:outline-none focus:bg-white focus:border-[#D49617]"
        />
      </label>

      {error && (
        <div className="p-3 bg-red-50 border border-red-200 rounded-lg text-xs text-red-800">
          {error}
        </div>
      )}

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
        <span className="text-xs text-[#666C74]">
          Phản hồi báo giá sơ bộ trong ngày · Không phát sinh phí đo đạc.
        </span>
        <button
          type="submit"
          className="px-6 py-3 text-sm font-semibold text-[#181A1C] bg-[#D49617] rounded-lg hover:bg-[#E2A624] transition-colors whitespace-nowrap shrink-0"
        >
          Nhận báo giá từ xưởng
        </button>
      </div>
    </form>
  );
}
