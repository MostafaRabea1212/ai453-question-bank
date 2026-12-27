window.registerLecture('embedded', {
  id: 3,
  number: 3,
  pdfId: 'embedded-lec-3',
  badgeAr: 'المحاضرة 3',
  headerLabelEn: 'Lecture 3',
  titleEn: 'From Breadboard to Production',
  titleAr: 'من الـ Breadboard إلى الـ PCB والإنتاج الكمي',
  subtitleAr:
    'مراحل التطوير، Breadboard vs Protoboard vs PCB، أدوات اللحام، تجريد الـ Arduino لـ ATmega328P، أدوات ECAD، DRC/ERC و Gerber، DIY vs PCBA، وحرق الكود بالإنتاج',
  mcqs: [
    {
      num: 1,
      type: 'mcq',
      questionEn:
        'What is the correct order of stages in "The Real Development Timeline" from initial idea to a market-ready electronic product?',
      options: {
        A: 'Protoboard → Breadboard → Mass Production → Custom PCB',
        B: 'Breadboard (Idea / Test) → Protoboard (Semi-Permanent) → Custom PCB (Final Prototype) → Mass Production (Market Ready)',
        C: 'Custom PCB → Breadboard → Protoboard → Mass Production',
        D: 'Breadboard (Final Prototype) → Custom PCB (Semi-Permanent) → Protoboard → Mass Production'
      },
      answer: 'B',
      hintAr: {
        questionExplain:
          'السؤال بيسأل عن الترتيب الزمني الصحيح للأربع مراحل في خط تطوير المنتجات الإلكترونية `The Real Development Timeline` من أول اختبار الفكرة لحد المنتج الجاهز للسوق.',
        conceptClue:
          'ابدأ دايماً من المرحلة الأسرع والأسهل في التعديل بدون لحام لاختبار الفكرة `Idea / Test`، وبعدين مرحلة التثبيت شبه الدائم `Semi-Permanent`، ثم تصميم لوحة دوائر مطبوعة مخصصة كنموذج نهائي `Final Prototype`، وأخيراً التصنيع الكمي للسوق `Market Ready`.',
        watchOut:
          'خد بالك من ترتيب الأسماء والأوصاف بين القوسين في الاختيارات، لأن في اختيارات عاكسة وصف النموذج النهائي وشبه الدائم أو حاطة الـ `Protoboard` قبل الـ `Breadboard`!'
      },
      whyEn:
        'The real development timeline progresses from Breadboard (Idea / Test) to Protoboard (Semi-Permanent), then Custom PCB (Final Prototype), and finally Mass Production (Market Ready).',
      explanationAr: {
        questionExplain:
          'السؤال بيختبر معرفتك بالمسار الكامل لتطوير أي منتج إلكتروني مدمج كما ورد في الشريحة `2` من المحاضرة الثالثة.',
        summary:
          'الاختيار الصحيح هو (B): الترتيب الصحيح هو `Breadboard (Idea / Test)` ← `Protoboard (Semi-Permanent)` ← `Custom PCB (Final Prototype)` ← `Mass Production (Market Ready)`.',
        details: [
          'المرحلة الأولى `Breadboard (Idea / Test)`: بنختبر فيها الفكرة بسرعة من غير لحام عشان نتأكد إن الدائرة شغالة.',
          'المرحلة الثانية `Protoboard (Semi-Permanent)`: بنلحم المكونات على لوحة مثقبة مسبقاً لنموذج شبه دائم ومتين.',
          'المرحلة الثالثة `Custom PCB (Final Prototype)`: تصميم لوحة مطبوعة مخصصة احترافية تمهيداً للإنتاج.',
          'المرحلة الرابعة `Mass Production (Market Ready)`: الإنتاج الكمي الواسع لآلاف الوحدات الجاهزة للبيع في السوق.'
        ],
        whyOthersWrong:
          '• الاختيار (A): بيبدأ بالـ `Protoboard` الملحوم قبل اختبار الفكرة على الـ `Breadboard`، وكمان بيحط `Mass Production` قبل `Custom PCB` وده مستحيل.\n• الاختيار (C): بيبدأ بتصنيع `Custom PCB` قبل اختبار الدائرة أصلاً على الـ `Breadboard`.\n• الاختيار (D): بيعكس أوصاف المراحل فبيسمي الـ `Breadboard` نموذج نهائي وبيحط الـ `Protoboard` بعد الـ `Custom PCB`.'
      }
    },
    {
      num: 2,
      type: 'mcq',
      questionEn:
        'If you plan to manufacture, sell, or scale multiple units of a commercial electronic product, which development path should you follow according to the lecture?',
      options: {
        A: 'Always build multiple protoboards first and sell them directly to customers',
        B: 'Breadboard → Protoboard → Mass Production without designing a PCB',
        C: 'Breadboard → Custom PCB directly, almost always skipping the protoboard step entirely',
        D: 'Skip the breadboard and start directly with mass production at the factory'
      },
      answer: 'C',
      hintAr: {
        questionExplain:
          'السؤال بيسأل عن المسار العملي الصحيح لما يكون هدفك تصنيع أو بيع أو التوسع لعدد كبير من الوحدات لمنتج تجاري `commercial product`.',
        conceptClue:
          'المحاضرة فرّقت بين خيارين للتطوير `Developing Options`: مسار لو عايز وحدة أو اتنين للاستخدام الشخصي، ومسار تاني لو ناوي تبيع وتنتج كميات — فكّر أي خطوة وسطية بيتم تخطيها غالباً في المنتجات التجارية عشان تنتقل مباشرة من اختبار الدائرة لبرنامج تصميم الـ `PCB`.',
        watchOut:
          'ما تفتكرش إن وجود الـ `Protoboard` في الخط الزمني العام معناه إنك لازم تعدي عليها في كل منتج تجاري؛ المحاضرة ذكرت استثناء مهم جداً هنا!'
      },
      whyEn:
        'For commercial products meant to be manufactured, sold, or scaled, engineers go from Breadboard directly to Custom PCB in software, almost always skipping the protoboard step.',
      explanationAr: {
        questionExplain:
          'السؤال بيقيس فهمك لخيارات التطوير `Developing Options` في الشرائح `2` و `3` وامتى تستخدم الـ `Protoboard` وامتى تتخطاها.',
        summary:
          'الاختيار الصحيح هو (C): عند التخطيط لتصنيع أو بيع أو توسيع إنتاج وحدات متعددة `multiple units`، بننتقل من `Breadboard → Custom PCB` مباشرة وبنتخطى خطوة الـ `Protoboard` تماماً تقريباً.',
        details: [
          'مسار `Breadboard → Protoboard` مناسب فقط لو محتاج وحدة أو اتنين (`one or two units`) لاستخدام شخصي أو عرض سريع (`quick demonstration`) أو مشروع جامعة.',
          'أما في المنتجات التجارية (`commercial products`) فالمهندسين بينطوا مباشرة من تخطيط الدائرة على الـ `Breadboard` إلى تصميم `Custom PCB` على برامج التصميم الإلكتروني (`ECAD`).',
          'السبب إن الـ `Protoboard` ليست خطوة نحو الإنتاج المصنعي النهائي (`not a step toward final factory production`) لأنها تعتمد على التوصيل واللحام اليدوي.'
        ],
        whyOthersWrong:
          '• الاختيار (A): بيع لوحات `Protoboard` ملحومة يدوياً غير احترافي وغير قابل للتوسع ولا يضمن الاعتمادية التجارية.\n• الاختيار (B): الإنتاج الكمي (`Mass Production`) مستحيل بدون ملفات تصنيع `Custom PCB`.\n• الاختيار (D): تخطي اختبار الفكرة على الـ `Breadboard` والذهاب مباشرة للمصنع مخاطرة ضخمة بدون إثبات عمل الدائرة.'
      }
    },
    {
      num: 3,
      type: 'mcq',
      questionEn:
        'Why is a plastic breadboard considered only a "temporary proof-of-concept" rather than a reliable final product?',
      options: {
        A: 'It is unstable, wires fall out easily, and it cannot handle high speeds or high power',
        B: 'It requires expensive factory Gerber files before any component can be inserted',
        C: 'Components must be permanently soldered into it, making circuit changes impossible',
        D: 'It only accepts surface-mount microcontrollers and cannot hold standard LEDs or resistors'
      },
      answer: 'A',
      hintAr: {
        questionExplain:
          'السؤال بيسأل عن العيوب اللي بتخلي الـ `Breadboard` البلاستيكية صالحة فقط كإثبات فكرة مؤقت `temporary proof-of-concept` ومش صالحة كمنتج نهائي.',
        conceptClue:
          'فكّر في طبيعة توصيل الأسلاك بالضغط داخل فتحات بلاستيكية مؤقتة: إيه اللي بيحصل لو اللوحة اتهزت؟ وهل تقدر تتحمل ترددات عالية أو تيارات وقدرة كهربائية عالية؟',
        watchOut:
          'فرّق بين عيوب الـ `Breadboard` وبين خصائص الـ `Protoboard` والـ `PCB`؛ اللحام الدائم وملفات الـ `Gerber` مش من خصائص الـ `Breadboard`.'
      },
      whyEn:
        'A breadboard is unstable, wires fall out easily from its temporary slots, and it cannot handle high speeds or high power.',
      explanationAr: {
        questionExplain:
          'السؤال بيختبر فهمك لخصائص وحدود الـ `Breadboard` المذكورة صراحة في الشريحة `3` من المحاضرة.',
        summary:
          'الاختيار الصحيح هو (A): الـ `Breadboard` غير مستقرة (`unstable`)، وأسلاكها بتقع بسهولة (`wires fall out easily`)، ولا تقدر تتحمل السرعات العالية أو القدرة الكهربائية العالية (`cannot handle high speeds or high power`).',
        details: [
          'وظيفة الـ `Breadboard` هي إثبات الفكرة المؤقت (`temporary proof-of-concept`) للتأكد فقط هل الدائرة بتشتغل ولا لأ.',
          'بسبب الفتحات المؤقتة بدون لحام، أي حركة أو اهتزاز ممكن تفصل الأسلاك وتبوّظ التوصيل.',
          'السعات الطفيلية ومقاومة التلامس في الـ `Breadboard` بتمنعها من التعامل مع الإشارات عالية السرعة (`high speeds`) أو التيار/القدرة العالية (`high power`).'
        ],
        whyOthersWrong:
          '• الاختيار (B): ملفات `Gerber` خاصة بتصنيع الـ `Custom PCB` في المصنع مش بالـ `Breadboard`.\n• الاختيار (C): العكس تماماً؛ ميزة الـ `Breadboard` إنها بدون لحام وسهلة التعديل، واللحام الدائم خاص بالـ `Protoboard`.\n• الاختيار (D): الـ `Breadboard` أصلاً مصممة للمكونات ذات الأرجل (`through-hole`) زي الـ `LEDs` والمقاومات والـ `DIP chips` مش الـ `surface-mount`.'
      }
    },
    {
      num: 4,
      type: 'mcq',
      questionEn:
        'Which description accurately defines a protoboard (also known as a perfboard or stripboard) and its best use case?',
      options: {
        A: 'A solderless plastic board used only for quick 5-minute tests where wires stay temporary',
        B: 'A factory-fabricated multi-layer board with hidden internal traces meant for 10,000 commercial units',
        C: 'A cloud-based ECAD software tool used to verify electrical rules and export drill files',
        D: 'A pre-drilled permanent circuit board where components are soldered in place, ideal for a sturdy one-off project such as a home sensor or university project'
      },
      answer: 'D',
      hintAr: {
        questionExplain:
          'السؤال بيدوّر على التعريف الدقيق للـ `Protoboard` (اللي بتتسمى كمان `perfboard` أو `stripboard`) وأفضل استخدام مناسب ليها.',
        conceptClue:
          'افتكر تشبيه المحاضرة: هي بمثابة النسخة الدائمة والمتينة من الـ `Breadboard` البلاستيكية، بتحط فيها المكونات في فتحات مثقبة مسبقاً وتثبتها باللحام عشان لو وقعت أو اتهزت الدائرة ما تتفكش — وممتازة للمشاريع الفردية `one-off projects`.',
        watchOut:
          'ما تخلطش بينها وبين الـ `Custom PCB` اللي فيها مسارات نحاس داخلية مخفية ومخصصة للإنتاج التجاري بالآلاف.'
      },
      whyEn:
        'A protoboard (perfboard or stripboard) is a pre-drilled board where components are soldered into place to create a sturdy, semi-permanent one-off prototype (like a personal home automation sensor or university project).',
      explanationAr: {
        questionExplain:
          'السؤال بيغطي الشرائح `3` و `4` اللي بتعرّف الـ `Protoboard` وأسمائها البديلة وأمثلة استخدامها المثالية.',
        summary:
          'الاختيار الصحيح هو (D): الـ `Protoboard` (تُعرف أيضاً بـ `perfboard` أو `stripboard`) هي لوحة دوائر مثقبة مسبقاً (`pre-drilled`) بنلحم فيها المكونات لتكوين نموذج متين شبه دائم مثالي لمشروع فردي (`one-off project`) زي حساس أتمتة منزلية أو مشروع جامعة.',
        details: [
          'بدل ما تضغط الأسلاك في فتحات مؤقتة زي الـ `Breadboard`، بتثبّت المكونات باللحام (`solder them in place`) فتقدر تشيل اللوحة أو تهزها أو حتى تقع منك من غير ما الدائرة تتفك.',
          'مناسبة جداً لوحدة أو اتنين زي `personal home automation sensor` أو `university project`.',
          'لكنها ليست خطوة نحو الإنتاج المصنعي النهائي لأنها يدوية التوصيل.'
        ],
        whyOthersWrong:
          '• الاختيار (A): ده وصف الـ `Breadboard` البلاستيكية بدون لحام مش الـ `Protoboard`.\n• الاختيار (B): ده وصف الـ `Custom PCB` المصنّعة في المصنع بمسارات داخلية للإنتاج الكمي.\n• الاختيار (C): ده وصف برامج الـ `ECAD` زي `EasyEDA` و `KiCad` مش لوحة إلكترونية مادية.'
      }
    },
    {
      num: 5,
      type: 'mcq',
      questionEn:
        'What is the standard center-to-center spacing of the pre-drilled hole grid on a typical protoboard?',
      options: {
        A: '1.00 mm',
        B: '2.54 mm',
        C: '5.08 mm',
        D: '10.0 mm'
      },
      answer: 'B',
      hintAr: {
        questionExplain:
          'السؤال بيسأل عن المسافة القياسية الثابتة بين الفتحات المثقبة مسبقاً `pre-drilled grid` على لوحة الـ `Protoboard`.',
        conceptClue:
          'المسافة دي هي المعيار العالمي (`0.1 inch`) اللي بيخلي أرجل الشرائح القياسية `chips` والمقاومات والـ `LEDs` تدخل في الفتحات بالمللي من غير أي تعديل.',
        watchOut:
          'خلي بالك من الأرقام القريبة؛ افتكر القيمة الدقيقة بالمليمتر (`mm`) اللي بتساوي عُشر بوصة!'
      },
      whyEn:
        'Protoboards feature a standard pre-drilled grid of holes spaced 2.54 mm (0.1 inch) apart to fit common electronic components such as chips, resistors, and LEDs.',
      explanationAr: {
        questionExplain:
          'السؤال بيختبر أول ميزة في الشريحة `6` (`Key Features of Protoboard`) والخاصة بأبعاد الشبكة القياسية للفتحات.',
        summary:
          'الاختيار الصحيح هو (B): المسافة القياسية بين فتحات الـ `Protoboard` هي `2.54 mm` (أي `0.1 inch`) لتناسب المكونات الشائعة مثل الشرائح والمقاومات والـ `LEDs`.',
        details: [
          'شبكة الـ `2.54 mm` هي نفس المسافة القياسية بين أرجل الـ `Breadboard` والـ `DIP ICs` (مثل `ATmega328P`) والمقاومات والـ `LEDs`.',
          'ده بيضمن إن نفس المكونات اللي جربتها على الـ `Breadboard` هتركب بسلاسة تامة على الـ `Protoboard`.'
        ],
        whyOthersWrong:
          '• الاختيار (A): `1.00 mm` ضيقة جداً ولا تناسب أرجل المكونات القياسية (`through-hole`).\n• الاختيار (C): `5.08 mm` هي ضعف المسافة القياسية (`0.2 inch`)، ودي مش مسافة الشبكة الأساسية للـ `Protoboard`.\n• الاختيار (D): `10.0 mm` واسعة جداً مقارنة بأرجل الشرائح الإلكترونية.'
      }
    },
    {
      num: 6,
      type: 'mcq',
      questionEn:
        'How does wiring components on a protoboard differ from a custom PCB?',
      options: {
        A: 'A protoboard requires manual connections using jumper wires or solder blobs on the backside, whereas a custom PCB has hidden internal copper traces',
        B: 'A protoboard uses automated hidden copper traces, whereas a custom PCB requires manual jumper wires',
        C: 'A protoboard cannot hold copper pads around holes, whereas a custom PCB has no holes at all',
        D: 'A protoboard only connects components wirelessly via Bluetooth, whereas a custom PCB uses solder'
      },
      answer: 'A',
      hintAr: {
        questionExplain:
          'السؤال بيقارن بين طريقة توصيل المكونات كهربائياً على الـ `Protoboard` وبين طريقة التوصيل في الـ `Custom PCB`.',
        conceptClue:
          'في الـ `Protoboard` كل فتحة حواليها حلقة نحاس `copper pad` عشان اللحام يمسك فيها، لكن مفيش مسارات دوائر مرسومة ومصنّعة مسبقاً لدائرتك — فإزاي بتوصل الأرجل ببعض على ظهر اللوحة مقارنة بالـ `Custom PCB`؟',
        watchOut:
          'انتبه للاختيار المعكوس اللي بينسب المسارات الداخلية للـ `Protoboard` والأسلاك اليدوية للـ `Custom PCB`!'
      },
      whyEn:
        'Unlike a custom PCB that has hidden internal copper traces manufactured into the board, a protoboard requires manual wiring using jumper wires or blobs of solder on the backside.',
      explanationAr: {
        questionExplain:
          'السؤال بيختبر خاصية التوصيل اليدوي `Manual Wiring` وحلقات النحاس `Copper Pads` في الشريحة `6`.',
        summary:
          'الاختيار الصحيح هو (A): على الـ `Protoboard` بنوصل المكونات يدوياً باستخدام أسلاك توصيل (`jumper wires`) أو نقاط/كرات لحام (`blobs of solder`) على الظهر، بينما الـ `Custom PCB` تحتوي على مسارات نحاسية داخلية مخفية (`hidden internal wires / traces`).',
        details: [
          'كل فتحة على الـ `Protoboard` محاطة بحلقة صغيرة من النحاس (`copper pad`) أو خطوط نحاسية عشان القصدير يلتصق بيها ويثبّت الأرجل.',
          'بما إن الـ `Protoboard` لوحة عامة مش مصممة لدائرتك تحديداً، لازم إنت تعمل التوصيلات يدوياً بأسلاك أو جسور لحام على الجهة الخلفية.',
          'في المقابل، الـ `Custom PCB` بتتصنع بمسارات نحاس مدمجة ودقيقة لكل توصيلة في الدائرة.'
        ],
        whyOthersWrong:
          '• الاختيار (B): يعكس الحقيقة تماماً بين الـ `Protoboard` والـ `Custom PCB`.\n• الاختيار (C): خطأ لأن الـ `Protoboard` تحتوي فعلاً على `copper pads` حول الفتحات، والـ `Custom PCB` تحتوي على فتحات مثقبة (`drill locations`).\n• الاختيار (D): الـ `Protoboard` لا توصل المكونات لاسلكياً عبر `Bluetooth`!'
      }
    },
    {
      num: 7,
      type: 'mcq',
      questionEn:
        'Which metal alloy composition is typically used in solder wire, and what feature is recommended for classroom soldering irons?',
      options: {
        A: 'Pure aluminum wire; soldering irons with no heat control',
        B: 'Pure iron and plastic mix; battery-only non-heated irons',
        C: 'Tin and copper (or tin and lead) alloy; soldering irons with adjustable temperature controls',
        D: 'Gold and silicon alloy; soldering irons fixed permanently at 1,000 °C'
      },
      answer: 'C',
      hintAr: {
        questionExplain:
          'السؤال بيسأل عن نقطتين من أدوات اللحام الأساسية: إيه السبيكة المعدنية المكونة لسلك اللحام `Solder Wire`؟ وإيه الميزة الأفضل في كاوية اللحام `Soldering Iron` للاستخدام في المعمل أو الفصل الدراسي `classroom`؟',
        conceptClue:
          'سلك اللحام عبارة عن سبيكة معدنية بتنصهر بالحرارة لربط المكونات، والعنصر الأساسي فيها هو القصدير `tin` مخلوط بعنصر من اتنين (واحد خالي من الرصاص والتاني تقليدي) — وبالنسبة للكاوية في الفصل، المهم نقدر نتحكم في درجة حرارتها.',
        watchOut:
          'مفيش لحام إلكترونيات بالبلاستيك أو الألومنيوم الخالص أو بحرارة ثابتة `1,000 °C` اللي هتحرق اللوحة فوراً!'
      },
      whyEn:
        'Solder wire is a metal alloy usually made of tin and copper (lead-free) or tin and lead, and classroom soldering irons are best equipped with adjustable temperature controls.',
      explanationAr: {
        questionExplain:
          'السؤال بيغطي أول أداتين في الشريحة `7` (`Soldering Iron` و `Solder Wire`).',
        summary:
          'الاختيار الصحيح هو (C): سلك اللحام `Solder Wire` يكون عادة سبيكة من القصدير والنحاس (`tin and copper`) أو القصدير والرصاص (`tin and lead`)، وأفضل كاوية للفصل الدراسي هي المزودة بتحكم قابل لضبط درجة الحرارة (`adjustable temperature controls`).',
        details: [
          'كاوية اللحام `Soldering Iron` هي الأداة اليدوية الأساسية اللي بتسخن عشان تصهر سبيكة اللحام، وضبط الحرارة بيمنع تلف المكونات الحساسة واللوحات في المعمل.',
          'سلك اللحام `Solder Wire` بينصهر بالحرارة ويلحم أرجل المكونات الإلكترونية في حلقات النحاس لتكوين وصلة كهربائية وميكانيكية قوية.'
        ],
        whyOthersWrong:
          '• الاختيار (A): الألومنيوم النقي لا يُستخدم كسلك لحام إلكترونيات، والكاوية بدون تحكم حرارة ليست الأفضل للفصل.\n• الاختيار (B): الحديد والبلاستيك ليسا سبيكة لحام، ولا توجد كاوية لحام غير مسخّنة.\n• الاختيار (D): الذهب والسيليكون ليسا سبيكة سلك اللحام المعتادة، ودرجة `1,000 °C` تدمر البوردة والمكونات تماماً.'
      }
    },
    {
      num: 8,
      type: 'mcq',
      questionEn:
        'What is the specific purpose of Flush Cutters (Side Cutters) in a basic soldering project?',
      options: {
        A: 'To hold the hot soldering iron safely so it does not burn the desk',
        B: 'To melt the tin-copper alloy onto copper pads',
        C: 'To scrub oxidation off the soldering iron tip using brass wool',
        D: 'To snip off the excess long metal legs of resistors and LEDs after they are soldered to the board'
      },
      answer: 'D',
      hintAr: {
        questionExplain:
          'السؤال بيسأل عن الوظيفة المحددة لأداة القواطع المستوية أو الجانبية `Flush Cutters (Side Cutters)` ضمن أدوات اللحام الأربعة.',
        conceptClue:
          'بعد ما تدخل أرجل المقاومة أو الـ `LED` في اللوحة وتلحمها كويس، بيفضل جزء معدني طويل بارز من ظهر اللوحة ممكن يعمل قفلة `short circuit` — الأداة دي عبارة عن قصافة صغيرة وحادة مخصوصة للخطوة دي.',
        watchOut:
          'فرّق بين وظائف الأربع أدوات في الشريحة `7`: الحامل الآمن، الكاوية، منظف السن، والقصافة الجانبية!'
      },
      whyEn:
        'Flush cutters (side cutters) are small, sharp pliers used to snip off the long excess metal leads of resistors and LEDs after soldering them to the board.',
      explanationAr: {
        questionExplain:
          'السؤال بيختبر الأداة الرابعة في الشريحة `7` و `8`: `Flush Cutters (Side Cutters)`.',
        summary:
          'الاختيار الصحيح هو (D): الـ `Flush Cutters (Side Cutters)` هي كماشة/قصافة صغيرة حادة تُستخدم لقص الأرجل المعدنية الطويلة الزائدة للمقاومات والـ `LEDs` بعد لحامها على اللوحة.',
        details: [
          'قص الأرجل الزائدة بعد اللحام بيخلي ظهر اللوحة نظيف وبيمنع تلامس الأرجل المتجاورة وحدوث `short circuit`.',
          'القص بيتم **بعد** عملية اللحام مش قبلها، عشان الأرجل الطويلة بتساعدك تثبّت المكون وتلحمه بسهولة.'
        ],
        whyOthersWrong:
          '• الاختيار (A): ده دور الـ `Soldering Stand` (حامل الكاوية الآمن).\n• الاختيار (B): ده دور الـ `Soldering Iron` (كاوية اللحام).\n• الاختيار (C): ده دور الـ `Tip Cleaner` (صوف نحاسي `brass wool` أو إسفنجة مبللة `wet sponge`).'
      }
    },
    {
      num: 9,
      type: 'mcq',
      questionEn:
        'In Step 1 (Optimize the Breadboard Circuit), which exact set of core components is moved onto the breadboard when stripping away the bulky Arduino Uno board to run a raw ATmega328P blinking an LED?',
      options: {
        A: 'The ATmega328P chip, a 16 MHz crystal oscillator, two 22 pF capacitors, a 10 kΩ reset resistor, an LED, a current-limiting resistor, and direct 5V power',
        B: 'Only the ATmega328P chip and an LED, powered directly by 220V AC mains without any clock or resistors',
        C: 'An ATmega328P chip, a 100 MHz crystal, four 1000 µF capacitors, and a 1 Ω reset resistor powered by 1.2V',
        D: 'The full Arduino Uno board glued onto a protoboard alongside two USB cables'
      },
      answer: 'A',
      hintAr: {
        questionExplain:
          'السؤال بيسأل عن قائمة المكونات الأساسية الدقيقة اللي بنحتاجها في الخطوة الأولى `Step 1` لما نجرد المشروع من بوردة الـ `Arduino Uno` الضخمة ونشغّل شريحة الـ `ATmega328P` لوحدها على الـ `Breadboard`.',
        conceptClue:
          'عشان الشريحة الخام تشتغل لوحدها وتنوّر `LED` محتاجة `5` حاجات أساسية حواليها: مذبذب كريستال للتوقيت (تردد الأردوينو الشهير)، ومكثفين صغيرين جدا بالبيكوفاراد مع الكريستال، ومقاومة للـ `Reset` بالكيلو أوم، والـ `LED` مع مقاومتها، وتغذية جهد مباشر.',
        watchOut:
          'ركز كويس في قيم التردد (`MHz`) وسعة المكثفين (`pF`) وقيمة مقاومة الـ `Reset` (`kΩ`) وجهد التغذية (`5V`)!'
      },
      whyEn:
        'Running a standalone ATmega328P on a breadboard requires the raw microcontroller chip, a 16 MHz crystal oscillator, two 22 pF capacitors, a 10 kΩ reset resistor, the LED with a current-limiting resistor, and direct 5V power.',
      explanationAr: {
        questionExplain:
          'السؤال بيغطي التفاصيل الفنية الدقيقة في الشريحة `10` (`Step 1: Optimize the Breadboard Circuit`).',
        summary:
          'الاختيار الصحيح هو (A): تشغيل شريحة `ATmega328P` خام على الـ `Breadboard` يتطلب كريستالة `16 MHz`، ومكثفين `22 pF`، ومقاومة `Reset` قيمتها `10 kΩ`، والـ `LED` مع مقاومتها المحددة للتيار، وتوصيل `5V` مباشرة لأرجل الطاقة.',
        details: [
          'الكريستالة `16 MHz crystal oscillator` مع المكثفين `two 22 pF capacitors` بيولدوا إشارة الساعة (`clock`) الدقيقة للشريحة.',
          'مقاومة الـ `10 kΩ reset resistor` بتمنع الشريحة من إنها تعمل إعادة تشغيل عشوائية (`pull-up` على رجل الـ `RESET`).',
          'الـ `LED` ومقاومتها المحددة للتيار (`current-limiting resistor`) هما حمل الاختبار، والتغذية `5V` بتروح مباشرة لأرجل الطاقة في الشريحة.'
        ],
        whyOthersWrong:
          '• الاختيار (B): توصيل `220V AC` هيدمر الشريحة فوراً، وكمان غياب الكريستالة ومقاومة الـ `Reset` ومقاومة الـ `LED` خطأ.\n• الاختيار (C): القيم كلها خاطئة (`100 MHz` و `1000 µF` و `1 Ω` و `1.2V` لا تطابق مواصفات الـ `ATmega328P` في المحاضرة).\n• الاختيار (D): الهدف أصلاً في `Step 1` هو التخلص من بوردة الـ `Arduino Uno` الضخمة مش لصقها!'
      }
    },
    {
      num: 10,
      type: 'mcq',
      questionEn:
        'What is the main goal of Step 1 (Optimize the Breadboard Circuit), and which bare microcontroller chips are given as examples in the lecture?',
      options: {
        A: 'Goal: export Gerber files; Examples: KiCad, EasyEDA, and EAGLE',
        B: 'Goal: prove the LED still blinks using the raw chip without the Arduino board attached; Examples: ATmega328P, ESP32, or STM32',
        C: 'Goal: solder 1,000 boards manually; Examples: JLCPCB, PCBWay, and OSH Park',
        D: 'Goal: design a 3D plastic enclosure; Examples: BOM, CPL, and Centroid'
      },
      answer: 'B',
      hintAr: {
        questionExplain:
          'السؤال بيسأل عن حاجتين من الشريحة `10`: إيه الهدف الأساسي `Goal` من الخطوة الأولى في خارطة الطريق، وإيه أمثلة شرائح المتحكمات الدقيقة الخام `bare microcontroller chips` المذكورة في المحاضرة؟',
        conceptClue:
          'فكّر إحنا ليه شلنا بوردة الـ `Arduino Uno` وحطينا الشريحة لوحدها على الـ `Breadboard` قبل ما نروح نرسم الـ `PCB`؟ عايزين نتأكد ونثبت إيه بالظبط قبل ما نصرف فلوس التصنيع؟',
        watchOut:
          'خلي بالك إن باقي الاختيارات خالطة بين أسماء شرائح المتحكمات وبين أسماء برامج `ECAD` ومصانع الـ `PCB` وملفات التجميع!'
      },
      whyEn:
        'Step 1 replaces development boards like Arduino Uno with raw microcontroller chips such as ATmega328P, ESP32, or STM32, with the goal of proving the LED still blinks using the raw chip alone.',
      explanationAr: {
        questionExplain:
          'السؤال بيختبر فهمك لهدف الخطوة الأولى `Step 1` وأمثلة الـ `Microcontroller` في الشريحة `10`.',
        summary:
          'الاختيار الصحيح هو (B): الهدف هو إثبات إن الـ `LED` ما زال يومض باستخدام الشريحة الخام وحدها بدون بوردة الـ `Arduino` الكاملة، ومن أمثلة الشرائح `ATmega328P` و `ESP32` و `STM32`.',
        details: [
          'استبدال لوحة التطوير الضخمة (`Arduino Uno`) بالعقل الحقيقي فقط (`raw microcontroller chip`) بيقلل الحجم والتكلفة بشكل كبير قبل تصميم الـ `PCB`.',
          'إثبات إن الدائرة شغالة على الـ `Breadboard` بالشريحة الخام بيحميك من تصنيع `PCB` فيها غلطات في دائرة التغذية أو الكريستالة أو الـ `Reset`.'
        ],
        whyOthersWrong:
          '• الاختيار (A): `KiCad` و `EasyEDA` و `EAGLE` هي برامج `ECAD` مش شرائح متحكمات، وتصدير `Gerber` هو الخطوة `3`.\n• الاختيار (C): `JLCPCB` و `PCBWay` و `OSH Park` هي مصانع `PCB` في الخطوة `4` مش شرائح متحكمات.\n• الاختيار (D): `BOM` و `CPL` و `Centroid` هي ملفات تجميع `PCBA` مش متحكمات دقيقة.'
      }
    },
    {
      num: 11,
      type: 'mcq',
      questionEn:
        'Which ECAD software option mentioned in Lecture 3 is described as an industry standard that is especially great for integrating with 3D mechanical enclosures?',
      options: {
        A: 'KiCad',
        B: 'EasyEDA',
        C: 'Autodesk Fusion 360 / EAGLE',
        D: 'Arduino IDE'
      },
      answer: 'C',
      hintAr: {
        questionExplain:
          'السؤال بيسأل عن واحد من برامج التصميم الإلكتروني بمساعدة الحاسوب `ECAD` الثلاثة المذكورة في المحاضرة، وتحديداً البرنامج اللي بيتوصف إنه معيار صناعي وممتاز في الدمج مع الأغلفة الميكانيكية ثلاثية الأبعاد `3D mechanical enclosures`.',
        conceptClue:
          'المحاضرة ذكرت `3` برامج `ECAD`: واحد مجاني ومفتوح المصدر (`open-source`)، وواحد مجاني على الويب ومربوط بمصنع `JLCPCB`، والتالت من شركة شهيرة في التصميم الهندسي والميكانيكي ثلاثي الأبعاد.',
        watchOut:
          'ما تخلطش بين برامج تصميم الدوائر الإلكترونية `ECAD` وبين بيئة كتابة الكود `Arduino IDE`!'
      },
      whyEn:
        'Autodesk Fusion 360 / EAGLE is described as an industry standard ECAD tool that is great for integrating PCB designs with 3D mechanical enclosures.',
      explanationAr: {
        questionExplain:
          'السؤال بيقارن بين أدوات `ECAD` الثلاثة المذكورة في الشريحة `11` (`Step 2: Draw the Schematic`).',
        summary:
          'الاختيار الصحيح هو (C): برنامج `Autodesk Fusion 360 / EAGLE` موصوف في المحاضرة كمعيار صناعي (`industry standard`) وممتاز للدمج مع الأغلفة الميكانيكية ثلاثية الأبعاد (`3D mechanical enclosures`).',
        details: [
          '`KiCad`: مجاني ومفتوح المصدر وعالي القدرة (`Free, open-source, highly capable`).',
          '`EasyEDA`: مجاني ويعمل على الويب (`web-based`) ومربوط مباشرة بمنظومة تصنيع `JLCPCB`.',
          '`Autodesk Fusion 360 / EAGLE`: معيار صناعي ومثالي لدمج البوردة مع العلب والهياكل الميكانيكية ثلاثية الأبعاد (`3D mechanical enclosures`).'
        ],
        whyOthersWrong:
          '• الاختيار (A): `KiCad` مميز بأنه مجاني ومفتوح المصدر (`free, open-source`)، مش البرنامج الموصوف تحديداً بالدمج مع الأغلفة الميكانيكية ثلاثية الأبعاد كمعيار صناعي.\n• الاختيار (B): `EasyEDA` مميز بأنه مجاني على الويب ومربوط بمصنع `JLCPCB`.\n• الاختيار (D): `Arduino IDE` هو برنامج كتابة وحرق الكود (الخطوة `5`) وليس أداة `ECAD` لتصميم الـ `PCB`.'
      }
    },
    {
      num: 12,
      type: 'mcq',
      questionEn:
        'In KiCad, what is the key distinction between the Schematic Editor and the PCB Layout Editor?',
      options: {
        A: 'The Schematic Editor exports Gerber files, while the PCB Layout Editor writes C++ firmware',
        B: 'The Schematic Editor arranges 3D physical footprints, while the PCB Layout Editor draws abstract symbols without physical dimensions',
        C: 'Both editors do the exact same job and are only separated for color theming',
        D: 'The Schematic Editor creates the logical blueprint using component symbols and digital wires, while the PCB Layout Editor arranges physical component shapes on a board canvas and draws real copper traces'
      },
      answer: 'D',
      hintAr: {
        questionExplain:
          'السؤال بيطلب التمييز الدقيق بين المحررين الأساسيين داخل `KiCad`: محرر المخطط المنطقي `Schematic Editor` ومحرر تخطيط اللوحة الفعلي `PCB Layout Editor`.',
        conceptClue:
          'فرّق بين الجانب المنطقي `logical map` (مين متوصل بمين برموز وأسلاك رقمية من غير ما تشغل بالك بالمكان الفعلي على البوردة) وبين الجانب الفيزيائي الإبداعي `physical phase` (ترتيب الأشكال الحقيقية للمكونات ورسم المسارات النحاسية الفعلية اللي اسمها `traces`).',
        watchOut:
          'انتبه للاختيار اللي عاكس دور المحررين وحاطط الأبعاد الفيزيائية في الـ `Schematic` والرموز المجردة في الـ `PCB Layout`!'
      },
      whyEn:
        'The Schematic Editor builds the logical circuit map using symbols and virtual/digital wires without worrying about physical layout, whereas the PCB Layout Editor arranges real physical component shapes on a 3D board canvas and draws real copper traces.',
      explanationAr: {
        questionExplain:
          'السؤال بيغطي الشرائح `11` و `12` اللي بتشرح دور `KiCad` والفرق بين `The Schematic Editor` و `The PCB Layout Editor`.',
        summary:
          'الاختيار الصحيح هو (D): محرر الـ `Schematic Editor` يُستخدم لبناء الخريطة المنطقية برموز المكونات والأسلاك الرقمية، بينما محرر الـ `PCB Layout Editor` يُستخدم لترتيب الأشكال الفيزيائية الحقيقية للمكونات على لوحة ثلاثية الأبعاد ورسم المسارات النحاسية الفعلية (`traces`).',
        details: [
          'في `Schematic Editor`: بنبحث في المكتبة عن رموز المكونات (`symbols`) ونوصل أرجلها بأسلاك افتراضية/رقمية (`virtual / digital wires`) بدون القلق بشأن التوزيع الفيزيائي.',
          'في `PCB Layout Editor`: `KiCad` بيستورد المخطط إلى مساحة عمل ثلاثية الأبعاد (`3D board canvas`) عشان ترتب الأشكال الفيزيائية للمكونات وترسم مسارات النحاس الحقيقية (`traces`).'
        ],
        whyOthersWrong:
          '• الاختيار (A): `PCB Layout Editor` لا يكتب كود `C++`، وملفات `Gerber` بتتصدّر من تخطيط الـ `PCB` مش من الـ `Schematic`.\n• الاختيار (B): يعكس وظيفة المحررين تماماً!\n• الاختيار (C): المحرران مختلفان جوهرياً: أحدهما منطقي (`logical`) والآخر فيزيائي (`physical`).'
      }
    },
    {
      num: 13,
      type: 'mcq',
      questionEn:
        'What is the purpose of running DRC (Design Rule Check) and ERC (Electrical Rules Check) in Step 3 before exporting files for manufacturing?',
      options: {
        A: 'To automatically detect errors such as disconnected pins, short circuits, missing power connections, overlapping wires, and traces that are too close together',
        B: 'To automatically upload compiled .hex code into the microcontroller chip',
        C: 'To calculate the retail selling price of 1,000 commercial units',
        D: 'To physically drill holes into a plastic breadboard'
      },
      answer: 'A',
      hintAr: {
        questionExplain:
          'السؤال بيسأل عن وظيفة أدوات الفحص المدمجة في برامج تصميم الـ `PCB` في الخطوة `3`: فحص قواعد التصميم `DRC` وفحص القواعد الكهربائية `ERC`.',
        conceptClue:
          'قبل ما تبعت تصميمك للمصنع وتدفع فلوس تصنيع، البرنامج بيعمل مراجعة أوتوماتيكية عشان يكشف أي أخطاء توصيل أو تلامس أو مسارات نحاس قريبة زيادة عن اللزوم ممكن تعمل قفلة.',
        watchOut:
          'افتكر إن `DRC` و `ERC` أدوات تحقق وفحص هندسي على الكمبيوتر قبل التصدير، مش أدوات برمجة ولا تسعير ولا ثقب فعلي.'
      },
      whyEn:
        'DRC and ERC automatically verify the circuit and PCB layout to catch disconnected pins, short circuits, missing power/connections, overlapping wires, and traces spaced too closely.',
      explanationAr: {
        questionExplain:
          'السؤال بيغطي الشريحة `13` (`Step 3: Run DRC and Export Gerber Files`).',
        summary:
          'الاختيار الصحيح هو (A): أدوات `DRC` و `ERC` بتكشف تلقائياً أخطاء مثل الأرجل غير الموصلة (`disconnected pins`)، والقفلات (`short circuits`)، وتوصيلات الطاقة المفقودة (`missing power connections`)، والأسلاك المتداخلة (`overlapping wires`)، والمسارات القريبة جداً من بعضها (`traces too close together`).',
        details: [
          'فحص القواعد الكهربائية `ERC (Electrical Rules Check)` بيتأكد من صحة التوصيلات المنطقية زي غياب مصدر الطاقة أو رجل مفتوحة.',
          'فحص قواعد التصميم `DRC (Design Rule Check)` في `KiCad` بيتأكد من القيود الفيزيائية زي تداخل المسارات أو المسافات الضيقة بين الـ `traces`.',
          'القاعدة الذهبية في الشريحة `13`: لا تصدّر ملفات التصنيع إلا بعد نجاح `DRC` بصفر أخطاء (`zero errors`).'
        ],
        whyOthersWrong:
          '• الاختيار (B): رفع ملفات `.hex` وحرق الكود بيتم في الخطوة `5` مش عن طريق `DRC/ERC`.\n• الاختيار (C): `DRC/ERC` أدوات فحص هندسي كهربائي وميكانيكي وليست أداة تسعير تجاري.\n• الاختيار (D): الـ `Breadboard` لا تُثقب بأدوات `DRC`.'
      }
    },
    {
      num: 14,
      type: 'mcq',
      questionEn:
        'Once DRC passes with zero errors, you export a zipped folder of Gerber and Drill files. What data do Gerber files contain?',
      options: {
        A: 'The C++ source code, Arduino IDE libraries, and serial monitor logs',
        B: 'Standard manufacturing data for individual copper layers, solder masks, silkscreens, and drill locations',
        C: 'Only a 2D photograph of the breadboard prototype for marketing brochures',
        D: 'A spreadsheet listing employee names and shipping addresses'
      },
      answer: 'B',
      hintAr: {
        questionExplain:
          'السؤال بيسأل عن محتوى ملفات `Gerber` اللي بنصدّرها في مجلد مضغوط (`zipped folder`) مع ملفات الثقب `Drill files` كصيغة عالمية بتقراها ماكينات التصنيع.',
        conceptClue:
          'فكّر إيه الطبقات والمعلومات اللي ماكينة مصنع الـ `PCB` محتاجاها عشان تصنع اللوحة الفيزيائية بدقة: النحاس، الطبقة العازلة الخضراء اللي بتحمي النحاس، الكتابة والرموز البيضاء المطبوعة، وأماكن الثقوب.',
        watchOut:
          'ملفات `Gerber` خاصة بتصنيع اللوحة المادية نفسها (الـ `bare PCB`)، مالهاش علاقة بكود الأردوينو ولا بصور تسويقية!'
      },
      whyEn:
        'Gerber files are the universal manufacturing format containing layer-by-layer data for copper layers, solder masks, silkscreens, and drill locations.',
      explanationAr: {
        questionExplain:
          'السؤال بيختبر تعريف ومحتوى ملفات `Gerber` المذكور نصاً في الشريحة `13`.',
        summary:
          'الاختيار الصحيح هو (B): ملفات `Gerber` هي الصيغة العالمية القياسية التي تقرأها ماكينات التصنيع وتحتوي على بيانات طبقات النحاس المنفصلة (`individual copper layers`)، وأقنعة اللحام (`solder masks`)، والطباعة الحريرية (`silkscreens`)، ومواقع الثقوب (`drill locations`).',
        details: [
          'يتم تصديرها على هيئة مجلد مضغوط يحتوي على ملفات `Gerber` وملفات الثقب `Drill files` بعد اجتياز `DRC` بصفر أخطاء.',
          '`Copper layers`: تحدد مسارات النحاس الفعلية (`traces`) والوسادات (`pads`).',
          '`Solder masks`: الطبقة العازلة (غالباً خضراء) اللي بتغطي النحاس وتسيب بس نقاط اللحام مكشوفة.',
          '`Silkscreens`: النصوص والأرقام وعلامات المكونات المطبوعة على سطح اللوحة، و `Drill locations`: إحداثيات وأقطار كل الثقوب.'
        ],
        whyOthersWrong:
          '• الاختيار (A): كود `C++` ومكتبات `Arduino IDE` لا تُخزّن داخل ملفات `Gerber`.\n• الاختيار (C): ماكينات تصنيع الـ `PCB` لا تقرأ صوراً عادية للـ `Breadboard`.\n• الاختيار (D): بيانات الموظفين والشحن ليست جزءاً من ملفات التصنيع الهندسية.'
      }
    },
    {
      num: 15,
      type: 'mcq',
      questionEn:
        'In Step 4 (Manufacturing), if you upload your Gerber files to a fabrication house (such as JLCPCB, PCBWay, or OSH Park) and choose DIY Assembly, what do you receive and how do you assemble it?',
      options: {
        A: 'You receive fully assembled boards with pre-flashed firmware ready to sell',
        B: 'You receive a plastic breadboard and jumper wires to plug in by hand',
        C: 'You order bare PCBs and solder the components yourself using a soldering iron, hot air station, or a reflow oven',
        D: 'You send only a BOM file and the factory sends back un-drilled copper sheets'
      },
      answer: 'C',
      hintAr: {
        questionExplain:
          'السؤال بيسأل عن استراتيجية التجميع اليدوي بنفسك `DIY Assembly` ضمن خطوة التصنيع `Step 4` بعد رفع ملفات `Gerber` لمصانع زي `JLCPCB` أو `PCBWay` أو `OSH Park`.',
        conceptClue:
          'كلمة `DIY` معناها `Do It Yourself` — يعني المصنع بيعمل لك اللوحة الفاضية فقط، وإنت بتستخدم أدوات لحام محددة (ذكروا تلات أدوات في الشريحة `14`) عشان تركّب المكونات عليها بنفسك.',
        watchOut:
          'ما تخلطش بين `DIY Assembly` وبين خدمة التجميع الآلي في المصنع `PCBA`!'
      },
      whyEn:
        'In DIY Assembly, you order bare PCBs from the fabrication house and solder the electronic components yourself using a soldering iron, hot air station, or reflow oven.',
      explanationAr: {
        questionExplain:
          'السؤال بيختبر استراتيجية `DIY Assembly` وأمثلة مصانع الـ `PCB` في الشرائح `14` و `15`.',
        summary:
          'الاختيار الصحيح هو (C): في `DIY Assembly` بتطلب لوحات فارغة (`bare PCBs`) من مصنع مثل `JLCPCB` أو `PCBWay` أو `OSH Park`، ثم تلحم المكونات بنفسك باستخدام كاوية لحام (`soldering iron`) أو محطة هواء ساخن (`hot air station`) أو فرن إعادة صهر (`reflow oven`).',
        details: [
          'أشهر مصانع النماذج الأولية المذكورة في المحاضرة: `JLCPCB` و `PCBWay` و `OSH Park`.',
          'في `DIY Assembly` بيكفي ترفع ملفات `Gerber` لتصنيع البوردة الفاضية (`bare PCB`) وتتكفل إنت باللحام في المعمل أو الورشة.',
          'أدوات اللحام المذكورة للـ `DIY Assembly`: `soldering iron` (للمكونات العادية)، `hot air station`، أو `reflow oven` (مفيد خصوصاً للمكونات السطحية الدقيقة).'
        ],
        whyOthersWrong:
          '• الاختيار (A): استلام لوحات مجمّعة بالكامل ومبرمجة هو مزيج من `PCBA` و `Pre-Programmed Chips` مش `DIY Assembly`.\n• الاختيار (B): المصنع بيصنّع `bare PCBs` مش `plastic breadboard`.\n• الاختيار (D): ملف الـ `BOM` لوحده لا يصنع بوردة (المصنع يحتاج `Gerber`) ولا يرسل ألواح نحاس غير مثقبة.'
      }
    },
    {
      num: 16,
      type: 'mcq',
      questionEn:
        'When selecting PCBA (Assembly Service) in Step 4 so the manufacturer’s automated machines solder the components for you, which two additional files must you provide alongside your Gerber files?',
      options: {
        A: 'An Arduino .ino sketch and a .mp4 demo video',
        B: 'A DRC error log and a 3D plastic enclosure STL file',
        C: 'A schematic PDF and a breadboard photograph',
        D: 'A Bill of Materials (BOM) and a Component Placement File (CPL / Centroid file)'
      },
      answer: 'D',
      hintAr: {
        questionExplain:
          'السؤال بيسأل عن الملفين الإضافيين اللي لازم تسلمهم لمصنع التجميع الآلي `PCBA (Assembly Service)` عشان ماكينات التجميع (`pick-and-place`) تقدر تلحم المكونات أوتوماتيكياً على اللوحة.',
        conceptClue:
          'فكّر روبوت المصنع محتاج يعرف حاجتين أساسيتين فوق شكل اللوحة: (1) قائمة بكل المكونات المطلوبة وأرقامها وكمياتها، و(2) ملف إحداثيات وزوايا وضع كل مكون على البوردة.',
        watchOut:
          'ركز على الاختصارين القياسيين لقائمة المواد وملف مواضع وإحداثيات المكونات، وما تتلخبطش بينهم وبين ملفات الكود المترجم أو ملفات فحص الأخطاء!'
      },
      whyEn:
        'PCBA requires a Bill of Materials (BOM) listing all parts and a Component Placement File (CPL / Centroid file) giving exact X-Y coordinates and orientations for automated soldering machines.',
      explanationAr: {
        questionExplain:
          'السؤال بيختبر متطلبات خدمة التجميع المصنعي الآلي `PCBA` المذكورة في الشرائح `14` و `15`.',
        summary:
          'الاختيار الصحيح هو (D): خدمة `PCBA` تتطلب تزويد المصنع بقائمة المواد `Bill of Materials (BOM)` وملف مواضع المكونات `Component Placement File (CPL / Centroid file)` لكي تقوم الماكينات الآلية بتركيب ولحام القطع.',
        details: [
          'ملف `BOM (Bill of Materials)`: يحدد بالضبط كل قطعة إلكترونية (قيمتها، نوعها، رقمها التسلسلي لدى المورد، وكميتها).',
          'ملف `CPL / Centroid file`: يحدد إحداثيات `X, Y` وزاوية الدوران (`rotation`) والوجه (أمامي/خلفي) لكل مكون عشان روبوت الـ `pick-and-place` يحطه في مكانه الصحيح.',
          'بالمقارنة، ملفات `Gerber` وحدها بتكفي بس لتصنيع اللوحة الفاضية (`bare PCB`) لكن مش للتجميع الآلي (`PCBA`).'
        ],
        whyOthersWrong:
          '• الاختيار (A): ملف `.ino` خاص بالبرمجة مش بتحديد أماكن اللحام، وفيديو العرض غير مقروء لماكينات التجميع.\n• الاختيار (B): سجل `DRC` يجب أن يكون خالياً من الأخطاء قبل التصدير، وملف `STL` يخص الطباعة ثلاثية الأبعاد للأغلفة.\n• الاختيار (C): ملف `PDF` للمخطط وصورة للـ `Breadboard` لا تستطيع روبوتات المصنع قراءتهما لتحديد إحداثيات القطع.'
      }
    },
    {
      num: 17,
      type: 'mcq',
      questionEn:
        'In Step 5 (Flash your code), how do you write and upload code to a delivered custom PCB containing a bare microcontroller?',
      options: {
        A: 'You still write code in the Arduino IDE using the same language, but use an external hardware link to bridge your computer to the bare chip because the custom PCB lacks a built-in USB port and programmer chip',
        B: 'You must rewrite the entire program in a brand-new language because changing the board shape changes the programming language',
        C: 'You plug a standard USB cable directly into any LED pin on the custom PCB',
        D: 'Custom PCBs cannot run Arduino code and can only be configured mechanically with switches'
      },
      answer: 'A',
      hintAr: {
        questionExplain:
          'السؤال بيسأل عن كيفية كتابة ورفع الكود على الـ `Custom PCB` بعد استلامها في الخطوة الخامسة `Step 5`، وإيه الفرق الحقيقي بينها وبين بوردة `Arduino Uno`.',
        conceptClue:
          'افتكر قاعدتين مهمين في الشريحة `17`: أولاً هل لغة البرمجة أو الـ `IDE` بيتغيروا لمجرد إن شكل البوردة اتغير؟ ثانياً بما إننا شيلنا بوردة الأردوينو الضخمة، إيه الجزء الفيزيائي اللي مبقاش موجود على البوردة المخصصة ومحتاج بديل خارجي؟',
        watchOut:
          'انتبه لفكرة إن البوردة الجديدة محتاجة لغة برمجة جديدة؛ المحاضرة أكدت إن الفرق الأساسي هو التوصيل الفيزيائي `physical connection` مش اللغة!'
      },
      whyEn:
        'You still write and manage code in the Arduino IDE (the language does not change), but since a custom PCB lacks the built-in USB port and programmer chip of an Arduino Uno, you use an external hardware link to flash the bare chip.',
      explanationAr: {
        questionExplain:
          'السؤال بيغطي تفاصيل الشريحة `17` (`Step 5: Flash your code`).',
        summary:
          'الاختيار الصحيح هو (A): بتستمر في كتابة وإدارة الكود بنفس الطريقة واللغة داخل `Arduino IDE`، لكن الفرق الأساسي هو التوصيل الفيزيائي؛ لأن الـ `Custom PCB` لا تحتوي على منفذ `USB` مدمج وشريحة مبرمج مثل `Arduino Uno`، فتستخدم وصلة هاردوير خارجية (`external hardware link`) للربط بين الكمبيوتر والشريحة الخام.',
        details: [
          'لغة البرمجة لا تتغير لمجرد إن شكل البوردة اتغير، طالما الشريحة هي نفسها (مثل `ATmega328P`).',
          'بوردة الـ `Arduino Uno` الضخمة فيها دائرة مبرمج ومنفذ `USB` مدمج، ولما جردنا التصميم على `Custom PCB` شيلناهم عشان نوفر حجم وتكلفة.',
          'لذلك نحتاج `external hardware link` (مبرمج خارجي) لتوصيل الكمبيوتر بالـ `bare microcontroller chip` وحرق الكود.'
        ],
        whyOthersWrong:
          '• الاختيار (B): الشريحة `17` تؤكد نصاً إن لغة البرمجة لا تتغير بسبب تغير شكل اللوحة.\n• الاختيار (C): توصيل كابل `USB` بأرجل `LED` مستحيل ولا يبرمج الشريحة.\n• الاختيار (D): الـ `Custom PCB` المبنية على `ATmega328P` تشغّل كود الأردوينو بشكل طبيعي تماماً.'
      }
    },
    {
      num: 18,
      type: 'mcq',
      questionEn:
        'For a large production run of 1,000 custom PCBs, what is the best code-flashing method described in Lecture 3, and which compiled file format do you upload to the supplier or assembly factory?',
      options: {
        A: 'Manually plugging in and flashing each of the 1,000 boards by hand using raw .txt notes',
        B: 'Ordering Pre-Programmed Chips by uploading your compiled .hex or .bin file so automated high-speed machines flash the bare chips before robots solder them onto the PCBs',
        C: 'Sending Gerber files to the Arduino IDE so it flashes boards over Wi-Fi',
        D: 'Shipping a plastic breadboard to the factory so workers copy the blink pattern by eye'
      },
      answer: 'B',
      hintAr: {
        questionExplain:
          'السؤال بيسأل عن أفضل طريقة لحرق الكود لما يكون عندك دفعة إنتاج كبيرة من `1,000` لوحة `PCB`، وإيه صيغة ملف الكود المترجم `compiled file` اللي بترفعه للمصنع أو المورد.',
        conceptClue:
          'البرمجة اليدوية لـ `1,000` بوردة بطيئة جداً وعرضة للخطأ البشري؛ الحل الأمثل في الشريحة `18` هو شراء الشرائح وهي متبرمجة جاهزة قبل ما الروبوتات تلحمها على البوردة، باستخدام ملف الكود الثنائي أو الست عشري المترجم.',
        watchOut:
          'تأكد من حفظ امتدادي ملف الكود المترجم المذكورين في المحاضرة وتوقيت حرق الكود بالنسبة للحام الشرائح على الـ `PCB`!'
      },
      whyEn:
        'The best method for 1,000 units is ordering Pre-Programmed Chips: you upload your compiled .hex or .bin file to the supplier/factory, high-speed automated machines flash all 1,000 bare chips in minutes, and robots solder them onto the PCBs so boards work right out of the box.',
      explanationAr: {
        questionExplain:
          'السؤال بيغطي الشرائح `17` و `18` (`Pre-Programmed Chips — The Best Method for 1,000 Units`).',
        summary:
          'الاختيار الصحيح هو (B): أفضل طريقة لـ `1,000` وحدة هي `Pre-Programmed Chips`، حيث ترفع ملف الكود المترجم بصيغة `.hex` أو `.bin` للمورد أو مصنع التجميع، فتقوم ماكينات برمجة آلية فائقة السرعة بحرق الكود على الشرائح الخام خلال دقائق قبل أن تلحمها الروبوتات على اللوحات.',
        details: [
          'برمجة `1,000` لوحة يدوياً واحدة بواحدة بطيئة جداً (`incredibly slow`) وعرضة للأخطاء البشرية (`prone to human error`).',
          'بمجرد خروج اللوحات من خط التجميع (`assembly line`) بالشرائح المبرمجة مسبقاً، بتكون جاهزة `100%` للعمل مباشرة فور فتح العلبة (`ready to work right out of the box`).'
        ],
        whyOthersWrong:
          '• الاختيار (A): المحاضرة تحذر صراحة من البرمجة اليدوية لـ `1,000` لوحة، والملفات النصية `.txt` ليست كوداً مترجماً.\n• الاختيار (C): ملفات `Gerber` لتصنيع اللوحة النحاسية وليست لبرمجة الشريحة عبر `Wi-Fi`.\n• الاختيار (D): فكرة غير واقعية تماماً ولا علاقة لها بتصنيع الإلكترونيات.'
      }
    },
    {
      num: 19,
      type: 'mcq',
      questionEn:
        'What is the exact sequence of the 5-Step Roadmap presented in Lecture 3 for moving a project from a breadboard prototype to a working custom PCB?',
      options: {
        A: '1. Flash your code → 2. Manufacturing → 3. Draw the Schematic → 4. Run DRC → 5. Optimize Breadboard',
        B: '1. Draw the Schematic → 2. Optimize Breadboard → 3. Manufacturing → 4. Run DRC & Export Gerber → 5. Flash your code',
        C: '1. Optimize the Breadboard Circuit → 2. Draw the Schematic (& PCB Layout) → 3. Run DRC and Export Gerber Files → 4. Manufacturing → 5. Flash your code',
        D: '1. Optimize the Breadboard Circuit → 2. Export Gerber Files → 3. Manufacturing → 4. Draw the Schematic → 5. Run DRC'
      },
      answer: 'C',
      hintAr: {
        questionExplain:
          'السؤال بيختبر الترتيب الكامل للخطوات الخمسة في خارطة الطريق `The Step-by-Step Roadmap` اللي غطتها المحاضرة من الشريحة `10` حتى الشريحة `18`.',
        conceptClue:
          'اتبع المنطق الهندسي المتسلسل: الأول بتجرّد الدائرة على الـ `Breadboard` للشريحة الخام، وبعدين ترسم المخطط والـ `PCB` على برنامج `ECAD`، ثم تفحص الأخطاء وتصدّر ملفات المصنع، ثم تصنّع وتجمّع، وأخيراً تحرق الكود.',
        watchOut:
          'تأكد إن فحص `DRC` وتصدير `Gerber` يجوا **بعد** الرسم و**قبل** التصنيع، وإن تحسين دائرة الـ `Breadboard` هو دايماً الخطوة رقم `1`!'
      },
      whyEn:
        'The 5-step roadmap is: Step 1 Optimize the Breadboard Circuit → Step 2 Draw the Schematic (and PCB Layout) → Step 3 Run DRC and Export Gerber Files → Step 4 Manufacturing → Step 5 Flash your code.',
      explanationAr: {
        questionExplain:
          'السؤال بيجمع الهيكل العام للنصف الثاني من المحاضرة (الشرائح `10` إلى `18`) للتأكد من حفظك لتسلسل خطوات التحول إلى `Custom PCB`.',
        summary:
          'الاختيار الصحيح هو (C): الترتيب الصحيح للخمس خطوات هو: `Step 1: Optimize the Breadboard Circuit` ← `Step 2: Draw the Schematic` ← `Step 3: Run DRC and Export Gerber Files` ← `Step 4: Manufacturing` ← `Step 5: Flash your code`.',
        details: [
          '`Step 1`: إزالة بوردة الأردوينو الضخمة وتشغيل الشريحة الخام مع الكريستالة والمكثفات ومقاومة الـ `Reset` على الـ `Breadboard`.',
          '`Step 2`: رسم الـ `Schematic` والـ `PCB Layout` باستخدام أداة `ECAD` مثل `KiCad` أو `EasyEDA` أو `Fusion 360 / EAGLE`.',
          '`Step 3`: تشغيل `DRC / ERC` حتى صفر أخطاء ثم تصدير ملفات `Gerber` و `Drill`.',
          '`Step 4`: إرسال الملفات لمصنع `PCB` واختيار `DIY Assembly` أو `PCBA`.',
          '`Step 5`: برمجة وحرق الكود (عبر وصلة خارجية للكميات الصغيرة أو `Pre-Programmed Chips` لـ `1,000` وحدة).'
        ],
        whyOthersWrong:
          '• الاختيار (A): يبدأ بحرق الكود والتصنيع قبل تصميم الدائرة أصلاً!\n• الاختيار (B): يضع `Draw the Schematic` قبل `Optimize Breadboard`، والأخطر إنه يضع `Manufacturing` قبل `Run DRC & Export Gerber`.\n• الاختيار (D): يصدّر `Gerber` ويصنّع قبل رسم الـ `Schematic` وفحص الـ `DRC` وده مستحيل.'
      }
    },
    {
      num: 20,
      type: 'tf',
      questionEn:
        'True or False: Building a soldered protoboard is a mandatory intermediate step toward final factory production when designing commercial products.',
      options: {
        T: 'True (صح)',
        F: 'False (غلط)'
      },
      answer: 'F',
      hintAr: {
        questionExplain:
          'العبارة بتقول إن بناء لوحة `Protoboard` ملحومة هو خطوة إجبارية لا غنى عنها في الطريق للإنتاج المصنعي النهائي للمنتجات التجارية.',
        conceptClue:
          'ارجع للشرائح `2` و `3`: هل الـ `Protoboard` بتُعتبر خطوة في طريق المصنع، ولا مهندسي المنتجات التجارية بيتخطوها؟',
        watchOut:
          'انتبه لكلمة `mandatory` (إجبارية)؛ وجودها في الرسم التوضيحي العام لا يعني إنها إجبارية لكل منتج تجاري!'
      },
      whyEn:
        'False — the lecture explicitly states that a protoboard is NOT a step toward final factory production, and commercial products almost always skip the protoboard step entirely, jumping straight from breadboard to custom PCB.',
      explanationAr: {
        questionExplain:
          'السؤال بيختبر فهمك للدور الحقيقي للـ `Protoboard` في دورة تطوير المنتجات التجارية (الشرائح `2` و `3`).',
        summary:
          'العبارة خاطئة (False — غلط): الـ `Protoboard` ليست خطوة نحو الإنتاج المصنعي النهائي (`not a step toward final factory production`)، بل يتم تخطيها تماماً غالباً في المنتجات التجارية.',
        details: [
          'الشريحة `2` تنص صراحة: عند تصميم منتجات تجارية (`commercial products`) ستتخطى خطوة الـ `Protoboard` تماماً تقريباً وتنتقل مباشرة من `Breadboard → Custom PCB`.',
          'الشريحة `3` تؤكد إن الـ `Protoboard` مثالية لمشروع فردي (`one-off project`) زي مشروع جامعة أو حساس منزلي، لكنها ليست خطوة نحو المصنع.'
        ],
        whyOthersWrong:
          'الاختيار (True — صح) خاطئ لأن الـ `Protoboard` يدوية التوصيل ولا تتحول لملفات تصنيع مصنعية، وبالتالي تُتخطى في الإنتاج التجاري.'
      }
    },
    {
      num: 21,
      type: 'tf',
      questionEn:
        'True or False: Each hole on a protoboard is surrounded by a tiny ring of copper (or lines of copper) called copper pads so that solder can stick to it and hold components firmly.',
      options: {
        T: 'True (صح)',
        F: 'False (غلط)'
      },
      answer: 'T',
      hintAr: {
        questionExplain:
          'العبارة بتوصف إحدى الميزات الأساسية الثلاثة للـ `Protoboard` وهي وجود حلقات نحاسية صغيرة `copper pads` حول كل فتحة عشان القصدير يلتصق بيها ويثبّت المكونات.',
        conceptClue:
          'اسأل نفسك: لو كانت اللوحة مجرد فايبرجلاس مثقب بدون معدن حول الفتحات، هل سلك اللحام المنصهر هيمسك فيه؟ راجع الخاصية التانية في الشريحة `6`.',
        watchOut:
          'تأكد هل وصف `tiny ring of copper (or lines of copper)` مطابق تماماً للـ `Protoboard` (أو الـ `perfboard` و `stripboard`).'
      },
      whyEn:
        'True — protoboards have copper pads (tiny rings or lines of copper) around each pre-drilled hole so solder adheres reliably and holds components firmly.',
      explanationAr: {
        questionExplain:
          'السؤال بيراجع خاصية `Copper Pads` من الشريحة `6` (`Key Features of Protoboard`).',
        summary:
          'العبارة صحيحة (True — صح): كل فتحة على الـ `Protoboard` محاطة بحلقة نحاس صغيرة (أو خطوط نحاس في الـ `stripboard`) تُسمى `Copper Pads` حتى يلتصق بها اللحام ويثبّت المكونات بإحكام.',
        details: [
          'القصدير المنصهر لا يلتصق بالبلاستيك أو الفايبرجلاس العازل؛ وجود الـ `Copper Pads` ضروري لعمل وصلة لحام قوية.',
          'بعض الأنواع (`perfboard`) فيها حلقات منفصلة حول كل ثقب، وأنواع أخرى (`stripboard`) فيها خطوط نحاسية متصلة.'
        ],
        whyOthersWrong:
          'الاختيار (False — غلط) خاطئ لأن وجود الـ `Copper Pads` هو بالضبط ثاني ميزة رئيسية مذكورة للـ `Protoboard` في الشريحة `6`.'
      }
    },
    {
      num: 22,
      type: 'tf',
      questionEn:
        'True or False: A soldering stand is used as a safety holder to prevent burning the desk, and it is paired with brass wool or a wet sponge to keep the soldering iron tip clean and shiny.',
      options: {
        T: 'True (صح)',
        F: 'False (غلط)'
      },
      answer: 'T',
      hintAr: {
        questionExplain:
          'العبارة بتوصف وظيفة حامل كاوية اللحام ومنظف السن `Soldering Stand & Tip Cleaner`، وإننا بنستخدم صوف نحاسي `brass wool` أو إسفنجة مبللة `wet sponge` لتنظيف السن.',
        conceptClue:
          'راجع الأداة الثالثة في الشريحة `7` وصورة الأدوات في الشريحة `8`: إيه اللي موجود في قاعدة الحامل مع السلك اللولبي المعدني؟',
        watchOut:
          'تأكد من المادتين المذكورتين للتنظيف (`brass wool` و `wet sponge`) وهل الاتنين فعلاً مذكورين في المحاضرة.'
      },
      whyEn:
        'True — the soldering stand holds the hot iron safely off the desk, and brass wool or a wet sponge is used to clean oxidation off the tip so it stays clean and shiny.',
      explanationAr: {
        questionExplain:
          'السؤال بيختبر تفاصيل الأداة الثالثة في الشريحة `7` (`Soldering Stand & Tip Cleaner`).',
        summary:
          'العبارة صحيحة (True — صح): حامل الكاوية يحفظ الكاوية الساخنة بأمان لعدم حرق المكتب، ويُقرن بصوف نحاسي (`brass wool`) أو إسفنجة مبللة (`wet sponge`) لإبقاء سن الكاوية نظيفاً ولامعاً.',
        details: [
          'السن النظيف واللامع بينقل الحرارة بكفاءة عالية لسلك اللحام وحلقة النحاس، وبيمنع تكوين لحامات باردة أو ضعيفة.',
          'الشريحة `8` عرضت صورة الحامل المعدني اللولبي وفي قاعدته الإسفنجة الصفراء المبللة.'
        ],
        whyOthersWrong:
          'الاختيار (False — غلط) خاطئ لأن الوصف مطابق حرفياً لما ورد في الشريحة `7` عن `Soldering Stand & Tip Cleaner`.'
      }
    },
    {
      num: 23,
      type: 'tf',
      questionEn:
        'True or False: Flush cutters (side cutters) should be used to snip off the long metal legs of resistors and LEDs BEFORE inserting and soldering them onto the protoboard.',
      options: {
        T: 'True (صح)',
        F: 'False (غلط)'
      },
      answer: 'F',
      hintAr: {
        questionExplain:
          'العبارة بتقترح استخدام القصافة الجانبية `Flush Cutters` لقص الأرجل الطويلة للمقاومات والـ `LEDs` **قبل** إدخالها ولحامها على اللوحة.',
        conceptClue:
          'فكّر عملياً في خطوات اللحام في الشريحة `7`: لو قصيت أرجل المقاومة قصيرة جداً قبل ما تدخلها في الفتحات وتلحمها، هتعرف تثبتها وتلحمها إزاي؟',
        watchOut:
          'التركة كلها في كلمة واحدة في الجملة (`BEFORE` vs `AFTER`) — اقرأ التوقيت بدقة!'
      },
      whyEn:
        'False — flush cutters are used to snip off the long excess metal legs AFTER the resistors and LEDs are soldered to the board, not before.',
      explanationAr: {
        questionExplain:
          'السؤال بيختبر دقة قراءتك لتوقيت استخدام `Flush Cutters` كما ورد في الشريحة `7`.',
        summary:
          'العبارة خاطئة (False — غلط): تُستخدم `Flush Cutters` لقص الأرجل المعدنية الطويلة للمقاومات والـ `LEDs` **بعد** (`after`) لحامها على اللوحة، وليس قبل ذلك.',
        details: [
          'قبل اللحام بتحتاج الأرجل الطويلة لتمريرها في الثقوب وثنيها قليلاً لتثبيت المكون في مكانه أثناء اللحام.',
          'بعد إتمام اللحام وتبريده، بتقص الجزء الزائد البارز باستخدام `Flush Cutters`.'
        ],
        whyOthersWrong:
          'الاختيار (True — صح) خاطئ لأن الشريحة `7` تنص صراحة على قص الأرجل `after they are soldered to the board`.'
      }
    },
    {
      num: 24,
      type: 'tf',
      questionEn:
        'True or False: When running a standalone ATmega328P on a breadboard in Step 1, you pair it with a 16 MHz crystal oscillator, two 22 pF capacitors, a 10 kΩ reset resistor, and supply 5V directly to its power pins.',
      options: {
        T: 'True (صح)',
        F: 'False (غلط)'
      },
      answer: 'T',
      hintAr: {
        questionExplain:
          'العبارة بتراجع القيم الرقمية الدقيقة للدائرة المجردة لشريحة `ATmega328P` في الخطوة الأولى `Step 1`: كريستالة `16 MHz`، مكثفين `22 pF`، مقاومة `Reset` بقيمة `10 kΩ`، وتغذية `5V`.',
        conceptClue:
          'راجع كل رقم ووحدة قياس على حدة (`16 MHz`، `two 22 pF`، `10 kΩ`، `5V`) وقارنها بالشريحة `10`.',
        watchOut:
          'تأكد إن مفيش وحدة قياس متبدلة (مثلاً `µF` بدل `pF` أو `100 kΩ` بدل `10 kΩ` أو `3.3V` بدل `5V`).'
      },
      whyEn:
        'True — Step 1 specifies moving the raw ATmega328P chip onto a breadboard with a 16 MHz crystal oscillator, two 22 pF capacitors, a 10 kΩ reset resistor, LED + current-limiting resistor, and direct 5V power.',
      explanationAr: {
        questionExplain:
          'السؤال بيختبر حفظك الدقيق لقيم مكونات الدائرة الأساسية للـ `ATmega328P` المستقل (الشريحة `10`).',
        summary:
          'العبارة صحيحة (True — صح): جميع القيم والوحدات المذكورة (`16 MHz`، مكثفين `22 pF`، مقاومة `10 kΩ` للـ `Reset`، وجهد `5V` مباشر) مطابقة تماماً لما ورد في `Step 1`.',
        details: [
          'دائرة التوقيت تتكون من `16 MHz crystal oscillator` مع مكثفين قيمتهما `22 pF`.',
          'دائرة منع إعادة التشغيل العشوائي تستخدم مقاومة `10 kΩ reset resistor`.',
          'أرجل الطاقة للشريحة تتغذى مباشرة بجهد `5V` بدل دائرة منظم الجهد الضخمة على بوردة `Arduino Uno`.'
        ],
        whyOthersWrong:
          'الاختيار (False — غلط) خاطئ لأن كل رقم ومكون في العبارة يطابق الشريحة `10` حرفياً.'
      }
    },
    {
      num: 25,
      type: 'tf',
      questionEn:
        'True or False: The primary purpose of a circuit schematic is to arrange the exact physical positions and 3D board layout of electronic components.',
      options: {
        T: 'True (صح)',
        F: 'False (غلط)'
      },
      answer: 'F',
      hintAr: {
        questionExplain:
          'العبارة بتقول إن الغرض الأساسي من المخطط `circuit schematic` هو ترتيب المواقع الفيزيائية الدقيقة والتوزيع ثلاثي الأبعاد للمكونات على اللوحة.',
        conceptClue:
          'راجع تعريف الـ `Schematic` في الشرائح `11` و `12`: هل الـ `Schematic` بيهتم بالتوصيل المنطقي `logical connections` ولا بالتوزيع الفيزيائي `physical layout`؟',
        watchOut:
          'فرّق بدقة بين ما يتم في `Schematic Editor` وما يتم في `PCB Layout Editor`!'
      },
      whyEn:
        'False — a schematic is the logical blueprint showing how components connect without worrying about their physical layout; physical arrangement on a 3D board canvas is done in the PCB Layout Editor.',
      explanationAr: {
        questionExplain:
          'السؤال بيختبر التمييز بين مرحلة الـ `Schematic` ومرحلة الـ `PCB Layout` (الشرائح `11` و `12`).',
        summary:
          'العبارة خاطئة (False — غلط): الـ `Schematic` هو المخطط المنطقي (`blueprint`) الذي يوضح كيف تتصل المكونات منطقياً **دون القلق بشأن التوزيع الفيزيائي** (`without worrying about their physical layout`).',
        details: [
          'ترتيب الأشكال الفيزيائية للمكونات على مساحة عمل ثلاثية الأبعاد ورسم مسارات النحاس (`traces`) يتم في مرحلة `PCB Layout Editor` وليس في الـ `Schematic Editor`.',
          'الـ `Schematic` يهتم فقط بالرموز (`symbols`) والوصلات الرقمية (`virtual / digital wires`).'
        ],
        whyOthersWrong:
          'الاختيار (True — صح) خاطئ لأنه ينسب وظيفة الـ `PCB Layout Editor` إلى الـ `Schematic`.'
      }
    },
    {
      num: 26,
      type: 'tf',
      questionEn:
        'True or False: EasyEDA is a free, web-based ECAD tool that is directly tied to the JLCPCB manufacturing ecosystem.',
      options: {
        T: 'True (صح)',
        F: 'False (غلط)'
      },
      answer: 'T',
      hintAr: {
        questionExplain:
          'العبارة بتوصف أداة `EasyEDA` بإنها أداة `ECAD` مجانية بتشتغل على المتصفح (`web-based`) ومربوطة مباشرة بمنظومة تصنيع `JLCPCB`.',
        conceptClue:
          'راجع مقارنة أدوات `ECAD` الثلاثة في الشريحة `11` (`KiCad` و `EasyEDA` و `Autodesk Fusion 360 / EAGLE`).',
        watchOut:
          'تأكد من ربط كل أداة بميزتها الصحيحة (مثلاً `KiCad` مفتوح المصدر للكمبيوتر، و `EasyEDA` على الويب ومرتبط بأي مصنع؟).'
      },
      whyEn:
        'True — Slide 11 explicitly describes EasyEDA as free, web-based, and directly tied to the JLCPCB manufacturing ecosystem.',
      explanationAr: {
        questionExplain:
          'السؤال بيختبر خصائص أدوات الـ `ECAD` في الشريحة `11`.',
        summary:
          'العبارة صحيحة (True — صح): `EasyEDA` فعلاً أداة `ECAD` مجانية تعمل عبر الويب (`web-based`) ومرتبطة مباشرة بمنظومة تصنيع `JLCPCB`.',
        details: [
          'ده بيسهّل اختيار مكونات متوفرة فعلاً في مخازن `JLCPCB` وإرسال التصميم للتصنيع والتجميع (`PCBA`) بخطوات سريعة.',
          'بالمقارنة: `KiCad` مجاني ومفتوح المصدر (`open-source`)، و `Fusion 360 / EAGLE` معيار صناعي للدمج مع الأغلفة ثلاثية الأبعاد.'
        ],
        whyOthersWrong:
          'الاختيار (False — غلط) خاطئ لأن هذا الوصف منقول نصاً من الشريحة `11`.'
      }
    },
    {
      num: 27,
      type: 'tf',
      questionEn:
        'True or False: You should export your Gerber files before running DRC/ERC so that the PCB factory’s machines can automatically repair overlapping wires and disconnected pins.',
      options: {
        T: 'True (صح)',
        F: 'False (غلط)'
      },
      answer: 'F',
      hintAr: {
        questionExplain:
          'العبارة بتقول إنك المفروض تصدّر ملفات `Gerber` الأول قبل تشغيل `DRC/ERC` عشان ماكينات المصنع تصلح أوتوماتيكياً الأسلاك المتداخلة والأرجل المفصولة.',
        conceptClue:
          'فكّر في قاعدة الشريحة `13`: إمتى بالظبط مسموح لك تصدّر ملفات `Gerber`؟ وهل ماكينة التصنيع بتصلح أخطاء دائرتك ولا بتنفذ اللي في الملف حرفياً؟',
        watchOut:
          'ماكينة المصنع بتنفذ ملفات `Gerber` بحذافيرها — لو فيها `short circuit` أو رجل مفصولة هتتصنّع لك بوردة بايظة!'
      },
      whyEn:
        'False — you must run DRC/ERC first and export Gerber and Drill files only once DRC passes with zero errors; factory machines do not fix circuit design errors.',
      explanationAr: {
        questionExplain:
          'السؤال بيختبر الترتيب الإلزامي لخطوة التحقق والتصدير في الشريحة `13`.',
        summary:
          'العبارة خاطئة (False — غلط): يجب تشغيل `DRC / ERC` أولاً وإصلاح كل الأخطاء، ولا يتم تصدير ملفات `Gerber` و `Drill` إلا بعد نجاح الـ `DRC` بصفر أخطاء (`zero errors`).',
        details: [
          'ماكينات التصنيع تقرأ ملفات `Gerber` وتنفذها حرفياً كما هي؛ أي تلامس أو قطع في التصميم هيطلع في البوردة الحقيقية ويكلفك إعادة تصنيع.',
          'أداة `DRC` في `KiCad` وُجدت خصيصاً لاكتشاف تداخل المسارات وتقاربها الزائد والتوصيلات المفقودة قبل التصدير.'
        ],
        whyOthersWrong:
          'الاختيار (True — صح) خاطئ لأن التصدير يتم **بعد** اجتياز `DRC` بصفر أخطاء وليس قبله، والمصنع لا يصلح أخطاء التصميم المنطقية.'
      }
    },
    {
      num: 28,
      type: 'tf',
      questionEn:
        'True or False: In a PCBA (Assembly Service) workflow, the customer receives bare PCBs and must solder every component manually using a soldering iron or hot air station.',
      options: {
        T: 'True (صح)',
        F: 'False (غلط)'
      },
      answer: 'F',
      hintAr: {
        questionExplain:
          'العبارة بتقول إن في خدمة `PCBA` العميل بيستلم لوحات فارغة `bare PCBs` وبيلحم المكونات بنفسه بالكاوية أو محطة الهواء الساخن.',
        conceptClue:
          'قارن بين المصطلحين في الشريحة `14`: `DIY Assembly` مقابل `PCBA (Assembly Service)` — مين فيهم اللي بتستلم فيه بوردة فاضية ومين اللي ماكينات المصنع بتلحم فيه المكونات؟',
        watchOut:
          'فكّر حرف `A` في اختصار `PCBA` بيرمز لإيه بالظبط، وهل ده معناه إن العميل بيلحم بنفسه ولا المصنع هو اللي بيقوم بالتجميع؟'
      },
      whyEn:
        'False — receiving bare PCBs and soldering components yourself describes DIY Assembly; in PCBA (Assembly Service), the manufacturer’s automated machines solder the parts for you using your BOM and CPL/Centroid file.',
      explanationAr: {
        questionExplain:
          'السؤال بيختبر التفريق بين استراتيجيتي التجميع في الشريحة `14`: `DIY Assembly` و `PCBA`.',
        summary:
          'العبارة خاطئة (False — غلط): استلام لوحات فارغة (`bare PCBs`) ولحامها يدوياً هو وصف `DIY Assembly`، أما في `PCBA (Assembly Service)` فتقوم ماكينات المصنع الآلية بلحام المكونات بدلاً منك.',
        details: [
          'في `DIY Assembly`: تطلب `bare PCBs` وتلحم بنفسك باستخدام `soldering iron` أو `hot air station` أو `reflow oven`.',
          'في `PCBA`: تزوّد المصنع بملفي `BOM` و `CPL / Centroid file` فتقوم ماكيناتهم الآلية بتركيب ولحام القطع وتسليمك لوحة مجمّعة.'
        ],
        whyOthersWrong:
          'الاختيار (True — صح) خاطئ لأنه خلط تماماً بين تعريف `DIY Assembly` وتعريف `PCBA`.'
      }
    },
    {
      num: 29,
      type: 'tf',
      questionEn:
        'True or False: Moving your project from an Arduino Uno to a custom PCB with a bare ATmega328P does not change the programming language; you still write and manage your code in the Arduino IDE.',
      options: {
        T: 'True (صح)',
        F: 'False (غلط)'
      },
      answer: 'T',
      hintAr: {
        questionExplain:
          'العبارة بتأكد إن الانتقال من بوردة `Arduino Uno` إلى `Custom PCB` فيها شريحة `ATmega328P` خام مش بيغيّر لغة البرمجة، وتقدر تفضل تكتب وتدير كودك في `Arduino IDE`.',
        conceptClue:
          'راجع أول فقرتين في الشريحة `17` (`Step 5: Flash your code`): إيه اللي بيفضل زي ما هو بالظبط، وإيه الحاجة الوحيدة اللي بتتغير؟',
        watchOut:
          'فكّر بدقة: هل تغيير شكل اللوحة الفيزيائية وإزالة دائرة الـ `USB` بيغيّر لغة البرمجة نفسها ولا بيغيّر فقط طريقة التوصيل الفيزيائي بالكمبيوتر؟'
      },
      whyEn:
        'True — Slide 17 explicitly states that you still write and manage code in the Arduino IDE and that the programming language does not change just because the board shape changed.',
      explanationAr: {
        questionExplain:
          'السؤال بيراجع حقيقة جوهرية في الشريحة `17` بخصوص البرمجة بعد الانتقال للـ `Custom PCB`.',
        summary:
          'العبارة صحيحة (True — صح): كتابة وإدارة الكود بتفضل بنفس الطريقة في `Arduino IDE` وبنفس اللغة تماماً؛ الفرق الوحيد هو الحاجة لوصلة هاردوير خارجية (`external hardware link`) للربط الفيزيائي.',
        details: [
          'نفس المتحكم (`ATmega328P`) بيفهم نفس الكود المترجم سواء كان راكب على بوردة `Arduino Uno` أو على `Custom PCB`.',
          'الاختلاف فقط في إن الـ `Custom PCB` معندهاش منفذ `USB` وشريحة مبرمج مدمجة، فبنوصّلها بالكمبيوتر عبر مبرمج خارجي.'
        ],
        whyOthersWrong:
          'الاختيار (False — غلط) خاطئ لأن الشريحة `17` تنص حرفياً على إن لغة البرمجة لا تتغير بتغير شكل اللوحة.'
      }
    },
    {
      num: 30,
      type: 'tf',
      questionEn:
        'True or False: With the Pre-Programmed Chips method for 1,000 units, automated factory machines flash your compiled .hex or .bin code onto bare microcontroller chips BEFORE assembly robots solder them onto the PCBs.',
      options: {
        T: 'True (صح)',
        F: 'False (غلط)'
      },
      answer: 'T',
      hintAr: {
        questionExplain:
          'العبارة بتوصف خطوات طريقة الشرائح المبرمجة مسبقاً `Pre-Programmed Chips` لـ `1,000` وحدة: إن ماكينات المصنع الآلية بتحرق ملف `.hex` أو `.bin` على الشرائح الخام **قبل** ما الروبوتات تلحمها على اللوحات.',
        conceptClue:
          'راجع الشريحة `18`: ليه الطريقة دي اسمها `Pre-Programmed Chips`، وإزاي اللوحات بتطلع من خط التجميع جاهزة `100%` للعمل فوراً؟',
        watchOut:
          'ركز في التوقيت (`BEFORE` soldering) وصيغة الملفات (`.hex` أو `.bin`) عشان تتأكد إن مفيش أي تفصيلة متبدلة.'
      },
      whyEn:
        'True — in the Pre-Programmed Chips workflow, you upload your compiled .hex or .bin file, automated machines flash the 1,000 bare chips in minutes, and assembly robots then solder those already-programmed chips onto the PCBs.',
      explanationAr: {
        questionExplain:
          'السؤال بيختبر فهمك الكامل لآلية `Pre-Programmed Chips` في الإنتاج الكمي (الشريحة `18`).',
        summary:
          'العبارة صحيحة (True — صح): في طريقة `Pre-Programmed Chips`، تُحرق ملفات `.hex` أو `.bin` المترجمة آلياً على الشرائح الخام في دقائق **قبل** لحامها بواسطة روبوتات التجميع، فتخرج اللوحات جاهزة للعمل `100%` فوراً.',
        details: [
          'ترتيب العملية في المصنع: (1) رفع ملف الكود المترجم `.hex` أو `.bin`، (2) برمجة `1,000` شريحة خام بسرعة عالية، (3) لحام الشرائح المبرمجة على الـ `PCBs` بالروبوتات.',
          'النتيجة: توفير هائل في الوقت ومنع الأخطاء البشرية، وخروج المنتج جاهز للعمل مباشرة (`ready to work right out of the box`).'
        ],
        whyOthersWrong:
          'الاختيار (False — غلط) خاطئ لأن كل خطوة وتوقيت وصيغة ملف في العبارة تطابق الشريحة `18` بدقة.'
      }
    }
  ]
});
