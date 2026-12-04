import { useEffect, useState, type FormEvent } from 'react';
import { AlertCircle, CheckCircle2, Clock, Mail, MapPin, Phone } from 'lucide-react';
import { CONTACT_INFO } from '../data/siteData';
import type { PackageId } from '../types';

interface ContactPageProps {
  initialPackage: PackageId;
  initialMessage?: string;
}

interface FormErrors {
  fullName?: string;
  email?: string;
  message?: string;
}

export function ContactPage({ initialPackage, initialMessage = '' }: ContactPageProps) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [serviceType, setServiceType] = useState<PackageId>(initialPackage);
  const [message, setMessage] = useState(initialMessage);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setServiceType(initialPackage);
  }, [initialPackage]);

  useEffect(() => {
    if (initialMessage) {
      setMessage(initialMessage);
    }
  }, [initialMessage]);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!fullName.trim()) {
      nextErrors.fullName = 'กรุณาระบุชื่อ - นามสกุล';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.trim()) {
      nextErrors.email = 'กรุณาระบุอีเมลติดต่อกลับ';
    } else if (!emailPattern.test(email.trim())) {
      nextErrors.email = 'รูปแบบอีเมลไม่ถูกต้อง กรุณาตรวจสอบอีกครั้ง';
    }
    if (!message.trim()) {
      nextErrors.message = 'กรุณากรอกรายละเอียดเพิ่มเติม';
    }
    return nextErrors;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmitted(false);
      return;
    }

    setErrors({});
    setSubmitted(true);
    setFullName('');
    setEmail('');
    setMessage('');
  };

  return (
    <section className="py-12 md:py-16">
      <div className="max-w-6xl mx-auto px-6 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        {/* Left Column: Heading & Contact Details */}
        <div className="lg:col-span-5 flex flex-col gap-8">
          <div className="flex flex-col gap-4">
            <h1 className="font-display text-[32px] leading-[40px] tracking-[-0.5px] md:text-[48px] md:leading-[56px] md:tracking-[-1px] font-bold text-ink text-balance">
              ติดต่อเรา
            </h1>
            <p className="font-body text-[18px] leading-[28px] text-ink-2 text-pretty">
              ส่งรายละเอียดโปรเจกต์หรือสอบถามแพ็กเกจที่ต้องการ ทีมงานพร้อมตอบกลับภายใน 1 วันทำการ
            </p>
          </div>

          <div className="rounded-xl bg-surface-2 border border-line p-6 flex flex-col gap-5">
            <div className="flex items-start gap-3">
              <Phone className="w-5 h-5 text-primary mt-0.5 shrink-0" aria-hidden="true" />
              <div className="flex flex-col gap-0.5">
                <span className="font-label text-[12px] leading-[16px] font-medium text-ink-2">
                  โทรศัพท์
                </span>
                <a
                  href={CONTACT_INFO.phoneHref}
                  className="font-title text-[16px] leading-[24px] font-semibold text-ink hover:text-primary transition-colors duration-150 tabular-nums"
                >
                  {CONTACT_INFO.phoneDisplay}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Mail className="w-5 h-5 text-primary mt-0.5 shrink-0" aria-hidden="true" />
              <div className="flex flex-col gap-0.5">
                <span className="font-label text-[12px] leading-[16px] font-medium text-ink-2">
                  อีเมล
                </span>
                <a
                  href={CONTACT_INFO.emailHref}
                  className="font-title text-[16px] leading-[24px] font-semibold text-ink hover:text-primary transition-colors duration-150"
                >
                  {CONTACT_INFO.email}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-primary mt-0.5 shrink-0" aria-hidden="true" />
              <div className="flex flex-col gap-0.5">
                <span className="font-label text-[12px] leading-[16px] font-medium text-ink-2">
                  ที่อยู่
                </span>
                <span className="font-body text-[16px] leading-[24px] text-ink">
                  {CONTACT_INFO.address}
                </span>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Clock className="w-5 h-5 text-primary mt-0.5 shrink-0" aria-hidden="true" />
              <div className="flex flex-col gap-0.5">
                <span className="font-label text-[12px] leading-[16px] font-medium text-ink-2">
                  เวลาทำการ
                </span>
                <span className="font-body text-[16px] leading-[24px] text-ink tabular-nums">
                  {CONTACT_INFO.hoursDays} {CONTACT_INFO.hoursTime}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Contact Form */}
        <div className="lg:col-span-7">
          <form
            id="contact-form"
            noValidate
            onSubmit={handleSubmit}
            className="rounded-xl border border-line bg-surface p-6 md:p-8 flex flex-col gap-5"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="flex flex-col gap-2">
                <label
                  htmlFor="full-name"
                  className="font-label text-[13px] leading-[18px] font-medium text-ink"
                >
                  ชื่อ - นามสกุล
                </label>
                <input
                  id="full-name"
                  name="full-name"
                  type="text"
                  value={fullName}
                  onChange={(event) => {
                    setFullName(event.target.value);
                    if (errors.fullName) setErrors((prev) => ({ ...prev, fullName: undefined }));
                  }}
                  placeholder="พิมพ์ชื่อของคุณ"
                  aria-invalid={Boolean(errors.fullName)}
                  className="rounded-xl border border-line bg-surface-2 px-4 py-3 font-body text-[16px] leading-[24px] text-ink placeholder:text-ink-2 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                />
                {errors.fullName && (
                  <p className="inline-flex items-center gap-1.5 font-body text-[13px] text-danger">
                    <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>{errors.fullName}</span>
                  </p>
                )}
              </div>

              <div className="flex flex-col gap-2">
                <label
                  htmlFor="email"
                  className="font-label text-[13px] leading-[18px] font-medium text-ink"
                >
                  อีเมลติดต่อกลับ
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  value={email}
                  onChange={(event) => {
                    setEmail(event.target.value);
                    if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                  }}
                  placeholder="name@example.com"
                  aria-invalid={Boolean(errors.email)}
                  className="rounded-xl border border-line bg-surface-2 px-4 py-3 font-body text-[16px] leading-[24px] text-ink placeholder:text-ink-2 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                />
                {errors.email && (
                  <p className="inline-flex items-center gap-1.5 font-body text-[13px] text-danger">
                    <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>{errors.email}</span>
                  </p>
                )}
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <label
                htmlFor="service-type"
                className="font-label text-[13px] leading-[18px] font-medium text-ink"
              >
                บริการที่สนใจ
              </label>
              <select
                id="service-type"
                name="service-type"
                value={serviceType}
                onChange={(event) => setServiceType(event.target.value as PackageId)}
                className="rounded-xl border border-line bg-surface-2 px-4 py-3 font-body text-[16px] leading-[24px] text-ink focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
              >
                <option value="resume">เรซูเม่ดิจิทัล (เริ่มต้น 1,500 บาท)</option>
                <option value="profile">เว็บไซต์โปรไฟล์ส่วนตัว (3,500 บาท)</option>
                <option value="custom">ออกแบบและดูแลครบวงจร (6,500 บาท)</option>
              </select>
            </div>

            <div className="flex flex-col gap-2">
              <label
                htmlFor="message"
                className="font-label text-[13px] leading-[18px] font-medium text-ink"
              >
                รายละเอียดเพิ่มเติม
              </label>
              <textarea
                id="message"
                name="message"
                rows={4}
                value={message}
                onChange={(event) => {
                  setMessage(event.target.value);
                  if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                }}
                placeholder="เล่าสั้นๆ เกี่ยวกับสายงานหรือสิ่งที่อยากให้มีในเว็บไซต์ของคุณ"
                aria-invalid={Boolean(errors.message)}
                className="rounded-xl border border-line bg-surface-2 px-4 py-3 font-body text-[16px] leading-[24px] text-ink placeholder:text-ink-2 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
              />
              {errors.message && (
                <p className="inline-flex items-center gap-1.5 font-body text-[13px] text-danger">
                  <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{errors.message}</span>
                </p>
              )}
            </div>

            {submitted && (
              <div
                role="status"
                className="rounded-xl bg-primary-soft px-4 py-3 flex items-center gap-2.5 text-primary"
              >
                <CheckCircle2 className="w-5 h-5 shrink-0" aria-hidden="true" />
                <span className="font-body text-[14px] leading-[20px]">
                  ส่งข้อความเรียบร้อยแล้ว ทีมงานจะติดต่อกลับโดยเร็วที่สุด
                </span>
              </div>
            )}

            <div className="pt-2">
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-primary text-on-primary px-7 py-3.5 font-label text-[15px] leading-[20px] font-semibold whitespace-nowrap transition-colors duration-150 ease-out hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 active:scale-[0.98] cursor-pointer"
              >
                ส่งข้อความติดต่อ
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
