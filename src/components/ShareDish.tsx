import { useState } from 'react';
import { dishUrl } from '../logic/dishLink';

type Status = 'idle' | 'copied' | 'manual';

/** Gửi link riêng của món: bảng chia sẻ của máy, không có thì chép link. */
export function ShareDish({ id, name }: { id: string; name: string }) {
  const [status, setStatus] = useState<Status>('idle');
  const url = dishUrl(id);

  const send = async () => {
    if (typeof navigator.share === 'function') {
      try {
        await navigator.share({ title: name, url });
        return;
      } catch (e) {
        // Người dùng tự đóng bảng chia sẻ: không làm gì thêm.
        if (e instanceof DOMException && e.name === 'AbortError') return;
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      setStatus('copied');
    } catch {
      setStatus('manual');
    }
  };

  return (
    <>
      <button type="button" className="btn-secondary" onClick={send}>
        Gửi món này
      </button>
      <p className="share-status" role="status">
        {status === 'copied' && 'Đã chép link món này.'}
        {status === 'manual' && (
          <>
            Không chép được tự động. Bạn chép link này nhé: <span className="share-url">{url}</span>
          </>
        )}
      </p>
    </>
  );
}
