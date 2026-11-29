# 🥢 Ăn Gì Hôm Nay?

Máy quay "gacha" món ngon Việt Nam & thế giới — không biết ăn gì thì để số phận chọn!

## Tính năng

- **~1.360 món**: ~580 món Việt + ~780 món của 26 nước châu Á, châu Âu, châu Mỹ. Khoảng 500 món có dấu 🍳 **tự nấu được**.
- **10 loại món**: Bún • Phở • Mì, Mì Ý & Nui, Cơm • Xôi • Cháo, Các loại bánh, Món ăn với cơm, Lẩu, Nướng • Nhậu & Đặc sản, Ăn vặt, Chè & Tráng miệng, Đồ uống.
- **Quay theo từng bước**: 🌏 Châu lục → 📍 Ẩm thực (quốc gia) → 🗺️ Vùng miền (chỉ món Việt) → 🍽️ Loại món → món. Bước nào chỉ còn 1 lựa chọn thì bỏ qua.
- **Việt Nam ⭐** thuộc châu Á và luôn được **một nửa cơ hội** khi vòng quay chọn trúng châu Á (chỉnh ở `HOME_COUNTRY_SHARE`).
- **4 độ hiếm**: Thường (60%), Hiếm (28%), Sử thi (10%), Huyền thoại (2%). Với món nước ngoài, độ hiếm = độ khó tìm ăn ở Việt Nam.
- **Quay 1 lần / Quay 10 lần**: quay 10 lần chắc chắn có ít nhất một món Hiếm trở lên.
- **Bảo hiểm**: sau 40 lần không ra món hiếm nhất, lần tiếp theo chắc chắn ra.
- **Bộ sưu tập & lịch sử quay**: lưu trên trình duyệt, món lần đầu ra có nhãn "MỚI!".
- **📖 Xem danh sách món**: xem mọi món đang có trong máy theo bộ lọc, tìm kiếm không cần gõ dấu.
- Trên thẻ kết quả: **📍 Tìm quán gần đây** (Google Maps) và **👩‍🍳 Xem cách nấu** (YouTube, cho món tự nấu được).
- Giao diện sáng/tối, hỗ trợ bàn phím và chế độ giảm chuyển động.

## Bộ lọc

Thứ tự từ trên xuống, tất cả đều chọn được nhiều, lưu trên URL để chia sẻ link:

| Bộ lọc | Ý nghĩa | URL |
|---|---|---|
| Châu lục | Châu Á / Châu Âu / Châu Mỹ | `?chau=chau-a,chau-au` |
| Ẩm thực | Quốc gia thuộc các châu đã chọn. Chọn quốc gia nào thì **chỉ còn** quốc gia đó | `&nuoc=viet-nam,nhat-ban` |
| Vùng miền | Chỉ hiện khi máy có món Việt; chỉ thu hẹp món Việt | `&mien=bac,nam` |
| 🍳 Tự nấu | Chỉ món dễ nấu ở nhà | `&tu-nau=1` |
| Loại món | Chỉ hiện các loại còn món theo bộ lọc phía trên | `&loai=banh,lau` |

## Chạy dự án

Cần Node 20+.

```bash
npm install
npm run dev      # chạy local
npm test         # unit test (Vitest)
npm run lint     # ESLint
npm run build    # kiểm tra kiểu + build production
```

### Vite DevTools (tuỳ chọn)

Để không phải bấm "Authorize" mỗi lần khởi động lại dev server:

1. Chạy `npm run dev`, mở DevTools và duyệt một lần.
2. Trong console trình duyệt: `localStorage.getItem('__DEVFRAME_CONNECTION_AUTH_TOKEN__')`.
3. Chép `.env.example` thành `.env.local`, dán giá trị vào `DEVTOOLS_AUTH_TOKEN=`, rồi khởi động lại.

`.env.local` không được commit. Ai có token này đều truy cập được dev server — đừng chia sẻ.

## Cấu trúc

```
src/
  components/              UI dùng chung (ChipGroup, CheckChipGroup, ErrorBoundary)
  i18n/vi.ts               Toàn bộ chữ hiển thị tiếng Việt
  lib/                     Tiện ích chung (slugify, localStorage an toàn)
  features/gacha/
    types.ts, constants.ts Kiểu dữ liệu, tỉ lệ, danh sách quốc gia/châu lục
    data/                  Danh sách món
      *.ts                 Món Việt theo loại (bunPho, comChao, banh, monCom, lau, …)
      combos/              Món ghép tự sinh: nguyên liệu × cách nấu
      the-gioi/            Món nước ngoài: chau-a/, chauAu.ts, chauMy.ts, tu-nau/
      homeCook.ts          Danh sách tên món "tự nấu được"
      catalog.ts           Gộp tất cả thành FOODS
    services/              Logic thuần (có unit test trong __tests__/)
      filter.ts            Bộ lọc + đọc/ghi URL
      stages.ts            Các bước quay: châu lục → quốc gia → vùng miền → loại món
      gachaMath.ts         Quay, độ hiếm, bảo hiểm
      reel.ts              Khung hình của vòng quay
      browse.ts, save.ts   Danh sách món, đọc dữ liệu lưu
    hooks/                 useGacha, useFoodFilter, useReel
    components/            GachaMachine, FilterBar, FoodCard, reel/, browser/, …
```

## Thêm món

### Món Việt

Mở file loại tương ứng trong `src/features/gacha/data/` và thêm một dòng:

```ts
['Tên món', '🍜', 'bac' | 'trung' | 'nam' | 'toan-quoc', 'thuong' | 'hiem' | 'su-thi' | 'huyen-thoai', 'Mô tả ngắn.'],
```

### Món nước ngoài

Thêm vào file của quốc gia trong `src/features/gacha/data/the-gioi/` (vd. `chau-a/hanQuoc.ts`):

```ts
['Tên món', '🍜', 'bun-pho', 'hiem', 'Mô tả ngắn.'],   // tên, emoji, loại món, độ hiếm, mô tả
```

Món hiếm quán bán ở Việt Nam nhưng dễ tự nấu → thêm vào `the-gioi/tu-nau/` (tự có dấu 🍳).

### Món ghép (nguyên liệu × cách nấu)

Món kiểu "rau muống xào tỏi / luộc", "tôm hấp bia / rang muối" được sinh tự động trong
`data/combos/`. Thêm nguyên liệu vào `ingredients.ts`, chỉ chọn cách nấu hợp lý:

```ts
{ name: 'Ếch', emoji: '🐸', methods: ['chienMuoi', 'chienGion', 'xaoSaOt'] },
```

Cách nấu mới thêm ở `methods.ts`. Món viết tay trùng tên luôn được ưu tiên (giữ mô tả riêng).

### Đánh dấu "tự nấu được"

Món Việt loại "Món ăn với cơm" và món ghép mặc định là tự nấu được. Món khác: thêm đúng tên vào
`data/homeCook.ts`.

### Kiểm tra

`npm test` sẽ báo lỗi nếu có món trùng tên/id, thiếu mô tả/emoji, hoặc tên trong `homeCook.ts` bị gõ sai.

## Nguồn dữ liệu

Tên món tham khảo từ Wikipedia bản ngữ của từng nước (Việt, Hàn, Trung, Nhật, Thái, Mã Lai, Tagalog, Pháp,
Ý, Tây Ban Nha, Đức, Hy Lạp, Nga, Thổ Nhĩ Kỳ, Bồ Đào Nha) và Wikipedia tiếng Anh, cùng kiến thức chung.
Mô tả món được viết riêng cho dự án.
