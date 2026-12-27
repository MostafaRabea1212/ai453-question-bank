window.registerLecture('pattern', {
  id: 8,
  number: 8,
  pdfId: 'pattern-lec-8-9',
  badgeAr: 'المحاضرة 8 – 9',
  headerLabelEn: 'Lectures 08–09',
  titleEn: 'Practical Project: Intelligent Student Attendance System Using Face Recognition',
  titleAr: 'مشروع عملي: نظام حضور الطلاب الذكي باستخدام التعرف على الوجوه',
  subtitleAr: 'مراحل المشروع السبعة، Face Detection vs Recognition، قاعدة ORL ومصفوفة الصورة، المعالجة المسبقة، PCA وتسريب البيانات، Haar Cascade و ROI، مقارنة KNN/NB/SVM، ومصفوفة الالتباس ورفض Unknown',
  mcqs: [
    {
      num: 1,
      type: "mcq",
      questionEn: "Which set accurately summarizes the key drawbacks of traditional attendance that the automated face-recognition project solves, along with the core Python libraries and benchmark dataset introduced in the project overview?",
      options: {
        A: "Slow Wi-Fi and high camera cost; solved with Java, TensorFlow, and ImageNet",
        B: "Time-consuming manual calling, recording errors, and proxy attendance; addressed using Python, OpenCV, Scikit-learn, Pandas, and the ORL Face Database",
        C: "Lack of classroom lighting and missing student IDs; addressed using C++, MATLAB, and MNIST",
        D: "Excessive disk storage and slow CSV loading; addressed using SQL, Keras, and CIFAR-10"
      },
      answer: "B",
      hintAr: {
        questionExplain: "السؤال بيسألك عن مشاكل أخذ الحضور بالطريقة التقليدية اللي المشروع العملي بيحلّها، وإيه الأدوات البرمجية وقاعدة البيانات الأساسية اللي المحاضرة حددتها للمشروع.",
        conceptClue: "افتكر مقارنة بداية المحاضرة بين `Traditional Attendance` و `Automated Attendance`، واسم قاعدة بيانات الوجوه الكلاسيكية المكوّنة من `40` شخص وأهم مكتبات `Python` المستخدمة في الرؤية الحاسوبية وتعلّم الآلة وجداول البيانات.",
        watchOut: "ابعد تماماً عن مجموعات البيانات اللي بتخص الأرقام المكتوبة باليد أو تصنيف الأشياء العامة أو لغات البرمجة اللي مجاتش في المشروع ده!"
      },
      whyEn: "Slide 4 contrasts traditional attendance (calling names, manual recording, time-consuming, recording errors, proxy attendance) against automated face-recognition attendance built with Python, OpenCV, Scikit-learn (plus Pandas/NumPy/PIL/Matplotlib) on the ORL Face Database.",
      explanationAr: {
        questionExplain: "السؤال بيختبر فهمك لمشكلة المشروع الأساسية في `Slide 4` و `Slide 10`: ليه بنبني نظام حضور ذكي، وإيه الأدوات وقاعدة البيانات المعتمدة في التطبيق العملي؟",
        summary: "الاختيار الصحيح هو (B): النظام التقليدي بيعاني من تضييع الوقت في نداء الأسماء والتسجيل اليدوي، واحتمالية أخطاء التسجيل، وظاهرة التوقيع بالنيابة (`Proxy attendance`)؛ والنظام الآلي بيحل ده باستخدام `Python` مع `OpenCV` و `Scikit-learn` و `Pandas` وقاعدة بيانات `ORL Face Database`.",
        details: [
          "عيوب الحضور التقليدي (`Slide 4`): نداء الأسماء يدوياً، التسجيل اليدوي، استهلاك وقت المحاضرة (`Time-consuming`)، أخطاء التدوين (`Recording errors`)، والحضور بالنيابة (`Proxy attendance`).",
          "مميزات الحضور الآلي: الكاميرا تلتقط صور الطلاب، تكتشف الوجوه (`Detects faces`)، تتعرف على المسجّلين (`Recognizes registered students`)، وتدوّن الحضور تلقائياً وتقلل المجهود اليدوي.",
          "الأدوات الأساسية للمشروع: `Python`، مكتبة `OpenCV` (لاكتشاف الوجوه والمعالجة المسبقة)، مكتبة `Scikit-learn` (لـ `PCA` وخوارزميات `SVM` و `K-NN` و `Naive Bayes`)، و `Pandas` (لحفظ ملفات `CSV`)، مع قاعدة بيانات `ORL` (`AT&T Face Database`)."
        ],
        whyOthersWrong: "• الاختيار (A): `Java` و `TensorFlow` و `ImageNet` ليست الأدوات ولا قاعدة البيانات المستخدمة في مشروع المحاضرة.\n• الاختيار (C): `C++` و `MATLAB` و `MNIST` (بيانات أرقام مكتوبة باليد) مش تبع مشروع التعرّف على الوجوه ده.\n• الاختيار (D): `SQL` و `Keras` و `CIFAR-10` ليست الترسانة البرمجية المذكورة في `Slide 4` ولا `Slide 10`."
      }
    },
    {
      num: 2,
      type: "mcq",
      questionEn: "In a classroom of 30 students, a camera captures 20 visible students; the system detects 18 faces and successfully recognizes 15 registered students. What fundamental concept does the gap between 18 detected faces and 15 recognized students illustrate?",
      options: {
        A: "Face detection automatically assigns student identities, so the 3 faces were deleted by OpenCV",
        B: "The camera failed to capture the remaining 3 faces because they were outside the room",
        C: "Face recognition runs before face detection to filter out unregistered students",
        D: "Face detection (locating where a face is as a bounding box) is a separate step from face recognition (identifying who the person is)"
      },
      answer: "D",
      hintAr: {
        questionExplain: "في مثال القاعة (`30` طالب، `20` ظاهرين، `18` وجه تم اكتشافه، `15` طالب تم التعرّف عليهم)، السؤال عايز يعرف الفكرة الجوهرية ورا وجود `3` وجوه تم اكتشافها فعلاً بس النظام متعرفش على هويتها.",
        conceptClue: "فرّق بين سؤال «أين يوجد الوجه في الصورة؟» وسؤال «من هو صاحب هذا الوجه؟»؛ النجاح في الأولى مش معناه تلقائياً النجاح في التانية.",
        watchOut: "خد بالك من ترتيب المراحل! مينفعش تتعرّف على هوية شخص قبل ما تحدد مكان وجهه الأول، والـ `3` وجوه دول اتكشفوا بالفعل يعني كانوا ظاهرين قدام الكاميرا!"
      },
      whyEn: "Slide 5 and Slide 54 emphasize that detection is not recognition: detecting a face only locates it (bounding box), whereas recognizing it identifies the person; 3 detected faces remained unrecognized (e.g., unregistered/unknown or poor conditions).",
      explanationAr: {
        questionExplain: "السؤال بيقيس أهم قاعدة مفاهيمية في المشروع كله (`Slide 5` و `Slide 54`): الفرق بين اكتشاف الوجه `Face Detection` والتعرّف على الوجه `Face Recognition`.",
        summary: "الاختيار الصحيح هو (D): اكتشاف الوجه `Face Detection` معناه فقط تحديد موقعه في الصورة (`Bounding box`)، وده مرحلة مستقلة تماماً عن التعرّف على الوجه `Face Recognition` اللي معناه تحديد هوية الشخص (`Student label`).",
        details: [
          "في سيناريو `Slide 5`: فيه `30` طالب في القاعة، `20` بس ظاهرين في الكادر، الكاشف لقى `18` وجه (فاته `2` بسبب زاوية الوجه أو الإضاءة أو الحجب الجزئي)، والمصنّف اتعرّف على `15` طالب مسجّل بس، ففضل `3` وجوه مكتشفة غير متعرّف عليها (`Unrecognized detected faces`).",
          "`Face Detection` يجاوب على «أين الوجه؟» ويستخدم `Haar Cascade` ويُخرج مستطيل إحاطة `(x, y, w, h)`.",
          "`Face Recognition` يجاوب على «من صاحب الوجه؟» ويستخدم `SVM` أو `K-NN` أو `Naive Bayes` ويُخرج هوية الطالب أو `Unknown`.",
          "الوجوه الـ `3` غير المتعرّف عليها مينفعش تتسجّل حضور، لأنها قد تخص أشخاص غير مسجّلين أو صور جودتها متسمحش بتحديد الهوية بثقة."
        ],
        whyOthersWrong: "• الاختيار (A): `Face Detection` لا يحدّد هويات الطلاب أصلاً، و `OpenCV` لم يحذف الـ `3` وجوه بل اكتشفها فعلاً.\n• الاختيار (B): الـ `3` وجوه كانت ضمن الـ `20` الظاهرين وتم اكتشافها ضمن الـ `18`، وليست خارج القاعة.\n• الاختيار (C): الترتيب معكوس تماماً؛ لازم `Face Detection` يحصل الأول قبل `Face Recognition`."
      }
    },
    {
      num: 3,
      type: "mcq",
      questionEn: "Why can we NOT feed a complete raw classroom photograph directly into an SVM classifier to recognize students' identities?",
      options: {
        A: "Because the full photograph contains multiple faces, background clutter (desks, chairs, walls), and irrelevant objects, so individual faces must first be detected and cropped",
        B: "Because SVM in Scikit-learn only accepts color RGB images and cannot handle classroom lighting",
        C: "Because SVM is an unsupervised clustering algorithm that ignores student labels",
        D: "Because Pandas cannot save CSV files unless the photo is compressed into PGM format first"
      },
      answer: "A",
      hintAr: {
        questionExplain: "السؤال بيسأل ليه مينفعش ناخد صورة الفصل الكاملة زي ما هي وندخلها مباشرة على مصنّف `SVM` عشان يطلّع أسماء الطلاب.",
        conceptClue: "تخيّل صورة فصل دراسي حقيقية: هل الصورة كلها وش طالب واحد بس؟ ولا فيها وجوه كتير وكراسي وحيطان وتفاصيل خلفية ملهاش علاقة بهوية الطالب؟",
        watchOut: "متتشتتش بمواصفات `Pandas` أو صيغة `PGM`؛ ركّز على محتوى الصورة الكاملة مقارنةً باللي مصنّف التعرّف على الوجه محتاجه كدخل (`Input`)."
      },
      whyEn: "Slide 8 and Slide 59 explain that a complete classroom photo contains multiple faces, desks, chairs, walls, and background objects; individual face ROIs must first be detected and extracted before classification.",
      explanationAr: {
        questionExplain: "السؤال بيختبر فهمك لسبب وجود مرحلة `Face Detection` و `Cropping` قبل مرحلة التصنيف (`Slide 8` و `Slide 59`).",
        summary: "الاختيار الصحيح هو (A): صورة القاعة الكاملة تحتوي على عدة وجوه مع خلفية وتفاصيل غير مفيدة (مقاعد، جدران، أجسام أخرى)، لذلك لا بد من اكتشاف واقتصاص كل وجه بمفرده (`ROI`) أولاً قبل تمريره إلى مصنّف الـ `SVM`.",
        details: [
          "مصنّف مثل `SVM` بياخد متجه خصائص واحد (`Feature vector`) يمثل وجهاً واحداً ليُخرج هوية واحدة (`One class label`).",
          "لو دخلتله صورة القاعة كاملة، مفيش وجه واحد محدّد، ومعظم البكسلات هتكون حيطان ومقاعد وخلفية، مما يُفشل التصنيف تماماً.",
          "الحل المعماري في المشروع: استخدام `Haar Cascade` لتحديد كل وجه، ثم اقتصاص منطقة الاهتمام `ROI` (`face = gray[y:y+h, x:x+w]`) ومعالجتها وتمرير كل وجه على حدة للمصنّف."
        ],
        whyOthersWrong: "• الاختيار (B): خطأ مزدوج؛ `SVM` بيشتغل على متجهات أرقام (زي الـ `Grayscale` بعد `PCA`) مش بيشترط صور `RGB`.\n• الاختيار (C): `SVM` خوارزمية تعلّم مُوجَّه (`Supervised`) تعتمد على الـ `Labels`، مش تجميع غير مُوجَّه.\n• الاختيار (D): `Pandas` بتكتب ملفات `CSV` نصية لجدول الحضور وملهاش أي علاقة بضغط الصور لصيغة `PGM`."
      }
    },
    {
      num: 4,
      type: "mcq",
      questionEn: "The attendance project introduces two distinct machine-learning problem types. Which option correctly pairs each task with its learning paradigm and algorithms from the lecture?",
      options: {
        A: "Identifying a student's identity → Unsupervised Clustering (SVM, K-NN); Grouping similar faces → Supervised Classification (K-Means)",
        B: "Identifying a student's identity → Reinforcement Learning (Haar Cascade); Grouping similar faces → Supervised Regression (PCA)",
        C: "Identifying a student's identity → Supervised Classification (SVM, K-NN, Naive Bayes) using labeled images; Discovering groups of similar faces → Unsupervised Clustering (K-Means) without identity labels",
        D: "Both identifying student identities and grouping similar faces are Unsupervised Clustering tasks that require zero labeled training data"
      },
      answer: "C",
      hintAr: {
        questionExplain: "المشروع بيتضمن نوعين مختلفين من مسائل تعلّم الآلة (`Slide 7` و `Slide 8`). السؤال عايزك تربط كل مهمة بنوع التعلّم الصحيح (`Supervised` ولا `Unsupervised`) والخوارزميات المناسبة ليها.",
        conceptClue: "اسأل نفسك: عشان أقول «ده الطالب أحمد»، هل لازم أكون درّبت النموذج على صور متوسّمة بأسماء الطلاب (`Labels`)؟ طب وعشان أجمّع الوجوه المتشابهة في مجموعات من غير ما أعرف أسماءهم، ده اسمه إيه وأنهي خوارزمية بتعمله؟",
        watchOut: "اوعى تبدّل بين `Classification` و `Clustering` أو تحط `K-Means` في التعلّم المُوجَّه!"
      },
      whyEn: "Slides 7 and 8 distinguish Classification (supervised learning using labeled student images with SVM, K-NN, and Naive Bayes to predict identity) from Clustering (unsupervised learning using K-Means to group similar facial features without labels).",
      explanationAr: {
        questionExplain: "السؤال بيختبر التفرقة الدقيقة في `Slide 7` و `Slide 8` بين مسألتي التصنيف `Classification` والتجميع `Clustering` في مشروع الحضور.",
        summary: "الاختيار الصحيح هو (C): تحديد هوية الطالب هو مسألة تصنيف مُوجَّه `Supervised Classification` باستخدام `SVM` و `K-NN` و `Naive Bayes` بالاعتماد على صور متوسّمة، أما اكتشاف مجموعات من الوجوه المتشابهة بدون أسماء فهو تجميع غير مُوجَّه `Unsupervised Clustering` باستخدام `K-Means`.",
        details: [
          "`Classification` (التصنيف — تعلّم مُوجَّه `Supervised`): نملك أزواج `(X, y)` حيث `X` خصائص الوجه و `y` هوية الطالب (`s1..s40`)؛ نستخدم `SVM` و `K-NN` و `Naive Bayes`.",
          "`Clustering` (التجميع — تعلّم غير مُوجَّه `Unsupervised`): لا توجد `Labels` للهوية، وتقوم خوارزمية `K-Means` بتجميع الوجوه المتقاربة في الخصائص معاً في مجموعات.",
          "لاحظ أيضاً أن `PCA` المستخدمة لاستخلاص الخصائص وتقليل الأبعاد هي الأخرى تقنية غير مُوجَّهة (`Unsupervised`) لأنها لا تستخدم `y`."
        ],
        whyOthersWrong: "• الاختيار (A): عكسَ كل شيء؛ جعل تحديد الهوية غير مُوجَّه وجعل `K-Means` تصنيفاً مُوجَّهاً.\n• الاختيار (B): المشروع لا يستخدم `Reinforcement Learning` ولا `Supervised Regression` لـ `PCA`.\n• الاختيار (D): تحديد هوية طالب مسجّل مستحيل يتم بدون بيانات تدريب متوسّمة (`Labeled training data`)."
      }
    },
    {
      num: 5,
      type: "mcq",
      questionEn: "Which sequence correctly lists ALL 7 stages of the Intelligent Student Attendance System pipeline and their primary techniques from Slides 9–10?",
      options: {
        A: "Acquisition (Camera) → PCA → Haar Cascade → Preprocessing (OpenCV) → Threshold → SVM/KNN/NB → CSV",
        B: "Face Detection (SVM) → Acquisition (Camera) → Preprocessing (Pandas) → Feature Extraction (Haar) → Classification (PCA) → Decision → CSV",
        C: "Image Acquisition (Camera) → Face Detection (Haar Cascade) → Preprocessing (OpenCV) → Feature Extraction (PCA) → Classification (SVM/K-NN/NB) → Recognition Decision (Threshold) → Attendance Management (Pandas/CSV)",
        D: "Image Acquisition (Camera) → Preprocessing (CSV) → Clustering (K-Means) → Feature Extraction (Haar) → Recognition Decision (PCA) → Classification (Threshold) → Attendance"
      },
      answer: "C",
      hintAr: {
        questionExplain: "السؤال عايز الترتيب الصحيح للمراحل السبع كاملة في معمارية نظام حضور الطلاب الذكي (`Slides 9–10`) مع التقنية الأساسية لكل مرحلة.",
        conceptClue: "امشِ مع الصورة خطوة بخطوة من لحظة التقاطها بالكاميرا: التقاط ← اكتشاف الوجه ← تجهيز وقص وتوحيد الحجم ← استخلاص الخصائص وتقليل الأبعاد ← التصنيف ← قرار القبول أو الرفض (`Unknown`) ← تسجيل الحضور.",
        watchOut: "اتأكد من موضع `PCA` و `Haar Cascade` و `Threshold` بالظبط! هل `PCA` بتيجي قبل اكتشاف الوجه ولا بعد المعالجة المسبقة؟ وهل الـ `Threshold` قبل التصنيف ولا بعده؟"
      },
      whyEn: "Slides 9 and 10 define the 7-stage pipeline in exact order: (1) Image Acquisition (Camera), (2) Face Detection (Haar Cascade), (3) Preprocessing (OpenCV), (4) Feature Extraction (PCA), (5) Classification (SVM/K-NN/NB), (6) Recognition Decision (Threshold), (7) Attendance Management (Pandas/CSV).",
      explanationAr: {
        questionExplain: "السؤال بيختبر حفظك وفهمك لتسلسل خط الأنابيب (`Pipeline`) الكامل ذي المراحل السبع في `Slide 9` و `Slide 10` وربط كل مرحلة بأداتها الصحيحة.",
        summary: "الاختيار الصحيح هو (C): المراحل السبع بالترتيب المنطقي الدقيق هي: التقاط الصورة (`Camera`) ← اكتشاف الوجه (`Haar Cascade`) ← المعالجة المسبقة (`OpenCV`) ← استخلاص الخصائص (`PCA`) ← التصنيف (`SVM / K-NN / NB`) ← قرار التعرّف (`Threshold`) ← إدارة الحضور (`Pandas / CSV`).",
        details: [
          "المرحلة `1`: `Image Acquisition` — التقاط صورة الفصل بالكاميرا.",
          "المرحلة `2`: `Face Detection` — تحديد أماكن الوجوه بـ `OpenCV – Haar Cascade`.",
          "المرحلة `3`: `Image Preprocessing` — القص `Cropping`، التحويل لرمادي `Grayscale`، تغيير الحجم `Resizing`، والتطبيع `Normalization` عبر `OpenCV`.",
          "المرحلة `4`: `Feature Extraction` — تسطيح البكسلات وتطبيق `PCA`.",
          "المرحلة `5` و `6` و `7`: التصنيف عبر `SVM / K-NN / Naive Bayes`، ثم قرار القبول أو الرفض كـ `Unknown` باستخدام عتبة `Threshold`، وأخيراً حفظ `Student ID` والتاريخ والوقت مع منع التكرار في ملف `CSV` بـ `Pandas`."
        ],
        whyOthersWrong: "• الاختيار (A): وضع `PCA` قبل `Haar Cascade` والـ `Threshold` قبل المصنّف، وده يكسّر ترتيب الخطوات.\n• الاختيار (B): خلط بين أدوار التقنيات فجعل `SVM` للاكتشاف و `Haar` للخصائص و `PCA` للتصنيف!\n• الاختيار (D): استخدم `CSV` للمعالجة المسبقة و `K-Means` بدل التصنيف وخلط `PCA` مع قرار القبول."
      }
    },
    {
      num: 6,
      type: "mcq",
      questionEn: "The ORL dataset has 40 registered students with 10 images each (400 images total). When splitting it with `train_test_split(X_flat, y, test_size=0.20, random_state=42, stratify=y)`, what are the resulting sizes and why is `stratify=y` critical?",
      options: {
        A: "N_train = 320 (8 per student) and N_test = 80 (2 per student); `stratify=y` ensures every student keeps the exact same 80/20 proportion in both training and test sets",
        B: "N_train = 200 (5 per student) and N_test = 200 (5 per student); `stratify=y` normalizes pixel intensities to [0, 1]",
        C: "N_train = 360 (9 per student) and N_test = 40 (1 per student); `stratify=y` converts grayscale images to RGB",
        D: "N_train = 320 and N_test = 80; `stratify=y` fits PCA on all 400 images before splitting"
      },
      answer: "A",
      hintAr: {
        questionExplain: "السؤال بيسألك عن عدد صور التدريب وعدد صور الاختبار لما نقسّم الـ `400` صورة بنسبة `test_size=0.20`، وإيه فايدة المعامل `stratify=y` في دالة `train_test_split`.",
        conceptClue: "احسب `20%` من `400` (أو `2` من كل `10` صور لكل طالب من الـ `40` طالب)، وفكّر: إيه اللي ممكن يحصل لو التقسيم كان عشوائي تماماً من غير `stratify=y` وطالب معيّن كل صوره راحت للتدريب ومفضلش له ولا صورة في الاختبار؟",
        watchOut: "اقرأ النص التاني من كل اختيار كويس! فيه اختيار حاطط الأرقام `320` و `80` صح لكنه كاتب وصف خاطئ تماماً لوظيفة `stratify=y`."
      },
      whyEn: "With 40 people × 10 images = 400 and test_size=0.20, N_train = 40 × 8 = 320 and N_test = 40 × 2 = 80 (Slides 14 & 46). Setting stratify=y preserves the exact class distribution (8 train, 2 test) for every student.",
      explanationAr: {
        questionExplain: "السؤال بيختبر حساب تقسيم بيانات `ORL` في `Slide 14` و `Slide 46` وفهمك لأهمية التقسيم الطبقي `stratify=y` في `Scikit-learn`.",
        summary: "الاختيار الصحيح هو (A): نسبة `test_size=0.20` تعطي `320` صورة تدريب (`8` صور لكل طالب) و `80` صورة اختبار (`2` صورة لكل طالب)، والمعامل `stratify=y` يضمن الحفاظ على نفس النسبة `80/20` لكل واحد من الـ `40` طالب بالتساوي.",
        details: [
          "الحساب (`Slide 14`): `N_train = 40 × 8 = 320` صورة، و `N_test = 40 × 2 = 80` صورة، والمجموع `400` صورة.",
          "شكل المصفوفات بعد التقسيم (`Slide 46`): `X_train.shape = (320, 10304)` و `X_test.shape = (80, 10304)`.",
          "أهمية `stratify=y`: بدونها قد يقع طالب عشوائياً بصور اختبار `0` أو بصور تدريب قليلة جداً؛ وجودها يضمن تمثيل جميع الفئات الـ `40` بعدالة في التدريب والاختبار، بينما `random_state=42` يضمن قابلية تكرار نفس التقسيم."
        ],
        whyOthersWrong: "• الاختيار (B): الأرقام `200/200` تمثل تقسيم `50/50` مش `test_size=0.20`، و `stratify=y` ملهاش أي علاقة بتطبيع البكسلات.\n• الاختيار (C): الأرقام `360/40` تمثل `test_size=0.10`، و `stratify=y` لا تحوّل الصور إلى `RGB`.\n• الاختيار (D): الأرقام صحيحة لكنه نسبَ لـ `stratify=y` تطبيق `PCA` قبل التقسيم، وده خطأ برمجي وبيسبّب تسريب بيانات (`Data leakage`)."
      }
    },
    {
      num: 7,
      type: "mcq",
      questionEn: "After loading all `.pgm` files from folders `s1` through `s40` of the ORL (`att_faces`) dataset into a NumPy array `X`, what is `X.shape` and what makes this dataset practically valuable for face recognition experiments?",
      options: {
        A: "`X.shape = (40, 10, 92, 112)`; all 10 images of each person are pixel-identical to guarantee 100% accuracy",
        B: "`X.shape = (400, 92, 112, 3)`; the images are high-resolution color JPEG portraits",
        C: "`X.shape = (400, 92, 112)`; each image has 92 rows (height) and 112 columns (width) in PNG format",
        D: "`X.shape = (400, 112, 92)`; the 400 grayscale `92 × 112` PGM images capture realistic variations in facial expressions, head position, lighting, and appearance (e.g., glasses)"
      },
      answer: "D",
      hintAr: {
        questionExplain: "السؤال بيسألك عن شكل مصفوفة `NumPy` الناتجة `X.shape` بعد تحميل صور `ORL` كلها، وإيه اللي بيخلي الصور العشرة بتاعت نفس الشخص مفيدة علمياً في التجارب.",
        conceptClue: "افتكر ترتيب أبعاد الصورة في `NumPy`: هل بتكتب `(عدد الصور، العرض، الارتفاع)` ولا `(عدد الصور، الارتفاع/الصفوف، العرض/الأعمدة)`؟ وفكّر في الاختلافات الطبيعية بين الـ `10` صور للشخص الواحد في `ORL`.",
        watchOut: "ده من أشهر أفخاخ الامتحان: الصورة أبعادها `92 × 112` (عرض × ارتفاع)، لكن في `NumPy` بيتعكس الترتيب لـ `(112, 92)`! وكمان الصور رمادية (`Grayscale`) مش `3` قنوات ألوان."
      },
      whyEn: "Slides 15–19 show ORL has 400 grayscale PGM images (40 folders s1..s40 × 10 images 1.pgm..10.pgm) with X.shape = (400, 112, 92) (height=112 rows, width=92 columns), and images per person vary in facial expressions, head pose, lighting, and appearance (including glasses).",
      explanationAr: {
        questionExplain: "السؤال بيختبر تفاصيل قاعدة بيانات `ORL / AT&T Face Database` في `Slides 15–19`، خاصة شكل مصفوفة `NumPy` والتنوع الموجود داخل صور كل شخص.",
        summary: "الاختيار الصحيح هو (D): الشكل في `NumPy` هو `(400, 112, 92)` لأن كل صورة `PGM` رمادية فيها `112` صف (الارتفاع) و `92` عمود (العرض)، وتكمن أهميتها في احتوائها على اختلافات حقيقية في تعابير الوجه ووضع الرأس والإضاءة والمظهر مثل النظارات.",
        details: [
          "بنية المجلدات (`Slide 16`): `40` مجلداً (`s1/` حتى `s40/`)، داخل كل مجلد `10` صور بصيغة `PGM` (`1.pgm` إلى `10.pgm`)، بمجموع `400` صورة و `40` فئة (`Classes`).",
          "تفسير `X.shape = (400, 112, 92)` (`Slide 19`): `400` هو إجمالي الصور، `112` هو الارتفاع بالبكسل (عدد الصفوف)، `92` هو العرض بالبكسل (عدد الأعمدة)، وشكل التسميات `y.shape = (400,)`.",
          "لماذا `ORL` مفيدة (`Slide 16`)؟ لأن صور نفس الشخص ليست متطابقة، بل تختلف في تعابير الوجه (`Facial expressions`)، وضعية الرأس (`Head position`)، ظروف الإضاءة (`Lighting`)، وتغييرات طفيفة في المظهر كارتداء النظارات."
        ],
        whyOthersWrong: "• الاختيار (A): الصور ليست متطابقة إطلاقاً (لو كانت متطابقة لما تعلّم النموذج التعميم)، كما أن `X` مصفوفة ثلاثية الأبعاد `(400, 112, 92)`.\n• الاختيار (B): صور `ORL` رمادية (`Grayscale`) بصيغة `PGM` وليست `JPEG` ملونة ذات `3` قنوات.\n• الاختيار (C): عكسَ الصفوف والأعمدة (`92` صف و `112` عمود خطأ) وذكر صيغة `PNG` بدلاً من `PGM`."
      }
    },
    {
      num: 8,
      type: "mcq",
      questionEn: "In the Python ORL loading script (`Slides 17–20`), what is the exact purpose of `.convert(\"L\")` in `Image.open(image_path).convert(\"L\")`, and which libraries handle folder navigation, array storage, and image visualization?",
      options: {
        A: "`.convert(\"L\")` resizes images to Large (1024×1024); `pandas` reads images, `os` plots them, and `matplotlib` stores arrays",
        B: "`.convert(\"L\")` ensures each image is loaded as single-channel 8-bit grayscale (luminance); `os` navigates folders, `PIL` reads images, `numpy` stores arrays, and `matplotlib` displays them with `cmap=\"gray\"`",
        C: "`.convert(\"L\")` applies PCA dimensionality reduction; `cv2` navigates folders and `PIL` saves CSV attendance files",
        D: "`.convert(\"L\")` labels each person automatically from `s1` to `s40`; `numpy` reads `.pgm` files directly without `PIL`"
      },
      answer: "B",
      hintAr: {
        questionExplain: "السؤال بيركّز على كود تحميل قاعدة بيانات `ORL` في `Slides 17–20`: ماذا يفعل السطر `.convert(\"L\")` في مكتبة `PIL`، وما وظيفة كل مكتبة من مكتبات `Python` المستخدمة؟",
        conceptClue: "الحرف `L` في مكتبة `Pillow / PIL` اختصار لكلمة `Luminance` (السطوع أحادي القناة)، وراجع جدول المكتبات الخمس في `Slide 17`: `os` و `numpy` و `PIL` و `matplotlib` و `pandas`.",
        watchOut: "اوعى تفتكر إن `L` معناها `Large` (تكبير) أو `Label` (توسيم) — ده معنى مختلف تماماً في `PIL`!"
      },
      whyEn: "In PIL/Pillow, `.convert(\"L\")` converts an image to single-channel 8-bit grayscale (luminance). Slide 17 maps os (navigate folders), numpy (arrays), PIL (read image files), matplotlib (display images with cmap=\"gray\"), and pandas (organize records).",
      explanationAr: {
        questionExplain: "السؤال بيختبر فهمك التفصيلي لكود تحميل وعرض صور `ORL` في `Slides 17–20` ودور كل مكتبة برمجية في الكود.",
        summary: "الاختيار الصحيح هو (B): الدالة `.convert(\"L\")` تحوّل الصورة إلى تدرج رمادي أحادي القناة (`8-bit grayscale / Luminance`)، ومكتبة `os` للتنقل بين المجلدات، و `PIL` لقراءة ملفات الصور، و `numpy` لتخزين مصفوفات الأرقام، و `matplotlib` للعرض باستخدام `cmap=\"gray\"`.",
        details: [
          "في `Slide 18`: الكود يمرّ على المجلدات عبر `sorted(os.listdir(dataset_path))`، ويتحقق من المجلد بـ `os.path.isdir`، ويقرأ ملفات `.pgm` عبر `Image.open(image_path).convert(\"L\")`، ثم يحوّلها بمصفوفة `np.array(img)`.",
          "في `Slide 20`: لعرض أول `5` صور نستخدم `plt.imshow(X[i], cmap=\"gray\")` و `plt.title(y[i])` و `plt.axis(\"off\")`.",
          "جدول المكتبات (`Slide 17`): `os` للمجلدات، `numpy` للمصفوفات، `PIL` لقراءة الصور، `matplotlib` للعرض، و `pandas` لتنظيم البيانات وتقارير الحضور."
        ],
        whyOthersWrong: "• الاختيار (A): الحرف `L` لا يعني `Large`، كما أنه بدّل وظائف `pandas` و `os` و `matplotlib` بشكل خاطئ.\n• الاختيار (C): `.convert(\"L\")` ليس لها علاقة بـ `PCA`، و `PIL` ليست لحفظ ملفات `CSV`.\n• الاختيار (D): التسمية (`labels.append(person)`) تأتي من اسم المجلد لا من `.convert(\"L\")`، وقراءة ملفات `.pgm` في الكود تتم بـ `PIL` وليس `numpy` مباشرة."
      }
    },
    {
      num: 9,
      type: "mcq",
      questionEn: "An uncompressed grayscale ORL face image has 112 rows and 92 columns, with 8 bits per pixel (intensity values 0 = Black, 64 = Dark gray, 128 = Medium gray, 192 = Light gray, 255 = White). How much raw pixel memory does ONE image require?",
      options: {
        A: "10,304 pixels → 82,432 bits → 10,304 bytes ≈ 10.06 KB",
        B: "10,304 pixels → 10,304 bits → 1,288 bytes ≈ 1.26 KB",
        C: "204 pixels → 1,632 bits → 204 bytes ≈ 0.20 KB",
        D: "30,912 pixels → 247,296 bits → 30,912 bytes ≈ 30.19 KB"
      },
      answer: "A",
      hintAr: {
        questionExplain: "مسألة حسابية مباشرة من `Slide 23`: صورة رمادية غير مضغوطة أبعادها `112 × 92` وكل بكسل بياخد `8` بت؛ احسب عدد البكسلات، ثم حجمها بالـ `bits`، ثم بالـ `bytes`، ثم بالكيلوبايت `KB`.",
        conceptClue: "ابدأ بضرب عدد الصفوف في عدد الأعمدة عشان تجيب عدد البكسلات، بعدين اضرب في `8` للتحويل إلى `bits`، واقسم على `8` للتحويل إلى `bytes`، واقسم الـ `bytes` على `1024` عشان تطلّع الـ `KB`.",
        watchOut: "خد بالك من غلطتين شائعتين: إنك تجمع `112 + 92` بدل ما تضربهم، أو إنك تضرب في `3` قنوات كأنها صورة ألوان `RGB` وهي أصلاً `Grayscale` (قناة واحدة)!"
      },
      whyEn: "112 × 92 = 10,304 pixels; 10,304 × 8 = 82,432 bits; 82,432 / 8 = 10,304 bytes; 10,304 / 1024 = 10.0625 KB ≈ 10.06 KB (Slide 23).",
      explanationAr: {
        questionExplain: "السؤال بيختبر تطبيقك الدقيق لحساب الذاكرة المطلوبة لتخزين صورة رقمية رمادية خام من `Slide 23`.",
        summary: "الاختيار الصحيح هو (A): الصورة تحتوي على `10,304` بكسل، وتحتاج `82,432` بت، أي `10,304` بايت، وهو ما يعادل تقريباً `10.06 KB` (بدون الـ `headers` والبيانات الوصفية).",
        details: [
          "عدد البكسلات = `112 × 92 = 10,304` بكسل.",
          "الذاكرة بالبت (`bits`) = `10,304 × 8 = 82,432 bits` (لأن كل بكسل رمادي `8-bit` يتراوح بين `0` أسود و `255` أبيض).",
          "الذاكرة بالبايت (`bytes`) = `82,432 / 8 = 10,304 bytes` (كل `1` بكسل رمادي = `1` بايت).",
          "التحويل إلى كيلوبايت (`KB`): `10,304 / 1024 = 10.0625 KB ≈ 10.06 KB`."
        ],
        whyOthersWrong: "• الاختيار (B): حسبَ البكسل الواحد كأنه `1 bit` فقط بدلاً من `8 bits`.\n• الاختيار (C): جمع `112 + 92 = 204` بدلاً من ضربهما.\n• الاختيار (D): ضربَ في `3` قنوات (`RGB`) مع أن صورة `ORL` رمادية أحادية القناة."
      }
    },
    {
      num: 10,
      type: "mcq",
      questionEn: "Consider the 3×3 grayscale image matrix `I = [[10, 20, 30], [40, 50, 60], [70, 80, 90]]` from Slide 24. What are its total pixel count, darkest pixel value (`np.min`), brightest pixel value (`np.max`), and average pixel intensity (`np.mean`)?",
      options: {
        A: "6 pixels; darkest = 90; brightest = 10; average = 45",
        B: "9 pixels; darkest = 0; brightest = 255; average = 128",
        C: "9 pixels; darkest = 10; brightest = 90; average = 50",
        D: "9 pixels; darkest = 30; brightest = 70; average = 55"
      },
      answer: "C",
      hintAr: {
        questionExplain: "السؤال بيديك مصفوفة `3×3` من `Slide 24` وعايز أربع قيم: عدد البكسلات، أغمق بكسل، أفتح بكسل، ومتوسط شدة البكسلات باستخدام دوال `NumPy` (`np.min` و `np.max` و `np.mean`).",
        conceptClue: "افتكر القاعدة في الصور الرمادية: القيمة الأقل تعني بكسل أغمق (`Darker`) والقيمة الأعلى تعني بكسل أفتح (`Brighter`)؛ وبما إن الأرقام متتالية بانتظام من `10` لـ `90` فالمتوسط هو الرقم اللي في النص تماماً!",
        watchOut: "متتلخبطش وتفتكر إن `0` و `255` هم الـ `min` و `max` بتوع المصفوفة دي! إحنا بنحسب أقل وأكبر قيمة موجودة جوا المصفوفة `I` نفسها."
      },
      whyEn: "The 3×3 matrix has 3 × 3 = 9 pixels; np.min(I) = 10 (darkest), np.max(I) = 90 (brightest), and np.mean(I) = (10+20+30+40+50+60+70+80+90)/9 = 450/9 = 50 (Slide 24).",
      explanationAr: {
        questionExplain: "السؤال بيختبر المسألة التطبيقية في `Slide 24` على تحليل مصفوفة صورة رمادية باستخدام دوال `NumPy` الإحصائية.",
        summary: "الاختيار الصحيح هو (C): المصفوفة تحتوي على `9` بكسلات، وأغمق بكسل هو `10` (`np.min`)، وأفتح بكسل هو `90` (`np.max`)، ومتوسط الشدة هو `50` (`np.mean`).",
        details: [
          "عدد البكسلات: `3 صفوف × 3 أعمدة = 9` بكسلات (`I.size = 9`).",
          "أغمق بكسل (`Darkest`): أصغر قيمة في المصفوفة لأن القيم الأقل تعني إظلاماً أكبر ← `np.min(I) = 10`.",
          "أفتح بكسل (`Brightest`): أكبر قيمة في المصفوفة لأن القيم الأعلى تعني سطوعاً أكبر ← `np.max(I) = 90`.",
          "متوسط الشدة: `(10 + 20 + 30 + 40 + 50 + 60 + 70 + 80 + 90) / 9 = 450 / 9 = 50.0` (`np.mean(I)`)."
        ],
        whyOthersWrong: "• الاختيار (A): أخطأ في عدد البكسلات (`3+3=6` بدل `3×3=9`) وعكس معنى الأغمق والأفتح.\n• الاختيار (B): وضع الحدود النظرية للصورة الـ `8-bit` (`0` و `255`) بدلاً من القيم الفعلية في المصفوفة `I`.\n• الاختيار (D): اختار قيم زوايا غير صحيحة (`30` و `70`) وأخطأ في حساب المتوسط (`55`)."
      }
    },
    {
      num: 11,
      type: "mcq",
      questionEn: "During image preprocessing (`Slide 26`), why do we convert 3-channel RGB images to 1-channel grayscale, and what grayscale value does the lecture's formula yield for a pixel with `(R = 100, G = 200, B = 50)`?",
      options: {
        A: "To increase the number of features; using `Gray = (R + G + B) / 3` gives `116.67`",
        B: "To reduce data size and simplify processing; using `Gray = 0.299R + 0.587G + 0.114B` gives `153.0`",
        C: "To double image contrast; using `Gray = 0.587R + 0.299G + 0.114B` gives `124.2`",
        D: "To make the image compatible with CSV formatting; using `Gray = 0.114R + 0.299G + 0.587B` gives `100.55`"
      },
      answer: "B",
      hintAr: {
        questionExplain: "السؤال بيختبر سبب التحويل من `RGB` إلى `Grayscale` في `Slide 26`، والتطبيق العددي المباشر لقانون حساب الشدة الرمادية الموزونة لبكسل قيمه `R = 100, G = 200, B = 50`.",
        conceptClue: "القانون الموزون بيدي أعلى وزن للون الأخضر (`0.587`) لأن عين الإنسان أكتر حساسية ليه، وبعده الأحمر (`0.299`)، وأقل وزن للأزرق (`0.114`)؛ عوض بالقيم واجمع التلات حدود!",
        watchOut: "متستخدمش المتوسط البسيط `(R+G+B)/3` ومتبدّلش أوزان `R` و `G` و `B`!"
      },
      whyEn: "Converting RGB (3 channels) to Grayscale (1 channel) reduces data volume and simplifies processing. Using Gray = 0.299R + 0.587G + 0.114B: 0.299(100) + 0.587(200) + 0.114(50) = 29.9 + 117.4 + 5.7 = 153.0 (Slide 26).",
      explanationAr: {
        questionExplain: "السؤال بيختبر فهمك لهدف التحويل إلى التدرج الرمادي (`Grayscale`) والتعويض الصحيح في المعادلة الموزونة من `Slide 26`.",
        summary: "الاختيار الصحيح هو (B): التحويل من `3` قنوات (`R, G, B`) إلى قناة واحدة يقلل حجم البيانات ويبسّط المعالجة، وبالتعويض في `Gray = 0.299R + 0.587G + 0.114B` نحصل على `153.0`.",
        details: [
          "السبب (`Slide 26`): الصورة الملونة فيها `3` قنوات (`Red, Green, Blue`)، والتحويل لـ `Grayscale` (قناة واحدة) يقلل حجم البيانات للثلث ويبسّط المعالجة واستخلاص الخصائص.",
          "المعادلة الموزونة: `Gray = 0.299R + 0.587G + 0.114B` (لاحظ أن مجموع الأوزان `0.299 + 0.587 + 0.114 = 1.0`).",
          "الحساب العددي: `0.299 × 100 = 29.9`، و `0.587 × 200 = 117.4`، و `0.114 × 50 = 5.7` ← المجموع = `29.9 + 117.4 + 5.7 = 153.0`."
        ],
        whyOthersWrong: "• الاختيار (A): التحويل للرمادي يقلّل عدد الخصائص لا يزيدها، كما أن المحاضرة اعتمدت الأوزان القياسية وليس المتوسط الحسابي المتساوي.\n• الاختيار (C): بدّل وزني الأحمر والأخضر (`0.587` للأخضر لا للأحمر) وذكر سبباً خاطئاً.\n• الاختيار (D): وضع أكبر وزن (`0.587`) للأزرق خطأً، والـ `CSV` ليس سبب التحويل للرمادي."
      }
    },
    {
      num: 12,
      type: "mcq",
      questionEn: "When normalizing 8-bit grayscale pixel intensities via `I_normalized = I / 255.0` (`Slides 27–29`), what is the resulting range, what value corresponds to an original pixel intensity of `200`, and why is this step performed?",
      options: {
        A: "Range `[-1, 1]`; intensity `200` becomes `0.5686`; performed to remove face background",
        B: "Range `[0, 100]`; intensity `200` becomes `78.43`; performed to reduce image resolution",
        C: "Range `[0, 1]`; intensity `200` becomes `0.2000`; performed only on test images, not training images",
        D: "Range `[0, 1]`; intensity `200` becomes `0.7843` (`0 → 0`, `255 → 1`); performed to create a consistent numerical scale that improves algorithm behavior across both training and new images"
      },
      answer: "D",
      hintAr: {
        questionExplain: "السؤال بيسألك عن تطبيع قيم البكسلات (`Normalization`) بالقسمة على `255.0`: إيه المدى الجديد للقيم؟ بكسل شدته `200` هيبقى كام؟ وليه بنعمل الخطوة دي؟",
        conceptClue: "اقسم `200` على `255` وشوف أصغر قيمة (`0 / 255`) وأكبر قيمة (`255 / 255`)، وافتكر إن المعالجة المسبقة لازم تتطبق بنفس الطريقة على بيانات التدريب والصور الجديدة معاً.",
        watchOut: "اوعى تقسم على `1000` بالغلط (`0.2000`) أو تنسى إن التطبيع لازم يتطبق على التدريب والاختبار بنفس الأسلوب!"
      },
      whyEn: "Dividing 8-bit pixel intensities [0, 255] by 255.0 scales them to [0, 1] (0→0, 255→1, 200/255 ≈ 0.7843), providing a consistent numerical scale that improves algorithm behavior and must be applied identically to training and test/new images (Slides 27–29).",
      explanationAr: {
        questionExplain: "السؤال بيختبر فهمك لعملية التطبيع `Pixel Normalization` والمثال المحلول في `Slide 27` و `Slide 29`.",
        summary: "الاختيار الصحيح هو (D): القسمة على `255.0` تنقل البكسلات للمدى `[0, 1]` فتتحول `0` إلى `0` و `255` إلى `1` و `200` إلى `200 / 255 ≈ 0.7843`، مما يوحّد المقياس العددي ويحسّن سلوك خوارزميات تعلّم الآلة بشرط تطبيقه باتساق على التدريب والصور الجديدة.",
        details: [
          "المعادلة (`Slide 27`): `I_normalized = I / 255.0`، وبذلك يصبح `min >= 0` و `max <= 1`.",
          "المسألة المحلولة (`Slide 29`): لشدة `200` ← `200 / 255 = 0.784313... ≈ 0.7843`، ولشدة `0` ← `0`، ولشدة `255` ← `1`.",
          "قاعدة الاتساق (`Slide 29` و `Slide 67`): لازم نطبّق نفس خطوات التطبيع والمعالجة المسبقة على صور التدريب والاختبار والكاميرا الجديدة بالضبط، كما يظهر في الكود النهائي (`Slide 91`: `X_train = X_train / 255.0` و `X_test = X_test / 255.0`)."
        ],
        whyOthersWrong: "• الاختيار (A): القسمة على `255.0` تعطي مدى `[0, 1]` وليس `[-1, 1]`، ولا تزيل الخلفية.\n• الاختيار (B): لم نضرب في `100`، والتطبيع يغيّر مقياس القيم ولا يقلّل دقة الصورة (`Resolution`).\n• الاختيار (C): `200 / 255` يساوي `0.7843` لا `0.2000`، وتطبيق التطبيع على الاختبار فقط دون التدريب خطأ كارثي يدمّر أداء المصنّف."
      }
    },
    {
      num: 13,
      type: "mcq",
      questionEn: "Suppose we have `100` grayscale images each of dimensions `64 × 64` and we flatten them into a 2D feature matrix using `X.reshape(X.shape[0], -1)` (`Slides 30–32`). What is the resulting shape, and what becomes the new shape if we add `50` more `64 × 64` images?",
      options: {
        A: "`(100, 128)` initially, and `(150, 128)` after adding 50 images",
        B: "`(4096, 100)` initially, and `(4096, 150)` after adding 50 images",
        C: "`(100, 4096)` initially, and `(100, 4146)` after adding 50 images",
        D: "`(100, 4096)` initially, and `(150, 4096)` after adding 50 images (adding images increases rows, not feature columns)"
      },
      answer: "D",
      hintAr: {
        questionExplain: "مسألة تسطيح الصور (`Flattening`) من `Slide 32`: عندنا `100` صورة رمادية مقاس كل واحدة `64 × 64` وحوّلناها لمتجهات خصائص بـ `X.reshape(X.shape[0], -1)`. إيه شكل المصفوفة الناتجة؟ وإيه اللي هيتغير لو أضفنا `50` صورة جديدة بنفس المقاس؟",
        conceptClue: "احسب عدد البكسلات في الصورة الواحدة (`64 × 64`)، وافتكر قاعدة جدول البيانات في تعلّم الآلة: كل صف (`Row`) يمثل عيّنة/صورة واحدة، وكل عمود (`Column`) يمثل خاصية/بكسل واحد!",
        watchOut: "انتبه للفخ الشائع عند إضافة صور جديدة: هل إضافة `50` صورة بتزود عدد الصور (الصفوف) ولا بتزود عدد البكسلات في كل صورة (الأعمدة)؟"
      },
      whyEn: "Each 64×64 image flattens to 64 × 64 = 4,096 features, giving shape (100, 4096). Adding 50 images increases only the number of rows (samples) to 150 while columns (features) remain 4,096 → (150, 4096) (Slide 32).",
      explanationAr: {
        questionExplain: "السؤال بيختبر فهمك لعملية التسطيح `Flattening` والمسألة المحلولة في `Slide 31` و `Slide 32`.",
        summary: "الاختيار الصحيح هو (D): كل صورة `64 × 64` تنتج `4,096` خاصية فتصبح المصفوفة `(100, 4096)`، وعند إضافة `50` صورة جديدة يزداد عدد الصفوف (العينات) فقط لتصبح `(150, 4096)` بينما يظل عدد الأعمدة (الخصائص) ثابتاً.",
        details: [
          "معنى `Flattening` (`Slide 30`): تحويل مصفوفة الصورة ثنائية الأبعاد (`2D`) إلى متجه أحادي البعد (`1D`) من قيم البكسلات.",
          "تطبيق `X.reshape(X.shape[0], -1)`: يحتفظ بعدد الصور في البعد الأول (`rows = samples`) ويحسب تلقائياً حاصل ضرب الأبعاد المتبقية في البعد الثاني (`cols = features`). ففي `ORL`: تتحول `(400, 112, 92)` إلى `(400, 10304)`.",
          "في مسألة `Slide 32`: `64 × 64 = 4,096` خاصية لكل صورة؛ إذن `100` صورة ← `(100, 4096)`، وإضافة `50` صورة تعني زيادة عدد الصفوف إلى `150` ← `(150, 4096)`."
        ],
        whyOthersWrong: "• الاختيار (A): جمع `64 + 64 = 128` بدل ضرب `64 × 64 = 4,096`.\n• الاختيار (B): قلب الصفوف والأعمدة فجعل العينات في الأعمدة والخصائص في الصفوف.\n• الاختيار (C): أضاف الـ `50` إلى عدد الأعمدة (`4096 + 50 = 4146`) بدل إضافتها إلى عدد الصفوف (العينات)."
      }
    },
    {
      num: 14,
      type: "mcq",
      questionEn: "Flattening ORL images creates `10,304` pixel features per image, causing high computational cost, correlated redundancy, and possible overfitting with few training images (`Slides 33–35`). How does Feature Extraction (such as PCA) differ from Feature Selection?",
      options: {
        A: "Feature Selection picks a subset of existing original variables (e.g., choosing 100 raw pixels), whereas Feature Extraction creates new transformed features by combining information from the original variables (e.g., PCA producing 100 principal components)",
        B: "Feature Selection creates new linear combinations of pixels, whereas Feature Extraction deletes rows of training images",
        C: "Feature Selection is always unsupervised, whereas Feature Extraction (including PCA) always requires class labels",
        D: "There is no difference; both simply discard the rightmost columns of the flattened matrix"
      },
      answer: "A",
      hintAr: {
        questionExplain: "بعد تسطيح صور `ORL` بقى عندنا `10,304` خاصية للصورة الواحدة. السؤال عايز الفرق الجوهري بين اختيار الخصائص `Feature Selection` واستخلاص الخصائص `Feature Extraction` مثل `PCA` (`Slide 35`).",
        conceptClue: "ركّز في معنى الكلمتين: `Selection` (انتقاء من الموجود زي ما هو) مقابل `Extraction` (استخلاص وتكوين خصائص جديدة مدمجة من القديمة).",
        watchOut: "راجع نوع التعلّم الخاص بـ `PCA` كويس — هل `PCA` بتحتاج `Class labels` أصلاً، وهل تقليل الأبعاد بيحذف صفوف (صور) ولا بيحوّل الأعمدة (الخصائص)؟"
      },
      whyEn: "Slide 35 contrasts Feature Selection (selects a subset of existing original variables, e.g., 100 pixels) with Feature Extraction (creates new features by combining information from original variables, e.g., PCA producing 100 principal components).",
      explanationAr: {
        questionExplain: "السؤال بيقيس فهمك لمشكلة الأبعاد العالية (`10,304` خاصية لـ `400` صورة فقط) والمقارنة المباشرة في `Slide 35` بين `Feature Selection` و `Feature Extraction`.",
        summary: "الاختيار الصحيح هو (A): اختيار الخصائص `Feature Selection` ينتقي مجموعة فرعية من المتغيرات الأصلية كما هي (مثل اختيار `100` بكسل)، بينما استخلاص الخصائص `Feature Extraction` يُنشئ خصائص جديدة عبر دمج المعلومات من المتغيرات الأصلية (مثل إنتاج `PCA` لـ `100` مكوّن رئيسي).",
        details: [
          "تحديات استخدام كل البكسلات (`Slide 33`): أبعاد عالية جداً (`10,304`)، تكلفة حسابية مرتفعة، معلومات متكررة ومرتبطة بين البكسلات المتجاورة (`Redundant / correlated`)، وخطر فرط التخصيص (`Overfitting`) لصِغَر عدد صور التدريب (`320` صورة فقط).",
          "`Feature Selection`: يحتفظ ببعض المتغيرات الأصلية المختارة ويحذف الباقي (مثال: اختيار `100` بكسل محدد).",
          "`Feature Extraction`: يحوّل البيانات إلى فضاء جديد أصغر عبر تركيبات من الخصائص الأصلية (مثال: `PCA` يولّد `100` مكوّن رئيسي `Principal components`)."
        ],
        whyOthersWrong: "• الاختيار (B): عكسَ التعريف وجعل استخلاص الخصائص يحذف صفوفاً (صور تدريب) وهذا خطأ.\n• الاختيار (C): `PCA` (أشهر مثال لـ `Feature Extraction`) تقنية غير مُوجَّهة (`Unsupervised`) لا تستخدم التسميات.\n• الاختيار (D): هناك فرق جوهري بين انتقاء متغيرات أصلية وتكوين متغيرات محوّلة جديدة."
      }
    },
    {
      num: 15,
      type: "mcq",
      questionEn: "In the lecture's 5-student PCA numerical example (`Slides 40–41`), `Preparation hours (Y) = 2 × Study hours (X)` for points `(1,2), (2,4), (3,6), (4,8), (5,10)`. Applying `PCA(n_components=1)` yields `explained_variance_ratio_ = [1.]`. Why does 1 component capture 100% of the variance?",
      options: {
        A: "Because PCA uses the student IDs as supervised labels to merge columns X and Y",
        B: "Because X and Y are perfectly linearly correlated along a single diagonal line, so PC1 captures all variation along that line and perpendicular variation (along PC2) is zero",
        C: "Because PCA always outputs an explained variance ratio of `[1.]` whenever `n_components=1`",
        D: "Because PCA deletes the larger feature Y and keeps only X unchanged"
      },
      answer: "B",
      hintAr: {
        questionExplain: "في المثال العددي للـ `PCA` (`Slides 40–41`)، العلاقة بين ساعات المذاكرة `X` وساعات التحضير `Y` هي `Y = 2X`، ولما طبقنا `PCA(n_components=1)` طلعت نسبة التباين المُفسَّر `[1.]` (يعني `100%`). السؤال عايز السبب الهندسي والإحصائي لده.",
        conceptClue: "ارسم النقاط الخمس `(1,2)` لحد `(5,10)` في دماغك: كلهم واقعين على خط مستقيم واحد! يعني قد إيه فيه تشتت أو تباين عمودي على الخط ده؟",
        watchOut: "اوعى تفتكر إن أي `PCA(n_components=1)` على أي بيانات لازم يدي `100%` تباين، ولا إن `PCA` بتحذف العمود الأكبر وتسيب التاني زي ما هو!"
      },
      whyEn: "Since Y = 2X, all 5 points lie exactly on a single straight diagonal line: PC1 lies along that line capturing 100% of the variance (λ₁), while the orthogonal PC2 direction has zero variance (λ₂ = 0), so one component represents the data without losing information (Slides 39–41).",
      explanationAr: {
        questionExplain: "السؤال بيختبر فهمك الهندسي العميق للـ `PCA` من خلال مثال `Y = 2X` في `Slides 38–41` ورسم `PC1` و `PC2` في `Slide 39`.",
        summary: "الاختيار الصحيح هو (B): لأن الخاصيتين `X` و `Y` مرتبطتان خطياً بشكل تام وتقع جميع النقاط على خط مستقيم مائل واحد، يلتقط المكوّن الأول `PC1` كامل التباين (`100%`) على طول الخط، بينما يكون التباين في الاتجاه العمودي `PC2` صفراً تماماً.",
        details: [
          "المكوّنات الرئيسية (`Slide 36` و `Slide 39`): `PC1` هو الاتجاه ذو أقصى تباين (`λ₁`)، و `PC2` هو الاتجاه العمودي عليه (`Perpendicular / Orthogonal`) ويلتقط أكبر تباين متبقٍّ (`λ₂`)، وتكون المكوّنات غير مترابطة (`Uncorrelated`) ومرتّبة تنازلياً حسب التباين.",
          "في مثال `Y = 2X`: كلتا الخاصيتين تحملان نفس المعلومة تماماً؛ لذلك يتحوّل الشكل من `(5, 2)` إلى `(5, 1)` بـ `explained_variance_ratio_ = [1.]` دون فقدان أي معلومة.",
          "ملاحظة جوهرية (`Slide 36`): الـ `PCA` تقنية غير مُوجَّهة (`Unsupervised`) تعتمد فقط على التباين العددي في البيانات ولا ترى أي `Labels`."
        ],
        whyOthersWrong: "• الاختيار (A): `PCA` لا تستخدم أي تسميات أو أرقام طلاب لأنها غير مُوجَّهة (`Unsupervised`).\n• الاختيار (C): نسبة التباين المُفسَّر للمكوّن الأول تكون أقل من `1.0` في معظم البيانات الحقيقية عندما يوجد تباين في اتجاهات أخرى.\n• الاختيار (D): `PCA` لا تحذف `Y` وتُبقي `X` كما هي، بل تُسقط النقاط على المحور القطري الجديد (`Linear combination` من `X` و `Y`)."
      }
    },
    {
      num: 16,
      type: "mcq",
      questionEn: "Applying `PCA(n_components=100)` to the flattened ORL training set shrinks `X_train` from `(320, 10304)` to `(320, 100)` — a `99.03%` reduction in feature count (`Slides 37, 46–47`). Which conclusion about this transformation is accurate?",
      options: {
        A: "A `99.03%` reduction in feature count proves that `99.03%` of the original variance is retained",
        B: "Retaining 100 PCA components is mathematically guaranteed to achieve higher accuracy than using 50, 150, or 10,304 features",
        C: "Feature-count reduction (`99.03%`) does NOT equal retained variance (`np.sum(pca.explained_variance_ratio_)`), and 100 components is only an illustrative starting choice whose effect on accuracy and macro F1 must be tested experimentally",
        D: "Reducing to 100 components always retains 100% of the original image variance on every dataset"
      },
      answer: "C",
      hintAr: {
        questionExplain: "تقليل خصائص `ORL` من `10,304` إلى `100` مكوّن يمثل خفضاً بنسبة `99.03%` في عدد الخصائص (`Slide 46`). السؤال عايز الاستنتاج العلمي السليم حول معنى النسبة دي وتأثيرها على الدقة والتباين.",
        conceptClue: "فرّق كويس بين «نسبة التخفيض في عدد الأعمدة» وبين «نسبة المعلومات/التباين المُحتفظ به (`Explained variance`)»؛ وكمان افتكر سؤال `Slide 37`: هل `PCA` يضمن دايماً دقة تصنيف أعلى؟",
        watchOut: "فخ كلاسيكي من `Slide 37` و `Slide 47`! نسبة خفض عدد الخصائص (`95%` أو `99.03%`) ملهاش أي علاقة مباشرة بنسبة المعلومات المحفوظة، والرقم `100` مجرد اختيار مبدئي للتجربة!"
      },
      whyEn: "Slides 34, 37, 43, and 47 emphasize that feature-count reduction ((10304−100)/10304 = 99.03%) does not equal retained variance (which is np.sum(pca.explained_variance_ratio_)), 100 is an illustrative choice rather than guaranteed optimal, and PCA does not automatically guarantee higher accuracy without experimental evaluation.",
      explanationAr: {
        questionExplain: "السؤال بيختبر تلات تنبيهات مهمة جداً أكد عليها الدكتور في `Slides 34, 37, 43, 46–47` حول تفسير نتائج `PCA`.",
        summary: "الاختيار الصحيح هو (C): نسبة تقليل عدد الخصائص (`99.03%`) لا تعني أبداً الاحتفاظ بـ `99.03%` من المعلومات، بل تُقاس المعلومات المحتفظ بها بـ `np.sum(pca.explained_variance_ratio_)`، كما أن اختيار `100` مكوّن هو مجرد بداية تجريبية ولا يضمن أعلى دقة إلا بعد التجربة ومقارنة الدقة و `Macro F1`.",
        details: [
          "حساب نسبة التخفيض (`Slide 46`): `(10,304 − 100) / 10,304 × 100 = 99.0295% ≈ 99.03%` أقل في عدد الخصائص (وكذلك في مثال `Slide 37`: من `1000` إلى `50` يعني خفض `95%` في العدد وليس احتفاظاً بـ `95%` من المعلومات).",
          "قياس التباين المحتفظ به (`Slide 47`): يُحسب عبر `np.sum(pca.explained_variance_ratio_) * 100`، وتقليل الأبعاد إلى `100` لا يحتفظ بالضرورة بـ `100%` من التباين الأصلي.",
          "تحذير `Slide 37` و `Slide 43`: تقليل الأبعاد بـ `PCA` يخفّض العبء الحسابي وقد يحسّن التعميم، لكنه لا يضمن تلقائياً دقة أعلى؛ يجب تجربة أعداد مختلفة مثل `50` و `100` و `150` وتقييمها على بيانات غير مرئية."
        ],
        whyOthersWrong: "• الاختيار (A): خلط بين نسبة التخفيض في عدد الأعمدة ونسبة التباين المُفسَّر — والمحاضرة حذّرت منه صراحةً في `Slide 37`.\n• الاختيار (B): `Slide 34` و `Slide 43` يؤكدان أن `100` اختيار توضيحي وليس مضموناً كأفضل قيمة.\n• الاختيار (D): `Slide 47` ينص صراحةً على أن `100` مكوّن لا تحتفظ بالضرورة بـ `100%` من التباين الأصلي."
      }
    },
    {
      num: 17,
      type: "mcq",
      questionEn: "In the PCA cumulative variance experiment (`Slides 42, 48–50`), suppose `50` components explain `75%`, `100` explain `88%`, `150` explain `94%`, and `200` explain `97%`. Which configuration meets a target of at least `90%` explained variance, and which NumPy function builds the cumulative variance curve?",
      options: {
        A: "100 components (`88%`); built with `np.diff(pca_all.explained_variance_ratio_)`",
        B: "200 components (`97%`) only; built with `np.mean(pca_all.explained_variance_ratio_)`",
        C: "150 components (`94% ≥ 90%`) — while also weighing classification metrics and compute cost; built with `np.cumsum(pca_all.explained_variance_ratio_)` alongside the Scree plot",
        D: "50 components (`75%`); built with `np.argmin(pca_all.explained_variance_ratio_)`"
      },
      answer: "C",
      hintAr: {
        questionExplain: "عندك جدول التباين التراكمي من `Slide 50` (`50 → 75%`، `100 → 88%`، `150 → 94%`، `200 → 97%`)، والهدف الاحتفاظ بـ `90%` على الأقل من التباين. اختار أصغر عدد مكوّنات يحقق الشرط والدالة في `NumPy` اللي بترسم منحنى التباين التراكمي.",
        conceptClue: "شوف أول رقم في الجدول بيعدّي `90%` (`≥ 90%`)، واسم الدالة في `NumPy` اللي بتحسب المجموع التراكمي (`Cumulative sum`) واضحة جداً من اسمها!",
        watchOut: "خد بالك: `100` مكوّن بتدي `88%` وده أقل من `90%`! وكمان `Slide 50` بينبّه إن الاختيار النهائي لازم يراعي أداء التصنيف والتكلفة الحسابية مش التباين لوحده."
      },
      whyEn: "Slide 50 selects 150 components because 94% ≥ 90% (the smallest option meeting the threshold, while also checking classification performance and cost), and Slide 48 computes cumulative variance via `np.cumsum(pca_all.explained_variance_ratio_)` (visualized with Cumulative Variance and Scree plots on Slide 49).",
      explanationAr: {
        questionExplain: "السؤال بيجمع بين المسألة المحلولة في `Slide 50` ومفهوم التباين التراكمي (`Slide 42`) وكود الرسم البياني في `Slides 48–49`.",
        summary: "الاختيار الصحيح هو (C): نختار `150` مكوّناً لأنها أول قيمة تحقق `94% ≥ 90%` (مع مراعاة دقة التصنيف و `Macro F1` والتكلفة الحسابية)، ويُحسب التباين التراكمي عبر `np.cumsum(pca_all.explained_variance_ratio_)`.",
        details: [
          "قراءة الجدول (`Slide 50`): `50` ← `75%` (أقل من `90%`)، `100` ← `88%` (أقل من `90%`)، `150` ← `94% ≥ 90%` (يحقق الهدف بأقل عدد مكوّنات)، بينما `200` ← `97%` تزيد التكلفة لزيادة طفيفة.",
          "مثال `Slide 42` التمهيدي: إذا كانت نسب المكوّنات `PC1=60%, PC2=25%, PC3=10%, PC4=5%`، فإن التباين التراكمي لأول مكوّنين = `60% + 25% = 85%`، ولأول ثلاثة = `95%`.",
          "الرسمان البيانيان (`Slides 48–49`): `Cumulative Variance Plot` يستخدم `np.cumsum(...)` لمعرفة عدد المكوّنات اللازم لبلوغ `90%` أو `95%`، وبجانبه `Scree Plot` الذي يعرض نسبة التباين لكل مكوّن على حدة."
        ],
        whyOthersWrong: "• الاختيار (A): `100` مكوّن تعطي `88%` فقط وهو أقل من الهدف `90%`، و `np.diff` تحسب الفروق لا المجموع التراكمي.\n• الاختيار (B): `150` مكوّن حققت الهدف فعلاً قبل `200`، و `np.mean` تحسب المتوسط لا المجموع التراكمي.\n• الاختيار (D): `50` مكوّن تعطي `75%` فقط (بعيدة عن `90%`) و `np.argmin` دالة خاطئة."
      }
    },
    {
      num: 18,
      type: "mcq",
      questionEn: "Which Python workflow strictly obeys the Data Leakage Golden Rule when combining `train_test_split` and `PCA` on the ORL dataset (`Slides 13, 46, 50, 91`)?",
      options: {
        A: "Call `X_pca = pca.fit_transform(X_flat)` on all 400 images first, then split `X_pca` into train and test",
        B: "Split first, call `pca.fit_transform(X_train)` on train, and call `pca.fit_transform(X_test)` separately on test",
        C: "Fit `pca.fit(X_test)` on the test set so PCA knows the unseen faces, then call `pca.transform(X_train)`",
        D: "Split first into `X_train, X_test`, fit PCA ONLY on training data via `X_train_pca = pca.fit_transform(X_train)`, and project test data using the SAME fitted model via `X_test_pca = pca.transform(X_test)`"
      },
      answer: "D",
      hintAr: {
        questionExplain: "السؤال بيختبر القاعدة الذهبية لمنع تسريب البيانات (`Data Leakage`) لما نستخدم `train_test_split` مع `PCA` في `Scikit-learn` (`Slides 13, 46, 50, 91`).",
        conceptClue: "اسأل نفسك سؤالين: (1) نقسّم البيانات الأول ولا نعمل `PCA` الأول؟ (2) ننده `fit_transform` على أنهي مجموعة، و `transform` بس على أنهي مجموعة؟",
        watchOut: "احذر من فخّين خطيرين في استخدام `PCA`: عمل `fit` على البيانات كلها قبل التقسيم بيسبّب تسريب بيانات، وعمل `fit_transform` بشكل منفصل على الاختبار بيخلق فضاءً مختلفاً تماماً عن فضاء التدريب!"
      },
      whyEn: "Slides 13, 46, 50, and 91 establish the Golden Rule: split FIRST, fit PCA ONLY on X_train using `pca.fit_transform(X_train)`, and apply ONLY `pca.transform(X_test)` to unseen test images so no test information leaks into PCA and both sets share the exact same basis.",
      explanationAr: {
        questionExplain: "السؤال بيختبر واحدة من أهم القواعد العملية في المنهج (`Slides 13, 46, 50, 91`): كيف نطبّق `PCA` بدون أي تسريب بيانات (`Data Leakage`)؟",
        summary: "الاختيار الصحيح هو (D): نقسّم البيانات أولاً إلى `X_train` و `X_test`، ثم نُدرّب ونحوّل `PCA` على التدريب فقط بـ `pca.fit_transform(X_train)`، ونحوّل الاختبار بنفس النموذج المدرَّب عبر `pca.transform(X_test)` فقط.",
        details: [
          "القاعدة الذهبية (`Slide 50`): (1) لا تدرّب `PCA` أبداً على كامل البيانات قبل التقسيم، (2) استخدم `fit_transform()` على بيانات التدريب فقط، (3) استخدم `transform()` فقط على بيانات الاختبار.",
          "لماذا نمنع `fit` على `X_flat` كلها؟ لأن حساب متوسط الصور ومحاور التباين باستخدام صور الاختبار يُسرّب معلومات من الاختبار لمرحلة التدريب (`Data leakage`) فيعطي تقييماً مضلّلاً ومتفائلاً زائفاً.",
          "لماذا نمنع `fit_transform(X_test)`؟ لأنه يُعيد حساب محاور رئيسية جديدة مختلفة عن محاور التدريب، فتدخل للمصنّف إحداثيات في فضاء مختلف تماماً عمّا تدرّب عليه!"
        ],
        whyOthersWrong: "• الاختيار (A): يسبّب تسريب بيانات (`Data leakage`) لأن `PCA` اطّلعت على صور الاختبار قبل التقسيم.\n• الاختيار (B): استدعاء `fit_transform` على `X_test` ينشئ محاور `PCA` مختلفة عن محاور التدريب ويدمّر مطابقة الخصائص.\n• الاختيار (C): تدريب `PCA` على بيانات الاختبار عكس المنطق العلمي بالكامل ويسبّب تسريباً مباشراً."
      }
    },
    {
      num: 19,
      type: "mcq",
      questionEn: "Haar Cascade face detection is based on the classical Viola–Jones framework (`Slides 52–53`). Which choice accurately matches ALL FOUR core pillars of this framework with their functions?",
      options: {
        A: "Haar-like features (edge, line, four-rectangle patterns) describe image regions; Integral images compute features rapidly; AdaBoost selects the most useful features; Cascade of classifiers quickly rejects non-face background regions",
        B: "Haar-like features compute student IDs; Integral images normalize pixels to [0, 1]; AdaBoost crops bounding boxes; Cascade saves CSV files",
        C: "Haar-like features run K-Means clustering; Integral images compute PCA eigenvalues; AdaBoost draws green rectangles; Cascade calculates Euclidean distance",
        D: "Haar-like features convert BGR to RGB; Integral images resize faces to 92×112; AdaBoost trains an RBF SVM; Cascade handles duplicate attendance"
      },
      answer: "A",
      hintAr: {
        questionExplain: "السؤال بيسألك عن الركائز الأربع الأساسية لخوارزمية `Haar Cascade` المبنية على إطار عمل `Viola–Jones` (`Slides 52–53`) ووظيفة كل ركيزة فيها.",
        conceptClue: "افتكر العناصر الأربعة اللي اتعرضت بالترتيب في `Slide 52` مع صور المربعات السوداء والبيضاء: وصف أنماط الوجه (`Edge, Line, Four-rectangle`)، ثم تسريع الحساب، ثم اختيار أفضل الخصائص، ثم استبعاد الخلفية بسرعة في مراحل متتالية.",
        watchOut: "اتأكد إن كل ركيزة متوصّلة بوظيفتها الحقيقية في اكتشاف الوجه مش بوظائف تانية من بقية المشروع زي `PCA` أو `SVM` أو `CSV`!"
      },
      whyEn: "Slide 52 defines the 4 Viola–Jones pillars: (1) Haar-like features (edge, line, four-rectangle) to describe image patterns, (2) Integral images to calculate features efficiently, (3) AdaBoost to select useful features, and (4) a Cascade of classifiers to reject non-face regions quickly.",
      explanationAr: {
        questionExplain: "السؤال بيختبر فهمك الكامل لآلية عمل `Haar Cascade` (إطار عمل `Viola–Jones`) في `Slides 52–53`.",
        summary: "الاختيار الصحيح هو (A): يعتمد إطار `Viola–Jones` على `Haar-like features` لوصف أنماط الحواف والخطوط والمستطيلات الأربعة، و `Integral images` لحسابها بسرعة فائقة، و `AdaBoost` لاختيار الخصائص المفيدة، و `Cascade of classifiers` لرفض مناطق الخلفية غير الشبيهة بالوجوه بسرعة.",
        details: [
          "`Haar-like features` (`Slide 52` الرسم التوضيحي): أنماط مستطيلات بيضاء وسوداء تشمل `Edge Feature` (أفقي ورأسي)، و `Line Feature` (أفقي ورأسي)، و `Four-Rectangle Feature` تلتقط الفروق الضوئية في الوجه (مثل أن منطقة العينين أغمق من الخدين).",
          "`Integral images` (الصور التكاملية): تتيح حساب مجموع البكسلات داخل أي مستطيل بسرعة ثابتة وكفاءة عالية.",
          "`AdaBoost`: خوارزمية تختار أهم الخصائص الفعّالة من بين آلاف الخصائص الممكنة وتبني منها مصنّفات قوية.",
          "`Cascade of classifiers` (سلسلة مصنّفات متتالية): تفحص كل منطقة بالتدريج وتستبعد فوراً مناطق الخلفية التي لا تشبه الوجه، فتوفّر وقتاً ضخماً وتمرّر فقط المناطق المرشّحة كوجوه."
        ],
        whyOthersWrong: "• الاختيار (B): خلط أدوار `Viola–Jones` مع مهام لاحقة كالتعرف على الهوية والتطبيع وحفظ `CSV`.\n• الاختيار (C): `K-Means` و `PCA` و `Euclidean distance` ليست من مكونات كاشف `Haar Cascade`.\n• الاختيار (D): التحويل اللوني وتغيير الحجم و `SVM` ومنع التكرار تقع في مراحل أخرى من خط الأنابيب لا داخل خوارزمية `Viola–Jones`."
      }
    },
    {
      num: 20,
      type: "mcq",
      questionEn: "In the OpenCV Haar Cascade script (`Slides 55–57`), we call `gray = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)` and then `faces = face_cascade.detectMultiScale(gray, scaleFactor=1.1, minNeighbors=5, minSize=(30, 30))`. What is the exact role of each detection parameter?",
      options: {
        A: "`scaleFactor` sets the CSV filename; `minNeighbors` sets K for K-NN; `minSize` sets the maximum number of students in class",
        B: "`scaleFactor=1.1` gradually reduces the image size across search scales; `minNeighbors=5` controls how many neighboring candidate detections must support a face; `minSize=(30, 30)` ignores candidate regions smaller than 30×30 pixels",
        C: "`scaleFactor=1.1` enlarges the image by 110%; `minNeighbors=5` limits detection to at most 5 faces; `minSize=(30, 30)` resizes every face to 30×30 before SVM",
        D: "`scaleFactor=1.1` sets the PCA threshold; `minNeighbors=5` sets the green bounding-box border thickness; `minSize=(30, 30)` crops the image from pixel (30, 30)"
      },
      answer: "B",
      hintAr: {
        questionExplain: "السؤال بيسألك عن معنى التلات معاملات الأساسية في دالة `detectMultiScale` من مكتبة `OpenCV` (`Slide 57`): `scaleFactor=1.1` و `minNeighbors=5` و `minSize=(30, 30)`.",
        conceptClue: "فكّر في كل اسم بالإنجليزي: `scaleFactor` للبحث عن وجوه بأحجام مختلفة بتصغير الصورة تدريجياً، `minNeighbors` لتأكيد إن الاكتشاف حقيقي مش ضوضاء عبر عدد الكشوفات المتجاورة، و `minSize` لتجاهل المربعات الصغيرة جداً.",
        watchOut: "احذر من فخ شائع حول المعاملات: `minNeighbors` مش حدّ أقصى لعدد الوجوه المكتشفة، و `minSize` مش دالة تغيير حجم (`resize`) للوجه!"
      },
      whyEn: "Slide 57 defines: scaleFactor=1.1 reduces the image size gradually when searching, minNeighbors=5 controls how many neighboring detections support a confirmed face, and minSize=(30,30) ignores very small candidate regions; OpenCV reads images as BGR, so COLOR_BGR2GRAY converts to grayscale first.",
      explanationAr: {
        questionExplain: "السؤال بيختبر فهمك الدقيق لكود `OpenCV` في `Slides 55–57` وجدول معاملات `detectMultiScale` في `Slide 57`.",
        summary: "الاختيار الصحيح هو (B): `scaleFactor=1.1` يصغّر الصورة تدريجياً للبحث عن الوجوه القريبة والبعيدة، و `minNeighbors=5` يحدّد عدد الكشوفات المتجاورة المطلوبة لتأكيد وجود وجه، و `minSize=(30, 30)` يتجاهل المناطق المرشّحة الصغيرة جداً.",
        details: [
          "تحميل الكاشف (`Slide 55`): `cv2.CascadeClassifier(cv2.data.haarcascades + \"haarcascade_frontalface_default.xml\")` مع التحقق بـ `face_cascade.empty()`.",
          "التحويل اللوني (`Slide 56`): `cv2.imread` يقرأ الصورة بصيغة `BGR`، فنحوّلها لرمادي بـ `cv2.COLOR_BGR2GRAY` قبل الاكتشاف، ونحوّلها إلى `RGB` بـ `cv2.COLOR_BGR2RGB` قبل العرض في `Matplotlib`.",
          "معاملات `detectMultiScale` (`Slide 57`): `scaleFactor=1.1` يصغّر الصورة بمقدار `10%` في كل خطوة بحث، و `minNeighbors=5` يقلّل الإنذارات الكاذبة (`False positives`) باشتراط تأييد الجيران، و `minSize=(30, 30)` يستبعد المربعات الأصغر من `30 × 30` بكسل، وكلها قابلة للضبط التجريبي."
        ],
        whyOthersWrong: "• الاختيار (A): ربط معاملات `detectMultiScale` بأمور لا صلة لها بها (`CSV` و `K-NN` وعدد الطلاب).\n• الاختيار (C): `minNeighbors` ليس حداً أقصى لعدد الوجوه المكتشفة، و `minSize` لا تقوم بعمل `resize`.\n• الاختيار (D): سُمك إطار المستطيل الأخضر يُحدد في `cv2.rectangle(..., (0, 255, 0), 2)` وليس عبر `minNeighbors`."
      }
    },
    {
      num: 21,
      type: "mcq",
      questionEn: "Suppose Haar Cascade detects a face with bounding-box coordinates `x = 100, y = 50, w = 80, h = 100` (`Slide 62`). Which NumPy slicing expression correctly crops the face Region of Interest (ROI) from `gray`, and what is the resulting `face.shape`?",
      options: {
        A: "`face = gray[100:180, 50:150]` yielding `face.shape = (80, 100)`",
        B: "`face = gray[50:100, 100:80]` yielding `face.shape = (50, 20)`",
        C: "`face = gray[50:130, 100:200]` yielding `face.shape = (80, 100)`",
        D: "`face = gray[50:150, 100:180]` yielding `face.shape = (100, 80)`"
      },
      answer: "D",
      hintAr: {
        questionExplain: "مسألة تطبيقية حرفية من `Slide 62`: كاشف `Haar Cascade` رجّع إحداثيات `x = 100, y = 50, w = 80, h = 100`. أنهي تعبير `NumPy slicing` بيقص الوجه صح، وإيه هيطلع `face.shape`؟",
        conceptClue: "افتكر إن `NumPy` بتفهرس المصفوفة بترتيب `[rows, columns]` يعني `[y : y+h, x : x+w]` — الـ `y` والـ `h` الأول (الصفوف/الارتفاع)، وبعدين الـ `x` والـ `w` (الأعمدة/العرض)!",
        watchOut: "أكبر فخ برمجي في `OpenCV + NumPy`: إنك تبدأ بالـ `x` الأول بدل الـ `y`، أو إنك تجمع العرض `w` على المحور الرأسي `y` والارتفاع `h` على المحور الأفقي `x`!"
      },
      whyEn: "NumPy uses [rows, columns] = [height, width], so ROI cropping is `face = gray[y:y+h, x:x+w] = gray[50:50+100, 100:100+80] = gray[50:150, 100:180]`, producing shape (height, width) = (100, 80) (Slides 59 & 62).",
      explanationAr: {
        questionExplain: "السؤال بيختبر المسألة المحلولة في `Slide 62` وقاعدة القص `ROI` في `Slide 59` باستخدام `NumPy array slicing`.",
        summary: "الاختيار الصحيح هو (D): قانون القص هو `face = gray[y:y+h, x:x+w]`، وبالتعويض نحصل على `gray[50:150, 100:180]`، وبما أن الارتفاع `100` صف والعرض `80` عمود فإن `face.shape = (100, 80)`.",
        details: [
          "معنى الإحداثيات (`Slide 59`): `x` نقطة البداية الأفقية (عمود)، `y` نقطة البداية الرأسية (صف)، `w` العرض (عدد الأعمدة)، `h` الارتفاع (عدد الصفوف).",
          "تعويض `Slide 62`: الصفوف من `y` إلى `y + h` = `50` إلى `50 + 100 = 150`؛ والأعمدة من `x` إلى `x + w` = `100` إلى `100 + 80 = 180` ← `gray[50:150, 100:180]`.",
          "الأبعاد الناتجة: الارتفاع = `150 − 50 = 100` صف، والعرض = `180 − 100 = 80` عمود ← `face.shape = (100, 80)` لأن `NumPy` تتبع الترتيب `[height, width]`."
        ],
        whyOthersWrong: "• الاختيار (A): عكسَ ترتيب الصفوف والأعمدة فوضع `x:x+w` أولاً و `y:y+h` ثانياً.\n• الاختيار (B): كتب `y:h` و `x:w` بدلاً من جمع الإزاحة (`y+h` و `x+w`)، بل إن `100:80` سينتج مصفوفة فارغة!\n• الاختيار (C): جمع `w` على `y` (`50+80=130`) وجمع `h` على `x` (`100+100=200`) فخلط الطول بالعرض."
      }
    },
    {
      num: 22,
      type: "mcq",
      questionEn: "After cropping faces of different sizes (`100×80`, `120×95`, `90×75`), `preprocess_face()` calls `cv2.resize(face, (92, 112))`, normalizes by `255.0`, flattens to `(10304,)`, and applies the fitted PCA (`Slides 63–67`). What crucial real-world caveat does the lecture highlight when deploying an ORL-trained model on live webcam crops?",
      options: {
        A: "Live webcam crops are always identical to ORL images once resized to 92×112, so no camera validation is needed",
        B: "Because `cv2.resize(face, (92, 112))` takes `(height, width)`, it outputs a 92-row by 112-column image that breaks PCA",
        C: "Haar Cascade webcam crops differ significantly in framing, lighting, and pixel distribution from pre-cropped ORL images, so a reliable real-world system should process training images with the same detection/cropping pipeline and validate on representative camera images",
        D: "Webcam crops must be kept at their original variable sizes (`100×80`, `120×95`, `90×75`) so SVM can learn distance from the camera"
      },
      answer: "C",
      hintAr: {
        questionExplain: "السؤال بيسأل عن التحذير العملي المهم جداً في `Slide 63` و `Slide 67`: لما ندرّب النموذج على صور `ORL` الجاهزة المقصوصة مسبقاً ونجي نشغّله على وجوه مقصوصة بـ `Haar Cascade` من كاميرا ويب حقيقية، إيه المشكلة اللي لازم ناخد بالنا منها؟",
        conceptClue: "قارن بين بيئة وطريقة قص صور `ORL` وبين صور `Webcam` مقصوصة بـ `Haar Cascade`؛ هل التوزيع البيكسلي وطريقة الإطار والإضاءة واحدة بينهم (`Domain shift`)؟",
        watchOut: "خد بالك من ترتيب معاملات `cv2.resize` في `OpenCV`: بتستقبل `(width, height)` فبتنتج مصفوفة `NumPy` مطابقة لـ `(112, 92)`؛ المشكلة الحقيقية هي اختلاف توزيع صور الكاميرا نفسها عن `ORL`!"
      },
      whyEn: "Slides 63 and 67 explicitly warn that Haar Cascade crops from a webcam may differ significantly from pre-cropped ORL images; a real-world system should train and validate using representative camera images processed with the exact same face-detection, cropping, and normalization pipeline.",
      explanationAr: {
        questionExplain: "السؤال بيختبر فهمك لتجهيز الوجوه المكتشفة في `Slides 63–67` وللملاحظة العملية الجوهرية حول اختلاف التوزيع (`Domain mismatch`) بين `ORL` وكاميرا الويب.",
        summary: "الاختيار الصحيح هو (C): الوجوه المقصوصة بـ `Haar Cascade` من الكاميرا تختلف كثيراً في الإطار والإضاءة وتوزيع البكسلات عن صور `ORL` المقصوصة مسبقاً، لذلك لا يُفترض نجاح نموذج مدرَّب على `ORL` وحده على الكاميرا دون بيانات كاميرا تمثيلية وتوحيد خطوات الاكتشاف والقص والمعالجة.",
        details: [
          "سبب توحيد الحجم (`Slides 65–66`): الوجوه المقصوصة تختلف أحجامها (`100×80`، `120×95`، `90×75`)، وتغيير حجمها بـ `cv2.resize(face, (92, 112))` يضمن أن كل وجه ينتج نفس عدد الخصائص تماماً (`112 × 92 = 10,304`)، ثم `astype(\"float32\") / 255.0` ثم `flatten()` ثم `pca.transform()`.",
          "ملاحظة برمجية مهمة: في `OpenCV` تستقبل `cv2.resize` البعدين بترتيب `(width, height) = (92, 112)`، فينتج مصفوفة `NumPy` أبعادها `(112, 92)` مطابقة تماماً لصور `ORL`.",
          "التحذير العملي (`Slides 63 & 67`): لنظام حضور موثوق واقعياً، يجب أن تمر صور التدريب أيضاً بنفس مرحلة الاكتشاف والقص والتطبيع المستخدمة مع صور الكاميرا، مع التحقق على صور كاميرا حقيقية."
        ],
        whyOthersWrong: "• الاختيار (A): يتناقض مباشرةً مع تحذير `Slide 63` بأن تغيير الحجم وحده لا يلغي اختلاف توزيع وإطار صور الكاميرا عن `ORL`.\n• الاختيار (B): معلومة مغلوطة عن `cv2.resize` لأنها تأخذ `(width, height)` فتُنتج `112` صفاً و `92` عموداً بشكل سليم.\n• الاختيار (D): المصنّفات تشترط طولاً ثابتاً لمتجه الخصائص (`10,304`) ولا يمكن تمرير أبعاد متغيرة مباشرةً."
      }
    },
    {
      num: 23,
      type: "mcq",
      questionEn: "A supervised classifier trained on 40 registered students receives a new face and outputs `Predicted identity: s12` (`Slide 71`). Which interpretation is completely correct?",
      options: {
        A: "`s12` is the filename of the exact training image that matched, guaranteeing 100% that the person is Student 12",
        B: "`s12` is a class label representing Student 12, meaning the classifier assigned the face to that class — but this does NOT guarantee the person is truly Student 12 because accuracy and unknown-person rejection must be evaluated separately",
        C: "`s12` means the face was classified by K-Means clustering without using any labels",
        D: "`s12` indicates that 12 faces were detected by Haar Cascade in the classroom frame"
      },
      answer: "B",
      hintAr: {
        questionExplain: "في المسألة المحلولة بـ `Slide 71`، المصنّف المُوجَّه طلع النتيجة `Predicted identity: s12` لوجه جديد. السؤال بيسألك: إيه معنى `s12` بالضبط، وهل النتيجة دي بتضمن `100%` إن الشخص هو فعلاً الطالب رقم `12`؟",
        conceptClue: "افتكر الأسئلة التلاتة في `Slide 71`: (1) هل `s12` صورة تدريب ولا `Class label`؟ (2) ماذا يعني التنبؤ؟ (3) هل يضمن إن الشخص فعلاً الطالب `12` لو كان أصلاً زائر غير مسجّل أو المصنّف أخطأ؟",
        watchOut: "اوعى تتسرّع وتفتكر إن مجرد خروج اسم `s12` من المصنّف معناه تأكيد `100%`؛ المصنّف التقليدي ممكن يغلط أو يلبّس شخص غريب أقرب فئة من الـ `40`!"
      },
      whyEn: "Slide 71 states explicitly: (1) s12 is a class label representing a person (not a training image), (2) the prediction assigns the new face to class s12, and (3) this does NOT guarantee the person is truly Student 12 because classification accuracy and unknown-person rejection must be checked separately.",
      explanationAr: {
        questionExplain: "السؤال بيختبر المسألة المفاهيمية في `Slide 71` حول تفسير مخرجات المصنّف المُوجَّه (`Supervised classifier`) وحدود الثقة في تنبؤه.",
        summary: "الاختيار الصحيح هو (B): الرمز `s12` هو تصنيف فئة (`Class label`) يمثّل الطالب رقم `12` وليس صورة تدريب، والتنبؤ به لا يضمن بالضرورة صحة الهوية لأن المصنّف قد يخطئ أو يُجبر شخصاً غير مسجّل على إحدى الفئات الـ `40` ما لم نُقيّم الدقة ونطبّق رفض الغرباء (`Unknown rejection`).",
        details: [
          "سؤال `1` من `Slide 71`: هل `s12` صورة تدريب؟ لا، هي `Class label` (اسم الفئة/المجلد الممثِّل للشخص).",
          "سؤال `2`: ما معنى التنبؤ؟ أن النموذج نسبَ خصائص الوجه الجديد إلى الفئة الممثَّلة بـ `s12`.",
          "سؤال `3`: هل هذا يضمن أنه الطالب `12` فعلاً؟ لا؛ يجب تقييم دقة المصنّف على بيانات اختبار وتطبيق آلية رفض الوجوه غير المسجَّلة (`Threshold / Unknown rejection`) بشكل مستقل."
        ],
        whyOthersWrong: "• الاختيار (A): `s12` ليست اسم ملف صورة تدريب واحدة (ملفات الصور هي `1.pgm..10.pgm`)، ولا يوجد ضمان `100%` لصحة الهوية.\n• الاختيار (C): التنبؤ بهوية مسجَّلة يتم عبر التعلّم المُوجَّه (`Supervised`) لا تجميع `K-Means`.\n• الاختيار (D): `s12` هو رمز الطالب الثاني عشر في `ORL` وليس عدد الوجوه المكتشفة."
      }
    },
    {
      num: 24,
      type: "mcq",
      questionEn: "In `KNeighborsClassifier(n_neighbors=3, metric=\"euclidean\")` trained on `X_train_pca` (`Slides 72–74`), how does K-NN classify a new face, and what is the trade-off when varying `K`?",
      options: {
        A: "It computes Euclidean distances to training faces, picks the `K` nearest neighbors, and predicts their majority class; small `K` is sensitive to noise, large `K` may include less relevant neighbors, and the best `K` must be chosen via validation data (not the test set)",
        B: "It fits a Gaussian normal curve per student; small `K` causes underfitting and large `K` always reaches 100% accuracy on the test set",
        C: "It finds a maximum-margin hyperplane; `K` represents the number of PCA components to keep",
        D: "It computes distances only to the 3 brightest pixels; optimal `K` should always be tuned directly on the final test set"
      },
      answer: "A",
      hintAr: {
        questionExplain: "السؤال بيسألك عن آلية عمل خوارزمية `K-NN` في التعرّف على الوجوه (`Slides 72–74`)، وتأثير اختيار قيمة `K` صغيرة جداً مقابل كبيرة جداً، وكيف نختار أفضل `K`.",
        conceptClue: "افتكر الرسم البياني في `Slide 73` (التصويت بالأغلبية `Majority voting` بين أقرب `K` جيران بالمسافة الإقليدية) وملاحظات `Slide 74` حول الضوضاء (`Noise`) والجيران غير المرتبطين وبيانات التحقق (`Validation data`).",
        watchOut: "فخّان مهمّان: `K-NN` مش بتبني منحنى غاوسي ولا `Hyperplane`، وكمان اوعى تختار أفضل `K` باستخدام الـ `Test set`!"
      },
      whyEn: "Slides 72–74 show K-NN computes Euclidean distances in PCA feature space, selects the K nearest training faces, and takes a majority vote; small K is noise-sensitive, large K includes less relevant neighbors, PCA helps K-NN by reducing redundant dimensions, and K must be selected using validation data rather than the test set.",
      explanationAr: {
        questionExplain: "السؤال بيختبر فهمك الشامل لخوارزمية الجيران الأقرب `K-Nearest Neighbors (K-NN)` في `Slides 72–74`.",
        summary: "الاختيار الصحيح هو (A): تحسب `K-NN` المسافة الإقليدية بين الوجه الجديد ووجوه التدريب وتُصوّت بالأغلبية بين أقرب `K` جيران؛ القيم الصغيرة لـ `K` حساسة للضوضاء، والقيم الكبيرة قد تُدخل جيراناً أقل صلة، ويُختار أفضل `K` عبر بيانات التحقق (`Validation data`) لا مجموعة الاختبار.",
        details: [
          "آلية التصنيف (`Slides 72–73`): تحسب المسافة الإقليدية `d(x, y) = sqrt(sum((x_i - y_i)^2))` وتختار أقرب `K` عيّنات تدريب وتُرجع الفئة صاحبة الأغلبية (`Majority voting` — مثل مثال `Slide 73`: `2 Red vs 3 Blue → Blue Wins`).",
          "تأثير قيمة `K` (`Slide 74`): عند تجربة `k in [1, 3, 5, 7, 9]`، الـ `K` الصغيرة تتأثر بسهولة بالضوضاء والعينات الشاذة، بينما الـ `K` الكبيرة قد تضم وجوهاً لطلاب آخرين أقل صلة.",
          "فائدة `PCA` مع `K-NN` (`Slide 74`): تقليل الأبعاد وإزالة التكرار يُسرّع حساب المسافات ويحسّن جودتها؛ مع ضرورة اختيار `K` على `Validation data` وليس `Test set`."
        ],
        whyOthersWrong: "• الاختيار (B): المنحنى الغاوسي يخص `Gaussian Naive Bayes` لا `K-NN`، و `K` الكبيرة لا تضمن `100%` بل قد تسبب `Underfitting`.\n• الاختيار (C): الـ `Maximum-margin hyperplane` يخص `SVM`، و `K` هو عدد الجيران لا عدد مكوّنات `PCA`.\n• الاختيار (D): المسافة تُحسب على كامل متجه الخصائص (`PCA vector`) وليس `3` بكسلات، وضبط `K` على الـ `Test set` خطأ منهجي."
      }
    },
    {
      num: 25,
      type: "mcq",
      questionEn: "Why is Naive Bayes called \"naive\" in face recognition, why is `GaussianNB` specifically chosen for our ORL/PCA features, and what does `nb.predict_proba(X_test_pca)` return (`Slides 75–79`)?",
      options: {
        A: "It assumes all students have equal face width; `GaussianNB` requires binary 0/1 pixels; `predict_proba` returns bounding-box coordinates",
        B: "It assumes all features are conditionally independent given the class (unrealistic for correlated face pixels, yet a strong fast baseline); `GaussianNB` models continuous numerical features with a Gaussian PDF per class; `predict_proba` returns predicted class probabilities for each test image",
        C: "It assumes features follow a Euclidean hyperplane; `GaussianNB` is unsupervised; `predict_proba` returns the PCA cumulative variance array",
        D: "It ignores Bayes' theorem and uses majority voting; `GaussianNB` only works for 2 classes; `predict_proba` returns the confusion matrix"
      },
      answer: "B",
      hintAr: {
        questionExplain: "السؤال بيغطي تلات نقط أساسية في مصنّف `Naive Bayes` (`Slides 75–79`): ليه اسمه «ساذج / `Naive`»؟ ليه اخترنا `GaussianNB` تحديداً؟ وإيه اللي بترجّعه الدالة `nb.predict_proba(X_test_pca)`؟",
        conceptClue: "افتكر الافتراض التبسيطي الشهير لـ `Naive Bayes` حول استقلال الخصائص بشرط الفئة (`Conditional independence given the class`)، ونوع قيم خصائص الوجوه و `PCA` (أعداد حقيقية مستمرة)، ومعنى كلمة `proba`!",
        watchOut: "اوعى تخلط بين `GaussianNB` للخصائص العددية المستمرة وبين النماذج الثنائية `0/1` أو تفترض إن `GaussianNB` بيشتغل على فئتين بس!"
      },
      whyEn: "Naive Bayes assumes conditional independence of all features given the class (Slide 76). Because pixel intensities and PCA components are continuous numerical values, GaussianNB models each feature per class with a Gaussian PDF P(x|C) = (1/√(2πσ_C²)) exp(−(x−μ_C)²/(2σ_C²)), and predict_proba() outputs the probability distribution across the 40 classes (Slides 75–79).",
      explanationAr: {
        questionExplain: "السؤال بيختبر فهمك الكامل لنظرية `Bayes` وافتراض الاستقلال الشرطي في `Gaussian Naive Bayes` ودالة `predict_proba` (`Slides 75–79`).",
        summary: "الاختيار الصحيح هو (B): يُسمى «ساذجاً» لافتراضه الاستقلال الشرطي للخصائص بشرط الفئة (رغم ارتباط بكسلات الوجه)، ويُستخدم `GaussianNB` لأن خصائص الوجوه و `PCA` عددية مستمرة تُنمذَج بتوزيع طبيعي لكل فئة، وتعيد `predict_proba()` احتمالات انتماء كل صورة اختبار لكل طالب مسجّل.",
        details: [
          "نظرية بايز (`Slide 75`): `P(y|X) = (P(X|y) × P(y)) / P(X)` حيث `P(y|X)` هو الـ `Posterior` و `P(X|y)` هو الـ `Likelihood` و `P(y)` هو الـ `Prior` و `P(X)` ثابت لكل الفئات عند المقارنة.",
          "سبب تسميته `Naive` (`Slide 76`): يفترض أن جميع الخصائص مستقلة شرطياً عند معرفة الهوية (`Conditionally independent given the class`)؛ ورغم أن بكسلات الوجه مترابطة واقعياً، يظل المصنّف سريعاً ومفيداً كخط أساس (`Baseline`).",
          "صيغة `GaussianNB` (`Slides 77–79`): تفترض أن كل خاصية تتبع توزيعاً طبيعياً `P(x|C) = (1 / sqrt(2 * pi * sigma_C^2)) * exp(-(x - mu_C)^2 / (2 * sigma_C^2))`، وتُرجع `nb.predict_proba(X_test_pca)` متجه الاحتمالات عبر الفئات الـ `40`، بينما يُرجع `nb.predict()` الفئة ذات الاحتمال الأعلى."
        ],
        whyOthersWrong: "• الاختيار (A): `GaussianNB` مخصّص للخصائص العددية المستمرة لا الثنائية `0/1`، و `predict_proba` لا يُرجع إحداثيات مربعات.\n• الاختيار (C): `GaussianNB` مصنّف احتمالي مُوجَّه (`Supervised`) لا علاقة له بالـ `Hyperplane` ولا يُرجع التباين التراكمي.\n• الاختيار (D): `Naive Bayes` قائم أساساً على نظرية بايز، ويدعم التصنيف متعدد الفئات (`40` طالباً)، ولا يُرجع مصفوفة الالتباس."
      }
    },
    {
      num: 26,
      type: "mcq",
      questionEn: "In the SVM face classifier `SVC(kernel=\"rbf\", C=10, gamma=\"scale\")` (`Slides 80–82`), what do the hyperplane, support vectors, margin, `kernel=\"rbf\"`, `C`, and `gamma=\"scale\"` represent?",
      options: {
        A: "SVM maximizes the margin between the separating hyperplane and the closest training samples (support vectors); `kernel=\"rbf\"` enables flexible nonlinear boundaries because face features may not be linearly separable; `C` controls the error penalty (small `C` = stronger regularization, large `C` = stricter penalty / overfitting risk); `gamma=\"scale\"` automatically sets gamma from feature count and variance",
        B: "SVM minimizes the margin so support vectors are farthest from the boundary; `kernel=\"rbf\"` forces a straight line in 2D; large `C` gives stronger regularization and allows more training errors",
        C: "Support vectors are all misclassified test images; `kernel=\"rbf\"` computes pixel averages; `gamma=\"scale\"` replaces PCA dimensionality reduction",
        D: "`C=10` means the model uses 10 nearest neighbors; `gamma=\"scale\"` normalizes pixel values by 255; `kernel=\"rbf\"` converts the task into unsupervised clustering"
      },
      answer: "A",
      hintAr: {
        questionExplain: "السؤال بيختبر كل مفاهيم ومعاملات `Support Vector Machine (SVM)` في المشروع (`Slides 80–82`): الـ `Hyperplane` والـ `Support vectors` والـ `Margin`، وليه اخترنا `kernel=\"rbf\"`، وإيه تأثير `C` و `gamma=\"scale\"`.",
        conceptClue: "افتكر هدف `SVM` الأساسي (تعظيم الهامش `Maximum margin`)، والفرق بين `Linear SVM` و `Nonlinear SVM` في `Slide 81`، وتأثير `C` الصغيرة مقابل `C` الكبيرة في `Slide 82`.",
        watchOut: "انتبه لاتجاه المفاهيم في `SVM`: هل هي بتعظّم (`maximize`) الـ `Margin` ولا بتقلّله؟ وهل `C` الكبيرة بتشدّد العقوبة على أخطاء التدريب ولا بتسمح بأخطاء أكتر؟"
      },
      whyEn: "Slides 80–82 define SVM as finding the maximum-margin hyperplane anchored by the closest training samples (support vectors), using kernel=\"rbf\" for nonlinearly separable face features, C to trade off training-error penalty vs regularization (small C = stronger regularization, large C = stronger error penalty / overfitting risk), and gamma=\"scale\" to auto-compute gamma from feature variance and count.",
      explanationAr: {
        questionExplain: "السؤال بيختبر فهمك المتكامل لمفاهيم ومعاملات مصنّف `SVM` المستخدم في المشروع (`Slides 80–82`).",
        summary: "الاختيار الصحيح هو (A): تبحث `SVM` عن `Hyperplane` بأقصى هامش `Margin` عن أقرب عينات التدريب (`Support vectors`)، ويوفّر `kernel=\"rbf\"` حدود قرار غير خطية مرنة، ويضبط `C` عقوبة أخطاء التدريب (الصغير يعطي تنظيماً أقوى والكبير يشدّد العقوبة وقد يسبّب `Overfitting`)، ويضبط `gamma=\"scale\"` قيمة `gamma` تلقائياً حسب عدد الخصائص وتباينها.",
        details: [
          "المفاهيم الثلاثة (`Slide 80`): `Hyperplane` هو حدّ القرار الفاصل بين الفئات، `Support vectors` هي عينات التدريب الأقرب لحد القرار، و `Margin` هو المسافة بين حد القرار وأقرب العينات وتسعى `SVM` لتعظيمه.",
          "لماذا `kernel=\"rbf\"` (`Slide 81`)؟ لأن `Linear SVM` يستخدم حداً مستقيماً فقط، بينما العلاقة بين خصائص الوجوه وهويات الطلاب قد لا تكون قابلة للفصل الخطي، لذا يتيح `RBF` حدود قرار لا خطية مرنة.",
          "ضبط `C` و `gamma` (`Slide 82`): قيمة `C` الصغيرة تسمح بمزيد من أخطاء التدريب وتعطي `Regularization` أقوى، وقيمة `C` الكبيرة تعاقب أخطاء التدريب بشدة وقد تؤدي إلى `Overfitting`؛ بينما `gamma=\"scale\"` تحسب `gamma` تلقائياً من تباين الخصائص وعددها."
        ],
        whyOthersWrong: "• الاختيار (B): عكسَ كل شيء: `SVM` تعظّم الهامش لا تقلّله، والـ `Support vectors` هي الأقرب لا الأبعد، و `RBF` لا خطي لا خطي، و `C` الكبيرة تضعف التنظيم.\n• الاختيار (C): الـ `Support vectors` هي عينات تدريب حاسمة وليست صور اختبار خاطئة، و `gamma=\"scale\"` لا تحل محل `PCA`.\n• الاختيار (D): خلطَ `C` بعدد الجيران في `K-NN`، و `gamma` بالتطبيع، و `SVM` بالتجميع غير المُوجَّه."
      }
    },
    {
      num: 27,
      type: "mcq",
      questionEn: "According to the lecture's classifier comparison table (`Slide 83`), which option correctly summarizes the learning approach, training/prediction speeds, main advantage, and main limitation of K-NN, Naive Bayes, and SVM?",
      options: {
        A: "K-NN: probabilistic & very slow training; Naive Bayes: maximum-margin & slow prediction; SVM: instance-based & fastest training",
        B: "K-NN: fastest prediction & immune to K; Naive Bayes: effective because face pixels are completely independent; SVM: requires zero parameter tuning",
        C: "All three algorithms have identical training speed, identical prediction speed, and identical performance across every face dataset",
        D: "K-NN: instance-based, very fast training, can be slow at prediction, simple/intuitive, sensitive to distance & K; Naive Bayes: probabilistic, very fast training & fast prediction, computationally efficient, independence assumption; SVM: maximum-margin, usually slower training & usually fast prediction, effective with high-dimensional features, parameter selection is important"
      },
      answer: "D",
      hintAr: {
        questionExplain: "السؤال بيختبر جدول المقارنة الكامل في `Slide 83` بين الخوارزميات الثلاث (`K-NN` و `Naive Bayes` و `SVM`) من حيث أسلوب التعلّم وسرعة التدريب والتنبؤ وأهم ميزة وأهم قيد.",
        conceptClue: "افتكر إن `K-NN` بيتخزّن بسرعة في التدريب (`Lazy / Instance-based`) لكنه بيحسب مسافات كتير وقت التنبؤ فممكن يبقى بطيء، وإن `Naive Bayes` احتمالي وسريع في الاتنين لكن قيده افتراض الاستقلال، وإن `SVM` بتاع الـ `Maximum-margin` وبطيء نسبياً في التدريب لكنه ممتاز مع الأبعاد العالية ومحتاج ضبط معاملات.",
        watchOut: "راجع مقارنة «سرعة التدريب» ضد «سرعة التنبؤ» بين `K-NN` و `SVM`؛ دي أكتر نقطة الطلبة بتلخبط فيها!"
      },
      whyEn: "Slide 83's table directly states: K-NN (instance-based, very fast train, can be slow predict, simple/intuitive, sensitive to distance & K); Naive Bayes (probabilistic, very fast train, fast predict, computationally efficient, independence assumption); SVM (maximum-margin, usually slower train, usually fast predict, effective with high-dimensional features, parameter selection is important).",
      explanationAr: {
        questionExplain: "السؤال بيختبر استيعابك الدقيق لجدول المقارنة المركزي في `Slide 83` بين `K-NN` و `Naive Bayes` و `SVM`.",
        summary: "الاختيار الصحيح هو (D): يعكس بدقة جميع صفوف جدول `Slide 83` لكل من `K-NN` (قائم على العينات) و `Naive Bayes` (احتمالي) و `SVM` (تعظيم الهامش).",
        details: [
          "`K-NN`: أسلوب `Instance-based`، التدريب سريع جداً (`Very fast`)، التنبؤ قد يكون بطيئاً (`Can be slow`)، الميزة: بسيط وبديهي، العيب: حساس لمقياس المسافة وقيمة `K`.",
          "`Naive Bayes`: أسلوب `Probabilistic`، التدريب سريع جداً والتنبؤ سريع (`Fast`)، الميزة: كفاءة حسابية عالية، العيب: افتراض استقلال الخصائص (`Independence assumption`).",
          "`SVM`: أسلوب `Maximum-margin`، التدريب عادةً أبطأ (`Usually slower`)، التنبؤ عادةً سريع (`Usually fast`)، الميزة: فعّال جداً مع الخصائص عالية الأبعاد، العيب: اختيار المعاملات (`C, gamma, kernel`) مهم جداً."
        ],
        whyOthersWrong: "• الاختيار (A): خلط بين أساليب التعلّم وسرعات التدريب والتنبؤ للخوارزميات الثلاث بشكل معكوس تماماً.\n• الاختيار (B): عكس عيوب كل خوارزمية (فـ `K-NN` بطيء في التنبؤ وحساس لـ `K`، والبكسلات مترابطة، و `SVM` يحتاج ضبط معاملات).\n• الاختيار (C): يتنافى مع `Slide 83` و `Slide 85`، إذ تختلف السرعات والخصائص ولا يوجد مصنّف واحد أفضل دائماً في كل الحالات."
      }
    },
    {
      num: 28,
      type: "mcq",
      questionEn: "To compare K-NN, Naive Bayes, and SVM fairly (`Slides 83–85`), we follow strict experimental rules and compute Accuracy, Macro Precision, Macro Recall, and Macro F1-score (`average=\"macro\", zero_division=0`). If SVM reaches `95%` overall accuracy yet performs poorly on several students, what should we do?",
      options: {
        A: "Automatically deploy SVM because overall accuracy above 90% is the only valid criterion",
        B: "Tune SVM's `C` and `gamma` directly on the test set until those students reach 100%",
        C: "Do NOT automatically select it on overall accuracy alone — inspect per-class performance, Macro F1-score (which gives every student equal importance), and the confusion matrix, while keeping the same split, fitted PCA, preprocessing, and validation-based tuning across all models",
        D: "Train each classifier on a different random split and a different PCA model so every classifier gets its own best test set"
      },
      answer: "C",
      hintAr: {
        questionExplain: "السؤال بيختبر قواعد المقارنة العادلة الخمس في `Slide 83` ومقاييس التقييم في `Slides 84–85`: لو `SVM` جاب `95%` دقة كلية لكنه ضعيف مع طلاب معينين، نعمل إيه وإيه المقياس اللي بيدي كل طالب وزن متساوي؟",
        conceptClue: "افتكر سؤال `Slide 85` بالضبط: «لو `SVM` حقّق `95%` دقة لكنه ضعيف على بعض الطلاب، هل نختاره تلقائياً؟» وإيه فايدة `Macro F1-score` ومصفوفة الالتباس (`Confusion matrix`)؟",
        watchOut: "احذر من خطأين منهجيين: ضبط المعاملات مباشرةً على الـ `Test set` بيفسد حيادية التقييم، وتغيير التقسيم أو نموذج `PCA` بين المصنّفات بيبوظ المقارنة العادلة!"
      },
      whyEn: "Slides 83–85 establish 5 fair-comparison rules (same split, same fitted PCA, same training features, same test set, multiple metrics + validation/CV tuning without touching the test set) and state that even at 95% accuracy we must inspect per-class performance, Macro F1-score (equal weight per student), and the confusion matrix.",
      explanationAr: {
        questionExplain: "السؤال بيختبر المنهجية العلمية للمقارنة العادلة بين المصنّفات وفهم مقاييس التقييم في `Slides 83–85`.",
        summary: "الاختيار الصحيح هو (C): لا نختار `SVM` تلقائياً بناءً على `95%` دقة كلية فقط إذا كان أداؤه ضعيفاً على بعض الطلاب؛ بل نفحص الأداء لكل فئة (`Per-class`) و `Macro F1-score` (الذي يمنح كل طالب نفس الأهمية) ومصفوفة الالتباس، مع الالتزام بقواعد المقارنة العادلة وضبط المعاملات عبر `Validation / Cross-validation` فقط.",
        details: [
          "قواعد المقارنة العادلة الخمس (`Slide 83`): (1) نفس تقسيم التدريب والاختبار، (2) نفس نموذج `PCA` المدرَّب، (3) نفس خصائص التدريب، (4) التقييم على نفس مجموعة الاختبار، (5) مقارنة عدة مقاييس — مع ضبط المعاملات عبر التحقق (`Validation / CV`) لا الاختبار.",
          "المقاييس الأربعة (`Slides 84–85`): `Accuracy` (نسبة الوجوه المتعرّف عليها صحيحاً)، `Precision` (مدى صحة تنبؤات طالب معيّن)، `Recall` (كم من صور الطالب الفعلية تم التعرّف عليها)، و `Macro F1-score` (متوسط `F1` عبر جميع الطلاب بأوزان متساوية باستخدام `average=\"macro\", zero_division=0`).",
          "قاعدة `Slide 85`: لا يوجد مصنّف أفضل عالمياً لكل المسائل؛ القرار يعتمد على النتائج التجريبية وخصائص البيانات ومعايير التقييم المتعددة."
        ],
        whyOthersWrong: "• الاختيار (A): يتعارض مباشرةً مع إجابة `Slide 85` التي تحذّر من الاعتماد على الدقة الكلية وحدها.\n• الاختيار (B): ضبط المعاملات على `Test set` يُفسد حيادية التقييم وممنوع صراحةً في `Slide 83`.\n• الاختيار (D): تغيير التقسيم أو `PCA` بين الخوارزميات يُلغي المقارنة العادلة تماماً."
      }
    },
    {
      num: 29,
      type: "mcq",
      questionEn: "Consider the 3-student confusion matrix from `Slide 86` (Rows = Actual student, Columns = Predicted student): Row A = `[8, 1, 1]`, Row B = `[2, 7, 1]`, Row C = `[0, 2, 8]`. What is the overall accuracy and which student has the most classification errors?",
      options: {
        A: "Accuracy = `23 / 30 = 76.67%`; Student `B` has the most classification errors (`3` misclassified images vs `2` each for A and C)",
        B: "Accuracy = `23 / 30 = 76.67%`; Student `A` has the most classification errors (`4` misclassified images)",
        C: "Accuracy = `7 / 30 = 23.33%`; Student `C` has the most classification errors (`2` misclassified images)",
        D: "Accuracy = `30 / 23 = 130.43%`; all three students have identical error counts"
      },
      answer: "A",
      hintAr: {
        questionExplain: "مسألة مصفوفة الالتباس (`Confusion Matrix`) المحلولة في `Slide 86`: الصفوف تمثّل الطلاب الفعليين (`Actual`) والأعمدة تمثّل التنبؤات (`Predicted`): صف A `[8, 1, 1]`، صف B `[2, 7, 1]`، صف C `[0, 2, 8]`. احسب الدقة الكلية وحدد أي طالب عنده أكبر عدد أخطاء.",
        conceptClue: "القطر الرئيسي (`Diagonal`) يجمع التنبؤات الصحيحة (`8 + 7 + 8`)، والمجموع الكلي هو مجموع كل الخلايا (`10 + 10 + 10`)؛ أما أخطاء كل طالب فهي مجموع القيم اللي خارج القطر في صفّه!",
        watchOut: "تأكّد إنك بتحسب أخطاء كل طالب من صفّه (خارج القطر): صف A فيه `1 + 1 = 2`، صف B فيه `2 + 1 = 3`، صف C فيه `0 + 2 = 2`."
      },
      whyEn: "Diagonal sum (correct predictions) = 8 + 7 + 8 = 23; total test images = 10 + 10 + 10 = 30; Accuracy = (23 / 30) × 100 = 76.67%. Off-diagonal errors per row: A has 2, B has 3 (most errors), and C has 2 (Slide 86).",
      explanationAr: {
        questionExplain: "السؤال بيختبر قراءة وحساب مصفوفة الالتباس `Confusion Matrix` من المسألة المحلولة في `Slide 86` وكود `seaborn.heatmap` في `Slide 87`.",
        summary: "الاختيار الصحيح هو (A): مجموع التنبؤات الصحيحة على القطر الرئيسي هو `23` من أصل `30` صورة اختبار، فالدقة الكلية `23 / 30 × 100 = 76.67%`، والطالب `B` لديه أكبر عدد من الأخطاء (`3` صور خاطئة مقابل صورتين لكل من `A` و `C`).",
        details: [
          "قواعد القراءة (`Slides 86–87`): الصفوف (`Rows`) = الفئة الفعلية (`Actual`)، الأعمدة (`Columns`) = الفئة المتنبأ بها (`Predicted`)، القيم القطرية (`Diagonal`) = التنبؤات الصحيحة، وخارج القطر (`Off-diagonal`) = الأخطاء والالتباس بين الطلاب.",
          "حساب الدقة: الصحيحة = `8 + 7 + 8 = 23`، الإجمالي = `10 + 10 + 10 = 30`، إذن `Accuracy = (23 / 30) × 100 = 76.67%`.",
          "تحليل أخطاء كل صف: الطالب `A` (`8` صح و `1 + 1 = 2` خطأ)، الطالب `B` (`7` صح و `2 + 1 = 3` أخطاء — الأكثر خطأً)، الطالب `C` (`8` صح و `0 + 2 = 2` خطأ).",
          "في `Slide 87`: نرسمها بـ `confusion_matrix(y_test, y_pred)` مع `sns.heatmap(cm, annot=True, fmt=\"d\", cmap=\"Blues\")`؛ القطر القوي يعني دقة عالية، والصف الممتلئ بقيم خارج القطر يكشف طالباً يُخطئ النظام كثيراً في التعرّف عليه."
        ],
        whyOthersWrong: "• الاختيار (B): الدقة صحيحة لكنه أخطأ في عدد أخطاء الطالب `A` (له خطآن فقط لا `4`، بينما `B` له `3` أخطاء).\n• الاختيار (C): حسبَ نسبة الأخطاء (`7 / 30 = 23.33%`) بدلاً من الدقة، وأخطأ في تحديد الطالب الأكثر خطأً.\n• الاختيار (D): قلبَ البسط والمقام فنتج رقم مستحيل فوق `100%`، وتجاهل تفوّق أخطاء `B`."
      }
    },
    {
      num: 30,
      type: "mcq",
      questionEn: "Why is a conventional 40-class SVM classifier alone unsafe for a student attendance system, and how does the distance-based rejection rule in PCA feature space (`Slide 88`) resolve this?",
      options: {
        A: "A standard SVM refuses to output predictions for any test face; distance-based rejection forces every face to match the farthest student (`d_max`)",
        B: "A standard SVM always assigns unregistered visitors to an automatic class #41; distance-based rejection deletes class #41",
        C: "A standard SVM cannot run on PCA vectors; distance-based rejection replaces PCA with raw RGB pixel sums",
        D: "A standard 40-class SVM forces even an unregistered person into one of the 40 known student classes; distance-based rejection computes the minimum Euclidean distance `d_min` to known training samples in PCA space and predicts `Known identity` only if `d_min ≤ T`, otherwise rejecting it as `Unknown` (`d_min > T`)"
      },
      answer: "D",
      hintAr: {
        questionExplain: "في `Slide 88`، إيه المشكلة الخطيرة لما نعتمد على مصنّف `SVM` تقليدي مدرّب على `40` طالب لوحده، وإزاي قاعدة الرفض المبنية على المسافة في فضاء `PCA` بتحل المشكلة دي؟",
        conceptClue: "فكّر: لو شخص غريب (مش من الـ `40` طالب) وقف قدام الكاميرا، الـ `SVM` العادي هيقول عنه إيه؟ وإزاي بنستخدم المسافة الإقليدية `d_min` لأقرب عيّنة تدريب مقارنة بعتبة `T` عشان نقبله أو نرفضه كـ `Unknown`؟",
        watchOut: "راجع اتجاه علامة المقارنة كويس جداً! الشخص المعروف قريب من صور التدريب (`d_min ≤ T`)، والشخص الغريب بعيد عنها (`d_min > T`)."
      },
      whyEn: "Slide 88 explains that a conventional 40-class classifier assigns even an unregistered face to one of the 40 known classes. Distance-based rejection computes Euclidean distance d(x, x_i) = √(Σ (x_j − x_ij)²) in PCA space and accepts the identity iff d_min ≤ T, else rejects as Unknown when d_min > T.",
      explanationAr: {
        questionExplain: "السؤال بيختبر مشكلة النظام المفتوح (`Open-set problem`) وقاعدة رفض الوجوه المجهولة المبنية على المسافة في `Slide 88`.",
        summary: "الاختيار الصحيح هو (D): المصنّف التقليدي ذو الـ `40` فئة يُجبر حتى الشخص غير المسجّل على الانتماء لأحد الطلاب الـ `40`، وقاعدة الرفض بالمسافة تحسب أقل مسافة إقليدية `d_min` في فضاء `PCA` فتقبل الهوية فقط عند `d_min ≤ T` وترفض الوجه كـ `Unknown` عند `d_min > T`.",
        details: [
          "المشكلة الخطيرة (`Slide 7` و `Slide 88`): إذا التقطت الكاميرا وجهاً لزائر أو طالب غير مسجّل، سيصنّفه `SVM` تلقائياً ضمن أقرب فئة من الـ `40` طالباً مما يسبّب تسجيل حضور خاطئ لطالب غائب!",
          "قانون المسافة الإقليدية في فضاء `PCA` (`Slide 88`): `d(x, x_i) = sqrt(sum_{j=1}^n (x_j - x_{ij})^2)`، ونأخذ أصغر مسافة `d_min` بين الوجه الجديد وجميع عينات التدريب المعروفة.",
          "قاعدة القرار (`Slide 88`): إذا كانت `d_min <= T` ← `Known identity` (هوية مقبولة تُسجَّل حضور)، وإذا كانت `d_min > T` ← `Unknown` (مرفوض ولا يُسجَّل حضور)."
        ],
        whyOthersWrong: "• الاختيار (A): المصنّف لا يرفض التنبؤ بل على العكس يجبر كل وجه على فئة معروفة، والقاعدة تستخدم أقصر مسافة `d_min` لا أبعد مسافة.\n• الاختيار (B): المصنّف التقليدي المدرَّب على `40` فئة لا يملك فئة `41` تلقائية للغرباء.\n• الاختيار (C): `SVM` يعمل ممتازاً على متجهات `PCA`، والرفض بالمسافة يُحسب داخل فضاء `PCA` نفسه."
      }
    },
    {
      num: 31,
      type: "mcq",
      questionEn: "In distance-based unknown face rejection (`Known if d_min ≤ T`, `Unknown if d_min > T`), what is the practical trade-off when choosing the rejection threshold `T` too small versus too large?",
      options: {
        A: "Too small `T` causes unregistered intruders to be accepted; too large `T` causes registered students to be rejected",
        B: "Threshold `T` has no effect on classification decisions because SVM overrides `T`",
        C: "Too small (strict) `T` causes genuine registered students with slight pose/lighting/expression variations to be falsely rejected as `Unknown`; too large (loose) `T` causes unregistered people to be falsely accepted as registered students",
        D: "Both too small `T` and too large `T` eliminate all false rejections and all false acceptances simultaneously"
      },
      answer: "C",
      hintAr: {
        questionExplain: "السؤال بيختبر فهمك للمقايضة العملية (`Trade-off`) عند ضبط قيمة عتبة الرفض `T` في قاعدة `d_min ≤ T` (`Known`) مقابل `d_min > T` (`Unknown`): إيه اللي هيحصل لو صغّرنا `T` زيادة عن اللزوم أو كبّرناها زيادة عن اللزوم؟",
        conceptClue: "جرّب الحالتين الحدّيتين: لو `T` صغيرة جداً (مثلاً قريبة من `0`)، هل حتى الطالب المسجّل لما يبتسم أو الإضاءة تتغيّر شوية هيكون `d_min` بتاعته أقل من `T`؟ ولو `T` ضخمة جداً، هل الغريب هيعدّي ويدخل ضمن المعروفين؟",
        watchOut: "متعكسش تأثير القيم الصغيرة والكبيرة لـ `T`! افتكر إن شرط القبول هو `d_min ≤ T`: كل ما `T` صغرت بقى القبول أصعب، وكل ما `T` كبرت بقى القبول أسهل."
      },
      whyEn: "With acceptance rule d_min ≤ T, a very small T rejects even genuine registered students whose appearance varies slightly (false rejections), whereas a very large T accepts distant unregistered faces as registered students (false acceptances).",
      explanationAr: {
        questionExplain: "السؤال بيقيس فهمك التطبيقي لحساسية عتبة القرار `T` في نظام الحضور الذكي (`Slide 88`).",
        summary: "الاختيار الصحيح هو (C): اختيار `T` صغيرة جداً (متشدّدة) يرفض طلاباً مسجّلين فعلاً كـ `Unknown` بمجرد تغيّر بسيط في الإضاءة أو زاوية الوجه (`False rejections`)، بينما اختيار `T` كبيرة جداً (متساهلة) يسمح لغير المسجّلين بأن يُقبلوا خطأً كطلاب مسجّلين (`False acceptances`).",
        details: [
          "حالة `T` صغيرة جداً: شرط القبول `d_min <= T` يصبح صارماً للغاية؛ فأي اختلاف طبيعي في تعبير الوجه أو الإضاءة أو النظارات يرفع `d_min` فوق `T` فيُرفَض الطالب المسجّل ظلماً ويُحرم من تسجيل حضوره.",
          "حالة `T` كبيرة جداً: يصبح شرط `d_min <= T` سهلاً جداً حتى لوجه غريب بعيد نسبياً في فضاء `PCA`، فيُسجَّل الغريب خطأً باسم أقرب طالب مسجّل.",
          "الخلاصة العملية: تُضبَط قيمة `T` تجريبياً على بيانات تحقق (`Validation`) تضم وجوهاً مسجّلة وأخرى غير مسجّلة لتحقيق أفضل توازن بين الرفض الكاذب والقبول الكاذب."
        ],
        whyOthersWrong: "• الاختيار (A): عكسَ النتيجتين تماماً.\n• الاختيار (B): مرحلة قرار التعرّف (`Stage 6: Threshold`) تأتي بعد التصنيف وتتحكّم فعلياً في قبول أو رفض النتيجة.\n• الاختيار (D): يستحيل التخلص من الخطأين معاً بالقيم المتطرفة؛ هناك دائماً مقايضة (`Trade-off`) بينهما."
      }
    },
    {
      num: 32,
      type: "mcq",
      questionEn: "In the final project slides (`Slides 6, 10, 12, 89–91`), what does `fetch_lfw_people(min_faces_per_person=20, resize=0.4)` provide, and what MUST the final Attendance Management stage (`Stage 7`) record and enforce?",
      options: {
        A: "`fetch_lfw_people` downloads the 40-person ORL dataset in PGM format; Stage 7 records all detected faces including `Unknown` faces multiple times per session",
        B: "`fetch_lfw_people` loads Scikit-learn's alternative LFW face dataset filtering for identities with at least 20 images resized by factor `0.4` (`X_lfw = lfw.data`, `y_lfw = lfw.target`); Stage 7 logs recognized students' ID, date, and time to a CSV file via Pandas while excluding `Unknown` faces and preventing duplicate attendance records",
        C: "`fetch_lfw_people` trains a Haar Cascade XML detector from scratch; Stage 7 saves raw 10,304-pixel vectors into a JPEG archive",
        D: "`fetch_lfw_people` generates 20 synthetic faces via K-Means; Stage 7 only prints the total number of faces without saving any CSV report"
      },
      answer: "B",
      hintAr: {
        questionExplain: "السؤال بيربط بين آخر سلايدات المشروع (`Slides 89–91`) ومرحلة إدارة الحضور النهائية (`Slides 6, 10, 12`): إيه هي دالة `fetch_lfw_people` ومعاملاتها، وإيه متطلبات المرحلة السابعة لتسجيل الحضور؟",
        conceptClue: "راجع `Slide 90` لقاعدة البيانات البديلة الجاهزة داخل `sklearn.datasets` (`LFW`)، وراجع `Slide 6` و `Slide 10` و `Slide 12` للي لازم يتخزن في ملف `CSV` وإيه اللي لازم نمنعه (`Unknown` والتكرار).",
        watchOut: "اتأكد إن `fetch_lfw_people` قاعدة بيانات بديلة عن `ORL` مش هي `ORL` نفسها! وكمان المرحلة السابعة لازم تمنع التكرار وترفض تسجيل الـ `Unknown`."
      },
      whyEn: "Slide 90 introduces `sklearn.datasets.fetch_lfw_people(min_faces_per_person=20, resize=0.4)` as an alternative face dataset (X_lfw = lfw.data, y_lfw = lfw.target, len(lfw.target_names) identities). Slides 6, 10, and 12 specify that Stage 7 saves Student ID + Date + Time into a CSV file via Pandas, excludes Unknown faces, and prevents duplicate attendance records.",
      explanationAr: {
        questionExplain: "السؤال بيختبر تفاصيل المشروع الكامل في `Slides 89–91` مع متطلبات المرحلة السابعة لإدارة الحضور (`Slides 6, 10, 12`).",
        summary: "الاختيار الصحيح هو (B): الدالة `fetch_lfw_people(min_faces_per_person=20, resize=0.4)` توفّر قاعدة بيانات الوجوه البديلة `LFW` من `Scikit-learn` للأشخاص ذوي `20` صورة فأكثر بعد تصغير الصور بمعامل `0.4`، بينما تحفظ المرحلة السابعة عبر `Pandas` في ملف `CSV` رقم الطالب والتاريخ والوقت مع استبعاد الوجوه المجهولة `Unknown` ومنع التكرار.",
        details: [
          "قاعدة البيانات البديلة (`Slide 90`): `from sklearn.datasets import fetch_lfw_people` بـ `min_faces_per_person=20` و `resize=0.4`، حيث `X_lfw = lfw.data` و `y_lfw = lfw.target` وعدد الهويات `len(lfw.target_names)`.",
          "المسار الكامل للتشغيل (`Slides 89 & 91`): تحميل وتسطيح `ORL` إلى `(400, 10304)` ← تقسيم طبقي `80/20` (`stratify=y`) ← تطبيع بالقسمة على `255.0` ← `PCA(n_components=100)` (`fit_transform` للتدريب و `transform` للاختبار) ← تدريب `SVC(kernel=\"rbf\", C=10, gamma=\"scale\")` وتقييم الدقة.",
          "متطلبات مرحلة الحضور (`Slides 6, 10, 12`): حفظ `Student ID` + `Date` + `Time` في تقرير `CSV` بواسطة `Pandas`، وعدم تسجيل الوجوه المصنّفة `Unknown`، ومنع تسجيل نفس الطالب مرتين (`Prevent duplicate attendance records`)."
        ],
        whyOthersWrong: "• الاختيار (A): `fetch_lfw_people` تُحمّل قاعدة `LFW` لا `ORL`، وتسجيل `Unknown` أو السماح بالتكرار يخالف متطلبات `Slide 6`.\n• الاختيار (C): `fetch_lfw_people` تجلب بيانات وجوه لا تدرّب `Haar Cascade`، وتقرير الحضور يُحفظ كملف `CSV` لا `JPEG`.\n• الاختيار (D): لا علاقة لـ `LFW` بتوليد وجوه اصطناعية بـ `K-Means`، والمرحلة السابعة تنشئ ملف `CSV` فعلياً."
      }
    },
    {
      num: 33,
      type: "tf",
      questionEn: "True or False: If Haar Cascade detects 4 faces in a classroom photograph containing 5 students, this confirms that 4 students have been successfully recognized and marked present.",
      options: { T: "True (صح)", F: "False (غلط)" },
      answer: "F",
      hintAr: {
        questionExplain: "العبارة بتقول إن لو كاشف `Haar Cascade` اكتشف `4` وجوه في صورة فيها `5` طلاب، فده معناه تلقائياً إن `4` طلاب تم التعرّف عليهم وتسجيل حضورهم.",
        conceptClue: "افتكر المسألة المحلولة في `Slide 58` والقاعدة الذهبية في `Slide 5`: هل «اكتشاف وجود وجه» (`Detection`) معناه «معرفة هوية صاحبه» (`Recognition`)؟",
        watchOut: "ده اختبار مباشر للخلط بين مرحلتين منفصلتين تماماً في خط الأنابيب!"
      },
      whyEn: "False. Slide 58 explicitly answers 'No': detecting 4 faces only locates 4 bounding boxes; identifying who those people are (and checking if they are registered or Unknown) is a separate classification problem.",
      explanationAr: {
        questionExplain: "العبارة تختبر الفهم الجوهري للفرق بين الاكتشاف `Face Detection` والتعرّف `Face Recognition` كما في المسألة المحلولة بـ `Slide 58`.",
        summary: "العبارة خاطئة (False — غلط): اكتشاف `4` وجوه بواسطة `Haar Cascade` يعني فقط تحديد `4` مستطيلات لوجوه في الصورة، ولا يعني أبداً التعرّف على هوية `4` طلاب أو تسجيل حضورهم.",
        details: [
          "في المسألة المحلولة (`Slide 58`): عدد الوجوه المكتشفة = `4`، والإجابة الصريحة على سؤال «هل يعني ذلك التعرّف على `4` طلاب؟» هي `No`.",
          "بعد الاكتشاف لا بد من قص الوجوه ومعالجتها وتطبيق `PCA` ثم المصنّف ثم عتبة رفض الغرباء؛ فقد يكون أحد الوجوه الـ `4` لشخص `Unknown` لا يُسجَّل حضوره.",
          "أما الوجه الخامس الذي فشل الكاشف في رصده، فقد يغيب بسبب التفات الوجه جانبياً (`Turned sideways`) أو ضعف الإضاءة (`Poor lighting`) أو تغطية جزئية (`Partially covered`) أو صغر حجمه."
        ],
        whyOthersWrong: "الاختيار (True — صح) خاطئ لأن `Haar Cascade` يقوم بتحديد مواقع الوجوه فقط ولا يمتلك أي قدرة على تحديد هويات الطلاب المسجّلين."
      }
    },
    {
      num: 34,
      type: "tf",
      questionEn: "True or False: Because the Intelligent Student Attendance System works as a sequential pipeline where each stage's output feeds the next, an error in face detection or preprocessing can degrade the final face recognition result.",
      options: { T: "True (صح)", F: "False (غلط)" },
      answer: "T",
      hintAr: {
        questionExplain: "العبارة بتقول إن نظام الحضور الذكي شغّال كـ `Pipeline` متسلسل (مخرج كل مرحلة هو مدخل اللي بعدها)، وبالتالي أي خطأ في `Face Detection` أو `Preprocessing` ممكن يأثر بالسلب على نتيجة التعرّف النهائية.",
        conceptClue: "تخيّل لو الكاشف قص نص الوش بس أو المعالجة المسبقة نسيت التطبيع أو غيّرت المقاس غلط؛ هل مصنّف الـ `SVM` في الآخر هيقدر يتعرّف على الطالب بدقة؟",
        watchOut: "راجع الملاحظتين أسفل جدول المراحل السبع في `Slide 10`!"
      },
      whyEn: "True. Slide 10 explicitly states: 'The system is a pipeline: the output of one stage becomes the input of the next stage. An error in face detection or preprocessing may affect the final recognition result.'",
      explanationAr: {
        questionExplain: "العبارة تختبر فهمك لطبيعة خط الأنابيب المتسلسل (`Pipeline architecture`) وتراكم الأخطاء بين المراحل في `Slide 10`.",
        summary: "العبارة صحيحة (True — صح): يعمل النظام كخط أنابيب متسلسل حيث يصبح مخرج كل مرحلة مدخلاً للمرحلة التالية، ولذلك فإن أي خطأ في اكتشاف الوجه أو المعالجة المسبقة يمتد أثره ويؤثر على دقة التعرّف النهائية.",
        details: [
          "تنص `Slide 10` حرفياً على أن مخرج كل مرحلة هو مدخل المرحلة التالية (`Output of one stage becomes the input of the next stage`).",
          "إذا أخطأ `Haar Cascade` في حدود المستطيل `ROI` (أدخل خلفية كثيرة أو اقتطع جزءاً من الوجه)، أو اختلّ التطبيع (`Normalization`) أو المقاس، ستتغير قيم متجه الخصائص و `PCA` فيفشل المصنّف.",
          "لذلك يؤكّد `Slide 67` على توحيد المعالجة والاكتشاف والقص والتطبيع بين التدريب والاختبار بدقة تامة."
        ],
        whyOthersWrong: "الاختيار (False — غلط) خاطئ لأن مراحل النظام مترابطة تسلسلياً وليست معزولة، وبالتالي لا يمكن للمصنّف تعويض قصّ فاسد أو تطبيع خاطئ."
      }
    },
    {
      num: 35,
      type: "tf",
      questionEn: "True or False: Loading all 400 ORL face images (each of width 92 pixels and height 112 pixels) into a NumPy array `X` produces `X.shape == (400, 92, 112)`, where 92 is the number of rows and 112 is the number of columns.",
      options: { T: "True (صح)", F: "False (غلط)" },
      answer: "F",
      hintAr: {
        questionExplain: "العبارة بتدّعي إن تحميل صور `ORL` الـ `400` في مصفوفة `NumPy` اسمها `X` هينتج `X.shape == (400, 92, 112)` بحيث `92` صف و `112` عمود.",
        conceptClue: "افتكر الفرق بين كتابة أبعاد الصورة كـ `Width × Height = 92 × 112` وبين ترتيب مصفوفة `NumPy` اللي دايماً بتكون `(عدد الصور، الصفوف/الارتفاع، الأعمدة/العرض)`!",
        watchOut: "فخّ شهير جداً في `Slides 19 & 22` — ركّز في مين الصفوف ومين الأعمدة!"
      },
      whyEn: "False. In NumPy, images follow (N, height, width) = (N, rows, columns), so X.shape is (400, 112, 92) — 112 rows (height) and 92 columns (width) (Slides 19 & 22).",
      explanationAr: {
        questionExplain: "العبارة تختبر دقّتك في ترتيب أبعاد مصفوفة الصور داخل `NumPy` (`Slides 19 & 22`).",
        summary: "العبارة خاطئة (False — غلط): الشكل الفعلي لمصفوفة `ORL` في `NumPy` هو `(400, 112, 92)` وليس `(400, 92, 112)`، لأن `112` هو الارتفاع (عدد الصفوف) و `92` هو العرض (عدد الأعمدة).",
        details: [
          "في مخرجات `Slide 19`: `Images shape: (400, 112, 92)` و `Labels shape: (400,)` و `Number of classes: 40`.",
          "في `Slide 22`: كل صورة `ORL` تتكون من `112 rows` (الارتفاع) و `92 columns` (العرض) بمجموع `112 × 92 = 10,304` بكسل.",
          "ملاحظة للامتحان: في `PIL` و `cv2.resize` نكتب `(width, height) = (92, 112)`، بينما في مصفوفات `NumPy` نرى دائماً `(height, width) = (112, 92)`."
        ],
        whyOthersWrong: "الاختيار (True — صح) خاطئ لأنه عكسَ ترتيب الصفوف والأعمدة في `NumPy` فجعل `92` صفاً و `112` عموداً بدلاً من العكس."
      }
    },
    {
      num: 36,
      type: "tf",
      questionEn: "True or False: In an 8-bit digital grayscale image with intensities from 0 to 255, higher numerical values represent brighter pixels (255 = White) and lower values represent darker pixels (0 = Black, 128 = Medium gray).",
      options: { T: "True (صح)", F: "False (غلط)" },
      answer: "T",
      hintAr: {
        questionExplain: "العبارة بتتأكد من فهمك لمقياس شدة البكسل في الصورة الرمادية الـ `8-bit` من `0` لـ `255` (`Slides 21–22`): هل الأرقام الأكبر تعني سطوعاً أعلى والأقل تعني إظلاماً أكبر؟",
        conceptClue: "راجع جدول الدرجات الخمس في `Slide 21`: `0` أسود، `64` رمادي غامق، `128` رمادي متوسط، `192` رمادي فاتح، و `255` أبيض.",
        watchOut: "تأكّد إن الاتجاه غير معكوس (`0` أسود و `255` أبيض)!"
      },
      whyEn: "True. Slides 21–22 state explicitly: 0 = Black, 64 = Dark gray, 128 = Medium gray, 192 = Light gray, 255 = White; higher pixel values mean brighter pixels and lower values mean darker pixels.",
      explanationAr: {
        questionExplain: "العبارة تختبر المبدأ الأساسي لتمثيل الصور الرقمية الرمادية كـ `2D matrix` من قيم الشدة (`Slides 21–22`).",
        summary: "العبارة صحيحة (True — صح): في الصور الرمادية `8-bit` التي تتراوح بين `0` و `255`، تدل القيم الأكبر على بكسلات أكثر سطوعاً (`255 = White`)، والقيم الأصغر على بكسلات أغمق (`0 = Black`) و `128 = Medium gray`.",
        details: [
          "سُلّم الشدّات القياسي (`Slide 21`): `0` = أسود (`Black`)، `64` = رمادي غامق (`Dark gray`)، `128` = رمادي متوسط (`Medium gray`)، `192` = رمادي فاتح (`Light gray`)، `255` = أبيض (`White`).",
          "كل عنصر في المصفوفة ثنائية الأبعاد يمثل بكسل واحداً (`Picture element`) ويُخزَّن في `8 bits` (`2^8 = 256` مستوى شدة من `0` حتى `255`).",
          "هذا الأساس يفسّر لماذا `np.min(I)` يعطينا أغمق بكسل و `np.max(I)` يعطينا أفتح بكسل في `Slide 24`."
        ],
        whyOthersWrong: "الاختيار (False — غلط) خاطئ لأن كل القيم والاتجاه (الأعلى أفتح والأدنى أغمق) مطابقة تماماً لـ `Slides 21–22`."
      }
    },
    {
      num: 37,
      type: "tf",
      questionEn: "True or False: Even though ORL dataset images are already grayscale and uniformly sized at 92 × 112, grayscale conversion and resizing are still included in the preprocessing pipeline to prepare images from other sources such as webcam captures.",
      options: { T: "True (صح)", F: "False (غلط)" },
      answer: "T",
      hintAr: {
        questionExplain: "العبارة بتقول إن رغم إن صور `ORL` جاهزة أصلاً كصور رمادية وبمقاس ثابت `92 × 112`، لكننا بنسيب خطوتي التحويل للرمادي وتغيير الحجم في الـ `Preprocessing pipeline` عشان نتعامل مع الصور اللي جاية من مصادر تانية زي الكاميرا.",
        conceptClue: "افتكر الملاحظة المباشرة في `Slide 29`: ليه كتبنا `.convert(\"L\")` و `.resize((92, 112))` في كود `Slide 28` رغم إن ملف `att_faces/s1/1.pgm` أصلاً رمادي ومقاسه `92 × 112`؟",
        watchOut: "فكّر في صورة الكاميرا الحقيقية: بتيجي ألوان (`BGR/RGB`) والوجوه المقصوصة منها مقاساتها مختلفة (`100×80`، `120×95`)!"
      },
      whyEn: "True. Slide 29 explicitly notes: 'The ORL dataset is already grayscale and has consistent image dimensions. Therefore, grayscale conversion and resizing are mainly included to prepare images from other sources, such as webcam captures.'",
      explanationAr: {
        questionExplain: "العبارة تختبر فهمك لسبب شمول خطوتي `Grayscale` و `Resizing` في دالة المعالجة المسبقة رغم جاهزية صور `ORL` (`Slide 29` و `Slide 65`).",
        summary: "العبارة صحيحة (True — صح): رغم أن صور `ORL` رمادية وموحّدة المقاس بالفعل (`92 × 112`)، فإن إدراج التحويل للرمادي وتغيير الحجم ضروري لتجهيز الصور القادمة من مصادر خارجية ككاميرا الويب وضمان اتساق خط الأنابيب.",
        details: [
          "تنص `Slide 29` صراحةً على أن `Grayscale conversion` و `Resizing` أُدرجتا أساساً لتجهيز الصور من مصادر أخرى مثل لقطات كاميرا الويب (`Webcam captures`).",
          "في `Slide 65`: دالة `preprocess_face(face)` تفحص `if len(face.shape) == 3:` لتحويل الصورة الملونة إلى رمادي، ثم تستدعي `cv2.resize(face, (92, 112))` لتوحيد جميع الوجوه المقصوصة إلى `10,304` خاصية.",
          "وجود نفس دالة المعالجة للجميع يمنع أي تعارض في الأبعاد أو عدد القنوات بين التدريب والتشغيل الفعلي."
        ],
        whyOthersWrong: "الاختيار (False — غلط) خاطئ لأن إزالة هاتين الخطوتين سيتسبب في انهيار النظام بمجرد دخول صورة ملونة أو وجه مقصوص بمقاس مختلف من الكاميرا."
      }
    },
    {
      num: 38,
      type: "tf",
      questionEn: "True or False: Adding 50 new 64 × 64 grayscale face images to a flattened feature matrix of shape `(100, 4096)` changes the matrix shape to `(100, 4146)`.",
      options: { T: "True (صح)", F: "False (غلط)" },
      answer: "F",
      hintAr: {
        questionExplain: "العبارة بتدّعي إن إضافة `50` صورة رمادية جديدة مقاسها `64 × 64` إلى مصفوفة خصائص مسطّحة شكلها `(100, 4096)` هتحوّل شكلها لـ `(100, 4146)`.",
        conceptClue: "اسأل نفسك: أنهي رقم في `(100, 4096)` بيمثّل عدد الصور (`Rows / Samples`) وأنهي رقم بيمثّل عدد البكسلات في كل صورة (`Columns / Features`)؟",
        watchOut: "المسألة دي حرفياً من `Slide 32` — ركّز `50` بتتضاف على الصفوف ولا الأعمدة!"
      },
      whyEn: "False. Adding 50 new images increases the number of rows (samples) from 100 to 150 while keeping the number of feature columns fixed at 64 × 64 = 4,096, yielding shape (150, 4096) (Slide 32).",
      explanationAr: {
        questionExplain: "العبارة تختبر قاعدة تمثيل مصفوفة البيانات `(samples, features)` في المسألة المحلولة بـ `Slide 32`.",
        summary: "العبارة خاطئة (False — غلط): إضافة `50` صورة جديدة تزيد عدد الصفوف (العينات) من `100` إلى `150` بينما يظل عدد الأعمدة (الخصائص لكل صورة) ثابتاً عند `4,096`، فيصبح الشكل `(150, 4096)` لا `(100, 4146)`.",
        details: [
          "في مصفوفة الخصائص المسطّحة (`Slides 31–32`): كل صف يمثّل صورة وجه واحدة (`1 sample`)، وكل عمود يمثّل موضع بكسل واحد (`1 feature`).",
          "بما أن كل صورة جديدة مقاسها `64 × 64 = 4,096` بكسل، فهي تضيف صفّاً جديداً بنفس الطول `4,096`.",
          "إذن إضافة `50` صورة تغيّر الشكل من `(100, 4096)` إلى `(150, 4096)` — كما تنبّه `Slide 32`: «إضافة الصور تزيد عدد الصفوف، لا عدد الخصائص»."
        ],
        whyOthersWrong: "الاختيار (True — صح) خاطئ لأنه أضاف عدد الصور الجديدة (`50`) إلى عدد الأعمدة (`4096 + 50 = 4146`) بدلاً من عدد الصفوف."
      }
    },
    {
      num: 39,
      type: "tf",
      questionEn: "True or False: Principal Component Analysis (PCA) is a supervised dimensionality reduction technique that relies on student identity labels (`y_train`) to separate different students.",
      options: { T: "True (صح)", F: "False (غلط)" },
      answer: "F",
      hintAr: {
        questionExplain: "العبارة بتقول إن `PCA` تقنية تعلّم مُوجَّه (`Supervised`) لتقليل الأبعاد وتعتمد على تسميات هويات الطلاب `y_train` عشان تفصل بينهم.",
        conceptClue: "بُص على سطر الكود في `Slide 46` و `Slide 91`: هل كتبنا `pca.fit_transform(X_train, y_train)` ولا `pca.fit_transform(X_train)` بس؟ وافتكر التنبيه المكتوب في `Slide 36`!",
        watchOut: "راجع بدقة الفرق بين الخوارزميات غير المُوجَّهة (`Unsupervised`) التي تستخدم `X` فقط وبين المصنّفات المُوجَّهة (`Supervised`) التي تحتاج `y`!"
      },
      whyEn: "False. Slide 36 explicitly emphasizes that PCA is an UNSUPERVISED mathematical technique: it does not know which images belong to which person and uses only numerical variance in X_train, never identity labels y_train.",
      explanationAr: {
        questionExplain: "العبارة تختبر حقيقة أساسية حول طبيعة `PCA` في `Slide 36` وكود التطبيق في `Slide 46`.",
        summary: "العبارة خاطئة (False — غلط): تقنية `PCA` هي طريقة رياضية غير مُوجَّهة (`Unsupervised`) لا تستخدم تسميات هويات الطلاب `y_train` إطلاقاً، بل تعتمد فقط على التباين العددي في الصور `X_train`.",
        details: [
          "تنص `Slide 36` بوضوح: `PCA is an unsupervised mathematical technique` و «`PCA` لا تعرف أي صورة تخص أي شخص، فهي تستخدم التباين العددي في الصور لا تسميات الهوية».",
          "في الكود (`Slide 46` و `Slide 91`): نمرّر `X_train` فقط عند التدريب (`pca.fit_transform(X_train)`) بدون `y_train` نهائياً.",
          "المسؤول عن استخدام تسميات الطلاب `y_train` لتعلّم الفصل بين الهويات هو مرحلة التصنيف المُوجَّه اللاحقة (`SVM`, `K-NN`, `Naive Bayes`)."
        ],
        whyOthersWrong: "الاختيار (True — صح) خاطئ لأن `PCA` لا تقرأ `y_train` ولا تهدف مباشرة لتعظيم الفصل بين الفئات، بل لتعظيم التباين الكلي للبيانات."
      }
    },
    {
      num: 40,
      type: "tf",
      questionEn: "True or False: Reducing the ORL dataset from 10,304 pixel features to 100 PCA components guarantees higher classification accuracy and automatically preserves 99.03% of the original variance.",
      options: { T: "True (صح)", F: "False (غلط)" },
      answer: "F",
      hintAr: {
        questionExplain: "العبارة بتدّعي حاجتين عن تقليل `10,304` بكسل إلى `100` مكوّن `PCA`: (1) إنه يضمن دقة تصنيف أعلى، و (2) إنه يحفظ `99.03%` من التباين الأصلي تلقائياً.",
        conceptClue: "راجع الرقم `99.03%` في `Slide 46` جه منين بالضبط (`(10304 - 100) / 10304`)، وافتكر سؤال `Slide 37` حول ضمان دقة أعلى!",
        watchOut: "تأكّد من صحة كل جزء في الجملة على حدة (سواء ضمان الدقة أو معنى نسبة `99.03%`)؛ ففي أسئلة صح وغلط لو أي جزء مش دقيق بتتغيّر صحة العبارة كلها!"
      },
      whyEn: "False. 99.03% is the reduction in the number of features ((10304 − 100) / 10304), NOT retained variance; furthermore, PCA does not guarantee higher classification accuracy and component counts must be evaluated experimentally (Slides 37, 46–47).",
      explanationAr: {
        questionExplain: "العبارة تختبر فخّين شهيرين جداً نبهت عليهما المحاضرة في `Slide 37` و `Slide 46` و `Slide 47`.",
        summary: "العبارة خاطئة (False — غلط): نسبة `99.03%` هي نسبة تقليل عدد الخصائص وليست نسبة التباين المحفوظ، كما أن استخدام `PCA` لا يضمن تلقائياً ارتفاع دقة التصنيف دون تجربة واختبار.",
        details: [
          "الخطأ الأول: `(10,304 − 100) / 10,304 × 100 = 99.03%` تمثل نسبة النقص في عدد الخصائص (`99.03% fewer features`)، بينما نسبة التباين المحفوظة تُحسب عبر `np.sum(pca.explained_variance_ratio_)` وهي أقل بكثير من `99%` عند `100` مكوّن.",
          "الخطأ الثاني (`Slide 37`): أجابت المحاضرة صراحةً بـ `No` على سؤال «هل تقليل الخصائص بـ `PCA` يضمن دقة تصنيف أفضل؟»؛ فقد يُفقد التمادي في التقليل معلومات مفيدة للتمييز.",
          "الممارسة الصحيحة (`Slides 43 & 50`): تجربة قيم مختلفة (مثل `50` و `100` و `150`) ومقارنة الدقة و `Macro F1` على بيانات غير مرئية."
        ],
        whyOthersWrong: "الاختيار (True — صح) خاطئ لأن كلاً من الادعاءين (ضمان دقة أعلى ومساواة نسبة التخفيض بالتباين المحفوظ) غير صحيح."
      }
    },
    {
      num: 41,
      type: "tf",
      questionEn: "True or False: To ensure consistent features across all 400 ORL images, it is best practice to call `pca.fit_transform(X_flat)` on the entire dataset before calling `train_test_split`.",
      options: { T: "True (صح)", F: "False (غلط)" },
      answer: "F",
      hintAr: {
        questionExplain: "العبارة بتقول إن الأفضل نطبّق `pca.fit_transform(X_flat)` على الـ `400` صورة كلها الأول قبل ما نقسّم البيانات بـ `train_test_split` عشان الخصائص تبقى متسقة.",
        conceptClue: "افتكر أول وأهم ملاحظة عملية في `Slide 50` و `Slide 13`: إيه اللي بيحصل لما `PCA` تشوف صور الاختبار أثناء الـ `fit`؟",
        watchOut: "اسأل نفسك قبل ما تختار: هل تطبيق `fit_transform` قبل التقسيم بيحفظ العزل بين بيانات التدريب والاختبار ولا بيسبّب `Data Leakage`؟"
      },
      whyEn: "False. Slide 50's #1 practical rule is: 'Never fit PCA on the complete dataset before splitting it.' Fitting PCA before splitting causes data leakage; always split first, then call fit_transform(X_train) and transform(X_test).",
      explanationAr: {
        questionExplain: "العبارة تختبر القاعدة الذهبية لمنع تسريب البيانات `Data Leakage` (`Slides 13, 43, 46, 50`).",
        summary: "العبارة خاطئة (False — غلط): تطبيق `pca.fit_transform(X_flat)` على كامل البيانات قبل التقسيم يسبّب تسريب بيانات (`Data leakage`)؛ الصواب هو التقسيم أولاً ثم `pca.fit_transform(X_train)` للتدريب و `pca.transform(X_test)` للاختبار.",
        details: [
          "القاعدة رقم `1` في `Slide 50`: `Never fit PCA on the complete dataset before splitting it.`",
          "إذا استعملنا `X_test` في حساب المتوسط والمكوّنات الرئيسية أثناء `fit`، نكون قد سرّبنا معلومات إحصائية من بيانات الاختبار إلى خط الأنابيب المدرَّب.",
          "لضمان اتساق الخصائص دون تسريب، نُدرّب `PCA` على `X_train` وحدها (`fit_transform`) ثم نُسقط `X_test` على نفس المحاور المدرَّبة باستخدام `transform` فقط."
        ],
        whyOthersWrong: "الاختيار (True — صح) خاطئ لأنه ينتهك مبدأ عزل بيانات الاختبار ويؤدي إلى تسريب بيانات وتقييم غير أمين لأداء النموذج."
      }
    },
    {
      num: 42,
      type: "tf",
      questionEn: "True or False: In Principal Component Analysis (PCA), the first principal component (`PC1`) captures the direction of maximum variance in the data, while `PC2` is perpendicular (orthogonal) to `PC1` and captures the next largest variance.",
      options: { T: "True (صح)", F: "False (غلط)" },
      answer: "T",
      hintAr: {
        questionExplain: "العبارة بتوصف العلاقة الهندسية والإحصائية بين المكوّن الرئيسي الأول `PC1` والمكوّن الرئيسي التاني `PC2` في `PCA` (`Slides 36 & 39`).",
        conceptClue: "افتكر رسم القطع الناقص في `Slide 39` اللي عليه السهمين المتعامدين `PC1` (التباين `λ1`) و `PC2` (التباين `λ2`).",
        watchOut: "اتأكد من الترتيب (`PC1` أقصى تباين، `PC2` عمودي عليه ويلي في التباين) ومن صفة التعامد (`Perpendicular / Orthogonal`)."
      },
      whyEn: "True. Slide 36 and Slide 39 define PC1 as the direction of maximum variance (λ₁) and PC2 as a perpendicular (orthogonal/uncorrelated) direction capturing the next largest variance (λ₂).",
      explanationAr: {
        questionExplain: "العبارة تختبر الخصائص الهندسية الأساسية للمكوّنات الرئيسية في `PCA` (`Slides 36 & 39`).",
        summary: "العبارة صحيحة (True — صح): يمثّل `PC1` الاتجاه ذا أقصى تباين في البيانات (`λ₁`)، بينما يكون `PC2` عمودياً (`Orthogonal / Perpendicular`) على `PC1` ويلتقط أكبر تباين متبقٍّ (`λ₂`).",
        details: [
          "في `Slide 39`: يُرسم `PC1` على طول المحور الأطول لسحابة البيانات (`Amount of variability explained by λ₁`)، ويُرسم `PC2` عمودياً عليه (`Amount of variability explained by λ₂`).",
          "تُرتَّب المكوّنات الرئيسية دائماً تنازلياً حسب مقدار التباين الذي تفسّره (`λ₁ ≥ λ₂ ≥ ...`) وتكون غير مترابطة (`Uncorrelated`) في بيانات التدريب (`Slide 36`).",
          "هذا التعامد والترتيب هو ما يتيح لنا الاحتفاظ بأول `k` مكوّنات فقط لالتقاط معظم المعلومات بأقل عدد من الأبعاد."
        ],
        whyOthersWrong: "الاختيار (False — غلط) خاطئ لأن الوصف مطابق تماماً للتعريف الرياضي والهندسي لـ `PC1` و `PC2` في `Slides 36 & 39`."
      }
    },
    {
      num: 43,
      type: "tf",
      questionEn: "True or False: In the Viola–Jones Haar Cascade framework, integral images enable efficient calculation of Haar-like features, while a cascade of classifiers quickly rejects non-face background regions.",
      options: { T: "True (صح)", F: "False (غلط)" },
      answer: "T",
      hintAr: {
        questionExplain: "العبارة بتختبر وظيفة ركيزتين من ركائز `Viola–Jones` (`Haar Cascade`) في `Slide 52`: الصور التكاملية `Integral images` وسلسلة المصنّفات المتتالية `Cascade of classifiers`.",
        conceptClue: "افتكر دور كل مكون في تسريع اكتشاف الوجه بالزمن الحقيقي: الصور التكاملية لحساب فروق المستطيلات بسرعة، والـ `Cascade` لطرد الخلفية في المراحل الأولى بسرعة.",
        watchOut: "راجع بدقة هل الأدوار متبدّلة ولا كل واحد متوصف صح!"
      },
      whyEn: "True. Slide 52 explicitly lists integral images to calculate Haar-like features efficiently, AdaBoost to select useful features, and a cascade of classifiers to reject non-face regions quickly.",
      explanationAr: {
        questionExplain: "العبارة تختبر دقة معرفتك بوظائف مكونات خوارزمية `Haar Cascade` (`Viola–Jones`) في `Slides 52–53`.",
        summary: "العبارة صحيحة (True — صح): تُمكّن الصور التكاملية (`Integral images`) من حساب خصائص `Haar-like` بكفاءة عالية، بينما تستبعد سلسلة المصنّفات (`Cascade of classifiers`) مناطق الخلفية غير الشبيهة بالوجوه بسرعة.",
        details: [
          "الركائز الأربع لإطار `Viola–Jones` (`Slide 52`): (1) `Haar-like features` لوصف أنماط الحواف والخطوط والمستطيلات الأربعة، (2) `Integral images` لتسريع حسابها، (3) `AdaBoost` لاختيار الخصائص الفعّالة، (4) `Cascade of classifiers` لرفض غير الوجوه بسرعة.",
          "لأن معظم مناطق صورة القاعة الدراسية هي خلفية وليست وجوهاً، فإن الرفض المبكّر في المراحل الأولى من الـ `Cascade` يجعل الكشف سريعاً جداً.",
          "المناطق القليلة التي تنجح في اجتياز جميع مراحل السلسلة فقط هي التي تُعاد كوجوه محتملة (`Bounding boxes`)."
        ],
        whyOthersWrong: "الاختيار (False — غلط) خاطئ لأن كلتا الوظيفتين مذكورتان نصاً في `Slide 52`."
      }
    },
    {
      num: 44,
      type: "tf",
      questionEn: "True or False: After OpenCV's `detectMultiScale` returns a face bounding box `(x, y, w, h)`, the face Region of Interest (ROI) should be cropped from the grayscale NumPy image using `face = gray[x:x+w, y:y+h]`.",
      options: { T: "True (صح)", F: "False (غلط)" },
      answer: "F",
      hintAr: {
        questionExplain: "العبارة بتقترح سطر الكود `face = gray[x:x+w, y:y+h]` لقص منطقة الوجه (`ROI`) من الصورة الرمادية `gray` بعد ما `detectMultiScale` ترجّع `(x, y, w, h)`.",
        conceptClue: "افتكر ترتيب الفهرسة في `NumPy`: هل البعد الأول في مصفوفة الصورة هو المحور الأفقي `x` (الأعمدة) ولا المحور الرأسي `y` (الصفوف)؟",
        watchOut: "تأكّد كويس من ترتيب الفهرسة في `OpenCV + NumPy` بين `(x, y)` وبين `[rows, cols]` قبل ما تقرر إن سطر القص سليم!"
      },
      whyEn: "False. NumPy indexes images as [rows, columns] = [y:y+h, x:x+w], NOT [x:x+w, y:y+h]. The correct ROI crop is `face = gray[y:y+h, x:x+w]` (Slides 59–62).",
      explanationAr: {
        questionExplain: "العبارة تختبر سطر قصّ منطقة الاهتمام `ROI` الصحيح في `NumPy / OpenCV` (`Slides 59–62`).",
        summary: "العبارة خاطئة (False — غلط): القص الصحيح في `NumPy` هو `face = gray[y:y+h, x:x+w]` وليس `gray[x:x+w, y:y+h]`، لأن الفهرس الأول يمثّل الصفوف (المحور الرأسي `y`) والثاني يمثّل الأعمدة (المحور الأفقي `x`).",
        details: [
          "في `Slide 59` و `Slide 60` و `Slide 61`: الكود المعتمد دائماً هو `face = gray[y:y+h, x:x+w]`.",
          "في مثال `Slide 62` (`x=100, y=50, w=80, h=100`): القص الصحيح هو `gray[50:150, 100:180]` وشكله `(100, 80)`.",
          "لو عكستها وكتبت `gray[x:x+w, y:y+h]` فستقص منطقة مختلفة تماماً من الصورة (خلفية أو جسم آخر) أو قد تتجاوز حدود المصفوفة وتُفسد التعرف تماماً!"
        ],
        whyOthersWrong: "الاختيار (True — صح) خاطئ لأنه خلط بين ترتيب الإحداثيات الهندسية `(x, y)` وبين ترتيب مصفوفة `NumPy` `[row, col] = [y, x]`."
      }
    },
    {
      num: 45,
      type: "tf",
      questionEn: "True or False: A face recognition classifier trained exclusively on pre-cropped ORL images should NOT be assumed to recognize live webcam Haar Cascade crops accurately without representative camera training data and matching detection/cropping preprocessing.",
      options: { T: "True (صح)", F: "False (غلط)" },
      answer: "T",
      hintAr: {
        questionExplain: "العبارة بتحذّر إننا منقدرش نفترض إن مصنّف مدرَّب على صور `ORL` الجاهزة المقصوصة مسبقاً هيشتغل بدقة على صور مقصوصة بـ `Haar Cascade` من كاميرا ويب حقيقية بدون تدريب وتحقق على صور كاميرا مشابهة وبنفس طريقة القص.",
        conceptClue: "افتكر ملاحظة `Important practical consideration` في `Slide 63` والـ `Technical note` في `Slide 67` عن الفرق بين صور `ORL` وصور الكاميرا!",
        watchOut: "اقرأ النفي `should NOT be assumed` في الجملة كويس عشان متتخدعش بـ `NOT`!"
      },
      whyEn: "True. Slide 63 explicitly warns that Haar Cascade webcam crops differ significantly from already-cropped ORL images and a model trained on ORL should not be assumed to work accurately on webcam faces without representative camera data and matching detection/cropping preprocessing (Slide 67).",
      explanationAr: {
        questionExplain: "العبارة تختبر وعيك بمشكلة اختلاف التوزيع بين بيانات التدريب والبيئة الحقيقية (`Domain shift`) المذكورة في `Slide 63` و `Slide 67`.",
        summary: "العبارة صحيحة (True — صح): لا ينبغي افتراض نجاح نموذج مدرَّب على صور `ORL` المقصوصة مسبقاً في التعرّف بدقة على لقطات كاميرا الويب المقصوصة بـ `Haar Cascade` ما لم يُدرَّب ويُتحقّق منه على صور كاميرا تمثيلية تمرّ بنفس خطوات الاكتشاف والقص والتطبيع.",
        details: [
          "تنص `Slide 63` صراحةً على أن قصّ `Haar Cascade` من كاميرا الويب قد يختلف بشكل كبير عن صور `ORL` المقصوصة مسبقاً (من حيث الإضاءة والخلفية وحدود القص ونسبة الوجه داخل الإطار).",
          "وتؤكّد `Slide 67`: لكي يكون النظام موثوقاً في الواقع، يجب معالجة صور التدريب أيضاً بنفس آلية اكتشاف الوجه والقص والتطبيع المستخدمة مع صور الكاميرا.",
          "إهمال هذا الاختلاف يفسّر لماذا قد يحقق النموذج `95%` على اختبار `ORL` بينما ينهار أداؤه عملياً أمام كاميرا الفصل!"
        ],
        whyOthersWrong: "الاختيار (False — غلط) خاطئ لأنه يتجاهل التحذير العملي الصريح في `Slides 63 & 67` حول اختلاف توزيع صور الكاميرا عن `ORL`."
      }
    },
    {
      num: 46,
      type: "tf",
      questionEn: "True or False: When tuning hyperparameters such as the number of neighbors `K` in K-NN or `C` in SVM, the best practice is to select the value that maximizes accuracy directly on the final test set.",
      options: { T: "True (صح)", F: "False (غلط)" },
      answer: "F",
      hintAr: {
        questionExplain: "العبارة بتدّعي إن أفضل ممارسة عند ضبط معاملات مثل `K` في `K-NN` أو `C` في `SVM` هي اختيار القيمة اللي تدي أعلى دقة مباشرة على مجموعة الاختبار النهائية (`Test set`).",
        conceptClue: "راجع الملاحظة الصريحة في `Slide 74` وفي آخر `Slide 83`: بنستخدم أنهي مجموعة بيانات لضبط المعاملات (`Hyperparameters`)؟",
        watchOut: "فرّق بدقة بين دور الـ `Validation set` ودور الـ `Test set` في ضبط المعاملات (`Hyperparameter tuning`) مقابل التقييم النهائي!"
      },
      whyEn: "False. Slides 74 and 83 explicitly state: 'The best K should be selected using validation data, not the test set' and 'Use validation or cross-validation to tune parameters. Do not use the test set to select the best model.'",
      explanationAr: {
        questionExplain: "العبارة تختبر قاعدة أساسية في منهجية تقييم نماذج تعلّم الآلة (`Slides 74 & 83`): الفرق بين دور `Validation set` ودور `Test set`.",
        summary: "العبارة خاطئة (False — غلط): يجب اختيار أفضل قيمة لـ `K` أو `C` باستخدام بيانات التحقق (`Validation data`) أو التحقق المتقاطع (`Cross-validation`)، ولا يجوز أبداً استخدام مجموعة الاختبار النهائية (`Test set`) لضبط المعاملات أو اختيار النموذج الأفضل.",
        details: [
          "في `Slide 74` (ضبط `K` في `K-NN`): «يجب اختيار أفضل `K` باستخدام `Validation data`، لا الـ `Test set`».",
          "في `Slide 83` (مقارنة المصنّفات): «استخدم `Validation` أو `Cross-validation` لضبط المعاملات؛ لا تستخدم الـ `Test set` لاختيار أفضل نموذج».",
          "استخدام `Test set` في ضبط المعاملات يجعل النموذج «يتكيّف» معها بشكل غير مباشر فيفقد الاختبار مصداقيته كقياس للأداء على بيانات غير مرئية حقاً."
        ],
        whyOthersWrong: "الاختيار (True — صح) خاطئ لأنه يخلط بين مرحلة ضبط المعاملات (`Validation`) ومرحلة التقييم النهائي المحايد (`Testing`)."
      }
    },
    {
      num: 47,
      type: "tf",
      questionEn: "True or False: Although pixel intensities in real face images are often correlated—making Naive Bayes' conditional independence assumption unrealistic—Gaussian Naive Bayes can still serve as a fast and useful baseline classifier.",
      options: { T: "True (صح)", F: "False (غلط)" },
      answer: "T",
      hintAr: {
        questionExplain: "العبارة بتقول إن رغم إن قيم البكسلات في صور الوجوه الحقيقية مترابطة (وده بيخالف افتراض الاستقلال الشرطي بتاع `Naive Bayes`)، إلا إن `Gaussian Naive Bayes` لسه بيصلح كمصنّف أساسي (`Baseline`) سريع ومفيد.",
        conceptClue: "افتكر الكلام الحرفي في `Slide 76` عن واقعية الافتراض، وفي `Slide 83` عن السرعة الحسابية لـ `Naive Bayes`!",
        watchOut: "فكّر: هل وجود افتراض غير مثالي `100%` معناه إن الخوارزمية ملهاش أي فائدة ولا بتفضل خط أساس (`Baseline`) سريع وممتاز للمقارنة؟"
      },
      whyEn: "True. Slide 76 states directly: 'In real face images, pixel values are often correlated. Therefore, this assumption is not completely realistic. Nevertheless, Naive Bayes can be a useful baseline classifier' (and Slide 83 highlights its computational efficiency).",
      explanationAr: {
        questionExplain: "العبارة تختبر الفهم المتوازن لمزايا وقيود `Gaussian Naive Bayes` في `Slides 76 & 83`.",
        summary: "العبارة صحيحة (True — صح): رغم أن ترابط بكسلات الوجه يجعل افتراض الاستقلال الشرطي غير واقعي تماماً، يظل `Gaussian Naive Bayes` مصنّفاً سريعاً للغاية وكفؤاً حسابياً ويصلح كخط أساس (`Baseline`) مفيد للمقارنة.",
        details: [
          "تنص `Slide 76` على أن البكسلات المتجاورة في الوجه مترابطة فعلياً، ولذا فافتراض الاستقلال الشرطي ليس واقعياً بالكامل، «ومع ذلك يمكن أن يكون `Naive Bayes` مصنّف خط أساس (`Baseline`) مفيداً».",
          "علاوةً على ذلك، عندما نطبّق `PCA` أولاً تصبح المكوّنات الرئيسية غير مترابطة (`Uncorrelated`) في بيانات التدريب، مما يناسب `GaussianNB` بشكل أفضل من البكسلات الخام!",
          "وفي `Slide 83`: يتميز `Naive Bayes` بتدريب سريع جداً وتنبؤ سريع وكفاءة حسابية عالية."
        ],
        whyOthersWrong: "الاختيار (False — غلط) خاطئ لأن المحاضرة أكدت نصاً في `Slide 76` على فائدته كـ `Baseline` سريع رغم عدم مثالية افتراض الاستقلال."
      }
    },
    {
      num: 48,
      type: "tf",
      questionEn: "True or False: In an RBF-kernel SVM (`SVC(kernel=\"rbf\", C=10, gamma=\"scale\")`), choosing a large value of `C` penalizes training classification errors more strongly and may increase the risk of overfitting.",
      options: { T: "True (صح)", F: "False (غلط)" },
      answer: "T",
      hintAr: {
        questionExplain: "العبارة بتسألك عن تأثير المعامل `C` في `SVM` (`Slide 82`): هل قيمة `C` الكبيرة بتشدّد العقوبة على أخطاء التدريب وممكن تزود احتمال الـ `Overfitting`؟",
        conceptClue: "افتكر المقارنة الثنائية في آخر `Slide 82`: `Small C` (تسمح بأخطاء تدريب أكتر وتنظيم أقوى) مقابل `Large C` (عقوبة أشد على أخطاء التدريب).",
        watchOut: "تأكّد من اتجاه تأثير `C` في `SVM`: هل `C` الكبيرة معناها عقوبة أشد على أخطاء التدريب ولا تنظيم أقوى وهامش أوسع؟"
      },
      whyEn: "True. Slide 82 explicitly states: 'Small C: Allows more training errors and stronger regularization. Large C: Penalizes training errors more strongly and may overfit.'",
      explanationAr: {
        questionExplain: "العبارة تختبر تأثير معامل العقوبة والتنظيم `C` في مصنّف `SVM` (`Slide 82`).",
        summary: "العبارة صحيحة (True — صح): رفع قيمة `C` يشدّد العقوبة على أخطاء تصنيف بيانات التدريب فيُجبر النموذج على مطابقة عينات التدريب بصرامة أكبر، مما قد يزيد خطر فرط التخصيص (`Overfitting`).",
        details: [
          "المقارنة المباشرة من `Slide 82`: `Small C` تسمح بمزيد من أخطاء التدريب وتمنح تنظيماً أقوى (`Stronger regularization`) وهامشاً أوسع.",
          "أما `Large C` فتعاقب كل خطأ على بيانات التدريب بشدة (`Penalizes training errors more strongly`) مما قد يجعل حد القرار معقّداً جداً ومفرط التخصيص (`May overfit`).",
          "لذلك يُختار `C` تجريبياً عبر `Validation / Cross-validation` لتحقيق أفضل توازن على البيانات غير المرئية."
        ],
        whyOthersWrong: "الاختيار (False — غلط) خاطئ لأن العبارة تطابق تماماً التفسير الرسمي لدور المعامل `C` في `Slide 82`."
      }
    },
    {
      num: 49,
      type: "tf",
      questionEn: "True or False: In a face recognition confusion matrix where rows represent actual students and columns represent predicted students, large values located OFF the main diagonal indicate strong correct classification performance.",
      options: { T: "True (صح)", F: "False (غلط)" },
      answer: "F",
      hintAr: {
        questionExplain: "العبارة بتقول إن في مصفوفة الالتباس (`Confusion Matrix`)، وجود أرقام كبيرة خارج القطر الرئيسي (`Off-diagonal`) معناه إن التصنيف ممتاز وصحيح!",
        conceptClue: "فرّق بين القطر الرئيسي (`Diagonal` حيث `Actual == Predicted`) وبين الخلايا اللي خارج القطر (`Off-diagonal` حيث `Actual != Predicted`).",
        watchOut: "انتبه لكلمة `OFF the main diagonal` في العبارة، واسأل نفسك: أين تقع التنبؤات الصحيحة وأين تقع أخطاء التصنيف في مصفوفة الالتباس؟"
      },
      whyEn: "False. Main diagonal values represent correct predictions (Actual == Predicted), whereas large off-diagonal values represent misclassifications and confusion between different students (Slides 86–87).",
      explanationAr: {
        questionExplain: "العبارة تختبر قراءة مصفوفة الالتباس والخريطة الحرارية (`Heatmap`) في `Slides 86–87`.",
        summary: "العبارة خاطئة (False — غلط): القيم الكبيرة على القطر الرئيسي (`Main diagonal`) هي التي تدل على الأداء الصحيح القوي، بينما تدل القيم الكبيرة خارج القطر (`Off-diagonal`) على كثرة الأخطاء والالتباس بين الطلاب.",
        details: [
          "في `Slide 86`: `Diagonal values represent correct predictions` و `Off-diagonal values represent incorrect predictions`.",
          "وفي `Slide 87`: «القطر القوي (`Strong diagonal`) يدل على كثرة التنبؤات الصحيحة، بينما القيم الكبيرة خارج القطر تدل على التباس (`Confusion`) بين الطلاب، والصف ذو القيم الكثيرة خارج القطر يكشف طالباً يُخطئ النظام كثيراً في التعرّف على صوره».",
          "في الحالة المثالية (`100%` دقة)، تكون جميع الخلايا خارج القطر أصفاراً وتتركز جميع الأعداد على القطر الرئيسي فقط."
        ],
        whyOthersWrong: "الاختيار (True — صح) خاطئ لأنه عكسَ دلالة القطر الرئيسي وما خارجه في مصفوفة الالتباس."
      }
    },
    {
      num: 50,
      type: "tf",
      questionEn: "True or False: Under the distance-based unknown face rejection rule in PCA space, if a newly captured face has a minimum Euclidean distance `d_min` strictly greater than the rejection threshold `T` (`d_min > T`), the system rejects it as `Unknown` and does not record attendance.",
      options: { T: "True (صح)", F: "False (غلط)" },
      answer: "T",
      hintAr: {
        questionExplain: "العبارة بتختبر قاعدة قرار رفض الوجوه المجهولة في `Slide 88` ومتطلب عدم تسجيل الشخص المجهول في `Slides 6 & 11`: لو `d_min > T`، هل النظام بيرفض الوجه كـ `Unknown` ومبيسجلوش حضور؟",
        conceptClue: "افتكر إن `d_min` هي المسافة لأقرب وجه مسجّل في فضاء `PCA`: لما المسافة تكون أكبر من العتبة `T` يعني الوجه بعيد عن كل الطلاب المسجّلين!",
        watchOut: "راجع اتجاه علامة المقارنة بين `d_min` والعتبة `T` بدقة (`>` مقابل `<=`)، وتأكّد من سياسة النظام مع الوجه المجهول في سجل الحضور!"
      },
      whyEn: "True. Slide 88 defines Prediction = Known identity if d_min ≤ T, and Unknown if d_min > T; Slides 6 and 11 state that an Unknown face must NOT be recorded in the attendance report.",
      explanationAr: {
        questionExplain: "العبارة تختبر قاعدة القرار الرياضية لرفض الغرباء في `Slide 88` وتطبيقها في مرحلة إدارة الحضور (`Slides 6 & 11`).",
        summary: "العبارة صحيحة (True — صح): عندما تتجاوز أقصر مسافة إقليدية `d_min` في فضاء `PCA` عتبة الرفض `T` (`d_min > T`)، يرفض النظام الوجه باعتباره `Unknown` ولا يسجّله حاضراً.",
        details: [
          "صيغة القرار (`Slide 88`): `Known identity` إذا كان `d_min <= T`، و `Unknown` إذا كان `d_min > T`.",
          "المعنى الهندسي: كِبَر `d_min` يعني أن الوجه الجديد لا يشبه بشكل كافٍ أي عيّنة تدريب للطلاب الـ `40` المسجّلين، وبالتالي يُرجَّح أنه شخص غير مسجّل.",
          "سياسة تسجيل الحضور (`Slides 6 & 11`): يُسجَّل الطلاب المعروفون فقط كـ `Present`، بينما يُستبعد أي وجه مصنّف `Unknown` (`Not recorded`) لمنع حضور أشخاص غير مسجّلين."
        ],
        whyOthersWrong: "الاختيار (False — غلط) خاطئ لأن الشرط `d_min > T` يطابق حرفياً حالة الرفض `Unknown` وعدم التسجيل في `Slides 6, 11, 88`."
      }
    }
  ]
});
