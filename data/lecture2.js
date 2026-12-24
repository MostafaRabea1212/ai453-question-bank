window.AI453_LECTURES.push({
  id: 2,
  number: 2,
  titleEn: "Signals, Features and a First Classifier",
  titleAr: "الإشارات، الخصائص، وأول مصنّف",
  subtitleAr: "قاعدة أخذ العينات، التشوّه الترددي، تطبيع الخصائص، ومصنّف k-NN",
  mcqs: [
    {
      num: 1,
      questionEn: "A swipe of the hand lasts 0.3 s. How many frames does a camera at 30 frames per second take of it?",
      options: {
        A: "3",
        B: "9",
        C: "30",
        D: "90"
      },
      answer: "B",
      hintAr: "حركة الإيد مدتها `0.3` ثانية والكاميرا بتصور `30` فريم في الثانية. عدد الفريمات ببساطة هو المدة الزمنية مضروبة في معدل الفريمات (`duration × fps`).",
      whyEn: "0.3 s × 30 frames per second = 9 frames.",
      explanationAr: {
        summary: "عدد الإطارات = المدة الزمنية × معدل الإطارات في الثانية، يعني 0.3 × 30 = 9 إطارات.",
        details: [
          "الكاميرا بتلقط 30 صورة في كل ثانية واحدة.",
          "الحركة استمرت 0.3 من الثانية بس، إذن عدد الصور = 0.3 × 30 = 9 صور."
        ],
        whyOthersWrong: "3 و 30 و 90 أرقام ناتجة عن خطأ في تحريك العلامة العشرية أو الضرب في 3 بدل 0.3."
      }
    },
    {
      num: 2,
      questionEn: "What does the sampling rule say?",
      options: {
        A: "Sample at exactly the highest frequency in the signal",
        B: "Sample as slowly as possible to save memory",
        C: "Sample at half the highest frequency in the signal",
        D: "Sample faster than twice the highest frequency in the signal"
      },
      answer: "D",
      hintAr: "السؤال عن قاعدة أخذ العينات (`Nyquist sampling rule`). عشان تسجل إشارة أو حركة بتتغير بأقصى تردد `f_max` من غير ما تفقد شكلها أو يحصل تداخل (`aliasing`)، لازم معدل أخذ العينات يكون أكبر من كام ضعف `f_max`؟",
      whyEn: "f_s > 2 f_max. In practice a margin of about 2.5 × f_max is used.",
      explanationAr: {
        summary: "قاعدة أخذ العينات (Nyquist Sampling Rule) بتقول إن معدل أخذ العينات (f_s) لازم يكون أكبر من ضعف أعلى تردد موجود في الإشارة (f_s > 2 × f_max).",
        details: [
          "السبب إن كل موجة ليها قمة وقاع، فعشان تلقطها صح لازم تاخد أكتر من عينتين في كل دورة واحدة.",
          "عملياً في الواقع مش بنقف عند 2 × f_max بالظبط، بنسيب هامش أمان حوالي 2.5 × f_max."
        ],
        whyOthersWrong: "أخذ العينات عند نفس التردد (A) أو نصفه (C) أو ببطء شديد (B) هيخلّي الإشارة تتشوه وتظهر موجات مزيفة (Aliasing)."
      }
    },
    {
      num: 3,
      questionEn: "The fastest change in a movement is 8 Hz. Using the practical margin of 2.5 × f_max, which sampling rate should you choose?",
      options: {
        A: "4 Hz",
        B: "8 Hz",
        C: "16 Hz",
        D: "20 Hz"
      },
      answer: "D",
      hintAr: "السؤال مديك أقصى تردد للحركة (`f_max = 8 Hz`) ومديك معامل الأمان العملي (`2.5 × f_max`). اضرب الرقمين في بعض مباشرة عشان تجيب معدل أخذ العينات المناسب بالهرتز.",
      whyEn: "2.5 × 8 Hz = 20 Hz. Exactly 16 Hz (twice f_max) leaves no margin.",
      explanationAr: {
        summary: "بما إن أعلى تردد هو 8 Hz، والمطلوب استخدام الهامش العملي 2.5 × f_max، يبقى معدل العينات المناسب = 2.5 × 8 = 20 Hz.",
        details: [
          "الحد النظري الأدنى: أكبر من 2 × 8 = 16 Hz.",
          "بالهامش العملي الآمن: 2.5 × 8 = 20 Hz."
        ],
        whyOthersWrong: "16 Hz هو الحد النظري بالظبط بدون أي هامش أمان، بينما 4 و 8 Hz أقل أصلاً من الحد الأدنى وهيسببوا Aliasing."
      }
    },
    {
      num: 4,
      questionEn: "In the lecture a 5 Hz wave was sampled at 6 Hz. What did the samples show?",
      options: {
        A: "A wave of 11 Hz",
        B: "A flat line at zero",
        C: "The 5 Hz wave, correctly",
        D: "A wave of 1 Hz that is not in the signal"
      },
      answer: "D",
      hintAr: "هنا معدل أخذ العينات (`6 Hz`) أقل من ضعف تردد الموجة (`2 × 5 = 10 Hz`)، فبيحصل تداخل (`aliasing`) وتظهر الموجة كأن ترددها أبطأ بكتير. احسب الفرق `|f_s − f|` عشان تعرف التردد الوهمي اللي ظهر في العينات.",
      whyEn: "Sampling too slowly creates a false slow wave (aliasing). The data looks normal and is wrong.",
      explanationAr: {
        summary: "لما نصوّر موجة ترددها 5 Hz بمعدل بطيء 6 Hz (أقل من 2 × 5 = 10 Hz)، بيحصل Aliasing وبتظهر في البيانات موجة بطيئة مزيفة ترددها 6 − 5 = 1 Hz مش موجودة أصلاً في الواقع!",
        details: [
          "قاعدة التردد المزيف في الحالة دي: |f_s − f| = |6 − 5| = 1 Hz.",
          "خطورة الـ Aliasing إنه بيطلع بيانات شكلها طبيعي جداً ونضيفة، فمفيش أي إنذار بينبهك، ولا أي موديل يقدر يصلّحها بعد التسجيل."
        ],
        whyOthersWrong: "مستحيل تطلع الموجة صح (C) لأن 6 أقل من 10، ولا بتطلع خط صفر (B) ولا 11 Hz (A) لأن التردد المسجّل لا يمكن يتعدى نصف معدل العينات (3 Hz)."
      }
    },
    {
      num: 5,
      questionEn: "An image is made 8 times smaller by keeping every 8th pixel, and false rings appear. What prevents them?",
      options: {
        A: "Blur the image first, then keep every 8th pixel",
        B: "Increase the contrast after reducing it",
        C: "Convert the image to grey first",
        D: "Keep every 4th pixel instead"
      },
      answer: "A",
      hintAr: "تصغير الصورة بأخذ بكسل واحد من كل 8 بدون تجهيز بيعمل تداخل مكاني (`spatial aliasing`) على شكل حلقات أو نقوش وهمية. إيه الخطوة اللي لازم نعملها على الصورة «قبل» التصغير عشان نشيل الترددات العالية اللي مش هنقدر نمثلها؟",
      whyEn: "The rings are aliasing in space. Blurring removes the fine detail that the smaller image cannot hold.",
      explanationAr: {
        summary: "الحلقات المزيفة اللي ظهرت لما صغّرنا الصورة 8 مرات بأخذ كل ثامن بكسل هي Aliasing في المكان (Spatial Aliasing). والحل هو تنعيم الصورة أولاً (Blur / Low-pass filter) قبل التصغير عشان نشيل التفاصيل الدقيقة اللي الصورة الصغيرة مش هتقدر تشيلها.",
        details: [
          "التفاصيل الدقيقة في الصورة بتمثّل ترددات مكانية عالية (High spatial frequencies).",
          "لما تعمل Blur قبل التصغير، بتشيل الترددات العالية دي فتتوافق مع حجم الصورة الجديدة وميحصلش Aliasing."
        ],
        whyOthersWrong: "زيادة التباين بعد التصغير (B) بتزوّد التشوه، والتحويل لرمادي (C) مش بيحل الترددات العالية، وأخذ كل رابع بكسل (D) لسه بيعمل تصغير بدون تنعيم وممكن يسبب نفس المشكلة."
      }
    },
    {
      num: 6,
      questionEn: "A loud clap drives a microphone beyond its range, and the peaks of the waveform are cut flat. What is true?",
      options: {
        A: "A filter can restore the peaks afterwards",
        B: "This is rounding error and is always small",
        C: "The peaks are lost and cannot be restored; lower the gain for the next recording",
        D: "Averaging several samples restores the peaks"
      },
      answer: "C",
      hintAr: "صوت تصفيق عالي عدّى أقصى مدى للميكروفون فاتقصّت قمم الموجة وبقت مسطحة (ظاهرة `clipping`). اسأل نفسك: هل المعلومات اللي اتقصّت دي نقدر نرجعها بالسوفتوير بعد التسجيل، ولا اتدمرت للأبد؟",
      whyEn: "Clipping removes information. It must be prevented at recording time.",
      explanationAr: {
        summary: "قصّ قمم الموجة (Clipping) بيحصل لما الصوت يكون أعلى من أقصى مدى يتحمله الميكروفون، والمعلومة اللي اتقصت ضاعت للأبد ولا يمكن استرجاعها — الحل الوحيد إنك تقلل الكسب (Gain) وقت التسجيل الجاي.",
        details: [
          "الـ Clipping بيساوي كل القيم العالية بأقصى قيمة ممكنة (مثلاً 255 أو 1.0)، فشكل القمة الحقيقي اختفى نهائياً.",
          "مبدأ مهم: مشاكل التسجيل زي Aliasing و Clipping لازم تتمنع وقت التسجيل لأن البرمجة بعدها مش بتقدر ترجّع معلومة ضاعت."
        ],
        whyOthersWrong: "لا فلتر (A) ولا متوسط عينات (D) يقدر يخترع القمة اللي اتقصّت، وده مش خطأ تقريب صغير (B) بل تشوه كبير في الإشارة."
      }
    },
    {
      num: 7,
      questionEn: "In a dark room every pixel of a webcam image flickers from frame to frame. What is the best fix?",
      options: {
        A: "Clip the pixel values",
        B: "Use more quantization levels",
        C: "Lower the frame rate",
        D: "Add light"
      },
      answer: "D",
      hintAr: "الأوضة ضلمة فحساس الكاميرا بيعلي الكسب وبيطلع تشويش عشوائي بيخلي البكسلات تتهز من فريم للتاني. فكّر في أبسط وأقوى حل عملي يعالج أصل المشكلة الفيزيائية نفسها قبل ما تلجأ للبرمجة.",
      whyEn: "In the dark the camera raises its gain, which amplifies sensor noise. More light lets it lower the gain.",
      explanationAr: {
        summary: "في الغرفة المظلمة الكاميرا بترفع الكسب (Gain / ISO) تلقائياً عشان تفتّح الصورة، وده بيكبّر ضوضاء الحساس (Sensor noise) فيخلي البكسلات تتهز وترمش من إطار للتاني. أفضل وأبسط حل هو إضافة إضاءة (Add light).",
        details: [
          "لما تزوّد الإضاءة على المشهد، الكاميرا بتنزل الـ Gain تلقائياً، فتزيد نسبة الإشارة إلى الضوضاء (SNR) والصورة تبقى نضيفة وثابتة.",
          "دايماً أصلح مصدر الإشارة في العالم الحقيقي قبل ما تحاول ترقّعها بالسوفتوير."
        ],
        whyOthersWrong: "الـ Clipping (A) بيضيّع تفاصيل، وزيادة مستويات التكميم (B) بتسجل الضوضاء بدقة أعلى مش بتشيلها، وتقليل معدل الإطارات (C) بيبوظ تتبع الحركة."
      }
    },
    {
      num: 8,
      questionEn: "A webcam adjusts its exposure automatically during a recording. Which feature is safest to use?",
      options: {
        A: "A ratio between two parts of the image",
        B: "The brightest pixel value in the frame",
        C: "The mean brightness of the hand region",
        D: "The total energy of the image"
      },
      answer: "A",
      hintAr: "الكاميرا بتغير السطوع (`auto-exposure`) لوحدها أثناء التسجيل، يعني قيم الإضاءة المطلقة للبكسلات مش ثابتة. اختار الميزة (`feature`) اللي ما بتتأثرش بزيادة أو نقص السطوع العام للصورة.",
      whyEn: "Automatic gain changes absolute values. Ratios and shapes do not depend on the gain.",
      explanationAr: {
        summary: "لما الكاميرا تغيّر التعريض (Auto exposure) أثناء التسجيل، كل قيم السطوع بتتضرب في معامل معين (مثلاً ×1.5). لذلك أكثر خاصية آمنة هي النسبة (Ratio) بين جزئين من الصورة لأن المعامل بيختصر في البسط والمقام!",
        details: [
          "لو السطوع اتضرب في عامل k، فالنسبة (k × الجزء الأول) ÷ (k × الجزء التاني) بتفضل ثابتة تماماً مهما اتغيرت الإضاءة أو التعريض.",
          "الأشكال والنسب (Ratios and shapes) بتقاوم تغيّر الـ Gain، عكس القيم المطلقة."
        ],
        whyOthersWrong: "أعلى بكسل (B)، متوسط سطوع اليد (C)، والطاقة الكلية للصورة (D) كلها قيم مطلقة بتتغير فوراً كل ما الكاميرا تعدّل الإضاءة."
      }
    },
    {
      num: 9,
      questionEn: "A hand tracker gives 21 points with x and y each. How long is the raw feature vector of one frame?",
      options: {
        A: "21",
        B: "42",
        C: "63",
        D: "441"
      },
      answer: "B",
      hintAr: "متتبع الإيد بيطلع `21` نقطة، وكل نقطة ليها إحداثيين اتنين (`x` و `y`). احسب إجمالي عدد الأرقام في متجه الخصائص (`feature vector`) لفريم واحد بضرب عدد النقاط في عدد الإحداثيات لكل نقطة.",
      whyEn: "21 points × 2 coordinates = 42 numbers.",
      explanationAr: {
        summary: "كل نقطة من الـ 21 نقطة ليها إحداثيين (x و y)، إذن طول متجه الخصائص (Feature vector) للإطار الواحد = 21 × 2 = 42 رقم.",
        details: [
          "21 نقطة × 2 إحداثي (x, y) = 42 قيمة.",
          "لو كان عندنا إحداثي تالت z (ثلاثي الأبعاد) كان هيبقى 21 × 3 = 63."
        ],
        whyOthersWrong: "21 ده عدد النقط بس، 63 لو كانت 3D، و 441 هو 21×21 وملوش علاقة."
      }
    },
    {
      num: 10,
      questionEn: "Why is the wrist point subtracted from all hand points?",
      options: {
        A: "So that the position of the hand in the picture does not matter",
        B: "So that the size of the hand does not matter",
        C: "So that the numbers fit into 8 bits",
        D: "So that the hand is rotated upright"
      },
      answer: "A",
      hintAr: "لما تطرح إحداثيات نقطة المعصم (`wrist`) من كل نقاط الإيد التانية، المعصم بيبقى هو نقطة الأصل `(0, 0)` وكل النقاط بتتقاس بالنسبة له. فكّر ده بيلغي تأثير إيه: مكان الإيد جوه الكادر، ولا حجمها، ولا دورانها؟",
      whyEn: "After the subtraction the wrist is at (0, 0) wherever the hand is. Dividing by the hand size removes the distance to the camera.",
      explanationAr: {
        summary: "طرح إحداثيات المعصم (Wrist) من كل نقاط اليد بيخلّي المعصم دايماً عند نقطة الأصل (0, 0)، وبالتالي مكان اليد في الصورة (يمين، شمال، فوق، تحت) مبقتش يفرق (Translation invariance).",
        details: [
          "الطرح (Subtracting the wrist) ← بيزيل تأثير الموقع (Position).",
          "القسمة على طول مرجعي (Dividing by hand size) ← بتزيل تأثير الحجم والمسافة من الكاميرا (Scale).",
          "تذكر التفرقة دي كويس جداً لأنها بتتكرر في المحاضرات والامتحانات!"
        ],
        whyOthersWrong: "الحجم (B) بنزيله بالقسمة مش بالطرح، والدوران (D) بيحتاج تدوير بالزاوية، ومالوش علاقة بـ 8 bits (C)."
      }
    },
    {
      num: 11,
      questionEn: "A feature has mean 200 and standard deviation 50 in the training set. What is the standardized value of a new sample with value 275?",
      options: {
        A: "0.75",
        B: "1.5",
        C: "5.5",
        D: "75"
      },
      answer: "B",
      hintAr: "مسألة تقييس (`Standardization / Z-score`): طبّق القانون `z = (x − mean) ÷ std` بالتعويض بـ `x = 275` و `mean = 200` و `std = 50`.",
      whyEn: "z = (275 − 200) ÷ 50 = 1.5.",
      explanationAr: {
        summary: "قانون التقييس (Standardization / Z-score) هو: z = (القيمة − المتوسط) ÷ الانحراف المعياري. بالتعويض: (275 − 200) ÷ 50 = 75 ÷ 50 = 1.5.",
        details: [
          "الفرق عن المتوسط = 275 − 200 = 75.",
          "نقسم على الانحراف المعياري 50: 75 ÷ 50 = 1.5.",
          "المعنى: العينة دي أعلى من المتوسط بمقدار 1.5 انحراف معياري."
        ],
        whyOthersWrong: "75 (D) هي البسط بس قبل القسمة على 50، و 5.5 (C) هي قسمة 275 ÷ 50 بدون طرح المتوسط، و 0.75 (A) قسمة خاطئة."
      }
    },
    {
      num: 12,
      questionEn: "Where must the mean and the standard deviation used for scaling come from?",
      options: {
        A: "From all the data together, training and test",
        B: "From each new sample separately",
        C: "From the test data, so that the test scores are fair",
        D: "From the training data only, then applied unchanged to test and live data"
      },
      answer: "D",
      hintAr: "السؤال عن منع تسريب البيانات (`Data Leakage`) أثناء تطبيع الخصائص (`Feature Scaling`). المتوسط والانحراف المعياري لازم يتحسبوا من أنهي جزء من البيانات فقط، وبعدها يتطبقوا زي ما هما على الباقي؟",
      whyEn: "Statistics computed with the test data let information from the test set leak into training.",
      explanationAr: {
        summary: "المتوسط والانحراف المعياري المستخدمين في الـ Scaling لازم يتحسبوا من بيانات التدريب فقط (Training data only)، وبعدين نطبّق نفس الرقمين بالظبط بدون تغيير على بيانات الاختبار والبيانات الحية.",
        details: [
          "لو حسبتهم من كل البيانات مع بعض (Training + Test)، يبقى حصل تسريب بيانات (Data Leakage) لأن النموذج شاف معلومات عن مجموعة الاختبار.",
          "وكمان في التشغيل الحقيقي (Live) العينة بتجيلك واحدة واحدة، فلازم يكون عندك المتوسط والانحراف جاهزين من التدريب."
        ],
        whyOthersWrong: "A و C فيهم Data Leakage بيدمر نزاهة الاختبار، و B مستحيل أصلاً لأن عينة واحدة ملهاش انحراف معياري (هيكون صفر!)."
      }
    },
    {
      num: 13,
      questionEn: "What is the Euclidean distance between a = (1, 2) and b = (4, 6)?",
      options: {
        A: "3.5",
        B: "5",
        C: "7",
        D: "25"
      },
      answer: "B",
      hintAr: "قانون المسافة الإقليدية بين نقطتين هو `√((x2 − x1)² + (y2 − y1)²)`. احسب فرق الـ `x` وربّعه، وفرق الـ `y` وربّعه، واجمعهم وخد الجذر التربيعي.",
      whyEn: "√((4 − 1)² + (6 − 2)²) = √(9 + 16) = 5.",
      explanationAr: {
        summary: "المسافة الإقليدية (Euclidean Distance) هي الجذر التربيعي لمجموع مربعات الفروق: √((4 − 1)² + (6 − 2)²) = √(3² + 4²) = √(9 + 16) = √25 = 5.",
        details: [
          "فرق الإحداثي الأول: 4 − 1 = 3 ← تربيعه = 9.",
          "فرق الإحداثي التاني: 6 − 2 = 4 ← تربيعه = 16.",
          "المجموع = 9 + 16 = 25، والجذر التربيعي = 5 (مثلث فيثاغورس الشهير 3-4-5)."
        ],
        whyOthersWrong: "25 (D) هي المسافة قبل أخذ الجذر، و 7 (C) هي مجموع الفروق (3+4) أي مسافة مانهاتن مش الإقليدية، و 3.5 (A) هو المتوسط."
      }
    },
    {
      num: 14,
      questionEn: "Feature 1 is hand height in pixels (0 to 480). Feature 2 is a finger-spread ratio (0 to 1). Without scaling, what decides the distance between two hands?",
      options: {
        A: "Both features equally",
        B: "Almost only the height in pixels",
        C: "Neither: distances ignore units",
        D: "Almost only the finger spread"
      },
      answer: "B",
      hintAr: "عندك خاصية أرقامها كبيرة جداً (من 0 لـ 480) وخاصية تانية أرقامها صغيرة جداً (من 0 لـ 1). لما تحسب المسافة الإقليدية من غير `scaling` وتربّع الفروق، مين الخاصية اللي هتبلع التانية وتسيطر بالكامل على المسافة؟",
      whyEn: "The feature with the larger numbers dominates every squared difference.",
      explanationAr: {
        summary: "بدون Scaling، الخاصية اللي أرقامها كبيرة (ارتفاع اليد بالبكسل من 0 إلى 480) بتسيطر تماماً على حساب المسافة وتلغي فعلياً تأثير خاصية انفراج الأصابع (من 0 إلى 1).",
        details: [
          "في المسافة الإقليدية بنربّع الفروق: فرق بسيط 20 بكسل تربيعه 400، بينما أقصى فرق ممكن في انفراج الأصابع (من قبضة 0 لكف مفتوح 1) تربيعه 1 بس!",
          "400 قصاد 1 معناها إن المسافة مش شايفة أصلاً غير البكسلات!"
        ],
        whyOthersWrong: "المسافة مش بتتجاهل الوحدات (C غلط) بل بتتعامل مع الأرقام المجردة، عشان كده الأكبر رقماً هو اللي بيسيطر، مش بالتساوي (A) ولا الأصغر (D)."
      }
    },
    {
      num: 15,
      questionEn: "Which list gives the four steps of a nearest-neighbour classifier in order?",
      options: {
        A: "Store, measure, pick, vote",
        B: "Train, test, store, report",
        C: "Measure, store, vote, pick",
        D: "Pick, vote, measure, store"
      },
      answer: "A",
      hintAr: "افتكر مصنف أقرب جار (`k-NN`) بيشتغل إزاي لما تجيله عينة جديدة: الأول يقيس المسافات بين العينة الجديدة وكل عينات التدريب، وبعدها يختار أقرب `k` جيران، وفي الآخر ياخد قرار الفئة بتصويت الأغلبية — راجع الترتيب المنطقي للخطوات الأربعة.",
      whyEn: "Store labelled examples, measure distances to all of them, pick the k nearest, let them vote.",
      explanationAr: {
        summary: "خطوات مصنّف أقرب الجيران (k-NN) الأربع بالترتيب هي: خزّن (Store) ← قِس المسافات (Measure) ← اختار أقرب k جيران (Pick) ← صوّت للفئة الفائزة (Vote).",
        details: [
          "1) Store: حفظ أمثلة التدريب ومعاها تصنيفاتها.",
          "2) Measure: عند وصول عينة جديدة، حساب المسافة بينها وبين كل الأمثلة المخزنة.",
          "3) Pick: اختيار أقرب k أمثلة (أصغر k مسافات).",
          "4) Vote: عمل تصويت بالأغلبية بين الجيران الـ k لتحديد تصنيف العينة الجديدة."
        ],
        whyOthersWrong: "C و D ترتيبهم معكوس (مستحيل تصوّت قبل ما تقيس وتختار الجيران)، و B مش خطوات عمل خوارزمية k-NN."
      }
    },
    {
      num: 16,
      questionEn: "Why is k in k-nearest neighbours usually an odd number such as 3 or 5?",
      options: {
        A: "So that the classifier needs no scaling",
        B: "Because even values are slower to compute",
        C: "So that two classes cannot tie in the vote",
        D: "Because the training set must have an odd size"
      },
      answer: "C",
      hintAr: "لو بتصنّف بين فئتين واختارت `k` رقم زوجي زي 2 أو 4، إيه المشكلة اللي ممكن تحصل في التصويت بين الجيران؟ اختيار رقم فردي بيمنع المشكلة دي.",
      whyEn: "With two classes and an odd k one class always has the majority.",
      explanationAr: {
        summary: "بنختار k رقم فردي (زي 3 أو 5) عشان لما يكون عندنا فئتين (Two classes) مستحيل يحصل تعادل في التصويت (Tie)، لازم دايماً فئة واحدة تكسب بالأغلبية.",
        details: [
          "لو k = 4 ممكن جارين يقولوا palm وجارين يقولوا fist فيحصل تعادل.",
          "لو k = 3 أو 5، دايماً في أغلبية واضحة (مثلاً 2 قصاد 1، أو 3 قصاد 2)."
        ],
        whyOthersWrong: "الرقم الفردي ملوش أي علاقة بإلغاء الـ Scaling (A)، ولا بسرعة الحساب (B)، ولا بحجم بيانات التدريب (D)."
      }
    },
    {
      num: 17,
      questionEn: "A model scores 95% with a random split and 78% with a split by person. Which number describes what a new user will see?",
      options: {
        A: "The average, 86.5%",
        B: "Neither; only the training score matters",
        C: "78%, the split by person",
        D: "95%, the random split"
      },
      answer: "C",
      hintAr: "التقسيم العشوائي بيخلّي فريمات لنفس الشخص موجودة في التدريب والاختبار فالنموذج بيحفظ الشخص، أما التقسيم حسب الشخص (`split by person`) فبيختبر النموذج على ناس جديدة تماماً. أنهي رقم فيهم بيعبّر عن الأداء الحقيقي مع مستخدم جديد؟",
      whyEn: "In a random split the same people appear in training and test. A new user was never seen, as in the split by person.",
      explanationAr: {
        summary: "الرقم الصادق اللي بيوصف أداء النظام مع مستخدم جديد هو 78% (التقسيم حسب الشخص — Split by person)، لأن المستخدم الجديد عمر الموديل ما شافه قبل كده في التدريب.",
        details: [
          "في التقسيم العشوائي (Random split): نفس الشخص بتكون لقطات منه في التدريب ولقطات شبهها جداً في الاختبار، فالموديل بيتعرف على 'الشخص نفسه' ويدّي رقم مبالغ فيه (95%).",
          "في التقسيم حسب الشخص (Split by person): أشخاص كاملين بيتفصلوا للاختبار بس، وده اللي بيحاكي الواقع لما مستخدم جديد يجرّب البرنامج."
        ],
        whyOthersWrong: "95% مضلل بسبب تسريب نفس الأشخاص، المتوسط (A) ملوش معنى إحصائي، ودرجة التدريب (B) لا تُذكر أبداً كنتيجة."
      }
    },
    {
      num: 18,
      questionEn: "A test set was used to choose the scaling statistics and k, and the reported score is 97%. What is wrong?",
      options: {
        A: "The test set influenced the model, so 97% is too optimistic",
        B: "k should have been chosen on the training score instead of any held-out data",
        C: "The scaling should be applied after the classifier",
        D: "Nothing; using the test set gives the most accurate settings"
      },
      answer: "A",
      hintAr: "مجموعة الاختبار (`test set`) لازم تفضل مخفية تماماً لحد آخر خطوة. لو استخدمتها في حساب إحصائيات التقييس واختيار قيمة `k`، ده اسمه إيه علمياً وإيه تأثيره على النتيجة المعلنة (`97%`)؟",
      whyEn: "Whatever touches the test set during development is no longer a fair test.",
      explanationAr: {
        summary: "المشكلة هنا إن مجموعة الاختبار (Test set) أثّرت على قرارات بناء النموذج (الـ Scaling واختيار k)، وبالتالي نتيجة 97% متفائلة زيادة عن اللزوم ومضللة (Data leakage / Over-optimistic).",
        details: [
          "مجموعة الاختبار لازم تفضل 'مقفول عليها في درج' ومتتلمسش غير مرة واحدة بس في النهاية للتقييم النهائي.",
          "عشان تختار قيمة k صح، لازم تستخدم مجموعة تحقق منفصلة (Validation set) أو Cross-validation جوه بيانات التدريب فقط."
        ],
        whyOthersWrong: "اختيار k على درجة التدريب (B) غلط لأن 1-NN دايماً بياخد 100% على بيانات التدريب، وتطبيق الـ Scaling بعد المصنّف (C) ملوش معنى لأن المصنّف محتاج المسافات متقاسة أصلاً، و D غلط تماماً."
      }
    },
    {
      num: 19,
      questionEn: "A detector decides once per minute. It catches 98% of real events and raises a false alarm in 0.5% of normal minutes. The event happens once per day (1440 minutes). About how many false alarms are there per day?",
      options: {
        A: "0.5",
        B: "1",
        C: "7",
        D: "14"
      },
      answer: "C",
      hintAr: "مسألة معدل الإنذارات الكاذبة: في اليوم `1440` دقيقة، وكلهم تقريباً دقائق عادية (`1439` دقيقة). اضرب عدد الدقائق العادية في نسبة الإنذار الكاذب (`0.5% = 0.005`) عشان تجيب عدد الإنذارات الكاذبة التقريبي في اليوم.",
      whyEn: "0.005 × 1439 normal minutes ≈ 7.2 false alarms, against about 1 real alarm. When it sounds, the chance of a real event is only about 12%.",
      explanationAr: {
        summary: "اليوم فيه 1440 دقيقة: دقيقة واحدة فيها الحدث الحقيقي، و 1439 دقيقة عادية. نسبة الإنذار الكاذب 0.5% = 0.005، إذن عدد الإنذارات الكاذبة يومياً = 0.005 × 1439 ≈ 7.2، أي حوالي 7 إنذارات كاذبة في اليوم!",
        details: [
          "الخطوة 1: تحويل النسبة لكسر عشري: 0.5% = 0.5 ÷ 100 = 0.005.",
          "الخطوة 2: الضرب في عدد الدقائق العادية: 0.005 × 1439 = 7.195 ≈ 7.",
          "لاحظ المفارقة (Base-rate fallacy): رغم إن نسبة الخطأ شكلها صغير جداً (0.5%)، بيطلعلك 7 إنذارات كاذبة قصاد إنذار واحد حقيقي في اليوم!"
        ],
        whyOthersWrong: "0.5 (A) هي النسبة المئوية نفسها، 1 (B) عدد الأحداث الحقيقية، و 14 (D) ضعف الناتج (لو افترضت 1% بدل 0.5%)."
      }
    },
    {
      num: 20,
      questionEn: "In Activity 2, what happened when the features were not scaled (--no-scale)?",
      options: {
        A: "The scores rose, because raw values carry more information",
        B: "The program stopped with an error",
        C: "The area of the hand in pixels took over and the scores fell to about 52%",
        D: "Nothing changed, because k-NN ignores units"
      },
      answer: "C",
      hintAr: "السؤال عن نتيجة تجربة `Activity 2` لما شغّلنا مصنف `k-NN` من غير تقييس الخصائص (`--no-scale`). افتكر إيه اللي بيحصل لما خاصية واحدة مداها كبير (زي مساحة الإيد بالبكسل) تسيطر على حساب المسافة.",
      whyEn: "One large-valued feature decided every distance, and it depends on the distance to the camera, not on the gesture.",
      explanationAr: {
        summary: "في النشاط التاني (Activity 2) لما شغّلنا الكود بدون Scaling (خيار --no-scale)، خاصية مساحة اليد بالبكسل (أرقامها ضخمة) سيطرت على كل المسافات ووقّعت الدقة لحوالي 52%!",
        details: [
          "مساحة اليد بالبكسل بتعتمد أصلاً على قرب المستخدم أو بعده عن الكاميرا، مش على نوع الإيماءة.",
          "بسبب كبر أرقامها، لغت تأثير باقي الخصائص المفيدة فانهارت دقة k-NN."
        ],
        whyOthersWrong: "البرنامج مش بيوقف بـ Error (B)، والنتيجة مش بتزيد (A) ولا بتفضل ثابتة (D) لأن k-NN شديد الحساسية لمقياس الأرقام."
      }
    }
  ],
  problems: [
    {
      id: "2.1",
      titleEn: "Choosing a sampling rate",
      titleAr: "اختيار معدل أخذ العينات المناسب",
      introEn: "A group builds two sensing systems: a camera that recognizes hand swipes for the gesture presenter, and a wrist accelerometer that measures hand tremor. In the lecture, a 5 Hz wave sampled at 6 Hz looked like a 1 Hz wave (6 − 5 = 1).",
      parts: [
        {
          label: "a",
          questionEn: "A swipe lasts 0.3 s. How many frames does the camera take of one swipe at 30, 15 and 5 frames per second? Which rates are usable?",
          directSolutionEn: "30 fps: 0.3 × 30 = 9 frames. 15 fps: 4.5, so 4 or 5 frames. 5 fps: 1.5, so 1 or 2 frames. 30 and 15 fps show the path of the hand; at 5 fps the hand seems to jump or the swipe is missed.",
          explanationAr: "بنضرب زمن الحركة (0.3 ثانية) في كل معدل إطارات:\n• عند 30 fps: 0.3 × 30 = 9 إطارات (ممتاز جداً، مسار اليد واضح وناعم).\n• عند 15 fps: 0.3 × 15 = 4.5 يعني 4 أو 5 إطارات (مقبول ولسه بيبيّن اتجاه ومسار الحركة).\n• عند 5 fps: 0.3 × 5 = 1.5 يعني إطار واحد أو اتنين بس! وده غير صالح للاستخدام لأن اليد هتظهر كأنها بتنط فجأة أو التلويحة كلها تضيع بين إطارين.\nإذن 30 و 15 fps صالحين للاستخدام، أما 5 fps فلا."
        },
        {
          label: "b",
          questionEn: "The tremor has frequencies up to 6 Hz. What is the lowest sampling rate allowed by the sampling rule, and which rate would you choose with the practical margin?",
          directSolutionEn: "The rule needs f_s > 2 × 6 = 12 Hz. With the margin: 2.5 × 6 = 15 Hz, so 15 Hz or more (in practice 20 to 50 Hz for body movement).",
          explanationAr: "حسب قاعدة Nyquist: أقل معدل مسموح بيه لازم يكون أكبر من ضعف أعلى تردد:\nf_s > 2 × 6 = 12 Hz.\nأما بالهامش العملي (2.5 × f_max):\n2.5 × 6 = 15 Hz، فنختار 15 Hz أو أعلى (وعملياً لحركة الجسم بنستخدم من 20 إلى 50 Hz)."
        },
        {
          label: "c",
          questionEn: "The accelerometer is set to 10 Hz by mistake, and a 9 Hz vibration is present. By analogy with the lecture example, what frequency appears in the data? Why is this dangerous?",
          directSolutionEn: "10 − 9 = 1 Hz. The data shows a slow 1 Hz movement that does not exist. It looks like normal data, so nothing warns the user; no model can repair it afterwards.",
          explanationAr: "بنفس قياس مثال المحاضرة (6 − 5 = 1 Hz)، هنا اهتزاز 9 Hz اتقاس بمعدل 10 Hz (أقل من 2 × 9 = 18 Hz)، فالتردد المزيف اللي هيظهر في البيانات هو:\n10 − 9 = 1 Hz.\nالخطورة هنا إن البيانات هتظهر حركة بطيئة 1 Hz غير موجودة في الواقع، وشكلها طبيعي جداً فمحدش هيحس إن في غلطة، ومفيش أي خوارزمية أو موديل يقدر يصلّحها بعد ما اتسجلت."
        },
        {
          label: "d",
          questionEn: "To save memory, the group wants to keep every 4th frame of the camera images, reduced in size. What must they do before reducing the size, and why?",
          directSolutionEn: "Blur each image before making it smaller. Fine detail that the small image cannot hold would otherwise create false patterns (aliasing in space), as with the rings in the lecture.",
          explanationAr: "قبل ما يصغّروا حجم كل صورة، لازم يعملوا لها تنعيم (Blur / Gaussian blur).\nالسبب: التفاصيل الدقيقة في الصورة الأصلية بتمثّل ترددات مكانية عالية الصورة الصغيرة مش بتقدر تستوعبها، فلو ما شلناهاش بالـ Blur الأول هتتحول لأنماط وحلقات مزيفة (Spatial aliasing) زي مثال الحلقات في المحاضرة."
        }
      ],
      quickSummaryEn: "9, 4–5 and 1–2 frames; at least 12 Hz, choose 15 Hz or more; a false 1 Hz signal appears; blur before reducing.",
      overallTakeawayAr: "قوانين ثابتة للامتحان: عدد الإطارات = الزمن × fps، الحد الأدنى = 2 × f_max، الهامش العملي = 2.5 × f_max، التردد المزيف = |f_s − f|، وقبل تصغير أي صورة اعمل Blur عشان تمنع الـ Spatial Aliasing."
    },
    {
      id: "2.2",
      titleEn: "Scaling decides the nearest neighbour",
      titleAr: "كيف يغيّر الـ Scaling قرار أقرب جار (1-NN)",
      introEn: "Four training examples are described by hand width in pixels and finger-spread ratio:",
      dataBlock: {
        type: "table",
        headers: ["example", "width (px)", "spread", "label"],
        rows: [
          ["A", "120", "0.85", "palm"],
          ["B", "180", "0.80", "palm"],
          ["C", "100", "0.20", "fist"],
          ["D", "160", "0.25", "fist"]
        ]
      },
      postIntroEn: "A new hand x has width 175 px and spread 0.30. Use 1-nearest neighbour.",
      parts: [
        {
          label: "a",
          questionEn: "Compute the distance from x to B and to D with the raw values. Which label does 1-NN give? (A and C are farther away.)",
          directSolutionEn: "x–B: √(5² + 0.5²) = 5.02. x–D: √(15² + 0.05²) = 15.0. B is nearer, so 1-NN says palm.",
          explanationAr: "نحسب المسافة الإقليدية بالأرقام الخام بين اليد الجديدة x = (175, 0.30) وكل من B و D:\n• المسافة إلى B = (180, 0.80):\nفرق العرض = 175 − 180 = −5، فرق الانفراج = 0.30 − 0.80 = −0.50.\nالمسافة = √(5² + 0.5²) = √(25 + 0.25) = √25.25 = 5.02.\n• المسافة إلى D = (160, 0.25):\nفرق العرض = 175 − 160 = 15، فرق الانفراج = 0.30 − 0.25 = 0.05.\nالمسافة = √(15² + 0.05²) = √(225 + 0.0025) ≈ 15.0.\nبما إن 5.02 أصغر بكتير من 15.0، يبقى B أقرب، وبالتالي 1-NN هيقول إن اليد palm (كف مفتوح)!"
        },
        {
          label: "b",
          questionEn: "Compute the mean and the standard deviation (divide by n = 4) of each feature over the training set.",
          directSolutionEn: "Width: mean 140, standard deviation √((20² + 40² + 40² + 20²) ÷ 4) = √1000 = 31.6. Spread: mean 0.525, standard deviation √((0.325² + 0.275² + 0.325² + 0.275²) ÷ 4) = 0.301.",
          explanationAr: "نحسب المتوسط والانحراف المعياري على أمثلة التدريب الأربعة فقط (A, B, C, D):\n1) خاصية العرض (width): القيم 120, 180, 100, 160.\n• المتوسط = (120 + 180 + 100 + 160) ÷ 4 = 560 ÷ 4 = 140.\n• الفروق عن المتوسط: −20, +40, −40, +20.\n• متوسط مربعات الفروق = (400 + 1600 + 1600 + 400) ÷ 4 = 4000 ÷ 4 = 1000.\n• الانحراف المعياري = √1000 ≈ 31.6.\n\n2) خاصية انفراج الأصابع (spread): القيم 0.85, 0.80, 0.20, 0.25.\n• المتوسط = (0.85 + 0.80 + 0.20 + 0.25) ÷ 4 = 2.10 ÷ 4 = 0.525.\n• الفروق عن المتوسط: +0.325, +0.275, −0.325, −0.275.\n• متوسط مربعات الفروق = (0.105625 + 0.075625 + 0.105625 + 0.075625) ÷ 4 = 0.090625.\n• الانحراف المعياري = √0.090625 ≈ 0.301."
        },
        {
          label: "c",
          questionEn: "Standardize B, D and x, and compute the distances from x to B and to D again. Which label does 1-NN give now?",
          directSolutionEn: "B = (40 ÷ 31.6, 0.275 ÷ 0.301) = (1.27, 0.91). D = (0.63, −0.91). x = (35 ÷ 31.6, −0.225 ÷ 0.301) = (1.11, −0.75). x–B = √(0.16² + 1.66²) = 1.67. x–D = √(0.48² + 0.17²) = 0.50. D is nearer, so 1-NN says fist.",
          explanationAr: "نطبّق قانون z = (القيمة − المتوسط) ÷ الانحراف المعياري على B و D و x:\n• B: عرض = (180 − 140) ÷ 31.6 = +1.27 | انفراج = (0.80 − 0.525) ÷ 0.301 = +0.91 → B = (1.27, 0.91).\n• D: عرض = (160 − 140) ÷ 31.6 = +0.63 | انفراج = (0.25 − 0.525) ÷ 0.301 = −0.91 → D = (0.63, −0.91).\n• x: عرض = (175 − 140) ÷ 31.6 = +1.11 | انفراج = (0.30 − 0.525) ÷ 0.301 = −0.75 → x = (1.11, −0.75).\n\nدلوقتي نحسب المسافات الجديدة:\n• x إلى B: √((1.11 − 1.27)² + (−0.75 − 0.91)²) = √(0.16² + 1.66²) ≈ 1.67.\n• x إلى D: √((1.11 − 0.63)² + (−0.75 − (−0.91))²) = √(0.48² + 0.16²) ≈ 0.50.\nدلوقتي D أقرب بكتير (0.50 قصاد 1.67)، إذن 1-NN بيقول fist (قبضة)!"
        },
        {
          label: "d",
          questionEn: "Which answer is right for this hand, and what does the example teach?",
          directSolutionEn: "Fist: its finger spread (0.30) is like the fists. Without scaling, the width in pixels, which depends on the distance to the camera, decided alone. Scale every feature, with statistics from the training data only.",
          explanationAr: "الإجابة الصح هي fist (قبضة)، لأن انفراج الأصابع فيها 0.30 وده قريب جداً من القبضات (0.20 و 0.25) وبعيد تماماً عن الكف المفتوح (0.80 و 0.85).\nالمثال ده بيعلّمنا درس خطير: بدون Scaling، الخاصية صاحبة الأرقام الكبيرة (العرض بالبكسل، واللي أصلاً بيتغير لمجرد إنك قربت من الكاميرا) هي اللي أخدت القرار لوحدها وطلعت نتيجة غلط! فلازم دايماً نعمل Scaling لكل الخصائص باستخدام إحصائيات التدريب فقط."
        }
      ],
      quickSummaryEn: "Raw: palm (wrong); standardized: fist (right). The feature with the largest numbers decides an unscaled distance.",
      overallTakeawayAr: "مسألة كلاسيكية جداً في الامتحانات! احفظ خطواتها: مسافة خام ← متوسط وانحراف التدريب ← z-score لكل نقطة ← مسافة بعد التقييس ← مقارنة القرار قبل وبعد."
    },
    {
      id: "2.3",
      titleEn: "A detector that is 99.5% accurate",
      titleAr: "مفارقة الكاشف ذي الدقة 99.5%",
      introEn: "During a one-hour lecture, the gesture presenter makes one decision per second (3600 decisions). The presenter gives 20 real \"next\" gestures, each covering one decision. The detector finds 95% of the real gestures, and fires by mistake on 0.5% of the other decisions.",
      parts: [
        {
          label: "a",
          questionEn: "How many real gestures are detected, and how many false alarms occur in the hour?",
          directSolutionEn: "Real: 0.95 × 20 = 19. Other decisions: 3600 − 20 = 3580; false alarms: 0.005 × 3580 = 17.9, about 18.",
          explanationAr: "نقسّم الـ 3600 قرار في الساعة لجزئين:\n1) القرارات الحقيقية (20 إيماءة): الكاشف لقط 95% منهم ← TP = 0.95 × 20 = 19 إيماءة صحيحة (وفوّت واحدة بس FN = 1).\n2) باقي القرارات بدون إيماءة: 3600 − 20 = 3580 قرار. الكاشف غلط في 0.5% منهم (يعني 0.005) ← FP = 0.005 × 3580 = 17.9، أي حوالي 18 إنذار كاذب في الساعة!"
        },
        {
          label: "b",
          questionEn: "When the slide changes, what is the chance that the presenter really meant it?",
          directSolutionEn: "19 ÷ (19 + 17.9) = 0.51: only about half of the slide changes were intended.",
          explanationAr: "دي بالظبط هي الـ Precision! السلايد اتغيّر إجمالي (19 مرة صح + 17.9 مرة غلط = 36.9 مرة).\nإذن احتمال إن تغيير السلايد كان مقصود فعلاً = 19 ÷ (19 + 17.9) = 19 ÷ 36.9 ≈ 0.51 (يعني 51% بس — نص مرات تقليب السلايد في المحاضرة بتحصل لوحدها بالغلط!)."
        },
        {
          label: "c",
          questionEn: "Compute the accuracy of the detector over all 3600 decisions.",
          directSolutionEn: "Correct decisions: 19 detected gestures + 0.995 × 3580 = 3562 correct silences, together 3581 of 3600: 99.5%.",
          explanationAr: "نجمع كل القرارات الصح (TP + TN) ونقسم على 3600:\n• TP = 19 إيماءة ملقوطة صح.\n• TN = 3580 − 17.9 = 3562.1 (أو 0.995 × 3580 ≈ 3562 ثانية صمت صح).\n• إجمالي القرارات الصح = 19 + 3562 = 3581 قرار من أصل 3600.\n• Accuracy = 3581 ÷ 3600 = 0.9947 ≈ 99.5%!"
        },
        {
          label: "d",
          questionEn: "Why is accuracy a poor summary here, and which two numbers would you report instead?",
          directSolutionEn: "Real gestures are rare (20 of 3600), so a detector that never fires would still be 99.4% accurate. Report the share of gestures found (95%) and the false alarms per hour (about 18), which is what the presenter feels.",
          explanationAr: "ليه الـ Accuracy سيئة ومضللة هنا؟ لأن الإيماءات الحقيقية نادرة جداً (20 بس من أصل 3600)، لدرجة إن نظام فاشل مبيشتغلش أصلاً وعمره ما بيقلّب السلايد هياخد دقة 3580 ÷ 3600 = 99.4%!\nالبديل الصحيح: نبلّغ عن رقمين بيحس بيهم المحاضر فعلياً:\n1) نسبة الإيماءات الحقيقية اللي اتلقطت (Recall = 95%).\n2) عدد الإنذارات الكاذبة في الساعة (False alarms per hour ≈ 18) — أو الـ Precision."
        }
      ],
      quickSummaryEn: "19 real and about 18 false alarms; about 51% of slide changes are intended; 99.5% accuracy hides this.",
      overallTakeawayAr: "لما يكون الحدث نادر (Rare event)، رقم Accuracy العالي (99.5%) بيكون خداع تماماً — احسب دايماً TP و FP و Precision وعدد الإنذارات الكاذبة في الساعة."
    }
  ]
});
