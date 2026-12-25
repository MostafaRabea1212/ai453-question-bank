window.DL_LECTURES.push({
  id: 2,
  number: 2,
  titleEn: "Deep Learning Foundations",
  titleAr: "أساسيات التعلم العميق",
  subtitleAr: "مكونات التعلم الخاضع للإشراف، دوال الخسارة MSE و CE، التحسين، المقاييس، وتقسيم البيانات",
  summarySections: [
    {
      id: "dl2-alg",
      titleEn: "What Is a Learning Algorithm? & Five Core Components",
      isSupplement: false,
      slideRef: "Week 2 · Slides 3–4",
      blocks: [
        {
          type: "definition",
          titleEn: "What Is a Learning Algorithm?",
          textEn: "Definition:\nA learning algorithm uses data to improve a model's performance on a task through experience, without being explicitly programmed for every case.",
          arabicPrefix: "الترجمة والشرح:",
          arabicNote: "خوارزمية التعلم هي طريقة بتستخدم البيانات عشان تحسّن أداء نموذج في مهمة معينة عن طريق الخبرة، من غير ما نبرمجلها قواعد صريحة لكل حالة."
        },
        {
          type: "list",
          titleEn: "2. Five Core Components of Supervised Learning — Every supervised learning system has five main components:",
          ordered: true,
          items: [
            { leadEn: "Dataset:", textEn: "Data used to train the model.", arabicNote: "مجموعة البيانات المستخدمة لتدريب النموذج." },
            { leadEn: "Model:", textEn: "A system with adjustable parameters.", arabicNote: "نظام يحتوي على معاملات وأوزان قابلة للتعديل والتعلم." },
            { leadEn: "Loss Function:", textEn: "Measures the model's errors.", arabicNote: "دالة الخسارة: بتقيس مقدار أخطاء النموذج." },
            { leadEn: "Optimizer:", textEn: "Adjusts parameters to reduce errors.", arabicNote: "المُحسّن: بيعدّل المعاملات والأوزان عشان يقلل الأخطاء." },
            { leadEn: "Evaluation:", textEn: "Measures how well the model performs on new data.", arabicNote: "التقييم: بيقيس مدى جودة أداء النموذج على بيانات جديدة لم يرها من قبل." }
          ]
        },
        {
          type: "diagram",
          titleEn: "The Core Training Loop",
          svg: `<svg viewBox="0 0 650 175" width="630" height="170" xmlns="http://www.w3.org/2000/svg" font-family="Inter, sans-serif">
            <rect x="14" y="10" width="622" height="150" rx="10" fill="none" stroke="#eab308" stroke-width="2"/>
            <rect x="34" y="34" width="110" height="58" rx="7" fill="#1e3a5f"/>
            <text x="89" y="68" fill="#fff" font-size="14" font-weight="700" text-anchor="middle">Data</text>
            <rect x="192" y="34" width="110" height="58" rx="7" fill="#2b4f8c"/>
            <text x="247" y="68" fill="#fff" font-size="14" font-weight="700" text-anchor="middle">Model</text>
            <rect x="350" y="34" width="110" height="58" rx="7" fill="#c2921e"/>
            <text x="405" y="68" fill="#fff" font-size="14" font-weight="700" text-anchor="middle">Loss</text>
            <rect x="508" y="34" width="110" height="58" rx="7" fill="#2d7a5b"/>
            <text x="563" y="68" fill="#fff" font-size="14" font-weight="700" text-anchor="middle">Optimizer</text>
            <defs><marker id="arrDL2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,1 L9,5 L0,9 z" fill="#1e3a5f"/></marker></defs>
            <line x1="144" y1="63" x2="188" y2="63" stroke="#1e3a5f" stroke-width="2.2" marker-end="url(#arrDL2)"/>
            <line x1="302" y1="63" x2="346" y2="63" stroke="#1e3a5f" stroke-width="2.2" marker-end="url(#arrDL2)"/>
            <line x1="460" y1="63" x2="504" y2="63" stroke="#1e3a5f" stroke-width="2.2" marker-end="url(#arrDL2)"/>
            <path d="M563 92 L563 130 L89 130 L89 96" fill="none" stroke="#1e3a5f" stroke-width="2.2" marker-end="url(#arrDL2)"/>
            <text x="326" y="148" fill="#64748b" font-size="12" font-style="italic" text-anchor="middle">Updated Model → feeds back into next iteration</text>
          </svg>`,
          captionAr: "Data → Model → Loss → Optimizer → Updated Model, in a labeled loop.\nالترجمة: حلقة التدريب الأساسية: البيانات تدخل للنموذج ← نحسب دالة الخسارة ← المُحسّن يعدّل الأوزان ← يطلع نموذج محدّث يدخل في التكرار اللي بعده."
        }
      ]
    },
    {
      id: "dl2-mitchell",
      titleEn: "Mitchell's Classic Formulation (T, P, E)",
      isSupplement: true,
      slideRef: "Week 2 · Slide 3",
      blocks: [
        {
          type: "definition",
          titleEn: "Mitchell's Classic Formulation",
          textEn: "A learning algorithm is a procedure that uses data to improve a model's performance on a task (T), measured by some performance metric (P), through experience (E) — without being explicitly programmed for every case.",
          arabicNote: "احفظ الرموز الثلاثة لتعريف Mitchell الشهير: T = Task (المهمة)، P = Performance metric (مقياس الأداء)، E = Experience (الخبرة/البيانات)."
        }
      ]
    },
    {
      id: "dl2-data",
      titleEn: "Dataset, Features, and Labels",
      isSupplement: false,
      slideRef: "Week 2 · Slide 5",
      blocks: [
        {
          type: "definition",
          titleEn: "Dataset",
          textEn: "> A collection of examples, each described by a set of features.",
          arabicPrefix: "الترجمة والشرح:",
          arabicNote: "مجموعة البيانات: مجموعة من الأمثلة، وكل مثال بيتوصف بمجموعة من الخصائص (`Features`)."
        },
        {
          type: "definition",
          titleEn: "Features",
          textEn: "> The measurable input attributes of each example.",
          arabicPrefix: "الترجمة والشرح:",
          arabicNote: "الخصائص: الصفات أو القيم المدخلة القابلة للقياس اللي بتوصف كل مثال."
        },
        {
          type: "definition",
          titleEn: "Label",
          textEn: "> In supervised learning, the target the model should predict.",
          arabicPrefix: "الترجمة والشرح:",
          arabicNote: "الوسم أو الهدف: في التعلم بإشراف، هي القيمة الصحيحة أو النتيجة المستهدفة اللي المفروض النموذج يتنبأ بيها."
        }
      ]
    },
    {
      id: "dl2-housing",
      titleEn: "Features vs. Label — Worked Housing Example",
      isSupplement: true,
      slideRef: "Week 2 · Slides 5–6",
      blocks: [
        {
          type: "callout",
          kind: "note",
          titleAr: "تحذير مهم من السلايد",
          textEn: "Confusing inputs and targets is one of the most common early errors; practice identifying features vs. labels before any model is introduced.",
          textAr: "الخلط بين المدخلات (Features) والأهداف (Labels) من أكتر الأخطاء الشائعة في البداية — في مثال أسعار البيوت: المساحة وعدد الغرف والعمر هما Features، والسعر هو الـ Label."
        },
        {
          type: "table",
          titleEn: "Features vs. Label in a Housing Dataset:",
          headers: ["House", "Size (sqft) [Feature]", "Bedrooms [Feature]", "Age (yrs) [Feature]", "Price ($) [Label]"],
          rows: [
            ["#1", "1,400", "3", "12", "285,000"],
            ["#2", "2,100", "4", "5", "412,000"],
            ["#3", "980", "2", "30", "198,000"]
          ],
          captionAr: "Size, bedrooms, and age are features (inputs); price is the label (target).\nالترجمة: المساحة وعدد غرف النوم وعمر البيت هي الخصائص المدخلة (`Features`)، أما السعر فهو الهدف المطلوب التنبؤ به (`Label`)."
        }
      ]
    },
    {
      id: "dl2-loss-concepts",
      titleEn: "Objective & Loss Functions — MSE vs. Cross-Entropy Comparison",
      isSupplement: true,
      slideRef: "Week 2 · Slides 7–10",
      blocks: [
        {
          type: "list",
          titleEn: "Formalizing 'Good Performance':",
          items: [
            { leadEn: "Objective / Loss Function:", textEn: "Formalizes what 'good performance' means numerically; expressed as a loss function to be minimized. Conceptually defines a 'landscape' the optimizer must navigate.", arabicNote: "دالة الهدف/الخسارة بتحوّل معنى 'أداء جيد' لرقم بنحاول نصغّره، وبترسم 'سطح خسارة' (Landscape) المُحسّن بيمشي فيه عشان ينزل لأقل نقطة." },
            { leadEn: "MSE Key Property:", textEn: "MSE = (1/n) Σ (yᵢ − ŷᵢ)². Squaring penalizes larger errors disproportionately more than smaller ones. Used for regression tasks (continuous numerical targets).", arabicNote: "التربيع في MSE بيعاقب الأخطاء الكبيرة بشدة أكبر بكتير من الأخطاء الصغيرة، وتُستخدم لمسائل الانحدار (Regression)." },
            { leadEn: "Cross-Entropy Key Property:", textEn: "CE = − Σ yᵢ · ln(ŷᵢ) (using natural logarithm ln, base e; often written log in slides). Used for classification tasks; rewards confident, correct predictions and punishes confident, wrong ones. Example: P(cat) = 0.8 → −ln(0.8) ≈ 0.223, whereas P(cat) = 0.2 → −ln(0.2) ≈ 1.609 (a much larger penalty for being confidently wrong!).", arabicNote: "في Cross-Entropy (باستخدام اللوغاريتم الطبيعي `ln` للأساس `e`) لو الموديل واثق صح (`0.8`) الخسارة صغيرة (`0.223`)، ولو واثق غلط (أدى احتمال `0.2` بس للفئة الصحيحة) الخسارة بتقفز لـ `1.609` كعقاب شديد!" }
          ]
        },
        {
          type: "table",
          titleEn: "MSE vs. Cross-Entropy at a Glance:",
          headers: ["Property", "MSE", "Cross-Entropy"],
          rows: [
            ["Formula", "(1/n) Σ (y − ŷ)²", "− Σ y · ln(ŷ)  (natural log, base e)"],
            ["Best for", "Regression", "Classification"],
            ["Output range", "[ 0, ∞ )", "[ 0, ∞ ) (0 = perfect)"]
          ],
          captionPrefix: "الترجمة والشرح:",
          captionAr: "مقارنة سريعة: دالة `MSE` أنسب لمسائل الانحدار (`Regression` — توقع أرقام مستمرة)، ودالة `Cross-Entropy` أنسب لمسائل التصنيف (`Classification`)، وكلاهما يخرج قيماً من `0` إلى ما لا نهاية حيث `0` يعني توقّع مثالي بدون خطأ."
        }
      ]
    },
    {
      id: "dl2-loss-exams",
      titleEn: "Exam Questions – Loss Functions",
      isSupplement: false,
      slideRef: "Week 2 · Slides 8–9",
      blocks: [
        {
          type: "example",
          titleEn: "Question 1: Mean Squared Error (MSE)",
          badgeAr: "Model Answer",
          given: [
            "True prices = [300k, 250k]",
            "Predicted prices = [280k, 260k]"
          ],
          required: [
            "Calculate the errors.",
            "Calculate the squared errors.",
            "Calculate the Mean Squared Error (MSE)."
          ],
          steps: [
            { titleEn: "Step 1: Calculate Errors", math: "Error = yᵢ − ŷᵢ\n• First:  300k − 280k = 20k\n• Second: 250k − 260k = −10k\nErrors = [20k, −10k]" },
            { titleEn: "Step 2: Square the Errors", math: "• (20k)² = 400M\n• (−10k)² = 100M\nSquared Errors = [400M, 100M]" },
            { titleEn: "Step 3: Calculate MSE", math: "MSE = (400M + 100M) / 2 = 250M" }
          ],
          finalAnswer: "MSE = 250M",
          noteAr: "الترجمة والشرح: المطلوب حساب الأخطاء ثم مربعات الأخطاء ثم متوسط مربع الخطأ (`MSE`). طرحنا كل سعر متوقع من السعر الحقيقي (`20k` و `−10k`)، بعدين ربّعنا الأخطاء (`400M` و `100M` لأن تربيع الألف `k` بيساوي مليون `M`)، وفي الآخر جبنا المتوسط بقسمة المجموع على `2` فطلع الناتج `250M`."
        },
        {
          type: "example",
          titleEn: "Question 2: Cross-Entropy Loss",
          badgeAr: "Model Answer",
          given: [
            "True class = Cat",
            "Actual value (y) = 1",
            "Predicted probability P(cat) = 0.8"
          ],
          required: [
            "Calculate Cross-Entropy Loss."
          ],
          steps: [
            { titleEn: "Step 1: Write the formula (natural log ln, base e)", math: "CE = −y × ln(ŷ)" },
            { titleEn: "Step 2: Substitute the values", math: "CE = −1 × ln(0.8)" },
            { titleEn: "Step 3: Calculate", math: "CE ≈ 0.223" }
          ],
          finalAnswer: "CE ≈ 0.223",
          noteAr: "الترجمة والشرح: الفئة الحقيقية قطة (`y = 1`) والنموذج توقّع احتمال القطة `0.8`. عوضنا مباشرة في قانون الخسارة `CE = −y × ln(ŷ)` (مع ملاحظة أن `log` في التعلم العميق تعني اللوغاريتم الطبيعي `ln` للأساس `e`) فطلع الناتج تقريباً `0.223` (خسارة صغيرة لأن توقّع النموذج قريب من `1`)."
        }
      ]
    },
    {
      id: "dl2-opt",
      titleEn: "Optimization Algorithms & Gradient Descent (Conceptual Look)",
      isSupplement: true,
      slideRef: "Week 2 · Slide 11",
      blocks: [
        {
          type: "definition",
          titleEn: "Optimization Algorithms",
          textEn: "Optimization algorithms are the procedures that adjust model parameters to reduce the loss.",
          arabicNote: "خوارزميات التحسين هي الإجراءات اللي بتعدّل أوزان ومعاملات الموديل عشان تقلل دالة الخسارة."
        },
        {
          type: "list",
          titleEn: "Gradient Descent (Conceptual):",
          items: [
            { textEn: "Iteratively take small steps in the direction that most reduces the loss.", arabicNote: "بتاخد خطوات صغيرة متكررة في الاتجاه اللي بيقلل الخسارة بأسرع شكل." },
            { textEn: "Think of the loss as a landscape with hills and valleys — the optimizer is trying to walk downhill to the lowest point.", arabicNote: "تخيّل الخسارة كأرض فيها تلال ووديان، والـ Optimizer بيحاول ينزل لتحت لأوطى نقطة (أقل خطأ)." }
          ]
        }
      ]
    },
    {
      id: "dl2-metrics",
      titleEn: "Evaluation Metrics & Confusion Matrix",
      isSupplement: false,
      slideRef: "Week 2 · Slides 12–13",
      blocks: [
        {
          type: "callout",
          kind: "note",
          titleAr: "ملاحظة من أول Slide 12 — Loss ≠ a Meaningful Metric",
          textEn: "Loss is not the same as a meaningful business or scientific metric.",
          textAr: "دالة الخسارة (Loss) دي للتدريب فقط، ومش دايماً بتعبر عن مقياس عملي أو علمي مفهوم لصاحب القرار."
        },
        {
          type: "list",
          items: [
            { leadEn: "Classification metrics:", textEn: "Accuracy, Precision, Recall, F1-score, and the Confusion Matrix.", arabicNote: "مقاييس التصنيف: الدقة الكلية (`Accuracy`)، دقة التوقع الموجب (`Precision`)، الاستدعاء (`Recall`)، مقياس `F1`، ومصفوفة الارتباك (`Confusion Matrix`)." },
            { leadEn: "Regression metrics:", textEn: "MAE, MSE, and R².", arabicNote: "مقاييس الانحدار: متوسط الخطأ المطلق (`MAE`)، متوسط مربع الخطأ (`MSE`)، ومعامل التحديد (`R²`)." },
            { leadEn: "Special case — class imbalance:", textEn: "When one class is rare, accuracy is misleading (a model predicting 'no disease' 100% of the time can be 99% accurate on a rare disease). Precision and recall become essential here.", arabicNote: "حالة خاصة — عدم توازن الفئات: لما تكون فئة معينة نادرة جداً، الدقة (`Accuracy`) بتكون مضللة (نموذج يقول «مفيش مرض» 100% من الوقت هيحقق دقة 99% في مرض نادر مع إنه فشل يكتشف أي مريض!). هنا بتظهر أهمية `Precision` و `Recall`." }
          ]
        },
        {
          type: "diagram",
          titleEn: "Confusion Matrix, Precision, Recall & F1",
          svg: `<svg viewBox="0 0 620 205" width="600" height="200" xmlns="http://www.w3.org/2000/svg" font-family="Inter, sans-serif">
            <text x="128" y="20" fill="currentColor" font-size="11.5" font-weight="700" text-anchor="middle">Predicted</text>
            <text x="128" y="34" fill="currentColor" font-size="11.5" font-weight="700" text-anchor="middle">Positive</text>
            <text x="218" y="20" fill="currentColor" font-size="11.5" font-weight="700" text-anchor="middle">Predicted</text>
            <text x="218" y="34" fill="currentColor" font-size="11.5" font-weight="700" text-anchor="middle">Negative</text>
            <text x="45" y="76" fill="currentColor" font-size="11.5" font-weight="700" text-anchor="middle">Actual</text>
            <text x="45" y="90" fill="currentColor" font-size="11.5" font-weight="700" text-anchor="middle">Positive</text>
            <text x="45" y="152" fill="currentColor" font-size="11.5" font-weight="700" text-anchor="middle">Actual</text>
            <text x="45" y="166" fill="currentColor" font-size="11.5" font-weight="700" text-anchor="middle">Negative</text>
            <rect x="86" y="46" width="84" height="68" rx="6" fill="#1e6b4e" stroke="#0f294a" stroke-width="1.5"/>
            <text x="128" y="86" fill="#fff" font-size="16" font-weight="800" text-anchor="middle">TP</text>
            <rect x="176" y="46" width="84" height="68" rx="6" fill="#e5a5a5" stroke="#0f294a" stroke-width="1.5"/>
            <text x="218" y="86" fill="#7f1d1d" font-size="16" font-weight="800" text-anchor="middle">FN</text>
            <rect x="86" y="120" width="84" height="68" rx="6" fill="#e5a5a5" stroke="#0f294a" stroke-width="1.5"/>
            <text x="128" y="160" fill="#7f1d1d" font-size="16" font-weight="800" text-anchor="middle">FP</text>
            <rect x="176" y="120" width="84" height="68" rx="6" fill="#475569" stroke="#0f294a" stroke-width="1.5"/>
            <text x="218" y="160" fill="#fff" font-size="16" font-weight="800" text-anchor="middle">TN</text>
            <rect x="295" y="48" width="310" height="36" rx="7" fill="#eef4fb" stroke="#1e3a5f" stroke-width="1.5"/>
            <text x="450" y="71" fill="#0f294a" font-size="13.5" font-weight="700" text-anchor="middle">Precision = TP / (TP + FP)</text>
            <rect x="295" y="96" width="310" height="36" rx="7" fill="#eef4fb" stroke="#1e3a5f" stroke-width="1.5"/>
            <text x="450" y="119" fill="#0f294a" font-size="13.5" font-weight="700" text-anchor="middle">Recall = TP / (TP + FN)</text>
            <rect x="295" y="144" width="310" height="36" rx="7" fill="#eef4fb" stroke="#1e3a5f" stroke-width="1.5"/>
            <text x="450" y="167" fill="#0f294a" font-size="12.5" font-weight="700" text-anchor="middle">F1 = 2 × (Precision × Recall) / (Precision + Recall)</text>
          </svg>`,
          captionAr: "TP, FP, FN, TN والقوانين المبنية عليها. (ملحوظة: ركّز إن TP+FP هما اللي الموديل تنبأ بيهم Positive، و TP+FN هما اللي في الحقيقة Positive)."
        }
      ]
    },
    {
      id: "dl2-params",
      titleEn: "Parameters vs. Hyperparameters",
      isSupplement: false,
      slideRef: "Week 2 · Slide 14",
      blocks: [
        {
          type: "table",
          headers: ["", "Parameters", "Hyperparameters"],
          rows: [
            ["Examples", "Network weights, biases", "Learning rate, batch size, number of layers"],
            ["Set by", "Learned automatically from data", "Chosen by the practitioner before training"],
            ["When fixed", "Updated every training step", "Fixed before training begins (or scheduled)"]
          ],
          captionPrefix: "الترجمة والشرح:",
          captionAr: "الفرق بين المعاملات (`Parameters`) والمعاملات الفائقة (`Hyperparameters`):\n• الأمثلة: المعاملات هي أوزان الشبكة والـ `Biases`؛ أما المعاملات الفائقة فهي معدل التعلم (`Learning rate`) وحجم الدفعة (`Batch size`) وعدد الطبقات.\n• مين بيحددها: المعاملات بيتعلمها النموذج تلقائياً من البيانات؛ أما المعاملات الفائقة فبيختارها المهندس قبل بدء التدريب.\n• إمتى بتتغير: المعاملات بتتحدث في كل خطوة تدريب؛ أما المعاملات الفائقة فبتتثبت قبل بداية التدريب (أو تتغير وفق جدول مسبق)."
        }
      ]
    },
    {
      id: "dl2-split",
      titleEn: "Why Split the Data? & End-to-End Project Lifecycle",
      isSupplement: false,
      slideRef: "Week 2 · Slides 15–16",
      blocks: [
        {
          type: "list",
          titleEn: "Why Split the Data?",
          items: [
            { leadEn: "Training set:", textEn: "Used to fit the model's parameters.", arabicNote: "مجموعة التدريب: تُستخدم لتدريب وضبط معاملات وأوزان النموذج." },
            { leadEn: "Validation set:", textEn: "Used to tune hyperparameters and make model decisions without contaminating the final evaluation.", arabicNote: "مجموعة التحقق: تُستخدم لضبط المعاملات الفائقة (`Hyperparameters`) والمقارنة بين النماذج واتخاذ القرارات من غير ما نلوّث التقييم النهائي." },
            { leadEn: "Test set:", textEn: "Used exactly once, at the end, to obtain an honest estimate of generalization performance.", arabicNote: "مجموعة الاختبار: تُستخدم مرة واحدة فقط في النهاية خالص عشان ناخد تقييم صادق لأداء النموذج على بيانات جديدة (التعميم)." },
            { textEn: "A common split is 70/15/15 or 80/10/10, though this varies by dataset size and task.", arabicNote: "التقسيم الشائع هو `70/15/15` أو `80/10/10` (تدريب / تحقق / اختبار)، وبيختلف حسب حجم البيانات وطبيعة المهمة." }
          ]
        },
        {
          type: "diagram",
          titleEn: "End-to-End Deep Learning Project Lifecycle",
          svg: `<svg viewBox="0 0 650 190" width="630" height="185" xmlns="http://www.w3.org/2000/svg" font-family="Inter, sans-serif">
            <defs><marker id="arrLife" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,1 L9,5 L0,9 z" fill="#1e3a5f"/></marker></defs>
            <g fill="#1e3a5f">
              <rect x="20" y="18" width="132" height="54" rx="7"/><rect x="178" y="18" width="132" height="54" rx="7"/>
              <rect x="336" y="18" width="132" height="54" rx="7"/><rect x="494" y="18" width="132" height="54" rx="7"/>
              <rect x="20" y="114" width="132" height="54" rx="7"/><rect x="178" y="114" width="132" height="54" rx="7"/>
              <rect x="336" y="114" width="132" height="54" rx="7"/><rect x="494" y="114" width="132" height="54" rx="7"/>
            </g>
            <g fill="#fff" font-size="12" font-weight="700" text-anchor="middle">
              <text x="86" y="42">1. Define</text><text x="86" y="58">Problem</text>
              <text x="244" y="42">2. Collect</text><text x="244" y="58">Data</text>
              <text x="402" y="42">3. Clean &amp;</text><text x="402" y="58">Explore</text>
              <text x="560" y="42">4. Split</text><text x="560" y="58">Data</text>
              <text x="86" y="138">5. Choose &amp;</text><text x="86" y="154">Build Model</text>
              <text x="244" y="138">6. Train &amp;</text><text x="244" y="154">Validate</text>
              <text x="402" y="138">7. Evaluate &amp;</text><text x="402" y="154">Tune</text>
              <text x="560" y="138">8. Deploy &amp;</text><text x="560" y="154">Monitor</text>
            </g>
            <g stroke="#1e3a5f" stroke-width="2" fill="none" marker-end="url(#arrLife)">
              <line x1="152" y1="45" x2="174" y2="45"/><line x1="310" y1="45" x2="332" y2="45"/>
              <line x1="468" y1="45" x2="490" y2="45"/>
              <path d="M626 45 L642 45 L642 93 L8 93 L8 141 L16 141"/>
              <line x1="152" y1="141" x2="174" y2="141"/><line x1="310" y1="141" x2="332" y2="141"/>
              <line x1="468" y1="141" x2="490" y2="141"/>
            </g>
          </svg>`,
          captionAr: "Problem definition → data → model → training → validation & tuning → testing → deployment → monitoring.\nالترجمة: دورة حياة مشروع التعلم العميق في 8 خطوات: 1) تحديد المشكلة ← 2) جمع البيانات ← 3) تنظيف واستكشاف البيانات ← 4) تقسيم البيانات ← 5) اختيار وبناء النموذج ← 6) التدريب والتحقق ← 7) التقييم والضبط ← 8) النشر والمراقبة."
        }
      ]
    }
  ],
  mcqs: [
    {
      num: 1,
      questionEn: "In Mitchell's classic formulation of a learning algorithm, what do T, P, and E stand for?",
      options: {
        A: "Training, Prediction, and Error",
        B: "Task, Performance metric, and Experience",
        C: "Tensor, Parameter, and Epoch",
        D: "Target, Probability, and Entropy"
      },
      answer: "B",
      hintAr: {
        questionExplain: "السؤال بيسأل عن الصياغة الكلاسيكية الشهيرة للعالم توم ميتشل (`Mitchell's classic formulation`) لتعريف خوارزمية التعلم: الحروف الثلاثة `T` و `P` و `E` بترمز لإيه بالترتيب؟",
        conceptClue: "افتكر جملة `Mitchell` الكلاسيكية في `Slide 3`: خوارزمية التعلم بتستخدم البيانات لتحسين أداء نموذج في مهمة معينة (`T`)، مقاساً بـ مقياس أداء (`P`)، من خلال الخبرة (`E`). طابق المعاني العربية التلاتة مع مصطلحاتها الإنجليزية بنفس الترتيب!",
        watchOut: "كل الاختيارات الأربعة فيها كلمات حقيقية من عالم الذكاء الاصطناعي بتبدأ بـ `T` و `P` و `E`! ما تتخدعش بكلمات مشهورة زي `Tensor/Parameter/Epoch` أو `Training/Prediction/Error` — ركّز على تعريف `Mitchell` تحديداً."
      },
      whyEn: "Mitchell's definition: improve performance on a Task (T), measured by a Performance metric (P), through Experience (E).",
      explanationAr: {
        questionExplain: "السؤال بيختبر حفظك وفهمك لتعريف توم ميتشل (`Tom Mitchell`) الكلاسيكي لخوارزمية التعلم في `Slide 3`، واللي بيحدّد الشروط التلاتة اللي على أساسها بنقول إن برنامج كمبيوتر «بيتعلّم فعلاً».",
        summary: "في صياغة `Mitchell` الكلاسيكية: `T` تعني المهمة (`Task`)، و `P` تعني مقياس الأداء (`Performance metric`)، و `E` تعني الخبرة المكتسبة من البيانات (`Experience`).",
        details: [
          "التعريف بيقول: «نقول إن البرنامج يتعلم من الخبرة `E` بالنسبة للمهمة `T` ومقياس الأداء `P`، إذا تحسّن أداؤه في `T` (كما يقيسه `P`) كلما زادت خبرته `E`».",
          "مثال عملي عشان تثبّتها: في فلتر البريد المزعج (`Spam Filter`)، المهمة `T` هي تصنيف الإيميلات (مزعج أم لا)، ومقياس الأداء `P` هو `F1-score` أو الدقة، والخبرة `E` هي آلاف الإيميلات المصنّفة مسبقاً.",
          "أهمية التعريف ده إنه بيحول كلمة «تعلم» الغامضة لـ 3 أركان ملموسة لازم تحددها في أي مشروع ذكاء اصطناعي قبل ما تبدأ."
        ],
        whyOthersWrong: "• الاختيار (A): `Training, Prediction, and Error` مراحل ومفاهيم عامة في التدريب، لكنها مش اختصار `T, P, E` في تعريف `Mitchell`.\n• الاختيار (C): `Tensor, Parameter, and Epoch` مصطلحات برمجية وتنفيذية حديثة في `PyTorch` والتدريب، مش صياغة `Mitchell` النظرية.\n• الاختيار (D): `Target, Probability, and Entropy` مصطلحات متعلقة بدالة الخسارة `Cross-Entropy`، مش أركان تعريف `Mitchell` لخوارزمية التعلم."
      }
    },
    {
      num: 2,
      questionEn: "Which of the following lists the five core components of every supervised learning system?",
      options: {
        A: "Dataset, Model, Loss Function, Optimizer, Evaluation",
        B: "Python, NumPy, PyTorch, Colab, GPU",
        C: "Accuracy, Precision, Recall, F1, MSE",
        D: "Dendrites, Soma, Axon, Synapse, Bias"
      },
      answer: "A",
      hintAr: {
        questionExplain: "السؤال بيسأل: أنهي اختيار من الأربعة بيعدّد «المكونات الخمسة الأساسية» (`five core components`) اللي بتتواجد في كل نظام تعلم خاضع للإشراف (`supervised learning system`)؟",
        conceptClue: "تخيّل إنك بتبني نظام تعلم بإشراف من الصفر (`Slide 4`): هتحتاج (1) بيانات للتدريب، (2) نموذج فيه أوزان قابلة للتعديل، (3) دالة تقيس حجم الغلط، (4) أداة بتعدّل الأوزان لتقليل الغلط، (5) طريقة تقييم على بيانات جديدة. دوّر على الاختيار اللي بيجمع الخمس مكونات دول!",
        watchOut: "فرّق بين المكونات الهيكلية للنظام وبين أدوات البرمجة (`Python/PyTorch`) أو مقاييس التقييم فقط أو أجزاء الخلية العصبية البيولوجية!"
      },
      whyEn: "Every supervised learning system shares five core components: dataset, model, loss function, optimizer, and evaluation.",
      explanationAr: {
        questionExplain: "السؤال بيختبر فهمك للهندسة المعمارية الموحدة لأي نظام تعلم خاضع للإشراف (`Supervised Learning`) كما وردت في `Slide 4` — سواء كان انحدار خطي بسيط أو شبكة عميقة عملاقة.",
        summary: "المكونات الخمسة الأساسية لكل نظام تعلم خاضع للإشراف هي: مجموعة البيانات (`Dataset`)، النموذج (`Model`)، دالة الخسارة (`Loss Function`)، المُحسّن (`Optimizer`)، والتقييم (`Evaluation`).",
        details: [
          "`Dataset`: الأمثلة اللي بنتدرب عليها (كل مثال فيه مدخلات `Features` وهدف `Label`).",
          "`Model`: الدالة الرياضية اللي فيها معاملات وأوزان (`Parameters`) قابلة للتعديل عشان تربط المدخل بالمخرج.",
          "`Loss Function`: المقياس الرقمي اللي بيحدد قد إيه توقع النموذج بعيد عن الحقيقة (زي `MSE` أو `Cross-Entropy`).",
          "`Optimizer`: الخوارزمية اللي بتعدّل الأوزان في كل خطوة لتقليل الخسارة (زي `Gradient Descent`)؛ ثم `Evaluation`: قياس أداء النموذج على بيانات جديدة لم يرها من قبل للتأكد من قدرته على التعميم."
        ],
        whyOthersWrong: "• الاختيار (B): `Python, NumPy, PyTorch, Colab, GPU` هي أدوات برمجية وهاردوير لتنفيذ الكود (من المحاضرة الأولى)، وليست المكونات المفاهيمية لنظام التعلم.\n• الاختيار (C): `Accuracy, Precision, Recall, F1, MSE` كلها مقاييس تقييم وخسارة فقط، وبتفتقد البيانات والنموذج والمُحسّن.\n• الاختيار (D): `Dendrites, Soma, Axon, Synapse` هي أجزاء الخلية العصبية البيولوجية في المخ، وليست مكونات نظام التعلم الخاضع للإشراف."
      }
    },
    {
      num: 3,
      questionEn: "What is the correct order of the Core Training Loop?",
      options: {
        A: "Optimizer → Loss → Model → Data",
        B: "Data → Model → Loss → Optimizer → Updated Model",
        C: "Loss → Data → Optimizer → Model",
        D: "Model → Optimizer → Data → Loss"
      },
      answer: "B",
      hintAr: {
        questionExplain: "السؤال بيسأل عن الترتيب الصحيح لخطوات «حلقة التدريب الأساسية» (`Core Training Loop`) اللي بتتكرر في كل دورة تدريب للنموذج.",
        conceptClue: "امشِ بالمنطق التسلسلي (`Cause & Effect`) لخطوة تدريب واحدة (`Slide 4`): الأول لازم ندخّل البيانات عشان النموذج يطلع توقّع، وبعدين نقارن التوقّع بالحقيقة ونحسب الخسارة، وبعدين المُحسّن يستخدم الخسارة عشان يعدّل الأوزان فيطلع نموذج محدّث يدخل الدورة اللي بعدها!",
        watchOut: "راجع كل سهم قبل ما تختار! مستحيل تحسب الخسارة قبل ما البيانات تعدّي على النموذج، ومستحيل المُحسّن يشتغل قبل ما الخسارة تتحسب!"
      },
      whyEn: "Data enters the Model, predictions are scored by the Loss, and the Optimizer updates the Model for the next iteration.",
      explanationAr: {
        questionExplain: "السؤال بيختبر فهمك للتسلسل المنطقي الصحيح لتدفق البيانات والتحديث داخل «حلقة التدريب الأساسية» (`Core Training Loop`) المرسومة في `Slide 4` خلال كل تكرار تدريبي.",
        summary: "الترتيب الصحيح لحلقة التدريب هو: `Data → Model → Loss → Optimizer → Updated Model`، وبعدين النموذج المحدّث بيرجع يستقبل الدفعة التالية من البيانات وتتعاد الحلقة.",
        details: [
          "الخطوة الأولى (`Data → Model`): بندخّل أمثلة البيانات للنموذج فيعمل تمريرة أمامية (`Forward Pass`) ويطلع تنبؤات (`ŷ`).",
          "الخطوة الثانية (`Model → Loss`): دالة الخسارة بتقارن التنبؤات (`ŷ`) بالقيم الحقيقية (`y`) وتحسب رقم بيعبر عن مدى الخطأ.",
          "الخطوة الثالثة (`Loss → Optimizer`): المُحسّن بيحسب اتجاه التعديل المطلوب (عبر التدرجات `Gradients`) ويحدّث أوزان النموذج لتقليل الخسارة.",
          "الخطوة الرابعة (`Updated Model`): بيطلع نسخة محسّنة من النموذج تدخل في التكرار اللي بعده، وتتكرر الحلقة آلاف المرات لحد ما الخسارة تثبت عند أدنى قيمة ممكنة."
        ],
        whyOthersWrong: "• الاختيار (A): بيبدأ بالـ `Optimizer` قبل الـ `Loss` والـ `Model` والـ `Data`! المُحسّن مش هيعرف يعدّل إيه قبل ما النموذج يغلط والخسارة تتحسب.\n• الاختيار (C): بيبدأ بحساب الـ `Loss` قبل حتى ما ندخّل `Data` أو نشغّل `Model`، وده مستحيل منطقياً وبرمجياً.\n• الاختيار (D): بيحط `Optimizer` مباشرة بعد `Model` وقبل `Data` و `Loss`، فبيلغي حساب التنبؤ وحساب الخطأ قبل التحديث!"
      }
    },
    {
      num: 4,
      questionEn: "In a housing price dataset containing Size (sqft), Bedrooms, Age (yrs), and Sale Price ($), which one is the label?",
      options: {
        A: "Size (sqft)",
        B: "Bedrooms",
        C: "Age (yrs)",
        D: "Sale Price ($)"
      },
      answer: "D",
      hintAr: {
        questionExplain: "السؤال بيديك مثال مجموعة بيانات أسعار منازل (`housing price dataset`) فيها `4` أعمدة: المساحة بالقدم المربع `Size (sqft)`، وعدد غرف النوم `Bedrooms`، وعمر البيت بالسنين `Age (yrs)`، وسعر البيع بالدولار `Sale Price ($)`، وبيسأل: مين فيهم هو الـ `label`؟",
        conceptClue: "افتكر الفرق الأساسي في `Slides 5–6`: الـ `Features` هي الصفات القابلة للقياس اللي عارفينها كمدخلات عن كل بيت، أما الـ `Label` (الوسم أو الهدف `Target`) فهي النتيجة اللي عايزين النموذج يتنبأ بيها لبيت جديد!",
        watchOut: "السلايد حذّر صراحة إن الخلط بين المدخلات (`Features`) والهدف (`Label`) من أكتر أخطاء المبتدئين! اسأل نفسك: لو جبتلك بيت جديد، إيه اللي هتقيسه وتدخله للنموذج، وإيه اللي هتطلب من النموذج يتوقعه؟"
      },
      whyEn: "Size, bedrooms, and age are input features; sale price is the target (label) the model should predict.",
      explanationAr: {
        questionExplain: "السؤال بيطبّق تعريفات `Dataset`, `Features`, `Label` من `Slides 5–6` على مثال أسعار المنازل الشهير عشان يتأكد إنك بتفرّق بدقة بين المدخلات (`x`) والهدف (`y`).",
        summary: "سعر البيع `Sale Price ($)` هو الـ `Label` (الهدف المطلوب التنبؤ به)، بينما المساحة وعدد الغرف وعمر المنزل هي الخصائص المدخلة (`Features`) اللي بتوصف كل منزل.",
        details: [
          "في التعلم الخاضع للإشراف، كل مثال تدريب بيتكون من زوج `(x, y)`: المتجه `x` بيمثل الخصائص المدخلة (`Features`)، والقيمة `y` بتمثل الإجابة الصحيحة المستهدفة (`Label / Target`).",
          "في مثال الجدول في `Slide 6`: المنزل رقم `#1` مدخلاته `Features = [1400 sqft, 3 bedrooms, 12 yrs]`، والهدف اللي النموذج بيتعلم يتنبأ بيه هو `Label = $285,000`.",
          "لما النموذج يتدرّب ويجيله بيت جديد في المستقبل، هنديله المساحة والغرف والعمر، وهو هيستنتج السعر المتوقع."
        ],
        whyOthersWrong: "• الاختيار (A): المساحة `Size (sqft)` خاصية مدخلة مقاسة (`Feature`) بنغذي بيها النموذج مش الهدف المطلوب توقعه.\n• الاختيار (B): عدد غرف النوم `Bedrooms` خاصية مدخلة (`Feature`) بتوصف حجم وتقسيم البيت.\n• الاختيار (C): عمر المنزل `Age (yrs)` خاصية مدخلة (`Feature`) بنعرفها مسبقاً عن البيت عشان نساعد النموذج يقدّر السعر."
      }
    },
    {
      num: 5,
      questionEn: "What is the standard loss function for regression tasks with continuous numerical targets?",
      options: {
        A: "Cross-Entropy Loss",
        B: "Mean Squared Error (MSE)",
        C: "Confusion Matrix",
        D: "F1-score"
      },
      answer: "B",
      hintAr: {
        questionExplain: "السؤال بيسأل: إيه هي «دالة الخسارة القياسية» (`standard loss function`) لمسائل الانحدار (`regression tasks`) اللي بيكون الهدف فيها أرقام حقيقية مستمرة (`continuous numerical targets`) زي الأسعار أو درجات الحرارة؟",
        conceptClue: "راجع جدول المقارنة السريعة في `Slide 10` بين دوال الخسارة: دالة مخصصة لمسائل التصنيف (احتمالات فئات)، ودالة تانية بتقيس متوسط مربع الفرق بين الرقم الحقيقي `yᵢ` والرقم المتوقّع `ŷᵢ` ومخصصة لمسائل الانحدار (`Regression`).",
        watchOut: "فرّق بين حاجتين في الاختيارات: (1) مسائل الانحدار (`Regression`) مقابل التصنيف (`Classification`)، و (2) «دالة الخسارة» (`Loss Function`) المستخدمة أثناء التدريب مقابل «مقاييس التقييم» (`Evaluation Metrics`) المستخدمة بعد التدريب!"
      },
      whyEn: "MSE = (1/n) Σ (yᵢ − ŷᵢ)² is the standard loss function for regression.",
      explanationAr: {
        questionExplain: "السؤال بيختبر معرفتك باختيار دالة الخسارة المناسبة لنوع المسألة (`Slides 7–10`)، وتحديداً مسائل الانحدار (`Regression`) اللي بتتنبأ بقيم عددية مستمرة.",
        summary: "دالة متوسط مربع الخطأ `Mean Squared Error (MSE)` هي دالة الخسارة القياسية لمسائل الانحدار (`Regression`)، وقانونها `MSE = (1/n) Σ (yᵢ − ŷᵢ)²`.",
        details: [
          "في مسائل الانحدار، المخرج رقم مستمر (زي سعر منزل `$285,000` أو درجة حرارة `37.4°`)، فبنحتاج دالة تقيس المسافة العددية بين القيمة الحقيقية `yᵢ` والتنبؤ `ŷᵢ`.",
          "دالة `MSE` مثالية للتدريب لأنها ناعمة وقابلة للتفاضل في كل نقطة (ممتازة للـ `Gradient Descent`)، وتربيعها بيخلي الخسارة دايماً في النطاق `[0, ∞)` حيث `0` يعني تطابق مثالي.",
          "مقارنة ذهبية للامتحان من `Slide 10`: مسائل `Regression` ← `MSE`؛ مسائل `Classification` ← `Cross-Entropy`."
        ],
        whyOthersWrong: "• الاختيار (A): دالة `Cross-Entropy Loss` هي الدالة القياسية لمسائل التصنيف (`Classification`) اللي بتتعامل مع احتمالات الفئات، مش الانحدار.\n• الاختيار (C): مصفوفة الارتباك `Confusion Matrix` جدول تقييم لنتائج التصنيف (`TP, FP, FN, TN`) وليست دالة خسارة ولا تخص الانحدار.\n• الاختيار (D): مقياس `F1-score` مقياس تقييم لمسائل التصنيف (المتوسط التوافقي لـ `Precision` و `Recall`) وليس دالة خسارة للانحدار."
      }
    },
    {
      num: 6,
      questionEn: "True values are [300k, 250k] and predicted values are [280k, 260k]. What is the Mean Squared Error (MSE)?",
      options: {
        A: "15k",
        B: "50M",
        C: "250M",
        D: "500M"
      },
      answer: "C",
      hintAr: {
        questionExplain: "مسألة حسابية مباشرة من المحاضرة التانية: القيم الحقيقية هي `[300k, 250k]` والقيم المتوقّعة هي `[280k, 260k]` (حيث `k` تعني ألف `10³`). المطلوب حساب متوسط مربع الخطأ (`Mean Squared Error - MSE`).",
        conceptClue: "طبّق القانون `MSE = (1/n) Σ (yᵢ − ŷᵢ)²` في 3 خطوات مرتبة: (1) احسب الخطأ لكل مثال `yᵢ − ŷᵢ`، (2) ربّع كل خطأ لوحده (وافتكر إن تربيع `k = 10³` بيدي `k² = 10⁶ = M` يعني مليون، وتربيع السالب بيدي موجب!)، (3) اجمع المربعين واقسم على عدد الأمثلة `n = 2`.",
        watchOut: "احذر من فخّين شهيرين هنا: الفخ الأول إنك تنسى تقسم المجموع على `n = 2` في الآخر! والفخ التاني إنك تجمع الخطأين قبل ما تربّعهم أو تنسى إن وحدة `k` لما تتربّع بتتحول إلى `M`!"
      },
      whyEn: "Errors = [20k, −10k]; squared = [400M, 100M]; MSE = (400M + 100M) / 2 = 250M.",
      explanationAr: {
        questionExplain: "السؤال مسألة حسابية مباشرة (مأخوذة من `Slide 8` — السؤال الأول في مسائل الامتحان) بتعطيك سعرين حقيقيين `[300k, 250k]` وسعرين متوقعين `[280k, 260k]` وتطلب حساب متوسط مربع الخطأ `MSE` بالوحدة الصحيحة.",
        summary: "متوسط مربع الخطأ هو `MSE = 250M`؛ لأن الأخطاء هي `[20k, −10k]`، ومربعاتها `[400M, 100M]` (مع تحويل `k²` إلى `M`)، ومتوسطهما هو `(400M + 100M) / 2 = 250M`.",
        details: [
          "الخطوة 1 — حساب الأخطاء (`Error = yᵢ − ŷᵢ`): للمنزل الأول `300k − 280k = +20k`، وللمنزل التاني `250k − 260k = −10k`.",
          "الخطوة 2 — تربيع الأخطاء: للمنزل الأول `(20k)² = 400 × (10³)² = 400 × 10⁶ = 400M`، وللمنزل التاني `(−10k)² = +100 × 10⁶ = 100M` (لاحظ إن السالب اختفى بالتربيع، والألف `k` بقت مليون `M`).",
          "الخطوة 3 — حساب المتوسط (`Mean`): نجمع مربعي الخطأ `400M + 100M = 500M`، ثم نقسم على عدد الأمثلة `n = 2`: `MSE = 500M / 2 = 250M`.",
          "ملاحظة للامتحان: دايماً راجع الوحدات في `MSE`؛ لو البيانات بآلاف الدولارات (`k`) فـ `MSE` وحدتها ملايين (`M`) أو دولارات مربعة!"
        ],
        whyOthersWrong: "• الاختيار (A): `15k` هي نتيجة `(|20k| + |−10k|) / 2 = 30k / 2 = 15k`، وده متوسط الخطأ المطلق `MAE` مش متوسط مربع الخطأ `MSE`!\n• الاختيار (B): `50M` بتطلع لو جمعت الأخطاء الأول `(20k − 10k = 10k)` وبعدين ربّعتها وقسمت على `2` (`100M / 2 = 50M`)، وده خطأ رياضي لأن الأخطاء بتتربّع قبل الجمع.\n• الاختيار (D): `500M` هو مجموع مربعات الأخطاء (`Sum of Squared Errors = 400M + 100M`) قبل القسمة على `n = 2`!"
      }
    },
    {
      num: 7,
      questionEn: "Why does squaring the errors in MSE matter?",
      options: {
        A: "It converts regression into classification",
        B: "It penalizes larger errors disproportionately more than smaller ones",
        C: "It makes the output range (−∞, +∞)",
        D: "It removes the need for an optimizer"
      },
      answer: "B",
      hintAr: {
        questionExplain: "السؤال بيسأل عن الحكمة الرياضية وراء التربيع في قانون `MSE`: ليه تربيع الأخطاء `(yᵢ − ŷᵢ)²` مهم ومؤثر (`matter`) في تدريب النموذج؟",
        conceptClue: "جرّب بأرقام صغيرة: لو خطأ نموذج كان `2` فمربعه `4`، طب لو الخطأ تضاعف مرتين وبقى `4` مربعه بيبقى `16` (يعني العقوبة تضاعفت `4` مرات مش مرتين بس!). فكّر إيه تأثير التناسب التربيعي ده على معاقبة الأخطاء الكبيرة مقارنة بالأخطاء الصغيرة.",
        watchOut: "افتكر إن مربع أي رقم حقيقي مستحيل يكون سالب — فاستبعد فوراً أي اختيار بيقول إن التربيع بيخلي النطاق يشمل أرقام سالبة لحد `−∞`!"
      },
      whyEn: "Because errors are squared, a 2× larger error receives a 4× larger penalty.",
      explanationAr: {
        questionExplain: "السؤال بيختبر فهمك للخاصية الجوهرية لدالة `MSE` المذكورة في `Slide 8`، وهي السبب الرياضي اللي بيخلينا نربّع الفروق `(yᵢ − ŷᵢ)²` بدل ما نكتفي بالفرق المطلق أو العادي.",
        summary: "تربيع الأخطاء في `MSE` مهم لأنه بيعاقب الأخطاء الكبيرة بشكل أشد بكتير وغير متناسب مقارنة بالأخطاء الصغيرة (`penalizes larger errors disproportionately more`).",
        details: [
          "العقوبة بتزيد بشكل تربيعي (`Quadratic`): لو الخطأ زاد `2×` العقوبة بتزيد `4×`، ولو الخطأ زاد `10×` العقوبة بتقفز `100×`! وده بيجبر الـ `Optimizer` يركز فوراً على إصلاح الأخطاء الكارثية الكبيرة أولاً.",
          "فايدة رياضية إضافية: التربيع بيلغي الإشارات السالبة بحيث خطأ `+20` وخطأ `−20` ما يلغوش بعض لما نجمعهم، وبيضمن إن `MSE` دايماً في النطاق `[0, ∞)`.",
          "كمان دالة التربيع `(y − ŷ)²` ملساء وقابلة للتفاضل بسهولة في كل مكان (حتى عند الصفر، عكس القيمة المطلقة `|y − ŷ|`)، فبتدي تدرجات سلسة للـ `Gradient Descent`."
        ],
        whyOthersWrong: "• الاختيار (A): التربيع لا يحوّل مسألة الانحدار إلى تصنيف أبداً؛ `MSE` تظل دالة خسارة لمسائل الانحدار الرقمية.\n• الاختيار (C): مربع أي عدد حقيقي أكبر من أو يساوي صفر، فنطاق `MSE` هو `[0, ∞)` وليس `(−∞, +∞)`.\n• الاختيار (D): دالة الخسارة بتقيس الخطأ فقط، ولا تلغي أبداً الحاجة للـ `Optimizer` اللي بيعدّل الأوزان لتقليل الخسارة دي."
      }
    },
    {
      num: 8,
      questionEn: "For a classification example where the true class is Cat (y = 1) and the model predicts P(cat) = 0.8, what is the Cross-Entropy loss (−y · ln(ŷ))?",
      options: {
        A: "0.200",
        B: "0.223",
        C: "0.800",
        D: "1.609"
      },
      answer: "B",
      hintAr: {
        questionExplain: "مسألة حسابية على دالة `Cross-Entropy`: في مثال تصنيف، الفئة الحقيقية هي قطة (`y = 1`) والنموذج توقّع احتمال القطة `P(cat) = ŷ = 0.8`. المطلوب حساب قيمة خسارة الـ `Cross-Entropy` بالقانون المعطى `CE = −y · ln(ŷ)`.",
        conceptClue: "عوّض بقيم `y = 1` و `ŷ = 0.8` في القانون `−1 × ln(0.8)`. تذكّر إن `ln(1) = 0`، ولما `ŷ` تكون قريبة من `1` زي `0.8` بيكون `ln(0.8)` رقم سالب صغير قريب من `−(1 − 0.8)` وأكبر منه في القيمة المطلقة بشوية بسيطة (من مفكوك تايلور `−ln(1 − ε) ≈ ε + ε²/2`)، فالناتج بعد الضرب في السالب بيكون موجب وأكبر بشوية بسيطة من `0.2`.",
        watchOut: "احذر من فخّين: الأول إنك تطرح `1 − 0.8` وخلاص (اللوغاريتم الطبيعي `ln` مش دالة خطية!)، والتاني إنك تخلط بين خسارة `ŷ = 0.8` (توقع كويس) وخسارة `ŷ = 0.2` (توقع سيء جداً)!"
      },
      whyEn: "CE = −1 × ln(0.8) ≈ 0.223.",
      explanationAr: {
        questionExplain: "السؤال تطبيق حسابي مباشر على قانون `Cross-Entropy` (السؤال التاني المحلول في `Slide 9`): الفئة الحقيقية `y = 1` (قطة) والاحتمال المتوقّع `ŷ = 0.8`، والمطلوب إيجاد `−y · ln(ŷ)`.",
        summary: "بالتعويض المباشر في قانون الخسارة: `CE = −1 × ln(0.8) ≈ −(−0.2231) ≈ 0.223` — ودي خسارة صغيرة بتعكس إن النموذج كان واثق نسبياً في الإجابة الصحيحة.",
        details: [
          "الخطوة 1 — كتابة القانون: `CE = −y × ln(ŷ)` (لاحظ إن في التعلم العميق `log` المقصود بيها اللوغاريتم الطبيعي `ln` للأساس `e`).",
          "الخطوة 2 — التعويض: `CE = −1 × ln(0.8)`. وبما إن `0.8 < 1` فـ `ln(0.8) ≈ −0.2231` (قيمة سالبة).",
          "الخطوة 3 — إشارة السالب اللي في أول القانون بتحول الناتج لقيمة موجبة: `CE = −(−0.2231) ≈ 0.223`.",
          "حيلة تقدير سريعة بدون آلة حاسبة: `−ln(1 − 0.2) ≈ 0.2 + (0.2)²/2 + (0.2)³/3 = 0.2 + 0.02 + 0.0027 ≈ 0.223`!"
        ],
        whyOthersWrong: "• الاختيار (A): `0.200` هي ببساطة `1 − 0.8` (الفرق الخطي)، وليست قيمة `−ln(0.8)`.\n• الاختيار (C): `0.800` هي قيمة الاحتمال المتوقّع `ŷ` نفسها بدون تطبيق قانون دالة الخسارة أصلاً.\n• الاختيار (D): `1.609` هي قيمة `−ln(0.2)` — يعني الخسارة لو النموذج كان توقّع `0.2` بدل `0.8`!"
      }
    },
    {
      num: 9,
      questionEn: "Compare the Cross-Entropy loss when the true class is Cat (y = 1) and P(cat) = 0.8 versus P(cat) = 0.2. What does this illustrate?",
      options: {
        A: "Both give the same loss",
        B: "P(cat) = 0.2 gives a much larger penalty (1.609 vs. 0.223) for being confidently wrong",
        C: "P(cat) = 0.8 gives a larger loss because 0.8 > 0.2",
        D: "Cross-Entropy can produce negative losses for wrong predictions"
      },
      answer: "B",
      hintAr: {
        questionExplain: "السؤال بيطلب تقارن بين خسارة `Cross-Entropy` لما الفئة الحقيقية تكون قطة (`y = 1`) في حالتين: حالة النموذج متوقّع `P(cat) = 0.8` (واثق صح)، وحالة متوقّع `P(cat) = 0.2` (واثق غلط، يعني بيقول إنها مش قطة بنسبة `80%`). إيه المبدأ اللي بتوضحه المقارنة دي؟",
        conceptClue: "تتبّع شكل منحنى الدالة `−ln(ŷ)` على الفترة `(0, 1]`: كل ما الاحتمال `ŷ` يقرب من `1` الخسارة بتنزل للصفر، وكل ما الاحتمال `ŷ` يقرب من `0` الخسارة بتنفجر وتطلع ناحية `+∞` بشكل حاد جداً! استنتج أي حالة بتاخد عقوبة أضخم بكتير وليه.",
        watchOut: "ما تتلخبطش وتفتكر إن الرقم الأكبر `0.8` بيدي خسارة أكبر! في `Cross-Entropy` لما `y = 1` العلاقة عكسية: احتمال أعلى للفئة الصح = خسارة أقل، والخسارة عمرها ما تكون سالبة أبداً!"
      },
      whyEn: "Cross-Entropy rewards confident correct predictions (0.223) and harshly punishes confident wrong ones (1.609).",
      explanationAr: {
        questionExplain: "السؤال بيختبر فهمك السلوكي والحدسي لدالة `Cross-Entropy` (`Slides 9–10`) من خلال مقارنة حالتين للفئة الحقيقية `Cat (y = 1)`: توقع صحيح واثق `0.8` مقابل توقع خاطئ واثق `0.2`.",
        summary: "لما النموذج يتوقع `P(cat) = 0.2` للفئة الحقيقية، الخسارة بتقفز إلى `1.609` مقارنةً بـ `0.223` فقط عند `P(cat) = 0.8` (أكتر من `7` أضعاف!) — وده بيوضح إن `Cross-Entropy` بتعاقب بقسوة شديدة النموذج لما يكون «واثق وغلطان».",
        details: [
          "في الحالة الأولى (`ŷ = 0.8`): النموذج واثق إن الصورة قطة وهو محق، فـ `CE = −ln(0.8) ≈ 0.223` (مكافأة بخسارة صغيرة جداً، وتوصل `0` بالظبط عند `ŷ = 1.0`).",
          "في الحالة التانية (`ŷ = 0.2`): النموذج بيقول باطمئنان `80%` إنها مش قطة مع إنها قطة! فـ `CE = −ln(0.2) ≈ 1.609`، ولو قال `0.01` الخسارة تقفز لـ `4.605` وتروح لـ `+∞` عند الصفر!",
          "السلوك اللوغاريتمي الحاد ده بيولّد تدرجات (`Gradients`) ضخمة لما النموذج يغلط بثقة، فبيجبر الـ `Optimizer` يصلّح الغرور الخاطئ ده بسرعة جداً."
        ],
        whyOthersWrong: "• الاختيار (A): بيقول إن الحالتين بيدوا نفس الخسارة، وده غلط واضح لأن `0.223` بعيدة جداً عن `1.609`.\n• الاختيار (C): بيعكس العلاقة ويفترض إن `0.8 > 0.2` معناها خسارة أكبر، مع إن `ŷ` هنا احتمال الفئة الصحيحة فكل ما زاد قلت الخسارة!\n• الاختيار (D): بيدّعي إن `Cross-Entropy` ممكن تطلع خسارة سالبة، وده مستحيل رياضياً لأن `0 < ŷ ≤ 1` وبالتالي `ln(ŷ) ≤ 0` فـ `−ln(ŷ) ≥ 0` دايماً (نطاقها `[0, ∞)`)."
      }
    },
    {
      num: 10,
      questionEn: "What is the conceptual role of Gradient Descent as an optimization algorithm?",
      options: {
        A: "To split the dataset into training and test sets",
        B: "To iteratively take small steps downhill on the loss landscape to reach the lowest loss",
        C: "To compute Precision and Recall after training",
        D: "To choose the number of hidden layers automatically before training"
      },
      answer: "B",
      hintAr: {
        questionExplain: "السؤال بيسأل عن الدور المفاهيمي (`conceptual role`) لخوارزمية «انحدار التدرج» (`Gradient Descent`) باعتبارها خوارزمية تحسين (`optimization algorithm`).",
        conceptClue: "افتكر تشبيه «تضاريس دالة الخسارة» (`loss landscape`) في `Slide 11`: تخيّل الخسارة كأرض فيها جبال وتلال ووديان، وأنت عايز توصل لأوطى نقطة في الوادي (أقل خطأ ممكن). الـ `Gradient Descent` بيعمل إيه خطوة ورا خطوة عشان يوصل لتحت؟",
        watchOut: "خلّي بالك من حدود كل مكون في النظام: تقسيم البيانات، وحساب مقاييس التقييم بعد التدريب، وتحديد عدد الطبقات قبل التدريب — ولا واحدة من دول وظيفة خوارزمية التحسين!"
      },
      whyEn: "Gradient descent iteratively adjusts parameters in small steps downhill on the loss landscape to minimize loss.",
      explanationAr: {
        questionExplain: "السؤال بيختبر فهمك الحدسي والمفاهيمي لدور خوارزمية انحدار التدرج (`Gradient Descent`) في `Slide 11` باعتبارها أشهر خوارزمية تحسين (`Optimizer`) داخل حلقة التدريب.",
        summary: "الدور المفاهيمي لـ `Gradient Descent` هو أخذ خطوات صغيرة متكررة لأسفل (`downhill`) على سطح دالة الخسارة (`loss landscape`) لتعديل الأوزان تدريجياً حتى الوصول لأدنى خسارة ممكنة.",
        details: [
          "دالة الخسارة بترسم سطحاً متعدد الأبعاد مليان تلال ووديان (`loss landscape`)، وارتفاع كل نقطة على السطح ده بيمثّل حجم خطأ النموذج عند تركيبة معينة من الأوزان (`Weights`).",
          "في كل خطوة تدريب، `Gradient Descent` بيقيس ميل السطح عند النقطة الحالية وياخد خطوة صغيرة في اتجاه النزول الأسرع (عكس اتجاه الصعود) عشان يقلل الخسارة تدريجياً.",
          "حجم الخطوة الواحدة بيتحكم فيه معدل التعلم (`Learning Rate`): لو كبير أوي ممكن ننط فوق الوادي ونضيّع الحل، ولو صغير جداً النزول هيبقى بطيء، وتكرار الخطوات الصغيرة دي هو جوهر تعلم النموذج داخل الـ `Core Training Loop`."
        ],
        whyOthersWrong: "• الاختيار (A): تقسيم البيانات لـ `Training` و `Test` بيحصل مرة واحدة قبل بناء وتدريب النموذج (الخطوة 4 في دورة حياة المشروع)، ومش وظيفة `Gradient Descent`.\n• الاختيار (C): حساب `Precision` و `Recall` وظيفة مرحلة التقييم (`Evaluation`) بعد ما النموذج يطلع توقعاته.\n• الاختيار (D): عدد الطبقات المخفية ده `Hyperparameter` بيختاره المهندس قبل التدريب، مش `Gradient Descent`."
      }
    },
    {
      num: 11,
      questionEn: "Which of the following is a set of REGRESSION evaluation metrics?",
      options: {
        A: "Accuracy, Precision, Recall, F1",
        B: "MAE, MSE, and R²",
        C: "TP, FP, FN, TN",
        D: "Cross-Entropy and Confusion Matrix"
      },
      answer: "B",
      hintAr: {
        questionExplain: "السؤال بيسأل: أنهي مجموعة من الاختيارات الأربعة بتمثّل مقاييس تقييم لمسائل «الانحدار» (`REGRESSION evaluation metrics`) تحديداً؟",
        conceptClue: "راجع تصنيف المقاييس في `Slide 12`: في مقاييس بتقيس المسافات بين أرقام مستمرة ونسبة التباين المفسَّر (الانحدار `Regression`)، وفي مقاييس بتعدّ الفئات الصحيحة والخاطئة (`TP/FP/FN/TN`) لمسائل التصنيف (`Classification`). ركّز على مجموعة الأرقام المستمرة!",
        watchOut: "اقرأ الكلمة المكتوبة بحروف كبيرة `REGRESSION` كويس! تلات اختيارات من الأربعة كلها خاصة بمسائل التصنيف (`Classification`)، فما تتلخبطش بينهم."
      },
      whyEn: "Slide 12 lists MAE, MSE, and R² as regression metrics, and Accuracy/Precision/Recall/F1/Confusion Matrix as classification metrics.",
      explanationAr: {
        questionExplain: "السؤال بيختبر تمييزك السريع بين مقاييس تقييم مسائل الانحدار (`Regression`) ومقاييس تقييم مسائل التصنيف (`Classification`) المذكورة في `Slide 12`.",
        summary: "مجموعة مقاييس تقييم الانحدار (`Regression evaluation metrics`) هي: متوسط الخطأ المطلق (`MAE`)، ومتوسط مربع الخطأ (`MSE`)، ومعامل التحديد (`R²`).",
        details: [
          "`MAE` (`Mean Absolute Error`): متوسط القيم المطلقة للأخطاء `(1/n) Σ |yᵢ − ŷᵢ|`، وميزته إنه بنفس وحدة البيانات (مثلاً الخطأ بالمتوسط `$15,000`) فسهل جداً في التفسير.",
          "`MSE` (`Mean Squared Error`): متوسط مربعات الأخطاء `(1/n) Σ (yᵢ − ŷᵢ)²`، وبيعاقب الأخطاء الكبيرة بشدة أكبر.",
          "`R²` (`Coefficient of Determination`): بيقيس قد إيه النموذج قدر يفسّر من التباين الكلي في القيم الحقيقية (كل ما قرب من `1` كان التنبؤ أفضل).",
          "على العكس، التصنيف بيستخدم `Accuracy`, `Precision`, `Recall`, `F1-score`, و `Confusion Matrix`."
        ],
        whyOthersWrong: "• الاختيار (A): `Accuracy, Precision, Recall, F1` كلها مقاييس تقييم لمسائل التصنيف (`Classification`) فقط.\n• الاختيار (C): `TP, FP, FN, TN` هي الخلايا الأربعة لمصفوفة الارتباك (`Confusion Matrix`) في التصنيف الثنائي.\n• الاختيار (D): `Cross-Entropy` دالة خسارة للتصنيف، و `Confusion Matrix` أداة تقييم للتصنيف — الاتنين ملهمش علاقة بالانحدار."
      }
    },
    {
      num: 12,
      questionEn: "A rare disease occurs in 1 out of 1000 patients. A model that always predicts 'no disease' achieves what accuracy, and why is accuracy dangerous here?",
      options: {
        A: "0% accuracy; it catches every patient",
        B: "99.9% accuracy, yet it misses 100% of sick patients (Recall = 0%)",
        C: "50% accuracy; classes are balanced",
        D: "99.9% accuracy, which proves the model is medically safe"
      },
      answer: "B",
      hintAr: {
        questionExplain: "سيناريو طبي مهم من المحاضرة التانية: مرض نادر بيصيب `1` بس من كل `1000` مريض (يعني `999` سليم و `1` مريض). لو عملنا نموذج غبي بيقول دايماً «مفيش مرض» (`no disease`) لكل الناس، هيحقق دقة (`accuracy`) كام، وليه الدقة هنا خطيرة ومضللة؟",
        conceptClue: "احسب حاجتين منفصلتين على الـ `1000` شخص: (1) كام واحد النموذج قال عليهم صح (`999` سليم) مقسوم على `1000` عشان تجيب الـ `Accuracy`، و (2) من بين المريض الوحيد الحقيقي (`1` حالة إيجابية)، النموذج اكتشف كام مريض (`TP`) عشان تحسب الـ `Recall`!",
        watchOut: "ما تتخدعش برقم الدقة العالي جداً! في حالة «عدم توازن الفئات الشديد» (`Severe Class Imbalance`)، الدقة العالية ممكن تغطي على فشل تام في اكتشاف الفئة النادرة المهمة!"
      },
      whyEn: "Under severe class imbalance, accuracy is misleading because a trivial majority-class predictor gets 99.9% while catching zero positive cases.",
      explanationAr: {
        questionExplain: "السؤال بيختبر فهمك لحالة «عدم توازن الفئات» (`Class Imbalance` — `Slide 12 & Slide 22`) باستخدام مثال تشخيص مرض نادر نسبته `1 / 1000`، عشان يثبت ليه الاعتماد على `Accuracy` لوحدها قد يكون كارثياً.",
        summary: "النموذج اللي بيقول دايماً «مفيش مرض» هيطلع صح في `999` حالة من `1000` فيحقق دقة مبهرة ظاهرياً (`99.9% accuracy`)، لكنه في الواقع ضيّع `100%` من المرضى الحقيقيين (`Recall = 0%`) فالدقة هنا مضللة وخطيرة جداً طبياً!",
        details: [
          "خلينا نبني مصفوفة الارتباك (`Confusion Matrix`) للـ `1000` شخص: المريض الحقيقي (`1`) النموذج قال عليه سليم ← `TP = 0` و `FN = 1`؛ والـ `999` سليم النموذج قال عليهم سليم ← `TN = 999` و `FP = 0`.",
          "نحسب الدقة الكلية: `Accuracy = (TP + TN) / 1000 = (0 + 999) / 1000 = 99.9%` — رقم يخدع أي حد مش فاهم!",
          "نحسب الاستدعاء (`Recall`): `Recall = TP / (TP + FN) = 0 / (0 + 1) = 0%` — النموذج فشل في اكتشاف أي مريض واحد، يعني كأنه مش موجود أصلاً!",
          "عشان كده في البيانات غير المتوازنة (زي الأمراض النادرة، كشف الاحتيال البنكي، الأعطال النادرة)، بنعتمد أساساً على `Precision` و `Recall` و `F1-score` مش `Accuracy`."
        ],
        whyOthersWrong: "• الاختيار (A): بيقول الدقة `0%` وإنه بيكتشف كل مريض، وده عكس الواقع تماماً لأن النموذج جاب `999` سليم صح وما اكتشفش ولا مريض!\n• الاختيار (C): بيقول الدقة `50%` والفئات متوازنة، لكن النسبة المعطاة هي `1 : 999` (عدم توازن شديد جداً مش `50 : 50`).\n• الاختيار (D): بيستنتج إن دقة `99.9%` تثبت إن النموذج آمن طبياً، وده أخطر فخ علمي ممكن يوقع فيه مهندس لأن النموذج ساب كل المرضى يموتوا بدون تشخيص!"
      }
    },
    {
      num: 13,
      questionEn: "Which formula correctly defines Precision from the confusion matrix?",
      options: {
        A: "TP / (TP + FN)",
        B: "TP / (TP + FP)",
        C: "(TP + TN) / Total",
        D: "FN / (TP + FN)"
      },
      answer: "B",
      hintAr: {
        questionExplain: "السؤال بيسأل عن القانون الرياضي الصحيح لمقياس دقة التوقع الموجب (`Precision`) المستخرج من مصفوفة الارتباك (`confusion matrix`).",
        conceptClue: "ترجم كلمة `Precision` لسؤال بسيط: «من بين كل الحالات اللي النموذج قال عليها موجب (`Predicted Positive`)، كام نسبة اللي طلعوا موجب فعلاً (`TP`)؟». بص في عمود الـ `Predicted Positive` في المصفوفة: بيتكوّن من `TP` وإيه الخانة التانية؟ حط مجموعهم في المقام!",
        watchOut: "الفخ رقم 1 في الامتحانات هو الخلط بين قانون `Precision` وقانون `Recall`! الاتنين بسطهم `TP`، والفرق كله في المقام (`FP` ولا `FN`)! افتكر القاعدة السريعة: كلمة `Precision` فيها حرف `P` فمقامها فيه `FP`!"
      },
      whyEn: "Precision = TP / (TP + FP): out of all predicted positives, how many are truly positive.",
      explanationAr: {
        questionExplain: "السؤال بيختبر حفظك وفهمك الدقيق لقانون مقياس دقة التوقع الموجب (`Precision`) المستخرج من خلايا مصفوفة الارتباك (`TP, FP, FN, TN` في `Slide 13`) وتمييزه عن باقي مقاييس التصنيف.",
        summary: "القانون الصحيح لمقياس `Precision` هو `TP / (TP + FP)`؛ يعني نسبة التوقعات الإيجابية الصحيحة من إجمالي كل ما توقّعه النموذج كإيجابي.",
        details: [
          "في مصفوفة الارتباك (`Slide 13`)، عمود `Predicted Positive` بيضم حالتين: `TP` (توقّعته موجب وهو فعلاً موجب) و `FP` (توقّعته موجب لكنه في الحقيقة سالب — إنذار كاذب `False Alarm`).",
          "إذن `Precision = TP / (TP + FP)` بتقيس «مدى نقاء ودقة إنذارات النموذج»: كل ما قلت الإنذارات الكاذبة `FP`، زادت الـ `Precision` واقتربت من `1`.",
          "مثال عملي: في فلتر `Spam`، لو الـ `Precision` عالية، يبقى لما الفلتر يرمي إيميل في الـ `Spam` تقدر تثق إنه فعلاً سبام ومش إيميل مهم من شغلك (`FP` قليل جداً).",
          "قاعدة التمييز للامتحان: `Precision` ← `TP / (TP + FP)` (تبدأ بـ `P` ← `FP`)؛ أما `Recall` ← `TP / (TP + FN)` (من كل الحالات الحقيقية `Real Positives`)."
        ],
        whyOthersWrong: "• الاختيار (A): `TP / (TP + FN)` هو قانون الاستدعاء (`Recall`) اللي بيقسم على كل الحالات الإيجابية الحقيقية، مش `Precision`.\n• الاختيار (C): `(TP + TN) / Total` هو قانون الدقة الكلية (`Accuracy`) على كل الأمثلة.\n• الاختيار (D): `FN / (TP + FN)` هو معدل الفوات (`False Negative Rate = 1 − Recall`)، يعني نسبة المرضى اللي النموذج فوّتهم."
      }
    },
    {
      num: 14,
      questionEn: "A classifier has Precision = 0.8 and Recall = 0.5. What is its F1-score?",
      options: {
        A: "0.65",
        B: "0.40",
        C: "0.615",
        D: "0.30"
      },
      answer: "C",
      hintAr: {
        questionExplain: "مسألة حسابية مباشرة على مقياس `F1`: عندنا مصنّف (`classifier`) حقق `Precision = 0.8` و `Recall = 0.5`. المطلوب حساب قيمة `F1-score`.",
        conceptClue: "عوّض في قانون المتوسط التوافقي (`Harmonic Mean`) من `Slide 13`: `F1 = 2 × (Precision × Recall) / (Precision + Recall)`. احسب الأول حاصل الضرب `0.8 × 0.5` واضربه في `2` عشان تجيب البسط، واحسب المجموع `0.8 + 0.5` في المقام، وبعدين اقسم البسط على المقام.",
        watchOut: "الفخ الأشهر إنك تاخد المتوسط الحسابي العادي `(0.8 + 0.5) / 2`! افتكر إن `F1` متوسط توافقي فدايماً قيمته بتكون أقل من المتوسط الحسابي العادي لما `Precision ≠ Recall`، وما تنساش تضرب البسط في `2`!"
      },
      whyEn: "F1 = 2 × (0.8 × 0.5) / (0.8 + 0.5) = 0.8 / 1.3 ≈ 0.615.",
      explanationAr: {
        questionExplain: "السؤال تطبيق حسابي مباشر لقانون مقياس `F1-score` (`Slide 13`) بقيم `Precision = 0.8` و `Recall = 0.5` عشان يختبر قدرتك على التفرقة بين المتوسط التوافقي والمتوسط الحسابي.",
        summary: "قيمة `F1-score` هي `0.615`؛ لأننا بنعوّض في قانون المتوسط التوافقي `F1 = 2 × (0.8 × 0.5) / (0.8 + 0.5) = 0.80 / 1.30 ≈ 0.615`، وده أقل من المتوسط الحسابي العادي (`0.65`) لأن `F1` يميل ناحية القيمة الأصغر.",
        details: [
          "الخطوة 1 — حساب حاصل الضرب والبسط: `Precision × Recall = 0.8 × 0.5 = 0.40`، ثم نضرب في `2` فيكون البسط `2 × 0.40 = 0.80`.",
          "الخطوة 2 — حساب المقام والقسمة: المقام هو `Precision + Recall = 0.8 + 0.5 = 1.30`، وبقسمة `0.80 / 1.30 = 8 / 13` نحصل على `0.6154 ≈ 0.615`.",
          "ليه بنستخدم المتوسط التوافقي (`Harmonic Mean`) بدل المتوسط الحسابي؟ لأنه بيعاقب التفاوت الشديد بين `Precision` و `Recall` — مثلاً لو `Precision = 1.0` و `Recall = 0.0` فالمتوسط الحسابي يدّي `0.50` مضلل، بينما `F1` يدّي `0.0` فوراً ليكشف فشل النموذج!",
          "قاعدة مراجعة سريعة للامتحان: دايماً لما `Precision ≠ Recall` تأكد إن إجابتك لـ `F1` محصورة بين القيمتين وأصغر بصراحة من متوسطهما الحسابي `(P + R) / 2`."
        ],
        whyOthersWrong: "• الاختيار (A): `0.65` هو المتوسط الحسابي العادي `(0.8 + 0.5) / 2`، وده غلط لأن `F1` متوسط توافقي (`Harmonic Mean`) مش حسابي!\n• الاختيار (B): `0.40` هي حاصل ضرب `0.8 × 0.5` فقط بدون الضرب في `2` وبدون القسمة على المجموع `1.3`.\n• الاختيار (D): `0.30` هو مجرد الفرق `0.8 − 0.5`، وملوش أي علاقة بقانون `F1-score`."
      }
    },
    {
      num: 15,
      questionEn: "Which of the following are MODEL PARAMETERS rather than hyperparameters?",
      options: {
        A: "Learning rate and batch size",
        B: "Number of layers and number of epochs",
        C: "Network weights and biases",
        D: "Train/validation/test split ratios"
      },
      answer: "C",
      hintAr: {
        questionExplain: "السؤال بيسأل: أي من الخيارات الأربعة التالية يُعدّ «معاملات نموذج داخلية» (`MODEL PARAMETERS`) وليس معاملات فائقة (`hyperparameters`)؟",
        conceptClue: "طبّق اختبار `Slide 14` السريع على كل اختيار: اسأل نفسك «هل الأرقام دي بيتعلمها النموذج تلقائياً من البيانات وبتتحدّث مع كل خطوة تدريب عبر `Gradient Descent`، ولا المهندس هو اللي بيختارها بإيده قبل ما يضغط `Run`؟»",
        watchOut: "ما تتلخبطش من كلمات زي `learning rate` أو `number of layers`! رغم إنها بتخص الشبكة والتعلم، إلا إنها إعدادات خارجية بيختارها الإنسان مش أرقام بيتعلمها النموذج أثناء التدريب."
      },
      whyEn: "Network weights and biases are parameters learned automatically from data and updated every training step.",
      explanationAr: {
        questionExplain: "السؤال بيختبر تمييزك الدقيق بين معاملات النموذج (`Parameters`) والمعاملات الفائقة (`Hyperparameters`) من جدول المقارنة المهم في `Slide 14`.",
        summary: "أوزان الشبكة والانحيازات (`Network weights and biases`) هي معاملات النموذج (`Model Parameters`) لأنها القيم الداخلية اللي النموذج بيتعلمها تلقائياً من البيانات وبيحدّثها في كل خطوة تدريب.",
        details: [
          "المعاملات (`Parameters`): هي الأرقام اللي جوه معادلات الطبقات (`W` و `b` في `z = W·x + b`)؛ بتبدأ بقيم مبدئية وبعدين الـ `Optimizer` بيعدّلها آلاف المرات لحد ما تقل دالة الخسارة.",
          "المعاملات الفائقة (`Hyperparameters`): هي «أزرار التحكم» اللي المهندس بيضبطها قبل بدء التدريب، زي معدل التعلم (`Learning rate`)، حجم الدفعة (`Batch size`)، عدد الطبقات (`Number of layers`)، وعدد الدورات (`Epochs`).",
          "الفرق العملي: لما تحفظ نموذج متدرّب في ملف (مثلاً `model.pt`)، اللي بتحفظه فعلياً هو قيم الـ `Parameters` (الأوزان والانحيازات) اللي النموذج اتعلمها!"
        ],
        whyOthersWrong: "• الاختيار (A): معدل التعلم وحجم الدفعة (`Learning rate and batch size`) هما أشهر مثالين على الـ `Hyperparameters` اللي بيختارها الممارس قبل التدريب.\n• الاختيار (B): عدد الطبقات وعدد الدورات (`Number of layers and epochs`) هما أيضاً `Hyperparameters` بتحدد معمارية وطول التدريب قبل بدايته.\n• الاختيار (D): نسب تقسيم البيانات (`Train/validation/test split ratios` زي `70/15/15`) دي قرارات إعداد للتجربة يختارها المهندس قبل التدريب وليست معاملات بيتعلمها النموذج."
      }
    },
    {
      num: 16,
      questionEn: "How are hyperparameters set and when are they fixed?",
      options: {
        A: "Learned automatically from data and updated every training step",
        B: "Chosen by the practitioner before training and fixed before training begins (or scheduled)",
        C: "Computed only on the test set after deployment",
        D: "Generated randomly from the confusion matrix"
      },
      answer: "B",
      hintAr: {
        questionExplain: "السؤال بيسأل عن نقطتين بخصوص المعاملات الفائقة (`hyperparameters`): كيف يتم تحديدها (`How are they set`)؟ ومتى يتم تثبيتها (`when are they fixed`)؟",
        conceptClue: "افتكر جدول `Slide 14` (`Parameters vs. Hyperparameters`): الـ `Hyperparameters` زي `learning rate` و `batch size` و `number of layers` ما بتتعلّمش بالـ `Gradient Descent` في كل خطوة، وإنما مين اللي بيختارها، وإمتى بتتحدد (مع إمكانية جدولتها زي `learning rate schedule`)؟",
        watchOut: "اقرأ الاختيارات بتركيز: واحد من الاختيارات هو التعريف الحرفي للـ `Parameters` مش الـ `Hyperparameters`! اتأكد إنك بتبص في العمود الصح من جدول `Slide 14`."
      },
      whyEn: "Hyperparameters (learning rate, batch size, number of layers) are chosen by the practitioner and fixed or scheduled before training.",
      explanationAr: {
        questionExplain: "السؤال بيختبر حفظك وفهمك لصفي «من يحددها» (`Set by`) و«متى يتم تثبيتها» (`When fixed`) في عمود المعاملات الفائقة (`Hyperparameters`) بجدول المقارنة في `Slide 14`.",
        summary: "يتم اختيار المعاملات الفائقة (`Hyperparameters`) بواسطة الممارس/المهندس قبل التدريب (`Chosen by the practitioner before training`)، وتُثبّت قبل بدء التدريب (أو تُجدول مسبقاً مثل `learning rate schedule`).",
        details: [
          "ليه المهندس هو اللي بيختارها قبل التدريب؟ لأن النموذج ما يقدرش يبدأ خطوة تدريب واحدة أصلاً قبل ما يعرف هيكله (عدد الطبقات)، وحجم الدفعة (`Batch size`)، وحجم خطوة التحديث (`Learning rate`).",
          "كلمة «أو مُجدوَلة» (`or scheduled`) مهمة جداً عملياً: مثلاً ممكن نضبط جدول مسبق يقلل الـ `Learning rate` تدريجياً كل `10` دورات، لكن الجدول نفسه بيتحدد قبل التدريب مش كوزن بيُشتق بالـ `Backprop`.",
          "ولتحسين اختيار الـ `Hyperparameters` دي، بنجرب قيم مختلفة ونقارن نتائجها على مجموعة التحقق (`Validation Set`) عشان نختار أفضل توليفة."
        ],
        whyOthersWrong: "• الاختيار (A): «تُتعلّم تلقائياً من البيانات وتتحدّث كل خطوة تدريب» ده بالظبط وصف الـ `Parameters` (الأوزان والانحيازات) مش الـ `Hyperparameters`!\n• الاختيار (C): حسابها على مجموعة الاختبار (`Test Set`) بعد النشر غلط مزدوج — مجموعة الاختبار ممنوع نستخدمها في الضبط أصلاً، والنشر بيجي بعد انتهاء التدريب والتقييم.\n• الاختيار (D): توليدها عشوائياً من مصفوفة الارتباك (`confusion matrix`) كلام غير علمي؛ مصفوفة الارتباك أداة تقييم للنتائج وليست مولّد معاملات."
      }
    },
    {
      num: 17,
      questionEn: "What is the specific role of the Validation Set?",
      options: {
        A: "To fit the model's weights during backpropagation",
        B: "To tune hyperparameters and make model decisions without contaminating the final test evaluation",
        C: "To replace the training set when data is large",
        D: "To be used only after deploying the model to users"
      },
      answer: "B",
      hintAr: {
        questionExplain: "السؤال بيسأل عن الدور المحدد (`specific role`) لمجموعة التحقق (`Validation Set`) ضمن تقسيم البيانات الثلاثي (`Train / Validation / Test`).",
        conceptClue: "تخيّل تقسيم البيانات زي الاستعداد للامتحان النهائي: مجموعة التدريب (`Train`) هي الكتاب اللي بتذاكر منه وتضبط أوزانك، ومجموعة الاختبار (`Test`) هي ورقة الامتحان النهائي المقفولة، طب الامتحانات التجريبية اللي في النص (`Validation`) لازمتها إيه عشان ما تحرقش الامتحان النهائي؟",
        watchOut: "انتبه تخلط بين دور `Training Set` (تحديث أوزان النموذج بالانتشار العكسي) وبين دور `Validation Set` (ضبط الـ `Hyperparameters` والمقارنة بين النماذج)!"
      },
      whyEn: "The validation set guides hyperparameter tuning and model selection so the test set remains untouched.",
      explanationAr: {
        questionExplain: "السؤال بيختبر فهمك لسبب تقسيم البيانات لـ `3` مجموعات مش مجموعتين بس (`Slide 15`)، وتحديداً الوظيفة الدقيقة لمجموعة التحقق (`Validation Set`).",
        summary: "الدور المحدد لمجموعة التحقق (`Validation Set`) هو ضبط المعاملات الفائقة (`tune hyperparameters`) واتخاذ قرارات اختيار النموذج بدون تلويث التقييم النهائي على مجموعة الاختبار (`Test Set`).",
        details: [
          "لو عندك `5` نماذج مرشحة أو `10` قيم مختلفة للـ `Learning rate`، بتدرّب كل واحد على الـ `Training Set` وتقيس أداءه على الـ `Validation Set` عشان تختار الفائز.",
          "السر في وجود الـ `Validation Set` إنها تحمي الـ `Test Set`! لو قعدت تختار النموذج الأفضل على الـ `Test Set` مباشرة، هتكون «غششت» قراراتك من الامتحان النهائي وضيّعت مصداقيته.",
          "ملخص الأدوار الثلاثة للامتحان (`Slide 15`): `Training` ← لضبط الأوزان (`Parameters`) | `Validation` ← لضبط الـ `Hyperparameters` واختيار النموذج | `Test` ← تقييم نهائي صادق مرة واحدة فقط."
        ],
        whyOthersWrong: "• الاختيار (A): ضبط أوزان النموذج أثناء الـ `Backpropagation` هو دور مجموعة التدريب (`Training Set`) حصراً، وليس `Validation Set`.\n• الاختيار (C): مجموعة التحقق لا تحل محل مجموعة التدريب أبداً مهما كبرت البيانات؛ بل كل ما البيانات كبرت نقدر نخصص نسبة أصغر للتحقق والاختبار.\n• الاختيار (D): استخدامها بعد نشر النموذج للمستخدمين خطأ؛ مجموعة التحقق تُستخدم أثناء مرحلة التطوير والضبط قبل الاختبار النهائي وقبل النشر."
      }
    },
    {
      num: 18,
      questionEn: "How many times should the Test Set be used, and why?",
      options: {
        A: "Every epoch, to update network weights",
        B: "Repeatedly, until the test accuracy reaches 100%",
        C: "Exactly once, at the very end, to obtain an honest estimate of generalization performance",
        D: "Never; only training loss is needed"
      },
      answer: "C",
      hintAr: {
        questionExplain: "السؤال بيسأل عن قاعدتين بخصوص مجموعة الاختبار (`Test Set`): المفروض نستخدمها كام مرة (`How many times`)؟ وليه (`and why`)؟",
        conceptClue: "فكّر فيها كقاعدة علمية صارمة (`Slide 15`): لو فتحت مجموعة الاختبار مرتين وتلاتة وعشرة وكل مرة غيرت النموذج بناءً على نتيجتها، هل التقييم الأخير هيفضل «صادق ومحايد» لقياس قدرة النموذج على بيانات جديدة تماماً (`generalization`)؟",
        watchOut: "ما تقعش في فخ «كل ما اختبرت أكتر على الـ `Test Set` النموذج هيبقى أحسن»! استخدام الـ `Test Set` أكتر من مرة لتوجيه قراراتك بيلوّثها ويخلي رقمها النهائي وهمي ومضلل."
      },
      whyEn: "Using the test set more than once to guide choices contaminates it and ruins the honest generalization estimate.",
      explanationAr: {
        questionExplain: "السؤال بيختبر التزامك بأهم قاعدة أخلاقية ومنهجية في تقييم نماذج التعلم العميق (`Slide 15`): الانضباط الصارم في التعامل مع مجموعة الاختبار (`Test Set`).",
        summary: "يجب استخدام مجموعة الاختبار (`Test Set`) مرة واحدة فقط في النهاية خالص (`Exactly once, at the very end`) عشان نحصل على تقدير صادق وغير منحاز لأداء التعميم (`generalization performance`) على بيانات جديدة.",
        details: [
          "الهدف من أي نموذج ذكاء اصطناعي مش إنه ينجح على البيانات اللي شافها، لكن إنه يعمّم (`Generalize`) على بيانات جديدة في العالم الحقيقي — والـ `Test Set` هي المحاكاة الوحيدة للبيانات الجديدة دي.",
          "لو استخدمت الـ `Test Set` بشكل متكرر عشان تعدّل التصميم أو تختار أفضل دورة تدريب، فأنت عملياً درّبت اختياراتك عليها وحصل «تسريب/تلوث بيانات» (`Test Contamination`)، فتطلعلك نتيجة عالية زائفة تنهار وقت النشر الفعلي!",
          "النسب الشائعة لتقسيم البيانات هي `70/15/15` أو `80/10/10` (تدريب / تحقق / اختبار)، وتظل الـ `Test Set` مغلقة تماماً حتى ينتهي كل التدريب والضبط."
        ],
        whyOthersWrong: "• الاختيار (A): استخدام الـ `Test Set` في كل `epoch` لتحديث الأوزان يعني إنك حوّلتها لبيانات تدريب وارتكبت تسريب بيانات كامل (`Data Leakage`).\n• الاختيار (B): تكرار الاستخدام لحد ما دقة الاختبار توصل `100%` هيعمل `Overfitting` على مجموعة الاختبار نفسها ويدمر مصداقية التقييم.\n• الاختيار (D): عدم استخدامها أبداً والاكتفاء بخسارة التدريب (`training loss`) خطير جداً لأن النموذج ممكن يحفظ بيانات التدريب بخسارة صفر ويفشل تماماً على أي بيانات جديدة!"
      }
    },
    {
      num: 19,
      questionEn: "What is the first step in the 8-step End-to-End Deep Learning Project Lifecycle?",
      options: {
        A: "Choose & Build Model",
        B: "Split Data",
        C: "Define Problem",
        D: "Deploy & Monitor"
      },
      answer: "C",
      hintAr: {
        questionExplain: "السؤال بيسأل عن «الخطوة الأولى» (`first step`) في دورة حياة مشروع التعلم العميق الكاملة المكونة من `8` خطوات (`8-step End-to-End Deep Learning Project Lifecycle`).",
        conceptClue: "قبل ما تلم بيانات، وقبل ما تقسّمها، وقبل ما تختار نوع الشبكة العصبية وتكتب سطر كود واحد في `Slide 16` — إيه أول خطوة منطقية لازم تبدأ بيها عشان تعرف أصلاً أنت بتحل إيه وإيه البيانات والمقياس المناسبين؟",
        watchOut: "المبتدئون بيتحمسوا ويجروا فوراً لاختيار الموديل (`Choose & Build Model`) — لكن في دورة الحياة الاحترافية في `Slide 16`، دي الخطوة الخامسة مش الأولى!"
      },
      whyEn: "The lifecycle starts with 1. Define Problem → 2. Collect Data → 3. Clean & Explore → 4. Split Data → 5. Choose & Build Model → 6. Train & Validate → 7. Evaluate & Tune → 8. Deploy & Monitor.",
      explanationAr: {
        questionExplain: "السؤال بيختبر فهمك للترتيب المنهجي لخطوات بناء مشروع تعلم عميق احترافي كامل من البداية للنهاية (`8-step End-to-End Lifecycle` — `Slide 16`) وأول خطوة يجب البدء بها.",
        summary: "الخطوة الأولى في دورة حياة مشروع التعلم العميق ذات الـ `8` خطوات هي «تحديد وتعريف المشكلة» (`1. Define Problem`)، قبل جمع البيانات أو تقسيمها أو بناء أي نموذج.",
        details: [
          "التسلسل الكامل للـ `8` خطوات في `Slide 16`: `1. Define Problem` ← `2. Collect Data` ← `3. Clean & Explore` ← `4. Split Data` ← `5. Choose & Build Model` ← `6. Train & Validate` ← `7. Evaluate & Tune` ← `8. Deploy & Monitor`.",
          "ليه لازم تبدأ بتعريف المشكلة؟ لأن تعريف المشكلة بيحدد نوع المهمة (`Regression` ولا `Classification`)، والهدف (`Label`)، ومقياس النجاح العملي، وهل أصلاً محتاجين `Deep Learning` ولا `Classical ML` أنسب!",
          "لو بدأت بجمع البيانات أو بناء شبكة عصبية قبل تحديد المشكلة بوضوح، غالباً هتبني حلاً ممتازاً للمشكلة الغلط وتضيّع شهور من المجهود."
        ],
        whyOthersWrong: "• الاختيار (A): `Choose & Build Model` هي الخطوة رقم `5`، وبتيجي بعد جمع البيانات وتنظيفها وتقسيمها.\n• الاختيار (B): `Split Data` هي الخطوة رقم `4`، ومستحيل تقسّم بيانات قبل ما تحدد المشكلة وتجمع البيانات وتنظفها.\n• الاختيار (D): `Deploy & Monitor` هي الخطوة رقم `8` (الأخيرة خالص)، بعد ما النموذج يتدرب ويتقيم وينجح."
      }
    },
    {
      num: 20,
      questionEn: "Why does Lecture 2 emphasize that 'Loss ≠ a Meaningful Metric'?",
      options: {
        A: "Because loss functions cannot be computed numerically",
        B: "Because a mathematical training loss (like Cross-Entropy = 0.223) is not the same as an interpretable business or scientific metric (like Recall or F1)",
        C: "Because metrics are only used in unsupervised learning",
        D: "Because lower loss always means worse accuracy"
      },
      answer: "B",
      hintAr: {
        questionExplain: "السؤال بيسأل: ليه المحاضرة التانية بتشدّد على المبدأ القائل إن «دالة الخسارة لا تساوي مقياساً ذا معنى عملي» (`Loss ≠ a Meaningful Metric`)؟",
        conceptClue: "قارن بين وظيفة `Loss` ووظيفة `Evaluation Metric` (`Slide 12`): دالة الخسارة مصممة رياضياً عشان تكون قابلة للتفاضل وناعمة للـ `Optimizer` أثناء التدريب، لكن هل لو قلت لطبيب أو مدير بنك «خسارة الـ `Cross-Entropy` بقت `0.223`» هيفهم منها كام مريض اتشخّص صح؟",
        watchOut: "ما تفتكرش إن دالة الخسارة غير رقمية أو إن تقليلها بيضر الدقة! الاتنين أرقام، وتقليل الخسارة عموماً بيحسّن التدريب، لكن الفرق كله في قابلية التفسير والهدف العملي لكل واحد منهم."
      },
      whyEn: "Loss functions are designed for smooth optimization during training, whereas metrics like Precision, Recall, F1, or R² communicate real-world performance.",
      explanationAr: {
        questionExplain: "السؤال بيختبر فهمك للملاحظة المحورية في بداية `Slide 12` («`Loss is not the same as a meaningful business or scientific metric`»)، وليه بنحتاج دوال خسارة للتدريب ومقاييس تقييم منفصلة للقرار العملي.",
        summary: "لأن رقم الخسارة الرياضي المستخدم في التدريب (مثل `Cross-Entropy = 0.223`) مصمم لتوجيه الـ `Optimizer` بالتفاضل، لكنه ليس مقياساً علمياً أو عملياً مفهوماً لصاحب القرار زي `Recall` أو `Precision` أو `F1`.",
        details: [
          "مثال طبي واقعي: لو قلت لمدير مستشفى «الـ `Cross-Entropy Loss` بتاع نموذج السرطان = `0.18`»، الرقم ده مش بيجاوب على سؤاله: «النموذج لقط كام في المية من المرضى الحقيقيين (`Recall`) وكم إنذار كاذب طلّع (`Precision`)؟».",
          "على العكس، مقاييس زي `Accuracy` و `F1-score` مفهومة جداً للبشر، لكنها عبارة عن قفزات منفصلة غير قابلة للتفاضل المباشر، فعشان كده الـ `Gradient Descent` ما يقدرش يدرّب عليها مباشرة ومحتاج دالة خسارة ناعمة زي `Cross-Entropy`.",
          "الخلاصة العملية: بنستخدم `Loss` كـ «بوصلة رياضية داخلية» للمُحسّن أثناء التدريب، وبنستخدم `Evaluation Metrics` كـ «حكم واقعي» على جودة النموذج في التطبيق الفعلي."
        ],
        whyOthersWrong: "• الاختيار (A): دوال الخسارة تُحسب رقمياً بدقة في كل خطوة تدريب (زي `MSE = 250M` و `CE = 0.223`)، فادّعاء إنها غير قابلة للحساب الرقمي غلط.\n• الاختيار (C): مقاييس التقييم (`Accuracy, Precision, Recall, F1, MAE, R²`) أساسية جداً في التعلم الخاضع للإشراف (`Supervised Learning`) مش بس غير الخاضع للإشراف.\n• الاختيار (D): تقليل الخسارة عموماً بيحسّن الأداء والدقة مش العكس (إلا في حالة `Overfitting` على بيانات الاختبار، وليس «دائماً» كما يدّعي الاختيار)."
      }
    }
  ]
});
