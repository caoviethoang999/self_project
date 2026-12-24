import { act, fireEvent, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import App from './App';

const wheel = () => screen.getByTestId('wheel-rotor');
const slices = () => screen.queryAllByTestId('wheel-slice');
const finishSpin = () => fireEvent.transitionEnd(wheel());

async function pickIngredient(user: ReturnType<typeof userEvent.setup>, query: string, name: string) {
  const box = screen.getByLabelText('Tìm nguyên liệu');
  await user.clear(box);
  await user.type(box, query);
  await user.click(within(screen.getByTestId('fridge-results')).getByRole('button', { name }));
  await user.clear(box);
}

beforeEach(() => {
  localStorage.clear();
  window.history.replaceState(null, '', '/roulette-recipes/');
});
afterEach(() => vi.restoreAllMocks());

describe('App', () => {
  it('lần đầu mở: có nút Quay và vòng quay tối đa 12 ô', () => {
    render(<App />);
    expect(screen.getByRole('button', { name: 'Quay' })).toBeEnabled();
    expect(slices().length).toBeGreaterThan(0);
    expect(slices().length).toBeLessThanOrEqual(12);
  });

  it('chỉ còn 1 món phù hợp → quay ra đúng món đó, kèm "Cần mua thêm"', async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.click(screen.getByRole('button', { name: 'Đồ uống' }));
    await pickIngredient(user, 'matcha', 'Bột matcha');
    expect(slices()).toHaveLength(1);

    await user.click(screen.getByRole('button', { name: 'Quay' }));
    finishSpin();
    const card = screen.getByRole('region', { name: 'Kết quả' });
    expect(within(card).getByRole('heading', { name: /Matcha latte/ })).toBeInTheDocument();
    expect(within(card).getByText('Cần mua thêm: Sữa tươi')).toBeInTheDocument();
  });

  it('bấm Quay liên tục khi đang quay → chỉ quay một lần', async () => {
    const user = userEvent.setup();
    render(<App />);
    const before = wheel().style.transform;
    await user.click(screen.getByRole('button', { name: 'Quay' }));
    const during = wheel().style.transform;
    await user.click(screen.getByRole('button', { name: 'Quay' }));
    expect(during).not.toBe(before);
    expect(wheel().style.transform).toBe(during);
    finishSpin();
    expect(screen.getAllByRole('region', { name: 'Kết quả' })).toHaveLength(1);
    expect(screen.getByText(/Đã quay gần đây \(1\)/)).toBeInTheDocument();
  });

  it('không còn món nào → gợi ý nới lọc, bấm vào thì vòng quay quay lại', async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.click(screen.getByRole('button', { name: 'Không thiếu gì' }));
    await pickIngredient(user, 'thit ga', 'Thịt gà');
    expect(slices()).toHaveLength(0);
    expect(screen.getByText(/Chưa có món nào hợp/)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Quay' })).toBeDisabled();

    await user.click(screen.getByRole('button', { name: 'Cho phép thiếu 2 nguyên liệu' }));
    expect(slices().length).toBeGreaterThan(0);
  });

  it('mở lại app → tủ lạnh vẫn giữ nguyên', async () => {
    const user = userEvent.setup();
    const { unmount } = render(<App />);
    await pickIngredient(user, 'trung', 'Trứng');
    unmount();
    render(<App />);
    const chip = within(screen.getByTestId('fridge-selected')).getByRole('button', { name: 'Trứng' });
    expect(chip).toHaveAttribute('aria-pressed', 'true');
  });

  it('nếu sự kiện kết thúc hiệu ứng không tới, kết quả vẫn hiện sau ~4 giây', () => {
    vi.useFakeTimers();
    render(<App />);
    fireEvent.click(screen.getByRole('button', { name: 'Quay' }));
    expect(screen.queryByRole('region', { name: 'Kết quả' })).toBeNull();
    act(() => vi.advanceTimersByTime(4500));
    expect(screen.getByRole('region', { name: 'Kết quả' })).toBeInTheDocument();
    vi.useRealTimers();
  });

  it('đổi bộ lọc khi đang quay → vòng quay giữ nguyên các món, kết quả là món trên vòng quay', async () => {
    const user = userEvent.setup();
    render(<App />);
    const labels = () => slices().map((s) => s.textContent);
    const before = labels();
    await user.click(screen.getByRole('button', { name: 'Quay' }));
    await user.click(screen.getByRole('button', { name: 'Đồ uống' }));
    expect(labels()).toEqual(before);
    finishSpin();
    const title = within(screen.getByRole('region', { name: 'Kết quả' })).getByRole('heading', { level: 2 }).textContent!;
    expect(before.some((l) => l!.includes(title.slice(0, 8)))).toBe(true);
  });

  it('người dùng trình đọc màn hình: không mất tiêu điểm khi quay và được báo kết quả', async () => {
    const user = userEvent.setup();
    render(<App />);
    const btn = screen.getByRole('button', { name: 'Quay' });
    await user.click(btn);
    expect(btn).not.toBeDisabled();
    expect(btn).toHaveAttribute('aria-disabled', 'true');
    expect(btn).toHaveFocus();
    finishSpin();
    const card = screen.getByRole('region', { name: 'Kết quả' });
    const title = within(card).getByRole('heading', { level: 2 });
    expect(title).toHaveFocus();
    expect(screen.getByTestId('result-announcer')).toHaveTextContent(`Kết quả: ${title.textContent}`);

    await user.click(within(card).getByRole('button', { name: 'Quay món khác' }));
    expect(screen.getByRole('button', { name: 'Quay' })).toHaveFocus();
  });

  it('quay theo loại: chọn Mexico và thịt gà → kết quả là món gà Mexico, mở lại vẫn nhớ', async () => {
    const user = userEvent.setup();
    const { unmount } = render(<App />);
    const panel = () => within(screen.getByRole('region', { name: 'Quay theo loại' }));
    await user.click(panel().getByRole('button', { name: 'Thịt gà' }));
    await user.click(panel().getByRole('button', { name: /Thêm quốc gia/ }));
    await user.click(panel().getByRole('button', { name: 'Mexico' }));
    await user.click(screen.getByRole('button', { name: 'Quay' }));
    finishSpin();
    const card = screen.getByRole('region', { name: 'Kết quả' });
    expect(within(card).getByText('Mexico')).toBeInTheDocument();
    unmount();
    render(<App />);
    expect(panel().getByRole('button', { name: 'Mexico' })).toHaveAttribute('aria-pressed', 'true');
    await user.click(panel().getByRole('button', { name: 'Bỏ chọn' }));
    expect(panel().getByRole('button', { name: 'Thịt gà' })).toHaveAttribute('aria-pressed', 'false');
  });

  it('loại món không có kết quả → gợi ý bỏ chọn nguyên liệu chính hoặc quốc gia', async () => {
    const user = userEvent.setup();
    render(<App />);
    const panel = within(screen.getByRole('region', { name: 'Quay theo loại' }));
    await user.click(panel.getByRole('button', { name: 'Món ngọt' }));
    await user.click(panel.getByRole('button', { name: 'Thịt bò' }));
    expect(slices()).toHaveLength(0);
    await user.click(screen.getByRole('button', { name: 'Bỏ chọn nguyên liệu chính' }));
    expect(slices().length).toBeGreaterThan(0);
  });

  it('trình duyệt chặn bộ nhớ → app vẫn mở được', () => {
    vi.spyOn(window, 'localStorage', 'get').mockImplementation(() => {
      throw new DOMException('blocked', 'SecurityError');
    });
    render(<App />);
    expect(screen.getByRole('button', { name: 'Quay' })).toBeInTheDocument();
  });

  it('xoá hết tủ lạnh lỡ tay → hoàn tác lấy lại đủ đồ', async () => {
    const user = userEvent.setup();
    render(<App />);
    await pickIngredient(user, 'trung', 'Trứng');
    await pickIngredient(user, 'ca chua', 'Cà chua');
    await user.click(screen.getByRole('button', { name: 'Xoá hết' }));
    const shelf = () => within(screen.getByTestId('fridge-selected'));
    expect(shelf().queryByRole('button', { name: 'Trứng' })).toBeNull();
    await user.click(screen.getByRole('button', { name: 'Hoàn tác' }));
    expect(shelf().getByRole('button', { name: 'Trứng' })).toBeInTheDocument();
    expect(shelf().getByRole('button', { name: 'Cà chua' })).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'Hoàn tác' })).toBeNull();
  });

  it('mở lại app → bấm món trong lịch sử thì xem lại được công thức, không thêm lượt quay', async () => {
    const user = userEvent.setup();
    localStorage.setItem('food-roulette:v1', JSON.stringify({ filters: { fridge: ['trung'], maxMissing: 0 }, history: [{ dishId: 'trung-chien-thit-bam', at: 1 }] }));
    render(<App />);
    await user.click(screen.getByText(/Đã quay gần đây \(1\)/));
    await user.click(screen.getByRole('button', { name: /Trứng chiên thịt/ }));
    const card = within(screen.getByRole('region', { name: 'Kết quả' }));
    expect(card.getByRole('heading', { level: 2, name: /Trứng chiên thịt/ })).toHaveFocus();
    expect(card.getByText(/^Cần mua thêm:/)).toBeInTheDocument();
    expect(screen.getByText(/Đã quay gần đây \(1\)/)).toBeInTheDocument();
  });

  it('có danh sách tên đầy đủ của các món đang bày trên vòng quay', () => {
    render(<App />);
    const names = within(screen.getByRole('list', { name: 'Món trên vòng quay', hidden: true })).getAllByRole('listitem', { hidden: true });
    expect(names).toHaveLength(slices().length);
    names.forEach((li) => expect(li.textContent).not.toContain('…'));
  });

  it('tủ lạnh trống → nói rõ "Đi chợ thêm" chưa có tác dụng; chọn đồ thì ẩn lời nhắc', async () => {
    const user = userEvent.setup();
    render(<App />);
    expect(screen.getByText(/Chỉ tính khi bạn đã chọn đồ trong tủ lạnh/)).toBeInTheDocument();
    await pickIngredient(user, 'trung', 'Trứng');
    expect(screen.queryByText(/Chỉ tính khi bạn đã chọn đồ trong tủ lạnh/)).toBeNull();
  });

  it('"Tủ lạnh nhà bạn" nằm trước "Quay theo loại"', () => {
    render(<App />);
    const fridge = screen.getByRole('region', { name: 'Tủ lạnh nhà bạn' });
    const category = screen.getByRole('region', { name: 'Quay theo loại' });
    expect(fridge.compareDocumentPosition(category) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
  });

  it('mở link riêng của một món → hiện công thức món đó, không tính là một lượt quay', () => {
    window.history.replaceState(null, '', '/roulette-recipes/?mon=pho-bo');
    render(<App />);
    expect(screen.getByRole('heading', { level: 2, name: 'Phở bò' })).toBeInTheDocument();
    expect(document.title).toBe('Phở bò | Vòng quay món ăn');
    expect(screen.queryByText(/Đã quay gần đây/)).toBeNull();
  });

  it('link món không tồn tại → app mở bình thường và báo không tìm thấy', () => {
    window.history.replaceState(null, '', '/roulette-recipes/?mon=khong-co');
    render(<App />);
    expect(screen.queryByRole('region', { name: 'Kết quả' })).toBeNull();
    expect(screen.getByText(/Không tìm thấy món trong link này/)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Quay' })).toBeEnabled();
  });

  it('quay xong thì địa chỉ là link của món; nút quay lại của trình duyệt đóng công thức', async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.click(screen.getByRole('button', { name: 'Quay' }));
    finishSpin();
    expect(window.location.search).toMatch(/^\?mon=[a-z0-9-]+$/);
    act(() => {
      window.history.replaceState(null, '', '/roulette-recipes/');
      window.dispatchEvent(new PopStateEvent('popstate'));
    });
    expect(screen.queryByRole('region', { name: 'Kết quả' })).toBeNull();
    expect(document.title).toBe('Vòng quay món ăn');
  });

  it('bấm quay lại khi đang quay → dừng quay, không hiện kết quả sau đó', async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.click(screen.getByRole('button', { name: 'Quay' }));
    act(() => void window.dispatchEvent(new PopStateEvent('popstate')));
    finishSpin();
    expect(screen.queryByRole('region', { name: 'Kết quả' })).toBeNull();
    expect(screen.getByRole('button', { name: 'Quay' })).not.toHaveAttribute('aria-disabled');
  });

  it('chọn độ khó → quay ra đúng mức, mở lại vẫn nhớ; hết món thì gợi ý bỏ độ khó', async () => {
    const user = userEvent.setup();
    const { unmount } = render(<App />);
    const level = () => within(screen.getByRole('group', { name: 'Độ khó' }));
    await user.click(level().getByRole('button', { name: 'Khó' }));
    await user.click(screen.getByRole('button', { name: 'Quay' }));
    finishSpin();
    expect(within(screen.getByRole('region', { name: 'Kết quả' })).getByText('Khó làm')).toBeInTheDocument();
    unmount();
    window.history.replaceState(null, '', '/roulette-recipes/');
    render(<App />);
    expect(level().getByRole('button', { name: 'Khó' })).toHaveAttribute('aria-pressed', 'true');
    await user.click(screen.getByRole('button', { name: '15 phút' }));
    expect(slices()).toHaveLength(0);
    await user.click(screen.getByRole('button', { name: 'Bỏ giới hạn độ khó' }));
    expect(slices().length).toBeGreaterThan(0);
  });
});
