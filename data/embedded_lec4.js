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
  ],
  problems: [
    {
      id: "4.1",
      kind: "notebook",
      slideRef: "Slides 2–5",
      shortLabelAr: "مقسم الجهد للـ LDR و ADC و PWM وكود Slide 5",
      titleEn: "LDR Voltage Divider Circuit, Inverse Light–Resistance Behavior, 10-bit ADC & 8-bit PWM Conversion, and Slide 5 Arduino Sketch",
      titleAr: "تحليل دائرة مقسم الجهد لحساس الـ LDR والعلاقة العكسية مع الضوء وتحويلات ADC (10-bit) و PWM (8-bit) مع كود الأردوينو (Slide 5)",
      givenEn: "An Arduino Uno automatic-lighting circuit (Slides 2–5) uses a Light Dependent Resistor (LDR) with typical resistance R_{LDR} = 200 Ω – 10 kΩ in bright light and R_{LDR} = 100 kΩ – 10 MΩ in darkness. According to Slide 4's Connections table, one leg of the LDR connects to V_{in} = 5 V, the other leg connects to analog pin A0, and a fixed R_{2} = 10 kΩ resistor connects between A0 and GND. An LED has its anode (long leg) connected to PWM Pin 9 through a 220–330 Ω resistor and its cathode (short leg) connected to GND.",
      requiredEn: "1) Write the exact voltage-divider equation for V_{A0} matching Slide 4's wiring, plus the 10-bit ADC (0–1023) and 8-bit PWM (0–255) conversion equations. 2) Evaluate V_{A0}, analogRead(A0), reversed map() LED brightness, and PWM duty cycle across Slide 3's resistance range (R_{LDR} = 200 Ω, 1 kΩ, 10 kΩ, 100 kΩ, 10 MΩ) to prove why analog readings increase as light increases. 3) Verify the LED current through the 220–330 Ω resistor and present the complete Slide 5 Arduino sketch.",
      dataBlocks: [
        {
          type: "table",
          headers: ["Component (Slide 4)", "Arduino Uno Connection", "Polarity (Slides 10–11)"],
          rows: [
            ["LED anode (long leg)", "Pin 9 (PWM ~) through a 220–330 Ω resistor", "Polarized (+)"],
            ["LED cathode (short leg)", "GND", "Polarized (−)"],
            ["LDR (one leg)", "5V", "Non-polarized (either direction)"],
            ["LDR (other leg)", "A0 (analog input junction)", "Non-polarized (either direction)"],
            ["10 kΩ fixed resistor (R₂)", "Between A0 and GND", "Non-polarized (either direction)"]
          ]
        },
        {
          type: "table",
          headers: ["Lighting Condition (Slide 3)", "LDR Resistance R_LDR", "Current Through LDR", "Voltage V_A0 & analogRead(A0)"],
          rows: [
            ["LDR WITH LIGHT (Light Falling)", "LOW: 200 Ω – 10 kΩ", "Higher current flows", "Higher V_A0 → Higher ADC reading"],
            ["LDR WITHOUT LIGHT (No Light)", "HIGH: 100 kΩ – 10 MΩ", "Reduced current flow", "Lower V_A0 → Lower ADC reading"]
          ]
        }
      ],
      formulas: [
        {
          labelEn: "Voltage Divider Formula (Slide 4 Configuration: R₁ = R_LDR to 5V, R₂ = 10 kΩ to GND)",
          math: "V_out = V_A0 = V_in × R₂ / (R₁ + R₂) = 5 V × 10 kΩ / (R_LDR + 10 kΩ)",
          latex: "V_{\\text{out}} = V_{A0} = V_{\\text{in}} \\cdot \\frac{R_2}{R_1 + R_2} = 5\\,\\text{V} \\cdot \\frac{10\\,\\text{k}\\Omega}{R_{\\text{LDR}} + 10\\,\\text{k}\\Omega}",
          noteAr: "لأن `R_LDR` متصلة ناحية `5V` والمقاومة الثابتة `10 kΩ` ناحية `GND`، كلما زاد الضوء قلت `R_LDR` في المقام فارتفع الجهد `V_A0`."
        },
        {
          labelEn: "10-bit Arduino Uno ADC Conversion (analogRead range: 0–1023)",
          math: "analogRead(A0) = round((V_A0 / V_ref) × 1023) = round(1023 × R₂ / (R_LDR + R₂)),   2¹⁰ = 1024 levels",
          latex: "\\text{analogRead}(A0) = \\text{round}\\!\\left(\\frac{V_{A0}}{V_{\\text{ref}}} \\times 1023\\right) = \\text{round}\\!\\left(1023 \\cdot \\frac{10\\,\\text{k}\\Omega}{R_{\\text{LDR}} + 10\\,\\text{k}\\Omega}\\right), \\quad V_{\\text{ref}} = 5\\,\\text{V}",
          noteAr: "محول `ADC` في `Arduino Uno` دقته `10-bit` أي `2¹⁰ = 1024` مستوى رقمي من `0` (عند `0 V`) إلى `1023` (عند `5 V`)."
        },
        {
          labelEn: "8-bit PWM Output on Pin 9 (analogWrite range: 0–255) & Duty Cycle",
          math: "Duty Cycle (%) = (brightness / 255) × 100%,   V_avg = 5 V × (brightness / 255),   2⁸ = 256 levels",
          latex: "\\text{Duty Cycle} = \\frac{\\text{brightness}}{255} \\times 100\\%, \\qquad V_{\\text{avg}} = 5\\,\\text{V} \\cdot \\frac{\\text{brightness}}{255}, \\quad b \\in [0, 255]",
          noteAr: "رجل `Pin 9` تدعم `PWM` بدقة `8-bit` أي `2⁸ = 256` قيمة من `0` (`0%` مطفأ) إلى `255` (`100%` أقصى سطوع)."
        }
      ],
      examSteps: [
        {
          titleEn: "Step 1: Verify the Inverse Light–Resistance Effect on V_A0 (Slides 2–4)",
          textEn: "Since the LDR sits between 5V and A0 (R_{1} = R_{LDR}) and the 10 kΩ resistor sits between A0 and GND (R_{2} = 10 kΩ), brighter light lowers R_{LDR}, which shrinks the denominator (R_{LDR} + 10 kΩ) and pushes V_{A0} toward 5 V. In darkness, R_{LDR} rises sharply, pulling V_{A0} toward 0 V.",
          math: "Bright light: R_LDR ↓  ⇒  (R_LDR + 10 kΩ) ↓  ⇒  V_A0 ↑  ⇒  analogRead(A0) ↑",
          latex: "\\text{Light} \\uparrow \\;\\implies\\; R_{\\text{LDR}} \\downarrow \\;\\implies\\; V_{A0} = 5 \\cdot \\frac{10\\,\\text{k}\\Omega}{R_{\\text{LDR}} + 10\\,\\text{k}\\Omega} \\uparrow \\;\\implies\\; \\text{analogRead}(A0) \\uparrow",
          table: null,
          code: null
        },
        {
          titleEn: "Step 2: Compute V_A0 and analogRead(A0) at Key Slide 3 Resistance Points",
          textEn: "Evaluate the voltage divider and 10-bit ADC output at bright-light minimum (R_{LDR} = 200 Ω = 0.2 kΩ), moderate light (1 kΩ and 10 kΩ), darkness threshold (100 kΩ), and deep darkness (10 MΩ = 10,000 kΩ), then apply Slide 5's reversed map(lightLevel, 0, 1023, 255, 0).",
          math: "At 200 Ω: V_A0 = 5 × 10/10.2 = 4.902 V (ADC ≈ 1003)  |  At 10 kΩ: V_A0 = 2.500 V (ADC ≈ 512)  |  At 100 kΩ: V_A0 = 0.455 V (ADC = 93)",
          latex: "\\begin{aligned} R_{\\text{LDR}} = 200\\,\\Omega:\\; & V_{A0} = 5 \\cdot \\frac{10}{0.2 + 10} = 4.902\\,\\text{V},\\quad \\text{ADC} \\approx 1003 \\\\ R_{\\text{LDR}} = 10\\,\\text{k}\\Omega:\\; & V_{A0} = 5 \\cdot \\frac{10}{10 + 10} = 2.500\\,\\text{V},\\quad \\text{ADC} \\approx 512 \\\\ R_{\\text{LDR}} = 100\\,\\text{k}\\Omega:\\; & V_{A0} = 5 \\cdot \\frac{10}{100 + 10} = 0.455\\,\\text{V},\\quad \\text{ADC} = 93 \\end{aligned}",
          table: {
            type: "table",
            headers: ["Condition", "R_LDR", "V_A0 (V)", "analogRead(A0) (0–1023)", "Reversed map() PWM (0–255)", "PWM Duty Cycle"],
            rows: [
              ["Bright light (min)", "200 Ω (0.2 kΩ)", "4.902 V", "1003", "5 (very dim)", "2.0%"],
              ["Moderate-bright", "1 kΩ", "4.545 V", "930 (exact)", "24 (dim)", "9.4%"],
              ["Light / mid boundary", "10 kΩ", "2.500 V", "512", "128 (medium)", "50.2%"],
              ["Darkness (min)", "100 kΩ", "0.455 V", "93 (exact)", "232 (bright)", "91.0%"],
              ["Deep darkness (max)", "10 MΩ (10,000 kΩ)", "0.005 V", "1", "255 (max bright)", "100.0%"]
            ]
          },
          code: null
        },
        {
          titleEn: "Step 3: Check the LED Current-Limiting Resistor (220–330 Ω on Pin 9)",
          textEn: "For a standard red LED (forward drop V_{f} ≈ 2.0 V) driven by Arduino Pin 9 at V_{pin} = 5.0 V (when PWM is high), Ohm's law confirms safe LED current well below the 20 mA recommended pin rating.",
          math: "I_LED(220 Ω) = (5 − 2) / 220 = 13.64 mA,   I_LED(330 Ω) = (5 − 2) / 330 = 9.09 mA",
          latex: "I_{\\text{LED}} = \\frac{V_{\\text{pin}} - V_f}{R_{\\text{LED}}} \\implies I_{220\\,\\Omega} = \\frac{5 - 2}{220} \\approx 13.64\\,\\text{mA}, \\quad I_{330\\,\\Omega} = \\frac{5 - 2}{330} \\approx 9.09\\,\\text{mA}",
          table: null,
          code: null
        },
        {
          titleEn: "Step 4: Exact Slide 5 Arduino Sketch (ADC Read → Reversed map() → PWM Write)",
          textEn: "The sketch configures Pin 9 as OUTPUT, opens Serial at 9600 baud, reads the 10-bit voltage divider on A0, reverses 0–1023 to 255–0 so darker surroundings make the LED brighter, writes the 8-bit PWM value to Pin 9, prints both values, and waits 200 ms.",
          math: "setup(): pinMode(9, OUTPUT), Serial.begin(9600)  |  loop(): analogRead(A0) → map(..., 0, 1023, 255, 0) → analogWrite(9, brightness) → delay(200)",
          latex: null,
          table: null,
          code: "const int LDR_PIN = A0;\nconst int LED_PIN = 9;\n\nvoid setup() {\n  pinMode(LED_PIN, OUTPUT);\n  Serial.begin(9600);\n}\n\nvoid loop() {\n  int lightLevel = analogRead(LDR_PIN);\n\n  // Reverse the reading:\n  // Darker environment -> brighter LED\n  int brightness = map(lightLevel, 0, 1023, 255, 0);\n\n  analogWrite(LED_PIN, brightness);\n\n  Serial.print(\"LDR reading: \");\n  Serial.print(lightLevel);\n  Serial.print(\" | LED brightness: \");\n  Serial.println(brightness);\n\n  delay(200);\n}"
        }
      ],
      finalAnswerEn: "With LDR on 5V and 10 kΩ on GND: V_{A0} = 5 × 10 kΩ / (R_{LDR} + 10 kΩ). Bright light (200 Ω–10 kΩ) yields V_{A0} = 4.90–2.50 V (ADC 1003–512 → dim LED PWM 5–128); darkness (100 kΩ–10 MΩ) yields V_{A0} = 0.455–0.005 V (ADC 93–1 → bright LED PWM 232–255). Pin 9's 220–330 Ω resistor limits LED current to 9.1–13.6 mA.",
      finalAnswerLatex: "V_{A0} = 5\\,\\text{V} \\cdot \\frac{10\\,\\text{k}\\Omega}{R_{\\text{LDR}} + 10\\,\\text{k}\\Omega}, \\quad \\text{ADC} \\in [0, 1023], \\quad \\text{PWM} \\in [0, 255]",
      finalAnswerAr: "بوضع الـ `LDR` جهة `5V` والمقاومة `10 kΩ` جهة `GND` يزداد جهد `A0` وقراءة `analogRead()` (`0–1023`) كلما زاد الضوء (من `0.005 V` في الظلام الشديد إلى `4.902 V` في الضوء الساطع)، ثم تعكس دالة `map()` هذه القراءة إلى إشارة `PWM` (`0–255`) على `Pin 9` فتسطع الـ `LED` في الظلام وتخفت في النور.",
      explanationAr: {
        overview: "المثال ده بيجمع كل أساسيات الهاردوير والكود من الشرائح `2` إلى `5`: إزاي الأردوينو بيقيس الضوء رغم إنه بيقرأ **جهد** (`Voltage`) مش مقاومة، وإزاي بنحوّل قراءة الـ `ADC` (`10-bit`) إلى سطوع `LED` عبر `PWM` (`8-bit`).",
        steps: [
          "الخطوة 1: حساس الـ `LDR` لا يخرج جهداً بنفسه بل يغيّر مقاومته عكسياً مع الضوء (`200 Ω – 10 kΩ` في النور، و `100 kΩ – 10 MΩ` في الظلام). لذلك نوصله مع مقاومة ثابتة `10 kΩ` لتكوين مقسم جهد (`voltage divider`) يحول تغير المقاومة إلى تغير في الجهد `V_A0`.",
          "الخطوة 2: حسب جدول الشريحة `4`، الـ `LDR` بين `5V` و `A0`، والـ `10 kΩ` بين `A0` و `GND`. إذن المقاومة السفلية في البسط هي `10 kΩ`، ولما الضوء يزيد بتقل `R_LDR` في المقام فيرتفع `V_A0` وترتفع قراءة `analogRead(A0)`.",
          "الخطوة 3: لاحظ الجمال الرياضي لقيم `1 kΩ` و `100 kΩ`: لأن `1023 = 11 × 93`، عند `1 kΩ` يكون الكسر `10/11` فتطلع القراءة `930` بالضبط، وعند `100 kΩ` يكون الكسر `1/11` فتطلع `93` بالضبط!",
          "الخطوة 4: في كود الشريحة `5` نضبط `Pin 9` كـ `OUTPUT` فقط (لأن الأرجل التماثلية `A0` تكون `INPUT` تلقائياً)، ونفتح `Serial.begin(9600)` للعرض، ونعكس القراءة عبر `map(lightLevel, 0, 1023, 255, 0)` لكي تنوّر الـ `LED` في الظلام."
        ],
        examTip: "ثلاث نقط بتتكرر في الامتحان: (1) لا تعكس مدى `analogRead()` (`0–1023`، `10-bit`) مع مدى `analogWrite()` (`0–255`، `8-bit`). (2) تذكّر القطبية من الشرائح `10–11`: الـ `LED` مستقطبة (`anode` الرجل الطويلة على `Pin 9` عبر `220–330 Ω` و `cathode` القصيرة على `GND`)، بينما الـ `LDR` والمقاومة غير مستقطبتين تركبان بأي اتجاه. (3) انتبه لموضع الـ `LDR` في مقسم الجهد: لو الـ `LDR` ناحية `5V` القراءة تزيد مع النور؛ ولو ناحية `GND` القراءة تقل مع النور!"
      }
    },
    {
      id: "4.2",
      kind: "notebook",
      slideRef: "Slides 6–9",
      shortLabelAr: "معادلة map() وحساب lightLevel = 400",
      titleEn: "Arduino map() Linear Interpolation Formula, Reversed-Range Worked Example (lightLevel = 400), Integer Truncation Check & Boundary Table",
      titleAr: "معادلة دالة map() الخطية والمثال الحسابي لـ lightLevel = 400 مع فحص القسمة الصحيحة في الأردوينو وجدول التحقق للحدود",
      givenEn: "In the Arduino LDR–LED project (Slides 6–9), the sketch maps the 10-bit LDR reading lightLevel ∈ [0, 1023] to a reversed 8-bit LED PWM brightness ∈ [255, 0] using: int brightness = map(lightLevel, 0, 1023, 255, 0);. The general signature is map(value, fromLow, fromHigh, toLow, toHigh), and the slide worked example tests lightLevel = 400 alongside the boundary readings 0 and 1023.",
      requiredEn: "1) Write the general Arduino map() linear interpolation formula and derive the project's specialized reversed formula. 2) Compute brightness step-by-step for lightLevel = 400, comparing exact floating-point arithmetic against Arduino C integer truncation toward zero (proving why Slide 9 gives 156, not 155). 3) Verify the boundary cases (lightLevel = 0, 400, 512, 1023) and compare reversed map(..., 255, 0) against direct map(..., 0, 255) from Slide 6.",
      dataBlocks: [
        {
          type: "table",
          headers: ["Parameter # (Slide 7)", "Signature Name", "Project Value", "Exact Meaning in map(lightLevel, 0, 1023, 255, 0)"],
          rows: [
            ["Parameter 1", "value", "lightLevel (e.g., 400)", "The actual reading received from the LDR"],
            ["Parameter 2", "fromLow", "0", "The minimum input value we are using"],
            ["Parameter 3", "fromHigh", "1023", "The maximum input value from analogRead()"],
            ["Parameter 4", "toLow", "255", "The output value when the input is at its minimum (0)"],
            ["Parameter 5", "toHigh", "0", "The output value when the input is at its maximum (1023)"]
          ]
        }
      ],
      formulas: [
        {
          labelEn: "General Arduino map() Linear Interpolation Formula (WMath.cpp)",
          math: "map(x, fromLow, fromHigh, toLow, toHigh) = (x − fromLow) × (toHigh − toLow) / (fromHigh − fromLow) + toLow",
          latex: "\\text{map}(x,\\, \\text{fromLow},\\, \\text{fromHigh},\\, \\text{toLow},\\, \\text{toHigh}) = \\frac{(x - \\text{fromLow}) \\times (\\text{toHigh} - \\text{toLow})}{\\text{fromHigh} - \\text{fromLow}} + \\text{toLow}",
          noteAr: "دالة `map()` في الأردوينو تستخدم `long` (أعداد صحيحة) وتنفذ القسمة الصحيحة مع **الاقتطاع نحو الصفر** (`truncation toward zero`) بدون تقريب."
        },
        {
          labelEn: "Project Reversed Formula: map(lightLevel, 0, 1023, 255, 0) (Slides 8–9)",
          math: "brightness = 255 − (lightLevel × 255) / 1023",
          latex: "\\text{brightness} = \\frac{(\\text{lightLevel} - 0) \\times (0 - 255)}{1023 - 0} + 255 = 255 - \\frac{\\text{lightLevel} \\times 255}{1023}",
          noteAr: "لأن مدى الخرج معكوس (`toLow = 255` و `toHigh = 0`) يصبح الميل سالباً (`−255 / 1023`)، فكلما زادت قراءة الـ `LDR` قل سطوع الـ `LED`."
        },
        {
          labelEn: "Direct (Non-Reversed) Formula Comparison: map(lightLevel, 0, 1023, 0, 255) (Slide 6)",
          math: "brightness_direct = (lightLevel × 255) / 1023",
          latex: "\\text{brightness}_{\\text{direct}} = \\frac{(\\text{lightLevel} - 0) \\times (255 - 0)}{1023 - 0} + 0 = \\frac{\\text{lightLevel} \\times 255}{1023}",
          noteAr: "في الصيغة غير المعكوسة تزداد إضاءة الـ `LED` كلما زادت قراءة الـ `LDR` (علاقة طردية)."
        }
      ],
      examSteps: [
        {
          titleEn: "Step 1: Derive the Specialized Reversed Equation from the General map() Formula",
          textEn: "Substitute fromLow = 0, fromHigh = 1023, toLow = 255, and toHigh = 0 into Arduino's linear map() formula.",
          math: "brightness = (lightLevel − 0) × (0 − 255) / (1023 − 0) + 255 = 255 − (lightLevel × 255) / 1023",
          latex: "\\text{brightness} = \\frac{(\\text{lightLevel} - 0)(0 - 255)}{1023 - 0} + 255 = 255 + \\frac{-255 \\times \\text{lightLevel}}{1023} = 255 - \\frac{\\text{lightLevel} \\times 255}{1023}",
          table: null,
          code: null
        },
        {
          titleEn: "Step 2: Worked Calculation for lightLevel = 400 (Slide 9) + Integer Truncation Check",
          textEn: "Substitute lightLevel = 400. First compute the exact numerator 400 × 255 = 102,000, then divide by 1023. Notice the crucial difference between floating-point rounding and Arduino C integer division (truncation toward zero): in C/C++, −102000 / 1023 truncates to −99 (NOT −100), so 255 + (−99) = 156 — matching Slide 9's exact value!",
          math: "Floating-point: 255 − 102000/1023 = 255 − 99.7067 = 155.2933  |  Arduino C integer: 255 + (−102000 / 1023) = 255 − 99 = 156",
          latex: "\\begin{aligned} \\text{Exact real value:} \\quad & 255 - \\frac{400 \\times 255}{1023} = 255 - \\frac{102000}{1023} = 255 - 99.7067\\dots = 155.2933\\dots \\\\ \\text{Arduino C } (\\texttt{long}) \\text{ / Slide 9:} \\quad & 255 + \\text{trunc}\\!\\left(\\frac{-102000}{1023}\\right) = 255 - 99 = 156 \\end{aligned}",
          table: null,
          code: null
        },
        {
          titleEn: "Step 3: Verify the Slide 8 Boundary Endpoints (lightLevel = 0 and lightLevel = 1023)",
          textEn: "Confirm that minimum LDR reading (darkness) produces full LED brightness (255) and maximum LDR reading (bright light) turns the LED completely off (0).",
          math: "At lightLevel = 0: brightness = 255 − 0(255)/1023 = 255  |  At lightLevel = 1023: brightness = 255 − 1023(255)/1023 = 255 − 255 = 0",
          latex: "\\begin{aligned} \\text{lightLevel} = 0:\\quad & \\text{brightness} = 255 - \\frac{0 \\times 255}{1023} = 255 - 0 = 255 \\\\ \\text{lightLevel} = 1023:\\quad & \\text{brightness} = 255 - \\frac{1023 \\times 255}{1023} = 255 - 255 = 0 \\end{aligned}",
          table: null,
          code: null
        },
        {
          titleEn: "Step 4: Complete Verification Table (lightLevel = 0, 400, 512, 1023) — Reversed vs. Direct map()",
          textEn: "Compare exact real values, Arduino C integer outputs for reversed map(x, 0, 1023, 255, 0), and direct map(x, 0, 1023, 0, 255). Notice that for any non-exact division like x = 400 or x = 512, reversed + direct = 255 (e.g., 156 + 99 = 255 and 128 + 127 = 255).",
          math: "Check x = 512: 512 × 255 = 130560; 130560 / 1023 = 127.6246 → trunc 127 ⇒ Reversed = 255 − 127 = 128, Direct = 127",
          latex: "\\text{For } x = 512:\\quad \\frac{512 \\times 255}{1023} = \\frac{130560}{1023} \\approx 127.6246 \\xrightarrow{\\text{trunc}} 127 \\implies \\text{brightness} = 255 - 127 = 128",
          table: {
            type: "table",
            headers: ["lightLevel (x)", "x × 255", "(x × 255) / 1023 (Float)", "Truncated Quotient", "Reversed Float", "Reversed Arduino map(..., 255, 0)", "Direct Arduino map(..., 0, 255)", "Reversed PWM Duty"],
            rows: [
              ["0 (Min / Dark)", "0", "0.0000", "0", "255.0000", "255 (Max LED)", "0 (LED Off)", "100.0%"],
              ["400 (Slide 9)", "102,000", "99.7067", "99", "155.2933", "156", "99", "61.2%"],
              ["512 (Midpoint)", "130,560", "127.6246", "127", "127.3754", "128", "127", "50.2%"],
              ["1023 (Max / Bright)", "260,865", "255.0000", "255", "0.0000", "0 (LED Off)", "255 (Max LED)", "0.0%"]
            ]
          },
          code: null
        }
      ],
      finalAnswerEn: "For lightLevel = 400: brightness = 255 − (400 × 255) / 1023 = 255 − 99 = 156 (Arduino C integer map() & Slide 9 exact answer; floating-point value is 155.29). Boundary checks: 0 → 255, 400 → 156, 512 → 128, 1023 → 0.",
      finalAnswerLatex: "\\text{map}(400,\\, 0,\\, 1023,\\, 255,\\, 0) = 255 - \\left\\lfloor\\frac{102000}{1023}\\right\\rfloor = 255 - 99 = 156 \\quad (\\text{real: } 155.29)",
      finalAnswerAr: "عند `lightLevel = 400` تكون قيمة السطوع الناتجة من `map(400, 0, 1023, 255, 0)` هي **`156`** (لأن القسمة الصحيحة في الأردوينو تقتطع `99.7067` إلى `99` ثم `255 − 99 = 156`، تماماً كما في الشريحة `9`)، وقيم التحقق هي: `0 ← 255`، و `400 ← 156`، و `512 ← 128`، و `1023 ← 0`.",
      explanationAr: {
        overview: "المسألة دي هي المسألة الحسابية الصريحة في الشرائح `6` إلى `9`، وبتشرح إزاي دالة `map()` بتحول أي رقم من مدى (`0–1023`) إلى مدى معكوس (`255–0`) باستخدام معادلة خط مستقيم، وليه الناتج في الشريحة `9` طلع `156` بالضبط مش `155`.",
        steps: [
          "الخطوة 1: احفظ ترتيب المعاملات الخمسة في `map(value, fromLow, fromHigh, toLow, toHigh)`. المعامل الرابع `toLow = 255` هو الخرج المقابل لأقل مدخل (`0`)، والمعامل الخامس `toHigh = 0` هو الخرج المقابل لأكبر مدخل (`1023`) — وده اللي بيعكس العلاقة بدون أي خطأ برمجي.",
          "الخطوة 2: عوض في القانون العام `(x − fromLow)(toHigh − toLow) / (fromHigh − fromLow) + toLow`؛ فتتبسط المعادلة مباشرة إلى `brightness = 255 − (lightLevel × 255) / 1023`.",
          "الخطوة 3: عند `lightLevel = 400` نحسب البسط `400 × 255 = 102000` ثم نقسمه على `1023` فيطلع `99.7067`. لأن دالة `map()` في لغة C للأردوينو تعمل بـ `long` (أعداد صحيحة)، فهي **تحذف الكسر العشري** نحو الصفر (`-102000 / 1023 = -99`) دون تقريب، وبالتالي `255 − 99 = 156` — وهذا يطابق الشريحة `9` بالحرف!",
          "الخطوة 4: قارن في الجدول بين السطرين في الشريحة `6`: الصيغة العادية `map(..., 0, 255)` تعطي `99` عند `400`، بينما المعكوسة `map(..., 255, 0)` تعطي `156` عند `400` (ومجموعهما دائماً `255`)."
        ],
        examTip: "فخّان مشهوران في الامتحان: (1) أوعى تنسى تطرح `99` من `255` وتكتب `99` كإجابة نهائية — الـ `99` دي ناتج الكسر أو الـ `map()` غير المعكوسة! (2) لو حسبتها بالآلة الحاسبة وطلعت `155.29`، افتكر إن الشريحة `9` وكود الأردوينو يقتطعون الكسر في `(400 × 255) / 1023` إلى `99` أولاً فتكون الإجابة الصحيحة `156`."
      }
    },
    {
      id: "4.3",
      kind: "notebook",
      slideRef: "Slides 12–15",
      shortLabelAr: "صياغة Hill Climbing و cost(b) وكود setup/loop",
      titleEn: "Smart University Library Lighting — Hill Climbing Formulation, cost(b) Objective Evaluations & Slide 15 setup()/loop() Implementation",
      titleAr: "مشروع الإضاءة الذكية بالمكتبة — صياغة مسألة Hill Climbing وحساب دالة التكلفة cost(b) وكتابة دالتي setup() و loop() المطلوبتين في Slide 15",
      givenEn: "In the Smart University Library Lighting project (Slides 12–15), an Arduino Uno adjusts LED brightness b ∈ [0, 255] via Hill Climbing so students have sufficient reading illumination (TARGET = 600 on the 0–1023 scale) while minimizing energy consumption. Slide 15 fixes LDR_PIN = A0, LED_PIN = 9, TARGET = 600, STEP = 5, PENALTY = 10, initial brightness = 128, and provides cost(int b) which applies b, waits delay(60), averages 10 analogRead(LDR_PIN) readings using long sum = 0, computes light = 1023 − (sum / 10), and returns b + PENALTY * max(0, TARGET − light).",
      requiredEn: "1) Present Slide 14's complete Hill Climbing formulation table and explain the two terms of cost(b) and the measurement formula light = 1023 − analogRead(A0). 2) Evaluate cost(b) across all three operating cases: (a) under-lit (b = 128, sum/10 = 443), (b) exact target (b = 138, sum/10 = 423), and (c) over-lit (b = 150, sum/10 = 383). 3) Write the complete Arduino setup() and loop() methods requested in Slide 15's orange box.",
      dataBlocks: [
        {
          type: "table",
          headers: ["Hill Climbing Element (Slide 14)", "Exact Definition"],
          rows: [
            ["State", "LED brightness b (0–255 PWM); initial solution brightness = 128"],
            ["Neighbors", "b + STEP and b − STEP  (with STEP = 5, clamped to [0, 255])"],
            ["Measurement", "light = 1023 − analogRead(A0)  (Slide 15 averages 10 samples: 1023 − sum / 10)"],
            ["Objective (minimize)", "cost(b) = b + PENALTY × max(0, TARGET − light)  (TARGET = 600, PENALTY = 10)"]
          ]
        },
        {
          type: "code",
          content: "// Exact given code from Slide 15\nconst int LDR_PIN = A0;\nconst int LED_PIN = 9;\n\nconst int TARGET = 600;     // required light level (0-1023), calibrate for your LDR\nconst int STEP   = 5;       // hill-climbing step size (PWM units)\nconst int PENALTY = 10;     // cost per unit of light shortfall\n\nint brightness = 128;       // starting solution\n\n// Apply brightness b, let the sensor settle, and return its cost\nint cost(int b) {\n  analogWrite(LED_PIN, b);\n  delay(60);                // settle time\n\n  long sum = 0;\n  for (int i = 0; i < 10; i++) sum += analogRead(LDR_PIN);\n  int light = 1023 - (sum / 10);       // higher = brighter\n\n  int shortfall = max(0, TARGET - light);\n  return b + PENALTY * shortfall;      // energy + illumination penalty\n}"
        }
      ],
      formulas: [
        {
          labelEn: "Objective Function to MINIMIZE (Slide 14)",
          math: "cost(b) = b [energy] + PENALTY × max(0, TARGET − light(b)) [illumination shortfall]",
          latex: "\\min_{b \\in [0, 255]} \\; \\text{cost}(b) = \\underbrace{b}_{\\text{energy}} + \\underbrace{\\text{PENALTY} \\times \\max\\!\\big(0,\\; \\text{TARGET} - \\text{light}(b)\\big)}_{\\text{illumination shortfall penalty}}",
          noteAr: "الهدف هو **التصغير** (`minimize`): الحد الأول `b` يمثل استهلاك الطاقة، والحد الثاني يعاقب أي نقص عن `TARGET = 600` بوزن `PENALTY = 10`، بينما تختفي العقوبة (`0`) فور وصول الضوء إلى `600` أو أكثر."
        },
        {
          labelEn: "Averaged Light Measurement & Valid Clamped Neighbors (Slides 14–15)",
          math: "light = 1023 − (sum / 10),   Neighbors(b) = { max(0, b − STEP),  min(255, b + STEP) }",
          latex: "\\text{light} = 1023 - \\left\\lfloor\\frac{1}{10}\\sum_{i=0}^{9} \\text{analogRead}(A0)_i\\right\\rfloor, \\qquad N(b) = \\big\\{\\max(0,\\, b - 5),\\; \\min(255,\\, b + 5)\\big\\}",
          noteAr: "نستخدم `long sum = 0` لجمع `10` قراءات (أقصى مجموع `10230`) لتقليل الضوضاء بعد `delay(60)` (زمن استقرار الـ `LDR`)، ثم نطرح المتوسط من `1023` لتصبح القيمة الأعلى معناها إضاءة أشد في توصيلة اللوحة بالشريحة `13`."
        }
      ],
      examSteps: [
        {
          titleEn: "Step 1: Evaluate cost(b) in Case (a) — Under-Lit (b = 128, averaged ADC sum/10 = 443)",
          textEn: "Compute light from the 10-sample average, find the positive shortfall below TARGET = 600, multiply by PENALTY = 10, and add energy cost b = 128.",
          math: "light = 1023 − 443 = 580;  shortfall = max(0, 600 − 580) = 20;  cost(128) = 128 + 10 × 20 = 328",
          latex: "\\begin{aligned} \\text{light} &= 1023 - 443 = 580 < 600 \\\\ \\text{shortfall} &= \\max(0,\\, 600 - 580) = 20 \\\\ \\text{cost}(128) &= 128 + 10 \\times 20 = 128 + 200 = 328 \\end{aligned}",
          table: null,
          code: null
        },
        {
          titleEn: "Step 2: Evaluate cost(b) in Cases (b) Exact Target & (c) Over-Lit (Clamping by max(0, ...))",
          textEn: "Verify that once light ≥ TARGET, max(0, TARGET − light) clamps any negative difference to 0, so cost(b) equals b alone (never negative penalty!). This forces Hill Climbing to lower b when excess light is present.",
          math: "Case (b) b = 138, sum/10 = 423 ⇒ light = 600, shortfall = 0, cost(138) = 138  |  Case (c) b = 150, sum/10 = 383 ⇒ light = 640, shortfall = max(0, −40) = 0, cost(150) = 150",
          latex: "\\begin{aligned} \\text{(b) } b = 138,\\; \\tfrac{\\text{sum}}{10} = 423:\\; & \\text{light} = 600 \\implies \\text{shortfall} = \\max(0,\\, 0) = 0 \\implies \\text{cost}(138) = 138 \\\\ \\text{(c) } b = 150,\\; \\tfrac{\\text{sum}}{10} = 383:\\; & \\text{light} = 640 \\implies \\text{shortfall} = \\max(0,\\, -40) = 0 \\implies \\text{cost}(150) = 150 \\end{aligned}",
          table: {
            type: "table",
            headers: ["Case", "Brightness b", "sum / 10", "light = 1023 − sum/10", "TARGET − light", "shortfall = max(0, ...)", "Penalty (10 × sf)", "cost(b) = b + Penalty"],
            rows: [
              ["(a) Under-lit", "128", "443", "580", "+20", "20", "200", "328"],
              ["(b) Exact Target", "138", "423", "600", "0", "0", "0", "138 (Optimal)"],
              ["(c) Over-lit", "150", "383", "640", "−40", "0 (clamped)", "0", "150 (Energy wasted)"]
            ]
          },
          code: null
        },
        {
          titleEn: "Step 3: Identify Starting Neighbors & Hardware Timing Budget",
          textEn: "From initial brightness b = 128 with STEP = 5, the two candidate neighbors are b − STEP = 123 and b + STEP = 133. Evaluating the current state plus both neighbors calls cost() 3 times per loop iteration, taking 3 × 60 ms = 180 ms of sensor settle time.",
          math: "Initial neighbors of 128: {123, 133}  |  Settle time per iteration = 3 × 60 ms = 180 ms",
          latex: "b_0 = 128 \\implies \\{b_0 - 5,\\; b_0 + 5\\} = \\{123,\\; 133\\}, \\qquad T_{\\text{settle/iter}} = 3 \\times 60\\,\\text{ms} = 180\\,\\text{ms}",
          table: null,
          code: null
        },
        {
          titleEn: "Step 4: Complete Model Solution for Slide 15 Prompt — setup() and loop() Methods",
          textEn: "Implement setup() to configure LED_PIN as OUTPUT and initialize Serial, and loop() to clamp neighbors to [0, 255], evaluate cost(brightness), cost(up), and cost(down), move to the strictly lowest-cost candidate, and re-apply analogWrite(LED_PIN, brightness) so the LED stays on the winning brightness instead of the last probed neighbor.",
          math: "Choose b* = argmin_{c ∈ {b, up, down}} cost(c), then restore analogWrite(LED_PIN, b*)",
          latex: "b_{\\text{next}} = \\arg\\min_{c \\in \\{b,\\; \\min(255,\\, b+5),\\; \\max(0,\\, b-5)\\}} \\text{cost}(c)",
          table: null,
          code: "void setup() {\n  pinMode(LED_PIN, OUTPUT);\n  Serial.begin(9600);\n  analogWrite(LED_PIN, brightness);    // apply starting solution (128)\n}\n\nvoid loop() {\n  // 1. Compute valid neighbors within [0, 255]\n  int up   = min(255, brightness + STEP);\n  int down = max(0, brightness - STEP);\n\n  // 2. Evaluate current state and both neighbors\n  int currentCost = cost(brightness);\n  int upCost      = cost(up);\n  int downCost    = cost(down);\n\n  // 3. Select candidate with minimum cost\n  int bestBrightness = brightness;\n  int bestCost       = currentCost;\n\n  if (upCost < bestCost) {\n    bestCost       = upCost;\n    bestBrightness = up;\n  }\n  if (downCost < bestCost) {\n    bestCost       = downCost;\n    bestBrightness = down;\n  }\n\n  brightness = bestBrightness;\n\n  // 4. Re-apply winning brightness (last cost() call left LED at 'down')\n  analogWrite(LED_PIN, brightness);\n\n  Serial.print(\"Brightness: \");\n  Serial.print(brightness);\n  Serial.print(\" | Cost: \");\n  Serial.println(bestCost);\n\n  delay(200);\n}"
        }
      ],
      finalAnswerEn: "cost(128) = 328 (under-lit, light = 580), cost(138) = 138 (exact target, light = 600), and cost(150) = 150 (over-lit, light = 640, shortfall clamped to 0). The Slide 15 setup()/loop() evaluates current, min(255, b+5), and max(0, b−5), moves to the minimum-cost state, and re-applies analogWrite(LED_PIN, brightness).",
      finalAnswerLatex: "\\text{cost}(128) = 328, \\quad \\text{cost}(138) = 138, \\quad \\text{cost}(150) = 150, \\quad b_{\\text{next}} = \\arg\\min_{c \\in \\{b,\\, b\\pm 5\\}} \\text{cost}(c)",
      finalAnswerAr: "قيم دالة التكلفة هي: `cost(128) = 328` (نقص `20` بعقوبة `200`)، و `cost(138) = 138` (تحقق الهدف بدون عقوبة)، و `cost(150) = 150` (دالة `max` تثبت النقص عند `0` فتبقى تكلفة الطاقة فقط)، وتقوم دالتا `setup()` و `loop()` باختبار الحالة الحالية والجارين `b ± 5` داخل `[0, 255]` والانتقال لأقل تكلفة ثم تثبيت الخرج بـ `analogWrite()`.",
      explanationAr: {
        overview: "الشرائح `12` إلى `15` تحول دائرة الـ `LDR` البسيطة إلى مشروع ذكاء اصطناعي حقيقي (`Hill Climbing`) لإضاءة مكتبة جامعة: نريد تحقيق إضاءة كافية للقراءة (`TARGET = 600`) بأقل استهلاك ممكن للطاقة (`b`). والشريحة `15` تطلب صراحةً كتابة `setup()` و `loop()` بناءً على دالة `cost(int b)` المعطاة.",
        steps: [
          "الخطوة 1: افهم لماذا `cost(b)` تجمع بين حدين: لو كانت الدالة `b` فقط لأطفأت الخوارزمية الـ `LED` تماماً (`b = 0`)؛ ولو لم تضم `b` لرفعت الـ `LED` إلى `255` وأهدرت الطاقة! الجمع بين `b` و `10 × max(0, 600 − light)` يجعل أي نقص في الإضاءة مكلفاً جداً (`10` أضعاف)، وبمجرد الوصول لـ `600` يصبح تقليل `b` هو المسيطر.",
          "الخطوة 2: لاحظ لماذا كتبت الشرائح `14–15` المعادلة `light = 1023 − (sum / 10)`: في صورة التوصيل على الـ `Breadboard` في الشريحة `13` تكون المقاومة `10 kΩ` جهة `5V` والـ `LDR` جهة `GND`، فيقل الجهد على `A0` كلما زاد الضوء، وبالتالي طرح المتوسط من `1023` يعيد توحيد المعنى بحيث **القيمة الأعلى = إضاءة أشد** (`higher = brighter`).",
          "الخطوة 3: في حالة `light = 640 > 600` يعطي القوس `600 − 640 = −40`، فتقطعه دالة `max(0, −40)` إلى `0` لكي لا تصبح العقوبة سالبة أبداً، وتبقى التكلفة `150` أكبر من `138` فتتحرك الخوارزمية لتقليل السطوع وتوفير الطاقة.",
          "الخطوة 4: في كود `loop()` يجب الانتباه لتفصيلتين عمليتين: (أ) حماية الحدود عبر `min(255, brightness + STEP)` و `max(0, brightness - STEP)` حتى لا يخرج `PWM` عن `[0, 255]`، و (ب) استدعاء `analogWrite(LED_PIN, brightness)` في نهاية الدورة لأن آخر استدعاء لدالة `cost(down)` يكون قد غيّر سطوع الـ `LED` فعلياً إلى `down`!"
        ],
        examTip: "تذكّر `4` أسئلة مضمونة من الشرائح `14–15`: (1) الخوارزمية تقوم بـ **minimize** لدالة `cost(b)` وليس maximize. (2) وظيفة `delay(60)` هي `60 ms` زمن استقرار (`settle time`) للحساس وليست `60` ثانية. (3) وظيفة `for (i = 0..9)` و `long sum = 0` هي حساب متوسط `10` قراءات لتقليل ضوضاء الحساس (`noise`). (4) في `loop()` لا تنسَ `analogWrite(LED_PIN, brightness)` بعد اختيار أفضل جار!"
      }
    },
    {
      id: "4.4",
      kind: "notebook",
      slideRef: "Slides 13–15",
      shortLabelAr: "تتبع رقمي خطوة بخطوة لـ Hill Climbing",
      titleEn: "Hill Climbing Multi-Iteration Execution Trace: Evening Ramp-Up to TARGET = 600, Optimum Convergence & Daytime Energy-Saving Descent",
      titleAr: "تتبع تنفيذي رقمي كامل لخوارزمية Hill Climbing خطوة بخطوة: الصعود مساءً نحو TARGET = 600 والوصول للاستقرار ثم الهبوط نهاراً لتوفير الطاقة",
      givenEn: "Trace the Slide 15 Arduino Hill Climbing controller (TARGET = 600, STEP = 5, PENALTY = 10, initial brightness b_{0} = 128, light = 1023 − (sum / 10), cost(b) = b + 10 × max(0, 600 − light)) across two Slide 13 library scenarios where each PWM unit adds 3 light units: Scenario A (Evening, ambient light L_{amb} = 196 ⇒ light(b) = 196 + 3b, matching sum/10 = 458, 443, 428 at b = 123, 128, 133); Scenario B (Daytime sunlight increases to L_{amb} = 241 ⇒ light(b) = 241 + 3b starting from the converged evening state).",
      requiredEn: "1) Trace Scenario A iteration-by-iteration from b = 128 until Hill Climbing converges, listing sum/10, light, shortfall, cost(b), and the move decision at every step. 2) Compute the PWM energy saved at the converged state compared to constant maximum brightness (255). 3) Trace Scenario B when natural sunlight rises to L_{amb} = 241, showing how Hill Climbing automatically steps DOWN to save energy and stops right before illumination drops below TARGET = 600.",
      dataBlocks: [
        {
          type: "table",
          headers: ["Controller Parameter (Slide 15)", "Value", "Scenario Sensor Model"],
          rows: [
            ["Initial brightness b₀", "128 (PWM)", "Scenario A (Evening): light(b) = 196 + 3b"],
            ["TARGET / STEP / PENALTY", "600 / 5 / 10", "Scenario B (Daytime): light(b) = 241 + 3b"],
            ["ADC average relation", "sum / 10 = 1023 − light(b)", "Stop condition: cost(b) ≤ cost(b − 5) and cost(b) ≤ cost(b + 5)"]
          ]
        }
      ],
      formulas: [
        {
          labelEn: "Iteration Update Rule & Convergence Condition (Slides 14–15)",
          math: "b_{t+1} = argmin_{c ∈ {b_t − 5, b_t, b_t + 5}} cost(c);   Converged when cost(b_t) ≤ cost(b_t − 5) AND cost(b_t) ≤ cost(b_t + 5)",
          latex: "b_{t+1} = \\arg\\min_{c \\in \\{b_t - 5,\\; b_t,\\; b_t + 5\\}} \\text{cost}(c), \\qquad \\text{Converged} \\iff \\text{cost}(b_t) \\le \\min\\!\\big(\\text{cost}(b_t - 5),\\; \\text{cost}(b_t + 5)\\big)",
          noteAr: "في كل دورة `loop()` تختبر الخوارزمية `3` حالات (`b − 5`، `b`، `b + 5`) وتتحرك فوراً للحالة صاحبة أقل تكلفة، وتستقر عندما لا يوجد جار أفضل."
        },
        {
          labelEn: "Relative Energy Savings vs. Constant Maximum Brightness (Slide 12)",
          math: "Energy Savings (%) = ((255 − b*) / 255) × 100%",
          latex: "\\text{Energy Savings} = \\frac{255 - b^*}{255} \\times 100\\%",
          noteAr: "يقارن الشريحة `12` بين التشغيل الدائم بأقصى سطوع (`255`) وبين السطوع الأمثل `b*` الذي تجده خوارزمية `Hill Climbing`."
        }
      ],
      examSteps: [
        {
          titleEn: "Step 1: Scenario A (Evening) — Iteration 1 from Starting State b = 128",
          textEn: "Evaluate current b = 128 and its two neighbors b − 5 = 123 and b + 5 = 133. Because all three are below TARGET = 600, each +5 PWM step increases light by +15, cutting penalty by −150 while adding only +5 energy (net −145 cost reduction!).",
          math: "cost(123) = 473,  cost(128) = 328,  cost(133) = 183  ⇒  Min is 183 → Move UP to b = 133",
          latex: "\\begin{aligned} b = 123:\\; & \\text{light} = 565,\\; \\text{sf} = 35 \\implies \\text{cost}(123) = 123 + 10(35) = 473 \\\\ b = 128:\\; & \\text{light} = 580,\\; \\text{sf} = 20 \\implies \\text{cost}(128) = 128 + 10(20) = 328 \\\\ b = 133:\\; & \\text{light} = 595,\\; \\text{sf} = 5  \\implies \\text{cost}(133) = 133 + 10(5)  = 183 \\;\\text{(min)} \\end{aligned}",
          table: null,
          code: null
        },
        {
          titleEn: "Step 2: Scenario A (Evening) — Iterations 2 & 3 Until Convergence at b* = 138",
          textEn: "From b = 133, Iteration 2 tests {128, 133, 138} and moves to b = 138 (light = 610 ≥ 600 ⇒ shortfall = 0, cost = 138). Iteration 3 tests {133, 138, 143}: stepping down to 133 re-incurs a +50 penalty (cost = 183), while stepping up to 143 wastes +5 energy with zero penalty benefit (cost = 143). Thus Hill Climbing converges and stays at b* = 138!",
          math: "Iter 2: cost(138) = 138 < 183 < 328 → Move to 138  |  Iter 3: cost(133)=183, cost(138)=138, cost(143)=143 → Converged at b* = 138",
          latex: "\\text{Iter 3 at } b = 138:\\quad \\text{cost}(133) = 183,\\quad \\text{cost}(138) = 138,\\quad \\text{cost}(143) = 143 \\implies \\text{Stay at } b^* = 138",
          table: {
            type: "table",
            headers: ["Iter (Evening)", "Current b", "Evaluated Candidates: (b, sum/10, light, sf, cost)", "Chosen b", "Status"],
            rows: [
              ["Iter 1", "128", "123: (458, 565, 35, 473) | 128: (443, 580, 20, 328) | 133: (428, 595, 5, 183)", "b = 133", "Step UP (+5)"],
              ["Iter 2", "133", "128: (443, 580, 20, 328) | 133: (428, 595, 5, 183) | 138: (413, 610, 0, 138)", "b = 138", "Step UP (+5)"],
              ["Iter 3", "138", "133: (428, 595, 5, 183) | 138: (413, 610, 0, 138) | 143: (398, 625, 0, 143)", "b = 138", "Converged (Optimum)"]
            ]
          },
          code: null
        },
        {
          titleEn: "Step 3: Energy Savings & Step-Size Discretization Check at b* = 138",
          textEn: "Compute the PWM energy saved versus running at maximum brightness (255). Also note that exact light = 600 occurs at continuous b = (600 − 196)/3 = 134.67, so b* = 138 is the best reachable point on the STEP = 5 grid starting from 128.",
          math: "Energy Savings = (255 − 138) / 255 × 100% = 117 / 255 × 100% = 45.88%",
          latex: "\\text{Energy Savings} = \\frac{255 - 138}{255} \\times 100\\% = \\frac{117}{255} \\times 100\\% \\approx 45.88\\%",
          table: null,
          code: null
        },
        {
          titleEn: "Step 4: Scenario B (Daytime Sunlight Increases to L_amb = 241) — Automatic Energy-Saving Descent",
          textEn: "When natural light increases by +45 units, the controller (currently at b = 138) sees light = 655 > 600 with zero penalty. Because cost(b) = b whenever shortfall = 0, Hill Climbing steps DOWN by −5 each iteration (138 → 133 → 128 → 123) until Iteration 7, where b = 118 drops to light = 595 (cost = 118 + 50 = 168 > 123), locking the LED at the new daytime optimum b* = 123 (51.76% energy saved vs. 255)!",
          math: "138 (cost 138) → 133 (cost 133) → 128 (cost 128) → 123 (cost 123; neighbors: 118 has cost 168, 128 has cost 128) ⇒ Converged at b* = 123",
          latex: "\\text{Daytime Descent: } 138 \\xrightarrow{-5} 133 \\xrightarrow{-5} 128 \\xrightarrow{-5} 123 \\quad \\big(\\text{cost}(118)=168,\\; \\text{cost}(123)=123,\\; \\text{cost}(128)=128\\big)",
          table: {
            type: "table",
            headers: ["Iter (Daytime)", "Current b", "Down (b − 5): light / cost", "Current b: light / cost", "Up (b + 5): light / cost", "Decision"],
            rows: [
              ["Iter 4", "138", "133: 640 / 133", "138: 655 / 138", "143: 670 / 143", "Step DOWN → 133"],
              ["Iter 5", "133", "128: 625 / 128", "133: 640 / 133", "138: 655 / 138", "Step DOWN → 128"],
              ["Iter 6", "128", "123: 610 / 123", "128: 625 / 128", "133: 640 / 133", "Step DOWN → 123"],
              ["Iter 7", "123", "118: 595 / 168 (sf=5)", "123: 610 / 123 (min)", "128: 625 / 128", "Converged at b* = 123"]
            ]
          },
          code: null
        }
      ],
      finalAnswerEn: "Evening (L_{amb} = 196): Hill Climbing climbs 128 → 133 → 138 and converges at b* = 138 (light = 610, cost = 138, saving 45.88% PWM energy vs. 255). Daytime (L_{amb} = 241): it automatically descends 138 → 133 → 128 → 123 and converges at b* = 123 (light = 610, cost = 123, saving 51.76% vs. 255).",
      finalAnswerLatex: "\\text{Evening: } 128 \\to 133 \\to 138 \\;(\\text{cost}=138,\\; 45.88\\%\\text{ saved}) \\qquad \\text{Daytime: } 138 \\to 133 \\to 128 \\to 123 \\;(\\text{cost}=123,\\; 51.76\\%\\text{ saved})",
      finalAnswerAr: "في سيناريو المساء تصعد الخوارزمية من `128 ← 133 ← 138` وتستقر عند `b* = 138` (`light = 610`، `cost = 138`، بتوفير طاقة `45.88%` مقارنة بـ `255`)؛ وعند زيادة ضوء الشمس نهاراً تهبط تلقائياً `138 ← 133 ← 128 ← 123` وتستقر عند `b* = 123` (`cost = 123`) دون السماح للإضاءة بالنزول تحت `600`.",
      explanationAr: {
        overview: "المثال ده بيخلّيك تشوف خوارزمية `Hill Climbing` في الشرائح `13–15` وهي شغالة فعلياً رقم برقم: إزاي بتصعد بالليل عشان تلغي عقوبة نقص الإضاءة، وإزاي بتعرف إمتى توقف، وإزاي بتهبط لوحدها بالنهار عشان توفر كهرباء بمجرد ما الشمس تطلع.",
        steps: [
          "الخطوة 1: في الدورة الأولى (`b = 128`) كانت القراءة `light = 580` أقل من `600` بـ `20` وحدة، فالتكلفة مرتفعة (`328`). عند اختبار الجار الأعلى `133` ارتفع الضوء إلى `595` فهبطت العقوبة من `200` إلى `50` وأصبحت التكلفة `183`، فاختارت الخوارزمية الصعود إلى `133`.",
          "الخطوة 2: في الدورة الثانية (`b = 133`) اختبرت الخوارزمية `138` فوصل الضوء إلى `610 ≥ 600` واختفت العقوبة تماماً (`cost = 138`). وفي الدورة الثالثة اختبرت الجارين `133` (`cost = 183`) و `143` (`cost = 143`) فلم تجد تكلفة أقل من `138`، فاستقرت!",
          "الخطوة 3: لاحظ أثر حجم الخطوة `STEP = 5`: القيمة المستمرة المثالية نظرياً هي `134.67`، لكن لأننا نتحرك بخطوات مضاعفة لـ `5` من `128`، أقرب نقطة صالحة تحقق `light ≥ 600` هي `138` وتوفر `45.88%` من طاقة التشغيل القصوى.",
          "الخطوة 4: عندما ارتفع الضوء الطبيعي نهاراً (`L_amb = 241`)، أصبحت العقوبة صفراً لكل القيم فوق `123`، فصارت `cost(b) = b` وحدها هي الحاكمة؛ لذلك هبطت الخوارزمية تدريجياً `138 ← 133 ← 128 ← 123` وتوقفت فوراً قبل `118` لأن `118` تعيد العقوبة (`cost = 168 > 123`)."
        ],
        examTip: "في أي سؤال تتبع `Hill Climbing` في الامتحان امشِ بنفس الجدول المنظم لكل جار: (1) `light = 1023 − (sum / 10)`، (2) `shortfall = max(0, TARGET − light)`، (3) `cost = b + PENALTY × shortfall`، (4) قارن التلات تكاليف واختار **الأصغر**! وتذكّر: بمجرد أن يصبح `cost(b)` أصغر من أو يساوي تكلفة الجارين `b − STEP` و `b + STEP` تكون الخوارزمية وصلت لنقطة الاستقرار."
      }
    }
  ]
});
