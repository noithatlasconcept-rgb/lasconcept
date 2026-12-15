# LAS Concept — Tinh tế từng đường nét

Landing page thương mại điện tử cho thương hiệu nội thất gỗ công nghiệp **LAS Concept** tại TP. Đà Nẵng, tập trung các dòng sản phẩm: **tủ áo, tủ giày, giường ngủ, tab đầu giường, tủ tivi** với thiết kế tối giản, hiện đại và giá trực tiếp từ xưởng.

- **Slogan:** Tinh tế từng đường nét (*Delicate to each line*)
- **Xưởng sản xuất:** Khu đô thị 1A, Phường Điện Bàn Đông, TP. Đà Nẵng
- **Hotline:** Mr. Khiêm (`0934 895 073`) · Mr. Đạt (`0935 378 926`)
- **Email:** `noithatlasconcept@gmail.com`

## Công nghệ sử dụng

- **React 19** + **TypeScript**
- **Vite 6** + **Tailwind CSS v4**
- **Lucide React** (bộ biểu tượng)

## Chạy dự án trên máy cá nhân

```bash
npm install
npm run dev
```

Ứng dụng sẽ chạy tại `http://localhost:3000`.

## Build bản triển khai (Production)

```bash
npm run build
```

Thư mục đầu ra tĩnh nằm tại `dist/`.

## Triển khai miễn phí lên GitHub Pages

Dự án đã tích hợp sẵn workflow tại `.github/workflows/deploy.yml`:

1. Đưa mã nguồn lên repository GitHub (nhánh `main`).
2. Vào **Settings → Pages** trong repository GitHub.
3. Ở mục **Build and deployment → Source**, chọn **GitHub Actions**.
4. Mỗi lần push lên nhánh `main`, trang web sẽ tự động build và xuất bản.
