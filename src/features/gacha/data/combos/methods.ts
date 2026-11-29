/** Cách chế biến: tên món và mô tả được ghép từ tên nguyên liệu. */
export interface Method {
  name: (ing: string) => string
  desc: (ing: string) => string
}

const lower = (s: string) => s.charAt(0).toLocaleLowerCase('vi') + s.slice(1)

export const METHODS = {
  xao: { name: (i) => `${i} xào`, desc: (i) => `${i} xào lửa lớn, nêm vừa ăn, giữ độ giòn ngọt.` },
  xaoToi: { name: (i) => `${i} xào tỏi`, desc: (i) => `${i} xào nhanh với tỏi phi thơm lừng, xanh giòn đưa cơm.` },
  xaoSaOt: { name: (i) => `${i} xào sả ớt`, desc: (i) => `${i} xào sả ớt cay thơm, nước sốt sệt chan cơm.` },
  xaoLan: { name: (i) => `${i} xào lăn`, desc: (i) => `${i} xào lăn cà ri, nước cốt dừa béo thơm.` },
  xaoGung: { name: (i) => `${i} xào gừng`, desc: (i) => `${i} xào gừng non thơm ấm, khử mùi, đậm vị.` },
  xaoTrung: { name: (i) => `${i} xào trứng`, desc: (i) => `${i} xào trứng mềm, món nhà làm đơn giản mà ngon.` },
  luoc: { name: (i) => `${i} luộc`, desc: (i) => `${i} luộc vừa chín tới, chấm nước mắm tỏi ớt hoặc kho quẹt.` },
  hap: { name: (i) => `${i} hấp`, desc: (i) => `${i} hấp giữ trọn vị ngọt tự nhiên, chấm muối tiêu chanh.` },
  hapGung: { name: (i) => `${i} hấp gừng`, desc: (i) => `${i} hấp gừng hành, thơm ấm, chấm nước mắm gừng.` },
  hapSa: { name: (i) => `${i} hấp sả`, desc: (i) => `${i} hấp sả lá chanh thơm nức, nước hấp ngọt lịm.` },
  hapBia: { name: (i) => `${i} hấp bia`, desc: (i) => `${i} hấp bia và sả, ngọt thịt, chấm muối tiêu chanh.` },
  chien: { name: (i) => `${i} chiên`, desc: (i) => `${i} chiên vàng hai mặt, chấm nước mắm tỏi ớt.` },
  chienGion: { name: (i) => `${i} chiên giòn`, desc: (i) => `${i} chiên giòn rụm, vàng ươm, ăn nóng mới ngon.` },
  chienMuoi: { name: (i) => `${i} chiên muối`, desc: (i) => `${i} ướp muối sả ớt rồi chiên vàng giòn, mặn mà thơm lừng.` },
  chienNuocMam: { name: (i) => `${i} chiên nước mắm`, desc: (i) => `${i} chiên giòn rồi áo nước mắm tỏi mặn ngọt, thơm lừng.` },
  chienSa: { name: (i) => `${i} chiên sả`, desc: (i) => `${i} chiên cùng sả băm vàng giòn, thơm nồng.` },
  rangMuoi: { name: (i) => `${i} rang muối`, desc: (i) => `${i} rang muối ớt tỏi phi, mặn mặn cay cay khó cưỡng.` },
  rim: { name: (i) => `${i} rim`, desc: (i) => `${i} rim nước mắm đường sánh kẹo, mặn ngọt đậm đà.` },
  khoTieu: { name: (i) => `${i} kho tiêu`, desc: (i) => `${i} kho tiêu cay nồng, nước kho sánh, ăn với cơm nóng.` },
  khoTo: { name: (i) => `${i} kho tộ`, desc: (i) => `${i} kho trong tộ đất, nước màu cánh gián, đậm đà đưa cơm.` },
  khoGung: { name: (i) => `${i} kho gừng`, desc: (i) => `${i} kho gừng ấm bụng, thịt săn thấm vị.` },
  nuong: { name: (i) => `${i} nướng`, desc: (i) => `${i} ướp sả ớt nướng than hoa, thơm nức mũi.` },
  sotCaChua: { name: (i) => `${i} sốt cà chua`, desc: (i) => `${i} sốt cà chua sánh đỏ, chua ngọt đưa cơm.` },
  nhoiThit: { name: (i) => `${i} nhồi thịt`, desc: (i) => `${i} nhồi thịt băm mộc nhĩ, hấp hoặc rán rồi sốt.` },
  canhThitBam: { name: (i) => `Canh ${lower(i)} thịt băm`, desc: (i) => `Canh ${lower(i)} nấu thịt băm ngọt nước, thanh mát.` },
  canhTom: { name: (i) => `Canh ${lower(i)} nấu tôm`, desc: (i) => `Canh ${lower(i)} nấu tôm tươi hoặc tôm khô, ngọt dịu.` },
  canhChua: { name: (i) => `Canh chua ${lower(i)}`, desc: (i) => `Canh chua ${lower(i)} với me, dứa, cà chua, bạc hà, giá.` },
} satisfies Record<string, Method>

export type MethodKey = keyof typeof METHODS
