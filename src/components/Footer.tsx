import { Calendar, Clock, Mail, MapPin, Phone, Tag } from 'lucide-react';
import { CONTACT_INFO } from '../data/siteData';
import type { PageId } from '../types';

interface FooterProps {
  onNavigate: (page: PageId) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="bg-surface border-t border-line py-12 md:py-16">
      <div className="max-w-6xl mx-auto px-6 md:px-8 flex flex-col gap-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-12">
          <div className="lg:col-span-4 flex flex-col gap-3">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="self-start font-title text-[20px] leading-[28px] font-semibold text-ink hover:text-primary transition-colors duration-150 cursor-pointer"
            >
              MyProfile
            </button>
            <p className="font-body text-[14px] leading-[20px] text-ink-2 max-w-xs">
              บริการพัฒนาเว็บไซต์โปรไฟล์และเรซูเม่ดิจิทัลอย่างมืออาชีพ
            </p>
          </div>

          <div className="lg:col-span-4 flex flex-col gap-4">
            <h3 className="font-title text-[16px] leading-[24px] font-semibold text-ink">
              ข้อมูลติดต่อ
            </h3>
            <ul className="flex flex-col gap-3">
              <li className="flex items-center gap-2.5 text-ink-2">
                <Phone className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
                <a
                  href={CONTACT_INFO.phoneHref}
                  className="font-body text-[14px] leading-[20px] hover:text-ink transition-colors duration-150 tabular-nums"
                >
                  {CONTACT_INFO.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-2.5 text-ink-2">
                <Mail className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
                <a
                  href={CONTACT_INFO.emailHref}
                  className="font-body text-[14px] leading-[20px] hover:text-ink transition-colors duration-150"
                >
                  {CONTACT_INFO.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5 text-ink-2">
                <MapPin className="w-4 h-4 text-primary shrink-0 mt-0.5" aria-hidden="true" />
                <span className="font-body text-[14px] leading-[20px]">
                  {CONTACT_INFO.address}
                </span>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-4 flex flex-col gap-4">
            <h3 className="font-title text-[16px] leading-[24px] font-semibold text-ink">
              เวลาทำการ
            </h3>
            <ul className="flex flex-col gap-3">
              <li className="flex items-center gap-2.5 text-ink-2">
                <Calendar className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
                <span className="font-body text-[14px] leading-[20px]">
                  {CONTACT_INFO.hoursDays}
                </span>
              </li>
              <li className="flex items-center gap-2.5 text-ink-2">
                <Clock className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
                <span className="font-body text-[14px] leading-[20px] tabular-nums">
                  {CONTACT_INFO.hoursTime}
                </span>
              </li>
              <li className="flex items-center gap-2.5 text-ink-2">
                <Tag className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
                <span className="font-body text-[14px] leading-[20px] tabular-nums">
                  {CONTACT_INFO.startingPrice}
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-line flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <p className="font-body text-[14px] leading-[20px] text-ink-2">
            Copyright 2026 MyProfile. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={() => onNavigate('services')}
              className="font-body text-[14px] leading-[20px] text-ink-2 hover:text-ink transition-colors duration-150 cursor-pointer"
            >
              บริการ
            </button>
            <button
              type="button"
              onClick={() => onNavigate('portfolio')}
              className="font-body text-[14px] leading-[20px] text-ink-2 hover:text-ink transition-colors duration-150 cursor-pointer"
            >
              ผลงาน
            </button>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="font-body text-[14px] leading-[20px] text-ink-2 hover:text-ink transition-colors duration-150 cursor-pointer"
            >
              ติดต่อ
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
