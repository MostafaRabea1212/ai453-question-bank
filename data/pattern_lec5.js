// Pattern Recognition (HU103) — Lecture 05: Distance-Based Pattern Recognition: K-Nearest Neighbors
// Assoc. Prof. Mina S. Younan — Comprehensive Zero-Skip Question Bank (22 MCQ + 12 True/False)
window.registerLecture('pattern', {
  id: 5,
  number: 5,
  pdfId: 'pattern-lec-5',
  badgeAr: 'المحاضرة 5',
  headerLabelEn: 'Lecture 05',
  titleEn: 'Distance-Based Pattern Recognition: K-Nearest Neighbors',
  titleAr: 'التصنيف القائم على المسافة وخوارزمية أقرب الجيران (KNN)',
  subtitleAr: 'مجموعة بيانات Iris، مقاييس المسافة الستة، خصائص KNN والتعلم الكسول، اختيار قيمة k والتصويت، المسألة العددية Q=(3, 2.5)، توحيد المقياس Z-score، ومقاييس التقييم',
  mcqs: [
    {
      num: 1,
      type: "mcq",
      questionEn: "How is a pattern represented mathematically in Lecture 05, and which four measurable features represent a flower in the Iris example?",
      options: {
        A: "As a feature vector x = [x_1, x_2, ..., x_n]; petal length, petal width, sepal length, and sepal width",
        B: "As a single scalar label y; flower color, scent strength, stem height, and leaf count",
        C: "As a probability table P(x_i | y); temperature, humidity, outlook, and wind speed",
        D: "As a binary bitstring of length 2; petal area and sepal circumference"
      },
      answer: "A",
      hintAr: {
        questionExplain: "السؤال بيسأل عن التمثيل الرياضي لأي نمط `pattern` في بداية المحاضرة الخامسة (`Slide 4`)، وعن الأربع خصائص المقاسة لتمثيل زهرة الـ `Iris`.",
        conceptClue: "النمط بيتوصف بمجموعة خصائص مقاسة `features` جوه متجه واحد `x = [x_1, x_2, ..., x_n]`، وزهرة السوسن `Iris` لها طول وعرض للبتلة `petal` وطول وعرض للكأس `sepal`.",
        watchOut: "ما تخلطش بين خصائص مثال `Iris` (`Slide 4 & 23`) وبين خصائص مثال `Play Tennis` من المحاضرة الرابعة أو صفات زي اللون والرائحة!"
      },
      whyEn: "Slide 4 represents a pattern as a feature vector x = [x_1, x_2, ..., x_n] and represents an Iris flower by its four numerical measurements: petal length, petal width, sepal length, and sepal width.",
      explanationAr: {
        questionExplain: "السؤال بيختبر فهمك لتمثيل النمط بمتجه الخصائص `feature vector` ومثال زهرة `Iris` في `Slides 4 & 23`.",
        summary: "الاختيار الصحيح هو (A): يُمثَّل النمط بمتجه خصائص `x = [x_1, x_2, ..., x_n]` حيث `x_i` قيمة الخاصية رقم `i`، وتُمثَّل زهرة `Iris` بأربع خصائص عددية هي `petal length` و `petal width` و `sepal length` و `sepal width`.",
        details: [
          "الخصائص `features` هي صفات قابلة للقياس تصف الكائن رقمياً حتى نتمكن من حساب المسافات بين الأنماط في فضاء الخصائص `feature space`.",
          "في مجموعة بيانات `Iris` (`Slide 23`)، كل زهرة هي نقطة في فضاء رباعي الأبعاد (`n = 4`) تتكون من طول وعرض الـ `sepal` وطول وعرض الـ `petal`."
        ],
        whyOthersWrong: "• الاختيار (B): خاطئ لأن النمط يُمثَّل بمتجه خصائص وليس برقم تصنيف واحد، وخصائص اللون والرائحة ليست خصائص `Iris`.\n• الاختيار (C): خاطئ لأن هذه خصائص مثال `Play Tennis` من محاضرة `Naive Bayes`.\n• الاختيار (D): خاطئ لأن خصائص `Iris` أربع قيم عددية مستمرة وليست سلسلة ثنائية من طول `2`."
      }
    },
    {
      num: 2,
      type: "mcq",
      questionEn: "How is a labeled dataset denoted in supervised classification (Slide 5), and what are the exact characteristics of the Iris dataset (Slide 23)?",
      options: {
        A: "D = {x_i}_{i=1}^N without labels; Iris has 100 samples, 2 features, and 2 classes",
        B: "D = {(x_i, y_i)}_{i=1}^N; Iris has 150 samples, 3 features, and 4 classes with uneven class counts",
        C: "D = {(x_i, y_i)}_{i=1}^N (N samples, feature vector x_i, known label y_i); Iris has 150 samples, 4 numerical features, and 3 classes (Iris setosa, Iris versicolor, Iris virginica) with 50 samples per class",
        D: "D = {(y_i, k)}_{i=1}^N; Iris has 300 samples, 4 categorical features, and 3 classes"
      },
      answer: "C",
      hintAr: {
        questionExplain: "السؤال بيسأل عن حاجتين: رمز مجموعة البيانات المُعلَّمة `labeled dataset` في التعلم الخاضع للإشراف (`Slide 5`)، والمواصفات الرقمية الدقيقة لمجموعة بيانات `Iris` (`Slide 23`).",
        conceptClue: "افتكر إن كل عينة تدريب هي زوج `(x_i, y_i)` (متجه الخصائص مع تصنيفه المعروف)، وإن `Iris` فيها `3` فصائل متوازنة تماماً بواقع `50` عينة لكل فصيلة!",
        watchOut: "راجع الأرقام بدقة: كام عينة؟ كام خاصية عددية؟ كام فئة؟ ما تبدّلش بين عدد الخصائص (`4`) وعدد الفئات (`3`)!"
      },
      whyEn: "Slide 5 writes a labeled dataset as D = {(x_i, y_i)}_{i=1}^N, and Slide 23 specifies that Iris has 150 samples, 4 numerical features, and 3 balanced classes (Setosa, Versicolor, Virginica) with 50 samples each.",
      explanationAr: {
        questionExplain: "السؤال بيختبر حفظك للترميز الرياضي لمجموعة البيانات المُعلَّمة (`Slide 5`) ومواصفات `Iris Dataset` (`Slide 23`).",
        summary: "الاختيار الصحيح هو (C): تُكتب البيانات المُعلَّمة `D = {(x_i, y_i)}_{i=1}^N`، وتتكون `Iris` من `150` عينة، `4` خصائص عددية، و `3` فئات (`Iris setosa`، `Iris versicolor`، `Iris virginica`) بواقع `50` عينة لكل فئة.",
        details: [
          "في `D = {(x_i, y_i)}_{i=1}^N`: `N` عدد عينات التدريب، `x_i` متجه خصائص العينة رقم `i`، و `y_i` التصنيف المعروف `known class label`.",
          "هدف التصنيف في التعلم الخاضع للإشراف هو التنبؤ بفئة عينة جديدة تصنيفها مجهول بناءً على هذه البيانات المُعلَّمة.",
          "مثال `Slide 5` يوضح قيم `(petal length, petal width)` لكل فصيلة: `(1.4, 0.2) → Setosa`، `(4.5, 1.5) → Versicolor`، `(5.8, 2.0) → Virginica`."
        ],
        whyOthersWrong: "• الاختيار (A): خاطئ لأن التعلم الخاضع للإشراف يتطلب تسميات `y_i`، وأرقام `Iris` المذكورة فيه غير صحيحة.\n• الاختيار (B): خاطئ لأنه عكس عدد الخصائص (`4`) وعدد الفئات (`3`) وادّعى أن توزيع الفئات غير متوازن.\n• الاختيار (D): خاطئ في الترميز وفي عدد العينات (`300` بدل `150`) وفي وصف الخصائص بأنها فئوية بينما هي عددية."
      }
    },
    {
      num: 3,
      type: "mcq",
      questionEn: "What is the central assumption of distance-based pattern recognition, and what critical warning does Lecture 05 emphasize alongside it (Slide 6)?",
      options: {
        A: "Samples that are far apart belong to the same class, and distance guarantees identical labels",
        B: "Samples that are close to one another in feature space are often more likely to belong to the same class, with smaller distance meaning greater proximity—but proximity does NOT guarantee they share the same class",
        C: "All classes occupy non-overlapping spheres of equal radius, so the single nearest neighbor is always 100% correct",
        D: "Distance functions measure how identical two class labels are rather than comparing feature vectors"
      },
      answer: "B",
      hintAr: {
        questionExplain: "السؤال بيسأل عن الافتراض المحوري `central assumption` في التصنيف القائم على المسافة، وعن التنبيه المهم `Important` اللي حطه الدكتور في آخر `Slide 6`.",
        conceptClue: "كل ما المسافة بين متجهين تقل، ده معناه تقارب أكبر `greater proximity` واحتمال أعلى إنهما من نفس الفئة — لكن هل القُرب المكاني «يضمن» 100% إنهم نفس الفئة؟",
        watchOut: "احذر من الكلمات المطلقة زي `guarantees` أو `100% correct`؛ السلايد بيقول صراحةً `often more likely` وبعدها تحذير صريح إن القرب لا يضمن التطابق!"
      },
      whyEn: "Slide 6 states the central assumption that close samples in feature space are often more likely to belong to the same class, immediately followed by the warning that proximity does not guarantee the same class.",
      explanationAr: {
        questionExplain: "السؤال بيختبر فهمك للمبدأ الأساسي وحدوده في التصنيف القائم على المسافة (`Slide 6`).",
        summary: "الاختيار الصحيح هو (B): الافتراض المركزي أن العينات القريبة من بعضها في فضاء الخصائص تكون غالباً أكثر احتمالاً للانتماء لنفس الفئة (ومسافة أصغر تعني تقارباً أكبر)، لكن القرب **لا يضمن** تطابق الفئة.",
        details: [
          "دالة المسافة `distance function` تقيس مقدار الاختلاف بين متجهي خصائص `feature vectors`.",
          "المسافة الأصغر تشير إلى تقارب/تشابه أكبر تحت مقياس المسافة المختار.",
          "التنبيه المهم في `Slide 6`: عند حدود الفئات المتداخلة أو وجود ضوضاء `noise` قد تكون عينتان قريبتين جداً وتنتميان لفئتين مختلفتين، لذلك نستخدم عدة جيران `k` وليس افتراض التطابق الحتمي."
        ],
        whyOthersWrong: "• الاختيار (A): خاطئ لأنه عكس معنى القرب وادّعى وجود ضمان حتمي.\n• الاختيار (C): خاطئ لأن الفئات قد تتداخل في الواقع والجار الأقرب الواحد (`k = 1`) معرض بشدة للضوضاء.\n• الاختيار (D): خاطئ لأن دالة المسافة تقارن بين متجهات الخصائص `feature vectors` وليس بين أسماء الفئات."
      }
    },
    {
      num: 4,
      type: "mcq",
      questionEn: "What is the Euclidean distance between A = (1, 2) and B = (2, 3), and what is the correct four-step calculation procedure (Slides 6–7)?",
      options: {
        A: "d(A, B) = 2; add feature values → take square root → square the sum → divide by n",
        B: "d(A, B) = 1; multiply corresponding features → subtract results → take absolute value → square",
        C: "d(A, B) = √2 ≈ 1.414; sum features → subtract totals → square → take cube root",
        D: "d(A, B) = √2 ≈ 1.414; subtract corresponding feature values → square each difference → sum the squared differences → calculate the square root"
      },
      answer: "D",
      hintAr: {
        questionExplain: "السؤال بيطلب حساب المسافة الإقليدية `Euclidean distance` بين `A = (1, 2)` و `B = (2, 3)` (`Slide 6`) مع الترتيب الصحيح للأربع خطوات الحسابية في `Slide 7`.",
        conceptClue: "طبّق القانون `d(A, B) = √((1 - 2)² + (2 - 3)²)` وتتبع ترتيب العمليات الحسابية من جوه القوس لبره الجذر!",
        watchOut: "ما تجمعش الفروق المطلقة (`|1-2| + |2-3| = 2`)؛ دي مسافة مانهاتن `Manhattan` مش الإقليدية `Euclidean`!"
      },
      whyEn: "d(A,B) = √((1-2)² + (2-3)²) = √(1 + 1) = √2 ≈ 1.414, following: subtract corresponding values, square each difference, sum the squared differences, and take the square root.",
      explanationAr: {
        questionExplain: "السؤال بيختبر حساب المسافة الإقليدية وخطواتها الأربع المذكورة في `Slides 6–7`.",
        summary: "الاختيار الصحيح هو (D): المسافة هي `d(A, B) = √((1 - 2)² + (2 - 3)²) = √2 ≈ 1.414`، والخطوات الأربع بالترتيب هي: طرح القيم المتناظرة، تربيع كل فرق، جمع مربعات الفروق، ثم أخذ الجذر التربيعي.",
        details: [
          "الصيغة العامة في الفضاء ذي الـ `n` بُعداً (`Slide 7`): `d(P, Q) = √(Σ_{j=1}^n (p_j - q_j)²)`.",
          "لتطبيقها على `A = (1, 2)` و `B = (2, 3)`: الطرح يعطي `(-1, -1)`، التربيع يعطي `(1, 1)`، الجمع يعطي `2`، والجذر التربيعي يعطي `√2 ≈ 1.414`.",
          "تذكر `Slide 7` أن هذه الصيغة مفيدة بوجه خاص في الحل اليدوي لمسائل `KNN` الصغيرة."
        ],
        whyOthersWrong: "• الاختيار (A): خاطئ لأن `2` هي مسافة مانهاتن (أو مربع المسافة الإقليدية) وترتيب الخطوات خاطئ تماماً.\n• الاختيار (B): خاطئ في القيمة (`1` هي مسافة تشيبيشيف `L_∞`) وفي الخطوات.\n• الاختيار (C): خاطئ في الخطوات رغم صحة الناتج الرقمي `√2`."
      }
    },
    {
      num: 5,
      type: "mcq",
      questionEn: "What guidance does Lecture 05 (Slide 7) provide about using Euclidean distance for numerical features?",
      options: {
        A: "Euclidean distance is a good starting point for numeric features, but it is not always the best choice; the appropriate measure depends on the data representation and problem",
        B: "Euclidean distance is mathematically guaranteed to outperform all other distance metrics on every numerical dataset",
        C: "Euclidean distance should never be used on numeric features and is only valid for binary text strings",
        D: "Euclidean distance automatically ignores differences in feature scales without needing normalization"
      },
      answer: "A",
      hintAr: {
        questionExplain: "السؤال بيسأل عن الملاحظة المهمة المكتوبة داخل الصندوق الجانبي في `Slide 7` بخصوص استخدام المسافة الإقليدية `Euclidean distance` للخصائص العددية.",
        conceptClue: "هل المسافة الإقليدية دايماً الاختيار الأفضل، ولا هي نقطة بداية كويسة `good starting point` لكن المقياس الأنسب بيعتمد على طبيعة تمثيل البيانات والمشكلة؟",
        watchOut: "المسافة الإقليدية شديدة الحساسية لمقاييس الخصائص (`feature scales`)، وليست الأفضل دائماً في كل المسائل!"
      },
      whyEn: "The callout box on Slide 7 explicitly warns that for numeric features, Euclidean distance is a good starting point but not always the best choice—the appropriate measure depends on the data representation and problem.",
      explanationAr: {
        questionExplain: "السؤال بيختبر استيعابك للقاعدة العملية في الصندوق الجانبي بـ `Slide 7` حول اختيار مقياس المسافة.",
        summary: "الاختيار الصحيح هو (A): المسافة الإقليدية نقطة بداية جيدة للخصائص العددية، لكنها ليست دائماً الاختيار الأفضل؛ فالمقياس الأنسب يعتمد على تمثيل البيانات وطبيعة المسألة.",
        details: [
          "مثلاً في البيانات النصية عالية الأبعاد غالباً ما تكون `Cosine distance` أنسب من الإقليدية لأنها تهتم بالاتجاه (الزاوية) لا بالطول.",
          "وفي البيانات الفئوية أو الثنائية نستخدم `Hamming distance`، وفي الشبكات أو وجود قيم متطرفة قد تناسب `Manhattan distance` أكثر."
        ],
        whyOthersWrong: "• الاختيار (B): خاطئ لأنه يناقض نص `Slide 7` بأنها ليست دائماً الأفضل.\n• الاختيار (C): خاطئ لأنها أصلاً مخصصة للخصائص العددية وليست للبيانات الثنائية النصية (تلك وظيفة `Hamming`).\n• الاختيار (D): خاطئ تماماً لأن المسافة الإقليدية تتأثر بشدة باختلاف مقاييس الخصائص (`Slide 20`)."
      }
    },
    {
      num: 6,
      type: "mcq",
      questionEn: "How does the Minkowski distance d_p(P, Q) = (Σ_{j=1}^n |p_j - q_j|^p)^(1/p) generalize other distance measures (Slide 8)?",
      options: {
        A: "Setting p = 1 gives Cosine distance and setting p = 2 gives Hamming distance",
        B: "Setting p = 0 gives Euclidean distance and setting p = 1 gives Chebyshev distance",
        C: "Setting p = 1 yields Manhattan distance (L_1 = Σ |p_j - q_j|), setting p = 2 yields Euclidean distance (L_2 = √(Σ (p_j - q_j)²)), and as p → ∞ it approaches Chebyshev distance (L_∞)",
        D: "Minkowski distance only works when p is negative and cannot reproduce Euclidean distance"
      },
      answer: "C",
      hintAr: {
        questionExplain: "السؤال بيسأل عن علاقة مسافة مينكوفسكي `Minkowski distance` (`L_p`) بباقي مقاييس المسافة في `Slide 8`.",
        conceptClue: "عوض في القانون `(Σ |p_j - q_j|^p)^(1/p)` مرة بـ `p = 1` ومرة بـ `p = 2` وشوف إيه القانونين الشهيرين اللي هيطلعوا لك فوراً!",
        watchOut: "مسافتا `Hamming` و `Cosine` ليستا حالات خاصة من `p = 1` أو `p = 2` في قانون مينكوفسكي!"
      },
      whyEn: "Minkowski distance generalizes the Lp family: p = 1 gives Manhattan (L1) distance, p = 2 gives Euclidean (L2) distance, and the limit p → ∞ yields Chebyshev (L∞) distance.",
      explanationAr: {
        questionExplain: "السؤال بيختبر فهمك لمسافة مينكوفسكي `Minkowski distance` وكيف تُعمِّم مقاييس `L_1` و `L_2` و `L_∞` في `Slide 8`.",
        summary: "الاختيار الصحيح هو (C): مسافة مينكوفسكي تُعمِّم عائلة مقاييس `L_p`؛ فعند `p = 1` تعطي مسافة مانهاتن `L_1`، وعند `p = 2` تعطي المسافة الإقليدية `L_2`، وعند `p → ∞` تؤول إلى مسافة تشيبيشيف `L_∞`.",
        details: [
          "عند `p = 1`: `d_1(P, Q) = Σ_{j=1}^n |p_j - q_j|` وهي مجموع الفروق المطلقة (`Manhattan distance`).",
          "عند `p = 2`: `d_2(P, Q) = (Σ_{j=1}^n |p_j - q_j|²)^(1/2)` وهي المسافة الإقليدية (`Euclidean distance`).",
          "عند `p → ∞`: يسيطر أكبر فرق مطلق `max_j |p_j - q_j|` وهو مسافة تشيبيشيف (`Chebyshev L_∞`)."
        ],
        whyOthersWrong: "• الاختيار (A): خاطئ لأن `Cosine` و `Hamming` لهما صيغ مختلفة تماماً ولا تنتجان من `p = 1` و `p = 2`.\n• الاختيار (B): خاطئ لأن `p = 0` غير معرّفة في `1/p`، و `p = 1` هي مانهاتن لا تشيبيشيف.\n• الاختيار (D): خاطئ لأن `p` في مسافة مينكوفسكي موجب (`p ≥ 1`) ويعطي الإقليدية عند `p = 2`."
      }
    },
    {
      num: 7,
      type: "mcq",
      questionEn: "Which option correctly matches the Hamming, Chebyshev (L_∞), and Cosine distance measures from Slide 8 with their definitions?",
      options: {
        A: "Hamming = max |x_j - z_j|; Chebyshev = 1 - cos θ; Cosine = count of differing binary positions",
        B: "Hamming counts positions where corresponding categorical or binary values differ; Chebyshev (L_∞) equals max |x_j - z_j|; Cosine distance equals 1 - (A · B) / (||A|| ||B||)",
        C: "Hamming = Σ |p_j - q_j|; Chebyshev = √(Σ (p_j - q_j)²); Cosine = (A · B) / (||A|| ||B||)",
        D: "Hamming = 1 - (A · B)/(||A|| ||B||); Chebyshev = Σ (x_j - z_j); Cosine = max |A_j - B_j|"
      },
      answer: "B",
      hintAr: {
        questionExplain: "السؤال بيطلب التوصيل الصحيح لتلات مقاييس مسافة من `Slide 8`: `Hamming` و `Chebyshev (L_∞)` و `Cosine distance`.",
        conceptClue: "افتكر كل اسم ووظيفته: (1) اللي بيعدّ المواضع المختلفة في القيم الثنائية أو الفئوية، (2) اللي بياخد أكبر فرق مطلق بين الإحداثيات (`L_∞`)، (3) واللي بيساوي `1` ناقص تشابه جيب التمام `Cosine Similarity`!",
        watchOut: "فخ خطير في `Cosine`: تشابه الكوساين هو `(A · B) / (||A|| ||B||)`، لكن **مسافة** الكوساين `Cosine distance` هي `1` ناقص التشابه!"
      },
      whyEn: "Slide 8 defines Hamming as counting differing categorical/binary positions, Chebyshev (L∞) as max |x_j - z_j|, and Cosine distance as 1 - Cosine Similarity = 1 - (A · B)/(||A|| ||B||).",
      explanationAr: {
        questionExplain: "السؤال بيختبر معرفتك الدقيقة بتعريفات ومعادلات مقاييس المسافة الثلاثة الأخيرة في `Slide 8`.",
        summary: "الاختيار الصحيح هو (B): مسافة `Hamming` تعدّ المواضع التي تختلف فيها القيم الفئوية أو الثنائية، و `Chebyshev (L_∞)` هي `max |x_j - z_j|`، و `Cosine distance` هي `1 - (A · B) / (||A|| ||B||)`.",
        details: [
          "`Hamming distance`: مثالية للبيانات الفئوية أو السلاسل الثنائية (مثلاً بين `10110` و `10011` تختلف خانتان فالمسافة `= 2`).",
          "`Chebyshev (L_∞)`: تقيس أقصى فرق مطلق عبر جميع الأبعاد `max |x_j - z_j|` (تُشبه حركة الملك في الشطرنج).",
          "`Cosine distance`: تساوي `1 - Cosine Similarity(A, B) = 1 - (A · B) / (||A|| ||B||)`، فإذا تطابق الاتجاه (`cos θ = 1`) كانت المسافة `0`."
        ],
        whyOthersWrong: "• الاختيار (A): خاطئ لأنه بدّل تعريفات الثلاثة مقاييس ببعضها.\n• الاختيار (C): خاطئ لأنه وضع تعريف مانهاتن لـ `Hamming` والإقليدية لـ `Chebyshev` وكتب `Cosine Similarity` بدل `Cosine Distance` (نسي `1 - ...`).\n• الاختيار (D): خاطئ لأن جميع التوصيلات فيه غير صحيحة."
      }
    },
    {
      num: 8,
      type: "mcq",
      questionEn: "What is the exact execution order of the KNN classification algorithm for a new sample x given (X_train, y_train, x, K) (Slides 9 & 15)?",
      options: {
        A: "Sort distances in descending order → pick the farthest K samples → average their features → return the mean",
        B: "Select K random samples → compute distances only to them → predict the minority class",
        C: "Train linear weights via gradient descent → discard X_train → multiply weights by x",
        D: "Compute distance from x to every training sample storing (d, y_train[i]) → sort distances in ascending order → take the first K elements → apply majority vote on their labels → return predicted class"
      },
      answer: "D",
      hintAr: {
        questionExplain: "السؤال بيسأل عن الترتيب الصحيح لخطوات كود خوارزمية `KNN` في `Slides 9 & 15` لما يدخل لها `(X_train, y_train, x, K)`.",
        conceptClue: "تتبع الـ `pseudocode` في `Slide 15`: بنعمل قائمة `distances`، نلف على كل عينات التدريب ونحسب المسافة، نرتبها تصاعدياً (`ascending`) ولا تنازلياً؟ ناخد أول `K` عناصر، ونعمل إيه في تصنيفاتهم؟",
        watchOut: "انتبه لاتجاه الترتيب: إحنا عايزين **أقرب** الجيران يعني أصغر مسافات، يبقى ترتيب تصاعدي `ascending` مش تنازلي `descending`!"
      },
      whyEn: "Slide 15 computes d = distance(x, X_train[i]) for all training samples, appends (d, y_train[i]), sorts ascending by distance, selects the first k elements, and returns majority_vote(neighbors).",
      explanationAr: {
        questionExplain: "السؤال بيختبر حفظك وفهمك للخطوات الخوارزمية للـ `KNN` كما في `Slides 9 & 15`.",
        summary: "الاختيار الصحيح هو (D): نحسب المسافة بين العينة الجديدة وكل عينة تدريب ونخزن `(d, y_train[i])`، ثم نرتب تصاعدياً حسب المسافة، ونأخذ أول `K` عناصر، ثم نطبق تصويت الأغلبية `majority_vote` ونعيد الفئة المتوقعة.",
        details: [
          "المدخلات الأربعة (`Slide 15`): خصائص التدريب `X_train`، تصنيفات التدريب `y_train`، العينة الجديدة `X`، وعدد الجيران `K`.",
          "الترتيب التصاعدي `sort distances by ascending distance` يضع أصغر المسافات (الأقرب) في البداية حتى نختار `first k elements`.",
          "في مثال `Slide 9`: إذا كان أقرب `3` جيران يحتويان على عينتين من `Class A` وعينة من `Class B`، يتوقع تصويت الأغلبية `Class A`."
        ],
        whyOthersWrong: "• الاختيار (A): خاطئ لأنه يرتب تنازلياً ويختار أبعد `K` جيران بدلاً من الأقرب.\n• الاختيار (B): خاطئ لأن `KNN` يحسب المسافة إلى عينات التدريب ولا يختار `K` عينات عشوائياً، كما يختار الأغلبية لا الأقلية.\n• الاختيار (C): خاطئ لأن `KNN` لا يتعلم أوزاناً خطية بـ `gradient descent` ولا يتخلص من `X_train`."
      }
    },
    {
      num: 9,
      type: "mcq",
      questionEn: "How does choosing a small k versus a large k affect a KNN classifier's decision boundaries and generalization (Slide 10)?",
      options: {
        A: "Small k is sensitive to noise, can produce irregular decision boundaries, and may overfit local patterns; large k produces smoother decisions, may ignore local structure, and can underfit when too large",
        B: "Small k produces overly smooth boundaries and underfits, whereas large k is sensitive to noise and overfits",
        C: "Both small k and large k always yield identical linear decision boundaries",
        D: "Small k ignores local patterns completely, whereas large k memorizes every noisy outlier"
      },
      answer: "A",
      hintAr: {
        questionExplain: "السؤال بيقارن بين أثر اختيار قيمة صغيرة للمعامل `k` (مثل `k = 1`) مقابل اختيار قيمة كبيرة للمعامل `k` (مثل `k = 50`) حسب رسومات ونقاط `Slide 10`.",
        conceptClue: "تخيّل لو بتسأل شخص واحد بس (`k = 1`) — لو الشخص ده متلخبط (`noise`) قرارك هيطلع غلط وحدودك هتبقى متعرجة (`overfit`). أما لو سألت `50` شخص بعيد (`large k`)، قرارك هيبقى ناعم جداً بس ممكن تتجاهل التفاصيل المحلية (`underfit`)!",
        watchOut: "ما تعكسش `overfit` و `underfit`! افتكر دايماً: `Small k → Overfit / Noisy / Irregular`، و `Large k → Underfit / Smooth / Ignores local structure`."
      },
      whyEn: "Slide 10 contrasts Small k (sensitive to noise, irregular decision boundaries, may overfit) against Large k (smoother decisions, may ignore local structure, can underfit when too large).",
      explanationAr: {
        questionExplain: "السؤال بيختبر فهمك لمقايضة التحيز والتباين وتأثير المعامل `k` في `KNN` (`Slide 10`).",
        summary: "الاختيار الصحيح هو (A): القيمة الصغيرة لـ `k` حساسة للضوضاء وتنتج حدود قرار غير منتظمة وقد تسبب `overfitting`، بينما القيمة الكبيرة لـ `k` تنتج قرارات أكثر نعومة لكنها قد تتجاهل البنية المحلية وتسبب `underfitting` إذا كبرت جداً.",
        details: [
          "مع `Small k` (مثل `k = 1`): تتبع حدود القرار كل نقطة فردية حتى النقاط الشاذة (`outliers`)، فتصبح الحدود متعرجة جداً.",
          "مع `Large k` (مثل `k = 50` في رسومات `Slide 10`): تنعم الحدود تدريجياً، وإذا اقتربت `k` من حجم البيانات سيغلب التصنيف العام للفئة الأكثر عدداً وتفقد التفاصيل المحلية (`underfitting`)."
        ],
        whyOthersWrong: "• الاختيار (B): خاطئ لأنه عكس تماماً خصائص `Small k` و `Large k`.\n• الاختيار (C): خاطئ لأن حدود `KNN` غير خطية وتتغير جذرياً بتغير `k` كما يظهر في رسومات `Slide 10`.\n• الاختيار (D): خاطئ لأنه عكس سلوك الحالتين تجاه البنية المحلية والضوضاء."
      }
    },
    {
      num: 10,
      type: "mcq",
      questionEn: "According to Lecture 05 (Slide 10), how should the value of the parameter k be selected?",
      options: {
        A: "Always fix k = 1 because closer neighbors are always better",
        B: "Always set k equal to the total number of training samples N",
        C: "Neither a small k nor a large k is automatically better; k must be selected using appropriate validation",
        D: "Compute k directly from the mean of the feature vector without testing on validation data"
      },
      answer: "C",
      hintAr: {
        questionExplain: "السؤال بيسأل عن القاعدة المنهجية لاختيار قيمة `k` كما نصّت عليها `Slide 10` و `Slide 24`.",
        conceptClue: "هل في قيمة سحرية ثابتة لـ `k` تنفع كل المسائل؟ ولا هي `hyperparameter` بنختارها عملياً بالتجربة والتقييم على بيانات تحقق مناسبة `validation`؟",
        watchOut: "استبعد أي قاعدة ثابتة عمياء زي `k = 1` دايماً أو `k = N` دايماً!"
      },
      whyEn: "Slide 10 explicitly states that a small k is not automatically better and a large k is not automatically worse—the value must be selected using appropriate validation.",
      explanationAr: {
        questionExplain: "السؤال بيختبر فهمك لطريقة اختيار المعامل الفائق `k` (`hyperparameter selection`) في `Slides 10 & 24`.",
        summary: "الاختيار الصحيح هو (C): القيمة الصغيرة لـ `k` ليست أفضل تلقائياً، والقيمة الكبيرة ليست أسوأ تلقائياً؛ بل يجب اختيار `k` باستخدام التحقق المناسب `appropriate validation`.",
        details: [
          "قيمة `k` المثلى تعتمد على مستوى الضوضاء، وحجم البيانات، وشكل حدود الفئات في كل مسألة.",
          "لذلك نستخدم تقسيماً مناسباً للبيانات (`data splitting` / `validation` كما في `Slides 10 & 24`) لمقارنة عدة قيم لـ `k` (مثل `k = 3, 5, 7` في تمرين `Iris` بـ `Slide 25`) واختيار الأفضل أداءً."
        ],
        whyOthersWrong: "• الاختيار (A): خاطئ لأن `k = 1` شديد الحساسية للضوضاء وغالباً يسبب `overfitting`.\n• الاختيار (B): خاطئ لأن `k = N` يجعل المصنف يتنبأ دائماً بفئة الأغلبية العامة لكل نقطة (أقصى درجات `underfitting`).\n• الاختيار (D): خاطئ لأن متوسط قيم الخصائص لا يحدد عدد الجيران المناسب."
      }
    },
    {
      num: 11,
      type: "mcq",
      questionEn: "Which option accurately matches the five descriptors of KNN presented on Slide 11 (Instance-based, Memory-based, Lazy, Local, Non-parametric)?",
      options: {
        A: "Learns a fixed parametric equation, deletes training points after fitting, and uses a global hyperplane",
        B: "Instance-based (no explicit model), Memory-based (all training points retained), Lazy (no training phase beyond storing data), Local (decision depends only on neighborhood), and Non-parametric (no fixed number of parameters)",
        C: "Instance-based (fixed parameters), Memory-based (no RAM needed), Lazy (very slow training and instant O(1) testing)",
        D: "Non-parametric (assumes a Gaussian distribution), Local (uses all training samples equally regardless of distance)"
      },
      answer: "B",
      hintAr: {
        questionExplain: "السؤال بيسأل عن المصطلحات الخمسة اللي بتوصف طبيعة `KNN` في `Slide 11` ومعنى كل مصطلح فيهم.",
        conceptClue: "راجع المعنى المباشر لكل وصف: `Instance-based` (مفيش نموذج صريح)، `Memory-based` (بيحتفظ بكل نقاط التدريب)، `Lazy` (مفيش مرحلة تدريب حقيقية غير التخزين)، `Local` (القرار محلي حسب الجيران)، `Non-parametric` (مفيش عدد ثابت من المعاملات).",
        watchOut: "ما تتلخبطش بين «بطء التدريب وسرعة التوقع» (في النماذج المتحمّسة `eager`) وبين سلوك `KNN` الكسول `lazy` اللي تدريبه سريع وتوقعه هو المكلف!"
      },
      whyEn: "Slide 11 defines KNN as instance-based (no explicit model), memory-based (retains all training points), lazy (no training beyond storing data), local (depends only on neighborhood), and non-parametric (no fixed number of parameters).",
      explanationAr: {
        questionExplain: "السؤال بيختبر فهمك للمفاهيم الخمسة التي تلخّص هوية `KNN` في `Slide 11`.",
        summary: "الاختيار الصحيح هو (B): يتميز `KNN` بأنه `Instance-based` (بلا نموذج صريح)، `Memory-based` (يحتفظ بكل نقاط التدريب)، `Lazy` (بلا تدريب يتجاوز تخزين البيانات)، `Local` (قراره يعتمد على الجوار فقط)، و `Non-parametric` (بلا عدد ثابت من المعاملات).",
        details: [
          "لا يتعلم `KNN` معادلة قرار بارامترية صريحة أثناء التدريب (على عكس الانحدار الخطي أو `Gaussian Naive Bayes`).",
          "بدلاً من ذلك يحتفظ بالأمثلة المُعلَّمة في الذاكرة ويستدعيها عند لحظة التوقع (`prediction time`) لاتخاذ قرار محلي بناءً على الجوار الأقرب."
        ],
        whyOthersWrong: "• الاختيار (A): خاطئ لأنه يصف النماذج البارامترية الخطية (مثل `Perceptron` أو `Logistic Regression`) وليس `KNN`.\n• الاختيار (C): خاطئ لأنه عكس تكلفة التدريب والتوقع وادّعى عدم الحاجة لذاكرة.\n• الاختيار (D): خاطئ لأن افتراض التوزيع الغاوسي هو سمة `Gaussian Naive Bayes` (نموذج بارامتري) وليس `KNN`."
      }
    },
    {
      num: 12,
      type: "mcq",
      questionEn: "Why might KNN work well on a small dataset yet become computationally expensive as the dataset grows (Slides 11 & 21)?",
      options: {
        A: "Because its iterative gradient-descent training loop requires millions of epochs",
        B: "Because it must invert an N × N covariance matrix during training",
        C: "Because calculating the majority vote among k = 3 labels takes exponential time",
        D: "Because training merely stores the labeled examples, whereas each prediction may require calculating distances to many or all stored training samples"
      },
      answer: "D",
      hintAr: {
        questionExplain: "السؤال ده جاي مباشرة من سؤال النقاش (`Discussion question`) في `Slide 21` مع `Slide 11`: ليه `KNN` بيكون ممتاز وسريع على بيانات صغيرة، لكنه بيبقى مكلف حسابياً وبطيء لما حجم البيانات يكبر؟",
        conceptClue: "اسأل نفسك: الشغل الحقيقي في `KNN` بيحصل إمتى — في التدريب ولا في التوقع؟ وإيه العملية اللي بتتكرر مع كل عينة اختبار جديدة قصاد كل عينات التدريب المخزنة؟",
        watchOut: "تذكر إن `KNN` مفيهوش `gradient descent` ولا `epochs` ولا مصفوفة تغاير `covariance matrix`!"
      },
      whyEn: "Slide 21 answers that a prediction may require calculating distances to many or all training samples (depending on implementation and search strategy), making inference expensive on large datasets.",
      explanationAr: {
        questionExplain: "السؤال بيختبر فهمك للمقايضة الحسابية بين مرحلتي التدريب والتوقع في `KNN` (`Slides 11 & 21`).",
        summary: "الاختيار الصحيح هو (D): بساطة التدريب (مجرد تخزين الأمثلة المُعلَّمة وتجهيز المعالجة المسبقة) لها ثمن عند التوقع؛ إذ قد يتطلب كل توقع جديد حساب المسافات بين العينة الجديدة ومعظم أو جميع عينات التدريب المخزنة.",
        details: [
          "مرحلة التدريب (`Training phase`): تخزين الأمثلة المُعلَّمة وتجهيز المعالجة المسبقة (مثل حساب `μ` و `σ` للتوحيد).",
          "مرحلة التوقع (`Prediction phase`): حساب المسافات لكل عينات التدريب، البحث عن أقرب `k` جيران، وتحديد الفئة المتوقعة.",
          "لذلك كلما زاد عدد عينات التدريب `N`، زادت تكلفة الذاكرة وزمن التوقع لكل استعلام جديد (حسب التنفيذ واستراتيجية البحث)."
        ],
        whyOthersWrong: "• الاختيار (A): خاطئ لأن `KNN` ليس له مرحلة تدريب تكراري بـ `gradient descent`.\n• الاختيار (B): خاطئ لأن `KNN` لا يحسب ولا يعكس مصفوفة تغاير `N × N`.\n• الاختيار (C): خاطئ لأن تصويت الأغلبية بين `3` جيران عملية فورية بسيطة؛ عنق الزجاجة هو حساب المسافات مع كل بيانات التدريب."
      }
    },
    {
      num: 13,
      type: "mcq",
      questionEn: "Under which three overarching categories does Slide 12 place k-NN within Pattern Recognition?",
      options: {
        A: "Supervised Learning, Instance-Based, and Distance-Based",
        B: "Unsupervised Learning, Generative Probabilistic, and Parametric",
        C: "Reinforcement Learning, Rule-Based, and Evolutionary",
        D: "Semi-Supervised Learning, Deep Neural, and Frequency-Based"
      },
      answer: "A",
      hintAr: {
        questionExplain: "السؤال بيسأل عن التلات أعمدة الرئيسية في `Slide 12` تحت عنوان `Where does k-NN sit in Pattern Recognition?`.",
        conceptClue: "افتكر التلات بطاقات في السلايد: (1) بيحتاج بيانات مُعلَّمة `Labeled training set`، (2) بيخزّن الأمثلة بدون نموذج صريح، (3) وبيساوي التشابه بالقرب في فضاء متري `Metric space`.",
        watchOut: "استبعد أي تصنيف فيه `Unsupervised` أو `Parametric` أو `Generative Probabilistic` (الأخير يخص `Naive Bayes`!)."
      },
      whyEn: "Slide 12 positions k-NN under three pillars: Supervised Learning (labeled training set, non-parametric), Instance-Based (lazy, no explicit model, stores all examples), and Distance-Based (similarity = proximity, local decision regions, metric space required).",
      explanationAr: {
        questionExplain: "السؤال بيختبر فهمك لموقع `k-NN` داخل خريطة التعرف على الأنماط كما في `Slide 12`.",
        summary: "الاختيار الصحيح هو (A): يقع `k-NN` عند تقاطع ثلاثة محاور هي: التعلم الخاضع للإشراف `Supervised Learning`، والتعلم القائم على الأمثلة `Instance-Based`، والتصنيف القائم على المسافة `Distance-Based`.",
        details: [
          "`Supervised Learning`: يعتمد على مجموعة تدريب مُعلَّمة للتنبؤ بفئة أو قيمة (تصنيف أو انحدار) وهو غير بارامتري `non-parametric`.",
          "`Instance-Based`: تعلم كسول `lazy learning` بلا نموذج صريح ويحتفظ بكل الأمثلة.",
          "`Distance-Based`: يعتبر التشابه هو القرب (`Similarity = proximity`)، ينشئ مناطق قرار محلية، ويتطلب فضاءً مترياً (`Metric space required`)."
        ],
        whyOthersWrong: "• الاختيار (B): خاطئ لأن `KNN` ليس غير خاضع للإشراف ولا توليدياً احتمالياً ولا بارامترياً.\n• الاختيار (C): خاطئ لأن التعلم المعزز والخوارزميات التطورية عائلات مختلفة تماماً.\n• الاختيار (D): خاطئ لأن `KNN` ليس شبكة عصبية عميقة ولا قائماً على التكرارات."
      }
    },
    {
      num: 14,
      type: "mcq",
      questionEn: "Which pairing correctly reflects the Distance-Based Family table on Slide 13?",
      options: {
        A: "Nearest Centroid = Learn the distance itself; Metric Learning = Simple linear decision",
        B: "Learning Vector Quantization (LVQ) = Soft voting by inverse distance; Distance-Weighted Classifiers = Supervised compression",
        C: "Nearest Centroid/Prototype = Simple linear decision (Related baseline); LVQ = Prototype adaptation (Supervised compression); Distance-Weighted Classifiers = Soft voting by inverse distance (Extension of k-NN); Metric Learning = Learn the distance itself (Advanced topic)",
        D: "k-Nearest Neighbors = Classification only (cannot perform regression); Metric Learning = Fixed Euclidean distance only"
      },
      answer: "C",
      hintAr: {
        questionExplain: "السؤال بيغطي جدول عائلة الخوارزميات القائمة على المسافة (`The distance-based family`) بالكامل في `Slide 13`.",
        conceptClue: "طابق كل عضو بدوره: `Nearest Centroid` خط أساس بسيط، `LVQ` ضغط خاضع للإشراف بتكييف النماذج الأولية `prototype adaptation`، `Distance-Weighted` تصويت ناعم بعكس المسافة، و `Metric Learning` بتتعلم دالة المسافة نفسها!",
        watchOut: "خد بالك كمان إن الجدول في `Slide 13` بيذكر إن `k-Nearest Neighbors` بتشتغل في `Classification & Regression` الاتنين مش التصنيف فقط!"
      },
      whyEn: "Slide 13 maps k-NN (Classification & Regression), Nearest Centroid/Prototype (Simple linear decision / baseline), LVQ (Prototype adaptation / supervised compression), Distance-Weighted Classifiers (Soft voting by inverse distance / extension of k-NN), and Metric Learning (Learn the distance itself / advanced topic).",
      explanationAr: {
        questionExplain: "السؤال بيختبر إلمامك بجميع أفراد العائلة القائمة على المسافة في `Slide 13`.",
        summary: "الاختيار الصحيح هو (C): يطابق بدقة كل خوارزمية في جدول `Slide 13` مع آليتها ودورها: `Nearest Centroid` (قرار خطي بسيط / مرجع)، `LVQ` (تكييف النماذج الأولية / ضغط خاضع للإشراف)، `Distance-Weighted Classifiers` (تصويت ناعم بمعكوس المسافة / امتداد لـ `k-NN`)، و `Metric Learning` (تعلّم المسافة نفسها / موضوع متقدم).",
        details: [
          "`k-Nearest Neighbors`: يُستخدم للتصنيف والانحدار (`Classification & Regression`) وهو محور المحاضرة.",
          "`Nearest Centroid / Prototype`: يحسب مركز كل فئة ويصنّف لأقرب مركز مما يعطي قراراً خطياً بسيطاً (`Related baseline`).",
          "`Learning Vector Quantization (LVQ)`: يكيّف عدداً محدوداً من النماذج الأولية لتمثيل البيانات (`Supervised compression`).",
          "`Distance-Weighted Classifiers`: تعطي الجيران الأقرب وزناً أكبر (`Soft voting by inverse distance`)، بينما `Metric Learning` يتعلم مقياس المسافة الأنسب من البيانات نفسها."
        ],
        whyOthersWrong: "• الاختيار (A): خاطئ لأنه عكس بين `Nearest Centroid` و `Metric Learning`.\n• الاختيار (B): خاطئ لأنه عكس بين `LVQ` و `Distance-Weighted Classifiers`.\n• الاختيار (D): خاطئ لأن `k-NN` يدعم التصنيف والانحدار معاً، و `Metric Learning` يتعلم المسافة لا يثبتها على الإقليدية."
      }
    },
    {
      num: 15,
      type: "mcq",
      questionEn: "In the majority voting formula ŷ = mode{ y_i : i ∈ N_k(x) } (Slide 14), what does N_k(x) denote, what is predicted for k = 5 with neighbor labels [A, B, A, A, B], and what is needed if two classes receive equal votes?",
      options: {
        A: "N_k(x) is the entire training dataset; predicts B; ties are impossible in KNN",
        B: "N_k(x) is the set of k nearest training samples; predicts A (3 votes vs. 2); a tie-breaking rule is needed if two classes receive the same number of votes",
        C: "N_k(x) is the number of features; predicts A; the algorithm always returns an error and halts on ties",
        D: "N_k(x) is the mean distance; predicts the average (A+B)/2; ties only happen when k is odd in binary classification"
      },
      answer: "B",
      hintAr: {
        questionExplain: "السؤال بيختبر قانون تصويت الأغلبية `Majority Voting` والمثال وصندوق النقاش عن التعادل في `Slide 14`.",
        conceptClue: "الرمز `mode` معناه المنوال (الفئة الأكثر تكراراً) بين جيران العينة `N_k(x)`؛ عدّ كام مرة ظهرت `A` وكام مرة ظهرت `B` في `[A, B, A, A, B]`، وافتكر إجابة صندوق الـ `Discussion` لو تساوت الأصوات!",
        watchOut: "في التصنيف الفئوي ما بنحسبش متوسط `(A+B)/2` (ده في الانحدار `Regression`)، والتعادل مش مستحيل خاصة لو `k` زوجي أو في تصنيف متعدد الفئات!"
      },
      whyEn: "N_k(x) is the set of k nearest training samples; for [A, B, A, A, B], mode is A (3 vs. 2); when two classes tie in votes, a tie-breaking rule is needed.",
      explanationAr: {
        questionExplain: "السؤال بيختبر معادلة تصويت الأغلبية وتفسير رموزها ومعالجة التعادل في `Slide 14`.",
        summary: "الاختيار الصحيح هو (B): `N_k(x)` هي مجموعة أقرب `k` عينات تدريب، والمنوال `mode` للقائمة `[A, B, A, A, B]` هو `A` (`3` أصوات مقابل `2`)، وعند تساوي الأصوات يلزم تطبيق قاعدة كسر التعادل `tie-breaking rule`.",
        details: [
          "رموز المعادلة (`Slide 14`): `ŷ` الفئة المتوقعة، `N_k(x)` مجموعة أقرب `k` عينات تدريب للعينة `x`، `y_i` التصنيف المعروف للجار `i`، و `mode` الفئة الأكثر تكراراً.",
          "صندوق النقاش (`Discussion`): إذا حصلت فئتان على نفس عدد الأصوات نحتاج إلى `tie-breaking rule`، وتستخدم التطبيقات البرمجية سلوكها المحدد للتصويت وحل التعادل (مثل الترجيح بالمسافة أو تقليل `k` أو اختيار الأقرب)."
        ],
        whyOthersWrong: "• الاختيار (A): خاطئ في تعريف `N_k(x)` وفي التوقع (`B` أخذت صوتين فقط) وفي ادعاء استحالة التعادل.\n• الاختيار (C): خاطئ في تعريف `N_k(x)` وفي أن الخوارزمية تتوقف بخطأ عند التعادل بدل استخدام قاعدة كسر تعادل.\n• الاختيار (D): خاطئ في تعريف `N_k(x)` وفي أخذ متوسط فئتين، كما أن التعادل في التصنيف الثنائي يحدث مع `k` الزوجي لا الفردي."
      }
    },
    {
      num: 16,
      type: "mcq",
      questionEn: "In the six-sample worked example (Slides 16–19: A=(1,1) Red, B=(2,2) Red, C=(4,4) Red, D=(3,1) Blue, E=(4,2) Blue, F=(5,3) Blue) for query Q = (3, 2.5), what are the exact Euclidean distances d(Q, A), d(Q, B), and d(Q, D)?",
      options: {
        A: "d(Q, A) = 3.500, d(Q, B) = 1.500, d(Q, D) = 1.500",
        B: "d(Q, A) = 2.500, d(Q, B) = 1.500, d(Q, D) = 1.118",
        C: "d(Q, A) = 6.250, d(Q, B) = 1.250, d(Q, D) = 2.250",
        D: "d(Q, A) = 2.500, d(Q, B) ≈ 1.118, d(Q, D) = 1.500"
      },
      answer: "D",
      hintAr: {
        questionExplain: "السؤال بيطلب حساب المسافات الإقليدية التلاتة اللي اتحسبت بالتفصيل في `Slides 17–19` لنقطة الاستعلام `Q = (3, 2.5)` مع النقاط `A=(1,1)` و `B=(2,2)` و `D=(3,1)`.",
        conceptClue: "احسب لكل نقطة: `A → √(2² + 1.5²) = √6.25`، `B → √(1² + 0.5²) = √1.25`، `D → √(0² + 1.5²) = √2.25`. ولا تنسَ خطوة الجذر التربيعي في الآخر!",
        watchOut: "انتبه لفخين شائعين في الحساب: نسيان أخذ الجذر التربيعي في آخر خطوة (فيطلع مربع المسافة)، أو جمع الفروق المطلقة بدون تربيع (ودي مسافة مانهاتن مش الإقليدية)!"
      },
      whyEn: "d(Q,A) = √(4 + 2.25) = √6.25 = 2.500, d(Q,B) = √(1 + 0.25) = √1.25 ≈ 1.118, and d(Q,D) = √(0 + 2.25) = √2.25 = 1.500.",
      explanationAr: {
        questionExplain: "السؤال بيختبر حلك اليدوي لمسافات المسألة العددية في `Slides 17–19`.",
        summary: "الاختيار الصحيح هو (D): المسافات الإقليدية الدقيقة هي `d(Q, A) = 2.500`، و `d(Q, B) ≈ 1.118`، و `d(Q, D) = 1.500`.",
        details: [
          "للنقطة `A = (1, 1)`: `d(Q, A) = √((3 - 1)² + (2.5 - 1)²) = √(4 + 2.25) = √6.25 = 2.500`.",
          "للنقطة `B = (2, 2)`: `d(Q, B) = √((3 - 2)² + (2.5 - 2)²) = √(1 + 0.25) = √1.25 ≈ 1.118`.",
          "للنقطة `D = (3, 1)`: `d(Q, D) = √((3 - 3)² + (2.5 - 1)²) = √(0 + 2.25) = √2.25 = 1.500`.",
          "وبالمثل لباقي النقاط في جدول `Slide 19`: `E = 1.118` (`Blue`)، `C = 1.803` (`Red`)، و `F = 2.062` (`Blue`)."
        ],
        whyOthersWrong: "• الاختيار (A): خاطئ لأنه حسب مسافة مانهاتن (`2 + 1.5 = 3.5` و `1 + 0.5 = 1.5`) بدلاً من الإقليدية.\n• الاختيار (B): خاطئ لأنه بدّل قيمتي `d(Q, B)` و `d(Q, D)`.\n• الاختيار (C): خاطئ لأنه نسي أخذ الجذر التربيعي فتركها `6.25` و `1.25` و `2.25`."
      }
    },
    {
      num: 17,
      type: "mcq",
      questionEn: "For Q = (3, 2.5) with k = 3 in Slide 19 (distances: B=1.118 Red, E=1.118 Blue, D=1.500 Blue, C=1.803 Red, F=2.062 Blue, A=2.500 Red), which three neighbors are chosen, how is the distance tie handled, and what is the predicted class?",
      options: {
        A: "Neighbors B (Red), E (Blue), and D (Blue); both tied points B and E fit inside the top 3 so there is NO class-vote tie; votes are 2 Blue vs. 1 Red → predicts Blue",
        B: "Neighbors B (Red), E (Blue), and C (Red); predicts Red with 2 votes vs. 1 Blue",
        C: "Neighbors A, B, and C; predicts Red because they appear first in the table",
        D: "Neighbors B and E only, causing an unresolvable class-vote tie (1 Red vs. 1 Blue) so Q cannot be classified at k = 3"
      },
      answer: "A",
      hintAr: {
        questionExplain: "السؤال بيختبر القرار النهائي للمسألة العددية في `Slide 19` عند `k = 3`: مين هم أقرب `3` جيران؟ وإيه تأثير تساوي المسافة بين `B` و `E` (`1.118`)؟ ومين الفئة الفائزة؟",
        conceptClue: "رتّب الست مسافات من الأصغر للأكبر وخد أول `3` نقاط: هتلاقي `B` و `E` الاتنين جوه التلاتة ومعاهم تالت أصغر مسافة (`1.500`)! عدّ الأصوات بين `Red` و `Blue`.",
        watchOut: "فرق مهم جداً في `Slide 19`: تساوي المسافة (`distance tie`) بين المركز الأول والتاني لما `k = 3` مش بيعمل تعادل في الأصوات (`class-vote tie`) لأن الاتنين دخلوا التلاتة!"
      },
      whyEn: "The 3 closest samples are B (1.118, Red), E (1.118, Blue), and D (1.500, Blue); because both B and E are included within k = 3, no class-vote tie occurs and Blue wins 2–1.",
      explanationAr: {
        questionExplain: "السؤال بيختبر استكمال تصنيف `Q = (3, 2.5)` عند `k = 3` وفهم الملاحظة المهمة حول التعادل في المسافة (`Slide 19`).",
        summary: "الاختيار الصحيح هو (A): أقرب `3` جيران هم `B (Red)` و `E (Blue)` و `D (Blue)`، وتساوي المسافة بين `B` و `E` لا يسبب تعادلاً في التصويت لأن كليهما داخل ضمن الـ `3` جيران، فالأصوات `2 Blue` مقابل `1 Red` والتوقع `Y = Blue`.",
        details: [
          "الترتيب التصاعدي للست نقاط: `B (1.118, Red)`، `E (1.118, Blue)`، `D (1.500, Blue)`، `C (1.803, Red)`، `F (2.062, Blue)`، `A (2.500, Red)`.",
          "أقرب `3` جيران هم `{B, E, D}`: صوت واحد لـ `Red` (من `B`) وصوتان لـ `Blue` (من `E` و `D`).",
          "نص `Slide 19`: «`The samples B and E are tied in distance, but both are included among the three nearest neighbors. This does not create a class-vote tie.`»"
        ],
        whyOthersWrong: "• الاختيار (B): خاطئ لأن `D` (`1.500`) أقرب من `C` (`1.803`).\n• الاختيار (C): خاطئ لأنه أخذ أول ثلاثة صفوف في الجدول بدون ترتيب حسب المسافة (`A = 2.500` هي الأبعد أصلاً!).\n• الاختيار (D): خاطئ لأن `k = 3` يضم الجار الثالث `D (Blue)` الذي يحسم التصويت بوضوح لـ `Blue`."
      }
    },
    {
      num: 18,
      type: "mcq",
      questionEn: "Applying the Slide 25 exercise to the same six-sample distances for Q = (3, 2.5) (B=1.118 Red, E=1.118 Blue, D=1.500 Blue, C=1.803 Red, F=2.062 Blue, A=2.500 Red), what happens at k = 1 and what is predicted at k = 5?",
      options: {
        A: "At k = 1, D uniquely wins (Blue); at k = 5, Red wins 3–2",
        B: "At k = 1, B uniquely wins with no tie (Red); at k = 5, there is a 2–2 tie",
        C: "At k = 1, B (Red) and E (Blue) are tied at 1.118 so a tie-breaking rule is required; at k = 5, the five nearest {B, E, D, C, F} give 3 Blue vs. 2 Red → predicts Blue",
        D: "At both k = 1 and k = 5, Red wins because A, B, and C all belong to Red"
      },
      answer: "C",
      hintAr: {
        questionExplain: "السؤال بيحل التمرين الأول في `Slide 25` على نفس البيانات ونقطة الاستعلام `Q = (3, 2.5)`، بس المرة دي عند `k = 1` وعند `k = 5`.",
        conceptClue: "بص على الترتيب التصاعدي: `[B(1.118, Red), E(1.118, Blue), D(1.500, Blue), C(1.803, Red), F(2.062, Blue), A(2.500, Red)]`. عند `k = 1` مين أقرب نقطة واحدة؟ وعند `k = 5` خد أول خمس نقاط وعدّ كام `Blue` وكام `Red`!",
        watchOut: "عند `k = 1`، `B` و `E` المسافة بتاعتهم متطابقة بالضبط (`√1.25 ≈ 1.118`) وفئاتهم مختلفة (`Red` ضد `Blue`) — يعني هنا فيه تعادل فعلي!"
      },
      whyEn: "At k = 1, B (Red) and E (Blue) tie exactly at √1.25 ≈ 1.118, requiring tie-breaking; at k = 5, the 5 nearest neighbors {B(Red), E(Blue), D(Blue), C(Red), F(Blue)} yield 3 Blue vs. 2 Red, predicting Blue.",
      explanationAr: {
        questionExplain: "السؤال بيختبر حلك لتمرين `Slide 25` لمقارنة قرار `KNN` على نفس المسألة عند قيم مختلفة لـ `k` (`k = 1` و `k = 5`).",
        summary: "الاختيار الصحيح هو (C): عند `k = 1` تتعادل النقطتان `B (Red)` و `E (Blue)` عند نفس المسافة `√1.25 ≈ 1.118` فيلزم كسر التعادل، بينما عند `k = 5` نأخذ `{B, E, D, C, F}` فتفوز `Blue` بـ `3` أصوات مقابل `2` لـ `Red`.",
        details: [
          "عند `k = 1`: أصغر مسافة هي `1.118` وتتقاسمها `B (Red)` و `E (Blue)`، وهنا على عكس `k = 3` يحدث تعادل حقيقي بين فئتين مختلفتين يستلزم `tie-breaking rule`.",
          "عند `k = 3`: النقاط `{B, E, D}` تعطي `2 Blue` مقابل `1 Red` ← `Blue`.",
          "عند `k = 5`: النقاط `{B (Red), E (Blue), D (Blue), C (Red), F (Blue)}` تستبعد فقط الأبعد `A (2.500, Red)` وتعطي `3 Blue` مقابل `2 Red` ← `Blue`."
        ],
        whyOthersWrong: "• الاختيار (A): خاطئ لأن `D` (`1.500`) ليست الأقرب، وفي `k = 5` تفوز `Blue` لا `Red`.\n• الاختيار (B): خاطئ لأن `B` و `E` متعادلان عند `k = 1`، ولا يوجد تعادل `2–2` عند `k = 5` (مجموع الأصوات `5`).\n• الاختيار (D): خاطئ لأن `A` أبعد نقطة ولا تدخل حتى في `k = 5`، و `Blue` هي الفائزة عند `k = 3` و `k = 5`."
      }
    },
    {
      num: 19,
      type: "mcq",
      questionEn: "In a dataset with Age (18–80) and Annual Income (5,000–500,000), why is Z-score standardization z = (x - μ) / σ applied before KNN, and what important caveat does Slide 20 emphasize?",
      options: {
        A: "To eliminate the larger-scale feature completely; μ and σ are computed from the test set",
        B: "Because a feature with a much larger numerical scale can dominate Euclidean distance; μ and σ are the training-set mean and standard deviation, and standardization aligns scales without guaranteeing that every feature becomes equally useful",
        C: "Because standardization guarantees every feature becomes equally predictive and removes all noise from the dataset",
        D: "Because KNN cannot compute Euclidean distance unless all feature values lie strictly between 0 and 1"
      },
      answer: "B",
      hintAr: {
        questionExplain: "السؤال بيسأل عن أهمية توحيد المقياس `Z-score standardization` (`z = (x - μ) / σ`) في مثال `Age (18–80)` مقابل `Annual income (5,000–500,000)` في `Slide 20`، مع مصدر `μ` و `σ` والتحذير المهم في أسفل السلايد.",
        conceptClue: "تخيل فرق `10,000` في الدخل قصاد فرق `30` سنة في العمر جوه المسافة الإقليدية! وكمان بص للمربعين الحُمر في `Slide 20` (`training-set mean` و `training-set standard deviation`) والملحوظة عن فائدة الخصائص!",
        watchOut: "احذر من حاجتين: `μ` و `σ` بيتحسبوا من **مجموعة التدريب** `training-set` فقط (لمنع تسرب البيانات)، وكمان التوحيد **مش بيضمن** إن كل الخصائص تبقى مفيدة بالتساوي!"
      },
      whyEn: "Large-scale features like income dominate Euclidean distance unless scaled; Z-score uses the training-set mean μ and standard deviation σ to place features on comparable scales, though it does not guarantee every feature becomes equally useful.",
      explanationAr: {
        questionExplain: "السؤال بيختبر فهمك الكامل لعملية توحيد المقياس `Standardization` في `Slide 20` وتفاصيلها الدقيقة.",
        summary: "الاختيار الصحيح هو (B): الخاصية ذات المقياس العددي الأكبر كثيراً (مثل الدخل) تسيطر على المسافة الإقليدية؛ ويستخدم `Z-score` متوسط وانحراف معياري **مجموعة التدريب** لوضع الخصائص على مقاييس متقاربة، دون أن يضمن تساوي فائدة كل خاصية.",
        details: [
          "في المثال: فرق بسيط في الدخل (`5,000–500,000`) يُغطّي تماماً على أي فرق في العمر (`18–80`) عند تربيع الفروق في المسافة الإقليدية.",
          "قانون `Z-score`: `z = (x - μ) / σ` حيث `x` القيمة الأصلية، `μ` متوسط مجموعة التدريب `training-set mean`، و `σ` الانحراف المعياري لمجموعة التدريب `training-set standard deviation`.",
          "الملاحظة الدقيقة في `Slide 20`: توحيد المقياس يضع الخصائص على مقاييس متقاربة، لكنه لا يضمن أن تصبح كل خاصية مفيدة بالتساوي (فالخاصية غير ذات الصلة تظل غير مفيدة بل وقد تضر بالمسافات)."
        ],
        whyOthersWrong: "• الاختيار (A): خاطئ لأننا لا نحذف الخاصية ولا نحسب `μ` و `σ` من مجموعة الاختبار (هذا يسبب `data leakage`).\n• الاختيار (C): خاطئ لأنه يناقض نص `Slide 20` بأن التوحيد لا يضمن تساوي فائدة الخصائص ولا يزيل الضوضاء.\n• الاختيار (D): خاطئ لأن المسافة الإقليدية تُحسب رياضياً لأي أرقام حقيقية، كما أن قيم `Z-score` ليست محصورة بين `0` و `1` (تلك `Min-Max normalization`)."
      }
    },
    {
      num: 20,
      type: "mcq",
      questionEn: "Which option correctly separates two Advantages from two Limitations of KNN according to the table on Slide 21?",
      options: {
        A: "Advantages: fast prediction on huge datasets & insensitive to feature scales; Limitations: cannot do multiclass classification & requires iterative model fitting",
        B: "Advantages: requires no storage of training data & thrives in very high dimensions; Limitations: hard to implement & assumes linear boundaries",
        C: "Advantages: immune to noisy features & learns explicit equations; Limitations: only works on small datasets & cannot serve as a baseline",
        D: "Advantages: supports multiclass classification & makes few assumptions about class boundary shape; Limitations: sensitive to feature scales & distance becomes less informative in some high-dimensional spaces"
      },
      answer: "D",
      hintAr: {
        questionExplain: "السؤال بيختبر جدول المميزات الخمسة والعيوب الخمسة لـ `KNN` في `Slide 21` (`Advantages and Limitations of KNN`).",
        conceptClue: "افتكر مميزات `KNN`: سهل الفهم والتنفيذ، يدعم التصنيف متعدد الفئات `multiclass`، قليل الافتراضات عن شكل حدود الفئات، بلا تدريب تكراري تقليدي، ومفيد كـ `baseline`. وعيوبه: بطء التوقع على البيانات الكبيرة، حساسية لمقاييس الخصائص والضوضاء، تخزين بيانات التدريب، وضعف دلالة المسافة في الأبعاد العالية.",
        watchOut: "استبعد أي اختيار بيحط عيب من العيوب (مثل الحساسية للمقاييس أو الأبعاد العالية أو تخزين البيانات) جوه خانة المميزات!"
      },
      whyEn: "Slide 21 lists multiclass support and few boundary-shape assumptions under Advantages, and sensitivity to feature scales plus less informative distances in high-dimensional spaces under Limitations.",
      explanationAr: {
        questionExplain: "السؤال بيختبر تمييزك الدقيق بين مميزات وقيود `KNN` المجدولة في `Slide 21`.",
        summary: "الاختيار الصحيح هو (D): من المميزات دعم التصنيف متعدد الفئات `multiclass` وقلة الافتراضات حول شكل حدود الفئات، ومن القيود الحساسية لمقاييس الخصائص وضعف دلالة المسافة في بعض الفضاءات عالية الأبعاد.",
        details: [
          "المميزات الخمسة (`Slide 21`): (1) بسيط الفهم والتنفيذ، (2) يدعم التصنيف متعدد الفئات، (3) يضع افتراضات قليلة حول شكل حدود الفئة، (4) لا يحتاج مرحلة ملاءمة تكرارية تقليدية، (5) مفيد كنموذج مرجعي `baseline`.",
          "القيود الخمسة (`Slide 21`): (1) بطء التوقع على البيانات الكبيرة، (2) الحساسية لمقاييس الخصائص، (3) التأثر بالخصائص الصاخبة أو غير ذات الصلة، (4) الحاجة لتخزين بيانات التدريب، (5) تصبح المسافة أقل إفادة في بعض الفضاءات عالية الأبعاد (`curse of dimensionality`)."
        ],
        whyOthersWrong: "• الاختيار (A): خاطئ لأنه عكس المميزات والعيوب تماماً.\n• الاختيار (B): خاطئ لأن `KNN` يتطلب تخزين البيانات ويعاني في الأبعاد العالية، وهو سهل التنفيذ ولا يفترض حدوداً خطية.\n• الاختيار (C): خاطئ لأن `KNN` يتأثر بالضوضاء ولا يتعلم معادلات صريحة ومفيد جداً كـ `baseline`."
      }
    },
    {
      num: 21,
      type: "mcq",
      questionEn: "Which set of formulas accurately defines Precision, Recall, and F1-score in classification evaluation (Slide 22)?",
      options: {
        A: "Precision = TP / (TP + FP), Recall = TP / (TP + FN), and F1 = 2 × (Precision × Recall) / (Precision + Recall)",
        B: "Precision = TP / (TP + FN), Recall = TP / (TP + FP), and F1 = (Precision + Recall) / 2",
        C: "Precision = (TP + TN) / Total, Recall = FP / (FP + TN), and F1 = Precision × Recall",
        D: "Precision = TP / (TP + TN), Recall = TN / (TN + FN), and F1 = 2 / (Precision + Recall)"
      },
      answer: "A",
      hintAr: {
        questionExplain: "السؤال بيختبر حفظك وفهمك لقوانين تقييم المصنفات التلاتة `Precision` و `Recall` و `F1` في `Slide 22`.",
        conceptClue: "افتكر الفرق بين مقامي `Precision` و `Recall`: الـ `Precision` (الدقة الموجبة) بيسأل «من كل اللي توقعتهم موجب `TP + FP` كام واحد طلع صح؟»، والـ `Recall` (الاستدعاء) بيسأل «من كل الموجب الحقيقي `TP + FN` كام واحد قدرت تصيده؟»، والـ `F1` هو المتوسط التوافقي `harmonic mean` مش المتوسط الحسابي!",
        watchOut: "ما تعكسش `FP` و `FN` بين `Precision` و `Recall`، ولا تستبدل `F1` بالمتوسط الحسابي `(P + R) / 2`!"
      },
      whyEn: "Slide 22 defines Precision = TP/(TP+FP), Recall = TP/(TP+FN), and F1 = 2 × (Precision × Recall)/(Precision + Recall).",
      explanationAr: {
        questionExplain: "السؤال بيختبر القوانين الأساسية لتقييم نماذج التصنيف المذكورة في `Slide 22`.",
        summary: "الاختيار الصحيح هو (A): `Precision = TP / (TP + FP)`، و `Recall = TP / (TP + FN)`، و `F1 = 2 × (Precision × Recall) / (Precision + Recall)`.",
        details: [
          "`Accuracy = (Number of correct predictions) / (Total number of predictions)` لكن السلايد يحذر من الاكتفاء بالدقة وحدها.",
          "`Precision` يقيس نقاء التوقعات الموجبة (مقامه `TP + FP`)، بينما `Recall` يقيس نسبة الحالات الموجبة الحقيقية التي اكتشفها النموذج (مقامه `TP + FN`).",
          "`F1` هو المتوسط التوافقي بين `Precision` و `Recall`، فيعاقب النموذج بشدة إذا انخفض أي منهما."
        ],
        whyOthersWrong: "• الاختيار (B): خاطئ لأنه عكس مقامي `Precision` و `Recall` واستخدم المتوسط الحسابي بدل التوافقي لـ `F1`.\n• الاختيار (C): خاطئ لأن `(TP + TN) / Total` هي `Accuracy` لا `Precision`، وصيغتا `Recall` و `F1` خاطئتان.\n• الاختيار (D): خاطئ تماماً في جميع الصيغ الثلاث."
      }
    },
    {
      num: 22,
      type: "mcq",
      questionEn: "For multiclass classification (such as Iris with 3 classes), how are TP, FP, FN interpreted and how are Precision, Recall, and F1 aggregated (Slide 22)?",
      options: {
        A: "Only the largest class is evaluated while all other classes are ignored",
        B: "Precision, Recall, and F1 are undefined for more than two classes and only Accuracy can be used",
        C: "TP, FP, and FN are computed for each class under a one-vs-rest interpretation, and Precision, Recall, and F1 are averaged using macro, micro, or weighted averaging (and the averaging method should be reported)",
        D: "Multiclass evaluation multiplies the per-class F1 scores together without any averaging method"
      },
      answer: "C",
      hintAr: {
        questionExplain: "السؤال بيسأل عن الصندوق الجانبي في `Slide 22`: إزاي بنحسب `TP, FP, FN` وندمج `Precision, Recall, F1` لما يكون عندنا أكتر من فئتين (تصنيف متعدد الفئات `multiclass`)؟",
        conceptClue: "بنعتبر كل فئة كأنها «الفئة الموجبة ضد باقي الفئات كلها» (`one-vs-rest`)، وبعدين بنحسب المتوسط بواحدة من تلات طرق مشهورة (`macro`, `micro`, `weighted`) مع ضرورة ذكر الطريقة المستخدمة!",
        watchOut: "المقاييس `Precision` و `Recall` و `F1` شغالة ممتاز جداً في التصنيف متعدد الفئات (زي ما تمرين `Slide 25` بيطلب حساب `F1-score` على `Iris`!) مش محصورة في التصنيف الثنائي بس."
      },
      whyEn: "Slide 22 explains that TP, FP, and FN are defined per class under a one-vs-rest interpretation, and multiclass precision, recall, and F1 are combined via macro, micro, or weighted averaging, with the chosen method reported.",
      explanationAr: {
        questionExplain: "السؤال بيختبر فهمك لتعميم مقاييس التقييم على التصنيف متعدد الفئات (`Slide 22`).",
        summary: "الاختيار الصحيح هو (C): تُحسب `TP` و `FP` و `FN` لكل فئة بمنهجية «فئة مقابل الباقي» `one-vs-rest`، ثم تُجمع `Precision` و `Recall` و `F1` باستخدام المتوسط `macro` أو `micro` أو `weighted` مع الإفصاح عن طريقة المتوسط المستخدمة.",
        details: [
          "في `one-vs-rest` لبيانات `Iris`: عند تقييم `Setosa` نعتبرها الفئة الموجبة و `Versicolor + Virginica` معاً هما الفئة السالبة، ثم نكرر الأمر لكل فئة.",
          "`Macro averaging`: متوسط حسابي بسيط للدرجات عبر الفئات بالتساوي؛ `Weighted averaging`: يوزن كل فئة بحجمها؛ `Micro averaging`: يجمع إجمالي `TP, FP, FN` عالمياً أولاً ثم يحسب النسبة.",
          "تشدد `Slide 22` على ضرورة الإبلاغ عن طريقة المتوسط (`The averaging method should be reported`) لأنها قد تغيّر الأرقام خصوصاً عند عدم توازن الفئات."
        ],
        whyOthersWrong: "• الاختيار (A): خاطئ لأن تجاهل باقي الفئات يخفي أخطاء المصنف في الفئات الأخرى.\n• الاختيار (B): خاطئ لأنها معرَّفة ومستخدمة في التصنيف متعدد الفئات عبر `one-vs-rest` و `macro/micro/weighted`.\n• الاختيار (D): خاطئ لأننا نستخدم متوسطات `macro/micro/weighted` وليس حاصل ضرب درجات الفئات."
      }
    },
    {
      num: 23,
      type: "tf",
      questionEn: "True or False: In distance-based pattern recognition, if two samples have a very small distance in feature space, they are guaranteed to belong to the same class.",
      options: {
        T: "True (صح)",
        F: "False (غلط)"
      },
      answer: "F",
      hintAr: {
        questionExplain: "العبارة بتقول إن لو عينتين المسافة بينهم صغيرة جداً في فضاء الخصائص، فمضمون `guaranteed` إنهم ينتموا لنفس الفئة.",
        conceptClue: "افتكر التحذير الصريح في آخر `Slide 6` اللي بدأ بكلمة `Important:`!",
        watchOut: "كلمة `guaranteed` (مضمون) كلمة قوية جداً — فكّر في النقاط الواقعة على حدود الفئات أو العينات اللي فيها ضوضاء `noise`."
      },
      whyEn: "False — Slide 6 explicitly emphasizes: 'Important: Proximity does not guarantee that two samples have the same class.'",
      explanationAr: {
        questionExplain: "السؤال بيختبر تذكرك للتنبيه الجوهري في `Slide 6` حول حدود افتراض القرب.",
        summary: "العبارة خاطئة (False — غلط): القرب المكاني يجعل انتماء العينتين لنفس الفئة أكثر احتمالاً فقط، لكنه **لا يضمن** تطابق الفئة.",
        details: [
          "تنص `Slide 6` حرفياً: «`Important: Proximity does not guarantee that two samples have the same class`».",
          "بسبب تداخل الفئات أو الضوضاء أو نقص بعض الخصائص المميّزة، قد تكون أقرب نقطتين في الفضاء من فئتين مختلفتين."
        ],
        whyOthersWrong: "الاختيار (True — صح) خاطئ لأن القرب مجرد مؤشر احتمالي وليس ضماناً حتمياً لتطابق التصنيف."
      }
    },
    {
      num: 24,
      type: "tf",
      questionEn: "True or False: Both Manhattan distance (L_1) and Euclidean distance (L_2) are special cases of the Minkowski distance (L_p).",
      options: {
        T: "True (صح)",
        F: "False (غلط)"
      },
      answer: "T",
      hintAr: {
        questionExplain: "العبارة بتقول إن مسافة مانهاتن `L_1` والمسافة الإقليدية `L_2` الاتنين حالات خاصة من مسافة مينكوفسكي `Minkowski distance (L_p)`.",
        conceptClue: "عوض في `d_p(P, Q) = (Σ |p_j - q_j|^p)^(1/p)` بالقيمتين `p = 1` و `p = 2`.",
        watchOut: "راجع `Slide 8`: ليه مسافة مانهاتن اسمها `d_1` ومينكوفسكي اسمها `d_p`؟"
      },
      whyEn: "True — setting p = 1 in Minkowski distance yields Manhattan distance (L1), and setting p = 2 yields Euclidean distance (L2).",
      explanationAr: {
        questionExplain: "السؤال بيختبر فهمك لعلاقة التعميم في مسافة مينكوفسكي (`Slide 8`).",
        summary: "العبارة صحيحة (True — صح): مسافة مانهاتن (`L_1`) هي حالة `p = 1` والمسافة الإقليدية (`L_2`) هي حالة `p = 2` من مسافة مينكوفسكي (`L_p`).",
        details: [
          "صيغة مينكوفسكي: `d_p(P, Q) = (Σ_{j=1}^n |p_j - q_j|^p)^(1/p)`.",
          "التعويض بـ `p = 1` يعطي `Σ |p_j - q_j|` (مانهاتن)، والتعويض بـ `p = 2` يعطي `√(Σ (p_j - q_j)²)` (الإقليدية)."
        ],
        whyOthersWrong: "الاختيار (False — غلط) خاطئ لأن `Slide 8` تنص صراحة على أن مسافة مينكوفسكي تعمّم عدة مقاييس مسافة وعلى رأسها `L_1` و `L_2`."
      }
    },
    {
      num: 25,
      type: "tf",
      questionEn: "True or False: Hamming distance computes the maximum absolute numerical difference across all feature dimensions (max |x_j - z_j|).",
      options: {
        T: "True (صح)",
        F: "False (غلط)"
      },
      answer: "F",
      hintAr: {
        questionExplain: "العبارة بتعرّف مسافة هامينج `Hamming distance` بأنها أقصى فرق مطلق عبر الأبعاد العددية `max |x_j - z_j|`.",
        conceptClue: "راجع المقاييس الخمسة في `Slide 8`: أنهي مسافة بالظبط قانونها `max |x_j - z_j|`؟ وإيه الوظيفة الحقيقية لمسافة `Hamming`؟",
        watchOut: "تحقق بدقة هل القانون المذكور في العبارة يخص `Hamming` فعلاً أم يخص مقياساً آخر من قائمة `Slide 8`!"
      },
      whyEn: "False — max |x_j - z_j| is Chebyshev (L∞) distance; Hamming distance counts the positions at which corresponding categorical or binary values differ.",
      explanationAr: {
        questionExplain: "السؤال بيختبر تمييزك بين مسافة `Hamming` ومسافة `Chebyshev (L_∞)` في `Slide 8`.",
        summary: "العبارة خاطئة (False — غلط): القانون `max |x_j - z_j|` يخص مسافة تشيبيشيف `Chebyshev (L_∞)`، بينما مسافة `Hamming` تعدّ المواضع التي تختلف فيها القيم الفئوية أو الثنائية المتناظرة.",
        details: [
          "`Hamming distance` (`Slide 8`): «`Counts the positions at which corresponding categorical or binary values differ`».",
          "`Chebyshev (L_∞)` (`Slide 8`): «`max |x_j - z_j|`»."
        ],
        whyOthersWrong: "الاختيار (True — صح) خاطئ لأنه نسب قانون `Chebyshev (L_∞)` إلى `Hamming distance`."
      }
    },
    {
      num: 26,
      type: "tf",
      questionEn: "True or False: Choosing a very small value of k (such as k = 1) produces smoother decision boundaries and makes KNN less sensitive to noisy data.",
      options: {
        T: "True (صح)",
        F: "False (غلط)"
      },
      answer: "F",
      hintAr: {
        questionExplain: "العبارة بتدّعي إن اختيار قيمة صغيرة جداً لـ `k` (زي `k = 1`) بيطلع حدود قرار ناعمة `smoother` وبيقلل الحساسية للضوضاء `noise`.",
        conceptClue: "تخيّل خريطة `KNN (k = 1)` في `Slide 10` مقارنة بخريطة `K = 50`: أنهي واحدة حدودها متعرجة وحساسة لأي نقطة شاذة، وأنهي واحدة حدودها ناعمة؟",
        watchOut: "اقرأ العبارة بدقة وتحقق هل الوصف المذكور ينطبق على القيمة الصغيرة لـ `k` أم على القيمة الكبيرة لـ `k`!"
      },
      whyEn: "False — a small k is MORE sensitive to noise, produces irregular decision boundaries, and may overfit; it is a LARGE k that produces smoother boundaries.",
      explanationAr: {
        questionExplain: "السؤال بيختبر فهمك لتأثير صِغر قيمة `k` على حدود القرار والحساسية للضوضاء (`Slide 10`).",
        summary: "العبارة خاطئة (False — غلط): القيمة الصغيرة لـ `k` (مثل `k = 1`) تزيد الحساسية للضوضاء وتُنتج حدود قرار غير منتظمة وقد تسبب `overfitting`، بينما القيمة الكبيرة هي التي تنتج حدوداً أنعم.",
        details: [
          "في `Slide 10` تحت `Small k`: حساس للضوضاء (`Sensitive to noise`)، حدود قرار غير منتظمة (`irregular decision boundaries`)، وقابل للـ `overfit`.",
          "في `Slide 10` تحت `Large k`: قرارات أنعم (`smoother decisions`)، لكن قد يتجاهل البنية المحلية ويسبب `underfit` إذا كبر جداً."
        ],
        whyOthersWrong: "الاختيار (True — صح) خاطئ لأن سلوك `k = 1` هو العكس تماماً من النعومة ومقاومة الضوضاء."
      }
    },
    {
      num: 27,
      type: "tf",
      questionEn: "True or False: KNN is called a lazy learning algorithm because it has no iterative model-fitting phase beyond storing training data and defers distance computations until prediction time.",
      options: {
        T: "True (صح)",
        F: "False (غلط)"
      },
      answer: "T",
      hintAr: {
        questionExplain: "العبارة بتفسّر ليه بنسمّي `KNN` خوارزمية تعلم كسول `lazy learning`: عشان مفيهاش مرحلة ملاءمة تكرارية لنموذج غير تخزين البيانات، وبتأجل حساب المسافات لحد وقت التوقع.",
        conceptClue: "ارجع لنقطة `A lazy learning algorithm` ومقارنة `Training phase` مع `Prediction phase` في `Slide 11` و `Slide 21`.",
        watchOut: "كلمة «كسول» (`lazy`) هنا مصطلح علمي إيجابي/وصفي معناه «تأجيل الحساب لوقت الاستعلام» مش معناه إن الخوارزمية سيئة!"
      },
      whyEn: "True — Slide 11 explains that KNN performs no training phase beyond storing examples (and preprocessing), postponing distance computation and neighbor search until prediction time.",
      explanationAr: {
        questionExplain: "السؤال بيختبر فهمك لمصطلح التعلم الكسول `Lazy Learning` في `Slides 11 & 21`.",
        summary: "العبارة صحيحة (True — صح): يُسمى `KNN` تعلماً كسولاً لأنه لا يبني نموذجاً بارامترياً تكرارياً أثناء التدريب بل يكتفي بتخزين البيانات ويؤجل حساب المسافات لمرحلة التوقع.",
        details: [
          "في `Slide 11`: «`A lazy learning algorithm: No training phase beyond storing data`».",
          "ونتيجةً لذلك تكون مرحلة التدريب سريعة جداً، بينما تتركز التكلفة الحسابية في مرحلة التوقع `Prediction phase`."
        ],
        whyOthersWrong: "الاختيار (False — غلط) خاطئ لأن هذا هو التعريف الدقيق تماماً لمصطلح `lazy learning` في سياق `KNN`."
      }
    },
    {
      num: 28,
      type: "tf",
      questionEn: "True or False: Learning Vector Quantization (LVQ) performs supervised compression through prototype adaptation, while Distance-Weighted Classifiers extend k-NN using soft voting by inverse distance.",
      options: {
        T: "True (صح)",
        F: "False (غلط)"
      },
      answer: "T",
      hintAr: {
        questionExplain: "العبارة بتوصف عضوين من عائلة الطرق القائمة على المسافة في `Slide 13`: خوارزمية `LVQ` والمصنفات الموزونة بالمسافة `Distance-Weighted Classifiers`.",
        conceptClue: "تأكد من الصفين التالت والرابع في جدول `Slide 13`: هل `LVQ` بتعمل `Prototype adaptation / Supervised compression`، وهل `Distance-Weighted` بتعمل `Soft voting by inverse distance` كامتداد لـ `k-NN`؟",
        watchOut: "راجع النصين في الجدول كويس واتأكد إن مفيش تبديل بينهم."
      },
      whyEn: "True — Slide 13 explicitly describes LVQ as prototype adaptation (supervised compression) and Distance-Weighted Classifiers as soft voting by inverse distance (an extension of k-NN).",
      explanationAr: {
        questionExplain: "السؤال بيختبر دقة حفظك وفهمك للخوارزميات القريبة من `KNN` في جدول `Slide 13`.",
        summary: "العبارة صحيحة (True — صح): تعتمد `LVQ` على تكييف النماذج الأولية لضغط البيانات بشكل خاضع للإشراف، بينما توسّع المصنفات الموزونة بالمسافة خوارزمية `k-NN` باستخدام تصويت ناعم يتناسب مع معكوس المسافة.",
        details: [
          "في `LVQ`: بدلاً من تخزين كل نقاط التدريب، تُضغط البيانات في نماذج أولية `prototypes` تُكيَّف تدريجياً لتحسين حدود التصنيف.",
          "في `Distance-Weighted Classifiers`: يحصل الجار الأقرب على وزن تصويت أكبر (مثل `1/d`) مقارنة بالجار الأبعد داخل مجموعة الجيران الـ `k`."
        ],
        whyOthersWrong: "الاختيار (False — غلط) خاطئ لأن كلا التوصيفين مطابقان حرفياً لجدول `Slide 13`."
      }
    },
    {
      num: 29,
      type: "tf",
      questionEn: "True or False: In the worked example Q = (3, 2.5) with k = 3, because samples B and E have the exact same Euclidean distance (1.118), a class-vote tie occurs and Q cannot be classified without a tie-breaking rule.",
      options: {
        T: "True (صح)",
        F: "False (غلط)"
      },
      answer: "F",
      hintAr: {
        questionExplain: "العبارة بتقول إن في المسألة المحلولة `Q = (3, 2.5)` عند `k = 3`، علشان `B` و `E` مسافتهم متساوية (`1.118`) فده بيسبب تعادل في أصوات الفئات وما نقدرش نصنف `Q` من غير قاعدة كسر تعادل.",
        conceptClue: "افتكر إن `k = 3`! لما يكون عندك نقطتين متساويتين في المركز الأول والتاني، مش لسه فيه نقطة تالتة (`D`) هتدخل معاهم وتكسر تساوي الأصوات؟",
        watchOut: "فرّق بدقة بين تساوي المسافة بين نقطتين (`distance tie`) وبين تعادل أصوات الفئات الكلي (`class-vote tie`)، وتحقق مما يحدث فعلياً عند `k = 3` مقابل `k = 1`."
      },
      whyEn: "False — Slide 19 explicitly notes that although B and E are tied in distance (1.118), both are included among the 3 nearest neighbors along with D (Blue), giving 2 Blue vs. 1 Red and NO class-vote tie.",
      explanationAr: {
        questionExplain: "السؤال بيختبر تمييزك بين التعادل في المسافة (`distance tie`) والتعادل في أصوات الفئات (`class-vote tie`) في `Slide 19`.",
        summary: "العبارة خاطئة (False — غلط): رغم تساوي `B` و `E` في المسافة (`1.118`)، فكلاهما يدخل ضمن أقرب `3` جيران مع النقطة `D (Blue)`، فتفوز `Blue` بنتيجة `2` مقابل `1` ولا يحدث أي تعادل في التصويت.",
        details: [
          "تنص `Slide 19` صراحةً: «`The samples B and E are tied in distance, but both are included among the three nearest neighbors. This does not create a class-vote tie.`»",
          "لو كانت `k = 1` فقط، لحدث تعادل حقيقي بين `B (Red)` و `E (Blue)`؛ أما عند `k = 3` فالنتيجة محسومة لـ `Blue`."
        ],
        whyOthersWrong: "الاختيار (True — صح) خاطئ لأنه خلط بين تساوي المسافة وبين تعادل الأصوات وتجاهل الجار الثالث `D (Blue)`."
      }
    },
    {
      num: 30,
      type: "tf",
      questionEn: "True or False: Standardizing features with Z-score places them on comparable scales and guarantees that every feature becomes equally useful for classification.",
      options: {
        T: "True (صح)",
        F: "False (غلط)"
      },
      answer: "F",
      hintAr: {
        questionExplain: "العبارة بتقول إن توحيد الخصائص بـ `Z-score` بيحطها على مقاييس متقاربة وكمان بيضمن إن كل خاصية تبقى مفيدة بالتساوي في التصنيف.",
        conceptClue: "اقرأ النص الأخير في `Slide 20` كويس: لو عندك خاصية ملهاش أي علاقة بالفئة (مثلاً رقم هاتف العميل)، هل توحيد مقياسها هيخليها مفيدة في التصنيف؟",
        watchOut: "في عبارات صح وغلط المركبة من جزأين، تأكد من صحة الجزأين معاً (تقارب المقاييس + ضمان تساوي فائدة كل خاصية) ولا تكتفِ بصحة الجزء الأول!"
      },
      whyEn: "False — Slide 20 explicitly cautions: 'Standardization places features on comparable scales, although it does not guarantee that every feature becomes equally useful.'",
      explanationAr: {
        questionExplain: "السؤال بيختبر انتباهك للقيد المهم حول توحيد المقياس في `Slide 20`.",
        summary: "العبارة خاطئة (False — غلط): توحيد المقياس بـ `Z-score` يضع الخصائص على مقاييس متقاربة فعلاً، لكنه **لا يضمن** أن تصبح كل خاصية مفيدة بالتساوي للتصنيف.",
        details: [
          "توحيد المقياس يمنع خاصية ذات أرقام كبيرة (كالدخل) من طمس خاصية ذات أرقام صغيرة (كالعمر) داخل معادلة المسافة.",
          "لكنه لا يحوّل خاصية عشوائية أو غير ذات صلة إلى خاصية مميّزة؛ بل قد يمنح خاصية غير مهمة وزناً متساوياً مع الخصائص المهمة ما لم يتم اختيار الخصائص (`feature selection`)."
        ],
        whyOthersWrong: "الاختيار (True — صح) خاطئ لأن الجزء الثاني من العبارة يناقض تماماً التحذير الصريح في `Slide 20`."
      }
    },
    {
      num: 31,
      type: "tf",
      questionEn: "True or False: In Z-score standardization z = (x - μ) / σ, the mean μ and standard deviation σ should be computed from the training set.",
      options: {
        T: "True (صح)",
        F: "False (غلط)"
      },
      answer: "T",
      hintAr: {
        questionExplain: "العبارة بتقول إنه في قانون `Z-score` (`z = (x - μ) / σ`) لازم نحسب المتوسط `μ` والانحراف المعياري `σ` من مجموعة التدريب `training set`.",
        conceptClue: "افتكر المربعين الحُمر في `Slide 20` جنب تعريف `μ` و `σ`، وافتكر مبدأ منع تسرب معلومات الاختبار للتدريب!",
        watchOut: "اسأل نفسك: هل يجوز إدخال بيانات الاختبار عند حساب `μ` و `σ` للتوحيد، أم يجب الاقتصار على بيانات التدريب لمنع تسرب البيانات؟"
      },
      whyEn: "True — Slide 20 explicitly defines μ as the training-set mean and σ as the training-set standard deviation to prevent data leakage from test data.",
      explanationAr: {
        questionExplain: "السؤال بيختبر التزامك بالممارسة السليمة لحساب معاملات التوحيد `μ` و `σ` في `Slide 20`.",
        summary: "العبارة صحيحة (True — صح): تُحسب `μ` (متوسط مجموعة التدريب) و `σ` (الانحراف المعياري لمجموعة التدريب) من بيانات التدريب فقط، ثم تُستخدمان لتحويل كل من بيانات التدريب والاختبار.",
        details: [
          "في `Slide 20`: `μ: training-set mean` و `σ: training-set standard deviation`.",
          "إدخال بيانات الاختبار في حساب `μ` و `σ` يسبب تسرب بيانات (`data leakage`) ويعطي تقييماً مضللاً لأداء النموذج على البيانات غير المرئية."
        ],
        whyOthersWrong: "الاختيار (False — غلط) خاطئ لأن استخدام إحصاءات مجموعة التدريب هو ما تنص عليه `Slide 20` وما تقتضيه سلامة التجارب."
      }
    },
    {
      num: 32,
      type: "tf",
      questionEn: "True or False: Adding noisy or irrelevant features can degrade KNN performance because every feature contributes to distance calculations and distances become less informative in high-dimensional spaces.",
      options: {
        T: "True (صح)",
        F: "False (غلط)"
      },
      answer: "T",
      hintAr: {
        questionExplain: "العبارة بتقول إن إضافة خصائص فيها ضوضاء `noisy` أو غير ذات صلة `irrelevant` ممكن تضعف أداء `KNN` لأن كل خاصية بتدخل في حساب المسافة، وكمان المسافات بتفقد دلالتها في الأبعاد العالية.",
        conceptClue: "اربط بين قيود `KNN` في `Slide 21` والتمرين التالت في `Slide 25` («اشرح ليه `KNN` ممكن يؤدي بشكل سيئ عند إضافة خصائص غير ذات صلة»).",
        watchOut: "في `KNN` العادي، كل الخصائص بتأثر في المسافة بدون أوزان تلقائية تتجاهل الخصائص التافهة!"
      },
      whyEn: "True — Slide 21 lists sensitivity to noisy/irrelevant features and reduced informativeness of distances in high-dimensional spaces as core KNN limitations (also highlighted in the Slide 25 exercise).",
      explanationAr: {
        questionExplain: "السؤال بيختبر فهمك لتأثير الخصائص الصاخبة وغير ذات الصلة وارتفاع الأبعاد على `KNN` (`Slides 21 & 25`).",
        summary: "العبارة صحيحة (True — صح): تتأثر المسافة في `KNN` بكل خاصية مضافة، فتُشوِّش الخصائص الصاخبة أو غير ذات الصلة هوية الجيران الحقيقيين، كما تصبح المسافات أقل قدرة على التمييز في الفضاءات عالية الأبعاد.",
        details: [
          "الخصائص غير ذات الصلة تضيف فروقاً عشوائية داخل مجموع `(p_j - q_j)²`، مما قد يجعل عينتين متشابهتين فعلياً تبدوان بعيدتين والعكس.",
          "وهذا بالضبط ما يركز عليه التمرين الثالث في `Slide 25` والقيود المذكورة في `Slide 21`."
        ],
        whyOthersWrong: "الاختيار (False — غلط) خاطئ لأن `KNN` لا يملك آلية مدمجة لتصفير أوزان الخصائص غير المفيدة، ولذلك يتأثر بها بوضوح."
      }
    },
    {
      num: 33,
      type: "tf",
      questionEn: "True or False: Classification accuracy alone is always sufficient to evaluate a classifier's performance on any dataset.",
      options: {
        T: "True (صح)",
        F: "False (غلط)"
      },
      answer: "F",
      hintAr: {
        questionExplain: "العبارة بتدّعي إن مقياس الدقة `Accuracy` لوحده كافٍ دائماً لتقييم أداء أي مصنف على أي مجموعة بيانات.",
        conceptClue: "اقرأ أول سطر في `Slide 22` والخامس في `Slide 24`: هل الدقة وحدها تكفي؟ تخيّل بيانات فيها `99%` سليم و `1%` مصاب بمرض خطير ومصنف بيقول «سليم» دائماً — دقته `99%` رغم إنه فاشل تماماً!",
        watchOut: "فكّر دائماً عند وجود عبارات مطلقة مثل `alone` و `always sufficient`: هل توجد حالات (مثل البيانات غير المتوازنة) تفشل فيها `Accuracy` وحدها في كشف ضعف المصنف؟"
      },
      whyEn: "False — Slides 22 and 24 explicitly state that a classifier should NOT be evaluated using accuracy alone; Precision, Recall, and F1-score are also needed.",
      explanationAr: {
        questionExplain: "السؤال بيختبر القاعدة الجوهرية في تقييم المصنفات الواردة في `Slides 22 & 24`.",
        summary: "العبارة خاطئة (False — غلط): لا ينبغي تقييم المصنف باستخدام `Accuracy` وحدها؛ بل نحتاج أيضاً إلى `Precision` و `Recall` و `F1-score` خاصة عند عدم توازن الفئات أو اختلاف تكلفة الأخطاء.",
        details: [
          "نص `Slide 22`: «`A classifier should not be evaluated using accuracy alone.`»",
          "نص `Slide 24`: «`Evaluation requires more than accuracy alone.`»",
          "ففي البيانات غير المتوازنة قد تكون الدقة مرتفعة ظاهرياً بينما يفشل المصنف تماماً في اكتشاف الفئة الأقلية (فيكون الـ `Recall` والـ `F1` منخفضين جداً)."
        ],
        whyOthersWrong: "الاختيار (True — صح) خاطئ لأنه يناقض النص الصريح في `Slides 22 & 24` ويهمل عيوب الاعتماد على الدقة وحدها."
      }
    },
    {
      num: 34,
      type: "tf",
      questionEn: "True or False: The Iris dataset used in the Lecture 05 lab contains 150 samples evenly divided into 50 samples per class across 3 species, each described by 4 numerical features.",
      options: {
        T: "True (صح)",
        F: "False (غلط)"
      },
      answer: "T",
      hintAr: {
        questionExplain: "العبارة بتراجع المواصفات الأربعة لمجموعة بيانات `Iris` المستخدمة في معمل المحاضرة الخامسة (`Slide 23`): `150` عينة، `50` لكل فئة، `3` فصائل، و `4` خصائص عددية.",
        conceptClue: "تحقق من الحساب البسيط `3 × 50 = 150` وراجع قائمة الخصائص الأربع (`Sepal length`, `Sepal width`, `Petal length`, `Petal width`) والفئات الثلاث (`Iris setosa`, `Iris versicolor`, `Iris virginica`).",
        watchOut: "تأكد إن مفيش أي رقم مبدّل بين عدد الخصائص (`4`) وعدد الفئات (`3`)!"
      },
      whyEn: "True — Slide 23 lists exactly 150 samples, 4 numerical features, 3 classes (Iris setosa, Iris versicolor, Iris virginica), and 50 samples per class.",
      explanationAr: {
        questionExplain: "السؤال بيختبر حفظك الدقيق لمواصفات `Iris Dataset` في `Slide 23`.",
        summary: "العبارة صحيحة (True — صح): تحتوي مجموعة بيانات `Iris` على `150` عينة موزعة بالتساوي بواقع `50` عينة لكل فئة من الفئات الثلاث، ولكل عينة `4` خصائص عددية.",
        details: [
          "الخصائص الأربع العددية: `Sepal length`، `Sepal width`، `Petal length`، `Petal width`.",
          "الفئات المستهدفة الثلاث: `Iris setosa`، `Iris versicolor`، و `Iris virginica`."
        ],
        whyOthersWrong: "الاختيار (False — غلط) خاطئ لأن جميع الأرقام والمواصفات الواردة في العبارة مطابقة تماماً لـ `Slide 23`."
      }
    }
  ]
});
