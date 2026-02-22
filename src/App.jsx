import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import {
  Scale,
  Briefcase,
  ShieldCheck,
  Gavel,
  ChevronRight,
  ArrowUpRight,
  Menu,
  X,
  Linkedin,
  Clock,
  CheckCircle2,
  FileSearch,
  Users,
  MessageCircle,
  Send,
  Mail,
  Smartphone
} from 'lucide-react';

const App = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const yRange = useTransform(scrollYProgress, [0, 0.2], [0, -40]);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const fadeInUp = {
    initial: { opacity: 0, y: 24 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] }
  };

  const stagger = {
    whileInView: { transition: { staggerChildren: 0.08 } }
  };

  return (
    <div className="layout-root">
      {/* Navigation */}
      <nav className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
        <div className="container navbar__container">
          <a href="#" className="navbar__brand">
            <div className="navbar__logo">
              <Scale size={20} color="#080808" />
            </div>
            <span className="navbar__name">Vanguarda <span className="text-gold">Jurídica</span></span>
          </a>

          <div className="navbar__links desktop-only">
            <a href="#advocacia" className="navbar__link">Escritório</a>
            <a href="#atuacao" className="navbar__link">Atuação</a>
            <a href="#metodo" className="navbar__link">Metodologia</a>
            <button className="btn btn--primary" style={{ padding: '12px 24px', fontSize: '0.75rem' }}>
              Consulta Privada
            </button>
          </div>

          <button
            className="mobile-toggle"
            style={{
              display: 'none',
              background: 'none',
              border: 'none',
              color: '#fff',
              cursor: 'pointer'
            }}
            onClick={() => setMobileMenuOpen(true)}
          >
            <Menu size={28} />
          </button>
        </div>
      </nav>

      <main>
        {/* SIMPLIFIED HERO SECTION */}
        <section className="hero" id="escritorio">
          <div className="container hero__content">
            <motion.div
              initial="initial"
              whileInView="whileInView"
              variants={stagger}
            >
              <motion.span variants={fadeInUp} className="text-upper text-gold" style={{ display: 'block', marginBottom: '20px' }}>
                Padrão de Excelência em Advocacia
              </motion.span>
              <motion.h1 variants={fadeInUp} className="heading-xl hero__title">
                Segurança <br />
                <span className="text-gold">Absoluta</span> e <br />
                Estratégica.
              </motion.h1>
              <motion.p variants={fadeInUp} className="hero__subtitle text-dim" style={{ margin: '0 auto 40px' }}>
                Desenvolvemos soluções de alta complexidade para demandas que exigem
                o máximo de sigilo, rigor técnico e inteligência institucional.
              </motion.p>
              <motion.div variants={fadeInUp} className="hero__actions">
                <button className="btn btn--primary">
                  Falar com Especialista
                </button>
                <button className="btn btn--outline">
                  Áreas de Atuação <ChevronRight size={18} />
                </button>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* FOUNDER SECTION (Dedicated stability) */}
        <section className="section founder-section">
          <div className="container founder-grid">
            <motion.div
              initial="initial"
              whileInView="whileInView"
              variants={fadeInUp}
              className="founder__image-wrapper"
            >
              <img
                src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=1200"
                alt="Dr. Lucas Alcantara"
                className="founder__image"
              />
            </motion.div>
            <motion.div
              initial="initial"
              whileInView="whileInView"
              variants={stagger}
            >
              <motion.span variants={fadeInUp} className="text-upper text-gold">Sócio-Fundador</motion.span>
              <motion.h2 variants={fadeInUp} className="heading-lg" style={{ marginTop: '10px' }}>Dr. Lucas Alcantara</motion.h2>
              <motion.p variants={fadeInUp} className="text-dim" style={{ marginTop: '30px', fontSize: '1.1rem' }}>
                Especialista em Direito Societário e Planejamento Sucessório, com mais de 15 anos
                de atuação focada na proteção de ativos e gestão de crises institucionais.
                Lidera a Vanguarda Jurídica com um compromisso inabalável com a excelência.
              </motion.p>
              <motion.div variants={fadeInUp} style={{ marginTop: '40px' }}>
                <button className="btn btn--outline">
                  Ver Perfil LinkedIn <Linkedin size={18} />
                </button>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* SERVICES SECTION */}
        <section id="atuacao" className="section">
          <div className="container">
            <div style={{ marginBottom: '80px', maxWidth: '700px' }}>
              <span className="text-upper text-gold">Expertise de Elite</span>
              <h2 className="heading-lg" style={{ marginTop: '20px' }}>Atuação Estratégica</h2>
            </div>

            <div className="services-grid">
              <motion.div initial="initial" whileInView="whileInView" variants={fadeInUp} className="service-card service-card--large">
                <div className="service-card__icon"><Briefcase size={28} /></div>
                <h3 className="heading-md service-card__title">Empresarial & Societário</h3>
                <p className="text-dim">Consultoria preventiva e contenciosa especializada em fusões, aquisições e estruturação de holdings patrimoniais complexas.</p>
                <div className="service-card__footer">
                  <a href="#" className="text-upper text-gold" style={{ textDecoration: 'none' }}>Saber mais <ArrowUpRight size={14} /></a>
                </div>
              </motion.div>

              <motion.div initial="initial" whileInView="whileInView" variants={fadeInUp} className="service-card">
                <div className="service-card__icon"><ShieldCheck size={28} /></div>
                <h3 className="heading-md service-card__title">Previdenciário</h3>
                <p className="text-dim">Planejamento para regimes de alta renda e previdência privada customizada.</p>
              </motion.div>

              <motion.div initial="initial" whileInView="whileInView" variants={fadeInUp} className="service-card">
                <div className="service-card__icon"><Scale size={28} /></div>
                <h3 className="heading-md service-card__title">Civil Estratégico</h3>
                <p className="text-dim">Defesas de alto valor em litígios de propriedade e sucessões.</p>
              </motion.div>

              <motion.div initial="initial" whileInView="whileInView" variants={fadeInUp} className="service-card service-card--large">
                <div className="service-card__icon"><Gavel size={28} /></div>
                <h3 className="heading-md service-card__title">Consultoria Jurídica VIP</h3>
                <p className="text-dim">Diagnóstico imediato e pareceres técnicos para subsidiar decisões críticas em tempo real.</p>
              </motion.div>
            </div>

            <div className="stats-row">
              <div className="stat-item">
                <span className="stat-item__value">15+</span>
                <span className="text-upper text-dim">Anos de Expertise</span>
              </div>
              <div className="stat-item">
                <span className="stat-item__value">R$ 2B+</span>
                <span className="text-upper text-dim">Ativos Protegidos</span>
              </div>
              <div className="stat-item">
                <span className="stat-item__value">100%</span>
                <span className="text-upper text-dim">Sigilo Absoluto</span>
              </div>
              <div className="stat-item">
                <span className="stat-item__value">24h</span>
                <span className="text-upper text-dim">Resposta Swift</span>
              </div>
            </div>
          </div>
        </section>

        {/* METHODOLOGY SECTION */}
        <section id="metodo" className="section" style={{ background: '#0a0a0a' }}>
          <div className="container">
            <div style={{ textAlign: 'center', marginBottom: '100px' }}>
              <span className="text-upper text-gold">Nosso Processo</span>
              <h2 className="heading-lg" style={{ marginTop: '20px' }}>Metodologia de Alta Performance</h2>
            </div>

            <div className="methodology-grid">
              {[
                { icon: <FileSearch size={32} />, title: "Análise de Riscos", desc: "Auditoria documental exaustiva para antecipar qualquer ponto de vulnerabilidade." },
                { icon: <Users size={32} />, title: "Célula de Especialistas", desc: "Seu caso é analisado por uma equipe multidisciplinar de sócios sêniores." },
                { icon: <CheckCircle2 size={32} />, title: "Simulação Prévia", desc: "Projeção de cenários e probabilidades baseada em dados reais e jurisprudência." },
                { icon: <Clock size={32} />, title: "Acompanhamento Full", desc: "Reportes diretos e monitoramento ininterrupto de cada fase processual." }
              ].map((item, idx) => (
                <motion.div key={idx} variants={fadeInUp} className="method-item">
                  <div className="service-card__icon" style={{ flexShrink: 0 }}><div className="text-gold">{item.icon}</div></div>
                  <div>
                    <h4 className="heading-md" style={{ fontSize: '1.25rem', marginBottom: '12px' }}>{item.title}</h4>
                    <p className="text-dim">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* LEAD CAPTURE SECTION */}
        <section className="section lead-section">
          <div className="container">
            <div style={{ textAlign: 'center', marginBottom: '60px' }}>
              <span className="text-upper text-gold">Inicie seu Processo</span>
              <h2 className="heading-lg" style={{ marginTop: '20px' }}>Agende sua Consulta Estratégica</h2>
            </div>
            <form className="lead-form">
              <div className="form-group">
                <label className="text-upper" style={{ fontSize: '0.65rem', fontWeight: 600 }}>Nome Completo</label>
                <input type="text" placeholder="Seu nome" className="form-input" />
              </div>
              <div className="grid grid-cols-2" style={{ gap: '30px' }}>
                <div className="form-group">
                  <label className="text-upper" style={{ fontSize: '0.65rem', fontWeight: 600 }}>E-mail Corporate</label>
                  <input type="email" placeholder="email@empresa.com" className="form-input" />
                </div>
                <div className="form-group">
                  <label className="text-upper" style={{ fontSize: '0.65rem', fontWeight: 600 }}>WhatsApp / Telefone</label>
                  <input type="tel" placeholder="(11) 99999-9999" className="form-input" />
                </div>
              </div>
              <div className="form-group">
                <label className="text-upper" style={{ fontSize: '0.65rem', fontWeight: 600 }}>Assunto de Interesse</label>
                <select className="form-input" style={{ background: 'rgba(255,255,255,0.03)' }}>
                  <option>Empresarial / Aquisições</option>
                  <option>Gestão de Ativos / Patrimônio</option>
                  <option>Litígios Estratégicos</option>
                  <option>Outros</option>
                </select>
              </div>
              <button className="btn btn--primary" style={{ width: '100%', padding: '20px', marginTop: '10px' }}>
                Enviar Solicitação de Contato <Send size={18} />
              </button>
            </form>
          </div>
        </section>

        {/* CTA BANNER */}
        <section className="section">
          <div className="container">
            <div className="cta-banner">
              <div className="hero__glow"></div>
              <div style={{ position: 'relative', zIndex: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '40px' }}>
                <div style={{ maxWidth: '600px' }}>
                  <h2 className="heading-lg">Pronto para elevar sua <span className="text-gold">Segurança Jurídica?</span></h2>
                  <p className="text-dim" style={{ marginTop: '24px', fontSize: '1.1rem' }}>
                    Agende uma conferência privada com nossos sócios para um diagnóstico inicial sem compromisso.
                  </p>
                </div>
                <button className="btn btn--primary" style={{ padding: '20px 50px', fontSize: '1rem' }}>
                  Agendar Conferência
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* WhatsApp Fixed Button */}
        <a href="https://wa.me/5511949805828" target="_blank" rel="noopener noreferrer" className="whatsapp-fixed">
          <svg viewBox="0 0 24 24" fill="currentColor" width="32" height="32">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
          </svg>
        </a>
      </main>

      {/* FOOTER */}
      <footer className="section" style={{ borderTop: '1px solid var(--color-border)', padding: '100px 0 50px' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr 1fr', gap: '80px', marginBottom: '80px' }}>
            <div>
              <div className="navbar__brand" style={{ marginBottom: '30px' }}>
                <div className="navbar__logo"><Scale size={18} color="#080808" /></div>
                <span className="navbar__name">Vanguarda <span className="text-gold">Jurídica</span></span>
              </div>
              <p className="text-dim" style={{ maxWidth: '360px' }}>Advocacia estratégica e consultoria institucional para demandas de alta complexidade e ativos premium.</p>
              <div className="flex" style={{ gap: '16px', marginTop: '30px' }}>
                <a href="#" className="service-card__icon" style={{ width: '40px', height: '40px', marginBottom: 0 }}><Linkedin size={18} /></a>
              </div>
            </div>
            <div>
              <h5 className="text-upper" style={{ marginBottom: '30px', color: '#fff' }}>Escritório</h5>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <a href="#" className="navbar__link" style={{ textTransform: 'none', letterSpacing: 'normal' }}>Sobre nós</a>
                <a href="#" className="navbar__link" style={{ textTransform: 'none', letterSpacing: 'normal' }}>Atuação</a>
                <a href="#" className="navbar__link" style={{ textTransform: 'none', letterSpacing: 'normal' }}>Estratégia</a>
              </div>
            </div>
            <div>
              <h5 className="text-upper" style={{ marginBottom: '30px', color: '#fff' }}>Contato</h5>
              <p className="text-dim" style={{ fontSize: '0.85rem' }}>
                Av. Brigadeiro Faria Lima, 4500<br />
                São Paulo - SP<br /><br />
                contato@vanguarda.jus.br
              </p>
            </div>
          </div>
          <div style={{ borderTop: '1px solid var(--color-border)', paddingTop: '40px', textAlign: 'center' }}>
            <span className="text-upper text-dim" style={{ fontSize: '0.6rem' }}>© 2026 Vanguarda Jurídica | Modelo Institucional Premium</span>
          </div>
        </div>
      </footer>

      {/* Mobile Menu Backdrop */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[2000] bg-black"
            style={{ padding: '40px' }}
          >
            <button style={{ background: 'none', border: 'none', color: '#fff', float: 'right' }} onClick={() => setMobileMenuOpen(false)}>
              <X size={32} />
            </button>
            <div className="flex flex-col gap-10" style={{ marginTop: '100px' }}>
              <a href="#advocacia" onClick={() => setMobileMenuOpen(false)} className="heading-lg" style={{ textDecoration: 'none', color: '#fff' }}>Escritório</a>
              <a href="#atuacao" onClick={() => setMobileMenuOpen(false)} className="heading-lg" style={{ textDecoration: 'none', color: '#fff' }}>Atuação</a>
              <a href="#metodo" onClick={() => setMobileMenuOpen(false)} className="heading-lg" style={{ textDecoration: 'none', color: '#fff' }}>Metodologia</a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <style jsx>{`
        .layout-root { position: relative; }
        @media (max-width: 768px) {
          .mobile-toggle { display: block !important; }
          .desktop-only { display: none !important; }
        }
      `}</style>
    </div>
  );
};

export default App;
