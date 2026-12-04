import { CheckCircle2 } from 'lucide-react';
import { ResilientImage } from '../components/ResilientImage';
import { ABOUT_HIGHLIGHTS, HERO_IMAGE } from '../data/siteData';
import type { PageId } from '../types';

interface HomePageProps {
  onNavigate: (page: PageId) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  return (
    <>
      {/* Hero Section */}
      <section className="py-12 md:py-20">
        <div className="max-w-6xl mx-auto px-6 md:px-8 grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-12">
          <div className="lg:col-span-6 flex flex-col items-start gap-6">
            <h1 className="font-display text-[32px] leading-[40px] tracking-[-0.5px] md:text-[48px] md:leading-[56px] md:tracking-[-1px] font-bold text-ink text-balance">
              พัฒนาเว็บไซต์และออกแบบเรซูเม่ดิจิทัล
            </h1>

            <p className="font-body text-[18px] leading-[28px] text-ink-2 text-pretty max-w-prose">
              สร้างตัวตนบนโลกออนไลน์อย่างมืออาชีพด้วยบริการพัฒนาเว็บไซต์และเรซูเม่ดิจิทัล เริ่มต้นเพียง 1,500 บาทต่อโปรเจกต์
            </p>

            <div className="pt-2">
              <button
                type="button"
                onClick={() => onNavigate('portfolio')}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-primary text-on-primary px-7 py-3.5 font-label text-[15px] leading-[20px] font-semibold whitespace-nowrap transition-colors duration-150 ease-out hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 active:scale-[0.98] cursor-pointer"
              >
                ชมผลงาน
              </button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-xl overflow-hidden border border-line bg-surface-2">
              <ResilientImage
                src={HERO_IMAGE.src}
                alt={HERO_IMAGE.alt}
                fallbackTitle="MyProfile — ตัวอย่างเว็บไซต์โปรไฟล์"
                className="w-full aspect-[4/3] object-cover block"
              />
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="bg-surface-2 border-y border-line py-14 md:py-20">
        <div className="max-w-4xl mx-auto px-6 md:px-8 flex flex-col gap-6">
          <h2 className="font-headline text-[32px] leading-[40px] tracking-[-0.5px] font-bold text-ink text-balance">
            เกี่ยวกับเรา
          </h2>

          <p className="font-body text-[18px] leading-[28px] text-ink-2 text-pretty max-w-prose">
            เราให้บริการพัฒนาเว็บไซต์และออกแบบเรซูเม่ดิจิทัลสำหรับผู้ที่ต้องการสร้างความโดดเด่นในยุคดิจิทัล ด้วยทีมงานมืออาชีพที่พร้อมดูแลคุณตั้งแต่เริ่มต้นจนสอดรับกับเป้าหมายทางอาชีพและธุรกิจของคุณ
          </p>

          <ul className="flex flex-col gap-4 pt-2">
            {ABOUT_HIGHLIGHTS.map((item) => (
              <li key={item} className="flex items-start gap-3">
                <CheckCircle2
                  className="w-5 h-5 text-primary mt-0.5 shrink-0"
                  aria-hidden="true"
                />
                <span className="font-body text-[16px] leading-[24px] text-ink">
                  {item}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
