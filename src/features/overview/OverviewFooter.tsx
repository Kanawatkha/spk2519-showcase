import type { CatalogFile } from '@/catalog/types';

type OverviewFooterProps = {
  catalog: CatalogFile;
};

export function OverviewFooter({ catalog }: OverviewFooterProps) {
  return (
    <footer
      data-surface="dark"
      className="mt-16 bg-surface-dark text-on-primary border-t border-hairline-dark"
    >
      <div className="max-w-[1040px] mx-auto px-6 sm:px-10 py-12 flex flex-col sm:flex-row sm:items-end justify-between gap-8">
        <div className="space-y-2 max-w-md">
          <div className="mono-xs text-ink-faint">SPK2519 SHOWCASE · V3.0</div>
          <div className="text-[18px] font-bold text-on-primary leading-[1.35]">
            {catalog.schoolNameTh}
          </div>
          <p className="m-0 text-[13px] leading-[1.6] text-ink-subtle">
            {catalog.schoolLocationTh} · ผลงานต้นฉบับโดย {catalog.authorNameTh} (@
            {catalog.githubOwner}) ปรับแต่งสำหรับการสาธิตและศึกษาโค้ดแบบอินเทอร์แอกทีฟผ่านเว็บ
          </p>
        </div>

        <div className="flex flex-col sm:items-end gap-2 text-[13px]">
          <a
            href={`https://github.com/${catalog.githubOwner}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-on-primary hover:text-ink-faint transition-colors no-underline"
          >
            GitHub: @{catalog.githubOwner} ↗
          </a>
          <span className="mono-xs text-ink-subtle">
            WARM IVORY · OAT · INK EDITORIAL WORKSPACE
          </span>
        </div>
      </div>
    </footer>
  );
}
