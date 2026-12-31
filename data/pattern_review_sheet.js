/* ============================================================================
   Pattern Recognition (BIT482) — Review Sheet (Questions & Practice Problems)
   Solved strictly from official lectures & labs (Lec 01 – Lec 09, Lab 08–09)
   ============================================================================ */

window.registerSheet('pattern', {
  subjectId: 'pattern',
  id: 'pattern-review-sheet',
  pdfId: 'pattern-review-sheet',
  titleEn: 'Pattern Recognition — Review Sheet (19 Questions)',
  titleAr: 'شيت المراجعة الشامل محلول بالكامل من المحاضرات (19 سؤالاً)',
  subtitleAr: 'Pattern Recognition · BIT482 · شيت المراجعة الرسمي (نظري + مسائل بالكشكول + كشف والتعرف على الوجوه)',
  parts: [
    { id: 'all', labelAr: 'الكل (19 سؤالاً)' },
    { id: 'part1', labelAr: 'الجزء الأول: أسئلة نظرية (1 – 7)' },
    { id: 'part2', labelAr: 'الجزء الثاني: مسائل بالكشكول (8 – 17)' },
    { id: 'part3', labelAr: 'الجزء الثالث: كشف والتعرف على الوجوه (18 – 19)' }
  ],
  questions: [
    /* =======================================================================
       PART I: CONCEPTUAL QUESTIONS (Q1 – Q7)
       ======================================================================= */
    {
      id: 'pr-sh-q1',
      num: 1,
      part: 'part1',
      partLabelAr: 'الجزء الأول · أسئلة نظرية',
      shortLabelAr: 'مراحل نظام التصنيف',
      titleEn: 'Briefly describe the main stages of a typical pattern recognition process, from data acquisition to the final decision.',
      titleAr: 'اشرح باختصار المراحل الأساسية لعملية التعرف على الأنماط من جمع البيانات حتى القرار النهائي',
      slideRef: 'Lecture 01 · Slides 9–13 & Lecture 02 · Slides 9–15',
      blocks: [
        {
          type: 'list',
          ordered: true,
          titleEn: 'Main Stages of a Pattern Recognition System (General Classification Pipeline):',
          items: [
            {
              leadEn: 'Data Acquisition / Sensing:',
              textEn: 'Captures physical signals from the real-world environment and converts them into raw digital data using sensors (e.g., cameras, microphones, scanners).'
            },
            {
              leadEn: 'Pre-processing:',
              textEn: 'Cleans, normalizes, and enhances the raw digital data to reduce noise and artifacts (e.g., noise filtering, resizing, grayscale conversion, contrast normalization, deskewing).'
            },
            {
              leadEn: 'Segmentation:',
              textEn: 'Partitions the preprocessed data into meaningful components or regions of interest (ROI) by isolating target objects from the background (e.g., isolating individual digits or cropping detected faces).'
            },
            {
              leadEn: 'Feature Extraction:',
              textEn: 'Converts each segmented object into a compact, discriminative numerical feature vector representing key characteristics (e.g., pixel intensities, edges, texture, shape, or PCA components).'
            },
            {
              leadEn: 'Feature Selection (Dimensionality Reduction):',
              textEn: 'Selects the most informative subset of features and removes redundant or irrelevant ones to improve efficiency and generalization.'
            },
            {
              leadEn: 'Training / Learning (Model Building):',
              textEn: 'Uses labeled (or unlabeled) training feature vectors to learn class patterns and estimate model parameters (e.g., Bayes, KNN, Perceptron, SVM).'
            },
            {
              leadEn: 'Classification / Recognition:',
              textEn: 'Feeds the new sample’s feature vector into the trained classifier to assign it to one of the known classes (or to a "reject / unknown" class when ambiguous).'
            },
            {
              leadEn: 'Post-processing:',
              textEn: 'Refines the raw classifier output using context, domain constraints, or rejection thresholds (e.g., spell-checking recognized text or verifying face distance thresholds).'
            },
            {
              leadEn: 'Decision:',
              textEn: 'Produces the final actionable output or system action based on the refined classification result and decision costs (e.g., recording attendance or flagging a defective product).'
            }
          ]
        }
      ],
      detailExplainAr: {
        summary: 'السؤال الأول يطلب تسلسل مراحل نظام التعرف على الأنماط بالترتيب المنطقي من لحظة التقاط الإشارة الخام وحتى اتخاذ القرار النهائي، وهو يجمع بين المخطط التساعي في المحاضرة الأولى (`Lec 01 · Slides 9–13`) والملخص التطبيقي في المحاضرة الثانية (`Lec 02 · Slides 9–15`).',
        points: [
          'احفظها كسلسلة متتابعة كل مرحلة بتسلّم مخرجاتها للمرحلة اللي بعدها: (1) التقاط البيانات بالحساسات `Data Acquisition` ← (2) التنظيف والتنقية `Pre-processing` ← (3) فصل الكائن عن الخلفية `Segmentation` ← (4) تحويله لأرقام مميزة `Feature Extraction` ← (5) اختيار أهم الخصائص `Feature Selection`.',
          'بعد تجهيز متجه الخصائص ندخل مرحلة الذكاء والتصنيف: (6) تدريب النموذج `Training/Learning` ← (7) تصنيف النمط الجديد `Classification` ← (8) التنقيح باستخدام السياق أو عتبة الرفض `Post-processing` ← (9) القرار النهائي والتنفيذ `Decision`.'
        ],
        examTip: 'لو كتبت المراحل بالترتيب مع جملة تعريفية قصيرة ومثال سريع لكل مرحلة زي اللي فوق بتضمن الدرجة الكاملة حتى لو المصحح بيراجع بنظام الـ 7 مراحل (`Lec 02`) أو الـ 9 مراحل (`Lec 01`).'
      }
    },
    {
      id: 'pr-sh-q2',
      num: 2,
      part: 'part1',
      partLabelAr: 'الجزء الأول · أسئلة نظرية',
      shortLabelAr: 'المقارنات الخمسة',
      titleEn: 'Differentiate between each of the following pairs: (1) Feature selection vs. feature extraction, (2) Supervised vs. unsupervised learning, (3) Bayes’ theorem vs. Naive Bayes classifier, (4) KNN vs. K-means clustering, (5) Precision, recall, accuracy, and F1-score.',
      titleAr: 'فرّق بين الأزواج الخمسة الأساسية في المنهج بوضوح ومقارنة منظمة',
      slideRef: 'Lec 01 (S26, S30–33), Lec 03–04, Lec 05 (S11–12, S22), Lec 08–09 (S7, S35, S85)',
      blocks: [
        {
          type: 'table',
          titleEn: '1) Feature Selection vs. Feature Extraction (Lec 01 · S26 & Lec 08–09 · S35)',
          headers: ['Criterion', 'Feature Selection', 'Feature Extraction'],
          rows: [
            ['Core Mechanism', 'Selects a subset (d′ < d) of the original features without changing their physical meaning.', 'Transforms/projects original features into a new lower-dimensional subspace via functional mappings.'],
            ['Output Features', 'Original variables kept as-is (easy to interpret).', 'Newly created combined features (e.g., principal components).'],
            ['Examples / Methods', 'Filter, Wrapper, and Embedded methods (e.g., selecting 100 pixels out of 10,304).', 'PCA (Principal Component Analysis), LDA (Linear Discriminant Analysis) (e.g., 784 pixels → 20 components).']
          ]
        },
        {
          type: 'table',
          titleEn: '2) Supervised Learning vs. Unsupervised Learning (Lec 01 · S30–33 & Lec 08–09 · S7)',
          headers: ['Criterion', 'Supervised Learning', 'Unsupervised Learning'],
          rows: [
            ['Training Data', 'Labeled data (inputs X paired with known target labels y).', 'Unlabeled data (inputs X only; no class labels).'],
            ['Feedback & Goal', 'Uses target/error feedback to learn an input-to-output mapping for classification or regression.', 'No teacher/error feedback; discovers hidden structure by grouping similar data into disjoint clusters.'],
            ['Course Examples', 'Naive Bayes, KNN, Perceptron, SVM (e.g., recognizing 40 labeled students).', 'K-Means clustering, PCA (e.g., grouping face images without identity labels).']
          ]
        },
        {
          type: 'table',
          titleEn: '3) Bayes’ Theorem vs. Naive Bayes Classifier (Lec 03 · S16–24 & Lec 04 · S3–6)',
          headers: ['Criterion', 'Bayes’ Theorem', 'Naive Bayes Classifier'],
          rows: [
            ['Nature', 'A fundamental mathematical law in probability theory for updating prior belief using observed evidence.', 'A practical supervised classification algorithm built on top of Bayes’ theorem.'],
            ['Formula / Assumption', 'Exact rule: P(Cᵢ | X) = [P(X | Cᵢ) · P(Cᵢ)] / P(X) with no independence assumption required.', 'Makes the "naive" assumption that all features x₁, …, xₙ are conditionally independent given the class: P(X | Cᵢ) = ∏ P(xⱼ | Cᵢ).'],
            ['Usage', 'Computes exact posterior probabilities when joint likelihood P(X | Cᵢ) is known.', 'Classifies multi-feature samples fast by picking Ĉ = arg max P(Cᵢ) ∏ P(xⱼ | Cᵢ) (often with Laplace smoothing or Gaussian PDF).']
          ]
        },
        {
          type: 'table',
          titleEn: '4) K-Nearest Neighbors (KNN) vs. K-Means Clustering (Lec 05 · S11–12 & Lec 08–09 · S7, Lab 9)',
          headers: ['Criterion', 'K-Nearest Neighbors (KNN)', 'K-Means Clustering'],
          rows: [
            ['Learning Paradigm', 'Supervised learning (requires labeled training data).', 'Unsupervised learning (works on unlabeled data).'],
            ['Task', 'Classification (or regression) of a new sample.', 'Clustering: partitioning data into K disjoint groups.'],
            ['Meaning of K', 'Number of closest labeled training neighbors used for majority voting.', 'Number of clusters (and centroids) to partition the dataset into.'],
            ['Training Behavior', 'Lazy / instance-based learning (stores all training samples; computation happens at test time).', 'Iterative learning (updates K cluster centroids until convergence).']
          ]
        },
        {
          type: 'table',
          titleEn: '5) Precision, Recall, Accuracy, and F1-Score (Lec 05 · S22 & Lec 08–09 · S85)',
          headers: ['Metric', 'Formula', 'What It Measures'],
          rows: [
            ['Accuracy', '(TP + TN) / (TP + TN + FP + FN)', 'Overall fraction of all predictions that are correct (can mislead on imbalanced classes).'],
            ['Precision', 'TP / (TP + FP)', 'Of all samples predicted as positive, how many are truly positive (penalizes false positives).'],
            ['Recall', 'TP / (TP + FN)', 'Of all actual positive samples, how many were correctly detected (penalizes false negatives).'],
            ['F1-Score', '2 × (Precision × Recall) / (Precision + Recall)', 'Harmonic mean balancing Precision and Recall into one score (high only when both are high).']
          ]
        },
        {
          type: 'formula',
          titleEn: 'Classification Evaluation Formulas (Lec 05 · Slide 22)',
          formula: 'Accuracy = (TP+TN)/Total,  Precision = TP/(TP+FP),  Recall = TP/(TP+FN),  F1 = 2·(P·R)/(P+R)',
          latex: '\\text{Accuracy} = \\frac{TP + TN}{TP + TN + FP + FN}, \\quad \\text{Precision} = \\frac{TP}{TP + FP}, \\quad \\text{Recall} = \\frac{TP}{TP + FN}, \\quad F_1 = 2\\,\\frac{\\text{Precision} \\times \\text{Recall}}{\\text{Precision} + \\text{Recall}}'
        }
      ],
      detailExplainAr: {
        summary: 'السؤال الثاني بيلمّ أهم خمس مقارنات في المنهج كله؛ وكل مقارنة فيهم منظمة في جدول مباشر وسهل الحفظ من سلايدز المحاضرات.',
        points: [
          '1) `Feature Selection` بيختار جزءاً من الخصائص الأصلية كما هي (`Filter / Wrapper / Embedded`)، بينما `Feature Extraction` بيحوّل الخصائص الأصلية لخصائص جديدة أقل عدداً (`PCA / LDA`).',
          '2) `Supervised` بيتعلّم من بيانات مصنّفة بـ `Labels` (زي `SVM, KNN, Naive Bayes`)، بينما `Unsupervised` بيتعامل مع بيانات غير مصنّفة لاكتشاف التجمعات (زي `K-Means`).',
          '3) `Bayes’ Theorem` قانون احتمالي عام دقيق بدون أي افتراضات، أما `Naive Bayes` فهو مصنّف يطبّق قانون بايز مع افتراض تبسيطي أن الخصائص مستقلة شرطياً عند معرفة الفئة `Conditionally Independent`.',
          '4) فرق مهم جداً: في `KNN` الحرف `K` هو عدد الجيران الأقرب للتصويت (تعلّم موجّه وكسول `Lazy`)، أما في `K-Means` الحرف `K` هو عدد المجموعات/المراكز `Clusters` (تعلّم غير موجّه وتكراري).',
          '5) مقاييس التقييم الأربعة: `Accuracy` نسبة الصح الكلية، `Precision` دقة التوقعات الإيجابية (`TP/(TP+FP)`)، `Recall` تغطية الإيجابيات الحقيقية (`TP/(TP+FN)`)، و `F1-Score` المتوسط التوافقي بينهما.'
        ],
        examTip: 'في الامتحان ارسم جدولاً صغيراً من عمودين لكل مقارنة واكتب القوانين الأربعة كاملة في النقطة الخامسة — الجدول بيخلي إجابتك منظمة وبتاخد الدرجة الكاملة فوراً.'
      }
    },
    {
      id: 'pr-sh-q3',
      num: 3,
      part: 'part1',
      partLabelAr: 'الجزء الأول · أسئلة نظرية',
      shortLabelAr: 'متغيرات SVM و C و GridSearchCV',
      titleEn: 'In Support Vector Machines (SVM), explain the roles of (a) slack variables (ξᵢ), (b) the regularization parameter C, and (c) GridSearchCV.',
      titleAr: 'في آلات المتجهات الداعمة SVM اشرح دور متغيرات التراخي ξᵢ ومعامل التنظيم C وأداة GridSearchCV',
      slideRef: 'Lecture 06–07 · Slides 37–40 & 54–56',
      blocks: [
        {
          type: 'definition',
          titleEn: '(a) Slack Variables (ξᵢ ≥ 0) — Soft-Margin SVM (Slide 38)',
          textEn: 'Real-world data often contains noise, outliers, or overlapping classes so a Hard-Margin SVM becomes infeasible. Slack variables ξᵢ ≥ 0 relax the strict margin constraints to yᵢ(wᵀxᵢ + b) ≥ 1 − ξᵢ, measuring how much each training sample violates the margin.'
        },
        {
          type: 'list',
          titleEn: 'Interpretation of Slack Variable Values (Slide 38):',
          items: [
            { leadEn: 'ξᵢ = 0:', textEn: 'The point is correctly classified and lies on or outside the margin.' },
            { leadEn: '0 < ξᵢ < 1:', textEn: 'The point lies inside the margin but is still on the correct side of the decision boundary.' },
            { leadEn: 'ξᵢ ≥ 1:', textEn: 'The point is on the wrong side of the decision boundary (misclassified).' }
          ]
        },
        {
          type: 'formula',
          titleEn: 'Soft-Margin SVM Objective Function (Slide 38)',
          formula: 'Minimize (1/2)||w||² + C Σ ξᵢ   subject to   yᵢ(wᵀxᵢ + b) ≥ 1 − ξᵢ,  ξᵢ ≥ 0',
          latex: '\\min_{w, b, \\xi}\\; \\frac{1}{2}\\|w\\|^2 + C\\sum_{i=1}^{n} \\xi_i \\qquad \\text{subject to}\\quad y_i(w^T x_i + b) \\ge 1 - \\xi_i,\\;\\; \\xi_i \\ge 0'
        },
        {
          type: 'definition',
          titleEn: '(b) Regularization Parameter C (Slide 39)',
          textEn: 'C is a user-chosen hyperparameter that controls the trade-off between maximizing the margin width (minimizing ||w||²) and minimizing classification errors (penalizing Σ ξᵢ).'
        },
        {
          type: 'table',
          titleEn: 'Large C vs. Small C Trade-off (Slide 39):',
          headers: ['Large C (Weak Regularization)', 'Small C (Strong Regularization)'],
          rows: [
            ['High penalty for misclassification.', 'Low penalty for misclassification.'],
            ['Tries hard to classify every training point correctly.', 'Allows more margin violations / misclassifications.'],
            ['Narrow margin → higher risk of overfitting.', 'Wide margin → smoother boundary & better generalization.'],
            ['Sensitive to noise and outliers.', 'Robust to noise and outliers.']
          ]
        },
        {
          type: 'definition',
          titleEn: '(c) GridSearchCV (Slides 54–56)',
          textEn: 'GridSearchCV is a systematic hyperparameter-tuning technique in scikit-learn that exhaustively tests all combinations in a defined parameter grid (e.g., values of C, gamma, and kernel), evaluates each combination via k-fold cross-validation on the training set, selects the combination with the highest average validation score, and refits the best model on the full training set (refit=True).'
        }
      ],
      detailExplainAr: {
        summary: 'السؤال الثالث بيشرح الركائز التلاتة لـ `Soft-Margin SVM` عملياً من المحاضرة 6–7 (`Slides 38–39 & 54–56`).',
        points: [
          '(a) متغير التراخي `ξᵢ` (سلاك): لما البيانات الحقيقية يكون فيها ضوضاء وتداخل، بنسمح لبعض النقط تدخل جوه الهامش أو تُصنَّف غلط بمقدار مخالفة `ξᵢ ≥ 0`: لو `0` يبقى تمام برّه الهامش، بين `0` و `1` جوه الهامش لكنه لسه متصنّف صح، و `≥ 1` متصنّف غلط.',
          '(b) معامل التنظيم `C`: هو «الميزان» بين اتساع الهامش وعقوبة الأخطاء. افتكر تشبيه الدكتور في `Slide 39`: الـ `Large C` زي مدرّس شديد بيعاقب على كل غلطة فيضيّق الهامش ويعرضك للـ `Overfitting`، والـ `Small C` زي مدرّس مرن بيركز على الصورة العامة فيوسّع الهامش ويعطي تعميماً أفضل.',
          '(c) أداة `GridSearchCV`: بدل ما نخمّن قيم `C` و `gamma` و `kernel` عشوائياً، بتجرّب كل التوليفات الممكنة وتقيّم كل واحدة بـ `K-Fold Cross-Validation` وتختار أفضل توليفة وتعيد تدريب النموذج الأفضل على بيانات التدريب كلها.'
        ],
        examTip: 'احفظ الحالات التلاتة لقيمة `ξᵢ` ومعادلة الـ `Soft-Margin` (`½||w||² + C Σξᵢ`) لأنها أساسية جداً في أي سؤال عن `SVM`.'
      }
    },
    {
      id: 'pr-sh-q4',
      num: 4,
      part: 'part1',
      partLabelAr: 'الجزء الأول · أسئلة نظرية',
      shortLabelAr: 'مقارنة دوال النواة Kernels',
      titleEn: 'Compare the main kernel functions used in SVM. Briefly describe the characteristics and typical use of the linear, polynomial, radial basis function (RBF), and sigmoid kernels.',
      titleAr: 'قارن بين دوال النواة الأربعة في SVM من حيث المعادلة والخصائص والاستخدام النموذجي',
      slideRef: 'Lecture 06–07 · Slides 44–47',
      blocks: [
        {
          type: 'definition',
          titleEn: 'The Kernel Trick Concept (Slide 44)',
          textEn: 'A kernel function K(xᵢ, xⱼ) = φ(xᵢ)ᵀφ(xⱼ) computes the dot product in a higher-dimensional feature space without explicitly computing the mapping φ(x), enabling SVM to learn non-linear decision boundaries efficiently.'
        },
        {
          type: 'table',
          titleEn: 'Comparison of the Four Main SVM Kernel Functions (Slide 46):',
          headers: ['Kernel', 'Formula', 'Characteristics', 'Typical Use Case'],
          rows: [
            ['Linear', 'K(xᵢ, xⱼ) = xᵢᵀxⱼ', 'Produces a straight hyperplane in original feature space; fast with no extra kernel hyperparameters.', 'Linearly separable data and very high-dimensional sparse data (e.g., text classification).'],
            ['Polynomial', 'K(xᵢ, xⱼ) = (xᵢᵀxⱼ + c)ᵈ', 'Captures feature interactions up to degree d; produces curved polynomial boundaries.', 'Curved boundaries and image processing tasks where polynomial relationships exist.'],
            ['RBF (Gaussian)', 'K(xᵢ, xⱼ) = exp(−γ ||xᵢ − xⱼ||²)', 'Measures local similarity (close → 1, far → 0); γ controls influence radius (large γ → complex/overfit, small γ → smooth/underfit).', 'Default & most popular choice for complex, highly non-linear data (e.g., face recognition) with no prior distribution knowledge.'],
            ['Sigmoid', 'K(xᵢ, xⱼ) = tanh(α xᵢᵀxⱼ + c)', 'Uses hyperbolic tangent activation, mimicking a two-layer neural network behavior.', 'Neural-network-like classification tasks (less common than RBF in practice).']
          ]
        },
        {
          type: 'formula',
          titleEn: 'Exact Kernel Formulas (Slide 46)',
          formula: 'Linear: xᵢᵀxⱼ | Poly: (xᵢᵀxⱼ+c)ᵈ | RBF: exp(−γ||xᵢ−xⱼ||²) | Sigmoid: tanh(αxᵢᵀxⱼ+c)',
          latex: '\\begin{aligned} K_{\\text{Linear}}(x_i, x_j) &= x_i^T x_j \\\\ K_{\\text{Poly}}(x_i, x_j) &= (x_i^T x_j + c)^d \\\\ K_{\\text{RBF}}(x_i, x_j) &= \\exp\\!\\left(-\\gamma \\|x_i - x_j\\|^2\\right) \\\\ K_{\\text{Sigmoid}}(x_i, x_j) &= \\tanh\\!\\left(\\alpha\\, x_i^T x_j + c\\right) \\end{aligned}'
        }
      ],
      detailExplainAr: {
        summary: 'السؤال الرابع بيقارن بين الـ 4 دوال نواة `Kernels` الموجودة حرفياً في جدول `Lecture 06–07 · Slide 46`، ووظيفة كل واحدة في حيلة النواة `Kernel Trick`.',
        points: [
          'فكرة الـ `Kernel Trick`: بدل ما نحسب التحويل لبُعد أعلى `φ(x)` بشكل مكلف (أو لا نهائي الأبعاد)، دالة النواة `K(xᵢ, xⱼ)` بتحسب الضرب القياسي في البُعد الأعلى مباشرة من النقط الأصلية.',
          'الـ `Linear` للبيانات القابلة للفصل خطياً، والـ `Polynomial` للحدود المنحنية ومعالجة الصور، والـ `RBF` هو الخيار الافتراضي الأشهر للبيانات غير الخطية المعقدة (ويتحكم فيه معامل `γ`)، والـ `Sigmoid` بيشابه سلوك الشبكات العصبية (`tanh`).'
        ],
        examTip: 'احفظ الجدول بالمعادلات الأربعة وملاحظة `Slide 46`: الـ `RBF` هو الأشهر لأنه يستطيع تقريب أي دالة متصلة دون معرفة مسبقة بتوزيع البيانات.'
      }
    },
    {
      id: 'pr-sh-q5',
      num: 5,
      part: 'part1',
      partLabelAr: 'الجزء الأول · أسئلة نظرية',
      shortLabelAr: 'مميزات وعيوب SVM',
      titleEn: 'List four strengths and four limitations of SVM.',
      titleAr: 'اذكر أربع نقاط قوة وأربع قيود أو نقاط ضعف لخوارزمية SVM',
      slideRef: 'Lecture 06–07 · Slide 50',
      blocks: [
        {
          type: 'table',
          titleEn: 'Four Strengths vs. Four Limitations of SVM (Verbatim from Lecture 06–07 · Slide 50):',
          headers: ['#', 'Strengths of SVM', 'Limitations (Weaknesses) of SVM'],
          rows: [
            ['1', 'Effective in high-dimensional spaces (e.g., face images and text).', 'Memory-intensive because it must store the support vectors.'],
            ['2', 'Robust to overfitting (especially when regularized with a proper C).', 'Sensitive to the choice of kernel function and hyperparameters (C, γ).'],
            ['3', 'Versatile: supports different kernel functions (Linear, Poly, RBF, Sigmoid) for different data types.', 'Slow to train on very large datasets.'],
            ['4', 'Works well even when the number of features exceeds the number of samples (d > N).', 'Does not directly provide probability estimates (requires extra calibration such as Platt scaling).']
          ]
        }
      ],
      detailExplainAr: {
        summary: 'السؤال الخامس مأخوذ حرفياً من جدول `SVM Strengths and Weaknesses` في `Lecture 06–07 · Slide 50` (4 نقاط قوة مقابل 4 نقاط ضعف).',
        points: [
          'نقاط القوة الأربعة: (1) فعّال جداً في الأبعاد العالية زي صور الوجوه، (2) مقاوم للـ `Overfitting` خاصة مع ضبط `C`، (3) مرن بفضل تنوّع دوال النواة `Kernels`، (4) يعمل بكفاءة حتى لو عدد الخصائص أكبر من عدد العينات (`d > N`).',
          'القيود الأربعة: (1) يستهلك ذاكرة لتخزين المتجهات الداعمة `Support Vectors`، (2) حساس لاختيار الـ `Kernel` والمعاملات الفائقة (`C, γ`)، (3) بطيء في التدريب على مجموعات البيانات الضخمة جداً، (4) لا يُخرج احتمالات مباشرة (يحتاج خطوة إضافية مثل `Platt scaling`).'
        ],
        examTip: 'سؤال مضمون 100% من `Slide 50` — احفظ الـ 4 نقاط قوة والـ 4 قيود كما هي في الجدول.'
      }
    },
    {
      id: 'pr-sh-q6',
      num: 6,
      part: 'part1',
      partLabelAr: 'الجزء الأول · أسئلة نظرية',
      shortLabelAr: 'تقنيات تقليص الخصائص وأهميتها',
      titleEn: 'List the main feature-reduction techniques and briefly explain the purpose of feature reduction.',
      titleAr: 'اذكر التقنيات الرئيسية لتقليص الخصائص واشرح باختصار الغرض منها',
      slideRef: 'Lecture 01 · Slides 23–27 & Lecture 08–09 · Slides 35–43',
      blocks: [
        {
          type: 'list',
          ordered: true,
          titleEn: 'Main Feature-Reduction Techniques (Two Primary Families — Lec 01 · Slides 26–27):',
          items: [
            {
              leadEn: 'Feature Selection (keeps a subset d′ < d of original features):',
              textEn: 'Includes Filter methods (statistical ranking independent of classifier), Wrapper methods (evaluating feature subsets with a specific classifier), and Embedded methods (selection built directly into model training).'
            },
            {
              leadEn: 'Feature Extraction (projects data into a new lower-dimensional subspace):',
              textEn: 'Includes Principal Component Analysis (PCA — unsupervised, preserves maximum data variance/information for dimensionality reduction and visualization) and Linear Discriminant Analysis (LDA — supervised, maximizes between-class separation while minimizing within-class variation).'
            }
          ]
        },
        {
          type: 'list',
          titleEn: 'Purpose of Feature Reduction (Lec 01 · Slides 23–25 & Lec 08–09 · Slide 37):',
          items: [
            'Combat the Curse of Dimensionality: avoids exponential feature-space growth and data sparsity when dimensions are high.',
            'Remove redundant and irrelevant features: eliminates noisy or duplicated dimensions (e.g., reducing 10,304 face pixels to 100 PCA components).',
            'Reduce computational and storage overhead: speeds up model training and prediction while lowering memory requirements.',
            'Prevent overfitting and improve generalization: simpler, cleaner feature spaces help classifiers generalize better to unseen test samples.',
            'Enable visualization: projecting high-dimensional data into 2D or 3D makes patterns easier to inspect.'
          ]
        }
      ],
      detailExplainAr: {
        summary: 'السؤال السادس بيجمع بين عائلتَي تقليص الخصائص (`Feature Selection` و `Feature Extraction`) والأهداف العملية لتقليص الأبعاد من `Lec 01 · Slides 23–27` ومشروع الوجوه في `Lec 08–09`.',
        points: [
          'التقنيات تنقسم إلى عائلتين أساسيتين: (1) `Feature Selection` ويشمل `Filter` و `Wrapper` و `Embedded`، و (2) `Feature Extraction` وأشهر تقنياته `PCA` (غير موجّهة لحفظ أكبر تباين) و `LDA` (موجّهة لتعظيم الفصل بين الفئات).',
          'الغرض الرئيسي من تقليص الخصائص: تفادي لعنة الأبعاد `Curse of Dimensionality`، إزالة الخصائص المكررة وغير المفيدة، تقليل وقت التدريب واستهلاك الذاكرة، تقليل الـ `Overfitting` وتحسين التعميم، وتسهيل التصور البصري.'
        ],
        examTip: 'اذكر العائلتين (`Feature Selection`: Filter/Wrapper/Embedded و `Feature Extraction`: PCA/LDA) مع الـ 5 أغراض عشان تغطي كل نقطة في نموذج الإجابة.'
      }
    },
    {
      id: 'pr-sh-q7',
      num: 7,
      part: 'part1',
      partLabelAr: 'الجزء الأول · أسئلة نظرية',
      shortLabelAr: 'مصفوفة الالتباس Confusion Matrix',
      titleEn: 'What is a confusion matrix? Explain how it is used to evaluate a classification model.',
      titleAr: 'ما هي مصفوفة الالتباس وكيف تُستخدم في تقييم نموذج التصنيف؟',
      slideRef: 'Lecture 08–09 · Slides 86–87 & Lecture 05 · Slide 22',
      blocks: [
        {
          type: 'definition',
          titleEn: 'Definition of Confusion Matrix (Lec 08–09 · Slide 86)',
          textEn: 'A confusion matrix is a tabular performance summary that compares the actual (true) class labels against the predicted class labels produced by a classification model. Rows represent the actual classes and columns represent the predicted classes.'
        },
        {
          type: 'table',
          titleEn: 'Binary Confusion Matrix Structure:',
          headers: ['Actual \\ Predicted', 'Predicted Positive', 'Predicted Negative'],
          rows: [
            ['Actual Positive', 'TP (True Positive — correct)', 'FN (False Negative — missed positive)'],
            ['Actual Negative', 'FP (False Positive — false alarm)', 'TN (True Negative — correct)']
          ]
        },
        {
          type: 'list',
          titleEn: 'How It Is Used to Evaluate a Classification Model (Lec 08–09 · Slides 86–87):',
          items: [
            'Diagonal entries show correct predictions: a strong, high-value main diagonal indicates accurate classification across classes.',
            'Off-diagonal entries reveal exact misclassification patterns: large off-diagonal values expose which specific classes (e.g., two visually similar students) the model confuses with each other.',
            'Computes detailed evaluation metrics beyond overall accuracy: TP, TN, FP, and FN directly yield Accuracy, Precision, Recall, and F1-Score (and Macro F1 for multiclass problems).',
            'Exposes hidden per-class weaknesses: even if overall accuracy is high (e.g., 95%), the confusion matrix reveals if a particular class or minority group is being poorly recognized.'
          ]
        }
      ],
      detailExplainAr: {
        summary: 'السؤال السابع بيشرح مصفوفة الالتباس `Confusion Matrix` من `Lec 08–09 · Slides 86–87`: هي جدول يقارن الفئات الحقيقية `Actual` (الصفوف) بالفئات المتوقعة `Predicted` (الأعمدة).',
        points: [
          'القيم على القطر الرئيسي `Diagonal` تمثل التوقعات الصحيحة (`TP, TN` أو الصور المصنّفة للشخص الصحيح)، وكلما كان القطر قوياً كان النموذج أدق.',
          'القيم خارج القطر الرئيسي `Off-diagonal` تكشف الأخطاء بدقة: أي فئة بالظبط بيلخبط فيها النموذج ومع مين (مثلاً طالبين شبه بعض في مشروع الوجوه).',
          'منها مباشرة نقدر نحسب `Accuracy` و `Precision` و `Recall` و `F1-Score` ونكشف مشاكل أي فئة ضعيفة حتى لو الدقة الإجمالية عالية.'
        ],
        examTip: 'تذكّر دايماً: الصفوف = الحقيقي `Actual`، الأعمدة = المتوقع `Predicted`، القطر = الصح، خارج القطر = الأخطاء والالتباس بين الفئات.'
      }
    },

    /* =======================================================================
       PART II: NUMERICAL AND PROBLEM-SOLVING QUESTIONS (Q8 – Q17 — NOTEBOOK!)
       ======================================================================= */
    {
      id: 'Q8',
      num: 8,
      part: 'part2',
      kind: 'notebook',
      partLabelAr: 'الجزء الثاني · مسائل بالكشكول',
      slideRef: 'Review Sheet Q8 · Lecture 01 Slides 16–18',
      shortLabelAr: 'حجم العينة (N = 1000)',
      titleEn: 'Q8: Finite-Population-Adjusted Sample Size (N = 1,000)',
      titleAr: 'سؤال 8: حساب حجم العينة الممثِّلة لمجتمع محدود (N = 1,000)',
      givenEn: 'A university has a population of N = 1,000 students. Given: margin of error e = 5% (0.05), confidence level = 95% (z = 1.96), and expected proportion p = 0.50 (q = 1 − p = 0.50).',
      requiredEn: 'Calculate the required sample size using the finite-population correction formula.',
      formulas: [
        {
          labelEn: 'Step 1 — Initial Sample Size (Cochran’s Formula — Lec 01 · Slide 16)',
          math: 'n₀ = (z² × p × q) / e²   where q = 1 − p',
          latex: 'n_0 = \\frac{z^2 \\cdot p \\cdot q}{e^2} = \\frac{z^2 \\cdot p(1 - p)}{e^2}',
          noteAr: 'نحسب حجم العينة المبدئي `n₀` أولاً قبل التعديل للمجتمع المحدود.'
        },
        {
          labelEn: 'Step 2 — Finite-Population Correction (Lec 01 · Slide 18)',
          math: 'n = (N × n₀) / (N + n₀ − 1)',
          latex: 'n = \\frac{N \\cdot n_0}{N + n_0 - 1}',
          noteAr: 'نطبّق معادلة التصحيح للمجتمع المحدود `N = 1,000` ثم نقرّب الناتج لأعلى عدد صحيح.'
        }
      ],
      examSteps: [
        {
          titleEn: 'Step 1: Compute the Initial Sample Size n₀',
          textEn: 'Substitute z = 1.96, p = 0.50, q = 0.50, and e = 0.05:',
          math: 'n₀ = (1.96² × 0.50 × 0.50) / 0.05² = (3.8416 × 0.25) / 0.0025 = 0.9604 / 0.0025 = 384.16',
          latex: 'n_0 = \\frac{(1.96)^2 \\times 0.50 \\times 0.50}{(0.05)^2} = \\frac{3.8416 \\times 0.25}{0.0025} = \\frac{0.9604}{0.0025} = 384.16',
          table: null
        },
        {
          titleEn: 'Step 2: Apply Finite-Population Correction for N = 1,000',
          textEn: 'Substitute N = 1,000 and n₀ = 384.16 into the finite-population formula:',
          math: 'n = (1000 × 384.16) / (1000 + 384.16 − 1) = 384,160 / 1383.16 = 277.7408',
          latex: 'n = \\frac{1000 \\times 384.16}{1000 + 384.16 - 1} = \\frac{384{,}160}{1383.16} \\approx 277.74',
          table: null
        },
        {
          titleEn: 'Step 3: Round Up to Whole Students',
          textEn: 'Round up to the next integer to guarantee margin of error ≤ 5%:',
          math: 'n = ⌈277.74⌉ = 278 students',
          latex: 'n = \\lceil 277.74 \\rceil = 278 \\text{ students}',
          table: null
        }
      ],
      finalAnswerEn: 'n₀ = 384.16, and finite-population-adjusted sample size n = 277.74 ≈ 278 students.',
      finalAnswerLatex: 'n_0 = 384.16, \\qquad n = 277.74 \\approx 278\\text{ students}',
      finalAnswerAr: 'حجم العينة المبدئي `n₀ = 384.16`، وبعد التعديل للمجتمع المحدود (`N = 1,000`) يصبح حجم العينة المطلوب `278` طالباً.',
      explanationAr: {
        overview: 'ده نفس مثال المحاضرة الأولى الحرفي (`Lec 01 · Slides 16–18`) بالأرقام نفسها (`N = 1,000`).',
        steps: [
          'نحوّل النسب المئوية لأرقام عشرية (`e = 0.05`، `p = 0.50`، `q = 0.50`) ومعنا `z = 1.96`.',
          'نحسب `n₀ = (1.96² × 0.25) / 0.0025 = 384.16`.',
          'نعوّض في معادلة التصحيح `n = (1000 × 384.16) / (1000 + 384.16 − 1) = 384,160 / 1383.16 = 277.74`، ونقرّبها للأعلى لتصبح `278` طالباً.'
        ],
        examTip: 'استخدم `n₀ = 384.16` الدقيقة في التعويض (لا تقربها قبل الخطوة الثانية) ثم قرّب الناتج النهائي `277.74` للأعلى إلى `278`.'
      }
    },
    {
      id: 'Q9',
      num: 9,
      part: 'part2',
      kind: 'notebook',
      partLabelAr: 'الجزء الثاني · مسائل بالكشكول',
      slideRef: 'Review Sheet Q9 · Lecture 03 Slide 17',
      shortLabelAr: 'نظرية بايز Cat vs Dog',
      titleEn: 'Q9: Bayes’ Theorem — Classifying Cat vs. Dog Given Pointed Ears',
      titleAr: 'سؤال 9: حساب الاحتمال البعدي P(Cat | Pointed Ears) باستخدام نظرية بايز',
      givenEn: 'Classes: C₁ = Cat, C₂ = Dog. Observed feature: X = "pointed ears". Given: P(Cat) = 0.4, P(Dog) = 0.6, P(Pointed Ears | Cat) = 0.8, and P(Pointed Ears | Dog) = 0.3.',
      requiredEn: 'Use Bayes’ theorem to calculate P(Cat | Pointed Ears) (and state the predicted class).',
      formulas: [
        {
          labelEn: 'Total Probability Rule (Evidence P(X) — Lec 03 · Slides 17–18)',
          math: 'P(X) = P(X | Cat)·P(Cat) + P(X | Dog)·P(Dog)',
          latex: 'P(X) = P(X \\mid \\text{Cat})\\,P(\\text{Cat}) + P(X \\mid \\text{Dog})\\,P(\\text{Dog})',
          noteAr: 'احتمال ظهور الخاصية «أذنان مدببتان» في جميع الصور (قطط + كلاب).'
        },
        {
          labelEn: 'Bayes’ Theorem (Posterior Probability — Lec 03 · Slide 16)',
          math: 'P(Cat | X) = [P(X | Cat) × P(Cat)] / P(X)',
          latex: 'P(\\text{Cat} \\mid X) = \\frac{P(X \\mid \\text{Cat})\\,P(\\text{Cat})}{P(X)}',
          noteAr: 'البسط هو حاصل ضرب الاحتمال الشرطي `Likelihood` في الاحتمال المسبق `Prior`، والمقام هو `Evidence`.'
        }
      ],
      examSteps: [
        {
          titleEn: 'Step 1: Calculate the Evidence P(Pointed Ears) Using the Total Probability Rule',
          textEn: 'Sum the weighted likelihoods across both mutually exclusive classes:',
          math: 'P(Pointed Ears) = (0.8 × 0.4) + (0.3 × 0.6) = 0.32 + 0.18 = 0.50',
          latex: 'P(\\text{Pointed Ears}) = (0.8)(0.4) + (0.3)(0.6) = 0.32 + 0.18 = 0.50',
          table: null
        },
        {
          titleEn: 'Step 2: Apply Bayes’ Theorem to Compute P(Cat | Pointed Ears)',
          textEn: 'Divide the Cat numerator by the total evidence P(Pointed Ears) = 0.50:',
          math: 'P(Cat | Pointed Ears) = (0.8 × 0.4) / 0.50 = 0.32 / 0.50 = 0.64 (64%)',
          latex: 'P(\\text{Cat} \\mid \\text{Pointed Ears}) = \\frac{0.8 \\times 0.4}{0.50} = \\frac{0.32}{0.50} = 0.64',
          table: null
        },
        {
          titleEn: 'Step 3: Check Complement P(Dog | Pointed Ears) & Classification Decision',
          textEn: 'Compute the posterior for Dog to confirm the decision:',
          math: 'P(Dog | Pointed Ears) = (0.3 × 0.6) / 0.50 = 0.18 / 0.50 = 0.36  ⇒  0.64 > 0.36 ⇒ Predict Cat',
          latex: 'P(\\text{Dog} \\mid \\text{Pointed Ears}) = \\frac{0.18}{0.50} = 0.36 \\implies \\text{Predict } \\mathbf{Cat}\\;(0.64 > 0.36)',
          table: null
        }
      ],
      finalAnswerEn: 'P(Cat | Pointed Ears) = 0.64 (64%), P(Dog | Pointed Ears) = 0.36 (36%) → Predicted Class: Cat.',
      finalAnswerLatex: 'P(\\text{Cat} \\mid \\text{Pointed Ears}) = 0.64 \\;(64\\%), \\qquad \\text{Predicted Class: } \\mathbf{Cat}',
      finalAnswerAr: 'احتمال أن الصورة لقطة بشرط وجود أذنين مدببتين هو `0.64` (`64%`) مقابل `0.36` للكلب، إذن المصنّف يختار الفئة `Cat`.',
      explanationAr: {
        overview: 'المثال ده مطابق حرفياً لمثال المحاضرة الثالثة (`Lec 03 · Slide 17`) ويوضح إزاي الدليل الجديد (`Pointed Ears`) بيغيّر قناعتنا من الاحتمال المسبق `Prior` (`0.4` للقطة أقل من `0.6` للكلب) إلى الاحتمال البعدي `Posterior` (`0.64` للقطة أعلى من `0.36` للكلب)!',
        steps: [
          'نحسب المقام `P(X)` بقاعدة الاحتمال الكلي: `(0.8 × 0.4) + (0.3 × 0.6) = 0.32 + 0.18 = 0.50`.',
          'نقسم بسط القطة `0.32` على `0.50` فيطلع `0.64`، وبسط الكلب `0.18` على `0.50` فيطلع `0.36`.',
          'نتحقق إن المجموع `0.64 + 0.36 = 1.0` بالظبط، ونختار الفئة الأعلى (`Cat`).'
        ],
        examTip: 'تحقق دائماً من صحة حساباتك في مسائل بايز بأن مجموع الاحتمالات البعدية لكل الفئات يساوي `1.0` تماماً!'
      }
    },
    {
      id: 'Q10',
      num: 10,
      part: 'part2',
      kind: 'notebook',
      partLabelAr: 'الجزء الثاني · مسائل بالكشكول',
      slideRef: 'Review Sheet Q10 · Lecture 04 Slides 14 & 22–24',
      shortLabelAr: 'Naive Bayes + تصحيح لابلاس',
      titleEn: 'Q10: Naive Bayes Classification for Outlook = Rainy (Without & With Laplace Correction)',
      titleAr: 'سؤال 10: تصنيف Outlook = Rainy بطريقة Naive Bayes (بدون ومع تصحيح لابلاس)',
      givenEn: 'Training frequency table of 13 total observations (Outlook vs. Play). Test instance: Outlook = Rainy. Note that Count(Rainy, Play = No) = 0 (zero-frequency case).',
      requiredEn: 'Calculate the relevant class probabilities and state the predicted value of Play using Naive Bayes (showing both standard Naive Bayes and Laplace-corrected smoothing per Lecture 04).',
      dataBlocks: [
        {
          type: 'table',
          headers: ['Outlook', 'Play = Yes', 'Play = No', 'Row Total'],
          rows: [
            ['Sunny', '2', '3', '5'],
            ['Overcast', '3', '1', '4'],
            ['Rainy', '4', '0', '4'],
            ['Total', '9', '4', '13']
          ]
        }
      ],
      formulas: [
        {
          labelEn: 'Class Priors & Unsmoothed Likelihoods',
          math: 'P(C) = Count(C) / N,   P(x | C) = Count(x, C) / Count(C)',
          latex: 'P(C) = \\frac{\\text{Count}(C)}{N}, \\qquad P(x \\mid C) = \\frac{\\text{Count}(x, C)}{\\text{Count}(C)}',
          noteAr: 'لاحظ أن `Count(Rainy, No) = 0` مما يعطي احتمالاً صفرياً في الطريقة المباشرة.'
        },
        {
          labelEn: 'Laplace-Corrected Likelihood (K = 3 Outlook values — Lec 04 · Slides 14 & 22–23)',
          math: 'P_Laplace(x | C) = [Count(x, C) + 1] / [Count(C) + K],   K = 3',
          latex: 'P_{\\text{Laplace}}(x \\mid C) = \\frac{\\text{Count}(x, C) + 1}{\\text{Count}(C) + K}, \\qquad K = 3',
          noteAr: 'نضيف `+1` في البسط و `+K` في المقام (`K = 3`: Sunny, Overcast, Rainy) لتجنّب الاحتمال الصفري.'
        }
      ],
      examSteps: [
        {
          titleEn: 'Step 1: Compute Totals and Class Prior Probabilities (N = 13)',
          textEn: 'Sum each column: Count(Yes) = 2 + 3 + 4 = 9, Count(No) = 3 + 1 + 0 = 4, Total N = 13.',
          math: 'P(Yes) = 9/13 ≈ 0.6923,    P(No) = 4/13 ≈ 0.3077',
          latex: 'P(\\text{Yes}) = \\frac{9}{13} \\approx 0.6923, \\qquad P(\\text{No}) = \\frac{4}{13} \\approx 0.3077',
          table: null
        },
        {
          titleEn: 'Step 2: Standard Naive Bayes (Without Laplace Smoothing)',
          textEn: 'Compute likelihoods and posterior scores directly from the table:',
          math: 'P(Rainy|Yes) = 4/9 ≈ 0.4444 ⇒ Score(Yes) = (9/13)(4/9) = 4/13 ≈ 0.3077  |  P(Rainy|No) = 0/4 = 0 ⇒ Score(No) = 0  ⇒  P(Yes|Rainy) = 1.0, P(No|Rainy) = 0.0',
          latex: '\\begin{aligned} P(\\text{Rainy} \\mid \\text{Yes}) &= \\frac{4}{9} \\approx 0.4444 \\implies \\text{Score}(\\text{Yes}) = \\frac{9}{13} \\times \\frac{4}{9} = \\frac{4}{13} \\approx 0.3077 \\\\ P(\\text{Rainy} \\mid \\text{No}) &= \\frac{0}{4} = 0 \\implies \\text{Score}(\\text{No}) = \\frac{4}{13} \\times 0 = 0 \\\\ \\Rightarrow P(\\text{Yes} \\mid \\text{Rainy}) &= 1.0, \\quad P(\\text{No} \\mid \\text{Rainy}) = 0.0 \\end{aligned}',
          table: null
        },
        {
          titleEn: 'Step 3: Naive Bayes with Laplace Correction (K = 3, Recommended — Lec 04 · Slides 22–24)',
          textEn: 'Because Count(Rainy, No) = 0 causes a zero probability, apply Laplace add-1 smoothing with K = 3 possible Outlook values:',
          math: 'P_Lap(Rainy|Yes) = (4+1)/(9+3) = 5/12 ≈ 0.4167  |  P_Lap(Rainy|No) = (0+1)/(4+3) = 1/7 ≈ 0.1429',
          latex: 'P_{\\text{Lap}}(\\text{Rainy} \\mid \\text{Yes}) = \\frac{4 + 1}{9 + 3} = \\frac{5}{12} \\approx 0.4167, \\qquad P_{\\text{Lap}}(\\text{Rainy} \\mid \\text{No}) = \\frac{0 + 1}{4 + 3} = \\frac{1}{7} \\approx 0.1429',
          table: null
        },
        {
          titleEn: 'Step 4: Recalculate Scores & Normalize Posteriors (With Laplace)',
          textEn: 'Multiply smoothed likelihoods by priors and normalize so posteriors sum to 1:',
          math: 'Score(Yes) = (9/13)(5/12) = 15/52 ≈ 0.2885;  Score(No) = (4/13)(1/7) = 4/91 ≈ 0.0440;  Total = 0.3324 ⇒ P(Yes|Rainy) ≈ 0.8678, P(No|Rainy) ≈ 0.1322',
          latex: '\\begin{aligned} \\text{Score}(\\text{Yes}) &= \\frac{9}{13} \\times \\frac{5}{12} = \\frac{15}{52} \\approx 0.2885, \\qquad \\text{Score}(\\text{No}) = \\frac{4}{13} \\times \\frac{1}{7} = \\frac{4}{91} \\approx 0.0440 \\\\ P(\\text{Yes} \\mid \\text{Rainy}) &= \\frac{0.2885}{0.2885 + 0.0440} \\approx 0.8678 \\;(86.78\\%) \\\\ P(\\text{No} \\mid \\text{Rainy}) &= \\frac{0.0440}{0.2885 + 0.0440} \\approx 0.1322 \\;(13.22\\%) \\end{aligned}',
          table: {
            type: 'table',
            headers: ['Class', 'Prior P(C)', 'Smoothed P(Rainy|C)', 'Unnormalized Score', 'Normalized Posterior'],
            rows: [
              ['Play = Yes', '9/13 (0.6923)', '5/12 (0.4167)', '0.2885', '0.8678 (86.78%)'],
              ['Play = No', '4/13 (0.3077)', '1/7 (0.1429)', '0.0440', '0.1322 (13.22%)']
            ]
          }
        }
      ],
      finalAnswerEn: 'Predicted Play = Yes (Without Laplace: P(Yes|Rainy) = 1.0, P(No|Rainy) = 0; With Laplace K = 3: P(Yes|Rainy) ≈ 0.8678, P(No|Rainy) ≈ 0.1322).',
      finalAnswerLatex: '\\text{Predicted: } \\mathbf{Play = Yes} \\quad \\bigl(\\text{Laplace: } P(\\text{Yes}\\mid\\text{Rainy}) \\approx 0.8678,\\; P(\\text{No}\\mid\\text{Rainy}) \\approx 0.1322\\bigr)',
      finalAnswerAr: 'في الحالتين (بدون أو مع تصحيح لابلاس) التوقع النهائي هو `Play = Yes`؛ ومع تصحيح لابلاس (`K = 3`) يكون `P(Yes | Rainy) ≈ 86.78%` مقابل `13.22%` لـ `No`.',
      explanationAr: {
        overview: 'خلي بالك من الـ `0` الموجود في خانة `Rainy` تحت `Play = No`! دي نفس فكرة المسألة المحلولة في المحاضرة الرابعة (`Lec 04 · Slides 22–24`) بالظبط: بنحسب الأول بالطريقة العادية ونشير لمشكلة الصفر (`Zero-Frequency`)، وبعدين نطبّق تصحيح لابلاس (`+1` للبسط و `+K = 3` للمقام).',
        steps: [
          'أولاً نجمع الأعمدة بدقة: `Yes = 2 + 3 + 4 = 9`، `No = 3 + 1 + 0 = 4`، المجموع الكلي `N = 13`. إذن `P(Yes) = 9/13` و `P(No) = 4/13`.',
          'بدون لابلاس: `P(Rainy | Yes) = 4/9` و `P(Rainy | No) = 0/4 = 0`، فـ `Score(No) = 0` و `Score(Yes) = 4/13` فيتوقع `Play = Yes`.',
          'مع تصحيح لابلاس (`K = 3` لأن `Outlook` له 3 قيم): `P(Rainy | Yes) = (4+1)/(9+3) = 5/12` و `P(Rainy | No) = (0+1)/(4+3) = 1/7`.',
          'نضرب كل احتمال في الـ `Prior` بتاعه ثم نعمل تطبيع (`Normalization`) بقسمة كل نتيجة على مجموع النتيجتين (`0.3324`) فيطلع `86.78%` لـ `Yes` و `13.22%` لـ `No`.'
        ],
        examTip: 'كتابة الخطوتين (بدون لابلاس ثم بتصحيح لابلاس) بتضمنلك الدرجة الكاملة أياً كان نموذج التصحيح لأنها مطابقة تماماً لأسلوب المحاضرة الرابعة `Slides 22–24`.'
      }
    },
    {
      id: 'Q11',
      num: 11,
      part: 'part2',
      kind: 'notebook',
      partLabelAr: 'الجزء الثاني · مسائل بالكشكول',
      slideRef: 'Review Sheet Q11 · Lecture 05 Slides 16–19',
      shortLabelAr: 'مسألة KNN (k = 3)',
      titleEn: 'Q11: KNN Classification Using Euclidean Distance and Majority Voting (Q = (3, 2.5), k = 3)',
      titleAr: 'سؤال 11: تصنيف النقطة Q = (3, 2.5) باستخدام KNN مع k = 3 والمسافة الإقليدية',
      givenEn: 'Six labeled 2D training samples (A–F) with features (X, Y) and classes Red / Blue. New query sample: Q = (3, 2.5) with k = 3.',
      requiredEn: 'Calculate the Euclidean distance from Q to each training sample, find the 3 nearest neighbors, and use majority voting to predict the class of Q.',
      dataBlocks: [
        {
          type: 'table',
          headers: ['Sample', 'X', 'Y', 'Class'],
          rows: [
            ['A', '1', '1', 'Red'],
            ['B', '2', '2', 'Red'],
            ['C', '4', '4', 'Red'],
            ['D', '3', '1', 'Blue'],
            ['E', '4', '2', 'Blue'],
            ['F', '5', '3', 'Blue']
          ]
        }
      ],
      formulas: [
        {
          labelEn: 'Euclidean Distance in 2D (Lec 05 · Slide 7)',
          math: 'd(Q, P) = √[(x_Q − x_P)² + (y_Q − y_P)²]',
          latex: 'd(Q, P) = \\sqrt{(x_Q - x_P)^2 + (y_Q - y_P)^2}',
          noteAr: 'نحسب المسافة بين `Q = (3, 2.5)` وكل نقطة من النقاط الست `A..F`.'
        },
        {
          labelEn: 'Majority Voting Rule (Lec 05 · Slide 14)',
          math: 'ŷ = mode{ yᵢ : i ∈ N_k(Q) }',
          latex: '\\hat{y} = \\text{mode}\\{y_i : i \\in N_k(Q)\\}',
          noteAr: 'نرتّب المسافات تصاعدياً ونختار أقرب `k = 3` جيران ثم نأخذ الفئة صاحبة أغلبية الأصوات.'
        }
      ],
      examSteps: [
        {
          titleEn: 'Step 1: Compute Euclidean Distance from Q = (3, 2.5) to Each Sample (A–F)',
          textEn: 'Apply d(Q, P) = √[(3 − X)² + (2.5 − Y)²] for all six samples:',
          math: 'd(Q,A)=2.500 | d(Q,B)≈1.118 | d(Q,C)≈1.803 | d(Q,D)=1.500 | d(Q,E)≈1.118 | d(Q,F)≈2.062',
          latex: '\\begin{aligned} d(Q, A) &= \\sqrt{(3 - 1)^2 + (2.5 - 1)^2} = \\sqrt{4 + 2.25} = \\sqrt{6.25} = 2.500 \\\\ d(Q, B) &= \\sqrt{(3 - 2)^2 + (2.5 - 2)^2} = \\sqrt{1 + 0.25} = \\sqrt{1.25} \\approx 1.118 \\\\ d(Q, C) &= \\sqrt{(3 - 4)^2 + (2.5 - 4)^2} = \\sqrt{1 + 2.25} = \\sqrt{3.25} \\approx 1.803 \\\\ d(Q, D) &= \\sqrt{(3 - 3)^2 + (2.5 - 1)^2} = \\sqrt{0 + 2.25} = \\sqrt{2.25} = 1.500 \\\\ d(Q, E) &= \\sqrt{(3 - 4)^2 + (2.5 - 2)^2} = \\sqrt{1 + 0.25} = \\sqrt{1.25} \\approx 1.118 \\\\ d(Q, F) &= \\sqrt{(3 - 5)^2 + (2.5 - 3)^2} = \\sqrt{4 + 0.25} = \\sqrt{4.25} \\approx 2.062 \\end{aligned}',
          table: null
        },
        {
          titleEn: 'Step 2: Rank All 6 Distances and Select the k = 3 Nearest Neighbors',
          textEn: 'Sort distances from smallest to largest and identify the top 3 neighbors:',
          math: '1st: B (1.118, Red)  |  2nd: E (1.118, Blue)  |  3rd: D (1.500, Blue)',
          latex: '',
          table: {
            type: 'table',
            headers: ['Rank', 'Sample', 'Coordinates', 'Distance d(Q, P)', 'Class', 'In Top k = 3?'],
            rows: [
              ['1 (tie)', 'B', '(2, 2)', '1.118', 'Red', 'Yes ✓'],
              ['2 (tie)', 'E', '(4, 2)', '1.118', 'Blue', 'Yes ✓'],
              ['3', 'D', '(3, 1)', '1.500', 'Blue', 'Yes ✓'],
              ['4', 'C', '(4, 4)', '1.803', 'Red', 'No'],
              ['5', 'F', '(5, 3)', '2.062', 'Blue', 'No'],
              ['6', 'A', '(1, 1)', '2.500', 'Red', 'No']
            ]
          }
        },
        {
          titleEn: 'Step 3: Apply Majority Voting (k = 3)',
          textEn: 'Count votes among the 3 nearest neighbors {B, E, D}:',
          math: 'Blue: 2 votes (E, D)  vs.  Red: 1 vote (B)  ⇒  Predicted Class = Blue',
          latex: '\\text{Votes: } \\text{Blue} = 2 \\;(E, D), \\quad \\text{Red} = 1 \\;(B) \\implies \\hat{y} = \\mathbf{Blue}',
          table: null
        }
      ],
      finalAnswerEn: 'Nearest 3 neighbors: B (1.118, Red), E (1.118, Blue), D (1.500, Blue) → Votes: Blue = 2, Red = 1 → Predicted Class of Q = Blue.',
      finalAnswerLatex: 'N_3(Q) = \\{B\\;(\\text{Red}),\\; E\\;(\\text{Blue}),\\; D\\;(\\text{Blue})\\} \\implies \\text{Predicted Class: } \\mathbf{Blue}',
      finalAnswerAr: 'أقرب `3` جيران هم `B` (`1.118`، أحمر) و `E` (`1.118`، أزرق) و `D` (`1.500`، أزرق)؛ بأغلبية الأصوات (`2` أزرق مقابل `1` أحمر) تُصنَّف النقطة `Q` ضمن الفئة `Blue`.',
      explanationAr: {
        overview: 'ده نفس المثال المحلول في المحاضرة الخامسة (`Lec 05 · Slides 16–19`) بالأرقام الحرفية!',
        steps: [
          'نحسب المسافة الإقليدية لكل نقطة من النقاط الستة مع `Q = (3, 2.5)`.',
          'نرتّب النواتج تصاعدياً: `B` و `E` متعادلين في الصدارة بمسافة `√1.25 ≈ 1.118`، ويليهما `D` بمسافة `1.500`.',
          'نعمل تصويت الأغلبية بين التلاتة الأقرب: صوتين لـ `Blue` (`E, D`) مقابل صوت واحد لـ `Red` (`B`) ← إذن الفئة المتوقعة `Blue`.'
        ],
        examTip: 'تنظيم المسافات في جدول مرتّب تصاعدياً في الامتحان بيمنع أي لخبطة عند اختيار أقرب `k` جيران.'
      }
    },
    {
      id: 'Q12',
      num: 12,
      part: 'part2',
      kind: 'notebook',
      partLabelAr: 'الجزء الثاني · مسائل بالكشكول',
      slideRef: 'Review Sheet Q12 · Lecture 06–07 Slide 12',
      shortLabelAr: 'الدالة التمييزية g(x)',
      titleEn: 'Q12: Linear Discriminant Score and Class Prediction for x = (3, 2)',
      titleAr: 'سؤال 12: حساب قيمة الدالة التمييزية الخطية وتحديد الفئة المتوقعة للنقطة x = (3, 2)',
      givenEn: 'Linear discriminant function g(x) = 2x₁ + x₂ − 5. Test point: x = (3, 2). Decision rule: g(x) > 0 → Positive class (+1); g(x) < 0 → Negative class (−1).',
      requiredEn: 'Calculate the discriminant score g(x) and determine the predicted class.',
      formulas: [
        {
          labelEn: 'Linear Discriminant Function & Decision Rule (Lec 06–07 · Slides 5, 7 & 12)',
          math: 'g(x) = w₁x₁ + w₂x₂ + b = 2x₁ + x₂ − 5',
          latex: 'g(x) = 2x_1 + x_2 - 5, \\qquad \\hat{y} = \\begin{cases} +1 & \\text{if } g(x) > 0 \\\\ -1 & \\text{if } g(x) < 0 \\end{cases}',
          noteAr: 'إشارة ناتج التعويض المباشر تحدد الفئة المتوقعة مباشرة.'
        }
      ],
      examSteps: [
        {
          titleEn: 'Step 1: Substitute x₁ = 3 and x₂ = 2 into g(x)',
          textEn: 'Evaluate the linear discriminant score:',
          math: 'g(3, 2) = 2(3) + (2) − 5 = 6 + 2 − 5 = +3',
          latex: 'g(3, 2) = 2(3) + 2 - 5 = 6 + 2 - 5 = +3',
          table: null
        },
        {
          titleEn: 'Step 2: Apply the Decision Rule',
          textEn: 'Check the sign of the score g(x) = +3:',
          math: 'Since g(3, 2) = 3 > 0  ⇒  Predicted Class = Positive Class (+1)',
          latex: 'g(3, 2) = +3 > 0 \\implies \\hat{y} = +1 \\;(\\text{Positive Class})',
          table: null
        }
      ],
      finalAnswerEn: 'Discriminant score g(3, 2) = +3 > 0 → Predicted Class: Positive class (+1).',
      finalAnswerLatex: 'g(3, 2) = +3 > 0 \\implies \\text{Predicted Class: } \\mathbf{+1\\;(Positive\\;Class)}',
      finalAnswerAr: 'قيمة الدالة التمييزية `g(3, 2) = +3` وهي أكبر من الصفر، إذن النقطة تُصنَّف في الفئة الموجبة (`+1`).',
      explanationAr: {
        overview: 'ده نفس `Solved Problem 6` الحرفي في المحاضرة 6–7 (`Slide 12`) — تعويض مباشر في معادلة الدالة التمييزية وتحديد الإشارة.',
        steps: [
          'نعوّض `x₁ = 3` و `x₂ = 2` في `2x₁ + x₂ − 5` فينتج `6 + 2 − 5 = +3`.',
          'بما أن الناتج `+3 > 0`، إذن النقطة تقع في الجهة الموجبة من حد القرار `2x₁ + x₂ − 5 = 0` وتُصنَّف ضمن الفئة الموجبة (`+1`).'
        ],
        examTip: 'لو طلع الناتج `0` بالظبط فالنقطة بتقع على حد القرار نفسه `on the decision boundary`.'
      }
    },
    {
      id: 'Q13',
      num: 13,
      part: 'part2',
      kind: 'notebook',
      partLabelAr: 'الجزء الثاني · مسائل بالكشكول',
      slideRef: 'Review Sheet Q13 · Lecture 06–07 Slides 18–19',
      shortLabelAr: 'خوارزمية البيرسبترون وتحديث الأوزان',
      titleEn: 'Q13: Perceptron Learning Algorithm Steps & One Parameter Update',
      titleAr: 'سؤال 13: خطوات خوارزمية البيرسبترون وتنفيذ تحديث واحد للأوزان والانحياز',
      givenEn: 'Training example: x = (2, 1), true label y = +1. Initial weights w = (0, 0), initial bias b = −1, learning rate η = 1.',
      requiredEn: '1) Write the main steps of the Perceptron Learning Algorithm. 2) Perform one weight and bias update if misclassified, and verify the updated prediction.',
      formulas: [
        {
          labelEn: 'Perceptron Score & Prediction (Lec 06–07 · Slide 17)',
          math: 'g(x) = wᵀx + b,    ŷ = +1 if g(x) ≥ 0, else −1',
          latex: 'g(x) = w^T x + b, \\qquad \\hat{y} = \\begin{cases} +1 & \\text{if } g(x) \\ge 0 \\\\ -1 & \\text{if } g(x) < 0 \\end{cases}',
          noteAr: 'نحسب الناتج `g(x)` أولاً لنرى هل التوقع `ŷ` يطابق التسمية الحقيقية `y` أم لا.'
        },
        {
          labelEn: 'Perceptron Update Rules (When Misclassified, ŷ ≠ y — Slide 18)',
          math: 'w_new = w_old + η·y·x,     b_new = b_old + η·y',
          latex: 'w_{\\text{new}} = w_{\\text{old}} + \\eta\\, y\\, x, \\qquad b_{\\text{new}} = b_{\\text{old}} + \\eta\\, y',
          noteAr: 'نحدّث الأوزان والانحياز فقط إذا كان المثال مصنّفاً بشكل خاطئ.'
        }
      ],
      examSteps: [
        {
          titleEn: 'Part A: Main Steps of the Perceptron Learning Algorithm (Slide 18)',
          textEn: '1) Initialize weights w and bias b. 2) Select a training sample (x, y). 3) Compute score g(x) = wᵀx + b and predict ŷ = +1 if g(x) ≥ 0 else −1. 4) If misclassified (ŷ ≠ y), update w_new = w_old + ηyx and b_new = b_old + ηy. 5) Repeat across training samples for several epochs until convergence or stopping criterion is met.',
          math: '',
          latex: '',
          table: null
        },
        {
          titleEn: 'Part B — Step 1: Calculate Initial Score & Prediction',
          textEn: 'Substitute w = (0, 0), b = −1, and x = (2, 1):',
          math: 'g(x) = (0)(2) + (0)(1) + (−1) = −1 < 0  ⇒  ŷ = −1',
          latex: 'g(x) = (0)(2) + (0)(1) - 1 = -1 < 0 \\implies \\hat{y} = -1',
          table: null
        },
        {
          titleEn: 'Part B — Step 2: Check Misclassification & Update w and b',
          textEn: 'Since predicted ŷ = −1 ≠ true label y = +1, the sample is misclassified. Apply update rules with η = 1 and y = +1:',
          math: 'w_new = (0, 0) + (1)(+1)(2, 1) = (2, 1);    b_new = −1 + (1)(+1) = 0',
          latex: '\\begin{aligned} w_{\\text{new}} &= (0, 0) + (1)(+1)(2, 1) = (2, 1) \\\\ b_{\\text{new}} &= -1 + (1)(+1) = 0 \\end{aligned}',
          table: null
        },
        {
          titleEn: 'Part B — Step 3: Verify the Updated Prediction',
          textEn: 'Re-evaluate g_new(x) using w_new = (2, 1) and b_new = 0:',
          math: 'g_new(x) = (2)(2) + (1)(1) + 0 = 5 ≥ 0  ⇒  ŷ_new = +1 = y (Corrected ✓)',
          latex: 'g_{\\text{new}}(x) = (2)(2) + (1)(1) + 0 = 5 \\ge 0 \\implies \\hat{y}_{\\text{new}} = +1 = y\\;\\checkmark',
          table: null
        }
      ],
      finalAnswerEn: 'Misclassified initially (g(x) = −1, ŷ = −1 ≠ +1) → Updated parameters: w_new = (2, 1), b_new = 0 → Verified g_new(x) = 5, ŷ_new = +1.',
      finalAnswerLatex: 'w_{\\text{new}} = (2, 1), \\quad b_{\\text{new}} = 0 \\quad \\bigl(g_{\\text{new}}(x) = 5 \\implies \\hat{y}_{\\text{new}} = +1\\bigr)',
      finalAnswerAr: 'كان التوقع الابتدائي خاطئاً (`g = −1 ← ŷ = −1`)؛ بعد التحديث تصبح الأوزان الجديدة `w_new = (2, 1)` والانحياز `b_new = 0`، وبالتحقق يعطي `g_new = 5` فالتوقع يصبح `+1` (صحيح).',
      explanationAr: {
        overview: 'ده نفس `Solved Problem 9` الحرفي في المحاضرة 6–7 (`Slides 18–19`)! بيسألك تكتب خطوات الخوارزمية وبعدين تطبقها خطوة بخطوة.',
        steps: [
          'أولاً بنكتب خطوات خوارزمية `Perceptron` الخمسة من `Slide 18`.',
          'نحسب الناتج الابتدائي: `g(x) = 0×2 + 0×1 − 1 = −1` ← إذن `ŷ = −1` وده غلط لأن `y = +1`.',
          'نحدّث الأوزان: `w_new = (0,0) + 1×(+1)×(2,1) = (2,1)`، والانحياز: `b_new = −1 + 1×(+1) = 0`.',
          'خطوة التحقق (`Verify` في `Slide 19`): نعوض بالقيم الجديدة فيطلع `g_new = 2×2 + 1×1 + 0 = 5 ≥ 0` يعني `ŷ = +1` (اتصحّحت!).'
        ],
        examTip: 'أوعى تنسى خطوة التحقق `Verify` في الآخر لأنها مذكورة صراحة في حل الدكتور في `Slide 19` وبتأكد إن تحديثك صح 100%.'
      }
    },
    {
      id: 'Q14',
      num: 14,
      part: 'part2',
      kind: 'notebook',
      partLabelAr: 'الجزء الثاني · مسائل بالكشكول',
      slideRef: 'Review Sheet Q14 · Lecture 06–07 Slide 33',
      shortLabelAr: 'عرض هامش SVM (w=(3,4))',
      titleEn: 'Q14: Geometric Margin Width of a Linear SVM (w = (3, 4), b = −5)',
      titleAr: 'سؤال 14: حساب عرض الهامش الهندسي لـ Linear SVM حيث w = (3, 4) و b = −5',
      givenEn: 'A linear SVM has weight vector w = (3, 4) and bias b = −5.',
      requiredEn: 'Calculate the geometric margin width M between the two supporting hyperplanes (wᵀx + b = +1 and wᵀx + b = −1).',
      formulas: [
        {
          labelEn: 'SVM Geometric Margin Width (Lec 06–07 · Slides 31 & 33)',
          math: 'M = 2 / ||w||,    where ||w|| = √(w₁² + w₂²)',
          latex: 'M = \\frac{2}{\\|w\\|}, \\qquad \\|w\\| = \\sqrt{w_1^2 + w_2^2}',
          noteAr: 'عرض الهامش يعتمد فقط على معيار متجه الأوزان `||w||` ولا يعتمد على الانحياز `b`.'
        }
      ],
      examSteps: [
        {
          titleEn: 'Step 1: Compute the Euclidean Norm ||w||',
          textEn: 'Substitute w₁ = 3 and w₂ = 4:',
          math: '||w|| = √(3² + 4²) = √(9 + 16) = √25 = 5',
          latex: '\\|w\\| = \\sqrt{3^2 + 4^2} = \\sqrt{9 + 16} = \\sqrt{25} = 5',
          table: null
        },
        {
          titleEn: 'Step 2: Calculate the Margin Width M',
          textEn: 'Divide 2 by ||w|| = 5:',
          math: 'M = 2 / 5 = 0.4',
          latex: 'M = \\frac{2}{\\|w\\|} = \\frac{2}{5} = 0.4',
          table: null
        }
      ],
      finalAnswerEn: '||w|| = 5, and geometric margin width M = 2/5 = 0.4.',
      finalAnswerLatex: '\\|w\\| = 5, \\qquad M = \\frac{2}{5} = 0.4',
      finalAnswerAr: 'معيار متجه الأوزان `||w|| = 5`، وعرض الهامش الهندسي بين المستويين الداعمين هو `M = 2/5 = 0.4`.',
      explanationAr: {
        overview: 'ده نفس `Solved Problem 1` الحرفي في المحاضرة 6–7 (`Slide 33`)! المسألة مباشرة جداً ومضمونة.',
        steps: [
          'نحسب طول (معيار) متجه الأوزان `||w|| = √(3² + 4²) = √25 = 5`.',
          'نعوّض في قانون الهامش `M = 2 / ||w|| = 2 / 5 = 0.4`.'
        ],
        examTip: 'لاحظ إن `b = −5` لا يدخل في قانون عرض الهامش `M = 2 / ||w||`؛ `b` فقط يحدد إزاحة حد القرار وموقعه، بينما `||w||` وحده يحدد عرض الهامش.'
      }
    },
    {
      id: 'Q15',
      num: 15,
      part: 'part2',
      kind: 'notebook',
      partLabelAr: 'الجزء الثاني · مسائل بالكشكول',
      slideRef: 'Review Sheet Q15 · Lecture 06–07 Slides 31 & 36',
      shortLabelAr: 'مقارنة هامش نموذجي SVM',
      titleEn: 'Q15: Comparing Margin Widths of Two Linear SVM Models',
      titleAr: 'سؤال 15: مقارنة عرض الهامش بين نموذجين خطيين من SVM واختيار الأفضل',
      givenEn: 'Two linear SVM models trained on the same dataset: Model 1: w₁ = (1, 2), b₁ = −6; Model 2: w₂ = (4, 5), b₂ = −9.',
      requiredEn: 'Calculate the margin width of each model using M = 2/||w||. Determine which model has the larger margin and which model is preferred based on margin width alone.',
      formulas: [
        {
          labelEn: 'Margin Width Formula & Maximum-Margin Criterion (Lec 06–07 · Slides 30–31 & 36)',
          math: 'M = 2 / ||w||   (Smaller ||w|| ⇒ Wider Margin M ⇒ Better Generalization)',
          latex: 'M = \\frac{2}{\\|w\\|}, \\qquad \\text{Smaller } \\|w\\| \\iff \\text{Larger Margin } M',
          noteAr: 'كلما صغر معيار متجه الأوزان `||w||` كبر الهامش `M` وزادت مقاومة النموذج للضوضاء وقدرته على التعميم.'
        }
      ],
      examSteps: [
        {
          titleEn: 'Step 1: Calculate Margin Width M₁ for Model 1 (w₁ = (1, 2))',
          textEn: 'Compute ||w₁|| and M₁:',
          math: '||w₁|| = √(1² + 2²) = √(1 + 4) = √5 ≈ 2.2361  ⇒  M₁ = 2 / √5 ≈ 0.8944',
          latex: '\\|w_1\\| = \\sqrt{1^2 + 2^2} = \\sqrt{5} \\approx 2.2361 \\implies M_1 = \\frac{2}{\\sqrt{5}} \\approx 0.8944',
          table: null
        },
        {
          titleEn: 'Step 2: Calculate Margin Width M₂ for Model 2 (w₂ = (4, 5))',
          textEn: 'Compute ||w₂|| and M₂:',
          math: '||w₂|| = √(4² + 5²) = √(16 + 25) = √41 ≈ 6.4031  ⇒  M₂ = 2 / √41 ≈ 0.3123',
          latex: '\\|w_2\\| = \\sqrt{4^2 + 5^2} = \\sqrt{41} \\approx 6.4031 \\implies M_2 = \\frac{2}{\\sqrt{41}} \\approx 0.3123',
          table: null
        },
        {
          titleEn: 'Step 3: Compare M₁ vs. M₂ and Choose the Preferred Model',
          textEn: 'Compare the two geometric margin widths:',
          math: 'M₁ (0.8944) > M₂ (0.3123)  ⇒  Model 1 has the larger margin (~2.86× wider) and is preferred.',
          latex: 'M_1 \\approx 0.8944 > M_2 \\approx 0.3123 \\implies \\mathbf{Model\\; 1} \\text{ is preferred}',
          table: {
            type: 'table',
            headers: ['Model', 'Weight Vector w', 'Norm ||w||', 'Margin M = 2/||w||', 'Comparison'],
            rows: [
              ['Model 1', '(1, 2)', '√5 ≈ 2.2361', '0.8944', 'Larger margin (Preferred ✓)'],
              ['Model 2', '(4, 5)', '√41 ≈ 6.4031', '0.3123', 'Narrower margin (higher overfitting risk)']
            ]
          }
        }
      ],
      finalAnswerEn: 'M₁ = 2/√5 ≈ 0.8944, M₂ = 2/√41 ≈ 0.3123 → Model 1 has the larger margin and is preferred based on margin width alone.',
      finalAnswerLatex: 'M_1 = \\frac{2}{\\sqrt{5}} \\approx 0.8944, \\quad M_2 = \\frac{2}{\\sqrt{41}} \\approx 0.3123 \\implies \\mathbf{Prefer\\; Model\\; 1}',
      finalAnswerAr: 'هامش النموذج الأول `M₁ ≈ 0.8944` أكبر بكثير من هامش النموذج الثاني `M₂ ≈ 0.3123`، ولذلك نفضّل `Model 1` بناءً على عرض الهامش لأنه يوفّر تعميماً أفضل ومقاومة أعلى للضوضاء.',
      explanationAr: {
        overview: 'فكرة السؤال مطابقة لـ `Solved Problem 4` في المحاضرة 6–7 (`Slide 36`) مع أرقام جديدة (`(1, 2)` و `(4, 5)`).',
        steps: [
          'للنموذج الأول: `||w₁|| = √(1+4) = √5 ≈ 2.2361` ← `M₁ = 2 / 2.2361 ≈ 0.8944`.',
          'للنموذج الثاني: `||w₂|| = √(16+25) = √41 ≈ 6.4031` ← `M₂ = 2 / 6.4031 ≈ 0.3123`.',
          'بما أن هدف `SVM` هو تعظيم الهامش `Maximize M` (أي تصغير `||w||`)، فإن `Model 1` أفضل لأن هامشه أوسع بنحو `2.86` ضعف.'
        ],
        examTip: 'اكتب التفسير مع الرقم: الهامش الأوسع يعني مقاومة أفضل للضوضاء وتعميماً أقوى على البيانات الجديدة (خطر أقل للـ `Overfitting`).'
      }
    },
    {
      id: 'Q16',
      num: 16,
      part: 'part2',
      kind: 'notebook',
      partLabelAr: 'الجزء الثاني · مسائل بالكشكول',
      slideRef: 'Review Sheet Q16 · Lecture 06–07 Slides 57–61',
      shortLabelAr: 'تفسير نتائج GridSearchCV',
      titleEn: 'Q16: Interpreting SVM GridSearchCV Tuning Results (C = 10, gamma = 0.01, CV = 0.95, Test = 0.93)',
      titleAr: 'سؤال 16: تفسير نتائج ضبط معاملات SVM عبر GridSearchCV (الأسئلة الفرعية الأربعة)',
      givenEn: 'Best parameters: C = 10, gamma = 0.01, kernel = "rbf". Best cross-validation score = 0.95; Test accuracy = 0.93.',
      requiredEn: 'Answer: (a) What does C = 10 indicate? (b) What is the role of gamma = 0.01 in the RBF kernel? (c) Give possible reasons why test accuracy is lower than CV score. (d) Do these results alone provide sufficient evidence of overfitting or underfitting? Explain.',
      formulas: [
        {
          labelEn: 'RBF Kernel & Regularized Soft-Margin SVM (Lec 06–07 · Slides 38, 47 & 58–61)',
          math: 'K_RBF(xᵢ, xⱼ) = exp(−γ||xᵢ − xⱼ||²),   Min (1/2)||w||² + C Σ ξᵢ,   Gap = CV − Test = 0.95 − 0.93 = 0.02',
          latex: 'K_{\\text{RBF}}(x_i, x_j) = \\exp(-\\gamma\\|x_i - x_j\\|^2), \\qquad \\text{Gap} = 0.95 - 0.93 = 0.02 \\;(2\\%)',
          noteAr: 'فجوة صغيرة جداً (`2%`) مع دقة عالية في الاثنين تعني نموذجاً متوازناً وجيد التعميم.'
        }
      ],
      examSteps: [
        {
          titleEn: '(a) What does C = 10 indicate? (Slide 58)',
          textEn: 'C is the SVM regularization parameter controlling the trade-off between margin width and misclassification penalty. C = 10 indicates a moderately high penalty for misclassification, so the model focuses relatively strongly on fitting training points correctly with a narrower margin (less tolerant of training errors than a small C like 0.01 or 0.1).',
          math: '',
          latex: '',
          table: null
        },
        {
          titleEn: '(b) What is the role of gamma = 0.01 in the RBF kernel? (Slide 59)',
          textEn: 'Gamma (γ) defines how far the influence of a single training example reaches in the RBF kernel. A low value like γ = 0.01 means each training point has a wide radius of influence, producing a relatively smooth, less complex decision boundary that resists fitting local noise.',
          math: '',
          latex: '',
          table: null
        },
        {
          titleEn: '(c) Why is Test Accuracy (0.93) lower than Cross-Validation Score (0.95)? (Slide 60)',
          textEn: 'A small drop of 0.02 (2%) is completely normal and expected because: (1) Hyperparameters were specifically selected to maximize CV score on the training folds (slight optimistic selection bias), (2) The test set consists of completely unseen data providing an independent evaluation, and (3) Natural sampling variation exists between folds and the hold-out test split.',
          math: 'CV Score (0.95) − Test Accuracy (0.93) = 0.02 (small, normal generalization gap)',
          latex: '\\text{CV} - \\text{Test} = 0.95 - 0.93 = 0.02 \\;(\\text{normal small drop})',
          table: null
        },
        {
          titleEn: '(d) Do these results alone prove overfitting or underfitting? (Slide 61)',
          textEn: 'No — neither overfitting nor underfitting is indicated. Both scores are high (0.95 and 0.93), which rules out underfitting (where both would be low), and the gap between CV and test is very small (0.02), which rules out strong overfitting (where CV/train would be high while test drops sharply). Thus, the results indicate a well-fitted model with good generalization (though checking training score and per-class metrics gives a fuller picture).',
          math: '',
          latex: '',
          table: null
        }
      ],
      finalAnswerEn: '(a) C = 10: moderately high misclassification penalty. (b) γ = 0.01: wide influence & smooth RBF boundary. (c) Normal 0.02 drop due to unseen test data & CV tuning bias. (d) No — indicates a well-fitted model with good generalization (neither clear overfitting nor underfitting).',
      finalAnswerLatex: '\\text{Conclusion: } \\mathbf{Good\\; Fit\\; \\&\\; Strong\\; Generalization} \\;(\\text{CV}=0.95,\\; \\text{Test}=0.93,\\; \\Delta=0.02)',
      finalAnswerAr: 'الخلاصة: `C = 10` عقوبة متوسطة-عالية على الخطأ، `γ = 0.01` حدود قرار ناعمة بتأثير واسع، فرق الـ `2%` طبيعي لأن بيانات الاختبار لم تُرَ أثناء الضبط، ولا يوجد دليل على `Overfitting` أو `Underfitting` بل النموذج متوازن وجيد التعميم.',
      explanationAr: {
        overview: 'السؤال ده هو `Solved Problem 8` الحرفي في المحاضرة 6–7 (`Slides 57–61`) بكل أرقامه ونصوصه!',
        steps: [
          'في `(a)`: `C = 10` يعني عقوبة متوسطة إلى عالية على أخطاء التدريب، فالنموذج يميل لتصنيف نقاط التدريب بدقة وهامش أضيق نسبياً.',
          'في `(b)`: `γ = 0.01` قيمة منخفضة تعني أن تأثير كل نقطة تدريب واسع المدى، فحد القرار في نواة `RBF` يكون ناعماً وأقل تعقيداً.',
          'في `(c)`: هبوط `0.02` فقط (`0.95 → 0.93`) طبيعي تماماً لأن `GridSearchCV` اختار المعاملات بناءً على طيّات التدريب، أما الاختبار فبيانات جديدة تماماً.',
          'في `(d)`: لا `Overfitting` (لأن الفجوة صغيرة جداً `0.02`) ولا `Underfitting` (لأن الدقتين عاليتان جداً `95%` و `93%`) — إذن `Good Fit`.'
        ],
        examTip: 'احفظ الإجابات الأربعة دول كويس جداً لأنهم جايين نصاً من سلايدات الدكتور (`Slides 58–61`) وبيتكرروا في الامتحانات النهائية.'
      }
    },
    {
      id: 'Q17',
      num: 17,
      part: 'part2',
      kind: 'notebook',
      partLabelAr: 'الجزء الثاني · مسائل بالكشكول',
      slideRef: 'Review Sheet Q17 · Lecture 06–07 Slide 62 (Exercise 1)',
      shortLabelAr: 'المتجهات الداعمة Canonical Margin',
      titleEn: 'Q17: Linear SVM Margin Width & Canonical-Margin Support Vector Identification',
      titleAr: 'سؤال 17: حساب هامش SVM وفحص شرط الهامش القانوني yᵢ(wᵀxᵢ + b) = 1 لتحديد المتجهات الداعمة',
      givenEn: 'A linear SVM with weight vector w = (2, 3) and bias b = −6, and four labeled points: A = (1, 2), y = +1; B = (3, 0), y = +1; C = (0, 0), y = −1; D = (1, 1), y = −1.',
      requiredEn: '(a) Calculate the margin width M = 2/||w||. (b) For each point A–D, calculate yᵢ(wᵀxᵢ + b) and identify any point satisfying the canonical-margin condition yᵢ(wᵀxᵢ + b) = 1.',
      dataBlocks: [
        {
          type: 'table',
          headers: ['Point', 'Coordinates xᵢ = (x₁, x₂)', 'True Label yᵢ'],
          rows: [
            ['A', '(1, 2)', '+1'],
            ['B', '(3, 0)', '+1'],
            ['C', '(0, 0)', '−1'],
            ['D', '(1, 1)', '−1']
          ]
        }
      ],
      formulas: [
        {
          labelEn: '(a) Geometric Margin Width (Lec 06–07 · Slide 31)',
          math: 'M = 2 / ||w|| = 2 / √(w₁² + w₂²)',
          latex: 'M = \\frac{2}{\\|w\\|} = \\frac{2}{\\sqrt{w_1^2 + w_2^2}}',
          noteAr: 'نعوّض `w₁ = 2` و `w₂ = 3` لإيجاد عرض الهامش.'
        },
        {
          labelEn: '(b) Canonical-Margin Support Vector Condition (Lec 06–07 · Slides 30, 32 & 62)',
          math: 'yᵢ(wᵀxᵢ + b) = 1   ⇔   Point lies exactly on a supporting margin hyperplane (±1)',
          latex: 'y_i(w^T x_i + b) = y_i(2x_1 + 3x_2 - 6) = 1',
          noteAr: 'إذا كان الناتج `= 1` فالنقطة متجه داعم قانوني `Support Vector`؛ إذا `> 1` فخارج الهامش؛ إذا `< 1` فداخل الهامش أو على حد القرار.'
        }
      ],
      examSteps: [
        {
          titleEn: 'Part (a): Calculate the Margin Width M',
          textEn: 'Compute ||w|| for w = (2, 3) and apply M = 2 / ||w||:',
          math: '||w|| = √(2² + 3²) = √(4 + 9) = √13 ≈ 3.6056  ⇒  M = 2 / √13 ≈ 0.5547',
          latex: '\\|w\\| = \\sqrt{2^2 + 3^2} = \\sqrt{13} \\approx 3.6056 \\implies M = \\frac{2}{\\sqrt{13}} \\approx 0.5547',
          table: null
        },
        {
          titleEn: 'Part (b): Evaluate wᵀxᵢ + b and yᵢ(wᵀxᵢ + b) for Points A, B, C, and D',
          textEn: 'Compute 2x₁ + 3x₂ − 6 and multiply by yᵢ for each point:',
          math: 'A: (+1)(2) = 2  |  B: (+1)(0) = 0  |  C: (−1)(−6) = 6  |  D: (−1)(−1) = 1 (Support Vector ✓)',
          latex: '\\begin{aligned} \\text{Point A } (1, 2),\\; y=+1: &\\quad w^T x_A + b = 2(1) + 3(2) - 6 = +2 \\implies y_A(w^T x_A + b) = (+1)(+2) = 2 \\neq 1 \\\\ \\text{Point B } (3, 0),\\; y=+1: &\\quad w^T x_B + b = 2(3) + 3(0) - 6 = 0 \\implies y_B(w^T x_B + b) = (+1)(0) = 0 \\neq 1 \\\\ \\text{Point C } (0, 0),\\; y=-1: &\\quad w^T x_C + b = 2(0) + 3(0) - 6 = -6 \\implies y_C(w^T x_C + b) = (-1)(-6) = 6 \\neq 1 \\\\ \\text{Point D } (1, 1),\\; y=-1: &\\quad w^T x_D + b = 2(1) + 3(1) - 6 = -1 \\implies y_D(w^T x_D + b) = (-1)(-1) = \\mathbf{1}\\;\\checkmark \\end{aligned}',
          table: {
            type: 'table',
            headers: ['Point', 'xᵢ', 'yᵢ', 'wᵀxᵢ + b', 'yᵢ(wᵀxᵢ + b)', 'Canonical Support Vector?'],
            rows: [
              ['A', '(1, 2)', '+1', '+2', '2', 'No (outside margin, > 1)'],
              ['B', '(3, 0)', '+1', '0', '0', 'No (on decision boundary, inside margin)'],
              ['C', '(0, 0)', '−1', '−6', '6', 'No (far outside margin, > 1)'],
              ['D', '(1, 1)', '−1', '−1', '1', 'YES ✓ (on −1 margin boundary)']
            ]
          }
        }
      ],
      finalAnswerEn: '(a) M = 2/√13 ≈ 0.5547. (b) A = 2, B = 0, C = 6, D = 1 → ONLY Point D = (1, 1) with y = −1 satisfies yᵢ(wᵀxᵢ + b) = 1 (canonical support vector).',
      finalAnswerLatex: '(a)\\; M = \\frac{2}{\\sqrt{13}} \\approx 0.5547, \\qquad (b)\\; \\text{Only } \\mathbf{D = (1, 1)}\\text{ satisfies } y_i(w^T x_i + b) = 1',
      finalAnswerAr: 'عرض الهامش `M = 2/√13 ≈ 0.5547`، وبفحص النقاط الأربعة نجد أن النقطة `D = (1, 1)` فقط هي التي تحقق شرط الهامش القانوني `yᵢ(wᵀxᵢ + b) = 1` (تقع تماماً على حد الهامش `−1`).',
      explanationAr: {
        overview: 'ده نفس `Exercise 1` في المحاضرة 6–7 (`Slide 62`)! وبيختبر إنك تعرف تطبق شرط المتجهات الداعمة `yᵢ(wᵀxᵢ + b) = 1` بدقة.',
        steps: [
          'أولاً نحسب طول المتجه `||w|| = √(2² + 3²) = √13 ≈ 3.6056`، ثم الهامش `M = 2 / √13 ≈ 0.5547`.',
          'ثانياً نعوّض في `2x₁ + 3x₂ − 6` لكل نقطة ثم نضرب الناتج في إشارة الفئة `yᵢ`: للنقطة `A` يطلع `2` (خارج الهامش)، للنقطة `B` يطلع `0` (على حد القرار مباشرةً داخل الهامش)، للنقطة `C` يطلع `6` (بعيدة خارج الهامش)، وللنقطة `D` يطلع `(−1)(−1) = +1`.',
          'إذن النقطة `D` وحدها هي التي تحقق `yᵢ(wᵀxᵢ + b) = 1` وتقع تماماً على المستقيم الداعم `wᵀx + b = −1`.'
        ],
        examTip: 'أوعى تتلخبط في إشارة `yᵢ = −1`! مع النقطة `D`: قيمة `wᵀx + b = −1` ولما تضربها في `y = −1` تطلع `+1` بالظبط، فبالتالي `D` متجه داعم!'
      }
    },

    /* =======================================================================
       PART III: FACE DETECTION AND RECOGNITION (Q18 – Q19)
       ======================================================================= */
    {
      id: 'Q18',
      num: 18,
      part: 'part3',
      kind: 'notebook',
      partLabelAr: 'الجزء الثالث · كشف والتعرف على الوجوه',
      slideRef: 'Review Sheet Q18 · Lecture 08–09 Slides 59–66',
      shortLabelAr: 'قص الوجه بـ Haar Cascade',
      titleEn: 'Q18: Extracting the Face Region of Interest (ROI) from Haar Cascade Bounding-Box Coordinates',
      titleAr: 'سؤال 18: وصف واستخراج منطقة الوجه من إحداثيات مربع Haar Cascade',
      givenEn: 'A Haar Cascade face detector returns the bounding-box coordinates: x = 100, y = 50, width (w) = 80, and height (h) = 100.',
      requiredEn: 'Describe the exact image region (ROI) that should be extracted, including corner coordinates, pixel ranges, NumPy slicing expression, and extracted array shape.',
      formulas: [
        {
          labelEn: 'OpenCV / NumPy ROI Cropping Formula (Lec 08–09 · Slides 59 & 62)',
          math: 'face = gray[y : y + h,  x : x + w]   →   Shape = (height, width) = (h, w)',
          latex: '\\text{face} = \\text{gray}[y : y+h,\\; x : x+w], \\qquad \\text{Top-Left} = (x, y), \\quad \\text{Bottom-Right} = (x+w,\\; y+h)',
          noteAr: 'تذكّر ترتيب مصفوفات `NumPy`: الصفوف أولاً (`y` للارتفاع) ثم الأعمدة (`x` للعرض)!'
        }
      ],
      examSteps: [
        {
          titleEn: 'Step 1: Determine Bounding-Box Corners and Pixel Ranges',
          textEn: 'Compute the horizontal (column) and vertical (row) boundaries from x = 100, y = 50, w = 80, h = 100:',
          math: 'Columns (x): 100 to 100 + 80 = 180 (width = 80 px)  |  Rows (y): 50 to 50 + 100 = 150 (height = 100 px)',
          latex: '\\begin{aligned} \\text{Top-Left Corner: } & (x, y) = (100, 50) \\\\ \\text{Bottom-Right Corner: } & (x + w,\\; y + h) = (100 + 80,\\; 50 + 100) = (180, 150) \\\\ \\text{Horizontal Range (columns): } & x \\in [100, 180) \\;(\\text{width} = 80\\text{ pixels}) \\\\ \\text{Vertical Range (rows): } & y \\in [50, 150) \\;(\\text{height} = 100\\text{ pixels}) \\end{aligned}',
          table: null
        },
        {
          titleEn: 'Step 2: Write the OpenCV / NumPy Slicing Statement & Output Shape (Slide 62)',
          textEn: 'In OpenCV/NumPy, images are indexed as [rows, columns] = [y, x], so the extracted grayscale face ROI is:',
          math: 'face = gray[50:150, 100:180]    ⇒    face.shape = (100, 80)',
          latex: '',
          code: 'face = gray[50:150, 100:180]  # gray[y:y+h, x:x+w]\n# Extracted dimensions: height = 100 px, width = 80 px -> shape = (100, 80)'
        },
        {
          titleEn: 'Step 3: Subsequent Preprocessing Note (Slides 63–65)',
          textEn: 'Before feeding this extracted ROI into PCA and a classifier (e.g., SVM), resize all cropped faces to a uniform fixed size (such as 92 × 112 → 10,304 features) and normalize pixel values to [0, 1] so every face produces the same number of input features.',
          math: '',
          latex: '',
          table: null
        }
      ],
      finalAnswerEn: 'Extract the rectangular ROI from top-left (100, 50) to bottom-right (180, 150) — rows 50..150 and columns 100..180 — using face = gray[50:150, 100:180], yielding an image of width = 80 px, height = 100 px, and NumPy shape (100, 80).',
      finalAnswerLatex: '\\text{face} = \\text{gray}[50:150,\\; 100:180], \\qquad \\text{Shape} = (100, 80)\\;\\bigl(\\text{Height}=100,\\; \\text{Width}=80\\bigr)',
      finalAnswerAr: 'المنطقة المستخرجة هي المستطيل الممتد أفقياً من العمود `100` إلى `180` (بعرض `80` بكسل) ورأسياً من الصف `50` إلى `150` (بارتفاع `100` بكسل)، وتُستخرج في `NumPy` بالأمر `face = gray[50:150, 100:180]` بأبعاد مصفوفة `(100, 80)`.',
      explanationAr: {
        overview: 'ده نفس `Solved Problem` الحرفي في المحاضرة 8–9 (`Slide 62`) بنفس الأرقام `x = 100, y = 50, w = 80, h = 100`!',
        steps: [
          'النقطة العلوية اليسرى للمربع هي `(x, y) = (100, 50)` والنقطة السفلية اليمنى هي `(x + w, y + h) = (180, 150)`.',
          'في `Python / NumPy / OpenCV` بنكتب الصفوف (`y`) قبل الأعمدة (`x`)، لذلك كود القص الصحيح هو `gray[50:150, 100:180]` وليس العكس!',
          'وبنفس السبب، أبعاد المصفوفة الناتجة `face.shape` هي `(100, 80)` أي `(height, width)`.'
        ],
        examTip: 'أكبر فخ في السؤال ده إن الطالب يعكس `x` و `y` في `NumPy`! افتكر دايماً: `gray[y:y+h, x:x+w]` والـ `shape` هو `(height, width)`.'
      }
    },
    {
      id: 'pr-sh-q19',
      num: 19,
      part: 'part3',
      partLabelAr: 'الجزء الثالث · كشف والتعرف على الوجوه',
      shortLabelAr: 'كود SVM للوجوه ورفض المجهولين',
      titleEn: 'An SVM classifier has been trained using face images from 40 registered students. Write Python code for an SVM-based face classification system, explain how it assigns a class to a new face, discuss why conventional SVM misclassifies unknown faces, and suggest a strategy to handle unknown/unregistered faces.',
      titleAr: 'سؤال 19: كود بايثون لنظام التعرف على وجوه 40 طالباً باستخدام SVM وتفسير مشكلة الوجوه غير المسجلة واستراتيجية رفضها',
      slideRef: 'Lecture 08–09 · Slides 80–91 & Lab 09 Summary (Slides 3–6)',
      blocks: [
        {
          type: 'code',
          titleEn: '1) Python Implementation — SVM Face Recognition System with PCA & Unknown-Face Rejection (Lec 08–09 · Slide 91 & Lab 09):',
          content: `import numpy as np
from sklearn.model_selection import train_test_split
from sklearn.decomposition import PCA
from sklearn.svm import SVC
from sklearn.neighbors import NearestNeighbors
from sklearn.metrics import accuracy_score

# Assume X has shape (400, 10304): 40 registered students × 10 grayscale faces (112×92 flattened)
# Assume y has shape (400,): student identity labels ("s1" .. "s40")

# 1. Split into stratified training and test sets
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.20, random_state=42, stratify=y
)

# 2. Normalize pixel intensities to [0, 1]
X_train = X_train.astype("float32") / 255.0
X_test = X_test.astype("float32") / 255.0

# 3. Fit PCA on training data ONLY (prevents data leakage)
pca = PCA(n_components=100, random_state=42)
X_train_pca = pca.fit_transform(X_train)
X_test_pca = pca.transform(X_test)

# 4. Train multiclass RBF-SVM classifier
svm = SVC(kernel="rbf", C=10, gamma="scale", probability=True)
svm.fit(X_train_pca, y_train)

# 5. Evaluate on test set
y_pred = svm.predict(X_test_pca)
print("SVM Test Accuracy:", round(accuracy_score(y_test, y_pred), 4))

# 6. Distance-based unknown-face rejection in PCA space (Lec 08-09 Slide 88 & Lab 9)
nearest = NearestNeighbors(n_neighbors=1, metric="euclidean")
nearest.fit(X_train_pca)

def recognize_student(new_face_flat, dist_threshold=15.0, prob_threshold=0.50):
    # Preprocess & project new face into the same PCA subspace
    face_norm = (new_face_flat.astype("float32") / 255.0).reshape(1, -1)
    face_pca = pca.transform(face_norm)

    # Check minimum Euclidean distance to closest registered training face
    distances, _ = nearest.kneighbors(face_pca)
    d_min = distances[0][0]
    if d_min > dist_threshold:
        return "Unknown"

    # Optional confidence check using SVM predicted probabilities
    probs = svm.predict_proba(face_pca)[0]
    if np.max(probs) < prob_threshold:
        return "Unknown"

    # Assign registered student class label
    return svm.predict(face_pca)[0]

# Example prediction on a new face
print("Result:", recognize_student(X_test[0], dist_threshold=15.0))`
        },
        {
          type: 'definition',
          titleEn: '2) How the SVM Classifier Assigns a Class to a New Face (Lec 06–07 · S49 & Lec 08–09 · S80–82)',
          textEn: 'The newly captured face is cropped, converted to grayscale, resized to match training dimensions (e.g., 92 × 112), normalized, flattened into a feature vector, and projected into the lower-dimensional PCA space using pca.transform(). The trained multiclass SVM evaluates decision scores gₖ(x) across the 40 registered student classes (via One-vs-Rest / One-vs-One hyperplanes in the RBF kernel space) and assigns the class with the highest decision score: ŷ = arg max_k gₖ(x).'
        },
        {
          type: 'definition',
          titleEn: '3) Why a Conventional SVM Incorrectly Assigns an Unknown Person to a Known Class (Lec 08–09 · Slide 88)',
          textEn: 'A conventional multiclass SVM operates under a closed-set assumption: its decision boundaries partition the entire feature space exclusively among the 40 registered training classes. Because there is no dedicated "Unknown" class and every point in feature space falls on some side of the hyperplanes, the SVM is mathematically forced to pick whichever of the 40 registered students has the highest score—even when the captured person is completely unregistered (causing false attendance records).'
        },
        {
          type: 'list',
          titleEn: '4) Suitable Strategies for Handling Unknown / Unregistered Faces (Lec 08–09 · Slide 88 & Lab 9):',
          items: [
            {
              leadEn: 'Distance-Based Rejection in PCA Space (Primary Lecture Solution — Slide 88 & Lab 9):',
              textEn: 'Compute the minimum Euclidean distance d_min = min_i ||x − xᵢ|| between the new face’s PCA vector and the known training samples using NearestNeighbors(n_neighbors=1). If d_min ≤ T, accept the predicted student identity; if d_min > T, reject the face as "Unknown".'
            },
            {
              leadEn: 'Calibrating the Rejection Threshold T:',
              textEn: 'Threshold T must be tuned experimentally on a separate validation set containing both registered and unregistered faces (not guessed arbitrarily).'
            },
            {
              leadEn: 'Confidence / Probability Thresholding (Complementary Strategy):',
              textEn: 'Enable probability estimation (SVC(probability=True)) or inspect decision margins (decision_function) and label the face "Unknown" if the maximum class probability falls below a calibrated confidence threshold τ.'
            }
          ]
        },
        {
          type: 'formula',
          titleEn: 'Distance-Based Rejection Decision Rule (Lec 08–09 · Slide 88)',
          formula: 'Prediction = Known identity if d_min ≤ T,   else Unknown if d_min > T',
          latex: 'd(x, x_i) = \\sqrt{\\sum_{j=1}^{n} (x_j - x_{ij})^2}, \\qquad \\text{Prediction} = \\begin{cases} \\text{Known Identity (SVM)}, & d_{\\min} \\le T \\\\ \\text{Unknown (Reject)}, & d_{\\min} > T \\end{cases}'
        }
      ],
      detailExplainAr: {
        summary: 'السؤال الأخير (19) هو ملخص مشروع نظام الحضور الذكي بالكامل من المحاضرة 8–9 (`Slides 80–91`) و `Lab 09 Summary`، ومقسوم لـ 4 أجزاء واضحة: الكود + طريقة التصنيف + سبب الخطأ مع الوجوه المجهولة + الحل.',
        points: [
          '1) الكود: نطبّع البكسلات بالقسمة على `255.0`، نطبّق `PCA(n_components=100)` بـ `fit_transform` على التدريب فقط و `transform` على الاختبار (لمنع `Data Leakage`)، ندرّب `SVC(kernel="rbf", C=10, gamma="scale")`، ثم نستخدم `NearestNeighbors(n_neighbors=1)` لرفض الوجوه المجهولة.',
          '2) إزاي بيصنّف وجه جديد: بيسقط الوجه الجديد في فضاء `PCA` ثم يحسب درجات القرار للـ 40 طالباً ويختار صاحب أعلى درجة (`argmax`).',
          '3) ليه الـ `SVM` التقليدي بيغلط مع الشخص الغريب: لأنه مصنّف «مجموعة مغلقة» (`Closed-set`) بيقسّم الفضاء كله على الـ 40 طالباً فقط، فإجبارياً هينسب أي وجه جديد لأقرب واحد من الـ 40 حتى لو الشخص مش مسجّل أصلاً!',
          '4) الحل المعتمد في المحاضرة (`Slide 88`): حساب أقل مسافة إقليدية `d_min` في فضاء `PCA`؛ لو `d_min > T` نرفضه ونطبع `"Unknown"` (مع معايرة العتبة `T` على بيانات تحقق `Validation`)، ويمكن تعزيزها بعتبة ثقة على احتمالات `predict_proba`.'
        ],
        examTip: 'لو كتبت الكود المختصر (تطبيع + `PCA` على التدريب فقط + `SVC` + دالة `recognize_student` بشرط `d_min > threshold`) وقاعدة الرفض الرياضية من `Slide 88` بتضمن الدرجة النهائية في السؤال!'
      }
    }
  ]
});
