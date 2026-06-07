import { ArrowLeft, CheckCircle, Code2, Globe, Sparkles } from "lucide-react";

// بيانات تفصيلية للمشاريع تشبه دراسة الحالة (Case Study)
const projectData: Record<string, { title: string; subtitle: string; client: string; role: string; tech: string[]; challenge: string; solution: string }> = {
  "tobi": {
    title: "منصة TOBI اللوجستية",
    subtitle: "نظام برمجيات متكامل لإدارة الطلبات والخدمات اللوجستية في الوقت الفعلي.",
    client: "مؤسسة TOBI المحدودة",
    role: "Full-Stack Developer & Architect",
    tech: ["Flutter", "Node.js", "Express", "MongoDB", "WebSockets"],
    challenge: "ربط مئات المناديب بالتجار والعملاء في نفس اللحظة مع تحديثات الخرائط الفورية والتحكم في توزيع الشحنات دون حدوث تأخير في السيرفر.",
    solution: "تم بناء معماري يعتمد على الـ WebSockets للتواصل اللحظي السريع، مع تطبيق واجهات مستخدم متجاوبة بـ Flutter ومربوطة بلوحة تحكم ويب متقدمة لمراقبة الأداء وإصدار التقارير اللوجستية."
  },
  "naqaa": {
    title: "براند Naqaa التجاري",
    subtitle: "استراتيجية هوية بصرية كاملة وتصميم التغليف لمنتجات المنظفات.",
    client: "مصانع النقاء للمصنوعات الكيميائية",
    role: "Brand Identity Designer & UI/UX",
    tech: ["Adobe Illustrator", "Canva", "UI Design", "Brand Strategy"],
    challenge: "خلق هوية بصرية فريدة وجذابة وسط سوق مزدحم بالمنتجات التقليدية، وتعكس في نفس الوقت نظافة وجودة المنتج الفاخرة.",
    solution: "تمت صياغة فلسفة شعار وبنية ألوان تعتمد على البساطة والصفاء، مع تصميم وتجهيز ملصقات المنتجات (Labels) والتعبئة والتغليف بمعايير هندسية جاهزة للطباعة والإنتاج الفعلي."
  },
  "ux-testing": {
    title: "مجتمع UX لاختبار تجربة المستخدم",
    subtitle: "شبكة رقمية تفاعلية لتقييم واجهات تطبيقات الموبايل والويب.",
    client: "مبادرة اختبار واجهات المستخدم الرقمية",
    role: "Product Manager & Experience Designer",
    tech: ["Telegram Architecture", "Figma", "User Research", "Data Analytics"],
    challenge: "تجميع وتنظيم مئات المستخدمين الحقيقيين لفحص وفحص الواجهات وتوفير تقارير فنية دقيقة ومفهومة للمطورين والشركات.",
    solution: "تأسيس مجتمع تفاعلي بهيكلية واضحة وقوالب تقييم مدروسة، يربط مختبري الواجهات بأصحاب المشاريع، لتقديم مراجعات أداء شاملة وحلول ملموسة للمشاكل الشائعة في الـ UX."
  }
};

export default function ProjectPage({ params }: { params: { slug: string } }) {
  const project = projectData[params.slug];

  // إذا لم يجد المشروع، يعرض رسالة بسيطة
  if (!project) {
    return (
      <div className="min-h-screen bg-[#050505] text-white flex flex-col items-center justify-center gap-4" dir="rtl">
        <p className="text-neutral-400">المشروع غير موجود في الأرشيف الحالي.</p>
        <a href="/" className="text-sm text-[#c5a880] underline">العودة للرئيسية</a>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#050505] text-[#b4b4b8] font-sans antialiased pb-24" dir="rtl">
      {/* العودة للرئيسية */}
      <div className="max-w-4xl mx-auto px-8 pt-12">
        <a href="/" className="inline-flex items-center gap-2 text-xs text-neutral-500 hover:text-[#c5a880] transition-colors font-mono">
          <ArrowLeft className="w-3.5 h-3.5 rotate-180" /> BACK TO ARCHIVE
        </a>
      </div>

      {/* Hero المشروع */}
      <header className="max-w-4xl mx-auto px-8 pt-20 pb-16 border-b border-neutral-900/60">
        <h1 className="text-3xl md:text-5xl font-light text-white mb-4">{project.title}</h1>
        <p className="text-lg text-[#c5a880] font-light max-w-2xl leading-relaxed">{project.subtitle}</p>
      </header>

      {/* تفاصيل المشروع الجانبية */}
      <main className="max-w-4xl mx-auto px-8 pt-16 grid grid-cols-1 md:grid-cols-3 gap-12">
        <div className="md:col-span-2 flex flex-col gap-10">
          <div>
            <h3 className="text-white font-medium text-sm mb-3 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#c5a880]" /> التحدي والأهداف
            </h3>
            <p className="text-sm leading-relaxed font-light text-neutral-400">{project.challenge}</p>
          </div>

          <div>
            <h3 className="text-white font-medium text-sm mb-3 flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-[#c5a880]" /> الحل والتنفيذ
            </h3>
            <p className="text-sm leading-relaxed font-light text-neutral-400">{project.solution}</p>
          </div>
        </div>

        {/* كارت المعلومات الفاخر الجانبي */}
        <div className="p-6 bg-[#080808] border border-neutral-900 rounded-2xl h-fit flex flex-col gap-6">
          <div>
            <span className="text-[10px] font-mono tracking-wider text-neutral-600 block mb-1">CLIENT</span>
            <span className="text-xs font-medium text-neutral-300">{project.client}</span>
          </div>
          <div>
            <span className="text-[10px] font-mono tracking-wider text-neutral-600 block mb-1">MY ROLE</span>
            <span className="text-xs font-medium text-neutral-300">{project.role}</span>
          </div>
          <div>
            <span className="text-[10px] font-mono tracking-wider text-neutral-600 block mb-1">TECHNOLOGIES</span>
            <div className="flex flex-wrap gap-1.5 mt-2">
              {project.tech.map((t, i) => (
                <span key={i} className="px-2 py-0.5 rounded bg-[#050505] border border-neutral-900 text-[10px] text-neutral-400 font-mono">
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}