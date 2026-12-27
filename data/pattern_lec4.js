// Pattern Recognition (HU103) — Lecture 04: Naive Bayes Classifier
// Assoc. Prof. Mina S. Younan — Comprehensive Zero-Skip Question Bank (36 MCQ + 6 Notebook Worked Examples)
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
      type: "mcq",
      questionEn: "Which statement accurately contrasts Naive Bayes with unsupervised clustering algorithms according to Lecture 04 (Slide 3)?",
      options: {
        A: "Naive Bayes is an unsupervised clustering method that groups unlabeled observations by geometric distance without estimating probabilities",
        B: "Naive Bayes is a probabilistic supervised classification algorithm that learns class and feature probabilities from labeled data and assigns a new observation to the most probable class",
        C: "Naive Bayes is a semi-supervised regression method that avoids using Bayes' theorem when predicting labels",
        D: "Naive Bayes requires unlabeled data during training and assigns random labels to test instances"
      },
      answer: "B",
      hintAr: {
        questionExplain: "السؤال بيقارن بين طبيعة `Naive Bayes` وبين خوارزميات التجميع غير الخاضعة للإشراف `unsupervised clustering` حسب التعريف في `Slide 3`.",
        conceptClue: "تذكّر العناصر الثلاثة في تعريف `Naive Bayes`: نوع التعلم (خاضع للإشراف أم لا؟)، طبيعة المخرجات (احتمالية أم مسافات هندسية؟)، ونوع بيانات التدريب (`labeled` أم `unlabeled`؟).",
        watchOut: "استبعد أي وصف بيصنف `Naive Bayes` كـ `unsupervised clustering` أو `regression` أو بيقول إنه بيتجاهل الاحتمالات."
      },
      whyEn: "Slide 3 defines Naive Bayes as a probabilistic supervised machine-learning algorithm used primarily for classification that learns probabilities from labeled observations and predicts the most probable class.",
      explanationAr: {
        questionExplain: "السؤال بيختبر تمييزك الدقيق بين `Naive Bayes` (تصنيف احتمالي خاضع للإشراف) وبين خوارزميات التجميع غير الخاضعة للإشراف كما في `Slide 3`.",
        summary: "الاختيار الصحيح هو (B): `Naive Bayes` خوارزمية تصنيف احتمالية خاضعة للإشراف `probabilistic supervised classification` تتعلم الاحتمالات من بيانات مُعلَّمة `labeled data` ثم تختار الفئة الأعلى احتمالاً.",
        details: [
          "بيانات التدريب يجب أن تكون مُعلَّمة `labeled` (مثل رسائل بريد مُصنَّفة مسبقاً إلى `Spam` و `Not Spam`) حتى يتمكن المصنف من حساب الاحتمالات القبلية والشرطية.",
          "بعكس التجميع غير الخاضع للإشراف `unsupervised clustering` الذي يجمع بيانات بلا تسميات حسب التشابه أو المسافة، يقدّر `Naive Bayes` احتمال كل فئة عبر نظرية بايز."
        ],
        whyOthersWrong: "• الاختيار (A): خاطئ لأنه يصف التجميع غير الخاضع للإشراف مثل `K-Means` وليس `Naive Bayes`.\n• الاختيار (C): خاطئ لأن `Naive Bayes` خاضع للإشراف، يُستخدم أساساً للتصنيف لا الانحدار، ويعتمد مباشرةً على نظرية بايز.\n• الاختيار (D): خاطئ لأن التدريب يتطلب بيانات مُعلَّمة ولا يعتمد على تعيين عشوائي."
      }
    },
    {
      num: 24,
      type: "mcq",
      questionEn: "What is the direct mathematical consequence of the 'Naive' conditional independence assumption in Naive Bayes (Slides 3 & 6)?",
      options: {
        A: "All class prior probabilities P(y) are forced to be equal regardless of class counts in the training data",
        B: "All features are assumed to be strictly independent of the class label y, so P(x_i | y) = P(x_i)",
        C: "Only one feature can be evaluated at a time, reducing the model to a single-event Bayes' classifier",
        D: "The joint class-conditional likelihood P(x_1, x_2, ..., x_m | y) factorizes into the product Π_{i=1}^m P(x_i | y) of individual feature likelihoods given the class"
      },
      answer: "D",
      hintAr: {
        questionExplain: "السؤال بيسأل عن النتيجة الرياضية المباشرة لافتراض الاستقلال الشرطي «الساذج» `conditional independence given the class` في `Slides 3 & 6`.",
        conceptClue: "بص على الانتقال من البسط في معادلة بايز `P(X | y)` إلى البسط في المعادلة الموسّعة في `Slide 6`: إزاي اتفكّ الاحتمال المشترك للخصائص `x_1, ..., x_m` بشرط الفئة `y`؟",
        watchOut: "خلي بالك من الفخ الشهير: الخصائص مستقلة عن بعضها **بشرط معرفة الفئة** `given y`، مش مستقلة عن الفئة `y` نفسها (لو كانت مستقلة عن `y` مش هنقدر نصنّف أصلاً!)."
      },
      whyEn: "Assuming features are conditionally independent given the class label y allows factorizing P(x_1, ..., x_m | y) into the product Π_{i=1}^m P(x_i | y).",
      explanationAr: {
        questionExplain: "السؤال بيختبر فهمك للأثر الرياضي الدقيق لافتراض الاستقلال الشرطي في `Slides 3 & 6`.",
        summary: "الاختيار الصحيح هو (D): افتراض الاستقلال الشرطي للخصائص عند معرفة الفئة `y` يسمح بتفكيك الاحتمال المشترك `P(x_1, x_2, ..., x_m | y)` إلى حاصل ضرب الاحتمالات الشرطية الفردية `Π_{i=1}^m P(x_i | y)`.",
        details: [
          "بدون هذا الافتراض، كنا سنحتاج تقدير التوزيع المشترك الكامل لكل توليفة ممكنة من الخصائص معاً، وهو أمر شبه مستحيل مع عدد كبير من الخصائص.",
          "بفضل التفكيك إلى `P(x_1 | y) · P(x_2 | y) · ... · P(x_m | y)`، يكفي تقدير احتمال كل خاصية بمفردها داخل كل فئة، مما يمنح النموذج سرعته وبساطته."
        ],
        whyOthersWrong: "• الاختيار (A): خاطئ لأن الاحتمالات القبلية `P(y)` تُحسب من تكرار كل فئة في البيانات ولا تُجبر على التساوي.\n• الاختيار (B): خاطئ لأن الاستقلال هنا بين الخصائص بعضها ببعض بشرط `y` وليس استقلال الخصائص عن `y`؛ لو كان `P(x_i | y) = P(x_i)` لاختفت أي معلومة تميز الفئات.\n• الاختيار (C): خاطئ لأن الهدف من `Naive Bayes` أصلاً هو التعامل مع خصائص متعددة معاً وليس خاصية واحدة."
      }
    },
    {
      num: 25,
      type: "mcq",
      questionEn: "Why does Naive Bayes train quickly on large datasets and perform effectively on high-dimensional text data (Slide 4)?",
      options: {
        A: "Because conditional independence lets it estimate each feature's class-conditional probability independently (via fast counting or mean/variance calculation) without expensive joint optimization",
        B: "Because it automatically discards 95% of all words in a text corpus before training begins",
        C: "Because it uses deep multi-layer backpropagation that converges in a single epoch on text",
        D: "Because high-dimensional text datasets always have fewer than 10 training documents"
      },
      answer: "A",
      hintAr: {
        questionExplain: "السؤال بيسأل عن السبب العملي اللي بيخلي `Naive Bayes` سريع التدريب جداً حتى على البيانات الضخمة وكفؤ مع البيانات عالية الأبعاد وخصوصاً النصوص (`Slide 4`).",
        conceptClue: "فكّر في اللي بيعمله المصنف وقت التدريب: هل بيدور على أوزان بالتكرار والتفاضل، ولا بس بيحسب تكرارات أو متوسط وتباين كل خاصية لكل فئة بشكل مستقل؟",
        watchOut: "استبعد أي خيار بيتكلم عن `backpropagation` أو حذف معظم الكلمات عشوائياً أو افتراض صغر حجم بيانات النصوص."
      },
      whyEn: "Because features are modeled independently per class, training reduces to fast frequency counting (or computing per-feature means and variances), scaling efficiently to large datasets and high-dimensional text.",
      explanationAr: {
        questionExplain: "السؤال بيختبر فهمك لسبب تفوق `Naive Bayes` في سرعة التدريب ومعالجة النصوص عالية الأبعاد كما أشارت `Slide 4`.",
        summary: "الاختيار الصحيح هو (A): لأن الاستقلال الشرطي يسمح بتقدير احتمال كل خاصية داخل كل فئة بشكل مستقل (عبر العدّ السريع أو حساب المتوسط والتباين) دون الحاجة لتحسين تكراري مشترك مكلف.",
        details: [
          "في `Slide 4`: يتميز `Naive Bayes` بأنه يتدرب بسرعة حتى على `large datasets` ويعمل بكفاءة عالية مع `high-dimensional data, particularly text`.",
          "في تصنيف النصوص (كالبريد المزعج والأخبار وتحليل المشاعر)، قد توجد آلاف الكلمات (أبعاد عالية)، ومع ذلك يكفي عدّ ظهور كل كلمة في كل فئة خلال تمريرة واحدة على البيانات."
        ],
        whyOthersWrong: "• الاختيار (B): خاطئ لأن المصنف لا يحذف 95% من الكلمات تلقائياً بل يتعامل مع الأبعاد العالية بكفاءة.\n• الاختيار (C): خاطئ لأن `Naive Bayes` لا يستخدم شبكات عصبية ولا `backpropagation`.\n• الاختيار (D): خاطئ لأن مجموعات النصوص عادةً ضخمة وتحتوي آلاف المستندات."
      }
    },
    {
      num: 26,
      type: "mcq",
      questionEn: "In Slide 5 ('Bayes vs. Naive Bayes'), how are 'features' defined, and which notation matches each classifier?",
      options: {
        A: "Features are the final predicted labels; Bayes' classifier models P(A | B, C, D, E, F, ...) while Naive Bayes models P(A | B)",
        B: "Features are random noise values ignored during prediction; both classifiers only compute P(A | B)",
        C: "Features are the characteristics or attributes that affect the results of classification; Bayes' classifier concerns P(A | B) (one event), while Naive Bayes concerns P(A | B, C, D, E, F, ...) (many events)",
        D: "Features are numerical constants restricted to 0 and 1; Bayes' classifier is used only for large chunks of data"
      },
      answer: "C",
      hintAr: {
        questionExplain: "السؤال بيجمع نقطتين من `Slide 5`: تعريف الخصائص `Features`، ومطابقة كل مصنف (`Bayes'` و `Naive Bayes'`) مع صيغته الرياضية الصحيحة.",
        conceptClue: "اقرأ التعريف الموجود تحت `works on a set of features` في `Slide 5`، وفرّق بدقة بين `only one event: P(A|B)` وبين `on many events: P(A | B,C,D,E,F,...)`.",
        watchOut: "خلي بالك من التبديل بين المصنفين في أحد الاختيارات! وتذكر إن `Features` هي الصفات اللي بتأثر في نتيجة التصنيف مش النتيجة نفسها."
      },
      whyEn: "Slide 5 defines features as characteristics or attributes that affect classification results, linking Bayes' classifier to dependency on one event P(A|B) and Naive Bayes to many events P(A|B,C,D,E,F,...).",
      explanationAr: {
        questionExplain: "السؤال بيختبر تفاصيل المقارنة الواردة في `Slide 5` بين `Bayes' classifier` و `Naive Bayes' classifier` وتعريف الـ `Features`.",
        summary: "الاختيار الصحيح هو (C): الخصائص `Features` هي الصفات أو السمات التي تؤثر في نتائج التصنيف، ويهتم `Bayes' classifier` باعتماد حدث على حدث واحد فقط `P(A | B)` بينما يهتم `Naive Bayes` باعتماد الحدث على عدة أحداث `P(A | B, C, D, E, F, ...)`.",
        details: [
          "الاحتمال الشرطي لحدثين معتمدين `dependent events` يُكتب `P(A | B)`، وهو نطاق `Bayes' classifier`.",
          "اعتماد حدث على عدة أحداث معاً يُكتب `P(A | B, C, D, E, F, ...)`، وهو نطاق `Naive Bayes' classifier` الذي يعمل على مجموعة خصائص ويناسب الكميات الكبيرة من البيانات `large chunk of data`."
        ],
        whyOthersWrong: "• الاختيار (A): خاطئ لأنه عرّف الخصائص بأنها التسميات النهائية وعكس تماماً صيغتي المصنفين.\n• الاختيار (B): خاطئ لأن الخصائص ليست ضوضاء مُهمَلة، و `Naive Bayes` يتعامل مع عدة أحداث لا حدث واحد.\n• الاختيار (D): خاطئ لأن الخصائص ليست مقصورة على `0` و `1`، والأنسب للبيانات الضخمة هو `Naive Bayes`."
      }
    },
    {
      num: 27,
      type: "mcq",
      questionEn: "After omitting the denominator P(X) to compute unnormalized class scores Score(C_1), Score(C_2), ..., how do you recover true normalized posterior probabilities P(C_k | X), and does this step change the predicted class?",
      options: {
        A: "Subtract the smallest score from each class score; this frequently reverses the argmax prediction",
        B: "Divide each class score by the sum of all class scores, P(C_k | X) = Score(C_k) / Σ_j Score(C_j); this never changes the winning class because dividing by a positive constant preserves ordering",
        C: "Multiply each class score by the total number of features m; this changes the winning class whenever m > 1",
        D: "True posterior probabilities cannot be recovered once P(X) is omitted, so only raw scores can ever be reported"
      },
      answer: "B",
      hintAr: {
        questionExplain: "السؤال بيسأل إزاي بنحوّل الدرجات غير المُطبَّعة `unnormalized scores` (بعد حذف المقام `P(X)`) إلى احتمالات بعدية حقيقية `posterior probabilities` مجموعها `1` (زي ما عملنا في `Slides 21 & 24`)، وهل الخطوة دي بتغير الفئة الفائزة؟",
        conceptClue: "افتكر اللي حصل في `Slide 21` لما كان عندنا `Score(Yes) = 0.1` و `Score(No) = 0.3`: قسمنا كل رقم على إيه عشان نطلع `0.25` و `0.75`؟ وهل الأكبر قبل القسمة فضل هو الأكبر بعدها؟",
        watchOut: "تذكّر إن مجموع درجات كل الفئات `Σ Score(C_j)` بيساوي بالضبط `P(X)`! وقسمة أرقام موجبة على نفس المجموع الموجب عمرها ما تعكس الترتيب."
      },
      whyEn: "Dividing each unnormalized score by the sum of all class scores normalizes them into valid posterior probabilities summing to 1, and dividing by a positive constant preserves the exact argmax winner.",
      explanationAr: {
        questionExplain: "السؤال بيختبر العلاقة بين حذف المقام في `Slide 7` وبين خطوة التطبيع `Normalization` في `Slides 21 & 24`.",
        summary: "الاختيار الصحيح هو (B): لاستعادة الاحتمالات البعدية المُطبَّعة نقسم درجة كل فئة على مجموع درجات جميع الفئات `P(C_k | X) = Score(C_k) / Σ_j Score(C_j)`، وهذه القسمة على ثابت موجب لا تغيّر أبداً الفئة الفائزة في `argmax`.",
        details: [
          "مثال `Slide 21`: `Score(Yes) = 0.1` و `Score(No) = 0.3`، وبعد القسمة على `0.1 + 0.3 = 0.4` نحصل على `P(Yes | Sunny) = 0.25` و `P(No | Sunny) = 0.75`، وتبقى الفئة الفائزة هي `No`.",
          "مثال `Slide 24`: `Score(Yes) = 0.2667` و `Score(No) = 0.0571`، وبعد القسمة على مجموعهما `0.3238` نحصل على `82.35%` مقابل `17.65%`، وتبقى الفئة الفائزة هي `Yes`."
        ],
        whyOthersWrong: "• الاختيار (A): خاطئ لأن طرح أصغر درجة يجعل إحدى الفئات صفراً ولا يعطي توزيعاً احتمالياً صحيحاً مجموع قيمه `1`.\n• الاختيار (C): خاطئ لأن الضرب في عدد الخصائص `m` لا يطبّع الدرجات لتساوي مجموعها `1`.\n• الاختيار (D): خاطئ لأننا نستعيد الاحتمالات البعدية بسهولة عبر القسمة على مجموع الدرجات كما ظهر عملياً في `Slides 21 & 24`."
      }
    },
    {
      num: 28,
      type: "mcq",
      questionEn: "Suppose a Naive Bayes model evaluates 6 categorical features for class C with P(C) = 0.8, where five conditional probabilities equal 0.9 and one equals 0. Without smoothing, what is Score(C), and what does Slide 14 state about real-world implementations?",
      options: {
        A: "Score(C) = 0.8 × 0.9^5 ≈ 0.4724 because the zero feature is automatically skipped; implementations rarely support Laplace correction",
        B: "Score(C) = 0.8 + 5(0.9) + 0 = 5.3 because Naive Bayes sums feature likelihoods; Laplace correction is only theoretical",
        C: "Score(C) = 0.8 / 6 ≈ 0.1333 by averaging all six probabilities; Laplace correction is never used with categorical features",
        D: "Score(C) = 0 because multiplying by a single zero wipes out all other evidence; most Naive Bayes model implementations accept Laplace correction to prevent this"
      },
      answer: "D",
      hintAr: {
        questionExplain: "السؤال بيدّيك مثال عددي بسيط على مشكلة الاحتمال الصفري (`Slide 14`): فئة فيها `5` خصائص قوية جداً (`0.9`) وخاصية واحدة بس قيمتها `0`، فكم تصبح درجتها بدون تنعيم؟ وما موقف تطبيقات `Naive Bayes` العملية من `Laplace Correction`؟",
        conceptClue: "اكتب عملية الضرب في قانون `Naive Bayes`: `P(C) × Π P(x_i | C)` وعوّض بالأرقام الستة المعطاة، ثم تذكّر الجملة الأخيرة في `Slide 14` حول التطبيقات العملية للخوارزمية.",
        watchOut: "فكّر في الفرق بين الجمع والضرب عندما يظهر صفر في أحد الحدود، ولا تخلط بين السلوك الخام للنموذج بدون تنعيم وبين استخدام `Laplace Correction`!"
      },
      whyEn: "Because Naive Bayes multiplies all likelihoods, 0.8 × (0.9)^5 × 0 = 0 regardless of the five strong features; Slide 14 explicitly notes that most Naive Bayes implementations accept Laplace correction to prevent zero collapse.",
      explanationAr: {
        questionExplain: "السؤال بيختبر إدراكك الرياضي لأثر الصفر في حاصل الضرب ومعرفتك بنص `Slide 14` حول دعم التطبيقات العملية لتنعيم لابلاس.",
        summary: "الاختيار الصحيح هو (D): درجة الفئة تصبح `Score(C) = 0` لأن الضرب في صفر واحد يمحو تماماً أثر باقي الأدلة القوية، وتنص `Slide 14` على أن معظم تطبيقات `Naive Bayes` تدعم `Laplace Correction` لمنع هذا الانهيار.",
        details: [
          "العملية الرياضية في `Naive Bayes` هي الضرب `P(C) · Π P(x_i | C)`، وأي عامل يساوي `0` يجعل الناتج `0` مهما كان عدد أو قوة العوامل الموجبة الأخرى.",
          "في `Slide 14`: نرفع عدّاد المتغير الصفري بمقدار صغير (عادةً `1`) في البسط (مع إضافة `K` للمقام) عبر `Laplace Correction`، وهو خيار قياسي مقبول في أغلب مكتبات وتطبيقات `Naive Bayes`."
        ],
        whyOthersWrong: "• الاختيار (A): خاطئ لأن الصفر لا يُتجاهل تلقائياً بدون تنعيم، كما أن أغلب التطبيقات تدعم تنعيم لابلاس.\n• الاختيار (B): خاطئ لأن `Naive Bayes` يضرب الاحتمالات ولا يجمعها.\n• الاختيار (C): خاطئ لأن المصنف لا يحسب متوسط الاحتمالات الشرطية، وتنعيم لابلاس مصمم أصلاً للخصائص الفئوية."
      }
    },
    {
      num: 29,
      type: "mcq",
      questionEn: "When applying Laplace correction (add-one smoothing) to a categorical feature with K possible values, why must +1 be added to EVERY feature-value count and +K added to Count(C) rather than modifying only zero-count cells (Slides 22–23)?",
      options: {
        A: "Adding +1 to all K feature values increases the sum of counts in class C by K, so adding +K to Count(C) guarantees that the smoothed likelihoods across all K values still form a valid probability distribution summing to 1",
        B: "Adding +1 to non-zero cells is optional and only used to make numbers easier to divide by 10",
        C: "Adding +K to the denominator forces all K feature values to have identical equal probabilities 1/K",
        D: "Modifying only zero-count cells is mathematically preferred whenever Count(C) is even"
      },
      answer: "A",
      hintAr: {
        questionExplain: "السؤال بيسأل ليه في `Laplace correction` لازم نضيف `+1` لكل قيم الخاصية (حتى اللي عدادها مش صفر زي `Overcast | Yes = 3` في `Slide 23`) ونضيف `+K` للمقام `Count(C)` بدل ما نعدل الخانات الصفرية بس؟",
        conceptClue: "جرّب تجمع البسوط الجديدة لكل القيم `K` بعد إضافة `+1` لكل قيمة: `Σ (Count(v, C) + 1) = Count(C) + K`! إيه الشرط الأساسي لأي توزيع احتمالي شرطي `Σ_v P(v | C)`؟",
        watchOut: "تنعيم لابلاس مش بيخلي كل القيم متساوية (`1/K`) لأن العدّادات الأصلية المختلفة بتفضل موجودة في البسط، لكنه بيحافظ على مجموع الاحتمالات يساوي `1`."
      },
      whyEn: "Adding 1 to each of the K distinct feature values increases the numerator sum from Count(C) to Count(C) + K; adding K to the denominator ensures Σ_{v=1}^K P(v|C) = (Count(C)+K)/(Count(C)+K) = 1.",
      explanationAr: {
        questionExplain: "السؤال بيختبر فهمك الرياضي العميق لسبب تطبيق تنعيم لابلاس على جميع قيم الخاصية معاً في البسط والمقام كما في `Slides 22–23`.",
        summary: "الاختيار الصحيح هو (A): إضافة `+1` إلى كل قيمة من القيم الـ `K` ترفع مجموع العدّادات بمقدار `K`، ولذلك إضافة `+K` إلى `Count(C)` في المقام تضمن بقاء مجموع الاحتمالات الشرطية عبر جميع قيم الخاصية مساوياً تماماً لـ `1`.",
        details: [
          "تحقق عملي من `Slides 22–23` لفئة `Play = Yes` (`Count = 6`, `K = 3`): القيم المُنعَّمة هي `Sunny = (1+1)/9 = 2/9`، `Overcast = (3+1)/9 = 4/9`، `Rainy = (2+1)/9 = 3/9`، ومجموعها `2/9 + 4/9 + 3/9 = 9/9 = 1`.",
          "وتحقق لفئة `Play = No` (`Count = 4`, `K = 3`): `Sunny = 4/7`، `Overcast = 1/7`، `Rainy = 2/7`، ومجموعها `4/7 + 1/7 + 2/7 = 7/7 = 1`.",
          "لو كنا عدّلنا الخانة الصفرية فقط بدون تعديل باقي القيم والمقام، لأصبح مجموع الاحتمالات أكبر من `1` وانهار التوزيع الاحتمالي."
        ],
        whyOthersWrong: "• الاختيار (B): خاطئ لأن تطبيق التنعيم على جميع القيم إلزامي رياضياً للحفاظ على تطبيع التوزيع وليس مجرد تبسيط حسابي.\n• الاختيار (C): خاطئ لأن القيم تحتفظ بتفاوتها تبعاً لعدّاداتها الأصلية (مثلاً `4/7` مقابل `1/7` وليست متساوية).\n• الاختيار (D): خاطئ لأن تعديل الخانات الصفرية وحدها يخرق شرط `Σ P = 1` دائماً بغض النظر عن كون `Count(C)` زوجياً أم فردياً."
      }
    },
    {
      num: 30,
      type: "mcq",
      questionEn: "In the 10-observation Outlook = Overcast problem (Slides 22–24), how do the normalized posterior probabilities and predicted class change from BEFORE to AFTER applying Laplace correction (K = 3)?",
      options: {
        A: "Before: P(Yes) = 50%, P(No) = 50% (tie); After: P(Yes) = 100%, P(No) = 0% (predicts Yes)",
        B: "Before: P(Yes) = 100%, P(No) = 0% (predicts Yes); After: P(Yes) ≈ 17.65%, P(No) ≈ 82.35% (flips prediction to No)",
        C: "Before: Score(Yes) = 0.3, Score(No) = 0 → 100% Yes vs 0% No; After: Score(Yes) ≈ 0.2667, Score(No) ≈ 0.0571 → ~82.35% Yes vs ~17.65% No (eliminates zero while still predicting Play = Yes)",
        D: "Before and after Laplace correction produce the exact same scores (0.3 and 0) because Laplace smoothing does not affect binary classification"
      },
      answer: "C",
      hintAr: {
        questionExplain: "السؤال بيقارن نتائج مسألة `Outlook = Overcast` في `Slides 22–24` **قبل** تنعيم لابلاس و **بعد** تنعيم لابلاس (سواء الدرجات أو النسب المئوية أو الفئة المتوقعة).",
        conceptClue: "قارن بين نتيجة `Step 1` في `Slide 22` (قبل التنعيم مع وجود عدّاد صفري) وبين نتيجة `Step 4` في `Slide 24` (بعد إضافة `+1` في البسط و `+K` في المقام للفئتين ثم التطبيع). هل تغيّرت الفئة الفائزة أم تغيّر توزيع الاحتمالات فقط؟",
        watchOut: "انتبه ألا تعكس النسبتين بين `Yes` و `No`، وتذكّر الغرض الأساسي من تنعيم لابلاس في التعامل مع القيم الصفرية دون تشويه القرار المنطقي!"
      },
      whyEn: "Before smoothing, Score(Yes)=0.3 and Score(No)=0 (100% vs 0%); after Laplace correction, Score(Yes)=0.2667 and Score(No)=0.0571, yielding ~82.35% for Yes and ~17.65% for No, removing the zero while preserving the Play = Yes prediction.",
      explanationAr: {
        questionExplain: "السؤال بيختبر فهمك للأثر الرقمي والمنطقي لتنعيم لابلاس في المسألة المحلولة الثانية (`Slides 22–24`).",
        summary: "الاختيار الصحيح هو (C): قبل التنعيم كانت النتيجة `0.3` مقابل `0` (`100%` لـ `Yes` و `0%` لـ `No`)، وبعد التنعيم أصبحت `0.2667` مقابل `0.0571` (`~82.35%` لـ `Yes` و `~17.65%` لـ `No`)، فاختفى الصفر مع بقاء التوقع `Play = Yes`.",
        details: [
          "قبل التنعيم (`Slide 22`): `P(Overcast | No) = 0/4 = 0` جعلت `Score(No) = 0`، مما أوحى باستحالة مطلقة (`0%`) لحدوث `No`.",
          "بعد التنعيم (`Slides 23–24`): أصبحت `P(Overcast | Yes) = 4/9` و `P(Overcast | No) = 1/7`، فأصبحت الاحتمالات البعدية أكثر واقعية (`82.35%` مقابل `17.65%`) دون تغيير القرار المنطقي `Play = Yes`."
        ],
        whyOthersWrong: "• الاختيار (A): خاطئ لأن النتيجة قبل التنعيم لم تكن تعادلاً `50%-50%`، وبعد التنعيم لا يوجد `0%`.\n• الاختيار (B): خاطئ لأنه عكس النسبتين بعد التنعيم وزعم انعكاس التوقع إلى `No`.\n• الاختيار (D): خاطئ لأن تنعيم لابلاس غيّر كلا الدرجتين وألغى الصفر بالكامل."
      }
    },
    {
      num: 31,
      type: "mcq",
      questionEn: "Which classification correctly matches each input feature type from Slide 15 with its exact definition and example?",
      options: {
        A: "Discrete numerical = measurable decimal values (e.g., body weight 75.55, 96.25); Continuous numerical = countable integers (e.g., number of children 10, 30)",
        B: "Categorical = named characteristics (e.g., car models Honda, Mazda, Volvo); Discrete numerical = countable values (e.g., number of children 10, 30); Continuous numerical = measurable values (e.g., body weight 75.55, 96.25)",
        C: "Categorical = measurable real numbers (e.g., body weight); Discrete = text categories (e.g., car models); Continuous = binary True/False attributes",
        D: "Continuous numerical = unordered category labels; Discrete numerical = any feature with a zero count in a frequency table"
      },
      answer: "B",
      hintAr: {
        questionExplain: "السؤال بيختبر التمييز الدقيق بين أنواع الخصائص التلاتة في `Slide 15`: الفئوية `Categorical`، العددية المتقطعة `Discrete`، والعددية المستمرة `Continuous` مع أمثلتها.",
        conceptClue: "اسأل نفسك على كل مثال: موديل العربية (`Honda, Mazda, Volvo`) ده فئة اسمية، عدد الأطفال (`10, 30`) بيتعدّ (`countable`)، ووزن الجسم (`75.55, 96.25`) بيتقاس (`measurable`)!",
        watchOut: "فخ الامتحان الكلاسيكي هو تبديل تعريف ومثال `Discrete` مع `Continuous` — راجع ترتيبهم كويس قبل ما تختار!"
      },
      whyEn: "Slide 15 classifies car models (Honda, Mazda, Volvo) as Categorical, countable values like number of children (10, 30) as Discrete numerical, and measurable values like body weight (75.55, 96.25) as Continuous numerical.",
      explanationAr: {
        questionExplain: "السؤال بيختبر حفظك وفهمك لتصنيف أنواع الخصائص وأمثلتها الواردة حرفياً في `Slide 15`.",
        summary: "الاختيار الصحيح هو (B): الفئوية `Categorical` تمثل صفات اسمية (مثل `Honda, Mazda, Volvo`)، والمتقطعة `Discrete` قيم عددية قابلة للعدّ (مثل عدد الأطفال `10, 30`)، والمستمرة `Continuous` قيم عددية قابلة للقياس (مثل وزن الجسم `75.55, 96.25`).",
        details: [
          "التقسيم الهرمي في `Slide 15`: النوعان الرئيسيان هما `Categorical` و `Numerical`.",
          "والخصائص العددية `Numerical` تنقسم بدورها إلى نوعين فرعيين: `Discrete` (قابلة للعدّ `Countable`) و `Continuous` (قابلة للقياس `Measurable`)."
        ],
        whyOthersWrong: "• الاختيار (A): خاطئ لأنه عكس تعريف ومثال `Discrete` مع `Continuous`.\n• الاختيار (C): خاطئ لأنه خلط بين الفئات النصية والأرقام القابلة للقياس والقيم المنطقية.\n• الاختيار (D): خاطئ لأن التصنيف يعتمد على طبيعة القيم (اسمية / قابلة للعدّ / قابلة للقياس) وليس على وجود عدّاد صفري."
      }
    },
    {
      num: 32,
      type: "mcq",
      questionEn: "What does 'Algorithm Dependency' (Slide 15) imply when a Naive Bayes classifier receives a dataset containing BOTH categorical features (e.g., Outlook, Windy) and numerical features (e.g., Temp, Humidity)?",
      options: {
        A: "All categorical columns must be converted into arbitrary numbers and modeled with the Gaussian PDF",
        B: "Naive Bayes cannot handle mixed datasets and must train two separate, incompatible classifiers",
        C: "All numerical columns must be dropped because Naive Bayes only supports frequency counting",
        D: "Naive Bayes applies type-appropriate likelihood rules to each feature—frequency probabilities (with optional Laplace smoothing) for categorical features and a PDF such as Gaussian for numerical features—and multiplies them together with the class prior"
      },
      answer: "D",
      hintAr: {
        questionExplain: "السؤال بيسأل عن معنى مبدأ اعتماد الخوارزمية على نوع الخصائص `Algorithm Dependency` (`Slide 15`) لما نطبّقه على جدول مختلط فيه خصائص فئوية وعددية معاً زي `Slides 16–19`.",
        conceptClue: "بص على معادلة `Slide 19` في مثال `Play Tennis` المختلط: عملنا إيه مع `Outlook` و `Windy`؟ وعملنا إيه مع `Temp = 66` و `Humidity = 90`؟ وإزاي جمعناهم في معادلة واحدة؟",
        watchOut: "مش بنرمي الأعمدة العددية، ومش بنحوّل `Sunny/Rainy` لتوزيع غاوسي؛ كل خاصية بتتحسب بقانون نوعها وكلهم بيتضربوا مع `P(y)`!"
      },
      whyEn: "Slide 15 states that Naive Bayes rules depend on the feature type, and Slides 16–19 demonstrate combining frequency-based categorical likelihoods with Gaussian PDF values for numerical features inside one unified product with the class prior.",
      explanationAr: {
        questionExplain: "السؤال بيختبر فهمك لتكامل `Slide 15` (`Algorithm Dependency`) مع التطبيق المختلط في `Slides 16–19`.",
        summary: "الاختيار الصحيح هو (D): يطبّق `Naive Bayes` القاعدة المناسبة لنوع كل خاصية على حدة — احتمالات تكرارية (مع إمكانية تنعيم لابلاس) للخصائص الفئوية ودالة كثافة احتمال مثل `Gaussian PDF` للخصائص العددية — ثم يضربها جميعاً في الاحتمال القبلي للفئة.",
        details: [
          "بفضل افتراض الاستقلال الشرطي، يمكن مزج نماذج احتمال مختلفة لكل خاصية داخل نفس حاصل الضرب `P(y) · Π P(x_i | y)`.",
          "في `Slide 19`: ضُرب `P(Sunny|Yes) = 2/9` و `P(True|Yes) = 3/9` (فئوية) مباشرةً في `f:Temp_Yes(66)` و `f:Humidity_Yes(90)` (عددية عبر التوزيع الغاوسي) وفي `P(Yes) = 9/14`."
        ],
        whyOthersWrong: "• الاختيار (A): خاطئ لأن القيم الفئوية الاسمية ليس لها متوسط أو تباين ذو معنى لتطبيق `Gaussian PDF`.\n• الاختيار (B): خاطئ لأن `Naive Bayes` يتعامل بسهولة مع الجداول المختلطة داخل معادلة ضرب واحدة كما في `Slide 19`.\n• الاختيار (C): خاطئ لأن `Naive Bayes` يدعم الخصائص العددية عبر دوال الكثافة الاحتمالية ولا يحذفها."
      }
    },
    {
      num: 33,
      type: "mcq",
      questionEn: "Using the Gaussian parameter formulas from Slide 17 (m = (1/n) Σ x_i and σ² = (1/n) Σ (x_i - m)²) on the Slide 18 Play Tennis values for Temp | Yes = {64, 68, 69, 70, 72}, what are the mean m, variance σ², and standard deviation σ?",
      options: {
        A: "m = 68.6, σ² = 7.04, and σ = √7.04 ≈ 2.65",
        B: "m = 7.04, σ² = 68.6, and σ = 8.28",
        C: "m = 68.6, σ² = 2.65, and σ = 7.04",
        D: "m = 74.6, σ² = 49.84, and σ = 7.06"
      },
      answer: "A",
      hintAr: {
        questionExplain: "السؤال بيختبر فهمك الدقيق لمعاني وقوانين الرموز الثلاثة في التوزيع الغاوسي (`m`, `σ²`, `σ`) في `Slide 17` عبر تطبيقها الفعلي على درجات الحرارة الخمس لفئة `Play = Yes` في `Slide 18`: `{64, 68, 69, 70, 72}`.",
        conceptClue: "احسب أولاً المتوسط `m = (64 + 68 + 69 + 70 + 72) / 5`، ثم احسب متوسط مربعات الفروق عن المتوسط `σ² = (1/5) Σ (x_i - m)²`، وأخيراً خد الجذر التربيعي لتحصل على الانحراف المعياري `σ`.",
        watchOut: "اوعى تبدّل بين `m` (المتوسط) و `σ²` (التباين) و `σ` (الانحراف المعياري)! وخد بالك إن قيم `74.6` و `7.06` تخص `Temp | No` مش `Temp | Yes`!"
      },
      whyEn: "For {64, 68, 69, 70, 72}, m = 343/5 = 68.6, squared deviations sum to 21.16 + 0.36 + 0.16 + 1.96 + 11.56 = 35.2, so σ² = 35.2/5 = 7.04 and σ = √7.04 ≈ 2.65 (matching Slide 18).",
      explanationAr: {
        questionExplain: "السؤال بيختبر معرفتك بمعنى كل رمز في معادلات `Slide 17` وقدرتك على حسابها عددياً على بيانات `Slide 18`.",
        summary: "الاختيار الصحيح هو (A): المتوسط الحسابي هو `m = 68.6`، والتباين هو `σ² = 7.04`، والانحراف المعياري هو `σ = √7.04 ≈ 2.65` وهو المطابق تماماً لجدول `Slide 18`.",
        details: [
          "المتوسط `Mean (m)`: `(64 + 68 + 69 + 70 + 72) / 5 = 343 / 5 = 68.6`.",
          "مربعات الفروق `(x_i - 68.6)²`: `(-4.6)² = 21.16`، `(-0.6)² = 0.36`، `(0.4)² = 0.16`، `(1.4)² = 1.96`، `(3.4)² = 11.56`، ومجموعها `35.2`.",
          "التباين `Variance (σ²)`: `35.2 / 5 = 7.04`، والانحراف المعياري `Standard Deviation (σ)`: `√7.04 ≈ 2.6533 ≈ 2.65`."
        ],
        whyOthersWrong: "• الاختيار (B): خاطئ لأنه بدّل بين قيمة المتوسط `m` وقيمة التباين `σ²`.\n• الاختيار (C): خاطئ لأنه بدّل بين التباين `σ²` والانحراف المعياري `σ` (التباين هو مربع الانحراف المعياري، وليس العكس).\n• الاختيار (D): خاطئ لأن `m = 74.6` و `σ = 7.06` هي قيم `Temp | No` (`{65, 71, 72, 80, 85}`) وليست `Temp | Yes`."
      }
    },
    {
      num: 34,
      type: "mcq",
      questionEn: "In a two-class Gaussian Naive Bayes classifier, suppose an observation x yields densities f(x | A) = 0.02 and f(x | B) = 0.04, while the class priors are unequal: P(A) = 0.8 and P(B) = 0.2. Following Slide 27, which class is predicted?",
      options: {
        A: "Class B, because Gaussian Naive Bayes always selects the class with the larger density f(x | C) regardless of prior probabilities",
        B: "Neither class, because Gaussian Naive Bayes is undefined whenever P(A) ≠ P(B)",
        C: "Class A, because with unequal priors we compare P(C) · f(x | C), giving Score(A) = 0.8 × 0.02 = 0.016 > Score(B) = 0.2 × 0.04 = 0.008",
        D: "Class B, because we add each prior to its density, giving 0.2 + 0.04 = 0.24 versus 0.8 + 0.02 = 0.82"
      },
      answer: "C",
      hintAr: {
        questionExplain: "السؤال بيختبر القاعدة المهمة في `Step 3` من `Slide 27` لما تكون الاحتمالات القبلية `prior probabilities` للفئتين غير متساوية (`P(A) = 0.8`, `P(B) = 0.2`) وفيه فئة كثافتها أعلى لكن احتمالها القبلي أقل.",
        conceptClue: "طبّق قاعدة بايز المذكورة في `Slide 27`: «`If the priors differ, calculate the density multiplied by the prior for each class before making the prediction`». احسب `P(A) × f(x | A)` و `P(B) × f(x | B)` وقارنهم!",
        watchOut: "لا تكتفِ بمقارنة `f(x | A)` و `f(x | B)` لما تكون الـ `priors` مختلفة! ولا تجمعهم بدل ما تضربهم!"
      },
      whyEn: "Slide 27 specifies that when priors differ, each class's Gaussian density must be multiplied by its prior: Score(A) = 0.8 × 0.02 = 0.016 > Score(B) = 0.2 × 0.04 = 0.008, so Class A is predicted.",
      explanationAr: {
        questionExplain: "السؤال بيختبر تطبيقك العملي لقاعدة الاحتمالات القبلية غير المتساوية في `Gaussian Naive Bayes` كما وردت في `Slide 27`.",
        summary: "الاختيار الصحيح هو (C): عند اختلاف الاحتمالات القبلية نضرب كل كثافة في احتمالها القبلي، فنحصل على `Score(A) = 0.8 × 0.02 = 0.016` مقابل `Score(B) = 0.2 × 0.04 = 0.008`، وبالتالي يتوقع المصنف `Class A`.",
        details: [
          "مقارنة الكثافات وحدها `f(x | A)` مقابل `f(x | B)` لا تكفي إلا في حالة تساوي الاحتمالات القبلية `P(A) = P(B)`.",
          "هنا رغم أن كثافة `Class B` ضعف كثافة `Class A` (`0.04` مقابل `0.02`)، فإن شيوع `Class A` بأربعة أضعاف (`0.8` مقابل `0.2`) يجعل الدرجة البعدية لـ `Class A` هي الضعف (`0.016` مقابل `0.008`)."
        ],
        whyOthersWrong: "• الاختيار (A): خاطئ لأنه تجاهل الـ `priors` غير المتساوية وهو ما تحذر منه `Slide 27` صراحةً.\n• الاختيار (B): خاطئ لأن `Gaussian Naive Bayes` يعمل طبيعياً مع أي `priors` عن طريق ضربها في الكثافات.\n• الاختيار (D): خاطئ لأن نظرية بايز تضرب الاحتمال القبلي في الكثافة ولا تجمعهما (كما أن الرقم `0.82` أكبر من `0.24` أصلاً!)."
      }
    },
    {
      num: 35,
      type: "mcq",
      questionEn: "Applying Laplace correction (K = 3 for Outlook: Sunny, Overcast, Rainy) to the 14-instance Play Tennis frequency table on Slide 8 (Play = Yes has 9 total with Overcast = 4; Play = No has 5 total with Overcast = 0), what are the smoothed likelihoods P(Overcast | Yes) and P(Overcast | No)?",
      options: {
        A: "P(Overcast | Yes) = 4/9 ≈ 0.4444 and P(Overcast | No) = 1/5 = 0.2000",
        B: "P(Overcast | Yes) = 5/10 = 0.5000 and P(Overcast | No) = 1/6 ≈ 0.1667",
        C: "P(Overcast | Yes) = 5/11 ≈ 0.4545 and P(Overcast | No) = 1/7 ≈ 0.1429",
        D: "P(Overcast | Yes) = 5/12 ≈ 0.4167 and P(Overcast | No) = 1/8 = 0.1250"
      },
      answer: "D",
      hintAr: {
        questionExplain: "السؤال بيربط جدول `Play Tennis` المكون من `14` صف في `Slide 8` (`Yes = 9`, `No = 5`) بمشكلة `P(Overcast | No) = 0` وتنعيم لابلاس في `Slide 14`.",
        conceptClue: "عوّض في قانون تنعيم لابلاس `(Count(x_i, C) + 1) / (Count(C) + K)` حيث `K = 3` لخاصية `Outlook`، وطبّق نفس القاعدة على الفئتين `Yes` و `No` معاً.",
        watchOut: "انتبه للفرق بين إجمالي الفئات في جدول الـ `14` صف (`Slide 8`) وبين جدول الـ `10` صفوف (`Slide 22`)، وتأكد من إضافة `K` وليس `1` أو `2` للمقام!"
      },
      whyEn: "With Count(Yes) = 9, Count(No) = 5, and K = 3, Laplace smoothing yields P(Overcast|Yes) = (4+1)/(9+3) = 5/12 ≈ 0.4167 and P(Overcast|No) = (0+1)/(5+3) = 1/8 = 0.1250.",
      explanationAr: {
        questionExplain: "السؤال بيختبر تطبيقك لقانون `Laplace Correction` مباشرةً على جدول `Play Tennis` الكامل ذي الـ `14` عينة في `Slides 8 & 14`.",
        summary: "الاختيار الصحيح هو (D): بتطبيق تنعيم لابلاس مع `K = 3` على جدول الـ `14` عينة نحصل على `P(Overcast | Yes) = (4 + 1)/(9 + 3) = 5/12 ≈ 0.4167` و `P(Overcast | No) = (0 + 1)/(5 + 3) = 1/8 = 0.1250`.",
        details: [
          "في جدول `Slide 8`: إجمالي `Play = Yes` هو `9` (منها `Overcast = 4`)، وإجمالي `Play = No` هو `5` (منها `Overcast = 0`).",
          "عدد القيم الممكنة لخاصية `Outlook` هو `K = 3` (`Sunny`, `Overcast`, `Rainy`).",
          "للتحقق من صحة التوزيع بعد التنعيم لفئة `No`: `Sunny = 4/8`، `Overcast = 1/8`، `Rainy = 3/8`، والمجموع `8/8 = 1`."
        ],
        whyOthersWrong: "• الاختيار (A): خاطئ لأنه لم يطبق التنعيم على `Yes` ولم يضف `K = 3` إلى مقام `No`.\n• الاختيار (B): خاطئ لأنه أضاف `1` فقط للمقامين (`9+1=10`, `5+1=6`) بدلاً من `K = 3`.\n• الاختيار (C): خاطئ لأنه أضاف `2` (عدد الفئات) للمقامين بدلاً من `K = 3` (عدد قيم الخاصية)."
      }
    },
    {
      num: 36,
      type: "mcq",
      questionEn: "In the Gaussian height classification problem (Slides 25–27, observed height x = 180 cm), Class B (μ_B = 160, σ_B = 5) has a larger front factor 1/(5√(2π)) ≈ 0.0798 than Class A (μ_A = 170, σ_A = 10, factor ≈ 0.0399). Why is f(180 | B) ≈ 0.00002672 still ~900× smaller than f(180 | A) ≈ 0.024197?",
      options: {
        A: "Because the Gaussian PDF always favors whichever class has the numerically larger mean μ regardless of x",
        B: "Because x = 180 cm lies 4 standard deviations above μ_B (exponent -8, giving e^(-8) ≈ 0.000335), whereas it lies only 1 standard deviation above μ_A (exponent -0.5, giving e^(-0.5) ≈ 0.6065), so exponential decay dominates",
        C: "Because standard deviation σ_B = 5 is squared in the denominator of 1/(σ√(2π)), making the front factor smaller than Class A's",
        D: "Because Class B has a negative Gaussian density that gets truncated near zero"
      },
      answer: "B",
      hintAr: {
        questionExplain: "السؤال بيختبر فهمك الحدسي والرياضي لمسألة الطول في `Slides 25–27`: رغم إن المعامل الأمامي لفئة `B` (`1/12.5331`) ضعف المعامل الأمامي لفئة `A` (`1/25.0663`)، ليه الكثافة النهائية لفئة `B` طلعت أصغر بـ `900` مرة تقريباً؟",
        conceptClue: "قارن بين بُعد `x = 180` عن كل متوسط مقيساً بعدد الانحرافات المعيارية `|x - μ| / σ`، وتأثير التربيع في الأس `-(z² / 2)` على الدالة الأسية `e^(-z²/2)`!",
        watchOut: "المعامل الأمامي فيه `σ` مش `σ²`، ودالة الكثافة الغاوسية عمرها ما بتكون سالبة!"
      },
      whyEn: "At x = 180 cm, Class B is 4 standard deviations away (exponent -(4²)/2 = -8, e^(-8) ≈ 0.000335), whereas Class A is only 1 standard deviation away (exponent -(1²)/2 = -0.5, e^(-0.5) ≈ 0.6065); the quadratic exponential decay overwhelmingly dominates the 2× front-factor difference.",
      explanationAr: {
        questionExplain: "السؤال بيختبر فهمك العميق لسلوك دالة الكثافة الغاوسية في مسألة الطول (`Slides 25–27`) ولماذا يُهزم المعامل الأمامي أمام التضاؤل الأسي.",
        summary: "الاختيار الصحيح هو (B): القيمة `180 cm` تبعد `4` انحرافات معيارية عن متوسط `Class B` (الأس `-8` ويعطي `e^(-8) ≈ 0.000335`) مقابل انحراف معياري واحد فقط عن متوسط `Class A` (الأس `-0.5` ويعطي `e^(-0.5) ≈ 0.6065`)، ولذلك يسيطر التضاؤل الأسي السريع تماماً على النتيجة.",
        details: [
          "في `Class A`: `z_A = (180 - 170)/10 = 1`، فيكون الأس `-z_A² / 2 = -0.5` و `e^(-0.5) ≈ 0.60653`، وتنتج الكثافة `0.024197`.",
          "في `Class B`: `z_B = (180 - 160)/5 = 4`، فيكون الأس `-z_B² / 2 = -8` و `e^(-8) ≈ 0.0003355`، فتنهار الكثافة إلى `0.00002672` رغم أن قمة منحنى `Class B` أعلى مرتين عند مركزها `160 cm`.",
          "النسبة بين الكثافتين: `0.024197 / 0.00002672 ≈ 905` مرة لصالح `Class A`."
        ],
        whyOthersWrong: "• الاختيار (A): خاطئ لأن الكثافة تعتمد على قرب `x` من المتوسط `μ` بوحدات `σ`، فلو كان `x = 160 cm` لفازت `Class B` بسهولة رغم صغر متوسطها.\n• الاختيار (C): خاطئ لأن المقام في المعامل الأمامي هو `σ√(2π)` وليس `σ²√(2π)`.\n• الاختيار (D): خاطئ لأن الدالة الغاوسية `f(x)` موجبة دائماً لجميع قيم `x` الحقيقية."
      }
    }
  ],
  problems: [
    {
      id: "4.1",
      kind: "notebook",
      slideRef: "Slides 8–13",
      shortLabelAr: "مثال Play Tennis الكلاسيكي (14 يوم — خصائص فئوية)",
      titleEn: "Naive Bayes Worked Example: Play Tennis Dataset (Categorical Features)",
      titleAr: "مثال محلول: تصنيف عينة Play Tennis بمصنف بايز الساذج (14 مشاهدة)",
      givenEn: "We are given the classic 14-instance Play Tennis training dataset with 4 categorical features (Outlook, Temp, Humidity, Windy) and binary target class Play ∈ {Yes, No}, together with Table 1 (Frequency of Each Feature Value by Class) and the Test Instance Query X = (Outlook = Rainy, Temp = Hot, Humidity = Normal, Windy = True).",
      requiredEn: "Using the Naive Bayes classifier (omitting the common denominator), compute the unnormalized class scores for Play = Yes and Play = No, determine the normalized posterior probabilities, and predict whether Play = Yes or Play = No.",
      dataBlocks: [
        {
          type: "table",
          headers: ["Day", "Outlook", "Temp", "Humidity", "Windy", "Play"],
          rows: [
            ["1", "Sunny", "Hot", "High", "False", "No"],
            ["2", "Sunny", "Hot", "High", "True", "No"],
            ["3", "Overcast", "Hot", "High", "False", "Yes"],
            ["4", "Rainy", "Mild", "High", "False", "Yes"],
            ["5", "Rainy", "Cool", "Normal", "False", "Yes"],
            ["6", "Rainy", "Cool", "Normal", "True", "No"],
            ["7", "Overcast", "Cool", "Normal", "True", "Yes"],
            ["8", "Sunny", "Mild", "High", "False", "No"],
            ["9", "Sunny", "Cool", "Normal", "False", "Yes"],
            ["10", "Sunny", "Mild", "Normal", "False", "Yes"],
            ["11", "Sunny", "Mild", "Normal", "True", "Yes"],
            ["12", "Overcast", "Mild", "High", "True", "Yes"],
            ["13", "Overcast", "Hot", "Normal", "False", "Yes"],
            ["14", "Rainy", "Mild", "High", "True", "No"]
          ]
        },
        {
          type: "table",
          headers: ["Feature (Table 1)", "Value", "Play = Yes", "Play = No"],
          rows: [
            ["Outlook", "Sunny", "3", "3"],
            ["Outlook", "Overcast", "4", "0"],
            ["Outlook", "Rainy", "2", "2"],
            ["Temperature", "Hot", "2", "2"],
            ["Temperature", "Mild", "4", "2"],
            ["Temperature", "Cool", "3", "1"],
            ["Humidity", "High", "3", "4"],
            ["Humidity", "Normal", "6", "1"],
            ["Windy", "True", "3", "3"],
            ["Windy", "False", "6", "2"],
            ["Class Prior Probability", "Total = 14", "9/14", "5/14"]
          ]
        },
        {
          type: "table",
          headers: ["Test Query: Outlook", "Temp", "Humidity", "Windy", "Play"],
          rows: [
            ["Rainy", "Hot", "Normal", "True", "?"]
          ]
        }
      ],
      formulas: [
        {
          labelEn: "Bayes' Theorem for Posterior Class Probability (Slides 6 & 10–11)",
          math: "P(y | X) = [P(X | y) × P(y)] / P(X)",
          latex: "P(y \\mid X) = \\frac{P(X \\mid y) \\cdot P(y)}{P(X)}",
          noteAr: "المقام `P(X)` ثابت لكل الفئات لنفس عينة الاختبار، لذلك نكتفي بمقارنة البسط في قاعدة التصنيف."
        },
        {
          labelEn: "Naive Bayes Proportional Form & Classification Rule (Slides 7 & 12–13)",
          math: "P(y | x_1, ..., x_m) ∝ P(y) Π_{i=1}^m P(x_i | y),   ŷ = argmax_y P(y) Π_{i=1}^m P(x_i | y)",
          latex: "P(y \\mid x_1, x_2, \\dots, x_m) \\propto P(y)\\prod_{i=1}^{m} P(x_i \\mid y), \\qquad \\hat{y} = \\arg\\max_{y}\\; P(y)\\prod_{i=1}^{m} P(x_i \\mid y)",
          noteAr: "بافتراض الاستقلال الشرطي، نضرب الاحتمالات الشرطية للخصائص الأربع في الاحتمال القبلي لكل فئة ثم نختار الفئة الأعلى."
        }
      ],
      examSteps: [
        {
          titleEn: "Step 1: Write the Full Bayes' Theorem Equations for Both Classes (Slides 10–11)",
          textEn: "For the query X = (Outlook = Rainy, Temp = Hot, Humidity = Normal, Windy = True), write Bayes' theorem for Play = Yes and Play = No. Notice both share the exact same denominator P(X).",
          math: "P(Play = y | Rainy, Hot, Normal, True) = [P(Rainy, Hot, Normal, True | Play = y) × P(y)] / P(Rainy, Hot, Normal, True)",
          latex: "\\begin{aligned} P(\\text{Play}=\\text{Yes} \\mid X) &= \\frac{P(\\text{Rainy}, \\text{Hot}, \\text{Normal}, \\text{True} \\mid \\text{Yes}) \\times P(\\text{Yes})}{P(\\text{Rainy}, \\text{Hot}, \\text{Normal}, \\text{True})} \\\\[6pt] P(\\text{Play}=\\text{No} \\mid X) &= \\frac{P(\\text{Rainy}, \\text{Hot}, \\text{Normal}, \\text{True} \\mid \\text{No}) \\times P(\\text{No})}{P(\\text{Rainy}, \\text{Hot}, \\text{Normal}, \\text{True})} \\end{aligned}",
          table: null
        },
        {
          titleEn: "Step 2: Omit the Denominator & Compute Unnormalized Score for Play = Yes (Slide 12)",
          textEn: "Drop the constant denominator P(X) and expand using conditional independence. Read counts from Table 1 for Play = Yes (total 9 instances out of 14): Rainy = 2/9, Hot = 2/9, Normal = 6/9, True = 3/9, and prior P(Yes) = 9/14.",
          math: "Score(Yes) = (2/9) × (2/9) × (6/9) × (3/9) × (9/14) = 648 / 91854 ≈ 0.00705",
          latex: "\\begin{aligned} \\text{Score}(\\text{Yes}) &= P(\\text{Rainy}\\mid\\text{Yes}) \\times P(\\text{Hot}\\mid\\text{Yes}) \\times P(\\text{Normal}\\mid\\text{Yes}) \\times P(\\text{True}\\mid\\text{Yes}) \\times P(\\text{Yes}) \\\\[4pt] &= \\frac{2}{9} \\times \\frac{2}{9} \\times \\frac{6}{9} \\times \\frac{3}{9} \\times \\frac{9}{14} = \\frac{648}{91854} \\approx 0.007055 \\approx 0.00705 \\end{aligned}",
          table: null
        },
        {
          titleEn: "Step 3: Compute Unnormalized Score for Play = No (Slide 13 — Exact Value vs. Printed Slide Note)",
          textEn: "Read counts from Table 1 for Play = No (total 5 instances out of 14): Rainy = 2/5, Hot = 2/5, Normal = 1/5, True = 3/5, and prior P(No) = 5/14. Exact arithmetic gives 60/8750 ≈ 0.00686 (note: Slide 13 prints 0.00137 by accidentally omitting the factor 5 in 5/14, i.e., 12/8750).",
          math: "Score(No) = (2/5) × (2/5) × (1/5) × (3/5) × (5/14) = 60 / 8750 ≈ 0.00686   [Slide 13 prints 0.00137]",
          latex: "\\begin{aligned} \\text{Score}(\\text{No}) &= P(\\text{Rainy}\\mid\\text{No}) \\times P(\\text{Hot}\\mid\\text{No}) \\times P(\\text{Normal}\\mid\\text{No}) \\times P(\\text{True}\\mid\\text{No}) \\times P(\\text{No}) \\\\[4pt] &= \\frac{2}{5} \\times \\frac{2}{5} \\times \\frac{1}{5} \\times \\frac{3}{5} \\times \\frac{5}{14} = \\frac{60}{8750} = \\frac{12}{1750} \\approx 0.006857 \\approx 0.00686 \\end{aligned}",
          table: null
        },
        {
          titleEn: "Step 4: Normalize Posterior Probabilities & Make Final Classification Decision",
          textEn: "Normalize the unnormalized scores so they sum to 1. Under exact arithmetic, P(Yes | X) ≈ 50.71% > P(No | X) ≈ 49.29%; using Slide 13's printed 0.00137 gives P(Yes | X) ≈ 83.73% > P(No | X) ≈ 16.27%. In BOTH cases, Play = Yes wins.",
          math: "P(Yes | X) = 0.007055 / (0.007055 + 0.006857) ≈ 0.5071 (50.71%),   P(No | X) ≈ 0.4929 (49.29%)",
          latex: "\\begin{aligned} P(\\text{Yes} \\mid X) &= \\frac{0.007055}{0.007055 + 0.006857} \\approx 0.5071 \\; (50.71\\%) \\\\[4pt] P(\\text{No} \\mid X) &= \\frac{0.006857}{0.007055 + 0.006857} \\approx 0.4929 \\; (49.29\\%) \\end{aligned}",
          table: {
            type: "table",
            headers: ["Class", "Product Formula", "Exact Score", "Exact Normalized Posterior", "Slide 13 Printed / Normalized"],
            rows: [
              ["Play = Yes", "(2/9)(2/9)(6/9)(3/9)(9/14)", "0.007055 (0.00705)", "50.71%", "0.00705 (83.73%)"],
              ["Play = No", "(2/5)(2/5)(1/5)(3/5)(5/14)", "0.006857 (0.00686)", "49.29%", "0.00137* (16.27%)"]
            ]
          }
        }
      ],
      finalAnswerEn: "Predicted Class: Play = Yes (Exact scores: 0.007055 vs. 0.006857 → 50.71% vs. 49.29%; Slide 13 printed: 0.00705 vs. 0.00137 → both predict Play = Yes).",
      finalAnswerLatex: "\\hat{y} = \\text{Play} = \\text{Yes} \\quad (0.007055 > 0.006857, \\; P(\\text{Yes}\\mid X) \\approx 50.71\\%)",
      finalAnswerAr: "القرار النهائي: يتوقع المصنف `Play = Yes` لأن درجة `Yes` (`0.007055`) أكبر من درجة `No` (`0.006857` بالحساب الدقيق، وأكبر كذلك من `0.00137` المطبوعة في `Slide 13`).",
      explanationAr: {
        overview: "المثال ده هو المثال الكلاسيكي الأشهر في `Naive Bayes` على جدول `Play Tennis` (`14` يوم)، وبنتعلّم فيه إزاي نحول جدول البيانات الخام لجدول تكرارات (`Table 1`) ثم نحسب درجة كل فئة بدون المقام المشترك `P(X)`.",
        steps: [
          "الخطوة 1: بنعدّ حالات كل فئة في الـ `14` صف: نلاقي `9` حالات `Play = Yes` و `5` حالات `Play = No`، فيكون `P(Yes) = 9/14` و `P(No) = 5/14`.",
          "الخطوة 2: بنجهّز جدول التكرارات `Table 1` لكل قيمة خاصية داخل كل فئة (مثلاً مع `Yes` نجد `Rainy = 2`, `Hot = 2`, `Normal = 6`, `True = 3`).",
          "الخطوة 3: بنحذف المقام الثابت `P(Rainy, Hot, Normal, True)` ونضرب الاحتمالات الشرطية الأربع (مقسومة على عدد حالات الفئة: `9` لـ `Yes` و `5` لـ `No`) في الاحتمال القبلي للفئة.",
          "الخطوة 4: لفئة `Yes` نضرب `(2/9)×(2/9)×(6/9)×(3/9)×(9/14) = 0.007055`، ولفئة `No` نضرب `(2/5)×(2/5)×(1/5)×(3/5)×(5/14) = 0.006857`، وبعد التطبيع نجد `50.71%` لـ `Yes` مقابل `49.29%` لـ `No`، إذن القرار `Play = Yes`."
        ],
        examTip: "انتبه جداً للخطأ المطبعي الشهير في `Slide 13`! حاصل ضرب `(2/5) × (2/5) × (1/5) × (3/5) × (5/14)` بالآلة الحاسبة يساوي `60 / 8750 = 0.006857` (≈ `0.00686`) لأن الـ `5` في البسط بتختصر مع واحدة من الـ `5` في المقام. لكن `Slide 13` طبع `0.00137` (ناتج `12 / 8750` أي كأنه ضرب في `1/14` ونسي البسط `5`!). في الامتحان اكتب الكسور الخمسة بوضوح واحسب الناتج الدقيق `0.00686` بآلتك الحاسبة — والمطمئن إن في الحالتين `Play = Yes` هو الفائز!"
      }
    },
    {
      id: "4.2",
      kind: "notebook",
      slideRef: "Slide 14 (with Slide 8 Table 1)",
      shortLabelAr: "مشكلة الاحتمال الصفري وتنعيم لابلاس على Play Tennis",
      titleEn: "Zero-Frequency Problem & Laplace Correction on Play Tennis (Overcast | No = 0)",
      titleAr: "مثال محلول: مشكلة الاحتمال الصفري وتصحيح لابلاس على خاصية Outlook في Play Tennis",
      givenEn: "From the 14-instance Play Tennis Table 1 (Slide 8), Count(Play = Yes) = 9 and Count(Play = No) = 5. The Outlook feature has K = 3 possible values {Sunny, Overcast, Rainy}, and the cell (Outlook = Overcast, Play = No) has count 0, yielding P(Overcast | No) = 0/5 = 0 (Slide 14).",
      requiredEn: "Show how P(Overcast | No) = 0 collapses the multi-feature Naive Bayes score for a query such as X = (Overcast, Hot, Normal, True), then apply Laplace Correction (+1 numerator, +K denominator) to fix the zero probability and verify the smoothed Outlook likelihood distribution for both classes.",
      dataBlocks: [
        {
          type: "table",
          headers: ["Outlook Value (K = 3)", "Count (Play = Yes)", "Count (Play = No)", "Raw P(v | Yes)", "Raw P(v | No)"],
          rows: [
            ["Sunny", "3", "3", "3/9 = 0.3333", "3/5 = 0.6000"],
            ["Overcast (Zero Cell!)", "4", "0", "4/9 = 0.4444", "0/5 = 0.0000"],
            ["Rainy", "2", "2", "2/9 = 0.2222", "2/5 = 0.4000"],
            ["Class Total Count(C)", "9", "5", "Sum = 1.0000", "Sum = 1.0000"]
          ]
        }
      ],
      formulas: [
        {
          labelEn: "Zero-Frequency Failure in Multi-Feature Naive Bayes (Slide 14)",
          math: "If any P(x_j | C) = 0  ⇒  Score(C) = P(C) · Π_{i=1}^m P(x_i | C) = 0",
          latex: "\\text{If } P(x_j \\mid C) = 0 \\;\\Longrightarrow\\; \\text{Score}(C) = P(C)\\prod_{i=1}^{m} P(x_i \\mid C) = 0",
          noteAr: "وجود صفر واحد في البسط يصفر حاصل الضرب كله ويلغي تأثير كل الخصائص التانية في النموذج."
        },
        {
          labelEn: "Laplace Correction / Add-One Smoothing Formula (Slides 14 & 22)",
          math: "P_Laplace(x_i | C) = [Count(x_i, C) + 1] / [Count(C) + K]",
          latex: "P_{\\text{Laplace}}(x_i \\mid C) = \\frac{\\text{Count}(x_i, C) + 1}{\\text{Count}(C) + K}",
          noteAr: "نضيف `+1` لكل عدّاد في البسط ونضيف `+K` (عدد القيم الممكنة للخاصية؛ هنا `K = 3` لـ `Outlook`) في المقام لكلتا الفئتين."
        }
      ],
      examSteps: [
        {
          titleEn: "Step 1: Demonstrate Zero-Frequency Collapse on Query X = (Overcast, Hot, Normal, True)",
          textEn: "Evaluate the unsmoothed Play Tennis Naive Bayes scores when Outlook = Overcast. Even though Hot, Normal, and True all have non-zero counts in Play = No, the single zero factor P(Overcast | No) = 0/5 annihilates Score(No).",
          math: "Score_raw(Yes) = (4/9)(2/9)(6/9)(3/9)(9/14) ≈ 0.01411,   Score_raw(No) = (0/5)(2/5)(1/5)(3/5)(5/14) = 0",
          latex: "\\begin{aligned} \\text{Score}_{\\text{raw}}(\\text{Yes}) &= \\frac{4}{9} \\times \\frac{2}{9} \\times \\frac{6}{9} \\times \\frac{3}{9} \\times \\frac{9}{14} \\approx 0.014109 \\\\[4pt] \\text{Score}_{\\text{raw}}(\\text{No}) &= \\frac{0}{5} \\times \\frac{2}{5} \\times \\frac{1}{5} \\times \\frac{3}{5} \\times \\frac{5}{14} = 0 \\end{aligned}",
          table: null
        },
        {
          titleEn: "Step 2: Apply Laplace Correction (+1 Numerator, +K Denominator) to Outlook (K = 3)",
          textEn: "Because Outlook takes K = 3 distinct values (Sunny, Overcast, Rainy), add 1 to every count and add K = 3 to each class total: Count(Yes) + 3 = 9 + 3 = 12 and Count(No) + 3 = 5 + 3 = 8.",
          math: "P_Laplace(Overcast | Yes) = (4 + 1)/(9 + 3) = 5/12 ≈ 0.4167,   P_Laplace(Overcast | No) = (0 + 1)/(5 + 3) = 1/8 = 0.1250",
          latex: "\\begin{aligned} P_{\\text{Laplace}}(\\text{Overcast} \\mid \\text{Yes}) &= \\frac{4 + 1}{9 + 3} = \\frac{5}{12} \\approx 0.4167 \\\\[4pt] P_{\\text{Laplace}}(\\text{Overcast} \\mid \\text{No}) &= \\frac{0 + 1}{5 + 3} = \\frac{1}{8} = 0.1250 \\end{aligned}",
          table: {
            type: "table",
            headers: ["Outlook Value (K = 3)", "Smoothed P(v | Yes) = (c+1)/(9+3)", "Smoothed P(v | No) = (c+1)/(5+3)"],
            rows: [
              ["Sunny", "(3+1)/12 = 4/12 = 0.3333", "(3+1)/8 = 4/8 = 0.5000"],
              ["Overcast", "(4+1)/12 = 5/12 = 0.4167", "(0+1)/8 = 1/8 = 0.1250"],
              ["Rainy", "(2+1)/12 = 3/12 = 0.2500", "(2+1)/8 = 3/8 = 0.3750"],
              ["Probability Sum Check", "12/12 = 1.0000", "8/8 = 1.0000"]
            ]
          }
        },
        {
          titleEn: "Step 3: Re-Evaluate Query X = (Overcast, Hot, Normal, True) with Full Laplace Smoothing",
          textEn: "Applying Laplace smoothing across all four features (K_Outlook = 3, K_Temp = 3, K_Humidity = 2, K_Windy = 2) keeps Score(No) strictly positive while preserving the correct Play = Yes prediction.",
          math: "Score_Lap(Yes) = (5/12)(3/12)(7/11)(4/11)(9/14) ≈ 0.01550;   Score_Lap(No) = (1/8)(3/8)(2/7)(4/7)(5/14) ≈ 0.00273",
          latex: "\\begin{aligned} \\text{Score}_{\\text{Lap}}(\\text{Yes}) &= \\frac{5}{12} \\times \\frac{3}{12} \\times \\frac{7}{11} \\times \\frac{4}{11} \\times \\frac{9}{14} \\approx 0.015496 \\\\[4pt] \\text{Score}_{\\text{Lap}}(\\text{No}) &= \\frac{1}{8} \\times \\frac{3}{8} \\times \\frac{2}{7} \\times \\frac{4}{7} \\times \\frac{5}{14} \\approx 0.002733 \\\\[4pt] P(\\text{Yes} \\mid X) &= \\frac{0.015496}{0.015496 + 0.002733} \\approx 0.8501 \\; (85.01\\%), \\quad P(\\text{No} \\mid X) \\approx 0.1499 \\; (14.99\\%) \\end{aligned}",
          table: null
        }
      ],
      finalAnswerEn: "With Laplace Correction (K = 3), P(Overcast | No) changes from 0 to 1/8 = 0.1250 and P(Overcast | Yes) becomes 5/12 ≈ 0.4167; for X = (Overcast, Hot, Normal, True), both class scores remain positive (85.01% Yes vs. 14.99% No → predicts Play = Yes).",
      finalAnswerLatex: "P_{\\text{Laplace}}(\\text{Overcast} \\mid \\text{No}) = \\frac{0+1}{5+3} = \\frac{1}{8} = 0.1250, \\quad P_{\\text{Laplace}}(\\text{Overcast} \\mid \\text{Yes}) = \\frac{4+1}{9+3} = \\frac{5}{12} \\approx 0.4167",
      finalAnswerAr: "بعد تطبيق تنعيم لابلاس (`K = 3`)، يتحول `P(Overcast | No)` من `0` إلى `1/8 = 0.1250` ويتحول `P(Overcast | Yes)` إلى `5/12 ≈ 0.4167`، وبذلك يختفي الانهيار الصفري وتظل الاحتمالات صالحة ومجموعها `1`.",
      explanationAr: {
        overview: "المثال ده بيشرح السبب العملي لـ `Laplace Correction` المذكور في `Slide 14` على الخانة الصفرية `Overcast | No = 0` الموجودة في جدول `Play Tennis` (`Slide 8`).",
        steps: [
          "الخطوة 1: لأن `Overcast` لم يظهر ولا مرة مع `Play = No` في بيانات التدريب، يطلع `P(Overcast | No) = 0/5 = 0`، ولو دخلت أي عينة فيها `Overcast` يضرب الصفر كل الاحتمالات التانية ويخلي `Score(No) = 0`.",
          "الخطوة 2: نحدد عدد القيم الممكنة لخاصية `Outlook` وهو `K = 3` (`Sunny, Overcast, Rainy`)، ثم نطبق `(Count + 1) / (ClassTotal + K)` على كل القيم في الفئتين `Yes` (`9 + 3 = 12`) و `No` (`5 + 3 = 8`).",
          "الخطوة 3: نتحقق إن مجموع الاحتمالات المُنعَّمة في كل عمود بيساوي `1` (`12/12 = 1` لـ `Yes` و `8/8 = 1` لـ `No`)، ولما نعوض في العينة المختلطة يختفي الصفر تماماً وتطلع النتيجة `85.01%` لـ `Yes` مقابل `14.99%` لـ `No`."
        ],
        examTip: "اوعى تنسى إن قيمة `K` بتتغير من خاصية للتانية حسب عدد قيم الخاصية نفسها! في `Play Tennis`: لـ `Outlook` قيمة `K = 3`، لـ `Temp` قيمة `K = 3`، بينما لـ `Humidity` قيمة `K = 2` ولـ `Windy` قيمة `K = 2`."
      }
    },
    {
      id: "4.3",
      kind: "notebook",
      slideRef: "Slides 16–19",
      shortLabelAr: "مثال Gaussian Naive Bayes للخصائص العددية والمختلطة (Play Tennis)",
      titleEn: "Gaussian Naive Bayes Worked Example: Mixed Categorical & Numerical Play Tennis Features",
      titleAr: "مثال محلول: مصنف بايز الساذج الغاوسي للخصائص العددية والمختلطة (Temp & Humidity)",
      givenEn: "In Slides 16–19, Temperature and Humidity are recorded as numerical (continuous) values instead of categorical labels, while Outlook and Windy remain categorical. Slide 18 provides the class-wise training counts/values and their computed means (m) and standard deviations (σ). Slide 19 evaluates the numerator for Play = Yes on the test instance (Outlook = Sunny, Temp = 66, Humidity = 90, Windy = True) [note: Slide 16 displays Outlook = Rainy].",
      requiredEn: "Verify the class-wise mean m and standard deviation σ for Temp and Humidity from Slide 18, write the exact Gaussian Naive Bayes numerator substitution for Play = Yes (Slide 19), compute its numerical value, and complete the comparison against Play = No to classify the query.",
      dataBlocks: [
        {
          type: "table",
          headers: ["Feature (Slide 18 Raw Data)", "Play = Yes (9 total)", "Play = No (5 total)"],
          rows: [
            ["Outlook = Sunny", "2  →  P = 2/9", "3  →  P = 3/5"],
            ["Outlook = Rainy", "3  →  P = 3/9", "2  →  P = 2/5"],
            ["Outlook = Overcast", "4  →  P = 4/9", "0  →  P = 0/5"],
            ["Temp (numerical values)", "64, 68, 69, 70, 72", "65, 71, 72, 80, 85"],
            ["Temp (Slide 18 parameters)", "m = 68.6,  σ = 2.65", "m = 74.6,  σ = 7.06"],
            ["Humidity (numerical values)", "65, 70, 70, 75, 80", "70, 85, 90, 91, 95"],
            ["Humidity (Slide 18 parameters)", "m = 72,  σ = 5.06", "m = 86.2,  σ = 8.7"],
            ["Windy = False", "6  →  P = 6/9", "2  →  P = 2/5"],
            ["Windy = True", "3  →  P = 3/9", "3  →  P = 3/5"],
            ["Class Prior P(Play)", "9/14", "5/14"]
          ]
        },
        {
          type: "table",
          headers: ["Test Query (Slide 19)", "Outlook", "Temp", "Humidity", "Windy", "Play"],
          rows: [
            ["Slide 19 Expansion", "Sunny", "66", "90", "True", "?"],
            ["Slide 16 Table Note", "Rainy", "66", "90", "True", "?"]
          ]
        }
      ],
      formulas: [
        {
          labelEn: "Mean (m) and Population Variance (σ²) / Standard Deviation (σ) (Slide 17)",
          math: "m = (1/n) Σ_{i=1}^n x_i,     σ² = (1/n) Σ_{i=1}^n (x_i - m)²,     σ = √(σ²)",
          latex: "m = \\frac{1}{n}\\sum_{i=1}^{n} x_i, \\qquad \\sigma^2 = \\frac{1}{n}\\sum_{i=1}^{n}(x_i - m)^2, \\qquad \\sigma = \\sqrt{\\sigma^2}",
          noteAr: "نحسب المتوسط `m` والتباين `σ²` وجذره `σ` لكل خاصية عددية داخل كل فئة على حدة."
        },
        {
          labelEn: "Gaussian Probability Density Function (PDF) (Slide 17)",
          math: "f(x) = [1 / (√(2π) σ)] · e^[-(x - m)² / (2σ²)]",
          latex: "f(x) = \\frac{1}{\\sqrt{2\\pi}\\,\\sigma}\\, e^{-\\frac{(x - m)^2}{2\\sigma^2}}",
          noteAr: "نعوّض بقيمة الخاصية العددية `x` مع متوسط `m` وانحراف `σ` الخاصين بالفئة للحصول على الكثافة الاحتمالية."
        }
      ],
      examSteps: [
        {
          titleEn: "Step 1: Verify Mean (m) and Standard Deviation (σ) from Slide 18 Values",
          textEn: "Using the population formulas (dividing by n = 5) on the four numerical lists in Slide 18 yields the summary parameters below. (Note: for Humidity | Yes, √26 ≈ 5.10 while Slide 18–19 uses the printed value 5.06.)",
          math: "Temp|Yes: m=68.6, σ=√7.04≈2.65; Temp|No: m=74.6, σ=√49.84≈7.06; Hum|Yes: m=72, σ=√26≈5.10 (Slide: 5.06); Hum|No: m=86.2, σ=√75.76≈8.70",
          latex: "\\begin{aligned} \\text{Temp}\\mid\\text{Yes}:\\quad m &= \\frac{64+68+69+70+72}{5} = 68.6, \\quad \\sigma = \\sqrt{\\frac{35.2}{5}} = \\sqrt{7.04} \\approx 2.65 \\\\[4pt] \\text{Temp}\\mid\\text{No}:\\quad m &= \\frac{65+71+72+80+85}{5} = 74.6, \\quad \\sigma = \\sqrt{\\frac{249.2}{5}} = \\sqrt{49.84} \\approx 7.06 \\\\[4pt] \\text{Humidity}\\mid\\text{Yes}:\\quad m &= \\frac{65+70+70+75+80}{5} = 72, \\quad \\sigma = \\sqrt{\\frac{130}{5}} = \\sqrt{26} \\approx 5.10 \\; (\\text{Slide prints } 5.06) \\\\[4pt] \\text{Humidity}\\mid\\text{No}:\\quad m &= \\frac{70+85+90+91+95}{5} = 86.2, \\quad \\sigma = \\sqrt{\\frac{378.8}{5}} = \\sqrt{75.76} \\approx 8.70 \\end{aligned}",
          table: null
        },
        {
          titleEn: "Step 2: Write the Mixed-Feature Numerator Expansion & Substitution for Play = Yes (Slide 19)",
          textEn: "Combine categorical frequency likelihoods P(Sunny | Yes) = 2/9 and P(True | Yes) = 3/9 with Gaussian PDFs f:Temp_Yes(66) and f:Humidity_Yes(90), multiplied by prior P(Yes) = 9/14 (exact Slide 19 formula).",
          math: "Score(Yes) = (2/9) × [1/(2.65√(2π))] e^[-(66-68.6)²/(2×2.65²)] × [1/(5.06√(2π))] e^[-(90-72)²/(2×5.06²)] × (3/9) × (9/14)",
          latex: "\\begin{aligned} \\text{Score}(\\text{Yes}) &= P(\\text{Sunny}\\mid\\text{Yes}) \\times f_{\\text{Temp},\\text{Yes}}(66) \\times f_{\\text{Humidity},\\text{Yes}}(90) \\times P(\\text{True}\\mid\\text{Yes}) \\times P(\\text{Yes}) \\\\[6pt] &= \\frac{2}{9} \\times \\frac{1}{2.65\\sqrt{2\\pi}} e^{-\\frac{(66 - 68.6)^2}{2 \\times 2.65^2}} \\times \\frac{1}{5.06\\sqrt{2\\pi}} e^{-\\frac{(90 - 72)^2}{2 \\times 5.06^2}} \\times \\frac{3}{9} \\times \\frac{9}{14} \\end{aligned}",
          table: null
        },
        {
          titleEn: "Step 3: Numerically Evaluate the Gaussian PDFs and Score(Yes)",
          textEn: "Compute each Gaussian density carefully. Notice Humidity = 90 is 18 units (over 3.5 standard deviations) above the Yes mean of 72, producing a very small density 0.0001409.",
          math: "f_Temp,Yes(66) ≈ 0.09303,  f_Hum,Yes(90) ≈ 0.0001409  ⇒  Score(Yes) ≈ 6.24 × 10^-7",
          latex: "\\begin{aligned} f_{\\text{Temp},\\text{Yes}}(66) &= \\frac{1}{6.6426}\\, e^{-0.4813} \\approx 0.09303 \\\\[4pt] f_{\\text{Humidity},\\text{Yes}}(90) &= \\frac{1}{12.6835}\\, e^{-6.3272} \\approx 0.0001409 \\\\[4pt] \\text{Score}(\\text{Yes}) &= \\frac{2}{9} \\times 0.09303 \\times 0.0001409 \\times \\frac{3}{9} \\times \\frac{9}{14} \\approx 6.24 \\times 10^{-7} \\end{aligned}",
          table: null
        },
        {
          titleEn: "Step 4: Evaluate Play = No (Completion for Exam Decision) & Compare Classes",
          textEn: "Apply the exact same mixed-feature rule to Play = No using Slide 18's parameters: P(Sunny | No) = 3/5, Temp | No (m = 74.6, σ = 7.06), Humidity | No (m = 86.2, σ = 8.7), P(True | No) = 3/5, and P(No) = 5/14.",
          math: "f_Temp,No(66) ≈ 0.02691,  f_Hum,No(90) ≈ 0.04168  ⇒  Score(No) ≈ 1.442 × 10^-4  ≫  Score(Yes)",
          latex: "\\begin{aligned} f_{\\text{Temp},\\text{No}}(66) &= \\frac{1}{7.06\\sqrt{2\\pi}} e^{-\\frac{(66 - 74.6)^2}{2 \\times 7.06^2}} = \\frac{1}{17.6968}\\, e^{-0.7419} \\approx 0.02691 \\\\[4pt] f_{\\text{Humidity},\\text{No}}(90) &= \\frac{1}{8.7\\sqrt{2\\pi}} e^{-\\frac{(90 - 86.2)^2}{2 \\times 8.7^2}} = \\frac{1}{21.8077}\\, e^{-0.0954} \\approx 0.04168 \\\\[4pt] \\text{Score}(\\text{No}) &= \\frac{3}{5} \\times 0.02691 \\times 0.04168 \\times \\frac{3}{5} \\times \\frac{5}{14} \\approx 1.442 \\times 10^{-4} \\end{aligned}",
          table: {
            type: "table",
            headers: ["Class", "Categorical Terms × Prior", "f_Temp(66)", "f_Humidity(90)", "Unnormalized Score", "Normalized Posterior"],
            rows: [
              ["Play = Yes", "(2/9)(3/9)(9/14) = 1/21", "0.09303", "0.0001409", "6.24 × 10^-7", "0.43%"],
              ["Play = No", "(3/5)(3/5)(5/14) = 9/70", "0.02691", "0.04168", "1.442 × 10^-4", "99.57%"]
            ]
          }
        }
      ],
      finalAnswerEn: "Slide 19 substitution gives Score(Yes) ≈ 6.24 × 10^-7, compared to Score(No) ≈ 1.442 × 10^-4 (99.57% vs. 0.43%) ⇒ Predicted Class: Play = No.",
      finalAnswerLatex: "\\text{Score}(\\text{Yes}) \\approx 6.24 \\times 10^{-7} < \\text{Score}(\\text{No}) \\approx 1.442 \\times 10^{-4} \\;\\Longrightarrow\\; \\hat{y} = \\text{Play} = \\text{No} \\; (99.57\\%)",
      finalAnswerAr: "بالتعويض في معادلة `Slide 19` نجد `Score(Yes) ≈ 6.24 × 10^-7` مقابل `Score(No) ≈ 1.442 × 10^-4` (بنسبة `99.57%` لصالح `No`)، إذن التوقع النهائي هو `Play = No`.",
      explanationAr: {
        overview: "المثال ده (`Slides 16–19`) بيوضح إزاي ندمج خصائص فئوية (`Outlook`, `Windy`) مع خصائص عددية مستمرة (`Temp`, `Humidity`) داخل نفس معادلة `Naive Bayes` باستخدام التوزيع الغاوسي `Gaussian PDF`.",
        steps: [
          "الخطوة 1: لكل خاصية عددية داخل كل فئة بنحسب المتوسط `m` والانحراف المعياري `σ` من قيم التدريب (`Slide 18`) باستخدام قانون التباين بالقسمة على `n`.",
          "الخطوة 2: بنكتب حاصل ضرب البسط (`Slide 19`): للخصائص الفئوية بنستخدم نسب التكرار (`2/9` و `3/9` لـ `Yes`)، وللخصائص العددية بنعوض بقيم العينة (`Temp = 66`, `Humidity = 90`) في دالة `Gaussian PDF`، وبنضرب الكل في `P(Yes) = 9/14`.",
          "الخطوة 3: نلاحظ إن الرطوبة `90` بعيدة جداً عن متوسط فئة `Yes` (`72` بانحراف `5.06`) فتنهار كثافتها إلى `0.0001409`، بينما `90` قريبة جداً من متوسط فئة `No` (`86.2` بانحراف `8.7`) فتكون كثافتها كبيرة (`0.04168`).",
          "الخطوة 4: بمقارنة الدرجتين نجد `Score(No) = 1.442 × 10^-4` أكبر بأكثر من `230` مرة من `Score(Yes) = 6.24 × 10^-7`، فيتوقع المصنف `Play = No`."
        ],
        examTip: "خد بالك من 3 ملاحظات دقيقة في سلايدز المحاضرة عشان ما تتلخبطش: (1) `Slide 16` عرض جدول الاستعلام بـ `Outlook = Rainy` بينما `Slide 19` حلّها بـ `Outlook = Sunny` (وفي الحالتين `Play = No` بيكسب بنسبة تفوق `99%` بسبب الرطوبة العالية `90`!). (2) `Slide 18` كاتب على الشمال `Variance (σ)` لكن الأرقام اللي في الجدول (`2.65, 7.06, 5.06, 8.7`) هي الانحراف المعياري `σ` مش التباين `σ²`! (3) الانحراف المعياري الدقيق لـ `Humidity | Yes` هو `√26 ≈ 5.10` لكن `Slides 18–19` استعملت `5.06` فاستخدم الرقم المطبوع لو جالك جدول جاهز في الامتحان."
      }
    },
    {
      id: "4.4",
      kind: "notebook",
      slideRef: "Slides 20–21",
      shortLabelAr: "المسألة المحلولة 1: مصنف بايز الساذج (10 مشاهدات — Outlook = Sunny)",
      titleEn: "Solved Problem 1: Naive Bayes Classifier on 10-Observation Dataset (Outlook = Sunny)",
      titleAr: "المسألة المحلولة 1: تصنيف Outlook = Sunny من جدول 10 مشاهدات بمصنف Naive Bayes",
      givenEn: "Consider the simplified training dataset of 10 observations using only the Outlook feature (Slide 20). We want to classify the test instance: Outlook = Sunny.",
      requiredEn: "Calculate (1) the prior probabilities P(Yes) and P(No), (2) the likelihoods P(Sunny | Yes) and P(Sunny | No), (3) the unnormalized class scores Score(Yes) and Score(No), and (4) the predicted class along with normalized posterior probabilities.",
      dataBlocks: [
        {
          type: "table",
          headers: ["Outlook", "Play = Yes", "Play = No", "Total"],
          rows: [
            ["Sunny", "1", "3", "4"],
            ["Overcast", "3", "0", "3"],
            ["Rainy", "2", "1", "3"],
            ["Total", "6", "4", "10"]
          ]
        }
      ],
      formulas: [
        {
          labelEn: "Prior Probability & Class-Conditional Likelihood (Slide 20)",
          math: "P(C) = Count(C) / N,     P(x | C) = Count(x, C) / Count(C)",
          latex: "P(C) = \\frac{\\text{Count}(C)}{N}, \\qquad P(x \\mid C) = \\frac{\\text{Count}(x, C)}{\\text{Count}(C)}",
          noteAr: "الاحتمال القبلي يُقسم على الإجمالي الكلي `N = 10`، بينما الاحتمال الشرطي يُقسم على إجمالي الفئة `Count(C)`."
        },
        {
          labelEn: "Unnormalized Class Score & Posterior Normalization (Slide 21)",
          math: "Score(C) = P(C) · P(Sunny | C),     P(C | Sunny) = Score(C) / [Score(Yes) + Score(No)]",
          latex: "\\text{Score}(C) = P(C)\\,P(\\text{Sunny} \\mid C), \\qquad P(C \\mid \\text{Sunny}) = \\frac{\\text{Score}(C)}{\\text{Score}(\\text{Yes}) + \\text{Score}(\\text{No})}",
          noteAr: "نقارن الدرجات مباشرةً للتصنيف، ونقسم على مجموعها للحصول على النسب المئوية البعدية الحقيقية."
        }
      ],
      examSteps: [
        {
          titleEn: "Step 1: Calculate Prior Probabilities (Slide 20)",
          textEn: "The prior probability is the probability of each class before observing the feature (out of N = 10 total observations).",
          math: "P(Yes) = 6/10 = 0.6,     P(No) = 4/10 = 0.4",
          latex: "P(\\text{Yes}) = \\frac{6}{10} = 0.6, \\qquad P(\\text{No}) = \\frac{4}{10} = 0.4",
          table: null
        },
        {
          titleEn: "Step 2: Calculate Likelihoods for Outlook = Sunny (Slide 20)",
          textEn: "The likelihood is the probability of observing Outlook = Sunny given each class.",
          math: "P(Sunny | Yes) = 1/6 ≈ 0.1667,     P(Sunny | No) = 3/4 = 0.7500",
          latex: "P(\\text{Sunny} \\mid \\text{Yes}) = \\frac{1}{6} \\approx 0.1667, \\qquad P(\\text{Sunny} \\mid \\text{No}) = \\frac{3}{4} = 0.7500",
          table: null
        },
        {
          titleEn: "Step 3: Calculate Unnormalized Class Scores (Slide 21)",
          textEn: "Multiply each class prior by its corresponding likelihood using Score(C) = P(C) · P(Sunny | C).",
          math: "Score(Yes) = (6/10) × (1/6) = 0.1000,     Score(No) = (4/10) × (3/4) = 0.3000",
          latex: "\\begin{aligned} \\text{Score}(\\text{Yes}) &= \\frac{6}{10} \\times \\frac{1}{6} = 0.1 \\\\[4pt] \\text{Score}(\\text{No}) &= \\frac{4}{10} \\times \\frac{3}{4} = 0.3 \\end{aligned}",
          table: {
            type: "table",
            headers: ["Class", "Prior", "Likelihood", "Score"],
            rows: [
              ["Yes", "0.6", "0.1667", "0.1000"],
              ["No", "0.4", "0.7500", "0.3000"]
            ]
          }
        },
        {
          titleEn: "Step 4: Predict the Class & Normalize the Scores (Slide 21)",
          textEn: "Since Score(No) = 0.3 > Score(Yes) = 0.1, the predicted class is Play = No. Normalizing both unnormalized scores gives the exact posterior probabilities.",
          math: "P(Yes | Sunny) = 0.1 / (0.1 + 0.3) = 0.25 (25%),     P(No | Sunny) = 0.3 / (0.1 + 0.3) = 0.75 (75%)",
          latex: "\\begin{aligned} P(\\text{Yes} \\mid \\text{Sunny}) &= \\frac{0.1}{0.1 + 0.3} = 0.25 \\; (25\\%) \\\\[4pt] P(\\text{No} \\mid \\text{Sunny}) &= \\frac{0.3}{0.1 + 0.3} = 0.75 \\; (75\\%) \\end{aligned}",
          table: null
        }
      ],
      finalAnswerEn: "The model predicts Play = No, with a normalized posterior probability of 75% (vs. 25% for Play = Yes).",
      finalAnswerLatex: "\\hat{y} = \\text{Play} = \\text{No}, \\qquad P(\\text{No} \\mid \\text{Sunny}) = 0.75 = 75\\%",
      finalAnswerAr: "يتوقع النموذج `Play = No` باحتمال بعدي مُطبَّع يساوي `75%` (مقابل `25%` لفئة `Play = Yes`).",
      explanationAr: {
        overview: "المسألة المحلولة الأولى (`Slides 20–21`) هي تطبيق مباشر وسهل الحفظ لخطوات `Naive Bayes` الأربع على خاصية واحدة (`Outlook = Sunny`) مع التطبيع النهائي.",
        steps: [
          "الخطوة 1: نحسب الاحتمالات القبلية من صف المجموع: `P(Yes) = 6/10 = 0.6` و `P(No) = 4/10 = 0.4`.",
          "الخطوة 2: نحسب الاحتمال الشرطي لـ `Sunny` داخل كل فئة: `1/6` في `Yes` و `3/4` في `No`.",
          "الخطوة 3: نضرب الـ `Prior × Likelihood` فنلاحظ اختصار البسط مع المقام بسهولة: `(6/10)×(1/6) = 0.1` و `(4/10)×(3/4) = 0.3`.",
          "الخطوة 4: بما أن `0.3 > 0.1` فالتوقع هو `No`، وبالتطبيع نقسم على `0.1 + 0.3 = 0.4` فنحصل على `25%` لـ `Yes` و `75%` لـ `No`."
        ],
        examTip: "في المسائل ذات الخاصية الواحدة تقدر تتأكد بسرعة من صحة حلك: مجموع `Score(Yes) + Score(No) = 0.1 + 0.3 = 0.4` لازم يساوي بالضبط `P(Sunny) = 4/10 = 0.4` من العمود الأخير (`Total`) في الجدول!"
      }
    },
    {
      id: "4.5",
      kind: "notebook",
      slideRef: "Slides 22–24",
      shortLabelAr: "المسألة المحلولة 2: Naive Bayes مع تنعيم لابلاس (Outlook = Overcast)",
      titleEn: "Solved Problem 2: Naive Bayes with Laplace Correction (10 Observations, Outlook = Overcast)",
      titleAr: "المسألة المحلولة 2: تصنيف Outlook = Overcast باستخدام تنعيم لابلاس (Add-One Smoothing)",
      givenEn: "Consider the same 10-observation training dataset using only the Outlook feature (K = 3 possible values: Sunny, Overcast, Rainy), where Count(Overcast, No) = 0 (Slide 22). Test instance: Outlook = Overcast.",
      requiredEn: "(1) Classify without Laplace correction to observe the zero-probability issue, (2) apply Laplace correction (add-one smoothing) to both classes, (3) recalculate the class scores and build the summary table, and (4) normalize the scores to state the final posterior probabilities and prediction.",
      dataBlocks: [
        {
          type: "table",
          headers: ["Outlook (K = 3)", "Play = Yes", "Play = No", "Total"],
          rows: [
            ["Sunny", "1", "3", "4"],
            ["Overcast", "3", "0", "3"],
            ["Rainy", "2", "1", "3"],
            ["Total", "6", "4", "10"]
          ]
        }
      ],
      formulas: [
        {
          labelEn: "Laplace Correction / Add-One Smoothing Formula (Slide 22)",
          math: "P(x_i | C) = [Count(x_i, C) + 1] / [Count(C) + K]   (here K = 3: Sunny, Overcast, Rainy)",
          latex: "P(x_i \\mid C) = \\frac{\\text{Count}(x_i, C) + 1}{\\text{Count}(C) + K}, \\qquad K = 3",
          noteAr: "`Count(x_i, C)` عدد مرات ظهور الخاصية في الفئة `C`، `Count(C)` إجمالي مشاهدات الفئة `C`، و `K = 3` عدد القيم الممكنة لخاصية `Outlook`."
        },
        {
          labelEn: "Smoothed Class Score & Normalization (Slides 23–24)",
          math: "Score(C) = P(C) · P_Laplace(Overcast | C),     P(C | Overcast) = Score(C) / [Score(Yes) + Score(No)]",
          latex: "\\text{Score}(C) = P(C)\\,P_{\\text{Laplace}}(\\text{Overcast} \\mid C), \\qquad P(C \\mid \\text{Overcast}) = \\frac{\\text{Score}(C)}{\\text{Score}(\\text{Yes}) + \\text{Score}(\\text{No})}",
          noteAr: "نستخدم نفس الاحتمالات القبلية `P(Yes) = 0.6` و `P(No) = 0.4` ونضربها في الاحتمالات الشرطية المُنعَّمة."
        }
      ],
      examSteps: [
        {
          titleEn: "Step 1: Classify Without Laplace Correction (Slide 22)",
          textEn: "Using the raw frequencies with P(Yes) = 0.6 and P(No) = 0.4, the zero cell Count(Overcast, No) = 0 forces P(Overcast | No) = 0 and Score(No) = 0.",
          math: "P(Overcast|Yes) = 3/6 = 0.5,  P(Overcast|No) = 0/4 = 0  ⇒  Score(Yes) = 0.6 × (3/6) = 0.3,  Score(No) = 0.4 × (0/4) = 0",
          latex: "\\begin{aligned} P(\\text{Overcast} \\mid \\text{Yes}) &= \\frac{3}{6} = 0.5, & P(\\text{Overcast} \\mid \\text{No}) &= \\frac{0}{4} = 0 \\\\[4pt] \\text{Score}(\\text{Yes}) &= 0.6 \\times \\frac{3}{6} = 0.3, & \\text{Score}(\\text{No}) &= 0.4 \\times \\frac{0}{4} = 0 \\end{aligned}",
          table: null
        },
        {
          titleEn: "Step 2: Apply Laplace Correction to Both Classes (Slides 22–23)",
          textEn: "Add 1 to every feature-value count in the numerator and add K = 3 (for Sunny, Overcast, Rainy) to Count(C) in the denominator for BOTH Yes and No.",
          math: "P(Overcast | Yes) = (3 + 1)/(6 + 3) = 4/9 ≈ 0.4444;     P(Overcast | No) = (0 + 1)/(4 + 3) = 1/7 ≈ 0.1429",
          latex: "\\begin{aligned} P(\\text{Overcast} \\mid \\text{Yes}) &= \\frac{3 + 1}{6 + 3} = \\frac{4}{9} \\approx 0.4444 \\\\[4pt] P(\\text{Overcast} \\mid \\text{No}) &= \\frac{0 + 1}{4 + 3} = \\frac{1}{7} \\approx 0.1429 \\end{aligned}",
          table: null
        },
        {
          titleEn: "Step 3: Recalculate the Class Scores & Build Comparison Table (Slides 23–24)",
          textEn: "Multiply each class prior by its Laplace-smoothed likelihood to get the updated scores.",
          math: "Score(Yes) = 0.6 × (4/9) = 4/15 ≈ 0.2667;     Score(No) = 0.4 × (1/7) = 2/35 ≈ 0.0571",
          latex: "\\begin{aligned} \\text{Score}(\\text{Yes}) &= 0.6 \\times \\frac{4}{9} = \\frac{4}{15} \\approx 0.2667 \\\\[4pt] \\text{Score}(\\text{No}) &= 0.4 \\times \\frac{1}{7} = \\frac{2}{35} \\approx 0.0571 \\end{aligned}",
          table: {
            type: "table",
            headers: ["Class", "Prior", "Smoothed likelihood", "Score"],
            rows: [
              ["Yes", "0.6", "0.4444", "0.2667"],
              ["No", "0.4", "0.1429", "0.0571"]
            ]
          }
        },
        {
          titleEn: "Step 4: Normalize the Scores & State Prediction (Slide 24)",
          textEn: "Divide each score by the total (exact fractions give 28/34 ≈ 0.8235 and 6/34 ≈ 0.1765; both exact and Slide 24 rounded steps yield ~82.35% vs. ~17.65%).",
          math: "P(Yes | Overcast) = 0.2667 / (0.2667 + 0.0571) ≈ 0.8235 (82.35%),     P(No | Overcast) ≈ 0.1765 (17.65%)",
          latex: "\\begin{aligned} P(\\text{Yes} \\mid \\text{Overcast}) &= \\frac{0.2667}{0.2667 + 0.0571} \\approx 0.8235 \\; (82.35\\%) \\\\[4pt] P(\\text{No} \\mid \\text{Overcast}) &= 1 - 0.8235 \\approx 0.1765 \\; (17.65\\%) \\end{aligned}",
          table: null
        }
      ],
      finalAnswerEn: "Predict Play = Yes, with a normalized posterior probability of approximately 82.35% (and Play = No at 17.65%, eliminating the zero probability).",
      finalAnswerLatex: "\\hat{y} = \\text{Play} = \\text{Yes}, \\qquad P(\\text{Yes} \\mid \\text{Overcast}) \\approx 82.35\\%, \\quad P(\\text{No} \\mid \\text{Overcast}) \\approx 17.65\\%",
      finalAnswerAr: "يتوقع النموذج `Play = Yes` باحتمال بعدي تقريبي `82.35%`، بينما ارتفعت فئة `Play = No` من `0%` إلى `17.65%` بعد إزالة الصفر بتنعيم لابلاس.",
      explanationAr: {
        overview: "المسألة المحلولة الثانية (`Slides 22–24`) بتورّينا تطبيق تنعيم لابلاس خطوة بخطوة على نفس جدول العشر مشاهدات لما نسأل عن قيمة `Overcast` اللي تكرارها `0` مع `Play = No`.",
        steps: [
          "الخطوة 1 (بدون تنعيم): نجد `P(Overcast | No) = 0/4 = 0` فتصبح `Score(No) = 0`، وده بيدّي استحالة مطلقة (`0%`) للفئة `No`.",
          "الخطوة 2 (تطبيق تنعيم لابلاس مع `K = 3`): نطبّق القانون على الفئتين مش على `No` فقط! لفئة `Yes` تصبح `(3+1)/(6+3) = 4/9 ≈ 0.4444`، ولفئة `No` تصبح `(0+1)/(4+3) = 1/7 ≈ 0.1429`.",
          "الخطوة 3 (إعادة حساب الدرجات): نضرب `0.6 × (4/9) = 0.2667` لـ `Yes`، و `0.4 × (1/7) = 0.0571` لـ `No` ونضعها في جدول المقارنة.",
          "الخطوة 4 (التطبيع): بقسمة `0.2667` على مجموع الدرجتين نحصل على `82.35%` لـ `Yes` و `17.65%` لـ `No`، فيبقى القرار السليم `Play = Yes`."
        ],
        examTip: "أكبر غلطة بيقع فيها الطلاب في الامتحان هي تطبيق تنعيم لابلاس على فئة `No` فقط (اللي فيها الصفر) وترك `P(Overcast | Yes) = 3/6 = 0.5`! لا — لازم تطبّق `+1` في البسط و `+K` في المقام على **الفئتين معاً** عشان المقارنة تفضل عادلة!"
      }
    },
    {
      id: "4.6",
      kind: "notebook",
      slideRef: "Slides 25–27",
      shortLabelAr: "المسألة المحلولة 3: التصنيف بكثافة التوزيع الغاوسي (الطول x = 180 cm)",
      titleEn: "Solved Problem 3: Gaussian Probability Density Classification (Height x = 180 cm)",
      titleAr: "المسألة المحلولة 3: تصنيف شخص طوله 180 cm بين Class A و Class B بالتوزيع الغاوسي",
      givenEn: "Suppose we want to classify a person into one of two illustrative categories (Class A or Class B) using a single continuous feature: observed height x = 180 cm, given the Gaussian distribution parameters in Slides 25–26.",
      requiredEn: "Evaluate the Gaussian probability density f(180 | A) for Class A and f(180 | B) for Class B, compare both densities in a summary table, predict the class assuming equal priors, and state the rule if the priors differ.",
      dataBlocks: [
        {
          type: "table",
          headers: ["Parameter", "Class A", "Class B"],
          rows: [
            ["Mean height μ", "170 cm", "160 cm"],
            ["Standard deviation σ", "10 cm", "5 cm"],
            ["Observed height x", "180 cm", "180 cm"]
          ]
        }
      ],
      formulas: [
        {
          labelEn: "Gaussian Probability Density Function (PDF) for Class C (Slides 17 & 25–26)",
          math: "f(x | C) = [1 / (σ_C √(2π))] · e^[-(x - μ_C)² / (2σ_C²)]   (note: √(2π) ≈ 2.50663)",
          latex: "f(x \\mid C) = \\frac{1}{\\sigma_C\\sqrt{2\\pi}}\\, e^{-\\frac{(x - \\mu_C)^2}{2\\sigma_C^2}}, \\qquad \\sqrt{2\\pi} \\approx 2.50663",
          noteAr: "نحسب أولاً الأس السالب `-((x - μ_C)²) / (2σ_C²)` ثم نضرب في المعامل الأمامي `1 / (σ_C √(2π))`."
        },
        {
          labelEn: "Gaussian Naive Bayes Decision Rule (Equal vs. Unequal Priors — Slide 27)",
          math: "Equal priors: compare f(x | A) vs. f(x | B);     Unequal priors: compare P(A)·f(x | A) vs. P(B)·f(x | B)",
          latex: "\\hat{y} = \\arg\\max_{C \\in \\{A, B\\}} P(C)\\, f(x \\mid C) \\quad \\xrightarrow{P(A)=P(B)} \\quad \\arg\\max_{C \\in \\{A, B\\}} f(x \\mid C)",
          noteAr: "عند تساوي الاحتمالات القبلية تكفي مقارنة الكثافتين مباشرةً، وعند اختلافها يجب ضرب كل كثافة في احتمالها القبلي `P(C)`."
        }
      ],
      examSteps: [
        {
          titleEn: "Step 1: Calculate the Gaussian Density for Class A (Slide 25)",
          textEn: "Substitute x = 180, μ_A = 170, and σ_A = 10 into the Gaussian PDF. Simplify the exponent first, then evaluate using 10√(2π) ≈ 25.0663.",
          math: "f(180 | A) = [1 / (10√(2π))] e^[-(180-170)²/(2×10²)] = (1 / 25.0663) e^(-0.5) ≈ 0.024197",
          latex: "\\begin{aligned} f(180 \\mid A) &= \\frac{1}{10\\sqrt{2\\pi}}\\, e^{-\\frac{(180 - 170)^2}{2(10)^2}} \\\\[4pt] -\\frac{(180 - 170)^2}{2(10)^2} &= -\\frac{100}{200} = -0.5 \\\\[4pt] f(180 \\mid A) &= \\frac{1}{25.0663}\\, e^{-0.5} \\approx 0.024197 \\end{aligned}",
          table: null
        },
        {
          titleEn: "Step 2: Calculate the Gaussian Density for Class B (Slide 26)",
          textEn: "Substitute x = 180, μ_B = 160, and σ_B = 5 into the Gaussian PDF. Simplify the exponent to -8, then evaluate using 5√(2π) ≈ 12.5331.",
          math: "f(180 | B) = [1 / (5√(2π))] e^[-(180-160)²/(2×5²)] = (1 / 12.5331) e^(-8) ≈ 0.00002672",
          latex: "\\begin{aligned} f(180 \\mid B) &= \\frac{1}{5\\sqrt{2\\pi}}\\, e^{-\\frac{(180 - 160)^2}{2(5)^2}} \\\\[4pt] -\\frac{(180 - 160)^2}{2(5)^2} &= -\\frac{400}{50} = -8 \\\\[4pt] f(180 \\mid B) &= \\frac{1}{12.5331}\\, e^{-8} \\approx 0.00002672 \\end{aligned}",
          table: null
        },
        {
          titleEn: "Step 3: Compare the Densities & Apply Prior Probability Rule (Slide 27)",
          textEn: "Compare both densities side by side. The observed height 180 cm is ~904× more consistent with Class A (only 1σ above μ_A) than Class B (4σ above μ_B). Under equal priors, normalized P(A | 180) ≈ 99.89% and P(B | 180) ≈ 0.11%, so the classifier predicts Class A. If priors differ, compute P(C) · f(180 | C) for each class before predicting.",
          math: "f(180 | A) = 0.024197  ≫  f(180 | B) = 0.00002672   ⇒   Predict Class A (under equal priors)",
          latex: "f(180 \\mid A) \\approx 0.024197 \\;\\gg\\; f(180 \\mid B) \\approx 0.00002672 \\quad \\left(\\frac{f(180\\mid A)}{f(180\\mid B)} \\approx 904\\right)",
          table: {
            type: "table",
            headers: ["Class", "Mean μ", "Std Dev σ", "Exponent -(x-μ)²/(2σ²)", "Gaussian density f(180 | C)"],
            rows: [
              ["A", "170 cm", "10 cm", "-0.5", "0.024197"],
              ["B", "160 cm", "5 cm", "-8", "0.00002672"]
            ]
          }
        }
      ],
      finalAnswerEn: "f(180 | A) ≈ 0.024197 ≫ f(180 | B) ≈ 0.00002672. Under equal prior probabilities, Gaussian Naive Bayes predicts Class A (if priors differ, multiply each density by its class prior P(C) before deciding).",
      finalAnswerLatex: "f(180 \\mid A) \\approx 0.024197 \\gg f(180 \\mid B) \\approx 0.00002672 \\;\\Longrightarrow\\; \\hat{y} = \\text{Class A} \\; (\\text{for equal priors})",
      finalAnswerAr: "بما أن `f(180 | A) ≈ 0.024197` أكبر بنحو `904` مرات من `f(180 | B) ≈ 0.00002672`، يتوقع المصنف `Class A` عند تساوي الاحتمالات القبلية (أما عند اختلافها فنضرب كل كثافة في احتمالها القبلي `P(C)` أولاً).",
      explanationAr: {
        overview: "المسألة المحلولة الثالثة (`Slides 25–27`) بتطبق قانون `Gaussian PDF` بالأرقام الكاملة على خاصية مستمرة واحدة هي طول الشخص (`x = 180 cm`) للمقارنة بين فئتين مختلفتين في المتوسط والانحراف المعياري.",
        steps: [
          "الخطوة 1 (فئة `Class A`): نعوض بـ `x = 180, μ_A = 170, σ_A = 10`؛ الفرق `10 cm` أي انحراف معياري واحد، فالأس يساوي `-100 / 200 = -0.5`، والمقام `10√(2π) = 25.0663`، وتطلع الكثافة `0.024197`.",
          "الخطوة 2 (فئة `Class B`): نعوض بـ `x = 180, μ_B = 160, σ_B = 5`؛ الفرق `20 cm` أي `4` انحرافات معيارية، فالأس يساوي `-400 / 50 = -8`، والمقام `5√(2π) = 12.5331`، فتنهار الكثافة إلى `0.00002672`.",
          "الخطوة 3 (المقارنة واتخاذ القرار): بما أن `0.024197` أكبر بكثير من `0.00002672`، فعند تساوي الـ `priors` نختار `Class A` فوراً؛ أما لو أعطاك الامتحان `P(A) ≠ P(B)` فلازم تضرب `P(A) × f(180 | A)` مقابل `P(B) × f(180 | B)`."
        ],
        examTip: "احفظ الثابت `√(2π) ≈ 2.50663` عشان تسرّع حساب المقام في الامتحان: `10√(2π) = 25.0663` و `5√(2π) = 12.5331`! ولاحظ إن الحساب الدقيق بآلة غير مُقرَّبة لـ `e^(-8) / 12.5331` يعطي `0.00002677` بينما `Slide 26` طبع `0.00002672` بسبب تقريب وسيط لـ `e^(-8)` — الفارق طفيف جداً (`5 × 10^-8`) ولا يؤثر على أي خطوة أو قرار."
      }
    }
  ]
});
