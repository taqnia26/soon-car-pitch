import { useEffect, useRef, useState, type ReactNode } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowUpLeft, BadgeCheck, BarChart3, CalendarDays, Check, ChevronDown, CircleUserRound, FileCheck2, Gauge, Headphones, LockKeyhole, MessageSquareText, MonitorPlay, Network, Scale, Search, ShieldCheck, Sparkles, Star, UserRound, UsersRound, Video, WalletCards, XCircle } from 'lucide-react';
import { ErrorBoundary } from '@/components/error-boundary';
import { Toaster } from '@/components/ui/toaster';
import { TooltipProvider } from '@/components/ui/tooltip';
import NotFound from '@/pages/not-found';
import { Route, Switch, useLocation, Router as WouterRouter } from 'wouter';

const queryClient = new QueryClient();

type Icon = typeof Search;
type Section = { id: string; number: string; title: string; icon: Icon };

const sections: Section[] = [
  { id: 'cover', number: '٠١', title: 'الغلاف', icon: Sparkles },
  { id: 'why-now', number: '٠٢', title: 'الفرصة والتحدي', icon: Search },
  { id: 'vision', number: '٠٣', title: 'الفكرة الجوهرية', icon: Network },
  { id: 'audiences', number: '٠٤', title: 'الفئات المستهدفة', icon: UsersRound },
  { id: 'journey', number: '٠٥', title: 'رحلة العميل', icon: ArrowLeft },
  { id: 'trust', number: '٠٦', title: 'التوثيق والاعتماد', icon: BadgeCheck },
  { id: 'video-ai', number: '٠٧', title: 'الاتصال المرئي والذكاء الاصطناعي', icon: Video },
  { id: 'booking', number: '٠٨', title: 'نظام الحجز', icon: CalendarDays },
  { id: 'model', number: '٠٩', title: 'النموذج المالي', icon: WalletCards },
  { id: 'quality', number: '١٠', title: 'الثقة والجودة', icon: Star },
  { id: 'admin', number: '١١', title: 'لوحة تحكم الإدارة', icon: Gauge },
  { id: 'security', number: '١٢', title: 'الأمان وحماية البيانات', icon: LockKeyhole },
  { id: 'expansion', number: '١٣', title: 'خطة التوسع', icon: BarChart3 },
  { id: 'closing', number: '١٤', title: 'الخاتمة', icon: ArrowUpLeft },
];

function NetworkBackdrop() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const context = canvas.getContext('2d');
    if (!context) return;
    let frame = 0;
    let animationFrame = 0;
    const points = Array.from({ length: 32 }, (_, index) => ({
      x: (index * 97) % 1000,
      y: (index * 53) % 800,
      vx: (index % 3 - 1) * .08,
      vy: (index % 4 - 1.5) * .06,
    }));

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = window.innerWidth * ratio;
      canvas.height = window.innerHeight * ratio;
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
    };
    const render = () => {
      const width = window.innerWidth;
      const height = window.innerHeight;
      context.clearRect(0, 0, width, height);
      frame += .002;
      points.forEach((point, index) => {
        point.x += point.vx;
        point.y += point.vy;
        if (point.x < -30 || point.x > 1030) point.vx *= -1;
        if (point.y < -30 || point.y > 830) point.vy *= -1;
        const x = (point.x / 1000) * width;
        const y = (point.y / 800) * height;
        points.slice(index + 1).forEach((other) => {
          const otherX = (other.x / 1000) * width;
          const otherY = (other.y / 800) * height;
          const distance = Math.hypot(x - otherX, y - otherY);
          if (distance < Math.min(width, height) * .23) {
            context.strokeStyle = `rgba(84, 221, 255, ${Math.max(0, .085 - distance / 4000)})`;
            context.lineWidth = 1;
            context.beginPath();
            context.moveTo(x, y);
            context.lineTo(otherX, otherY);
            context.stroke();
          }
        });
        context.fillStyle = index % 7 === 0 ? 'rgba(231,189,104,.55)' : 'rgba(84,221,255,.38)';
        context.beginPath();
        context.arc(x + Math.sin(frame + index) * 1.5, y, index % 7 === 0 ? 2 : 1.3, 0, Math.PI * 2);
        context.fill();
      });
      animationFrame = requestAnimationFrame(render);
    };
    resize();
    render();
    window.addEventListener('resize', resize);
    return () => {
      cancelAnimationFrame(animationFrame);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return <canvas ref={canvasRef} className="network-canvas" aria-hidden="true" />;
}

function TopBar({ progress, onHome }: { progress: number; onHome: () => void }) {
  return (
    <header className="topbar">
      <button type="button" className="top-logo" onClick={onHome} data-testid="button-home">
        <img className="top-logo-mark" src="/brand/mark.jpg" alt="شركة التقنية" />
        <span>نصنع معك المستقبل</span>
      </button>
      <div className="mini-label">عرض تفاعلي</div>
      <div className="top-progress" aria-label="تقدم العرض">
        <span style={{ transform: `scaleX(${progress})` }} />
      </div>
    </header>
  );
}

function DotNavigation({ active, onSelect }: { active: number; onSelect: (index: number) => void }) {
  return (
    <nav className="nav-rail" aria-label="التنقل بين الأقسام">
      {sections.map((section, index) => (
        <button
          key={section.id}
          type="button"
          className={`nav-dot ${active === index ? 'active' : ''}`}
          title={section.title}
          aria-label={`الانتقال إلى ${section.title}`}
          aria-current={active === index ? 'step' : undefined}
          onClick={() => onSelect(index)}
          data-testid={`button-nav-${section.number}`}
        />
      ))}
    </nav>
  );
}

function Reveal({ children, delay = 0, className = '' }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      className={`reveal ${className}`}
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: .2 }}
      transition={{ duration: .75, delay, ease: [.2, .75, .25, 1] }}
    >
      {children}
    </motion.div>
  );
}

function SectionFrame({ section, children }: { section: Section; children: ReactNode }) {
  return (
    <section id={section.id} data-section={section.id} className="pitch-section">
      <div className="number-watermark" aria-hidden="true">{section.number}</div>
      <div className="section-inner">{children}</div>
    </section>
  );
}

function HeaderBlock({ section, intro }: { section: Section; intro?: string }) {
  const IconComponent = section.icon;
  return (
    <>
      <Reveal>
        <div className="section-kicker"><span>{section.number}</span><span>{section.title}</span></div>
      </Reveal>
      <Reveal delay={.08}>
        <div className="flex items-start gap-4">
          <div className="icon-chip mt-2 hidden sm:grid"><IconComponent size={22} strokeWidth={1.5} /></div>
          <div>
            <h2 className="section-title">{section.title}</h2>
            {intro && <p className="section-lede">{intro}</p>}
          </div>
        </div>
      </Reveal>
    </>
  );
}

function Cover({ onNext }: { onNext: () => void }) {
  return (
    <section id="cover" data-section="cover" className="pitch-section min-h-[100svh]">
      <div className="section-inner grid items-center gap-10 lg:grid-cols-[1.05fr_.95fr]">
        <div className="order-2 lg:order-1">
          <Reveal>
            <div className="eyebrow-line"><span /> عرض شراكة / استثمار تقني</div>
          </Reveal>
          <Reveal delay={.1}>
            <h1 className="mt-6 max-w-4xl text-[clamp(2.55rem,6.2vw,6.35rem)] font-extrabold leading-[1.13] tracking-[-.07em] text-[var(--ink)]">
              عرض تقديمي رقمي تفاعلي
              <br />
              <span className="text-[var(--cyan)]">المنصة الذكية</span>
              <br />
              للاستشارات والخدمات المباشرة
            </h1>
          </Reveal>
          <Reveal delay={.2}>
            <p className="mt-7 max-w-2xl text-lg leading-loose text-[var(--mist)]">
              النشاط: عرض شراكة/استثمار تقني (Investor &amp; Client Pitch) لمشروع منصة تربط العملاء بنخبة الخبراء (أطباء، محامين، مستشارين) عبر اتصال مرئي مباشر
            </p>
          </Reveal>
          <Reveal delay={.3} className="mt-10 flex flex-wrap items-center gap-4">
            <button type="button" className="solid-button" onClick={onNext} data-testid="button-start-presentation">
              ابدأ العرض <ArrowLeft size={18} />
            </button>
            <span className="metric-line">تجربة تصفح غامرة</span>
          </Reveal>
        </div>
        <Reveal delay={.18} className="order-1 flex justify-center lg:order-2">
          <div className="hero-orbit">
            <div className="orbit-core">
              <img src="/brand/mark.jpg" alt="شركة التقنية" />
            </div>
          </div>
        </Reveal>
      </div>
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-center text-[var(--mist)]">
        <div className="mb-2 text-xs">مرّر لاكتشاف الرؤية</div>
        <ChevronDown className="mx-auto animate-bounce" size={18} />
      </div>
    </section>
  );
}

function WhyNow() {
  const section = sections[1];
  return <SectionFrame section={section}>
    <HeaderBlock section={section} intro="لماذا هذه المنصة، ولماذا الآن؟" />
    <Reveal delay={.12} className="mt-8 max-w-5xl border-r border-[rgba(84,221,255,.35)] pr-5">
      <p className="reading-copy">ثلاث مشاكل: (١) بطء الوصول للخبير المناسب — الحجز التقليدي يحتاج أياماً. (٢) تشتت مقدمي الخدمة — الأطباء والمحامون والمستشارون موزعون بلا واجهة رقمية موحدة. (٣) محدودية جغرافية — أفضل الخبراء بمدينة أو بلد آخر والعميل يخسر الفرصة لمجرد بُعد المسافة.</p>
    </Reveal>
    <div className="mt-12 grid gap-4 md:grid-cols-3">
      {[
        { title: 'بطء الوصول للخبير المناسب', text: 'الحجز التقليدي يحتاج أياماً.', icon: XCircle },
        { title: 'تشتت مقدمي الخدمة', text: 'الأطباء والمحامون والمستشارون موزعون بلا واجهة رقمية موحدة.', icon: Network },
        { title: 'محدودية جغرافية', text: 'أفضل الخبراء بمدينة أو بلد آخر والعميل يخسر الفرصة لمجرد بُعد المسافة.', icon: CircleUserRound },
      ].map((item, index) => {
        const ItemIcon = item.icon;
        return <Reveal key={item.title} delay={.16 + index * .11} className="glass-card p-6 md:p-7">
          <div className="mb-7 flex items-center justify-between"><span className="icon-chip"><ItemIcon size={21} /></span><span className="text-4xl font-extrabold text-[rgba(84,221,255,.18)]">{['٠١', '٠٢', '٠٣'][index]}</span></div>
          <h3 className="text-xl font-bold text-[var(--ink)]">{item.title}</h3>
          <p className="reading-copy mt-4">{item.text}</p>
        </Reveal>;
      })}
    </div>
    <Reveal delay={.5} className="mt-7 border-r-2 border-[var(--gold)] bg-[rgba(231,189,104,.05)] p-5 pr-6 md:p-6 md:pr-8">
      <div className="mb-2 text-sm font-bold text-[var(--gold)]">الحل</div>
      <p className="max-w-5xl text-lg leading-loose text-[var(--ink)]">منصة رقمية واحدة تختصر رحلة العميل بالكامل من اكتشاف الخبير إلى جلسة فيديو آمنة ودفع موثوق خلال دقائق لا أيام.</p>
    </Reveal>
  </SectionFrame>;
}

function Vision() {
  const section = sections[2];
  const items = [
    ['بيئة رقمية متكاملة', 'تجميع مقدمي الخدمات المرخّصين (أطباء، محامين، استشاريين هندسيين وماليين) في مكان رقمي واحد موثوق.', UsersRound],
    ['تصفح ذكي للتخصصات', 'تصنيف دقيق مع فلاتر (اللغة، السعر، التقييم، التوفر الآن).', Search],
    ['أتمتة كاملة لرحلة العميل', 'من البحث حتى الدفع ودخول الجلسة، كل خطوة مؤتمتة بلا تدخل يدوي.', Sparkles],
  ] as const;
  return <SectionFrame section={section}>
    <HeaderBlock section={section} intro="الفكرة التي تجمع الثقة، السرعة، والخبرة في مسار رقمي واحد." />
    <div className="mt-12 grid gap-4 lg:grid-cols-3">
      {items.map(([title, text, ItemIcon], index) => <Reveal key={title} delay={.15 + index * .12} className={`glass-card p-6 md:p-8 ${index === 1 ? 'border-[rgba(231,189,104,.35)] bg-[linear-gradient(145deg,rgba(38,53,65,.9),rgba(12,30,48,.8))]' : ''}`}>
        <div className="icon-chip mb-9"><ItemIcon size={22} /></div>
        <h3 className="text-xl font-bold text-[var(--ink)]">{title}</h3>
        <p className="reading-copy mt-4">{text}</p>
      </Reveal>)}
    </div>
  </SectionFrame>;
}

function Audiences() {
  const section = sections[3];
  return <SectionFrame section={section}>
    <HeaderBlock section={section} intro="منظومة متوازنة تحفظ قيمة كل طرف وتحوّل الخبرة إلى علاقة رقمية موثوقة." />
    <div className="mt-12 grid gap-5 md:grid-cols-2">
      <Reveal className="glass-card p-7 md:p-9">
        <div className="mb-7 flex items-center gap-4"><div className="icon-chip"><UserRound size={22} /></div><h3 className="text-2xl font-bold">العملاء</h3></div>
        <p className="reading-copy text-lg">وصول فوري لخبير موثّق، مقارنة سهلة عبر التقييمات والأسعار، خصوصية تامة، مرونة حجز مسبق أو فوري.</p>
      </Reveal>
      <Reveal delay={.14} className="glass-card border-[rgba(231,189,104,.35)] p-7 md:p-9">
        <div className="mb-7 flex items-center gap-4"><div className="icon-chip border-[rgba(231,189,104,.5)] text-[var(--gold)]"><UsersRound size={22} /></div><h3 className="text-2xl font-bold">مقدمو الخدمة</h3></div>
        <p className="reading-copy text-lg">توسيع قاعدة العملاء دون التقيّد بموقع، استقلالية بتحديد السعر، لوحة تحكم شخصية، بناء سمعة رقمية عبر تقييمات حقيقية.</p>
      </Reveal>
    </div>
  </SectionFrame>;
}

function Journey() {
  const section = sections[4];
  const steps = [
    ['١', 'تصفح واختيار', 'بحث ذكي بالتخصص والتقييم', Search],
    ['٢', 'الحجز', 'موعد مجدول أو استشارة فورية', CalendarDays],
    ['٣', 'الدفع الآمن', 'بوابات دفع محلية', WalletCards],
    ['٤', 'الجلسة المرئية', 'غرفة اتصال مدمجة ومحمية', Video],
    ['٥', 'التقييم', 'بناء الثقة', Star],
  ] as const;
  return <SectionFrame section={section}>
    <HeaderBlock section={section} intro="١. تصفح واختيار (بحث ذكي بالتخصص والتقييم) ← ٢. الحجز (موعد مجدول أو استشارة فورية) ← ٣. الدفع الآمن (بوابات دفع محلية) ← ٤. الجلسة المرئية (غرفة اتصال مدمجة ومحمية) ← ٥. التقييم (بناء الثقة)." />
    <div className="mt-12 grid gap-3 md:grid-cols-5">
      {steps.map(([number, title, text, ItemIcon], index) => <Reveal key={number} delay={.13 + index * .1} className="relative">
        <div className="glass-card h-full p-5 md:p-5">
          <div className="mb-6 flex items-center justify-between"><span className="icon-chip h-11 w-11"><ItemIcon size={18} /></span><span className="text-3xl font-extrabold text-[var(--gold)]">{number}</span></div>
          <h3 className="font-bold text-[var(--ink)]">{title}</h3>
          <p className="reading-copy mt-3 text-sm">{text}</p>
        </div>
        {index < steps.length - 1 && <ArrowLeft className="flow-arrow absolute -left-3 top-1/2 z-10 hidden -translate-y-1/2 bg-[var(--deep)] md:block" size={19} />}
      </Reveal>)}
    </div>
  </SectionFrame>;
}

function Trust() {
  const section = sections[5];
  return <SectionFrame section={section}>
    <HeaderBlock section={section} intro="كل خبير يرفع مستنداته الرسمية (رخصة مزاولة المهنة، الهوية، المؤهلات) عبر بوابة تسجيل مخصصة." />
    <div className="mt-10 grid items-stretch gap-5 lg:grid-cols-[1.1fr_.9fr]">
      <Reveal className="glass-card p-7 md:p-9">
        <p className="reading-copy text-lg">فريق الإدارة يراجع ويمنح الموافقة قبل الظهور — بلا استثناء.</p>
        <div className="my-7 h-px bg-[var(--line)]" />
        <div className="flex items-start gap-4"><div className="icon-chip"><BadgeCheck size={22} /></div><div><h3 className="font-bold text-[var(--ink)]">شارة "موثّق"</h3><p className="reading-copy mt-2">تظهر على كل ملف معتمد</p></div></div>
      </Reveal>
      <Reveal delay={.14} className="glass-card border-[rgba(231,189,104,.3)] p-7 md:p-9">
        <div className="mb-5 flex items-center gap-3 text-[var(--gold)]"><ShieldCheck size={22} /><h3 className="font-bold">حماية كاملة للمستندات</h3></div>
        <p className="reading-copy">مراجعة دورية للتحقق.</p>
      </Reveal>
    </div>
  </SectionFrame>;
}

function VideoAi() {
  const section = sections[6];
  return <SectionFrame section={section}>
    <HeaderBlock section={section} intro="غرف اتصال مرئي مدمجة ومحمية بالكامل دون تطبيقات خارجية، مع غرفة انتظار افتراضية ومشاركة شاشة/مستندات." />
    <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {[
        ['كسر حواجز اللغة', 'ترجمة نصية فورية (Live Captioning) بالذكاء الاصطناعي.', MessageSquareText],
        ['جودة بث تكيّفية', 'حسب سرعة الإنترنت.', MonitorPlay],
        ['تسجيل اختياري', 'وموثّق بموافقة الطرفين.', FileCheck2],
        ['غرفة اتصال واحدة', 'جلسة محمية دون تطبيقات خارجية.', Video],
      ].map(([title, text, ItemIcon], index) => <Reveal key={title as string} delay={.12 + index * .1} className="glass-card p-5">
        <div className="icon-chip mb-7"><ItemIcon size={20} /></div><h3 className="font-bold">{title as string}</h3><p className="reading-copy mt-3 text-sm">{text as string}</p>
      </Reveal>)}
    </div>
  </SectionFrame>;
}

function Booking() {
  const section = sections[7];
  return <SectionFrame section={section}>
    <HeaderBlock section={section} intro="نظام حجز يترك للعميل حرية اختيار الإيقاع المناسب، دون التنازل عن الوضوح." />
    <div className="mt-12 grid gap-5 md:grid-cols-2">
      <Reveal className="glass-card p-7 md:p-9">
        <div className="mb-8 flex items-center gap-4"><div className="icon-chip"><CalendarDays size={23} /></div><h3 className="text-2xl font-bold">حجز مسبق حسب التقويم</h3></div>
        <p className="reading-copy text-lg">العميل يختار موعداً من تقويم توفر الخبير الفعلي، تذكيرات آلية، مناسب للحالات غير الطارئة.</p>
      </Reveal>
      <Reveal delay={.14} className="glass-card border-[rgba(231,189,104,.35)] p-7 md:p-9">
        <div className="mb-8 flex items-center gap-4"><div className="icon-chip border-[rgba(231,189,104,.5)] text-[var(--gold)]"><Video size={23} /></div><h3 className="text-2xl font-bold">استشارة فورية "متصل الآن"</h3></div>
        <p className="reading-copy text-lg">الخبراء المتاحون يظهرون بحالة فورية، العميل يبدأ خلال دقائق، مناسب للحالات العاجلة.</p>
      </Reveal>
    </div>
  </SectionFrame>;
}

function Model() {
  const section = sections[8];
  return <SectionFrame section={section}>
    <HeaderBlock section={section} intro="النموذج المالي (مفاهيمي بلا أرقام)" />
    <Reveal delay={.15} className="glass-card mt-12 overflow-hidden p-7 md:p-10">
      <div className="grid gap-8 lg:grid-cols-[.85fr_1.15fr] lg:items-center">
        <div><div className="icon-chip mb-7"><WalletCards size={24} /></div><p className="text-2xl font-bold leading-relaxed text-[var(--ink)]">استقلالية في التسعير، وشفافية في المتابعة، ونظام يعمل تلقائياً.</p></div>
        <div className="space-y-6 border-r border-[var(--line)] pr-0 lg:pr-8">
          <p className="reading-copy text-lg">لوحة تحكم خاصة لكل مقدم خدمة لتحديد تسعيرته بمرونة تامة.</p>
          <p className="reading-copy text-lg">نظام استقطاع ذكي لعمولة المنصة من كل حجز ناجح تلقائياً.</p>
          <p className="reading-copy text-lg">محافظ مالية رقمية لمتابعة الأرباح وطلب التحويلات بشفافية عالية.</p>
        </div>
      </div>
    </Reveal>
  </SectionFrame>;
}

function Quality() {
  const section = sections[9];
  return <SectionFrame section={section}>
    <HeaderBlock section={section} intro="ثقة تتراكم بعد كل جلسة فعلية، وجودة تحمي التجربة عند كل قرار." />
    <div className="mt-11 grid gap-5 md:grid-cols-2">
      <Reveal className="glass-card p-7 md:p-9">
        <div className="mb-6 flex items-center gap-3 text-[var(--gold)]"><Star size={22} fill="currentColor" /><h3 className="text-2xl font-bold text-[var(--ink)]">تقييمات</h3></div>
        <p className="reading-copy text-lg">نجوم + تعليق إلزامي بعد كل جلسة فعلية فقط، متوسط يظهر بالملف العام، مراجعة إدارية لأي بلاغ.</p>
      </Reveal>
      <Reveal delay={.14} className="glass-card p-7 md:p-9">
        <div className="mb-6 flex items-center gap-3 text-[var(--cyan)]"><Scale size={22} /><h3 className="text-2xl font-bold text-[var(--ink)]">سياسة الإلغاء</h3></div>
        <p className="reading-copy text-lg">إلغاء مجاني بمهلة محددة، استرجاع كامل عند عدم حضور الخبير، تعويض تلقائي عند مشاكل تقنية مثبتة، سجل مخالفات يؤثر على ظهور الخبير.</p>
      </Reveal>
    </div>
  </SectionFrame>;
}

function Admin() {
  const section = sections[10];
  return <SectionFrame section={section}>
    <HeaderBlock section={section} intro="لوحة تحكم الإدارة الشاملة" />
    <Reveal delay={.15} className="glass-card mt-11 p-7 md:p-10">
      <div className="mb-9 flex items-center gap-4"><div className="icon-chip"><Gauge size={24} /></div><div><div className="text-xs text-[var(--gold)]">مركز القيادة</div><h3 className="text-2xl font-bold">رؤية كاملة من مكان واحد</h3></div></div>
      <div className="grid gap-x-8 gap-y-6 sm:grid-cols-2">
        {['اعتماد الخبراء', 'إدارة الجلسات وحل النزاعات الفورية', 'التسويات المالية والتقارير', 'إدارة المحتوى بلا كود', 'إدارة العملاء والدعم', 'تقارير أداء ونمو شهري'].map((text, index) => <div key={text} className="flex items-start gap-3 border-t border-[var(--line)] pt-4"><Check className="mt-1 shrink-0 text-[var(--cyan)]" size={18} /><span className="reading-copy">{text}</span><span className="mr-auto text-xs text-[var(--gold)]">{['٠١', '٠٢', '٠٣', '٠٤', '٠٥', '٠٦'][index]}</span></div>)}
      </div>
    </Reveal>
  </SectionFrame>;
}

function Security() {
  const section = sections[11];
  return <SectionFrame section={section}>
    <HeaderBlock section={section} intro="الأمان وحماية البيانات" />
    <div className="mt-11 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {[
        ['تشفير شامل', 'للاتصالات والبيانات أثناء النقل والتخزين.', LockKeyhole],
        ['امتثال', 'لأنظمة حماية البيانات الشخصية السعودية (PDPL).', ShieldCheck],
        ['صلاحيات وصول', 'متدرجة حسب الدور.', UsersRound],
        ['نسخ احتياطي دوري', 'على بنية سحابية موثوقة.', Network],
      ].map(([title, text, ItemIcon], index) => <Reveal key={title as string} delay={.12 + index * .1} className="glass-card p-6">
        <div className="icon-chip mb-7"><ItemIcon size={21} /></div><h3 className="font-bold">{title as string}</h3><p className="reading-copy mt-3 text-sm">{text as string}</p>
      </Reveal>)}
    </div>
  </SectionFrame>;
}

function Expansion() {
  const section = sections[12];
  return <SectionFrame section={section}>
    <HeaderBlock section={section} intro="خطة التوسع" />
    <div className="mt-11 space-y-4">
      {[
        ['المرحلة الأولى', 'موقع إلكتروني متكامل ومتجاوب بأحدث التقنيات، شاملاً الاتصال المرئي وبوابات الدفع.'],
        ['المرحلة الثانية', 'تطبيقات iOS و Android أصلية لتسهيل الوصول وزيادة التفاعل.'],
        ['البنية التحتية', 'بنية سحابية قابلة للتوسع تستوعب آلاف الجلسات المتزامنة.'],
      ].map(([title, text], index) => <Reveal key={title} delay={.12 + index * .11} className="glass-card flex flex-col gap-5 p-6 md:flex-row md:items-center md:gap-9 md:p-7">
        <div className="flex shrink-0 items-center gap-4 md:w-52"><span className="text-4xl font-extrabold text-[var(--gold)]">{['٠١', '٠٢', '٠٣'][index]}</span><div className="h-px w-8 bg-[var(--gold)] opacity-60" /><h3 className="font-bold">{title}</h3></div><p className="reading-copy text-lg">{text}</p>
      </Reveal>)}
    </div>
  </SectionFrame>;
}

function Closing() {
  const section = sections[13];
  return <SectionFrame section={section}>
    <div className="mx-auto max-w-4xl text-center">
      <Reveal><div className="section-kicker justify-center"><span>{section.number}</span><span>{section.title}</span></div></Reveal>
      <Reveal delay={.1}><img src="/brand/lockup.jpg" alt="شركة التقنية — نصنع معك المستقبل" className="mx-auto mt-10 w-[min(100%,430px)] rounded-lg bg-[#f7fafb] p-3" /></Reveal>
      <Reveal delay={.2}><h2 className="mt-12 text-[clamp(2.25rem,5.5vw,5.3rem)] font-extrabold leading-[1.25] tracking-[-.065em] text-[var(--ink)]">لنصنع معًا مستقبل الاستشارات الرقمية</h2></Reveal>
      <Reveal delay={.3}><p className="mx-auto mt-7 max-w-2xl text-lg leading-loose text-[var(--mist)]">منصة واحدة، تجربة متكاملة، وثقة كاملة بين العميل والخبير أينما كانا.</p></Reveal>
      <Reveal delay={.4} className="mt-10"><a href="mailto:contact@example.com?subject=عرض%20المنصة%20الذكية" className="solid-button" data-testid="link-contact"><Headphones size={19} /> تواصل معنا</a></Reveal>
      <Reveal delay={.5}><div className="mt-14 text-sm text-[var(--mist)]">شركة التقنية · نصنع معك المستقبل</div></Reveal>
    </div>
  </SectionFrame>;
}

function Home() {
  const [active, setActive] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const nodes = Array.from(document.querySelectorAll<HTMLElement>('[data-section]'));
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (visible) {
        const index = sections.findIndex((section) => section.id === visible.target.id);
        if (index >= 0) setActive(index);
      }
    }, { threshold: [0.18, .45, .7], rootMargin: '-8% 0px -8% 0px' });
    nodes.forEach((node) => observer.observe(node));
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  const goTo = (index: number) => {
    document.getElementById(sections[index].id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <main dir="rtl" className="pitch-shell min-h-[100dvh]">
      <NetworkBackdrop />
      <TopBar progress={progress} onHome={() => goTo(0)} />
      <DotNavigation active={active} onSelect={goTo} />
      <div className="content-layer">
        <Cover onNext={() => goTo(1)} />
        <WhyNow />
        <Vision />
        <Audiences />
        <Journey />
        <Trust />
        <VideoAi />
        <Booking />
        <Model />
        <Quality />
        <Admin />
        <Security />
        <Expansion />
        <Closing />
      </div>
    </main>
  );
}

function Router() {
  return (
    <RoutedErrorBoundary>
      <Switch>
        <Route path="/" component={Home} />
        <Route component={NotFound} />
      </Switch>
    </RoutedErrorBoundary>
  );
}

function RoutedErrorBoundary({ children }: { children: ReactNode }) {
  const [location] = useLocation();
  return <ErrorBoundary resetKey={location}>{children}</ErrorBoundary>;
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, '')}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
