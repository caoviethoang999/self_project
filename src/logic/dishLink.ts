const PARAM = 'mon';
const home = () => import.meta.env.BASE_URL;

/** Id món trong địa chỉ hiện tại, hoặc null nếu địa chỉ không trỏ tới món nào. */
export const dishIdFromUrl = (): string | null => new URLSearchParams(window.location.search).get(PARAM);

export const dishUrl = (id: string): string => new URL(`${home()}?${PARAM}=${encodeURIComponent(id)}`, window.location.origin).href;

/** Ghi món vào địa chỉ, để nút quay lại của trình duyệt đóng được công thức. */
export function pushDish(id: string): void {
  if (dishIdFromUrl() !== id) window.history.pushState(null, '', dishUrl(id));
}

export const clearDish = (): void => window.history.replaceState(null, '', home());
