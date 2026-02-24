import { useState, useEffect } from 'react';
import { Menu, X, Globe, Truck, MapPin, Phone, Mail, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

type Language = 'hr' | 'en';

const translations = {
  hr: {
    nav: { home: 'Početna', about: 'O nama', services: 'Usluge', contact: 'Kontakt' },
    hero: {
      title: 'NN GLOBAL TRADE',
      subtitle: 'Pouzdan transport i logistika',
      desc: 'Domaći i međunarodni transport robe širom Hrvatske i Europe.',
      cta: 'Kontaktirajte nas'
    },
    about: {
      title: 'O nama',
      text: 'NN GLOBAL TRADE d.o.o. je transportna tvrtka sa sjedištem u Borovu, Hrvatska. Bavimo se domaćim i međunarodnim prijevozom robe, pružajući pouzdana i sigurna logistička rješenja našim klijentima. Fokusirani smo na profesionalnost, točnost i kvalitetnu uslugu.'
    },
    services: {
      title: 'Naše usluge',
      intl: {
        title: 'Međunarodni transport',
        desc: 'Siguran i brz prijevoz robe diljem Europe. Naša mreža partnera osigurava vrhunsku uslugu bez obzira na destinaciju.'
      },
      dom: {
        title: 'Domaći transport',
        desc: 'Pouzdan prijevoz robe na području cijele Hrvatske. Jamčimo točnost i sigurnost svake pošiljke.'
      },
      log: {
        title: 'Logističke usluge',
        desc: 'Kompletna logistička podrška prilagođena vašim potrebama. Optimiziramo vaš opskrbni lanac za maksimalnu efikasnost.'
      }
    },
    contact: {
      title: 'Kontaktirajte nas',
      address: 'Adresa',
      phone: 'Telefon',
      email: 'Email'
    },
    footer: {
      rights: '© 2026 NN GLOBAL TRADE d.o.o. Sva prava pridržana.'
    }
  },
  en: {
    nav: { home: 'Home', about: 'About', services: 'Services', contact: 'Contact' },
    hero: {
      title: 'NN GLOBAL TRADE',
      subtitle: 'Reliable Transport and Logistics',
      desc: 'Domestic and international cargo transport across Croatia and Europe.',
      cta: 'Contact Us'
    },
    about: {
      title: 'About Us',
      text: 'NN GLOBAL TRADE d.o.o. is a transport company based in Borovo, Croatia. We specialize in domestic and international cargo transportation, providing reliable and secure logistics solutions to our clients. Our focus is on professionalism, punctuality and quality service.'
    },
    services: {
      title: 'Our Services',
      intl: {
        title: 'International Transport',
        desc: 'Secure and fast cargo transportation across Europe. Our network of partners ensures top-quality service regardless of the destination.'
      },
      dom: {
        title: 'Domestic Transport',
        desc: 'Reliable cargo transportation throughout Croatia. We guarantee punctuality and safety for every shipment.'
      },
      log: {
        title: 'Logistics Services',
        desc: 'Complete logistics support tailored to your needs. We optimize your supply chain for maximum efficiency.'
      }
    },
    contact: {
      title: 'Contact Us',
      address: 'Address',
      phone: 'Phone',
      email: 'Email'
    },
    footer: {
      rights: '© 2026 NN GLOBAL TRADE d.o.o. All rights reserved.'
    }
  }
};

export default function App() {
  const [lang, setLang] = useState<Language>('hr');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const t = translations[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  return (
    <div className="min-h-screen font-sans text-slate-900 bg-white">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-[#001f3f] text-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex-shrink-0 flex items-center">
              <img src="NNlogo.png" alt="NN GLOBAL TRADE logo" className="h-16 w-auto" />
            </div>
            
            <nav className="hidden md:flex space-x-8 items-center">
              {Object.entries(t.nav).map(([key, label]) => (
                <button
                  key={key}
                  onClick={() => scrollToSection(key === 'home' ? 'home' : key)}
                  className="hover:text-blue-300 transition-colors cursor-pointer"
                >
                  {label}
                </button>
              ))}
              <div className="ml-4 flex items-center border-l border-white/20 pl-4 space-x-2 text-sm font-medium">
                <button 
                  onClick={() => setLang('hr')}
                  className={`cursor-pointer hover:text-blue-300 transition-colors ${lang === 'hr' ? 'font-bold text-blue-300' : ''}`}
                >
                  HR
                </button>
                <span className="opacity-50">|</span>
                <button 
                  onClick={() => setLang('en')}
                  className={`cursor-pointer hover:text-blue-300 transition-colors ${lang === 'en' ? 'font-bold text-blue-300' : ''}`}
                >
                  EN
                </button>
              </div>
            </nav>

            <div className="md:hidden flex items-center">
              <button 
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="p-2 rounded-md hover:bg-blue-900 focus:outline-none"
              >
                {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-[#001f3f] border-t border-white/10 px-4 pt-2 pb-6 space-y-2 overflow-hidden"
            >
              {Object.entries(t.nav).map(([key, label]) => (
                <button
                  key={key}
                  onClick={() => scrollToSection(key === 'home' ? 'home' : key)}
                  className="block w-full text-left px-3 py-2 rounded-md hover:bg-blue-900"
                >
                  {label}
                </button>
              ))}
              <div className="flex space-x-4 px-3 py-2 border-t border-white/10 mt-2 pt-4">
                <button 
                  onClick={() => { setLang('hr'); setIsMenuOpen(false); }}
                  className={`${lang === 'hr' ? 'font-bold text-blue-300' : ''}`}
                >
                  HR
                </button>
                <button 
                  onClick={() => { setLang('en'); setIsMenuOpen(false); }}
                  className={`${lang === 'en' ? 'font-bold text-blue-300' : ''}`}
                >
                  EN
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <main>
        {/* Hero Section */}
        <section id="home" className="relative bg-gradient-to-r from-[#001f3f] to-[#0074D9] py-32 md:py-48 flex items-center justify-center text-center text-white px-4 overflow-hidden">
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none">
            <img 
              src="NNlogo.png" 
              alt="" 
              className="w-full max-w-3xl opacity-[0.08] grayscale brightness-[2] blur-[2px] transform scale-110 md:scale-125" 
            />
          </div>
          
          <div className="max-w-4xl mx-auto relative z-10">
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-5xl md:text-7xl font-bold tracking-[0.05em] font-display uppercase leading-tight"
            >
              {t.hero.title}
            </motion.h1>
            <div className="w-24 h-[2px] bg-[#0074D9] mx-auto mt-4 mb-6"></div>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-2xl md:text-4xl font-semibold mb-6 opacity-95"
            >
              {t.hero.subtitle}
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-lg md:text-xl mb-10 opacity-80 font-light max-w-2xl mx-auto"
            >
              {t.hero.desc}
            </motion.p>
            <motion.button 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              onClick={() => scrollToSection('contact')}
              className="inline-block bg-[#0074D9] hover:bg-blue-500 text-white font-semibold px-8 py-4 rounded-lg transition-all transform hover:scale-105 shadow-lg cursor-pointer"
            >
              {t.hero.cta}
            </motion.button>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-2 gap-16 items-center">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <h2 className="text-3xl font-bold text-[#001f3f] mb-6 border-b-4 border-[#0074D9] inline-block pb-2">
                  {t.about.title}
                </h2>
                <p className="text-lg leading-relaxed text-slate-700">
                  {t.about.text}
                </p>
              </motion.div>
              <motion.div 
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="rounded-2xl overflow-hidden shadow-2xl"
              >
                <img 
                  src="https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&q=80&w=800&h=600" 
                  alt="Modern logistics truck on highway" 
                  className="w-full h-full object-cover" 
                />
              </motion.div>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section id="services" className="py-24 bg-slate-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold text-[#001f3f]">{t.services.title}</h2>
              <div className="w-20 h-1 bg-[#0074D9] mx-auto mt-4"></div>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              {/* Service 1 */}
              <motion.div 
                whileHover={{ y: -10 }}
                className="bg-white p-8 rounded-xl shadow-sm hover:shadow-xl transition-all border border-slate-100 group"
              >
                <div className="w-14 h-14 bg-blue-50 rounded-lg flex items-center justify-center mb-6 group-hover:bg-[#0074D9] transition-colors">
                  <Globe className="w-8 h-8 text-[#0074D9] group-hover:text-white" />
                </div>
                <h3 className="text-xl font-bold text-[#001f3f] mb-4">{t.services.intl.title}</h3>
                <p className="text-slate-600 leading-relaxed">{t.services.intl.desc}</p>
              </motion.div>
              {/* Service 2 */}
              <motion.div 
                whileHover={{ y: -10 }}
                className="bg-white p-8 rounded-xl shadow-sm hover:shadow-xl transition-all border border-slate-100 group"
              >
                <div className="w-14 h-14 bg-blue-50 rounded-lg flex items-center justify-center mb-6 group-hover:bg-[#0074D9] transition-colors">
                  <Truck className="w-8 h-8 text-[#0074D9] group-hover:text-white" />
                </div>
                <h3 className="text-xl font-bold text-[#001f3f] mb-4">{t.services.dom.title}</h3>
                <p className="text-slate-600 leading-relaxed">{t.services.dom.desc}</p>
              </motion.div>
              {/* Service 3 */}
              <motion.div 
                whileHover={{ y: -10 }}
                className="bg-white p-8 rounded-xl shadow-sm hover:shadow-xl transition-all border border-slate-100 group"
              >
                <div className="w-14 h-14 bg-blue-50 rounded-lg flex items-center justify-center mb-6 group-hover:bg-[#0074D9] transition-colors">
                  <ChevronRight className="w-8 h-8 text-[#0074D9] group-hover:text-white" />
                </div>
                <h3 className="text-xl font-bold text-[#001f3f] mb-4">{t.services.log.title}</h3>
                <p className="text-slate-600 leading-relaxed">{t.services.log.desc}</p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-2 gap-16">
              <div>
                <h2 className="text-3xl font-bold text-[#001f3f] mb-8">{t.contact.title}</h2>
                <div className="space-y-6">
                  <div className="flex items-start space-x-4">
                    <div className="text-[#0074D9] mt-1">
                      <MapPin className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900">{t.contact.address}</h4>
                      <p className="text-slate-600">Veselina Stojakovića 12, 32227 Borovo, Hrvatska</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-4">
                    <div className="text-[#0074D9] mt-1">
                      <Phone className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900">{t.contact.phone}</h4>
                      <p className="text-slate-600">+385 (0)91 607 1240</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-4">
                    <div className="text-[#0074D9] mt-1">
                      <Mail className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900">{t.contact.email}</h4>
                      <p className="text-slate-600">nnglobaltrd@gmail.com</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="h-[400px] rounded-2xl overflow-hidden shadow-lg border border-slate-100">
                <iframe 
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2799.41873404558!2d18.970555576856525!3d45.3807499710733!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x475c900669696969%3A0x6969696969696969!2sVeselina%20Stojakovi%C4%87a%2012%2C%2032227%2C%20Borovo%2C%20Croatia!5e0!3m2!1sen!2shr!4v1708530000000!5m2!1sen!2shr" 
                  width="100%" 
                  height="100%" 
                  style={{ border: 0 }} 
                  allowFullScreen 
                  loading="lazy" 
                  referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#001f3f] text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <img src="NNlogo.png" alt="NN GLOBAL TRADE logo" className="h-14 w-auto mx-auto mb-6" />
          <p className="text-slate-400 text-sm">{t.footer.rights}</p>
        </div>
      </footer>
    </div>
  );
}
