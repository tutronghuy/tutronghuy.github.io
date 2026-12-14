# Từ Trọng Huy — Marketing Portfolio (v2)

Website portfolio cá nhân của **Từ Trọng Huy**, Marketing Executive (Content Marketing · Website · E-commerce).

🔗 **Xem trực tiếp:** https://tutronghuy.github.io/

## Tính năng

- Giao diện sáng / tối (tự theo hệ điều hành, chuyển đổi bằng hiệu ứng vòng tròn) và song ngữ **Tiếng Việt / English**.
- Case study chi tiết cho từng dự án, có đường dẫn riêng (ví dụ `/#case-doubleh`), thư viện ảnh và lightbox phóng to.
- Bảng điều hướng nhanh: nhấn `Ctrl` + `K` (hoặc `⌘` + `K`, hoặc `/`) để tìm mục, dự án và thao tác.
- Hiệu ứng cuộn: thẻ dự án xếp chồng, quy trình và dòng thời gian tự tô màu, số liệu đếm tăng dần.
- Form liên hệ mở sẵn email, sao chép email / số điện thoại, tải danh bạ (vCard), tải CV.
- Tối ưu SEO (Open Graph, JSON-LD, sitemap), hỗ trợ bàn phím và người dùng chọn giảm chuyển động.

## Cấu trúc

```
index.html              Trang chính
404.html                Trang báo lỗi
assets/css/main.css     Toàn bộ giao diện
assets/js/main.js       Tương tác, song ngữ, dữ liệu case study
assets/img/             Ảnh (WebP)
assets/docs/            CV và Portfolio (PDF)
```

Website tĩnh, không cần build, không phụ thuộc thư viện ngoài (chỉ dùng Google Fonts).

## Cập nhật

Sau khi sửa `main.css` hoặc `main.js`, hãy đổi số phiên bản `?v=...` trong `index.html` để trình duyệt tải bản mới (GitHub Pages lưu cache khoảng 10 phút).
