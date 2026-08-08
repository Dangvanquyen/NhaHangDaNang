# Nhà Hàng Sài Gòn

Một trang web giới thiệu nhà hàng Việt Nam "Nhà Hàng Sài Gòn" với thiết kế hiện đại và trải nghiệm người dùng thân thiện.

## Giới thiệu dự án

Dự án được xây dựng bằng:

- React + TypeScript
- Vite
- Tailwind CSS
- shadcn-ui
- React Router
- React Query

## Chạy dự án

Yêu cầu: Node.js và npm đã cài đặt.

```sh
npm install
npm run dev
```

Mở trình duyệt và truy cập `http://localhost:8080`.

## Cấu trúc chính

- `src/main.tsx`: điểm vào của ứng dụng React
- `src/App.tsx`: cấu hình provider và route
- `src/pages/Index.tsx`: trang chủ
- `src/components/Header.tsx`: thanh điều hướng chính
- `src/components/*`: các component giao diện
- `vite.config.ts`: cấu hình Vite

## Những thay đổi đã thực hiện

- Đã xóa phần `Admin` khỏi menu và router
- Đã xóa thanh trên cùng khỏi header
- Đã loại bỏ tất cả tham chiếu đến `lovable` khỏi cấu hình và metadata

## Build và triển khai

- `npm run build` để tạo bản production build
- `npm run preview` để chạy bản build cục bộ

## Ghi chú

Nếu bạn muốn mở rộng dự án, có thể thêm:

- form đặt bàn
- trang thực đơn chi tiết
- trang giới thiệu/hệ thống tin tức
- tích hợp backend và hệ thống đặt hàng
