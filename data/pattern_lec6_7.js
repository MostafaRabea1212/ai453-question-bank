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
      type: "tf",
      questionEn: "True or False: In a linear discriminant function g(x) = w₁x₁ + w₂x₂ + b, a feature with a larger weight magnitude |wᵢ| is ALWAYS guaranteed to be more important, even when input features are measured on different numerical scales.",
      options: {
        T: "True (صح)",
        F: "False (غلط)"
      },
      answer: "F",
      hintAr: {
        questionExplain: "العبارة بتدّعي إن الخاصية صاحبة الوزن الأكبر `|wᵢ|` في الدالة الخطية مضمون دايماً إنها الأهم حتى لو مقاييس الخصائص (`Feature scales`) مختلفة.",
        conceptClue: "ارجع للملحوظة الصريحة أسفل `Slide 6` (`Note: Weight magnitude alone...`): تخيل ميزة طول بالسنتيمتر (`170`) وميزة نسبة بين `0` و `1` — هل مقارنة `|w₁|` و `|w₂|` مباشرة تكون عادلة؟",
        watchOut: "انتبه لكلمة `ALWAYS` (دائماً) في العبارة — راجع أثر اختلاف مقاييس الخصائص قبل ما تحكم!"
      },
      whyEn: "False (Slide 6): Weight magnitude alone is NOT a reliable measure of feature importance when feature scales differ.",
      explanationAr: {
        questionExplain: "السؤال يختبر الملحوظة التحذيرية المهمة في `Slide 6` حول تفسير أوزان الدالة المميّزة الخطية.",
        summary: "العبارة خاطئة (`False` — غلط): مقدار الوزن وحده `|wᵢ|` ليس مقياساً موثوقاً لأهمية الخاصية عند اختلاف مقاييس الخصائص (`Feature scales`).",
        details: [
          "نص `Slide 6`: `Weight magnitude alone is not a reliable measure of feature importance when feature scales differ`.",
          "مثال يوضّح الفكرة: إذا تغيّرت `x₁` في النطاق `[0, 1000]` وتغيّرت `x₂` في النطاق `[0, 1]`، فقد يكون `w₁ = 0.05` (إسهامه حتى `50`) أهم بكثير من `w₂ = 3` (إسهامه حتى `3`) رغم أن `|w₂| > |w₁|`.",
          "لمقارنة أهمية الأوزان بشكل عادل يجب أولاً توحيد مقاييس الخصائص (`Feature scaling / standardization`)."
        ],
        whyOthersWrong: "الاختيار (`True` — صح) خاطئ لأن اختلاف مقاييس الخصائص يغيّر قيم الأوزان تلقائياً للتعويض عن الوحدات، فلا يضمن أكبر `|wᵢ|` أهمية أعلى بدون تطبيع البيانات."
      }
    },
    {
      num: 35,
      type: "tf",
      questionEn: "True or False: In a linear discriminant function g(x) = w₁x₁ + w₂x₂ + b, changing the bias term b shifts the position of the decision boundary without changing its slope, whereas changing a weight wᵢ can alter both the slope and orientation of the boundary.",
      options: {
        T: "True (صح)",
        F: "False (غلط)"
      },
      answer: "T",
      hintAr: {
        questionExplain: "العبارة تقارن الأثر الهندسي لتغيير الانحياز `b` مقابل تغيير أحد الأوزان `wᵢ` على حد القرار الخطي.",
        conceptClue: "أعد كتابة `w₁x₁ + w₂x₂ + b = 0` على الصورة `x₂ = (−w₁/w₂)x₁ + (−b/w₂)`: هل يظهر `b` داخل الميل `−w₁/w₂` أم في المقطع الرأسي فقط؟ وراجع نقاط `Slide 6`.",
        watchOut: "فرّق بدقة بين «إزاحة الموضع» (`Shift position`) وبين «تغيير الميل والاتجاه» (`Change slope and orientation`)."
      },
      whyEn: "True (Slides 6 & 14): The bias b shifts the position (intercept) of the decision boundary parallel to itself, while changing a weight wᵢ changes both its slope (−w₁/w₂) and orientation.",
      explanationAr: {
        questionExplain: "السؤال يختبر الفهم الهندسي لمعاملات الدالة الخطية في `Slides 6, 11, 14`.",
        summary: "العبارة صحيحة (`True` — صح): تغيير الانحياز `b` يزيح موضع حد القرار دون تغيير ميله، بينما تغيير أي وزن `wᵢ` يمكن أن يغيّر كلاً من الميل والاتجاه (`Slope & Orientation`).",
        details: [
          "من المعادلة `x₂ = −(w₁/w₂)x₁ − (b/w₂)` نرى أن الميل يعتمد فقط على نسبة الأوزان `−w₁/w₂`، بينما يظهر `b` في حد الإزاحة `−b/w₂` فقط.",
          "يؤكد `Slide 6` صراحةً: `The bias shifts the position of the decision boundary` و `Changing a weight can change both the slope and orientation of the boundary`."
        ],
        whyOthersWrong: "الاختيار (`False` — غلط) خاطئ لأن الانحياز `b` لا يدخل أصلاً في حساب الميل `−w₁/w₂` فيكتفي بإزاحة الخط موازياً لنفسه، بينما تعديل `w₁` أو `w₂` يغيّر الميل واتجاه المتجه العمودي `w`."
      }
    },
    {
      num: 36,
      type: "tf",
      questionEn: "True or False: For the discriminant function g(x) = 2x₁ + x₂ − 5, the sample x = (2, 1) produces a strictly positive discriminant score and lies strictly inside the Class +1 region away from the decision boundary.",
      options: {
        T: "True (صح)",
        F: "False (غلط)"
      },
      answer: "F",
      hintAr: {
        questionExplain: "العبارة بتقول إن النقطة `x = (2, 1)` في الدالة `g(x) = 2x₁ + x₂ − 5` بتدي نتيجة موجبة تماماً وبتقع بعيداً عن حد القرار داخل `Class +1`.",
        conceptClue: "اعمل تعويض سريع جداً في `g(2, 1) = 2(2) + 1 − 5` — الرقم اللي هيطلعلك كام بالضبط؟ وده كان موضوع المسألة المحلولة `3` في `Slide 10`!",
        watchOut: "احسب `2×2 + 1 − 5` بتركيز، وتذكّر ماذا تعني النتيجة الصفرية هندسياً!"
      },
      whyEn: "False (Slide 10, Solved Problem 3): g(2, 1) = 2(2) + 1 − 5 = 0, so the point lies EXACTLY on the decision boundary (not strictly positive away from it).",
      explanationAr: {
        questionExplain: "السؤال يختبر المسألة المحلولة `3` (`Slide 10`: `A Point on the Boundary`).",
        summary: "العبارة خاطئة (`False` — غلط): بالتعويض نجد `g(2, 1) = 2(2) + 1 − 5 = 0`، وبالتالي تقع النقطة تماماً «على حد القرار» (`On the decision boundary`) ولا تعطي نتيجة موجبة بعيداً عنه.",
        details: [
          "الحساب (`Slide 10`): `g(2, 1) = 2(2) + 1 − 5 = 4 + 1 − 5 = 0`.",
          "القاعدة (`Slide 7` و `Slide 10`): أي نقطة تحقق `g(x) = 0` تقع بالضبط على حد القرار (`Decision boundary`) الفاصل بين الفئتين."
        ],
        whyOthersWrong: "الاختيار (`True` — صح) خاطئ لأن `g(2, 1) = 0` وليست قيمة موجبة تماماً (`Strictly positive`)؛ فالنقطة التي أعطت نتيجة موجبة (`+3`) كانت `(3, 2)` في المسألة المحلولة `1`."
      }
    },
    {
      num: 37,
      type: "tf",
      questionEn: "True or False: In the Perceptron learning algorithm, the weight vector w and bias b are updated ONLY when a training sample is misclassified, and when the training data are not linearly separable the algorithm may never converge to zero training errors.",
      options: {
        T: "True (صح)",
        F: "False (غلط)"
      },
      answer: "T",
      hintAr: {
        questionExplain: "العبارة تجمع شرط تحديث معاملات الـ `Perceptron` (`Slide 18`) مع أحد أهم قيوده عند التعامل مع بيانات غير قابلة للفصل الخطي (`Slide 21`).",
        conceptClue: "راجع جزأين: (1) هل الـ `Perceptron` يغيّر `w, b` لو توقع العينة صح أم فقط عند الخطأ؟ (2) إذا لم يوجد خط مستقيم يفصل الفئتين أصلاً، هل يمكن للـ `Perceptron` الوصول إلى صفر أخطاء تدريب؟",
        watchOut: "تأكّد من صحة كلا شطري العبارة (`Slides 18` و `21`) قبل الإجابة."
      },
      whyEn: "True (Slides 18 & 21): The Perceptron updates w and b only on misclassified samples, and it may not converge to zero training errors when the data are not linearly separable.",
      explanationAr: {
        questionExplain: "السؤال يراجع خاصية التحديث الانتقائي وحد التقارب في الـ `Perceptron` (`Slides 18, 21`).",
        summary: "العبارة صحيحة (`True` — صح): تحدّث خوارزمية `Perceptron` الأوزان والانحياز «فقط» عند التصنيف الخاطئ، وإذا كانت البيانات غير قابلة للفصل الخطي فلن تتقارب إلى صفر أخطاء تدريب.",
        details: [
          "شرط التحديث (`Slide 18`): `If the sample is misclassified, update the parameters` — أما العينات المصنّفة صح فتُترك دون تعديل.",
          "قيد القابلية للفصل الخطي (`Slide 21`): بما أن `Perceptron` ينتج حداً خطياً فقط، فإذا تداخلت الفئتان أو كانت البيانات غير خطية فستظل هناك عينة مصنّفة خطأ على الأقل ولن يصل إلى `Zero training errors`."
        ],
        whyOthersWrong: "الاختيار (`False` — غلط) خاطئ لأن كلاً من التحديث عند الخطأ فقط وعدم التقارب لصفر خطأ مع البيانات غير القابلة للفصل الخطي منصوص عليهما حرفياً في `Slides 18` و `21`."
      }
    },
    {
      num: 38,
      type: "tf",
      questionEn: "True or False: Just like Hard-Margin SVM, the basic Perceptron algorithm directly optimizes the maximum margin between classes and always produces the exact same unique decision boundary regardless of training sample order.",
      options: {
        T: "True (صح)",
        F: "False (غلط)"
      },
      answer: "F",
      hintAr: {
        questionExplain: "العبارة بتساوي بين الـ `Perceptron` و `Hard-Margin SVM` في نقطتين: تعظيم الهامش الأقصى، وثبات الحد النهائي بغض النظر عن ترتيب عينات التدريب.",
        conceptClue: "قارن `Slide 21` (`Perceptron Limitations`) مع `Slide 26`: هل الـ `Perceptron` يعظّم الهامش (`Maximum margin`)؟ وهل ترتيب العينات (`Training order`) يغيّر الحد النهائي؟",
        watchOut: "انتبه! هذان بالضبط هما السببان الرئيسيان للانتقال من `Perceptron` إلى `SVM`!"
      },
      whyEn: "False (Slides 21 & 26): The basic Perceptron does NOT directly optimize the maximum margin, and its final boundary depends on the training order and learning settings — unlike SVM, which explicitly optimizes a margin-based objective.",
      explanationAr: {
        questionExplain: "السؤال يختبر المقارنة الجوهرية بين `Perceptron` و `SVM` الواردة في `Slides 21` و `26`.",
        summary: "العبارة خاطئة (`False` — غلط): الـ `Perceptron` لا يعظّم الهامش الأقصى مباشرةً، وحد قراره النهائي ليس فريداً بل يعتمد على ترتيب عينات التدريب وإعدادات التعلم.",
        details: [
          "من `Slide 21`: `Its final boundary can depend on the training order and learning settings` و `It does not directly optimize the maximum margin`.",
          "من `Slide 26`: `Unlike the basic Perceptron update rule, SVM training explicitly optimizes a margin-based objective` — فالـ `Perceptron` يتوقف عند أول خط يفصل بيانات التدريب حتى لو كان قريباً جداً من إحدى الفئتين."
        ],
        whyOthersWrong: "الاختيار (`True` — صح) خاطئ لأنه ينسب ميزتي `SVM` (تعظيم الهامش والحد الفريد المستقل عن ترتيب العينات) إلى الـ `Perceptron` الأساسي."
      }
    },
    {
      num: 39,
      type: "tf",
      questionEn: "True or False: In the canonical Hard-Margin SVM formulation (margin boundaries wᵀx + b = ±1), maximizing the margin width M = 2 / ||w|| is mathematically equivalent to minimizing ||w||² subject to correct classification constraints — meaning a smaller weight norm ||w|| gives a wider margin.",
      options: {
        T: "True (صح)",
        F: "False (غلط)"
      },
      answer: "T",
      hintAr: {
        questionExplain: "العبارة تختبر العلاقة الرياضية الأساسية في `Hard-Margin SVM` (`Slides 28, 30, 31, 33`) بين عرض الهامش `M` ومعيار متجه الأوزان `||w||`.",
        conceptClue: "بص للمعادلة `M = 2 / ||w||`: عشان نكبّر الكسر `2 / ||w||` لازم نعمل إيه في المقام `||w||` (وبالتالي `||w||²`)؟",
        watchOut: "راجع العلاقة العكسية بين `M` و `||w||` وتأكّد من الصيغة في `Slide 31`."
      },
      whyEn: "True (Slides 28, 31, 33): Since M = 2 / ||w||, maximizing M is mathematically equivalent to minimizing ||w||² (or ½||w||²) subject to correct classification constraints; smaller ||w|| yields a larger margin.",
      explanationAr: {
        questionExplain: "السؤال يثبّت جوهر مسألة التحسين في `Hard-Margin SVM` (`Slides 28, 30, 31`).",
        summary: "العبارة صحيحة (`True` — صح): في الصياغة القياسية `wᵀx + b = ±1` يكون عرض الهامش `M = 2 / ||w||`، ولذلك فإن تعظيم `M` يكافئ رياضياً تصغير `||w||²` (مع قيود التصنيف الصحيح)، فكلما صغر `||w||` اتّسع الهامش.",
        details: [
          "بما أن البسط ثابت (`2`) والمقام `||w|| > 0`، فإن تعظيم `2 / ||w||` يكافئ تماماً تصغير `||w||`، وتصغير `||w||²` (أو `½||w||²`) يعطي نفس الحل الأمثل بصورة تربيعية سهلة الاشتقاق والتحسين.",
          "يؤكد `Slide 31` و `Slide 33`: `The smaller the weight vector ||w||, the larger the margin`."
        ],
        whyOthersWrong: "الاختيار (`False` — غلط) خاطئ لأن كل جزء في العبارة مطابق حرفياً للصياغة الرياضية في `Slides 28–31`."
      }
    },
    {
      num: 40,
      type: "tf",
      questionEn: "True or False: In a Hard-Margin SVM, removing a correctly classified non-support-vector training sample that lies strictly outside the margin boundaries causes the decision boundary to shift noticeably.",
      options: {
        T: "True (صح)",
        F: "False (غلط)"
      },
      answer: "F",
      hintAr: {
        questionExplain: "العبارة بتدّعي إن حذف عينة تدريبية مصنّفة صح وواقعة خارج الهامش (ليست `Support Vector`) بيحرّك حد القرار في `Hard-Margin SVM` بشكل ملحوظ.",
        conceptClue: "افتكر `Slide 32` (`What are Support Vectors?`) والملاحظة عن النقطة `D(0,0)` في `Slide 35`: مين النقاط «الوحيدة» اللي بتحدد مكان حد القرار؟ وهل حذف نقطة غير داعمة يغيّر الحد؟",
        watchOut: "فرّق في ذهنك بين أثر حذف `Support Vector` وبين أثر حذف عينة عادية تقع خارج الهامش — هل يؤثر كلاهما بنفس الطريقة على حد القرار؟"
      },
      whyEn: "False (Slides 32 & 35): Only Support Vectors determine the SVM decision boundary; removing any non-support-vector sample outside the margin does NOT change the decision boundary at all.",
      explanationAr: {
        questionExplain: "السؤال يختبر خاصية اعتماد `SVM` الحصري على متجهات الدعم (`Slides 32, 35`).",
        summary: "العبارة خاطئة (`False` — غلط): حذف أي عينة ليست من متجهات الدعم وتقع خارج الهامش لا يغيّر حد القرار إطلاقاً؛ فقط حذف `Support Vector` هو ما يحرّك الحد.",
        details: [
          "نص `Slide 32`: `If you remove any other sample, the boundary does not change. If you remove a support vector, the boundary moves`.",
          "تطبيق عملي في `Slide 35`: النقطة `D(0, 0)` كانت مصنّفة صح وخارج الهامش (`g = −3 < −1`)، ونص السلايد أنها `Does not affect the boundary`."
        ],
        whyOthersWrong: "الاختيار (`True` — صح) خاطئ لأن النقاط خارج الهامش لا تساهم بأي وزن في تحديد المستوي الفاصل الأمثل (`Hyperplane`) في `Hard-Margin SVM`."
      }
    },
    {
      num: 41,
      type: "tf",
      questionEn: "True or False: The two linear SVM parameter sets Model 1 (w = (1, 1), b = −2) and Model 2 (w = (4, 4), b = −8) represent the exact same geometric decision boundary line x₁ + x₂ = 2, yet Model 1 is the canonical form with a larger margin M = 2/||w|| (≈ 1.414 vs. ≈ 0.354).",
      options: {
        T: "True (صح)",
        F: "False (غلط)"
      },
      answer: "T",
      hintAr: {
        questionExplain: "العبارة تراجع المسألة المحلولة `4` (`Slide 36`) حول نموذجين لهما نفس خط القرار `x₁ + x₂ = 2` ولكن معيارين مختلفين لمتجه الوزن `w`.",
        conceptClue: "تحقق من المعادلتين: `1x₁ + 1x₂ − 2 = 0` و `4x₁ + 4x₂ − 8 = 0`، ثم تحقق من `M₁ = 2/√2 ≈ 1.414` و `M₂ = 2/√32 ≈ 0.354`!",
        watchOut: "راجع المربع الجانبي (`Note`) في `Slide 36` الذي يجمع المعلومتين معاً."
      },
      whyEn: "True (Slide 36, Solved Problem 4): Both equations simplify to x₁ + x₂ = 2, while Model 1 has ||w₁|| = √2 → M₁ ≈ 1.414 (canonical, preferable) vs. Model 2's ||w₂|| = √32 → M₂ ≈ 0.354.",
      explanationAr: {
        questionExplain: "السؤال يراجع النتيجة الحسابية والمفاهيمية للمسألة المحلولة `4` (`Slide 36`).",
        summary: "العبارة صحيحة (`True` — صح): النموذجان يحددان نفس خط القرار `x₁ + x₂ = 2`، ولكن `Model 1` هو الصورة القياسية الأصغر في `||w||` فيعطي هامشاً أوسع (`1.414` مقابل `0.354`).",
        details: [
          "بقسمة معادلة `Model 2` (`4x₁ + 4x₂ − 8 = 0`) على `4` نحصل على `x₁ + x₂ − 2 = 0` أي `x₁ + x₂ = 2`، وهو نفس خط `Model 1`.",
          "حساب الهامشين: `M₁ = 2 / √(1²+1²) = 2 / √2 ≈ 1.414`، بينما `M₂ = 2 / √(4²+4²) = 2 / √32 ≈ 0.354`، ولذلك `Model 1` هو الأفضل."
        ],
        whyOthersWrong: "الاختيار (`False` — غلط) خاطئ لأن تطابق خط القرار الهندسي وقيمتي الهامشين `1.414` و `0.354` كلها صحيحة تماماً ومطابقة لـ `Slide 36`."
      }
    },
    {
      num: 42,
      type: "tf",
      questionEn: "True or False: Hard-Margin SVM handles noisy datasets and isolated outliers gracefully by automatically ignoring single mislabeled training points during optimization.",
      options: {
        T: "True (صح)",
        F: "False (غلط)"
      },
      answer: "F",
      hintAr: {
        questionExplain: "العبارة بتقول إن `Hard-Margin SVM` بيتعامل بمرونة مع الضوضاء والنقاط الشاذة ويتجاهل تلقائياً أي نقطة مصنّفة خطأ.",
        conceptClue: "تذكّر الشرط الصارم للـ `Hard-Margin SVM` في `Slide 37`: كام خطأ تدريب بيسمح بيه؟ وإيه اللي بيحصل لمسألة التحسين لو دخل `Outlier` واحد فقط؟",
        watchOut: "لا تخلط بين سلوك `Soft-Margin SVM` (مع `Small C`) وبين `Hard-Margin SVM`!"
      },
      whyEn: "False (Slide 37): Hard-Margin SVM requires strictly zero training errors, so even a single outlier can make the optimization problem infeasible; Soft-Margin SVM is needed to handle noise and outliers.",
      explanationAr: {
        questionExplain: "السؤال يختبر الفرق الحاسم بين `Hard-Margin` و `Soft-Margin` أمام الشواذ (`Slide 37`).",
        summary: "العبارة خاطئة (`False` — غلط): يفشل `Hard-Margin SVM` مع الضوضاء والشواذ لأنه يشترط «صفر أخطاء تدريب»، بل يكفي `Outlier` واحد ليجعل مسألة التحسين مستحيلة الحل (`Infeasible`).",
        details: [
          "نص `Slide 37`: `Hard-Margin SVM will fail because it requires zero training errors. Even one outlier can make the optimization problem infeasible`.",
          "النموذج القادر على تجاهل النقاط الشاذة والضوضاء (خاصة مع قيمة صغيرة لـ `C`) هو `Soft-Margin SVM` لا `Hard-Margin SVM`."
        ],
        whyOthersWrong: "الاختيار (`True` — صح) خاطئ لأنه ينسب مرونة `Soft-Margin SVM` إلى `Hard-Margin SVM` الذي يفرض قيوداً صارمة بلا أي تسامح."
      }
    },
    {
      num: 43,
      type: "tf",
      questionEn: "True or False: In Soft-Margin SVM with slack variables ξᵢ ≥ 0 and constraint yᵢ(wᵀxᵢ + b) ≥ 1 − ξᵢ, a training sample with 0 < ξᵢ < 1 is misclassified on the wrong side of the decision boundary.",
      options: {
        T: "True (صح)",
        F: "False (غلط)"
      },
      answer: "F",
      hintAr: {
        questionExplain: "العبارة بتفترض إن أي عينة متغير التراخي بتاعها بين `0` و `1` (`0 < ξᵢ < 1`) بتكون مصنّفة غلط (`Misclassified`) على الجانب الخاطئ من حد القرار.",
        conceptClue: "عوّض بقيمة زي `ξᵢ = 0.4` في `yᵢ(wᵀxᵢ + b) = 1 − ξᵢ = 0.6`: هل الرقم `+0.6` موجب ولا سالب؟ وما دام `yᵢ g(xᵢ) > 0` فهل العينة في الجانب الصح ولا الغلط؟",
        watchOut: "أشهر فخ في `Soft-Margin SVM` (`Slide 38`): فرّق بدقة بين انتهاك شريط الهامش وبين عبور حد القرار نفسه للجانب الخطأ — أي نطاق من قيم `ξᵢ` يقابل كل حالة؟"
      },
      whyEn: "False (Slide 38): When 0 < ξᵢ < 1, the point lies inside the margin band but is STILL correctly classified (yᵢ(wᵀxᵢ + b) > 0); misclassification occurs when ξᵢ ≥ 1.",
      explanationAr: {
        questionExplain: "السؤال يركّز على التمييز الدقيق بين نطاقي `0 < ξᵢ < 1` و `ξᵢ ≥ 1` في `Slide 38`.",
        summary: "العبارة خاطئة (`False` — غلط): عندما يكون `0 < ξᵢ < 1` تكون العينة داخل شريط الهامش لكنها «ما زالت مصنّفة بشكل صحيح» (`Correctly classified`)، ولا تُعد مصنّفة خطأ إلا عندما `ξᵢ ≥ 1`.",
        details: [
          "لأن `1 − ξᵢ > 0` حين `0 < ξᵢ < 1`، يبقى حاصل الضرب `yᵢ(wᵀxᵢ + b) > 0`، مما يعني أن إشارة `g(xᵢ)` ما زالت مطابقة لـ `yᵢ` (أي على الجانب الصحيح من حد القرار).",
          "ملخص `Slide 38`: `ξᵢ = 0` ← صح وخارج الهامش؛ `0 < ξᵢ < 1` ← داخل الهامش وصح؛ `ξᵢ ≥ 1` ← مصنّفة خطأ (`Misclassified`)."
        ],
        whyOthersWrong: "الاختيار (`True` — صح) خاطئ لأنه خلط بين انتهاك شريط الهامش (`0 < ξᵢ < 1`) وبين عبور حد القرار للجانب الخطأ (`ξᵢ ≥ 1`)."
      }
    },
    {
      num: 44,
      type: "tf",
      questionEn: "True or False: In Soft-Margin SVM, the regularization parameter C is a hyperparameter chosen by the user (not learned by the algorithm), and setting C very large (e.g., C = 1000) imposes a high misclassification penalty that produces a narrower margin, greater sensitivity to outliers, and higher risk of overfitting.",
      options: {
        T: "True (صح)",
        F: "False (غلط)"
      },
      answer: "T",
      hintAr: {
        questionExplain: "العبارة تختبر نقطتين عن المعامل `C` (`Slides 38–40`): هل هو `Hyperparameter` يختاره المستخدم؟ وماذا يحدث عند تعيين قيمة كبيرة جداً مثل `C = 1000`؟",
        conceptClue: "افتكر دالة الهدف `½||w||² + C Σξᵢ` وتشبيه المدرس الصارم (`Slide 39`) وحالة `C = 1000` في المسألة المحلولة `5` (`Slide 40`).",
        watchOut: "تأكّد من صحة كل تفصيلة في العبارة: يختاره المستخدم، عقوبة عالية، هامش أضيق، حساسية للشواذ، وخطر `Overfitting`."
      },
      whyEn: "True (Slides 38–40): C is a user-chosen hyperparameter (not learned); a very large C (e.g., 1000) heavily penalizes misclassifications, resulting in a narrower margin, outlier sensitivity, and risk of overfitting.",
      explanationAr: {
        questionExplain: "السؤال يراجع خصائص `Large C` وطبيعة المعامل `C` في `Slides 38–40`.",
        summary: "العبارة صحيحة (`True` — صح): المعامل `C` هو `Hyperparameter` يحدده المستخدم، وعند جعله كبيراً جداً (مثل `1000`) تشتد عقوبة أخطاء التدريب فيضيق الهامش ويزداد التأثر بالشواذ وخطر الـ `Overfitting`.",
        details: [
          "من `Slides 38–39`: `C is a hyperparameter chosen by the user (not learned by the algorithm)`.",
          "من `Slides 39–40`: عند `C = 1000` (كبير) يلتف الحد حول النقطة الشاذة لتجنب العقوبة العالية على `ξᵢ`، مما ينتج هامشاً ضيقاً وخطر `Overfitting`، بعكس `C = 0.01` الذي يعطي هامشاً أوسع وتعميماً أفضل."
        ],
        whyOthersWrong: "الاختيار (`False` — غلط) خاطئ لأن جميع خواص المعامل `C` وسلوك `C = 1000` المذكورة مطابقة حرفياً لـ `Slides 38–40`."
      }
    },
    {
      num: 45,
      type: "tf",
      questionEn: "True or False: The Kernel Trick allows SVM to compute dot products K(xᵢ, xⱼ) = φ(xᵢ)ᵀφ(xⱼ) in a higher-dimensional (even infinite-dimensional) feature space directly from the original input vectors without explicitly computing the transformed coordinates φ(x).",
      options: {
        T: "True (صح)",
        F: "False (غلط)"
      },
      answer: "T",
      hintAr: {
        questionExplain: "العبارة تلخص التعريف الرياضي لـ «خدعة النواة» (`Kernel Trick`) في `Slide 44`.",
        conceptClue: "تذكّر لماذا سُمّيت «خدعة» (`Trick`): لأنها تحسب الضرب النقطي في الفضاء الأعلى أبعاداً «دون» الحاجة لزيارة ذلك الفضاء فعلياً أو حساب `φ(x)` صراحةً!",
        watchOut: "راجع صيغة النواة `K(xᵢ, xⱼ) = φ(xᵢ)ᵀφ(xⱼ)` وهل تشمل حتى الفضاءات لانهائية الأبعاد (`Infinite-dimensional`) كما ورد في `Slide 44`."
      },
      whyEn: "True (Slide 44): K(xᵢ, xⱼ) = φ(xᵢ)ᵀφ(xⱼ) computes the dot product in the higher-dimensional (or even infinite-dimensional) space without explicitly computing φ(x) or visiting that space.",
      explanationAr: {
        questionExplain: "السؤال يتحقق من فهمك لجوهر الـ `Kernel Trick` (`Slides 42–44`).",
        summary: "العبارة صحيحة (`True` — صح): تحسب دالة النواة `K(xᵢ, xⱼ) = φ(xᵢ)ᵀφ(xⱼ)` الضرب النقطي في الفضاء عالي أو لانهائي الأبعاد مباشرةً من المتجهات الأصلية دون حساب الإحداثيات المحوّلة `φ(x)` صراحةً.",
        details: [
          "بما أن مسألة تحسين `SVM` تعتمد فقط على الضرب النقطي `xᵢᵀxⱼ`، يكفي استبداله بـ `K(xᵢ, xⱼ)`.",
          "يحقق ذلك كفاءة حسابية هائلة ويمكّن استخدام فضاءات لانهائية الأبعاد (مثل نواة `RBF`) التي يستحيل تمثيل `φ(x)` فيها صراحةً."
        ],
        whyOthersWrong: "الاختيار (`False` — غلط) خاطئ لأن هذا بالضبط هو التعريف الحرفي لـ `Kernel Trick` في `Slide 44`."
      }
    },
    {
      num: 46,
      type: "tf",
      questionEn: "True or False: In the RBF (Gaussian) kernel K(xᵢ, xⱼ) = exp(−γ ||xᵢ − xⱼ||²), using a VERY LARGE value of γ gives each training example a wide radius of influence, creating a smooth, almost-linear decision boundary prone to underfitting.",
      options: {
        T: "True (صح)",
        F: "False (غلط)"
      },
      answer: "F",
      hintAr: {
        questionExplain: "العبارة بتقول إن قيمة `γ` الكبيرة جداً في نواة `RBF` بتدي نصف قطر تأثير واسع وحد قرار أملس شبه خطي مع خطر `Underfitting`.",
        conceptClue: "ارجع لجدول `Slide 47` (`Large Gamma` مقابل `Small Gamma`): لما `γ` تكبر جداً في `exp(−γ ||Δ||²)`، هل النقطة تؤثر على جيران قريبين جداً فقط (`Small radius`) أم على مساحة واسعة؟",
        watchOut: "فخ عكس الجدول! راجع أي عمود في `Slide 47` يرتبط بـ `Small radius / Complex / Overfitting` وأيهما يرتبط بـ `Large radius / Smooth / Underfitting`!"
      },
      whyEn: "False (Slide 47): It is the exact opposite — a LARGE γ gives a SMALL radius of influence, producing a complex boundary prone to OVERFITTING; a SMALL γ gives a large radius and a smooth, almost-linear boundary prone to underfitting.",
      explanationAr: {
        questionExplain: "السؤال يختبر عكس العلاقة بين `γ` ونصف قطر التأثير في `Slide 47`.",
        summary: "العبارة خاطئة (`False` — غلط): العكس تماماً هو الصحيح؛ فقيمة `γ` الكبيرة تعطي «نصف قطر تأثير صغيراً» وحدّاً معقداً يسبب `Overfitting`، بينما قيمة `γ` «الصغيرة» هي التي تعطي نصف قطر كبيراً وحدّاً أملساً شبه خطي يسبب `Underfitting`.",
        details: [
          "رياضياً: في `exp(−γ ||xᵢ − xⱼ||²)`، زيادة `γ` تسرّع هبوط الدالة الأسية نحو الصفر بمجرد الابتعاد قليلاً عن النقطة ← تأثير محلي ضيق (`Small radius`) ← تعقيد و `Overfitting`.",
          "أما تصغير `γ` (مثل `gamma = 0.01` في `Slide 59`) فيجعل الدالة تهبط ببطء ← تأثير واسع (`Large radius`) ← حد قرار أملس وقد يصل إلى `Underfitting` إذا صغر أكثر من اللازم."
        ],
        whyOthersWrong: "الاختيار (`True` — صح) خاطئ لأنه نسب خصائص `Small γ` (نصف قطر كبير، حد أملس، خطر `Underfitting`) إلى `Large γ`."
      }
    },
    {
      num: 47,
      type: "tf",
      questionEn: "True or False: The RBF kernel K(xᵢ, xⱼ) = exp(−γ ||xᵢ − xⱼ||²) can be interpreted as a similarity measure between two points that approaches 1 when the points are very close (equaling 1 when xᵢ = xⱼ) and approaches 0 when the points are far apart.",
      options: {
        T: "True (صح)",
        F: "False (غلط)"
      },
      answer: "T",
      hintAr: {
        questionExplain: "العبارة تختبر تفسير نواة `RBF` كمقياس تشابه (`Similarity`) بين نقطتين عند التقارب والتباعد (`Slides 47–48`).",
        conceptClue: "جرّب حالتين في `exp(−γ ||xᵢ − xⱼ||²)` مع `γ > 0`: (1) لما النقطتان تتطابقان `||xᵢ − xⱼ||² = 0` فما قيمة `e⁰`؟ (2) لما `||xᵢ − xⱼ||² → ∞` فإلى ماذا تقترب `e^(−∞)`؟",
        watchOut: "تذكّر مثال `Slide 48` حيث المسافة `5` أعطت قيمة قريبة من `0` (`0.0821`) دلالةً على انخفاض التشابه."
      },
      whyEn: "True (Slides 47–48): For γ > 0, exp(−γ||xᵢ − xⱼ||²) equals 1 when xᵢ = xⱼ (close → near 1, high similarity) and decays toward 0 as ||xᵢ − xⱼ|| grows (far → near 0, low similarity).",
      explanationAr: {
        questionExplain: "السؤال يراجع الملاحظة التفسيرية في أسفل `Slide 47` وتطبيقها في `Slide 48`.",
        summary: "العبارة صحيحة (`True` — صح): تقيس نواة `RBF` التشابه بين نقطتين، فتساوي `1` عند التطابق (`xᵢ = xⱼ`) وتقترب من `1` عند التقارب، بينما تقترب من `0` كلما تباعدت النقطتان.",
        details: [
          "عند التقارب (`||xᵢ − xⱼ||² → 0`): يقترب الأس من `0` فتقترب قيمة النواة من `e⁰ = 1` (تشابه عالٍ).",
          "عند التباعد (`||xᵢ − xⱼ||²` كبير): يصبح الأس سالباً كبيراً فتقترب قيمة النواة من `0` (تشابه منخفض، كما في `Slide 48` حيث `e^(−2.5) ≈ 0.0821`)."
        ],
        whyOthersWrong: "الاختيار (`False` — غلط) خاطئ لأن هذا بالضبط هو التفسير المذكور حرفياً في `Slide 47`: `If they are close, the kernel value is close to 1. If they are far, the kernel value is close to 0`."
      }
    },
    {
      num: 48,
      type: "tf",
      questionEn: "True or False: Because SVM is natively a multiclass classifier, applying the One-vs-Rest (OvR) strategy to classify K = 10 classes requires training only a single binary SVM model.",
      options: {
        T: "True (صح)",
        F: "False (غلط)"
      },
      answer: "F",
      hintAr: {
        questionExplain: "العبارة بتقول إن `SVM` مصنف متعدد الفئات بطبيعته (`Natively multiclass`) وإن استراتيجية `OvR` لـ `10` فئات بتدرب نموذج `SVM` ثنائي واحد فقط.",
        conceptClue: "راجع أول سطرين في `Slide 49`: هل `SVM` بطبيعته ثنائي (`Binary`) أم متعدد الفئات؟ وكم مصنف `SVM` ثنائي يتم تدريبه في `One-vs-Rest` لتصنيف `K = 10` طلاب؟",
        watchOut: "افحص بدقة ادعاءين في العبارة ضد `Slide 49`: هل `SVM` متعدد الفئات بطبيعته، وكم نموذجاً ثنائياً يلزم لتصنيف `K = 10` فئات في `OvR`؟"
      },
      whyEn: "False (Slide 49): SVM is inherently a BINARY classifier, and the One-vs-Rest (OvR) strategy trains K different binary SVMs (so 10 binary SVMs for K = 10 classes), selecting arg max_k g_k(x).",
      explanationAr: {
        questionExplain: "السؤال يختبر الفكرة الأساسية في `Multiclass SVM: One-vs-Rest (OvR)` (`Slide 49`).",
        summary: "العبارة خاطئة (`False` — غلط): خوارزمية `SVM` هي بطبيعتها مصنف «ثنائي» (`Inherently a binary classifier`)، وتتطلب استراتيجية `One-vs-Rest` تدريب `K` مصنفات `SVM` ثنائية منفصلة (أي `10` نماذج لـ `10` فئات) لا نموذجاً واحداً.",
        details: [
          "من `Slide 49`: `SVM is inherently a binary classifier`، وللتعامل مع `K` فئات (مثل `10` طلاب) ندرب `K` مصنفات `SVM` مختلفة (كل فئة ضد باقي الفئات الـ `K − 1`).",
          "عند التنبؤ نمرر العينة الجديدة على جميع المصنفات الـ `K` ونختار الفئة صاحبة أعلى درجة `ŷ = arg max_k g_k(x)`."
        ],
        whyOthersWrong: "الاختيار (`True` — صح) خاطئ لأن `SVM` ليس متعدد الفئات بطبيعته، ومصنف ثنائي واحد لا يستطيع فصل `10` فئات في استراتيجية `OvR`."
      }
    },
    {
      num: 49,
      type: "tf",
      questionEn: "True or False: Support Vector Machines directly provide calibrated class probability estimates out of the box and are known for being very fast to train on massive datasets with millions of samples.",
      options: {
        T: "True (صح)",
        F: "False (غلط)"
      },
      answer: "F",
      hintAr: {
        questionExplain: "العبارة بتقول إن `SVM` بيخرج احتمالات مباشرة بدون أي خطوات إضافية، وكمان سريع جداً في التدريب على البيانات الضخمة جداً.",
        conceptClue: "راجع عمود `Weaknesses` في `Slide 50`: إيه رأي السلايد في سرعة تدريب `SVM` على `Very large datasets`؟ وهل بيخرج احتمالات مباشرةً ولا بيحتاج `Platt scaling`؟",
        watchOut: "افحص موضع هاتين الخاصيتين في جدول `Slide 50`: هل وردتا تحت نقاط القوة (`Strengths`) أم تحت نقاط الضعف (`Weaknesses`)؟"
      },
      whyEn: "False (Slide 50): Two explicit weaknesses of SVM are that it is SLOW to train on very large datasets and does NOT directly provide probability estimates (requiring Platt scaling).",
      explanationAr: {
        questionExplain: "السؤال يختبر نقطتي ضعف رئيسيتين لخوارزمية `SVM` في جدول `Slide 50`.",
        summary: "العبارة خاطئة (`False` — غلط): لا تقدّم `SVM` تقديرات احتمالية مباشرة (بل تحتاج إلى `Platt scaling`)، كما أنها بطيئة في التدريب على مجموعات البيانات الضخمة جداً (`Slow to train on very large datasets`).",
        details: [
          "نقطة الضعف `3` في `Slide 50`: `Slow to train on very large datasets` (ولذلك يُنصح بـ `SVM` للبيانات الصغيرة إلى المتوسطة الحجم).",
          "نقطة الضعف `4` في `Slide 50`: `Does not directly provide probability estimates (requires Platt scaling)` لأن مخرجاتها الخام هي درجات مسافة/تمييز `g(x)` لا احتمالات."
        ],
        whyOthersWrong: "الاختيار (`True` — صح) خاطئ لأنه ينسب لـ `SVM` عكس نقطتي ضعفه المذكورتين صراحةً في `Slide 50`."
      }
    },
    {
      num: 50,
      type: "tf",
      questionEn: "True or False: In Scikit-learn's GridSearchCV with refit=True, after finding the hyperparameter combination with the highest average cross-validation score, the best model is refitted on the entire training set; and observing a CV score of 0.95 alongside an unseen test accuracy of 0.93 indicates a well-fitted model with good generalization rather than strong overfitting.",
      options: {
        T: "True (صح)",
        F: "False (غلط)"
      },
      answer: "T",
      hintAr: {
        questionExplain: "العبارة تجمع آلية `refit=True` في `GridSearchCV` (`Slides 54, 56`) مع الاستنتاج التشخيصي للمسألة المحلولة `8` (`Slides 60–61`).",
        conceptClue: "تذكّر نقطتين: (1) ماذا يفعل المعامل `refit=True` بعد انتهاء الـ `5-Fold CV`؟ (2) إذا كانت درجة الـ `CV` هي `0.95` ودقة الاختبار `0.93` (فارق `0.02` فقط مع ارتفاع القيمتين)، فهل هذا `Well-fitted` أم `Strong overfitting`؟",
        watchOut: "تحقق من كلا شطري العبارة بدقة ضد `Slides 54–61`."
      },
      whyEn: "True (Slides 54, 56, 60–61): With refit=True, GridSearchCV refits the best hyperparameter combination on the full training set; and high CV (0.95) and test (0.93) scores with a tiny 0.02 gap indicate a well-fitted model with good generalization.",
      explanationAr: {
        questionExplain: "السؤال يراجع ختام الجزء العملي (`GridSearchCV` و `Solved Problem 8`, `Slides 54–61`).",
        summary: "العبارة صحيحة (`True` — صح): يقوم `GridSearchCV` عند `refit=True` بإعادة تدريب أفضل توليفة `Hyperparameters` على مجموعة التدريب بالكامل، كما أن تحقيق `0.95` في الـ `CV` و `0.93` على بيانات الاختبار غير المرئية (فجوة صغيرة `0.02`) يدل على نموذج ملاءَم جيداً (`Well-fitted`) وتعميم ممتاز.",
        details: [
          "دور `refit=True` (`Slides 54, 56`): بعد تقييم كل توليفة بـ `5-Fold CV` واختيار الأعلى متوسطاً، يعيد تدريب النموذج الأفضل على كامل `X_train, y_train` ليستفيد من `100%` من بيانات التدريب قبل الاختبار النهائي.",
          "تشخيص الأداء (`Slides 60–61`): الفجوة `0.02` صغيرة وطبيعية عند الانتقال لبيانات غير مرئية (`Hold-out test set`)، وارتفاع الدرجتين معاً ينفي كلاً من الـ `Overfitting` القوي والـ `Underfitting`."
        ],
        whyOthersWrong: "الاختيار (`False` — غلط) خاطئ لأن كلاً من سلوك `refit=True` وتشخيص حالة `0.95 vs. 0.93` صحيح ومطابق حرفياً لـ `Slides 54–61`."
      }
    }
  ]
});
