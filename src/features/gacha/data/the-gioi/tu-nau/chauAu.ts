import { defineForeign } from '@/features/gacha/data/the-gioi/define'

/** Món châu Âu hiếm quán bán ở Việt Nam nhưng dễ tự nấu ở nhà. */
export const TU_NAU_CHAU_AU = [
  ...defineForeign(
    'phap',
    [
      ['Trứng tráng kiểu Pháp Omelette', '🍳', 'mon-com', 'hiem', 'Trứng tráng bơ mềm mượt cuộn tròn, bên trong còn ẩm, rắc lá hẹ.'],
      ['Rau củ hầm Ratatouille', '🍆', 'mon-com', 'su-thi', 'Cà tím, bí ngòi, ớt chuông, cà chua hầm dầu ô liu và thảo mộc.'],
      ['Súp bí đỏ kem', '🎃', 'mon-com', 'hiem', 'Bí đỏ xay mịn nấu với kem tươi và bơ, ăn kèm bánh mì nướng.'],
      ['Bánh mì nướng Croque Monsieur', '🥪', 'banh', 'hiem', 'Bánh mì kẹp jambon và phô mai, phủ sốt kem nướng vàng.'],
      ['Khoai tây đút lò Gratin', '🥔', 'mon-com', 'su-thi', 'Khoai tây thái lát nướng với kem và phô mai, mặt vàng giòn.'],
    ],
    true,
  ),
  ...defineForeign(
    'y',
    [
      ['Mì Ý tỏi ớt Aglio e Olio', '🧄', 'mi-y', 'hiem', 'Mì Ý xào dầu ô liu, tỏi phi, ớt khô — đơn giản mà cuốn.'],
      ['Mì Ý sốt Pesto', '🌿', 'mi-y', 'hiem', 'Mì trộn sốt húng quế xay với hạt thông, tỏi, phô mai.'],
      ['Bánh mì nướng Bruschetta', '🍅', 'an-vat', 'hiem', 'Bánh mì nướng giòn phủ cà chua, tỏi, húng quế, dầu ô liu.'],
      ['Trứng nướng Frittata', '🍳', 'mon-com', 'hiem', 'Trứng chiên dày với rau củ, phô mai, nướng phồng trong chảo.'],
      ['Súp rau củ Minestrone', '🥣', 'mon-com', 'su-thi', 'Súp cà chua nhiều rau củ, đậu và nui nhỏ.'],
      ['Thạch kem Panna Cotta', '🍮', 'trang-mieng', 'hiem', 'Kem tươi đông mềm rung rinh, rưới sốt dâu tây.'],
    ],
    true,
  ),
  ...defineForeign(
    'tay-ban-nha',
    [
      ['Trứng khoai tây Tortilla', '🥔', 'mon-com', 'su-thi', 'Bánh trứng dày nhân khoai tây hành tây chiên mềm.'],
      ['Tôm tỏi Gambas al Ajillo', '🦐', 'mon-man', 'su-thi', 'Tôm chiên trong dầu ô liu tỏi ớt sôi lục bục, chấm bánh mì.'],
      ['Súp lạnh Gazpacho', '🍅', 'mon-com', 'su-thi', 'Súp cà chua, dưa leo, ớt chuông xay uống lạnh mùa hè.'],
    ],
    true,
  ),
  ...defineForeign(
    'duc',
    [
      ['Thịt chiên xù Schnitzel', '🥩', 'mon-com', 'hiem', 'Thịt heo dần mỏng tẩm bột chiên giòn, vắt chanh.'],
      ['Salad khoai tây Đức', '🥔', 'an-vat', 'hiem', 'Khoai tây luộc trộn giấm, hành, thịt xông khói giòn.'],
    ],
    true,
  ),
  ...defineForeign(
    'anh',
    [
      ['Bánh khoai tây thịt băm Shepherd’s Pie', '🥧', 'mon-com', 'su-thi', 'Thịt băm sốt rau củ phủ khoai tây nghiền nướng vàng.'],
      ['Đậu sốt cà chua trên bánh mì', '🫘', 'an-vat', 'hiem', 'Đậu trắng sốt cà chua rưới lên bánh mì nướng bơ — "beans on toast".'],
      ['Bánh Scone', '🧁', 'trang-mieng', 'hiem', 'Bánh nướng xốp ăn với mứt dâu và kem đặc, kèm trà chiều.'],
    ],
    true,
  ),
  ...defineForeign(
    'nga',
    [
      ['Bò Stroganoff', '🍄', 'mon-com', 'hiem', 'Bò xào nấm và hành trong sốt kem chua, ăn với cơm hoặc mì.'],
      ['Bánh phô mai chiên Syrniki', '🥞', 'trang-mieng', 'su-thi', 'Bánh chiên từ phô mai tươi, ăn với kem chua và mứt.'],
    ],
    true,
  ),
  ...defineForeign(
    'tho-nhi-ky',
    [
      ['Trứng cà chua Menemen', '🍳', 'mon-com', 'hiem', 'Trứng đảo mềm với cà chua, ớt xanh, hành — bữa sáng Thổ Nhĩ Kỳ.'],
      ['Súp đậu lăng Mercimek', '🥣', 'mon-com', 'su-thi', 'Súp đậu lăng đỏ xay mịn, vắt chanh, rắc ớt bột.'],
    ],
    true,
  ),
  ...defineForeign(
    'phap',
    [
      ['Súp kem nấm', '🍄', 'mon-com', 'hiem', 'Nấm xay nấu với kem tươi và bơ, sánh mịn, ăn với bánh mì nướng.'],
      ['Gà nướng thảo mộc', '🐓', 'mon-man', 'hiem', 'Gà nguyên con nướng bơ tỏi, hương thảo, cỏ xạ hương, chanh.'],
      ['Cá hồi sốt bơ chanh', '🐟', 'mon-com', 'hiem', 'Cá hồi áp chảo da giòn rưới sốt bơ chanh và lá hẹ.'],
    ],
    true,
  ),
  ...defineForeign(
    'y',
    [
      ['Mì Ý sốt cà chua húng quế', '🍅', 'mi-y', 'thuong', 'Spaghetti sốt cà chua tươi, tỏi, húng quế — đơn giản mà ngon.'],
      ['Salad Caprese', '🍅', 'an-vat', 'hiem', 'Cà chua, phô mai mozzarella, húng quế, dầu ô liu, giấm balsamic.'],
    ],
    true,
  ),
]
