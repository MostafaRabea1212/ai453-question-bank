window.AI453_LECTURES.push({
  id: 6,
  number: 6,
  titleEn: "Movements in Time",
  titleAr: "الحركات عبر الزمن",
  subtitleAr: "التصويت بالأغلبية، النوافذ المنزلقة، ومطابقة الزمن الديناميكي DTW",
  mcqs: [
    {
      num: 1,
      questionEn: "Why can a classifier that looks at one frame at a time not tell \"swipe right\" from \"swipe left\"?",
      options: {
        A: "Both contain the same pictures, in the opposite order",
        B: "One frame has too few pixels",
        C: "Swipes cannot be detected by a camera",
        D: "The hand moves too fast for one frame"
      },
      answer: "A",
      hintAr: "لقطة واحدة (`single frame`) بتوريك إيد مفتوحة في النص بس، من غير ما تعرف كانت فين قبلها ورايحة فين بعدها! إيه المعلومة الأساسية الناقصة في الفريم الواحد اللي بتميز السحب يمين من السحب شمال؟",
      whyEn: "Order is a property of a sequence. A single frame has no order.",
      explanationAr: {
        summary: "التلويح يميناً والتلويح يساراً فيهم نفس صور اليد بالظبط (يسار، وسط، يمين) لكن بترتيب زمني معكوس! المصنّف اللي بيبص على إطار واحد بس مش شايف أي ترتيب زمني، فمستحيل يفرّق بينهم.",
        details: [
          "الترتيب الزمني (Temporal order) صفة للتتابع (Sequence) مش للصورة المفردة."
        ],
        whyOthersWrong: "المشكلة مش عدد البكسلات (B) ولا استحالة التصوير (C) ولا سرعة اليد (D)، بل غياب البُعد الزمني والترتيب."
      }
    },
    {
      num: 2,
      questionEn: "What is the rule of a majority vote over the last N frames?",
      options: {
        A: "Output the label with the highest single score in the window",
        B: "Output the label of the first of the last N frames",
        C: "Output a label only if all N frames agree",
        D: "Output the label that occurs most often among the last N frame labels"
      },
      answer: "D",
      hintAr: "تصويت الأغلبية (`majority vote`) على آخر `N` فريم بيجمع التوقعات بتاعة آخر `N` فريمات ويخرج أنهي فئة؟",
      whyEn: "One wrong frame among correct ones is outvoted. N is odd so that two classes cannot tie.",
      explanationAr: {
        summary: "قاعدة التصويت بالأغلبية (Majority vote) على آخر N إطار ببساطة هي: نعدّ تكرار كل تصنيف في آخر N إطار ونطلّع التصنيف اللي اتكرر أكتر عدد من المرات.",
        details: [
          "لو إطار واحد غلط وسط 4 إطارات صح، الأغلبية بتغلبه وبتطلع النتيجة نضيفة وثابتة.",
          "عادة بنختار N رقم فردي (زي 3 أو 5) عشان ميحصلش تعادل بين فئتين."
        ],
        whyOthersWrong: "A يأخذ أعلى ثقة واحدة فقط (فلو إطار واحد شاذ واثق بغلط هيبوظها)، و B يأخذ أول إطار فقط، و C يشترط الإجماع الكامل (All N) وده أشد بكتير من الأغلبية."
      }
    },
    {
      num: 3,
      questionEn: "A majority vote over N = 15 frames runs at 30 frames per second. About how much delay does it add?",
      options: {
        A: "0.03 s",
        B: "0.25 s",
        C: "0.5 s",
        D: "15 s"
      },
      answer: "B",
      hintAr: "عشان الفئة الجديدة تغلب الأغلبية في نافذة طولها `N = 15` فريم، لازم على الأقل نص النافذة (حوالي `7` إلى `8` فريمات) يقلبوا للفئة الجديدة. اقسم نص عدد الفريمات على `30 fps` عشان تجيب التأخير التقريبي بالثانية.",
      whyEn: "About half the window: 7.5 frames ÷ 30 = 0.25 s.",
      explanationAr: {
        summary: "التأخير اللي بيضيفه التصويت بالأغلبية بيكون حوالي نص طول النافذة (N ÷ 2) لأن المخرج بيتغير أول ما أكتر من نص النافذة يتغير! هنا نص الـ 15 = 7.5 إطار، وعند 30 fps يبقى التأخير = 7.5 ÷ 30 = 0.25 ثانية.",
        details: [
          "خلي بالك من الفرق ده في الامتحان!",
          "قاعدة 'N إطار متتالي بنفس القرار' (زي المحاضرة 1 و 4): التأخير = N ÷ fps كامل.",
          "قاعدة 'التصويت بالأغلبية Majority vote على N إطار': التأخير ≈ (N ÷ 2) ÷ fps (نص النافذة بس!)."
        ],
        whyOthersWrong: "0.5 s (C) هو طول النافذة الكامل (15 ÷ 30) مش نصها، وده أكبر فخ في السؤال ده!"
      }
    },
    {
      num: 4,
      questionEn: "A real event lasts 3 frames, and a majority vote over 9 frames is applied. What happens to it?",
      options: {
        A: "It is voted away, because it is shorter than half the window",
        B: "It is kept unchanged",
        C: "It is kept and lengthened to 9 frames",
        D: "It is reported twice"
      },
      answer: "A",
      hintAr: "الحدث مدته `3` فريمات بس، بينما الأغلبية في نافذة `9` فريمات محتاجة على الأقل `5` فريمات! هل الـ 3 فريمات دول هيقدروا يكسبوا التصويت ولا الحدث هيتمسح تماماً؟",
      whyEn: "The output changes only after more than half of the window has changed.",
      explanationAr: {
        summary: "عشان حدث يفوز بأغلبية جوه نافذة طولها 9 إطارات، لازم يظهر في 5 إطارات على الأقل (أكتر من نص الـ 9). فحدث حقيقي طوله 3 إطارات بس عمره ما هيوصل لأغلبية (3 قصاد 6) وهيتصوّت ضده ويتمسح تماماً!",
        details: [
          "القاعدة الذهبية لاختيار N: لازم N يكون أقل من ضعف أقصر حدث حقيقي (يعني N ÷ 2 < طول أقصر حدث)، وإلا الحدث الحقيقي هيختفي!"
        ],
        whyOthersWrong: "الحدث مش هيتحفظ (B و C) ومش هيتكرر (D)، بل هيختفي تماماً كأنه ضوضاء."
      }
    },
    {
      num: 5,
      questionEn: "With a majority vote over the last 3 frames, the last three labels are S, N, S. What is the output?",
      options: {
        A: "No output: the vote is tied",
        B: "N",
        C: "S",
        D: "The label of the next frame"
      },
      answer: "C",
      hintAr: "عدّ تكرار كل رمز في آخر 3 فريمات (`S, N, S`) وشوف مين الرمز اللي اتكرر أكتر.",
      whyEn: "S occurs twice and N once.",
      explanationAr: {
        summary: "في آخر 3 إطارات (S, N, S): التصنيف S اتكرر مرتين، والتصنيف N اتكرر مرة واحدة. إذن الأغلبية لـ S والمخرج هو S.",
        details: [
          "لاحظ هنا إن الإطار الغلط في النص (N) تم تجاهله بسلاسة بفضل التصويت بالأغلبية."
        ],
        whyOthersWrong: "مفيش تعادل لأن N=3 فردي (A غلط)، و N ظهر مرة واحدة بس (B غلط)."
      }
    },
    {
      num: 6,
      questionEn: "What are the steps of a sliding-window recognizer, in order?",
      options: {
        A: "Classify, buffer, slide, describe",
        B: "Describe, slide, buffer, classify",
        C: "Buffer, describe, classify, slide",
        D: "Slide, classify, describe, buffer"
      },
      answer: "C",
      hintAr: "مُعرّف النافذة المنزلقة (`sliding-window recognizer`) بيشتغل إزاي بالترتيب؟ يقطع نافذة زمنية من التسلسل، يحسب خصائص تلخّص النافذة، يصنّف النافذة، وبعدين يحرّك النافذة لقدام بمقدار الخطوة (`step`) ويكرر.",
      whyEn: "Keep the last N frames, turn them into one description, classify it, then move the window by the step.",
      explanationAr: {
        summary: "الخطوات الأربع لمصنّف النافذة المنزلقة (Sliding-window recognizer) بالترتيب هي: Buffer (جمّع آخر N إطار) ← Describe (حوّلهم لوصف/خصائص واحدة) ← Classify (صنّف النافذة) ← Slide (حرّك النافذة بمقدار الخطوة Step).",
        details: [
          "1) Buffer: الاحتفاظ بآخر N إطار في ذاكرة مؤقتة.",
          "2) Describe: حساب متجه خصائص واحد يلخّص الحركة جوه النافذة.",
          "3) Classify: إدخال الوصف للمصنّف لإخراج القرار.",
          "4) Slide: إزاحة النافذة للأمام بمقدار الـ Step وتكرار العملية."
        ],
        whyOthersWrong: "باقي الاختيارات تعكس الترتيب الطبيعي للعمليات."
      }
    },
    {
      num: 7,
      questionEn: "How long should the window of a sliding-window recognizer be?",
      options: {
        A: "One frame",
        B: "Ten times the longest movement",
        C: "As short as possible, to answer fast",
        D: "About as long as the slowest movement to be recognized"
      },
      answer: "D",
      hintAr: "لازم طول النافذة يكون مناسب للمدة الطبيعية للحركة أو الإيماءة اللي عايز تتعرف عليها — لا قصيرة أوي فتقطع الحركة ولا طويلة أوي فتخلط حركتين مع بعض وتزود التأخير.",
      whyEn: "A shorter window sees only part of a slow movement; a much longer one adds delay and mixes movements.",
      explanationAr: {
        summary: "طول النافذة المثالي لازم يكون تقريباً قد مدة أبطأ حركة عايز تتعرف عليها (About as long as the slowest movement).",
        details: [
          "لو النافذة أقصر من الحركة البطيئة ← مش هتشوف غير جزء منها فمش هتعرفها.",
          "لو النافذة أطول بكتير من اللازم ← بتزود التأخير وتخلط حركتين مع بعض جوه نفس النافذة."
        ],
        whyOthersWrong: "إطار واحد (A) مش بيشوف حركة، وأقصر ما يمكن (C) بيقطّع الحركات البطيئة، و10 أضعاف (B) بيعمل تأخير رهيب وبيخلط كل الحركات ببعض."
      }
    },
    {
      num: 8,
      questionEn: "A window much shorter than the movements is used. What is the typical effect?",
      options: {
        A: "More false commands, because a part of a swipe looks like a part of many movements",
        B: "No effect on accuracy, only on delay",
        C: "Fewer false commands, because less is seen",
        D: "The system stops answering"
      },
      answer: "A",
      hintAr: "لو النافذة أقصر بكتير من مدة الحركة، في أي لحظة النافذة بتشوف حتة صغيرة بس من الحركة مش الحركة كلها — فكّر ده هيعمل إيه في قدرة المصنف على التمييز بين الحركات.",
      whyEn: "A short window answers fast but cannot see the whole movement.",
      explanationAr: {
        summary: "استخدام نافذة أقصر بكتير من طول الحركات بيزوّد الأوامر الكاذبة (False commands) بشكل كبير، لأن مجرد جزء صغير من حركة تلويح بيشبه أجزاء من حركات تانية كتير عادية!",
        details: [
          "النافذة القصيرة جداً سريعة الرد فعلاً، لكنها عمياء عن الصورة الكاملة للحركة فتخلط بين الحركات العادية والأوامر."
        ],
        whyOthersWrong: "الدقة بتتأثر بشدة (B غلط)، والأوامر الكاذبة بتزيد مش بتقل (C غلط)، والنظام مش بيوقف (D غلط)."
      }
    },
    {
      num: 9,
      questionEn: "The window is 24 frames long. Using the lecture's advice of one quarter of the window, what step should you start with?",
      options: {
        A: "1 frame",
        B: "6 frames",
        C: "12 frames",
        D: "24 frames"
      },
      answer: "B",
      hintAr: "السؤال مديك النصيحة جاهزة: الخطوة (`step`) بتكون ربع طول النافذة. اقسم طول النافذة (`24`) على `4`.",
      whyEn: "24 ÷ 4 = 6. Use a larger step if the processor cannot keep up.",
      explanationAr: {
        summary: "نصيحة المحاضرة لمقدار الخطوة (Step / Stride) هي رُبع طول النافذة (يعني تداخل 75% بين كل نافذتين متتاليتين). هنا 24 ÷ 4 = 6 إطارات.",
        details: [
          "Step = Window ÷ 4 = 24 ÷ 4 = 6 frames.",
          "لو المعالج بطيء ومش ملاحق، ممكن تكبّر الـ Step شوية على حساب زيادة طفيفة في التأخير."
        ],
        whyOthersWrong: "12 هو النص، و 24 هو النافذة كلها بدون تداخل (فالحركة اللي تقع على الحد بين نافذتين هتضيع!)، و 1 تقيل جداً حسابياً."
      }
    },
    {
      num: 10,
      questionEn: "What is the usual delay of a sliding-window recognizer?",
      options: {
        A: "Twice the window length",
        B: "Zero, because it decides on every frame",
        C: "About half the window plus the processing time",
        D: "The whole movement plus the processing time"
      },
      answer: "C",
      hintAr: "النظام مش بيقدر يتعرف على الحركة غير بعد ما الحركة تدخل وتكتمل جوه النافذة! فكّر التأخير المعتاد مرتبط بطول إيه؟",
      whyEn: "Waiting for the end of the movement is slower; an early decision is faster but wrong more often.",
      explanationAr: {
        summary: "التأخير المعتاد لمصنّف النافذة المنزلقة بيكون حوالي نص طول النافذة زائد وقت المعالجة (About half the window + processing time) — وممكن يضاف عليه لحد خطوة واحدة (Step).",
        details: [
          "ده التوازن العملي بين الانتظار لنهاية الحركة كاملة (بطيء) والقرار المبكر جداً (كتير الأخطاء)."
        ],
        whyOthersWrong: "التأخير مش صفر (B) ومش ضعف النافذة (A)."
      }
    },
    {
      num: 11,
      questionEn: "When is an \"early decision\", before the movement has ended, acceptable?",
      options: {
        A: "Only when a wrong answer is cheap",
        B: "Only when the window is shorter than one frame",
        C: "Never",
        D: "Always, because it is the fastest"
      },
      answer: "A",
      hintAr: "القرار المبكر فيه مخاطرة غلط أكبر لأن الحركة لسه ما خلصتش. فإمتى يكون مقبول؟ لما تكون تكلفة التأخير عالية وتكلفة الغلط قليلة أو سهل التراجع عنه، وبداية الحركة لوحدها واضحة ومميزة.",
      whyEn: "It answers fastest and is wrong more often.",
      explanationAr: {
        summary: "القرار المبكر (Early decision قبل انتهاء الحركة) بيكون أسرع لكنه بيغلط أكتر — لذلك مقبول فقط لما تكون تكلفة الخطأ رخيصة (مثلاً تأثير مرئي بسيط أو سهل التراجع عنه)، ومش مقبول في الأوامر المكلفة!",
        details: [
          "دايماً اسأل نفسك: لو النظام غلط هنا، إيه التكلفة على المستخدم؟ لو رخيصة ← ممكن تقرر بدري. لو غالية ← استنى الحركة تخلص."
        ],
        whyOthersWrong: "ليست 'أبداً' (C) ولا 'دائماً' (D)، ومفيش حاجة اسمها نافذة أقصر من إطار واحد (B)."
      }
    },
    {
      num: 12,
      questionEn: "What does dynamic time warping (DTW) do?",
      options: {
        A: "It removes noise from a single frame",
        B: "It compares two movements of different speed while keeping their order",
        C: "It speeds up a slow video",
        D: "It compares two movements frame by frame without any shift"
      },
      answer: "B",
      hintAr: "خوارزمية `DTW` بتقارن بين سلسلتين زمنيتين حتى لو واحدة اتعملت بسرعة والتانية ببطء! إزاي؟ عن طريق مطّ أو ضغط المحور الزمني عشان تلاقي أحسن محاذاة بأقل تكلفة.",
      whyEn: "It lets one sequence wait while the other advances, and reports the cost of the best matching.",
      explanationAr: {
        summary: "خوارزمية مطابقة الزمن الديناميكي Dynamic Time Warping (DTW) بتقارن بين حركتين اتعملوا بسرعتين مختلفتين (واحدة سريعة وواحدة بطيئة) عن طريق مطّ الزمن بس مع الحفاظ الصارم على الترتيب الزمني (Order)!",
        details: [
          "فكرة DTW: بتسمح لنقطة في تسلسل إنها 'تستنى' وتطابق أكتر من نقطة في التسلسل التاني لحد ما تلاقي أقل تكلفة مطابقة ممكنة.",
          "وممنوع فيها الرجوع للخلف، فالترتيب بيفضل محفوظ دايماً."
        ],
        whyOthersWrong: "DTW مش فلتر ضوضاء لصورة (A)، ومش بيسرّع الفيديو للعرض (C)، ومش بيقارن إطار قصاد إطار بدون إزاحة (D — ده اللي بيفشل مع اختلاف السرعة)."
      }
    },
    {
      num: 13,
      questionEn: "How is one cell of the time-warping table computed?",
      options: {
        A: "The sum of all cells in the same row",
        B: "The distance of this pair only",
        C: "The distance of this pair plus the largest of the three neighbours",
        D: "The distance of this pair plus the smallest of the three neighbours: above, left and diagonal"
      },
      answer: "D",
      hintAr: "في جدول `DTW`، تكلفة الخلية `(i, j)` بتساوي المسافة المحلية بين العنصرين مضاف ليها إيه من الخلايا المجاورة السابقة `(i−1, j)` و `(i, j−1)` و `(i−1, j−1)`؟ (أصغر قيمة ولا أكبر قيمة ولا المتوسط؟)",
      whyEn: "The first row and the first column are running sums of distances.",
      explanationAr: {
        summary: "قانون حساب أي خلية داخلية في جدول DTW هو: مسافة الزوج الحالي `d(i, j)` + أصغر قيمة بين الثلاث خلايا المجاورة السابقة: اللي فوق (Above)، واللي على الشمال (Left)، والقطرية (Diagonal).",
        details: [
          "D(i, j) = d(a_i, b_j) + min( D(i−1, j), D(i, j−1), D(i−1, j−1) ).",
          "الصف الأول والعمود الأول هما مجاميع تراكمية (Running sums) لأن مفيش غير اتجاه واحد يوصّلهم."
        ],
        whyOthersWrong: "بندور على أقل تكلفة (Smallest) مش الأكبر (C)، وبنضيف التكلفة التراكمية مش المسافة لوحدها (B)."
      }
    },
    {
      num: 14,
      questionEn: "What is the time-warping cost of a = (1, 2) and b = (1, 1, 2), with d = |a − b|?",
      options: {
        A: "0",
        B: "1",
        C: "2",
        D: "3"
      },
      answer: "A",
      hintAr: "بص على السلسلتين `a = (1, 2)` و `b = (1, 1, 2)`: تقدر تمطّ أول عنصر (`1`) في `a` عشان يقابل أول عنصرين (`1, 1`) في `b`، والعنصر التاني (`2`) يقابل (`2`)! احسب مجموع الفروق `|a − b|` على المسار الأمثل ده.",
      whyEn: "The first value of a is matched to both 1s of b (a waits), then 2 to 2. Every matched pair is equal, so the cost is 0.",
      explanationAr: {
        summary: "ببساطة في DTW: القيمة الأولى من a (وهي 1) بتطابق الـ 1 الأولى والـ 1 التانية في b (يعني a استنّت شوية)، وبعدين الـ 2 في a بتطابق الـ 2 في b. كل زوج متطابق بالظبط (|1−1|=0, |1−1|=0, |2−2|=0)، إذن التكلفة الكلية = 0!",
        details: [
          "الجدول السريع (صف 1 وصف 2 قصاد أعمدة 1, 1, 2):",
          "صف a₁=1: [0, 0, 1].",
          "صف a₂=2: [1, 1, 0]. آخر خلية = 0!"
        ],
        whyOthersWrong: "التكلفة بتكون صفر تماماً لأن b هي بالظبط نفس حركة a لكن أبطأ شوية عند القيمة 1."
      }
    },
    {
      num: 15,
      questionEn: "Why is the final time-warping cost divided by n + m, the two lengths?",
      options: {
        A: "To turn the cost into a probability",
        B: "To make the table smaller",
        C: "Because the cost is counted twice",
        D: "Otherwise long sequences always look worse than short ones"
      },
      answer: "D",
      hintAr: "كل ما السلسلتين يكونوا أطول، عدد خطوات المسار بيزيد فمجموع التكلفة بيكبر تلقائياً حتى لو التطابق ممتاز. القسمة على `n + m` بتعمل تطبيع عشان تقدر تقارن بين إشارات أطوالها مختلفة بعدل.",
      whyEn: "A longer path adds more distances. Dividing by the lengths makes costs comparable.",
      explanationAr: {
        summary: "بنقسم تكلفة DTW النهائية على مجموع طولي التسلسلين (n + m) عشان نطبّعها؛ لأن التسلسل الطويل بيجمع مسافات خطوات أكتر بطبيعته، فبدون القسمة الحركات الطويلة هتبان دايماً تكلفتها أعلى (أسوأ) من الحركات القصيرة حتى لو كانت متطابقة كويس!",
        details: [
          "القسمة على n + m بتخلينا نقدر نقارن تكلفة قوالب (Templates) بأطوال مختلفة ونستخدم عتبة قبول واحدة عادلة."
        ],
        whyOthersWrong: "الناتج مش احتمال (A — ممكن يكون أكبر من 1)، ومش بيصغر الجدول (B)، ومش لأن التكلفة اتحسبت مرتين (C)."
      }
    },
    {
      num: 16,
      questionEn: "Why restrict the warping path to a band around the diagonal?",
      options: {
        A: "It allows the order of the values to be reversed",
        B: "It is faster, and it forbids matching a short burst to a long movement",
        C: "It removes the need for a cost threshold",
        D: "It makes every cost exactly zero"
      },
      answer: "B",
      hintAr: "القيد حول القطر (`band`) بيمنع إن نقطة في أول الحركة تتطابق مع نقطة في آخر الحركة خالص، وكمان بيقلل عدد الخلايا اللي بنحسبها! فكّر في الفايدتين: السرعة ومنع التشويه الزمني غير المنطقي.",
      whyEn: "Without a limit the path may stretch a tiny part of one sequence over most of the other.",
      explanationAr: {
        summary: "تقييد مسار المطابقة جوه حزام (Band زي Sakoe-Chiba band) حوالين القطر الرئيسي ليه فايدتين مهمين: 1) أسرع في الحساب لأننا مش بنحسب كل خلايا الجدول، 2) بيمنع المطّ غير الواقعي اللي يمط جزء صغير جداً من حركة على معظم الحركة التانية.",
        details: [
          "تقييد المطّ الزمني بيحافظ على إن الاختلاف في السرعة يكون في حدود منطقية معقولة."
        ],
        whyOthersWrong: "DTW عمره ما بيعكس الترتيب (A غلط)، ولسه محتاجين عتبة تكلفة لرفض 'لا شيء' (C غلط)، ومش بيخلي التكلفة صفر (D غلط)."
      }
    },
    {
      num: 17,
      questionEn: "A group has 5 recorded examples of each of its four gestures. What should they try first?",
      options: {
        A: "A deep sequence network trained from the start",
        B: "Comparing sequences frame by frame after cutting them to equal length",
        C: "Templates compared with time warping",
        D: "A single-frame classifier with no vote"
      },
      answer: "C",
      hintAr: "عندك 5 أمثلة بس لكل إيماءة (بيانات قليلة جداً ما تكفيش تدريب شبكة عميقة) والسرعة ممكن تختلف من مرة للتانية. اختار أبسط طريقة في المحاضرة تقدر تقارن الإيماءة الجديدة بالأمثلة القليلة دي مع مرونة في السرعة.",
      whyEn: "With fewer than about 20 examples per class, templates with time warping are hard to beat.",
      explanationAr: {
        summary: "مع عدد قليل جداً من الأمثلة (5 أمثلة فقط لكل إيماءة — أقل من ~20 مثال للفئة)، أفضل وأقوى طريقة تبدأ بيها هي القوالب مع مطابقة الزمن الديناميكي (Templates + DTW)!",
        details: [
          "DTW مش محتاج تدريب آلاف الأمثلة؛ يكفيه 3 إلى 10 أمثلة مسجلة كقوالب وبيشتغل فوراً وبكفاءة عالية مع اختلاف سرعة الأداء."
        ],
        whyOthersWrong: "الشبكة العميقة (A) هتفشل تماماً بـ 5 أمثلة، والمقارنة إطار قصاد إطار بعد القص (B) بتبوظ لما حد يعمل الحركة أبطأ أو أسرع، وإطار واحد (D) مش شايف الحركة أصلاً."
      }
    },
    {
      num: 18,
      questionEn: "A command fires while the presenter is only talking with the hands. What is the likely cause and fix?",
      options: {
        A: "The vote is too long; remove it",
        B: "The templates are too similar; delete all but one",
        C: "The window is too long; shorten it to one frame",
        D: "There is no \"nothing\" class; accept a match only below a cost threshold and add a gate"
      },
      answer: "D",
      hintAr: "المصنف دايماً بيختار «أقرب» أمر من الأوامر المسجلة حتى لو الحركة مش أمر أصلاً! إيه اللي ناقص عشان يرفض الحركات العادية أثناء الكلام؟",
      whyEn: "When the nearest template always wins, every movement becomes a command.",
      explanationAr: {
        summary: "لما يكون مفيش فئة 'لا شيء' (Nothing class) ودايماً بنختار أقرب قالب مهما كانت المسافة، فأي حركة يد عادية أثناء الكلام هتطلع أقرب لقالب ما وتتقلب لأمر! الحل: متقبلش التطابق غير لما التكلفة تكون تحت عتبة محددة (Cost threshold) + أضف بوابة (Gate).",
        details: [
          "في عالم حقيقي مستمر (Continuous stream)، أغلب الوقت هو 'لا شيء'، فعتبة الرفض (Rejection threshold) ضرورة أساسية مش رفاهية."
        ],
        whyOthersWrong: "إزالة التصويت (A) أو تقصير النافذة لإطار واحد (C) هيزوّد الأوامر الكاذبة أكتر، وحذف القوالب (B) مش هيمنع القالب المتبقي إنه يفوز دايماً."
      }
    },
    {
      num: 19,
      questionEn: "Slow performers are often not recognized, while fast ones are. What is the likely cause?",
      options: {
        A: "The majority vote is too short",
        B: "The window is shorter than their movement, or sequences are compared frame by frame",
        C: "The cost threshold is too high",
        D: "The camera frame rate is too high"
      },
      answer: "B",
      hintAr: "الحركة البطيئة بتاخد وقت أطول من الحركة السريعة. فكّر لو النافذة الزمنية قصيرة أو القوالب متسجلة بسرعة بس أو حزام التشويه ضيق جداً، ليه الأداء البطيء بيفشل؟",
      whyEn: "Lengthen the window to the slowest movement and compare with time warping.",
      explanationAr: {
        summary: "فشل التعرف على الأشخاص البطيئين ونجاحه مع السريعين له سببين كلاسيكيين: إما إن النافذة أقصر من مدة الحركة البطيئة (فمش بتشوفها كاملة)، أو إننا بنقارن إطار قصاد إطار بدون DTW!",
        details: [
          "الحل المزدوج: كبّر النافذة لتسع أبطأ أداء متوقع + استخدم DTW للتعامل مع اختلاف السرعات."
        ],
        whyOthersWrong: "عتبة التكلفة العالية (C) بتقبل حاجات أكتر مش بتفوّت حركات، وتصويت قصير (A) ومعدل إطارات عالي (D) مش هما اللي بيضيعوا الأداء البطيء."
      }
    },
    {
      num: 20,
      questionEn: "In Activity 6 the template \"swipe right\" was compared with a slow swipe right (cost about 0.04) and a swipe left (cost 0.35). Why is the swipe left so far away?",
      options: {
        A: "The swipe left had more noise",
        B: "The swipe left was recorded at a different frame rate",
        C: "Time warping keeps the order, and a swipe left has the same positions in the opposite order",
        D: "Time warping always gives high costs to slow movements"
      },
      answer: "C",
      hintAr: "`DTW` تقدر تمطّ وتضغط «الزمن» (يعني تظبّط السرعة)، لكنها ما تقدرش تعكس «اتجاه» الحركة أو تقلب الترتيب! قارن بين حركة بطيئة في نفس الاتجاه وبين حركة في الاتجاه المعاكس.",
      whyEn: "Warping may stretch time but never reverse it.",
      explanationAr: {
        summary: "DTW يقدر يمطّ الزمن (عشان كده التلويحة البطيئة لليمين جابت تكلفة صغيرة جداً 0.04)، لكنه ممنوع يعكس الزمن! والتلويحة لليسار فيها نفس المواقع بترتيب معكوس تماماً، فكل مطابقة بتضطر تدفع مسافات كبيرة وطلعت تكلفتها 0.35.",
        details: [
          "احفظ الجملة دي للامتحان: 'Warping may stretch time, but never reverse it' — المطّ الزمني يمدّد الزمن لكنه لا يعكسه أبداً."
        ],
        whyOthersWrong: "DTW مش بيدّي تكلفة عالية للبطيء (D — بدليل إن البطيئة جابت 0.04)، والسبب مش الضوضاء (A) ولا اختلاف الـ fps (B)."
      }
    }
  ],
  problems: [
    {
      id: "6.1",
      titleEn: "Steadying the label with a vote",
      titleAr: "تنعيم مخرجات المصنّف بالتصويت بالأغلبية وحساب التأخير",
      introEn: "A frame classifier gives these fifteen labels (N = nothing, S = swipe):",
      dataBlock: {
        type: "table",
        headers: ["frame", "1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11", "12", "13", "14", "15"],
        rows: [
          ["label", "N", "N", "S", "N", "N", "N", "S", "S", "N", "S", "S", "S", "N", "N", "N"]
        ]
      },
      postIntroEn: "The true label is N for frames 1–6, S for frames 7–12 and N for frames 13–15.",
      parts: [
        {
          label: "a",
          questionEn: "Which frames are wrong? How many times does the raw output change?",
          directSolutionEn: "Frames 3 and 9 are wrong. The raw output changes 6 times (after frames 2, 3, 6, 8, 9 and 12).",
          explanationAr: "نقارن المخرج الخام بالحقيقة (1–6: N، 7–12: S، 13–15: N):\n• الإطارات الغلط: إطار 3 (طلع S بدل N) وإطار 9 (طلع N بدل S).\n• عدد مرات تغيّر المخرج الخام (من N→S أو S→N): نحسب كل انتقالة:\n  1) بين 2 و 3 (N→S)\n  2) بين 3 و 4 (S→N)\n  3) بين 6 و 7 (N→S)\n  4) بين 8 و 9 (S→N)\n  5) بين 9 و 10 (N→S)\n  6) بين 12 و 13 (S→N)\nالإجمالي: 6 تغييرات!"
        },
        {
          label: "b",
          questionEn: "Apply a majority vote over the last 5 frames. Write the output from frame 5 on.",
          directSolutionEn: "Frames 5–9: N (each window has at most 2 S). Frames 10–14: S (windows 6–10 to 10–14 have 3 or more S). Frame 15: N (window 11–15 is S S N N N).",
          explanationAr: "في كل إطار t من 5 إلى 15 ناخد النافذة [t−4 .. t] (5 إطارات) ونشوف الأغلبية (3 أو أكتر):\n• إطار 5 [1–5]: N N S N N (1 S) ← N\n• إطار 6 [2–6]: N S N N N (1 S) ← N\n• إطار 7 [3–7]: S N N N S (2 S) ← N\n• إطار 8 [4–8]: N N N S S (2 S) ← N\n• إطار 9 [5–9]: N N S S N (2 S) ← N\n• إطار 10 [6–10]: N S S N S (3 S) ← S !\n• إطار 11 [7–11]: S S N S S (4 S) ← S\n• إطار 12 [8–12]: S N S S S (4 S) ← S\n• إطار 13 [9–13]: N S S S N (3 S) ← S\n• إطار 14 [10–14]: S S S N N (3 S) ← S\n• إطار 15 [11–15]: S S N N N (2 S) ← N !\nإذن الناتج: إطارات 5–9 هي N، إطارات 10–14 هي S، وإطار 15 هو N."
        },
        {
          label: "c",
          questionEn: "How many times does the voted output change? How late is each change compared with the truth?",
          directSolutionEn: "Twice: to S at frame 10 and back to N at frame 15. The true changes were at frames 7 and 13: delays of 3 and 2 frames, about half the window.",
          explanationAr: "المخرج بعد التصويت اتغيّر مرتين فقط (بدل 6 مرات!):\n• التغيير الأول إلى S: حصل في إطار 10 بدل الإطار الحقيقي 7 ← تأخير = 10 − 7 = 3 إطارات.\n• التغيير التاني رجوعاً إلى N: حصل في إطار 15 بدل الإطار الحقيقي 13 ← تأخير = 15 − 13 = إطارين (2).\nلاحظ إن التأخير (2 إلى 3 إطارات) هو بالظبط حوالي نص طول النافذة (5 ÷ 2 = 2.5)!"
        },
        {
          label: "d",
          questionEn: "A different swipe lasts only 2 frames. What would the vote of 5 do to it, and what does that tell you about choosing N?",
          directSolutionEn: "It would be voted away: 2 S among 5 labels is never a majority. N must be shorter than about twice the shortest real event; at the same time it must be long enough to outvote single wrong frames.",
          explanationAr: "التلويحة اللي طولها إطارين بس هيتم محوها تماماً بالتصويت! لأن 2 S جوه 5 إطارات عمرهم ما يوصلوا لـ 3 (الأغلبية).\nالقاعدة في اختيار N: لازم N يكون أصغر من ضعف أقصر حدث حقيقي (عشان الحدث يقدر يكسب أكتر من نص النافذة)، وفي نفس الوقت كبير كفاية (زي 3 على الأقل) عشان يغلب الإطارات الغلط الفردية."
        }
      ],
      quickSummaryEn: "2 wrong frames and 6 changes become 2 changes, each 2–3 frames late; a 2-frame event is lost with N = 5.",
      overallTakeawayAr: "في مسائل التصويت بالأغلبية: ارسم النافذة وعدّ الـ S في كل خطوة؛ وتأكد دايماً إن التأخير هيطلع قريب من N/2 وإن أي حدث أقصر من N/2 بيختفي."
    },
    {
      id: "6.2",
      titleEn: "A time-warping table by hand",
      titleAr: "بناء جدول DTW يدوياً ومقارنة حركة بطيئة بحركة معكوسة",
      introEn: "A stored template is a = (0, 3, 5), the x position of the wrist in three frames. Two new movements are b = (0, 1, 3, 5, 5) and c = (5, 3, 0). The distance between two values is d = |a − b|. Each cell is d plus the smallest of the three neighbours (above, left, diagonal); the first row and column are running sums.",
      parts: [
        {
          label: "a",
          questionEn: "Fill the 3 × 5 table for a against b. What is the total cost?",
          directSolutionEn: "Row a₁ = 0: 0, 1, 4, 9, 14. Row a₂ = 3: 3, 2, 1, 3, 5. Row a₃ = 5: 8, 6, 3, 1, 1. Total cost = 1 (the last cell).",
          explanationAr: "نملأ جدول 3×5 حيث الصفوف هي a = (0, 3, 5) والأعمدة هي b = (0, 1, 3, 5, 5):\n• الصف الأول (a₁ = 0 — مجموع تراكمي للمسافات |0 − b| وهي 0, 1, 3, 5, 5):\n  0 | 0+1=1 | 1+3=4 | 4+5=9 | 9+5=14 → [0, 1, 4, 9, 14].\n• الصف التاني (a₂ = 3 — المسافات |3 − b| وهي 3, 2, 0, 2, 2):\n  - عمود 1 (تراكمي من فوق): 0 + 3 = 3.\n  - عمود 2: |3−1|=2 + min(1, 3, 0) = 2 + 0 = 2.\n  - عمود 3: |3−3|=0 + min(4, 2, 1) = 0 + 1 = 1.\n  - عمود 4: |3−5|=2 + min(9, 1, 4) = 2 + 1 = 3.\n  - عمود 5: |3−5|=2 + min(14, 3, 9) = 2 + 3 = 5.\n  → الصف التاني: [3, 2, 1, 3, 5].\n• الصف التالت (a₃ = 5 — المسافات |5 − b| وهي 5, 4, 2, 0, 0):\n  - عمود 1 (تراكمي من فوق): 3 + 5 = 8.\n  - عمود 2: |5−1|=4 + min(2, 8, 3) = 4 + 2 = 6.\n  - عمود 3: |5−3|=2 + min(1, 6, 2) = 2 + 1 = 3.\n  - عمود 4: |5−5|=0 + min(3, 3, 1) = 0 + 1 = 1.\n  - عمود 5: |5−5|=0 + min(5, 1, 3) = 0 + 1 = 1.\n  → الصف التالت: [8, 6, 3, 1, 1].\nالتكلفة الكلية (آخر خلية أسفل اليمين) = 1!"
        },
        {
          label: "b",
          questionEn: "Divide the cost by n + m. What does the result tell you about b?",
          directSolutionEn: "1 ÷ (3 + 5) = 0.125. b is the same movement performed more slowly: the only cost comes from the extra value 1 between 0 and 3.",
          explanationAr: "طول a هو n = 3، وطول b هو m = 5، فمجموع الطولين = 3 + 5 = 8.\nالتكلفة المطبّعة = 1 ÷ 8 = 0.125 (صغيرة جداً!).\nالمعنى: b هي بالظبط نفس الحركة بتاعة a لكن اتعملت أبطأ؛ التكلفة الوحيدة (1) جت بس من النقطة الإضافية 1 الموجودة بين 0 و 3 (اتطابقت مع 0 بفرق |0−1| = 1)."
        },
        {
          label: "c",
          questionEn: "Fill the 3 × 3 table for a against c. What is the cost, and the cost divided by n + m?",
          directSolutionEn: "Row 0: 5, 8, 8. Row 3: 7, 5, 8. Row 5: 7, 7, 10. Cost 10; divided by 3 + 3 = 6 it is 1.67.",
          explanationAr: "نملأ جدول 3×3 لـ a = (0, 3, 5) مع c = (5, 3, 0):\n• الصف الأول (a₁ = 0 — المسافات |0 − c| وهي 5, 3, 0):\n  تراكمي: 5 | 5+3=8 | 8+0=8 → [5, 8, 8].\n• الصف التاني (a₂ = 3 — المسافات |3 − c| وهي 2, 0, 3):\n  - عمود 1: 5 + 2 = 7.\n  - عمود 2: 0 + min(8, 7, 5) = 5.\n  - عمود 3: 3 + min(8, 5, 8) = 8.\n  → [7, 5, 8].\n• الصف التالت (a₃ = 5 — المسافات |5 − c| وهي 0, 2, 5):\n  - عمود 1: 7 + 0 = 7.\n  - عمود 2: 2 + min(5, 7, 7) = 7.\n  - عمود 3: 5 + min(8, 7, 5) = 10.\n  → [7, 7, 10].\nالتكلفة الكلية = 10. نقسم على n + m = 3 + 3 = 6 ← 10 ÷ 6 ≈ 1.67."
        },
        {
          label: "d",
          questionEn: "With a threshold of 0.5 on the divided cost, which movement is accepted as the same gesture? Explain the result for c in words.",
          directSolutionEn: "b (0.125) is accepted; c (1.67) is rejected. c contains the same positions as a in the opposite order: a swipe in the other direction. Warping can stretch time but cannot reverse it.",
          explanationAr: "عند عتبة 0.5:\n• الحركة b تكلفتها 0.125 < 0.5 ← مقبولة (نفس الإيماءة).\n• الحركة c تكلفتها 1.67 > 0.5 ← مرفوضة.\nالسبب: الحركة c فيها نفس الإحداثيات بتاعة a (0 و 3 و 5) لكن بترتيب معكوس (تلويحة في الاتجاه المعاكس)، ومطابقة الزمن DTW تقدر تمطّ الزمن لكنها مستحيل تعكس ترتيبه."
        }
      ],
      quickSummaryEn: "Cost(a, b) = 1, divided 0.125 (accepted); cost(a, c) = 10, divided 1.67 (rejected: reversed order).",
      overallTakeawayAr: "مسألة جدول DTW شبه مضمونة في الامتحان! خطواتها سهلة: الصف الأول والعمود الأول مجاميع تراكمية، وكل خلية جوه = المسافة المطلقة + أصغر واحد من (فوق، شمال، قطري)، وفي الآخر اقسم على n+m."
    },
    {
      id: "6.3",
      titleEn: "Setting up a swipe recognizer",
      titleAr: "إعداد وتضبيط معلمات مصنّف التلويح (النافذة والخطوة والتصويت والوقف المؤقت)",
      introEn: "A camera runs at 30 frames per second. Swipes last between 0.4 s and 1.0 s. In Activity 6, a stream of 60 s with 12 real commands gave:",
      dataBlock: {
        type: "table",
        headers: ["vote over windows", "found", "missed", "false commands"],
        rows: [
          ["1", "12", "0", "4"],
          ["5", "12", "0", "1"],
          ["9", "6", "6", "1"]
        ]
      },
      parts: [
        {
          label: "a",
          questionEn: "Choose the window length and the step. Give both in frames and in seconds.",
          directSolutionEn: "Window: the slowest swipe, 1.0 s = 30 frames. Step: one quarter of the window, about 7–8 frames (0.25 s).",
          explanationAr: "• طول النافذة (Window): نختار مدة أبطأ تلويحة عشان نشوف أي تلويحة بالكامل ← 1.0 ثانية، وعند 30 fps تساوي 1.0 × 30 = 30 إطار.\n• مقدار الخطوة (Step): حسب نصيحة المحاضرة، ربع طول النافذة ← 0.25 ثانية، أي 30 ÷ 4 = 7.5، فنختار 7 أو 8 إطارات."
        },
        {
          label: "b",
          questionEn: "About how long after the end of a swipe does the system answer (ignore the processing time)?",
          directSolutionEn: "About half the window: 15 frames, 0.5 s (plus up to one step, because a decision is made only every step).",
          explanationAr: "التأخير المعتاد للنافذة المنزلقة هو حوالي نص طول النافذة: 30 ÷ 2 = 15 إطار، أي 0.5 ثانية (وممكن يزيد عليه لحد خطوة واحدة ≈ 0.25 ثانية لأن القرار بيتحسب مرة كل Step)."
        },
        {
          label: "c",
          questionEn: "Which vote length would you choose? Use the table, and explain why a vote of 9 misses half of the commands.",
          directSolutionEn: "A vote of 5: it finds all 12 commands with only 1 false command. A vote of 9 needs a command to win in at least 5 of 9 windows, which is longer than many commands last, so they are voted away.",
          explanationAr: "نختار طول التصويت 5 (Vote = 5) لأنه لقط كل الـ 12 أمر الحقيقيين (0 missed) وفي نفس الوقت قلّل الأوامر الكاذبة من 4 إلى 1 بس!\nأما ليه تصويت 9 ضيّع نص الأوامر (6 missed من أصل 12)؟ لأن الأغلبية في 9 نوافذ محتاجة الأمر يفوز في 5 نوافذ على الأقل، ودي مدة زمنية أطول من مدة التلويحات السريعة (اللي بتاخد 0.4 ثانية)، فاتصوّت ضدها واتمسحت!"
        },
        {
          label: "d",
          questionEn: "One swipe sometimes changes two slides. Which setting from the lecture prevents this, and what value would you start with?",
          directSolutionEn: "A pause after each command: no new command is accepted for a short time. Start with 0.5 s, and make it longer if double changes remain.",
          explanationAr: "الإعداد اللي بيمنع التلويحة الواحدة إنها تقلّب سلايدين هو فترة التهدئة أو الإيقاف المؤقت بعد كل أمر (Cooldown / Pause after each command)، بحيث النظام يتجاهل أي أمر جديد لفترة قصيرة بعد تنفيذ الأمر.\nالقيمة الابتدائية الجيدة هي 0.5 ثانية (ونزودها لو فضلت مشكلة التقليب المزدوج بتحصل)."
        }
      ],
      quickSummaryEn: "Window 30 frames (1 s), step 7–8 frames; about 0.5 s delay; vote of 5; a 0.5 s pause after each command.",
      overallTakeawayAr: "وصفة تجهيز أي مصنّف حركات في الامتحان: النافذة = أبطأ حركة، الخطوة = ربع النافذة، التأخير ≈ نص النافذة، التصويت يقلل الأوامر الكاذبة من غير ما يمحو الحركات السريعة، وفترة Cooldown (0.5 ثانية) تمنع التكرار المزدوج."
    }
  ]
});
