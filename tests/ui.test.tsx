import { fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import axe from 'axe-core';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { App } from '../src/app/App';

function mockMatchMedia(matchesDesktop = true) {
  Object.defineProperty(window, 'matchMedia', {
    writable: true,
    value: vi.fn().mockImplementation((query: string) => ({
      matches: query.includes('min-width') ? matchesDesktop : false,
      media: query,
      onchange: null,
      addListener: vi.fn(),
      removeListener: vi.fn(),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
    })),
  });
}

describe('SPK2519 Showcase v3.2 UI, Native Gestures, Back-Button Stack & Accessibility', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
    window.history.replaceState(null, '', '#/overview');
    mockMatchMedia(true);
  });

  it('renders Light-Mode Overview with interactive 12-project matrix, dark footer v3.0, and passes axe-core', async () => {
    const user = userEvent.setup();
    const { container } = render(<App />);
    expect(screen.getByText(/REPOSITORIES/)).toBeInTheDocument();
    expect(screen.getAllByText('โรงเรียนส้มป่อยพิทยาคม').length).toBeGreaterThan(0);
    expect(screen.getByText(/SPK2519 SHOWCASE · V3\.0/)).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: /โหมดมืด/ })).not.toBeInTheDocument();

    const matrix = screen.getByRole('group', { name: 'แผนผังคลังโปรเจกต์ทั้ง 12 ชิ้น' });
    const tiles = within(matrix).getAllByRole('button');
    expect(tiles).toHaveLength(12);

    const results = await axe.run(container);
    const seriousOrCritical = results.violations.filter(
      (v) => v.impact === 'serious' || v.impact === 'critical',
    );
    expect(seriousOrCritical).toEqual([]);

    await user.click(within(matrix).getByRole('button', { name: /pratan/i }));
    await waitFor(() => {
      expect(window.location.hash).toContain('#/repo/pratan');
    });
  });

  it('supports mobile brand bar, drawer with exit animation, sub-page pills, and BottomSheet drag up/down + Back-button close', async () => {
    const user = userEvent.setup();
    mockMatchMedia(false);
    const { unmount: unmountOverview } = render(<App />);

    expect(screen.getByText('SPK2519 Showcase')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'ค้นหา' })).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'เปิดเมนูโปรเจกต์' }));
    const drawer = screen.getByRole('dialog', { name: 'เมนูโปรเจกต์' });
    expect(drawer).toBeInTheDocument();
    await user.click(within(drawer).getByRole('button', { name: 'ปิดเมนู' }));
    await waitFor(() => {
      expect(screen.queryByRole('dialog', { name: 'เมนูโปรเจกต์' })).not.toBeInTheDocument();
    });
    unmountOverview();

    // Navigate to knp and test mobile Bottom Dock, SubpagePillStrip, BottomSheet drag & Back button
    window.history.replaceState(null, '', '#/repo/knp');
    const { unmount } = render(<App />);
    const bottomDock = screen.getByRole('navigation', { name: 'แถบควบคุมด้านล่าง' });
    expect(within(bottomDock).getByRole('button', { name: 'แสดงผลเว็บ' })).toBeInTheDocument();
    expect(within(bottomDock).getByRole('button', { name: 'โค้ดต้นฉบับ' })).toBeInTheDocument();

    const subpageTabs = screen.getByRole('tablist', { name: 'เลือกหน้าย่อย' });
    await user.click(within(subpageTabs).getByRole('tab', { name: /admin-gas\.html/i }));
    expect(screen.getByTitle(/knp \(admin-gas\.html\)/i)).toHaveAttribute(
      'src',
      '/repos/knp/admin-gas.html',
    );

    // Open BottomSheet: drag UP gives subtle rubber-band (< 20px) and springs back to 0 on release; drag DOWN closes
    const moreButtons = screen.getAllByRole('button', { name: 'เมนูเพิ่มเติมและข้อมูลโปรเจกต์' });
    await user.click(moreButtons[0]!);
    const sheet = screen.getByRole('dialog', { name: 'knp' });
    expect(sheet).toBeInTheDocument();
    expect(within(sheet).getByText(/DEMO MODE/)).toBeInTheDocument();

    const handle = sheet.querySelector('[data-sheet-handle="true"]') as HTMLElement;
    const panel = sheet.querySelector('[data-sheet-panel="true"]') as HTMLElement;

    fireEvent(handle, new MouseEvent('pointerdown', { bubbles: true, clientY: 400 }));
    fireEvent(handle, new MouseEvent('pointermove', { bubbles: true, clientY: 250 }));
    await waitFor(() => {
      expect(panel.style.transform).toContain('translateY(-');
    });
    fireEvent(handle, new MouseEvent('pointerup', { bubbles: true, clientY: 250 }));
    await waitFor(() => {
      expect(panel.style.transform).toBe('translateY(0)');
    });
    expect(screen.getByRole('dialog', { name: 'knp' })).toBeInTheDocument();

    fireEvent(handle, new MouseEvent('pointerdown', { bubbles: true, clientY: 200 }));
    fireEvent(handle, new MouseEvent('pointermove', { bubbles: true, clientY: 460 }));
    fireEvent(handle, new MouseEvent('pointerup', { bubbles: true, clientY: 460 }));
    await waitFor(() => {
      expect(screen.queryByRole('dialog', { name: 'knp' })).not.toBeInTheDocument();
    });

    // Re-open BottomSheet and press mobile Back button (popstate): closes Sheet, stays on #/repo/knp
    await user.click(moreButtons[0]!);
    expect(screen.getByRole('dialog', { name: 'knp' })).toBeInTheDocument();
    expect((window.history.state as { __spkOverlay?: string } | null)?.__spkOverlay).toBe(
      'bottom-sheet',
    );

    window.history.replaceState(null, '', window.location.href);
    window.dispatchEvent(new PopStateEvent('popstate', { state: null }));

    await waitFor(() => {
      expect(screen.queryByRole('dialog', { name: 'knp' })).not.toBeInTheDocument();
    });
    expect(window.location.hash).toContain('#/repo/knp');

    unmount();
  });

  it('filters sidebar repositories via inline search and closes Command Palette cleanly on Enter', async () => {
    const user = userEvent.setup();
    render(<App />);

    const sidebarNav = screen.getByRole('navigation', { name: 'รายการโปรเจกต์' });
    const search = screen.getByPlaceholderText('ค้นหาโปรเจกต์...');
    await user.type(search, 'pratan');
    expect(within(sidebarNav).getByRole('link', { name: /pratan/i })).toBeInTheDocument();
    expect(within(sidebarNav).queryByRole('link', { name: /facechk68/i })).not.toBeInTheDocument();
    await user.clear(search);

    await user.keyboard('{Control>}k{/Control}');
    expect(screen.getByRole('dialog', { name: 'ค้นหาด่วน' })).toBeInTheDocument();

    const paletteInput = screen.getByPlaceholderText('พิมพ์ชื่อโปรเจกต์เพื่อเปิดดูหรือตรวจโค้ด...');
    await user.type(paletteInput, 'booking');
    await user.keyboard('{Enter}');

    await waitFor(() => {
      expect(window.location.hash).toContain('#/repo/spk-50th-table-booking');
      expect(screen.queryByRole('dialog', { name: 'ค้นหาด่วน' })).not.toBeInTheDocument();
    });
  });

  it('renders knp with DEMO badge, non-colliding admin-gas.html entry, viewport switcher, Prev/Next, and Info accordion', async () => {
    const user = userEvent.setup();
    window.history.replaceState(null, '', '#/repo/knp');
    render(<App />);

    expect(screen.getByText('DEMO')).toBeInTheDocument();
    const iframe = screen.getByTitle(/knp \(index\.html\)/i) as HTMLIFrameElement;
    expect(iframe.getAttribute('src')).toBe('/repos/knp/index.html');

    const selects = screen.getAllByLabelText('เลือกหน้าเว็บย่อย');
    await user.selectOptions(selects[selects.length - 1]!, 'admin-gas.html');
    expect(screen.getByTitle(/knp \(admin-gas\.html\)/i)).toHaveAttribute(
      'src',
      '/repos/knp/admin-gas.html',
    );

    await user.click(screen.getByRole('button', { name: /มือถือ/ }));
    expect(screen.getByText(/MOBILE · 390 PX/)).toBeInTheDocument();

    const infoButtons = screen.getAllByRole('button', { name: 'ข้อมูลโปรเจกต์' });
    await user.click(infoButtons[infoButtons.length - 1]!);
    expect(screen.getByText(/DEMO MODE/)).toBeInTheDocument();

    const nextButtons = screen.getAllByRole('button', { name: /โปรเจกต์ถัดไป/ });
    await user.click(nextButtons[nextButtons.length - 1]!);
    await waitFor(() => {
      expect(window.location.hash).toContain('#/repo/knplive');
    });
    expect(screen.getByText('คลังโค้ดว่าง (ยังไม่มีไฟล์)')).toBeInTheDocument();
  });

  it('fetches static source files directly, highlights [SHOWCASE DEMO] lines, and triggers Toast on Copy', async () => {
    const user = userEvent.setup();
    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: { writeText: vi.fn().mockResolvedValue(undefined) },
    });

    vi.stubGlobal(
      'fetch',
      vi.fn(async () => {
        return new Response('// [SHOWCASE DEMO]\nconst price = 1500;', {
          status: 200,
          headers: { 'Content-Type': 'text/plain; charset=utf-8' },
        });
      }),
    );

    window.history.replaceState(
      null,
      '',
      '#/repo/spk-50th-table-booking?view=code&file=booking.html',
    );
    render(<App />);

    await waitFor(() => {
      expect(screen.getByText(/price/)).toBeInTheDocument();
      expect(screen.getByText('จุดปรับ Demo (1)')).toBeInTheDocument();
    });

    const demoRow = document.querySelector('[data-demo-line="true"]');
    expect(demoRow).not.toBeNull();

    await user.click(screen.getByRole('button', { name: 'คัดลอกโค้ด' }));
    await waitFor(() => {
      expect(screen.getByText('คัดลอกโค้ดลงคลิปบอร์ดแล้ว')).toBeInTheDocument();
    });

    await user.click(screen.getByRole('button', { name: /banner-50th\.webp/i }));
    await waitFor(() => {
      expect(screen.getByAltText('banner-50th.webp')).toHaveAttribute(
        'src',
        '/repos/spk-50th-table-booking/banner-50th.webp',
      );
    });
  });
});
