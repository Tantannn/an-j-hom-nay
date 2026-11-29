import { generateCombos, type Ingredient } from './generate'
import { METHODS, type MethodKey } from './methods'

type Row = Ingredient<MethodKey>

/** Rau củ: mỗi loại chỉ đi với cách nấu hợp lý (không có "ếch luộc"). */
const RAU: Row[] = [
  { name: 'Rau muống', emoji: '🥬', methods: ['xaoToi', 'luoc'] },
  { name: 'Rau lang', emoji: '🍃', methods: ['xaoToi', 'luoc'] },
  { name: 'Cải ngọt', emoji: '🥬', methods: ['xaoToi', 'luoc', 'canhTom'] },
  { name: 'Cải thảo', emoji: '🥬', methods: ['xaoToi', 'luoc'] },
  { name: 'Bắp cải', emoji: '🥬', methods: ['xaoToi', 'luoc'] },
  { name: 'Su su', emoji: '🥒', methods: ['xaoToi', 'luoc'] },
  { name: 'Bông cải xanh', emoji: '🥦', methods: ['xaoToi', 'luoc'] },
  { name: 'Cải bó xôi', emoji: '🥬', methods: ['xaoToi', 'canhThitBam'] },
  { name: 'Xà lách xoong', emoji: '🌿', methods: ['xaoToi', 'canhThitBam'] },
  { name: 'Đậu que', emoji: '🫛', methods: ['xaoToi'] },
  { name: 'Đậu bắp', emoji: '🫛', methods: ['luoc', 'xaoToi'] },
  { name: 'Bông hẹ', emoji: '🌱', methods: ['xaoToi'] },
  { name: 'Ngồng tỏi', emoji: '🧄', methods: ['xao'] },
  { name: 'Giá đỗ', emoji: '🌱', methods: ['xao'] },
  { name: 'Nấm', emoji: '🍄', methods: ['xaoToi'] },
  { name: 'Bầu', emoji: '🥒', methods: ['luoc', 'xaoTrung', 'canhTom'] },
  { name: 'Mướp', emoji: '🥒', methods: ['xaoToi', 'canhTom'] },
  { name: 'Mướp đắng', emoji: '🥒', methods: ['xaoTrung', 'nhoiThit'] },
  { name: 'Bí đao', emoji: '🍈', methods: ['canhThitBam', 'canhTom'] },
  { name: 'Rau dền', emoji: '🌿', methods: ['luoc', 'canhTom'] },
  { name: 'Rau ngót', emoji: '🌿', methods: ['canhThitBam'] },
  { name: 'Mồng tơi', emoji: '🌿', methods: ['canhTom'] },
  { name: 'Củ cải', emoji: '🥕', methods: ['canhThitBam'] },
  { name: 'Đu đủ', emoji: '🥭', methods: ['canhThitBam'] },
  { name: 'Cà chua', emoji: '🍅', methods: ['nhoiThit'] },
  { name: 'Khoai tây', emoji: '🥔', methods: ['xao'] },
  { name: 'Cà tím', emoji: '🍆', methods: ['xaoToi'] },
  { name: 'Bí ngòi', emoji: '🥒', methods: ['xaoToi'] },
  { name: 'Cải làn', emoji: '🥬', methods: ['xaoToi'] },
  { name: 'Măng tây', emoji: '🌱', methods: ['xaoToi'] },
  { name: 'Ớt chuông', emoji: '🫑', methods: ['nhoiThit'] },
]

const THIT: Row[] = [
  { name: 'Thịt ba chỉ', emoji: '🥓', methods: ['chienMuoi', 'nuong', 'rim'] },
  { name: 'Sườn', emoji: '🍖', methods: ['nuong'] },
  { name: 'Bò', emoji: '🥩', methods: ['xaoSaOt', 'nuong'] },
  { name: 'Thịt heo', emoji: '🐷', methods: ['xaoSaOt'] },
  { name: 'Chân gà', emoji: '🐔', methods: ['chienNuocMam'] },
  { name: 'Gà', emoji: '🐔', methods: ['chienMuoi', 'rangMuoi', 'xaoSaOt', 'xaoGung', 'khoGung', 'hapSa', 'nuong'] },
  { name: 'Vịt', emoji: '🦆', methods: ['luoc', 'xaoGung', 'khoGung', 'nuong'] },
  { name: 'Ếch', emoji: '🐸', methods: ['chienMuoi', 'chienGion', 'xaoSaOt'] },
  { name: 'Lươn', emoji: '🐍', methods: ['xaoLan', 'xaoSaOt', 'nuong'], rarity: 'hiem' },
  { name: 'Trứng', emoji: '🥚', methods: ['luoc', 'hap'] },
  { name: 'Đậu phụ', emoji: '🟨', methods: ['chienSa'] },
]

const HAI_SAN: Row[] = [
  { name: 'Cá lóc', emoji: '🐟', methods: ['chienMuoi', 'khoTo', 'hap', 'nuong', 'canhChua'] },
  { name: 'Cá diêu hồng', emoji: '🐟', methods: ['hap', 'sotCaChua', 'chienGion'] },
  { name: 'Cá nục', emoji: '🐟', methods: ['khoTieu', 'sotCaChua', 'chien'] },
  { name: 'Cá ngừ', emoji: '🐟', methods: ['khoTieu', 'sotCaChua'] },
  { name: 'Cá thu', emoji: '🐟', methods: ['sotCaChua', 'chien'] },
  { name: 'Cá cơm', emoji: '🐟', methods: ['khoTieu', 'chienGion'] },
  { name: 'Cá basa', emoji: '🐟', methods: ['khoTo'] },
  { name: 'Cá hú', emoji: '🐟', methods: ['khoTo', 'canhChua'] },
  { name: 'Cá kèo', emoji: '🐟', methods: ['nuong'], region: 'nam' },
  { name: 'Cá trê', emoji: '🐟', methods: ['chien', 'nuong'] },
  { name: 'Cá rô', emoji: '🐟', methods: ['chien', 'khoTo'] },
  { name: 'Cá chim', emoji: '🐟', methods: ['chien'] },
  { name: 'Chả cá', emoji: '🍥', methods: ['sotCaChua', 'chien'] },
  { name: 'Tôm', emoji: '🦐', methods: ['luoc', 'rim', 'rangMuoi', 'hapBia', 'nuong'] },
  { name: 'Mực', emoji: '🦑', methods: ['hapGung', 'nuong', 'nhoiThit'] },
  { name: 'Nghêu', emoji: '🐚', methods: ['hapSa'] },
  { name: 'Bạch tuộc', emoji: '🐙', methods: ['nuong', 'xaoSaOt'] },
  { name: 'Sò điệp', emoji: '🐚', methods: ['nuong'] },
  { name: 'Cá chép', emoji: '🐟', methods: ['hapGung'] },
  { name: 'Cá saba', emoji: '🐟', methods: ['sotCaChua', 'nuong'] },
  { name: 'Ốc', emoji: '🐌', methods: ['xaoSaOt'] },
  { name: 'Cua', emoji: '🦀', methods: ['hap', 'rangMuoi'], rarity: 'hiem' },
  { name: 'Ghẹ', emoji: '🦀', methods: ['hap', 'rangMuoi'], rarity: 'hiem' },
]

export const COMBO_FOODS = generateCombos('mon-com', [...RAU, ...THIT, ...HAI_SAN], METHODS)
