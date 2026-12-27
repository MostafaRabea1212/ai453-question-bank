// Embedded Systems — Lecture 5: Inside the Microcontroller: Architecture, Timing, and Communication
// Dr. Enas Elgeldawi — Zero-skip comprehensive question bank (22 MCQs + 12 True/False = 34 questions)
window.registerLecture('embedded', {
  id: 5,
  number: 5,
  pdfId: 'embedded-lec-5',
  badgeAr: 'المحاضرة 5',
  headerLabelEn: 'Lecture 5',
  titleEn: 'Inside the Microcontroller: Architecture, Timing, and Communication',
  titleAr: 'داخل الميكروكنترولر: المعمارية والتوقيت والـ Polling والمقاطعات',
  subtitleAr: 'المقارنة بين Microprocessor و Microcontroller، معماريات Von Neumann و Harvard و Modified Harvard، إشارات الساعة والتردد و Duty Cycle، و Polling مقابل Interrupts',
  mcqs: [
    {
      num: 1,
      type: 'mcq',
      questionEn: 'Which statement accurately describes the fundamental difference between a microprocessor and a microcontroller?',
      options: {
        A: 'A microprocessor integrates RAM, ROM, and I/O ports on one chip, whereas a microcontroller is a standalone CPU requiring external memory',
        B: 'A microprocessor is a standalone CPU on a single chip requiring external memory and peripherals, whereas a microcontroller is an all-in-one mini-computer integrating CPU, RAM, ROM, and I/O peripherals onto a single chip',
        C: 'A microprocessor can only execute bare-metal code, whereas a microcontroller requires a full desktop operating system such as Linux or Windows',
        D: 'Both a microprocessor and a microcontroller contain identical on-chip peripherals and differ only in physical package size'
      },
      answer: 'B',
      hintAr: {
        questionExplain: 'السؤال يطلب التمييز الجوهري بين المعالج الدقيق `Microprocessor` والمتحكم الدقيق `Microcontroller` كما ورد في مقدمة المحاضرة.',
        conceptClue: 'تذكّر المقارنة الافتتاحية في `Slide 2`: أحدهما عبارة عن وحدة معالجة مركزية `CPU` منفردة تحتاج توصيل ذاكرة ومنافذ إدخال وإخراج خارجية لتعمل، والآخر يُوصف بأنه كمبيوتر مصغّر متكامل `all-in-one mini-computer` على شريحة واحدة.',
        watchOut: 'انتبه لاختيار يعكس التعريفين بين `Microprocessor` و `Microcontroller` — ركّز كويس أيهما المتكامل على شريحة واحدة وأيهما الـ `CPU` المنفرد.'
      },
      whyEn: 'Slide 2 explicitly defines a microprocessor as a standalone CPU on a single chip requiring external memory and peripherals, whereas a microcontroller is an all-in-one mini-computer integrating a CPU, RAM, ROM, and I/O peripherals onto a single chip.',
      explanationAr: {
        questionExplain: 'يختبر السؤال التعريف الأساسي الذي يفرق بين المعالج الدقيق `Microprocessor` والمتحكم الدقيق `Microcontroller` من حيث درجة التكامل على الشريحة الواحدة.',
        summary: 'المعالج الدقيق `Microprocessor` هو وحدة معالجة مركزية `CPU` منفردة تحتاج لذاكرة وطرفيات خارجية، بينما المتحكم الدقيق `Microcontroller` هو حاسب مصغر متكامل يدمج الـ `CPU` و `RAM` و `ROM` وطرفيات `I/O` على شريحة واحدة.',
        details: [
          'بحسب `Slide 2`، المعالج الدقيق `Microprocessor` يحتوي فقط على نواة المعالجة `CPU` على الشريحة ويعتمد على شرائح خارجية للذاكرة `RAM` و `ROM` ومنافذ الإدخال والإخراج `I/O Ports`.',
          'في المقابل، المتحكم الدقيق `Microcontroller` يجمع كل مكونات الحاسب الأساسية (`CPU`، `RAM`، `ROM`، ومنافذ `I/O`) داخل شريحة واحدة متكاملة `all-in-one mini-computer`.',
          'المخطط الكتلي `Block Diagram` في `Slide 2` يوضح وجود `ROM` و `RAM` و `I/O Ports` خارج شريحة الـ `Microprocessor`، بينما تقع جميعها داخل شريحة الـ `Microcontroller` مرتبطة بناقل داخلي `BUS`.'
        ],
        whyOthersWrong: '• الاختيار (A): خاطئ لأنه عكس التعريفين تماماً؛ فالدمج الكامل خاص بالـ `Microcontroller` لا بالـ `Microprocessor`.\n• الاختيار (C): خاطئ لأنه عكس أيضاً نوع نظام التشغيل؛ فـ `Windows` و `Linux` للـ `Microprocessor` بينما `bare-metal` للـ `Microcontroller`.\n• الاختيار (D): خاطئ لأن الفارق بينهما جوهري في المكونات المدمجة والمعمارية والأداء والطاقة وليس حجم الغلاف فقط.'
      }
    },
    {
      num: 2,
      type: 'mcq',
      questionEn: 'According to the block diagrams and integration comparison, which set of components is built directly inside a typical microcontroller chip in addition to the processor core?',
      options: {
        A: 'Built-in memory (RAM/ROM/Flash), timers/counters, Analog-to-Digital Converters (ADCs), Serial I/O, and I/O ports',
        B: 'Only the ALU, Control Unit, and Register Array, with all memory and I/O placed externally',
        C: 'External cooling fans, heat sinks, hard drives, and discrete graphics cards',
        D: 'Only an ALU and external RAM, without any Control Unit or ROM'
      },
      answer: 'A',
      hintAr: {
        questionExplain: 'السؤال يسأل عن المكونات المدمجة مباشرة داخل شريحة المتحكم الدقيق `Microcontroller` بالإضافة إلى نواة المعالج `Processor Core`.',
        conceptClue: 'تذكّر المخطط الكتلي في `Slide 2` وبند التكامل `Integration` في `Slide 3`: المتحكم الدقيق يدمج الذاكرة والمؤقتات ومحولات الإشارة التناظرية للرقمية ومنافذ الإدخال والإخراج على دائرة متكاملة واحدة.',
        watchOut: 'الاختيار الذي يذكر `ALU` و `Control Unit` و `Register Array` فقط هو وصف لمكونات الـ `Microprocessor` وليس الـ `Microcontroller`!'
      },
      whyEn: 'Slides 2–3 show that while a microprocessor contains only the processing core (ALU, Control Unit, registers), a microcontroller integrates built-in memory (RAM/ROM/Flash), timers/counters, ADCs, Serial I/O, and I/O ports on a single integrated circuit.',
      explanationAr: {
        questionExplain: 'يختبر السؤال تفاصيل التكامل الداخلي `Integration` والمخطط الكتلي لشريحة المتحكم الدقيق `Microcontroller` مقارنةً بالمعالج الدقيق.',
        summary: 'يدمج الـ `Microcontroller` بجانب نواة المعالجة كلاً من الذاكرة المدمجة (`RAM/ROM/Flash`) والمؤقتات والعدادات (`Timers/Counters`) ومحولات `ADCs` ومنافذ `Serial I/O` و `I/O Ports` على شريحة واحدة.',
        details: [
          'في المخطط الكتلي لـ `Slide 2` يظهر داخل شريحة الـ `Microcontroller` (مثل `PIC32`) وحدة `CPU` متصلة عبر `BUS` داخلي بكل من `ROM` و `RAM` و `Timer/Counter` و `I/O Ports` و `Serial I/O`.',
          'يضيف `Slide 3` تحت بند `Integration` وجود ذاكرة `Flash` ومحولات الإشارة التناظرية إلى رقمية `Analog-to-Digital Converters (ADCs)` مدمجة على نفس الدائرة المتكاملة `Single IC`.',
          'هذا التكامل العالي يجعل المتحكم الدقيق قادراً على التفاعل المباشر مع الحساسات والمشغلات دون الحاجة لشرائح خارجية كثيرة.'
        ],
        whyOthersWrong: '• الاختيار (B): خاطئ لأنه يصف مكونات المعالج الدقيق `Microprocessor` فقط (حيث تكون الذاكرة والمنافذ خارجية).\n• الاختيار (C): خاطئ لأن المراوح والمشتتات الحرارية والأقراص الصلبة مكونات خارجية لأنظمة الحاسوب المكتبية ولا تُدمج داخل شريحة متحكم دقيق.\n• الاختيار (D): خاطئ لأنه لا يمكن لأي معالج العمل بدون وحدة تحكم `Control Unit`، كما أن الـ `Microcontroller` يحتوي على `ROM` و `RAM` مدمجين لا خارجيين.'
      }
    },
    {
      num: 3,
      type: 'mcq',
      questionEn: 'How do microprocessors and microcontrollers compare in terms of clock speed, multitasking capability, and operating system usage?',
      options: {
        A: 'Microprocessors run at kHz–MHz speeds with bare-metal code, while microcontrollers run at GHz speeds with Windows or macOS',
        B: 'Both microprocessors and microcontrollers strictly require a full desktop OS and operate exclusively in the GHz range',
        C: 'Microcontrollers perform heavy general-purpose multitasking at GHz speeds, while microprocessors are restricted to a single dedicated task',
        D: 'Microprocessors operate at high GHz speeds for heavy multitasking with full OSs (Windows, macOS, Linux), whereas microcontrollers operate at kHz–MHz speeds running bare-metal code or a lightweight RTOS for dedicated tasks'
      },
      answer: 'D',
      hintAr: {
        questionExplain: 'السؤال يقارن بين المعالج الدقيق `Microprocessor` والمتحكم الدقيق `Microcontroller` من حيث سرعة الساعة وتعدد المهام ونظام التشغيل.',
        conceptClue: 'قارن بين جهاز اللابتوب الذي يعمل عليه نظام تشغيل كامل بسرعة جيجاهرتز `GHz`، وبين لوحة أردوينو أو متحكم غسالة ينفذ مهمة محددة بسرعة ميجاهرتز `MHz` أو كيلوهرتز `kHz` بدون نظام تشغيل أو بنظام زمن حقيقي خفيف `RTOS`.',
        watchOut: 'انتبه لاختيار يبدّل الوحدات (`GHz` مقابل `kHz–MHz`) أو يفرض وجود نظام تشغيل كامل على المتحكم الدقيق.'
      },
      whyEn: 'Slides 3–4 state that microprocessors run at high GHz speeds, handle heavy multitasking, and typically run a full OS (Windows, macOS, Linux), while microcontrollers run at kHz–MHz speeds, execute dedicated tasks, and run bare-metal code or a lightweight RTOS.',
      explanationAr: {
        questionExplain: 'يختبر السؤال بند الأداء والسرعة `Performance & Speed` وصف نظام التشغيل في جدول المقارنة بين المعالج الدقيق والمتحكم الدقيق (`Slides 3–4`).',
        summary: 'المعالج الدقيق يعمل بسرعات عالية بوحدة `GHz` لتعدد المهام الثقيل وتشغيل أنظمة تشغيل كاملة، بينما المتحكم الدقيق يعمل بسرعات `kHz–MHz` لتنفيذ مهام مخصصة باستخدام كود مباشر `Bare-metal` أو نظام `RTOS` خفيف.',
        details: [
          'المعالج الدقيق `Microprocessor`: يعمل بترددات `GHz` عالية، يعالج تعدد مهام كثيف `Heavy multitasking`، ويتطلب عادةً نظام تشغيل كامل مثل `Windows` أو `macOS` أو `Linux`.',
          'المتحكم الدقيق `Microcontroller`: يعمل بترددات أقل في مدى `kHz–MHz`، ويُصمم لتنفيذ مهام محددة ومخصصة `Specific, dedicated tasks`.',
          'نظام التشغيل في المتحكم الدقيق اختياري أو غير موجود (`Optional or none`)؛ إذ يشغّل كوداً مباشراً على العتاد `Bare-metal code` أو نظام تشغيل زمن حقيقي خفيف `Lightweight RTOS`.'
        ],
        whyOthersWrong: '• الاختيار (A): خاطئ لأنه عكس تماماً خصائص السرعة ونظام التشغيل بين المعالج الدقيق والمتحكم الدقيق.\n• الاختيار (B): خاطئ لأن المتحكم الدقيق لا يتطلب نظام تشغيل مكتبي ولا يعمل عادةً في نطاق `GHz`.\n• الاختيار (C): خاطئ لأنه نسب تعدد المهام الثقيل وسرعات `GHz` للمتحكم الدقيق والمهام المخصصة للمعالج الدقيق بالعكس.'
      }
    },
    {
      num: 4,
      type: 'mcq',
      questionEn: 'Which combination correctly matches the power consumption, cooling needs, cost, and typical applications of a microcontroller?',
      options: {
        A: 'High power consumption, external heat sinks/fans required, higher cost; used in servers and gaming consoles',
        B: 'High power consumption, battery-powered, higher cost; used in laptops and personal computers',
        C: 'Very low power consumption, runs on batteries without external cooling, lower cost; used in washing machines, microwave ovens, smart thermostats, remote controls, and automotive sensors',
        D: 'Zero power consumption, liquid cooling required, lower cost; used exclusively in cloud data centers'
      },
      answer: 'C',
      hintAr: {
        questionExplain: 'السؤال يسأل عن التوليفة الصحيحة لاستهلاك الطاقة والتبريد والتكلفة والتطبيقات الشائعة للمتحكم الدقيق `Microcontroller`.',
        conceptClue: 'فكّر في الأجهزة المنزلية وحساسات السيارات وأجهزة التحكم عن بعد `Remote controls`: هل تحتاج مراوح تبريد ومشتتات حرارة وتكلفة عالية، أم طاقة منخفضة جداً وتكلفة اقتصادية وإمكانية العمل على بطاريات؟',
        watchOut: 'تأكّد من مطابقة جميع العناصر الأربعة معاً (الطاقة، التبريد، التكلفة، والأمثلة) لأن بعض الاختيارات تخلط صفات من الـ `Microprocessor` مع صفات من الـ `Microcontroller`.'
      },
      whyEn: 'Slides 3–4 state that microcontrollers consume very low power, can run on batteries, are inexpensive, and are commonly used in washing machines, microwave ovens, smart thermostats, remote controls, and automotive sensors.',
      explanationAr: {
        questionExplain: 'يختبر السؤال مقارنة الطاقة والتكلفة والاستخدامات الشائعة بين الـ `Microprocessor` والـ `Microcontroller` الواردة في `Slides 3–4`.',
        summary: 'يتميز المتحكم الدقيق باستهلاك طاقة منخفض جداً يناسب البطاريات وتكلفة منخفضة دون حاجة لتبريد خارجي، ويُستخدم في الأجهزة المنزلية الذكية وأجهزة التحكم عن بعد وحساسات السيارات.',
        details: [
          'الطاقة والتبريد (`Slide 3`): يستهلك المتحكم الدقيق طاقة منخفضة جداً ويعمل على البطاريات، على عكس المعالج الدقيق الذي يستهلك طاقة عالية ويحتاج تبريداً خارجياً مثل `Heat sinks` و `Fans`.',
          'التكلفة (`Slides 3–4`): تكلفة المتحكم الدقيق منخفضة `Inexpensive / Lower cost`، بينما المعالج الدقيق أعلى تكلفة.',
          'التطبيقات الشائعة (`Slide 4`): تُستخدم المتحكمات الدقيقة في الغسالات `Washing machines`، أفران الميكروويف `Microwave ovens`، منظمات الحرارة الذكية `Smart thermostats`، أجهزة التحكم عن بعد `Remote controls`، وحساسات السيارات `Automotive sensors`.'
        ],
        whyOthersWrong: '• الاختيار (A): خاطئ لأنه يصف تماماً خصائص وتطبيقات المعالج الدقيق `Microprocessor` (الخوادم ومنصات الألعاب) لا المتحكم الدقيق.\n• الاختيار (B): خاطئ لأنه يخلط استهلاك الطاقة المرتفع وأجهزة الكمبيوتر الشخصية (خصائص `Microprocessor`) مع وصف الـ `Microcontroller`.\n• الاختيار (D): خاطئ لأن أي دائرة إلكترونية لا تستهلك طاقة صفرية، كما أن المتحكمات الدقيقة لا تحتاج تبريداً سائلاً ولا تقتصر على مراكز البيانات.'
      }
    },
    {
      num: 5,
      type: 'mcq',
      questionEn: 'What causes the "von Neumann bottleneck", and what design advantage does the Von Neumann architecture offer in exchange?',
      options: {
        A: 'Instructions and data share one memory and travel over one bus so fetch and data access cannot overlap; in exchange, the design is simpler and memory can be split flexibly between code and data',
        B: 'Instructions and data use two separate buses that collide inside the ALU; in exchange, it requires more hardware and rigid memory partitioning',
        C: 'The CPU has no Control Unit to schedule fetches; in exchange, it achieves higher throughput than Harvard architecture',
        D: 'Instructions are stored in external ROM while data is kept on disk; in exchange, clock signals are no longer needed'
      },
      answer: 'A',
      hintAr: {
        questionExplain: 'السؤال يطلب سبباً دقيقاً لظاهرة عنق الزجاجة `von Neumann bottleneck`، بالإضافة إلى الميزة التصميمية التي تمنحها معمارية `Von Neumann` في المقابل.',
        conceptClue: 'تذكّر الرسم في `Slide 5` والشرح في `Slide 6`: عندما تشترك التعليمات `Instructions` والبيانات `Data` في ذاكرة واحدة وناقل واحد `Single bus`، هل يستطيع المعالج جلب تعليمة وقراءة أو كتابة بيانات في نفس اللحظة؟ وما ميزة وجود ذاكرة واحدة مشتركة؟',
        watchOut: 'انتبه: معمارية `Von Neumann` ليست كلها عيوباً! بل تمنح بساطة في التصميم ومرونة في تقسيم الذاكرة بين الكود والبيانات حسب احتياج البرنامج.'
      },
      whyEn: 'Slides 5–6 explain that in Von Neumann architecture, instructions and data share one memory and one bus, preventing simultaneous instruction fetch and data access (the von Neumann bottleneck), in exchange for a simpler design and flexible memory allocation between code and data.',
      explanationAr: {
        questionExplain: 'يختبر السؤال فهمك العميق لمعمارية فون نيومان `Von Neumann Architecture` ومشكلة عنق الزجاجة والمقايضة التصميمية الخاصة بها (`Slides 5–6`).',
        summary: 'ينشأ عنق الزجاجة `von Neumann bottleneck` لأن التعليمات والبيانات تشترك في ذاكرة واحدة وناقل واحد فلا يمكن تداخل جلب التعليمة مع الوصول للبيانات؛ وفي المقابل يكون التصميم أبسط وتقسيم الذاكرة بين الكود والبيانات أكثر مرونة.',
        details: [
          'في معمارية `Von Neumann` (`Slide 5`) توجد ذاكرة واحدة تضم `Instructions` و `Data` معاً، وترتبط بالـ `CPU` عبر ناقل واحد `Single bus (code + data)`.',
          'بسبب هذا الناقل الوحيد لا يستطيع المعالج جلب تعليمة `Fetch instruction` وقراءة أو كتابة بيانات `Read/write data` في الوقت نفسه، وهذا بالضبط ما يُسمى `von Neumann bottleneck`.',
          'الميزة المقابلة (`Slide 6`): التصميم أبسط وأقل تعقيداً عتادياً `Simpler`، ويمكن تقسيم الذاكرة المشتركة بمرونة `More flexible` بين الكود والبيانات بالقدر الذي يحتاجه البرنامج.'
        ],
        whyOthersWrong: '• الاختيار (B): خاطئ لأن وجود ناقلين منفصلين وتقسيم ذاكرة أقل مرونة وعتاد أكبر هي خصائص معمارية `Harvard` لا `Von Neumann`.\n• الاختيار (C): خاطئ لأن الـ `CPU` في معمارية `Von Neumann` يحتوي على `Control Unit` و `ALU`، كما أن إنتاجيتها أقل من `Harvard` بسبب عنق الزجاجة.\n• الاختيار (D): خاطئ لأن إشارة الساعة ضرورية لتزامن المعالج في كلتا المعماريتين، وعنق الزجاجة ناتج عن مشاركة الذاكرة والناقل.'
      }
    },
    {
      num: 6,
      type: 'mcq',
      questionEn: 'Why is the Harvard architecture widely used in microcontrollers and DSPs despite its higher hardware cost?',
      options: {
        A: 'Because it eliminates the ALU and merges all code and data into one memory space',
        B: 'Because it allows programmers to dynamically reallocate unused instruction memory to data memory at zero cost',
        C: 'Because separate instruction and data memories with dedicated buses allow the CPU to fetch the next instruction while accessing data in parallel, raising throughput',
        D: 'Because it eliminates the need for a clock signal inside digital circuits'
      },
      answer: 'C',
      hintAr: {
        questionExplain: 'السؤال يسأل عن السبب الذي يجعل معمارية هارفارد `Harvard Architecture` شائعة جداً في المتحكمات الدقيقة ومعالجات الإشارات الرقمية `DSPs` رغم زيادة تكلفتها العتادية.',
        conceptClue: 'انظر إلى الجانب الأيمن من المخطط في `Slide 5` ونص `Slide 6`: وجود ذاكرتين منفصلتين وناقلين منفصلين (`Instruction bus` و `Data bus`) يسمح للـ `CPU` بعمل عمليتين على التوازي — ما هما؟ وما أثرهما على الإنتاجية `Throughput`؟',
        watchOut: 'انتبه للفخ: المرونة في تقسيم الذاكرة بين الكود والبيانات هي ميزة `Von Neumann` وليست `Harvard`! في `Harvard` استخدام الذاكرة أقل مرونة.'
      },
      whyEn: 'Slides 5–6 state that Harvard architecture separates instruction memory and data memory with two dedicated buses so instruction fetch and data access happen in parallel, increasing throughput—making it common in DSPs and microcontrollers despite requiring more hardware and less flexible memory use.',
      explanationAr: {
        questionExplain: 'يختبر السؤال الميزة الأساسية لمعمارية هارفارد `Harvard Architecture` ومجال استخدامها ومقايضاتها مقارنةً بـ `Von Neumann` (`Slides 4–6`).',
        summary: 'تُستخدم معمارية `Harvard` بكثرة في المتحكمات الدقيقة و `DSPs` لأن فصل ذاكرة التعليمات عن ذاكرة البيانات مع ناقلين منفصلين يتيح جلب التعليمة التالية أثناء الوصول للبيانات بالتوازي، مما يرفع الإنتاجية `Throughput`.',
        details: [
          'تتكون معمارية `Harvard` (`Slide 5`) من `Instruction Memory` متصلة عبر `Instruction bus`، و `Data Memory` متصلة عبر `Data bus`.',
          'نتيجة هذا الفصل يتم تنفيذ عمليتي `Instruction fetch` و `Data access` بالتوازي `In parallel` في نفس الوقت، مما يحقق `Higher throughput`.',
          'التكلفة والمقايضة (`Slide 6`): تحتاج عتاداً أكثر وتعقيداً أعلى `More hardware / more complex` واستخداماً أقل مرونة للذاكرة `Less flexible use of memory`، لكنها مثالية للمتحكمات الدقيقة ومعالجات الإشارات الرقمية `DSPs`.'
        ],
        whyOthersWrong: '• الاختيار (A): خاطئ لأن معمارية `Harvard` تحتوي على `ALU` وتفصل الكود عن البيانات ولا تدمجهما.\n• الاختيار (B): خاطئ لأن مرونة تقسيم الذاكرة بين الكود والبيانات هي ميزة `Von Neumann`، بينما في `Harvard` الذاكرتان منفصلتان فتكون المرونة أقل.\n• الاختيار (D): خاطئ لأن معمارية `Harvard` لا تستغني عن إشارة الساعة `Clock signal` إطلاقاً.'
      }
    },
    {
      num: 7,
      type: 'mcq',
      questionEn: 'How do most modern general-purpose CPUs combine the Von Neumann and Harvard architectures in what is called a "modified Harvard architecture"?',
      options: {
        A: 'They expose separate instruction and data memories to programmers, while internally using a single shared cache and single bus',
        B: 'They present a single unified memory space to programmers (like Von Neumann), while internally using separate instruction and data caches (like Harvard)',
        C: 'They use Von Neumann architecture for integer arithmetic and Harvard architecture only for I/O ports',
        D: 'They physically remove both caches and connect the ALU directly to external storage'
      },
      answer: 'B',
      hintAr: {
        questionExplain: 'السؤال يتناول مفهوم معمارية هارفارد المعدّلة `Modified Harvard Architecture` المستخدمة في معظم المعالجات الحديثة ذات الأغراض العامة `General-purpose CPUs`.',
        conceptClue: 'تذكّر الفقرة الأخيرة في `Slide 6`: المعمارية تجمع أفضل ما في العالمين — ماذا يرى المبرمج من الخارج (ذاكرة واحدة أم منفصلتان)؟ وماذا يوجد داخل المعالج من ناحية الكاش `Caches`؟',
        watchOut: 'احذر من اختيار يعكس ما يراه المبرمج وما يحدث داخلياً! تذكّر: المبرمج يريد السهولة والمرونة (ذاكرة واحدة)، والعتاد الداخلي يريد السرعة (كاش منفصل).'
      },
      whyEn: 'Slide 6 states that most modern general-purpose CPUs use a modified Harvard architecture: they present a single memory to programmers (like Von Neumann) while using separate instruction and data caches internally (like Harvard).',
      explanationAr: {
        questionExplain: 'يختبر السؤال كيفية دمج معماريتي `Von Neumann` و `Harvard` في المعالجات الحديثة تحت مسمى `Modified Harvard Architecture` (`Slide 6`).',
        summary: 'في معمارية `Modified Harvard` يرى المبرمج مساحة ذاكرة واحدة موحدة (مثل `Von Neumann`)، بينما يستخدم المعالج داخلياً ذاكرتي كاش منفصلتين للتعليمات والبيانات (مثل `Harvard`).',
        details: [
          'النص الصريح في `Slide 6`: معظم المعالجات الحديثة للأغراض العامة تجمع بين المعماريتين فيما يُعرف بـ `Modified Harvard architecture`.',
          'من منظور المبرمج `Programmer view`: تظهر الذاكرة كفضاء واحد مشترك يسهّل البرمجة وتقسيم الذاكرة بمرونة تماماً مثل `Von Neumann`.',
          'من المنظور الداخلي للعتاد `Internally`: توجد ذاكرة كاش منفصلة للتعليمات `Instruction cache` وأخرى منفصلة للبيانات `Data cache` لتحقيق التوازي ورفع الإنتاجية مثل `Harvard`.'
        ],
        whyOthersWrong: '• الاختيار (A): خاطئ لأنه عكس الصورة تماماً؛ فالفصل يحدث داخلياً في الـ `Caches` وليس في الذاكرة الظاهرة للمبرمج.\n• الاختيار (C): خاطئ لأن الدمج يتعلق بالذاكرة والـ `Caches` وليس بتخصيص معمارية للحسابات الصحيحة وأخرى لمنافذ `I/O`.\n• الاختيار (D): خاطئ لأن المعمارية تعتمد أساساً على وجود ذاكرتي كاش منفصلتين داخلياً وليس حذفهما.'
      }
    },
    {
      num: 8,
      type: 'mcq',
      questionEn: 'A clock signal is described as the "heartbeat of digital circuits." Which four parameters are required to fully define a clock signal?',
      options: {
        A: 'Voltage amplitude, cable length, parity type, and stop bit',
        B: 'RAM size, ROM size, bus width, and number of registers',
        C: 'Polling interval, interrupt priority, latency, and race condition',
        D: 'Clock Source, Clock Period, Duty Cycle, and Edge Times'
      },
      answer: 'D',
      hintAr: {
        questionExplain: 'السؤال يسأل عن العناصر الأربعة اللازمة لتعريف إشارة الساعة `Clock Signal` بشكل كامل وفقاً لـ `Slide 7`.',
        conceptClue: 'فكّر فيما يصف موجة الساعة الدورية نفسها: من أين تأتي؟ وكم مدة الدورة الواحدة؟ وما نسبة وقت الـ `HIGH` فيها؟ وما أزمنة الانتقال أو الحواف؟',
        watchOut: 'استبعد أي اختيار يحتوي على مصطلحات تخص سعة الذاكرة أو بروتوكولات الاتصال أو المقاطعات — المطلوب خصائص إشارة الساعة الأربعة تحديداً.'
      },
      whyEn: 'Slide 7 states that to define a clock signal we need four pieces of information: Clock Source, Clock Period, Duty Cycle, and Edge Times.',
      explanationAr: {
        questionExplain: 'يختبر السؤال التعريف الرسمي لإشارة الساعة `Clock Signal` والعوامل الأربعة المحددة لها في `Slide 7`.',
        summary: 'لتعريف إشارة الساعة نحتاج لتحديد أربعة عناصر أساسية هي: مصدر الساعة `Clock Source`، زمن الدورة `Clock Period`، نسبة التشغيل `Duty Cycle`، وأزمنة الحواف `Edge Times`.',
        details: [
          'إشارة الساعة `Clock signal` هي إشارة كهربائية دورية تتذبذب بين حالتي `HIGH` و `LOW`، وتعمل كـ "نبض القلب للدوائر الرقمية" لتزامن العمليات ونقل البيانات في الوقت الصحيح.',
          'تنص النقطة الثالثة في `Slide 7` حرفياً على أن تعريف الساعة يتطلب أربعة معطيات: `Clock Source`، `Clock period`، `Duty cycle`، و `Edge times`.',
          'بمعرفة هذه المعطيات الأربعة يصبح سلوك التوقيت في المتحكم الدقيق محدداً ودقيقاً بالكامل.'
        ],
        whyOthersWrong: '• الاختيار (A): خاطئ لأن `Parity type` و `Stop bit` يخصان بروتوكول `UART` وليس تعريف إشارة الساعة.\n• الاختيار (B): خاطئ لأن سعة `RAM` و `ROM` وعرض الناقل وعدد المسجلات هي مواصفات للمعمارية والذاكرة لا لإشارة الساعة.\n• الاختيار (C): خاطئ لأن `Polling interval` و `Interrupt priority` و `Race condition` مفاهيم تخص آليات تواصل المعالج مع الأجهزة.'
      }
    },
    {
      num: 9,
      type: 'mcq',
      questionEn: 'What constitutes one complete "clock cycle", and how is its duration (the clock period T) related to the clock frequency F?',
      options: {
        A: 'One HIGH period plus one LOW period; its duration is T = 1 / F',
        B: 'One HIGH period only; its duration is T = F',
        C: 'Two HIGH periods and two LOW periods; its duration is T = 2 × F',
        D: 'One rising edge without any LOW period; its duration is T = 1 / (2F)'
      },
      answer: 'A',
      hintAr: {
        questionExplain: 'السؤال يجمع بين تعريف دورة الساعة الواحدة `Clock Cycle` (`Slide 8`) وقانون زمن الدورة `Clock Period T` بدلالة التردد `F` (`Slide 9`).',
        conceptClue: 'انظر لشكل الموجة المربعة الدورية: حتى تكرر الموجة نفسها بالكامل من حافة صاعدة إلى الحافة الصاعدة التالية، كم فترة `HIGH` وكم فترة `LOW` تمر بها؟ وما العلاقة العكسية بين الزمن الدوري `T` والتردد `F`؟',
        watchOut: 'انتبه: زمن الدورة `T` ليس فقط مدة الـ `HIGH` بل يشمل الـ `HIGH` والـ `LOW` معاً، وعلاقته بالتردد عكسية وليست طردية!'
      },
      whyEn: 'Slide 8 defines a clock cycle as one complete repetition consisting of one HIGH period and one LOW period, and Slide 9 states that its duration is the clock period T = 1 / F.',
      explanationAr: {
        questionExplain: 'يختبر السؤال تعريف دورة الساعة `Clock Cycle` وزمنها الدوري `Clock Period (T)` وعلاقته الرياضية بالتردد (`Slides 8–9`).',
        summary: 'تتكون دورة الساعة الواحدة من فترة `HIGH` واحدة وفترة `LOW` واحدة، وتُسمى مدتها الزمن الدوري `T` ويُحسب بالعلاقة العكسية `T = 1 / F`.',
        details: [
          'وفقاً لـ `Slide 8`، دورة الساعة `Clock cycle` هي تكرار كامل واحد لإشارة الساعة، وتتألف من: `One HIGH period` + `One LOW period`.',
          'وفقاً لـ `Slide 9`، الزمن اللازم لإكمال دورة واحدة هو الزمن الدوري `Clock period (T)`، وهو الزمن الذي تكرر بعده الساعة سلوكها.',
          'العلاقة الرياضية بين التردد والزمن الدوري عكسية: `T = 1 / F` (وبالمثل `f = 1 / T`).'
        ],
        whyOthersWrong: '• الاختيار (B): خاطئ لأن الدورة الكاملة تشمل `HIGH` و `LOW` معاً وليس `HIGH` فقط، كما أن `T = 1/F` لا `T = F`.\n• الاختيار (C): خاطئ لأن فترتي `HIGH` وفترتي `LOW` تمثلان دورتين كاملتين لا دورة واحدة، والقانون `T = 2 × F` خاطئ.\n• الاختيار (D): خاطئ لأن الموجة الدورية لا بد أن تهبط إلى `LOW` لتكمل دورتها، والعلاقة الصحيحة هي `T = 1 / F` لا `1 / (2F)`.'
      }
    },
    {
      num: 10,
      type: 'mcq',
      questionEn: 'Which statement is TRUE about clock frequency (f) and its standard measurement units?',
      options: {
        A: 'Frequency is measured in seconds and equals the duration of one HIGH state; lower frequencies make digital circuits operate faster',
        B: '1 kHz equals 1,000,000 cycles per second, and 1 MHz equals 1,000 cycles per second',
        C: 'Frequency is the number of clock cycles per second measured in Hertz (Hz), where f = 1 / T, 1 MHz = 1,000,000 cycles/second, and higher frequencies result in faster digital circuit operation',
        D: 'Frequency measures the percentage of time a signal stays HIGH during a single cycle'
      },
      answer: 'C',
      hintAr: {
        questionExplain: 'السؤال يختبر تعريف تردد الساعة `Clock Frequency` ووحدات قياسه (`Hz`, `kHz`, `MHz`) وأثر زيادته على سرعة الدائرة الرقمية (`Slides 10–11`).',
        conceptClue: 'تذكّر جدول التحويلات في `Slide 11`: الـ `kHz` يعني ألف دورة في الثانية، والـ `MHz` يعني مليون دورة في الثانية، وكلما زاد عدد الدورات في الثانية أصبحت الدائرة أسرع.',
        watchOut: 'احذر من فخين: النسبة المئوية لوقت بقاء الإشارة `HIGH` هي تعريف الـ `Duty Cycle` وليست الـ `Frequency`، وتأكّد أيضاً من عدم عكس قيمتي `kHz` و `MHz`.'
      },
      whyEn: 'Slides 10–11 define clock frequency as the number of cycles per second measured in Hz (f = 1 / T), with 1 kHz = 1,000 cycles/s and 1 MHz = 1,000,000 cycles/s, noting that higher frequencies yield faster circuit operation.',
      explanationAr: {
        questionExplain: 'يختبر السؤال فهمك الشامل لتردد الساعة `Frequency` وقانونه ووحداته وتأثيره العملي على سرعة تنفيذ الدوائر الرقمية (`Slides 10–11`).',
        summary: 'تردد الساعة هو عدد الدورات في الثانية الواحدة بوحدة الهرتز `Hz` وفق القانون `f = 1 / T`، حيث `1 MHz = 1,000,000` دورة/ثانية، وزيادة التردد تؤدي لتشغيل أسرع للدائرة الرقمية.',
        details: [
          'التعريف (`Slide 10`): التردد `Frequency` يحدد عدد مرات تبديل إشارة الساعة بين `HIGH` و `LOW` كل ثانية، ويُحسب بالقانون `f = 1 / T`.',
          'التأثير على الأداء (`Slide 10`): `Higher frequencies result in faster operation of your digital circuit`.',
          'جدول الوحدات (`Slide 11`): `1 Hz = 1` دورة/ثانية، `1 kHz = 1,000` دورة/ثانية، `1 MHz = 1,000,000` دورة/ثانية، و `16 MHz = 16,000,000` دورة/ثانية.'
        ],
        whyOthersWrong: '• الاختيار (A): خاطئ لأن وحدة التردد هي `Hz` لا الثواني (الثواني وحدة الـ `Period T`)، كما أن التردد الأعلى لا الأقل هو الذي يسرّع الدائرة.\n• الاختيار (B): خاطئ لأنه عكس قيمتي `kHz` (`1,000`) و `MHz` (`1,000,000`).\n• الاختيار (D): خاطئ لأن هذا تعريف نسبة التشغيل `Duty Cycle` وليس التردد `Frequency`.'
      }
    },
    {
      num: 11,
      type: 'mcq',
      questionEn: 'The Arduino Uno uses an ATmega328P microcontroller clocked at 16 MHz via an external crystal oscillator. How many clock cycles does it generate per second, and what is the duration of one clock period (T)?',
      options: {
        A: '16,000 cycles/second and T = 62.5 μs',
        B: '16,000,000 cycles/second and T = 62.5 ns (0.0625 μs)',
        C: '1,600,000 cycles/second and T = 625 ns',
        D: '16,000,000 cycles/second and T = 16 ns'
      },
      answer: 'B',
      hintAr: {
        questionExplain: 'السؤال يطبق معطيات `Arduino Uno` (`ATmega328P` بتردد `16 MHz` المأخوذ من المذبذب البلوري الخارجي الظاهر في `Slide 14`) لحساب عدد الدورات في الثانية وزمن الدورة الواحدة `T`.',
        conceptClue: 'حوّل `16 MHz` إلى `Hz` أولاً (`1 MHz = 10^6 Hz`)، ثم طبّق القانون `T = 1 / f`. تذكّر أن `1 / (16 × 10^6)` يساوي `0.0625 × 10^-6` ثانية؛ حوّلها إلى نانوثانية بضربها في `10^9`.',
        watchOut: 'فخ شائع في الامتحان: لا تختَر `T = 16 ns`! الـ `16` هي التردد `f` وليست الزمن الدوري `T`؛ لازم تقسم `1` على `16` (`1 / 16 = 0.0625`).'
      },
      whyEn: 'Slides 11 and 14 show the Arduino Uno ATmega328P running at 16 MHz (external crystal oscillator), generating 16,000,000 cycles/second; thus T = 1 / (16 × 10^6 Hz) = 6.25 × 10^-8 s = 62.5 ns.',
      explanationAr: {
        questionExplain: 'يختبر السؤال معرفة تردد متحكم `ATmega328P` في لوحة `Arduino Uno` ومصدر ساعته (`Slides 11 & 14`) مع التطبيق الحسابي لقانون `T = 1 / f`.',
        summary: 'يولّد متحكم `ATmega328P` عند تردد `16 MHz` بالضبط `16,000,000` دورة في الثانية، ويكون الزمن الدوري للدورة الواحدة `T = 62.5 ns` (أو `0.0625 μs`).',
        details: [
          'بحسب `Slide 11`، لوحة `Arduino Uno` تحتوي على متحكم `ATmega328P` بتردد `16 MHz` (يظهر المذبذب البلوري المعدني الخارجي الخاص به محاطاً بدائرة صفراء في `Slide 14`).',
          'عدد الدورات في الثانية: `16 MHz = 16 × 1,000,000 = 16,000,000 cycles/second`.',
          'حساب الزمن الدوري: `T = 1 / f = 1 / 16,000,000 = 6.25 × 10^-8 s`.',
          'بالتحويل للنانوثانية (`1 s = 10^9 ns`): `6.25 × 10^-8 × 10^9 = 62.5 ns` (وتساوي `0.0625 μs`).'
        ],
        whyOthersWrong: '• الاختيار (A): خاطئ لأن `16,000` دورة/ثانية تمثل `16 kHz` لا `16 MHz` (نقص ثلاثة أصفار!).\n• الاختيار (C): خاطئ لأن `1,600,000` دورة/ثانية تمثل `1.6 MHz` لا `16 MHz`.\n• الاختيار (D): خاطئ لأن `16 ns` ناتج خلط قيمة التردد بالزمن الدوري دون حساب `1 / 16`.'
      }
    },
    {
      num: 12,
      type: 'mcq',
      questionEn: 'If a microcontroller clock signal has a clock period T = 0.5 ms (500 μs), what is its clock frequency f?',
      options: {
        A: '500 Hz',
        B: '2 MHz',
        C: '200 Hz',
        D: '2 kHz (2,000 Hz)'
      },
      answer: 'D',
      hintAr: {
        questionExplain: 'مسألة حسابية مباشرة على العلاقة بين الزمن الدوري `T` والتردد `f`: معطى أن `T = 0.5 ms` (`500 μs`) والمطلوب حساب `f`.',
        conceptClue: 'حوّل الزمن الدوري إلى ثوانٍ أولاً: `0.5 ms = 0.5 × 10^-3 s = 0.0005 s`. بعد ذلك طبّق القانون `f = 1 / T` ثم عبّر عن الناتج بوحدة `Hz` أو `kHz`.',
        watchOut: 'انتبه لتحويل الوحدات! مقلوب الملي ثانية (`1 / ms`) يعطي كيلوهرتز (`kHz`)، وليس ميجاهرتز (`MHz`) — فـ `1 / 0.5 ms = 2 kHz`.'
      },
      whyEn: 'Using f = 1 / T (Slide 10): T = 0.5 ms = 0.0005 s, so f = 1 / 0.0005 = 2,000 Hz = 2 kHz.',
      explanationAr: {
        questionExplain: 'يختبر السؤال قدرتك على التحويل الدقيق بين الوحدات الزمنية والترددية وتطبيق قانون `f = 1 / T` (`Slides 9–11`).',
        summary: 'عندما يكون الزمن الدوري `T = 0.5 ms` يكون التردد `f = 1 / (0.5 × 10^-3 s) = 2,000 Hz = 2 kHz`.',
        details: [
          'تحويل الزمن الدوري للثواني: `T = 0.5 ms = 0.5 × 10^-3 s = 0.0005 s`.',
          'التعويض في قانون التردد (`Slide 10`): `f = 1 / T = 1 / 0.0005 = 2,000 Hz`.',
          'بما أن `1 kHz = 1,000 Hz` (`Slide 11`) فإن `2,000 Hz = 2 kHz`.',
          'قاعدة سريعة للتحقق: مقلوب `ms` يعطي `kHz`، ومقلوب `μs` يعطي `MHz`، لذا `1 / 0.5 ms = 2 kHz` مباشرة.'
        ],
        whyOthersWrong: '• الاختيار (A): خاطئ لأنه أخذ رقم `500` من `500 μs` كما هو دون تطبيق `1 / T`.\n• الاختيار (B): خاطئ لأنه خلط بين الملي ثانية والميكروثانية؛ فتردد `2 MHz` يقابله `T = 0.5 μs` لا `0.5 ms`.\n• الاختيار (C): خاطئ بسبب خطأ في الفاصلة العشرية (`200 Hz` يقابله `T = 5 ms` لا `0.5 ms`).'
      }
    },
    {
      num: 13,
      type: 'mcq',
      questionEn: 'In the waveform shown in Slide 13, a periodic clock signal has period T = 10 time units, staying HIGH from t = 0 to t = 7 and LOW from t = 7 to t = 10. What is its duty cycle?',
      options: {
        A: '70%',
        B: '30%',
        C: '50%',
        D: '7%'
      },
      answer: 'A',
      hintAr: {
        questionExplain: 'السؤال يختبر تعريف وحساب نسبة التشغيل `Duty Cycle` على الموجة الثانية المعروضة في `Slide 13` حيث الدورة `T = 10` ومدة الـ `HIGH` تساوي `7`.',
        conceptClue: 'طبّق تعريف `Slide 12`: نسبة التشغيل `Duty Cycle` هي النسبة المئوية لوقت بقاء الإشارة في حالة `HIGH` مقسوماً على الزمن الكلي لدورة واحدة `T`، أي `(High time / T) × 100%`.',
        watchOut: 'انتبه: الـ `Duty Cycle` تُحسب باستخدام زمن الـ `HIGH` (`7`) وليس زمن الـ `LOW` (`3`)!'
      },
      whyEn: 'Slides 12–13 define Duty Cycle = (High time / T) × 100%. With High duration = 7 and T = 10, Duty Cycle = (7 / 10) × 100% = 70%.',
      explanationAr: {
        questionExplain: 'يختبر السؤال فهمك لقانون نسبة التشغيل `Duty Cycle` وتطبيقه المباشر على مثال الموجة في `Slide 13`.',
        summary: 'بما أن الإشارة تبقى `HIGH` لمدة `7` وحدات من أصل زمن دورة كلي `T = 10`، فإن نسبة التشغيل تساوي `(7 / 10) × 100% = 70%`.',
        details: [
          'التعريف في `Slide 12`: `Duty cycle is the percentage ratio of the time the signal is high to the total time of one cycle`.',
          'الصيغة الرياضية: `Duty Cycle = (High time / T) × 100%`.',
          'في الرسم الأيمن من `Slide 13`: تبدأ الدورة عند `t = 0` وتظل `HIGH` حتى `t = 7` (أي `High duration = 7`)، ثم `LOW` من `7` إلى `10` (أي `T = 10`).',
          'بالتعويض: `Duty Cycle = (7 / 10) × 100% = 70%` (بينما في الرسم الأيسر كانت `High = 5` من `T = 10` فأعطت `50%`).'
        ],
        whyOthersWrong: '• الاختيار (B): خاطئ لأن `30%` هي نسبة زمن الـ `LOW` (`3 / 10`) وليس زمن الـ `HIGH`.\n• الاختيار (C): خاطئ لأن `50%` تعني تساوي زمن الـ `HIGH` مع الـ `LOW` (`5` من `10` كما في الرسم الأيسر من `Slide 13`).\n• الاختيار (D): خاطئ لأنه نسي الضرب في `100%` (أو قسم على `100` بدلاً من `10`).'
      }
    },
    {
      num: 14,
      type: 'mcq',
      questionEn: 'A periodic clock signal remains HIGH for 3 μs and LOW for 9 μs in every cycle. What are its clock period (T) and duty cycle?',
      options: {
        A: 'T = 9 μs and Duty Cycle = 33.3%',
        B: 'T = 12 μs and Duty Cycle = 75%',
        C: 'T = 12 μs and Duty Cycle = 25%',
        D: 'T = 6 μs and Duty Cycle = 50%'
      },
      answer: 'C',
      hintAr: {
        questionExplain: 'مسألة تطبيقية على `Clock Cycle` و `Duty Cycle`: أعطاك السؤال زمن الـ `HIGH` (`3 μs`) وزمن الـ `LOW` (`9 μs`) وطلب الزمن الدوري `T` ونسبة التشغيل.',
        conceptClue: 'أولاً احسب الزمن الكلي للدورة الواحدة `T` بجمع مدة الـ `HIGH` ومدة الـ `LOW` معاً (`Slide 8`). ثانياً اقسم مدة الـ `HIGH` على المجموع الكلي `T` واضرب في `100%`.',
        watchOut: 'فخ كلاسيكي مشهور جداً: لا تقسم `High` على `Low` (`3 / 9 = 33.3%`)! المقام في قانون `Duty Cycle` هو الزمن الكلي للدورة `T = High + Low` وليس `Low` فقط.'
      },
      whyEn: 'One complete cycle is HIGH + LOW, so T = 3 μs + 9 μs = 12 μs. Duty Cycle = (High time / T) × 100% = (3 / 12) × 100% = 25%.',
      explanationAr: {
        questionExplain: 'يختبر السؤال قدرتك على دمج مفهوم دورة الساعة (`T = High + Low`) مع حساب نسبة التشغيل `Duty Cycle` دون الوقوع في خطأ القسمة على `Low`.',
        summary: 'الزمن الدوري الكلي يساوي `T = 3 + 9 = 12 μs`، وتكون نسبة التشغيل `Duty Cycle = (3 / 12) × 100% = 25%`.',
        details: [
          'الخطوة `1` — حساب الزمن الدوري الكلي (`Slide 8`): الدورة الكاملة تتكون من فترة `HIGH` وفترة `LOW`، إذن `T = High time + Low time = 3 μs + 9 μs = 12 μs`.',
          'الخطوة `2` — حساب نسبة التشغيل (`Slide 12`): `Duty Cycle = (High time / T) × 100% = (3 / 12) × 100% = 0.25 × 100% = 25%`.',
          'لاحظ أن نسبة بقاء الإشارة في حالة `LOW` هي المكمل `75%` (`9 / 12`).'
        ],
        whyOthersWrong: '• الاختيار (A): خاطئ لأنه وقع في فخ اعتبار `T = Low = 9 μs` وقسم `3 / 9 = 33.3%`.\n• الاختيار (B): خاطئ لأنه حسب `T = 12 μs` بشكل صحيح لكنه وضع زمن الـ `LOW` (`9 / 12 = 75%`) في البسط بدلاً من زمن الـ `HIGH`.\n• الاختيار (D): خاطئ لأن `T = 6 μs` ناتج طرح `9 - 3` وليس جمعهما، والـ `50%` غير صحيحة هنا.'
      }
    },
    {
      num: 15,
      type: 'mcq',
      questionEn: 'What is the core operational difference between polling and interrupts in CPU-to-device communication?',
      options: {
        A: 'Polling allows devices to notify the CPU asynchronously, whereas interrupts require the CPU to check sensors repeatedly in a loop',
        B: 'Polling involves the CPU continually checking the status of a device in a loop, whereas interrupts allow devices to send a signal to the CPU when an event needs immediate attention',
        C: 'Polling is used only with microprocessors, whereas interrupts work only with microcontrollers',
        D: 'Polling synchronizes memory caches, whereas interrupts generate the microcontroller clock signal'
      },
      answer: 'B',
      hintAr: {
        questionExplain: 'السؤال يطلب الفرق التشغيلي الأساسي بين آليتي الاستطلاع `Polling` والمقاطعات `Interrupts` في التواصل بين الـ `CPU` والأجهزة الطرفية (`Slide 15`).',
        conceptClue: 'تذكّر الرسم التوضيحي في `Slide 15`: في أحد الأسلوبين يقوم الـ `CPU` بفحص الحساس مراراً وتكراراً (`CHECK SENSOR → REPEATEDLY`)، وفي الأسلوب الآخر ينتظر إشارة تنبيه ثم يستجيب (`WAIT FOR SIGNAL → CPU → RESPOND`).',
        watchOut: 'احذر من اختيار يعكس تماماً آلية عمل `Polling` و `Interrupts` — حدّد من الذي يفحص في حلقة ومن الذي يرسل إشارة تنبيه!'
      },
      whyEn: 'Slide 15 states that polling involves continually checking the status of a device, whereas interrupts allow devices to signal the CPU when an event needs immediate attention.',
      explanationAr: {
        questionExplain: 'يختبر السؤال المبدأ الجوهري لعمل كل من `Polling` و `Interrupts` وهدفهما في إدارة التواصل بين الـ `CPU` والأجهزة (`Slide 15`).',
        summary: 'في الـ `Polling` يفحص المعالج حالة الجهاز باستمرار في حلقة متكررة، أما في الـ `Interrupts` فيرسل الجهاز إشارة للمعالج عند حدوث حدث يتطلب انتباهاً فورياً.',
        details: [
          'كلا الآليتين تُستخدمان لإدارة التواصل والمزامنة بين الـ `CPU` والأجهزة الأخرى مثل منافذ `I/O` والحساسات لضمان استجابة في الوقت المناسب وأداء أفضل للنظام.',
          'في `Polling` (`Slides 15–16`): يرسل المعالج طلبات أو استعلامات متكررة للجهاز وينتظر الرد في حلقة `Loop` حتى يتحقق الشرط المطلوب.',
          'في `Interrupts` (`Slides 15 & 18`): عندما تكون البيانات جاهزة يرسل الجهاز إشارة مقاطعة `Interrupt signal` فتتوقف المهام الحالية مؤقتاً لخدمة الجهاز فوراً.'
        ],
        whyOthersWrong: '• الاختيار (A): خاطئ لأنه عكس تماماً تعريف `Polling` وتعريف `Interrupts`.\n• الاختيار (C): خاطئ لأن كلتا الآليتين تُستخدمان في أنظمة الحاسوب عامة سواء معالجات دقيقة أو متحكمات دقيقة.\n• الاختيار (D): خاطئ لأن الآليتين تنظمان التواصل بين الـ `CPU` والطرفيات والحساسات وليستا لتوليد إشارة الساعة أو مزامنة الكاش.'
      }
    },
    {
      num: 16,
      type: 'mcq',
      questionEn: 'In the classroom analogy used to explain Polling (Slide 16), how does the teacher behave, and what is a typical microcontroller example of polling?',
      options: {
        A: 'A student raises their hand whenever they have a question; example: a keyboard sending a hardware signal to the CPU',
        B: 'The teacher leaves the classroom until all exams are graded; example: putting the CPU into permanent sleep mode',
        C: 'Students talk simultaneously without waiting for the teacher; example: parallel communication over 32 wires',
        D: 'The teacher individually asks each student in turn if they have a question (ensuring everyone is checked, though time-consuming); example: a microcontroller repeatedly polling a sensor or serial port for available data'
      },
      answer: 'D',
      hintAr: {
        questionExplain: 'السؤال يختبر تشبيه الفصل الدراسي `Classroom analogy` المستخدم لشرح الـ `Polling`، مع مثال عملي من المحاضرة على استخدام الـ `Polling` في المتحكم الدقيق (`Slide 16`).',
        conceptClue: 'تخيّل المعلّم وهو يمر على كل طالب واحداً تلو الآخر يسأله "هل لديك سؤال؟" — قارن هذا بسلوك المتحكم وهو يفحص حساساً أو منفذاً تسلسلياً `Serial port` داخل حلقة.',
        watchOut: 'انتبه: تشبيه "الطالب الذي يرفع يده" (`Student raises their hand`) يخص الـ `Interrupts` (`Slide 18`) وليس الـ `Polling` (`Slide 16`)!'
      },
      whyEn: 'Slide 16 compares polling to a teacher individually asking each student if they have a question (ensuring every student is attended to, but time-consuming), and gives the examples of polling a sensor for its value or polling a serial port for available data.',
      explanationAr: {
        questionExplain: 'يختبر السؤال فهمك لتشبيه الفصل الدراسي للـ `Polling` ومثاليه العمليين في `Slide 16`.',
        summary: 'يشبه الـ `Polling` معلماً يسأل كل طالب على حدة إن كان لديه سؤال (مما يضمن عدم نسيان أحد لكنه يستهلك وقتاً)، ومن أمثلته فحص المتحكم لحساس أو لمنفذ تسلسلي لمعرفة وجود بيانات.',
        details: [
          'تشبيه الفصل الدراسي للـ `Polling` (`Slide 16`): المعلّم يسأل كل طالب فردياً هل لديه سؤال؛ هذا يضمن تلبية استفسار كل طالب لكنه مضيعة للوقت لأن المعلم يضطر لفحص كل طالب منفرداً.',
          'المثالان العمليان في `Slide 16`: يمكن للـ `Microcontroller` أن يعمل `Poll` لحساس لقراءة قيمته، أو يعمل `Poll` لمنفذ تسلسلي `Serial port` لمعرفة هل توجد بيانات متاحة.',
          'التنفيذ البرمجي يكون عبر إرسال استعلامات `Queries` وانتظار الرد وتكرار العملية في حلقة `Loop` حتى تتوفر البيانات المطلوبة.'
        ],
        whyOthersWrong: '• الاختيار (A): خاطئ لأن رفع الطالب ليده ومثال لوحة المفاتيح يخصان المقاطعات `Interrupts` (`Slide 18`) لا `Polling`.\n• الاختيار (B): خاطئ تماماً؛ في الـ `Polling` يكون المعالج منشغلاً باستمرار بالفحص ولا يدخل في نوم دائم.\n• الاختيار (C): خاطئ لأن الحديث المتزامن لا علاقة له بآلية `Polling` بل ويشير خطأً للتواصل المتوازي.'
      }
    },
    {
      num: 17,
      type: 'mcq',
      questionEn: 'Which set lists the three main ADVANTAGES of polling presented in Lecture 5?',
      options: {
        A: 'Simplicity, Compatibility, and Predictability',
        B: 'Efficiency, Prioritization, and Real-time Responsiveness',
        C: 'Reduced Latency, Lower Power Consumption, and Elimination of CPU Cycles',
        D: 'Complexity, Task Interference, and Race Conditions'
      },
      answer: 'A',
      hintAr: {
        questionExplain: 'السؤال يطلب المجموعة الصحيحة التي تضم المزايا الثلاث الرئيسية للـ `Polling` المذكورة في `Slide 17`.',
        conceptClue: 'تذكّر لماذا قد نختار `Polling` أحياناً رغم عيوبه: سهل التنفيذ، ويعمل على أنظمة لا تدعم المقاطعات، وسلوكه منتظم ويمكن التنبؤ به لأن الفحص يتم على فترات ثابتة.',
        watchOut: 'انتبه لاختلاط مزايا `Polling` مع مزايا `Interrupts` (`Efficiency` و `Prioritization` و `Reduced Latency`) — تلك مزايا المقاطعات لا الـ `Polling`!'
      },
      whyEn: 'Slide 17 explicitly lists three advantages of polling: Simplicity (easier to implement), Compatibility (works on systems without interrupt support), and Predictability (regular checking intervals make behavior predictable and tunable).',
      explanationAr: {
        questionExplain: 'يختبر السؤال معرفتك الدقيقة بمزايا آلية `Polling` الثلاث المحددة في `Slide 17`.',
        summary: 'المزايا الثلاث للـ `Polling` هي: البساطة `Simplicity`، والتوافقية `Compatibility`، وإمكانية التنبؤ `Predictability`.',
        details: [
          'البساطة `Simplicity`: آلية أسهل في البرمجة والتنفيذ وتوفر تحكماً مباشراً وواضحاً في سير العملية.',
          'التوافقية `Compatibility`: يعمل الـ `Polling` حتى على الأنظمة التي لا تدعم آليات المقاطعات `Interrupt-driven mechanisms`، مما يجعله قابلاً للتطبيق على منصات واسعة.',
          'إمكانية التنبؤ `Predictability`: بما أن النظام يفحص البيانات على فترات منتظمة `Regular intervals`، يكون سلوكه قابلاً للتنبؤ ويمكن ضبطه بدقة لمتطلبات أداء محددة.'
        ],
        whyOthersWrong: '• الاختيار (B): خاطئ لأن الكفاءة `Efficiency` وتحديد الأولويات `Prioritization` والاستجابة الفورية `Real-time Responsiveness` من مزايا الـ `Interrupts` (`Slide 19`).\n• الاختيار (C): خاطئ لأن الـ `Polling` يسبب بالعكس زيادة التأخير `Latency` وإهدار دورات الـ `CPU` والطاقة.\n• الاختيار (D): خاطئ لأن التعقيد وتداخل المهام و `Race Conditions` هي **عيوب** الـ `Interrupts` (`Slide 19`).'
      }
    },
    {
      num: 18,
      type: 'mcq',
      questionEn: 'Why is polling considered "resource intensive" and potentially unsuitable for critical real-time systems?',
      options: {
        A: 'Because polling requires external hardware priority controllers that cause unpredictable race conditions',
        B: 'Because polling forces the CPU to stop every time an external keyboard key is pressed',
        C: 'Because constantly checking consumes CPU cycles and wastes power, and the delay between an event occurring and the next polling check introduces latency that may miss critical real-time deadlines',
        D: 'Because polling cannot read sensors or serial ports on any microcontroller'
      },
      answer: 'C',
      hintAr: {
        questionExplain: 'السؤال يستفسر عن العيوب الثلاثة للـ `Polling` الواردة في `Slide 17`: استهلاك الموارد `Resource Intensive`، التأخير `Latency`، وعدم الملاءمة للأنظمة الحرجة في الزمن الحقيقي `Real-Time Systems`.',
        conceptClue: 'فكّر ماذا يحدث عندما يظل المعالج يدور في حلقة يفحص الحساس دون توقف (ما أثر ذلك على دورات الـ `CPU` والبطارية؟)، وماذا يحدث لو وقع حدث مهم في منتصف فترة انتظار طويلة بين فحصين؟',
        watchOut: 'استبعد الاختيارات التي تذكر `Race conditions` أو إيقاف المعالج عند ضغط مفتاح — فتلك تخص المقاطعات لا الـ `Polling`.'
      },
      whyEn: 'Slide 17 lists three disadvantages of polling: Resource Intensive (consumes CPU cycles and wastes power), Latency (delay between event occurrence and detection, especially with long polling intervals), and unsuitability in critical real-time systems requiring immediate responses.',
      explanationAr: {
        questionExplain: 'يختبر السؤال فهمك الدقيق لعيوب آلية `Polling` الثلاثة الموضحة في النصف السفلي من `Slide 17`.',
        summary: 'يُعد الـ `Polling` مستنزفاً للموارد لأن الفحص المستمر يستهلك دورات المعالج والطاقة، كما يسبب تأخيراً `Latency` بين وقوع الحدث واكتشافه مما يجعله غير مناسب لتطبيقات الزمن الحقيقي الحرجة.',
        details: [
          'استنزاف الموارد `Resource Intensive`: الفحص المستمر للبيانات أو الأحداث يستهلك موارد النظام بما في ذلك دورات المعالج `CPU cycles`، ما يؤدي لضعف الكفاءة وإهدار الطاقة `Wasted power`.',
          'التأخير `Latency`: يحدث فارق زمني بين لحظة وقوع الحدث ولحظة اكتشاف النظام له، ويزداد هذا التأخير بوضوح عندما تكون فترة الفحص `Polling interval` طويلة.',
          'التعقيد في أنظمة الزمن الحقيقي `Complexity in Real-Time Systems`: في التطبيقات الحرجة التي تتطلب استجابة فورية `Immediate responses` قد يكون الـ `Polling` غير مناسب.'
        ],
        whyOthersWrong: '• الاختيار (A): خاطئ لأن مشاكل تزامن الأولويات و `Race conditions` من عيوب `Interrupts` وليست `Polling`.\n• الاختيار (B): خاطئ لأن إيقاف المعالج عند ضغط مفتاح على لوحة المفاتيح هو مثال على مقاطعة عتادية `Hardware interrupt`.\n• الاختيار (D): خاطئ لأن `Slide 16` يذكر صراحةً إمكانية استخدام `Polling` لقراءة الحساسات والمنافذ التسلسلية، والمشكلة في الكفاءة والتأخير لا في عدم القدرة.'
      }
    },
    {
      num: 19,
      type: 'mcq',
      questionEn: 'How are hardware interrupts and software interrupts distinguished, and what classroom analogy describes interrupts?',
      options: {
        A: 'Hardware interrupts are generated by running programs, while software interrupts come from keyboards; analogy: teacher asks every student one by one',
        B: 'Hardware interrupts are triggered by external devices (such as keyboards), while software interrupts are generated by software components running on the processor; analogy: a student raises their hand to immediately get the teacher\'s attention',
        C: 'Hardware interrupts only occur in Von Neumann CPUs, while software interrupts only occur in Harvard MCUs; analogy: students whispering to each other',
        D: 'Hardware interrupts never pause the CPU\'s current activity, whereas software interrupts permanently halt the processor'
      },
      answer: 'B',
      hintAr: {
        questionExplain: 'السؤال يختبر الفرق بين المقاطعات العتادية `Hardware interrupts` والمقاطعات البرمجية `Software interrupts`، بالإضافة إلى تشبيه الفصل الدراسي للمقاطعات (`Slide 18`).',
        conceptClue: 'تذكّر: أي نوع تطلقه الأجهزة الخارجية مثل لوحة المفاتيح `Keyboards`؟ وأي نوع تولّده مكونات برمجية تعمل على المعالج؟ وفي الفصل، كيف يلفت الطالب انتباه المعلم فوراً دون أن يمر المعلم على كل طالب؟',
        watchOut: 'احذر من اختيار يعكس بين `Hardware` و `Software` أو يخلط تشبيه الـ `Polling` بتشبيه الـ `Interrupts`!'
      },
      whyEn: 'Slide 18 distinguishes hardware interrupts (triggered by external devices like keyboards) from software interrupts (generated by software components running on the processor), and compares interrupts to a student raising their hand to capture the teacher\'s attention immediately.',
      explanationAr: {
        questionExplain: 'يختبر السؤال نوعي المقاطعات (`Hardware` و `Software`) وتشبيه الفصل الدراسي الوارد في `Slide 18`.',
        summary: 'المقاطعات العتادية تطلقها أجهزة خارجية مثل لوحات المفاتيح، والبرمجية تولدها برامج تعمل على المعالج، وتشبيهها هو رفع الطالب يده لجذب انتباه المعلم فوراً بكفاءة أعلى.',
        details: [
          'المقاطعات العتادية `Hardware interrupts`: تنشأ بفعل أجهزة خارجية مثل لوحات المفاتيح `Keyboards` أو حساس لديه قيمة جديدة أو منفذ تسلسلي استقبل بيانات.',
          'المقاطعات البرمجية `Software interrupts`: تُولَّد بواسطة مكونات برمجية `Software components` تعمل على المعالج نفسه.',
          'عند وصول إشارة المقاطعة يتوقف الـ `CPU` عن نشاطه الحالي مؤقتاً لخدمة الجهاز المقاطع `Interrupting device`.',
          'تشبيه الفصل الدراسي (`Slide 18`): يشبه المقاطعة رفع الطالب ليده ليسأل سؤالاً، فيلفت انتباه المعلم فوراً دون الحاجة لفحص كل طالب على حدة، مما يجعل العملية أكثر كفاءة.'
        ],
        whyOthersWrong: '• الاختيار (A): خاطئ لأنه عكس تعريف المقاطعات العتادية والبرمجية وذكر تشبيه الـ `Polling` بدلاً من المقاطعات.\n• الاختيار (C): خاطئ لأنه لا توجد علاقة تقسم المقاطعات العتادية والبرمجية بين معماريتي `Von Neumann` و `Harvard`.\n• الاختيار (D): خاطئ لأن جوهر المقاطعة (عتادية أو برمجية) هو إيقاف المعالج لنشاطه الحالي مؤقتاً لمعالجة الحدث ثم العودة، وليس الإيقاف الدائم.'
      }
    },
    {
      num: 20,
      type: 'mcq',
      questionEn: 'Which list correctly identifies ALL FOUR advantages of interrupts highlighted in Lecture 5?',
      options: {
        A: 'Simplicity, Compatibility, Predictability, and Zero Complexity',
        B: 'Single shared bus, Flexible memory, High clock period, and Low duty cycle',
        C: 'Lower hardware count, No synchronization needed, Elimination of race conditions, and Fixed polling loops',
        D: 'Efficiency, Reduced Latency, Real-time Responsiveness, and Prioritization'
      },
      answer: 'D',
      hintAr: {
        questionExplain: 'السؤال يطلب القائمة الكاملة التي تجمع المزايا الأربع للمقاطعات `Interrupts` المذكورة في النصف العلوي من `Slide 19`.',
        conceptClue: 'تذكّر ما تكسبه المنظومة عند استخدام المقاطعات: المعالج يعمل على مهام أخرى أثناء الانتظار، ويستجيب بسرعة فائقة في الزمن الحقيقي، ويمكنه ترتيب الأحداث حسب أهميتها!',
        watchOut: 'احذر من خلط مزايا الـ `Polling` (`Slide 17`) مع مزايا الـ `Interrupts` (`Slide 19`)! وتذكّر أن المقاطعات تزيد التعقيد لا تلغيه.'
      },
      whyEn: 'Slide 19 explicitly lists four advantages of interrupts: Efficiency, Reduced Latency, Real-time Responsiveness, and Prioritization.',
      explanationAr: {
        questionExplain: 'يختبر السؤال حفظك وفهمك للمزايا الأربع لآلية المقاطعات `Interrupts` كما وردت في `Slide 19`.',
        summary: 'المزايا الأربع للمقاطعات هي: الكفاءة `Efficiency`، تقليل التأخير `Reduced Latency`، الاستجابة في الزمن الحقيقي `Real-time Responsiveness`، وتحديد الأولويات `Prioritization`.',
        details: [
          'الكفاءة `Efficiency`: يستطيع الـ `CPU` التركيز على مهام أخرى أثناء انتظار الأحداث الخارجية بدلاً من إهدار وقته في الفحص المستمر.',
          'تقليل التأخير `Reduced Latency`: تُخدَم الأجهزة فوراً بمجرد توفر بيانات للنقل، مما يحقق أزمنة استجابة أسرع.',
          'الاستجابة للزمن الحقيقي `Real-time Responsiveness`: تتيح ردود فعل فورية للأحداث الخارجية، وهي ضرورية في التطبيقات الحرجة زمنياً.',
          'الأولوية `Prioritization`: يمكن ترتيب أولويات المقاطعات بحيث يستجيب النظام للأحداث الأكثر أهمية أولاً ويضمن إنجاز المهام الأساسية سريعاً.'
        ],
        whyOthersWrong: '• الاختيار (A): خاطئ لأن البساطة والتوافقية وإمكانية التنبؤ هي مزايا `Polling` (`Slide 17`)، كما أن المقاطعات ليست خالية من التعقيد.\n• الاختيار (B): خاطئ لأنه يخلط مصطلحات معمارية `Von Neumann` وخصائص إشارة الساعة ولا علاقة له بمزايا المقاطعات.\n• الاختيار (C): خاطئ لأن المقاطعات تتطلب بالفعل آليات تزامن دقيقة وقد تسبب `Race conditions` إذا أُسيء التعامل معها.'
      }
    },
    {
      num: 21,
      type: 'mcq',
      questionEn: 'What disadvantage of interrupts occurs when improper interrupt handling makes the order of execution unpredictable, potentially causing unexpected system behavior?',
      options: {
        A: 'Race Conditions',
        B: 'Von Neumann Bottleneck',
        C: 'Clock Duty Cycle Drift',
        D: 'Polling Compatibility'
      },
      answer: 'A',
      hintAr: {
        questionExplain: 'السؤال يسأل عن اسم العيب المحدد من عيوب المقاطعات (`Slide 19`) الذي يحدث عند سوء التعامل مع المقاطعات فيصبح ترتيب التنفيذ غير قابل للتنبؤ.',
        conceptClue: 'تذكّر عيوب المقاطعات الثلاثة في `Slide 19`: `Complexity`، و `Task Interference`، والثالث يصف حالة "سباق" بين الأحداث تجعل ترتيب التنفيذ غير متوقع!',
        watchOut: 'ميّز بين `Task Interference` (تقييد التنفيذ المتزامن بسبب تشتيت انتباه المعالج المتكرر للمقاطعات) وبين المصطلح الخاص بترتيب التنفيذ غير المتوقع نتيجة سوء معالجة المقاطعات.'
      },
      whyEn: 'Slide 19 defines Race Conditions as a disadvantage of interrupts where improper handling causes the order of execution to become unpredictable, potentially leading to unexpected system behavior.',
      explanationAr: {
        questionExplain: 'يختبر السؤال التمييز الدقيق بين عيوب المقاطعات الثلاثة (`Complexity`، `Task Interference`، `Race Conditions`) في `Slide 19`.',
        summary: 'يُعرف العيب الناتج عن سوء معالجة المقاطعات والذي يجعل ترتيب التنفيذ غير متوقع ويسبب سلوكاً غير مرغوب باسم حالات السباق `Race Conditions`.',
        details: [
          'حالات السباق `Race Conditions` (`Slide 19`): تحدث بسبب المعالجة غير السليمة للمقاطعات، حيث يصبح ترتيب التنفيذ غير قابل للتنبؤ `Unpredictable` مما قد يسبب سلوكاً غير متوقع في النظام.',
          'التعقيد `Complexity`: تنفيذ وإدارة المقاطعات معقد ويتطلب آليات تزامن ومعالجة دقيقة خاصة في البيئات متعددة الأجهزة `Multi-device environments`.',
          'تداخل المهام `Task Interference`: في بعض الحالات تقيد المقاطعات التنفيذ المتزامن للمهام بسبب تحوّل انتباه الـ `CPU` المتكرر لمعالجة طلبات المقاطعة.'
        ],
        whyOthersWrong: '• الاختيار (B): خاطئ لأن `Von Neumann Bottleneck` مشكلة معمارية ناتجة عن مشاركة ناقل واحد بين التعليمات والبيانات وليست من عيوب المقاطعات.\n• الاختيار (C): خاطئ لأنه يشير لإشارة الساعة ولا علاقة له بسوء معالجة المقاطعات.\n• الاختيار (D): خاطئ لأن `Compatibility` من مزايا الـ `Polling` وليس من عيوب المقاطعات.'
      }
    },
    {
      num: 22,
      type: 'mcq',
      questionEn: 'An engineer is designing a battery-powered automotive airbag sensor that requires immediate, prioritized real-time response. Based on Lecture 5, which combination of processor type and event-handling mechanism is most appropriate?',
      options: {
        A: 'A desktop microprocessor with external cooling and continuous polling',
        B: 'A low-power microcontroller using prioritized interrupt-driven handling',
        C: 'A desktop microprocessor using a long-interval polling loop without interrupts',
        D: 'A microcontroller using continuous polling so the CPU never pauses its loop'
      },
      answer: 'B',
      hintAr: {
        questionExplain: 'سؤال تطبيقي يدمج بين اختيار الشريحة المناسبة (`Microprocessor` مقابل `Microcontroller`) واختيار آلية التعامل مع الأحداث (`Polling` مقابل `Interrupts`) لحساس سيارة يعمل بالبطارية ويتطلب استجابة فورية بأولوية عالية.',
        conceptClue: 'حلل المتطلبات في السؤال خطوة بخطوة: أولاً حساس سيارة وموفر للطاقة على بطارية (`Slides 3–4`) ← أيهما الأنسب؟ ثانياً استجابة فورية حرجة في الزمن الحقيقي `Real-time` مع أولوية `Prioritization` (`Slides 17 & 19`) ← أيهما الأنسب؟',
        watchOut: 'لا تكتفِ بالتحقق من نوع الشريحة فقط! حتى لو اختار أحد البدائل `Microcontroller` بشكل صحيح، افحص آلية التعامل مع الأحداث وتأكّد أنها لا تهدر البطارية ولا تُدخل تأخيراً حرجاً.'
      },
      whyEn: 'Slides 3–4 identify automotive sensors as a classic low-power microcontroller use case, and Slide 19 shows that interrupts provide energy efficiency, reduced latency, real-time responsiveness, and prioritization—whereas polling wastes power and is unsuitable for critical real-time applications (Slide 17).',
      explanationAr: {
        questionExplain: 'يختبر السؤال قدرتك على ربط مفاهيم المحاضرة الخامسة كلها لاختيار التصميم الهندسي الصحيح لتطبيق مدمج حرج في الزمن الحقيقي.',
        summary: 'الأنسب هو متحكم دقيق منخفض الطاقة `Microcontroller` مع آلية المقاطعات ذات الأولوية `Prioritized Interrupts` لضمان توفير البطارية والاستجابة الفورية الحرجة.',
        details: [
          'اختيار المعالج (`Slides 3–4`): حساسات السيارات `Automotive sensors` من أشهر تطبيقات الـ `Microcontroller` لانخفاض استهلاكه للطاقة وقدرته على العمل بالبطارية وانخفاض تكلفته ووجود منافذ و `ADCs` مدمجة.',
          'اختيار آلية الأحداث (`Slide 19`): المقاطعات `Interrupts` توفر كفاءة عالية في الطاقة، وتقليلاً للتأخير `Reduced Latency`، واستجابة فورية للزمن الحقيقي `Real-time Responsiveness`، وإمكانية إعطاء الأولوية القصوى `Prioritization` لحساس الوسادة الهوائية.',
          'في المقابل (`Slide 17`)، الـ `Polling` يهدر دورات المعالج والبطارية ويدخل تأخيراً قد يكون خطيراً في تطبيقات الزمن الحقيقي الحرجة.'
        ],
        whyOthersWrong: '• الاختيار (A): خاطئ لأن المعالج المكتبي يستهلك طاقة عالية ويحتاج تبريداً وتكلفته مرتفعة، كما أن `Polling` غير مناسب للزمن الحقيقي الحرج.\n• الاختيار (C): خاطئ لأن المعالج المكتبي غير مناسب لحساس سيارة، وطول فترة الـ `Polling` يزيد التأخير `Latency` بشكل خطير.\n• الاختيار (D): خاطئ لأن استخدام `Polling` المستمر يهدر الطاقة ويفتقد الاستجابة الفورية والأولويات المطلوبة للسلامة.'
      }
    },
    {
      num: 23,
      type: 'tf',
      questionEn: 'True or False: Microprocessors integrate built-in RAM, ROM, timers, and ADCs on a single chip, whereas microcontrollers contain only the CPU core and require external memory and I/O chips to function.',
      options: { T: 'True (صح)', F: 'False (غلط)' },
      answer: 'F',
      hintAr: {
        questionExplain: 'العبارة تزعم أن المعالج الدقيق `Microprocessor` يدمج الذاكرة والطرفيات على شريحة واحدة، بينما المتحكم الدقيق `Microcontroller` يحتوي فقط على نواة الـ `CPU` ويحتاج ذاكرة خارجية.',
        conceptClue: 'تذكّر المخطط الكتلي في `Slide 2` وبند `Integration` في `Slide 3`: أي منهما يُسمى `all-in-one mini-computer` وأي منهما يحتاج `RAM` و `ROM` خارجية؟',
        watchOut: 'انتبه لخدعة عكس المصطلحين في عبارات صح وغلط — اقرأ كل نصف من الجملة بتركيز شديد!'
      },
      whyEn: 'False (Slides 2–3): The statement reverses the two definitions; microcontrollers integrate RAM, ROM/Flash, timers, ADCs, and I/O on a single chip, while microprocessors contain only the processing core (ALU, CU, registers) and require external memory and I/O.',
      explanationAr: {
        questionExplain: 'تختبر العبارة التمييز بين مستوى التكامل الداخلي في `Microprocessor` و `Microcontroller` (`Slides 2–3`).',
        summary: 'العبارة خاطئة (False — غلط): العكس هو الصحيح؛ فالـ `Microcontroller` هو الذي يدمج الذاكرة والمؤقتات و `ADCs` والمنافذ على شريحة واحدة، بينما الـ `Microprocessor` يحتوي على نواة المعالجة فقط ويحتاج ذاكرة ومنافذ خارجية.',
        details: [
          'في `Slide 3`: الـ `Microprocessor` يحتوي فقط على نواة المعالجة (`ALU`, `Control Unit`, `Registers`) ويحتاج `RAM` و `ROM` و `I/O` خارجية ليعمل.',
          'أما الـ `Microcontroller` فيجمع النواة مع الذاكرة المدمجة (`RAM/ROM/Flash`) والمؤقتات و `ADCs` ومنافذ `I/O` على دائرة متكاملة واحدة.'
        ],
        whyOthersWrong: 'الاختيار (True — صح) خاطئ لأن العبارة عكست تماماً تعريف وخصائص كل من المعالج الدقيق والمتحكم الدقيق كما وردا في `Slides 2–3`.'
      }
    },
    {
      num: 24,
      type: 'tf',
      questionEn: 'True or False: Microcontrollers typically operate at kilohertz to megahertz (kHz–MHz) speeds, consume very low power suitable for battery operation, and run bare-metal code or a lightweight RTOS.',
      options: { T: 'True (صح)', F: 'False (غلط)' },
      answer: 'T',
      hintAr: {
        questionExplain: 'العبارة تصف ثلاث خصائص للمتحكمات الدقيقة `Microcontrollers`: نطاق السرعة (`kHz–MHz`)، وانخفاض استهلاك الطاقة المناسب للبطاريات، وتشغيل كود `Bare-metal` أو نظام `RTOS` خفيف.',
        conceptClue: 'راجع جدول المقارنة في `Slide 4` وبندي `Performance & Speed` و `Power & Cost` في `Slide 3` وتحقق من صحة كل خاصية من الخصائص الثلاث.',
        watchOut: 'تحقق من كل جزء في العبارة قبل الحكم: السرعة، والطاقة، ونظام التشغيل — هل يوجد أي خطأ خفي في أحدها؟'
      },
      whyEn: 'True (Slides 3–4): Microcontrollers operate in the kHz–MHz range, consume very low power (running on batteries), and execute dedicated tasks via bare-metal code or a lightweight RTOS.',
      explanationAr: {
        questionExplain: 'تختبر العبارة ثلاث خصائص أساسية للمتحكم الدقيق `Microcontroller` من `Slides 3–4`.',
        summary: 'العبارة صحيحة (True — صح): تعمل المتحكمات الدقيقة عادةً بسرعات `kHz–MHz` وتستهلك طاقة منخفضة جداً تناسب البطاريات وتعمل بكود مباشر `Bare-metal` أو نظام `RTOS` خفيف.',
        details: [
          'السرعة (`Slide 3`): `Operates at kilohertz to megahertz (kHz–MHz) speeds`.',
          'البرمجيات (`Slides 3–4`): نظام التشغيل اختياري أو غير موجود، إذ يشغّل `Bare-metal code` أو `Lightweight Real-Time Operating System (RTOS)`.',
          'الطاقة (`Slide 3`): `Consumes very low power, runs on batteries, and is inexpensive`.'
        ],
        whyOthersWrong: 'الاختيار (False — غلط) خاطئ لأن جميع الصفات الثلاث المذكورة في العبارة مطابقة حرفياً لجدول وشرح خصائص الـ `Microcontroller` في `Slides 3–4`.'
      }
    },
    {
      num: 25,
      type: 'tf',
      questionEn: 'True or False: In a Von Neumann architecture, the CPU can fetch an instruction and read or write data simultaneously because instructions and data travel over two separate buses.',
      options: { T: 'True (صح)', F: 'False (غلط)' },
      answer: 'F',
      hintAr: {
        questionExplain: 'العبارة تدّعي أن معمارية `Von Neumann` تتيح للـ `CPU` جلب تعليمة وقراءة أو كتابة بيانات في نفس الوقت لوجود ناقلين منفصلين.',
        conceptClue: 'تذكّر الفرق البصري في `Slide 5`: كم ذاكرة وكم ناقل `Bus` في معمارية `Von Neumann`؟ وماذا ينتج عن ذلك؟',
        watchOut: 'لا تخلط بين `Von Neumann` و `Harvard`! وجود ناقلين منفصلين والتنفيذ المتوازي للجلب والبيانات سمة معمارية أخرى.'
      },
      whyEn: 'False (Slides 5–6): Von Neumann architecture uses a single shared memory and a single bus for both instructions and data, so fetch and data access CANNOT overlap (causing the von Neumann bottleneck). Parallel fetch and data access via two buses belongs to Harvard architecture.',
      explanationAr: {
        questionExplain: 'تختبر العبارة التمييز الجوهري بين معماريتي `Von Neumann` و `Harvard` من حيث عدد النواقل وإمكانية التوازي (`Slides 5–6`).',
        summary: 'العبارة خاطئة (False — غلط): في معمارية `Von Neumann` تشترك التعليمات والبيانات في ذاكرة واحدة وناقل واحد، لذا لا يمكن للـ `CPU` جلب تعليمة والوصول للبيانات في الوقت نفسه.',
        details: [
          'تنص `Slides 5–6` صراحةً على أن معمارية `Von Neumann` تعتمد على `Shared memory and shared bus`، وبالتالي `instruction fetch and data access cannot overlap`.',
          'هذا القيد بالذات هو ما يُعرف باسم `von Neumann bottleneck`.',
          'أما وجود ناقلين منفصلين يسمحان بالتوازي بين جلب التعليمات والوصول للبيانات فهو خاص بمعمارية `Harvard`.'
        ],
        whyOthersWrong: 'الاختيار (True — صح) خاطئ لأن العبارة وصفت معمارية `Harvard` ونسبتها خطأً إلى معمارية `Von Neumann`.'
      }
    },
    {
      num: 26,
      type: 'tf',
      questionEn: 'True or False: Most modern general-purpose CPUs implement a modified Harvard architecture that presents a single memory space to programmers (like Von Neumann) while using separate internal instruction and data caches (like Harvard).',
      options: { T: 'True (صح)', F: 'False (غلط)' },
      answer: 'T',
      hintAr: {
        questionExplain: 'العبارة تصف كيف تدمج المعالجات الحديثة ذات الأغراض العامة بين `Von Neumann` و `Harvard` فيما يسمى `Modified Harvard Architecture`.',
        conceptClue: 'راجع الفقرة الأخيرة في `Slide 6`: ماذا يرى المبرمج؟ وما شكل الـ `Caches` الداخلية داخل المعالج؟',
        watchOut: 'تأكّد من أن الاتجاه غير معكوس: ذاكرة واحدة للمبرمج (`Von Neumann`)، وكاش منفصل داخلياً للتعليمات والبيانات (`Harvard`).'
      },
      whyEn: 'True (Slide 6): Modern general-purpose CPUs present a single unified memory to programmers (Von Neumann view) while internally separating instruction and data caches (Harvard performance).',
      explanationAr: {
        questionExplain: 'تختبر العبارة تعريف معمارية هارفارد المعدّلة `Modified Harvard Architecture` المذكورة في `Slide 6`.',
        summary: 'العبارة صحيحة (True — صح): المعالجات الحديثة للأغراض العامة تقدم ذاكرة موحدة للمبرمجين مثل `Von Neumann`، وتستخدم داخلياً كاش منفصلاً للتعليمات وآخر للبيانات مثل `Harvard`.',
        details: [
          'يذكر `Slide 6` نصاً: `They present a single memory to programmers, like Von Neumann, but use separate instruction and data caches internally, like Harvard (often called a modified Harvard architecture)`.',
          'بهذا التصميم يستفيد المبرمج من بساطة ومرونة الذاكرة الموحدة، ويستفيد المعالج داخلياً من ارتفاع الإنتاجية وتقليل عنق الزجاجة.'
        ],
        whyOthersWrong: 'الاختيار (False — غلط) خاطئ لأن هذا هو الوصف الدقيق والحرفي لمعمارية `Modified Harvard` كما ورد في `Slide 6`.'
      }
    },
    {
      num: 27,
      type: 'tf',
      questionEn: 'True or False: To define a clock signal in digital circuits, four pieces of information are needed: Clock Source, Clock Period, Duty Cycle, and Edge Times.',
      options: { T: 'True (صح)', F: 'False (غلط)' },
      answer: 'T',
      hintAr: {
        questionExplain: 'العبارة تذكر أن تعريف إشارة الساعة يتطلب أربعة معطيات محددة: `Clock Source` و `Clock Period` و `Duty Cycle` و `Edge Times`.',
        conceptClue: 'تذكّر آخر نقطة في `Slide 7` حول كيفية تعريف إشارة الساعة `Clock Signal` في الدوائر الرقمية.',
        watchOut: 'راجع الأسماء الأربعة بدقة وتأكّد أنه لم يُستبدل أي منها بمصطلح غريب عن إشارة الساعة.'
      },
      whyEn: 'True (Slide 7): Defining a clock requires providing Clock Source, Clock Period, Duty Cycle, and Edge Times.',
      explanationAr: {
        questionExplain: 'تختبر العبارة المعطيات الأربعة اللازمة لتعريف إشارة الساعة الواردة في `Slide 7`.',
        summary: 'العبارة صحيحة (True — صح): المعطيات الأربعة المطلوبة لتعريف إشارة الساعة هي بالضبط `Clock Source` و `Clock Period` و `Duty Cycle` و `Edge Times`.',
        details: [
          'تذكر النقطة الثالثة في `Slide 7` نصاً: `To define a clock we need to provide the following information: Clock Source, Clock period, duty cycle, and Edge times`.',
          'إشارة الساعة هي نبض القلب للدوائر الرقمية الذي يزامن معالجة البيانات ونقلها في الوقت الصحيح.'
        ],
        whyOthersWrong: 'الاختيار (False — غلط) خاطئ لأن العناصر الأربعة المذكورة مطابقة تماماً لنص `Slide 7` دون أي زيادة أو نقصان.'
      }
    },
    {
      num: 28,
      type: 'tf',
      questionEn: 'True or False: One clock cycle consists of two HIGH periods and one LOW period, and increasing the clock frequency causes the clock period (T) to increase proportionally.',
      options: { T: 'True (صح)', F: 'False (غلط)' },
      answer: 'F',
      hintAr: {
        questionExplain: 'العبارة تطرح ادعاءين حول إشارة الساعة: الأول أن الدورة الواحدة تحتوي فترتي `HIGH` وفترة `LOW`، والثاني أن زيادة التردد تزيد الزمن الدوري `T` طردياً.',
        conceptClue: 'تذكّر `Slides 8–10`: مما تتكون دورة الساعة الواحدة؟ وفي القانون `T = 1 / f`، هل العلاقة بين `T` و `f` طردية أم عكسية؟',
        watchOut: 'حتى لو بدا الجزء الأول أو الثاني مألوفاً، افحص كليهما! وجود خطأ واحد يكفي لجعل العبارة كلها خاطئة.'
      },
      whyEn: 'False (Slides 8–10): Both parts are wrong—a clock cycle consists of ONE HIGH period and ONE LOW period, and since T = 1 / f, increasing frequency DECREASES the clock period T inversely.',
      explanationAr: {
        questionExplain: 'تختبر العبارة مكونات دورة الساعة الواحدة والعلاقة الرياضية بين التردد والزمن الدوري (`Slides 8–10`).',
        summary: 'العبارة خاطئة (False — غلط): دورة الساعة تتكون من فترة `HIGH` واحدة وفترة `LOW` واحدة فقط، كما أن زيادة التردد تقلل الزمن الدوري `T` لأن العلاقة عكسية (`T = 1 / f`).',
        details: [
          'وفقاً لـ `Slide 8`: تتكون دورة الساعة الواحدة `Clock cycle` من `One HIGH period` و `One LOW period` فقط (وليس فترتي `HIGH`).',
          'وفقاً لـ `Slides 9–10`: العلاقة `T = 1 / f` علاقة عكسية؛ فكلما ارتفع التردد `f` زاد عدد الدورات في الثانية وقصُر زمن الدورة الواحدة `T`.'
        ],
        whyOthersWrong: 'الاختيار (True — صح) خاطئ لأن كلا شطري العبارة غير صحيحين؛ فالدورة تشمل `HIGH` واحدة فقط، وزيادة التردد تُنقص `T` لا تزيده.'
      }
    },
    {
      num: 29,
      type: 'tf',
      questionEn: 'True or False: The Arduino Uno uses an ATmega328P microcontroller running at a clock frequency of 16 MHz, which means its clock signal generates 16,000,000 cycles per second.',
      options: { T: 'True (صح)', F: 'False (غلط)' },
      answer: 'T',
      hintAr: {
        questionExplain: 'العبارة تذكر اسم المتحكم الدقيق في لوحة `Arduino Uno` (`ATmega328P`) وتردد ساعته (`16 MHz`) وعدد الدورات الناتجة كل ثانية (`16,000,000`).',
        conceptClue: 'تذكّر المثال الرقمي في أسفل `Slide 11` والصورة في `Slide 14`: هل فعلاً `16 MHz` تعني `16` مليون دورة في الثانية، واسم الشريحة `ATmega328P`؟',
        watchOut: 'عدّ الأصفار كويس في `16,000,000`! الميجا `MHz` تعادل `1,000,000` (`6` أصفار).'
      },
      whyEn: 'True (Slides 11 & 14): Slide 11 explicitly states that the Arduino Uno uses an ATmega328P microcontroller with a 16 MHz clock frequency, generating 16,000,000 cycles/second.',
      explanationAr: {
        questionExplain: 'تختبر العبارة المواصفة الواقعية لمتحكم `Arduino Uno` وتحويل تردد `16 MHz` إلى دورات في الثانية (`Slide 11`).',
        summary: 'العبارة صحيحة (True — صح): تستخدم لوحة `Arduino Uno` متحكم `ATmega328P` بتردد `16 MHz`، وهو ما يولّد `16,000,000` دورة ساعة كل ثانية.',
        details: [
          'النص الحرفي في `Slide 11`: `The Arduino Uno uses an ATmega328P microcontroller with a clock frequency of 16 MHz. This means that its clock signal generates: 16,000,000 cycles/second`.',
          'بما أن `1 MHz = 1,000,000 cycles/second` فإن `16 MHz = 16 × 1,000,000 = 16,000,000 cycles/second`.',
          'يظهر المذبذب البلوري الخارجي الخاص بهذه الساعة محاطاً بدائرة في صورة لوحة `Arduino Uno` بـ `Slide 14`.'
        ],
        whyOthersWrong: 'الاختيار (False — غلط) خاطئ لأن اسم المتحكم `ATmega328P` والتردد `16 MHz` وعدد الدورات `16,000,000` جميعها صحيحة ومطابقة حرفياً لـ `Slide 11`.'
      }
    },
    {
      num: 30,
      type: 'tf',
      questionEn: 'True or False: A clock waveform with period T = 10 units that stays HIGH from t = 0 to t = 5 and LOW from t = 5 to t = 10 has a 70% duty cycle.',
      options: { T: 'True (صح)', F: 'False (غلط)' },
      answer: 'F',
      hintAr: {
        questionExplain: 'العبارة تعطيك موجة دورية زمنها الكلي `T = 10` وتبقى `HIGH` من `t = 0` إلى `t = 5` وتدّعي أن نسبة التشغيل `Duty Cycle` لها هي `70%`.',
        conceptClue: 'طبّق القانون سريعاً: `Duty Cycle = (High time / T) × 100%`. ما ناتج `(5 / 10) × 100%`؟',
        watchOut: 'قارن بين الرسمتين في `Slide 13` ولا تخلط بين موجة `50%` وموجة `70%`!'
      },
      whyEn: 'False (Slide 13): With High duration = 5 and T = 10, Duty Cycle = (5 / 10) × 100% = 50% (not 70%; a 70% duty cycle stays HIGH from t = 0 to t = 7).',
      explanationAr: {
        questionExplain: 'تختبر العبارة حساب نسبة التشغيل `Duty Cycle` مقارنةً بالموجتين المعروضتين في `Slide 13`.',
        summary: 'العبارة خاطئة (False — غلط): عندما تكون مدة الـ `HIGH` تساوي `5` من إجمالي دورة `T = 10` تكون نسبة التشغيل `(5 / 10) × 100% = 50%` وليست `70%`.',
        details: [
          'بحساب الصيغة: `Duty Cycle = (High duration / T) × 100% = (5 / 10) × 100% = 50%`.',
          'هذه الموجة هي تحديداً الرسم الأيسر في `Slide 13` بعنوان `50% duty cycle` حيث تتساوى مدة الـ `HIGH` (`5`) مع مدة الـ `LOW` (`5`).',
          'أما نسبة `70%` (الرسم الأيمن في `Slide 13`) فتتطلب أن تظل الإشارة `HIGH` من `t = 0` حتى `t = 7` ثم `LOW` من `7` إلى `10`.'
        ],
        whyOthersWrong: 'الاختيار (True — صح) خاطئ لأن `(5 / 10) × 100%` يساوي `50%` وليس `70%`.'
      }
    },
    {
      num: 31,
      type: 'tf',
      questionEn: 'True or False: Two key advantages of polling are that it works on systems lacking interrupt support (compatibility) and offers predictable behavior because checks occur at regular intervals.',
      options: { T: 'True (صح)', F: 'False (غلط)' },
      answer: 'T',
      hintAr: {
        questionExplain: 'العبارة تذكر ميزتين للـ `Polling`: التوافق مع الأنظمة التي لا تدعم المقاطعات `Compatibility`، وإمكانية التنبؤ بالسلوك `Predictability` لانتظام فترات الفحص.',
        conceptClue: 'تذكّر قائمة مزايا الـ `Polling` الثلاث في `Slide 17`: `Simplicity` و `Compatibility` و `Predictability` — هل الوصف في العبارة مطابق لهما؟',
        watchOut: 'لا تستعجل وتظن أن الـ `Polling` كله عيوب! رغم استهلاكه للموارد، فإن له ثلاث مزايا محددة بوضوح في السلايد.'
      },
      whyEn: 'True (Slide 17): Compatibility (working on platforms without interrupt-driven mechanisms) and Predictability (regular checking intervals that can be fine-tuned) are explicitly listed among the three advantages of polling.',
      explanationAr: {
        questionExplain: 'تختبر العبارة فهمك لميزتي `Compatibility` و `Predictability` من مزايا آلية الـ `Polling` (`Slide 17`).',
        summary: 'العبارة صحيحة (True — صح): يتميز الـ `Polling` بالتوافقية مع الأنظمة غير الداعمة للمقاطعات، وبإمكانية التنبؤ بالسلوك نتيجة الفحص على فترات منتظمة.',
        details: [
          'التوافقية `Compatibility` (`Slide 17`): يمكن تشغيل الـ `Polling` على أنظمة لا تدعم المقاطعات، مما يجعله قابلاً للاستخدام عبر منصات متعددة.',
          'إمكانية التنبؤ `Predictability` (`Slide 17`): لأن النظام يتحقق من البيانات على فترات منتظمة `Regular intervals`، يمكن التنبؤ بسلوكه وضبطه لمتطلبات أداء محددة.',
          'تُضاف إليهما ميزة ثالثة هي البساطة `Simplicity` في التنفيذ والتحكم.'
        ],
        whyOthersWrong: 'الاختيار (False — غلط) خاطئ لأن كلا الميزتين مذكورتان نصاً وتفصيلاً ضمن `Advantages of polling` في `Slide 17`.'
      }
    },
    {
      num: 32,
      type: 'tf',
      questionEn: 'True or False: Polling is the most power-efficient mechanism and is ideal for critical real-time systems because the CPU rests on other tasks until a device raises a signal.',
      options: { T: 'True (صح)', F: 'False (غلط)' },
      answer: 'F',
      hintAr: {
        questionExplain: 'العبارة تدّعي أن الـ `Polling` هو الأوفر للطاقة والأمثل لأنظمة الزمن الحقيقي الحرجة لأن المعالج يتفرغ لمهام أخرى حتى يرسل الجهاز إشارة.',
        conceptClue: 'تأمل جيداً: أي آلية يظل فيها الـ `CPU` يدور في حلقة استعلام مستمرة ويهدر دورات وطاقة (`Slide 17`)؟ وأي آلية يتفرغ فيها الـ `CPU` لمهام أخرى حتى يرسل الجهاز إشارة (`Slide 19`)؟',
        watchOut: 'الوصف في الجملة يبدو جميلاً ومنطقياً جداً — لكنه يصف الـ `Interrupts` وليس الـ `Polling`!'
      },
      whyEn: 'False (Slides 17 & 19): Polling constantly consumes CPU cycles, wastes power, adds latency, and may be unsuitable for critical real-time applications. Letting the CPU focus on other tasks until signaled describes Interrupts.',
      explanationAr: {
        questionExplain: 'تختبر العبارة التفريق بين خصائص الـ `Polling` (`Slide 17`) وخصائص الـ `Interrupts` (`Slide 19`) من ناحية الطاقة والزمن الحقيقي.',
        summary: 'العبارة خاطئة (False — غلط): الـ `Polling` يهدر دورات المعالج والطاقة وقد لا يناسب أنظمة الزمن الحقيقي الحرجة؛ أما تفرغ الـ `CPU` لمهام أخرى حتى تأتي إشارة فهذا وصف الـ `Interrupts`.',
        details: [
          'في `Slide 17`، يُصنّف الـ `Polling` بأنه `Resource Intensive` (يستهلك دورات `CPU` ويهدر الطاقة) وله `Latency` عالية، ولا يناسب التطبيقات الحرجة في الزمن الحقيقي.',
          'في المقابل، `Slide 19` يوضح أن `Interrupts` هي التي تمنح الكفاءة `Efficiency` لأن الـ `CPU` يركز على مهام أخرى أثناء انتظار الأحداث الخارجية، وتوفر استجابة فورية للزمن الحقيقي.'
        ],
        whyOthersWrong: 'الاختيار (True — صح) خاطئ لأن العبارة نسبت مزايا المقاطعات `Interrupts` خطأً إلى آلية الـ `Polling`.'
      }
    },
    {
      num: 33,
      type: 'tf',
      questionEn: 'True or False: All interrupts in a computer system are hardware-based and can only be triggered by external devices; software running on the processor cannot generate interrupts.',
      options: { T: 'True (صح)', F: 'False (غلط)' },
      answer: 'F',
      hintAr: {
        questionExplain: 'العبارة تحصر جميع المقاطعات في النوع العتادي `Hardware-based` من الأجهزة الخارجية فقط، وتنفي قدرة البرمجيات على توليد مقاطعات.',
        conceptClue: 'راجع النقطة الثالثة في `Slide 18`: ما هما نوعا المقاطعات المذكوران في المحاضرة؟',
        watchOut: 'انتبه لكلمات الإطلاق والحصر مثل `All` و `only` و `cannot` — غالباً ما تكون مؤشراً على فخ في أسئلة صح وغلط!'
      },
      whyEn: 'False (Slide 18): Interrupts can be either hardware-based (triggered by external devices like keyboards) OR software-based (generated by software components running on the processor).',
      explanationAr: {
        questionExplain: 'تختبر العبارة تصنيف المقاطعات إلى عتادية وبرمجية كما ورد في `Slide 18`.',
        summary: 'العبارة خاطئة (False — غلط): المقاطعات نوعان؛ عتادية `Hardware interrupts` تطلقها أجهزة خارجية، وبرمجية `Software interrupts` تولّدها مكونات برمجية تعمل على المعالج.',
        details: [
          'تنص النقطة الثالثة في `Slide 18` صراحةً: `Interrupts can be either hardware or software based`.',
          'المقاطعات العتادية `Hardware interrupts` تطلقها أجهزة خارجية مثل لوحات المفاتيح `Keyboards`.',
          'المقاطعات البرمجية `Software interrupts` تولّدها مكونات برمجية `Software components` قيد التشغيل على المعالج نفسه.'
        ],
        whyOthersWrong: 'الاختيار (True — صح) خاطئ لأن المقاطعات ليست مقتصرة على العتاد الخارجي بل تشمل أيضاً المقاطعات البرمجية `Software interrupts`.'
      }
    },
    {
      num: 34,
      type: 'tf',
      questionEn: 'True or False: Improper handling of interrupts can lead to race conditions, where the order of execution becomes unpredictable and may cause unexpected system behavior.',
      options: { T: 'True (صح)', F: 'False (غلط)' },
      answer: 'T',
      hintAr: {
        questionExplain: 'العبارة تذكر أن سوء التعامل مع المقاطعات قد يؤدي إلى حالات سباق `Race Conditions` تجعل ترتيب التنفيذ غير متوقع وتسبب سلوكاً غير متوقع للنظام.',
        conceptClue: 'تذكّر النقطة الأخيرة في `Disadvantages of interrupts` بـ `Slide 19` وتعريفها لـ `Race Conditions`.',
        watchOut: 'تأكّد من أن هذا العيب يخص فعلاً الـ `Interrupts` وأن التعريف المذكور لـ `Race Conditions` صحيح ودقيق.'
      },
      whyEn: 'True (Slide 19): Race conditions are explicitly listed as a disadvantage of interrupts—improper handling makes execution order unpredictable and can cause unexpected system behavior.',
      explanationAr: {
        questionExplain: 'تختبر العبارة أحد العيوب الرئيسية الثلاثة للمقاطعات الواردة في `Slide 19`.',
        summary: 'العبارة صحيحة (True — صح): سوء إدارة المقاطعات قد يسبب حالات سباق `Race Conditions` تؤدي لترتيب تنفيذ غير قابل للتنبؤ وسلوك غير متوقع في النظام.',
        details: [
          'تذكر النقطة الثالثة من عيوب المقاطعات في `Slide 19` حرفياً: `Improper handling of interrupts can lead to race conditions, where the order of execution becomes unpredictable, potentially causing unexpected behavior in the system`.',
          'إلى جانب `Race Conditions`، تذكر المحاضرة عيبين آخرين للمقاطعات هما: التعقيد `Complexity` وتداخل المهام `Task Interference`.'
        ],
        whyOthersWrong: 'الاختيار (False — غلط) خاطئ لأن هذه العبارة مطابقة تماماً لتعريف `Race Conditions` كعيب من عيوب المقاطعات في `Slide 19`.'
      }
    }
  ],
  problems: [
    {
      id: "5.1",
      kind: "notebook",
      slideRef: "Slides 7–11 & 14",
      shortLabelAr: "ساعة Arduino Uno (16 MHz) والزمن الدوري T",
      titleEn: "Clock Signal Parameters, Frequency Table & Arduino Uno (ATmega328P, 16 MHz External Crystal) Worked Example",
      titleAr: "إشارة الساعة (Clock Signal) وجدول الترددات — المثال المحلول للوحة Arduino Uno بتردد 16 MHz",
      givenEn: "From Slides 7–11 & 14: A clock signal is defined by four parameters (Clock Source, Clock Period, Duty Cycle, and Edge Times), and one complete clock cycle consists of one HIGH period plus one LOW period. The Arduino Uno uses an ATmega328P microcontroller clocked by an external 16 MHz metal quartz crystal oscillator (highlighted on the board photo in Slide 14) with clock frequency f = 16 MHz (Slide 11).",
      requiredEn: "1) Reproduce the Slide 11 frequency–meaning table (1 Hz, 1 kHz, 1 MHz, 16 MHz) and compute the corresponding clock period T for each row. 2) Compute the exact number of clock cycles generated per second by the Arduino Uno ATmega328P. 3) Compute the exact duration of one clock period T in seconds (s), microseconds (µs), and nanoseconds (ns). 4) Compute how many clock cycles occur in 1 ms and in 1 µs, and find the total duration of 1,000 clock cycles.",
      dataBlocks: [
        {
          type: "table",
          headers: ["Frequency (Slide 11)", "Meaning (Exact Slide 11 Text)", "Scientific Notation (Hz)", "Clock Period T = 1 / f"],
          rows: [
            ["1 Hz", "1 cycle per second", "1 × 10⁰ Hz", "1 s"],
            ["1 kHz", "1,000 cycles per second", "1 × 10³ Hz", "1 ms (10⁻³ s)"],
            ["1 MHz", "1,000,000 cycles per second", "1 × 10⁶ Hz", "1 µs (10⁻⁶ s)"],
            ["16 MHz (Arduino Uno)", "16,000,000 cycles per second", "16 × 10⁶ Hz", "62.5 ns (0.0625 µs)"]
          ]
        },
        {
          type: "table",
          headers: ["Clock Definition Parameter (Slide 7)", "Arduino Uno (ATmega328P) Detail (Slides 8–14)"],
          rows: [
            ["Clock Source", "External 16.000 MHz quartz crystal oscillator (circled in yellow on Slide 14)"],
            ["Clock Cycle (Slide 8)", "1 complete repetition = One HIGH period + One LOW period"],
            ["Clock Frequency (f)", "16 MHz = 16,000,000 cycles/second (Slide 11)"],
            ["Clock Period (T)", "T = 1 / F = 6.25 × 10⁻⁸ s = 0.0625 µs = 62.5 ns (Slide 9)"]
          ]
        }
      ],
      formulas: [
        {
          labelEn: "Clock Period from Frequency (Slide 9 Red Box)",
          math: "T = 1 / F = 1 / f",
          latex: "T = \\frac{1}{F} = \\frac{1}{f}",
          noteAr: "الزمن الدوري `T` هو الزمن اللازم لإكمال دورة ساعة كاملة واحدة (`HIGH + LOW`) ويُقاس بالثانية (`s`) أو أجزائها (`ms`, `µs`, `ns`)."
        },
        {
          labelEn: "Clock Frequency from Period (Slide 10 Formula)",
          math: "f = 1 / T   (measured in Hertz, Hz = cycles/second)",
          latex: "f = \\frac{1}{T} \\quad \\left(\\text{unit: } \\text{Hz} = \\text{cycles/s}\\right)",
          noteAr: "التردد `f` هو عدد دورات الساعة في الثانية الواحدة؛ كلما زاد التردد زادت سرعة عمل الدائرة الرقمية (`Slide 10`)."
        },
        {
          labelEn: "Cycle Count & Elapsed Time Relation",
          math: "N_cycles = f × Δt = Δt / T   ⇔   Δt = N_cycles × T",
          latex: "N_{\\text{cycles}} = f \\times \\Delta t = \\frac{\\Delta t}{T}, \\qquad \\Delta t = N_{\\text{cycles}} \\times T",
          noteAr: "لحساب عدد الدورات خلال زمن معين `Δt` نضرب التردد في الزمن (بوحدة الثواني)، ولحساب زمن `N` دورة نضرب عدد الدورات في الزمن الدوري `T`."
        }
      ],
      examSteps: [
        {
          titleEn: "Step 1: Verify the Four Clock Parameters & Arduino Uno Clock Source (Slides 7, 8 & 14)",
          textEn: "From Slide 7, any clock signal is fully specified by: (1) Clock Source, (2) Clock Period, (3) Duty Cycle, and (4) Edge Times. On the Arduino Uno hardware board (Slide 14), the yellow circle highlights the external 16 MHz metallic crystal oscillator that feeds the ATmega328P microcontroller. Each cycle consists of one HIGH period and one LOW period (Slide 8).",
          math: "Clock Source = 16 MHz external crystal (ATmega328P)  ⇒  1 cycle = 1 HIGH + 1 LOW",
          latex: "\\text{Clock Source} = 16\\text{ MHz external crystal (ATmega328P)}, \\qquad 1\\text{ cycle} = T_{\\text{HIGH}} + T_{\\text{LOW}}",
          table: null
        },
        {
          titleEn: "Step 2: Convert 16 MHz to Clock Cycles per Second (Slide 11 Worked Example)",
          textEn: "Using the Slide 11 table where 1 MHz = 1,000,000 cycles/second (10^{6} Hz), multiply 16 by 10^{6} to find the exact number of clock cycles generated every second.",
          math: "f = 16 MHz = 16 × 1,000,000 Hz = 16 × 10^{6} Hz = 16,000,000 cycles/second",
          latex: "f = 16\\text{ MHz} = 16 \\times 10^{6}\\text{ Hz} = 16{,}000{,}000\\text{ cycles/second}",
          table: null
        },
        {
          titleEn: "Step 3: Calculate One Clock Period T in s, µs, and ns (Slides 9–11)",
          textEn: "Apply T = 1 / f from Slide 9, then convert seconds to microseconds (× 10^{6}) and nanoseconds (× 10^{9}).",
          math: "T = 1 / (16 × 10^{6} Hz) = (1/16) × 10^{-6} s = 0.0625 × 10^{-6} s = 6.25 × 10^{-8} s = 0.0625 µs = 62.5 ns",
          latex: "\\begin{aligned} T &= \\frac{1}{f} = \\frac{1}{16 \\times 10^{6}\\text{ Hz}} = 0.0625 \\times 10^{-6}\\text{ s} = 6.25 \\times 10^{-8}\\text{ s} \\\\ T &= 0.0625\\;\\mu\\text{s} = 0.0625 \\times 10^{3}\\text{ ns} = 62.5\\text{ ns} \\end{aligned}",
          table: null
        },
        {
          titleEn: "Step 4: Compute Cycles in Standard Time Windows & Duration of 1,000 Cycles",
          textEn: "Use N = f × Δt for 1 s, 1 ms (10^{-3} s), and 1 µs (10^{-6} s), and use Δt = N × T for N = 1,000 cycles.",
          math: "In 1 ms: N = 16×10^{6} × 10^{-3} = 16,000 cycles;  In 1 µs: N = 16 cycles;  1,000 cycles: Δt = 1,000 × 62.5 ns = 62,500 ns = 62.5 µs",
          latex: "\\begin{aligned} N(1\\text{ ms}) &= (16 \\times 10^{6}) \\times 10^{-3} = 16{,}000\\text{ cycles}, \\qquad N(1\\;\\mu\\text{s}) = (16 \\times 10^{6}) \\times 10^{-6} = 16\\text{ cycles} \\\\ \\Delta t(1{,}000\\text{ cycles}) &= 1{,}000 \\times 62.5\\text{ ns} = 62{,}500\\text{ ns} = 62.5\\;\\mu\\text{s} \\end{aligned}",
          table: {
            type: "table",
            headers: ["Time Window / Target", "Calculation", "Exact Result (Arduino Uno @ 16 MHz)"],
            rows: [
              ["Δt = 1 s", "16 × 10⁶ × 1", "16,000,000 cycles"],
              ["Δt = 1 ms (10⁻³ s)", "16 × 10⁶ × 10⁻³", "16,000 cycles"],
              ["Δt = 1 µs (10⁻⁶ s)", "16 × 10⁶ × 10⁻⁶", "16 cycles"],
              ["N = 1 cycle", "1 / (16 × 10⁶ s)", "62.5 ns (0.0625 µs)"],
              ["N = 1,000 cycles", "1,000 × 62.5 ns", "62,500 ns = 62.5 µs"]
            ]
          }
        }
      ],
      finalAnswerEn: "Arduino Uno (ATmega328P @ 16 MHz external crystal): f = 16,000,000 cycles/second; T = 6.25 × 10^{-8} s = 0.0625 µs = 62.5 ns; 16,000 cycles/ms; 16 cycles/µs; 1,000 cycles take 62.5 µs.",
      finalAnswerLatex: "f = 16{,}000{,}000\\text{ cycles/s}, \\quad T = 62.5\\text{ ns} = 0.0625\\;\\mu\\text{s}, \\quad N(1\\text{ ms}) = 16{,}000\\text{ cycles}",
      finalAnswerAr: "متحكم `ATmega328P` في `Arduino Uno` بتردد `16 MHz` يولّد `16,000,000` دورة في الثانية، وزمن الدورة الواحدة `T = 62.5 ns` (أو `0.0625 µs`)، وينفذ `16,000` دورة في كل مللي ثانية و `16` دورة في كل ميكروثانية.",
      explanationAr: {
        overview: "المثال ده هو التطبيق الأساسي المباشر من `Slides 7–11 & 14` على لوحة `Arduino Uno` بمتحكم `ATmega328P` والمذبذب البلوري الخارجي `16 MHz` المحاط بدائرة صفراء في `Slide 14`. بيلخص إزاي تحوّل التردد لعدد دورات في الثانية وتحسب الزمن الدوري `T` بدقة من غير غلطات في الوحدات.",
        steps: [
          "الخطوة 1: احفظ المعطيات الأربعة التي تعرّف أي إشارة ساعة (`Slide 7`): مصدر الساعة `Clock Source`، الزمن الدوري `Clock Period`، نسبة التشغيل `Duty Cycle`، وأزمنة الحواف `Edge Times`. ومصدر ساعة الـ `Arduino Uno` هو بلورة كوارتز خارجية `16 MHz` (`Slide 14`).",
          "الخطوة 2: بما أن `1 MHz = 1,000,000 Hz` (`Slide 11`)، إذن `16 MHz = 16,000,000 cycles/second` (ستة عشر مليون دورة في الثانية).",
          "الخطوة 3: نحسب الزمن الدوري `T = 1 / f = 1 / (16 × 10⁶)`. اختصار ذهني سريع جداً: مقلوب الـ `MHz` يعطي `µs` مباشرة! يعني `T = (1 / 16) µs = 0.0625 µs`. وللتحويل إلى نانوثانية نضرب في `1,000` فنحصل على `62.5 ns`.",
          "الخطوة 4: لحساب عدد الدورات في `1 ms` نقسم دورات الثانية على `1,000` فيكون الناتج `16,000` دورة، وفي `1 µs` نقسم على مليون فيكون `16` دورة فقط، وزمن `1,000` دورة هو `1,000 × 62.5 ns = 62.5 µs`."
        ],
        examTip: "فخان مشهوران جداً في الامتحان: (1) أوعى تكتب `T = 16 ns`! رقم `16` هو التردد `f` وليس الزمن الدوري — لازم تقسم `1 / 16 = 0.0625` فتطلع `62.5 ns`! (2) انتبه لعدد الأصفار: `16,000` دورة/ثانية هي `16 kHz` وليست `16 MHz` (`16,000,000`)."
      }
    },
    {
      id: "5.2",
      kind: "notebook",
      slideRef: "Slides 3–4 & 9–11",
      shortLabelAr: "تحويلات الوحدات (Hz↔GHz و s↔ns) وحساب f و T",
      titleEn: "Complete Frequency & Period Unit-Conversion Table (Hz / kHz / MHz / GHz ↔ s / ms / µs / ns) & Bidirectional Timing Calculations",
      titleAr: "جدول تحويلات الوحدات الكامل وحساب التردد f من الزمن الدوري T والعكس وحساب عدد الدورات في زمن محدد",
      givenEn: "Solve the following microcontroller and microprocessor clock timing problems based on Slides 3–4 & 9–11: (a) A microcontroller clock signal has period T = 0.5 ms (500 µs); find its clock frequency f (and contrast it with T = 0.5 µs). (b) Compute the exact clock period T across microcontroller frequencies (1 kHz, 1 MHz, 8 MHz, 16 MHz) and a desktop microprocessor frequency (2 GHz, Slides 3–4), and compute how many times faster the 2 GHz clock is than the 16 MHz Arduino Uno. (c) Calculate (i) how many clock cycles a 16 MHz clock generates in Δt = 2.5 ms, and (ii) how long 100 cycles take at f = 2 kHz (T = 0.5 ms).",
      requiredEn: "Present the exact reciprocal SI prefix conversion table (Hz, kHz, MHz, GHz ↔ s, ms, µs, ns), then solve parts (a), (b), and (c) step by step showing all powers of 10.",
      dataBlocks: [
        {
          type: "table",
          headers: ["Frequency Unit", "Value in Hz", "Reciprocal Period Unit", "Value in Seconds (s)", "Direct Reciprocal Shortcut"],
          rows: [
            ["1 Hz", "10⁰ = 1 Hz", "1 s", "10⁰ = 1 s", "1 / (x Hz) = (1/x) s"],
            ["1 kHz", "10³ = 1,000 Hz", "1 ms", "10⁻³ = 0.001 s", "1 / (x kHz) = (1/x) ms"],
            ["1 MHz", "10⁶ = 1,000,000 Hz", "1 µs", "10⁻⁶ = 0.000001 s", "1 / (x MHz) = (1/x) µs"],
            ["1 GHz", "10⁹ = 1,000,000,000 Hz", "1 ns", "10⁻⁹ = 0.000000001 s", "1 / (x GHz) = (1/x) ns"]
          ]
        }
      ],
      formulas: [
        {
          labelEn: "Fundamental Reciprocal Formulas (Slides 9–10)",
          math: "T = 1 / f   and   f = 1 / T",
          latex: "T = \\frac{1}{f}, \\qquad f = \\frac{1}{T}",
          noteAr: "دائماً حوّل `T` إلى الثواني (`s`) لإيجاد `f` بالهرتز (`Hz`)، أو استخدم أزواج التحويل السريع أدناه للتحقق الفوري."
        },
        {
          labelEn: "Reciprocal SI Unit Pairs (Powers of 10)",
          math: "1 / (1 ms) = 1 kHz,   1 / (1 µs) = 1 MHz,   1 / (1 ns) = 1 GHz",
          latex: "\\frac{1}{10^{-3}\\text{ s}} = 10^{3}\\text{ Hz} = 1\\text{ kHz}, \\quad \\frac{1}{10^{-6}\\text{ s}} = 10^{6}\\text{ Hz} = 1\\text{ MHz}, \\quad \\frac{1}{10^{-9}\\text{ s}} = 10^{9}\\text{ Hz} = 1\\text{ GHz}",
          noteAr: "قاعدة ذهبية تحميك من أخطاء الأصفار: `ms ↔ kHz`، و `µs ↔ MHz`، و `ns ↔ GHz`!"
        },
        {
          labelEn: "Clock-Speed Ratio & Cycle Window Equations",
          math: "Ratio = f_CPU / f_MCU = T_MCU / T_CPU,   N = f × Δt,   Δt = N × T",
          latex: "\\text{Speed Ratio} = \\frac{f_{\\text{CPU}}}{f_{\\text{MCU}}} = \\frac{T_{\\text{MCU}}}{T_{\\text{CPU}}}, \\qquad N = f \\times \\Delta t, \\qquad \\Delta t = N \\times T",
          noteAr: "لأن العلاقة عكسية، نسبة السرعة بين معالجين تساوي نسبة الترددين وتساوي أيضاً مقلوب نسبة الزمنين الدوريين."
        }
      ],
      examSteps: [
        {
          titleEn: "Step 1 (Part a): Find Frequency f from T = 0.5 ms (500 µs) and Contrast with T = 0.5 µs",
          textEn: "Convert T = 0.5 ms to seconds (0.5 × 10^{-3} s = 0.0005 s) and apply f = 1 / T (Slide 10). Then repeat for T = 0.5 µs to highlight the critical ms vs. µs distinction.",
          math: "T = 0.5 ms = 0.0005 s ⇒ f = 1 / 0.0005 = 2,000 Hz = 2 kHz;   (Contrast: T = 0.5 µs ⇒ f = 2,000,000 Hz = 2 MHz)",
          latex: "\\begin{aligned} T &= 0.5\\text{ ms} = 500\\;\\mu\\text{s} = 0.5 \\times 10^{-3}\\text{ s} \\implies f = \\frac{1}{0.5 \\times 10^{-3}\\text{ s}} = 2{,}000\\text{ Hz} = 2\\text{ kHz} \\\\ \\text{Contrast: } T &= 0.5\\;\\mu\\text{s} = 0.5 \\times 10^{-6}\\text{ s} \\implies f = \\frac{1}{0.5 \\times 10^{-6}\\text{ s}} = 2{,}000{,}000\\text{ Hz} = 2\\text{ MHz} \\end{aligned}",
          table: null
        },
        {
          titleEn: "Step 2 (Part b): Compute Clock Period T Across Microcontroller (kHz–MHz) & Microprocessor (GHz) Ranges",
          textEn: "Apply T = 1 / f across all standard frequencies mentioned in Slides 3–4 & 11, then divide 2 GHz by 16 MHz using consistent MHz units (2 GHz = 2,000 MHz).",
          math: "f = 8 MHz ⇒ T = 125 ns;  f = 16 MHz ⇒ T = 62.5 ns;  f = 2 GHz ⇒ T = 0.5 ns;  Ratio = 2,000 MHz / 16 MHz = 125×",
          latex: "\\begin{aligned} T(2\\text{ GHz}) &= \\frac{1}{2 \\times 10^{9}\\text{ Hz}} = 0.5 \\times 10^{-9}\\text{ s} = 0.5\\text{ ns} \\\\ \\frac{f_{\\text{CPU}}}{f_{\\text{Uno}}} &= \\frac{2\\text{ GHz}}{16\\text{ MHz}} = \\frac{2{,}000\\text{ MHz}}{16\\text{ MHz}} = 125\\times \\quad \\left(\\text{check: } \\frac{62.5\\text{ ns}}{0.5\\text{ ns}} = 125\\right) \\end{aligned}",
          table: {
            type: "table",
            headers: ["Device Class (Slides 3–4 & 11)", "Clock Frequency f", "Cycles / Second", "Clock Period T = 1 / f"],
            rows: [
              ["Low-speed MCU timer", "1 kHz", "1,000", "1 ms (1,000 µs)"],
              ["Slow MCU clock", "1 MHz", "1,000,000", "1 µs (1,000 ns)"],
              ["Internal RC MCU clock", "8 MHz", "8,000,000", "0.125 µs (125 ns)"],
              ["Arduino Uno (ATmega328P)", "16 MHz", "16,000,000", "0.0625 µs (62.5 ns)"],
              ["Microprocessor (baseline)", "1 GHz", "1,000,000,000", "1 ns (0.001 µs)"],
              ["Microprocessor (example)", "2 GHz", "2,000,000,000", "0.5 ns (500 ps)"]
            ]
          }
        },
        {
          titleEn: "Step 3 (Part c-i): Count Clock Cycles Executed in Δt = 2.5 ms at f = 16 MHz",
          textEn: "Convert both quantities to SI base units (Hz and s), then multiply N = f × Δt.",
          math: "N = (16 × 10^{6} Hz) × (2.5 × 10^{-3} s) = (16 × 2.5) × 10^{3} = 40 × 10^{3} = 40,000 cycles",
          latex: "N = f \\times \\Delta t = (16 \\times 10^{6}\\text{ Hz}) \\times (2.5 \\times 10^{-3}\\text{ s}) = 40 \\times 10^{3} = 40{,}000\\text{ cycles}",
          table: null
        },
        {
          titleEn: "Step 4 (Part c-ii): Compute Total Elapsed Time for 100 Cycles at f = 2 kHz (T = 0.5 ms)",
          textEn: "Multiply the cycle count N = 100 by the period T = 0.5 ms (or equivalently divide N / f = 100 / 2,000 Hz).",
          math: "Δt = N × T = 100 × 0.5 ms = 50 ms = 0.05 s   (check: 100 / 2,000 Hz = 0.05 s)",
          latex: "\\Delta t = N \\times T = 100 \\times 0.5\\text{ ms} = 50\\text{ ms} = 0.05\\text{ s}",
          table: null
        }
      ],
      finalAnswerEn: "(a) T = 0.5 ms ⇒ f = 2 kHz (2,000 Hz), whereas T = 0.5 µs ⇒ f = 2 MHz.  (b) T(1 kHz) = 1 ms, T(1 MHz) = 1 µs, T(8 MHz) = 125 ns, T(16 MHz) = 62.5 ns, T(2 GHz) = 0.5 ns (125× faster than 16 MHz).  (c) 40,000 cycles in 2.5 ms @ 16 MHz; 100 cycles @ 2 kHz take 50 ms (0.05 s).",
      finalAnswerLatex: "f(0.5\\text{ ms}) = 2\\text{ kHz}, \\quad T(2\\text{ GHz}) = 0.5\\text{ ns}\\;(125\\times), \\quad N = 40{,}000\\text{ cycles}, \\quad \\Delta t = 50\\text{ ms}",
      finalAnswerAr: "(أ) عند `T = 0.5 ms` يكون `f = 2 kHz` (`2,000 Hz`)؛ (ب) معالج `2 GHz` زمنه الدوري `0.5 ns` أي أسرع `125` مرة من `Arduino Uno` (`16 MHz`, `62.5 ns`)؛ (ج) ينفّذ `16 MHz` عدد `40,000` دورة في `2.5 ms`، وتستغرق `100` دورة عند `2 kHz` زمن `50 ms` (`0.05 s`).",
      explanationAr: {
        overview: "المسألة دي هي مرجعك السريع لتحويل الوحدات في كل مسائل التوقيت (`Slides 3–4 & 9–11`): إزاي تحسب `f` من `T`، وإزاي تحسب `T` من `f` على نطاق المتحكمات الدقيقة (`kHz–MHz`) والمعالجات الدقيقة (`GHz`)، وإزاي تحسب عدد الدورات في فترة زمنية `Δt`.",
        steps: [
          "الخطوة 1: احفظ أزواج المقلوب الأربعة عن ظهر قلب: `Hz ↔ s` (`10⁰`)، و `kHz ↔ ms` (`10³ / 10⁻³`)، و `MHz ↔ µs` (`10⁶ / 10⁻⁶`)، و `GHz ↔ ns` (`10⁹ / 10⁻⁹`).",
          "الخطوة 2: عند حساب `f` من `T = 0.5 ms`، استخدم الزوج `ms ↔ kHz` فوراً: `1 / 0.5 = 2`، إذن الناتج `2 kHz` (`2,000 Hz`). لاحظ لو كانت الوحدة `0.5 µs` بدل `0.5 ms` كان الناتج هيبقى `2 MHz` — فرق ألف ضعف!",
          "الخطوة 3: عند مقارنة ترددين بوحدتين مختلفتين (`2 GHz` و `16 MHz`)، لازم نوحّد الوحدة أولاً (`2 GHz = 2,000 MHz`) ثم نقسم: `2,000 / 16 = 125` مرة أسرع.",
          "الخطوة 4: في حساب عدد الدورات (`N = f × Δt`) اجمع الأسس بسهولة: `10⁶ × 10⁻³ = 10³`، فتضرب `16 × 2.5 = 40` وتضع `10³` فيطلع `40,000` دورة مباشرة بدون أي لبس!"
        ],
        examTip: "أشهر غلطة في أسئلة `MCQ` هي الخلط بين `ms` و `µs` عند قلب الكسر (اختيار `2 MHz` بدلاً من `2 kHz` لمسألة `T = 0.5 ms`) أو ترك رقم `500` من `500 µs` كما هو كـ `500 Hz`. استخدم دائماً التحقق المزدوج: هل `f × T = 1`؟ (`2,000 Hz × 0.0005 s = 1` ✓)."
      }
    },
    {
      id: "5.3",
      kind: "notebook",
      slideRef: "Slides 8, 12 & 13",
      shortLabelAr: "موجات Duty Cycle من Slide 13 (50% و 70%)",
      titleEn: "Duty Cycle Waveform Analysis — Slide 13 Exact Worked Diagrams (50% Duty Cycle vs. 70% Duty Cycle)",
      titleAr: "تحليل موجات نسبة التشغيل Duty Cycle — المثالان المرسومان بالنص في Slide 13 (موجة 50% وموجة 70%)",
      givenEn: "Slide 12 defines Duty Cycle as the percentage ratio of the time the signal is HIGH to the total time of one cycle (T). Slide 13 displays two periodic clock waveforms (logic levels 0 and 1) on a labeled time axis t: Waveform A (Left Diagram) has time ticks at t = 0, 5, 10, 15, 20, 25 (staying HIGH on [0, 5], [10, 15], [20, 25] and LOW on [5, 10], [15, 20], [25, 30]). Waveform B (Right Diagram) has time ticks at t = 0, 7, 10, 17, 20, 27 (staying HIGH on [0, 7], [10, 17], [20, 27] and LOW on [7, 10], [17, 20], [27, 30]).",
      requiredEn: "1) Read the clock period T, High duration (T_{HIGH}), and Low duration (T_{LOW}) from both Slide 13 diagrams across all three cycles. 2) Compute the exact Duty Cycle (%) and LOW percentage for Waveform A and Waveform B. 3) Compare the period T and frequency f of the two waveforms, and compute f assuming the time axis is in microseconds (µs).",
      dataBlocks: [
        {
          type: "code",
          content: "=== Slide 13 — Waveform A (Left: 50% Duty Cycle) ===\n     |<-------- T = 10 -------->|\n     |<- High = 5 ->|\n1  --+--------------+           +--------------+           +--------------+\n     |              |           |              |           |              |\n0  --+              +-----------+              +-----------+              +-----\n    t=0             5          10             15          20             25\n\n=== Slide 13 — Waveform B (Right: 70% Duty Cycle) ===\n     |<-------- T = 10 -------->|\n     |<--- High = 7 --->|\n1  --+------------------+       +------------------+       +------------------+\n     |                  |       |                  |       |                  |\n0  --+                  +-------+                  +-------+                  +--\n    t=0                 7      10                 17      20                 27"
        },
        {
          type: "table",
          headers: ["Slide 13 Waveform", "Cycle 1 (HIGH / LOW)", "Cycle 2 (HIGH / LOW)", "Cycle 3 (HIGH)", "T_HIGH", "T_LOW", "Period T"],
          rows: [
            ["Waveform A (Left)", "[0, 5] / [5, 10]", "[10, 15] / [15, 20]", "[20, 25]", "5", "5", "10"],
            ["Waveform B (Right)", "[0, 7] / [7, 10]", "[10, 17] / [17, 20]", "[20, 27]", "7", "3", "10"]
          ]
        }
      ],
      formulas: [
        {
          labelEn: "Total Clock Period from HIGH & LOW Intervals (Slide 8)",
          math: "T = T_HIGH + T_LOW = t_{next rising edge} − t_{rising edge}",
          latex: "T = T_{\\text{HIGH}} + T_{\\text{LOW}} = t_{\\text{next rising edge}} - t_{\\text{rising edge}}",
          noteAr: "نقرأ الزمن الدوري `T` من الرسم بحساب المسافة الزمنية بين حافتين صاعدتين متتاليتين (مثلاً من `t = 0` إلى `t = 10`)."
        },
        {
          labelEn: "Duty Cycle Formula (Slides 12–13)",
          math: "Duty Cycle = (High duration / T) × 100% = [T_HIGH / (T_HIGH + T_LOW)] × 100%",
          latex: "\\text{Duty Cycle} = \\frac{T_{\\text{HIGH}}}{T} \\times 100\\% = \\frac{T_{\\text{HIGH}}}{T_{\\text{HIGH}} + T_{\\text{LOW}}} \\times 100\\%",
          noteAr: "نسبة التشغيل `Duty Cycle` هي النسبة المئوية لوقت بقاء الإشارة `HIGH` منسوباً إلى الزمن الكلي للدورة الواحدة `T` (`Slide 12`)."
        },
        {
          labelEn: "Complementary LOW Percentage",
          math: "LOW % = (T_LOW / T) × 100% = 100% − Duty Cycle",
          latex: "\\text{LOW }\\% = \\frac{T_{\\text{LOW}}}{T} \\times 100\\% = 100\\% - \\text{Duty Cycle}",
          noteAr: "النسبة المئوية لوقت بقاء الإشارة `LOW` هي المكمل إلى `100%`، ولا تُستخدم كبسط لحساب `Duty Cycle`."
        }
      ],
      examSteps: [
        {
          titleEn: "Step 1: Extract Timing & Compute Duty Cycle for Waveform A (Slide 13 Left Diagram)",
          textEn: "Rising edges occur at t = 0, 10, 20, so the period is T = 10 − 0 = 10 time units. In Cycle 1, the signal is HIGH from t = 0 to t = 5 (T_{HIGH} = 5) and LOW from t = 5 to t = 10 (T_{LOW} = 5). Cycles 2 ([10, 15] HIGH, [15, 20] LOW) and 3 ([20, 25] HIGH) repeat identically.",
          math: "T = 10,  T_HIGH = 5,  T_LOW = 5  ⇒  Duty Cycle_A = (5 / 10) × 100% = 50%",
          latex: "T = 10 - 0 = 10, \\quad T_{\\text{HIGH}} = 5, \\quad T_{\\text{LOW}} = 5 \\implies \\text{Duty Cycle}_A = \\frac{5}{10} \\times 100\\% = 50\\%",
          table: null
        },
        {
          titleEn: "Step 2: Extract Timing & Compute Duty Cycle for Waveform B (Slide 13 Right Diagram)",
          textEn: "Rising edges again occur at t = 0, 10, 20, so the period is still T = 10 − 0 = 10 time units. In Cycle 1, the signal is HIGH from t = 0 to t = 7 (T_{HIGH} = 7) and LOW from t = 7 to t = 10 (T_{LOW} = 3). Cycles 2 ([10, 17] HIGH, [17, 20] LOW) and 3 ([20, 27] HIGH) confirm periodicity.",
          math: "T = 10,  T_HIGH = 7,  T_LOW = 3  ⇒  Duty Cycle_B = (7 / 10) × 100% = 70%   (LOW % = 30%)",
          latex: "T = 10 - 0 = 10, \\quad T_{\\text{HIGH}} = 7, \\quad T_{\\text{LOW}} = 3 \\implies \\text{Duty Cycle}_B = \\frac{7}{10} \\times 100\\% = 70\\%, \\quad \\text{LOW }\\% = 30\\%",
          table: null
        },
        {
          titleEn: "Step 3: Side-by-Side Comparison — Frequency Invariance Across Duty Cycles",
          textEn: "Compare both Slide 13 waveforms directly: because both have T = 10 time units, they share the EXACT same frequency f = 1 / T = 0.1 cycles per time unit. Increasing the duty cycle from 50% to 70% increases T_{HIGH} (from 5 to 7) and decreases T_{LOW} (from 5 to 3) while keeping T and f completely unchanged.",
          math: "f_A = f_B = 1 / 10 = 0.1 cycles/unit time   (Same period T = 10, different Duty Cycle: 50% vs 70%)",
          latex: "T_A = T_B = 10 \\implies f_A = f_B = \\frac{1}{10} = 0.1\\text{ cycles/unit time}",
          table: {
            type: "table",
            headers: ["Parameter", "Waveform A (Slide 13 Left)", "Waveform B (Slide 13 Right)"],
            rows: [
              ["Rising Edges", "t = 0, 10, 20, ...", "t = 0, 10, 20, ..."],
              ["Falling Edges", "t = 5, 15, 25, ...", "t = 7, 17, 27, ..."],
              ["Clock Period (T)", "10 time units", "10 time units"],
              ["High Duration (T_HIGH)", "5 time units", "7 time units"],
              ["Low Duration (T_LOW)", "5 time units", "3 time units"],
              ["Duty Cycle (%)", "50% (symmetric)", "70% (asymmetric)"],
              ["LOW Percentage (%)", "50%", "30%"],
              ["Frequency (f = 1/T)", "0.1 cycles/unit time", "0.1 cycles/unit time (IDENTICAL)"]
            ]
          }
        },
        {
          titleEn: "Step 4: Concrete Time-Unit Application (Assuming Time Axis in µs)",
          textEn: "If the horizontal axis on Slide 13 is measured in microseconds (µs), then T = 10 µs = 10 × 10^{-6} s for both waveforms, yielding f = 100 kHz for both.",
          math: "If T = 10 µs:  f = 1 / (10 × 10^{-6} s) = 100,000 Hz = 100 kHz  (A: 5 µs HIGH / 5 µs LOW;  B: 7 µs HIGH / 3 µs LOW)",
          latex: "T = 10\\;\\mu\\text{s} = 10 \\times 10^{-6}\\text{ s} \\implies f = \\frac{1}{10 \\times 10^{-6}\\text{ s}} = 100{,}000\\text{ Hz} = 100\\text{ kHz}",
          table: null
        }
      ],
      finalAnswerEn: "Waveform A (Slide 13 Left): T = 10, T_HIGH = 5, T_LOW = 5 ⇒ Duty Cycle = 50%.  Waveform B (Slide 13 Right): T = 10, T_HIGH = 7, T_LOW = 3 ⇒ Duty Cycle = 70% (LOW = 30%).  Both share the same period T = 10 and identical frequency (100 kHz if t is in µs).",
      finalAnswerLatex: "\\text{Waveform A: } \\frac{5}{10}\\times 100\\% = 50\\%, \\qquad \\text{Waveform B: } \\frac{7}{10}\\times 100\\% = 70\\%, \\qquad T_A = T_B = 10 \\; (f_A = f_B)",
      finalAnswerAr: "الموجة اليسرى في `Slide 13`: `T = 10` و `T_HIGH = 5` إذن `Duty Cycle = 50%`؛ الموجة اليمنى: `T = 10` و `T_HIGH = 7` إذن `Duty Cycle = 70%` (ونسبة الـ `LOW` تساوي `30%`)، وكلا الموجتين لهما نفس الزمن الدوري ونفس التردد بالضبط.",
      explanationAr: {
        overview: "الشريحة `Slide 13` هي شريحة مصوّرة بالكامل تحتوي على مثالين محلولين بالرسم لمفهوم `Duty Cycle` (`50%` و `70%`). إتقان قراءة الحواف الصاعدة والهابطة من الرسم بيضمنلك أي سؤال رسومي أو صح وغلط في الامتحان.",
        steps: [
          "الخطوة 1: لتحديد الزمن الدوري `T` من أي موجة مرسومة، اقْرأ زمن أول حافة صاعدة (`t = 0`) وزمن الحافة الصاعدة التالية (`t = 10`) واطرحهما: `T = 10 - 0 = 10`. وتأكد بتكرارها في الدورة الثانية (`20 - 10 = 10`).",
          "الخطوة 2: في الرسم الأيسر تظل الموجة عند المستوى `1` (`HIGH`) من `0` إلى `5` (`High duration = 5`) وتنزل عند `0` (`LOW`) من `5` إلى `10` (`Low duration = 5`)، فيكون `Duty Cycle = (5 / 10) × 100% = 50%`.",
          "الخطوة 3: في الرسم الأيمن تظل الموجة `HIGH` من `0` إلى `7` (`High duration = 7`) و `LOW` من `7` إلى `10` (`Low duration = 3`)، فيكون `Duty Cycle = (7 / 10) × 100% = 70%`.",
          "الخطوة 4: لاحظ المعلومة الذهبية: تغيير نسبة التشغيل من `50%` إلى `70%` لم يغيّر الزمن الدوري (`T = 10`) وبالتالي لم يغيّر التردد `f` إطلاقاً — فإذا كان المحور بالـ `µs` فالموجتان ترددهما واحد هو `100 kHz`."
        ],
        examTip: "فخ شائع في الامتحان على `Slide 13`: أوعى تاخد زمن الـ `LOW` (`3 / 10 = 30%`) بدل زمن الـ `HIGH` (`7 / 10 = 70%`)! وتذكّر أيضاً: `T = 10` تشمل `HIGH` و `LOW` معاً، فالحافة الهابطة في الموجة الثانية تقع عند `7`, `17`, `27` بينما الحافة الصاعدة ثابتة عند `0`, `10`, `20`."
      }
    },
    {
      id: "5.4",
      kind: "notebook",
      slideRef: "Slides 8–14",
      shortLabelAr: "مسائل عكسية وطردية: T_HIGH و T_LOW و Duty Cycle",
      titleEn: "Complete Forward & Reverse Clock Timing Calculations (Pulse Widths → T, f, Duty Cycle & Frequency + Duty Cycle → T_HIGH, T_LOW)",
      titleAr: "حسابات التوقيت الكاملة (الطردية والعكسية): استخراج T و f و Duty Cycle من أزمنة النبضة، واستخراج T_HIGH و T_LOW من التردد ونسبة التشغيل",
      givenEn: "Solve both directions of clock-signal timing calculations using Slides 8–14: (Part A — Forward) A periodic microcontroller clock signal stays HIGH for T_{HIGH} = 3 µs and LOW for T_{LOW} = 9 µs in every cycle. (Part B — Reverse) Determine T, T_{HIGH}, and T_{LOW} for three practical signals: (B1) Arduino Uno ATmega328P clock at f = 16 MHz with a standard 50% duty cycle; (B2) a 16 MHz signal with a 70% duty cycle; and (B3) a 20 kHz PWM/clock signal with a 70% duty cycle.",
      requiredEn: "For Part A, compute the clock period T, frequency f (in Hz and kHz), Duty Cycle (%), and LOW (%). For Part B (B1–B3), compute T, T_{HIGH}, and T_{LOW} and verify T_{HIGH} + T_{LOW} = T for every case.",
      dataBlocks: [
        {
          type: "table",
          headers: ["Case", "Direction", "Given Parameters", "Unknowns to Compute"],
          rows: [
            ["Part A", "Forward (Widths → T, f, D)", "T_HIGH = 3 µs,  T_LOW = 9 µs", "T, f (Hz & kHz), Duty Cycle %, LOW %"],
            ["Case B1", "Reverse (f, D → Widths)", "f = 16 MHz (Arduino Uno),  D = 50%", "T, T_HIGH, T_LOW (in ns)"],
            ["Case B2", "Reverse (f, D → Widths)", "f = 16 MHz,  D = 70%", "T, T_HIGH, T_LOW (in ns)"],
            ["Case B3", "Reverse (f, D → Widths)", "f = 20 kHz,  D = 70%", "T, T_HIGH, T_LOW (in µs)"]
          ]
        }
      ],
      formulas: [
        {
          labelEn: "Forward Equations: Given T_HIGH and T_LOW (Slides 8–12)",
          math: "T = T_HIGH + T_LOW,   f = 1 / T,   D = (T_HIGH / T) × 100%",
          latex: "T = T_{\\text{HIGH}} + T_{\\text{LOW}}, \\qquad f = \\frac{1}{T}, \\qquad D = \\frac{T_{\\text{HIGH}}}{T} \\times 100\\%",
          noteAr: "اجمع `T_HIGH` و `T_LOW` أولاً للحصول على الزمن الدوري الكلي `T` قبل حساب التردد أو نسبة التشغيل."
        },
        {
          labelEn: "Reverse Equations: Given f and Duty Cycle D (Slides 9 & 12)",
          math: "T = 1 / f,   T_HIGH = (D / 100%) × T,   T_LOW = T − T_HIGH = (1 − D / 100%) × T",
          latex: "T = \\frac{1}{f}, \\qquad T_{\\text{HIGH}} = \\frac{D}{100\\%} \\times T, \\qquad T_{\\text{LOW}} = T - T_{\\text{HIGH}} = \\left(1 - \\frac{D}{100\\%}\\right) T",
          noteAr: "في المسائل العكسية نوجد `T` من التردد أولاً، ثم نضرب `T` في النسبة العشرية لـ `Duty Cycle` لإيجاد `T_HIGH`، والباقي هو `T_LOW`."
        }
      ],
      examSteps: [
        {
          titleEn: "Step 1 (Part A — Forward): Compute Clock Period T & Frequency f from T_HIGH = 3 µs and T_LOW = 9 µs",
          textEn: "One complete clock cycle consists of one HIGH period plus one LOW period (Slide 8). Sum them to obtain T, then invert T (in seconds) to get f.",
          math: "T = 3 µs + 9 µs = 12 µs = 12 × 10^{-6} s  ⇒  f = 1 / (12 × 10^{-6}) = 83,333.33 Hz ≈ 83.33 kHz",
          latex: "\\begin{aligned} T &= T_{\\text{HIGH}} + T_{\\text{LOW}} = 3\\;\\mu\\text{s} + 9\\;\\mu\\text{s} = 12\\;\\mu\\text{s} = 12 \\times 10^{-6}\\text{ s} \\\\ f &= \\frac{1}{T} = \\frac{1}{12 \\times 10^{-6}\\text{ s}} = 83{,}333.\\overline{3}\\text{ Hz} \\approx 83.33\\text{ kHz} \\end{aligned}",
          table: null
        },
        {
          titleEn: "Step 2 (Part A — Forward): Compute Duty Cycle & Avoid the Classic T_HIGH / T_LOW Trap",
          textEn: "Divide T_{HIGH} = 3 µs by the TOTAL period T = 12 µs (never by T_{LOW} = 9 µs!), then multiply by 100%.",
          math: "Duty Cycle = (3 µs / 12 µs) × 100% = 0.25 × 100% = 25%   (LOW % = 9 / 12 × 100% = 75%;  NOT 3 / 9 = 33.3%!)",
          latex: "\\text{Duty Cycle} = \\frac{3\\;\\mu\\text{s}}{12\\;\\mu\\text{s}} \\times 100\\% = 25\\%, \\qquad \\text{LOW }\\% = \\frac{9\\;\\mu\\text{s}}{12\\;\\mu\\text{s}} \\times 100\\% = 75\\%",
          table: null
        },
        {
          titleEn: "Step 3 (Cases B1 & B2 — Reverse): Arduino Uno 16 MHz Clock at 50% and 70% Duty Cycle",
          textEn: "From Problem 5.1, f = 16 MHz gives T = 62.5 ns. Multiply T by 0.50 (Case B1) and by 0.70 (Case B2) to obtain T_{HIGH}, then subtract from T to get T_{LOW}.",
          math: "B1 (50%): T_HIGH = 0.50 × 62.5 = 31.25 ns, T_LOW = 31.25 ns;   B2 (70%): T_HIGH = 0.70 × 62.5 = 43.75 ns, T_LOW = 18.75 ns",
          latex: "\\begin{aligned} \\text{B1 (50\\%): } & T_{\\text{HIGH}} = 0.50 \\times 62.5\\text{ ns} = 31.25\\text{ ns}, \\quad T_{\\text{LOW}} = 62.5 - 31.25 = 31.25\\text{ ns} \\\\ \\text{B2 (70\\%): } & T_{\\text{HIGH}} = 0.70 \\times 62.5\\text{ ns} = 43.75\\text{ ns}, \\quad T_{\\text{LOW}} = 62.5 - 43.75 = 18.75\\text{ ns} \\end{aligned}",
          table: null
        },
        {
          titleEn: "Step 4 (Case B3 — Reverse): 20 kHz Signal at 70% Duty Cycle + Master Verification Table",
          textEn: "First convert f = 20 kHz to period T = 1 / (20 × 10^{3} Hz) = 0.05 ms = 50 µs, then apply 70% for T_{HIGH} and 30% for T_{LOW}. Verify T_{HIGH} + T_{LOW} = T across all four cases.",
          math: "T = 1 / 20 kHz = 0.05 ms = 50 µs  ⇒  T_HIGH = 0.70 × 50 µs = 35 µs,  T_LOW = 0.30 × 50 µs = 15 µs  (35 + 15 = 50 µs ✓)",
          latex: "T = \\frac{1}{20 \\times 10^{3}\\text{ Hz}} = 0.05\\text{ ms} = 50\\;\\mu\\text{s} \\implies T_{\\text{HIGH}} = 0.70 \\times 50 = 35\\;\\mu\\text{s}, \\quad T_{\\text{LOW}} = 0.30 \\times 50 = 15\\;\\mu\\text{s}",
          table: {
            type: "table",
            headers: ["Case", "Frequency f", "Period T", "Duty Cycle", "T_HIGH", "T_LOW", "Check (T_HIGH + T_LOW)"],
            rows: [
              ["Part A", "83.33 kHz", "12 µs", "25%", "3 µs", "9 µs", "3 + 9 = 12 µs ✓"],
              ["Case B1 (Uno 50%)", "16 MHz", "62.5 ns", "50%", "31.25 ns", "31.25 ns", "31.25 + 31.25 = 62.5 ns ✓"],
              ["Case B2 (16 MHz 70%)", "16 MHz", "62.5 ns", "70%", "43.75 ns", "18.75 ns", "43.75 + 18.75 = 62.5 ns ✓"],
              ["Case B3 (20 kHz 70%)", "20 kHz", "50 µs", "70%", "35 µs", "15 µs", "35 + 15 = 50 µs ✓"]
            ]
          }
        }
      ],
      finalAnswerEn: "Part A: T = 12 µs, f ≈ 83.33 kHz, Duty Cycle = 25% (LOW = 75%).  Part B: (B1) 16 MHz @ 50% ⇒ T_HIGH = T_LOW = 31.25 ns; (B2) 16 MHz @ 70% ⇒ T_HIGH = 43.75 ns, T_LOW = 18.75 ns; (B3) 20 kHz @ 70% ⇒ T = 50 µs, T_HIGH = 35 µs, T_LOW = 15 µs.",
      finalAnswerLatex: "\\text{A: } T = 12\\;\\mu\\text{s},\\; f \\approx 83.33\\text{ kHz},\\; D = 25\\% \\quad | \\quad \\text{B1: } 31.25/31.25\\text{ ns} \\quad | \\quad \\text{B2: } 43.75/18.75\\text{ ns} \\quad | \\quad \\text{B3: } 35/15\\;\\mu\\text{s}",
      finalAnswerAr: "الجزء (A): `T = 12 µs`، `f ≈ 83.33 kHz`، و `Duty Cycle = 25%`. الجزء (B): عند `16 MHz` بنسبة `50%` تكون `T_HIGH = T_LOW = 31.25 ns`، وبنسبة `70%` تكون `43.75 ns` و `18.75 ns`؛ وعند `20 kHz` بنسبة `70%` يكون `T = 50 µs` و `T_HIGH = 35 µs` و `T_LOW = 15 µs`.",
      explanationAr: {
        overview: "المسألة دي بتدربك على الاتجاهين الكاملين لمسائل إشارة الساعة في الامتحان: لو أداك أزمنة الـ `HIGH` والـ `LOW` تحسب `T` و `f` و `Duty Cycle` (الجزء A)، ولو أداك التردد و `Duty Cycle` تحسب `T` و `T_HIGH` و `T_LOW` (الجزء B).",
        steps: [
          "الخطوة 1 (الجزء A): أول خطوة دائماً هي جمع المدتين معاً (`T = 3 + 9 = 12 µs`) لأن الدورة الكاملة هي `HIGH + LOW` (`Slide 8`). بعدها نحسب التردد `f = 1 / (12 × 10⁻⁶) ≈ 83.33 kHz`.",
          "الخطوة 2 (الجزء A): نحسب `Duty Cycle = (3 / 12) × 100% = 25%`. لاحظ إننا قسمنا على `12` (الدورة الكاملة) مش على `9` (زمن الـ `LOW`)!",
          "الخطوة 3 (الحالتان B1 و B2): في المسألة العكسية على ساعة `Arduino Uno` (`16 MHz`) نبدأ دائماً بحساب `T = 62.5 ns`، ثم نضرب في `0.50` نحصل على `31.25 ns`، أو في `0.70` نحصل على `43.75 ns` والباقي للـ `LOW` هو `18.75 ns`.",
          "الخطوة 4 (الحالة B3): عند `20 kHz` نحسب `T = 1 / 20 ms = 0.05 ms = 50 µs`، ثم `T_HIGH = 0.70 × 50 = 35 µs` و `T_LOW = 0.30 × 50 = 15 µs`. ودائماً نراجع الحل بالتأكد أن `T_HIGH + T_LOW = T`!"
        ],
        examTip: "فخان قاتلان في مسائل الـ `Duty Cycle`: (1) قسمة `T_HIGH / T_LOW` (`3 / 9 = 33.3%`) — ده خطأ شائع جداً لأن المقام لازم يكون `T = T_HIGH + T_LOW`! (2) وضع `T_LOW` في البسط (`9 / 12 = 75%`) بدل `T_HIGH` (`25%`). راجع دائماً إن `T_HIGH + T_LOW = T`."
      }
    }
  ]
});
