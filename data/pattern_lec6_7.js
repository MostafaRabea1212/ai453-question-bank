window.registerLecture('pattern', {
  id: 6,
  number: 6,
  pdfId: 'pattern-lec-6-7',
  badgeAr: 'المحاضرة 6 – 7',
  headerLabelEn: 'Lectures 06–07',
  titleEn: 'Discriminant Functions, Perceptron & Support Vector Machine (SVM)',
  titleAr: 'الدوال المميّزة الخطية والبيرسبترون وآلة متجهات الدعم (SVM)',
  subtitleAr: 'الدوال الخطية وحدود القرار، خوارزمية Perceptron وتحديث الأوزان، تعظيم الهامش في SVM و Support Vectors، Soft-Margin و C، Kernel Trick و RBF gamma، OvR، وتطبيق Scikit-learn و GridSearchCV',
  mcqs: [
    {
      num: 1,
      type: "mcq",
      questionEn: "In the linear discriminant function g(x) = w₁x₁ + w₂x₂ + b (for example, g(x) = 2x₁ + 3x₂ − 6), what are the exact geometric roles of the weights (w₁, w₂) and bias (b), and what important caution applies to interpreting weight magnitudes?",
      options: {
        A: "Weights shift the boundary parallel to itself without changing slope; bias rotates the boundary; larger |wᵢ| always guarantees higher feature importance",
        B: "Weights control how features contribute to the score and can change both the slope and orientation of the boundary; bias shifts the boundary's position; and weight magnitude alone is NOT a reliable measure of feature importance when feature scales differ",
        C: "Weights only determine whether a sample is an outlier; bias controls the learning rate η; and weight magnitudes are always identical to feature correlations",
        D: "Bias fixes the slope of the decision boundary at 45 degrees; weights only shift the intercept; and feature scaling has no effect on weight interpretation"
      },
      answer: "B",
      hintAr: {
        questionExplain: "السؤال بيختبر فهمك للدور الهندسي لكل من الأوزان `w₁, w₂` والانحياز `b` في الدالة المميّزة الخطية `g(x) = w₁x₁ + w₂x₂ + b`، مع الملحوظة المهمة في `Slide 6` حول مقارنة قيم الأوزان.",
        conceptClue: "تذكّر المعادلة الخطية `w₁x₁ + w₂x₂ + b = 0`: مين اللي بيتحكم في ميل واتجاه الخط (`slope & orientation`)؟ ومين اللي بيحرّك الخط يمين/شمال أو فوق/تحت (`shifts position`)؟ وفكّر لو ميزة مقاسة بالمتر وميزة مقاسة بالمليمتر، هل أكبر وزن معناه بالضرورة أهم ميزة؟",
        watchOut: "فخ شائع في الامتحان: كثير من الطلاب بيفتكروا إن أكبر `|wᵢ|` معناه دايماً أهم خاصية (`Feature`) — لكن `Slide 6` نبّه صراحةً على شرط مقياس الخصائص (`Feature scales`)!"
      },
      whyEn: "Slides 5–6: Weights control feature contribution and changing a weight changes both slope and orientation; bias shifts the position of the decision boundary; weight magnitude alone is not a reliable measure of feature importance when feature scales differ.",
      explanationAr: {
        questionExplain: "السؤال يراجع أساسيات الدالة المميّزة الخطية (`Linear Discriminant Function`) كما وردت في `Slides 4–6`.",
        summary: "الأوزان (`w₁, w₂`) تتحكم في مساهمة كل خاصية في النتيجة وتغيّر كلاً من ميل واتجاه (`Slope & Orientation`) حد القرار، بينما الانحياز (`b`) يزيح موضع (`Position`) حد القرار فقط؛ ولا يُعد مقدار الوزن وحده مقياساً موثوقاً لأهمية الخاصية عند اختلاف مقاييس الخصائص (`Feature scales`).",
        details: [
          "في المثال `g(x) = 2x₁ + 3x₂ − 6` (`Slide 6`): المعاملات هي `w₁ = 2` و `w₂ = 3` و `b = −6`، والنتيجة `g(x)` تُسمى الـ `Discriminant score`.",
          "الدور الهندسي للأوزان والانحياز: عند كتابة الحد كـ `x₂ = −(w₁/w₂)x₁ − (b/w₂)` يتضح أن تغيير أي وزن يغيّر الميل والاتجاه، بينما تغيير `b` يغيّر المقطع الرأسي فيزيح الخط موازياً لنفسه.",
          "ملحوظة `Slide 6` الجوهرية: إذا كانت `x₁` تقاس بالآلاف و `x₂` بين `0` و `1`، فقد يكون `w₁` صغيراً جداً رغم تأثيره الضخم، لذا لا نعتمد على `|wᵢ|` وحده لقياس أهمية الخاصية بدون توحيد المقاييس (`Feature scaling`)."
        ],
        whyOthersWrong: "• الاختيار (A): غلط لأنه عكس تماماً أدوار الأوزان والانحياز، وادّعى خطأً أن أكبر `|wᵢ|` يضمن دائماً أهمية أعلى.\n• الاختيار (C): غلط لأن الأوزان لا تحدد الـ `Outliers`، والانحياز `b` لا علاقة له بمعدل التعلم `η`.\n• الاختيار (D): غلط لأن الانحياز لا يثبّت الميل عند `45` درجة، وتغيير مقياس الخصائص يؤثر مباشرة على قيم الأوزان."
      }
    },
    {
      num: 2,
      type: "mcq",
      questionEn: "Given the linear discriminant function g(x) = 2x₁ + x₂ − 5 and the binary rule ŷ = +1 (Class A) if g(x) ≥ 0 and ŷ = −1 (Class B) if g(x) < 0, what are the discriminant scores and classifications for samples (3, 2), (1, 1), and (2, 1) respectively?",
      options: {
        A: "(3, 2) → score = −3 (Class B); (1, 1) → score = +2 (Class A); (2, 1) → score = +1 (Class A)",
        B: "(3, 2) → score = +5 (Class A); (1, 1) → score = −1 (Class B); (2, 1) → score = −1 (Class B)",
        C: "(3, 2) → score = +3 (Class A); (1, 1) → score = 0 (on boundary); (2, 1) → score = −2 (Class B)",
        D: "(3, 2) → score = +3 (Class A / +1); (1, 1) → score = −2 (Class B / −1); (2, 1) → score = 0 (lies exactly on the decision boundary)"
      },
      answer: "D",
      hintAr: {
        questionExplain: "السؤال بيطلب تطبيق قاعدة التصنيف الثنائي (`Slides 7–10`: المسائل المحلولة `1` و `2` و `3`) بحساب قيمة `g(x) = 2x₁ + x₂ − 5` لثلاث نقاط وتحديد تصنيف كل نقطة.",
        conceptClue: "عوّض تعويضاً مباشراً في `2x₁ + x₂ − 5` لكل نقطة: اضرب الإحداثي الأول `x₁` في `2` واجمع عليه `x₂` ثم اطرح `5`. تذكّر: النتيجة الموجبة تعطي `Class A (+1)`، والسالبة تعطي `Class B (−1)`، والصفر يعني أن النقطة تقع بالضبط على حد القرار (`Decision boundary`).",
        watchOut: "تأكّد من ترتيب الإحداثيات `(x₁, x₂)` قبل الضرب في `2`، ولا تخلط بين النقطتين `(1, 1)` و `(2, 1)`!"
      },
      whyEn: "Slides 7–10 (Solved Problems 1–3): g(3,2) = 2(3)+2−5 = +3 (Class A / +1); g(1,1) = 2(1)+1−5 = −2 (Class B / −1); g(2,1) = 2(2)+1−5 = 0 (exactly on the decision boundary).",
      explanationAr: {
        questionExplain: "السؤال يغطي المسائل المحلولة `1` و `2` و `3` معاً (`Slides 7–10`) حول حساب الـ `Discriminant score` وتطبيق قاعدة القرار الثنائية.",
        summary: "النقطة `(3, 2)` تعطي `+3` فتُصنف `Class A (+1)`، والنقطة `(1, 1)` تعطي `−2` فتُصنف `Class B (−1)`، والنقطة `(2, 1)` تعطي `0` فتقع تماماً على حد القرار (`Decision boundary`).",
        details: [
          "المسألة المحلولة `1` (`Slide 8`): عند `x = (3, 2)` نجد `g(x) = 2(3) + 2 − 5 = 6 + 2 − 5 = +3 > 0`، إذن `ŷ = +1` (`Class A`).",
          "المسألة المحلولة `2` (`Slide 9`): عند `x = (1, 1)` نجد `g(x) = 2(1) + 1 − 5 = 2 + 1 − 5 = −2 < 0`، إذن `ŷ = −1` (`Class B`).",
          "المسألة المحلولة `3` (`Slide 10`): عند `x = (2, 1)` نجد `g(x) = 2(2) + 1 − 5 = 4 + 1 − 5 = 0`، إذن النقطة تقع بالضبط على حد القرار (`g(x) = 0`).",
          "ملحوظة `Slide 7`: الرمزان الرقميان `+1` و `−1` يمكن أن يمثلا أي فئتين (`Class A` و `Class B`)."
        ],
        whyOthersWrong: "• الاختيار (A): غلط لأنه عكس إشارات النتائج وجعل `(2, 1)` تساوي `+1` بدلاً من `0`.\n• الاختيار (B): غلط حسابياً في جميع النقاط الثلاث (`2(3)+2−5 = 3` لا `5`، و `2(1)+1−5 = −2` لا `−1`).\n• الاختيار (C): غلط لأنه بدّل نتيجتي النقطتين `(1, 1)` و `(2, 1)`."
      }
    },
    {
      num: 3,
      type: "mcq",
      questionEn: "How is a linear decision boundary geometrically shaped in 2D, 3D, and higher dimensions, and what are the rearranged line equation and axis intercepts for g(x) = 2x₁ + x₂ − 5 = 0?",
      options: {
        A: "2D: straight line, 3D: plane, higher-D: hyperplane; rearranged equation x₂ = 5 − 2x₁ passing through intercepts (0, 5) and (2.5, 0)",
        B: "2D: parabola, 3D: sphere, higher-D: hypersphere; rearranged equation x₂ = 2x₁ − 5 passing through intercepts (0, −5) and (2.5, 0)",
        C: "2D: straight line, 3D: cube, higher-D: hyperplane; rearranged equation x₂ = 5 + 2x₁ passing through intercepts (0, 5) and (−2.5, 0)",
        D: "2D: straight line, 3D: plane, higher-D: hyperplane; rearranged equation x₂ = 5 − 2x₁ passing through intercepts (5, 0) and (0, 2.5)"
      },
      answer: "A",
      hintAr: {
        questionExplain: "السؤال يجمع بين الشكل الهندسي لحد القرار الخطي في الأبعاد المختلفة (`Slide 11`) وبين اشتقاق معادلة الخط وتقاطعاته مع المحورين في المسألة المحلولة `4` (`Slide 13`).",
        conceptClue: "أولاً راجع الشكل الهندسي لـ `g(x) = 0` في `2D` و `3D` والأبعاد الأعلى (`Higher dimensions`). ثانياً انقل `2x₁` و `−5` للطرف الآخر في `2x₁ + x₂ − 5 = 0` لتحصل على `x₂` بدلالة `x₁`، ثم ضع `x₁ = 0` مرة و `x₂ = 0` مرة لإيجاد نقطتي التقاطع.",
        watchOut: "احذر من فخ تبديل الإحداثيات في نقطتي التقاطع! النقطة تكتب `(x₁, x₂)` دائماً — فعند `x₁ = 0` يكون `x₂ = 5` يعني `(0, 5)` وليس `(5, 0)`!"
      },
      whyEn: "Slides 11 & 13 (Solved Problem 4): Linear boundary g(x) = 0 is a straight line in 2D, a plane in 3D, and a hyperplane in higher dimensions; 2x₁ + x₂ − 5 = 0 rearranges to x₂ = 5 − 2x₁ with intercepts (0, 5) and (2.5, 0).",
      explanationAr: {
        questionExplain: "السؤال يختبر الفهم الهندسي لمعادلة حد القرار `g(x) = 0` (`Slide 11`) والخطوات الجبرية لاشتقاقه ورسمه (`Slide 13`).",
        summary: "حد القرار الخطي هو خط مستقيم (`Straight line`) في `2D`، ومستوى (`Plane`) في `3D`، ومستوى فائق (`Hyperplane`) في الأبعاد الأعلى؛ ومعادلة `2x₁ + x₂ − 5 = 0` تعطي `x₂ = 5 − 2x₁` المار بالنقطتين `(0, 5)` و `(2.5, 0)`.",
        details: [
          "الأشكال الهندسية (`Slide 11`): أي معادلة خطية `wᵀx + b = 0` تمثّل خطاً مستقيماً في بُعدين، ومستوى في ثلاثة أبعاد، و `Hyperplane` في الأبعاد الأعلى، حيث يعطي جانبا الحد تصنيفين مختلفين.",
          "خطوات المسألة المحلولة `4` (`Slide 13`): بوضع `2x₁ + x₂ − 5 = 0` نعيد الترتيب إلى `x₂ = 5 − 2x₁`.",
          "إيجاد نقاط التقاطع (`Intercepts`): عند `x₁ = 0` نحصل على `x₂ = 5` أي `(0, 5)`؛ وعند `x₂ = 0` نحصل على `2x₁ = 5` أي `x₁ = 2.5` فتكون النقطة `(2.5, 0)`.",
          "تحديد المناطق (`Slide 13`): أي نقطة «فوق وإلى يمين» هذا الخط تعطي `g(x) > 0` (`Class +1`)، وأي نقطة «تحت وإلى يسار» الخط تعطي `g(x) < 0` (`Class −1`)."
        ],
        whyOthersWrong: "• الاختيار (B): غلط لأن حد القرار الخطي ليس قطعاً مكافئاً ولا كرة، ومعادلة الخط `x₂ = 5 − 2x₁` لا `2x₁ − 5`.\n• الاختيار (C): غلط لأن الشكل في `3D` هو `Plane` وليس مكعباً (`Cube`)، وعند نقل `2x₁` تتغير إشارته إلى سالب (`5 − 2x₁`).\n• الاختيار (D): غلط لأنه عكس ترتيب الإحداثيات `(x₁, x₂)` في نقطتي التقاطع فكتب `(5, 0)` و `(0, 2.5)` بدلاً من `(0, 5)` و `(2.5, 0)`."
      }
    },
    {
      num: 4,
      type: "mcq",
      questionEn: "In Solved Problem 6 (Slide 12), to classify x = (3, 2) using the boundary x₂ = 5 − 2x₁ (from g(x) = 2x₁ + x₂ − 5) via Method 2 (vertical and horizontal geometric comparison), what are the boundary coordinates at x₁ = 3 and x₂ = 2, and where does x = (3, 2) lie?",
      options: {
        A: "At x₁ = 3, boundary x₂ = +1 (so point is below); at x₂ = 2, boundary x₁ = 3.5 (so point is to the left) → Class −1",
        B: "At x₁ = 3, boundary x₂ = −1 (so point is below); at x₂ = 2, boundary x₁ = 1.5 (so point is to the left) → Class −1",
        C: "At x₁ = 3, boundary x₂ = −1 (since 2 > −1, point is above the boundary); at x₂ = 2, boundary x₁ = 1.5 (since 3 > 1.5, point is to the right of the boundary) → region above and to the right corresponds to g(x) > 0 (Class +1)",
        D: "At x₁ = 3, boundary x₂ = +2 and at x₂ = 2, boundary x₁ = 3, proving that x = (3, 2) lies directly on the decision boundary"
      },
      answer: "C",
      hintAr: {
        questionExplain: "السؤال يختبر الطريقة الثانية (`Method 2`) في المسألة المحلولة `6` (`Slide 12`) لتصنيف النقطة `x = (3, 2)` هندسياً بمقارنتها رأسياً وأفقياً مع خط القرار `x₂ = 5 − 2x₁`.",
        conceptClue: "اعمل مقارنتين: (1) المقارنة الرأسية (`Vertical Comparison`): ثبّت `x₁ = 3` واحسب قيمة `x₂` على الخط ثم قارنها بـ `2`؛ (2) المقارنة الأفقية (`Horizontal Comparison`): ثبّت `x₂ = 2` واحسب `x₁ = (5 − x₂)/2` على الخط ثم قارنها بـ `3`!",
        watchOut: "انتبه للإشارة السالبة في المقارنة الرأسية: `5 − 2(3) = 5 − 6 = −1`، و `2` أكبر من `−1` (`2 > −1`) إذن النقطة «فوق» الخط مش تحته!"
      },
      whyEn: "Slide 12 (Solved Problem 6): Vertical comparison at x₁ = 3 gives boundary x₂ = 5 − 2(3) = −1 (since 2 > −1, point is above); horizontal comparison at x₂ = 2 gives boundary x₁ = (5−2)/2 = 1.5 (since 3 > 1.5, point is to the right); above and to the right corresponds to g(x) > 0 → Class +1.",
      explanationAr: {
        questionExplain: "السؤال يشرح التحقق الهندسي (`Method 2`) الوارد في `Slide 12` لمطابقة نتيجة التصنيف الجبري (`Method 1`).",
        summary: "عند `x₁ = 3` تكون قيمة الخط `x₂ = −1` وبما أن `2 > −1` فالنقطة «فوق» الحد؛ وعند `x₂ = 2` تكون قيمة الخط `x₁ = 1.5` وبما أن `3 > 1.5` فالنقطة «إلى يمين» الحد؛ وبذلك تقع في المنطقة الموجبة `g(x) > 0` أي `Class +1`.",
        details: [
          "المقارنة الرأسية (`Vertical Comparison`): بالتعويض بـ `x₁ = 3` في معادلة الحد `x₂ = 5 − 2x₁` نحصل على `x₂ = 5 − 6 = −1`. وبما أن إحداثي النقطة `x₂ = 2 > −1`، فالنقطة تقع فوق الخط.",
          "المقارنة الأفقية (`Horizontal Comparison`): بالتعويض بـ `x₂ = 2` في `x₁ = (5 − x₂)/2` نحصل على `x₁ = (5 − 2)/2 = 1.5`. وبما أن إحداثي النقطة `x₁ = 3 > 1.5`، فالنقطة تقع يمين الخط.",
          "التطابق مع `Method 1`: هندسياً المنطقة فوق ويمين الخط `2x₁ + x₂ − 5 = 0` تقابل `g(x) > 0` (`Class +1`)، وهو نفس ناتج الحساب المباشر `g(3, 2) = 3 > 0`."
        ],
        whyOthersWrong: "• الاختيار (A): غلط حسابياً في كلا القيمتين (`5 − 6 = −1` لا `+1`، و `(5 − 2)/2 = 1.5` لا `3.5`).\n• الاختيار (B): غلط منطقياً في المقارنة لأن `2 > −1` تعني «فوق» وليس «تحت»، و `3 > 1.5` تعني «يمين» وليس «يسار».\n• الاختيار (D): غلط لأن `(3, 2)` لا تحقق معادلة الحد (`2(3)+2−5 = 3 ≠ 0`)."
      }
    },
    {
      num: 5,
      type: "mcq",
      questionEn: "For the general linear discriminant g(x) = 3x₁ − 2x₂ + 6, what is the decision boundary equation in slope-intercept form (x₂ in terms of x₁), its slope, vertical intercept, and the two axis intercepts?",
      options: {
        A: "x₂ = −1.5x₁ + 3; slope = −1.5 (downwards left to right); vertical intercept = 3; passes through (0, 3) and (2, 0)",
        B: "x₂ = 1.5x₁ + 3; slope = +1.5 (line goes upwards from left to right); vertical intercept = 3; passes through (0, 3) and (−2, 0)",
        C: "x₂ = 1.5x₁ − 3; slope = +1.5; vertical intercept = −3; passes through (0, −3) and (2, 0)",
        D: "x₂ = (2/3)x₁ + 2; slope = 2/3; vertical intercept = 2; passes through (0, 2) and (−3, 0)"
      },
      answer: "B",
      hintAr: {
        questionExplain: "السؤال بيختبر اشتقاق معادلة حد قرار خطي عام من `Slide 14`: `g(x) = 3x₁ − 2x₂ + 6 = 0` وإيجاد الميل والمقطع الرأسي ونقطتي التقاطع مع المحورين.",
        conceptClue: "ابدأ بـ `3x₁ − 2x₂ + 6 = 0`، وانقل `3x₁` و `6` للطرف الآخر (`−2x₂ = −3x₁ − 6`)، ثم اقسم الطرفين على `−2` بدقة! لاحظ ماذا يحدث للإشارات السالبة عند القسمة على `−2`!",
        watchOut: "فخ الإشارات الكلاسيكي! عند القسمة على عدد سالب (`−2`) تتحول الإشارتان السالبتان في `−3x₁ − 6` إلى موجبتين! وكذلك عند وضع `x₂ = 0` لاحظ إشارة `x₁`."
      },
      whyEn: "Slide 14: Setting 3x₁ − 2x₂ + 6 = 0 gives −2x₂ = −3x₁ − 6 → x₂ = 1.5x₁ + 3; slope = +1.5 (upwards from left to right), vertical intercept = 3; intercepts at (0, 3) and (−2, 0).",
      explanationAr: {
        questionExplain: "السؤال يراجع مثال `A General Linear Boundary` في `Slide 14` بتفاصيله الجبرية والهندسية.",
        summary: "معادلة حد القرار هي `x₂ = 1.5x₁ + 3`، وميله `+1.5` (يصعد لأعلى من اليسار إلى اليمين)، ومقطعه الرأسي `3`، ويمر بنقطتي التقاطع `(0, 3)` و `(−2, 0)`.",
        details: [
          "الخطوة `1` (`Slide 14`): نساوي الدالة بالصفر `3x₁ − 2x₂ + 6 = 0`.",
          "الخطوة `2`: نعيد الترتيب: `−2x₂ = −3x₁ − 6`، وبالقسمة على `−2` نحصل على `x₂ = 1.5x₁ + 3`.",
          "تفسير الميل (`Slope`): الميل موجب (`+1.5`) وهذا يعني أن الخط يصعد لأعلى كلما تحركنا من اليسار إلى اليمين (`Upwards from left to right`)، والمقطع الرأسي (`Vertical intercept`) هو `3`.",
          "نقطتا التقاطع: عند `x₁ = 0` ينتج `x₂ = 3` أي `(0, 3)`؛ وعند `x₂ = 0` ينتج `1.5x₁ = −3` ومنها `x₁ = −2` أي `(−2, 0)`."
        ],
        whyOthersWrong: "• الاختيار (A): غلط بسبب إشارة الميل السالبة (`−1.5`) التي نتجت عن نسيان القسمة على الإشارة السالبة في `−2`.\n• الاختيار (C): غلط لأن `−6 / −2 = +3` وليس `−3`.\n• الاختيار (D): غلط لأنه قسم على `−3` بدلاً من `−2` فخلط بين معاملي `x₁` و `x₂`."
      }
    },
    {
      num: 6,
      type: "mcq",
      questionEn: "In multiclass classification with K classes using discriminant functions g₁(x), g₂(x), …, g_K(x), how is the space partitioned and what is the predicted class if g₁(x) = 2, g₂(x) = 8, and g₃(x) = 5?",
      options: {
        A: "Multiple hyperplanes partition the space into K regions (one per class), and ŷ = arg max_k g_k(x) selects the class index with the highest score — here Class 2 (because g₂(x) = 8 is largest)",
        B: "A single straight line always partitions any 2D space into K separate regions, and ŷ returns the maximum numeric score itself (ŷ = 8)",
        C: "Multiple hyperplanes partition the space into K regions, and ŷ = arg min_k g_k(x) selects Class 1 (because g₁(x) = 2 is smallest)",
        D: "Multiclass discriminant functions average all scores (2 + 8 + 5)/3 = 5 and always select Class 3 because g₃(x) equals the mean"
      },
      answer: "A",
      hintAr: {
        questionExplain: "السؤال بيختبر فهمك للدوال المميّزة متعددة الفئات (`Multiclass Discriminant Functions`) في `Slide 15`: كيف ينقسم الفضاء؟ وما معنى `arg max_k g_k(x)` في مثال `g₁ = 2, g₂ = 8, g₃ = 5`؟",
        conceptClue: "فرّق بدقة بين `max` (اللي بيرجع أعلى «قيمة» رقمية `8`) وبين `arg max` (اللي بيرجع «الفئة» أو الـ `index` اللي حقق أعلى قيمة!). وفكّر هل خط واحد يقدر يقسم المستوى لـ `K` مناطق مختلفة؟",
        watchOut: "فخ كلاسيكي في الامتحان: الخلط بين الدالة `max` (التي تُرجع أعلى قيمة رقمية) وبين `arg max` (التي تُرجع رقم الفئة نفسها)، أو الخلط بين `arg max` و `arg min`!"
      },
      whyEn: "Slide 15: For K classes, multiple lines/hyperplanes partition the space into K regions (one per class), and ŷ = arg max_k g_k(x) selects the class with the largest score — for scores (2, 8, 5), the predicted class is Class 2.",
      explanationAr: {
        questionExplain: "السؤال يغطي `Slide 15` حول تعميم الدوال المميّزة من التصنيف الثنائي إلى التصنيف متعدد الفئات (`K classes`).",
        summary: "في التصنيف متعدد الفئات نعرّف دالة مميّزة لكل فئة فتقسم عدة خطوط/مستويات فائقة الفضاء إلى `K` مناطق، وتختار القاعدة `ŷ = arg max_k g_k(x)` الفئة صاحبة أعلى درجة؛ وفي المثال النتيجة هي `Class 2`.",
        details: [
          "تقسيم الفضاء (`Slide 15`): في `2D` لم يعد لدينا خط واحد يقسم الفضاء لنصفين فقط، بل عدة خطوط (`Hyperplanes`) تقسم الفضاء إلى `K` مناطق، منطقة لكل فئة.",
          "معنى `arg max`: يعني «اختَر الفئة التي حققت أكبر نتيجة» (`Select the class whose score is largest`) وليس القيمة الرقمية نفسها.",
          "تطبيق مثال السلايد: الدرجات هي `g₁(x) = 2` و `g₂(x) = 8` و `g₃(x) = 5`؛ أكبر قيمة هي `8` وأنتجتها الدالة الثانية، إذن التنبؤ هو `Class 2`."
        ],
        whyOthersWrong: "• الاختيار (B): غلط من ناحيتين: خط مستقيم واحد يقسم المستوى لمنطقتين فقط لا `K` مناطق، و `arg max` يرجّع رقم الفئة (`Class 2`) لا القيمة (`8`).\n• الاختيار (C): غلط لأن القاعدة هي `arg max` (الأكبر) وليس `arg min` (الأصغر).\n• الاختيار (D): غلط لأن المصنف الخطي متعدد الفئات لا يحسب متوسط الدرجات بل يختار الأعلى درجة."
      }
    },
    {
      num: 7,
      type: "mcq",
      questionEn: "In the Perceptron learning algorithm (a supervised binary linear classifier with score g(x) = wᵀx + b and prediction ŷ = sign(g(x))), when are parameters updated, what are the exact update formulas (for true label y ∈ {−1, +1} and learning rate η > 0), and what is wᵀx when w = [2, 3]ᵀ and x = [4, 5]ᵀ?",
      options: {
        A: "Parameters are updated on EVERY training sample (even correctly classified ones); w_new = w_old − ηyx, b_new = b_old − ηy; and wᵀx = 15",
        B: "Parameters are updated ONLY when a sample is correctly classified; w_new = w_old + ηx, b_new = b_old + η; and wᵀx = 20",
        C: "Parameters are updated ONLY when a sample is misclassified; w_new = w_old − ηyx, b_new = b_old − ηy; and wᵀx = 23",
        D: "Parameters are updated ONLY when a sample is misclassified; w_new = w_old + ηyx, b_new = b_old + ηy; and wᵀx = 2×4 + 3×5 = 23"
      },
      answer: "D",
      hintAr: {
        questionExplain: "السؤال بيختبر ثلاث حقائق أساسية عن خوارزمية `Perceptron` من `Slides 16–18`: متى نحدّث الأوزان؟ ما هما معادلتا التحديث؟ وكيف نحسب الضرب النقطي `wᵀx` لمثال `Slide 17`؟",
        conceptClue: "افتكر: الـ `Perceptron` خوارزمية «تصحّح الأخطاء» (`Error-driven`)، فلو توقّعت صح مش بتلمس الأوزان! وعند الخطأ بنضيف `ηyx` لـ `w` و `ηy` لـ `b` (لأن `y ∈ {−1, +1}` بيظبط الإشارة تلقائياً!). احسب أيضاً `2×4 + 3×5`.",
        watchOut: "فخ الإشارة في معادلة التحديث: لأن `y` هو التصنيف الحقيقي (`+1` أو `−1`)، فالعلامة في `w_new = w_old + ηyx` هي «جمع» (`+`) وليست طرحاً (`−`)!"
      },
      whyEn: "Slides 17–18: The Perceptron updates parameters ONLY when a sample is misclassified using w_new = w_old + ηyx and b_new = b_old + ηy (with y ∈ {−1, +1}); and for w=[2,3]ᵀ, x=[4,5]ᵀ, wᵀx = 2×4 + 3×5 = 8 + 15 = 23.",
      explanationAr: {
        questionExplain: "السؤال يغطي الفكرة الأساسية وخطوات خوارزمية `Perceptron` والضرب النقطي الوارد في `Slides 16–18`.",
        summary: "تحدّث خوارزمية `Perceptron` الأوزان والانحياز «فقط» عند تصنيف العينة بشكل خاطئ باستخدام `w_new = w_old + ηyx` و `b_new = b_old + ηy`، وناتج الضرب النقطي في مثال `Slide 17` هو `wᵀx = 2×4 + 3×5 = 23`.",
        details: [
          "لماذا نحتاج خوارزميات التعلم (`Slide 16`)؟ لأن قيم `w` و `b` تكون مجهولة في التطبيقات الحقيقية، فتُقدّرها خوارزميات مثل `Perceptron` و `Linear SVM` من بيانات التدريب المصنّفة (`Labelled training samples`) لتعمّم جيداً على العينات غير المرئية.",
          "حساب الضرب النقطي (`Slide 17`): إذا كان `w = [2, 3]ᵀ` و `x = [4, 5]ᵀ` فإن `wᵀx = 2×4 + 3×5 = 8 + 15 = 23`، والتنبؤ هو `ŷ = sign(g(x))`.",
          "قاعدة التحديث عند الخطأ فقط (`Slide 18`): لو كانت العينة مصنّفة صح لا يحدث تحديث؛ أما لو كانت مصنّفة خطأ فنحدّث `w_new = w_old + ηyx` و `b_new = b_old + ηy` ونكرر عبر عدة `Epochs` حتى يتحقق شرط التوقف."
        ],
        whyOthersWrong: "• الاختيار (A): غلط لأن الـ `Perceptron` لا يحدّث على العينات المصنّفة صح، وعكس الإشارة إلى طرح، وأخطأ في الضرب النقطي.\n• الاختيار (B): غلط لأنه قال التحديث يحدث عند التصنيف الصحيح وأهمل `y` في المعادلة وأخطأ في `wᵀx`.\n• الاختيار (C): غلط بسبب إشارة الطرح (`− ηyx`) التي تبعد الحد عن التصحيح بدلاً من تصحيحه."
      }
    },
    {
      num: 8,
      type: "mcq",
      questionEn: "In the Perceptron learning algorithm, how does the choice of learning rate η > 0 affect convergence, and why does the update rule w_new = w_old + ηyx geometrically work?",
      options: {
        A: "A very large η guarantees instant exact convergence, and a very small η causes immediate divergence; the update shrinks w to zero",
        B: "η has no effect on convergence speed or stability because the Perceptron only depends on the sign of g(x)",
        C: "If η is too large, the algorithm may overshoot the optimal solution and never settle down; if η is too small, it takes a very long time to learn; geometrically, adding a portion of yx to w rotates the boundary so the score for x moves toward the correct sign, pushing x to the correct side",
        D: "If η is too large, learning becomes infinitely slow; if η is too small, the boundary overshoots; geometrically, the update deletes x from the training set"
      },
      answer: "C",
      hintAr: {
        questionExplain: "السؤال يركز على المربع الأزرق ومقطع `Why do these formulas work?` في `Slide 18` حول تأثير معدل التعلم `η` والتفسير الهندسي لقاعدة تحديث `Perceptron`.",
        conceptClue: "تخيل شخصاً يخطو نحو هدف: لو خطوته (`η`) كبيرة جداً هيعدي الهدف ويرجع يعديه تاني (`Overshoot`) ومش هيستقر؛ ولو خطوته صغيرة جداً هياخد وقت طويل أوي! وهندسياً إضافة جزء من `yx` لمتجه الوزن `w` بتعمل إيه في اتجاه حد القرار؟",
        watchOut: "لا تعكس تأثير `η` الكبير والصغير — الكبير يسبب `Overshoot` وعدم الاستقرار، والصغير يسبب بطئاً شديداً في التعلم!"
      },
      whyEn: "Slide 18: Too large η may overshoot the optimal solution and never settle down; too small η makes learning very slow; adding a portion of yx to w rotates the boundary so the score moves toward the correct sign, pushing x to the correct side.",
      explanationAr: {
        questionExplain: "السؤال يستخلص ملاحظتي معدل التعلم `η` والفهم الهندسي لتحديث الأوزان في `Slide 18`.",
        summary: "إذا كان `η` كبيراً جداً قد يتجاوز الحل الأمثل (`Overshoot`) ولا يستقر أبداً، وإذا كان صغيراً جداً يستغرق وقتاً طويلاً جداً للتعلم؛ وهندسياً فإن إضافة جزء من `yx` إلى `w` تدير (`Rotate`) حد القرار ليتحرك ناتج `g(x)` نحو الإشارة الصحيحة.",
        details: [
          "عند `η` كبير جداً (`Too large`): تصبح خطوات التحديث ضخمة فتقفز الخوارزمية فوق الحل الأمثل ذهاباً وإياباً دون استقرار (`Never settle down`).",
          "عند `η` صغير جداً (`Too small`): تتحرك الأوزان بخطوات متناهية الصغر فتحتاج الخوارزمية عدداً ضخماً من الدورات (`Very long time to learn`).",
          "لماذا تنجح معادلة التحديث (`Slide 18`)؟ بالنسبة لعينة موجبة (`y = +1`) أخطأ فيها المصنف (`g(x) < 0`)، إضافة `ηx` إلى `w` تدير الحد بحيث يصبح `g(x)` أكثر إيجابية (`w_newᵀx = w_oldᵀx + η||x||² > w_oldᵀx`) فتدفع العينة للجانب الصحيح، والعكس للعينة السالبة (`y = −1`)."
        ],
        whyOthersWrong: "• الاختيار (A): غلط لأنه عكس تماماً أثر `η` الكبير والصغير وادّعى أن التحديث يصفّر `w`.\n• الاختيار (B): غلط لأن قيمة `η` تؤثر بشكل حاسم على سرعة التقارب والاستقرار.\n• الاختيار (D): غلط لأنه عكس حالتي `η`، وخوارزمية `Perceptron` تعدّل الأوزان ولا تحذف العينات."
      }
    },
    {
      num: 9,
      type: "mcq",
      questionEn: "Solved Problem 9 (Slide 19): Given a Perceptron with initial weights w = (0, 0), bias b = −1, learning rate η = 1, and a training sample x = (2, 1) with true label y = +1, what are the updated parameters (w_new, b_new) and the new verification score g_new(x)?",
      options: {
        A: "No update occurs because the initial prediction is already +1; w_new = (0, 0), b_new = −1, g_new(x) = −1",
        B: "Initial g(x) = −1 (misclassified); after update w_new = (2, 1), b_new = 0; verification score g_new(x) = 5 (ŷ = +1, now correct)",
        C: "Initial g(x) = −1 (misclassified); after update w_new = (−2, −1), b_new = −2; verification score g_new(x) = −7 (ŷ = −1)",
        D: "Initial g(x) = +1 (misclassified); after update w_new = (2, 1), b_new = −1; verification score g_new(x) = 4 (ŷ = +1)"
      },
      answer: "B",
      hintAr: {
        questionExplain: "السؤال هو تطبيق مباشر للمسألة المحلولة `9` (`Slide 19`): خطوة تحديث واحدة في `Perceptron` لعينة موجبة `y = +1` ثم التحقق من النتيجة الجديدة.",
        conceptClue: "امشِ بالخطوات الأربع: (1) احسب `g(x) = 0(2) + 0(1) − 1` وتأكد هل العينة مصنّفة خطأ مقارنة بـ `y = +1`؟ (2) احسب `w_new = (0,0) + 1(+1)(2,1)`، (3) احسب `b_new = −1 + 1(+1)`، (4) عوّض بالـ `w_new` و `b_new` في `g_new(x) = w_newᵀx + b_new`!",
        watchOut: "لا تنسَ تحديث الانحياز `b_new` مع تحديث الأوزان `w_new`! لو نسيت تحديث `b` هيطلعلك `g_new = 4` بدلاً من القيمة الصحيحة."
      },
      whyEn: "Slide 19 (Solved Problem 9): g(x) = 0(2)+0(1)−1 = −1 → ŷ = −1 ≠ +1 (misclassified); w_new = (0,0)+1(+1)(2,1) = (2,1); b_new = −1+1(+1) = 0; g_new(x) = 2(2)+1(1)+0 = 5 → ŷ = +1.",
      explanationAr: {
        questionExplain: "السؤال يختبر قدرتك على تنفيذ خطوة تحديث كاملة للـ `Perceptron` والتحقق منها (`Solved Problem 9`, `Slide 19`).",
        summary: "النتيجة الأولية `g(x) = −1` (`ŷ = −1` خطأ لأن `y = +1`)، وبعد التحديث يصبح `w_new = (2, 1)` و `b_new = 0`، ونتيجة التحقق `g_new(x) = 5` (`ŷ = +1` صحيح).",
        details: [
          "الخطوة `1` و `2`: نحسب النتيجة الأولية `g(x) = 0(2) + 0(1) − 1 = −1`، إذن `ŷ = −1`. وبما أن التصنيف الحقيقي `y = +1`، فالعينة مصنّفة خطأ (`Misclassified`).",
          "الخطوة `3` (تحديث الأوزان): `w_new = w_old + ηyx = (0, 0) + 1(+1)(2, 1) = (2, 1)`.",
          "الخطوة `4` (تحديث الانحياز): `b_new = b_old + ηy = −1 + 1(+1) = 0`.",
          "التحقق (`Verification`): `g_new(x) = 2(2) + 1(1) + 0 = 4 + 1 = 5 > 0` فتصبح `ŷ = +1` مطابقة للـ `True label` (مع ملاحظة `Slide 19` أن هذا التحديث صحّح هذه العينة وقد تبقى عينات أخرى بحاجة للتصحيح)."
        ],
        whyOthersWrong: "• الاختيار (A): غلط لأن النتيجة الأولية كانت `−1` (`ŷ = −1`) وليست `+1`، فالتصنيف كان خاطئاً ويستلزم تحديثاً.\n• الاختيار (C): غلط لأنه استخدم طرحاً بدلاً من الجمع مع `y = +1` فجعل النتيجة أسوأ (`−7`).\n• الاختيار (D): غلط لأن `g(x)` الأولي كان `−1` لا `+1`، ونسي تحديث الانحياز `b` من `−1` إلى `0`."
      }
    },
    {
      num: 10,
      type: "mcq",
      questionEn: "Based on Solved Problem 10 (Slide 20 — Updating for a Negative Sample), suppose a Perceptron has initial weights w = (0, 0), bias b = 1, learning rate η = 1, and receives a negative sample x = (1, 2) with true label y = −1. What are (w_new, b_new), the updated score g_new(x), and the new predicted class ŷ?",
      options: {
        A: "w_new = (1, 2), b_new = 2, g_new(x) = +7, ŷ = +1",
        B: "w_new = (−1, −2), b_new = 1, g_new(x) = −4, ŷ = −1",
        C: "No update occurs because b = 1 already matches the magnitude of y = −1",
        D: "Initial g(x) = +1 (ŷ = +1, misclassified); w_new = (−1, −2), b_new = 0; g_new(x) = (−1)(1) + (−2)(2) + 0 = −5, so the new prediction is ŷ = −1 (now correct)"
      },
      answer: "D",
      hintAr: {
        questionExplain: "السؤال يطبق خطوة تحديث الـ `Perceptron` لعينة سالبة (`y = −1`) كما في المسألة المحلولة `10` (`Slide 20`).",
        conceptClue: "احسب النتيجة الأولية `g(x) = 0(1) + 0(2) + 1 = +1` (أي `ŷ = +1` وهو عكس `y = −1`). ثم طبّق `w_new = (0, 0) + 1(−1)(1, 2)` و `b_new = 1 + 1(−1)`، واحسب `g_new(x)` لتحديد التنبؤ الجديد!",
        watchOut: "لأن `y = −1`، فالقيم ستنطرح من `w` و `b` تلقائياً (`+ η(−1)x` و `+ η(−1)`). ولا تنسَ أن النتيجة السالبة `g_new = −5 < 0` تعني `ŷ = −1`!"
      },
      whyEn: "Slide 20 (Solved Problem 10): Initial g(x) = 0(1)+0(2)+1 = +1 → ŷ = +1 ≠ −1 (misclassified); w_new = (0,0)+1(−1)(1,2) = (−1,−2); b_new = 1+1(−1) = 0; g_new(x) = (−1)(1)+(−2)(2)+0 = −5 → ŷ = −1 (matches true label).",
      explanationAr: {
        questionExplain: "السؤال يعرض تحديث الـ `Perceptron` لحالة عينة سالبة `y = −1` (`Solved Problem 10`, `Slide 20`).",
        summary: "النتيجة الأولية `+1` (خطأ لأن `y = −1`)، وبعد التحديث نجد `w_new = (−1, −2)` و `b_new = 0`، فتصبح `g_new(x) = −5` ويكون التنبؤ الجديد `ŷ = −1` مطابقاً للتصنيف الحقيقي.",
        details: [
          "الخطوة `1` و `2`: النتيجة الأولية `g(x) = 0(1) + 0(2) + 1 = +1 ≥ 0`، إذن `ŷ = +1`. وبما أن `y = −1` فالعينة مصنّفة خطأ.",
          "الخطوة `3` و `4`: `w_new = (0, 0) + 1(−1)(1, 2) = (−1, −2)` و `b_new = 1 + 1(−1) = 0`.",
          "التحقق: `g_new(x) = (−1)(1) + (−2)(2) + 0 = −1 − 4 = −5 < 0`، إذن التنبؤ الجديد `ŷ = −1` وهو صحيح لهذه العينة.",
          "تنبيه مهم أثناء مذاكرة `Slide 20`: يوجد خطأ مطبعي في السلايد الأصلي حيث كُتبت في رأس المعطيات `x = (2, 1)` بينما الحل كله نُفّذ على `(1, 2)`، كما كُتب داخل المربع `ŷ = +1` بالنسخ واللصق بينما جملة `Answer` أسفله صحّحتها بوضوح إلى `−1`!"
        ],
        whyOthersWrong: "• الاختيار (A): غلط لأنه استخدم `+1` بدلاً من `y = −1` في معادلات التحديث.\n• الاختيار (B): غلط لأنه نسي تحديث الانحياز `b` من `1` إلى `1 + (−1) = 0`.\n• الاختيار (C): غلط لأننا نقارن الإشارة (`ŷ = +1` مقابل `y = −1`) لا القيمة المطلقة للانحياز."
      }
    },
    {
      num: 11,
      type: "mcq",
      questionEn: "Which of the following accurately summarizes BOTH the advantages and the limitations of the Perceptron algorithm (Slide 21)?",
      options: {
        A: "Advantages: simple math, easy to implement, efficient for small/medium problems, interpretable linear boundary; Limitations: may not converge to zero errors on non-linearly separable data, final boundary depends on training order/settings, does NOT directly optimize maximum margin, and may require feature scaling",
        B: "Advantages: solves any non-linear dataset automatically and maximizes the margin; Limitations: too complex mathematically and impossible to interpret",
        C: "Advantages: completely independent of training sample order and feature scaling; Limitations: only works on datasets with millions of features",
        D: "Advantages: guarantees zero training error on every dataset including noisy overlapping classes; Limitations: cannot represent a linear boundary in 2D"
      },
      answer: "A",
      hintAr: {
        questionExplain: "السؤال يراجع جدول المميزات والعيوب (`Advantages and Limitations`) لخوارزمية الـ `Perceptron` في `Slide 21`، وهو المدخل الطبيعي للانتقال إلى `SVM`.",
        conceptClue: "افتكر الأربع مميزات (البساطة، سهولة التنفيذ، الكفاءة للبيانات الصغيرة والمتوسطة، قابلية تفسير الحد الخطي) والأربع قيود (عدم التقارب لصفر خطأ لو البيانات غير قابلة للفصل الخطي، الاعتماد على ترتيب العينات، عدم تعظيم الهامش `Maximum margin`، والحاجة أحياناً لـ `Feature scaling`).",
        watchOut: "انتبه جداً لقيدين يميّزان `Perceptron` عن `SVM`: الـ `Perceptron` لا يعظّم الـ `Margin`، وحدّه النهائي يتغير حسب «ترتيب عينات التدريب» (`Training order`)!"
      },
      whyEn: "Slide 21: Perceptron advantages are simple math, easy implementation, efficiency for small/medium problems, and interpretable linear boundary; limitations are non-convergence on non-linearly separable data, dependence on training order/settings, no direct maximum-margin optimization, and possible need for feature scaling.",
      explanationAr: {
        questionExplain: "السؤال يلخص كامل محتوى `Slide 21` الذي يمهّد للحاجة إلى `Support Vector Machine (SVM)`.",
        summary: "يمتاز الـ `Perceptron` بالبساطة الرياضية وسهولة التنفيذ والكفاءة للمسائل الصغيرة والمتوسطة وقابلية تفسير حدّه الخطي؛ لكنه يعاني من عدم التقارب لصفر خطأ مع البيانات غير القابلة للفصل الخطي، واعتماد الحد النهائي على ترتيب التدريب، وعدم تعظيم الـ `Margin`، والحاجة المحتملة لـ `Feature scaling`.",
        details: [
          "المميزات الأربع (`Slide 21`): (1) صياغة رياضية بسيطة، (2) سهل التنفيذ برمجياً، (3) فعّال لكثير من المسائل الصغيرة والمتوسطة، (4) يقدّم حد قرار خطياً قابلاً للتفسير (`Interpretable`).",
          "القيود الأربع (`Slide 21`): (1) قد لا يتقارب إلى صفر أخطاء تدريب عندما تكون البيانات غير قابلة للفصل الخطي، (2) حدّه النهائي يعتمد على ترتيب عينات التدريب وإعدادات التعلم، (3) لا يعظّم الهامش الأقصى (`Maximum margin`) مباشرة، (4) قد يحتاج لتوحيد مقياس الخصائص (`Feature scaling`).",
          "الرابط مع المحاضرة السابعة: لأن `Perceptron` يكتفي بأي خط يفصل البيانات (ويتغير حسب الترتيب)، ننتقل إلى `SVM` الذي يبحث صراحةً عن الحد صاحب أكبر هامش!"
        ],
        whyOthersWrong: "• الاختيار (B): غلط لأن الـ `Perceptron` لا يحل البيانات غير الخطية ولا يعظّم الهامش، وصياغته بسيطة ومفهومة لا معقدة.\n• الاختيار (C): غلط لأن حدوده تعتمد بالفعل على ترتيب العينات وقد تحتاج لـ `Feature scaling`.\n• الاختيار (D): غلط لأنه لا يضمن صفر خطأ مع الفئات المتداخلة، وتمثيل الحد الخطي في `2D` هو أساس عمله."
      }
    },
    {
      num: 12,
      type: "mcq",
      questionEn: "According to the Machine Learning taxonomy preface and SVM introduction (Slides 25–26), where does Support Vector Machine (SVM) fit in Machine Learning, and what fundamentally distinguishes SVM training from the basic Perceptron update rule?",
      options: {
        A: "SVM is an unsupervised clustering algorithm (alongside K-means and PCA), and it learns by randomly shifting hyperplanes without any objective function",
        B: "SVM is strictly limited to binary regression tasks and uses the exact same mistake-driven update rule as the Perceptron without considering margin width",
        C: "SVM is a supervised learning algorithm listed under BOTH Classification and Regression; unlike the basic Perceptron update rule, SVM training explicitly optimizes a margin-based objective to find a separating boundary with the largest margin",
        D: "SVM is a dimensionality-reduction technique like GMM, and it minimizes the margin width so the boundary touches every training sample"
      },
      answer: "C",
      hintAr: {
        questionExplain: "السؤال يجمع بين خريطة تعلم الآلة في `Slide 25` (`Preface`) ومقدمة `SVM` في `Slide 26`: أين تقع `SVM` في تصنيف خوارزميات تعلم الآلة؟ وما الفرق الجوهري بين تدريبها وتدريب `Perceptron`؟",
        conceptClue: "تذكّر شجرة `Slide 25`: فرع `Supervised learning` فيه عمودين (`Classification` و `Regression`)، لاحظ إن `SVM` موجود في العمودين معاً! أما في `Slide 26` فالجملة الملوّنة بالأحمر تشرح الفرق الأساسي بين `SVM` والـ `Perceptron`.",
        watchOut: "فخ شائع: بعض الطلاب يظنون `SVM` للتصنيف فقط — لكن شجرة `Slide 25` تضع `SVM` تحت كلٍّ من `Classification` و `Regression` داخل `Supervised learning`!"
      },
      whyEn: "Slides 25–26: In the ML taxonomy, SVM is a supervised learning algorithm appearing under both Classification and Regression; unlike the basic Perceptron update rule, SVM training explicitly optimizes a margin-based objective.",
      explanationAr: {
        questionExplain: "السؤال يربط بين الموقع العام لـ `SVM` في خريطة `Machine Learning` (`Slide 25`) وميزته الجوهرية مقارنة بالـ `Perceptron` (`Slide 26`).",
        summary: "تُصنّف `SVM` ضمن التعلم الخاضع للإشراف (`Supervised learning`) وتظهر تحت كلٍّ من التصنيف (`Classification`) والانحدار (`Regression`)، وتختلف جوهرياً عن الـ `Perceptron` بأن تدريبها يُحسّن صراحةً دالة هدف قائمة على تعظيم الهامش (`Margin-based objective`).",
        details: [
          "خريطة `Slide 25`: ينقسم تعلم الآلة إلى `Supervised learning` (`Classification` مثل `Logistic regression, SVM, Neural network, Decision tree, Random forest, GBDT, KNN, Naive Bayes` و `Regression` وتشمل أيضاً `SVM`) و `Unsupervised learning` (`Clustering` مثل `K-means` و `Others` مثل `PCA` و `GMM`).",
          "صياغة `Linear SVM` (`Slide 26`): دالة القرار `g(x) = wᵀx + b` وحد القرار `wᵀx + b = 0`.",
          "الفرق الحاسم مع `Perceptron` (`Slide 26`): بينما يكتفي الـ `Perceptron` بتحديثات تصحيحية عند الخطأ، فإن تدريب `SVM` يبحث صراحةً عبر مسألة تحسين رياضية عن الحد الذي يحقق «أكبر هامش» (`Large margin`) بين الفئتين."
        ],
        whyOthersWrong: "• الاختيار (A): غلط لأن `SVM` خوارزمية تعلم خاضع للإشراف (`Supervised`) وليست تجميعاً غير خاضع للإشراف مثل `K-means` أو `PCA`.\n• الاختيار (B): غلط لأن `SVM` تُستخدم في التصنيف والانحدار معاً وتختلف عن `Perceptron` بتعظيمها للهامش صراحةً.\n• الاختيار (D): غلط لأن `SVM` ليست تقنية تقليل أبعاد، وهي «تعظّم» الهامش لا تصغّره."
      }
    },
    {
      num: 13,
      type: "mcq",
      questionEn: "Solved Problem 3 (Slide 27): Given a linear SVM with weight vector w = (2, 1) and bias b = −4, how does it classify the points P₁ = (3, 1), P₂ = (1, 1), and P₃ = (2, 0)?",
      options: {
        A: "P₁ → g = +3 (Class +1); P₂ → g = −1 (Class −1); P₃ → g = 0 (lies exactly on the decision boundary)",
        B: "P₁ → g = +1 (Class +1); P₂ → g = −3 (Class −1); P₃ → g = +4 (Class +1)",
        C: "P₁ → g = +3 (Class +1); P₂ → g = 0 (on boundary); P₃ → g = −1 (Class −1)",
        D: "P₁ → g = −3 (Class −1); P₂ → g = +1 (Class +1); P₃ → g = 0 (on boundary)"
      },
      answer: "A",
      hintAr: {
        questionExplain: "السؤال يطبق المسألة المحلولة `3` من المحاضرة السابعة (`Slide 27`) لتصنيف ثلاث نقاط باستخدام `SVM` خطي معطى بـ `w = (2, 1)` و `b = −4`.",
        conceptClue: "احسب `g(x) = wᵀx + b = 2x₁ + 1x₂ − 4` لكل نقطة: `P₁ = (3, 1)` ثم `P₂ = (1, 1)` ثم `P₃ = (2, 0)`. الموجب `Class +1`، السالب `Class −1`، والصفر على حد القرار.",
        watchOut: "راجع حساب `P₂ = (1, 1)` بدقة: `2(1) + 1(1) − 4 = 3 − 4` (وليس `0`)، وحساب `P₃ = (2, 0)`: `2(2) + 1(0) − 4 = 4 − 4`!"
      },
      whyEn: "Slide 27 (Solved Problem 3): g(P₁) = 2(3)+1(1)−4 = +3 (Class +1); g(P₂) = 2(1)+1(1)−4 = −1 (Class −1); g(P₃) = 2(2)+1(0)−4 = 0 (exactly on the decision boundary).",
      explanationAr: {
        questionExplain: "السؤال يختبر التصنيف المباشر بنموذج `Linear SVM` كما ورد في `Slide 27`.",
        summary: "النقطة `P₁ = (3, 1)` تعطي `+3` (`Class +1`)، والنقطة `P₂ = (1, 1)` تعطي `−1` (`Class −1`)، والنقطة `P₃ = (2, 0)` تعطي `0` فتقع تماماً على حد القرار.",
        details: [
          "دالة القرار هي `g(x) = wᵀx + b = 2x₁ + x₂ − 4`.",
          "للنقطة `P₁ = (3, 1)`: `g(P₁) = 2(3) + 1(1) − 4 = 6 + 1 − 4 = +3 > 0` ← `Class +1`.",
          "للنقطة `P₂ = (1, 1)`: `g(P₂) = 2(1) + 1(1) − 4 = 2 + 1 − 4 = −1 < 0` ← `Class −1` (لاحظ أنها تقع أيضاً على حد الهامش `−1`!).",
          "للنقطة `P₃ = (2, 0)`: `g(P₃) = 2(2) + 1(0) − 4 = 4 + 0 − 4 = 0` ← تقع بالضبط على حد القرار (`On the boundary`)."
        ],
        whyOthersWrong: "• الاختيار (B): غلط حسابياً في جميع النقاط الثلاث.\n• الاختيار (C): غلط لأنه بدّل بين نتيجتي `P₂` و `P₃`.\n• الاختيار (D): غلط لأنه عكس إشارتي `P₁` و `P₂`."
      }
    },
    {
      num: 14,
      type: "mcq",
      questionEn: "In the canonical Hard-Margin SVM formulation (Slides 28–31), what are the equations of the two parallel margin boundaries, the distance from the origin to the decision boundary, the total margin width M, and the equivalent minimization objective?",
      options: {
        A: "Margin boundaries wᵀx + b = ±2; distance from origin |b|·||w||; margin width M = ||w|| / 2; maximizing M is equivalent to maximizing ||w||²",
        B: "Margin boundaries wᵀx + b = +1 and wᵀx + b = −1 (canonical scaling); distance from origin |b| / ||w||; margin width M = 2 / ||w||; maximizing M is mathematically equivalent to minimizing ||w||² (or ½||w||²) subject to correct classification",
        C: "Margin boundaries wᵀx + b = 0 and wᵀx + b = 1; distance from origin 1 / |b|; margin width M = 1 / b²; maximizing M is equivalent to minimizing |b|",
        D: "Margin boundaries wᵀx + b = ±1; distance from origin ||w|| / |b|; margin width M = 2·||w||; maximizing M is equivalent to maximizing ||w||"
      },
      answer: "B",
      hintAr: {
        questionExplain: "السؤال يجمع الصياغة الرياضية الكاملة للـ `Hard-Margin SVM` في `Slides 28–31`: حدي الهامش القياسيين، المسافة من نقطة الأصل، عرض الهامش `M`، ودالة الهدف المكافئة.",
        conceptClue: "تذكّر أننا نعمل `Canonical scaling` لنجعل حدي الهامش `±1`، فيكون عرض الهامش الكلي بينهما `M = 2 / ||w||` (والنصف `1 / ||w||`). اسأل نفسك: عشان تكبّر الكسر `2 / ||w||` لازم تكبّر ولا تصغّر المقام `||w||`؟ والمسافة من الأصل لخط `wᵀx + b = 0` فيها `|b|` في البسط ولا المقام؟",
        watchOut: "فخ شائع جداً: العلاقة بين `M` و `||w||` «عكسية»! كلما صغر `||w||` كبر الهامش `M` — ولذلك تعظيم `M` يكافئ «تصغير» `||w||²` وليس تعظيمه!"
      },
      whyEn: "Slides 28–31: Canonical margin boundaries are wᵀx + b = +1 and −1; distance from origin to wᵀx + b = 0 is |b|/||w||; total margin width is M = 2/||w||; maximizing M is equivalent to minimizing ||w||² (or ½||w||²) subject to classification constraints.",
      explanationAr: {
        questionExplain: "السؤال يثبّت أهم أربع علاقات رياضية في `Hard-Margin SVM` (`Slides 28–31`).",
        summary: "حدّا الهامش القياسيان هما `wᵀx + b = +1` و `wᵀx + b = −1`، والمسافة من نقطة الأصل للحد هي `|b| / ||w||`، وعرض الهامش الكلي `M = 2 / ||w||`، وتعظيم `M` يكافئ رياضياً تصغير `||w||²` (أو `½||w||²`).",
        details: [
          "لماذا `+1` و `−1` (`Slide 30`)؟ يُعرف ذلك بـ `Canonical scaling`؛ إذ يمكننا دائماً إعادة تحجيم `w` و `b` معاً بحيث تحقق أقرب النقاط المعادلتين `±1` دون فقدان العمومية (`Without loss of generality`)، مما يبسّط الرياضيات.",
          "المسافة والهامش (`Slides 28, 31`): المسافة من نقطة الأصل للخط `wᵀx + b = 0` هي `|b| / ||w||`، والمسافة بين الحدين المتوازيين `+1` و `−1` هي `M = 2 / ||w||` حيث `||w|| = √(w₁² + w₂² + … + wₙ²)` هو المعيار الإقليدي (`Euclidean norm`).",
          "لماذا نصغّر `||w||²` (`Slide 31`)؟ بما أن `||w||` في المقام، فكلما كان `||w||` أصغر كان الهامش `M` أكبر؛ والتصغير التربيعي `||w||²` (أو `½||w||²`) يعطي مسألة تحسين محدّبة سلسة بلا جذور.",
          "الفائدة الجوهرية (`Slide 30`): الهامش الأوسع يجعل المصنف أكثر مقاومة للضوضاء (`Robust to noise`) وأفضل تعميماً على البيانات غير المرئية."
        ],
        whyOthersWrong: "• الاختيار (A): غلط في كل الصيغ (الحدود القياسية `±1` لا `±2`، والهامش `2/||w||` لا `||w||/2`، ونحن نصغّر `||w||²` لا نعظّمه).\n• الاختيار (C): غلط لأن الهامش لا يعتمد على `b` إطلاقاً بل على `||w||`، والحدود المتناظرة هي `±1`.\n• الاختيار (D): غلط لأنه قلب الكسرين (`|b|/||w||` و `2/||w||`) فجعل العلاقة طردية بدلاً من عكسية."
      }
    },
    {
      num: 15,
      type: "mcq",
      questionEn: "What are Support Vectors in a Hard-Margin SVM, and what happens to the decision boundary if you remove (1) a non-support-vector sample vs. (2) a support vector sample (Slide 32)?",
      options: {
        A: "Support Vectors are the farthest points from the boundary; removing any sample always changes the boundary equally",
        B: "Support Vectors are only the misclassified points; removing a support vector never changes the boundary",
        C: "Support Vectors are the mean centroids of each class; removing a non-support vector shifts the centroid and always moves the boundary",
        D: "Support Vectors are the training samples lying exactly on the margin boundaries (wᵀx + b = ±1); they are the ONLY samples determining the boundary — removing any non-SV sample does NOT change the boundary, whereas removing a Support Vector moves the boundary"
      },
      answer: "D",
      hintAr: {
        questionExplain: "السؤال يسأل عن تعريف متجهات الدعم (`Support Vectors`) وخاصيتها الهندسية الذهبية عند حذف عينات من التدريب (`Slide 32`).",
        conceptClue: "افتكر صورة `Slide 28–29`: النقط اللي عليها دوائر برتقالية هي الأقرب للحد وتقع بالضبط على الخطين المتقطعين `wᵀx + b = ±1`. تخيل لو مسحت نقطة بعيدة ورا الخط المتقطع، هل الحيطين دول هيتحركوا؟ ولو مسحت نقطة منهم هيحصل إيه؟",
        watchOut: "فخ شائع: في بعض المصنفات الأخرى (مثل المتوسطات) حذف أي نقطة يغير النموذج، لكن في `SVM` النقاط البعيدة خارج الهامش ليس لها أي تأثير على موقع حد القرار!"
      },
      whyEn: "Slide 32: Support Vectors are training samples lying exactly on the margin boundaries wᵀx + b = ±1; they alone determine the decision boundary — removing any other sample does not change the boundary, while removing a support vector moves it.",
      explanationAr: {
        questionExplain: "السؤال يغطي المفهوم المحوري الذي سُمّيت باسمه الخوارزمية كلها (`Support Vector Machine`, `Slide 32`).",
        summary: "الـ `Support Vectors` هي عينات التدريب الواقعة تماماً على حدي الهامش (`wᵀx + b = ±1`)، وهي العينات الوحيدة التي تحدد حد القرار؛ فحذف أي عينة أخرى لا يغيّر الحد، بينما حذف `Support Vector` يحرّك الحد.",
        details: [
          "التعريف الرياضي (`Slide 32`): العينة `x` تكون `Support Vector` في `Hard-Margin SVM` إذا حققت `wᵀx + b = +1` (لفئة `+1`) أو `wᵀx + b = −1` (لفئة `−1`).",
          "خاصية الندرة (`Sparsity`): حد القرار يعتمد «فقط» على هذه النقاط القريبة الحرجة، كأنها الأعمدة التي تسند (`Support`) حدي الهامش.",
          "أثر الحذف: إزالة أي نقطة مصنّفة صح وخارج الهامش (`|wᵀx + b| > 1`) لا تغيّر الحد إطلاقاً، أما إزالة `Support Vector` فتسمح للهامش بالتوسع أو التحرك فيتغير حد القرار."
        ],
        whyOthersWrong: "• الاختيار (A): غلط لأن الـ `Support Vectors` هي «أقرب» النقاط للحد لا أبعدها، وحذف النقاط غير الداعمة لا يغيّر الحد.\n• الاختيار (B): غلط لأن `Hard-Margin SVM` لا يسمح بنقاط مصنّفة خطأ، وحذف `Support Vector` يحرّك الحد.\n• الاختيار (C): غلط لأن `SVM` يعتمد على النقاط الحدودية (`wᵀx + b = ±1`) لا على مراكز الكتلة (`Centroids`)."
      }
    },
    {
      num: 16,
      type: "mcq",
      questionEn: "Solved Problem 1 (Slide 33): Given a linear SVM with weight vector w = (3, 4) and bias b = −5, what are the Euclidean norm ||w||, the total margin width M, and the perpendicular distance from the origin to the decision boundary?",
      options: {
        A: "||w|| = 7, M = 2/7 ≈ 0.286, distance from origin = 5/7 ≈ 0.714",
        B: "||w|| = 25, M = 2/25 = 0.08, distance from origin = 5/25 = 0.2",
        C: "||w|| = 5, M = 2/5 = 0.4, and distance from origin = |−5| / 5 = 1.0",
        D: "||w|| = 5, M = 5/2 = 2.5, and distance from origin = 5 / |−5| = 1.0"
      },
      answer: "C",
      hintAr: {
        questionExplain: "السؤال هو المسألة المحلولة `1` في المحاضرة السابعة (`Slide 33`) بالإضافة لقانون المسافة من نقطة الأصل (`Slide 31`) لمتجه الوزن `w = (3, 4)` والانحياز `b = −5`.",
        conceptClue: "الخطوة `1`: احسب المعيار الإقليدي `||w|| = √(3² + 4²)` (مثلث فيثاغورس المشهور `3-4-5`!). الخطوة `2`: طبّق `M = 2 / ||w||`. الخطوة `3`: طبّق المسافة من الأصل `|b| / ||w||`.",
        watchOut: "احذر من خطأين شائعين: (1) نسيان أخذ الجذر التربيعي فيطلع `25` بدلاً من `5`! (2) جمع `3 + 4 = 7` بدلاً من `√(3² + 4²)`! (3) قلب الكسر في `M = 2 / ||w||`."
      },
      whyEn: "Slides 31 & 33 (Solved Problem 1): ||w|| = √(3² + 4²) = √25 = 5; M = 2 / ||w|| = 2/5 = 0.4; distance from origin = |b| / ||w|| = |−5| / 5 = 1.0.",
      explanationAr: {
        questionExplain: "السؤال يطبق مباشرةً المسألة المحلولة `1` (`Slide 33`) مع قانون المسافة من نقطة الأصل (`Slide 31`).",
        summary: "المعيار الإقليدي `||w|| = 5`، وعرض الهامش `M = 2/5 = 0.4`، والمسافة العمودية من نقطة الأصل إلى حد القرار `|−5| / 5 = 1.0`.",
        details: [
          "الخطوة `1` (المعيار الإقليدي): `||w|| = √(3² + 4²) = √(9 + 16) = √25 = 5`.",
          "الخطوة `2` (عرض الهامش): `M = 2 / ||w|| = 2 / 5 = 0.4` (لاحظ أن `b` لا يدخل في حساب عرض الهامش `M`).",
          "الخطوة `3` (المسافة من نقطة الأصل): من `Slide 31` المسافة هي `|b| / ||w|| = |−5| / 5 = 5 / 5 = 1.0`.",
          "ملاحظة `Slide 33`: كلما كان `||w||` أصغر، كان الهامش `M` أكبر."
        ],
        whyOthersWrong: "• الاختيار (A): غلط لأنه حسب المعيار كـ `L1` (`3 + 4 = 7`) بدلاً من المعيار الإقليدي `L2` (`√(3² + 4²) = 5`).\n• الاختيار (B): غلط لأنه نسي أخذ الجذر التربيعي فاستخدم `||w||² = 25` بدلاً من `||w|| = 5`.\n• الاختيار (D): غلط لأنه قلب قانون الهامش إلى `||w|| / 2` بدلاً من `2 / ||w||`."
      }
    },
    {
      num: 17,
      type: "mcq",
      questionEn: "Solved Problem 2 (Slides 34–35): Given a linear SVM with w = (1, 1) and b = −3 (so the +1 margin boundary is x₁ + x₂ = 4 and the −1 margin boundary is x₁ + x₂ = 2) and training samples A(2, 2, +1), B(3, 1, +1), C(1, 1, −1), D(0, 0, −1), E(2, 0, −1), which points are Support Vectors and which point is NOT a Support Vector?",
      options: {
        A: "A, B, C, and E are Support Vectors; D = (0, 0) is NOT a Support Vector because x₁ + x₂ = 0 gives g(D) = −3 < −1 (correctly classified outside the margin)",
        B: "Only A and B are Support Vectors; C, D, and E are not Support Vectors because they belong to Class −1",
        C: "All five points A, B, C, D, and E are Support Vectors because all five are correctly classified",
        D: "A, B, D, and E are Support Vectors; C = (1, 1) is NOT a Support Vector because it lies on the decision boundary"
      },
      answer: "A",
      hintAr: {
        questionExplain: "السؤال هو المسألة المحلولة `2` (`Slides 34–35`): فحص `5` نقاط أمام حدي الهامش `x₁ + x₂ = 4` (`+1`) و `x₁ + x₂ = 2` (`−1`) لتحديد أي النقاط هي `Support Vectors` وأيها ليست كذلك.",
        conceptClue: "احسب `x₁ + x₂` لكل نقطة من الخمس نقاط وقارنها بحدي الهامش `4` (لفئة `+1`) و `2` (لفئة `−1`) — أو احسب `g(x) = x₁ + x₂ − 3` وشوف أي نقطة لا تساوي `+1` ولا `−1`!",
        watchOut: "تذكّر أن النقطة تكون `Support Vector` فقط إذا وقعت «بالضبط» على حد الهامش (`±1`)، أما النقطة المصنّفة صح وخارج الهامش فليست `Support Vector`!"
      },
      whyEn: "Slides 34–35 (Solved Problem 2): A(2,2)→4 (+1 boundary), B(3,1)→4 (+1 boundary), C(1,1)→2 (−1 boundary), E(2,0)→2 (−1 boundary) are Support Vectors; D(0,0)→0 (g=−3 < −1, outside margin) is NOT a Support Vector.",
      explanationAr: {
        questionExplain: "السؤال يختبر التحقق العملي من متجهات الدعم (`Identifying Support Vectors`) كما ورد في `Slides 34–35`.",
        summary: "متجهات الدعم هي `A` و `B` و `C` و `E` لأنها تقع بالضبط على حدي الهامش (`x₁ + x₂ = 4` أو `2`)، بينما `D = (0, 0)` ليست `Support Vector` لأنها تعطي `x₁ + x₂ = 0` (`g = −3 < −1`) فتقع خارج الهامش.",
        details: [
          "حدّا الهامش: من `x₁ + x₂ − 3 = +1` ينتج `x₁ + x₂ = 4`، ومن `x₁ + x₂ − 3 = −1` ينتج `x₁ + x₂ = 2`.",
          "فحص النقاط: `A(2,2) → 2+2 = 4` (`+1`، `SV`)؛ `B(3,1) → 3+1 = 4` (`+1`، `SV`)؛ `C(1,1) → 1+1 = 2` (`−1`، `SV`)؛ `E(2,0) → 2+0 = 2` (`−1`، `SV`).",
          "فحص النقطة `D(0,0)`: تعطي `0 + 0 = 0` أي `g(D) = 0 − 3 = −3 < −1`، فهي مصنّفة بشكل صحيح ولكنها تقع خارج الهامش (`Outside margin`)، لذلك لا تؤثر على حد القرار وليست `Support Vector`."
        ],
        whyOthersWrong: "• الاختيار (B): غلط لأن متجهات الدعم موجودة على كلا الجانبين (`+1` و `−1`) وليست مقتصرة على فئة `+1`.\n• الاختيار (C): غلط لأن التصنيف الصحيح وحده لا يجعل النقطة `Support Vector` — الشرط هو الوقوع على `±1`.\n• الاختيار (D): غلط لأن `C(1,1)` تعطي `x₁+x₂ = 2` (`g = −1`، فهي `SV`) وليس `0`، بينما `D(0,0)` هي التي تقع خارج الهامش."
      }
    },
    {
      num: 18,
      type: "mcq",
      questionEn: "Solved Problem 4 (Slide 36): Two SVM models are trained on the same dataset: Model 1 has w₁ = (1, 1), b₁ = −2, and Model 2 has w₂ = (4, 4), b₂ = −8. How do their decision boundaries and margin widths compare, and which model is preferable?",
      options: {
        A: "Model 1 and Model 2 define completely different geometric lines; Model 2 is preferable because ||w₂|| = √32 is larger",
        B: "Both models define the exact same geometric decision boundary (x₁ + x₂ = 2), but Model 1 is the canonical form with M₁ = 2/√2 ≈ 1.414 versus Model 2's M₂ = 2/√32 ≈ 0.354 — so Model 1 has the wider margin and is preferable",
        C: "Both models have the exact same margin M = 1.414 because multiplying w and b by 4 never changes M = 2 / ||w||",
        D: "Model 2 has the wider margin M₂ ≈ 5.657 compared to Model 1's M₁ ≈ 1.414, so Model 2 generalizes better"
      },
      answer: "B",
      hintAr: {
        questionExplain: "السؤال يناقش المسألة المحلولة `4` (`Slide 36`): مقارنة نموذجي `SVM` لهما معاملات متناسبة (`Model 2 = 4 × Model 1`) من حيث خط القرار وعرض الهامش وأيهما أفضل.",
        conceptClue: "أولاً: قسّم معادلة `Model 2` (`4x₁ + 4x₂ − 8 = 0`) على `4`، هل هو نفس خط `Model 1` (`x₁ + x₂ − 2 = 0`)؟ ثانياً: احسب `||w₁|| = √(1²+1²) = √2` و `M₁ = 2/√2`، ثم `||w₂|| = √(4²+4²) = √32` و `M₂ = 2/√32`، وشوف مين هامشه أوسع!",
        watchOut: "فخ شهير! ضرب `(w, b)` في `4` لا يغيّر الخط الهندسي `wᵀx + b = 0`، لكنه يضرب `||w||` في `4` فيقسم الهامش المحسوب بالقانون `2/||w||` على `4`!"
      },
      whyEn: "Slide 36 (Solved Problem 4): Both models define the same decision boundary x₁ + x₂ = 2, but Model 1 has ||w₁|| = √2 ≈ 1.414 and M₁ = 2/√2 ≈ 1.414 (canonical form, wider margin, preferable), whereas Model 2 has ||w₂|| = √32 ≈ 5.657 and M₂ ≈ 0.354 (narrower margin, higher risk of overfitting).",
      explanationAr: {
        questionExplain: "السؤال يشرح مقارنة النموذجين في `Slide 36` والفرق بين تطابق الخط الهندسي واتساع الهامش القياسي.",
        summary: "النموذجان يحددان نفس خط القرار الهندسي `x₁ + x₂ = 2`، لكن `Model 1` هو الصورة القياسية (`Canonical form`) بهامش أوسع `M₁ ≈ 1.414` مقابل `M₂ ≈ 0.354` لـ `Model 2`، لذا فإن `Model 1` هو الأفضل.",
        details: [
          "حساب `Model 1`: `||w₁|| = √(1² + 1²) = √2 ≈ 1.414`، ومنها `M₁ = 2 / √2 = √2 ≈ 1.414`.",
          "حساب `Model 2`: `||w₂|| = √(4² + 4²) = √32 = 4√2 ≈ 5.657`، ومنها `M₂ = 2 / √32 ≈ 0.354`.",
          "الملاحظة المهمة في `Slide 36`: لأن `4(x₁ + x₂ − 2) = 0` تكافئ `x₁ + x₂ = 2`، فكلا النموذجين يرسم نفس خط القرار، لكن `Model 1` يمتلك أصغر `||w||` (الصيغة القياسية) بهامش أوسع أربع مرات، بينما `Model 2` لهامش أضيق وخطر `Overfitting` أعلى."
        ],
        whyOthersWrong: "• الاختيار (A): غلط لأن `4x₁ + 4x₂ − 8 = 0` و `x₁ + x₂ − 2 = 0` هما نفس الخط تماماً، والأفضل هو الأصغر في `||w||` لا الأكبر.\n• الاختيار (C): غلط لأن ضرب `w` في `4` يضرب `||w||` في `4` ويصغّر `M = 2/||w||` إلى الربع (`0.354`).\n• الاختيار (D): غلط لأنه خلط بين قيمة `||w₂|| ≈ 5.657` وبين عرض الهامش `M₂ ≈ 0.354`."
      }
    },
    {
      num: 19,
      type: "mcq",
      questionEn: "Lab Exercise 1 (Slide 62): Given a linear SVM with w = (2, 3) and b = −6, and candidate points A = (1, 2) [label +1], B = (3, 0) [label +1], C = (0, 0) [label −1], and D = (1, 1) [label −1], what is the margin width M and which point(s) are Support Vectors (satisfying wᵀx + b = ±1)?",
      options: {
        A: "M = 2/5 = 0.4; Support Vectors are A and B",
        B: "M = 2/13 ≈ 0.154; Support Vectors are C and D",
        C: "M = 2/√13 ≈ 0.555; Support Vectors are B and D",
        D: "M = 2/√13 ≈ 0.555; ONLY D = (1, 1) is a Support Vector (g(D) = −1), while g(A) = +2 (outside margin), g(B) = 0 (on boundary), and g(C) = −6 (outside margin)"
      },
      answer: "D",
      hintAr: {
        questionExplain: "السؤال يحل التمرين العملي الأول في `Slide 62`: حساب الهامش `M` وفحص النقاط الأربع `A, B, C, D` لـ `SVM` معاملاته `w = (2, 3)` و `b = −6`.",
        conceptClue: "أولاً: احسب `||w|| = √(2² + 3²) = √13` ثم `M = 2 / √13`. ثانياً: عوّض بكل نقطة في `g(x) = 2x₁ + 3x₂ − 6` وابحث عن النقطة (أو النقاط) التي تعطي بالضبط `+1` أو `−1`!",
        watchOut: "احذر من النقطة `B = (3, 0)`: ناتجها `2(3) + 3(0) − 6 = 0` — يعني تقع على «حد القرار» (`g = 0`) وليست على «حد الهامش» (`±1`)!"
      },
      whyEn: "Slide 62 (Exercise 1): ||w|| = √(2²+3²) = √13 ≈ 3.6056, so M = 2/√13 ≈ 0.5547; checking g(x) = 2x₁+3x₂−6 gives g(A)=+2, g(B)=0, g(C)=−6, and g(D)=−1 — thus only D=(1,1) lies on the canonical ±1 margin boundaries.",
      explanationAr: {
        questionExplain: "السؤال يقدّم الحل الكامل للتمرين الأول (`Lab / Exercise 1`, `Slide 62`).",
        summary: "عرض الهامش هو `M = 2 / √13 ≈ 0.555`، والنقطة الوحيدة التي تحقق شرط متجه الدعم القياسي (`wᵀx + b = ±1`) هي `D = (1, 1)` لأن `g(D) = −1`.",
        details: [
          "حساب المعيار والهامش: `||w|| = √(2² + 3²) = √(4 + 9) = √13 ≈ 3.6056`، ومنها `M = 2 / √13 ≈ 0.5547 ≈ 0.555`.",
          "فحص النقطة `A(1, 2)`: `g(A) = 2(1) + 3(2) − 6 = +2 > +1` (مصنّفة صح ولكن خارج الهامش ← ليست `SV`).",
          "فحص النقطة `B(3, 0)`: `g(B) = 2(3) + 3(0) − 6 = 0` (تقع على حد القرار نفسه لا على `±1` ← ليست `SV` في الصيغة القياسية).",
          "فحص `C(0, 0)` و `D(1, 1)`: نجد `g(C) = 0 + 0 − 6 = −6 < −1` (خارج الهامش)، بينما `g(D) = 2(1) + 3(1) − 6 = −1` (تقع بالضبط على حد الهامش `−1` ← `Support Vector`)."
        ],
        whyOthersWrong: "• الاختيار (A): غلط لأنه جمع `2 + 3 = 5` بدلاً من `√13`، و `A` و `B` لا تحققان `±1`.\n• الاختيار (B): غلط لأنه نسي الجذر التربيعي في `√13`، و `C` تعطي `−6` لا `−1`.\n• الاختيار (C): غلط لأن `B(3,0)` تعطي `0` (على حد القرار) وليس `+1`."
      }
    },
    {
      num: 20,
      type: "mcq",
      questionEn: "Why does Hard-Margin SVM fail on many real-world datasets (especially images), and how does Soft-Margin SVM solve this limitation (Slide 37)?",
      options: {
        A: "Hard-Margin SVM fails because it runs too slowly on 2D data; Soft-Margin SVM fixes it by removing all features except one",
        B: "Hard-Margin SVM fails because it allows too many misclassifications; Soft-Margin SVM fixes it by enforcing zero training errors strictly",
        C: "Real-world data often contain noise, outliers, and overlapping classes, whereas Hard-Margin SVM strictly requires zero training errors (even one outlier can make the optimization infeasible); Soft-Margin SVM allows some training points to lie inside the margin or be misclassified",
        D: "Hard-Margin SVM fails only when classes are balanced; Soft-Margin SVM fixes it by deleting every outlier before training starts"
      },
      answer: "C",
      hintAr: {
        questionExplain: "السؤال يستعرض سبب فشل `Hard-Margin SVM` في البيانات الواقعية وكيف عالجه `Soft-Margin SVM` كما في `Slide 37`.",
        conceptClue: "افتكر العوامل الثلاثة في البيانات الواقعية (`Slide 37`): `Noise` و `Outliers` و `Overlapping classes`. بما إن `Hard-Margin` بيشترط «صفر أخطاء تدريب»، هيحصل إيه لو فيه `Outlier` واحد فقط؟ وإيه الحل المرن في `Soft-Margin`؟",
        watchOut: "لا تخلط بين `Hard-Margin` و `Soft-Margin`! الصارم (`Hard`) يشترط صفر أخطاء وقد يصبح مستحيل الحل (`Infeasible`) بسبب `Outlier` واحد، والمرن (`Soft`) يسمح بانتهاك الهامش أو بعض الأخطاء."
      },
      whyEn: "Slide 37: Real-world data contain noise, outliers, and overlapping classes; Hard-Margin SVM requires zero training errors so even one outlier makes optimization infeasible; Soft-Margin SVM allows some points inside the margin or misclassified.",
      explanationAr: {
        questionExplain: "السؤال يغطي الانتقال من `Hard-Margin SVM` إلى `Soft-Margin SVM` في `Slide 37`.",
        summary: "البيانات الواقعية (وخاصة الصور) تحتوي على ضوضاء (`Noise`) وقيم شاذة (`Outliers`) وفئات متداخلة (`Overlapping classes`)، ويفشل `Hard-Margin SVM` لأنه يشترط صفر أخطاء تدريب (فقد يجعل `Outlier` واحد المسألة غير قابلة للحل `Infeasible`)؛ ويحل `Soft-Margin SVM` ذلك بالسماح لبعض النقاط بالدخول داخل الهامش أو التصنيف الخاطئ.",
        details: [
          "مصادر عدم القابلية للفصل الخطي (`Slide 37`): (1) `Noise` أخطاء عشوائية في القياسات، (2) `Outliers` عينات شاذة لا تتبع النمط، (3) `Overlapping classes` تداخل بعض عينات الفئتين.",
          "هشاشة `Hard-Margin SVM`: لأنه يفرض `yᵢ(wᵀxᵢ + b) ≥ 1` على كل نقطة دون استثناء، يكفي وجود نقطة شاذة واحدة في الجانب الخاطئ لجعل مسألة التحسين مستحيلة الحل (`Infeasible`).",
          "حل `Soft-Margin SVM`: يخفف القيود ويسمح ببعض النقاط داخل شريط الهامش أو حتى على الجانب الخطأ مقابل عقوبة مضبوطة، كما يظهر في المقارنة المصورة في `Slide 37`."
        ],
        whyOthersWrong: "• الاختيار (A): غلط لأن مشكلة `Hard-Margin` ليست السرعة بل استحالة الحل مع البيانات غير القابلة للفصل، و `Soft-Margin` لا يحذف الخصائص.\n• الاختيار (B): غلط لأنه عكس تماماً صرامة `Hard-Margin` ومرونة `Soft-Margin`.\n• الاختيار (D): غلط لأن المشكلة ليست توازن الفئات، و `Soft-Margin` يتعامل مع الشواذ رياضياً عبر متغيرات التراخي لا بحذفها يدوياً."
      }
    },
    {
      num: 21,
      type: "mcq",
      questionEn: "In Soft-Margin SVM with slack variables ξᵢ ≥ 0, relaxed constraint yᵢ(wᵀxᵢ + b) ≥ 1 − ξᵢ, and objective Minimize ½||w||² + C Σξᵢ (Slide 38), what do the three regimes (ξᵢ = 0), (0 < ξᵢ < 1), and (ξᵢ ≥ 1) mean respectively?",
      options: {
        A: "ξᵢ = 0: misclassified; 0 < ξᵢ < 1: outside margin; ξᵢ ≥ 1: support vector on boundary",
        B: "ξᵢ = 0: correctly classified and outside (or on) the margin; 0 < ξᵢ < 1: inside the margin band but STILL correctly classified; ξᵢ ≥ 1: misclassified",
        C: "ξᵢ = 0: on the decision boundary; 0 < ξᵢ < 1: misclassified; ξᵢ ≥ 1: correctly classified outside the margin",
        D: "ξᵢ = 0: outlier deleted; 0 < ξᵢ < 1: negative class only; ξᵢ ≥ 1: positive class only"
      },
      answer: "B",
      hintAr: {
        questionExplain: "السؤال بيختبر تفسيرك للحالات الثلاث لمتغير التراخي (`Slack variable ξᵢ ≥ 0`) في قيد `Soft-Margin SVM`: `yᵢ(wᵀxᵢ + b) ≥ 1 − ξᵢ` (`Slide 38`).",
        conceptClue: "جرّب تعوّض بقيم `ξᵢ` في الطرف الأيمن `1 − ξᵢ`: (1) لما `ξᵢ = 0` بيبقى `yᵢ g(xᵢ) ≥ 1` (يعني زي الـ `Hard-Margin` تماماً!)، (2) لما `0 < ξᵢ < 1` بيبقى `1 − ξᵢ` رقم «موجب» بين `0` و `1` (يعني نفس الإشارة بس جوه شريط الهامش!)، (3) لما `ξᵢ ≥ 1` بيبقى `1 − ξᵢ ≤ 0`!",
        watchOut: "أكبر فخ في الامتحانات هنا هو الحالة الوسطى `0 < ξᵢ < 1`: النقطة هنا انتهكت شريط الهامش لكنها ما زالت في الجانب «الصحيح» من حد القرار — وليست `Misclassified`!"
      },
      whyEn: "Slide 38: Under yᵢ(wᵀxᵢ + b) ≥ 1 − ξᵢ (ξᵢ ≥ 0): ξᵢ = 0 means correctly classified outside the margin; 0 < ξᵢ < 1 means inside the margin but still correctly classified; ξᵢ ≥ 1 means misclassified.",
      explanationAr: {
        questionExplain: "السؤال يشرح المعنى الهندسي لكل نطاق من قيم متغير التراخي `ξᵢ` في `Soft-Margin SVM` (`Slide 38`).",
        summary: "عند `ξᵢ = 0` تكون العينة مصنّفة صح وخارج الهامش، وعند `0 < ξᵢ < 1` تكون داخل شريط الهامش لكنها «مصنّفة صح»، وعند `ξᵢ ≥ 1` تكون العينة مصنّفة خطأ (`Misclassified`).",
        details: [
          "الحالة `ξᵢ = 0`: القيد يصبح `yᵢ(wᵀxᵢ + b) ≥ 1`، أي لا يوجد انتهاك للهامش والنقطة مصنّفة صح وخارج (أو على) الهامش.",
          "الحالة `0 < ξᵢ < 1`: القيد يعطي `0 < yᵢ(wᵀxᵢ + b) < 1`؛ لأن الإشارة ما زالت موجبة (`yᵢ` و `g(xᵢ)` لهما نفس الإشارة) فالعينة مصنّفة صح، لكنها دخلت داخل شريط الهامش.",
          "الحالة `ξᵢ ≥ 1`: يصبح `yᵢ(wᵀxᵢ + b) ≤ 0`، أي أن العينة عبرت حد القرار (أو وقعت عليه عند `ξᵢ = 1`) وبالتالي فهي مصنّفة خطأ (`Misclassified`).",
          "دالة الهدف (`Slide 38`): `Minimize ½||w||² + C Σᵢ₌₁ⁿ ξᵢ` حيث يوازن المعامل `C` بين توسيع الهامش وتقليل مجموع أخطاء/انتهاكات التدريب."
        ],
        whyOthersWrong: "• الاختيار (A): غلط لأنه عكس معاني الحالات الثلاث تماماً.\n• الاختيار (C): غلط لأن `0 < ξᵢ < 1` ما زالت مصنّفة صح وليست خطأ، و `ξᵢ ≥ 1` هي المصنّفة خطأ لا خارج الهامش.\n• الاختيار (D): غلط لأن `ξᵢ` يقيس مدى انتهاك الهامش لكل فئة (`+1` أو `−1`) على حد سواء ولا يحذف النقاط."
      }
    },
    {
      num: 22,
      type: "mcq",
      questionEn: "In Soft-Margin SVM, how is the regularization parameter C determined, and how do Large C vs. Small C compare in terms of misclassification penalty, margin width, outlier sensitivity, generalization, and the teacher analogy (Slides 38–39 & 62)?",
      options: {
        A: "C is a user-chosen hyperparameter (not learned); Large C applies high penalty, tries to classify all training points, gives a narrow margin (risk of overfitting, sensitive to outliers, fewer SVs — 'strict teacher'); Small C applies low penalty, allows more errors, gives a wide margin (better generalization, robust to outliers, more SVs — 'lenient teacher')",
        B: "C is automatically learned inside the weight vector w; Large C gives a wide margin with strong regularization and robustness to outliers, while Small C causes severe overfitting",
        C: "C is a user-chosen hyperparameter; Large C ignores all misclassifications and maximizes margin width to infinity, while Small C acts like Hard-Margin SVM",
        D: "C is only used in Hard-Margin SVM; Large C and Small C always produce the exact same margin width and number of support vectors"
      },
      answer: "A",
      hintAr: {
        questionExplain: "السؤال بيختبر فهمك الشامل لمعامل التنظيم `C` في `Slides 38–39` (وتمرين `Slide 62`): هل يتعلمه النموذج أم يختاره المستخدم؟ وما الفرق الكامل بين `Large C` و `Small C`؟",
        conceptClue: "ارجع لدالة الهدف `½||w||² + C Σξᵢ`: لما `C` يكون ضخم، كل خطأ `ξᵢ` بيدفع ثمن غالي جداً! افتكر تشبيه المدرس في `Slide 39`: `Large C` زي «المدرس الصارم» (`Strict teacher`) اللي بيعاقب على كل غلطة، و `Small C` زي «المدرس المتسامح» (`Lenient teacher`) اللي يهمه الفهم العام!",
        watchOut: "فخ كلاسيكي جداً: في `SVM` قيمة `C` هي عكس معامل التنظيم `λ` في `L2`! فـ `Small C` = تنظيم أقوى (`Stronger regularization`) وهامش أوسع، بينما `Large C` = تنظيم أضعف وهامش أضيق وخطر `Overfitting`!"
      },
      whyEn: "Slides 38–39: C is a user-chosen hyperparameter (not learned); Large C = high misclassification penalty, narrow margin, sensitive to outliers, overfitting risk ('strict teacher'); Small C = low penalty, allows more errors, wide margin, robust to outliers, better generalization ('lenient teacher').",
      explanationAr: {
        questionExplain: "السؤال يغطي جدول المقارنة وتشبيه المدرس الخاص بالمعامل `C` في `Slides 38–39` وأثره على عدد متجهات الدعم (`Slide 62`).",
        summary: "`C` معامل فائق يختاره المستخدم (`Hyperparameter` ولا تتعلمه الخوارزمية)؛ فـ `Large C` يفرض عقوبة عالية ويعطي هامشاً ضيقاً وحساساً للشواذ مع خطر `Overfitting` (المدرس الصارم)، بينما `Small C` يفرض عقوبة منخفضة ويعطي هامشاً واسعاً ومقاوماً للشواذ وتعميماً أفضل (المدرس المتسامح).",
        details: [
          "طبيعة `C` (`Slides 38–39`): `C` هو `Hyperparameter` يحدده المستخدم (أو يضبطه بـ `GridSearchCV`) ولا تتعلمه خوارزمية التدريب مباشرة.",
          "تأثير `Large C`: عقوبة مرتفعة جداً على `Σξᵢ` ← يحاول النموذج تصنيف كل نقاط التدريب صح ← هامش ضيق ← حساس لـ `Outliers` وخطر `Overfitting` (وعدد أقل من `Support Vectors` لأن الشريط ضيق).",
          "تأثير `Small C`: عقوبة منخفضة ← يسمح بمزيد من الانتهاكات والأخطاء لتعظيم `M` ← هامش واسع (`Stronger regularization`) ← مقاوم لـ `Outliers` وتعميم أفضل (وعدد أكبر من `Support Vectors` لأن الشريط أوسع، وهو محور `Exercise 2` في `Slide 62`).",
          "تشبيه `Slide 39`: `Large C` كالمدرس الصارم الذي يدفع الطالب لحفظ الضوضاء، و `Small C` كالمدرس المتسامح الذي يركز على الفهم العام."
        ],
        whyOthersWrong: "• الاختيار (B): غلط لأن `C` معامل فائق يختاره المستخدم لا تتعلمه الخوارزمية، كما عكس تماماً تأثير `Large C` و `Small C`.\n• الاختيار (C): غلط لأن `Large C` يقترب من سلوك `Hard-Margin` (لا يتجاهل الأخطاء)، بينما `Small C` هو الذي يوسّع الهامش.\n• الاختيار (D): غلط لأن `C` يخص `Soft-Margin SVM` ويغيّر بوضوح عرض الهامش وعدد الـ `Support Vectors`."
      }
    },
    {
      num: 23,
      type: "mcq",
      questionEn: "Solved Problem 5 (Slide 40): In a binary classification dataset containing one isolated outlier (a red point sitting inside the middle of the blue class), how does the SVM decision boundary behave for C = 1000 vs. C = 0.01, and which setting is preferable?",
      options: {
        A: "With C = 1000, the SVM ignores the red outlier and draws a wide straight line; with C = 0.01, it wraps tightly around the red outlier",
        B: "Both C = 1000 and C = 0.01 fail completely and refuse to output any decision boundary because of the single outlier",
        C: "With C = 1000, the SVM achieves better generalization by memorizing the outlier; therefore C = 1000 is always preferable on noisy datasets",
        D: "With C = 1000 (Large), the SVM heavily penalizes misclassifying the outlier and bends the boundary into a complex narrow-margin shape (overfitting); with C = 0.01 (Small), it treats the outlier as noise and keeps a simple, wide, smooth margin (better generalization) — so Small C is preferable"
      },
      answer: "D",
      hintAr: {
        questionExplain: "السؤال يتناول المسألة المحلولة `5` (`Slide 40`): سيناريو وجود نقطة شاذة واحدة (`Red point` وسط فئة `Blue`) ومقارنة سلوك حد القرار عند `C = 1000` مقابل `C = 0.01`.",
        conceptClue: "قارن الرقمين: `C = 1000` قيمة كبيرة جداً (تضغط على النموذج ألا يخطئ حتى في النقطة الشاذة فيلتف الحد حولها!)، بينما `C = 0.01` قيمة صغيرة جداً (تتقبل خطأ النقطة الشاذة لتحافظ على هامش واسع وسلس للأغلبية). أيهما أفضل مع وجود ضوضاء/شواذ؟",
        watchOut: "تذكّر أن النقطة الشاذة وسط الفئة الأخرى ليست نمطاً حقيقياً يجب حفظه — الانحناء حولها يسبب `Overfitting` ويضعف التعميم!"
      },
      whyEn: "Slide 40 (Solved Problem 5): C = 1000 heavily penalizes the outlier and bends the boundary into a complex narrow-margin shape (overfitting); C = 0.01 treats the outlier as noise and keeps a wide smooth margin (better generalization), making small C preferable with noise/outliers.",
      explanationAr: {
        questionExplain: "السؤال يطبق عملياً أثر `C` على وجود قيمة شاذة (`Solved Problem 5`, `Slide 40`).",
        summary: "عند `C = 1000` يفرض النموذج عقوبة قاسية على خطأ النقطة الشاذة فيلوي حد القرار حولها بهامش ضيق (`Overfitting`)، أما عند `C = 0.01` فيعتبرها ضوضاء ويحافظ على حد بسيط وهامش واسع وسلس لتعميم أفضل؛ لذا يُفضّل `Small C` مع البيانات ذات الضوضاء أو الشواذ.",
        details: [
          "الحالة `1` (`C = 1000` كبير): العقوبة القاسية تدفع الـ `SVM` لثني الحد (`Bend the boundary`) لمحاولة تصنيف النقطة الحمراء الشاذة بشكل صحيح ← النتيجة: حد معقد وهامش ضيق (`Overfitting`).",
          "الحالة `2` (`C = 0.01` صغير): يتعامل النموذج مع النقطة الشاذة كضوضاء ويقبل تصنيفها خطأً ليركز على الأغلبية ← النتيجة: حد خطي بسيط بهامش واسع (`Generalizes better`).",
          "الخلاصة (`Slide 40`): عند وجود `Noise` أو `Outliers` في البيانات يكون اختيار `C` صغير هو الأفضل."
        ],
        whyOthersWrong: "• الاختيار (A): غلط لأنه عكس تماماً سلوك `C = 1000` و `C = 0.01`.\n• الاختيار (B): غلط لأن `Soft-Margin SVM` ينتج حلاً بالفعل في كلتا الحالتين (فقط `Hard-Margin` هو الذي يصبح غير قابل للحل).\n• الاختيار (C): غلط لأن حفظ النقطة الشاذة هو تعريف الـ `Overfitting` ويضر بالتعميم."
      }
    },
    {
      num: 24,
      type: "mcq",
      questionEn: "Solved Problem 6 (Slides 41–43): Why do we need the Kernel Trick for inherently non-linear data (such as concentric circles or 1D points x₁ = −1 [Class B], x₂ = 0 [Class A], x₃ = 1 [Class B]), and what happens when we apply the 1D-to-2D transformation φ(x) = (x, x²)?",
      options: {
        A: "Soft-Margin SVM alone separates the 1D points −1, 0, 1 perfectly with a single threshold; φ(x) = (x, x²) maps all three points to (0, 0)",
        B: "No straight line (or single 1D threshold) can separate the classes in the original space; mapping via φ(x) = (x, x²) produces (−1, 1) and (1, 1) at height y = 1 (Class B) and (0, 0) at height y = 0 (Class A), making them linearly separable in 2D by the horizontal line y = 0.5",
        C: "Mapping via φ(x) = (x, x²) projects 2D data down to 1D so that Class A moves to y = +1 and Class B moves to y = −1",
        D: "The transformation φ(x) = (x, x²) maps −1 → (−1, −1), 0 → (0, 0), and 1 → (1, 1), which remain collinear and still cannot be linearly separated"
      },
      answer: "B",
      hintAr: {
        questionExplain: "السؤال يشرح الدافع وراء `Kernel Trick` (`Slides 41–42`) ويحل المسألة المحلولة `6` (`Slide 43`): تحويل `3` نقاط غير قابلة للفصل الخطي في `1D` إلى `2D` باستخدام `φ(x) = (x, x²)`.",
        conceptClue: "احسب إحداثيات `(x, x²)` لكل من `−1` و `0` و `1`: تذكّر أن مربع السالب «موجب» (`(−1)² = +1`)! دلوقتي نقطتا `Class B` عند ارتفاع `y = 1` ونقطة `Class A` عند ارتفاع `y = 0` — إيه الخط الأفقي اللي بيفصل بينهم في `2D`؟",
        watchOut: "فخ رياضي بسيط: `(−1)² = +1` وليس `−1`! بفضل التربيع تترفع النقطتان `−1` و `1` معاً لأعلى عند `y = 1` فتنفصلان بخط أفقي عن `(0, 0)`!"
      },
      whyEn: "Slides 41–43 (Solved Problem 6): Inherently non-linear data cannot be separated by any straight line/soft-margin line in original space; φ(x) = (x, x²) maps −1→(−1,1), 0→(0,0), 1→(1,1), so the horizontal line y = 0.5 linearly separates Class A (below) from Class B (above).",
      explanationAr: {
        questionExplain: "السؤال يغطي فكرة رفع الأبعاد (`Slides 41–42`) والحل العددي للمسألة المحلولة `6` (`Slide 43`).",
        summary: "لا يمكن لأي حد خطي (أو عتبة واحدة في `1D`) فصل البيانات غير الخطية بطبيعتها؛ لكن التحويل `φ(x) = (x, x²)` ينقل النقاط إلى `(−1, 1)` و `(1, 1)` عند ارتفاع `1` (`Class B`) و `(0, 0)` عند ارتفاع `0` (`Class A`)، فتُفصل خطياً في `2D` بالخط الأفقي `y = 0.5`.",
        details: [
          "مشكلة البيانات غير الخطية (`Slides 41–42`): مثل دائرة نقاط حمراء داخل حلقة زرقاء في `2D`، أو في `1D` وجود `Class A` (`x = 0`) محصورة بين نقطتي `Class B` (`x = −1` و `x = 1`) حيث يستحيل الفصل بنقطة عتبة واحدة.",
          "الخطوة `1` في `Slide 43`: تطبيق `φ(x) = (x, x²)` يعطي: `−1 → (−1, 1)` (`B`)، و `0 → (0, 0)` (`A`)، و `1 → (1, 1)` (`B`).",
          "الخطوة `2` و `3`: أصبحت نقطتا `Class B` على ارتفاع `y = 1` ونقطة `Class A` على ارتفاع `y = 0`، فيفصلهما الخط المستقيم الأفقي `y = 0.5` (`Class A` أسفله و `Class B` أعلاه) — وهذا هو جوهر تحويل الأبعاد قبل `Kernel Trick`."
        ],
        whyOthersWrong: "• الاختيار (A): غلط لأن `Soft-Margin` خطي لا يفصل نقطتين على طرفي نقطة ثالثة دون خطأ، والتربيع لا يحوّل النقاط لـ `(0, 0)`.\n• الاختيار (C): غلط لأن التحويل «يرفع» الأبعاد من `1D` إلى `2D` لا يخفضها، والمربع دائماً غير سالب.\n• الاختيار (D): غلط حسابياً لأن `(−1)² = +1` وليس `−1`، فتصبح النقاط قابلة للفصل خطياً."
      }
    },
    {
      num: 25,
      type: "mcq",
      questionEn: "What is the core mathematical insight behind the 'Kernel Trick' in Support Vector Machines (Slides 44–45)?",
      options: {
        A: "SVM requires explicitly computing and storing the full infinite-dimensional feature vector φ(x) for every training point before running gradient descent",
        B: "The Kernel Trick discards dot products completely and replaces SVM with K-Nearest Neighbors in the original space",
        C: "Because data points appear in the SVM optimization problem ONLY as dot products xᵢᵀxⱼ, a Kernel Function K(xᵢ, xⱼ) = φ(xᵢ)ᵀφ(xⱼ) computes the dot product in the higher-dimensional (even infinite-dimensional) space directly without ever explicitly computing φ(x) or visiting that space",
        D: "The Kernel Trick linearly compresses high-dimensional images into 1D scalars so that all classes collapse onto a single line"
      },
      answer: "C",
      hintAr: {
        questionExplain: "السؤال يستخلص الفكرة الرياضية العبقرية وراء «خدعة النواة» (`Kernel Trick`) في `Slides 44–45`.",
        conceptClue: "اسأل نفسك: كيف تظهر نقاط البيانات داخل معادلة التحسين بتاعة `SVM`؟ تظهر فقط على شكل «ضرب نقطي» (`Dot products: xᵢᵀxⱼ`)! فبدل ما نحسب التحويل المكلف أو اللانهائي الأبعاد `φ(x)` بشكل صريح، نستخدم دالة `K(xᵢ, xⱼ)` تحسب إيه مباشرة؟",
        watchOut: "كلمة السر في «الخدعة» (`Trick`) هي أننا **لا نحسب** `φ(x)` بشكل صريح (`Without explicitly computing φ(x) or visiting that space`)!"
      },
      whyEn: "Slides 44–45: In SVM optimization, points appear only as dot products xᵢᵀxⱼ; a kernel function K(xᵢ, xⱼ) = φ(xᵢ)ᵀφ(xⱼ) computes the dot product in the higher-dimensional (even infinite-dimensional) space without explicitly computing φ(x) or visiting that space.",
      explanationAr: {
        questionExplain: "السؤال يشرح الآلية الرياضية التي تجعل الـ `Kernel Trick` (`Slides 44–45`) عملياً وسريعاً حتى للأبعاد اللانهائية.",
        summary: "لأن نقاط البيانات تظهر في مسألة تحسين `SVM` فقط على هيئة ضرب نقطي `xᵢᵀxⱼ`، فإن دالة النواة `K(xᵢ, xⱼ) = φ(xᵢ)ᵀφ(xⱼ)` تحسب الضرب النقطي في الفضاء عالي الأبعاد (بل وحتى لانهائي الأبعاد) مباشرةً «دون» حساب التحويل `φ(x)` صراحةً أو الانتقال فعلياً لذلك الفضاء.",
        details: [
          "شكل البيانات في `SVM` (`Slide 44`): لا تحتاج خوارزمية تحسين `SVM` إلى الإحداثيات الفردية في الفضاء الجديد، بل فقط إلى نواتج الضرب النقطي بين أزواج النقاط `xᵢᵀxⱼ`.",
          "لماذا نحتاج «الخدعة»؟ حساب `φ(x)` صراحةً قد يكون باهظ التكلفة حسابياً أو مستحيلاً تماماً حين يكون الفضاء المستهدف لانهائي الأبعاد (كما في نواة `RBF`).",
          "دالة النواة (`Kernel Function`): تحسب `K(xᵢ, xⱼ) = φ(xᵢ)ᵀφ(xⱼ)` بعملية بسيطة مباشرة على المدخلات الأصلية `xᵢ, xⱼ`، فتعطي تأثير مستوى فصل خطي (`Decision surface` كما في `Slide 45`) في الفضاء الأعلى وتظهر كحد غير خطي في الفضاء الأصلي."
        ],
        whyOthersWrong: "• الاختيار (A): غلط لأنه يناقض تماماً فكرة الـ `Kernel Trick` — فنحن نتجنب الحساب الصريح لـ `φ(x)` (ولا يمكن أصلاً تخزين متجه لانهائي الأبعاد!).\n• الاختيار (B): غلط لأن `Kernel Trick` يبني عمله بالكامل على استبدال الضرب النقطي بدالة النواة داخل `SVM` لا استبداله بـ `KNN`.\n• الاختيار (D): غلط لأن النواة ترفع التمثيل ضمنياً لفضاء «أعلى» أبعاداً لسهولة الفصل لا تضغطه لـ `1D`."
      }
    },
    {
      num: 26,
      type: "mcq",
      questionEn: "Which option correctly matches the four standard SVM kernel functions with their mathematical formulas and use cases, AND states why the RBF kernel is the most popular default choice (Slide 46)?",
      options: {
        A: "Linear: xᵢᵀxⱼ (linearly separable); Polynomial: (xᵢᵀxⱼ + c)^d (curved boundaries, image processing); RBF/Gaussian: exp(−γ||xᵢ − xⱼ||²) (default choice, highly non-linear); Sigmoid: tanh(αxᵢᵀxⱼ + c) (neural network-like); RBF is most popular because it can approximate any continuous function and works well without prior knowledge of the data distribution",
        B: "Linear: exp(−γ||xᵢ − xⱼ||²); Polynomial: tanh(αxᵢᵀxⱼ + c); RBF: xᵢᵀxⱼ; Sigmoid: (xᵢᵀxⱼ + c)^d; Linear is most popular because it solves any non-linear dataset",
        C: "Linear: xᵢᵀxⱼ; Polynomial: exp(−d||xᵢ − xⱼ||²); RBF: (xᵢᵀxⱼ + γ)^2; Sigmoid: 1 / (1 + xᵢᵀxⱼ); Sigmoid is the default choice for all highly non-linear image datasets",
        D: "Linear: xᵢᵀxⱼ + b; Polynomial: (xᵢ − xⱼ)^d; RBF: exp(+γ||xᵢ − xⱼ||²); Sigmoid: sin(αxᵢᵀxⱼ); RBF is most popular because it has zero hyperparameters to tune"
      },
      answer: "A",
      hintAr: {
        questionExplain: "السؤال يراجع جدول أنواع النوى الأربعة (`Types of Kernels`) في `Slide 46`: صيغة كل نواة، استخدامها، وسبب كون `RBF` الخيار الأشهر والأفتراضي.",
        conceptClue: "طابق كل اسم مع دالته الرياضية: `Linear` ضرب نقطي مباشر `xᵢᵀxⱼ`، `Polynomial` قوس مرفوع لأس `d`، `RBF (Gaussian)` دالة أسية سالبة `exp(−γ ||xᵢ − xⱼ||²)`، و `Sigmoid` فيها `tanh`. وتذكّر ملاحظة أسفل `Slide 46` حول ميزة `RBF`!",
        watchOut: "فخ الإشارة في `RBF`: الأس «سالب» (`−γ ||xᵢ − xⱼ||²`) وليس موجباً (`+γ`)، وإلا لانفجر التشابه إلى ما لا نهاية مع البُعد بدلاً من الاقتراب من الصفر!"
      },
      whyEn: "Slide 46: Linear = xᵢᵀxⱼ (linearly separable); Polynomial = (xᵢᵀxⱼ + c)^d (curved boundaries, image processing); RBF = exp(−γ||xᵢ − xⱼ||²) (default, highly non-linear); Sigmoid = tanh(αxᵢᵀxⱼ + c) (neural network-like); RBF is most popular because it approximates any continuous function and works well without prior knowledge of data distribution.",
      explanationAr: {
        questionExplain: "السؤال يختبر حفظك وفهمك لجدول `Types of Kernels` بالكامل في `Slide 46`.",
        summary: "النوى الأربع هي: `Linear` (`xᵢᵀxⱼ`) للبيانات القابلة للفصل الخطي، و `Polynomial` (`(xᵢᵀxⱼ + c)^d`) للحدود المنحنية ومعالجة الصور، و `RBF` (`exp(−γ||xᵢ − xⱼ||²)`) كخيار افتراضي للبيانات شديدة اللاخطية، و `Sigmoid` (`tanh(αxᵢᵀxⱼ + c)`) لسلوك شبيه بالشبكات العصبية؛ و `RBF` هي الأشهر لأنها تقرّب أي دالة متصلة وتعمل جيداً بدون معرفة مسبقة بتوزيع البيانات.",
        details: [
          "نواة `Linear`: `K(xᵢ, xⱼ) = xᵢᵀxⱼ` — مناسبة للبيانات القابلة للفصل الخطي.",
          "نواة `Polynomial`: `K(xᵢ, xⱼ) = (xᵢᵀxⱼ + c)^d` — مناسبة للحدود المنحنية (`Curved boundaries`) ومعالجة الصور (`Image processing`).",
          "نواة `RBF (Gaussian)`: `K(xᵢ, xⱼ) = exp(−γ ||xᵢ − xⱼ||²)` — الخيار الافتراضي (`Default choice`) للبيانات شديدة اللاخطية، وتعمل كأنها خريطة إلى فضاء لانهائي الأبعاد.",
          "نواة `Sigmoid`: `K(xᵢ, xⱼ) = tanh(α xᵢᵀxⱼ + c)` — تعطي سلوكاً شبيهاً بالشبكات العصبية (`Neural network-like behavior`)."
        ],
        whyOthersWrong: "• الاختيار (B): غلط لأنه خلط جميع المعادلات بين النوى الأربع.\n• الاختيار (C): غلط في صيغ `Polynomial` و `RBF` و `Sigmoid`، والخيار الافتراضي هو `RBF` لا `Sigmoid`.\n• الاختيار (D): غلط لأن أس `RBF` سالب (`−γ`) لا موجب، و `Sigmoid` يستخدم `tanh` لا `sin`، و `RBF` لها معامل فائق مهم هو `γ` (مع `C`)."
      }
    },
    {
      num: 27,
      type: "mcq",
      questionEn: "In the RBF (Gaussian) kernel K(xᵢ, xⱼ) = exp(−γ ||xᵢ − xⱼ||²), what does the parameter γ (gamma) control, how do Large γ vs. Small γ behave, and how is the kernel value interpreted as similarity (Slide 47)?",
      options: {
        A: "Large γ gives each point a LARGE radius of influence (smooth, almost linear boundary → underfitting); Small γ gives a SMALL radius (complex boundary → overfitting); close points give K ≈ 0",
        B: "γ controls only the bias shift b; RBF kernel values range from −∞ to +∞ where negative values mean high similarity",
        C: "Large γ and Small γ produce identical boundaries because exp(−γ||Δ||²) is independent of γ; far points always produce K = 1",
        D: "γ controls the radius of influence of a single training example: Large γ → small radius, complex boundary closely following data (risk of overfitting); Small γ → large radius, smooth almost-linear boundary (risk of underfitting); K measures similarity: close points → K ≈ 1, far points → K ≈ 0"
      },
      answer: "D",
      hintAr: {
        questionExplain: "السؤال يختبر جدول مقارنة `Large Gamma` مقابل `Small Gamma` وتفسير التشابه (`Similarity`) في نواة `RBF` (`Slide 47`).",
        conceptClue: "انظر لصيغة `exp(−γ ||xᵢ − xⱼ||²)`: لما `γ` تكون ضخمة، حتى مسافة صغيرة جداً بتخلّي الأس سالب كبير فيموت التأثير بسرعة ← إذن نصف قطر التأثير (`Radius of influence`) «صغير» والحد يلتف حوالين كل نقطة (`Complex / Overfitting`)! ولما المسافة `||xᵢ − xⱼ|| = 0` بيكون `e⁰ = 1`!",
        watchOut: "فخ عكسي مهم جداً: العلاقة بين `γ` ونصف قطر التأثير «عكسية»! `Large γ` = نصف قطر «صغير» (تعقيد و `Overfitting`)، و `Small γ` = نصف قطر «كبير» (حد أملس و `Underfitting`)!"
      },
      whyEn: "Slide 47: γ controls the radius of influence of a single training example — Large γ gives a small radius, complex boundary, and risk of overfitting; Small γ gives a large radius, smooth (almost linear) boundary, and risk of underfitting; K measures similarity (close → ≈ 1, far → ≈ 0).",
      explanationAr: {
        questionExplain: "السؤال يلخص كامل `Slide 47` حول معامل `γ (gamma)` في نواة `RBF` وتفسيرها كمقياس تشابه.",
        summary: "يتحكم `γ` في نصف قطر تأثير (`Radius of influence`) كل مثال تدريبي: `Large γ` يعطي نصف قطر صغيراً وحدّاً معقداً يلاحق البيانات (`Overfitting`)، و `Small γ` يعطي نصف قطر كبيراً وحدّاً أملساً شبه خطي (`Underfitting`)؛ وتقيس النواة التشابه بحيث تقترب من `1` للنقاط القريبة ومن `0` للبعيدة.",
        details: [
          "عند `Large Gamma`: نصف قطر التأثير صغير (`Small radius`) ← كل نقطة تؤثر فقط في جوارها الضيق ← حد قرار معقد ومتعرج ← خطر `Overfitting`.",
          "عند `Small Gamma`: نصف قطر التأثير كبير (`Large radius`) ← كل نقطة تؤثر في مساحة واسعة ← حد قرار أملس (`Smooth / almost linear`) ← خطر `Underfitting`.",
          "تفسير التشابه (`Similarity Interpretation`): عندما `xᵢ = xⱼ` تكون المسافة `0` فيكون `K = exp(0) = 1` (أقصى تشابه)، وكلما ابتعدت النقطتان زاد `||xᵢ − xⱼ||²` فاقترب `exp(−γ||Δ||²)` من `0` (تشابه منخفض)."
        ],
        whyOthersWrong: "• الاختيار (A): غلط لأنه عكس تماماً تأثير `Large γ` و `Small γ`، كما أن النقاط القريبة تعطي `K ≈ 1` لا `0`.\n• الاختيار (B): غلط لأن الدالة الأسية `exp(−…)` موجبة دائماً وتقع قيمتها في `(0, 1]` لا في `(−∞, +∞)`.\n• الاختيار (C): غلط لأن `γ` عامل حاسم في شكل الحد، والنقاط البعيدة تعطي `K ≈ 0` لا `1`."
      }
    },
    {
      num: 28,
      type: "mcq",
      questionEn: "Solved Problem 7 (Slide 48): Calculate the RBF kernel value K(x₁, x₂) between 2D points x₁ = (1, 2) and x₂ = (4, 6) with γ = 0.1, and state its similarity interpretation.",
      options: {
        A: "||x₁ − x₂||² = 5; K(x₁, x₂) = exp(−0.5) ≈ 0.6065 (high similarity)",
        B: "||x₁ − x₂||² = (−3)² + (−4)² = 25; K(x₁, x₂) = exp(−0.1 × 25) = exp(−2.5) ≈ 0.0821 (small value close to 0 → low similarity)",
        C: "||x₁ − x₂||² = 7; K(x₁, x₂) = exp(−0.7) ≈ 0.4966 (moderate similarity)",
        D: "||x₁ − x₂||² = 25; K(x₁, x₂) = exp(+2.5) ≈ 12.1825 (extremely high similarity)"
      },
      answer: "B",
      hintAr: {
        questionExplain: "السؤال هو تطبيق مباشر للمسألة المحلولة `7` (`Slide 48`): حساب قيمة نواة `RBF` بين `x₁ = (1, 2)` و `x₂ = (4, 6)` عند `γ = 0.1` وتفسير التشابه.",
        conceptClue: "الخطوة `1`: احسب «مربع» المسافة الإقليدية `||x₁ − x₂||² = (1 − 4)² + (2 − 6)² = (−3)² + (−4)²` (تذكّر: نحتاج المربع نفسه بدون جذر!). الخطوة `2`: اضرب في `−γ = −0.1` وخذ `exp(…)`.",
        watchOut: "فخ شائع جداً في مسائل `RBF`: المعادلة تستخدم «مربع» المسافة `||x₁ − x₂||²` (= `25`) وليس المسافة نفسها (`5`)! لو أخذت الجذر التربيعي بالخطأ هيطلعلك `exp(−0.5)` وده غلط!"
      },
      whyEn: "Slide 48 (Solved Problem 7): ||x₁ − x₂||² = (1−4)² + (2−6)² = 9 + 16 = 25 (distance = 5); K(x₁, x₂) = exp(−0.1 × 25) = exp(−2.5) ≈ 0.0821, which is close to 0 indicating low similarity.",
      explanationAr: {
        questionExplain: "السؤال يراجع الخطوات الحسابية والتفسير في المسألة المحلولة `7` (`Slide 48`).",
        summary: "مربع المسافة الإقليدية `||x₁ − x₂||² = 25`، وبالتالي `K(x₁, x₂) = exp(−0.1 × 25) = exp(−2.5) ≈ 0.0821`؛ وبما أن القيمة صغيرة وقريبة من `0` فالنقطتان متباعدتان نسبياً ولهما تشابه منخفض (`Low similarity`).",
        details: [
          "الخطوة `1` (مربع المسافة الإقليدية): `||x₁ − x₂||² = (1 − 4)² + (2 − 6)² = (−3)² + (−4)² = 9 + 16 = 25` (المسافة الإقليدية = `5`).",
          "الخطوة `2` (التعويض في صيغة `RBF`): `K(x₁, x₂) = exp(−γ ||x₁ − x₂||²) = exp(−0.1 × 25) = exp(−2.5)`.",
          "الخطوة `3` (القيمة العددية): `e^(−2.5) ≈ 0.082085 ≈ 0.0821`.",
          "التفسير (`Slide 48`): لأن النقطتين بعيدتان نسبياً (`distance = 5`)، فقيمة النواة قريبة من `0` مما يعني تشابهاً منخفضاً (`Low similarity`)."
        ],
        whyOthersWrong: "• الاختيار (A): غلط لأنه استخدم المسافة `5` بدلاً من مربع المسافة `25` في صيغة `RBF`.\n• الاختيار (C): غلط لأنه استخدم مسافة `Manhattan` (`|−3| + |−4| = 7`) بدلاً من مربع المسافة الإقليدية `25`.\n• الاختيار (D): غلط لأنه نسي الإشارة السالبة فحسب `exp(+2.5) ≈ 12.18` مع أن قيمة `RBF` لا تتجاوز `1` أبداً."
      }
    },
    {
      num: 29,
      type: "mcq",
      questionEn: "Lab Exercise 4 (Slide 63): Calculate the RBF kernel value K(x₁, x₂) between x₁ = (0, 0) and x₂ = (1, 1) with γ = 0.5.",
      options: {
        A: "K(x₁, x₂) = exp(−0.5) ≈ 0.6065",
        B: "K(x₁, x₂) = exp(−2) ≈ 0.1353",
        C: "||x₁ − x₂||² = (0 − 1)² + (0 − 1)² = 2, so K(x₁, x₂) = exp(−0.5 × 2) = exp(−1) ≈ 0.3679",
        D: "||x₁ − x₂||² = √2 ≈ 1.414, so K(x₁, x₂) = exp(−0.5 × √2) ≈ 0.4931"
      },
      answer: "C",
      hintAr: {
        questionExplain: "السؤال يحل التمرين الرابع (`Exercise 4`, `Slide 63`): حساب نواة `RBF` بين النقطتين `x₁ = (0, 0)` و `x₂ = (1, 1)` عند `γ = 0.5`.",
        conceptClue: "احسب مربع المسافة الإقليدية `||x₁ − x₂||² = (0 − 1)² + (0 − 1)²` أولاً، ثم اضربه في `−γ = −0.5` واحسب القيمة الأسية `exp(…)` (تذكّر أن `e ≈ 2.71828`)!",
        watchOut: "لا تأخذ الجذر التربيعي لمربع المسافة! الصيغة تستخدم `||x₁ − x₂||²` (المسافة «مربّعة» وليس الجذر `√2`)!"
      },
      whyEn: "Slide 63 (Exercise 4): ||x₁ − x₂||² = (0−1)² + (0−1)² = 1 + 1 = 2; K(x₁, x₂) = exp(−0.5 × 2) = exp(−1) = 1/e ≈ 0.3679.",
      explanationAr: {
        questionExplain: "السؤال يعطي الحل العددي الكامل للتمرين الرابع في `Slide 63`.",
        summary: "مربع المسافة هو `||x₁ − x₂||² = 2`، وعند ضربه في `−γ = −0.5` نحصل على `K(x₁, x₂) = exp(−1) ≈ 0.3679`.",
        details: [
          "الخطوة `1`: `||x₁ − x₂||² = (0 − 1)² + (0 − 1)² = (−1)² + (−1)² = 1 + 1 = 2`.",
          "الخطوة `2`: `K(x₁, x₂) = exp(−γ ||x₁ − x₂||²) = exp(−0.5 × 2) = exp(−1)`.",
          "الخطوة `3`: `e^(−1) = 1 / 2.71828… ≈ 0.367879 ≈ 0.3679`، مما يدل على تشابه متوسط إلى منخفض نسبياً."
        ],
        whyOthersWrong: "• الاختيار (A): غلط لأنه افترض مربع المسافة يساوي `1` بدلاً من `2`.\n• الاختيار (B): غلط لأنه نسي الضرب في `γ = 0.5` فحسب `exp(−2)`.\n• الاختيار (D): غلط لأنه أخذ الجذر التربيعي (`√2`) بدلاً من استخدام مربع المسافة (`2`)."
      }
    },
    {
      num: 30,
      type: "mcq",
      questionEn: "Because SVM is inherently a binary classifier, how does the One-vs-Rest (OvR) strategy classify K classes (e.g., 10 students), and which class is predicted when 3 binary SVMs produce scores g₁(x) = 2.5, g₂(x) = 1.8, and g₃(x) = 0.3 (Slide 49)?",
      options: {
        A: "Train K separate binary SVMs (SVM k separates Class k vs. all other K − 1 classes), compute g_k(x) for each, and predict ŷ = arg max_k g_k(x) — here predicting Class 1 (highest score 2.5)",
        B: "Train only 1 binary SVM and divide its real-valued score into K equal intervals — here predicting Class 3",
        C: "Train K separate binary SVMs and predict ŷ = arg min_k g_k(x) — here predicting Class 3 (lowest score 0.3)",
        D: "Train K² binary SVMs and predict the class whose score is closest to zero — here predicting Class 3"
      },
      answer: "A",
      hintAr: {
        questionExplain: "السؤال يغطي `Slide 49` حول تصنيف الفئات المتعددة باستخدام `SVM` عبر استراتيجية «واحد ضد الباقي» (`One-vs-Rest / OvR`) وتطبيقها على مثال الدرجات `2.5, 1.8, 0.3`.",
        conceptClue: "بما أن `SVM` مصنف ثنائي بطبيعته، في استراتيجية `OvR` لـ `K` فئات ندرب كام مصنف `SVM` ثنائي؟ (`SVM 1`: فئة `1` ضد الباقي، `SVM 2`: فئة `2` ضد الباقي... إلخ)، وعند التنبؤ لعينة جديدة نختار الفئة صاحبة «أعلى» درجة (`arg max_k g_k(x)`).",
        watchOut: "تأكّد بدقة من عدد المصنفات الثنائية المطلوبة لـ `K` فئات في استراتيجية `OvR`، ومن قاعدة اختيار الفئة الفائزة بناءً على الدرجات الثلاث!"
      },
      whyEn: "Slide 49: OvR trains K binary SVMs (each separating Class k vs. all remaining K−1 classes) and predicts ŷ = arg max_k g_k(x); for g₁=2.5, g₂=1.8, g₃=0.3, the highest score is g₁=2.5 → Class 1.",
      explanationAr: {
        questionExplain: "السؤال يشرح آلية `Multiclass SVM: One-vs-Rest (OvR)` والمثال العددي في `Slide 49`.",
        summary: "تدرّب استراتيجية `One-vs-Rest (OvR)` عدد `K` من مصنفات `SVM` الثنائية (كل مصنف يفصل الفئة `k` عن باقي الفئات)، وتتنبأ بالفئة صاحبة أعلى درجة `ŷ = arg max_k g_k(x)`؛ وفي المثال نختار `Class 1` لأن `g₁(x) = 2.5` هي الأعلى.",
        details: [
          "مرحلة التدريب (`Slide 49`): لمسألة بها `K` فئات (مثل `10` طلاب)، ندرب `K` مصنفات `SVM` ثنائية: `SVM 1` يفصل الفئة `1` عن `(2, 3, …, K)`، و `SVM 2` يفصل الفئة `2` عن `(1, 3, …, K)` وهكذا حتى `SVM K`.",
          "مرحلة التنبؤ: نحسب درجة القرار `g_k(x)` من كل مصنف `k`، ثم نختار `ŷ = arg max_k g_k(x)`.",
          "تطبيق المثال: بما أن `g₁(x) = 2.5 > g₂(x) = 1.8 > g₃(x) = 0.3`، فإن المصنف يتنبأ بـ `Class 1`."
        ],
        whyOthersWrong: "• الاختيار (B): غلط لأن `OvR` يحتاج `K` مصنفات ثنائية منفصلة وليس مصنفاً واحداً، والتنبؤ هنا `Class 1` لا `Class 3`.\n• الاختيار (C): غلط لأننا نختار أعلى درجة (`arg max`) لا أقل درجة (`arg min`).\n• الاختيار (D): غلط لأن عدد المصنفات في `OvR` هو `K` لا `K²`، ولا نختار الأقرب للصفر بل الأكبر قيمة."
      }
    },
    {
      num: 31,
      type: "mcq",
      questionEn: "Which statement accurately lists BOTH the key strengths (and ideal use cases) AND the main weaknesses of Support Vector Machines (Slide 50)?",
      options: {
        A: "Strengths: ultra-fast on billion-row datasets and directly outputs calibrated probabilities; Weaknesses: completely fails when features > samples and cannot handle images",
        B: "Strengths: requires zero memory because support vectors are discarded after training and is insensitive to hyperparameters; Weaknesses: cannot use non-linear kernels",
        C: "Strengths: works only on 1D low-dimensional data; Weaknesses: always overfits even with small C and has no method for probability estimation",
        D: "Strengths: effective in high-dimensional spaces (e.g., face images), robust to overfitting with proper C, versatile via kernels, works well even when #features > #samples (best for small-to-medium datasets); Weaknesses: memory-intensive (stores SVs), sensitive to kernel/hyperparameters, slow to train on very large datasets, and does NOT directly output probability estimates (requires Platt scaling)"
      },
      answer: "D",
      hintAr: {
        questionExplain: "السؤال يراجع جدول نقاط القوة والضعف ومتى نستخدم `SVM` في `Slide 50`.",
        conceptClue: "افتكر الأربع نقاط قوة (`High-dimensional` زي صور الوجوه، مقاومة `Overfitting` مع `C` مناسب، مرونة الـ `Kernels`، كفاءة حتى لو عدد الخصائص أكبر من عدد العينات `#features > #samples`) والأربع نقاط ضعف (ذاكرة عالية لتخزين `Support Vectors`، حساسية لاختيار النواة والـ `Hyperparameters`، بطء على البيانات الضخمة جداً، وعدم إخراج احتمالات مباشرةً بدون `Platt scaling`).",
        watchOut: "فخ مهم للامتحان: تذكّر اسم الطريقة المستخدمة لتحويل مخرجات `SVM` إلى احتمالات في `Slide 50` — هي `Platt scaling`!"
      },
      whyEn: "Slide 50: SVM excels on small-to-medium, high-dimensional datasets (even when #features > #samples), is robust with proper C, and versatile via kernels; weaknesses are SV memory cost, sensitivity to kernel/hyperparameters, slow training on very large datasets, and no direct probability outputs (requiring Platt scaling).",
      explanationAr: {
        questionExplain: "السؤال يلخص كامل جدول `SVM Strengths and Weaknesses` ومتى نستخدم `SVM` في `Slide 50`.",
        summary: "تتألق `SVM` في البيانات الصغيرة إلى المتوسطة وعالية الأبعاد (كصور الوجوه وحتى حين يتجاوز عدد الخصائص عدد العينات) وهي مرنة بالنوى ومقاومة لـ `Overfitting` مع `C` مناسب؛ بينما من عيوبها استهلاك الذاكرة لتخزين `Support Vectors`، والحساسية لاختيار النواة والـ `Hyperparameters`، والبطء على البيانات الضخمة جداً، وعدم توفير احتمالات مباشرة (تحتاج `Platt scaling`).",
        details: [
          "متى نستخدم `SVM` (`Slide 50`)؟ (1) بيانات صغيرة إلى متوسطة الحجم، (2) بيانات عالية الأبعاد مثل صور الوجوه (`Face images`)، (3) عند الحاجة لمصنف دقيق وقوي بهوامش واضحة.",
          "نقاط القوة الأربع: فعّالة في الأبعاد العالية، مقاومة لـ `Overfitting` (مع `C` مناسب)، متعددة الاستخدامات عبر النوى (`Versatile kernels`)، وتعمل جيداً حتى عندما يكون `#features > #samples`.",
          "نقاط الضعف الأربع: تستهلك ذاكرة (`Memory-intensive` لتخزين الـ `Support Vectors`)، حساسة للنواة والـ `Hyperparameters`، بطيئة التدريب على البيانات الضخمة جداً (`Very large datasets`)، ولا تعطي تقديرات احتمالية مباشرة بل تتطلب `Platt scaling`."
        ],
        whyOthersWrong: "• الاختيار (A): غلط لأنه قلب تماماً نقاط القوة والضعف (`SVM` بطيئة على البيانات الضخمة، لا تخرج احتمالات مباشرة، وتتألق حين `#features > #samples` ومع الصور).\n• الاختيار (B): غلط لأن `SVM` تخزن `Support Vectors` وحساسة جداً لـ `C` و `gamma` وتدعم النوى غير الخطية.\n• الاختيار (C): غلط لأن `SVM` متميزة في الأبعاد العالية ولها طريقة لاستخراج الاحتمالات هي `Platt scaling`."
      }
    },
    {
      num: 32,
      type: "mcq",
      questionEn: "In the Scikit-learn SVM walkthrough on the Iris dataset (Slides 51–56), consider `SVC(kernel='rbf', C=1.0, gamma='scale')` and `GridSearchCV(SVC(), param_grid, refit=True, verbose=2, cv=5)` where `param_grid = {'C': [0.1, 1, 10, 100], 'gamma': [1, 0.1, 0.01, 0.001], 'kernel': ['rbf']}`. How many parameter combinations are tested, how does GridSearchCV choose and finalize the model, and what does `stratify=y` with `test_size=0.3` do on Iris?",
      options: {
        A: "GridSearchCV tests 4 + 4 = 8 combinations using a single train/test split and never refits; Iris yields 100 test samples",
        B: "GridSearchCV tests 4 × 4 = 16 combinations, runs 5-fold cross-validation on the training set for each combination (selecting the highest average validation accuracy), and with refit=True refits the best model on the entire training set; stratify=y preserves class proportions in the 30% test split (45 samples: 15 per Iris class)",
        C: "GridSearchCV tests 16 combinations directly on X_test and y_test to maximize test accuracy; refit=True deletes the training set afterwards",
        D: "GridSearchCV automatically learns C and gamma using gradient descent without cross-validation; SVC(kernel='rbf') fails on Iris with 50% accuracy"
      },
      answer: "B",
      hintAr: {
        questionExplain: "السؤال يغطي خطوات كود `Python / Scikit-learn` على بيانات `Iris` (`Slides 51–56`): تقسيم البيانات مع `stratify=y`، تعريف `SVC`، وعمل `GridSearchCV` مع `param_grid` و `cv=5` و `refit=True`.",
        conceptClue: "احسب عدد التوليفات بضرب أطوال القوائم: `4` قيم لـ `C` × `4` قيم لـ `gamma` × `1` نواة (`rbf`) = كام توليفة؟ وتذكّر خطوات `Slide 56`: `5-Fold CV` على `X_train` ثم اختيار أعلى متوسط دقة تحقق ثم إعادة التدريب (`refit=True`) على مجموعة التدريب بالكامل! ولاحظ جدول `classification_report` في `Slide 53` (`support = 15, 15, 15`, المجموع `45`).",
        watchOut: "فخ شائع: عدد التوليفات في الشبكة يُحسب بحاصل «الضرب» بين أطوال قوائم المعاملات لا بالجمع! وتذكّر أيضاً على أي مجموعة بيانات يُجرى الـ `Cross-Validation`!"
      },
      whyEn: "Slides 51–56: param_grid has 4 × 4 × 1 = 16 combinations evaluated by 5-fold CV on the training set, picking highest average validation accuracy and refitting on the entire training set (refit=True); test_size=0.3 with stratify=y yields 45 balanced test samples (15 per class) on Iris (100% accuracy).",
      explanationAr: {
        questionExplain: "السؤال يجمع كامل الجزء العملي لبايثون (`Scikit-learn SVC` و `GridSearchCV`) في `Slides 51–56`.",
        summary: "يختبر `GridSearchCV` عدد `4 × 4 = 16` توليفة، ويجري لكل توليفة `5-Fold Cross Validation` على مجموعة التدريب ليختار الأعلى متوسطاً، ثم بفضل `refit=True` يعيد تدريب النموذج الأفضل على مجموعة التدريب كاملة؛ كما يحافظ `stratify=y` مع `test_size=0.3` على نسب الفئات (`15` عينة لكل فئة من فئات `Iris` الثلاث = `45` عينة اختبار).",
        details: [
          "هيكل كود `SVM` (`Slides 51–53`): استيراد `SVC` من `sklearn.svm`، تقسيم البيانات بـ `train_test_split(X, y, test_size=0.3, random_state=42, stratify=y)`، إنشاء النموذج `SVC(kernel='rbf', C=1.0, gamma='scale')`، التدريب بـ `fit`، التنبؤ بـ `predict`، والتقييم بـ `accuracy_score` و `classification_report`.",
          "مخرج `Iris` (`Slide 53`): لأن `Iris` بسيطة (`150` عينة، `3` فئات)، حقق `SVM` دقة `1.0 (100%)` على `45` عينة اختبار (`15` لكل فئة)، مع تنبيه السلايد أن صور الوجوه أعقد وتحتاج ضبط `Hyperparameters`.",
          "آلية `GridSearchCV` (`Slides 54–56`): يجرب `4 × 4 = 16` توليفة × `5` طيات (`80` عملية تدريب للتحقق)، ثم يطبع `grid.best_params_` و `grid.best_score_`، ويعيد تدريب أفضل نموذج على كامل `X_train, y_train` (`refit=True`) قبل التقييم النهائي بـ `grid.predict(X_test)`."
        ],
        whyOthersWrong: "• الاختيار (A): غلط لأن عدد التوليفات `4 × 4 = 16` لا `8`، و `refit=True` يعيد التدريب بالفعل، وعدد عينات الاختبار على `Iris` هو `45` لا `100`.\n• الاختيار (C): غلط لأن `GridSearchCV` يعمل على `X_train` لا على `X_test` (لتجنب تسرب البيانات)، و `refit=True` لا يحذف التدريب بل يعيد التدريب عليه.\n• الاختيار (D): غلط لأن `GridSearchCV` يبحث شبكياً عبر الـ `Cross-Validation` لا بالـ `Gradient Descent`، وقد حقق `SVC` دقة `100%` على `Iris`."
      }
    },
    {
      num: 33,
      type: "mcq",
      questionEn: "Solved Problem 8 (Slides 57–61): Suppose GridSearchCV outputs Best Parameters: {'C': 10, 'gamma': 0.01, 'kernel': 'rbf'}, Best Cross-Validation Score: 0.95, and Test Accuracy: 0.93. What is the correct interpretation of C = 10, gamma = 0.01, the 0.02 accuracy drop, and the model's fitting status?",
      options: {
        A: "C = 10 means very strong regularization; gamma = 0.01 means extreme localized overfitting; the 0.02 drop proves catastrophic overfitting",
        B: "Both scores (0.95 and 0.93) are too low, proving severe underfitting caused by choosing an RBF kernel",
        C: "C = 10 indicates a moderately high misclassification penalty (focused on fitting training data well with a smaller margin); gamma = 0.01 indicates wider influence and a relatively smooth, less complex boundary; the small 0.02 drop from CV (0.95) to unseen test data (0.93) is normal and expected; overall the model is well-fitted with good generalization (neither strongly overfitting nor underfitting)",
        D: "Test accuracy must ALWAYS be strictly higher than cross-validation score; having 0.93 < 0.95 means GridSearchCV has a coding bug"
      },
      answer: "C",
      hintAr: {
        questionExplain: "السؤال يلخص المسألة المحلولة `8` كاملةً (`Slides 57–61`) حول تفسير مخرجات `GridSearchCV`: `C = 10`، `gamma = 0.01`، درجة التحقق `0.95` مقابل دقة الاختبار `0.93`.",
        conceptClue: "راجع الأسئلة الأربعة في `Slides 58–61`: (1) `C = 10` عقوبة متوسطة إلى عالية (`Moderately high`)، (2) `gamma = 0.01` قيمة منخفضة ← تأثير أوسع وحد أملس نسبياً (`Relatively smooth`)، (3) الفارق `0.95 − 0.93 = 0.02` طبيعي جداً لأن `Test set` بيانات غير مرئية تماماً، (4) الدرجتان عاليتان والفجوة صغيرة ← ماذا نستنتج عن حالة النموذج؟",
        watchOut: "فخ شائع: لا تقفز مباشرةً لاستنتاج `Overfitting` بمجرد رؤية دقة الاختبار أقل قليلاً من درجة الـ `CV` — قيّم حجم الفجوة (`0.02`) مع ارتفاع الدرجتين معاً!"
      },
      whyEn: "Slides 57–61 (Solved Problem 8): C = 10 is a moderately high misclassification penalty; gamma = 0.01 gives wider influence and a relatively smooth boundary; the tiny 0.02 drop from CV (0.95) to independent unseen test data (0.93) is normal and expected; both scores are high with a tiny gap → well-fitted with good generalization.",
      explanationAr: {
        questionExplain: "السؤال يختبر التحليل التفسيري الكامل لمخرجات `GridSearchCV` في `Slides 57–61`.",
        summary: "تعني `C = 10` عقوبة مرتفعة نسبياً على أخطاء التدريب، وتعني `gamma = 0.01` تأثيراً أوسع وحد قرار أملس نسبياً؛ والانخفاض الطفيف بمقدار `0.02` من `0.95` (`CV`) إلى `0.93` (`Test`) طبيعي ومتوقع على بيانات غير مرئية؛ وبذلك يكون النموذج «ملاءَماً جيداً» (`Well-fitted`) ويحقق تعميماً ممتازاً دون `Overfitting` أو `Underfitting` واضح.",
        details: [
          "معنى `C = 10` (`Slide 58`): قيمة أكبر نسبياً تعني عقوبة متوسطة إلى عالية على أخطاء التصنيف (`Moderately high penalty`)، أي هامش أصغر وتركيز أعلى على ملاءمة بيانات التدريب.",
          "معنى `gamma = 0.01` (`Slide 59`): قيمة `gamma` منخفضة تعني نطاق تأثير أوسع لكل نقطة تدريبية، مما ينتج حد قرار أملس نسبياً (`Relatively smooth`) وأقل تعقيداً.",
          "سبب الفارق `0.95 → 0.93` (`Slide 60`): درجة الـ `CV` (`0.95`) قُيّمت على طيات من بيانات التدريب التي استُخدمت في ضبط النموذج، بينما `0.93` قُيّمت على مجموعة اختبار مستقلة غير مرئية (`Hold-out test set`)، وفارق `0.02` صغير وطبيعي.",
          "الحكم النهائي (`Slide 61`): الدرجتان مرتفعتان والفجوة ضئيلة ← لا يوجد `Overfitting` (الذي يظهر بفجوة كبيرة) ولا `Underfitting` (الذي يظهر بانخفاض الدرجتين معاً)، إذن النموذج `Well-fitted` وذو `Good generalization`."
        ],
        whyOthersWrong: "• الاختيار (A): غلط لأن `C = 10` يعني تنظيماً أضعف لا أقوى، و `gamma = 0.01` يعطي حداً أملس لا `Overfitting` محلياً، وفارق `0.02` ليس `Overfitting` كارثياً.\n• الاختيار (B): غلط لأن `0.95` و `0.93` درجتان مرتفعتان جداً وتنفيان تماماً وجود `Underfitting`.\n• الاختيار (D): غلط لأن الانخفاض الطفيف على بيانات الاختبار غير المرئية أمر طبيعي ومتوقع في تعلم الآلة وليس خطأ برمجياً."
      }
    },
    {
      num: 34,
      type: "mcq",
      questionEn: "Suppose a linear discriminant function g(x) = 0.05x₁ + 3.0x₂ − 10 operates on unscaled features where x₁ ∈ [0, 1000] and x₂ ∈ [0, 1]. Based on Slide 6, why is concluding that x₂ is more important than x₁ because |w₂| = 3.0 > |w₁| = 0.05 invalid, and what is required for a fair comparison?",
      options: {
        A: "Weight magnitude |wᵢ| alone is NOT a reliable measure of feature importance when feature scales differ (here 0.05x₁ can contribute up to 50 while 3.0x₂ contributes at most 3); features must be placed on a comparable scale (feature scaling) before comparing weight magnitudes",
        B: "A negative bias b = −10 automatically reverses the importance order of all weights, so only the smallest positive weight matters",
        C: "Weight magnitude |wᵢ| is ALWAYS guaranteed to rank true feature importance regardless of measurement units or feature ranges",
        D: "Because 0.05 < 1, feature x₁ contributes zero to g(x) and can be discarded without changing the decision boundary"
      },
      answer: "A",
      hintAr: {
        questionExplain: "السؤال بيختبر الملحوظة التحذيرية المهمة في `Slide 6` بمثال رقمي واضح: هل مقارنة مقدار الوزن `|wᵢ|` مباشرة كافية للحكم على أهمية الخاصية لو نطاقات الخصائص مختلفة (`x₁ ∈ [0, 1000]` مقابل `x₂ ∈ [0, 1]`)؟",
        conceptClue: "احسب أقصى مساهمة لكل حد في `g(x)`: الحد الأول `0.05 × 1000` بيوصل لكام؟ والحد التاني `3.0 × 1` بيوصل لكام؟ وقارن بين النتيجتين عشان تشوف ليه `|wᵢ|` لوحده بيخدع بدون توحيد المقاييس (`Feature scaling`)!",
        watchOut: "لا تنخدع بأن `3.0 > 0.05` — القيمة المؤثرة في الدالة هي حاصل الضرب `wᵢxᵢ` وليس `wᵢ` وحده!"
      },
      whyEn: "Slide 6: Weight magnitude alone is not a reliable measure of feature importance when feature scales differ; here 0.05x₁ reaches 50 vs. 3.0x₂ reaching 3, so feature scaling is needed before comparing |wᵢ|.",
      explanationAr: {
        questionExplain: "السؤال يترجم الملحوظة الصريحة أسفل `Slide 6` إلى تطبيق عددي عملي يوضح فخ مقارنة الأوزان الخام.",
        summary: "مقدار الوزن `|wᵢ|` وحده ليس مقياساً موثوقاً لأهمية الخاصية عند اختلاف مقاييس الخصائص (`Feature scales`)؛ فهنا يساهم `0.05x₁` بما يصل إلى `50` بينما يساهم `3.0x₂` بحد أقصى `3`، لذا يلزم توحيد المقاييس (`Feature scaling`) قبل مقارنة الأوزان.",
        details: [
          "نص `Slide 6`: `Weight magnitude alone is not a reliable measure of feature importance when feature scales differ`.",
          "التحقق العددي: رغم أن `|w₂| = 3.0` أكبر بستين ضعفاً من `|w₁| = 0.05`، فإن مدى تأثير `w₁x₁` هو `[0, 50]` بينما مدى تأثير `w₂x₂` هو `[0, 3]` فقط.",
          "الحل العملي: عند تطبيق توحيد المقاييس (`Feature scaling / standardization`) تصبح جميع الخصائص على نفس المقياس، وعندها فقط يصبح لمقارنة `|wᵢ|` معنى أدق."
        ],
        whyOthersWrong: "• الاختيار (B): غلط لأن الانحياز `b = −10` يزيح حد القرار فقط ولا يعكس ترتيب أهمية الخصائص.\n• الاختيار (C): غلط لأنه يناقض نص `Slide 6` مباشرة؛ اختلاف الوحدات والمقاييس يغيّر قيم الأوزان تلقائياً.\n• الاختيار (D): غلط لأن `0.05x₁` ليس صفراً بل هو الحد المهيمن في هذا المثال بمساهمة تصل إلى `50`."
      }
    },
    {
      num: 35,
      type: "mcq",
      questionEn: "Consider the linear discriminant g(x) = 2x₁ + 3x₂ − 6 (Slide 6). What happens geometrically to its decision boundary line 2x₁ + 3x₂ − 6 = 0 if ONLY the bias is changed from b = −6 to b = −12, versus if ONLY the weight w₁ is changed from 2 to 6?",
      options: {
        A: "Changing b rotates the line to a steeper slope while keeping the intercepts fixed; changing w₁ shifts the line parallel to itself",
        B: "Changing b has zero geometric effect on the line; changing w₁ shifts the line vertically without changing its slope",
        C: "Changing ONLY b shifts the decision boundary parallel to itself (slope stays −2/3 while intercepts move from (0, 2) & (3, 0) to (0, 4) & (6, 0)); changing ONLY w₁ changes BOTH the slope (from −2/3 to −2) and orientation of the boundary",
        D: "Both changes rotate the boundary around the origin (0, 0) without changing either intercept"
      },
      answer: "C",
      hintAr: {
        questionExplain: "السؤال بيختبر عملياً أثر تغيير الانحياز `b` وحده مقابل تغيير الوزن `w₁` وحده على خط القرار `2x₁ + 3x₂ − 6 = 0` (`Slides 6 & 14`).",
        conceptClue: "اكتب معادلة الخط في صورة الميل والمقطع: `x₂ = −(w₁/w₂)x₁ − (b/w₂)`. لاحظ هل `b` موجود في معامل `x₁` (الميل)؟ لما تغيّر `b` من `−6` إلى `−12`، إيه اللي هيتغير وإيه اللي هيفضل ثابت؟ ولما تغيّر `w₁` من `2` إلى `6`، الميل هيحصل له إيه؟",
        watchOut: "تذكّر القاعدة الذهبية في `Slide 6`: الانحياز `b` يزيح الموضع (`Shift position`) فقط، بينما الوزن `wᵢ` يغيّر الميل والاتجاه معاً (`Slope and orientation`)!"
      },
      whyEn: "Slides 6 & 14: From x₂ = −(w₁/w₂)x₁ − (b/w₂), changing only b shifts the line parallel to itself without changing slope (−2/3), whereas changing w₁ changes both slope (−2/3 → −2) and orientation.",
      explanationAr: {
        questionExplain: "السؤال يطبق الدور الهندسي لكل من `w` و `b` (`Slide 6`) بالأرقام على نفس معادلة السلايد `g(x) = 2x₁ + 3x₂ − 6`.",
        summary: "تغيير الانحياز `b` وحده يزيح حد القرار موازياً لنفسه مع بقاء الميل ثابتاً (`−2/3`) وتغيّر نقاط التقاطع، أما تغيير الوزن `w₁` فيغيّر كلاً من الميل (من `−2/3` إلى `−2`) واتجاه الحد.",
        details: [
          "المعادلة الأصلية: `2x₁ + 3x₂ − 6 = 0 ⟹ x₂ = −(2/3)x₁ + 2`، الميل `= −2/3` والتقاطعان `(0, 2)` و `(3, 0)`.",
          "عند تغيير `b` فقط إلى `−12`: `2x₁ + 3x₂ − 12 = 0 ⟹ x₂ = −(2/3)x₁ + 4`، الميل ما زال `−2/3` (إزاحة موازية فقط) والتقاطعان `(0, 4)` و `(6, 0)`.",
          "عند تغيير `w₁` فقط إلى `6`: `6x₁ + 3x₂ − 6 = 0 ⟹ x₂ = −2x₁ + 2`، فتغيّر الميل إلى `−2` وتغيّر اتجاه المتجه العمودي `w` (`Orientation`)."
        ],
        whyOthersWrong: "• الاختيار (A): غلط لأنه عكس تماماً أثر الانحياز `b` وأثر الوزن `w₁`.\n• الاختيار (B): غلط لأن تغيير `b` يزيح الخط فعلياً وتغيير `w₁` يغيّر الميل.\n• الاختيار (D): غلط لأن الخط الأصلي لا يمر أصلاً بنقطة الأصل `(0, 0)`، وتغيير `b` يزيحه موازياً ولا يديره."
      }
    },
    {
      num: 36,
      type: "mcq",
      questionEn: "For the linear discriminant function g(x) = 2x₁ + x₂ − 5 (Slides 7–10 & 13), which statement is completely accurate regarding sample scores and the decision boundary?",
      options: {
        A: "The sample (2, 1) yields a strictly positive score (+1) and lies strictly inside the Class +1 region away from the boundary",
        B: "The samples (2, 1), (0, 5), and (2.5, 0) ALL yield g(x) = 0 and therefore lie exactly on the decision boundary, whereas (3, 2) gives +3 (Class A / +1) and (1, 1) gives −2 (Class B / −1)",
        C: "Only the two axis intercepts (0, 5) and (2.5, 0) satisfy g(x) = 0; no other point in 2D can have a zero score",
        D: "The sign of g(x) plays no role in classification; only the magnitude |g(x)| determines whether a sample belongs to Class A or Class B"
      },
      answer: "B",
      hintAr: {
        questionExplain: "السؤال يختبر فهمك لقاعدة إشارة الدالة المميّزة (`Slides 5, 7–10, 13`) والنقاط الواقعة بالضبط على حد القرار `g(x) = 2x₁ + x₂ − 5 = 0`.",
        conceptClue: "عوّض سريعاً بالنقاط `(2, 1)` و `(0, 5)` و `(2.5, 0)` في `2x₁ + x₂ − 5`: كل واحدة فيهم بتطلع كام؟ وتذكّر: الخط المستقيم عليه عدد لا نهائي من النقاط تحقق `g(x) = 0` مش نقطتي التقاطع بس!",
        watchOut: "انتبه لـ `Slide 10`: النقطة `(2, 1)` تعطي `g(2, 1) = 0` بالضبط (على حد القرار) وليست موجبة تماماً!"
      },
      whyEn: "Slides 5, 7–10 & 13: g(2,1)=0, g(0,5)=0, and g(2.5,0)=0 all lie on the boundary 2x₁+x₂−5=0; g(3,2)=+3 (Class A/+1) and g(1,1)=−2 (Class B/−1); the sign of g(x) determines the class.",
      explanationAr: {
        questionExplain: "السؤال يربط بين المسائل المحلولة `1–4` (`Slides 7–10, 13`) ويصحح خطأ شائعاً حول النقطة `(2, 1)`.",
        summary: "النقاط `(2, 1)` و `(0, 5)` و `(2.5, 0)` جميعها تحقق `g(x) = 0` فتقع تماماً على حد القرار، بينما `(3, 2)` تعطي `+3` (`Class A / +1`) و `(1, 1)` تعطي `−2` (`Class B / −1`).",
        details: [
          "التحقق من النقاط على الحد: `g(2, 1) = 2(2)+1−5 = 0`، و `g(0, 5) = 2(0)+5−5 = 0`، و `g(2.5, 0) = 2(2.5)+0−5 = 0`.",
          "التحقق من نقطتي الفئتين: `g(3, 2) = +3 > 0 ⟹ Class A (+1)` و `g(1, 1) = −2 < 0 ⟹ Class B (−1)`.",
          "من `Slide 5`: إشارة النتيجة (`Sign of the score`) هي التي تحدد الفئة المتنبأ بها وفق قاعدة القرار."
        ],
        whyOthersWrong: "• الاختيار (A): غلط لأن `g(2, 1) = 0` (على حد القرار) وليست موجبة تماماً `+1`.\n• الاختيار (C): غلط لأن أي نقطة تحقق `x₂ = 5 − 2x₁` (وعددها لا نهائي، منها `(2, 1)`) تقع على حد القرار.\n• الاختيار (D): غلط لأن إشارة `g(x)` (موجبة أم سالبة) هي أساس التصنيف وليس المقدار `|g(x)|` وحده."
      }
    },
    {
      num: 37,
      type: "mcq",
      questionEn: "During training of the Perceptron learning algorithm (Slides 17–18 & 21), what happens when a selected training sample (x, y) is ALREADY correctly classified versus misclassified, and what happens if the dataset is NOT linearly separable?",
      options: {
        A: "Weights are updated on EVERY sample regardless of correctness, and the algorithm always converges to zero training errors even on overlapping classes",
        B: "Weights are updated ONLY on correctly classified samples, and misclassified samples are permanently removed from the training set",
        C: "On non-linearly separable data, the Perceptron automatically switches to an RBF kernel to achieve zero training errors",
        D: "When a sample is correctly classified, w and b remain unchanged; updates (w_new = w_old + ηyx, b_new = b_old + ηy) happen ONLY when a sample is misclassified; if data are not linearly separable, it may NEVER converge to zero training errors (requiring a stopping condition such as max epochs)"
      },
      answer: "D",
      hintAr: {
        questionExplain: "السؤال يجمع بين شرط تحديث المعاملات في خوارزمية `Perceptron` (`Slide 18`) وبين سلوكها عندما تكون البيانات غير قابلة للفصل الخطي (`Slide 21`).",
        conceptClue: "تذكّر خطوات `Slide 18`: `If the sample is misclassified, update the parameters` — إذن ماذا يحدث لو العينة مصنّفة صح؟ ثم اسأل نفسك: لو الفئتان متداخلتان ولا يوجد خط مستقيم يفصلهما، هل يمكن للـ `Perceptron` الوصول إلى صفر أخطاء أم يحتاج لشرط توقف (`Stopping condition`)؟",
        watchOut: "تذكّر أن الـ `Perceptron` مصنف خطي بحت يصحح الأخطاء فقط — لا يحذف عينات ولا يتحول تلقائياً لـ `RBF kernel`!"
      },
      whyEn: "Slides 18 & 21: Perceptron leaves w and b unchanged for correctly classified samples, updates only on misclassifications, and may never converge to zero training errors on non-linearly separable data (hence repeating for several epochs or until a stopping condition is met).",
      explanationAr: {
        questionExplain: "السؤال يراجع خطوات حلقة التدريب في `Slide 18` وقيد عدم التقارب مع البيانات غير القابلة للفصل الخطي في `Slide 21`.",
        summary: "لا يغيّر الـ `Perceptron` قيم `w` و `b` للعينات المصنّفة صح، بل يحدّثها فقط عند الخطأ بـ `w_new = w_old + ηyx` و `b_new = b_old + ηy`؛ وإذا كانت البيانات غير قابلة للفصل الخطي فقد لا يتقارب أبداً إلى صفر أخطاء، لذا نحتاج شرط توقف مثل عدد محدد من الـ `Epochs`.",
        details: [
          "العينات المصنّفة صح (`Slide 18`): تُترك المعاملات `w` و `b` كما هي دون تعديل (`Error-driven learning`).",
          "العينات المصنّفة خطأ (`Slide 18`): تُحدّث المعاملات بالمعادلتين `w_new = w_old + ηyx` و `b_new = b_old + ηy`.",
          "البيانات غير القابلة للفصل الخطي (`Slide 21`): بما أنه لا يوجد خط مستقيم يحقق صفر أخطاء، سيستمر التحديث بلا نهاية إن لم نحدد شرط توقف (`Several epochs or stopping condition`)."
        ],
        whyOthersWrong: "• الاختيار (A): غلط لأن الـ `Perceptron` لا يحدّث عند التصنيف الصحيح ولا يتقارب لصفر خطأ مع الفئات المتداخلة.\n• الاختيار (B): غلط لأنه عكس شرط التحديث، والخوارزمية لا تحذف العينات المخطوء فيها.\n• الاختيار (C): غلط لأن الـ `Perceptron` الأساسي خطي ولا يستخدم `RBF kernel` تلقائياً."
      }
    },
    {
      num: 38,
      type: "mcq",
      questionEn: "Why do we move from the basic Perceptron algorithm to Linear Support Vector Machine (SVM) even on linearly separable datasets (Slides 21, 26 & 30)?",
      options: {
        A: "The Perceptron stops as soon as it finds ANY separating line (which varies with training sample order and learning settings and does NOT optimize the margin), whereas Linear SVM explicitly optimizes a margin-based objective to find the separating hyperplane with the maximum margin for better robustness and generalization",
        B: "The Perceptron cannot represent a linear hyperplane wᵀx + b = 0, whereas Linear SVM is the only classifier that uses dot products wᵀx",
        C: "Linear SVM requires zero optimization and always runs faster by using random weights, whereas Perceptron explicitly solves a quadratic margin optimization",
        D: "The Perceptron always finds a unique maximum-margin boundary independent of training order, while SVM depends heavily on the order of training samples"
      },
      answer: "A",
      hintAr: {
        questionExplain: "السؤال بيختبر الدافع الأساسي للانتقال من `Perceptron` (`Slide 21`) إلى `Linear SVM` (`Slides 26 & 30`) حتى لو البيانات قابلة للفصل الخطي.",
        conceptClue: "لو عندك فئتين منفصلتين خطياً، فيه عدد لا نهائي من الخطوط المستقيمة اللي ممكن تفصلهم! الـ `Perceptron` يكتفي بأي خط منها (ويتغير الخط لو غيرت ترتيب العينات)، لكن `SVM` بيدوّر صراحةً على أنهي خط بالضبط؟",
        watchOut: "لا تعكس المقارنة بين `Perceptron` و `SVM`! الأول يعتمد على ترتيب التدريب ولا يعظّم الهامش، والثاني يحل مسألة تحسين لتعظيم الهامش."
      },
      whyEn: "Slides 21, 26 & 30: Perceptron's final boundary depends on training order/settings and does not optimize maximum margin; SVM explicitly optimizes a margin-based objective to maximize separation for noise robustness and better generalization.",
      explanationAr: {
        questionExplain: "السؤال يلخص الجسر المفاهيمي بين المحاضرة السادسة (`Perceptron`, `Slide 21`) والمحاضرة السابعة (`SVM`, `Slides 26 & 30`).",
        summary: "يتوقف الـ `Perceptron` عند أي خط فاصل (يتأثر بترتيب عينات التدريب وإعدادات التعلم ولا يعظّم الهامش)، بينما تحسّن `Linear SVM` صراحةً دالة هدف قائمة على تعظيم الهامش (`Maximum Margin`) لتحقيق مقاومة أكبر للضوضاء وتعميم أفضل.",
        details: [
          "قيود الـ `Perceptron` (`Slide 21`): حده النهائي ليس فريداً (يتغير بتغيّر ترتيب العينات أو `η` أو القيم الأولية)، ولا يحسّن عرض الهامش مباشرةً.",
          "ميزة `Linear SVM` (`Slides 26 & 30`): رغم استخدامه نفس شكل الدالة الخطية `g(x) = wᵀx + b`، فإن تدريبه يحسّن صراحةً هدف تعظيم الهامش `M = 2 / ||w||` ليكون الخط في أبعد موضع متوازن بين الفئتين."
        ],
        whyOthersWrong: "• الاختيار (B): غلط لأن كلاً من `Perceptron` و `Linear SVM` يستخدمان نفس صيغة المستوى الخطي `g(x) = wᵀx + b`.\n• الاختيار (C): غلط لأنه عكس آليتي التدريب بين `Perceptron` و `SVM`.\n• الاختيار (D): غلط لأنه نسب مميزات `SVM` إلى `Perceptron` ونسب عيب `Perceptron` إلى `SVM`."
      }
    },
    {
      num: 39,
      type: "mcq",
      questionEn: "According to the Machine Learning taxonomy diagram on Slide 25 (Preface of Lecture 07), which grouping accurately categorizes algorithms across Supervised Classification, Supervised Regression, and Unsupervised Learning?",
      options: {
        A: "Logistic regression and KNN appear under Regression; Linear regression appears under Unsupervised Clustering; SVM appears ONLY under Classification",
        B: "K-means, PCA, and GMM are Supervised Classification models; Random forest and GBDT are Unsupervised Clustering models",
        C: "SVM, Neural network, Decision tree, Random forest, and GBDT appear under BOTH Supervised Classification and Supervised Regression; Logistic regression, KNN, and Naive Bayes are listed under Classification; Linear regression under Regression; while K-means, Hierarchical, Density-based clustering, Correlation rule, PCA, and GMM fall under Unsupervised Learning",
        D: "Naive Bayes and SVM are Unsupervised 'Others' methods alongside PCA, whereas Correlation rule and GMM are Supervised Regression methods"
      },
      answer: "C",
      hintAr: {
        questionExplain: "السؤال يراجع شجرة تصنيف خوارزميات تعلم الآلة في `Slide 25` (`Preface`) بجميع فروعها الأربعة (`Classification`, `Regression`, `Clustering`, `Others`).",
        conceptClue: "تذكّر العمودين تحت `Supervised learning`: خمس خوارزميات مشتركة بين التصنيف والانحدار (`SVM, Neural network, Decision tree, Random forest, GBDT`)، بينما `Logistic regression, KNN, Naive Bayes` في التصنيف فقط، و `Linear regression` في الانحدار فقط. والباقي (`K-means, PCA, GMM...`) تحت `Unsupervised`!",
        watchOut: "انتبه لاسم `Logistic regression`: رغم وجود كلمة `regression` في اسمه إلا أنه مدرج في عمود `Classification`، بينما `Linear regression` في عمود `Regression`!"
      },
      whyEn: "Slide 25: Under Supervised learning, SVM, Neural network, Decision tree, Random forest, and GBDT appear in both Classification and Regression; Logistic regression, KNN, and Naive Bayes are under Classification; Linear regression under Regression; Unsupervised learning contains Clustering (K-means, Hierarchical, Density-based) and Others (Correlation rule, PCA, GMM).",
      explanationAr: {
        questionExplain: "السؤال يغطي كامل مخطط `Preface` في `Slide 25` الذي يصنف خوارزميات تعلم الآلة.",
        summary: "الخوارزميات المشتركة بين `Classification` و `Regression` تحت التعلم الخاضع للإشراف هي `SVM` و `Neural network` و `Decision tree` و `Random forest` و `GBDT`؛ بينما `Logistic regression, KNN, Naive Bayes` في التصنيف و `Linear regression` في الانحدار؛ وأما `K-means, Hierarchical, Density-based, Correlation rule, PCA, GMM` فتندرج تحت `Unsupervised learning`.",
        details: [
          "التعلم الخاضع للإشراف — التصنيف (`Classification`): `Logistic regression, SVM, Neural network, Decision tree, Random forest, GBDT, KNN, Naive Bayes`.",
          "التعلم الخاضع للإشراف — الانحدار (`Regression`): `Linear regression, SVM, Neural network, Decision tree, Random forest, GBDT`.",
          "التعلم غير الخاضع للإشراف (`Unsupervised learning`): فرع `Clustering` (`K-means, Hierarchical clustering, Density-based clustering`) وفرع `Others` (`Correlation rule, PCA, GMM`)."
        ],
        whyOthersWrong: "• الاختيار (A): غلط لأن `Logistic regression` و `KNN` تحت التصنيف لا الانحدار، و `Linear regression` خاضع للإشراف لا تجميعاً، و `SVM` في التصنيف والانحدار معاً.\n• الاختيار (B): غلط لأنه خلط تماماً بين `Supervised` و `Unsupervised`.\n• الاختيار (D): غلط لأن `Naive Bayes` و `SVM` خاضعان للإشراف بينما `Correlation rule` و `GMM` غير خاضعين للإشراف."
      }
    },
    {
      num: 40,
      type: "mcq",
      questionEn: "In the canonical Hard-Margin SVM geometry shown on Slides 28–31, why are the two parallel margin hyperplanes written specifically as wᵀx + b = +1 and wᵀx + b = −1, and how does the half-margin γ (distance from decision boundary to one margin boundary) relate to the total margin width M?",
      options: {
        A: "Setting ±1 is a strict physical restriction that only works when features lie in [−1, +1]; the half-margin is γ = 2 / ||w|| and total margin is M = 4 / ||w||",
        B: "Using ±1 is canonical scaling: we can always rescale w and b without loss of generality so the closest points satisfy wᵀx + b = ±1; the half-margin (from wᵀx + b = 0 to either margin boundary) is γ = 1 / ||w||, so the total distance between the two margin boundaries is M = 2 / ||w||",
        C: "Setting ±1 forces ||w|| = 1 for every dataset; therefore M is always fixed at 2 and cannot be maximized",
        D: "The two margin boundaries are wᵀx + b = +||w|| and −||w||, giving a total margin width M = 2||w|| that is maximized by maximizing ||w||²"
      },
      answer: "B",
      hintAr: {
        questionExplain: "السؤال يشرح نقطة «التحجيم القياسي» (`Canonical scaling`, `Slide 30`) والفرق بين نصف الهامش (`γ = 1/||w||` الظاهر في رسم `Slides 28–29`) وبين عرض الهامش الكلي (`M = 2/||w||`, `Slides 28, 31`).",
        conceptClue: "تذكّر `Slide 30`: لماذا اخترنا `+1` و `−1` تحديداً؟ لأننا نقدر دايماً نعيد تحجيم `w` و `b` بنفس الثابت بدون تغيير الخط الهندسي (`Without loss of generality`)! وبما إن حد القرار `wᵀx + b = 0` يقع في المنتصف تماماً بين `+1` و `−1`، يبقى المسافة لكل طرف كام (`1/||w||`) والمسافة الكلية بين الطرفين كام (`2/||w||`)؟",
        watchOut: "فرّق في الامتحان بين «نصف الهامش» (`γ = 1 / ||w||` من خط القرار إلى أحد حدي الهامش) وبين «عرض الهامش الكلي» (`M = 2 / ||w||` بين حدي الهامش `+1` و `−1`)!"
      },
      whyEn: "Slides 28–31: Setting the closest samples to wᵀx + b = ±1 is canonical scaling (rescaling w and b without loss of generality); the distance from the decision boundary to each margin boundary is γ = 1/||w||, so total margin width is M = 2/||w||.",
      explanationAr: {
        questionExplain: "السؤال يوضح معنى `Canonical scaling` والربط الدقيق بين الرسم (`Slides 28–29`) والمعادلات (`Slides 30–31`).",
        summary: "اختيار `+1` و `−1` هو تحجيم قياسي (`Canonical scaling`) يمكن تطبيقه دائماً بإعادة تحجيم `w` و `b` دون فقدان العمومية؛ فتكون المسافة من حد القرار إلى كل حد هامش هي نصف الهامش `γ = 1 / ||w||`، وبذلك يكون عرض الهامش الكلي بين الحدين المتوازيين `M = 2 / ||w||`.",
        details: [
          "سبب اختيار `±1` (`Slide 30`): إذا كانت أقرب النقاط تحقق `|wᵀx + b| = c > 0`، يكفي قسمة `w` و `b` على `c` دون تغيير خط القرار `wᵀx + b = 0` لتصبح أقرب النقاط على `±1` بالضبط.",
          "نصف الهامش مقابل الهامش الكلي (`Slides 28–29, 31`): كما في الرسم البياني، المسافة العمودية من `wᵀx + b = 0` إلى `wᵀx + b = +1` هي `γ = 1 / ||w||`، وبالتماثل تكون المسافة الكلية بين `+1` و `−1` هي `M = 2 / ||w||`.",
          "تحويل الهدف (`Slide 31`): لتعظيم `M = 2 / ||w||` نصغّر `||w||²` (أو `½||w||²`) تحت قيود التصنيف الصحيح."
        ],
        whyOthersWrong: "• الاختيار (A): غلط لأن التحجيم القياسي ينطبق على أي نطاق للخصائص وليس `[−1, +1]`، ونصف الهامش `1/||w||` والهامش الكلي `2/||w||`.\n• الاختيار (C): غلط لأن التحجيم القياسي لا يجبر `||w|| = 1`، بل تتغير `||w||` حسب المسافة الهندسية الفعلية بين الفئتين.\n• الاختيار (D): غلط لأن حدي الهامش هما `±1` وليس `±||w||`، وعرض الهامش `2/||w||` لا `2||w||`."
      }
    },
    {
      num: 41,
      type: "mcq",
      questionEn: "In Hard-Margin SVM Solved Problem 2 (Slides 32 & 34–35), where w = (1, 1), b = −3, A(2, 2), B(3, 1), C(1, 1), E(2, 0) are Support Vectors and D(0, 0) lies strictly outside the margin (g(D) = −3), what happens to the optimal decision boundary if you retrain after removing D(0, 0) versus removing a Support Vector like C(1, 1)?",
      options: {
        A: "Removing D(0, 0) moves the decision boundary strongly toward Class −1, while removing C(1, 1) leaves the boundary unchanged",
        B: "Removing ANY point from the training set always leaves the SVM decision boundary completely unchanged",
        C: "Removing D(0, 0) makes the Hard-Margin SVM infeasible because every negative sample must lie on the boundary",
        D: "Removing D(0, 0) does NOT change the decision boundary at all (because it is not a Support Vector and lies outside the margin), whereas removing a Support Vector such as C(1, 1) can cause the decision boundary to move"
      },
      answer: "D",
      hintAr: {
        questionExplain: "السؤال يطبق قاعدة حذف العينات (`Slide 32`) مباشرةً على بيانات المسألة المحلولة `2` (`Slides 34–35`) للمقارنة بين حذف `D(0, 0)` وحذف `C(1, 1)`.",
        conceptClue: "ارجع لجدول `Slide 35`: النقطة `D(0, 0)` حالتها إيه (`Not a SV — outside margin`)؟ والنقطة `C(1, 1)` حالتها إيه (`Support Vector`)؟ دلوقتي طبّق جملة `Slide 32`: حذف أي نقطة غير داعمة لا يغيّر الحد، بينما حذف `Support Vector` يحرّك الحد!",
        watchOut: "تذكّر أن النقاط الداعمة (`Support Vectors`) فقط هي الأعمدة التي تثبّت موضع حد القرار — النقطة البعيدة `D(0, 0)` لا تساهم في تحديد الحد!"
      },
      whyEn: "Slides 32 & 35: Only Support Vectors determine the boundary; removing a non-SV like D(0,0) (outside the margin) does not change the decision boundary, whereas removing a Support Vector moves the boundary.",
      explanationAr: {
        questionExplain: "السؤال يختبر الفهم العملي للقاعدة الذهبية في `Slide 32` مطبقةً على جدول `Slide 35`.",
        summary: "حذف النقطة `D(0, 0)` لا يغيّر حد القرار إطلاقاً لأنها ليست `Support Vector` وتقع خارج الهامش (`g = −3 < −1`)، بينما حذف أحد متجهات الدعم مثل `C(1, 1)` قد يحرّك حد القرار ويغيّر الهامش.",
        details: [
          "دور النقطة `D(0, 0)` (`Slide 35`): `x₁ + x₂ = 0 ⟹ g(D) = −3 < −1`، أي تقع بعيداً خارج شريط الهامش، ويصرح السلايد بأنها `Does not affect the boundary`.",
          "دور متجهات الدعم (`Slide 32`): متجهات الدعم الواقعة على `wᵀx + b = ±1` هي الوحيدة التي تسند وتحدد حد القرار؛ فإذا حُذف أحدها يمكن أن يتزحزح الحد.",
          "ملاحظة هندسية: في حالة وجود أكثر من `Support Vector` على نفس الحافة، فقد يبقى الحد ثابتاً إذا كان هناك متجهات دعم كافية تمنع تحركه، أما في العموم فحذف `Support Vector` هو وحده القادر على تحريك الحد (كما في قاعدة `Slide 32`: `If you remove a support vector, the boundary moves`)."
        ],
        whyOthersWrong: "• الاختيار (A): غلط لأنه عكس تماماً أثر حذف `D` (غير داعمة) وحذف `C` (`Support Vector`).\n• الاختيار (B): غلط لأن حذف متجهات الدعم يغيّر حد القرار.\n• الاختيار (C): غلط لأن حذف عينة من البيانات القابلة للفصل خطياً لا يجعل المسألة مستحيلة الحل (`Infeasible`)."
      }
    },
    {
      num: 42,
      type: "mcq",
      questionEn: "If you multiply both parameters (w, b) of a canonical linear SVM by a positive constant k = 4 (as in Model 1: w = (1, 1), b = −2 versus Model 2: w = (4, 4), b = −8 on Slide 36), what happens to (1) the geometric decision boundary wᵀx + b = 0 and (2) the margin width M = 2 / ||w||?",
      options: {
        A: "The geometric decision boundary remains the EXACT same line (x₁ + x₂ = 2), while ||w|| multiplies by 4 and the formula M = 2 / ||w|| shrinks by a factor of 4 (from √2 ≈ 1.414 down to 2/√32 ≈ 0.354), making Model 1 (canonical form) preferable",
        B: "The geometric decision boundary shifts 4 units to the right, while the margin width M increases by a factor of 4",
        C: "Both the decision boundary and the margin width M stay completely identical because k cancels out in M = 2 / ||w||",
        D: "The decision boundary rotates by 90 degrees and ||w|| shrinks by a factor of 4"
      },
      answer: "A",
      hintAr: {
        questionExplain: "السؤال يختبر الأثر الرياضي والهندسي لضرب `(w, b)` في ثابت موجب `k = 4` كما حدث في المسألة المحلولة `4` (`Slide 36`).",
        conceptClue: "تحقق من معادلتين: (1) هل `4(x₁ + x₂ − 2) = 0` لها نفس مجموعة الحلول الهندسية لـ `x₁ + x₂ − 2 = 0`؟ (2) في صيغة الهامش `M = 2 / ||w||`، الثابت `4` يظهر في المقام `||4w|| = 4||w||` فقط ولا يظهر في البسط `2` — إذن ماذا يحدث لقيمة `M`؟",
        watchOut: "الثابت `k = 4` يختصر في معادلة الخط الصفري (`k(wᵀx + b) = 0`)، لكنه **لا يختصر** في صيغة الهامش `M = 2 / ||w||`!"
      },
      whyEn: "Slide 36 (Solved Problem 4): Scaling (w, b) by k = 4 preserves the geometric line x₁ + x₂ = 2, scales ||w|| by 4 (√2 → 4√2 = √32), and divides M = 2/||w|| by 4 (1.414 → 0.354), making Model 1 (canonical form) preferable.",
      explanationAr: {
        questionExplain: "السؤال يشرح الفكرة الرياضية العميقة خلف المسألة المحلولة `4` (`Slide 36`) ومربع الملاحظة (`Note`) فيها.",
        summary: "ضرب `(w, b)` في `4` يبقي خط القرار الهندسي كما هو تماماً (`x₁ + x₂ = 2`)، لكنه يضرب `||w||` في `4` فيصغّر الهامش المحسوب من `M = 2 / ||w||` إلى الرُبع (`1.414 → 0.354`)؛ ولذلك يُعد `Model 1` الصيغة القياسية الأفضل.",
        details: [
          "ثبات الخط الهندسي: `4x₁ + 4x₂ − 8 = 0 ⟺ 4(x₁ + x₂ − 2) = 0 ⟺ x₁ + x₂ = 2` (نفس الخط تماماً).",
          "تغيّر `||w||` والهامش `M`: يصبح `||w₂|| = 4||w₁|| = 4√2 = √32 ≈ 5.657`، وبالتالي `M₂ = 2 / (4√2) = M₁ / 4 ≈ 0.354` (بينما كان `M₁ = √2 ≈ 1.414`).",
          "السبب: حدي الهامش في الصيغة القياسية مثبتان عند `±1`، فالمتجه الأكبر `w₂` يضغط الشريط بين `w₂ᵀx + b₂ = +1` و `−1` ليصبح أضيق أربع مرات (مما يعكس خطر `Overfitting` أعلى عند `||w||` أكبر)."
        ],
        whyOthersWrong: "• الاختيار (B): غلط لأن الخط لا ينزاح والهامش ينقص لا يزيد.\n• الاختيار (C): غلط لأن `k = 4` لا يختصر في `M = 2 / ||w||` بل يقسم الهامش على `4`.\n• الاختيار (D): غلط لأن ضرب متجه في ثابت موجب لا يديره (`90°`) ولا يصغّر طوله بل يضربه في `4`."
      }
    },
    {
      num: 43,
      type: "mcq",
      questionEn: "Slide 37 highlights three imperfections commonly found in real-world datasets (especially images) that break Hard-Margin SVM. Which choice correctly defines all three and explains the exact failure mode of Hard-Margin SVM?",
      options: {
        A: "Noise (missing labels), Outliers (duplicate samples), and Overlapping classes (too many features); Hard-Margin SVM fails only by taking 5% longer to train",
        B: "Noise (infinite dimensions), Outliers (support vectors), and Overlapping classes (linearly separable groups); Hard-Margin SVM automatically ignores them",
        C: "Noise (random errors in measurements), Outliers (atypical samples that do not follow the pattern), and Overlapping classes (some samples of Class A mixed with Class B); Hard-Margin SVM requires strictly zero training errors so even ONE outlier can make the optimization problem infeasible",
        D: "Noise, Outliers, and Overlapping classes only occur in 1D datasets; Hard-Margin SVM handles all 2D image datasets with zero error"
      },
      answer: "C",
      hintAr: {
        questionExplain: "السؤال يراجع التعريفات الثلاثة لمشكلات البيانات الواقعية في `Slide 37` ولماذا ينهار أمامها `Hard-Margin SVM`.",
        conceptClue: "راجع النقاط الثلاث في `Slide 37`: `Noise` أخطاء عشوائية في القياسات، `Outliers` عينات شاذة لا تتبع النمط، `Overlapping classes` اختلاط بعض عينات `Class A` مع `Class B`. وتذكّر الكلمة المفتاحية لسبب فشل `Hard-Margin`: هل يتباطأ قليلاً أم تصبح مسألة التحسين «غير قابلة للحل» (`Infeasible`)؟",
        watchOut: "في `Hard-Margin SVM` يكفي وجود `Outlier` واحد فقط في الجانب الخطأ ليصبح إيجاد حل يحقق صفر أخطاء مستحيلاً رياضياً (`Infeasible`)!"
      },
      whyEn: "Slide 37: Real-world data contain Noise (random measurement errors), Outliers (atypical samples not following the pattern), and Overlapping classes (samples of Class A mixed with Class B); Hard-Margin SVM requires zero training errors so even one outlier can make optimization infeasible.",
      explanationAr: {
        questionExplain: "السؤال يثبّت التعريفات الحرفية الثلاثة وسبب استحالة حل `Hard-Margin SVM` في `Slide 37`.",
        summary: "العيوب الثلاثة هي: الضوضاء `Noise` (أخطاء عشوائية في القياسات)، والشواذ `Outliers` (عينات غير نمطية لا تتبع النمط)، وتداخل الفئات `Overlapping classes` (اختلاط بعض عينات فئة بالأخرى)؛ وبسبب اشتراط `Hard-Margin SVM` صفر أخطاء تدريب، يكفي شاذ واحد ليجعل مسألة التحسين مستحيلة الحل (`Infeasible`).",
        details: [
          "`Noise`: أخطاء عشوائية في القياسات (`Random errors in measurements`).",
          "`Outliers`: عينات غير نمطية لا تتبع النمط العام (`Atypical samples that do not follow the pattern`).",
          "`Overlapping classes`: اختلاط بعض عينات `Class A` مع `Class B`.",
          "النتيجة: يشترط `Hard-Margin SVM` صفر أخطاء تدريب (`Zero training errors`)، فوجود شاذ واحد يجعل القيود متناقضة وتصبح المسألة `Infeasible`، مما يفرض الانتقال إلى `Soft-Margin SVM`."
        ],
        whyOthersWrong: "• الاختيار (A): غلط في التعريفات الثلاثة، وفشل `Hard-Margin` ليس مجرد بطء بنسبة `5%` بل استحالة الحل (`Infeasible`).\n• الاختيار (B): غلط في التعريفات، و `Hard-Margin SVM` لا يتجاهل الشواذ.\n• الاختيار (D): غلط لأن `Slide 37` ينص صراحةً على أن البيانات الواقعية وخاصة الصور (`Especially images`) تعاني من هذه المشكلات الثلاث."
      }
    },
    {
      num: 44,
      type: "mcq",
      questionEn: "In Soft-Margin SVM with constraint yᵢ(wᵀxᵢ + b) ≥ 1 − ξᵢ and ξᵢ ≥ 0 (Slide 38), suppose three training points have functional margins y₁(wᵀx₁ + b) = +2.0, y₂(wᵀx₂ + b) = +0.4, and y₃(wᵀx₃ + b) = −0.5. What are their minimum required slack values (ξ₁, ξ₂, ξ₃) and classification statuses?",
      options: {
        A: "ξ₁ = 0 (misclassified), ξ₂ = 0.6 (misclassified), ξ₃ = 1.5 (correctly classified)",
        B: "ξ₁ = −1.0 (outside margin), ξ₂ = 0.4 (inside margin, correct), ξ₃ = 0.5 (inside margin, correct)",
        C: "ξ₁ = 0 (outside margin, correct), ξ₂ = 0.6 (misclassified because ξ₂ > 0), ξ₃ = 1.5 (misclassified)",
        D: "ξ₁ = 0 (correctly classified outside margin), ξ₂ = 0.6 (0 < ξ₂ < 1: inside margin band yet STILL correctly classified), ξ₃ = 1.5 (ξ₃ ≥ 1: misclassified)"
      },
      answer: "D",
      hintAr: {
        questionExplain: "السؤال يطبق قيد متغير التراخي `yᵢ(wᵀxᵢ + b) ≥ 1 − ξᵢ` مع `ξᵢ ≥ 0` (`Slide 38`) بالأرقام على ثلاث عينات لحساب `ξᵢ` وتحديد حالة كل عينة.",
        conceptClue: "من القيد `yᵢg(xᵢ) ≥ 1 − ξᵢ` و `ξᵢ ≥ 0` ينتج أن أصغر قيمة مطلوبة هي `ξᵢ = max(0, 1 − yᵢg(xᵢ))`! احسبها للقيم الثلاث `+2.0` و `+0.4` و `−0.5`، ثم راجع شروط `Slide 38`: متى تكون العينة «داخل الهامش ومصنّفة صح» ومتى تكون «مصنّفة خطأ»؟",
        watchOut: "فخان في هذا السؤال: (1) لا يمكن أن يكون `ξᵢ` سالباً أبداً لأن `ξᵢ ≥ 0`! (2) العينة التي لها `ξ₂ = 0.6` (`0 < ξ < 1`) ما زالت **مصنّفة صح** لأن `y₂g(x₂) = +0.4 > 0`!"
      },
      whyEn: "Slide 38: Minimum slack is ξᵢ = max(0, 1 − yᵢ(wᵀxᵢ + b)). For +2.0 → ξ₁ = 0 (outside margin, correct); for +0.4 → ξ₂ = 0.6 (0 < ξ₂ < 1: inside margin yet correctly classified); for −0.5 → ξ₃ = 1.5 (ξ₃ ≥ 1: misclassified).",
      explanationAr: {
        questionExplain: "السؤال يختبر الفهم الحسابي الدقيق لمتغير التراخي `ξᵢ` وحالاته الثلاث في `Slide 38`.",
        summary: "قيم التراخي الدنيا هي `ξ₁ = 0` (مصنّفة صح خارج الهامش)، و `ξ₂ = 0.6` (داخل شريط الهامش ولكنها ما زالت مصنّفة صح لأن `0 < ξ₂ < 1`)، و `ξ₃ = 1.5` (مصنّفة خطأ لأن `ξ₃ ≥ 1`).",
        details: [
          "القانون المستنتج من `yᵢg(xᵢ) ≥ 1 − ξᵢ` و `ξᵢ ≥ 0`: `ξᵢ = max(0, 1 − yᵢg(xᵢ))`.",
          "العينة الأولى (`+2.0`): `1 − 2.0 = −1.0` وبما أن `ξ ≥ 0` إذن `ξ₁ = 0` ← مصنّفة صح وخارج الهامش.",
          "العينة الثانية (`+0.4`): `ξ₂ = 1 − 0.4 = 0.6`؛ لأن `0 < 0.6 < 1` (و `y₂g(x₂) = +0.4 > 0`) فهي داخل الهامش لكنها «مصنّفة صح».",
          "العينة الثالثة (`−0.5`): `ξ₃ = 1 − (−0.5) = 1.5 ≥ 1` (و `y₃g(x₃) < 0`) فهي على الجانب الخاطئ ومصنّفة خطأ (`Misclassified`)."
        ],
        whyOthersWrong: "• الاختيار (A): غلط لأنه عكس تماماً حالات التصنيف الصحيح والخاطئ.\n• الاختيار (B): غلط لأن `ξ₁ = −1.0` يخالف الشرط `ξᵢ ≥ 0`، كما أخطأ في حساب `ξ₂` و `ξ₃`.\n• الاختيار (C): غلط لأنه اعتبر `ξ₂ = 0.6` مصنّفة خطأ بينما أي `0 < ξ < 1` تكون مصنّفة صح داخل الهامش."
      }
    },
    {
      num: 45,
      type: "mcq",
      questionEn: "In Lab Exercise 2 (Slide 62: Effect of C on the Iris dataset with C = 0.01 vs. C = 100) and Slides 38–40, how does changing C from 0.01 to 100 affect the margin width, regularization strength, outlier sensitivity, and number of Support Vectors?",
      options: {
        A: "C = 0.01 has weaker regularization, a narrower margin, and fewer support vectors; C = 100 has stronger regularization, a wider margin, and more support vectors",
        B: "C = 0.01 applies stronger regularization with a wider margin that tolerates more margin violations (resulting in MORE support vectors and higher robustness to outliers); C = 100 applies a much higher misclassification penalty with a narrower margin (resulting in FEWER support vectors, higher outlier sensitivity, and greater overfitting risk)",
        C: "Both C = 0.01 and C = 100 always yield the exact same number of support vectors because support vectors depend only on the kernel, never on C",
        D: "C is automatically learned during fit() to equalize the number of support vectors across all classes, so setting C = 0.01 or C = 100 has no effect"
      },
      answer: "B",
      hintAr: {
        questionExplain: "السؤال يغطي التمرين العملي الثاني (`Exercise 2: Effect of C`, `Slide 62`) بمقارنة `C = 0.01` مع `C = 100` من حيث عرض الهامش، التنظيم، وعدد الـ `Support Vectors`.",
        conceptClue: "تخيل شريط الهامش (`Margin band`): لما `C = 0.01` (صغير)، الشريط بيبقى «عريض/واسع» فبيدخل جواه وعلى حوافه نقط أكتر ← يبقى عدد الـ `Support Vectors` بيزيد ولا بيقل؟ ولما `C = 100` (كبير)، الشريط بيضيق أوي حوالين الحد ← يبقى عدد الـ `Support Vectors` بيبقى إيه؟",
        watchOut: "فخ شهير في الامتحان العملي: كثير من الطلاب يتوقعون أن `Large C` يعني `Support Vectors` أكثر — لكن العكس هو الصحيح! الشريط الأوسع (`Small C`) يحتضن عددًا أكبر من `Support Vectors`!"
      },
      whyEn: "Slides 38–40 & 62 (Exercise 2): Small C (0.01) enforces stronger regularization and a wider margin, allowing more points on/inside the margin (MORE support vectors); Large C (100) heavily penalizes violations, shrinking the margin (FEWER support vectors, more sensitive to outliers/overfitting).",
      explanationAr: {
        questionExplain: "السؤال يقدّم التحليل الكامل للتمرين العملي `Exercise 2` (`Slide 62`) وربطه بنظرية المعامل `C` (`Slides 38–40`).",
        summary: "عند `C = 0.01` يكون التنظيم أقوى والهامش أوسع فيشمل الشريط عدداً «أكبر» من متجهات الدعم (`More Support Vectors`) مع مقاومة أعلى للشواذ، بينما عند `C = 100` تشتد عقوبة الأخطاء فيضيق الهامش وينخفض عدد متجهات الدعم (`Fewer Support Vectors`) مع حساسية أكبر للشواذ وخطر `Overfitting`.",
        details: [
          "لماذا يزيد عدد الـ `Support Vectors` عند `C = 0.01`؟ في `Soft-Margin SVM` كل نقطة تقع على حافة الهامش أو داخله (أي `ξᵢ > 0`) تُعد `Support Vector`؛ ومع `C` صغير يتّسع الهامش كثيراً فتقع نقاط أكثر داخل الشريط فتزداد الـ `Support Vectors`.",
          "ماذا يحدث عند `C = 100`؟ يحاول النموذج بقوة تجنب أي انتهاك للهامش، فيضيق الشريط وتقل النقاط الداعمة (`Fewer SVs`)، ويزداد تركيزه على ملاءمة نقاط التدريب مما قد يرفع دقة التدريب لكنه يزيد خطر `Overfitting`.",
          "طبيعة `C`: يظل `C` معاملًا فائقًا يختاره المستخدم (`Hyperparameter`) لا تتعلمه الدالة `fit()` تلقائياً."
        ],
        whyOthersWrong: "• الاختيار (A): غلط لأنه عكس تماماً العلاقة بين `C` وقوة التنظيم وعرض الهامش وعدد متجهات الدعم.\n• الاختيار (C): غلط لأن `C` يؤثر مباشرة على عرض الشريط وبالتالي على عدد النقاط التي تصبح متجهات دعم.\n• الاختيار (D): غلط لأن `C` معامل فائق ثابت يمرره المستخدم إلى `SVC(C=...)` ولا يُتعلم أثناء `fit()`."
      }
    },
    {
      num: 46,
      type: "mcq",
      questionEn: "When mapping 2D concentric circles (red inner cluster surrounded by a blue outer ring) into 3D via the Kernel Trick (Slides 41, 44–45), why does SVM avoid computing φ(x) explicitly, and what does the separating boundary look like in the 3D space versus the original 2D space?",
      options: {
        A: "Data appear in SVM optimization ONLY as dot products xᵢᵀxⱼ, so K(xᵢ, xⱼ) = φ(xᵢ)ᵀφ(xⱼ) computes the higher-dimensional dot product without explicitly forming φ(x); the separator is a flat linear plane (decision surface) in 3D that projects back to a non-linear closed boundary in 2D",
        B: "SVM explicitly builds and stores every infinite-dimensional coordinate of φ(x) in RAM; the separator is curved in 3D and becomes a straight line in 2D",
        C: "Data appear in SVM optimization only as sums xᵢ + xⱼ, so K(xᵢ, xⱼ) = φ(xᵢ) + φ(xⱼ) avoids dot products completely",
        D: "The Kernel Trick maps 3D data down to 1D so that concentric circles collapse onto a single point"
      },
      answer: "A",
      hintAr: {
        questionExplain: "السؤال يربط بين الشكلين التوضيحيين في `Slides 44–45` (`2D → 3D` مع `Decision surface`) وبين الفكرة الرياضية لـ `Kernel Trick`.",
        conceptClue: "تذكّر شقّي الإجابة: (1) كيف تظهر العينات في مسألة تحسين `SVM`؟ فقط كـ «ضرب نقطي» (`xᵢᵀxⱼ`)، فالدالة `K(xᵢ, xⱼ) = φ(xᵢ)ᵀφ(xⱼ)` تغنينا عن حساب `φ(x)` صراحةً! (2) في `3D` الفاصل بيبقى مستوى «مسطح/خطي» (`Flat plane`)، ولما نرجّعه للـ `2D` بيظهر كإيه؟",
        watchOut: "لا تعكس الفضاءين: الحد يكون «خطياً/مستوياً» في الفضاء الأعلى أبعاداً (`3D`)، ويكون «غير خطي/منحنياً» في الفضاء الأصلي (`2D`)!"
      },
      whyEn: "Slides 41 & 44–45: Because SVM optimization uses data only through dot products xᵢᵀxⱼ, K(xᵢ, xⱼ) = φ(xᵢ)ᵀφ(xⱼ) computes the higher-dimensional inner product implicitly; a flat linear plane in 3D corresponds to a non-linear closed boundary in 2D.",
      explanationAr: {
        questionExplain: "السؤال يشرح الهندسة البصرية في `Slides 44–45` بجانب الصيغة الرياضية لـ `Kernel Trick`.",
        summary: "لأن البيانات تدخل في تحسين `SVM` كضرب نقطي `xᵢᵀxⱼ` فقط، تحسب النواة `K(xᵢ, xⱼ) = φ(xᵢ)ᵀφ(xⱼ)` الضرب النقطي في الفضاء الأعلى ضمنياً دون حساب `φ(x)` صراحةً؛ ويكون الفاصل مستوى خطياً مسطحاً (`Plane`) في `3D` يقابل حداً غير خطي مغلقاً في `2D`.",
        details: [
          "لماذا لا نحسب `φ(x)` صراحةً (`Slide 44`)؟ لأن حساب `φ(x)` قد يكون مكلفاً جداً أو مستحيلاً عند الأبعاد اللانهائية، بينما `K(xᵢ, xⱼ)` تُحسب مباشرة على المتجهين الأصليين.",
          "الهندسة البصرية (`Slides 44–45`): عند رفع الحلقات المتداخلة من `2D` إلى `3D` ترتفع الحلقة الخارجية لأعلى بينما يبقى المركز الأحمر أسفل، فيمكن فصلهم بسهولة بمستوى أفقي خطي مسطح (`Decision surface`) يظهر كدائرة/منحنى مغلق في `2D`."
        ],
        whyOthersWrong: "• الاختيار (B): غلط لأنه يناقض فكرة `Kernel Trick` وعكس شكل الحد بين `2D` و `3D`.\n• الاختيار (C): غلط لأن البيانات تدخل كضرب نقطي `xᵢᵀxⱼ` لا كجمع `xᵢ + xⱼ`.\n• الاختيار (D): غلط لأن التحويل يرفع الأبعاد (`2D → 3D`) لا يخفضها لـ `1D`."
      }
    },
    {
      num: 47,
      type: "mcq",
      questionEn: "In Lab Exercise 3 (Slide 63: comparing kernel='linear', kernel='rbf', and kernel='poly' with degree=3 on the Iris dataset) together with Slide 46 (Types of Kernels), which statement accurately compares these three kernels and their formulas?",
      options: {
        A: "Linear uses (xᵢᵀxⱼ + c)^d; Polynomial uses exp(−γ||xᵢ − xⱼ||²); RBF uses xᵢᵀxⱼ — and Polynomial always fails on curved boundaries",
        B: "All three kernels produce identical straight-line boundaries in the original feature space, differing only in execution speed",
        C: "Linear K = xᵢᵀxⱼ produces straight hyperplanes (strong on linearly/nearly-linearly separable data like Iris); Polynomial K = (xᵢᵀxⱼ + c)³ produces degree-3 curved boundaries (useful in image processing); RBF K = exp(−γ||xᵢ − xⱼ||²) is the default choice for highly non-linear data because it approximates any continuous function without prior knowledge of the data distribution",
        D: "RBF cannot classify linearly separable data like Iris, so only kernel='poly' achieves high accuracy on Iris"
      },
      answer: "C",
      hintAr: {
        questionExplain: "السؤال يربط بين التمرين العملي الثالث (`Exercise 3: Kernel Comparison`, `Slide 63`) وبين جدول أنواع النوى في `Slide 46`.",
        conceptClue: "راجع المعادلة والاستخدام لكل من الثلاث نوى في `Slide 46`: `Linear` (`xᵢᵀxⱼ`) للبيانات القابلة للفصل الخطي، `Polynomial` (`(xᵢᵀxⱼ + c)^d`) للحدود المنحنية ومعالجة الصور، و `RBF` (`exp(−γ||xᵢ − xⱼ||²)`) الخيار الافتراضي الأشهر لقدرته على تقريب أي دالة متصلة بدون معرفة مسبقة بتوزيع البيانات!",
        watchOut: "لاحظ في `Slide 53` أن نواة `RBF` نفسها حققت دقة `100%` على `Iris` — فهي ليست عاجزة عن البيانات الخطية بل تتفوق على الخطية وغير الخطية معاً!"
      },
      whyEn: "Slides 46, 53 & 63 (Exercise 3): Linear (xᵢᵀxⱼ) builds linear hyperplanes (strong on nearly linearly separable Iris); Polynomial ((xᵢᵀxⱼ+c)³) builds curved boundaries (image processing); RBF (exp(−γ||xᵢ−xⱼ||²)) is the popular default approximating any continuous function without prior distribution knowledge.",
      explanationAr: {
        questionExplain: "السؤال يغطي المقارنة الرياضية والعملية بين النوى الثلاث في `Slide 46` و `Exercise 3` (`Slide 63`).",
        summary: "تنتج `Linear` (`xᵢᵀxⱼ`) مستويات خطية مناسبة للبيانات شبه القابلة للفصل الخطي كـ `Iris`، وتنتج `Polynomial` (`(xᵢᵀxⱼ + c)³`) حدوداً منحنية مفيدة لمعالجة الصور، وتعد `RBF` (`exp(−γ||xᵢ − xⱼ||²)`) الخيار الافتراضي لقدرتها على تقريب أي دالة متصلة دون معرفة مسبقة بتوزيع البيانات.",
        details: [
          "`kernel='linear'`: صيغته `K(xᵢ, xⱼ) = xᵢᵀxⱼ`، أبسط وأسرع ويعطي دقة ممتازة على `Iris` لأن فئاتها شبه قابلة للفصل الخطي (`Setosa` منفصلة خطياً تماماً و `Versicolor/Virginica` شبه خطيتين).",
          "`kernel='poly' (degree=3)`: صيغته `K(xᵢ, xⱼ) = (xᵢᵀxⱼ + c)³`، يسمح بحدود منحنية من الدرجة الثالثة ويُستخدم في معالجة الصور (`Slide 46`).",
          "`kernel='rbf'`: صيغته `K(xᵢ, xⱼ) = exp(−γ||xᵢ − xⱼ||²)`، وهو الخيار الافتراضي والأكثر شيوعاً وحقق `100%` على `Iris` في `Slide 53`."
        ],
        whyOthersWrong: "• الاختيار (A): غلط لأنه خلط معادلات النوى الثلاث وادّعى فشل `Polynomial` على الحدود المنحنية.\n• الاختيار (B): غلط لأن `Polynomial` و `RBF` ينتجان حدوداً غير خطية منحنية في الفضاء الأصلي.\n• الاختيار (D): غلط لأن `RBF` حقق بالفعل دقة `100%` على `Iris` في `Slide 53` ويمكنه تقريب الحدود الخطية وغير الخطية."
      }
    },
    {
      num: 48,
      type: "mcq",
      questionEn: "When tuning an RBF-kernel SVM (Slides 47 & 59), you observe two diagnostic plots: Model X draws tiny isolated islands tightly hugging individual training points (near 100% training accuracy, poor test accuracy), while Model Y draws an overly smooth, almost-linear boundary that misses curved class patterns (low training and test accuracy). What caused Model X and Model Y?",
      options: {
        A: "Model X has γ TOO SMALL (large radius of influence → overfitting); Model Y has γ TOO LARGE (small radius of influence → underfitting)",
        B: "Both Model X and Model Y suffer from γ being too large, because large γ always causes underfitting",
        C: "The RBF parameter γ cannot affect boundary smoothness; both plots are caused solely by random_state",
        D: "Model X has γ TOO LARGE (each point has a very small, localized radius of influence → complex boundary → overfitting); Model Y has γ TOO SMALL (each point has a very large radius of influence → overly smooth, almost-linear boundary → underfitting)"
      },
      answer: "D",
      hintAr: {
        questionExplain: "السؤال بيختبر قدرتك التشخيصية على ربط شكل حد القرار في `RBF SVM` بقيمة المعامل `γ (gamma)` (`Slides 47 & 59`).",
        conceptClue: "افتكر العلاقة العكسية في `Slide 47` و `Slide 59`: لما كل نقطة تدريبية تأثيرها يبقى ضيق جداً ومحلي (`Small radius`)، الحد بيلف كجزر صغيرة حوالين كل نقطة (`Overfitting`) — ده بيحصل مع `Large γ` ولا `Small γ`؟ والعكس للحد الأملس جداً شبه الخطي (`Underfitting`)!",
        watchOut: "تذكّر دائماً: `Large γ` ⟺ نصف قطر صغير ⟺ حد معقد (`Overfitting`)؛ و `Small γ` ⟺ نصف قطر كبير ⟺ حد أملس شبه خطي (`Underfitting`)!"
      },
      whyEn: "Slides 47 & 59: Too-large γ gives a very small/localized radius of influence creating complex boundaries hugging training points (overfitting); too-small γ gives a large radius of influence creating an overly smooth, almost-linear boundary (underfitting).",
      explanationAr: {
        questionExplain: "السؤال يطبق جدول `Large Gamma vs. Small Gamma` (`Slide 47`) وشرح `Slide 59` في سيناريو تشخيص عملي.",
        summary: "النموذج `X` يعاني من `γ` «كبيرة جداً» (نصف قطر تأثير محلي صغير جداً ← حد معقد يلتف حول النقاط ← `Overfitting`)، بينما النموذج `Y` يعاني من `γ` «صغيرة جداً» (نصف قطر تأثير واسع جداً ← حد أملس شبه خطي ← `Underfitting`).",
        details: [
          "تشخيص `Model X` (`Large γ`, `Slides 47, 59`): كل نقطة تؤثر فقط في جوارها المباشر (`Very localized influence`)، فيحفظ النموذج نقاط التدريب كجزر معزولة ويضعف تعميمه على الاختبار (`Overfitting`).",
          "تشخيص `Model Y` (`Small γ`, `Slides 47, 59`): يتسع نصف قطر التأثير ليشمل مدىً واسعاً جداً فيصبح الحد أملساً شبه خطي (`Almost linear`) ويعجز عن التقاط الانحناءات الحقيقية (`Underfitting`)."
        ],
        whyOthersWrong: "• الاختيار (A): غلط لأنه عكس تماماً تأثير `Large γ` و `Small γ`.\n• الاختيار (B): غلط لأن `Large γ` يسبب `Overfitting` لا `Underfitting`.\n• الاختيار (C): غلط لأن `γ` هو المعامل الأساسي المتحكم في نعومة وتعقيد حد `RBF`."
      }
    },
    {
      num: 49,
      type: "mcq",
      questionEn: "Which set of mathematical properties is ALWAYS true for the RBF (Gaussian) kernel K(xᵢ, xⱼ) = exp(−γ ||xᵢ − xⱼ||²) with γ > 0 (Slides 46–48)?",
      options: {
        A: "K(x, x) = 0; K(xᵢ, xⱼ) grows toward +∞ as ||xᵢ − xⱼ|| increases; increasing γ increases K(xᵢ, xⱼ) for distinct points",
        B: "K(x, x) = 1 (maximum similarity for identical points); 0 < K(xᵢ, xⱼ) ≤ 1 for all inputs; K decreases monotonically toward 0 as ||xᵢ − xⱼ|| grows; and for any fixed nonzero distance, increasing γ makes K(xᵢ, xⱼ) smaller",
        C: "K(xᵢ, xⱼ) ranges from −1 to +1, equaling −1 for distant points and 0 for identical points",
        D: "K(xᵢ, xⱼ) equals 1 only when ||xᵢ − xⱼ|| = 1, and becomes negative whenever ||xᵢ − xⱼ||² > 1/γ"
      },
      answer: "B",
      hintAr: {
        questionExplain: "السؤال يفحص الخواص الرياضية الدقيقة لدالة نواة `RBF`: `K(xᵢ, xⱼ) = exp(−γ ||xᵢ − xⱼ||²)` مع `γ > 0` (`Slides 46–48`).",
        conceptClue: "جرّب تعوّض مباشرة: (1) لو `xᵢ = xⱼ` يبقى `||xᵢ − xⱼ||² = 0` ← قيمة `e⁰` كام؟ (2) الدالة الأسية `e^(−u)` لأي `u ≥ 0` هل ممكن تبقى سالبة أو أكبر من `1`؟ (3) لو ثبّتنا المسافة وكبّرنا `γ`، الأس السالب بيبقى أعمق في السالب ← يبقى `e^(−γd²)` بيكبر ولا بيصغر؟",
        watchOut: "الدالة الأسية `exp(…)` موجبة دائماً ولا تساوي سالباً أبداً؛ ولأن الأس `−γ||xᵢ − xⱼ||² ≤ 0` فقيمتها محصورة دائماً في `(0, 1]`!"
      },
      whyEn: "Slides 47–48: For γ > 0, exp(−γ||xᵢ − xⱼ||²) equals exp(0) = 1 when xᵢ = xⱼ, strictly lies in (0, 1], decays monotonically toward 0 as distance increases, and decreases when γ increases for any nonzero distance.",
      explanationAr: {
        questionExplain: "السؤال يختبر الفهم الرياضي لتفسير نواة `RBF` كمقياس تشابه (`Slides 47–48`).",
        summary: "لدالة نواة `RBF` مع `γ > 0`: `K(x, x) = 1` (تطابق تام)، وقيمتها محصورة دائماً في `(0, 1]`، وتتناقص باطراد نحو `0` كلما زادت المسافة، وتصغر أكثر كلما زادت `γ` لمسافة غير صفرية ثابتة.",
        details: [
          "التطابق (`xᵢ = xⱼ`): `||xᵢ − xⱼ||² = 0 ⟹ K = e⁰ = 1` (أقصى تشابه).",
          "النطاق `(0, 1]`: لأن `−γ||xᵢ − xⱼ||² ≤ 0`، تكون `0 < e^(−γ||xᵢ − xⱼ||²) ≤ 1` دائماً ولا تصبح سالبة أبداً.",
          "أثر زيادة المسافة أو زيادة `γ`: أي زيادة في `||xᵢ − xⱼ||²` أو في `γ` (عند مسافة موجبة) تجعل الأس أكثر سلبية فتقترب النواة أسرع من `0` (تشابه أقل)."
        ],
        whyOthersWrong: "• الاختيار (A): غلط لأن `e⁰ = 1` لا `0`، والدالة تتناقص مع المسافة وزيادة `γ` لا تتزايد.\n• الاختيار (C): غلط لأن `exp(…)` لا تأخذ قيماً سالبة (`−1`) أبداً، وهي تساوي `1` للتطابق لا `0`.\n• الاختيار (D): غلط لأنها تساوي `1` عند المسافة `0` لا `1`، ولا تصبح سالبة أبداً."
      }
    },
    {
      num: 50,
      type: "mcq",
      questionEn: "Suppose you are building a face recognition classifier for K = 10 students using Support Vector Machines via the One-vs-Rest (OvR) strategy described on Slide 49. How many binary SVMs must be trained, how is each SVM configured, and how is a new face image x classified?",
      options: {
        A: "Because SVM is inherently a binary classifier, OvR trains K = 10 separate binary SVMs where SVM k separates Student k (positive) against the other 9 students combined (negative); at test time, all 10 scores g₁(x), …, g₁₀(x) are computed and the predicted student is ŷ = arg max_k g_k(x)",
        B: "Because SVM is natively multiclass, OvR trains ONLY 1 single SVM that directly outputs the integer label 1 through 10",
        C: "OvR trains K − 1 = 9 binary SVMs comparing Student 1 against each other student, and predicts the class with the smallest score arg min_k g_k(x)",
        D: "OvR trains K² = 100 binary SVMs and averages their scores to pick the student closest to the mean"
      },
      answer: "A",
      hintAr: {
        questionExplain: "السؤال يطبق مثال الـ `10` طلاب (`K = 10 students`) المذكور صراحةً في `Slide 49` لشرح استراتيجية `One-vs-Rest (OvR)` في `Multiclass SVM`.",
        conceptClue: "تذكّر ثلاث حقائق من `Slide 49`: (1) `SVM` بطبيعته مصنف «ثنائي» (`Binary`)، (2) لـ `K` فئات ندرب `K` مصنفات ثنائية (كل مصنف: الطالب `k` ضد باقي الـ `9` طلاب معاً)، (3) عند الاختبار نحسب `g_k(x)` للكل ونختار الفئة صاحبة «أعلى» درجة (`arg max`).",
        watchOut: "لا تخلط بين عدد المصنفات في `OvR` (هو `K = 10`) وبين `1` أو `K − 1` أو `K²`!"
      },
      whyEn: "Slide 49: SVM is inherently binary; for K = 10 students, OvR trains K = 10 binary SVMs (SVM k separates Class k vs. the other 9 classes) and predicts ŷ = arg max_k g_k(x).",
      explanationAr: {
        questionExplain: "السؤال يراجع بالتفصيل مثال `K = 10 students` في `Slide 49` (`Multiclass SVM: One-vs-Rest`).",
        summary: "لأن `SVM` مصنف ثنائي بطبيعته، تدرب استراتيجية `OvR` عدد `K = 10` مصنفات `SVM` ثنائية (كل مصنف `k` يفصل الطالب `k` ضد الـ `9` طلاب الآخرين معاً)، وعند التنبؤ لصورة وجه جديدة نحسب الدرجات العشر `g₁(x), …, g₁₀(x)` ونختار `ŷ = arg max_k g_k(x)`.",
        details: [
          "طبيعة `SVM` (`Slide 49`): مصنف ثنائي بطبيعته (`Inherently a binary classifier`).",
          "التدريب في `OvR`: ندرّب `10` نماذج (`SVM 1`: الطالب `1` ضد `2..10`، `SVM 2`: الطالب `2` ضد `1, 3..10` ... حتى `SVM 10`).",
          "التنبؤ: تمر العينة الجديدة على جميع المصنفات الـ `10` وتفوز الفئة صاحبة أكبر درجة تمييز `g_k(x)`."
        ],
        whyOthersWrong: "• الاختيار (B): غلط لأن `SVM` ليس متعدد الفئات بطبيعته، واستراتيجية `OvR` لا تكتفي بنموذج واحد.\n• الاختيار (C): غلط لأن عدد المصنفات هو `K = 10` لا `9`، وقاعدة الاختيار هي `arg max` لا `arg min`.\n• الاختيار (D): غلط لأن عدد المصنفات في `OvR` هو `K = 10` لا `K² = 100`، ولا نختار الأقرب للمتوسط."
      }
    },
    {
      num: 51,
      type: "mcq",
      questionEn: "A team plans to deploy an SVM classifier and needs calibrated class probabilities alongside high accuracy on a small-to-medium dataset of high-dimensional face images where the number of features exceeds the number of samples (#features > #samples). According to Slide 50, what should the team know?",
      options: {
        A: "SVM fails whenever #features > #samples, and should only be used on massive multi-million-row low-dimensional tables where it trains fastest",
        B: "SVM natively outputs exact probabilities without any extra step and requires zero memory after training because Support Vectors are discarded",
        C: "This dataset fits SVM's sweet spot (small-to-medium, high-dimensional images, works well even when #features > #samples); however, SVM does NOT directly output probability estimates (it requires Platt scaling), stores Support Vectors in memory, is sensitive to kernel/hyperparameter tuning, and would become slow if the dataset grew very large",
        D: "SVM works well on face images ONLY with a Linear kernel and cannot use Platt scaling to obtain probabilities"
      },
      answer: "C",
      hintAr: {
        questionExplain: "السؤال يضعك في سيناريو هندسي حقيقي يختبر جدول `When to use SVM` و `Strengths / Weaknesses` في `Slide 50`.",
        conceptClue: "طابق مواصفات المشروع مع `Slide 50`: (1) بيانات صغيرة إلى متوسطة وعالية الأبعاد (صور وجوه) و `#features > #samples` ← هل دي نقطة قوة ولا ضعف في `SVM`؟ (2) لكنهم محتاجين «احتمالات» (`Probabilities`) ← هل `SVM` بيخرجها مباشرة ولا محتاج إيه؟ (3) وما هي قيود الذاكرة والسرعة؟",
        watchOut: "تذكّر اسم التقنية المذكورة حرفياً في `Slide 50` للحصول على احتمالات من `SVM` (`Platt scaling`)، ولا تنسَ أن `SVM` يتألق عندما `#features > #samples`!"
      },
      whyEn: "Slide 50: SVM is ideal for small-to-medium, high-dimensional datasets (e.g., face images) even when #features > #samples, but does not directly provide probabilities (requires Platt scaling), is memory-intensive (stores SVs), sensitive to kernel/hyperparameters, and slow on very large datasets.",
      explanationAr: {
        questionExplain: "السؤال يطبق عملياً كل صف من صفوف جدول نقاط القوة والضعف في `Slide 50`.",
        summary: "هذا المشروع يناسب تماماً منطقة قوة `SVM` (بيانات صغيرة إلى متوسطة، صور وجوه عالية الأبعاد، وحتى حين `#features > #samples`)، لكن يجب الانتباه إلى أن `SVM` لا يخرج احتمالات مباشرة (يحتاج `Platt scaling`)، ويستهلك ذاكرة لتخزين `Support Vectors`، وحساس لضبط النواة والمعاملات الفائقة، ويصبح بطيئاً لو كبرت البيانات جداً.",
        details: [
          "ملاءمة الحالة (`Slide 50`): ينصح السلايد بـ `SVM` تحديداً للبيانات الصغيرة إلى المتوسطة وعالية الأبعاد مثل `Face images`، ويثبت قوتها حتى عندما `#features > #samples`.",
          "الاحتمالات: `SVM` يعطي درجات مسافة `g(x)` لا احتمالات مباشرة؛ لتحويلها لاحتمالات نحتاج `Platt scaling`.",
          "قيود التشغيل: تخزين الـ `Support Vectors` يستهلك ذاكرة (`Memory-intensive`)، والتدريب يصبح بطيئاً جداً على البيانات الضخمة (`Very large datasets`)."
        ],
        whyOthersWrong: "• الاختيار (A): غلط لأنه عكس نقطتي القوة والضعف (`SVM` يعمل جيداً حين `#features > #samples` وهو بطيء على البيانات الضخمة جداً).\n• الاختيار (B): غلط لأن `SVM` لا يخرج احتمالات مباشرة ويحتاج تخزين الـ `Support Vectors` في الذاكرة.\n• الاختيار (D): غلط لأن `SVM` متعدد الاستخدامات بالنوى (كـ `RBF` و `Polynomial`) ويستخدم `Platt scaling` لإنتاج الاحتمالات."
      }
    },
    {
      num: 52,
      type: "mcq",
      questionEn: "In the Scikit-learn SVM & GridSearchCV workflow (Slides 51–61), which statement correctly summarizes the exact module imports, the role of refit=True, and how to diagnose Well-Fitted vs. Overfitting vs. Underfitting from Cross-Validation (CV) and Test scores?",
      options: {
        A: "SVC is imported from sklearn.metrics; refit=True trains the model on X_test; and low scores on BOTH CV and Test indicate severe overfitting",
        B: "GridSearchCV is imported from sklearn.svm; refit=True discards the best parameters; and any tiny gap like CV 0.95 vs. Test 0.93 proves severe overfitting",
        C: "train_test_split is imported from sklearn.datasets; refit=True skips cross-validation; and a huge gap like CV 0.98 vs. Test 0.65 indicates underfitting",
        D: "SVC comes from sklearn.svm, train_test_split & GridSearchCV from sklearn.model_selection, and accuracy_score & classification_report from sklearn.metrics; refit=True refits the winning hyperparameters on the full training set after CV; high CV & close Test (e.g., 0.95 vs. 0.93) = well-fitted, a much larger CV–Test gap = overfitting, and low scores on BOTH CV and Test = underfitting"
      },
      answer: "D",
      hintAr: {
        questionExplain: "السؤال يراجع ختام الجزء العملي (`Slides 51–61`): مسارات الاستيراد الصحيحة في `Scikit-learn`، دور `refit=True`، والقاعدة التشخيصية في `Slide 61` للتفريق بين `Well-fitted` و `Overfitting` و `Underfitting`.",
        conceptClue: "تأكد من ثلاث نقاط: (1) كل دالة جاية من أنهي وحدة في `sklearn` (`svm`, `model_selection`, `metrics`, `datasets`)؟ (2) `refit=True` بتعيد تدريب أفضل نموذج على كامل `X_train` بعد اختيار أحسن توليفة في `CV`؛ (3) في `Slide 61`: فجوة كبيرة بين `CV` و `Test` تعني إيه؟ وانخفاض الدرجتين معاً يعني إيه؟",
        watchOut: "لا تخلط بين بصمة الـ `Overfitting` (فجوة كبيرة بين `CV` و `Test`) وبصمة الـ `Underfitting` (انخفاض الدرجتين معاً على `CV` و `Test`)!"
      },
      whyEn: "Slides 51–56 & 60–61: SVC is from sklearn.svm; train_test_split and GridSearchCV from sklearn.model_selection; accuracy_score and classification_report from sklearn.metrics; refit=True refits the best model on the full training set; high CV & close Test = well-fitted, large gap = overfitting, both low = underfitting.",
      explanationAr: {
        questionExplain: "السؤال يجمع بين دقة كود `Scikit-learn` (`Slides 51–56`) وخلاصة التشخيص في المسألة المحلولة `8` (`Slides 60–61`).",
        summary: "يُستورد `SVC` من `sklearn.svm`، و `train_test_split` و `GridSearchCV` من `sklearn.model_selection`، و `accuracy_score` و `classification_report` من `sklearn.metrics`؛ ويعيد `refit=True` تدريب النموذج الأفضل على كامل مجموعة التدريب؛ وتشخيصياً: درجتان عاليتان بفجوة صغيرة = `Well-fitted`، فجوة كبيرة = `Overfitting`، ودرجتان منخفضتان معاً = `Underfitting`.",
        details: [
          "مسارات الاستيراد (`Slides 52 & 54`): `from sklearn.svm import SVC`، `from sklearn.datasets import load_iris`، `from sklearn.model_selection import train_test_split, GridSearchCV`، `from sklearn.metrics import classification_report, accuracy_score`.",
          "آلية `GridSearchCV` (`Slides 54–56`): يجرّب كل توليفة (`16` توليفة في المثال) عبر `5-Fold CV` على `X_train, y_train`، ويخزّن `grid.best_params_` و `grid.best_score_`، ثم بفضل `refit=True` يعيد تدريب النموذج الفائز على `100%` من `X_train, y_train`.",
          "قاعدة التشخيص (`Slide 61`): `Well-fitted` (مثل `CV = 0.95`, `Test = 0.93`)، `Overfitting` (فجوة كبيرة بين التدريب/`CV` والاختبار)، `Underfitting` (درجات منخفضة على كليهما معاً)."
        ],
        whyOthersWrong: "• الاختيار (A): غلط في مكان استيراد `SVC`، و `refit=True` لا يتدرب على `X_test`، وانخفاض الدرجتين معاً يعني `Underfitting` لا `Overfitting`.\n• الاختيار (B): غلط في مكان `GridSearchCV`، ودور `refit=True`، وفارق `0.02` طبيعي ويدل على تعميم جيد لا `Overfitting`.\n• الاختيار (C): غلط في مكان `train_test_split`، ودور `refit=True`، والفجوة الكبيرة (`0.98 vs 0.65`) تعني `Overfitting` لا `Underfitting`."
      }
    }
  ],
  problems: [
    {
      id: "6.1",
      kind: "notebook",
      slideRef: "Slide 8",
      shortLabelAr: "حساب نتيجة موجبة (SP 1)",
      titleEn: "Solved Problem 1: Calculate a Positive Discriminant Score",
      titleAr: "المسألة المحلولة 1: حساب نتيجة مميّزة موجبة وتصنيف العينة",
      givenEn: "Linear discriminant function g(x) = 2x₁ + x₂ − 5 with binary decision rule ŷ = +1 (Class A) if g(x) ≥ 0 and ŷ = −1 (Class B) if g(x) < 0. Sample: x₁ = 3, x₂ = 2.",
      requiredEn: "Calculate the discriminant score g(x) and determine the predicted class ŷ.",
      dataBlocks: [],
      formulas: [
        {
          labelEn: "Linear Discriminant Function & Binary Decision Rule",
          math: "g(x) = w₁x₁ + w₂x₂ + b;   ŷ = +1 if g(x) ≥ 0 (Class A),  ŷ = −1 if g(x) < 0 (Class B)",
          latex: "g(x) = w_1 x_1 + w_2 x_2 + b, \\qquad \\hat{y} = \\begin{cases} +1 & \\text{if } g(x) \\ge 0 \\;\\; (\\text{Class A}) \\\\ -1 & \\text{if } g(x) < 0 \\;\\; (\\text{Class B}) \\end{cases}",
          noteAr: "نحسب أولاً القيمة العددية `g(x)` بالتعويض المباشر، ثم نحدد الفئة من إشارة الناتج."
        }
      ],
      examSteps: [
        {
          titleEn: "Step 1: Substitute x₁ = 3 and x₂ = 2 into g(x)",
          textEn: "Substitute the sample coordinates into g(x) = 2x₁ + x₂ − 5 and evaluate:",
          math: "g(x) = 2(3) + 2 − 5 = 6 + 2 − 5 = 3",
          latex: "g(3, 2) = 2(3) + 2 - 5 = 6 + 2 - 5 = +3",
          table: null
        },
        {
          titleEn: "Step 2: Apply the Binary Decision Rule",
          textEn: "Since g(x) = +3 > 0 (positive score), the classifier assigns label +1 (Class A).",
          math: "g(x) = +3 > 0  ⇒  ŷ = +1  →  Class (A)",
          latex: "g(x) = +3 > 0 \\implies \\hat{y} = +1 \\longrightarrow \\text{Class (A)}",
          table: null
        }
      ],
      finalAnswerEn: "g(3, 2) = +3  ⇒  ŷ = +1  →  Class (A)",
      finalAnswerLatex: "g(3, 2) = +3 > 0 \\implies \\boxed{\\hat{y} = +1} \\longrightarrow \\text{Class (A)}",
      finalAnswerAr: "النتيجة موجبة وتساوي `+3`، إذن التنبؤ هو `ŷ = +1` وتُصنّف العينة ضمن `Class (A)`.",
      explanationAr: {
        overview: "هذه أول وأبسط مسألة تطبيقية على الدالة المميّزة الخطية (`Linear Discriminant Function`): نعوّض بإحداثيي النقطة `(x₁, x₂)` داخل المعادلة المعطاة ثم ننظر لإشارة الناتج فقط.",
        steps: [
          "نحدد معاملات الدالة: `w₁ = 2` و `w₂ = 1` و `b = −5`، وإحداثيات العينة: `x₁ = 3` و `x₂ = 2`.",
          "نعوّض مباشرة: `2(3) + 1(2) − 5 = 6 + 2 − 5 = +3`.",
          "بما أن `+3 ≥ 0` (موجبة)، نطبق قاعدة القرار فنحصل على `ŷ = +1` أي `Class (A)`."
        ],
        examTip: "تأكّد دائماً من ترتيب الإحداثيات `(x₁, x₂)` قبل الضرب في المعاملات، واكتب كلاً من قيمة `g(x)` والرمز الرقمي `ŷ = +1` واسم الفئة `Class (A)` في ورقة الامتحان."
      }
    },
    {
      id: "6.2",
      kind: "notebook",
      slideRef: "Slide 9",
      shortLabelAr: "حساب نتيجة سالبة (SP 2)",
      titleEn: "Solved Problem 2: Calculate a Negative Discriminant Score",
      titleAr: "المسألة المحلولة 2: حساب نتيجة مميّزة سالبة وتصنيف العينة",
      givenEn: "Linear discriminant function g(x) = 2x₁ + x₂ − 5. Sample: x = (1, 1) (so x₁ = 1, x₂ = 1).",
      requiredEn: "Calculate the discriminant score g(x) and determine the predicted class ŷ.",
      dataBlocks: [],
      formulas: [
        {
          labelEn: "Linear Discriminant Evaluation",
          math: "g(x) = 2x₁ + x₂ − 5;   g(x) < 0 ⇒ ŷ = −1 (Class B)",
          latex: "g(x) = 2x_1 + x_2 - 5, \\qquad g(x) < 0 \\implies \\hat{y} = -1 \\;\\; (\\text{Class B})",
          noteAr: "النتيجة السالبة (`g(x) < 0`) تقابل تلقائياً الفئة السالبة `−1` (`Class B`)."
        }
      ],
      examSteps: [
        {
          titleEn: "Step 1: Substitute x = (1, 1) into g(x)",
          textEn: "Plug x₁ = 1 and x₂ = 1 into the discriminant function:",
          math: "g(1, 1) = 2(1) + 1 − 5 = 2 + 1 − 5 = −2",
          latex: "g(1, 1) = 2(1) + 1 - 5 = 2 + 1 - 5 = -2",
          table: null
        },
        {
          titleEn: "Step 2: Apply the Decision Rule",
          textEn: "Since g(x) = −2 < 0 (negative score), the predicted class is −1 (Class B).",
          math: "g(x) = −2 < 0  ⇒  ŷ = −1  →  Class (B)",
          latex: "g(x) = -2 < 0 \\implies \\hat{y} = -1 \\longrightarrow \\text{Class (B)}",
          table: null
        }
      ],
      finalAnswerEn: "g(1, 1) = −2  ⇒  ŷ = −1  →  Class (B)",
      finalAnswerLatex: "g(1, 1) = -2 < 0 \\implies \\boxed{\\hat{y} = -1} \\longrightarrow \\text{Class (B)}",
      finalAnswerAr: "النتيجة سالبة وتساوي `−2`، إذن التنبؤ هو `ŷ = −1` وتُصنّف العينة ضمن `Class (B)`.",
      explanationAr: {
        overview: "تُظهر المسألة المحلولة `2` حالة العينة الواقعة في الجانب السالب من حد القرار، أي تحت وإلى يسار الخط `2x₁ + x₂ − 5 = 0`.",
        steps: [
          "نضع `x₁ = 1` و `x₂ = 1` في المعادلة `g(x) = 2x₁ + x₂ − 5`.",
          "نحسب: `2(1) + 1 − 5 = 3 − 5 = −2`.",
          "بما أن الناتج سالب (`−2 < 0`)، يكون القرار `ŷ = −1` أي `Class (B)`."
        ],
        examTip: "تذكّر ملحوظة `Slide 7`: الرمزان الرقميان `+1` و `−1` مجرد تسميات رياضية يمكن أن تمثل أي فئتين ثنائيتين مثل `Class A / Class B` أو `Spam / Not Spam`."
      }
    },
    {
      id: "6.3",
      kind: "notebook",
      slideRef: "Slide 10",
      shortLabelAr: "نقطة على حد القرار (SP 3)",
      titleEn: "Solved Problem 3: A Point on the Decision Boundary",
      titleAr: "المسألة المحلولة 3: نقطة تقع تماماً على حد القرار",
      givenEn: "Linear discriminant function g(x) = 2x₁ + x₂ − 5. Sample: x = (2, 1).",
      requiredEn: "Calculate g(x) and interpret the geometric location and decision for this point.",
      dataBlocks: [],
      formulas: [
        {
          labelEn: "Decision Boundary Condition",
          math: "Points on the decision boundary satisfy g(x) = w₁x₁ + w₂x₂ + b = 0",
          latex: "g(x) = w_1 x_1 + w_2 x_2 + b = 0 \\iff x \\text{ lies on the decision boundary}",
          noteAr: "أي نقطة تجعل قيمة الدالة المميّزة صفراً بالضبط تقع مباشرةً على حد القرار."
        }
      ],
      examSteps: [
        {
          titleEn: "Step 1: Substitute x = (2, 1) into g(x)",
          textEn: "Evaluate g(x) at x₁ = 2 and x₂ = 1:",
          math: "g(2, 1) = 2(2) + 1 − 5 = 4 + 1 − 5 = 0",
          latex: "g(2, 1) = 2(2) + 1 - 5 = 4 + 1 - 5 = 0",
          table: null
        },
        {
          titleEn: "Step 2: Interpret Zero Score",
          textEn: "Because the score equals zero exactly, the sample lies directly on the decision boundary separating Class A (+1) and Class B (−1).",
          math: "g(2, 1) = 0  ⇒  Point lies exactly on the decision boundary",
          latex: "g(2, 1) = 0 \\implies \\text{Point lies exactly on the decision boundary}",
          table: null
        }
      ],
      finalAnswerEn: "g(2, 1) = 0 ⇒ The point lies exactly on the decision boundary (Slide 10 writes boxed ŷ = 0).",
      finalAnswerLatex: "g(2, 1) = 0 \\implies \\boxed{\\hat{y} = 0}\\quad (\\text{lies exactly on the decision boundary})",
      finalAnswerAr: "النتيجة تساوي `0` تماماً، لذا تقع النقطة `(2, 1)` بالضبط على حد القرار (`Decision boundary`).",
      explanationAr: {
        overview: "تُبيّن المسألة المحلولة `3` الحالة الحدية الثالثة بجانب الموجب والسالب: عندما يساوي `g(x)` صفراً بالضبط تكون النقطة على الخط الفاصل نفسه بين الفئتين.",
        steps: [
          "نعوّض بـ `x₁ = 2` و `x₂ = 1` في `g(x) = 2x₁ + x₂ − 5`.",
          "الناتج: `2(2) + 1 − 5 = 4 + 1 − 5 = 0`.",
          "بما أن الناتج يساوي صفراً، فالقرار الهندسي أن النقطة تقع تماماً على حد القرار (`Decision boundary`)."
        ],
        examTip: "لاحظ فرقاً لطيفاً بين `Slide 7` و `Slide 10`: في `Slide 7` القاعدة البرمجية وضعت `≥ 0` لصالح `+1` كقاعدة كسر تعادل، بينما `Slide 10` يركّز على المعنى الهندسي للصفر ويكتب `ŷ = 0` ثم يصرّح: `The point lies exactly on the decision boundary`. اكتب في الامتحان: `g(x) = 0 ⇒ on the decision boundary` فتأخذ الدرجة كاملة!"
      }
    },
    {
      id: "6.4",
      kind: "notebook",
      slideRef: "Slide 12",
      shortLabelAr: "تصنيف نقطة بالحد (SP 6)",
      titleEn: "Solved Problem 6: Classify a Point Using the Decision Boundary (Two Methods)",
      titleAr: "المسألة المحلولة 6: تصنيف نقطة باستخدام حد القرار (طريقتان: جبرية وهندسية)",
      givenEn: "Linear discriminant function g(x) = 2x₁ + x₂ − 5 (decision boundary x₂ = 5 − 2x₁) and sample x = (3, 2).",
      requiredEn: "Classify x = (3, 2) using BOTH Method 1 (direct discriminant score) and Method 2 (vertical and horizontal geometric comparison against the boundary line).",
      dataBlocks: [],
      formulas: [
        {
          labelEn: "Method 1 (Algebraic) & Method 2 (Boundary Equations)",
          math: "g(x) = 2x₁ + x₂ − 5;   Boundary: x₂ = 5 − 2x₁   ⇔   x₁ = (5 − x₂) / 2",
          latex: "g(x) = 2x_1 + x_2 - 5, \\qquad x_2 = 5 - 2x_1 \\iff x_1 = \\frac{5 - x_2}{2}",
          noteAr: "الطريقة الأولى تحسب `g(x)` مباشرة، والطريقة الثانية تقارن إحداثيات النقطة رأسياً (`x₂`) وأفقياً (`x₁`) مع إحداثيات الخط."
        }
      ],
      examSteps: [
        {
          titleEn: "Method 1: Direct Discriminant Score",
          textEn: "Evaluate g(x) directly at x = (3, 2):",
          math: "g(3, 2) = 2(3) + 2 − 5 = 3 > 0  ⇒  Predicted class = +1",
          latex: "g(3, 2) = 2(3) + 2 - 5 = 3 > 0 \\implies \\hat{y} = +1",
          table: null
        },
        {
          titleEn: "Method 2 — Vertical Comparison (fix x₁ = 3)",
          textEn: "Find the boundary height x₂ at x₁ = 3, then compare with the point's coordinate x₂ = 2:",
          math: "At x₁ = 3:  x₂_boundary = 5 − 2(3) = −1.   Since 2 > −1, the point is ABOVE the boundary.",
          latex: "\\text{At } x_1 = 3: \\quad x_{2,\\text{boundary}} = 5 - 2(3) = -1. \\qquad \\text{Since } 2 > -1 \\implies \\text{point is ABOVE the boundary.}",
          table: null
        },
        {
          titleEn: "Method 2 — Horizontal Comparison (fix x₂ = 2)",
          textEn: "Find the boundary position x₁ at x₂ = 2, then compare with the point's coordinate x₁ = 3:",
          math: "At x₂ = 2:  x₁_boundary = (5 − 2) / 2 = 1.5.   Since 3 > 1.5, the point is to the RIGHT of the boundary.",
          latex: "\\text{At } x_2 = 2: \\quad x_{1,\\text{boundary}} = \\frac{5 - 2}{2} = 1.5. \\qquad \\text{Since } 3 > 1.5 \\implies \\text{point is to the RIGHT of the boundary.}",
          table: null
        },
        {
          titleEn: "Step 4: Combine Geometric Region with Class Sign",
          textEn: "For 2x₁ + x₂ − 5 = 0 (both weights positive), the region above and to the right of the line corresponds to positive scores g(x) > 0 → Class +1.",
          math: "Above and to the right of 2x₁ + x₂ − 5 = 0  ⇒  g(x) > 0  ⇒  Class +1",
          latex: "\\text{Above and to the right of } 2x_1 + x_2 - 5 = 0 \\implies g(x) > 0 \\implies \\text{Class } +1",
          table: null
        }
      ],
      finalAnswerEn: "Predicted class = +1 (both Method 1: g = +3 > 0 and Method 2: point lies above x₂ = −1 and to the right of x₁ = 1.5).",
      finalAnswerLatex: "\\text{Method 1: } g(3,2)=+3>0, \\quad \\text{Method 2: } (2 > -1\\text{ above},\\; 3 > 1.5\\text{ right}) \\implies \\boxed{\\text{Class } +1}",
      finalAnswerAr: "الطريقتان تطابقان نفس النتيجة: النقطة `(3, 2)` تقع «فوق وإلى يمين» حد القرار، وتنتمي إلى `Class +1`.",
      explanationAr: {
        overview: "تعلّمنا المسألة المحلولة `6` (`Slide 12`) كيف نتحقق هندسياً من موقع أي نقطة بالنسبة لخط القرار بدون حتى رسم دقيق، عن طريق المقارنة الرأسية والأفقية، ومطابقتها مع التعويض الجبري.",
        steps: [
          "في الطريقة الأولى (`Method 1`): نعوّض مباشرة فنجد `g(3, 2) = 2(3) + 2 − 5 = 3 > 0` ← إذن `Class +1`.",
          "في المقارنة الرأسية (`Vertical Comparison`): نثبّت `x₁ = 3` على الخط `x₂ = 5 − 2x₁` فتطلع قيمة الخط `−1`؛ ولأن إحداثي نقطتنا `x₂ = 2 > −1` فهي «فوق» الخط.",
          "في المقارنة الأفقية (`Horizontal Comparison`): نثبّت `x₂ = 2` في `x₁ = (5 − x₂)/2` فتطلع قيمة الخط `1.5`؛ ولأن إحداثي نقطتنا `x₁ = 3 > 1.5` فهي «إلى يمين» الخط.",
          "لأن معاملي `x₁` و `x₂` موجبان (`+2, +1`)، فالمنطقة فوق ويمين الخط تقابل `g(x) > 0` أي `Class +1`."
        ],
        examTip: "انتبه للإشارة السالبة في `5 − 2(3) = −1`، وتذكّر أن قاعدة «فوق ويمين = موجب» تصح حين يكون معامل `x₂` موجباً (مثل `+1` هنا)؛ أما لو كان معامل `x₂` سالباً فالأضمن دائماً اختبار نقطة مرجعية كـ `(0, 0)` بالتعويض في `g(x)`!"
      }
    },
    {
      id: "6.5",
      kind: "notebook",
      slideRef: "Slides 13–14",
      shortLabelAr: "اشتقاق حد القرار والمقاطع (SP 4)",
      titleEn: "Solved Problem 4 & General Linear Boundary: Deriving Decision Boundaries",
      titleAr: "المسألة المحلولة 4 والحد الخطي العام: اشتقاق معادلة حد القرار والميل ونقاط التقاطع",
      givenEn: "Part A (Slide 13, Solved Problem 4): g(x) = 2x₁ + x₂ − 5. Part B (Slide 14, General Linear Boundary): g(x) = 3x₁ − 2x₂ + 6.",
      requiredEn: "For each discriminant function, set g(x) = 0, rearrange into slope-intercept form (x₂ in terms of x₁), identify slope and vertical intercept, and find both axis intercepts to plot the boundary.",
      dataBlocks: [],
      formulas: [
        {
          labelEn: "General 2D Linear Boundary in Slope-Intercept Form",
          math: "w₁x₁ + w₂x₂ + b = 0  ⇒  x₂ = −(w₁ / w₂)x₁ − (b / w₂),   slope = −w₁ / w₂,   vertical intercept = −b / w₂",
          latex: "w_1 x_1 + w_2 x_2 + b = 0 \\implies x_2 = -\\frac{w_1}{w_2} x_1 - \\frac{b}{w_2}",
          noteAr: "لرسم أي خط قرار في `2D`، نساوي الدالة بالصفر ثم نجد نقطتي التقاطع مع المحورين (`x₁ = 0` ثم `x₂ = 0`)."
        }
      ],
      examSteps: [
        {
          titleEn: "Part A (Slide 13 — SP 4): Set g(x) = 0 and Rearrange",
          textEn: "For g(x) = 2x₁ + x₂ − 5, set the score to zero and solve for x₂:",
          math: "2x₁ + x₂ − 5 = 0  ⇒  x₂ = 5 − 2x₁   (slope = −2, vertical intercept = 5)",
          latex: "2x_1 + x_2 - 5 = 0 \\implies x_2 = 5 - 2x_1 \\quad (\\text{slope } m = -2,\\; \\text{vertical intercept} = 5)",
          table: null
        },
        {
          titleEn: "Part A — Find Both Axis Intercepts & Regions",
          textEn: "Compute the x₂-intercept (set x₁ = 0) and x₁-intercept (set x₂ = 0):",
          math: "x₁ = 0 ⇒ x₂ = 5 → (0, 5);   x₂ = 0 ⇒ 2x₁ = 5 ⇒ x₁ = 2.5 → (2.5, 0)",
          latex: "\\begin{aligned} x_1 = 0 &\\implies x_2 = 5 \\longrightarrow \\text{Point 1: } (0, 5) \\\\ x_2 = 0 &\\implies 2x_1 = 5 \\implies x_1 = 2.5 \\longrightarrow \\text{Point 2: } (2.5, 0) \\end{aligned}",
          table: null
        },
        {
          titleEn: "Part B (Slide 14 — General Linear Boundary): Set g(x) = 0 and Rearrange",
          textEn: "For g(x) = 3x₁ − 2x₂ + 6, isolate −2x₂ and divide both sides carefully by −2:",
          math: "3x₁ − 2x₂ + 6 = 0  ⇒  −2x₂ = −3x₁ − 6  ⇒  x₂ = 1.5x₁ + 3",
          latex: "3x_1 - 2x_2 + 6 = 0 \\implies -2x_2 = -3x_1 - 6 \\implies \\boxed{x_2 = 1.5x_1 + 3}",
          table: null
        },
        {
          titleEn: "Part B — Slope Interpretation & Axis Intercepts",
          textEn: "The positive slope (+1.5) means the line goes upwards from left to right, with vertical intercept 3. Find both intercepts:",
          math: "x₁ = 0 ⇒ x₂ = 3 → (0, 3);   x₂ = 0 ⇒ 1.5x₁ = −3 ⇒ x₁ = −2 → (−2, 0)",
          latex: "\\begin{aligned} x_1 = 0 &\\implies x_2 = 3 \\longrightarrow \\text{Point 1: } (0, 3) \\\\ x_2 = 0 &\\implies 1.5x_1 = -3 \\implies x_1 = -2 \\longrightarrow \\text{Point 2: } (-2, 0) \\end{aligned}",
          table: {
            type: "table",
            headers: [
              "Boundary",
              "Slope-Intercept Form",
              "Slope",
              "x₂-Intercept",
              "x₁-Intercept"
            ],
            rows: [
              [
                "Part A (Slide 13): 2x₁ + x₂ − 5 = 0",
                "x₂ = −2x₁ + 5",
                "−2 (downwards)",
                "(0, 5)",
                "(2.5, 0)"
              ],
              [
                "Part B (Slide 14): 3x₁ − 2x₂ + 6 = 0",
                "x₂ = 1.5x₁ + 3",
                "+1.5 (upwards)",
                "(0, 3)",
                "(−2, 0)"
              ]
            ]
          }
        }
      ],
      finalAnswerEn: "Part A: x₂ = 5 − 2x₁ through (0, 5) and (2.5, 0) [above/right = Class +1, below/left = Class −1]. Part B: x₂ = 1.5x₁ + 3 (slope +1.5 upwards, intercept 3) through (0, 3) and (−2, 0).",
      finalAnswerLatex: "\\text{Part A: } x_2 = 5 - 2x_1\\;\\text{via }(0,5),(2.5,0); \\qquad \\text{Part B: } x_2 = 1.5x_1 + 3\\;\\text{via }(0,3),(-2,0)",
      finalAnswerAr: "الجزء الأول (`Slide 13`): الخط `x₂ = 5 − 2x₁` ويمر بـ `(0, 5)` و `(2.5, 0)`؛ الجزء الثاني (`Slide 14`): الخط `x₂ = 1.5x₁ + 3` بميل موجب `+1.5` (يصعد لأعلى من اليسار لليمين) ويمر بـ `(0, 3)` و `(−2, 0)`.",
      explanationAr: {
        overview: "تُدرّبك هاتان المسألتان (`Slides 13–14`) على المهارة الأساسية لاشتقاق ورسم أي حد قرار خطي في `2D` من معادلة `g(x)` بمعلومية الميل ونقطتي التقاطع مع المحورين.",
        steps: [
          "في الجزء الأول (`2x₁ + x₂ − 5 = 0`): ننقل `2x₁` و `−5` فينتج `x₂ = 5 − 2x₁`، ومنها عند `x₁ = 0` نجد `(0, 5)` وعند `x₂ = 0` نجد `(2.5, 0)`، وأي نقطة فوق ويمين الخط تعطي `g(x) > 0` (`Class +1`).",
          "في الجزء الثاني (`3x₁ − 2x₂ + 6 = 0`): نعزل `−2x₂ = −3x₁ − 6` ثم نقسم الطرفين على `−2` بدقة (السالب على السالب = موجب!) فينتج `x₂ = 1.5x₁ + 3`.",
          "الميل الموجب `+1.5` معناه أن الخط يصعد لأعلى كلما تحركنا من اليسار لليمين، ومقطعه الرأسي `3` عند `(0, 3)`، وبوضع `x₂ = 0` نحصل على `x₁ = −2` أي `(−2, 0)`."
        ],
        examTip: "انتبه لفخين شهيرين جداً: (1) عند القسمة على معامل `x₂` السالب (`−2`) تتحول الإشارات السالبة إلى موجبة! (2) عند كتابة نقطتي التقاطع اكتب الإحداثي الأول `x₁` ثم الثاني `x₂` دائماً، فلا تخلط بين `(0, 5)` و `(5, 0)`."
      }
    },
    {
      id: "6.6",
      kind: "notebook",
      slideRef: "Slide 15",
      shortLabelAr: "تصنيف متعدد الفئات (arg max)",
      titleEn: "Multiclass Discriminant Functions Example (K Classes)",
      titleAr: "مثال الدوال المميّزة متعددة الفئات (قاعدة arg max)",
      givenEn: "A 3-class classification problem (K = 3) with one linear discriminant function per class: g₁(x), g₂(x), g₃(x). For a test sample x, the computed scores are g₁(x) = 2, g₂(x) = 8, and g₃(x) = 5.",
      requiredEn: "Determine the predicted class ŷ using the multiclass decision rule and explain the difference between max and arg max.",
      dataBlocks: [
        {
          type: "table",
          headers: [
            "Class Index k",
            "Discriminant Function",
            "Computed Score g_k(x)"
          ],
          rows: [
            [
              "Class 1",
              "g₁(x)",
              "2"
            ],
            [
              "Class 2",
              "g₂(x)",
              "8  (Highest)"
            ],
            [
              "Class 3",
              "g₃(x)",
              "5"
            ]
          ]
        }
      ],
      formulas: [
        {
          labelEn: "Multiclass Discriminant Decision Rule",
          math: "ŷ = arg max_{k ∈ {1, ..., K}} g_k(x)",
          latex: "\\hat{y} = \\arg\\max_{k \\in \\{1, \\dots, K\\}} g_k(x)",
          noteAr: "في التصنيف متعدد الفئات نعرّف دالة مميّزة لكل فئة، وتقسم عدة مستويات فائقة الفضاء إلى `K` مناطق، ونختار رقم الفئة (`k`) صاحبة أعلى درجة."
        }
      ],
      examSteps: [
        {
          titleEn: "Step 1: Compare All Class Scores",
          textEn: "Compare the three discriminant scores produced for sample x:",
          math: "g₁(x) = 2,   g₂(x) = 8,   g₃(x) = 5   ⇒   max_k g_k(x) = 8",
          latex: "g_1(x) = 2, \\quad g_2(x) = 8, \\quad g_3(x) = 5 \\implies \\max_k g_k(x) = 8",
          table: null
        },
        {
          titleEn: "Step 2: Apply arg max to Select the Winning Class Index",
          textEn: "Because arg max returns the class index k whose score is largest (not the score 8 itself), and g₂(x) = 8 is the largest score:",
          math: "ŷ = arg max_k g_k(x) = Class 2",
          latex: "\\hat{y} = \\arg\\max_{k \\in \\{1,2,3\\}} g_k(x) = 2 \\longrightarrow \\text{Class } 2",
          table: null
        }
      ],
      finalAnswerEn: "Maximum score = 8 (from g₂(x)) ⇒ Predicted class ŷ = Class 2.",
      finalAnswerLatex: "\\max_k g_k(x) = 8 \\implies \\boxed{\\hat{y} = \\text{Class } 2}",
      finalAnswerAr: "أكبر درجة هي `8` وأنتجتها الدالة الثانية `g₂(x)`، ولذلك يكون التنبؤ بـ `arg max` هو `Class 2`.",
      explanationAr: {
        overview: "يعمّم هذا المثال (`Slide 15`) الدالة المميّزة الخطية من فئتين فقط إلى `K` فئات، حيث نعرّف دالة منفصلة لكل فئة فتقسم عدة خطوط/مستويات فائقة الفضاء إلى `K` مناطق.",
        steps: [
          "نحسب درجة العينة في كل دالة فئة: `g₁ = 2` و `g₂ = 8` و `g₃ = 5`.",
          "نبحث عن أكبر قيمة رقمية (`max = 8`) ثم نرجع **رقم الفئة** التي حققتها (`arg max = Class 2`)."
        ],
        examTip: "احذر من خطأ متكرر في الامتحان: لا تكتب الإجابة `ŷ = 8`! الرقم `8` هو قيمة `max`، أما المطلوب في `arg max` فهو اسم/رقم الفئة الفائزة أي `Class 2`."
      }
    },
    {
      id: "6.7",
      kind: "notebook",
      slideRef: "Slides 17–19",
      shortLabelAr: "تحديث Perceptron لعينة موجبة (SP 9)",
      titleEn: "Solved Problem 9: One Perceptron Weight & Bias Update (Positive Sample)",
      titleAr: "المسألة المحلولة 9: خطوة تحديث واحدة لخوارزمية Perceptron (عينة موجبة y = +1)",
      givenEn: "Perceptron with initial weights w = (0, 0), initial bias b = −1, learning rate η = 1, and a training sample x = (2, 1) with true label y = +1. (Note from Slide 17: dot product example for w = [2, 3]ᵀ, x = [4, 5]ᵀ is wᵀx = 2×4 + 3×5 = 23.)",
      requiredEn: "Calculate the initial score and prediction, check if the sample is misclassified, update w and b, and verify the updated prediction g_new(x).",
      dataBlocks: [],
      formulas: [
        {
          labelEn: "Perceptron Score, Prediction & Update Rules (Slides 17–18)",
          math: "g(x) = wᵀx + b;   ŷ = sign(g(x));   If misclassified:  w_new = w_old + ηyx,   b_new = b_old + ηy",
          latex: "g(x) = w^\\top x + b, \\qquad w_{\\text{new}} = w_{\\text{old}} + \\eta y x, \\qquad b_{\\text{new}} = b_{\\text{old}} + \\eta y",
          noteAr: "نحدّث `w` و `b` فقط إذا كان التنبؤ `ŷ ≠ y`؛ وبما أن `y ∈ {−1, +1}` فإشارة `y` تضبط اتجاه التصحيح تلقائياً."
        }
      ],
      examSteps: [
        {
          titleEn: "Step 1: Calculate the Initial Score g(x)",
          textEn: "Evaluate g(x) = wᵀx + b with w = (0, 0), b = −1, and x = (2, 1):",
          math: "g(x) = 0(2) + 0(1) − 1 = −1",
          latex: "g(x) = 0(2) + 0(1) - 1 = -1",
          table: null
        },
        {
          titleEn: "Step 2: Determine the Initial Prediction & Check Classification",
          textEn: "Since g(x) = −1 < 0, the initial prediction is ŷ = −1. Because the true label is y = +1, the sample is MISCLASSIFIED (an update is required).",
          math: "g(x) = −1 < 0  ⇒  ŷ = −1 ≠ y (+1)  ⇒  Misclassified!",
          latex: "g(x) = -1 < 0 \\implies \\hat{y} = -1 \\neq +1 \\quad (\\text{Misclassified})",
          table: null
        },
        {
          titleEn: "Step 3: Update the Weight Vector w",
          textEn: "Apply w_new = w_old + ηyx with η = 1, y = +1, x = (2, 1):",
          math: "w_new = (0, 0) + 1(+1)(2, 1) = (2, 1)",
          latex: "w_{\\text{new}} = (0, 0) + 1(+1)(2, 1) = \\boxed{(2, 1)}",
          table: null
        },
        {
          titleEn: "Step 4: Update the Bias b",
          textEn: "Apply b_new = b_old + ηy:",
          math: "b_new = −1 + 1(+1) = 0",
          latex: "b_{\\text{new}} = -1 + 1(+1) = \\boxed{0}",
          table: null
        },
        {
          titleEn: "Step 5: Verify the Perceptron Update",
          textEn: "Recompute the score for x = (2, 1) using w_new = (2, 1) and b_new = 0:",
          math: "g_new(x) = 2(2) + 1(1) + 0 = 5 > 0  ⇒  ŷ = +1 (matches y = +1)",
          latex: "g_{\\text{new}}(x) = 2(2) + 1(1) + 0 = 5 > 0 \\implies \\boxed{\\hat{y} = +1}",
          table: null
        }
      ],
      finalAnswerEn: "w_new = (2, 1), b_new = 0, g_new(x) = 5 ⇒ ŷ = +1 (now matches true label y = +1).",
      finalAnswerLatex: "w_{\\text{new}} = (2, 1), \\quad b_{\\text{new}} = 0, \\quad g_{\\text{new}}(x) = 5 \\implies \\boxed{\\hat{y} = +1}",
      finalAnswerAr: "بعد التحديث تصبح المعاملات `w_new = (2, 1)` و `b_new = 0`، وتعطي خطوة التحقق `g_new(x) = 5 > 0` أي `ŷ = +1` مطابقاً للتصنيف الحقيقي.",
      explanationAr: {
        overview: "تُعد المسألة المحلولة `9` (`Slide 19`) من أهم المسائل الحسابية في المحاضرة السادسة، وتوضح كيف يصحح الـ `Perceptron` خطأه لعينة موجبة (`y = +1`) في خطوة واحدة ثم يتحقق من نجاح التصحيح.",
        steps: [
          "نحسب النتيجة المبدئية `g(x) = 0(2) + 0(1) − 1 = −1`، إذن `ŷ = −1` وهذا خطأ لأن `y = +1`.",
          "نحدّث الأوزان: `w_new = (0, 0) + 1(+1)(2, 1) = (2, 1)` (بضرب `ηy = +1` في كل عنصر من `x`).",
          "نحدّث الانحياز: `b_new = −1 + 1(+1) = 0`.",
          "نتحقق بإعادة التعويض: `g_new(x) = 2(2) + 1(1) + 0 = 5 > 0`، إذن `ŷ = +1` وهو صحيح لهذه العينة (مع ملاحظة السلايد أن عينات أخرى في مجموعة التدريب قد تبقى بحاجة لتحديث في الخطوات التالية)."
        ],
        examTip: "لا تنسَ أبداً الخطوتين اللتين يضيع فيهما الطلاب درجات مجانية: (1) تحديث الانحياز `b_new` مع `w_new` (لو نسيت `b` هيطلع `g_new = 4` غلط!)، و(2) كتابة خطوة التحقق `Verify` بحساب `g_new(x)` وإثبات أن `ŷ` أصبح يساوي `y`."
      }
    },
    {
      id: "6.8",
      kind: "notebook",
      slideRef: "Slide 20",
      shortLabelAr: "تحديث Perceptron لعينة سالبة (SP 10)",
      titleEn: "Solved Problem 10: Perceptron Update for a Negative Sample (y = −1)",
      titleAr: "المسألة المحلولة 10: تحديث أوزان وانحياز Perceptron لعينة سالبة (y = −1)",
      givenEn: "Perceptron with initial weights w = (0, 0), initial bias b = 1, learning rate η = 1, true label y = −1, and sample x = (1, 2) as used throughout the slide's calculation (note: the slide header prints x = (2, 1) by typo — see Exam Tip below!).",
      requiredEn: "Calculate the initial score and prediction, update w and b for this negative misclassified sample, and verify g_new(x) and the new predicted class ŷ.",
      dataBlocks: [],
      formulas: [
        {
          labelEn: "Perceptron Update for Negative Sample (y = −1)",
          math: "w_new = w_old + η(−1)x = w_old − ηx;   b_new = b_old + η(−1) = b_old − η",
          latex: "w_{\\text{new}} = w_{\\text{old}} + \\eta(-1)x = w_{\\text{old}} - \\eta x, \\qquad b_{\\text{new}} = b_{\\text{old}} + \\eta(-1) = b_{\\text{old}} - \\eta",
          noteAr: "عندما تكون العينة سالبة (`y = −1`) تطرح قاعدة التحديث `ηx` من الأوزان و `η` من الانحياز لخفض النتيجة نحو السالب."
        }
      ],
      examSteps: [
        {
          titleEn: "Step 1: Calculate the Initial Score g(x)",
          textEn: "Evaluate g(x) = wᵀx + b with w = (0, 0), b = 1, and x = (1, 2):",
          math: "g(x) = 0(1) + 0(2) + 1 = +1",
          latex: "g(x) = 0(1) + 0(2) + 1 = +1",
          table: null
        },
        {
          titleEn: "Step 2: Determine the Initial Prediction",
          textEn: "Since g(x) = +1 ≥ 0 (positive score), the initial prediction is ŷ = +1. Because the true label is y = −1, the sample is MISCLASSIFIED.",
          math: "g(x) = +1 ≥ 0  ⇒  ŷ = +1 ≠ y (−1)  ⇒  Misclassified!",
          latex: "g(x) = +1 \\ge 0 \\implies \\hat{y} = +1 \\neq -1 \\quad (\\text{Misclassified})",
          table: null
        },
        {
          titleEn: "Step 3: Update the Weight Vector w",
          textEn: "Apply w_new = w_old + ηyx with η = 1, y = −1, x = (1, 2):",
          math: "w_new = (0, 0) + 1(−1)(1, 2) = (−1, −2)",
          latex: "w_{\\text{new}} = (0, 0) + 1(-1)(1, 2) = \\boxed{(-1, -2)}",
          table: null
        },
        {
          titleEn: "Step 4: Update the Bias b",
          textEn: "Apply b_new = b_old + ηy:",
          math: "b_new = 1 + 1(−1) = 0",
          latex: "b_{\\text{new}} = 1 + 1(-1) = \\boxed{0}",
          table: null
        },
        {
          titleEn: "Step 5: Verify the Updated Score & Predicted Class",
          textEn: "Recompute g_new(x) using w_new = (−1, −2), b_new = 0, and x = (1, 2):",
          math: "g_new(x) = (−1)(1) + (−2)(2) + 0 = −1 − 4 = −5 < 0  ⇒  ŷ = −1 (now correct!)",
          latex: "g_{\\text{new}}(x) = (-1)(1) + (-2)(2) + 0 = -1 - 4 = -5 < 0 \\implies \\boxed{\\hat{y} = -1}",
          table: null
        }
      ],
      finalAnswerEn: "w_new = (−1, −2), b_new = 0, g_new(x) = −5 ⇒ ŷ = −1 (matches true label y = −1).",
      finalAnswerLatex: "w_{\\text{new}} = (-1, -2), \\quad b_{\\text{new}} = 0, \\quad g_{\\text{new}}(x) = -5 < 0 \\implies \\boxed{\\hat{y} = -1}",
      finalAnswerAr: "تصبح المعاملات المحدثة `w_new = (−1, −2)` و `b_new = 0`، ونتيجة التحقق `g_new(x) = −5 < 0`، إذن التنبؤ الجديد هو `ŷ = −1` وهو صحيح لهذه العينة.",
      explanationAr: {
        overview: "تُكمل المسألة المحلولة `10` (`Slide 20`) الصورة الكاملة لخوارزمية `Perceptron` بعرض حالة عينة سالبة (`y = −1`) أخطأ فيها النموذج وتنبأ لها بـ `+1`.",
        steps: [
          "نحسب النتيجة المبدئية `g(x) = 0(1) + 0(2) + 1 = +1 ≥ 0`، إذن التنبؤ المبدئي `ŷ = +1` (خطأ لأن `y = −1`).",
          "نحدّث الأوزان: `w_new = (0, 0) + 1(−1)(1, 2) = (−1, −2)`.",
          "نحدّث الانحياز: `b_new = 1 + 1(−1) = 0`.",
          "نتحقق بالتعويض: `g_new(x) = (−1)(1) + (−2)(2) + 0 = −5 < 0`، وبالتالي `ŷ = −1` مطابق للتصنيف الحقيقي."
        ],
        examTip: "⚠️ تنبيه مهم جداً حول 3 أخطاء مطبعية في `Slide 20` الأصلي (نسخ ولصق من `Slide 19`!): (1) كُتب في رأس المعطيات `x = (2, 1)` بينما الحل كله استُخدم فيه `x = (1, 2)` (ولو حللت بـ `(2, 1)` فسيصبح `w_new = (−2, −1)` و `b_new = 0` ويعطي أيضاً `g_new = −5` و `ŷ = −1`)؛ (2) كُتب في نص الخطوة `2` عبارة `The score is negative` خطأً مع أن النتيجة `+1` موجبة؛ (3) كُتب داخل المربع النهائي `ŷ = +1` بالخطأ مع أن `g_new = −5 < 0` وجملة `Answer` أسفل المربع صحّحتها صراحةً إلى `−1`! التزم دائماً بالرياضيات الصحيحة `ŷ = −1`."
      }
    },
    {
      id: "7.1",
      kind: "notebook",
      slideRef: "Slide 33 (with Slide 31)",
      shortLabelAr: "حساب عرض الهامش (SVM SP 1)",
      titleEn: "SVM Solved Problem 1: Calculating the Margin Width",
      titleAr: "مسألة SVM المحلولة 1: حساب المعيار الإقليدي وعرض الهامش M",
      givenEn: "A canonical linear SVM with weight vector w = (3, 4) and bias b = −5.",
      requiredEn: "Calculate the Euclidean norm ||w|| and the margin width M. (Bonus from Slide 31: also compute the perpendicular distance from the origin to the decision boundary.)",
      dataBlocks: [],
      formulas: [
        {
          labelEn: "Euclidean Norm, Margin Width & Origin Distance (Slides 28, 31, 33)",
          math: "||w|| = √(w₁² + w₂² + … + wₙ²),   M = 2 / ||w||,   d_origin = |b| / ||w||",
          latex: "\\|w\\| = \\sqrt{w_1^2 + w_2^2 + \\dots + w_n^2}, \\qquad M = \\frac{2}{\\|w\\|}, \\qquad d_{\\text{origin}} = \\frac{|b|}{\\|w\\|}",
          noteAr: "كلما صغر المعيار `||w||` زاد عرض الهامش `M`؛ لاحظ أن الانحياز `b` لا يدخل في حساب `M`."
        }
      ],
      examSteps: [
        {
          titleEn: "Step 1: Calculate the Euclidean Norm ||w||",
          textEn: "Compute the L2 norm of w = (3, 4):",
          math: "||w|| = √(3² + 4²) = √(9 + 16) = √25 = 5",
          latex: "\\|w\\| = \\sqrt{3^2 + 4^2} = \\sqrt{9 + 16} = \\sqrt{25} = 5",
          table: null
        },
        {
          titleEn: "Step 2: Apply the Canonical Margin Formula M = 2 / ||w||",
          textEn: "Divide 2 by ||w|| = 5:",
          math: "M = 2 / ||w|| = 2 / 5 = 0.4",
          latex: "M = \\frac{2}{\\|w\\|} = \\frac{2}{5} = \\boxed{0.4}",
          table: null
        },
        {
          titleEn: "Bonus Check (Slide 31): Distance from Origin to Decision Boundary",
          textEn: "Using |b| / ||w|| with b = −5 and ||w|| = 5:",
          math: "d_origin = |−5| / 5 = 5 / 5 = 1.0",
          latex: "d_{\\text{origin}} = \\frac{|b|}{\\|w\\|} = \\frac{|-5|}{5} = 1.0",
          table: null
        }
      ],
      finalAnswerEn: "||w|| = 5, Margin width M = 0.4 (and perpendicular distance from origin = 1.0).",
      finalAnswerLatex: "\\|w\\| = 5, \\qquad \\boxed{M = \\frac{2}{5} = 0.4}, \\qquad d_{\\text{origin}} = \\frac{|-5|}{5} = 1.0",
      finalAnswerAr: "المعيار الإقليدي `||w|| = 5`، وعرض الهامش الكلي `M = 0.4` (والمسافة العمودية من نقطة الأصل إلى حد القرار تساوي `1.0`).",
      explanationAr: {
        overview: "مسألة مباشرة وأساسية جداً في الامتحانات (`Slide 33`) لتطبيق قانون عرض الهامش في `Linear SVM` على متجه الأوزان الشهير `(3, 4)`.",
        steps: [
          "نحسب المعيار الإقليدي `||w|| = √(3² + 4²) = √25 = 5` (مثلث فيثاغورس `3-4-5`).",
          "نعوّض في قانون الهامش الكلي: `M = 2 / ||w|| = 2 / 5 = 0.4`.",
          "إذا طُلبت المسافة من نقطة الأصل (`Slide 31`) نحسب `|b| / ||w|| = |−5| / 5 = 1.0`."
        ],
        examTip: "لا تنسَ أخذ الجذر التربيعي في `||w||` (فخ شائع أن يكتب الطالب `2 / 25 = 0.08` بدلاً من `2 / 5 = 0.4`)، وتذكّر أن `b` يُستخدم في المسافة من الأصل فقط ولا يدخل في حساب `M`."
      }
    },
    {
      id: "7.2",
      kind: "notebook",
      slideRef: "Slides 34–35",
      shortLabelAr: "تحديد متجهات الدعم (SVM SP 2)",
      titleEn: "SVM Solved Problem 2: Identifying Support Vectors",
      titleAr: "مسألة SVM المحلولة 2: تحديد متجهات الدعم (Support Vectors)",
      givenEn: "A canonical linear SVM with w = (1, 1) and b = −3, giving decision boundary x₁ + x₂ = 3 and margin boundaries x₁ + x₂ = 4 (+1 boundary) and x₁ + x₂ = 2 (−1 boundary). Training samples: A(2, 2, +1), B(3, 1, +1), C(1, 1, −1), D(0, 0, −1), E(2, 0, −1).",
      requiredEn: "Check every training point against the margin boundaries, identify which points are Support Vectors, and identify which point is NOT a Support Vector.",
      dataBlocks: [
        {
          type: "table",
          headers: [
            "Point",
            "Coordinates (x₁, x₂)",
            "True Label y"
          ],
          rows: [
            [
              "A",
              "(2, 2)",
              "+1"
            ],
            [
              "B",
              "(3, 1)",
              "+1"
            ],
            [
              "C",
              "(1, 1)",
              "−1"
            ],
            [
              "D",
              "(0, 0)",
              "−1"
            ],
            [
              "E",
              "(2, 0)",
              "−1"
            ]
          ]
        }
      ],
      formulas: [
        {
          labelEn: "Support Vector Condition (Slides 32 & 34)",
          math: "wᵀx + b = +1  ⇒  x₁ + x₂ − 3 = +1  ⇒  x₁ + x₂ = 4;    wᵀx + b = −1  ⇒  x₁ + x₂ − 3 = −1  ⇒  x₁ + x₂ = 2",
          latex: "\\begin{aligned} w^\\top x + b = +1 &\\iff x_1 + x_2 = 4 \\quad (+1\\text{ margin boundary}) \\\\ w^\\top x + b = -1 &\\iff x_1 + x_2 = 2 \\quad (-1\\text{ margin boundary}) \\end{aligned}",
          noteAr: "تكون العينة `Support Vector` في `Hard-Margin SVM` إذا وفقط إذا وقعت بالضبط على أحد حدي الهامش `wᵀx + b = ±1`."
        }
      ],
      examSteps: [
        {
          titleEn: "Step 1: Evaluate x₁ + x₂ and g(x) = x₁ + x₂ − 3 for Every Point",
          textEn: "Check each of the five training points against the +1 boundary (x₁ + x₂ = 4) and the −1 boundary (x₁ + x₂ = 2):",
          math: "",
          latex: "",
          table: {
            type: "table",
            headers: [
              "Point",
              "x₁ + x₂",
              "g(x) = x₁ + x₂ − 3",
              "Boundary Condition",
              "Status"
            ],
            rows: [
              [
                "A (2, 2)",
                "4",
                "+1",
                "= +1 boundary",
                "Support Vector"
              ],
              [
                "B (3, 1)",
                "4",
                "+1",
                "= +1 boundary",
                "Support Vector"
              ],
              [
                "C (1, 1)",
                "2",
                "−1",
                "= −1 boundary",
                "Support Vector"
              ],
              [
                "D (0, 0)",
                "0",
                "−3",
                "< −1 (outside margin)",
                "Not a SV"
              ],
              [
                "E (2, 0)",
                "2",
                "−1",
                "= −1 boundary",
                "Support Vector"
              ]
            ]
          }
        },
        {
          titleEn: "Step 2: State Support Vectors & Non-Support Vector",
          textEn: "Points A, B, C, and E lie exactly on wᵀx + b = ±1 (Support Vectors). Point D(0, 0) gives g(D) = −3 < −1: it is correctly classified as Class −1, but lies strictly outside the margin and does NOT affect the boundary.",
          math: "Support Vectors = {A, B, C, E};   Not a Support Vector = {D}",
          latex: "\\text{Support Vectors} = \\{A, B, C, E\\}, \\qquad \\text{Not a SV} = \\{D\\}",
          table: null
        }
      ],
      finalAnswerEn: "Support Vectors: A, B, C, and E. Not a Support Vector: D(0, 0) (lies outside margin with g(D) = −3 < −1).",
      finalAnswerLatex: "\\boxed{\\text{SVs: } A, B, C, E} \\qquad \\text{and} \\qquad \\boxed{\\text{Not SV: } D(0, 0)}",
      finalAnswerAr: "متجهات الدعم (`Support Vectors`) هي `A` و `B` و `C` و `E`، بينما النقطة `D(0, 0)` ليست `Support Vector` لأنها تقع خارج الهامش ولا تؤثر على حد القرار.",
      explanationAr: {
        overview: "هذه المسألة (`Slides 34–35`) من أشهر مسائل الامتحانات: نختبر جدول نقاط أمام معادلات حدي الهامش لنفرز متجهات الدعم عن النقاط العادية خارج الهامش.",
        steps: [
          "نكتب معادلتي حدي الهامش من `x₁ + x₂ − 3 = ±1` وهما `x₁ + x₂ = 4` لفئة `+1` و `x₁ + x₂ = 2` لفئة `−1`.",
          "نعوّض بكل نقطة: `A(2,2) → 4` (`SV`)، و `B(3,1) → 4` (`SV`)، و `C(1,1) → 2` (`SV`)، و `E(2,0) → 2` (`SV`).",
          "أما النقطة `D(0,0)` فتعطي `0` (أي `g = −3 < −1`) فهي مصنّفة صح كـ `Class −1` لكنها بعيدة خارج الهامش، لذا فهي ليست `Support Vector` وحذفها لا يحرّك حد القرار."
        ],
        examTip: "رتّب حلك في جدول مثل `Slide 35` يوضح عمود `g(x) = wᵀx + b` وحالة كل نقطة؛ واحذر من اعتبار النقاط المصنّفة صح وخارج الهامش (`|g(x)| > 1`) متجهات دعم!"
      }
    },
    {
      id: "7.3",
      kind: "notebook",
      slideRef: "Slide 27",
      shortLabelAr: "تصنيف نقاط بـ SVM (SVM SP 3)",
      titleEn: "SVM Solved Problem 3: Classifying Points Using a Linear SVM",
      titleAr: "مسألة SVM المحلولة 3: تصنيف النقاط باستخدام دالة قرار SVM",
      givenEn: "A linear SVM with weight vector w = (2, 1) and bias b = −4. Test points: P₁ = (3, 1), P₂ = (1, 1), and P₃ = (2, 0).",
      requiredEn: "Calculate the discriminant score g(x) = wᵀx + b for each point and classify P₁, P₂, and P₃.",
      dataBlocks: [],
      formulas: [
        {
          labelEn: "Linear SVM Decision Function (Slides 26–27)",
          math: "g(x) = wᵀx + b = 2x₁ + 1x₂ − 4",
          latex: "g(x) = w^\\top x + b = 2x_1 + 1x_2 - 4",
          noteAr: "إذا كان `g(x) > 0` نختار `Class +1`، وإذا كان `g(x) < 0` نختار `Class −1`، وإذا كان `g(x) = 0` تقع النقطة على حد القرار."
        }
      ],
      examSteps: [
        {
          titleEn: "Step 1: Evaluate P₁ = (3, 1)",
          textEn: "Substitute x₁ = 3, x₂ = 1 into g(x) = 2x₁ + x₂ − 4:",
          math: "g(P₁) = 2(3) + 1(1) − 4 = 6 + 1 − 4 = +3 > 0  ⇒  Class +1",
          latex: "g(P_1) = 2(3) + 1(1) - 4 = 6 + 1 - 4 = +3 > 0 \\implies \\text{Class } +1",
          table: null
        },
        {
          titleEn: "Step 2: Evaluate P₂ = (1, 1)",
          textEn: "Substitute x₁ = 1, x₂ = 1:",
          math: "g(P₂) = 2(1) + 1(1) − 4 = 2 + 1 − 4 = −1 < 0  ⇒  Class −1",
          latex: "g(P_2) = 2(1) + 1(1) - 4 = 2 + 1 - 4 = -1 < 0 \\implies \\text{Class } -1",
          table: null
        },
        {
          titleEn: "Step 3: Evaluate P₃ = (2, 0)",
          textEn: "Substitute x₁ = 2, x₂ = 0:",
          math: "g(P₃) = 2(2) + 1(0) − 4 = 4 + 0 − 4 = 0  ⇒  Exactly on the decision boundary",
          latex: "g(P_3) = 2(2) + 1(0) - 4 = 4 + 0 - 4 = 0 \\implies \\text{On the decision boundary}",
          table: {
            type: "table",
            headers: [
              "Point",
              "Substitution 2x₁ + x₂ − 4",
              "Score g(x)",
              "Prediction / Location"
            ],
            rows: [
              [
                "P₁ = (3, 1)",
                "2(3) + 1(1) − 4",
                "+3",
                "Class +1"
              ],
              [
                "P₂ = (1, 1)",
                "2(1) + 1(1) − 4",
                "−1",
                "Class −1 (on −1 margin boundary)"
              ],
              [
                "P₃ = (2, 0)",
                "2(2) + 1(0) − 4",
                "0",
                "Exactly on the decision boundary"
              ]
            ]
          }
        }
      ],
      finalAnswerEn: "P₁ → Class +1 (g = +3); P₂ → Class −1 (g = −1); P₃ → exactly on the decision boundary (g = 0).",
      finalAnswerLatex: "P_1 \\to \\boxed{+1},\\qquad P_2 \\to \\boxed{-1},\\qquad P_3 \\to \\boxed{\\text{on the boundary } (g=0)}",
      finalAnswerAr: "التصنيف النهائي: `P₁` تنتمي لـ `Class +1` (`+3`)، و `P₂` تنتمي لـ `Class −1` (`−1`)، و `P₃` تقع تماماً على حد القرار (`0`).",
      explanationAr: {
        overview: "تُظهر المسألة المحلولة `3` في محاضرة `SVM` (`Slide 27`) أن عملية التصنيف في `Linear SVM` تستخدم نفس الضرب النقطي `g(x) = wᵀx + b`، وتغطي الحالات الثلاث: موجب وسالب وصفر.",
        steps: [
          "نكوّن الدالة `g(x) = 2x₁ + x₂ − 4` من `w = (2, 1)` و `b = −4`.",
          "للنقطة `P₁ = (3, 1)`: `6 + 1 − 4 = +3 > 0` ← `Class +1`.",
          "للنقطة `P₂ = (1, 1)`: `2 + 1 − 4 = −1 < 0` ← `Class −1` (ونلاحظ أن قيمتها `−1` بالضبط، أي تقع أيضاً على حافة الهامش السالب!).",
          "للنقطة `P₃ = (2, 0)`: `4 + 0 − 4 = 0` ← تقع تماماً على حد القرار."
        ],
        examTip: "لا تتسرع في `P₃ = (2, 0)` وتضرب `1 × 0 = 1`! أي عدد في `0` يساوي `0`، فيصبح `4 + 0 − 4 = 0`."
      }
    },
    {
      id: "7.4",
      kind: "notebook",
      slideRef: "Slide 36",
      shortLabelAr: "مقارنة نموذجي SVM (SVM SP 4)",
      titleEn: "SVM Solved Problem 4: Comparing Two SVM Models",
      titleAr: "مسألة SVM المحلولة 4: مقارنة نموذجي SVM وتحديد الأفضل تعميماً",
      givenEn: "Two linear SVM models trained on the same dataset: Model 1 has w₁ = (1, 1), b₁ = −2; Model 2 has w₂ = (4, 4), b₂ = −8.",
      requiredEn: "Calculate the margin width of each model, compare their decision boundaries, and determine which model is preferable and why.",
      dataBlocks: [],
      formulas: [
        {
          labelEn: "Margin Comparison Formula",
          math: "M = 2 / ||w||,   where ||w|| = √(w₁² + w₂²)",
          latex: "M = \\frac{2}{\\|w\\|}, \\qquad \\|w\\| = \\sqrt{w_1^2 + w_2^2}",
          noteAr: "النموذج ذو المعيار الأصغر `||w||` يمتلك هامشاً أوسع `M` وهو الأفضل تعميماً."
        }
      ],
      examSteps: [
        {
          titleEn: "Step 1: Calculate ||w₁|| and Margin M₁ for Model 1",
          textEn: "For Model 1 with w₁ = (1, 1), b₁ = −2:",
          math: "||w₁|| = √(1² + 1²) = √2 ≈ 1.414;   M₁ = 2 / √2 = √2 ≈ 1.414",
          latex: "\\|w_1\\| = \\sqrt{1^2 + 1^2} = \\sqrt{2} \\approx 1.414, \\qquad M_1 = \\frac{2}{\\sqrt{2}} = \\sqrt{2} \\approx \\boxed{1.414}",
          table: null
        },
        {
          titleEn: "Step 2: Calculate ||w₂|| and Margin M₂ for Model 2",
          textEn: "For Model 2 with w₂ = (4, 4), b₂ = −8:",
          math: "||w₂|| = √(4² + 4²) = √32 ≈ 5.657;   M₂ = 2 / √32 = 2 / 5.657 ≈ 0.354",
          latex: "\\|w_2\\| = \\sqrt{4^2 + 4^2} = \\sqrt{32} = 4\\sqrt{2} \\approx 5.657, \\qquad M_2 = \\frac{2}{\\sqrt{32}} \\approx \\boxed{0.354}",
          table: null
        },
        {
          titleEn: "Step 3: Compare Geometric Decision Boundaries & Select the Preferable Model",
          textEn: "Dividing Model 2's boundary 4x₁ + 4x₂ − 8 = 0 by 4 gives x₁ + x₂ = 2, so BOTH models define the exact same decision boundary! However, Model 1 is the canonical form with a 4× wider margin (1.414 vs. 0.354).",
          math: "4x₁ + 4x₂ − 8 = 0  ⇔  x₁ + x₂ = 2;   M₁ (1.414) > M₂ (0.354)  ⇒  Model 1 is preferable",
          latex: "4x_1 + 4x_2 - 8 = 0 \\iff x_1 + x_2 = 2, \\qquad M_1 \\approx 1.414 > M_2 \\approx 0.354",
          table: {
            type: "table",
            headers: [
              "Model",
              "Parameters (w, b)",
              "Decision Boundary",
              "||w||",
              "Margin M = 2/||w||",
              "Assessment"
            ],
            rows: [
              [
                "Model 1",
                "w=(1,1), b=−2",
                "x₁ + x₂ = 2",
                "√2 ≈ 1.414",
                "1.414",
                "Canonical form — Preferable (wider margin)"
              ],
              [
                "Model 2",
                "w=(4,4), b=−8",
                "x₁ + x₂ = 2",
                "√32 ≈ 5.657",
                "0.354",
                "Narrower margin (higher risk of overfitting)"
              ]
            ]
          }
        }
      ],
      finalAnswerEn: "Model 1 (M₁ ≈ 1.414) is preferable over Model 2 (M₂ ≈ 0.354). Both define the same decision boundary (x₁ + x₂ = 2), but Model 1 is the canonical form with the larger margin.",
      finalAnswerLatex: "\\boxed{\\text{Model 1 is preferable}}\\quad (M_1 \\approx 1.414 > M_2 \\approx 0.354,\\; \\text{same boundary } x_1 + x_2 = 2)",
      finalAnswerAr: "`Model 1` هو الأفضل لأن هامشه أكبر بأربع مرات (`1.414` مقابل `0.354`)؛ ورغم أن النموذجين يرسمـان نفس خط القرار `x₁ + x₂ = 2` فإن `Model 1` هو الصيغة القياسية الأقل عرضة للـ `Overfitting`.",
      explanationAr: {
        overview: "تعالج المسألة المحلولة `4` (`Slide 36`) سؤالاً ذكياً يتكرر كثيراً في الامتحانات: مقارنة نموذجي `SVM` أحدهما مضاعف للآخر، وتوضيح أثر تضخيم `w` على عرض الهامش.",
        steps: [
          "نحسب لـ `Model 1`: `||w₁|| = √(1² + 1²) = √2 ≈ 1.414` ثم `M₁ = 2 / √2 = √2 ≈ 1.414`.",
          "نحسب لـ `Model 2`: `||w₂|| = √(4² + 4²) = √32 ≈ 5.657` ثم `M₂ = 2 / 5.657 ≈ 0.354`.",
          "نلاحظ أن `4x₁ + 4x₂ − 8 = 0` تتبسط إلى `x₁ + x₂ = 2` (نفس خط `Model 1`)، لكن `Model 1` هو الصيغة القياسية بهامش أوسع، بينما `Model 2` لهامش أضيق وخطر `Overfitting` أعلى."
        ],
        examTip: "اكتب في إجابتك بالامتحان الجملتين معاً: (1) المقارنة الرقمية `M₁ ≈ 1.414 > M₂ ≈ 0.354`، و(2) ملاحظة المربع الجانبي في `Slide 36` أن كلا النموذجين يحددان نفس خط القرار `x₁ + x₂ = 2` ولكن `Model 1` هو الـ `Canonical form`."
      }
    },
    {
      id: "7.5",
      kind: "notebook",
      slideRef: "Slide 40 (with Slides 38–39)",
      shortLabelAr: "تأثير المعامل C مع شاذ (SVM SP 5)",
      titleEn: "SVM Solved Problem 5: Effect of Regularization Parameter C with an Outlier",
      titleAr: "مسألة SVM المحلولة 5: أثر معامل التنظيم C على حد القرار مع وجود قيمة شاذة (Outlier)",
      givenEn: "A binary classification dataset containing ONE isolated outlier: a single red point located inside the middle of the blue class. Two Soft-Margin SVM settings are compared: Case 1 with C = 1000 (Large) vs. Case 2 with C = 0.01 (Small).",
      requiredEn: "Describe how the SVM decision boundary and margin behave for C = 1000 versus C = 0.01, and determine which setting is preferable when data contain noise or outliers.",
      dataBlocks: [],
      formulas: [
        {
          labelEn: "Soft-Margin SVM Objective & Constraints (Slide 38)",
          math: "Minimize  (1/2)||w||² + C Σ_{i=1}^n ξᵢ    subject to  yᵢ(wᵀxᵢ + b) ≥ 1 − ξᵢ,   ξᵢ ≥ 0",
          latex: "\\min_{w, b, \\xi} \\; \\frac{1}{2}\\|w\\|^2 + C \\sum_{i=1}^{n} \\xi_i \\qquad \\text{subject to} \\quad y_i(w^\\top x_i + b) \\ge 1 - \\xi_i, \\;\\; \\xi_i \\ge 0",
          noteAr: "يتحكم `C` في الموازنة بين توسيع الهامش (تصغير `½||w||²`) وتقليل أخطاء التدريب (تصغير `Σξᵢ`)."
        }
      ],
      examSteps: [
        {
          titleEn: "Case 1: C = 1000 (Large C — Strict Teacher)",
          textEn: "Because C = 1000 applies a very heavy penalty to any slack ξᵢ > 0, the SVM tries hard to classify even the single red outlier correctly. It bends the boundary sharply around the outlier, producing a complex, non-linear boundary with a NARROW margin → OVERFITTING.",
          math: "C = 1000 (Large) ⇒ Heavy outlier penalty ⇒ Complex bent boundary, narrow margin ⇒ Overfitting",
          latex: "C = 1000 \\text{ (Large)} \\implies \\text{High penalty on } \\xi_i \\implies \\text{Narrow margin, bent boundary (Overfitting)}",
          table: null
        },
        {
          titleEn: "Case 2: C = 0.01 (Small C — Lenient Teacher)",
          textEn: "Because C = 0.01 applies a very small penalty to ξᵢ, the SVM treats the isolated red outlier as noise and accepts misclassifying it in order to keep a WIDE, smooth linear margin for the majority of data → BETTER GENERALIZATION.",
          math: "C = 0.01 (Small) ⇒ Low outlier penalty ⇒ Simple linear boundary, wide margin ⇒ Better generalization",
          latex: "C = 0.01 \\text{ (Small)} \\implies \\text{Low penalty on } \\xi_i \\implies \\text{Wide smooth margin (Better generalization)}",
          table: {
            type: "table",
            headers: [
              "Property",
              "Case 1: C = 1000 (Large)",
              "Case 2: C = 0.01 (Small)"
            ],
            rows: [
              [
                "Misclassification Penalty",
                "Very high (strict teacher)",
                "Very low (lenient teacher)"
              ],
              [
                "Treatment of Red Outlier",
                "Bends boundary to classify it",
                "Treats it as noise & accepts error"
              ],
              [
                "Decision Boundary & Margin",
                "Complex, narrow margin",
                "Simple linear, wide smooth margin"
              ],
              [
                "Generalization / Fit",
                "Sensitive to outliers — Overfitting",
                "Robust to outliers — Generalizes better"
              ]
            ]
          }
        }
      ],
      finalAnswerEn: "A small C (C = 0.01) is preferable when data contain noise or outliers because it avoids overfitting the outlier and maintains a wide, smooth margin with better generalization.",
      finalAnswerLatex: "\\boxed{\\text{Small } C \\; (C = 0.01) \\text{ is preferable}} \\quad (\\text{robust to outliers, wide margin, better generalization})",
      finalAnswerAr: "تُفضَّل القيمة الصغيرة `C = 0.01` عند وجود ضوضاء أو قيم شاذة لأنها تتجاهل النقطة الشاذة وتحافظ على حد بسيط وهامش واسع وتعميم أفضل، بينما `C = 1000` تلتف حول الشاذ وتسبب `Overfitting`.",
      explanationAr: {
        overview: "تُترجم المسألة المحلولة `5` (`Slide 40`) دالة هدف `Soft-Margin SVM` إلى سلوك بصري واضح عند وجود شاذ (`Outlier`) واحد وسط الفئة الأخرى.",
        steps: [
          "في حالة `C = 1000` (كبير): يصبح الحد `C Σξᵢ` مهيمناً في دالة الهدف، فتُجبر الخوارزمية على تفادي خطأ النقطة الحمراء الشاذة عبر ثني حد القرار وتضييق الهامش ← `Overfitting`.",
          "في حالة `C = 0.01` (صغير): يصبح الحد `½||w||²` مهيمناً، فتضحي الخوارزمية بالنقطة الشاذة كضوضاء لتكسب هامشاً عريضاً وبسيطاً يعمّم جيداً على البيانات الجديدة."
        ],
        examTip: "تذكّر دائماً أن `C` في `SVM` يعمل بعكس `λ` في `L2 Regularization`: `Small C` = تنظيم أقوى وهامش أوسع، و `Large C` = تنظيم أضعف وهامش أضيق وخطر `Overfitting`."
      }
    },
    {
      id: "7.6",
      kind: "notebook",
      slideRef: "Slides 42–43",
      shortLabelAr: "تحويل النواة 1D إلى 2D (SVM SP 6)",
      titleEn: "SVM Solved Problem 6: Kernel Transformation (1D to 2D)",
      titleAr: "مسألة SVM المحلولة 6: تحويل الأبعاد من 1D إلى 2D لجعل البيانات قابلة للفصل الخطي",
      givenEn: "A non-linearly separable 1D dataset with three points: x₁ = −1 (Class B), x₂ = 0 (Class A), and x₃ = 1 (Class B). Feature transformation: φ(x) = (x, x²).",
      requiredEn: "Apply φ(x) = (x, x²) to each point, visualize their 2D coordinates, and find a linear separating line in 2D that cleanly separates Class A from Class B.",
      dataBlocks: [],
      formulas: [
        {
          labelEn: "1D → 2D Feature Mapping",
          math: "φ(x) = (x, x²)",
          latex: "\\phi(x) = (x,\\; x^2)",
          noteAr: "في `1D` يستحيل فصل `x = 0` عن `x = −1` و `x = 1` بنقطة عتبة واحدة؛ لكن بإضافة البُعد الثاني `y = x²` ترتفع نقطتا `Class B` للأعلى."
        }
      ],
      examSteps: [
        {
          titleEn: "Step 1: Apply φ(x) = (x, x²) to Every Point",
          textEn: "Compute the 2D image (x, x²) for x₁ = −1, x₂ = 0, and x₃ = 1:",
          math: "φ(−1) = (−1, (−1)²) = (−1, 1);   φ(0) = (0, 0²) = (0, 0);   φ(1) = (1, 1²) = (1, 1)",
          latex: "\\phi(-1) = (-1, 1)\\;[\\text{B}], \\qquad \\phi(0) = (0, 0)\\;[\\text{A}], \\qquad \\phi(1) = (1, 1)\\;[\\text{B}]",
          table: {
            type: "table",
            headers: [
              "Original 1D x",
              "Transformed 2D (x, x²)",
              "Height y = x²",
              "Label"
            ],
            rows: [
              [
                "−1",
                "(−1, 1)",
                "1",
                "Class B"
              ],
              [
                "0",
                "(0, 0)",
                "0",
                "Class A"
              ],
              [
                "1",
                "(1, 1)",
                "1",
                "Class B"
              ]
            ]
          }
        },
        {
          titleEn: "Step 2: Inspect the 2D Vertical Positions",
          textEn: "In the new 2D space (horizontal axis x, vertical axis y = x²): both Class B points (−1, 1) and (1, 1) sit at height y = 1, while Class A point (0, 0) sits at height y = 0.",
          math: "Class B points at y = 1;   Class A point at y = 0",
          latex: "\\text{Class B: } y = 1 \\; \\text{at } (-1,1),(1,1); \\qquad \\text{Class A: } y = 0 \\; \\text{at } (0,0)",
          table: null
        },
        {
          titleEn: "Step 3: Find a Linear Separating Line in 2D",
          textEn: "The horizontal straight line y = 0.5 (equivalently x² = 0.5) cleanly separates Class A (below y = 0.5) from Class B (above y = 0.5) with maximum vertical margin.",
          math: "Separating line: y = 0.5   (Class A: y < 0.5;   Class B: y > 0.5)",
          latex: "\\text{Horizontal separating line: } \\boxed{y = 0.5} \\quad (\\text{Class A below, Class B above})",
          table: null
        }
      ],
      finalAnswerEn: "Transformed points: (−1, 1) [B], (0, 0) [A], (1, 1) [B]; linearly separated in 2D by the horizontal line y = 0.5.",
      finalAnswerLatex: "\\phi(-1)=(-1,1),\\; \\phi(0)=(0,0),\\; \\phi(1)=(1,1) \\implies \\text{separated linearly by } \\boxed{y = 0.5}",
      finalAnswerAr: "التحويل `φ(x) = (x, x²)` ينقل النقاط إلى `(−1, 1)` و `(1, 1)` (`Class B` عند ارتفاع `1`) و `(0, 0)` (`Class A` عند ارتفاع `0`)، فيفصلها خطياً الخط الأفقي `y = 0.5`.",
      explanationAr: {
        overview: "تُجسّد المسألة المحلولة `6` (`Slides 42–43`) الجوهر الفكري لرفع الأبعاد و `Kernel Trick`: بيانات يستحيل فصلها خطياً في `1D` تصبح مفصولة بخط أفقي بسيط بمجرد نقلها إلى `2D`.",
        steps: [
          "نحسب `(x, x²)` لكل نقطة: `−1 ← (−1, 1)` لأن `(−1)² = +1`، و `0 ← (0, 0)`، و `1 ← (1, 1)`.",
          "نلاحظ أن نقطتي الفئة `B` أصبحتا معاً عند ارتفاع `y = 1`، بينما نقطة الفئة `A` بقيت عند ارتفاع `y = 0`.",
          "الخط المستقيم الأفقي `y = 0.5` (في منتصف المسافة بين `0` و `1`) يفصل الفئتين خطياً تماماً."
        ],
        examTip: "تذكّر أن `(−1)² = +1` (موجب وليس سالباً!)، واكتب معادلة الخط الفاصل `y = 0.5` محدداً أن `Class A` أسفله و `Class B` أعلاه؛ وتذكّر أن `Kernel Trick` يحقق هذا الأثر ضمنياً عبر `K(xᵢ, xⱼ) = φ(xᵢ)ᵀφ(xⱼ)` دون الحاجة لحساب `φ(x)` صراحةً في المسائل الكبيرة."
      }
    },
    {
      id: "7.7",
      kind: "notebook",
      slideRef: "Slide 48",
      shortLabelAr: "حساب نواة RBF (SVM SP 7)",
      titleEn: "SVM Solved Problem 7: Calculating the RBF (Gaussian) Kernel Value",
      titleAr: "مسألة SVM المحلولة 7: حساب قيمة نواة RBF (الغاوسية) وتفسير التشابه",
      givenEn: "Two 2D points: x₁ = (1, 2) and x₂ = (4, 6), with RBF kernel parameter γ = 0.1.",
      requiredEn: "Calculate the RBF kernel value K(x₁, x₂) and interpret the similarity between x₁ and x₂.",
      dataBlocks: [],
      formulas: [
        {
          labelEn: "RBF (Gaussian) Kernel Formula (Slides 46–48)",
          math: "K(x₁, x₂) = exp(−γ ||x₁ − x₂||²),   where ||x₁ − x₂||² = (x₁₁ − x₂₁)² + (x₁₂ − x₂₂)²",
          latex: "K(x_1, x_2) = \\exp\\!\\left(-\\gamma \\|x_1 - x_2\\|^2\\right), \\qquad \\|x_1 - x_2\\|^2 = (x_{11}-x_{21})^2 + (x_{12}-x_{22})^2",
          noteAr: "تستخدم نواة `RBF` «مربع» المسافة الإقليدية `||x₁ − x₂||²` بدون جذر تربيعي، وتتراوح قيمتها في `(0, 1]` كمقياس تشابه."
        }
      ],
      examSteps: [
        {
          titleEn: "Step 1: Calculate the Squared Euclidean Distance ||x₁ − x₂||²",
          textEn: "Subtract coordinates component-wise and sum their squares (do NOT take the square root):",
          math: "||x₁ − x₂||² = (1 − 4)² + (2 − 6)² = (−3)² + (−4)² = 9 + 16 = 25",
          latex: "\\|x_1 - x_2\\|^2 = (1 - 4)^2 + (2 - 6)^2 = (-3)^2 + (-4)^2 = 9 + 16 = 25",
          table: null
        },
        {
          titleEn: "Step 2: Substitute into the RBF Formula",
          textEn: "Multiply the squared distance (25) by −γ = −0.1:",
          math: "K(x₁, x₂) = exp(−0.1 × 25) = exp(−2.5)",
          latex: "K(x_1, x_2) = \\exp(-0.1 \\times 25) = \\exp(-2.5) = e^{-2.5}",
          table: null
        },
        {
          titleEn: "Step 3: Evaluate Numerically & Interpret Similarity",
          textEn: "Compute e^(−2.5) ≈ 0.082085 ≈ 0.0821. Because the two points are relatively far apart (Euclidean distance = √25 = 5), the kernel value is small (close to 0), indicating LOW similarity.",
          math: "e^(−2.5) = 0.082085 ≈ 0.0821  ⇒  Close to 0 (Low similarity)",
          latex: "e^{-2.5} \\approx 0.082085 \\approx \\boxed{0.0821} \\quad (\\text{distance} = 5 \\implies \\text{low similarity})",
          table: null
        }
      ],
      finalAnswerEn: "||x₁ − x₂||² = 25, K(x₁, x₂) = exp(−2.5) ≈ 0.0821 (small value close to 0 → low similarity).",
      finalAnswerLatex: "K(x_1, x_2) = \\exp(-2.5) \\approx \\boxed{0.0821} \\quad (\\text{Low similarity})",
      finalAnswerAr: "مربع المسافة الإقليدية `25`، وقيمة النواة `K(x₁, x₂) = e^(−2.5) ≈ 0.0821`؛ وبما أن القيمة قريبة من `0` فالنقطتان متباعدتان نسبياً ولهما تشابه منخفض (`Low similarity`).",
      explanationAr: {
        overview: "تطبق المسألة المحلولة `7` (`Slide 48`) قانون نواة `RBF` خطوة بخطوة وتُبيّن كيفية قراءة الناتج كمقياس تشابه بين `0` و `1`.",
        steps: [
          "نحسب مربع المسافة الإقليدية: `(1 − 4)² + (2 − 6)² = (−3)² + (−4)² = 9 + 16 = 25` (المسافة نفسها = `5`).",
          "نعوّض في صيغة `RBF`: `K = exp(−0.1 × 25) = e^(−2.5)`.",
          "بالآلة الحاسبة نجد `e^(−2.5) ≈ 0.0821`، وهو رقم صغير قريب من `0`، ما يدل على انخفاض التشابه بين النقطتين."
        ],
        examTip: "أشهر خطأين في مسائل `RBF` بالامتحان: (1) أخذ الجذر التربيعي خطأً واستخدام `5` بدلاً من `25` (فيطلع `e^(−0.5) ≈ 0.6065` غلط!)، و(2) نسيان الإشارة السالبة في الأس (قيمة `RBF` لا يمكن أبداً أن تتجاوز `1`)."
      }
    },
    {
      id: "7.8",
      kind: "notebook",
      slideRef: "Slide 49",
      shortLabelAr: "مثال OvR متعدد الفئات (Slide 49)",
      titleEn: "Multiclass SVM Worked Example: One-vs-Rest (OvR) Strategy",
      titleAr: "مثال SVM متعدد الفئات: استراتيجية واحد ضد الباقي (One-vs-Rest / OvR)",
      givenEn: "Because SVM is inherently a binary classifier, classifying K classes (e.g., K = 10 students) uses the One-vs-Rest (OvR) strategy. For a 3-class example (K = 3), three trained binary SVMs produce scores g₁(x) = 2.5, g₂(x) = 1.8, and g₃(x) = 0.3 for a new sample x.",
      requiredEn: "Show how OvR structures the K binary SVMs during training and determine the predicted class for the 3-class sample x.",
      dataBlocks: [
        {
          type: "table",
          headers: [
            "Binary Classifier",
            "Positive Class vs. Rest",
            "Score g_k(x) for Sample x"
          ],
          rows: [
            [
              "SVM 1",
              "Class 1 vs. (Classes 2, 3)",
              "2.5  (Highest)"
            ],
            [
              "SVM 2",
              "Class 2 vs. (Classes 1, 3)",
              "1.8"
            ],
            [
              "SVM 3",
              "Class 3 vs. (Classes 1, 2)",
              "0.3"
            ]
          ]
        }
      ],
      formulas: [
        {
          labelEn: "One-vs-Rest (OvR) Training Count & Prediction Rule",
          math: "Number of binary SVMs = K;   ŷ = arg max_{k ∈ {1, ..., K}} g_k(x)",
          latex: "\\text{\\# Binary SVMs} = K, \\qquad \\hat{y} = \\arg\\max_{k \\in \\{1, \\dots, K\\}} g_k(x)",
          noteAr: "لكل فئة `k` ندرّب مصنف `SVM` ثنائي يفصل الفئة `k` عن جميع الفئات الـ `K − 1` الأخرى معاً، ونختار عند التنبؤ الفئة صاحبة أعلى درجة."
        }
      ],
      examSteps: [
        {
          titleEn: "Step 1: Construct the K Binary SVMs (Training)",
          textEn: "For K classes (e.g., K = 10 students → 10 binary SVMs; here K = 3 → 3 binary SVMs): SVM k separates Class k from all remaining classes combined.",
          math: "SVM 1: Class 1 vs {2,3};   SVM 2: Class 2 vs {1,3};   SVM 3: Class 3 vs {1,2}",
          latex: "\\text{SVM } k: \\; \\text{Class } k \\;\\text{ vs. }\\; \\{1, \\dots, K\\} \\setminus \\{k\\}, \\qquad k = 1, \\dots, K",
          table: null
        },
        {
          titleEn: "Step 2: Compare Scores & Select arg max",
          textEn: "Evaluate all 3 SVMs on sample x and select the class with the largest decision score:",
          math: "g₁(x) = 2.5 > g₂(x) = 1.8 > g₃(x) = 0.3  ⇒  ŷ = arg max_k g_k(x) = Class 1",
          latex: "g_1(x) = 2.5 > g_2(x) = 1.8 > g_3(x) = 0.3 \\implies \\hat{y} = \\arg\\max_k g_k(x) = \\boxed{\\text{Class } 1}",
          table: null
        }
      ],
      finalAnswerEn: "Train K binary SVMs (10 for 10 students; 3 here); since g₁(x) = 2.5 is largest, predict Class 1.",
      finalAnswerLatex: "\\max_k g_k(x) = g_1(x) = 2.5 \\implies \\boxed{\\hat{y} = \\text{Class } 1}",
      finalAnswerAr: "تحتاج استراتيجية `OvR` إلى `K` مصنفات ثنائية (مثل `10` نماذج لـ `10` طلاب)، وفي المثال الثلاثي نفوز بـ `Class 1` لأن `g₁(x) = 2.5` هي أعلى درجة.",
      explanationAr: {
        overview: "يوضّح هذا المثال (`Slide 49`) كيف نحل مشكلة التصنيف متعدد الفئات باستخدام خوارزمية `SVM` الثنائية بطبيعتها عبر استراتيجية `One-vs-Rest (OvR)`.",
        steps: [
          "في التدريب: نُنشئ `K` مصنفات ثنائية مستقلة، كل مصنف يعتبِر فئته `+1` وباقي الفئات الـ `K − 1` معاً `−1`.",
          "في الاختبار: نحسب درجة العينة `g_k(x)` من كل مصنف، ونقارن `2.5` مقابل `1.8` مقابل `0.3`.",
          "أكبر درجة هي `2.5` من `SVM 1`، إذن التنبؤ النهائي هو `Class 1`."
        ],
        examTip: "لو سألك في الامتحان: «كم مصنف `SVM` ثنائي يلزم لتصنيف `K = 10` فئات (أو `10` طلاب) باستخدام `One-vs-Rest`؟» الإجابة المباشرة هي `K = 10` مصنفات ثنائية."
      }
    },
    {
      id: "7.9",
      kind: "notebook",
      slideRef: "Slides 57–61",
      shortLabelAr: "تفسير نتائج GridSearchCV (SVM SP 8)",
      titleEn: "SVM Solved Problem 8: Interpreting GridSearchCV Results",
      titleAr: "مسألة SVM المحلولة 8: تفسير نتائج GridSearchCV وتشخيص حالة النموذج (4 أسئلة)",
      givenEn: "Output of Scikit-learn GridSearchCV on an SVM model: Best Parameters = {'C': 10, 'gamma': 0.01, 'kernel': 'rbf'}, Best Cross-Validation Score = 0.95, and Test Accuracy = 0.93.",
      requiredEn: "Answer all four exam questions: (1) What does C = 10 mean? (2) What does gamma = 0.01 mean? (3) Why is test accuracy (0.93) lower than CV score (0.95)? (4) Is the model overfitting or underfitting?",
      dataBlocks: [
        {
          type: "code",
          content: "Best Parameters: {'C': 10, 'gamma': 0.01, 'kernel': 'rbf'}\nBest Cross-Validation Score: 0.95\nTest Accuracy: 0.93"
        }
      ],
      formulas: [
        {
          labelEn: "Generalization Gap & Hyperparameter Effects",
          math: "Gap = CV_score − Test_accuracy = 0.95 − 0.93 = 0.02 (2%)",
          latex: "\\Delta_{\\text{gap}} = \\text{CV Score} - \\text{Test Accuracy} = 0.95 - 0.93 = 0.02 \\; (2\\%)",
          noteAr: "فجوة صغيرة جداً (`0.02`) مع ارتفاع الدرجتين معاً (`0.95` و `0.93`) تشير إلى ملاءمة ممتازة وتعميم قوي."
        }
      ],
      examSteps: [
        {
          titleEn: "Question 1 (Slide 58): What does C = 10 mean?",
          textEn: "C is the regularization hyperparameter controlling the trade-off between maximizing the margin and minimizing training errors. Larger C (like 10) imposes a moderately high misclassification penalty → smaller margin, less tolerance for errors, relatively focused on fitting training data well (whereas smaller C gives a wider margin and stronger regularization).",
          math: "C = 10 ⇒ Moderately high misclassification penalty (smaller margin, focused on fitting training data)",
          latex: "C = 10 \\implies \\text{Moderately high penalty for misclassification (smaller margin)}",
          table: null
        },
        {
          titleEn: "Question 2 (Slide 59): What does gamma = 0.01 mean?",
          textEn: "Gamma (γ) controls how far the influence of a single training example reaches in the RBF kernel. Low gamma (0.01) means a wider radius of influence → a relatively smooth, less complex decision boundary (whereas high gamma gives very localized influence and can overfit easily).",
          math: "γ = 0.01 (Low) ⇒ Wider influence ⇒ Relatively smooth, less complex boundary",
          latex: "\\gamma = 0.01 \\text{ (Low)} \\implies \\text{Wider influence} \\implies \\text{Relatively smooth decision boundary}",
          table: null
        },
        {
          titleEn: "Question 3 (Slide 60): Why is Test Accuracy (0.93) lower than CV Score (0.95)?",
          textEn: "This tiny 0.02 drop is normal and expected: CV score (0.95) is estimated on folds of the training data used during model selection/tuning, whereas test accuracy (0.93) is an independent evaluation on completely unseen hold-out data. A gap of only 0.02 indicates good generalization.",
          math: "CV (0.95, used for tuning) − Test (0.93, unseen hold-out) = 0.02 (normal, small drop)",
          latex: "0.95 - 0.93 = 0.02 \\quad (\\text{Normal slight drop on completely unseen hold-out test set})",
          table: null
        },
        {
          titleEn: "Question 4 (Slide 61): Is the model overfitting or underfitting?",
          textEn: "NEITHER strongly! Both scores are high (0.95 and 0.93) and the gap between them is very small (0.02). Conclusion: the model is well-fitted (good fit) with good generalization — no clear sign of overfitting (large gap) or underfitting (both scores low).",
          math: "Both scores high + tiny gap (0.02) ⇒ Well-fitted (good generalization); neither overfitting nor underfitting",
          latex: "\\text{CV} = 0.95,\\; \\text{Test} = 0.93,\\; \\Delta = 0.02 \\implies \\boxed{\\text{Well-fitted (Good generalization)}}",
          table: {
            type: "table",
            headers: [
              "Diagnostic Question",
              "Exam-Ready Answer"
            ],
            rows: [
              [
                "1. C = 10",
                "Moderately high misclassification penalty → smaller margin, focused on fitting training data"
              ],
              [
                "2. gamma = 0.01",
                "Low γ → wider radius of influence → relatively smooth, less complex RBF boundary"
              ],
              [
                "3. 0.93 < 0.95",
                "Normal slight drop (0.02): CV tuned on training folds vs. truly unseen hold-out test set"
              ],
              [
                "4. Overfit / Underfit?",
                "Neither strongly — model is WELL-FITTED with good generalization"
              ]
            ]
          }
        }
      ],
      finalAnswerEn: "(1) C=10: moderately high penalty; (2) γ=0.01: wider influence & relatively smooth boundary; (3) 0.02 drop is normal on unseen test data; (4) Neither strongly — well-fitted with good generalization.",
      finalAnswerLatex: "\\boxed{\\text{Well-fitted model with good generalization}} \\quad (C=10\\text{ mod. high},\\; \\gamma=0.01\\text{ smooth},\\; \\Delta=0.02\\text{ normal})",
      finalAnswerAr: "الخلاصة: `C = 10` عقوبة متوسطة إلى عالية، `gamma = 0.01` حد أملس نسبياً بتأثير واسع، الفارق `0.02` طبيعي ومتوقع على بيانات اختبار غير مرئية، والنموذج ملاءَم جيداً (`Well-fitted`) ويعمّم بكفاءة بلا `Overfitting` أو `Underfitting`.",
      explanationAr: {
        overview: "المسألة المحلولة `8` (`Slides 57–61`) مسألة تفسيرية ذهبية تجمع بين فهم `C` و `gamma` والـ `Cross-Validation` وتشخيص `Overfitting / Underfitting` في سؤال واحد.",
        steps: [
          "إجابة السؤال `1`: اذكر وظيفة `C` (الموازنة بين الهامش والأخطاء)، ثم فسّر أن `C = 10` عقوبة متوسطة إلى عالية تعني هامشاً أصغر وتركيزاً أعلى على ملاءمة التدريب.",
          "إجابة السؤال `2`: اذكر وظيفة `gamma` (مدى تأثير كل عينة في `RBF`)، ثم فسّر أن `gamma = 0.01` قيمة منخفضة تعطي تأثيراً أوسع وحدّاً أملساً نسبياً.",
          "إجابة السؤال `3`: وضّح أن `0.95` حُسبت على طيات التدريب أثناء ضبط المعاملات بينما `0.93` على `Hold-out test set` لم يره النموذج قط، فالفارق `0.02` طبيعي جداً.",
          "إجابة السؤال `4`: قارن العلامتين: لا يوجد `Overfitting` (لعدم وجود فجوة كبيرة) ولا `Underfitting` (لارتفاع الدرجتين معاً)، إذن `Well-fitted`."
        ],
        examTip: "احفظ المعيار الذهبي في `Slide 61`: (1) درجتان عاليتان وفجوة صغيرة = `Well-fitted`، (2) فجوة كبيرة بين `CV` و `Test` = `Overfitting`، (3) درجتان منخفضتان معاً على `CV` و `Test` = `Underfitting`."
      }
    },
    {
      id: "7.10",
      kind: "notebook",
      slideRef: "Slide 62 (Lab Exercise 1)",
      shortLabelAr: "تمرين 1: الهامش ومتجهات الدعم",
      titleEn: "Lab Exercise 1: Margin Calculation & Identifying Support Vectors",
      titleAr: "التمرين العملي 1: حساب عرض الهامش وتحديد متجهات الدعم لـ w = (2, 3), b = −6",
      givenEn: "A linear SVM with weight vector w = (2, 3) and bias b = −6, and four labelled points: A = (1, 2) [label +1], B = (3, 0) [label +1], C = (0, 0) [label −1], and D = (1, 1) [label −1].",
      requiredEn: "(1) Calculate the canonical margin width M. (2) Identify which of the points A, B, C, D are Support Vectors (satisfying wᵀx + b = ±1).",
      dataBlocks: [],
      formulas: [
        {
          labelEn: "Margin Width & Canonical Support Vector Test",
          math: "M = 2 / ||w|| = 2 / √(w₁² + w₂²);   SV condition: g(x) = wᵀx + b = ±1 (matching label y)",
          latex: "M = \\frac{2}{\\|w\\|} = \\frac{2}{\\sqrt{w_1^2 + w_2^2}}, \\qquad \\text{SV Condition: } g(x) = w^\\top x + b = \\pm 1",
          noteAr: "نحسب أولاً `||w|| = √(2² + 3²) = √13` ثم نختبر كل نقطة في `g(x) = 2x₁ + 3x₂ − 6` لنرى أيها يساوي `+1` أو `−1` بالضبط."
        }
      ],
      examSteps: [
        {
          titleEn: "Step 1: Calculate ||w|| and Margin Width M",
          textEn: "Compute the Euclidean norm of w = (2, 3) and substitute into M = 2 / ||w||:",
          math: "||w|| = √(2² + 3²) = √(4 + 9) = √13 ≈ 3.6056;   M = 2 / √13 ≈ 0.5547",
          latex: "\\|w\\| = \\sqrt{2^2 + 3^2} = \\sqrt{4 + 9} = \\sqrt{13} \\approx 3.6056, \\qquad M = \\frac{2}{\\sqrt{13}} \\approx \\boxed{0.5547}",
          table: null
        },
        {
          titleEn: "Step 2: Evaluate g(x) = 2x₁ + 3x₂ − 6 for Every Point",
          textEn: "Test A, B, C, and D against the canonical margin condition wᵀx + b = ±1:",
          math: "g(A) = 2(1)+3(2)−6 = +2;  g(B) = 2(3)+3(0)−6 = 0;  g(C) = 2(0)+3(0)−6 = −6;  g(D) = 2(1)+3(1)−6 = −1",
          latex: "\\begin{aligned} g(A) &= 2(1) + 3(2) - 6 = +2 \\; (> +1) \\\\ g(B) &= 2(3) + 3(0) - 6 = 0 \\; (\\text{on decision boundary}) \\\\ g(C) &= 2(0) + 3(0) - 6 = -6 \\; (< -1) \\\\ g(D) &= 2(1) + 3(1) - 6 = -1 \\; (= -1\\text{ margin boundary}) \\end{aligned}",
          table: {
            type: "table",
            headers: [
              "Point",
              "Label y",
              "g(x) = 2x₁ + 3x₂ − 6",
              "Position Relative to Margin",
              "Canonical SV?"
            ],
            rows: [
              [
                "A = (1, 2)",
                "+1",
                "+2",
                "> +1 (correctly classified, outside margin)",
                "No"
              ],
              [
                "B = (3, 0)",
                "+1",
                "0",
                "= 0 (lies on decision boundary, inside margin)",
                "No (margin violation / ξ = 1)"
              ],
              [
                "C = (0, 0)",
                "−1",
                "−6",
                "< −1 (correctly classified, outside margin)",
                "No"
              ],
              [
                "D = (1, 1)",
                "−1",
                "−1",
                "= −1 (exactly on −1 margin boundary)",
                "YES — Support Vector"
              ]
            ]
          }
        }
      ],
      finalAnswerEn: "M = 2 / √13 ≈ 0.555; ONLY D = (1, 1) lies on the canonical ±1 margin boundaries (g(D) = −1). (Note: B(3, 0) gives g = 0 on the decision boundary itself.)",
      finalAnswerLatex: "M = \\frac{2}{\\sqrt{13}} \\approx \\boxed{0.555}, \\qquad \\text{Canonical Support Vector: } \\boxed{D = (1, 1)} \\; \\bigl(g(D) = -1\\bigr)",
      finalAnswerAr: "عرض الهامش `M = 2 / √13 ≈ 0.555`، والنقطة الوحيدة التي تقع على حدي الهامش القياسيين (`±1`) هي `D = (1, 1)` (`g(D) = −1`)، بينما `B(3, 0)` تقع على حد القرار نفسه (`g = 0`).",
      explanationAr: {
        overview: "هذا التمرين (`Exercise 1`, `Slide 62`) يختبر مهارتين أساسيتين في آن واحد: حساب الهامش عندما لا يكون `||w||` عدداً صحيحاً (`√13`)، والتمييز الدقيق بين حد القرار (`g = 0`) وحدي الهامش (`g = ±1`).",
        steps: [
          "نحسب `||w|| = √(2² + 3²) = √(4 + 9) = √13 ≈ 3.6056`، ومنها `M = 2 / √13 ≈ 0.5547`.",
          "نعوّض بالنقاط الأربع في `g(x) = 2x₁ + 3x₂ − 6`: نجد `g(A) = +2` (خارج الهامش)، `g(B) = 0` (على حد القرار نفسه!)، `g(C) = −6` (خارج الهامش)، و `g(D) = −1` (بالضبط على حد الهامش السالب).",
          "وبالتالي في الصيغة القياسية (`wᵀx + b = ±1`) تكون النقطة `D = (1, 1)` وحدها هي `Support Vector`."
        ],
        examTip: "انتبه للنقطة `B = (3, 0)`: ناتجها `0` أي تقع على «حد القرار» (`Decision boundary`) وليست على `wᵀx + b = +1`! (وفي `Soft-Margin SVM` تعتبر نقطة منتهِكة للهامش بـ `ξ = 1`، أما وفق اختبار الصيغة القياسية `wᵀx + b = ±1` في المحاضرة فهي ليست على حدي الهامش، ووحدها `D` تحقق `−1`)."
      }
    },
    {
      id: "7.11",
      kind: "notebook",
      slideRef: "Slides 62–63 (Lab Exercises 2 & 3)",
      shortLabelAr: "تمرينا 2 و 3: أثر C ومقارنة النوى (Python)",
      titleEn: "Lab Exercises 2 & 3: Effect of C & Kernel Comparison on Iris (Python / Scikit-learn)",
      titleAr: "التمرينان العمليان 2 و 3: مقارنة C = 0.01 مع C = 100 ومقارنة النوى (Linear / RBF / Poly) على بيانات Iris",
      givenEn: "Using the Iris dataset (150 samples, 3 classes, 70/30 stratified split with random_state=42 from Slides 52–53): Exercise 2 runs SVC with C = 0.01 vs. C = 100 and compares accuracy and number of support vectors; Exercise 3 runs SVC with kernel='linear', kernel='rbf', and kernel='poly' (degree=3) and compares accuracy.",
      requiredEn: "Provide the complete Scikit-learn code for both lab exercises and explain the theoretical & practical differences in accuracy, margin width, and number of support vectors.",
      dataBlocks: [
        {
          type: "code",
          content: "from sklearn.datasets import load_iris\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.svm import SVC\nfrom sklearn.metrics import accuracy_score\n\nX, y = load_iris(return_X_y=True)\nX_train, X_test, y_train, y_test = train_test_split(\n    X, y, test_size=0.3, random_state=42, stratify=y\n)\n\n# Exercise 2: Effect of C\nfor c_val in [0.01, 100]:\n    m = SVC(kernel='rbf', C=c_val, gamma='scale').fit(X_train, y_train)\n    acc = accuracy_score(y_test, m.predict(X_test))\n    print(f\"C={c_val}: acc={acc:.4f}, total_SVs={sum(m.n_support_)}\")\n\n# Exercise 3: Kernel Comparison\nfor k, kw in [('linear', {}), ('rbf', {'gamma':'scale'}), ('poly', {'degree':3, 'gamma':'scale'})]:\n    m = SVC(kernel=k, C=1.0, **kw).fit(X_train, y_train)\n    acc = accuracy_score(y_test, m.predict(X_test))\n    print(f\"kernel={k}: acc={acc:.4f}, total_SVs={sum(m.n_support_)}\")"
        }
      ],
      formulas: [
        {
          labelEn: "Soft-Margin Objective & Three Tested Kernels (Slides 38 & 46)",
          math: "Linear: xᵢᵀxⱼ;   RBF: exp(−γ||xᵢ − xⱼ||²);   Poly (d=3): (xᵢᵀxⱼ + c)³",
          latex: "K_{\\text{lin}} = x_i^\\top x_j, \\qquad K_{\\text{rbf}} = \\exp\\!\\left(-\\gamma\\|x_i - x_j\\|^2\\right), \\qquad K_{\\text{poly}} = (x_i^\\top x_j + c)^3",
          noteAr: "في كود `Scikit-learn` يُرجع `model.n_support_` عدد متجهات الدعم لكل فئة، ومجموعه يعطي العدد الكلي للـ `Support Vectors`."
        }
      ],
      examSteps: [
        {
          titleEn: "Exercise 2 Analysis: C = 0.01 vs. C = 100 (Accuracy & Support Vectors)",
          textEn: "Explain how C changes the margin width, accuracy, and number of Support Vectors:",
          math: "Small C (0.01) ⇒ Wide margin ⇒ MORE Support Vectors;   Large C (100) ⇒ Narrow margin ⇒ FEWER Support Vectors",
          latex: "C = 0.01 \\implies \\text{Wide margin, MORE SVs (strong reg.)}; \\qquad C = 100 \\implies \\text{Narrow margin, FEWER SVs (fit closely)}",
          table: {
            type: "table",
            headers: [
              "Setting",
              "Margin Width",
              "# of Support Vectors",
              "Behavior on Iris"
            ],
            rows: [
              [
                "C = 0.01 (Small)",
                "Very wide (strong regularization)",
                "MANY SVs (nearly all training samples fall in/on wide margin)",
                "May underfit slightly if C is too small, lowering accuracy"
              ],
              [
                "C = 100 (Large)",
                "Narrow (high error penalty)",
                "FEW SVs (tight margin around boundary)",
                "High accuracy on clean Iris, but higher overfitting risk on noisy data"
              ]
            ]
          }
        },
        {
          titleEn: "Exercise 3 Analysis: Comparing Linear, RBF, and Poly (degree=3) on Iris",
          textEn: "Compare how each kernel handles Iris's class geometry (Setosa is cleanly linearly separable; Versicolor and Virginica are nearly linearly separable with slight curvature):",
          math: "Iris is nearly linearly separable ⇒ Linear & RBF achieve very high/top accuracy; Poly(3) also fits curved boundary",
          latex: "\\text{Iris geometry (nearly linear)} \\implies \\text{Linear \\& RBF perform strongly; Poly}(d=3)\\text{ adds degree-3 curvature}",
          table: {
            type: "table",
            headers: [
              "Kernel",
              "Decision Boundary Shape",
              "Why It Performs Well / Caveat on Iris"
            ],
            rows: [
              [
                "linear",
                "Straight hyperplanes",
                "Top/near-top accuracy with minimal complexity because Iris classes are nearly linearly separable"
              ],
              [
                "rbf",
                "Flexible smooth non-linear",
                "Default choice (100% on Iris in Slide 53); handles both linear and subtle non-linear overlap gracefully"
              ],
              [
                "poly (degree=3)",
                "Cubic curved boundaries",
                "High accuracy on Iris, though cubic curvature can be unnecessarily complex / sensitive to scaling"
              ]
            ]
          }
        }
      ],
      finalAnswerEn: "Exercise 2: C = 0.01 yields a wider margin with MORE support vectors (possible underfitting if too small), whereas C = 100 yields a narrower margin with FEWER support vectors (tighter fit, higher overfitting risk). Exercise 3: Linear and RBF perform best/top on Iris because Iris is nearly linearly separable and RBF adapts smoothly without prior distribution knowledge.",
      finalAnswerLatex: "\\text{Ex 2: } C=0.01 \\to \\text{More SVs},\\; C=100 \\to \\text{Fewer SVs}; \\qquad \\text{Ex 3: } \\text{Linear \\& RBF excel on Iris}",
      finalAnswerAr: "في التمرين `2`: `C = 0.01` يعطي هامشاً واسعاً وعدداً «أكبر» من متجهات الدعم (وقد يقلل الدقة لو صغر جداً)، بينما `C = 100` يعطي هامشاً ضيقاً وعدداً «أقل» من متجهات الدعم؛ وفي التمرين `3`: تتفوق نواتا `linear` و `rbf` على `Iris` لأن بياناته شبه قابلة للفصل الخطي وتتميز `rbf` بمرونتها العالية.",
      explanationAr: {
        overview: "يختبر هذان التمرينان (`Slides 62–63`) الفهم العملي لأهم معاملين في `SVC`: معامل التنظيم `C` ونوع النواة `kernel` على نفس بيانات `Iris` المستخدمة في `Slides 52–53`.",
        steps: [
          "التمرين `2` (`C = 0.01` مقابل `C = 100`): عند `C = 0.01` يصبح شريط الهامش عريضاً جداً فتدخل داخله أغلب عينات التدريب كمتجهات دعم (`More SVs`) وقد تنخفض الدقة بسبب التنظيم الزائد (`Underfitting`)؛ بينما عند `C = 100` يضيق الشريط فتقل متجهات الدعم (`Fewer SVs`) وترتفع الدقة على بيانات `Iris` النظيفة لكن يرتفع خطر الـ `Overfitting` لو كانت البيانات فيها ضوضاء.",
          "التمرين `3` (`linear` و `rbf` و `poly degree=3`): لأن فئات `Iris` شبه قابلة للفصل الخطي، تحقق `linear` دقة ممتازة بأبسط نموذج، وتحقق `rbf` أيضاً دقة ممتازة (`100%` في `Slide 53`) لقدرتها على تقريب الحدود الخطية وغير الخطية بسلاسة، بينما `poly (degree=3)` تضيف انحناءً تكعيبياً قد لا يكون ضرورياً."
        ],
        examTip: "لو جاءك في الامتحان سؤال مقالي أو اختياري: «عند زيادة `C` من `0.01` إلى `100` ماذا يحدث لعدد الـ `Support Vectors`؟» الإجابة الحاسمة: **يقل عدد متجهات الدعم** لأن الهامش يضيق!"
      }
    },
    {
      id: "7.12",
      kind: "notebook",
      slideRef: "Slide 63 (Lab Exercise 4)",
      shortLabelAr: "تمرين 4: حساب قيمة نواة RBF",
      titleEn: "Lab Exercise 4: Calculating the RBF Kernel Value",
      titleAr: "التمرين العملي 4: حساب قيمة نواة RBF بين (0, 0) و (1, 1) عند γ = 0.5",
      givenEn: "Two 2D points: x₁ = (0, 0) and x₂ = (1, 1), with RBF parameter γ = 0.5.",
      requiredEn: "Calculate the exact and numerical RBF kernel value K(x₁, x₂).",
      dataBlocks: [],
      formulas: [
        {
          labelEn: "RBF (Gaussian) Kernel Formula",
          math: "K(x₁, x₂) = exp(−γ ||x₁ − x₂||²)",
          latex: "K(x_1, x_2) = \\exp\\!\\left(-\\gamma \\|x_1 - x_2\\|^2\\right)",
          noteAr: "نحسب أولاً مربع المسافة الإقليدية `||x₁ − x₂||²` بدون جذر، ثم نضربه في `−γ` ونأخذ الدالة الأسية `exp`."
        }
      ],
      examSteps: [
        {
          titleEn: "Step 1: Compute the Squared Euclidean Distance ||x₁ − x₂||²",
          textEn: "Evaluate (0 − 1)² + (0 − 1)²:",
          math: "||x₁ − x₂||² = (0 − 1)² + (0 − 1)² = (−1)² + (−1)² = 1 + 1 = 2",
          latex: "\\|x_1 - x_2\\|^2 = (0 - 1)^2 + (0 - 1)^2 = (-1)^2 + (-1)^2 = 1 + 1 = 2",
          table: null
        },
        {
          titleEn: "Step 2: Substitute into the RBF Kernel Formula",
          textEn: "Multiply by −γ = −0.5:",
          math: "K(x₁, x₂) = exp(−0.5 × 2) = exp(−1) = 1 / e",
          latex: "K(x_1, x_2) = \\exp(-0.5 \\times 2) = \\exp(-1) = \\frac{1}{e}",
          table: null
        },
        {
          titleEn: "Step 3: Compute the Numerical Value",
          textEn: "Using e ≈ 2.7182818:",
          math: "e^(−1) = 1 / 2.7182818 ≈ 0.3679",
          latex: "e^{-1} \\approx 0.367879 \\approx \\boxed{0.3679}",
          table: null
        }
      ],
      finalAnswerEn: "||x₁ − x₂||² = 2 ⇒ K(x₁, x₂) = exp(−1) = 1/e ≈ 0.3679.",
      finalAnswerLatex: "K(x_1, x_2) = \\exp(-1) = \\frac{1}{e} \\approx \\boxed{0.3679}",
      finalAnswerAr: "مربع المسافة الإقليدية يساوي `2`، وعند ضربه في `−0.5` نحصل على `K(x₁, x₂) = e^(−1) ≈ 0.3679` (تشابه متوسط إلى منخفض نسبياً).",
      explanationAr: {
        overview: "هذا التمرين (`Exercise 4`, `Slide 63`) تطبيق عددي ثانٍ وممتاز على نواة `RBF` يعطينا القيمة المشهورة `e^(−1) ≈ 0.3679`.",
        steps: [
          "نحسب مربع المسافة: `||x₁ − x₂||² = (0 − 1)² + (0 − 1)² = 1 + 1 = 2`.",
          "نعوّض في القانون: `K = exp(−0.5 × 2) = exp(−1) = 1 / e`.",
          "القيمة العددية: `1 / 2.71828 ≈ 0.3679`."
        ],
        examTip: "تأكّد ألا تأخذ الجذر التربيعي (`√2`) عند التعويض في `RBF`، واحفظ القيمة المرجعية `e^(−1) ≈ 0.3679` لأنها تتكرر كثيراً في مسائل الامتحانات بدون آلة حاسبة!"
      }
    }
  ]
});
