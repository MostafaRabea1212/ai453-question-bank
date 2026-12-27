// Pattern Recognition (HU103) — Lecture 04: Naive Bayes Classifier
// Assoc. Prof. Mina S. Younan — Comprehensive Zero-Skip Question Bank (22 MCQ + 12 True/False)
window.registerLecture('pattern', {
  id: 4,
  number: 4,
  pdfId: 'pattern-lec-4',
  badgeAr: 'المحاضرة 4',
  headerLabelEn: 'Lecture 04',
  titleEn: 'Naive Bayes Classifier',
  titleAr: 'مصنف بايز الساذج (Naive Bayes) وتنعيم لابلاس والاحتمال الغاوسي',
  subtitleAr: 'افتراض الاستقلال الشرطي، الفرق بين Bayes و Naive Bayes، مثال Play Tennis، مشكلة الاحتمال الصفري و Laplace Smoothing، والتعامل مع الخصائص العددية عبر Gaussian PDF',
  mcqs: [
    {
      num: 1,
      type: "mcq",
      questionEn: "How is Naive Bayes defined, and what key assumption does it make when applying Bayes' theorem?",
      options: {
        A: "An unsupervised clustering algorithm that assumes all input features are strongly correlated with each other",
        B: "A probabilistic supervised machine-learning algorithm used primarily for classification that assumes features are conditionally independent given the class",
        C: "A non-parametric regression model that computes Euclidean distances between unlabeled observations",
        D: "A deterministic rule-based classifier that requires features to be strictly independent regardless of the class label"
      },
      answer: "B",
      hintAr: {
        questionExplain: "السؤال بيسأل عن التعريف الرسمي لمصنف `Naive Bayes` في المحاضرة الرابعة، وعن الافتراض الأساسي اللي بيبني عليه حساباته لما يطبّق نظرية بايز `Bayes' theorem`.",
        conceptClue: "افتكر نقطتين من `Slide 3`: هل المصنف بيحتاج بيانات مُعلَّمة `labeled data` للتدريب ولا لأ؟ وإيه نوع الاستقلال اللي بيفترضه بين الخصائص `features` بشرط معرفة الفئة `given the class`؟",
        watchOut: "خلي بالك من الفرق الدقيق بين الاستقلال المطلق وبين الاستقلال الشرطي `conditional independence` المعتمِد على الفئة، وكمان ما تخلطش بين التعلم الخاضع للإشراف والتعلم غير الخاضع للإشراف!"
      },
      whyEn: "Naive Bayes is a probabilistic supervised ML algorithm used primarily for classification; it applies Bayes' theorem under the assumption that features are conditionally independent given the class.",
      explanationAr: {
        questionExplain: "السؤال بيختبر فهمك لتعريف `Naive Bayes` والافتراض الجوهري وراء تسميته بالـ «ساذج» `Naive` كما ورد في `Slide 3`.",
        summary: "الاختيار الصحيح هو (B): مصنف `Naive Bayes` هو خوارزمية تعلم آلي احتمالية خاضعة للإشراف `probabilistic supervised machine-learning algorithm` تُستخدم أساساً في التصنيف `classification`، وتفترض أن الخصائص مستقلة شرطياً عند ثبات الفئة `conditionally independent given the class`.",
        details: [
          "نوع التعلم: خاضع للإشراف `supervised` لأنه يتعلم الاحتمالات من أمثلة تدريب مُعلَّمة `labeled observations` معروفة الفئة مسبقاً.",
          "طبيعة المصنف: احتمالي `probabilistic` لأنه يقدّر احتمال كل فئة بالنظر للخصائص المرصودة `observed features` عبر نظرية بايز `Bayes' theorem` ثم يختار الفئة الأعلى احتمالاً.",
          "الافتراض «الساذج» `Naive assumption`: يفترض أن تأثير كل خاصية `x_i` مستقل عن باقي الخصائص طالما عرفنا الفئة `y`، وده بيبسّط حساب الاحتمال المشترك بشكل ضخم."
        ],
        whyOthersWrong: "• الاختيار (A): خاطئ لأن `Naive Bayes` ليس تجميعاً غير خاضع للإشراف `unsupervised clustering`، ولا يفترض ارتباطاً قوياً بين الخصائص بل العكس (استقلال شرطي).\n• الاختيار (C): خاطئ لأن هذا الوصف أقرب لمصنف `KNN` القائم على المسافة الإقليدية `Euclidean distance`، وليس `Naive Bayes`.\n• الاختيار (D): خاطئ لأن `Naive Bayes` احتمالي وليس قواعدياً حتمياً `deterministic rule-based`، وافتراضه هو الاستقلال الشرطي بمعرفة الفئة `given the class` وليس الاستقلال المطلق دائماً."
      }
    },
    {
      num: 2,
      type: "mcq",
      questionEn: "In the email classification example (e.g., input email: \"Win a free prize now!\"), how does a Naive Bayes classifier decide between Spam and Not Spam?",
      options: {
        A: "It matches the email against a single hard-coded keyword rule without using training data",
        B: "It clusters all incoming emails by message length and assigns the shortest cluster to Spam",
        C: "It ignores word frequencies and always selects whichever class appeared more often in the inbox",
        D: "It uses probabilities learned from labeled emails to estimate the probability of each class given the observed features, then predicts the most probable class"
      },
      answer: "D",
      hintAr: {
        questionExplain: "السؤال بيتكلم عن مثال تصنيف البريد الإلكتروني `Email classification` في `Slide 3` لما تدخل رسالة زي `\"Win a free prize now!\"` وعايز يعرف إزاي `Naive Bayes` بيقرر هل هي `Spam` ولا `Not Spam`.",
        conceptClue: "بص على المسار المنطقي للمصنف في المثال: بياخد إيه من رسائل التدريب المُعلَّمة `labeled emails`؟ وبيحسب إيه لكل فئة قبل ما يطلع القرار النهائي؟",
        watchOut: "اوعى تفتكر إن المصنف بيعتمد على قاعدة يدوية ثابتة أو على الاحتمال القبلي `prior` لوحده من غير ما يبص على كلمات وخصائص الرسالة!"
      },
      whyEn: "The Naive Bayes classifier uses probabilities learned from labeled training emails to estimate the posterior probability of Spam and Not Spam given the email's features, and predicts the class with the higher probability.",
      explanationAr: {
        questionExplain: "السؤال بيختبر فهمك لآلية اتخاذ القرار في `Naive Bayes` من خلال مثال تصنيف رسائل البريد المزعج `Spam` في `Slide 3`.",
        summary: "الاختيار الصحيح هو (D): المصنف يستخدم الاحتمالات المُتعلَّمة من الرسائل المُعلَّمة `labeled emails` لتقدير احتمال كل فئة (`Spam` و `Not Spam`) في ضوء الخصائص المرصودة، ثم يتوقع الفئة الأعلى احتمالاً.",
        details: [
          "مرحلة التعلم: يتعلّم المصنف من رسائل سابقة معروفة التصنيف (`Spam` أو `Not Spam`) احتمالات ظهور كلمات مثل `Win` و `free` و `prize` داخل كل فئة.",
          "مرحلة التوقع: عند وصول رسالة جديدة مثل `\"Win a free prize now!\"`، يحسب احتمال `P(Spam | features)` مقابل `P(Not Spam | features)`.",
          "القرار النهائي: يختار الفئة صاحبة الاحتمال الأكبر (`Predicted class = Spam`) وتبقى الفئة الأخرى (`Not Spam`) هي البديل الأقل احتمالاً."
        ],
        whyOthersWrong: "• الاختيار (A): خاطئ لأن المصنف يتعلم الاحتمالات من بيانات تدريب مُعلَّمة ولا يعتمد على قاعدة كلمة واحدة مكتوبة يدوياً.\n• الاختيار (B): خاطئ لأن `Naive Bayes` تصنيف خاضع للإشراف وليس تجميعاً `clustering` حسب طول الرسالة.\n• الاختيار (C): خاطئ لأن الاكتفاء بالفئة الأكثر تكراراً يتجاهل خصائص وكلمات الرسالة تماماً ويستخدم الـ `prior` فقط بدون الـ `likelihood`."
      }
    },
    {
      num: 3,
      type: "mcq",
      questionEn: "Which of the following lists consists ENTIRELY of Naive Bayes applications explicitly mentioned in Lecture 04?",
      options: {
        A: "Medical diagnosis support, sentiment analysis of reviews, document and news categorization, network intrusion detection, and activity recognition using sensor data",
        B: "Image super-resolution, 3D mesh rendering, video compression, and hardware PCB routing",
        C: "Compiler syntax parsing, database indexing, operating system scheduling, and memory paging",
        D: "Reinforcement learning game playing, robotic arm inverse kinematics, and autonomous steering control"
      },
      answer: "A",
      hintAr: {
        questionExplain: "السؤال بيسألك عن التطبيقات العملية الخمسة لمصنف `Naive Bayes` المذكورة بالنص في `Slide 4` تحت عنوان `Why do we study Naive Bayes?`.",
        conceptClue: "افتكر إن `Naive Bayes` مشهور جداً في مهام التصنيف اللي فيها نصوص ومراجعات وأخبار، وكمان تشخيص طبي، وأمن شبكات، وتمييز الأنشطة من بيانات الحساسات `sensor data`.",
        watchOut: "استبعد القوائم اللي بتتكلم عن مجالات هندسة نظم تشغيل أو جرافيكس ثلاثي الأبعاد أو تحكم روبوتات ما اتذكرتش في السلايد."
      },
      whyEn: "Slide 4 lists exactly five applications: medical diagnosis support, sentiment analysis of reviews, document and news categorization, network intrusion detection, and activity recognition using sensor data.",
      explanationAr: {
        questionExplain: "السؤال بيختبر حفظك وفهمك لتطبيقات `Naive Bayes` الخمسة الواردة في `Slide 4`.",
        summary: "الاختيار الصحيح هو (A): التطبيقات الخمسة المذكورة صراحةً هي دعم التشخيص الطبي، تحليل المشاعر في المراجعات، تصنيف المستندات والأخبار، كشف اختراقات الشبكات، والتعرف على الأنشطة باستخدام بيانات الحساسات.",
        details: [
          "`Medical diagnosis support`: تقدير احتمال وجود مرض معيّن بناءً على الأعراض ونتائج التحاليل.",
          "`Sentiment analysis of reviews` و `Document and news categorization`: من أشهر تطبيقات النصوص لأن `Naive Bayes` يتفوق مع البيانات عالية الأبعاد مثل الكلمات.",
          "`Network intrusion detection`: تصنيف حركة الشبكة كطبيعية أو هجوم بناءً على خصائص الحزم.",
          "`Activity recognition using sensor data`: تمييز نشاط المستخدم (مشي، جري، جلوس) من قراءات الحساسات."
        ],
        whyOthersWrong: "• الاختيار (B): خاطئ لأن تحسين دقة الصور ورسم المجسمات وضغط الفيديو وتصميم `PCB` ليست تطبيقات `Naive Bayes` المذكورة.\n• الاختيار (C): خاطئ لأن تحليل المترجمات وفهرسة قواعد البيانات وجدولة نظم التشغيل مهام برمجة نظم تقليدية وليست تصنيفاً احتمالياً.\n• الاختيار (D): خاطئ لأن التعلم المعزز وحركة الأذرع الروبوتية والقيادة الذاتية ليست ضمن قائمة تطبيقات `Slide 4`."
      }
    },
    {
      num: 4,
      type: "mcq",
      questionEn: "According to Lecture 04, which set of properties correctly explains why Naive Bayes is useful in practice?",
      options: {
        A: "It requires deep neural architectures, trains slowly, and avoids probabilistic outputs",
        B: "It only works on low-dimensional datasets with fewer than three features and cannot handle text",
        C: "It is simple to understand and implement, trains quickly even on large datasets, works well with high-dimensional text data, gives natural probabilistic interpretation, and serves as a strong baseline",
        D: "It eliminates the need for labeled data and guarantees 100% accuracy even when features are highly dependent"
      },
      answer: "C",
      hintAr: {
        questionExplain: "السؤال بيسأل عن المميزات الخمسة اللي بتخلي `Naive Bayes` مفيد وعملي جداً حسب `Slide 4` (`Naive Bayes is useful because it...`).",
        conceptClue: "فكّر في سرعة تدريبه، بساطة تنفيذه، أدائه مع البيانات عالية الأبعاد خصوصاً النصوص `high-dimensional data, particularly text`، وتفسيره الاحتمالي الطبيعي، واستخدامه كنقطة مقارنة مرجعية `baseline`.",
        watchOut: "انتبه من الخيارات اللي بتبالغ وتقول إنه بيضمن دقة `100%` أو مش محتاج بيانات مُعلَّمة أو بيفشل مع النصوص!"
      },
      whyEn: "Slide 4 states that Naive Bayes is simple to understand/implement, trains quickly on large datasets, works well with high-dimensional data (especially text), offers natural probabilistic interpretation, and serves as a strong baseline.",
      explanationAr: {
        questionExplain: "السؤال بيختبر المميزات الخمسة التي تجعل `Naive Bayes` خياراً عملياً وقوياً كما في العمود الأيمن من `Slide 4`.",
        summary: "الاختيار الصحيح هو (C): يتميز `Naive Bayes` بسهولة الفهم والتنفيذ، سرعة التدريب حتى على البيانات الضخمة، الكفاءة مع البيانات عالية الأبعاد (خاصة النصوص)، التفسير الاحتمالي الطبيعي، وكونه نموذجاً مرجعياً قوياً `strong baseline`.",
        details: [
          "البساطة وسرعة التدريب: يكتفي بحساب تكرارات أو متوسطات وتباينات خلال تمريرة واحدة تقريباً على البيانات، لذلك يناسب البيانات الضخمة.",
          "البيانات عالية الأبعاد `high-dimensional data`: خاصة النصوص حيث يمثل كل مصطلح خاصية مستقلة، ويثبت `Naive Bayes` كفاءة عالية فيها.",
          "التفسير الاحتمالي والمرجعية: يُخرج درجات احتمالية واضحة للفئات، ويُستخدم كـ `strong baseline` لمقارنة خوارزميات التصنيف الأعقد به."
        ],
        whyOthersWrong: "• الاختيار (A): خاطئ تماماً لأن `Naive Bayes` بسيط وسريع التدريب واحتمالي، ولا يستخدم شبكات عصبية عميقة.\n• الاختيار (B): خاطئ لأنه عكس الحقيقة — `Naive Bayes` يعمل ممتازاً مع البيانات عالية الأبعاد وخصوصاً النصوص.\n• الاختيار (D): خاطئ لأنه يحتاج بيانات مُعلَّمة `labeled data` ولا يوجد مصنف يضمن دقة `100%` دائماً."
      }
    },
    {
      num: 5,
      type: "mcq",
      questionEn: "How does Lecture 04 distinguish between a basic Bayes' classifier and a Naive Bayes' classifier?",
      options: {
        A: "Bayes' classifier concerns the dependency of an event on only one event P(A|B), whereas Naive Bayes' classifier handles the dependency of an event on many events/features P(A|B, C, D, E, F, ...) and is suitable for large chunks of data",
        B: "Bayes' classifier works on multiple continuous features, whereas Naive Bayes' classifier can only use a single binary feature",
        C: "Bayes' classifier ignores Bayes' theorem of probability, whereas Naive Bayes' classifier is the only one that uses Bayes' theorem",
        D: "Bayes' classifier is used only for large datasets, whereas Naive Bayes' classifier fails whenever a dataset has many observations"
      },
      answer: "A",
      hintAr: {
        questionExplain: "السؤال بيقارن بين `Bayes' classifier` و `Naive Bayes' classifier` كما تم تلخيصهم في `Slide 5` بعنوان `Bayes vs. Naive Bayes`.",
        conceptClue: "ركّز على عدد الأحداث أو الخصائص اللي بيعتمد عليها الحدث المستهدف في كل حالة: `P(A|B)` مقابل `P(A | B, C, D, E, F, ...)`، وإيه علاقة ده بمجموعة الخصائص `set of features` وحجم البيانات.",
        watchOut: "ما تعكسش التعريفين! شوف مين فيهم بيتعامل مع حدث واحد فقط `only one event` ومين بيتعامل مع عدة أحداث/خصائص."
      },
      whyEn: "Slide 5 contrasts Bayes' classifier—concerned with dependency on only one event P(A|B)—with Naive Bayes' classifier, which models dependency on many features P(A|B,C,D,E,F,...) using Bayes' theorem and suits large chunks of data.",
      explanationAr: {
        questionExplain: "السؤال بيختبر المقارنة المباشرة بين مصنف بايز البسيط ومصنف بايز الساذج في `Slide 5`.",
        summary: "الاختيار الصحيح هو (A): مصنف بايز `Bayes' classifier` يدرس اعتماد حدث على حدث واحد فقط `P(A|B)`، بينما مصنف بايز الساذج `Naive Bayes' classifier` يدرس اعتماد الحدث على عدة أحداث/خصائص معاً `P(A | B, C, D, E, F, ...)` ويلائم البيانات الضخمة.",
        details: [
          "الاحتمال الشرطي `conditional probability`: وقوع حدثين معتمدين يُكتب `P(A|B)`، أما اعتماد حدث على عدة أحداث فيُكتب `P(A | B, C, D, E, F, ...)`.",
          "خصائص `Naive Bayes` الثلاث في `Slide 5`: يستخدم نظرية بايز للاحتمالات، يعمل على مجموعة من الخصائص `set of features` (وهي الصفات التي تؤثر في نتيجة التصنيف)، ومناسب لكميات كبيرة من البيانات `large chunk of data`."
        ],
        whyOthersWrong: "• الاختيار (B): خاطئ لأنه عكس المقارنة؛ `Naive Bayes` هو الذي يعمل على مجموعة من الخصائص وليس خاصية واحدة.\n• الاختيار (C): خاطئ لأن كلاهما يستند إلى نظرية بايز في الاحتمالات.\n• الاختيار (D): خاطئ لأن `Slide 5` تنص صراحةً على أن `Naive Bayes` مناسب للكميات الكبيرة من البيانات `large chunk of data`."
      }
    },
    {
      num: 6,
      type: "mcq",
      questionEn: "In the dataset structure notation for Naive Bayes (Slide 6), what do the Feature Matrix X and the Target Vector y represent?",
      options: {
        A: "X is a single scalar class label, and y is a square matrix of pairwise feature correlations",
        B: "X contains only the predicted probabilities, and y stores the prior probabilities of every feature",
        C: "X stores class labels in its rows, and y stores the column names of the dataset",
        D: "X is a matrix whose columns correspond to individual feature attributes (x_1, x_2, ..., x_m), and y is a column vector containing class labels such as 0 and 1"
      },
      answer: "D",
      hintAr: {
        questionExplain: "السؤال بيسأل عن شكل تمثيل البيانات في مصنف `Naive Bayes` حسب `Slide 6`: إيه هي مصفوفة الخصائص `Feature Matrix (X)` وإيه هو متجه الهدف `Target Vector (y)`؟",
        conceptClue: "فكّر في جدول بيانات عادي للتصنيف: الأعمدة اللي بتوصف خصائص كل عينة (`x_1, x_2, ..., x_m`) بتتحط في أنهي رمز؟ والعمود الأخير اللي فيه تصنيف كل عينة (مثل `0` و `1` أو `Yes` و `No`) بيتحط في أنهي رمز؟",
        watchOut: "ما تبدّلش بين `X` و `y`، وتأكد إن `y` عبارة عن متجه عمودي `column vector` للتصنيفات مش مصفوفة ارتباطات!"
      },
      whyEn: "Slide 6 defines Feature Matrix X as a matrix whose columns correspond to individual feature attributes (x_1, x_2, ..., x_m), and Target Vector y as a column vector containing class labels such as 0 and 1.",
      explanationAr: {
        questionExplain: "السؤال بيختبر حفظك وفهمك لهيكل مجموعة البيانات `Dataset Structure` الموضح في `Slide 6`.",
        summary: "الاختيار الصحيح هو (D): مصفوفة الخصائص `Feature Matrix (X)` تمثل أعمدتها الخصائص الفردية `(x_1, x_2, ..., x_m)`، بينما متجه الهدف `Target Vector (y)` هو متجه عمودي يحتوي على تصنيفات الفئات مثل `0` و `1`.",
        details: [
          "كل صف في المصفوفة `X` يمثّل متجه خصائص لملاحظة واحدة `X = (x_1, x_2, ..., x_m)`، وكل عمود يمثل خاصية معينة.",
          "المتجه العمودي `y` يحمل التسمية الحقيقية `class label` المقابلة لكل صف (مثل `0` أو `1` في التصنيف الثنائي، أو `Yes` و `No`).",
          "الهدف هو حساب الاحتمال البعدي `posterior probability` وهو `P(y = yes | X)` باستخدام نظرية بايز."
        ],
        whyOthersWrong: "• الاختيار (A): خاطئ لأنه عكس معنى `X` و `y` ووصف `y` وصفاً غير صحيح كمصفوفة ارتباطات.\n• الاختيار (B): خاطئ لأن `X` و `y` يمثلان مدخلات وتصنيفات البيانات وليس مخرجات احتمالات.\n• الاختيار (C): خاطئ لأن `X` لا تخزن تصنيفات الفئات، و `y` لا تخزن أسماء الأعمدة."
      }
    },
    {
      num: 7,
      type: "mcq",
      questionEn: "Under the Naive Bayes conditional independence assumption, which expanded formula represents P(y = yes | X) for a feature vector X = (x_1, x_2, ..., x_m)?",
      options: {
        A: "[P(y) + Σ_{i=1}^m P(x_i | y)] / [Σ_{i=1}^m P(x_i)]",
        B: "[P(y) · Π_{i=1}^m P(x_i | y)] / [Π_{i=1}^m P(x_i)]",
        C: "[Π_{i=1}^m P(y | x_i)] / P(y)",
        D: "[P(X) · P(y)] / [Π_{i=1}^m P(x_i | y)]"
      },
      answer: "B",
      hintAr: {
        questionExplain: "السؤال عايز الصورة الموسّعة لقانون `Naive Bayes` لحساب `P(y = yes | X)` عند وجود `m` خاصية `x_1, x_2, ..., x_m` كما في `Slide 6`.",
        conceptClue: "افتكر إن الاحتمالات المستقلة شرطياً تُضرب في بعضها (رمز الضرب `Π`) مش تُجمع (`Σ`)! واكتب نظرية بايز `P(X|y)·P(y) / P(X)` ثم فكّ البسط والمقام.",
        watchOut: "خد بالك من فخ الجمع (`Σ`) بدل الضرب (`Π`)، ومن فخ قلب البسط والمقام أو عكس الشرط إلى `P(y | x_i)`!"
      },
      whyEn: "Applying conditional independence turns P(X|y) into Π_{i=1}^m P(x_i|y), giving P(y=yes|X) = [P(y) · Π_{i=1}^m P(x_i|y)] / [Π_{i=1}^m P(x_i)].",
      explanationAr: {
        questionExplain: "السؤال بيختبر قدرتك على تمييز الصيغة الرياضية الموسّعة لمصنف `Naive Bayes` في `Slide 6`.",
        summary: "الاختيار الصحيح هو (B): الصيغة الموسّعة هي `P(y = yes | X) = [P(y) · Π_{i=1}^m P(x_i | y)] / [Π_{i=1}^m P(x_i)]` حيث تُضرب الاحتمالات الشرطية للخصائص في الاحتمال القبلي للفئة.",
        details: [
          "نبدأ بصيغة بايز الأساسية: `P(y = yes | X) = [P(X | y) · P(y)] / P(X)`.",
          "بافتراض الاستقلال الشرطي للخصائص عند معرفة الفئة، يتفكك `P(X | y)` إلى حاصل ضرب `P(x_1 | y) · P(x_2 | y) · ... · P(x_m | y) = Π_{i=1}^m P(x_i | y)`.",
          "وفي المقام يُكتب `P(x_1) · P(x_2) · ... · P(x_m) = Π_{i=1}^m P(x_i)` كما في معادلة `Slide 6`."
        ],
        whyOthersWrong: "• الاختيار (A): خاطئ لأنه استبدل حاصل الضرب `Π` بعملية الجمع `Σ`، وهذا يخالف قاعدة ضرب الاحتمالات المستقلة.\n• الاختيار (C): خاطئ لأنه عكس الشرط إلى `P(y | x_i)` بدلاً من `P(x_i | y)` وقسم على `P(y)` بدلاً من الضرب فيه.\n• الاختيار (D): خاطئ لأنه قلب وضع `P(X)` و `Π P(x_i | y)` بين البسط والمقام."
      }
    },
    {
      num: 8,
      type: "mcq",
      questionEn: "Why can the denominator P(x_1)P(x_2)...P(x_m) be omitted in the Naive Bayes classification rule y = argmax_y P(y) Π_{i=1}^m P(x_i | y)?",
      options: {
        A: "Because P(x_1)P(x_2)...P(x_m) is always mathematically equal to 1",
        B: "Because the denominator depends strongly on the class label y and cancels out P(y)",
        C: "Because for a specific test instance, the denominator remains constant across all classes, so the posterior is proportional to the numerator and argmax selects the same class",
        D: "Because dropping the denominator automatically eliminates the zero-frequency problem"
      },
      answer: "C",
      hintAr: {
        questionExplain: "السؤال بيسأل ليه بنقدر نحذف المقام `P(x_1)P(x_2)...P(x_m)` في صيغة التناسب `Proportional Form` وقاعدة التصنيف `Argmax` في `Slide 7`.",
        conceptClue: "اسأل نفسك: لما بنحسب درجة كل فئة `y` لنفس عينة الاختبار `(x_1, ..., x_m)`، هل قيمة المقام بتتغير من فئة للتانية ولا ثابتة لكل الفئات؟",
        watchOut: "المقام مش بيساوي `1`، وحذفه ملوش أي علاقة بحل مشكلة الاحتمال الصفري! فكّر في خاصية الثبات عبر الفئات عند المقارنة."
      },
      whyEn: "Given a fixed feature vector (x_1, ..., x_m), the denominator does not depend on y and is identical for every class; therefore P(y|X) ∝ P(y) Π P(x_i|y) and maximizing the numerator finds the same winning class.",
      explanationAr: {
        questionExplain: "السؤال بيختبر فهمك لسبب حذف المقام في الصيغة التناسبية `Proportional Form` وقاعدة `Argmax` في `Slide 7`.",
        summary: "الاختيار الصحيح هو (C): لأن المقام `P(x_1)P(x_2)...P(x_m)` يظل ثابتاً بالنسبة لكل الفئات لعينة اختبار محددة، فيتناسب الاحتمال البعدي طردياً (`∝`) مع البسط، ويعطي `argmax` نفس الفئة الفائزة.",
        details: [
          "عند تصنيف عينة واحدة، نقارن `P(y = c_1 | X)` مع `P(y = c_2 | X)`، وبما أن جميعها مقسومة على نفس الرقم الموجب الثابت `P(X)`، فإن الترتيب النسبي لا يتغير عند حذفه.",
          "نحصل على الصيغة التناسبية: `P(y | x_1, ..., x_m) ∝ P(y) Π_{i=1}^m P(x_i | y)`.",
          "قاعدة التصنيف `Classification Rule (Argmax)` تختار الفئة: `y = argmax_y P(y) Π_{i=1}^m P(x_i | y)`."
        ],
        whyOthersWrong: "• الاختيار (A): خاطئ لأن المقام عادةً رقم صغير جداً أقل من `1` وليس مساوياً لـ `1`.\n• الاختيار (B): خاطئ لأن المقام لا يعتمد على الفئة `y` أصلاً ولا يختصر `P(y)`.\n• الاختيار (D): خاطئ لأن مشكلة الاحتمال الصفري تحدث في البسط بسبب وجود `P(x_i | y) = 0` وتُعالج بـ `Laplace Correction` وليس بحذف المقام."
      }
    },
    {
      num: 9,
      type: "mcq",
      questionEn: "In the 14-instance Play Tennis dataset (Slide 8, Table 1), what are the class prior probabilities P(Play = Yes) and P(Play = No), and which feature-value count equals zero?",
      options: {
        A: "P(Yes) = 9/14, P(No) = 5/14, and Count(Outlook = Overcast, Play = No) = 0",
        B: "P(Yes) = 5/14, P(No) = 9/14, and Count(Outlook = Sunny, Play = No) = 0",
        C: "P(Yes) = 7/14, P(No) = 7/14, and Count(Temp = Cool, Play = No) = 0",
        D: "P(Yes) = 10/14, P(No) = 4/14, and Count(Humidity = Normal, Play = No) = 0"
      },
      answer: "A",
      hintAr: {
        questionExplain: "السؤال بيسألك عن الأرقام الأساسية في جدول تكرارات مثال `Play Tennis` المكون من `14` صف في `Slide 8`: كام `Yes` وكام `No`؟ وأنهي خانة في الجدول متلونة بالأصفر عشان قيمتها صفر؟",
        conceptClue: "افتكر إن أغلب الأيام في الجدول لعبوا فيها تنس (`9` من `14`)، وإن في قيمة معينة لخاصية `Outlook` عمر ما كان معاها `Play = No`!",
        watchOut: "ما تعكسش `9/14` و `5/14`، ولا تخلط بين `Overcast` وبين `Sunny` أو `Normal` (اللي تكرارها مع `No` يساوي `1` مش `0`)."
      },
      whyEn: "Table 1 on Slide 8 shows 9 Yes instances (P(Yes) = 9/14), 5 No instances (P(No) = 5/14), and 0 occurrences of Outlook = Overcast when Play = No.",
      explanationAr: {
        questionExplain: "السؤال بيختبر إلمامك بجدول التكرارات (`Table 1`) لمجموعة بيانات `Play Tennis` في `Slide 8`.",
        summary: "الاختيار الصحيح هو (A): الاحتمالات القبلية هي `P(Yes) = 9/14` و `P(No) = 5/14`، والخانة الصفرية المظللة بالجدول هي `Count(Outlook = Overcast, Play = No) = 0`.",
        details: [
          "مجموع الصفوف = `14` صفاً، منها `9` حالات `Play = Yes` و `5` حالات `Play = No`.",
          "لخاصية `Outlook` مع `Yes`: `Sunny = 3`، `Overcast = 4`، `Rainy = 2` (المجموع `9`). ومع `No`: `Sunny = 3`، `Overcast = 0`، `Rainy = 2` (المجموع `5`).",
          "وجود `0` عند `(Overcast, No)` هو بالضبط المدخل الذي تستخدمه المحاضرة لاحقاً في `Slide 14` لشرح مشكلة الاحتمال الصفري و `Laplace Correction`."
        ],
        whyOthersWrong: "• الاختيار (B): خاطئ لأنه عكس الاحتمالين القبليين، وتكرار `(Sunny, No)` هو `3` وليس `0`.\n• الاختيار (C): خاطئ لأن الفئتين غير متساويتين (`9` مقابل `5`)، وتكرار `(Cool, No)` هو `1`.\n• الاختيار (D): خاطئ لأن التوزيع ليس `10/14` و `4/14`، وتكرار `(Normal, No)` هو `1` وليس `0`."
      }
    },
    {
      num: 10,
      type: "mcq",
      questionEn: "Using the Play Tennis frequency table (Slide 8: P(Yes)=9/14, Rainy|Yes=2/9, Hot|Yes=2/9, Normal|Yes=6/9, True|Yes=3/9), what is the unnormalized Naive Bayes score for Play = Yes on the query (Rainy, Hot, Normal, True)?",
      options: {
        A: "(3/9) × (2/9) × (3/9) × (6/9) × (9/14) ≈ 0.01058",
        B: "(2/9) × (2/9) × (6/9) × (3/9) × (9/14) ≈ 0.00705",
        C: "(2/14) × (2/14) × (6/14) × (3/14) × (9/14) ≈ 0.00121",
        D: "(2/9) + (2/9) + (6/9) + (3/9) + (9/14) ≈ 2.08730"
      },
      answer: "B",
      hintAr: {
        questionExplain: "السؤال بيطلب منك تحسب درجة فئة `Play = Yes` (بعد حذف المقام) لعينة الاختبار `(Outlook=Rainy, Temp=Hot, Humidity=Normal, Windy=True)` في `Slide 12`.",
        conceptClue: "اضرب الاحتمالات الشرطية الأربعة المعطاة (اللي مقام كل واحد منها `9` وهو عدد حالات `Yes`) في الاحتمال القبلي `P(Yes) = 9/14`.",
        watchOut: "ممنوع تقسم الاحتمالات الشرطية على `14` بدل `9`! وممنوع تجمع الاحتمالات بدل ما تضربها!"
      },
      whyEn: "Multiplying the four class-conditional likelihoods by the prior yields (2/9) × (2/9) × (6/9) × (3/9) × (9/14) = 648 / 91854 ≈ 0.00705.",
      explanationAr: {
        questionExplain: "السؤال بيختبر تطبيقك العملي لصيغة البسط في `Naive Bayes` على مثال `Play Tennis` في `Slide 12`.",
        summary: "الاختيار الصحيح هو (B): بحساب حاصل ضرب الاحتمالات الشرطية الأربعة في الاحتمال القبلي نحصل على `(2/9) × (2/9) × (6/9) × (3/9) × (9/14) ≈ 0.00705`.",
        details: [
          "كل احتمال شرطي `P(x_i | Yes)` مقامه هو عدد حالات `Yes` وهو `9`: `P(Rainy|Yes) = 2/9`، `P(Hot|Yes) = 2/9`، `P(Normal|Yes) = 6/9`، `P(True|Yes) = 3/9`.",
          "الاحتمال القبلي للفئة `Yes` هو `P(Yes) = 9/14`.",
          "الحساب: `(2 × 2 × 6 × 3 × 9) / (9 × 9 × 9 × 9 × 14) = 648 / 91854 ≈ 0.007055 ≈ 0.00705` وهو مطابق تماماً لـ `Slide 12`."
        ],
        whyOthersWrong: "• الاختيار (A): خاطئ لأنه استخدم تكرارات غير صحيحة (`3/9` لـ `Sunny` و `3/9` لـ `High` و `6/9` لـ `False`).\n• الاختيار (C): خاطئ لأنه قسم التكرارات الشرطية على إجمالي العينات `14` بدلاً من عدد حالات الفئة `9`.\n• الاختيار (D): خاطئ لأنه جمع الاحتمالات بدلاً من ضربها، فأعطى قيمة أكبر من `1`."
      }
    },
    {
      num: 11,
      type: "mcq",
      questionEn: "For the Play Tennis test query (Outlook = Rainy, Temp = Hot, Humidity = Normal, Windy = True), which product represents the unnormalized score for Play = No (Slide 13), and what is the classifier's final prediction?",
      options: {
        A: "(3/5) × (2/5) × (4/5) × (2/5) × (5/14); predicts Play = No",
        B: "(2/5) × (2/5) × (1/5) × (3/5) × (5/14); predicts Play = No",
        C: "(0/5) × (2/5) × (1/5) × (3/5) × (5/14) = 0; predicts Play = Yes",
        D: "(2/5) × (2/5) × (1/5) × (3/5) × (5/14); predicts Play = Yes because the Play = Yes score (0.00705) is higher"
      },
      answer: "D",
      hintAr: {
        questionExplain: "السؤال بيكمل مثال `Play Tennis` في `Slide 13`: إيه هو حاصل الضرب الصحيح لفئة `Play = No` لنفس العينة `(Rainy, Hot, Normal, True)`، وإيه التوقع النهائي بعد المقارنة مع درجة `Play = Yes` (`0.00705`)؟",
        conceptClue: "راجع جدول التكرارات لحالات `Play = No` (وعددها `5`): `Rainy = 2`، `Hot = 2`، `Normal = 1`، `True = 3`، والاحتمال القبلي `5/14`. احسب الناتج وقارنه بـ `0.00705`!",
        watchOut: "العينة فيها `Outlook = Rainy` مش `Overcast`، يعني مفيش صفر في البسط هنا! وركّز مين الأكبر بين `Yes` و `No`."
      },
      whyEn: "For Play = No, the product is (2/5) × (2/5) × (1/5) × (3/5) × (5/14); its value is smaller than the Play = Yes score (0.00705), so Naive Bayes predicts Play = Yes.",
      explanationAr: {
        questionExplain: "السؤال بيختبر حساب درجة فئة `Play = No` ومقارنتها بدرجة `Play = Yes` لاتخاذ القرار النهائي في `Slides 12–13`.",
        summary: "الاختيار الصحيح هو (D): حاصل الضرب لفئة `Play = No` هو `(2/5) × (2/5) × (1/5) × (3/5) × (5/14)`، وبما أن نتيجته أقل من درجة `Play = Yes` (`0.00705`) فإن المصنف يتوقع `Play = Yes`.",
        details: [
          "من جدول `Slide 8` لفئة `No` (إجمالي `5` حالات): `P(Rainy|No) = 2/5`، `P(Hot|No) = 2/5`، `P(Normal|No) = 1/5`، `P(True|No) = 3/5`، و `P(No) = 5/14`.",
          "ملاحظة حسابية دقيقة: الحساب الدقيق لحاصل الضرب هو `60 / 8750 ≈ 0.00686`، بينما طُبع في `Slide 13` الرقم `0.00137` (ناتج نسيان الضرب في بسط الـ `5` في `5/14`).",
          "في كلتا الحالتين (`0.00705 > 0.00686` وأيضاً `0.00705 > 0.00137`)، درجة `Play = Yes` هي الأعلى، وبالتالي القرار النهائي هو `Play = Yes`."
        ],
        whyOthersWrong: "• الاختيار (A): خاطئ لأنه استخدم تكرارات خاطئة (`Sunny = 3`، `High = 4`، `False = 2`) وتوقع `No`.\n• الاختيار (B): خاطئ لأنه كتب حاصل الضرب الصحيح لكنه اختار `Play = No` بالخطأ رغم أن درجة `Yes` (`0.00705`) أكبر.\n• الاختيار (C): خاطئ لأنه وضع `0/5` وكأن `Outlook` كانت `Overcast` بينما العينة المطلوبة هي `Rainy` وتكرارها `2/5`."
      }
    },
    {
      num: 12,
      type: "mcq",
      questionEn: "Why is a single zero conditional probability such as P(Overcast | No) = 0 problematic in a Naive Bayes model with many features?",
      options: {
        A: "It causes division by zero in the Bayes' theorem denominator P(X)",
        B: "It makes the prior probability P(No) automatically equal to 1",
        C: "Because Naive Bayes multiplies all feature likelihoods together, a single zero value forces the entire class probability product to become zero",
        D: "It converts all categorical features into continuous numerical features"
      },
      answer: "C",
      hintAr: {
        questionExplain: "السؤال بيسأل ليه وجود احتمال شرطي واحد قيمته صفر (زي `P(Overcast | No) = 0`) بيعمل مشكلة خطيرة في مصنف `Naive Bayes` خاصة لما يكون فيه خصائص كتير (`Slide 14`).",
        conceptClue: "افتكر العملية الحسابية اللي بتربط الاحتمالات الشرطية للخصائص ببعضها في قانون `Naive Bayes`: إيه اللي بيحصل لما تضرب `20` رقم موجب في رقم واحد قيمته `0`؟",
        watchOut: "الصفر هنا موجود في البسط (`P(x_i | C)`) مش في المقام، يعني المشكلة مش قسمة على صفر!"
      },
      whyEn: "Because Naive Bayes computes the product of all feature likelihoods and the prior, a single zero factor wipes out all other evidence and forces the entire class score to zero.",
      explanationAr: {
        questionExplain: "السؤال بيختبر فهمك لمشكلة الاحتمال الصفري (`Zero-frequency problem`) الموضحة في `Slide 14`.",
        summary: "الاختيار الصحيح هو (C): لأن `Naive Bayes` يضرب جميع الاحتمالات الشرطية للخصائص في بعضها، فإن وجود قيمة صفرية واحدة يصفّر حاصل الضرب بالكامل ويلغي تأثير كل الخصائص الأخرى.",
        details: [
          "في بيانات التدريب قد لا تظهر قيمة خاصية معينة مع فئة ما لمجرد صغر العينة (مثل عدم ظهور `Overcast` مع `Play = No`).",
          "عند التقييم على عينة جديدة تحتوي تلك القيمة، يُضرب الصفر في باقي الاحتمالات، فيصبح `Score(C) = P(C) × ... × 0 × ... = 0` مهما كانت بقية الأدلة قوية لصالح تلك الفئة.",
          "لحل هذه المشكلة نستخدم `Laplace Correction` (تنعيم لابلاس / `Add-one smoothing`) لإضافة قيمة صغيرة (عادةً `1`) لعدادات البسط مع تعديل المقام."
        ],
        whyOthersWrong: "• الاختيار (A): خاطئ لأن الصفر يظهر في بسط الاحتمال الشرطي `P(x_i | C)` وليس قسمة على صفر في المقام.\n• الاختيار (B): خاطئ لأن الاحتمال القبلي `P(No)` يعتمد على تكرار الفئة في البيانات ولا يتغير إلى `1`.\n• الاختيار (D): خاطئ لأن وجود تكرار صفري لا يغيّر نوع الخصائص من فئوية إلى عددية."
      }
    },
    {
      num: 13,
      type: "mcq",
      questionEn: "What is the Laplace correction (add-one smoothing) formula for estimating P(x_i | C), and what does K represent?",
      options: {
        A: "P(x_i | C) = (Count(x_i, C) + 1) / (Count(C) + K), where K is the number of possible distinct values of that feature",
        B: "P(x_i | C) = (Count(x_i, C) + 1) / (Count(C) + 1), where 1 is added only once to the denominator regardless of the feature",
        C: "P(x_i | C) = (Count(x_i, C) + K) / (Count(C) + 1), where K is the total number of training samples",
        D: "P(x_i | C) = Count(x_i, C) / (Count(C) + K), where K is the number of target classes"
      },
      answer: "A",
      hintAr: {
        questionExplain: "السؤال بيسأل عن الصيغة الرياضية الدقيقة لتنعيم لابلاس `Laplace correction` (أو `add-one smoothing`) في `Slide 22`، ومعنى الرمز `K` في المقام.",
        conceptClue: "إحنا بنضيف `1` لكل قيمة ممكنة للخاصية في البسط؛ فلو الخاصية ليها `K` قيم مختلفة (زي `Sunny, Overcast, Rainy` فـ `K = 3`)، لازم نضيف كام للمقام عشان مجموع الاحتمالات لكل قيم الخاصية يفضل يساوي `1`؟",
        watchOut: "احذر تخلط بين `K` (عدد القيم الممكنة للخاصية نفسها) وبين عدد الفئات أو إجمالي عدد الصفوف في البيانات!"
      },
      whyEn: "Add-one smoothing adds 1 to every feature-value count in the numerator and adds K (the number of possible values of that feature) to Count(C) in the denominator so probabilities remain properly normalized.",
      explanationAr: {
        questionExplain: "السؤال بيختبر قانون `Laplace Correction` ومعنى كل رمز فيه كما ورد في `Slide 22`.",
        summary: "الاختيار الصحيح هو (A): القانون هو `P(x_i | C) = (Count(x_i, C) + 1) / (Count(C) + K)`، حيث `Count(x_i, C)` عدد مرات ظهور قيمة الخاصية في الفئة `C`، و `Count(C)` إجمالي مشاهدات الفئة `C`، و `K` عدد القيم الممكنة لتلك الخاصية.",
        details: [
          "لأننا أضفنا `+1` لكل قيمة من القيم الممكنة وعددها `K`، يزداد مجموع العدادات بمقدار `K`، ولذلك نضيف `+K` في المقام حتى يظل `Σ P(x_i | C) = 1`.",
          "في مثال `Outlook` (`Slide 22`): القيم الممكنة هي `Sunny` و `Overcast` و `Rainy`، إذن `K = 3`.",
          "لاحظ أن تنعيم لابلاس يُطبَّق على جميع قيم الخاصية في الفئة (سواء كان عدّادها صفراً أم لا) وليس على الخانة الصفرية فقط."
        ],
        whyOthersWrong: "• الاختيار (B): خاطئ لأن إضافة `1` فقط للمقام تجعل مجموع الاحتمالات للقيم `K` أكبر من `1`.\n• الاختيار (C): خاطئ لأنه بدّل مكان `1` و `K` وعرّف `K` خطأً بأنها إجمالي عينات التدريب.\n• الاختيار (D): خاطئ لأنه لم يضف `+1` في البسط (فلا يحل مشكلة الصفر!) كما عرّف `K` خطأً بأنها عدد الفئات."
      }
    },
    {
      num: 14,
      type: "mcq",
      questionEn: "In the 10-observation Naive Bayes solved problem (Slides 20–21: Play=Yes has 6 total with Sunny=1; Play=No has 4 total with Sunny=3), what are the class scores and normalized posterior probabilities for Outlook = Sunny?",
      options: {
        A: "Score(Yes) = 0.6, Score(No) = 0.4; normalized P(Yes|Sunny) = 60%, P(No|Sunny) = 40% → predicts Yes",
        B: "Score(Yes) = 0.1, Score(No) = 0.3; normalized P(Yes|Sunny) = 25%, P(No|Sunny) = 75% → predicts No",
        C: "Score(Yes) = 0.1667, Score(No) = 0.7500; normalized P(Yes|Sunny) = 18.2%, P(No|Sunny) = 81.8% → predicts No",
        D: "Score(Yes) = 0.3, Score(No) = 0.1; normalized P(Yes|Sunny) = 75%, P(No|Sunny) = 25% → predicts Yes"
      },
      answer: "B",
      hintAr: {
        questionExplain: "السؤال بيختبر المسألة المحلولة الأولى في `Slides 20–21` على `10` مشاهدات بخاصية `Outlook` فقط، لما تكون عينة الاختبار `Outlook = Sunny`.",
        conceptClue: "امشِ بالخطوات الأربعة: (1) `P(Yes) = 6/10` و `P(No) = 4/10`، (2) `P(Sunny|Yes) = 1/6` و `P(Sunny|No) = 3/4`، (3) اضرب كل `Prior × Likelihood`، (4) اعمل تطبيع `Normalization` بقسمة كل درجة على مجموع الدرجتين!",
        watchOut: "اوعى تكتفي بالـ `Prior` لوحده أو بالـ `Likelihood` لوحده بدون ما تضربهم في بعض!"
      },
      whyEn: "Score(Yes) = (6/10)×(1/6) = 0.1 and Score(No) = (4/10)×(3/4) = 0.3; normalizing gives P(Yes|Sunny) = 0.1/0.4 = 0.25 (25%) and P(No|Sunny) = 0.3/0.4 = 0.75 (75%), predicting Play = No.",
      explanationAr: {
        questionExplain: "السؤال بيختبر حلك للمسألة المحلولة ذات العشر مشاهدات (`Outlook = Sunny`) خطوة بخطوة كما في `Slides 20–21`.",
        summary: "الاختيار الصحيح هو (B): الدرجتان هما `Score(Yes) = 0.1` و `Score(No) = 0.3`، وبعد التطبيع يصبح `P(Yes | Sunny) = 25%` و `P(No | Sunny) = 75%` فيتوقع النموذج `Play = No`.",
        details: [
          "الخطوة 1 (الاحتمالات القبلية): `P(Yes) = 6/10 = 0.6` و `P(No) = 4/10 = 0.4`.",
          "الخطوة 2 (الاحتمالات الشرطية): `P(Sunny | Yes) = 1/6 ≈ 0.1667` و `P(Sunny | No) = 3/4 = 0.75`.",
          "الخطوة 3 (درجات الفئات): `Score(Yes) = (6/10) × (1/6) = 0.1`، و `Score(No) = (4/10) × (3/4) = 0.3`.",
          "الخطوة 4 (التطبيع والتوقع): `P(Yes | Sunny) = 0.1 / (0.1 + 0.3) = 0.25`، و `P(No | Sunny) = 0.3 / (0.1 + 0.3) = 0.75`، إذن التوقع هو `Play = No` باحتمال بعدي `75%`."
        ],
        whyOthersWrong: "• الاختيار (A): خاطئ لأنه استخدم الاحتمالات القبلية فقط (`0.6` و `0.4`) وتجاهل الاحتمال الشرطي لـ `Sunny`.\n• الاختيار (C): خاطئ لأنه استخدم الـ `Likelihoods` فقط (`1/6` و `3/4`) وتجاهل ضربها في الـ `Priors`.\n• الاختيار (D): خاطئ لأنه عكس نتيجتي `Yes` و `No`."
      }
    },
    {
      num: 15,
      type: "mcq",
      questionEn: "In the 10-observation dataset (Slides 22–23: Count(Yes)=6 with Overcast=3; Count(No)=4 with Overcast=0; K=3 for Outlook), what are the Laplace-smoothed likelihoods P(Overcast | Yes) and P(Overcast | No)?",
      options: {
        A: "P(Overcast | Yes) = 3/6 = 0.5000 and P(Overcast | No) = 1/7 = 0.1429",
        B: "P(Overcast | Yes) = 4/7 = 0.5714 and P(Overcast | No) = 1/5 = 0.2000",
        C: "P(Overcast | Yes) = 4/8 = 0.5000 and P(Overcast | No) = 1/6 = 0.1667",
        D: "P(Overcast | Yes) = 4/9 = 0.4444 and P(Overcast | No) = 1/7 = 0.1429"
      },
      answer: "D",
      hintAr: {
        questionExplain: "السؤال بيطلب حساب الاحتمالين الشرطيين المُنعَّمين بتنعيم لابلاس `P(Overcast | Yes)` و `P(Overcast | No)` في المسألة المحلولة (`Slides 22–23`) حيث `K = 3`.",
        conceptClue: "طبّق القانون `(Count(x_i, C) + 1) / (Count(C) + K)` على الفئتين معاً (`Yes` و `No`) مش على الفئة اللي فيها صفر بس! تذكر إن `Count(Yes) = 6` و `Count(No) = 4` و `K = 3`.",
        watchOut: "أشهر غلطة هنا إن الطالب يطبّق التنعيم على `No` فقط ويسيب `Yes` على `3/6`، أو يضيف `1` أو `2` للمقام بدل `K = 3`!"
      },
      whyEn: "Applying (Count(x_i, C) + 1)/(Count(C) + K) with K = 3 to both classes gives P(Overcast|Yes) = (3+1)/(6+3) = 4/9 ≈ 0.4444 and P(Overcast|No) = (0+1)/(4+3) = 1/7 ≈ 0.1429.",
      explanationAr: {
        questionExplain: "السؤال بيختبر تطبيقك الدقيق لقانون `Laplace Correction` على الفئتين في مثال `Outlook = Overcast` (`Slides 22–23`).",
        summary: "الاختيار الصحيح هو (D): بعد تنعيم لابلاس مع `K = 3` يصبح `P(Overcast | Yes) = (3 + 1)/(6 + 3) = 4/9 ≈ 0.4444` و `P(Overcast | No) = (0 + 1)/(4 + 3) = 1/7 ≈ 0.1429`.",
        details: [
          "عدد القيم الممكنة لخاصية `Outlook` هو `K = 3` (`Sunny`, `Overcast`, `Rainy`).",
          "لفئة `Yes`: نضيف `+1` للعداد (`3 + 1 = 4`) ونضيف `+3` لمجموع الفئة (`6 + 3 = 9`) فنحصل على `4/9 ≈ 0.4444`.",
          "لفئة `No`: نضيف `+1` للعداد (`0 + 1 = 1`) ونضيف `+3` لمجموع الفئة (`4 + 3 = 7`) فنحصل على `1/7 ≈ 0.1429` بدلاً من الصفر."
        ],
        whyOthersWrong: "• الاختيار (A): خاطئ لأنه لم يطبّق تنعيم لابلاس على فئة `Yes` وتركها `3/6 = 0.5`.\n• الاختيار (B): خاطئ لأنه أضاف `1` فقط للمقام بدلاً من `K = 3` (`6+1=7` و `4+1=5`).\n• الاختيار (C): خاطئ لأنه أضاف `2` (عدد الفئات) للمقام بدلاً من `K = 3` (عدد قيم الخاصية)."
      }
    },
    {
      num: 16,
      type: "mcq",
      questionEn: "Continuing the Outlook = Overcast Laplace-smoothing example (Slides 23–24: P(Yes)=0.6, P(No)=0.4, smoothed likelihoods 4/9 and 1/7), what are the recalculated scores and normalized posteriors?",
      options: {
        A: "Score(Yes) = 0.3000, Score(No) = 0.0000; P(Yes|Overcast) = 100%, P(No|Overcast) = 0%",
        B: "Score(Yes) = 0.4444, Score(No) = 0.1429; P(Yes|Overcast) ≈ 75.67%, P(No|Overcast) ≈ 24.33%",
        C: "Score(Yes) ≈ 0.2667, Score(No) ≈ 0.0571; P(Yes|Overcast) ≈ 82.35%, P(No|Overcast) ≈ 17.65% → predicts Play = Yes",
        D: "Score(Yes) ≈ 0.1778, Score(No) ≈ 0.0857; P(Yes|Overcast) ≈ 67.48%, P(No|Overcast) ≈ 32.52% → predicts Play = Yes"
      },
      answer: "C",
      hintAr: {
        questionExplain: "السؤال بيسأل عن الخطوتين الأخيرتين (Step 3 و Step 4) في مسألة `Outlook = Overcast` بعد تنعيم لابلاس (`Slides 23–24`): الدرجات المُعاد حسابها والاحتمالات البعدية المُطبَّعة.",
        conceptClue: "اضرب `0.6 × (4/9)` لتحصل على `Score(Yes)`، واضرب `0.4 × (1/7)` لتحصل على `Score(No)`، وبعدين اقسم كل درجة على مجموع الدرجتين عشان تطلع النسب المئوية!",
        watchOut: "لا تنسَ الضرب في الـ `Priors` (`0.6` و `0.4`)، ولا تخلط بين النتائج قبل التنعيم (`100%` مقابل `0%`) والنتائج بعد التنعيم!"
      },
      whyEn: "Score(Yes) = 0.6 × (4/9) ≈ 0.2667 and Score(No) = 0.4 × (1/7) ≈ 0.0571; normalizing gives P(Yes|Overcast) ≈ 0.8235 (82.35%) and P(No|Overcast) ≈ 0.1765 (17.65%), predicting Play = Yes.",
      explanationAr: {
        questionExplain: "السؤال بيختبر استكمال حساب درجات الفئات والتطبيع في مثال `Laplace Correction` (`Slides 23–24`).",
        summary: "الاختيار الصحيح هو (C): الدرجتان بعد التنعيم هما `Score(Yes) = 0.6 × (4/9) ≈ 0.2667` و `Score(No) = 0.4 × (1/7) ≈ 0.0571`، وبعد التطبيع تصبح `P(Yes | Overcast) ≈ 82.35%` و `P(No | Overcast) ≈ 17.65%` ويتوقع النموذج `Play = Yes`.",
        details: [
          "حساب الدرجات: `Score(Yes) = 0.6 × (4/9) = 2.4/9 ≈ 0.2667`، و `Score(No) = 0.4 × (1/7) = 0.4/7 ≈ 0.0571`.",
          "التطبيع الدقيق: `P(Yes | Overcast) = (4/15) / (4/15 + 2/35) = 28 / 34 ≈ 0.8235` أي `82.35%`، و `P(No | Overcast) = 6 / 34 ≈ 0.1765` أي `17.65%`.",
          "الفائدة العملية: اختفى الصفر القاتل من فئة `No`، مع بقاء التوقع السليم `Play = Yes` بأغلبية واضحة (`82.35%`)."
        ],
        whyOthersWrong: "• الاختيار (A): خاطئ لأن هذه هي النتائج قبل تطبيق تنعيم لابلاس (`Step 1` في `Slide 22`).\n• الاختيار (B): خاطئ لأنه طبّع الـ `smoothed likelihoods` مباشرةً بدون ضربها في `P(Yes) = 0.6` و `P(No) = 0.4`.\n• الاختيار (D): خاطئ لأنه عكس الاحتمالين القبليين فحسب `0.4 × (4/9)` و `0.6 × (1/7)`."
      }
    },
    {
      num: 17,
      type: "mcq",
      questionEn: "How does Lecture 04 (Slide 15) classify input feature types and illustrate each category?",
      options: {
        A: "Two main types: Categorical (e.g., car models like Honda, Mazda, Volvo) and Numerical, subdivided into Discrete (countable, e.g., number of children: 10, 30) and Continuous (measurable, e.g., body weight: 75.55, 96.25)",
        B: "Two main types: Binary and Textual, where body weight is categorical and car models are continuous",
        C: "Three independent types where Discrete features are a sub-type of Categorical features rather than Numerical features",
        D: "A single unified numerical type because Naive Bayes treats categorical and continuous inputs with the exact same rule"
      },
      answer: "A",
      hintAr: {
        questionExplain: "السؤال بيسألك عن تصنيف أنواع الخصائص `Feature Types` وأمثلة كل نوع في `Slide 15`.",
        conceptClue: "افتكر التقسيم الهرمي: نوعان رئيسيان (`Categorical` و `Numerical`)، والنوع العددي بينقسم بدوره لفرعين: متقطع قابل للعدّ `Discrete` ومستمر قابل للقياس `Continuous`.",
        watchOut: "خد بالك إن `Slide 15` بيأكد كمان إن قواعد `Naive Bayes` بتتغير وتعتمد على نوع الخصائص الداخلة للمصنف!"
      },
      whyEn: "Slide 15 divides features into Categorical (e.g., car models Honda, Mazda, Volvo) and Numerical, with Numerical split into Discrete (countable, e.g., number of children) and Continuous (measurable, e.g., body weight 75.55, 96.25).",
      explanationAr: {
        questionExplain: "السؤال بيختبر فهمك لتصنيف أنواع الخصائص وأمثلتها في `Slide 15`.",
        summary: "الاختيار الصحيح هو (A): تنقسم الخصائص إلى نوعين رئيسيين هما الفئوية `Categorical` (مثل موديلات السيارات `Honda, Mazda, Volvo`) والعددية `Numerical` التي تتفرع إلى متقطعة `Discrete` (قيم قابلة للعدّ مثل عدد الأطفال) ومستمرة `Continuous` (قيم قابلة للقياس مثل وزن الجسم `75.55, 96.25`).",
        details: [
          "الخصائص الفئوية `Categorical Features`: تعبّر عن صفات أو فئات اسمية مثل `Honda, Mazda, Volvo` أو `Sunny, Overcast, Rainy`.",
          "الخصائص العددية المتقطعة `Discrete`: قيم قابلة للعدّ `countable values` مثل عدد الأطفال (`10, 30, ...`).",
          "الخصائص العددية المستمرة `Continuous`: قيم قابلة للقياس `measurable values` تأخذ كسوراً مثل وزن الجسم (`75.55, 96.25`).",
          "اعتماد الخوارزمية (`Algorithm Dependency`): قواعد حساب الاحتمال في `Naive Bayes` تعتمد على نوع الخصائص الداخلة."
        ],
        whyOthersWrong: "• الاختيار (B): خاطئ لأنه عكس أمثلة الفئوية والمستمرة وغيّر التصنيف الرئيسي.\n• الاختيار (C): خاطئ لأن `Discrete` فرع من الخصائص العددية `Numerical` وليس من الفئوية `Categorical`.\n• الاختيار (D): خاطئ لأن `Slide 15` يشدد على أن قواعد مصنف `Naive Bayes` تعتمد على نوع الخاصية."
      }
    },
    {
      num: 18,
      type: "mcq",
      questionEn: "When input features are numerical, how does Gaussian Naive Bayes compute feature probabilities (Slides 16–17)?",
      options: {
        A: "It counts exact occurrences of every decimal number and applies add-one Laplace smoothing",
        B: "It assumes the numerical feature follows a Gaussian (normal) distribution, computes its mean m = (1/n)Σx_i and variance σ² = (1/n)Σ(x_i - m)², and evaluates f(x) = [1 / (√(2π) σ)] · exp(-(x - m)² / (2σ²))",
        C: "It discards all numerical columns and classifies solely using the remaining categorical attributes",
        D: "It computes f(x) = (x - m) / σ and directly uses that z-score as the conditional probability"
      },
      answer: "B",
      hintAr: {
        questionExplain: "السؤال بيسأل إزاي `Naive Bayes` بيتعامل مع الخصائص العددية `numerical features` زي درجة الحرارة أو الوزن أو الطول حسب `Slides 16–17`.",
        conceptClue: "بدل العدّ المباشر للتكرارات، بنفترض توزيع احتمالي شهير اسمه `Gaussian (normal) distribution`، بنحسب له المتوسط `m` والانحراف المعياري `σ`، وبنعوض في دالة كثافة الاحتمال `PDF`.",
        watchOut: "خلي بالك من الصيغة الدقيقة لدالة `Gaussian PDF`: في المقام `√(2π) σ`، وفي الأس `-((x - m)²) / (2σ²)`!"
      },
      whyEn: "Gaussian Naive Bayes assumes numerical features follow a normal distribution parameterized by mean m and standard deviation σ, and evaluates the Gaussian PDF f(x) = (1/(√(2π)σ)) exp(-(x-m)²/(2σ²)).",
      explanationAr: {
        questionExplain: "السؤال بيختبر فهمك لطريقة تعامل `Gaussian Naive Bayes` مع الخصائص العددية ومعادلات المتوسط والتباين ودالة الكثافة الاحتمالية في `Slides 16–17`.",
        summary: "الاختيار الصحيح هو (B): يفترض المصنف أن الخاصية العددية تتبع التوزيع الغاوسي (الطبيعي) `Gaussian distribution`، ويحسب المتوسط `m` والتباين `σ²`، ثم يعوض في دالة كثافة الاحتمال `f(x) = [1 / (√(2π) σ)] · exp(-(x - m)² / (2σ²))`.",
        details: [
          "المتوسط الحسابي `Mean (m)`: يُحسب بالقانون `m = (1/n) Σ_{i=1}^n x_i` لكل فئة على حدة.",
          "التباين `Variance (σ²)` والانحراف المعياري `Standard Deviation (σ)`: يُحسب التباين بالقانون `σ² = (1/n) Σ_{i=1}^n (x_i - m)²`، ثم نأخذ الجذر التربيعي لإيجاد `σ`.",
          "بالتعويض بقيمة الخاصية `x` في معادلة `Gaussian PDF` نحصل على قيمة الكثافة `f(x)` المستخدمة كاحتمال شرطي لتلك الخاصية داخل الفئة."
        ],
        whyOthersWrong: "• الاختيار (A): خاطئ لأن عدّ التكرار الدقيق للأرقام العشرية المستمرة غير عملي (معظم القيم الجديدة لم تظهر بنفس الرقم تماماً).\n• الاختيار (C): خاطئ لأن `Naive Bayes` لا يحذف الخصائص العددية بل يدمجها عبر `PDF`.\n• الاختيار (D): خاطئ لأن `(x - m)/σ` هو قيمة الـ `z-score` (قد تكون سالبة أو أكبر من `1`) وليست دالة الكثافة الغاوسية."
      }
    },
    {
      num: 19,
      type: "mcq",
      questionEn: "In the mixed-feature Play Tennis example (Slides 16, 18–19) for the query (Outlook = Sunny, Temp = 66, Humidity = 90, Windy = True), how is the numerator for Play = Yes constructed?",
      options: {
        A: "By applying the Gaussian PDF to all four features, including Outlook and Windy",
        B: "By replacing Temp = 66 and Humidity = 90 with simple frequency ratios 66/100 and 90/100",
        C: "By multiplying only the two Gaussian PDFs for Temp and Humidity and ignoring Outlook, Windy, and P(Yes)",
        D: "By multiplying frequency-based likelihoods for categorical features P(Sunny|Yes) and P(True|Yes) with Gaussian PDF values f_Temp,Yes(66) and f_Humidity,Yes(90) and the prior P(Yes)"
      },
      answer: "D",
      hintAr: {
        questionExplain: "السؤال بيتكلم عن المثال المختلط في `Slides 18–19` لما يكون عندنا خصائص فئوية (`Outlook = Sunny`, `Windy = True`) وخصائص عددية (`Temp = 66`, `Humidity = 90`) في نفس المسألة.",
        conceptClue: "كل خاصية بتتحسب حسب نوعها: الفئوية بنسبة تكرارها جوه الفئة (`2/9` و `3/9`)، والعددية بدالة `Gaussian PDF` باستخدام متوسطها وانحرافها المعياري جوه الفئة، وبعدين بنضرب الكل مع `P(Yes)`!",
        watchOut: "ما ينفعش نطبق `Gaussian PDF` على خاصية نصية زي `Sunny`، وما ينفعش نهمل الخاصيتين الفئويتين أو الاحتمال القبلي `P(Yes)`!"
      },
      whyEn: "Slide 19 multiplies categorical probabilities P(Sunny|Yes)=2/9 and P(True|Yes)=3/9 with Gaussian densities f:Temp_Yes(66) (m=68.6, σ=2.65) and f:Humidity_Yes(90) (m=72, σ=5.06), times the prior P(Yes)=9/14.",
      explanationAr: {
        questionExplain: "السؤال بيختبر فهمك لكيفية دمج الخصائص الفئوية والعددية معاً في معادلة `Naive Bayes` كما في `Slides 18–19`.",
        summary: "الاختيار الصحيح هو (D): نضرب الاحتمالات التكرارية للخصائص الفئوية `P(Sunny | Yes)` و `P(True | Yes)` في قيم دالة الكثافة الغاوسية للخصائص العددية `f:Temp_Yes(66)` و `f:Humidity_Yes(90)` ثم نضربها في الاحتمال القبلي `P(Yes)`.",
        details: [
          "من جدول `Slide 18` لفئة `Yes`: للخصائص الفئوية `P(Sunny | Yes) = 2/9` و `P(True | Yes) = 3/9`.",
          "وللخصائص العددية في فئة `Yes`: درجة الحرارة لها `m = 68.6` و `σ = 2.65`، والرطوبة لها `m = 72` و `σ = 5.06`.",
          "المعادلة في `Slide 19` تجمعها في حاصل ضرب واحد: `(2/9) × f_Temp,Yes(66) × f_Humidity,Yes(90) × (3/9) × (9/14)`."
        ],
        whyOthersWrong: "• الاختيار (A): خاطئ لأن `Outlook` و `Windy` خصائص فئوية لا تملك متوسطاً وانحرافاً معيارياً لحساب `Gaussian PDF`.\n• الاختيار (B): خاطئ لأن `66/100` و `90/100` ليست احتمالات شرطية ولا تعتمد على توزيع البيانات داخل الفئة.\n• الاختيار (C): خاطئ لأن حذف الخصائص الفئوية والاحتمال القبلي يفقد جزءاً أساسياً من الأدلة ويخالف معادلة `Naive Bayes`."
      }
    },
    {
      num: 20,
      type: "mcq",
      questionEn: "In the Gaussian height classification problem (Slide 25), given observed height x = 180 cm and Class A parameters μ_A = 170 cm and σ_A = 10 cm, what are the simplified exponent and the Gaussian density f(180 | A)?",
      options: {
        A: "Exponent = -1.0 and f(180 | A) ≈ 0.014676",
        B: "Exponent = -2.0 and f(180 | A) ≈ 0.005399",
        C: "Exponent = -0.5 and f(180 | A) = (1 / 25.0663) · e^(-0.5) ≈ 0.024197",
        D: "Exponent = +0.5 and f(180 | A) ≈ 0.065774"
      },
      answer: "C",
      hintAr: {
        questionExplain: "السؤال بيطلب حساب الأس المُبسَّط وكثافة التوزيع الغاوسي `f(180 | A)` في المسألة المحلولة للطول (`Slide 25`) حيث `x = 180`، `μ_A = 170`، `σ_A = 10`.",
        conceptClue: "احسب الأس أولاً: `-((180 - 170)²) / (2 × 10²) = -100 / 200`، وكمان `10 × √(2π) ≈ 10 × 2.50663 = 25.0663`. ركّز على الإشارة السالبة في الأس!",
        watchOut: "اوعى تنسى معامل `2` في مقام الأس (`2σ²` مش `σ²`)، واوعى تنسى الإشارة السالبة قبل الكسر في الأس!"
      },
      whyEn: "The exponent is -(180-170)²/(2×10²) = -100/200 = -0.5, and 10√(2π) ≈ 25.0663, so f(180|A) = (1/25.0663) e^(-0.5) ≈ 0.024197.",
      explanationAr: {
        questionExplain: "السؤال بيختبر تطبيقك العددي لقانون `Gaussian PDF` على فئة `Class A` في `Slide 25`.",
        summary: "الاختيار الصحيح هو (C): الأس المُبسَّط هو `-0.5`، وقيمة دالة الكثافة هي `f(180 | A) = (1 / 25.0663) · e^(-0.5) ≈ 0.024197`.",
        details: [
          "الفرق عن المتوسط: `x - μ_A = 180 - 170 = 10` (أي انحراف معياري واحد فقط فوق المتوسط).",
          "تبسيط الأس: `-((180 - 170)²) / (2 × 10²) = -100 / 200 = -0.5`.",
          "حساب معامل التطبيع: `σ_A √(2π) = 10 × 2.50663 = 25.0663`.",
          "النتيجة النهائية: `(1 / 25.0663) × e^(-0.5) ≈ 0.039894 × 0.60653 ≈ 0.024197`."
        ],
        whyOthersWrong: "• الاختيار (A): خاطئ لأنه نسي الضرب في `2` في مقام الأس (`-100/100 = -1.0`).\n• الاختيار (B): خاطئ لأنه حسب أساً خاطئاً (`-2.0`).\n• الاختيار (D): خاطئ لأنه وضع إشارة موجبة `+0.5` في الأس بدلاً من السالبة `-0.5`."
      }
    },
    {
      num: 21,
      type: "mcq",
      questionEn: "For the same observed height x = 180 cm under Class B (μ_B = 160 cm, σ_B = 5 cm; Slides 26–27), what is f(180 | B), and what must be done if Class A and Class B have different prior probabilities?",
      options: {
        A: "Exponent = -8, f(180 | B) ≈ 0.00002672; if priors differ, multiply each class's Gaussian density by its prior probability before making the prediction",
        B: "Exponent = -4, f(180 | B) ≈ 0.001462; prior probabilities never affect Gaussian Naive Bayes decisions",
        C: "Exponent = -8, f(180 | B) ≈ 0.024197; Class B always wins because its standard deviation σ_B = 5 is smaller",
        D: "Exponent = -16, f(180 | B) ≈ 0.0000001; if priors differ, add the prior to the density instead of multiplying"
      },
      answer: "A",
      hintAr: {
        questionExplain: "السؤال بيكمل مسألة الطول على فئة `Class B` (`μ_B = 160`، `σ_B = 5`) عند `x = 180` في `Slides 26–27`، وبيسأل كمان عن دور الاحتمالات القبلية `priors` لما تكون غير متساوية.",
        conceptClue: "احسب الأس لفئة `B`: `-((180 - 160)²) / (2 × 5²) = -400 / 50 = ?` وافتكر إن `180` بعيدة `4` انحرافات معيارية عن متوسط `B` فتطلع الكثافة صغيرة جداً! وبعدين افتكر قاعدة `Step 3` في `Slide 27` عن الـ `priors` المختلفة.",
        watchOut: "تأكد إنك في حالة اختلاف الـ `priors` بتضرب الكثافة في الـ `prior` مش بتجمعهم، وما تتلخبطش وتفتكر إن `σ` الأصغر معناها احتمال أكبر دائماً!"
      },
      whyEn: "For Class B, -(180-160)²/(2×5²) = -400/50 = -8, giving f(180|B) = (1/12.5331)e^(-8) ≈ 0.00002672; with equal priors Class A wins, and if priors differ each density must be multiplied by its class prior.",
      explanationAr: {
        questionExplain: "السؤال بيختبر حساب الكثافة الغاوسية لفئة `Class B` ومقارنتها مع `Class A` مع مراعاة الاحتمالات القبلية في `Slides 26–27`.",
        summary: "الاختيار الصحيح هو (A): الأس يساوي `-8` والكثافة `f(180 | B) ≈ 0.00002672` (أصغر بكثير من `0.024197` لفئة `A`)؛ وعند تساوي الـ `priors` نختار `Class A`، أما لو اختلفت فنضرب كثافة كل فئة في احتمالها القبلي قبل اتخاذ القرار.",
        details: [
          "الفرق عن المتوسط في `Class B`: `180 - 160 = 20` (أي `4` انحرافات معيارية بعيداً عن المتوسط، لأن `σ_B = 5`).",
          "تبسيط الأس: `-400 / (2 × 25) = -400 / 50 = -8`، ومعامل المقام `5√(2π) ≈ 12.5331`.",
          "الكثافة الناتجة: `f(180 | B) = (1 / 12.5331) · e^(-8) ≈ 0.00002672` (المقارنة في `Slide 27`: `0.024197` مقابل `0.00002672`).",
          "قاعدة القرار (`Slide 27`): عند تساوي الاحتمالات القبلية يتوقع المصنف `Class A`، وعند اختلافها يجب حساب `f(x | C) × P(C)` لكل فئة قبل التوقع."
        ],
        whyOthersWrong: "• الاختيار (B): خاطئ في قيمة الأس (`-4` بدل `-8`) وخاطئ في الادعاء بأن الـ `priors` لا تؤثر على القرار.\n• الاختيار (C): خاطئ لأن `0.024197` هي كثافة `Class A` لا `B`، وصِغر `σ_B` جعل البُعد `20 cm` يساوي `4σ` فأضعف الكثافة بشدة.\n• الاختيار (D): خاطئ في قيمة الأس (`-16` بدل `-8`) وخاطئ لأننا نضرب الكثافة في الاحتمال القبلي ولا نجمعهما."
      }
    },
    {
      num: 22,
      type: "mcq",
      questionEn: "Which set of tasks corresponds to the Lab objectives at the end of Lecture 04 (Slide 28)?",
      options: {
        A: "Build a Convolutional Neural Network in PyTorch and evaluate it on RGB image datasets",
        B: "Design a SQL database schema and run unsupervised K-Means clustering on customer logs",
        C: "Calculate Naive Bayes scores from categorical data, implement Laplace correction without an ML library, implement a Gaussian PDF in Python, and train/test a Gaussian Naive Bayes classifier using scikit-learn",
        D: "Implement Support Vector Machines with RBF kernels and optimize hyperparameters via Genetic Algorithms"
      },
      answer: "C",
      hintAr: {
        questionExplain: "السؤال بيسأل عن الأهداف العملية الأربعة لمعمل المحاضرة الرابعة (`Lab objectives`) في `Slide 28`.",
        conceptClue: "افتكر إن المعمل بيغطي التلات محاور العملية للمحاضرة كلها: حساب درجات `Naive Bayes` للبيانات الفئوية، كتابة `Laplace correction` يدوي بدون مكتبة `ML`، كتابة `Gaussian PDF` ببايثون، وتدريب واختبار `Gaussian Naive Bayes` بمكتبة `scikit-learn`.",
        watchOut: "استبعد أي اختيار بيتكلم عن خوارزميات غير موجودة في المحاضرة الرابعة مثل `CNN` أو `K-Means` أو `SVM`."
      },
      whyEn: "Slide 28 defines four lab objectives: computing NB class scores from categorical data, implementing Laplace correction from scratch without an ML library, implementing a Gaussian PDF in Python, and training/testing Gaussian NB with scikit-learn.",
      explanationAr: {
        questionExplain: "السؤال بيختبر إلمامك بمحتوى وأهداف الجانب العملي (`Lab`) للمحاضرة الرابعة في `Slide 28`.",
        summary: "الاختيار الصحيح هو (C): أهداف المعمل الأربعة هي حساب درجات `Naive Bayes` للبيانات الفئوية، تنفيذ `Laplace correction` بدون الاعتماد على مكتبة تعلم آلي، تنفيذ `Gaussian PDF` ببايثون، وتدريب واختبار `Gaussian Naive Bayes` باستخدام `scikit-learn`.",
        details: [
          "عنوان المعمل: `Implementing Naive Bayes, Laplace Smoothing, and Gaussian Probability Density`.",
          "الهدف الأول والثاني: ترسيخ الفهم الرياضي عبر حساب الدرجات الفئوية وبرمجة `Laplace correction` من الصفر (`without relying on a machine-learning library`).",
          "الهدف الثالث والرابع: برمجة دالة `Gaussian PDF` ببايثون، ثم التدريب والاختبار العملي لمصنف `Gaussian Naive Bayes` عبر مكتبة `scikit-learn`."
        ],
        whyOthersWrong: "• الاختيار (A): خاطئ لأن الشبكات العصبية الالتفافية `CNN` و `PyTorch` ليست موضوع المحاضرة الرابعة.\n• الاختيار (B): خاطئ لأن قواعد البيانات و `K-Means` غير مرتبطة بمعمل `Naive Bayes`.\n• الاختيار (D): خاطئ لأن `SVM` والخوارزميات الجينية موضوعات محاضرات ومواد أخرى."
      }
    },
    {
      num: 23,
      type: "tf",
      questionEn: "True or False: Naive Bayes is an unsupervised clustering algorithm that groups unlabeled data without estimating class probabilities.",
      options: {
        T: "True (صح)",
        F: "False (غلط)"
      },
      answer: "F",
      hintAr: {
        questionExplain: "العبارة بتقول إن `Naive Bayes` هو خوارزمية تجميع غير خاضعة للإشراف `unsupervised clustering` بتقسّم بيانات غير مُعلَّمة من غير ما تقدّر احتمالات الفئات.",
        conceptClue: "ارجع لأول سطر في تعريف `Naive Bayes` في `Slide 3`: هل هو `supervised` ولا `unsupervised`؟ وهل بيستخدم احتمالات الفئات ولا لأ؟",
        watchOut: "راجع كل كلمة في العبارة بعناية، وقارن بين توصيف المصنف في الجملة وبين خصائصه الفعلية في `Slide 3` من حيث نوع التعلم والاعتماد على الاحتمالات."
      },
      whyEn: "False — Naive Bayes is a probabilistic supervised machine-learning algorithm used primarily for classification that learns probabilities from labeled training data.",
      explanationAr: {
        questionExplain: "السؤال بيختبر تمييزك بين طبيعة `Naive Bayes` (تصنيف احتمالي خاضع للإشراف) وبين خوارزميات التجميع غير الخاضعة للإشراف.",
        summary: "العبارة خاطئة (False — غلط): `Naive Bayes` خوارزمية تعلم آلي احتمالية خاضعة للإشراف `probabilistic supervised` تُستخدم أساساً للتصنيف وتقدير احتمالات الفئات.",
        details: [
          "بحسب `Slide 3`، يتعلم المصنف الاحتمالات من بيانات تدريب مُعلَّمة `labeled observations` (مثل رسائل بريد معروف تصنيفها `Spam` أو `Not Spam`).",
          "وظيفته الأساسية هي تقدير احتمال كل فئة بالنظر للخصائص المرصودة ثم اختيار الفئة الأكثر احتمالاً، وليس تجميع بيانات غير مُعلَّمة."
        ],
        whyOthersWrong: "الاختيار (True — صح) خاطئ لأن `Naive Bayes` ليس تجميعاً غير خاضع للإشراف ولا يعمل بدون تقدير احتمالات الفئات."
      }
    },
    {
      num: 24,
      type: "tf",
      questionEn: "True or False: Naive Bayes assumes that input features are conditionally independent of one another given the class label.",
      options: {
        T: "True (صح)",
        F: "False (غلط)"
      },
      answer: "T",
      hintAr: {
        questionExplain: "العبارة بتنص على إن `Naive Bayes` بيفترض إن الخصائص الداخلة `input features` مستقلة شرطياً عن بعضها البعض بشرط معرفة تصنيف الفئة `given the class label`.",
        conceptClue: "افتكر ليه المصنف اتسمّى `Naive` أصلاً وإزاي قدرنا نفكّ `P(x_1, x_2, ..., x_m | y)` إلى حاصل ضرب `Π P(x_i | y)`!",
        watchOut: "انتبه دائماً للفرق بين الاستقلال المطلق والاستقلال الشرطي المقيد بالفئة `given the class label`، وتحقق أي منهما ورد في العبارة."
      },
      whyEn: "True — conditional independence of features given the class is the core assumption of Naive Bayes that allows factorizing P(X|y) into Π P(x_i|y).",
      explanationAr: {
        questionExplain: "السؤال بيختبر الافتراض المحوري الذي يقوم عليه مصنف `Naive Bayes` في `Slides 3 & 6`.",
        summary: "العبارة صحيحة (True — صح): يفترض `Naive Bayes` فعلاً أن الخصائص مستقلة شرطياً عن بعضها عند ثبات الفئة `given the class`.",
        details: [
          "هذا الافتراض هو ما يسمح بتحويل الاحتمال المشترك المعقد `P(x_1, x_2, ..., x_m | y)` إلى حاصل ضرب بسيط `P(x_1 | y) · P(x_2 | y) · ... · P(x_m | y)`.",
          "رغم بساطة هذا الافتراض («السذاجة») وعدم تحققه التام دائماً في الواقع، فإنه يمنح المصنف سرعة عالية وأداءً قوياً خاصة في تصنيف النصوص."
        ],
        whyOthersWrong: "الاختيار (False — غلط) خاطئ لأن الاستقلال الشرطي للخصائص بمعرفة الفئة هو بالضبط الفرضية الأساسية المعرِّفة لمصنف `Naive Bayes`."
      }
    },
    {
      num: 25,
      type: "tf",
      questionEn: "True or False: Naive Bayes trains quickly even on large datasets and works well with high-dimensional data, particularly text.",
      options: {
        T: "True (صح)",
        F: "False (غلط)"
      },
      answer: "T",
      hintAr: {
        questionExplain: "العبارة بتقول إن `Naive Bayes` بيتدرب بسرعة حتى على مجموعات البيانات الضخمة، وبيشتغل كويس جداً مع البيانات عالية الأبعاد وخصوصاً النصوص.",
        conceptClue: "راجع نقاط المميزات في `Slide 4` تحت عنوان `Naive Bayes is useful because it:` وتذكر أمثلة تصنيف الإيميلات والأخبار وتحليل المشاعر.",
        watchOut: "ما تخلطش بين `Naive Bayes` (السريع مع الأبعاد العالية والنصوص) وبين خوارزميات تانية بتعاني من لعنة الأبعاد أو بطء التدريب!"
      },
      whyEn: "True — Slide 4 explicitly highlights that Naive Bayes trains quickly even on large datasets and performs well on high-dimensional data, especially text.",
      explanationAr: {
        questionExplain: "السؤال بيختبر اثنتين من أهم المزايا العملية لمصنف `Naive Bayes` الواردة في `Slide 4`.",
        summary: "العبارة صحيحة (True — صح): يتدرب `Naive Bayes` بسرعة كبيرة حتى على البيانات الضخمة ويعمل بكفاءة عالية مع البيانات عالية الأبعاد وخاصة النصوص.",
        details: [
          "عملية التدريب تقتصر على حساب تكرارات (أو متوسط وتباين) كل خاصية داخل كل فئة بشكل مستقل، بدون تحسين تكراري مكلف.",
          "لذلك يُستخدم على نطاق واسع في تصنيف المستندات والأخبار وتحليل مشاعر المراجعات وتصفية البريد المزعج، حيث يصل عدد الكلمات (الأبعاد) إلى الآلاف."
        ],
        whyOthersWrong: "الاختيار (False — غلط) خاطئ لأن كلتا النقطتين مذكورتان نصاً في `Slide 4` ضمن أسباب أهمية `Naive Bayes`."
      }
    },
    {
      num: 26,
      type: "tf",
      questionEn: "True or False: Unlike Naive Bayes, a basic Bayes' classifier models the dependency of an event on many features P(A | B, C, D, E, F, ...) simultaneously.",
      options: {
        T: "True (صح)",
        F: "False (غلط)"
      },
      answer: "F",
      hintAr: {
        questionExplain: "العبارة بتدّعي إن مصنف بايز البسيط `basic Bayes' classifier` (على عكس `Naive Bayes`) هو اللي بيدرس اعتماد الحدث على عدة خصائص معاً `P(A | B, C, D, E, F, ...)`.",
        conceptClue: "راجع المقارنة في `Slide 5` (`Bayes vs. Naive Bayes`): مين فيهم مخصص لحدث واحد فقط `P(A|B)` ومين فيهم مخصص لعدة أحداث وخصائص `P(A | B, C, D, E, F, ...)`؟",
        watchOut: "اقرأ الفاعل في الجملة مرتين، وتأكد هل العبارة ربطت كل مصنف بالوصف الصحيح له أم عكست الدورين!"
      },
      whyEn: "False — Slide 5 states the exact opposite: Bayes' classifier concerns dependency on only one event P(A|B), whereas Naive Bayes' classifier concerns dependency on many events/features P(A|B,C,D,E,F,...).",
      explanationAr: {
        questionExplain: "السؤال بيختبر دقة تمييزك بين توصيف `Bayes' classifier` وتوصيف `Naive Bayes' classifier` في `Slide 5`.",
        summary: "العبارة خاطئة (False — غلط): العكس هو الصحيح؛ `Bayes' classifier` يهتم باعتماد حدث على حدث واحد فقط `P(A|B)`، بينما `Naive Bayes' classifier` هو الذي يتعامل مع اعتماد الحدث على عدة أحداث/خصائص `P(A | B, C, D, E, F, ...)`.",
        details: [
          "توضح `Slide 5` بوضوح باللون الأحمر أن `Bayes' classifier` خاص بالاعتماد على `only one event: P(A|B)`.",
          "أما `Naïve Bayes' classifier` فيعمل على مجموعة خصائص `a set of features` ويعالج `P(A | B, C, D, E, F, ...)` ويناسب البيانات الكبيرة."
        ],
        whyOthersWrong: "الاختيار (True — صح) خاطئ لأن العبارة عكست تماماً الدورين المحددين في `Slide 5`."
      }
    },
    {
      num: 27,
      type: "tf",
      questionEn: "True or False: Omitting the denominator P(x_1)P(x_2)...P(x_m) in Naive Bayes produces unnormalized scores that still yield the exact same predicted class under argmax.",
      options: {
        T: "True (صح)",
        F: "False (غلط)"
      },
      answer: "T",
      hintAr: {
        questionExplain: "العبارة بتقول إن حذف المقام `P(x_1)P(x_2)...P(x_m)` في `Naive Bayes` بيطلع درجات غير مُطبَّعة `unnormalized scores`، بس مع ذلك بتختار نفس الفئة الفائزة تماماً باستخدام `argmax`.",
        conceptClue: "افتكر إن المقام قيمة موجبة ثابتة لكل الفئات لنفس العينة، فهل قسمة أرقام موجبة على نفس الثابت الموجب بتغيّر مين أكبر رقم فيهم؟",
        watchOut: "خلي بالك إن الدرجات فعلاً بتبقى `unnormalized` (مجموعها مش `1` إلا لو عملنا تطبيع زي `Slide 21`)، لكن القرار النهائي تحت `argmax` بيتأثر ولا لأ؟"
      },
      whyEn: "True — because the denominator is positive and constant across all classes for a fixed input X, removing it preserves the ranking of classes and produces the exact same argmax prediction.",
      explanationAr: {
        questionExplain: "السؤال بيختبر فهمك للصيغة التناسبية `Proportional Form` في `Slide 7` والتطبيع في `Slide 21`.",
        summary: "العبارة صحيحة (True — صح): حذف المقام الثابت ينتج درجات غير مُطبَّعة (`Score(C)`) لكنه يحافظ على نفس الترتيب بين الفئات ويعطي نفس الفئة الفائزة عند تطبيق `argmax`.",
        details: [
          "بما أن `P(X) > 0` ولا يعتمد على الفئة `y`، فإن `P(y_1 | X) > P(y_2 | X)` يكافئ رياضياً `Score(y_1) > Score(y_2)`.",
          "إذا أردنا معرفة الاحتمالات البعدية الفعلية التي مجموعها `1` (كما في `Slides 21 & 24`)، نقسم ببساطة كل درجة على مجموع درجات جميع الفئات."
        ],
        whyOthersWrong: "الاختيار (False — غلط) خاطئ لأن حذف ثابت موجب مشترك لا يغيّر أبداً هوية العنصر الأعظم `argmax`."
      }
    },
    {
      num: 28,
      type: "tf",
      questionEn: "True or False: In Naive Bayes, if only one feature out of many has a conditional probability of zero for class C, the remaining non-zero feature probabilities compensate for it and keep the overall product positive.",
      options: {
        T: "True (صح)",
        F: "False (غلط)"
      },
      answer: "F",
      hintAr: {
        questionExplain: "العبارة بتقول إن لو خاصية واحدة بس من بين خصائص كتير احتمالها الشرطي صفر في فئة `C`، باقي الخصائص اللي احتمالها موجب بتعوضها وتخلي حاصل الضرب الكلي موجب.",
        conceptClue: "اسأل نفسك: لو ضربت `0.9 × 0.8 × 0.95 × 0` الناتج بيطلع كام؟ وإيه سبب وجود `Laplace Correction` أصلاً في المحاضرة؟",
        watchOut: "لا تخلط بين الجمع (اللي ممكن القيم التانية تعوّض فيه) وبين الضرب اللي فيه الصفر عنصر ماحٍ!"
      },
      whyEn: "False — because Naive Bayes multiplies all conditional probabilities together, a single zero factor forces the entire product to become zero regardless of all other features.",
      explanationAr: {
        questionExplain: "السؤال بيختبر استيعابك لتأثير الصفر في حاصل ضرب الاحتمالات (`Zero-frequency problem` في `Slide 14`).",
        summary: "العبارة خاطئة (False — غلط): أي احتمال شرطي صفري واحد يجعل حاصل الضرب الكلي صفراً تماماً مهما كانت باقي الاحتمالات الشرطية كبيرة وموجبة.",
        details: [
          "تنص `Slide 14` صراحةً: «عندما يكون لدينا نموذج بخصائص متعددة، فإن الاحتمال الكلي سيصبح صفراً لأن قيمة إحدى الخصائص كانت صفراً».",
          "هذا هو الدافع المباشر لتطبيق `Laplace Correction` (إضافة `1` للعدادات في البسط و `K` في المقام) لتجنب تصفير الفئة بالكامل."
        ],
        whyOthersWrong: "الاختيار (True — صح) خاطئ لأن الضرب في صفر يُلغي جميع العوامل الموجبة الأخرى ولا يمكن تعويضه بدون تنعيم."
      }
    },
    {
      num: 29,
      type: "tf",
      questionEn: "True or False: When applying Laplace correction (add-one smoothing), we add 1 only to feature values whose count is zero while leaving all non-zero counts and the denominator unchanged.",
      options: {
        T: "True (صح)",
        F: "False (غلط)"
      },
      answer: "F",
      hintAr: {
        questionExplain: "العبارة بتقول إننا في `Laplace correction` بنضيف `1` فقط لقيم الخاصية اللي عدادها صفر، وبنسيب القيم اللي مش صفر والمقام زي ما هما بدون تغيير.",
        conceptClue: "راجع المثال المحلول في `Slides 22–23` على `Outlook = Overcast`: إيه اللي حصل لـ `P(Overcast | Yes)` اللي كان عدادها `3` مش `0`؟ وإيه اللي اتضاف للمقام `Count(C)`؟",
        watchOut: "تحقق هل تعديل الخانات الصفرية في البسط فقط يحافظ على مجموع احتمالات يساوي `1`، أم أن البسط والمقام لجميع القيم يحتاجان تعديلاً معاً؟"
      },
      whyEn: "False — add-one smoothing adds 1 to EVERY feature-value count in the numerator and adds K (the number of possible feature values) to Count(C) in the denominator so the smoothed likelihoods form a valid probability distribution.",
      explanationAr: {
        questionExplain: "السؤال بيختبر التزامك بالتطبيق الصحيح لتنعيم لابلاس كما ظهر في `Slides 22–23`.",
        summary: "العبارة خاطئة (False — غلط): تنعيم لابلاس يضيف `1` إلى **كل** عداد لقيم الخاصية في البسط، ويضيف `K` (عدد القيم الممكنة للخاصية) إلى `Count(C)` في المقام.",
        details: [
          "في `Slide 22`: «`Laplace correction, also called add-one smoothing, adds one to every feature-value count`».",
          "في `Slide 23`: حتى فئة `Yes` التي لم يكن فيها صفر تحوّل احتمالها من `3/6` إلى `(3+1)/(6+3) = 4/9`، بينما تحوّلت فئة `No` من `0/4` إلى `(0+1)/(4+3) = 1/7`.",
          "تعديل البسط والمقام لجميع القيم يضمن أن مجموع الاحتمالات المُنعَّمة عبر كل قيم الخاصية يظل مساوياً لـ `1`."
        ],
        whyOthersWrong: "الاختيار (True — صح) خاطئ لأنه يخرق قاعدة التوزيع الاحتمالي السليم ويخالف ما تم تطبيقه عملياً في `Slides 22–23`."
      }
    },
    {
      num: 30,
      type: "tf",
      questionEn: "True or False: In the 10-observation Outlook = Overcast problem, applying Laplace correction eliminates the zero posterior for Play = No (raising it to ~17.65%) while still predicting Play = Yes (~82.35%).",
      options: {
        T: "True (صح)",
        F: "False (غلط)"
      },
      answer: "T",
      hintAr: {
        questionExplain: "العبارة بتلخص نتيجة تطبيق تنعيم لابلاس على مسألة `Outlook = Overcast` في `Slides 22–24`: هل التنعيم لغى الصفر بتاع `Play = No` ورفعه لحوالي `17.65%`، مع بقاء التوقع `Play = Yes` بحوالي `82.35%`؟",
        conceptClue: "راجع خطوات التطبيع في `Slide 24` باستخدام الدرجتين بعد التنعيم (`Score(Yes) ≈ 0.2667` و `Score(No) ≈ 0.0571`) واحسب نسبة كل فئة من المجموع.",
        watchOut: "تأكد إن النسبتين المئويتين في العبارة تطابقان ناتج قسمة كل درجة على مجموع الدرجتين، وإن الفئة المتوقعة هي صاحبة الدرجة الأكبر."
      },
      whyEn: "True — Slide 24 shows that after Laplace smoothing, P(Yes|Overcast) ≈ 0.8235 (82.35%) and P(No|Overcast) ≈ 0.1765 (17.65%), removing the zero probability while still predicting Play = Yes.",
      explanationAr: {
        questionExplain: "السؤال بيختبر فهمك لأثر `Laplace Correction` بالأرقام في مسألة `Outlook = Overcast` (`Slides 22–24`).",
        summary: "العبارة صحيحة (True — صح): تنعيم لابلاس أزال الاحتمال الصفري لفئة `Play = No` ليرتفع إلى `~17.65%`، بينما بقي التوقع النهائي `Play = Yes` باحتمال بعدي `~82.35%`.",
        details: [
          "قبل التنعيم (`Slide 22`): كان `Score(Yes) = 0.3` و `Score(No) = 0`، مما يعطي `100%` مقابل `0%`.",
          "بعد التنعيم (`Slides 23–24`): أصبح `Score(Yes) = 0.2667` و `Score(No) = 0.0571`، وبعد التطبيع `P(Yes|Overcast) ≈ 82.35%` و `P(No|Overcast) ≈ 17.65%`."
        ],
        whyOthersWrong: "الاختيار (False — غلط) خاطئ لأن جميع القيم والتوقع النهائي مطابقة تماماً لحل `Slide 24`."
      }
    },
    {
      num: 31,
      type: "tf",
      questionEn: "True or False: Continuous numerical features represent countable integer values like the number of children, whereas discrete numerical features represent measurable decimal values like body weight.",
      options: {
        T: "True (صح)",
        F: "False (غلط)"
      },
      answer: "F",
      hintAr: {
        questionExplain: "العبارة بتعرّف الخصائص المستمرة `Continuous` بأنها قيم قابلة للعدّ زي عدد الأطفال، والخصائص المتقطعة `Discrete` بأنها قيم قابلة للقياس زي وزن الجسم.",
        conceptClue: "فكّر في المعنى اللغوي والرياضي: عدد الأطفال (`10, 30`) بيتعدّ ولا بيتقاس؟ ووزن الجسم (`75.55, 96.25`) مستمر ولا متقطع؟",
        watchOut: "تأكد بدقة من ترتيب المصطلحين `Discrete` و `Continuous` في العبارة وهل كل مصطلح مرتبط بالتعريف والمثال المناسب له أم تم تبديلهما."
      },
      whyEn: "False — the definitions are swapped: Discrete numerical features are countable (e.g., number of children: 10, 30), while Continuous numerical features are measurable (e.g., body weight: 75.55, 96.25).",
      explanationAr: {
        questionExplain: "السؤال بيختبر التمييز بين النوعين الفرعيين للخصائص العددية في `Slide 15`.",
        summary: "العبارة خاطئة (False — غلط): التعريفان معكوسان؛ المتقطعة `Discrete` هي القيم القابلة للعدّ (مثل عدد الأطفال)، والمستمرة `Continuous` هي القيم القابلة للقياس (مثل وزن الجسم `75.55, 96.25`).",
        details: [
          "`Discrete`: قيم عددية قابلة للعدّ `Countable values` مثل `number of children (10, 30, ...)`.",
          "`Continuous`: قيم عددية قابلة للقياس `Measurable values` تقبل الكسور مثل `body weight (75.55, 96.25)`."
        ],
        whyOthersWrong: "الاختيار (True — صح) خاطئ لأن العبارة عكست تماماً تعريف ومثال كل من `Discrete` و `Continuous`."
      }
    },
    {
      num: 32,
      type: "tf",
      questionEn: "True or False: Naive Bayes' probability computation rules depend on the type of input features, using frequency-based estimates for categorical features and a probability density function such as the Gaussian PDF for numerical features.",
      options: {
        T: "True (صح)",
        F: "False (غلط)"
      },
      answer: "T",
      hintAr: {
        questionExplain: "العبارة بتقول إن طريقة حساب الاحتمالات في `Naive Bayes` بتعتمد على نوع الخاصية: تكرارات للفئوية، ودالة كثافة احتمال `PDF` زي التوزيع الغاوسي للعددية.",
        conceptClue: "ارجع لنقطة `Algorithm Dependency` في `Slide 15`، وطريقة التعامل مع النوعين في `Slides 16–19`.",
        watchOut: "تأكد إنك فاكر إن المصنف يقدر يشتغل كمان على جدول مختلط فيه النوعين مع بعض زي `Play Tennis` في `Slide 19`!"
      },
      whyEn: "True — Slide 15 notes algorithm dependency on feature types, and Slides 16–19 show categorical features use frequency probabilities while numerical features use the Gaussian PDF.",
      explanationAr: {
        questionExplain: "السؤال بيختبر فهمك لتكيّف `Naive Bayes` مع نوع الخصائص كما في `Slides 15–19`.",
        summary: "العبارة صحيحة (True — صح): قواعد مصنف `Naive Bayes` تعتمد فعلاً على نوع الخاصية؛ فتُقدّر الاحتمالات بالتكرارات للخصائص الفئوية وبدالة الكثافة الغاوسية `Gaussian PDF` للخصائص العددية.",
        details: [
          "في `Slide 15`: «`Naïve Bayes' classifier rules depend on the type of input features being processed`».",
          "في `Slides 16–19`: للخصائص العددية نحسب المتوسط `m` والانحراف المعياري `σ` ثم نعوض في `Gaussian PDF`، ويمكن ضربها مباشرة في احتمالات الخصائص الفئوية داخل نفس المسألة."
        ],
        whyOthersWrong: "الاختيار (False — غلط) خاطئ لأن التفرقة بين الخصائص الفئوية والعددية هي المحور الرئيسي للنصف الثاني من المحاضرة الرابعة."
      }
    },
    {
      num: 33,
      type: "tf",
      questionEn: "True or False: In the Gaussian PDF formula f(x) = [1 / (√(2π) σ)] · exp(-(x - m)² / (2σ²)), the symbol m denotes the variance and σ denotes the mean of the feature values.",
      options: {
        T: "True (صح)",
        F: "False (غلط)"
      },
      answer: "F",
      hintAr: {
        questionExplain: "العبارة بتقول إن في قانون `Gaussian PDF`، الرمز `m` بيمثّل التباين `variance` والرمز `σ` بيمثّل المتوسط `mean`.",
        conceptClue: "افتكر الرموز الإحصائية القياسية في `Slide 17`: مين هو الـ `Mean` (المتوسط الحسابي `m` أو `μ`)؟ ومين هو الـ `Standard Deviation` (`σ`) والـ `Variance` (`σ²`)؟",
        watchOut: "تحقق بدقة من دور كل رمز في معادلة التوزيع الغاوسي (`m` و `σ` و `σ²`) وقارنه بما تنص عليه العبارة."
      },
      whyEn: "False — m (or μ) is the mean, σ is the standard deviation, and σ² is the variance.",
      explanationAr: {
        questionExplain: "السؤال بيختبر معرفتك الدقيقة بمعاني رموز معادلة التوزيع الغاوسي في `Slide 17`.",
        summary: "العبارة خاطئة (False — غلط): الرمز `m` (أو `μ`) يمثل المتوسط الحسابي `Mean`، بينما `σ` يمثل الانحراف المعياري `Standard Deviation` و `σ²` يمثل التباين `Variance`.",
        details: [
          "المتوسط (`Mean`): `m = (1/n) Σ_{i=1}^n x_i`.",
          "التباين (`Variance`): `σ² = (1/n) Σ_{i=1}^n (x_i - m)²`، وجذره التربيعي `σ` هو الانحراف المعياري (`Standard Deviation`)."
        ],
        whyOthersWrong: "الاختيار (True — صح) خاطئ لأن العبارة بدّلت بين رموز المتوسط والانحراف المعياري والتباين."
      }
    },
    {
      num: 34,
      type: "tf",
      questionEn: "True or False: In Gaussian Naive Bayes, if two classes have unequal prior probabilities, comparing their Gaussian densities f(x | C) alone is insufficient—each density must be multiplied by its class prior P(C) before deciding.",
      options: {
        T: "True (صح)",
        F: "False (غلط)"
      },
      answer: "T",
      hintAr: {
        questionExplain: "العبارة بتقول إنه في `Gaussian Naive Bayes`، لو الفئتين ليهم احتمالات قبلية `prior probabilities` مختلفة، ما ينفعش نقارن قيم الكثافة `f(x | C)` لوحدها، بل لازم نضرب كل كثافة في احتمالها القبلي `P(C)` الأول.",
        conceptClue: "ارجع لآخر سطر في `Slide 27` (`Step 3: Compare the densities`): امتى بنقارن الكثافات بس، وامتى لازم نضرب في الـ `prior`؟",
        watchOut: "افتكر إن قانون بايز الأصلي هو `P(C) × f(x | C)`، والمقارنة بـ `f(x | C)` فقط بتشتغل بس كاختصار لما `P(A) = P(B)`!"
      },
      whyEn: "True — Slide 27 explicitly states that if the priors differ, you must calculate the density multiplied by the prior for each class before making the prediction.",
      explanationAr: {
        questionExplain: "السؤال بيختبر فهمك لدور الاحتمال القبلي `prior probability` في `Gaussian Naive Bayes` كما في `Slide 27`.",
        summary: "العبارة صحيحة (True — صح): عند اختلاف الاحتمالات القبلية للفئات، لا تكفي مقارنة `f(x | C)` وحدها، بل يجب حساب `f(x | C) × P(C)` لكل فئة ثم اختيار الفئة الأعلى.",
        details: [
          "في `Slide 27`: عند تساوي الـ `priors` (`P(A) = P(B)`) يختصران معاً وتكفي مقارنة الكثافتين (`0.024197` مقابل `0.00002672`).",
          "أما عند اختلاف الـ `priors` (مثلاً فئة نادرة جداً مقابل فئة شائعة جداً)، فقد يغيّر الضرب في `P(C)` الفئة الفائزة وفق قاعدة بايز `argmax_C P(C) · f(x | C)`."
        ],
        whyOthersWrong: "الاختيار (False — غلط) خاطئ لأن إهمال الاحتمالات القبلية غير المتساوية يخالف نظرية بايز ويناقض نص `Slide 27`."
      }
    }
  ]
});
