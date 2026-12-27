window.registerLecture('embedded', {
  id: 1,
  number: 1,
  pdfId: 'embedded-lec-1',
  badgeAr: 'المحاضرة 1',
  headerLabelEn: 'Lecture 1',
  titleEn: 'Embedded Systems & Metaheuristic Optimization',
  titleAr: 'مقدمة الأنظمة المدمجة والتحسين وخوارزميات Metaheuristics و TSP',
  subtitleAr: 'تعريف الأنظمة المدمجة ومكوناتها، أساسيات التحسين، Local vs Global، Exact vs Approximate، TSP، Exploration vs Exploitation وتصنيف الخوارزميات',
  mcqs: [
    {
      num: 1,
      type: "mcq",
      questionEn: "In the interdisciplinary trisection diagram of Lecture 1, which three fields intersect at the center to form 'Optimized Intelligent Systems'?",
      options: {
        A: "Cloud Computing, Database Systems, and Computer Graphics",
        B: "Embedded Systems, AI & Machine Learning, and Metaheuristic Optimization",
        C: "Operating Systems, Web Development, and Linear Algebra",
        D: "Digital Signal Processing, Cybersecurity, and Networking"
      },
      answer: "B",
      hintAr: {
        questionExplain: "السؤال بيسأل عن رسمة المثلث التداخلي `Trisection Interdisciplinary` في أول سلايد بعد العنوان: إيه هم التلات مجالات الرئيسية اللي بيتقاطعوا في المركز عشان يكوّنوا `Optimized Intelligent Systems` (الأنظمة الذكية المحسّنة)؟",
        conceptClue: "بص لعنوان الكورس وعنوان المحاضرة الأولى نفسها: إحنا بندرس أنظمة بتشتغل على هاردوير مخصص محدود الموارد، مع ذكاء وتعلّم على الهاردوير (`TinyML`)، ومع طرق ذكية لتحسين الأداء والاستهلاك. اربط التلات أركان دول مع بعض!",
        watchOut: "استبعد أي اختيار فيه مجالات برمجية عامة زي قواعد البيانات أو تطوير الويب أو الأمن السيبراني لأنها مش جزء من مثلث الكورس ده."
      },
      whyEn: "Slide 2 shows the interdisciplinary trisection of Embedded Systems, AI & Machine Learning, and Metaheuristic Optimization meeting at Optimized Intelligent Systems.",
      explanationAr: {
        questionExplain: "السؤال بيختبر قراءتك وفهمك لمخطط التقاطع التخصصي `Trisection Interdisciplinary` في `Slide 2`، واللي بيشرح ليه بندرس التحسين بالـ `Metaheuristics` جوه كورس الأنظمة المدمجة.",
        summary: "الاختيار الصحيح هو (`B`): التلات مجالات اللي بتتقاطع عشان تكوّن الأنظمة الذكية المحسّنة (`Optimized Intelligent Systems`) هي الأنظمة المدمجة (`Embedded Systems`)، والذكاء الاصطناعي وتعلم الآلة (`AI & Machine Learning`)، والتحسين بالـ `Metaheuristic Optimization`.",
        details: [
          "الضلع الأول بين `Embedded Systems` و `AI & Machine Learning` اسمه `AI on Hardware (TinyML)` (تشغيل الذكاء الاصطناعي مباشرة على الهاردوير المدمج).",
          "الضلع التاني بين `Embedded Systems` و `Metaheuristic Optimization` اسمه `Hardware-Aware Optimization` (تحسين يراعي قيود الهاردوير زي الطاقة والذاكرة).",
          "الضلع التالت بين `AI & Machine Learning` و `Metaheuristic Optimization` اسمه `Smart Tuning & Learning` (الضبط والتعلم الذكي لمعاملات النماذج).",
          "تقاطع التلاتة في قلب المثلث هو الهدف الأعلى للكورس: بناء `Optimized Intelligent Systems`."
        ],
        whyOthersWrong: "• الاختيار (A): `Cloud Computing` و `Database Systems` و `Computer Graphics` مش من أركان مخطط التقاطع في المحاضرة الأولى.\n• الاختيار (C): `Operating Systems` و `Web Development` و `Linear Algebra` مجالات علوم حاسب عامة ولم تُذكر في مثلث الكورس.\n• الاختيار (D): `Digital Signal Processing` و `Cybersecurity` و `Networking` مجالات أخرى غير الثلاثية المعروضة في `Slide 2`."
      }
    },
    {
      num: 2,
      type: "mcq",
      questionEn: "What best defines an Embedded System and distinguishes it from a general-purpose computer like a laptop or desktop?",
      options: {
        A: "It is a software-only operating system installed on cloud servers",
        B: "It uses maximum power and unlimited memory to run any arbitrary user application",
        C: "It is a combination of hardware and software built for one or a few dedicated tasks inside a larger device under limited resources",
        D: "It is a mechanical device that contains no processor or software"
      },
      answer: "C",
      hintAr: {
        questionExplain: "السؤال بيسأل عن التعريف الأدق للنظام المدمج `Embedded System` وإيه بالظبط اللي بيميزه عن الكمبيوتر متعدد الأغراض `general-purpose computer` زي اللابتوب أو الديسكتوب.",
        conceptClue: "افتكر عنصرين أساسيين في التعريف: (1) إنه مزيج من هاردوير وسوفتوير مخصص لوظيفة محددة جوه جهاز أكبر، (2) إنه شغال تحت موارد محدودة جداً (طاقة منخفضة، ذاكرة صغيرة، وقيود فيزيائية محددة).",
        watchOut: "استبعد أي تعريف بيقول إنه سوفتوير فقط، أو ميكانيكي بدون معالج، أو بيستخدم طاقة وذاكرة غير محدودة زي السيرفرات!"
      },
      whyEn: "An embedded system combines computer hardware and software for a specific function inside a larger mechanical or electronic device, operating with limited resources (low power, small memory, physical constraints).",
      explanationAr: {
        questionExplain: "السؤال بيختبر فهمك لتعريف الأنظمة المدمجة في `Slide 3` والفرق الجوهري بينها وبين أجهزة الكمبيوتر العامة مثل اللابتوب والديسكتوب.",
        summary: "الاختيار الصحيح هو (`C`): النظام المدمج (`Embedded System`) هو مزيج من الهاردوير والسوفتوير مصمم لمهمة واحدة أو بضع مهام مخصصة داخل جهاز ميكانيكي أو إلكتروني أكبر، ويعمل بموارد محدودة.",
        details: [
          "الكمبيوتر العام (`Laptop / Desktop`) مصمم يشغّل مئات البرامج المختلفة بحرية مع ذاكرة كبيرة ومصدر طاقة قوي.",
          "أما النظام المدمج فمصمم لوظيفة محددة (`dedicated task`) داخل جهاز أكبر (زي منظم حرارة أو غسالة أو مضخة أنسولين).",
          "يعمل النظام المدمج عادةً بقيود صارمة على الموارد: استهلاك طاقة منخفض (`low power`)، وذاكرة صغيرة (`small memory`)، وقيود فيزيائية محددة (`specific physical constraints`) كالحجم والوزن والحرارة."
        ],
        whyOthersWrong: "• الاختيار (A): النظام المدمج ليس سوفتوير فقط على السحابة، بل تكامل وثيق بين هاردوير مخصص وسوفتوير منخفض المستوى.\n• الاختيار (B): ده عكس طبيعة الأنظمة المدمجة تماماً؛ لأنها تعمل بطاقة منخفضة وذاكرة صغيرة لمهام مخصصة مش تطبيقات عشوائية غير محدودة.\n• الاختيار (D): الجهاز الميكانيكي بدون معالج أو سوفتوير لا يُعد نظاماً مدمجاً أصلاً؛ المعالج والسوفتوير من مكوناته الأساسية."
      }
    },
    {
      num: 3,
      type: "mcq",
      questionEn: "Among the four key components of an embedded system, which component connects to sensors and actuators to interact with the physical world?",
      options: {
        A: "Input/Output Peripherals",
        B: "Memory",
        C: "Embedded Software",
        D: "Processor / Microcontroller"
      },
      answer: "A",
      hintAr: {
        questionExplain: "من بين المكونات الأربعة الرئيسية للنظام المدمج في `Slide 3`، أنهي مكوّن بالظبط مسؤول عن الاتصال بالحساسات `sensors` والمشغّلات `actuators` عشان النظام يتفاعل مع العالم الفيزيائي الحقيقي؟",
        conceptClue: "فرّق بين وظيفة كل مكوّن من الأربعة: واحد هو «المخ» اللي بيعالج البيانات، وواحد «بيخزّن» الكود والبيانات المؤقتة، وواحد هو «الكود منخفض المستوى» نفسه، والرابع هو «البوابة» اللي بتستقبل قراءات من الحساسات وتبعت أوامر للمشغّلات.",
        watchOut: "ما تتلخبطش بين «المخ اللي بيعالج البيانات» وبين «ملحقات الإدخال والإخراج» اللي بتربط المخ ده بالحساسات والمشغّلات!"
      },
      whyEn: "Input/Output Peripherals connect the embedded system to sensors and actuators so it can interact with the physical world.",
      explanationAr: {
        questionExplain: "السؤال بيختبر تفريقك الدقيق بين وظائف المكونات الأربعة الأساسية لأي نظام مدمج المذكورة في `Slide 3`.",
        summary: "الاختيار الصحيح هو (`A`): ملحقات الإدخال والإخراج (`Input/Output Peripherals`) هي المكوّن اللي بيربط النظام بالحساسات (`sensors`) والمشغّلات (`actuators`) للتفاعل مع العالم الفيزيائي.",
        details: [
          "1) `Processor / Microcontroller`: العقل الرئيسي (`main brain`) اللي بيعالج البيانات وينفذ التعليمات.",
          "2) `Memory`: الذاكرة اللي بتخزن الكود (`code`) والبيانات المؤقتة (`temporary data`).",
          "3) `Input/Output Peripherals`: الواجهة الطرفية اللي بتوصل الحساسات (زي حساس الحرارة أو الجلوكوز) والمشغّلات (زي المواتير أو المضخات) بالعالم الحقيقي.",
          "4) `Embedded Software`: الكود منخفض المستوى (`low-level code`) المبرمَج لتنفيذ المهمة المحددة للنظام."
        ],
        whyOthersWrong: "• الاختيار (B): الذاكرة (`Memory`) وظيفتها تخزين الكود والبيانات المؤقتة فقط، مش الاتصال بالحساسات والمشغّلات.\n• الاختيار (C): `Embedded Software` هو البرمجيات منخفضة المستوى اللي بتدير المهمة، مش المكوّن الهاردوير الطرفي المتصل بالحساسات.\n• الاختيار (D): المعالج أو الميكروكنترولر (`Processor / Microcontroller`) هو العقل اللي بيعالج البيانات، لكنه يتصل بالعالم الخارجي عبر الـ `Input/Output Peripherals`."
      }
    },
    {
      num: 4,
      type: "mcq",
      questionEn: "Which pair correctly matches each real-world embedded system example from Lecture 1 with its key engineering characteristic?",
      options: {
        A: "Google Nest Thermostat uses heavy factory actuators; Industrial controllers use fragile circular PCBs",
        B: "Industrial controllers regulate home HVAC; Google Nest Thermostat measures lung pressure in ICUs",
        C: "Google Nest Thermostat injects insulin doses; Industrial controllers run only on software with no hardware",
        D: "Google Nest Thermostat uses a compact circular PCB with temperature sensors to control home HVAC; Industrial & Robotics controllers are rugged to withstand vibration and harsh environments while executing precision movements"
      },
      answer: "D",
      hintAr: {
        questionExplain: "السؤال بيختبر الربط الصحيح بين مثالين من أمثلة الأنظمة المدمجة في `Slide 4` — وهما `Google Nest Thermostat` ومتحكمات المصانع والروبوتات `Industrial & Robotics Controllers` — وبين الخصائص الهندسية لكل واحد فيهم.",
        conceptClue: "افتكر صور وتفاصيل `Slide 4`: جهاز المنزل الذكي `Nest` دائري وصغير جداً وبيتحكم في التدفئة والتكييف (`HVAC`)؛ بينما الأذرع الروبوتية في المصانع محتاجة متانة عالية (`rugged`) تتحمل الاهتزاز والبيئات القاسية مع حركات دقيقة جداً.",
        watchOut: "اقرأ كل اختيار للآخر لأن بعض الاختيارات بتبدّل وصف الأجهزة الطبية أو الصناعية بالمنزلية!"
      },
      whyEn: "Slide 4 describes the Google Nest Thermostat as a compact circular PCB with temperature sensors, processing chip, and power regulators controlling home HVAC, and Industrial/Robotics controllers as rugged systems withstanding vibration and harsh environments for precision movements.",
      explanationAr: {
        questionExplain: "السؤال بيراجع تفاصيل أمثلة الأنظمة المدمجة الواقعية في `Slide 4`، خاصة الأجهزة المنزلية الذكية (`Smart Home Electronics`) ومتحكمات المصانع والروبوتات (`Industrial & Robotics Controllers`).",
        summary: "الاختيار الصحيح هو (`D`): جهاز `Google Nest Thermostat` يعتمد على لوحة `PCB` دائرية مدمجة بحساسات حرارة ومعالج ومنظمات طاقة للتحكم في أنظمة `HVAC` المنزلية، بينما متحكمات الصناعة والروبوتات صُممت بمتانة عالية (`rugged`) لتحمّل الاهتزازات والبيئات القاسية مع تنفيذ حركات دقيقة.",
        details: [
          "في `Google Nest Thermostat`: الاختصار `PCB` معناه `Printed Circuit Board`، والاختصار `HVAC` معناه `Heating, Ventilation, and Air Conditioning`.",
          "اللوحة الدائرية المدمجة في `Nest` محشوة بدقة بـ: حساسات حرارة (`temperature sensors`)، وشريحة معالجة (`processing chip`)، ومنظمات طاقة (`power regulators`).",
          "في `Industrial & Robotics Controllers`: الآلات الثقيلة والأذرع الروبوتية في المصانع بتعتمد على أنظمة مدمجة متخصصة وقوية (`rugged`) تتحمل الاهتزاز (`vibration`) والبيئات القاسية (`harsh environments`) وتنفّذ حركات عالية الدقة (`precision movements`)."
        ],
        whyOthersWrong: "• الاختيار (A): عكس المواصفات تماماً؛ اللوحة الدائرية المدمجة تخص `Nest Thermostat` مش متحكمات المصانع، والمتحكمات الصناعية متينة مش هشة (`fragile`).\n• الاختيار (B): خلط بين المصانع والمنزل والعناية المركزة؛ التحكم في `HVAC` يخص `Nest` وقياس ضغط الرئة يخص أجهزة التنفس الصناعي.\n• الاختيار (C): حقن الأنسولين وظيفة `Insulin Pumps` مش `Nest Thermostat`، والمتحكمات الصناعية أنظمة هاردوير وسوفتوير متينة وليست سوفتوير فقط."
      }
    },
    {
      num: 5,
      type: "mcq",
      questionEn: "How do the two medical embedded systems highlighted in Lecture 1 — Insulin Pumps and Mechanical Ventilators — operate?",
      options: {
        A: "Insulin pumps measure lung volume in ICUs, whereas mechanical ventilators monitor blood glucose",
        B: "Insulin pumps monitor blood glucose levels and automatically inject exact insulin doses, whereas mechanical ventilators in ICUs use complex sensor loops to measure lung pressure, volume, and oxygen flow and adjust airflow in real-time",
        C: "Both devices rely solely on manual adjustments by a nurse without any sensors",
        D: "Both devices control home HVAC temperatures using circular PCBs"
      },
      answer: "B",
      hintAr: {
        questionExplain: "السؤال بيسأل عن طريقة عمل المثالين الطبيين للأنظمة المدمجة في `Slide 4`: مضخات الأنسولين `Insulin Pumps` وأجهزة التنفس الصناعي `Mechanical Ventilators`.",
        conceptClue: "اربط كل جهاز طبي بالحساس والفعل بتاعه: مريض السكري محتاج مراقبة لمستوى الجلوكوز وحقن جرعات دقيقة تلقائياً، أما مريض العناية المركزة `ICU` فمحتاج قياس ضغط وحجم الرئة وتدفق الأكسجين وتعديل تدفق الهواء لحظياً (`real-time`).",
        watchOut: "خد بالك من التبديل المقصود بين وظائف الجهازين في أحد الاختيارات!"
      },
      whyEn: "Insulin pumps monitor blood glucose (often via a continuous glucose sensor) and inject exact insulin doses automatically; ICU mechanical ventilators use complex sensor loops measuring lung pressure, volume, and oxygen flow to adjust airflow in real-time.",
      explanationAr: {
        questionExplain: "السؤال بيختبر استيعابك للأمثلة الطبية الحرجة (`Safety-Critical Medical Embedded Systems`) المذكورة في `Slide 4`.",
        summary: "الاختيار الصحيح هو (`B`): مضخات الأنسولين (`Insulin Pumps`) تراقب سكر الدم وتحقن جرعات دقيقة من الأنسولين تلقائياً، أما أجهزة التنفس الصناعي (`Mechanical Ventilators`) في العناية المركزة فتستخدم حلقات حساسات معقدة لقياس ضغط الرئة وحجمها وتدفق الأكسجين وتعديل الهواء في الوقت الحقيقي (`real-time`).",
        details: [
          "مضخة الأنسولين (`Insulin Pump`): يرتديها مريض السكري، وتتواصل غالباً مع حساس جلوكوز مستمر (`continuous glucose sensor`) لتحقن الجرعة الدقيقة بمضخة آلية صغيرة (`tiny automated pump`).",
          "جهاز التنفس الصناعي (`Mechanical Ventilator`): يُستخدم في وحدات العناية المركزة (`ICUs`) ويعتمد على حلقات حساسات معقدة (`complex sensor loops`) لقياس ثلاثة متغيرات حيوية: ضغط الرئة (`lung pressure`)، والحجم (`volume`)، وتدفق الأكسجين (`oxygen flow`)، ليضبط تدفق الهواء لحظياً (`real-time`).",
          "المثالان بيوضحوا خطورة وأهمية الدقة والاستجابة الفورية (`Real-Time`) في الأنظمة المدمجة الطبية."
        ],
        whyOthersWrong: "• الاختيار (A): بدّل وظيفة الجهازين ببعض بشكل معكوس تماماً.\n• الاختيار (C): الجهازين بيعتمدوا بشكل أساسي على حساسات وتحكم آلي دقيق مش مجرد تعديل يدوي بدون حساسات.\n• الاختيار (D): التحكم في `HVAC` عبر `PCB` دائرية ده وصف `Google Nest Thermostat` وليس الأجهزة الطبية."
      }
    },
    {
      num: 6,
      type: "mcq",
      questionEn: "In the Optimization overview diagram of Lecture 1, which quantities are typically MINIMIZED and which are typically MAXIMIZED?",
      options: {
        A: "Minimize Speed and Profit; Maximize Cost, Weight, and Waste",
        B: "Maximize all five quantities (Cost, Speed, Weight, Profit, Waste)",
        C: "Minimize Cost, Weight, and Waste (undesirable); Maximize Speed and Profit (desirable)",
        D: "Minimize Profit and Weight; Maximize Cost, Speed, and Waste"
      },
      answer: "C",
      hintAr: {
        questionExplain: "في رسمة الأسهم في `Slide 7` (`What is Optimization?`)، في خمس كميات بأسهم لفوق وتحت: أنهي كميات بنعملها تقليل (`Minimize`) وأنهي كميات بنعملها تعظيم (`Maximize`)؟",
        conceptClue: "القاعدة البديهية في التحسين (`Optimization`): دايماً بنعظّم الحاجات المرغوبة (`desirable things`) زي الكفاءة والربح والسرعة، وبنقلّل الحاجات غير المرغوبة (`undesirable things`) زي التكلفة والوزن والهدر واستهلاك الطاقة.",
        watchOut: "اقرأ السهمين بعناية عشان ما تعكسش المرغوب مع غير المرغوب!"
      },
      whyEn: "Optimization maximizes desirable quantities (efficiency, profit, speed) and minimizes undesirable ones (cost, weight, waste, energy use) under given restrictions.",
      explanationAr: {
        questionExplain: "السؤال بيختبر مفهوم التحسين (`Optimization`) واتجاه الأسهم في الشكل التوضيحي في `Slide 7`.",
        summary: "الاختيار الصحيح هو (`C`): التحسين يعني تقليل العناصر غير المرغوبة مثل التكلفة (`Cost`) والوزن (`Weight`) والهدر (`Waste`)، وتعظيم العناصر المرغوبة مثل السرعة (`Speed`) والربح (`Profit`).",
        details: [
          "التحسين (`Optimization`) هو عملية رياضية ومنطقية لإيجاد أفضل حل ممكن من بين مجموعة بدائل متاحة تحت قيود معينة.",
          "في الشكل البصري بـ `Slide 7`: الأسهم المتجهة لأسفل (`Minimize ↓`) تحت `Cost` و `Weight` و `Waste`، والأسهم المتجهة لأعلى (`Maximize ↑`) تحت `Speed` و `Profit`.",
          "كما يذكر النص أمثلة إضافية: تعظيم الكفاءة (`efficiency`) وتقليل استهلاك الطاقة (`energy use`) — وده حيوي جداً في الأنظمة المدمجة."
        ],
        whyOthersWrong: "• الاختيار (A): عكس الاتجاهين؛ مفيش مهندس عايز يقلل السرعة والربح ويعظّم التكلفة والهدر!\n• الاختيار (B): تعظيم التكلفة والوزن والهدر يضر النظام ولا يحسّنه.\n• الاختيار (D): تقليل الربح وتعظيم التكلفة والهدر غير منطقي ويتناقض مع تعريف التحسين."
      }
    },
    {
      num: 7,
      type: "mcq",
      questionEn: "In the standard mathematical notation 'minimize f(x)' or 'maximize f(x)', what core component of an optimization problem does f(x) represent?",
      options: {
        A: "The Objective Function",
        B: "The Constraints",
        C: "The Search Space",
        D: "The Local Dead-End"
      },
      answer: "A",
      hintAr: {
        questionExplain: "في الصيغة الرياضية المشهورة لمسائل التحسين `minimize f(x)` أو `maximize f(x)`، الرمز `f(x)` بيمثّل أنهي مكوّن أساسي من مكونات مسألة التحسين الأربعة؟",
        conceptClue: "المكوّن ده هو «الهدف الرئيسي» (`main goal`) والمعادلة الرياضية اللي إنت بتحاول تقلّل قيمتها (زي زمن الرحلة أو التكلفة) أو تعظّم قيمتها (زي الإيراد أو الربح).",
        watchOut: "ما تتلخبطش بين الدالة `f` نفسها وبين المتغير `x` (المدخل اللي بتغيّره) أو القيود اللي بتمنع قيم معينة لـ `x`!"
      },
      whyEn: "In minimize f(x) or maximize f(x), f is the Objective Function — the mathematical formula representing the main goal to optimize.",
      explanationAr: {
        questionExplain: "السؤال بيختبر تعريف أول مكوّن أساسي من مكونات مسألة التحسين في `Slide 8`.",
        summary: "الاختيار الصحيح هو (`A`): الدالة `f(x)` تمثّل دالة الهدف (`Objective Function`)، وهي المعادلة الرياضية للقيمة اللي بنسعى لتعظيمها (مثل الإيرادات `revenue`) أو تقليلها (مثل زمن السفر `travel time`).",
        details: [
          "دالة الهدف (`Objective Function`) هي المقياس الكمي اللي بيحدد مدى جودة أي حل مرشح.",
          "بتتكتب رياضياً في صورة `minimize f(x)` أو `maximize f(x)`، حيث `f` هي دالة الهدف و `x` هي متغيرات القرار (`Decision Variables`).",
          "اختيار دالة الهدف المحددة بيعتمد بالكامل على طبيعة المسألة والأهداف المطلوب تحقيقها (تقليل التكلفة أو الوزن أو الهدر، أو تعظيم السرعة أو الربح)."
        ],
        whyOthersWrong: "• الاختيار (B): القيود (`Constraints`) هي الشروط والحدود اللي لازم الحل يحترمها، مش دالة الهدف `f(x)`.\n• الاختيار (C): فضاء البحث (`Search Space`) هو مجموعة كل الحلول الممكنة اللي بنختار منها قيم `x`.\n• الاختيار (D): `Local Dead-End` بيوصف مشكلة الوقوع في حد محلي (`Local Minimum/Maximum`) مش أحد مكونات صياغة المسألة."
      }
    },
    {
      num: 8,
      type: "mcq",
      questionEn: "Which of the following correctly distinguishes Decision Variables from Constraints, and properly classifies equality vs. inequality constraints from Lecture 1?",
      options: {
        A: "Decision variables are fixed unchangeable limits; 'a + b = 10' is an inequality constraint",
        B: "Constraints are the inputs you freely change; 'a * b < 5' is an equality constraint",
        C: "Decision variables represent the final objective value; a bridge holding at least 80,000 lbs is an equality constraint",
        D: "Decision variables are controllable inputs (e.g., items to produce or route to take); 'a + b = 10' and 'a*b/(a+b) = 3' are equality constraints, while 'a * b < 5', bridge >= 80,000 lbs, and purity >= 99% are inequality constraints"
      },
      answer: "D",
      hintAr: {
        questionExplain: "السؤال بيجمع بين المكون التاني والتالت في `Slide 9`: الفرق بين متغيرات القرار `Decision Variables` والقيود `Constraints`، وتصنيف أمثلة السلايد إلى قيود مساواة `equality constraints` وقيود متباينة `inequality constraints`.",
        conceptClue: "افتكر إن متغيرات القرار هي المدخلات اللي في إيدك تتحكم فيها وتغيرها، أما القيود فهي القواعد والحدود الواقعية. وأي شرط فيه علامة يساوي `=` فهو `equality`، وأي شرط فيه «أقل من» أو «على الأقل» (`<`, `≥`) فهو `inequality`.",
        watchOut: "كلمة «على الأقل» (`at least`) زي `80,000 pounds` أو `99% pure` معناها أكبر من أو يساوي (`≥`)، يعني متباينة مش مساواة تامة!"
      },
      whyEn: "Decision variables are controllable choices; constraints are rules/limits. Equality constraints use '=' (e.g., a + b = 10, a*b/(a+b) = 3), while inequality constraints use '<' or '>=' (e.g., a*b < 5, bridge holding at least 80,000 lbs, mixture at least 99% pure).",
      explanationAr: {
        questionExplain: "السؤال بيختبر فهمك الشامل لكل نقطة ومثال عددي مذكور في `Slide 9` عن متغيرات القرار (`Decision Variables`) وأنواع القيود (`Constraints`).",
        summary: "الاختيار الصحيح هو (`D`): متغيرات القرار هي المدخلات اللي تقدر تتحكم فيها وتغيّرها لتغيير النتيجة، و `a + b = 10` و `a*b/(a+b) = 3` أمثلة على قيود المساواة (`equality`)، بينما `a * b < 5` وحمولة الجسر `≥ 80,000` رطل ونقاء الخليط `≥ 99%` أمثلة على قيود المتباينة (`inequality`).",
        details: [
          "متغيرات القرار (`Decision Variables`): الاختيارات اللي تحت سيطرتك، زي عدد الوحدات المنتجة (`how many items to produce`) أو المسار اللي هتمشي فيه (`which route to take`).",
          "القيود (`Constraints`): الحدود والقواعد الواقعية اللي بتحدد الأماكن الممنوعة على المحسّن (`where the optimizer cannot go`)، زي الميزانية المحدودة أو الوقت الثابت أو المواد المتاحة.",
          "قيود المساواة (`Equality Constraints`): بتستخدم علامة `=` بالظبط، زي `a + b = 10` أو `a*b/(a+b) = 3`.",
          "قيود المتباينة (`Inequality Constraints`): بتستخدم `<` أو `>` أو `≤` أو `≥`، زي ضرب ضلعي مستطيل أقل من `5`، أو جسر يتحمل على الأقل `80,000` رطل، أو خليط كيميائي نقي بنسبة `99%` على الأقل."
        ],
        whyOthersWrong: "• الاختيار (A): عرّف متغيرات القرار بأنها حدود ثابتة غير قابلة للتغيير وده عكس تعريفها، وصنّف `a + b = 10` خطأً كمتباينة.\n• الاختيار (B): عكس تعريف القيود بمتغيرات القرار، وصنّف `a * b < 5` خطأً كقيد مساواة رغم وجود علامة `<`.\n• الاختيار (C): متغيرات القرار ليست القيمة النهائية لدالة الهدف، كما أن «على الأقل `80,000` رطل» (`≥`) متباينة وليس مساواة."
      }
    },
    {
      num: 9,
      type: "mcq",
      questionEn: "Why is the set of all possible candidate solutions in an optimization problem called the 'Search Space'?",
      options: {
        A: "Because the algorithm already knows the exact optimal answer before running",
        B: "Because the algorithm does not necessarily know the answer beforehand and must search inside this 'box' of all possible solutions to find a good one",
        C: "Because it stores only the single worst solution to avoid",
        D: "Because it refers to physical hard-drive storage on a microcontroller"
      },
      answer: "B",
      hintAr: {
        questionExplain: "السؤال بيسأل عن سبب تسمية مجموعة كل الحلول المرشحة الممكنة بـ «فضاء البحث» `Search Space` كما ورد في `Slide 10`.",
        conceptClue: "تخيّل تشبيه «الصندوق» (`box`) اللي فيه `Solution1, Solution2, ..., SolutionN`: ليه سمّينا شغل الخوارزمية جوه الصندوق ده «بحث» (`Search`)؟ لأن الخوارزمية مش عارفة الإجابة مقدماً!",
        watchOut: "استبعد الاختيار اللي بيربط كلمة `Space` بمساحة الهارد ديسك أو اللي بيقول إن الخوارزمية عارفة الحل الصح مسبقاً."
      },
      whyEn: "Slide 10 explains that the Search Space is the 'box' of all possible candidate solutions, called 'Search' because the algorithm doesn't know the answer beforehand and must search through possible solutions.",
      explanationAr: {
        questionExplain: "السؤال بيختبر فهمك لمفهوم المكوّن الرابع للتحسين: فضاء البحث (`Search Space`) في `Slide 10`.",
        summary: "الاختيار الصحيح هو (`B`): يُسمّى فضاء البحث (`Search Space`) بهذا الاسم لأن الخوارزمية لا تعرف الإجابة مقدماً بالضرورة، وبالتالي مهمتها إنها تبحث داخل «صندوق» كل الحلول الممكنة لإيجاد حل جيد.",
        details: [
          "المعادلة المختصرة في `Slide 10`: `Search space = all possible solutions` (`Solution1, Solution2, ..., SolutionN`).",
          "لما تسأل نفسك «إيه كل الإجابات الممكنة اللي أقدر أجربها؟»، كل الإجابات دي مجتمعة هي فضاء البحث.",
          "تشبيه الصندوق (`box`): الخوارزمية بتفتّش جوه الصندوق ده عن الحل اللي يعظّم أو يقلّل دالة الهدف `f(x)`."
        ],
        whyOthersWrong: "• الاختيار (A): لو كانت الخوارزمية تعرف الحل الأمثل مقدماً لما احتاجت للبحث أصلاً!\n• الاختيار (C): فضاء البحث يضم «جميع» الحلول المرشحة الممكنة، مش أسوأ حل فقط.\n• الاختيار (D): كلمة `Space` هنا مفهوم رياضي يعبّر عن مجموعة الحلول الممكنة، وليس سعة تخزين فيزيائية على الميكروكنترولر."
      }
    },
    {
      num: 10,
      type: "mcq",
      questionEn: "In the rectangle area optimization example (Maximize f(a, b) = ab subject to a + b = 10 and a > 0, b > 0), what are the Decision Variables and which listed pair in the Search Space yields the maximum area?",
      options: {
        A: "Decision Variables: 10 and 0; best pair: (9, 1) with area 9",
        B: "Decision Variables: f(a, b); best pair: (2, 8) with area 16",
        C: "Decision Variables: a and b; best pair: (5, 5) with area 25",
        D: "Decision Variables: Area; best pair: (4, 6) with area 24"
      },
      answer: "C",
      hintAr: {
        questionExplain: "في مثال تعظيم مساحة المستطيل في `Slide 11` (`Maximize f(a, b) = ab` تحت قيود `a + b = 10` و `a > 0, b > 0`)، إيه هم متغيرات القرار `Decision Variables`، وأنهي زوج من أزواج فضاء البحث `(9,1), (2,8), (3,7), (4,6), (5,5)` بيدي أكبر مساحة؟",
        conceptClue: "جرّب تحسب حاصل ضرب `a × b` لكل زوج من الأزواج اللي مجموعها `10` في فضاء البحث وشوف أنهي زوج بيدي أكبر مساحة! وكمان حدّد إيه الرموز اللي إنت بتغيّر قيمتها عشان تغيّر المساحة.",
        watchOut: "ما تخلطش بين دالة الهدف (`Area = ab` أو `f(a,b)`) وبين متغيرات القرار نفسها (`a, b`)!"
      },
      whyEn: "In Slide 11, a and b are the decision variables, Maximize f(a,b) = ab is the objective function, a+b=10 and a>0, b>0 are the constraints, and (5,5) gives the maximum area of 25.",
      explanationAr: {
        questionExplain: "السؤال بيختبر تطبيقك العملي للمكونات الأربعة للتحسين على مثال المستطيل المرسوم في `Slide 11`.",
        summary: "الاختيار الصحيح هو (`C`): متغيرات القرار هي أبعاد المستطيل `a` و `b`، وأفضل زوج في فضاء البحث هو `(5, 5)` لأنه يحقق القيد `5 + 5 = 10` ويعطي أكبر مساحة ممكنة وهي `5 × 5 = 25`.",
        details: [
          "دالة الهدف (`Objective Function`): `Maximize f(a, b) = ab`.",
          "متغيرات القرار (`Decision Variables`): `a, b` (المدخلات اللي بنغيّرها).",
          "القيود (`Constraints`): قيد مساواة `a + b = 10`، وقيدا متباينة `a > 0, b > 0`.",
          "فضاء البحث (`Search Space`): الأزواج الممكنة مثل `(9,1)` بمساحة `9`، و `(2,8)` بمساحة `16`، و `(3,7)` بمساحة `21`، و `(4,6)` بمساحة `24`، وأفضلها `(5,5)` بمساحة `25`."
        ],
        whyOthersWrong: "• الاختيار (A): `10` و `0` ثوابت في القيود مش متغيرات قرار، والزوج `(9,1)` مساحته `9` فقط.\n• الاختيار (B): `f(a, b)` هي دالة الهدف وليست متغيرات القرار، والزوج `(2,8)` مساحته `16` أقل من `25`.\n• الاختيار (D): `Area` هي الناتج (دالة الهدف)، والزوج `(4,6)` مساحته `24` أقل من `25`."
      }
    },
    {
      num: 11,
      type: "mcq",
      questionEn: "According to the Local vs. Global Minimum comparison table in Lecture 1, which statement about their Quantity and Goal is accurate?",
      options: {
        A: "A function can have dozens, thousands, or infinite local minima (often accidental dead-ends), whereas it has only one unique global minimum value (though multiple points can share it) which is the ultimate target",
        B: "A function can have at most one local minimum, but dozens of different global minimum values",
        C: "A local minimum is always the ultimate target, whereas the global minimum is an accidental dead-end",
        D: "A global minimum can only occur at exactly one point and never be shared by multiple points"
      },
      answer: "A",
      hintAr: {
        questionExplain: "بناءً على جدول المقارنة بين الحد الأدنى المحلي `Local Minimum` والحد الأدنى العالمي `Global Minimum` في `Slide 12`، أنهي جملة بتوصف العدد (`Quantity`) والهدف (`The Goal`) لكل واحد فيهم بدقة؟",
        conceptClue: "افتكر رسمة المنحنى اللي فيها كذا حفرة (`local minimum`) وحفرة واحدة هي الأعمق على الإطلاق (`global minimum`): الدالة ممكن يكون فيها عشرات أو آلاف أو عدد لا نهائي من الـ `local minima`، لكن «قيمة» الـ `global minimum` فريدة — ومع ذلك ممكن أكتر من نقطة يتساووا عند نفس القيمة الدنيا دي!",
        watchOut: "انتبه للفرق الدقيق بين «قيمة واحدة فريدة للـ `global minimum`» وبين «عدد النقاط اللي ممكن تحقق القيمة دي» — السلايد ذكرت الاستثناء ده صراحةً بين قوسين!"
      },
      whyEn: "Slide 12 states a function can have dozens, thousands, or infinite local minima (often accidental dead-ends), while it has only one unique global minimum value (though multiple points can share that value), which is the ultimate target.",
      explanationAr: {
        questionExplain: "السؤال بيختبر تفاصيل جدول المقارنة في `Slide 12` بين `Local Minimum` و `Global Minimum` من حيث التعريف والعدد والهدف.",
        summary: "الاختيار الصحيح هو (`A`): الدالة ممكن يكون ليها عشرات أو آلاف أو عدد لا نهائي من الحدود الدنيا المحلية (وغالباً بتكون طرق مسدودة `accidental dead-ends`)، بينما ليها قيمة واحدة فريدة فقط للحد الأدنى العالمي (وإن أمكن أن تشترك أكثر من نقطة في نفس القيمة) وهو الهدف النهائي للخوارزمية.",
        details: [
          "التعريف (`Definition`): الـ `Local Minimum` هو أدنى نقطة بالنسبة لجيرانها المباشرين (`relative to its immediate neighbors`)؛ أما الـ `Global Minimum` فهو أدنى نقطة على الإطلاق عبر كامل المشهد (`lowest point overall`).",
          "العدد (`Quantity`): يمكن وجود `dozens, thousands, or infinite` من الـ `local minima`؛ أما الـ `global minimum` فقيمته فريدة (`only one unique global minimum value`)، مع ملاحظة مهمة: قد تشترك أكثر من نقطة في تحقيق نفس القيمة الدنيا (مثلاً دالة `sin(x)` تصل لقيمتها الدنيا `-1` عند نقاط كثيرة).",
          "الهدف (`The Goal`): الـ `Local Minimum` فخ وطريق مسدود للخوارزميات التقليدية، بينما الـ `Global Minimum` هو الهدف الأسمى (`ultimate target`)."
        ],
        whyOthersWrong: "• الاختيار (B): عكس الحقيقة تماماً؛ القيمة الفريدة للـ `global minimum` والعدد الكبير للـ `local minima`.\n• الاختيار (C): عكس الهدف؛ الهدف النهائي هو `Global Minimum` وليس `Local Minimum`.\n• الاختيار (D): يخالف الملحوظة الصريحة في `Slide 12` التي تقول: `(though multiple points can share that value)`."
      }
    },
    {
      num: 12,
      type: "mcq",
      questionEn: "In the Optimization Hierarchy (Slide 13), how are Exact Methods classified and what are the two examples given for them?",
      options: {
        A: "Non-Deterministic methods, such as Genetic Algorithms and Ant Colony Optimization",
        B: "Stochastic methods, such as Simulated Annealing and Tabu Search",
        C: "Heuristic rules of thumb, such as chess strategy rules",
        D: "Deterministic methods, such as Linear Programming and Calculus-based Gradient Descent"
      },
      answer: "D",
      hintAr: {
        questionExplain: "في الهرم التصنيفي لطرق التحسين في `Slide 13` (`The Optimization Hierarchy`)، الطرق الدقيقة `Exact Methods` بتتصنف كطرق حتمية ولا غير حتمية؟ وإيه هما المثالين اللي السلايد ذكرتهم عليها؟",
        conceptClue: "الطرق الدقيقة بتستخدم معادلات رياضية صارمة (`strict formulas`) بتديك نفس النتيجة المضمونة في كل مرة، وبتشتغل ممتاز على المسائل الناعمة المتوقعة (`smooth, predictable`). افتكر المثالين الرياضيين الكلاسيكيين اللي في أول سطر من السلايد!",
        watchOut: "استبعد أي خوارزمية `Metaheuristic` (زي `Genetic Algorithms` أو `Simulated Annealing` أو `Tabu Search`) أو `Heuristics` لأن كل دول تحت الطرق التقريبية `Approximate Methods`!"
      },
      whyEn: "Slide 13 classifies Exact Methods as Deterministic and cites Linear Programming and Calculus-based Gradient Descent as examples.",
      explanationAr: {
        questionExplain: "السؤال بيختبر تقسيم طرق التحسين في `Slide 13` بين الطرق الدقيقة (`Exact Methods`) والطرق التقريبية (`Approximate Methods`).",
        summary: "الاختيار الصحيح هو (`D`): الطرق الدقيقة (`Exact Methods`) هي طرق حتمية (`Deterministic`) تستخدم معادلات صارمة لضمان أفضل حل رياضي، ومن أمثلتها البرمجة الخطية (`Linear Programming`) والنزول المتدرج القائم على التفاضل (`Calculus-based Gradient Descent`).",
        details: [
          "الطرق الدقيقة (`Exact / Deterministic`): تضمن الحل الأمثل الرياضي المطلق وتعمل بامتياز على المسائل السلسة والمتوقعة (`smooth, predictable problems`).",
          "نقطة ضعف الطرق الدقيقة: تفشل أو تصبح بطيئة للغاية على المسائل الضخمة أو المعقدة أو المتقطعة (`massive, messy, or fractured problems`).",
          "عندما تصبح الطرق الدقيقة بطيئة جداً، تتولى الطرق التقريبية غير الحتمية (`Approximate / Non-Deterministic Methods`) المهمة، وتنقسم إلى `Heuristics` و `Metaheuristics`."
        ],
        whyOthersWrong: "• الاختيار (A): `Genetic Algorithms` و `Ant Colony Optimization` من الـ `Metaheuristics` التقريبية غير الحتمية وليست `Exact Methods`.\n• الاختيار (B): `Simulated Annealing` و `Tabu Search` خوارزميات `Metaheuristics` تقريبية.\n• الاختيار (C): `Heuristics` مثل قواعد استراتيجية الشطرنج تندرج تحت `Approximate Methods` وليس `Exact Methods`."
      }
    },
    {
      num: 13,
      type: "mcq",
      questionEn: "What does the prefix 'meta' in Metaheuristics mean, and how do Metaheuristics differ from Heuristics?",
      options: {
        A: "'Meta' means 'exact'; metaheuristics are guaranteed calculus formulas while heuristics are random guesses",
        B: "'Meta' means 'small'; metaheuristics solve only one specific problem while heuristics are general-purpose",
        C: "'Meta' means 'beyond' or 'higher level'; metaheuristics are general-purpose master strategies guiding underlying heuristics, whereas heuristics are problem-specific shortcuts ('rules of thumb')",
        D: "'Meta' means 'manual'; metaheuristics require human intervention at every step while heuristics are automatic"
      },
      answer: "C",
      hintAr: {
        questionExplain: "السؤال بيسأل عن معنى مقطع `meta` في كلمة `Metaheuristics`، وعن الفرق الجوهري بين الـ `Heuristics` والـ `Metaheuristics` في `Slide 13`.",
        conceptClue: "افتكر مثال «قاعدة استراتيجية في الشطرنج» (`chess strategy rule`) — دي قاعدة سريعة بس بتشتغل على الشطرنج وبس (`problem-specific`). أما الـ `Metaheuristic` فده إطار عام أعلى مستوى (`higher-level framework`) مش بيهمه تفاصيل المسألة بعينها ويقدر يوجّه الـ `heuristics` لاستكشاف أي فضاء بحث ضخم!",
        watchOut: "اوعى تعكس الأدوار وتقول إن الـ `Metaheuristics` لمسألة واحدة والـ `Heuristics` عامة — العكس هو الصحيح تماماً!"
      },
      whyEn: "'Meta' means 'beyond' or 'higher level'. Heuristics are fast, problem-specific rules of thumb (e.g., a chess strategy rule), whereas metaheuristics are general-purpose master strategies guiding underlying heuristics across different problems.",
      explanationAr: {
        questionExplain: "السؤال بيختبر الفارق المفاهيمي المحوري بين `Heuristics` و `Metaheuristics` المشروح في `Slide 13`.",
        summary: "الاختيار الصحيح هو (`C`): كلمة `meta` معناها «ما وراء» أو «مستوى أعلى» (`beyond / higher level`)؛ فالـ `Metaheuristics` هي استراتيجيات رئيسية عامة الغرض توجّه الـ `heuristics` الكامنة لاستكشاف فضاءات البحث الضخمة، بينما الـ `Heuristics` هي اختصارات أو «قواعد تجريبية» (`rules of thumb`) مخصصة لمسألة واحدة فقط.",
        details: [
          "الـ `Heuristics`: اختصارات خاصة بمسألة معينة (`problem-specific shortcuts`) زي قاعدة استراتيجية في الشطرنج (`chess strategy rule`) — سريعة لكنها تعمل فقط لمسألة واحدة بعينها.",
          "الـ `Metaheuristics`: أطر عمل عالية المستوى (`Higher-Level Frameworks`) واستراتيجيات رئيسية عامة (`general-purpose master strategies`) لا تهتم بتفاصيل مسألة واحدة، بل تستخدم أنماطاً عامة (كثير منها مستوحى من الطبيعة) لتوجيه البحث بكفاءة.",
          "يمكن تطبيق نفس الـ `Metaheuristic` (مثل `GA` أو `Hill Climbing` أو `PSO`) على مسألة `TSP` وعلى جدولة المصانع وعلى ضبط معلمات الذكاء الاصطناعي."
        ],
        whyOthersWrong: "• الاختيار (A): `meta` لا تعني `exact`، والـ `metaheuristics` ليست معادلات تفاضل دقيقة بل طرق تقريبية.\n• الاختيار (B): عكس الفرق تماماً؛ العام هو `Metaheuristics` والخاص بمسألة واحدة هو `Heuristics`.\n• الاختيار (D): `meta` لا تعني `manual`، والـ `metaheuristics` خوارزميات آلية بالكامل."
      }
    },
    {
      num: 14,
      type: "mcq",
      questionEn: "Based on the Direct Comparison table (Slide 14), how do Approximate / Metaheuristic methods compare to Exact methods on Problem Complexity, Scaling, and Risk?",
      options: {
        A: "Approximate methods require smooth continuous math-friendly landscapes and become infinitely slow on large problems",
        B: "Approximate methods handle jagged, discontinuous, 'noisy' landscapes, scale well to massive problems quickly, and use randomness to escape local traps",
        C: "Exact methods use randomness to escape local dead-ends, whereas approximate methods always get trapped forever",
        D: "Both exact and approximate methods guarantee the absolute global best solution at the same speed"
      },
      answer: "B",
      hintAr: {
        questionExplain: "السؤال بيسأل عن جدول المقارنة المباشرة في `Slide 14` بين الطرق الدقيقة `Exact Methods` والطرق التقريبية `Approximate Methods` من حيث: تعقيد المسألة `Problem Complexity`، والتوسع والسرعة `Speed / Scaling`، والمخاطر `Risk`.",
        conceptClue: "قارن العمودين في `Slide 14`: الطرق الدقيقة بتحتاج دوال ناعمة متصلة (`smooth, continuous`) وبتتبطّأ لما المسألة تكبر وممكن تتحبس في مصيدة محلية للأبد؛ أما الطرق التقريبية فبتتعامل مع التضاريس المتعرجة والمشوشة، وبتتوسع بسرعة، وبتستخدم سلاح معين عشان تهرب من الفخاخ المحلية!",
        watchOut: "استبعد أي اختيار بيخلط خصائص العمود الشمال (`Exact`) مع العمود اليمين (`Approximate`) أو بيقول إن الاتنين بيضمنوا الحل الأمثل العالمي!"
      },
      whyEn: "Slide 14 shows Approximate Methods find near-optimal solutions, handle jagged/discontinuous/noisy landscapes, scale well to massive problems quickly, and use randomness to escape local traps.",
      explanationAr: {
        questionExplain: "السؤال بيغطي الصفوف الأربعة لجدول المقارنة المباشرة في `Slide 14` (`Direct Comparison: Exact vs. Metaheuristic`).",
        summary: "الاختيار الصحيح هو (`B`): الطرق التقريبية (`Approximate / Metaheuristic`) تتعامل بكفاءة مع المسائل المتعرجة والمتقطعة والمشوشة (`jagged, discontinuous, noisy`)، وتتوسع جيداً مع المسائل الضخمة بسرعة، وتستخدم العشوائية (`randomness`) للهروب من المصائد المحلية.",
        details: [
          "1) ضمان الحل (`Solution Guarantee`): الطرق الدقيقة تضمن أفضل حل عالمي مطلق، بينما التقريبية تجد حلاً قريباً من الأمثل (`near-optimal / very good`).",
          "2) تعقيد المسألة (`Problem Complexity`): الدقيقة تتطلب دوالاً سلسة ومتصلة ومناسبة رياضياً (`smooth, continuous, math-friendly`)، بينما التقريبية تتعامل مع المشاهد المتعرجة والمتقطعة والمشوشة (`jagged, discontinuous, noisy`).",
          "3) السرعة والتوسع (`Speed / Scaling`): الدقيقة تصبح بطيئة بشكل لانهائي (`infinitely slow`) مع كِبر المسألة، بينما التقريبية تتوسع جيداً وتعطي نتائج سريعة.",
          "4) المخاطر (`Risk`): الدقيقة قد تعلق للأبد في فخ محلي (`local trap / dead end`)، بينما التقريبية تستخدم العشوائية (`randomness`) للهروب والاستكشاف أبعد."
        ],
        whyOthersWrong: "• الاختيار (A): ده وصف الطرق الدقيقة (`Exact Methods`) وليس التقريبية.\n• الاختيار (C): عكس صف المخاطر (`Risk`) تماماً؛ العشوائية للهروب من المصائد هي ميزة الطرق التقريبية وليست الدقيقة الحتمية.\n• الاختيار (D): الطرق التقريبية لا تضمن الحل الأمثل المطلق، والسرعة بينهما مختلفة تماماً على المسائل الكبيرة."
      }
    },
    {
      num: 15,
      type: "mcq",
      questionEn: "Which condition is VIOLATED if a proposed Travelling Salesman Problem (TSP) route breaks into two separate loops returning to the start city twice (sub-tours)?",
      options: {
        A: "Distances between cities must all be equal to zero",
        B: "The salesperson must maximize the total travel distance",
        C: "The salesperson must never return to the starting city",
        D: "A valid TSP tour must be a single complete cycle visiting every city exactly once without sub-tours"
      },
      answer: "D",
      hintAr: {
        questionExplain: "في `Slide 15` و `Slide 18`، لو مسار مقترح لمسألة البائع المتجول `TSP` اتقسم لرحلتين منفصلتين (`sub-tours`) يرجع فيهم البائع لنقطة البداية مرتين (الرسمة اللي عليها علامة `X` حمراء)، إيه القاعدة اللي اتكسرت هنا؟",
        conceptClue: "راجع الأربع قواعد بتوع `TSP` في `Slide 15` والملحوظة بتاعة `Slide 18`: البائع بيبدأ من مدينة، يزور كل مدينة مرة واحدة بالظبط، ويرجع للبداية في دورة واحدة متصلة بأقل مسافة ممكنة — ممنوع تكسير الرحلة لـ `sub-tours`!",
        watchOut: "استبعد الاختيار اللي بيقول `maximize` (لأننا بنعمل `minimize` للمسافة) والاختيار اللي بيقول «لا يرجع للبداية أبداً»."
      },
      whyEn: "TSP requires a single complete shortest tour starting from a city, visiting every city exactly once, and returning to the start; sub-tours breaking the route into multiple trips are not allowed (Slides 15 & 18).",
      explanationAr: {
        questionExplain: "السؤال بيختبر فهمك لقواعد مسألة البائع المتجول (`TSP`) الأربعة في `Slide 15` وشرط منع الجولات الفرعية (`sub-tours`) الموضح في `Slide 18`.",
        summary: "الاختيار الصحيح هو (`D`): الحل الصحيح لـ `TSP` لازم يكون جولة واحدة كاملة (`single complete cycle`) تزور كل مدينة مرة واحدة فقط وترجع لنقطة البداية بدون جولات فرعية (`sub-tours`).",
        details: [
          "القواعد الأربعة لـ `TSP` (`Slide 15`): (1) البدء من مدينة محددة، (2) زيارة كل مدينة مرة واحدة بالظبط، (3) العودة إلى مدينة البداية، (4) تقليل إجمالي مسافة السفر (`Minimize total travel distance`).",
          "في `Slide 18`: يظهر مسار مقسّم لرحلتين منفصلتين تنطلقان وتعودان للبائع بعلامة خطأ حمراء (`X`)، والنص يؤكد: `Usually sub-tours where the route is broken into multiple trips are not allowed`.",
          "سبب المنع إن تقسيم الرحلة لـ `sub-tours` يعني إن البائع زار مدينة البداية أكتر من مرة ولم يُكمل حلقة واحدة تجمع كل المدن."
        ],
        whyOthersWrong: "• الاختيار (A): المسافات بين المدن المختلفة ليست صفراً (المسافة `0` فقط بين المدينة ونفسها).\n• الاختيار (B): الهدف في `TSP` هو تقليل (`minimize`) المسافة الإجمالية وليس تعظيمها.\n• الاختيار (C): العكس تماماً؛ من شروط `TSP` الأساسية العودة إلى مدينة البداية في نهاية الجولة."
      }
    },
    {
      num: 16,
      type: "mcq",
      questionEn: "When deriving the number of distinct tours in a Symmetric TSP with n cities, why does the formula shrink from n! to (n - 1)! and then to (n - 1)! / 2?",
      options: {
        A: "Fixing the starting city removes rotational cycle duplicates (n! → (n-1)!), and dividing by 2 removes reverse-direction duplicates because d(A, B) = d(B, A)",
        B: "Fixing the starting city divides by 2, and removing reverse duplicates subtracts 1 from n",
        C: "Dividing by 2 removes half of the cities from the map so the salesperson skips them",
        D: "Fixing the starting city is only needed when n is an even number"
      },
      answer: "A",
      hintAr: {
        questionExplain: "السؤال بيسأل عن خطوات اشتقاق قانون عدد الجولات المتميزة في `Symmetric TSP` (`Slides 19–22`): ليه بننزل الأول من `n!` إلى `(n - 1)!`، وبعدين بنقسم على `2` عشان نوصل لـ `(n - 1)! / 2`؟",
        conceptClue: "افتكر الخطوتين بالترتيب: (1) المسار عبارة عن دائرة/حلقة (`cycle`)، فلو بدأت نفس الحلقة من `A` أو `B` أو `C` أو `D` فهي نفس الجولة! عشان كده بنثبّت مدينة البداية. (2) في الحالة المتماثلة `d(A,B) = d(B,A)`، فلو مشيت نفس الجولة بالعكس بتطلع نفس المسافة بالظبط، فكل جولة اتعدّت كام مرة؟",
        watchOut: "ما تتلخبطش بين سبب التحول من `n!` إلى `(n - 1)!` وسبب القسمة على `2` — في اختيار بيعكس الوظيفتين!"
      },
      whyEn: "Fixing one starting city reduces n! to (n - 1)! because cyclic shifts represent the same tour; dividing by 2 eliminates reverse tours that have identical total distance when d(A, B) = d(B, A).",
      explanationAr: {
        questionExplain: "السؤال بيختبر فهمك الرياضي لاشتقاق قانون `(n - 1)! / 2` المشروح بالتفصيل في `Slides 19–23`.",
        summary: "الاختيار الصحيح هو (`A`): تثبيت مدينة البداية يزيل تكرارات نفس الدورة من نقاط بداية مختلفة فينخفض العدد من `n!` إلى `(n - 1)!`، ثم القسمة على `2` تزيل التكرارات العكسية لأن في الـ `Symmetric TSP` المسافة ذهاباً تساوي المسافة إياباً (`d(A, B) = d(B, A)`).",
        details: [
          "الخطوة `1` (`n!`): كل التباديل الممكنة لـ `n` مدن (لـ `4` مدن: `4! = 24` ترتيباً).",
          "الخطوة `2` (`(n - 1)!`): لأن الجولة حلقة مغلقة (`cycle`)، فإن `A→B→C→D→A` و `B→C→D→A→B` و `C→D→A→B→C` و `D→A→B→C→D` كلها نفس الجولة! بتثبيت البداية عند `A` يتبقى `(n - 1)!` (لـ `4` مدن: `3! = 6`).",
          "الخطوة `3` (`(n - 1)! / 2`): في الـ `Symmetric TSP` حيث `d(A, B) = d(B, A)`، المسار `A→B→C→D→A` وعكسه `A→D→C→B→A` لهما نفس الطول تماماً؛ أي أن كل جولة فريدة حُسبت مرتين (مع عقارب الساعة وعكسها)، لذا نقسم على `2` (لـ `4` مدن: `6 / 2 = 3` جولات متميزة)."
        ],
        whyOthersWrong: "• الاختيار (B): عكس سبب كل خطوة رياضياً بشكل خاطئ تماماً.\n• الاختيار (C): القسمة على `2` لا تعني تخطي نصف المدن؛ البائع ما زال يزور كل المدن، وإنما نحذف العدّ المزدوج لاتجاهي نفس الجولة.\n• الاختيار (D): تثبيت مدينة البداية ضروري لأي عدد `n` من المدن سواء كان زوجياً أو فردياً."
      }
    },
    {
      num: 17,
      type: "mcq",
      questionEn: "Using the Symmetric TSP formula (n - 1)! / 2 from Slide 23, how many distinct tours exist for 5 cities and for 10 cities respectively?",
      options: {
        A: "24 distinct tours for 5 cities; 362,880 distinct tours for 10 cities",
        B: "120 distinct tours for 5 cities; 3,628,800 distinct tours for 10 cities",
        C: "12 distinct tours for 5 cities; 181,440 distinct tours for 10 cities",
        D: "6 distinct tours for 5 cities; 90,720 distinct tours for 10 cities"
      },
      answer: "C",
      hintAr: {
        questionExplain: "بتطبيق قانون عدد الجولات المتميزة في `Symmetric TSP` وهو `(n - 1)! / 2` من `Slide 23`، كام جولة متميزة موجودة لـ `5` مدن ولـ `10` مدن على الترتيب؟",
        conceptClue: "عوّض خطوة بخطوة: لـ `5` مدن احسب `4! = 4×3×2×1` وبعدين اقسم على `2`! ولـ `10` مدن احسب `9! = 362,880` وبعدين اوعى تنسى تقسم على `2`!",
        watchOut: "الفخ الأشهر في الامتحان هو إنك تحسب `(n - 1)!` (`24` و `362,880`) وتنسى تقسم على `2`، أو تحسب `n!` (`120` و `3,628,800`) وتنسى تثبّت البداية!"
      },
      whyEn: "For n = 5: (5 - 1)!/2 = 4!/2 = 24/2 = 12 distinct tours. For n = 10: (10 - 1)!/2 = 9!/2 = 362,880/2 = 181,440 distinct tours (Slide 23).",
      explanationAr: {
        questionExplain: "السؤال بيختبر حسابك الرقمي لعدد الجولات المتميزة في `Symmetric TSP` المذكورة في `Boxes 6–9` بـ `Slide 23`.",
        summary: "الاختيار الصحيح هو (`C`): لـ `5` مدن يوجد `12` جولة متميزة، ولـ `10` مدن يوجد `181,440` جولة متميزة.",
        details: [
          "عند `n = 4`: `(4 - 1)! / 2 = 3! / 2 = 6 / 2 = 3` جولات متميزة.",
          "عند `n = 5`: `(5 - 1)! / 2 = 4! / 2 = 24 / 2 = 12` جولة متميزة.",
          "عند `n = 10`: `(10 - 1)! / 2 = 9! / 2 = 362,880 / 2 = 181,440` جولة متميزة.",
          "وعند `n = 20`: `(20 - 1)! / 2 = 19! / 2 = 60,822,550,204,416,000 ≈ 6.08 × 10¹⁶` جولة — انفجار توافقي هائل يوضّح استحالة البحث الشامل مع زيادة المدن!"
        ],
        whyOthersWrong: "• الاختيار (A): `24` و `362,880` هي قيم `(n - 1)!` بدون القسمة على `2` (دي تنفع في الـ `Asymmetric TSP` مش `Symmetric TSP`).\n• الاختيار (B): `120` و `3,628,800` هي قيم `n!` الكاملة قبل تثبيت البداية وقبل القسمة على `2`.\n• الاختيار (D): `6` و `90,720` نتجت عن القسمة على `4` بدل القسمة على `2`."
      }
    },
    {
      num: 18,
      type: "mcq",
      questionEn: "In an Asymmetric TSP where d(A, B) ≠ d(B, A), what is the number of distinct tours (with the starting city fixed), and why?",
      options: {
        A: "(n - 1)! / 2, because the reverse tour still has the exact same cost",
        B: "(n - 1)!, because the reverse tour is not equivalent to the forward tour so we do not divide by 2",
        C: "n! / 2, because starting city cannot be fixed in asymmetric graphs",
        D: "n × (n - 1), because only two cities are visited per trip"
      },
      answer: "B",
      hintAr: {
        questionExplain: "في مسألة البائع المتجول غير المتماثلة `Asymmetric TSP` (زي وجود شوارع اتجاه واحد أو صعود ونزول جبل) حيث `d(A, B) ≠ d(B, A)`، إيه هو قانون عدد الجولات المتميزة مع تثبيت مدينة البداية، وليه؟",
        conceptClue: "اسأل نفسك: إحنا ليه قسمنا على `2` أصلاً في الحالة المتماثلة؟ لأن المسار وعكسه كانوا بيدّوا نفس المسافة! طب لو المسافة من `A` لـ `B` مختلفة عن المسافة من `B` لـ `A`، هل ينفع نقسم على `2`؟",
        watchOut: "انتبه: تثبيت مدينة البداية لسه شغّال لأن الجولة لسه حلقة مغلقة (`n! → (n-1)!`)، اللي بيتلغي بس هو القسمة على `2`!"
      },
      whyEn: "Box 10 on Slide 23 states that in an Asymmetric TSP where d(A, B) ≠ d(B, A), the reverse tour is not equivalent, so the number of distinct tours (with starting city fixed) is (n - 1)!.",
      explanationAr: {
        questionExplain: "السؤال بيختبر فهمك لحالة `Asymmetric TSP` المذكورة في `Box 10` من `Slide 23` والفرق الرياضي بينها وبين `Symmetric TSP`.",
        summary: "الاختيار الصحيح هو (`B`): في الـ `Asymmetric TSP` عدد الجولات المتميزة (مع تثبيت مدينة البداية) هو `(n - 1)!`، لأن المسار العكسي لم يعد مكافئاً للمسار الأصلي في الطول فلا نقسم على `2`.",
        details: [
          "مثال واقعي لـ `d(A, B) ≠ d(B, A)`: طرق ذات اتجاه واحد (`one-way streets`)، أو رياح، أو فروق ارتفاع (صعود vs هبوط).",
          "لا يزال تثبيت مدينة البداية صالحاً لأن بدء نفس الجولة الموجهة من أي مدينة على نفس الحلقة يعطي نفس الأسهم ونفس المسافة الإجمالية (`n! → (n - 1)!`).",
          "لكن عكس اتجاه الأسهم (`A→B→C→D→A` مقابل `A→D→C→B→A`) يعطي تكلفة مختلفة، لذا يُعد كل اتجاه جولة مستقلة ولا نقسم على `2`.",
          "لـ `4` مدن مثلاً: في `Symmetric TSP` يوجد `3` جولات، أما في `Asymmetric TSP` فيوجد `3! = 6` جولات."
        ],
        whyOthersWrong: "• الاختيار (A): `(n - 1)! / 2` خاص بـ `Symmetric TSP` فقط حيث `d(A, B) = d(B, A)`.\n• الاختيار (C): يمكن تثبيت مدينة البداية عادي في الـ `Asymmetric TSP`، ولا نقسم على `2`.\n• الاختيار (D): `n × (n - 1)` ليس قانون جولات `TSP` لأن كل المدن الـ `n` يجب زيارتها."
      }
    },
    {
      num: 19,
      type: "mcq",
      questionEn: "In the 4-city symmetric TSP numerical example (d(A,B)=10, d(A,C)=15, d(A,D)=20, d(B,C)=35, d(B,D)=25, d(C,D)=30), what are the total distances of Route A → B → C → D → A and the optimal route A → B → D → C → A?",
      options: {
        A: "80 and 95 respectively",
        B: "90 and 75 respectively",
        C: "100 and 85 respectively",
        D: "95 and 80 respectively"
      },
      answer: "D",
      hintAr: {
        questionExplain: "في المثال العددي لأربع مدن `A, B, C, D` في `Slides 24–29`، احسب إجمالي المسافة للجولتين بالترتيب: أولاً `A → B → C → D → A`، وثانياً الجولة المثلى `A → B → D → C → A`.",
        conceptClue: "اجمع الأربعة أضلاع لكل جولة بعناية: في الأولى عندك `d(A,B) + d(B,C) + d(C,D) + d(D,A)`، وفي التانية عندك `d(A,B) + d(B,D) + d(D,C) + d(C,A)`. لاحظ إن الجدول متماثل يعني `d(D,A) = d(A,D)` و `d(D,C) = d(C,D)`!",
        watchOut: "ركّز في الترتيب المطلوب في السؤال (`respectively`): الأولى هي الأطول والثانية هي الجولة المثلى الأقصر!"
      },
      whyEn: "A → B → C → D → A = 10 + 35 + 30 + 20 = 95, while the optimal route A → B → D → C → A = 10 + 25 + 30 + 15 = 80 (Slides 24–25).",
      explanationAr: {
        questionExplain: "السؤال بيختبر مهارتك الحسابية على مصفوفة المسافات الأربع مدن الأساسية اللي ظهرت في `Slides 24–29` (وهتكمل معانا كمان في المحاضرة التانية).",
        summary: "الاختيار الصحيح هو (`D`): طول الجولة `A → B → C → D → A` هو `95`، وطول الجولة المثلى `A → B → D → C → A` هو `80`.",
        details: [
          "حساب الجولة الأولى `A → B → C → D → A`: `d(A,B) + d(B,C) + d(C,D) + d(D,A) = 10 + 35 + 30 + 20 = 95`.",
          "حساب الجولة المثلى `A → B → D → C → A`: `d(A,B) + d(B,D) + d(D,C) + d(C,A) = 10 + 25 + 30 + 15 = 80`.",
          "وللتأكد من الجولة الثالثة المتميزة `A → C → B → D → A`: `15 + 35 + 25 + 20 = 95`.",
          "كل جولة ليها جولة عكسية بنفس الطول بالظبط (مثلاً `A → C → D → B → A` طولها برضو `80`)، وبكده الـ `6` جولات بيتجمّعوا في `3` جولات متميزة فقط (`95, 80, 95`)."
        ],
        whyOthersWrong: "• الاختيار (A): عكس الترتيب؛ `80` هو طول الجولة التانية (المثلى) و `95` هو طول الأولى.\n• الاختيار (B): `90` و `75` أخطاء حسابية في جمع مسافات المصفوفة.\n• الاختيار (C): `100` و `85` قيم غير صحيحة لا تطابق مجموع الأضلاع في الجدول."
      }
    },
    {
      num: 20,
      type: "mcq",
      questionEn: "When mapping the Core Components of Optimization to the Travelling Salesman Problem (Slide 30), what do the 'Decision Variables' and 'Search Space' correspond to?",
      options: {
        A: "Decision Variables = the order in which cities are visited; Search Space = all feasible tours",
        B: "Decision Variables = minimize total travel distance; Search Space = the shortest tour only",
        C: "Decision Variables = visiting every city once; Search Space = the number of cities n",
        D: "Decision Variables = fuel price; Search Space = the single starting city A"
      },
      answer: "A",
      hintAr: {
        questionExplain: "في جدول `Slide 30` (`The Components of Optimization in terms of TSP`)، لما نربط مكونات التحسين بمسألة `TSP`: إيه اللي بيمثّل متغيرات القرار `Decision Variables` وإيه اللي بيمثّل فضاء البحث `Search Space`؟",
        conceptClue: "اسأل نفسك سؤالين: (1) إيه الاختيار اللي في إيدنا نغيّره في المسألة؟ (ترتيب زيارة المدن!) (2) وإيه مجموعة كل الحلول المرشحة اللي بتحقق القيود؟ (كل الجولات الصالحة `all feasible tours`!).",
        watchOut: "ما تخلطش بين فضاء البحث (`all feasible tours`) وبين الحل الأمثل (`the tour with the shortest total distance`)!"
      },
      whyEn: "Slide 30 maps TSP components as: Objective Function = Minimize total travel distance, Decision Variables = The order in which cities are visited, Constraints = Visit every city once and return to start, Search Space = All feasible tours, Optimal Solution = Shortest tour.",
      explanationAr: {
        questionExplain: "السؤال بيختبر جدول ربط مكونات التحسين بمسألة البائع المتجول في `Slide 30`.",
        summary: "الاختيار الصحيح هو (`A`): في `TSP`، متغيرات القرار (`Decision Variables`) هي «الترتيب الذي تُزار به المدن»، وفضاء البحث (`Search Space`) هو «جميع الجولات الصالحة الممكنة (`all feasible tours`)».",
        details: [
          "دالة الهدف (`Objective Function`): تقليل إجمالي مسافة السفر (`Minimize total travel distance`).",
          "متغيرات القرار (`Decision Variables`): ترتيب زيارة المدن (`The order in which cities are visited`).",
          "القيود (`Constraints`): زيارة كل مدينة مرة واحدة بالظبط والعودة لمدينة البداية.",
          "فضاء البحث (`Search Space`): كل الجولات الممكنة التي تحقق القيود (`All feasible tours`).",
          "الحل الأمثل (`Optimal Solution`): الجولة ذات أقصر مسافة إجمالية (`The tour with the shortest total distance`)."
        ],
        whyOthersWrong: "• الاختيار (B): «تقليل المسافة» هو دالة الهدف مش متغيرات القرار، و«أقصر جولة فقط» هي الحل الأمثل مش فضاء البحث كله.\n• الاختيار (C): «زيارة كل مدينة مرة واحدة» ده قيد (`Constraint`)، وعدد المدن `n` ليس فضاء البحث.\n• الاختيار (D): سعر الوقود لم يُذكر كمتغير قرار، ومدينة البداية وحدها ليست فضاء البحث."
      }
    },
    {
      num: 21,
      type: "mcq",
      questionEn: "Which set of real-world problems is explicitly cited in Lecture 1 as practical applications of the Travelling Salesman Problem (TSP)?",
      options: {
        A: "Sorting database text strings, compiling C code, and encrypting passwords",
        B: "Measuring blood glucose, regulating HVAC temperature, and adjusting ventilator pressure",
        C: "Package delivery routing, school bus routing, choosing the hole-drilling order on circuit boards (PCBs), and drone flight waypoint planning",
        D: "Training image classifiers, compressing audio files, and rendering 3D video games"
      },
      answer: "C",
      hintAr: {
        questionExplain: "السؤال بيسأل عن التطبيقات الواقعية الأربعة لمسألة البائع المتجول `TSP` اللي اتذكرت صراحةً في `Slide 31` (`Travelling Salesman Problem Applications`).",
        conceptClue: "افتكر إن `TSP` مش بس مندوب مبيعات على خريطة! في تطبيق صناعي رائع ليه علاقة بالأنظمة المدمجة وهو ترتيب حفر الثقوب على لوحات الدوائر المطبوعة (`circuit boards`)، بالإضافة لتوصيل الطرود، وأتوبيسات المدارس، وتخطيط مسار الدرونز عبر النقاط (`waypoints`)!",
        watchOut: "ما تتلخبطش بين أمثلة «الأنظمة المدمجة» في `Slide 4` (الأنسولين والتكييف والتنفس) وبين تطبيقات «مسألة `TSP`» في `Slide 31`!"
      },
      whyEn: "Slide 31 explicitly lists package delivery routes, school bus routes, drilling holes in circuit board manufacturing, and drone flight planning through waypoints as real-world TSP applications.",
      explanationAr: {
        questionExplain: "السؤال بيختبر حفظك وفهمك للتطبيقات العملية الأربعة لمسألة `TSP` في `Slide 31`.",
        summary: "الاختيار الصحيح هو (`C`): التطبيقات الأربعة المذكورة لـ `TSP` هي: تخطيط مسارات توصيل الطرود، ومسارات أتوبيسات المدارس، واختيار أفضل ترتيب لحفر الثقوب في تصنيع لوحات الدوائر (`circuit boards`)، وتخطيط مسارات الطائرات المسيّرة (`drone flight planning`) عبر نقاط المسار (`waypoints`).",
        details: [
          "1) شركات توصيل الطرود (`Package delivery`): إيجاد أقصر مسار لتوصيل طرود اليوم لتوفير الوقت والوقود.",
          "2) المناطق التعليمية (`School buses`): تخطيط أفضل مسار لأتوبيسات المدارس لنقل الطلاب من وإلى المدرسة.",
          "3) تصنيع لوحات الدوائر (`Manufacturing circuit boards`): اختيار أفضل ترتيب لحفر الثقوب (`drill holes`) يرفع كفاءة التصنيع بشكل كبير جداً (هنا كل ثقب كأنه «مدينة» ورأس المثقاب كأنه «البائع»!).",
          "4) تخطيط رحلات الدرونز (`Drone flight planning`): اختيار المسار الأمثل عبر نقاط المسار المطلوبة (`waypoints`) لتقليل الزمن أو توسيع المساحة المغطاة في رحلة واحدة."
        ],
        whyOthersWrong: "• الاختيار (A): ترتيب النصوص وتجميع كود `C` والتشفير ليست من تطبيقات `TSP` المذكورة.\n• الاختيار (B): قياس الجلوكوز والتحكم في `HVAC` وضغط التنفس الصناعي دي أمثلة على الأنظمة المدمجة في `Slide 4` وليست تطبيقات `TSP`.\n• الاختيار (D): تصنيف الصور وضغط الصوت ورسم الألعاب ثلاثية الأبعاد ليست من تطبيقات `TSP` في المحاضرة."
      }
    },
    {
      num: 22,
      type: "mcq",
      questionEn: "What fundamental trade-off summarizes why we need Metaheuristics for difficult optimization problems (Slides 32–33)?",
      options: {
        A: "Hardware Size ↔ Software Readability",
        B: "Solution Quality ↔ Computational Time",
        C: "Memory Bandwidth ↔ Sensor Accuracy",
        D: "Number of Constraints ↔ Number of Objective Functions"
      },
      answer: "B",
      hintAr: {
        questionExplain: "في `Slide 33`، في صندوق برتقالي بيلخّص المقايضة الأساسية (`trade-off`) اللي بتفسر ليه بنحتاج خوارزميات الـ `Metaheuristics` في المسائل الصعبة. إيه هما الطرفين بتوع المقايضة دي؟",
        conceptClue: "افتكر إن الطرق الدقيقة في المسائل الكبيرة ممكن تاخد «آلاف أو ملايين السنين»! فإحنا بنعمل حل وسط معقول: بنضحّي بجزء بسيط من كمال الحل (مثلاً مسافة أطول شوية في `TSP`) مقابل إننا نوفر إيه؟",
        watchOut: "الاختيارات التانية فيها مصطلحات هندسية مألوفة (زي الهاردوير والذاكرة والقيود)، لكن الصندوق في `Slide 33` بيربط بين جودة الحل وزمن الحساب بالظبط!"
      },
      whyEn: "Slide 33 summarizes the core metaheuristic trade-off as: Solution Quality ↔ Computational Time — sacrificing a little solution quality/optimality guarantee to get a good-enough solution quickly.",
      explanationAr: {
        questionExplain: "السؤال بيختبر الفلسفة الأساسية وراء استخدام الـ `Metaheuristics` والمقايضة الملخصة في `Slides 32–33`.",
        summary: "الاختيار الصحيح هو (`B`): المقايضة الجوهرية هي «جودة الحل مقابل الزمن الحسابي» (`Solution Quality ↔ Computational Time`).",
        details: [
          "في المسائل الصعبة (مثل `TSP` بعدد كبير من المدن)، الطرق الدقيقة قد تحتاج وقتاً لا يُقاس بالساعات أو الأيام بل نظرياً بآلاف أو ملايين السنين (`thousands or even millions of years`).",
          "لذا نلجأ لحل وسط عملي (`reasonable compromise`): التضحية بدرجة بسيطة من جودة الحل (مثلاً قليل من المسافة الإضافية) مقابل الحصول على حل «جيد بما يكفي» (`good-enough solution`) في وقت معقول جداً.",
          "في معظم التطبيقات الواقعية، الحصول على حل جيد بسرعة أنفع بكثير من انتظار الحل المثالي `100%` بعد زمن غير واقعي."
        ],
        whyOthersWrong: "• الاختيار (A): حجم الهاردوير مقابل قراءة الكود ليست المقايضة المذكورة لتبرير الـ `Metaheuristics`.\n• الاختيار (C): عرض نطاق الذاكرة مقابل دقة الحساسات موضوع هاردوير وليس مقايضة التحسين.\n• الاختيار (D): عدد القيود مقابل عدد دوال الهدف لا يمثل مقايضة الجودة والزمن."
      }
    },
    {
      num: 23,
      type: "mcq",
      questionEn: "In the 7-step outline of how a metaheuristic searches the TSP solution space intelligently (Slide 34), what happens immediately after evaluating the initial route's total distance?",
      options: {
        A: "Modify the route to produce a neighboring solution, evaluate the new route, keep promising solutions, continue searching, and stop when a specified condition is satisfied",
        B: "Enumerate and evaluate every single one of the (n - 1)!/2 possible routes exhaustively",
        C: "Delete half of the cities to shrink the distance matrix permanently",
        D: "Prove mathematically that the initial route is already the global optimum"
      },
      answer: "A",
      hintAr: {
        questionExplain: "في الخطوات السبع في `Slide 34` (`How Can Metaheuristics Help?`)، بعد خطوة `1` (توليد مسار مبدئي) وخطوة `2` (حساب مسافته الإجمالية)، إيه اللي الخوارزمية بتعمله في الخطوات من `3` إلى `7`؟",
        conceptClue: "افتكر إن الـ `Metaheuristic` بيبحث بذكاء بدل ما يجرب كل المسارات! فهو بيعدّل المسار عشان يطلع «حل مجاور» (`neighboring solution`)، ويقيّمه، ويحتفظ بالحلول الواعدة (`promising solutions`)، ويكرر لحد ما يتحقق شرط التوقف.",
        watchOut: "استبعد فوراً أي اختيار بيقول «تقييم كل الجولات بالكامل» أو «إثبات الأمثلية العالمية رياضياً» — لأن الـ `Metaheuristics` بتتجنب البحث الشامل ومش بتثبت الأمثلية العالمية!"
      },
      whyEn: "Slide 34 lists the 7 steps: (1) Generate initial route, (2) Evaluate total distance, (3) Modify route to produce a neighboring solution, (4) Evaluate new route, (5) Keep promising solutions, (6) Continue searching, (7) Stop after a specified condition is satisfied.",
      explanationAr: {
        questionExplain: "السؤال بيختبر حفظك وفهمك للخطوات السبع التي تصف آلية عمل خوارزمية `Metaheuristic` على مسألة `TSP` في `Slide 34`.",
        summary: "الاختيار الصحيح هو (`A`): بعد توليد المسار المبدئي وتقييمه، تقوم الخوارزمية بتعديله لإنتاج حل مجاور (`neighboring solution`)، ثم تقييم المسار الجديد، والاحتفاظ بالحلول الواعدة (`promising solutions`)، والاستمرار في البحث حتى يتحقق شرط التوقف المحدد.",
        details: [
          "الخطوات السبع كاملة من `Slide 34`:",
          "1) توليد مسار مبدئي (`Generate an initial route`) ← 2) تقييم مسافته الكلية (`Evaluate its total distance`).",
          "3) تعديل المسار لإنتاج حل مجاور (`Modify the route to produce a neighboring solution`) ← 4) تقييم المسار الجديد (`Evaluate the new route`).",
          "5) الاحتفاظ بالحلول الواعدة (`Keep promising solutions`) ← 6) مواصلة البحث عن حلول أفضل ← 7) التوقف عند تحقق شرط محدد (`specified condition`).",
          "النتيجة: قد لا تُثبت الخوارزمية أن المسار النهائي هو الأمثل عالمياً، لكنها تجد مساراً جيداً جداً في وقت معقول."
        ],
        whyOthersWrong: "• الاختيار (B): تقييم كل الـ `(n - 1)!/2` جولة هو البحث الشامل (`exhaustive search`) اللي الـ `Metaheuristics` جت أصلاً عشان تتجنبه.\n• الاختيار (C): حذف المدن يخرق قيد المسألة الأساسي (زيارة كل مدينة مرة واحدة).\n• الاختيار (D): الـ `Metaheuristic` لا يُثبت الأمثلية العالمية رياضياً، والمسار المبدئي العشوائي نادراً ما يكون الأمثل أصلاً."
      }
    },
    {
      num: 24,
      type: "mcq",
      questionEn: "Which statement accurately contrasts Exploration and Exploitation in metaheuristic optimization (Slides 35–37)?",
      options: {
        A: "Exploration is local search that refines a single peak; Exploitation is global search that samples new unexplored regions",
        B: "Exploration and Exploitation are identical synonyms for exhaustive brute-force search",
        C: "Exploration stops the algorithm early; Exploitation deletes constraints from the problem",
        D: "Exploration = Global search (searching broadly across different regions to discover promising areas and avoid local optima); Exploitation = Local search (searching deeply around a promising region to refine and improve solution quality)"
      },
      answer: "D",
      hintAr: {
        questionExplain: "السؤال بيقارن بين الآليتين الأساسيتين في الـ `Metaheuristics` في `Slides 35–37`: الاستكشاف `Exploration` والاستغلال `Exploitation`.",
        conceptClue: "افتكر المعادلتين في أسفل الرسومات التوضيحية: `Exploration → Discover promising regions` (بحث واسع وعالمي عبر جبال مختلفة عشان ما نفوّتش جبل أعلى)، بينما `Exploitation → Improve promising solutions` (بحث محلي عميق حول منطقة واعدة اكتشفناها فعلاً عشان نوصل لأعلى نقطة فيها).",
        watchOut: "الفخ الكلاسيكي جداً هو عكس المصطلحين ببعض: اوعى تربط `Exploration` بالبحث المحلي أو `Exploitation` بالبحث العالمي!"
      },
      whyEn: "Slides 35–37 define Exploration as global search (broadly discovering promising regions to avoid local optima) and Exploitation as local search (concentrating deeply around promising solutions to refine and improve quality).",
      explanationAr: {
        questionExplain: "السؤال بيختبر فهمك الدقيق لمفهومي الاستكشاف (`Exploration`) والاستغلال (`Exploitation`) وربطهما بالبحث العالمي والمحلي في `Slides 35–37`.",
        summary: "الاختيار الصحيح هو (`D`): الاستكشاف (`Exploration`) يساوي البحث العالمي (`Global search`) لاكتشاف مناطق واعدة جديدة وتجنب الانحباس في الحدود المحلية، أما الاستغلال (`Exploitation`) فيساوي البحث المحلي (`Local search`) للبحث بعمق حول منطقة واعدة لتحسين جودة الحل.",
        details: [
          "الاستكشاف (`Exploration` = `Global search`): أخذ عينات من مناطق مختلفة عبر فضاء البحث، يمنع التركيز المبكر على جبل واحد، ويساعد على تجنب العلقان في `local optima`.",
          "الاستغلال (`Exploitation` = `Local search`): التركيز في جوار الحلول الواعدة (`neighborhood of promising solutions`) وتسلق المنطقة المرتفعة المكتشفة لصقل الحل وتحسين جودته (`refine the solution`).",
          "الاختصار الذهبي من `Slide 35`: `Exploration → Discover promising regions`، و `Exploitation → Improve promising solutions`."
        ],
        whyOthersWrong: "• الاختيار (A): عكس التعريفين تماماً؛ `Exploration` عالمي و `Exploitation` محلي.\n• الاختيار (B): ليسا مترادفين ولا هما بحث شامل عشوائي (`brute-force`).\n• الاختيار (C): لا علاقة لأي منهما بالإيقاف المبكر أو حذف القيود."
      }
    },
    {
      num: 25,
      type: "mcq",
      questionEn: "According to Slide 38 (The Exploration–Exploitation Trade-off), what happens if a metaheuristic performs TOO MUCH exploration versus TOO MUCH exploitation?",
      options: {
        A: "Too much exploration gets trapped in a local optimum immediately; too much exploitation finds the exact global optimum instantly",
        B: "Too much exploration wastes time searching different regions without sufficiently improving promising solutions; too much exploitation concentrates around a local optimum and fails to discover better regions elsewhere",
        C: "Too much exploration reduces computational time to zero; too much exploitation guarantees global optimality",
        D: "Both extremes always produce the exact same optimal solution"
      },
      answer: "B",
      hintAr: {
        questionExplain: "السؤال بيسأل عن مخاطر الإخلال بالتوازن في `Slide 38`: إيه اللي بيحصل لو الخوارزمية عملت استكشاف زيادة عن اللزوم (`too much exploration`)، وإيه اللي بيحصل لو عملت استغلال زيادة عن اللزوم (`too much exploitation`)؟",
        conceptClue: "تخيّل مستكشف في سلسلة جبال: لو قعد ينطّ من جبل لجبل طول اليوم من غير ما يتسلق ولا جبل كويس، هيضيع وقته من غير ما يحسّن أي حل! ولو قعد يتسلق أول تلة صغيرة شافها ومبصش حواليه خالص، هيتحبس في قمة محلية ويفوّت الجبل الأعلى!",
        watchOut: "اوعى تخلط بين عواقب الطرفين أو تفتكر إن الإفراط في أي واحد منهم بيضمن الحل الأمثل العالمي!"
      },
      whyEn: "Slide 38 explains that too much exploration spends lots of time searching regions without sufficiently improving promising solutions, while too much exploitation gets stuck around a local optimum and misses better regions elsewhere.",
      explanationAr: {
        questionExplain: "السؤال بيختبر فهمك لمقايضة الاستكشاف والاستغلال (`The Exploration–Exploitation Trade-off`) الموضحة في `Slide 38`.",
        summary: "الاختيار الصحيح هو (`B`): الإفراط في الاستكشاف (`too much exploration`) يهدر وقتاً طويلاً في التنقل بين المناطق دون تحسين كافٍ للحلول الواعدة، بينما الإفراط في الاستغلال (`too much exploitation`) يحصر البحث حول حد محلي (`local optimum`) ويفشل في اكتشاف مناطق أفضل في أماكن أخرى.",
        details: [
          "نتيجة `Too much exploration`: الخوارزمية تقفز باستمرار بين مناطق متفرقة (تشتت في البحث) فتقضي وقتاً طويلاً بلا صقل كافٍ (`without sufficiently improving promising solutions`).",
          "نتيجة `Too much exploitation`: الخوارزمية تتقارب بسرعة شديدة حول أول قمة محلية (`local optimum`) وتعمى عن القمم الأعلى في باقي فضاء البحث.",
          "الخلاصة: نجاح أي `Metaheuristic` يعتمد على الموازنة الذكية بين الاستكشاف الواسع (`broad exploration`) والاستغلال المكثف (`intensive exploitation`)."
        ],
        whyOthersWrong: "• الاختيار (A): عكس المشكلتين وادّعى خطأً أن الإفراط في الاستغلال يجد الأمثل العالمي فوراً.\n• الاختيار (C): الإفراط في الاستكشاف يطيل الزمن ولا يقلله لصفر، والإفراط في الاستغلال يزيد خطر العلقان في `local optimum`.\n• الاختيار (D): الطرفان يسببان فشلين مختلفين تماماً في جودة وتقارب البحث."
      }
    },
    {
      num: 26,
      type: "mcq",
      questionEn: "In the Classification Hierarchy of Metaheuristic Optimization Algorithms (Slide 39), which algorithms belong to the 'Physics/Chemistry-Based' subcategory under Nature-Inspired Metaheuristics?",
      options: {
        A: "Genetic Algorithm (GA), Differential Evolution (DE), and Evolution Strategies",
        B: "Particle Swarm Optimization (PSO), Ant Colony Optimization (ACO), Artificial Bee Colony (ABC), and Grey Wolf Optimizer (GWO)",
        C: "Simulated Annealing (SA), Gravitational Search Algorithm (GSA), and Harmony Search",
        D: "Hill Climbing, Tabu Search, Variable Neighborhood Search, and Guided Local Search"
      },
      answer: "C",
      hintAr: {
        questionExplain: "بناءً على شجرة تصنيف خوارزميات الـ `Metaheuristics` في `Slide 39`، أنهي مجموعة من الخوارزميات بتندرج تحت الفئة الفرعية القائمة على الفيزياء/الكيمياء `Physics/Chemistry-Based` ضمن الـ `Nature-Inspired Metaheuristics`؟",
        conceptClue: "راجع الفروع التلاتة تحت `Nature-Inspired`: الفرع الأول تطوري (`EA`: جينات وتطور)، والفرع التاني أسراب (`SI`: نمل ونحل وذئاب وأسراب)، والفرع التالت فيزياء وكيمياء (تلدين المعادن `Annealing` والجاذبية `Gravitational` والهارموني).",
        watchOut: "الاختيارات الأربعة كلها فروع حقيقية من `Slide 39`! ركّز إن السؤال طالب فرع `Physics/Chemistry-Based` بالتحديد."
      },
      whyEn: "Slide 39 classifies Simulated Annealing (SA), Gravitational Search Algorithm (GSA), and Harmony Search under Nature-Inspired → Physics/Chemistry-Based.",
      explanationAr: {
        questionExplain: "السؤال بيختبر إتقانك الكامل لمخطط تصنيف خوارزميات الـ `Metaheuristics` في `Slide 39`، خاصة فروع `Nature-Inspired Metaheuristics` الثلاثة.",
        summary: "الاختيار الصحيح هو (`C`): الخوارزميات القائمة على الفيزياء/الكيمياء (`Physics/Chemistry-Based`) هي: التلدين المحاكى (`Simulated Annealing - SA`)، وخوارزمية البحث بالجاذبية (`Gravitational Search Algorithm - GSA`)، والبحث بالتناغم (`Harmony Search`).",
        details: [
          "فروع `Nature-Inspired Metaheuristics` الثلاثة في `Slide 39`:",
          "1) `Evolutionary Algorithms (EA)`: `Genetic Algorithm (GA)`، و `Differential Evolution (DE)`، و `Evolution Strategies`.",
          "2) `Swarm Intelligence (SI)`: `Particle Swarm Optimization (PSO)`، و `Ant Colony Optimization (ACO)`، و `Artificial Bee Colony (ABC)`، و `Grey Wolf Optimizer (GWO)`.",
          "3) `Physics/Chemistry-Based`: `Simulated Annealing (SA)`، و `Gravitational Search Algorithm (GSA)`، و `Harmony Search`."
        ],
        whyOthersWrong: "• الاختيار (A): هذه هي فئة الخوارزميات التطورية `Evolutionary Algorithms (EA)`.\n• الاختيار (B): هذه هي فئة ذكاء الأسراب `Swarm Intelligence (SI)`.\n• الاختيار (D): هذه هي فئة `Local Search Based` تحت `Non-Nature-Inspired Metaheuristics`."
      }
    },
    {
      num: 27,
      type: "mcq",
      questionEn: "In the same Classification Hierarchy (Slide 39), how are 'Non-Nature-Inspired Metaheuristics' subdivided, and which algorithms fall under each branch?",
      options: {
        A: "Local Search Based (Hill Climbing, Tabu Search, Variable Neighborhood Search, Guided Local Search) and Population-Based Non-Biological (Scatter Search, Path Relinking)",
        B: "Swarm Intelligence (PSO, ACO) and Evolutionary Algorithms (GA, DE)",
        C: "Exact Methods (Linear Programming) and Calculus Methods (Gradient Descent)",
        D: "Physics-Based (Simulated Annealing, GSA) and Chemistry-Based (Harmony Search)"
      },
      answer: "A",
      hintAr: {
        questionExplain: "في النص اليمين من شجرة التصنيف في `Slide 39` (`Non-Nature-Inspired Metaheuristics`)، الفرع ده بينقسم لأي فئتين فرعيتين، وإيه الخوارزميات اللي تحت كل فئة؟",
        conceptClue: "تحت `Non-Nature-Inspired` في فرعين بس: الأول قائم على البحث المحلي (`Local Search Based` — وبيضم `Hill Climbing` و `Tabu Search`...)، والتاني قائم على مجموعة حلول غير بيولوجية (`Population-Based Non-Biological` — وبيضم خوارزميتين بالظبط!).",
        watchOut: "استبعد أي اختيار فيه خوارزميات مستوحاة من الطبيعة (`GA, PSO, ACO, SA, GSA`) أو طرق دقيقة (`Linear Programming`)!"
      },
      whyEn: "Slide 39 divides Non-Nature-Inspired Metaheuristics into Local Search Based (Hill Climbing, Tabu Search, Variable Neighborhood Search, Guided Local Search) and Population-Based (Non-Biological) (Scatter Search, Path Relinking).",
      explanationAr: {
        questionExplain: "السؤال بيغطي الجانب الأيمن الكامل من شجرة تصنيف خوارزميات الـ `Metaheuristics` في `Slide 39` (`Non-Nature-Inspired Metaheuristics`).",
        summary: "الاختيار الصحيح هو (`A`): الخوارزميات غير المستوحاة من الطبيعة (`Non-Nature-Inspired`) تنقسم إلى فرعين: القائمة على البحث المحلي (`Local Search Based`: `Hill Climbing`, `Tabu Search`, `Variable Neighborhood Search`, `Guided Local Search`)، والقائمة على السكان غير البيولوجية (`Population-Based Non-Biological`: `Scatter Search`, `Path Relinking`).",
        details: [
          "الفرع الأول — `Local Search Based`: يضم `Hill Climbing` (موضوع المحاضرة التانية!)، و `Tabu Search`، و `Variable Neighborhood Search`، و `Guided Local Search`.",
          "الفرع الثاني — `Population-Based (Non-Biological)`: يضم `Scatter Search` و `Path Relinking`.",
          "انتبه إن ليس كل خوارزمية `Population-Based` بالضرورة بيولوجية أو مستوحاة من الطبيعة — بدليل وجود فرع `Population-Based (Non-Biological)`!"
        ],
        whyOthersWrong: "• الاختيار (B): `Swarm Intelligence` و `Evolutionary Algorithms` تحت `Nature-Inspired Metaheuristics`.\n• الاختيار (C): `Linear Programming` و `Gradient Descent` طرق دقيقة (`Exact Methods`) وليست `Metaheuristics`.\n• الاختيار (D): `Simulated Annealing` و `GSA` و `Harmony Search` كلها تندرج تحت `Nature-Inspired → Physics/Chemistry-Based`."
      }
    },
    {
      num: 28,
      type: "tf",
      questionEn: "True or False: In the interdisciplinary trisection diagram (Slide 2), the link between Embedded Systems and AI & Machine Learning is labeled 'AI on Hardware (TinyML)', and the link between Embedded Systems and Metaheuristic Optimization is labeled 'Hardware-Aware Optimization'.",
      options: {
        T: "True (صح)",
        F: "False (غلط)"
      },
      answer: "T",
      hintAr: {
        questionExplain: "العبارة بتتحقق من تسميات أضلاع مثلث التقاطع في `Slide 2`: هل الرابط بين الأنظمة المدمجة والذكاء الاصطناعي هو `AI on Hardware (TinyML)`، والرابط بين الأنظمة المدمجة والتحسين بالـ `Metaheuristics` هو `Hardware-Aware Optimization`؟",
        conceptClue: "راجع التلات روابط على أضلاع المثلث في `Slide 2`: واحد بيحط الذكاء الاصطناعي على الهاردوير (`TinyML`)، وواحد بيعمل تحسين واعي بقيود الهاردوير، والتالت بين الذكاء الاصطناعي والتحسين اسمه `Smart Tuning & Learning`.",
        watchOut: "تأكد إن مفيش تبديل بين أسماء الأضلاع الثلاثة قبل ما تختار!"
      },
      whyEn: "Slide 2 explicitly labels the Embedded–AI edge 'AI on Hardware (TinyML)', the Embedded–Metaheuristic edge 'Hardware-Aware Optimization', and the AI–Metaheuristic edge 'Smart Tuning & Learning'.",
      explanationAr: {
        questionExplain: "العبارة بتختبر حفظك وفهمك للروابط الثلاثية في الرسم البياني التمهيدي (`Slide 2`).",
        summary: "العبارة صحيحة (`True` — صح): بالفعل يربط `AI on Hardware (TinyML)` بين الأنظمة المدمجة والذكاء الاصطناعي، ويربط `Hardware-Aware Optimization` بين الأنظمة المدمجة والتحسين بالـ `Metaheuristics`.",
        details: [
          "الضلع الأيسر (`Embedded Systems ↔ AI & ML`): `AI on Hardware (TinyML)`.",
          "الضلع الأيمن (`Embedded Systems ↔ Metaheuristic Optimization`): `Hardware-Aware Optimization`.",
          "الضلع السفلي (`AI & ML ↔ Metaheuristic Optimization`): `Smart Tuning & Learning`.",
          "والمركز الجامع للتلاتة هو `Optimized Intelligent Systems`."
        ],
        whyOthersWrong: "الاختيار (`False` — غلط) خاطئ لأن التسميتين المذكورتين في العبارة مطابقتان حرفياً لما ورد في مخطط `Slide 2` دون أي تبديل."
      }
    },
    {
      num: 29,
      type: "tf",
      questionEn: "True or False: Like a general-purpose laptop or desktop, an embedded system is primarily designed to run many unrelated general tasks with abundant memory and high power availability.",
      options: {
        T: "True (صح)",
        F: "False (غلط)"
      },
      answer: "F",
      hintAr: {
        questionExplain: "العبارة بتقارن النظام المدمج `embedded system` باللابتوب والديسكتوب، وبتدّعي إنه زيهم مصمم لتشغيل مهام عامة كتير غير مترابطة بذاكرة وفيرة وطاقة عالية.",
        conceptClue: "اسأل نفسك: هل النظام المدمج «زي» اللابتوب (`Like`) ولا «على عكس» اللابتوب (`Unlike`)؟ وافتكر قيود الموارد التلاتة المذكورة في `Slide 3`.",
        watchOut: "دقّق جداً في أول كلمة في العبارة (`Like`) وقارن بين موارد ومهام الأنظمة المدمجة وبين الكمبيوتر العام قبل ما تحكم!"
      },
      whyEn: "Slide 3 states that UNLIKE a general-purpose computer, an embedded system is built for one or a few dedicated tasks and operates with limited resources (low power, small memory, physical constraints).",
      explanationAr: {
        questionExplain: "العبارة بتختبر التمييز الأساسي بين الأنظمة المدمجة وأجهزة الكمبيوتر متعددة الأغراض في `Slide 3`.",
        summary: "العبارة خاطئة (`False` — غلط): على عكس اللابتوب والديسكتوب، النظام المدمج مصمم لمهمة واحدة أو بضع مهام مخصصة (`one or a few dedicated tasks`) ويعمل بموارد محدودة.",
        details: [
          "الأنظمة المدمجة تعمل تحت موارد مقيدة: طاقة منخفضة (`low power`)، وذاكرة صغيرة (`small memory`)، وقيود فيزيائية محددة (`specific physical constraints`).",
          "أما تشغيل العديد من البرامج العامة غير المترابطة بذاكرة وفيرة فده وصف أجهزة الـ `general-purpose computers` (مثل اللابتوب والديسكتوب)."
        ],
        whyOthersWrong: "الاختيار (`True` — صح) خاطئ لأن العبارة نسبت خصائص الكمبيوتر متعدد الأغراض (`abundant memory`, `high power`, `many unrelated tasks`) إلى النظام المدمج، وهذا عكس `Slide 3` تماماً."
      }
    },
    {
      num: 30,
      type: "tf",
      questionEn: "True or False: Mechanical ventilators used in intensive care units (ICUs) rely on complex sensor loops to measure lung pressure, volume, and oxygen flow, adjusting airflow in real-time to breathe for a patient.",
      options: {
        T: "True (صح)",
        F: "False (غلط)"
      },
      answer: "T",
      hintAr: {
        questionExplain: "العبارة بتوصف طريقة عمل أجهزة التنفس الصناعي `Mechanical Ventilators` في العناية المركزة `ICUs`: هل فعلاً بتعتمد على حلقات حساسات معقدة لقياس ضغط الرئة وحجمها وتدفق الأكسجين وتعديل تدفق الهواء لحظياً (`real-time`)؟",
        conceptClue: "راجع التلات قياسات المذكورة في الفقرة الأخيرة من `Slide 4` وشوف هل كلها تخص الرئة والأكسجين وتعديل الهواء لحظياً ولا في عنصر دخيل.",
        watchOut: "دقّق في الثلاث متغيرات المقاسة (`lung pressure, volume, oxygen flow`) وزمن الاستجابة (`real-time`)."
      },
      whyEn: "Slide 4 states verbatim that mechanical ventilators in ICUs use complex sensor loops to measure lung pressure, volume, and oxygen flow, adjusting airflow in real-time to breathe for a patient.",
      explanationAr: {
        questionExplain: "العبارة بتختبر دقة استيعابك لمثال أجهزة التنفس الصناعي الطبية في `Slide 4`.",
        summary: "العبارة صحيحة (`True` — صح): أجهزة التنفس الصناعي في العناية المركزة (`ICUs`) تستخدم حلقات حساسات معقدة لقياس ضغط الرئة وحجمها وتدفق الأكسجين وتعديل تدفق الهواء في الوقت الحقيقي (`real-time`).",
        details: [
          "القياسات الثلاثة في حلقة الحساسات: `lung pressure`، و `volume`، و `oxygen flow`.",
          "الفعل الفوري (`Real-Time Actuation`): ضبط تدفق الهواء باستمرار للتنفس نيابةً عن المريض، وهو مثال نموذجي لنظام مدمج حرج للسلامة."
        ],
        whyOthersWrong: "الاختيار (`False` — غلط) خاطئ لأن كل تفاصيل العبارة مطابقة تماماً للوصف الوارد في `Slide 4`."
      }
    },
    {
      num: 31,
      type: "tf",
      questionEn: "True or False: In optimization problems, Cost, Weight, and Waste are undesirable quantities that we typically aim to maximize, while Speed and Profit are minimized.",
      options: {
        T: "True (صح)",
        F: "False (غلط)"
      },
      answer: "F",
      hintAr: {
        questionExplain: "العبارة بتقول إن في مسائل التحسين، التكلفة `Cost` والوزن `Weight` والهدر `Waste` هي حاجات غير مرغوبة وبنحاول «نعظّمها» (`maximize`)، بينما السرعة `Speed` والربح `Profit` بنحاول «نقلّلهم» (`minimize`).",
        conceptClue: "اقرأ العبارة ببطء: هي بدأت بصفة صح (`undesirable`)، لكن بص للفعل اللي بعدها (`maximize` ولا `minimize`)!",
        watchOut: "فخ القراءة السريعة: النص حاطط كلمة `undesirable` في الأول، فلازم تكمّل قراءة الأفعال (`maximize` و `minimize`) وتتحقق هل الاتجاهين مطابقين لـ `Slide 7` ولا لأ."
      },
      whyEn: "Undesirable quantities (Cost, Weight, Waste, energy use) are MINIMIZED, whereas desirable quantities (Speed, Profit, efficiency) are MAXIMIZED (Slide 7).",
      explanationAr: {
        questionExplain: "العبارة بتختبر انتباهك لاتجاه التحسين (`Minimize` vs `Maximize`) في `Slide 7`.",
        summary: "العبارة خاطئة (`False` — غلط): الأشياء غير المرغوبة (`Cost, Weight, Waste`) بنسعى لتقليلها (`minimize`) وليس تعظيمها، والأشياء المرغوبة (`Speed, Profit`) بنسعى لتعظيمها (`maximize`) وليس تقليلها.",
        details: [
          "أسهم `Minimize ↓` في `Slide 7`: التكلفة (`Cost`)، الوزن (`Weight`)، الهدر (`Waste`)، واستهلاك الطاقة (`energy use`).",
          "أسهم `Maximize ↑` في `Slide 7`: السرعة (`Speed`)، الربح (`Profit`)، والكفاءة (`efficiency`)."
        ],
        whyOthersWrong: "الاختيار (`True` — صح) خاطئ لأن العبارة عكست تماماً بين الكميات التي نُقلّلها والكميات التي نُعظّمها."
      }
    },
    {
      num: 32,
      type: "tf",
      questionEn: "True or False: Requiring a bridge to hold at least 80,000 pounds and a chemical mixture to be at least 99% pure are examples of equality constraints.",
      options: {
        T: "True (صح)",
        F: "False (غلط)"
      },
      answer: "F",
      hintAr: {
        questionExplain: "العبارة بتقول إن شرط «جسر يتحمل `80,000` رطل على الأقل» وشرط «خليط كيميائي نقي بنسبة `99%` على الأقل» هما أمثلة على قيود المساواة `equality constraints`.",
        conceptClue: "ترجم عبارة «على الأقل» (`at least`) لعلامة رياضية: هل هي `=` (مساواة تامة) ولا `≥` (أكبر من أو يساوي — يعني متباينة `inequality`)؟",
        watchOut: "وجود المثالين فعلاً في `Slide 9` لوحده مش كفاية؛ لازم تتحقق من نوع القيد المنسوب لهم في آخر الجملة!"
      },
      whyEn: "'At least' corresponds to '>=' (load >= 80,000 lbs; purity >= 99%), which are inequality constraints, not equality constraints (like a + b = 10).",
      explanationAr: {
        questionExplain: "العبارة بتختبر قدرتك على التمييز الرياضي بين قيود المساواة (`equality`) وقيود المتباينة (`inequality`) في أمثلة `Slide 9`.",
        summary: "العبارة خاطئة (`False` — غلط): عبارة «على الأقل» (`at least`) تعني `≥` (`load ≥ 80,000` و `purity ≥ 99%`)، وبالتالي هما قيود متباينة (`inequality constraints`) وليسوا قيود مساواة.",
        details: [
          "لو الجسر يتحمل `100,000` رطل أو الخليط نقي بنسبة `99.5%`، فده مقبول تماماً ويحقق القيد — إذن القيد هو `≥` (متباينة).",
          "أمثلة قيود المساواة (`equality constraints`) في `Slide 9` هي التي تستخدم علامة `=` بالظبط، مثل `a + b = 10` و `a*b/(a+b) = 3`.",
          "مثال آخر للمتباينة في `Slide 9`: حاصل ضرب ضلعي مستطيل أقل من `5` (`a * b < 5`)."
        ],
        whyOthersWrong: "الاختيار (`True` — صح) خاطئ لأن قيود المساواة (`equality constraints`) تفرض علامة `=` فقط، بينما صيغة `at least` تفرض المتباينة `≥`."
      }
    },
    {
      num: 33,
      type: "tf",
      questionEn: "True or False: A mathematical function has only one unique global minimum value, even though multiple distinct points in the landscape can share that same value.",
      options: {
        T: "True (صح)",
        F: "False (غلط)"
      },
      answer: "T",
      hintAr: {
        questionExplain: "العبارة بتقول إن أي دالة رياضية بيكون ليها قيمة واحدة فريدة فقط للـ `global minimum`، حتى لو كان ممكن أكتر من نقطة مختلفة في الدالة يتشاركوا نفس القيمة الدنيا دي.",
        conceptClue: "تخيّل دالة زي `cos(x)`: أقل قيمة ليها على الإطلاق هي رقم واحد فريد (`-1`)، بس بتحصل عند نقاط كتير (`π, 3π, -π, ...`). راجع خانة `Quantity` في جدول `Slide 12`!",
        watchOut: "ما تتلخبطش بين تفرد «القيمة» (`unique value`) وإمكانية تعدد «النقاط» (`multiple points`) اللي بتحققها."
      },
      whyEn: "Slide 12 explicitly states in the Global Minimum Quantity cell: 'A function has only one unique global minimum value (though multiple points can share that value).'",
      explanationAr: {
        questionExplain: "العبارة بتختبر دقة فهمك للفرق بين قيمة الـ `Global Minimum` وعدد النقاط التي تحققها في جدول `Slide 12`.",
        summary: "العبارة صحيحة (`True` — صح): للدالة قيمة واحدة فريدة فقط للحد الأدنى العالمي (`only one unique global minimum value`)، مع إمكانية اشتراك عدة نقاط مختلفة في نفس هذه القيمة.",
        details: [
          "لا يمكن لدالة أن يكون لها «قيمتان مختلفتان» للـ `global minimum` (مثلاً `5` و `8`) لأن الأصغر منهما فقط (`5`) هو الأدنى عالمياً.",
          "لكن يمكن أن تصل الدالة لنفس القيمة الدنيا `5` عند أكثر من مدخل `x` مختلف — تماماً كما رأينا في مثال `TSP` لأربع مدن حيث حقق المسار `A→B→D→C→A` وعكسه `A→C→D→B→A` نفس القيمة الدنيا `80`!"
        ],
        whyOthersWrong: "الاختيار (`False` — غلط) خاطئ لأن النص مطابق حرفياً لخانة `Quantity` تحت `Global Minimum` في `Slide 12`."
      }
    },
    {
      num: 34,
      type: "tf",
      questionEn: "True or False: Metaheuristics are problem-specific shortcuts or 'rules of thumb' (such as a single chess strategy rule) that only work for one particular problem.",
      options: {
        T: "True (صح)",
        F: "False (غلط)"
      },
      answer: "F",
      hintAr: {
        questionExplain: "العبارة بتعرّف الـ `Metaheuristics` بأنها اختصارات خاصة بمسألة واحدة (`problem-specific shortcuts / rules of thumb`) زي قاعدة شطرنج بتشتغل لمسألة واحدة بس.",
        conceptClue: "اسأل نفسك: التعريف ده في `Slide 13` مكتوب قصاد `Heuristics` ولا قصاد `Metaheuristics`؟",
        watchOut: "مقطع `Meta` هو اللي بيغيّر المعنى بالكامل من «خاص بمسألة واحدة» إلى «إطار عام عالي المستوى»!"
      },
      whyEn: "That definition describes Heuristics. Metaheuristics are general-purpose higher-level master strategies designed to guide underlying heuristics across many different problems (Slide 13).",
      explanationAr: {
        questionExplain: "العبارة بتختبر قدرتك على التفرقة بين `Heuristics` و `Metaheuristics` في `Slide 13`.",
        summary: "العبارة خاطئة (`False` — غلط): هذا هو تعريف الـ `Heuristics`، أما الـ `Metaheuristics` فهي استراتيجيات رئيسية عامة الغرض (`general-purpose master strategies`) لا ترتبط بمسألة واحدة بعينها.",
        details: [
          "الـ `Heuristics`: اختصارات مخصصة لمسألة واحدة (`problem-specific shortcuts / rules of thumb`) مثل قاعدة استراتيجية في الشطرنج.",
          "الـ `Metaheuristics`: أطر عمل عليا (`higher-level frameworks`) توجّه الـ `heuristics` وتستكشف فضاءات البحث الضخمة في مسائل متنوعة."
        ],
        whyOthersWrong: "الاختيار (`True` — صح) خاطئ لأن العبارة خلطت بين تعريف `Heuristics` وتعريف `Metaheuristics`."
      }
    },
    {
      num: 35,
      type: "tf",
      questionEn: "True or False: According to the Exact vs. Approximate comparison table (Slide 14), exact methods require smooth, continuous, math-friendly landscapes, whereas approximate methods handle jagged, discontinuous, 'noisy' landscapes.",
      options: {
        T: "True (صح)",
        F: "False (غلط)"
      },
      answer: "T",
      hintAr: {
        questionExplain: "العبارة بتراجع صف تعقيد المسألة `Problem Complexity` في جدول `Slide 14`: هل الطرق الدقيقة `exact methods` بتحتاج دوال سلسة متصلة (`smooth, continuous, math-friendly`)، بينما الطرق التقريبية `approximate methods` بتتعامل مع الدوال المتعرجة والمتقطعة والمشوشة (`jagged, discontinuous, noisy`)؟",
        conceptClue: "افتكر إن الطرق القائمة على التفاضل (`Calculus`) محتاجة دالة قابلة للاشتقاق وسلسة، أما الـ `Metaheuristics` مش محتاجة مشتقات فبتشتغل حتى لو السطح متعرج ومتقطع.",
        watchOut: "تأكد إن كل نوع متوصّل بوصف السطح الصحيح بتاعه بدون تبديل!"
      },
      whyEn: "Slide 14's Problem Complexity row directly contrasts Exact Methods ('Requires smooth, continuous, math-friendly landscapes') with Approximate Methods ('Handles jagged, discontinuous, noisy landscapes').",
      explanationAr: {
        questionExplain: "العبارة بتختبر صف `Problem Complexity` في جدول المقارنة المباشرة بـ `Slide 14`.",
        summary: "العبارة صحيحة (`True` — صح): الطرق الدقيقة تتطلب دوالاً سلسة ومتصلة، بينما الطرق التقريبية تتعامل مع المسائل المتعرجة والمتقطعة والمشوشة.",
        details: [
          "الطرق الدقيقة مثل التفاضل (`Calculus / Gradient Descent`) والبرمجة الخطية (`LP`) تفترض بنية رياضية نظيفة وسلسة.",
          "في الواقع الهندسي ومسائل التوافيق (مثل `TSP`)، فضاء البحث متقطع ومليء بالتعرجات والضوضاء (`jagged, discontinuous, noisy`)، وهنا تتفوق الطرق التقريبية (`Approximate / Metaheuristics`)."
        ],
        whyOthersWrong: "الاختيار (`False` — غلط) خاطئ لأن المقارنة المذكورة مطابقة نصياً لصف `Problem Complexity` في `Slide 14`."
      }
    },
    {
      num: 36,
      type: "tf",
      questionEn: "True or False: In the standard Travelling Salesman Problem (TSP), breaking the route into multiple smaller disconnected trips (sub-tours) is generally allowed as long as every city is visited.",
      options: {
        T: "True (صح)",
        F: "False (غلط)"
      },
      answer: "F",
      hintAr: {
        questionExplain: "العبارة بتقول إن في مسألة `TSP` القياسية، تكسير المسار لرحلات فرعية منفصلة (`sub-tours`) مسموح عادي طالما كل مدينة اتزارت.",
        conceptClue: "افتكر علامة الـ `X` الحمراء الكبيرة في `Slide 18` فوق الرسمة اللي فيها حلقتين منفصلتين طالعين من البائع!",
        watchOut: "تأكد هل شرط زيارة كل مدينة يكفي لقبول الـ `sub-tours` أم أن قواعد `TSP` في `Slide 18` بتشترط دورة واحدة متصلة فقط!"
      },
      whyEn: "Slide 18 explicitly states: 'Usually sub-tours where the route is broken into multiple trips are not allowed.'",
      explanationAr: {
        questionExplain: "العبارة بتختبر قاعدة منع الجولات الفرعية (`sub-tours`) في `Slide 18`.",
        summary: "العبارة خاطئة (`False` — غلط): الجولات الفرعية (`sub-tours`) التي تقسم المسار إلى عدة رحلات منفصلة غير مسموح بها عادةً في `TSP`؛ يجب أن تكون الجولة حلقة واحدة كاملة.",
        details: [
          "الهدف في `TSP` هو إيجاد أقصر جولة كاملة واحدة (`shortest possible complete tour`) تزور كل مدينة مرة واحدة وتعود لنقطة البداية في النهاية فقط.",
          "في `Slide 18` يظهر رفض صريح لتقسيم المسار إلى رحلتين منفصلتين (`sub-tours`) بعلامة خطأ حمراء."
        ],
        whyOthersWrong: "الاختيار (`True` — صح) خاطئ لأن `Slide 18` تنص صراحةً على أن الـ `sub-tours` غير مسموح بها."
      }
    },
    {
      num: 37,
      type: "tf",
      questionEn: "True or False: For a symmetric TSP, there are only 3 distinct tours for 4 cities, whereas for 20 cities the number of distinct tours explodes to (20 - 1)! / 2 ≈ 6.08 × 10¹⁶.",
      options: {
        T: "True (صح)",
        F: "False (غلط)"
      },
      answer: "T",
      hintAr: {
        questionExplain: "العبارة بتقارن عدد الجولات المتميزة في `Symmetric TSP` بين `4` مدن (`3` جولات فقط) وبين `20` مدينة (`19! / 2 ≈ 6.08 × 10¹⁶` جولة).",
        conceptClue: "طبّق قانون الـ `Symmetric TSP` وهو `(n - 1)! / 2` على `n = 4` وعلى `n = 20`، وراجع الأرقام المعروضة في `Boxes 6 & 9` في `Slide 23`.",
        watchOut: "دقّق كويس في عدد جولات `4` مدن (هل قسمت على `2`؟) وفي قيمة الأس في `6.08 × 10¹⁶`!"
      },
      whyEn: "Slide 23 shows: for 4 cities, (4-1)!/2 = 3!/2 = 3 distinct tours; for 20 cities, (20-1)!/2 = 19!/2 = 60,822,550,204,416,000 ≈ 6.08 × 10¹⁶ distinct tours.",
      explanationAr: {
        questionExplain: "العبارة بتختبر الأرقام الدقيقة للانفجار التوافقي في `Symmetric TSP` المعروضة في `Slide 23`.",
        summary: "العبارة صحيحة (`True` — صح): مع `4` مدن يوجد `3` جولات متميزة فقط، لكن عند `20` مدينة يقفز العدد إلى `19! / 2 ≈ 6.08 × 10¹⁶` جولة.",
        details: [
          "حالة `n = 4`: `(4 - 1)! / 2 = 6 / 2 = 3` جولات متميزة.",
          "حالة `n = 20`: `(20 - 1)! / 2 = 19! / 2 = 60,822,550,204,416,000 ≈ 6.08 × 10¹⁶` جولة متميزة.",
          "هذا النمو المضروبي (`factorial growth`) هو الدليل العملي القاطع على سبب استحالة تجربة كل الجولات في المسائل الكبيرة والحاجة لخوارزميات `Metaheuristics`."
        ],
        whyOthersWrong: "الاختيار (`False` — غلط) خاطئ لأن القيمتين لـ `n = 4` و `n = 20` صحيحتان تماماً ومطابقتان لـ `Slide 23`."
      }
    },
    {
      num: 38,
      type: "tf",
      questionEn: "True or False: In the 4-city symmetric TSP numerical example, the route A → C → D → B → A has a strictly longer distance than A → B → D → C → A.",
      options: {
        T: "True (صح)",
        F: "False (غلط)"
      },
      answer: "F",
      hintAr: {
        questionExplain: "في المثال العددي لأربع مدن المتماثل (`Slides 24–29`)، العبارة بتقول إن الجولة `A → C → D → B → A` أطول بشكل قاطع من الجولة `A → B → D → C → A`.",
        conceptClue: "اقرأ ترتيب المدن في الجولة الأولى من اليمين للشمال! هتلاقيها إيه بالنسبة للجولة التانية؟ وبما إن المثال `Symmetric TSP`، المسافة في الاتجاه العكسي علاقتها إيه بالاتجاه الأصلي؟",
        watchOut: "قارن ترتيب المدن بين المسارين وافتكر خاصية التماثل `d(u, v) = d(v, u)` في الجدول قبل ما تحكم على العلاقة بين طوليهما!"
      },
      whyEn: "A → C → D → B → A is the exact reverse of A → B → D → C → A; in this symmetric TSP both have the exact same optimal distance of 80 (Slide 27).",
      explanationAr: {
        questionExplain: "العبارة بتختبر خاصية التماثل (`Symmetric TSP`) على جدول المثال العددي في `Slides 25–28`.",
        summary: "العبارة خاطئة (`False` — غلط): الجولة `A → C → D → B → A` هي العكس التام للجولة `A → B → D → C → A`، ولأن المسافات متماثلة فكلاهما له نفس الطول الأمثل بالظبط وهو `80`.",
        details: [
          "طول `A → B → D → C → A`: `10 + 25 + 30 + 15 = 80`.",
          "طول `A → C → D → B → A`: `15 + 30 + 25 + 10 = 80`.",
          "في `Slide 27` تم تظليل الصف رقم `2` والصف رقم `4` باللون البرتقالي معاً كزوج عكسي متكافئ بطول `80`."
        ],
        whyOthersWrong: "الاختيار (`True` — صح) خاطئ لأن الجولتين متساويتان تماماً في الطول (`80 = 80`) وليست إحداهما أطول من الأخرى."
      }
    },
    {
      num: 39,
      type: "tf",
      questionEn: "True or False: A metaheuristic algorithm mathematically guarantees that the solution it returns is always the absolute global optimum.",
      options: {
        T: "True (صح)",
        F: "False (غلط)"
      },
      answer: "F",
      hintAr: {
        questionExplain: "العبارة بتقول إن خوارزمية الـ `Metaheuristic` بتضمن رياضياً (`mathematically guarantees`) إن الحل اللي هترجّعه هو دايماً الأمثل العالمي المطلق `global optimum`.",
        conceptClue: "افتكر صف `Solution Guarantee` في `Slide 14` والنص في `Slide 33`: مين اللي بيضمن الحل الأمثل العالمي المطلق (`Exact`) ومين اللي بيديك حل «قريب من الأمثل / جيد بما يكفي» (`near-optimal / good-enough`)؟",
        watchOut: "انتبه للكلمات المطلقة زي `always` و `guarantees` لما الكلام يكون عن الطرق التقريبية!"
      },
      whyEn: "Slide 33 explicitly states that a metaheuristic may NOT guarantee that the solution found is the global optimum; it aims for a good-enough solution in a reasonable amount of time.",
      explanationAr: {
        questionExplain: "العبارة بتختبر الفهم الأساسي لطبيعة الطرق التقريبية (`Approximate / Metaheuristic Methods`) في `Slides 14, 33, 34`.",
        summary: "العبارة خاطئة (`False` — غلط): خوارزميات الـ `Metaheuristics` لا تضمن رياضياً الوصول للأمثل العالمي المطلق؛ بل تهدف لإيجاد حل جيد بما يكفي (`good-enough / near-optimal`) في وقت حسابي معقول.",
        details: [
          "الضمان الرياضي للحل الأمثل المطلق هو ميزة الطرق الدقيقة (`Exact Methods`) فقط، لكن بثمن زمن حسابي قد يصبح غير عملي للمسائل الكبيرة.",
          "في `Slide 33`: `A metaheuristic may not guarantee that the solution found is the global optimum.`",
          "وفي `Slide 34`: `The algorithm may not prove that the final route is globally optimal. However, it may find a very good route in a reasonable amount of time.`"
        ],
        whyOthersWrong: "الاختيار (`True` — صح) خاطئ لأنه ينسب ضمان الأمثلية المطلق الخاص بالـ `Exact Methods` إلى الـ `Metaheuristics`."
      }
    },
    {
      num: 40,
      type: "tf",
      questionEn: "True or False: Exploration corresponds to global search aimed at discovering new promising regions broadly across the search space, while Exploitation corresponds to local search aimed at deeply refining solutions around an already discovered promising region.",
      options: {
        T: "True (صح)",
        F: "False (غلط)"
      },
      answer: "T",
      hintAr: {
        questionExplain: "العبارة بتربط بين `Exploration` والبحث العالمي لاكتشاف مناطق واعدة جديدة بشكل واسع، وبين `Exploitation` والبحث المحلي لصقل الحلول بعمق حول منطقة واعدة تم اكتشافها بالفعل.",
        conceptClue: "طابق كل كلمة بالرسمتين في `Slide 36` (أيقونة الكرة الأرضية `Global search`) و `Slide 37` (أيقونة الهدف `Local search`).",
        watchOut: "راجع الاتجاهين كويس عشان تتأكد إن مفيش أي تبديل مخفي في العبارة."
      },
      whyEn: "Slide 36 defines Exploration = Global search (find promising areas broadly) and Slide 37 defines Exploitation = Local search (search deeply around promising solutions to refine and improve quality).",
      explanationAr: {
        questionExplain: "العبارة بتراجع التمييز الأساسي بين الاستكشاف (`Exploration`) والاستغلال (`Exploitation`) في `Slides 35–37`.",
        summary: "العبارة صحيحة (`True` — صح): بالفعل `Exploration = Global search` لاكتشاف مناطق واعدة جديدة عبر فضاء البحث، و `Exploitation = Local search` للبحث العميق وتحسين الجودة حول الحلول الواعدة المكتشفة.",
        details: [
          "في `Slide 36`: `Exploration = Global search (find promising areas)` — يأخذ عينات من مناطق متعددة ويمنع العلقان المبكر في `local optima`.",
          "في `Slide 37`: `Exploitation = Local search (improve the solution)` — يركز البحث في جوار المنطقة الواعدة للوصول لأعلى نقطة فيها."
        ],
        whyOthersWrong: "الاختيار (`False` — غلط) خاطئ لأن التوصيفين مطابقان بدقة لما جاء في `Slides 36–37`."
      }
    },
    {
      num: 41,
      type: "tf",
      questionEn: "True or False: In the metaheuristic classification hierarchy (Slide 39), Simulated Annealing (SA) is classified as a Nature-Inspired Physics/Chemistry-Based metaheuristic, whereas Hill Climbing and Tabu Search are classified as Non-Nature-Inspired Local Search-Based metaheuristics.",
      options: {
        T: "True (صح)",
        F: "False (غلط)"
      },
      answer: "T",
      hintAr: {
        questionExplain: "العبارة بتختبر مواقع ثلاث خوارزميات شهيرة في شجرة التصنيف بـ `Slide 39`: هل `Simulated Annealing (SA)` تندرج تحت `Nature-Inspired → Physics/Chemistry-Based`، بينما `Hill Climbing` و `Tabu Search` تحت `Non-Nature-Inspired → Local Search Based`؟",
        conceptClue: "افتكر مصدر إلهام `Simulated Annealing` (عملية التبريد والتلدين الفيزيائي للمعادن)، ومقارنتها بـ `Hill Climbing` و `Tabu Search` اللي بتعتمد على البحث المحلي المباشر بدون محاكاة ظاهرة طبيعية.",
        watchOut: "ممكن حد يفتكر إن `Hill Climbing` مستوحاة من الطبيعة عشان فيها كلمة «تل» (`Hill`)! راجع تصنيف `Slide 39` الحقيقي كويس."
      },
      whyEn: "Slide 39 places Simulated Annealing (SA) under Nature-Inspired → Physics/Chemistry-Based, and places Hill Climbing and Tabu Search under Non-Nature-Inspired → Local Search Based.",
      explanationAr: {
        questionExplain: "العبارة بتختبر معرفتك الدقيقة بتصنيف الخوارزميات في `Slide 39`، وخاصة فخ اعتقاد البعض أن `Hill Climbing` مستوحاة من الطبيعة.",
        summary: "العبارة صحيحة (`True` — صح): خوارزمية `Simulated Annealing (SA)` مصنفة ضمن الخوارزميات المستوحاة من الطبيعة (قائمة على الفيزياء/الكيمياء)، بينما `Hill Climbing` و `Tabu Search` مصنفتان ضمن الخوارزميات غير المستوحاة من الطبيعة (قائمة على البحث المحلي).",
        details: [
          "في الجانب الأيسر (`Nature-Inspired Metaheuristics`): تحت `Physics/Chemistry-Based` نجد `Simulated Annealing (SA)`، و `Gravitational Search Algorithm (GSA)`، و `Harmony Search`.",
          "في الجانب الأيمن (`Non-Nature-Inspired Metaheuristics`): تحت `Local Search Based` نجد `Hill Climbing`، و `Tabu Search`، و `Variable Neighborhood Search`، و `Guided Local Search`.",
          "ده كمان بيمهد للمحاضرة التانية اللي بتبرز `Hill Climbing` تحديداً داخل فرع `Non-Nature-Inspired → Local Search Based`."
        ],
        whyOthersWrong: "الاختيار (`False` — غلط) خاطئ لأن تصنيف الخوارزميات الثلاث في العبارة يطابق تماماً شجرة التصنيف في `Slide 39`."
      }
    }
  ],
  problems: [
    {
      id: "1.1",
      kind: "notebook",
      slideRef: "Slides 8–11",
      shortLabelAr: "تعظيم مساحة المستطيل والقيود",
      titleEn: "Rectangle Area Maximization: Optimization Components, Equality vs. Inequality Constraints & Exact Optimum",
      titleAr: "تعظيم مساحة المستطيل: صياغة المكونات الأربعة للتحسين، تصنيف قيود المساواة والمتباينة، وإيجاد الحل الأمثل",
      givenEn: "From Slide 11, consider a rectangle with side lengths a and b and area Area = ab. The optimization problem is formulated as: Maximize f(a, b) = ab, subject to a + b = 10 and a > 0, b > 0, with listed candidate solutions in the Search Space: (9, 1), (2, 8), (3, 7), (4, 6), (5, 5), ... In addition, Slide 9 gives constraint examples to classify: a + b = 10, a*b/(a + b) = 3, two rectangle sides multiplied together is less than five (a*b < 5), a bridge that must hold at least 80,000 pounds, and a chemical mixture that must be at least 99% pure.",
      requiredEn: "1) Identify all four core optimization components for the rectangle problem (Slide 11). 2) Classify every constraint from Slides 9 and 11 as an Equality or Inequality constraint. 3) Evaluate f(a, b) = ab for all listed candidate pairs in the Search Space. 4) Prove the exact global maximum analytically using substitution and calculus.",
      dataBlocks: [
        {
          type: "table",
          headers: ["Optimization Element (Slide 11)", "Mathematical Representation", "Role in the Problem"],
          rows: [
            ["Objective Function", "Maximize f(a, b) = ab", "Main goal: maximize rectangle area"],
            ["Decision Variables", "a, b", "Controllable inputs (rectangle side lengths)"],
            ["Constraints", "a + b = 10;  a > 0,  b > 0", "Feasibility rules limiting valid pairs (a, b)"],
            ["Search Space", "(9,1), (2,8), (3,7), (4,6), (5,5), ...", "Set of all feasible candidate pairs (a, b)"]
          ]
        }
      ],
      formulas: [
        {
          labelEn: "Rectangle Optimization Formulation (Slides 8 & 11)",
          math: "Maximize f(a, b) = ab   subject to   a + b = 10,  a > 0,  b > 0",
          latex: "\\max_{a,b} f(a, b) = ab \\quad \\text{subject to } \\begin{cases} a + b = 10 & \\text{(Equality constraint)} \\\\ a > 0,\\; b > 0 & \\text{(Inequality constraints)} \\end{cases}",
          noteAr: "دالة الهدف `f(a, b) = ab` هي المساحة المطلوب تعظيمها، و `a, b` هما متغيرات القرار اللي نتحكم في قيمهما ضمن القيود."
        },
        {
          labelEn: "Equality vs. Inequality Constraints (Slide 9)",
          math: "Equality Constraint: h(x) = c   |   Inequality Constraint: g(x) < c, g(x) <= c, g(x) > c, or g(x) >= c",
          latex: "\\text{Equality: } h(x) = c \\qquad \\text{vs.} \\qquad \\text{Inequality: } g(x) < c,\\; g(x) \\le c,\\; g(x) > c,\\; g(x) \\ge c",
          noteAr: "أي شرط بعلامة يساوي `=` هو قيد مساواة `Equality`، وأي شرط بعلامات `<` أو `>` أو «على الأقل `≥`» هو قيد متباينة `Inequality`."
        },
        {
          labelEn: "Single-Variable Reduction & Exact Calculus Optimality Conditions",
          math: "b = 10 − a  ⇒  f(a) = a(10 − a) = 10a − a^{2};   f'(a) = 0,   f''(a) < 0",
          latex: "b = 10 - a \\implies f(a) = a(10 - a) = 10a - a^2, \\qquad f'(a) = 0,\\quad f''(a) < 0",
          noteAr: "نستخدم قيد المساواة `a + b = 10` للتعويض عن `b` وتحويل الدالة لمتغير واحد، ثم نساوي المشتقة الأولى بالصفر ونتأكد إن المشتقة الثانية سالبة (`< 0`) لإثبات النهاية العظمى."
        }
      ],
      examSteps: [
        {
          titleEn: "Step 1: Identify the Four Core Components of Optimization (Slide 11)",
          textEn: "Extract each of the four optimization components directly from Slide 11: Objective Function = Maximize f(a, b) = ab; Decision Variables = a, b; Constraints = a + b = 10 (equality) and a > 0, b > 0 (inequalities); Search Space = all positive pairs satisfying a + b = 10, including (9, 1), (2, 8), (3, 7), (4, 6), (5, 5), ...",
          math: "Objective: max f(a,b) = ab  |  Variables: a, b  |  Constraints: a + b = 10, a > 0, b > 0  |  S = {(a,b) : a + b = 10, a > 0, b > 0}",
          latex: "\\text{Objective: } \\max f(a,b) = ab, \\quad \\text{Variables: } (a,b), \\quad S = \\{(a,b) \\mid a + b = 10,\\; a > 0,\\; b > 0\\}",
          table: null
        },
        {
          titleEn: "Step 2: Classify All Equality & Inequality Constraints (Slides 9 & 11)",
          textEn: "Classify every constraint statement in Slides 9 and 11 according to its mathematical operator. Remember that 'at least' corresponds to '>=' (inequality).",
          math: "Equality: a + b = 10, a*b/(a+b) = 3  |  Inequality: a*b < 5, a > 0, b > 0, Load >= 80,000 lbs, Purity >= 99%",
          latex: "\\begin{aligned} \\text{Equality: } & a + b = 10, \\quad \\frac{ab}{a + b} = 3 \\\\ \\text{Inequality: } & ab < 5, \\quad a > 0,\\; b > 0, \\quad \\text{Load} \\ge 80{,}000\\text{ lbs}, \\quad \\text{Purity} \\ge 99\\% \\end{aligned}",
          table: {
            type: "table",
            headers: ["Slide", "Constraint Description", "Mathematical Form", "Constraint Type"],
            rows: [
              ["Slide 9 & 11", "Sum of rectangle sides equals 10", "a + b = 10", "Equality (=)"],
              ["Slide 9", "Ratio equals 3", "a*b / (a + b) = 3", "Equality (=)"],
              ["Slide 9", "Two sides multiplied together is less than 5", "a*b < 5", "Inequality (<)"],
              ["Slide 11", "Side lengths strictly positive", "a > 0, b > 0", "Inequality (>)"],
              ["Slide 9", "Bridge must hold at least 80,000 pounds", "Load >= 80,000 lbs", "Inequality (>=)"],
              ["Slide 9", "Chemical mixture must be at least 99% pure", "Purity >= 99%", "Inequality (>=)"]
            ]
          }
        },
        {
          titleEn: "Step 3: Evaluate All Listed Search Space Candidates (Slide 11)",
          textEn: "Verify feasibility (a + b = 10 and a > 0, b > 0) and compute the area f(a, b) = ab for each candidate pair shown on Slide 11.",
          math: "f(9,1) = 9,  f(2,8) = 16,  f(3,7) = 21,  f(4,6) = 24,  f(5,5) = 25 (Maximum)",
          latex: "f(9,1) = 9, \\quad f(2,8) = 16, \\quad f(3,7) = 21, \\quad f(4,6) = 24, \\quad f(5,5) = 25",
          table: {
            type: "table",
            headers: ["Candidate Pair (a, b)", "a + b = 10?", "a > 0, b > 0?", "Area f(a, b) = ab", "Status"],
            rows: [
              ["(9, 1)", "9 + 1 = 10 ✓", "Yes ✓", "9 × 1 = 9", "Feasible"],
              ["(2, 8)", "2 + 8 = 10 ✓", "Yes ✓", "2 × 8 = 16", "Feasible"],
              ["(3, 7)", "3 + 7 = 10 ✓", "Yes ✓", "3 × 7 = 21", "Feasible"],
              ["(4, 6)", "4 + 6 = 10 ✓", "Yes ✓", "4 × 6 = 24", "Feasible"],
              ["(5, 5)", "5 + 5 = 10 ✓", "Yes ✓", "5 × 5 = 25", "Global Maximum ★"]
            ]
          }
        },
        {
          titleEn: "Step 4: Prove Global Optimality Analytically (Exact Calculus Method — Slide 13 Link)",
          textEn: "Because f(a, b) = ab over a + b = 10 is smooth and continuous, substitute b = 10 − a to eliminate one variable, set the first derivative to zero, and verify concavity via the second derivative.",
          math: "f(a) = a(10 − a) = 10a − a^{2}  ⇒  f'(a) = 10 − 2a = 0  ⇒  a* = 5, b* = 5;  f''(a) = −2 < 0 ⇒ Global Maximum f(5, 5) = 25",
          latex: "\\begin{aligned} b &= 10 - a \\implies f(a) = a(10 - a) = 10a - a^2 \\\\ f'(a) &= 10 - 2a = 0 \\implies a^* = 5,\\quad b^* = 10 - 5 = 5 \\\\ f''(a) &= -2 < 0 \\implies \\text{Global Maximum: } f(5, 5) = 5 \\times 5 = 25 \\end{aligned}",
          table: null
        }
      ],
      finalAnswerEn: "Optimal Decision Variables: a* = 5, b* = 5 (a square); Global Maximum Area: f*(5, 5) = 25 square units (satisfying a + b = 10 and a > 0, b > 0).",
      finalAnswerLatex: "a^* = 5, \\quad b^* = 5, \\quad f^*(5, 5) = 25",
      finalAnswerAr: "الحل الأمثل هو `a* = 5` و `b* = 5` (أي مربع)، ويعطي أكبر مساحة ممكنة وهي `f*(5, 5) = 25` وحدة مربعة مع تحقيق كل القيود (`5 + 5 = 10` و `a, b > 0`).",
      explanationAr: {
        overview: "المثال ده في `Slide 11` (ومعاه أمثلة القيود في `Slide 9`) هو أول تطبيق عملي لمكونات مسألة التحسين الأربعة. هدفه يدرّبك في الامتحان إزاي تفصل بوضوح بين دالة الهدف، متغيرات القرار، القيود، وفضاء البحث، ثم تثبت إن `(5, 5)` هو الحل الأمثل بمساحة `25`.",
        steps: [
          "الخطوة 1: حدّد المكونات الأربعة من المسألة: دالة الهدف هي `Maximize f(a, b) = ab` (المساحة اللي عايزين نكبّرها)، متغيرات القرار هي `a` و `b` (الأبعاد اللي في إيدنا نغيّرها)، القيود هي `a + b = 10` و `a > 0, b > 0`، وفضاء البحث هو كل الأزواج الموجبة اللي مجموعها `10`.",
          "الخطوة 2: صنّف القيود بدقة: أي شرط فيه `=` فقط (مثل `a + b = 10` أو `a*b/(a+b) = 3`) هو قيد مساواة `Equality`، وأي شرط فيه `<` أو `>` أو «على الأقل `≥`» (مثل `a*b < 5`، `a > 0`، حمولة الجسر `≥ 80,000` رطل، نقاء الخليط `≥ 99%`) هو قيد متباينة `Inequality`.",
          "الخطوة 3: جرّب كل زوج مكتوب في فضاء البحث بـ `Slide 11`: نجد `9 × 1 = 9`، `2 × 8 = 16`، `3 × 7 = 21`، `4 × 6 = 24`، وأكبرها `5 × 5 = 25`.",
          "الخطوة 4: لإثبات إن `25` هو الحد الأقصى العالمي المطلق حتى مع الأعداد الكسرية، نعوّض `b = 10 − a` فنحصل على `f(a) = 10a − a²`، ومشتقتها `10 − 2a = 0` تعطي `a = 5` و `b = 5`، ولأن المشتقة الثانية `−2 < 0` فهذه نهاية عظمى عالمية مضمونة (وهذا مثال عملي على الطرق الدقيقة `Exact Methods` في `Slide 13`)."
        ],
        examTip: "انتبه لفخّين مشهورين في الامتحان: (1) لا تكتب `f(a, b)` أو `Area` كمتغيرات قرار؛ متغيرات القرار هي المدخلات القابلة للتغيير فقط `a, b`. (2) عبارة `at least` («على الأقل») زي `80,000 lbs` أو `99%` معناها `≥` يعني قيد متباينة `Inequality` وليس `Equality`!"
      }
    },
    {
      id: "1.2",
      kind: "notebook",
      slideRef: "Slides 19–23, 30 & 32–33",
      shortLabelAr: "عدد جولات TSP والانفجار التوافقي",
      titleEn: "TSP Optimization Components, Deriving (n − 1)! / 2 Distinct Tours & Combinatorial Explosion (n = 4, 5, 10, 20)",
      titleAr: "مكونات التحسين في TSP، اشتقاق قانون عدد الجولات المتميزة (n−1)!/2، وحسابات الانفجار التوافقي لـ 4 و 5 و 10 و 20 مدينة",
      givenEn: "In the Travelling Salesman Problem (TSP), a salesperson must start from a particular city, visit every city exactly once (no sub-tours, Slide 18), return to the starting city, and minimize the total travel distance (Slide 15). Using Slides 19–23, 30, and 32–33: analyze the 4-city set {A, B, C, D} from all 4! = 24 arrangements down to distinct symmetric tours, evaluate exact tour counts for n = 4, 5, 10, and 20 cities in both Symmetric TSP (d(u, v) = d(v, u)) and Asymmetric TSP (d(u, v) ≠ d(v, u)), and map TSP onto the core components of optimization (Slide 30).",
      requiredEn: "1) Map TSP to all five optimization concepts from Slide 30 (Objective Function, Decision Variables, Constraints, Search Space, Optimal Solution). 2) Derive step by step why Symmetric TSP has (n − 1)! / 2 distinct tours while Asymmetric TSP has (n − 1)!, illustrating cyclic shifts and reverse-tour pairing on 4 cities {A, B, C, D}. 3) Compute exact distinct tour counts for n = 4, 5, 10, and 20 cities and explain why exact brute-force fails and metaheuristics are required (Slides 32–33).",
      dataBlocks: [
        {
          type: "table",
          headers: ["Optimization Component (Slide 30)", "What Does It Mean?", "TSP Example / Formulation"],
          rows: [
            ["Objective Function", "What are we trying to optimize?", "Minimize total travel distance"],
            ["Decision Variables", "What choices do we need to make?", "The order (permutation) in which cities are visited"],
            ["Constraints", "What rules must the solution satisfy?", "Visit every city exactly once, return to starting city, and allow no sub-tours (Slide 18)"],
            ["Search Space", "What are all possible feasible candidate solutions?", "All feasible complete tours ((n−1)!/2 symmetric or (n−1)! asymmetric)"],
            ["Optimal Solution", "Which candidate gives the best objective value?", "The complete tour with the shortest total travel distance"]
          ]
        }
      ],
      formulas: [
        {
          labelEn: "Stage 1 — All Linear Arrangements of n Cities (Slides 19–20)",
          math: "All Arrangements = n!",
          latex: "N_{\\text{all}} = n!",
          noteAr: "كل التباديل الخطية الممكنة لـ `n` مدينة قبل حذف التكرارات الدورية أو العكسية (مثلاً `4! = 24` ترتيب لـ `4` مدن)."
        },
        {
          labelEn: "Stage 2 — Fix Starting City / Asymmetric TSP (Slides 21 & 23, Box 10)",
          math: "Distinct Directed (Asymmetric) Tours = n! / n = (n − 1)!   (when d(A, B) ≠ d(B, A))",
          latex: "N_{\\text{asymmetric}} = \\frac{n!}{n} = (n - 1)! \\qquad (\\text{when } d(A,B) \\neq d(B,A))",
          noteAr: "لأن الجولة حلقة مغلقة، البدء من أي مدينة من المدن الـ `n` يعطي نفس الجولة؛ فتثبيت مدينة البداية (مثل `A`) يقسم على `n` فيصبح العدد `(n − 1)!` وهو نفسه عدد جولات `Asymmetric TSP`."
        },
        {
          labelEn: "Stage 3 — Remove Reverse Duplicates / Symmetric TSP (Slides 22–23)",
          math: "Distinct Symmetric Tours = (n − 1)! / 2   (when d(A, B) = d(B, A), n >= 3)",
          latex: "N_{\\text{symmetric}} = \\frac{(n - 1)!}{2} \\qquad (\\text{when } d(A,B) = d(B,A),\\; n \\ge 3)",
          noteAr: "في `Symmetric TSP` المسافة ذهاباً تساوي المسافة إياباً (`d(A, B) = d(B, A)`)، فتكون كل جولة وعكسها بنفس الطول بالضبط، لذا نقسم على `2`."
        }
      ],
      examSteps: [
        {
          titleEn: "Step 1: Three-Stage Derivation of (n − 1)! / 2 on 4 Cities {A, B, C, D} (Slides 19–22)",
          textEn: "1) All linear arrangements of 4 cities give 4! = 4 × 3 × 2 × 1 = 24 orders (Slides 19–20). 2) Because a tour is a closed cycle, the 4 cyclic shifts A→B→C→D→A, B→C→D→A→B, C→D→A→B→C, and D→A→B→C→D represent the exact same tour (Slide 21); fixing A as the starting city reduces 4! to (4 − 1)! = 3! = 6 arrangements of (B, C, D). 3) In a Symmetric TSP (d(u, v) = d(v, u)), traversing a tour forward or in reverse yields the same total distance — e.g., Route 1 (A→B→C→D→A) equals its reverse Route 6 (A→D→C→B→A) (Slide 22) — so dividing by 2 yields 6 / 2 = 3 distinct tours.",
          math: "4! = 24  →  (4 − 1)! = 3! = 6  →  (4 − 1)! / 2 = 6 / 2 = 3 distinct symmetric tours",
          latex: "4! = 24 \\;\\xrightarrow{\\text{fix start } A}\\; (4 - 1)! = 3! = 6 \\;\\xrightarrow{\\text{remove reverses}}\\; \\frac{(4 - 1)!}{2} = \\frac{6}{2} = 3",
          table: null
        },
        {
          titleEn: "Step 2: Symbolic Distance Expressions & Reverse Pairing for 4 Cities (Slide 23, Boxes 4–6)",
          textEn: "Write all 3! = 6 tours starting at A with their symbolic distance sums (Box 4), pair each tour with its exact reverse (Box 5), and list the 3 distinct tours (Box 6).",
          math: "Pairs: (#1 ↔ #6), (#2 ↔ #4), (#3 ↔ #5)  ⇒  3 Distinct Tours: (1) A→B→C→D→A, (2) A→B→D→C→A, (3) A→C→B→D→A",
          latex: "\\begin{aligned} \\text{Pair 1: } & A \\to B \\to C \\to D \\to A \\;\\longleftrightarrow\\; A \\to D \\to C \\to B \\to A \\\\ \\text{Pair 2: } & A \\to B \\to D \\to C \\to A \\;\\longleftrightarrow\\; A \\to C \\to D \\to B \\to A \\\\ \\text{Pair 3: } & A \\to C \\to B \\to D \\to A \\;\\longleftrightarrow\\; A \\to D \\to B \\to C \\to A \\end{aligned}",
          table: {
            type: "table",
            headers: ["No.", "Tour Starting at A (Box 4)", "Symbolic Total Distance", "Reverse Pair (Box 5)", "Distinct Status (Box 6)"],
            rows: [
              ["1", "A → B → C → D → A", "d(A,B) + d(B,C) + d(C,D) + d(D,A)", "Reverse of #6", "Distinct Tour 1"],
              ["2", "A → B → D → C → A", "d(A,B) + d(B,D) + d(D,C) + d(C,A)", "Reverse of #4", "Distinct Tour 2"],
              ["3", "A → C → B → D → A", "d(A,C) + d(C,B) + d(B,D) + d(D,A)", "Reverse of #5", "Distinct Tour 3"],
              ["4", "A → C → D → B → A", "d(A,C) + d(C,D) + d(D,B) + d(B,A)", "Reverse of #2", "Reverse duplicate of #2"],
              ["5", "A → D → B → C → A", "d(A,D) + d(D,B) + d(B,C) + d(C,A)", "Reverse of #3", "Reverse duplicate of #3"],
              ["6", "A → D → C → B → A", "d(A,D) + d(D,C) + d(C,B) + d(B,A)", "Reverse of #1", "Reverse duplicate of #1"]
            ]
          }
        },
        {
          titleEn: "Step 3: Exact Combinatorial Growth Calculations for n = 4, 5, 10, and 20 Cities (Slide 23, Boxes 6–10)",
          textEn: "Compute the exact number of tours for every example on Slide 23 (n = 4, 5, 10, 20) under both Symmetric TSP ((n − 1)! / 2) and Asymmetric TSP ((n − 1)!).",
          math: "n=4: 3!/2 = 3 | n=5: 4!/2 = 12 | n=10: 9!/2 = 362,880/2 = 181,440 | n=20: 19!/2 = 60,822,550,204,416,000 ≈ 6.08 × 10^{16}",
          latex: "\\begin{aligned} n = 4: &\\quad \\frac{(4-1)!}{2} = \\frac{3!}{2} = \\frac{6}{2} = 3 \\\\ n = 5: &\\quad \\frac{(5-1)!}{2} = \\frac{4!}{2} = \\frac{24}{2} = 12 \\\\ n = 10: &\\quad \\frac{(10-1)!}{2} = \\frac{9!}{2} = \\frac{362{,}880}{2} = 181{,}440 \\\\ n = 20: &\\quad \\frac{(20-1)!}{2} = \\frac{19!}{2} = 60{,}822{,}550{,}204{,}416{,}000 \\approx 6.08 \\times 10^{16} \\end{aligned}",
          table: {
            type: "table",
            headers: ["Cities (n)", "All Arrangements n!", "Asymmetric TSP (n − 1)!", "Symmetric TSP (n − 1)! / 2", "Slide 23 Box"],
            rows: [
              ["4", "24", "6", "3", "Box 6"],
              ["5", "120", "24", "12", "Box 7"],
              ["10", "3,628,800", "362,880", "181,440", "Box 8"],
              ["20", "2,432,902,008,176,640,000", "121,645,100,408,832,000 (≈ 1.22×10¹⁷)", "60,822,550,204,416,000 (≈ 6.08×10¹⁶)", "Boxes 9 & 10"]
            ]
          }
        },
        {
          titleEn: "Step 4: Why Brute-Force Exact Search Fails & Metaheuristics Trade-Off (Slides 32–33)",
          textEn: "Because (n − 1)! / 2 grows factorially, going from 4 cities (3 tours) to just 20 cities jumps to 6.08 × 10^{16} distinct tours. Even checking 1 billion (10^{9}) tours per second would take ~1.93 years for 20 cities, and thousands or millions of years for larger instances (Slide 32). Metaheuristics solve this via the fundamental trade-off (Solution Quality ↔ Computational Time, Slide 33): finding a good-enough (near-optimal) route in reasonable time rather than exhaustively checking every tour.",
          math: "At 10^{9} tours/s for n = 20: t ≈ (6.08 × 10^{16}) / 10^{9} ≈ 6.08 × 10^{7} s ≈ 1.93 years  ⇒  Trade-off: Solution Quality ↔ Computational Time",
          latex: "\\text{At } 10^9\\text{ tours/s } (n=20):\\; t \\approx \\frac{6.08 \\times 10^{16}}{10^9} \\approx 1.93\\text{ years} \\implies \\text{Solution Quality} \\leftrightarrow \\text{Computational Time}",
          table: null
        }
      ],
      finalAnswerEn: "Symmetric TSP distinct tours = (n − 1)! / 2 → 3 (n=4), 12 (n=5), 181,440 (n=10), and 60,822,550,204,416,000 ≈ 6.08 × 10^{16} (n=20). Asymmetric TSP distinct tours = (n − 1)! → 6, 24, 362,880, and ≈ 1.22 × 10^{17}. Factorial explosion forces metaheuristics (Solution Quality ↔ Computational Time).",
      finalAnswerLatex: "N_{\\text{sym}} = \\frac{(n-1)!}{2}:\\; 3,\\; 12,\\; 181{,}440,\\; 6.08 \\times 10^{16} \\quad | \\quad N_{\\text{asym}} = (n-1)!:\\; 6,\\; 24,\\; 362{,}880,\\; 1.22 \\times 10^{17}",
      finalAnswerAr: "عدد الجولات المتميزة في `Symmetric TSP` هو `(n − 1)! / 2` (يعطي `3` لـ `4` مدن، `12` لـ `5` مدن، `181,440` لـ `10` مدن، و `6.08 × 10¹⁶` لـ `20` مدينة)، وفي `Asymmetric TSP` هو `(n − 1)!` بدون قسمة على `2`؛ وهذا الانفجار المضروبي يثبت سبب الحاجة لخوارزميات `Metaheuristics`.",
      explanationAr: {
        overview: "المسألة دي بتجمع كل حسابات `Slides 19–23` وجدول `Slide 30` واستنتاج `Slides 32–33` في نموذج امتحاني واحد: ليه القانون `(n − 1)! / 2` مش `n!`؟ وإمتى نستخدم `(n − 1)!` بس؟ وإزاي نثبت بالأرقام إن البحث الشامل `Brute Force` ينهار مع زيادة عدد المدن؟",
        steps: [
          "الخطوة 1: نفهم الاختزال على 3 مراحل: أولاً كل التباديل الخطية `n!` (`4! = 24`). ثانياً لأن المسار دائرة مغلقة، البدء من `A` أو `B` أو `C` أو `D` بنفس الاتجاه هو نفس الجولة بالظبط، فنثبّت مدينة البداية `A` ونقسم على `n` فيتبقى `(n − 1)!` (`3! = 6`).",
          "الخطوة 2: ثالثاً في الـ `Symmetric TSP` حيث `d(A, B) = d(B, A)`، السير مع عقارب الساعة (`A→B→C→D→A`) يساوي بالظبط السير عكس عقارب الساعة (`A→D→C→B→A`)؛ فتتجمع الـ `6` جولات في `3` أزواج عكسية (`1↔6`، `2↔4`، `3↔5`) ونقسم على `2` فيبقى `(n − 1)! / 2 = 3` جولات متميزة فقط.",
          "الخطوة 3: نطبّق نفس القانون على باقي أرقام `Slide 23`: عند `n = 5` نحصل على `4!/2 = 12`، وعند `n = 10` نحصل على `9!/2 = 362,880/2 = 181,440`، وعند `n = 20` ينفجر العدد إلى `19!/2 = 60,822,550,204,416,000 ≈ 6.08 × 10¹⁶` جولة!",
          "الخطوة 4: لو كانت المسافات غير متماثلة (`Asymmetric TSP` حيث `d(A, B) ≠ d(B, A)`) فالمسار وعكسه مختلفان في الطول ولا نقسم على `2`، بل يكون العدد `(n − 1)!` فقط (`Slide 23, Box 10`). وبسبب هذا الانفجار المضروبي نلجأ للـ `Metaheuristics` بمقايضة `Solution Quality ↔ Computational Time`."
        ],
        examTip: "احفظ الثلاثة معاً في الامتحان بدون لخبطة: `n!` = كل التباديل الخطية؛ `(n − 1)!` = عدد الجولات المتميزة في `Asymmetric TSP` (بعد تثبيت البداية فقط)؛ `(n − 1)! / 2` = عدد الجولات المتميزة في `Symmetric TSP` (بعد تثبيت البداية وحذف المسارات العكسية). ولو طلب مكونات التحسين في `TSP` اكتب جدول `Slide 30` كاملاً ولا تنسَ شرط منع الجولات الفرعية `No sub-tours` من `Slide 18`!"
      }
    },
    {
      id: "1.3",
      kind: "notebook",
      slideRef: "Slides 24–29",
      shortLabelAr: "المثال العددي لمسألة TSP (4 مدن)",
      titleEn: "4-City Symmetric TSP Numerical Worked Example (A, B, C, D): Exhaustive Enumeration, Reverse-Pair Elimination & Optimal Tour",
      titleAr: "المثال العددي الكامل لمسألة TSP لأربع مدن (A, B, C, D): حساب كل المسارات، حذف الأزواج العكسية المتكافئة، وإيجاد أقصر مسار أمثل",
      givenEn: "From Slides 24–29, suppose we have four cities A, B, C, D with pairwise travel distances given by the 4×4 distance matrix below (for example, d(A, B) = 10 units). The salesperson must start at city A, visit every other city exactly once, and return to A.",
      requiredEn: "1) Verify that the matrix defines a Symmetric TSP and find the number of tours starting at A vs. distinct undirected tours. 2) Compute explicitly the total distance of Route 1 (A → B → C → D → A, Slide 24) and Route 2 (A → B → D → C → A, Slide 25). 3) Enumerate all 3! = 6 tours starting at A, compute every tour's edge-by-edge distance, and pair all reverse duplicates (Slides 25–28). 4) Reduce to the 3 unique tours (Slide 29) and state the optimal shortest tour.",
      dataBlocks: [
        {
          type: "table",
          headers: ["From / To", "A", "B", "C", "D"],
          rows: [
            ["A", "0", "10", "15", "20"],
            ["B", "10", "0", "35", "25"],
            ["C", "15", "35", "0", "30"],
            ["D", "20", "25", "30", "0"]
          ]
        }
      ],
      formulas: [
        {
          labelEn: "Total Distance of a 4-City Complete Tour (Objective Function)",
          math: "L(c_{1} → c_{2} → c_{3} → c_{4} → c_{1}) = d(c_{1}, c_{2}) + d(c_{2}, c_{3}) + d(c_{3}, c_{4}) + d(c_{4}, c_{1})",
          latex: "L(c_1 \\to c_2 \\to c_3 \\to c_4 \\to c_1) = d(c_1, c_2) + d(c_2, c_3) + d(c_3, c_4) + d(c_4, c_1)",
          noteAr: "طول أي جولة كاملة هو مجموع المسافات الأربع بين كل مدينتين متتاليتين بما فيها مسافة الرجوع إلى مدينة البداية `A`."
        },
        {
          labelEn: "Symmetry Property & Distinct Tour Count (n = 4)",
          math: "d(u, v) = d(v, u)  ⇒  (4 − 1)! = 6 tours from A,   (4 − 1)! / 2 = 3 distinct tours",
          latex: "d(u,v) = d(v,u) \\implies \\text{Tours from } A = (4 - 1)! = 6, \\qquad \\text{Distinct tours} = \\frac{(4 - 1)!}{2} = 3",
          noteAr: "بما أن المصفوفة متماثلة حول القطر الصفري، تتساوى كل جولة مع عكسها وتكفي مقارنة `3` جولات متميزة فقط."
        }
      ],
      examSteps: [
        {
          titleEn: "Step 1: Verify Symmetry & Determine Search Space Size",
          textEn: "Check every off-diagonal pair in the Slide 24 matrix: d(A,B) = d(B,A) = 10, d(A,C) = d(C,A) = 15, d(A,D) = d(D,A) = 20, d(B,C) = d(C,B) = 35, d(B,D) = d(D,B) = 25, and d(C,D) = d(D,C) = 30. Thus the problem is a Symmetric TSP. Fixing A as the starting city yields 3! = 6 arrangements of (B, C, D) and 3!/2 = 3 distinct symmetric tours.",
          math: "d(A,B)=10, d(A,C)=15, d(A,D)=20, d(B,C)=35, d(B,D)=25, d(C,D)=30  (Symmetric)  ⇒  6 directed / 3 distinct tours",
          latex: "d(u,v) = d(v,u) \\;\\forall u,v \\in \\{A,B,C,D\\} \\implies 3! = 6 \\text{ permutations from } A,\\quad \\frac{3!}{2} = 3 \\text{ distinct tours}",
          table: null
        },
        {
          titleEn: "Step 2: Evaluate the Two Slide-Highlighted Candidate Routes (Slides 24 & 25)",
          textEn: "Compute Route 1 (A → B → C → D → A) from Slide 24 and then the improved candidate Route 2 (A → B → D → C → A) from Slide 25 by summing each leg from the distance matrix.",
          math: "Route 1: 10 + 35 + 30 + 20 = 95   |   Route 2: 10 + 25 + 30 + 15 = 80",
          latex: "\\begin{aligned} L_1(A \\to B \\to C \\to D \\to A) &= d(A,B) + d(B,C) + d(C,D) + d(D,A) = 10 + 35 + 30 + 20 = 95 \\\\ L_2(A \\to B \\to D \\to C \\to A) &= d(A,B) + d(B,D) + d(D,C) + d(C,A) = 10 + 25 + 30 + 15 = 80 \\end{aligned}",
          table: null
        },
        {
          titleEn: "Step 3: Enumerate All 6 Tours Starting at A & Pair Reverse Duplicates (Slides 25–28)",
          textEn: "Evaluate the remaining four permutations starting at A to confirm no shorter tour exists, and group the three symmetric reverse pairs highlighted in Slides 26–28 (Blue: #1 ↔ #6; Orange: #2 ↔ #4; Green: #3 ↔ #5).",
          math: "L_3 = 15+35+25+20 = 95;  L_4 = 15+30+25+10 = 80;  L_5 = 20+25+35+15 = 95;  L_6 = 20+30+35+10 = 95",
          latex: "\\begin{aligned} L_3(A \\to C \\to B \\to D \\to A) &= 15 + 35 + 25 + 20 = 95 \\\\ L_4(A \\to C \\to D \\to B \\to A) &= 15 + 30 + 25 + 10 = 80 \\quad (\\text{reverse of } L_2) \\\\ L_5(A \\to D \\to B \\to C \\to A) &= 20 + 25 + 35 + 15 = 95 \\quad (\\text{reverse of } L_3) \\\\ L_6(A \\to D \\to C \\to B \\to A) &= 20 + 30 + 35 + 10 = 95 \\quad (\\text{reverse of } L_1) \\end{aligned}",
          table: {
            type: "table",
            headers: ["No.", "Route (Starting at A)", "Edge-by-Edge Sum", "Total Distance", "Reverse Pair (Slides 26–28)"],
            rows: [
              ["1", "A → B → C → D → A", "10 + 35 + 30 + 20", "95", "Pair 1 (Blue, Slide 26) ↔ #6"],
              ["2", "A → B → D → C → A", "10 + 25 + 30 + 15", "80", "Pair 2 (Orange, Slide 27) ↔ #4 ★ Optimal"],
              ["3", "A → C → B → D → A", "15 + 35 + 25 + 20", "95", "Pair 3 (Green, Slide 28) ↔ #5"],
              ["4", "A → C → D → B → A", "15 + 30 + 25 + 10", "80", "Reverse of #2 (Orange) ★ Optimal"],
              ["5", "A → D → B → C → A", "20 + 25 + 35 + 15", "95", "Reverse of #3 (Green)"],
              ["6", "A → D → C → B → A", "20 + 30 + 35 + 10", "95", "Reverse of #1 (Blue)"]
            ]
          }
        },
        {
          titleEn: "Step 4: Reduce to the 3 Distinct Tours & Identify the Optimal Route (Slide 29)",
          textEn: "Remove one route from each reverse pair to obtain the final 3-tour table on Slide 29, then select the tour with minimum total distance.",
          math: "min(95, 80, 95) = 80  ⇒  Optimal Shortest Tour: A → B → D → C → A (equivalent reverse: A → C → D → B → A)",
          latex: "\\min\\{95,\\; 80,\\; 95\\} = 80 \\implies \\text{Optimal Tour: } A \\to B \\to D \\to C \\to A \\;(\\equiv A \\to C \\to D \\to B \\to A)",
          table: {
            type: "table",
            headers: ["No.", "Distinct Route (Slide 29)", "Total Distance", "Comparison Verdict"],
            rows: [
              ["1", "A → B → C → D → A", "95", "Sub-optimal (+15 over optimum)"],
              ["2", "A → B → D → C → A", "80", "Optimal Shortest Tour ★ (reverse A → C → D → B → A also = 80)"],
              ["3", "A → C → B → D → A", "95", "Sub-optimal (+15 over optimum)"]
            ]
          }
        }
      ],
      finalAnswerEn: "Optimal Shortest Tour: A → B → D → C → A (equivalently its reverse A → C → D → B → A) with minimum total distance = 80 units (avoiding the longest edge d(B, C) = 35).",
      finalAnswerLatex: "\\text{Optimal Tour: } A \\to B \\to D \\to C \\to A \\;(\\equiv A \\to C \\to D \\to B \\to A), \\qquad L^* = 80",
      finalAnswerAr: "أقصر مسار أمثل هو `A → B → D → C → A` (ويكافئه في الاتجاه العكسي `A → C → D → B → A`) بإجمالي مسافة `80` وحدة، بينما المساران المتميزان الآخران طول كل منهما `95` وحدة.",
      explanationAr: {
        overview: "ده المثال العددي الشهير في `Slides 24–29` لأربع مدن (`A, B, C, D`)، وغالباً بيجي في الامتحان إما بنفس الأرقام أو بمصفوفة `4×4` مشابهة ويطلب منك تحسب كل الجولات وتطلع أقصر مسار أمثل وتشرح ليه بنكتفي بـ `3` جولات متميزة.",
        steps: [
          "الخطوة 1: أول حاجة تبص عليها في الجدول هي التماثل: هل `d(A, B) = d(B, A)` لكل زوج؟ هنا كل المسافات متطابقة فوق وتحت القطر الصفري، إذن المسألة `Symmetric TSP`. نثبّت مدينة البداية `A` فيتبقى `3! = 6` تبديلات للمدن `(B, C, D)`، وبعد حذف المعكوسات يتبقى `3` جولات متميزة فقط.",
          "الخطوة 2: نجمع كل ضلع في الجولة بالترتيب من الجدول وما ننساش أبداً ضلع الرجوع لـ `A`: المسار الأول `A→B→C→D→A = 10 + 35 + 30 + 20 = 95` (`Slide 24`)، والمسار الثاني `A→B→D→C→A = 10 + 25 + 30 + 15 = 80` (`Slide 25`).",
          "الخطوة 3: نحسب باقي الـ `6` مسارات: نلاحظ إن كل زوج عكسي بيدّي نفس المجموع بالضبط (`#1` و `#6` = `95` باللون الأزرق في `Slide 26`؛ `#2` و `#4` = `80` بالبرتقالي في `Slide 27`؛ `#3` و `#5` = `95` بالأخضر في `Slide 28`).",
          "الخطوة 4: نحذف التكرارات العكسية فيتبقى جدول `Slide 29` فيه `3` جولات فقط بأطوال `95, 80, 95`، ويكون الحل الأمثل هو `A → B → D → C → A` بطول `80` (ولاحظ السبب البسيط: إنه المسار الوحيد اللي تجنّب أطول ضلع في الجدول وهو `d(B, C) = 35`!)."
        ],
        examTip: "خدعتان مهمتان للامتحان: (1) أوعى تنسى تجمع ضلع الرجوع لمدينة البداية `d(last, A)` في آخر كل مسار! (2) لو السؤال سأل عن طول `A → C → D → B → A` بعد ما حسبت `A → B → D → C → A = 80`، اعرف فوراً إنه عكسه في مسألة متماثلة فيساوي `80` أيضاً — وده مثال حي على قاعدة `Slide 12` إن للدالة قيمة واحدة فريدة للـ `Global Minimum` (`80`) ممكن يشترك فيها أكثر من تمثيل للمسار!"
      }
    }
  ]
});
