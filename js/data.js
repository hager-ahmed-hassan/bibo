/* English learning site — content layer.
   كل المحتوى هنا منفصل عن الواجهة عشان يتغير بسهولة.
   كل لينكات الكورسات اتأكدنا إنها شغالة (200) ومجانية في ديسمبر 2026. */

export const SKILLS = {
  reading:   { ar: "قراءة",   color: "#6366f1", icon: "📖" },
  writing:   { ar: "كتابة",   color: "#0e7490", icon: "✍️" },
  spelling:  { ar: "Spelling", color: "#b45309", icon: "🔤" },
  listening: { ar: "استماع",  color: "#7c3aed", icon: "🎧" },
  speaking:  { ar: "كلام",    color: "#047857", icon: "🗣️" }
};

export const LEVELS = [
  {
    id: "beginner",
    name: "مبتدئ",
    sub: "A1 – A2",
    line: "بتفهمي كلمات وجمل بسيطة، ومحتاجة تبني أساس.",
    detail: "هنبدأ من الأصوات وأول مية كلمة، ونطلع لجمل كاملة تقدر تحكي بيها عن نفسك."
  },
  {
    id: "intermediate",
    name: "متوسط",
    sub: "B1 – B2",
    line: "بتفهمي معظم اللي بتسمعيه، وبتحتاجي طلاقة ودقة.",
    detail: "هنشتغل على السرعة، والمفردات اللي بتفرق، والكتابة اللي بتتقري بجدية."
  },
  {
    id: "fluency",
    name: "Fluency",
    sub: "C1+",
    line: "الإنجليزي بقى جزء من يومك، وعايزة تحسني الأسلوب والسرعة.",
    detail: "قراءة وكتابة بمستوى المحتوى الحقيقي، واستماع لكلام سريع وطبيعي."
  }
];

/* ---------- الرودماب: 4 مراحل لكل مستوى، 4 عناصر في كل مرحلة ---------- */

export const ROADMAP = {
  beginner: [
    {
      id: "b1",
      title: "أصوات وأول مية كلمة",
      weeks: "الأسبوع 1–2",
      goal: "تعرفي شكل الصوت الإنجليزي وتسمعيه صح، وتكتسبي أول كلمات بتتكرر كل يوم.",
      items: [
        {
          id: "b1-1", skill: "listening",
          title: "VOA — Let's Learn English",
          desc: "كورس صوتي متصمم للمبتدئين: كل درس قصة قصيرة، بصوت بطيء، والنص مكتوب تحت.",
          task: "اسماعي الدرس الأول مرتين: مرة من غير ما تبصي على النص، ومرة وإنتي بتقرئي.",
          duration: "15 د",
          url: "https://learningenglish.voanews.com/p/5644.html",
          source: "VOA Learning English"
        },
        {
          id: "b1-2", skill: "speaking",
          title: "أصوات الإنجليزي — BBC",
          desc: "جدول الأصوات اللي بتفرق بين كلمة وكلمة. ده اللي بيخلي نطقك مفهوم.",
          task: "اختاري صوت واحد وكرريه ١٠ مرات بصوت عالي، وبعدين في كلمة كاملة.",
          duration: "10 د",
          url: "https://www.bbc.co.uk/learningenglish/english/features/pronunciation",
          source: "BBC Learning English"
        },
        {
          id: "b1-3", skill: "reading",
          title: "British Council — قراءة A1",
          desc: "قصص قصيرة جدًا مع أسئلة فهم. الجمل قصيرة والكلمات بتتكرر.",
          task: "اقرئي قصة واحدة وحلّي الأسئلة اللي بعدها.",
          duration: "15 د",
          url: "https://learnenglish.britishcouncil.org/free-resources/reading/a1",
          source: "British Council"
        },
        {
          id: "b1-4", skill: "spelling",
          title: "How to Spell — الدروس الأولى",
          desc: "قواعد الإملاء من الصفر: حروف بتتكتب ومبتتلفظش، وأصوات بتتكتب بأكتر من طريقة.",
          task: "خدي درس واحد واكتبي ١٠ كلمات منه بإيدك على ورقة.",
          duration: "15 د",
          url: "https://howtospell.co.uk/",
          source: "How to Spell"
        }
      ]
    },
    {
      id: "b2",
      title: "جمل كاملة",
      weeks: "الأسبوع 3–4",
      goal: "تطلعي من كلمة واحدة لجملة كاملة تقدر تستخدمها في موقف حقيقي.",
      items: [
        {
          id: "b2-1", skill: "listening",
          title: "ELLLO — مقابلات قصيرة",
          desc: "ناس عادية بتتكلم عن حياتها بجمل قصيرة، والصوت واضح ومقسم بمستويات.",
          task: "اسماعي مقابلة قصيرة مرتين، والمرة التانية قولي الجمل ورا المتكلم.",
          duration: "15 د",
          url: "https://elllo.org/",
          source: "ELLLO"
        },
        {
          id: "b2-2", skill: "speaking",
          title: "TalkEnglish — مواقف يومية",
          desc: "جمل جاهزة للموقف: تسألي عن طريق، تطلبي أكل، تعرّفي نفسك.",
          task: "خدي ٥ جمل من درس واحد وقوليهم بصوت عالي من غير ما تقرئي من الشاشة.",
          duration: "15 د",
          url: "https://www.talkenglish.com/",
          source: "TalkEnglish"
        },
        {
          id: "b2-3", skill: "writing",
          title: "British Council — كتابة A1",
          desc: "نماذج كتابة قصيرة: تعريفي بنفسي، رسالة صغيرة، فورم. مع نماذج تصححي عليها.",
          task: "اكتبي ٥ جمل عن يومك، وبعدين قارنيهم بنموذج من الموقع.",
          duration: "15 د",
          url: "https://learnenglish.britishcouncil.org/free-resources/writing/a1",
          source: "British Council"
        },
        {
          id: "b2-4", skill: "reading",
          title: "Storynory — قصص بصوت ونص",
          desc: "قصص أطفال مكتوبة ومقروءة بصوت هادي. تقرئي وتسمعي نفس الجملة.",
          task: "اقرئي قصة واحدة، وبعدين اسماعيها من غير النص.",
          duration: "15 د",
          url: "https://www.storynory.com/",
          source: "Storynory"
        }
      ]
    },
    {
      id: "b3",
      title: "تحكي عن نفسك",
      weeks: "الأسبوع 5–6",
      goal: "تتكلمي عن يومك وشغلك وخططك بجمل مترابطة مش كلمات متقطعة.",
      items: [
        {
          id: "b3-1", skill: "listening",
          title: "6 Minute English",
          desc: "٦ دقايق كلام حقيقي عن موضوع واحد، ومعاه نص كامل ومفردات جديدة.",
          task: "اسماعي حلقة مرة واحدة، وبعدين اقرئي النص واسماعيها تاني.",
          duration: "15 د",
          url: "https://www.bbc.co.uk/learningenglish/english/features/6-minute-english",
          source: "BBC Learning English"
        },
        {
          id: "b3-2", skill: "reading",
          title: "Rong-Chang — قراءة سهلة",
          desc: "نصوص قصيرة جدًا بجمل متكررة، مناسبة لو لسه بتقرئي كلمة كلمة.",
          task: "اقرئي نصين قصيرين، وحددي الكلمات اللي وقفتي عندها.",
          duration: "15 د",
          url: "https://www.rong-chang.com/",
          source: "Rong-Chang"
        },
        {
          id: "b3-3", skill: "speaking",
          title: "Easy English — مقابلات في الشارع",
          desc: "أسئلة بسيطة لناس عادية، بإجابات بطيئة وترجمة على الشاشة.",
          task: "اختاري سؤال، اسمعي ٣ إجابات، وبعدين جاوبي عليه بنفسك بصوت عالي.",
          duration: "15 د",
          url: "https://www.youtube.com/@EasyEnglishVideos",
          source: "Easy English (YouTube)"
        },
        {
          id: "b3-4", skill: "spelling",
          title: "EnglishClub — Spelling",
          desc: "قواعد إملاء مختصرة: متى نضاعف الحرف، ومتى نحط e، وأخطاء شائعة.",
          task: "خدي قاعدة واحدة وطبقيها على ١٠ كلمات بتغلطي فيهم.",
          duration: "15 د",
          url: "https://www.englishclub.com/spelling/",
          source: "EnglishClub"
        }
      ]
    },
    {
      id: "b4",
      title: "تثبيت وثقة",
      weeks: "الأسبوع 7–8",
      goal: "تعيدي على اللي اتعلمتيه وتقيسي نفسك، وتخرجي للمستوى اللي بعده.",
      items: [
        {
          id: "b4-1", skill: "reading",
          title: "ReadTheory — قراءة متدرجة",
          desc: "نصوص قصيرة بمستوى بيتظبط على حسب إجاباتك، مع أسئلة فهم.",
          task: "حلّي ٣ نصوص وشوفي مستواك في الآخر.",
          duration: "15 د",
          url: "https://readtheory.org/",
          source: "ReadTheory"
        },
        {
          id: "b4-2", skill: "writing",
          title: "British Council — كتابة A2",
          desc: "خطوة بعد A1: وصف تجربة، إيميل قصير، رسالة لصاحب.",
          task: "اكتبي إيميل قصير (٤–٥ جمل) عن أسبوعك.",
          duration: "15 د",
          url: "https://learnenglish.britishcouncil.org/free-resources/writing/a2",
          source: "British Council"
        },
        {
          id: "b4-3", skill: "listening",
          title: "BBC — كورس Lower Intermediate",
          desc: "كورس مرتب بوحدات: فيديو قصير + شرح + تمرين. أول خطوة جدية بعد الأساسيات.",
          task: "اعملي وحدة واحدة كاملة من أولها لآخرها.",
          duration: "20 د",
          url: "https://www.bbc.co.uk/learningenglish/english/course/lower-intermediate",
          source: "BBC Learning English"
        },
        {
          id: "b4-4", skill: "speaking",
          title: "YouGlish — نطق في جمل حقيقية",
          desc: "تكتبي أي كلمة وتسمعيها في فيديوهات حقيقية، بلهجات مختلفة.",
          task: "دوّري على ٥ كلمات بتترددي فيهم، واسماعي كل واحدة في ٣ جمل.",
          duration: "10 د",
          url: "https://youglish.com/",
          source: "YouGlish"
        }
      ]
    }
  ],

  intermediate: [
    {
      id: "i1",
      title: "تفهمي وتتكلمي بثقة",
      weeks: "الأسبوع 1–2",
      goal: "تفهمي كلام أطول من غير ترجمة، وتتكلمي من غير ما تترجمي في دماغك.",
      items: [
        {
          id: "i1-1", skill: "listening",
          title: "BBC — كورس Intermediate",
          desc: "وحدات فيها فيديو وحوار طبيعي بسرعة متوسطة، مع شرح ومفردات.",
          task: "اعملي وحدة واحدة، واسماعي الحوار مرتين قبل ما تقرئي النص.",
          duration: "20 د",
          url: "https://www.bbc.co.uk/learningenglish/english/course/intermediate",
          source: "BBC Learning English"
        },
        {
          id: "i1-2", skill: "reading",
          title: "Breaking News English",
          desc: "خبر واحد مكتوب على ٧ مستويات، ومعاه أسئلة وتمرين مفردات.",
          task: "اقرئي نفس الخبر على مستويين مختلفين، وقارني الصعوبة.",
          duration: "15 د",
          url: "https://breakingnewsenglish.com/",
          source: "Breaking News English"
        },
        {
          id: "i1-3", skill: "speaking",
          title: "British Council — كلام B1",
          desc: "مواقف حقيقية: تشرحي رأيك، تتفقي، تعترضي بأدب.",
          task: "خدي موقف واحد وسجّلي نفسك بتقوليه في ٦٠ ثانية.",
          duration: "15 د",
          url: "https://learnenglish.britishcouncil.org/free-resources/speaking/b1",
          source: "British Council"
        },
        {
          id: "i1-4", skill: "writing",
          title: "British Council — كتابة B1",
          desc: "إيميل، رأي، وصف. مع نماذج وتعليقات على الأخطاء الشائعة.",
          task: "اكتبي فقرة واحدة (٦ جمل) عن رأيك في حاجة، وبعدين قارنيها بنموذج.",
          duration: "20 د",
          url: "https://learnenglish.britishcouncil.org/free-resources/writing/b1",
          source: "British Council"
        }
      ]
    },
    {
      id: "i2",
      title: "المفردات اللي بتفرق",
      weeks: "الأسبوع 3–4",
      goal: "تستبدلي الكلمات العامة بكلمات أدق، وتفهمي الكلام السريع.",
      items: [
        {
          id: "i2-1", skill: "reading",
          title: "Engoo — Daily News",
          desc: "خبر يومي مكتوب بمستويات، ومعاه أسئلة مناقشة ومفردات.",
          task: "اقرئي خبر واحد، واكتبي ٣ كلمات جديدة في قاموسك هنا.",
          duration: "15 د",
          url: "https://engoo.com/app/daily-news",
          source: "Engoo"
        },
        {
          id: "i2-2", skill: "listening",
          title: "ELLLO — فيديو",
          desc: "مقابلات فيديو قصيرة بناس من بلاد مختلفة، بلهجات مختلفة.",
          task: "اسماعي فيديو من غير ترجمة، وبعدين فعّلي الترجمة وشوفي فهمتي إيه.",
          duration: "15 د",
          url: "https://www.elllo.org/video/index.htm",
          source: "ELLLO"
        },
        {
          id: "i2-3", skill: "spelling",
          title: "Vocabulary.com — قوائم كلمات",
          desc: "قوائم كلمات مجمعة بموضوع، مع تدريب على المعنى والاستخدام.",
          task: "خدي قائمة واحدة واعملي تدريب ١٠ كلمات منها.",
          duration: "15 د",
          url: "https://www.vocabulary.com/lists/",
          source: "Vocabulary.com"
        },
        {
          id: "i2-4", skill: "speaking",
          title: "Rachel's English",
          desc: "نطق أمريكي بالتفصيل: الوصل بين الكلمات، والنغمة، والأصوات الصعبة.",
          task: "اختاري فيديو واحد وكرري الجمل وراها ٣ مرات.",
          duration: "15 د",
          url: "https://www.youtube.com/@rachelsenglish",
          source: "Rachel's English (YouTube)"
        }
      ]
    },
    {
      id: "i3",
      title: "كتابة بتتقري بجدية",
      weeks: "الأسبوع 5–6",
      goal: "تكتبي نص منظم، مش جمل ورا بعضها.",
      items: [
        {
          id: "i3-1", skill: "writing",
          title: "Purdue OWL",
          desc: "المرجع اللي الجامعات بتستخدمه: تنظيم الفقرة، الأسلوب، علامات الترقيم.",
          task: "اقرئي صفحة تنظيم الفقرة، وأعيدي كتابة فقرة قديمة ليكي على أساسها.",
          duration: "20 د",
          url: "https://owl.purdue.edu/owl/purdue_owl.html",
          source: "Purdue OWL"
        },
        {
          id: "i3-2", skill: "reading",
          title: "British Council — قراءة B2",
          desc: "نصوص أطول عن مواضيع حقيقية، مع أسئلة بتقيس الفهم مش الحفظ.",
          task: "اقرئي نص واحد وحلّي الأسئلة، وبعدين لخّصيه في ٣ جمل.",
          duration: "20 د",
          url: "https://learnenglish.britishcouncil.org/free-resources/reading/b2",
          source: "British Council"
        },
        {
          id: "i3-3", skill: "listening",
          title: "TED Talks",
          desc: "محاضرات قصيرة بمواضيع متنوعة، مع ترجمة إنجليزية دقيقة.",
          task: "اسماعي محاضرة ٦ دقايق من غير ترجمة، وبعدين راجعي بالترجمة.",
          duration: "20 د",
          url: "https://www.ted.com/talks",
          source: "TED"
        },
        {
          id: "i3-4", skill: "spelling",
          title: "Grammarly — قواعد الإملاء",
          desc: "أهم ٥ قواعد إملاء في الإنجليزي في صفحة واحدة، بأمثلة.",
          task: "اقرئي القواعد واكتبي مثالين من عندك على كل قاعدة.",
          duration: "15 د",
          url: "https://www.grammarly.com/blog/spelling/",
          source: "Grammarly Blog"
        }
      ]
    },
    {
      id: "i4",
      title: "تطلعي للطلاقة",
      weeks: "الأسبوع 7–8",
      goal: "تتعاملي مع الكلام الطبيعي السريع، وتثبتي اللي بنيتيه.",
      items: [
        {
          id: "i4-1", skill: "listening",
          title: "All Ears English",
          desc: "بودكاست محادثة أمريكي طبيعي، بحلقات قصيرة عن مواقف يومية.",
          task: "اسماعي حلقة كاملة من غير توقف، وسجّلي ٣ تعبيرات جديدة.",
          duration: "20 د",
          url: "https://www.allearsenglish.com/",
          source: "All Ears English"
        },
        {
          id: "i4-2", skill: "speaking",
          title: "English with Lucy",
          desc: "نطق وطلاقة: إزاي تتكلمي أسرع من غير ما تبلعي الكلمات.",
          task: "اختاري فيديو نطق وطبّقي تمرين واحد منه بصوت عالي.",
          duration: "15 د",
          url: "https://www.youtube.com/@EnglishwithLucy",
          source: "English with Lucy (YouTube)"
        },
        {
          id: "i4-3", skill: "reading",
          title: "BBC News",
          desc: "أخبار حقيقية بأسلوب مباشر. تمرين قراءة سريعة وتوسيع مفردات.",
          task: "اقرئي خبرين، ولخّصي كل واحد في جملة واحدة.",
          duration: "15 د",
          url: "https://www.bbc.co.uk/news",
          source: "BBC News"
        },
        {
          id: "i4-4", skill: "writing",
          title: "Grammar Monster — الترقيم",
          desc: "الفاصلة والنقطة والفاصلة المنقوطة: الأخطاء اللي بتخلي الكتابة تبان ضعيفة.",
          task: "اقرئي صفحة الترقيم، وصححي نص قديم كتبتيه.",
          duration: "15 د",
          url: "https://www.grammar-monster.com/",
          source: "Grammar Monster"
        }
      ]
    }
  ],

  fluency: [
    {
      id: "f1",
      title: "قراءة عميقة",
      weeks: "الأسبوع 1–2",
      goal: "تقرئي محتوى حقيقي طويل من غير ما تتوهي، وتاخدي منه مفردات وأسلوب.",
      items: [
        {
          id: "f1-1", skill: "reading",
          title: "The Guardian",
          desc: "صحافة حقيقية بأسلوب واضح ومقالات طويلة بتنوّع المواضيع.",
          task: "اقرئي مقال واحد كامل، وسجّلي ٥ كلمات/تعبيرات جديدة.",
          duration: "20 د",
          url: "https://www.theguardian.com/international",
          source: "The Guardian"
        },
        {
          id: "f1-2", skill: "writing",
          title: "British Council — كتابة C1",
          desc: "كتابة متقدمة: حجة، تقرير، مراجعة. مع معايير تقييم واضحة.",
          task: "اكتبي نص ٢٠٠ كلمة، وبعدين قيّميه على معايير الموقع.",
          duration: "30 د",
          url: "https://learnenglish.britishcouncil.org/free-resources/writing/c1",
          source: "British Council"
        },
        {
          id: "f1-3", skill: "listening",
          title: "NPR",
          desc: "إذاعة أمريكية: تقارير وحوارات بسرعة طبيعية ولهجات مختلفة.",
          task: "اسماعي تقرير ٥ دقايق، واكتبي ٣ جمل تلخيص من غير ما تعيدي.",
          duration: "15 د",
          url: "https://www.npr.org/",
          source: "NPR"
        },
        {
          id: "f1-4", skill: "speaking",
          title: "Toastmasters — نادي قريب",
          desc: "أندية كلام عام مجانية الزيارة، بتدرب تتكلمي قدام ناس حقيقيين.",
          task: "دوّري على نادي قريب، وابعتيلهم تسألي عن زيارة تجريبية.",
          duration: "15 د",
          url: "https://www.toastmasters.org/find-a-club",
          source: "Toastmasters International"
        }
      ]
    },
    {
      id: "f2",
      title: "سرعة الفهم",
      weeks: "الأسبوع 3–4",
      goal: "تفهمي كلام سريع فيه نكتة وسخرية وإشارات مش مكتوبة.",
      items: [
        {
          id: "f2-1", skill: "listening",
          title: "Friday Night Comedy — BBC Radio 4",
          desc: "برنامج كوميدي أسبوعي. أسرع تمرين استماع في القايمة، وفيه سخرية بريطانية كتير.",
          task: "اسماعي حلقة كاملة، ولو وقفتي عند نكتة رجّعي ٣٠ ثانية بس.",
          duration: "30 د",
          url: "https://www.bbc.co.uk/programmes/p02pc9pj",
          source: "BBC Radio 4"
        },
        {
          id: "f2-2", skill: "reading",
          title: "Aeon",
          desc: "مقالات فكرية طويلة بأسلوب كتّاب حقيقيين. مفردات عالية وتركيب جمل معقد.",
          task: "اقرئي مقال واحد على مرتين، وسجّلي ٥ تعبيرات.",
          duration: "30 د",
          url: "https://aeon.co/",
          source: "Aeon"
        },
        {
          id: "f2-3", skill: "spelling",
          title: "Oxford Learner's Dictionaries",
          desc: "مرجع سريع للإملاء والتصريف والنطق البريطاني/الأمريكي.",
          task: "خدي ١٠ كلمات بتشكي في إملائهم، وراجعيهم في القاموس واكتبيهم.",
          duration: "15 د",
          url: "https://www.oxfordlearnersdictionaries.com/",
          source: "Oxford University Press"
        },
        {
          id: "f2-4", skill: "speaking",
          title: "YouGlish — الكلام المتصل",
          desc: "تسمعي كلمة في جمل حقيقية بسرعة طبيعية، وتشوفي إزاي الكلمات بتتلزق في بعض.",
          task: "اختاري ٥ كلمات صعبة النطق، واسماعي كل واحدة في ٣ جمل، وكرريها.",
          duration: "15 د",
          url: "https://youglish.com/",
          source: "YouGlish"
        }
      ]
    },
    {
      id: "f3",
      title: "أسلوبك في الكتابة",
      weeks: "الأسبوع 5–6",
      goal: "تكتبي بلغة دقيقة ومنظمة، وتشوفي الفرق بين الصح والمقبول.",
      items: [
        {
          id: "f3-1", skill: "writing",
          title: "Purdue OWL — الكتابة الأكاديمية",
          desc: "تنظيم الحجة، الربط بين الأفكار، والاقتباس. المرجع اللي بيعتمد عليه.",
          task: "اقرئي قسم تنظيم المقال، وأعيدي هيكلة نص قديم ليكي.",
          duration: "30 د",
          url: "https://owl.purdue.edu/owl/purdue_owl.html",
          source: "Purdue OWL"
        },
        {
          id: "f3-2", skill: "reading",
          title: "Smithsonian Magazine",
          desc: "مقالات عن تاريخ وعلم وثقافة، بأسلوب صحفي ممتاز ومفردات غنية.",
          task: "اقرئي مقال واحد، ولخّصيه في ٥ جمل بلغتك.",
          duration: "25 د",
          url: "https://www.smithsonianmag.com/",
          source: "Smithsonian Magazine"
        },
        {
          id: "f3-3", skill: "listening",
          title: "Learn English with TV Series",
          desc: "مشاهد من مسلسلات حقيقية بشرح للمصطلحات والإشارات الثقافية.",
          task: "اختاري مشهد من مسلسل بتتابعيه، واسماعيه مع الشرح.",
          duration: "20 د",
          url: "https://www.youtube.com/@LearnEnglishwithTVSeries",
          source: "Learn English with TV Series (YouTube)"
        },
        {
          id: "f3-4", skill: "spelling",
          title: "Grammar Monster — كلمات بتتلخبط",
          desc: "الكلمات اللي بتتشابه في النطق أو الكتابة: their/there، affect/effect.",
          task: "اقرئي صفحة الكلمات المتلخبطة، واكتبي ١٠ جمل صح.",
          duration: "15 د",
          url: "https://www.grammar-monster.com/",
          source: "Grammar Monster"
        }
      ]
    },
    {
      id: "f4",
      title: "الاندماج",
      weeks: "الأسبوع 7–8",
      goal: "الإنجليزي يبقى جزء من يومك: كتاب ومسلسل ومحاضرة، مش تمرين.",
      items: [
        {
          id: "f4-1", skill: "reading",
          title: "Project Gutenberg — رواية كاملة",
          desc: "كتب مجانية قانونية. رواية كاملة بتحسن المفردات أكتر من أي مقال.",
          task: "اختاري رواية قصيرة واقرئي ١٠ صفحات في الجلسة.",
          duration: "30 د",
          url: "https://www.gutenberg.org/",
          source: "Project Gutenberg"
        },
        {
          id: "f4-2", skill: "writing",
          title: "Grammarly — تحسين الأسلوب",
          desc: "الفرق بين الجملة الصح والجملة الواضحة: الإيجاز، والصوت، والترابط.",
          task: "خدي نص كتبتيه، وطبّقي عليه ٣ نصائح من المقال.",
          duration: "20 د",
          url: "https://www.grammarly.com/blog/",
          source: "Grammarly Blog"
        },
        {
          id: "f4-3", skill: "listening",
          title: "TED — محاضرة كاملة",
          desc: "محاضرات ١٢–١٨ دقيقة بمحتوى حقيقي، مع ترجمة لو احتجت.",
          task: "اسماعي محاضرة كاملة من غير ترجمة، وبعدين راجعي.",
          duration: "25 د",
          url: "https://www.ted.com/talks",
          source: "TED"
        },
        {
          id: "f4-4", skill: "speaking",
          title: "Rachel's English — النغمة",
          desc: "اللي بيفرق بين إنجليزي صح وإنجليزي طبيعي: النغمة والإيقاع.",
          task: "اختاري فيديو نغمة، وسجّلي نفسك بتقرئي جملة، وقارني.",
          duration: "20 د",
          url: "https://www.youtube.com/@rachelsenglish",
          source: "Rachel's English (YouTube)"
        }
      ]
    }
  ]
};

/* ---------- قسم الاستماع: مسلسلات وأفلام وكرتون ---------- */

export const SHOWS = {
  beginner: [
    { title: "Peppa Pig", kind: "كرتون", difficulty: "سهل جدًا", why: "جمل قصيرة جدًا، ونفس الكلمات بتتكرر كل حلقة، والصورة بتشرح الموقف.", where: "يوتيوب — القناة الرسمية", url: "https://www.youtube.com/@PeppaPigOfficial" },
    { title: "Storynory", kind: "قصص صوتية", difficulty: "سهل", why: "قصة بصوت هادي ونص مكتوب، تقدر تسمع وتقرأ في نفس الوقت.", where: "مجاني", url: "https://www.storynory.com/" },
    { title: "Easy English", kind: "مقابلات", difficulty: "سهل", why: "أسئلة بسيطة لناس في الشارع، بإجابات بطيئة وترجمة على الشاشة.", where: "يوتيوب", url: "https://www.youtube.com/@EasyEnglishVideos" },
    { title: "Extra English", kind: "مسلسل للمتعلمين", difficulty: "سهل", why: "مسلسل معمول مخصوص للمبتدئين: حوار بسيط ومواقف متكررة في شقة واحدة.", where: "يوتيوب" },
    { title: "Arthur", kind: "كرتون", difficulty: "سهل–متوسط", why: "حوار أطول شوية من Peppa بس لسه واضح، ومواضيع مدرسة وصداقة.", where: "يوتيوب / منصات" }
  ],
  intermediate: [
    { title: "Friends", kind: "مسلسل", difficulty: "متوسط", why: "مواقف مفهومة من السياق، ومصطلحات يومية بتتكرر كل حلقة.", where: "منصات مدفوعة" },
    { title: "Modern Family", kind: "مسلسل", difficulty: "متوسط", why: "نطق واضح، حوار عائلي، ونكتة بسيطة تقدر تلقطها من الموقف.", where: "منصات مدفوعة" },
    { title: "Stranger Things", kind: "مسلسل", difficulty: "متوسط", why: "دراما بحوار أبطأ من الكوميدي، ومشاهد بتشرح نفسها.", where: "نتفليكس" },
    { title: "The Office (US)", kind: "مسلسل", difficulty: "متوسط–صعب", why: "سخرية و pauses كتير. تمرين كويس تفهم النكتة من غير شرح.", where: "منصات مدفوعة" },
    { title: "Brooklyn Nine-Nine", kind: "مسلسل", difficulty: "متوسط–صعب", why: "سريع وفيه slang كتير، بس الحلقات قصيرة (٢٠ د).", where: "نتفليكس" }
  ],
  fluency: [
    { title: "Suits", kind: "مسلسل", difficulty: "صعب", why: "أسرع حوار في القايمة، ومصطلحات قانونية. تمرين حقيقي للسرعة.", where: "منصات مدفوعة" },
    { title: "Gilmore Girls", kind: "مسلسل", difficulty: "صعب", why: "كلام كتير وسريع جدًا، وتقاطعات في الكلام. أصعب تمرين استماع.", where: "منصات مدفوعة" },
    { title: "Ted Lasso", kind: "مسلسل", difficulty: "صعب", why: "خليط بريطاني/أمريكي، idioms كتير، ونغمة كلام بتفرق في المعنى.", where: "أبل TV+" },
    { title: "The Crown", kind: "مسلسل", difficulty: "متوسط–صعب", why: "نطق ملكي واضح ومفردات سياسية، مناسب لو عايزة إنجليزي رسمي.", where: "نتفليكس" },
    { title: "Friday Night Comedy", kind: "بودكاست", difficulty: "صعب", why: "كوميديا بريطانية سريعة بسخرية سياسية. أسرع من أي مسلسل.", where: "BBC Radio 4 — مجاني", url: "https://www.bbc.co.uk/programmes/p02pc9pj" }
  ]
};

export const SHOWS_NOTE = "المسلسلات والأفلام اللي على منصات مدفوعة مش بنحطّلها لينكات، لأن اللينك مش هيفتح من غير اشتراك. اللي مجاني ومتأكدين منه: القنوات والبودكاست اللي معاها زرار فتح.";

/* ---------- القراءة بصوت عالي ---------- */

export const SENTENCES = {
  beginner: [
    "I drink coffee every morning.",
    "She works in a small office.",
    "The weather is nice today.",
    "I want to learn English well.",
    "My brother lives in Cairo.",
    "We eat dinner at eight.",
    "This book is very easy to read.",
    "Can you help me, please?",
    "I live in Egypt and I am learning English.",
    "I get up early and go to work.",
    "There is a small shop near my house.",
    "She likes tea with milk.",
    "We have two cats and one dog.",
    "He plays football with his friends.",
    "I do not like cold weather.",
    "The bus stops in front of the school.",
    "My mother cooks very good food.",
    "Please open the window, it is hot.",
    "I am learning new words every day.",
    "They live in a big city.",
    "What time does the shop open?",
    "I usually walk to work in the morning.",
    "Her favourite colour is blue.",
    "We watch a film on Friday night.",
    "He works from home two days a week.",
    "I forgot my phone at the office.",
    "The children play in the garden after school.",
    "I would like a cup of tea, please.",
    "She is taller than her sister.",
    "There are many people at the market today.",
    "I need to buy some bread and milk.",
    "He never drinks coffee at night.",
    "My father reads the news every morning.",
    "The train arrives at half past seven.",
    "I am tired because I woke up early.",
    "We are going to the beach next week.",
    "Please tell me your phone number.",
    "She speaks English and a little French.",
    "I like this song very much.",
    "The food in this restaurant is cheap and good.",
    "I clean my room every Saturday.",
    "He is looking for a new job.",
    "The meeting starts in ten minutes.",
    "I sent you a message yesterday.",
    "My sister wants to study medicine.",
    "It rained all night, so the street is wet.",
    "I am not sure about the time, let me check.",
    "We finished the work before lunch."
  ],
  intermediate: [
    "I have been studying English for two years.",
    "If I had more time, I would read every day.",
    "The meeting was moved to Thursday afternoon.",
    "She explained the problem clearly and everyone understood.",
    "I am looking forward to seeing you next week.",
    "Although the traffic was heavy, we arrived on time.",
    "He suggested that we should start with the easiest part.",
    "Learning a language is mostly about showing up every day.",
    "I usually plan my week on Sunday evening.",
    "She has been working here since last summer.",
    "If it rains tomorrow, we will stay at home.",
    "The film was long, but I enjoyed every minute of it.",
    "He asked me whether I had finished the report.",
    "I am trying to spend less time on my phone.",
    "We had already eaten when they arrived.",
    "She was walking home when she heard the news.",
    "My manager wants me to present the idea on Monday.",
    "I have never been to a place like this before.",
    "The more you practise, the easier it becomes.",
    "I would rather take the train than drive.",
    "They are building a new school near the station.",
    "He explained the rules twice, but nobody listened.",
    "I am not used to waking up this early.",
    "She said she would call me back after lunch.",
    "The price of everything has gone up this year.",
    "I keep forgetting the name of that restaurant.",
    "We should leave now if we want to catch the bus.",
    "He has a habit of checking his phone every minute.",
    "Although she was tired, she finished the whole book.",
    "I am thinking about changing my job next year.",
    "The children were excited about the trip.",
    "I could not find the address you sent me.",
    "Do you mind if I open the window?",
    "She speaks so quickly that I lose track of the words.",
    "It took me an hour to get through the traffic.",
    "I have been meaning to call you all week.",
    "They decided to move to a smaller flat.",
    "He did not say a word during the whole meeting.",
    "The shop was closed, so we went somewhere else.",
    "I am looking for a course that fits around my work.",
    "We first met at a school reunion ten years ago.",
    "She always checks her work twice before sending it.",
    "By the time we arrived, the film had already started.",
    "I would have helped if you had asked me.",
    "The weather changed suddenly in the afternoon.",
    "He is the only person who knows how the system works.",
    "I am not sure whether I should tell her or not.",
    "Learning a language takes time, but it is worth it."
  ],
  fluency: [
    "The report outlines three practical steps for improving retention.",
    "I would rather finish the draft tonight than rush it tomorrow.",
    "She is the kind of person who notices what everyone else misses.",
    "Had we known about the delay, we would have left later.",
    "The discussion quickly turned into an argument about priorities.",
    "Red leather, yellow leather, red leather, yellow leather.",
    "There is a growing gap between what we measure and what matters.",
    "He speaks with the quiet confidence of someone who has done the work.",
    "The proposal was rejected on the grounds that it cost too much.",
    "What surprised me most was how quickly everyone agreed.",
    "He tends to avoid conflict until it becomes unavoidable.",
    "The results suggest a pattern that nobody had noticed before.",
    "I would rather be honest now than apologise later.",
    "There is a fine line between confidence and arrogance.",
    "The team delivered the project two weeks ahead of schedule.",
    "She made it clear that she was not willing to compromise.",
    "The argument falls apart once you look at the numbers.",
    "He spoke as though the decision had already been made.",
    "Not until the end of the meeting did anyone mention the budget.",
    "The report is thorough, if a little hard to follow.",
    "Whatever the outcome, we will have learned something useful.",
    "The gap between the plan and the reality is worth examining.",
    "She has a way of making complicated ideas sound simple.",
    "It is not the workload that exhausts people, but the uncertainty.",
    "The committee postponed the decision until further evidence emerged.",
    "He was reluctant to admit that he had been wrong.",
    "The more carefully you read the contract, the more questions you have.",
    "We tend to overestimate what we can do in a week and underestimate a year.",
    "Their approach works, although the reasoning behind it is questionable.",
    "The problem is not a lack of ideas but a lack of follow-through.",
    "She argued that the policy would do more harm than good.",
    "The findings were published only after a long internal review.",
    "He managed to stay calm in a situation that would unsettle most people.",
    "There is little point in arguing about something we cannot change.",
    "The city has changed beyond recognition in the last decade.",
    "It would be misleading to describe the process as straightforward.",
    "Nobody expected the negotiations to collapse so quickly.",
    "She raised a question that none of us had considered.",
    "The evidence is compelling, but it is not conclusive.",
    "Had the funding arrived earlier, the work would be finished by now.",
    "He is careful with words, which makes him hard to quote.",
    "The difference between a good and a great outcome is usually preparation.",
    "They agreed in principle and then spent months on the details.",
    "The criticism was fair, even if it was delivered bluntly.",
    "What matters is not how often you fall, but how quickly you get up.",
    "The project stalled because nobody owned the difficult decisions.",
    "She reads widely, which is why her writing feels effortless.",
    "The conversation drifted from the budget to the meaning of success."
  ]
};

/* ---------- قاموس مصغّر (بيشتغل من غير نت) ---------- */

export const GLOSSARY = {
  "drink": "يشرب", "coffee": "قهوة", "morning": "الصبح", "every": "كل",
  "she": "هي", "work": "تشتغل / شغل", "small": "صغير", "office": "مكتب",
  "weather": "الطقس", "nice": "لطيف / حلو", "today": "النهاردة",
  "want": "عايز/عايزة", "learn": "يتعلم", "english": "إنجليزي", "well": "كويس",
  "brother": "أخ", "lives": "عايش / ساكن", "cairo": "القاهرة",
  "eat": "ياكل", "dinner": "عشا", "eight": "تمانية",
  "book": "كتاب", "very": "جدًا", "easy": "سهل", "read": "يقرأ",
  "help": "يساعد", "please": "لو سمحت",
  "studying": "بيدرس", "years": "سنين", "time": "وقت", "would": "كان هـ (شرط)",
  "meeting": "اجتماع", "moved": "اتنقل / اتأجل", "thursday": "الخميس", "afternoon": "بعد الضهر",
  "explained": "شرح", "problem": "مشكلة", "clearly": "بوضوح", "everyone": "كل الناس",
  "understood": "فهم", "looking forward": "متطلع لـ", "seeing": "مقابلة / رؤية", "next week": "الأسبوع الجاي",
  "although": "رغم إن", "traffic": "المرور", "heavy": "تقل / زحمة", "arrived": "وصل", "on time": "في الميعاد",
  "suggested": "اقترح", "start": "يبدأ", "easiest": "الأسهل", "part": "جزء",
  "language": "لغة", "mostly": "أغلبه", "showing up": "إنك تحضري / تكملي", "day": "يوم",
  "report": "تقرير", "outlines": "بيوضح بشكل عام", "practical": "عملي", "steps": "خطوات",
  "improving": "تحسين", "retention": "الاحتفاظ (بالموظفين/المعرفة)",
  "rather": "بالأحرى / أفضل", "finish": "يخلص", "draft": "مسودة", "rush": "يستعجل", "tomorrow": "بكرة",
  "kind of": "نوع من", "person": "شخص", "notices": "بيلاحظ", "misses": "بيفوّت / بيفتقد",
  "known": "عارف", "delay": "تأخير", "left": "مشي / ساب", "later": "بعدين",
  "discussion": "نقاش", "quickly": "بسرعة", "turned": "اتحول", "argument": "جدال", "priorities": "أولويات",
  "leather": "جلد", "yellow": "أصفر", "red": "أحمر",
  "growing": "بيكبر", "gap": "فجوة", "measure": "نقيس", "matters": "اللي بيهم",
  "speaks": "بيتكلم", "quiet": "هادي", "confidence": "ثقة", "someone": "حد", "done": "عمل",
  "student": "طالب", "teacher": "مدرس", "friend": "صاحب", "family": "عيلة",
  "water": "ميه", "food": "أكل", "house": "بيت", "city": "مدينة", "street": "شارع",
  "happy": "مبسوط", "tired": "تعبان", "busy": "مشغول", "ready": "جاهز", "late": "متأخر",
  "money": "فلوس", "question": "سؤال", "answer": "إجابة", "idea": "فكرة", "story": "قصة"
};

/* ---------- اختبار المستوى ---------- */

export const TEST = [
  { q: "___ a student.", options: ["I am", "I is", "I be", "I are"], a: 0 },
  { q: "She ___ coffee every morning.", options: ["drink", "drinks", "drinking", "drank"], a: 1 },
  { q: "There ___ two books on the table.", options: ["is", "are", "be", "am"], a: 1 },
  { q: "I ___ to the gym yesterday.", options: ["go", "gone", "went", "going"], a: 2 },
  { q: "I have lived here ___ 2019.", options: ["for", "since", "from", "at"], a: 1 },
  { q: "If it rains, we ___ at home.", options: ["stay", "stayed", "will stay", "would stay"], a: 2 },
  { q: "He is good ___ solving problems.", options: ["in", "at", "on", "for"], a: 1 },
  { q: "She told me she ___ the film already.", options: ["has seen", "had seen", "sees", "seeing"], a: 1 },
  { q: "Hardly ___ the room when the phone rang.", options: ["I had entered", "had I entered", "I entered", "did I enter"], a: 1 },
  { q: "The proposal, ___ was submitted last week, needs revision.", options: ["that", "which", "what", "who"], a: 1 },
  { q: "I would rather you ___ tell him.", options: ["do not", "did not", "will not", "have not"], a: 1 },
  { q: "___ of the two candidates impressed the panel; both were unprepared.", options: ["Neither", "Either", "None", "Both"], a: 0 }
];

/* ---------- قسم الأطفال ---------- */

export const KIDS = {
  "3-5": {
    label: "٣–٥ سنين",
    intro: "سمع وأغاني وصور. مفيش حروف ولا كتابة — الطفل بيتعرف على الصوت والمعنى بالصورة.",
    rhymes: [
      { title: "Twinkle, Twinkle, Little Star", emoji: "⭐", lines: ["Twinkle, twinkle, little star,", "How I wonder what you are.", "Up above the world so high,", "Like a diamond in the sky."] },
      { title: "Itsy Bitsy Spider", emoji: "🕷️", lines: ["The itsy bitsy spider went up the water spout.", "Down came the rain and washed the spider out.", "Out came the sun and dried up all the rain,", "And the itsy bitsy spider went up the spout again."] },
      { title: "Head, Shoulders, Knees and Toes", emoji: "🙆", lines: ["Head, shoulders, knees and toes,", "Knees and toes.", "Head, shoulders, knees and toes,", "Knees and toes."] },
      { title: "Old MacDonald Had a Farm", emoji: "🐄", lines: ["Old MacDonald had a farm,", "E-I-E-I-O.", "And on that farm he had a cow,", "E-I-E-I-O.", "With a moo moo here and a moo moo there."] },
      { title: "If You Are Happy", emoji: "😊", lines: ["If you are happy and you know it, clap your hands.", "If you are happy and you know it, clap your hands.", "If you are happy and you know it, and you really want to show it,", "Clap your hands."] }
    ],
    words: [
      { w: "cat", emoji: "🐱", ar: "قطة" }, { w: "dog", emoji: "🐶", ar: "كلب" },
      { w: "fish", emoji: "🐟", ar: "سمكة" }, { w: "bird", emoji: "🐦", ar: "عصفورة" },
      { w: "cow", emoji: "🐄", ar: "بقرة" }, { w: "duck", emoji: "🦆", ar: "بطة" },
      { w: "apple", emoji: "🍎", ar: "تفاحة" }, { w: "banana", emoji: "🍌", ar: "موزة" },
      { w: "milk", emoji: "🥛", ar: "لبن" }, { w: "car", emoji: "🚗", ar: "عربية" },
      { w: "ball", emoji: "⚽", ar: "كورة" }, { w: "star", emoji: "⭐", ar: "نجمة" },
      { w: "sun", emoji: "☀️", ar: "شمس" }, { w: "moon", emoji: "🌙", ar: "قمر" },
      { w: "tree", emoji: "🌳", ar: "شجرة" }, { w: "flower", emoji: "🌸", ar: "زهرة" },
      { w: "red", emoji: "🔴", ar: "أحمر" }, { w: "blue", emoji: "🔵", ar: "أزرق" },
      { w: "one", emoji: "1️⃣", ar: "واحد" }, { w: "two", emoji: "2️⃣", ar: "اتنين" }
    ],
    stories: [
      { title: "The Little Cat", emoji: "🐱", lines: ["The cat is small.", "The cat is happy.", "The cat drinks milk."] },
      { title: "In the Park", emoji: "🌳", lines: ["The sun is up.", "The dog runs.", "The bird sings."] },
      { title: "My Ball", emoji: "⚽", lines: ["This is my ball.", "The ball is red.", "I like my ball."] },
      { title: "Good Night", emoji: "🌙", lines: ["The moon is up.", "The stars are out.", "Good night, little one."] }
    ]
  },
  "6-8": {
    label: "٦–٨ سنين",
    intro: "الحروف وأصواتها، أول كلمات، وجمل قصيرة جدًا تتقري.",
    alphabet: [
      { l: "A", w: "apple", emoji: "🍎" }, { l: "B", w: "ball", emoji: "⚽" },
      { l: "C", w: "cat", emoji: "🐱" }, { l: "D", w: "dog", emoji: "🐶" },
      { l: "E", w: "egg", emoji: "🥚" }, { l: "F", w: "fish", emoji: "🐟" },
      { l: "G", w: "goat", emoji: "🐐" }, { l: "H", w: "hat", emoji: "🎩" },
      { l: "I", w: "ice", emoji: "🧊" }, { l: "J", w: "jam", emoji: "🍯" },
      { l: "K", w: "key", emoji: "🔑" }, { l: "L", w: "lion", emoji: "🦁" },
      { l: "M", w: "moon", emoji: "🌙" }, { l: "N", w: "nose", emoji: "👃" },
      { l: "O", w: "orange", emoji: "🍊" }, { l: "P", w: "pen", emoji: "🖊️" },
      { l: "Q", w: "queen", emoji: "👑" }, { l: "R", w: "rain", emoji: "🌧️" },
      { l: "S", w: "sun", emoji: "☀️" }, { l: "T", w: "tree", emoji: "🌳" },
      { l: "U", w: "umbrella", emoji: "☂️" }, { l: "V", w: "van", emoji: "🚐" },
      { l: "W", w: "water", emoji: "💧" }, { l: "X", w: "box", emoji: "📦" },
      { l: "Y", w: "yellow", emoji: "🟡" }, { l: "Z", w: "zebra", emoji: "🦓" }
    ],
    words: [
      { w: "book", emoji: "📖", ar: "كتاب" }, { w: "chair", emoji: "🪑", ar: "كرسي" },
      { w: "table", emoji: "🍽️", ar: "ترابيزة" }, { w: "door", emoji: "🚪", ar: "باب" },
      { w: "house", emoji: "🏠", ar: "بيت" }, { w: "school", emoji: "🏫", ar: "مدرسة" },
      { w: "hand", emoji: "✋", ar: "إيد" }, { w: "eye", emoji: "👁️", ar: "عين" },
      { w: "happy", emoji: "😊", ar: "مبسوط" }, { w: "sad", emoji: "😢", ar: "زعلان" },
      { w: "big", emoji: "🐘", ar: "كبير" }, { w: "small", emoji: "🐜", ar: "صغير" },
      { w: "run", emoji: "🏃", ar: "يجري" }, { w: "jump", emoji: "🤸", ar: "ينط" },
      { w: "eat", emoji: "🍽️", ar: "ياكل" }, { w: "sleep", emoji: "😴", ar: "ينام" }
    ],
    sentences: [
      "I see a cat.", "The dog is big.", "I like milk.", "This is my book.",
      "The sun is hot.", "She has a red ball.", "We go to school.", "My mom is here.",
      "The bird can fly.", "I can jump.", "He is my friend.", "Look at the moon."
    ]
  },

  "9-12": {
    label: "٩–١٢ سنين",
    intro: "قراءة وكتابة وقواعد بسيطة. جمل أطول، وتمارين كتابة قصيرة.",
    grammar: [
      { title: "Present Simple", rule: "للحاجات المتكررة والعادات اليومية.", examples: ["I play football every Friday.", "She reads before bed."] },
      { title: "Plural", rule: "الجمع عادة بزيادة حرف في آخر الكلمة، وبعض الكلمات بتاخد مقطع زيادة عشان تتنطق أسهل.", examples: ["one book → two books", "one box → two boxes"] },
      { title: "Articles a / an / the", rule: "a قبل صوت ساكن، an قبل صوت متحرك، the للحاجة المعروفة.", examples: ["a cat, an apple", "The cat is on the chair."] },
      { title: "Past Simple", rule: "للي خلص: أفعال منتظمة +ed، وفيه أفعال شاذة.", examples: ["I visited my aunt.", "We went to the park."] }
    ],
    words: [
      { w: "adventure", emoji: "🗺️", ar: "مغامرة" }, { w: "curious", emoji: "🔍", ar: "فضولي" },
      { w: "brave", emoji: "🦁", ar: "شجاع" }, { w: "quiet", emoji: "🤫", ar: "هادي" },
      { w: "mountain", emoji: "⛰️", ar: "جبل" }, { w: "ocean", emoji: "🌊", ar: "محيط" },
      { w: "science", emoji: "🔬", ar: "علم" }, { w: "history", emoji: "🏛️", ar: "تاريخ" },
      { w: "practice", emoji: "🔁", ar: "تمرين" }, { w: "promise", emoji: "🤝", ar: "وعد" },
      { w: "imagine", emoji: "💭", ar: "يتخيل" }, { w: "discover", emoji: "🧭", ar: "يكتشف" },
      { w: "difficult", emoji: "🧩", ar: "صعب" }, { w: "friendly", emoji: "🙂", ar: "ودود" },
      { w: "journey", emoji: "🚂", ar: "رحلة" }, { w: "answer", emoji: "✅", ar: "إجابة" }
    ],
    sentences: [
      "My favourite subject is science because I like experiments.",
      "We visited the museum last week and saw old coins.",
      "She practices the piano for twenty minutes every day.",
      "The mountain was high, but we reached the top before sunset.",
      "I think reading stories is the best way to learn new words.",
      "My friend is curious about space and wants to be an engineer.",
      "It was raining, so we stayed at home and played a board game.",
      "Please remember to bring your notebook and a pencil tomorrow.",
      "The teacher explained the rule again, and then we practiced it.",
      "I promise I will finish my homework before dinner tonight.",
      "They travelled by train and watched the fields go past the window.",
      "Learning something difficult is easier when you do it a little every day."
    ],
    readings: [
      { title: "The Lost Notebook", lines: ["Sara could not find her notebook anywhere. She looked under the bed, in her bag, and on the kitchen table. Then she remembered: she had left it in the garden, next to the tree. She ran outside and found it, a little wet but still readable."], q: ["Where did Sara find her notebook?", "Was the notebook damaged?"] },
      { title: "A Small Helper", lines: ["Every morning, Omar feeds the birds in the garden. One bird waits for him on the fence and sings until he comes out. Omar says the bird is his smallest friend, and it never forgets him."], q: ["What does Omar do every morning?", "Why does he call the bird his friend?"] },
      { title: "The Science Fair", lines: ["Our class built a small volcano for the science fair. We used paper, paint, and vinegar. When we added baking soda, the volcano bubbled and everyone clapped. Our teacher said the best part was that we explained it ourselves."], q: ["What did the class build?", "What made the volcano bubble?"] },
      { title: "The Broken Kite", lines: ["Ali built a kite with paper and sticks. On the first windy day, it flew high above the trees. Then the string broke and the kite landed in a field. Ali laughed and said he would build a stronger one tomorrow."], q: ["What did Ali build?", "What happened to the kite?"] },
      { title: "A Day at the Market", lines: ["On Saturday, Mona went to the market with her mother. They bought tomatoes, bread, and a small bag of dates. Mona carried the bag home and did not drop it once."], q: ["Where did Mona go?", "What did they buy?"] },
      { title: "The New Student", lines: ["A new boy joined our class today. He did not speak much and sat alone at first. At break, we asked him to play with us. By the end of the day, he was laughing with everyone."], q: ["Where did the new boy sit at first?", "How did the day end?"] },
      { title: "The Cat and the Box", lines: ["Our cat ignores every toy we buy. Her favourite thing is an old cardboard box. She sleeps in it, hides in it, and jumps out at us when we walk past."], q: ["What does the cat like best?", "What does she do in the box?"] },
      { title: "Rainy Afternoon", lines: ["It rained all afternoon, so we could not go out. We made a tent with two chairs and a blanket. We read comics inside and ate biscuits. It turned out to be a good day after all."], q: ["Why did they stay inside?", "What did they build?"] },
      { title: "The Missing Pencil", lines: ["I could not find my pencil anywhere. I looked in my bag, under my desk, and in my pocket. Finally I found it behind my ear, where I had put it while thinking."], q: ["Where did he look for the pencil?", "Where was the pencil?"] },
      { title: "The Garden Project", lines: ["Our class planted beans in small cups. Every day two students watered them. After a week, small green shoots appeared. We wrote down how tall they were and drew them in our notebooks."], q: ["What did the class plant?", "What did they write down?"] },
      { title: "A Long Walk", lines: ["We walked to the top of the hill before breakfast. The path was steep and we stopped three times to rest. From the top, we could see the whole village and the river."], q: ["When did they walk?", "What could they see from the top?"] },
      { title: "The Loud Neighbour", lines: ["The family next door plays music every evening. At first it annoyed me. Then they invited me to their daughter's birthday, and I understood: they are simply happy people."], q: ["What does the neighbour do every evening?", "Why did the writer change his mind?"] }
    ],
    writing: [
      { prompt: "Write 5 sentences about your favourite day of the week.", hint: "استخدمي: On Friday I ... / I like it because ..." },
      { prompt: "Describe a place you want to visit and why.", hint: "استخدمي: I would like to visit ... because ..." },
      { prompt: "Write a short message to a friend about your weekend.", hint: "استخدمي: Hi ... / On Saturday I ... / See you soon." }
    ]
  }
};

/* ---------- جلسة صوت للطريق ---------- */

export const EAR = {
  beginner: [
    {
      title: "A normal morning",
      text: "Every morning I wake up at seven. I open the window and drink a glass of water. Then I make coffee and eat bread with cheese. I leave the house at eight and walk to the bus stop. The bus is usually late, so I listen to music. I arrive at work at nine.",
      questions: [
        { q: "What does she drink first?", options: ["Coffee", "Water", "Tea"], a: 1 },
        { q: "How does she go to work?", options: ["By bus", "By car", "On foot"], a: 0 }
      ]
    },
    {
      title: "At the shop",
      text: "I go to the small shop near my house. I need milk, eggs, and bread. The man in the shop says hello and asks about my family. I pay ten pounds and put everything in my bag. On the way home, I meet my neighbour and we talk for five minutes.",
      questions: [
        { q: "What does she buy?", options: ["Milk, eggs and bread", "Water and tea", "Rice and chicken"], a: 0 },
        { q: "Who does she meet on the way home?", options: ["Her brother", "Her neighbour", "The shop man"], a: 1 }
      ]
    }
  ],
  intermediate: [
    {
      title: "The meeting that moved",
      text: "We were supposed to meet at ten, but the manager sent a message at nine thirty saying the room was double-booked. We moved to the small meeting room on the second floor. It was crowded, and the projector did not work, so we shared one laptop. Somehow, it was one of the most productive meetings we had all month.",
      questions: [
        { q: "Why did the meeting move?", options: ["The room was double-booked", "The manager was late", "The projector broke"], a: 0 },
        { q: "How did they show the slides?", options: ["On the projector", "On one laptop", "On paper"], a: 1 }
      ]
    },
    {
      title: "Learning by doing",
      text: "Most people who get good at something do not follow a perfect plan. They start badly, notice what went wrong, and try again the next day. The progress is slow enough that they cannot see it week by week, but after a few months the difference is obvious to everyone else. Consistency beats intensity almost every time.",
      questions: [
        { q: "What do successful learners do?", options: ["Follow a perfect plan", "Try again after mistakes", "Wait for motivation"], a: 1 },
        { q: "What is the main idea?", options: ["Consistency beats intensity", "Talent matters most", "Plans are useless"], a: 0 }
      ]
    }
  ],
  fluency: [
    {
      title: "The cost of context switching",
      text: "Every time you switch tasks, part of your attention stays behind on the thing you just left. Researchers call this attention residue, and it explains why a day full of small interruptions can feel exhausting even when nothing difficult happened. The fix is not to work longer hours. It is to protect a few blocks of time where nothing is allowed to interrupt you, and to accept that the rest of the day will be fragmented.",
      questions: [
        { q: "What is attention residue?", options: ["Leftover focus on the previous task", "A kind of fatigue", "A planning method"], a: 0 },
        { q: "What does the speaker recommend?", options: ["Working longer hours", "Protecting uninterrupted blocks", "Multitasking better"], a: 1 }
      ]
    },
    {
      title: "On being wrong",
      text: "The uncomfortable truth is that most of us would rather be consistent than correct. Once we have said something out loud, defending it starts to feel like defending ourselves. The people who learn fastest are usually the ones who can say, without drama, that they were wrong and move on. That is not a personality trait. It is a habit, and like any habit, it can be built.",
      questions: [
        { q: "What do most people prefer?", options: ["Being correct", "Being consistent", "Being quiet"], a: 1 },
        { q: "How does the speaker describe the ability to admit error?", options: ["A personality trait", "A habit that can be built", "A sign of weakness"], a: 1 }
      ]
    }
  ]
};

/* ---------- التحدي اليومي ---------- */

export const CHALLENGES = [
  {
    id: "ch1", type: "listening", skill: "listening",
    title: "جملة في ودنانا",
    prompt: "اسماعي الجملة، وبعدين اختاري اللي سمعتيه",
    audio: "I usually walk to work when the weather is nice.",
    options: ["I usually walk to work when the weather is nice.", "I usually drive to work when the weather is cold.", "I never walk to work when the weather is bad."],
    a: 0, ltr: true
  },
  {
    id: "ch2", type: "spelling", skill: "spelling",
    title: "إملاء سريع",
    prompt: "أنهي كتابة صح؟",
    hint: "الكلمة دي معناها: لأن",
    options: ["becuase", "because", "becouse", "becaus"],
    a: 1
  },
  {
    id: "ch3", type: "vocab", skill: "reading",
    title: "كلمة في سياق",
    prompt: "يعني إيه although؟",
    options: ["بعدين", "رغم إن", "عشان كده", "برضه"],
    a: 1
  },
  {
    id: "ch4", type: "reading", skill: "reading",
    title: "قراءة في ٣٠ ثانية",
    prompt: "The meeting was moved to Thursday because the room was busy.",
    question: "إمتى الاجتماع؟",
    options: ["الخميس", "الثلاثاء", "الأحد"], a: 0
  },
  {
    id: "ch5", type: "say", skill: "speaking",
    title: "جملة على لسانك",
    prompt: "اقرئي الجملة دي بصوت عالي",
    audio: "I am learning English one small step every day.",
    ltr: true
  },
  {
    id: "ch6", type: "listening", skill: "listening",
    title: "فهم من أول مرة",
    prompt: "اسماعي واختاري",
    audio: "She has been working here since 2019.",
    options: ["She has been working here since 2019.", "She worked here for 2019 days.", "She is working here in 2019."],
    a: 0, ltr: true
  },
  {
    id: "ch7", type: "spelling", skill: "spelling",
    title: "حرف ناقص",
    prompt: "أنهي كتابة صح؟",
    hint: "الكلمة دي معناها: يتعلم",
    options: ["leran", "lern", "learn", "learne"],
    a: 2
  }
];

export function challengeOfDay(dateKey) {
  const [y, m, d] = dateKey.split("-").map(Number);
  const dayNum = Math.floor(Date.UTC(y, m - 1, d) / 86400000);
  return CHALLENGES[dayNum % CHALLENGES.length];
}
