import { useEffect, useState } from 'react';
import { ArrowRight, CheckCircle2, X } from 'lucide-react';
import { ResilientImage } from '../components/ResilientImage';
import { PORTFOLIO_ITEMS } from '../data/siteData';
import type { PackageId, PortfolioFilter, PortfolioItem } from '../types';

interface PortfolioPageProps {
  onInquireTemplate: (packageId: PackageId, templateTitle: string) => void;
}

const FILTER_OPTIONS: { id: PortfolioFilter; label: string }[] = [
  { id: 'all', label: 'ทั้งหมด' },
  { id: 'website', label: 'เว็บไซต์โปรไฟล์' },
  { id: 'resume', label: 'เรซูเม่ดิจิทัล' },
];

export function PortfolioPage({ onInquireTemplate }: PortfolioPageProps) {
  const [activeFilter, setActiveFilter] = useState<PortfolioFilter>('all');
  const [selectedItem, setSelectedItem] = useState<PortfolioItem | null>(null);

  const visibleItems = PORTFOLIO_ITEMS.filter(
    (item) => activeFilter === 'all' || item.category === activeFilter
  );

  useEffect(() => {
    if (!selectedItem) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedItem(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedItem]);

  return (
    <>
      {/* Page Header & Filter Buttons */}
      <section className="py-12 md:py-16">
        <div className="max-w-6xl mx-auto px-6 md:px-8 flex flex-col gap-6">
          <div className="flex flex-col gap-4 max-w-3xl">
            <h1 className="font-display text-[32px] leading-[40px] tracking-[-0.5px] md:text-[48px] md:leading-[56px] md:tracking-[-1px] font-bold text-ink text-balance">
              ผลงานที่ผ่านมา
            </h1>
            <p className="font-body text-[18px] leading-[28px] text-ink-2 text-pretty max-w-prose">
              ตัวอย่างเว็บไซต์โปรไฟล์และเรซูเม่ดิจิทัลที่เราออกแบบและพัฒนาให้กับสายงานที่หลากหลาย
            </p>
          </div>

          <div
            className="flex flex-wrap items-center gap-2.5"
            role="group"
            aria-label="หมวดหมู่ผลงาน"
          >
            {FILTER_OPTIONS.map((option) => {
              const isSelected = activeFilter === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => setActiveFilter(option.id)}
                  aria-pressed={isSelected}
                  className={`rounded-full px-4 py-2 font-label text-[13px] leading-[18px] font-medium whitespace-nowrap transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary cursor-pointer ${
                    isSelected
                      ? 'bg-primary text-on-primary'
                      : 'bg-surface-2 text-ink-2 hover:text-ink'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Portfolio Grid */}
      <section className="pb-16 md:pb-20">
        <div className="max-w-6xl mx-auto px-6 md:px-8 grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {visibleItems.map((item) => (
            <article
              key={item.id}
              className="rounded-xl border border-line bg-surface overflow-hidden flex flex-col h-full"
            >
              <button
                type="button"
                onClick={() => setSelectedItem(item)}
                className="bg-surface-2 overflow-hidden block w-full text-left group cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                aria-label={`ดูรายละเอียด ${item.title}`}
              >
                <ResilientImage
                  src={item.imageSrc}
                  alt={item.imageAlt}
                  fallbackTitle={item.title}
                  className="w-full aspect-video object-cover block transition-transform duration-200 ease-out group-hover:scale-[1.02]"
                />
              </button>

              <div className="p-6 flex flex-col gap-3 flex-1 justify-between">
                <div className="flex flex-col gap-2">
                  <div className="flex items-center gap-2 text-[12px] leading-[16px] font-medium text-ink-2">
                    <span className="text-primary font-semibold">{item.categoryLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{item.deliveryDays}</span>
                  </div>

                  <h2 className="font-title text-[20px] leading-[28px] font-semibold text-ink">
                    {item.title}
                  </h2>

                  <p className="font-body text-[14px] leading-[20px] text-ink-2">
                    {item.description}
                  </p>
                </div>

                <div className="pt-2 flex items-center justify-between gap-4">
                  <button
                    type="button"
                    onClick={() =>
                      onInquireTemplate(item.recommendedPackage, item.title)
                    }
                    className="inline-flex items-center gap-1.5 font-label text-[13px] leading-[18px] font-semibold text-primary hover:opacity-80 transition-opacity duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm"
                  >
                    <span>สนใจรูปแบบนี้</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>

                  <button
                    type="button"
                    onClick={() => setSelectedItem(item)}
                    className="font-label text-[13px] leading-[18px] font-medium text-ink-2 hover:text-ink transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm"
                  >
                    ดูรายละเอียด
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Project Detail Modal */}
      {selectedItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink/50 p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="portfolio-modal-title"
          onClick={() => setSelectedItem(null)}
        >
          <div
            className="w-full max-w-2xl rounded-xl border border-line bg-surface overflow-hidden"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="relative bg-surface-2">
              <ResilientImage
                src={selectedItem.imageSrc}
                alt={selectedItem.imageAlt}
                fallbackTitle={selectedItem.title}
                className="w-full aspect-video object-cover block"
              />
              <button
                type="button"
                aria-label="ปิดหน้าต่าง"
                onClick={() => setSelectedItem(null)}
                className="absolute top-4 right-4 w-10 h-10 rounded-full bg-surface/95 border border-line text-ink inline-flex items-center justify-center hover:bg-surface-2 transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <div className="p-6 md:p-8 flex flex-col gap-5">
              <div className="flex flex-col gap-2">
                <div className="flex items-center gap-2 text-[13px] leading-[18px] text-ink-2">
                  <span className="font-semibold text-primary">
                    {selectedItem.categoryLabel}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{selectedItem.clientRole}</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">{selectedItem.deliveryDays}</span>
                </div>
                <h2
                  id="portfolio-modal-title"
                  className="font-headline text-[24px] leading-[32px] tracking-[-0.25px] font-bold text-ink"
                >
                  {selectedItem.title}
                </h2>
                <p className="font-body text-[16px] leading-[24px] text-ink-2">
                  {selectedItem.description}
                </p>
              </div>

              <ul className="flex flex-col gap-2.5 pt-2 border-t border-line">
                {selectedItem.highlights.map((highlight) => (
                  <li key={highlight} className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="w-4 h-4 text-primary mt-1 shrink-0"
                      aria-hidden="true"
                    />
                    <span className="font-body text-[14px] leading-[20px] text-ink">
                      {highlight}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="pt-2 flex flex-wrap items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setSelectedItem(null)}
                  className="inline-flex items-center justify-center rounded-full bg-surface-2 text-ink px-5 py-2.5 font-label text-[15px] leading-[20px] font-semibold hover:bg-line/60 transition-colors duration-150 cursor-pointer"
                >
                  ปิด
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const item = selectedItem;
                    setSelectedItem(null);
                    onInquireTemplate(item.recommendedPackage, item.title);
                  }}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-primary text-on-primary px-6 py-2.5 font-label text-[15px] leading-[20px] font-semibold hover:opacity-90 transition-opacity duration-150 cursor-pointer"
                >
                  <span>สนใจรูปแบบนี้</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
