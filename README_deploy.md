# Vuong Family - Demo (Next.js)

Đây là project demo tĩnh (không cần database) để hiển thị cây gia phả.

## Chạy local
1. Cài Node.js (phiên bản 18+)
2. Giải nén project, vào thư mục:
   ```
   cd vuong-family
   npm install
   npm run dev
   ```
3. Mở http://localhost:3000

## Triển khai lên Vercel (nhanh)
1. Tạo tài khoản https://vercel.com (miễn phí)
2. Tạo repository trên GitHub và đẩy toàn bộ mã nguồn vào repo
3. Ở Vercel, chọn "Import Project" -> chọn repo -> Deploy
4. Vercel tự build bằng `npm run build` và deploy. Sau khi deploy bạn sẽ có link public kiểu `https://your-project.vercel.app`

## Muốn mình deploy giúp?
- Mình không thể deploy trực tiếp lên tài khoản Vercel của bạn từ đây.
- Nếu bạn muốn, mình có thể hướng dẫn từng bước (một-nhất) hoặc bạn có thể cho m mình quyền repo hoặc access tạm, mình sẽ viết hướng dẫn cụ thể để bạn click deploy.

## Thay đổi dữ liệu (thêm thành viên)
- Mở `public/seed.json`, thêm person và relationship theo cấu trúc id/parent_id/child_id.
- Sau khi chỉnh sửa, commit và push lên repo, Vercel sẽ redeploy tự động.

