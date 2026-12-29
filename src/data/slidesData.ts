export interface SpeakerProfile {
  id: number;
  name: string;
  role: string;
  sessionLabel: string;
  initials: string;
  accentHex: string;
  avatarUrl: string | null;
}

export interface ChapterDefinition {
  id: number;
  label: string;
  shortLabel: string;
  speakerId: number | null;
  startIndex: number; // 0-based slide index
  endIndex: number;   // inclusive 0-based slide index
}

export interface JourneyStation {
  number: string;
  ordinal: string;
  title: string;
  description: string;
  speakerId: number;
}

export interface MoroccanStartup {
  brand: string;
  description: string;
  iconKey: 'box' | 'briefcase' | 'craft' | 'shoe';
}

export interface FinaleRecapCard {
  number: string;
  speakerId: number;
  speakerName: string;
  topicTitle: string;
  heading: string;
  description: string;
}

export interface SlideMetadata {
  index: number;        // 0..16 for slides 01..17
  slideNumber: number;  // 1..17
  chapterId: number;    // 0..5
  speakerId: number | null; // 0..4 (Profile 0 presents both Intro & Finale)
  sessionBadge: string;
  title: string;
  subtitleFr?: string;
}

export const TOTAL_CONTENT_SLIDES = 19;
export const STARTUP_SHOWCASE_INDEX = 15; // Slide 16 / 19: المقاولات المغربية الأربع
export const FINALE_INDEX = 18; // Slide 19 / 19: الخاتمة
export const TOTAL_STEPS = 19;

export const DEFAULT_SPEAKER_PROFILES: SpeakerProfile[] = [
  {
    id: 0,
    name: 'ريان',
    role: 'المقدمة والخاتمة',
    sessionLabel: 'المقدمة والخاتمة',
    initials: 'ر',
    accentHex: '#1C1F26',
    avatarUrl: null,
  },
  {
    id: 1,
    name: 'يوسف',
    role: 'الحصة الأولى — حصة الترحيب وصفات المقاول',
    sessionLabel: 'الحصة 1',
    initials: 'ي',
    accentHex: '#1F242D',
    avatarUrl: null,
  },
  {
    id: 2,
    name: 'فاطمة الزهراء',
    role: 'الحصة الثانية — اكتشاف رواد الأعمال',
    sessionLabel: 'الحصة 2',
    initials: 'ف',
    accentHex: '#1F242D',
    avatarUrl: null,
  },
  {
    id: 3,
    name: 'أميمة',
    role: 'الحصة الثالثة — مهمتك كمقاول',
    sessionLabel: 'الحصة 3',
    initials: 'أ',
    accentHex: '#1F242D',
    avatarUrl: null,
  },
  {
    id: 4,
    name: 'حمزة',
    role: 'الحصة الرابعة — لماذا تقاول؟ (PIE)',
    sessionLabel: 'الحصة 4',
    initials: 'ح',
    accentHex: '#1F242D',
    avatarUrl: null,
  },
];

export const CHAPTERS: ChapterDefinition[] = [
  {
    id: 0,
    label: 'المقدمة',
    shortLabel: 'المقدمة',
    speakerId: 0,
    startIndex: 0,
    endIndex: 1,
  },
  {
    id: 1,
    label: 'الحصة 1',
    shortLabel: 'الحصة 1',
    speakerId: 1,
    startIndex: 2,
    endIndex: 4,
  },
  {
    id: 2,
    label: 'الحصة 2',
    shortLabel: 'الحصة 2',
    speakerId: 2,
    startIndex: 5,
    endIndex: 7,
  },
  {
    id: 3,
    label: 'الحصة 3',
    shortLabel: 'الحصة 3',
    speakerId: 3,
    startIndex: 8,
    endIndex: 11,
  },
  {
    id: 4,
    label: 'الحصة 4',
    shortLabel: 'الحصة 4',
    speakerId: 4,
    startIndex: 12,
    endIndex: 17,
  },
  {
    id: 5,
    label: 'الختام',
    shortLabel: 'الختام',
    speakerId: 0,
    startIndex: 18,
    endIndex: 18,
  },
];

export const SLIDES_META: SlideMetadata[] = [
  {
    index: 0,
    slideNumber: 1,
    chapterId: 0,
    speakerId: 0,
    sessionBadge: 'برنامج الابتكار المقاولاتي (PIE)',
    title: 'رحلة رائد الأعمال',
  },
  {
    index: 1,
    slideNumber: 2,
    chapterId: 0,
    speakerId: 0,
    sessionBadge: 'محطات الرحلة',
    title: 'أربع حصص لاكتشاف عالم المقاولة',
  },
  {
    index: 2,
    slideNumber: 3,
    chapterId: 1,
    speakerId: 1,
    sessionBadge: 'الحصة الأولى',
    title: 'برنامج الابتكار والمقاولاتي',
  },
  {
    index: 3,
    slideNumber: 4,
    chapterId: 1,
    speakerId: 1,
    sessionBadge: 'الحصة الأولى',
    title: 'ما تعلمناه',
  },
  {
    index: 4,
    slideNumber: 5,
    chapterId: 1,
    speakerId: 1,
    sessionBadge: 'الحصة الأولى',
    title: 'التطبيق والتجربة',
  },
  {
    index: 5,
    slideNumber: 6,
    chapterId: 2,
    speakerId: 2,
    sessionBadge: 'الحصة الثانية',
    title: 'اكتشاف رواد الأعمال',
  },
  {
    index: 6,
    slideNumber: 7,
    chapterId: 2,
    speakerId: 2,
    sessionBadge: 'الحصة الثانية',
    title: 'تتضمن هذه المحطة',
  },
  {
    index: 7,
    slideNumber: 8,
    chapterId: 2,
    speakerId: 2,
    sessionBadge: 'الحصة الثانية',
    title: 'الدروس المستفادة',
  },
  {
    index: 8,
    slideNumber: 9,
    chapterId: 3,
    speakerId: 3,
    sessionBadge: 'ورقة التقديم - الحصة 3',
    title: 'مهمتك كمقاول',
  },
  {
    index: 9,
    slideNumber: 10,
    chapterId: 3,
    speakerId: 3,
    sessionBadge: 'الحصة الثالثة',
    title: 'لمن موجه هذا الدرس؟',
  },
  {
    index: 10,
    slideNumber: 11,
    chapterId: 3,
    speakerId: 3,
    sessionBadge: 'الحصة الثالثة',
    title: 'المهمة وقواعد المقاول',
  },
  {
    index: 11,
    slideNumber: 12,
    chapterId: 3,
    speakerId: 3,
    sessionBadge: 'الحصة الثالثة',
    title: 'المقاول هو بطل والقاعدة الذهبية',
  },
  {
    index: 12,
    slideNumber: 13,
    chapterId: 4,
    speakerId: 4,
    sessionBadge: 'ورقة التقديم - الحصة الرابعة',
    title: 'لماذا تقاول؟',
    subtitleFr: 'Pourquoi entreprendre',
  },
  {
    index: 13,
    slideNumber: 14,
    chapterId: 4,
    speakerId: 4,
    sessionBadge: 'الحصة الرابعة',
    title: 'مفهوم المقاولة وأسباب إنشائها',
  },
  {
    index: 14,
    slideNumber: 15,
    chapterId: 4,
    speakerId: 4,
    sessionBadge: 'الحصة الرابعة',
    title: 'التفكير بعقلية المقاول الناجح',
  },
  {
    index: 15,
    slideNumber: 16,
    chapterId: 4,
    speakerId: 4,
    sessionBadge: 'الحصة الرابعة',
    title: 'أمثلة عن المقاولات المغربية',
  },
  {
    index: 16,
    slideNumber: 17,
    chapterId: 4,
    speakerId: 4,
    sessionBadge: 'الحصة الرابعة',
    title: 'اكتشاف المشاكل وتحويلها إلى فرصة',
  },
  {
    index: 17,
    slideNumber: 18,
    chapterId: 4,
    speakerId: 4,
    sessionBadge: 'الحصة الرابعة',
    title: 'تحويل المشكلة إلى فرصة والخلاصة',
  },
  {
    index: 18,
    slideNumber: 19,
    chapterId: 5,
    speakerId: 0,
    sessionBadge: 'برنامج الابتكار والمقاولاتية — PIE',
    title: 'خاتمة — رحلة رائد الأعمال',
  },
];

// 100% VERBATIM ARABIC CONTENT — ZERO ALTERATION
export const VERBATIM_CONTENT = {
  slide01: {
    programTag: 'برنامج الابتكار المقاولاتي (PIE)',
    title: 'رحلة رائد الأعمال',
    lines: [
      'السلام عليكم ومرحبا بكم في رحلة رائد الأعمال',
      'اليوم ما جيناش غير باش نقدمو ليكم دروس ولكن جينا باش نعيشو معاكم تجربة مختلفة، غادي ندوزو من أربع حصص، وكل وحدة غادي تعلمنا حاجة جديدة على عالم المقاولة',
      'واش مستعدين؟ إذن، نبدأو الرحلة',
    ],
  },
  slide02: {
    badge: 'محطات الرحلة',
    title: 'أربع حصص لاكتشاف عالم المقاولة',
    stations: [
      {
        number: '1',
        ordinal: 'الأولى',
        title: 'حصة الترحيب',
        description:
          'قبل ما يكون الإنسان رائد أعمال ناجح خاصو يكتسب مجموعة من الصفات شنو هما؟ خليه المسؤول على الأولى يكتشف معانا',
        speakerId: 1,
      },
      {
        number: '2',
        ordinal: 'الثانية',
        title: 'لنكتشف رواد الأعمال',
        description: 'دابا غادي تكتشفو قصص ناس بداو من الصفر وقدرو يحققو النجاح',
        speakerId: 2,
      },
      {
        number: '3',
        ordinal: 'الثالثة',
        title: 'مهمتك كرائد أعمال',
        description: 'كل مشروع كيلقى مشاكل، ولكن رائد الأعمال الحقيقي كيقلب على الحلول',
        speakerId: 3,
      },
      {
        number: '4',
        ordinal: 'الرابعة',
        title: 'لماذا تقدم على المقاولة؟',
        description:
          'وصلنا للسؤال الأخير: علاش أصلاً كنبداو مشروع؟ وشنو القيمة اللي تقدرو تقدمو للمجتمع؟!',
        speakerId: 4,
      },
    ] as JourneyStation[],
  },
  slide03: {
    badge: 'الحصة الأولى',
    title: 'برنامج الابتكار والمقاولاتي',
    paragraph:
      'السلام عليكم اليوم غادي نقدم ليكم عرض بسيط على الحصة الأولى من برنامج الابتكار والمقاولاتي فهاد الحصة تعرفنا على البرنامج والهدف ديالو، وهو مساعدتنا على اكتشاف قدراتنا وتطوير مهاراتنا وتشجيعنا على الإبداع وروح المبادرة، والاستعداد للحياة المهنية سواء بغينا نخدمو عند شي شركة أو نطلقو مشروع ديالنا',
  },
  slide04: {
    badge: 'الحصة الأولى',
    title: 'ما تعلمناه',
    segments: [
      { text: 'تعلمنا أن المقاول ماشي بالضرورة يكون غني أو عندو إمكانيات كبيرة، بل يقدر يكون شخص عادي عندو ', highlight: false },
      { text: 'فكرة، وطموح، وإرادة', highlight: true },
      { text: ' باش ينجح وتعرفنا كذلك على أهمية ', highlight: false },
      { text: 'الإيجابية، والفضول، والثقة بالنفس', highlight: true },
      { text: ' و', highlight: false },
      { text: 'العمل الجماعي، والاستماع للآخرين واحترام أفكارهم', highlight: true },
    ],
    fullText:
      'تعلمنا أن المقاول ماشي بالضرورة يكون غني أو عندو إمكانيات كبيرة، بل يقدر يكون شخص عادي عندو فكرة، وطموح، وإرادة باش ينجح وتعرفنا كذلك على أهمية الإيجابية، والفضول، والثقة بالنفس والعمل الجماعي، والاستماع للآخرين واحترام أفكارهم',
  },
  slide05: {
    badge: 'الحصة الأولى',
    title: 'التطبيق والتجربة',
    paragraph1:
      'كما فهمنا أن هاد البرنامج ما كيعتمدش غير على الدروس النظرية، ولكن حتى على التطبيق والتجربة بحال البحث والتواصل مع الناس، والعمل فالمجموعات، وتبادل الأفكار ومحاولة إيجاد حلول للمشاكل',
    paragraph2:
      'وفي الأخير، تعلمنا أن النجاح كيبدا بفكرة، ولكن كيحتاج العمل والاجتهاد والمثابرة، وأن كل واحد فينا يقدر يطور قدراتو ويحقق أهدافو إلا كان عندو الإصرار والرغبة فالتعلم',
  },
  slide06: {
    badge: 'الحصة الثانية',
    title: 'اكتشاف رواد الأعمال',
    card1Heading: 'تهدف إلى:',
    card1Body:
      'اكتشاف عالم ريادة الأعمال من خلال التعرف على قصص وتجارب رواد الأعمال، والاستفادة من تجاربهم، مع تطوير مهارات التواصل والتحدث أمام الجمهور.',
    card2Heading: 'تتضمن هذه المحطة:',
    card2Body:
      'تقديم المشاركين لشخصيات ريادية أثارت إعجابهم ثم مناقشة الأبحاث التي أنجزوها واستخلاص أهم الدروس منها. كما تتضمن نشاطا تمثيليا يقوم فيه كل مشارك بتقمص شخصية رائد الأعمال وتقديم قصته وكأنه هو صاحب التجربة.',
  },
  slide07: {
    badge: 'الحصة الثانية',
    title: 'الدروس المستفادة',
    card1Heading: 'ومن خلال هذه الأنشطة، نتعلم:',
    card1Body:
      'أهمية الثقة بالنفس، والطموح، والمثابرة والاستماع إلى الآخرين، واحترام آرائهم والقدرة على التعبير عن الأفكار بوضوح.',
    card2Heading: 'وفي الختام،',
    card2Body:
      'تساعدنا هذه المحطة على فهم ريادة الأعمال بشكل أفضل والاستفادة من تجارب الآخرين، والاستعداد للمحطة المقبلة التي ستتناول مهمة رائد الأعمال.',
  },
  slide08: {
    badge: 'ورقة التقديم - الحصة 3',
    title: 'مهمتك كمقاول',
    greeting: 'السلام عليكم، اليوم سأقدم لكم الحصة 3 موضوعها هو: مهمتك كمقاول.',
    boxHeading: 'أولًا: الهدف من البرنامج',
    boxBody:
      'الهدف ليس بالضرورة أن نصبح مقاولين، بل أن نكتشف المقاولة ونتعلم مهارات ستفيدنا في حياتنا الشخصية والمهنية.',
  },
  slide09: {
    badge: 'الحصة الثالثة',
    title: 'ثانيًا: لمن موجه هذا الدرس؟',
    listLead: 'هذا الدرس موجه لمقاولين:',
    bullets: [
      'بدؤوا من الصفر',
      'هم أشخاص عاديون يريدون القيام بالمقاولة',
      'يريدون كسب عيشهم بصدق والتمسك بقيمهم',
      'هم أبطال الحياة اليومية، يرون العالم بشكل مختلف',
    ],
    distinctionNote:
      'وهذا الدرس ليس موجهًا لصاحب المال، ولا لمقاولي سنوات 80-90 بالعقلية الكلاسيكية ولا للأشخاص الذين يقولون إن كل شيء مستحيل.',
  },
  slide10: {
    badge: 'الحصة الثالثة',
    title: 'المهمة وقواعد المقاول',
    missionHeading: 'ثالثًا: المهمة',
    missionBody:
      'مهمتنا في هذه الحصة هي أن نضع أنفسنا مكان مقاول عادي. مقاول ليس لديه إمكانيات خاصة، وليس لديه فكرة بعد، ولا يعرف كيف سيبدأ، لكنه يعرف شيئًا واحدًا: أنه يريد أن ينجح.',
    rulesHeading: 'رابعًا: قواعد المقاول',
    rulesLead: 'ابتداءً من الآن:',
    rules: ['لا شيء مستحيل', 'حدك هو خيالك', 'أنت شخص إيجابي وفضولي'],
  },
  slide11: {
    badge: 'الحصة الثالثة',
    title: 'المقاول هو بطل والقاعدة الذهبية',
    heroHeading: 'خامسًا: المقاول هو بطل',
    heroBody:
      'اليوم، أنت مقاول إذن أنت بطل. مثل جميع التحديات ليست سهلة، لكن إذا كنت هنا اليوم، فذلك لأنك قادر على حلها.',
    goldenHeading: 'أخيرًا: القاعدة الذهبية',
    goldenBody:
      'حيث يرى الأشخاص العاديون مشكلة، يحاول المقاول أن يجد حلًا ليصل إلى هدفه: إنشاء شركته.',
    closing: 'شكرًا على حسن إصغائكم.',
  },
  slide12: {
    badge: 'ورقة التقديم - الحصة الرابعة',
    title: 'لماذا تقاول؟',
    subtitleFr: 'Pourquoi entreprendre',
    lines: [
      'السلام عليكم، اليوم سأقدم لكم ملخص الحصة الرابعة من برنامج الابتكار المقاولاتي (PIE)',
      'وموضوعها هو: لماذا تقاول؟',
    ],
  },
  slide13: {
    badge: 'الحصة الرابعة',
    title: 'مفهوم المقاولة وأسباب إنشائها',
    section1Heading: 'أولًا: مفهوم المقاولة',
    section1Body:
      'المقاولة هي إنشاء مشروع أو شركة بهدف تلبية حاجيات الناس وحل المشاكل التي يواجهونها، من خلال تقديم منتجات أو خدمات مفيدة.',
    section2Heading: 'ثانيًا: أسباب إنشاء المقاولة',
    section2Body:
      'هناك عدة أسباب تدفع الأشخاص إلى إنشاء مقاولاتهم، مثل الرغبة في كسب المال وتحقيق الاستقلالية، وتحويل الأفكار والشغف إلى مشاريع، وأن يصبح الشخص رئيس نفسه وينظم وقته بحرية.',
  },
  slide14: {
    badge: 'الحصة الرابعة',
    title: 'عقلية المقاول الناجح وأمثلة عن المقاولات المغربية',
    mindsetHeading: 'ثالثًا: التفكير بعقلية المقاول الناجح',
    mindsetBody:
      'المقاول الناجح لا يفكر فقط في الربح، بل يبحث أولًا عن المشاكل التي يعاني منها الناس ويحاول إيجاد حلول مناسبة لها. كما يتميز بالإبداع والإيجابية والثقة بالنفس والتفكير بطريقة مختلفة عن الآخرين. فالمال والشهرة هما نتيجة النجاح وليسا الهدف الأول.',
    examplesHeading: 'رابعًا: أمثلة عن المقاولات المغربية',
    examplesLead: 'هناك مشاريع مغربية انطلقت من حاجيات بسيطة، مثل:',
    startups: [
      {
        brand: 'MIRATTI',
        description: 'صناعة حقائب أنيقة للحواسيب.',
        iconKey: 'briefcase',
      },
      {
        brand: 'CITRON',
        description: 'توفير علب عملية لنقل الوجبات.',
        iconKey: 'box',
      },
      {
        brand: 'ANOU',
        description: 'مساعدة الحرفيين المغاربة على بيع منتجاتهم.',
        iconKey: 'craft',
      },
      {
        brand: 'AMAZ',
        description: 'تقديم أحذية مريحة بلمسة مغربية.',
        iconKey: 'shoe',
      },
    ] as MoroccanStartup[],
  },
  slide15: {
    badge: 'الحصة الرابعة',
    title: 'اكتشاف المشاكل وتحويلها إلى فرصة',
    discoverHeading: 'خامسًا: كيف نكتشف المشاكل؟',
    discoverLead: 'يمكن اكتشاف المشاكل بطريقتين:',
    discoverSteps: [
      'حل مشكلة شخصية لا يجد لها الشخص حلًا مناسبًا.',
      'ملاحظة مشكلة يعاني منها الآخرون وتقديم حل يساعدهم.',
    ],
    sectorsHeading: 'سادسًا: مجالات إيجاد المشاكل',
    sectorsLead: 'توجد فرص المقاولة في عدة مجالات، منها:',
    sectors: [
      'التعليم',
      'الصحة',
      'النقل',
      'التشغيل',
      'البيئة',
      'الماء الصالح للشرب',
      'الرياضة',
      'الترفيه',
    ],
  },
  slide16: {
    badge: 'الحصة الرابعة',
    title: 'تحويل المشكلة إلى فرصة والخلاصة',
    opportunityHeading: 'سابعًا: تحويل المشكلة إلى فرصة',
    opportunityBody:
      'يجب على المقاول تحديد المشكلة وفهم حاجيات الأشخاص، ثم البحث عن حلول مختلفة واختيار الحل المناسب وتقديم منتج أو خدمة تلبي حاجيات الزبائن.',
    conclusionHeading: 'أخيرًا: الخلاصة',
    conclusionBody:
      'نتعلم من هذه الحصة أن المقاولة لا تبدأ بالبحث عن المال فقط، بل تبدأ بملاحظة المشاكل والتفكير في حلول إبداعية ومفيدة للمجتمع.',
    closing: 'شكرًا لكم على حسن انتباهكم.',
  },
  finale: {
    badge: 'برنامج الابتكار والمقاولاتية — PIE',
    title: 'خاتمة — رحلة رائد الأعمال',
    presenterLabel: 'تقديم الخاتمة والخلاصة',
    recapCards: [
      {
        number: '1',
        speakerId: 1,
        speakerName: 'يوسف',
        topicTitle: 'حصة الترحيب وصفات المقاول',
        heading: 'يوسف — حصة الترحيب وصفات المقاول',
        description:
          'انطلقت رحلتنا بحصة الترحيب التي قدمها لنا يوسف، تعلمنا واستفدنا منه كثيراً، حيث عرّفنا على روح المقاولة وأهم صفات رائد الأعمال الناجح: الإبداع، المثابرة، تحمل المسؤولية، العمل الجماعي، والثقة بالنفس.',
      },
      {
        number: '2',
        speakerId: 2,
        speakerName: 'فاطمة الزهراء',
        topicTitle: 'اكتشاف رواد الأعمال الذين بدأوا من الصفر',
        heading: 'فاطمة الزهراء — اكتشاف رواد الأعمال الذين بدأوا من الصفر',
        description:
          'اكتشفنا بفضل فاطمة الزهراء قصصاً ملهمة لرواد أعمال مغاربة بدأوا من الصفر، بموارد محدودة وإرادة قوية، واستطعنا أن نستفيد من تجاربهم ونتعلم أن الإصرار والذكاء يحوّلان الأفكار إلى مشاريع حقيقية تصنع الأثر.',
      },
      {
        number: '3',
        speakerId: 3,
        speakerName: 'أميمة',
        topicTitle: 'مهمتك كرائد أعمال وتحويل المشكلة إلى حل',
        heading: 'أميمة — مهمتك كرائد أعمال وتحويل المشكلة إلى حل',
        description:
          'علّمتنا أميمة أن مهمة رائد الأعمال تبدأ من ملاحظة مشكلة في محيطه وفهمها بعمق، ثم تحويلها إلى فرصة وحل مبتكر يقدم قيمة حقيقية للناس ويصنع تغييراً إيجابياً في المجتمع، وقد استفدنا كثيراً من توجيهاتها.',
      },
      {
        number: '4',
        speakerId: 4,
        speakerName: 'حمزة',
        topicTitle: 'لماذا نقدم على المقاولة وتلبية حاجيات الناس',
        heading: 'حمزة — لماذا نقدم على المقاولة وتلبية حاجيات الناس',
        description:
          'قدّم لنا حمزة شرحاً مميزاً يوضح أن المقاولة ليست مجرد مشروع شخصي، بل هي فرصة لخدمة الناس وتلبية حاجياتهم وخلق فرص شغل، والمساهمة في تنمية مجتمعنا المغربي بابتكار ومسؤولية، وقد تعلمنا واستفدنا كثيراً من منظوره.',
      },
    ] as FinaleRecapCard[],
    summaryLabel: 'الخلاصة',
    summaryQuote: '«النجاح يبدأ بفكرة... ويحتاج إلى العمل والمثابرة والثقة بالنفس.»',
    closingTitle: 'شكراً على حسن انتباهكم',
    closingSubtitle: 'معاً، نبني مشاريع تصنع الأثر في المغرب',
    replayLabel: 'إعادة العرض',
  },
} as const;
