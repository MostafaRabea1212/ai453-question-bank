window.registerLecture('pattern', {
  id: 2,
  number: 2,
  pdfId: 'pattern-lec-2',
  badgeAr: 'المحاضرة 2',
  headerLabelEn: 'Lecture 02',
  titleEn: 'Introduction to Pattern Recognition & Project Setup',
  titleAr: 'أنواع التجميع ومراحل النظام العام ومفردات المادة وإعداد بيئة بايثون',
  subtitleAr: 'Partitional vs Hierarchical Clustering، مخطط المراحل السبع والإشارات d(t) إلى x(k)، مفردات Lab 01، مشروع أرقام MNIST، وأداة فحص البيئة lab1_setup.py',
  mcqs: [
    {
      num: 1,
      type: "mcq",
      questionEn: "According to the Objectives and Agenda of Lecture 02 (Slides 1–3), what are the TWO core learning goals and the continuous course project?",
      options: {
        A: "Derive Support Vector Machine kernels and build a real-time speech translator",
        B: "Understand what Pattern Recognition is, prepare your Python environment, and build the Handwritten Digit Recognition System project",
        C: "Train a Deep Convolutional Neural Network on ImageNet and deploy a mobile application",
        D: "Implement Principal Component Analysis from scratch and evaluate a medical MRI database"
      },
      answer: "B",
      hintAr: {
        questionExplain: "السؤال يسأل عن هدفي اليوم والمشروع العملي المستمر المذكورين في افتتاحية المحاضرة الثانية (`Slides 1–3`).",
        conceptClue: "ركّز على عنوان المحاضرة `Introduction to Pattern Recognition & Project Setup` وما ورد في `Slide 2` تحت بند `Today's goal` و `Project`.",
        watchOut: "الموضوعات المتقدمة مثل `SVM` أو `PCA` أو الشبكات العميقة ليست أهداف `Lecture 02` التأسيسية."
      },
      whyEn: "Slide 2 explicitly lists Today's goal as (1) Understand what Pattern Recognition is, and (2) prepare your Python environment, with the course Project: Handwritten Digit Recognition System.",
      explanationAr: {
        questionExplain: "السؤال يختبر المعرفة الأساسية بأهداف المحاضرة الثانية والمشروع العملي الممتد عبر معامل المادة.",
        summary: "تركّز المحاضرة الثانية (`HU103`, د. مينا س. يونان) على هدفين أساسيين هما فهم معنى التعرف على الأنماط وتجهيز بيئة بايثون، وذلك لبناء مشروع نظام التعرف على الأرقام المكتوبة بخط اليد `Handwritten Digit Recognition System`.",
        details: [
          "في `Slide 1`: عنوان المحاضرة `Lecture 02: Introduction to Pattern Recognition & Project Setup` للعام الجامعي `2026/2027`.",
          "في `Slide 2`: بندا `Today's goal` هما فهم التعرف على الأنماط وإعداد بيئة `Python`، والمشروع هو `Handwritten Digit Recognition System`.",
          "في `Slide 3`: جدول الأعمال `Agenda` يغطي ثلاث نقاط: `What is Pattern Recognition?`، `Types of Clustering`، و `General Classification System`."
        ],
        whyOthersWrong: "• الاختيار (A): خاطئ لأن `SVM` ومترجم الصوت ليسا ضمن أهداف المحاضرة الثانية.\n• الاختيار (C): خاطئ لأن `CNN` و `ImageNet` تخص التعلم العميق وليست مشروع `Lab 01`.\n• الاختيار (D): خاطئ لأن قاعدة `MRI` وتنفيذ `PCA` من الصفر لم يردا في `Slides 1–3`."
      }
    },
    {
      num: 2,
      type: "mcq",
      questionEn: "How does 'Partitional Clustering' organize a dataset of N objects according to Slide 4?",
      options: {
        A: "It builds a nested binary tree of merged clusters starting from single isolated objects",
        B: "It recursively splits the dataset inside a Dendrogram without defining K",
        C: "It divides N objects into K disjoint partitions without any hierarchical structure",
        D: "It requires labeled target classes for every object before forming clusters"
      },
      answer: "C",
      hintAr: {
        questionExplain: "السؤال يختبر تعريف التجميع التقسيمي `Partitional Clustering` في `Slide 4`.",
        conceptClue: "الاسم نفسه `Partitional` يعني «تقسيمي» — يقسّم `N` كائناً إلى `K` مجموعات منفصلة `disjoint` بدون شجرة أو تسلسل هرمي.",
        watchOut: "الشجرة المتداخلة `nested tree` والـ `Dendrogram` تخصان التجميع الهرمي `Hierarchical Clustering` وليس التقسيمي."
      },
      whyEn: "Slide 4 defines Partitional Clustering as dividing N objects into K disjoint partitions without hierarchical structure.",
      explanationAr: {
        questionExplain: "السؤال يتناول التعريف الدقيق لأول نوع من أنواع التجميع في `Slide 4`.",
        summary: "التجميع التقسيمي `Partitional Clustering` يقسّم `N` كائناً إلى `K` أقسام منفصلة غير متداخلة `disjoint partitions` بدون أي بنية هرمية `without hierarchical structure`.",
        details: [
          "كلمة `disjoint` تعني أن كل كائن ينتمي إلى مجموعة واحدة فقط ولا يشترك بين مجموعتين.",
          "لا ينشئ هذا النوع شجرة متداخلة، بل قسماً مباشراً ومسطحاً من `K` مجموعات.",
          "يُصنَّف التجميع `Clustering` ضمن التعلم غير الموجّه `Unsupervised Learning` أي بدون تسميات `labels` مسبقة."
        ],
        whyOthersWrong: "• الاختيار (A): خاطئ لأنه يصف التجميع الهرمي التصاعدي `Agglomerative`.\n• الاختيار (B): خاطئ لأن `Dendrogram` والتقسيم التنازلي يخصان التجميع الهرمي `Hierarchical`.\n• الاختيار (D): خاطئ لأن التجميع لا يتطلب تسميات مسبقة للبيانات."
      }
    },
    {
      num: 3,
      type: "mcq",
      questionEn: "What mathematical Optimization Objective does Partitional Clustering typically seek to achieve (Slides 4–5)?",
      options: {
        A: "Minimizing the Within-Cluster Sum of Squares (WCSS) — the sum of squared distances from the mean within each cluster",
        B: "Maximizing the distance between each object and its own cluster mean",
        C: "Maximizing the number of empty clusters to equal the total number of objects N",
        D: "Minimizing the height of a Dendrogram regardless of point positions"
      },
      answer: "A",
      hintAr: {
        questionExplain: "السؤال يسأل عن دالة الهدف الرياضية `Optimization Objective` المعتادة في التجميع التقسيمي (`Slides 4–5`).",
        conceptClue: "الهدف هو أن تكون نقاط كل مجموعة قريبة ومتماسكة حول مركزها (`mean`) — أي تقليل مجموع مربعات المسافات داخل كل مجموعة (`WCSS`).",
        watchOut: "لا تعكس الاتجاه فتختار `Maximizing` للمسافة داخل المجموعة؛ نحن نريد **تصغير** `minimizing` التشتت الداخلي."
      },
      whyEn: "Slide 4 states the typical objective is minimizing Within-Cluster Sum of Squares (WCSS); Slide 5 elaborates this as minimizing the sum of squared distance from the mean within each cluster.",
      explanationAr: {
        questionExplain: "السؤال يختبر المعيار الرياضي الذي يقيّم جودة المجموعات في `Partitional Clustering`.",
        summary: "الهدف الرياضي المعتاد في التجميع التقسيمي هو **تقليل** مجموع مربعات المسافات داخل كل مجموعة `Within-Cluster Sum of Squares (WCSS)`، أي تقليل مجموع مربعات المسافات بين كل نقطة ومتوسط مجموعتها `mean`.",
        details: [
          "في `Slide 4`: `Optimizes a mathematical criterion, typically minimizing Within-Cluster Sum of Squares (WCSS)`.",
          "في `Slide 5`: يوضح النص الأحمر أنه يتم `minimization of the sum of squared distance from the mean within each cluster`.",
          "كلما كانت قيمة `WCSS` أصغر، كانت النقاط داخل كل `cluster` أقرب لبعضها وأكثر تماسكاً حول المركز `+`."
        ],
        whyOthersWrong: "• الاختيار (B): خاطئ لأن تعظيم المسافة عن مركز المجموعة يجعل المجموعات مشتتة وسيئة.\n• الاختيار (C): خاطئ لأننا نريد تقسيمات فعلية ذات معنى وليس مجموعات فارغة.\n• الاختيار (D): خاطئ لأن `Dendrogram` يخص التجميع الهرمي وليس `Partitional Clustering`."
      }
    },
    {
      num: 4,
      type: "mcq",
      questionEn: "In the Slide 5 Partitional Clustering diagrams, how do the clusters change when moving from 'Clustering with k=2' (top) to 'Clustering with k=3' (bottom)?",
      options: {
        A: "Cluster A (triangles) splits into two clusters while all squares stay merged in Cluster B",
        B: "All triangles and squares merge into a single cluster labeled A",
        C: "The squares are discarded as outliers so only triangles remain in A, B, and C",
        D: "Cluster A keeps the triangles, while the squares split into Cluster B (left group) and Cluster C (right group)"
      },
      answer: "D",
      hintAr: {
        questionExplain: "السؤال يختبر قراءتك الدقيقة للرسمين التوضيحيين في `Slide 5` (`k=2` في الأعلى و `k=3` في الأسفل).",
        conceptClue: "انظر للفرق بين الشكلين: المثلثات في الأعلى بقيت في `Cluster A` في الرسمين، بينما انقسمت المربعات في الأسفل إلى مجموعتين منفصلتين.",
        watchOut: "تأكد أيهما انقسم: **المربعات** (`left group` و `right group`) هي التي تحولت إلى `B` و `C`، وليست المثلثات."
      },
      whyEn: "Slide 5: Top (k=2) has Cluster A (triangles) and Cluster B (squares). Bottom (k=3) keeps Cluster A (triangles) and splits squares into Cluster B (left group) and Cluster C (right group).",
      explanationAr: {
        questionExplain: "السؤال يركز على تتبّع التغير في تشكيل المجموعات عند زيادة قيمة `k` من `2` إلى `3` في `Slide 5`.",
        summary: "عند `k=2` توجد مجموعتان: `Cluster A` تضم المثلثات و `Cluster B` تضم كل المربعات، أما عند `k=3` فتبقى المثلثات في `Cluster A` وتنقسم المربعات إلى مجموعتين: `Cluster B` (المجموعة اليسرى) و `Cluster C` (المجموعة اليمنى).",
        details: [
          "في الرسم العلوي (`Clustering with k=2`): `Cluster A` (مثلثات حول علامة `+`) و `Cluster B` (مربعات حول علامة `+`).",
          "في الرسم السفلي (`Clustering with k=3`): `Cluster A` (مثلثات)، `Cluster B` (المجموعة اليسرى من المربعات)، و `Cluster C` (المجموعة اليمنى من المربعات).",
          "كل مجموعة لها علامة `+` تمثّل مركزها `centroid / mean`، وفصل المربعات إلى مجموعتين يقلّل `WCSS` بشكل ملحوظ."
        ],
        whyOthersWrong: "• الاختيار (A): خاطئ لأنه عكس المثلثات بالمربعات؛ المثلثات بقيت مجموعة واحدة `A`.\n• الاختيار (B): خاطئ لأن `k=3` يزيد عدد المجموعات إلى 3 ولا يدمجها في مجموعة واحدة.\n• الاختيار (C): خاطئ لأن المربعات لم تُحذف بل قُسّمت إلى `B` و `C`."
      }
    },
    {
      num: 5,
      type: "mcq",
      questionEn: "In the Partitional Clustering slide (Slide 5), notice the slight wording quirk on the bullet line. What does standard clustering notation (matching Slide 4) mean by the two parameters in 'dividing objects into partitions'?",
      options: {
        A: "N denotes the total number of objects in the database, and K denotes the number of disjoint partitions (clusters)",
        B: "N denotes the number of labels per sample, and K denotes the height of the Dendrogram",
        C: "K must always equal N so every cluster contains exactly one single object",
        D: "Both N and K must always be fixed to 2 for every dataset"
      },
      answer: "A",
      hintAr: {
        questionExplain: "السؤال ينبّهك لصياغة مهمة بين `Slide 4` و `Slide 5` بخصوص رمزَي عدد الكائنات وعدد المجموعات.",
        conceptClue: "في `Slide 4` الصياغة الأدق: نقسّم `N` كائناً إلى `K` أقسام منفصلة؛ وفي `Slide 5` كُتبت `k objects` سهواً قبل `k partitions`، بينما المقصود في الرسم فعلياً `k=2` ثم `k=3` مجموعات.",
        watchOut: "تذكّر القاعدة الصحيحة: `N` هو عدد العناصر الكلي في البيانات، و `K` هو عدد التجمعات المطلوبة."
      },
      whyEn: "Slide 4 uses standard notation: N objects divided into K disjoint partitions. Slide 5's diagram confirms k=2 and k=3 represent the number of clusters (while the bullet text loosely wrote 'k objects').",
      explanationAr: {
        questionExplain: "السؤال يحميك من الالتباس اللفظي بين الشريحتين `4` و `5` في الامتحان.",
        summary: "الترميز القياسي الصحيح (كما في `Slide 4`) هو أن `N` يمثّل إجمالي عدد الكائنات `objects` في قاعدة البيانات، بينما `K` يمثّل عدد الأقسام أو التجمعات `clusters` المطلوبة.",
        details: [
          "في `Slide 4`: `Divides N objects into K disjoint partitions` — هذا هو التعبير الرياضي القياسي الدقيق.",
          "في `Slide 5`: ورد في النص عبارة `database of k objects, constructs k partitions` كتقريب/سهو نصي، لكن الرسم تحتها يوضّح بوضوح أن `k=2` تعني مجموعتين (`A, B`) و `k=3` تعني ثلاث مجموعات (`A, B, C`) وليست `2` أو `3` نقاط فقط.",
          "التمييز بين `N` و `K` أساسي لتجنب الأخطاء في أسئلة `WCSS` وحسابات `K-means`."
        ],
        whyOthersWrong: "• الاختيار (B): خاطئ لأن التجميع لا يعتمد على `labels`، و `K` ليس ارتفاع الـ `Dendrogram`.\n• الاختيار (C): خاطئ لأنه لو كان `K = N` لما حدث تجميع أصلاً (كل عنصر سيكون وحده).\n• الاختيار (D): خاطئ لأن `k` يتغير حسب البيانات كما يظهر في `k=2` و `k=3`."
      }
    },
    {
      num: 6,
      type: "mcq",
      questionEn: "Which statement ACCURATELY defines 'Hierarchical Clustering' and its visualization diagram (Slide 6)?",
      options: {
        A: "It forces data into flat non-overlapping partitions without any tree structure, visualized by a confusion matrix",
        B: "It constructs a nested tree hierarchy of cluster groupings, visualized using a Dendrogram",
        C: "It classifies labeled samples into predefined digits 0–9 using a scatter plot",
        D: "It only works with k=2 and never tracks cluster merge or split history"
      },
      answer: "B",
      hintAr: {
        questionExplain: "السؤال يسأل عن تعريف التجميع الهرمي `Hierarchical Clustering` وأداة تمثيله البصري في `Slide 6`.",
        conceptClue: "كلمة `Hierarchical` تعني «شجري / هرمي متداخل» `nested tree`، وأداة الرسم الخاصة به تبدأ بحرف `D`.",
        watchOut: "لا تخلط بين `Dendrogram` (رسم شجرة الدمج/الفصل في التجميع الهرمي) وبين `Confusion Matrix` (مصفوفة تقييم التصنيف)."
      },
      whyEn: "Slide 6: Hierarchical Clustering constructs a nested tree hierarchy of cluster groupings, and uses a Dendrogram representation to map cluster merge/split hierarchies.",
      explanationAr: {
        questionExplain: "السؤال يختبر الفهم المباشر لتعريف التجميع الهرمي والرسم البياني المميز له في `Slide 6`.",
        summary: "التجميع الهرمي `Hierarchical Clustering` يبني بنية شجرية متداخلة `nested tree hierarchy` من التجمعات، وتُعرض عمليات الدمج أو التقسيم عبر رسم شجري يُسمّى `Dendrogram`.",
        details: [
          "في `Slide 6`: `Constructs a nested tree hierarchy of cluster groupings`.",
          "الـ `Dendrogram` يعرض تاريخ الدمج من أسفل لأعلى (`Agglomerative`) أو التقسيم من أعلى لأسفل (`Divisive`).",
          "تظهر في الرسم أربعة كائنات هي `x, y, z, w` متصلة بخطوط متدرجة الارتفاع توضح ترتيب الاندماج."
        ],
        whyOthersWrong: "• الاختيار (A): خاطئ لأنه يصف التجميع التقسيمي المسطح و `confusion matrix` لا تمثل التجميع الهرمي.\n• الاختيار (C): خاطئ لأن تصنيف الأرقام المصنّفة `0–9` تعلم موجّه وليس تجميعاً هرمياً.\n• الاختيار (D): خاطئ لأن الميزة الأساسية للهرمي هي تسجيل تاريخ الدمج والتقسيم بالكامل."
      }
    },
    {
      num: 7,
      type: "mcq",
      questionEn: "How do 'Agglomerative' and 'Divisive' hierarchical clustering differ according to Slide 6?",
      options: {
        A: "Agglomerative (Top-Down) splits all objects apart; Divisive (Bottom-Up) merges isolated objects",
        B: "Both start with every object in one single cluster and never split clusters",
        C: "Agglomerative (Bottom-Up) starts with each object isolated and iteratively merges closest pairs; Divisive (Top-Down) starts with all objects in one cluster and iteratively splits into smaller disjoint groups",
        D: "Agglomerative is supervised using true labels, whereas Divisive is unsupervised"
      },
      answer: "C",
      hintAr: {
        questionExplain: "السؤال يقارن بين الاتجاهين الرئيسيين في التجميع الهرمي: `Agglomerative` و `Divisive` (`Slide 6`).",
        conceptClue: "اربط الأسهم في `Slide 6`: السهم الأيمن المتجه **لأعلى** `Agglomerative` يبدأ بأشياء منفردة ويدمج `merges`، بينما السهم الأيسر المتجه **لأسفل** `Divisive` يبدأ بالكل معاً ويقسّم `splits`.",
        watchOut: "أشهر فخ في الامتحان هو عكس `Bottom-Up` و `Top-Down` بين الطريقتين!"
      },
      whyEn: "Slide 6: Agglomerative (Bottom-Up) starts with each object in its own isolated cluster and iteratively merges closest pairs based on distance metrics; Divisive (Top-Down) starts with all objects in a single cluster and iteratively splits into smaller disjoint groups.",
      explanationAr: {
        questionExplain: "السؤال يختبر التفريق الدقيق بين طريقتَي البناء في التجميع الهرمي `Slide 6`.",
        summary: "الطريقة التجميعية `Agglomerative` تعمل من أسفل لأعلى `Bottom-Up` فتبدأ بكل كائن وحده وتدمج أقرب زوجين تكرارياً، بينما الطريقة التقسيمية `Divisive` تعمل من أعلى لأسفل `Top-Down` فتبدأ بكل الكائنات في مجموعة واحدة وتقسمها تكرارياً.",
        details: [
          "`Agglomerative (Bottom-Up)`: يعتمد الدمج على مقاييس المسافة `distance metrics` بين أقرب زوج من التجمعات.",
          "`Divisive (Top-Down)`: يبدأ بمجموعة شاملة واحدة ثم يقسّمها تدريجياً إلى مجموعات أصغر منفصلة `smaller disjoint groups`.",
          "في رسم الـ `Dendrogram` في `Slide 6`: السهم الأيسر المتقطع متجه لأسفل مع كلمة `Divisive`، والسهم الأيمن المتقطع متجه لأعلى مع كلمة `Agglomerative`."
        ],
        whyOthersWrong: "• الاختيار (A): خاطئ لأنه عكس تماماً اتجاهي `Top-Down` و `Bottom-Up` وعمليتي الدمج والتقسيم.\n• الاختيار (B): خاطئ لأن `Agglomerative` لا يبدأ بمجموعة واحدة، و `Divisive` يقوم بالتقسيم.\n• الاختيار (D): خاطئ لأن كلا الأسلوبين غير موجّه `unsupervised`."
      }
    },
    {
      num: 8,
      type: "mcq",
      questionEn: "In the Dendrogram diagram on Slide 6 containing objects x, y, z, and w, what is the EXACT Bottom-Up (Agglomerative) merge sequence?",
      options: {
        A: "First merge x and y into {x, y}; next merge {x, y} with z into {x, y, z}; finally merge {x, y, z} with w into {x, y, z, w}",
        B: "First merge z and w; next merge x and w; finally merge y",
        C: "First merge x and w; next merge y and z; finally merge both pairs together",
        D: "All four objects x, y, z, and w merge simultaneously at the exact same height"
      },
      answer: "A",
      hintAr: {
        questionExplain: "السؤال يطلب قراءة ترتيب الدمج التصاعدي من رسم الـ `Dendrogram` في `Slide 6`.",
        conceptClue: "ابدأ من أسفل الشجرة عند `Objects: x  y  z  w` واصعد خطوة بخطوة: أي حرفين يرتبطان بأقصر جسر أفقي في الأسفل أولاً؟",
        watchOut: "القوس الأقرب للقاعدة هو الدمج **الأول**، ثم الذي يعلوه هو الثاني، وأعلى قوس هو الدمج الأخير."
      },
      whyEn: "Reading the Slide 6 Dendrogram bottom-up: x and y join first at the lowest bar, then that cluster joins z, and finally joins w at the highest bar.",
      explanationAr: {
        questionExplain: "السؤال يختبر قدرتك العملية على قراءة أي `Dendrogram` في الامتحان من الأسفل للأعلى.",
        summary: "الترتيب التصاعدي الدقيق في `Slide 6` هو: دمج `x` مع `y` أولاً في `{x, y}`، ثم دمج `{x, y}` مع `z` في `{x, y, z}`، وأخيراً دمج `{x, y, z}` مع `w` في المجموعة الكاملة `{x, y, z, w}`.",
        details: [
          "المستوى الأول (الأدنى): التجمع `{x, y}` يظهر كأقرب زوجين لأن خط وصلهما هو الأوطأ.",
          "المستوى الثاني (الأوسط): ينضم الكائن `z` إلى التجمع `{x, y}` لتكوين `{x, y, z}`.",
          "المستوى الثالث (الأعلى): ينضم الكائن `w` أخيراً إلى `{x, y, z}` لتكوين الجذر `{x, y, z, w}`."
        ],
        whyOthersWrong: "• الاختيار (B): خاطئ لأن `z` و `w` غير متصلين معاً كزوج أولي في الرسم.\n• الاختيار (C): خاطئ لأن الرسم يظهر شجرة متتابعة `((x, y), z), w` وليس زوجين منفصلين متوازيين.\n• الاختيار (D): خاطئ لأن خطوط الربط ذات ارتفاعات مختلفة ومتدرجة بوضوح."
      }
    },
    {
      num: 9,
      type: "mcq",
      questionEn: "In the General Pattern Recognition Process block diagram (Slide 7), which blocks are enclosed inside the top dashed red box labeled 'Analysis/Description'?",
      options: {
        A: "Signal conditioning, Preprocessing, and Classifier",
        B: "Model of features, Features database, and Classifier",
        C: "Preprocessing, Feature extraction, and Features selection",
        D: "Signal conditioning, Interpretation, and Features database"
      },
      answer: "C",
      hintAr: {
        questionExplain: "السؤال يختبر قراءتك لمحتويات المستطيل الأحمر المتقطع العلوي `Analysis/Description` في مخطط `Slide 7`.",
        conceptClue: "تتبّع المستطيل العلوي من اليسار لليمين: يبدأ بعد `Signal conditioning` (`d*(k)`) وينتهي عند خروج المتجه المختار `x(k)`.",
        watchOut: "انتبه! صندوق `Signal conditioning` موجود **خارج** المستطيل الأحمر العلوي، وصندوق `Classifier` موجود في المستطيل السفلي."
      },
      whyEn: "In Slide 7's diagram, the top dashed red box labeled 'Analysis/Description' encloses exactly three blocks: Preprocessing, Feature extraction, and Features selection.",
      explanationAr: {
        questionExplain: "السؤال يدقق في حدود المراحل الثلاث الكبرى داخل المخطط الكتلي في `Slide 7`.",
        summary: "المربع الأحمر المتقطع العلوي المسمّى `Analysis/Description` يضم ثلاث مراحل بالضبط: `Preprocessing` ثم `Feature extraction` ثم `Features selection`.",
        details: [
          "`Signal conditioning` يقع **خارج** مربع `Analysis/Description` (يسبقه مباشرة ويسلّمه الإشارة `d*(k)`).",
          "داخل `Analysis/Description`: `d*(k) → Preprocessing → m(k) → Feature extraction → X(k) → Features selection → x(k)`.",
          "المربعان المتقطعان الآخران في الأسفل هما `learning` و `Classification/Recognition`."
        ],
        whyOthersWrong: "• الاختيار (A): خاطئ لأن `Signal conditioning` و `Classifier` كلاهما خارج مربع `Analysis/Description`.\n• الاختيار (B): خاطئ لأن هذه الكتل تقع في الجزء السفلي (`learning` و `Classification/Recognition`).\n• الاختيار (D): خاطئ لأن `Interpretation` خارج كل المربعات المتقطعة و `Features database` داخل `learning`."
      }
    },
    {
      num: 10,
      type: "mcq",
      questionEn: "In the same block diagram (Slide 7), what is the exact role of the 'learning' box, the dashed arrow 'update', and the arrow 'parameters'?",
      options: {
        A: "The dashed 'update' arrow goes from x(k) into Features database; inside 'learning', Model of features learns from Features database and sends 'parameters' into Classifier inside Classification/Recognition",
        B: "The 'parameters' arrow feeds the raw signal d(t) directly back into Signal conditioning",
        C: "Features database is located inside the Analysis/Description box and connects directly to Interpretation",
        D: "The dashed 'update' arrow goes from Classifier back to Preprocessing to erase extracted features"
      },
      answer: "A",
      hintAr: {
        questionExplain: "السؤال يفحص الأسهم والروابط بين المربعين السفليين `learning` و `Classification/Recognition` في مخطط `Slide 7`.",
        conceptClue: "اتبع السهم المتقطع `update` القادم من الخط العمودي لـ `x(k)` — إلى أي صندوق يتجه؟ واتبع السهم `parameters` الخارج من `Model of features` — أين يدخل؟",
        watchOut: "انتبه أن `Model of features` يشترك فيه مربعا `learning` و `Classification/Recognition`، بينما `Features database` داخل `learning` فقط."
      },
      whyEn: "Slide 7 shows x(k) sending a dashed 'update' arrow left to 'Features database'; 'learning' links Features database to 'Model of features'; and 'Model of features' passes 'parameters' right to 'Classifier' (both enclosed in 'Classification/Recognition').",
      explanationAr: {
        questionExplain: "السؤال يختبر فهمك لتدفق البيانات والتحديث والتدريب داخل المخطط الرسمي في `Slide 7`.",
        summary: "المتجه المختار `x(k)` يرسل سهماً متقطعاً `update` لتحديث `Features database`، ثم داخل نطاق `learning` يتعلّم `Model of features` الأنماط من قاعدة الخصائص ويمرّر المعاملات `parameters` إلى `Classifier` داخل نطاق `Classification/Recognition`.",
        details: [
          "السهم المتقطع `update`: يتجه يساراً من مسار `x(k)` نحو `Features database`.",
          "مربع `learning` يضم: `Features database` و `Model of features` مع السهم الواصل بينهما.",
          "مربع `Classification/Recognition` يضم: `Model of features` ← سهم `parameters` ← `Classifier`، بينما يخرج `Interpretation` من أسفل `Classifier` خارج المربع."
        ],
        whyOthersWrong: "• الاختيار (B): خاطئ لأن `parameters` تخرج من `Model of features` إلى `Classifier` وليس إلى `Signal conditioning`.\n• الاختيار (C): خاطئ لأن `Features database` داخل مربع `learning` وليست في `Analysis/Description`.\n• الاختيار (D): خاطئ لأن سهم `update` يخرج من `x(k)` نحو `Features database` لتحديثها وليس لمسح الخصائص."
      }
    },
    {
      num: 11,
      type: "mcq",
      questionEn: "In Stage 1 — Signal Conditioning (Slide 8), what are the Input symbol, the three given examples of raw signals, and the Output symbol?",
      options: {
        A: "Input m(k) (feature vectors only); Output X(k)",
        B: "Input x(k) (selected features only); Output Cat",
        C: "Input d*(k) (conditioned signal only); Output m(k)",
        D: "Input raw signal d(t) (an image, an audio recording, or an IoT sensor signal); Output conditioned signal d*(k)"
      },
      answer: "D",
      hintAr: {
        questionExplain: "السؤال يسأل عن رموز المدخل والمخرج وأمثلة الإشارات الخام في المرحلة الأولى `Signal Conditioning` (`Slide 8`).",
        conceptClue: "الإشارة الخام المستمرة تُرمز بـ `d(t)`، وبعد تكييفها وتحويلها لمجال `k` تخرج بعلامة النجمة `d*(k)`.",
        watchOut: "لا تخلط بين `d(t)` (الخام) و `d*(k)` (المكيَّفة الخارجة من المرحلة 1 والداخلة للمرحلة 2)."
      },
      whyEn: "Slide 8: Signal Conditioning takes raw signal d(t) — such as an image, an audio recording, or a sensor signal (IoT) — and outputs the conditioned signal d*(k).",
      explanationAr: {
        questionExplain: "السؤال يختبر تفاصيل المرحلة الأولى في `General Pattern Recognition Process` (`Slide 8`).",
        summary: "مرحلة `Signal Conditioning` تستقبل الإشارة الخام `d(t)` (صورة، أو تسجيل صوتي، أو إشارة مستشعر `IoT`) وتُخرج الإشارة المكيّفة `d*(k)`.",
        details: [
          "الأمثلة الثلاثة المذكورة حرفياً في `Slide 8`: `An image`، `An audio recording`، و `A sensor signal (IoT)`.",
          "المدخل `d(t)` يعتمد على الزمن/الإشارة الخام المستمرة `t`، بينما المخرج `d*(k)` مُفهرس بـ `k`.",
          "بعد هذه المرحلة مباشرة تنتقل `d*(k)` إلى المرحلة الثانية `Preprocessing`."
        ],
        whyOthersWrong: "• الاختيار (A): خاطئ لأن `m(k)` و `X(k)` هما مدخل ومخرج `Feature Extraction`.\n• الاختيار (B): خاطئ لأن `x(k)` و `Cat` هما مدخل ومخرج `Classification`.\n• الاختيار (C): خاطئ لأن `d*(k)` إلى `m(k)` هما مدخل ومخرج `Preprocessing`."
      }
    },
    {
      num: 12,
      type: "mcq",
      questionEn: "What is the stated PURPOSE of Stage 1 — Signal Conditioning according to Slide 8?",
      options: {
        A: "To select the best 20 features out of 100 extracted features",
        B: "To improve signal quality by removing noise, filtering, or adjusting the signal",
        C: "To store labeled feature vectors permanently in the Features Database",
        D: "To present the final recognized class in a human-readable sentence"
      },
      answer: "B",
      hintAr: {
        questionExplain: "السؤال يسأل عن الغرض الأساسي من مرحلة تكييف الإشارة `Signal Conditioning` كما ورد في `Slide 8`.",
        conceptClue: "فكّر في معنى كلمة `Conditioning` (تحسين/تكييف): إزالة الضوضاء، الترشح `filtering`، وضبط الإشارة.",
        watchOut: "انتقاء 20 من 100 خاصية هو غرض `Feature Selection` (المرحلة 4)، وتخزين المتجهات هو دور `Features Database` (المرحلة 5)."
      },
      whyEn: "Slide 8 explicitly states: 'Purpose: Improve signal quality by removing noise, filtering, or adjusting the signal.'",
      explanationAr: {
        questionExplain: "السؤال يتحقق من حفظك الدقيق لوظيفة المرحلة الأولى في `Slide 8`.",
        summary: "الهدف من `Signal Conditioning` هو تحسين جودة الإشارة `improve signal quality` عن طريق إزالة الضوضاء `removing noise`، والترشيح `filtering`، أو ضبط الإشارة `adjusting the signal`.",
        details: [
          "هذه المرحلة تمهّد الطريق قبل الدخول لمربع `Analysis/Description` حتى لا تؤثر التشوهات الخام على المراحل التالية.",
          "الإشارة الناتجة عنها هي `d*(k)` التي تمثّل إشارة محسّنة وجاهزة للمعالجة المسبقة `Preprocessing`.",
          "لاحظ أن كل من `Signal Conditioning` و `Preprocessing` تتعامل مع تقليل الضوضاء ولكن `Signal Conditioning` تهتم بالضبط/الترشيح الأولي للإشارة الخام."
        ],
        whyOthersWrong: "• الاختيار (A): خاطئ لأنه وصف مرحلة `Feature Selection` في `Slide 11`.\n• الاختيار (C): خاطئ لأنه وصف `Features Database` في `Slide 12`.\n• الاختيار (D): خاطئ لأنه وصف مرحلة `Interpretation` في `Slide 14`."
      }
    },
    {
      num: 13,
      type: "mcq",
      questionEn: "In Stage 2 — Preprocessing (Slide 9), which triplet lists the exact examples mentioned, and what is the output signal symbol?",
      options: {
        A: "Edge patterns, texture, shape — output X(k)",
        B: "Spell-checking, thresholding, decision routing — output d*(k)",
        C: "Image resizing and normalization, noise reduction, signal segmentation — output m(k)",
        D: "Hierarchical merging, Dendrogram building, WCSS minimization — output x(k)"
      },
      answer: "C",
      hintAr: {
        questionExplain: "السؤال يختبر الأمثلة الثلاثة ورمز المخرج لمرحلة المعالجة المسبقة `Preprocessing` في `Slide 9`.",
        conceptClue: "المدخل هنا `d*(k)`، والغرض هو تجهيز الإشارة لاستخراج الخصائص، والمخرج يُرمز بحرف صغير `m(k)`.",
        watchOut: "الحواف والنسيج والشكل (`Edge patterns, texture, shape`) تخص `Feature Extraction` (`Slide 10`) وليس `Preprocessing` (`Slide 9`)."
      },
      whyEn: "Slide 9: Preprocessing takes d*(k), lists (1) Image resizing and normalization, (2) Noise reduction, and (3) Signal segmentation, and outputs preprocessed signal m(k).",
      explanationAr: {
        questionExplain: "السؤال يراجع محتوى `Slide 9` بالكامل: المدخل، الأمثلة، والمخرج.",
        summary: "مرحلة `Preprocessing` تستقبل `d*(k)` وتطبّق عمليات مثل تغيير الحجم والتطبيع `image resizing and normalization` وتقليل الضوضاء `noise reduction` وتجزئة الإشارة `signal segmentation`، وتُخرج الإشارة المعالجة مسبقاً `m(k)`.",
        details: [
          "المدخل: `d*(k)` (قادم من `Signal Conditioning`).",
          "الهدف: تهيئة الإشارة لتكون جاهزة لاستخراج الخصائص `Prepares the signal for feature extraction`.",
          "المخرج: `m(k)` (يُمرَّر مباشرة لمرحلة `Feature Extraction`)."
        ],
        whyOthersWrong: "• الاختيار (A): خاطئ لأن هذه خصائص مستخرجة في المرحلة 3 (`Feature Extraction`) ومخرجها `X(k)`.\n• الاختيار (B): خاطئ لأن `spell-checking` يخص ما بعد التصنيف و `d*(k)` هو المدخل وليس المخرج.\n• الاختيار (D): خاطئ لأن هذه مفاهيم تجميع `Clustering` لا علاقة لها بـ `Preprocessing`."
      }
    },
    {
      num: 14,
      type: "mcq",
      questionEn: "What transformation happens in Stage 3 — Feature Extraction (Slide 10), and what is its exact output symbol?",
      options: {
        A: "It converts m(k) into meaningful numerical characteristics called features, outputting the feature vector X(k)",
        B: "It reduces 100 features down to 20 features, outputting d(t)",
        C: "It trains the classifier parameters using labeled data, outputting m(k)",
        D: "It maps a predicted class index to a readable English sentence, outputting x(k)"
      },
      answer: "A",
      hintAr: {
        questionExplain: "السؤال يختبر تعريف المرحلة الثالثة `Feature Extraction` ورمز متجه الخصائص الناتج عنها (`Slide 10`).",
        conceptClue: "الانتقال هنا من إشارة معالَجة `m(k)` إلى أرقام معبّرة `numerical characteristics` تُجمع في متجه بحرف كبير `X(k)`.",
        watchOut: "فرّق بدقة بين `X(k)` (حرف كبير = كل الخصائص المستخرجة) و `x(k)` (حرف صغير = الخصائص المختارة فقط في المرحلة 4)."
      },
      whyEn: "Slide 10: Input m(k) → converts data into meaningful numerical characteristics called features → Output: Feature vector X(k).",
      explanationAr: {
        questionExplain: "السؤال يرسّخ وظيفة استخراج الخصائص `Feature Extraction` وترميزها الدقيق في `Slide 10`.",
        summary: "مرحلة `Feature Extraction` تأخذ الإشارة المعالجة `m(k)` وتحوّلها إلى خصائص رقمية ذات معنى `meaningful numerical characteristics`، وتُخرج متجه الخصائص `X(k)` (بحرف `X` كبير).",
        details: [
          "هذه المرحلة تمثّل الجسر الفاصل بين «الإشارة» (`m(k)`) وبين «الأرقام المعبّرة» (`X(k)`).",
          "في `Slide 10` يوضّح الجدول أمثلة الخصائص المستخرجة من الصور.",
          "يتدفق `X(k)` بعد ذلك إلى مرحلة `Feature Selection` لاختيار الأكثر أهمية منها."
        ],
        whyOthersWrong: "• الاختيار (B): خاطئ لأن تقليل `100` إلى `20` خاصية هو `Feature Selection` وليس `Feature Extraction`، كما أن `d(t)` هي الإشارة الخام.\n• الاختيار (C): خاطئ لأن تدريب المعاملات يحدث في مرحلة `Learning`.\n• الاختيار (D): خاطئ لأن عرض الجملة المفهومة هو مرحلة `Interpretation`."
      }
    },
    {
      num: 15,
      type: "mcq",
      questionEn: "In the image recognition table on Slide 10 (Feature Extraction), which extracted features are listed for BOTH 'Cat image' and 'Dog image'?",
      options: {
        A: "Audio pitch, MFCCs, and speaker accent",
        B: "DNA sequence, protein fold, and gene count",
        C: "Python version, NumPy version, and RAM usage",
        D: "Edge patterns, texture, shape"
      },
      answer: "D",
      hintAr: {
        questionExplain: "السؤال يسأل عن القيمة المذكورة حرفياً في جدول مثال الصور داخل `Slide 10`.",
        conceptClue: "كل من `Cat image` و `Dog image` في الجدول يشتركان في نفس الثلاث خصائص البصرية: الحواف، النسيج، والشكل.",
        watchOut: "المتغيرات الصوتية أو الجينية أو البرمجية لا تمت بصلة لمثال صور القطط والكلاب في `Slide 10`."
      },
      whyEn: "Slide 10 table explicitly shows: Cat image → Edge patterns, texture, shape; Dog image → Edge patterns, texture, shape.",
      explanationAr: {
        questionExplain: "السؤال يتأكد من عدم تفويت الجدول التوضيحي داخل `Slide 10`.",
        summary: "الجدول في `Slide 10` يذكر نفس الثلاث خصائص لكل من صورة القطة وصورة الكلب: أنماط الحواف `Edge patterns`، والنسيج `texture`، والشكل `shape`.",
        details: [
          "الصف الأول في الجدول: `Cat image` ← `Edge patterns, texture, shape`.",
          "الصف الثاني في الجدول: `Dog image` ← `Edge patterns, texture, shape`.",
          "الفكرة أن نفس نوع الخصائص الرقمية يُستخرج لكل صورة لكي يتمكن المصنف من المقارنة بينهما على أساس متماثل."
        ],
        whyOthersWrong: "• الاختيار (A): خاطئ لأن هذه خصائص إشارات صوتية وكلام.\n• الاختيار (B): خاطئ لأنها تخص المعلوماتية الحيوية `Bioinformatics`.\n• الاختيار (C): خاطئ لأنها تفاصيل فحص بيئة بايثون في `Slide 27`."
      }
    },
    {
      num: 16,
      type: "mcq",
      questionEn: "In Stage 4 — Feature Selection (Slide 11), using the slide's numerical example (100 extracted features → 20 selected features), what percentage of features is eliminated, and what is the output vector symbol?",
      options: {
        A: "20% eliminated; output X(k)",
        B: "80% eliminated; output x(k)",
        C: "50% eliminated; output m(k)",
        D: "100% eliminated; output d*(k)"
      },
      answer: "B",
      hintAr: {
        questionExplain: "السؤال يجمع بين حساب نسبة الحذف في مثال `Slide 11` وبين رمز المتجه الناتج عن `Feature Selection`.",
        conceptClue: "إذا كان لدينا `100` خاصية واخترنا `20` فقط، فكم خاصية تم الاستغناء عنها؟ وما الفرق بين رمز `X(k)` الكبير و `x(k)` الصغير؟",
        watchOut: "السؤال يسأل عن نسبة **الخصائص المحذوفة** `eliminated` (`100 − 20 = 80%`) وليس نسبة المحتفَظ بها (`20%`)."
      },
      whyEn: "Slide 11: Extracted features = 100, Selected features = 20 → 80 features removed = 80% reduction. Output is selected feature vector x(k) (lowercase x).",
      explanationAr: {
        questionExplain: "السؤال يختبر مثال `Slide 11` الرقمي ورمز المخرج المميز لهذه المرحلة.",
        summary: "الاحتفاظ بـ `20` خاصية من أصل `100` يعني حذف `80` خاصية بنسبة تقليص قدرها `80%` (ضغط `5×`)، ورمز متجه الخصائص المختارة هو `x(k)` بحرف `x` صغير.",
        details: [
          "المدخل إلى المرحلة 4 هو `X(k)` (`100` خاصية مستخرجة).",
          "عدد الخصائص المحذوفة = `100 − 20 = 80` خاصية، والنسبة = `(80 / 100) × 100% = 80%`.",
          "المخرج من المرحلة 4 هو `x(k)` (`20` خاصية مختارة فقط) الذي يتجه للمصنّف وكذلك لتحديث قاعدة الخصائص عبر سهم `update`."
        ],
        whyOthersWrong: "• الاختيار (A): خاطئ لأن `20%` هي نسبة الخصائص *المحتفَظ بها* وليس المحذوفة، و `X(k)` هو المدخل وليس المخرج.\n• الاختيار (C): خاطئ لأن الحساب ليس `50%`، و `m(k)` مخرج `Preprocessing`.\n• الاختيار (D): خاطئ لأن `100%` يعني حذف جميع الخصائص، و `d*(k)` مخرج `Signal Conditioning`."
      }
    },
    {
      num: 17,
      type: "mcq",
      questionEn: "Which option states ALL THREE purposes of Stage 4 — Feature Selection listed on Slide 11?",
      options: {
        A: "Increase noise, slow down training, and expand memory usage",
        B: "Replace Python with C++, generate raw signals, and delete all labels",
        C: "Reduce unnecessary information, improve efficiency, and potentially improve classification performance",
        D: "Convert images into audio, assign random classes, and hide the testing dataset"
      },
      answer: "C",
      hintAr: {
        questionExplain: "السؤال يسأل عن الأغراض الثلاثة المذكورة حرفياً لمرحلة اختيار الخصائص `Feature Selection` في `Slide 11`.",
        conceptClue: "اختيار أهم الخصائص يزيل المعلومات الزائدة، ويزيد الكفاءة والسرعة، وقد يحسّن أداء التصنيف.",
        watchOut: "لاحظ كلمة `potentially` (محتمل/قد يحسّن) في `Slide 11` لأن تقليص الخصائص يُحسّن الأداء غالباً لكنه ليس ضماناً مطلقاً في كل حالة."
      },
      whyEn: "Slide 11 states verbatim: 'Purpose: Reduce unnecessary information, improve efficiency, and potentially improve classification performance.'",
      explanationAr: {
        questionExplain: "السؤال يراجع صياغة الفائدة الثلاثية لمرحلة `Feature Selection` في `Slide 11`.",
        summary: "تهدف `Feature Selection` إلى ثلاثة أمور: تقليل المعلومات غير الضرورية `reduce unnecessary information`، وتحسين الكفاءة `improve efficiency`، وإمكانية تحسين أداء التصنيف `potentially improve classification performance`.",
        details: [
          "1) `Reduce unnecessary information`: التخلص من الخصائص المكررة أو المزعجة غير المرتبطة بالفئة.",
          "2) `Improve efficiency`: عدد أبعاد أصغر (`20` بدل `100`) يعني وقت حساب وذاكرة أقل.",
          "3) `Potentially improve classification performance`: تقليل الضوضاء والـ `overfitting` قد يرفع دقة المصنّف."
        ],
        whyOthersWrong: "• الاختيار (A): خاطئ تماماً لأنه يعكس فوائد اختيار الخصائص.\n• الاختيار (B): خاطئ لأنه لا علاقة له بتغيير اللغة أو حذف التسميات.\n• الاختيار (D): خاطئ لأن تحويل الصور لصوت والتصنيف العشوائي غير منطقيين."
      }
    },
    {
      num: 18,
      type: "mcq",
      questionEn: "In Stage 5 — Learning / Training Phase (Slide 12), what is stored in the 'Features Database'?",
      options: {
        A: "Feature vectors and their associated classes or labels",
        B: "Only raw unlabeled analog voltages from IoT sensors",
        C: "Only final English sentences produced by the Interpretation stage",
        D: "Only Python version numbers and Anaconda build timestamps"
      },
      answer: "A",
      hintAr: {
        questionExplain: "السؤال يسأل عن محتوى `Features Database` داخل مرحلة التعلم والتدريب (`Slide 12`).",
        conceptClue: "لكي يتعلّم النظام التمييز بين فئة وأخرى (مثل القطط والكلاب)، ماذا يجب أن تخزّن قاعدة بيانات الخصائص مع كل متجه خصائص؟",
        watchOut: "القاعدة لا تخزّن الإشارة الخام `d(t)`، بل متجهات الخصائص `feature vectors` مقترنة بـ `classes / labels`."
      },
      whyEn: "Slide 12 defines Features Database as storing 'feature vectors and their associated classes or labels.'",
      explanationAr: {
        questionExplain: "السؤال يتأكد من تمييزك بين المكونات الثلاثة داخل مرحلة التعلم في `Slide 12`.",
        summary: "تخزّن `Features Database` متجهات الخصائص `feature vectors` ومعها الفئات أو التسميات المرتبطة بكل متجه `associated classes or labels`.",
        details: [
          "`Features Database`: مخزن متجهات الخصائص + التسميات المعروفة.",
          "`Model of Features`: يتعلّم الأنماط التي تميّز بين الفئات المختلفة.",
          "`Parameters`: المعاملات المتعلَّمة التي تُمرَّر لاحقاً إلى `Classifier`."
        ],
        whyOthersWrong: "• الاختيار (B): خاطئ لأن الإشارة التناظرية الخام لم تُستخرج خصائصها بعد.\n• الاختيار (C): خاطئ لأن الجمل النهائية تخص مرحلة `Interpretation`.\n• الاختيار (D): خاطئ لأن هذه مخرجات `sys.version` في `Slide 27`."
      }
    },
    {
      num: 19,
      type: "mcq",
      questionEn: "Which option correctly describes 'Model of Features' and 'Parameters' in Stage 5 — Learning (Slide 12)?",
      options: {
        A: "Model of Features removes image noise; Parameters stores Kaggle download URLs",
        B: "Model of Features prints the Python version; Parameters creates the Lab_01 folder",
        C: "Model of Features stores unlabeled raw images; Parameters splits clusters in a Dendrogram",
        D: "Model of Features learns the patterns that distinguish different classes, and its learned Parameters are passed to the classifier"
      },
      answer: "D",
      hintAr: {
        questionExplain: "السؤال يختبر وظيفة `Model of Features` و `Parameters` في مرحلة التدريب (`Slide 12`).",
        conceptClue: "ارجع لمثال القطط والكلاب في `Slide 12` ومخطط `Slide 7`: نموذج الخصائص يتعلّم الفروق بين الفئات، ثم يرسل الناتج الرقمي (`parameters`) للمصنف.",
        watchOut: "المعاملات المتعلَّمة `parameters` هي الجسر المباشر الذي يربط مرحلة التدريب بمرحلة التصنيف."
      },
      whyEn: "Slide 12: 'Model of Features: Learns the patterns that distinguish different classes. Parameters: Learned model parameters are passed to the classifier.'",
      explanationAr: {
        questionExplain: "السؤال يربط بين المفهوم النظري في `Slide 12` والسهم المكتوب عليه `parameters` في `Slide 7`.",
        summary: "يقوم `Model of Features` بتعلّم الأنماط التي تفرّق بين الفئات المختلفة (مثل صور القطط والكلاب المصنَّفة)، ثم تُمرَّر المعاملات المتعلَّمة `Parameters` إلى `Classifier` لاستخدامها في التصنيف.",
        details: [
          "مثال `Slide 12`: `Train a model to distinguish cats from dogs using labeled images`.",
          "المعاملات `parameters` تخرج من `Model of Features` وتدخل إلى `Classifier`.",
          "بدون هذه المعاملات لا يستطيع `Classifier` اتخاذ قرار صحيح على العينات الجديدة."
        ],
        whyOthersWrong: "• الاختيار (A): خاطئ لأن إزالة الضوضاء من مهام `Signal Conditioning / Preprocessing`.\n• الاختيار (B): خاطئ لأنه يخلط المفاهيم بأوامر إعداد بايثون.\n• الاختيار (C): خاطئ لأن `Dendrogram` يخص التجميع الهرمي غير الموجّه."
      }
    },
    {
      num: 20,
      type: "mcq",
      questionEn: "During Stage 6 — Classification / Recognition (Slide 13), what TWO inputs does the trained classifier use to determine the class, and what example output is shown?",
      options: {
        A: "The raw signal d(t) and a random threshold; output: 'Noise'",
        B: "The selected features x(k) and the learned parameters; example output: 'Cat'",
        C: "Only the Testing Data labels; example output: '20 features'",
        D: "The unconditioned IoT voltage and a Kaggle link; example output: 'WCSS'"
      },
      answer: "B",
      hintAr: {
        questionExplain: "السؤال يختبر مدخلي المصنّف المدَّرب ومثال المخرج في المرحلة السادسة `Classification / Recognition` (`Slide 13`).",
        conceptClue: "انظر لصندوق `Classifier` في الرسم: يدخل إليه سهم عمودي من الأعلى (`x(k)`) وسهم أفقي من اليسار (`parameters`).",
        watchOut: "المخرج في `Slide 13` هو اسم الفئة (`Cat`)، وليس جملة كاملة مثل `Slide 14`."
      },
      whyEn: "Slide 13: 'The trained classifier receives the selected features x(k) and uses the learned parameters to determine the class.' Example: Input image → Extract features → Classifier; Output: Cat.",
      explanationAr: {
        questionExplain: "السؤال يطابق وصف المرحلة السادسة مع السهمين الداخلين للمصنّف في المخطط الكتلي.",
        summary: "المصنّف المدَّرب يستقبل الخصائص المختارة `x(k)` ويستخدم المعاملات المتعلَّمة `learned parameters` لتحديد الفئة، والمثال المذكور هو: `Input image → Extract features → Classifier` والناتج `Cat`.",
        details: [
          "المدخل الأول: متجه الخصائص المختارة `x(k)` القادم من `Feature Selection`.",
          "المدخل الثاني: `parameters` القادمة من `Model of features` بعد مرحلة التعلم.",
          "المخرج الخام للمصنّف في المثال: الفئة `Cat` (ثم تُعرض بشكل معنوي في المرحلة 7)."
        ],
        whyOthersWrong: "• الاختيار (A): خاطئ لأن المصنّف لا يستلم الإشارة الخام `d(t)` ولا يستخدم عتبة عشوائية.\n• الاختيار (C): خاطئ لأن المصنّف لا يرى تسميات بيانات الاختبار `Testing Data labels` أثناء التنبؤ.\n• الاختيار (D): خاطئ لأن جهد الـ `IoT` ورابط `Kaggle` و `WCSS` غير مرتبطة بمدخلات ومخرجات المصنّف."
      }
    },
    {
      num: 21,
      type: "mcq",
      questionEn: "What happens in Stage 7 — Interpretation (Slide 14)?",
      options: {
        A: "The final recognized result is presented in a meaningful form (e.g., 'The input image is classified as a cat.')",
        B: "The raw audio signal is filtered from background noise",
        C: "80% of the extracted features are discarded to save memory",
        D: "The dataset is randomly split into training and testing portions"
      },
      answer: "A",
      hintAr: {
        questionExplain: "السؤال يختبر دور المرحلة الأخيرة `Interpretation` في نظام التعرف على الأنماط (`Slide 14`).",
        conceptClue: "بعد أن يقرّر `Classifier` الفئة، نحتاج مرحلة أخيرة تعرض النتيجة النهائية بصورة مفهومة للمستخدم.",
        watchOut: "فرّق بين قرار التصنيف الداخلي (`Output: Cat` في `Slide 13`) وبين صياغة النتيجة النهائية المفهومة في `Slide 14`."
      },
      whyEn: "Slide 14: 'The final recognized result is presented in a meaningful form. Example: The input image is classified as a cat.'",
      explanationAr: {
        questionExplain: "السؤال يغطي المرحلة السابعة والأخيرة من خط أنابيب التعرف على الأنماط (`Slide 14`).",
        summary: "مرحلة التفسير `Interpretation` تقدّم النتيجة النهائية المتعرَّف عليها في صورة ذات معنى `meaningful form`، ومثالها: «تم تصنيف الصورة المدخلة كقطة».",
        details: [
          "المثال الحرفي في `Slide 14`: `The input image is classified as a cat.`",
          "تقع `Interpretation` في نهاية المخطط خارج مربع `Classification/Recognition`.",
          "هي الواجهة التي تترجم خرج المصنّف إلى قرار أو رسالة مفهومة للمستخدم أو النظام."
        ],
        whyOthersWrong: "• الاختيار (B): خاطئ لأنه يخص `Signal Conditioning` أو `Preprocessing`.\n• الاختيار (C): خاطئ لأنه يخص `Feature Selection`.\n• الاختيار (D): خاطئ لأنه يخص تقسيم البيانات `Train/Test split`."
      }
    },
    {
      num: 22,
      type: "mcq",
      questionEn: "Which sequence lists the EXACT 7-step Pattern Recognition Pipeline shown in the summary slide (Slide 15)?",
      options: {
        A: "Raw Signal → Feature Selection → Preprocessing → Signal Conditioning → Feature Extraction → Interpretation → Classifier",
        B: "Preprocessing → Raw Signal → Feature Extraction → Classifier → Feature Selection → Signal Conditioning → Interpretation",
        C: "Raw Signal → Signal Conditioning → Preprocessing → Feature Extraction → Feature Selection → Classifier (using trained model) → Interpretation / Recognized Class",
        D: "Interpretation → Classifier → Feature Selection → Feature Extraction → Preprocessing → Signal Conditioning → Raw Signal"
      },
      answer: "C",
      hintAr: {
        questionExplain: "السؤال يختبر حفظ الترتيب التسلسلي الصحيح للخطوات السبع في ملخص `Slide 15`.",
        conceptClue: "ابدأ بـ `Raw Signal`، ثم تكييف `Signal Conditioning`، ثم معالجة مسبقة `Preprocessing`، ثم استخراج `Feature Extraction` قبل اختيار `Feature Selection`، ثم المصنف، ثم التفسير.",
        watchOut: "فخ شائع جداً: وضع `Feature Selection` قبل `Feature Extraction` — منطقياً لا يمكن «اختيار» خصائص قبل «استخراجها» أولاً!"
      },
      whyEn: "Slide 15 lists the exact 7 steps: 1. Raw Signal, 2. Signal Conditioning, 3. Preprocessing, 4. Feature Extraction, 5. Feature Selection, 6. Classifier (using trained model), 7. Interpretation / Recognized Class.",
      explanationAr: {
        questionExplain: "السؤال يثبّت الترتيب الرسمي للمراحل السبع الوارد في `Slide 15`.",
        summary: "الترتيب الصحيح هو: `Raw Signal` ← `Signal Conditioning` ← `Preprocessing` ← `Feature Extraction` ← `Feature Selection` ← `Classifier` ← `Interpretation / Recognized Class`.",
        details: [
          "1) `Raw Signal` ثم 2) `Signal Conditioning` لتحسين الإشارة الخام.",
          "3) `Preprocessing` للتهيئة، ثم 4) `Feature Extraction` لتحويل الإشارة لخصائص، ثم 5) `Feature Selection` لاختيار الأهم.",
          "6) `Classifier (using trained model)` لإصدار الفئة، ثم 7) `Interpretation / Recognized Class` لعرض النتيجة بشكل مفهوم."
        ],
        whyOthersWrong: "• الاختيار (A): خاطئ لأنه يضع `Feature Selection` قبل `Feature Extraction` و `Preprocessing` ويضع `Interpretation` قبل `Classifier`.\n• الاختيار (B): خاطئ لأنه يبدأ بـ `Preprocessing` قبل `Raw Signal` و `Signal Conditioning`.\n• الاختيار (D): خاطئ لأنه يعكس الترتيب بالكامل من النهاية للبداية."
      }
    },
    {
      num: 23,
      type: "mcq",
      questionEn: "What is the 'Key difference' highlighted at the bottom of Slide 15 between Learning and Classification?",
      options: {
        A: "Learning uses unseen test images only; Classification memorizes labeled training data without testing",
        B: "Learning deletes the model parameters; Classification collects the raw signal",
        C: "Learning and Classification are two names for the exact same noise-filtering step",
        D: "Learning is where the model learns patterns from training data; Classification is where the trained model uses those patterns to recognize new input data"
      },
      answer: "D",
      hintAr: {
        questionExplain: "السؤال يقتبس مباشرة المقارنة الجوهرية في أسفل `Slide 15` بين `Learning` و `Classification`.",
        conceptClue: "فرّق بين مرحلة **اكتساب** الأنماط من بيانات التدريب (`training data`) ومرحلة **استخدام** الأنماط للتعرّف على بيانات جديدة (`new input data`).",
        watchOut: "التعلّم يتم على بيانات التدريب المعروفة، بينما التصنيف يتم على بيانات الإدخال الجديدة."
      },
      whyEn: "Slide 15 states verbatim: 'Learning: The model learns patterns from training data. Classification: The trained model uses those patterns to recognize new input data.'",
      explanationAr: {
        questionExplain: "السؤال يتأكد من تمييزك الدقيق بين مفهومي التعلم والتصنيف في الامتحانات النظرية.",
        summary: "في `Learning` يتعلّم النموذج الأنماط من بيانات التدريب `training data`، أما في `Classification` فيستخدم النموذج المدَّرب تلك الأنماط للتعرف على بيانات إدخال جديدة `new input data`.",
        details: [
          "`Learning` = مرحلة البناء والتدريب (`Training Phase` في `Slide 12`).",
          "`Classification` = مرحلة التطبيق والتنبؤ (`Recognition` في `Slide 13`).",
          "هذا الفرق يفسّر لماذا نقسّم البيانات إلى `Training Data` و `Testing Data` لاحقاً في `Slide 17`."
        ],
        whyOthersWrong: "• الاختيار (A): خاطئ لأنه عكس دور بيانات التدريب وبيانات الاختبار الجديدة.\n• الاختيار (B): خاطئ لأن التعلم ينتج المعاملات ولا يحذفها.\n• الاختيار (C): خاطئ لأنهما مرحلتان مختلفتان تماماً ولا تقومان بترشيح الضوضاء."
      }
    },
    {
      num: 24,
      type: "mcq",
      questionEn: "In the Vocabulary Primer 1 of 2 (Slide 16), how are a 'Sample' and a 'Feature' correctly defined and exemplified?",
      options: {
        A: "Sample: one single piece of data (e.g., one image of a handwritten digit); Feature: a measurable piece of info about a sample (e.g., the brightness of one pixel in the image)",
        B: "Sample: thousands of labeled images; Feature: the correct answer written on the image",
        C: "Sample: the Python interpreter; Feature: the Kaggle website URL",
        D: "Sample: a measurable brightness value; Feature: the entire dataset of 0–9 digits"
      },
      answer: "A",
      hintAr: {
        questionExplain: "السؤال يختبر أول مصطلحين في قاموس مفردات `Lab 01` (`Slide 16`): `Sample` و `Feature`.",
        conceptClue: "الصورة الواحدة لرقم مكتوب باليد هي `Sample`، وسطوع بكسل واحد داخل تلك الصورة هو `Feature`.",
        watchOut: "لا تخلط بين `Sample` (عنصر بيانات واحد) و `Dataset` (مجموعة عينات كثيرة)، ولا بين `Feature` (معلومة مقاسة) و `Label` (الإجابة الصحيحة)."
      },
      whyEn: "Slide 16: Sample = one single piece of data (e.g., one image of a handwritten digit). Feature = a measurable piece of info about a sample (e.g., the brightness of one pixel in the image).",
      explanationAr: {
        questionExplain: "السؤال يراجع التعريفات التأسيسية الأولى في `Vocabulary Primer · 1 of 2` (`Slide 16`).",
        summary: "العيّنة `Sample` هي قطعة بيانات واحدة (مثل صورة واحدة لرقم مكتوب باليد)، والخاصية `Feature` هي معلومة قابلة للقياس عن العيّنة (مثل سطوع بكسل واحد داخل الصورة).",
        details: [
          "مثال `Sample`: `One image of a handwritten digit`.",
          "مثال `Feature`: `The brightness of one pixel in the image`.",
          "في صورة `MNIST` مقاس `28 × 28`، تمثّل الصورة الواحدة `Sample` واحداً، بينما تمثّل سطوع كل بكسل من الـ `784` بكسلاً `Feature` مستقلاً."
        ],
        whyOthersWrong: "• الاختيار (B): خاطئ لأنه عرّف `Dataset` و `Label` بدلاً من `Sample` و `Feature`.\n• الاختيار (C): خاطئ لأنه لا علاقة له بتعريف العينة والخاصية.\n• الاختيار (D): خاطئ لأنه عكس معنيَي `Feature` و `Dataset`."
      }
    },
    {
      num: 25,
      type: "mcq",
      questionEn: "In the same Vocabulary Primer (Slide 16), which pair correctly defines 'Label / Class' and 'Dataset'?",
      options: {
        A: "Label / Class: the brightness of one pixel; Dataset: a math machine predicting labels",
        B: "Label / Class: adjusting the model; Dataset: samples hidden from the model",
        C: "Label / Class: the correct answer for a sample (e.g., the number '7' written on that image); Dataset: a collection of many samples with labels (e.g., thousands of digit images labeled 0–9)",
        D: "Label / Class: a single handwritten image; Dataset: a single number from 0 to 9"
      },
      answer: "C",
      hintAr: {
        questionExplain: "السؤال يختبر المصطلحين الثالث والرابع في `Slide 16`: `Label / Class` و `Dataset`.",
        conceptClue: "الرقم الحقيقي «7» المكتوب على الصورة هو الإجابة الصحيحة (`Label / Class`)، وآلاف الصور المصنّفة من `0` إلى `9` معاً هي `Dataset`.",
        watchOut: "تذكّر أن `Label / Class` ليس الصورة نفسها، بل **الجواب الصحيح** الخاص بتلك الصورة."
      },
      whyEn: "Slide 16: Label / Class = the correct answer for a sample (e.g., the number '7'). Dataset = a collection of many samples with labels (e.g., thousands of digit images labeled 0–9).",
      explanationAr: {
        questionExplain: "السؤال يكمّل تغطية بطاقات `Vocabulary Primer · 1 of 2` في `Slide 16`.",
        summary: "التسمية/الفئة `Label / Class` هي الإجابة الصحيحة للعيّنة (مثل الرقم `\"7\"`)، ومجموعة البيانات `Dataset` هي تجمّع لكثير من العيّنات مع تسمياتها (مثل آلاف صور الأرقام `0–9`).",
        details: [
          "بطاقة `Label / Class`: `The correct answer for a sample` — المثال: `The number \"7\" written on that image`.",
          "بطاقة `Dataset`: `A collection of many samples (with labels)` — المثال: `Thousands of digit images, labeled 0–9`.",
          "هذان المصطلحان هما الأساس لبناء بيانات التدريب والاختبار في `Slide 17`."
        ],
        whyOthersWrong: "• الاختيار (A): خاطئ لأنه يخلط `Feature` و `Model`.\n• الاختيار (B): خاطئ لأنه يخلط `Training` و `Testing Data`.\n• الاختيار (D): خاطئ لأنه عكس مفهومَي العينة والفئة."
      }
    },
    {
      num: 26,
      type: "mcq",
      questionEn: "In Vocabulary Primer 2 of 2 (Slide 17), how are 'Training Data' and 'Testing Data' distinguished, and what example percentages are given?",
      options: {
        A: "Training Data (20%) is hidden from the model for grading; Testing Data (80%) teaches the model",
        B: "Training Data (80%) consists of samples shown to the model so it can learn; Testing Data (the other 20%) consists of samples hidden from the model and used only to grade it",
        C: "Training Data (50%) and Testing Data (50%) must always be identical duplicate copies",
        D: "Training Data has no labels, whereas Testing Data is used to tune the model weights directly"
      },
      answer: "B",
      hintAr: {
        questionExplain: "السؤال يختبر الفرق والنسب المئوية بين `Training Data` و `Testing Data` في `Slide 17`.",
        conceptClue: "الأغلبية (`80%`) نعرضها للنموذج ليتعلّم، والنسبة المتبقية (`20%`) نخفيها عنه تماماً لكي نقيّمه بعدالة.",
        watchOut: "بيانات الاختبار `Testing Data` تُستخدم **للتقييم فقط** (`used only to grade it / checking`) ولا يتعلّم منها النموذج."
      },
      whyEn: "Slide 17: Training Data = samples we show the model so it can learn (Ex: 80% of our digit images). Testing Data = samples hidden from the model, used only to grade it (Ex: the other 20%, used only for checking).",
      explanationAr: {
        questionExplain: "السؤال يرسّخ مبدأ الفصل الصارم بين التدريب والاختبار والنسب المذكورة في `Slide 17`.",
        summary: "بيانات التدريب `Training Data` هي العينات التي نعرضها على النموذج ليتعلّم (مثل `80%`)، أما بيانات الاختبار `Testing Data` فهي العينات المخفية عن النموذج وتُستخدم فقط لتقييمه والتحقق من أدائه (مثل `20%`).",
        details: [
          "مثال `Training Data` في `Slide 17`: `80% of our digit images`.",
          "مثال `Testing Data` في `Slide 17`: `The other 20%, used only for checking`.",
          "إخفاء بيانات الاختبار يمنع الغش ويضمن قياس قدرة النموذج على التعميم لصور لم يرها من قبل."
        ],
        whyOthersWrong: "• الاختيار (A): خاطئ لأنه عكس النسب والأدوار بين التدريب والاختبار.\n• الاختيار (C): خاطئ لأن تطابق المجموعتين يجعل الاختبار غير صادق (`data leakage`).\n• الاختيار (D): خاطئ لأن بيانات الاختبار لا تُستخدم أبداً لتعديل أوزان النموذج."
      }
    },
    {
      num: 27,
      type: "mcq",
      questionEn: "Which description BEST defines a 'Model' according to Vocabulary Primer 2 of 2 (Slide 17)?",
      options: {
        A: "A physical camera sensor that captures raw analog signals",
        B: "A spreadsheet containing 20% of the testing images",
        C: "A folder named PR_Course created in Windows File Explorer",
        D: "A math 'machine': features in, predicted label out (e.g., a function that outputs 'this looks like a 7')"
      },
      answer: "D",
      hintAr: {
        questionExplain: "السؤال يسأل عن التشبيه البسيط الذي استخدمه `Slide 17` لتعريف `Model`.",
        conceptClue: "تذكّر عبارة `A math \"machine\"`: ماذا يدخل إليها؟ وماذا يخرج منها؟",
        watchOut: "الـ `Model` ليس مستشعراً ولا مجلداً — إنه دالة رياضية تستقبل `features` وتُخرج `predicted label`."
      },
      whyEn: "Slide 17 defines Model as: \"A math 'machine': features in, predicted label out.\" Example: \"A function that outputs 'this looks like a 7.'\"",
      explanationAr: {
        questionExplain: "السؤال يراجع تعريف النموذج `Model` في `Slide 17`.",
        summary: "النموذج `Model` هو «آلة رياضية» (`math machine`): تدخل إليها الخصائص `features in` وتخرج منها التسمية المتوقعة `predicted label out`، مثل دالة تُخرج «هذا يشبه الرقم 7».",
        details: [
          "التعريف الحرفي في `Slide 17`: `A math \"machine\": features in, predicted label out`.",
          "المثال في `Slide 17`: `A function that outputs \"this looks like a 7.\"`",
          "وفي `Slide 18` يُوصف أيضاً بأنه الدالة المتعلَّمة `learned function`."
        ],
        whyOthersWrong: "• الاختيار (A): خاطئ لأن الكاميرا مستشعر استشعار بيانات وليست `Model`.\n• الاختيار (B): خاطئ لأنه يصف جزءاً من بيانات الاختبار لا النموذج.\n• الاختيار (C): خاطئ لأن `PR_Course` مجرد مجلد للمشروع في `Slide 26`."
      }
    },
    {
      num: 28,
      type: "mcq",
      questionEn: "In Vocabulary Primer 2 of 2 (Slide 17), how do 'Training' and 'Supervised Learning' differ?",
      options: {
        A: "Training means adjusting the model until it predicts well (showing it thousands of examples); Supervised Learning means learning from data where the correct answers are already known",
        B: "Training means hiding all data permanently; Supervised Learning means learning without any labels or answers",
        C: "Training is only running python --version; Supervised Learning is deleting misclassified images",
        D: "Training only applies to hierarchical clustering; Supervised Learning only builds Dendrograms"
      },
      answer: "A",
      hintAr: {
        questionExplain: "السؤال يقارن بين آخر بطاقتين في `Slide 17`: `Training` و `Supervised Learning`.",
        conceptClue: "`Training` هو **عملية الضبط** نفسها حتى يتنبأ النموذج جيداً، بينما `Supervised Learning` هو **نمط التعلم** الذي تكون فيه الإجابات الصحيحة معروفة مسبقاً.",
        watchOut: "لا تخلط بين التعلم الموجّه (`answers already known`) والتعلم غير الموجّه (`unlabeled clustering`)."
      },
      whyEn: "Slide 17: Training = adjusting the model until it predicts well (showing thousands of examples). Supervised Learning = learning from data where answers are already known (we know each image's true digit already).",
      explanationAr: {
        questionExplain: "السؤال يغطي البطاقتين الرابعة والخامسة في `Vocabulary Primer · 2 of 2` (`Slide 17`).",
        summary: "التدريب `Training` هو ضبط النموذج `adjusting the model` حتى يتنبأ بدقة عبر عرضه على آلاف الأمثلة، بينما التعلم الموجّه `Supervised Learning` هو التعلّم من بيانات تكون إجاباتها الصحيحة معروفة مسبقاً `answers are already known`.",
        details: [
          "بطاقة `Training`: مثالها عرض آلاف الأمثلة على النموذج ليتعلّم منها.",
          "بطاقة `Supervised Learning`: مثالها أننا نعرف مسبقاً الرقم الحقيقي لكل صورة في `MNIST`.",
          "كل مشروع تصنيف الأرقام `0–9` في هذا المقرر يعتمد على `Supervised Learning`."
        ],
        whyOthersWrong: "• الاختيار (B): خاطئ لأنه عكس معنى التعلم الموجّه (التعلم بدون تسميات هو `Unsupervised`).\n• الاختيار (C): خاطئ لأنه يخلط المفاهيم بأوامر الطرفية.\n• الاختيار (D): خاطئ لأن التجميع الهرمي والـ `Dendrogram` يخصان التعلم غير الموجّه."
      }
    },
    {
      num: 29,
      type: "mcq",
      questionEn: "In 'THE BIG PICTURE — IN ONE SENTENCE' (Slide 18), what is the exact 4-step loop that repeats in every lab of this course?",
      options: {
        A: "Predict → Delete → Model → Data",
        B: "Model → Data → Predict → Training",
        C: "Data (labeled examples) → Training (learn patterns) → Model (learned function) → Prediction (label for new sample)",
        D: "Dendrogram → WCSS → Segmentation → Formatting"
      },
      answer: "C",
      hintAr: {
        questionExplain: "السؤال يسأل عن الحلقة الرباعية المتكررة في كل معامل المادة كما في رسم `Slide 18`.",
        conceptClue: "ابدأ بالأمثلة المصنّفة `Data` ← تعلّم الأنماط ← الدالة المتعلَّمة ← التنبؤ بتسمية عينة جديدة.",
        watchOut: "تذكّر الصيغة المختصرة المكتوبة أسفل الرسم: `data → train → model → predict`."
      },
      whyEn: "Slide 18 explicitly depicts: Data (labeled examples) → Training (learn patterns) → Model (learned function) → Prediction (label for new sample), summarizing 'data → train → model → predict'.",
      explanationAr: {
        questionExplain: "السؤال يختبر الصورة الكلية للمادة المذكورة في `Slide 18`.",
        summary: "الحلقة الأساسية التي تتكرر في كل معمل هي: `Data` (أمثلة مصنَّفة) ← `Training` (تعلّم الأنماط) ← `Model` (دالة متعلَّمة) ← `Prediction` (تسمية لعيّنة جديدة).",
        details: [
          "التعريف الجامع في `Slide 18`: تعليم برنامج حاسوبي (`model`) أن ينظر إلى `features` لعيّنات جديدة (`samples`) لم يرها من قبل ويخمّن تسميتها (`label`) بالتعلّم من أمثلة إجاباتها معروفة.",
          "الصناديق الأربعة بالترتيب: `Data` ← `Training` ← `Model` (مميّز باللون الأصفر) ← `Prediction`.",
          "هذه الحلقة تتكرر في كل `lab` من معامل المادة."
        ],
        whyOthersWrong: "• الاختيار (A): خاطئ لأنه يبدأ بالتنبؤ وينتهي بالبيانات مع إضافة خطوة غير موجودة.\n• الاختيار (B): خاطئ لأنه يضع `Model` قبل `Data` و `Training`.\n• الاختيار (D): خاطئ لأنها مصطلحات مبعثرة لا تمثل الحلقة الأساسية."
      }
    },
    {
      num: 30,
      type: "mcq",
      questionEn: "How does a computer process a handwritten digit image from the MNIST Dataset compared to a human (Slide 19)?",
      options: {
        A: "A computer visually interprets the digit with human intuition rather than numbers",
        B: "A computer does not understand the image like humans do; instead, it uses numerical information (pixels) and algorithms to learn patterns",
        C: "A computer converts each digit image into a sound wave before calling Scikit-learn",
        D: "A computer ignores pixel values completely and only reads the filename"
      },
      answer: "B",
      hintAr: {
        questionExplain: "السؤال يوضح الفرق بين رؤية الإنسان ورؤية الحاسوب لصورة رقم مكتوب باليد من `MNIST` (`Slide 19`).",
        conceptClue: "الإنسان ينظر ويقول فوراً: «هذا الرقم 7»، بينما ماذا يستخدم الحاسوب لفهم الصورة؟",
        watchOut: "الحاسوب لا يرى الأرقام بمعناها الإنساني بل يتعامل مع أرقام **البكسلات** (`pixels`) والخوارزميات."
      },
      whyEn: "Slide 19 states: 'The computer does not understand the image in the same way that humans do. Instead, it uses numerical information (pixels) and algorithms to learn patterns.'",
      explanationAr: {
        questionExplain: "السؤال يختبر الفكرة الرئيسية في `Slide 19` (`Handwritten Digits`).",
        summary: "الحاسوب لا يفهم الصورة بنفس طريقة الإنسان، بل يعتمد على المعلومات الرقمية أي قيم البكسلات `pixels` والخوارزميات `algorithms` لتعلّم الأنماط.",
        details: [
          "تعرض `Slide 19` شبكة عينات من `MNIST Dataset Samples` للأرقام من `0` إلى `8`.",
          "الإنسان يقول مباشرة: `This is the digit 7.`",
          "مهمتنا في المشروع هي تدريب الحاسوب على إصدار تنبؤ مماثل انطلاقاً من قيم البكسلات الرقمية."
        ],
        whyOthersWrong: "• الاختيار (A): خاطئ لأن الحاسوب لا يملك حدساً بشرياً بصرياً بدون أرقام.\n• الاختيار (C): خاطئ لأن صور `MNIST` لا تُحوّل إلى موجات صوتية.\n• الاختيار (D): خاطئ لأن الاعتماد على اسم الملف يُفشل التعميم تماماً على أي صورة جديدة."
      }
    },
    {
      num: 31,
      type: "mcq",
      questionEn: "On Slide 20 ('How will our project work?'), what is the 4-stage flow of the Handwritten Digit Recognition project, and across how many labs will the system be gradually built?",
      options: {
        A: "Input: Handwritten digit image → Extract numerical features → Apply Machine Learning Model → Output: Predicted digit (e.g., 7), built across 14 labs",
        B: "Input: Audio file → Cluster using Dendrogram → Print Matplotlib chart → Output: WCSS, built across 2 labs",
        C: "Input: Raw text → Remove stopwords → Build SQL table → Output: Email label, built across 6 labs",
        D: "Input: Handwritten digit image → Skip feature extraction → Apply hard-coded if/else rules → Output: Digit 0 only, built across 20 labs"
      },
      answer: "A",
      hintAr: {
        questionExplain: "السؤال يراجع خطوات مشروع المادة الأربع وعدد المعامل المذكورين في `Slide 20`.",
        conceptClue: "المدخل صورة رقم مكتوب باليد ← نستخرج خصائص رقمية ← نطبق نموذج تعلم آلي ← المخرج رقم متوقع مثل `7`؛ وتُبنى الأجزاء تدريجياً خلال كم `lab`؟",
        watchOut: "تذكّر الرقم الدقيق في أسفل `Slide 20`: **`14` labs**."
      },
      whyEn: "Slide 20: Input (Handwritten digit image) → Extract numerical features → Apply Machine Learning Model → Output (Predicted digit, e.g., 7); built gradually during the 14 labs.",
      explanationAr: {
        questionExplain: "السؤال يتأكد من عدم تفويت الخطوات الأربع أو عدد المعامل المذكور في `Slide 20`.",
        summary: "مسار المشروع هو: صورة رقم مكتوب باليد ← استخراج خصائص رقمية ← تطبيق نموذج تعلّم آلي ← الرقم المتوقَّع (مثل `7`)، وسنبني كل جزء منه تدريجياً خلال `14` معملاً (`14 labs`).",
        details: [
          "`Input`: `Handwritten digit image`.",
          "`Extract`: `numerical features from the image`.",
          "`Apply`: `Machine Learning Model` ← `Output`: `Predicted digit (e.g., 7)`.",
          "الجملة الختامية في `Slide 20`: `We will gradually build every part of this system during the 14 labs.`"
        ],
        whyOthersWrong: "• الاختيار (B): خاطئ لأنه يخلط المشروع بملف صوتي وتجميع هرمي وعدد معامل غير صحيح.\n• الاختيار (C): خاطئ لأنه يصف تصنيف نصوص وبريد إلكتروني وليس مشروع الأرقام.\n• الاختيار (D): خاطئ لأن المشروع لا يتخطى استخراج الخصائص ولا يقتصر على الرقم `0` ولا يمتد لـ `20` معملاً."
      }
    },
    {
      num: 32,
      type: "mcq",
      questionEn: "In 'Your first practical task' (Slides 21–22), if we give the computer 1,000 labeled handwritten digit images, what is the correct answer and key caveat?",
      options: {
        A: "B — It can automatically understand every image perfectly, including all unseen images",
        B: "C — It cannot learn anything useful from only 1,000 labeled images",
        C: "A — It can learn patterns (shapes, curves, and strokes) that help distinguish different digits, though it won't necessarily recognize every unseen image perfectly",
        D: "None of A/B/C — it can only store the images without ever making predictions"
      },
      answer: "C",
      hintAr: {
        questionExplain: "السؤال مأخوذ مباشرة من السؤال العملي الأول المحلول في `Slides 21–22`.",
        conceptClue: "الإجابة الرسمية بالأحمر في `Slide 22` هي الاختيار `(A)` — الحاسوب يتعلّم أنماطاً مثل الأشكال والمنحنيات والخطوط `shapes, curves, and strokes` لتحسين التوقعات تدريجياً.",
        watchOut: "كلمة `automatically ... perfectly` في الاختيار `B` غير صحيحة لأن النموذج قد يخطئ في بعض الصور غير المرئية."
      },
      whyEn: "Slides 21–22 answer key: A. 'It can learn patterns that help distinguish different digits.' Specifically shapes, curves, and strokes — it won't understand every image perfectly, especially unseen ones, but makes increasingly accurate predictions.",
      explanationAr: {
        questionExplain: "السؤال ينقل السؤال التفاعلي المحلول في `Slides 21–22` بدقة كاملة.",
        summary: "الإجابة الصحيحة داخل الشريحة هي `(A)`: يمكن للحاسوب تعلّم أنماط (`shapes, curves, and strokes`) تساعد على تمييز الأرقام المختلفة، لكنه لا يضمن التعرّف الصحيح بنسبة `100%` على كل صورة خصوصاً الصور الجديدة غير المرئية.",
        details: [
          "سؤال `Slide 21`: إعطاء الحاسوب `1,000` صورة رقم مكتوب باليد مصنَّفة.",
          "الجواب المعتمد في `Slide 22`: `A. It can learn patterns that help distinguish different digits.`",
          "الخصائص المذكورة كمثال: الأشكال `shapes`، المنحنيات `curves`، والخطوط/الضربات `strokes`."
        ],
        whyOthersWrong: "• الاختيار (A): خاطئ لأن `B` تدّعي الفهم المثالي لكل صورة وهذا غير صحيح علمياً.\n• الاختيار (B): خاطئ لأن `C` تنفي إمكانية التعلم تماماً رغم توفر أمثلة مصنفة.\n• الاختيار (D): خاطئ لأن الهدف هو التدريب على التنبؤ وليس التخزين فقط."
      }
    },
    {
      num: 33,
      type: "mcq",
      questionEn: "In the Course Project overview card (Slide 23), which 4 Python libraries are listed alongside their EXACT roles?",
      options: {
        A: "NumPy (arrays/grids of numbers), Pandas (tables of data), Matplotlib (charts & images), Scikit-learn (ready-made PR algorithms)",
        B: "Flask (web servers), SQLite (databases), Pygame (3D graphics), TensorFlow (video editing)",
        C: "NumPy (drawing charts), Pandas (PR algorithms), Matplotlib (grids of numbers), Scikit-learn (organizing tables)",
        D: "OpenCV (tables of data), Seaborn (Python interpreter), Keras (file explorer), PyTorch (PowerShell)"
      },
      answer: "A",
      hintAr: {
        questionExplain: "السؤال يختبر المكتبات الأربع الأساسية وأدوارها في بطاقة المشروع بـ `Slide 23`.",
        conceptClue: "طابق كل رقم بدوره: (1) `NumPy` = مصفوفات/شبكات أرقام، (2) `Pandas` = جداول، (3) `Matplotlib` = رسوم وصور، (4) `Scikit-learn` = خوارزميات جاهزة.",
        watchOut: "الاختيار `C` يعكس الأدوار الأربعة بين المكتبات نفسها — اقرأ كل ثنائي بدقة!"
      },
      whyEn: "Slide 23 lists: 1. NumPy (numbers arranged in grids/arrays), 2. Pandas (organizing data into tables), 3. Matplotlib (drawing charts & images), 4. Scikit-learn (ready-made PR algorithms); Dataset: MNIST; Language: Python.",
      explanationAr: {
        questionExplain: "السؤال يغطي البطاقات الأربع للمكتبات ومعلومات المشروع في `Slide 23`.",
        summary: "المكتبات الأربع الأساسية هي: `NumPy` (شبكات ومصفوفات الأرقام)، و `Pandas` (تنظيم البيانات في جداول)، و `Matplotlib` (رسم المخططات والصور)، و `Scikit-learn` (خوارزميات التعرف على الأنماط الجاهزة).",
        details: [
          "`DATASET`: `MNIST` — آلاف الصور الحقيقية للأرقام المكتوبة باليد `0–9`.",
          "`LANGUAGE`: `Python`.",
          "`APPROACH`: `One step at a time — every line of code explained and commented`."
        ],
        whyOthersWrong: "• الاختيار (B): خاطئ لأن هذه المكتبات لم تُذكر في `Slide 23`.\n• الاختيار (C): خاطئ لأنه بدّل أدوار المكتبات الأربع فيما بينها.\n• الاختيار (D): خاطئ لأن هذه الأدوات غير مذكورة وتطابقات أدوارها خاطئة تماماً."
      }
    },
    {
      num: 34,
      type: "mcq",
      questionEn: "Looking at Step 1 — 'Install Recommended tools' table (Slide 24), which tool is added to write and execute code step by step, and what policy is stated about installing libraries?",
      options: {
        A: "Visual Studio C++ — every library must be installed on day one before Lecture 2 ends",
        B: "Jupyter Notebook — we will install and use these tools as needed; we do not need to install every library immediately",
        C: "PyCharm Enterprise — MNIST must be manually drawn instead of downloaded from Kaggle",
        D: "MATLAB — Scikit-learn is only used for creating PowerShell windows"
      },
      answer: "B",
      hintAr: {
        questionExplain: "السؤال يختبر جدول الأدوات الموصى بها والملاحظة أسفله في `Slide 24`.",
        conceptClue: "تذكّر الأداة التي وظيفتها `Write and execute code step by step` (مذكورة في جدول `Slide 24`)، وتذكّر ملاحظة الدكتور حول توقيت التثبيت.",
        watchOut: "الدكتور يذكر صراحة أنه **لا داعي لتثبيت كل المكتبات فوراً** بل حسب الحاجة `as needed`."
      },
      whyEn: "Slide 24 table lists Jupyter Notebook ('Write and execute code step by step') and MNIST Dataset (Kaggle link); bottom note states: 'We will install and use these tools as needed. We do not need to install every library immediately.'",
      explanationAr: {
        questionExplain: "السؤال يغطي جدول `Step 1` والملاحظة أسفله في `Slide 24`.",
        summary: "الأداة المذكورة لكتابة وتنفيذ الكود خطوة بخطوة هي `Jupyter Notebook`، والملاحظة الصريحة هي أننا سنثبّت ونستخدم الأدوات حسب الحاجة `as needed` ولا نحتاج تثبيت كل مكتبة فوراً.",
        details: [
          "صفوف جدول `Slide 24`: `Python` (لغة البرمجة)، `Jupyter Notebook` (كتابة وتنفيذ خطوة بخطوة)، `NumPy` (البيانات الرقمية والمصفوفات)، `Matplotlib` (عرض الصور والرسوم)، `Scikit-learn` (خوارزميات تعلم الآلة)، `MNIST Dataset` (رابط `kaggle.com/datasets/hojjatk/mnist-dataset`).",
          "لاحظ أن `Jupyter Notebook` ظهر هنا بدلاً من `Pandas` التي ظهرت في `Slide 23` و `Slide 27`."
        ],
        whyOthersWrong: "• الاختيار (A): خاطئ لأن `Visual Studio C++` غير مذكور ولأن التثبيت الفوري لكل شيء عكس الملاحظة.\n• الاختيار (C): خاطئ لأن `MNIST` تُحمّل من رابط `Kaggle` المذكور في الجدول.\n• الاختيار (D): خاطئ لأن `MATLAB` غير مذكور و `Scikit-learn` مخصصة لخوارزميات تعلم الآلة."
      }
    },
    {
      num: 35,
      type: "mcq",
      questionEn: "In Step 2 (Slide 25), which command checks the installed Python version in PowerShell or Command Prompt, and what does each part of the command do?",
      options: {
        A: "python --check-all → installs NumPy and Scikit-learn automatically",
        B: "pip --version → prints the MNIST dataset size in megabytes",
        C: "python --version → 'python' calls the Python interpreter, and '--version' asks Python to display its installed version",
        D: "import sys → runs directly inside Windows File Explorer to open Jupyter Notebook"
      },
      answer: "C",
      hintAr: {
        questionExplain: "السؤال يسأل عن أمر التحقق من إصدار بايثون وشرح جزأيه في `Slide 25`.",
        conceptClue: "الجزء الأول ينادي المفسّر `interpreter`، والجزء الثاني يطلب عرض رقم الإصدار المثبّت.",
        watchOut: "تأكد من الشرطتين `--version` (وليس شرطة واحدة أو كلمة `check-all`)."
      },
      whyEn: "Slide 25: Open PowerShell or Command Prompt on Windows and run 'python --version'. 'python' calls the Python interpreter; '--version' asks Python to display its installed version.",
      explanationAr: {
        questionExplain: "السؤال يتناول تفاصيل `Step 2` في `Slide 25` كاملة.",
        summary: "الأمر المطلوب في `PowerShell` أو `Command Prompt` هو `python --version`: كلمة `python` تستدعي مفسّر بايثون، والخيار `--version` يطلب منه عرض رقم الإصدار المثبّت.",
        details: [
          "المكان الموصى به للتشغيل على ويندوز: `PowerShell` أو `Command Prompt`.",
          "`python` ← `Calls the Python interpreter`.",
          "`--version` ← `Asks Python to display its installed version`."
        ],
        whyOthersWrong: "• الاختيار (A): خاطئ لأن `--check-all` ليس أمر فحص الإصدار ولا يثبّت المكتبات.\n• الاختيار (B): خاطئ لأن `pip --version` يخص مدير الحزم وليس حجم `MNIST`.\n• الاختيار (D): خاطئ لأن `import sys` تعليمة بايثون وليست أمراً يعمل داخل مستكشف الملفات."
      }
    },
    {
      num: 36,
      type: "mcq",
      questionEn: "In Step 3 — 'Create Our First Python Project' (Slide 26), what exact folder hierarchy and starter file are created?",
      options: {
        A: "MNIST_Data / test_images / model.pkl",
        B: "PR_Course / Lab_01 / main.py (with sibling folders Lab_0... for upcoming labs)",
        C: "Python_Setup / Clustering / dendrogram.cpp",
        D: "AI_Lab / Sheet_01 / ga_solver.java"
      },
      answer: "B",
      hintAr: {
        questionExplain: "السؤال يراجع هيكل المجلدات المرسوم في `Slide 26`.",
        conceptClue: "المجلد الرئيسي يبدأ بـ `PR_`، وداخله مجلد المعمل الأول، وبداخله الملف الأول المكتوب باللون الأحمر.",
        watchOut: "اسم الملف الأساسي في `Slide 26` هو `main.py` (بينما سكربت فحص البيئة في `Slide 27` هو `lab1_setup.py`)."
      },
      whyEn: "Slide 26 figure shows: PR_Course → Lab_01 → main.py (and sibling placeholder Lab_0...). 'The file main.py will contain our first Python program.'",
      explanationAr: {
        questionExplain: "السؤال يثبّت هيكل تنظيم مشروع بايثون المذكور في `Slide 26`.",
        summary: "الهيكل الموضح في `Slide 26` هو المجلد الرئيسي `PR_Course` وبداخله `Lab_01` الذي يحتوي على ملف `main.py` (ومجلدات تالية مثل `Lab_0...`).",
        details: [
          "الأداة المستخدمة للإنشاء: `File Explorer`.",
          "المجلد الجذري: `PR_Course` ← المجلد الفرعي `Lab_01` ← الملف `main.py`.",
          "الغرض من `main.py`: سيحتوي على أول برنامج بايثون لنا في المقرر."
        ],
        whyOthersWrong: "• الاختيار (A): خاطئ لأن `model.pkl` و `MNIST_Data` غير مذكورين في `Slide 26`.\n• الاختيار (C): خاطئ لأن الملف ليس `C++` (`dendrogram.cpp`).\n• الاختيار (D): خاطئ لأنه يخص مادة `AI Lab` ولغة `Java`."
      }
    },
    {
      num: 37,
      type: "mcq",
      questionEn: "In the Environment Check Script 'lab1_setup.py' (Slide 27), which set of Python import statements and aliases is EXACTLY written?",
      options: {
        A: "import system; import numpy as num; import pandas as pds; import matplotlib as mp; import scikit_learn",
        B: "import sys; import array as np; import table as pd; import plot as plt; import ml",
        C: "import python; import mnist; import keras; import torch; import scipy",
        D: "import sys; import numpy as np; import pandas as pd; import matplotlib.pyplot as plt; import sklearn"
      },
      answer: "D",
      hintAr: {
        questionExplain: "السؤال يختبر جمل الاستيراد والأسماء المستعارة `aliases` الدقيقة في كود `lab1_setup.py` (`Slide 27`).",
        conceptClue: "تذكّر الاختصارات القياسية: `np` و `pd` و `plt`، وتذكّر اسم استيراد `Scikit-learn` داخل بايثون.",
        watchOut: "فخ كلاسيكي في الامتحان: اسم المكتبة هو `Scikit-learn` لكن اسم الاستيراد في بايثون هو **`sklearn`** وليس `scikit_learn`!"
      },
      whyEn: "Slide 27 code verbatim: import sys; import numpy as np; import pandas as pd; import matplotlib.pyplot as plt; import sklearn.",
      explanationAr: {
        questionExplain: "السؤال يتأكد من حفظك لصيغ الاستيراد الرسمية المستخدمة في كود `Slide 27`.",
        summary: "الاستيرادات الخمسة الدقيقة في `lab1_setup.py` هي: `import sys`، `import numpy as np`، `import pandas as pd`، `import matplotlib.pyplot as plt`، و `import sklearn`.",
        details: [
          "`import sys` — وحدة مدمجة `built-in module` لفحص تفاصيل وإصدار بايثون.",
          "`import numpy as np` — مصفوفات الأرقام؛ `import pandas as pd` — جداول البيانات.",
          "`import matplotlib.pyplot as plt` — المخططات والصور؛ `import sklearn` — خوارزميات التعرف على الأنماط الجاهزة."
        ],
        whyOthersWrong: "• الاختيار (A): خاطئ في أسماء الوحدات والاختصارات (`system`, `num`, `pds`, `mp`, `scikit_learn`).\n• الاختيار (B): خاطئ تماماً لأن `array/table/plot/ml` ليست هذه المكتبات.\n• الاختيار (C): خاطئ لأن `keras/torch/scipy` غير مستوردة في `lab1_setup.py`."
      }
    },
    {
      num: 38,
      type: "mcq",
      questionEn: "Which detail about the printed output of 'lab1_setup.py' (Slide 27) is TRUE?",
      options: {
        A: "It prints Python 3.13.9 (Anaconda), NumPy 2.3.5, Pandas 2.3.3, Scikit-learn 1.7.2, and 'All libraries loaded successfully!' — while Matplotlib is imported WITHOUT printing its version",
        B: "It prints Matplotlib's version using plt.__version__ and skips Pandas completely",
        C: "It prints 'Python 2.7' and 'Scikit-learn: 0.1' and exits with an error message",
        D: "It trains a digit classifier on MNIST and outputs 99% test accuracy"
      },
      answer: "A",
      hintAr: {
        questionExplain: "السؤال يدقق في أسطر `print(...)` وصندوق المخرجات الأبيض داخل `Slide 27`.",
        conceptClue: "راجع الأسطر الأربعة للطباعة: هل تمت طباعة `sys.version` و `np.__version__` و `pd.__version__` و `sklearn.__version__`؟ ماذا عن `matplotlib`؟",
        watchOut: "المكتبة الوحيدة المستوردة التي **لم يُطبع** رقم إصدارها في `lab1_setup.py` هي `matplotlib.pyplot as plt`!"
      },
      whyEn: "Slide 27 output box shows: Python 3.13.9 | packaged by Anaconda, Inc., NumPy: 2.3.5, Pandas: 2.3.3, Scikit-learn: 1.7.2, and 'All libraries loaded successfully!' (matplotlib.pyplot is imported but no version line is printed for it).",
      explanationAr: {
        questionExplain: "السؤال يفحص تفاصيل الكود والمخرج الفعلي في `Slide 27`.",
        summary: "يطبع `lab1_setup.py` إصدار `Python` (`3.13.9` عبر `Anaconda`)، و `NumPy: 2.3.5`، و `Pandas: 2.3.3`، و `Scikit-learn: 1.7.2`، ثم رسالة النجاح `All libraries loaded successfully!`، بينما يستورد `matplotlib.pyplot as plt` دون طباعة إصدارها.",
        details: [
          "السطر الأول في المخرج: `3.13.9 | packaged by Anaconda, Inc. | (main, Oct 21 2025, 19:09:58) [MSC v.1929 64 bit (AMD64)]`.",
          "الأسطر التالية: `NumPy: 2.3.5`، `Pandas: 2.3.3`، `Scikit-learn: 1.7.2`.",
          "السطر الأخير: `All libraries loaded successfully!` — ولا يوجد سطر طباعة لإصدار `matplotlib`."
        ],
        whyOthersWrong: "• الاختيار (B): خاطئ لأن الكود يطبع `Pandas` ولا يستدعي `plt.__version__`.\n• الاختيار (C): خاطئ لأن الإصدار هو `3.13.9` وليس `2.7` والمخرج ينتهي برسالة نجاح بدون أخطاء.\n• الاختيار (D): خاطئ لأن السكربت يفحص تثبيت المكتبات فقط ولا يدرّب أي نموذج."
      }
    },
    {
      num: 39,
      type: "mcq",
      questionEn: "Comparing Partitional Clustering (Slides 4–5) and Hierarchical Clustering (Slide 6), which comparison is COMPLETELY ACCURATE?",
      options: {
        A: "Partitional constructs a Dendrogram with Bottom-Up merging; Hierarchical divides N objects into K flat partitions with no tree",
        B: "Both require labeled target classes and minimize WCSS inside a nested binary tree",
        C: "Partitional produces K flat disjoint partitions optimizing a criterion like WCSS without a tree; Hierarchical produces a nested tree (Dendrogram) via Agglomerative (Bottom-Up merging) or Divisive (Top-Down splitting)",
        D: "Partitional only handles images; Hierarchical only handles IoT sensor signals"
      },
      answer: "C",
      hintAr: {
        questionExplain: "السؤال سؤال مقارن يجمع `Slides 4–6` للتأكد من عدم خلطك بين نوعي التجميع.",
        conceptClue: "تذكّر ثلاثة فروق: الشكل (مسطح `K` أقسام مقابل شجرة متداخلة)، المعيار (`WCSS` مقابل الدمج/التقسيم بالمسافة)، والرسم (`+` مراكز مقابل `Dendrogram`).",
        watchOut: "تأكد أن `Agglomerative` و `Divisive` و `Dendrogram` تنتمي جميعها للهرمي فقط."
      },
      whyEn: "Slides 4–6: Partitional divides N objects into K disjoint flat partitions optimizing e.g. WCSS; Hierarchical builds a nested tree represented by a Dendrogram using Agglomerative (Bottom-Up) or Divisive (Top-Down).",
      explanationAr: {
        questionExplain: "السؤال يجمع كل مفاهيم التجميع الثلاثة في `Lecture 02` في مقارنة واحدة شاملة.",
        summary: "التجميع التقسيمي `Partitional` ينتج `K` أقسام منفصلة مسطحة بدون شجرة بتصغير معيار مثل `WCSS`، بينما التجميع الهرمي `Hierarchical` ينتج شجرة متداخلة تُعرض بـ `Dendrogram` عبر الدمج التصاعدي `Agglomerative` أو التقسيم التنازلي `Divisive`.",
        details: [
          "`Partitional`: `N` كائناً ← `K` مجموعات منفصلة + تقليل `WCSS` (مثال `k=2` و `k=3` في `Slide 5`).",
          "`Hierarchical`: `nested tree hierarchy` + `Dendrogram` (مثال `{x, y, z, w}` في `Slide 6`).",
          "كلاهما من أساليب `Unsupervised Learning` لأن البيانات بدون تسميات مسبقة."
        ],
        whyOthersWrong: "• الاختيار (A): خاطئ لأنه بدّل تعريفَي التقسيمي والهرمي بالكامل.\n• الاختيار (B): خاطئ لأن التجميع لا يتطلب تسميات ولا يجمع بين `WCSS` والشجرة الثنائية كمتطلب مشترك.\n• الاختيار (D): خاطئ لأن كلا النوعين يعملان على أي بيانات رقمية وليسا محصورين في الصور أو `IoT`."
      }
    },
    {
      num: 40,
      type: "mcq",
      questionEn: "Which option correctly traces ALL signal symbols in order from Stage 1 to Stage 4 of the General Pattern Recognition Process (Slides 7–11)?",
      options: {
        A: "d*(k) → d(t) → x(k) → X(k) → m(k)",
        B: "x(k) → X(k) → m(k) → d*(k) → d(t)",
        C: "m(k) → d(t) → d*(k) → x(k) → X(k)",
        D: "d(t) → d*(k) → m(k) → X(k) → x(k)"
      },
      answer: "D",
      hintAr: {
        questionExplain: "السؤال يختبر حفظك لتسلسل الرموز الرياضية للإشارة عبر المراحل الأربع الأولى (`Slides 7–11`).",
        conceptClue: "الإشارة الخام `d(t)` تتحوّل للنجمة `d*(k)`، ثم المعالَجة `m(k)`، ثم كل الخصائص بحرف كبير `X(k)`، وأخيراً المختارة بحرف صغير `x(k)`.",
        watchOut: "حرف `X(k)` الكبير (جميع الخصائص المستخرجة) يسبق دائماً حرف `x(k)` الصغير (المجموعة الفرعية المختارة)."
      },
      whyEn: "Slides 7–11 trace: d(t) [raw] → Signal conditioning → d*(k) → Preprocessing → m(k) → Feature extraction → X(k) → Feature selection → x(k).",
      explanationAr: {
        questionExplain: "السؤال يراجع الرموز الرياضية الخمسة المتسلسلة في مخطط `Slide 7` وشرائح `Slides 8–11`.",
        summary: "التسلسل الرياضي الدقيق للإشارات والمتجهات هو: `d(t)` ← `d*(k)` ← `m(k)` ← `X(k)` ← `x(k)`.",
        details: [
          "`d(t)`: الإشارة الخام الداخلة إلى `Signal conditioning`.",
          "`d*(k)`: الإشارة المكيّفة الداخلة إلى `Preprocessing`.",
          "`m(k)`: الإشارة المعالجة مسبقاً الداخلة إلى `Feature extraction`.",
          "`X(k)`: متجه الخصائص الكامل الداخل إلى `Feature selection`.",
          "`x(k)`: متجه الخصائص المختار الداخل إلى `Classifier` (ويرسل سهم `update` لقاعدة البيانات)."
        ],
        whyOthersWrong: "• الاختيار (A): خاطئ لأنه يبدأ بـ `d*(k)` قبل `d(t)` ويضع `x(k)` قبل `X(k)`.\n• الاختيار (B): خاطئ لأنه يعكس التسلسل بالكامل.\n• الاختيار (C): خاطئ لأنه يبدأ بـ `m(k)` قبل `d(t)` ويعكس `x(k)` و `X(k)`."
      }
    }
  ],
  problems: [
    {
      id: "2.1",
      kind: "notebook",
      slideRef: "Slides 4–5",
      shortLabelAr: "التجميع التقسيمي وحساب WCSS",
      titleEn: "Partitional Clustering & Within-Cluster Sum of Squares (WCSS): k = 2 vs. k = 3",
      titleAr: "مثال تطبيقي على التجميع التقسيمي وحساب WCSS لمقارنة k = 2 مقابل k = 3 (مطابق لرسم الشريحة 5)",
      givenEn: "Mirroring the Slide 5 Partitional Clustering diagram, consider N = 9 two-dimensional objects: 4 triangles at T = {(1,5), (1,7), (3,5), (3,7)} and 5 squares split visually into 2 left squares S_L = {(1,1), (1,3)} and 3 right squares S_R = {(5,1), (6,2), (7,3)}. Compare k = 2 (Cluster A = T, Cluster B = S_L ∪ S_R) against k = 3 (Cluster A = T, Cluster B = S_L, Cluster C = S_R).",
      requiredEn: "1) Compute the centroid (mean μ_j) of every cluster for k = 2 and k = 3. 2) Compute each cluster's sum of squared distances from its mean and the total WCSS. 3) Compute the exact WCSS reduction and percentage improvement when splitting the squares into two clusters (k = 2 → k = 3).",
      dataBlocks: [
        {
          type: "table",
          headers: ["Shape Group (Slide 5)", "Object Count", "2D Coordinates (x, y)"],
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
        overview: "المثال ده بيحوّل رسم `Slide 5` (المثلثات والمربعات عند `k=2` و `k=3`) لمسألة رقمية كاملة واضحة جداً بحيث تشوف بعينك ليه تقسيم المربعات لمجموعتين قلّل تشتت المجموعات بنسبة ضخمة.",
        steps: [
          "الخطوة 1: المثلثات الأربعة فضلت في `Cluster A` في الحالتين، فمتوسطها `(2, 6)` و `WCSS(A) = 8`.",
          "الخطوة 2: لما المربعات الخمسة اتجمعت كلها في `Cluster B` (`k = 2`)، المركز `(4, 2)` طلع في النص بين المجموعتين البعيدتين، فارتفعت مربعات المسافات إلى `36` وصار المجموع `44`.",
          "الخطوة 3: لما قسمنا المربعات إلى `B` (اليسرى، مركز `(1,2)`، `WCSS = 2`) و `C` (اليمنى، مركز `(6,2)`، `WCSS = 4`) هبط المجموع فوراً إلى `14`.",
          "الخطوة 4: خلي بالك إن زيادة `K` دائماً تقلّل `WCSS` (لحد ما توصل للصفر عند `K = N`)، عشان كده في العملي بنختار قيمة `K` المناسبة لبنية البيانات."
        ],
        examTip: "في الامتحان اكتب قانون المتوسط `μⱼ` وقانون `WCSS` أولاً، واحسب مربع المسافة **بدون جذر** (`(x − μₓ)² + (y − μᵧ)²`) لأن الاسم نفسه `Sum of Squares`!"
      }
    },
    {
      id: "2.2",
      kind: "notebook",
      slideRef: "Slide 6",
      shortLabelAr: "التجميع الهرمي وتتبع الـ Dendrogram",
      titleEn: "Hierarchical Clustering Trace: Agglomerative (Bottom-Up) vs. Divisive (Top-Down) on {x, y, z, w}",
      titleAr: "تتبّع التجميع الهرمي التصاعدي والتنازلي ورسم ترتيب الدمج للـ Dendrogram (الشريحة 6)",
      givenEn: "Consider the 4 objects from Slide 6's Dendrogram: x, y, z, w placed on a 1D axis at coordinates x = 1, y = 2, z = 4, w = 8 using Euclidean distance d(a, b) = |a − b| and Single-Linkage cluster distance D(C_1, C_2) = min_{a ∈ C_1, b ∈ C_2} d(a, b).",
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
          labelEn: "Single-Linkage Inter-Cluster Distance",
          math: "D(C_1, C_2) = min_{a ∈ C_1, b ∈ C_2} d(a, b),    d(a, b) = |a − b|",
          latex: "D(C_1, C_2) = \\min_{a \\in C_1,\\, b \\in C_2} d(a, b), \\qquad d(a, b) = |a - b|",
          noteAr: "المسافة بين مجموعتين في `Single-Linkage` هي أقصر مسافة بين أي عنصر من الأولى وأي عنصر من الثانية."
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
        overview: "الشريحة `6` بتعرض `Dendrogram` فيه الكائنات `x, y, z, w` وسهمين متعاكسين (`Agglomerative` لفوق و `Divisive` لتحت). المثال ده بيوريك بالأرقام إزاي نفس الشجرة بتتكون خطوة بخطوة.",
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
        overview: "الشرائح `7–15` بتشكل قلب المحاضرة الثانية: جدول المرحلة ومدخلها ومخرجها ومكانها جوه المخطط الرسمي، مع المثال الرقمي لـ `Feature Selection`.",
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
      shortLabelAr: "تقسيم 80/20 ومراجعة كود lab1_setup.py",
      titleEn: "Train/Test Split (80% / 20%), Project Stack & Environment Script Analysis",
      titleAr: "حساب تقسيم 80/20 على 1,000 صورة رقم مكتوب باليد وتحليل كود lab1_setup.py (الشرائح 16–27)",
      givenEn: "Combine Slide 17's 80% / 20% Train/Test split rule with Slide 21's practical task dataset of N = 1,000 labeled handwritten digit images, and verify the exact project directory structure (Slide 26) and 'lab1_setup.py' environment check script (Slide 27).",
      requiredEn: "1) Calculate exact Training Data and Testing Data counts for N = 1,000 labeled images under the 80/20 split. 2) Map the 5 imported items in lab1_setup.py to their aliases, roles, and printed output values (noting which library version is NOT printed).",
      dataBlocks: [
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
          titleEn: "Step 2: Verify Project Loop & Folder Structure (Slides 18, 25–26)",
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
        overview: "المثال ده بيربط الشرائح العملية `16–27` ببعض في ورقة كشكول واحدة: حساب تقسيم البيانات، حلقة المشروع الرباعية، هيكل المجلد، وجدول استيرادات وإصدارات `lab1_setup.py`.",
        steps: [
          "الخطوة 1: تطبيق نسبة `80% / 20%` المذكورة في `Slide 17` على الـ `1,000` صورة المذكورة في `Slide 21` يطلع `800` للتعلّم و `200` للاختبار العادل.",
          "الخطوة 2: راجع أمر `python --version` (`python` لاستدعاء المفسّر و `--version` لطباعة الإصدار) ومجلد `PR_Course/Lab_01/main.py`.",
          "الخطوة 3: في جدول `lab1_setup.py` ركّز على نقطتين مهمتين للامتحان: اسم استيراد `Scikit-learn` هو `sklearn`، و `matplotlib.pyplot as plt` مستوردة لكن لم يُطبع إصدارها!"
        ],
        examTip: "تذكّر أن مشروع المادة يتبنّى التدرّج عبر `14 labs` باستخدام بيانات `MNIST` من `Kaggle`، وأن سؤال `Slide 21` جوابه الصحيح `A`: يتعلم الحاسوب الأنماط لكنه لا يضمن دقة مثالية على كل صورة غير مرئية."
      }
    }
  ]
});
