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
  ],
  problems: [
    {
      id: "6.1",
      kind: "notebook",
      slideRef: "Slides 2–11",
      shortLabelAr: "تحويل الحرف A ومقارنة Parallel vs Serial",
      titleEn: "ASCII-to-Binary Conversion ('A' & 32-Bit 'AyAy') and Parallel vs. Serial Wire Count & Clock-Cycle Timing Comparison",
      titleAr: "تحويل الحرف A إلى ثنائي (01000001) ومقارنة التواصل المتوازي Parallel بالتسلسلي Serial في عدد الأسلاك ونبضات الساعة",
      givenEn: "We want to transmit the uppercase letter 'A' (ASCII decimal 65) from a PC to an Arduino UNO (Slides 2–3), and compare scaling up to 16-bit and 32-bit transfers (Slide 4 shows four 8-bit bytes: 01000001, 01111001, 01000001, 01111001). Electrical voltage convention (Slide 3): Logic 0 = LOW, Logic 1 = HIGH. Shared clock synchronization rule (Slides 6, 8–11): the sender places data on the line at each rising edge of the clock, and the receiver reads (samples) the data at each falling edge.",
      requiredEn: "1) Convert letter 'A' (ASCII 65) to its exact 8-bit binary form, map every bit to its parallel wire logic level (Slide 3), and decode the 32-bit word shown on Slide 4. 2) Compare the required number of data wires for 8-bit, 16-bit, and 32-bit transfers in Parallel vs. Serial communication (Slides 2, 4, 5). 3) Trace the shared clock rising/falling edges for 8-bit Parallel (Slides 6, 10–11) vs. 8-bit Serial (Slides 7–9) to prove the exact clock-pulse count and 8× speed ratio.",
      dataBlocks: [
        {
          type: "table",
          headers: ["Parallel Wire (Slide 3 Top → Bottom)", "Bit Index", "Weight (2^i)", "Bit Value ('A')", "Decimal Value", "Electrical Signal"],
          rows: [
            ["Wire 1 (Top)", "b₇ (MSB)", "2⁷ = 128", "0", "0", "LOW"],
            ["Wire 2", "b₆", "2⁶ = 64", "1", "64", "HIGH"],
            ["Wire 3", "b₅", "2⁵ = 32", "0", "0", "LOW"],
            ["Wire 4", "b₄", "2⁴ = 16", "0", "0", "LOW"],
            ["Wire 5", "b₃", "2³ = 8", "0", "0", "LOW"],
            ["Wire 6", "b₂", "2² = 4", "0", "0", "LOW"],
            ["Wire 7", "b₁", "2¹ = 2", "0", "0", "LOW"],
            ["Wire 8 (Bottom)", "b₀ (LSB)", "2⁰ = 1", "1", "1", "HIGH"]
          ]
        },
        {
          type: "table",
          headers: ["Slide 4 Row (32-Bit Parallel Bus)", "8-Bit Binary", "Decimal (ASCII)", "Character", "Wires Needed"],
          rows: [
            ["Byte 1", "01000001", "64 + 1 = 65", "'A'", "8 wires"],
            ["Byte 2", "01111001", "64 + 32 + 16 + 8 + 1 = 121", "'y'", "8 wires"],
            ["Byte 3", "01000001", "64 + 1 = 65", "'A'", "8 wires"],
            ["Byte 4", "01111001", "64 + 32 + 16 + 8 + 1 = 121", "'y'", "8 wires"],
            ["Total (32-bit transfer)", "4 bytes = 32 bits", "—", "\"AyAy\"", "32 parallel wires"]
          ]
        }
      ],
      formulas: [
        {
          labelEn: "8-Bit Binary-to-Decimal Expansion (Slides 2–3)",
          math: "D = Σ_{i=0}^{7} b_i · 2^i = b_7·128 + b_6·64 + b_5·32 + b_4·16 + b_3·8 + b_2·4 + b_1·2 + b_0·1",
          latex: "D = \\sum_{i=0}^{7} b_i \\cdot 2^i = b_7 2^7 + b_6 2^6 + b_5 2^5 + b_4 2^4 + b_3 2^3 + b_2 2^2 + b_1 2^1 + b_0 2^0",
          noteAr: "كل خانة ثنائية `b_i` إما `0` (`LOW`) أو `1` (`HIGH`). الحرف `'A'` كوده `ASCII = 65 = 64 + 1` فيعطينا `01000001`."
        },
        {
          labelEn: "Data Wire Scaling — Parallel vs. Serial (Slides 2, 4–5)",
          math: "W_parallel = N wires (1 wire per bit),   W_serial = 1 data wire   (for N = 8, 16, 32 bits)",
          latex: "W_{\\text{parallel}} = N\\text{ data wires}, \\qquad W_{\\text{serial}} = 1\\text{ data wire} \\quad (N \\in \\{8,\\, 16,\\, 32\\})",
          noteAr: "في التواصل المتوازي نحتاج سلكاً لكل بت (`8` أو `16` أو `32` سلكاً)، بينما التسلسلي ينقل البتات بالتتابع على كابل واحد فقط."
        },
        {
          labelEn: "Clock Pulses & Relative Speed Ratio for N-Bit Transfer (Slides 6–11)",
          math: "C_parallel = 1 clock pulse,   C_serial = N clock pulses,   Speed Ratio = C_serial / C_parallel = N×",
          latex: "C_{\\text{parallel}} = 1\\text{ clock pulse}, \\qquad C_{\\text{serial}} = N\\text{ clock pulses}, \\qquad \\text{Speed Ratio} = \\frac{C_{\\text{serial}}}{C_{\\text{parallel}}} = N\\times",
          noteAr: "على نفس تردد الساعة المشتركة: المتوازي ينقل الـ `8` بتات كلها في نبضة ساعة واحدة، والتسلسلي يحتاج `8` نبضات، فيكون التسلسلي أبطأ `8` مرات."
        }
      ],
      examSteps: [
        {
          titleEn: "Step 1: Convert Letter 'A' (ASCII 65) & Slide 4's 'y' (ASCII 121) to 8-Bit Binary (Slides 2–4)",
          textEn: "Express 65 as a sum of powers of two (128, 64, 32, 16, 8, 4, 2, 1) to obtain the 8-bit binary code for 'A', and verify the second byte 01111001 shown on Slide 4.",
          math: "65 = 64 + 1 = 2^6 + 2^0  ⇒  'A' = (01000001)_2   |   (01111001)_2 = 64 + 32 + 16 + 8 + 1 = 121 = 'y'",
          latex: "\\begin{aligned} \\text{'A'}:\\; 65_{10} &= 0\\cdot 128 + 1\\cdot 64 + 0\\cdot 32 + 0\\cdot 16 + 0\\cdot 8 + 0\\cdot 4 + 0\\cdot 2 + 1\\cdot 1 = (01000001)_2 \\\\ \\text{'y'}:\\; (01111001)_2 &= 64 + 32 + 16 + 8 + 1 = 121_{10} \\end{aligned}",
          table: null
        },
        {
          titleEn: "Step 2: Compare Wire Count & Clock-Pulse Scaling for 8-Bit, 16-Bit & 32-Bit Data (Slides 2, 4, 5, 7)",
          textEn: "Parallel communication scales linearly in wire count (1 wire per bit) while keeping transfer time at 1 clock pulse; serial communication stays at 1 data wire while scaling linearly in clock pulses.",
          math: "8-bit: 8 wires (1 pulse) vs 1 wire (8 pulses, 8× slower) | 16-bit: 16 wires vs 1 wire (16 pulses) | 32-bit: 32 wires vs 1 wire (32 pulses)",
          latex: "\\text{For } N = 8\\text{ bits}: \\quad \\frac{C_{\\text{serial}}}{C_{\\text{parallel}}} = \\frac{8}{1} = 8\\times\\text{ slower}, \\qquad \\text{Wires saved} = 8 - 1 = 7\\text{ wires}",
          table: {
            type: "table",
            headers: ["Data Width (N)", "Parallel Data Wires", "Serial Data Wires", "Parallel Clock Pulses", "Serial Clock Pulses", "Serial vs. Parallel Speed"],
            rows: [
              ["8-bit (Slide 3 & 5)", "8 wires", "1 wire", "1 clock pulse", "8 clock pulses", "8× slower"],
              ["16-bit (Slide 2)", "16 wires", "1 wire", "1 clock pulse", "16 clock pulses", "16× slower"],
              ["32-bit (Slide 4)", "32 wires", "1 wire", "1 clock pulse", "32 clock pulses", "32× slower"]
            ]
          }
        },
        {
          titleEn: "Step 3: Trace Parallel Clock Synchronization — All 8 Bits in 1 Clock Pulse (Slides 6, 10–11)",
          textEn: "On the 1st rising edge of the shared clock (Slide 10), the PC drives all 8 parallel wires simultaneously with 01000001 (LOW, HIGH, LOW, LOW, LOW, LOW, LOW, HIGH) and holds them stable until the next rising edge. On the 1st falling edge (Slide 11), the Arduino samples all 8 wires together—completing the entire byte in just 1 clock pulse.",
          math: "1st Rising Edge (Slide 10): PC outputs all 8 bits [0,1,0,0,0,0,0,1]  →  1st Falling Edge (Slide 11): Arduino reads all 8 bits  ⇒  C_parallel = 1 pulse",
          latex: "\\text{Pulse } 1\\text{ (Rising)} \\xrightarrow{\\text{PC drives } 8\\text{ lines}} [0,1,0,0,0,0,0,1] \\xrightarrow{\\text{Pulse } 1\\text{ (Falling)}} \\text{Arduino reads } (01000001)_2 \\implies C_{\\text{parallel}} = 1",
          table: null
        },
        {
          titleEn: "Step 4: Trace Serial Clock Synchronization — 1 Bit per Clock Pulse (Slides 5, 7–9)",
          textEn: "In serial communication, the PC places only 1 bit onto the single data cable at each rising edge (Slide 8) and the Arduino samples that bit at the immediately following falling edge (Slide 9). Repeating for all 8 bits of 'A' (01000001) requires 8 clock pulses—making serial 8× slower than 8-bit parallel, yet preferred in practice due to 4 advantages (Slide 7): lower cost, fewer wires, reduced interference, and long-distance transmission.",
          math: "8 bits × (1 bit / clock pulse) = 8 clock pulses  ⇒  Serial is 8 times slower than 8-bit Parallel at the same clock frequency",
          latex: "C_{\\text{serial}} = 8\\text{ bits} \\times \\frac{1\\text{ clock pulse}}{1\\text{ bit}} = 8\\text{ clock pulses} = 8 \\times C_{\\text{parallel}}",
          table: {
            type: "table",
            headers: ["Clock Pulse #", "Rising Edge Action (PC Sender — Slide 8)", "Bit on Single Cable", "Signal Level", "Falling Edge Action (Arduino Receiver — Slide 9)"],
            rows: [
              ["Pulse 1", "Outputs 1st bit (b₇)", "0", "LOW", "Samples 0 (1/8 received)"],
              ["Pulse 2", "Outputs 2nd bit (b₆)", "1", "HIGH", "Samples 1 (2/8 received)"],
              ["Pulse 3", "Outputs 3rd bit (b₅)", "0", "LOW", "Samples 0 (3/8 received)"],
              ["Pulse 4", "Outputs 4th bit (b₄)", "0", "LOW", "Samples 0 (4/8 received)"],
              ["Pulse 5", "Outputs 5th bit (b₃)", "0", "LOW", "Samples 0 (5/8 received)"],
              ["Pulse 6", "Outputs 6th bit (b₂)", "0", "LOW", "Samples 0 (6/8 received)"],
              ["Pulse 7", "Outputs 7th bit (b₁)", "0", "LOW", "Samples 0 (7/8 received)"],
              ["Pulse 8", "Outputs 8th bit (b₀)", "1", "HIGH", "Samples 1 (8/8 complete = 01000001)"]
            ]
          }
        }
      ],
      finalAnswerEn: "'A' = 65_10 = (01000001)_2 (HIGH = 1, LOW = 0). Parallel uses 8 wires and 1 clock pulse (16 wires for 16-bit, 32 wires for 32-bit); Serial uses 1 data wire and 8 clock pulses (8× slower for 8-bit), with Sender on Rising Edge and Receiver on Falling Edge.",
      finalAnswerLatex: "\\text{'A'} = (01000001)_2, \\quad W_{\\text{par}} = 8\\;(C=1) \\;\\text{ vs. }\\; W_{\\text{ser}} = 1\\;(C=8,\\; 8\\times\\text{ slower})",
      finalAnswerAr: "الحرف `'A'` يساوي `65` عشرياً أي `01000001` ثنائياً (`1 = HIGH` و `0 = LOW`). التواصل المتوازي ينقل الـ `8` بتات عبر `8` أسلاك في نبضة ساعة واحدة (`1 clock pulse`)، بينما التسلسلي ينقلها عبر سلك واحد في `8` نبضات ساعة (`8 clock pulses`) فيكون أبطأ `8` مرات، لكنه الأفضل عملياً لقلة الأسلاك والتكلفة والتداخل ودعم المسافات الطويلة.",
      explanationAr: {
        overview: "المثال التمهيدي ده بيغطي أول `11` سلايد في المحاضرة بالكامل: إزاي الحرف `'A'` بيتحوّل لـ `8` بتات كهربائية (`HIGH/LOW`)، ليه التواصل المتوازي `Parallel` بيضرب في عدد الأسلاك مع `16-bit` و `32-bit` (زي رسمة `Slide 4` اللي فيها `4` بايتات `01000001` و `01111001` = `" + "AyAy" + "` محتاجة `32` سلك!)، وإزاي الساعة المشتركة `Clock` بتثبت إن التسلسلي أبطأ `8` مرات بالضبط.",
        steps: [
          "الخطوة 1: نفك كود `ASCII` للحرف `'A'` وهو `65` إلى مجموع قوى الاثنين: `65 = 64 + 1 = 2^6 + 2^0`، فنضع `1` عند `b₆` و `b₀` وباقي الخانات أصفار ← `01000001`. وبنفس القاعدة على `Slide 3`: `0 = LOW` و `1 = HIGH`.",
          "الخطوة 2: في التواصل المتوازي (`Slides 2–4`) كل بت محتاج سلك مخصوص، يبقى `8-bit → 8 wires` و `16-bit → 16 wires` و `32-bit → 32 wires` (أكبر حتى من عدد أرجل الـ Arduino UNO!). أما التسلسلي (`Slide 5`) فبيحتاج كابل بيانات واحد فقط مهما زاد عدد البتات.",
          "الخطوة 3: عشان نزامن المرسل والمستقبل بساعة مشتركة (`Slides 6, 8–9`): المرسل يحط البيانات عند الحافة الصاعدة `Rising Edge` (الأسهم لفوق في `Slide 8`)، وتفضل ثابتة لحد ما المستقبل يقرأها عند الحافة الهابطة `Falling Edge` (الأسهم لتحت في `Slide 9`) عشان تكون استقرت.",
          "الخطوة 4: في المتوازي (`Slides 10–11`) كل الـ `8` بتات بتطلع سوا في أول `Rising Edge` وتتقرأ سوا في أول `Falling Edge` = `1` نبضة ساعة فقط! أما في التسلسلي (`Slide 7`) بنبعت بت واحد في كل نبضة، يبقى لـ `8` بتات محتاجين `8` نبضات ساعة ← أبطأ `8×` مرات، لكن التسلسلي بيكسب في `4` نقط: `Lower cost`, `Fewer wires`, `Reduced interference`, `Long distances`."
        ],
        examTip: "أكبر فخّين في الامتحان على الجزء ده: (1) أوعى تعكس الحواف! المرسل دايماً على `Rising Edge` والمستقبل دايماً على `Falling Edge`. (2) لو السؤال قال لك التواصل التسلسلي أسرع `8` مرات عشان أسلاكه أقل ← غلط! قلة الأسلاك بتخليه **أبطأ** `8` مرات لنقل `8` بتات على نفس الساعة، لكنها بتخليه أرخص وأكفأ لمسافات طويلة."
      }
    },
    {
      id: "6.2",
      kind: "notebook",
      slideRef: "Slides 13–19",
      shortLabelAr: "تركيب حزمة UART وحساب Parity وكشف الأخطاء",
      titleEn: "Complete UART Data Packet Framing ('A' = 01000001 & Slide 13 Waveform), Even/Odd Parity Calculation & Error-Detection Trace",
      titleAr: "بناء حزمة UART الكاملة للحرف A (01000001) وحساب بت التكافؤ الزوجي والفردي وتتبع كشف خطأ انقلاب البت",
      givenEn: "A PC transmits the 8-bit letter 'A' (01000001_2) to an Arduino UNO using asynchronous UART (no shared clock line) with: Idle = HIGH (1), Start Bit = 1 bit (LOW = 0), Data Frame = 8 bits (allowed range: 5 to 9 bits), Optional Parity Bit = 1 bit (Even Parity agreed in advance), and Stop Bit = 1 bit (HIGH = 1) (Slides 14–19). Also verify the typical 7-bit data UART waveform shown on Slide 13 (data bits 1100101, parity = 0), compare Even vs. Odd parity for an odd-weight byte 'C' (01000011_2), and trace the Slide 17 corruption scenarios.",
      requiredEn: "1) Determine the exact packet bit-length range and total packet length for 'A' (Slide 19). 2) Compute Even and Odd parity bits for 'A' (01000001_2), Slide 13's 7-bit data (1100101_2), and 'C' (01000011_2). 3) Construct the complete 11-bit UART packet for 'A' bit-by-bit (matching both chronological LSB-first transmission order and Slide 19's left-to-right visual diagram). 4) Trace single-bit corruption (0 → 1) vs. two-bit and parity-bit corruption limitations (Slide 17).",
      dataBlocks: [
        {
          type: "table",
          headers: ["UART Packet Field (Slides 14 & 18)", "Allowed Length", "Logic Level / Rule", "Value for 'A' (Slide 19)"],
          rows: [
            ["Idle State (Before/After Packet)", "Continuous", "HIGH (1) when no data is sent", "HIGH (1)"],
            ["1. Start Bit", "1 bit (fixed)", "LOW (0) pulse: alerts receiver", "0 (LOW)"],
            ["2. Data Frame (Data Bits)", "5, 6, 7, 8, or 9 bits (8 most common)", "Actual binary payload (agreed in advance)", "01000001 (8 bits)"],
            ["3. Parity Bit (Optional)", "0 or 1 bit", "Even or Odd parity (agreed in advance)", "0 (Even Parity)"],
            ["4. Stop Bit", "1 bit (in Lecture 6)", "HIGH (1): marks end of packet", "1 (HIGH)"]
          ]
        },
        {
          type: "code",
          content: "Slide 19 Visual Packet Traveling PC ───► Arduino (11 bits total):\n\n  Stop  Parity        Data Bits (MSB ← LSB)         Start  Idle\n   │      │      ┌──────────────────────────────┐     │      │\n  [1]    [0]    [0] [1] [0] [0] [0] [0] [0] [1]      [0]   ──1──\n  <─── Sent LAST                        Sent FIRST ───►  (Arrives at Arduino first)\n\nChronological TX Order (t = 0 → end):\n  Idle(1) → Start(0) → b0(1) b1(0) b2(0) b3(0) b4(0) b5(0) b6(1) b7(0) → Parity(0) → Stop(1) → Idle(1)"
        }
      ],
      formulas: [
        {
          labelEn: "Total UART Packet Length (Slides 14, 18–19)",
          math: "N_packet = 1 (Start) + N_data + N_parity + 1 (Stop),   where N_data ∈ {5,6,7,8,9}, N_parity ∈ {0,1}",
          latex: "N_{\\text{packet}} = 1\\;(\\text{Start}) + N_{\\text{data}} + N_{\\text{parity}} + 1\\;(\\text{Stop}), \\qquad N_{\\text{data}} \\in \\{5,6,7,8,9\\},\\; N_{\\text{parity}} \\in \\{0,1\\}",
          noteAr: "أقل طول حزمة ممكن `7` بتات (`1+5+0+1`)، والطول الشائع بدون تكافؤ `10` بتات (`8N1`)، ومع التكافؤ في مثال `'A'` بـ `Slide 19` يساوي `11` بتاً (`8E1`)."
        },
        {
          labelEn: "Even Parity & Odd Parity Bit Calculation (Slide 16)",
          math: "Let k = number of 1s in Data Bits:   P_even = k mod 2 (0 if k even, 1 if k odd);   P_odd = 1 − (k mod 2) (1 if k even, 0 if k odd)",
          latex: "P_{\\text{even}} = \\begin{cases} 0, & k\\text{ even} \\\\ 1, & k\\text{ odd} \\end{cases} = k \\bmod 2, \\qquad P_{\\text{odd}} = \\begin{cases} 1, & k\\text{ even} \\\\ 0, & k\\text{ odd} \\end{cases} = 1 - (k \\bmod 2)",
          noteAr: "بت التكافؤ يُحسب على بتات البيانات فقط (بت البداية `0` والتوقف `1` بتات تأطير فقط). لاحظ أن `P_even` و `P_odd` عكس بعضهما دائماً."
        },
        {
          labelEn: "Receiver Even-Parity Verification Rule (Slide 17)",
          math: "k_total = k_data + P_even:   if k_total is even → Packet Accepted;   if k_total is odd → Error Detected (Corrupted)",
          latex: "k_{\\text{total}} = k_{\\text{data}} + P_{\\text{even}} \\;\\begin{cases} \\equiv 0 \\pmod{2} & \\implies \\text{Valid (No error detected)} \\\\ \\equiv 1 \\pmod{2} & \\implies \\text{Error Detected (Corrupted)} \\end{cases}",
          noteAr: "يكتشف التكافؤ أي عدد فردي من الأخطاء (`1` أو `3` بتات مقلوبة)، لكنه يعجز عن كشف الأخطاء الزوجية (`2` بت معاً) ولا يستطيع تصحيح الخطأ تلقائياً."
        }
      ],
      examSteps: [
        {
          titleEn: "Step 1: Compute Total Packet Length for Every Standard Configuration (Slides 14, 18–19)",
          textEn: "Sum the Start Bit (1), Data Frame (5–9), Optional Parity Bit (0–1), and Stop Bit (1) for the minimum, typical no-parity, Slide 19 'A' packet, and maximum configurations.",
          math: "Min (5N1) = 1+5+0+1 = 7 bits | Standard 8N1 = 1+8+0+1 = 10 bits | Slide 19 'A' (8E1) = 1+8+1+1 = 11 bits | Max (9E1) = 1+9+1+1 = 12 bits",
          latex: "\\begin{aligned} N_{\\text{Slide 19 ('A', 8E1)}} &= 1 + 8 + 1 + 1 = 11\\text{ bits} \\\\ N_{\\text{no parity (8N1)}} &= 1 + 8 + 0 + 1 = 10\\text{ bits}, \\qquad N_{\\min} = 7\\text{ bits}, \\quad N_{\\max} = 12\\text{ bits} \\end{aligned}",
          table: null
        },
        {
          titleEn: "Step 2: Calculate Even & Odd Parity Bits for 'A' (Slide 19), Slide 13 Waveform & 'C' (Slide 16)",
          textEn: "Count the number of 1s (k) in each data frame and apply the Even and Odd parity rules. Notice that Slide 13's waveform has 7 data bits (1100101) with 4 ones → Even parity = 0 (total 10 bits).",
          math: "'A' (01000001): k=2 (even) ⇒ P_even=0, P_odd=1 | Slide 13 (1100101): k=4 (even) ⇒ P_even=0, P_odd=1 | 'C' (01000011): k=3 (odd) ⇒ P_even=1, P_odd=0",
          latex: "\\begin{aligned} \\text{'A' } (01000001)_2:\\; k = 2\\;(\\text{even}) &\\implies P_{\\text{even}} = 0,\\; P_{\\text{odd}} = 1 \\\\ \\text{Slide 13 } (1100101)_2:\\; k = 4\\;(\\text{even}) &\\implies P_{\\text{even}} = 0,\\; P_{\\text{odd}} = 1 \\\\ \\text{'C' } (01000011)_2:\\; k = 3\\;(\\text{odd}) &\\implies P_{\\text{even}} = 1,\\; P_{\\text{odd}} = 0 \\end{aligned}",
          table: {
            type: "table",
            headers: ["Example", "Data Bits", "Data Length", "Count of 1s (k)", "Even Parity Bit", "Odd Parity Bit", "Total Packet Bits (with Parity)"],
            rows: [
              ["Letter 'A' (Slide 19)", "01000001", "8 bits", "2 (Even)", "0 (total 1s = 2)", "1 (total 1s = 3)", "1 + 8 + 1 + 1 = 11 bits"],
              ["Typical Waveform (Slide 13)", "1100101", "7 bits", "4 (Even)", "0 (total 1s = 4)", "1 (total 1s = 5)", "1 + 7 + 1 + 1 = 10 bits"],
              ["Letter 'C' (Odd-weight contrast)", "01000011", "8 bits", "3 (Odd)", "1 (total 1s = 4)", "0 (total 1s = 3)", "1 + 8 + 1 + 1 = 11 bits"]
            ]
          }
        },
        {
          titleEn: "Step 3: Assemble the Complete 11-Bit UART Frame for 'A' Bit-by-Bit (Slide 19)",
          textEn: "In Slide 19, the waveform moves from PC (left) to Arduino (right), so the rightmost bit enters the Arduino first: Start Bit = 0, followed by the 8 data bits LSB-first (b_0 = 1 up to b_7 = 0), then Even Parity = 0, then Stop Bit = 1. Reading the Slide 19 drawing visually from left to right gives 1 | 0 | 01000001 | 0.",
          math: "TX order (first → last): 0 (Start) | 1,0,0,0,0,0,1,0 (b0..b7) | 0 (Parity) | 1 (Stop)   ⇔   Visual L→R on Slide 19: 1 | 0 | 01000001 | 0",
          latex: "\\text{TX Order (11 bits): } \\underbrace{0}_{\\text{Start}} \\;\\underbrace{1\\,0\\,0\\,0\\,0\\,0\\,1\\,0}_{\\text{Data } (b_0 \\to b_7)} \\;\\underbrace{0}_{P_{\\text{even}}} \\;\\underbrace{1}_{\\text{Stop}}",
          table: {
            type: "table",
            headers: ["TX Slot (Time Order)", "Field Name", "Bit Value", "Line Voltage", "Position in Slide 19 Visual (L → R)"],
            rows: [
              ["Before Slot 0", "Idle Line", "1", "HIGH", "Far right (before Start)"],
              ["Slot 0 (1st sent)", "Start Bit", "0", "LOW", "11th from left (rightmost bit)"],
              ["Slot 1", "Data Bit 1 (b₀ = LSB)", "1", "HIGH", "10th from left"],
              ["Slot 2", "Data Bit 2 (b₁)", "0", "LOW", "9th from left"],
              ["Slot 3", "Data Bit 3 (b₂)", "0", "LOW", "8th from left"],
              ["Slot 4", "Data Bit 4 (b₃)", "0", "LOW", "7th from left"],
              ["Slot 5", "Data Bit 5 (b₄)", "0", "LOW", "6th from left"],
              ["Slot 6", "Data Bit 6 (b₅)", "0", "LOW", "5th from left"],
              ["Slot 7", "Data Bit 7 (b₆)", "1", "HIGH", "4th from left"],
              ["Slot 8", "Data Bit 8 (b₇ = MSB)", "0", "LOW", "3rd from left"],
              ["Slot 9", "Even Parity Bit", "0", "LOW", "2nd from left"],
              ["Slot 10 (Last sent)", "Stop Bit", "1", "HIGH", "1st from left (leftmost bit)"]
            ]
          }
        },
        {
          titleEn: "Step 4: Trace Single-Bit Error Detection & Two Key Limitations under Even Parity (Slide 17)",
          textEn: "Start from the valid transmitted 'A' payload + even parity (01000001, P = 0; two 1s = even). Trace (A) one bit flipping 0 → 1, (B) two bits flipping simultaneously, and (C) the parity bit itself getting corrupted (alone or together with a data bit).",
          math: "1-bit flip (0→1): k_total = 2+1 = 3 (odd) ⇒ DETECTED | 2-bit flip (0→1, 0→1): k_total = 2+2 = 4 (even) ⇒ MISSED! | 1 data + parity flip: k_total = 4 (even) ⇒ MISSED!",
          latex: "\\begin{aligned} \\text{1-bit flip } (0\\to 1):\\; k_{\\text{total}} &= 2 + 1 = 3\\;(\\text{odd}) \\implies \\text{Error Detected} \\\\ \\text{2-bit flip } (\\text{two } 0\\to 1):\\; k_{\\text{total}} &= 2 + 2 = 4\\;(\\text{even}) \\implies \\text{Undetected (Limitation)} \\end{aligned}",
          table: {
            type: "table",
            headers: ["Transmission Scenario (Slide 17)", "Received Data Bits", "Received Parity", "Total 1s (Data + P)", "Receiver Verdict", "Outcome"],
            rows: [
              ["No corruption (Valid 'A')", "01000001", "0", "2 (Even)", "Valid", "Correctly accepted"],
              ["1-bit flip: b₂ flips 0 → 1", "01000101", "0", "3 (Odd ≠ Even)", "Corrupted!", "Error DETECTED (cannot auto-correct)"],
              ["2-bit flip: b₂, b₃ both 0 → 1", "01001101", "0", "4 (Even!)", "Valid (Wrong!)", "Error MISSED (Limitation 1)"],
              ["Data b₂ (0→1) + Parity (0→1)", "01000101", "1", "4 (Even!)", "Valid (Wrong!)", "Error MISSED (Limitation 2)"],
              ["Only Parity bit flips 0 → 1", "01000001", "1", "3 (Odd ≠ Even)", "Corrupted!", "False alarm on intact data"]
            ]
          }
        }
      ],
      finalAnswerEn: "Complete 11-bit UART packet for 'A' (01000001_2, Even Parity): TX order = 0 (Start) | 10000010 (Data b_0→b_7) | 0 (Parity) | 1 (Stop), visual L→R on Slide 19 = 1 | 0 | 01000001 | 0. Single-bit flip changes 1s from 2 (even) to 3 (odd) → DETECTED; 2-bit flips or combined data+parity flips keep count even → MISSED.",
      finalAnswerLatex: "\\text{Packet('A')} = 11\\text{ bits}:\\; 0_{\\text{start}}\\;\\big|\\;10000010_{\\text{LSB}\\to\\text{MSB}}\\;\\big|\\;0_{\\text{even}}\\;\\big|\\;1_{\\text{stop}}",
      finalAnswerAr: "حزمة `UART` الكاملة للحرف `'A'` (`01000001`) مع التكافؤ الزوجي طولها `11` بتاً (`1` بداية `0` + `8` بيانات + `1` تكافؤ زوجي `0` + `1` توقف `1`). انقلاب بت واحد يرفع الآحاد من `2` (زوجي) إلى `3` (فردي) فيُكتشف الخطأ فوراً، أما انقلاب بتّين معاً أو تلف بت التكافؤ مع بت بيانات فيُبقي العدد زوجياً فيفشل التكافؤ في اكتشافه.",
      explanationAr: {
        overview: "المثال ده بيلخص تركيب حزمة `UART` بالكامل من `Slides 13–19`: إزاي المرسل والمستقبل بيتواصلوا من غير سلك ساعة مشترك عن طريق تأطير البيانات بـ `Start Bit` و `Stop Bit`، وإزاي بنحسب `Even Parity` و `Odd Parity`، وإزاي بنقرأ رسمة `Slide 19` صح من غير لخبطة في ترتيب البتات!",
        steps: [
          "الخطوة 1: احفظ ترتيب حقول حزمة `UART` وأطوالها (`Slides 14 & 18`): بت بداية (`1 bit`, `LOW = 0`) ← بتات البيانات (`5` إلى `9` بتات والأشهر `8`) ← بت تكافؤ اختياري (`0` أو `1` بت) ← بت توقف (`1 bit`, `HIGH = 1`). في مثال `'A'` بـ `Slide 19`: `1 + 8 + 1 + 1 = 11` بتاً (وبدون تكافؤ `10` بتات).",
          "الخطوة 2: لحساب `Even Parity` نعدّ الآحاد في بتات البيانات فقط: في `'A'` (`01000001`) عندنا `2` من الآحاد (عدد زوجي أصلاً) ← إذن `P_even = 0` و `P_odd = 1`. وفي موجة `Slide 13` عندنا `7` بتات بيانات `1100101` فيها `4` آحاد (زوجي) ← `P_even = 0` وطول الحزمة `10` بتات. أما لو البيانات فيها عدد فردي زي `'C'` (`01000011` فيها `3` آحاد) ← يبقى `P_even = 1` و `P_odd = 0`.",
          "الخطوة 3: انتبه للرسمة المهمة في `Slide 19`: السهم الأصفر ماشي من الكمبيوتر (يسار) للأردوينو (يمين)، عشان كده البت اللي على اليمين خالص هو أول بت بيدخل الأردوينو (`Start Bit = 0`)، وراه بتات البيانات بدءاً من `LSB` (`b₀ = 1` لحد `b₇ = 0`)، ثم `Parity = 0`، وآخر بت بيطلع هو `Stop Bit = 1` على اليسار! يعني بصرياً من اليسار لليمين بتقرأها `1 | 0 | 01000001 | 0`.",
          "الخطوة 4: في فحص الأخطاء (`Slide 17`): لو بت واحد اتقلب من `0` إلى `1` هيزيد عدد الآحاد من `2` لـ `3` (فردي) فيعرف المستقبل إن الحزمة تالفة (لكن ما يقدرش يحدد أنهي بت بالظبط ولا يصلّحه!). ولو بتّين اتقلبوا مع بعض (أو بت بيانات + بت التكافؤ نفسه) يفضل المجموع زوجي (`4`) فيعدّي الخطأ من غير ما المستقبل يحس!"
        ],
        examTip: "معلومتين بييجوا كتير جداً في الامتحان: (1) الخط في حالة السكون `Idle` بيكون `HIGH (1)`، وبت البداية `Start` بيكون `LOW (0)`، وبت التوقف `Stop` بيكون `HIGH (1)` — أوعى تعكسهم! (2) بت التكافؤ بيكتشف الأخطاء الفردية فقط (`Error Detection`)، ولا يصحح الأخطاء (`No Error Correction`) ولا يكتشف الأخطاء المزدوجة (`2-bit flips`)."
      }
    },
    {
      id: "6.3",
      kind: "notebook",
      slideRef: "Slides 20 & 22",
      shortLabelAr: "سرعة 9600 bps وعرض البت وزمن الحزمة",
      titleEn: "UART Transmission Speed, Bit Width (104.17 µs ≈ 104 µs), Total Packet Duration & Effective Byte Throughput at 9,600 bps",
      titleAr: "حساب عرض البت (104 ميكروثانية) وزمن إرسال حزمة UART الكاملة ومعدل البايتات الفعلي عند سرعة 9,600 bps",
      givenEn: "The 11-bit UART data packet for letter 'A' from Slides 19 & 22 (1 Start + 8 Data + 1 Even Parity + 1 Stop = 11 bits) is transmitted at the common speed of R = 9,600 bits per second (bps) (Slides 20 & 22). Compare with a standard 10-bit no-parity packet (8N1: 1 Start + 8 Data + 1 Stop) and generalize to other standard UART baud rates (4,800, 19,200, and 115,200 bps).",
      requiredEn: "1) Calculate the exact and slide-rounded bit duration T_bit at 9,600 bps (Slide 20 & Slide 22). 2) Compute the total packet transmission time T_packet for both the 11-bit packet (with parity) and the 10-bit packet (no parity). 3) Calculate the effective byte/character transmission rate (bytes/sec), effective payload bit rate (bps), and framing efficiency (%). 4) Build a complete scaling table across 4,800, 9,600, 19,200, and 115,200 bps.",
      dataBlocks: [
        {
          type: "table",
          headers: ["Parameter (Slides 19, 20 & 22)", "Symbol", "Given Value"],
          rows: [
            ["Transmission Speed (Baud / Bit Rate)", "R", "9,600 bps (bits per second)"],
            ["Lecture 6 Packet Length (8E1: 1+8+1+1)", "N_bits (with parity)", "11 bits / packet"],
            ["Standard No-Parity Length (8N1: 1+8+0+1)", "N_bits (no parity)", "10 bits / packet"],
            ["Useful Payload per Packet", "N_data", "8 bits = 1 byte (1 ASCII character)"]
          ]
        }
      ],
      formulas: [
        {
          labelEn: "Single-Bit Duration / Width (Slides 20 & 22)",
          math: "T_bit = 1 / R   (seconds)   =   10^6 / R   (μs)",
          latex: "T_{\\text{bit}} = \\frac{1}{R}\\;\\text{s} = \\frac{10^6}{R}\\;\\mu\\text{s}",
          noteAr: "علاقة عكسية بين السرعة وعرض البت: كلما تضاعفت السرعة `R` قلّ زمن البت الواحد للنصف."
        },
        {
          labelEn: "Total Packet Transmission Time",
          math: "T_packet = N_bits × T_bit = N_bits / R",
          latex: "T_{\\text{packet}} = N_{\\text{bits}} \\times T_{\\text{bit}} = \\frac{N_{\\text{bits}}}{R}",
          noteAr: "زمن إرسال الحزمة الكاملة يساوي عدد كل البتات في الحزمة (شاملة `Start` و `Parity` و `Stop`) مضروباً في عرض البت الواحد."
        },
        {
          labelEn: "Effective Byte Rate, Payload Throughput & Protocol Efficiency",
          math: "R_byte = R / N_bits (bytes/sec),   R_payload = 8 × R_byte (bps),   η = (N_data / N_bits) × 100%",
          latex: "R_{\\text{byte}} = \\frac{R}{N_{\\text{bits}}}\\;\\text{bytes/s}, \\qquad R_{\\text{payload}} = 8 \\cdot R_{\\text{byte}}, \\qquad \\eta = \\frac{N_{\\text{data}}}{N_{\\text{bits}}} \\times 100\\%",
          noteAr: "معدل البايتات الفعلي لا يساوي `R / 8` بل `R / N_bits` لأن بتات التأطير (`Start`, `Parity`, `Stop`) تستهلك جزءاً من السرعة."
        }
      ],
      examSteps: [
        {
          titleEn: "Step 1: Calculate Single-Bit Duration (Bit Width) at R = 9,600 bps (Slides 20 & 22)",
          textEn: "Take the reciprocal of 9,600 bits per second and convert from seconds to microseconds (× 10^6) and milliseconds (× 10^3). Slides 20 and 22 round 104.17 μs to 104 μs ('104 uSec').",
          math: "T_bit = 1 / 9600 s = 0.000104167 s = 0.10417 ms = 104.17 μs ≈ 104 μs (Slide 20 & 22)",
          latex: "T_{\\text{bit}} = \\frac{1}{9600}\\;\\text{s} = 0.0001041\\overline{6}\\;\\text{s} = 0.10417\\;\\text{ms} = 104.17\\;\\mu\\text{s} \\approx 104\\;\\mu\\text{s}",
          table: null
        },
        {
          titleEn: "Step 2: Calculate Total Packet Transmission Time T_packet (11-Bit vs. 10-Bit)",
          textEn: "Multiply the total number of bits per packet by T_bit. Show both the exact value (using 1/9600 s) and the slide-rounded value (using 104 μs) for the lecture's 11-bit packet, then compare with a 10-bit no-parity packet.",
          math: "11-bit (Exact): 11/9600 = 1.14583 ms = 1145.83 μs (Rounded: 11 × 104 = 1144 μs)  |  10-bit (Exact): 10/9600 = 1.04167 ms = 1041.67 μs (Rounded: 1040 μs)",
          latex: "\\begin{aligned} T_{\\text{packet, 11-bit}} &= \\frac{11}{9600}\\;\\text{s} = 1.14583\\;\\text{ms} = 1145.83\\;\\mu\\text{s} \\quad (\\text{using } 104\\;\\mu\\text{s}:\\; 11 \\times 104 = 1144\\;\\mu\\text{s}) \\\\ T_{\\text{packet, 10-bit}} &= \\frac{10}{9600}\\;\\text{s} = 1.04167\\;\\text{ms} = 1041.67\\;\\mu\\text{s} \\quad (\\text{using } 104\\;\\mu\\text{s}:\\; 10 \\times 104 = 1040\\;\\mu\\text{s}) \\end{aligned}",
          table: null
        },
        {
          titleEn: "Step 3: Compute Effective Byte (Character) Rate, Useful Bit Rate & Efficiency",
          textEn: "Divide the raw baud rate 9,600 bps by N_bits to obtain how many full characters (bytes) are transmitted per second, then compute the useful payload data rate and framing efficiency.",
          math: "11-bit: R_byte = 9600/11 = 872.73 B/s, payload = 6981.82 bps, η = 8/11 = 72.73%  |  10-bit: R_byte = 9600/10 = 960 B/s, payload = 7680 bps, η = 8/10 = 80.00%",
          latex: "\\begin{aligned} \\text{11-bit (8E1): } & R_{\\text{byte}} = \\frac{9600}{11} \\approx 872.73\\;\\text{bytes/s}, \\quad R_{\\text{payload}} = 6981.82\\;\\text{bps}, \\quad \\eta = \\frac{8}{11}\\times 100\\% \\approx 72.73\\% \\\\ \\text{10-bit (8N1): } & R_{\\text{byte}} = \\frac{9600}{10} = 960\\;\\text{bytes/s}, \\quad R_{\\text{payload}} = 7680\\;\\text{bps}, \\quad \\eta = \\frac{8}{10}\\times 100\\% = 80.00\\% \\end{aligned}",
          table: null
        },
        {
          titleEn: "Step 4: Standard UART Baud-Rate Scaling Reference Table (4,800 to 115,200 bps)",
          textEn: "Apply the exact same formulas across four standard UART transmission speeds to verify inverse scaling of bit width and packet time.",
          math: "Halving baud rate (4,800) doubles T_bit to 208.33 μs; doubling baud rate (19,200) halves T_bit to 52.08 μs; 115,200 bps gives T_bit = 8.68 μs.",
          latex: "T_{\\text{bit}} \\propto \\frac{1}{R}, \\qquad T_{\\text{packet}} \\propto \\frac{1}{R}, \\qquad R_{\\text{byte}} \\propto R",
          table: {
            type: "table",
            headers: ["Baud Rate (R)", "Exact T_bit (μs)", "Half-Bit T_bit/2 (μs)", "11-Bit T_packet (ms)", "11-Bit Byte Rate (B/s)", "10-Bit Byte Rate (B/s)"],
            rows: [
              ["4,800 bps", "208.33 μs (≈ 208 μs)", "104.17 μs", "2.29167 ms", "436.36 B/s", "480.00 B/s"],
              ["9,600 bps (Slides 20–23)", "104.17 μs (≈ 104 μs)", "52.08 μs", "1.14583 ms", "872.73 B/s", "960.00 B/s"],
              ["19,200 bps", "52.08 μs (≈ 52 μs)", "26.04 μs", "0.57292 ms", "1,745.45 B/s", "1,920.00 B/s"],
              ["115,200 bps", "8.68 μs", "4.34 μs", "0.09549 ms", "10,472.73 B/s", "11,520.00 B/s"]
            ]
          }
        }
      ],
      finalAnswerEn: "At 9,600 bps: T_bit = 1/9600 s = 104.17 μs ≈ 104 μs (0.10417 ms). For the 11-bit packet (8E1): T_packet = 1145.83 μs = 1.14583 ms (≈ 1144 μs rounded), effective rate = 872.73 bytes/sec (72.73% efficiency). For a 10-bit packet (8N1): T_packet = 1.04167 ms, effective rate = 960 bytes/sec (80% efficiency).",
      finalAnswerLatex: "T_{\\text{bit}} = \\frac{1}{9600}\\;\\text{s} \\approx 104.17\\;\\mu\\text{s} \\approx 104\\;\\mu\\text{s}, \\quad T_{\\text{pkt,11}} \\approx 1.146\\;\\text{ms}, \\quad R_{\\text{byte,11}} \\approx 872.73\\;\\text{B/s}\\;(72.73\\%)",
      finalAnswerAr: "عند سرعة `9,600 bps`: عرض البت الواحد `T_bit = 104.17 µs ≈ 104 µs` (`0.10417 ms`). زمن إرسال الحزمة الكاملة ذات الـ `11` بتاً يساوي `1.14583 ms` (`1145.83 µs`، وبالتقريب `1144 µs`) بمعدل فعلي `872.73 byte/s` وكفاءة `72.73%` (ولحزمة `10` بتات بدون تكافؤ: `1.04167 ms` ومعدل `960 byte/s` وكفاءة `80%`).",
      explanationAr: {
        overview: "المسألة دي هي التطبيق الحسابي المباشر لـ `Slides 20 & 22`: إزاي نحوّل سرعة `UART` المقاسة بـ `bps` إلى عرض البت الواحد بالميكروثانية، وبعدين نحسب زمن الحزمة كلها ومعدل نقل الحروف الفعلي بالثانية.",
        steps: [
          "الخطوة 1: عشان تحسب عرض البت الواحد بالميكروثانية اقسم مليون (`1,000,000 µs`) على سرعة النقل `R`: عند `9,600 bps` يطلع `1,000,000 / 9,600 = 104.1667 µs`، وده اللي الدكتورة قرّبته في `Slides 20–23` لـ `104 µs` (`104 uSec`).",
          "الخطوة 2: لحساب زمن الحزمة الكاملة `T_packet` اضرب عدد كل بتات الحزمة في `T_bit`: في حزمة `'A'` بـ `Slides 19 & 22` عندنا `11` بتاً (`1` بداية + `8` بيانات + `1` تكافؤ + `1` توقف) ← `11 / 9600 = 1.14583 ms` (ولو ضربت في الرقم المقرّب `11 × 104 = 1144 µs = 1.144 ms`). ولو الحزمة بدون تكافؤ (`10` بتات) ← `10 / 9600 = 1.04167 ms`.",
          "الخطوة 3: لحساب كام بايت (حرف) نقدر نبعتهم في الثانية الواحدة، اقسم `9,600` على إجمالي طول الحزمة (`11` مش `8`!): `9600 / 11 = 872.73 bytes/sec`. وده معناه إن نسبة البتات المفيدة (الكفاءة) هي `8 / 11 = 72.73%`، و `27.27%` بتروح لبتات التأطير (`Start + Parity + Stop`).",
          "الخطوة 4: لو الامتحان غيّر السرعة لـ `4,800 bps` (نصف `9,600`) فتضاعف عرض البت فوراً (`208.33 µs`)؛ ولو زوّدها لـ `19,200 bps` (ضعف `9,600`) يقل عرض البت للنصف (`52.08 µs`)."
        ],
        examTip: "فخّان مشهوران في مسائل التوقيت: (1) انتبه للوحدة! `1 / 9600 s = 104 µs` (ميكروثانية) وليس `104 ms` (ملي ثانية)! (2) عند حساب عدد الحروف/البايتات في الثانية، لا تقسم `9,600` على `8` أبداً — لازم تقسم على إجمالي بتات الحزمة (`11` مع الـ `Parity` أو `10` بدونه)!"
      }
    },
    {
      id: "6.4",
      kind: "notebook",
      slideRef: "Slides 20–23",
      shortLabelAr: "جدول القراءة بمنتصف البت (156 µs) واختلاف السرعة",
      titleEn: "UART Asynchronous Mid-Bit Sampling Schedule at 9,600 bps (104 + 52 = 156 µs, then +104 µs) & Baud-Rate Mismatch Analysis",
      titleAr: "توقيت استقبال UART وأخذ العينات في منتصف البت (156، 260، 364 ميكروثانية...) وتحليل خطأ اختلاف السرعة",
      givenEn: "An Arduino UNO receives the 11-bit UART packet for 'A' (01000001_2, Even Parity = 0, chronological LSB-first order: Start=0, 1, 0, 0, 0, 0, 0, 1, 0, Parity=0, Stop=1) at 9,600 bps (slide bit width T_bit ≈ 104 μs; exact 104.17 μs) with NO shared clock wire (Slides 21–23). The Start Bit's HIGH-to-LOW falling edge arrives at t = 0 μs.",
      requiredEn: "1) Derive why the receiver waits 104 μs + 52 μs = 156 μs to capture the 1st data bit and waits 104 μs between every subsequent bit (Slides 21 & 23). 2) Compute the complete mid-bit sampling timetable for all 11 slots of 'A' (comparing slide-rounded 104 μs vs. exact 104.17 μs) and check the cumulative rounding drift at the Stop Bit. 3) Generalize to 4,800 bps and mathematically prove why a baud-rate mismatch (TX = 9,600 bps vs. RX = 4,800 bps) corrupts reception (Slide 20).",
      dataBlocks: [
        {
          type: "code",
          content: "Mid-Bit Sampling Timeline at 9,600 bps (Slides 21 & 23, T_bit ≈ 104 μs):\n\nTime (μs):   0          104   156   208   260   312   364   416\n             │◄──104 μs──►│◄52►│◄───104 μs──►│◄───104 μs──►│\n             ▼            │    ▼             ▼             ▼\nSignal:   ───┐  Start(0)  ┌─────────┐             ┌─────────\n             └────────────┘ b0 = 1  └─────────────┘ b2 = 0 ...\n                          ▲  (read)    b1 = 0 (read)   (read)\n             Edge t = 0   Unstable   t1=156    t2=260   t3=364 μs\n                          boundary"
        }
      ],
      formulas: [
        {
          labelEn: "Wait Time to Sample Middle of 1st Data Bit (Slides 21 & 23)",
          math: "t_1 = T_bit + (T_bit / 2) = 1.5 × T_bit = 1.5 / R",
          latex: "t_1 = T_{\\text{bit}} + \\frac{T_{\\text{bit}}}{2} = 1.5 \\, T_{\\text{bit}} = \\frac{1.5}{R}",
          noteAr: "ننتظر عرض بت كامل (`104 µs`) لعبور `Start Bit`، ثم نصف بت إضافي (`52 µs`) للابتعاد عن حافة الانتقال غير المستقرة والقراءة في المنتصف تماماً."
        },
        {
          labelEn: "Mid-Bit Sampling Timestamp for Any Bit Slot k (k = 1, 2, ..., 10)",
          math: "t_k = t_1 + (k − 1) × T_bit = (k + 0.5) × T_bit",
          latex: "t_k = t_1 + (k - 1)\\, T_{\\text{bit}} = (k + 0.5)\\, T_{\\text{bit}} \\quad (k = 1\\dots 8\\text{: Data},\\; k=9\\text{: Parity},\\; k=10\\text{: Stop})",
          noteAr: "إضافة نصف البت (`52 µs`) تحدث **مرة واحدة فقط** عند البت الأول؛ بعد ذلك كل قفزة بين منتصف بت ومنتصف البت التالي تساوي عرض بت كامل (`104 µs`)."
        },
        {
          labelEn: "Cumulative Rounding Drift by Stop Bit (104 μs vs. Exact 104.167 μs)",
          math: "Δt_stop = 10.5 × (10^6 / 9600) − (10 × 104 + 52) = 1093.75 − 1092 = 1.75 μs (1.68% of T_bit)",
          latex: "\\Delta t_{\\text{stop}} = 10.5 \\left(\\frac{10^6}{9600}\\right) - (10 \\times 104 + 52) = 1093.75 - 1092 = 1.75\\;\\mu\\text{s} \\approx 1.68\\%\\text{ of } T_{\\text{bit}}",
          noteAr: "الانحراف المتراكم بسبب تقريب `104.17` إلى `104 µs` لا يتجاوز `1.75 µs` في نهاية الحزمة (`1.68%` فقط من عرض البت)، وهو آمن تماماً داخل هامش `±50%`."
        }
      ],
      examSteps: [
        {
          titleEn: "Step 1: Derive the First-Bit Sample Time (156 μs) & Subsequent Sampling Step (+104 μs) (Slides 21 & 23)",
          textEn: "Upon detecting the Start Bit falling edge (t = 0), the Arduino waits 1 full bit width (104 μs) to reach the start of Data Bit 1. Because the signal may still be stabilizing at that transition edge, it waits an extra half-bit (104 / 2 = 52 μs) before sampling at 156 μs. From then on, adding 1 full bit width (104 μs) lands squarely in the middle of each subsequent bit.",
          math: "t_1 = 104 + 52 = 156 μs (exact: 156.25 μs)  →  t_2 = 156 + 104 = 260 μs (exact: 260.42 μs)  →  t_3 = 260 + 104 = 364 μs (exact: 364.58 μs)",
          latex: "\\begin{aligned} t_1 &= 104 + 52 = 156\\;\\mu\\text{s} \\quad (\\text{exact: } 1.5 \\times 104.1\\overline{6} = 156.25\\;\\mu\\text{s}) \\\\ t_2 &= 156 + 104 = 260\\;\\mu\\text{s} \\quad (\\text{exact: } 2.5 \\times 104.1\\overline{6} = 260.42\\;\\mu\\text{s}) \\\\ t_3 &= 260 + 104 = 364\\;\\mu\\text{s} \\quad (\\text{exact: } 3.5 \\times 104.1\\overline{6} = 364.58\\;\\mu\\text{s}) \\end{aligned}",
          table: null
        },
        {
          titleEn: "Step 2: Full 11-Bit Mid-Bit Sampling Timetable for 'A' at 9,600 bps (Slides 21–23)",
          textEn: "List every bit slot k = 0..10 of the 11-bit packet for 'A' with its transmitted bit value, slide bit interval [k·104, (k+1)·104], slide-rounded midpoint sample time, and exact sample time.",
          math: "Data bits sampled at 156, 260, 364, 468, 572, 676, 780, 884 μs; Parity at 988 μs; Stop at 1092 μs (exact Stop midpoint = 1093.75 μs; drift = 1.75 μs).",
          latex: "t_{\\text{parity}} = 9.5\\,T_{\\text{bit}} \\approx 988\\;\\mu\\text{s}\\;(989.58\\;\\mu\\text{s}), \\qquad t_{\\text{stop}} = 10.5\\,T_{\\text{bit}} \\approx 1092\\;\\mu\\text{s}\\;(1093.75\\;\\mu\\text{s})",
          table: {
            type: "table",
            headers: ["Slot k", "Packet Bit Field", "Value ('A')", "Slide Interval (μs)", "Slide Mid-Sample (μs)", "Exact Mid-Sample (μs)"],
            rows: [
              ["0", "Start Bit (Edge detected at t = 0)", "0", "[0, 104]", "52 μs (verify)", "52.08 μs"],
              ["1", "Data Bit 1 (b₀ = LSB)", "1", "[104, 208]", "156 μs (104+52)", "156.25 μs"],
              ["2", "Data Bit 2 (b₁)", "0", "[208, 312]", "260 μs (+104)", "260.42 μs"],
              ["3", "Data Bit 3 (b₂)", "0", "[312, 416]", "364 μs (+104)", "364.58 μs"],
              ["4", "Data Bit 4 (b₃)", "0", "[416, 520]", "468 μs (+104)", "468.75 μs"],
              ["5", "Data Bit 5 (b₄)", "0", "[520, 624]", "572 μs (+104)", "572.92 μs"],
              ["6", "Data Bit 6 (b₅)", "0", "[624, 728]", "676 μs (+104)", "677.08 μs"],
              ["7", "Data Bit 7 (b₆)", "1", "[728, 832]", "780 μs (+104)", "781.25 μs"],
              ["8", "Data Bit 8 (b₇ = MSB)", "0", "[832, 936]", "884 μs (+104)", "885.42 μs"],
              ["9", "Parity Bit (Even)", "0", "[936, 1040]", "988 μs (+104)", "989.58 μs"],
              ["10", "Stop Bit", "1", "[1040, 1144]", "1092 μs (+104)", "1093.75 μs"]
            ]
          }
        },
        {
          titleEn: "Step 3: Generalize to 4,800 bps & Prove Why Baud-Rate Mismatch Fails (Slide 20)",
          textEn: "First, when both TX and RX agree on 4,800 bps: T_bit = 1/4800 ≈ 208.33 μs (≈ 208 μs), so the 1st data bit is sampled at t_1 = 1.5 × 208.33 = 312.5 μs (≈ 312 μs). Next, suppose TX sends at 9,600 bps (T_TX = 104.17 μs) while RX mistakenly listens at 4,800 bps (T_RX = 208.33 μs = 2·T_TX): RX's very first sample lands at 312.5 μs = 3·T_TX—completely skipping b_0 and hitting the exact unstable edge between TX's b_1 and b_2! By RX's 5th sample (1145.83 μs = 11·T_TX), the entire 11-bit packet is already over!",
          math: "Matched 4,800 bps: T_bit ≈ 208 μs, t_1 ≈ 312 μs  |  Mismatch (TX=9600, RX=4800): RX t_k = (k+0.5)·T_RX = (2k+1)·T_TX ⇒ hits TX bit boundaries & finishes after packet ends!",
          latex: "\\begin{aligned} \\text{Matched } 4800\\text{ bps}:\\; & T_{\\text{bit}} = \\frac{10^6}{4800} = 208.33\\;\\mu\\text{s} \\approx 208\\;\\mu\\text{s}, \\quad t_1 = 1.5\\,T_{\\text{bit}} = 312.5\\;\\mu\\text{s} \\approx 312\\;\\mu\\text{s} \\\\ \\text{Mismatch } (R_{\\text{TX}}=9600,\\; R_{\\text{RX}}=4800):\\; & t_k^{\\text{RX}} = (k + 0.5)\\,T_{\\text{RX}} = (2k + 1)\\,T_{\\text{TX}} \\end{aligned}",
          table: {
            type: "table",
            headers: ["RX Expected Bit (at 4,800 bps)", "RX Sample Instant t (μs)", "In TX Bit Units (T_TX = 104.17 μs)", "Actual TX Signal at 9,600 bps", "Result"],
            rows: [
              ["RX Data Bit 1 (k = 1)", "312.50 μs", "3.00 × T_TX", "Boundary between b₁ and b₂ (skipped b₀ = 1!)", "Bit skipped & unstable edge"],
              ["RX Data Bit 2 (k = 2)", "520.83 μs", "5.00 × T_TX", "Boundary between b₃ and b₄", "Unstable edge / wrong bit"],
              ["RX Data Bit 3 (k = 3)", "729.17 μs", "7.00 × T_TX", "Boundary between b₅ and b₆", "Unstable edge / wrong bit"],
              ["RX Data Bit 4 (k = 4)", "937.50 μs", "9.00 × T_TX", "Boundary between b₇ and Parity", "Unstable edge / wrong bit"],
              ["RX Data Bit 5 (k = 5)", "1145.83 μs", "11.00 × T_TX", "End of Stop Bit → Idle HIGH (1)", "Packet already finished!"]
            ]
          }
        }
      ],
      finalAnswerEn: "At 9,600 bps, Arduino samples Data Bit 1 at 104 + 52 = 156 μs (exact 156.25 μs), Data Bit 2 at 260 μs, Data Bit 3 at 364 μs, ..., Data Bit 8 at 884 μs, Parity at 988 μs, and Stop at 1092 μs (exact 1093.75 μs; rounding drift = 1.75 μs = 1.68%). At 4,800 bps: T_bit ≈ 208 μs and t_1 ≈ 312 μs; any TX/RX baud mismatch causes severe frame corruption.",
      finalAnswerLatex: "t_1 = 104 + 52 = 156\\;\\mu\\text{s}, \\quad t_2 = 260\\;\\mu\\text{s}, \\quad t_3 = 364\\;\\mu\\text{s}, \\quad \\dots, \\quad t_{\\text{stop}} = 1092\\;\\mu\\text{s}\\;(1093.75\\;\\mu\\text{s})",
      finalAnswerAr: "عند `9,600 bps`: يقرأ الأردوينو منتصف أول بت بيانات عند `104 + 52 = 156 µs` (بدقة `156.25 µs`)، ثم يزيد `104 µs` لكل بت تالٍ (`260, 364, 468, 572, 676, 780, 884 µs` للبيانات، و `988 µs` للتكافؤ، و `1092 µs` للتوقف). وعند `4,800 bps` تكون القراءة الأولى عند `312 µs`، وأي اختلاف في السرعة بين المرسل والمستقبل يدمّر تزامن القراءة تماماً.",
      explanationAr: {
        overview: "دي أهم فكرة هندسية في `Slides 20–23`: بما إن `UART` ما فيهوش سلك ساعة مشترك، إزاي الأردوينو يعرف اللحظة الدقيقة اللي يقرأ فيها كل بت من غير ما يقرأ على الحافة المهزوزة؟ السر في قاعدة `1.5 × T_bit` لأول بت، وبعدين `+1 × T_bit` لكل البتات اللي بعده!",
        steps: [
          "الخطوة 1: أول ما الخط ينزل من `HIGH` إلى `LOW` (بداية `Start Bit` عند `t = 0`) يشغّل الأردوينو العداد الزمني. بعد `104 µs` يوصل لبداية أول بت بيانات، لكن الإشارة عند الحافة الفاصلة ممكن تكون لسه بتستقر `Still stabilizing`.",
          "الخطوة 2: عشان كده بينتظر نصف بت إضافي (`104 / 2 = 52 µs`) فيقرأ أول بت في قلبه بالظبط عند `104 + 52 = 156 µs` (وبدقة `156.25 µs`).",
          "الخطوة 3: من اللحظة دي إحنا بقينا واقفين في **منتصف** البت الأول! يبقى المسافة من منتصف البت الأول لمنتصف البت الثاني هي عرض بت كامل (`104 µs` مش `52` ولا `156`!): البت الثاني عند `260 µs`، الثالث `364 µs`... لحد بت التوقف `Stop` عند `1092 µs`. وحتى فرق التقريب (`104` بدل `104.167`) ما بيتراكمش أكتر من `1.75 µs` بس بنهاية الحزمة!",
          "الخطوة 4: لو المرسل بيبعت بسرعة `9,600 bps` والأردوينو مضبوط بالغلط على `4,800 bps`، الأردوينو هيستنى `312.5 µs` عشان يقرأ «أول بت»، فيكون المرسل خلّص بت البداية والبت الأول `b₀` والتاني `b₁` ووقف بالظبط على حافة `b₂`! وعند البت الخامس للأردوينو هتكون الحزمة كلها خلصت أصلاً! عشان كده لازم الطرفين يتفقوا مسبقاً على نفس الـ `bps` (`Slide 20`)."
        ],
        examTip: "الفخ الأشهر في الامتحان على `Slides 21 & 23`: نص البت (`52 µs`) بيتجمع **مرة واحدة فقط** عند أول بت بيانات (`104 + 52 = 156 µs`)! أوعى تجمع `156` كل مرة أو تجمع `52` كل مرة — القفزة بين أي بتين متتاليين بعد البت الأول هي دايماً عرض بت كامل (`+104 µs` عند `9,600 bps`، أو `+208 µs` عند `4,800 bps`)."
      }
    }
  ]
});
