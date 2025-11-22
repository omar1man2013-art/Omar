import { ServiceItem, ProjectItem, TestimonialItem, NavLink } from './types';

export const PHONE_NUMBER = "+201010370021";
export const EMAIL = "omar1man2013@gmail.com";
export const ADDRESS_EN = "Cairo, Egypt";
export const ADDRESS_AR = "القاهرة، مصر";

export const NAV_LINKS: NavLink[] = [
  { path: '/', label: { en: 'Home', ar: 'الرئيسية' } },
  { path: '/about', label: { en: 'About Us', ar: 'من نحن' } },
  { path: '/services', label: { en: 'Services', ar: 'خدماتنا' } },
  { path: '/projects', label: { en: 'Projects', ar: 'المشاريع' } },
  { path: '/contact', label: { en: 'Contact', ar: 'اتصل بنا' } },
];

export const LABELS = {
  heroTitle: {
    en: "Engineering Excellence & Industrial Innovation",
    ar: "التميز الهندسي والابتكار الصناعي"
  },
  heroSubtitle: {
    en: "Specialized in Industrial Automation, Plant Installation (Asphalt/Concrete), and Solar Energy Solutions.",
    ar: "متخصصون في الأتمتة الصناعية، تركيب محطات الأسفلت والخرسانة، وحلول الطاقة الشمسية."
  },
  getQuote: { en: "Request a Quote", ar: "اطلب عرض سعر" },
  ourServices: { en: "Our Services", ar: "خدماتنا" },
  featuredProjects: { en: "Featured Projects", ar: "مشاريع مميزة" },
  testimonials: { en: "Client Testimonials", ar: "آراء العملاء" },
  contactUs: { en: "Contact Us", ar: "تواصل معنا" },
  readMore: { en: "Read More", ar: "اقرأ المزيد" },
  viewAll: { en: "View All Projects", ar: "عرض كل المشاريع" },
  copyright: { en: "© 2024 Elite Engineering Services. All rights reserved.", ar: "© 2024 النخبة للخدمات الهندسية. جميع الحقوق محفوظة." },
  name: { en: "Name", ar: "الاسم" },
  email: { en: "Email", ar: "البريد الإلكتروني" },
  message: { en: "Message", ar: "الرسالة" },
  send: { en: "Send Message", ar: "إرسال الرسالة" },
  phone: { en: "Phone", ar: "الهاتف" },
  address: { en: "Address", ar: "العنوان" },
  aboutUs: { en: "About Us", ar: "من نحن" },
  mission: { en: "Our Mission", ar: "مهمتنا" },
  vision: { en: "Our Vision", ar: "رؤيتنا" }
};

export const ABOUT_CONTENT = {
  description: {
    en: "Elite Engineering Services is a premier provider of industrial solutions in Egypt. We specialize in the full lifecycle of industrial plants—from the installation and commissioning of Asphalt, Concrete, and Crusher plants to advanced automation and solar energy integration. Our team of expert engineers is dedicated to optimizing your operations through preventive maintenance and smart control systems.",
    ar: "تعد شركة النخبة للخدمات الهندسية مزودًا رائدًا للحلول الصناعية في مصر. نحن متخصصون في الدورة الكاملة للمحطات الصناعية - بدءًا من تركيب وتشغيل محطات الأسفلت والخرسانة والكسارات، وصولاً إلى الأتمتة المتقدمة وتكامل الطاقة الشمسية. يكرس فريقنا من المهندسين الخبراء جهودهم لتحسين عملياتك من خلال الصيانة الوقائية وأنظمة التحكم الذكية."
  },
  mission: {
    en: "To deliver reliable, high-efficiency engineering solutions that empower industrial growth while ensuring sustainability through renewable energy adoption.",
    ar: "تقديم حلول هندسية موثوقة وعالية الكفاءة تمكن النمو الصناعي مع ضمان الاستدامة من خلال تبني الطاقة المتجددة."
  },
  vision: {
    en: "To be the leading engineering partner in the Middle East for industrial automation and plant infrastructure.",
    ar: "أن نكون الشريك الهندسي الرائد في الشرق الأوسط للأتمتة الصناعية والبنية التحتية للمصانع."
  }
};

export const SERVICES: ServiceItem[] = [
  {
    id: '1',
    title: { en: "Industrial Automation", ar: "الأتمتة الصناعية" },
    description: { en: "Expert PLC & SCADA programming, VFD integration, and sensor calibration for seamless production.", ar: "برمجة PLC و SCADA، دمج مغيرات السرعة (VFD)، ومعايرة الحساسات لإنتاج سلس." },
    iconName: 'cpu'
  },
  {
    id: '2',
    title: { en: "Plant Installation & Maintenance", ar: "تركيب وصيانة المحطات" },
    description: { en: "Complete installation, commissioning, and maintenance for Asphalt, Concrete, and Crusher plants.", ar: "تركيب وتشغيل وصيانة كاملة لمحطات الأسفلت والخرسانة والكسارات." },
    iconName: 'settings'
  },
  {
    id: '3',
    title: { en: "Solar Energy Projects", ar: "مشاريع الطاقة الشمسية" },
    description: { en: "Design, installation, and commissioning of solar energy systems for industrial and commercial use.", ar: "تصميم وتركيب وتشغيل أنظمة الطاقة الشمسية للاستخدام الصناعي والتجاري." },
    iconName: 'zap'
  },
  {
    id: '4',
    title: { en: "Electrical Engineering", ar: "الهندسة الكهربائية" },
    description: { en: "Electrical panel fabrication, power distribution, and preventive maintenance services.", ar: "تصنيع اللوحات الكهربائية، توزيع الطاقة، وخدمات الصيانة الوقائية." },
    iconName: 'tool'
  },
  {
    id: '5',
    title: { en: "Consultation & Spare Parts", ar: "الاستشارات وقطع الغيار" },
    description: { en: "Technical consultation for system optimization and supply of critical spare parts.", ar: "استشارات فنية لتحسين الأنظمة وتوفير قطع الغيار الأساسية." },
    iconName: 'code'
  }
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'p1',
    title: { en: "Asphalt Plant Automation", ar: "أتمتة محطة أسفلت" },
    category: { en: "Industrial Plants", ar: "محطات صناعية" },
    description: { en: "Full control system upgrade for a 160 T/H asphalt plant using Siemens PLC.", ar: "تحديث نظام التحكم الكامل لمحطة أسفلت بطاقة 160 طن/ساعة باستخدام PLC سيمنز." },
    imageUrl: "https://picsum.photos/id/204/800/600"
  },
  {
    id: 'p2',
    title: { en: "Solar Farm Installation", ar: "تركيب مزرعة طاقة شمسية" },
    category: { en: "Renewable Energy", ar: "طاقة متجددة" },
    description: { en: "Installation and commissioning of a 500kW solar plant for a factory in Obour City.", ar: "تركيب وتشغيل محطة طاقة شمسية بقدرة 500 كيلووات لمصنع في مدينة العبور." },
    imageUrl: "https://picsum.photos/id/973/800/600"
  },
  {
    id: 'p3',
    title: { en: "Concrete Batching Plant", ar: "محطة خلط خرسانة" },
    category: { en: "Installation", ar: "تركيبات" },
    description: { en: "Mechanical installation and electrical wiring of a central mix concrete plant.", ar: "التركيب الميكانيكي والتوصيل الكهربائي لمحطة خلط خرسانة مركزية." },
    imageUrl: "https://picsum.photos/id/192/800/600"
  },
  {
    id: 'p4',
    title: { en: "Crusher Control Panel", ar: "لوحة تحكم كسارة" },
    category: { en: "Electrical", ar: "كهرباء" },
    description: { en: "Fabrication of Main Distribution Board (MDB) and control panel for a stone crusher.", ar: "تصنيع لوحة التوزيع الرئيسية ولوحة التحكم لكسارة أحجار." },
    imageUrl: "https://picsum.photos/id/366/800/600"
  },
  {
    id: 'p5',
    title: { en: "Water Station VFD Retrofit", ar: "تحديث مغيرات السرعة لمحطة مياه" },
    category: { en: "Automation", ar: "أتمتة" },
    description: { en: "Energy saving retrofit installing VFDs for heavy-duty pumps.", ar: "تحديث لتوفير الطاقة بتركيب مغيرات سرعة (VFD) للمضخات الثقيلة." },
    imageUrl: "https://picsum.photos/id/1055/800/600"
  }
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 't1',
    name: { en: "Mohamed Ali", ar: "محمد علي" },
    role: { en: "Project Director, Road Construction Co.", ar: "مدير المشروع، شركة إنشاءات الطرق" },
    content: { en: "Elite Engineering revamped our asphalt plant controls perfectly. Production efficiency increased by 20%.", ar: "قامت النخبة بتحديث أنظمة التحكم في محطة الأسفلت لدينا بشكل مثالي. زادت كفاءة الإنتاج بنسبة 20%." }
  },
  {
    id: 't2',
    name: { en: "Khaled Ibrahim", ar: "خالد إبراهيم" },
    role: { en: "Factory Manager", ar: "مدير مصنع" },
    content: { en: "Their solar installation was professional and timely. We are saving significant energy costs now.", ar: "تركيبهم للطاقة الشمسية كان احترافياً وفي الموعد. نحن نوفر تكاليف طاقة كبيرة الآن." }
  }
];