import { render, screen, waitFor, within } from '@testing-library/react';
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

describe('SPK2519 Showcase v3.0 UI, Editorial Craft, Responsive & Accessibility', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
    window.location.hash = '#/overview';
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

  it('shows mobile search label and left-sliding drawer trigger when viewport is narrow', async () => {
    const user = userEvent.setup();
    mockMatchMedia(false);
    render(<App />);

    expect(screen.getByRole('button', { name: 'ค้นหา' })).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'เปิดเมนูโปรเจกต์' }));
    expect(screen.getByRole('dialog', { name: 'เมนูโปรเจกต์' })).toBeInTheDocument();
  });

  it('filters sidebar repositories via inline search and closes Command Palette on Enter', async () => {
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
    window.location.hash = '#/repo/knp';
    render(<App />);

    expect(screen.getByText('DEMO')).toBeInTheDocument();
    const iframe = screen.getByTitle(/knp \(index\.html\)/i) as HTMLIFrameElement;
    expect(iframe.getAttribute('src')).toBe('/repos/knp/index.html');

    const select = screen.getByLabelText('เลือกหน้าเว็บย่อย');
    await user.selectOptions(select, 'admin-gas.html');
    expect(screen.getByTitle(/knp \(admin-gas\.html\)/i)).toHaveAttribute(
      'src',
      '/repos/knp/admin-gas.html',
    );

    await user.click(screen.getByRole('button', { name: /มือถือ/ }));
    expect(screen.getByText(/MOBILE · 390 PX/)).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'ข้อมูลโปรเจกต์' }));
    expect(screen.getByText(/DEMO MODE/)).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /โปรเจกต์ถัดไป/ }));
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

    window.location.hash = '#/repo/spk-50th-table-booking?view=code&file=booking.html';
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
