import { defineForeign } from '@/features/gacha/data/the-gioi/define'

/** Món châu Á hiếm quán bán ở Việt Nam nhưng dễ tự nấu ở nhà. */
export const TU_NAU_CHAU_A = [
  ...defineForeign(
    'han-quoc',
    [
      ['Trứng hấp Gyeran-jjim', '🥚', 'mon-com', 'hiem', 'Trứng hấp phồng như mây trong nồi đất, mềm mịn, rắc hành lá.'],
      ['Trứng cuộn Gyeran-mari', '🍳', 'mon-com', 'hiem', 'Trứng tráng cuộn nhiều lớp với cà rốt, hành, cắt khoanh đẹp mắt.'],
      ['Cơm chiên kim chi', '🍳', 'com-chao', 'hiem', 'Cơm nguội chiên kim chi chua cay, thịt ba chỉ, trứng ốp lòng đào.'],
      ['Bánh kim chi Kimchijeon', '🥞', 'banh', 'hiem', 'Bánh chiên giòn từ kim chi cắt nhỏ, bột mì — cách xử lý kim chi chua.'],
      ['Cháo bí đỏ Hobakjuk', '🎃', 'com-chao', 'su-thi', 'Cháo bí đỏ ngọt dịu sánh mịn với viên bột nếp.'],
      ['Thịt bò kho xì dầu Jangjorim', '🥩', 'mon-com', 'su-thi', 'Thịt bò và trứng cút kho xì dầu, để tủ lạnh ăn cả tuần.'],
    ],
    true,
  ),
  ...defineForeign(
    'nhat-ban',
    [
      ['Cơm gà trứng Oyakodon', '🍳', 'com-chao', 'hiem', 'Gà và trứng nấu nước dashi xì dầu ngọt, rưới lên bát cơm nóng.'],
      ['Trứng cuộn Tamagoyaki', '🍳', 'mon-com', 'hiem', 'Trứng cuộn ngọt nhẹ kiểu Nhật, cắt khúc vàng óng — món hộp cơm bento.'],
      ['Cơm trứng sống Tamago kake gohan', '🥚', 'com-chao', 'su-thi', 'Cơm nóng đập trứng gà, rưới xì dầu — bữa sáng 1 phút của người Nhật.'],
      ['Gà sốt Teriyaki', '🍗', 'mon-com', 'hiem', 'Đùi gà áp chảo da giòn, sốt teriyaki ngọt mặn bóng bẩy.'],
      ['Thịt heo xào gừng Shogayaki', '🫚', 'mon-com', 'hiem', 'Thịt heo thái mỏng xào sốt gừng xì dầu, ăn với bắp cải bào.'],
      ['Khoai tây hầm thịt Nikujaga', '🥔', 'mon-com', 'su-thi', 'Khoai tây, cà rốt, thịt bò hầm ngọt dịu — "món mẹ nấu" của Nhật.'],
      ['Canh thịt heo Tonjiru', '🍲', 'mon-com', 'su-thi', 'Canh miso nhiều rau củ và thịt heo, ấm bụng ngày lạnh.'],
      ['Cá hồi nướng muối Shioyaki', '🐟', 'mon-com', 'hiem', 'Cá hồi rắc muối nướng giòn da, ăn với cơm và súp miso.'],
    ],
    true,
  ),
  ...defineForeign(
    'trung-quoc',
    [
      ['Khoai tây sợi xào chua cay', '🥔', 'mon-com', 'hiem', 'Khoai tây thái sợi xào giấm và ớt khô, giòn sần sật.'],
      ['Cà tím xào Tứ Xuyên', '🍆', 'mon-com', 'hiem', 'Cà tím mềm xào sốt "ngư hương" chua ngọt cay, thịt băm.'],
      ['Dưa leo đập tỏi', '🥒', 'an-vat', 'hiem', 'Dưa leo đập dập trộn tỏi, giấm, dầu mè — món nguội giòn mát.'],
      ['Trứng trà', '🥚', 'an-vat', 'su-thi', 'Trứng luộc đập nứt vỏ ngâm trà và ngũ vị, vân đá cẩm thạch.'],
      ['Cháo trứng bắc thảo thịt nạc', '🥣', 'com-chao', 'hiem', 'Cháo nhừ mịn với trứng bắc thảo và thịt nạc băm — món Quảng Đông.'],
    ],
    true,
  ),
  ...defineForeign(
    'thai-lan',
    [
      ['Trứng chiên Thái Khai Jiao', '🍳', 'mon-com', 'hiem', 'Trứng đánh bông chiên ngập dầu, phồng giòn viền, chấm tương ớt.'],
      ['Canh gà cốt dừa Tom Kha Gai', '🥥', 'mon-com', 'hiem', 'Gà nấu nước cốt dừa với riềng, sả, lá chanh — chua béo hài hòa.'],
      ['Gà xào hạt điều Thái', '🥜', 'mon-com', 'hiem', 'Gà xào hạt điều, ớt khô, hành tây sốt ngọt mặn.'],
    ],
    true,
  ),
  ...defineForeign(
    'an-do',
    [
      ['Cà ri đậu gà Chana Masala', '🫘', 'mon-com', 'hiem', 'Đậu gà hầm sốt cà chua hành và gia vị garam masala.'],
      ['Khoai tây súp lơ Aloo Gobi', '🥔', 'mon-com', 'hiem', 'Khoai tây và súp lơ xào nghệ, thì là, gừng — món chay đậm vị.'],
      ['Cà ri trứng', '🥚', 'mon-com', 'hiem', 'Trứng luộc rán sơ trong sốt cà ri cà chua hành cay nồng.'],
      ['Cơm thì là Jeera Rice', '🍚', 'com-chao', 'su-thi', 'Cơm gạo basmati xào hạt thì là và bơ ghee thơm lừng.'],
    ],
    true,
  ),
  ...defineForeign(
    'indonesia',
    [['Trứng sốt ớt Telur Balado', '🌶️', 'mon-com', 'su-thi', 'Trứng luộc chiên sơ phủ sốt ớt cà chua sambal cay ngọt.']],
    true,
  ),
  ...defineForeign(
    'philippines',
    [
      ['Mì xào Pancit', '🍝', 'bun-pho', 'su-thi', 'Bún gạo xào rau củ, thịt gà, xì dầu — món mừng sinh nhật sống lâu.'],
      ['Cháo gà gừng Arroz Caldo', '🥣', 'com-chao', 'su-thi', 'Cháo gà nấu gừng nhiều, tỏi phi, trứng luộc — ấm bụng ngày mưa.'],
    ],
    true,
  ),
  ...defineForeign(
    'han-quoc',
    [
      ['Mì gói Hàn Quốc nấu trứng', '🍜', 'bun-pho', 'thuong', 'Mì gói cay Hàn nấu với trứng, phô mai lát, hành lá — ăn với kim chi.'],
      ['Cơm cuộn rong biển tam giác', '🍙', 'com-chao', 'thuong', 'Cơm nắm bọc rong biển nhân cá ngừ mayonnaise, gói mang đi.'],
      ['Giá đỗ trộn Kongnamul', '🌱', 'mon-com', 'thuong', 'Giá đỗ tương chần trộn dầu mè, tỏi, hành — món ăn kèm quen thuộc.'],
      ['Kim chi củ cải Kkakdugi', '🥬', 'mon-com', 'hiem', 'Củ cải cắt hạt lựu muối ớt giòn chua cay, ăn với canh xương bò.'],    ],
    true,
  ),
  ...defineForeign(
    'nhat-ban',
    [
      ['Cơm chiên Nhật Yakimeshi', '🍳', 'com-chao', 'thuong', 'Cơm chiên trứng, hành, thịt, nêm xì dầu nhẹ, tơi từng hạt.'],
      ['Đậu phụ lạnh Hiyayakko', '⬜', 'mon-com', 'hiem', 'Đậu phụ non lạnh rưới xì dầu, gừng bào, hành lá, cá bào.'],
    ],
    true,
  ),
]
