window.AI453_LECTURES.push({
  id: 3,
  number: 3,
  titleEn: "Visual Features, Light and Noise",
  titleAr: "الخصائص البصرية والإضاءة والضوضاء",
  subtitleAr: "فلاتر التنعيم والوسيط، اكتشاف الحواف، HOG، واختبارات الخصائص",
  mcqs: [
    {
      num: 1,
      questionEn: "A pixel value mixes three things. Which three?",
      options: {
        A: "The sensor, the filter and the classifier",
        B: "The position, the size and the person",
        C: "The red, green and blue channels",
        D: "The light on the scene, the surface, and the camera"
      },
      answer: "D",
      hintAr: "الرقم الواحد اللي الكاميرا بتسجله لكل بكسل ما بيعبّرش عن لون الجسم لوحده، لكنه خليط من تلات حاجات فيزيائية: الضوء اللي نازل على المشهد، وخاصية سطح الجسم نفسه، ووضع وزاوية الجسم والكاميرا. دوّر على الاختيار اللي يجمع التلاتة دول.",
      whyEn: "Light, surface (skin, cloth, wall) and camera (exposure, gain, noise) all change the number. Only the surface is the content.",
      explanationAr: {
        summary: "أي رقم بكسل في الصورة هو خليط من 3 حاجات مع بعض: الإضاءة الواقعة على المشهد (Light)، وخصائص السطح نفسه (Surface زي الجلد أو اللبس أو الحيط)، وإعدادات وضوضاء الكاميرا (Camera زي التعريض والـ Gain).",
        details: [
          "السطح (Surface) هو المحتوى الحقيقي اللي يهمنا نعرفه.",
          "الإضاءة والكاميرا عوامل تشويش (Nuisance factors) بتغيّر أرقام البكسلات حتى لو اليد أو الشخص ما اتحركش."
        ],
        whyOthersWrong: "قنوات RGB (C) دي طريقة تخزين اللون مش الأسباب الفيزيائية لقيمة البكسل، و A و B ليست العوامل الفيزيائية المكوّنة لقيمة البكسل."
      }
    },
    {
      num: 2,
      questionEn: "What makes a good visual feature?",
      options: {
        A: "It changes a lot when the light changes, so that it reacts quickly",
        B: "It changes little when the light or the camera changes, and a lot when the content changes",
        C: "It uses the raw brightness of every pixel",
        D: "It has as many numbers as the image has pixels"
      },
      answer: "B",
      hintAr: "إيه مواصفات الخاصية البصرية الكويسة؟ لازم تفضل «ثابتة» لما ظروف التصوير المزعجة تتغير (زي الإضاءة أو المكان)، وفي نفس الوقت «تتغير بوضوح» لما الحاجة اللي بنحاول نميزها فعلاً تتغير.",
      whyEn: "A feature should follow the content (the gesture) and ignore nuisance changes.",
      explanationAr: {
        summary: "الخاصية البصرية الجيدة لازم تتحقق فيها صفتان معاً: ثبات أمام عوامل الإزعاج (تتغير قليل جداً لما الإضاءة أو الكاميرا تتغير)، وحساسية عالية للمحتوى (تتغير كتير لما الإيماءة أو الجسم نفسه يتغير).",
        details: [
          "الثبات ضد الإضاءة والكاميرا ← يسمى التكرارية / الثبات (Repeatability / Invariance).",
          "التغير الواضح بين الفئات المختلفة ← يسمى التمييزية (Distinctiveness)."
        ],
        whyOthersWrong: "لو الخاصية بتتغير كتير مع الضوء (A) هتخرب أول ما لمبة تطفي، والبكسلات الخام (C و D) حجمها ضخم وحساسة جداً للإضاءة."
      }
    },
    {
      num: 3,
      questionEn: "The projector is switched on and the whole scene becomes brighter. Which kind of feature helps most?",
      options: {
        A: "The brightest pixel in the frame",
        B: "Features built on differences between neighbouring pixels",
        C: "The mean brightness of the hand region",
        D: "A fixed brightness threshold"
      },
      answer: "B",
      hintAr: "المشهد كله نوره زاد بشكل موحد (يعني كل البكسلات زادت بنفس المقدار تقريباً). فكّر في نوع الخصائص اللي بيعتمد على «الفرق» بين البكسلات المتجاورة بدل قيم السطوع المطلقة، عشان الزيادة الثابتة تطير مع الطرح.",
      whyEn: "A uniform change of light shifts or scales all values; differences, and better still ratios and directions, are much less affected.",
      explanationAr: {
        summary: "لما البروجكتور يتفتح والمشهد كله ينوّر بشكل متساوي، كل البكسلات بتزيد مع بعض. الفروق بين البكسلات المتجاورة (Differences) بتلغي الزيادة الثابتة دي، والأفضل منها كمان النسب والاتجاهات!",
        details: [
          "لو كل بكسل زاد بمقدار +40 مثلاً، فالفرق بين بكسلين متجاورين: (p2 + 40) − (p1 + 40) = p2 − p1 (نفس الفرق بالظبط!).",
          "عشان كده الخصائص المبنية على الحواف والفروق والنسب أمتن بكتير من السطوع المطلق."
        ],
        whyOthersWrong: "أعلى بكسل (A)، متوسط سطوع اليد (C)، وعتبة السطوع الثابتة (D) كلهم قيم سطوع مطلقة بتتغير وبتبوظ فوراً مع فتح البروجكتور."
      }
    },
    {
      num: 4,
      questionEn: "The presenter steps closer to the camera and the hand looks twice as large. What helps?",
      options: {
        A: "Divide by a reference length, or search several sizes",
        B: "Lower the edge thresholds",
        C: "Use more training examples from one person",
        D: "Add a median filter"
      },
      answer: "A",
      hintAr: "الإيد قربت من الكاميرا فحجمها في الصورة بقى الضعف. إيه العملية الحسابية اللي تخلي القياسات ما تتأثرش بالتكبير والتصغير (زي استخدام النسب أو القسمة على بُعد مرجعي جوه الإيد نفسها)؟",
      whyEn: "Size changes are removed by normalizing with a length (as in lecture 2) or by searching at several scales.",
      explanationAr: {
        summary: "لحل مشكلة تغير الحجم (Scale change) لما المحاضر يقرب من الكاميرا، عندنا حلّين أساسيين: القسمة على طول مرجعي (زي المسافة بين المعصم ومفصل الإصبع)، أو البحث عند عدة أحجام ومقاييس مختلفة (Multi-scale search).",
        details: [
          "لما اليد تكبر للضعف، كل الأطوال فيها بتتضرب في 2، فلو قسمت على طول مرجعي جوه اليد، عامل الـ 2 بيختصر!",
          "أما في كواشف الأجسام (Detectors) فبنعمل هرم صور (Image pyramid) أو نبحث بمربعات أحجامها مختلفة."
        ],
        whyOthersWrong: "عتبات الحواف (B) ملهاش علاقة بالحجم، وأمثلة زيادة من شخص واحد (C) وفلتر الوسيط (D) مش بيحلوا تغيّر المسافة عن الكاميرا."
      }
    },
    {
      num: 5,
      questionEn: "A 3 × 3 patch has eight pixels of value 30 and one noisy pixel of 255 in the centre. What does a 3 × 3 mean filter give at the centre?",
      options: {
        A: "30",
        B: "55",
        C: "143",
        D: "255"
      },
      answer: "B",
      hintAr: "فلتر المتوسط (`mean filter`) بيجمع كل القيم التسعة في المربع `3 × 3` ويقسمهم على `9`. اجمع `8 × 30 + 255` واقسم الناتج على `9`.",
      whyEn: "(8 × 30 + 255) ÷ 9 = 495 ÷ 9 = 55. The median would give 30.",
      explanationAr: {
        summary: "فلتر المتوسط (Mean filter) بيجمع التسع بكسلات ويقسمهم على 9: (8 × 30 + 255) ÷ 9 = (240 + 255) ÷ 9 = 495 ÷ 9 = 55.",
        details: [
          "لاحظ إن البكسل المزعج الواحد (255) سحب المتوسط لفوق من 30 إلى 55 (يعني فرَش الضوضاء!).",
          "لو كنا استخدمنا فلتر الوسيط (Median filter) على نفس البقعة كان هيطلع 30 بالظبط ويمسح الضوضاء تماماً."
        ],
        whyOthersWrong: "30 (A) هي نتيجة الـ Median مش الـ Mean، و 143 (C) هي متوسط 30 و 255 بس (كأنهم بكسلين)، و 255 (D) القيمة الأصلية قبل الفلتر."
      }
    },
    {
      num: 6,
      questionEn: "Which filter is best against isolated black or white pixels?",
      options: {
        A: "The mean filter",
        B: "No filter; add light instead",
        C: "A Gaussian blur with a large σ",
        D: "The median filter"
      },
      answer: "D",
      hintAr: "النقاط السوداء أو البيضاء المعزولة دي اسمها تشويش الملح والفلفل (`salt-and-pepper noise`). المتوسط الحسابي بيتسحب ناحية القيمة الشاذة، لكن في فلتر غير خطي بيرتّب قيم الجوار وياخد القيمة اللي في النص فالقيمة الشاذة بتختفي تماماً.",
      whyEn: "The median ignores a few extreme values and keeps edges sharp. A blur spreads each bad pixel over its neighbours.",
      explanationAr: {
        summary: "ضوضاء البكسلات السوداء أو البيضاء المعزولة (Salt-and-pepper noise) أفضل فلتر لها هو فلتر الوسيط (Median filter) لأنه بيرتب القيم وياخد القيمة اللي في النص، فيتجاهل القيم الشاذة تماماً بدون ما يطمس الحواف!",
        details: [
          "لما ترتّب 9 قيم، البكسل الأبيض الشاذ (255) أو الأسود (0) بيكون في أول أو آخر القائمة، فالقيمة الوسطى (الخامسة) مش بتتأثر بيه نهائياً.",
          "بعكس Mean و Gaussian اللي بياخدوا متوسط القيمة الشاذة مع جيرانها فبيعملوا بقعة مشوشة."
        ],
        whyOthersWrong: "Mean (A) و Gaussian (C) بيوزعوا البكسل التالف على جيرانه ويضعفوا الحواف، وإضافة الإضاءة (B) مش بتعالج بكسلات ميتة أو شاذة معزولة."
      }
    },
    {
      num: 7,
      questionEn: "What is a known weakness of a median filter?",
      options: {
        A: "It changes the brightness of the whole image",
        B: "It cannot remove isolated bad pixels",
        C: "It removes details thinner than half the window, such as distant fingers",
        D: "It always blurs strong edges"
      },
      answer: "C",
      hintAr: "فلتر الوسيط (`median filter`) ممتاز ضد النقاط الشاذة وبيحافظ على الحواف المستقيمة، لكن إيه العيب المعروف بتاعه على التفاصيل الدقيقة جداً (زي الزوايا الحادة أو الخطوط الرفيعة) أو سرعة حسابه؟",
      whyEn: "A thin structure covers fewer than half of the window, so the median replaces it with the background.",
      explanationAr: {
        summary: "أشهر نقطة ضعف في فلتر الوسيط (Median filter) إنه بيمسح التفاصيل الرفيعة اللي سمكها أقل من نص نافذة الفلتر (زي أصابع اليد البعيدة أو الخطوط الرفيعة)، لأنه بيعتبرها قيم أقلية ويستبدلها بلون الخلفية!",
        details: [
          "لو إصبع رفيع واخد 3 بكسلات بس جوه نافذة 3×3 (9 بكسلات)، والباقي 6 بكسلات خلفية، فالوسيط هيكون من الخلفية والإصبع هيختفي تماماً!",
          "لكن على الحواف الكبيرة المستقيمة، فلتر الوسيط بيحافظ عليها حادة."
        ],
        whyOthersWrong: "هو ممتاز ضد البكسلات الشاذة (عكس B)، ولا يطمس الحواف القوية دايماً (عكس D)، ولا يغيّر سطوع الصورة كلها (عكس A)."
      }
    },
    {
      num: 8,
      questionEn: "How is one output pixel of a 3 × 3 filter computed?",
      options: {
        A: "The window is compared with a stored template and the best match is kept",
        B: "The nine pixels are sorted and the largest is kept",
        C: "The centre pixel is multiplied by 9",
        D: "Each weight is multiplied by the pixel under it and the nine products are added"
      },
      answer: "D",
      hintAr: "السؤال بيسأل إزاي بنحسب قيمة بكسل واحد في الصورة الخارجة من فلتر خطي `3 × 3`. افتكر عملية الـ `convolution`: بتضرب كل بكسل في الجوار `3 × 3` في الوزن المقابل له في الفلتر وبعدين تعمل إيه في النواتج؟",
      whyEn: "Then the window moves by one pixel and the computation is repeated everywhere.",
      explanationAr: {
        summary: "لحساب بكسل ناتج واحد في الفلتر الخطي 3×3 (Convolution / Filtering)، بنضرب كل وزن (Weight) في مصفوفة الفلتر في قيمة البكسل اللي تحته مباشرة، وبعدين نجمع التسع نواتج مع بعض.",
        details: [
          "بعد ما نطلع الناتج لبكسل واحد، بنحرّك النافذة 3×3 خطوة واحدة (بكسل واحد) ونكرر نفس العملية على كامل الصورة.",
          "دي بالظبط هي نفسها فكرة الطبقة الالتفافية (Convolutional layer) في التعلم العميق لاحقاً، بس بأوزان متعلّمة."
        ],
        whyOthersWrong: "B يصف فلتر القيمة العظمى (Max filter) مش الفلتر الخطي العام، و A و C غير صحيحين تماماً."
      }
    },
    {
      num: 9,
      questionEn: "A neighbourhood has the rows (10, 20, 30), (10, 20, 30), (10, 20, 30). The filter weights are −1, 0, +1 in every row. What is the output?",
      options: {
        A: "−60",
        B: "0",
        C: "60",
        D: "180"
      },
      answer: "C",
      hintAr: "احسب ناتج كل صف لوحده الأول: `(−1 × 10) + (0 × 20) + (+1 × 30)`، وبما إن التلات صفوف متطابقين، اضرب ناتج الصف الواحد في `3` (أو اجمع نواتج التلات صفوف).",
      whyEn: "Each row gives −10 + 0 + 30 = 20; three rows give 60. The positive sign says the brightness grows from left to right.",
      explanationAr: {
        summary: "نضرب كل عنصر في وزنه ونجمع: في كل صف (-1 × 10) + (0 × 20) + (+1 × 30) = -10 + 0 + 30 = +20. وبما إن عندنا 3 صفوف متطابقة، المجموع الكلي = 20 + 20 + 20 = +60.",
        details: [
          "الأوزان (−1, 0, +1) معناها فعلياً (العمود اليمين − العمود الشمال) لأن العمود الأوسط مضروب في 0.",
          "كل صف: 30 − 10 = +20، ولـ 3 صفوف: 3 × 20 = +60.",
          "الإشارة الموجبة (+) معناها إن السطوع بيزيد من الشمال لليمين (من 10 إلى 30)."
        ],
        whyOthersWrong: "−60 (A) عكس الإشارة، و 0 (B) بتطلع بس لو اليمين قد الشمال، و 180 (D) ده مجموع كل البكسلات مش ناتج الفلتر."
      }
    },
    {
      num: 10,
      questionEn: "What are the four steps of the edge detector, in order?",
      options: {
        A: "Smooth, gradient, thin, link",
        B: "Gradient, smooth, link, thin",
        C: "Threshold, smooth, thin, gradient",
        D: "Link, thin, gradient, smooth"
      },
      answer: "A",
      hintAr: "السؤال عن المراحل الأربعة لكاشف الحواف بالترتيب: نبدأ بتقليل التشويش، ثم حساب شدة واتجاه التغير، ثم تنحيف الحواف لسمك بكسل واحد، وأخيراً تطبيق العتبتين.",
      whyEn: "Blur first, measure the change, keep one pixel across each edge, then link with two thresholds.",
      explanationAr: {
        summary: "خطوات كاشف الحواف (Canny Edge Detector) الأربع بالترتيب هي: Smooth (تنعيم) ← Gradient (حساب التدرج/التغيّر) ← Thin (ترفيع الحافة لبكسل واحد) ← Link (ربط الحواف بعتبتين).",
        details: [
          "1) Smooth: نعمل Gaussian blur الأول عشان نشيل الضوضاء اللي بتعمل حواف مزيفة.",
          "2) Gradient: نحسب شدة واتجاه التغير في السطوع في كل بكسل.",
          "3) Thin (Non-maximum suppression): نسيب بكسل واحد بس في قمة كل حافة عشان متبقاش عريضة.",
          "4) Link (Hysteresis thresholding): نستخدم عتبتين (عالية ومنخفضة) عشان نوصل الحواف الضعيفة المتصلة بالقوية."
        ],
        whyOthersWrong: "أي ترتيب يبدأ بالـ Gradient قبل الـ Smooth هيملى الصورة حواف ضوضاء، ومينفعش ترفّع أو تربط قبل ما تحسب التدرج."
      }
    },
    {
      num: 11,
      questionEn: "In the smoothing step, the blur σ is made much larger. What happens to the edges that are found?",
      options: {
        A: "The edges become thicker but nothing is lost",
        B: "No edges are found at all",
        C: "Every small wrinkle is found",
        D: "Only the outlines remain; fine wrinkles disappear"
      },
      answer: "D",
      hintAr: "لما تكبّر قيمة التنعيم (`σ`) جداً قبل كشف الحواف، التفاصيل الصغيرة والضوضاء بتتمسح، ومكان الحواف الكبيرة نفسها ممكن ينعم أو يتزحزح. اختار النتيجة المطابقة لزيادة التنعيم.",
      whyEn: "σ sets the scale of the edges: small σ keeps fine detail, large σ keeps only large structures.",
      explanationAr: {
        summary: "معامل التنعيم σ (Sigma) بيحدد 'مقياس' الحواف اللي بنشوفها: لما نكبّر σ كتير، التنعيم بيمسح التجاعيد والتفاصيل الدقيقة وبيسيب بس الخطوط العريضة والحدود الرئيسية الكبيرة (Outlines).",
        details: [
          "σ صغيرة ← تنعيم خفيف ← بتحافظ على التفاصيل الدقيقة (وكمان ممكن تعدّي شوية ضوضاء).",
          "σ كبيرة ← تنعيم قوي ← بتختفي التفاصيل الدقيقة والتجاعيد وتفضل الهياكل الكبيرة بس."
        ],
        whyOthersWrong: "التفاصيل الدقيقة بتضيع فعلاً (فـ A و C غلط)، ومش كل الحواف بتختفي (B غلط) لأن الحدود الكبيرة الواضحة بتفضل موجودة."
      }
    },
    {
      num: 12,
      questionEn: "What do the two thresholds of the edge detector do?",
      options: {
        A: "The high threshold is applied first to the image and the low one to the result",
        B: "The low threshold is for dark images and the high one for bright images",
        C: "Strong pixels are edges; weak pixels are kept only if connected to a strong one",
        D: "Pixels between the two thresholds are always removed"
      },
      answer: "C",
      hintAr: "كاشف الحواف بيستخدم عتبة عليا وعتبة سفلى. اللي فوق العليا أكيد حافة قوية، واللي تحت السفلى بيترفض فوراً — طب البكسلات اللي «بين» العتبتين بتتقبل إمتى؟",
      whyEn: "This is hysteresis. The high threshold is usually 2 to 3 times the low one.",
      explanationAr: {
        summary: "آلية العتبتين (Hysteresis) شغالة كالتالي: أي بكسل فوق العتبة العالية هو حافة أكيدة (Strong edge)، أي بكسل تحت العتبة المنخفضة بيترمي، وأي بكسل بين العتبتين (Weak) بنحتفظ بيه فقط لو كان متصل بحافة قوية!",
        details: [
          "الفايدة العبقرية للطريقة دي: الحواف الحقيقية بتكمل من غير ما تتقطع لو جزء منها ضعيف شوية، وفي نفس الوقت الضوضاء المعزولة في الخلفية بتترفض لأنها مش متصلة بحافة قوية.",
          "عادة العتبة العالية بتكون ضعف إلى 3 أضعاف العتبة المنخفضة."
        ],
        whyOthersWrong: "البكسلات بين العتبتين مش بتترمي دايماً (D غلط)، والعتبتين مش للصور الفاتحة والغامقة (B غلط)، ولا بيتطبقوا بالتتابع على نفس الناتج (A غلط)."
      }
    },
    {
      num: 13,
      questionEn: "The thresholds are raised from 80/160 to 200/400 on the same image. What happens?",
      options: {
        A: "Far fewer edge pixels are found",
        B: "The same edges are found, but thinner",
        C: "More edge pixels are found",
        D: "The direction of every edge changes"
      },
      answer: "A",
      hintAr: "لما ترفع العتبات من `80/160` لـ `200/400`، إنت بقيت متشدد أكتر وبقيت محتاج فرق سطوع أقوى بكتير عشان البكسل يتعتبر حافة. فكّر ده هيزوّد الحواف ولا هيقللها ويشيل الحواف الضعيفة؟",
      whyEn: "Only the strongest changes pass high thresholds. In the lecture the share fell from 5.6% to 1.3%.",
      explanationAr: {
        summary: "رفع العتبات من 80/160 إلى 200/400 معناه إننا بقينا متشددين جداً، ومش هينجح يعدي غير أقوى الفروق في السطوع بس، وبالتالي عدد بكسلات الحواف المكتشفة هيقل بشكل كبير جداً!",
        details: [
          "في مثال المحاضرة لما العتبات اترفعت للدرجة دي، نسبة بكسلات الحواف في الصورة نزلت من 5.6% إلى 1.3% فقط.",
          "رفع العتبة بيقلل الضوضاء لكن لو زاد أوي بيخفي حواف حقيقية مهمة."
        ],
        whyOthersWrong: "رفع العتبة عمره ما يزود الحواف (C عكسها)، ولا يغير اتجاه الحافة (D)، ولا يسيب نفس الحواف (B)."
      }
    },
    {
      num: 14,
      questionEn: "The light on a scene is halved. What happens to an edge?",
      options: {
        A: "Its strength halves and its direction stays the same",
        B: "Its direction rotates and its strength stays the same",
        C: "Nothing changes",
        D: "Its strength and its direction both halve"
      },
      answer: "A",
      hintAr: "إضاءة المشهد كله قلت للنص (يعني كل قيم البكسلات اتضربت في `0.5`). طب الفرق بين البكسل اللي على يمين الحافة واللي على شمالها (شدة التدرج) هيحصله إيه؟",
      whyEn: "Every pixel value and every difference halve; which way the brightness grows does not change.",
      explanationAr: {
        summary: "لما الإضاءة تقل للنص، كل قيم البكسلات بتتضرب في 0.5، وبالتالي الفرق بين أي بكسلين (شدة الحافة Strength) بيقل هو كمان للنص، لكن اتجاه الزيادة في السطوع (Direction) بيفضل ثابت تماماً مش بيتغير!",
        details: [
          "مثال رقمي: لو بكسلين كانوا 60 و 180 ← الفرق 120 والسطوع بيزيد لليمين.",
          "لو الضوء قل للنص: هيبقوا 30 و 90 ← الفرق 60 (قل للنص!) لكن لسه السطوع بيزيد من الشمال لليمين بنفس الاتجاه."
        ],
        whyOthersWrong: "الشدة بتتأثر بالضوء فعلاً (فـ B و C غلط)، لكن الاتجاه مش رقم بيتقسم على اتنين (فـ D غلط)."
      }
    },
    {
      num: 15,
      questionEn: "Pixels across the border of a hand are 60, 60, 180. The edge detector keeps a difference of 100 or more. The light is halved. What happens?",
      options: {
        A: "The difference stays 120 and the edge is found",
        B: "The difference becomes 60 and the edge is lost",
        C: "The difference becomes 60 and the edge is found",
        D: "The difference becomes 240 and the edge is found"
      },
      answer: "B",
      hintAr: "قبل تقليل الضوء، الفرق بين `180` و `60` كان `120` (أكبر من عتبة `100` فالحافة ظهرت). دلوقتي اقسم كل القيم على `2` واحسب الفرق الجديد، وقارنه بعتبة `100` عشان تعرف الحافة هتفضل موجودة ولا هتختفي.",
      whyEn: "Halved: 30, 30, 90; 90 − 30 = 60 < 100. A fixed threshold on a raw difference fits one light level.",
      explanationAr: {
        summary: "قبل تقليل الضوء كانت البكسلات (60, 60, 180) والفرق = 180 − 60 = 120 ≥ 100 فكانت الحافة بتظهر. لما الضوء قل للنص، البكسلات بقت (30, 30, 90) والفرق بقى 90 − 30 = 60، وده أقل من العتبة الثابتة 100 فتضيع الحافة!",
        details: [
          "قبل: 180 − 60 = 120 (أكبر من 100 ← الحافة موجودة).",
          "بعد: 90 − 30 = 60 (أصغر من 100 ← الحافة اختفت!).",
          "الدرس المهم: العتبة الثابتة على الفرق الخام (Raw difference) بتشتغل على مستوى إضاءة واحد بس وبتفشل لما النور يضعف."
        ],
        whyOthersWrong: "الفرق مش بيفضل 120 (A)، ومش بيتضاعف لـ 240 (D)، ولما يصبح 60 فهو أقل من عتبة 100 فمش بيتلقّط (C غلط)."
      }
    },
    {
      num: 16,
      questionEn: "What does the HOG description keep, and what does it throw away?",
      options: {
        A: "It keeps the brightest pixel of each cell; it loses the directions",
        B: "It keeps every pixel value; it loses nothing",
        C: "It keeps the counts of edge directions per cell; it loses colour and the exact position inside each cell",
        D: "It keeps the colour of every cell; it loses the edges"
      },
      answer: "C",
      hintAr: "وصف `HOG` بيقسم الصورة لخلايا ويحسب توزيع اتجاهات الحواف في كل خلية. فكّر: إيه المعلومات اللي بيحتفظ بيها (اتجاهات الشكل والتدرج)، وإيه اللي بيرميه (زي الألوان والسطوع المطلق والمكان الدقيق لكل بكسل جوه الخلية)؟",
      whyEn: "That is why the outline of a head survives in HOG while small shifts and colour changes do not matter.",
      explanationAr: {
        summary: "خاصية HOG (Histogram of Oriented Gradients) بتقسّم الصورة لخلايا صغيرة وتحسب جوه كل خلية توزيع/أعداد اتجاهات الحواف (Counts of edge directions)، وفي المقابل بترمي اللون (Colour) والمكان الدقيق لكل بكسل جوه الخلية.",
        details: [
          "الاحتفاظ باتجاهات الحواف بيخلي شكل الجسم العام (زي حدود الرأس أو اليد) واضح جداً.",
          "رمي اللون والمكان الدقيق جوه الخلية ده ميزة مش عيب! لأنه بيخلي HOG مقاوم لتغيّر لون اللبس أو البشرة، ومقاوم للحركات والاهتزازات الصغيرة."
        ],
        whyOthersWrong: "HOG مبني أصلاً على اتجاهات التدرج/الحواف مش اللون (D) ولا ألمع بكسل (A) ولا حفظ كل بكسلات الصورة (B)."
      }
    },
    {
      num: 17,
      questionEn: "A general corner detector marks the 150 easiest points of a portrait. Few fall on the face. Why?",
      options: {
        A: "Corner detectors ignore the centre of the image",
        B: "Skin is smooth, so it has few corners; faces need detectors trained for them",
        C: "Corners are only found in colour images",
        D: "The face was too bright for the detector"
      },
      answer: "B",
      hintAr: "كاشف الزوايا العام بيدوّر على أقوى مناطق فيها تباين حاد في اتجاهين. قارن نعومة جلد الوجه مع تفاصيل الخلفية أو الشعر أو الملابس أو النظارة عشان تعرف ليه معظم النقط وقعت بره الوش.",
      whyEn: "General features prefer textured objects such as flags and lettering. Lecture 4 uses trained face and hand models.",
      explanationAr: {
        summary: "الجلد البشري ناعم ومتجانس (Smooth) ومفهوش زوايا حادة كتير، بعكس الخلفية أو اللبس أو الكتابات اللي مليانة زوايا ونقوش (Texture). عشان كده كاشف الزوايا العام بيسيب الوجه ويروح للخلفية، والوجوه محتاجة كواشف متدربة مخصوص لها!",
        details: [
          "الزاوية (Corner) محتاجة تغير قوي في السطوع في اتجاهين متعامدين مع بعض.",
          "على الوجه البشري معظمه جلد ناعم، بينما حواف الكتب أو الحيطان أو الملابس فيها زوايا أقوى بكتير.",
          "ده السبب إننا في المحاضرة 4 بننتقل لنماذج مدربة مخصوص للوجه واليد."
        ],
        whyOthersWrong: "كاشف الزوايا مش بيتجاهل منتصف الصورة (A)، وبيشتغل على الصور الرمادية عادي (C)، والسبب هو نعومة الجلد مش زيادة السطوع (D)."
      }
    },
    {
      num: 18,
      questionEn: "You record the same gesture twice under different light and compare the two feature values. Which test is this?",
      options: {
        A: "Cost",
        B: "Calibration",
        C: "Distinctiveness",
        D: "Repeatability"
      },
      answer: "D",
      hintAr: "هنا بتسجّل «نفس» الإيماءة مرتين بس تحت إضاءة مختلفة عشان تتأكد هل قيم الخصائص هتفضل ثابتة قدام التغيّر المزعج ولا لأ. فرّق بين اختبار الثبات ضد التغيرات غير المرغوبة واختبار التمييز بين فئتين مختلفتين.",
      whyEn: "Repeatability: the same content under a nuisance change should give nearly the same value.",
      explanationAr: {
        summary: "تسجيل نفس الإيماءة مرتين تحت إضاءتين مختلفتين ومقارنة قيمة الخاصية هو اختبار التكرارية/الثبات (Repeatability): هل الخاصية بتدّي تقريباً نفس الرقم لنفس المحتوى رغم تغير عامل التشويش (الإضاءة)؟",
        details: [
          "الثلاث اختبارات الأساسية لأي خاصية مقترحة:",
          "1) Repeatability: نفس الفئة تحت ظروف مختلفة ← لازم الأرقام تطلع قريبة جداً.",
          "2) Distinctiveness: فئتين مختلفتين ← لازم الأرقام تكون بعيدة جداً عن بعض.",
          "3) Cost: وقت الحساب بالمللي ثانية ← هل يكفي يشتغل في الوقت الحقيقي؟"
        ],
        whyOthersWrong: "Cost (A) بتقيس سرعة الحساب، Distinctiveness (C) بتقارن فئتين مختلفتين مش نفس الإيماءة، و Calibration (B) خاصة بمعايرة الحساس أو تتبع النظر."
      }
    },
    {
      num: 19,
      questionEn: "A team has 30 examples per class, a laptop without a GPU, and must show why each detection was made. Which features suit them?",
      options: {
        A: "Hand-built features such as HOG with a simple classifier",
        B: "A network that needs thousands of labelled examples per class",
        C: "A large network trained from the start",
        D: "Raw pixel values with no features"
      },
      answer: "A",
      hintAr: "بص على القيود التلاتة: بيانات قليلة جداً (`30` مثال بس لكل فئة)، مفيش كارت شاشة `GPU`، ومحتاجين تفسير واضح لسبب كل قرار. قارن أنواع الخصائص المختلفة في المحاضرة وشوف أنهي نوع مناسب للقيود دي.",
      whyEn: "Small data, tight computing limits and the need for an explanation all favour designed features.",
      explanationAr: {
        summary: "بما إن البيانات قليلة (30 مثال بس لكل فئة)، ومفيش كارت شاشة GPU، وكمان مطلوب تفسير سبب كل قرار (Explainability)، فالاختيار المثالي هو الخصائص المصممة يدوياً (Hand-built features) زي HOG مع مصنّف بسيط.",
        details: [
          "متى تختار الخصائص المصممة (Designed features)؟ لما الداتا قليلة + الإمكانيات محدودة بدون GPU + محتاج تفسّر القرار.",
          "متى تختار التعلم العميق (Learned features)؟ لما عندك آلاف الأمثلة + GPU + مش محتاج تفسير بسيط لكل رقم."
        ],
        whyOthersWrong: "الشبكات العميقة من الصفر (B و C) هتفشل وتحفظ البيانات (Overfitting) مع 30 مثال بس وهتبقى بطيئة بدون GPU وغير قابلة للتفسير بسهولة، والبكسلات الخام (D) هتنهار مع أي تغيير إضاءة."
      }
    },
    {
      num: 20,
      questionEn: "The edge image shows edges everywhere, even on the plain wall. What is the most likely cause and fix?",
      options: {
        A: "The frame rate is too low; sample faster",
        B: "The image is in BGR order; convert it to RGB",
        C: "Differences were taken without smoothing first; add a Gaussian blur (and light if the room is dark)",
        D: "The thresholds are too high; raise them further"
      },
      answer: "C",
      hintAr: "الحيطة السادة المفروض مفيهاش حواف، بس لو ظهر عليها حواف في كل حتة يبقى الكاشف لقط تشويش الكاميرا على إنه حواف. فكّر إيه اللي كان قليل زيادة عن اللزوم (التنعيم أو العتبات) وإزاي تصلّحه.",
      whyEn: "Noise produces many small differences. A blur before the edge detector removes most of them.",
      explanationAr: {
        summary: "ظهور حواف مزيفة في كل مكان حتى على حائط سادة سببه غالباً إننا حسبنا الفروق بدون تنعيم الأول (Smoothing) فكل نقطة ضوضاء صغيرة اتسجلت كحافة! والحل إضافة Gaussian blur قبل كشف الحواف (وإضاءة أكتر لو الغرفة ضلمة).",
        details: [
          "الضوضاء العشوائية في الكاميرا بتعمل فروق صغيرة سريعة بين البكسلات المتجاورة حتى على خلفية سادة.",
          "خطوة الـ Gaussian blur الأولى في كاشف الحواف موجودة تحديداً عشان تمسح الضوضاء دي قبل حساب الـ Gradient."
        ],
        whyOthersWrong: "معدل الإطارات (A) وترتيب ألوان BGR/RGB (B) ملهمش علاقة بحواف الضوضاء على حائط سادة، و D بيقول العتبات عالية (الحقيقة لو ظهرت حواف في كل مكان فغالباً العتبات منخفضة جداً مش عالية!)."
      }
    }
  ],
  problems: [
    {
      id: "3.1",
      titleEn: "Two filters and an edge on one patch",
      titleAr: "تطبيق فلتر المتوسط والوسيط وفلتر الحواف على رقعة بكسلات",
      introEn: "A 3 × 3 patch lies on the border of a hand: the left two columns are the dark wall, the right column is the bright hand. The centre pixel was hit by noise.",
      dataBlock: {
        type: "code",
        content: "50   52   200\n48   255  205\n51   49   198"
      },
      parts: [
        {
          label: "a",
          questionEn: "Compute the output of a 3 × 3 mean filter at the centre.",
          directSolutionEn: "Sum = 50 + 52 + 200 + 48 + 255 + 205 + 51 + 49 + 198 = 1108. Mean = 1108 ÷ 9 ≈ 123.",
          explanationAr: "فلتر المتوسط بيجمع التسع أرقام ويقسم على 9:\nالمجموع = (50 + 52 + 200) + (48 + 255 + 205) + (51 + 49 + 198) = 302 + 508 + 298 = 1108.\nالمتوسط = 1108 ÷ 9 = 123.11 ≈ 123."
        },
        {
          label: "b",
          questionEn: "Compute the output of a 3 × 3 median filter at the centre.",
          directSolutionEn: "Sorted: 48, 49, 50, 51, 52, 198, 200, 205, 255. The fifth value is 52.",
          explanationAr: "فلتر الوسيط بيرتب التسع أرقام تصاعدياً وياخد القيمة اللي في النص بالظبط (القيمة رقم 5 من أصل 9):\nالترتيب: 48، 49، 50، 51، [52]، 198، 200، 205، 255.\nإذن الوسيط = 52."
        },
        {
          label: "c",
          questionEn: "The true value of the centre pixel is about 50. Which filter is better here, and why?",
          directSolutionEn: "The median (52) is close to the true 50. The mean (123) is pulled up both by the noisy pixel and by the bright column, so it blurs the noise and the edge together.",
          explanationAr: "فلتر الوسيط (Median) أفضل بكتير هنا! لأنه طلع 52 وده قريب جداً من القيمة الحقيقية (50).\nأما فلتر المتوسط (123) فاتسحب لفوق جداً لسببين مع بعض: البكسل الشاذ (255) وكمان العمود اليمين الفاتح (حوالي 200)، فدمّر الحافة وفرش الضوضاء في نفس الوقت!"
        },
        {
          label: "d",
          questionEn: "Apply the edge filter with weights −1, 0, +1 in every row to the original patch. What does the result tell you?",
          directSolutionEn: "Each row gives right minus left: (200 − 50) + (205 − 48) + (198 − 51) = 150 + 157 + 147 = 454. A large positive value: a strong edge, with brightness growing from left to right. The noisy centre pixel has weight 0 and does not affect this result.",
          explanationAr: "الأوزان في كل صف هي (−1, 0, +1)، يعني بنطرح العمود الشمال من العمود اليمين، والعمود الأوسط مضروب في صفر:\n• الصف الأول: 200 − 50 = 150.\n• الصف التاني: 205 − 48 = 157.\n• الصف التالت: 198 − 51 = 147.\nالمجموع = 150 + 157 + 147 = +454.\nمعنى النتيجة: رقم موجب كبير جداً بيدل على وجود حافة قوية (Strong edge) بيتحول فيها السطوع من غامق على الشمال لفاتح على اليمين. وملاحظة لطيفة: البكسل المزعج (255) في النص وزنه 0 فما أثّرش على النتيجة نهائياً!"
        }
      ],
      quickSummaryEn: "Mean ≈ 123, median 52 (better); the edge filter gives +454: a strong dark-to-bright edge from left to right.",
      overallTakeawayAr: "في الامتحان: رتب الأرقام بهدوء للوسيط، اجمع واقسم على 9 للمتوسط، وفي فلتر الحواف (−1, 0, +1) دايماً العمود الأوسط بيضيع بالصفر والإشارة الموجبة معناها السطوع بيزيد من الشمال لليمين."
    },
    {
      id: "3.2",
      titleEn: "An edge under two light levels",
      titleAr: "تأثر كشف الحافة بتغير مستوى الإضاءة",
      introEn: "Six neighbouring pixels across the border of a hand, in a bright room:",
      dataBlock: {
        type: "code",
        content: "40   45   50   170   175   180"
      },
      postIntroEn: "The detector keeps a difference of 90 or more between neighbours.",
      parts: [
        {
          label: "a",
          questionEn: "Compute the five differences between neighbours. Where is the edge, and is it found?",
          directSolutionEn: "Differences: 5, 5, 120, 5, 5. The edge lies between the 3rd and the 4th pixel. 120 ≥ 90, so it is found.",
          explanationAr: "نطرح كل بكسل من البكسل اللي بعده:\n45 − 40 = 5\n50 − 45 = 5\n170 − 50 = 120\n175 − 170 = 5\n180 − 175 = 5\nالحافة موجودة بين البكسل التالت (50) والرابع (170). وبما إن الفرق 120 ≥ العتبة 90، إذن الحافة تم اكتشافها بنجاح!"
        },
        {
          label: "b",
          questionEn: "The room light falls to 60% of its value, so every pixel is multiplied by 0.6. Repeat (a).",
          directSolutionEn: "Pixels: 24, 27, 30, 102, 105, 108. Differences: 3, 3, 72, 3, 3. 72 < 90: the edge is lost, although nothing in the scene changed.",
          explanationAr: "نضرب كل بكسل في 0.6:\n40×0.6=24 | 45×0.6=27 | 50×0.6=30 | 170×0.6=102 | 175×0.6=105 | 180×0.6=108.\nالفروق الجديدة: 3، 3، 72 (اللي هي 102 − 30 أو 120 × 0.6)، 3، 3.\nلأن 72 أقل من العتبة الثابتة 90، الحافة ضاعت واختفت رغم إن اليد ما اتحركتش ولا حاجة اتغيرت في المشهد!"
        },
        {
          label: "c",
          questionEn: "Divide the edge difference by the mean of the two pixels on each side of it, in both rooms. What do you notice?",
          directSolutionEn: "Bright: 120 ÷ ((50 + 170) ÷ 2) = 120 ÷ 110 = 1.09. Dim: 72 ÷ ((30 + 102) ÷ 2) = 72 ÷ 66 = 1.09. The ratio does not depend on the light.",
          explanationAr: "نقسم فرق الحافة على متوسط البكسلين على جانبي الحافة:\n• في الغرفة المضيئة: المتوسط = (50 + 170) ÷ 2 = 110 ← النسبة = 120 ÷ 110 = 1.09.\n• في الغرفة الخافتة: المتوسط = (30 + 102) ÷ 2 = 66 ← النسبة = 72 ÷ 66 = 1.09.\nالملاحظة العبقرية: النسبة طلعت 1.09 بالظبط في الحالتين! لأن عامل الضوء (0.6) اتضرب في البسط والمقام فاختصروا مع بعض، وبالتالي النسبة مستقلة تماماً عن الإضاءة."
        },
        {
          label: "d",
          questionEn: "Name one other property of the edge that does not change with the light, and give a design rule.",
          directSolutionEn: "The direction: brightness grows from left to right in both rooms. Rule: build features on directions and ratios, not on absolute values, or set the thresholds from the image itself.",
          explanationAr: "الصفة التانية اللي مبتتغيرش مع تغير الإضاءة هي الاتجاه (Direction): في الغرفتين السطوع بيزيد من الشمال لليمين.\nقاعدة التصميم الذهبية: ابنِ خصائصك دايماً على النسب (Ratios) والاتجاهات (Directions) مش على قيم السطوع أو الفروق المطلقة، أو اضبط العتبات ديناميكياً من الصورة نفسها."
        }
      ],
      quickSummaryEn: "Found in the bright room (120), lost in the dim room (72); the ratio 1.09 and the direction do not change.",
      overallTakeawayAr: "الإضاءة بتضرب البكسلات والفروق في معامل ثابت، لكن النسب (Ratios) والاتجاهات (Directions) بتفضل ثابتة 100% — دي الفكرة الأساسية وراء نجاح خصائص زي HOG."
    },
    {
      id: "3.3",
      titleEn: "Testing a candidate feature",
      titleAr: "تقييم واختبار خاصيتين مقترحتين (التكرارية والتمييزية والتكلفة)",
      introEn: "A group compares two features for telling an open palm from a fist. Each gesture was recorded twice in bright light and once in dim light.",
      dataBlock: {
        type: "table",
        headers: ["feature", "palm: bright, bright, dim", "fist: bright, bright, dim"],
        rows: [
          ["F1 share of edge pixels (%)", "12, 14, 6", "8, 9, 4"],
          ["F2 edge-direction ratio", "0.62, 0.60, 0.61", "0.35, 0.37, 0.36"]
        ]
      },
      postIntroEn: "The program must run at 30 frames per second. The hand detector takes 15 ms per frame, drawing takes 5 ms, F1 takes 2 ms and F2 takes 9 ms.",
      parts: [
        {
          label: "a",
          questionEn: "Which feature passes the repeatability test under a change of light? Explain with the numbers.",
          directSolutionEn: "F2: its values stay within 0.60–0.62 for the palm and 0.35–0.37 for the fist in both lights. F1 falls by half in dim light; the dim palm (6%) is even below the bright fist (8–9%), so a fixed threshold fails.",
          explanationAr: "الخاصية F2 هي اللي بتنجح بامتياز في اختبار التكرارية (Repeatability):\n• قيم F2 ثابتة جداً رغم تغيّر الإضاءة: للكف المفتوح (palm) بين 0.60 و 0.62، وللقبضة (fist) بين 0.35 و 0.37.\n• أما F1 ففشلت تماماً: لما النور خفّت، قيمتها وقعت للنص! الكف في النور الخافت بقى 6% وده أقل حتى من القبضة في النور العالي (8%–9%)، فحصل تداخل كامل وأي عتبة ثابتة هتفشل."
        },
        {
          label: "b",
          questionEn: "Is F2 distinctive? Compare the gap between the classes with the variation inside each class.",
          directSolutionEn: "Yes. The classes differ by about 0.25 (0.61 against 0.36), while repeats differ by at most 0.02 inside a class: the gap is more than ten times the variation.",
          explanationAr: "نعم، F2 مميّزة جداً (Distinctive)!\n• الفجوة بين الفئتين (Between-class gap): متوسط الكف ≈ 0.61 ومتوسط القبضة ≈ 0.36 ← الفرق بينهم ≈ 0.25.\n• التشتت جوه الفئة الواحدة (Within-class variation): أقصى فرق جوه الكف (0.62 − 0.60) = 0.02، وجوه القبضة (0.37 − 0.35) = 0.02.\nالفجوة بين الفئتين (0.25) أكبر بأكتر من 12 ضعف التشتت الداخلي (0.02)، فالفصل بينهم سهل ونضيف جداً!"
        },
        {
          label: "c",
          questionEn: "How much time is available per frame? Can each feature be used within it?",
          directSolutionEn: "1000 ms ÷ 30 = 33 ms per frame. With F1: 15 + 5 + 2 = 22 ms; with F2: 15 + 5 + 9 = 29 ms. Both fit, F2 with a small margin.",
          explanationAr: "الميزانية الزمنية لكل إطار عند 30 إطار في الثانية:\n1000 مللي ثانية ÷ 30 = 33.3 مللي ثانية (تقريباً 33 ms لكل إطار).\nنحسب الوقت الكلي لكل خاصية (كاشف اليد 15 + الرسم 5 + الخاصية):\n• مع F1: 15 + 5 + 2 = 22 ms ≤ 33 ms (مناسبة جداً وفيه فائض 11 ms).\n• مع F2: 15 + 5 + 9 = 29 ms ≤ 33 ms (برضه مناسبة وبتدخل جوه الميزانية، بس بهامش أمان صغير حوالي 4 ms)."
        },
        {
          label: "d",
          questionEn: "The group has 40 examples per gesture and a laptop without a GPU. Should they design the feature or learn it? Give two reasons.",
          directSolutionEn: "Design it (F2 is a designed feature). 40 examples per class are too few to train a network, the laptop has no GPU, and a designed feature can be explained. A learned feature would win with thousands of examples.",
          explanationAr: "الأفضل يصمّموا الخاصية يدوياً (زي F2) مش يتعلموها بشبكة عميقة، لأسباب واضحة:\n1) 40 مثال لكل إيماءة عدد قليل جداً لتدريب شبكة عصبية من الصفر (التعلم العميق محتاج آلاف الأمثلة).\n2) اللابتوب بدون GPU فالتدريب والتشغيل هيكون بطيء جداً.\n3) سبب إضافي: الخاصية المصممة سهلة الفهم والتفسير (Explainable) وإحنا شايفين إنها ناجحة أصلاً بالأرقام."
        }
      ],
      quickSummaryEn: "F2 passes repeatability and is distinctive (gap ≈ 0.25 against ≈ 0.02); both fit in 33 ms; use the designed feature.",
      overallTakeawayAr: "عشان تحكم على أي خاصية في الامتحان، افحص الـ 3 معايير بالأرقام: Repeatability (تثبت مع تغيير الإضاءة)، Distinctiveness (الفجوة بين الفئات أكبر بكتير من التشتت الداخلي)، و Cost (الوقت الكلي أقل من 1000 ÷ fps)."
    }
  ]
});
