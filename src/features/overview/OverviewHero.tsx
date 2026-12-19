import type { CSSProperties } from 'react';
import type { CatalogFile } from '@/catalog/types';
import { EditorialIllustration } from './EditorialIllustration';

type OverviewHeroProps = {
  catalog: CatalogFile;
};

export function OverviewHero({ catalog }: OverviewHeroProps) {
  return (
    <header className="pb-10 sm:pb-12 border-b border-hairline">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-7 md:gap-8 lg:gap-10 items-end">
        <div className="md:col-span-7 lg:col-span-8">
          <div
            className="mono-xs text-ink-subtle mb-4 sm:mb-5 anim-stagger"
            style={{ '--stagger': 0 } as CSSProperties}
          >
            {catalog.githubOwner} · {catalog.schoolLocationTh}
          </div>

          <h1
            className="m-0 text-[clamp(1.65rem,3.1vw,2.5rem)] leading-[1.28] tracking-tight thai-balance anim-stagger"
            style={{ '--stagger': 1 } as CSSProperties}
          >
            <span className="statement-sans text-ink">{catalog.schoolNameTh}</span>{' '}
            <span className="statement-serif text-ink">
              คลังรวมผลงานเว็บแอปเพื่อการศึกษาทั้ง{' '}
              <span className="whitespace-nowrap">{catalog.totalRepos} โปรเจกต์</span> โดย{' '}
              <span className="whitespace-nowrap">{catalog.authorNameTh}</span>
            </span>
          </h1>

          <p
            className="mt-5 text-[15px] leading-[1.65] text-ink-muted max-w-2xl m-0 anim-stagger"
            style={{ '--stagger': 2 } as CSSProperties}
          >
            คัดสรรและปรับปรุงให้ทดลองใช้งานจริงได้ทุกหน้าบนเบราว์เซอร์
            พร้อมระบบตรวจอ่านโค้ดต้นฉบับและจำลองขนาดหน้าจอในบรรยากาศงานสิ่งพิมพ์
          </p>
        </div>

        <div
          className="md:col-span-5 lg:col-span-4 flex md:justify-end anim-stagger"
          style={{ '--stagger': 3 } as CSSProperties}
        >
          <EditorialIllustration repos={catalog.repos} />
        </div>
      </div>
    </header>
  );
}
