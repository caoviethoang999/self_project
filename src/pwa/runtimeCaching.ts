import type { RuntimeCaching } from 'workbox-build';

/**
 * Ảnh món hotlink từ trang công thức. <img> không CORS nên phản hồi là opaque (status 0):
 * - StaleWhileRevalidate để một lỗi CDN đã lỡ cache được thay ở lần mở sau;
 * - purgeOnQuotaError vì Chromium tính mỗi phản hồi opaque ~7 MB quota.
 */
export const IMAGE_CACHE: RuntimeCaching = {
  urlPattern: ({ request }) => request.destination === 'image',
  handler: 'StaleWhileRevalidate',
  options: {
    cacheName: 'dish-images',
    expiration: { maxEntries: 120, maxAgeSeconds: 60 * 60 * 24 * 30, purgeOnQuotaError: true },
    cacheableResponse: { statuses: [0, 200] },
  },
};
