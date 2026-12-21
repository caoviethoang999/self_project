import { describe, expect, it } from 'vitest';
import { IMAGE_CACHE } from './runtimeCaching';

describe('cache ảnh món (service worker)', () => {
  it('ảnh lỗi đã cache tự lành ở lần mở sau: StaleWhileRevalidate, không phải CacheFirst', () => {
    expect(IMAGE_CACHE.handler).toBe('StaleWhileRevalidate');
  });

  it('phản hồi opaque chiếm quota lớn → tự xoá cache khi hết quota', () => {
    expect(IMAGE_CACHE.options?.expiration?.purgeOnQuotaError).toBe(true);
  });

  it('giới hạn số ảnh và thời hạn', () => {
    expect(IMAGE_CACHE.options?.expiration?.maxEntries).toBeLessThanOrEqual(200);
    expect(IMAGE_CACHE.options?.expiration?.maxAgeSeconds).toBeGreaterThan(0);
  });
});
