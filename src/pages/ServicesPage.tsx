import {
  CheckCircle2,
  FileText,
  Globe,
  MessageSquare,
  PenTool,
  Rocket,
  SlidersHorizontal,
} from 'lucide-react';
import { PROCESS_STEPS, SERVICE_PACKAGES } from '../data/siteData';
import type { PackageId, ProcessStep, ServicePackage } from '../types';

interface ServicesPageProps {
  onSelectPackage: (packageId: PackageId) => void;
}

function renderPackageIcon(iconName: ServicePackage['iconName']) {
  switch (iconName) {
    case 'description':
      return <FileText className="w-5 h-5" aria-hidden="true" />;
    case 'web':
      return <Globe className="w-5 h-5" aria-hidden="true" />;
    case 'tune':
      return <SlidersHorizontal className="w-5 h-5" aria-hidden="true" />;
  }
}

function renderProcessIcon(iconName: ProcessStep['iconName']) {
  switch (iconName) {
    case 'chat':
      return <MessageSquare className="w-6 h-6 text-primary" aria-hidden="true" />;
    case 'design_services':
      return <PenTool className="w-6 h-6 text-primary" aria-hidden="true" />;
    case 'rocket_launch':
      return <Rocket className="w-6 h-6 text-primary" aria-hidden="true" />;
  }
}

export function ServicesPage({ onSelectPackage }: ServicesPageProps) {
  return (
    <>
      {/* Page Header */}
      <section className="py-12 md:py-16">
        <div className="max-w-6xl mx-auto px-6 md:px-8">
          <div className="flex flex-col gap-4 max-w-3xl">
            <h1 className="font-display text-[32px] leading-[40px] tracking-[-0.5px] md:text-[48px] md:leading-[56px] md:tracking-[-1px] font-bold text-ink text-balance">
              บริการของเรา
            </h1>
            <p className="font-body text-[18px] leading-[28px] text-ink-2 text-pretty max-w-prose">
              เลือกแพ็กเกจพัฒนาเว็บไซต์โปรไฟล์และเรซูเม่ดิจิทัลที่เหมาะกับเป้าหมายของคุณ พร้อมดูแลตั้งแต่โครงสร้างเนื้อหาจนพร้อมใช้งานจริง
            </p>
          </div>
        </div>
      </section>

      {/* Service Packages */}
      <section className="pb-16 md:pb-20">
        <div className="max-w-6xl mx-auto px-6 md:px-8 grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {SERVICE_PACKAGES.map((pkg) => {
            const isFeatured = Boolean(pkg.featured);
            return (
              <article
                key={pkg.id}
                className={`rounded-xl bg-surface p-8 flex flex-col justify-between gap-6 h-full ${
                  isFeatured
                    ? 'border-2 border-primary'
                    : 'border border-line'
                }`}
              >
                <div className="flex flex-col gap-4">
                  <div className="flex items-center justify-between gap-3">
                    <div
                      className={`w-11 h-11 rounded-full inline-flex items-center justify-center shrink-0 ${
                        isFeatured
                          ? 'bg-primary text-on-primary'
                          : 'bg-primary-soft text-primary'
                      }`}
                    >
                      {renderPackageIcon(pkg.iconName)}
                    </div>
                    {pkg.badgeText && (
                      <span className="font-label text-[13px] leading-[18px] font-semibold text-primary">
                        {pkg.badgeText}
                      </span>
                    )}
                  </div>

                  <h2 className="font-headline text-[24px] leading-[32px] tracking-[-0.25px] font-bold text-ink">
                    {pkg.title}
                  </h2>

                  <p className="font-body text-[16px] leading-[24px] text-ink-2">
                    {pkg.description}
                  </p>

                  <div className="pt-2">
                    <span className="font-headline text-[32px] leading-[40px] tracking-[-0.5px] font-bold text-primary tabular-nums">
                      {pkg.priceLabel}
                    </span>
                  </div>

                  <ul className="flex flex-col gap-3 pt-2">
                    {pkg.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2.5">
                        <CheckCircle2
                          className="w-4 h-4 text-primary mt-1 shrink-0"
                          aria-hidden="true"
                        />
                        <span className="font-body text-[14px] leading-[20px] text-ink">
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectPackage(pkg.id)}
                  className={`inline-flex items-center justify-center rounded-full px-6 py-3 font-label text-[15px] leading-[20px] font-semibold whitespace-nowrap transition-colors duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary cursor-pointer ${
                    isFeatured
                      ? 'bg-primary text-on-primary hover:opacity-90'
                      : 'bg-primary-soft text-primary hover:bg-surface-2'
                  }`}
                >
                  {pkg.ctaLabel}
                </button>
              </article>
            );
          })}
        </div>
      </section>

      {/* Process Section */}
      <section className="bg-surface-2 border-y border-line py-14 md:py-16">
        <div className="max-w-6xl mx-auto px-6 md:px-8 flex flex-col gap-8">
          <h2 className="font-headline text-[32px] leading-[40px] tracking-[-0.5px] font-bold text-ink">
            ขั้นตอนการทำงาน
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {PROCESS_STEPS.map((step, index) => (
              <div
                key={step.id}
                className="rounded-xl bg-surface border border-line p-6 flex flex-col gap-3"
              >
                <div className="flex items-center justify-between gap-2">
                  {renderProcessIcon(step.iconName)}
                  <span className="font-label text-[13px] leading-[18px] font-medium text-ink-2 tabular-nums">
                    0{index + 1}
                  </span>
                </div>
                <h3 className="font-title text-[16px] leading-[24px] font-semibold text-ink">
                  {step.title}
                </h3>
                <p className="font-body text-[14px] leading-[20px] text-ink-2">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
