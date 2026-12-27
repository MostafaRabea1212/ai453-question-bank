window.registerLecture('embedded', {
  id: 4,
  number: 4,
  pdfId: 'embedded-lec-4',
  badgeAr: 'المحاضرة 4',
  headerLabelEn: 'Lecture 4',
  titleEn: 'Hill Climbing Project (LDR & Smart Lighting)',
  titleAr: 'مشروع Hill Climbing العملي وحساس الضوء LDR',
  subtitleAr:
    'تركيب ومقاومة الـ LDR وتطبيقاته، توصيل دائرة الأردوينو ومقسم الجهد، دالة map() وعكسها، القطبية Polarized vs Non-polarized، وخوارزمية الإضاءة الذكية بالمكتبة',
  mcqs: [
    {
      num: 1,
      type: 'mcq',
      questionEn:
        'Which structural components make up an LDR (Light Dependent Resistor) as illustrated in Lecture 4?',
      options: {
        A: 'A photoconductive material placed on a ceramic base, metal electrodes (with cold weld contacts) connected to wire terminals, and a clear coating over the entire top surface',
        B: 'A silicon solar battery enclosed inside an opaque black steel cylinder with a single terminal',
        C: 'An electrolytic liquid chamber wrapped in aluminum foil with positive and negative polarity stripes',
        D: 'A 16 MHz quartz crystal bonded to two 22 pF capacitors on a copper stripboard'
      },
      answer: 'A',
      hintAr: {
        questionExplain:
          'السؤال بيسأل عن التركيب المادي الداخلي لحساس الضوء `LDR (Light Dependent Resistor)` كما ظهر في الشرح والرسم التوضيحي بالشريحة `2`.',
        conceptClue:
          'تخيّل شكل حساس الـ `LDR` من فوق وتحت: في طبقة شفافة بتحمي السطح وتسمح للضوء بالمرور، وتحتها مادة حساسة للضوء على قاعدة عازلة من السيراميك، وأقطاب معدنية متصلة بطرفين سلكيين.',
        watchOut:
          'ما تخلطش بين تركيب الـ `LDR` وبين تركيب المكثف الكيميائي (اللي فيه سائل وإلكتروليت وقطبية) أو دائرة الكريستالة!'
      },
      whyEn:
        'An LDR consists of a photoconductive material on a ceramic base, metal electrodes (joined via cold weld contacts) connected to two wire terminals, and a clear protective coating over the entire top surface.',
      explanationAr: {
        questionExplain:
          'السؤال بيختبر حفظك وفهمك للتركيب الفيزيائي للـ `LDR` الموجود نصاً وبالرسم في الشريحة `2`.',
        summary:
          'الاختيار الصحيح هو (A): يتكون الـ `LDR` من مادة موصلة ضوئياً (`photoconductive material`) موضوعة على قاعدة سيراميك (`ceramic base`) مع أقطاب معدنية (`metal electrodes`) متصلة بنقاط لحام بارد (`cold weld contacts`) وأطراف سلكية (`wire terminals`) وطبقة طلاء شفافة (`clear coating`) فوق السطح العلوي بالكامل.',
        details: [
          'القاعدة السيراميكية (`ceramic base`) توفر دعماً ميكانيكياً وعزلاً كهربائياً.',
          'المادة الموصلة ضوئياً (`photoconductive material`) على السطح العلوي هي الجزء النشط الذي تتغير موصليته بسقوط الضوء.',
          'الطبقة الشفافة (`clear coating`) تحمي السطح الحساس من الرطوبة والخدوش دون حجب الضوء.',
          'الأقطاب المعدنية (`electrodes`) ووصلات الـ `cold weld contacts` تنقل التيار من وإلى طرفي السلك (`wire terminals`).'
        ],
        whyOthersWrong:
          '• الاختيار (B): لو الغلاف أسود معتم (`opaque black`) لن يصل الضوء للمادة الحساسة أصلاً، وكمان الـ `LDR` له طرفان لا طرف واحد.\n• الاختيار (C): ده وصف المكثف الكيميائي (`electrolytic capacitor`) المستقطب مش الـ `LDR`.\n• الاختيار (D): دي دائرة الساعة (`16 MHz` و `22 pF`) الخاصة بالـ `ATmega328P` من المحاضرة `3`.'
      }
    },
    {
      num: 2,
      type: 'mcq',
      questionEn:
        'In an LDR, how do the roles of the "photoconductive material" and the "electrodes" differ?',
      options: {
        A: 'The photoconductive material blocks all light, while the electrodes generate electricity from heat',
        B: 'The photoconductive material changes its electrical conductivity when light falls on it, while the electrodes are conductive terminals that allow electric current to enter or leave the component',
        C: 'The photoconductive material acts as an insulator at all times, while the electrodes emit visible light like an LED',
        D: 'Both terms refer to the plastic breadboard wires connecting the Arduino to 5V'
      },
      answer: 'B',
      hintAr: {
        questionExplain:
          'السؤال بيطلب التمييز الدقيق بين تعريفين وردوا في الشريحة `2`: المادة الموصلة ضوئياً `photoconductive material` والأقطاب `electrodes`.',
        conceptClue:
          'قسم الكلمات لفهمها: كلمة `photo` معناها ضوء و `conductive` معناها توصيل كهربائي (يعني توصيلها بيتغير بالضوء)، بينما الـ `electrodes` هي الموصلات اللي بتدخل وتخرج منها الكهرباء للمكون.',
        watchOut:
          'الـ `LDR` حساس بيغير مقاومته (مستقبل للضوء)، مش مصدر بيولّد ضوء زي الـ `LED` ولا بيولّد كهرباء من الحرارة!'
      },
      whyEn:
        'A photoconductive material changes its electrical conductivity when light hits it, whereas electrodes are conductive materials or terminals that allow electric current to enter or leave an electrical component.',
      explanationAr: {
        questionExplain:
          'السؤال بيراجع التعريفين الصريحين في الشريحة `2` للمادة الموصلة ضوئياً والأقطاب.',
        summary:
          'الاختيار الصحيح هو (B): المادة الـ `photoconductive material` تتغير موصليتها الكهربائية عند سقوط الضوء عليها، بينما الـ `electrodes` هي مواد أو أطراف موصلة تسمح للتيار الكهربائي بالدخول أو الخروج من المكون.',
        details: [
          'عندما يسقط الضوء على الـ `photoconductive material` تزيد موصليتها وتقل مقاومتها، فيمر تيار أكبر.',
          'الـ `electrodes` المرسومة بشكل متعرج على سطح الـ `LDR` تربط المادة الحساسة بالأطراف المعدنية الخارجية للدائرة.'
        ],
        whyOthersWrong:
          '• الاختيار (A): المادة الموصلة ضوئياً لا تحجب الضوء، والأقطاب لا تولد كهرباء من الحرارة.\n• الاختيار (C): المادة الموصلة ضوئياً لا تظل عازلة دائماً، والـ `LDR` لا يبعث ضوءاً مثل الـ `LED`.\n• الاختيار (D): المصطلحان يصفان أجزاء داخلية في الـ `LDR` وليس أسلاك الـ `Breadboard`.'
      }
    },
    {
      num: 3,
      type: 'mcq',
      questionEn:
        'How do an LDR’s resistance and current flow behave under bright light versus darkness, and what are the typical resistance ranges shown in Lecture 4?',
      options: {
        A: 'Bright light: high resistance (100 kΩ – 10 MΩ), less current; Darkness: low resistance (200 Ω – 10 kΩ), more current',
        B: 'Resistance stays constant at exactly 10 kΩ regardless of light or darkness',
        C: 'Bright light: very low resistance (200 Ω – 10 kΩ), allowing more current to flow; Darkness: very high resistance (100 kΩ – 10 MΩ), reducing current flow',
        D: 'Bright light: infinite resistance (open circuit); Darkness: zero resistance (short circuit)'
      },
      answer: 'C',
      hintAr: {
        questionExplain:
          'السؤال بيختبر العلاقة العكسية بين شدة الضوء ومقاومة الـ `LDR`، وكمان القيم النموذجية للمقاومة في النور وفي الظلام من الرسم الموجود في الشريحة `3`.',
        conceptClue:
          'افتكر القاعدة الذهبية: علاقة الضوء بمقاومة الـ `LDR` علاقة عكسية (`More light → resistance decreases` والعكس). وبحسب قانون أوم، لما المقاومة تقل جداً، إيه اللي بيحصل للتيار؟',
        watchOut:
          'ركز جداً عشان ما تعكسش المدى الرقمي اللي بالأوم والكيلو أوم قصاد المدى اللي بيوصل للميجا أوم بين حالتي النور والظلام!'
      },
      whyEn:
        'In bright light, LDR resistance drops to very low values (typically 200 Ω – 10 kΩ), allowing more current to flow; in darkness, resistance rises to very high values (typically 100 kΩ – 10 MΩ), reducing current flow.',
      explanationAr: {
        questionExplain:
          'السؤال بيغطي الشرائح `2` و `3` بما فيها القيم العددية الدقيقة من الشكل التوضيحي `LDR WITH LIGHT` مقابل `LDR WITHOUT LIGHT`.',
        summary:
          'الاختيار الصحيح هو (C): في الضوء الساطع تقل مقاومة الـ `LDR` جداً (`200 Ω – 10 kΩ`) فيمر تيار أكبر، وفي الظلام ترتفع المقاومة لقيم عالية جداً (`100 kΩ – 10 MΩ`) فيقل مرور التيار.',
        details: [
          'العلاقة عكسية تماماً: ضوء أكثر (`More light`) ⇐ مقاومة أقل (`LDR resistance decreases`) ⇐ تيار أكبر (`more current`).',
          'ضوء أقل/ظلام (`Less light`) ⇐ مقاومة أعلى (`LDR resistance increases`) ⇐ تيار أقل (`reducing current flow`).',
          'المدى النموذجي في الضوء (`Light Falling`): من `200 Ω` إلى `10 kΩ`.',
          'المدى النموذجي في الظلام (`No Light`): من `100 kΩ` إلى `10 MΩ`.'
        ],
        whyOthersWrong:
          '• الاختيار (A): عكس العلاقة والمدى الرقمي تماماً بين النور والظلام!\n• الاختيار (B): لو مقاومته ثابتة عند `10 kΩ` ميبقاش حساس ضوء أصلاً (دي مقاومة عادية).\n• الاختيار (D): غير صحيح وعكس اتجاه سلوك الـ `LDR`؛ مقاومته ليست لا نهائية في الضوء ولا صفراً في الظلام.'
      }
    },
    {
      num: 4,
      type: 'mcq',
      questionEn:
        'Which list contains real-world applications of LDRs explicitly mentioned in Lecture 4?',
      options: {
        A: 'Audio amplifiers, microwave heating coils, and Wi-Fi antennas',
        B: 'GPS satellite navigation, fingerprint scanners, and hard disk platters',
        C: 'Electric car brakes, hydraulic pumps, and PCB drill bits',
        D: 'Automatic street lights, night lamps, brightness control, alarm systems, camera light meters, and solar garden lights'
      },
      answer: 'D',
      hintAr: {
        questionExplain:
          'السؤال بيسأل عن التطبيقات العملية الواقعية لحساسات الـ `LDR` اللي اتذكرت صراحة في الشريحة `3` من المحاضرة.',
        conceptClue:
          'فكّر في الأجهزة اليومية اللي بتحتاج تحس بوجود الضوء أو غيابه عشان تشتغل تلقائياً أو تقيس الإضاءة (زي إضاءة الشوارع، الكاميرات، لمبات الليل والحدائق، والإنذار).',
        watchOut:
          'ابعد عن الأجهزة اللي بتعتمد على موجات الراديو أو البصمة أو الميكانيكا ومالهاش علاقة بقياس شدة الضوء!'
      },
      whyEn:
        'Slide 3 lists automatic street lights, night lamps, brightness control, alarm systems, camera light meters, and solar garden lights as common LDR applications.',
      explanationAr: {
        questionExplain:
          'السؤال بيراجع تطبيقات الـ `LDR` ومميزاته المذكورة في الشريحة `3`.',
        summary:
          'الاختيار الصحيح هو (D): تشمل تطبيقات الـ `LDR` أعمدة الإنارة الأوتوماتيكية (`automatic street lights`)، ولمبات الليل (`night lamps`)، والتحكم في السطوع (`brightness control`)، وأنظمة الإنذار (`alarm systems`)، ومقاييس الإضاءة في الكاميرات (`camera light meters`)، ومصابيح الحدائق الشمسية (`solar garden lights`).',
        details: [
          'تُستخدم الـ `LDRs` على نطاق واسع في الإلكترونيات الأساسية ومشاريع الأتمتة لأنها رخيصة الثمن (`inexpensive`) وسهلة الاستخدام (`easy to use`).',
          'في أنظمة الإنذار مثلاً، قطع شعاع ضوئي مسلط على الـ `LDR` يرفع مقاومته فجأة فيطلق الإنذار.'
        ],
        whyOthersWrong:
          '• الاختيار (A): مكبرات الصوت والمايكروويف وهوائيات `Wi-Fi` لا تعتمد على قياس شدة الضوء بالـ `LDR`.\n• الاختيار (B): الـ `GPS` والماسحات الضوئية للبصمة والأقراص الصلبة ليست من تطبيقات الـ `LDR` المذكورة.\n• الاختيار (C): الفرامل والمضخات الهيدروليكية وريش الثقب مكونات ميكانيكية لا تستخدم `LDR`.'
      }
    },
    {
      num: 5,
      type: 'mcq',
      questionEn:
        'According to the wiring table on Slide 4, how are the LED, LDR, and 10 kΩ resistor connected to the Arduino Uno?',
      options: {
        A: 'LED anode (long leg) → Pin 9 via a 220–330 Ω resistor; LED cathode (short leg) → GND; LDR between 5V and A0; 10 kΩ resistor between A0 and GND',
        B: 'LED anode (short leg) → GND directly; LED cathode (long leg) → A0; LDR between Pin 9 and Pin 10; 10 kΩ resistor between 5V and 3.3V',
        C: 'LED anode → 5V directly without any resistor; LDR between Pin 9 and GND; 10 kΩ resistor across the LED legs',
        D: 'LED connected to A0; LDR connected to PWM Pin 9 through a 220–330 Ω resistor'
      },
      answer: 'A',
      hintAr: {
        questionExplain:
          'السؤال بيختبر جدول التوصيلات الدقيق (`Connections`) في الشريحة `4` لدائرة الأردوينو اللي بتقيس الضوء بالـ `LDR` وبتتحكم في سطوع الـ `LED`.',
        conceptClue:
          'افتكر أربعة تفاصيل أساسية: أي رجل في الـ `LED` هي الموجبة (`anode`) وبتروح لأنهي `PWM Pin` مع مقاومة كام؟ والـ `LDR` ومقاومة الـ `10 kΩ` بيتوصلوا إزاي مع `5V` و `A0` و `GND` لتكوين مقسم جهد `voltage divider`؟',
        watchOut:
          'تأكد من عدم عكس طول أرجل الـ `LED` (`anode` مقابل `cathode`)، وتأكد أي مكون بيتوصل برجل تماثلية (`Analog`) وأي مكون بيتوصل برجل `PWM` مع مقاومة حماية مناسبة!'
      },
      whyEn:
        'Slide 4 specifies: LED anode (long leg) to Pin 9 through a 220–330 Ω resistor, LED cathode (short leg) to GND, LDR between 5V and A0, and a 10 kΩ resistor between A0 and GND.',
      explanationAr: {
        questionExplain:
          'السؤال بيراجع كل سطر في جدول التوصيلات بالشريحة `4` لدائرة الـ `LDR` والـ `LED`.',
        summary:
          'الاختيار الصحيح هو (A): الطرف الموجب للـ `LED` (`anode` — الرجل الطويلة) يتصل بـ `Pin 9` عبر مقاومة `220–330 Ω`، والطرف السالب (`cathode` — الرجل القصيرة) بـ `GND`، والـ `LDR` بين `5V` و `A0`، ومقاومة الـ `10 kΩ` بين `A0` و `GND`.',
        details: [
          'مقاومة الـ `220–330 Ω` تحمي الـ `LED` من التيار الزائد، و `Pin 9` عليها علامة `~` لأنها تدعم إشارة `PWM` للتحكم التدريجي في السطوع عبر `analogWrite()`.',
          'الـ `LDR` (بين `5V` و `A0`) مع مقاومة `10 kΩ` (بين `A0` و `GND`) يكوّنان مقسم جهد (`voltage divider`) يحوّل تغير المقاومة إلى تغير في الجهد يقراه الأردوينو من `A0`.'
        ],
        whyOthersWrong:
          '• الاختيار (B): يعكس طول أرجل الـ `LED` وقطبيتها ويوصل الحساس والمقاومة على أرجل خاطئة تماماً.\n• الاختيار (C): توصيل `LED` بـ `5V` بدون مقاومة يحرقها، وكمان لا يمكن التحكم في سطوعها.\n• الاختيار (D): يعكس أماكن الحساس والـ `LED`؛ `A0` لقراءة الإشارة التماثلية من الـ `LDR` و `Pin 9` لإخراج الـ `PWM` للـ `LED`.'
      }
    },
    {
      num: 6,
      type: 'mcq',
      questionEn:
        'In the voltage-divider circuit described on Slide 4 (LDR to 5V, 10 kΩ resistor to GND, junction at A0), how does the analog reading behave as the environment gets brighter, and what value ranges do analogRead() and analogWrite() use?',
      options: {
        A: 'Analog reading decreases as it gets brighter; analogRead() returns 0–255 and analogWrite() takes 0–1023',
        B: 'Analog reading generally increases as the environment gets brighter; analogRead() returns 0–1023 and analogWrite() takes 0–255',
        C: 'Analog reading stays fixed at 512; both analogRead() and analogWrite() use 0–100',
        D: 'Analog reading increases as it gets brighter; both analogRead() and analogWrite() use 0–1023'
      },
      answer: 'B',
      hintAr: {
        questionExplain:
          'السؤال بيسأل عن نقطتين مرتبطين ببعض: إيه اتجاه تغير قراءة `analogRead(A0)` لما الجو ينوّر في توصيلة الشريحة `4`؟ وإيه المدى الرقمي لكل من `analogRead()` و `analogWrite()` على الأردوينو؟',
        conceptClue:
          'لما النور يزيد، مقاومة الـ `LDR` (اللي ناحية `5V`) بتقل، فجهد النقطة `A0` بيقرب من `5V` يعني القراءة بتزيد. وافتكر دقة محول الـ `ADC` (`10-bit`) مقابل دقة الـ `PWM` (`8-bit`).',
        watchOut:
          'غلط شائع جداً إن الطالب يعكس المدى الرقمي بتاع القراءة التماثلية `analogRead()` مع المدى الرقمي بتاع الـ `PWM` في `analogWrite()` — استخدم عدد البتات (`10-bit` مقابل `8-bit`) عشان تحسب المدى الصحيح لكل دالة!'
      },
      whyEn:
        'With the LDR between 5V and A0 and the 10 kΩ resistor to GND, brighter light lowers LDR resistance so voltage at A0 (and analogRead) increases; Arduino analogRead() spans 0–1023 while analogWrite() PWM spans 0–255.',
      explanationAr: {
        questionExplain:
          'السؤال بيجمع بين سلوك مقسم الجهد في الشريحة `4` ومدى الدالتين `analogRead()` و `analogWrite()` في الشرائح `5` إلى `7`.',
        summary:
          'الاختيار الصحيح هو (B): في توصيلة الشريحة `4` تزداد القراءة التماثلية كلما زادت إضاءة البيئة، ودالة `analogRead()` تُرجع قيماً من `0` إلى `1023`، بينما دالة `analogWrite()` تأخذ قيماً من `0` إلى `255`.',
        details: [
          'قانون مقسم الجهد هنا: `V_A0 = 5V × (10 kΩ / (R_LDR + 10 kΩ))`؛ لما النور يزيد بتقل `R_LDR` فبيكبر الكسر ويرتفع الجهد والقراءة.',
          'مدخل الأردوينو التماثلي `analogRead()` دقته `10-bit`، يعني `2¹⁰ = 1024` قيمة من `0` إلى `1023`.',
          'مخرج الـ `PWM` عبر `analogWrite()` دقته `8-bit`، يعني `2⁸ = 256` قيمة من `0` إلى `255`، وعشان كده بنحتاج دالة `map()` للتحويل بينهم.'
        ],
        whyOthersWrong:
          '• الاختيار (A): يعكس اتجاه القراءة وكمان يعكس مدى `analogRead()` ومدى `analogWrite()`.\n• الاختيار (C): القراءة لا تثبت عند `512` والمدى ليس `0–100`.\n• الاختيار (D): دالة `analogWrite()` على `Arduino Uno` تأخذ `0–255` فقط وليس `0–1023`.'
      }
    },
    {
      num: 7,
      type: 'mcq',
      questionEn:
        'Compare the two lines from Slide 6:\n1) map(lightLevel, 0, 1023, 0, 255);\n2) map(lightLevel, 0, 1023, 255, 0);\nHow does the LED respond as lightLevel increases in each line?',
      options: {
        A: 'In both lines, the LED gets dimmer as lightLevel increases',
        B: 'Line 1 makes the LED dimmer as lightLevel increases; Line 2 makes the LED brighter as lightLevel increases',
        C: 'Line 1 makes the LED brighter as lightLevel increases; Line 2 makes the LED dimmer as lightLevel increases',
        D: 'Line 2 produces a syntax error because toLow cannot be larger than toHigh in Arduino map()'
      },
      answer: 'C',
      hintAr: {
        questionExplain:
          'السؤال بيقارن بين سطرين لاستدعاء دالة `map()` من الشريحة `6`: واحد بمدى خرج طبيعي `(0, 255)` والتاني بمدى خرج معكوس `(255, 0)`.',
        conceptClue:
          'عوّض في ذهنك بقيمة صغيرة لـ `lightLevel` (زي `0`) وقيمة كبيرة (زي `1023`) في كل سطر وشوف الخرج بيطلع لفوق ولا بينزل لتحت.',
        watchOut:
          'دالة `map()` في الأردوينو بتدعم عكس المدى (`toLow > toHigh`) بشكل طبيعي جداً بدون أي `syntax error`!'
      },
      whyEn:
        'In map(lightLevel, 0, 1023, 0, 255), higher lightLevel produces higher brightness (brighter LED); in map(lightLevel, 0, 1023, 255, 0), the output range is reversed so higher lightLevel produces lower brightness (dimmer LED).',
      explanationAr: {
        questionExplain:
          'السؤال بيختبر فهمك للمقارنة المباشرة في الشريحة `6` (`What if we wrote map() differently?`).',
        summary:
          'الاختيار الصحيح هو (C): في السطر الأول كلما زادت قراءة الـ `LDR` يصبح الـ `LED` أكثر سطوعاً (`brighter`)، أما في السطر الثاني المعكوس فكلما زادت قراءة الـ `LDR` يصبح الـ `LED` أخفت (`dimmer`).',
        details: [
          'في السطر الأول `map(lightLevel, 0, 1023, 0, 255)`: عند `0` يكون السطوع `0` وعند `1023` يكون السطوع `255` (علاقة طردية).',
          'في السطر الثاني `map(lightLevel, 0, 1023, 255, 0)`: عند `0` (ظلام) يكون السطوع `255` (أقصى سطوع) وعند `1023` (نور ساطع) يكون السطوع `0` (مطفأ)، وده المطلوب في لمبة ليل ذكية (`Darker environment -> brighter LED`).'
        ],
        whyOthersWrong:
          '• الاختيار (A): السطر الأول يزيد السطوع مع زيادة `lightLevel` وليس يخفضه.\n• الاختيار (B): يعكس سلوك السطرين تماماً.\n• الاختيار (D): دالة `map()` لا تعطي خطأ برمجي عند جعل `toLow > toHigh`؛ بل هذه هي الحيلة القياسية لعكس المدى.'
      }
    },
    {
      num: 8,
      type: 'mcq',
      questionEn:
        'In the function call map(lightLevel, 0, 1023, 255, 0) following map(value, fromLow, fromHigh, toLow, toHigh), what does Parameter 4 (255) specifically represent?',
      options: {
        A: 'The maximum input value returned by analogRead()',
        B: 'The actual sensor reading received from the LDR',
        C: 'The output value when the input is at its maximum (1023)',
        D: 'The output value (toLow) produced when the input is at its minimum (0)'
      },
      answer: 'D',
      hintAr: {
        questionExplain:
          'السؤال بيسأل عن معنى المعامل الرابع `Parameter 4` اللي قيمته `255` في صيغة الدالة `map(value, fromLow, fromHigh, toLow, toHigh)`.',
        conceptClue:
          'عدّ المعاملات الخمسة بالترتيب: (1) القيمة المدخلة، (2) أقل مدخل `fromLow`، (3) أعلى مدخل `fromHigh`، (4) الخرج المقابل لأقل مدخل `toLow`، (5) الخرج المقابل لأعلى مدخل `toHigh`.',
        watchOut:
          'انتبه ما تحكمش على دور المعامل من كبر قيمته الرقمية؛ لما بنعكس مدى الخرج، الرقم الأكبر بيكون في بداية مدى الخرج مش في نهايته!'
      },
      whyEn:
        'Parameter 4 (toLow = 255) is the output value mapped to the minimum input value (fromLow = 0), reversing the output range.',
      explanationAr: {
        questionExplain:
          'السؤال بيختبر تفصيل المعاملات الخمسة لدالة `map()` المذكورة في الشريحة `7`.',
        summary:
          'الاختيار الصحيح هو (D): المعامل الرابع (`255`) هو `toLow` ويمثل قيمة الخرج عندما يكون المدخل عند حده الأدنى (`0`).',
        details: [
          '`Parameter 1 (value = lightLevel)`: القراءة الفعلية من الـ `LDR` (مثلاً `400`).',
          '`Parameter 2 (fromLow = 0)`: أقل قيمة مدخلة مستخدمة.',
          '`Parameter 3 (fromHigh = 1023)`: أكبر قيمة مدخلة من `analogRead()`.',
          '`Parameter 4 (toLow = 255)`: قيمة الخرج عندما يكون المدخل عند حده الأدنى (`0`).',
          '`Parameter 5 (toHigh = 0)`: قيمة الخرج عندما يكون المدخل عند حده الأقصى (`1023`).'
        ],
        whyOthersWrong:
          '• الاختيار (A): ده وصف `Parameter 3` (`1023`) مش `Parameter 4`.\n• الاختيار (B): ده وصف `Parameter 1` (`lightLevel`).\n• الاختيار (C): ده وصف `Parameter 5` (`0`) اللي هو الخرج عند الحد الأقصى للمدخل.'
      }
    },
    {
      num: 9,
      type: 'mcq',
      questionEn:
        'Using the linear reversed map() formula from Slides 8–9, brightness = 255 − (lightLevel × 255) / 1023, what LED brightness value is calculated when the LDR reading is lightLevel = 400?',
      options: {
        A: '156',
        B: '99',
        C: '255',
        D: '400'
      },
      answer: 'A',
      hintAr: {
        questionExplain:
          'السؤال مسألة حسابية مباشرة من الشريحة `9` لتطبيق معادلة دالة `map()` المعكوسة لما تكون قراءة الـ `LDR` تساوي `400`.',
        conceptClue:
          'احسب أولاً الكسر `(400 × 255) / 1023` (باستخدام القسمة الصحيحة للأردوينو اللي بتقرب للأدنى نحو الصفر)، وبعدين اطرح الناتج من `255`!',
        watchOut:
          'اوعى تنسى خطوة الطرح من `255` وتختار ناتج الكسر لوحده (`99`)، لأن `99` هو ناتج `map()` العادية مش المعكوسة!'
      },
      whyEn:
        'brightness = 255 − (400 × 255) / 1023 = 255 − 102000 / 1023 ≈ 255 − 99 = 156.',
      explanationAr: {
        questionExplain:
          'السؤال بيختبر تطبيق المعادلة الخطية لحساب خرج `map(400, 0, 1023, 255, 0)` كما جاءت خطوة بخطوة في الشريحة `9`.',
        summary:
          'الاختيار الصحيح هو (A): ناتج السطوع عند `lightLevel = 400` هو `156`.',
        details: [
          'المعادلة الخطية للدالة المعكوسة: `brightness = 255 − (lightLevel × 255) / 1023`.',
          'بالتعويض عن `lightLevel = 400`: نحسب البسط `400 × 255 = 102000`.',
          'بقسمة `102000 / 1023` نحصل على `99.706...` وفي الحساب الصحيح (كما في الشريحة `9` وكود الأردوينو `int`) يُقتطع الكسر إلى `99`.',
          'إذن `brightness = 255 − 99 = 156`.'
        ],
        whyOthersWrong:
          '• الاختيار (B): `99` هو ناتج الكسر `(400 × 255) / 1023` قبل طرحه من `255` (وده خرج الـ `map()` غير المعكوسة).\n• الاختيار (C): `255` هو الناتج لما تكون `lightLevel = 0` مش `400`.\n• الاختيار (D): `400` هي قيمة المدخل `lightLevel` نفسها ومستحيل تكون قيمة `PWM` لأن الحد الأقصى `255`.'
      }
    },
    {
      num: 10,
      type: 'mcq',
      questionEn:
        'Based on Slides 10–11, which pair consists ONLY of polarized components (where connection direction matters), and which pair consists ONLY of non-polarized components?',
      options: {
        A: 'Polarized: Resistor & LDR; Non-polarized: Electrolytic capacitor & LED',
        B: 'Polarized: Electrolytic capacitor & LED; Non-polarized: Resistor & LDR',
        C: 'Polarized: LED & LDR; Non-polarized: Electrolytic capacitor & Resistor',
        D: 'Polarized: Electrolytic capacitor & Resistor; Non-polarized: LED & LDR'
      },
      answer: 'B',
      hintAr: {
        questionExplain:
          'السؤال بيصنّف الأربع مكونات اللي اتشرحوا في الشريحة `11` (`Electrolytic capacitor`، `Resistor`، `LED`، `LDR`) إلى مكونات مستقطبة `Polarized` (الاتجاه `+`/`−` يفرق) وغير مستقطبة `Non-polarized` (تركب بأي اتجاه).',
        conceptClue:
          'المكون اللي فيه كلمة `Resistor` (سواء مقاومة عادية أو مقاومة ضوئية `Light Dependent Resistor`) بيشتغل في أي اتجاه؛ أما المكونين التانيين فليهم طرف موجب وطرف سالب محددين.',
        watchOut:
          'ناس كتير بتتلخبط وتفتكر إن الـ `LDR` مستقطب زي الـ `LED` عشان أساميهم شبه بعض — انتبه للفرق بين حرف `D` في `LED` (`Diode`) وحرف `R` في `LDR` (`Resistor`)!'
      },
      whyEn:
        'Electrolytic capacitors and LEDs are polarized (they have + and − terminals and must be connected in the right direction), whereas resistors and LDRs are non-polarized (can be connected in either direction).',
      explanationAr: {
        questionExplain:
          'السؤال بيغطي الشرائح `10` و `11` (`Examples of polarized and non-polarized components`).',
        summary:
          'الاختيار الصحيح هو (B): المكونات المستقطبة (`Polarized`) هي المكثف الكيميائي (`Electrolytic capacitor`) والـ `LED`، بينما المكونات غير المستقطبة (`Non-polarized`) هي المقاومة (`Resistor`) وحساس الـ `LDR`.',
        details: [
          'المكون المستقطب (`Polarized component`): له طرف موجب (`+`) وطرف سالب (`−`) واتجاه توصيله مهم جداً (مثل `Electrolytic capacitor` و `LED`).',
          'المكون غير المستقطب (`Non-polarized`): يمكن توصيل طرفيه في أي اتجاه دون فرق (مثل `Resistor` و `LDR`).',
          'الشريحة `10` عرضت صورتين للـ `LDR` بوضعيتين مختلفتين لتوضيح إن قلب أطرافه لا يؤثر على الدائرة، عكس الـ `LED`.'
        ],
        whyOthersWrong:
          '• الاختيار (A): يعكس التصنيفين تماماً!\n• الاختيار (C): يضع الـ `LDR` كمستقطب والمكثف الكيميائي كغير مستقطب، والاتنين غلط.\n• الاختيار (D): يضع المقاومة كمستقطبة والـ `LED` كغير مستقطب، والاتنين غلط.'
      }
    },
    {
      num: 11,
      type: 'mcq',
      questionEn:
        'In the Smart University Library Lighting project (Slides 12–13), what is the exact goal of applying Hill Climbing on the Arduino?',
      options: {
        A: 'To keep the LED running at maximum brightness (255) 24 hours a day regardless of sunlight',
        B: 'To turn the LED completely off during the evening so zero energy is ever consumed',
        C: 'To gradually test brightness settings and find one that satisfies the illumination requirement for comfortable reading while minimizing energy consumption',
        D: 'To randomly blink the LED every 60 ms without reading the LDR sensor'
      },
      answer: 'C',
      hintAr: {
        questionExplain:
          'السؤال بيسأل عن الهدف المزدوج لمشروع الإضاءة الذكية في مكتبة الجامعة (`Smart University Library Lighting`) باستخدام خوارزمية تسلق التل `Hill Climbing`.',
        conceptClue:
          'فكّر في التوازن المطلوب في الشرائح `12` و `13`: عايزين الطلاب يلاقوا إضاءة كافية للقراءة بالنهار وبالليل، وفي نفس الوقت ما نهدرش طاقة بتشغيل الـ `LED` على أقصى سطوع طول الوقت.',
        watchOut:
          'الحل الأمثل مش أقصى سطوع دايماً (إهدار طاقة) ولا مطفي دايماً (الطلاب مش هيشوفوا يقرأوا) — بل توازن ذكي بين الاتنين!'
      },
      whyEn:
        'The goal is to find an LED brightness setting that meets the students’ reading illumination requirement (dim in sunny daytime, brighter in the evening) while minimizing energy consumption.',
      explanationAr: {
        questionExplain:
          'السؤال بيغطي صياغة المشكلة الواقعية في الشرائح `12` و `13`.',
        summary:
          'الاختيار الصحيح هو (C): الهدف هو أن يقيس الأردوينو مستوى الضوء ويختبر تدريجياً إعدادات سطوع مختلفة عبر `Hill Climbing` لإيجاد سطوع يحقق الإضاءة الكافية للقراءة مع تقليل استهلاك الطاقة (`minimizing energy consumption`).',
        details: [
          'أثناء النهار (`daytime`): ضوء الشمس يوفر إضاءة كافية، فيخفض النظام سطوع الـ `LED` لتوفير الطاقة.',
          'أثناء المساء (`evening`): يقل الضوء الطبيعي، فيرفع النظام سطوع الـ `LED` تدريجياً لتعويض النقص.',
          'تشغيل الـ `LED` على أقصى سطوع طوال الوقت يهدر الطاقة (`wastes energy`)، ولذلك نستخدم خوارزمية تحسين (`Hill Climbing`).'
        ],
        whyOthersWrong:
          '• الاختيار (A): المحاضرة تنص صراحة إن التشغيل بأقصى سطوع دائماً يهدر الطاقة وهو ما نريد تجنبه.\n• الاختيار (B): إطفاء الـ `LED` مساءً يحرم الطلاب من الإضاءة اللازمة للقراءة.\n• الاختيار (D): الوميض العشوائي بدون قراءة الحساس لا يحل مشكلة الإضاءة الذكية.'
      }
    },
    {
      num: 12,
      type: 'mcq',
      questionEn:
        'In the Hill Climbing formulation on Slides 14–15, the state is LED brightness b (0–255 PWM), STEP = 5, and the initial brightness is 128. What are the two immediate neighbor states evaluated from the starting solution?',
      options: {
        A: '0 and 255',
        B: '127 and 129',
        C: '600 and 1023',
        D: '123 and 133'
      },
      answer: 'D',
      hintAr: {
        questionExplain:
          'السؤال بيسأل عن الحالتين المجاورتين `Neighbors` للحالة الابتدائية `brightness = 128` حسب صياغة خوارزمية `Hill Climbing` في الشرائح `14` و `15`.',
        conceptClue:
          'راجع تعريف الجيران في جدول الشريحة `14` (`b + STEP` و `b − STEP`) وعوّض بقيمة البداية `b = 128` وحجم الخطوة `STEP = 5` من الشريحة `15`.',
        watchOut:
          'ما تفترضش إن حجم الخطوة `1`؛ الكود في الشريحة `15` محدد `const int STEP = 5`!'
      },
      whyEn:
        'Neighbors are defined as b − STEP and b + STEP. With initial brightness b = 128 and STEP = 5, the two neighbors are 128 − 5 = 123 and 128 + 5 = 133.',
      explanationAr: {
        questionExplain:
          'السؤال بيربط بين جدول صياغة المشكلة في الشريحة `14` والثوابت المعرّفة في كود الشريحة `15`.',
        summary:
          'الاختيار الصحيح هو (D): الجاران المباشران للحالة الابتدائية `128` هما `123` (`128 − 5`) و `133` (`128 + 5`).',
        details: [
          'فضاء الحالة (`State`): هو قيمة `PWM` لسطوع الـ `LED` وهي `b` في المدى `0–255`.',
          'قيمة البداية (`starting solution`): `int brightness = 128;` (منتصف المدى تقريباً).',
          'الجيران (`Neighbors`): `b − STEP = 128 − 5 = 123` و `b + STEP = 128 + 5 = 133`.'
        ],
        whyOthersWrong:
          '• الاختيار (A): `0` و `255` هما الحدان الأدنى والأقصى للمدى الكامل وليسا الجارين المباشرين لـ `128`.\n• الاختيار (B): `127` و `129` يفترضان `STEP = 1` بينما الثابت في الكود هو `STEP = 5`.\n• الاختيار (C): `600` هو `TARGET` و `1023` هو أقصى قراءة لـ `analogRead()`، وليسا قيم `PWM`.'
      }
    },
    {
      num: 13,
      type: 'mcq',
      questionEn:
        'In the objective function cost(b) = b + PENALTY × max(0, TARGET − light), what do the two terms represent, and is the Hill Climbing algorithm minimizing or maximizing cost(b)?',
      options: {
        A: 'Minimize cost(b): b represents energy consumption, and PENALTY × max(0, TARGET − light) represents the illumination shortfall penalty',
        B: 'Maximize cost(b): b represents darkness, and PENALTY × max(0, TARGET − light) represents electricity savings',
        C: 'Minimize cost(b): b represents the sensor delay in milliseconds, and PENALTY represents the LED resistor in ohms',
        D: 'Maximize cost(b): both terms measure the number of students inside the library'
      },
      answer: 'A',
      hintAr: {
        questionExplain:
          'السؤال بيسأل عن معنى الحدين في دالة التكلفة `cost(b) = b + PENALTY × max(0, TARGET − light)` في الشريحة `14`، وهل الخوارزمية بتهدف لتصغيرها `minimize` ولا تعظيمها `maximize`.',
        conceptClue:
          'بص على اسم الدالة (`cost` = تكلفة) والتسميات التوضيحية اللي كانت تحتها في الشريحة `14`: الحد الأول `b` بيمثل استهلاك الطاقة، والحد التاني بيزيد عقوبة كل ما الضوء الفعلي يقل عن `TARGET`. التكلفة دايماً بنصغّرها ولا بنكبرها؟',
        watchOut:
          'لا تنخدع بكلمة `Climbing` وحدها في اسم الخوارزمية؛ فكّر في معنى دالة التكلفة (`cost`) وهل الهدف هنا تصغيرها ولا تعظيمها!'
      },
      whyEn:
        'The objective is to minimize cost(b), where b captures energy usage and PENALTY × max(0, TARGET − light) penalizes any illumination shortfall below TARGET.',
      explanationAr: {
        questionExplain:
          'السؤال بيختبر فهمك لبنية ومعنى دالة الهدف في الشريحة `14`.',
        summary:
          'الاختيار الصحيح هو (A): الهدف هو تصغير (`minimize`) دالة `cost(b)`، حيث يمثل الحد الأول `b` استهلاك الطاقة (`energy`)، ويمثل الحد الثاني `PENALTY × max(0, TARGET − light)` عقوبة نقص الإضاءة (`illumination shortfall`).',
        details: [
          'لو قلّلنا `b` بشكل أعمى عشان نوفر طاقة، هيقل الضوء `light` تحت `TARGET` فتظهر عقوبة كبيرة مضروبة في `PENALTY = 10` ترفع الـ `cost`.',
          'ولو رفعنا `b` زيادة عن اللزوم والضوء أصلاً فوق `TARGET`، بتكون العقوبة `0` لكن الحد `b` نفسه بيكبر، فالتصغير بيدفع الخوارزمية لتقليل `b` حتى تصل لأقل طاقة تحقق `light ≥ TARGET`.'
        ],
        whyOthersWrong:
          '• الاختيار (B): يعكس هدف التحسين إلى `maximize` ويعطي معاني خاطئة للحدين.\n• الاختيار (C): `b` هو سطوع الـ `PWM` (الطاقة) وليس زمن الـ `delay`، و `PENALTY` ليس قيمة المقاومة.\n• الاختيار (D): الدالة لا تقيس عدد الطلاب في المكتبة.'
      }
    },
    {
      num: 14,
      type: 'mcq',
      questionEn:
        'Given the constants from Slide 15 (TARGET = 600, PENALTY = 10), what value does cost(b) return when b = 128 and the measured light level is light = 580?',
      options: {
        A: '148',
        B: '328',
        C: '128',
        D: '200'
      },
      answer: 'B',
      hintAr: {
        questionExplain:
          'السؤال مسألة تعويض رقمي في دالة التكلفة `cost(b) = b + PENALTY × max(0, TARGET − light)` عند وجود نقص في الإضاءة (`light = 580` أقل من `TARGET = 600`).',
        conceptClue:
          'احسب أولاً نقص الإضاءة `shortfall = max(0, 600 − 580)`، وبعدين اضربه في `PENALTY = 10`، وأخيراً اجمع عليه تكلفة الطاقة `b = 128`.',
        watchOut:
          'ما تنساش تضرب الـ `shortfall` في `PENALTY = 10`، وما تنساش تجمع عليه `b = 128`!'
      },
      whyEn:
        'shortfall = max(0, 600 − 580) = 20; cost(128) = 128 + 10 × 20 = 128 + 200 = 328.',
      explanationAr: {
        questionExplain:
          'السؤال بيختبر قدرتك على حساب دالة `cost(b)` رقمياً في حالة وجود نقص إضاءة (`light < TARGET`).',
        summary:
          'الاختيار الصحيح هو (B): قيمة `cost(128)` هي `328`.',
        details: [
          'نحسب النقص: `shortfall = max(0, TARGET − light) = max(0, 600 − 580) = 20`.',
          'نحسب عقوبة النقص: `PENALTY × shortfall = 10 × 20 = 200`.',
          'نجمع تكلفة الطاقة والعقوبة: `cost(128) = 128 + 200 = 328`.'
        ],
        whyOthersWrong:
          '• الاختيار (A): `148` ينتج لو نسيت الضرب في `PENALTY = 10` (`128 + 20`).\n• الاختيار (C): `128` يتجاهل عقوبة نقص الإضاءة تماماً.\n• الاختيار (D): `200` هو قيمة العقوبة وحدها بدون جمع تكلفة الطاقة `b = 128`.'
      }
    },
    {
      num: 15,
      type: 'mcq',
      questionEn:
        'Given TARGET = 600 and PENALTY = 10, what value does cost(b) return when b = 150 and the measured light level is light = 640 (already above TARGET)?',
      options: {
        A: '−250',
        B: '550',
        C: '150',
        D: '110'
      },
      answer: 'C',
      hintAr: {
        questionExplain:
          'السؤال مسألة تعويض رقمي في دالة التكلفة `cost(b)` لما يكون الضوء المقاس `light = 640` أكبر من الهدف المطلوب `TARGET = 600`.',
        conceptClue:
          'انتبه لدور دالة `max(0, TARGET − light)`: لما يكون `TARGET − light` رقم سالب (`600 − 640 = −40`)، إيه القيمة اللي بترجعها `max(0, −40)`؟',
        watchOut:
          'راجع بدقة ناتج الدالة `max(0, ...)` لما يكون القوس التاني سالب عشان ما تجمعش خصم سالب ولا تحسب عقوبة على الإضاءة الزائدة!'
      },
      whyEn:
        'Since light = 640 exceeds TARGET = 600, TARGET − light = −40, so shortfall = max(0, −40) = 0, and cost(150) = 150 + 10 × 0 = 150.',
      explanationAr: {
        questionExplain:
          'السؤال بيختبر فهمك لحالة كفاية الإضاءة (`light ≥ TARGET`) وتأثير دالة `max(0, ...)` على التكلفة.',
        summary:
          'الاختيار الصحيح هو (C): بما أن `light = 640 ≥ TARGET = 600` فإن `shortfall = max(0, −40) = 0`، وبالتالي `cost(150) = 150 + 0 = 150`.',
        details: [
          'دالة `max(0, TARGET − light)` تضمن أن العقوبة تكون صفراً بمجرد تحقيق الإضاءة المستهدفة.',
          'بمجرد اختفاء العقوبة تصبح `cost(b) = b` فقط، مما يشجع `Hill Climbing` على خفض `b` خطوة بخطوة لتوفير الطاقة طالما بقي الضوء أعلى من أو يساوي `600`.'
        ],
        whyOthersWrong:
          '• الاختيار (A): `−250` ينتج لو نسيت دالة `max(0, ...)` وسمحت لـ `10 × (−40) = −400` أن تُضاف إلى `150`.\n• الاختيار (B): `550` ينتج لو أخذت القيمة المطلقة `|−40| × 10 = 400` وعاقبت الزيادة في الضوء الطبيعي.\n• الاختيار (D): `110` ينتج لو طرحت `40` من `150` بشكل غير صحيح.'
      }
    },
    {
      num: 16,
      type: 'mcq',
      questionEn:
        'In the cost(int b) function on Slide 15, why does the code call delay(60) after analogWrite(LED_PIN, b) and then loop 10 times to compute sum / 10?',
      options: {
        A: 'delay(60) shuts down the Arduino for 60 seconds, and the 10-iteration loop blinks the LED 10 times',
        B: 'delay(60) sets the PWM frequency to 60 Hz, and the loop converts PWM into voltage',
        C: 'delay(60) erases the bootloader, and sum / 10 multiplies the sensor reading by 10',
        D: 'delay(60) gives 60 ms of settle time for the LED and LDR to stabilize at brightness b, and averaging 10 consecutive analogRead() samples reduces sensor noise before computing light = 1023 − (sum / 10)'
      },
      answer: 'D',
      hintAr: {
        questionExplain:
          'السؤال بيسأل عن الحكمة الهندسية من سطرين مهمين داخل دالة `cost(int b)` في الشريحة `15`: وجود `delay(60);` بعد `analogWrite()`، ووجود حلقة `for (int i = 0; i < 10; i++)` لحساب `sum / 10`.',
        conceptClue:
          'الـ `LDR` عنصر فيزيائي بيحتاج لحظات بسيطة عشان مقاومته تستقر بعد ما نغيّر سطوع الـ `LED` (`settle time`)، وقراءة واحدة من حساس حقيقي ممكن يكون فيها ذبذبة أو ضوضاء (`noise`) — إيه الحل الإحصائي البسيط لتنعيم القراءة؟',
        watchOut:
          'افتكر إن `delay(60)` في الأردوينو بوحدة المللي ثانية (`60 ms`) مش `60` ثانية!'
      },
      whyEn:
        'delay(60) provides a 60 ms settle time so the LDR responds to the new LED brightness, and averaging 10 samples (sum / 10) smooths out measurement noise before computing light = 1023 − (sum / 10).',
      explanationAr: {
        questionExplain:
          'السؤال بيغطي تفاصيل التنفيذ العملي داخل دالة `cost(int b)` في الشريحة `15`.',
        summary:
          'الاختيار الصحيح هو (D): دالة `delay(60)` تمنح `60 ms` كزمن استقرار (`settle time`) للحساس بعد تغيير السطوع، وحلقة تجميع `10` قراءات ثم القسمة على `10` تحسب المتوسط لتقليل ضوضاء الحساس (`sensor noise`) قبل حساب `light = 1023 − (sum / 10)`.',
        details: [
          'استجابة الـ `LDR` للضوء ليست لحظية تماماً؛ قراءة `A0` فوراً بدون `delay(60)` قد تقيس مستوى الإضاءة القديم.',
          'استخدام `long sum = 0` لتجميع `10` قراءات يمنع أي احتمال للـ `overflow` (أقصى مجموع هو `10 × 1023 = 10230`)، والقسمة على `10` تعطي قراءة أكثر استقراراً ودقة.',
          'بعدها يتم طرح المتوسط من `1023` (`int light = 1023 - (sum / 10)`) بحيث القيمة الأعلى تعني إضاءة أشد (`higher = brighter`).'
        ],
        whyOthersWrong:
          '• الاختيار (A): `delay(60)` هي `60` مللي ثانية وليست `60` ثانية، والحلقة تقرأ الحساس ولا تومض الـ `LED`.\n• الاختيار (B): `delay(60)` لا تغيّر تردد الـ `PWM`، والحلقة تحسب متوسط القراءات لا تحويل `PWM`.\n• الاختيار (C): `delay()` لا تمسح الـ `bootloader`، و `sum / 10` تحسب المتوسط لا الضرب في `10`.'
      }
    },
    {
      num: 17,
      type: 'mcq',
      questionEn:
        'Starting from brightness b = 128 (with STEP = 5, TARGET = 600, PENALTY = 10), suppose the averaged ADC reading (sum / 10) is 443 at b = 128, 428 at b = 133, and 458 at b = 123. Using light = 1023 − (sum / 10), which brightness will Hill Climbing move to next, and what is its cost?',
      options: {
        A: 'Move to b = 123 with cost = 473',
        B: 'Stay at b = 128 with cost = 328',
        C: 'Move to b = 133 with cost = 183',
        D: 'Move to b = 133 with cost = 595'
      },
      answer: 'C',
      hintAr: {
        questionExplain:
          'السؤال محاكاة عملية لخطوة واحدة كاملة من خوارزمية `Hill Climbing` في الشريحة `15`: عندك متوسط قراءة `analogRead` للحالة الحالية `128` وللجارين `123` و `133`، ومطلوب تحسب `light` ثم `cost` للتلاتة وتقرر الخوارزمية هتروح فين.',
        conceptClue:
          'اتبع خطوات الكود بالترتيب لكل حالة: (1) احسب `light = 1023 − (sum / 10)`، (2) احسب `shortfall = max(0, 600 − light)`، (3) احسب `cost = b + 10 × shortfall`، (4) اختار الحالة صاحبة **أقل** `cost`!',
        watchOut:
          'ما تختارش قيمة `light` نفسها كأنها الـ `cost`، وتأكد إنك بتدور على أقل `cost` لأن مسألتنا `minimization`!'
      },
      whyEn:
        'At b=123: light=565, cost=123+10×35=473; at b=128: light=580, cost=128+10×20=328; at b=133: light=595, cost=133+10×5=183. Minimizing cost selects b = 133 (cost = 183).',
      explanationAr: {
        questionExplain:
          'السؤال يجمع كل معادلات الشرائح `14` و `15` في خطوة تنفيذ حقيقية لخوارزمية `Hill Climbing`.',
        summary:
          'الاختيار الصحيح هو (C): الخوارزمية تتحرك إلى الجار `b = 133` لأنه يحقق أقل تكلفة `cost = 183` مقارنة بـ `328` عند `128` و `473` عند `123`.',
        details: [
          'عند `b = 123`: `light = 1023 − 458 = 565` ⇐ `shortfall = 600 − 565 = 35` ⇐ `cost(123) = 123 + 10 × 35 = 473`.',
          'عند `b = 128`: `light = 1023 − 443 = 580` ⇐ `shortfall = 600 − 580 = 20` ⇐ `cost(128) = 128 + 10 × 20 = 328`.',
          'عند `b = 133`: `light = 1023 − 428 = 595` ⇐ `shortfall = 600 − 595 = 5` ⇐ `cost(133) = 133 + 10 × 5 = 183`.',
          'بما أن `183 < 328 < 473` والهدف هو التصغير (`minimize`)، ينتقل النظام إلى `b = 133` لزيادة الإضاءة وتقليل عقوبة النقص بشكل كبير.'
        ],
        whyOthersWrong:
          '• الاختيار (A): `b = 123` تكلفته `473` وهي الأعلى (الأسوأ)، لأن تقليل السطوع زاد نقص الإضاءة والعقوبة.\n• الاختيار (B): البقاء عند `b = 128` (`cost = 328`) غير صحيح لأن هناك جاراً أفضل منه (`183 < 328`).\n• الاختيار (D): `595` هي قيمة `light` عند `b = 133` وليست قيمة `cost(133)`.'
      }
    },
    {
      num: 18,
      type: 'tf',
      questionEn:
        'True or False: When bright light hits the surface of an LDR, its resistance increases to a very high value (up to 10 MΩ), reducing current flow.',
      options: {
        T: 'True (صح)',
        F: 'False (غلط)'
      },
      answer: 'F',
      hintAr: {
        questionExplain:
          'العبارة بتقول إن لما الضوء الساطع يسقط على سطح الـ `LDR` مقاومته بتزيد لقيمة عالية جداً (توصل `10 MΩ`) وده بيقلل مرور التيار.',
        conceptClue:
          'راجع الشرائح `2` و `3`: هل الضوء الساطع بيزوّد مقاومة الـ `LDR` ولا بيقلّلها جداً؟ وامتى المقاومة بتوصل لـ `100 kΩ – 10 MΩ`؟',
        watchOut:
          'ده أشهر فخ في أسئلة الـ `LDR` — راجع بدقة هل العلاقة بين شدة الضوء والمقاومة طردية ولا عكسية، وأثر ده على التيار!'
      },
      whyEn:
        'False — bright light causes LDR resistance to become very low (200 Ω – 10 kΩ), allowing MORE current to flow; the 100 kΩ – 10 MΩ high-resistance range occurs in darkness.',
      explanationAr: {
        questionExplain:
          'السؤال بيختبر فهمك لاتجاه تغير مقاومة الـ `LDR` مع الضوء والظلام (الشرائح `2` و `3`).',
        summary:
          'العبارة خاطئة (False — غلط): في الضوء الساطع **تقل** مقاومة الـ `LDR` جداً (`200 Ω – 10 kΩ`) مما يسمح بمرور تيار **أكبر**، بينما ترتفع المقاومة (`100 kΩ – 10 MΩ`) في الظلام فقط.',
        details: [
          'سقوط الضوء يحرر حاملات شحنة في المادة الموصلة ضوئياً (`photoconductive material`) فتزيد التوصيلية وتهبط المقاومة.',
          'مدى `100 kΩ – 10 MΩ` وتقليل التيار يحدثان في الظلام (`No Light`) وليس في الضوء الساطع.'
        ],
        whyOthersWrong:
          'الاختيار (True — صح) خاطئ لأنه يعكس الفيزياء الأساسية لحساس الـ `LDR`.'
      }
    },
    {
      num: 19,
      type: 'tf',
      questionEn:
        'True or False: An LDR is made from a photoconductive material placed on a ceramic base with metal electrodes connected to wire terminals, covered by a clear coating over its top surface.',
      options: {
        T: 'True (صح)',
        F: 'False (غلط)'
      },
      answer: 'T',
      hintAr: {
        questionExplain:
          'العبارة بتلخّص المكونات الفيزيائية الأساسية لحساس الـ `LDR`: مادة موصلة ضوئياً، قاعدة سيراميك، أقطاب معدنية، أطراف سلكية، وطلاء شفاف فوق السطح.',
        conceptClue:
          'راجع النقطة الثانية والرسم التوضيحي للـ `LDR` في الشريحة `2` وتأكد من كل جزء مذكور في العبارة.',
        watchOut:
          'تحقق من كل مصطلح (`photoconductive`، `ceramic base`، `metal electrodes`، `clear coating`) هل فيه أي تبديل غلط؟'
      },
      whyEn:
        'True — Slide 2’s text and labeled diagram show photoconductive material on a ceramic base, metal electrodes linked to wire terminals, and a clear coating over the entire top surface.',
      explanationAr: {
        questionExplain:
          'السؤال بيراجع تركيب الـ `LDR` النصي والبصري في الشريحة `2`.',
        summary:
          'العبارة صحيحة (True — صح): جميع مكونات الـ `LDR` المذكورة مطابقة تماماً للنص وللرسم الموضّح في الشريحة `2`.',
        details: [
          'السطح العلوي مغطى بـ `Clear coating over entire top surface` لحماية الـ `Photoconductive material`.',
          'الـ `Electrodes` متصلة عبر `Cold weld contacts` بالـ `Wire terminals` المثبتة في الـ `Ceramic base`.'
        ],
        whyOthersWrong:
          'الاختيار (False — غلط) خاطئ لأن الوصف يطابق كل تفصيلة في الشريحة `2` بدقة.'
      }
    },
    {
      num: 20,
      type: 'tf',
      questionEn:
        'True or False: In the Arduino circuit on Slide 4, the LED anode (long leg) is connected to Pin 9 through a 220–330 Ω resistor, and the LED cathode (short leg) is connected to GND.',
      options: {
        T: 'True (صح)',
        F: 'False (غلط)'
      },
      answer: 'T',
      hintAr: {
        questionExplain:
          'العبارة بتراجع طريقة توصيل الـ `LED` على بوردة `Arduino Uno` في الشريحة `4`: الرجل الطويلة (`anode`) مع مقاومة `220–330 Ω` على `Pin 9`، والرجل القصيرة (`cathode`) على `GND`.',
        conceptClue:
          'تأكد من `3` حاجات: هل الـ `anode` هي الرجل الطويلة والـ `cathode` هي القصيرة؟ هل `Pin 9` تدعم `PWM`؟ وهل مقاومة الحماية `220–330 Ω`؟',
        watchOut:
          'ركز دايماً في أسئلة التوصيل على عدم عكس الـ `anode` والـ `cathode` أو رقم الرجل أو قيمة المقاومة!'
      },
      whyEn:
        'True — Slide 4’s connection table explicitly lists LED anode (long leg) → Pin 9 through a 220–330 Ω resistor, and LED cathode (short leg) → GND.',
      explanationAr: {
        questionExplain:
          'السؤال بيختبر حفظك الدقيق لتوصيل الـ `LED` من جدول الشريحة `4`.',
        summary:
          'العبارة صحيحة (True — صح): تتصل الرجل الطويلة للـ `LED` (`anode`) برجل الـ `PWM` رقم `9` عبر مقاومة `220–330 Ω`، وتتصل الرجل القصيرة (`cathode`) بالأرضي `GND`.',
        details: [
          'الـ `LED` مكون مستقطب؛ توصيل الـ `anode` بالإشارة الموجبة من `Pin 9` والـ `cathode` بـ `GND` يضمن انحيازها الأمامي وإضاءتها.',
          'مقاومة `220–330 Ω` تحدّ التيار لحماية الـ `LED` ورجل الأردوينو من التلف.'
        ],
        whyOthersWrong:
          'الاختيار (False — غلط) خاطئ لأن هذه التوصيلة مطابقة حرفياً لجدول الشريحة `4`.'
      }
    },
    {
      num: 21,
      type: 'tf',
      questionEn:
        'True or False: With map(lightLevel, 0, 1023, 255, 0), an LDR reading of 0 produces brightness = 0 (LED off), and an LDR reading of 1023 produces brightness = 255 (maximum brightness).',
      options: {
        T: 'True (صح)',
        F: 'False (غلط)'
      },
      answer: 'F',
      hintAr: {
        questionExplain:
          'العبارة بتختبر قيم الحدين (`0` و `1023`) في دالة التحويل المعكوسة `map(lightLevel, 0, 1023, 255, 0)`.',
        conceptClue:
          'بص على آخر معاملين في الاستدعاء (`255, 0`) أو عوّض بـ `0` و `1023` في معادلة الشريحة `8`: `Brightness = 255 − (LightLevel × 255) / 1023`.',
        watchOut:
          'المدى هنا معكوس (`255` أولاً ثم `0`)؛ شوف هل النتيجة المكتوبة في العبارة تنطبق على العكسي ولا العادي!'
      },
      whyEn:
        'False — because the output range is reversed (255 down to 0), lightLevel = 0 maps to brightness = 255 (maximum), and lightLevel = 1023 maps to brightness = 0 (off).',
      explanationAr: {
        questionExplain:
          'السؤال بيختبر تعويض الحدين الطرفيين في الشريحة `8` لمعادلة `map()` المعكوسة.',
        summary:
          'العبارة خاطئة (False — غلط): بسبب عكس مدى الخرج (`255, 0`)، قراءة `0` تعطي سطوعاً يساوي `255` (أقصى سطوع)، وقراءة `1023` تعطي `0` (الـ `LED` مطفأة).',
        details: [
          'عند `lightLevel = 0`: `Brightness = 255 − (0 × 255) / 1023 = 255`.',
          'عند `lightLevel = 1023`: `Brightness = 255 − (1023 × 255) / 1023 = 255 − 255 = 0`.',
          'النتائج المذكورة في العبارة تنتمي فقط للاستدعاء غير المعكوس `map(lightLevel, 0, 1023, 0, 255)`.'
        ],
        whyOthersWrong:
          'الاختيار (True — صح) خاطئ لأنه تجاهل عكس المعاملين الرابع والخامس (`255, 0`).'
      }
    },
    {
      num: 22,
      type: 'tf',
      questionEn:
        'True or False: The Arduino map() function uses a linear relationship to convert a number from an input range into the corresponding number in an output range.',
      options: {
        T: 'True (صح)',
        F: 'False (غلط)'
      },
      answer: 'T',
      hintAr: {
        questionExplain:
          'العبارة بتسأل عن طبيعة العلاقة الرياضية اللي بتستخدمها دالة `map()` في الأردوينو لتحويل الأرقام بين مدى الإدخال ومدى الإخراج: هل هي علاقة خطية `linear relationship`؟',
        conceptClue:
          'راجع أول سطر في الشرائح `8` و `9` (`How is the output calculated?`) وشكل المعادلة `255 − (lightLevel × 255) / 1023`.',
        watchOut:
          'لاحظ إن المعادلة من الدرجة الأولى في `lightLevel` (مفيش تربيع ولا لوغاريتم ولا دالة أسية).'
      },
      whyEn:
        'True — Slides 8 and 9 explicitly state that map() uses a linear relationship to convert values from one range into another.',
      explanationAr: {
        questionExplain:
          'السؤال بيختبر فهمك لطبيعة المعادلة الرياضية داخل دالة `map()` (الشرائح `6` و `8` و `9`).',
        summary:
          'العبارة صحيحة (True — صح): دالة `map()` تعتمد على علاقة خطية (`linear relationship`) لتحويل أي رقم من مدى الإدخال إلى الرقم المقابل في مدى الإخراج.',
        details: [
          'الصيغة العامة لـ `map()` في الأردوينو هي: `(x − in_min) × (out_max − out_min) / (in_max − in_min) + out_min`، وهي معادلة خط مستقيم تماماً.',
          'في مثالنا تتبسط إلى `brightness = 255 − (lightLevel × 255) / 1023`.'
        ],
        whyOthersWrong:
          'الاختيار (False — غلط) خاطئ لأن الشرائح `8` و `9` تنص حرفياً: `The map() function uses a linear relationship`.'
      }
    },
    {
      num: 23,
      type: 'tf',
      questionEn:
        'True or False: Because an LDR is a polarized light sensor, reversing its two wire terminals in a breadboard circuit will prevent it from working.',
      options: {
        T: 'True (صح)',
        F: 'False (غلط)'
      },
      answer: 'F',
      hintAr: {
        questionExplain:
          'العبارة بتدّعي إن الـ `LDR` حساس مستقطب `polarized` وإن عكس طرفيه السلكيين على الـ `Breadboard` هيمنعه من العمل.',
        conceptClue:
          'ارجع للشريحة `11` وشوف تصنيف الـ `LDR` (`Polarized` ولا `Non-polarized`) وافتكر إن الـ `LDR` في الأصل عبارة عن مقاومة (`Resistor`) بتتغير بالضوء.',
        watchOut:
          'ما تتلخبطش بين الـ `LED` (اللي لو عكست رجليه مش هينوّر) وبين الـ `LDR`!'
      },
      whyEn:
        'False — an LDR is a non-polarized component, so its two terminals can be connected in either direction without affecting circuit operation.',
      explanationAr: {
        questionExplain:
          'السؤال بيختبر فهمك لقطبية الـ `LDR` من الشرائح `10` و `11`.',
        summary:
          'العبارة خاطئة (False — غلط): الـ `LDR` مكون غير مستقطب (`Non-polarized`)، ويمكن توصيل طرفيه في أي اتجاه (`either direction`) وسيعمل بنفس الكفاءة تماماً.',
        details: [
          'الـ `LDR` عبارة عن مقاومة متغيرة بالضوء، والمقاومات ليس لها طرف موجب وآخر سالب.',
          'الشريحة `11` تصنّف كلاً من `Resistor` و `LDR` كمكونات `Non-polarized`.'
        ],
        whyOthersWrong:
          'الاختيار (True — صح) خاطئ لأن عكس طرفي الـ `LDR` لا يضر ولا يمنع عمله أبداً، بعكس الـ `LED` والمكثف الكيميائي.'
      }
    },
    {
      num: 24,
      type: 'tf',
      questionEn:
        'True or False: Both an electrolytic capacitor and an LED are polarized components that have positive (+) and negative (−) terminals and must be connected in the correct direction.',
      options: {
        T: 'True (صح)',
        F: 'False (غلط)'
      },
      answer: 'T',
      hintAr: {
        questionExplain:
          'العبارة بتصنّف كلاً من المكثف الكيميائي `electrolytic capacitor` والـ `LED` كمكونات مستقطبة `polarized` ليها طرف موجب وسالب ولازم تتوصل في الاتجاه الصحيح.',
        conceptClue:
          'راجع الأمثلة الأربعة في الشريحة `11` وشوف أي مكونين جنبهم علامة خضراء `Polarized`.',
        watchOut:
          'تأكد إن العبارة حددت `electrolytic capacitor` (المكثف الكيميائي) والـ `LED` مش المقاومة أو الـ `LDR`.'
      },
      whyEn:
        'True — Slide 11 explicitly lists both the electrolytic capacitor and the LED as polarized components that must be connected with the correct polarity.',
      explanationAr: {
        questionExplain:
          'السؤال بيراجع أمثلة المكونات المستقطبة من الشرائح `10` و `11`.',
        summary:
          'العبارة صحيحة (True — صح): كل من المكثف الكيميائي (`Electrolytic capacitor`) والـ `LED` مكونان مستقطبان (`Polarized`) لهما قطب موجب (`+`) وسالب (`−`) ويجب توصيلهما بالاتجاه الصحيح.',
        details: [
          'عكس توصيل الـ `LED` يمنعها من الإضاءة لأنها دايود يمرر التيار في اتجاه واحد فقط.',
          'عكس توصيل المكثف الكيميائي (`Electrolytic capacitor`) قد يتلفه أو يتسبب في انفجاره.'
        ],
        whyOthersWrong:
          'الاختيار (False — غلط) خاطئ لأن كلا المكونين مصنّف صراحة كـ `Polarized` في الشريحة `11`.'
      }
    },
    {
      num: 25,
      type: 'tf',
      questionEn:
        'True or False: In the basic LDR–LED Arduino sketch on Slide 5, setup() configures LED_PIN (Pin 9) as OUTPUT and initializes Serial.begin(9600), while loop() prints both the LDR reading and LED brightness and ends with delay(200).',
      options: {
        T: 'True (صح)',
        F: 'False (غلط)'
      },
      answer: 'T',
      hintAr: {
        questionExplain:
          'العبارة بتراجع تفاصيل كود الأردوينو الأساسي في الشريحة `5`: إعدادات دالة `setup()` (مخرج الـ `LED` وسرعة الـ `Serial`) ومحتوى دالة `loop()` (الطباعة على الـ `Serial Monitor` وزمن التأخير `delay(200)`).',
        conceptClue:
          'راجع سطور كود الشريحة `5` وتأكد من رقم الرجل المضبوطة كـ `OUTPUT` وسرعة الاتصال التسلسلي وما تتم طباعته داخل `loop()` وقيمة الـ `delay()` في نهايتها.',
        watchOut:
          'فرّق بين `delay(200)` في الكود الأساسي بالشريحة `5` وبين `delay(60)` (زمن الاستقرار) في كود `Hill Climbing` بالشريحة `15`!'
      },
      whyEn:
        'True — Slide 5’s sketch sets pinMode(LED_PIN, OUTPUT) and Serial.begin(9600) in setup(), and inside loop() reads A0, reverses via map(), calls analogWrite(), prints both values to Serial, and waits delay(200).',
      explanationAr: {
        questionExplain:
          'السؤال بيختبر قراءتك الدقيقة لكود الشريحة `5` بالكامل.',
        summary:
          'العبارة صحيحة (True — صح): دالة `setup()` تضبط `LED_PIN` (`9`) كـ `OUTPUT` وتبدأ الاتصال التسلسلي بسرعة `9600`، ودالة `loop()` تطبع قراءة الـ `LDR` وسطوع الـ `LED` وتنتهي بـ `delay(200)`.',
        details: [
          'دالة `Serial.begin(9600)` تسمح بمراقبة القيم `LDR reading` و `LED brightness` لحظياً على الـ `Serial Monitor`.',
          'زمن التأخير `delay(200)` يبطئ الطباعة إلى `5` مرات في الثانية لسهولة قراءة الأرقام على الشاشة.'
        ],
        whyOthersWrong:
          'الاختيار (False — غلط) خاطئ لأن كل سطر وثابت في العبارة يطابق كود الشريحة `5` حرفياً.'
      }
    },
    {
      num: 26,
      type: 'tf',
      questionEn:
        'True or False: In the Smart Library Lighting project, the Hill Climbing algorithm seeks to MAXIMIZE cost(b) = b + PENALTY × max(0, TARGET − light).',
      options: {
        T: 'True (صح)',
        F: 'False (غلط)'
      },
      answer: 'F',
      hintAr: {
        questionExplain:
          'العبارة بتقول إن خوارزمية `Hill Climbing` في مشروع إضاءة المكتبة بتحاول **تعظيم** (`MAXIMIZE`) دالة التكلفة `cost(b)`.',
        conceptClue:
          'ارجع للسطر الأخير في جدول الشريحة `14`: مكتوب بين قوسين جنب كلمة `Objective` إيه؟ وهل منطقي إننا نزوّد التكلفة واستهلاك الطاقة وعقوبة نقص الإضاءة لأقصى حد؟',
        watchOut:
          'لا تنخدع بكلمة `Climbing` وحدها؛ فكّر في معنى كلمة `cost` (تكلفة الطاقة ونقص الإضاءة) وهل الهدف نكبّرها ولا نقللها!'
      },
      whyEn:
        'False — Slide 14 explicitly specifies Objective (minimize): cost(b) = b + PENALTY × max(0, TARGET − light), because lower cost means less energy waste and zero illumination shortfall.',
      explanationAr: {
        questionExplain:
          'السؤال بيختبر اتجاه التحسين (`minimize` vs `maximize`) في الشريحة `14`.',
        summary:
          'العبارة خاطئة (False — غلط): الهدف في مشروع الإضاءة الذكية هو **تصغير** (`minimize`) دالة التكلفة `cost(b)` وليس تعظيمها.',
        details: [
          'تعظيم `cost(b)` يعني زيادة هدر الطاقة (`b`) وزيادة نقص الإضاءة (`shortfall`)، وده عكس هدف المشروع تماماً.',
          'جدول الشريحة `14` ينص صراحة: `Objective (minimize): cost(b) = b + PENALTY × max(0, TARGET − light)`.'
        ],
        whyOthersWrong:
          'الاختيار (True — صح) خاطئ لأننا نقلل التكلفة والعقوبة والطاقة، ولا نعظمها.'
      }
    },
    {
      num: 27,
      type: 'tf',
      questionEn:
        'True or False: If the measured light exceeds TARGET (for example, light = 650 while TARGET = 600), the illumination shortfall term becomes negative and reduces cost(b) below b.',
      options: {
        T: 'True (صح)',
        F: 'False (غلط)'
      },
      answer: 'F',
      hintAr: {
        questionExplain:
          'العبارة بتقول إن لما الإضاءة المقاسة تزيد عن الهدف (`light > TARGET`)، حد نقص الإضاءة بيبقى سالب فبيطرح من `b` ويخلي `cost(b)` أصغر من `b`.',
        conceptClue:
          'بص على الدالة المستخدمة في الشرائح `14` و `15`: `int shortfall = max(0, TARGET - light);` — هل `max(0, ...)` ممكن ترجع رقم سالب أبداً؟',
        watchOut:
          'فكّر إيه اللي كان هيحصل لو العقوبة بقت سالبة: الخوارزمية كانت هتعلي `b` للآخر (`255`) عشان تكسب نقط سالبة أكتر وتهدر الطاقة!'
      },
      whyEn:
        'False — max(0, TARGET − light) clamps any excess light to a shortfall of 0, so the penalty never goes negative and cost(b) equals b (never less than b).',
      explanationAr: {
        questionExplain:
          'السؤال بيختبر فهمك العميق للدور الرياضي لدالة `max(0, TARGET − light)` في دالة التكلفة.',
        summary:
          'العبارة خاطئة (False — غلط): دالة `max(0, TARGET − light)` تمنع النقص من أن يصبح سالباً أبداً؛ فعندما يكون `light = 650 > 600` يصبح `shortfall = max(0, −50) = 0` وتساوي التكلفة `cost(b) = b` تماماً.',
        details: [
          'عدم السماح بعقوبة سالبة مهم جداً هندسياً؛ لأنه بمجرد الوصول لـ `TARGET = 600` يصبح الهدف الوحيد المتبقي هو تقليل `b` لتوفير الطاقة.',
          'بما أن `PENALTY = 10 > 0` و `shortfall ≥ 0`، فإن `cost(b) ≥ b` دائماً.'
        ],
        whyOthersWrong:
          'الاختيار (True — صح) خاطئ لأن دالة `max(0, ...)` تقطع أي قيمة سالبة وتحولها لصفر.'
      }
    },
    {
      num: 28,
      type: 'tf',
      questionEn:
        'True or False: In the Hill Climbing lighting code on Slide 15, the constants are TARGET = 600, STEP = 5, PENALTY = 10, the starting brightness is 128, and cost(int b) uses long sum = 0 to average 10 analogRead() samples.',
      options: {
        T: 'True (صح)',
        F: 'False (غلط)'
      },
      answer: 'T',
      hintAr: {
        questionExplain:
          'العبارة بتراجع كل الثوابت والمتغيرات الابتدائية في كود الشريحة `15`: `TARGET = 600`، و `STEP = 5`، و `PENALTY = 10`، والسطوع الابتدائي `128`، واستخدام `long sum = 0` لحساب متوسط `10` عينات.',
        conceptClue:
          'راجع كل رقم ونوع متغير في الشريحة `15` واحد واحد (`600`، `5`، `10`، `128`، `long sum`، `10` عينات) للتأكد من عدم وجود أي رقم متغيّر.',
        watchOut:
          'تأكد من كل قيمة على حدة — أحياناً سؤال الصح والغلط بيغيّر رقم واحد بس وسط خمس أرقام صح!'
      },
      whyEn:
        'True — Slide 15 defines TARGET = 600, STEP = 5, PENALTY = 10, int brightness = 128, and inside cost(int b) declares long sum = 0 to sum 10 analogRead(LDR_PIN) readings.',
      explanationAr: {
        questionExplain:
          'السؤال بيختبر حفظك الدقيق لإعدادات وتكوين الكود المعطى في الشريحة `15`.',
        summary:
          'العبارة صحيحة (True — صح): جميع الثوابت (`TARGET = 600`، `STEP = 5`، `PENALTY = 10`) وقيمة البداية (`brightness = 128`) ومتوسط الـ `10` عينات باستخدام `long sum = 0` مطابقة تماماً لكود الشريحة `15`.',
        details: [
          '`const int TARGET = 600;` يمثل مستوى الإضاءة المطلوب (`0–1023`).',
          '`const int STEP = 5;` يمثل خطوة البحث في `Hill Climbing` بوحدات `PWM`.',
          '`const int PENALTY = 10;` يمثل تكلفة كل وحدة نقص عن الإضاءة المستهدفة.',
          '`int brightness = 128;` يمثل الحل الابتدائي في منتصف مدى `0–255`، و `long sum = 0;` تجمع `10` قراءات لحساب المتوسط `sum / 10`.'
        ],
        whyOthersWrong:
          'الاختيار (False — غلط) خاطئ لأن كل ثابت ونوع متغير في العبارة منقول حرفياً من الشريحة `15`.'
      }
    }
  ]
});
