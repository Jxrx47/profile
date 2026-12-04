import { useEffect, useState } from 'react';
import { Menu, User, X } from 'lucide-react';
import type { PageId } from '../types';

interface HeaderProps {
  activePage: PageId;
  onNavigate: (page: PageId) => void;
}

const NAV_ITEMS: { id: PageId; label: string }[] = [
  { id: 'home', label: 'หน้าแรก' },
  { id: 'services', label: 'บริการ' },
  { id: 'portfolio', label: 'ผลงาน' },
  { id: 'contact', label: 'ติดต่อ' },
];

export function Header({ activePage, onNavigate }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [activePage]);

  const handleLinkClick = (page: PageId) => {
    onNavigate(page);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-30 bg-surface border-b border-line">
      <div className="max-w-6xl mx-auto px-6 md:px-8 h-16 md:h-20 flex items-center justify-between gap-8">
        <button
          type="button"
          onClick={() => handleLinkClick('home')}
          className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm cursor-pointer"
        >
          <span className="w-8 h-8 rounded-full bg-primary text-on-primary inline-flex items-center justify-center shrink-0">
            <User className="w-4 h-4" aria-hidden="true" />
          </span>
          <span className="font-title text-[20px] leading-[28px] font-semibold text-ink whitespace-nowrap">
            MyProfile
          </span>
        </button>

        <nav aria-label="เมนูหลัก" className="hidden md:flex items-center gap-8">
          <ul className="flex items-center gap-8">
            {NAV_ITEMS.map((item) => {
              const isActive = activePage === item.id;
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => handleLinkClick(item.id)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`font-label text-[15px] leading-[20px] font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 ease-out cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm ${
                      isActive ? 'text-primary' : 'text-ink-2 hover:text-ink'
                    }`}
                  >
                    {item.label}
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleLinkClick('contact')}
            className="hidden md:inline-flex items-center justify-center rounded-full bg-primary-soft text-primary px-5 py-2.5 font-label text-[15px] leading-[20px] font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 ease-out hover:bg-surface-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary cursor-pointer"
          >
            ติดต่อเรา
          </button>

          <button
            type="button"
            aria-label={mobileMenuOpen ? 'ปิดเมนู' : 'เปิดเมนู'}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-full bg-surface border border-line text-ink transition-colors duration-150 ease-out hover:bg-surface-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary cursor-pointer"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div
          id="mobile-menu"
          className="md:hidden border-t border-line bg-surface px-6 py-4"
        >
          <nav aria-label="เมนูมือถือ" className="flex flex-col gap-2">
            {NAV_ITEMS.map((item) => {
              const isActive = activePage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleLinkClick(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`py-2.5 text-left font-label text-[15px] leading-[20px] font-semibold transition-colors duration-150 ${
                    isActive ? 'text-primary' : 'text-ink-2 hover:text-ink'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => handleLinkClick('contact')}
              className="mt-2 inline-flex items-center justify-center rounded-full bg-primary-soft text-primary px-5 py-2.5 font-label text-[15px] leading-[20px] font-semibold"
            >
              ติดต่อเรา
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
