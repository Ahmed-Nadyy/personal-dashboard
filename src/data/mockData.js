// Mock data for the dashboard application

// Ideas data
export const ideasData = {
  active: [
    {
      id: 1,
      title: "تطبيق إدارة المهام الذكي",
      description: "تطبيق يستخدم الذكاء الاصطناعي لتنظيم المهام وتحديد الأولويات",
      status: "active",
      category: "تطبيقات",
      createdDate: "2024-01-15",
      priority: "high"
    },
    {
      id: 2,
      title: "منصة التعلم الإلكتروني",
      description: "منصة تفاعلية لتعليم البرمجة للمبتدئين",
      status: "pending",
      category: "تعليم",
      createdDate: "2024-01-20",
      priority: "medium"
    },
    {
      id: 3,
      title: "نظام إدارة المخزون",
      description: "نظام شامل لإدارة المخزون والمبيعات للشركات الصغيرة",
      status: "active",
      category: "أعمال",
      createdDate: "2024-02-01",
      priority: "high"
    },
    {
      id: 4,
      title: "تطبيق الصحة واللياقة",
      description: "تطبيق لتتبع النشاط البدني والنظام الغذائي",
      status: "pending",
      category: "صحة",
      createdDate: "2024-02-10",
      priority: "low"
    }
  ],
  completed: [
    {
      id: 5,
      title: "موقع الشركة الشخصي",
      description: "موقع ويب احترافي لعرض الخدمات والأعمال",
      status: "completed",
      category: "مواقع",
      createdDate: "2023-12-01",
      completedDate: "2024-01-10",
      priority: "medium"
    },
    {
      id: 6,
      title: "نظام حجز المواعيد",
      description: "نظام بسيط لحجز المواعيد للعيادات",
      status: "failed",
      category: "طبي",
      createdDate: "2023-11-15",
      completedDate: "2023-12-20",
      priority: "high",
      failureReason: "تعقيدات تقنية غير متوقعة"
    }
  ]
};

// Monthly goals data
export const monthlyGoalsData = {
  2024: {
    1: {
      month: "يناير",
      goals: [
        { id: 1, title: "إنهاء 3 مشاريع عملاء", progress: 100, completed: true },
        { id: 2, title: "تعلم React Native", progress: 75, completed: false },
        { id: 3, title: "زيادة الدخل 20%", progress: 90, completed: false }
      ]
    },
    2: {
      month: "فبراير",
      goals: [
        { id: 4, title: "إطلاق موقع شخصي جديد", progress: 60, completed: false },
        { id: 5, title: "الحصول على 5 عملاء جدد", progress: 40, completed: false },
        { id: 6, title: "تحسين مهارات التصميم", progress: 80, completed: false }
      ]
    },
    3: {
      month: "مارس",
      goals: [
        { id: 7, title: "بناء تطبيق جوال", progress: 30, completed: false },
        { id: 8, title: "كتابة 10 مقالات تقنية", progress: 20, completed: false }
      ]
    },
    4: {
      month: "أبريل",
      goals: [
        { id: 9, title: "تطوير API للمشروع الرئيسي", progress: 0, completed: false },
        { id: 10, title: "حضور مؤتمر تقني", progress: 0, completed: false }
      ]
    },
    5: {
      month: "مايو",
      goals: [
        { id: 11, title: "إنشاء دورة تدريبية", progress: 0, completed: false }
      ]
    },
    6: {
      month: "يونيو",
      goals: [
        { id: 12, title: "تطوير مهارات DevOps", progress: 0, completed: false }
      ]
    },
    7: {
      month: "يوليو",
      goals: [
        { id: 13, title: "إطلاق منتج SaaS", progress: 0, completed: false }
      ]
    },
    8: {
      month: "أغسطس",
      goals: [
        { id: 14, title: "تحسين الأداء المالي", progress: 0, completed: false }
      ]
    },
    9: {
      month: "سبتمبر",
      goals: [
        { id: 15, title: "بناء فريق عمل", progress: 0, completed: false }
      ]
    },
    10: {
      month: "أكتوبر",
      goals: [
        { id: 16, title: "توسيع قاعدة العملاء", progress: 0, completed: false }
      ]
    },
    11: {
      month: "نوفمبر",
      goals: [
        { id: 17, title: "تطوير استراتيجية التسويق", progress: 0, completed: false }
      ]
    },
    12: {
      month: "ديسمبر",
      goals: [
        { id: 18, title: "مراجعة وتقييم العام", progress: 0, completed: false }
      ]
    }
  }
};

// Current projects data
export const currentProjectsData = [
  {
    id: 1,
    title: "متجر إلكتروني للأزياء",
    client: "شركة الأناقة العربية",
    status: "active",
    priority: "high",
    progress: 75,
    deadline: "2024-03-15",
    startDate: "2024-01-01",
    budget: 15000,
    technologies: ["React", "Node.js", "MongoDB", "Stripe"],
    description: "تطوير متجر إلكتروني متكامل مع نظام دفع آمن وإدارة المخزون",
    tasks: {
      completed: 12,
      total: 16
    }
  },
  {
    id: 2,
    title: "تطبيق إدارة المطاعم",
    client: "مجموعة المذاق الشرقي",
    status: "on-hold",
    priority: "medium",
    progress: 45,
    deadline: "2024-04-20",
    startDate: "2024-01-15",
    budget: 12000,
    technologies: ["React Native", "Firebase", "Express.js"],
    description: "تطبيق جوال لإدارة الطلبات والحجوزات في المطاعم",
    tasks: {
      completed: 8,
      total: 18
    }
  },
  {
    id: 3,
    title: "نظام إدارة المدارس",
    client: "مدارس المستقبل الأهلية",
    status: "active",
    priority: "high",
    progress: 60,
    deadline: "2024-05-01",
    startDate: "2024-02-01",
    budget: 25000,
    technologies: ["Vue.js", "Laravel", "MySQL", "Docker"],
    description: "نظام شامل لإدارة الطلاب والمعلمين والدرجات",
    tasks: {
      completed: 15,
      total: 25
    }
  },
  {
    id: 4,
    title: "موقع الشركة المؤسسي",
    client: "شركة التقنيات المتقدمة",
    status: "active",
    priority: "low",
    progress: 30,
    deadline: "2024-03-30",
    startDate: "2024-02-15",
    budget: 8000,
    technologies: ["Next.js", "TailwindCSS", "Contentful"],
    description: "موقع ويب احترافي لعرض خدمات الشركة",
    tasks: {
      completed: 6,
      total: 20
    }
  }
];

// Completed projects data
export const completedProjectsData = [
  {
    id: 1,
    title: "تطبيق التوصيل السريع",
    client: "شركة التوصيل الذكي",
    completedDate: "2024-01-20",
    duration: "3 أشهر",
    budget: 18000,
    finalAmount: 18000,
    technologies: ["React Native", "Node.js", "PostgreSQL", "Redis"],
    description: "تطبيق جوال لخدمات التوصيل مع تتبع الطلبات في الوقت الفعلي",
    rating: 5,
    testimonial: "عمل ممتاز وتسليم في الوقت المحدد. سنتعامل معه مرة أخرى بالتأكيد.",
    category: "تطبيقات جوال",
    features: [
      "تتبع الطلبات GPS",
      "نظام دفع متعدد",
      "إشعارات فورية",
      "تقييم الخدمة"
    ]
  },
  {
    id: 2,
    title: "منصة التعليم الإلكتروني",
    client: "أكاديمية المعرفة",
    completedDate: "2023-12-15",
    duration: "4 أشهر",
    budget: 22000,
    finalAmount: 24000,
    technologies: ["React", "Django", "PostgreSQL", "AWS"],
    description: "منصة تعليمية شاملة مع نظام إدارة المحتوى والاختبارات",
    rating: 4,
    testimonial: "منصة رائعة ومميزات متقدمة. تجاوزت توقعاتنا.",
    category: "مواقع ويب",
    features: [
      "إدارة الدورات",
      "نظام الاختبارات",
      "تتبع التقدم",
      "شهادات إنجاز"
    ]
  },
  {
    id: 3,
    title: "نظام إدارة العيادات",
    client: "مجمع العيادات الطبية",
    completedDate: "2023-11-30",
    duration: "5 أشهر",
    budget: 30000,
    finalAmount: 32000,
    technologies: ["Angular", "Spring Boot", "MySQL", "Docker"],
    description: "نظام متكامل لإدارة المواعيد والملفات الطبية",
    rating: 5,
    testimonial: "نظام احترافي ساعدنا كثيراً في تنظيم العمل.",
    category: "أنظمة إدارة",
    features: [
      "حجز المواعيد",
      "الملفات الطبية",
      "إدارة الأطباء",
      "التقارير المالية"
    ]
  },
  {
    id: 4,
    title: "متجر الكتب الإلكتروني",
    client: "دار النشر الحديثة",
    completedDate: "2023-10-25",
    duration: "2 أشهر",
    budget: 12000,
    finalAmount: 12000,
    technologies: ["Vue.js", "Express.js", "MongoDB", "Stripe"],
    description: "متجر إلكتروني لبيع الكتب الرقمية والمطبوعة",
    rating: 4,
    testimonial: "تصميم جميل وسهولة في الاستخدام.",
    category: "متاجر إلكترونية",
    features: [
      "كتالوج الكتب",
      "نظام البحث",
      "سلة التسوق",
      "قارئ الكتب"
    ]
  },
  {
    id: 5,
    title: "تطبيق إدارة المهام",
    client: "شركة الإنتاجية",
    completedDate: "2023-09-15",
    duration: "6 أسابيع",
    budget: 8000,
    finalAmount: 8500,
    technologies: ["React", "Firebase", "Material-UI"],
    description: "تطبيق ويب لإدارة المهام والمشاريع الشخصية",
    rating: 5,
    testimonial: "تطبيق بسيط وفعال، يلبي احتياجاتنا تماماً.",
    category: "تطبيقات ويب",
    features: [
      "إدارة المهام",
      "التقويم",
      "التذكيرات",
      "التقارير"
    ]
  },
  {
    id: 6,
    title: "موقع الأخبار التقنية",
    client: "مجلة التقنية العربية",
    completedDate: "2023-08-20",
    duration: "8 أسابيع",
    budget: 15000,
    finalAmount: 16000,
    technologies: ["Next.js", "Strapi", "PostgreSQL", "Vercel"],
    description: "موقع إخباري متخصص في التقنية مع نظام إدارة المحتوى",
    rating: 4,
    testimonial: "موقع سريع ومحسن لمحركات البحث.",
    category: "مواقع إخبارية",
    features: [
      "نشر المقالات",
      "نظام التعليقات",
      "البحث المتقدم",
      "النشرة البريدية"
    ]
  }
];

// Secret words data
export const secretWords = [
  {
    id: 1,
    site: 'GitHub',
    username: 'ahmed.dev',
    password: 'SecurePass123!',
    category: 'تطوير',
    strength: 'strong',
    notes: 'حساب التطوير الرئيسي',
    lastUpdated: '2024-01-15',
    isVisible: false
  },
  {
    id: 2,
    site: 'Gmail',
    username: 'ahmed.nady@gmail.com',
    password: 'MyEmail2024#',
    category: 'بريد إلكتروني',
    strength: 'strong',
    notes: 'البريد الإلكتروني الشخصي',
    lastUpdated: '2024-01-10',
    isVisible: false
  },
  {
    id: 3,
    site: 'Mostaql',
    username: 'ahmed.nady',
    password: 'Freelance2024!',
    category: 'عمل حر',
    strength: 'strong',
    notes: 'منصة العمل الحر الرئيسية',
    lastUpdated: '2024-01-20',
    isVisible: false
  },
  {
    id: 4,
    site: 'AWS',
    username: 'ahmed.dev@company.com',
    password: 'CloudSecure456#',
    category: 'خدمات سحابية',
    strength: 'strong',
    notes: 'حساب الخدمات السحابية',
    lastUpdated: '2024-01-18',
    isVisible: false
  },
  {
    id: 5,
    site: 'Figma',
    username: 'ahmed.designer',
    password: 'Design123!',
    category: 'تصميم',
    strength: 'medium',
    notes: 'أداة التصميم والنماذج الأولية',
    lastUpdated: '2024-01-12',
    isVisible: false
  },
  {
    id: 6,
    site: 'cPanel - HostGator',
    username: 'ahmed_host',
    password: 'Hosting789$',
    category: 'استضافة',
    strength: 'strong',
    notes: 'لوحة تحكم الاستضافة',
    lastUpdated: '2024-01-16',
    isVisible: false
  },
  {
    id: 7,
    site: 'LinkedIn',
    username: 'ahmed.nady.dev',
    password: 'Professional2024',
    category: 'شبكات اجتماعية',
    strength: 'medium',
    notes: 'الشبكة المهنية',
    lastUpdated: '2024-01-14',
    isVisible: false
  },
  {
    id: 8,
    site: 'البنك الأهلي المصري',
    username: '1234567890',
    password: 'BankSecure456!',
    category: 'مصرفية',
    strength: 'strong',
    notes: 'الحساب المصرفي الرئيسي',
    lastUpdated: '2024-01-22',
    isVisible: false
  },
  {
    id: 9,
    site: 'Upwork',
    username: 'ahmed.freelancer',
    password: 'Upwork2024#',
    category: 'عمل حر',
    strength: 'strong',
    notes: 'منصة العمل الحر العالمية',
    lastUpdated: '2024-01-19',
    isVisible: false
  },
  {
    id: 10,
    site: 'Outlook',
    username: 'ahmed.work@outlook.com',
    password: 'WorkEmail123',
    category: 'بريد إلكتروني',
    strength: 'medium',
    notes: 'بريد العمل',
    lastUpdated: '2024-01-11',
    isVisible: false
  }
];

// Dashboard stats data
export const dashboardStats = {
  totalProjects: currentProjectsData.length,
  completedProjects: completedProjectsData.length,
  activeIdeas: ideasData.active.length,
  monthlyRevenue: 45000,
  recentActivities: [
    {
      id: 1,
      type: "project_update",
      title: "تم تحديث مشروع متجر الأزياء",
      description: "تم إنجاز مرحلة التصميم بنجاح",
      timestamp: "منذ ساعتين",
      icon: "project"
    },
    {
      id: 2,
      type: "client_message",
      title: "رسالة جديدة من العميل",
      description: "شركة الأناقة العربية أرسلت ملاحظات",
      timestamp: "منذ 4 ساعات",
      icon: "message"
    },
    {
      id: 3,
      type: "goal_completed",
      title: "تم إنجاز هدف شهري",
      description: "إنهاء 3 مشاريع عملاء - مكتمل",
      timestamp: "أمس",
      icon: "goal"
    },
    {
      id: 4,
      type: "payment_received",
      title: "تم استلام دفعة مالية",
      description: "15,000 ريال من مشروع المطاعم",
      timestamp: "منذ يومين",
      icon: "payment"
    },
    {
      id: 5,
      type: "new_idea",
      title: "فكرة جديدة مضافة",
      description: "تطبيق الصحة واللياقة",
      timestamp: "منذ 3 أيام",
      icon: "idea"
    }
  ],
  quickActions: [
    {
      id: 1,
      title: "إضافة مشروع جديد",
      description: "ابدأ مشروع جديد مع عميل",
      icon: "plus",
      color: "blue"
    },
    {
      id: 2,
      title: "تحديث التقدم",
      description: "حدث حالة المشاريع الحالية",
      icon: "update",
      color: "green"
    },
    {
      id: 3,
      title: "إضافة فكرة",
      description: "سجل فكرة مشروع جديدة",
      icon: "lightbulb",
      color: "yellow"
    },
    {
      id: 4,
      title: "مراجعة الأهداف",
      description: "تحقق من تقدم الأهداف الشهرية",
      icon: "target",
      color: "purple"
    }
  ]
};