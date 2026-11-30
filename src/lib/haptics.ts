/** Rung máy nếu trình duyệt hỗ trợ (Android); iOS/desktop bỏ qua êm. */
export const vibrate = (pattern: number | number[]): void => {
  try {
    navigator.vibrate?.(pattern)
  } catch {
    /* không hỗ trợ */
  }
}
