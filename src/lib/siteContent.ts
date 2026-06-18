// Site content and data for مطعم النخيل
export const siteContent = {
  meta: {
    title: 'مطعم النخيل | تجربة طعام عربية أصيلة',
    description: 'مطعم النخيل يقدم أشهى الأطباق العربية التقليدية في أجواء راقية ومريحة. احجز طاولتك الآن واستمتع بضيافة لا تُنسى منذ عام ٢٠١٥.',
    lang: 'ar',
  },

  header: {
    logo: 'مطعم النخيل',
    nav: [
      { label: 'الرئيسية', href: '#hero' },
      { label: 'من نحن', href: '#about' },
      { label: 'القائمة', href: '#menu' },
      { label: 'الخدمات', href: '#services' },
      { label: 'معرض الصور', href: '#gallery' },
      { label: 'تواصل معنا', href: '#contact' },
    ],
    cta: 'احجز طاولتك',
  },

  hero: {
    badge: 'مطعم النخيل • منذ ٢٠١٥',
    headline: 'تجربة طعام عربية أصيلة\nفي قلب المدينة',
    subtext: 'نقدم لك ولعائلتك أشهى الأطباق العربية التقليدية في أجواء راقية ومريحة. احجز طاولتك الآن واستمتع بضيافة لا تُنسى.',
    primaryCta: 'احجز طاولتك الآن',
    secondaryCta: 'تصفح القائمة',
    trustIndicator: 'أكثر من ٥٠٠٠ عميل راضٍ',
    image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1600&q=80',
    imageAlt: 'أطباق مطعم النخيل الشهية',
  },

  about: {
    label: 'من نحن',
    heading: 'قصة مطعم النخيل',
    paragraphs: [
      'منذ افتتاحنا في عام ٢٠١٥، ونحن نسعى لتقديم أفضل تجربة طعام عربية أصيلة. نستخدم أجود المكونات الطازجة ونحافظ على الوصفات التقليدية التي توارثناها عبر الأجيال.',
      'مطعم النخيل ليس مجرد مكان لتناول الطعام — إنه بيتك الثاني، حيث تجتمع العائلات وتُصنع الذكريات. نحن فخورون بخدمة مجتمعنا وضيافة كل من يزورنا.',
    ],
    stats: [
      { number: '٢٠١٥', label: 'تأسس عام' },
      { number: '٥٠٠٠+', label: 'عميل سعيد' },
      { number: '١٠٠+', label: 'طبق متنوع' },
    ],
  },

  menu: {
    label: 'القائمة',
    heading: 'أطباقنا المميزة',
    subtext: 'اختر من بين مجموعة واسعة من الأطباق العربية الأصيلة',
    dishes: [
      {
        id: 1,
        name: 'كبسة لحم',
        description: 'أرز بسمتي مع لحم غنم طري ومزيج من البهارات الخاصة',
        price: '٧٥ ريال',
        image: 'https://images.unsplash.com/photo-1633945274309-77baceaf6645?auto=format&fit=crop&w=1600&q=80',
        featured: true,
      },
      {
        id: 2,
        name: 'مندي دجاج',
        description: 'دجاج مشوي على الفحم مع أرز مندي بنكهة مميزة',
        price: '٦٠ ريال',
        image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=1600&q=80',
        featured: true,
      },
      {
        id: 3,
        name: 'مظبي لحم',
        description: 'لحم غنم مطهو ببطء مع التوابل اليمنية التقليدية',
        price: '٨٠ ريال',
        image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1600&q=80',
        featured: false,
      },
      {
        id: 4,
        name: 'سمك مشوي',
        description: 'سمك طازج مشوي مع الخضار والأرز الأبيض',
        price: '٧٠ ريال',
        image: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=1600&q=80',
        featured: false,
      },
      {
        id: 5,
        name: 'مشاوي مشكلة',
        description: 'تشكيلة من اللحوم المشوية (كباب، شيش طاووق، ريش)',
        price: '٩٠ ريال',
        image: 'https://images.unsplash.com/photo-1529042410759-befb1204b468?auto=format&fit=crop&w=1600&q=80',
        featured: false,
      },
      {
        id: 6,
        name: 'فتة حمص',
        description: 'حمص مهروس مع الطحينة واللبن والخبز المحمص',
        price: '٣٥ ريال',
        image: 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?auto=format&fit=crop&w=1600&q=80',
        featured: false,
      },
    ],
  },

  services: {
    label: 'خدماتنا',
    heading: 'نخدمك بأفضل الطرق',
    subtext: 'استمتع بتجربة طعام مريحة مع خدماتنا المتنوعة',
    items: [
      {
        id: 1,
        icon: 'Calendar',
        title: 'حجز الطاولات',
        description: 'احجز طاولتك مسبقاً واضمن مكانك في أوقات الذروة. نوفر لك تجربة مريحة بدون انتظار.',
        cta: 'احجز الآن',
        link: '#contact',
      },
      {
        id: 2,
        icon: 'Bike',
        title: 'توصيل سريع',
        description: 'اطلب طعامك المفضل عبر تطبيقات التوصيل (هنقرستيشن، جاهز، طلبات) واستمتع بطعم النخيل في منزلك.',
        cta: 'اطلب الآن',
        link: '#contact',
      },
      {
        id: 3,
        icon: 'Users',
        title: 'المناسبات الخاصة',
        description: 'نستضيف مناسباتك الخاصة (أعراس، احتفالات، اجتماعات عمل) مع قوائم مخصصة وخدمة متميزة.',
        cta: 'تواصل معنا',
        link: '#contact',
      },
    ],
  },

  gallery: {
    label: 'معرض الصور',
    heading: 'لحظات من مطعم النخيل',
    subtext: 'استمتع بمشاهدة أطباقنا وأجواء المطعم',
    images: [
      {
        id: 1,
        url: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=1600&q=80',
        alt: 'طبق مميز من مطعم النخيل',
        span: 'col-span-2',
      },
      {
        id: 2,
        url: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1600&q=80',
        alt: 'أجواء مطعم النخيل الراقية',
        span: 'col-span-1',
      },
      {
        id: 3,
        url: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1600&q=80',
        alt: 'مائدة مطعم النخيل',
        span: 'col-span-1',
      },
      {
        id: 4,
        url: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=1600&q=80',
        alt: 'تفاصيل الطعام',
        span: 'col-span-1',
      },
      {
        id: 5,
        url: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=1600&q=80',
        alt: 'طبق بيتزا شهي',
        span: 'col-span-1',
      },
      {
        id: 6,
        url: 'https://images.unsplash.com/photo-1476224203421-9ac39bcb3327?auto=format&fit=crop&w=1600&q=80',
        alt: 'حلويات مطعم النخيل',
        span: 'col-span-2',
      },
    ],
  },

  contact: {
    label: 'تواصل معنا',
    heading: 'نحن بانتظارك',
    subtext: 'تفضل بزيارتنا أو تواصل معنا للحجز والاستفسارات',
    info: [
      {
        id: 1,
        icon: 'MapPin',
        title: 'الموقع',
        content: 'شارع الملك فهد، حي السليمانية\nالرياض، المملكة العربية السعودية',
      },
      {
        id: 2,
        icon: 'Clock',
        title: 'أوقات العمل',
        content: 'السبت - الخميس: ١٢:٠٠ ظهراً - ١٢:٠٠ منتصف الليل\nالجمعة: ١:٠٠ ظهراً - ١٢:٣٠ صباحاً',
      },
      {
        id: 3,
        icon: 'Phone',
        title: 'الهاتف',
        content: '+966 11 234 5678',
      },
      {
        id: 4,
        icon: 'MessageCircle',
        title: 'واتساب',
        content: '+966 50 123 4567',
      },
    ],
    mapEmbed: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3624.664076264149!2d46.6752957!3d24.7135517!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjTCsDQyJzQ4LjgiTiA0NsKwNDAnMzEuMSJF!5e0!3m2!1sen!2ssa!4v1234567890',
  },

  footer: {
    logo: 'مطعم النخيل',
    tagline: 'تجربة طعام عربية أصيلة منذ ٢٠١٥',
    sections: [
      {
        title: 'روابط سريعة',
        links: [
          { label: 'الرئيسية', href: '#hero' },
          { label: 'من نحن', href: '#about' },
          { label: 'القائمة', href: '#menu' },
          { label: 'تواصل معنا', href: '#contact' },
        ],
      },
      {
        title: 'الخدمات',
        links: [
          { label: 'حجز الطاولات', href: '#services' },
          { label: 'توصيل سريع', href: '#services' },
          { label: 'المناسبات الخاصة', href: '#services' },
          { label: 'معرض الصور', href: '#gallery' },
        ],
      },
      {
        title: 'تواصل معنا',
        links: [
          { label: 'الهاتف: +966 11 234 5678', href: 'tel:+966112345678' },
          { label: 'واتساب: +966 50 123 4567', href: 'https://wa.me/966501234567' },
          { label: 'حي السليمانية، الرياض', href: '#contact' },
        ],
      },
    ],
    social: [
      { platform: 'Instagram', icon: 'Instagram', url: 'https://instagram.com/alnakheel' },
      { platform: 'Facebook', icon: 'Facebook', url: 'https://facebook.com/alnakheel' },
      { platform: 'Twitter', icon: 'Twitter', url: 'https://twitter.com/alnakheel' },
    ],
    copyright: '© ٢٠٢٤ مطعم النخيل. جميع الحقوق محفوظة.',
  },
} as const;

export type SiteContent = typeof siteContent;
