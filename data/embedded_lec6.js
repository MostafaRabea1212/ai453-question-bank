// Embedded Systems — Lecture 6: Serial Communication (Parallel vs Serial & UART)
// Dr. Enas Elgeldawi — Zero-skip comprehensive question bank (20 MCQs + 12 True/False = 32 questions)
window.registerLecture('embedded', {
  id: 6,
  number: 6,
  pdfId: 'embedded-lec-6',
  badgeAr: 'المحاضرة 6',
  headerLabelEn: 'Lecture 6',
  titleEn: 'Serial Communication (Parallel vs Serial & UART)',
  titleAr: 'التواصل التسلسلي مقابل المتوازي وبروتوكول UART',
  subtitleAr: 'إرسال الحرف A ثنائياً، Parallel vs Serial، حواف الساعة، Synchronous (I2C/SPI) مقابل Asynchronous (UART)، تركيب حزمة UART، بت التكافؤ Parity، وحساب توقيت 9600 bps',
  mcqs: [
    {
      num: 1,
      type: 'mcq',
      questionEn: 'When transmitting the uppercase letter "A" from a PC to an Arduino as shown in Lecture 6, what is its 8-bit binary representation and how are the logic levels represented electrically?',
      options: {
        A: '01000001, where a LOW signal represents 1 and a HIGH signal represents 0',
        B: '10000010, where a HIGH signal represents 1 and a LOW signal represents 0',
        C: '01000001, where a HIGH signal represents 1 and a LOW signal represents 0',
        D: '01111001, where both 0 and 1 are represented by a HIGH signal'
      },
      answer: 'C',
      hintAr: {
        questionExplain: 'السؤال يختبر التمثيل الثنائي للحرف `A` ذي الـ `8` بتات وطريقة تمثيل الـ `1` والـ `0` كهربائياً في `Slides 2–3`.',
        conceptClue: 'تذكّر كود `ASCII` للحرف `A` (`65 = 64 + 1`) في `8` خانات ثنائية، وراجع أعلى الرسم في `Slide 3`: هل `1` يمثله `HIGH` أم `LOW`؟',
        watchOut: 'اقرأ الجملة كلها حتى آخرها: قد يكتب أحد البدائل الرقم الثنائي `01000001` صحيحاً لكنه يعكس تمثيل `HIGH` و `LOW`!'
      },
      whyEn: 'Slides 2–3 show that the letter A translates to the 8-bit binary number 01000001 (65 in decimal), with a HIGH signal representing 1 and a LOW signal representing 0.',
      explanationAr: {
        questionExplain: 'يختبر السؤال المبدأ التمهيدي للتواصل الرقمي بين الحاسوب والأردوينو (`Slides 2–3`): تحويل الحرف إلى ثنائي وتمثيل البتات بجهود كهربائية.',
        summary: 'يُحوَّل الحرف `A` إلى الرقم الثنائي المكوّن من `8` بتات `01000001`، حيث يمثل الجهد العالي `HIGH` القيمة `1` والجهد المنخفض `LOW` القيمة `0`.',
        details: [
          'بما أن الحواسيب تفهم البيانات الثنائية فقط (`Slide 2`)، يُترجم الحرف `A` إلى `8` بتات هي `01000001` (`2^6 + 2^0 = 64 + 1 = 65`).',
          'في الرسم التوضيحي بـ `Slide 3` يظهر في الأعلى: `0 = LOW` و `1 = HIGH`.',
          'بنفس القاعدة ينص `Slide 2`: `A HIGH signal represents a one, and a LOW signal represents a zero`.'
        ],
        whyOthersWrong: '• الاختيار (A): خاطئ لأنه عكس التمثيل الكهربائي وجعل `LOW = 1` و `HIGH = 0`.\n• الاختيار (B): خاطئ لأن `10000010` يساوي `130` عشرياً وليس تمثيل الحرف `A` (`01000001`).\n• الاختيار (D): خاطئ لأن `01111001` ليس الحرف `A` (بل هو حرف `y` الذي ظهر في مثال الـ `32-bit` بـ `Slide 4`)، ولا يمكن تمثيل `0` و `1` بنفس الجهد.'
      }
    },
    {
      num: 2,
      type: 'mcq',
      questionEn: 'What is the main hardware drawback of parallel communication when scaling up data width from 8-bit to 16-bit and 32-bit transfers?',
      options: {
        A: 'It requires one dedicated wire per bit, meaning 8 wires for 8-bit data, 16 wires for 16-bit data, and 32 wires for 32-bit data',
        B: 'It can only transmit one bit at a time and cannot send bits simultaneously',
        C: 'It requires a parity bit on every wire, doubling the bit count',
        D: 'It cannot transmit binary data to an Arduino board at all'
      },
      answer: 'A',
      hintAr: {
        questionExplain: 'السؤال يسأل عن العيب العتادي الرئيسي للتواصل المتوازي `Parallel Communication` عند زيادة عرض البيانات من `8-bit` إلى `16-bit` و `32-bit` (`Slides 2 & 4`).',
        conceptClue: 'تذكّر الصورة المزدحمة بالأسلاك الصفراء في `Slide 4`: إذا كان كل بت يحتاج سلكاً خاصاً به لإرسال الكل معاً، فكم سلكاً نحتاج لـ `16-bit` و `32-bit`؟',
        watchOut: 'التواصل المتوازي يتميز بالسرعة لأنه يرسل جميع البتات في نفس اللحظة — فما هو الثمن العتادي الذي يدفعه في المقابل؟'
      },
      whyEn: 'Slides 2 and 4 explain that parallel communication uses one wire per bit to transmit all bits simultaneously, so 8-bit data requires 8 wires, 16-bit data requires 16 wires, and 32-bit data requires 32 wires.',
      explanationAr: {
        questionExplain: 'يختبر السؤال فهمك لعيب زيادة عدد الأسلاك في التواصل المتوازي `Parallel Communication` الموضح في `Slides 2–4`.',
        summary: 'العيب الرئيسي للتواصل المتوازي هو حاجته لسلك مخصص لكل بت، أي `8` أسلاك لبيانات `8-bit` و `16` سلكاً لـ `16-bit` و `32` سلكاً لـ `32-bit` وهكذا.',
        details: [
          'في التواصل المتوازي (`Slide 2`) تُرسل جميع البتات في آنٍ واحد `Simultaneously`، بحيث يحمل كل سلك بتاً واحداً.',
          'بالتالي (`Slide 2` و `Slide 4`): لإرسال `8-bit` نحتاج `8` أسلاك، ولـ `16-bit` نحتاج `16` سلكاً، ولـ `32-bit` نحتاج `32` سلكاً (كما يظهر في رسم `Slide 4` لأربعة بايتات معاً).',
          'هذه الزيادة الخطية في الأسلاك ترفع التكلفة والتداخل الكهربائي وتعقيد التوصيلات.'
        ],
        whyOthersWrong: '• الاختيار (B): خاطئ لأن إرسال بت واحد في المرة هو وصف التواصل التسلسلي `Serial` وليس المتوازي `Parallel`.\n• الاختيار (C): خاطئ لأن بت التكافؤ `Parity bit` يخص حزم `UART` التسلسلية وليس سبباً لزيادة أسلاك التواصل المتوازي.\n• الاختيار (D): خاطئ لأن المثال الأساسي في `Slides 2–4` يوضح بالفعل إرسال بيانات ثنائية من الحاسوب إلى `Arduino`.'
      }
    },
    {
      num: 3,
      type: 'mcq',
      questionEn: 'How does serial communication transmit multi-bit data from a PC to an Arduino, and what fundamental trade-off does it introduce compared to parallel communication?',
      options: {
        A: 'It sends all 8 bits simultaneously over 8 cables, making it faster and requiring more wires',
        B: 'It sends 4 bits at a time over 4 cables, giving identical speed to parallel communication',
        C: 'It converts binary bits into analog voltages so no wires are needed between devices',
        D: 'It arranges the bits in series and conveys them one by one through a single cable, reducing required connections at the cost of being slower than parallel communication'
      },
      answer: 'D',
      hintAr: {
        questionExplain: 'السؤال يسأل عن طريقة إرسال البتات في التواصل التسلسلي `Serial Communication` والمقايضة الأساسية بينه وبين التواصل المتوازي (`Slides 2 & 5`).',
        conceptClue: 'قارن رسم `Slide 3` (ثمانية أسلاك) برسم `Slide 5` (سلك واحد يحمل البتات بالتتابع): ماذا نكسب في عدد التوصيلات؟ وماذا نخسر في السرعة؟',
        watchOut: 'انتبه: التواصل التسلسلي يقلل عدد التوصيلات لكنه لا يكون أسرع من المتوازي في نفس تردد الساعة!'
      },
      whyEn: 'Slides 2 and 5 state that in serial communication, bits are arranged in series and transmitted one by one over a single cable, which reduces the number of required connections but is slower than parallel communication.',
      explanationAr: {
        questionExplain: 'يختبر السؤال التعريف الأساسي للتواصل التسلسلي `Serial Communication` والمقارنة الأولية بينه وبين المتوازي (`Slides 2 & 5`).',
        summary: 'يرتب التواصل التسلسلي البتات على التوالي وينقلها واحداً تلو الآخر عبر كابل واحد، مما يقلل عدد التوصيلات المطلوبة لكنه أبطأ من التواصل المتوازي.',
        details: [
          'تنص `Slide 2`: بدلاً من إرسال جميع البتات في وقت واحد، تُرتَّب البتات على التوالي `In series` وتُنقل واحداً بعد الآخر عبر كابل واحد `Single cable` (كما في رسم `Slide 5`).',
          'الميزة الفورية: تقليل كبير في عدد الأسلاك والتوصيلات المطلوبة بين المرسل والمستقبل.',
          'المقايضة الفورية: يكون الإرسال أبطأ مقارنةً بالتواصل المتوازي الذي ينقل جميع البتات معاً.'
        ],
        whyOthersWrong: '• الاختيار (A): خاطئ لأنه يصف التواصل المتوازي `Parallel` وليس التسلسلي `Serial`.\n• الاختيار (B): خاطئ لأن التواصل التسلسلي يرسل بتاً واحداً تلو الآخر عبر خط واحد وليس `4` بتات معاً.\n• الاختيار (C): خاطئ لأن التواصل التسلسلي الرقمي ينقل قيماً ثنائية `HIGH/LOW` عبر كابل اتصال فعلي.'
      }
    },
    {
      num: 4,
      type: 'mcq',
      questionEn: 'In clocked (synchronous) data transmission between a sender and a receiver as illustrated in Slides 6, 8, and 9, when does the sender place data on the line and when does the receiver read (sample) it?',
      options: {
        A: 'The sender sends data on each falling edge, and the receiver reads data on each rising edge',
        B: 'The sender sends data on each rising edge of the clock signal, and the receiver reads (samples) data on each falling edge of the clock signal',
        C: 'Both the sender and receiver act strictly on the rising edge at the exact same instant',
        D: 'The sender transmits only while the clock is permanently LOW, and the receiver samples randomly'
      },
      answer: 'B',
      hintAr: {
        questionExplain: 'السؤال يسأل عن توقيت عمل المرسل `Sender` والمستقبل `Receiver` بالنسبة لحواف إشارة الساعة المشتركة (`Rising edge` و `Falling edge`) في `Slides 6, 8, 9`.',
        conceptClue: 'تذكّر اتجاه الأسهم في رسمتي `Slide 8` و `Slide 9`: الأسهم المتجهة لأعلى (`Rising edge`) عند الحاسوب المرسل، والأسهم المتجهة لأسفل (`Falling edge`) عند الأردوينو المستقبل!',
        watchOut: 'فخ بسيط لكنه متكرر: لا تعكس الحافتين! الإرسال يبدأ أولاً عند الحافة الصاعدة `Rising edge`، ثم القراءة تتم بعدها عند الحافة الهابطة `Falling edge` حتى تكون البيانات قد استقرت.'
      },
      whyEn: 'Slides 6, 8, and 9 specify that the sender transmits data at each rising edge of the shared clock signal, and the receiver reads/samples the data from the data line at each falling edge.',
      explanationAr: {
        questionExplain: 'يختبر السؤال آلية التزامن باستخدام إشارة الساعة المشتركة وتوزيع الأدوار بين الحافة الصاعدة والحافة الهابطة (`Slides 6, 8, 9`).',
        summary: 'يضع المرسل البيانات على الخط عند كل حافة صاعدة `Rising edge` لإشارة الساعة، بينما يقرأها المستقبل (يأخذ عينة منها) عند كل حافة هابطة `Falling edge`.',
        details: [
          'إشارة الساعة المشتركة تتذبذب بين `HIGH` و `LOW` بتردد ثابت للحفاظ على التزامن `Synchronization` بين المرسل والمستقبل (`Slide 6`).',
          'عند الحافة الصاعدة `Rising edge` (الأسهم الصاعدة في `Slide 8`): يرسل المرسل البيانات وتبقى مستقرة دون تغيير حتى الحافة الصاعدة التالية.',
          'عند الحافة الهابطة `Falling edge` (الأسهم الهابطة في `Slide 9`): يقرأ المستقبل البيانات من خط البيانات بعد استقرارها.'
        ],
        whyOthersWrong: '• الاختيار (A): خاطئ لأنه عكس دور الحافتين الصاعدة والهابطة.\n• الاختيار (C): خاطئ لأن القراءة في نفس لحظة التغيير قد تقرأ بيانات غير مستقرة؛ لذلك يفصل التصميم بين `Rising edge` للإرسال و `Falling edge` للقراءة.\n• الاختيار (D): خاطئ لأن الساعة تتذبذب دورياً بين `HIGH` و `LOW` ولا يعمل المستقبل بشكل عشوائي.'
      }
    },
    {
      num: 5,
      type: 'mcq',
      questionEn: 'For transmitting an 8-bit character (such as "A" = 01000001) using a shared clock signal, how many clock pulses are required in parallel communication vs. serial communication, and what is the resulting speed ratio?',
      options: {
        A: 'Parallel requires 1 clock pulse while serial requires 8 clock pulses, making serial communication 8 times slower than parallel in this scenario',
        B: 'Parallel requires 8 clock pulses while serial requires 1 clock pulse, making serial communication 8 times faster',
        C: 'Both parallel and serial require exactly 8 clock pulses, so they have identical speed',
        D: 'Parallel requires 2 clock pulses while serial requires 16 clock pulses, making serial 16 times slower'
      },
      answer: 'A',
      hintAr: {
        questionExplain: 'السؤال يقارن عدد نبضات الساعة اللازمة لإرسال `8` بتات بين التواصل المتوازي والتسلسلي، ونسبة السرعة الناتجة بينهما (`Slides 6, 7, 10, 11`).',
        conceptClue: 'في التواصل المتوازي (`Slides 10–11`)، تُرسل الـ `8` بتات كلها عند أول حافة صاعدة وتُقرأ كلها عند أول حافة هابطة (= كم نبضة ساعة؟). أما في التسلسلي (`Slide 7`)، نرسل بتاً واحداً في كل نبضة؛ فكم نبضة تلزم لـ `8` بتات؟',
        watchOut: 'احذر من اختيار يعكس عدد النبضات أو يجعل التواصل التسلسلي أسرع `8` مرات بدلاً من أبطأ `8` مرات!'
      },
      whyEn: 'Slides 6–7 and 10–11 show that 8-bit parallel communication transmits and samples all 8 bits in just 1 clock pulse, whereas serial sends 1 bit per clock pulse (8 pulses for 8 bits), making serial 8 times slower.',
      explanationAr: {
        questionExplain: 'يختبر السؤال التفسير الزمني الدقيق لسبب بطء التواصل التسلسلي بمقدار `8` أضعاف مقارنة بالتوازي عند نقل `8` بتات (`Slides 6–7 & 10–11`).',
        summary: 'يحتاج التواصل المتوازي لنبضة ساعة واحدة فقط لنقل الـ `8` بتات معاً، بينما يحتاج التواصل التسلسلي لـ `8` نبضات ساعة (بت لكل نبضة)، مما يجعل التسلسلي أبطأ بـ `8` مرات.',
        details: [
          'في التواصل المتوازي (`Slides 6, 10, 11`): عند أول `Rising edge` يضع المرسل البتات الثمانية معاً على الـ `8` أسلاك، وعند أول `Falling edge` يقرأها المستقبل كلها في نبضة ساعة واحدة `Just one clock pulse`.',
          'في التواصل التسلسلي (`Slide 7`): يرسل المرسل بتاً واحداً عند كل `Rising edge` ويقرأه المستقبل عند الـ `Falling edge` التالية، فتتكرر العملية `8` مرات لـ `8` بتات.',
          'بالتالي ينتهي التواصل التسلسلي ليكون أبطأ بثماني مرات `Eight times slower` من التواصل المتوازي ذي الـ `8` أسلاك.'
        ],
        whyOthersWrong: '• الاختيار (B): خاطئ لأنه عكس عدد النبضات والسرعة بين المتوازي والتسلسلي.\n• الاختيار (C): خاطئ لأن المتوازي ينجز الـ `8` بتات في نبضة واحدة لا `8` نبضات.\n• الاختيار (D): خاطئ لأن الأرقام الدقيقة في المحاضرة هي `1` نبضة للمتوازي و `8` نبضات للتسلسلي (نسبة `8×` لا `16×`).'
      }
    },
    {
      num: 6,
      type: 'mcq',
      questionEn: 'Although serial communication is slower than parallel communication for an 8-bit word at the same clock rate, why is serial communication still preferred and considered more efficient overall? (Slide 7)',
      options: {
        A: 'Higher cost, more wires, increased interference, and short-distance limitation',
        B: 'Zero transmission delay, automatic 32-bit parallel bus, and no encoding needed',
        C: 'Lower cost, fewer wires, reduced interference, and the ability to transmit data over long distances',
        D: 'It eliminates binary numbers and sends characters directly as raw English letters'
      },
      answer: 'C',
      hintAr: {
        questionExplain: 'السؤال يطلب المزايا الأربع التي تجعل التواصل التسلسلي أكثر كفاءة وأفضل عملياً من المتوازي رغم بطئه النسبي (`Slide 7`).',
        conceptClue: 'فكّر في أثر استخدام سلك واحد بدلاً من `8` أو `32` سلكاً متجاورة: ماذا يحدث للتكلفة؟ وعدد الأسلاك؟ والتداخل الكهرومغناطيسي بين الأسلاك؟ والمسافة الممكنة للنقل؟',
        watchOut: 'تأكّد من قراءة الصفات الأربع بدقة حتى لا تقع في اختيار يعكس المزايا إلى عيوب!'
      },
      whyEn: 'Slide 7 explicitly states that serial communication is still more efficient than parallel due to four factors: Lower cost, Fewer wires, Reduced interference, and Ability to transmit data over long distances.',
      explanationAr: {
        questionExplain: 'يختبر السؤال المزايا العملية الأربع للتواصل التسلسلي المذكورة في النقطة الأخيرة من `Slide 7`.',
        summary: 'يُفضل التواصل التسلسلي رغم بطئه النسبي بسبب أربع مزايا حاسمة: التكلفة الأقل، قلة الأسلاك، تقليل التداخل، والقدرة على نقل البيانات لمسافات طويلة.',
        details: [
          'النص الصريح في `Slide 7`: `Lower cost, Fewer wires, Reduced interference, Ability to transmit data over long distances`.',
          'قلة الأسلاك (`Fewer wires`) تقلل تكلفة الكابلات والموصلات وعدد الأرجل المستخدمة على شريحة المتحكم الدقيق (`Lower cost`).',
          'عدم تكدس عشرات الأسلاك المتوازية يقلل التداخل الإشاري `Reduced interference` ويجعل الإرسال موثوقاً عبر مسافات طويلة `Long distances`.'
        ],
        whyOthersWrong: '• الاختيار (A): خاطئ لأنه يصف بالضبط **عيوب** التواصل المتوازي وليس مزايا التسلسلي.\n• الاختيار (B): خاطئ لأن التواصل التسلسلي لا يستخدم ناقلاً متوازياً بـ `32` بتاً ولا يخلو من زمن الإرسال.\n• الاختيار (D): خاطئ لأن جميع الاتصالات الرقمية تنقل بيانات ثنائية (`0` و `1`).'
      }
    },
    {
      num: 7,
      type: 'mcq',
      questionEn: 'Serial communication is divided into two main categories. Which classification correctly pairs each category with its clock requirement and protocol examples from Lecture 6?',
      options: {
        A: 'Synchronous: no shared clock (UART); Asynchronous: shared clock (I2C and SPI)',
        B: 'Synchronous: shared clock (UART and I2C); Asynchronous: no shared clock (SPI)',
        C: 'Synchronous: no shared clock (SPI); Asynchronous: shared clock (I2C and UART)',
        D: 'Synchronous: uses a shared clock signal (such as I2C and SPI); Asynchronous: has no shared clock signal (such as UART)'
      },
      answer: 'D',
      hintAr: {
        questionExplain: 'السؤال يختبر تصنيف بروتوكولات التواصل التسلسلي إلى متزامن `Synchronous` وغير متزامن `Asynchronous` وربط كل نوع بشرط إشارة الساعة وأمثلته (`Slide 12`).',
        conceptClue: 'كلمة `Synchronous` (متزامن) تعني وجود إشارة ساعة مشتركة تُزامن المرسل والمستقبل، وحرف `A` في `Asynchronous` (وكذلك في `UART`) يعني "بدون" ساعة مشتركة!',
        watchOut: 'تأكّد من توزيع البروتوكولات الثلاثة بدقة: `I2C` و `SPI` معاً في فئة واحدة، بينما `UART` في الفئة الأخرى.'
      },
      whyEn: 'Slide 12 divides serial communication into Synchronous protocols (such as I2C and SPI), which use a shared clock signal, and Asynchronous protocols (like UART), which have no shared clock signal.',
      explanationAr: {
        questionExplain: 'يختبر السؤال التمييز الأساسي بين التواصل التسلسلي المتزامن وغير المتزامن وأشهر بروتوكولات كل منهما (`Slide 12`).',
        summary: 'ينقسم التواصل التسلسلي إلى متزامن `Synchronous` يعتمد على ساعة مشتركة مثل `I2C` و `SPI`، وغير متزامن `Asynchronous` بدون ساعة مشتركة مثل `UART`.',
        details: [
          'التواصل التسلسلي المتزامن `Synchronous serial communication` (`Slide 12`): تلعب إشارة الساعة المشتركة دوراً حيوياً في مزامنة الإرسال بين المرسل والمستقبل، ومن أمثلته `I2C` و `SPI`.',
          'التواصل التسلسلي غير المتزامن `Asynchronous serial communication` (`Slide 12`): لا توجد إشارة ساعة مشتركة `No shared clock signal`، ومن أمثلته بروتوكول `UART`.',
          'ولتعويض غياب الساعة المشتركة في `UART`، يعتمد الطرفان على حزم بيانات مهيكلة وسرعة إرسال متفق عليها مسبقاً.'
        ],
        whyOthersWrong: '• الاختيار (A): خاطئ لأنه عكس تماماً خصائص وأمثلة `Synchronous` و `Asynchronous`.\n• الاختيار (B): خاطئ لأن `UART` غير متزامن (`Asynchronous`) بينما `SPI` متزامن (`Synchronous`).\n• الاختيار (C): خاطئ لأنه وضع `SPI` كغير متزامن و `UART` كمتزامن بالمقلوب.'
      }
    },
    {
      num: 8,
      type: 'mcq',
      questionEn: 'What does the acronym UART stand for, and how do two devices communicate using UART without a shared clock signal?',
      options: {
        A: 'Unified Analog Receiver/Transducer; by varying voltage amplitude continuously across 8 wires',
        B: 'Universal Asynchronous Receiver/Transmitter; by transmitting serial data in the form of structured data packets',
        C: 'Universal Automated Routing Terminal; by broadcasting a dedicated high-frequency clock wire',
        D: 'Ultra-fast Asynchronous Register Transfer; by sending all 8 bits simultaneously on one rising edge'
      },
      answer: 'B',
      hintAr: {
        questionExplain: 'السؤال يطلب الاسم الكامل لاختصار `UART` وكيفية تنظيم إرسال البيانات فيه رغم عدم وجود إشارة ساعة مشتركة (`Slide 13`).',
        conceptClue: 'فكّ الحروف الأربعة `U-A-R-T`: `Universal` + `Asynchronous` + `Receiver/Transmitter`. وعندما يتفق المرسل والمستقبل على استخدامه، في أي صورة تُرسل البيانات؟',
        watchOut: 'انتبه لأي اختيار يذكر `Clock wire` أو إرسال متوازٍ أو إشارات تناظرية — فـ `UART` بروتوكول عتادي تسلسلي رقمي غير متزامن!'
      },
      whyEn: 'Slide 13 defines UART as Universal Asynchronous Receiver/Transmitter—a hardware protocol facilitating serial communication between two devices without a shared clock by transmitting data in structured data packets.',
      explanationAr: {
        questionExplain: 'يختبر السؤال الاسم الكامل لبروتوكول `UART` وآلية عمله العامة الموضحة في `Slide 13`.',
        summary: 'اختصار `UART` يعني `Universal Asynchronous Receiver/Transmitter`، وهو بروتوكول عتادي ينقل البيانات تسلسلياً بين جهازين بدون ساعة مشتركة على هيئة حزم بيانات مهيكلة `Structured data packets`.',
        details: [
          'الاسم الكامل (`Slide 13`): `Universal Asynchronous Receiver/Transmitter`.',
          'الطبيعة والوظيفة: بروتوكول عتادي `Hardware protocol` يسهّل التواصل التسلسلي بين جهازين دون الحاجة لسلك ساعة مشترك.',
          'آلية النقل: عند اتفاق الطرفين على استخدام `UART`، تُرسل البيانات في صورة حزم مهيكلة `Structured data packets` تحتوي على بت بداية وبتات بيانات وبت تكافؤ اختياري وبت نهاية.'
        ],
        whyOthersWrong: '• الاختيار (A): خاطئ لأن الاختصار غير صحيح كما أن `UART` رقمي تسلسلي لا تناظري على `8` أسلاك.\n• الاختيار (C): خاطئ لأن الاختصار غير صحيح كما أن `UART` لا يستخدم سلك ساعة مخصصاً.\n• الاختيار (D): خاطئ لأن الاختصار غير صحيح وإرسال `8` بتات معاً هو تواصل متوازٍ لا `UART`.'
      }
    },
    {
      num: 9,
      type: 'mcq',
      questionEn: 'Which sequence shows the exact structure and bit lengths of a complete UART data packet in transmission order? (Slides 14 & 18)',
      options: {
        A: 'Start Bit (1 bit) → Data Frame (5 to 9 bits) → Optional Parity Bit (0 to 1 bit) → Stop Bit (1 bit)',
        B: 'Stop Bit (1 bit) → Optional Parity Bit (0 to 1 bit) → Data Frame (5 to 9 bits) → Start Bit (1 bit)',
        C: 'Start Bit (2 bits) → Data Frame (fixed 16 bits) → Mandatory Parity Bit (2 bits) → Stop Bit (0 bits)',
        D: 'Clock Bit (1 bit) → Address Frame (8 bits) → Data Frame (32 bits) → Acknowledge Bit (1 bit)'
      },
      answer: 'A',
      hintAr: {
        questionExplain: 'السؤال يسأل عن الترتيب الدقيق لأقسام حزمة بيانات `UART` وعدد البتات في كل قسم (`Slides 14 & 18`).',
        conceptClue: 'تذكّر الشريط الأزرق في أعلى `Slide 14` والملخص في `Slide 18`: تبدأ الحزمة ببت بداية (`1 bit`)، تليه البيانات (`5` إلى `9` بتات)، ثم بت اختياري لكشف الخطأ (`0` أو `1` بت)، وتنتهي ببت توقف (`1 bit`).',
        watchOut: 'افحص اتجاه الترتيب من اليسار إلى اليمين بعناية حتى لا تختار ترتيباً معكوساً يبدأ بـ `Stop Bit` وينتهي بـ `Start Bit`!'
      },
      whyEn: 'Slides 14 and 18 show that a complete UART packet consists of: Start Bit (1 bit), Data Frame (5 to 9 bits), Optional Parity Bit (0 to 1 bit), and Stop Bit (1 bit).',
      explanationAr: {
        questionExplain: 'يختبر السؤال التركيب القياسي لحزمة `UART` وترتيب حقولها وأطوالها بالبتات (`Slides 14 & 18`).',
        summary: 'تتكون حزمة `UART` الكاملة بالترتيب من: بت البداية (`1 bit`) ← إطار البيانات (`5` إلى `9` بتات) ← بت التكافؤ الاختياري (`0` إلى `1` بت) ← بت التوقف (`1 bit`).',
        details: [
          'المخطط الصندوقي في `Slide 14` يوضح الأطوال بدقة: `Start Bit (1 bit)` | `Data Frame (5 to 9 Bits)` | `Parity Bit (0 to 1 bit)` | `Stop Bit (1 bit)`.',
          'ويؤكد `Slide 18`: `Therefore, the complete data packet consists of: Start bit, Data bits, Optional parity bit, Stop bit`.',
          'بالتالي فإن أقل طول ممكن للحزمة هو `7` بتات (`1+5+0+1`)، وأكثر طول شائع بدون تكافؤ `10` بتات (`1+8+0+1`) ومع التكافؤ `11` بتاً (`1+8+1+1`).'
        ],
        whyOthersWrong: '• الاختيار (B): خاطئ لأنه عكس الترتيب الزمني للحزمة تماماً.\n• الاختيار (C): خاطئ لأن أطوال البتات غير صحيحة (`Start` بت واحد و `Data` من `5–9` و `Parity` اختياري `0–1` و `Stop` بت واحد).\n• الاختيار (D): خاطئ لأن `Clock` و `Address` و `Acknowledge` مفاهيم لا تنطبق على تركيب حزمة `UART` (بل تشبه `I2C`).'
      }
    },
    {
      num: 10,
      type: 'mcq',
      questionEn: 'In UART communication, what logic level does the transmitter output when it has NO data to transmit (idle state), and what transition signals the Start Bit?',
      options: {
        A: 'Idle is LOW, and the Start Bit is a HIGH pulse',
        B: 'Idle oscillates continuously between HIGH and LOW, and the Start Bit stops the oscillation',
        C: 'Idle is HIGH, and the Start Bit is a LOW signal pulse alerting the receiver that data transmission is beginning',
        D: 'Idle is disconnected (0 V floating), and the Start Bit sends two consecutive HIGH bits'
      },
      answer: 'C',
      hintAr: {
        questionExplain: 'السؤال يختبر حالة خط الإرسال عندما يكون خاملاً `Idle` (لا توجد بيانات) وقيمة بت البداية `Start Bit` في بروتوكول `UART` (`Slides 13 & 15`).',
        conceptClue: 'انظر لموجة `UART` في `Slide 13` ونص البند `1. Start Bit` في `Slide 15`: الخط يبقى مرتفعاً عند السكون، ثم يهبط ليقول للمستقبل "استعد، أنا أرسل بيانات الآن!"',
        watchOut: 'انتبه لفخ بديهي يقع فيه كثير من الطلبة: يظن البعض أن السكون `Idle = 0 (LOW)` والبداية `1 (HIGH)`، لكن في `UART` العكس هو الصحيح (`Idle = HIGH` و `Start = LOW`)!'
      },
      whyEn: 'Slides 13 and 15 state that when the UART transmitter has no data to send (idle), it outputs a HIGH signal; when ready to transmit, it outputs a LOW pulse as the Start Bit ("Get ready. I am sending some data.").',
      explanationAr: {
        questionExplain: 'يختبر السؤال مستويات الجهد المنطقية لحالة السكون `Idle` وبت البداية `Start Bit` في `UART` (`Slides 13 & 15`).',
        summary: 'في حالة السكون `Idle` يُخرج المرسل إشارة `HIGH`، وعند بدء الإرسال يُخرج نبضة `LOW` تمثل بت البداية `Start Bit` لتنبيه المستقبل.',
        details: [
          'تنص `Slide 15` تحت `1. Start Bit`: عادةً عندما لا يكون لدى المرسل بيانات لإرسالها، فإنه يُخرج إشارة `HIGH`.',
          'وعندما يصبح جاهزاً للإرسال، يُخرج نبضة `LOW` تُعرف باسم `Start bit` للإعلان عن بدء نقل البيانات (مثل تنبيه المستقبل: `"Get ready. I am sending some data."`).',
          'يظهر ذلك بوضوح في الرسم الموجي في `Slide 13`: الخط أعلى عند `idle`، ثم ينخفض إلى أسفل عند `start`.'
        ],
        whyOthersWrong: '• الاختيار (A): خاطئ لأنه عكس حالتي `Idle` و `Start Bit`.\n• الاختيار (B): خاطئ لأن الخط لا يتذبذب في حالة السكون بل يثبت على `HIGH`.\n• الاختيار (D): خاطئ لأن الخط في `UART` يكون `HIGH` عند السكون، وبت البداية هو بت واحد `LOW` لا بتان `HIGH`.'
      }
    },
    {
      num: 11,
      type: 'mcq',
      questionEn: 'Which statement accurately summarizes the rules for the Data Bits section of a UART packet? (Slide 15)',
      options: {
        A: 'Data bits can only be 8 bits long, and the receiver detects their length automatically without prior agreement',
        B: 'Data bits can range from 1 to 32 bits, with 16 bits being the most common in UART',
        C: 'Data bits come before the Start Bit and are always transmitted in parallel',
        D: 'Data bits immediately follow the Start Bit, can be 5, 6, 7, 8, or 9 bits long (8-bit is most common), and both sender and receiver agree on the length in advance'
      },
      answer: 'D',
      hintAr: {
        questionExplain: 'السؤال يختبر القواعد الثلاث الخاصة ببتات البيانات `Data Bits` في حزمة `UART` كما وردت في البند `2` من `Slide 15`.',
        conceptClue: 'تذكّر موقعها (بعد ماذا؟)، والأطوال المسموح بها (من كم إلى كم، وأيها الأكثر شيوعاً؟)، وهل يجب الاتفاق على الطول مسبقاً بين المرسل والمستقبل؟',
        watchOut: 'احذر من التعميم الخاطئ: صحيح أن `8-bit` هي الأكثر شيوعاً، لكنها ليست الطول الوحيد المسموح به، ولا يكتشف المستقبل الطول تلقائياً بدون اتفاق مسبق!'
      },
      whyEn: 'Slide 15 states that the Data Bits follow the Start Bit, can be 5, 6, 7, 8, or 9 bits long (with 8-bit being the most common), and sender and receiver usually agree upon the length in advance.',
      explanationAr: {
        questionExplain: 'يختبر السؤال خصائص حقل بتات البيانات `Data Bits` في بروتوكول `UART` (`Slide 15`).',
        summary: 'تأتي بتات البيانات مباشرةً بعد بت البداية، ويمكن أن يكون طولها `5` أو `6` أو `7` أو `8` أو `9` بتات (`8` بتات هي الأكثر شيوعاً)، ويجب اتفاق المرسل والمستقبل على الطول مسبقاً.',
        details: [
          'الموقع: تتبع بت البداية `Start bit` مباشرةً وتحمل البيانات الثنائية الفعلية المراد إرسالها (مثل `01000001` للحرف `A`).',
          'الأطوال المسموح بها (`Slide 15`): يمكن أن تكون `5, 6, 7, 8, or 9 bits long`، وتُعد بيانات الـ `8-bit` هي الأكثر شيوعاً `Most common`.',
          'التنسيق المسبق: يتفق كل من المرسل والمستقبل مسبقاً `In advance` على عدد بتات البيانات لتجنب أخطاء قراءة الحزمة.'
        ],
        whyOthersWrong: '• الاختيار (A): خاطئ لأن الأطوال المسموحة هي `5` إلى `9` بتات وليس `8` فقط، ولا بد من الاتفاق المسبق على الطول.\n• الاختيار (B): خاطئ لأن المدى الصحيح في `UART` هو `5` إلى `9` بتات والأكثر شيوعاً `8` بتات وليس `16`.\n• الاختيار (C): خاطئ لأن بتات البيانات تأتي بعد `Start Bit` وتُرسل تسلسلياً لا متوازياً.'
      }
    },
    {
      num: 12,
      type: 'mcq',
      questionEn: 'What is the logic level and purpose of the Stop Bit in a UART data packet? (Slide 18)',
      options: {
        A: 'A LOW signal sent before the data bits to reset the receiver\'s clock',
        B: 'A HIGH signal sent after the optional parity bit denoting the completion of the message and the end of the data packet',
        C: 'An alternating HIGH/LOW sequence used to correct corrupted data bits automatically',
        D: 'A LOW signal indicating that the data packet failed the parity check'
      },
      answer: 'B',
      hintAr: {
        questionExplain: 'السؤال يسأل عن القيمة المنطقية (`HIGH` أم `LOW`) والوظيفة الخاصة ببت التوقف `Stop Bit` في حزمة `UART` (`Slide 18`).',
        conceptClue: 'تذكّر أن خط `UART` يكون `HIGH` في حالة السكون `Idle`، وينخفض لـ `LOW` عند `Start Bit` — إذن في نهاية الحزمة (`Stop Bit`) لأي مستوى يجب أن يعود الخط؟',
        watchOut: 'لا تخلط بين `Start Bit` (`LOW`) و `Stop Bit` (`HIGH`) — بت التوقف دائماً `HIGH` لإنهاء الحزمة وإعادة الخط لحالة السكون!'
      },
      whyEn: 'Slide 18 states that after the parity bit, the Stop Bit is indicated by a HIGH signal denoting the completion of the message and the end of the data packet.',
      explanationAr: {
        questionExplain: 'يختبر السؤال موقع ومستوى جهد ووظيفة بت التوقف `Stop Bit` في حزمة `UART` (`Slide 18`).',
        summary: 'بت التوقف `Stop Bit` هو إشارة `HIGH` تأتي بعد بت التكافؤ الاختياري لتدل على اكتمال الرسالة ونهاية حزمة البيانات.',
        details: [
          'تنص `Slide 18`: `After the parity bit, the next bit is the stop bit, indicated by a HIGH signal denoting the completion of the message and the end of the data packet`.',
          'بما أن حالة السكون `Idle` أيضاً `HIGH`، فإن بت التوقف يعيد الخط إلى مستوى `HIGH` استعداداً لاحتمال بدء حزمة جديدة بهبوط جديد (`Start Bit = LOW`).',
          'في رسم `Slide 19` لحزمة الحرف `A` يظهر `Stop Bit` بقيمة `1` (`HIGH`) في آخر الحزمة.'
        ],
        whyOthersWrong: '• الاختيار (A): خاطئ لأن الإشارة `LOW` قبل البيانات هي `Start Bit` لا `Stop Bit`.\n• الاختيار (C): خاطئ لأن بت التوقف ليس تسلسلاً متردداً ولا يصحح الأخطاء.\n• الاختيار (D): خاطئ لأن بت التوقف قيمته `HIGH` لا `LOW`، ولا يعبّر عن فشل فحص التكافؤ.'
      }
    },
    {
      num: 13,
      type: 'mcq',
      questionEn: 'In the complete UART packet example for the letter "A" (data bits = 01000001) using EVEN parity (Slide 19), what is the value of the parity bit, and how many total bits are in the packet?',
      options: {
        A: 'Parity bit = 0 (since 01000001 already has an even count of two 1s), and total packet size = 11 bits (1 start + 8 data + 1 parity + 1 stop)',
        B: 'Parity bit = 1 (to make the total count of 1s equal to three), and total packet size = 10 bits',
        C: 'Parity bit = 0, and total packet size = 8 bits',
        D: 'Parity bit = 1, and total packet size = 12 bits'
      },
      answer: 'A',
      hintAr: {
        questionExplain: 'مسألة تطبيقية مباشرة على حزمة الحرف `A` (`01000001`) المعروضة في `Slide 19` باستخدام التكافؤ الزوجي `Even Parity`: المطلوب قيمة بت التكافؤ وإجمالي عدد البتات في الحزمة.',
        conceptClue: 'أولاً عدّ كم رقم `1` موجود داخل `01000001`: هل العدد زوجي أم فردي؟ في `Even Parity` (`Slide 16`) نريد أن يكون إجمالي عدد الآحاد زوجياً! ثانياً اجمع: `1` بداية + `8` بيانات + `1` تكافؤ + `1` توقف.',
        watchOut: 'تذكّر حساب البتات الأربعة كلها في الحزمة (`Start + Data + Parity + Stop`) ولا تعدّ بتات البيانات الثمانية فقط!'
      },
      whyEn: 'Slides 16 and 19: 01000001 has two 1s (already even), so under even parity the parity bit is 0. Total packet length = 1 (Start) + 8 (Data) + 1 (Parity) + 1 (Stop) = 11 bits.',
      explanationAr: {
        questionExplain: 'يختبر السؤال تطبيق قاعدة التكافؤ الزوجي `Even Parity` (`Slide 16`) وحساب الطول الكلي لحزمة الحرف `A` الظاهرة في `Slide 19`.',
        summary: 'تحتوي بيانات الحرف `A` (`01000001`) على رقمين `1` (عدد زوجي أصلاً) لذلك يكون بت التكافؤ الزوجي `0`، ويبلغ إجمالي طول الحزمة `11` بتاً (`1 + 8 + 1 + 1`).',
        details: [
          'عدّ الآحاد في `01000001`: يوجد بالضبط `2` من الآحاد، وهو عدد زوجي `Even`.',
          'تطبيق قاعدة `Even Parity` (`Slide 16`): إذا كان عدد الآحاد زوجياً بالفعل، نضع بت التكافؤ `Parity Bit = 0` ليظل إجمالي الآحاد زوجياً (`2`).',
          'حساب إجمالي بتات الحزمة في `Slide 19`: `Start Bit (1)` + `Data Bits (8)` + `Parity Bit (1)` + `Stop Bit (1)` = `11 bits` (تظهر واضحة في الرسم: `0` بداية، ثم `8` بتات بيانات، ثم `0` تكافؤ، ثم `1` توقف).'
        ],
        whyOthersWrong: '• الاختيار (B): خاطئ لأن وضع `Parity = 1` يجعل مجموع الآحاد `3` (فردي) وهو ما يخالف `Even Parity` (بل يوافق `Odd Parity`)، كما أن المجموع الكلي `11` لا `10`.\n• الاختيار (C): خاطئ لأن `8` بتات هي بتات البيانات وحدها دون `Start` و `Parity` و `Stop`.\n• الاختيار (D): خاطئ في كل من قيمة `Parity` (`0` لا `1`) وفي عدد البتات (`11` لا `12`).'
      }
    },
    {
      num: 14,
      type: 'mcq',
      questionEn: 'Suppose a UART transmitter sends the 8-bit data word 01000011. What parity bit will be appended if the sender and receiver agreed on EVEN parity, versus if they agreed on ODD parity?',
      options: {
        A: 'Even parity → 0; Odd parity → 1',
        B: 'Even parity → 0; Odd parity → 0',
        C: 'Even parity → 1; Odd parity → 0',
        D: 'Even parity → 1; Odd parity → 1'
      },
      answer: 'C',
      hintAr: {
        questionExplain: 'مسألة حسابية على `Even Parity` مقابل `Odd Parity` لبايت بيانات جديد هو `01000011` (`Slide 16`).',
        conceptClue: 'عدّ عدد الآحاد (`1`s) في `01000011`: كم واحداً تجد؟ إذا كان العدد فردياً (`3`)، فماذا تضيف في بت التكافؤ لجعل المجموع زوجياً (`Even`)؟ وماذا تضيف ليبقى المجموع فردياً (`Odd`)؟',
        watchOut: 'تذكّر القاعدة البسيطة: بت الـ `Even Parity` وبت الـ `Odd Parity` لأي سلسلة بيانات يكونان دائماً عكس بعضهما (`0` و `1` أو `1` و `0`)!'
      },
      whyEn: '01000011 contains three 1s (odd). For even parity (Slide 16), parity bit = 1 so total 1s becomes 4 (even). For odd parity, parity bit = 0 so total 1s stays 3 (odd).',
      explanationAr: {
        questionExplain: 'يختبر السؤال قدرتك على حساب بت التكافؤ في حالتي `Even Parity` و `Odd Parity` لبيانات تحتوي عدداً فردياً من الآحاد (`Slide 16`).',
        summary: 'البايت `01000011` يحتوي على `3` آحاد (فردي)، لذا تحت `Even Parity` يكون بت التكافؤ `1` (ليصبح المجموع `4` زوجياً)، وتحت `Odd Parity` يكون بت التكافؤ `0` (ليبقى المجموع `3` فردياً).',
        details: [
          'الخطوة `1` — عدّ الآحاد في `01000011`: نجد `1` في الموضع الثاني و `1, 1` في آخر موضعين ← إجمالي `3` آحاد (عدد فردي `Odd`).',
          'الخطوة `2` — في `Even Parity` (`Slide 16`): بما أن عدد الآحاد فردي (`3`)، نضبط بت التكافؤ على `1` حتى يصبح إجمالي الآحاد `3 + 1 = 4` (زوجي).',
          'الخطوة `3` — في `Odd Parity`: بما أن عدد الآحاد فردي بالفعل (`3`)، نضبط بت التكافؤ على `0` حتى يظل إجمالي الآحاد `3 + 0 = 3` (فردي).'
        ],
        whyOthersWrong: '• الاختيار (A): خاطئ لأنه عكس الحالتين (تصح هذه النتيجة لو كان عدد الآحاد زوجياً وليس فردياً).\n• الاختيار (B): خاطئ لأنه لا يمكن أن يتساوى بت `Even Parity` مع بت `Odd Parity` لنفس البيانات.\n• الاختيار (D): خاطئ لنفس السبب؛ فإضافة `1` تجعل مجموع الآحاد `4` وهو زوجي لا يصلح لـ `Odd Parity`.'
      }
    },
    {
      num: 15,
      type: 'mcq',
      questionEn: 'A transmitter and receiver agree to use EVEN parity. During transmission, electrical noise flips ONE bit from 0 to 1. How does the receiver react according to Slide 17?',
      options: {
        A: 'The receiver counts an even number of 1s and assumes the packet is completely valid',
        B: 'The receiver counts an odd number of 1s instead of the agreed even count, and concludes that the message is likely corrupted',
        C: 'The receiver automatically pinpoints the exact flipped bit and corrects it without retransmission',
        D: 'The receiver switches immediately from UART to SPI mode'
      },
      answer: 'B',
      hintAr: {
        questionExplain: 'السؤال يختبر كيفية اكتشاف خطأ انقلاب بت واحد `Single-bit flip` باستخدام التكافؤ الزوجي `Even Parity` (`Slide 17`).',
        conceptClue: 'الحزمة السليمة في `Even Parity` تصل وفيها عدد **زوجي** من الآحاد؛ إذا انقلب بت واحد من `0` إلى `1` (زاد عدد الآحاد بواحد)، فهل يصبح العدد زوجياً أم فردياً؟ وهل بت التكافؤ الوحيد يستطيع تصحيح الخطأ أم اكتشافه فقط؟',
        watchOut: 'احذر من الخلط بين الكشف والتصحيح: بت التكافؤ `Parity Bit` يكتشف فقط وجود تلف محتمل في الحزمة (`Error detection`)، لكنه لا يحدد موضع البت التالف ولا يصححه تلقائياً!'
      },
      whyEn: 'Slide 17 explains that if one bit flips from 0 to 1 under even parity, the receiver detects an odd number of 1s and—since even parity was agreed upon—concludes that the message is likely corrupted.',
      explanationAr: {
        questionExplain: 'يختبر السؤال آلية كشف الخطأ الأحادي ببت التكافؤ الزوجي كما شُرحت في `Slide 17`.',
        summary: 'عندما ينقلب بت واحد من `0` إلى `1` يتغير عدد الآحاد من زوجي إلى فردي، فيكتشف المستقبل مخالفة اتفاق `Even Parity` ويستنتج أن الرسالة تالفة على الأرجح.',
        details: [
          'قبل الإرسال، ضبط المرسل بت التكافؤ بحيث يكون العدد الكلي للآحاد في الحزمة زوجياً `Even`.',
          'عند انقلاب بت واحد أثناء النقل (`0 → 1`) يزداد عدد الآحاد بمقدار `1` فيصبح عدداً فردياً `Odd` (`Slide 17`).',
          'بما أن الطرفين اتفقا مسبقاً على `Even Parity`، يكتشف المستقبل التناقض ويحكم بأن الحزمة `Likely corrupted`.',
          'ملاحظة مهمة: بت التكافؤ يُستخدم لكشف الخطأ `Error detection` فقط وليس لتصحيحه تلقائياً.'
        ],
        whyOthersWrong: '• الاختيار (A): خاطئ لأن انقلاب بت واحد يغيّر التكافؤ من زوجي إلى فردي فلا يمكن أن يظل زوجياً.\n• الاختيار (C): خاطئ لأن بت تكافؤ واحد لا يمتلك معلومات كافية لتحديد موقع الخطأ أو تصحيحه تلقائياً.\n• الاختيار (D): خاطئ تماماً لأن اكتشاف خطأ تكافؤ في `UART` لا يغيّر البروتوكول إلى `SPI`.'
      }
    },
    {
      num: 16,
      type: 'mcq',
      questionEn: 'What are the two key limitations of using a single parity bit for error detection as emphasized in Slide 17?',
      options: {
        A: 'It can only be used at 9,600 bps and cannot work with 8-bit data frames',
        B: 'It doubles the number of physical wires required between PC and Arduino',
        C: 'It fails to detect single-bit errors from 0 to 1, while detecting all multi-bit errors',
        D: 'The parity bit itself can be corrupted, or more than one bit can be corrupted simultaneously—causing the receiver to potentially miss the corruption'
      },
      answer: 'D',
      hintAr: {
        questionExplain: 'السؤال يسأل عن القيدين الأساسيين لطريقة كشف الأخطاء ببت التكافؤ `Parity Bit` المذكورين في النصف السفلي من `Slide 17`.',
        conceptClue: 'تخيل حالتين خطيرتين: ماذا لو انقلب **بتان** معاً (مثلاً `0 → 1` و `0 → 1` فيزيد عدد الآحاد بمقدار `2` فيبقى زوجياً!)، أو ماذا لو تعرض **بت التكافؤ نفسه** للتلف؟',
        watchOut: 'احذر من اختيار يعكس الحقيقة تماماً — التكافؤ يكتشف الخطأ في بت واحد، لكنه يعجز أمام تلف أكثر من بت (كبتّين معاً)!'
      },
      whyEn: 'Slide 17 explicitly warns that parity error detection has limitations: the parity bit itself can be corrupted, or more than one bit can get corrupted, in which case the receiver may be unable to detect that the packet is corrupted.',
      explanationAr: {
        questionExplain: 'يختبر السؤال فهمك لحدود ومواطن ضعف كشف الأخطاء ببت التكافؤ الموضحة في `Slide 17`.',
        summary: 'يتمثل القيدان الرئيسيان لبت التكافؤ في إمكانية تعرض بت التكافؤ نفسه للتلف أو تلف أكثر من بت في نفس الحزمة، مما قد يمنع المستقبل من اكتشاف التلف.',
        details: [
          'النص الصريح في `Slide 17`: `For instance, the parity bit itself can be corrupted, or more than one bit can get corrupted. In these cases, the receiver may be unable to detect that the data packet is corrupted`.',
          'مثال توضيحي: لو انقلب بتان في نفس الحزمة (مثلاً بتّان من `0` إلى `1` أو بت من `0→1` وآخر من `1→0`)، فإن زوجية عدد الآحاد لن تتغير، فيظن المستقبل خطأً أن الحزمة سليمة!',
          'وبالمثل، إذا تلف أحد بتات البيانات وتلف بت التكافؤ نفسه في نفس الوقت، يُلغي الخطآن أثر بعضهما على التكافؤ ويمر الخطأ دون اكتشاف.'
        ],
        whyOthersWrong: '• الاختيار (A): خاطئ لأن بت التكافؤ يعمل مع أي سرعة `bps` ومع أي طول بيانات من `5` إلى `9` بتات.\n• الاختيار (B): خاطئ لأن بت التكافؤ يُرسل تسلسلياً ضمن نفس السلك ولا يضيف أي أسلاك جديدة.\n• الاختيار (C): خاطئ لأنه عكس القدرة الحقيقية للتكافؤ؛ فهو يكتشف خطأ البت الواحد ويفشل أمام أخطاء البتات المتعددة الزوجية.'
      }
    },
    {
      num: 17,
      type: 'mcq',
      questionEn: 'In UART, transmission speed is measured in bits per second (bps) and must be agreed upon beforehand. At the common speed of 9,600 bps, what is the approximate duration (width) of a single bit?',
      options: {
        A: '1 / 9600 s ≈ 104 microseconds (104 μs)',
        B: '1 / 9600 s ≈ 104 milliseconds (104 ms)',
        C: '9600 microseconds (9.6 ms)',
        D: '52 microseconds (52 μs)'
      },
      answer: 'A',
      hintAr: {
        questionExplain: 'السؤال يختبر حساب مدة (عرض) البت الواحد عند سرعة الإرسال الشائعة `9,600 bps` (`Slides 20 & 22`).',
        conceptClue: 'إذا أُرسل `9,600` بت في ثانية واحدة (`1,000,000 μs`)، فكم ميكروثانية يأخذ البت الواحد؟ احسب `1,000,000 / 9,600`.',
        watchOut: 'انتبه لوحدة القياس! الميكروثانية (`μs`) أصغر ألف مرة من الملي ثانية (`ms`)، و `52 μs` هي **نصف** عرض البت لا عرضه الكامل!'
      },
      whyEn: 'Slides 20 and 22 calculate the bit width at 9,600 bps as 1 / 9600 s = 0.00010417 s ≈ 104 microseconds (104 μs).',
      explanationAr: {
        questionExplain: 'يختبر السؤال حساب عرض البت الواحد في `UART` عند سرعة `9,600 bps` والوحدة الصحيحة له (`Slides 20 & 22`).',
        summary: 'عند سرعة `9,600 bps` يكون عرض البت الواحد يساوي `1 / 9600` ثانية، أي حوالي `104` ميكروثانية (`104 μs`).',
        details: [
          'سرعة النقل `Transmission speed` تُقاس بـ `bits per second (bps)` ويجب اتفاق المرسل والمستقبل عليها مسبقاً لتجنب أخطاء التواصل (`Slide 20`).',
          'بما أن `9,600` بت تُرسل في `1` ثانية (`10^6 μs`)، فإن مدة البت الواحد هي: `1 / 9600 = 0.000104166... s ≈ 104.17 μs ≈ 104 microseconds`.',
          'يظهر هذا الرقم صراحةً في معادلة `Slide 20` وفي الرسم التوضيحي `104 uSec` في `Slide 22`.'
        ],
        whyOthersWrong: '• الاختيار (B): خاطئ بسبب خطأ كبير في الوحدة؛ `104 ms` أكبر بألف مرة من `104 μs` وتقابل سرعة تقارب `9.6 bps` فقط!\n• الاختيار (C): خاطئ لأنه لم يحسب المقلوب `1 / 9600` بل وضع `9600` كما هي بوحدة الميكروثانية.\n• الاختيار (D): خاطئ لأن `52 μs` تمثل **نصف** مدة البت (`104 / 2`) التي ينتظرها المستقبل للوصول لمنتصف البت الأول.'
      }
    },
    {
      num: 18,
      type: 'mcq',
      questionEn: 'At 9,600 bps (bit width ≈ 104 μs), after the Arduino detects the Start Bit and waits 104 μs to reach the first data bit, why does it wait an ADDITIONAL 52 μs (156 μs total) before reading the first data bit?',
      options: {
        A: 'To skip the first data bit completely and read only the second data bit',
        B: 'Because the Stop Bit always occupies 52 μs immediately after the Start Bit',
        C: 'Because the signal may still be stabilizing near the bit boundary/edge, so waiting half a bit (52 μs) lets the receiver sample safely in the MIDDLE of the bit duration',
        D: 'Because the Arduino clock runs at 52 MHz and requires 52 μs to wake up from sleep'
      },
      answer: 'C',
      hintAr: {
        questionExplain: 'السؤال يستفسر عن السبب الهندسي لانتظار `52 μs` إضافية بعد الـ `104 μs` الأولى (أي القراءة عند `156 μs`) قبل التقاط قيمة أول بت بيانات (`Slides 21 & 23`).',
        conceptClue: 'تأمل الرقمين: `104 μs` هو عرض بت كامل (ينقلك من بداية بت البداية إلى **بداية** أول بت بيانات)، و `52 μs` هو **نصف** `104 μs` فينقلك إلى أي نقطة داخل البت الأول؟ ولماذا نتجنب القراءة عند حافة البت مباشرة؟',
        watchOut: 'انتبه: الانتظار الإضافي `52 μs` لا يتخطى البت الأول، بل يضع لحظة القراءة في قلب البت الأول (`Middle of the bit duration`) بعيداً عن منطقة عدم الاستقرار عند الانتقال!'
      },
      whyEn: 'Slides 21 and 23 explain that after 104 μs the receiver reaches the start of the first data bit, where the signal might still be stabilizing; waiting an extra 52 μs (half a bit) places sampling in the middle of the bit duration (156 μs) for accurate reception.',
      explanationAr: {
        questionExplain: 'يختبر السؤال فهمك الدقيق لتقنية أخذ العينات في منتصف البت `Mid-bit sampling` في استقبال `UART` (`Slides 21 & 23`).',
        summary: 'ينتظر المستقبل `52 μs` إضافية (نصف عرض البت) ليصل إلى **منتصف** مدة أول بت بيانات (`104 + 52 = 156 μs`) لأن الإشارة عند بداية البت قد تكون ما تزال في طور الاستقرار.',
        details: [
          'بمجرد اكتشاف بت البداية `Start bit`، يبدأ الأردوينو عدّ الزمن (`Slide 21`).',
          'بعد `104 μs` ينتهي بت البداية ويبدأ أول بت بيانات؛ لكن عند الحافة الفاصلة قد تكون الإشارة الكهربائية ما تزال تستقر `Still be stabilizing`.',
          'لذلك ينتظر المستقبل نصف مدة بت إضافية (`104 / 2 = 52 μs`) ليقرأ القيمة عند `104 + 52 = 156 μs` أي في منتصف البت الأول تماماً لضمان قراءة دقيقة.'
        ],
        whyOthersWrong: '• الاختيار (A): خاطئ لأن `156 μs` تقع في منتصف البت الأول (`104` إلى `208 μs`) ولا تتخطاه إلى البت الثاني.\n• الاختيار (B): خاطئ لأن بت التوقف `Stop Bit` يأتي في نهاية الحزمة وعرضه `104 μs` وليس `52 μs`.\n• الاختيار (D): خاطئ لأن ساعة الأردوينو ترددها `16 MHz` لا `52 MHz`، ورقم `52 μs` هو بالضبط نصف عرض البت `104 / 2`.'
      }
    },
    {
      num: 19,
      type: 'mcq',
      questionEn: 'Continuing the 9,600 bps reception example (Slides 21 & 23): once the receiver reads the middle of the first data bit at 156 μs after the Start Bit edge, what interval does it wait for each subsequent bit, and at what times are the 2nd and 3rd data bits sampled?',
      options: {
        A: 'It waits 52 μs each time → 2nd bit at 208 μs, 3rd bit at 260 μs',
        B: 'It waits 156 μs each time → 2nd bit at 312 μs, 3rd bit at 468 μs',
        C: 'It waits 208 μs each time → 2nd bit at 364 μs, 3rd bit at 572 μs',
        D: 'It waits 104 μs each time → 2nd bit at 260 μs, 3rd bit at 364 μs'
      },
      answer: 'D',
      hintAr: {
        questionExplain: 'مسألة متابعة على توقيت استقبال `UART` بسرعة `9,600 bps`: بعد أن أخذنا عينة من **منتصف** البت الأول عند `156 μs`، كم ننتظر للوصول إلى **منتصف** البت الثاني ثم **منتصف** البت الثالث؟',
        conceptClue: 'تذكّر آخر نقطة في `Slides 21 & 23`: للانتقال من منتصف بت إلى منتصف البت التالي، المسافة الزمنية تساوي عرض بت **كامل** (`104 μs`)! احسب `156 + 104` ثم `+ 104`.',
        watchOut: 'فخ متكرر جداً: إضافة `52 μs` تتم **مرة واحدة فقط** للوصول لمنتصف البت الأول؛ بعد ذلك كل القفزات المتتالية بين مراكز البتات تكون بمقدار `104 μs` كاملة (وليس `52` ولا `156`)!'
      },
      whyEn: 'Slides 21 and 23 state that after sampling the middle of bit 1 (at 104 + 52 = 156 μs), the receiver counts 104 μs intervals to reach the middle of bit 2 (156 + 104 = 260 μs), bit 3 (260 + 104 = 364 μs), and all subsequent bits.',
      explanationAr: {
        questionExplain: 'يختبر السؤال استيعابك الكامل للجدول الزمني لأخذ العينات في استقبال `UART` عند `9,600 bps` (`Slides 21 & 23`).',
        summary: 'بعد قراءة منتصف البت الأول عند `156 μs`، ينتظر المستقبل `104 μs` في كل خطوة لاحقة ليقرأ منتصف البت الثاني عند `260 μs` ومنتصف البت الثالث عند `364 μs`.',
        details: [
          'لحظة قراءة منتصف البت الأول: `104 + 52 = 156 μs` (منتصف الفترة `[104, 208]`).',
          'بما أن المسافة بين منتصف أي بت ومنتصف البت الذي يليه تساوي عرض بت كامل (`104 μs`)، ينص `Slide 21`: `It again counts 104 microseconds to reach the middle of the second bit, reads the second bit, and repeats the process`.',
          'لحظة قراءة منتصف البت الثاني: `156 + 104 = 260 μs` (منتصف الفترة `[208, 312]`).',
          'لحظة قراءة منتصف البت الثالث: `260 + 104 = 364 μs` (منتصف الفترة `[312, 416]`).'
        ],
        whyOthersWrong: '• الاختيار (A): خاطئ لأن انتظار `52 μs` سينقل المستقبل إلى الحد الفاصل `208 μs` (منطقة غير مستقرة) بدلاً من منتصف البت الثاني.\n• الاختيار (B): خاطئ لأن إضافة `156 μs` كل مرة ستتجاوز نصف بت إضافي في كل خطوة فتضيع تزامن البتات.\n• الاختيار (C): خاطئ لأن انتظار `208 μs` (بتين كاملين) سيتخطى البت الثاني تماماً!'
      }
    },
    {
      num: 20,
      type: 'mcq',
      questionEn: 'Applying the same UART timing principle to a slower transmission speed of 4,800 bps, what is the approximate duration of one bit, and how long after the Start Bit edge does the receiver sample the middle of the first data bit?',
      options: {
        A: 'Bit duration ≈ 104 μs; first data bit sampled at ≈ 156 μs',
        B: 'Bit duration ≈ 208 μs; first data bit sampled at ≈ 312 μs (208 + 104 μs)',
        C: 'Bit duration ≈ 52 μs; first data bit sampled at ≈ 78 μs',
        D: 'Bit duration ≈ 480 μs; first data bit sampled at ≈ 720 μs'
      },
      answer: 'B',
      hintAr: {
        questionExplain: 'مسألة تطبيقية جديدة على نفس قوانين توقيت `UART` (`Slides 20–21`) ولكن عند سرعة `4,800 bps` بدلاً من `9,600 bps`.',
        conceptClue: 'احسب أولاً عرض البت `T_bit = 1 / 4800 s` (لاحظ أن `4,800` هي نصف `9,600`، إذن مدة البت ستكون ضعف `104 μs`!). ثم احسب لحظة قراءة منتصف البت الأول: `T_bit + (T_bit / 2) = 1.5 × T_bit`.',
        watchOut: 'تأكّد من علاقة التناسب العكسي: تقليل سرعة النقل للنصف (`4,800` بدلاً من `9,600`) يُضاعف مدة البت ولا ينصّفها!'
      },
      whyEn: 'At 4,800 bps, bit duration = 1 / 4800 s ≈ 208.33 μs (≈ 208 μs). Half a bit ≈ 104.17 μs (≈ 104 μs), so the middle of the first data bit is sampled at 1.5 × 208.33 ≈ 312.5 μs (≈ 312 μs).',
      explanationAr: {
        questionExplain: 'يختبر السؤال قدرتك على تعميم حسابات توقيت `UART` (`Slides 20–21`) على سرعة نقل مختلفة (`4,800 bps`).',
        summary: 'عند سرعة `4,800 bps` يساوي عرض البت حوالي `208 μs`، ويأخذ المستقبل عينة منتصف البت الأول بعد `208 + 104 = 312 μs` (بدقة `312.5 μs`).',
        details: [
          'الخطوة `1` — حساب عرض البت الواحد: `T_bit = 1 / 4800 s = 0.00020833 s ≈ 208.3 μs ≈ 208 μs` (ضعف `104 μs` لأن السرعة انخفضت للنصف).',
          'الخطوة `2` — حساب نصف عرض البت للوصول للمنتصف: `T_bit / 2 ≈ 208.33 / 2 ≈ 104.17 μs ≈ 104 μs`.',
          'الخطوة `3` — توقيت أخذ عينة منتصف البت الأول: `T_bit + (T_bit / 2) = 208 + 104 = 312 μs` (وبدقة تامة `1.5 / 4800 = 312.5 μs`).',
          'بعد ذلك ينتظر المستقبل `208 μs` بين كل بت والذي يليه.'
        ],
        whyOthersWrong: '• الاختيار (A): خاطئ لأن هذه أرقام سرعة `9,600 bps` لا `4,800 bps`.\n• الاختيار (C): خاطئ لأن `52 μs` و `78 μs` تخصان سرعة `19,200 bps` (ضعف `9,600` لا نصفها).\n• الاختيار (D): خاطئ لأنه أخطأ في القسمة وحسب `480 μs` بدلاً من `1 / 4800`.'
      }
    },
    {
      num: 21,
      type: 'tf',
      questionEn: 'True or False: When sending the letter "A" in binary from a computer to an Arduino, the 8-bit binary representation is 01000001, where a HIGH signal represents 1 and a LOW signal represents 0.',
      options: { T: 'True (صح)', F: 'False (غلط)' },
      answer: 'T',
      hintAr: {
        questionExplain: 'العبارة تتحقق من تمثيل الحرف `A` ثنائياً (`01000001`) ومن أن الإشارة `HIGH` تمثل `1` والإشارة `LOW` تمثل `0`.',
        conceptClue: 'تذكّر `Slides 2–3`: عدّ خانات `01000001` وتحقق من قيمته العشرية (`65`) ومن مفتاح الإشارات في أعلى `Slide 3`.',
        watchOut: 'افحص الرقم الثنائي خانة بخانة (`0` ثم `1` ثم خمسة أصفار ثم `1`) وتأكّد من عدم عكس `HIGH` و `LOW`.'
      },
      whyEn: 'True (Slides 2–3): Letter A converts to the 8-bit binary number 01000001, with HIGH = 1 and LOW = 0.',
      explanationAr: {
        questionExplain: 'تختبر العبارة التمثيل الثنائي والكهربائي لمثال الحرف `A` الوارد في `Slides 2–3`.',
        summary: 'العبارة صحيحة (True — صح): التمثيل الثنائي للحرف `A` هو `01000001` (ثماني بتات)، ويمثل `HIGH` القيمة `1` ويمثل `LOW` القيمة `0`.',
        details: [
          'في `Slide 3` يظهر على شاشة الحاسوب الرقم الثنائي `01000001` مع القاعدة في الأعلى `0 = LOW` و `1 = HIGH`.',
          'في `Slide 2` يُذكر صراحةً أن الحرف `A` يُحوّل لثماني بتات وأن `A HIGH signal represents a one, and a LOW signal represents a zero`.'
        ],
        whyOthersWrong: 'الاختيار (False — غلط) خاطئ لأن كلاً من التمثيل الثنائي للحرف `A` (`01000001`) وقاعدة الجهد (`HIGH = 1, LOW = 0`) صحيحان تماماً وفق `Slides 2–3`.'
      }
    },
    {
      num: 22,
      type: 'tf',
      questionEn: 'True or False: Transmitting 32-bit data using parallel communication requires only a single wire because all 32 bits travel one after another along the same cable.',
      options: { T: 'True (صح)', F: 'False (غلط)' },
      answer: 'F',
      hintAr: {
        questionExplain: 'العبارة تزعم أن إرسال بيانات `32-bit` بالتواصل المتوازي `Parallel Communication` يحتاج سلكاً واحداً فقط لأن البتات تسير بالتتابع.',
        conceptClue: 'تذكّر الفارق بين `Slide 4` و `Slide 5`: كم سلكاً نحتاج في التواصل المتوازي لإرسال `32-bit` معاً؟ وأي نوع هو الذي يرسل البتات واحداً تلو الآخر على سلك واحد؟',
        watchOut: 'العبارة تخلط اسم التواصل المتوازي بوصف التواصل التسلسلي!'
      },
      whyEn: 'False (Slides 2 & 4): Parallel communication requires 32 wires to send 32-bit data simultaneously; sending bits one after another over a single cable is Serial communication.',
      explanationAr: {
        questionExplain: 'تختبر العبارة التفريق الأساسي بين التواصل المتوازي `Parallel` والتواصل التسلسلي `Serial` (`Slides 2, 4, 5`).',
        summary: 'العبارة خاطئة (False — غلط): إرسال `32-bit` بالتواصل المتوازي يتطلب `32` سلكاً لنقلها معاً في نفس اللحظة، أما النقل بالتتابع على سلك واحد فهو التواصل التسلسلي `Serial`.',
        details: [
          'تنص `Slide 2` صراحةً: `If we want to transmit 32-bit data, we will have to use 32 wires` في التواصل المتوازي (كما يظهر في رسم `Slide 4`).',
          'أما ترتيب البتات ونقلها واحداً تلو الآخر عبر كابل واحد فهو تعريف التواصل التسلسلي `Serial communication` (`Slides 2 & 5`).'
        ],
        whyOthersWrong: 'الاختيار (True — صح) خاطئ لأن العبارة نسبت آلية السلك الواحد المتتابع (الخاصة بـ `Serial`) إلى التواصل المتوازي `Parallel`.'
      }
    },
    {
      num: 23,
      type: 'tf',
      questionEn: 'True or False: When a shared clock signal synchronizes a sender and receiver as described in Lecture 6, the sender transmits data on each rising edge of the clock, and the receiver reads the data on each falling edge.',
      options: { T: 'True (صح)', F: 'False (غلط)' },
      answer: 'T',
      hintAr: {
        questionExplain: 'العبارة تصف توقيت الإرسال والاستقبال في التواصل المزوّد بساعة مشتركة: المرسل يرسل عند الحافة الصاعدة `Rising edge`، والمستقبل يقرأ عند الحافة الهابطة `Falling edge`.',
        conceptClue: 'راجع النقطة الثالثة في `Slide 6` والأسهم المرسومة في `Slides 8–9`.',
        watchOut: 'تحقق أن الحافة الصاعدة منسوبة للمرسل والهابطة للمستقبل دون أي تبديل.'
      },
      whyEn: 'True (Slides 6, 8, 9): The sender outputs data at each rising edge of the clock signal, and the receiver samples/reads it at each falling edge.',
      explanationAr: {
        questionExplain: 'تختبر العبارة دور حواف الساعة `Rising edge` و `Falling edge` في تزامن الإرسال والاستقبال (`Slides 6, 8, 9`).',
        summary: 'العبارة صحيحة (True — صح): يرسل المرسل البيانات عند كل حافة صاعدة `Rising edge` للساعة، بينما يقرأها المستقبل عند كل حافة هابطة `Falling edge`.',
        details: [
          'النص الحرفي في `Slide 6`: `The sender will send data at each rising edge of the clock signal. Meanwhile, the receiver will read that data from the data line at each falling edge of the signal`.',
          'يؤكد الرسمان في `Slide 8` (المرسل مع أسهم صاعدة) و `Slide 9` (الأردوينو المستقبل مع أسهم هابطة) هذه الآلية.'
        ],
        whyOthersWrong: 'الاختيار (False — غلط) خاطئ لأن العبارة تنقل قاعدة التزامن بالحواف بدقة مطابقة لـ `Slides 6, 8, 9`.'
      }
    },
    {
      num: 24,
      type: 'tf',
      questionEn: 'True or False: When transmitting 8-bit data at the same clock frequency, serial communication is 8 times faster than parallel communication because it uses fewer wires.',
      options: { T: 'True (صح)', F: 'False (غلط)' },
      answer: 'F',
      hintAr: {
        questionExplain: 'العبارة تدّعي أن التواصل التسلسلي أسرع `8` مرات من المتوازي عند نقل `8` بتات لأنه يستخدم أسلاكاً أقل.',
        conceptClue: 'قارن بين إرسال `8` بتات معاً في نبضة ساعة واحدة (متوازي) وبين إرسال بت واحد في كل نبضة على `8` نبضات (تسلسلي): أيهما أسرع وأيهما أبطأ بـ `8` مرات؟',
        watchOut: 'انتبه لكلمة `faster` مقابل `slower`! قلة الأسلاك تجعل التسلسلي أرخص وأكفأ لمسافات طويلة، لكنها تجعله أبطأ في نقل الـ `8` بتات بنفس الساعة.'
      },
      whyEn: 'False (Slide 7): For 8-bit data under the same clock, serial communication is 8 times SLOWER (not faster) than parallel communication, because serial needs 8 clock pulses while parallel needs only 1.',
      explanationAr: {
        questionExplain: 'تختبر العبارة المقارنة الزمنية بين التواصل المتوازي والتسلسلي لبيانات `8-bit` (`Slide 7`).',
        summary: 'العبارة خاطئة (False — غلط): التواصل التسلسلي لـ `8` بتات يكون **أبطأ** `8` مرات من المتوازي وليس أسرع، لأنه يحتاج `8` نبضات ساعة مقابل نبضة واحدة فقط للمتوازي.',
        details: [
          'تنص `Slide 7` حرفياً: `As this process repeats for eight bits, serial communication ends up being eight times slower than parallel communication in this scenario`.',
          'ميزة قلة الأسلاك في التواصل التسلسلي تخفض التكلفة والتداخل وتدعم المسافات الطويلة، لكنها لا تزيد سرعة النقل مقارنةً بثمانية أسلاك متوازية على نفس تردد الساعة.'
        ],
        whyOthersWrong: 'الاختيار (True — صح) خاطئ لأنه قلب النسبة من `8 times slower` إلى `8 times faster`.'
      }
    },
    {
      num: 25,
      type: 'tf',
      questionEn: 'True or False: I2C and SPI are asynchronous serial protocols that operate without any shared clock signal, whereas UART is a synchronous protocol requiring a shared clock line.',
      options: { T: 'True (صح)', F: 'False (غلط)' },
      answer: 'F',
      hintAr: {
        questionExplain: 'العبارة تصنف `I2C` و `SPI` كبروتوكولات غير متزامنة بدون ساعة مشتركة، وتصنف `UART` كبروتوكول متزامن يتطلب سلك ساعة مشتركاً.',
        conceptClue: 'انظر لحرف `A` في `UART` (`Universal Asynchronous...`)، وتذكّر تصنيف `Slide 12`: أي البروتوكولات متزامن `Synchronous` وأيها غير متزامن `Asynchronous`؟',
        watchOut: 'انتبه للقلب الكامل بين الفئتين في العبارة!'
      },
      whyEn: 'False (Slide 12): It is the exact opposite—I2C and SPI are SYNCHRONOUS protocols using a shared clock signal, while UART is an ASYNCHRONOUS protocol with no shared clock signal.',
      explanationAr: {
        questionExplain: 'تختبر العبارة التمييز بين البروتوكولات التسلسلية المتزامنة (`I2C, SPI`) وغير المتزامنة (`UART`) من `Slide 12`.',
        summary: 'العبارة خاطئة (False — غلط): العكس هو الصحيح؛ فبروتوكولا `I2C` و `SPI` متزامنان (`Synchronous`) ويستخدمان ساعة مشتركة، بينما `UART` غير متزامن (`Asynchronous`) ولا يستخدم ساعة مشتركة.',
        details: [
          'تذكر `Slide 12` نصاً: في البروتوكولات المتزامنة مثل `I2C` و `SPI` تلعب إشارة الساعة دوراً حيوياً في مزامنة النقل بين المرسل والمستقبل.',
          'بينما في البروتوكولات غير المتزامنة مثل `UART` لا توجد إشارة ساعة مشتركة (`No shared clock signal`).'
        ],
        whyOthersWrong: 'الاختيار (True — صح) خاطئ لأن العبارة عكست تماماً تصنيف كل من `I2C/SPI` و `UART`.'
      }
    },
    {
      num: 26,
      type: 'tf',
      questionEn: 'True or False: In UART communication, the transmission line stays HIGH when the transmitter has no data to send (idle), and drops to LOW to generate the Start Bit.',
      options: { T: 'True (صح)', F: 'False (غلط)' },
      answer: 'T',
      hintAr: {
        questionExplain: 'العبارة تذكر أن خط الإرسال في `UART` يبقى `HIGH` عند السكون (عدم وجود بيانات) ويهبط إلى `LOW` لإرسال بت البداية `Start Bit`.',
        conceptClue: 'تذكّر الموجة في `Slide 13` وشرح `1. Start Bit` في `Slide 15`.',
        watchOut: 'تأكّد من ثبات القاعدة: `Idle = HIGH`، ثم هبوط إلى `LOW` = `Start Bit`.'
      },
      whyEn: 'True (Slides 13 & 15): When idle, the UART transmitter outputs HIGH; when ready to send data, it pulls the line LOW for one bit period as the Start Bit.',
      explanationAr: {
        questionExplain: 'تختبر العبارة حالة الخط الخامل وتوليد بت البداية في بروتوكول `UART` (`Slides 13 & 15`).',
        summary: 'العبارة صحيحة (True — صح): يكون خط الـ `UART` في مستوى `HIGH` أثناء السكون، ويهبط إلى `LOW` لإصدار نبضة بت البداية `Start Bit`.',
        details: [
          'في `Slide 15`: `Normally, when the transmitter has no data to transmit, it outputs a HIGH signal. But when it is ready to send data, it outputs a LOW signal pulse, which is our start bit`.',
          'هذا الانتقال من `HIGH` إلى `LOW` هو ما يلتقطه المستقبل ليبدأ عدّ الزمن وقراءة الحزمة.'
        ],
        whyOthersWrong: 'الاختيار (False — غلط) خاطئ لأن هذا بالضبط ما تنص عليه `Slide 15` وتوضحه موجة `Slide 13`.'
      }
    },
    {
      num: 27,
      type: 'tf',
      questionEn: 'True or False: Every UART data packet must contain exactly 8 data bits and must always include a mandatory parity bit.',
      options: { T: 'True (صح)', F: 'False (غلط)' },
      answer: 'F',
      hintAr: {
        questionExplain: 'العبارة تفترض شرطين صارمين في كل حزمة `UART`: أن تكون بياناتها دائماً `8` بتات بالضبط، وأن يكون بت التكافؤ إجبارياً دائماً.',
        conceptClue: 'تذكّر المخطط الصندوقي في `Slide 14` وعناوين `Slides 15–16`: ما المدى المسموح به لـ `Data Frame`؟ وما الكلمة المكتوبة بين قوسين بجانب `Parity Bit`؟',
        watchOut: 'انتبه لكلمتي `exactly` و `mandatory`! شيوع الـ `8-bit` لا يعني أنها الطول الوحيد، والـ `Parity Bit` ليس إجبارياً.'
      },
      whyEn: 'False (Slides 14–16): UART data frames can be 5, 6, 7, 8, or 9 bits long (8 is merely the most common), and the parity bit is OPTIONAL (0 to 1 bit).',
      explanationAr: {
        questionExplain: 'تختبر العبارة مرونة طول إطار البيانات واختيارية بت التكافؤ في بروتوكول `UART` (`Slides 14–16`).',
        summary: 'العبارة خاطئة (False — غلط): يمكن أن يتراوح طول بتات البيانات في `UART` من `5` إلى `9` بتات (`8` هي الأكثر شيوعاً فقط)، كما أن بت التكافؤ **اختياري** (`0` أو `1` بت) وليس إجبارياً.',
        details: [
          'توضح `Slides 14–15` أن `Data Frame` يمكن أن يكون `5, 6, 7, 8, or 9 bits`، وتُعد `8-bit` الأكثر شيوعاً لا الوحيدة.',
          'توضح `Slides 14 & 16` أن `Parity Bit` اختياري `Optional (0 to 1 bit)`، أي يمكن إرسال حزم `UART` بدونه تماماً.'
        ],
        whyOthersWrong: 'الاختيار (True — صح) خاطئ لأن كلا الشرطين المذكورين غير دقيقين؛ فطول البيانات مرن من `5` إلى `9` بتات وبت التكافؤ اختياري.'
      }
    },
    {
      num: 28,
      type: 'tf',
      questionEn: 'True or False: Under even parity, if the data bits already contain an even number of 1s, the parity bit is set to 0; if they contain an odd number of 1s, the parity bit is set to 1.',
      options: { T: 'True (صح)', F: 'False (غلط)' },
      answer: 'T',
      hintAr: {
        questionExplain: 'العبارة تلخص قاعدة حساب بت التكافؤ في نظام التكافؤ الزوجي `Even Parity` (`Slide 16`).',
        conceptClue: 'جرّب القاعدة ذهنياً على رقمين: لو عندك آحاد زوجية (`2`) وأضفت `0` يبقى المجموع `2` (زوجي). ولو عندك آحاد فردية (`3`) وأضفت `1` يصبح المجموع `4` (زوجي)!',
        watchOut: 'تحقق من اتجاه القاعدتين: هل الهدف النهائي في `Even Parity` هو إجمالي زوجي من الآحاد؟'
      },
      whyEn: 'True (Slide 16): Under even parity, the total number of 1s in the packet must be even—so an already-even count gets parity = 0, and an odd count gets parity = 1.',
      explanationAr: {
        questionExplain: 'تختبر العبارة القاعدة التشغيلية لحساب بت التكافؤ الزوجي `Even Parity` الواردة في `Slide 16`.',
        summary: 'العبارة صحيحة (True — صح): في التكافؤ الزوجي إذا كان عدد الآحاد زوجياً بالفعل يكون بت التكافؤ `0`، وإذا كان فردياً يُضبط على `1` ليصبح الإجمالي زوجياً.',
        details: [
          'تنص النقطتان الأخيرتان في `Slide 16`: `If the total number of ones in the data packet is already even, the parity bit will be zero. If the total number of ones is odd, the parity bit is set to one to ensure that the total number of ones becomes even`.',
          'بذلك يضمن المرسل دائماً أن الحزمة الكاملة تصل للمستقبل بعدد زوجي من الآحاد عند عدم وجود أخطاء.'
        ],
        whyOthersWrong: 'الاختيار (False — غلط) خاطئ لأن العبارة تطابق نص قاعدة `Even Parity` في `Slide 16` بدقة تامة.'
      }
    },
    {
      num: 29,
      type: 'tf',
      questionEn: 'True or False: Including a single parity bit guarantees detection of all transmission errors, even when two bits are corrupted simultaneously during transmission.',
      options: { T: 'True (صح)', F: 'False (غلط)' },
      answer: 'F',
      hintAr: {
        questionExplain: 'العبارة تدّعي أن إضافة بت تكافؤ واحد يضمن اكتشاف **جميع** أخطاء الإرسال حتى لو فسد بتّان في نفس الوقت.',
        conceptClue: 'اختبر ذلك بمثال سريع: لو الحزمة فيها `2` من الآحاد (زوجي) ثم انقلب بتّان من `0` إلى `1` فأصبح فيها `4` آحاد — هل العدد `4` لا يزال زوجياً؟ فهل سيكتشف المستقبل الخطأ؟',
        watchOut: 'انتبه لكلمة `guarantees detection of all` — راجع قيود التكافؤ في `Slide 17`!'
      },
      whyEn: 'False (Slide 17): Parity checking has clear limitations—if more than one bit (e.g., two bits) is corrupted, or if the parity bit itself is corrupted, the receiver may fail to detect the error.',
      explanationAr: {
        questionExplain: 'تختبر العبارة إدراكك لمحدودية بت التكافؤ أمام الأخطاء متعددة البتات (`Slide 17`).',
        summary: 'العبارة خاطئة (False — غلط): لا يضمن بت التكافؤ اكتشاف جميع الأخطاء؛ إذ إذا فسد بتّان (أو عدد زوجي من البتات) معاً أو تلف بت التكافؤ نفسه، فقد يعجز المستقبل عن اكتشاف التلف.',
        details: [
          'يؤكد `Slide 17` أن لطريقة التكافؤ قيوداً: يمكن أن يفسد بت التكافؤ نفسه، أو يفسد أكثر من بت في آن واحد، وفي هذه الحالات قد لا يكتشف المستقبل فساد الحزمة.',
          'رياضياً: انقلاب بتّين يغيّر عدد الآحاد بمقدار `+2` أو `0` أو `-2`، فيبقى العدد زوجياً كما كان ويمر الخطأ دون إنذار.'
        ],
        whyOthersWrong: 'الاختيار (True — صح) خاطئ لأن انقلاب بتّين معاً يحافظ على زوجية عدد الآحاد فلا يتمكن بت التكافؤ الواحد من اكتشاف الخطأ.'
      }
    },
    {
      num: 30,
      type: 'tf',
      questionEn: 'True or False: The Stop Bit at the end of a UART data packet is always indicated by a HIGH signal denoting the completion of the message.',
      options: { T: 'True (صح)', F: 'False (غلط)' },
      answer: 'T',
      hintAr: {
        questionExplain: 'العبارة تذكر أن بت التوقف `Stop Bit` في نهاية حزمة `UART` يُشار إليه دائماً بإشارة `HIGH` تدل على انتهاء الرسالة.',
        conceptClue: 'تذكّر `Slide 18` ورسم حزمة الحرف `A` في `Slide 19`: ما قيمة `Stop Bit` في آخر الحزمة؟',
        watchOut: 'لا تخلط بين `Start Bit` (`LOW`) و `Stop Bit` (`HIGH`).'
      },
      whyEn: 'True (Slide 18): The Stop Bit follows the optional parity bit and is a HIGH signal indicating completion of the message and end of the data packet.',
      explanationAr: {
        questionExplain: 'تختبر العبارة القيمة المنطقية والغرض من بت التوقف `Stop Bit` في `UART` (`Slide 18`).',
        summary: 'العبارة صحيحة (True — صح): بت التوقف في نهاية حزمة `UART` هو إشارة `HIGH` تعلن اكتمال الرسالة ونهاية الحزمة.',
        details: [
          'تنص `Slide 18`: `the next bit is the stop bit, indicated by a HIGH signal denoting the completion of the message and the end of the data packet`.',
          'في مخطط `Slide 19` يظهر بت التوقف بقيمة `1` (`HIGH`) في ختام الحزمة.'
        ],
        whyOthersWrong: 'الاختيار (False — غلط) خاطئ لأن بت التوقف في `UART` يكون دائماً إشارة `HIGH` لتحديد نهاية الحزمة وإعادة الخط لحالة السكون.'
      }
    },
    {
      num: 31,
      type: 'tf',
      questionEn: 'True or False: Because UART is an asynchronous protocol without a shared clock line, the transmitter and receiver do not need to agree on the transmission speed (bps) in advance.',
      options: { T: 'True (صح)', F: 'False (غلط)' },
      answer: 'F',
      hintAr: {
        questionExplain: 'العبارة تفترض أنه بما أن `UART` غير متزامن ولا يملك ساعة مشتركة، فإن المرسل والمستقبل لا يحتاجان للاتفاق مسبقاً على سرعة الإرسال `bps`.',
        conceptClue: 'فكّر بعكس ذلك تماماً: إذا لم توجد إشارة ساعة مشتركة تخبر المستقبل متى يقرأ كل بت، فكيف سيعرف المستقبل أن ينتظر `104 μs` لكل بت ما لم يتفقا على السرعة مسبقاً؟ (`Slide 20`)',
        watchOut: 'غياب الساعة المشتركة هو بالضبط السبب الذي يجعل الاتفاق المسبق على الـ `bps` (وطول البيانات ونوع التكافؤ) **ضرورياً للغاية**!'
      },
      whyEn: 'False (Slide 20): Precisely because there is no shared clock signal, both sender and receiver MUST agree on the same transmission speed (bps) beforehand to avoid communication errors.',
      explanationAr: {
        questionExplain: 'تختبر العبارة شرط الاتفاق المسبق على سرعة الإرسال `bps` في البروتوكولات غير المتزامنة مثل `UART` (`Slide 20`).',
        summary: 'العبارة خاطئة (False — غلط): لتجنب أخطاء التواصل في `UART`، **يجب** أن يتفق المرسل والمستقبل مسبقاً على نفس سرعة النقل `bps` (وكذلك طول البيانات ونوع التكافؤ).',
        details: [
          'النص الصريح في أسفل `Slide 20`: `To avoid errors in communication, both the sender and receiver must agree on the same transmission speed beforehand`.',
          'بما أنه لا يوجد سلك ساعة مشترك، يعتمد المستقبل على السرعة المتفق عليها لحساب عرض البت (مثلاً `104 μs` عند `9,600 bps`) وتحديد مواعيد القراءة بدقة.',
          'إذا اختلفت سرعة المرسل عن سرعة المستقبل فسيقرأ المستقبل البتات في أوقات خاطئة وتظهر بيانات مشوهة.'
        ],
        whyOthersWrong: 'الاختيار (True — صح) خاطئ لأن الاتفاق المسبق على سرعة النقل `bps` شرط أساسي لا غنى عنه في `UART` كما يؤكد `Slide 20`.'
      }
    },
    {
      num: 32,
      type: 'tf',
      questionEn: 'True or False: At a UART transmission speed of 9,600 bps, each bit lasts approximately 104 μs, and after detecting the Start Bit the receiver waits 104 μs plus an extra 52 μs (156 μs total) to sample the middle of the first data bit, then samples every 104 μs thereafter.',
      options: { T: 'True (صح)', F: 'False (غلط)' },
      answer: 'T',
      hintAr: {
        questionExplain: 'العبارة تلخص خطوات التوقيت الكاملة لاستقبال حزمة `UART` عند سرعة `9,600 bps`: عرض البت `104 μs`، والانتظار `104 + 52 = 156 μs` لقراءة منتصف البت الأول، ثم القراءة كل `104 μs`.',
        conceptClue: 'راجع الأرقام الثلاثة مع `Slides 20–23`: هل `1 / 9600 ≈ 104 μs`؟ وهل نصفها `52 μs` ومجموعهما `156 μs`؟ وهل الخطوات التالية كل `104 μs`؟',
        watchOut: 'افحص كل رقم على حدة للتأكد من عدم وجود خطأ مطبعي في الوحدات أو الجمع.'
      },
      whyEn: 'True (Slides 20–23): At 9,600 bps, bit width = 1/9600 ≈ 104 μs; after Start Bit detection, the receiver waits 104 μs + 52 μs (156 μs) to sample the stable middle of data bit 1, then counts 104 μs intervals for each subsequent bit.',
      explanationAr: {
        questionExplain: 'تختبر العبارة إلمامك الكامل بآلية التوقيت وأخذ العينات عند سرعة `9,600 bps` الموضحة في `Slides 20–23`.',
        summary: 'العبارة صحيحة (True — صح): عند `9,600 bps` يبلغ عرض البت `104 μs`، وينتظر المستقبل `104 + 52 = 156 μs` لقراءة منتصف أول بت بيانات، ثم يقرأ كل بت تالٍ بفارق `104 μs`.',
        details: [
          'مدة البت (`Slides 20 & 22`): `1 / 9600 s ≈ 104 μs`.',
          'قراءة البت الأول (`Slides 21 & 23`): ينتظر المستقبل `104 μs` (مدة بت البداية) ثم `52 μs` إضافية (نصف بت) ليصل إلى منتصف البت الأول (`156 μs`) حيث تكون الإشارة مستقرة.',
          'قراءة البتات اللاحقة (`Slides 21 & 23`): يعدّ المستقبل `104 μs` في كل مرة ليصل إلى منتصف البت الثاني (`260 μs`) ثم الثالث (`364 μs`) وهكذا حتى نهاية الحزمة.'
        ],
        whyOthersWrong: 'الاختيار (False — غلط) خاطئ لأن جميع الحسابات والخطوات الزمنية المذكورة مطابقة تماماً لما ورد في `Slides 20–23`.'
      }
    }
  ]
});
