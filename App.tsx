import React, { useState, createContext, useContext, useEffect } from 'react';
import { HashRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { Menu, X, Globe, Phone, Mail, MapPin, Zap, Cpu, Settings, Code, PenTool, ChevronRight, ArrowRight, CheckCircle, Users, Target } from 'lucide-react';
import { Language, ServiceItem, ProjectItem } from './types';
import { NAV_LINKS, LABELS, SERVICES, PROJECTS, TESTIMONIALS, PHONE_NUMBER, EMAIL, ADDRESS_EN, ADDRESS_AR, ABOUT_CONTENT } from './constants';

// --- Context ---
interface LanguageContextType {
  lang: Language;
  toggleLanguage: () => void;
}

const LanguageContext = createContext<LanguageContextType>({ lang: 'en', toggleLanguage: () => {} });

const useLanguage = () => useContext(LanguageContext);

// --- Components ---

const Navbar: React.FC = () => {
  const { lang, toggleLanguage } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="sticky top-0 z-50 bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20">
          <div className="flex items-center">
            <Link to="/" className="flex-shrink-0 flex items-center">
              <Zap className="h-8 w-8 text-secondary" />
              <span className="ml-2 text-2xl font-bold text-primary tracking-tight">
                ELITE<span className="text-secondary">ENG</span>
              </span>
            </Link>
          </div>
          
          <div className="hidden md:flex items-center space-x-8 rtl:space-x-reverse">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  isActive(link.path) ? 'text-secondary font-bold' : 'text-gray-600 hover:text-secondary'
                }`}
              >
                {link.label[lang]}
              </Link>
            ))}
            <button
              onClick={toggleLanguage}
              className="flex items-center px-3 py-1 bg-gray-100 rounded-full text-gray-700 hover:bg-gray-200 transition"
            >
              <Globe className="w-4 h-4 mr-1 rtl:ml-1" />
              <span className="text-xs font-bold">{lang === 'en' ? 'AR' : 'EN'}</span>
            </button>
            <Link to="/contact" className="bg-secondary text-white px-5 py-2 rounded-lg hover:bg-blue-800 transition shadow-lg">
              {LABELS.getQuote[lang]}
            </Link>
          </div>

          <div className="flex items-center md:hidden">
            <button onClick={toggleLanguage} className="mr-4 rtl:ml-4 text-gray-600">
               <span className="font-bold">{lang === 'en' ? 'AR' : 'EN'}</span>
            </button>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-gray-500 hover:bg-gray-100 focus:outline-none"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className={`block px-3 py-2 rounded-md text-base font-medium ${
                  isActive(link.path) ? 'text-secondary bg-gray-50' : 'text-gray-600 hover:text-secondary hover:bg-gray-50'
                }`}
              >
                {link.label[lang]}
              </Link>
            ))}
            <Link to="/contact" onClick={() => setIsOpen(false)} className="block w-full text-center bg-secondary text-white px-3 py-3 rounded-md mt-4">
              {LABELS.getQuote[lang]}
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
};

const Footer: React.FC = () => {
  const { lang } = useLanguage();
  return (
    <footer className="bg-primary text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center mb-4">
              <Zap className="h-8 w-8 text-secondary" />
              <span className="ml-2 text-2xl font-bold text-white">
                ELITE<span className="text-secondary">ENG</span>
              </span>
            </div>
            <p className="text-sm leading-6 max-w-sm text-gray-400">
              {LABELS.heroSubtitle[lang]}
            </p>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">{LABELS.ourServices[lang]}</h3>
            <ul className="space-y-2">
              {SERVICES.slice(0, 4).map(s => (
                <li key={s.id}>
                  <Link to="/services" className="text-sm hover:text-secondary transition">{s.title[lang]}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">{LABELS.contactUs[lang]}</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start">
                <Phone className="h-5 w-5 mr-2 rtl:ml-2 text-secondary shrink-0" />
                <span dir="ltr">{PHONE_NUMBER}</span>
              </li>
              <li className="flex items-start">
                <Mail className="h-5 w-5 mr-2 rtl:ml-2 text-secondary shrink-0" />
                <span>{EMAIL}</span>
              </li>
              <li className="flex items-start">
                <MapPin className="h-5 w-5 mr-2 rtl:ml-2 text-secondary shrink-0" />
                <span>{lang === 'en' ? ADDRESS_EN : ADDRESS_AR}</span>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-8 pt-8 border-t border-gray-700 text-center text-sm text-gray-500">
          {LABELS.copyright[lang]}
        </div>
      </div>
    </footer>
  );
};

const ServiceCard: React.FC<{ item: ServiceItem }> = ({ item }) => {
  const { lang } = useLanguage();
  const Icon = {
    zap: Zap,
    cpu: Cpu,
    settings: Settings,
    code: Code,
    tool: PenTool
  }[item.iconName];

  return (
    <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition duration-300 border border-gray-100 group">
      <div className="w-14 h-14 bg-blue-50 rounded-lg flex items-center justify-center mb-6 group-hover:bg-secondary transition duration-300">
        <Icon className="h-8 w-8 text-secondary group-hover:text-white transition duration-300" />
      </div>
      <h3 className="text-xl font-bold text-gray-900 mb-3">{item.title[lang]}</h3>
      <p className="text-gray-600 leading-relaxed">{item.description[lang]}</p>
    </div>
  );
};

const ProjectCard: React.FC<{ item: ProjectItem }> = ({ item }) => {
  const { lang } = useLanguage();
  return (
    <div className="group relative overflow-hidden rounded-xl shadow-lg bg-white">
      <img 
        src={item.imageUrl} 
        alt={item.title[lang]} 
        className="w-full h-64 object-cover transform group-hover:scale-110 transition duration-500"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-primary/90 to-transparent opacity-0 group-hover:opacity-100 transition duration-300 flex flex-col justify-end p-6">
        <span className="text-secondary font-bold text-sm mb-1 uppercase tracking-wider">{item.category[lang]}</span>
        <h3 className="text-white text-xl font-bold mb-2">{item.title[lang]}</h3>
        <p className="text-gray-200 text-sm">{item.description[lang]}</p>
      </div>
    </div>
  );
};

// --- Pages ---

const Home: React.FC = () => {
  const { lang } = useLanguage();
  
  return (
    <>
      {/* Hero Section */}
      <div className="relative bg-primary overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src="https://picsum.photos/id/195/1920/1080" 
            alt="Engineering" 
            className="w-full h-full object-cover opacity-20"
          />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
          <div className="lg:w-2/3">
            <h1 className="text-4xl md:text-6xl font-extrabold text-white tracking-tight leading-tight mb-6">
              {LABELS.heroTitle[lang]}
            </h1>
            <p className="text-lg md:text-xl text-gray-300 mb-8 leading-relaxed max-w-2xl">
              {LABELS.heroSubtitle[lang]}
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/contact" className="bg-accent text-white font-bold py-3 px-8 rounded-lg hover:bg-orange-600 transition text-center shadow-lg hover:shadow-orange-500/30">
                {LABELS.getQuote[lang]}
              </Link>
              <Link to="/services" className="bg-transparent border-2 border-white text-white font-bold py-3 px-8 rounded-lg hover:bg-white hover:text-primary transition text-center">
                {LABELS.readMore[lang]}
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Services Preview */}
      <section className="py-16 md:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">{LABELS.ourServices[lang]}</h2>
            <div className="w-24 h-1 bg-secondary mx-auto"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {SERVICES.slice(0, 3).map(s => <ServiceCard key={s.id} item={s} />)}
          </div>
          <div className="text-center mt-12">
            <Link to="/services" className="inline-flex items-center text-secondary font-bold hover:text-blue-900 transition">
              {LABELS.readMore[lang]} <ArrowRight className="w-4 h-4 ml-1 rtl:rotate-180" />
            </Link>
          </div>
        </div>
      </section>

      {/* Stats/Features Banner */}
      <section className="py-12 bg-secondary text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold mb-2">10+</div>
              <div className="text-blue-200 text-sm uppercase tracking-wide">Years Experience</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">150+</div>
              <div className="text-blue-200 text-sm uppercase tracking-wide">Projects Done</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">24/7</div>
              <div className="text-blue-200 text-sm uppercase tracking-wide">Support</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">100%</div>
              <div className="text-blue-200 text-sm uppercase tracking-wide">Satisfaction</div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Preview */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12">
            <div className="mb-4 md:mb-0">
              <h2 className="text-3xl md:text-4xl font-bold text-primary mb-2">{LABELS.featuredProjects[lang]}</h2>
              <div className="w-24 h-1 bg-secondary"></div>
            </div>
            <Link to="/projects" className="text-secondary font-bold hover:text-blue-900 transition flex items-center">
              {LABELS.viewAll[lang]} <ChevronRight className="w-5 h-5 rtl:rotate-180" />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
             {PROJECTS.slice(0, 3).map(p => <ProjectCard key={p.id} item={p} />)}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-primary mb-16">{LABELS.testimonials[lang]}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {TESTIMONIALS.map(t => (
              <div key={t.id} className="bg-white p-8 rounded-xl shadow-md border-t-4 border-secondary relative">
                <div className="text-4xl text-gray-200 absolute top-4 left-4 font-serif">"</div>
                <p className="text-gray-600 italic mb-6 relative z-10">{t.content[lang]}</p>
                <div className="flex items-center">
                  <div className="w-10 h-10 rounded-full bg-gray-200 mr-3 rtl:ml-3 flex items-center justify-center font-bold text-gray-500">
                    {t.name.en.charAt(0)}
                  </div>
                  <div>
                    <div className="font-bold text-primary">{t.name[lang]}</div>
                    <div className="text-sm text-gray-500">{t.role[lang]}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

const AboutPage: React.FC = () => {
  const { lang } = useLanguage();
  return (
    <div className="bg-white min-h-screen">
      {/* Header */}
      <div className="bg-primary text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-bold mb-4">{LABELS.aboutUs[lang]}</h1>
          <div className="w-20 h-1 bg-secondary mx-auto"></div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
           <div>
             <img 
               src="https://picsum.photos/id/180/800/600" 
               alt="About Elite Engineering" 
               className="rounded-xl shadow-2xl w-full object-cover h-96"
             />
           </div>
           <div className="space-y-8">
             <div>
               <h2 className="text-3xl font-bold text-primary mb-4 flex items-center">
                 <Users className="w-8 h-8 text-secondary mr-3 rtl:ml-3" />
                 {LABELS.aboutUs[lang]}
               </h2>
               <p className="text-lg text-gray-600 leading-relaxed">
                 {ABOUT_CONTENT.description[lang]}
               </p>
             </div>
             
             <div className="bg-gray-50 p-6 rounded-lg border-l-4 border-secondary rtl:border-r-4 rtl:border-l-0">
                <h3 className="text-xl font-bold text-primary mb-2 flex items-center">
                  <Target className="w-6 h-6 text-secondary mr-2 rtl:ml-2" />
                  {LABELS.mission[lang]}
                </h3>
                <p className="text-gray-600">{ABOUT_CONTENT.mission[lang]}</p>
             </div>

             <div className="bg-gray-50 p-6 rounded-lg border-l-4 border-accent rtl:border-r-4 rtl:border-l-0">
                <h3 className="text-xl font-bold text-primary mb-2 flex items-center">
                   <Zap className="w-6 h-6 text-accent mr-2 rtl:ml-2" />
                   {LABELS.vision[lang]}
                </h3>
                <p className="text-gray-600">{ABOUT_CONTENT.vision[lang]}</p>
             </div>
           </div>
        </div>
      </div>
    </div>
  );
};

const ServicesPage: React.FC = () => {
  const { lang } = useLanguage();
  return (
    <div className="py-16 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold text-primary mb-12 text-center">{LABELS.ourServices[lang]}</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES.map(s => <ServiceCard key={s.id} item={s} />)}
        </div>
      </div>
    </div>
  );
};

const ProjectsPage: React.FC = () => {
  const { lang } = useLanguage();
  return (
    <div className="py-16 bg-white min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold text-primary mb-12 text-center">{LABELS.featuredProjects[lang]}</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {PROJECTS.map(p => <ProjectCard key={p.id} item={p} />)}
        </div>
      </div>
    </div>
  );
};

const ContactPage: React.FC = () => {
  const { lang } = useLanguage();
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert(lang === 'en' ? "Message Sent (Demo)" : "تم الإرسال (تجريبي)");
  };

  return (
    <div className="py-16 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold text-primary mb-12 text-center">{LABELS.contactUs[lang]}</h1>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          
          {/* Info */}
          <div className="bg-primary text-white p-8 rounded-2xl shadow-xl">
             <h2 className="text-2xl font-bold mb-6 text-white">{lang === 'en' ? "Get In Touch" : "تواصل معنا"}</h2>
             <p className="mb-8 text-blue-200">
               {lang === 'en' 
                 ? "Ready to start your next industrial project? Contact us for a consultation or quote today."
                 : "جاهز لبدء مشروعك الصناعي القادم؟ اتصل بنا للحصول على استشارة أو عرض سعر اليوم."}
             </p>
             <div className="space-y-6">
                <div className="flex items-start">
                  <Phone className="w-6 h-6 text-accent mt-1 mr-4 rtl:ml-4 rtl:mr-0" />
                  <div>
                    <h3 className="font-bold text-lg">{LABELS.phone[lang]}</h3>
                    <p dir="ltr" className="text-blue-100">{PHONE_NUMBER}</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <Mail className="w-6 h-6 text-accent mt-1 mr-4 rtl:ml-4 rtl:mr-0" />
                  <div>
                    <h3 className="font-bold text-lg">{LABELS.email[lang]}</h3>
                    <p className="text-blue-100">{EMAIL}</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <MapPin className="w-6 h-6 text-accent mt-1 mr-4 rtl:ml-4 rtl:mr-0" />
                  <div>
                    <h3 className="font-bold text-lg">{LABELS.address[lang]}</h3>
                    <p className="text-blue-100">{lang === 'en' ? ADDRESS_EN : ADDRESS_AR}</p>
                  </div>
                </div>
             </div>
          </div>

          {/* Form */}
          <div className="bg-white p-8 rounded-2xl shadow-lg">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">{LABELS.name[lang]}</label>
                <input type="text" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-secondary focus:border-transparent outline-none transition" placeholder="..." required />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">{LABELS.email[lang]}</label>
                <input type="email" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-secondary focus:border-transparent outline-none transition" placeholder="name@company.com" required />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">{LABELS.message[lang]}</label>
                <textarea rows={4} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-secondary focus:border-transparent outline-none transition" placeholder="..." required></textarea>
              </div>
              <button type="submit" className="w-full bg-secondary text-white font-bold py-3 rounded-lg hover:bg-blue-800 transition shadow-lg">
                {LABELS.send[lang]}
              </button>
            </form>
          </div>

        </div>
        
        {/* Map Section */}
        <div className="mt-12 rounded-2xl overflow-hidden shadow-lg h-96">
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3453.191766008934!2d31.2357!3d30.0444!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14583fa60b21beeb%3A0x79df74f1f7d16266!2sCairo%2C%20Cairo%20Governorate%2C%20Egypt!5e0!3m2!1sen!2sus!4v1645555555555!5m2!1sen!2sus"
            width="100%" 
            height="100%" 
            style={{ border: 0 }} 
            allowFullScreen 
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Google Map"
          ></iframe>
        </div>
      </div>
    </div>
  );
};

// --- App Container ---

const App: React.FC = () => {
  const [lang, setLang] = useState<Language>('en');

  const toggleLanguage = () => {
    setLang(prev => prev === 'en' ? 'ar' : 'en');
  };

  useEffect(() => {
    // Handle RTL/LTR direction on body or root
    const root = document.getElementById('root');
    if (root) {
      root.dir = lang === 'ar' ? 'rtl' : 'ltr';
      root.className = lang === 'ar' ? 'font-arabic' : 'font-sans';
    }
    // Optional: Update HTML lang attribute
    document.documentElement.lang = lang;
  }, [lang]);

  return (
    <LanguageContext.Provider value={{ lang, toggleLanguage }}>
      <Router>
        <div className={`min-h-screen flex flex-col ${lang === 'ar' ? 'text-right' : 'text-left'}`}>
          <Navbar />
          <main className="flex-grow">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/services" element={<ServicesPage />} />
              <Route path="/projects" element={<ProjectsPage />} />
              <Route path="/contact" element={<ContactPage />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </Router>
    </LanguageContext.Provider>
  );
};

export default App;