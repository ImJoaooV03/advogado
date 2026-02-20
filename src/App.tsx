import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'motion/react';
import { 
  Scale, 
  ShieldCheck, 
  FileText, 
  TrendingDown, 
  Car, 
  AlertCircle, 
  CheckCircle2, 
  MessageSquare,
  ArrowRight,
  Phone,
  Mail,
  MapPin,
  Menu,
  X,
  Clock,
  ArrowUpRight,
  Gavel,
  Lock,
  Zap
} from 'lucide-react';

// --- Components ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isScrolled ? 'bg-white/90 backdrop-blur-md py-4 shadow-sm' : 'bg-transparent py-8'}`}>
      <div className="max-w-screen-2xl mx-auto px-6 md:px-12 flex justify-between items-center">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center gap-3"
        >
          <div className="w-10 h-10 bg-primary flex items-center justify-center rounded-lg rotate-3">
            <Scale className="text-accent w-6 h-6 -rotate-3" />
          </div>
          <span className={`text-2xl font-serif font-black tracking-tighter ${isScrolled ? 'text-primary' : 'text-white'}`}>
            ADVOGADOS <span className="text-accent">ASSOCIADOS</span>
          </span>
        </motion.div>
        
        <div className="hidden lg:flex items-center gap-12">
          {['Serviços', 'Sobre', 'Processo', 'Contato'].map((item, i) => (
            <motion.a 
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              key={item} 
              href={`#${item.toLowerCase()}`} 
              className={`text-xs font-bold uppercase tracking-[0.2em] hover:text-accent transition-all relative group ${isScrolled ? 'text-slate-600' : 'text-white/80'}`}
            >
              {item}
              <span className="absolute -bottom-2 left-0 w-0 h-0.5 bg-accent transition-all group-hover:w-full"></span>
            </motion.a>
          ))}
          <motion.button 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-accent hover:bg-accent-hover text-white px-8 py-3 rounded-full text-xs font-black uppercase tracking-widest transition-all transform hover:scale-105 shadow-xl shadow-accent/20"
          >
            Falar com Especialista
          </motion.button>
        </div>

        <button className={`lg:hidden ${isScrolled ? 'text-primary' : 'text-white'}`} onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
          {isMobileMenuOpen ? <X size={32} /> : <Menu size={32} />}
        </button>
      </div>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="absolute top-full left-0 right-0 bg-white shadow-2xl overflow-hidden lg:hidden"
          >
            <div className="p-8 flex flex-col gap-6">
              {['Serviços', 'Sobre', 'Processo', 'Contato'].map((item) => (
                <a 
                  key={item} 
                  href={`#${item.toLowerCase()}`} 
                  className="text-primary text-3xl font-serif font-bold border-b border-slate-100 pb-4 flex justify-between items-center"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {item}
                  <ArrowUpRight className="text-accent" />
                </a>
              ))}
              <button className="bg-primary text-white py-5 rounded-2xl font-black uppercase tracking-widest text-sm mt-4">
                Analisar Meu Caso Agora
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 200]);

  return (
    <section id="início" className="relative h-screen flex items-center justify-center overflow-hidden bg-primary">
      <motion.div style={{ y: y1 }} className="absolute inset-0 z-0 opacity-40">
        <img 
          src="https://images.unsplash.com/photo-1505664194779-8beaceb93744?auto=format&fit=crop&q=80&w=2000" 
          className="w-full h-full object-cover"
          alt="Law background"
          referrerPolicy="no-referrer"
        />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-b from-primary/60 via-primary/90 to-primary z-0"></div>
      
      {/* Decorative Elements */}
      <div className="absolute top-1/4 left-10 w-64 h-64 bg-accent/10 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-1/4 right-10 w-96 h-96 bg-primary-light/20 rounded-full blur-3xl animate-pulse delay-700"></div>

      <div className="relative z-10 max-w-screen-xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="inline-flex items-center gap-3 bg-white/5 border border-white/10 backdrop-blur-md text-accent px-6 py-2 rounded-full text-[10px] font-black uppercase tracking-[0.3em] mb-12">
            <Zap className="w-4 h-4 fill-accent" /> Justiça Bancária Especializada
          </div>
          
          <h1 className="editorial-title text-white mb-12">
            Você Está Pagando <br />
            <span className="text-accent italic">Juros Abusivos?</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-white/60 mb-16 max-w-3xl mx-auto font-light leading-relaxed">
            Recupere valores pagos indevidamente e reduza dívidas abusivas com apoio jurídico estratégico em conflitos bancários.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <button className="group bg-accent hover:bg-accent-hover text-white px-12 py-6 rounded-full text-sm font-black uppercase tracking-widest transition-all flex items-center gap-4 shadow-2xl shadow-accent/30 transform hover:-translate-y-1">
              Quero Analisar Meu Caso Agora
              <ArrowRight className="group-hover:translate-x-2 transition-transform" />
            </button>
            <button className="group bg-white/5 hover:bg-white/10 border border-white/10 text-white px-12 py-6 rounded-full text-sm font-black uppercase tracking-widest transition-all flex items-center gap-4 backdrop-blur-md">
              Ver Como Funciona
            </button>
          </div>
        </motion.div>
      </div>

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4"
      >
        <span className="text-[10px] uppercase tracking-[0.4em] text-white/30 font-bold">Scroll para Explorar</span>
        <div className="w-px h-12 bg-gradient-to-b from-accent to-transparent"></div>
      </motion.div>
    </section>
  );
};

const BentoPainPoints = () => {
  const points = [
    { icon: <TrendingDown />, title: "Juros Abusivos", desc: "Taxas que ultrapassam o limite legal permitido pelo Banco Central.", size: "lg" },
    { icon: <Car />, title: "Busca e Apreensão", desc: "Defesa estratégica para manter a posse do seu veículo.", size: "sm" },
    { icon: <FileText />, title: "Revisão Contratual", desc: "Análise técnica minuciosa de cada cláusula do seu contrato.", size: "sm" },
    { icon: <AlertCircle />, title: "Cobrança Indevida", desc: "Valores lançados sem autorização ou base legal.", size: "sm" },
    { icon: <Lock />, title: "Superendividamento", desc: "Proteção jurídica para reorganização de dívidas impagáveis.", size: "lg" },
    { icon: <Zap />, title: "Tarifas Ocultas", desc: "Taxas administrativas que drenam seu patrimônio silenciosamente.", size: "sm" },
  ];

  return (
    <section className="section-padding bg-white overflow-hidden">
      <div className="max-w-screen-2xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-24 items-end mb-24">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-6xl md:text-8xl font-serif text-primary leading-[0.9] mb-8">
              Bancos não erram. <br />
              <span className="text-accent italic">Eles calculam.</span>
            </h2>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-md"
          >
            <p className="text-xl text-slate-500 font-light leading-relaxed">
              E muitas vezes calculam a mais. A maioria das pessoas só descobre o prejuízo quando já pagou muito além do que deveria.
            </p>
          </motion.div>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {points.map((point, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={`group p-10 rounded-[2.5rem] border border-slate-100 bg-slate-50 hover:bg-primary transition-all duration-500 ${point.size === 'lg' ? 'md:col-span-2' : 'md:col-span-1'}`}
            >
              <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center mb-12 shadow-sm group-hover:bg-accent transition-colors duration-500">
                {React.cloneElement(point.icon as React.ReactElement, { className: "text-primary group-hover:text-white transition-colors duration-500", size: 32 })}
              </div>
              <h4 className="text-3xl font-serif text-primary mb-4 group-hover:text-white transition-colors duration-500">{point.title}</h4>
              <p className="text-slate-500 text-lg font-light leading-relaxed group-hover:text-white/60 transition-colors duration-500">{point.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const SplitAuthority = () => {
  return (
    <section id="sobre" className="bg-primary overflow-hidden">
      <div className="flex flex-col lg:flex-row min-h-screen">
        <div className="lg:w-1/2 relative min-h-[500px]">
          <img 
            src="https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&q=80&w=1500" 
            className="absolute inset-0 w-full h-full object-cover"
            alt="Lawyer"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-primary/20"></div>
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="absolute bottom-12 left-12 right-12 glass-card p-10 rounded-3xl text-primary"
          >
            <div className="text-6xl font-serif font-black mb-2">15+</div>
            <div className="text-xs font-black uppercase tracking-[0.3em] opacity-60">Anos de Atuação Estratégica</div>
          </motion.div>
        </div>

        <div className="lg:w-1/2 section-padding flex flex-col justify-center">
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="text-accent text-xs font-black uppercase tracking-[0.4em] mb-8">Nossa Autoridade</div>
            <h2 className="text-6xl md:text-8xl font-serif text-white leading-[0.9] mb-12">
              Especialistas em <br />
              <span className="text-accent italic">Direito Bancário</span>
            </h2>
            <p className="text-xl text-white/60 mb-12 font-light leading-relaxed max-w-xl">
              Atuamos exclusivamente na defesa de consumidores e empresas contra abusos praticados por instituições financeiras. Nossa abordagem é técnica, incisiva e focada em resultados reais.
            </p>

            <div className="grid sm:grid-cols-2 gap-8 mb-16">
              {[
                'Redução de Parcelas',
                'Suspensão de Cobranças',
                'Revisão Judicial',
                'Indenização por Danos',
                'Recuperação de Valores',
                'Análise Personalizada'
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-4 group">
                  <div className="w-10 h-10 bg-white/5 border border-white/10 rounded-full flex items-center justify-center group-hover:bg-accent transition-colors">
                    <CheckCircle2 className="w-5 h-5 text-accent group-hover:text-white transition-colors" />
                  </div>
                  <span className="text-lg text-white/80 font-light">{item}</span>
                </div>
              ))}
            </div>

            <button className="bg-accent hover:bg-accent-hover text-white px-12 py-6 rounded-full text-sm font-black uppercase tracking-widest transition-all shadow-2xl shadow-accent/20">
              Conhecer Nossa Estratégia
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const Testimonials = () => {
  const reviews = [
    { name: "Carlos Silva", city: "São Paulo - SP", text: "Consegui reduzir minha parcela em quase 40%. O atendimento foi impecável e muito transparente." },
    { name: "Mariana Costa", city: "Curitiba - PR", text: "Evitei a busca e apreensão do meu veículo. Estava desesperada e eles resolveram tudo em tempo recorde." },
    { name: "Ricardo Oliveira", city: "Belo Horizonte - MG", text: "Recuperei valores que nem sabia que estava pagando indevidamente. Valeu cada centavo do investimento." },
  ];

  return (
    <section className="section-padding bg-slate-50">
      <div className="max-w-screen-2xl mx-auto">
        <div className="flex flex-col lg:flex-row justify-between items-end mb-24 gap-12">
          <h2 className="text-6xl md:text-8xl font-serif text-primary leading-[0.9]">
            Vozes de <br />
            <span className="text-accent italic">Quem Venceu</span>
          </h2>
          <p className="text-xl text-slate-500 font-light max-w-md">
            Centenas de clientes já defenderam seus direitos e recuperaram sua tranquilidade financeira.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {reviews.map((review, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="p-12 rounded-[3rem] bg-white border border-slate-100 relative shadow-sm hover:shadow-xl transition-all duration-500"
            >
              <div className="text-accent text-6xl font-serif absolute top-8 left-8 opacity-20">“</div>
              <div className="relative z-10">
                <div className="flex gap-1 mb-8">
                  {[...Array(5)].map((_, i) => <Zap key={i} className="text-accent w-4 h-4 fill-accent" />)}
                </div>
                <p className="text-xl text-slate-700 italic mb-12 leading-relaxed">"{review.text}"</p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-slate-100 rounded-full flex items-center justify-center font-bold text-primary">
                    {review.name[0]}
                  </div>
                  <div>
                    <div className="font-black text-primary uppercase tracking-widest text-xs">{review.name}</div>
                    <div className="text-[10px] text-slate-400 uppercase tracking-widest font-bold">{review.city}</div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Education = () => {
  return (
    <section id="serviços" className="section-padding bg-white overflow-hidden">
      <div className="max-w-screen-2xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-24 items-center">
          <div className="order-2 lg:order-1">
            <div className="grid grid-cols-2 gap-6">
              {[
                { title: "Capitalização Irregular", icon: <TrendingDown /> },
                { title: "Venda Casada", icon: <Lock /> },
                { title: "Multas Excessivas", icon: <AlertCircle /> },
                { title: "Falta de Transparência", icon: <FileText /> }
              ].map((item, i) => (
                <motion.div 
                  key={i}
                  whileHover={{ scale: 1.05 }}
                  className="p-8 rounded-3xl bg-slate-50 border border-slate-100 text-center group"
                >
                  <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center mx-auto mb-6 shadow-sm group-hover:bg-accent transition-colors">
                    {React.cloneElement(item.icon as React.ReactElement, { className: "text-primary group-hover:text-white transition-colors" })}
                  </div>
                  <h4 className="text-lg font-serif text-primary">{item.title}</h4>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="order-1 lg:order-2">
            <div className="text-accent text-xs font-black uppercase tracking-[0.4em] mb-8">Conhecimento é Poder</div>
            <h2 className="text-6xl md:text-8xl font-serif text-primary leading-[0.9] mb-12">
              O Que São <br />
              <span className="text-accent italic">Abusos Bancários?</span>
            </h2>
            <p className="text-xl text-slate-500 font-light leading-relaxed mb-12">
              Muitas instituições incluem cláusulas ilegais ou aplicam juros acima do permitido. Você não precisa aceitar isso. A lei protege o consumidor e nós sabemos como usá-la a seu favor.
            </p>
            <button className="group flex items-center gap-4 text-primary font-black uppercase tracking-widest text-sm">
              Ver Lista Completa de Abusos
              <div className="w-10 h-10 bg-accent rounded-full flex items-center justify-center text-white group-hover:translate-x-2 transition-transform">
                <ArrowRight size={20} />
              </div>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

const Process = () => {
  const steps = [
    { num: "01", title: "Análise Técnica", desc: "Enviamos seu contrato para uma auditoria minuciosa de juros e taxas." },
    { num: "02", numText: "Parecer Jurídico", title: "Viabilidade Clara", desc: "Você recebe um relatório objetivo sobre as chances reais de sucesso." },
    { num: "03", title: "Ação Estratégica", desc: "Iniciamos a defesa dos seus direitos com acompanhamento em tempo real." }
  ];

  return (
    <section id="processo" className="section-padding bg-primary text-white">
      <div className="max-w-screen-2xl mx-auto">
        <div className="text-center mb-32">
          <h2 className="text-6xl md:text-8xl font-serif leading-[0.9] mb-8">
            Como <br />
            <span className="text-accent italic">Funciona?</span>
          </h2>
          <p className="text-xl text-white/40 font-light">Simples, rápido e 100% seguro.</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-24">
          {steps.map((step, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
              className="relative"
            >
              <div className="text-[12rem] font-serif font-black text-white/5 absolute -top-32 -left-12 leading-none">{step.num}</div>
              <div className="relative z-10">
                <div className="w-12 h-px bg-accent mb-8"></div>
                <h4 className="text-3xl font-serif mb-6">{step.title}</h4>
                <p className="text-lg text-white/50 font-light leading-relaxed">{step.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Urgency = () => {
  return (
    <section className="section-padding bg-white overflow-hidden">
      <div className="max-w-screen-xl mx-auto relative">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-red-50 rounded-full blur-3xl opacity-50"></div>
        <div className="relative z-10 text-center">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            className="inline-flex items-center gap-3 bg-red-100 text-red-600 px-6 py-2 rounded-full text-[10px] font-black uppercase tracking-[0.3em] mb-12"
          >
            <Clock className="w-4 h-4" /> O Tempo é Crucial
          </motion.div>
          <h2 className="text-6xl md:text-8xl font-serif text-primary leading-[0.9] mb-12">
            Quanto mais tempo passa, <br />
            <span className="text-red-600 italic">maior o prejuízo.</span>
          </h2>
          <p className="text-xl text-slate-500 font-light leading-relaxed mb-16 max-w-2xl mx-auto">
            Em casos de busca e apreensão ou negativação, agir rápido pode evitar danos irreversíveis ao seu patrimônio. Não espere o problema crescer.
          </p>
          <button className="bg-red-600 hover:bg-red-700 text-white px-16 py-8 rounded-full text-sm font-black uppercase tracking-widest transition-all shadow-2xl shadow-red-200 transform hover:scale-105">
            Falar com Especialista Agora
          </button>
        </div>
      </div>
    </section>
  );
};

const FinalCTA = () => {
  return (
    <section id="contato" className="section-padding bg-primary text-white relative overflow-hidden">
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10"></div>
      <div className="max-w-screen-xl mx-auto relative z-10 text-center">
        <h2 className="text-6xl md:text-8xl font-serif leading-[0.9] mb-12">
          Descubra se Você <br />
          <span className="text-accent italic">Está Sendo Lesado</span>
        </h2>
        <p className="text-2xl text-white/60 font-light mb-20 max-w-3xl mx-auto leading-relaxed">
          Nossa equipe está pronta para analisar seu caso e buscar a justiça que você merece. Atendimento 100% confidencial e estratégico.
        </p>
        
        <div className="grid md:grid-cols-3 gap-12 mb-24">
          <div className="p-10 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-md">
            <Phone className="text-accent w-10 h-10 mx-auto mb-6" />
            <div className="text-xs uppercase tracking-widest font-black opacity-40 mb-2">WhatsApp</div>
            <div className="text-2xl font-serif">(11) 99999-9999</div>
          </div>
          <div className="p-10 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-md">
            <Mail className="text-accent w-10 h-10 mx-auto mb-6" />
            <div className="text-xs uppercase tracking-widest font-black opacity-40 mb-2">E-mail</div>
            <div className="text-2xl font-serif">contato@advocacia.com.br</div>
          </div>
          <div className="p-10 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-md">
            <MapPin className="text-accent w-10 h-10 mx-auto mb-6" />
            <div className="text-xs uppercase tracking-widest font-black opacity-40 mb-2">Localização</div>
            <div className="text-2xl font-serif">São Paulo - SP</div>
          </div>
        </div>

        <button className="gold-gradient text-primary px-20 py-8 rounded-full text-lg font-black uppercase tracking-widest transition-all shadow-2xl hover:scale-105">
          Quero Falar com um Especialista
        </button>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-slate-950 text-white py-24 px-6">
      <div className="max-w-screen-2xl mx-auto">
        <div className="flex flex-col lg:flex-row justify-between items-start gap-24 mb-24">
          <div className="max-w-md">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-8 h-8 bg-accent flex items-center justify-center rounded-lg">
                <Scale className="text-primary w-5 h-5" />
              </div>
              <span className="text-2xl font-serif font-black tracking-tighter">
                ADVOGADOS <span className="text-accent">ASSOCIADOS</span>
              </span>
            </div>
            <p className="text-white/40 text-lg font-light leading-relaxed">
              Especialistas em Direito Bancário com foco exclusivo na defesa do consumidor contra abusos financeiros. Estratégia, transparência e resultados.
            </p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 gap-16 lg:gap-32">
            <div>
              <h5 className="text-accent text-[10px] font-black uppercase tracking-[0.4em] mb-8">Navegação</h5>
              <ul className="space-y-4 text-white/60 font-light">
                <li><a href="#início" className="hover:text-white transition-colors">Início</a></li>
                <li><a href="#serviços" className="hover:text-white transition-colors">Serviços</a></li>
                <li><a href="#sobre" className="hover:text-white transition-colors">Sobre</a></li>
                <li><a href="#contato" className="hover:text-white transition-colors">Contato</a></li>
              </ul>
            </div>
            <div>
              <h5 className="text-accent text-[10px] font-black uppercase tracking-[0.4em] mb-8">Legal</h5>
              <ul className="space-y-4 text-white/60 font-light">
                <li><a href="#" className="hover:text-white transition-colors">Privacidade</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Termos</a></li>
                <li><a href="#" className="hover:text-white transition-colors">OAB/SP 000.000</a></li>
              </ul>
            </div>
            <div className="col-span-2 md:col-span-1">
              <h5 className="text-accent text-[10px] font-black uppercase tracking-[0.4em] mb-8">Social</h5>
              <div className="flex gap-6">
                <div className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center hover:bg-accent hover:text-primary transition-all cursor-pointer">
                  <MessageSquare size={18} />
                </div>
                <div className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center hover:bg-accent hover:text-primary transition-all cursor-pointer">
                  <ShieldCheck size={18} />
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 text-white/20 text-[10px] font-black uppercase tracking-widest">
          <div>© {new Date().getFullYear()} Advogados Associados. Todos os direitos reservados.</div>
          <div>Desenvolvido com excelência jurídica.</div>
        </div>
      </div>
    </footer>
  );
};

export default function App() {
  return (
    <div className="min-h-screen selection:bg-accent selection:text-primary">
      <Navbar />
      <Hero />
      <BentoPainPoints />
      <SplitAuthority />
      <Testimonials />
      <Education />
      <Process />
      <Urgency />
      <FinalCTA />
      <Footer />
    </div>
  );
}
