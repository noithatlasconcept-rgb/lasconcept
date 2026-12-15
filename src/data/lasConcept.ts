import heroLasImg from '../assets/images/hero_las_concept_1797316951435.jpg';
import tuAoImg from '../assets/images/product_tu_ao_1797316949577.jpg';
import tuAoSolisOakImg from '../assets/images/tu_ao_solis_oak_1797325388430.jpg';
import tuAoSolisWalnutImg from '../assets/images/tu_ao_solis_walnut_1797325389307.jpg';
import tuGiayImg from '../assets/images/product_tu_giay_1797316951307.jpg';
import tuGiayLinoOakImg from '../assets/images/tu_giay_lino_oak_1797325393444.jpg';
import tuGiayLinoStoneImg from '../assets/images/tu_giay_lino_stone_1797325392192.jpg';
import giuongNguImg from '../assets/images/product_giuong_ngu_1797316951630.jpg';
import giuongNordWalnutImg from '../assets/images/giuong_nord_walnut_1797325390757.jpg';
import giuongNordWhiteOakImg from '../assets/images/giuong_nord_white_oak_1797325388432.jpg';
import tabDauGiuongImg from '../assets/images/product_tab_dau_giuong_1797316953783.jpg';
import tabKansoOakImg from '../assets/images/tab_kanso_oak_1797325456007.jpg';
import tabKansoWalnutImg from '../assets/images/tab_kanso_walnut_1797325456908.jpg';
import tuTiviImg from '../assets/images/product_tu_tivi_1797316954169.jpg';
import tuTiviVaroWhiteOakImg from '../assets/images/tu_tivi_varo_white_oak_1797325457788.jpg';
import tuTiviVaroWalnutImg from '../assets/images/tu_tivi_varo_walnut_1797325457679.jpg';
import tuAoVeraWhiteOakImg from '../assets/images/tu_ao_vera_white_oak_1797325459661.jpg';
import tuAoVeraWalnutImg from '../assets/images/tu_ao_vera_walnut_1797325459504.jpg';
import comboMoodboardBedroomImg from '../assets/images/combo_moodboard_bedroom_1797326673092.jpg';
import comboMoodboardLivingImg from '../assets/images/combo_moodboard_living_1797326678475.jpg';
import comboMoodboardApartmentImg from '../assets/images/combo_moodboard_apartment_1797326673828.jpg';

export type ProductCategory =
  | 'Tủ áo'
  | 'Tủ giày'
  | 'Giường ngủ'
  | 'Tab đầu giường'
  | 'Tủ tivi';

export interface WoodFinish {
  id: string;
  name: string;
  hex: string;
  borderHex: string;
}

export interface ProductItem {
  id: string;
  sku: string;
  name: string;
  category: ProductCategory;
  price: number;
  dimensions: string;
  material: string;
  hardware: string;
  leadTime: string;
  summary: string;
  details: string[];
  image: string;
  finishImages: Record<string, string>;
  imageAlt: string;
  tag?: string;
  finishes: WoodFinish[];
}

export interface RoomCombo {
  id: string;
  name: string;
  audience: string;
  includes: string[];
  originalPrice: number;
  bundlePrice: number;
  leadTime: string;
  image: string;
  imageAlt: string;
}

export const HERO_IMAGE = heroLasImg;

const BASE = import.meta.env.BASE_URL;

export const BRAND_INFO = {
  name: 'LAS Concept',
  slogan: 'Tinh tế từng đường nét',
  sloganEn: 'Delicate to each line',
  logoVertical: `${BASE}assets/aistudio/Watermark_01_39ccd0af.png`,
  logoHorizontal: `${BASE}assets/aistudio/Watermark_02_25366663.png`,
  workshopAddress: 'Khu đô thị 1A, Phường Điện Bàn Đông, TP. Đà Nẵng',
  email: 'noithatlasconcept@gmail.com',
  facebookUrl: 'https://www.facebook.com/LasConcept',
  facebookLabel: 'fb.com/LasConcept',
  workingHours: '08:00 – 19:00 (Thứ 2 – Chủ nhật)',
  hotlines: [
    {
      name: 'Mr. Khiêm',
      phone: '0934 895 073',
      tel: '0934895073',
      zaloUrl: 'https://zalo.me/0934895073',
    },
    {
      name: 'Mr. Đạt',
      phone: '0935 378 926',
      tel: '0935378926',
      zaloUrl: 'https://zalo.me/0935378926',
    },
  ],
} as const;

export const WOOD_FINISHES: Record<string, WoodFinish> = {
  oak: {
    id: 'oak',
    name: 'Sồi sáng tự nhiên',
    hex: '#D4BC9A',
    borderHex: '#BFA47E',
  },
  oakWhite: {
    id: 'oak-white',
    name: 'Trắng mờ phối Sồi',
    hex: '#EAE7E0',
    borderHex: '#CFCBC2',
  },
  walnut: {
    id: 'walnut',
    name: 'Óc chó trầm',
    hex: '#6E5644',
    borderHex: '#574233',
  },
  stone: {
    id: 'stone',
    name: 'Xám đá phối Sồi',
    hex: '#A8A59E',
    borderHex: '#8E8B84',
  },
};

export const CATEGORIES: ('Tất cả' | ProductCategory)[] = [
  'Tất cả',
  'Tủ áo',
  'Tủ giày',
  'Giường ngủ',
  'Tab đầu giường',
  'Tủ tivi',
];

export const PRODUCTS: ProductItem[] = [
  {
    id: 'tu-ao-solis-180',
    sku: 'LC-TA-180',
    name: 'Tủ áo 4 cánh Solis 180',
    category: 'Tủ áo',
    price: 6850000,
    dimensions: '1800 × 600 × 2200 mm',
    material: 'MDF lõi xanh chống ẩm 17mm phủ Melamine',
    hardware: 'Bản lề giảm chấn inox 304, suốt treo nhôm đúc',
    leadTime: 'Giao lắp 3–5 ngày',
    summary:
      'Thiết kế tay nắm khoét âm dọc liền mạch giúp mặt tủ phẳng gọn, tối ưu không gian phòng ngủ căn hộ hiện đại.',
    details: [
      'Chia 2 khoang treo đồ dài/ngắn và 4 ngăn gấp linh hoạt',
      'Hậu tủ MDF 9mm chống ẩm chắc chắn, hạn chế cong vênh',
      'Dán cạnh nẹp PVC đồng màu bằng máy tự động không đường line',
    ],
    image: tuAoImg,
    finishImages: {
      'oak-white': tuAoImg,
      oak: tuAoSolisOakImg,
      walnut: tuAoSolisWalnutImg,
    },
    imageAlt: 'Tủ áo 4 cánh gỗ công nghiệp LAS Concept Solis 180 phối sồi sáng và trắng mờ',
    tag: 'Bán chạy',
    finishes: [WOOD_FINISHES.oakWhite, WOOD_FINISHES.oak, WOOD_FINISHES.walnut],
  },
  {
    id: 'giuong-ngu-nord-160',
    sku: 'LC-GN-160',
    name: 'Giường ngủ ngăn kéo Nord 160',
    category: 'Giường ngủ',
    price: 5200000,
    dimensions: '1680 × 2080 × 950 mm',
    material: 'MDF lõi xanh chống ẩm 17mm, thang giường hộp kẽm',
    hardware: '2 ngăn kéo gầm ray bi 3 tầng giảm chấn',
    leadTime: 'Giao lắp 3–5 ngày',
    summary:
      'Kiểu dáng đầu giường phẳng tối giản kết hợp 2 hộc kéo rộng dưới gầm, tăng sức chứa chăn ga mà vẫn giữ phòng ngủ gọn gàng.',
    details: [
      'Phù hợp nệm tiêu chuẩn 1600 × 2000 mm (nhận đặt 1800 × 2000 mm)',
      'Hệ khung phản gỗ dày kết hợp thanh chịu lực đảm bảo độ êm, không kêu',
      'Góc cạnh bo nhẹ an toàn khi di chuyển trong phòng',
    ],
    image: giuongNguImg,
    finishImages: {
      oak: giuongNguImg,
      walnut: giuongNordWalnutImg,
      'oak-white': giuongNordWhiteOakImg,
    },
    imageAlt: 'Giường ngủ gỗ công nghiệp tối giản LAS Concept Nord 160 có ngăn kéo gầm',
    tag: 'Phổ biến',
    finishes: [WOOD_FINISHES.oak, WOOD_FINISHES.walnut, WOOD_FINISHES.oakWhite],
  },
  {
    id: 'tu-giay-lino-80',
    sku: 'LC-TG-080',
    name: 'Tủ giày 4 cánh Lino 80',
    category: 'Tủ giày',
    price: 2650000,
    dimensions: '800 × 350 × 1500 mm',
    material: 'MDF lõi xanh chống ẩm 17mm phủ Melamine chống trầy',
    hardware: 'Bản lề hơi giảm chấn, chân đế gỗ chắc chắn',
    leadTime: 'Có sẵn · Giao 24–48h',
    summary:
      'Thân tủ mỏng 350 mm đặt gọn ngay sảnh ra vào, chứa 24–28 đôi giày dép với các đợt kệ tháo lắp điều chỉnh chiều cao.',
    details: [
      'Khoét khe tay nắm thoáng khí giúp hạn chế ám mùi bên trong',
      'Gầm tủ cao 140 mm dễ dàng vệ sinh và để dép đi trong nhà',
      'Bề mặt chống bám bẩn, lau sạch nhanh bằng khăn ẩm',
    ],
    image: tuGiayImg,
    finishImages: {
      'oak-white': tuGiayImg,
      oak: tuGiayLinoOakImg,
      stone: tuGiayLinoStoneImg,
    },
    imageAlt: 'Tủ giày gỗ công nghiệp 4 cánh LAS Concept Lino 80 phong cách tối giản',
    tag: 'Sẵn hàng',
    finishes: [WOOD_FINISHES.oakWhite, WOOD_FINISHES.oak, WOOD_FINISHES.stone],
  },
  {
    id: 'tab-dau-giuong-kanso-45',
    sku: 'LC-TB-045',
    name: 'Tab đầu giường 2 ngăn Kanso 45',
    category: 'Tab đầu giường',
    price: 1150000,
    dimensions: '450 × 400 × 520 mm',
    material: 'MDF lõi xanh chống ẩm 17mm phủ Melamine',
    hardware: 'Ray trượt bi giảm chấn êm ái',
    leadTime: 'Có sẵn · Giao 24–48h',
    summary:
      'Nhỏ gọn với hai hộc kéo không tay nắm sắc nét, đồng bộ hoàn hảo với giường Nord và tủ áo Solis trong cùng tông gỗ.',
    details: [
      'Hai ngăn kéo sâu đủ chứa sách, sạc và vật dụng cá nhân',
      'Chiều cao 520 mm vừa tầm với hầu hết giường ngủ tiêu chuẩn',
      'Khung viền vát tinh tế, chịu lực tốt cho đèn ngủ và phụ kiện',
    ],
    image: tabDauGiuongImg,
    finishImages: {
      'oak-white': tabDauGiuongImg,
      oak: tabKansoOakImg,
      walnut: tabKansoWalnutImg,
    },
    imageAlt: 'Tab đầu giường 2 ngăn kéo gỗ công nghiệp LAS Concept Kanso 45',
    tag: 'Sẵn hàng',
    finishes: [WOOD_FINISHES.oakWhite, WOOD_FINISHES.oak, WOOD_FINISHES.walnut],
  },
  {
    id: 'tu-tivi-varo-180',
    sku: 'LC-TV-180',
    name: 'Tủ tivi đặt sàn Varo 180',
    category: 'Tủ tivi',
    price: 3450000,
    dimensions: '1800 × 400 × 480 mm',
    material: 'MDF lõi xanh chống ẩm 17mm phủ Melamine mờ',
    hardware: 'Ray bi giảm chấn và chốt nhấn mở tip-on',
    leadTime: 'Giao lắp 3–5 ngày',
    summary:
      'Tỷ lệ thấp hiện đại cho phòng khách thoáng rộng, tích hợp hộc mở cho thiết bị giải trí và khoang kín giấu dây điện gọn gàng.',
    details: [
      'Chiều dài 1800 mm cân đối cho TV từ 55 đến 75 inch',
      'Khoét sẵn lỗ đi dây âm ở mặt hậu giữ khu vực giải trí sạch gọn',
      'Đế chân bệ nguyên khối vững chắc, không bám bụi dưới gầm',
    ],
    image: tuTiviImg,
    finishImages: {
      stone: tuTiviImg,
      'oak-white': tuTiviVaroWhiteOakImg,
      walnut: tuTiviVaroWalnutImg,
    },
    imageAlt: 'Tủ tivi đặt sàn gỗ công nghiệp LAS Concept Varo 180 phối sồi và xám đá',
    finishes: [WOOD_FINISHES.stone, WOOD_FINISHES.oakWhite, WOOD_FINISHES.walnut],
  },
  {
    id: 'tu-ao-vera-200',
    sku: 'LC-TA-200',
    name: 'Tủ áo kịch trần mô-đun Vera 200',
    category: 'Tủ áo',
    price: 8900000,
    dimensions: '2000 × 600 × 2600 mm',
    material: 'MDF lõi xanh chống ẩm 17mm chuẩn E1',
    hardware: 'Bản lề giảm chấn đồng bộ, thanh treo chịu lực',
    leadTime: 'Đo đạc & lắp đặt 5–7 ngày',
    summary:
      'Hệ tủ kịch trần 5 cánh mở tạo mảng tường gỗ liền lạc, tận dụng tối đa khoang trên cất vali và chăn mền theo mùa.',
    details: [
      'Đo thực tế chiều cao trần tại nhà để căn khít thẩm mỹ',
      'Không có khoảng trống đỉnh tủ nên tránh tích tụ bụi bẩn',
      'Tùy chọn thêm ngăn kéo khóa hoặc đợt chia theo nhu cầu',
    ],
    image: heroLasImg,
    finishImages: {
      oak: heroLasImg,
      'oak-white': tuAoVeraWhiteOakImg,
      walnut: tuAoVeraWalnutImg,
    },
    imageAlt: 'Tủ áo kịch trần 5 cánh gỗ công nghiệp LAS Concept Vera 200 trong phòng ngủ tối giản',
    tag: 'Đo theo phòng',
    finishes: [WOOD_FINISHES.oak, WOOD_FINISHES.oakWhite, WOOD_FINISHES.walnut],
  },
];

export const ROOM_COMBOS: RoomCombo[] = [
  {
    id: 'combo-phong-ngu-co-ban',
    name: 'Combo Phòng Ngủ Cơ Bản',
    audience: 'Phù hợp phòng ngủ 12–16 m²',
    includes: ['01 Giường ngủ Nord 160', '02 Tab đầu giường Kanso 45', '01 Tủ áo Solis 180'],
    originalPrice: 14350000,
    bundlePrice: 13450000,
    leadTime: 'Lắp đặt trọn gói 3–5 ngày',
    image: comboMoodboardBedroomImg,
    imageAlt:
      'Moodboard phối cảnh Combo Phòng Ngủ Cơ Bản LAS Concept gồm giường Nord 160, tủ áo Solis 180, tab Kanso 45 và mẫu vật liệu gỗ sồi trắng mờ',
  },
  {
    id: 'combo-phong-khach-sanh',
    name: 'Combo Phòng Khách & Sảnh',
    audience: 'Phù hợp căn hộ studio & 1–2PN',
    includes: ['01 Tủ tivi Varo 180', '01 Tủ giày Lino 80'],
    originalPrice: 6100000,
    bundlePrice: 5750000,
    leadTime: 'Giao lắp trong 3 ngày',
    image: comboMoodboardLivingImg,
    imageAlt:
      'Moodboard phối cảnh Combo Phòng Khách & Sảnh LAS Concept gồm tủ tivi Varo 180, tủ giày Lino 80 và bảng vật liệu sồi phối xám đá',
  },
  {
    id: 'combo-can-ho-tron-goi',
    name: 'Combo Căn Hộ 1PN Đồng Bộ',
    audience: 'Trọn bộ 5 hạng mục cùng tông gỗ',
    includes: [
      '01 Tủ áo Solis 180',
      '01 Giường ngủ Nord 160',
      '01 Tab đầu giường Kanso 45',
      '01 Tủ giày Lino 80',
      '01 Tủ tivi Varo 180',
    ],
    originalPrice: 19300000,
    bundlePrice: 17900000,
    leadTime: 'Miễn phí đo đạc & lắp đặt',
    image: comboMoodboardApartmentImg,
    imageAlt:
      'Moodboard phối cảnh Combo Căn Hộ 1PN Đồng Bộ LAS Concept trọn bộ 5 sản phẩm nội thất gỗ công nghiệp cùng bảng vật liệu Melamine',
  },
];

export const CRAFTSMANSHIP_PILLARS = [
  {
    number: '01',
    title: 'MDF lõi xanh chống ẩm chuẩn E1',
    description:
      'Sử dụng ván dày 17mm có mật độ gỗ cao, hạn chế trương nở trong khí hậu ẩm và an toàn phát thải cho phòng ngủ kín.',
  },
  {
    number: '02',
    title: 'Bề mặt Melamine mờ chống trầy',
    description:
      'Tông vân sồi, trắng mờ và óc chó chọn lọc giữ vẻ thanh lịch lâu dài, dễ lau chùi và ít bám dấu vân tay.',
  },
  {
    number: '03',
    title: 'Gia công CNC & dán cạnh keo PUR',
    description:
      'Cắt chính xác từng milimét tại xưởng, dán cạnh keo PUR chống thấm nước đồng màu ôm sát mép gỗ giúp tăng độ bền và thẩm mỹ.',
  },
  {
    number: '04',
    title: 'Giá trực tiếp từ xưởng, minh bạch',
    description:
      'Tối ưu theo hệ kích thước mô-đun tiêu chuẩn, công khai bảng giá từng sản phẩm và không phát sinh chi phí ẩn.',
  },
];

export function formatVnd(amount: number): string {
  return `${new Intl.NumberFormat('vi-VN').format(amount)} ₫`;
}

export function getProductImageForFinish(product: ProductItem, finish?: WoodFinish | null): string {
  if (finish && product.finishImages[finish.id]) {
    return product.finishImages[finish.id];
  }
  return product.image;
}
