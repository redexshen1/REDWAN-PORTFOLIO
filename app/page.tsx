import { ArrowUpRight, Shield, Compass, Layers, Zap } from "lucide-react";

export default function Home() {
  const projects = [
    { 
      id: "٠١", 
      slug: "tobi",
      title: "منصة TOBI اللوجستية", 
      type: "الهندسة البرمجية وتطوير الـ Full-Stack",
      desc: "بناء وتطوير نظام لوجستي ذكي ومتكامل لإدارة وتوصيل الشحنات، يربط سلاسل التوصيل والتجارة في الوقت الفعلي بأعلى معايير الأداء والسرعة." 
    },
    { 
      id: "٠٢", 
      slug: "naqaa",
      title: "براند Naqaa التجاري", 
      type: "استراتيجية الهوية وتصميم البراندنج",
      desc: "صياغة الهوية البصرية الكاملة وفلسفة التغليف الفاخر لخط منتجات منظفات منزلية، ممتدة من الرؤية الفنية الأولى وحتى خطوط الإنتاج والأسواق." 
    },
    { 
      id: "٠٣", 
      slug: "ux-testing",
      title: "مجتمع UX لاختبار تجربة المستخدم", 
      type: "هيكلية المنتجات وتقييم واجهات المستخدم",
      desc: "تأسيس بيئة تفاعلية منظمة لفحص جودة واجهات التطبيقات وتقديم تحليلات دقيقة مبنية على سلوك المستخدمين لتحسين الأداء الرقمي." 
    }
  ];

  const expertise = [
    { name: "هندسة الموبايل", tech: "معمارية تطبيقات Flutter", icon: <Layers className="w-5 h-5" /> },
    { name: "بنية الويب المتكاملة", tech: "منظومة React / Next.js", icon: <Compass className="w-5 h-5" /> },
    { name: "الأنظمة والخلفيات", tech: "قواعد بيانات Node.js / PHP", icon: <Shield className="w-5 h-5" /> },
    { name: "استراتيجية التصميم", tech: "واجهات المستخدم والـ Branding", icon: <Zap className="w-5 h-5" /> }
  ];

  return (
    <div className="min-h-screen bg-[#050505] text-[#b4b4b8] font-sans antialiased selection:bg-[#c5a880]/20 selection:text-[#c5a880] scroll-smooth" dir="rtl">
      
      {/* هالة ضوئية ذهبية */}
      <div className="absolute top-0 right-1/4 w-[600px] h-[400px] bg-[#c5a880]/[0.02] blur-[150px] pointer-events-none" />

      {/* شريط الملاحة */}
      <nav className="max-w-6xl mx-auto px-8 py-12 flex justify-between items-center border-b border-neutral-900/60">
        <span className="text-sm font-bold tracking-[0.2em] text-white font-mono">رضوان صلاح | REDWAN</span>
        <div className="flex gap-10 text-[11px] font-medium tracking-wider text-neutral-500">
          <a href="#work" className="hover:text-[#c5a880] transition-colors duration-300">المشاريع المختارة</a>
          <a href="#expertise" className="hover:text-[#c5a880] transition-colors duration-300">مجالات الخبرة</a>
          <a href="mailto:Redwansalah10@gmail.com" className="text-white hover:text-[#c5a880] transition-colors duration-300">تواصل معي</a>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="max-w-6xl mx-auto px-8 pt-32 pb-40 text-right grid grid-cols-1 md:grid-cols-4 gap-12 items-center">
        
        <div className="md:col-span-3 order-2 md:order-1">
          <p className="text-[10px] tracking-[0.2em] text-[#c5a880] font-medium uppercase mb-6 flex items-center gap-2">
            <span className="w-1.5 h-1.5 bg-[#c5a880] rounded-full animate-pulse" /> متاح حالياً للمشاريع والتعاقدات الإستراتيجية
          </p>
          
          <h1 className="text-4xl md:text-[5rem] font-extralight text-white tracking-tight leading-[1.2] mb-12">
            نصيغ الأفكار البرمجية <br />
            <span className="font-serif italic text-[#c5a880] font-normal">بمعايير فنية</span> استثنائية.
          </h1>
          
          <p className="text-base md:text-xl text-neutral-400 max-w-3xl leading-relaxed font-light">
            مطور برمجيات متكامل ومصمم استراتيجي للهويات البصرية. أعمل في المساحة النادرة التي تلتقي فيها الهندسة الصارمة بالجمال المطلق، لتطوير منصات رقمية وحلول برمجية تتفوق في أدائها وتبهر في مظهرها.
          </p>
        </div>

        {/* قسم الصورة الشخصية المظبوط */}
        <div className="md:col-span-1 flex justify-center md:justify-end order-1 md:order-2">
          <div className="relative w-48 h-48 group">
            <div className="absolute -inset-1.5 bg-[#c5a880]/10 rounded-full blur opacity-40 group-hover:opacity-100 transition duration-700 pointer-events-none"></div>
            <div className="w-full h-full p-1 bg-[#080808] border border-neutral-800 group-hover:border-[#c5a880]/30 rounded-full overflow-hidden transition-all duration-500">
              <img 
                src="/saber.jpg" 
                alt="صابر صلاح" 
                className="w-full h-full object-cover object-[center_20%] grayscale hover:grayscale-0 scale-110 group-hover:scale-105 transition-all duration-700 ease-out"
              />
            </div>
          </div>
        </div>

      </header>

      {/* Section: مجالات الخبرة */}
      <section id="expertise" className="border-t border-neutral-900/60 bg-[#080808]/40 py-24">
        <div className="max-w-6xl mx-auto px-8">
          <div className="mb-16">
            <p className="text-[10px] tracking-widest text-[#c5a880] uppercase mb-2">٠١ / القدرات البرمجية</p>
            <h2 className="text-xs text-neutral-400 uppercase font-light">الترسانة التقنية الأساسية</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-px bg-neutral-900/60 border border-neutral-900/60 rounded-xl overflow-hidden">
            {expertise.map((exp, i) => (
              <div key={i} className="p-8 bg-[#050505] flex flex-col justify-between h-48 group hover:bg-[#080808] transition-colors duration-500">
                <div className="text-neutral-600 group-hover:text-[#c5a880] transition-colors duration-500">
                  {exp.icon}
                </div>
                <div>
                  <p className="text-[10px] text-neutral-500 font-medium uppercase mb-1">{exp.name}</p>
                  <h3 className="text-sm font-medium text-white tracking-wide">{exp.tech}</h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section: المشاريع (تم تحويلها لروابط تنقلك لصفحة التفاصيل) */}
      <section id="work" className="max-w-6xl mx-auto px-8 py-32">
        <div className="mb-20">
          <p className="text-[10px] tracking-widest text-[#c5a880] uppercase mb-2">٠٢ / معرض الأعمال المختارة</p>
          <h2 className="text-xl font-light text-white tracking-wide">الإنتاج الحالي</h2>
        </div>

        <div className="flex flex-col">
          {projects.map((proj, index) => (
            <a 
              href={`/work/${proj.slug}`} 
              key={index} 
              className="group border-b border-neutral-900/60 py-16 flex flex-col md:flex-row justify-between items-start gap-8 hover:border-[#c5a880]/30 transition-colors duration-700 relative text-right block"
            >
              <div className="flex gap-8 md:gap-16 items-start max-w-3xl">
                <span className="text-[12px] font-medium text-neutral-600 group-hover:text-[#c5a880] transition-colors duration-500 pt-1">{proj.id}</span>
                <div>
                  <span className="text-[10px] tracking-widest text-[#c5a880] block mb-2 uppercase opacity-80">{proj.type}</span>
                  <h3 className="text-2xl md:text-3xl font-light text-white group-hover:text-neutral-200 transition-colors duration-300 mb-4">
                    {proj.title}
                  </h3>
                  <p className="text-sm text-neutral-400 leading-relaxed font-light">
                    {proj.desc}
                  </p>
                </div>
              </div>

              <div className="self-end md:self-center p-4 rounded-full border border-neutral-900 group-hover:border-[#c5a880]/40 group-hover:bg-[#c5a880] group-hover:text-black transition-all duration-700 shrink-0">
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover:rotate-45" />
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="max-w-6xl mx-auto px-8 py-16 border-t border-neutral-900/60 flex flex-col sm:flex-row justify-between items-center gap-6 text-[10px] text-neutral-600 tracking-wider">
        <p>جميع الحقوق محفوظة © ٢٠٢٦ | رضوان صلاح</p>
        <a href="mailto:Redwansalah10@gmail.com" className="hover:text-[#c5a880] transition-colors font-mono">Redwansalah10@gmail.com</a>
      </footer>

    </div>
  );
}