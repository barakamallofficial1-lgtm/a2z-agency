import React, { useState } from 'react';
import { Menu, X, Globe, ArrowRight, Code, BarChart, PenTool, Mail, Phone, MapPin } from 'lucide-react';

// --- المكونات (Components) مدمجة في ملف واحد للسرعة ---

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [lang, setLang] = useState<'EN' | 'AR'>('EN');

  const content = {
    EN: {
      nav: ['Home', 'Services', 'Portfolio', 'Contact'],
      hero: {
        title: "From Concept to Conversion",
        subtitle: "Your all-in-one partner for Branding, Digital Marketing, and Web Development.",
        cta: "Get Free Consultation"
      },
      services: [
        { title: "Web Development", icon: <Code />, desc: "Modern, fast, and responsive websites built with React & Next.js." },
        { title: "Digital Marketing", icon: <BarChart />, desc: "Data-driven campaigns that maximize your ROI and reach." },
        { title: "Branding Identity", icon: <PenTool />, desc: "Unique visual identities that make your brand unforgettable." }
      ],
      contact: {
        title: "Ready to Grow?",
        btn: "Send Message"
      }
    },
    AR: {
      nav: ['الرئيسية', 'خدماتنا', 'أعمالنا', 'تواصل معنا'],
      hero: {
        title: "من مجرد فكرة.. إلى قصة نجاح",
        subtitle: "شريكك المتكامل في العلامة التجارية، التسويق الرقمي، وتطوير المواقع.",
        cta: "احصل على استشارة مجانية"
      },
      services: [
        { title: "تطوير المواقع", icon: <Code />, desc: "مواقع عصرية وسريعة مبنية بأحدث تقنيات الويب." },
        { title: "التسويق الرقمي", icon: <BarChart />, desc: "حملات إعلانية مدروسة لضمان أعلى عائد على الاستثمار." },
        { title: "الهوية البصرية", icon: <PenTool />, desc: "تصاميم فريدة تجعل علامتك التجارية لا تُنسى." }
      ],
      contact: {
        title: "جاهز للنمو؟",
        btn: "أرسل رسالة"
      }
    }
  };

  const t = content[lang];
  const dir = lang === 'AR' ? 'rtl' : 'ltr';

  return (
    <div className={`min-h-screen bg-slate-50 text-slate-900 font-sans ${dir}`} dir={dir}>
      
      {/* Navbar */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="text-2xl font-bold text-blue-700">A2Z<span className="text-yellow-500">.</span></div>
            
            {/* Desktop Menu */}
            <div className="hidden md:flex items-center space-x-8 rtl:space-x-reverse">
              {t.nav.map((item) => (
                <a key={item} href={`#${item}`} className="text-slate-600 hover:text-blue-600 transition-colors cursor-pointer">{item}</a>
              ))}
              <button onClick={() => setLang(lang === 'EN' ? 'AR' : 'EN')} className="flex items-center gap-1 px-3 py-1 bg-slate-100 rounded-full hover:bg-slate-200 text-sm">
                <Globe size={16} /> {lang}
              </button>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden flex items-center gap-4">
               <button onClick={() => setLang(lang === 'EN' ? 'AR' : 'EN')} className="text-sm font-bold text-slate-600">{lang}</button>
              <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-slate-600">
                {isMenuOpen ? <X /> : <Menu />}
              </button>
            </div>
          </div>
        </div>
        
        {/* Mobile Menu Dropdown */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-b border-slate-100 p-4">
            {t.nav.map((item) => (
              <a key={item} href="#" className="block py-2 text-slate-600 font-medium">{item}</a>
            ))}
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="relative bg-slate-900 text-white py-24 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-900 to-slate-900 opacity-90"></div>
        <div className="max-w-7xl mx-auto px-4 relative z-10 text-center">
          <h1 className="text-5xl md:text-7xl font-extrabold mb-6 leading-tight text-transparent bg-clip-text bg-gradient-to-r from-white to-blue-200">
            {t.hero.title}
          </h1>
          <p className="text-xl md:text-2xl text-slate-300 mb-10 max-w-3xl mx-auto">
            {t.hero.subtitle}
          </p>
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-full font-bold text-lg transition-all transform hover:scale-105 shadow-lg flex items-center gap-2 mx-auto">
            {t.hero.cta} <ArrowRight size={20} />
          </button>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-16 text-slate-800">{lang === 'EN' ? 'Our Services' : 'خدماتنا المتميزة'}</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {t.services.map((service, idx) => (
              <div key={idx} className="p-8 bg-slate-50 rounded-2xl hover:shadow-xl transition-shadow border border-slate-100 group">
                <div className="w-14 h-14 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center mb-6 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                  {service.icon}
                </div>
                <h3 className="text-xl font-bold mb-4 text-slate-800">{service.title}</h3>
                <p className="text-slate-600 leading-relaxed">{service.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer/Contact Simple */}
      <footer className="bg-slate-950 text-slate-400 py-12 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-2 gap-8">
          <div>
            <h3 className="text-2xl font-bold text-white mb-4">A2Z Agency</h3>
            <p className="max-w-xs">Innovating the future of digital marketing in the Middle East.</p>
          </div>
          <div className={`flex flex-col gap-4 ${lang === 'AR' ? 'md:items-start' : 'md:items-end'}`}>
            <div className="flex items-center gap-2"><Mail size={18} /> contact@a2z.com</div>
            <div className="flex items-center gap-2"><Phone size={18} /> +20 123 456 7890</div>
            <div className="flex items-center gap-2"><MapPin size={18} /> Cairo, Egypt</div>
          </div>
        </div>
        <div className="text-center mt-12 text-sm text-slate-600">
          © 2025 A2Z Agency. All rights reserved.
        </div>
      </footer>
    </div>
  );
}