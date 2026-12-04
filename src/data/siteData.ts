import type { PortfolioItem, ProcessStep, ServicePackage } from '../types';

export const HERO_IMAGE = {
  src: '/src/assets/images/hero_workspace_portfolio_1796357607192.jpg',
  alt: 'ตัวอย่างเว็บไซต์โปรไฟล์และเรซูเม่ดิจิทัลบนหน้าจอแล็ปท็อป',
};

export const ABOUT_HIGHLIGHTS: string[] = [
  'พัฒนาเว็บไซต์ตอบโจทย์ทุกอุปกรณ์',
  'ออกแบบเรซูเม่ดิจิทัลโดดเด่นสะดุดตา',
  'บริการรวดเร็วในราคาจับต้องได้',
];

export const SERVICE_PACKAGES: ServicePackage[] = [
  {
    id: 'resume',
    title: 'เรซูเม่ดิจิทัล',
    description: 'หน้าเว็บแนะนำตัวและประวัติการทำงานแบบหน้าเดียว แชร์ลิงก์สมัครงานได้ทันที',
    priceLabel: '1,500 บาท',
    features: [
      'รองรับการแสดงผลทั้งมือถือและคอมพิวเตอร์',
      'ปุ่มดาวน์โหลดไฟล์เรซูเม่ PDF และลิงก์ติดต่อ',
      'ส่งมอบงานภายใน 3 วันทำการ',
    ],
    ctaLabel: 'สอบถามแพ็กเกจนี้',
    iconName: 'description',
  },
  {
    id: 'profile',
    title: 'เว็บไซต์โปรไฟล์ส่วนตัว',
    description: 'เว็บไซต์แนะนำตัวครบชุดพร้อมหน้าผลงาน บริการ และช่องทางติดต่อสำหรับฟรีแลนซ์',
    priceLabel: '3,500 บาท',
    featured: true,
    badgeText: 'ยอดนิยม',
    features: [
      'ออกแบบครบ 4 หน้าหลักตามโครงสร้างแบรนด์',
      'แกลเลอรีผลงานพร้อมคำอธิบายโปรเจกต์',
      'ปรับแต่ง SEO พื้นฐานและความเร็วโหลดหน้าเว็บ',
    ],
    ctaLabel: 'เริ่มต้นโปรเจกต์นี้',
    iconName: 'web',
  },
  {
    id: 'custom',
    title: 'ออกแบบและดูแลครบวงจร',
    description: 'สำหรับผู้บริหารหรือสตูดิโอที่ต้องการฟังก์ชันเฉพาะทางและอัปเดตเนื้อหาต่อเนื่อง',
    priceLabel: '6,500 บาท',
    features: [
      'ออกแบบ UI เฉพาะตัวตามอัตลักษณ์แบรนด์',
      'เชื่อมต่อโดเมนส่วนตัวและแบบฟอร์มรับงาน',
      'ดูแลปรับแก้เนื้อหาฟรี 3 เดือนแรก',
    ],
    ctaLabel: 'ปรึกษาทีมงาน',
    iconName: 'tune',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    id: 'step-1',
    title: 'พูดคุยเป้าหมายและข้อมูล',
    description: 'รวบรวมประวัติการทำงาน จุดเด่น และตัวอย่างสไตล์ที่ต้องการให้เว็บไซต์สื่อสาร',
    iconName: 'chat',
  },
  {
    id: 'step-2',
    title: 'ออกแบบและพัฒนาหน้าเว็บ',
    description: 'จัดวางโครงสร้างให้อ่านง่าย โหลดไว และแสดงผลสวยงามบนทุกขนาดหน้าจอ',
    iconName: 'design_services',
  },
  {
    id: 'step-3',
    title: 'ตรวจรับและเปิดใช้งาน',
    description: 'ปรับแก้รายละเอียดให้ตรงใจ พร้อมส่งมอบลิงก์และไฟล์ทั้งหมดเพื่อนำไปใช้งานทันที',
    iconName: 'rocket_launch',
  },
];

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: 'ux-ui-portfolio',
    category: 'website',
    categoryLabel: 'เว็บไซต์โปรไฟล์',
    title: 'พอร์ตโฟลิโอนักออกแบบ UX/UI',
    description: 'รวมกรณีศึกษาการออกแบบแอปและหน้าเว็บ พร้อมระบบกรองหมวดหมู่ที่อ่านง่าย',
    highlights: [
      'จัดโครงสร้างกรณีศึกษาแบบ Problem-Solution-Result อ่านเข้าใจง่าย',
      'ระบบกรองหมวดหมู่โปรเจกต์ Mobile App, Web App และ Design System',
      'รองรับการเปิดดูภาพตัวอย่างแบบเต็มจอทั้งบนเดสก์ท็อปและมือถือ',
    ],
    recommendedPackage: 'profile',
    imageSrc: '/src/assets/images/portfolio_ux_designer_1796357608052.jpg',
    imageAlt: 'ตัวอย่างเว็บไซต์โปรไฟล์นักออกแบบ UX/UI',
    clientRole: 'Senior UX/UI Designer',
    deliveryDays: '5 วันทำการ',
  },
  {
    id: 'software-engineer-resume',
    category: 'resume',
    categoryLabel: 'เรซูเม่ดิจิทัล',
    title: 'เรซูเม่วิศวกรซอฟต์แวร์',
    description: 'สรุปทักษะ ประสบการณ์ และลิงก์ผลงาน GitHub ในหน้าเดียว โหลดไวบนมือถือ',
    highlights: [
      'สรุป Tech Stack และไทม์ไลน์การทำงานแบบกระชับตรงจุดสำหรับ Recruiter',
      'เชื่อมต่อลิงก์ GitHub, LinkedIn และปุ่มดาวน์โหลด PDF ในคลิกเดียว',
      'ออกแบบให้โหลดเร็วพิเศษและแสดงผลสมบูรณ์บนหน้าจอมือถือ',
    ],
    recommendedPackage: 'resume',
    imageSrc: '/src/assets/images/portfolio_digital_resume_1796357608220.jpg',
    imageAlt: 'ตัวอย่างเรซูเม่ดิจิทัลสำหรับสายงานซอฟต์แวร์',
    clientRole: 'Full-Stack Software Engineer',
    deliveryDays: '3 วันทำการ',
  },
  {
    id: 'creative-consultant-website',
    category: 'website',
    categoryLabel: 'เว็บไซต์โปรไฟล์',
    title: 'เว็บไซต์ที่ปรึกษาและครีเอทีฟ',
    description: 'ถ่ายทอดภาพลักษณ์แบรนด์ส่วนตัวพร้อมหน้ารายละเอียดบริการและช่องทางนัดหมาย',
    highlights: [
      'นำเสนอขอบเขตบริการ อัตราค่าบริการ และขั้นตอนการทำงานอย่างชัดเจน',
      'แบบฟอร์มสอบถามและนัดหมายปรึกษาโปรเจกต์พร้อมแจ้งเตือนทางอีเมล',
      'ปรับแต่งโครงสร้าง SEO เพื่อเพิ่มโอกาสค้นพบจากลูกค้าองค์กร',
    ],
    recommendedPackage: 'custom',
    imageSrc: '/src/assets/images/portfolio_creative_studio_1796357608047.jpg',
    imageAlt: 'ตัวอย่างเว็บไซต์สตูดิโอครีเอทีฟอิสระ',
    clientRole: 'Creative & Brand Consultant',
    deliveryDays: '7 วันทำการ',
  },
];

export const CONTACT_INFO = {
  phoneDisplay: '02-123-4567',
  phoneHref: 'tel:021234567',
  email: 'contact@myprofile.in.th',
  emailHref: 'mailto:contact@myprofile.in.th',
  address: '123 ถนนสุขุมวิท กรุงเทพมหานคร',
  hoursDays: 'จันทร์ - ศุกร์',
  hoursTime: '09:00 - 18:00 น.',
  startingPrice: 'ราคาเริ่มต้น 1,500 บาท',
};
