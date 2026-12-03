/**
 * Món (ngoài "Món ăn với cơm" của Việt Nam, vốn mặc định tự nấu được) dễ nấu tại nhà.
 * Tên phải khớp chính xác — test catalog sẽ báo nếu gõ sai.
 */
export const HOME_COOK_NAMES: ReadonlySet<string> = new Set([
  // Việt — bún, phở, mì
  'Phở bò', 'Phở gà', 'Bún riêu cua', 'Bún chả Hà Nội', 'Bún thịt nướng', 'Bún bò Huế', 'Mì tôm trứng',
  'Miến gà', 'Bún măng vịt', 'Phở xào', 'Mì xào bò', 'Miến trộn', 'Hủ tiếu xào', 'Mì trộn',
  // Việt — cơm, xôi, cháo
  'Cơm chiên dương châu', 'Cơm rang dưa bò', 'Cơm gà xối mỡ', 'Xôi gấc', 'Xôi lạc', 'Xôi đỗ xanh',
  'Cháo sườn', 'Cháo vịt', 'Cháo gà', 'Cháo trắng hột vịt muối', 'Cơm nắm muối vừng', 'Cơm chiên cá mặn',
  // Việt — bánh
  'Bánh xèo', 'Bánh chưng', 'Bánh mì ốp la', 'Bánh mì chảo', 'Bánh bột chiên',
  // Việt — món mặn, lẩu
  'Nem rán', 'Gỏi cuốn', 'Bò lá lốt', 'Gà tần thuốc bắc', 'Bò kho', 'Ốc luộc', 'Hàu nướng mỡ hành',
  'Lẩu thái', 'Lẩu gà', 'Lẩu nấm', 'Lẩu bò', 'Lẩu hải sản', 'Lẩu riêu cua bắp bò', 'Lẩu ếch',
  // Việt — ăn vặt
  'Bánh tráng trộn', 'Trứng vịt lộn', 'Trứng cút lộn', 'Cút lộn xào me', 'Khoai lang nướng', 'Ngô nướng',
  'Bắp xào', 'Xoài lắc', 'Chuối nướng', 'Gỏi khô bò', 'Khô gà lá chanh', 'Chân gà sả tắc', 'Nem chua rán',
  // Việt — chè, tráng miệng
  'Chè ba màu', 'Chè đậu đen', 'Chè bưởi', 'Chè thái', 'Chè trôi nước', 'Chè chuối', 'Chè bắp', 'Bánh flan',
  'Rau câu dừa', 'Sữa chua nếp cẩm', 'Chè đậu xanh', 'Chè bà ba', 'Chè thập cẩm', 'Chè hoa quả', 'Hoa quả dầm',
  'Chè khoai môn', 'Chè mít', 'Chè sắn', 'Chè đậu đỏ', 'Chè khoai dẻo', 'Chè hạt sen', 'Chè xoài',
  'Chè trân châu', 'Sương sáo', 'Chuối chiên', 'Bánh chuối nướng',
  // Việt — đồ uống
  'Cà phê sữa đá', 'Bạc xỉu', 'Trà đá', 'Trà chanh', 'Nước chè xanh', 'Sinh tố bơ', 'Sữa đậu nành',
  'Rau má đậu xanh', 'Trà tắc', 'Nước chanh dây', 'Sữa bắp', 'Cà phê trứng', 'Cà phê muối Huế', 'Đá me',
  'Nước sắn dây', 'Chanh muối', 'Cà phê đen đá',
  // Thế giới
  'Tokbokki', 'Kimbap', 'Bibimbap', 'Canh kim chi', 'Canh rong biển', 'Kim chi',
  'Bulgogi', 'Lẩu kim chi', 'Kimbap chiên', 'Doenjang-jjigae',
  'Cơm cà ri Nhật', 'Gyudon', 'Onigiri', 'Súp miso', 'Tonkatsu',
  'Katsudon', 'Sủi cảo', 'Đậu phụ Ma Bà', 'Gà Kung Pao', 'Xá xíu',
  'Lu Rou Fan', 'Sữa tươi trân châu đường đen', 'Pad Thái', 'Súp Tom Yum', 'Cà ri xanh Thái',
  'Cà ri đỏ Thái', 'Pad Kra Pao', 'Cơm chiên dứa', 'Som Tam', 'Xôi xoài',
  'Trà sữa Thái', 'Butter Chicken', 'Dal', 'Cơm gà Hải Nam', 'Nasi Goreng',
  'Mi Goreng', 'Gà Adobo', 'Mì Ý sốt bò bằm', 'Mì Ý Carbonara', 'Bánh crêpe',
  'Bò bít tết khoai tây chiên', 'Salad Hy Lạp', 'Salad Nga', 'Pancake', 'Khoai tây chiên',
  'Hot dog', 'Hamburger', 'Bánh Taco', 'Bánh Quesadilla', 'Bánh Nachos',
  'Bánh Brownie', 'Mac and cheese', 'Bánh Tiramisu', 'Borscht', 'Súp hành Pháp',
  // Thế giới — châu Á (đợt Wikipedia)
  'Japchae', 'Ojingeo-bokkeum', 'Sogogi-muguk', 'Tteokguk',
  'Gochujang Bulgogi', 'Yakisoba', 'Omurice', 'Há cảo Nhật Gyoza',
  'Karaage', 'Chawanmushi', 'Yakiniku', 'Napolitan', 'Kakigori',
  'Kiến leo cây', 'Thịt heo xào ớt xanh', 'Gà xì dầu Quảng Đông', 'Gà sốt chanh Hồng Kông', 'Thịt xào ớt Hồ Nam',
  'Bò xào hành tây Sơn Đông', 'Địa tam tiên', 'Súp chua cay Tứ Xuyên', 'Thịt xé sợi tương Bắc Kinh',
  'Kaeng Kari', 'Khai Yat Sai', 'Cháo Jok Thái', 'Khanom Pang Na Mu',
  'Trứng bác Ấn Độ Egg Bhurji', 'Gà ớt Ấn-Hoa Chilli Chicken', 'Paratha', 'Mie Ayam',
  'Ayam Bakar', 'Tempeh chiên', 'Turon', 'Bistek Tagalog',
  'Afritada',
  // Thế giới — châu Âu, châu Mỹ (đợt Wikipedia)
  'Mì Penne Arrabbiata', 'Mì Fettuccine Alfredo', 'Calamari Fritti', 'Crostini',
  'Huevos Rotos', 'Patatas Alioli', 'Currywurst',
  'Kartoffelpuffer', 'Frikadelle', 'Bangers and Mash',
  'Fish Fingers', 'Avgolemono', 'Tzatziki',
  'Golubtsy', 'Gà Kiev', 'Çılbır', 'Köfte', 'Bánh Madeleine',
  'Galette', 'Trứng Benedict', 'Phô mai que chiên', 'Onion Rings',
  'Deviled Eggs', 'Gà rán và bánh tổ ong', 'Chilaquiles', 'Chaufa',
  'Revuelto Gramajo', 'Bife a Cavalo',
])
