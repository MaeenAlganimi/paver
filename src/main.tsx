import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  ArrowUpRight,
  Building2,
  CheckCircle2,
  ChevronDown,
  Clock,
  Download,
  FileCheck2,
  HardHat,
  Layers,
  Mail,
  MessageCircle,
  ShieldCheck,
  Wallet,
} from 'lucide-react';
import manifest from './manifest.json';
import './style.css';

type Language = 'en' | 'ar';
type Artifact = { size: string; sha256: string };

const demoUrl = 'https://paver-ashy.vercel.app/demo';
const whatsappMessages: Record<Language, string> = {
  ar: 'مرحباً، أرغب في عرض توضيحي لنظام بيفر لإدارة مشاريع الإنشاءات',
  en: 'Hello, I would like to request a demo of Paver for construction project management.',
};
const getWhatsappUrl = (lang: Language) =>
  `https://wa.me/?text=${encodeURIComponent(whatsappMessages[lang])}`;

const artifacts = manifest as Record<string, Artifact>;
const downloads = [
  {
    platform: 'Windows',
    file: 'Paver-Setup-x64.exe',
    detail: {
      en: 'Windows 10 or later, x64, setup installer',
      ar: 'مثبّت لنظام Windows 10 أو أحدث بمعمارية x64',
    },
  },
  {
    platform: 'Linux',
    file: 'Paver-x86_64.AppImage',
    detail: {
      en: 'Linux, x86_64 AppImage',
      ar: 'AppImage لنظام Linux بمعمارية x86_64',
    },
  },
];

const copy = {
  ar: {
    brand: 'بيفر',
    home: 'الصفحة الرئيسية لبيفر',
    nav: 'التنقل الرئيسي',
    workflowsNav: 'سير العمل',
    featuresNav: 'المزايا',
    screensNav: 'الشاشات',
    downloadNav: 'سطح المكتب',
    navCta: 'جرّب النسخة التفاعلية',
    switchLanguage: 'Switch language to English',
    sampleBadge: 'مثال توضيحي',
    sampleSectionBadge: 'أرقام وبيانات توضيحية فقط',

    heroEyebrow: 'مساحة عمل لإدارة شركات المقاولات والإنشاءات',
    heroTitle: 'اضبط مشاريع الإنشاءات، العُهد، والمستخلصات من مكان واحد.',
    heroLead:
      'يجمع بيفر مواقع العمل، العُهد النقدية، مستخلصات المشاريع، أرصدة الموردين بالدينار الليبي، والميزانيات في لوحة واحدة واضحة بين المكتب والموقع.',
    primaryCta: 'جرّب النسخة التفاعلية الآن',
    whatsappCta: 'اطلب عرضاً عبر واتساب',
    desktopSubLink: 'أو نزّل نسخة سطح المكتب (Windows / Linux)',
    heroSpecs: [
      ['بالدينار الليبي (د.ل)', 'إدارة السيولة والذمم والعُهد بدقة'],
      ['واجهة عربية متكاملة', 'دعم كامل للاتجاه من اليمين إلى اليسار'],
      ['مكتب وموقع في آنٍ واحد', 'مطابقة فورية بين المصروفات والمستخلصات'],
    ],

    boardTitle: 'لوحة متابعة العمليات اليومية',
    boardSubtitle: 'بيفر — المقر والمواقع',
    boardKpis: [
      { label: 'السيولة المتاحة', value: '412,500 د.ل', tone: 'teal' as const },
      { label: 'عُهد قيد التسوية', value: '3 عُهد', tone: 'amber' as const },
      { label: 'مستخلصات نشطة', value: '4 مشاريع', tone: 'default' as const },
    ],
    boardProjectsTitle: 'تقدم المشاريع الجارية',
    boardProjectsMeta: 'متابعة الميزانية والإنجاز',
    boardProjects: [
      { name: 'توسعة مبنى إداري — جنزور', meta: '68% منجز · 184,000 د.ل', pct: 68, tone: 'teal' as const },
      { name: 'مجمع سكني — طريق السواني', meta: '42% منجز · 310,000 د.ل', pct: 42, tone: 'amber' as const },
      { name: 'تأهيل شبكة مياه — بنغازي', meta: '85% منجز · 96,500 د.ل', pct: 85, tone: 'teal' as const },
    ],
    boardAlertLabel: 'تنبيه مطابقة:',
    boardAlertText: 'عُهدة موقع السواني بانتظار تسوية 6,550 د.ل ومراجعة فاتورتين.',

    workflowsKicker: 'مصمم لبيئة العمل في ليبيا',
    workflowsTitle: 'سير عمل حقيقي لشركات المقاولات الليبية',
    workflowsDesc:
      'بدل الجداول المتفرقة والرسائل غير المنظمة، يعرض بيفر تفاصيل العُهد النقدية والمستخلصات وأرصدة الموردين بوضوح فوري.',

    custodyCard: {
      title: 'العُهدة النقدية',
      subtitle: 'م. طارق السويحلي · مشروع طريق السواني',
      status: 'قيد التسوية',
      handedLabel: 'قيمة العُهدة المسلّمة',
      handedVal: '25,000 د.ل',
      remainingLabel: 'المتبقي للتسوية',
      remainingVal: '6,550 د.ل',
      progressLabel: 'المصروف بفواتير معتمدة',
      progressVal: '18,450 د.ل (74%)',
      pct: 74,
      items: [
        { name: 'خرسانة جاهزة C30', detail: 'فاتورة #1042 · مرفق إيصال', amount: '11,200 د.ل' },
        { name: 'مواد سباكة وكهرباء', detail: 'فاتورة #1048 · موقع السواني', amount: '5,100 د.ل' },
        { name: 'وقود مولد الموقع', detail: 'إيصال #1051 · مصروف يومي', amount: '2,150 د.ل' },
      ],
      footLabel: 'حالة المطابقة المالية',
      footValue: 'متطابق مع الخزينة',
    },

    claimCard: {
      title: 'مستخلصات المشاريع',
      claimNum: 'مستخلص رقم 3',
      subtitle: 'توسعة مبنى إداري — جنزور · جهة الإشراف',
      status: 'جاهز للصرف',
      grossLabel: 'قيمة الأعمال المنجزة',
      grossVal: '184,000 د.ل',
      netLabel: 'صافي المستحق للصرف',
      netVal: '165,600 د.ل',
      progressLabel: 'نسبة الإنجاز التراكمي للمشروع',
      progressVal: '68%',
      pct: 68,
      steps: [
        { label: 'حصر الكميات', done: true },
        { label: 'اعتماد المهندس المشرف', done: true },
        { label: 'إصدار أمر الصرف', done: false },
      ],
      footLabel: 'استقطاعات وضمان أعمال (10%)',
      footValue: '18,400 د.ل',
    },

    suppliersCard: {
      title: 'أرصدة الموردين بالدينار الليبي',
      subtitle: 'متابعة الذمم والفواتير المستحقة حسب المورد',
      status: '3 موردين نشطين',
      rows: [
        {
          name: 'شركة الساحل لمواد البناء',
          detail: 'أسمنت وحديد تسليح · 3 فواتير',
          amount: '42,800 د.ل',
          badge: 'مستحق خلال 7 أيام',
          tone: 'amber' as const,
        },
        {
          name: 'مصنع طرابلس للحديد والصلب',
          detail: 'توريد هياكل ومقاطع · فاتورة #884',
          amount: '86,500 د.ل',
          badge: 'مجدول للدفع',
          tone: 'teal' as const,
        },
        {
          name: 'مؤسسة النجم للخرسانة الجاهزة',
          detail: 'صب أساسات وأعمدة · مقفل',
          amount: '0 د.ل',
          badge: 'مسدّد بالكامل',
          tone: 'slate' as const,
        },
      ],
      footLabel: 'إجمالي الذمم المستحقة للموردين',
      footValue: '129,300 د.ل',
    },

    featuresKicker: 'بنية تشغيلية متكاملة',
    featuresTitle: 'كل ما تحتاجه إدارة الإنشاءات في نظام واحد',
    featuresDesc:
      'يربط بيفر الجوانب الهندسية والميدانية بالخزينة والمشتريات لتكون الصورة المالية والتنفيذية واضحة في كل لحظة.',
    features: [
      {
        title: 'المشاريع والمواقع والجدول الزمني',
        body: 'تابع مراحل التنفيذ، نسب الإنجاز، ملاحظات الموقع، ومواعيد التسليم لكل مشروع دون تشتت.',
        icon: 'projects' as const,
      },
      {
        title: 'العُهد والخزينة والمطابقة المالية',
        body: 'راقب ما سُلّم للمهندسين والموظفين، الفواتير المرفقة، الفروقات الدفترية، وميزانية كل مشروع بالدينار الليبي.',
        icon: 'finance' as const,
      },
      {
        title: 'المواد والمشتريات والموردون',
        body: 'نظّم طلبات المواد من الموقع، أرصدة المخزون، فواتير الموردين الآجلة، والدفعات المجدولة.',
        icon: 'materials' as const,
      },
      {
        title: 'فرق العمل والأصول والمعدات',
        body: 'تابع توزيع الفرق والمسؤوليات وتكاليف العمالة والمعدات على مستوى كل مشروع وموقع.',
        icon: 'teams' as const,
      },
    ],

    howKicker: 'خطوات واضحة للبدء',
    howTitle: 'كيف ينتظم العمل داخل بيفر',
    steps: [
      {
        num: '01',
        title: 'أنشئ مشاريعك ومواقعك',
        body: 'أضف المشاريع والميزانيات المعتمدة والموردين والفرق الميدانية في مساحة عمل منظمة.',
      },
      {
        num: '02',
        title: 'سجّل العُهد والفواتير والمستخلصات',
        body: 'اربط كل عُهدة نقدية أو فاتورة مورد أو مستخلص مشروع بمشروعه مباشرة مع إرفاق الإيصالات.',
      },
      {
        num: '03',
        title: 'اتخذ القرار على أرقام مطابقة',
        body: 'راجع لوحة القيادة وتقارير المطابقة لمعرفة السيولة المتاحة وما يحتاج إلى متابعة فورية.',
      },
    ],

    screensKicker: 'من داخل النظام',
    screensTitle: 'لقطات فعلية من مساحة عمل بيفر',
    screensDesc: 'استعرض شاشات لوحة القيادة، المشاريع، المالية والمطابقة، والمخزون كما يعمل بها الفريق يومياً.',
    openFull: 'فتح بالحجم الكامل',
    screens: [
      {
        src: '/demo/dashboard.webp',
        caption: 'لوحة القيادة والسيولة',
        alt: 'لقطة من لوحة قيادة بيفر تعرض السيولة التقديرية والمشاريع الجارية',
      },
      {
        src: '/demo/finance.webp',
        caption: 'المالية والمطابقة والعُهد',
        alt: 'لقطة من شاشة المالية والمطابقة في بيفر تعرض العُهد والميزانيات والفواتير',
      },
      {
        src: '/demo/projects.webp',
        caption: 'المشاريع ونسب التقدم',
        alt: 'لقطة من شاشة المشاريع في بيفر تعرض مشاريع الإنشاءات وتقدمها',
      },
      {
        src: '/demo/inventory.webp',
        caption: 'المواد والمخزون',
        alt: 'لقطة من شاشة المواد والمخزون في بيفر',
      },
    ],

    videoKicker: 'جولة مرئية سريعة',
    videoTitle: 'شاهد طريقة عمل بيفر',
    videoBody: 'جولة مسجلة مسبقاً في مساحة عمل بيفر بتعليق صوتي مولّد اصطناعياً.',
    videoFallback: 'متصفحك لا يدعم تشغيل الفيديو.',
    videoLink: 'افتح الفيديو مباشرة',

    midCtaTitle: 'جاهز لتجربة بيفر على بيانات مشاريعك؟',
    midCtaBody: 'افتح النسخة التفاعلية مباشرة من المتصفح، أو تواصل معنا عبر واتساب لترتيب عرض توضيحي مخصص لفريقك.',

    downloadKicker: 'خيار إضافي للحاسوب',
    downloadTitle: 'نسخة سطح المكتب (Windows و Linux)',
    downloadBody:
      'يمكنك استخدام بيفر مباشرة من المتصفح عبر النسخة التفاعلية، أو تنزيل غلاف سطح المكتب لفتح مساحة العمل المستضافة بأمان. الملفات غير موقّعة رقمياً وقد يعرض نظام التشغيل تحذيراً.',
    downloadBtn: 'تنزيل',
    coming: 'قريباً',
    macDetail: 'يتطلب إصدار macOS إعداد نسخة وتوقيعها على جهاز Mac.',
    downloadNote:
      'ملف Windows هو مثبّت سريع (.exe) يثبّت التطبيق لحسابك ويضيف اختصارات إلى قائمة Start وسطح المكتب. التطبيقات غير موقّعة رقمياً، لذلك قد يعرض SmartScreen تحذيراً. اختر More info ثم Run anyway. قد تختلف أسماء الأزرار حسب لغة Windows.',
    sizeUnavailable: 'الحجم غير متاح',
    shaUnavailable: 'غير متاح',

    faqKicker: 'إجابات سريعة',
    faqTitle: 'الأسئلة الشائعة',
    faqDesc: 'أبرز الاستفسارات حول تجربة بيفر، استخدامه عبر الويب، وتطبيق سطح المكتب.',
    faqs: [
      [
        'ما هو بيفر؟',
        'مساحة عمل لإدارة عمليات الإنشاءات والمقاولات، تشمل المشاريع والمواقع والعُهد النقدية والمستخلصات والمواد والموردين والميزانيات والتقارير.',
      ],
      [
        'هل أحتاج إلى تنزيل برنامج لتجربة بيفر؟',
        'لا. يمكنك البدء فوراً عبر النسخة التفاعلية على الويب من أي متصفح حديث، بينما يتوفر تطبيق سطح المكتب كخيار إضافي.',
      ],
      [
        'ما وظيفة تطبيق سطح المكتب؟',
        'هو غلاف آمن يفتح مساحة عمل بيفر المستضافة مباشرة مع اختصارات سطح المكتب، ولا يتضمن الشيفرة المصدرية للتطبيق الخاص.',
      ],
      [
        'لماذا يعرض Windows تحذيراً عند التثبيت؟',
        'إصدارات سطح المكتب الحالية غير موقّعة رقمياً، لذلك قد يعرض Windows SmartScreen تحذيراً عند تشغيل المثبّت.',
      ],
      [
        'هل يعمل بيفر دون اتصال بالإنترنت؟',
        'يتطلب استخدام مساحة العمل المستضافة اتصالاً بالإنترنت لحفظ البيانات ومزامنتها، بينما يعرض غلاف سطح المكتب شاشة تنبيه مع خيار إعادة المحاولة عند انقطاع الاتصال.',
      ],
    ],

    footerTagline: 'مساحة عمل لإدارة عمليات الإنشاءات والمقاولات.',
    footerDemo: 'النسخة التفاعلية',
    footerWhatsapp: 'عرض عبر واتساب',
    footerDesktop: 'تنزيل لسطح المكتب',
    footerContactLabel: 'للتواصل:',
    footerNote: 'جميع الأرقام في البطاقات التوضيحية أعلاه أمثلة افتراضية لأغراض العرض.',
  },

  en: {
    brand: 'Paver',
    home: 'Paver home',
    nav: 'Main navigation',
    workflowsNav: 'Workflows',
    featuresNav: 'Features',
    screensNav: 'Screens',
    downloadNav: 'Desktop',
    navCta: 'Interactive demo',
    switchLanguage: 'غيّر اللغة إلى العربية',
    sampleBadge: 'Illustrative example',
    sampleSectionBadge: 'Illustrative sample figures',

    heroEyebrow: 'Construction operations workspace for contractors',
    heroTitle: 'Control projects, cash advances, and progress claims in one workspace.',
    heroLead:
      'Paver connects construction sites, field custody advances, project progress claims, supplier balances in LYD, and budgets between the office and the field.',
    primaryCta: 'Try the interactive demo now',
    whatsappCta: 'Request a demo on WhatsApp',
    desktopSubLink: 'Or download the desktop app (Windows / Linux)',
    heroSpecs: [
      ['Libyan Dinar (LYD) ready', 'Track cash custody, payables, and budgets'],
      ['Arabic-first & bilingual', 'Full RTL Arabic and LTR English support'],
      ['Office & site aligned', 'Instant reconciliation of claims and receipts'],
    ],

    boardTitle: 'Daily Operations Overview',
    boardSubtitle: 'Paver — HQ & Active Sites',
    boardKpis: [
      { label: 'Available liquidity', value: '412,500 LYD', tone: 'teal' as const },
      { label: 'Open cash advances', value: '3 advances', tone: 'amber' as const },
      { label: 'Active progress claims', value: '4 projects', tone: 'default' as const },
    ],
    boardProjectsTitle: 'Active Site Progress',
    boardProjectsMeta: 'Budget & completion status',
    boardProjects: [
      { name: 'Admin Annex Expansion — Janzour', meta: '68% complete · 184,000 LYD', pct: 68, tone: 'teal' as const },
      { name: 'Residential Block — Al-Swani Rd', meta: '42% complete · 310,000 LYD', pct: 42, tone: 'amber' as const },
      { name: 'Water Network Rehab — Benghazi', meta: '85% complete · 96,500 LYD', pct: 85, tone: 'teal' as const },
    ],
    boardAlertLabel: 'Reconciliation alert:',
    boardAlertText: 'Al-Swani site cash custody has 6,550 LYD pending settlement and 2 receipts under review.',

    workflowsKicker: 'Built for Libyan contracting teams',
    workflowsTitle: 'Real Libyan contractor workflows, clearly structured',
    workflowsDesc:
      'Replace scattered spreadsheets and chat threads with native screens for cash custody, project progress claims, and supplier balances in LYD.',

    custodyCard: {
      title: 'Cash Advance & Custody',
      subtitle: 'Eng. Tarek Al-Swehli · Al-Swani Rd Site',
      status: 'Pending settlement',
      handedLabel: 'Advance issued',
      handedVal: '25,000 LYD',
      remainingLabel: 'Remaining to settle',
      remainingVal: '6,550 LYD',
      progressLabel: 'Spent with verified receipts',
      progressVal: '18,450 LYD (74%)',
      pct: 74,
      items: [
        { name: 'Ready-mix concrete C30', detail: 'Invoice #1042 · Receipt attached', amount: '11,200 LYD' },
        { name: 'Plumbing & electrical supplies', detail: 'Invoice #1048 · Al-Swani site', amount: '5,100 LYD' },
        { name: 'Site generator fuel', detail: 'Receipt #1051 · Daily expense', amount: '2,150 LYD' },
      ],
      footLabel: 'Ledger reconciliation',
      footValue: 'Matched with treasury',
    },

    claimCard: {
      title: 'Project Progress Claims',
      claimNum: 'Claim #3',
      subtitle: 'Admin Annex Expansion — Janzour · Supervision',
      status: 'Ready for payout',
      grossLabel: 'Completed works value',
      grossVal: '184,000 LYD',
      netLabel: 'Net payable amount',
      netVal: '165,600 LYD',
      progressLabel: 'Cumulative project completion',
      progressVal: '68%',
      pct: 68,
      steps: [
        { label: 'Quantity survey', done: true },
        { label: 'Consultant sign-off', done: true },
        { label: 'Payment order', done: false },
      ],
      footLabel: 'Retention & deductions (10%)',
      footValue: '18,400 LYD',
    },

    suppliersCard: {
      title: 'Supplier Balances in LYD',
      subtitle: 'Track payables and scheduled invoices by vendor',
      status: '3 active suppliers',
      rows: [
        {
          name: 'Al-Sahel Building Materials Co.',
          detail: 'Cement & rebar · 3 invoices',
          amount: '42,800 LYD',
          badge: 'Due in 7 days',
          tone: 'amber' as const,
        },
        {
          name: 'Tripoli Steel & Iron Works',
          detail: 'Structural steel supply · Inv #884',
          amount: '86,500 LYD',
          badge: 'Scheduled',
          tone: 'teal' as const,
        },
        {
          name: 'Al-Najm Ready-Mix Concrete',
          detail: 'Foundations & columns · Closed',
          amount: '0 LYD',
          badge: 'Paid in full',
          tone: 'slate' as const,
        },
      ],
      footLabel: 'Total supplier payables',
      footValue: '129,300 LYD',
    },

    featuresKicker: 'Unified construction control',
    featuresTitle: 'Everything around the build in one workspace',
    featuresDesc:
      'Paver connects site execution with treasury, purchasing, and reconciliation so managers always see the real numbers.',
    features: [
      {
        title: 'Projects, sites, and schedules',
        body: 'Track milestones, site progress, field notes, and delivery deadlines across every project.',
        icon: 'projects' as const,
      },
      {
        title: 'Cash custody, treasury, and reconciliation',
        body: 'Follow employee advances, verified receipts, ledger discrepancies, and project budgets in LYD.',
        icon: 'finance' as const,
      },
      {
        title: 'Materials, purchasing, and suppliers',
        body: 'Manage site material requests, stock levels, supplier invoices, and scheduled payments.',
        icon: 'materials' as const,
      },
      {
        title: 'Workforce, assets, and equipment',
        body: 'Keep field teams, responsibilities, labor expenses, and site machinery organized per project.',
        icon: 'teams' as const,
      },
    ],

    howKicker: 'Clear operational flow',
    howTitle: 'How teams run daily work in Paver',
    steps: [
      {
        num: '01',
        title: 'Set up projects and budgets',
        body: 'Organize active construction sites, approved budgets, suppliers, and site engineers in one workspace.',
      },
      {
        num: '02',
        title: 'Record advances, bills, and claims',
        body: 'Tie every cash advance, vendor invoice, and progress claim directly to its project with receipts attached.',
      },
      {
        num: '03',
        title: 'Decide on reconciled numbers',
        body: 'Use the live dashboard and reconciliation checks to spot variances and approve the next payout with confidence.',
      },
    ],

    screensKicker: 'Inside the application',
    screensTitle: 'Actual screens from the Paver workspace',
    screensDesc: 'Explore the dashboard, financial reconciliation, project tracking, and inventory screens used every day.',
    openFull: 'Open full size',
    screens: [
      {
        src: '/demo/dashboard.webp',
        caption: 'Executive dashboard & cashflow',
        alt: 'Paver workspace dashboard showing liquidity and active projects',
      },
      {
        src: '/demo/finance.webp',
        caption: 'Finance, advances & reconciliation',
        alt: 'Paver workspace finance screen showing cash advances, reconciliation, and invoices',
      },
      {
        src: '/demo/projects.webp',
        caption: 'Projects & completion progress',
        alt: 'Paver workspace showing construction projects and their progress',
      },
      {
        src: '/demo/inventory.webp',
        caption: 'Materials & inventory',
        alt: 'Paver workspace showing materials and inventory',
      },
    ],

    videoKicker: 'Quick walkthrough',
    videoTitle: 'See how Paver works',
    videoBody: 'A prerecorded walkthrough of the Paver workspace with synthetic narration.',
    videoFallback: 'Your browser does not support HTML video.',
    videoLink: 'Open the video directly',

    midCtaTitle: 'Ready to test Paver with your team?',
    midCtaBody: 'Open the interactive web demo right in your browser, or message us on WhatsApp for a guided walkthrough.',

    downloadKicker: 'Optional desktop wrapper',
    downloadTitle: 'Paver for desktop (Windows & Linux)',
    downloadBody:
      'Use Paver directly in your browser via the interactive demo, or install the desktop wrapper to open the hosted workspace securely. Builds are unsigned and may show an OS warning.',
    downloadBtn: 'Download',
    coming: 'Coming later',
    macDetail: 'A macOS build is coming later and requires a Mac to build and sign.',
    downloadNote:
      'Windows is a one-click setup .exe that installs for your user and adds Start Menu and desktop shortcuts. Builds are not code-signed, so SmartScreen may warn. Choose More info → Run anyway. Button labels may differ with your Windows language.',
    sizeUnavailable: 'Size unavailable',
    shaUnavailable: 'Unavailable',

    faqKicker: 'Quick answers',
    faqTitle: 'Frequently asked questions',
    faqDesc: 'Key details about trying Paver online, daily workflows, and the desktop app.',
    faqs: [
      [
        'What is Paver?',
        'A construction operations workspace for projects, sites, cash custody, progress claims, materials, suppliers, workforce, budgets, and reporting.',
      ],
      [
        'Do I need to install anything to try Paver?',
        'No. You can launch the interactive demo immediately in any modern browser. The desktop wrapper is optional.',
      ],
      [
        'What does the desktop app do?',
        'It is a secure desktop wrapper that opens the hosted Paver web app with desktop shortcuts. It does not include private application source.',
      ],
      [
        'Why does Windows show a warning?',
        'The desktop builds are unsigned, so Windows SmartScreen may show a warning when you run the installer.',
      ],
      [
        'Can I use Paver offline?',
        'The hosted workspace requires an internet connection. The desktop wrapper includes an offline notice with a retry option.',
      ],
    ],

    footerTagline: 'Construction operations workspace for contracting teams.',
    footerDemo: 'Interactive demo',
    footerWhatsapp: 'WhatsApp demo',
    footerDesktop: 'Desktop downloads',
    footerContactLabel: 'Contact:',
    footerNote: 'All sample figures shown in the workflow preview cards are illustrative examples.',
  },
} as const;

function getInitialLanguage(): Language {
  try {
    const saved = localStorage.getItem('site-language');
    if (saved === 'en' || saved === 'ar') return saved;
  } catch {
    /* Storage may be disabled. */
  }
  return 'ar';
}

function FeatureIcon({ type }: { type: 'projects' | 'finance' | 'materials' | 'teams' }) {
  switch (type) {
    case 'projects':
      return <Building2 size={17} aria-hidden="true" />;
    case 'finance':
      return <Wallet size={17} aria-hidden="true" />;
    case 'materials':
      return <Layers size={17} aria-hidden="true" />;
    case 'teams':
      return <HardHat size={17} aria-hidden="true" />;
  }
}

function App() {
  const [language, setLanguage] = useState<Language>(getInitialLanguage);
  const t = copy[language];
  const whatsappUrl = getWhatsappUrl(language);

  useEffect(() => {
    const rtl = language === 'ar';
    document.documentElement.lang = language;
    document.documentElement.dir = rtl ? 'rtl' : 'ltr';
    document.title = rtl
      ? 'بيفر — مساحة عمل لإدارة الإنشاءات'
      : 'Paver — Construction workspace';
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute(
        'content',
        rtl
          ? 'يجمع بيفر مشاريع الإنشاءات والمواقع والعُهد النقدية والمستخلصات وأرصدة الموردين والميزانيات في مساحة عمل واحدة لفرق المقاولات.'
          : 'Paver brings construction projects, sites, cash advances, progress claims, supplier balances and budgets into one clear workspace.',
      );
    try {
      localStorage.setItem('site-language', language);
    } catch {
      /* Storage may be disabled. */
    }
  }, [language]);

  const videoBase = language === 'ar' ? '/demo/paver-explainer-ar' : '/demo/paver-explainer';

  return (
    <div id="top">
      <header className="site-header">
        <div className="nav wrap">
          <a className="brand" href="#top" aria-label={t.home}>
            <span className="mark" aria-hidden="true">
              P
            </span>
            <span>{t.brand}</span>
          </a>

          <nav className="nav-links" aria-label={t.nav}>
            <a href="#workflows">{t.workflowsNav}</a>
            <a href="#features">{t.featuresNav}</a>
            <a href="#screens">{t.screensNav}</a>
            <a href="#download">{t.downloadNav}</a>
          </nav>

          <div className="nav-actions">
            <button
              className="language-toggle"
              type="button"
              onClick={() => setLanguage((current) => (current === 'ar' ? 'en' : 'ar'))}
              aria-pressed={language === 'ar'}
              aria-label={t.switchLanguage}
            >
              <span className={language === 'ar' ? 'lang-active' : undefined}>عربي</span>
              <span className="lang-sep" aria-hidden="true">
                |
              </span>
              <span className={language === 'en' ? 'lang-active' : undefined}>EN</span>
            </button>
            <a
              className="button primary nav-cta"
              href={demoUrl}
              target="_blank"
              rel="noreferrer"
            >
              <span>{t.navCta}</span>
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </div>
        </div>
      </header>

      <main>
        {/* Hero Section */}
        <section className="hero-band">
          <div className="hero wrap">
            <div className="hero-copy">
              <div className="hero-eyebrow">
                <span className="eyebrow-dot" aria-hidden="true" />
                <span>{t.heroEyebrow}</span>
              </div>
              <h1>{t.heroTitle}</h1>
              <p className="hero-lead">{t.heroLead}</p>

              <div className="hero-actions">
                <a
                  className="button primary"
                  href={demoUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  <span>{t.primaryCta}</span>
                  <ArrowUpRight size={18} aria-hidden="true" />
                </a>
                <a
                  className="button whatsapp"
                  href={whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  <MessageCircle size={17} aria-hidden="true" />
                  <span>{t.whatsappCta}</span>
                </a>
              </div>

              <div className="hero-sub-action">
                <a className="desktop-link" href="#download">
                  <Download size={14} aria-hidden="true" />
                  <span>{t.desktopSubLink}</span>
                </a>
              </div>

              <div className="hero-specs">
                {t.heroSpecs.map(([title, desc]) => (
                  <div className="hero-spec-item" key={title}>
                    <strong>{title}</strong>
                    <span>{desc}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Native HTML/CSS Command Overview Card */}
            <aside className="hero-board" aria-label={t.boardTitle}>
              <div className="board-header">
                <div className="board-title-group">
                  <span className="mark" aria-hidden="true">
                    P
                  </span>
                  <div>
                    <strong>{t.boardTitle}</strong>
                    <div>
                      <span>{t.boardSubtitle}</span>
                    </div>
                  </div>
                </div>
                <span className="sample-pill on-dark">{t.sampleBadge}</span>
              </div>

              <div className="board-body">
                <div className="board-kpis">
                  {t.boardKpis.map((kpi) => (
                    <div className="board-kpi" key={kpi.label}>
                      <span className="board-kpi-label">{kpi.label}</span>
                      <strong
                        className={`board-kpi-value num${
                          kpi.tone === 'teal'
                            ? ' accent-teal'
                            : kpi.tone === 'amber'
                              ? ' accent-amber'
                              : ''
                        }`}
                      >
                        {kpi.value}
                      </strong>
                    </div>
                  ))}
                </div>

                <div className="board-panel">
                  <div className="board-panel-head">
                    <strong>{t.boardProjectsTitle}</strong>
                    <span>{t.boardProjectsMeta}</span>
                  </div>
                  <div className="board-rows">
                    {t.boardProjects.map((project) => (
                      <div className="board-row" key={project.name}>
                        <div className="board-row-top">
                          <strong>{project.name}</strong>
                          <span className="num">{project.meta}</span>
                        </div>
                        <div className="bar-track" aria-hidden="true">
                          <div
                            className={`bar-fill${project.tone === 'amber' ? ' amber' : ''}`}
                            style={{ width: `${project.pct}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="board-alert">
                  <div>
                    <strong>{t.boardAlertLabel}</strong> {t.boardAlertText}
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </section>

        {/* Native Arabic UI Preview Cards: Libyan Contractor Workflows */}
        <section id="workflows" className="section workflows-section" aria-labelledby="workflows-title">
          <div className="wrap">
            <div className="section-header">
              <div>
                <div className="section-kicker">{t.workflowsKicker}</div>
                <h2 id="workflows-title">{t.workflowsTitle}</h2>
                <p className="section-desc">{t.workflowsDesc}</p>
              </div>
              <span className="sample-pill on-light">{t.sampleSectionBadge}</span>
            </div>

            <div className="workflows-grid">
              {/* Card 1: العُهدة النقدية (Cash Advance / Custody) */}
              <article className="ui-card accent-amber">
                <div className="ui-card-head">
                  <div className="ui-card-head-top">
                    <h3 className="ui-card-title">
                      <span className="ui-icon-badge" aria-hidden="true">
                        <Wallet size={16} />
                      </span>
                      <span>{t.custodyCard.title}</span>
                    </h3>
                    <span className="status-badge amber">{t.custodyCard.status}</span>
                  </div>
                  <p className="ui-card-sub">{t.custodyCard.subtitle}</p>
                </div>

                <div className="ui-card-body">
                  <div className="metric-pair">
                    <div className="metric-box">
                      <span>{t.custodyCard.handedLabel}</span>
                      <strong className="num">{t.custodyCard.handedVal}</strong>
                    </div>
                    <div className="metric-box">
                      <span>{t.custodyCard.remainingLabel}</span>
                      <strong className="num amber">{t.custodyCard.remainingVal}</strong>
                    </div>
                  </div>

                  <div className="progress-block">
                    <div className="progress-meta">
                      <span>{t.custodyCard.progressLabel}</span>
                      <strong className="num">{t.custodyCard.progressVal}</strong>
                    </div>
                    <div className="bar-track light" aria-hidden="true">
                      <div className="bar-fill" style={{ width: `${t.custodyCard.pct}%` }} />
                    </div>
                  </div>

                  <div className="ledger-list">
                    {t.custodyCard.items.map((item) => (
                      <div className="ledger-row" key={item.name}>
                        <div className="ledger-name">
                          <strong>{item.name}</strong>
                          <span>{item.detail}</span>
                        </div>
                        <div className="ledger-amount">
                          <strong className="num">{item.amount}</strong>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="ui-card-foot">
                  <span>{t.custodyCard.footLabel}: {t.custodyCard.footValue}</span>
                  <span className="sample-pill on-light">{t.sampleBadge}</span>
                </div>
              </article>

              {/* Card 2: مستخلصات المشاريع (Project Progress Claims) */}
              <article className="ui-card accent-teal">
                <div className="ui-card-head">
                  <div className="ui-card-head-top">
                    <h3 className="ui-card-title">
                      <span className="ui-icon-badge teal" aria-hidden="true">
                        <FileCheck2 size={16} />
                      </span>
                      <span>{t.claimCard.title}</span>
                    </h3>
                    <span className="status-badge teal">{t.claimCard.claimNum}</span>
                  </div>
                  <p className="ui-card-sub">{t.claimCard.subtitle}</p>
                </div>

                <div className="ui-card-body">
                  <div className="metric-pair">
                    <div className="metric-box">
                      <span>{t.claimCard.grossLabel}</span>
                      <strong className="num">{t.claimCard.grossVal}</strong>
                    </div>
                    <div className="metric-box">
                      <span>{t.claimCard.netLabel}</span>
                      <strong className="num teal">{t.claimCard.netVal}</strong>
                    </div>
                  </div>

                  <div className="progress-block">
                    <div className="progress-meta">
                      <span>{t.claimCard.progressLabel}</span>
                      <strong className="num">{t.claimCard.progressVal}</strong>
                    </div>
                    <div className="bar-track light" aria-hidden="true">
                      <div className="bar-fill" style={{ width: `${t.claimCard.pct}%` }} />
                    </div>
                  </div>

                  <div className="claim-steps">
                    {t.claimCard.steps.map((step) => (
                      <span
                        className={`claim-step ${step.done ? 'done' : 'pending'}`}
                        key={step.label}
                      >
                        {step.done ? (
                          <CheckCircle2 size={14} aria-hidden="true" />
                        ) : (
                          <Clock size={14} aria-hidden="true" />
                        )}
                        <span>{step.label}</span>
                      </span>
                    ))}
                  </div>

                  <div className="ledger-list">
                    <div className="ledger-row">
                      <div className="ledger-name">
                        <strong>{t.claimCard.footLabel}</strong>
                      </div>
                      <div className="ledger-amount">
                        <strong className="num">{t.claimCard.footValue}</strong>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="ui-card-foot">
                  <span className="status-badge teal">{t.claimCard.status}</span>
                  <span className="sample-pill on-light">{t.sampleBadge}</span>
                </div>
              </article>

              {/* Card 3: أرصدة الموردين بالدينار الليبي (Supplier Balances in LYD) */}
              <article className="ui-card accent-navy">
                <div className="ui-card-head">
                  <div className="ui-card-head-top">
                    <h3 className="ui-card-title">
                      <span className="ui-icon-badge" aria-hidden="true">
                        <Building2 size={16} />
                      </span>
                      <span>{t.suppliersCard.title}</span>
                    </h3>
                    <span className="status-badge slate">{t.suppliersCard.status}</span>
                  </div>
                  <p className="ui-card-sub">{t.suppliersCard.subtitle}</p>
                </div>

                <div className="ui-card-body">
                  <div className="ledger-list">
                    {t.suppliersCard.rows.map((row) => (
                      <div className="ledger-row" key={row.name}>
                        <div className="ledger-name">
                          <strong>{row.name}</strong>
                          <span>{row.detail}</span>
                        </div>
                        <div className="ledger-amount">
                          <strong className="num">{row.amount}</strong>
                          <span className={`status-badge ${row.tone}`}>{row.badge}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="ui-card-foot">
                  <div>
                    <span>{t.suppliersCard.footLabel}: </span>
                    <strong className="num">{t.suppliersCard.footValue}</strong>
                  </div>
                  <span className="sample-pill on-light">{t.sampleBadge}</span>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* Core Capabilities */}
        <section id="features" className="section features-section" aria-labelledby="features-title">
          <div className="wrap">
            <div className="section-header">
              <div>
                <div className="section-kicker">{t.featuresKicker}</div>
                <h2 id="features-title">{t.featuresTitle}</h2>
                <p className="section-desc">{t.featuresDesc}</p>
              </div>
            </div>

            <div className="feature-grid">
              {t.features.map((item) => (
                <article className="feature-card" key={item.title}>
                  <div className="feature-card-head">
                    <span className="ui-icon-badge" aria-hidden="true">
                      <FeatureIcon type={item.icon} />
                    </span>
                    <h3>{item.title}</h3>
                  </div>
                  <p>{item.body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* How it works */}
        <section className="section how-section" aria-labelledby="how-title">
          <div className="wrap">
            <div className="section-header">
              <div>
                <div className="section-kicker">{t.howKicker}</div>
                <h2 id="how-title">{t.howTitle}</h2>
              </div>
            </div>

            <div className="steps-grid">
              {t.steps.map((step) => (
                <article className="step-card" key={step.num}>
                  <span className="step-num num">{step.num}</span>
                  <h3>{step.title}</h3>
                  <p>{step.body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Product Tour — Real Screenshots */}
        <section id="screens" className="section product-tour" aria-labelledby="screens-title">
          <div className="wrap">
            <div className="section-header">
              <div>
                <div className="section-kicker">{t.screensKicker}</div>
                <h2 id="screens-title">{t.screensTitle}</h2>
                <p className="section-desc">{t.screensDesc}</p>
              </div>
            </div>

            <div className="screens-gallery">
              {t.screens.map((screen) => (
                <figure key={screen.src}>
                  <a
                    className="screen-link"
                    href={screen.src}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={
                      language === 'ar'
                        ? `افتح لقطة ${screen.caption} بالحجم الكامل في علامة تبويب جديدة`
                        : `Open full-size ${screen.caption.toLowerCase()} screenshot in a new tab`
                    }
                  >
                    <img src={screen.src} alt={screen.alt} loading="lazy" />
                  </a>
                  <figcaption>
                    <strong>{screen.caption}</strong>
                    <span>{t.openFull}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* Video Walkthrough */}
        <section className="section video-section" aria-labelledby="video-title">
          <div className="wrap">
            <div className="section-header">
              <div>
                <div className="section-kicker">{t.videoKicker}</div>
                <h2 id="video-title">{t.videoTitle}</h2>
                <p className="section-desc">{t.videoBody}</p>
              </div>
            </div>

            <div className="video-shell">
              <video
                key={language}
                className="explainer-video"
                controls
                playsInline
                preload="metadata"
                poster={
                  language === 'ar' ? '/demo/video-poster-ar.jpg' : '/demo/video-poster.jpg'
                }
              >
                <source src={`${videoBase}.mp4`} type="video/mp4" />
                <track
                  kind="captions"
                  src={`${videoBase}.vtt`}
                  srcLang={language}
                  label={language === 'ar' ? 'العربية' : 'English'}
                  default
                />
                {t.videoFallback} <a href={`${videoBase}.mp4`}>{t.videoLink}</a>
              </video>
            </div>
          </div>
        </section>

        {/* Conversion CTA Band */}
        <section className="section cta-band" aria-labelledby="mid-cta-title">
          <div className="wrap cta-box">
            <div>
              <h2 id="mid-cta-title">{t.midCtaTitle}</h2>
              <p>{t.midCtaBody}</p>
            </div>
            <div className="cta-actions">
              <a
                className="button primary"
                href={demoUrl}
                target="_blank"
                rel="noreferrer"
              >
                <span>{t.primaryCta}</span>
                <ArrowUpRight size={17} aria-hidden="true" />
              </a>
              <a
                className="button whatsapp"
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
              >
                <MessageCircle size={17} aria-hidden="true" />
                <span>{t.whatsappCta}</span>
              </a>
            </div>
          </div>
        </section>

        {/* Desktop Downloads (Secondary, lower on page) */}
        <section id="download" className="section download-section" aria-labelledby="download-title">
          <div className="wrap">
            <div className="download-card">
              <div className="section-kicker">{t.downloadKicker}</div>
              <h2 id="download-title">{t.downloadTitle}</h2>
              <p className="section-desc">{t.downloadBody}</p>

              <div className="download-list">
                {downloads.map(({ platform, file, detail }) => (
                  <div className="download-row" key={file}>
                    <div>
                      <h3 dir="ltr">{platform}</h3>
                      <p>{detail[language]}</p>
                      <p className="integrity">
                        <bdi dir={language === 'ar' && !artifacts[file]?.size ? 'rtl' : 'ltr'}>
                          {artifacts[file]?.size ?? t.sizeUnavailable}
                        </bdi>{' '}
                        <span>SHA256</span>{' '}
                        <code dir={language === 'ar' && !artifacts[file]?.sha256 ? 'rtl' : 'ltr'}>
                          {artifacts[file]?.sha256 ?? t.shaUnavailable}
                        </code>
                      </p>
                    </div>
                    <a
                      className="button secondary-light"
                      href={`https://github.com/MaeenAlganimi/paver/releases/latest/download/${file}`}
                    >
                      <Download size={15} aria-hidden="true" />
                      <span>{t.downloadBtn}</span>
                    </a>
                  </div>
                ))}

                <div className="download-row">
                  <div>
                    <h3 dir="ltr">macOS</h3>
                    <p>{t.macDetail}</p>
                  </div>
                  <span className="coming-pill">{t.coming}</span>
                </div>
              </div>

              <p className="download-note">
                <ShieldCheck
                  size={15}
                  aria-hidden="true"
                  style={{ verticalAlign: 'middle', marginInlineEnd: 6 }}
                />
                {t.downloadNote}
              </p>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="section faq-section" aria-labelledby="faq-title">
          <div className="wrap faq-layout">
            <div>
              <div className="section-kicker">{t.faqKicker}</div>
              <h2 id="faq-title">{t.faqTitle}</h2>
              <p className="section-desc">{t.faqDesc}</p>
            </div>

            <div className="faq-list">
              {t.faqs.map(([question, answer]) => (
                <details key={question}>
                  <summary>
                    <span>{question}</span>
                    <ChevronDown size={18} aria-hidden="true" />
                  </summary>
                  <p>{answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer wrap">
          <div className="footer-top">
            <div className="footer-brand-block">
              <a className="brand" href="#top">
                <span className="mark" aria-hidden="true">
                  P
                </span>
                <span>{t.brand}</span>
              </a>
              <p className="footer-tagline">{t.footerTagline}</p>
            </div>

            <div className="footer-links">
              <a href={demoUrl} target="_blank" rel="noreferrer">
                {t.footerDemo}
              </a>
              <a href={whatsappUrl} target="_blank" rel="noreferrer">
                {t.footerWhatsapp}
              </a>
              <a href="#download">{t.footerDesktop}</a>
            </div>
          </div>

          <div className="footer-bottom">
            <span className="footer-contact">
              <Mail size={14} aria-hidden="true" />
              <span>{t.footerContactLabel}</span>
              <a href="mailto:meyar.hq@gmail.com">
                <bdi dir="ltr">meyar.hq@gmail.com</bdi>
              </a>
            </span>
            <small>{t.footerNote}</small>
          </div>
        </div>
      </footer>
    </div>
  );
}

createRoot(document.getElementById('root')!).render(<App />);
