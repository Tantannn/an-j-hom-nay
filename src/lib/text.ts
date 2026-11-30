/** Bỏ dấu tiếng Việt và chuyển thành slug an toàn cho id/URL. */
export function slugify(input: string): string {
  return input
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'D')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

const fold = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/gi, 'd').toLowerCase()

/** Tìm không phân biệt hoa thường và dấu ("pho" khớp "Phở"). Chuỗi rỗng khớp tất cả. */
export const matchesQuery = (text: string, query: string): boolean => fold(text).includes(fold(query.trim()))
