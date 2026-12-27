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
      type: "mcq",
      questionEn: "In the Haar Cascade classroom solved problem (`Slide 58`), a photograph contains `5` students and OpenCV outputs `Number of detected faces: 4`. Which interpretation is completely accurate?",
      options: {
        A: "Four students have already been recognized and marked present, and the 5th student must be unregistered (`Unknown`)",
        B: "Only `4` face bounding boxes were located (recognition has NOT occurred yet), and the 5th face may have been missed due to being turned sideways, poor lighting, partial occlusion, or appearing too small",
        C: "Haar Cascade automatically rejected the 5th student because `minNeighbors=5` caps detections at 4 faces",
        D: "The 4 detected faces were already transformed by PCA, while the 5th face failed normalization"
      },
      answer: "B",
      hintAr: {
        questionExplain: "في المسألة المحلولة بـ `Slide 58`، صورة القاعة فيها `5` طلاب لكن `Haar Cascade` رجّع `Number of detected faces: 4`. السؤال بيسأل عن التفسير الدقيق للنتيجة دي وأسباب ضياع الوجه الخامس.",
        conceptClue: "افتكر المبدأ المحوري: `Face Detection` بيحدد أماكن الوجوه بس ومش بيعرف هويات الطلاب، وراجع الأسباب الأربعة اللي ذكرتها `Slide 58` لعدم اكتشاف أحد الوجوه.",
        watchOut: "اوعى تخلط بين الوجه اللي فشل الكاشف في رصده (`Missed detection`) وبين الشخص غير المسجّل (`Unknown`) في مرحلة التصنيف اللاحقة!"
      },
      whyEn: "Slide 58 answers: (1) 4 faces were detected, (2) NO, this does not mean 4 students were recognized because detection only locates faces while identification is a separate classification problem, and (3) a face may be missed due to being turned sideways, poor lighting, partial coverage, or being too small.",
      explanationAr: {
        questionExplain: "السؤال بيختبر المسألة المحلولة في `Slide 58` حول مخرجات كاشف `Haar Cascade` وأسباب فشل الاكتشاف (`False negatives`).",
        summary: "الاختيار الصحيح هو (B): الرقم `4` يعني فقط اكتشاف `4` مربعات لوجوه في الصورة (دون التعرّف على هوية أي طالب بعد)، وقد يفوت الوجه الخامس بسبب التفات الرأس جانبياً أو ضعف الإضاءة أو التغطية الجزئية أو صِغَر حجمه في الصورة.",
        details: [
          "السؤال الأول في `Slide 58`: كم وجهاً تم اكتشافه؟ `4` وجوه فقط (مما يعني وجود وجه واحد مفقود `5 − 4 = 1`).",
          "السؤال الثاني: هل يعني ذلك التعرّف على `4` طلاب؟ الإجابة الصريحة `No`؛ لأن `Detection` مرحلة تحديد المواقع فقط بينما `Recognition` مسألة تصنيف منفصلة.",
          "السؤال الثالث — الأسباب الأربعة المذكورة لفقدان الوجه الخامس: `Face turned sideways` (الالتفات جانبياً)، `Poor lighting` (ضعف الإضاءة)، `Face partially covered` (تغطية جزئية)، و `Face too small in the image` (صغر حجم الوجه عن حدّ الكشف)."
        ],
        whyOthersWrong: "• الاختيار (A): خلط بين الاكتشاف والتعرّف، كما أن الكاشف لا يعرف إن كان الشخص مسجّلاً أم `Unknown`.\n• الاختيار (C): المعامل `minNeighbors=5` يضبط عدد الجيران المؤيّدين لكل وجه ولا يضع حداً أقصى لعدد الوجوه في الصورة.\n• الاختيار (D): مرحلتا `Normalization` و `PCA` تأتيان بعد الاكتشاف والقص لا قبلهما."
      }
    },
    {
      num: 34,
      type: "mcq",
      questionEn: "Because the Intelligent Student Attendance System operates as a sequential pipeline (`Slides 10, 12–13`), how do errors propagate across stages and how does the Training Phase differ from the Recognition Phase?",
      options: {
        A: "Each stage runs independently in parallel, so preprocessing errors cannot affect final classification; both phases fit PCA fresh on every captured image",
        B: "The classifier automatically repairs bad bounding-box crops; Training Phase captures live classroom frames while Recognition Phase loads ORL folders",
        C: "Training Phase applies only Haar Cascade and CSV logging; Recognition Phase fits SVM and saves the model",
        D: "Each stage's output becomes the next stage's input so detection or preprocessing errors can degrade final recognition; Training fits PCA and the classifier strictly on labeled training data and saves the model, whereas Recognition captures a new face, applies identical preprocessing, transforms with the trained PCA, predicts identity, and records attendance if accepted"
      },
      answer: "D",
      hintAr: {
        questionExplain: "السؤال بيجمع بين طبيعة النظام كـ `Pipeline` متسلسل (`Slide 10`) والفرق الدقيق بين مرحلة التدريب (`Training phase`) ومرحلة التعرّف (`Recognition phase`) في `Slide 13`.",
        conceptClue: "تتبّع مسار البيانات: مخرج كل خطوة بيدخل للخطوة اللي بعدها، وفي `Slide 13` قارن بين العمودين: في أنهي مرحلة بنعمل `fit PCA` و `train SVM`، وفي أنهي مرحلة بنعمل `transform using the trained PCA` ونسجّل الحضور؟",
        watchOut: "ابعد تماماً عن أي اختيار بيقول إن الأخطاء المبكرة مبتأثرش على التصنيف أو إننا بنعيد تدريب `PCA` في مرحلة التعرّف!"
      },
      whyEn: "Slide 10 states the system is a sequential pipeline where an error in detection or preprocessing affects final recognition. Slide 13 contrasts Training (load labeled images → preprocess → extract features & fit PCA → train SVM/K-NN → save model) against Recognition (capture new face → same preprocessing → transform with trained PCA → predict identity → record attendance if accepted).",
      explanationAr: {
        questionExplain: "السؤال بيختبر فهمك لمعمارية خط الأنابيب (`Pipeline`) وتراكم الأخطاء (`Slide 10`) والفصل الصارم بين مرحلتي التدريب والتعرّف (`Slide 13`).",
        summary: "الاختيار الصحيح هو (D): النظام خط أنابيب متسلسل حيث يُغذّي مخرج كل مرحلة المرحلة التالية فتمتد أخطاء الاكتشاف أو المعالجة المسبقة إلى النتيجة النهائية؛ وتختص مرحلة التدريب بتدريب `PCA` والمصنّف على بيانات التدريب المتوسّمة فقط وحفظ النموذج، بينما تطبق مرحلة التعرّف نفس المعالجة وتستخدم `PCA` المدرَّب للتنبؤ وتسجيل الحضور عند القبول.",
        details: [
          "طبيعة الـ `Pipeline` (`Slide 10`): مخرج كل مرحلة هو مدخل المرحلة التالية (`Output of one stage becomes the input of the next stage`)، لذا فأي خلل في قص الوجه أو تطبيعه يضرّ بالتصنيف النهائي.",
          "خطوات مرحلة التدريب (`Slide 13`): تحميل صور التدريب المتوسّمة ← المعالجة المسبقة ← استخلاص الخصائص وتدريب `PCA` ← تدريب `SVM` أو `K-NN` ← حفظ النموذج المدرَّب.",
          "خطوات مرحلة التعرّف (`Slide 13`): التقاط وجه جديد ← تطبيق نفس المعالجة المسبقة ← التحويل باستخدام `PCA` المدرَّب (`transform` فقط) ← التنبؤ بالهوية ← تسجيل الحضور إذا قُبِلت الهوية."
        ],
        whyOthersWrong: "• الاختيار (A): المراحل متسلسلة وليست مستقلة متوازية، ولا يُعاد تدريب `PCA` على الصور الجديدة.\n• الاختيار (B): المصنّف لا يستطيع إصلاح قصّ خاطئ أو خلفية مقتطعة، كما أنه عكس وظيفة المرحلتين.\n• الاختيار (C): عكسَ مهام المرحلتين؛ فحفظ `CSV` يتم في مرحلة التشغيل/التعرّف لا في تدريب النموذج."
      }
    },
    {
      num: 35,
      type: "mcq",
      questionEn: "The ORL database specifies image dimensions of `92 × 112` pixels (width × height) (`Slides 15, 19, 22, 28, 65`). How do NumPy array shapes and OpenCV/PIL resize arguments represent these dimensions?",
      options: {
        A: "NumPy stores `(rows, cols) = (height, width)` giving `X.shape = (400, 112, 92)` and `X[0].shape = (112, 92)`, whereas `PIL` `img.resize((92, 112))` and OpenCV `cv2.resize(face, (92, 112))` take `(width, height)`",
        B: "NumPy stores `(width, height)` giving `X.shape = (400, 92, 112)`, whereas `cv2.resize` takes `(height, width) = (112, 92)`",
        C: "Both NumPy and OpenCV always use `(92, 112)` as `(rows, columns)` with 92 rows and 112 columns",
        D: "NumPy stores `(112, 92, 400)` with 400 color channels, while `cv2.resize` ignores the second argument"
      },
      answer: "A",
      hintAr: {
        questionExplain: "السؤال بيختبر نقطة برمجية حساسة جداً اتكررت في `Slides 15, 19, 22, 28, 65`: الفرق بين ترتيب أبعاد الصورة في مصفوفات `NumPy` وبين ترتيب المعاملات اللي بتتبعت لدوال `img.resize` في `PIL` و `cv2.resize` في `OpenCV`.",
        conceptClue: "راجع مخرجات `Slide 19` (`Images shape: (400, 112, 92)`) ومقارنتها بسطر `Slide 28` (`img.resize((92, 112))`) وسطر `Slide 65` (`cv2.resize(face, (92, 112))`).",
        watchOut: "ركز كويس في مين بياخد `(width, height)` ومين بيعرض `(rows, cols) = (height, width)` — ده أشهر سبب لأخطاء الأبعاد في مشاريع الرؤية الحاسوبية!"
      },
      whyEn: "Slides 19 & 22 show NumPy arrays follow (rows, columns) = (height, width), yielding X.shape = (400, 112, 92) and X[0].shape = (112, 92) (112 rows, 92 columns), while Slides 28 & 65 pass (width, height) = (92, 112) to PIL img.resize((92, 112)) and OpenCV cv2.resize(face, (92, 112)).",
      explanationAr: {
        questionExplain: "السؤال بيختبر التمييز البرمجي الدقيق بين تمثيل الأبعاد في `NumPy` مقابل `PIL` و `OpenCV` (`Slides 15, 19, 22, 28, 65`).",
        summary: "الاختيار الصحيح هو (A): مصفوفات `NumPy` تتبع الترتيب `(الصفوف، الأعمدة) = (الارتفاع، العرض)` فتُخرج `X.shape = (400, 112, 92)` و `X[0].shape = (112, 92)`، بينما تستقبل دالتا `img.resize((92, 112))` و `cv2.resize(face, (92, 112))` الأبعاد بترتيب `(العرض، الارتفاع)`.",
        details: [
          "في `Slide 19` و `Slide 22`: كل صورة `ORL` في `NumPy` تحتوي على `112` صفاً (`Height`) و `92` عموداً (`Width`) بمجموع `10,304` بكسل ← `X.shape = (400, 112, 92)`.",
          "في `Slide 28` (`PIL`) و `Slide 65` (`OpenCV`): نمرّر `(92, 112)` أي `(width, height)`، فتُنتج مصفوفة `NumPy` أبعادها `(112, 92)` مطابقة تماماً لمجموعة التدريب.",
          "عكس المعاملين داخل `cv2.resize` إلى `(112, 92)` سينتج صورة مشوّهة الأبعاد `(92, 112)` تختلف هندسياً عن صور `ORL` وتُفسد المطابقة مع `PCA`!"
        ],
        whyOthersWrong: "• الاختيار (B): عكسَ الاتفاقية تماماً لكل من `NumPy` و `OpenCV`.\n• الاختيار (C): `NumPy` فيها `112` صفاً و `92` عموداً لا العكس.\n• الاختيار (D): الرقم `400` هو عدد الصور (البعد الأول) وليس عدد قنوات ألوان."
      }
    },
    {
      num: 36,
      type: "mcq",
      questionEn: "Under digital grayscale image discretization (`Slides 21–23`), what do spatial discretization and numerical discretization represent, how are intensities mapped from `0` to `255`, and what does `plt.colorbar(label=\"Pixel Intensity\")` display?",
      options: {
        A: "Pixels represent numerical discretization and intensities represent spatial discretization; `0` is White and `255` is Black",
        B: "Grayscale images are 1D strings of hex colors; `128` represents pure White and `64` represents Light gray",
        C: "Pixels represent spatial discretization and integer intensity values (`0 = Black`, `64 = Dark gray`, `128 = Medium gray`, `192 = Light gray`, `255 = White`, where higher = brighter) represent numerical discretization; `plt.colorbar(...)` shows the numerical intensity scale mapped to each grayscale shade",
        D: "All 8-bit pixels are restricted to binary values `0` and `1`; `plt.colorbar(...)` counts the number of detected students"
      },
      answer: "C",
      hintAr: {
        questionExplain: "السؤال بيختبر مفاهيم تمثيل الصورة الرقمية الرمادية في `Slides 21–23`: الفرق بين `Spatial discretization` و `Numerical discretization`، وجدول الدرجات الخمس من `0` لـ `255`، ووظيفة `plt.colorbar` في `Slide 23`.",
        conceptClue: "افتكر الرسم التوضيحي للعدسة المكبّرة في `Slide 21` (`Pixels = spatial discretization` و `Values = numerical discretization`) والقاعدة: القيم الأعلى أفتح (`Brighter`) والقيم الأقل أغمق (`Darker`).",
        watchOut: "تأكد إنك مبدّلتش بين `0` (الأسود) و `255` (الأبيض)، ولا بين `Spatial` (المكاني/البكسلات) و `Numerical` (القيم الرقمية)!"
      },
      whyEn: "Slides 21–23 show pixels as spatial discretization and pixel values as numerical discretization, with 0=Black, 64=Dark gray, 128=Medium gray, 192=Light gray, 255=White (higher = brighter, lower = darker), and `plt.colorbar(label=\"Pixel Intensity\")` showing the numerical intensity associated with each grayscale level.",
      explanationAr: {
        questionExplain: "السؤال بيختبر أساسيات تمثيل الصورة الرقمية الرمادية كـ `2D matrix` في `Slides 21–23`.",
        summary: "الاختيار الصحيح هو (C): تمثّل البكسلات التقطيع المكاني (`Spatial discretization`) وتمثّل قيم الشدة التقطيع الرقمي (`Numerical discretization`) على مقياس `0–255` حيث الأعلى أفتح (`0` أسود ← `64` رمادي غامق ← `128` رمادي متوسط ← `192` رمادي فاتح ← `255` أبيض)، ويعرض `plt.colorbar` مقياس الشدة الرقمي المناظر لكل درجة رمادية.",
        details: [
          "في رسم `Slide 21` (`Discretization Under a Magnifying Glass`): الشبكة المكانية للبكسلات هي `Spatial discretization`، والأرقام داخل الخلايا هي `Numerical discretization`.",
          "جدول الشدات القياسي (`Slides 21–22`): `0 = Black`، `64 = Dark gray`، `128 = Medium gray`، `192 = Light gray`، `255 = White`.",
          "في كود `Slide 23`: السطر `plt.colorbar(label=\"Pixel Intensity\")` يضيف شريط ألوان جانبي يوضح القيمة الرقمية المناظرة لكل درجة رمادي في الصورة المعروضة بـ `plt.imshow(X[0], cmap=\"gray\")`."
        ],
        whyOthersWrong: "• الاختيار (A): عكسَ معنى التقطيع المكاني والرقمي، وعكسَ اتجاه الأسود والأبيض.\n• الاختيار (B): الصورة الرمادية مصفوفة أرقام ثنائية الأبعاد وليست نصاً سداسي عشرياً، كما أخطأ في معاني `128` و `64`.\n• الاختيار (D): الصورة الـ `8-bit` لها `256` مستوى شدة (`0..255`) وليست ثنائية `0/1` فقط."
      }
    },
    {
      num: 37,
      type: "mcq",
      questionEn: "Why does the project's preprocessing stage (`Slides 25, 28–29`) still include grayscale conversion (`.convert(\"L\")`) and resizing (`.resize((92, 112))`) even though all 400 ORL images are already grayscale and `92 × 112`?",
      options: {
        A: "Because PIL refuses to load `.pgm` files unless they are resized at least twice",
        B: "Because grayscale conversion increases image resolution and removes the need for PCA",
        C: "Because ORL images actually have random widths ranging from 30 to 400 pixels",
        D: "Because images from other sources (such as live webcam captures) differ in dimensions/resolutions, color formats, intensity ranges, and lighting conditions, so keeping the same preprocessing pipeline ensures consistent numerical input across training and new images"
      },
      answer: "D",
      hintAr: {
        questionExplain: "السؤال بيسأل ليه رغم إن صور قاعدة `ORL` أصلاً رمادية وبمقاس موحّد `92 × 112`، لسه بنحط خطوتي التحويل للرمادي وتغيير الحجم داخل دالة المعالجة المسبقة (`Slides 25, 28–29`).",
        conceptClue: "راجع الملاحظة المؤطّرة في `Slide 29` وأسباب المعالجة المسبقة الأربعة في `Slide 25`: النظام الحقيقي هيستقبل صور من فين غير `ORL`؟",
        watchOut: "ابعد عن الادعاء إن صور `ORL` نفسها مقاساتها عشوائية أو إن التحويل للرمادي بيلغي الحاجة لـ `PCA`!"
      },
      whyEn: "Slide 25 explains images from different sources vary in dimensions/resolutions, color formats, intensity ranges, and lighting; Slide 29 explicitly notes that although ORL is already grayscale and uniformly sized, grayscale conversion and resizing are included to prepare images from other sources such as webcam captures and maintain identical preprocessing across training and new images.",
      explanationAr: {
        questionExplain: "السؤال بيختبر فهمك لسبب الاحتفاظ بخطوات المعالجة المسبقة كاملة (`Slides 25 & 29`) عند بناء نظام حضور عملي.",
        summary: "الاختيار الصحيح هو (D): لأن الصور القادمة من مصادر أخرى مثل لقطات كاميرا الويب تختلف في الأبعاد والدقة وتنسيقات الألوان ومدى الشدة وظروف الإضاءة، وبالتالي فإن الإبقاء على نفس خطوات المعالجة المسبقة يضمن دخلاً عددياً متسقاً بين التدريب والصور الجديدة.",
        details: [
          "أسباب المعالجة المسبقة (`Slide 25`): اختلاف `Dimensions and resolutions`، `Color formats`، `Pixel intensity ranges`، و `Lighting conditions`.",
          "تنبيه `Slide 29`: صور `ORL` رمادية وموحّدة المقاس بالفعل (`92 × 112`)، لذا فإن التحويل للرمادي وتغيير الحجم أُدرجا أساساً لتجهيز الصور من مصادر خارجية مثل كاميرا الويب.",
          "شرط الاتساق (`Slide 29`): يجب تطبيق نفس خطوات المعالجة والتطبيع على صور التدريب والصور الجديدة طوال خط الأنابيب."
        ],
        whyOthersWrong: "• الاختيار (A): مكتبة `PIL` تفتح ملفات `.pgm` مباشرة بدون أي اشتراط لإعادة التحجيم مرتين.\n• الاختيار (B): التحويل للرمادي يقلّل عدد القنوات لا يزيد الدقة، ولا يُغني عن `PCA`.\n• الاختيار (C): جميع صور `ORL` الـ `400` موحّدة المقاس تماماً عند `92 × 112`."
      }
    },
    {
      num: 38,
      type: "mcq",
      questionEn: "When flattening the `3 × 3` grayscale matrix `I = [[10, 20, 30], [40, 50, 60], [70, 80, 90]]` (`Slide 30`) and inspecting an ORL flattened matrix `X_flat` (`Slides 31–32`), which statement is completely accurate?",
      options: {
        A: "Flattening `I` produces the 1D vector `[10, 20, 30, 40, 50, 60, 70, 80, 90]` (`9` features); in `X_flat`, each row is one face image, each column is one pixel feature, `X_flat[0][:10]` prints the first 10 pixel features of the first image, and adding new images increases rows rather than columns",
        B: "Flattening `I` produces a 3-element vector `[10, 50, 90]` using only the diagonal; adding new images increases columns rather than rows",
        C: "Flattening `I` converts it to shape `(9, 9)`; `X_flat[0][:10]` prints the first 10 student folders",
        D: "Flattening is only possible after SVM training because `reshape` requires class labels `y`"
      },
      answer: "A",
      hintAr: {
        questionExplain: "السؤال بيختبر عملية التسطيح `Flattening` على مثال المصفوفة `3 × 3` في `Slide 30` وعلى مصفوفة `X_flat` لبيانات `ORL` في `Slides 31–32`.",
        conceptClue: "بُص على ناتج تسطيح `I` صفّاً تلو الآخر في `Slide 30`، وماذا يطبع السطر `print(X_flat[0][:10])` في `Slide 31`، وتأثير إضافة صور جديدة في `Slide 32`.",
        watchOut: "تذكّر إن التسطيح بيحافظ على كل البكسلات الـ `9` (مش القطر بس!)، وإن `X_flat[0]` بيمثّل الصورة الأولى كلها، و `[:10]` أول `10` خصائص فيها!"
      },
      whyEn: "Slide 30 flattens the 3×3 matrix row-by-row into the 9-feature 1D vector [10, 20, 30, 40, 50, 60, 70, 80, 90]; Slide 31 shows each row of X_flat is one face image, each column is one pixel position, and X_flat[0][:10] displays the first 10 features of the first image; Slide 32 stresses that adding images increases rows, not feature columns.",
      explanationAr: {
        questionExplain: "السؤال بيختبر فهمك لعملية التسطيح `Flattening` وفهرسة مصفوفة الخصائص `X_flat` في `Slides 30–32`.",
        summary: "الاختيار الصحيح هو (A): تسطيح `I` يعطي المتجه أحادي البعد `[10, 20, 30, 40, 50, 60, 70, 80, 90]` (`9` خصائص)، وفي `X_flat` يمثل كل صف صورة وجه وكل عمود موضع بكسل، ويعرض `X_flat[0][:10]` أول `10` بكسلات في الصورة الأولى، وإضافة صور جديدة تزيد عدد الصفوف فقط.",
        details: [
          "في `Slide 30`: تتحول المصفوفة ثنائية الأبعاد `(3 × 3)` إلى متجه واحد بطول `9` بترتيب الصفوف (`Row-major`): `[10, 20, 30, 40, 50, 60, 70, 80, 90]`.",
          "في `Slide 31`: تطبيق `X_flat = X.reshape(X.shape[0], -1)` يحوّل `(400, 112, 92)` إلى `(400, 10304)`، ويطبع `X_flat[0][:10]` أول `10` قيم بكسلات للصورة الأولى.",
          "في `Slide 32`: إضافة عينات/صور جديدة بنفس الأبعاد يضيف صفوفاً جديدة في `X_flat` بينما يبقى عدد الأعمدة (الخصائص) ثابتاً."
        ],
        whyOthersWrong: "• الاختيار (B): التسطيح لا يأخذ القطر فقط بل جميع البكسلات الـ `9`، وإضافة الصور تزيد الصفوف لا الأعمدة.\n• الاختيار (C): الشكل بعد التسطيح هو `(9,)` وليس `(9, 9)`، و `X_flat[0][:10]` يعرض قيماً بكسلية لا أسماء مجلدات.\n• الاختيار (D): التسطيح خطوة تجهيز تسبق التدريب ولا تحتاج أي تسميات `y`."
      }
    },
    {
      num: 39,
      type: "mcq",
      questionEn: "Which statement accurately describes the mathematical nature and four core properties of Principal Component Analysis (PCA) as presented on `Slide 36`?",
      options: {
        A: "PCA is a supervised classifier that uses `y_train` to choose pixels that best separate student names",
        B: "PCA keeps only the original raw pixel columns with the smallest variance and forces them to remain strongly correlated",
        C: "PCA is an unsupervised mathematical technique that uses only numerical variation in the images (never identity labels) to build new features that are combinations of original features, capture directions of maximum variance, are ordered by variance explained, and are uncorrelated with one another in the training data",
        D: "PCA requires an RBF kernel and a regularization parameter `C` to maximize the class margin"
      },
      answer: "C",
      hintAr: {
        questionExplain: "السؤال بيختبر التعريف الرسمي للـ `PCA` والخصائص الأربع للمكوّنات الرئيسية في `Slide 36`.",
        conceptClue: "اسأل نفسك: هل `PCA` بتحتاج `Labels` (`y_train`)؟ وهل المكوّنات الجديدة بتلتقط أقصى تباين ولا أقل تباين؟ وهل هي مترابطة ولا غير مترابطة (`Uncorrelated`) في بيانات التدريب؟",
        watchOut: "ابعد عن أي اختيار ينسب لـ `PCA` استخدام التسميات `y_train` أو معاملات `SVM` مثل `RBF kernel` و `C`!"
      },
      whyEn: "Slide 36 defines PCA as an unsupervised technique (ignores identity labels, uses only numerical variance) whose principal components: (1) combine original features, (2) capture maximum-variance directions, (3) are ordered by explained variance, and (4) are uncorrelated with each other in the training data.",
      explanationAr: {
        questionExplain: "السؤال بيقيس حفظك وفهمك للتعريف والخصائص الأربع للمكوّنات الرئيسية في `Slide 36`.",
        summary: "الاختيار الصحيح هو (C): تقنية `PCA` غير مُوجَّهة (`Unsupervised`) تعتمد فقط على التباين العددي في الصور دون معرفة الهويات، وتُنتج مكوّنات رئيسية مركَّبة من الخصائص الأصلية، تلتقط اتجاهات أقصى تباين، مرتّبة تنازلياً حسب التباين المُفسَّر، وغير مترابطة (`Uncorrelated`) في بيانات التدريب.",
        details: [
          "طبيعة التعلّم (`Slide 36`): غير مُوجَّهة (`Unsupervised`) — لا تعرف أي صورة تخص أي طالب (`pca.fit_transform(X_train)` دون `y_train`).",
          "الخصائص الأربع للمكوّنات الرئيسية: (1) تركيبات من الخصائص الأصلية، (2) تلتقط اتجاهات أقصى تباين، (3) مرتّبة حسب مقدار التباين الذي تفسّره، (4) غير مترابطة فيما بينها في بيانات التدريب.",
          "التمييز العملي: مهمتها ضغط التمثيل العددي واستخلاص الخصائص قبل تمريرها لمصنّف مُوجَّه مثل `SVM` أو `K-NN` أو `Naive Bayes`."
        ],
        whyOthersWrong: "• الاختيار (A): `PCA` ليست مصنّفاً مُوجَّهاً ولا تقرأ `y_train`.\n• الاختيار (B): عكسَ كل خصائص `PCA`؛ فهي تُنشئ تركيبات جديدة بأقصى تباين وغير مترابطة.\n• الاختيار (D): الـ `RBF kernel` والمعامل `C` وتعظيم الهامش تخص `SVM` لا `PCA`."
      }
    },
    {
      num: 40,
      type: "mcq",
      questionEn: "In the `Slide 37` worked calculation, a dataset has `1,000` features per sample and PCA retains `50` components. What is the percentage reduction in feature count, and what critical caution accompanies this result?",
      options: {
        A: "Reduction = `5%`; retaining 50 components automatically guarantees 95% classification accuracy",
        B: "Reduction = `(1000 − 50) / 1000 × 100 = 95%`; however, reducing feature count by `95%` does NOT mean we retain `95%` of the information (which depends on explained variance) and does NOT guarantee better classification accuracy without testing on unseen data",
        C: "Reduction = `95%`; this mathematically proves that `95%` of the original variance is retained and SVM accuracy will always rise",
        D: "Reduction = `50%`; PCA always eliminates overfitting regardless of component count"
      },
      answer: "B",
      hintAr: {
        questionExplain: "في المسألة الحسابية بـ `Slide 37`، قلّلنا عدد الخصائص من `1,000` خاصية إلى `50` مكوّن `PCA`. احسب نسبة التخفيض في عدد الخصائص، وحدّد التحذيرين المهمين اللي الدكتور نبّه عليهم في نفس السلايد.",
        conceptClue: "طبّق قانون نسبة التخفيض `(الأصلي − الجديد) / الأصلي × 100`، وافتكر إجابة سؤالين مهمين: هل `95%` معناها إننا حافظنا على `95%` من المعلومات؟ وهل `PCA` يضمن دايماً دقة أعلى؟",
        watchOut: "الفخ موجود في الاختيار اللي جاب الرقم `95%` صح لكنه استنتج منه إن التباين المحفوظ `95%` وإن الدقة مضمونة!"
      },
      whyEn: "Slide 37 computes Reduction = ((1000 − 50) / 1000) × 100 = 95%, and warns explicitly: (1) reducing the number of features by 95% does NOT automatically mean we retain 95% of the information (that depends on explained variance), and (2) PCA does NOT guarantee better accuracy — we must experiment on unseen test data.",
      explanationAr: {
        questionExplain: "السؤال بيختبر الحساب العددي والتحذيرين المنهجيين في `Slide 37` حول تقليل الأبعاد بـ `PCA`.",
        summary: "الاختيار الصحيح هو (B): نسبة تخفيض عدد الخصائص هي `(1000 − 50) / 1000 × 100 = 95%`، ولكن هذا لا يعني أبداً الاحتفاظ بـ `95%` من المعلومات (فذلك يقاس بالتباين المُفسَّر `Explained variance`)، كما لا يضمن ارتفاع دقة التصنيف دون تجربة على بيانات اختبار غير مرئية.",
        details: [
          "القانون (`Slide 37`): `Reduction = (1000 − 50) / 1000 × 100 = 950 / 1000 × 100 = 95%`.",
          "التحذير الأول: نسبة تقليل عدد الخصائص تقيس ضغط الحجم فقط، أما مقدار المعلومات المحفوظة فيُحدَّد من مجموع `pca.explained_variance_ratio_`.",
          "التحذير الثاني: عندما سألت `Slide 37` «هل يضمن `PCA` دقة تصنيف أفضل؟» كانت الإجابة الصريحة `No`؛ يجب تجربة أعداد مختلفة من المكوّنات وتقييمها على بيانات غير مرئية."
        ],
        whyOthersWrong: "• الاختيار (A): حسب نسبة المكوّنات المتبقية (`50/1000 = 5%`) بدلاً من نسبة التخفيض (`95%`) وادّعى ضمان الدقة.\n• الاختيار (C): وقعَ بالضبط في الفخ الذي حذّرت منه `Slide 37` بمساواة نسبة التخفيض بنسبة التباين المحفوظ وضمان تحسّن `SVM`.\n• الاختيار (D): خطأ حسابي (`50%` بدل `95%`) وتعميم خاطئ عن إزالة فرط التخصيص دائماً."
      }
    },
    {
      num: 41,
      type: "mcq",
      questionEn: "A student runs `X_pca = pca.fit_transform(X_flat)` on all `400` ORL images BEFORE calling `train_test_split`, arguing this makes training and test features consistent. According to the five practical rules on `Slide 50`, why is this wrong and what is the correct practice?",
      options: {
        A: "It is actually recommended whenever `stratify=y` is enabled in `train_test_split`",
        B: "It is wrong only because Scikit-learn throws a runtime crash if `PCA` receives 400 rows",
        C: "It is wrong only if `n_components` exceeds 50, otherwise fitting before splitting has zero effect",
        D: "It violates Rule 1 ('Never fit PCA on the complete dataset before splitting it') by leaking statistical information from test images into PCA; the correct practice is to split first, call `fit_transform()` on training data only, call `transform()` on test data, test multiple component counts, and compare Accuracy and Macro F1 rather than explained variance alone"
      },
      answer: "D",
      hintAr: {
        questionExplain: "طالب طبّق `pca.fit_transform(X_flat)` على الـ `400` صورة كلها قبل التقسيم عشان يوحّد الخصائص. السؤال عايزك تحدّد ليه ده غلط حسب القواعد العملية الخمس في `Slide 50` وإيه البديل الصح.",
        conceptClue: "راجع قائمة `Important practical notes` المرقّمة من `1` لـ `5` في أسفل `Slide 50`: القاعدة الأولى بتمنع إيه، والتانية والتالتة بيحددوا استخدام `fit_transform` ضد `transform`، والخامسة بتقارن بإيه غير التباين؟",
        watchOut: "مكتبة `Scikit-learn` مش هتطلّع خطأ برمجي (`Crash`) لو عملت `fit` قبل التقسيم — لكن ده بيسبّب خطأ علمي خطير اسمه تسريب البيانات (`Data leakage`)!"
      },
      whyEn: "Slide 50 lists 5 practical notes: (1) Never fit PCA on the complete dataset before splitting (prevents data leakage), (2) Use fit_transform() on training data, (3) Use only transform() on test data, (4) Experiment with different component counts, and (5) Compare classification accuracy and macro F1, not explained variance alone.",
      explanationAr: {
        questionExplain: "السؤال بيختبر القواعد العملية الخمس الذهبية لتطبيق `PCA` بدون تسريب بيانات في `Slide 50`.",
        summary: "الاختيار الصحيح هو (D): تدريب `PCA` قبل التقسيم يخالف القاعدة الأولى في `Slide 50` ويسبّب تسريب بيانات (`Data leakage`) من صور الاختبار إلى متوسط ومحاور `PCA`؛ والمنهج الصحيح هو التقسيم أولاً ثم `fit_transform()` للتدريب و `transform()` للاختبار مع تجربة عدة أعداد مكوّنات ومقارنة `Accuracy` و `Macro F1`.",
        details: [
          "القاعدة `1`: لا تدرّب `PCA` أبداً على كامل مجموعة البيانات قبل تقسيمها (`Never fit PCA on the complete dataset before splitting it`).",
          "القاعدتان `2` و `3`: استخدم `fit_transform()` على `X_train` فقط، واستخدم `transform()` فقط على `X_test` لضمان اتساق الفضاء دون تسريب.",
          "القاعدتان `4` و `5`: جرّب أعداداً مختلفة من المكوّنات (مثل `50` و `100` و `150`)، وقارن `Accuracy` و `Macro F1` وليس `Explained variance` وحدها."
        ],
        whyOthersWrong: "• الاختيار (A): المعامل `stratify=y` لا يمنع تسريب البيانات إذا حدث `PCA.fit` قبل التقسيم.\n• الاختيار (B): `Scikit-learn` لن تنهار برمجياً، بل ستعمل بصمت وتنتج تقييماً مضلّلاً بسبب التسريب.\n• الاختيار (C): التسريب يحدث عند أي قيمة لـ `n_components` متى دخلت صور الاختبار في مرحلة `fit`."
      }
    },
    {
      num: 42,
      type: "mcq",
      questionEn: "Geometrically (`Slide 39`), how are `PC1` and `PC2` oriented relative to each other, and in the `Slide 42` solved problem (`PC1 = 60%`, `PC2 = 25%`, `PC3 = 10%`, `PC4 = 5%`), what are the cumulative explained variances for keeping the first `2` and first `3` components?",
      options: {
        A: "`PC1` captures maximum variance (`λ₁`) and `PC2` is perpendicular (orthogonal) to `PC1` capturing the next largest variance (`λ₂`); cumulative variance is `85%` for 2 components and `95%` for 3 components",
        B: "`PC1` and `PC2` are parallel axes capturing identical variance; cumulative variance is `35%` for 2 components and `25%` for 3 components",
        C: "`PC1` captures the smallest variance and `PC2` is at a 45° angle; cumulative variance is `60%` for 2 components and `85%` for 3 components",
        D: "`PC2` captures more variance than `PC1`; cumulative variance is `15%` for 2 components and `5%` for 3 components"
      },
      answer: "A",
      hintAr: {
        questionExplain: "السؤال بيربط بين العلاقة الهندسية بين `PC1` و `PC2` في `Slide 39` وبين حساب التباين التراكمي (`Cumulative explained variance`) في المسألة المحلولة بـ `Slide 42` (`PC1=60%, PC2=25%, PC3=10%, PC4=5%`).",
        conceptClue: "افتكر شكل المحورين المتعامدين في `Slide 39` (`λ₁` و `λ₂`)، واجمع نسب أول مكوّنين (`60% + 25%`) ثم أول ثلاثة مكوّنات (`60% + 25% + 10%`).",
        watchOut: "تأكّد إنك بتجمع النسب مش بتطرحها، وإن `PC1` هو دايماً الاتجاه صاحب أكبر تباين و `PC2` عمودي عليه!"
      },
      whyEn: "Slide 39 defines PC1 as the direction of maximum variance (λ₁) and PC2 as perpendicular (orthogonal) capturing the next largest variance (λ₂). Slide 42 computes cumulative explained variance: 60% + 25% = 85% for 2 components, and 60% + 25% + 10% = 95% for 3 components.",
      explanationAr: {
        questionExplain: "السؤال بيختبر العلاقة الهندسية بين المكوّنات الرئيسية (`Slide 39`) وحساب التباين المُفسَّر التراكمي (`Slide 42`).",
        summary: "الاختيار الصحيح هو (A): يلتقط `PC1` اتجاه أقصى تباين (`λ₁`) ويكون `PC2` عمودياً عليه (`Perpendicular / Orthogonal`) ليلتقط أكبر تباين متبقٍّ (`λ₂`)، وفي مسألة `Slide 42` يكون التباين التراكمي `85%` لأول مكوّنين و `95%` لأول ثلاثة مكوّنات.",
        details: [
          "العلاقة الهندسية (`Slide 39`): `PC1 ⟂ PC2` (متعامدان)، وترتيب التباين دائماً `λ₁ ≥ λ₂ ≥ ...`.",
          "التباين التراكمي لأول مكوّنين (`Slide 42`): `60% + 25% = 85%`.",
          "التباين التراكمي لأول ثلاثة مكوّنات (`Slide 42`): `60% + 25% + 10% = 95%` (وجميع الأربعة تساوي `100%`)."
        ],
        whyOthersWrong: "• الاختيار (B): المحوران متعامدان وليسا متوازيين، وحسبَ فرق النسب (`60 − 25 = 35`) بدل جمعها.\n• الاختيار (C): `PC1` يلتقط أكبر تباين لا أصغره، والزاوية `90°` لا `45°`، والقيمتان مزاحتان.\n• الاختيار (D): الترتيب تنازلي دائماً (`PC1 ≥ PC2`)، والقيمتان تمثلان التباين المفقود لا المحتفظ به."
      }
    },
    {
      num: 43,
      type: "mcq",
      questionEn: "When running Haar Cascade face detection in OpenCV (`Slides 53, 55–56`), how is the pre-trained model loaded and verified, how does the cascade reject background regions, and what does `cv2.rectangle(img, (x, y), (x + w, y + h), (0, 255, 0), 2)` draw?",
      options: {
        A: "Loads `orl_svm.xml`, checks `face_cascade.full()`, runs PCA on every pixel, and draws a red filled circle of radius 2",
        B: "Loads `cv2.data.haarcascades + \"haarcascade_frontalface_default.xml\"` via `cv2.CascadeClassifier(...)` and verifies with `face_cascade.empty()`; a sequence of classifiers evaluates Haar-like features and rejects non-face background regions early; `cv2.rectangle` draws a green (`BGR=(0,255,0)`) bounding box of thickness `2` from top-left `(x, y)` to bottom-right `(x+w, y+h)`",
        C: "Loads `att_faces.csv`, verifies with `len(faces) == 40`, and draws a blue box using `(x+h, y+w)` as the bottom-right corner",
        D: "Trains a new Viola–Jones detector from scratch on `classroom.jpg` and saves green rectangles into `y_train`"
      },
      answer: "B",
      hintAr: {
        questionExplain: "السؤال بيختبر تفاصيل تنفيذ `Haar Cascade` في `OpenCV` (`Slides 53, 55–56`): اسم ملف الـ `XML` الجاهز ودالة التأكد من تحميله، وطريقة عمل سلسلة المصنّفات، ومعنى معاملات `cv2.rectangle`.",
        conceptClue: "راجع كود `Slide 55` (اسم الملف `haarcascade_frontalface_default.xml` وفحص `empty()`) وكود `Slide 56` (الركن العلوي الأيسر `(x, y)` والسفلي الأيمن `(x+w, y+h)` واللون `(0, 255, 0)` في نظام `BGR` والسُمك `2`).",
        watchOut: "افتكر إن `OpenCV` بتشتغل بنظام `BGR` يعني `(0, 255, 0)` هو اللون الأخضر (`Green`)، وإن الإحداثي السفلي الأيمن هو `(x + w, y + h)` مش `(x + h, y + w)`!"
      },
      whyEn: "Slides 53 and 55–56 load `cv2.data.haarcascades + \"haarcascade_frontalface_default.xml\"` with `cv2.CascadeClassifier` and check `face_cascade.empty()`, evaluate Haar-like features through a sequence of classifiers that reject non-face regions quickly, and draw a green (BGR 0,255,0) rectangle of border thickness 2 from (x, y) to (x+w, y+h).",
      explanationAr: {
        questionExplain: "السؤال بيختبر الإلمام العملي بتحميل واستخدام كاشف `Haar Cascade` ورسم مربعات الوجوه في `OpenCV` (`Slides 53, 55–56`).",
        summary: "الاختيار الصحيح هو (B): يتم تحميل الملف الجاهز `haarcascade_frontalface_default.xml` عبر `cv2.CascadeClassifier` والتحقق بـ `face_cascade.empty()`، ثم تفحص سلسلة المصنّفات خصائص `Haar-like` وترفض مناطق الخلفية بسرعة، وترسم `cv2.rectangle` مستطيلاً أخضر (`BGR = (0, 255, 0)`) بسُمك `2` من `(x, y)` إلى `(x + w, y + h)`.",
        details: [
          "التحميل والتحقق (`Slide 55`): `face_cascade = cv2.CascadeClassifier(cv2.data.haarcascades + \"haarcascade_frontalface_default.xml\")` مع فحص `if face_cascade.empty():` للتأكد من نجاح التحميل.",
          "آلية عمل الـ `Cascade` (`Slide 53`): فحص مناطق الصورة وحساب خصائص `Haar-like` وتمريرها عبر سلسلة مصنّفات تستبعد فوراً مناطق الخلفية غير الشبيهة بالوجه.",
          "رسم الإطار (`Slide 56`): `cv2.rectangle(img, (x, y), (x + w, y + h), (0, 255, 0), 2)` ثم التحويل عبر `cv2.COLOR_BGR2RGB` قبل العرض في `Matplotlib`."
        ],
        whyOthersWrong: "• الاختيار (A): لا يوجد ملف `orl_svm.xml` ولا دالة `full()`، ولا ترسم `cv2.rectangle` دائرة حمراء.\n• الاختيار (C): أخطأ في اسم الملف ولون `BGR` (الأزرق هو `(255,0,0)` وليس `(0,255,0)`) وقلب `w` و `h` في الركن السفلي.\n• الاختيار (D): نحن نستخدم كاشفاً مدرّباً مسبقاً (`Pre-trained`) لا ندرّبه من الصفر على صورة فصل واحدة."
      }
    },
    {
      num: 44,
      type: "mcq",
      questionEn: "When extracting and saving individual face ROIs from a classroom photo (`Slides 59–61`), what are the four corners of a bounding box `(x, y, w, h)`, which NumPy slice extracts the ROI, and how does the script save the crops to disk?",
      options: {
        A: "Slice `face = gray[x:x+w, y:y+h]`; saved via `pd.to_csv(\"detected_faces/face.jpg\")`",
        B: "Corners are `(y, x)` to `(w, h)`; slice `face = gray[y:h, x:w]`; saved only after PCA transformation",
        C: "Corners are `(x, y)`, `(x+w, y)`, `(x, y+h)`, and `(x+w, y+h)`; ROI slice is `face = gray[y:y+h, x:x+w]` (`[rows, cols]`); folders are created with `os.makedirs(\"detected_faces\", exist_ok=True)` and saved via `cv2.imwrite(f\"{output_folder}/face_{i+1}.jpg\", face)`",
        D: "Slice `face = img[0:92, 0:112]` for every student; saved via `plt.savefig` without cropping"
      },
      answer: "C",
      hintAr: {
        questionExplain: "السؤال بيختبر تفاصيل قصّ وحفظ مناطق الوجوه المكتشفة (`ROI`) في `Slides 59–61`: الإحداثيات الأربعة لأركان المربع، وسطر `NumPy slicing` الصحيح، وكود إنشاء مجلد `detected_faces` وحفظ الصور `face_1.jpg..`.",
        conceptClue: "راجع الرسم التوضيحي في `Slide 59` (الأركان الأربعة وسطر `gray[y:y+h, x:x+w]`) وكود الحفظ في `Slide 61` (`os.makedirs` و `cv2.imwrite`).",
        watchOut: "احذر من خطأين متكررين: عكس `[y:y+h, x:x+w]` إلى `[x:x+w, y:y+h]`، أو كتابة `[y:h, x:w]` بدون إضافة `y` و `x`!"
      },
      whyEn: "Slide 59 diagrams the four corners (x, y), (x+w, y), (x, y+h), and (x+w, y+h) and specifies `face = gray[y:y+h, x:x+w]`; Slide 61 creates `detected_faces` via `os.makedirs(output_folder, exist_ok=True)` and writes each crop with `cv2.imwrite(f\"{output_folder}/face_{i+1}.jpg\", face)`.",
      explanationAr: {
        questionExplain: "السؤال بيختبر إتقانك لاستخلاص وحفظ الوجوه المقصوصة (`ROI`) في `OpenCV` و `NumPy` (`Slides 59–61`).",
        summary: "الاختيار الصحيح هو (C): أركان المستطيل الأربعة هي `(x, y)` و `(x+w, y)` و `(x, y+h)` و `(x+w, y+h)`، والقص الصحيح في `NumPy` هو `face = gray[y:y+h, x:x+w]`، ويتم إنشاء مجلد الحفظ بـ `os.makedirs(\"detected_faces\", exist_ok=True)` وحفظ الصور بـ `cv2.imwrite` بأسماء `face_1.jpg`، `face_2.jpg`، إلخ.",
        details: [
          "الأركان الأربعة (`Slide 59`): علوي أيسر `(x, y)`، علوي أيمن `(x+w, y)`، سفلي أيسر `(x, y+h)`، وسفلي أيمن `(x+w, y+h)`.",
          "قاعدة القص (`Slides 59–62`): `face = gray[y:y+h, x:x+w]` لأن `NumPy` تفهرس الصور بـ `[rows, columns] = [height, width]`.",
          "حفظ الصور (`Slide 61`): `os.makedirs(output_folder, exist_ok=True)` يمنع حدوث خطأ إذا كان المجلد موجوداً مسبقاً، ثم `cv2.imwrite(f\"{output_folder}/face_{i+1}.jpg\", face)` ينتج `detected_faces/face_1.jpg`..`face_4.jpg`."
        ],
        whyOthersWrong: "• الاختيار (A): عكسَ فهرسة `NumPy` (`[x:x+w, y:y+h]` خطأ) واستخدم `pd.to_csv` لحفظ صورة `JPG`!\n• الاختيار (B): سطر `gray[y:h, x:w]` خاطئ تماماً (قد يخرج مصفوفة فارغة إذا كانت `x > w`)، والحفظ يتم للصور المقصوصة قبل `PCA`.\n• الاختيار (D): قصّ الزاوية `[0:92, 0:112]` يتجاهل إحداثيات الوجه المكتشف تماماً."
      }
    },
    {
      num: 45,
      type: "mcq",
      questionEn: "Inspect the `preprocess_face(face)` helper function on `Slide 65` and the practical notes on `Slides 63 & 67`. What exact sequence does `preprocess_face(face)` perform, and why does `Slide 67` emphasize matching training and camera pipelines?",
      options: {
        A: "If `len(face.shape) == 3`, it converts BGR to grayscale; then resizes via `cv2.resize(face, (92, 112))`, normalizes via `face.astype(\"float32\") / 255.0`, and flattens to shape `(10304,)` before applying the previously fitted PCA — and training images should undergo the same detection, cropping, and normalization pipeline as webcam images for reliable real-world recognition",
        B: "It checks `len(face.shape) == 1` to convert grayscale to RGB, multiplies pixel intensities by `255.0`, and calls `pca.fit_transform()` on every single webcam face",
        C: "It skips resizing so each face keeps its original Haar bounding-box width and height, and assumes an ORL-trained model always works identically on live webcam frames",
        D: "It applies `K-Means` inside `preprocess_face`, converts values to integers `0..255`, and returns a `(92, 112, 3)` tensor"
      },
      answer: "A",
      hintAr: {
        questionExplain: "السؤال بيختبر تفاصيل دالة `preprocess_face(face)` في `Slide 65` مع التحذير العملي في `Slides 63 & 67` حول تطابق خطوات التدريب مع صور الكاميرا.",
        conceptClue: "تتبّع السطور الأربعة جوا `preprocess_face(face)` في `Slide 65` بالترتيب: فحص `len(face.shape) == 3` ← `cv2.resize` ← القسمة على `255.0` بـ `float32` ← `flatten()`، ثم تذكّر ملاحظة `Slide 67` التقنية.",
        watchOut: "انتبه لنوع البيانات (`float32 / 255.0`) والشكل النهائي `(10304,)` وضرورة استخدام `PCA` المدرَّب مسبقاً (`transform`) وليس `fit_transform` على كل وجه جديد!"
      },
      whyEn: "Slide 65 implements preprocess_face(face): (1) convert BGR2GRAY if len(face.shape)==3, (2) cv2.resize(face, (92, 112)), (3) face.astype(\"float32\") / 255.0, (4) face.flatten() yielding shape (10304,), followed by the fitted PCA transformation; Slides 63 & 67 stress matching detection, cropping, and normalization between training and camera images.",
      explanationAr: {
        questionExplain: "السؤال بيختبر خطوات تجهيز الوجه المكتشف في دالة `preprocess_face(face)` (`Slide 65`) وتوافقها مع مرحلة `PCA` والتشغيل الواقعي (`Slides 63 & 67`).",
        summary: "الاختيار الصحيح هو (A): تفحص الدالة إن كانت الصورة ثلاثية القنوات (`len(face.shape) == 3`) لتحويلها للرمادي، ثم تغيّر حجمها إلى `(92, 112)` وتطبّعها كـ `float32 / 255.0` وتسطّحها إلى `(10304,)` قبل تمريرها إلى `PCA` المدرَّب، وتؤكّد `Slide 67` على توحيد خطوات الاكتشاف والقص والتطبيع بين صور التدريب والكاميرا.",
        details: [
          "التحويل الشرطي (`Slide 65`): `if len(face.shape) == 3: face = cv2.cvtColor(face, cv2.COLOR_BGR2GRAY)` لمعالجة الصور الملونة بأمان دون كسر الصور الرمادية.",
          "الخطوات الثلاث التالية: `cv2.resize(face, (92, 112))` ← `face.astype(\"float32\") / 255.0` ← `face_vector = face.flatten()` فينتج متجه شكله `(10304,)`.",
          "الربط مع الواقع (`Slides 63 & 67`): يُمرَّر المتجه على نفس `PCA` المدرَّب (`Apply the previously fitted PCA`)، ولضمان أداء واقعي موثوق يجب معالجة صور التدريب بنفس آلية الاكتشاف والقص والتطبيع المستخدمة في الكاميرا."
        ],
        whyOthersWrong: "• الاختيار (B): عكسَ كل العمليات (حوّل للـ `RGB` وضرب في `255` وعمل `fit_transform` على وجه واحد جديد، وهذا خاطئ تماماً).\n• الاختيار (C): عدم توحيد المقاس يكسّر طول متجه الخصائص (`10,304`)، وافتراض نجاح نموذج `ORL` على الكاميرا مباشرةً يناقض `Slide 63`.\n• الاختيار (D): لا يوجد `K-Means` داخل `preprocess_face` ولا تُرجع مصفوفة ملونة ثلاثية القنوات."
      }
    },
    {
      num: 46,
      type: "mcq",
      questionEn: "When tuning hyperparameters such as `K in [1, 3, 5, 7, 9]` for K-NN (`Slide 74`) or `C` and `gamma` for SVM (`Slide 83`), which dataset split MUST be used to choose the best hyperparameter values, and why?",
      options: {
        A: "The final test set (`X_test_pca, y_test`), because maximizing test accuracy guarantees unbiased generalization",
        B: "A single student's folder (`s1`), because tuning on one class generalizes automatically to all 40 classes",
        C: "Unlabeled webcam frames without ground-truth identities, because hyperparameter tuning is always unsupervised",
        D: "A validation set or cross-validation on the training data — NEVER the final test set — so the test set remains an unbiased benchmark of performance on truly unseen faces"
      },
      answer: "D",
      hintAr: {
        questionExplain: "السؤال بيختبر قاعدة منهجية أساسية اتكررت في `Slide 74` (ضبط `K` في `K-NN`) وفي `Slide 83` (مقارنة المصنّفات): أنهي بيانات لازم نستخدمها لاختيار أفضل قيم للمعاملات الفائقة (`Hyperparameters`) وليه؟",
        conceptClue: "فرّق بين التلات مجموعات في تعلّم الآلة: التدريب (`Training`) لتعلّم الأوزان، والتحقق (`Validation / Cross-validation`) لضبط المعاملات واختيار النموذج، والاختبار النهائي (`Test set`) للتقييم المحايد فقط!",
        watchOut: "رغم إن كود `Slide 74` التوضيحي البسيط جرب `k` على `X_test_pca` كمثال سريع، إلا إن مربع `Discussion` جنبه مباشرة و `Slide 83` حذّروا صراحةً من اختيار أفضل `K` أو نموذج بناءً على الـ `Test set`!"
      },
      whyEn: "Slide 74 explicitly notes 'The best K should be selected using validation data, not the test set', and Slide 83 repeats 'Use validation or cross-validation to tune parameters. Do not use the test set to select the best model' so the test set stays an unbiased evaluation of unseen performance.",
      explanationAr: {
        questionExplain: "السؤال بيختبر الالتزام الصارم بمنهجية ضبط المعاملات الفائقة (`Hyperparameter tuning`) في `Slides 74 & 83`.",
        summary: "الاختيار الصحيح هو (D): يجب ضبط المعاملات مثل `K` و `C` و `gamma` باستخدام مجموعة تحقق (`Validation set`) أو التحقق المتقاطع (`Cross-validation`) على بيانات التدريب، وعدم استخدام `Test set` أبداً لاختيار أفضل نموذج حتى تبقى مقياساً محايداً للتعميم على بيانات غير مرئية.",
        details: [
          "تحذير `Slide 74`: «يجب اختيار أفضل قيمة لـ `K` باستخدام بيانات التحقق (`Validation data`)، لا مجموعة الاختبار (`Test set`)».",
          "تحذير `Slide 83`: «استخدم `Validation` أو `Cross-validation` لضبط المعاملات؛ لا تستخدم الـ `Test set` لاختيار أفضل نموذج».",
          "لماذا؟ لأن تكرار تعديل المعاملات حتى ترتفع الدقة على `Test set` يسرّب معلومات الاختبار لقرار اختيار النموذج ويجعل النتيجة متفائلة بشكل زائف."
        ],
        whyOthersWrong: "• الاختيار (A): تعظيم الدقة على الـ `Test set` يفسد حياديتها وممنوع صراحةً في `Slides 74 & 83`.\n• الاختيار (B): مجلد طالب واحد (`s1`) لا يحتوي إلا على فئة واحدة ويستحيل ضبط مصنّف من `40` فئة عليه.\n• الاختيار (C): ضبط دقة التصنيف و `Macro F1` يتطلب تسميات حقيقية (`Ground-truth labels`) في بيانات التحقق."
      }
    },
    {
      num: 47,
      type: "mcq",
      questionEn: "In Bayes' theorem for probabilistic face classification (`Slides 75–78`), `P(y | X) = (P(X | y) × P(y)) / P(X)`, why can the evidence term `P(X)` be ignored when selecting the most probable student (`argmax`), and what class parameters does `GaussianNB` estimate for each feature?",
      options: {
        A: "`P(X)` is always equal to `0`; `GaussianNB` estimates the Manhattan distance and margin width",
        B: "`P(X)` changes dramatically across student classes; `GaussianNB` estimates only the K nearest neighbors",
        C: "`P(X)` is constant across all student classes for a given input face `X` so it does not change which class maximizes the posterior; `GaussianNB` estimates the per-class mean `μ_C` and variance `σ_C²` to evaluate the Gaussian PDF `P(x | C)`",
        D: "`P(X)` equals the confusion matrix trace; `GaussianNB` estimates Haar-like integral features"
      },
      answer: "C",
      hintAr: {
        questionExplain: "في نظرية بايز (`Slide 75`) وصيغة `GaussianNB` (`Slide 77`)، السؤال بيسأل حاجتين: ليه بنقدر نتجاهل المقام `P(X)` لما نختار الطالب صاحب أعلى احتمال (`argmax`)، وإيه المعاملات الإحصائية اللي `GaussianNB` بيقدّرها لكل فئة؟",
        conceptClue: "بُص على الملاحظة الصفراء الصغيرة في رسم `Slide 75` فوق سهم `Multiply prior × likelihood`: `P(X) is constant across classes → ignore for argmax`! وبُص على رموز قانون `Gaussian PDF` في `Slide 77`.",
        watchOut: "افتكر الفرق بين حساب الاحتمال الحقيقي (بنقسّم/نطبّع على المجموع عشان الاحتمالات تساوي `1`) وبين مجرد اختيار أكبر فئة (`argmax`) حيث المقام الثابت `P(X)` لا يغيّر الترتيب!"
      },
      whyEn: "Slide 75 notes that P(X) (evidence) is constant across classes for a fixed face X and can be ignored for argmax (while normalizing across classes produces probabilities via predict_proba). Slide 77 defines GaussianNB's PDF P(x|C) = (1/√(2πσ_C²)) exp(−(x−μ_C)²/(2σ_C²)), parameterized by per-class mean μ_C and variance σ_C².",
      explanationAr: {
        questionExplain: "السؤال بيختبر فهمك لتفاصيل نظرية بايز في `Slide 75` ومعادلة الكثافة الغاوسية في `Slide 77`.",
        summary: "الاختيار الصحيح هو (C): الحد `P(X)` (الدليل `Evidence`) ثابت عبر جميع فئات الطلاب لنفس الوجه المدخل `X` ولذلك لا يغيّر الفئة صاحبة القيمة العظمى (`argmax`)، ويقدّر `GaussianNB` المتوسط `μ_C` والتباين `σ_C²` لكل خاصية داخل كل فئة لحساب `P(x | C)`.",
        details: [
          "في رسم `Slide 75`: المراحل هي حساب `Prior P(y)` ← حساب `Likelihood P(X|y)` ← ضرب `Prior × Likelihood` (حيث `P(X)` ثابت لكل الفئات فيُتجاهل في الـ `argmax`) ← التطبيع عبر الفئات لإخراج `predict_proba()`.",
          "في معادلة `Slide 77`: لكل خاصية مستمرة `x` وفئة `C` يُحسب `P(x | C) = (1 / sqrt(2π σ_C²)) * exp(-(x - μ_C)² / (2 σ_C²))` باستخدام المتوسط `μ_C` والتباين `σ_C²` المقدّرين من بيانات التدريب.",
          "ورغم أن البكسلات مترابطة في الوجوه الحقيقية (`Slide 76`)، يظل `GaussianNB` مصنّفاً أساسياً (`Baseline`) سريعاً ومفيداً للمقارنة."
        ],
        whyOthersWrong: "• الاختيار (A): لو كان `P(X) = 0` لكانت القسمة غير معرّفة، ومسافة مانهاتن والهامش لا تخصان `GaussianNB`.\n• الاختيار (B): `P(X)` لا يعتمد على الفئة `y` أصلاً (فهو ثابت عبر كل الفئات)، و `K nearest neighbors` تخص `K-NN`.\n• الاختيار (D): لا علاقة لـ `P(X)` بقطر مصفوفة الالتباس ولا لـ `GaussianNB` بخصائص `Haar-like`."
      }
    },
    {
      num: 48,
      type: "mcq",
      questionEn: "Comparing Linear SVM versus Nonlinear RBF-kernel SVM and tuning the penalty parameter `C` (`Slides 81–82`), which statement is accurate?",
      options: {
        A: "Linear SVM uses a curved boundary through a kernel, while RBF SVM forces a straight hyperplane; small `C` causes overfitting",
        B: "Linear SVM uses a straight decision boundary, whereas Nonlinear RBF SVM (`kernel=\"rbf\"`) creates a flexible nonlinear boundary suitable when face features and identities are not linearly separable; small `C` allows more training errors with stronger regularization, whereas large `C` penalizes training errors more strongly and may overfit",
        C: "Both Linear SVM and RBF SVM ignore training errors completely when `C = 10`, and `gamma=\"scale\"` disables the RBF kernel",
        D: "Large `C` produces stronger regularization and wider margins, whereas small `C` forces zero training errors on every face"
      },
      answer: "B",
      hintAr: {
        questionExplain: "السؤال بيختبر المقارنة بين `Linear SVM` و `Nonlinear SVM (RBF kernel)` في `Slide 81` وتأثير المعامل `C` (صغير مقابل كبير) في `Slide 82`.",
        conceptClue: "افتكر الرسمين جنباً إلى جنب في `Slide 81` (خط مستقيم ضد دائرة مرنة بـ `RBF`) والنقطتين في أسفل `Slide 82` عن `Small C` و `Large C`.",
        watchOut: "ركز جداً في اتجاه `C`: كل ما `C` كبرت كل ما العقوبة على أخطاء التدريب اشتدّت (تنظيم أضعف وخطر `Overfitting` أعلى)، وكل ما `C` صغرت كل ما التنظيم بقى أقوى!"
      },
      whyEn: "Slide 81 contrasts Linear SVM (straight decision boundary) with Nonlinear SVM (flexible boundary via RBF kernel for non-linearly separable face features). Slide 82 defines Small C as allowing more training errors with stronger regularization, and Large C as penalizing training errors more strongly with overfitting risk.",
      explanationAr: {
        questionExplain: "السؤال بيختبر فهمك لدور نواة `RBF` ومعامل العقوبة `C` في مصنّف `SVM` (`Slides 81–82`).",
        summary: "الاختيار الصحيح هو (B): يستخدم `Linear SVM` حدّاً مستقيماً، بينما يتيح `RBF kernel` حدّ قرار غير خطي مرن لخصائص الوجوه التي قد لا تكون قابلة للفصل الخطي؛ وتسمح `C` الصغيرة بمزيد من أخطاء التدريب مع تنظيم أقوى، بينما تشدّد `C` الكبيرة العقوبة على أخطاء التدريب وقد تؤدي إلى `Overfitting`.",
        details: [
          "في `Slide 81`: نبدأ بنواة `RBF` (`kernel=\"rbf\"`) لأن العلاقة بين خصائص الوجوه والهويات قد لا تكون قابلة للفصل الخطي بخط أو مستوى مستقيم.",
          "في `Slide 82`: `Small C` ← أخطاء تدريب مسموحة أكثر + تنظيم أقوى (`Stronger regularization`)؛ `Large C` ← عقوبة أشد على أخطاء التدريب + احتمال أعلى لفرط التخصيص (`May overfit`).",
          "المعامل `gamma=\"scale\"`: يحدّد قيمة `gamma` تلقائياً بناءً على تباين الخصائص وعددها."
        ],
        whyOthersWrong: "• الاختيار (A): عكسَ تماماً تعريف `Linear SVM` و `RBF SVM` وتأثير `Small C`.\n• الاختيار (C): `C = 10` يفرض عقوبة معتبرة على أخطاء التدريب لا يتجاهلها، و `gamma=\"scale\"` يضبط نواة `RBF` لا يعطّلها.\n• الاختيار (D): عكسَ تأثير `Large C` و `Small C` تماماً."
      }
    },
    {
      num: 49,
      type: "mcq",
      questionEn: "When visualizing a face recognition classifier's `confusion_matrix(y_test, y_pred)` via `sns.heatmap(cm, annot=True, fmt=\"d\", cmap=\"Blues\")` (`Slides 86–87`), what do the main diagonal, off-diagonal cells, a row with many off-diagonal values, and `fmt=\"d\"` respectively indicate?",
      options: {
        A: "Main diagonal = classification errors; off-diagonal = correct predictions; `fmt=\"d\"` prints percentages with decimals",
        B: "Rows = predicted students; columns = actual students; `fmt=\"d\"` deletes empty rows from the matrix",
        C: "Main diagonal = PCA eigenvalues; off-diagonal = Euclidean distances to Unknown faces; `fmt=\"d\"` draws bounding boxes",
        D: "Strong main diagonal = many correct predictions (`Actual == Predicted`); large off-diagonal values = confusion between students; a row with many off-diagonal values = a student whose images are frequently misclassified; `fmt=\"d\"` formats each annotated cell count as an integer"
      },
      answer: "D",
      hintAr: {
        questionExplain: "السؤال بيسأل عن قراءة الخريطة الحرارية لمصفوفة الالتباس (`Confusion Matrix Heatmap`) في `Slides 86–87` ومعنى المعامل `fmt=\"d\"` في `seaborn.heatmap`.",
        conceptClue: "راجع النقاط التلاتة في `Slide 87` تحت الرسم (`Strong diagonal`، و `Large values outside the diagonal`، و `A row with many off-diagonal values`)، وافتكر إن حرف `d` في تنسيق `Python` اختصار لعدد صحيح (`Decimal integer`).",
        watchOut: "تأكّد من محور الصفوف والأعمدة في كود `Slide 87`: `ylabel=\"Actual Student\"` (الصفوف) و `xlabel=\"Predicted Student\"` (الأعمدة)!"
      },
      whyEn: "Slides 86–87 specify: rows = actual students, columns = predicted students, strong main diagonal = many correct predictions, large off-diagonal values = confusion between students, a row with many off-diagonal values = a frequently misclassified student, and `fmt=\"d\"` annotates integer counts.",
      explanationAr: {
        questionExplain: "السؤال بيختبر فهمك لتفسير مصفوفة الالتباس والخريطة الحرارية `sns.heatmap` في `Slides 86–87`.",
        summary: "الاختيار الصحيح هو (D): القطر الرئيسي القوي يدل على كثرة التنبؤات الصحيحة، والقيم الكبيرة خارج القطر تدل على الالتباس بين الطلاب، والصف الممتلئ بقيم خارج القطر يكشف طالباً تتكرر أخطاء تصنيف صوره، ويعرض المعامل `fmt=\"d\"` الأعداد داخل الخلايا كأعداد صحيحة.",
        details: [
          "دلالات الخريطة الحرارية (`Slide 87`): `Strong diagonal` = تنبؤات صحيحة كثيرة؛ `Off-diagonal values` = التباس (`Confusion`) بين طالب وآخر؛ `Row with many off-diagonal values` = طالب يُخطئ النظام كثيراً في التعرّف عليه.",
          "تسمية المحاور في الكود (`Slide 87`): `plt.ylabel(\"Actual Student\")` للصفوف و `plt.xlabel(\"Predicted Student\")` للأعمدة.",
          "تنسيق العرض: `annot=True` يكتب الرقم داخل كل خلية، و `fmt=\"d\"` يعرضه كعدد صحيح (`Integer`) دون كسور عشرية، و `cmap=\"Blues\"` يلوّنه بتدرج أزرق."
        ],
        whyOthersWrong: "• الاختيار (A): عكسَ دلالة القطر الرئيسي وما خارجه، و `fmt=\"d\"` للأعداد الصحيحة لا النسب العشرية.\n• الاختيار (B): عكسَ الصفوف والأعمدة (`Rows = Actual`, `Columns = Predicted`) وأخطأ في وظيفة `fmt=\"d\"`.\n• الاختيار (C): مصفوفة الالتباس تحتوي على أعداد تنبؤات الفئات لا قيم `PCA` الذاتية ولا مسافات `Unknown`."
      }
    },
    {
      num: 50,
      type: "mcq",
      questionEn: "Using the distance-based unknown face rejection rule in PCA feature space (`Slide 88`) with rejection threshold `T = 10.0`, two newly captured faces have minimum Euclidean distances to the training set of `d_min = 6.2` (predicted `s05`) and `d_min = 14.5` (closest class `s19`). What should the attendance system do for each face?",
      options: {
        A: "Reject `s05` as `Unknown` (`6.2 ≤ 10.0`) and mark `s19` as `Present` (`14.5 > 10.0`)",
        B: "Mark BOTH `s05` and `s19` as `Present` because the SVM assigned every face to one of the 40 classes",
        C: "Accept `s05` (`6.2 ≤ 10.0`) and record Student `s05` as `Present` (once, preventing duplicates), while rejecting the second face (`14.5 > 10.0`) as `Unknown` and NOT recording it in attendance",
        D: "Reject BOTH faces as `Unknown` because neither distance equals `0.0`"
      },
      answer: "C",
      hintAr: {
        questionExplain: "تطبيق رقمي مباشر على قاعدة الرفض بالمسافة في فضاء `PCA` (`Slide 88`) بعتبة `T = 10.0`: وجه أول مسافته `d_min = 6.2` (أقرب لـ `s05`)، ووجه تاني مسافته `d_min = 14.5` (أقرب لـ `s19`). النظام يعمل إيه مع كل وجه؟",
        conceptClue: "طبّق الشرطين حرفياً: `Known identity` لما `d_min ≤ T`، و `Unknown` لما `d_min > T`، وافتكر سياسة الحضور مع الـ `Unknown` (`Not recorded`)!",
        watchOut: "لا يشترط أن تكون المسافة صفراً (`0.0`) لقبول الطالب المسجّل — يكفي أنها تكون أقل من أو تساوي العتبة `T`!"
      },
      whyEn: "By Slide 88's rule (Known if d_min ≤ T, Unknown if d_min > T) with T = 10.0: 6.2 ≤ 10.0 → accept Known identity s05 and mark Present (preventing duplicates), whereas 14.5 > 10.0 → reject as Unknown and do NOT record attendance (Slides 6, 11, 88).",
      explanationAr: {
        questionExplain: "السؤال بيختبر التطبيق العددي المباشر لقاعدة رفض الوجوه غير المسجّلة في `Slide 88` وسياسة سجل الحضور في `Slides 6 & 11`.",
        summary: "الاختيار الصحيح هو (C): الوجه الأول يحقق `6.2 ≤ 10.0` فيُقبل كهوية معروفة `s05` ويُسجّل حاضراً مرة واحدة دون تكرار، بينما الوجه الثاني يحقق `14.5 > 10.0` فيُرفض باعتباره `Unknown` ولا يُسجّل في كشف الحضور.",
        details: [
          "قاعدة `Slide 88`: `Known identity` عند `d_min <= T`، و `Unknown` عند `d_min > T`.",
          "الوجه الأول: `d_min = 6.2 <= 10.0` ← مقبول (`s05`) ويُسجّل `Present` مع التاريخ والوقت ومنع التكرار.",
          "الوجه الثاني: `d_min = 14.5 > 10.0` ← مرفوض (`Unknown`) ولا يُضاف لملف الـ `CSV` (`Not recorded`) حتى لا يُسجّل الطالب `s19` حاضراً بالخطأ."
        ],
        whyOthersWrong: "• الاختيار (A): عكسَ شرط المتباينة تماماً فقبل الوجه البعيد ورفض القريب.\n• الاختيار (B): تجاهلَ عتبة الرفض `T` ووقع في مشكلة المصنّف التقليدي التي تحذّر منها `Slide 88`.\n• الاختيار (D): المسافة `0.0` لا تحدث عملياً إلا لصورة مطابقة بكسل ببكسل؛ أي مسافة `<= T` مقبولة."
      }
    },
    {
      num: 51,
      type: "mcq",
      questionEn: "In the system requirements example (`Slide 6`) and 3-student walkthrough (`Slide 11`), `Face 1 → Student A`, `Face 2 → Student B`, `Face 3 → Student C`, `Face 4 → Unknown`, and `Face 5 → Student E`. Which set lists ALL core attendance requirements enforced by the system?",
      options: {
        A: "Capture classroom image, detect all visible faces, extract facial features, classify registered students, identify unknown faces (marked `Not recorded`), log attendance with date and time, and prevent duplicate attendance records",
        B: "Mark every detected bounding box (including `Unknown`) as `Present` and overwrite previous students' records on each frame",
        C: "Skip face detection when more than 3 students appear and assign `Unknown` faces to `Student D` automatically",
        D: "Store only raw 10,304-pixel arrays in the CSV report without student IDs, dates, or timestamps"
      },
      answer: "A",
      hintAr: {
        questionExplain: "السؤال بيختبر قائمة متطلبات النظام السبعة في `Slide 6` وجدول الحضور المصاحب (`Face 1..5`) بالإضافة لسيناريو الـ `3` طلاب في `Slide 11`.",
        conceptClue: "راجع جدول `Slide 6`: ماذا كُتب في عمود `Attendance` قصاد `Face 4 (Unknown)`؟ وما البيانات التي يجب حفظها لكل طالب معترف به (`Date`, `Time`, منع التكرار)؟",
        watchOut: "ابعد عن أي اختيار يسجّل `Unknown` كحاضر أو ينسب الوجه المجهول لطالب غائب مثل `Student D`!"
      },
      whyEn: "Slide 6 lists all 7 system requirements (capture image, detect all visible faces, extract useful features, classify registered students, identify unknown faces without recording them, record attendance with date & time, prevent duplicates), illustrated by Face 4 → Unknown → Not recorded (and Slide 11 Face 3 → Unknown → not recorded).",
      explanationAr: {
        questionExplain: "السؤال بيختبر استيعابك لمتطلبات نظام الحضور السبعة في `Slide 6` وتطبيقها في `Slide 11`.",
        summary: "الاختيار الصحيح هو (A): يلتقط النظام صورة القاعة، ويكتشف الوجوه الظاهرة، ويستخلص الخصائص، ويصنّف المسجّلين، ويكشف المجهولين دون تسجيلهم (`Not recorded`)، ويسجّل الحضور بالتاريخ والوقت مع منع التكرار.",
        details: [
          "في جدول `Slide 6`: `Face 1, 2, 3, 5` صُنّفت كطلاب مسجّلين (`Student A, B, C, E`) فسُجّلت `Present`، أما `Face 4` فصُنّف `Unknown` فقُيّد `Not recorded`.",
          "في سيناريو `Slide 11`: التقطت الكاميرا `3` طلاب، وبعد القص والتوحيد لـ `92 × 112` (`10,304` خاصية) والتصنيف بـ `SVM` سُجّل `Student A` و `Student B` فقط واستُبعد `Face 3 (Unknown)`.",
          "المتطلبان الإداريان الأساسيان: تسجيل التاريخ والوقت (`Date and time`) ومنع تكرار تسجيل نفس الطالب (`Prevent duplicate attendance records`)."
        ],
        whyOthersWrong: "• الاختيار (B): تسجيل `Unknown` كـ `Present` أو مسح سجلات الآخرين يناقض متطلبات النظام مباشرة.\n• الاختيار (C): إجبار الوجه المجهول على `Student D` هو بالضبط الخطأ الذي نحاربه.\n• الاختيار (D): ملف الحضور `CSV` يحتوي على `Student ID + Date + Time` وليس مصفوفات بكسلات خام."
      }
    },
    {
      num: 52,
      type: "mcq",
      questionEn: "In the Complete Project implementation (`Slides 49, 89, 91`), what is the exact end-to-end execution order on the ORL dataset, and how do the two diagnostic plots on `Slide 49` assist PCA configuration?",
      options: {
        A: "Fit `SVC` on raw `.pgm` filenames → split 80/20 → apply `PCA` on test set only → normalize by `100.0`; both plots show SVM accuracy per student",
        B: "Load `.pgm` images via `Image.open(...).convert(\"L\")` and flatten to `(400, 10304)` → stratified 80/20 `train_test_split(..., random_state=42, stratify=y)` → normalize `X_train/255.0` and `X_test/255.0` → `PCA(n_components=100)` (`fit_transform` on train, `transform` on test) → train `SVC(kernel=\"rbf\", C=10, gamma=\"scale\")` → compute `accuracy_score`; the Cumulative Variance Plot shows how many components reach targets like `90%` or `95%`, while the Scree Plot shows each individual component's explained variance ratio",
        C: "Run `Haar Cascade` on `fetch_lfw_people` → apply `K-Means` → normalize by `255.0` → flatten to `(40, 10)`; the Scree Plot shows the number of students per classroom",
        D: "Normalize pixels → fit `PCA(n_components=100)` on all 400 images → split into train and test → train `GaussianNB(kernel=\"rbf\")`; the Cumulative Variance Plot displays confusion matrix counts"
      },
      answer: "B",
      hintAr: {
        questionExplain: "السؤال بيراجع خطوات السكربت الكامل للمشروع من أوله لآخره في `Slides 89 & 91`، ودور الرسمين البيانيين للـ `PCA` في `Slide 49` (`Cumulative Variance Plot` و `Scree Plot`).",
        conceptClue: "امشِ مع كود `Slide 89` ثم `Slide 91` بالترتيب: تحميل وتسطيح ← `train_test_split` ← القسمة على `255.0` ← `PCA` (`fit_transform` ثم `transform`) ← `SVC` ← `accuracy_score`؛ وقارن محور `Y` في الرسمين في `Slide 49`!",
        watchOut: "انتبه لترتيب التطبيع والتقسيم و `PCA` في `Slide 91` (التقسيم الأول، بعدين التطبيع، بعدين `PCA` على التدريب فقط)، وكمان `GaussianNB` معندهاش `kernel=\"rbf\"`!"
      },
      whyEn: "Slides 89 & 91 execute: load/flatten ORL to (400, 10304) → stratified 80/20 train_test_split(random_state=42, stratify=y) → normalize by /255.0 → PCA(n_components=100) fit_transform(X_train) & transform(X_test) → SVC(kernel=\"rbf\", C=10, gamma=\"scale\") → accuracy_score. Slide 49 shows the Cumulative Variance Plot (components needed for 90%/95%) and Scree Plot (per-component explained variance ratio).",
      explanationAr: {
        questionExplain: "السؤال بيختبر التسلسل النهائي الكامل لمشروع التعرّف على الوجوه (`Slides 89 & 91`) وقراءة رسومات تشخيص `PCA` (`Slide 49`).",
        summary: "الاختيار الصحيح هو (B): يبدأ الكود بتحميل صور `ORL` وتسطيحها إلى `(400, 10304)`، ثم التقسيم الطبقي `80/20`، ثم التطبيع بالقسمة على `255.0`، ثم `PCA(n_components=100)` بـ `fit_transform` للتدريب و `transform` للاختبار، ثم تدريب `SVC(kernel=\"rbf\", C=10, gamma=\"scale\")` وحساب `accuracy_score`؛ ويُظهر `Cumulative Variance Plot` عدد المكوّنات اللازم لبلوغ `90%` أو `95%` بينما يعرض `Scree Plot` نسبة التباين لكل مكوّن على حدة.",
        details: [
          "خطوات الكود النهائي (`Slides 89 & 91`): (1) تحميل وتسطيح `400` صورة إلى `(400, 10304)`، (2) تقسيم `80/20` بـ `stratify=y` و `random_state=42`، (3) تطبيع `X_train / 255.0` و `X_test / 255.0`، (4) `PCA(n_components=100)` (`fit_transform` على التدريب و `transform` على الاختبار)، (5) تدريب `SVC(kernel=\"rbf\", C=10, gamma=\"scale\")` وتقييمه بـ `accuracy_score`.",
          "الرسمان في `Slide 49`: على اليسار `Cumulative Variance Plot` (المنحنى التراكمي التصاعدي نحو `1.0` لتحديد عدد المكوّنات اللازم لـ `90%` أو `95%`)، وعلى اليمين `Scree Plot` (المنحنى التنازلي لنسبة التباين لكل مكوّن فردي)."
        ],
        whyOthersWrong: "• الاختيار (A): الترتيب معكوس تماماً، وتدريب `PCA` على الاختبار فقط خطأ فادح.\n• الاختيار (C): `Scree Plot` خاص بـ `PCA` لا بعدد الطلاب، والشكل المسطّح لـ `ORL` هو `(400, 10304)` لا `(40, 10)`.\n• الاختيار (D): تدريب `PCA` قبل التقسيم يسبّب تسريب بيانات، و `GaussianNB` لا يأخذ `kernel=\"rbf\"`."
      }
    }
  ],
  problems: [
    {
      id: "8.1",
      kind: "notebook",
      slideRef: "Slides 5, 11 & 14",
      shortLabelAr: "سيناريو القاعة وتقسيم ORL",
      titleEn: "Classroom Attendance Pipeline Walkthrough & ORL Dataset Split Calculation",
      titleAr: "حسابات سيناريو القاعة الدراسية وخط الأنابيب وتقسيم قاعدة بيانات ORL",
      givenEn: "Consider three core project scenarios from Lectures 08–09: (A) Classroom Problem (Slide 5): A classroom has 30 students; the camera captures 20 visible students; the system detects 18 faces and recognizes 15 registered students. (B) 3-Student Pipeline Walkthrough (Slide 11): A camera captures 3 students processed through detection, resizing to 92 × 112, feature extraction, SVM classification (Face 1 → Student A, Face 2 → Student B, Face 3 → Unknown), and attendance logging. (C) ORL Dataset Split (Slide 14): 40 registered students with 10 images each, split using 8 training images and 2 testing images per student.",
      requiredEn: "(A) Compute the number of non-visible students, missed detections, and unrecognized detected faces, and answer whether an unknown face should be marked present. (B) Trace all 5 pipeline stages for the 3-student photo including the raw feature vector size. (C) Compute the total dataset images, N_train, and N_test.",
      dataBlocks: [
        {
          type: "table",
          headers: ["Scenario (Slide 5)", "Count"],
          rows: [
            ["Students in classroom", "30"],
            ["Visible students in frame", "20"],
            ["Detected faces (Haar Cascade)", "18"],
            ["Recognized registered students", "15"],
            ["Unrecognized detected faces", "3"]
          ]
        },
        {
          type: "table",
          headers: ["ORL Parameter (Slide 14)", "Value"],
          rows: [
            ["Registered students (classes)", "40"],
            ["Total images per student", "10"],
            ["Training images per student (80%)", "8"],
            ["Testing images per student (20%)", "2"]
          ]
        }
      ],
      formulas: [
        {
          labelEn: "Classroom Detection vs. Recognition Gaps (Slide 5)",
          math: "Unrecognized detected = Detected − Recognized; Missed detections = Visible − Detected",
          latex: "\\text{Unrecognized} = N_{\\text{detected}} - N_{\\text{recognized}}, \\qquad \\text{Missed} = N_{\\text{visible}} - N_{\\text{detected}}",
          noteAr: "الفرق بين الظاهرين والمكتشفين هو أخطاء الكاشف، والفرق بين المكتشفين والمتعرّف عليهم يثبت أن الاكتشاف ليس تعرّفاً."
        },
        {
          labelEn: "ORL Dataset Size & Train/Test Split (Slides 11 & 14)",
          math: "N_total = S × m, N_train = S × m_train, N_test = S × m_test, D = H × W",
          latex: "N_{\\text{total}} = S \\times m, \\qquad N_{\\text{train}} = S \\times m_{\\text{train}}, \\qquad N_{\\text{test}} = S \\times m_{\\text{test}}",
          noteAr: "يُضرب عدد الطلاب المسجّلين (40) في عدد صور كل طالب للحصول على إجمالي الصور وحجم مجموعتي التدريب والاختبار."
        }
      ],
      examSteps: [
        {
          titleEn: "Step 1 (Slide 5): Analyze the 30-Student Classroom Scenario",
          textEn: "Compute each gap between classroom attendance, visibility, detection, and recognition:",
          math: "Not visible = 30 − 20 = 10; Missed detections = 20 − 18 = 2; Unrecognized detected = 18 − 15 = 3",
          latex: "\\text{Not visible} = 30 - 20 = 10, \\quad \\text{Missed detections} = 20 - 18 = 2, \\quad \\text{Unrecognized detected} = 18 - 15 = 3",
          table: null
        },
        {
          titleEn: "Step 2 (Slide 5): Answer the Three Conceptual Questions",
          textEn: "1) Only 18 of 20 visible faces were detected due to pose/side-view, poor lighting, occlusion, or small face size. 2) Three detected faces remained unidentified because they may belong to unregistered people (Unknown) or have poor image quality. 3) Should an unknown face be recorded as present? NO — unknown faces must never be marked present.",
          math: "",
          latex: "",
          table: null
        },
        {
          titleEn: "Step 3 (Slide 11): Trace the 3-Student Pipeline Walkthrough",
          textEn: "Step 1 Detection → 3 detected faces. Step 2 Preprocessing → crop, grayscale, resize to 92 × 112. Step 3 Feature Extraction → flatten each face into a 1D vector of 10,304 features. Step 4 SVM Classification → Face 1 → Student A, Face 2 → Student B, Face 3 → Unknown. Step 5 Attendance → Student A & Student B recorded Present; Unknown is NOT recorded.",
          math: "Features per face = 92 × 112 = 10,304",
          latex: "\\text{Features per face} = 92 \\times 112 = 10{,}304",
          table: {
            type: "table",
            headers: ["Detected Face", "Predicted Identity", "Attendance Action"],
            rows: [
              ["Face 1", "Student A", "Recorded as Present"],
              ["Face 2", "Student B", "Recorded as Present"],
              ["Face 3", "Unknown", "Not recorded"]
            ]
          }
        },
        {
          titleEn: "Step 4 (Slide 14): Compute ORL Total, Training, and Testing Image Counts",
          textEn: "With 40 registered students and 10 images per student (8 train, 2 test):",
          math: "Total = 40 × 10 = 400; N_train = 40 × 8 = 320 (80%); N_test = 40 × 2 = 80 (20%)",
          latex: "N_{\\text{total}} = 40 \\times 10 = 400, \\qquad N_{\\text{train}} = 40 \\times 8 = 320 \\; (80\\%), \\qquad N_{\\text{test}} = 40 \\times 2 = 80 \\; (20\\%)",
          table: null
        }
      ],
      finalAnswerEn: "Slide 5: 3 unrecognized detected faces (Unknown is NOT recorded). Slide 11: 10,304 features/face; only Student A & Student B marked Present. Slide 14: Total = 400 images, N_train = 320, N_test = 80.",
      finalAnswerLatex: "\\text{Unrecognized} = 3, \\quad D = 92 \\times 112 = 10{,}304, \\quad N_{\\text{total}} = 400, \\quad N_{\\text{train}} = 320, \\quad N_{\\text{test}} = 80",
      finalAnswerAr: "في القاعة 3 وجوه مكتشفة غير متعرّف عليها ولا يُسجَّل الـ Unknown حاضراً؛ وفي مثال الـ 3 طلاب كل وجه يعطي 10,304 خاصية ويُسجّل الطالب A و B فقط؛ وفي ORL الإجمالي 400 صورة منها 320 للتدريب (80%) و 80 للاختبار (20%).",
      explanationAr: {
        overview: "المسألة دي بتجمع تلات حسابات أساسية في بداية المشروع: تحليل فجوات القاعة الدراسية في `Slide 5`، تتبّع مراحل خط الأنابيب على صورة فيها 3 طلاب في `Slide 11`، وحساب حجم وتقسيم قاعدة بيانات `ORL` في `Slide 14`.",
        steps: [
          "الخطوة 1 (`Slide 5`): طرحنا عدد الوجوه المتعرّف عليها (`15`) من عدد الوجوه المكتشفة (`18`) فطلع `3` وجوه مكتشفة غير متعرّف عليها، وطرحنا `18` من `20` فطلع وجهان فشل الكاشف في رصدهما، مما يثبت إن `Detection != Recognition`.",
          "الخطوة 2 (`Slide 11`): مشينا على الـ `3` وجوه بالترتيب: اكتشاف ← قص وتحويل لرمادي وتغيير حجم إلى `92 × 112` ← استخلاص `10,304` خاصية ← تصنيف بـ `SVM` ← تسجيل `Student A` و `Student B` فقط ورفض `Unknown`.",
          "الخطوة 3 (`Slide 14`): ضربنا `40` طالب × `10` صور = `400` صورة إجمالية، ثم `40 × 8 = 320` صورة تدريب (`80%`) و `40 × 2 = 80` صورة اختبار (`20%`)."
        ],
        examTip: "في الكود بنستخدم `stratify=y` مع `test_size=0.20` عشان نضمن إن كل واحد من الـ `40` طالب ياخد بالظبط `8` صور في التدريب و `2` في الاختبار!"
      }
    },
    {
      id: "8.2",
      kind: "notebook",
      slideRef: "Slides 23 & 24",
      shortLabelAr: "ذاكرة الصورة ومصفوفة 3×3",
      titleEn: "Digital Image Raw Memory Calculation (112×92 ORL) & 3×3 Grayscale Matrix Statistics",
      titleAr: "حساب حجم الذاكرة الخام لصورة ORL وتحليل إحصائيات مصفوفة رمادية 3×3",
      givenEn: "Part A (Slide 23): An uncompressed grayscale ORL face image has 112 rows and 92 columns, and each pixel requires 8 bits (1 byte). Part B (Slide 24): Consider the 3 × 3 grayscale image matrix I = [[10, 20, 30], [40, 50, 60], [70, 80, 90]].",
      requiredEn: "Part A: Calculate the total number of pixels, raw memory in bits, memory in bytes, and approximate size in kilobytes (KB). Part B: Find the total number of pixels, darkest pixel value (np.min), brightest pixel value (np.max), and average pixel intensity (np.mean).",
      dataBlocks: [
        {
          type: "table",
          headers: ["Row \\ Col", "Col 1", "Col 2", "Col 3"],
          rows: [
            ["Row 1", "10", "20", "30"],
            ["Row 2", "40", "50", "60"],
            ["Row 3", "70", "80", "90"]
          ]
        }
      ],
      formulas: [
        {
          labelEn: "Uncompressed Grayscale Image Memory (Slide 23)",
          math: "Pixels = H × W; Bits = Pixels × b; Bytes = Bits / 8; KB = Bytes / 1024",
          latex: "\\text{Pixels} = H \\times W, \\qquad \\text{Bits} = \\text{Pixels} \\times 8, \\qquad \\text{Bytes} = \\frac{\\text{Bits}}{8}, \\qquad \\text{KB} = \\frac{\\text{Bytes}}{1024}",
          noteAr: "كل بكسل رمادي 8-bit يحتاج 1 بايت تماماً؛ وللتحويل إلى كيلوبايت نقسم عدد البايتات على 1024."
        },
        {
          labelEn: "Image Matrix Statistics (Slide 24)",
          math: "Mean = (1 / N) Σ I_ij, Darkest = min(I), Brightest = max(I)",
          latex: "\\bar{I} = \\frac{1}{H \\cdot W}\\sum_{r=1}^{H}\\sum_{c=1}^{W} I_{r,c}, \\qquad I_{\\text{darkest}} = \\min(I), \\qquad I_{\\text{brightest}} = \\max(I)",
          noteAr: "في الصور الرمادية القيمة الأصغر تمثل البكسل الأغمق (`0 = Black`) والقيمة الأكبر تمثل البكسل الأفتح (`255 = White`)."
        }
      ],
      examSteps: [
        {
          titleEn: "Step 1 (Slide 23): Compute Total Pixels & Memory in Bits",
          textEn: "Multiply the 112 rows by 92 columns, then multiply by 8 bits per pixel:",
          math: "Pixels = 112 × 92 = 10,304; Memory in bits = 10,304 × 8 = 82,432 bits",
          latex: "\\text{Pixels} = 112 \\times 92 = 10{,}304, \\qquad \\text{Memory}_{\\text{bits}} = 10{,}304 \\times 8 = 82{,}432\\text{ bits}",
          table: null
        },
        {
          titleEn: "Step 2 (Slide 23): Convert Memory to Bytes and Kilobytes (KB)",
          textEn: "Divide bits by 8 to obtain bytes, then divide bytes by 1024 for kilobytes (excluding headers/metadata):",
          math: "Bytes = 82,432 / 8 = 10,304 bytes; KB = 10,304 / 1024 = 10.0625 KB ≈ 10.06 KB",
          latex: "\\text{Memory}_{\\text{bytes}} = \\frac{82{,}432}{8} = 10{,}304\\text{ bytes}, \\qquad \\text{Size}_{\\text{KB}} = \\frac{10{,}304}{1024} = 10.0625\\text{ KB} \\approx 10.06\\text{ KB}",
          table: null
        },
        {
          titleEn: "Step 3 (Slide 24): Inspect the 3×3 Matrix Dimensions, Darkest & Brightest Pixels",
          textEn: "For I = [[10, 20, 30], [40, 50, 60], [70, 80, 90]]:",
          math: "Total pixels = 3 × 3 = 9; Darkest = np.min(I) = 10; Brightest = np.max(I) = 90",
          latex: "I = \\begin{bmatrix} 10 & 20 & 30 \\\\ 40 & 50 & 60 \\\\ 70 & 80 & 90 \\end{bmatrix} \\implies N = 3 \\times 3 = 9, \\quad \\min(I) = 10, \\quad \\max(I) = 90",
          table: null
        },
        {
          titleEn: "Step 4 (Slide 24): Compute the Average Pixel Intensity",
          textEn: "Sum all 9 pixel values and divide by 9 (np.mean(I)):",
          math: "Mean = (10 + 20 + 30 + 40 + 50 + 60 + 70 + 80 + 90) / 9 = 450 / 9 = 50",
          latex: "\\bar{I} = \\frac{10 + 20 + 30 + 40 + 50 + 60 + 70 + 80 + 90}{9} = \\frac{450}{9} = 50",
          table: null
        }
      ],
      finalAnswerEn: "Part A: 10,304 pixels = 82,432 bits = 10,304 bytes ≈ 10.06 KB. Part B: 9 pixels, darkest = 10, brightest = 90, average intensity = 50.",
      finalAnswerLatex: "\\text{Part A: } 10{,}304\\text{ bytes} \\approx 10.06\\text{ KB}; \\qquad \\text{Part B: } N=9,\\; \\min=10,\\; \\max=90,\\; \\text{mean}=50",
      finalAnswerAr: "الجزء (A): الصورة تحتوي على 10,304 بكسل وتستهلك 82,432 بت أي 10,304 بايت (حوالي 10.06 KB). الجزء (B): المصفوفة فيها 9 بكسلات، أغمق بكسل = 10، أفتح بكسل = 90، والمتوسط = 50.",
      explanationAr: {
        overview: "المسألة دي بتغطي المسألتين الحسابيتين في `Slide 23` و `Slide 24` على فهم الصورة الرقمية الرمادية وحساب مساحتها في الذاكرة وإحصائياتها الأساسية بـ `NumPy`.",
        steps: [
          "الخطوة 1 (`Slide 23`): ضربنا `112 × 92 = 10,304` بكسل، ثم ضربنا في `8` بت للبكسل = `82,432 bits`، ثم قسمنا على `8` فرجعنا لـ `10,304 bytes`، ثم قسمنا على `1024` فطلع `10.0625 KB ≈ 10.06 KB`.",
          "الخطوة 2 (`Slide 24`): مصفوفة `3 × 3` فيها `9` بكسلات؛ أصغر رقم هو `10` (الأغمق `np.min`) وأكبر رقم هو `90` (الأفتح `np.max`).",
          "الخطوة 3 (`Slide 24`): جمعنا الأرقام التسعة (`450`) وقسمنا على `9` فطلع المتوسط الحسابي للشدة `50` (`np.mean`)."
        ],
        examTip: "اوعى تضرب في 3 قنوات هنا لأن صور `ORL` رمادية أحادية القناة (`Grayscale`)، وكمان اوعى تكتب `min = 0` و `max = 255` في مصفوفة `Slide 24` لأننا بنجيب أقل وأكبر قيمة جوا المصفوفة `I` نفسها!"
      }
    },
    {
      id: "8.3",
      kind: "notebook",
      slideRef: "Slides 26–33",
      shortLabelAr: "الرمادي والتطبيع والتسطيح",
      titleEn: "Image Preprocessing (RGB-to-Grayscale, Normalization) & Feature-Matrix Flattening",
      titleAr: "المعالجة المسبقة (التحويل للرمادي والتطبيع بالقسمة على 255) وحساب أبعاد التسطيح",
      givenEn: "Part A (Slide 26): Weighted RGB-to-Grayscale formula Gray = 0.299R + 0.587G + 0.114B applied to an example RGB pixel (R = 100, G = 200, B = 50). Part B (Slides 27 & 29): Pixel normalization I_normalized = I / 255 evaluated at original grayscale intensities 200, 0, and 255. Part C (Slides 31–32): Flattening the ORL dataset of shape (400, 112, 92) AND the Slide 32 problem with 100 grayscale images of dimensions 64 × 64, then adding 50 more images of the same size.",
      requiredEn: "Compute (A) the grayscale intensity for (100, 200, 50), (B) the normalized values for intensities 200, 0, and 255, and (C) the flattened matrix shapes for ORL and for the 64 × 64 dataset before and after adding 50 images.",
      dataBlocks: [
        {
          type: "table",
          headers: ["Dataset / Case", "Original Shape", "Features / Image", "Flattened Matrix Shape"],
          rows: [
            ["ORL Face Dataset (Slide 31)", "(400, 112, 92)", "112 × 92 = 10,304", "(400, 10304)"],
            ["Slide 32 — Initial 100 images", "(100, 64, 64)", "64 × 64 = 4,096", "(100, 4096)"],
            ["Slide 32 — After adding 50 images", "(150, 64, 64)", "64 × 64 = 4,096", "(150, 4096)"]
          ]
        }
      ],
      formulas: [
        {
          labelEn: "RGB to Grayscale Conversion (Slide 26)",
          math: "Gray = 0.299 R + 0.587 G + 0.114 B",
          latex: "\\text{Gray} = 0.299\\,R + 0.587\\,G + 0.114\\,B",
          noteAr: "تحويل 3 قنوات ألوان إلى قناة واحدة يقلل حجم البيانات ويبسّط المعالجة (مجموع الأوزان = 1)."
        },
        {
          labelEn: "Pixel Intensity Normalization (Slides 27 & 29)",
          math: "I_normalized = I / 255 ∈ [0, 1]",
          latex: "I_{\\text{normalized}} = \\frac{I}{255} \\in [0, 1]",
          noteAr: "القسمة على 255 تنقل شدات البكسل من [0, 255] إلى المدى الموحّد [0, 1]."
        },
        {
          labelEn: "Flattening 2D Images to a 2D Feature Matrix (Slides 30–32)",
          math: "(N, H, W) → (N, H × W) via X.reshape(X.shape[0], -1)",
          latex: "(N, H, W) \\;\\longrightarrow\\; (N,\\; H \\times W)",
          noteAr: "كل صف يمثّل صورة (عينة)، وكل عمود يمثّل بكسل (خاصية)؛ إضافة صور جديدة تزيد الصفوف فقط."
        }
      ],
      examSteps: [
        {
          titleEn: "Step 1 (Slide 26): Compute Grayscale Intensity from RGB",
          textEn: "Substitute R = 100, G = 200, B = 50 into the weighted luminance equation:",
          math: "Gray = 0.299(100) + 0.587(200) + 0.114(50) = 29.9 + 117.4 + 5.7 = 153.0",
          latex: "\\text{Gray} = 0.299(100) + 0.587(200) + 0.114(50) = 29.9 + 117.4 + 5.7 = 153.0",
          table: null
        },
        {
          titleEn: "Step 2 (Slide 29): Compute Normalized Pixel Intensities",
          textEn: "Divide each 8-bit grayscale value by 255:",
          math: "Q1: 200/255 = 0.7843; Q2: 0/255 = 0; Q3: 255/255 = 1",
          latex: "\\text{Q1: } \\frac{200}{255} \\approx 0.7843, \\qquad \\text{Q2: } \\frac{0}{255} = 0, \\qquad \\text{Q3: } \\frac{255}{255} = 1",
          table: null
        },
        {
          titleEn: "Step 3 (Slides 31 & 33): Flatten the ORL Dataset Matrix",
          textEn: "Each 112 × 92 ORL image has 10,304 pixel features, producing a (400, 10304) matrix:",
          math: "112 × 92 = 10,304 features/image → X_flat.shape = (400, 10304)",
          latex: "112 \\times 92 = 10{,}304 \\implies X_{\\text{flat}}.\\text{shape} = (400,\\; 10{,}304)",
          table: null
        },
        {
          titleEn: "Step 4 (Slide 32): Solve the 64×64 Flattening Problem",
          textEn: "Compute features per image, initial matrix shape for 100 images, and updated shape after adding 50 images:",
          math: "Q1: 64 × 64 = 4,096; Q2: X = (100, 4096); Q3: X_new = (100 + 50, 4096) = (150, 4096)",
          latex: "\\text{Q1: } 64 \\times 64 = 4{,}096, \\qquad \\text{Q2: } X = (100,\\; 4{,}096), \\qquad \\text{Q3: } X_{\\text{new}} = (150,\\; 4{,}096)",
          table: null
        }
      ],
      finalAnswerEn: "Gray = 153.0; Normalized: 200→0.7843, 0→0, 255→1; ORL flattened = (400, 10304); Slide 32: 4,096 features/image, X = (100, 4096), after +50 images X = (150, 4096).",
      finalAnswerLatex: "\\text{Gray}=153.0, \\quad \\frac{200}{255}\\approx 0.7843, \\quad X_{\\text{ORL}}=(400, 10{,}304), \\quad X_{64\\times 64}=(100, 4{,}096)\\to(150, 4{,}096)",
      finalAnswerAr: "القيمة الرمادية = 153.0؛ والتطبيع يعطي 0.7843 و 0 و 1؛ ومصفوفة ORL المسطّحة (400, 10304)؛ وفي مسألة Slide 32 كل صورة 4,096 خاصية والشكل (100, 4096) ويصبح (150, 4096) بعد إضافة 50 صورة.",
      explanationAr: {
        overview: "المسألة دي بتلخص كل حسابات المعالجة المسبقة وتسطيح المصفوفات في `Slides 26–33`: قانون التحويل للرمادي، تطبيع البكسلات بالقسمة على `255`، وتسطيح صور `ORL` ومسألة الـ `64 × 64`.",
        steps: [
          "الخطوة 1 (`Slide 26`): عوضنا بأوزان `RGB` القياسية (`0.299` للأحمر، `0.587` للأخضر، `0.114` للأزرق) فطلعت الشدة الرمادية `153.0`.",
          "الخطوة 2 (`Slide 29`): قسمنا كل قيمة على `255` فحولنا `200` إلى `0.7843` و `0` إلى `0` و `255` إلى `1`.",
          "الخطوة 3 (`Slides 31–32`): في `ORL` ضربنا `112 × 92 = 10,304` فتتحول المصفوفة إلى `(400, 10304)`؛ وفي `Slide 32` ضربنا `64 × 64 = 4,096`، وعند إضافة `50` صورة زادت الصفوف من `100` إلى `150` وظلت الأعمدة `4,096` ثابتة."
        ],
        examTip: "تذكّر القاعدة الذهبية من `Slide 32`: إضافة صور جديدة تزيد عدد الصفوف (العينات) ولا تغيّر أبداً عدد الأعمدة (الخصائص)!"
      }
    },
    {
      id: "8.4",
      kind: "notebook",
      slideRef: "Slides 37 & 46",
      shortLabelAr: "نسبة تخفيض أبعاد PCA",
      titleEn: "PCA Feature-Count Percentage Reduction (1,000→50 & ORL 10,304→100)",
      titleAr: "حساب نسبة التخفيض في عدد الخصائص بعد تطبيق PCA (مثال 1000→50 ومشروع ORL)",
      givenEn: "Part A (Slide 37): A dataset contains 1,000 features per sample; after applying PCA, we retain 50 principal components. Part B (Slide 46): The flattened ORL training set has shape X_train = (320, 10304) and test set has X_test = (80, 10304); we fit PCA(n_components=100) on X_train only and transform both sets.",
      requiredEn: "Calculate the percentage reduction in the number of features for both Part A and Part B, state the resulting ORL array shapes after PCA, and explain why feature-count reduction does NOT equal retained variance.",
      dataBlocks: [
        {
          type: "table",
          headers: ["Case", "Original Features (D)", "Retained PCA Components (k)", "Feature Reduction (%)"],
          rows: [
            ["Slide 37 Example", "1,000", "50", "95%"],
            ["Slide 46 ORL Project", "10,304", "100", "99.03%"]
          ]
        }
      ],
      formulas: [
        {
          labelEn: "Percentage Reduction in Number of Features (Slide 37)",
          math: "Reduction (%) = ((D_orig − k) / D_orig) × 100",
          latex: "\\text{Reduction (\\%)} = \\frac{D_{\\text{orig}} - k}{D_{\\text{orig}}} \\times 100",
          noteAr: "يقيس هذا القانون نسبة النقص في عدد الأعمدة فقط، ولا يقيس نسبة المعلومات المحفوظة (Explained Variance)."
        }
      ],
      examSteps: [
        {
          titleEn: "Step 1 (Slide 37): Compute Reduction for 1,000 → 50 Features",
          textEn: "Substitute D_orig = 1,000 and k = 50:",
          math: "Reduction = ((1000 − 50) / 1000) × 100 = (950 / 1000) × 100 = 95%",
          latex: "\\text{Reduction} = \\frac{1000 - 50}{1000} \\times 100 = \\frac{950}{1000} \\times 100 = 95\\%",
          table: null
        },
        {
          titleEn: "Step 2 (Slide 46): Compute Reduction for ORL 10,304 → 100 Components",
          textEn: "Substitute D_orig = 10,304 and k = 100:",
          math: "Reduction = ((10304 − 100) / 10304) × 100 = (10204 / 10304) × 100 ≈ 99.03%",
          latex: "\\text{Reduction} = \\frac{10{,}304 - 100}{10{,}304} \\times 100 = \\frac{10{,}204}{10{,}304} \\times 100 \\approx 99.03\\%",
          table: null
        },
        {
          titleEn: "Step 3 (Slide 46): Verify Train & Test Matrix Shapes Without Data Leakage",
          textEn: "Fit PCA strictly on X_train via pca.fit_transform(X_train) and project X_test via pca.transform(X_test):",
          math: "X_train_pca: (320, 10304) → (320, 100); X_test_pca: (80, 10304) → (80, 100)",
          latex: "X_{\\text{train,pca}}:\\; (320,\\,10{,}304) \\to (320,\\,100), \\qquad X_{\\text{test,pca}}:\\; (80,\\,10{,}304) \\to (80,\\,100)",
          table: null
        },
        {
          titleEn: "Step 4 (Slides 37 & 47): Critical Interpretation Warning",
          textEn: "A 95% or 99.03% reduction in feature count does NOT mean we retain 95% or 99.03% of the information; retained information is measured by np.sum(pca.explained_variance_ratio_), and PCA does NOT automatically guarantee higher classification accuracy without testing on unseen data.",
          math: "",
          latex: "",
          table: null
        }
      ],
      finalAnswerEn: "Part A (Slide 37): 95% fewer features. Part B (Slide 46): 99.03% fewer features; X_train_pca = (320, 100), X_test_pca = (80, 100). Neither percentage equals explained variance.",
      finalAnswerLatex: "\\text{Slide 37: } 95\\%, \\qquad \\text{Slide 46: } 99.03\\%, \\qquad X_{\\text{train,pca}}=(320, 100),\\; X_{\\text{test,pca}}=(80, 100)",
      finalAnswerAr: "في مثال Slide 37 نسبة تخفيض عدد الخصائص 95%، وفي مشروع ORL (Slide 46) نسبة التخفيض 99.03% وتصبح المصفوفات (320, 100) و (80, 100)، ولا تساوي أيٌّ من النسبتين التباين المحفوظ.",
      explanationAr: {
        overview: "المسألة دي بتحسب نسبة الضغط في عدد الأعمدة قبل وبعد `PCA` في `Slide 37` و `Slide 46` وتوضّح الفارق الجوهري بين نسبة تقليل العدد ونسبة المعلومات المحفوظة.",
        steps: [
          "الخطوة 1 (`Slide 37`): حسبنا `(1000 − 50) / 1000 × 100 = 95%` أقل في عدد الخصائص.",
          "الخطوة 2 (`Slide 46`): حسبنا `(10304 − 100) / 10304 × 100 = 99.0295% ≈ 99.03%` أقل في عدد الخصائص، وتقلصت `X_train` إلى `(320, 100)` و `X_test` إلى `(80, 100)`.",
          "الخطوة 3: أكدنا على تنبيه المحاضرة: الرقمين `95%` و `99.03%` يعبّران عن تقليل عدد الأعمدة فقط، بينما المعلومات المحفوظة تُقاس بمجموع `explained_variance_ratio_`."
        ],
        examTip: "اوعى تقع في فخ الامتحان اللي بيساوي بين `99.03% fewer features` وبين `99.03% explained variance` — ده خطأ شائع جداً حذّرت منه السلايدز صراحة!"
      }
    },
    {
      id: "8.5",
      kind: "notebook",
      slideRef: "Slides 40–41",
      shortLabelAr: "مثال PCA العددي (Y = 2X)",
      titleEn: "PCA Simple Numerical Example — 5 Students with Perfect Linear Correlation (Y = 2X)",
      titleAr: "المثال العددي البسيط للـ PCA على 5 طلاب بعلاقة خطية تامة (Y = 2X)",
      givenEn: "Consider five students described by two strongly correlated features: Study hours (X) and Exam preparation hours (Y), satisfying Y = 2X: A(1, 2), B(2, 4), C(3, 6), D(4, 8), E(5, 10). We apply PCA(n_components=1) in Scikit-learn.",
      requiredEn: "Analyze the variance directions along PC1 vs. PC2, compute the sample mean, covariance matrix, eigenvalues, explained variance ratio, and verify the exact Scikit-learn shapes and output (Original shape, Reduced shape, Explained variance ratio).",
      dataBlocks: [
        {
          type: "table",
          headers: ["Student", "Study hours (X)", "Preparation hours (Y = 2X)"],
          rows: [
            ["A", "1", "2"],
            ["B", "2", "4"],
            ["C", "3", "6"],
            ["D", "4", "8"],
            ["E", "5", "10"]
          ]
        },
        {
          type: "code",
          content: "X_example = np.array([[1, 2], [2, 4], [3, 6], [4, 8], [5, 10]])\npca = PCA(n_components=1)\nX_reduced = pca.fit_transform(X_example)"
        }
      ],
      formulas: [
        {
          labelEn: "Sample Covariance Matrix & Eigenvalue Variance Ratio",
          math: "Σ = (1/(n−1)) X_c^T X_c; Explained Variance Ratio of PC_k = λ_k / (λ_1 + λ_2)",
          latex: "\\Sigma = \\frac{1}{n-1} X_c^{\\top} X_c, \\qquad \\text{EVR}_k = \\frac{\\lambda_k}{\\sum_{j} \\lambda_j}",
          noteAr: "تُرتَّب القيم الذاتية تنازلياً (λ₁ ≥ λ₂)، ونسبة التباين المُفسَّر لكل مكوّن هي قيمته الذاتية مقسومة على مجموع القيم الذاتية."
        }
      ],
      examSteps: [
        {
          titleEn: "Step 1: Compute Feature Means & Center the Data",
          textEn: "Calculate the mean of X and Y and subtract from every row:",
          math: "μ = (3, 6); Centered rows X_c: (-2,-4), (-1,-2), (0,0), (1,2), (2,4)",
          latex: "\\mu = \\begin{bmatrix} 3 & 6 \\end{bmatrix}, \\qquad X_c = \\begin{bmatrix} -2 & -4 \\\\ -1 & -2 \\\\ 0 & 0 \\\\ 1 & 2 \\\\ 2 & 4 \\end{bmatrix}",
          table: null
        },
        {
          titleEn: "Step 2: Compute the 2×2 Sample Covariance Matrix",
          textEn: "With n − 1 = 4, compute Var(X), Var(Y), and Cov(X, Y):",
          math: "Var(X) = 10/4 = 2.5; Cov(X,Y) = 20/4 = 5.0; Var(Y) = 40/4 = 10.0",
          latex: "\\Sigma = \\frac{1}{4}\\begin{bmatrix} 10 & 20 \\\\ 20 & 40 \\end{bmatrix} = \\begin{bmatrix} 2.5 & 5.0 \\\\ 5.0 & 10.0 \\end{bmatrix}",
          table: null
        },
        {
          titleEn: "Step 3: Find Eigenvalues & Principal Directions (PC1 vs. PC2)",
          textEn: "Because Y = 2X, the two columns are linearly dependent (det(Σ) = 2.5×10 − 5² = 0), so λ₂ = 0 and λ₁ = trace(Σ) = 12.5 along unit direction u₁ = [1/√5, 2/√5]:",
          math: "λ_1 = 12.5, λ_2 = 0; u_1 = (1/√5, 2/√5) ≈ (0.4472, 0.8944); EVR_1 = 12.5 / 12.5 = 1.0 (100%)",
          latex: "\\lambda_1 = 12.5,\\quad \\lambda_2 = 0, \\qquad u_1 = \\begin{bmatrix} \\frac{1}{\\sqrt{5}} \\\\ \\frac{2}{\\sqrt{5}} \\end{bmatrix}, \\qquad \\text{EVR}_1 = \\frac{12.5}{12.5 + 0} = 1.0 \\; (100\\%)",
          table: null
        },
        {
          titleEn: "Step 4: Project onto PC1 & Verify Slide 41 Python Output",
          textEn: "All 5 points lie exactly along the diagonal line PC1 with zero variation perpendicular to it (along PC2). Projecting X_c onto u₁ gives 1D coordinates ±2√5, ±√5, 0 (i.e., ±4.4721, ±2.2361, 0), reducing shape from (5, 2) to (5, 1) with zero information loss:",
          math: "Original shape: (5, 2) → Reduced shape: (5, 1); Explained variance ratio: [1.]",
          latex: "(5, 2) \\xrightarrow{\\text{PCA}(n=1)} (5, 1), \\qquad \\text{explained\\_variance\\_ratio\\_} = [1.0]",
          table: null
        }
      ],
      finalAnswerEn: "Original shape: (5, 2); Reduced shape: (5, 1); PC1 captures 100% of variance (λ₁ = 12.5, EVR = [1.]), PC2 captures 0% (λ₂ = 0) — 1 component represents all 5 students without losing information.",
      finalAnswerLatex: "\\text{Original: }(5,2) \\to \\text{Reduced: }(5,1), \\qquad \\lambda_1 = 12.5,\\; \\lambda_2 = 0, \\qquad \\text{EVR} = [1.]",
      finalAnswerAr: "الشكل الأصلي (5, 2) يتحول إلى (5, 1)، ويلتقط المكوّن الأول PC1 نسبة 100% من التباين ([1.]) على طول الخط القطري Y = 2X بينما التباين العمودي على PC2 يساوي صفراً تماماً.",
      explanationAr: {
        overview: "المثال ده في `Slides 40–41` بيشرح فكرة الـ `PCA` بأبسط أرقام ممكنة: لما يكون فيه خاصيتين مرتبطتين خطياً تماماً (`Y = 2X`)، فإحنا بنكرر نفس المعلومة مرتين و `PCA` بتضغطهم في مكوّن واحد بدون خسارة أي معلومة.",
        steps: [
          "الخطوة 1: حسبنا متوسط `X` (`3`) ومتوسط `Y` (`6`) وطرحناهم لتوسيط البيانات حول الصفر.",
          "الخطوة 2: حسبنا مصفوفة التغاير فطلعت محددتها تساوي صفراً لأن `Y = 2X` تماماً، فكانت القيمتان الذاتيتان `λ₁ = 12.5` و `λ₂ = 0`.",
          "الخطوة 3: كل النقاط الخمس تقع على خط مستقيم مائل واحد (`PC1`)، ومفيش أي انتشار عمودي عليه (`PC2 = 0`)، فكانت نسبة التباين المُفسَّر `[1.]` أي `100%` بمكوّن واحد فقط، وانخفض الشكل من `(5, 2)` إلى `(5, 1)`."
        ],
        examTip: "تذكّر إن `PCA` في المثال ده محذفتش العمود `Y` وسابت `X`! بل أسقطت النقاط على المحور القطري الجديد `u₁ = [1/√5, 2/√5]` اللي هو تركيبة خطية من `X` و `Y`."
      }
    },
    {
      id: "8.6",
      kind: "notebook",
      slideRef: "Slide 42",
      shortLabelAr: "التباين التراكمي للـ PCA",
      titleEn: "PCA Solved Problem — Cumulative Explained Variance Ratio",
      titleAr: "مسألة محلولة: حساب التباين المُفسَّر التراكمي في PCA",
      givenEn: "Suppose PCA produces four principal components with the following individual explained variance ratios: PC1 = 60%, PC2 = 25%, PC3 = 10%, and PC4 = 5%.",
      requiredEn: "Calculate how much total variance is retained if we keep: (1) the first two components (PC1, PC2), and (2) the first three components (PC1, PC2, PC3).",
      dataBlocks: [
        {
          type: "table",
          headers: ["Component", "Individual Explained Variance"],
          rows: [
            ["PC1", "60%"],
            ["PC2", "25%"],
            ["PC3", "10%"],
            ["PC4", "5%"]
          ]
        }
      ],
      formulas: [
        {
          labelEn: "Cumulative Explained Variance for First k Components (Slides 42 & 48)",
          math: "Cumulative Variance(k) = Σ_{i=1}^{k} EVR_i  (in NumPy: np.cumsum(pca.explained_variance_ratio_))",
          latex: "\\text{CumVar}(k) = \\sum_{i=1}^{k} \\text{EVR}_i",
          noteAr: "التباين التراكمي لأول k مكوّنات هو مجموع نسب التباين الفردية من PC1 حتى PC_k، ويُحسب برمجياً عبر `np.cumsum()`."
        }
      ],
      examSteps: [
        {
          titleEn: "Step 1: Verify Total Variance Across All 4 Components",
          textEn: "Confirm the individual percentages sum to 100%:",
          math: "60% + 25% + 10% + 5% = 100%",
          latex: "60\\% + 25\\% + 10\\% + 5\\% = 100\\%",
          table: null
        },
        {
          titleEn: "Step 2: Compute Cumulative Explained Variance for First 2 Components (k = 2)",
          textEn: "Add the explained variance of PC1 and PC2:",
          math: "CumVar(2) = 60% + 25% = 85%",
          latex: "\\text{CumVar}(2) = 60\\% + 25\\% = 85\\%",
          table: null
        },
        {
          titleEn: "Step 3: Compute Cumulative Explained Variance for First 3 Components (k = 3)",
          textEn: "Add the explained variance of PC1, PC2, and PC3:",
          math: "CumVar(3) = 60% + 25% + 10% = 95%",
          latex: "\\text{CumVar}(3) = 60\\% + 25\\% + 10\\% = 95\\%",
          table: {
            type: "table",
            headers: ["Kept Components (k)", "Individual EVR", "Cumulative Explained Variance"],
            rows: [
              ["k = 1 (PC1)", "60%", "60%"],
              ["k = 2 (PC1..PC2)", "25%", "85%"],
              ["k = 3 (PC1..PC3)", "10%", "95%"],
              ["k = 4 (PC1..PC4)", "5%", "100%"]
            ]
          }
        }
      ],
      finalAnswerEn: "Keeping the first 2 components retains 85% of the variance; keeping the first 3 components retains 95% (Cumulative Explained Variance).",
      finalAnswerLatex: "\\text{CumVar}(2) = 85\\%, \\qquad \\text{CumVar}(3) = 95\\%",
      finalAnswerAr: "الاحتفاظ بأول مكوّنين يحفظ 85% من التباين، والاحتفاظ بأول ثلاثة مكوّنات يحفظ 95% من التباين (ويُسمى التباين المُفسَّر التراكمي).",
      explanationAr: {
        overview: "المسألة المحلولة في `Slide 42` توضّح ببساطة إزاي بنحسب إجمالي المعلومات/التباين المحفوظ لما نختار أول `k` مكوّنات رئيسية بعد `PCA`.",
        steps: [
          "الخطوة 1: تأكدنا إن مجموع نسب كل المكوّنات (`60% + 25% + 10% + 5%`) بيساوي `100%`.",
          "الخطوة 2: لأول مكوّنين (`PC1 + PC2`) جمعنا `60% + 25% = 85%` (وفقدنا فقط `15%`).",
          "الخطوة 3: لأول ثلاثة مكوّنات (`PC1 + PC2 + PC3`) جمعنا `60% + 25% + 10% = 95%` (وفقدنا فقط `5%` بـ `PC4`)."
        ],
        examTip: "المكوّنات مرتبة دايماً تنازلياً من الأكبر للأصغر (`60% > 25% > 10% > 5%`)، وفي الكود بنحسب الجدول التراكمي ده بسطر واحد: `np.cumsum(pca_all.explained_variance_ratio_)`."
      }
    },
    {
      id: "8.7",
      kind: "notebook",
      slideRef: "Slide 50",
      shortLabelAr: "اختيار أفضل عدد مكوّنات PCA",
      titleEn: "PCA Solved Problem — Choosing the Optimal Number of PCA Components",
      titleAr: "مسألة محلولة: اختيار العدد الأنسب من مكوّنات PCA لتحقيق عتبة تباين 90%",
      givenEn: "After running PCA on the ORL training dataset, suppose we obtain the following cumulative explained variance results: 50 components → 75%, 100 components → 88%, 150 components → 94%, and 200 components → 97%.",
      requiredEn: "Which configuration should we choose if our target is to retain at least 90% explained variance, and what additional practical criteria must guide the final choice?",
      dataBlocks: [
        {
          type: "table",
          headers: ["PCA Components (k)", "Cumulative Explained Variance", "Meets ≥ 90% Target?"],
          rows: [
            ["50", "75%", "No (75% < 90%)"],
            ["100", "88%", "No (88% < 90%)"],
            ["150", "94%", "Yes — smallest valid choice (94% ≥ 90%)"],
            ["200", "97%", "Yes, but higher cost for +3% extra variance"]
          ]
        }
      ],
      formulas: [
        {
          labelEn: "Minimum Component Selection Criterion (Slide 50)",
          math: "k* = min { k : Cumulative Explained Variance(k) ≥ Target (90%) }",
          latex: "k^{*} = \\min\\Bigl\\{\\, k \\;:\\; \\text{CumVar}(k) \\ge 90\\% \\,\\Bigr\\}",
          noteAr: "نختار أصغر عدد مكوّنات يحقق عتبة التباين المطلوبة، ثم نتحقق من دقة التصنيف و Macro F1 والتكلفة الحسابية."
        }
      ],
      examSteps: [
        {
          titleEn: "Step 1: Compare Each Candidate Against the 90% Target",
          textEn: "Evaluate each configuration sequentially from smallest to largest k:",
          math: "k=50: 75% < 90% (Reject); k=100: 88% < 90% (Reject); k=150: 94% ≥ 90% (Accept); k=200: 97% ≥ 90% (Higher cost)",
          latex: "75\\% < 90\\%\\;(\\text{Reject}), \\quad 88\\% < 90\\%\\;(\\text{Reject}), \\quad 94\\% \\ge 90\\%\\;(\\text{Select } k=150)",
          table: null
        },
        {
          titleEn: "Step 2: Justify Choosing 150 Over 200 Components",
          textEn: "150 components is the smallest configuration satisfying 94% ≥ 90%, saving 50 dimensions compared to 200 components (which only adds 3% variance from 94% to 97%).",
          math: "Gain from 150 → 200: +50 features for only +3% variance",
          latex: "k = 150 \\implies 94\\% \\ge 90\\%",
          table: null
        },
        {
          titleEn: "Step 3: Apply Slide 50's Five Practical Rules for Final Selection",
          textEn: "The final choice must also weigh classification performance (Accuracy and Macro F1-score) and computational cost — never explained variance alone — while strictly fitting PCA on training data only (fit_transform(X_train), transform(X_test)).",
          math: "",
          latex: "",
          table: null
        }
      ],
      finalAnswerEn: "Choose 150 PCA components (94% ≥ 90%), while also evaluating classification Accuracy, Macro F1-score, and computational cost on unseen/validation data.",
      finalAnswerLatex: "k^{*} = 150\\text{ components} \\quad (94\\% \\ge 90\\%)",
      finalAnswerAr: "نختار 150 مكوّناً رئيسياً لأنها أصغر قيمة تحقق 94% ≥ 90%، مع ضرورة التحقق أيضاً من دقة التصنيف و Macro F1 والتكلفة الحسابية.",
      explanationAr: {
        overview: "المسألة المحلولة في `Slide 50` بتختبر قدرتك على اختيار عدد مكوّنات `PCA` المناسب لتحقيق هدف تباين محدّد (`≥ 90%`) دون إهدار حسابي.",
        steps: [
          "الخطوة 1: فحصنا القيم بالترتيب: `50` تعطي `75%` (أقل من `90%`)، و `100` تعطي `88%` (أقل من `90%` بفارق `2%`).",
          "الخطوة 2: عند `150` مكوّن وصلنا إلى `94% ≥ 90%`، فتكون `150` هي أول وأصغر قيمة تحقق الشرط، بينما الانتقال إلى `200` يزيد الأبعاد بمقدار `50` مقابل زيادة طفيفة `3%` فقط.",
          "الخطوة 3: ذكّرنا بقاعدة `Slide 50` المهمة: الاختيار النهائي في المشروع العملي لازم يقارن كمان `Accuracy` و `Macro F1` والتكلفة الحسابية مش التباين التراكمي لوحده."
        ],
        examTip: "دايماً اختار أصغر عدد مكوّنات يحقق الشرط (`≥ Target`)؛ ففي المسألة دي `100` مرفوضة (`88% < 90%`) و `150` هي الإجابة النموذجية (`94% ≥ 90%`)!"
      }
    },
    {
      id: "8.8",
      kind: "notebook",
      slideRef: "Slide 58",
      shortLabelAr: "مسألة كشف وجوه القاعة (4 من 5)",
      titleEn: "Haar Cascade Solved Problem — Classroom Detection Count & Missed Faces",
      titleAr: "مسألة محلولة: تحليل مخرجات Haar Cascade عند اكتشاف 4 وجوه من أصل 5 طلاب",
      givenEn: "Suppose a classroom photograph contains 5 students. Running OpenCV's Haar Cascade detector (detectMultiScale) returns: Number of detected faces: 4.",
      requiredEn: "Answer all three questions from Slide 58: (1) How many faces were detected? (2) Does this mean four students were recognized? (3) Why might one face be missed (false negative)?",
      dataBlocks: [
        {
          type: "table",
          headers: ["Metric", "Value", "Meaning"],
          rows: [
            ["Students present in image", "5", "Ground-truth faces in the photo"],
            ["Detected faces (len(faces))", "4", "Bounding boxes returned by Haar Cascade"],
            ["Missed faces (False Negatives)", "1", "5 − 4 = 1 face not localized"],
            ["Recognized students so far", "0 (Not yet run)", "Classification has not occurred yet"]
          ]
        }
      ],
      formulas: [
        {
          labelEn: "Missed Detections & Detection Rate",
          math: "Missed = Actual − Detected = 5 − 4 = 1; Detection Rate = 4 / 5 = 80%",
          latex: "\\text{Missed} = N_{\\text{actual}} - N_{\\text{detected}} = 5 - 4 = 1, \\qquad \\text{Detection Rate} = \\frac{4}{5} \\times 100 = 80\\%",
          noteAr: "اكتشاف الوجه هو الخطوة الأولى فقط؛ التعرّف على الهوية مرحلة تصنيف منفصلة تماماً."
        }
      ],
      examSteps: [
        {
          titleEn: "Step 1: Determine How Many Faces Were Detected",
          textEn: "From len(faces), exactly 4 faces were detected (meaning 5 − 4 = 1 face was missed as a false negative):",
          math: "Detected faces = 4; Missed faces = 5 − 4 = 1",
          latex: "N_{\\text{detected}} = 4, \\qquad N_{\\text{missed}} = 5 - 4 = 1",
          table: null
        },
        {
          titleEn: "Step 2: Clarify Whether 4 Students Were Recognized",
          textEn: "Answer: NO. Detecting a face only locates its bounding box (x, y, w, h). Identifying who those 4 people are (and rejecting any unregistered Unknown person) is a separate classification stage using PCA + SVM/K-NN/NB + Threshold.",
          math: "",
          latex: "",
          table: null
        },
        {
          titleEn: "Step 3: List the Four Reasons Why One Face Might Be Missed",
          textEn: "Because haarcascade_frontalface_default.xml looks for frontal facial Haar-like patterns above minSize, a face may be missed due to: (1) Face turned sideways (non-frontal pose), (2) Poor lighting / shadows, (3) Face partially covered (occlusion by hand, mask, hair, or another student), or (4) Face too small in the image (e.g., far from camera / below minSize=(30, 30)).",
          math: "",
          latex: "",
          table: null
        }
      ],
      finalAnswerEn: "(1) 4 faces detected (1 missed). (2) NO — detection is not recognition. (3) Missed due to sideways pose, poor lighting, partial coverage, or small face size.",
      finalAnswerLatex: "N_{\\text{detected}} = 4,\\quad N_{\\text{missed}} = 1,\\quad \\text{Recognized?} = \\text{No}",
      finalAnswerAr: "(1) تم اكتشاف 4 وجوه وفات وجه واحد؛ (2) لا يعني ذلك التعرّف على 4 طلاب لأن الاكتشاف منفصل عن التعرّف؛ (3) أسباب فوات الوجه: الالتفات جانبياً، ضعف الإضاءة، التغطية الجزئية، أو صغر حجم الوجه.",
      explanationAr: {
        overview: "المسألة المحلولة في `Slide 58` بتختبر فهمك لدور كاشف `Haar Cascade` وحدوده العملية داخل صورة فصل دراسي.",
        steps: [
          "الخطوة 1: المخرج `Number of detected faces: 4` يعني إن الكاشف لقى `4` مربعات لوجوه وفاته وجه واحد (`5 − 4 = 1` أي `False Negative`).",
          "الخطوة 2: أجبنا بـ `No` على سؤال هل تم التعرّف على `4` طلاب؛ لأن `Haar Cascade` لا يعرف أسماء الطلاب أصلاً بل يحدد أماكن الوجوه فقط.",
          "الخطوة 3: عددنا الأسباب الأربعة الرسمية من `Slide 58` لضياع الوجه الخامس: الوجه ملتفت جانبياً، إضاءة ضعيفة، وجه مغطّى جزئياً، أو وجه صغير جداً في الصورة."
        ],
        examTip: "احفظ الأسباب الأربعة بالظبط زي ما وردت في `Slide 58` (`Turned sideways`, `Poor lighting`, `Partially covered`, `Too small`) لأنها سؤال كلاسيكي في الامتحان!"
      }
    },
    {
      id: "8.9",
      kind: "notebook",
      slideRef: "Slide 62",
      shortLabelAr: "إحداثيات قص الوجه (ROI)",
      titleEn: "Haar Cascade Solved Problem — Bounding Box Coordinates, NumPy ROI Slicing & Dimensions",
      titleAr: "مسألة محلولة: حساب إحداثيات المربع وقص منطقة الوجه (ROI) وأبعاده في NumPy",
      givenEn: "Suppose Haar Cascade detects a face with bounding-box coordinates: x = 100, y = 50, w = 80, h = 100 (where x is the horizontal starting coordinate, y is the vertical starting coordinate, w is face width, and h is face height).",
      requiredEn: "Determine: (1) the top-left and bottom-right corner coordinates, (2) the exact NumPy slicing expression face = gray[...] that extracts the ROI, (3) the extracted width, height, face.shape, and cropped pixel area.",
      dataBlocks: [
        {
          type: "table",
          headers: ["Parameter", "Value", "Axis in NumPy Image"],
          rows: [
            ["x (horizontal start)", "100", "Column start"],
            ["y (vertical start)", "50", "Row start"],
            ["w (face width)", "80", "Number of columns"],
            ["h (face height)", "100", "Number of rows"]
          ]
        }
      ],
      formulas: [
        {
          labelEn: "NumPy ROI Slicing & Bounding-Box Corners (Slides 59 & 62)",
          math: "face = gray[y : y+h, x : x+w]; Top-left = (x, y); Bottom-right = (x+w, y+h); face.shape = (h, w)",
          latex: "\\text{ROI} = \\text{gray}[\\,y : y+h,\\; x : x+w\\,], \\qquad \\text{Bottom-Right} = (x+w,\\; y+h), \\qquad \\text{shape} = (h,\\; w)",
          noteAr: "تذكّر دائماً أن NumPy تستخدم الترتيب `[rows, columns] = [height, width]` أي `[y:y+h, x:x+w]`."
        }
      ],
      examSteps: [
        {
          titleEn: "Step 1: Compute Row Range (Vertical) and Column Range (Horizontal)",
          textEn: "Add height h to y for rows, and width w to x for columns:",
          math: "Rows: y to y + h = 50 to 50 + 100 = 150; Columns: x to x + w = 100 to 100 + 80 = 180",
          latex: "\\text{Rows: } y : y+h = 50 : (50+100) = 50 : 150, \\qquad \\text{Cols: } x : x+w = 100 : (100+80) = 100 : 180",
          table: null
        },
        {
          titleEn: "Step 2: Find the Four Bounding-Box Corners (Especially Bottom-Right)",
          textEn: "Using Slide 59's rectangle convention:",
          math: "Top-left = (100, 50); Top-right = (180, 50); Bottom-left = (100, 150); Bottom-right = (180, 150)",
          latex: "\\text{Top-Left} = (100, 50), \\qquad \\text{Bottom-Right} = (100+80,\\; 50+100) = (180, 150)",
          table: null
        },
        {
          titleEn: "Step 3: Write the Exact NumPy Slicing Expression",
          textEn: "Index rows first (y:y+h) and columns second (x:x+w):",
          math: "face = gray[50:150, 100:180]",
          latex: "\\texttt{face = gray[50:150, 100:180]}",
          table: null
        },
        {
          titleEn: "Step 4: Calculate Extracted Width, Height, Shape & Cropped Pixel Area",
          textEn: "Verify dimensions and total pixels in the cropped ROI:",
          math: "Height = 150 − 50 = 100 px; Width = 180 − 100 = 80 px; face.shape = (100, 80); Area = 100 × 80 = 8,000 pixels",
          latex: "\\text{Height} = 100\\text{ px},\\quad \\text{Width} = 80\\text{ px},\\quad \\text{face.shape} = (100, 80),\\quad \\text{Area} = 100 \\times 80 = 8{,}000\\text{ px}",
          table: null
        }
      ],
      finalAnswerEn: "Extracted region: face = gray[50:150, 100:180]; bottom-right corner = (180, 150); Width = 80 px, Height = 100 px → face.shape = (100, 80) (Area = 8,000 pixels).",
      finalAnswerLatex: "\\texttt{gray[50:150, 100:180]}, \\quad \\text{Bottom-Right}=(180,150), \\quad \\text{face.shape}=(100,80), \\quad \\text{Area}=8{,}000\\text{ px}",
      finalAnswerAr: "القص الصحيح هو `face = gray[50:150, 100:180]`، والركن السفلي الأيمن هو `(180, 150)`، والعرض `80` بكسل والارتفاع `100` بكسل، فيكون `face.shape = (100, 80)` بمساحة `8,000` بكسل.",
      explanationAr: {
        overview: "المسألة المحلولة في `Slide 62` من أهم مسائل الامتحان العملية لأنها تختبر الدقة في فهرسة مصفوفات `NumPy` عند قص منطقة الوجه (`ROI`) من إحداثيات `OpenCV`.",
        steps: [
          "الخطوة 1: حدّدنا نطاق الصفوف (الرأسي) من `y = 50` إلى `y + h = 50 + 100 = 150`.",
          "الخطوة 2: حدّدنا نطاق الأعمدة (الأفقي) من `x = 100` إلى `x + w = 100 + 80 = 180`، ومنها الركن السفلي الأيمن `(180, 150)`.",
          "الخطوة 3: كتبنا `gray[50:150, 100:180]` بالترتيب `[rows, cols]`، فكانت الأبعاد `(100, 80)` (100 صف ارتفاعاً × 80 عموداً عرضاً = 8,000 بكسل)."
        ],
        examTip: "اوعى تبدأ بـ `x` قبل `y` في `NumPy`! افتكر دايماً: `cv2.rectangle` بتاخد `(x, y)`، لكن القص في `NumPy` بياخد `[y:y+h, x:x+w]`!"
      }
    },
    {
      id: "8.10",
      kind: "notebook",
      slideRef: "Slides 63, 65 & 66",
      shortLabelAr: "توحيد مقاسات الوجوه الـ 3",
      titleEn: "Solved Example — Resizing Detected Faces to Uniform Dimensions Before Classification",
      titleAr: "مثال محلول: لماذا نُوحّد مقاسات الوجوه المكتشفة (3 وجوه بأحجام مختلفة) قبل التصنيف",
      givenEn: "Suppose Haar Cascade detects three faces in a classroom photo with different cropped bounding-box dimensions: Face A = 100 × 80, Face B = 120 × 95, and Face C = 90 × 75. Our ORL-trained PCA + SVM pipeline expects 112 × 92 grayscale faces (resized via cv2.resize(face, (92, 112))).",
      requiredEn: "(1) Compute each face's raw feature count BEFORE resizing to show why they cannot enter the classifier directly. (2) Show each face's dimensions and feature count AFTER resizing to 112 × 92. (3) State clearly why all detected faces must be resized to the same dimensions.",
      dataBlocks: [
        {
          type: "table",
          headers: ["Face", "Original Dimensions (H × W)", "Raw Pixels Before Resizing"],
          rows: [
            ["Face A", "100 × 80", "8,000 features"],
            ["Face B", "120 × 95", "11,400 features"],
            ["Face C", "90 × 75", "6,750 features"]
          ]
        }
      ],
      formulas: [
        {
          labelEn: "Uniform Feature-Vector Length After Resizing (Slides 65–66)",
          math: "D_resized = H_target × W_target = 112 × 92 = 10,304 features (shape: (10304,))",
          latex: "D_{\\text{resized}} = H_{\\text{target}} \\times W_{\\text{target}} = 112 \\times 92 = 10{,}304",
          noteAr: "بعد توحيد المقاس بـ `cv2.resize(face, (92, 112))` تنتج كل الوجوه متجهات خصائص متطابقة الطول (10,304) يمكن تمريرها لـ PCA والمصنّف."
        }
      ],
      examSteps: [
        {
          titleEn: "Step 1: Compute Raw Feature Counts Before Resizing",
          textEn: "Calculate the incompatible feature vector lengths of the three raw crops:",
          math: "Face A: 100×80 = 8,000; Face B: 120×95 = 11,400; Face C: 90×75 = 6,750 (All different!)",
          latex: "D_A = 100 \\times 80 = 8{,}000, \\qquad D_B = 120 \\times 95 = 11{,}400, \\qquad D_C = 90 \\times 75 = 6{,}750",
          table: null
        },
        {
          titleEn: "Step 2: Resize Every Face to (112 × 92) and Recompute Feature Counts",
          textEn: "Apply cv2.resize(face, (92, 112)), normalize / 255.0, and flatten to shape (10304,):",
          math: "All three faces → 112 × 92 = 10,304 features each",
          latex: "D'_A = D'_B = D'_C = 112 \\times 92 = 10{,}304\\text{ features}",
          table: {
            type: "table",
            headers: ["Face", "New Dimensions (H × W)", "Number of Features", "Vector Shape"],
            rows: [
              ["Face A", "112 × 92", "10,304", "(10304,)"],
              ["Face B", "112 × 92", "10,304", "(10304,)"],
              ["Face C", "112 × 92", "10,304", "(10304,)"]
            ]
          }
        },
        {
          titleEn: "Step 3: State the Exact Slide 66 Answer & Pipeline Connection",
          textEn: "Answer: We resize all faces to the same dimensions so that every face produces the exact same number of input features (10,304), allowing the fitted PCA transformation and classifier (SVM / K-NN / NB) to process them consistently.",
          math: "",
          latex: "",
          table: null
        }
      ],
      finalAnswerEn: "Before resizing: 8,000 / 11,400 / 6,750 features (incompatible). After resizing all three to 112 × 92: each yields exactly 10,304 features so the classifier can process them consistently.",
      finalAnswerLatex: "\\text{Before: } (8{,}000,\\; 11{,}400,\\; 6{,}750) \\;\\longrightarrow\\; \\text{After } (112\\times 92):\\; 10{,}304\\text{ features each}",
      finalAnswerAr: "قبل توحيد المقاس تنتج الوجوه الثلاثة أطوالاً متنافرة (8,000 و 11,400 و 6,750 خاصية)؛ وبعد تغيير حجمها إلى 112 × 92 ينتج كل وجه 10,304 خاصية بالضبط ليتمكن PCA والمصنّف من معالجتها باتساق.",
      explanationAr: {
        overview: "المثال المحلول في `Slide 66` يوضّح عملياً ليه خطوة `Resizing` إلزامية بين `Haar Cascade` وبين `PCA` والمصنّف.",
        steps: [
          "الخطوة 1: حسبنا عدد البكسلات لكل وجه مقصوص قبل تغيير الحجم: `Face A = 8,000`، `Face B = 11,400`، `Face C = 6,750`؛ وده مستحيل يدخل على `PCA` أو `SVM` المدرَّب على طول ثابت `10,304`.",
          "الخطوة 2: طبّقنا `cv2.resize(face, (92, 112))` (لاحظ ترتيب `(width, height)` في `OpenCV`) فصارت الأبعاد الجديدة لكل الوجوه `112 × 92` أي `10,304` خاصية لكل وجه.",
          "الخطوة 3: بعد التوحيد والتطبيع (`/ 255.0`) والتسطيح إلى `(10304,)`، يدخل كل وجه بنفس التمثيل على نفس نموذج `PCA` المدرَّب مسبقاً."
        ],
        examTip: "تذكّر تحذير `Slide 63`: حتى بعد التوحيد إلى `112 × 92`، لقطات الكاميرا تختلف في الإضاءة والقص عن صور `ORL` الجاهزة، ولذا يجب تدريب وتحقق النظام الواقعي على صور كاميرا تمثيلية!"
      }
    },
    {
      id: "8.11",
      kind: "notebook",
      slideRef: "Slide 71",
      shortLabelAr: "تفسير تنبؤ المصنّف s12",
      titleEn: "Supervised Learning Solved Problem — 40 Registered Students & Interpreting Predicted identity: s12",
      titleAr: "مسألة محلولة: تفسير مخرج المصنّف المُوجَّه (Predicted identity: s12) لنظام من 40 طالباً",
      givenEn: "Suppose the face recognition attendance system has labeled training data (X, y) for 40 registered students (classes s1 through s40). A new unseen face image is submitted to the trained supervised classifier, which outputs: Predicted identity: s12.",
      requiredEn: "Answer all three exact questions from Slide 71: (1) Is s12 a training image? (2) What does the prediction mean? (3) Does this guarantee that the person is really Student 12?",
      dataBlocks: [
        {
          type: "table",
          headers: ["Question (Slide 71)", "Exact Answer", "Core Justification"],
          rows: [
            [
              "1. Is s12 a training image?",
              "No",
              "s12 is a class label representing a person (Person/Student 12), not an individual image file"
            ],
            [
              "2. What does the prediction mean?",
              "Class assignment to s12",
              "The trained model mapped the new face's features to class s12"
            ],
            [
              "3. Does this guarantee the person is really Student 12?",
              "No",
              "Classifier accuracy (possible misclassification) and unknown-person rejection must be evaluated separately"
            ]
          ]
        }
      ],
      formulas: [
        {
          labelEn: "Supervised Multi-Class Face Classifier Mapping (Slides 68 & 71)",
          math: "f : x_new ∈ R^k → ŷ ∈ {s1, s2, ..., s40}",
          latex: "f:\\; x_{\\text{new}} \\in \\mathbb{R}^{k} \\;\\longrightarrow\\; \\hat{y} \\in \\{s_1, s_2, \\dots, s_{40}\\}",
          noteAr: "المصنّف المُوجَّه العادي يربط أي متجه وجه بأحد التصنيفات الـ 40 المعروفة، حتى لو أخطأ أو كان الشخص غريباً غير مسجّل."
        }
      ],
      examSteps: [
        {
          titleEn: "Step 1: Answer Q1 — Is s12 a Training Image?",
          textEn: "No. In the ORL dataset, individual training images are .pgm files (1.pgm to 10.pgm) inside folders; s12 is a class label (y) representing one registered student (Student 12).",
          math: "s12 ∈ Y = {s1, ..., s40} (class label, NOT a single image)",
          latex: "s_{12} \\in \\mathcal{Y} = \\{s_1, s_2, \\dots, s_{40}\\}",
          table: null
        },
        {
          titleEn: "Step 2: Answer Q2 — What Does the Prediction Mean?",
          textEn: "The trained supervised classifier (SVM / K-NN / Naive Bayes) evaluated the new face's feature vector and assigned it to the class represented by s12 based on patterns learned from labeled training examples (X_train, y_train).",
          math: "ŷ = f(x_new) = s12",
          latex: "\\hat{y} = f(x_{\\text{new}}) = s_{12}",
          table: null
        },
        {
          titleEn: "Step 3: Answer Q3 — Does This Guarantee the Person Is Really Student 12?",
          textEn: "No. Two separate risks remain: (a) the classifier has finite accuracy and may misclassify another registered student as s12, and (b) a closed-set 40-class classifier forces an unregistered stranger (Unknown) into one of the 40 classes unless a separate unknown-person rejection check (e.g., distance threshold d_min ≤ T) is applied.",
          math: "",
          latex: "",
          table: null
        }
      ],
      finalAnswerEn: "(1) No — s12 is a class label, not a training image. (2) The classifier assigned the new face to class s12. (3) No — classification accuracy and unknown-person rejection must be evaluated separately.",
      finalAnswerLatex: "\\text{Q1: No (class label)}, \\qquad \\text{Q2: Assigned to } s_{12}, \\qquad \\text{Q3: No (accuracy \\& unknown rejection required)}",
      finalAnswerAr: "(1) لا، `s12` هي تسمية فئة (`Class label`) تمثّل طالباً وليست صورة تدريب؛ (2) التنبؤ يعني إسناد الوجه الجديد إلى الفئة `s12`؛ (3) لا يضمن أنه الطالب 12 فعلاً لأنه يجب تقييم الدقة وتطبيق رفض المجهولين بشكل مستقل.",
      explanationAr: {
        overview: "المسألة المحلولة في `Slide 71` بتختبر الفهم العميق لمعنى مخرج المصنّف المُوجَّه وحدود الثقة فيه داخل نظام حضور حقيقي.",
        steps: [
          "الخطوة 1: فرّقنا بين ملف الصورة (`1.pgm..10.pgm`) وبين اسم الفئة (`s12`)؛ فالمصنّف يُخرج `Class label` لا صورة بعينها.",
          "الخطوة 2: أوضحنا إن التنبؤ `s12` يعني أن النموذج وجد خصائص الوجه الجديد أقرب لأنماط الفئة `s12` بناءً على التدريب المتوسّم.",
          "الخطوة 3: نفينا ضمان الهوية `100%` لسببين: احتمال خطأ التصنيف نفسه (`Accuracy < 100%`)، واحتمال أن يكون الشخص أصلاً غريباً غير مسجّل أُجبر على اختيار أقرب طالب ما لم نطبّق عتبة رفض الغرباء."
        ],
        examTip: "المسألة دي هي الجسر المباشر لمسألة `Slide 88`: المصنّف العادي ذو الـ `40` فئة دايماً بيطلع اسم طالب حتى لو الشخص غريب، عشان كده بنحتاج `Distance-based rejection`!"
      }
    },
    {
      id: "8.12",
      kind: "notebook",
      slideRef: "Slides 85–88",
      shortLabelAr: "مصفوفة الالتباس ورفض Unknown",
      titleEn: "Confusion Matrix Accuracy & Error Analysis + Distance-Based Unknown Face Rejection",
      titleAr: "حسابات مصفوفة الالتباس والمقاييس (Slide 86) وقاعدة رفض الوجوه المجهولة بالمسافة (Slide 88)",
      givenEn: "Part A (Slide 86): A 3-student face recognition confusion matrix (Rows = Actual student, Columns = Predicted student) has Row A = [8, 1, 1], Row B = [2, 7, 1], Row C = [0, 2, 8]. Part B (Slide 85): Suppose SVM achieves 95% overall accuracy but performs poorly on several students. Part C (Slide 88): Our attendance classifier is trained on 40 registered students and receives a new face vector x in PCA space with known training samples x_i and rejection threshold T.",
      requiredEn: "Part A: Compute total test images, correct predictions, overall accuracy, per-student errors, identify which student has the most classification errors, and compute per-class Precision, Recall, F1, and Macro F1. Part B: State whether we should automatically select the 95% SVM model. Part C: Write the Euclidean distance formula in PCA space and the distance-based decision rule to accept a known student or reject an Unknown face.",
      dataBlocks: [
        {
          type: "table",
          headers: ["Actual \\ Predicted", "Student A", "Student B", "Student C", "Row Total"],
          rows: [
            ["Student A", "8 (Correct)", "1", "1", "10"],
            ["Student B", "2", "7 (Correct)", "1", "10"],
            ["Student C", "0", "2", "8 (Correct)", "10"]
          ]
        }
      ],
      formulas: [
        {
          labelEn: "Confusion Matrix Overall Accuracy & Macro F1 (Slides 84–86)",
          math: "Accuracy = (Diagonal Sum / Total) × 100; F1_c = 2·P_c·R_c / (P_c + R_c); Macro F1 = (1/C) Σ F1_c",
          latex: "\\text{Accuracy} = \\frac{\\sum_{c} \\text{CM}_{c,c}}{\\sum_{r,c} \\text{CM}_{r,c}} \\times 100, \\qquad F_{1,c} = \\frac{2 P_c R_c}{P_c + R_c}, \\qquad \\text{Macro } F_1 = \\frac{1}{C}\\sum_{c=1}^{C} F_{1,c}",
          noteAr: "القطر الرئيسي يجمع التنبؤات الصحيحة، وخارج القطر يمثل الأخطاء؛ ويمنح Macro F1 كل طالب وزناً متساوياً."
        },
        {
          labelEn: "Euclidean Distance in PCA Space & Unknown Face Rejection Rule (Slide 88)",
          math: "d(x, x_i) = √(Σ_{j=1}^{n} (x_j − x_{ij})²); Known if d_min ≤ T, Unknown if d_min > T",
          latex: "d(x, x_i) = \\sqrt{\\sum_{j=1}^{n} (x_j - x_{ij})^{2}}, \\qquad \\text{Prediction} = \\begin{cases} \\text{Known identity}, & d_{\\min} \\le T \\\\ \\text{Unknown}, & d_{\\min} > T \\end{cases}",
          noteAr: "تُقاس المسافة الإقليدية لأقرب عيّنة تدريب d_min في فضاء PCA؛ فإذا تجاوزت العتبة T يُرفض الوجه كـ Unknown ولا يُسجّل حضور."
        }
      ],
      examSteps: [
        {
          titleEn: "Step 1 (Slide 86): Count Total Test Images & Diagonal Correct Predictions",
          textEn: "Sum every row for total test images, and sum the main diagonal for correct classifications:",
          math: "Total = 10 + 10 + 10 = 30; Correct = 8 + 7 + 8 = 23",
          latex: "\\text{Total} = 10 + 10 + 10 = 30, \\qquad \\text{Correct} = 8 + 7 + 8 = 23",
          table: null
        },
        {
          titleEn: "Step 2 (Slide 86): Compute Overall Accuracy & Per-Student Error Counts",
          textEn: "Divide correct predictions by total images and sum off-diagonal errors in each row:",
          math: "Accuracy = (23 / 30) × 100 = 76.67%; Errors → A: 1+1=2, B: 2+1=3 (Most errors!), C: 0+2=2",
          latex: "\\text{Accuracy} = \\frac{23}{30} \\times 100 = 76.67\\%",
          table: {
            type: "table",
            headers: ["Student", "Correct", "Errors (Off-Diag)", "Precision", "Recall", "F1-Score"],
            rows: [
              ["A", "8", "2 (1 as B, 1 as C)", "8/10 = 0.80", "8/10 = 0.80", "0.80"],
              ["B", "7", "3 (2 as A, 1 as C) — Most!", "7/10 = 0.70", "7/10 = 0.70", "0.70"],
              ["C", "8", "2 (2 as B)", "8/10 = 0.80", "8/10 = 0.80", "0.80"]
            ]
          }
        },
        {
          titleEn: "Step 3 (Slides 85–86): Compute Macro F1 & Answer the 95% SVM Question",
          textEn: "Average the three student F1 scores: Macro F1 = (0.80 + 0.70 + 0.80)/3 = 2.30/3 = 0.7667 (76.67%). Regarding Slide 85: if SVM achieves 95% accuracy but performs poorly on some students, should we automatically select it? NO — we must inspect per-class performance, Macro F1-score, and the confusion matrix.",
          math: "Macro F1 = (0.80 + 0.70 + 0.80) / 3 = 0.7667 (76.67%)",
          latex: "\\text{Macro } F_1 = \\frac{0.80 + 0.70 + 0.80}{3} = \\frac{2.30}{3} \\approx 0.7667",
          table: null
        },
        {
          titleEn: "Step 4 (Slide 88): Resolve the 40-Student Unregistered Face Problem",
          textEn: "A conventional 40-class SVM assigns even an unregistered visitor to one of the 40 known classes (causing false attendance). To prevent this, compute the minimum Euclidean distance d_min = min_i d(x, x_i) in PCA feature space: accept the predicted student ONLY if d_min ≤ T (record attendance once), and reject as Unknown if d_min > T (do NOT record attendance).",
          math: "d_min = min_i d(x, x_i); Accept iff d_min ≤ T; Reject as Unknown iff d_min > T",
          latex: "d_{\\min} = \\min_{i} d(x, x_i) \\implies \\begin{cases} d_{\\min} \\le T \\;\\Rightarrow\\; \\text{Known identity (Mark Present)} \\\\ d_{\\min} > T \\;\\Rightarrow\\; \\text{Unknown (Not Recorded)} \\end{cases}",
          table: null
        }
      ],
      finalAnswerEn: "Slide 86: Accuracy = 23/30 = 76.67%, Macro F1 = 0.7667, Student B has the most errors (3 vs. 2 each for A & C). Slide 85: Do NOT auto-select on accuracy alone. Slide 88: Accept Known identity iff d_min ≤ T, else reject as Unknown (d_min > T).",
      finalAnswerLatex: "\\text{Accuracy} = \\frac{23}{30}\\times 100 = 76.67\\%, \\quad \\text{Most errors: Student B (3)}, \\quad \\text{Accept iff } d_{\\min} \\le T",
      finalAnswerAr: "الدقة الكلية = 23 / 30 = 76.67% و Macro F1 = 0.7667، والطالب B لديه أكبر عدد من الأخطاء (3 أخطاء مقابل خطأين لكل من A و C)؛ ولا يُختار النموذج بدقة 95% تلقائياً دون فحص Macro F1 ومصفوفة الالتباس؛ ولرفض الغرباء في نظام الـ 40 طالباً تُقبل الهوية فقط عند d_min ≤ T وتُرفض كـ Unknown عند d_min > T.",
      explanationAr: {
        overview: "المسألة الأخيرة دي بتجمع أهم تلات أفكار تقييم وقرار في نهاية المشروع (`Slides 85–88`): قراءة وحساب مصفوفة الالتباس، تفسير مقاييس التقييم `Macro F1`، ومعالجة مشكلة الغرباء بعتبة المسافة الإقليدية في فضاء `PCA`.",
        steps: [
          "الخطوة 1 (`Slide 86`): جمعنا القطر الرئيسي (`8 + 7 + 8 = 23`) وقسمناه على الإجمالي (`10 + 10 + 10 = 30`) فكانت الدقة الكلية `76.67%`.",
          "الخطوة 2 (`Slide 86`): حسبنا أخطاء كل صف خارج القطر: `A` عنده خطآن (`1+1`)، `B` عنده `3` أخطاء (`2+1` — الأكثر خطأً!)، `C` عنده خطآن (`0+2`)؛ وطلعت الدقة/الاستدعاء/F1: `0.80` لـ A و C، و `0.70` لـ B، بمتوسط `Macro F1 = 0.7667`.",
          "الخطوة 3 (`Slides 85 & 88`): أوضحنا عدم كفاية الدقة الكلية وحدها عند ضعف الأداء على بعض الطلاب، ثم كتبنا قانون المسافة الإقليدية `d(x, x_i)` وقاعدة القرار `d_min ≤ T` للقبول و `d_min > T` للرفض كـ `Unknown`."
        ],
        examTip: "تأكّد في مصفوفة الالتباس إن أخطاء الطالب تُحسب من صفّه (خارج القطر)، وفي قاعدة `Slide 88` راجع اتجاه المتباينة: المسافة الصغيرة (`≤ T`) تعني وجهاً معروفاً قريباً من التدريب، والمسافة الكبيرة (`> T`) تعني وجهاً غريباً `Unknown`!"
      }
    }
  ]
});
