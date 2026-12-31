/* ============================================================================
   Pattern Recognition (BIT482) — Review Sheet (Exam-Night Concise Edition)
   Solved strictly from official lectures & labs (Lec 01 – Lec 09, Lab 08–09)
   ============================================================================ */

window.registerSheet('pattern', {
  subjectId: 'pattern',
  id: 'pattern-review-sheet',
  pdfId: 'pattern-review-sheet',
  compactExamLayout: true,
  titleEn: 'Pattern Recognition — Review Sheet (19 Questions)',
  titleAr: 'شيت المراجعة المختصر للامتحان (19 سؤالاً — إجابات مركّزة وحل مباشر)',
  subtitleAr: 'Pattern Recognition · BIT482 · صيغة ليلة الامتحان (السؤال بوضوح + الإجابة المختصرة مباشرة)',
  parts: [
    { id: 'all', labelAr: 'الكل (19 سؤالاً)' },
    { id: 'part1', labelAr: 'الجزء الأول: نظري مختصر (1 – 7)' },
    { id: 'part2', labelAr: 'الجزء الثاني: مسائل مباشرة (8 – 17)' },
    { id: 'part3', labelAr: 'الجزء الثالث: كشف الوجوه (18 – 19)' }
  ],
  questions: [
    /* =======================================================================
       PART I: CONCEPTUAL QUESTIONS (Q1 – Q7) — Concise Exam-Night Answers
       ======================================================================= */
    {
      id: 'pr-sh-q1',
      num: 1,
      part: 'part1',
      partLabelAr: 'الجزء الأول · نظري',
      shortLabelAr: 'مراحل نظام التصنيف',
      titleEn: 'Briefly describe the main stages of a typical pattern recognition process, from data acquisition to the final decision.',
      titleAr: 'اشرح باختصار مراحل عملية التعرف على الأنماط من جمع البيانات حتى القرار النهائي',
      slideRef: 'Lec 01 · S9–13 & Lec 02 · S15',
      blocks: [
        {
          type: 'list',
          ordered: true,
          items: [
            { leadEn: 'Data Acquisition (Sensing):', textEn: 'Captures raw physical signals and converts them into digital data using sensors.' },
            { leadEn: 'Pre-processing:', textEn: 'Cleans and normalizes raw data (noise removal, resizing, grayscale).' },
            { leadEn: 'Segmentation:', textEn: 'Separates target objects/regions of interest from the background.' },
            { leadEn: 'Feature Extraction:', textEn: 'Converts each object into a numerical feature vector (edges, texture, PCA).' },
            { leadEn: 'Feature Selection:', textEn: 'Keeps the most informative features and drops redundant ones.' },
            { leadEn: 'Training / Learning:', textEn: 'Learns class patterns and model parameters from training data.' },
            { leadEn: 'Classification:', textEn: 'Assigns a new feature vector to a known class (or reject class).' },
            { leadEn: 'Post-processing:', textEn: 'Refines classifier output using context or confidence/distance thresholds.' },
            { leadEn: 'Decision:', textEn: 'Outputs the final action or class label.' }
          ]
        }
      ],
      detailExplainAr: {
        summary: 'احفظها بالترتيب في 9 خطوات سريعة: استشعار ← تنظيف ← فصل الكائن ← استخراج خصائص ← اختيار الأهم ← تدريب ← تصنيف ← تنقيح ← قرار نهائي.',
        points: [
          'أول 5 خطوات تجهيز البيانات (`Acquisition → Pre-processing → Segmentation → Feature Extraction → Feature Selection`).',
          'آخر 4 خطوات النموذج والقرار (`Training → Classification → Post-processing → Decision`).'
        ]
      }
    },
    {
      id: 'pr-sh-q2',
      num: 2,
      part: 'part1',
      partLabelAr: 'الجزء الأول · نظري',
      shortLabelAr: 'المقارنات الخمسة',
      titleEn: 'Differentiate between: (1) Feature selection & feature extraction, (2) Supervised & unsupervised learning, (3) Bayes’ theorem & Naive Bayes classifier, (4) KNN & K-means clustering, (5) Precision, recall, accuracy, & F1-score.',
      titleAr: 'فرّق باختصار بين الأزواج الخمسة المطلوبة',
      slideRef: 'Lec 01, 03, 04, 05, 08–09',
      blocks: [
        {
          type: 'table',
          titleEn: '1) Feature Selection vs. Feature Extraction',
          headers: ['Feature Selection', 'Feature Extraction'],
          rows: [
            ['Picks a subset of original features without changing their meaning.', 'Transforms original features into new combined features in a lower dimension.'],
            ['Methods: Filter, Wrapper, Embedded.', 'Methods: PCA, LDA.']
          ]
        },
        {
          type: 'table',
          titleEn: '2) Supervised vs. Unsupervised Learning',
          headers: ['Supervised Learning', 'Unsupervised Learning'],
          rows: [
            ['Uses labeled data (X, y) to predict classes or values.', 'Uses unlabeled data (X only) to discover hidden clusters.'],
            ['Examples: Naive Bayes, KNN, SVM.', 'Examples: K-Means, PCA.']
          ]
        },
        {
          type: 'table',
          titleEn: '3) Bayes’ Theorem vs. Naive Bayes Classifier',
          headers: ['Bayes’ Theorem', 'Naive Bayes Classifier'],
          rows: [
            ['Exact probability law: P(C|X) = P(X|C)P(C) / P(X).', 'Supervised classifier built on Bayes’ theorem.'],
            ['Makes no independence assumption.', 'Assumes features are conditionally independent given the class: P(X|C) = ∏ P(xⱼ|C).']
          ]
        },
        {
          type: 'table',
          titleEn: '4) KNN vs. K-Means Clustering',
          headers: ['KNN', 'K-Means'],
          rows: [
            ['Supervised classification (needs labels).', 'Unsupervised clustering (no labels).'],
            ['K = nearest labeled neighbors for voting (lazy).', 'K = number of clusters/centroids (iterative).']
          ]
        },
        {
          type: 'table',
          titleEn: '5) Precision, Recall, Accuracy, and F1-Score',
          headers: ['Metric', 'Formula', 'Meaning'],
          rows: [
            ['Accuracy', '(TP + TN) / Total', 'Percentage of all predictions that are correct.'],
            ['Precision', 'TP / (TP + FP)', 'Correctness of positive predictions.'],
            ['Recall', 'TP / (TP + FN)', 'Coverage of actual positives detected.'],
            ['F1-Score', '2(P × R) / (P + R)', 'Harmonic mean balancing Precision and Recall.']
          ]
        }
      ],
      detailExplainAr: {
        summary: 'كل مقارنة متلخصة في سطرين بالظبط جاهزين للحفظ والكتابة في ورقة الامتحان.',
        points: [
          'Selection يختار من الأصل، Extraction يصنع خصائص جديدة (`PCA/LDA`).',
          'KNN موجّه و `K` عدد الجيران؛ K-Means غير موجّه و `K` عدد المجموعات.',
          'Precision مقامه `TP + FP` (توقعات إيجابية)، و Recall مقامه `TP + FN` (إيجابيات حقيقية).'
        ]
      }
    },
    {
      id: 'pr-sh-q3',
      num: 3,
      part: 'part1',
      partLabelAr: 'الجزء الأول · نظري',
      shortLabelAr: 'ξᵢ و C و GridSearchCV',
      titleEn: 'In Support Vector Machines (SVM), explain the roles of (a) slack variables (ξᵢ), (b) the regularization parameter C, and (c) GridSearchCV.',
      titleAr: 'اشرح دور متغيرات التراخي ξᵢ ومعامل التنظيم C و GridSearchCV في SVM',
      slideRef: 'Lec 06–07 · S38–39 & S54–56',
      blocks: [
        {
          type: 'list',
          items: [
            {
              leadEn: '(a) Slack variables (ξᵢ ≥ 0):',
              textEn: 'Allow Soft-Margin SVM to handle noise/overlap via yᵢ(wᵀxᵢ + b) ≥ 1 − ξᵢ. (ξᵢ = 0: outside margin; 0 < ξᵢ < 1: inside margin, correct; ξᵢ ≥ 1: misclassified).'
            },
            {
              leadEn: '(b) Regularization parameter C:',
              textEn: 'Balances wide margin vs. training errors in Min ½||w||² + C Σξᵢ. Large C = high error penalty, narrow margin (overfitting risk); Small C = wider margin, better generalization.'
            },
            {
              leadEn: '(c) GridSearchCV:',
              textEn: 'Tests all hyperparameter combinations (C, gamma, kernel) using k-fold cross-validation, picks the best average score, and refits on the full training set.'
            }
          ]
        },
        {
          type: 'formula',
          formula: 'Min (1/2)||w||² + C Σ ξᵢ   s.t.   yᵢ(wᵀxᵢ + b) ≥ 1 − ξᵢ,  ξᵢ ≥ 0',
          latex: '\\min\\; \\frac{1}{2}\\|w\\|^2 + C\\sum_{i=1}^{n} \\xi_i \\quad \\text{s.t.} \\quad y_i(w^T x_i + b) \\ge 1 - \\xi_i,\\;\\; \\xi_i \\ge 0'
        }
      ],
      detailExplainAr: {
        summary: '`ξᵢ` يسمح بهامش مرن للأخطاء، `C` يوازن بين اتساع الهامش وعقوبة الخطأ، و `GridSearchCV` يختار أفضل قيم `C, gamma, kernel` تلقائياً بـ `Cross-Validation`.',
        points: [
          'قيمة `C` الكبيرة = هامش ضيق وخطر `Overfitting`؛ قيمة `C` الصغيرة = هامش أوسع وتعميم أفضل.'
        ]
      }
    },
    {
      id: 'pr-sh-q4',
      num: 4,
      part: 'part1',
      partLabelAr: 'الجزء الأول · نظري',
      shortLabelAr: 'دوال النواة Kernels',
      titleEn: 'Compare the main kernel functions used in SVM. Briefly describe the characteristics and typical use of the linear, polynomial, radial basis function (RBF), and sigmoid kernels.',
      titleAr: 'قارن بين دوال النواة الأربعة في SVM وخصائص واستخدام كل منها',
      slideRef: 'Lec 06–07 · S46–47',
      blocks: [
        {
          type: 'table',
          headers: ['Kernel', 'Formula', 'Characteristics & Typical Use'],
          rows: [
            ['Linear', 'xᵢᵀxⱼ', 'Straight hyperplane; fast. Used for linearly separable & high-dimensional data.'],
            ['Polynomial', '(xᵢᵀxⱼ + c)ᵈ', 'Curved boundaries of degree d. Used in image processing & polynomial patterns.'],
            ['RBF (Gaussian)', 'exp(−γ ||xᵢ − xⱼ||²)', 'Local similarity controlled by γ; default choice for complex non-linear data.'],
            ['Sigmoid', 'tanh(α xᵢᵀxⱼ + c)', 'Behaves like a two-layer neural network.']
          ]
        }
      ],
      detailExplainAr: {
        summary: 'جدول مباشر بـ 4 صفوف فقط: الاسم + القانون + الاستخدام، وهو بالظبط جدول `Slide 46`.',
        points: [
          'الـ `RBF` هو الافتراضي الأشهر؛ `γ` الكبيرة تعطي حدوداً معقدة (`Overfitting`) و `γ` الصغيرة حدوداً ناعمة.'
        ]
      }
    },
    {
      id: 'pr-sh-q5',
      num: 5,
      part: 'part1',
      partLabelAr: 'الجزء الأول · نظري',
      shortLabelAr: 'مميزات وعيوب SVM',
      titleEn: 'List four strengths and four limitations of SVM.',
      titleAr: 'اذكر 4 مميزات و 4 قيود لخوارزمية SVM',
      slideRef: 'Lec 06–07 · S50',
      blocks: [
        {
          type: 'table',
          headers: ['#', 'Strengths (4)', 'Limitations (4)'],
          rows: [
            ['1', 'Effective in high-dimensional spaces (e.g., images).', 'Memory-intensive (stores support vectors).'],
            ['2', 'Robust to overfitting (with proper C).', 'Sensitive to kernel & hyperparameter choices (C, γ).'],
            ['3', 'Versatile via different kernels.', 'Slow to train on very large datasets.'],
            ['4', 'Works well when features > samples (d > N).', 'No direct probability output (needs Platt scaling).']
          ]
        }
      ],
      detailExplainAr: {
        summary: 'مأخوذة نصاً وبأقصر صياغة من جدول `Slide 50` (4 قوة مقابل 4 ضعف).',
        points: []
      }
    },
    {
      id: 'pr-sh-q6',
      num: 6,
      part: 'part1',
      partLabelAr: 'الجزء الأول · نظري',
      shortLabelAr: 'تقليص الخصائص',
      titleEn: 'List the main feature-reduction techniques and briefly explain the purpose of feature reduction.',
      titleAr: 'اذكر تقنيات تقليص الخصائص الرئيسية واشرح الغرض منها باختصار',
      slideRef: 'Lec 01 · S23–27',
      blocks: [
        {
          type: 'list',
          titleEn: 'Main Techniques:',
          items: [
            { leadEn: 'Feature Selection:', textEn: 'Filter, Wrapper, and Embedded methods (selects a subset of original features).' },
            { leadEn: 'Feature Extraction:', textEn: 'PCA (unsupervised, maximizes variance) and LDA (supervised, maximizes class separation).' }
          ]
        },
        {
          type: 'list',
          titleEn: 'Purpose of Feature Reduction:',
          items: [
            'Avoid the Curse of Dimensionality and remove redundant/irrelevant features.',
            'Speed up training/testing and reduce memory cost.',
            'Reduce overfitting and improve generalization.'
          ]
        }
      ],
      detailExplainAr: {
        summary: 'عائلتان (`Feature Selection`: Filter/Wrapper/Embedded و `Feature Extraction`: PCA/LDA) و 3 أهداف أساسية: إزالة التكرار ولعنة الأبعاد، تسريع الأداء، ومنع الـ `Overfitting`.',
        points: []
      }
    },
    {
      id: 'pr-sh-q7',
      num: 7,
      part: 'part1',
      partLabelAr: 'الجزء الأول · نظري',
      shortLabelAr: 'مصفوفة الالتباس',
      titleEn: 'What is a confusion matrix? Explain how it is used to evaluate a classification model.',
      titleAr: 'ما هي مصفوفة الالتباس وكيف تُستخدم لتقييم نموذج التصنيف؟',
      slideRef: 'Lec 08–09 · S86–87',
      blocks: [
        {
          type: 'definition',
          titleEn: 'Definition:',
          textEn: 'A table comparing actual class labels (rows) against predicted class labels (columns) to summarize classification performance.'
        },
        {
          type: 'list',
          titleEn: 'How It Evaluates a Model:',
          items: [
            'Diagonal values count correct predictions (TP, TN); off-diagonal values show misclassifications (FP, FN) and which classes are confused.',
            'Directly yields Accuracy, Precision, Recall, and F1-Score.',
            'Reveals per-class weaknesses hidden by overall accuracy.'
          ]
        }
      ],
      detailExplainAr: {
        summary: 'صفوف = حقيقي `Actual`، أعمدة = متوقع `Predicted`، القطر = صح، خارج القطر = أخطاء، ومنها نحسب `Accuracy, Precision, Recall, F1`.',
        points: []
      }
    },

    /* =======================================================================
       PART II: NUMERICAL PROBLEMS (Q8 – Q17) — Direct Math, Zero Fluff!
       ======================================================================= */
    {
      id: 'Q8',
      num: 8,
      part: 'part2',
      kind: 'notebook',
      partLabelAr: 'الجزء الثاني · مسائل',
      slideRef: 'Lec 01 · S16–18',
      shortLabelAr: 'حجم العينة N=1000',
      questionEn: 'A university has a population of 1,000 students. A researcher wants to select a representative sample to measure students’ satisfaction with an online learning system. Given N = 1,000, margin of error e = 5%, confidence level = 95% (z = 1.96), and expected proportion p = 0.50 (q = 0.50), calculate the required sample size using the finite-population correction.',
      titleAr: 'حساب حجم العينة الممثِّلة لمجتمع محدود (N = 1,000)',
      formulas: [
        {
          math: 'n₀ = (z² · p · q) / e²,    n = (N · n₀) / (N + n₀ − 1)',
          latex: 'n_0 = \\frac{z^2 \\cdot p \\cdot q}{e^2}, \\qquad n = \\frac{N \\cdot n_0}{N + n_0 - 1}'
        }
      ],
      examSteps: [
        {
          titleEn: '1) Initial sample size n₀:',
          math: 'n₀ = (1.96² × 0.50 × 0.50) / 0.05² = (3.8416 × 0.25) / 0.0025 = 384.16',
          latex: 'n_0 = \\frac{(1.96)^2 \\times 0.50 \\times 0.50}{(0.05)^2} = \\frac{0.9604}{0.0025} = 384.16'
        },
        {
          titleEn: '2) Finite-population correction (N = 1,000):',
          math: 'n = (1000 × 384.16) / (1000 + 384.16 − 1) = 384,160 / 1383.16 = 277.74 → 278',
          latex: 'n = \\frac{1000 \\times 384.16}{1000 + 384.16 - 1} = \\frac{384{,}160}{1383.16} \\approx 277.74 \\implies \\mathbf{278\\;students}'
        }
      ],
      finalAnswerLatex: 'n_0 = 384.16, \\qquad n \\approx 278\\text{ students}',
      explanationAr: {
        overview: 'نعوّض مباشرة لحساب `n₀ = 384.16` ثم نعدّل للمجتمع المحدود `N = 1000` ونقرّب للأعلى إلى `278` طالباً.',
        steps: []
      }
    },
    {
      id: 'Q9',
      num: 9,
      part: 'part2',
      kind: 'notebook',
      partLabelAr: 'الجزء الثاني · مسائل',
      slideRef: 'Lec 03 · S17',
      shortLabelAr: 'بايز Cat vs Dog',
      questionEn: 'An image is to be classified into one of two classes: C₁ = Cat and C₂ = Dog. The observed feature is X = “pointed ears”. Given P(Cat) = 0.4, P(Dog) = 0.6, P(Pointed Ears | Cat) = 0.8, and P(Pointed Ears | Dog) = 0.3, use Bayes’ theorem to calculate P(Cat | Pointed Ears).',
      titleAr: 'حساب P(Cat | Pointed Ears) بنظرية بايز',
      formulas: [
        {
          math: 'P(Cat | X) = [P(X | Cat)·P(Cat)] / P(X),    P(X) = P(X|Cat)P(Cat) + P(X|Dog)P(Dog)',
          latex: 'P(\\text{Cat} \\mid X) = \\frac{P(X \\mid \\text{Cat})\\,P(\\text{Cat})}{P(X)}, \\qquad P(X) = P(X\\mid\\text{Cat})P(\\text{Cat}) + P(X\\mid\\text{Dog})P(\\text{Dog})'
        }
      ],
      examSteps: [
        {
          titleEn: '1) Total probability P(Pointed Ears):',
          math: 'P(X) = (0.8)(0.4) + (0.3)(0.6) = 0.32 + 0.18 = 0.50',
          latex: 'P(X) = (0.8)(0.4) + (0.3)(0.6) = 0.32 + 0.18 = 0.50'
        },
        {
          titleEn: '2) Posterior P(Cat | Pointed Ears):',
          math: 'P(Cat | X) = 0.32 / 0.50 = 0.64   (and P(Dog | X) = 0.18 / 0.50 = 0.36)',
          latex: 'P(\\text{Cat} \\mid X) = \\frac{0.32}{0.50} = \\mathbf{0.64} \\qquad \\bigl(P(\\text{Dog} \\mid X) = 0.36\\bigr)'
        }
      ],
      finalAnswerLatex: 'P(\\text{Cat} \\mid \\text{Pointed Ears}) = 0.64 \\implies \\text{Predict } \\mathbf{Cat}',
      explanationAr: {
        overview: 'نحسب المقام بقاعدة الاحتمال الكلي (`0.50`) ثم نقسم بسط القطة (`0.32`) عليه فيطلع `0.64` (أعلى من الكلب `0.36` ← النتيجة `Cat`).',
        steps: []
      }
    },
    {
      id: 'Q10',
      num: 10,
      part: 'part2',
      kind: 'notebook',
      partLabelAr: 'الجزء الثاني · مسائل',
      slideRef: 'Lec 04 · S14 & S22–24',
      shortLabelAr: 'Naive Bayes + لابلاس',
      questionEn: 'Use the following frequency table to classify a test instance with Outlook = Rainy using the Naive Bayes approach. Calculate the relevant class probabilities and state the predicted value of Play. Assume the table contains all the available training observations.',
      titleAr: 'تصنيف Outlook = Rainy بطريقة Naive Bayes (بدون ومع لابلاس)',
      dataBlocks: [
        {
          type: 'table',
          headers: ['Outlook', 'Play = Yes', 'Play = No'],
          rows: [
            ['Sunny', '2', '3'],
            ['Overcast', '3', '1'],
            ['Rainy', '4', '0'],
            ['Total (N = 13)', '9', '4']
          ]
        }
      ],
      formulas: [
        {
          math: 'P_Laplace(x | C) = [Count(x, C) + 1] / [Count(C) + K]   (K = 3)',
          latex: 'P(C) = \\frac{\\text{Count}(C)}{N}, \\qquad P_{\\text{Laplace}}(x \\mid C) = \\frac{\\text{Count}(x, C) + 1}{\\text{Count}(C) + K} \\quad (K = 3)'
        }
      ],
      examSteps: [
        {
          titleEn: '1) Class Priors (N = 13):',
          math: 'P(Yes) = 9/13 ≈ 0.6923,   P(No) = 4/13 ≈ 0.3077',
          latex: 'P(\\text{Yes}) = \\frac{9}{13} \\approx 0.6923, \\qquad P(\\text{No}) = \\frac{4}{13} \\approx 0.3077'
        },
        {
          titleEn: '2) Without Laplace (zero-frequency on No):',
          math: 'Score(Yes) = (9/13)(4/9) = 4/13 ≈ 0.3077  |  Score(No) = (4/13)(0/4) = 0  ⇒  Play = Yes',
          latex: '\\text{Score}(\\text{Yes}) = \\frac{9}{13}\\times\\frac{4}{9} = 0.3077, \\qquad \\text{Score}(\\text{No}) = \\frac{4}{13}\\times\\frac{0}{4} = 0'
        },
        {
          titleEn: '3) With Laplace Smoothing (K = 3):',
          math: 'P(Rainy|Yes) = (4+1)/(9+3) = 5/12 ≈ 0.4167;  P(Rainy|No) = (0+1)/(4+3) = 1/7 ≈ 0.1429',
          latex: '\\begin{aligned} P_{\\text{Lap}}(\\text{Rainy}\\mid\\text{Yes}) &= \\frac{4+1}{9+3} = \\frac{5}{12} \\approx 0.4167 \\implies \\text{Score}(\\text{Yes}) = \\frac{9}{13}\\times\\frac{5}{12} = 0.2885 \\\\ P_{\\text{Lap}}(\\text{Rainy}\\mid\\text{No}) &= \\frac{0+1}{4+3} = \\frac{1}{7} \\approx 0.1429 \\implies \\text{Score}(\\text{No}) = \\frac{4}{13}\\times\\frac{1}{7} = 0.0440 \\\\ P(\\text{Yes}\\mid\\text{Rainy}) &= \\frac{0.2885}{0.2885+0.0440} \\approx \\mathbf{0.8678}, \\quad P(\\text{No}\\mid\\text{Rainy}) \\approx \\mathbf{0.1322} \\end{aligned}'
        }
      ],
      finalAnswerLatex: '\\text{Predicted: } \\mathbf{Play = Yes} \\quad \\bigl(\\text{Laplace: } P(\\text{Yes}\\mid\\text{Rainy})=0.8678,\\; P(\\text{No}\\mid\\text{Rainy})=0.1322\\bigr)',
      explanationAr: {
        overview: 'لأن خانة `Rainy | No = 0` فيها صفر، حليناها أولاً عادي ثم بتصحيح لابلاس (`K = 3`) مثل `Lec 04 · S22–24`؛ وفي الحالتين النتيجة `Play = Yes`.',
        steps: []
      }
    },
    {
      id: 'Q11',
      num: 11,
      part: 'part2',
      kind: 'notebook',
      partLabelAr: 'الجزء الثاني · مسائل',
      slideRef: 'Lec 05 · S16–19',
      shortLabelAr: 'مسألة KNN (k=3)',
      questionEn: 'Consider the six labeled training samples below. Each sample has two numerical features, X and Y. For the new sample Q = (3, 2.5) and k = 3, calculate the Euclidean distance from Q to each training sample. Then use the three nearest neighbors and majority voting to predict the class of Q.',
      titleAr: 'تصنيف Q = (3, 2.5) بـ KNN (k = 3)',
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
          math: 'd(Q, P) = √[(3 − X)² + (2.5 − Y)²]',
          latex: 'd(Q, P) = \\sqrt{(3 - X)^2 + (2.5 - Y)^2}'
        }
      ],
      examSteps: [
        {
          titleEn: '1) Euclidean distances from Q = (3, 2.5):',
          math: 'A: 2.500 | B: 1.118 | C: 1.803 | D: 1.500 | E: 1.118 | F: 2.062',
          latex: '\\begin{aligned} d(Q,A) &= \\sqrt{(3-1)^2+(2.5-1)^2} = \\sqrt{6.25} = 2.500 \\\\ d(Q,B) &= \\sqrt{(3-2)^2+(2.5-2)^2} = \\sqrt{1.25} \\approx \\mathbf{1.118}\\;(\\text{Red}) \\\\ d(Q,C) &= \\sqrt{(3-4)^2+(2.5-4)^2} = \\sqrt{3.25} \\approx 1.803 \\\\ d(Q,D) &= \\sqrt{(3-3)^2+(2.5-1)^2} = \\sqrt{2.25} = \\mathbf{1.500}\\;(\\text{Blue}) \\\\ d(Q,E) &= \\sqrt{(3-4)^2+(2.5-2)^2} = \\sqrt{1.25} \\approx \\mathbf{1.118}\\;(\\text{Blue}) \\\\ d(Q,F) &= \\sqrt{(3-5)^2+(2.5-3)^2} = \\sqrt{4.25} \\approx 2.062 \\end{aligned}'
        },
        {
          titleEn: '2) Top k = 3 nearest neighbors & majority vote:',
          math: 'B (1.118, Red), E (1.118, Blue), D (1.500, Blue)  ⇒  Blue: 2 votes, Red: 1 vote',
          latex: 'N_3(Q) = \\{B\\;(\\text{Red}),\\; E\\;(\\text{Blue}),\\; D\\;(\\text{Blue})\\} \\implies \\text{Blue} = 2,\\; \\text{Red} = 1'
        }
      ],
      finalAnswerLatex: '\\text{Predicted Class of } Q = \\mathbf{Blue}',
      explanationAr: {
        overview: 'نحسب المسافات الستة ونأخذ أصغر 3 مسافات (`B, E, D`) فيكسب `Blue` بصوتين مقابل صوت لـ `Red`.',
        steps: []
      }
    },
    {
      id: 'Q12',
      num: 12,
      part: 'part2',
      kind: 'notebook',
      partLabelAr: 'الجزء الثاني · مسائل',
      slideRef: 'Lec 06–07 · S12',
      shortLabelAr: 'الدالة التمييزية g(x)',
      questionEn: 'A linear classifier uses the discriminant function g(x) = 2x₁ + x₂ − 5. For the point x = (3, 2), calculate the discriminant score and determine the predicted class using the rule g(x) > 0 for the positive class and g(x) < 0 for the negative class.',
      titleAr: 'حساب قيمة g(x) وتصنيف النقطة x = (3, 2)',
      formulas: [
        {
          math: 'g(x) = 2x₁ + x₂ − 5',
          latex: 'g(x) = 2x_1 + x_2 - 5'
        }
      ],
      examSteps: [
        {
          titleEn: 'Direct substitution at x = (3, 2):',
          math: 'g(3, 2) = 2(3) + 2 − 5 = 6 + 2 − 5 = +3 > 0',
          latex: 'g(3, 2) = 2(3) + 2 - 5 = +3 > 0'
        }
      ],
      finalAnswerLatex: 'g(3, 2) = +3 > 0 \\implies \\mathbf{Positive\\;Class\\;(+1)}',
      explanationAr: {
        overview: 'تعويض مباشر بـ `x₁ = 3, x₂ = 2` يعطي `+3 > 0` إذن الفئة الموجبة (`+1`).',
        steps: []
      }
    },
    {
      id: 'Q13',
      num: 13,
      part: 'part2',
      kind: 'notebook',
      partLabelAr: 'الجزء الثاني · مسائل',
      slideRef: 'Lec 06–07 · S18–19',
      shortLabelAr: 'تحديث البيرسبترون',
      questionEn: 'Write the main steps of the Perceptron Learning Algorithm. Then perform one update for the following training example: x = (2, 1), y = +1, initial weights w = (0, 0), initial bias b = −1, and learning rate η = 1. Use the update rule when the example is misclassified.',
      titleAr: 'خطوات البيرسبترون + تحديث واحد للأوزان والانحياز',
      formulas: [
        {
          math: 'g(x) = wᵀx + b,   w_new = w_old + η·y·x,   b_new = b_old + η·y',
          latex: 'g(x) = w^T x + b, \\qquad w_{\\text{new}} = w_{\\text{old}} + \\eta y x, \\qquad b_{\\text{new}} = b_{\\text{old}} + \\eta y'
        }
      ],
      examSteps: [
        {
          titleEn: 'Algorithm Steps:',
          textEn: '1) Initialize w, b. 2) Compute g(x) = wᵀx + b and predict ŷ = +1 if g(x) ≥ 0 else −1. 3) If ŷ ≠ y, update w_new = w_old + ηyx and b_new = b_old + ηy. 4) Repeat over epochs until convergence.'
        },
        {
          titleEn: '1) Initial score & prediction:',
          math: 'g(x) = (0)(2) + (0)(1) − 1 = −1 < 0  ⇒  ŷ = −1 ≠ y (+1)  [Misclassified]',
          latex: 'g(x) = (0)(2) + (0)(1) - 1 = -1 < 0 \\implies \\hat{y} = -1 \\neq +1 \\;(\\text{Misclassified})'
        },
        {
          titleEn: '2) Parameter update (η = 1, y = +1):',
          math: 'w_new = (0, 0) + (1)(+1)(2, 1) = (2, 1),    b_new = −1 + (1)(+1) = 0',
          latex: 'w_{\\text{new}} = (0, 0) + (1)(+1)(2, 1) = (2, 1), \\qquad b_{\\text{new}} = -1 + (1)(+1) = 0'
        },
        {
          titleEn: '3) Verify:',
          math: 'g_new(x) = 2(2) + 1(1) + 0 = 5 ≥ 0  ⇒  ŷ_new = +1 ✓',
          latex: 'g_{\\text{new}}(x) = 2(2) + 1(1) + 0 = 5 \\ge 0 \\implies \\hat{y}_{\\text{new}} = +1\\;\\checkmark'
        }
      ],
      finalAnswerLatex: 'w_{\\text{new}} = (2, 1), \\qquad b_{\\text{new}} = 0',
      explanationAr: {
        overview: 'التوقع الابتدائي `-1` عكس `+1` فنحدّث الأوزان إلى `(2, 1)` والانحياز إلى `0`، وعند التحقق تصبح `g = 5` يعني `+1` صحيح.',
        steps: []
      }
    },
    {
      id: 'Q14',
      num: 14,
      part: 'part2',
      kind: 'notebook',
      partLabelAr: 'الجزء الثاني · مسائل',
      slideRef: 'Lec 06–07 · S33',
      shortLabelAr: 'هامش SVM لـ (3,4)',
      questionEn: 'A linear SVM has weight vector w = (3, 4) and bias b = −5. Calculate the geometric margin width between the two supporting hyperplanes.',
      titleAr: 'حساب عرض الهامش الهندسي لـ w = (3, 4)',
      formulas: [
        {
          math: 'M = 2 / ||w||',
          latex: 'M = \\frac{2}{\\|w\\|}'
        }
      ],
      examSteps: [
        {
          titleEn: '1) Compute ||w|| and M:',
          math: '||w|| = √(3² + 4²) = √25 = 5  ⇒  M = 2 / 5 = 0.4',
          latex: '\\|w\\| = \\sqrt{3^2 + 4^2} = \\sqrt{25} = 5 \\implies M = \\frac{2}{5} = \\mathbf{0.4}'
        }
      ],
      finalAnswerLatex: 'M = 0.4',
      explanationAr: {
        overview: 'نعوّض `w = (3, 4)` مباشرة: الطول `5` والهامش `2/5 = 0.4` (قيمة `b` لا تدخل في حساب عرض الهامش).',
        steps: []
      }
    },
    {
      id: 'Q15',
      num: 15,
      part: 'part2',
      kind: 'notebook',
      partLabelAr: 'الجزء الثاني · مسائل',
      slideRef: 'Lec 06–07 · S31 & S36',
      shortLabelAr: 'مقارنة نموذجي SVM',
      questionEn: 'Two linear SVM models are trained on the same dataset: Model 1: w = (1, 2), b = −6; Model 2: w = (4, 5), b = −9. Calculate the margin width of each model using M = 2/||w||. Which model has the larger margin? Based on margin width alone, which model would you prefer?',
      titleAr: 'مقارنة عرض الهامش بين Model 1 و Model 2',
      formulas: [
        {
          math: 'M = 2 / ||w||',
          latex: 'M = \\frac{2}{\\|w\\|}'
        }
      ],
      examSteps: [
        {
          titleEn: '1) Model 1 — w₁ = (1, 2):',
          math: '||w₁|| = √(1² + 2²) = √5 ≈ 2.2361  ⇒  M₁ = 2 / √5 ≈ 0.8944',
          latex: '\\|w_1\\| = \\sqrt{1^2 + 2^2} = \\sqrt{5} \\approx 2.2361 \\implies M_1 = \\frac{2}{\\sqrt{5}} \\approx \\mathbf{0.8944}'
        },
        {
          titleEn: '2) Model 2 — w₂ = (4, 5):',
          math: '||w₂|| = √(4² + 5²) = √41 ≈ 6.4031  ⇒  M₂ = 2 / √41 ≈ 0.3123',
          latex: '\\|w_2\\| = \\sqrt{4^2 + 5^2} = \\sqrt{41} \\approx 6.4031 \\implies M_2 = \\frac{2}{\\sqrt{41}} \\approx \\mathbf{0.3123}'
        },
        {
          titleEn: '3) Decision:',
          math: 'M₁ (0.8944) > M₂ (0.3123)  ⇒  Prefer Model 1 (wider margin = better generalization).',
          latex: 'M_1 > M_2 \\implies \\mathbf{Model\\;1} \\text{ has the larger margin and is preferred.}'
        }
      ],
      finalAnswerLatex: 'M_1 \\approx 0.8944,\\quad M_2 \\approx 0.3123 \\implies \\mathbf{Prefer\\;Model\\;1}',
      explanationAr: {
        overview: 'النموذج الأول هامشه `0.8944` أكبر من الثاني `0.3123`، والهامش الأوسع أفضل دائماً للتعميم.',
        steps: []
      }
    },
    {
      id: 'Q16',
      num: 16,
      part: 'part2',
      kind: 'notebook',
      partLabelAr: 'الجزء الثاني · مسائل',
      slideRef: 'Lec 06–07 · S57–61',
      shortLabelAr: 'تفسير GridSearchCV',
      questionEn: 'The following results are obtained after tuning an SVM model with GridSearchCV: Best parameters: C = 10, gamma = 0.01, kernel = "rbf"; Best cross-validation score = 0.95; test accuracy = 0.93. Answer: (a) What does C = 10 indicate? (b) What is the role of gamma = 0.01 in the RBF kernel? (c) Give possible reasons why the test accuracy is lower than the cross-validation score. (d) Do these results alone provide sufficient evidence of overfitting or underfitting? Explain.',
      titleAr: 'تفسير نتائج GridSearchCV (إجابات قصيرة ومباشرة)',
      examSteps: [
        {
          titleEn: '(a) C = 10:',
          textEn: 'Moderately high misclassification penalty — prioritizes fitting training points with a narrower margin.'
        },
        {
          titleEn: '(b) gamma = 0.01 (RBF):',
          textEn: 'Low gamma gives each point a wide influence radius, producing a smoother, less complex decision boundary.'
        },
        {
          titleEn: '(c) Why Test (0.93) < CV (0.95):',
          textEn: 'Normal small drop (0.02): parameters were tuned on CV folds, while the test set is completely unseen independent data.'
        },
        {
          titleEn: '(d) Overfitting or Underfitting?:',
          textEn: 'No — both scores are high (no underfitting) and the 0.02 gap is tiny (no clear overfitting). Indicates a good fit with strong generalization.'
        }
      ],
      finalAnswerLatex: '\\text{Good Fit \\& Strong Generalization}\\;(\\text{CV}=0.95,\\;\\text{Test}=0.93,\\;\\Delta=0.02)',
      explanationAr: {
        overview: 'نفس `Solved Problem 8` (`S57–61`) مختصراً في 4 سطور مباشرة للامتحان.',
        steps: []
      }
    },
    {
      id: 'Q17',
      num: 17,
      part: 'part2',
      kind: 'notebook',
      partLabelAr: 'الجزء الثاني · مسائل',
      slideRef: 'Lec 06–07 · S62',
      shortLabelAr: 'فحص المتجهات الداعمة',
      questionEn: 'Consider a linear SVM with w = (2, 3) and b = −6. (a) Calculate the margin width M = 2/||w||. (b) For each point below, calculate yᵢ(wᵀxᵢ + b). Under the canonical-margin condition, identify any point satisfying yᵢ(wᵀxᵢ + b) = 1.',
      titleAr: 'حساب الهامش وفحص شرط المتجهات الداعمة yᵢ(wᵀxᵢ + b) = 1',
      dataBlocks: [
        {
          type: 'table',
          headers: ['Point', 'Coordinates & Label'],
          rows: [
            ['A', 'x = (1, 2), y = +1'],
            ['B', 'x = (3, 0), y = +1'],
            ['C', 'x = (0, 0), y = −1'],
            ['D', 'x = (1, 1), y = −1']
          ]
        }
      ],
      formulas: [
        {
          math: 'M = 2 / ||w||,    Condition: yᵢ(2x₁ + 3x₂ − 6) = 1',
          latex: 'M = \\frac{2}{\\|w\\|}, \\qquad y_i(2x_1 + 3x_2 - 6) = 1'
        }
      ],
      examSteps: [
        {
          titleEn: '(a) Margin width M:',
          math: '||w|| = √(2² + 3²) = √13 ≈ 3.6056  ⇒  M = 2 / √13 ≈ 0.5547',
          latex: '\\|w\\| = \\sqrt{2^2 + 3^2} = \\sqrt{13} \\approx 3.6056 \\implies M = \\frac{2}{\\sqrt{13}} \\approx \\mathbf{0.5547}'
        },
        {
          titleEn: '(b) Evaluate yᵢ(wᵀxᵢ + b) for each point:',
          math: 'A: (+1)(2) = 2 | B: (+1)(0) = 0 | C: (−1)(−6) = 6 | D: (−1)(−1) = 1 ✓',
          latex: '\\begin{aligned} A\\;(1,2),\\;y=+1: &\\quad (+1)\\bigl[2(1)+3(2)-6\\bigr] = (+1)(2) = 2 \\\\ B\\;(3,0),\\;y=+1: &\\quad (+1)\\bigl[2(3)+3(0)-6\\bigr] = (+1)(0) = 0 \\\\ C\\;(0,0),\\;y=-1: &\\quad (-1)\\bigl[2(0)+3(0)-6\\bigr] = (-1)(-6) = 6 \\\\ D\\;(1,1),\\;y=-1: &\\quad (-1)\\bigl[2(1)+3(1)-6\\bigr] = (-1)(-1) = \\mathbf{1}\\;\\checkmark \\end{aligned}'
        }
      ],
      finalAnswerLatex: '(a)\\; M = \\frac{2}{\\sqrt{13}} \\approx 0.5547, \\qquad (b)\\; \\text{Only } \\mathbf{D = (1, 1)}\\text{ satisfies } y_i(w^T x_i + b) = 1',
      explanationAr: {
        overview: 'الهامش `2/√13 ≈ 0.5547`، وبالتعويض والضرب في إشارة `yᵢ` نجد أن النقطة `D` فقط هي التي تساوي `1` (المتجه الداعم الوحيد).',
        steps: []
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
      partLabelAr: 'الجزء الثالث · كشف الوجوه',
      slideRef: 'Lec 08–09 · S59 & S62',
      shortLabelAr: 'قص الوجه بـ Haar Cascade',
      questionEn: 'A Haar Cascade face detector returns the bounding-box coordinates x = 100, y = 50, width = 80, and height = 100. Describe the image region that should be extracted.',
      titleAr: 'تحديد وقص منطقة الوجه من إحداثيات Haar Cascade',
      formulas: [
        {
          math: 'face = gray[y : y + h,  x : x + w]   →   shape = (h, w)',
          latex: '\\text{face} = \\text{gray}[y : y+h,\\; x : x+w]'
        }
      ],
      examSteps: [
        {
          titleEn: 'Extracted Region & NumPy Slice:',
          math: 'Top-Left = (100, 50) → Bottom-Right = (180, 150)  |  Rows: 50..150 (h=100), Cols: 100..180 (w=80)',
          latex: '\\text{Top-Left} = (100, 50), \\quad \\text{Bottom-Right} = (180, 150), \\quad \\text{Shape} = (100, 80)',
          code: 'face = gray[50:150, 100:180]  # shape = (100, 80) = (height, width)'
        }
      ],
      finalAnswerLatex: '\\text{face} = \\text{gray}[50:150,\\; 100:180], \\qquad \\text{Region: } x\\in[100,180],\\; y\\in[50,150],\\; \\text{Shape}=(100,80)',
      explanationAr: {
        overview: 'في `NumPy` نكتب الصفوف (`y:y+h`) قبل الأعمدة (`x:x+w`) فتصبح `gray[50:150, 100:180]` وأبعادها `(100, 80)`.',
        steps: []
      }
    },
    {
      id: 'pr-sh-q19',
      num: 19,
      part: 'part3',
      partLabelAr: 'الجزء الثالث · كشف الوجوه',
      shortLabelAr: 'كود SVM ورفض المجهولين',
      titleEn: 'An SVM classifier has been trained using face images from 40 registered students. A new face is captured, but the person may not be among those 40 students. Write Python code that implements an SVM-based face classification system using suitable feature vectors and labels. Explain how the classifier assigns a class to a new face, and discuss why a conventional SVM classifier may incorrectly assign an unknown person to one of the known classes. Suggest a suitable strategy for handling unknown or unregistered faces.',
      titleAr: 'كود بايثون مختصر لـ SVM للتعرف على الوجوه + شرح التصنيف وسبب خطأ المجهولين وطريقة رفضهم',
      slideRef: 'Lec 08–09 · S80–91 & Lab 09',
      blocks: [
        {
          type: 'code',
          titleEn: '1) Python Code (SVM + PCA + Unknown-Face Rejection):',
          content: `from sklearn.model_selection import train_test_split
from sklearn.decomposition import PCA
from sklearn.svm import SVC
from sklearn.neighbors import NearestNeighbors

# Split & normalize flattened face vectors X and student labels y (40 classes)
X_train, X_test, y_train, y_test = train_test_split(X / 255.0, y, test_size=0.2, stratify=y, random_state=42)

# PCA fitted on training set only (avoids data leakage)
pca = PCA(n_components=100)
X_train_pca = pca.fit_transform(X_train)
X_test_pca = pca.transform(X_test)

# Train RBF-SVM classifier
svm = SVC(kernel="rbf", C=10, gamma="scale")
svm.fit(X_train_pca, y_train)

# Distance-based unknown-face rejection
nn = NearestNeighbors(n_neighbors=1).fit(X_train_pca)

def recognize_face(new_face, threshold=15.0):
    vec = pca.transform((new_face / 255.0).reshape(1, -1))
    dist = nn.kneighbors(vec)[0][0][0]
    if dist > threshold:
        return "Unknown"
    return svm.predict(vec)[0]`
        },
        {
          type: 'list',
          titleEn: '2) Explanation & Rejection Strategy:',
          items: [
            {
              leadEn: 'How SVM assigns a class:',
              textEn: 'The new face is preprocessed, projected via pca.transform(), scored by the 40-class SVM hyperplanes, and assigned the class with the highest score (ŷ = arg max gₖ(x)).'
            },
            {
              leadEn: 'Why conventional SVM misclassifies unknown faces:',
              textEn: 'SVM assumes a closed set—it partitions the entire feature space among the 40 known classes, forcing any unregistered face into the closest known student.'
            },
            {
              leadEn: 'Strategy to handle unknown faces:',
              textEn: 'Compute the minimum Euclidean distance d_min to training faces in PCA space (or use SVM confidence probabilities); if d_min > threshold T (calibrated on validation data), reject as "Unknown".'
            }
          ]
        }
      ],
      detailExplainAr: {
        summary: 'الكود مختصر وجاهز للكتابة في ورقة الامتحان (20 سطر): تطبيع + `PCA` على التدريب فقط + `SVC` + رفض المجهول بشرط `dist > threshold`.',
        points: [
          'سبب الخطأ مع المجهولين: الـ `SVM` مصنّف مغلق (`Closed-set`) فيُجبر أي وجه غريب على دخول إحدى الـ 40 فئة.',
          'الحل: فحص أقل مسافة `d_min` في فضاء `PCA`؛ لو أكبر من العتبة `T` يرجّع `"Unknown"`.'
        ]
      }
    }
  ]
});
