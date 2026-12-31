window.registerLecture('pattern', {
  id: 2,
  number: 2,
  pdfId: 'pattern-lec-2',
  badgeAr: 'المحاضرة 2',
  headerLabelEn: 'Lecture 02',
  titleEn: 'Introduction to Pattern Recognition & Project Setup',
  titleAr: 'أنواع التجميع ومراحل النظام العام ومفردات المادة وإعداد بيئة بايثون',
  subtitleAr: 'Partitional vs Hierarchical Clustering، مخطط المراحل السبع والإشارات d(t) إلى x(k)، مفردات Lab 01، مشروع أرقام MNIST، وكود فحص البيئة lab1_setup.py (مرقّم على ملف الـ 27 شريحة)',
  mcqs: [
    {
      num: 1,
      type: "mcq",
      questionEn: "Which option accurately matches the Lecture 02 Objectives and Agenda (Slides 2–3) together with the continuous course project?",
      options: {
        A: "Derive Bayes decision rules, compare linear classifiers, and build a face-based attendance project across the labs",
        B: "Understand Pattern Recognition, prepare the Python environment, study clustering types and the general system, and build a Handwritten Digit Recognition System",
        C: "Design hierarchical dendrogram metrics, benchmark kernel SVMs, and build a real-time speech waveform classification pipeline in Python",
        D: "Configure C++ sensor interfaces, implement Laplacian smoothing on text data, and evaluate multi-class confusion matrices using Kaggle datasets"
      },
      answer: "B",
      hintAr: {
        questionExplain: "السؤال يجمع بين هدفي اليوم وبنود جدول الأعمال والمشروع العملي المستمر في افتتاحية المحاضرة الثانية.",
        conceptClue: "راجع الشريحتين 2 و3: المحاضرة تأسيسية تركز على معنى العلم وتجهيز بيئة بايثون ونوعَي التجميع والنظام العام.",
        watchOut: "المصنّفات المتقدمة مثل بايز أو آلة متجهات الدعم أو مشروع الحضور بالوجوه تنتمي لمحاضرات لاحقة في المنهج."
      },
      whyEn: "Slide 2 sets Today's goal as understanding Pattern Recognition and preparing the Python environment for the Handwritten Digit Recognition System project. Slide 3 Agenda covers What is Pattern Recognition?, Types of Clustering, and General Classification System.",
      explanationAr: {
        questionExplain: "السؤال يتحقق من الإلمام بمحاور المحاضرة الثانية ومشروعها العملي مقارنة ببقية محاضرات المقرر.",
        summary: "تهدف المحاضرة الثانية إلى فهم مفهوم التعرف على الأنماط وتجهيز بيئة بايثون لبناء مشروع التعرف على الأرقام المكتوبة بخط اليد `Handwritten Digit Recognition System`، وتغطي جدول أعمال مكوّن من التعرف على الأنماط وأنواع التجميع والنظام العام للتصنيف.",
        details: [
          "في `Slide 1`: المقرر `Pattern Recognition (HU103)` والمحاضرة `Lecture 02: Introduction to Pattern Recognition & Project Setup` للأستاذ الدكتور مينا س. يونان.",
          "في `Slide 2`: بندا `Today's goal` هما فهم التعرف على الأنماط وتجهيز بيئة `Python`، والمشروع هو `Handwritten Digit Recognition System`.",
          "في `Slide 3`: بنود `Agenda` الثلاثة هي `What is Pattern Recognition?` و `Types of Clustering` و `General Classification System`."
        ],
        whyOthersWrong: "• الاختيار (A): يصف محتوى محاضرات لاحقة (`Lecture 03` عن بايز و `Lectures 08–09` عن حضور الطلاب بالوجوه).\n• الاختيار (C): يضيف مواضيع متقدمة غير مطروحة هنا مثل `SVM` وتصنيف موجات الكلام.\n• الاختيار (D): يخلط بين هذه المحاضرة وتنعيم لابلاس (`Lecture 04`) وبرمجة مستشعرات غير مذكورة."
      }
    },
    {
      num: 2,
      type: "mcq",
      questionEn: "Which definition BEST describes Partitional Clustering as introduced on Slide 4?",
      options: {
        A: "Constructing a nested tree of clusters that records every merge or split step across all distance levels inside a dendrogram",
        B: "Assigning each labeled training object to one of K known categories by estimating class means and maximizing decision scores",
        C: "Dividing N objects into K disjoint partitions with no hierarchical structure while optimizing a mathematical clustering criterion",
        D: "Iteratively splitting one root cluster containing all N objects into smaller overlapping groups until every pair shares a label"
      },
      answer: "C",
      hintAr: {
        questionExplain: "السؤال يسأل عن التعريف الدقيق للتجميع التقسيمي `Partitional Clustering`.",
        conceptClue: "اسأل نفسك: هل هذا النوع يبني شجرة متداخلة أم يقسّم الكائنات مباشرة إلى مجموعات منفصلة غير متداخلة؟ وهل يحتاج تسميات؟",
        watchOut: "الكلمات الفارقة هي `disjoint` (منفصلة غير متداخلة) و `without hierarchical structure` (بلا بنية هرمية)."
      },
      whyEn: "Slide 4 defines Partitional Clustering as dividing N objects into K disjoint partitions without hierarchical structure, optimizing a mathematical criterion (typically minimizing WCSS).",
      explanationAr: {
        questionExplain: "السؤال يميّز بين التجميع التقسيمي والتجميع الهرمي والتصنيف الموجّه.",
        summary: "التجميع التقسيمي `Partitional Clustering` يقسّم `N` كائناً إلى `K` أقسام منفصلة `disjoint partitions` بدون أي بنية هرمية، معتمداً على تحسين معيار رياضي مثل تقليل `WCSS`.",
        details: [
          "كلمة `disjoint` تعني أن كل عنصر يقع في مجموعة واحدة فقط بلا تداخل بين المجموعات.",
          "لا توجد شجرة متداخلة أو تاريخ دمج/تقسيم كما في التجميع الهرمي.",
          "التجميع بأكمله يُعد أسلوباً غير موجّه `unsupervised` لا يستخدم تسميات `labels` مسبقة."
        ],
        whyOthersWrong: "• الاختيار (A): يصف التجميع الهرمي `Hierarchical Clustering` وليس التقسيمي.\n• الاختيار (B): يصف تصنيفاً موجّهاً (`Supervised Classification`) بوجود فئات معروفة وتسميات.\n• الاختيار (D): يصف جزئياً التجميع الهرمي التنازلي لكنه يخطئ بإضافة التداخل `overlapping` والتسميات."
      }
    },
    {
      num: 3,
      type: "mcq",
      questionEn: "What optimization criterion is typically used by a partitional clustering algorithm according to Slides 4–5?",
      options: {
        A: "Minimizing the Within-Cluster Sum of Squares (WCSS) from the mean within each cluster",
        B: "Maximizing the Within-Cluster Sum of Squares (WCSS) so points spread farther from the mean",
        C: "Minimizing the inter-cluster distance between the means of different disjoint partitions",
        D: "Maximizing the total height of the dendrogram generated by merging the closest object pairs"
      },
      answer: "A",
      hintAr: {
        questionExplain: "السؤال يركز على المعيار الرياضي الذي تسعى خوارزمية التجميع التقسيمي لتحسينه.",
        conceptClue: "المجموعة الجيدة تكون نقاطها متقاربة من مركزها `mean` وليست مشتتة بعيداً عنه؛ فهل نريد تصغير أم تعظيم مربع المسافة داخل المجموعة؟",
        watchOut: "فرّق بين المسافة **داخل** المجموعة `Within-Cluster` (نصغّرها) والمسافة **بين** المجموعات `inter-cluster` (لا نصغّرها)."
      },
      whyEn: "Slide 4 specifies minimizing Within-Cluster Sum of Squares (WCSS), and Slide 5 writes: minimization of the sum of squared distance from the mean within each cluster.",
      explanationAr: {
        questionExplain: "السؤال يختبر المعنى الرياضي واتجاه التحسين (`minimize` مقابل `maximize`) في `Partitional Clustering`.",
        summary: "المعيار الرياضي المعتاد هو **تقليل** مجموع مربعات المسافات داخل كل مجموعة `Within-Cluster Sum of Squares (WCSS)` أي تقليل بُعد كل نقطة عن متوسط مجموعتها `mean`.",
        details: [
          "في `Slide 4`: `typically minimizing Within-Cluster Sum of Squares (WCSS)`.",
          "في `Slide 5`: `minimization of the sum of squared distance from the mean within each cluster`.",
          "كلما صغرت `WCSS` زاد تماسك النقاط حول المركز `+` المرسوم داخل كل مجموعة."
        ],
        whyOthersWrong: "• الاختيار (B): يعكس الاتجاه إلى تعظيم `WCSS` مما يشتت نقاط المجموعة الواحدة.\n• الاختيار (C): تقليل المسافة بين متوسطات مجموعات مختلفة يجعل المجموعات تندمج بدلاً من أن تنفصل بوضوح.\n• الاختيار (D): الـ `dendrogram` يخص التجميع الهرمي وليس التقسيمي."
      }
    },
    {
      num: 4,
      type: "mcq",
      questionEn: "When moving from the top diagram (k = 2) to the bottom diagram (k = 3) on Slide 5, how are the objects redistributed across Clusters A, B, and C?",
      options: {
        A: "Triangles split into Cluster A (left) and Cluster B (right), while all squares stay grouped together in Cluster C",
        B: "All objects merge into Cluster A and Cluster B, leaving Cluster C reserved only for future unseen test samples",
        C: "Left squares join the triangles inside Cluster A, while right squares form Cluster B and the centroid forms Cluster C",
        D: "Cluster A continues to hold the triangles, while the squares split into Cluster B (left group) and Cluster C (right group)"
      },
      answer: "D",
      hintAr: {
        questionExplain: "السؤال يتتبّع الفرق البصري بين الرسم العلوي `k=2` والرسم السفلي `k=3` في الشريحة 5.",
        conceptClue: "راقب أي شكل هندسي ظل في مجموعة واحدة في كلا الرسمين وأي شكل انقسم إلى مجموعتين منفصلتين (`B` و `C`).",
        watchOut: "علامة `+` داخل كل دائرة تمثل مركز المجموعة `mean / centroid` وليست كائناً أو مجموعة مستقلة."
      },
      whyEn: "Slide 5: Top (k=2) has Cluster A (triangles) and Cluster B (squares). Bottom (k=3) retains Cluster A (triangles) and splits the squares into Cluster B (left group) and Cluster C (right group).",
      explanationAr: {
        questionExplain: "السؤال يتحقق من قراءة رسم `Partitional Clustering` في الشريحة 5 بدقة.",
        summary: "عند `k=2` تضم `Cluster A` المثلثات و `Cluster B` جميع المربعات؛ وعند `k=3` تبقى المثلثات كما هي في `Cluster A` بينما تنقسم المربعات إلى `Cluster B` للمجموعة اليسرى و `Cluster C` للمجموعة اليمنى.",
        details: [
          "في الرسم العلوي (`k=2`): مجموعتان (`A` مثلثات، `B` كل المربعات).",
          "في الرسم السفلي (`k=3`): ثلاث مجموعات (`A` مثلثات، `B` مربعات يسار، `C` مربعات يمين).",
          "فصل مجموعتي المربعات يضع مركز `+` قريباً من كل مجموعة فرعية فيقلل مجموع مربعات المسافات."
        ],
        whyOthersWrong: "• الاختيار (A): يعكس المثلثات بالمربعات؛ المثلثات لم تنقسم.\n• الاختيار (B): التجميع هنا غير موجّه ولا توجد فئة محجوزة لعينات اختبار.\n• الاختيار (C): المثلثات والمربعات لا تندمج في `A` ورمز `+` مركز المجموعة وليس مجموعة مستقلة."
      }
    },
    {
      num: 5,
      type: "mcq",
      questionEn: "What does the '+' marker drawn inside each oval cluster on Slide 5 represent conceptually in WCSS-based partitional clustering?",
      options: {
        A: "The farthest outlier object that must be removed before computing cluster variance",
        B: "The cluster mean (centroid) from which squared distances of member objects are summed and minimized",
        C: "The split threshold separating agglomerative merges from divisive splits in the tree",
        D: "The ground-truth class label assigned by a human supervisor during training"
      },
      answer: "B",
      hintAr: {
        questionExplain: "السؤال يربط بين علامة `+` الموجودة داخل كل دائرة في رسم الشريحة 5 وبين القانون النصي بجوارها.",
        conceptClue: "اقرأ النص الأحمر في الشريحة 5: المجموع يعتمد على المسافة بين كل نقطة ونقطة مرجعية واحدة داخل كل مجموعة.",
        watchOut: "تذكّر أن التجميع التقسيمي يعمل بلا تسميات بشرية وبلا شجرة هرمية."
      },
      whyEn: "Slide 5 marks the cluster mean/centroid with '+' inside each cluster oval; WCSS minimizes the sum of squared distances from each object to its cluster's mean.",
      explanationAr: {
        questionExplain: "السؤال يوضح المعنى الهندسي لعلامة `+` في رسومات التجميع التقسيمي بالشريحة 5.",
        summary: "علامة `+` داخل كل مجموعة تمثل **المتوسط الحسابي أو المركز** `mean / centroid` الذي تُقاس وتُربَّع وتُجمَع المسافات من كل نقطة في المجموعة إليه بهدف تقليلها.",
        details: [
          "عند `k=2` يظهر مركز واحد لكل المربعات (`Cluster B`) وسط المجموعتين اليسرى واليمنى.",
          "عند `k=3` يظهر مركز `+` منفصل داخل المجموعة اليسرى `B` ومركز `+` منفصل داخل المجموعة اليمنى `C`.",
          "اقتراب المركز `+` من أعضاء كل مجموعة هو ما يُخفض `WCSS`."
        ],
        whyOthersWrong: "• الاختيار (A): العلامة تمثل مركز المجموعة لا نقطة شاذة محذوفة.\n• الاختيار (C): لا علاقة للتجميع التقسيمي بعتبات الأشجار الهرمية.\n• الاختيار (D): التجميع غير موجّه فلا توجد تسمية بشرية مسبقة."
      }
    },
    {
      num: 6,
      type: "mcq",
      questionEn: "Which statement accurately captures Hierarchical Clustering and its visual representation (Slide 6)?",
      options: {
        A: "It splits N objects into K flat partitions with no ordering between merges and visualizes centroids with '+' markers",
        B: "It stores labeled feature vectors inside a Features Database and passes learned parameters to a Classifier",
        C: "It assigns new images directly to class labels 0–9 using an 80% / 20% train-test split",
        D: "It constructs a nested tree hierarchy of cluster groupings and visualizes merge/split hierarchies with a Dendrogram"
      },
      answer: "D",
      hintAr: {
        questionExplain: "السؤال يسأل عن البنية الناتجة عن التجميع الهرمي `Hierarchical Clustering` وأداة تمثيله البصري.",
        conceptClue: "الفرق الجوهري عن التقسيمي هو وجود «تدرج شجري متداخل» يوثّق تسلسل الدمج أو الفصل.",
        watchOut: "لا تخلط بين رسم الـ `Dendrogram` في التجميع الهرمي ومراكز `+` في التجميع التقسيمي."
      },
      whyEn: "Slide 6: Hierarchical Clustering constructs a nested tree hierarchy of cluster groupings, and uses a Dendrogram representation to map cluster merge/split hierarchies.",
      explanationAr: {
        questionExplain: "السؤال يرسّخ التعريف الأساسي للتجميع الهرمي والـ `Dendrogram` في الشريحة 6.",
        summary: "التجميع الهرمي `Hierarchical Clustering` يبني تسلسلاً شجرياً متداخلاً `nested tree hierarchy` من التجمعات، ويُمثَّل بصرياً برسم `Dendrogram` الذي يعرض تاريخ الدمج والتقسيم.",
        details: [
          "النص في `Slide 6`: `Constructs a nested tree hierarchy of cluster groupings`.",
          "الـ `Dendrogram` يتيح رؤية كل مستويات التجميع في رسم واحد.",
          "يشمل طريقتين متعاكستين: `Agglomerative` (من أسفل لأعلى) و `Divisive` (من أعلى لأسفل)."
        ],
        whyOthersWrong: "• الاختيار (A): يصف التجميع التقسيمي المسطح (`Slides 4–5`).\n• الاختيار (B): يصف مرحلة التعلم في نظام التصنيف (`Slide 12`).\n• الاختيار (C): يصف التصنيف الموجّه وتقسيم بيانات التدريب والاختبار (`Slide 17`)."
      }
    },
    {
      num: 7,
      type: "mcq",
      questionEn: "Which option correctly contrasts Agglomerative and Divisive hierarchical clustering (Slide 6)?",
      options: {
        A: "Agglomerative (Top-Down) starts with one group containing all objects and splits it; Divisive (Bottom-Up) merges isolated objects",
        B: "Agglomerative optimizes WCSS across flat K partitions; Divisive optimizes a neural model across labeled training examples",
        C: "Agglomerative (Bottom-Up) starts with each object isolated and iteratively merges closest pairs; Divisive (Top-Down) starts with all objects together and splits them",
        D: "Both start with each object isolated in its own cluster, differing only in whether they draw the dendrogram left-to-right or right-to-left"
      },
      answer: "C",
      hintAr: {
        questionExplain: "السؤال يقارن بين اتجاه العمل ونقطة البداية في طريقتَي التجميع الهرمي.",
        conceptClue: "تذكّر اتجاه السهمين على جانبي الـ `Dendrogram` في الشريحة 6: أيهما يصعد بدمج الأقرب وأيهما يهبط بالتقسيم؟",
        watchOut: "الفخ الأشهر هو تبديل `Bottom-Up` و `Top-Down` بين `Agglomerative` و `Divisive`."
      },
      whyEn: "Slide 6: Agglomerative (Bottom-Up) starts with each object in its own isolated cluster and iteratively merges closest pairs based on distance metrics; Divisive (Top-Down) starts with all objects in a single cluster and iteratively splits into smaller disjoint groups.",
      explanationAr: {
        questionExplain: "السؤال يتأكد من التمييز الدقيق بين أسلوبَي البناء في التجميع الهرمي.",
        summary: "التجميعي `Agglomerative (Bottom-Up)` يبدأ بكل كائن منفصلاً ويدمج أقرب زوجين تكرارياً حسب مقياس المسافة، بينما التقسيمي `Divisive (Top-Down)` يبدأ بكل الكائنات في مجموعة واحدة ويقسمها تكرارياً لمجموعات أصغر منفصلة.",
        details: [
          "السهم الأيمن في رسم الشريحة 6 متجه لأعلى ويمثّل `Agglomerative`.",
          "السهم الأيسر في رسم الشريحة 6 متجه لأسفل ويمثّل `Divisive`.",
          "الدمج في `Agglomerative` يعتمد على `distance metrics` بين أقرب زوج من المجموعات."
        ],
        whyOthersWrong: "• الاختيار (A): يعكس الاتجاه ونقطة البداية بين الطريقتين تماماً.\n• الاختيار (B): يخلط التجميع الهرمي مع التقسيمي والتعلم الموجّه.\n• الاختيار (D): خطأ لأن `Divisive` لا يبدأ بكائنات معزولة بل بمجموعة شاملة واحدة."
      }
    },
    {
      num: 8,
      type: "mcq",
      questionEn: "Reading the Dendrogram on Slide 6 from bottom to top for objects x, y, z, and w, which merge order matches the drawn tree?",
      options: {
        A: "Merge {x, y} first, then merge z into {x, y, z}, and finally merge w into {x, y, z, w}",
        B: "Merge {y, z} first, then merge x into {x, y, z}, and finally merge w into {x, y, z, w}",
        C: "Merge {x, y} and {z, w} separately at the bottom, then merge both pairs together at the top",
        D: "Merge {z, w} first, then merge y into {y, z, w}, and finally merge x into {x, y, z, w}"
      },
      answer: "A",
      hintAr: {
        questionExplain: "السؤال يختبر قدرتك على تتبع خطوط الدمج الأفقية في رسم الشريحة 6 من أسفل إلى أعلى.",
        conceptClue: "ابدأ عند القاعدة `x y z w` وابحث عن أدنى قوس يربط بين حرفين فقط، ثم تتبّع الحرف الذي ينضم في الارتفاع التالي.",
        watchOut: "تحقق هل `z` و `w` يجتمعان معاً أولاً كزوج مستقل أم ينضمان واحداً تلو الآخر."
      },
      whyEn: "In Slide 6's dendrogram, the lowest horizontal bar connects x and y; the next bar connects {x, y} with z; the highest bar connects {x, y, z} with w.",
      explanationAr: {
        questionExplain: "السؤال يقيس مهارة قراءة شجرة الـ `Dendrogram` في الشريحة 6 عملياً.",
        summary: "الترتيب التصاعدي في الرسم هو دمج `x` مع `y` أولاً في `{x, y}`، ثم ضم `z` لتكوين `{x, y, z}`، ثم ضم `w` أخيراً لتكوين `{x, y, z, w}`.",
        details: [
          "المستوى الأدنى: خط الوصل الأقرب للقاعدة يجمع `x` و `y`.",
          "المستوى الأوسط: الخط الأعلى منه يربط `{x, y}` بالعنصر `z`.",
          "المستوى الأعلى: القمة تربط `{x, y, z}` بالعنصر `w`."
        ],
        whyOthersWrong: "• الاختيار (B): `y` يرتبط بـ `x` أولاً وليس بـ `z`.\n• الاختيار (C): لا يوجد قوس سفلي يربط `z` و `w` معاً كزوج منفصل.\n• الاختيار (D): يعكس ترتيب الدمج من اليمين لليسار خلافاً للرسم."
      }
    },
    {
      num: 9,
      type: "mcq",
      questionEn: "Inside the General Pattern Recognition Process diagram (Slide 7), which EXACT set of blocks lies inside the upper dashed box labeled 'Analysis/Description'?",
      options: {
        A: "Signal conditioning, Preprocessing, and Feature extraction",
        B: "Feature extraction, Features selection, and Classifier",
        C: "Preprocessing, Feature extraction, and Features selection",
        D: "Signal conditioning, Preprocessing, Feature extraction, and Features selection"
      },
      answer: "C",
      hintAr: {
        questionExplain: "السؤال يفحص الحدود الدقيقة للمربع الأحمر المتقطع العلوي `Analysis/Description` في مخطط الشريحة 7.",
        conceptClue: "انظر بدقة إلى نقطة بداية المربع الأحمر العلوي على اليسار ونقطة نهايته على اليمين مقارنة بصندوقي `Signal conditioning` و `Classifier`.",
        watchOut: "الكثير يخطئون ويُدخلون `Signal conditioning` داخل هذا المربع — راجع موقع الخط المتقطع الأحمر!"
      },
      whyEn: "On Slide 7, the upper dashed red box 'Analysis/Description' wraps exactly Preprocessing, Feature extraction, and Features selection. Signal conditioning sits outside on the left, and Classifier sits inside the lower-right box.",
      explanationAr: {
        questionExplain: "السؤال يركّز على التوزيع البصري الدقيق للمراحل داخل مخطط الشريحة 7.",
        summary: "المربع الأحمر المتقطع العلوي `Analysis/Description` يحتوي بالضبط على ثلاث كتل: `Preprocessing` و `Feature extraction` و `Features selection`.",
        details: [
          "المدخل إلى هذا المربع هو الإشارة المكيّفة `d*(k)` الخارجة من `Signal conditioning`.",
          "المخرج من هذا المربع هو متجه الخصائص المختارة `x(k)`.",
          "يقع كل من `Signal conditioning` و `Interpretation` خارج جميع المربعات الحمراء المتقطعة الثلاثة."
        ],
        whyOthersWrong: "• الاختيار (A): يُدخل `Signal conditioning` ويُخرج `Features selection` عكس الرسم.\n• الاختيار (B): يُدخل `Classifier` ويُخرج `Preprocessing` عكس الرسم.\n• الاختيار (D): خطأ لأن `Signal conditioning` خارج المربع العلوي."
      }
    },
    {
      num: 10,
      type: "mcq",
      questionEn: "Which statement accurately describes the membership of 'Model of features' and 'Features database' across the lower dashed boxes on Slide 7?",
      options: {
        A: "Both boxes lie inside Classification/Recognition, while Classifier sits inside the learning box",
        B: "Features database lies inside Analysis/Description, while Model of features connects straight to Preprocessing",
        C: "Features database is shared by both lower boxes, while Model of features lies outside all dashed boxes",
        D: "Features database lies only inside learning, whereas Model of features is enclosed by both learning and Classification/Recognition"
      },
      answer: "D",
      hintAr: {
        questionExplain: "السؤال يدقق في تقاطع المربعين السفليين المتقطعين `learning` و `Classification/Recognition` في مخطط الشريحة 7.",
        conceptClue: "تتبّع المستطيل المتقطع الأيسر `learning` والمستطيل السفلي `Classification/Recognition` — أي كتلة تقع داخل كليهما؟",
        watchOut: "راجع موقع `Features database`: هل الخط المتقطع الخاص بـ `Classification/Recognition` يلف حولها أم يتوقف عند `Model of features`؟"
      },
      whyEn: "Slide 7's diagram shows the 'learning' dashed box enclosing Features database + Model of features, while the 'Classification/Recognition' dashed box wraps Model of features + the 'parameters' arrow + Classifier (leaving Features database solely inside 'learning').",
      explanationAr: {
        questionExplain: "السؤال يختبر قراءة دقيقة لتقاطع مرحلتَي التعلم والتصنيف في مخطط الشريحة 7.",
        summary: "تقع `Features database` داخل مربع `learning` فقط، بينما تشترك `Model of features` في المربعين معاً (`learning` و `Classification/Recognition`) وترسل سهم `parameters` إلى `Classifier`.",
        details: [
          "السهم المتقطع `update` يتجه يساراً من مسار `x(k)` إلى `Features database`.",
          "داخل `learning`: تتغذّى `Model of features` من `Features database`.",
          "داخل `Classification/Recognition`: تنتقل `parameters` من `Model of features` إلى `Classifier`، ويخرج `Interpretation` للأسفل خارج المربع."
        ],
        whyOthersWrong: "• الاختيار (A): يعكس موقع `Classifier` و `Features database`.\n• الاختيار (B): `Features database` ليست داخل `Analysis/Description`.\n• الاختيار (C): `Model of features` ليست خارج المربعات، و `Features database` ليست مشتركة في المربعين."
      }
    },
    {
      num: 11,
      type: "mcq",
      questionEn: "Which stage receives a raw continuous signal d(t) (image, audio recording, or IoT sensor signal) and outputs the conditioned signal d*(k) (Slide 8)?",
      options: {
        A: "Signal Conditioning",
        B: "Preprocessing",
        C: "Feature Extraction",
        D: "Feature Selection"
      },
      answer: "A",
      hintAr: {
        questionExplain: "السؤال يسأل عن اسم المرحلة التي تستقبل `d(t)` الخام وتُخرج `d*(k)`.",
        conceptClue: "انظر لبداية مخطط الشريحة 7 من أقصى اليسار: أول صندوق يواجه الإشارة الخام قبل دخول `Analysis/Description`.",
        watchOut: "لا تخلط بين أول مرحلتين: إحداهما تأخذ `d(t)` وتخرج `d*(k)` والأخرى تأخذ `d*(k)` وتخرج `m(k)`."
      },
      whyEn: "Slide 8: Signal Conditioning takes raw signal d(t) (an image, an audio recording, or a sensor signal / IoT) and outputs conditioned signal d*(k).",
      explanationAr: {
        questionExplain: "السؤال يميّز بين المرحلة الأولى وبقية مراحل خط أنابيب التعرف على الأنماط.",
        summary: "المرحلة هي **تكييف الإشارة** `Signal Conditioning`، ومدخلها `d(t)` (صورة أو تسجيل صوتي أو إشارة مستشعر `IoT`) ومخرجها `d*(k)`.",
        details: [
          "المدخل `d(t)` يمثل الإشارة الخام، بينما المخرج `d*(k)` يمثل الإشارة المكيّفة والمُحسَّنة.",
          "تقع هذه المرحلة خارج مربع `Analysis/Description` مباشرة قبل `Preprocessing`.",
          "تُسلّم خرجها `d*(k)` إلى المرحلة الثانية `Preprocessing`."
        ],
        whyOthersWrong: "• الاختيار (B): `Preprocessing` مدخلها `d*(k)` ومخرجها `m(k)`.\n• الاختيار (C): `Feature Extraction` مدخلها `m(k)` ومخرجها `X(k)`.\n• الاختيار (D): `Feature Selection` مدخلها `X(k)` ومخرجها `x(k)`."
      }
    },
    {
      num: 12,
      type: "mcq",
      questionEn: "What is the exact stated purpose of Signal Conditioning on Slide 8?",
      options: {
        A: "To resize and normalize images, perform signal segmentation, and output the preprocessed signal m(k)",
        B: "To improve signal quality by removing noise, filtering, or adjusting the signal before preprocessing",
        C: "To transform the preprocessed signal m(k) into meaningful numerical characteristics called features",
        D: "To select the most relevant subset of features and discard redundant information to boost efficiency"
      },
      answer: "B",
      hintAr: {
        questionExplain: "السؤال يفرّق بين وظيفة `Signal Conditioning` ووظائف المراحل الثلاث التي تليها مباشرة.",
        conceptClue: "الاختيارات الأربعة كلها من مراحل النظام الفعلية! تذكّر أي عبارة تنص حرفياً على `filtering, or adjusting the signal`.",
        watchOut: "تغيير الحجم والتطبيع والتجزئة (`resizing, normalization, segmentation`) أُوردت كأمثلة في `Preprocessing` (`Slide 9`) وليس `Signal Conditioning`."
      },
      whyEn: "Slide 8 states verbatim: 'Purpose: Improve signal quality by removing noise, filtering, or adjusting the signal.'",
      explanationAr: {
        questionExplain: "السؤال يقارن الغرض الدقيق للمرحلة الأولى بما يشبهها في المرحلة الثانية والثالثة والرابعة.",
        summary: "هدف `Signal Conditioning` هو تحسين جودة الإشارة `improve signal quality` عبر إزالة الضوضاء `removing noise` والترشيح `filtering` أو ضبط الإشارة `adjusting the signal`.",
        details: [
          "الخرج الناتج عنها هو `d*(k)` الذي يدخل بعد ذلك إلى `Preprocessing`.",
          "لاحظ التداخل الطبيعي مع `Preprocessing` في تقليل الضوضاء، لكن `Signal Conditioning` يركز على الترشيح والضبط المبدئي للإشارة الخام.",
          "المقارنة بين الخيارات هنا تشبه تماماً أسئلة التمييز في الامتحان."
        ],
        whyOthersWrong: "• الاختيار (A): يصف `Preprocessing` (`Slide 9`).\n• الاختيار (C): يصف `Feature Extraction` (`Slide 10`).\n• الاختيار (D): يصف `Feature Selection` (`Slide 11`)."
      }
    },
    {
      num: 13,
      type: "mcq",
      questionEn: "Which stage takes d*(k), lists 'image resizing and normalization, noise reduction, signal segmentation' as examples, and outputs m(k)?",
      options: {
        A: "Signal Conditioning (Stage 1)",
        B: "Feature Extraction (Stage 3)",
        C: "Preprocessing (Stage 2)",
        D: "Interpretation (Stage 7)"
      },
      answer: "C",
      hintAr: {
        questionExplain: "السؤال يربط أمثلة `Slide 9` ورمزي المدخل والمخرج باسم المرحلة الصحيحة.",
        conceptClue: "المرحلة تتهيّأ فيها الإشارة **قبل** استخراج الخصائص، ومخرجها هو الحرف الصغير `m(k)`.",
        watchOut: "لا تخلط بين `signal segmentation` هنا (في `Slide 9`) وبين تحويل `m(k)` إلى خصائص رقمية في `Slide 10`."
      },
      whyEn: "Slide 9: 2. Preprocessing takes d*(k), lists image resizing and normalization, noise reduction, and signal segmentation, and outputs preprocessed signal m(k).",
      explanationAr: {
        questionExplain: "السؤال يراجع محتوى `Slide 9` الكامل ويميزه عن المراحل المجاورة.",
        summary: "المرحلة الثانية `Preprocessing` تستقبل `d*(k)` وتنفذ أمثلة مثل تغيير حجم الصورة وتطبيعها وتقليل الضوضاء وتجزئة الإشارة لتنتج الإشارة المعالجة مسبقاً `m(k)`.",
        details: [
          "المدخل: `d*(k)`.",
          "الأمثلة الثلاثة في `Slide 9`: `Image resizing and normalization`، `Noise reduction`، و `Signal segmentation`.",
          "المخرج: `m(k)`."
        ],
        whyOthersWrong: "• الاختيار (A): `Signal Conditioning` تأخذ `d(t)` وتُخرج `d*(k)`.\n• الاختيار (B): `Feature Extraction` تأخذ `m(k)` وتُخرج `X(k)`.\n• الاختيار (D): `Interpretation` آخر مرحلة وتعرض النتيجة النهائية بصورة مفهومة."
      }
    },
    {
      num: 14,
      type: "mcq",
      questionEn: "Which option accurately states the input, transformation, and output symbol of Feature Extraction (Slide 10)?",
      options: {
        A: "Input X(k) → discards redundant features to retain the best subset → Output x(k)",
        B: "Input m(k) → converts the data into meaningful numerical characteristics called features → Output X(k)",
        C: "Input d*(k) → resizes, normalizes, and segments the signal → Output m(k)",
        D: "Input x(k) → applies learned model parameters to determine the class label → Output class"
      },
      answer: "B",
      hintAr: {
        questionExplain: "السؤال يطلب التطابق الدقيق بين المدخل والعملية والمخرج في مرحلة استخراج الخصائص `Feature Extraction`.",
        conceptClue: "الانتقال هنا من إشارة معالَجة `m(k)` إلى متجه خصائص رقمي كامل بالحرف الكبير `X(k)`.",
        watchOut: "راجع بدقة اتجاه الحرف الكبير `X(k)` والحرف الصغير `x(k)`."
      },
      whyEn: "Slide 10: Input m(k) → converts the data into meaningful numerical characteristics called features → Output: Feature vector X(k).",
      explanationAr: {
        questionExplain: "السؤال يتحقق من التفريق الدقيق بين مراحل التحويل الأربع الأولى في خط الأنابيب.",
        summary: "تأخذ مرحلة `Feature Extraction` الإشارة `m(k)` وتحوّلها إلى خصائص رقمية ذات معنى وتُخرج متجه الخصائص `X(k)` بحرف `X` كبير.",
        details: [
          "المدخل `m(k)` قادم من `Preprocessing`.",
          "المخرج `X(k)` يحوي كل الخصائص المستخرجة ويمرّ إلى `Feature Selection`.",
          "مثال الصور في `Slide 10` يذكر `Edge patterns, texture, shape`."
        ],
        whyOthersWrong: "• الاختيار (A): يصف `Feature Selection` (`Slide 11`).\n• الاختيار (C): يصف `Preprocessing` (`Slide 9`).\n• الاختيار (D): يصف `Classification / Recognition` (`Slide 13`)."
      }
    },
    {
      num: 15,
      type: "mcq",
      questionEn: "In the Slide 10 image recognition example table, what extracted features are listed for both 'Cat image' and 'Dog image'?",
      options: {
        A: "Image resizing, normalization, and noise reduction",
        B: "Pixel brightness of one pixel, label, and dataset size",
        C: "Signal filtering, sample adjustment, and segmentation",
        D: "Edge patterns, texture, shape"
      },
      answer: "D",
      hintAr: {
        questionExplain: "السؤال يختبر الفرق بين أمثلة الخصائص المستخرجة (`Slide 10`) وعمليات المعالجة المسبقة (`Slide 9`).",
        conceptClue: "تذكّر الصفات البصرية الثلاث المكررة في صفّي `Cat image` و `Dog image` في جدول الشريحة 10.",
        watchOut: "تغيير الحجم والتطبيع والتجزئة والترشيح كلها *عمليات معالجة* وليست *خصائص وصفية* للشكل."
      },
      whyEn: "Slide 10 table lists identically for both Cat image and Dog image: 'Edge patterns, texture, shape'.",
      explanationAr: {
        questionExplain: "السؤال يتأكد من عدم خلط عمليات `Preprocessing` بخصائص `Feature Extraction`.",
        summary: "الجدول في `Slide 10` يذكر نفس الخصائص الثلاث لكل من صورة القطة وصورة الكلب: أنماط الحواف `Edge patterns`، والنسيج `texture`، والشكل `shape`.",
        details: [
          "الصف الأول: `Cat image` ← `Edge patterns, texture, shape`.",
          "الصف الثاني: `Dog image` ← `Edge patterns, texture, shape`.",
          "توحيد نوع الخصائص المستخرجة هو ما يسمح للمصنّف بالمقارنة الرقمية بين الفئتين."
        ],
        whyOthersWrong: "• الاختيار (A): عمليات تخص `Preprocessing` (`Slide 9`).\n• الاختيار (B): مفردات عامة من `Vocabulary Primer` (`Slide 16`).\n• الاختيار (C): عمليات تخص `Signal Conditioning` و `Preprocessing` (`Slides 8–9`)."
      }
    },
    {
      num: 16,
      type: "mcq",
      questionEn: "In the Feature Selection numerical example on Slide 11 (100 extracted features → 20 selected features), what fraction is removed and which symbol represents the output?",
      options: {
        A: "80% removed (80 features dropped); output x(k)",
        B: "20% removed (20 features dropped); output x(k)",
        C: "80% removed (80 features dropped); output X(k)",
        D: "20% removed (20 features dropped); output X(k)"
      },
      answer: "A",
      hintAr: {
        questionExplain: "السؤال يجمع بين حساب نسبة المحذوف في مثال الشريحة 11 واختيار رمز المخرج الصحيح بين `X(k)` و `x(k)`.",
        conceptClue: "إذا بقي `20` من أصل `100`، كم حُذف؟ وما حالة حرف المتجه بعد الاختيار (كبير أم صغير)؟",
        watchOut: "الاختيارات الأربعة تتشابه جداً: اقرأ الفرق بين `removed` و `retained` وبين `X(k)` الكبير و `x(k)` الصغير."
      },
      whyEn: "Slide 11: Extracted = 100, Selected = 20 → 80 removed (80% eliminated, 20% kept); output is selected feature vector x(k) (lowercase x).",
      explanationAr: {
        questionExplain: "السؤال يفحص دقة قراءة مثال `Slide 11` وتفريق `X(k)` عن `x(k)`.",
        summary: "الاحتفاظ بـ `20` خاصية من `100` يحذف **`80`** خاصية بنسبة **`80%`**، ورمز المتجه المختار الخارج هو **`x(k)`** بحرف صغير.",
        details: [
          "المدخل إلى المرحلة 4 هو `X(k)` (`100` خاصية مستخرجة).",
          "المحذوف = `100 − 20 = 80`، أي `80%` (`5×` ضغط).",
          "المخرج من المرحلة 4 هو `x(k)` (`20` خاصية مختارة فقط)."
        ],
        whyOthersWrong: "• الاختيار (B): `20%` هي نسبة *المحتفَظ به* وليست المحذوف.\n• الاختيار (C): نسبة الحذف صحيحة لكن `X(k)` هو المدخل لا المخرج.\n• الاختيار (D): يخطئ في كل من نسبة الحذف ورمز المخرج."
      }
    },
    {
      num: 17,
      type: "mcq",
      questionEn: "Which statement reproduces the exact THREE purposes of Feature Selection stated on Slide 11?",
      options: {
        A: "Remove raw signal noise, filter IoT voltages, and normalize image brightness values",
        B: "Store labeled vectors permanently, update model weights, and compute class probabilities",
        C: "Reduce unnecessary information, improve efficiency, and potentially improve classification performance",
        D: "Convert images into numerical features, guarantee 100% test accuracy, and expand memory usage"
      },
      answer: "C",
      hintAr: {
        questionExplain: "السؤال يسأل عن الفوائد الثلاث المنصوص عليها في الشريحة 11 لمرحلة `Feature Selection`.",
        conceptClue: "انتبه للكلمة الدقيقة التي تحفظ الأمانة العلمية في الشريحة: هل التحسّن في أداء التصنيف «مضمون دائماً» أم «محتمل»؟",
        watchOut: "تذكّر أن اختيار الخصائص لا يضمن `100%` دقة اختبار ولا يحفظ المتجهات في قاعدة البيانات."
      },
      whyEn: "Slide 11 verbatim: 'Purpose: Reduce unnecessary information, improve efficiency, and potentially improve classification performance.'",
      explanationAr: {
        questionExplain: "السؤال يراجع الفوائد الدقيقة لمرحلة `Feature Selection` مقارنة ببقية المراحل.",
        summary: "الأغراض الثلاثة لـ `Feature Selection` هي: تقليل المعلومات غير الضرورية، وتحسين الكفاءة، وإمكانية تحسين أداء التصنيف `potentially improve classification performance`.",
        details: [
          "تقليل المعلومات غير الضرورية عبر التخلص من الخصائص المكررة أو غير المؤثرة.",
          "تحسين الكفاءة في زمن الحساب والذاكرة بتخفيض الأبعاد (مثل `100 → 20`).",
          "إمكانية تحسين دقة التصنيف عبر تقليل الضوضاء (`potentially` وليست ضماناً مطلقاً)."
        ],
        whyOthersWrong: "• الاختيار (A): يصف `Signal Conditioning` و `Preprocessing`.\n• الاختيار (B): يصف `Features Database` ومرحلة التدريب `Learning`.\n• الاختيار (D): تحويل الإشارة لخصائص هو `Feature Extraction`، ولا يوجد ضمان `100%` ولا هدف لتوسيع الذاكرة."
      }
    },
    {
      num: 18,
      type: "mcq",
      questionEn: "During the Learning (Training Phase) on Slide 12, what does the 'Features Database' specifically store?",
      options: {
        A: "Learned classifier parameters passed forward to evaluate new test images",
        B: "Raw unconditioned signals d(t) recorded directly from cameras and microphones",
        C: "Only the final human-readable interpretation messages produced after recognition",
        D: "Feature vectors together with their associated classes or labels"
      },
      answer: "D",
      hintAr: {
        questionExplain: "السؤال يميّز بين ما يُخزَّن في `Features Database` وبين ما ينتج من `Model of Features` في الشريحة 12.",
        conceptClue: "ماذا يحتاج نموذج الخصائص لكي يتعلّم التمييز بين صور القطط وصور الكلاب؟",
        watchOut: "المعاملات المتعلَّمة `parameters` يخرجها `Model of Features` ولا تُعد هي المحتوى الأساسي المخزَّن في قاعدة الخصائص."
      },
      whyEn: "Slide 12 states: 'Features Database: Stores feature vectors and their associated classes or labels.'",
      explanationAr: {
        questionExplain: "السؤال يتحقق من التفريق الدقيق بين العناصر الثلاثة داخل مرحلة التعلم (`Slide 12`).",
        summary: "تخزّن `Features Database` متجهات الخصائص `feature vectors` مقترنةً بالفئات أو التسميات المرتبطة بها `associated classes or labels`.",
        details: [
          "محتوى `Features Database`: `feature vectors` + `classes / labels`.",
          "وظيفة `Model of Features`: يتعلّم الأنماط المميّزة بين الفئات.",
          "وظيفة `Parameters`: تُمرَّر للمصنّف `Classifier` لتطبيقها وقت التصنيف."
        ],
        whyOthersWrong: "• الاختيار (A): يصف مخرج `Model of Features` (`Parameters`).\n• الاختيار (B): الإشارات الخام `d(t)` لم تمر بعد باستخراج الخصائص.\n• الاختيار (C): يصف مخرج مرحلة `Interpretation` (`Slide 14`)."
      }
    },
    {
      num: 19,
      type: "mcq",
      questionEn: "Which option pairs 'Model of Features' and 'Parameters' accurately according to Slide 12?",
      options: {
        A: "Model of Features learns the patterns distinguishing classes; Parameters are the learned values passed to the classifier",
        B: "Model of Features stores raw images with labels; Parameters are the selected feature vectors x(k) from Stage 4",
        C: "Model of Features presents the final recognized sentence; Parameters hold the unconditioned signal d(t)",
        D: "Model of Features removes noise via filtering; Parameters specify the number of clusters K in hierarchical trees"
      },
      answer: "A",
      hintAr: {
        questionExplain: "السؤال يربط تعريفَي `Model of Features` و `Parameters` في الشريحة 12 بأسهم مخطط الشريحة 7.",
        conceptClue: "راجع السهم الأفقي المتجه يميناً من `Model of features` إلى `Classifier` — ماذا يحمل؟",
        watchOut: "لا تخلط بين متجه الخصائص المختار `x(k)` (القادم من الأعلى) و `parameters` (القادمة من نموذج الخصائص)."
      },
      whyEn: "Slide 12: Model of Features learns the patterns that distinguish different classes; Parameters are the learned model parameters passed to the classifier.",
      explanationAr: {
        questionExplain: "السؤال يوحّد الفهم النظري في الشريحة 12 مع المخطط الكتلي في الشريحة 7.",
        summary: "يقوم `Model of Features` بتعلّم الأنماط التي تفصل بين الفئات المختلفة (مثل القطط والكلاب)، ثم يمرّر المعاملات المتعلَّمة `Parameters` إلى `Classifier`.",
        details: [
          "مثال الشريحة 12: تدريب نموذج للتمييز بين القطط والكلاب باستخدام صور مصنَّفة.",
          "المعاملات `parameters` تخرج من `Model of features` وتدخل إلى `Classifier`.",
          "هذا الربط يسمح للمصنّف بالحكم على العينات الجديدة بناءً على ما تعلّمه."
        ],
        whyOthersWrong: "• الاختيار (B): تخزين المتجهات وتسمياتها مهمة `Features Database`، و `x(k)` مدخل من `Feature Selection` لا `parameters`.\n• الاختيار (C): يخلط بين `Interpretation` و `Signal Conditioning`.\n• الاختيار (D): يخلط بين تصفية الضوضاء والتجميع التقسيمي."
      }
    },
    {
      num: 20,
      type: "mcq",
      questionEn: "Which two inputs enter the trained Classifier during Recognition (Slide 13), and what is the example output listed on that slide?",
      options: {
        A: "Feature vector X(k) and raw signal d(t); output: 'The input image is classified as a cat.'",
        B: "Selected features x(k) and learned parameters; output: 'Cat'",
        C: "Preprocessed signal m(k) and Features Database labels; output: 'Dog'",
        D: "Testing Data labels and selected features x(k); output: '20 selected features'"
      },
      answer: "B",
      hintAr: {
        questionExplain: "السؤال يركّز على السهمين الداخلين لصندوق `Classifier` ومخرج الشريحة 13 مقارنة بمخرج الشريحة 14.",
        conceptClue: "السهم العلوي يحمل متجه الخصائص المختار، والسهم الأيسر يحمل ناتج التدريب — وتذكّر أن الشريحة 13 تكتفي باسم الفئة فقط.",
        watchOut: "الجملة الكاملة `'The input image is classified as a cat.'` تظهر في الشريحة 14 (`Interpretation`) لا الشريحة 13."
      },
      whyEn: "Slide 13: 'The trained classifier receives the selected features x(k) and uses the learned parameters to determine the class.' Example Output: Cat.",
      explanationAr: {
        questionExplain: "السؤال يختبر التفريق الدقيق بين مدخلات ومخرج `Classification` (`Slide 13`) ومخرج `Interpretation` (`Slide 14`).",
        summary: "يستقبل المصنّف المدَّرب الخصائص المختارة `x(k)` ويستخدم المعاملات المتعلَّمة `learned parameters` لتحديد الفئة، ومثال المخرج في الشريحة 13 هو `Cat`.",
        details: [
          "المسار في `Slide 13`: `Input image → Extract features → Classifier`.",
          "المدخل الأول: `x(k)` بحرف صغير. المدخل الثاني: `parameters`.",
          "الخرج: اسم الفئة `Cat`، ثم تتولى الشريحة 14 صياغته في جملة مفهومة."
        ],
        whyOthersWrong: "• الاختيار (A): `X(k)` و `d(t)` لا يدخلان المصنّف، والجملة الكاملة مخرج الشريحة 14.\n• الاختيار (C): `m(k)` مدخل `Feature Extraction` والمثال يعطي `Cat` لا `Dog`.\n• الاختيار (D): المصنّف لا يستقبل تسميات بيانات الاختبار أثناء التنبؤ."
      }
    },
    {
      num: 21,
      type: "mcq",
      questionEn: "How does Stage 7 (Interpretation, Slide 14) differ from Stage 6 (Classification / Recognition, Slide 13)?",
      options: {
        A: "Interpretation stores the predicted class inside Features Database to replace the labeled training set",
        B: "Interpretation re-runs feature selection to reduce x(k) from 20 features to a single scalar number",
        C: "Interpretation feeds raw sensory noise back into Signal Conditioning to improve input resolution",
        D: "Classification determines the class using x(k) and parameters; Interpretation presents that final result in a meaningful form"
      },
      answer: "D",
      hintAr: {
        questionExplain: "السؤال يقارن وظيفة آخر مرحلتين في خط أنابيب التعرف على الأنماط.",
        conceptClue: "تذكّر مثال الشريحة 13 (`Output: Cat`) مقابل مثال الشريحة 14 (`The input image is classified as a cat.`).",
        watchOut: "المرحلة السابعة لا تعيد تدريب النموذج ولا تعدّل قاعدة البيانات — هي مرحلة عرض النتيجة بشكل مفهوم."
      },
      whyEn: "Slide 13 determines the class ('Output: Cat'), while Slide 14 (Interpretation) presents the final recognized result in a meaningful form ('The input image is classified as a cat.').",
      explanationAr: {
        questionExplain: "السؤال يرسّخ وظيفة المرحلة الأخيرة `Interpretation` وعلاقتها بمرحلة التصنيف.",
        summary: "المصنّف يحدد الفئة (`Cat`) اعتماداً على `x(k)` والمعاملات، ثم تقدّم مرحلة التفسير `Interpretation` النتيجة النهائية بصيغة ذات معنى (`The input image is classified as a cat.`).",
        details: [
          "موضع `Interpretation` في `Slide 7`: خارج مربع `Classification/Recognition` أسفل سهم `Classifier`.",
          "المثال الحرفي في `Slide 14`: `The input image is classified as a cat.`",
          "تترجم القرار الرقمي أو اسم الفئة إلى رسالة أو إجراء واضح للمستخدم."
        ],
        whyOthersWrong: "• الاختيار (A): التفسير لا يستبدل قاعدة البيانات التدريبية.\n• الاختيار (B): تقليص الخصائص يحدث في `Feature Selection` قبل التصنيف.\n• الاختيار (C): لا يوجد خط رجوع من `Interpretation` إلى `Signal Conditioning`."
      }
    },
    {
      num: 22,
      type: "mcq",
      questionEn: "Which ordered sequence reproduces the EXACT 7-step Pattern Recognition Pipeline on Slide 15?",
      options: {
        A: "Raw Signal → Signal Conditioning → Preprocessing → Feature Selection → Feature Extraction → Classifier → Interpretation",
        B: "Raw Signal → Preprocessing → Signal Conditioning → Feature Extraction → Feature Selection → Classifier → Interpretation",
        C: "Raw Signal → Signal Conditioning → Preprocessing → Feature Extraction → Feature Selection → Classifier → Interpretation",
        D: "Raw Signal → Signal Conditioning → Feature Extraction → Preprocessing → Feature Selection → Classifier → Interpretation"
      },
      answer: "C",
      hintAr: {
        questionExplain: "السؤال يختبر الترتيب الدقيق بين كل زوج من المراحل المتجاورة في ملخص الشريحة 15.",
        conceptClue: "تحقق من ترتيب زوجين متشابهين: أيهما أولاً `Signal Conditioning` أم `Preprocessing`؟ وأيهما أولاً `Feature Extraction` أم `Feature Selection`؟",
        watchOut: "الخيارات الأربعة متقاربة جداً وتختبر فعلياً حفظك للترتيب الصحيح لكل زوج!"
      },
      whyEn: "Slide 15 pipeline: 1. Raw Signal, 2. Signal Conditioning, 3. Preprocessing, 4. Feature Extraction, 5. Feature Selection, 6. Classifier (using trained model), 7. Interpretation / Recognized Class.",
      explanationAr: {
        questionExplain: "السؤال يثبّت الترتيب التسلسلي الرسمي للخطوات السبع كما في `Slide 15`.",
        summary: "الترتيب الصحيح هو: `Raw Signal` ← `Signal Conditioning` ← `Preprocessing` ← `Feature Extraction` ← `Feature Selection` ← `Classifier` ← `Interpretation`.",
        details: [
          "أولاً تكييف الإشارة `Signal Conditioning` ثم المعالجة المسبقة `Preprocessing`.",
          "بعدها استخراج الخصائص `Feature Extraction` ثم اختيار أهمها `Feature Selection`.",
          "ثم المصنّف المدَّرب `Classifier` ثم التفسير `Interpretation / Recognized Class`."
        ],
        whyOthersWrong: "• الاختيار (A): يضع `Feature Selection` قبل `Feature Extraction`.\n• الاختيار (B): يضع `Preprocessing` قبل `Signal Conditioning`.\n• الاختيار (D): يضع `Feature Extraction` قبل `Preprocessing`."
      }
    },
    {
      num: 23,
      type: "mcq",
      questionEn: "Which option states the EXACT 'Key difference' emphasized at the bottom of Slide 15?",
      options: {
        A: "Learning operates on unseen test data to grade the model; Classification operates on labeled training data to adjust weights",
        B: "Learning lets the model learn patterns from training data; Classification uses those learned patterns to recognize new input data",
        C: "Learning divides N objects into K flat clusters; Classification builds a hierarchical dendrogram without any labels",
        D: "Learning selects the best 20 features out of 100; Classification removes raw noise before feature extraction begins"
      },
      answer: "B",
      hintAr: {
        questionExplain: "السؤال يختبر الفرق المفاهيمي الأساسي بين `Learning` و `Classification` في أسفل الشريحة 15.",
        conceptClue: "اسأل نفسك: في أي مرحلة **يُبنى** النموذج على بيانات التدريب، وفي أي مرحلة **يُستخدَم** للتعرّف على مدخل جديد؟",
        watchOut: "الاختيار `A` يعكس نوع البيانات بين المرحلتين (`training` مقابل `new/test`)."
      },
      whyEn: "Slide 15 verbatim: 'Learning: The model learns patterns from training data. Classification: The trained model uses those patterns to recognize new input data.'",
      explanationAr: {
        questionExplain: "السؤال يراجع المقارنة المحورية في نهاية القسم النظري للشريحة 15.",
        summary: "في `Learning` يتعلّم النموذج الأنماط من بيانات التدريب، أما في `Classification` فيستخدم النموذج المدَّرب تلك الأنماط للتعرّف على بيانات إدخال جديدة.",
        details: [
          "`Learning`: طور البناء والتدريب على `training data`.",
          "`Classification`: طور الاستخدام والتنبؤ على `new input data`.",
          "يمهّد هذا التفريق لفهم `Training Data` مقابل `Testing Data` في الشريحة 17."
        ],
        whyOthersWrong: "• الاختيار (A): يعكس دوري بيانات التدريب والبيانات الجديدة غير المرئية.\n• الاختيار (C): يخلط التعلم والتصنيف بنوعَي التجميع غير الموجّه.\n• الاختيار (D): يصف `Feature Selection` و `Signal Conditioning` لا `Learning` و `Classification`."
      }
    },
    {
      num: 24,
      type: "mcq",
      questionEn: "In Vocabulary Primer 1 of 2 (Slide 16), which pair correctly matches 'Sample' and 'Feature' with their examples?",
      options: {
        A: "Sample: one single piece of data (one digit image); Feature: a measurable piece of info about it (brightness of one pixel)",
        B: "Sample: a collection of many labeled images (0–9); Feature: the correct digit label written on a single image",
        C: "Sample: the brightness of one pixel in an image; Feature: one complete handwritten digit image in the dataset",
        D: "Sample: the correct answer for an image ('7'); Feature: thousands of handwritten digit images collected together"
      },
      answer: "A",
      hintAr: {
        questionExplain: "السؤال يختبر أول بطاقتين من `Vocabulary Primer · 1 of 2` في الشريحة 16.",
        conceptClue: "الصورة الواحدة هي العنصر نفسه، وسطوع بكسل واحد داخلها معلومة مقاسة تصف جزءاً منها.",
        watchOut: "الخيارات الخاطئة كلها تبدّل بين البطاقات الأربع الفعلية في الشريحة 16 (`Sample`, `Feature`, `Label`, `Dataset`)."
      },
      whyEn: "Slide 16: Sample = one single piece of data (e.g., one image of a handwritten digit); Feature = a measurable piece of info about a sample (e.g., the brightness of one pixel in the image).",
      explanationAr: {
        questionExplain: "السؤال يختبر عدم خلطك بين المصطلحات الأربعة الأساسية في `Slide 16`.",
        summary: "العيّنة `Sample` هي قطعة بيانات واحدة (مثل صورة رقم واحد مكتوب باليد)، والخاصية `Feature` هي معلومة قابلة للقياس عن العيّنة (مثل سطوع بكسل واحد داخل الصورة).",
        details: [
          "بطاقة `Sample`: `One single piece of data` — المثال: `One image of a handwritten digit`.",
          "بطاقة `Feature`: `A measurable piece of info about a sample` — المثال: `The brightness of one pixel in the image`.",
          "على سبيل المعلومة الإضافية (خارج نص الشريحة 19): في نسخة `MNIST` القياسية `28 × 28`، تمثّل الصورة الواحدة `Sample` واحداً، بينما يمثّل سطوع كل بكسل من الـ `784` بكسلاً `Feature` مستقلاً."
        ],
        whyOthersWrong: "• الاختيار (B): يعرّف `Dataset` و `Label` بدلاً من `Sample` و `Feature`.\n• الاختيار (C): يعكس تعريفي `Sample` و `Feature`.\n• الاختيار (D): يعرّف `Label` و `Dataset` بالعكس."
      }
    },
    {
      num: 25,
      type: "mcq",
      questionEn: "In Vocabulary Primer 1 of 2 (Slide 16), which pair accurately defines 'Label / Class' and 'Dataset'?",
      options: {
        A: "Label / Class: a measurable brightness value of one pixel; Dataset: a math function predicting the digit label",
        B: "Label / Class: one handwritten digit image; Dataset: the 20% subset hidden from the model strictly for grading",
        C: "Label / Class: the correct answer for a sample (the number '7'); Dataset: a collection of many labeled samples (0–9)",
        D: "Label / Class: adjusting the model until predictions improve; Dataset: one single piece of data without labels"
      },
      answer: "C",
      hintAr: {
        questionExplain: "السؤال يختبر البطاقتين الثالثة والرابعة في `Slide 16`: `Label / Class` و `Dataset`.",
        conceptClue: "فرّق بين «الجواب الصحيح لعيّنة واحدة» وبين «المجموعة الكاملة التي تضم آلاف العيّنات مع تسمياتها».",
        watchOut: "لا تخلط بين `Dataset` (المجموعة كاملة) و `Testing Data` (جزء محدد للاختبار فقط)."
      },
      whyEn: "Slide 16: Label / Class = the correct answer for a sample (e.g., the number '7' written on that image). Dataset = a collection of many samples (with labels), e.g., thousands of digit images labeled 0–9.",
      explanationAr: {
        questionExplain: "السؤال يكمّل تغطية المفردات الأربع الأولى في `Slide 16`.",
        summary: "التسمية `Label / Class` هي الإجابة الصحيحة للعيّنة (مثل الرقم `\"7\"`)، بينما `Dataset` هي مجموعة من عيّنات كثيرة مع تسمياتها (مثل آلاف صور الأرقام `0–9`).",
        details: [
          "`Label / Class`: `The correct answer for a sample`.",
          "`Dataset`: `A collection of many samples (with labels)`.",
          "يتكامل المفهومان مع `Sample` و `Feature` لتشكيل أساس `Training` و `Testing` في الشريحة 17."
        ],
        whyOthersWrong: "• الاختيار (A): يخلط `Feature` و `Model`.\n• الاختيار (B): يخلط `Sample` و `Testing Data`.\n• الاختيار (D): يخلط `Training` و `Sample` غير المصنفة."
      }
    },
    {
      num: 26,
      type: "mcq",
      questionEn: "Which option accurately distinguishes 'Training Data' from 'Testing Data' with the exact example split on Slide 17?",
      options: {
        A: "Training Data (20%) is hidden from the model to grade it; Testing Data (80%) is shown so the model can learn",
        B: "Training Data (80%) is shown to the model so it can learn; Testing Data (20%) is hidden and used only to grade it",
        C: "Training Data (80%) has no labels; Testing Data (20%) holds the true labels used to adjust model parameters",
        D: "Training Data (50%) and Testing Data (50%) are both shown to the model during training to maximize accuracy"
      },
      answer: "B",
      hintAr: {
        questionExplain: "السؤال يختبر تعريف ونسبة كل من `Training Data` و `Testing Data` في الشريحة 17.",
        conceptClue: "الجزء الأكبر يُستخدم ليتعلّم النموذج، والجزء الأصغر يبقى مخفياً تماماً للتأكد من صحة أدائه.",
        watchOut: "راجع النسبتين في أمثلة الشريحة 17 (`80%` و `20%`) ولا تسمح بظهور بيانات الاختبار أثناء التدريب."
      },
      whyEn: "Slide 17: Training Data = samples we show the model so it can learn (Ex: 80% of our digit images). Testing Data = samples hidden from the model, used only to grade it (Ex: the other 20%, used only for checking).",
      explanationAr: {
        questionExplain: "السؤال يثبّت مبدأ الفصل الصارم بين التدريب والتقييم ونسبة `80 / 20`.",
        summary: "بيانات التدريب `Training Data` (`80%`) تُعرض للنموذج ليتعلّم منها، أما بيانات الاختبار `Testing Data` (`20%`) فتظل مخفية وتُستخدم فقط لتقييمه والتحقق من أدائه.",
        details: [
          "مثال `Training Data`: `80% of our digit images`.",
          "مثال `Testing Data`: `The other 20%, used only for checking`.",
          "إخفاء بيانات الاختبار يضمن قياس قدرة النموذج على التعميم وليس الحفظ."
        ],
        whyOthersWrong: "• الاختيار (A): يعكس النسب والأدوار تماماً.\n• الاختيار (C): بيانات التدريب في التعلم الموجّه هي التي تحتوي التسميات لتعديل النموذج.\n• الاختيار (D): عرض بيانات الاختبار أثناء التدريب يفسد عدالة التقييم ويغيّر النسب المذكورة."
      }
    },
    {
      num: 27,
      type: "mcq",
      questionEn: "Which Vocabulary Primer card (Slide 17) matches: \"A math 'machine': features in, predicted label out\"?",
      options: {
        A: "Feature",
        B: "Dataset",
        C: "Training",
        D: "Model"
      },
      answer: "D",
      hintAr: {
        questionExplain: "السؤال يسأل عن اسم المصطلح الذي عرّفته الشريحة 17 بأنه «آلة رياضية» تستقبل الخصائص وتُخرج التسمية المتوقعة.",
        conceptClue: "هذا هو الصندوق الأصفر في حلقة الشريحة 18 (`learned function`) الذي يصدر عبارة مثل `\"this looks like a 7.\"`.",
        watchOut: "فرّق بين **العملية** (`Training`) وبين **الدالة الناتجة عنها** (`Model`)."
      },
      whyEn: "Slide 17 defines Model verbatim as: \"A math 'machine': features in, predicted label out. Ex: A function that outputs 'this looks like a 7.'\"",
      explanationAr: {
        questionExplain: "السؤال يتحقق من دقة تمييزك بين المصطلحات الخمسة في `Vocabulary Primer · 2 of 2`.",
        summary: "المصطلح هو **`Model`**، وتصفه الشريحة بأنه آلة رياضية: تدخل إليها الخصائص `features in` وتخرج منها التسمية المتوقعة `predicted label out`.",
        details: [
          "المثال في `Slide 17`: دالة تُخرج `\"this looks like a 7.\"`",
          "وفي `Slide 18` يُعرَّف بأنه الدالة المتعلَّمة `learned function`.",
          "يُضبط الـ `Model` أثناء `Training` ثم يُستخدم في `Prediction`."
        ],
        whyOthersWrong: "• الاختيار (A): `Feature` معلومة قابلة للقياس عن عينة (`Slide 16`).\n• الاختيار (B): `Dataset` مجموعة عينات مع تسمياتها (`Slide 16`).\n• الاختيار (C): `Training` هي عملية ضبط النموذج نفسه لا الدالة نفسها."
      }
    },
    {
      num: 28,
      type: "mcq",
      questionEn: "Which option correctly separates 'Training' from 'Supervised Learning' as defined on Slide 17?",
      options: {
        A: "Training is adjusting the model until it predicts well; Supervised Learning is learning from data where answers are already known",
        B: "Training is grading the model on hidden 20% samples; Supervised Learning is learning patterns from unlabeled data clusters",
        C: "Training is collecting raw images without labels; Supervised Learning is displaying the predicted result as a sentence",
        D: "Training is selecting 20 features out of 100; Supervised Learning is running hierarchical clustering inside a dendrogram"
      },
      answer: "A",
      hintAr: {
        questionExplain: "السؤال يفرّق بين البطاقتين الأخيرتين في `Slide 17` (`Training` و `Supervised Learning`).",
        conceptClue: "تذكّر أن إحداهما تصف **فعل الضبط والتكرار** على آلاف الأمثلة، والأخرى تصف **نوع التعلم** الذي تكون فيه الإجابة الصحيحة معلومة مسبقاً.",
        watchOut: "التعلّم بلا تسميات هو `Unsupervised Learning` وليس `Supervised Learning`."
      },
      whyEn: "Slide 17: Training = adjusting the model until it predicts well (showing thousands of examples). Supervised Learning = learning from data where answers are already known (true digit known already).",
      explanationAr: {
        questionExplain: "السؤال يختم تغطية `Vocabulary Primer · 2 of 2` (`Slide 17`).",
        summary: "`Training` هو ضبط النموذج حتى يتنبأ بشكل جيد (بعرض آلاف الأمثلة)، بينما `Supervised Learning` هو التعلم من بيانات إجاباتها الصحيحة معروفة مسبقاً.",
        details: [
          "مثال `Training`: `Showing it thousands of examples to learn from`.",
          "مثال `Supervised Learning`: `We know each image's true digit already`.",
          "مشروع الأرقام المكتوبة باليد يطبّق `Supervised Learning`."
        ],
        whyOthersWrong: "• الاختيار (B): التقييم على الـ `20%` هو `Testing` وليس `Training`، والتعلم بلا تسميات غير موجّه.\n• الاختيار (C): يصف جمع بيانات خام وعرض النتيجة (`Interpretation`).\n• الاختيار (D): يصف `Feature Selection` و `Hierarchical Clustering`."
      }
    },
    {
      num: 29,
      type: "mcq",
      questionEn: "What is the exact 4-step repeating loop depicted in 'THE BIG PICTURE — IN ONE SENTENCE' (Slide 18)?",
      options: {
        A: "Data (labeled examples) → Model (learned function) → Training (learn patterns) → Prediction (label for new sample)",
        B: "Training (learn patterns) → Data (labeled examples) → Prediction (label for new sample) → Model (learned function)",
        C: "Data (labeled examples) → Training (learn patterns) → Model (learned function) → Prediction (label for new sample)",
        D: "Model (learned function) → Prediction (label for new sample) → Training (learn patterns) → Data (labeled examples)"
      },
      answer: "C",
      hintAr: {
        questionExplain: "السؤال يختبر الترتيب الزمني الصحيح للخطوات الأربع في رسم `Slide 18`.",
        conceptClue: "نفس العناصر الأربعة موجودة في كل الخيارات — رتبها منطقياً كما تبدأ: أمثلة مصنفة أولاً ثم تعلّم ثم ناتج ثم استخدام.",
        watchOut: "راجع السطر المختصر في أسفل الشريحة 18: الأداة المتعلَّمة (`Model`) تأتي **بعد** التدريب و**قبل** التنبؤ."
      },
      whyEn: "Slide 18 shows verbatim: Data (labeled examples) → Training (learn patterns) → Model (learned function) → Prediction (label for new sample), repeating as data → train → model → predict.",
      explanationAr: {
        questionExplain: "السؤال يتحقق من الترتيب الدقيق للحلقة المتكررة في كل معامل المقرر (`Slide 18`).",
        summary: "الترتيب الصحيح هو: `Data` (أمثلة مصنفة) ← `Training` (تعلّم الأنماط) ← `Model` (دالة متعلَّمة) ← `Prediction` (تسمية لعينة جديدة).",
        details: [
          "الصيغة المختصرة أسفل الرسم: `data → train → model → predict`.",
          "الجملة الجامعة تعرّف التعرف على الأنماط بأنه تدريب `model` للنظر إلى `features` لعينات جديدة وتخمين `label` الخاص بها.",
          "تتكرر هذه الحلقة في كل `lab` من معامل المادة."
        ],
        whyOthersWrong: "• الاختيار (A): يضع `Model` قبل `Training`.\n• الاختيار (B): يضع `Training` قبل `Data` و `Prediction` قبل `Model`.\n• الاختيار (D): يعكس التسلسل ليبدأ بالـ `Model` وينتهي بالـ `Data`."
      }
    },
    {
      num: 30,
      type: "mcq",
      questionEn: "Why can't a computer recognize a handwritten MNIST digit the same way a human does, and what does it use instead (Slide 19)?",
      options: {
        A: "It relies on direct visual intuition first and converts the predicted label back into pixels only afterward",
        B: "It classifies images strictly from the cluster count k and ignores individual pixel intensities",
        C: "It memorizes only the label '7' for every unseen sample without running any learning algorithm",
        D: "It does not understand images like humans do; instead, it uses numerical information (pixels) and algorithms to learn patterns"
      },
      answer: "D",
      hintAr: {
        questionExplain: "السؤال يشرح كيف ينظر الحاسوب لصور الأرقام المكتوبة بخط اليد في `Slide 19`.",
        conceptClue: "الإنسان يرى الشكل ويسمي الرقم فوراً؛ فما الصيغة العددية الأساسية التي يراها الحاسوب؟",
        watchOut: "الحاسوب يجمع بين شيئين معاً في نص الشريحة: المعلومات الرقمية (`pixels`) + الخوارزميات (`algorithms`)."
      },
      whyEn: "Slide 19 states verbatim: 'The computer does not understand the image in the same way that humans do. Instead, it uses numerical information (pixels) and algorithms to learn patterns.'",
      explanationAr: {
        questionExplain: "السؤال يتناول الفكرة التمهيدية لصور الأرقام في `Slide 19`.",
        summary: "لا يفهم الحاسوب الصورة بالطريقة البشرية، بل يستخدم معلومات رقمية (`pixels`) وخوارزميات (`algorithms`) لتعلّم الأنماط وتوقع الرقم.",
        details: [
          "الشريحة 19 تعرض شبكة عينات `MNIST Dataset Samples` للأرقام `0` حتى `8` (تظهر محاور الرسم تقريباً من `0` إلى `25`).",
          "تنص الشريحة على مثال الإنسان الذي يرى الرقم `7` (أوردت الشريحة نصاً عبارة `at box 1` وهو سهو طباعي لأن الرقم `7` موجود في الخانة السابعة).",
          "دورنا هو تدريب الحاسوب على استنتاج تنبؤ مشابه اعتماداً على قيم البكسلات."
        ],
        whyOthersWrong: "• الاختيار (A): الحاسوب لا يمتلك حدساً بصرياً بشرياً مسبقاً.\n• الاختيار (B): تجاهل شدة البكسلات يزيل كل المعلومات اللازمة لتمييز الرقم.\n• الاختيار (C): حفظ تسمية واحدة فقط يفشل في تصنيف بقية الأرقام `0–9`."
      }
    },
    {
      num: 31,
      type: "mcq",
      questionEn: "Which option states the EXACT 4-step project workflow and total number of labs given on Slide 20?",
      options: {
        A: "Input digit image → Extract numerical features → Apply Machine Learning Model → Output predicted digit (e.g., 7); across 14 labs",
        B: "Input digit image → Extract numerical features → Apply Machine Learning Model → Output predicted digit (e.g., 7); across 10 labs",
        C: "Input digit image → Apply Machine Learning Model → Extract numerical features → Output predicted digit (e.g., 7); across 14 labs",
        D: "Input digit image → Extract numerical features → Build Dendrogram → Output WCSS score; across 12 labs"
      },
      answer: "A",
      hintAr: {
        questionExplain: "السؤال يختبر الترتيب الصحيح لخطوات المشروع وعدد المعامل المذكور في `Slide 20`.",
        conceptClue: "الخيارات الثلاثة الأولى تبدو متشابهة جداً — تحقق من شيئين: هل نطبق النموذج قبل أم بعد استخراج الخصائص؟ وما الرقم الدقيق لعدد الـ `labs`؟",
        watchOut: "راجع السطر الأخير في `Slide 20`: `during the 14 labs`."
      },
      whyEn: "Slide 20: Input (Handwritten digit image) → Extract numerical features → Apply Machine Learning Model → Output (Predicted digit, e.g., 7); 'We will gradually build every part of this system during the 14 labs.'",
      explanationAr: {
        questionExplain: "السؤال يراجع ملخص خطة بناء مشروع الأرقام على مدار معامل المادة في `Slide 20`.",
        summary: "المسار الصحيح هو: صورة رقم مكتوب باليد ← استخراج خصائص رقمية ← تطبيق نموذج تعلّم آلي ← الرقم المتوقع مثل `7`، وتُبنى كل أجزائه تدريجياً خلال **`14` معملاً**.",
        details: [
          "`Input`: `Handwritten digit image`.",
          "`Extract`: `numerical features from the image`.",
          "`Apply`: `Machine Learning Model` ← `Output`: `Predicted digit (e.g., 7)`.",
          "عدد المعامل المذكور حرفياً: `14 labs`."
        ],
        whyOthersWrong: "• الاختيار (B): الخطوات صحيحة لكن عدد المعامل `10` غير صحيح (الصواب `14`).\n• الاختيار (C): يعكس ترتيب تطبيق النموذج واستخراج الخصائص.\n• الاختيار (D): يخلط مشروع التصنيف بالتجميع الهرمي ويذكر عدد معامل غير صحيح."
      }
    },
    {
      num: 32,
      type: "mcq",
      questionEn: "In the practical task on Slides 21–22, if we give the computer 1,000 labeled handwritten digit images, what can it actually learn?",
      options: {
        A: "It can automatically understand every image perfectly, including all completely unseen handwritten digits",
        B: "It can learn patterns such as shapes, curves, and strokes that help distinguish digits, without guaranteeing perfection on every unseen image",
        C: "It cannot learn anything from 1,000 labeled images unless every image is identical to one template per digit",
        D: "It learns only to sort digits hierarchically without ever predicting labels for new handwritten images"
      },
      answer: "B",
      hintAr: {
        questionExplain: "السؤال ينقل المسألة الفكرية الأولى المحلولة في الشريحتين 21 و22.",
        conceptClue: "اسأل نفسك: هل يستفيد النموذج فعلاً من `1,000` مثال مصنف، وهل تصبح دقته `100%` بلا أي أخطاء على الصور الجديدة؟",
        watchOut: "تجنّب التطرفين: لا «فهم مثالي تلقائي لكل صورة»، ولا «عدم القدرة على تعلم أي شيء»."
      },
      whyEn: "Slides 21–22 state that with labeled examples, a computer trains a model to recognize features and patterns — shapes, curves, and strokes — useful for classifying digits, though it won't understand every image perfectly, especially unseen ones.",
      explanationAr: {
        questionExplain: "السؤال يختبر الفهم العلمي لسؤال التفكير الأول في `Slides 21–22` (بدون إظهار رمز الإجابة من الشريحة).",
        summary: "يمكن للحاسوب تعلّم أنماط مثل الأشكال `shapes` والمنحنيات `curves` والخطوط `strokes` لتمييز الأرقام المختلفة، لكنه لا يضمن دقة مثالية على كل صورة خاصة الصور غير المرئية.",
        details: [
          "في `Slide 21`: يُطرح السؤال حول `1,000` صورة أرقام مكتوبة باليد مع تسمياتها الصحيحة.",
          "في `Slide 22`: الإجابة المعتمدة توضح أن النموذج يكتسب أنماطاً تساعد على التصنيف وتزداد دقة توقعاته، لكنه قد يخطئ في بعض الصور الجديدة.",
          "الأمثلة الثلاثة للأنماط المتعلَّمة: `shapes, curves, and strokes`."
        ],
        whyOthersWrong: "• الاختيار (A): يبالغ بالقول إن الفهم مثالي تلقائياً على كل صورة، وهو غير صحيح.\n• الاختيار (C): ينفي إمكانية التعلم تماماً رغم توافر أمثلة مصنفة.\n• الاختيار (D): يخلط التصنيف الموجّه بالتجميع الهرمي."
      }
    },
    {
      num: 33,
      type: "mcq",
      questionEn: "Which option accurately pairs ALL FOUR Python libraries in the Slide 23 Course Project overview with their exact stated roles?",
      options: {
        A: "NumPy: organizing data into tables; Pandas: arrays/grids of numbers; Matplotlib: PR algorithms; Scikit-learn: drawing charts & images",
        B: "NumPy: drawing charts & images; Pandas: organizing data into tables; Matplotlib: arrays/grids of numbers; Scikit-learn: PR algorithms",
        C: "NumPy: arrays/grids of numbers; Pandas: organizing data into tables; Matplotlib: drawing charts & images; Scikit-learn: ready-made PR algorithms",
        D: "NumPy: arrays/grids of numbers; Pandas: ready-made PR algorithms; Matplotlib: drawing charts & images; Scikit-learn: organizing data into tables"
      },
      answer: "C",
      hintAr: {
        questionExplain: "السؤال يختبر المطابقة الصحيحة لأدوار المكتبات الأربع المذكورة في بطاقة مشروع `Lab 01` بالشريحة 23.",
        conceptClue: "طابق كل مكتبة بدورها المميز: المصفوفات الرقمية، الجداول، الرسوم والصور، وخوارزميات التعرف على الأنماط الجاهزة.",
        watchOut: "كل الخيارات تحتوي نفس المكتبات الأربع ونفس الأدوار الأربعة مع تبديل بينها — دقّق في كل زوج."
      },
      whyEn: "Slide 23: 1. NumPy (numbers arranged in grids/arrays), 2. Pandas (organizing data into tables), 3. Matplotlib (drawing charts & images), 4. Scikit-learn (ready-made PR algorithms).",
      explanationAr: {
        questionExplain: "السؤال يحمي الطالب من تبديل أدوار المكتبات الأربع الأساسية في الامتحان.",
        summary: "التطابق الصحيح في `Slide 23` هو: `NumPy` للشبكات والمصفوفات الرقمية، `Pandas` لتنظيم البيانات في جداول، `Matplotlib` لرسم المخططات والصور، و `Scikit-learn` لخوارزميات التعرف على الأنماط الجاهزة.",
        details: [
          "`DATASET`: `MNIST` (`0–9`). `LANGUAGE`: `Python`.",
          "`APPROACH`: `One step at a time — every line of code explained and commented`.",
          "انتبه للملاحظة المهمة: `Pandas` ظهرت في `Slide 23` و `Slide 27`، بينما ظهر `Jupyter Notebook` مكانها في جدول `Slide 24`."
        ],
        whyOthersWrong: "• الاختيار (A): بدّل بين `NumPy` و `Pandas` وكذلك بين `Matplotlib` و `Scikit-learn`.\n• الاختيار (B): بدّل بين `NumPy` و `Matplotlib`.\n• الاختيار (D): بدّل بين `Pandas` و `Scikit-learn`."
      }
    },
    {
      num: 34,
      type: "mcq",
      questionEn: "Comparing the Slide 24 'Install Recommended tools' table against Slides 23 and 27, which statement is TRUE?",
      options: {
        A: "Slide 24 lists Pandas instead of Jupyter Notebook and requires installing all libraries before running python --version",
        B: "Slide 24 lists TensorFlow and PyTorch as mandatory tools to download alongside the Kaggle MNIST dataset",
        C: "Slide 24 omits Scikit-learn and states that MNIST images should be captured manually with an IoT camera",
        D: "Slide 24 includes Jupyter Notebook (step-by-step execution) and the Kaggle MNIST link, and notes tools will be installed as needed"
      },
      answer: "D",
      hintAr: {
        questionExplain: "السؤال يختبر أدق تفاصيل جدول الشريحة 24 والملاحظة المكتوبة تحته مقارنة بالشريحتين 23 و27.",
        conceptClue: "انظر للأداة المضافة لتنفيذ الكود خطوة بخطوة في الجدول، وتذكّر جملة توقيت تثبيت المكتبات أسفل الجدول.",
        watchOut: "الشريحة 24 تنص على أنه لا حاجة لتثبيت كل مكتبة فوراً بل حسب الحاجة `as needed`."
      },
      whyEn: "Slide 24 lists Python, Jupyter Notebook (write and execute code step by step), NumPy, Matplotlib, Scikit-learn, and MNIST Dataset (Kaggle link), noting: 'We will install and use these tools as needed. We do not need to install every library immediately.'",
      explanationAr: {
        questionExplain: "السؤال يغطي جدول `Step 1` وسياسة التثبيت التدريجي في `Slide 24`.",
        summary: "تشمل الشريحة 24 أداة `Jupyter Notebook` لكتابة وتنفيذ الكود خطوة بخطوة ورابط `MNIST` على `Kaggle`، وتوضح أن التثبيت يتم حسب الحاجة `as needed` وليس فوراً للكل.",
        details: [
          "الأدوات الست في جدول `Slide 24`: `Python`، `Jupyter Notebook`، `NumPy`، `Matplotlib`، `Scikit-learn`، و `MNIST Dataset`.",
          "الرابط المذكور: `https://www.kaggle.com/datasets/hojjatk/mnist-dataset`.",
          "ملاحظة للامتحان: `Pandas` غير مدرجة في جدول الشريحة 24 لكنها مذكورة في `Slide 23` و `Slide 27`."
        ],
        whyOthersWrong: "• الاختيار (A): الشريحة 24 تدرج `Jupyter Notebook` لا `Pandas` ولا تشترط التثبيت الفوري للجميع.\n• الاختيار (B): `TensorFlow` و `PyTorch` غير مذكورتين في الشريحة.\n• الاختيار (C): `Scikit-learn` مذكورة و `MNIST` تُحمّل من `Kaggle`."
      }
    },
    {
      num: 35,
      type: "mcq",
      questionEn: "In Step 2 (Slide 25), what command checks your Python installation on Windows, and what is the role of its two tokens?",
      options: {
        A: "python --version → 'python' calls the Python interpreter, and '--version' asks it to display its installed version",
        B: "python -v → 'python' creates the Lab_01 directory, and '-v' prints the versions of NumPy, Pandas, and Scikit-learn",
        C: "py --check → 'py' starts Jupyter Notebook, and '--check' downloads the MNIST dataset from Kaggle automatically",
        D: "python version → 'python' prints sys.version inside File Explorer, and 'version' verifies Matplotlib is installed"
      },
      answer: "A",
      hintAr: {
        questionExplain: "السؤال يسأل عن الصيغة الدقيقة للأمر في `PowerShell` أو `Command Prompt` ودور كل جزء منه (`Slide 25`).",
        conceptClue: "راقب الشرطتين قبل الخيار الثاني (`--`) وتذكّر أن الكلمة الأولى تنادي المفسّر فقط.",
        watchOut: "الأمر لا يطبع إصدارات `NumPy` و `Pandas` ولا يفتح `Jupyter` — ذلك يفعله سكربت `lab1_setup.py` في الشريحة 27."
      },
      whyEn: "Slide 25 instructs running 'python --version' in PowerShell or Command Prompt: 'python' calls the Python interpreter; '--version' asks Python to display its installed version.",
      explanationAr: {
        questionExplain: "السؤال يميّز أمر `Step 2` في الطرفية عن سكربت فحص المكتبات في `Step 3 / Slide 27`.",
        summary: "الأمر الصحيح هو `python --version` داخل `PowerShell` أو `Command Prompt`؛ حيث تستدعي `python` المفسّر ويطلب الخيار `--version` عرض الإصدار المثبّت.",
        details: [
          "مكان التنفيذ المذكور: `PowerShell or Command Prompt on your Windows`.",
          "`python` ← `Calls the Python interpreter`.",
          "`--version` ← `Asks Python to display its installed version`."
        ],
        whyOthersWrong: "• الاختيار (B): `-v` يفعّل الوضع المطوّل (`verbose`) ولا ينشئ مجلدات أو يفحص المكتبات.\n• الاختيار (C): ليس أمراً قياسياً لفتح `Jupyter` أو تحميل `MNIST`.\n• الاختيار (D): بدون `--` يظن المفسّر أن `version` اسم ملف سكريبت لتشغيله."
      }
    },
    {
      num: 36,
      type: "mcq",
      questionEn: "Which folder structure and initial script filename are prescribed in Step 3 (Slide 26), compared with the script filename on Slide 27?",
      options: {
        A: "PR_Course / Lab_01 / lab1_setup.py on Slide 26, and main.py for the environment check script on Slide 27",
        B: "PR_Course / Lab_01 / main.py on Slide 26 (with Lab_0... siblings), and lab1_setup.py for the check script on Slide 27",
        C: "Pattern_Recognition / Week_01 / mnist_train.py on Slide 26, and setup_env.py for the check script on Slide 27",
        D: "PR_Course / main.py / Lab_01 on Slide 26, and lab1_check.py for the environment check script on Slide 27"
      },
      answer: "B",
      hintAr: {
        questionExplain: "السؤال يختبر الفرق الدقيق بين اسم ملف البداية في الشريحة 26 واسم سكربت فحص البيئة في الشريحة 27.",
        conceptClue: "المجلد الجذري `PR_Course` وبداخله `Lab_01` — تذكّر أي اسم ملف كُتب بالأحمر في الشريحة 26 وأي اسم ظهر أعلى الكود الأسود في الشريحة 27.",
        watchOut: "الاختيار `A` يعكس اسمَي الملفين بين الشريحتين!"
      },
      whyEn: "Slide 26 diagram shows PR_Course → Lab_01 → main.py (plus sibling Lab_0...). Slide 27's code header is 'lab1_setup.py'.",
      explanationAr: {
        questionExplain: "السؤال يثبت مسار المشروع واسمَي ملفي بايثون في الشريحتين الأخيرتين.",
        summary: "تُظهر الشريحة 26 الهيكل `PR_Course / Lab_01 / main.py` (مع مجلدات تالية `Lab_0...`)، بينما يُسمّى سكربت فحص البيئة في الشريحة 27 **`lab1_setup.py`**.",
        details: [
          "الشريحة 26: إنشاء المجلد عبر `File Explorer` ووضع `main.py` داخل `Lab_01`.",
          "الشريحة 27: كود التحقق من المكتبات بعنوان `lab1_setup.py`.",
          "الخلط بين الاسمين خطأ شائع عند المراجعة السريعة."
        ],
        whyOthersWrong: "• الاختيار (A): يعكس اسمَي `main.py` و `lab1_setup.py` بين الشريحتين.\n• الاختيار (C): أسماء مجلدات وملفات غير مذكورة في الشرائح.\n• الاختيار (D): يضع `main.py` فوق `Lab_01` ويغيّر اسم `lab1_setup.py`."
      }
    },
    {
      num: 37,
      type: "mcq",
      questionEn: "Which block of imports reproduces the EXACT syntax and aliases written in 'lab1_setup.py' (Slide 27)?",
      options: {
        A: "import sys; import numpy as np; import pandas as pd; import matplotlib as plt; import sklearn",
        B: "import sys; import numpy as np; import pandas as pd; import matplotlib.pyplot as plt; import scikit_learn",
        C: "import sys; import numpy as np; import pandas as pd; import matplotlib.pyplot as plt; import sklearn",
        D: "import sys.version; import numpy as np; import pandas as pd; import matplotlib.pyplot as plt; import sklearn"
      },
      answer: "C",
      hintAr: {
        questionExplain: "السؤال دقيق جداً ويختبر ثلاثة فخاخ بايثون حقيقية في أسطر الاستيراد داخل `lab1_setup.py`.",
        conceptClue: "افحص كل خيار بحثاً عن خطأ واحد صغير: `matplotlib` أم `matplotlib.pyplot`؟ `scikit_learn` أم `sklearn`؟ `sys` أم `sys.version`؟",
        watchOut: "استيراد `scikit_learn` أو `matplotlib as plt` أو `sys.version` كلها أخطاء برمجية شائعة في الامتحانات!"
      },
      whyEn: "Slide 27 verbatim imports: import sys; import numpy as np; import pandas as pd; import matplotlib.pyplot as plt; import sklearn.",
      explanationAr: {
        questionExplain: "السؤال يتعامل مع كود `Slide 27` كسؤال امتحان برمجي دقيق.",
        summary: "الاستيرادات الصحيحة حرفياً هي: `import sys`، `import numpy as np`، `import pandas as pd`، `import matplotlib.pyplot as plt`، و `import sklearn`.",
        details: [
          "الوحدة المدمجة هي `sys` ثم تُطبع `sys.version` في السطر التالي.",
          "وحدة الرسم الفرعية هي `matplotlib.pyplot` بالاختصار `plt`.",
          "حزمة `Scikit-learn` تُستورد برمجياً باسم `sklearn`."
        ],
        whyOthersWrong: "• الاختيار (A): يكتب `matplotlib as plt` بدلاً من `matplotlib.pyplot as plt`.\n• الاختيار (B): يكتب `scikit_learn` بدلاً من `sklearn`.\n• الاختيار (D): يكتب `import sys.version` بدلاً من `import sys`."
      }
    },
    {
      num: 38,
      type: "mcq",
      questionEn: "Inspecting the print statements and white output box of 'lab1_setup.py' (Slide 27), which statement is EXACTLY true?",
      options: {
        A: "All four libraries (NumPy, Pandas, Matplotlib, Scikit-learn) have their __version__ attributes printed along with sys.version",
        B: "It prints Python 3.13.9, NumPy 2.3.5, Matplotlib 3.9.0, and Scikit-learn 1.7.2, omitting Pandas from the output box",
        C: "It prints NumPy 2.3.3, Pandas 2.3.5, and Scikit-learn 1.7.2, ending with 'Environment ready for Lab 2!'",
        D: "It prints Python 3.13.9 (Anaconda), NumPy 2.3.5, Pandas 2.3.3, and Scikit-learn 1.7.2, leaving Matplotlib's version unprinted"
      },
      answer: "D",
      hintAr: {
        questionExplain: "السؤال يختبر قراءتك الدقيقة لأسطر `print(...)` وصندوق المخرجات الأبيض في `Slide 27`.",
        conceptClue: "طابق رقم الإصدار الصحيح لكل مكتبة (`2.3.5` مقابل `2.3.3`)، وتحقق هل يوجد سطر `print` خاص بـ `matplotlib` أم لا.",
        watchOut: "الاختيار `C` يعكس رقمي إصدار `NumPy` و `Pandas`!"
      },
      whyEn: "Slide 27 output: Python 3.13.9 | packaged by Anaconda, Inc., NumPy: 2.3.5, Pandas: 2.3.3, Scikit-learn: 1.7.2, 'All libraries loaded successfully!'. No version is printed for matplotlib.pyplot.",
      explanationAr: {
        questionExplain: "السؤال يراجع بدقة مخرجات كود فحص البيئة في الشريحة الأخيرة.",
        summary: "المخرجات الفعلية في `Slide 27` هي `Python 3.13.9 (Anaconda)` و `NumPy: 2.3.5` و `Pandas: 2.3.3` و `Scikit-learn: 1.7.2` ورسالة `All libraries loaded successfully!`، بينما لم يُطبع إصدار `matplotlib`.",
        details: [
          "السطر الأول: `3.13.9 | packaged by Anaconda, Inc. | (main, Oct 21 2025, 19:09:58) [MSC v.1929 64 bit (AMD64)]`.",
          "الأسطر التالية: `NumPy: 2.3.5` ثم `Pandas: 2.3.3` ثم `Scikit-learn: 1.7.2`.",
          "لا يوجد `plt.__version__` ولا `matplotlib.__version__` داخل السكربت."
        ],
        whyOthersWrong: "• الاختيار (A): `matplotlib` مستوردة بدون طباعة إصدارها.\n• الاختيار (B): `Pandas` مطبوعة فعلاً و `Matplotlib 3.9.0` غير موجود في الشريحة.\n• الاختيار (C): يعكس إصدارَي `NumPy` و `Pandas` ويذكر رسالة ختامية مختلفة عن النص الحرفي."
      }
    },
    {
      num: 39,
      type: "mcq",
      questionEn: "Which comparison accurately contrasts Partitional Clustering (Slides 4–5) with Hierarchical Clustering (Slide 6)?",
      options: {
        A: "Partitional produces K disjoint flat partitions optimizing a criterion such as WCSS; Hierarchical builds a nested tree (Dendrogram) via Bottom-Up merging or Top-Down splitting",
        B: "Partitional builds a nested tree by splitting one root cluster; Hierarchical divides N objects into K flat partitions with no ordering between steps",
        C: "Partitional uses supervised class labels to minimize WCSS; Hierarchical uses unsupervised distance metrics without drawing any tree representation",
        D: "Both produce flat disjoint partitions of K clusters visualized with '+' centroids, differing only in whether they use Agglomerative or Divisive labels"
      },
      answer: "A",
      hintAr: {
        questionExplain: "السؤال يقارن بين نوعي التجميع عبر ثلاثة محاور: شكل البنية الناتجة، أداة التمثيل البصري، وآلية التكوين.",
        conceptClue: "تذكّر ثنائية «أقسام مسطحة + معيار `WCSS`» مقابل «شجرة متداخلة + دمج أو تقسيم».",
        watchOut: "كلا النوعين غير موجّه `unsupervised` فلا يستخدم أي منهما تسميات فئات."
      },
      whyEn: "Slides 4–6: Partitional divides N objects into K flat disjoint partitions optimizing e.g. WCSS; Hierarchical builds a nested tree shown as a Dendrogram via Agglomerative (Bottom-Up) or Divisive (Top-Down).",
      explanationAr: {
        questionExplain: "السؤال يجمع كل مفاهيم التجميع في مقارنة مركّزة على طريقة الامتحان.",
        summary: "التجميع التقسيمي ينتج `K` أقسام منفصلة مسطحة بتحسين معيار مثل `WCSS`، بينما التجميع الهرمي يبني شجرة متداخلة (`Dendrogram`) بالدمج التصاعدي `Agglomerative` أو التقسيم التنازلي `Divisive`.",
        details: [
          "التمثيل في `Slide 5`: مجموعات دائرية منفصلة لكل منها مركز `+`.",
          "التمثيل في `Slide 6`: `Dendrogram` يربط `{x, y, z, w}` بخطوط متدرجة.",
          "كلاهما ينتمي للتعلم غير الموجّه."
        ],
        whyOthersWrong: "• الاختيار (B): يعكس تعريفَي التقسيمي والهرمي بالكامل.\n• الاختيار (C): التجميع التقسيمي لا يستخدم تسميات، والهرمي يرسم `Dendrogram`.\n• الاختيار (D): يطمس الفرق الجوهري بين المسطح والشجري."
      }
    },
    {
      num: 40,
      type: "mcq",
      questionEn: "Which option traces ALL five signal/feature symbols in exact order across Stages 1 to 4 of the General Pattern Recognition Process (Slides 7–11)?",
      options: {
        A: "d*(k) → d(t) → m(k) → X(k) → x(k)",
        B: "d(t) → d*(k) → m(k) → X(k) → x(k)",
        C: "d(t) → d*(k) → m(k) → x(k) → X(k)",
        D: "d(t) → m(k) → d*(k) → X(k) → x(k)"
      },
      answer: "B",
      hintAr: {
        questionExplain: "السؤال يختبر التسلسل الكامل للرموز الرياضية الخمسة في المخطط الكتلي.",
        conceptClue: "تذكّر ثلاثة انتقالات: الخام إلى المكيَّف (`*`)، ثم المعالَج (`m`)، ثم مجموعة الخصائص الكاملة قبل المجموعة الفرعية المختارة.",
        watchOut: "الاختيارات كلها تضم نفس الرموز الخمسة مع تبديل زوج واحد فقط في كل اختيار خاطئ!"
      },
      whyEn: "Slides 7–11 trace: d(t) → Signal conditioning → d*(k) → Preprocessing → m(k) → Feature extraction → X(k) → Feature selection → x(k).",
      explanationAr: {
        questionExplain: "السؤال يضبط حفظ رموز التدفق الرياضي في مخطط الشريحة 7 بدقة.",
        summary: "التسلسل الدقيق للرموز عبر المراحل الأربع الأولى هو: `d(t) → d*(k) → m(k) → X(k) → x(k)`.",
        details: [
          "`d(t)` خام ← `Signal Conditioning` ← `d*(k)` مكيّفة.",
          "`d*(k)` ← `Preprocessing` ← `m(k)` معالجة مسبقاً.",
          "`m(k)` ← `Feature Extraction` ← `X(k)` كل الخصائص ← `Feature Selection` ← `x(k)` المختارة."
        ],
        whyOthersWrong: "• الاختيار (A): يعكس `d(t)` و `d*(k)`.\n• الاختيار (C): يعكس `X(k)` و `x(k)`.\n• الاختيار (D): يعكس `d*(k)` و `m(k)`."
      }
    }
  ],
  problems: [
    {
      id: "2.1",
      kind: "notebook",
      slideRef: "Slides 4–5",
      shortLabelAr: "التجميع التقسيمي وحساب WCSS (مثال توضيحي)",
      titleEn: "Illustrative Exam-Style Example — Partitional Clustering & WCSS: k = 2 vs. k = 3 (Modeling Slide 5)",
      titleAr: "مثال توضيحي بأرقام مفترضة على التجميع التقسيمي وحساب WCSS لمقارنة k = 2 مقابل k = 3 (يحاكي رسم الشريحة 5)",
      givenEn: "Note: Slide 5 shows the shapes visually without numeric coordinates. Using illustrative coordinates matching the exact counts in Slide 5 (N = 9 objects: 4 triangles T = {(1,5), (1,7), (3,5), (3,7)}, 2 left squares S_L = {(1,1), (1,3)}, and 3 right squares S_R = {(5,1), (6,2), (7,3)}), compare k = 2 (Cluster A = T, Cluster B = S_L ∪ S_R) against k = 3 (Cluster A = T, Cluster B = S_L, Cluster C = S_R).",
      requiredEn: "1) Compute the centroid (mean μ_j) of every cluster for k = 2 and k = 3. 2) Compute each cluster's sum of squared distances from its mean and total WCSS. 3) Compute the exact WCSS drop and percentage reduction from k = 2 to k = 3.",
      dataBlocks: [
        {
          type: "table",
          headers: ["Shape Group (Slide 5)", "Object Count", "Illustrative 2D Coordinates (x, y)"],
          rows: [
            ["Triangles (Cluster A)", "4", "(1,5), (1,7), (3,5), (3,7)"],
            ["Left Squares (S_L)", "2", "(1,1), (1,3)"],
            ["Right Squares (S_R)", "3", "(5,1), (6,2), (7,3)"]
          ]
        }
      ],
      formulas: [
        {
          labelEn: "Cluster Centroid / Mean Vector (Slides 4–5)",
          math: "μ_j = (1 / |C_j|) Σ_{p ∈ C_j} p",
          latex: "\\boldsymbol{\\mu}_j = \\frac{1}{|C_j|} \\sum_{\\mathbf{p} \\in C_j} \\mathbf{p}",
          noteAr: "علامة `+` داخل كل دائرة في رسم `Slide 5` تمثّل المتوسط الحسابي `μⱼ` لنقاط المجموعة."
        },
        {
          labelEn: "Within-Cluster Sum of Squares — WCSS (Slides 4–5)",
          math: "WCSS = Σ_{j=1}^{K} Σ_{p ∈ C_j} ||p − μ_j||² = Σ_{j=1}^{K} Σ_{p ∈ C_j} [(x − μ_{jx})² + (y − μ_{jy})²]",
          latex: "\\text{WCSS} = \\sum_{j=1}^{K} \\sum_{\\mathbf{p} \\in C_j} \\|\\mathbf{p} - \\boldsymbol{\\mu}_j\\|^2",
          noteAr: "الهدف الرياضي في `Partitional Clustering` هو تصغير `WCSS` (مجموع مربعات المسافات عن مركز كل مجموعة)."
        }
      ],
      examSteps: [
        {
          titleEn: "Step 1: Compute Cluster A (Triangles) Centroid & WCSS (shared by k = 2 and k = 3)",
          textEn: "All 4 triangles stay in Cluster A in both diagrams of Slide 5.",
          math: "μ_A = ((1+1+3+3)/4, (5+7+5+7)/4) = (2, 6);  WCSS(A) = 4 × [(1)² + (1)²] = 8",
          latex: "\\boldsymbol{\\mu}_A = \\left(\\frac{1+1+3+3}{4},\\,\\frac{5+7+5+7}{4}\\right) = (2, 6), \\quad \\text{WCSS}(A) = 4\\cdot(1^2 + 1^2) = 8",
          table: null
        },
        {
          titleEn: "Step 2: Evaluate k = 2 (Cluster B = All 5 Squares Together)",
          textEn: "Combine S_L and S_R into one Cluster B, compute μ_B and WCSS(B), then sum with WCSS(A).",
          math: "μ_B = ((1+1+5+6+7)/5, (1+3+1+2+3)/5) = (20/5, 10/5) = (4, 2)",
          latex: "\\begin{aligned} \\boldsymbol{\\mu}_B &= \\left(\\frac{1+1+5+6+7}{5},\\,\\frac{1+3+1+2+3}{5}\\right) = (4, 2) \\\\ \\text{WCSS}(B) &= (3^2+1^2)+(3^2+1^2)+(1^2+1^2)+(2^2+0^2)+(3^2+1^2) = 10+10+2+4+10 = 36 \\\\ \\text{WCSS}_{k=2} &= 8 + 36 = 44 \\end{aligned}",
          table: null
        },
        {
          titleEn: "Step 3: Evaluate k = 3 (Split Squares into Cluster B = S_L and Cluster C = S_R)",
          textEn: "Keep Cluster A unchanged, and compute separate centroids and WCSS for left and right squares.",
          math: "μ_B = (1, 2) ⇒ WCSS(B) = 2;   μ_C = (6, 2) ⇒ WCSS(C) = 4;   WCSS_{k=3} = 8 + 2 + 4 = 14",
          latex: "\\begin{aligned} \\boldsymbol{\\mu}_B &= \\left(\\frac{1+1}{2},\\,\\frac{1+3}{2}\\right) = (1, 2), \\quad \\text{WCSS}(B) = (0^2+1^2) + (0^2+1^2) = 2 \\\\ \\boldsymbol{\\mu}_C &= \\left(\\frac{5+6+7}{3},\\,\\frac{1+2+3}{3}\\right) = (6, 2), \\quad \\text{WCSS}(C) = (1^2+1^2) + (0^2+0^2) + (1^2+1^2) = 4 \\\\ \\text{WCSS}_{k=3} &= 8 + 2 + 4 = 14 \\end{aligned}",
          table: null
        },
        {
          titleEn: "Step 4: Compare WCSS Reduction from k = 2 to k = 3",
          textEn: "Measure the exact absolute drop and percentage reduction achieved by adding the third cluster.",
          math: "ΔWCSS = 44 − 14 = 30;   % Reduction = (30 / 44) × 100% ≈ 68.18%",
          latex: "\\Delta\\text{WCSS} = 44 - 14 = 30, \\qquad \\text{Reduction} = \\frac{30}{44} \\times 100\\% \\approx 68.18\\%",
          table: {
            type: "table",
            headers: ["Setting", "Clusters", "Centroids μⱼ", "Total WCSS"],
            rows: [
              ["k = 2", "A (4 Δ), B (5 □)", "(2,6), (4,2)", "8 + 36 = 44"],
              ["k = 3", "A (4 Δ), B (2 □), C (3 □)", "(2,6), (1,2), (6,2)", "8 + 2 + 4 = 14"]
            ]
          }
        }
      ],
      finalAnswerEn: "At k = 2: Total WCSS = 44. At k = 3: Total WCSS = 14. Splitting the squares into left (B) and right (C) cuts WCSS by 30 (68.18% reduction).",
      finalAnswerLatex: "\\text{WCSS}_{k=2} = 44 \\;\\longrightarrow\\; \\text{WCSS}_{k=3} = 14 \\quad (\\Delta = 30,\\; 68.18\\%\\text{ reduction})",
      finalAnswerAr: "عند `k = 2` يكون إجمالي `WCSS = 44`، وعند تقسيم المربعات إلى مجموعتين (`k = 3`) ينخفض إلى `WCSS = 14` بتحسّن قدره `30` (`68.18%`).",
      explanationAr: {
        overview: "تنبيه مهم: الشريحة `5` تعرض الرسم بصرياً فقط بدون إحداثيات رقمية؛ لذلك افترضنا هنا إحداثيات سهلة بأرقام صحيحة تحاكي عدد المثلثات (`4`) والمربعات (`2` يسار و `3` يمين) في الرسم بالظبط عشان تفهم خطوات حساب `WCSS` في الامتحان.",
        steps: [
          "الخطوة 1: المثلثات الأربعة فضلت في `Cluster A` في الحالتين، فمتوسطها `(2, 6)` و `WCSS(A) = 8`.",
          "الخطوة 2: لما المربعات الخمسة اتجمعت كلها في `Cluster B` (`k = 2`)، المركز `(4, 2)` طلع في النص بين المجموعتين البعيدتين، فارتفعت مربعات المسافات إلى `36` وصار المجموع `44`.",
          "الخطوة 3: لما قسمنا المربعات إلى `B` (اليسرى، مركز `(1,2)`، `WCSS = 2`) و `C` (اليمنى، مركز `(6,2)`، `WCSS = 4`) هبط المجموع فوراً إلى `14`.",
          "الخطوة 4: خلي بالك إن زيادة `K` دائماً تقلّل `WCSS` (لحد ما توصل للصفر عند `K = N`)، عشان كده بنختار قيمة `K` المناسبة لبنية البيانات."
        ],
        examTip: "في الامتحان اكتب قانون المتوسط `μⱼ` وقانون `WCSS` أولاً، واحسب مربع المسافة بدون جذر `(x − μₓ)² + (y − μᵧ)²` لأن الاسم نفسه `Sum of Squares`!"
      }
    },
    {
      id: "2.2",
      kind: "notebook",
      slideRef: "Slide 6",
      shortLabelAr: "التجميع الهرمي وتتبع الـ Dendrogram (مثال توضيحي)",
      titleEn: "Illustrative Example — Hierarchical Clustering Trace: Agglomerative vs. Divisive on {x, y, z, w}",
      titleAr: "مثال توضيحي بأرقام مفترضة لتتبّع التجميع الهرمي التصاعدي والتنازلي على الـ Dendrogram (الشريحة 6)",
      givenEn: "Note: Slide 6 displays the dendrogram for {x, y, z, w} and refers generally to 'distance metrics' without specifying a linkage rule. Using illustrative 1D coordinates x = 1, y = 2, z = 4, w = 8 with Euclidean distance d(a, b) = |a − b| and Single-Linkage D(C_1, C_2) = min d(a, b), reproduce the exact merge tree of Slide 6.",
      requiredEn: "1) Construct the pairwise distance matrix. 2) Trace every Agglomerative (Bottom-Up) merge step and its height. 3) Write the reverse Divisive (Top-Down) split sequence matching Slide 6's Dendrogram.",
      dataBlocks: [
        {
          type: "table",
          headers: ["Object", "x (1)", "y (2)", "z (4)", "w (8)"],
          rows: [
            ["x (1)", "0", "1", "3", "7"],
            ["y (2)", "1", "0", "2", "6"],
            ["z (4)", "3", "2", "0", "4"],
            ["w (8)", "7", "6", "4", "0"]
          ]
        }
      ],
      formulas: [
        {
          labelEn: "Single-Linkage Inter-Cluster Distance (Illustrative Metric)",
          math: "D(C_1, C_2) = min_{a ∈ C_1, b ∈ C_2} d(a, b),    d(a, b) = |a − b|",
          latex: "D(C_1, C_2) = \\min_{a \\in C_1,\\, b \\in C_2} d(a, b), \\qquad d(a, b) = |a - b|",
          noteAr: "استُخدمت `Single-Linkage` كمثال توضيحي (الشريحة `6` تذكر `distance metrics` عامةً) وهي أقصر مسافة بين أي عنصر من الأولى وأي عنصر من الثانية."
        }
      ],
      examSteps: [
        {
          titleEn: "Step 1: Agglomerative Start — 4 Isolated Clusters",
          textEn: "Begin with each object in its own singleton cluster.",
          math: "Level 0:  {x}, {y}, {z}, {w}   (smallest distance = d(x, y) = 1)",
          latex: "\\mathcal{C}_0 = \\{\\{x\\},\\, \\{y\\},\\, \\{z\\},\\, \\{w\\}\\}, \\qquad \\min d = d(x, y) = |1 - 2| = 1",
          table: null
        },
        {
          titleEn: "Step 2: First Merge ({x} + {y} at height 1) & Update Distances",
          textEn: "Merge x and y into {x, y}; recompute Single-Linkage distances to z and w.",
          math: "D({x,y}, z) = min(3, 2) = 2;  D({x,y}, w) = min(7, 6) = 6;  d(z, w) = 4",
          latex: "D(\\{x,y\\}, z) = \\min(3, 2) = 2, \\quad D(\\{x,y\\}, w) = \\min(7, 6) = 6, \\quad d(z, w) = 4",
          table: null
        },
        {
          titleEn: "Step 3: Second Merge ({x, y} + {z} at height 2) & Final Merge (+ {w} at height 4)",
          textEn: "Merge {x, y} with z at height 2, then merge {x, y, z} with w at height D({x,y,z}, w) = min(7, 6, 4) = 4.",
          math: "Level 2 (h = 2): {{x, y, z}, {w}}   →   Level 3 (h = 4): {{x, y, z, w}}",
          latex: "\\mathcal{C}_2 = \\{\\{x,y,z\\},\\, \\{w\\}\\}\\;(h=2) \\;\\xrightarrow{D = \\min(7,6,4) = 4}\\; \\mathcal{C}_3 = \\{\\{x,y,z,w\\}\\}\\;(h=4)",
          table: null
        },
        {
          titleEn: "Step 4: Reverse Divisive (Top-Down) Split Sequence (Left Arrow, Slide 6)",
          textEn: "Start from the single full cluster and split downward in exact mirror order.",
          math: "{x, y, z, w}  →  {x, y, z} | {w}  →  {x, y} | {z} | {w}  →  {x} | {y} | {z} | {w}",
          latex: "\\{x,y,z,w\\} \\to \\{x,y,z\\},\\{w\\} \\to \\{x,y\\},\\{z\\},\\{w\\} \\to \\{x\\},\\{y\\},\\{z\\},\\{w\\}",
          table: null
        }
      ],
      finalAnswerEn: "Agglomerative (Bottom-Up): ((x, y)[h=1], z)[h=2], w[h=4]. Divisive (Top-Down): {x,y,z,w} → {x,y,z},{w} → {x,y},{z},{w} → {x},{y},{z},{w}.",
      finalAnswerLatex: "\\text{Merge tree: } \\big((\\{x,y\\}_{h=1},\\, z)_{h=2},\\, w\\big)_{h=4}",
      finalAnswerAr: "الترتيب التصاعدي المطابق لرسم الشريحة `6`: دمج `(x, y)` عند ارتفاع `1`، ثم ضم `z` عند ارتفاع `2`، ثم ضم `w` عند ارتفاع `4`؛ والتقسيم التنازلي عكس هذا التسلسل تماماً.",
      explanationAr: {
        overview: "تنبيه مهم: الشريحة `6` تعرض رسم الـ `Dendrogram` بدون إحداثيات ولا تحدد نوع `Linkage`؛ افترضنا قيماً بسيطة (`1, 2, 4, 8`) مع `Single-Linkage` لإنتاج نفس الشجرة `((x, y), z), w` خطوة بخطوة.",
        steps: [
          "الخطوة 1: في `Agglomerative` بنبدأ بـ `4` مجموعات منفصلة وندور على أصغر رقم في جدول المسافات (`1` بين `x` و `y`).",
          "الخطوة 2: بعد دمج `{x, y}` بنحدّث المسافات باستخدام `min` (`Single-Linkage`)، فبنلاقي أقرب مسافة هي `2` بين `{x, y}` و `z`.",
          "الخطوة 3: بعد دمج `{x, y, z}` تتبقى المسافة `4` مع `w` فينضم أخيراً وتكتمل الشجرة.",
          "الخطوة 4: في `Divisive` نمشي بالعكس تماماً من القمة `{x, y, z, w}` ونفصل الأبعد أولاً (`w`)، ثم `z`، ثم نفصل `x` عن `y`."
        ],
        examTip: "ارتفاع كل خط أفقي في الـ `Dendrogram` يعبّر عن المسافة لحظة الدمج: كلما كان الخط أوطأ، كان الكائنان أكثر تشابهاً وأقرب لبعضهما!"
      }
    },
    {
      id: "2.3",
      kind: "notebook",
      slideRef: "Slides 7–15",
      shortLabelAr: "تتبّع الإشارات وحساب تقليص الخصائص",
      titleEn: "General PR Process Signal Trace & Feature Selection Reduction Rate (100 → 20)",
      titleAr: "تتبّع رموز الإشارات السبع ومربعات النظام وحساب نسبة تقليص الخصائص (الشرائح 7–15)",
      givenEn: "From Slides 7–15, a raw input signal d(t) (e.g., a cat image) passes through the 7-stage General Pattern Recognition Process. At Stage 3 (Feature Extraction), X(k) contains D_ext = 100 extracted features (edges, texture, shape). At Stage 4 (Feature Selection, Slide 11), only D_sel = 20 features are retained in x(k).",
      requiredEn: "1) Trace every stage, its input/output symbol, and which dashed red box (Analysis/Description, learning, or Classification/Recognition) encloses it. 2) Compute the exact number of eliminated features, percentage reduction, and compression ratio for Slide 11's example.",
      dataBlocks: [
        {
          type: "table",
          headers: ["Stage (Slides 8–14)", "Input", "Output", "Dashed Box in Slide 7"],
          rows: [
            ["1. Signal Conditioning", "d(t)", "d*(k)", "Outside dashed boxes"],
            ["2. Preprocessing", "d*(k)", "m(k)", "Analysis/Description"],
            ["3. Feature Extraction", "m(k)", "X(k)", "Analysis/Description"],
            ["4. Feature Selection", "X(k)", "x(k)", "Analysis/Description"],
            ["5. Learning (Training)", "x(k) + labels (update)", "parameters", "learning (Model also in Classification)"],
            ["6. Classification / Recognition", "x(k) + parameters", "Class (e.g., Cat)", "Classification/Recognition"],
            ["7. Interpretation", "Predicted class", "Meaningful sentence", "Outside dashed boxes"]
          ]
        }
      ],
      formulas: [
        {
          labelEn: "Feature Selection Reduction % & Compression Ratio (Slide 11)",
          math: "Removed = D_ext − D_sel,    Reduction % = ((D_ext − D_sel) / D_ext) × 100%,    Ratio = D_ext / D_sel",
          latex: "\\text{Reduction} = \\frac{D_{\\text{ext}} - D_{\\text{sel}}}{D_{\\text{ext}}} \\times 100\\%, \\qquad \\text{Ratio} = \\frac{D_{\\text{ext}}}{D_{\\text{sel}}}",
          noteAr: "نطبّق القانون على مثال الشريحة `11`: `100` خاصية مستخرجة ← `20` خاصية مختارة."
        }
      ],
      examSteps: [
        {
          titleEn: "Step 1: Verify Signal Flow Across Stages 1–4",
          textEn: "Follow the continuous-to-discrete signal and uppercase-to-lowercase feature vector transition.",
          math: "d(t) → d*(k) → m(k) → X(k) [100 features] → x(k) [20 features]",
          latex: "d(t) \\xrightarrow{\\text{Cond.}} d^*(k) \\xrightarrow{\\text{Prep.}} m(k) \\xrightarrow{\\text{Ext.}} X(k)\\;(100) \\xrightarrow{\\text{Sel.}} x(k)\\;(20)",
          table: null
        },
        {
          titleEn: "Step 2: Compute Eliminated Features, Reduction %, and Compression Ratio",
          textEn: "Substitute D_ext = 100 and D_sel = 20 from Slide 11.",
          math: "Removed = 100 − 20 = 80;   Reduction = (80/100) × 100% = 80%;   Compression = 100 / 20 = 5×",
          latex: "\\text{Removed} = 100 - 20 = 80, \\quad \\text{Reduction} = \\frac{80}{100} \\times 100\\% = 80\\%, \\quad \\text{Ratio} = \\frac{100}{20} = 5\\times",
          table: null
        },
        {
          titleEn: "Step 3: Contrast Learning vs. Classification Paths (Slides 12–15)",
          textEn: "Track the dashed 'update' arrow to Features database during training and the 'parameters' arrow to Classifier during recognition.",
          math: "Training: x(k) --update--> Features DB → Model of features | Recognition: x(k) + parameters → Classifier → Interpretation",
          latex: "\\text{Learning: } x(k) \\xrightarrow{\\text{update}} \\text{Features DB} \\to \\text{Model} \\xrightarrow{\\text{parameters}} \\text{Classifier}",
          table: null
        }
      ],
      finalAnswerEn: "Signal flow: d(t) → d*(k) → m(k) → X(k) → x(k). Feature reduction (100 → 20): 80 features removed = 80% reduction (5× compression).",
      finalAnswerLatex: "D_{\\text{ext}} = 100 \\to D_{\\text{sel}} = 20 \\implies 80\\text{ removed } (80\\%,\\; 5\\times)",
      finalAnswerAr: "مسار الإشارات هو `d(t) → d*(k) → m(k) → X(k) → x(k)`، ومثال `Slide 11` يحذف `80` خاصية من أصل `100` أي تقليص `80%` وضغط `5` أضعاف.",
      explanationAr: {
        overview: "الشرائح `7–15` بتشكل قلب المحاضرة الثانية: جدول المرحلة ومدخلها ومخرجها ومكانها جوه المخطط الرسمي، مع المثال الرقمي الحقيقي لـ `Feature Selection` في `Slide 11`.",
        steps: [
          "الخطوة 1: احفظ أن `Signal conditioning` و `Interpretation` خارج المربعات الحمراء المتقطعة الثلاثة.",
          "الخطوة 2: ميّز حرف `X(k)` الكبير (كل الخصائص = `100`) عن حرف `x(k)` الصغير (المختارة = `20`).",
          "الخطوة 3: في حساب الضغط `100 / 20 = 5×` ونسبة الحذف `80%`، والهدف تقليل المعلومات الزائدة ورفع الكفاءة وإمكانية تحسين الأداء."
        ],
        examTip: "مقارنة سريعة تحسم سؤال المقالي: `Learning` يتعلّم الأنماط من بيانات التدريب، بينما `Classification` يستخدم تلك الأنماط للتعرف على بيانات جديدة."
      }
    },
    {
      id: "2.4",
      kind: "notebook",
      slideRef: "Slides 16–27",
      shortLabelAr: "تقسيم 80/20 وكود lab1_setup.py الكامل",
      titleEn: "Train/Test Split (80% / 20%), Project Stack & Complete lab1_setup.py Code Analysis",
      titleAr: "حساب تقسيم 80/20 على 1,000 صورة ومراجعة كود lab1_setup.py ومخرجاته الكاملة (الشرائح 16–27)",
      givenEn: "Combine Slide 17's 80% / 20% Train/Test split rule with Slide 21's practical task dataset of N = 1,000 labeled handwritten digit images, and review the verbatim 'lab1_setup.py' environment check script and its output box from Slide 27.",
      requiredEn: "1) Calculate exact Training Data and Testing Data counts for N = 1,000 labeled images under the 80/20 split. 2) Trace the verbatim imports, aliases, roles, and printed output of lab1_setup.py (noting which library version is NOT printed).",
      dataBlocks: [
        {
          type: "code",
          content: "# lab1_setup.py (Slide 27)\n# Check that Python and required libraries are installed\nimport sys                           # built-in module: check Python details\nprint(sys.version)                   # show Python version\n\nimport numpy as np                   # arrays: grids of numbers\nimport pandas as pd                  # tables of data\nimport matplotlib.pyplot as plt      # charts & images\nimport sklearn                       # ready-made PR algorithms\n\nprint(\"NumPy:\", np.__version__)\nprint(\"Pandas:\", pd.__version__)\nprint(\"Scikit-learn:\", sklearn.__version__)\n\nprint(\"All libraries loaded successfully!\")\n\n# Exact Output Box (Slide 27):\n# 3.13.9 | packaged by Anaconda, Inc. | (main, Oct 21 2025, 19:09:58) [MSC v.1929 64 bit (AMD64)]\n# NumPy: 2.3.5\n# Pandas: 2.3.3\n# Scikit-learn: 1.7.2\n# All libraries loaded successfully!"
        },
        {
          type: "table",
          headers: ["Import Statement (Slide 27)", "Alias", "Role (Slides 23 & 27)", "Printed Version in Output Box"],
          rows: [
            ["import sys", "—", "Built-in module: check Python details", "3.13.9 (Anaconda, 64-bit)"],
            ["import numpy as np", "np", "Arrays: grids of numbers", "NumPy: 2.3.5"],
            ["import pandas as pd", "pd", "Tables of data", "Pandas: 2.3.3"],
            ["import matplotlib.pyplot as plt", "plt", "Charts & images", "(Not printed in script)"],
            ["import sklearn", "—", "Ready-made PR algorithms", "Scikit-learn: 1.7.2"]
          ]
        }
      ],
      formulas: [
        {
          labelEn: "80% / 20% Train-Test Split (Slide 17)",
          math: "N_train = 0.80 × N,    N_test = 0.20 × N,    N_train + N_test = N",
          latex: "N_{\\text{train}} = 0.80\\,N, \\qquad N_{\\text{test}} = 0.20\\,N, \\qquad N_{\\text{train}} + N_{\\text{test}} = N",
          noteAr: "الـ `80%` يراها النموذج للتدريب والتعلّم، والـ `20%` مخفية عنه للتقييم فقط `used only to grade it`."
        }
      ],
      examSteps: [
        {
          titleEn: "Step 1: Compute 80/20 Split on N = 1,000 Digit Images (Slides 17 & 21)",
          textEn: "Multiply N = 1,000 by 0.80 for training and 0.20 for testing, then verify the sum.",
          math: "N_train = 0.80 × 1,000 = 800 images;   N_test = 0.20 × 1,000 = 200 images;   Check: 800 + 200 = 1,000",
          latex: "N_{\\text{train}} = 0.80 \\times 1000 = 800, \\quad N_{\\text{test}} = 0.20 \\times 1000 = 200 \\quad (800 + 200 = 1000)",
          table: null
        },
        {
          titleEn: "Step 2: Verify Project Loop, Terminal Command & Folder Structure (Slides 18, 25–26)",
          textEn: "Confirm the repeating course loop, Windows check command, and starter folder hierarchy.",
          math: "Loop: Data → Training → Model → Prediction | Check: python --version | Path: PR_Course/Lab_01/main.py",
          latex: "\\text{Loop: Data} \\to \\text{Training} \\to \\text{Model} \\to \\text{Prediction}",
          table: null
        },
        {
          titleEn: "Step 3: Audit lab1_setup.py Print Calls & Final Message (Slide 27)",
          textEn: "Check every printed attribute and notice the imported-but-unprinted module.",
          math: "Printed: sys.version, np.__version__, pd.__version__, sklearn.__version__ + \"All libraries loaded successfully!\" (matplotlib not printed)",
          latex: "\\text{Printed: 4 versions} \\;+\\; \\text{success line} \\qquad (\\text{matplotlib imported, version omitted})",
          table: null
        }
      ],
      finalAnswerEn: "For N = 1,000 labeled images (80/20): N_train = 800 images, N_test = 200 hidden grading images. lab1_setup.py imports 5 items (sys, np, pd, plt, sklearn) and prints 4 versions (3.13.9, 2.3.5, 2.3.3, 1.7.2) plus 'All libraries loaded successfully!'.",
      finalAnswerLatex: "N = 1000 \\implies N_{\\text{train}} = 800,\\; N_{\\text{test}} = 200",
      finalAnswerAr: "بتقسيم `80/20` على `1,000` صورة: `800` للتدريب و `200` مخفية للاختبار فقط؛ وكود `lab1_setup.py` يستورد `5` وحدات ويطبع `4` إصدارات (`matplotlib` مستوردة بدون طباعة إصدارها).",
      explanationAr: {
        overview: "المثال ده بيربط الشرائح العملية `16–27` ببعض في ورقة كشكول واحدة شاملة كود `lab1_setup.py` الحرفي ومخرجاته من الشريحة `27`.",
        steps: [
          "الخطوة 1: تطبيق نسبة `80% / 20%` المذكورة في `Slide 17` على الـ `1,000` صورة المذكورة في `Slide 21` يطلع `800` للتعلّم و `200` للاختبار العادل.",
          "الخطوة 2: راجع أمر `python --version` (`python` لاستدعاء المفسّر و `--version` لطباعة الإصدار) ومجلد `PR_Course/Lab_01/main.py`.",
          "الخطوة 3: في كود `lab1_setup.py` ركّز على ثلاث نقاط مهمة للامتحان: اسم استيراد `Scikit-learn` هو `sklearn`، ووحدة الرسم هي `matplotlib.pyplot as plt`، وإصدار `matplotlib` لم يُطبع."
        ],
        examTip: "انتبه للفرق بين الشرائح: `Pandas` مذكورة في `Slide 23` و `Slide 27` بينما `Jupyter Notebook` مذكورة في جدول `Slide 24`، ومشروع المادة يُبنى تدريجياً خلال `14 labs` باستخدام بيانات `MNIST` من `Kaggle`."
      }
    }
  ]
});
