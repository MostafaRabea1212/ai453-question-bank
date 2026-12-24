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
            { leadEn: "Cross-Entropy Key Property:", textEn: "CE = − Σ yᵢ · log(ŷᵢ). Used for classification tasks; rewards confident, correct predictions and punishes confident, wrong ones. Example: P(cat)=0.8 → −log(0.8) ≈ 0.223, whereas P(cat)=0.2 → −log(0.2) ≈ 1.609 (a much larger penalty for being confidently wrong!).", arabicNote: "في Cross-Entropy لو الموديل واثق صح (0.8) الخسارة صغيرة (0.223)، ولو واثق غلط (مثلاً أدى احتمال 0.2 بس للفئة الصحيحة) الخسارة بتقفز لـ 1.609 كعقاب شديد!" }
          ]
        },
        {
          type: "table",
          titleEn: "MSE vs. Cross-Entropy at a Glance:",
          headers: ["Property", "MSE", "Cross-Entropy"],
          rows: [
            ["Formula", "(1/n) Σ (y − ŷ)²", "− Σ y · log(ŷ)"],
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
            { titleEn: "Step 1: Calculate Errors", math: "Error = yᵢ − ŷᵢ\n• First: 300 − 280 = 20k\n• Second: 250 − 260 = −10k\nErrors = [20k, −10k]" },
            { titleEn: "Step 2: Square the Errors", math: "• 20² = 400\n• (−10)² = 100\nSquared Errors = [400M, 100M]" },
            { titleEn: "Step 3: Calculate MSE", math: "MSE = (400 + 100) / 2" }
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
            { titleEn: "Step 1: Write the formula", math: "CE = −y × log(ŷ)" },
            { titleEn: "Step 2: Substitute the values", math: "CE = −1 × log(0.8)" },
            { titleEn: "Step 3: Calculate", math: "CE ≈ 0.223" }
          ],
          finalAnswer: "CE ≈ 0.223",
          noteAr: "الترجمة والشرح: الفئة الحقيقية قطة (`y = 1`) والنموذج توقّع احتمال القطة `0.8`. عوضنا مباشرة في قانون الخسارة `CE = −y × ln(ŷ)` فطلع الناتج تقريباً `0.223` (خسارة صغيرة لأن توقّع النموذج قريب من `1`)."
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
      hintAr: "تعريف ميتشل الكلاسيكي لخوارزمية التعلم بيربط تلات حروف `T, P, E` بثلاثة مفاهيم: المهمة المطلوبة، ومقياس الأداء، والخبرة المكتسبة من البيانات — ركّز على ترتيب الحروف بالظبط.",
      whyEn: "Mitchell's definition: improve performance on a Task (T), measured by a Performance metric (P), through Experience (E).",
      explanationAr: {
        summary: "في تعريف Mitchell الكلاسيكي لخوارزمية التعلم: T تعني Task (المهمة)، و P تعني Performance metric (مقياس الأداء)، و E تعني Experience (الخبرة المكتسبة من البيانات).",
        details: [
          "النظام يتعلم إذا تحسّن أداؤه المقاس بـ P على المهمة T مع زيادة الخبرة E."
        ],
        whyOthersWrong: "باقي الاختيارات اختصارات غير صحيحة لتعريف Mitchell."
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
      hintAr: "تخيّل أي نظام تعلم بإشراف (`Supervised Learning`) من أوله لآخره: محتاج بيانات، ونموذج يتنبأ، ودالة تقيس الغلط، وخوارزمية تحسّن الأوزان، ومقياس يقيّم النتيجة. دوّر على الاختيار اللي يجمع الخمس مكونات دول.",
      whyEn: "Every supervised learning system shares five core components: dataset, model, loss function, optimizer, and evaluation.",
      explanationAr: {
        summary: "المكونات الخمسة الأساسية لأي نظام تعلم خاضع للإشراف هي: Dataset (البيانات)، Model (النموذج)، Loss Function (دالة الخسارة)، Optimizer (المُحسّن)، و Evaluation (التقييم).",
        details: [
          "كل مكون له دور محدد داخل حلقة التدريب والتقييم."
        ],
        whyOthersWrong: "B أدوات برمجة، C مقاييس تقييم فقط، و D أجزاء الخلية العصبية."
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
      hintAr: "تتبّع دورة خطوة تدريب واحدة بالمنطق: الأول تدخّل البيانات لقدام وتطلع توقّع، بعدين تحسب حجم الخطأ، بعدين تحسب اتجاه التدرج لكل وزن، وأخيراً تعدّل الأوزان.",
      whyEn: "Data enters the Model, predictions are scored by the Loss, and the Optimizer updates the Model for the next iteration.",
      explanationAr: {
        summary: "حلقة التدريب الأساسية تمشي بالترتيب: Data ← Model (يطلع توقع) ← Loss (يقيس الخطأ) ← Optimizer (يعدّل الأوزان) ← Updated Model يرجع للدورة التالية.",
        details: [
          "بتتكرر الحلقة دي آلاف المرات لحد ما الخسارة تقل."
        ],
        whyOthersWrong: "مستحيل تحسب Loss قبل ما تدخل Data للموديل، ومستحيل الـ Optimizer يعدل قبل ما يحسب الـ Loss."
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
      hintAr: "فرّق بين `Features` (الخصائص المدخلة اللي إنت عارفها مسبقاً عن البيت) وبين `Label` (القيمة الهدف اللي النموذج بيحاول يتنبأ بيها).",
      whyEn: "Size, bedrooms, and age are input features; sale price is the target (label) the model should predict.",
      explanationAr: {
        summary: "سعر البيع (Sale Price) هو الهدف المطلوب التنبؤ به، وبالتالي هو الـ Label (Target)، بينما المساحة وعدد الغرف والعمر هي الخصائص المدخلة (Features).",
        details: [
          "الخلط بين المدخلات (Features) والأهداف (Labels) من أشهر أخطاء المبتدئين."
        ],
        whyOthersWrong: "A و B و C كلها Features (مدخلات مقاسة لكل منزل)."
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
      hintAr: "مسائل الانحدار (`Regression`) بتتنبأ بأرقام مستمرة (زي أسعار أو درجات حرارة). افتكر دالة الخسارة القياسية اللي بتاخد متوسط مربعات الفروق بين القيمة الحقيقية والمتوقّعة.",
      whyEn: "MSE = (1/n) Σ (yᵢ − ŷᵢ)² is the standard loss function for regression.",
      explanationAr: {
        summary: "متوسط مربع الخطأ (Mean Squared Error — MSE) هو دالة الخسارة القياسية لمسائل الانحدار (Regression) اللي أهدافها أرقام مستمرة زي أسعار المنازل أو درجات الحرارة.",
        details: [
          "القانون: MSE = (1/n) Σ (yᵢ − ŷᵢ)²."
        ],
        whyOthersWrong: "Cross-Entropy للتصنيف (Classification)، والـ Confusion Matrix و F1 مقاييس تقييم للتصنيف وليست دوال خسارة للانحدار."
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
      hintAr: "طبّق قانون متوسط مربع الخطأ `MSE = (1/n) Σ (y − ŷ)²`: احسب الخطأ لكل بيت (`300 − 280` و `250 − 260`)، ربّع كل خطأ، اجمع المربعين، واقسم على `2` — وانتبه لوحدة `k` لما تتربّع!",
      whyEn: "Errors = [20k, −10k]; squared = [400M, 100M]; MSE = (400M + 100M) / 2 = 250M.",
      explanationAr: {
        summary: "نحسب الأخطاء أولاً: 300k − 280k = 20k و 250k − 260k = −10k. نربّعهم: (20k)² = 400M و (−10k)² = 100M. نأخذ المتوسط: (400M + 100M) ÷ 2 = 250M.",
        details: [
          "خلي بالك من وحدة k² = M (ألف × ألف = مليون)!",
          "المجموع = 500M، ونقسم على عدد الأمثلة n = 2 → الناتج 250M."
        ],
        whyOthersWrong: "500M (D) هو المجموع قبل القسمة على 2، و 15k متوسط مطلق الأخطاء (MAE) مش MSE."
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
      hintAr: "فكّر في فايدتين رياضيتين لتربيع الأخطاء في `MSE`: أولاً عشان الأخطاء الموجبة والسالبة ما تلغيش بعضها، وثانياً عشان تعاقب الأخطاء الكبيرة أشد بكتير من الأخطاء الصغيرة!",
      whyEn: "Because errors are squared, a 2× larger error receives a 4× larger penalty.",
      explanationAr: {
        summary: "تربيع الخطأ في MSE يجعل الأخطاء الكبيرة تتعاقب بشكل أكبر بكثير وغير متناسب مقارنة بالأخطاء الصغيرة (لو الخطأ تضاعف مرتين، العقوبة بتتضاعف 4 مرات!).",
        details: [
          "وكمان التربيع يضمن إن الخسارة دايماً أكبر من أو تساوي صفر [0, ∞)."
        ],
        whyOthersWrong: "نطاق MSE هو [0, ∞) مش سالب أبداً (C غلط)، ولا يحولها لتصنيف (A) ولا يلغي الـ Optimizer (D)."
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
      hintAr: "عوّض مباشرة في القانون المعطى `−y · ln(ŷ)` بقيم `y = 1` و `ŷ = 0.8`. افتكر إن `ln(0.8)` رقم سالب صغير (حوالي `−0.223`)، فلما تضربه في `−1` بيبقى رقم موجب صغير.",
      whyEn: "CE = −1 × ln(0.8) ≈ 0.223.",
      explanationAr: {
        summary: "بالتعويض في قانون Cross-Entropy: CE = −y × ln(ŷ) = −1 × ln(0.8) ≈ 0.223 (خسارة صغيرة لأن التوقع قريب من 1).",
        details: [
          "خلي بالك: في التعلم العميق `log` المقصود بها اللوغاريتم الطبيعي `ln` (أساس e).",
          "لو الموديل توقع 0.2 بدل 0.8، كانت الخسارة هتبقى −ln(0.2) ≈ 1.609!"
        ],
        whyOthersWrong: "1.609 (D) هي الخسارة عند P(cat) = 0.2، و 0.200 هي 1 − 0.8 وليست −ln(0.8)."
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
      hintAr: "قارن بين خسارة `−ln(0.8)` (النموذج واثق وإجابته صح) وبين `−ln(0.2)` (النموذج واثق في الغلط ومدي احتمال قليل للفئة الصح): ده بيوضح إزاي دالة الـ `Cross-Entropy` بتعاقب التوقعات الواثقة الغلط.",
      whyEn: "Cross-Entropy rewards confident correct predictions (0.223) and harshly punishes confident wrong ones (1.609).",
      explanationAr: {
        summary: "لما الموديل يتوقع 0.2 بس للفئة الصحيحة (يعني واثق إنه مش قطة بنسبة 80% وغلطان!)، الخسارة بتقفز إلى 1.609 بدل 0.223 — يعني Cross-Entropy تكافئ التوقعات الصحيحة الواثقة وتعاقب بشدة الأخطاء الواثقة!",
        details: [
          "كل ما يقترب الاحتمال من 1 ← الخسارة تقترب من 0 (مثالي).",
          "كل ما يقترب الاحتمال من 0 ← الخسارة تتجه إلى +∞."
        ],
        whyOthersWrong: "نطاق Cross-Entropy هو [0, ∞) فلا يكون سالباً أبداً (D غلط)، والأرقام مختلفة جداً (A و C غلط)."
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
      hintAr: "تخيّل نفسك واقف على جبل في ضباب (منحنى الخسارة) وعايز تنزل لأوطى نقطة في الوادي: خوارزمية `Gradient Descent` بتحس الميل وتاخد خطوات صغيرة في أنهي اتجاه؟",
      whyEn: "Gradient descent iteratively adjusts parameters in small steps downhill on the loss landscape to minimize loss.",
      explanationAr: {
        summary: "خوارزمية Gradient Descent تتخيل دالة الخسارة كسطح فيه تلال ووديان، وتأخذ خطوات صغيرة متكررة في اتجاه النزول (Downhill) لتعديل الأوزان وتقليل الخسارة لأدنى نقطة.",
        details: [
          "المُحسّن (Optimizer) هو اللي بينفذ الخطوات دي في كل دورة من حلقة التدريب."
        ],
        whyOthersWrong: "تقسيم البيانات (A) والتقييم (C) واختيار عدد الطبقات (D) ليست وظيفة Gradient Descent."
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
      hintAr: "فرّق بين مقاييس تقييم الانحدار (`Regression` — بتقيس فروق أرقام مستمرة) وبين مقاييس التصنيف (`Classification` — زي الدقة و `Precision` و `Recall` و `F1`).",
      whyEn: "Slide 12 lists MAE, MSE, and R² as regression metrics, and Accuracy/Precision/Recall/F1/Confusion Matrix as classification metrics.",
      explanationAr: {
        summary: "مقاييس تقييم الانحدار (Regression metrics) هي MAE و MSE و R².",
        details: [
          "أما مقاييس التصنيف (Classification metrics) فهي Accuracy و Precision و Recall و F1-score و Confusion Matrix."
        ],
        whyOthersWrong: "A و C و D كلها خاصة بمسائل التصنيف (Classification)."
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
      hintAr: "المرض نادر جداً (`1` مريض بس من كل `1000`). لو النموذج قال «سليم» للكل، هيجيب كام صح من `1000`؟ وفي نفس الوقت اكتشف كام مريض حقيقي؟ ده بيوضح خطورة `Accuracy` مع البيانات غير المتوازنة.",
      whyEn: "Under severe class imbalance, accuracy is misleading because a trivial majority-class predictor gets 99.9% while catching zero positive cases.",
      explanationAr: {
        summary: "مع مرض نادر يصيب 1 من كل 1000 مريض، موديل غبي بيقول دايماً 'سليم' هيطلع صح على 999 من 1000 فياخد Accuracy = 99.9%، لكنه ضيّع كل المرضى الحقيقيين (Recall = 0%)! عشان كده في حالة Class Imbalance الـ Precision والـ Recall ضروريين جداً.",
        details: [
          "السؤال ده مأخوذ مباشرة من Slide 12 و Slide 22 (Discussion) في المحاضرة التانية!"
        ],
        whyOthersWrong: "الدقة مش 0% ولا 50%، وطبعاً 99.9% هنا مضللة وخطيرة جداً طبياً (D غلط)."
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
      hintAr: "معنى `Precision` (دقة التوقع الموجب): من بين كل الحالات اللي النموذج قال عليها «إيجابي» (`TP + FP`)، كام حالة منهم كانت فعلاً إيجابية (`TP`)؟ حطّها في صورة كسر.",
      whyEn: "Precision = TP / (TP + FP): out of all predicted positives, how many are truly positive.",
      explanationAr: {
        summary: "قانون Precision هو TP ÷ (TP + FP) — يعني من كل الحالات اللي الموديل قال عليها إيجابية، كام في المية منها كان إيجابي فعلاً.",
        details: [
          "Precision = TP / (TP + FP).",
          "Recall = TP / (TP + FN).",
          "F1 = 2 × (Precision × Recall) / (Precision + Recall)."
        ],
        whyOthersWrong: "A هو قانون Recall، و C هو قانون Accuracy، و D هو معدل الفوات (False Negative Rate)."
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
      hintAr: "قانون مقياس `F1` هو المتوسط التوافقي: `F1 = 2 × (Precision × Recall) ÷ (Precision + Recall)`. عوّض بـ `0.8` و `0.5` واحسب البسط والمقام.",
      whyEn: "F1 = 2 × (0.8 × 0.5) / (0.8 + 0.5) = 0.8 / 1.3 ≈ 0.615.",
      explanationAr: {
        summary: "نعوض في قانون F1: F1 = 2 × (0.8 × 0.5) ÷ (0.8 + 0.5) = (2 × 0.4) ÷ 1.3 = 0.8 ÷ 1.3 ≈ 0.615.",
        details: [
          "لاحظ إن F1 هو المتوسط التوافقي (Harmonic mean) مش المتوسط الحسابي العادي (0.65)، فبيميل ناحية القيمة الأصغر."
        ],
        whyOthersWrong: "0.65 (A) هو المتوسط الحسابي العادي (0.8+0.5)/2، و 0.40 (B) هو حاصل الضرب فقط."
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
      hintAr: "فرّق بين `Model Parameters` (الأرقام الداخلية اللي النموذج بيتعلمها ويعدّلها تلقائياً أثناء التدريب من البيانات) وبين `Hyperparameters` (الإعدادات اللي المهندس بيختارها بنفسه قبل التدريب).",
      whyEn: "Network weights and biases are parameters learned automatically from data and updated every training step.",
      explanationAr: {
        summary: "الأوزان (Weights) والانحيازات (Biases) هي Parameters بيتعلمها الموديل تلقائياً من البيانات وتتحدث في كل خطوة تدريب.",
        details: [
          "أما Hyperparameters زي Learning rate و Batch size و Number of layers فالمبرمج بيختارها بنفسه قبل التدريب."
        ],
        whyOthersWrong: "A و B و D كلها Hyperparameters أو قرارات إعداد يختارها الممارس قبل التدريب."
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
      hintAr: "افتكر الفرق الجوهري بين الأوزان و `Hyperparameters`: الـ `Gradient Descent` ما بيعدّلش الـ `Hyperparameters` جوه خطوة التدريب الواحدة — فمين اللي بيضبطها وإمتى؟",
      whyEn: "Hyperparameters (learning rate, batch size, number of layers) are chosen by the practitioner and fixed or scheduled before training.",
      explanationAr: {
        summary: "الـ Hyperparameters بيختارها المهندس/الممارس (Practitioner) وتُثبّت قبل بداية التدريب (أو تُجدول مثل Learning rate schedule).",
        details: [
          "قارن جدول Slide 14: Parameters تُتعلّم من البيانات وتتحدث كل خطوة؛ Hyperparameters تُختار قبل التدريب."
        ],
        whyOthersWrong: "A يصف الـ Parameters مش الـ Hyperparameters، و C و D غير صحيحين."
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
      hintAr: "فرّق بين أدوار التلات مجموعات: مجموعة لتعليم الأوزان (`Train`)، ومجموعة للمقارنة بين النماذج وضبط الـ `Hyperparameters` (`Validation`)، ومجموعة للامتحان النهائي غير المنحاز (`Test`).",
      whyEn: "The validation set guides hyperparameter tuning and model selection so the test set remains untouched.",
      explanationAr: {
        summary: "مجموعة التحقق (Validation set) وظيفتها تضبيط الـ Hyperparameters والمقارنة بين النماذج بدون ما نلوّث مجموعة الاختبار النهائية (Test set).",
        details: [
          "Training ← لتعديل الأوزان | Validation ← لضبط الـ Hyperparameters | Test ← تقييم نهائي صادق مرة واحدة فقط."
        ],
        whyOthersWrong: "A دور الـ Training set، و C و D غير صحيحين."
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
      hintAr: "تخيّل مجموعة الاختبار (`Test Set`) كأنها الامتحان النهائي المقفول: لو فتحته واختبرت عليه كتير وقعدت تعدّل نموذجك بناءً على نتيجته، إيه اللي هيبوظ؟ فالمفروض نستخدمها كام مرة؟",
      whyEn: "Using the test set more than once to guide choices contaminates it and ruins the honest generalization estimate.",
      explanationAr: {
        summary: "مجموعة الاختبار (Test set) لازم تُستخدم مرة واحدة فقط في النهاية خالص عشان تدّينا تقدير صادق لأداء التعميم (Generalization) على بيانات جديدة!",
        details: [
          "النسب الشائعة للتقسيم هي 70/15/15 أو 80/10/10 حسب حجم البيانات."
        ],
        whyOthersWrong: "استخدامها للتحديث أو التعديل المتكرر (A و B) يسبب تسريب بيانات ويجعل النتيجة مضللة."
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
      hintAr: "قبل ما تلم بيانات أو تكتب كود أو تختار شبكة عصبية في دورة حياة المشروع (`8 steps`)، إيه أول خطوة منطقية لازم تبدأ بيها عشان ما تبنيش حل للمشكلة الغلط؟",
      whyEn: "The lifecycle starts with 1. Define Problem → 2. Collect Data → 3. Clean & Explore → 4. Split Data → 5. Choose & Build Model → 6. Train & Validate → 7. Evaluate & Tune → 8. Deploy & Monitor.",
      explanationAr: {
        summary: "أول خطوة في دورة حياة أي مشروع تعلم عميق هي تحديد وتعريف المشكلة (1. Define Problem)، قبل جمع البيانات أو بناء الموديل!",
        details: [
          "الترتيب الكامل: Define Problem → Collect Data → Clean & Explore → Split Data → Choose & Build Model → Train & Validate → Evaluate & Tune → Deploy & Monitor."
        ],
        whyOthersWrong: "باقي الخطوات تأتي لاحقاً في الدورة (خطوات 4 و 5 و 8)."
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
      hintAr: "دالة الخسارة (`Loss`) شرطها الأساسي إنها تكون ناعمة وقابلة للتفاضل عشان الـ `Gradient Descent` يعرف يصغّرها، لكن هل رقم الـ `Loss` لوحده بيفهّم مدير المشروع أو الطبيب جودة النموذج في الواقع؟",
      whyEn: "Loss functions are designed for smooth optimization during training, whereas metrics like Precision, Recall, F1, or R² communicate real-world performance.",
      explanationAr: {
        summary: "دالة الخسارة (مثل Cross-Entropy = 0.223) مصممة عشان تكون قابلة للتفاضل والتحسين الرياضي أثناء التدريب، لكنها مش مقياس مفهوم لطبيب أو مدير أعمال زي Precision و Recall و F1!",
        details: [
          "عشان كده بنستخدم Loss للتدريب، ومقاييس Evaluation Metrics للحكم على جودة النظام في الواقع."
        ],
        whyOthersWrong: "دالة الخسارة رقمية (A غلط)، والمقاييس أساسية في التعلم الخاضع للإشراف (C غلط)، وتقليل الخسارة عادة يحسن الأداء (D غلط)."
      }
    }
  ]
});
