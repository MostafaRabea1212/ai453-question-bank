// Pattern Recognition (HU103) — Lecture 05: Distance-Based Pattern Recognition: K-Nearest Neighbors
// Assoc. Prof. Mina S. Younan — Comprehensive Zero-Skip Question Bank (36 MCQ, 0 True/False + 6 Notebook Worked Examples)
window.registerLecture('pattern', {
  id: 5,
  number: 5,
  pdfId: 'pattern-lec-5',
  badgeAr: 'المحاضرة 5',
  headerLabelEn: 'Lecture 05',
  titleEn: 'Distance-Based Pattern Recognition: K-Nearest Neighbors',
  titleAr: 'التصنيف القائم على المسافة وخوارزمية أقرب الجيران (KNN)',
  subtitleAr: '36 سؤال MCQ شامل + 6 مسائل وأمثلة محلولة بالكشكول: مقاييس المسافة الستة، التصويت بالأغلبية، مثال الـ 6 عينات Q=(3, 2.5)، توحيد المقياس Z-score و Min-Max، مقاييس التقييم ومصفوفة الالتباس، وتمرين k=1,3,5',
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
      type: "mcq",
      questionEn: "Lecture 05 (Slide 6) warns: 'Proximity does not guarantee that two samples have the same class.' Why can two samples with a very small distance in feature space still belong to different classes?",
      options: {
        A: "Because Euclidean distance is always negative near class boundaries",
        B: "Because class regions may overlap, measurements or labels may contain noise, or the chosen features may not capture every distinguishing factor",
        C: "Because KNN intentionally assigns opposite classes to adjacent samples to prevent overfitting",
        D: "Because distance functions only measure similarity when k is equal to the total dataset size N"
      },
      answer: "B",
      hintAr: {
        questionExplain: "السؤال بيناقش التحذير المهم في آخر `Slide 6`: ليه ممكن نقطتين تكون المسافة بينهم صغيرة جداً في فضاء الخصائص ومع ذلك ينتموا لفئتين مختلفتين؟",
        conceptClue: "فكّر في طبيعة البيانات الحقيقية: هل الفئات دايماً منفصلة بوضوح تام، ولا ممكن تتداخل عند الحدود أو يكون فيها ضوضاء `noise` أو خصائص ناقصة؟",
        watchOut: "المسافة الإقليدية عمرها ما بتبقى سالبة (`d ≥ 0`)، وخوارزمية `KNN` عمرها ما بتعكس تصنيف الجيران عن قصد!"
      },
      whyEn: "Slide 6 stresses that proximity makes sharing a class more likely, not guaranteed—overlapping class boundaries, noisy observations, or incomplete features can place different-class samples very close together.",
      explanationAr: {
        questionExplain: "السؤال بيختبر فهمك للسبب العملي وراء تحذير `Slide 6` بأن القرب لا يضمن تطابق الفئة.",
        summary: "الاختيار الصحيح هو (B): قد تقع عينتان من فئتين مختلفتين على مسافة صغيرة جداً بسبب تداخل مناطق الفئات عند الحدود، أو وجود ضوضاء في القياسات أو التسميات، أو عدم كفاية الخصائص المختارة للفصل الكامل.",
        details: [
          "تنص `Slide 6` حرفياً: «`Important: Proximity does not guarantee that two samples have the same class.`»",
          "هذا هو السبب الذي يجعل الاعتماد على جار واحد فقط (`k = 1`) مخاطرة في البيانات المتداخلة أو الصاخبة، بينما استخدام عدة جيران (`k > 1`) وتصويت الأغلبية يقلل تأثير الحالات الشاذة."
        ],
        whyOthersWrong: "• الاختيار (A): خاطئ لأن المسافة الإقليدية دائماً غير سالبة (`d ≥ 0`).\n• الاختيار (C): خاطئ لأن `KNN` تصنف وفق الأغلبية القريبة ولا تتعمد تعيين فئات متضادة.\n• الاختيار (D): خاطئ لأن دالة المسافة مستقلّة عن قيمة `k` وتُحسب لكل زوج من متجهات الخصائص."
      }
    },
    {
      num: 24,
      type: "mcq",
      questionEn: "For sample A = (1, 1) and query Q = (3, 2.5) from Slides 16–17, what are the Manhattan (L_1), Euclidean (L_2), and Chebyshev (L_∞) distances respectively (Slide 8)?",
      options: {
        A: "Manhattan = 2.5, Euclidean = 3.5, Chebyshev = 1.5",
        B: "Manhattan = 2.0, Euclidean = 2.5, Chebyshev = 3.5",
        C: "Manhattan = 3.5, Euclidean = 6.25, Chebyshev = 1.5",
        D: "Manhattan = 3.5, Euclidean = 2.5, Chebyshev = 2.0"
      },
      answer: "D",
      hintAr: {
        questionExplain: "السؤال بيطلب حساب تلات مسافات من عائلة مينكوفسكي (`Slide 8`) بين `A = (1, 1)` و `Q = (3, 2.5)`: مانهاتن `L_1`، الإقليدية `L_2`، وتشيبيشيف `L_∞`.",
        conceptClue: "احسب الفرقين المطلقين أولاً: `|3 - 1|` و `|2.5 - 1|`. بعدين: مانهاتن = مجموع الفرقين، الإقليدية = الجذر التربيعي لمجموع المربعين، وتشيبيشيف = أكبر فرق مطلق بينهما!",
        watchOut: "افتكر العلاقة الهندسية الذهبية: دايماً `Chebyshev (L_∞) ≤ Euclidean (L_2) ≤ Manhattan (L_1)`، وما تنساش الجذر التربيعي في الإقليدية!"
      },
      whyEn: "With |Δx| = |3 - 1| = 2 and |Δy| = |2.5 - 1| = 1.5: Manhattan d_1 = 2 + 1.5 = 3.5, Euclidean d_2 = √(2² + 1.5²) = √6.25 = 2.5, and Chebyshev L_∞ = max(2, 1.5) = 2.0.",
      explanationAr: {
        questionExplain: "السؤال بيختبر تطبيقك العملي لقوانين مقاييس المسافة `L_1` و `L_2` و `L_∞` في `Slides 7–8` على نقطتي `A` و `Q`.",
        summary: "الاختيار الصحيح هو (D): مسافة مانهاتن `d_1 = 2 + 1.5 = 3.5`، والمسافة الإقليدية `d_2 = √(4 + 2.25) = 2.5`، ومسافة تشيبيشيف `L_∞ = max(2, 1.5) = 2.0`.",
        details: [
          "الفروق المطلقة للإحداثيات: `|p_1 - q_1| = |1 - 3| = 2` و `|p_2 - q_2| = |1 - 2.5| = 1.5`.",
          "`Manhattan (p = 1)`: `d_1(A, Q) = 2 + 1.5 = 3.5`.",
          "`Euclidean (p = 2)`: `d_2(A, Q) = √(2² + 1.5²) = √(4 + 2.25) = √6.25 = 2.5`.",
          "`Chebyshev (p → ∞)`: `d_∞(A, Q) = max(2, 1.5) = 2.0` (وتحقق المتباينة `2.0 ≤ 2.5 ≤ 3.5`)."
        ],
        whyOthersWrong: "• الاختيار (A): خاطئ لأنه بدّل بين مانهاتن والإقليدية وأخذ الأصغر `1.5` بدل الأكبر `2.0` في تشيبيشيف.\n• الاختيار (B): خاطئ لأنه عكس مانهاتن وتشيبيشيف.\n• الاختيار (C): خاطئ لأنه نسي أخذ الجذر التربيعي لـ `6.25` وأخذ `min` بدل `max` في تشيبيشيف."
      }
    },
    {
      num: 25,
      type: "mcq",
      questionEn: "Which distance measure from Slide 8 is specifically suited for comparing two binary feature vectors u = [1, 0, 1, 1, 0] and v = [1, 0, 0, 1, 1], and what is its exact value?",
      options: {
        A: "Hamming distance, equal to 2 (the vectors differ at positions 3 and 5)",
        B: "Chebyshev (L_∞) distance, equal to 2 (the sum of differing positions)",
        C: "Cosine distance, equal to 2 (the dot product of u and v)",
        D: "Minkowski distance with p = 2, which counts only matching positions and equals 3"
      },
      answer: "A",
      hintAr: {
        questionExplain: "السؤال بيسأل عن أنسب مقياس مسافة من `Slide 8` لمقارنة متجهين ثنائيين `u = [1, 0, 1, 1, 0]` و `v = [1, 0, 0, 1, 1]`، مع حساب قيمته بالضبط.",
        conceptClue: "قارن كل خانة قصاد اللي قصادها وعدّ في كام موضع اختلفوا، وافتكر اسم المقياس في `Slide 8` اللي بيعدّ المواضع المختلفة للقيم الثنائية أو الفئوية!",
        watchOut: "ما تخلطش بين `Hamming` (عدّ المواضع المختلفة) وبين `Chebyshev` (أكبر فرق مطلق `max |x_j - z_j|` اللي في القيم الثنائية عمره ما يعدي `1`)!"
      },
      whyEn: "Slide 8 defines Hamming distance as counting the positions at which corresponding categorical or binary values differ; u and v differ at indices 3 and 5, so Hamming distance = 2.",
      explanationAr: {
        questionExplain: "السؤال بيختبر اختيار وتطبيق مسافة `Hamming` على البيانات الثنائية وفق `Slide 8`.",
        summary: "الاختيار الصحيح هو (A): مسافة `Hamming` هي المقياس المخصص للبيانات الثنائية أو الفئوية، وبمقارنة `u = [1, 0, 1, 1, 0]` مع `v = [1, 0, 0, 1, 1]` نجد أنهما يختلفان في الموضعين `3` و `5` فقط، لذا `d_H(u, v) = 2`.",
        details: [
          "مقارنة الخانات الخمس: الخانة 1 (`1 = 1`)، الخانة 2 (`0 = 0`)، الخانة 3 (`1 ≠ 0` ← اختلاف)، الخانة 4 (`1 = 1`)، الخانة 5 (`0 ≠ 1` ← اختلاف).",
          "إجمالي المواضع المختلفة = `2`، بينما المواضع المتطابقة = `3`.",
          "تنص `Slide 8` على أن مسافة `Hamming` تعدّ المواضع التي تختلف فيها القيم الفئوية أو الثنائية المتناظرة."
        ],
        whyOthersWrong: "• الاختيار (B): خاطئ لأن `Chebyshev (L_∞)` يأخذ أقصى فرق مطلق `max |u_j - v_j| = 1` وليس مجموع المواضع المختلفة.\n• الاختيار (C): خاطئ لأن `Cosine distance = 1 - (u · v)/(||u|| ||v||)` ولا تساوي الضرب النقطي (`2`).\n• الاختيار (D): خاطئ لأن مسافة مينكوفسكي عند `p = 2` هي المسافة الإقليدية (`√2 ≈ 1.414`) ولا تعدّ المواضع المتطابقة."
      }
    },
    {
      num: 26,
      type: "mcq",
      questionEn: "In the Slide 9 visual KNN diagram, the inner dashed circle (K = 3) contains 1 Class A star and 2 Class B triangles, whereas the outer dashed circle (K = 7) contains 4 Class A stars and 3 Class B triangles. What does this illustrate about the parameter k (Slides 9–10)?",
      options: {
        A: "The predicted class never changes when k increases, because the closest neighbors always dominate",
        B: "Both K = 3 and K = 7 predict Class A because Class A has more samples globally",
        C: "Changing k can flip the predicted class (here from Class B at K = 3 to Class A at K = 7), confirming that k controls local vs. broader neighborhood smoothing and must be chosen via validation",
        D: "K = 3 underfits because it uses too many points, while K = 7 overfits local noise"
      },
      answer: "C",
      hintAr: {
        questionExplain: "السؤال بيشير للرسمة الموضحة في `Slide 9` (دائرتين متداخلتين لـ `K = 3` و `K = 7`) ويربطها بدور المعامل `k` في `Slide 10` و `Slide 24`.",
        conceptClue: "احسب أغلبية الأصوات جوه دايرة `K = 3` (`1 Class A` ضد `2 Class B`) وجوه دايرة `K = 7` (`4 Class A` ضد `3 Class B`) — هل التوقع فضل ثابت ولا اتقلب؟",
        watchOut: "تذكر القاعدة في `Slide 10`: `Small k` أقرب للـ `overfit` وحدود غير منتظمة، و `Large k` أقرب للـ `smoothing / underfit` — ما تعكسهمش!"
      },
      whyEn: "At K = 3, Class B wins 2–1, whereas expanding to K = 7 flips the majority vote to Class A (4–3); this demonstrates Slides 10 & 24's principle that k directly affects the decision and must be tuned via validation.",
      explanationAr: {
        questionExplain: "السؤال بيختبر استنتاجك من رسمة الدوائر المتداخلة في `Slide 9` وربطها بأثر المعامل `k` في `Slides 10 & 24`.",
        summary: "الاختيار الصحيح هو (C): عند `K = 3` تفوز `Class B` (`2` مقابل `1`)، وعند التوسع إلى `K = 7` ينعكس القرار لصالح `Class A` (`4` مقابل `3`)؛ مما يثبت أن قيمة `k` تؤثر مباشرة في قرار التصنيف ويجب اختيارها عبر التحقق `validation`.",
        details: [
          "الدائرة الداخلية (`K = 3`) تلتقط الجوار المحلي الضيق جداً (`2 Class B, 1 Class A` ← `Class B`).",
          "الدائرة الخارجية (`K = 7`) تشمل جواراً أوسع (`4 Class A, 3 Class B` ← `Class A`).",
          "لذلك تلخص `Slide 24`: «`The value of K affects the classification decision`»، وتؤكد `Slide 10` أن اختيار `k` يتم عبر التحقق المناسب `appropriate validation`."
        ],
        whyOthersWrong: "• الاختيار (A): خاطئ لأن النتيجة انقلبت فعلياً من `Class B` إلى `Class A` بمجرد تغيير `k`.\n• الاختيار (B): خاطئ لأن أغلبية `K = 3` هي `Class B` (`2` مقابل `1`) وليست `Class A`.\n• الاختيار (D): خاطئ لأنه عكس بين `overfit` (المرتبط بـ `k` الصغير) و `underfit` (المرتبط بـ `k` الكبير جداً)."
      }
    },
    {
      num: 27,
      type: "mcq",
      questionEn: "How does KNN divide its computational work between the Training Phase and the Prediction Phase as a lazy learner (Slides 11 & 21)?",
      options: {
        A: "Training phase iteratively optimizes decision-boundary weights; prediction phase only evaluates a single dot product",
        B: "Training phase simply stores the labeled examples and prepares required preprocessing (no iterative model fitting); prediction phase calculates distances to stored samples, finds the k nearest neighbors, and determines the predicted class",
        C: "Training phase discards all training points after computing class means; prediction phase compares only against k random prototypes",
        D: "Both training and prediction phases take O(1) constant time regardless of dataset size"
      },
      answer: "B",
      hintAr: {
        questionExplain: "السؤال بيسأل عن توزيع الشغل بين مرحلة التدريب `Training phase` ومرحلة التوقع `Prediction phase` في خوارزمية `KNN` بوصفها تعلماً كسولاً `lazy learning` (`Slides 11 & 21`).",
        conceptClue: "راجع السطرين الصريحين في `Slide 11`: في التدريب بنخزّن ونجهّز إيه؟ وفي التوقع بنعمل التلات خطوات إيه؟",
        watchOut: "النموذج اللي بيدرّب أوزان بالتكرار ويحسب `dot product` سريع في التوقع ده نموذج بارامتري متحمّس (`eager`) مش `KNN`!"
      },
      whyEn: "Slide 11 states that the training phase stores labeled examples and prepares preprocessing (no conventional iterative fitting per Slide 21), while the prediction phase computes distances, finds neighbors, and determines the predicted class.",
      explanationAr: {
        questionExplain: "السؤال بيختبر فهمك الدقيق لتقسيم العمل بين التدريب والتوقع في `KNN` (`Slides 11 & 21`).",
        summary: "الاختيار الصحيح هو (B): في مرحلة التدريب يكتفي `KNN` بتخزين الأمثلة المُعلَّمة وتجهيز المعالجة المسبقة (دون ملاءمة تكرارية لنموذج)، بينما في مرحلة التوقع يحسب المسافات، ويجد أقرب `k` جيران، ويحدد الفئة المتوقعة.",
        details: [
          "نص `Slide 11` لمرحلة التدريب: «`Store the labeled examples and prepare any required preprocessing.`»",
          "نص `Slide 11` لمرحلة التوقع: «`Calculate distances, find neighbors, and determine the predicted class.`»",
          "تؤكد `Slide 21` أنه لا توجد مرحلة ملاءمة تكرارية تقليدية (`No conventional iterative model-fitting stage is required`)، لكن المقابل هو ارتفاع تكلفة الذاكرة وزمن التوقع مع كبر حجم البيانات."
        ],
        whyOthersWrong: "• الاختيار (A): خاطئ لأنه يصف النماذج البارامترية المتحمّسة مثل الانحدار اللوجستي أو الشبكات العصبية.\n• الاختيار (C): خاطئ لأن `KNN` يحتفظ بكل نقاط التدريب (`Memory-based`) ولا يحذفها (استبدالها بمراكز الفئات هو `Nearest Centroid` وليس `KNN`).\n• الاختيار (D): خاطئ لأن زمن التوقع يزداد مع عدد عينات التدريب `N` وليس ثابتاً `O(1)`."
      }
    },
    {
      num: 28,
      type: "mcq",
      questionEn: "Suppose you want to (1) give closer neighbors stronger influence than farther ones within k-NN, and (2) compress a large training set into fewer adapted prototypes to save memory. Which two distance-based family methods from Slide 13 match these two goals?",
      options: {
        A: "(1) Nearest Centroid / Prototype; (2) Standard unweighted k-NN",
        B: "(1) Metric Learning; (2) Nearest Centroid / Prototype",
        C: "(1) Learning Vector Quantization (LVQ); (2) Metric Learning",
        D: "(1) Distance-Weighted Classifiers (soft voting by inverse distance); (2) Learning Vector Quantization / LVQ (prototype adaptation for supervised compression)"
      },
      answer: "D",
      hintAr: {
        questionExplain: "السؤال بيختبر تطبيق جدول عائلة الخوارزميات القائمة على المسافة (`Slide 13`) على موقفين عمليين: (1) إعطاء وزن أكبر للجار الأقرب جوه التصويت، (2) ضغط بيانات التدريب في نماذج أولية مُكيَّفة لتوفير الذاكرة.",
        conceptClue: "طابق كل هدف مع العمود الأوسط والأيمن في `Slide 13`: مين بيعمل `Soft voting by inverse distance` (امتداد لـ `k-NN`)؟ ومين بيعمل `Prototype adaptation / Supervised compression`؟",
        watchOut: "تأكد من ترتيب الهدفين `(1)` ثم `(2)` عشان ما تختارش اختيار عكسهم!"
      },
      whyEn: "Slide 13 identifies Distance-Weighted Classifiers as an extension of k-NN using soft voting by inverse distance (giving closer neighbors higher weight) and LVQ as supervised compression via prototype adaptation.",
      explanationAr: {
        questionExplain: "السؤال بيختبر قدرتك على اختيار الخوارزمية المناسبة من عائلة الطرق القائمة على المسافة (`Slide 13`).",
        summary: "الاختيار الصحيح هو (D): لإعطاء الجيران الأقرب تأثيراً أكبر نستخدم `Distance-Weighted Classifiers` (تصويت ناعم بمعكوس المسافة)، ولضغط البيانات في نماذج أولية متكيفة نستخدم `Learning Vector Quantization (LVQ)`.",
        details: [
          "`Distance-Weighted Classifiers` (`Extension of k-NN`): تمنح كل جار وزناً يتناسب عكسياً مع مسافته (مثل `w_i = 1 / d_i`)، فلا يتساوى صوت الجار القريب جداً مع الجار الأبعد.",
          "`Learning Vector Quantization (LVQ)` (`Supervised compression`): تحل مشكلة الذاكرة في `KNN` بتلخيص البيانات في عدد أصغر من النماذج الأولية `prototypes` التي تتكيف أثناء التدريب.",
          "أما `Nearest Centroid` فهي خط أساس بسيط بقرار خطي، و `Metric Learning` موضوع متقدم يتعلم دالة المسافة نفسها."
        ],
        whyOthersWrong: "• الاختيار (A): خاطئ لأن `Nearest Centroid` لا تطبق تصويتاً موزوناً بالمسافة و `k-NN` العادي لا يضغط البيانات.\n• الاختيار (B): خاطئ لأن `Metric Learning` تتعلم المسافة نفسها و `Nearest Centroid` لا تتكيف كـ `LVQ`.\n• الاختيار (C): خاطئ لأنه عكس الدورين ووضع `Metric Learning` بدل `Distance-Weighted Classifiers`."
      }
    },
    {
      num: 29,
      type: "mcq",
      questionEn: "In the six-sample example for Q = (3, 2.5) (Slides 16–19), samples B (Red) and E (Blue) are tied at the exact same Euclidean distance √1.25 ≈ 1.118. Which statement accurately distinguishes a distance tie from a class-vote tie?",
      options: {
        A: "At k = 3, including both B and E alongside D (1.500, Blue) avoids any class-vote tie (Blue wins 2–1); however, at k = 1, the distance tie between B (Red) and E (Blue) directly creates a class-vote tie requiring a tie-breaking rule",
        B: "Any distance tie between two samples always forces an unresolvable class-vote tie for every odd value of k",
        C: "At k = 1, there is no tie because B appears earlier alphabetically than E, whereas at k = 3 a 2–2 class-vote tie occurs",
        D: "Distance ties only happen when using Manhattan distance and can never occur with Euclidean distance"
      },
      answer: "A",
      hintAr: {
        questionExplain: "السؤال بيقارن بدقة بين «التعادل في المسافة `distance tie`» و«التعادل في أصوات الفئات `class-vote tie`» على نفس النقطتين المتعادلتين `B (Red)` و `E (Blue)` عند `k = 3` مقابل `k = 1` (`Slides 14, 19, 25`).",
        conceptClue: "اسأل نفسك: لما `k = 3`، هل الاتنين (`B` و `E`) دخلوا سوا ومعاهم `D` فبقينا `2 Blue` ضد `1 Red`؟ طيب ولما `k = 1`، تقدر تختار واحدة بس منهم من غير قاعدة كسر تعادل؟",
        watchOut: "اختيار `B` لمجرد الترتيب الأبجدي هو نفسه نوع من قواعد كسر التعادل، مش معناه إن مفيش تعادل في المسافة!"
      },
      whyEn: "Slide 19 notes that at k = 3, both B and E fit inside the 3 nearest neighbors with D (Blue), creating no class-vote tie (2 Blue vs. 1 Red); at k = 1 (Slide 25), selecting 1 neighbor among two equidistant opposite-class points requires a tie-breaking rule (Slide 14).",
      explanationAr: {
        questionExplain: "السؤال بيختبر فهمك العميق للفرق بين تعادل المسافة وتعادل الأصوات كما ظهر في `Slides 14, 19 & 25`.",
        summary: "الاختيار الصحيح هو (A): عند `k = 3` يدخل كل من `B (Red)` و `E (Blue)` مع `D (Blue)` فلا يحدث تعادل في الأصوات (`2 Blue` مقابل `1 Red`)؛ أما عند `k = 1` فتساوي مسافتي `B` و `E` (`1.118`) يسبب تعادلاً حقيقياً بين فئتين مختلفتين يتطلب قاعدة كسر تعادل `tie-breaking rule`.",
        details: [
          "القاعدة العامة: تساوي مسافة نقطتين لا يسبب تعادل تصويت إلا إذا وقع عند الحد الفاصل للجار رقم `k` أو أدى لتساوي مجموع الأصوات بين الفئات.",
          "عند `k = 3`: النقطتان تحتلان المركزين 1 و 2 معاً والجار 3 هو `D (Blue)`، فتفوز `Blue` بوضوح.",
          "عند `k = 1`: نحتاج اختيار جار واحد فقط من بين نقطتين على مسافة متطابقة (`√1.25`) وبفئتين مختلفتين، لذا لا بد من قاعدة كسر تعادل كما توضح `Slide 14`."
        ],
        whyOthersWrong: "• الاختيار (B): خاطئ لأن `k = 3` و `k = 5` كلاهما فرديان ولا يحدث فيهما تعادل أصوات رغم تساوي `B` و `E`.\n• الاختيار (C): خاطئ لأن `k = 1` به تعادل فعلي في المسافة يستدعي كسر تعادل، بينما مجموع الأصوات عند `k = 3` هو `3` فلا يمكن حدوث تعادل `2–2`.\n• الاختيار (D): خاطئ لأن المثال نفسه (`Slide 19`) أثبت حدوث تعادل مسافة دقيق باستخدام المسافة الإقليدية (`√1.25`)."
      }
    },
    {
      num: 30,
      type: "mcq",
      questionEn: "Which statement accurately captures both the benefit AND the limitation of Z-score standardization emphasized on Slide 20?",
      options: {
        A: "Standardization automatically deletes irrelevant features and guarantees 100% accuracy on KNN",
        B: "Standardization makes Euclidean distance scale-sensitive and prevents combining features with different units",
        C: "Standardization places features with vastly different ranges (e.g., Age 18–80 vs. Income 5,000–500,000) on comparable scales so one does not dominate Euclidean distance, but it does NOT guarantee that every feature becomes equally useful",
        D: "Standardization forces every feature strictly into the [0, 1] interval and ensures equal predictive importance across all features"
      },
      answer: "C",
      hintAr: {
        questionExplain: "السؤال بيجمع بين الفائدة الحقيقية لعملية توحيد المقياس `Z-score standardization` وبين القيد اللي نبّه عليه الدكتور صراحةً في نص `Slide 20`.",
        conceptClue: "تذكّر إن توحيد المقياس بيعالج مشكلة اختلاف الوحدات والأرقام الكبيرة (`Age` مقابل `Annual income`)، لكن هل ده معناه إن أي خاصية غير مفيدة هتتحول فجأة لخاصية مفيدة بالتساوي؟",
        watchOut: "خد بالك من الفرق بين `Min-Max Normalization` (اللي بتحصر القيم في `[0, 1]`) وبين `Z-score Standardization` (متوسط `0` وانحراف معياري `1`)!"
      },
      whyEn: "Slide 20 states that standardization places features on comparable scales so large-scale features do not dominate Euclidean distance, while explicitly noting that it does not guarantee every feature becomes equally useful.",
      explanationAr: {
        questionExplain: "السؤال بيختبر فهمك المتوازن لما تفعله `Z-score standardization` وما لا تفعله (`Slide 20`).",
        summary: "الاختيار الصحيح هو (C): توحيد المقياس بـ `Z-score` يضع الخصائص مختلفة النطاق (كالعمر `18–80` والدخل `5,000–500,000`) على مقاييس متقاربة لمنع سيطرة الخاصية الأكبر على المسافة الإقليدية، لكنه **لا يضمن** أن تصبح كل خاصية مفيدة بالتساوي للتصنيف.",
        details: [
          "بدون توحيد المقياس، مربع فرق الدخل يطغى بالكامل على مربع فرق العمر داخل المسافة الإقليدية.",
          "بعد `Z-score`: تصبح كل خاصية بمتوسط `0` وانحراف معياري `1` على بيانات التدريب، لكن الخاصية العشوائية أو غير ذات الصلة تظل عديمة الفائدة وقد تضر بالدقة."
        ],
        whyOthersWrong: "• الاختيار (A): خاطئ لأن توحيد المقياس لا يحذف الخصائص غير ذات الصلة ولا يضمن دقة `100%`.\n• الاختيار (B): خاطئ لأنه عكس وظيفة التوحيد؛ فهو يعالج حساسية المسافة الإقليدية لاختلاف المقاييس.\n• الاختيار (D): خاطئ لأن حصر القيم في `[0, 1]` يخص `Min-Max normalization` وليس `Z-score`، كما أنه لا يضمن تساوي الأهمية التنبؤية."
      }
    },
    {
      num: 31,
      type: "mcq",
      questionEn: "In Z-score standardization z = (x - μ) / σ (Slide 20), where must μ and σ be computed from, and what is the standardized value of a test sample with Age x = 55 if the training set has μ = 40 and σ = 10?",
      options: {
        A: "Computed from the test set only; z = +1.50",
        B: "Computed from the combined training + test sets; z = -1.50",
        C: "Computed from the training set only; z = +0.15",
        D: "Computed from the training set only (preventing data leakage); z = (55 - 40) / 10 = +1.50"
      },
      answer: "D",
      hintAr: {
        questionExplain: "السؤال فيه جزأين من `Slide 20`: (1) منين بنحسب المتوسط `μ` والانحراف المعياري `σ`؟ و(2) طبّق القانون `z = (x - μ) / σ` على `x = 55` مع `μ = 40` و `σ = 10`.",
        conceptClue: "افتكر المربعين الحُمر في `Slide 20` (`training-set mean` و `training-set standard deviation`) عشان ما يحصلش تسرب بيانات `data leakage`، واحسب `(55 - 40) / 10`!",
        watchOut: "راقب الإشارة والفاصلة العشرية كويس: `55` أكبر من المتوسط `40` يبقى الـ `z` موجب، و `15 / 10` مش `0.15`!"
      },
      whyEn: "Slide 20 specifies that μ and σ are the training-set mean and standard deviation (avoiding data leakage from test data), and z = (55 - 40) / 10 = 15 / 10 = +1.50.",
      explanationAr: {
        questionExplain: "السؤال بيختبر القاعدة المنهجية لحساب `μ` و `σ` والتطبيق العددي المباشر لقانون `Z-score` في `Slide 20`.",
        summary: "الاختيار الصحيح هو (D): تُحسب `μ` و `σ` من **مجموعة التدريب فقط** (`training-set mean` و `training-set standard deviation`) لمنع تسرب البيانات، وبتعويض القيم نجد `z = (55 - 40) / 10 = +1.50`.",
        details: [
          "في `Slide 20` وضع الدكتور مربعاً أحمر حول `mean` و `standard deviation` مسبوقين بـ `training-set` للتأكيد على عدم استخدام بيانات الاختبار في حسابهما.",
          "التعويض العددي: `z = (x - μ) / σ = (55 - 40) / 10 = 15 / 10 = +1.50`، ما يعني أن القيمة `55` تقع أعلى من متوسط التدريب بمقدار `1.5` انحراف معياري."
        ],
        whyOthersWrong: "• الاختيار (A): خاطئ لأن حساب `μ` و `σ` من مجموعة الاختبار غير صحيح ويعكس المنهجية السليمة.\n• الاختيار (B): خاطئ لأن دمج بيانات الاختبار يسبب `data leakage`، كما أن الإشارة السالبة `-1.50` ناتجة عن طرح `40 - 55` بالخطأ.\n• الاختيار (C): خاطئ حسابياً لأن `15 / 10 = 1.50` وليس `0.15`."
      }
    },
    {
      num: 32,
      type: "mcq",
      questionEn: "Addressing the third end-of-lecture exercise (Slide 25) and KNN limitations (Slide 21), why does KNN often perform poorly when many irrelevant or noisy features are added to a dataset?",
      options: {
        A: "Because KNN automatically assigns infinite weight to relevant features and ignores irrelevant ones",
        B: "Because standard distance functions sum differences across ALL features equally, so irrelevant or noisy features add random squared terms that distort true neighbor rankings and make distances less informative in high-dimensional spaces",
        C: "Because adding features causes KNN's training time to grow exponentially while prediction time drops to zero",
        D: "Because Euclidean distance is mathematically undefined when the number of features n exceeds 4"
      },
      answer: "B",
      hintAr: {
        questionExplain: "السؤال بيجاوب على التمرين الثالث في `Slide 25` («اشرح ليه `KNN` ممكن يؤدي بشكل سيئ عند إضافة خصائص غير ذات صلة») وقيود `Slide 21`.",
        conceptClue: "بص لمعادلة المسافة الإقليدية `√(Σ_{j=1}^n (p_j - q_j)²)`: هل المعادلة بتعرف تفرّق بين الخاصية المهمة والخاصية العشوائية، ولا بتجمع فروق كل الخصائص بالتساوي فتشوّش على الجيران الحقيقيين؟",
        watchOut: "المسافة الإقليدية معرَّفة رياضياً لأي بُعد `n` (`Slide 7`)، لكن المشكلة إنها بتفقد قدرتها التمييزية مع زيادة الأبعاد والخصائص التافهة!"
      },
      whyEn: "Every feature contributes equally to standard Euclidean distance; irrelevant or noisy features inject random (p_j - q_j)² noise that scrambles neighbor rankings, and distances become less informative in high-dimensional spaces (Slides 21 & 25).",
      explanationAr: {
        questionExplain: "السؤال بيختبر فهمك لتأثير الخصائص غير ذات الصلة ولعنة الأبعاد على `KNN` (`Slides 21 & 25`).",
        summary: "الاختيار الصحيح هو (B): دالة المسافة التقليدية تجمع الفروق عبر **جميع** الخصائص بالتساوي؛ لذا تضيف الخصائص الصاخبة أو غير ذات الصلة حدوداً عشوائية `(p_j - q_j)²` تُشوِّش ترتيب الجيران، وتصبح المسافات أقل إفادة في الفضاءات عالية الأبعاد.",
        details: [
          "بما أن `KNN` غير بارامتري ولا يتعلم أوزاناً للخصائص أثناء التدريب، فإنه لا يستطيع تصفير أثر خاصية عشوائية تلقائياً.",
          "يمكن لخاصية غير ذات صلة أن تجعل عينتين من نفس الفئة تبدوان بعيدتين، وعينتين من فئتين مختلفتين تبدوان قريبتين.",
          "وللتخفيف من ذلك نستخدم اختيار الخصائص (`feature selection`) أو تقليل الأبعاد (`dimensionality reduction`) أو `Metric Learning` (`Slide 13`)."
        ],
        whyOthersWrong: "• الاختيار (A): خاطئ لأن `KNN` العادي لا يملك آلية مدمجة لتجاهل الخصائص غير ذات الصلة.\n• الاختيار (C): خاطئ لأن `KNN` لا يملك مرحلة تدريب أسية، بل تزداد تكلفة التوقع والتخزين مع زيادة الأبعاد.\n• الاختيار (D): خاطئ لأن المسافة الإقليدية معرّفة رياضياً لأي عدد أبعاد `n` (`Slide 7`)."
      }
    },
    {
      num: 33,
      type: "mcq",
      questionEn: "Why should a classifier NOT be evaluated using accuracy alone (Slides 22 & 24), and for a class with TP = 30, FP = 10, FN = 20, TN = 40, what are Accuracy, Precision, Recall, and F1-score?",
      options: {
        A: "Accuracy can hide poor minority-class or error-specific performance (e.g., on imbalanced data); Accuracy = 70.0%, Precision = 0.750, Recall = 0.600, and F1 ≈ 0.667",
        B: "Accuracy is always lower than Precision; Accuracy = 70.0%, Precision = 0.600, Recall = 0.750, and F1 = 0.675",
        C: "Accuracy cannot be computed when TN > 0; Accuracy = 30.0%, Precision = 0.750, Recall = 0.600, and F1 = 0.450",
        D: "Accuracy ignores TP completely; Accuracy = 80.0%, Precision = 0.800, Recall = 0.600, and F1 ≈ 0.686"
      },
      answer: "A",
      hintAr: {
        questionExplain: "السؤال بيختبر حاجتين من `Slides 22 & 24`: (1) ليه `Accuracy` لوحدها مش كافية لتقييم المصنف؟ و(2) احسب بدقة `Accuracy, Precision, Recall, F1` عند `TP = 30, FP = 10, FN = 20, TN = 40`.",
        conceptClue: "المجموع الكلي `= 30 + 10 + 20 + 40 = 100`. احسب `Accuracy = (TP + TN) / Total`، `Precision = TP / (TP + FP)`، `Recall = TP / (TP + FN)`، وبعدين `F1 = 2 × (P × R) / (P + R)`!",
        watchOut: "فخين كلاسيكيين في الاختيارات: تبديل مقامي `Precision` و `Recall` (`FP` ضد `FN`)، واستخدام المتوسط الحسابي `(P + R)/2 = 0.675` بدل المتوسط التوافقي `F1`!"
      },
      whyEn: "Accuracy alone can mislead on imbalanced classes or unequal error costs; here Total = 100, Accuracy = (30+40)/100 = 70.0%, Precision = 30/40 = 0.750, Recall = 30/50 = 0.600, and F1 = 2(0.75×0.60)/(0.75+0.60) = 0.90/1.35 ≈ 0.667.",
      explanationAr: {
        questionExplain: "السؤال بيختبر سبب عدم كفاية الدقة وحدها والتطبيق الرقمي الكامل لقوانين التقييم في `Slide 22`.",
        summary: "الاختيار الصحيح هو (A): الدقة وحدها قد تخفي ضعف الأداء على الفئات الأقلية أو ارتفاع نوع معين من الأخطاء؛ وبالحساب نجد `Accuracy = 70.0%`، `Precision = 0.750`، `Recall = 0.600`، و `F1 ≈ 0.667`.",
        details: [
          "`Total = TP + FP + FN + TN = 30 + 10 + 20 + 40 = 100`.",
          "`Accuracy = (TP + TN) / Total = (30 + 40) / 100 = 70%`.",
          "`Precision = TP / (TP + FP) = 30 / (30 + 10) = 30 / 40 = 0.750`.",
          "`Recall = TP / (TP + FN) = 30 / (30 + 20) = 30 / 50 = 0.600`.",
          "`F1 = 2 × (0.75 × 0.60) / (0.75 + 0.60) = 0.90 / 1.35 = 2/3 ≈ 0.667` (أقل من المتوسط الحسابي `0.675` لأن المتوسط التوافقي يميل نحو القيمة الأصغر)."
        ],
        whyOthersWrong: "• الاختيار (B): خاطئ لأنه عكس `Precision` و `Recall` وحسب المتوسط الحسابي `0.675` بدل التوافقي `F1`.\n• الاختيار (C): خاطئ لأن `Accuracy` تشمل `TP + TN` معاً (`70%` لا `30%`) وضرب `P × R = 0.45` ليس `F1`.\n• الاختيار (D): خاطئ لأن `Accuracy` تشمل `TP` وقيمتها `70%` وليست `80%`."
      }
    },
    {
      num: 34,
      type: "mcq",
      questionEn: "Which option accurately combines the Iris petal examples from Slide 5, the Iris dataset specifications from Slide 23, and the Scikit-learn lab exercise from Slide 25?",
      options: {
        A: "(1.4, 0.2) → Virginica, (5.8, 2.0) → Setosa; 100 samples across 4 classes; run KNN only at k = 1",
        B: "(1.4, 0.2) → Versicolor, (4.5, 1.5) → Setosa; 150 samples with 3 numerical features; compare only runtime",
        C: "(1.4, 0.2) → Setosa, (4.5, 1.5) → Virginica; 150 samples with 50 features per class; evaluate using Manhattan distance only",
        D: "(1.4, 0.2) → Setosa, (4.5, 1.5) → Versicolor, (5.8, 2.0) → Virginica; 150 samples, 4 numerical features, 3 balanced classes (50 per class); run the Iris notebook with k = 3, 5, 7 comparing accuracy and F1-score"
      },
      answer: "D",
      hintAr: {
        questionExplain: "السؤال بيربط تفاصيل مثال ومعمل `Iris` في التلات سلايدز (`Slides 5, 23, 25`): قيم `(Petal length, Petal width)` للفصائل التلاتة، مواصفات الـ `dataset`، وتمرين المعمل بـ `k = 3, 5, 7`.",
        conceptClue: "افتكر إن زهرة `Setosa` لها أصغر بتلات (`1.4, 0.2`)، وبعدها `Versicolor` متوسطة (`4.5, 1.5`)، وأكبرهم `Virginica` (`5.8, 2.0`)، وفي المعمل بنقارن إيه عند `k = 3, 5, 7`؟",
        watchOut: "راجع الأرقام كويس: `150` عينة، `4` خصائص عددية، `3` فئات متوازنة (`50` لكل فئة) — ما تخلطش بين عدد العينات لكل فئة (`50`) وعدد الخصائص (`4`)!"
      },
      whyEn: "Slide 5 lists (1.4, 0.2) Setosa, (4.5, 1.5) Versicolor, and (5.8, 2.0) Virginica; Slide 23 gives 150 samples, 4 numerical features, 3 classes (50 each); Slide 25 asks to run the Iris notebook with k = 3, 5, and 7 and compare accuracy and F1-score.",
      explanationAr: {
        questionExplain: "السؤال بيختبر ربطك المتكامل لكل ما ورد حول مجموعة بيانات `Iris` عبر `Slides 5, 23 & 25`.",
        summary: "الاختيار الصحيح هو (D): قيم البتلة في `Slide 5` هي `(1.4, 0.2) → Setosa` و `(4.5, 1.5) → Versicolor` و `(5.8, 2.0) → Virginica`، وتتكون `Iris` من `150` عينة و `4` خصائص عددية و `3` فئات متوازنة (`50` لكل فئة)، ويطلب تمرين `Slide 25` تشغيل الدفتر عند `k = 3, 5, 7` ومقارنة `accuracy` و `F1-score`.",
        details: [
          "الخصائص الأربع العددية (`Slide 23`): `Sepal length`, `Sepal width`, `Petal length`, `Petal width`.",
          "الفئات الثلاث (`50` عينة لكل فئة): `Iris setosa`, `Iris versicolor`, `Iris virginica`.",
          "التمرين الثاني (`Slide 25`): «`Run the Iris notebook with k=3, k=5, and k=7. Compare accuracy and F1-score.`»"
        ],
        whyOthersWrong: "• الاختيار (A): خاطئ لأنه عكس `Setosa` و `Virginica` وذكر `100` عينة و `4` فئات.\n• الاختيار (B): خاطئ لأنه بدّل `Setosa` و `Versicolor` وذكر `3` خصائص بدل `4`.\n• الاختيار (C): خاطئ لأنه بدّل `Versicolor` و `Virginica` وقال `50` خاصية لكل فئة بدل `50` عينة لكل فئة."
      }
    },
    {
      num: 35,
      type: "mcq",
      questionEn: "Completing the remaining distances in the Slide 19 table for query Q = (3, 2.5) against C = (4, 4) [Red], E = (4, 2) [Blue], and F = (5, 3) [Blue], what are d(Q, C), d(Q, E), and d(Q, F)?",
      options: {
        A: "d(Q, C) = 3.250, d(Q, E) = 1.250, d(Q, F) = 4.250",
        B: "d(Q, C) = √3.25 ≈ 1.803, d(Q, E) = √1.25 ≈ 1.118, d(Q, F) = √4.25 ≈ 2.062",
        C: "d(Q, C) = 2.500, d(Q, E) = 1.500, d(Q, F) = 2.500",
        D: "d(Q, C) ≈ 1.118, d(Q, E) ≈ 1.803, d(Q, F) ≈ 2.500"
      },
      answer: "B",
      hintAr: {
        questionExplain: "السؤال بيختبر حساب التلات مسافات الباقية في جدول `Slide 19` اللي السلايد قال عنها «`The same calculation is repeated for the remaining samples`»: النقاط `C = (4, 4)` و `E = (4, 2)` و `F = (5, 3)` من `Q = (3, 2.5)`.",
        conceptClue: "احسب لكل نقطة مجموع مربعي الفرقين `(3 - x)² + (2.5 - y)²`: هتلاقي `C → 1 + 2.25`، `E → 1 + 0.25`، `F → 4 + 0.25` — ثم خد الجذر التربيعي لكل واحدة!",
        watchOut: "تذكّر خطوتين أساسيتين: لا تترك الرقم بدون جذر تربيعي (`3.25` مش `1.803`)، ولا تجمع الفروق المطلقة بدون تربيع (دي مانهاتن مش الإقليدية)!"
      },
      whyEn: "d(Q, C) = √((3-4)² + (2.5-4)²) = √(1 + 2.25) = √3.25 ≈ 1.803; d(Q, E) = √((3-4)² + (2.5-2)²) = √(1 + 0.25) = √1.25 ≈ 1.118; d(Q, F) = √((3-5)² + (2.5-3)²) = √(4 + 0.25) = √4.25 ≈ 2.062.",
      explanationAr: {
        questionExplain: "السؤال بيختبر حسابك اليدوي لبقية صفوف جدول المسافات في `Slide 19` (`C, E, F`).",
        summary: "الاختيار الصحيح هو (B): المسافات الإقليدية الدقيقة هي `d(Q, C) = √3.25 ≈ 1.803`، و `d(Q, E) = √1.25 ≈ 1.118`، و `d(Q, F) = √4.25 ≈ 2.062`.",
        details: [
          "للنقطة `C = (4, 4)`: `d(Q, C) = √((3 - 4)² + (2.5 - 4)²) = √((-1)² + (-1.5)²) = √(1 + 2.25) = √3.25 ≈ 1.803`.",
          "للنقطة `E = (4, 2)`: `d(Q, E) = √((3 - 4)² + (2.5 - 2)²) = √((-1)² + (0.5)²) = √(1 + 0.25) = √1.25 ≈ 1.118` (مساوية تماماً لمسافة `B`).",
          "للنقطة `F = (5, 3)`: `d(Q, F) = √((3 - 5)² + (2.5 - 3)²) = √((-2)² + (-0.5)²) = √(4 + 0.25) = √4.25 ≈ 2.062`."
        ],
        whyOthersWrong: "• الاختيار (A): خاطئ لأنه نسي أخذ الجذر التربيعي فترك مربعات المسافات `3.25, 1.25, 4.25`.\n• الاختيار (C): خاطئ لأنه حسب مسافة مانهاتن (`1 + 1.5 = 2.5`، `1 + 0.5 = 1.5`، `2 + 0.5 = 2.5`).\n• الاختيار (D): خاطئ لأنه بدّل القيم بين `C` و `E` وأعطى `F` مسافة `A` (`2.500`)."
      }
    },
    {
      num: 36,
      type: "mcq",
      questionEn: "According to the Lecture 05 Summary (Slide 24) and Objectives (Slide 2), which experimental workflow is required to obtain reliable KNN classification results?",
      options: {
        A: "Skip feature scaling, fit the model on the entire dataset without splitting, fix k = 1, and report only training accuracy",
        B: "Fit Z-score scaling on the test set, pick the k that maximizes training accuracy, and ignore F1-score",
        C: "Use appropriate data splitting (train/validation/test), fit feature scaling on the training set only, carefully select the hyperparameter k via validation, and evaluate with metrics beyond accuracy alone (such as Precision, Recall, and F1-score)",
        D: "Train an iterative parametric equation with gradient descent, then discard all training instances before evaluating accuracy"
      },
      answer: "C",
      hintAr: {
        questionExplain: "السؤال بيختبر المنهجية المتكاملة للتجارب الموثوقة في `KNN` حسب ملخص المحاضرة الخامسة في `Slide 24` مع `Slides 10, 20, 22`.",
        conceptClue: "راجع آخر تلات نقاط في `Slide 24`: توحيد المقياس (`Feature scaling`)، التقييم بأكثر من الدقة وحدها (`more than accuracy alone`)، والتقسيم السليم للبيانات والاختيار الدقيق للـ `hyperparameters`!",
        watchOut: "استبعد أي منهجية بتختار `k` على دقة التدريب (`training accuracy` دايماً `100%` عند `k = 1`!) أو بتحسب التوحيد من بيانات الاختبار!"
      },
      whyEn: "Slide 24 concludes that reliable KNN experiments require appropriate data splitting, feature scaling fitted on training data, careful hyperparameter (k) selection via validation, and evaluation using more than accuracy alone.",
      explanationAr: {
        questionExplain: "السؤال بيجمع القواعد العملية لبناء تجربة `KNN` علمية موثوقة كما لخصتها `Slide 24`.",
        summary: "الاختيار الصحيح هو (C): تتطلب التجارب الموثوقة تقسيماً مناسباً للبيانات (`data splitting`)، وتوحيد المقياس باستخدام إحصاءات التدريب فقط، واختياراً دقيقاً للمعامل `k` بالتحقق (`validation`)، وتقييماً بمقاييس تتجاوز الدقة وحدها مثل `Precision` و `Recall` و `F1-score`.",
        details: [
          "اختيار `k` بناءً على دقة التدريب خطأ فادح؛ لأن `k = 1` يحفظ كل نقطة تدريب فتكون دقته على التدريب `100%` رغم أنه يعاني من `overfitting` على الاختبار.",
          "ملخص `Slide 24` يشدد على ست ركائز: التصنيف بالجيران، المسافة الإقليدية للخصائص العددية، تأثير `K` على القرار، تأثير `Feature scaling`، عدم كفاية الدقة وحدها، وضرورة التقسيم السليم واختيار المعاملات الفائقة بعناية."
        ],
        whyOthersWrong: "• الاختيار (A): خاطئ لأنه يخرق كل قواعد التقييم السليم (إهمال التوحيد، عدم التقسيم، تثبيت `k = 1`، والاعتماد على دقة التدريب).\n• الاختيار (B): خاطئ لأنه يسبب تسرب بيانات بتوحيد الاختبار ويدعم `overfitting` باختيار `k` على دقة التدريب.\n• الاختيار (D): خاطئ لأن `KNN` لا يتدرب بـ `gradient descent` ولا يحذف عينات التدريب."
      }
    }
  ],
  problems: [
    {
      id: "5.1",
      kind: "notebook",
      slideRef: "Slides 6–8",
      shortLabelAr: "مقاييس المسافة الستة (Euclidean, Manhattan, Minkowski, Chebyshev, Cosine, Hamming)",
      titleEn: "Euclidean Distance & Other Distance Measures Worked Calculation",
      titleAr: "حساب المسافة الإقليدية ومقاييس المسافة الخمسة الأخرى (مثال السلايدز 6–8)",
      givenEn: "From Slide 6, consider two 2D numerical feature vectors A = (1, 2) and B = (2, 3). For categorical/binary comparison (Slide 8, Measure 3), also consider two binary feature vectors u = [1, 0, 1, 1, 0] and v = [1, 0, 0, 1, 1].",
      requiredEn: "Follow Slide 7's four-step procedure to compute the Euclidean distance d(A, B), then evaluate all five additional distance measures from Slide 8: Manhattan (d_1), Minkowski (d_p for p = 1, 2, 3), Chebyshev (L_∞), Cosine Similarity & Cosine Distance for (A, B), and Hamming distance for (u, v).",
      dataBlocks: [
        {
          type: "table",
          headers: ["Vector", "Feature 1", "Feature 2", "Feature Type", "Slide Source"],
          rows: [
            ["A", "1", "2", "Numerical (2D)", "Slide 6"],
            ["B", "2", "3", "Numerical (2D)", "Slide 6"],
            ["u", "[1, 0, 1, 1, 0]", "—", "Binary (5-bit)", "Slide 8 (Hamming demo)"],
            ["v", "[1, 0, 0, 1, 1]", "—", "Binary (5-bit)", "Slide 8 (Hamming demo)"]
          ]
        }
      ],
      formulas: [
        {
          labelEn: "1. Euclidean Distance (L2) — Slides 6–7",
          math: "d(P, Q) = √( Σ_{j=1}^n (p_j - q_j)² )",
          latex: "d(P, Q) = \\sqrt{\\sum_{j=1}^{n} (p_j - q_j)^2}",
          noteAr: "نقطة بداية ممتازة للخصائص العددية، وخاصةً للحل اليدوي لمسائل `KNN` الصغيرة (`Slide 7`)."
        },
        {
          labelEn: "2. Manhattan (L1) & Minkowski (Lp) — Slide 8",
          math: "d_1(P, Q) = Σ_{j=1}^n |p_j - q_j|,   d_p(P, Q) = ( Σ_{j=1}^n |p_j - q_j|^p )^(1/p)",
          latex: "d_1(P, Q) = \\sum_{j=1}^{n} |p_j - q_j|, \\qquad d_p(P, Q) = \\left( \\sum_{j=1}^{n} |p_j - q_j|^p \\right)^{1/p}",
          noteAr: "مينكوفسكي تعمّم المقاييس: `p = 1` تعطي مانهاتن `L_1`، و `p = 2` تعطي الإقليدية `L_2`، و `p → ∞` تعطي تشيبيشيف `L_∞`."
        },
        {
          labelEn: "3. Chebyshev (L∞), Cosine Distance & Hamming — Slide 8",
          math: "d_∞(x, z) = max_j |x_j - z_j|,   Cosine Distance(A, B) = 1 - (A · B) / (||A|| ||B||)",
          latex: "d_{\\infty}(x, z) = \\max_j |x_j - z_j|, \\qquad \\text{Cosine Distance}(\\vec{A}, \\vec{B}) = 1 - \\frac{\\vec{A} \\cdot \\vec{B}}{\\|\\vec{A}\\|\\|\\vec{B}\\|}",
          noteAr: "تشيبيشيف تأخذ أقصى فرق مطلق، ومسافة الكوساين تساوي `1` ناقص تشابه جيب التمام، ومسافة `Hamming` تعدّ المواضع المختلفة في المتجهات الثنائية أو الفئوية."
        }
      ],
      examSteps: [
        {
          titleEn: "Step 1: Euclidean Distance d(A, B) via Slide 7's 4-Step Procedure",
          textEn: "Given A = (1, 2) and B = (2, 3): (1) Subtract corresponding values → (1 - 2, 2 - 3) = (-1, -1); (2) Square each difference → (1, 1); (3) Sum squared differences → 1 + 1 = 2; (4) Take the square root → √2 ≈ 1.414.",
          math: "d(A, B) = √((1 - 2)² + (2 - 3)²) = √(1 + 1) = √2 ≈ 1.414",
          latex: "d(A, B) = \\sqrt{(1 - 2)^2 + (2 - 3)^2} = \\sqrt{(-1)^2 + (-1)^2} = \\sqrt{1 + 1} = \\sqrt{2} \\approx 1.414",
          table: null
        },
        {
          titleEn: "Step 2: Manhattan Distance (L1) & Minkowski Distance (p = 3)",
          textEn: "Manhattan sums absolute coordinate differences (Minkowski with p = 1). Setting p = 3 shows how higher p moves the distance toward Chebyshev.",
          math: "d_1(A, B) = |1 - 2| + |2 - 3| = 1 + 1 = 2;   d_3(A, B) = (|1 - 2|³ + |2 - 3|³)^(1/3) = 2^(1/3) ≈ 1.260",
          latex: "\\begin{aligned} d_1(A, B) &= |1 - 2| + |2 - 3| = 1 + 1 = 2 \\\\ d_3(A, B) &= \\bigl(|1 - 2|^3 + |2 - 3|^3\\bigr)^{1/3} = (1 + 1)^{1/3} = 2^{1/3} \\approx 1.260 \\end{aligned}",
          table: null
        },
        {
          titleEn: "Step 3: Chebyshev Distance (L∞)",
          textEn: "Take the maximum absolute difference across all feature dimensions.",
          math: "d_∞(A, B) = max(|1 - 2|, |2 - 3|) = max(1, 1) = 1",
          latex: "d_{\\infty}(A, B) = \\max(|1 - 2|,\\, |2 - 3|) = \\max(1,\\, 1) = 1",
          table: null
        },
        {
          titleEn: "Step 4: Cosine Similarity & Cosine Distance",
          textEn: "Compute dot product A · B and vector norms ||A||, ||B||, then subtract Cosine Similarity from 1.",
          math: "A·B = 1(2)+2(3) = 8,  ||A|| = √5,  ||B|| = √13  ⇒  Cosine Sim = 8/√65 ≈ 0.9923,  Cosine Dist = 1 - 0.9923 ≈ 0.0077",
          latex: "\\begin{aligned} \\vec{A} \\cdot \\vec{B} &= (1)(2) + (2)(3) = 8, \\quad \\|\\vec{A}\\| = \\sqrt{1^2 + 2^2} = \\sqrt{5}, \\quad \\|\\vec{B}\\| = \\sqrt{2^2 + 3^2} = \\sqrt{13} \\\\ \\text{Cosine Similarity}(\\vec{A}, \\vec{B}) &= \\frac{8}{\\sqrt{5}\\,\\sqrt{13}} = \\frac{8}{\\sqrt{65}} \\approx 0.9923 \\\\ \\text{Cosine Distance}(\\vec{A}, \\vec{B}) &= 1 - \\frac{8}{\\sqrt{65}} \\approx 0.0077 \\end{aligned}",
          table: null
        },
        {
          titleEn: "Step 5: Hamming Distance (Binary / Categorical Vectors) & Summary Table",
          textEn: "Compare u = [1, 0, 1, 1, 0] and v = [1, 0, 0, 1, 1] position by position: positions 1, 2, 4 match, while positions 3 (1 vs. 0) and 5 (0 vs. 1) differ.",
          math: "d_H(u, v) = 0 + 0 + 1 + 0 + 1 = 2",
          latex: "d_H(u, v) = \\sum_{j=1}^{5} \\mathbb{I}(u_j \\neq v_j) = 0 + 0 + 1 + 0 + 1 = 2",
          table: {
            type: "table",
            headers: ["Distance Measure", "Formula / Rule", "Vectors", "Exact Value", "Decimal"],
            rows: [
              ["Euclidean (L2)", "√(Σ (p_j - q_j)²)", "A=(1,2), B=(2,3)", "√2", "1.414"],
              ["Manhattan (L1)", "Σ |p_j - q_j|", "A=(1,2), B=(2,3)", "2", "2.000"],
              ["Minkowski (p = 3)", "(Σ |p_j - q_j|³)^(1/3)", "A=(1,2), B=(2,3)", "2^(1/3)", "1.260"],
              ["Chebyshev (L∞)", "max |x_j - z_j|", "A=(1,2), B=(2,3)", "1", "1.000"],
              ["Cosine Distance", "1 - (A·B)/(||A|| ||B||)", "A=(1,2), B=(2,3)", "1 - 8/√65", "0.0077"],
              ["Hamming Distance", "Count differing positions", "u=[1,0,1,1,0], v=[1,0,0,1,1]", "2", "2"]
            ]
          }
        }
      ],
      finalAnswerEn: "For A=(1,2) & B=(2,3): Euclidean = √2 ≈ 1.414, Manhattan = 2, Minkowski (p=3) ≈ 1.260, Chebyshev = 1, Cosine Distance ≈ 0.0077; for binary u & v: Hamming = 2.",
      finalAnswerLatex: "d_2 = \\sqrt{2} \\approx 1.414, \\quad d_1 = 2, \\quad d_3 \\approx 1.260, \\quad d_{\\infty} = 1, \\quad d_{\\cos} \\approx 0.0077, \\quad d_H = 2",
      finalAnswerAr: "للمتجهين `A = (1, 2)` و `B = (2, 3)`: المسافة الإقليدية `√2 ≈ 1.414`، مانهاتن `= 2`، مينكوفسكي عند `p = 3` تساوي `1.260`، تشيبيشيف `= 1`، ومسافة الكوساين `≈ 0.0077` (قريبة جداً من الصفر لأن الزاوية بينهما صغيرة)، ومسافة هامينج للمتجهين الثنائيين `= 2`.",
      explanationAr: {
        overview: "المثال ده بيجمع كل مقاييس المسافة الستة الموجودة في `Slides 6–8` ويطبقها عملياً على النقطتين الأصليتين في المحاضرة `A = (1, 2)` و `B = (2, 3)` عشان تشوف بعينك إزاي كل مقياس بيقرأ الفرق بشكل مختلف.",
        steps: [
          "الخطوة 1: طبقنا الخطوات الأربع لـ `Slide 7` للمسافة الإقليدية (طرح → تربيع → جمع → جذر تربيعي) فطلعت `√2 ≈ 1.414`.",
          "الخطوة 2: حسبنا مسافة مانهاتن (`L_1`، أي `p = 1`) بجمع القيم المطلقة للفروق فطلعت `2`، ثم جربنا مينكوفسكي عند `p = 3` فطلعت `1.260`.",
          "الخطوة 3: مسافة تشيبيشيف (`L_∞`) بتاخد أكبر فرق مطلق بين الإحداثيات وطلع `1` — لاحظ الترتيب دايماً `L_∞ ≤ L_3 ≤ L_2 ≤ L_1`.",
          "الخطوة 4: في `Cosine Distance` حسبنا التشابه أولاً (`8 / √65 ≈ 0.9923`) ثم طرحناه من `1` فطلعت المسافة `0.0077` فقط لأن المتجهين في نفس الاتجاه تقريباً.",
          "الخطوة 5: للمتجهات الثنائية أو الفئوية استخدمنا `Hamming` بعدّ الخانات المختلفة فقط فطلعت `2`."
        ],
        examTip: "أكبر فخين في أسئلة الامتحان هنا: (1) كتابة `Cosine Similarity` بدل `Cosine Distance` ونسيان `1 - ...`، و(2) الخلط بين `Hamming` (عدّ المواضع المختلفة للقيم الفئوية/الثنائية) و `Chebyshev` (أقصى فرق مطلق عددي `max |x_j - z_j|`)."
      }
    },
    {
      id: "5.2",
      kind: "notebook",
      slideRef: "Slides 9 & 14",
      shortLabelAr: "تصويت الأغلبية وكسر التعادل (Slides 9 & 14)",
      titleEn: "Majority Voting & Tie-Breaking Worked Examples",
      titleAr: "أمثلة تصويت الأغلبية (Majority Voting) وتأثير تغيير k والتعادل",
      givenEn: "Case A (Slide 14 Worked Example): k = 5 nearest neighbors have labels [A, B, A, A, B]. Case B (Slide 9 Text Example): k = 3 nearest neighbors contain 2 samples from Class A and 1 from Class B. Case C (Slide 9 Visual Diagram): Inner circle K = 3 contains 1 Class A (red star) and 2 Class B (green triangles), while outer circle K = 7 contains 4 Class A and 3 Class B. Case D (Slide 14 Discussion): Suppose k = 4 yields [A, B, A, B] with distances [1.0, 1.5, 2.0, 2.5].",
      requiredEn: "Apply the Majority Voting rule ŷ = mode{ y_i : i ∈ N_k(x) } to determine the predicted class in Cases A, B, and C, and demonstrate how a tie-breaking rule resolves Case D.",
      dataBlocks: [
        {
          type: "table",
          headers: ["Case", "Slide Ref", "k", "Nearest Neighbor Labels N_k(x)", "Vote Tally"],
          rows: [
            ["Case A (Main)", "Slide 14", "5", "[A, B, A, A, B]", "A: 3 votes, B: 2 votes"],
            ["Case B (Text)", "Slide 9", "3", "[A, A, B]", "A: 2 votes, B: 1 vote"],
            ["Case C1 (Diagram)", "Slide 9", "3", "[A, B, B]", "A: 1 vote, B: 2 votes"],
            ["Case C2 (Diagram)", "Slide 9", "7", "[A, A, A, A, B, B, B]", "A: 4 votes, B: 3 votes"],
            ["Case D (Tie)", "Slide 14", "4", "[A, B, A, B]", "A: 2 votes, B: 2 votes (TIE!)"]
          ]
        }
      ],
      formulas: [
        {
          labelEn: "Majority Voting Rule — Slide 14",
          math: "ŷ = mode { y_i : i ∈ N_k(x) }",
          latex: "\\hat{y} = \\operatorname{mode}\\{ y_i : i \\in N_k(\\mathbf{x}) \\}",
          noteAr: "حيث `ŷ` الفئة المتوقعة، و `N_k(x)` مجموعة أقرب `k` عينات تدريب، و `y_i` التصنيف المعروف للجار `i`، و `mode` الفئة الأكثر تكراراً."
        },
        {
          labelEn: "Optional Tie-Breaker: Inverse-Distance Soft Voting — Slides 13–14",
          math: "Score(c) = Σ_{i ∈ N_k(x), y_i = c} (1 / d_i)",
          latex: "\\text{Score}(c) = \\sum_{\\substack{i \\in N_k(\\mathbf{x}) \\\\ y_i = c}} \\frac{1}{d_i}",
          noteAr: "عند حدوث تعادل في الأصوات (`Slide 14 Discussion`) نحتاج قاعدة كسر تعادل `tie-breaking rule`، ومن أشهرها الترجيح بمعكوس المسافة (`Slide 13`)."
        }
      ],
      examSteps: [
        {
          titleEn: "Step 1: Solve Slide 14 Worked Example (k = 5)",
          textEn: "Count each class inside the 5-neighbor label list [A, B, A, A, B]: Class A appears 3 times and Class B appears 2 times.",
          math: "ŷ = mode{ A, B, A, A, B } = A   (3 votes vs. 2 votes)",
          latex: "\\hat{y} = \\operatorname{mode}\\{A, B, A, A, B\\} = A \\quad (\\text{Class } A: 3 > \\text{Class } B: 2)",
          table: null
        },
        {
          titleEn: "Step 2: Solve Slide 9 Text Example (k = 3) & Visual Diagram Comparison (K = 3 vs. K = 7)",
          textEn: "In Slide 9's text example, 2 Class A vs. 1 Class B predicts Class A. In Slide 9's diagram, changing K from 3 to 7 flips the winning majority from Class B to Class A.",
          math: "Slide 9 text (k=3): A (2 vs 1)  |  Diagram K=3: B (2 vs 1)  |  Diagram K=7: A (4 vs 3)",
          latex: "\\begin{aligned} \\text{Slide 9 text } (k=3): &\\quad \\hat{y} = \\operatorname{mode}\\{A, A, B\\} = \\text{Class } A \\\\ \\text{Slide 9 diagram } (K=3): &\\quad 1\\text{ Class } A,\\; 2\\text{ Class } B \\implies \\hat{y} = \\text{Class } B \\\\ \\text{Slide 9 diagram } (K=7): &\\quad 4\\text{ Class } A,\\; 3\\text{ Class } B \\implies \\hat{y} = \\text{Class } A \\end{aligned}",
          table: null
        },
        {
          titleEn: "Step 3: Resolve a Vote Tie (Slide 14 Discussion — Case D, k = 4)",
          textEn: "With labels [A, B, A, B], unweighted voting gives a 2–2 tie. A tie-breaking rule is required (Slide 14). Using inverse-distance weighting (Slide 13) with distances [1.0, 1.5, 2.0, 2.5] favors the closer Class A points.",
          math: "Score(A) = 1/1.0 + 1/2.0 = 1.500  vs.  Score(B) = 1/1.5 + 1/2.5 = 0.667 + 0.400 = 1.067  ⇒  ŷ = A",
          latex: "\\begin{aligned} \\text{Score}(A) &= \\frac{1}{1.0} + \\frac{1}{2.0} = 1.500 \\\\ \\text{Score}(B) &= \\frac{1}{1.5} + \\frac{1}{2.5} \\approx 0.667 + 0.400 = 1.067 \\implies \\hat{y} = A \\end{aligned}",
          table: null
        }
      ],
      finalAnswerEn: "Slide 14 (k=5): Class A (3 vs. 2) | Slide 9 text (k=3): Class A (2 vs. 1) | Slide 9 diagram: Class B at K=3 → flips to Class A at K=7 | Tie (2–2): requires a tie-breaking rule (e.g., inverse-distance weighting yields Class A).",
      finalAnswerLatex: "\\text{Slide 14 } (k=5):\\; \\hat{y} = A \\;(3\\text{ vs. }2), \\qquad \\text{Slide 9 diagram: } K=3 \\to B,\\; K=7 \\to A",
      finalAnswerAr: "في مثال `Slide 14` (`k = 5`) تفوز الفئة `A` بـ `3` أصوات مقابل `2`؛ وفي رسمة `Slide 9` تتغيّر النتيجة من `Class B` عند `K = 3` إلى `Class A` عند `K = 7`؛ وعند التعادل يلزم تطبيق قاعدة كسر تعادل (مثل التصويت الموزون بمعكوس المسافة).",
      explanationAr: {
        overview: "المثال ده بيوضح قانون `Majority Voting` البسيط في `Slide 14` مع مثال `Slide 9`، وبيشرح نقطتين مهمين جداً للامتحان: إزاي تغيير `k` ممكن يقلب القرار تماماً، وإيه اللي بيحصل لو تساوت الأصوات.",
        steps: [
          "الخطوة 1: في مثال `Slide 14` عندنا `k = 5` والقائمة `[A, B, A, A, B]`، عدّينا التكرارات فكانت `A = 3` و `B = 2` فالمتوقع `A`.",
          "الخطوة 2: قارنّا بين نص `Slide 9` (`k = 3` بـ `2 A` و `1 B` ← `A`) وبين الدوائر المرسومة في `Slide 9` (`K = 3` بتعطي `B`، بينما `K = 7` بتعطي `A`) عشان نستوعب أثر حجم الجوار `k`.",
          "الخطوة 3: في حالة التعادل (`2` ضد `2` مع `k` زوجي)، وضحنا قاعدة `Slide 14` بضرورة وجود `tie-breaking rule`، وطبقنا عليها التصويت الموزون بمعكوس المسافة `1/d` من `Slide 13` لحسم الفوز للجار الأقرب."
        ],
        examTip: "في التصنيف الثنائي (`2 classes`) اختيار قيمة فردية لـ `k` (مثل `k = 3, 5, 7`) يمنع تعادل الأصوات إلا إذا حدث تعادل مسافة عند الحد رقم `k` نفسه (كما في `k = 1` بمسألة `5.6`!)."
      }
    },
    {
      id: "5.3",
      kind: "notebook",
      slideRef: "Slides 16–19",
      shortLabelAr: "مسألة الـ 6 عينات الكاملة Q=(3, 2.5) عند k=3",
      titleEn: "Complete 6-Sample KNN Worked Example: Q = (3, 2.5), k = 3",
      titleAr: "المثال العددي الكامل لخوارزمية KNN على 6 عينات لنقطة الاستعلام Q=(3, 2.5) عند k=3",
      givenEn: "Consider six labeled training samples A–F with two numerical features (X, Y) and class label (Red or Blue) from Slides 16–19. The new query sample is Q = (3, 2.5) with k = 3.",
      requiredEn: "Compute the Euclidean distance from Q = (3, 2.5) to EVERY training sample (A, B, C, D, E, F), rank all six samples in ascending order of distance, select the k = 3 nearest neighbors, explain the distance tie between B and E, and predict the class of Q via majority voting.",
      dataBlocks: [
        {
          type: "table",
          headers: ["Sample", "X", "Y", "Class"],
          rows: [
            ["A", "1", "1", "Red"],
            ["B", "2", "2", "Red"],
            ["C", "4", "4", "Red"],
            ["D", "3", "1", "Blue"],
            ["E", "4", "2", "Blue"],
            ["F", "5", "3", "Blue"]
          ]
        }
      ],
      formulas: [
        {
          labelEn: "2D Euclidean Distance — Slide 7",
          math: "d(Q, P_i) = √( (q_x - x_i)² + (q_y - y_i)² )",
          latex: "d(Q, P_i) = \\sqrt{(q_x - x_i)^2 + (q_y - y_i)^2}",
          noteAr: "نطبق نفس القانون على النقطة `Q = (3, 2.5)` مع كل عينة من العينات الست `A` إلى `F`."
        },
        {
          labelEn: "KNN Majority Voting — Slides 14–15",
          math: "ŷ = mode { y_i : i ∈ N_3(Q) }",
          latex: "\\hat{y} = \\operatorname{mode}\\{ y_i : i \\in N_3(Q) \\}",
          noteAr: "بعد ترتيب المسافات تصاعدياً نأخذ أول `k = 3` جيران ونختار الفئة ذات الأغلبية."
        }
      ],
      examSteps: [
        {
          titleEn: "Step 1: Compute Euclidean Distances for Samples A, B, and D (Shown Step-by-Step on Slides 17–19)",
          textEn: "Substitute Q = (3, 2.5) and each sample's (X, Y) coordinates into the 2D Euclidean formula.",
          math: "d(Q, A) = √(4 + 2.25) = 2.500;  d(Q, B) = √(1 + 0.25) ≈ 1.118;  d(Q, D) = √(0 + 2.25) = 1.500",
          latex: "\\begin{aligned} d(Q, A) &= \\sqrt{(3 - 1)^2 + (2.5 - 1)^2} = \\sqrt{4 + 2.25} = \\sqrt{6.25} = 2.500 \\\\ d(Q, B) &= \\sqrt{(3 - 2)^2 + (2.5 - 2)^2} = \\sqrt{1 + 0.25} = \\sqrt{1.25} \\approx 1.118 \\\\ d(Q, D) &= \\sqrt{(3 - 3)^2 + (2.5 - 1)^2} = \\sqrt{0 + 2.25} = \\sqrt{2.25} = 1.500 \\end{aligned}",
          table: null
        },
        {
          titleEn: "Step 2: Compute Euclidean Distances for Remaining Samples C, E, and F (Slide 19 Table)",
          textEn: "Repeat the exact same calculation for C = (4, 4), E = (4, 2), and F = (5, 3).",
          math: "d(Q, C) = √(1 + 2.25) ≈ 1.803;  d(Q, E) = √(1 + 0.25) ≈ 1.118;  d(Q, F) = √(4 + 0.25) ≈ 2.062",
          latex: "\\begin{aligned} d(Q, C) &= \\sqrt{(3 - 4)^2 + (2.5 - 4)^2} = \\sqrt{1 + 2.25} = \\sqrt{3.25} \\approx 1.803 \\\\ d(Q, E) &= \\sqrt{(3 - 4)^2 + (2.5 - 2)^2} = \\sqrt{1 + 0.25} = \\sqrt{1.25} \\approx 1.118 \\\\ d(Q, F) &= \\sqrt{(3 - 5)^2 + (2.5 - 3)^2} = \\sqrt{4 + 0.25} = \\sqrt{4.25} \\approx 2.062 \\end{aligned}",
          table: null
        },
        {
          titleEn: "Step 3: Sort All 6 Distances in Ascending Order & Select Top k = 3 Neighbors",
          textEn: "Sort the 6 samples from smallest to largest Euclidean distance and pick the first 3 neighbors (marked Selected).",
          math: "Sorted order: B (1.118, Red) = E (1.118, Blue) < D (1.500, Blue) < C (1.803, Red) < F (2.062, Blue) < A (2.500, Red)",
          latex: "d(Q, B) = d(Q, E) \\approx 1.118 < d(Q, D) = 1.500 < d(Q, C) \\approx 1.803 < d(Q, F) \\approx 2.062 < d(Q, A) = 2.500",
          table: {
            type: "table",
            headers: ["Rank", "Sample", "(X, Y)", "Exact √d²", "Distance (Slide 19)", "Class", "In Top k=3?"],
            rows: [
              ["1 (tie)", "B", "(2, 2)", "√1.25", "1.118", "Red", "Yes ★"],
              ["1 (tie)", "E", "(4, 2)", "√1.25", "1.118", "Blue", "Yes ★"],
              ["3", "D", "(3, 1)", "√2.25", "1.500", "Blue", "Yes ★"],
              ["4", "C", "(4, 4)", "√3.25", "1.803", "Red", "No"],
              ["5", "F", "(5, 3)", "√4.25", "2.062", "Blue", "No"],
              ["6", "A", "(1, 1)", "√6.25", "2.500", "Red", "No"]
            ]
          }
        },
        {
          titleEn: "Step 4: Apply Majority Voting & Check Distance Tie Note (Slide 19)",
          textEn: "The 3 nearest neighbors are N_3(Q) = {B (Red), E (Blue), D (Blue)}. Although B and E are tied in distance (1.118), BOTH are included among the 3 nearest neighbors, so NO class-vote tie occurs. Count votes: Red = 1 vote (B), Blue = 2 votes (E, D) → Predict Blue.",
          math: "N_3(Q) = {B: Red, E: Blue, D: Blue}  ⇒  Red = 1 vote, Blue = 2 votes  ⇒  Y = Blue",
          latex: "N_3(Q) = \\{B\\,(\\text{Red}),\\; E\\,(\\text{Blue}),\\; D\\,(\\text{Blue})\\} \\implies \\text{Blue: } 2 > \\text{Red: } 1 \\implies \\hat{y} = \\text{Blue}",
          table: null
        }
      ],
      finalAnswerEn: "Nearest 3 neighbors = {B (1.118, Red), E (1.118, Blue), D (1.500, Blue)} → Votes: 2 Blue vs. 1 Red → Predicted Class: Y = Blue.",
      finalAnswerLatex: "N_3(Q) = \\{B, E, D\\} \\implies \\text{Votes: } (\\text{Blue}=2,\\; \\text{Red}=1) \\implies \\hat{y} = \\text{Blue}",
      finalAnswerAr: "أقرب `3` جيران للنقطة `Q = (3, 2.5)` هم `B (1.118, Red)` و `E (1.118, Blue)` و `D (1.500, Blue)`؛ فتكون الأصوات `2 Blue` مقابل `1 Red`، وبالتالي التصنيف المتوقع هو `Y = Blue`.",
      explanationAr: {
        overview: "دي أهم مسألة يدوية في المحاضرة الخامسة (`Slides 16–19`) وبتتكرر بنمطها بالظبط في الامتحان: بيديلك جدول نقط صغيرة `A–F` ونقطة استعلام `Q` ويطلب تحسب المسافة لكل نقطة وترتبهم وتصنّف `Q`.",
        steps: [
          "الخطوة 1: حسبنا المسافة الإقليدية للنقاط الثلاثة اللي الدكتور فصّلهم في السلايدز (`A = 2.500`، `B ≈ 1.118`، `D = 1.500`).",
          "الخطوة 2: كملنا نفس الحساب للنقاط الثلاثة الباقية في جدول `Slide 19` (`C ≈ 1.803`، `E ≈ 1.118`، `F ≈ 2.062`).",
          "الخطوة 3: رتبنا كل الـ `6` مسافات تصاعدياً من الأصغر للأكبر في جدول مرتب واختارنا أول `3` جيران: `B` و `E` و `D`.",
          "الخطوة 4: لاحظنا ملاحظة `Slide 19` المهمة جداً: رغم إن `B` و `E` متعادلين في المسافة (`1.118`)، إلا إن الاتنين دخلوا مع بعض جوه التلات جيران مع `D` فما حصلش تعادل في الأصوات وفازت `Blue` (`2` ضد `1`)."
        ],
        examTip: "في الامتحان اكتُب مربع المسافة `d²` قبل الجذر التربيعي عشان لو معكش آلة حاسبة تقدر ترتب الجيران بدقة تامة (`1.25 = 1.25 < 2.25 < 3.25 < 4.25 < 6.25`) لأن دالة الجذر التربيعي متزايدة تماماً!"
      }
    },
    {
      id: "5.4",
      kind: "notebook",
      slideRef: "Slide 20",
      shortLabelAr: "توحيد المقياس Z-score و Min-Max (العمر مقابل الدخل)",
      titleEn: "Feature Scaling & Normalization: Age (18–80) vs. Annual Income (5,000–500,000)",
      titleAr: "توحيد المقياس والتطبيع (Z-score Standardization & Min-Max) ومثال العمر مقابل الدخل",
      givenEn: "From Slide 20, consider a dataset with two features on vastly different scales: Age (range 18–80) and Annual Income (range 5,000–500,000). To demonstrate numerically why unscaled Euclidean distance fails, consider two samples within these exact ranges: P_1 = (25, 50,000) and P_2 = (65, 55,000), with training-set statistics Age (μ = 45, σ = 20, min = 18, max = 80) and Annual Income (μ = 100,000, σ = 50,000, min = 5,000, max = 500,000).",
      requiredEn: "(1) Compute the unscaled Euclidean distance between P_1 and P_2 and measure each feature's percentage share of d²; (2) Apply Slide 20's Z-score standardization z = (x - μ) / σ and recompute Euclidean distance; (3) Apply Min-Max normalization x' = (x - x_min) / (x_max - x_min) using Slide 20's exact range endpoints and recompute Euclidean distance.",
      dataBlocks: [
        {
          type: "table",
          headers: ["Feature", "Slide 20 Range [min, max]", "Training Mean (μ)", "Training Std (σ)", "Sample P_1", "Sample P_2"],
          rows: [
            ["Age (years)", "[18, 80]", "45", "20", "25", "65"],
            ["Annual Income", "[5,000, 500,000]", "100,000", "50,000", "50,000", "55,000"]
          ]
        }
      ],
      formulas: [
        {
          labelEn: "Z-Score Standardization — Slide 20 (Using Training-Set μ and σ Only!)",
          math: "z = (x - μ) / σ",
          latex: "z = \\frac{x - \\mu}{\\sigma}",
          noteAr: "حيث `x` القيمة الأصلية، و `μ` متوسط مجموعة التدريب، و `σ` الانحراف المعياري لمجموعة التدريب، و `z` القيمة المُوحَّدة."
        },
        {
          labelEn: "Min-Max Normalization (Rescales to [0, 1])",
          math: "x' = (x - x_min) / (x_max - x_min)",
          latex: "x' = \\frac{x - x_{\\min}}{x_{\\max} - x_{\\min}}",
          noteAr: "تحوّل كل خاصية خطياً إلى المدى `[0, 1]` اعتماداً على `x_min` و `x_max` لمجموعة التدريب."
        }
      ],
      examSteps: [
        {
          titleEn: "Step 1: Unscaled Euclidean Distance — Large-Scale Feature Domination",
          textEn: "Compute raw squared differences for Age (a huge 40-year gap) vs. Income (a tiny 5,000 gap relative to 500,000).",
          math: "d_unscaled = √((65 - 25)² + (55,000 - 50,000)²) = √(1,600 + 25,000,000) = √25,001,600 ≈ 5,000.16",
          latex: "\\begin{aligned} d_{\\text{unscaled}}(P_1, P_2) &= \\sqrt{(65 - 25)^2 + (55000 - 50000)^2} = \\sqrt{1600 + 25000000} \\approx 5000.16 \\\\ \\text{Age share of } d^2 &= \\frac{1600}{25001600} \\approx 0.0064\\%, \\qquad \\text{Income share of } d^2 = \\frac{25000000}{25001600} \\approx 99.9936\\% \\end{aligned}",
          table: null
        },
        {
          titleEn: "Step 2: Apply Z-Score Standardization (Slide 20 Formula) & Recompute Distance",
          textEn: "Standardize both samples using training-set μ and σ, then compute Euclidean distance in Z-score space.",
          math: "P_1' = ((25-45)/20, (50000-100000)/50000) = (-1.00, -1.00);  P_2' = ((65-45)/20, (55000-100000)/50000) = (+1.00, -0.90);  d_z = √((2.00)² + (0.10)²) = √4.01 ≈ 2.0025",
          latex: "\\begin{aligned} P_1' &= \\left(\\frac{25 - 45}{20},\\; \\frac{50000 - 100000}{50000}\\right) = (-1.00,\\; -1.00) \\\\ P_2' &= \\left(\\frac{65 - 45}{20},\\; \\frac{55000 - 100000}{50000}\\right) = (+1.00,\\; -0.90) \\\\ d_{z}(P_1', P_2') &= \\sqrt{(1.00 - (-1.00))^2 + (-0.90 - (-1.00))^2} = \\sqrt{4 + 0.01} = \\sqrt{4.01} \\approx 2.0025 \\end{aligned}",
          table: null
        },
        {
          titleEn: "Step 3: Apply Min-Max Normalization Using Slide 20 Ranges [18, 80] and [5,000, 500,000]",
          textEn: "Map Age by dividing by (80 - 18) = 62 and Income by dividing by (500,000 - 5,000) = 495,000, then compute Euclidean distance.",
          math: "P_1'' = (7/62, 45000/495000) ≈ (0.1129, 0.0909);  P_2'' = (47/62, 50000/495000) ≈ (0.7581, 0.1010);  d_mm = √(0.6452² + 0.0101²) ≈ 0.6452",
          latex: "\\begin{aligned} P_1'' &= \\left(\\frac{25 - 18}{80 - 18},\\; \\frac{50000 - 5000}{500000 - 5000}\\right) = \\left(\\frac{7}{62},\\; \\frac{1}{11}\\right) \\approx (0.1129,\\; 0.0909) \\\\ P_2'' &= \\left(\\frac{65 - 18}{62},\\; \\frac{55000 - 5000}{495000}\\right) = \\left(\\frac{47}{62},\\; \\frac{10}{99}\\right) \\approx (0.7581,\\; 0.1010) \\\\ d_{\\text{minmax}}(P_1'', P_2'') &= \\sqrt{(0.7581 - 0.1129)^2 + (0.1010 - 0.0909)^2} = \\sqrt{0.4162 + 0.0001} \\approx 0.6452 \\end{aligned}",
          table: {
            type: "table",
            headers: ["Representation", "P_1 Coordinates", "P_2 Coordinates", "Euclidean d(P_1, P_2)", "Dominant Feature"],
            rows: [
              ["Unscaled (Raw)", "(25, 50,000)", "(65, 55,000)", "5,000.16", "Income (99.9936% of d² — Age erased!)"],
              ["Z-Score (Slide 20)", "(-1.00, -1.00)", "(+1.00, -0.90)", "2.0025", "Age properly drives distance (Δz=2.0 vs 0.1)"],
              ["Min-Max [0, 1]", "(0.1129, 0.0909)", "(0.7581, 0.1010)", "0.6452", "Age properly drives distance (Δ=0.645 vs 0.010)"]
            ]
          }
        }
      ],
      finalAnswerEn: "Unscaled d ≈ 5,000.16 (Income = 99.9936% of d²); Z-score d_z = √4.01 ≈ 2.0025; Min-Max d_mm ≈ 0.6452. Fit μ, σ (or min, max) on training set only!",
      finalAnswerLatex: "d_{\\text{unscaled}} \\approx 5000.16 \\;(99.99\\%\\text{ Income}) \\quad \\longrightarrow \\quad d_z = \\sqrt{4.01} \\approx 2.0025, \\quad d_{\\text{minmax}} \\approx 0.6452",
      finalAnswerAr: "قبل التوحيد سيطر الدخل على `99.9936%` من مربع المسافة (`d ≈ 5,000.16`) وألغى أثر فرق `40` سنة في العمر تماماً؛ وبعد `Z-score` أصبحت المسافة `√4.01 ≈ 2.0025` وبعد `Min-Max` أصبحت `0.6452` ليظهر فرق العمر الحقيقي بوضوح.",
      explanationAr: {
        overview: "المثال ده بيثبت بالأرقام النقطة المحورية في `Slide 20`: ليه لازم نعمل `Feature Scaling` قبل `KNN`، وبيوريك الخطوات الحسابية للـ `Z-score Standardization` (قانون السلايد) وللـ `Min-Max Normalization`.",
        steps: [
          "الخطوة 1: قبل التوحيد، فرق `40` سنة في العمر مربعه `1,600` بس، بينما فرق `5,000` بسيط في الدخل مربعه `25,000,000`! يعني الدخل بلع `99.9936%` من المسافة وكأن خاصية العمر مش موجودة أصلاً.",
          "الخطوة 2: طبقنا قانون `Z-score` (`z = (x - μ) / σ`) باستخدام متوسط وانحراف مجموعة التدريب، فتحوّل فرق العمر إلى `2.0` انحراف معياري وفرق الدخل إلى `0.1` فقط، وطلعت المسافة `√4.01 ≈ 2.0025`.",
          "الخطوة 3: طبقنا أيضاً `Min-Max Normalization` على حدود `Slide 20` (`[18, 80]` و `[5,000, 500,000]`) فحُصرت القيم بين `0` و `1` وطلعت المسافة `0.6452` بنفس التأثير العادل."
        ],
        examTip: "اذكر دائماً شرطين ذهبيين من `Slide 20`: (1) احسب `μ` و `σ` من **مجموعة التدريب فقط** (لمنع `data leakage`)، و(2) توحيد المقياس يساوي النطاقات لكنه **لا يضمن** أن تصبح كل خاصية مفيدة بالتساوي!"
      }
    },
    {
      id: "5.5",
      kind: "notebook",
      slideRef: "Slides 22–23",
      shortLabelAr: "مصفوفة الالتباس ومقاييس التقييم (Accuracy, Precision, Recall, F1)",
      titleEn: "Classification Evaluation Metrics: Multiclass One-vs-Rest on the Iris Dataset",
      titleAr: "حساب مقاييس تقييم المصنف (Accuracy, Precision, Recall, F1) ومتوسطات Macro و Micro و Weighted على Iris",
      givenEn: "Using the exact evaluation formulas from Slide 22 and the 3-class Iris dataset from Slide 23 (150 total samples, 50 per class), suppose a KNN classifier is evaluated on a stratified 20% test split of 30 samples (10 Iris setosa, 10 Iris versicolor, 10 Iris virginica), yielding the 3×3 Confusion Matrix below.",
      requiredEn: "(1) Compute overall Accuracy; (2) Under Slide 22's one-vs-rest interpretation, find TP, FP, FN, Precision, Recall, and F1-score for each of the 3 Iris classes; (3) Compute Macro, Micro, and Weighted averages and explain why the averaging method must be reported.",
      dataBlocks: [
        {
          type: "table",
          headers: ["Actual \\ Predicted", "Pred: Setosa", "Pred: Versicolor", "Pred: Virginica", "Row Support"],
          rows: [
            ["Actual: Iris setosa", "10", "0", "0", "10"],
            ["Actual: Iris versicolor", "0", "8", "2", "10"],
            ["Actual: Iris virginica", "0", "1", "9", "10"],
            ["Column Total", "10", "9", "11", "30"]
          ]
        }
      ],
      formulas: [
        {
          labelEn: "Accuracy, Precision, Recall & F1-Score — Slide 22",
          math: "Accuracy = Correct / Total,   Precision = TP/(TP+FP),   Recall = TP/(TP+FN),   F1 = 2·(Precision×Recall)/(Precision+Recall)",
          latex: "\\text{Accuracy} = \\frac{\\text{Correct}}{\\text{Total}}, \\quad \\text{Precision} = \\frac{TP}{TP + FP}, \\quad \\text{Recall} = \\frac{TP}{TP + FN}, \\quad F_1 = 2\\,\\frac{\\text{Precision} \\times \\text{Recall}}{\\text{Precision} + \\text{Recall}}",
          noteAr: "القوانين الأربعة الأساسية في `Slide 22` مع تذكير أن الدقة وحدها لا تكفي لتقييم المصنف."
        },
        {
          labelEn: "Multiclass Averaging (Macro, Micro, Weighted) — Slide 22",
          math: "Macro = (1/C) Σ M_c,   Micro-P = (Σ TP_c) / Σ(TP_c + FP_c),   Weighted = Σ (n_c / N) M_c",
          latex: "\\text{Macro-}M = \\frac{1}{C}\\sum_{c=1}^{C} M_c, \\qquad \\text{Micro-Precision} = \\frac{\\sum_c TP_c}{\\sum_c (TP_c + FP_c)}, \\qquad \\text{Weighted-}M = \\sum_{c=1}^{C} \\frac{n_c}{N}\\, M_c",
          noteAr: "في التصنيف متعدد الفئات نحسب لكل فئة بـ `one-vs-rest` ثم نختار طريقة المتوسط ونفصح عنها (`Slide 22`)."
        }
      ],
      examSteps: [
        {
          titleEn: "Step 1: Compute Overall Accuracy",
          textEn: "Sum the diagonal entries (correct predictions) and divide by the total test samples (30).",
          math: "Accuracy = (10 + 8 + 9) / 30 = 27 / 30 = 0.900 = 90.0%",
          latex: "\\text{Accuracy} = \\frac{10 + 8 + 9}{30} = \\frac{27}{30} = 0.900 = 90.0\\%",
          table: null
        },
        {
          titleEn: "Step 2: Extract One-vs-Rest TP, FP, FN & Compute Per-Class Precision, Recall, F1",
          textEn: "For each class c: TP = diagonal cell; FP = column sum minus TP; FN = row sum minus TP. Compute Precision, Recall, and F1 for all three species.",
          math: "Setosa: P=10/10=1.000, R=10/10=1.000, F1=1.000  |  Versicolor: P=8/9≈0.889, R=8/10=0.800, F1=16/19≈0.842  |  Virginica: P=9/11≈0.818, R=9/10=0.900, F1=6/7≈0.857",
          latex: "\\begin{aligned} \\text{Setosa:} &\\quad TP=10,\\; FP=0,\\; FN=0 \\implies P = \\frac{10}{10}=1.000,\\; R=\\frac{10}{10}=1.000,\\; F_1=1.000 \\\\ \\text{Versicolor:} &\\quad TP=8,\\; FP=1,\\; FN=2 \\implies P = \\frac{8}{9}\\approx 0.889,\\; R=\\frac{8}{10}=0.800,\\; F_1=\\frac{2(8/9)(8/10)}{8/9+8/10}=\\frac{16}{19}\\approx 0.842 \\\\ \\text{Virginica:} &\\quad TP=9,\\; FP=2,\\; FN=1 \\implies P = \\frac{9}{11}\\approx 0.818,\\; R=\\frac{9}{10}=0.900,\\; F_1=\\frac{2(9/11)(9/10)}{9/11+9/10}=\\frac{6}{7}\\approx 0.857 \\end{aligned}",
          table: {
            type: "table",
            headers: ["Class (One-vs-Rest)", "TP", "FP", "FN", "Precision", "Recall", "F1-Score"],
            rows: [
              ["Iris setosa", "10", "0", "0", "10/10 = 1.000", "10/10 = 1.000", "1.000"],
              ["Iris versicolor", "8", "1", "2", "8/9 ≈ 0.889", "8/10 = 0.800", "16/19 ≈ 0.842"],
              ["Iris virginica", "9", "2", "1", "9/11 ≈ 0.818", "9/10 = 0.900", "6/7 ≈ 0.857"]
            ]
          }
        },
        {
          titleEn: "Step 3: Compute Macro, Micro, and Weighted Averages",
          textEn: "Macro averages the 3 per-class scores equally; Micro pools global ΣTP = 27, ΣFP = 3, ΣFN = 3; Weighted weights by support (10/30 each, so here Weighted = Macro because Iris classes are balanced).",
          math: "Macro: P=0.902, R=0.900, F1=0.900  |  Micro: P=R=F1=27/30=0.900  |  Weighted: equals Macro (balanced 10/10/10 support)",
          latex: "\\begin{aligned} \\text{Macro-Precision} &= \\frac{1.000 + 0.8889 + 0.8182}{3} \\approx 0.9024, \\quad \\text{Macro-Recall} = \\frac{1.0 + 0.8 + 0.9}{3} = 0.9000 \\\\ \\text{Macro-}F_1 &= \\frac{1.000 + 0.8421 + 0.8571}{3} \\approx 0.8997 \\\\ \\text{Micro-Precision} &= \\text{Micro-Recall} = \\text{Micro-}F_1 = \\frac{10 + 8 + 9}{30} = \\frac{27}{30} = 0.9000 \\end{aligned}",
          table: {
            type: "table",
            headers: ["Averaging Method", "Precision", "Recall", "F1-Score", "Key Property"],
            rows: [
              ["Macro Average", "0.902", "0.900", "0.900", "Treats every class equally (1/3 each)"],
              ["Micro Average", "0.900", "0.900", "0.900", "Pools global TP/FP/FN (= Accuracy in single-label multiclass)"],
              ["Weighted Average", "0.902", "0.900", "0.900", "Weights by class size (equals Macro here since 10:10:10 balanced)"]
            ]
          }
        }
      ],
      finalAnswerEn: "Accuracy = 90.0% (27/30); Per-class F1: Setosa = 1.000, Versicolor ≈ 0.842, Virginica ≈ 0.857; Macro-F1 ≈ 0.900, Micro-F1 = 0.900, Weighted-F1 ≈ 0.900.",
      finalAnswerLatex: "\\text{Accuracy} = 90.0\\%, \\quad F_1 = (1.000,\\; 0.842,\\; 0.857), \\quad \\text{Macro-}F_1 \\approx 0.900, \\quad \\text{Micro-}F_1 = 0.900",
      finalAnswerAr: "الدقة الكلية `Accuracy = 90.0%` (`27/30`)، ودرجات `F1` لكل فئة هي `1.000` لـ `Setosa` و `0.842` لـ `Versicolor` و `0.857` لـ `Virginica`، بينما `Macro-F1 ≈ 0.900` و `Micro-F1 = 0.900` (ويتطابق `Weighted` مع `Macro` هنا لأن الفئات متوازنة).",
      explanationAr: {
        overview: "المسألة دي بتدربك على تطبيق قوانين `Slide 22` بالكامل على تصنيف متعدد الفئات زي `Iris` (`Slide 23`)، وبتشرحلك إزاي تطلّع `TP, FP, FN` من مصفوفة التباس `3×3` بنظام `one-vs-rest`.",
        steps: [
          "الخطوة 1: الدقة `Accuracy` هي مجموع القطر الرئيسي (`10 + 8 + 9 = 27`) مقسوماً على إجمالي العينات (`30`) = `90%`.",
          "الخطوة 2: لكل فئة في نظام `one-vs-rest`: `TP` هو رقمها على القطر، `FP` هو باقي عمودها (عينات اتصنّفت غلط على إنها الفئة دي)، و `FN` هو باقي صفّها (عينات من الفئة دي اتصنّفت غلط على فئة تانية).",
          "الخطوة 3: حسبنا `Precision`, `Recall`, `F1` لكل فئة (لاحظ إن `Setosa` اتفصلت `100%` والخلط كله كان بين `Versicolor` و `Virginica` زي ما بيحصل فعلاً في `Iris`!).",
          "الخطوة 4: حسبنا المتوسطات التلاتة `Macro`, `Micro`, `Weighted`؛ ولأن كل فئة فيها `10` عينات بالتساوي طلع `Weighted = Macro`، أما في البيانات غير المتوازنة فبيفرقوا عن بعض وعشان كده `Slide 22` قالت لازم نذكر طريقة المتوسط!"
        ],
        examTip: "طريقة سريعة جداً لاستخراج `FP` و `FN` من أي مصفوفة التباس: `FP` = مجموع العمود ناقص `TP` (توقعات موجبة خاطئة)، و `FN` = مجموع الصف ناقص `TP` (حالات حقيقية ضاعت من المصنف)."
      }
    },
    {
      id: "5.6",
      kind: "notebook",
      slideRef: "Slide 25",
      shortLabelAr: "تمرين نهاية المحاضرة: Q=(3, 2.5) عند k=1 و k=3 و k=5 + الخصائص غير ذات الصلة",
      titleEn: "End-of-Lecture Exercise: Predictions for Q = (3, 2.5) at k = 1, k = 3, and k = 5 (+ Irrelevant Features)",
      titleAr: "حل تمرين نهاية المحاضرة (Slide 25): التنبؤ لـ Q=(3, 2.5) عند k=1 و k=3 و k=5 وتحليل الخصائص غير ذات الصلة",
      givenEn: "From Slide 25 Exercise (referring to the 6-sample dataset printed on Slides 16–19; Slide 25 prints 'Slides 13–16'): A=(1,1) Red, B=(2,2) Red, C=(4,4) Red, D=(3,1) Blue, E=(4,2) Blue, F=(5,3) Blue, and query point Q = (3, 2.5).",
      requiredEn: "(1) Calculate and compare the KNN prediction for Q = (3, 2.5) using k = 1, k = 3, and k = 5 (full distance table + step-by-step votes for each k); (2) Explain why KNN may perform poorly when irrelevant features are added to the dataset (Slide 25, bullet 3).",
      dataBlocks: [
        {
          type: "table",
          headers: ["Rank", "Sample", "(X, Y)", "Squared Distance d²", "Euclidean Distance d", "Class"],
          rows: [
            ["1 (tie)", "B", "(2, 2)", "(3-2)² + (2.5-2)² = 1.25", "√1.25 ≈ 1.118", "Red"],
            ["1 (tie)", "E", "(4, 2)", "(3-4)² + (2.5-2)² = 1.25", "√1.25 ≈ 1.118", "Blue"],
            ["3", "D", "(3, 1)", "(3-3)² + (2.5-1)² = 2.25", "√2.25 = 1.500", "Blue"],
            ["4", "C", "(4, 4)", "(3-4)² + (2.5-4)² = 3.25", "√3.25 ≈ 1.803", "Red"],
            ["5", "F", "(5, 3)", "(3-5)² + (2.5-3)² = 4.25", "√4.25 ≈ 2.062", "Blue"],
            ["6", "A", "(1, 1)", "(3-1)² + (2.5-1)² = 6.25", "√6.25 = 2.500", "Red"]
          ]
        }
      ],
      formulas: [
        {
          labelEn: "Euclidean Distance & Majority Vote — Slides 7 & 14",
          math: "d(Q, P_i) = √((q_x - x_i)² + (q_y - y_i)²),   ŷ = mode { y_i : i ∈ N_k(Q) }",
          latex: "d(Q, P_i) = \\sqrt{(q_x - x_i)^2 + (q_y - y_i)^2}, \\qquad \\hat{y} = \\operatorname{mode}\\{ y_i : i \\in N_k(Q) \\}",
          noteAr: "نستخدم نفس جدول المسافات المرتب تصاعدياً لاختبار الثلاث قيم `k = 1` و `k = 3` و `k = 5`."
        },
        {
          labelEn: "Effect of Adding an Irrelevant Feature z — Slides 21 & 25",
          math: "d_noisy(Q, P_i) = √( (q_x - x_i)² + (q_y - y_i)² + (q_z - z_i)² )",
          latex: "d_{\\text{noisy}}(Q, P_i) = \\sqrt{(q_x - x_i)^2 + (q_y - y_i)^2 + \\underbrace{(q_z - z_i)^2}_{\\text{random noise}}}",
          noteAr: "إضافة خاصية غير ذات صلة تُدخل حداً عشوائياً موجباً داخل الجذر يشوّه المسافات الحقيقية ويغيّر ترتيب الجيران."
        }
      ],
      examSteps: [
        {
          titleEn: "Step 1: Case k = 1 — Distance Tie Triggers a Class-Vote Tie!",
          textEn: "Look at the smallest distance in the sorted table: d(Q, B) = √1.25 ≈ 1.118 (Red) and d(Q, E) = √1.25 ≈ 1.118 (Blue). Because two opposite-class samples are strictly equidistant from Q, k = 1 yields a 1–1 tie that CANNOT be resolved without a tie-breaking rule (Slide 14).",
          math: "d(Q, B) = d(Q, E) = √1.25 ≈ 1.118  ⇒  {B: Red, E: Blue}  ⇒  TIE (1 Red vs. 1 Blue) — tie-breaking rule required!",
          latex: "d(Q, B) = d(Q, E) = \\sqrt{1.25} \\approx 1.118 \\implies \\text{Tie: } B\\,(\\text{Red}) \\text{ vs. } E\\,(\\text{Blue}) \\implies \\text{Tie-breaking rule needed}",
          table: null
        },
        {
          titleEn: "Step 2: Case k = 3 — Majority Vote Predicts Blue",
          textEn: "Select the 3 nearest neighbors N_3(Q) = {B (1.118, Red), E (1.118, Blue), D (1.500, Blue)}. Both tied points B and E are inside top-3, so no class-vote tie occurs.",
          math: "N_3(Q) = {B (Red), E (Blue), D (Blue)}  ⇒  Red: 1 vote, Blue: 2 votes  ⇒  ŷ = Blue",
          latex: "N_3(Q) = \\{B\\,(\\text{Red}),\\; E\\,(\\text{Blue}),\\; D\\,(\\text{Blue})\\} \\implies \\text{Blue: } 2 > \\text{Red: } 1 \\implies \\hat{y} = \\text{Blue}",
          table: null
        },
        {
          titleEn: "Step 3: Case k = 5 — Majority Vote Predicts Blue",
          textEn: "Select the 5 nearest neighbors (all samples except the farthest sample A at 2.500): N_5(Q) = {B (Red), E (Blue), D (Blue), C (Red), F (Blue)}.",
          math: "N_5(Q) = {B (Red), E (Blue), D (Blue), C (Red), F (Blue)}  ⇒  Red: 2 votes (B, C), Blue: 3 votes (E, D, F)  ⇒  ŷ = Blue",
          latex: "N_5(Q) = \\{B, E, D, C, F\\} \\implies \\text{Blue: } 3\\,(E, D, F) > \\text{Red: } 2\\,(B, C) \\implies \\hat{y} = \\text{Blue}",
          table: {
            type: "table",
            headers: ["k Value", "Selected Neighbors N_k(Q)", "Red Votes", "Blue Votes", "Final Prediction"],
            rows: [
              ["k = 1", "B (1.118, Red) & E (1.118, Blue) tied", "1 (B)", "1 (E)", "Tie! (Requires tie-breaking rule)"],
              ["k = 3", "{B (Red), E (Blue), D (Blue)}", "1 (B)", "2 (E, D)", "Blue"],
              ["k = 5", "{B (Red), E (Blue), D (Blue), C (Red), F (Blue)}", "2 (B, C)", "3 (E, D, F)", "Blue"]
            ]
          }
        },
        {
          titleEn: "Step 4: Why KNN Performs Poorly With Irrelevant Features (Slide 25, Exercise 3)",
          textEn: "Suppose an irrelevant random feature Z is added where Q has z = 0, sample E (Blue) gets z = 10, and sample A (Red, originally farthest at 2.500) gets z = 0. Then d(Q, E) jumps from 1.118 to √(1.25 + 100) ≈ 10.062 while d(Q, A) stays 2.500—scrambling the neighborhood completely! Because standard KNN weights every feature equally in Σ(p_j - q_j)², irrelevant features inject noise and make distances less informative in high-dimensional spaces (Slide 21).",
          math: "With irrelevant Z: d(Q, E) = √(1.25 + 10²) ≈ 10.062  >>  d(Q, A) = √(6.25 + 0²) = 2.500  (neighbors scrambled!)",
          latex: "d_{\\text{noisy}}(Q, E) = \\sqrt{1.25 + 10^2} = \\sqrt{101.25} \\approx 10.062 \\;\\gg\\; d_{\\text{noisy}}(Q, A) = \\sqrt{6.25 + 0^2} = 2.500",
          table: null
        }
      ],
      finalAnswerEn: "For Q = (3, 2.5): k = 1 → Tie between B (Red) and E (Blue) at 1.118 (tie-breaking required); k = 3 → Blue (2 vs. 1); k = 5 → Blue (3 vs. 2). Irrelevant features degrade KNN by adding random squared noise to distances and distorting true neighborhoods.",
      finalAnswerLatex: "k=1:\\; \\text{Tie } (B\\text{ Red vs. }E\\text{ Blue at }1.118), \\qquad k=3:\\; \\text{Blue } (2\\text{--}1), \\qquad k=5:\\; \\text{Blue } (3\\text{--}2)",
      finalAnswerAr: "عند `k = 1` يحدث تعادل حقيقي بين `B (Red)` و `E (Blue)` عند نفس المسافة `1.118` ويلزم كسر التعادل؛ وعند `k = 3` تفوز `Blue` (`2` مقابل `1`)؛ وعند `k = 5` تفوز `Blue` (`3` مقابل `2`)؛ كما تُضعف الخصائص غير ذات الصلة `KNN` لأنها تضيف ضوضاء عشوائية للمسافة وتشوش ترتيب الجيران.",
      explanationAr: {
        overview: "ده الحل الكامل لتمرين نهاية المحاضرة الخامسة (`Slide 25`) على نفس بيانات الـ `6` عينات: بتحسب التوقع لكل من `k = 1` و `k = 3` و `k = 5` من نفس جدول المسافات المرتب، وبتفهم بالمثال الرقمي ليه الخصائص غير ذات الصلة بتبوظ `KNN`.",
        steps: [
          "الخطوة 1: استخدمنا نفس جدول المسافات الست المرتبة تصاعدياً (`B=1.118, E=1.118, D=1.500, C=1.803, F=2.062, A=2.500`).",
          "الخطوة 2: عند `k = 1` اكتشفنا النقطة الذكية اللي الدكتور حط التمرين عشانها: `B` و `E` على نفس المسافة بالظبط (`√1.25 ≈ 1.118`) وبفئتين متضادتين (`Red` ضد `Blue`)، فهنا **لازم** قاعدة كسر تعادل (مثلاً ترتيب الجدول أو اختيار عشوائي أو تجنب `k = 1`).",
          "الخطوة 3: عند `k = 3` نأخذ `{B, E, D}` ← `2 Blue` مقابل `1 Red` ← `Blue`، وعند `k = 5` نأخذ الكل ما عدا `A` الأبعد `{B, E, D, C, F}` ← `3 Blue` مقابل `2 Red` ← `Blue`.",
          "الخطوة 4: أثبتنا رقمياً إزاي إضافة خاصية عشوائية واحدة `Z` قلبت مسافة `E` من `1.118` إلى `10.062` فطردتها من أقرب الجيران رغم إنها الأقرب فعلياً في الخصائص الحقيقية `(X, Y)`!"
        ],
        examTip: "لو جالك في الامتحان نفس السؤال عند `k = 1` اكتب بوضوح: «يوجد تعادل دقيق في المسافة `d(Q, B) = d(Q, E) = √1.25 ≈ 1.118` بين `Red` و `Blue`، لذا يلزم تطبيق قاعدة كسر تعادل (`tie-breaking rule`)» — الإجابة دي بتاخد الدرجة النهائية وتثبت إنك فاهم `Slides 14 & 19`!"
      }
    }
  ]
});
