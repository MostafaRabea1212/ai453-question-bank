window.DL_LECTURES.push({
  id: 1,
  number: 1,
  titleEn: "Introduction to Deep Learning",
  titleAr: "مقدمة في التعلم العميق",
  subtitleAr: "الفرق بين AI و ML و ANN و DL، تاريخ شتاء الذكاء الاصطناعي، عوامل النجاح، ومتى نستخدم DL",
  summarySections: [
    {
      id: "dl1-course",
      titleEn: "Course Introduction & Assessment Breakdown",
      isSupplement: true,
      slideRef: "Week 1 · Slides 1–3",
      blocks: [
        {
          type: "list",
          titleEn: "Course Philosophy & Tools:",
          items: [
            { leadEn: "Philosophy:", textEn: "Build intuition before formalism — every idea is first motivated with a concrete example or diagram, then expressed precisely.", arabicNote: "بنبني الفهم والحدس الأول بأمثلة ورسومات قبل المعادلات، والتعلم العميق بيتعلم بالبناء العملي مش قراءة المعادلات بس." },
            { leadEn: "Tools:", textEn: "Python, NumPy, PyTorch, and Google Colab across 12 weeks.", arabicNote: "الأدوات الأساسية في الكورس على مدار 12 أسبوع." }
          ]
        },
        {
          type: "table",
          titleEn: "Assessment Breakdown (Total: 100 marks):",
          headers: ["Component", "Marks"],
          rows: [
            ["Midterm", "10"],
            ["Oral", "10"],
            ["Practical", "10"],
            ["Quiz", "10"],
            ["Final Exam", "60"]
          ],
          captionPrefix: "الترجمة:",
          captionAr: "توزيع درجات المادة (المجموع 100 درجة): الميدتيرم 10، الشفوي 10، العملي 10، الكويز 10، والامتحان النهائي 60 درجة."
        }
      ]
    },
    {
      id: "dl1-concepts",
      titleEn: "AI vs. Machine Learning vs. ANN vs. Deep Learning",
      isSupplement: false,
      slideRef: "Week 1 · Slides 4–5",
      blocks: [
        {
          type: "definition",
          titleEn: "1. Artificial Intelligence (AI)",
          textEn: "Definition:\nAI is the ability of machines to think, learn, and act like humans to solve problems and perform tasks.",
          arabicPrefix: "الترجمة والشرح:",
          arabicNote: "الذكاء الاصطناعي هو قدرة الآلات على التفكير والتعلم والتصرف مثل البشر لحل المشكلات وأداء المهام."
        },
        {
          type: "definition",
          titleEn: "2. Machine Learning (ML)",
          textEn: "Definition:\nML uses algorithms to help computers learn from data and make predictions.",
          arabicPrefix: "الترجمة والشرح:",
          arabicNote: "تعلم الآلة بيستخدم خوارزميات بتساعد الكمبيوتر يتعلم من البيانات ويطلع تنبؤات (Predictions) من غير برمجة صريحة لكل حالة."
        },
        {
          type: "definition",
          titleEn: "3. Artificial Neural Networks (ANN)",
          textEn: "Definition:\nANN is a part of Machine Learning inspired by the structure and function of the human brain.",
          arabicPrefix: "الترجمة والشرح:",
          arabicNote: "الشبكات العصبية الاصطناعية هي جزء من تعلم الآلة، مستوحاة من تركيب وطريقة عمل المخ البشري."
        },
        {
          type: "definition",
          titleEn: "4. Deep Learning (DL)",
          textEn: "Definition:\nDeep Learning is a part of Machine Learning that uses neural networks to learn from large amounts of data and make decisions.",
          arabicPrefix: "الترجمة والشرح:",
          arabicNote: "التعلم العميق هو جزء من تعلم الآلة بيستخدم شبكات عصبية عميقة عشان يتعلم من كميات ضخمة من البيانات وياخد قرارات."
        }
      ]
    },
    {
      id: "dl1-nested",
      titleEn: "The Nested-Circle Diagram (AI ⊃ ML ⊃ ANN ⊃ DL)",
      isSupplement: true,
      slideRef: "Week 1 · Slides 4–5",
      blocks: [
        {
          type: "diagram",
          titleEn: "AI ⊃ ML ⊃ ANN ⊃ DL — each ring is a strict subset of the one containing it",
          svg: `<svg viewBox="0 0 640 270" width="620" height="260" xmlns="http://www.w3.org/2000/svg" font-family="Inter, sans-serif">
            <circle cx="155" cy="135" r="122" fill="#312e59" opacity="0.92"/>
            <circle cx="155" cy="153" r="96" fill="#2dd4bf" opacity="0.92"/>
            <circle cx="155" cy="171" r="69" fill="#0d9488" opacity="0.95"/>
            <circle cx="155" cy="191" r="42" fill="#065f46"/>
            <text x="155" y="42" fill="#ffffff" font-size="13" font-weight="700" text-anchor="middle">Artificial Intelligence</text>
            <text x="155" y="84" fill="#0f172a" font-size="13" font-weight="700" text-anchor="middle">Machine Learning</text>
            <text x="155" y="133" fill="#ffffff" font-size="12" font-weight="700" text-anchor="middle">Artificial Neural</text>
            <text x="155" y="148" fill="#ffffff" font-size="12" font-weight="700" text-anchor="middle">Networks</text>
            <text x="155" y="188" fill="#ffffff" font-size="12" font-weight="700" text-anchor="middle">Deep</text>
            <text x="155" y="203" fill="#ffffff" font-size="12" font-weight="700" text-anchor="middle">Learning</text>
            <line x1="255" y1="44" x2="310" y2="44" stroke="#64748b" stroke-dasharray="3,3" stroke-width="1.5"/>
            <line x1="242" y1="100" x2="310" y2="100" stroke="#64748b" stroke-dasharray="3,3" stroke-width="1.5"/>
            <line x1="222" y1="158" x2="310" y2="158" stroke="#64748b" stroke-dasharray="3,3" stroke-width="1.5"/>
            <line x1="197" y1="212" x2="310" y2="212" stroke="#64748b" stroke-dasharray="3,3" stroke-width="1.5"/>
            <text x="318" y="38" fill="currentColor" font-size="13" font-weight="700">Artificial Intelligence (AI)</text>
            <text x="318" y="54" fill="#64748b" font-size="11.5">Techniques enabling machines to act like humans</text>
            <text x="318" y="94" fill="currentColor" font-size="13" font-weight="700">Machine Learning (ML)</text>
            <text x="318" y="110" fill="#64748b" font-size="11.5">Learn from examples without explicit programming</text>
            <text x="318" y="152" fill="currentColor" font-size="13" font-weight="700">Artificial Neural Networks (ANN)</text>
            <text x="318" y="168" fill="#64748b" font-size="11.5">Brain-inspired machine learning models</text>
            <text x="318" y="206" fill="currentColor" font-size="13" font-weight="700">Deep Learning (DL)</text>
            <text x="318" y="222" fill="#64748b" font-size="11.5">Deep ANNs that build a hierarchy of representations</text>
            <text x="318" y="237" fill="#64748b" font-size="11.5">Works with structured &amp; unstructured data</text>
          </svg>`,
          captionAr: "كل دائرة هي مجموعة جزئية (Strict Subset) من الدائرة الأكبر منها: DL ⊂ ANN ⊂ ML ⊂ AI. والتعلم العميق بيبني تسلسل هرمي للتمثيلات تلقائياً ويشتغل على البيانات المنظمة وغير المنظمة."
        }
      ]
    },
    {
      id: "dl1-history",
      titleEn: "A Brief History of Deep Learning (Two AI Winters)",
      isSupplement: true,
      slideRef: "Week 1 · Slides 6–8",
      blocks: [
        {
          type: "callout",
          kind: "important",
          titleAr: "معلومة مهمة جداً للامتحان — تاريخ التعلم العميق مش خط مستقيم!",
          textEn: "Deep learning's history is not linear — it moves through at least two 'AI winters' before its modern resurgence.",
          textAr: "تاريخ المجال عدّى على الأقل بفترتين ركود سُمّوا AI Winters قبل النهضة الحديثة في 2012."
        },
        {
          type: "list",
          titleEn: "Historical Milestones (1943 – Present):",
          items: [
            { leadEn: "1943 — McCulloch & Pitts:", textEn: "Formal neuron model (Beginnings & Optimism: 1940s–1950s).", arabicNote: "أول نموذج رياضي للخلية العصبية." },
            { leadEn: "1958 — Rosenblatt:", textEn: "Perceptron.", arabicNote: "أول شبكة عصبية قابلة للتعلم (البيرسبترون)." },
            { leadEn: "1969 — Minsky & Papert:", textEn: "Critique of the perceptron's limitations → First AI Winter begins (Late 1960s – Late 1970s).", arabicNote: "انتقاد حدود البيرسبترون ذي الطبقة الواحدة (مشكلة XOR) تسبب في أول AI Winter." },
            { leadEn: "1986 — Rumelhart, Hinton & Williams:", textEn: "Backpropagation popularized (Second Wave / 1980s).", arabicNote: "انتشار خوارزمية Backpropagation أعاد إحياء الشبكات متعددة الطبقات." },
            { leadEn: "1989–1998 — Yann LeCun (LeNet):", textEn: "Convolutional networks for digit recognition; followed by the Second AI Winter (Early 1990s – Early 2000s).", arabicNote: "شبكة LeNet للتعرف على الأرقام المكتوبة، وتلتها فترة الركود الثانية." },
            { leadEn: "2006 — Geoffrey Hinton:", textEn: "Deep Belief Networks (DBN) reignite interest in deep architectures.", arabicNote: "عودة الاهتمام بالشبكات العميقة." },
            { leadEn: "2012 — AlexNet wins ImageNet:", textEn: "Wins ImageNet competition by a dramatic margin — widely regarded as the beginning of the current deep learning era (CNNs dominate vision; RNNs and later Transformers dominate language).", arabicNote: "فوز AlexNet في مسابقة ImageNet سنة 2012 هو اللحظة المفصلية لبداية عصر التعلم العميق الحديث!" }
          ]
        }
      ]
    },
    {
      id: "dl1-success",
      titleEn: "Why Deep Learning Became Successful",
      isSupplement: false,
      slideRef: "Week 1 · Slide 9",
      blocks: [
        {
          type: "text",
          textEn: "Three Converging Factors",
          arabicPrefix: "الترجمة:",
          arabicNote: "ثلاثة عوامل متقاربة اجتمعت سوا وكانت السبب الرئيسي في نجاح التعلم العميق:"
        },
        {
          type: "definition",
          titleEn: "1. Data",
          textEn: "Definition:\nThe internet provided huge amounts of data for training models.",
          arabicPrefix: "الترجمة والشرح:",
          arabicNote: "البيانات: الإنترنت وفّر كميات ضخمة جداً من البيانات لتدريب النماذج."
        },
        {
          type: "definition",
          titleEn: "2. Compute",
          textEn: "Definition:\nGPUs and TPUs made training neural networks faster by performing many calculations at the same time.",
          arabicPrefix: "الترجمة والشرح:",
          arabicNote: "القدرة الحسابية: كروت الشاشة (`GPUs`) ومعالجات (`TPUs`) خلّت تدريب الشبكات العصبية أسرع بكتير لأنها بتنفّذ عمليات حسابية كتير في نفس الوقت بالتوازي."
        },
        {
          type: "definition",
          titleEn: "3. Algorithms",
          textEn: "Definition:\nNew techniques like ReLU, Dropout, and Batch Normalization made training deep networks easier and more reliable.",
          arabicPrefix: "الترجمة والشرح:",
          arabicNote: "الخوارزميات: تقنيات جديدة زي `ReLU` و `Dropout` و `Batch Normalization` خلّت تدريب الشبكات العميقة أسهل وأكثر استقراراً وموثوقية."
        },
        {
          type: "callout",
          kind: "note",
          titleAr: "إضافة بسيطة من السلايد (Slide 9)",
          textEn: "GPUs were originally designed for graphics rendering and turned out to be well suited for parallel matrix operations; better initialization schemes also helped train much deeper networks.",
          textAr: "كروت الشاشة GPUs اتصممت أصلاً للرسوميات، بس طلعت ممتازة لضرب المصفوفات بالتوازي، ومع ReLU و Dropout و Batch Normalization و Better Initialization قدرنا ندرّب شبكات أعمق بكتير."
        }
      ]
    },
    {
      id: "dl1-apps",
      titleEn: "Applications of Deep Learning (State of the Art)",
      isSupplement: true,
      slideRef: "Week 1 · Slides 10–11",
      blocks: [
        {
          type: "list",
          titleEn: "Where Deep Learning Is the State of the Art:",
          items: [
            { leadEn: "Computer Vision:", textEn: "Image classification, object detection, medical imaging, self-driving perception.", arabicNote: "الرؤية الحاسوبية: تصنيف الصور، كشف الأجسام، التشخيص الطبي بالصور، والسيارات ذاتية القيادة." },
            { leadEn: "Natural Language Processing (NLP):", textEn: "Machine translation, summarization, conversational agents (chatbots).", arabicNote: "معالجة اللغات الطبيعية: الترجمة، التلخيص، والمساعدات الحوارية." },
            { leadEn: "Speech, Recommendation & Game-Playing Agents:", textEn: "Speech recognition & synthesis (voice assistants & transcription), personalized recommendation, superhuman game agents.", arabicNote: "الصوتيات، أنظمة التوصية، ووكلاء الألعاب الخارقين." },
            { leadEn: "Science & Generative Media:", textEn: "Protein structure prediction; generative images, audio, video, and text.", arabicNote: "العلوم (زي التنبؤ ببنية البروتين) والذكاء التوليدي للصور والصوت والفيديو والنص." }
          ]
        }
      ]
    },
    {
      id: "dl1-when",
      titleEn: "When to Use Deep Learning — Decision Checklist",
      isSupplement: true,
      slideRef: "Week 1 · Slide 12",
      blocks: [
        {
          type: "callout",
          kind: "exam",
          titleAr: "سؤال امتحان كلاسيكي — متى تختار Deep Learning ومتى تختار Classical ML؟",
          textEn: "Deep learning is NOT universally the best tool.",
          textAr: "التعلم العميق مش دايماً أفضل أداة! لازم تطبّق قائمة الفحص دي قبل ما تختاره تلقائياً:"
        },
        {
          type: "table",
          headers: ["Criterion", "Use Deep Learning", "Use Classical ML (GBDT / Linear Models)"],
          rows: [
            ["Data Volume", "Abundant (large datasets)", "Small datasets"],
            ["Data Structure", "Unstructured (images, audio, text, raw signals)", "Structured / Tabular data"],
            ["Relationship", "Highly non-linear input-output mapping", "Simpler relationships"],
            ["Advantages", "Learns representations automatically", "Performs as well or better, trains faster, easier to interpret"]
          ],
          captionAr: "باختصار: بيانات ضخمة + غير منظمة + علاقة غير خطية معقدة ← Deep Learning. بيانات صغيرة + جداول منظمة + محتاج سرعة وتفسير ← Classical ML."
        }
      ]
    },
    {
      id: "dl1-roadmap",
      titleEn: "12-Week Course Roadmap & AI Career Pathways",
      isSupplement: true,
      slideRef: "Week 1 · Slides 13–15",
      blocks: [
        {
          type: "list",
          titleEn: "The Twelve-Week Journey:",
          items: [
            { leadEn: "Weeks 1–3:", textEn: "Foundations and the mathematics required to understand learning algorithms.", arabicNote: "الأساسيات والرياضيات المطلوبة لفهم خوارزميات التعلم." },
            { leadEn: "Weeks 4–5:", textEn: "Building and training neural networks from first principles.", arabicNote: "بناء وتدريب الشبكات العصبية من المبادئ الأولى." },
            { leadEn: "Week 6:", textEn: "Professional tooling with PyTorch.", arabicNote: "الأدوات الاحترافية باستخدام مكتبة `PyTorch`." },
            { leadEn: "Week 7:", textEn: "Depth and regularization techniques.", arabicNote: "بناء الشبكات العميقة وتقنيات التنظيم ومنع الحفظ الزائد (`Regularization`)." },
            { leadEn: "Weeks 8–9:", textEn: "Computer vision: CNNs and transfer learning.", arabicNote: "الرؤية الحاسوبية: الشبكات التلافيفية (`CNNs`) والتعلم بالنقل (`Transfer Learning`)." },
            { leadEn: "Weeks 10–11:", textEn: "Sequence modeling (RNN/LSTM/GRU) and the Transformer revolution.", arabicNote: "نمذجة البيانات المتسلسلة (`RNN/LSTM/GRU`) وثورة الـ `Transformer`." },
            { leadEn: "Week 12:", textEn: "Current frontiers and the final project.", arabicNote: "أحدث التطورات الحالية والمشروع النهائي." }
          ]
        },
        {
          type: "list",
          titleEn: "AI Career Pathways:",
          items: [
            { textEn: "Machine Learning Engineer", arabicNote: "مهندس تعلم آلة — يبني وينشر نماذج التعلم في أنظمة الإنتاج." },
            { textEn: "Applied Scientist / Research Scientist", arabicNote: "عالم تطبيقي أو باحث — يبتكر ويطوّر خوارزميات ونماذج جديدة." },
            { textEn: "Data Scientist", arabicNote: "عالم بيانات — يحلل البيانات ويستخرج منها رؤى ونماذج تنبؤية." },
            { textEn: "MLOps / ML Infrastructure Engineer", arabicNote: "مهندس بنية وتشغيل تعلم الآلة — يدير خطوط التدريب والنشر والمراقبة." },
            { textEn: "AI Product Roles", arabicNote: "أدوار إدارة منتجات الذكاء الاصطناعي — يربط قدرات الذكاء الاصطناعي باحتياجات المستخدمين." }
          ],
          footerAr: "كل مسار وظيفي بيحتاج مزيج مختلف من المهارات: الأساس الرياضي، هندسة النشر (MLOps)، أو التفكير في المنتج."
        }
      ]
    }
  ],
  mcqs: [
    {
      num: 1,
      questionEn: "Which subset relationship correctly orders Artificial Intelligence (AI), Machine Learning (ML), Artificial Neural Networks (ANN), and Deep Learning (DL)?",
      options: {
        A: "DL ⊃ ANN ⊃ ML ⊃ AI",
        B: "AI ⊃ ML ⊃ ANN ⊃ DL",
        C: "ML ⊃ AI ⊃ DL ⊃ ANN",
        D: "AI ⊃ DL ⊃ ML ⊃ ANN"
      },
      answer: "B",
      hintAr: {
        questionExplain: "السؤال بيقولك: أنهي علاقة احتواء (`subset relationship`) بترتّب الأربع مجالات دول صح: الذكاء الاصطناعي (`AI`)، تعلم الآلة (`ML`)، الشبكات العصبية الاصطناعية (`ANN`)، والتعلم العميق (`DL`)؟ والرمز `⊃` معناه «أوسع من / يحتوي على».",
        conceptClue: "تخيّل رسمة الدوائر المتداخلة (`Nested-Circle Diagram`) من المحاضرة الأولى: في مظلة ضخمة شاملة برّه خالص، جواها مجال بيتعلم من البيانات بدون برمجة صريحة لكل قاعدة، وجواه نماذج مستوحاة من المخ البشري، وجواها أضيق دائرة بتستخدم طبقات عميقة كتير. رتّبهم من الأوسع للأضيق مع اتجاه الرمز `⊃`.",
        watchOut: "انتبه لاتجاه الرمز `⊃`! الرمز `X ⊃ Y` معناه إن `X` هو الأكبر وبيحتوي جواه `Y` (عكس `⊂` اللي معناها «جزء من»). عكس اتجاه الرمز هو الفخ الأشهر في السؤال ده!"
      },
      whyEn: "Each inner ring is a strict subset of the one containing it: DL ⊂ ANN ⊂ ML ⊂ AI.",
      explanationAr: {
        questionExplain: "السؤال بيختبر فهمك للتسلسل الهرمي والعلاقة التنظيمية بين الأربع مصطلحات الأساسية في المحاضرة الأولى: الذكاء الاصطناعي (`AI`)، وتعلم الآلة (`ML`)، والشبكات العصبية الاصطناعية (`ANN`)، والتعلم العميق (`DL`) باستخدام رمز الاحتواء `⊃` (يعني الطرف الشمال أوسع ويحتوي الطرف اليمين).",
        summary: "الترتيب الصحيح من المظلة الأوسع للتخصص الأدق هو `AI ⊃ ML ⊃ ANN ⊃ DL`؛ لأن كل دائرة داخلية هي مجموعة جزئية صارمة (`Strict Subset`) من الدائرة اللي بتحتويها: `DL ⊂ ANN ⊂ ML ⊂ AI`.",
        details: [
          "الذكاء الاصطناعي (`AI`) هو المظلة الأكبر على الإطلاق: أي تقنية بتخلي الآلة تفكر أو تتصرف بذكاء زي البشر، وده بيشمل طرق تقليدية زي البحث والمنطق والقواعد الصريحة (`Rule-based systems`) مش بس التعلم من البيانات.",
          "تعلم الآلة (`ML`) جزء من `AI`: بيركّز على خوارزميات بتتعلم الأنماط من البيانات مباشرة من غير ما نكتب `if-else` لكل حالة، وده بيشمل نماذج غير عصبية زي أشجار القرار (`Decision Trees`) و `SVM` والانحدار الخطي.",
          "الشبكات العصبية الاصطناعية (`ANN`) جزء من `ML`: نماذج تعلم آلة مستوحاة من تركيب المخ البشري (خلايا عصبية متصلة بأوزان)، سواء كانت ضحلة (`Shallow`) بطبقة مخفية واحدة أو عميقة.",
          "التعلم العميق (`DL`) هو أضيق دائرة وجزء من `ANN`: بيستخدم شبكات عصبية عميقة متعددة الطبقات عشان يبني تسلسل هرمي للتمثيلات تلقائياً من كميات ضخمة من البيانات المنظمة وغير المنظمة."
        ],
        whyOthersWrong: "• الاختيار (A): عكس العلاقة تماماً (`DL ⊃ ANN ⊃ ML ⊃ AI`)، فخلاه كأن التعلم العميق هو المظلة الأكبر اللي بتحتوي كل الذكاء الاصطناعي، وده غلط عكس الحقيقة.\n• الاختيار (C): حط تعلم الآلة (`ML`) أوسع من الذكاء الاصطناعي (`AI`)، وكمان حط `DL` أوسع من `ANN`، وده خلط كامل في التدرج الهرمي.\n• الاختيار (D): حط التعلم العميق (`DL`) أوسع من `ML` و `ANN`، مع إن `DL` هو أضيق دائرة جوه `ANN` اللي بدورها جوه `ML`."
      }
    },
    {
      num: 2,
      questionEn: "Which statement best defines Artificial Intelligence (AI) according to Lecture 1?",
      options: {
        A: "Only algorithms that use multi-layer neural networks on GPUs",
        B: "The ability of machines to think, learn, and act like humans to solve problems and perform tasks",
        C: "A software library used to compute gradients automatically",
        D: "A method restricted exclusively to tabular business datasets"
      },
      answer: "B",
      hintAr: {
        questionExplain: "السؤال بيطلب منك تختار الجملة اللي بتعرّف الذكاء الاصطناعي (`Artificial Intelligence - AI`) بأدق وأصح صورة حسب اللي اتشرح في المحاضرة الأولى (`Lecture 1`).",
        conceptClue: "افتكر إن `AI` هو المظلة الأوسع في رسمة الدوائر المتداخلة (`Slide 4`) — يعني تعريفه لازم يكون عام وشامل للهدف الكبير من المجال (تخلي الآلات تفكر وتتعلم وتتصرف زي البشر لحل المشكلات)، ومينفعش يحصره في شبكة عصبية معينة أو مكتبة برمجة أو نوع بيانات واحد.",
        watchOut: "الفخ الشائع إن كتير من الطلبة بيخلطوا بين تعريف `AI` الواسع وبين تعريف `Deep Learning` (الشبكات العميقة على `GPUs`)! استبعد أي اختيار فيه كلمات تضييق زي `Only` أو `exclusively`."
      },
      whyEn: "AI is the broadest field: enabling machines to think, learn, and act like humans to solve complex problems.",
      explanationAr: {
        questionExplain: "السؤال بيطلب التعريف المعتمد للذكاء الاصطناعي (`AI`) في المحاضرة الأولى (`Slide 4`)، وبيختبر هل إنت فاهم إنه المظلة الشاملة للمجال كله ولا بتخلطه بأداة برمجية أو فرع أضيق منه.",
        summary: "الذكاء الاصطناعي (`AI`) هو قدرة الآلات على التفكير والتعلم والتصرف مثل البشر لحل المشكلات وأداء المهام — وده التعريف النصي الشامل اللي بيغطي كل فروع الذكاء الاصطناعي.",
        details: [
          "الذكاء الاصطناعي مجال واسع بدأ من الأربعينات والخمسينات، وبيضم تحت مظلته أنظمة القواعد والمنطق الرمزي (`Symbolic AI`) وخوارزميات البحث في الألعاب، مش بس تعلم الآلة والشبكات العصبية.",
          "الفرق الجوهري بين تعريف `AI` وتعريف `ML`: إن `AI` بيركّز على «النتيجة والسلوك الذكي الشبيه بالبشر»، أما `ML` فبيركّز على «آلية التعلم من البيانات» كوسيلة لتحقيق الذكاء ده.",
          "عشان كده في الامتحان دايماً لما تشوف سؤال عن تعريف `AI`، دوّر على الصياغة الأعم والأشمل اللي بتوصف تمكين الآلات من التفكير والتعلم والتصرف وحل المشكلات بدون حصرها في تقنية واحدة."
        ],
        whyOthersWrong: "• الاختيار (A): بيحصر الذكاء الاصطناعي في الشبكات العصبية متعددة الطبقات على كروت الشاشة (`GPUs`) فقط، وده في الحقيقة وصف ضيق للتعلم العميق (`DL`) مش `AI` كله.\n• الاختيار (C): بيوصف مكتبة برمجية لحساب التدرجات تلقائياً زي `PyTorch Autograd`، ودي أداة تنفيذية مش تعريف لعلم الذكاء الاصطناعي.\n• الاختيار (D): بيقيّد المجال حصرياً ببيانات الجداول التجارية (`tabular business datasets`)، مع إن `AI` بيتعامل مع الصور والنصوص والصوت والروبوتات والألعاب وكل أنواع البيانات."
      }
    },
    {
      num: 3,
      questionEn: "What distinguishes Deep Learning (DL) within Machine Learning?",
      options: {
        A: "It forbids the use of unstructured data like images and audio",
        B: "It uses deep neural networks to learn a hierarchy of data representations directly from large amounts of data",
        C: "It requires hand-crafted rules for every possible input case",
        D: "It can only be run on CPUs without matrix operations"
      },
      answer: "B",
      hintAr: {
        questionExplain: "السؤال بيسأل: إيه اللي بيميز التعلم العميق (`Deep Learning - DL`) تحديداً ويفرّقه عن باقي الطرق الموجودة جوه مجال تعلم الآلة (`Machine Learning`)؟",
        conceptClue: "فكّر في الكلمة السحرية اللي بتفرق الـ `DL` عن الطرق الكلاسيكية: بدل ما المهندس يقعد يصمم الخصائص (`Features`) والقواعد بإيده، الشبكات العميقة متعددة الطبقات بتتعلم تسلسل هرمي من التمثيلات (`hierarchy of representations`) مباشرة من كميات ضخمة من البيانات، سواء منظمة أو غير منظمة.",
        watchOut: "خلّي بالك من الاختيارات اللي بتعكس نقاط قوة التعلم العميق! الـ `DL` أصلاً نجمه لمع في البيانات غير المنظمة (صور وصوت ونص) ومع كروت الشاشة (`GPUs`) مش العكس."
      },
      whyEn: "Deep learning uses many-layered neural networks to automatically build a hierarchy of representations from large structured and unstructured datasets.",
      explanationAr: {
        questionExplain: "السؤال بيختبر فهمك للميزة الجوهرية اللي بتخلي التعلم العميق (`DL`) فرعاً متفرداً داخل تعلم الآلة (`ML`)، مقارنةً بالطرق التقليدية أو البرمجة المعتمدة على القواعد.",
        summary: "اللي بيميز التعلم العميق هو استخدامه لشبكات عصبية عميقة متعددة الطبقات تتعلم «تسلسل هرمي لتمثيلات البيانات» (`hierarchy of data representations`) تلقائياً ومباشرة من كميات ضخمة من البيانات.",
        details: [
          "يعني إيه «تسلسل هرمي للتمثيلات»؟ في صورة وجه إنسان مثلاً، الطبقة الأولى بتتعلم الحواف والخطوط البسيطة، الطبقة اللي بعدها بتجمع الحواف لأجزاء زي عين وأنف، والطبقات الأعمق بتجمع الأجزاء لتمييز الوجه الكامل — كل ده تلقائياً بدون تدخل يدوي!",
          "في تعلم الآلة الكلاسيكي، المهندس بيقضي أغلب وقته في هندسة الخصائص يدوياً (`Manual Feature Engineering`)؛ أما في `DL` فالشبكة بتستخرج التمثيلات المفيدة بنفسها من البيانات الخام (`Raw Data`).",
          "القدرة دي هي اللي خلّت التعلم العميق يتفوق بشكل كاسح على البيانات غير المنظمة (`Unstructured Data`) زي الصور والفيديو والصوت والنصوص، وكمان بيقدر يشتغل على البيانات المنظمة لما يكون حجمها كبير."
        ],
        whyOthersWrong: "• الاختيار (A): بيدّعي إن `DL` بيمنع استخدام البيانات غير المنظمة زي الصور والصوت، وده عكس الواقع تماماً لأن الصور والصوت والنصوص هي الملعب الأساسي اللي `DL` متفوق فيه!\n• الاختيار (C): بيقول إنه بيحتاج قواعد مكتوبة بالإيد لكل حالة مدخلة (`hand-crafted rules`)، وده وصف للبرمجة التقليدية أو الأنظمة الخبيرة مش حتى `ML` فضلاً عن `DL`.\n• الاختيار (D): بيقول إنه يشتغل على `CPUs` فقط بدون عمليات مصفوفات، مع إن `DL` في جوهره ضرب مصفوفات ضخم وبيعتمد بقوة على معالجة `GPUs` و `TPUs` المتوازية."
      }
    },
    {
      num: 4,
      questionEn: "Who proposed the formal neuron model in 1943?",
      options: {
        A: "Rosenblatt",
        B: "Minsky and Papert",
        C: "McCulloch and Pitts",
        D: "Rumelhart, Hinton, and Williams"
      },
      answer: "C",
      hintAr: {
        questionExplain: "سؤال تاريخي مباشر من المحاضرة الأولى: مين العلماء اللي اقترحوا أول نموذج رياضي رسمي للخلية العصبية (`formal neuron model`) في عام `1943`؟",
        conceptClue: "رتّب محطات التاريخ الأربعة اللي في الاختيارات زمنياً في دماغك: `1943` (أول نموذج رياضي نظري للخلية العصبية في مرحلة البدايات والتفاؤل) ← `1958` (أول `Perceptron` قابل للتعلم) ← `1969` (كتاب انتقاد البيرسبترون) ← `1986` (انتشار `Backpropagation`). اربط سنة `1943` بصاحبها!",
        watchOut: "الفخ الأشهر هنا هو الخلط بين نموذج الخلية العصبية الرياضي الأول سنة `1943` وبين مخترع الـ `Perceptron` سنة `1958` — بينهم `15` سنة كاملة!"
      },
      whyEn: "1943 marks McCulloch & Pitts' formal mathematical neuron model.",
      explanationAr: {
        questionExplain: "السؤال بيختبر حفظك وفهمك للجدول الزمني لتاريخ التعلم العميق (`Slides 6–8`)، وتحديداً أقدم نقطة انطلاق سنة `1943` لما اتقدّم أول نموذج رياضي للخلية العصبية (`formal neuron model`).",
        summary: "في عام `1943` قدّم العالمان `McCulloch and Pitts` أول نموذج رياضي رسمي للخلية العصبية الاصطناعية، وده كان حجر الأساس اللي فتح مرحلة البدايات والتفاؤل (`1940s–1950s`).",
        details: [
          "نموذج `McCulloch & Pitts` سنة `1943` كان نموذجاً رياضياً بسيطاً مستوحى من البيولوجيا: بياخد مدخلات ثنائية ويجمعها، ولو المجموع عدّى عتبة معينة (`Threshold`) الخلية بتطلق إشارة (`1`) وإلا (`0`).",
          "الميزة التاريخية لنموذج `1943` إنه أثبت لأول مرة إن شبكات من خلايا حسابية بسيطة تقدر تنفّذ عمليات منطقية (`AND`, `OR`, `NOT`)، لكنه مكنش لسه فيه خوارزمية تعلم أوتوماتيكية للأوزان.",
          "خريطة الحفظ الذهبية لتواريخ الامتحان في المحاضرة الأولى: `1943 McCulloch & Pitts` ← `1958 Rosenblatt (Perceptron)` ← `1969 Minsky & Papert` (شتاء أول) ← `1986 Backpropagation` ← `1989–1998 LeNet` ← `2006 Hinton DBN` ← `2012 AlexNet`."
        ],
        whyOthersWrong: "• الاختيار (A): `Rosenblatt` هو اللي قدّم الـ `Perceptron` (أول خلية عصبية بخوارزمية تعلم للأوزان) سنة `1958`، يعني بعد `1943` بـ `15` سنة.\n• الاختيار (B): `Minsky and Papert` هم مؤلفا كتاب سنة `1969` اللي انتقد حدود البيرسبترون أحادي الطبقة وتسبب في أول `AI Winter`.\n• الاختيار (D): `Rumelhart, Hinton, and Williams` هم اللي شهروا خوارزمية `Backpropagation` سنة `1986` لتدريب الشبكات متعددة الطبقات."
      }
    },
    {
      num: 5,
      questionEn: "What event in 1969 triggered the first 'AI Winter'?",
      options: {
        A: "The release of AlexNet on ImageNet",
        B: "Minsky & Papert's critique of the perceptron's limitations",
        C: "The invention of GPUs for graphics rendering",
        D: "Yann LeCun's LeNet for handwritten digit recognition"
      },
      answer: "B",
      hintAr: {
        questionExplain: "السؤال بيقول: إيه الحدث اللي حصل سنة `1969` وأشعل أو تسبب في أول «شتاء للذكاء الاصطناعي» (`first AI Winter` — يعني فترة ركود وتوقف التمويل والاهتمام البحثي بالشبكات العصبية)؟",
        conceptClue: "تذكّر إن في أواخر الستينات كان في حماس مبالغ فيه للـ `Perceptron` ذي الطبقة الواحدة، لحد ما نزل كتاب نقدي رياضي شهير سنة `1969` أثبت إن البيرسبترون ده عاجز حتى عن حل مسألة منطقية غير خطية بسيطة زي بوابة `XOR`، فانهارت الثقة والتمويل.",
        watchOut: "ركّز على إن السؤال بيسأل عن سبب الانهيار والركود سنة `1969`، فاستبعد أي حدث كان سبب في نهضة أو نجاح التعلم العميق أو حصل في الثمانينات والألفينات!"
      },
      whyEn: "Minsky & Papert (1969) exposed limitations of the single-layer perceptron, causing funding and interest to collapse into the first AI winter.",
      explanationAr: {
        questionExplain: "السؤال بيدور حول نقطة التحول السلبية في عام `1969` اللي أنهت موجة التفاؤل الأولى وأدخلت مجال الشبكات العصبية في أول «شتاء ذكاء اصطناعي» (`First AI Winter`, أواخر الستينات حتى أواخر السبعينات).",
        summary: "الحدث اللي تسبب في أول `AI Winter` سنة `1969` هو نقد العالِمين `Minsky & Papert` لحدود البيرسبترون (`Perceptron`) أحادي الطبقة، واللي أدى لانحسار التمويل واهتمام الباحثين لمدة تقارب عشر سنوات.",
        details: [
          "في كتابهما الشهير `Perceptrons` (`1969`)، أثبت `Minsky` و `Papert` رياضياً إن البيرسبترون ذو الطبقة الواحدة لا يستطيع إلا رسم حد فاصل خطي مستقيم (`Linear decision boundary`)، وبالتالي يفشل تماماً في حل مسائل بسيطة غير قابلة للفصل خطياً زي دالة `XOR`.",
          "مع إن إضافة طبقات مخفية (`Hidden Layers`) كانت بتحل المشكلة نظرياً، إلا إن الباحثين وقتها مكنوش يعرفوا طريقة فعّالة لتدريب أوزان الطبقات المخفية دي — وده خلّى الممولين يفقدوا الأمل في الشبكات العصبية تماماً.",
          "المجال ما فاقش من الصدمة دي غير في منتصف الثمانينات (الموجة التانية) لما انتشرت خوارزمية `Backpropagation` سنة `1986` وأتاحت تدريب الشبكات متعددة الطبقات."
        ],
        whyOthersWrong: "• الاختيار (A): فوز `AlexNet` في مسابقة `ImageNet` حصل سنة `2012` وكان سبب بداية العصر الذهبي الحديث للتعلم العميق، مش سبب شتاء `1969`!\n• الاختيار (C): اختراع كروت الشاشة `GPUs` للرسوميات كان أحد عوامل نجاح وانفجار التعلم العميق لاحقاً، مش سبب ركوده.\n• الاختيار (D): شبكة `LeNet` اللي طوّرها `Yann LeCun` للتعرف على الأرقام المكتوبة كانت إنجازاً ناجحاً بين `1989–1998`، يعني بعد `1969` بعشرين سنة على الأقل."
      }
    },
    {
      num: 6,
      questionEn: "Which milestone in 1986 helped revive neural networks during the second wave?",
      options: {
        A: "Backpropagation popularized by Rumelhart, Hinton & Williams",
        B: "AlexNet winning the ImageNet competition",
        C: "The creation of Tensor Processing Units (TPUs)",
        D: "Rosenblatt's single-layer perceptron"
      },
      answer: "A",
      hintAr: {
        questionExplain: "السؤال بيسأل: أنهي إنجاز تاريخي حصل في عام `1986` وساعد في إحياء الشبكات العصبية من جديد خلال «الموجة الثانية» (`second wave`) بعد شتاء الذكاء الاصطناعي الأول؟",
        conceptClue: "اربط السبب بالنتيجة: في `1969` الشبكات ماتت عشان ما كناش نعرف ندرب الطبقات المخفية؛ ففي `1986` ظهرت وشاعت خوارزمية بتحسب تدرج الخطأ من الخرج وتوزعه للخلف على كل الطبقات عشان نحدّث أوزان الشبكات متعددة الطبقات!",
        watchOut: "تأكد من مطابقة السنة `1986` بالضبط! في الاختيارات في إنجازات حقيقية جداً لكن واحد منهم سنة `1958`، وواحد سنة `2012`، وواحد من عصر الهاردوير الحديث."
      },
      whyEn: "In 1986, Rumelhart, Hinton & Williams popularized backpropagation, enabling effective training of multilayer neural networks.",
      explanationAr: {
        questionExplain: "السؤال بيختبر معرفتك بالمحطة التاريخية لسنة `1986` اللي أخرجت الشبكات العصبية من شتاء الذكاء الاصطناعي الأول وأطلقت الموجة الثانية (`Second Wave / 1980s`).",
        summary: "في سنة `1986`، قام `Rumelhart` و `Hinton` و `Williams` بنشر وتعميم خوارزمية الانتشار العكسي (`Backpropagation`)، وهي اللي أحيَت الشبكات العصبية وسمحت بتدريب الشبكات متعددة الطبقات بفاعلية.",
        details: [
          "المشكلة اللي وقفت المجال من `1969` كانت: إزاي نعرف مسؤولية كل وزن في الطبقات المخفية عن الخطأ النهائي؟ خوارزمية `Backpropagation` حلّت المعضلة بتطبيق قاعدة السلسلة (`Chain Rule`) لنشر الخطأ للخلف وتحديث كل الأوزان.",
          "بفضل تدريب الطبقات المخفية، بقت الشبكات العصبية قادرة تحل مسائل غير خطية معقدة (بما فيها `XOR` اللي كانت سبب الانتقاد في `1969`)، وده فتح الباب لموجة أبحاث قوية في الثمانينات والتسعينات منها `LeNet`.",
          "ومع ذلك، لقلة البيانات وضعف الحواسيب وقتها ومشاكل زي تلاشي التدرج (`Vanishing Gradients`)، دخل المجال بعدها في شتاء تاني في التسعينات وأوائل الألفينات قبل ثورة `2012`."
        ],
        whyOthersWrong: "• الاختيار (B): فوز `AlexNet` في `ImageNet` حصل سنة `2012` وأطلق العصر الحديث (الموجة الثالثة)، مش سنة `1986`.\n• الاختيار (C): شرائح `TPUs` (وحدات معالجة التنسورات) طورتها جوجل في العصر الحديث بعد `2015` لتسريع التعلم العميق، مش في الثمانينات.\n• الاختيار (D): بيرسبترون `Rosenblatt` أحادي الطبقة ظهر سنة `1958` في الموجة الأولى قبل شتاء الذكاء الاصطناعي الأول أصلاً."
      }
    },
    {
      num: 7,
      questionEn: "Which milestone is widely regarded as the beginning of the current deep learning era?",
      options: {
        A: "1943 — McCulloch & Pitts neuron",
        B: "1989 — LeNet for digit recognition",
        C: "2006 — Deep Belief Networks",
        D: "2012 — AlexNet winning the ImageNet competition by a dramatic margin"
      },
      answer: "D",
      hintAr: {
        questionExplain: "السؤال بيسأل: أنهي محطة تاريخية بتُعتبر على نطاق واسع (`widely regarded`) هي «البداية الفعلية لعصر التعلم العميق الحالي» (`beginning of the current deep learning era`)؟",
        conceptClue: "تذكّر إن في حدث مفصلي شهير حصل في بداية العقد الماضي في مسابقة عالمية ضخمة لتصنيف الصور (`ImageNet`)، لما شبكة عميقة اتدربت على كروت شاشة تفوّقت بفارق ساحق على كل طرق الرؤية الحاسوبية الكلاسيكية وقلبت المجال كله رأساً على عقب.",
        watchOut: "احذر من فخ التمييز بين `2006` و `2012`! في السلايد، سنة `2006` (`Deep Belief Networks`) أعادت إشعال الاهتمام البحثي (`reignite interest`)، أما البداية الفعلية للعصر الحالي فكانت بالانتصار الكاسح في مسابقة الصور!"
      },
      whyEn: "AlexNet's dramatic 2012 ImageNet victory sparked the rapid modern resurgence across vision, speech, and language.",
      explanationAr: {
        questionExplain: "السؤال بيطلب تحديد اللحظة التاريخية الفارقة في `Slides 6–8` اللي أجمع عليها المجتمع العلمي كبداية عصر التعلم العميق الحديث اللي عايشينه لحد النهاردة.",
        summary: "فوز شبكة `AlexNet` بمسابقة `ImageNet` سنة `2012` بفارق ضخم ومفاجئ عن كل المنافسين هو الحدث المتفق عليه كبداية عصر التعلم العميق الحالي.",
        details: [
          "في `2012`، فازت شبكة `AlexNet` (شبكة التفافية عميقة بـ `8` طبقات درّبها فريق `Hinton` على `GPUs` باستخدام `ReLU` و `Dropout`) وخفضت نسبة الخطأ في تصنيف ملايين الصور بشكل دراماتيكي مقارنةً بالطرق الكلاسيكية.",
          "أهمية `2012` إنها كانت البرهان العملي القاطع على تضافر العوامل الثلاثة (بيانات ضخمة `ImageNet` + حوسبة `GPU` + خوارزميات حديثة)، فاندفعت الجامعات والشركات الكبرى كلها للاستثمار في `DL`.",
          "فرق دقيق مهم جداً في الامتحان: سنة `2006` قدم `Hinton` شبكات `Deep Belief Networks (DBN)` ودي أعادت إشعال الاهتمام (`reignite interest`)، لكن `2012 AlexNet` هي بداية العصر الحالي (`beginning of the current era`)."
        ],
        whyOthersWrong: "• الاختيار (A): `1943` (`McCulloch & Pitts`) كانت البداية النظرية الأولى للخلية العصبية قبل ظهور العصر الحديث بنحو `70` سنة.\n• الاختيار (B): `1989` (`LeNet`) كانت إنجازاً رائداً للأرقام المكتوبة بخط اليد في الموجة الثانية، وتبعها شتاء الذكاء الاصطناعي الثاني في التسعينات.\n• الاختيار (C): `2006` (`Deep Belief Networks`) أعادت الاهتمام الأكاديمي بالشبكات العميقة كمقدمة، لكنها لم تكن الانطلاقة التطبيقية الكاسحة اللي بدأت العصر الحالي زي `2012`."
      }
    },
    {
      num: 8,
      questionEn: "What are the three converging factors that explain why deep learning became successful?",
      options: {
        A: "Symbolic logic, small tables, and CPUs",
        B: "Data, Compute, and Algorithms",
        C: "Manual features, linear models, and rules",
        D: "Web browsers, databases, and SQL"
      },
      answer: "B",
      hintAr: {
        questionExplain: "السؤال بيسأل: إيه هم «الثلاث عوامل المتقاربة» (`three converging factors`) اللي اجتمعوا مع بعض وفسّروا ليه التعلم العميق نجح وانفجر بالشكل ده؟",
        conceptClue: "اسأل نفسك: الشبكات العصبية و `Backpropagation` كانوا موجودين من `1986`، طب ليه النهضة الحقيقية محصلتش غير في `2012`؟ لأن ثلاث ركائز اكتملوا سوا في نفس التوقيت: وقود التدريب الضخم من الإنترنت، وهاردوير بيحسب بالتوازي، وابتكارات رياضية خلت تدريب الطبقات العميقة مستقر.",
        watchOut: "استبعد أي اختيار بيذكر تقنيات كلاسيكية قديمة (زي المنطق الرمزي أو الجداول الصغيرة أو الخصائص اليدوية) أو أدوات ويب وقواعد بيانات عامة (`SQL`, `browsers`)!"
      },
      whyEn: "Massive internet-era Data, parallel Compute (GPUs/TPUs), and better Algorithms (ReLU, Dropout, BatchNorm, initialization) jointly drove deep learning's success.",
      explanationAr: {
        questionExplain: "السؤال بيختبر فهمك لمثلث النجاح في `Slide 9` («لماذا أصبح التعلم العميق ناجحاً؟»)، واللي بيفسّر سبب التحول من شتاء الذكاء الاصطناعي للثورة الحديثة.",
        summary: "العوامل الثلاثة المتقاربة اللي صنعت نجاح التعلم العميق هي: البيانات (`Data`)، والقدرة الحسابية (`Compute`)، والخوارزميات (`Algorithms`).",
        details: [
          "أولاً — البيانات (`Data`): انتشار الإنترنت والهواتف ومواقع التواصل وفّر ملايين الصور والنصوص والتسجيلات (زي `ImageNet`)، والشبكات العميقة بتحتاج كميات ضخمة من البيانات عشان تتعلم تمثيلات غنية بدون ما تحفظ.",
          "ثانياً — القدرة الحسابية (`Compute`): كروت الشاشة (`GPUs`) وبعدها شرائح `TPUs` خلّت عمليات ضرب المصفوفات الضخمة تتنفذ بالتوازي، فاختصرت وقت التدريب من شهور لأيام وساعات.",
          "ثالثاً — الخوارزميات (`Algorithms`): ابتكارات زي دالة `ReLU`، و `Dropout`، و `Batch Normalization`، وطرق تهيئة الأوزان الأفضل (`Better Initialization`) حلّت مشاكل عدم استقرار التدريب في الشبكات العميقة جداً.",
          "سر الكلمة `converging` (متقاربة/مجتمعة): إن ولا عامل واحد كان كفاية لوحده — اجتماع التلاتة معاً هو اللي فجّر ثورة التعلم العميق."
        ],
        whyOthersWrong: "• الاختيار (A): المنطق الرمزي والجداول الصغيرة والمعالجات التقليدية (`CPUs`) بتمثل الذكاء الاصطناعي الكلاسيكي القديم مش عوامل طفرة `DL`.\n• الاختيار (C): الخصائص المصممة يدوياً (`Manual features`) والنماذج الخطية والقواعد هي بالظبط الطرق التقليدية اللي التعلم العميق جه يتجاوز حدودها.\n• الاختيار (D): المتصفحات وقواعد البيانات ولغة `SQL` هي تقنيات ويب وتخزين عامة، ملهاش علاقة بمثلث نجاح تدريب الشبكات العميقة."
      }
    },
    {
      num: 9,
      questionEn: "Why did GPUs (originally designed for graphics rendering) turn out to be ideal for training neural networks?",
      options: {
        A: "They store internet datasets permanently on disk",
        B: "They are extraordinarily well suited to parallel matrix operations",
        C: "They eliminate the need for training data",
        D: "They automatically write Python and PyTorch code"
      },
      answer: "B",
      hintAr: {
        questionExplain: "السؤال بيسأل: ليه كروت الشاشة (`GPUs`) — اللي اتصممت أصلاً عشان عرض وتصيير الرسوميات والألعاب (`graphics rendering`) — طلعت مثالية بشكل مذهل لتدريب الشبكات العصبية؟",
        conceptClue: "فكّر إيه القاسم المشترك بين رسم لعبة فيديو ثلاثية الأبعاد وتدريب شبكة عصبية: في الجرافيكس الكارت بيحسب ألوان وإضاءة آلاف البكسلات في نفس اللحظة، وفي الشبكات العصبية التدريب عبارة عن ملايين عمليات ضرب وجمع مصفوفات مستقلة تقدر تتنفذ في نفس الوقت بالتوازي!",
        watchOut: "ما تتلخبطش بين دور المعالج الحسابي (`GPU`) وبين وحدة التخزين الدائمة (`Hard Disk`)، وطبعاً مفيش أي هاردوير بيغني الشبكة عن بيانات التدريب!"
      },
      whyEn: "Neural networks rely heavily on matrix multiplications, and GPUs perform many parallel matrix calculations simultaneously.",
      explanationAr: {
        questionExplain: "السؤال بيختبر فهمك للسبب الهندسي والرياضي اللي خلّى كروت الشاشة (`GPUs`) تلعب دور البطولة في عامل القدرة الحسابية (`Compute`) المذكور في `Slide 9`.",
        summary: "كروت الشاشة (`GPUs`) طلعت مثالية لتدريب الشبكات العصبية لأن بنيتها مصممة ببراعة لتنفيذ «عمليات المصفوفات المتوازية» (`parallel matrix operations`) — وده بالظبط جوهر حسابات الشبكات العصبية.",
        details: [
          "المعالج المركزي العادي (`CPU`) فيه عدد محدود من الأنوية القوية المصممة لتنفيذ مهام متسلسلة معقدة واحدة ورا التانية؛ أما كارت الشاشة (`GPU`) ففيه آلاف الأنوية الصغيرة المصممة تعمل نفس العملية الحسابية البسيطة على آلاف البيانات في نفس الثانية.",
          "في رسوميات الألعاب، العملية دي هي حساب قيم آلاف البكسلات بالتوازي؛ وفي الشبكات العصبية، كل طبقة في الـ `Forward Pass` والـ `Backward Pass` هي عمليات ضرب مصفوفات ضخمة (`Matrix Multiplications`) قابلة للتنفيذ المتوازي بالكامل.",
          "التوافق المدهش ده سرّع التدريب عشرات ومئات المرات مقارنة بالـ `CPUs`، وفتح الباب بعد كده لتصميم شرائح مخصصة بالكامل لعمليات المصفوفات زي `TPUs` (وحدات معالجة التنسورات)."
        ],
        whyOthersWrong: "• الاختيار (A): كروت الشاشة وحدات معالجة بذاكرة مؤقتة سريعة (`VRAM`)، مش أقراص تخزين دائمة لحفظ بيانات الإنترنت.\n• الاختيار (C): سرعة الهاردوير بتسرّع التدريب على البيانات لكنها مستحيل تغني عن وجود بيانات التدريب نفسها — بالعكس الشبكات العميقة لسه محتاجة بيانات ضخمة.\n• الاختيار (D): الـ `GPU` بينفذ العمليات الرياضية من الكود اللي المبرمج كتبه، مش بيكتب كود `Python` أو `PyTorch` تلقائياً."
      }
    },
    {
      num: 10,
      questionEn: "Which of the following is an example of the 'Algorithms' factor that made deep networks easier and more reliable to train?",
      options: {
        A: "ReLU activations, Dropout, Batch Normalization, and better initialization schemes",
        B: "Hard drives and cloud storage",
        C: "Larger monitors and keyboards",
        D: "Manual spreadsheets"
      },
      answer: "A",
      hintAr: {
        questionExplain: "السؤال بيدوّر على مثال بينتمي تحديداً لعامل «الخوارزميات» (`Algorithms factor`) اللي خلّى تدريب الشبكات العصبية العميقة أسهل وأكثر استقراراً وموثوقية.",
        conceptClue: "راجع العناصر التلاتة في `Slide 9`: البيانات (`Data`)، الحوسبة (`Compute`)، والخوارزميات (`Algorithms`). هنا المطلوب تقنيات رياضية وتصميمية جوه خوارزمية التدريب والشبكة نفسها — زي دوال التفعيل الحديثة، وتقنيات منع الحفظ الزائد، والتطبيع، وتهيئة الأوزان.",
        watchOut: "استبعد فوراً أي اختيار عبارة عن أجهزة هاردوير أو تخزين سحابي أو أدوات مكتبية عادية — السؤال بيسأل عن ابتكارات خوارزمية في تدريب الشبكات!"
      },
      whyEn: "ReLU, Dropout, Batch Normalization, and better weight initialization are the key algorithmic innovations highlighted in Lecture 1.",
      explanationAr: {
        questionExplain: "السؤال بيختبر حفظك وفهمك للأمثلة اللي اتذكرت في `Slide 9` تحت بند عامل الخوارزميات (`Algorithms`) كواحد من أسباب نجاح التعلم العميق الحديث.",
        summary: "أبرز الأمثلة على الابتكارات الخوارزمية اللي سهّلت تدريب الشبكات العميقة وجعلتها موثوقة هي: دالة التفعيل `ReLU`، وتقنية `Dropout`، والتطبيع الدفعي `Batch Normalization`، وطرق تهيئة الأوزان الأفضل (`better initialization schemes`).",
        details: [
          "دالة `ReLU` (`max(0, x)`): ساعدت في التغلب على مشكلة تلاشي التدرج (`Vanishing Gradients`) اللي كانت بتحصل مع دوال زي `Sigmoid` وخلّت التدريب أسرع بكتير.",
          "تقنية `Dropout`: بتقفل نسبة عشوائية من الخلايا أثناء كل خطوة تدريب، فبتمنع الشبكة من الاعتماد المفرط على مسارات معينة وتقلل الحفظ الزائد (`Overfitting`).",
          "التطبيع الدفعي (`Batch Normalization`): بيحافظ على توزيع مخرجات الطبقات متزناً ومستقراً أثناء التدريب، فبيسرّع التقارب ويسمح بمعدلات تعلم أعلى.",
          "طرق تهيئة الأوزان الأفضل (`Better Initialization`): بتمنع انفجار أو اختفاء الإشارات والتدرجات في بداية تدريب الشبكات ذات الطبقات الكتيرة."
        ],
        whyOthersWrong: "• الاختيار (B): الأقراص الصلبة والتخزين السحابي (`Hard drives and cloud storage`) دي بنية تخزين وهاردوير، مش خوارزميات تدريب للشبكات العصبية.\n• الاختيار (C): الشاشات الأكبر ولوحات المفاتيح (`monitors and keyboards`) أجهزة إدخال وإخراج عادية ملهاش أي علاقة بخوارزميات التعلم العميق.\n• الاختيار (D): جداول البيانات اليدوية (`Manual spreadsheets`) أدوات مكتبية تقليدية، وليست تقنيات خوارزمية لتدريب الشبكات العميقة."
      }
    },
    {
      num: 11,
      questionEn: "After 2012, which model families came to dominate computer vision and language respectively?",
      options: {
        A: "Linear regression for vision; decision trees for language",
        B: "CNNs for vision; RNNs and later Transformers for language",
        C: "Hopfield networks for vision; k-means for language",
        D: "Transformers for tabular tables only; CNNs for spreadsheets"
      },
      answer: "B",
      hintAr: {
        questionExplain: "السؤال بيسأل: من بعد سنة `2012`، أنهي عائلات من النماذج (`model families`) سيطرت على مجال الرؤية الحاسوبية (`computer vision`) ومجال معالجة اللغة (`language`) على الترتيب (`respectively`)؟",
        conceptClue: "اربط كل معمارية بطبيعة بياناتها: الصور عبارة عن شبكة ثنائية الأبعاد من البكسلات فسيطرت عليها الشبكات الالتفافية (اللي بدأت ثورتها بـ `AlexNet`)، أما النصوص فهي تسلسل من الكلمات فسيطرت عليها أولاً الشبكات المتكررة وبعدها معمارية الانتباه الحديثة اللي قادت ثورة النماذج اللغوية!",
        watchOut: "ركّز كويس في كلمة `respectively` (على الترتيب: الرؤية الأول وبعدين اللغة)، واستبعد الموديلات الكلاسيكية زي الانحدار الخطي وأشجار القرار و `k-means`!"
      },
      whyEn: "From 2012 onward, CNNs dominated computer vision, while RNNs and later Transformers dominated language.",
      explanationAr: {
        questionExplain: "السؤال بيختبر معرفتك بالتطور التاريخي للمعماريات بعد طفرة `2012` (`Slide 7`)، وإزاي كل مجال (الرؤية واللغة) استقر على عائلة معماريات مناسبة لطبيعة بياناته.",
        summary: "من بعد `2012`، سيطرت الشبكات العصبية الالتفافية (`CNNs`) على مجال الرؤية الحاسوبية (`Computer Vision`)، بينما سيطرت الشبكات المتكررة (`RNNs`) ولاحقاً الـ `Transformers` على مجال اللغة الطبيعية (`Language`).",
        details: [
          "في الرؤية الحاسوبية (`Computer Vision`): الشبكات الالتفافية (`CNNs` — زي `AlexNet`, `VGG`, `ResNet`) بتستخدم مرشحات مكانية (`Spatial Filters`) بتلقط الحواف والأشكال وتشارك الأوزان عبر الصورة كلها، فبقت المعيار الذهبي لتصنيف الصور وكشف الأجسام.",
          "في معالجة اللغة (`NLP`): النصوص متسلسلة والترتيب فيها بيغيّر المعنى، فعشان كده سيطرت الشبكات المتكررة (`RNNs` وتطويراتها `LSTM/GRU`) في البداية، ثم جاءت معمارية `Transformers` بآلية الانتباه الذاتي (`Self-Attention`) وسيطرت على اللغة والنماذج التوليدية الحديثة.",
          "لاحظ إن ترتيب موضوعات الكورس نفسه (`Weeks 8–11`) بيعكس التطور ده بالظبط: الأسابيع `8–9` للرؤية و `CNNs`، والأسابيع `10–11` للتسلسلات `RNN/LSTM/GRU` وثورة الـ `Transformer`."
        ],
        whyOthersWrong: "• الاختيار (A): الانحدار الخطي (`Linear regression`) وأشجار القرار (`decision trees`) هي نماذج تعلم آلة كلاسيكية قديمة، لم تسيطر على الرؤية الحاسوبية أو اللغة بعد `2012`.\n• الاختيار (C): شبكات `Hopfield` قديمة من الثمانينات للذاكرة الترابطية، و `k-means` خوارزمية عنقدة غير خاضعة للإشراف، ولا واحدة منهم سيطرت على الرؤية أو اللغة الحديثة.\n• الاختيار (D): ربط `Transformers` بالجداول فقط و `CNNs` بجداول الإكسيل (`spreadsheets`) وده غير صحيح تماماً؛ الجداول الصغيرة أصلاً بيتفوق فيها تعلم الآلة الكلاسيكي."
      }
    },
    {
      num: 12,
      questionEn: "Which of the following is NOT listed as a state-of-the-art Deep Learning application domain in Lecture 1?",
      options: {
        A: "Protein structure prediction and generative media",
        B: "Object detection, medical imaging, and self-driving perception",
        C: "Machine translation, summarization, and chatbots",
        D: "Replacing basic arithmetic calculators for 2-digit addition"
      },
      answer: "D",
      hintAr: {
        questionExplain: "سؤال بصيغة النفي (`NOT`): أنهي واحد من الاختيارات الأربعة لم يُذكر كمجال تطبيقي متقدم (`state-of-the-art application domain`) للتعلم العميق في المحاضرة الأولى؟",
        conceptClue: "راجع تطبيقات `Slides 10–11`: الرؤية الحاسوبية (كشف الأجسام، التصوير الطبي، السيارات ذاتية القيادة)، واللغة (الترجمة، التلخيص، الشات بوت)، والصوتيات، والألعاب، والعلوم (بنية البروتين)، والوسائط التوليدية. استبعد التلاتة الحقيقيين وهيفضل اختيار لمهمة حسابية بدائية جداً مش محتاجة شبكة عصبية أصلاً!",
        watchOut: "الفخ المعتاد في أسئلة `NOT` هو التسرع واختيار أول تطبيق حقيقي للتعلم العميق تشوفه قدامك! افتكر إننا بندور على الاستثناء «الغريب» اللي مش تطبيق لـ `DL`."
      },
      whyEn: "Deep learning shines on vision, NLP, speech, recommendation, games, protein folding, and generative media — not trivial exact arithmetic.",
      explanationAr: {
        questionExplain: "السؤال بيختبر معرفتك بمجالات تفوق التعلم العميق المذكورة في `Slides 10–11`، وقدرتك على التمييز بين المهام الصعبة اللي بتحتاج تعلّم من بيانات ضخمة وبين المهام الحتمية البسيطة اللي مش محتاجة ذكاء اصطناعي.",
        summary: "استبدال الآلات الحاسبة البسيطة لجمع رقمين من خانتين (`2-digit addition`) ليس من تطبيقات التعلم العميق؛ لأن الجمع الحسابي له قاعدة رياضية دقيقة `100%` وحتمية بينفذها المعالج في جزء من النانو ثانية بدون تدريب!",
        details: [
          "القاعدة الهندسية الذهبية: بنستخدم التعلم العميق لما نقدرش نكتب قاعدة برمجية صريحة ودقيقة للمشكلة (زي: إزاي تعرف إن الصورة فيها ورم طبي أو قطة، أو إزاي تترجم فقرة طبيعية).",
          "الجمع الحسابي لرقمين له خوارزمية دقيقة تماماً ومضمونة في الدوائر الرقمية (`ALU`)؛ تدريب شبكة عصبية عليه هيكون إهدار للوقت والطاقة وهيكون تقريبي وقابل للخطأ!",
          "أما التطبيقات الحقيقية اللي بيتفوق فيها التعلم العميق (`State of the Art`) فتشمل: الرؤية الحاسوبية، معالجة اللغات الطبيعية، الصوتيات، أنظمة التوصية، الألعاب، التنبؤ ببنية البروتين (`AlphaFold`)، والوسائط التوليدية."
        ],
        whyOthersWrong: "• الاختيار (A): التنبؤ ببنية البروتين والوسائط التوليدية (`Protein structure prediction and generative media`) مذكوران نصياً في `Slides 10–11` ضمن أحدث تطبيقات `DL` في العلوم والمحتوى التوليدي.\n• الاختيار (B): كشف الأجسام والتصوير الطبي وإدراك السيارات ذاتية القيادة (`Object detection, medical imaging, self-driving perception`) كلها تطبيقات رئيسية للرؤية الحاسوبية بالتعلم العميق.\n• الاختيار (C): الترجمة الآلية والتلخيص والمساعدات الحوارية (`Machine translation, summarization, chatbots`) كلها تطبيقات رائدة لمعالجة اللغات الطبيعية (`NLP`) بالتعلم العميق."
      }
    },
    {
      num: 13,
      questionEn: "According to the Decision Checklist in Lecture 1, when does Deep Learning tend to outperform classical ML?",
      options: {
        A: "When data is small, structured/tabular, and linear",
        B: "When data is abundant, unstructured (images, audio, text, raw signals), and the relationship is highly non-linear",
        C: "Always, regardless of dataset size or structure",
        D: "Only when interpretability is the single highest priority on 50 rows of data"
      },
      answer: "B",
      hintAr: {
        questionExplain: "السؤال بيسأل: بناءً على «قائمة فحص القرار» (`Decision Checklist`) في المحاضرة الأولى، إمتى التعلم العميق (`Deep Learning`) بيميل إنه يتفوّق (`outperform`) على تعلم الآلة الكلاسيكي (`Classical ML`)؟",
        conceptClue: "افتكر المعايير التلاتة في جدول `Slide 12`: (1) حجم البيانات (هل ضخمة وفيرة ولا صغيرة؟)، (2) هيكل البيانات (هل غير منظمة زي الصور والصوت والنص ولا جداول صغيرة؟)، (3) طبيعة العلاقة بين المدخل والمخرج (هل خطية بسيطة ولا غير خطية معقدة جداً؟). جمّع التلات شروط بتوع `DL` سوا!",
        watchOut: "احذر من الكلمات المطلقة زي `Always` (دائماً)! المحاضرة الأولى أكّدت بجملة صريحة إن التعلم العميق ليس الأداة الأفضل في كل الحالات على الإطلاق."
      },
      whyEn: "DL excels with abundant, unstructured data and highly non-linear input-output relationships.",
      explanationAr: {
        questionExplain: "السؤال بيختبر إتقانك لجدول المقارنة في `Slide 12` (`When to Use Deep Learning — Decision Checklist`)، وهو من أشهر أسئلة الامتحانات عشان بيقيس النضج الهندسي في اختيار الأداة الصح.",
        summary: "التعلم العميق بيتفوق على تعلم الآلة الكلاسيكي لما تتجمع ثلاث خصائص: بيانات وفيرة وضخمة (`Abundant`)، وغير منظمة (`Unstructured` زي الصور والصوت والنصوص والإشارات الخام)، والعلاقة بين المدخل والمخرج غير خطية بدرجة عالية (`Highly non-linear`).",
        details: [
          "حجم البيانات (`Data Volume`): الشبكات العميقة فيها ملايين الأوزان، فمحتاجة بيانات ضخمة عشان تتعلم وتعمّم كويس بدل ما تحفظ البيانات (`Overfitting`).",
          "بنية البيانات (`Data Structure`): في الصور والصوت والنصوص مفيش أعمدة جاهزة نظيفة؛ ميزة `DL` الكبرى إنه بيبني التمثيلات والخصائص من البيانات الخام أوتوماتيكياً.",
          "تعقيد العلاقة (`Non-linearity`): الطبقات العميقة مع دوال التفعيل غير الخطية بتقدر تمثّل علاقات معقدة جداً مستحيل نموذج خطي بسيط يقرب منها.",
          "قاعدة الحفظ للامتحان: `Abundant + Unstructured + Highly non-linear → Deep Learning`؛ والعكس `Small + Tabular + Simple/Interpretable → Classical ML`."
        ],
        whyOthersWrong: "• الاختيار (A): لما البيانات تكون صغيرة ومنظمة في جداول وعلاقتها خطية، طرق تعلم الآلة الكلاسيكي (زي `Linear Models` و `GBDT`) هي اللي بتكسب وتكون أسرع وأسهل تفسيراً.\n• الاختيار (C): ادّعاء إن التعلم العميق الأفضل «دائماً» بغض النظر عن الحجم أو البنية خطأ صريح يناقض التحذير المباشر في `Slide 12`.\n• الاختيار (D): مع `50` صف فقط وأولوية قصوى للتفسير (`interpretability`)، الشبكات العميقة هي أسوأ اختيار ممكن لأنها صندوق أسود وهتعمل `Overfitting` فوراً."
      }
    },
    {
      num: 14,
      questionEn: "A company has a small structured tabular dataset (e.g., 500 customer records in a spreadsheet) and needs fast training and easy interpretability. What does the lecture recommend?",
      options: {
        A: "Classical ML methods such as gradient-boosted trees or linear models",
        B: "Training a massive deep Transformer from scratch",
        C: "Converting the spreadsheet into video frames first",
        D: "Using unsupervised clustering without any target"
      },
      answer: "A",
      hintAr: {
        questionExplain: "السؤال بيقدّم سيناريو عملي: شركة عندها مجموعة بيانات صغيرة ومنظمة في جدول (`small structured tabular dataset` — مثلاً `500` سجل عميل في شيت إكسيل) ومحتاجة تدريب سريع (`fast training`) وتفسير سهل للنتائج (`easy interpretability`). إيه اللي المحاضرة بتنصح بيه؟",
        conceptClue: "طبّق قائمة الفحص (`Decision Checklist`) في `Slide 12` على الأربع معطيات في السيناريو: بيانات صغيرة (`500` صف) + منظمة في جدول (`tabular`) + سرعة تدريب + سهولة تفسير. كل علامة من دول بتشاور على مدرسة معينة في تعلم الآلة بتتفوق على الشبكات الضخمة في الجداول الصغيرة!",
        watchOut: "ما تقعش في فخ الانبهار بالأسماء اللامعة زي `massive deep Transformer`! نموذج عملاق على `500` صف بس هيعمل حفظ زائد (`Overfitting`) ويكون بطيء ومستحيل تفسّر قراراته."
      },
      whyEn: "For small, structured/tabular datasets, classical ML methods often perform as well or better, train faster, and are easier to interpret.",
      explanationAr: {
        questionExplain: "السؤال عبارة عن تطبيق عملي مباشر لقائمة اتخاذ القرار (`Decision Checklist - Slide 12`) على حالة واقعية: `500` سجل عميل في جدول، مع متطلبين صريحين هما سرعة التدريب وسهولة تفسير النموذج.",
        summary: "في الحالة دي، المحاضرة بتنصح بطرق تعلم الآلة الكلاسيكية (`Classical ML`) مثل أشجار التعزيز التدريجي (`Gradient-Boosted Trees - GBDT`) أو النماذج الخطية (`Linear Models`)؛ لأنها على الجداول الصغيرة بتحقق أداء مساوي أو أفضل، وبتدرب أسرع، وأسهل في التفسير.",
        details: [
          "حجم `500` صف صغير جداً على شبكة عصبية عميقة: أي شبكة ضخمة فيها آلاف أو ملايين الأوزان هتحفظ الـ `500` عميل دول عن ظهر قلب وتفشل على أي عميل جديد (`Severe Overfitting`).",
          "على البيانات الجدولية المنظمة (`Tabular Data`)، الخصائص (`Columns`) واضحة ومعرّفة مسبقاً (زي العمر، الدخل، عدد المشتريات)، فمش محتاجين طبقات عميقة لاستخراج الخصائص من بكسلات خام.",
          "النماذج الخطية وأشجار القرار/التعزيز (`XGBoost`, `LightGBM`, `Linear/Logistic Regression`) بتدرب في ثوانٍ على `CPU` عادي وبتديك تفسيراً واضحاً لأهمية كل عمود في القرار، وده مطلوب بشدة في قرارات البيزنس والبنوك."
        ],
        whyOthersWrong: "• الاختيار (B): تدريب `Transformer` ضخم من الصفر على `500` صف هيبقى بطيء جداً ومكلف وهيعمل `Overfitting` كارثي وصعب التفسير.\n• الاختيار (C): تحويل شيت إكسيل لفريمات فيديو (`video frames`) فكرة عبثية بتدمّر البنية المنظمة الجاهزة وتصعّب المسألة بدون أي مبرر علمي.\n• الاختيار (D): استخدام العنقدة غير الخاضعة للإشراف (`unsupervised clustering`) بدون هدف بيتجاهل إن عندنا مهمة تنبؤية محددة، ومش هو الحل الموصى به في قائمة القرار للبيانات الجدولية."
      }
    },
    {
      num: 15,
      questionEn: "What did Yann LeCun's LeNet (1989–1998) demonstrate?",
      options: {
        A: "Convolutional neural networks for handwritten digit recognition",
        B: "Protein folding with Transformers",
        C: "The limitations of single-layer perceptrons",
        D: "A replacement for Python programming"
      },
      answer: "A",
      hintAr: {
        questionExplain: "السؤال بيسأل عن إنجاز تاريخي شهير في المحاضرة الأولى: إيه اللي أثبتته وقدّمته شبكة `LeNet` اللي طوّرها العالم `Yann LeCun` في الفترة بين `1989` و `1998`؟",
        conceptClue: "افتكر `Yann LeCun` كواحد من آباء الشبكات العصبية الالتفافية (`CNNs`): شبكة `LeNet` كانت أول تطبيق عملي ناجح للـ `CNNs` في التسعينات لقراءة أرقام الشيكات البنكية والرموز البريدية المكتوبة بخط اليد!",
        watchOut: "خلّي بالك من الحقبة الزمنية (`1989–1998`)! ما تخلطش بين إنجاز `LeNet` في الرؤية الحاسوبية وبين انتقاد `Minsky & Papert` سنة `1969` أو تطبيقات الـ `Transformers` في العشرينات."
      },
      whyEn: "LeCun's LeNet applied convolutional neural networks (CNNs) successfully to handwritten digit recognition.",
      explanationAr: {
        questionExplain: "السؤال بيختبر معرفتك بإنجاز شبكة `LeNet` (`1989–1998`) للعالم `Yann LeCun` ضمن التسلسل الزمني لتاريخ التعلم العميق في `Slides 6–8`.",
        summary: "أثبتت شبكة `LeNet` بنجاح قدرة الشبكات العصبية الالتفافية (`Convolutional Neural Networks - CNNs`) على التعرف على الأرقام المكتوبة بخط اليد (`handwritten digit recognition`).",
        details: [
          "صمّم `Yann LeCun` وفريقه شبكة `LeNet` (وأشهر نسخها `LeNet-5` سنة `1998`) باستخدام طبقات التفاف (`Convolution`) وتجميع (`Pooling`) مدربة بالـ `Backpropagation`، واستُخدمت فعلياً في البنوك والبريد لقراءة الشيكات والأكواد البريدية.",
          "`LeNet` وضعت القالب المعماري الأساسي لكل شبكات الرؤية الحديثة اللي جت بعدها، بما فيها `AlexNet` سنة `2012` اللي كبّرت الفكرة ودربتها على `GPUs` وبيانات `ImageNet` الضخمة.",
          "رغم النجاح العملي لـ `LeNet` على الأرقام، إلا إن القيود الحسابية وقلة البيانات في التسعينات أدت لدخول المجال في شتاء الذكاء الاصطناعي الثاني قبل نهضة `2006` و `2012`."
        ],
        whyOthersWrong: "• الاختيار (B): التنبؤ بطيّ البروتين (`Protein folding`) باستخدام معماريات شبيهة بالـ `Transformers` (مثل `AlphaFold`) إنجاز حديث في العقد الحالي (`2020s`) وليس ما قدّمته `LeNet` في التسعينات.\n• الاختيار (C): إثبات حدود البيرسبترون أحادي الطبقة كان إنجاز/نقد `Minsky & Papert` في عام `1969` وليس `LeCun`.\n• الاختيار (D): `LeNet` معمارية شبكة عصبية وليست لغة برمجة ولا بديلاً عن لغة `Python`."
      }
    },
    {
      num: 16,
      questionEn: "Which set of programming tools is used throughout this Deep Learning course?",
      options: {
        A: "Assembly, Fortran, and Excel",
        B: "Python, NumPy, PyTorch, and Google Colab",
        C: "PHP, MySQL, and WordPress",
        D: "HTML, CSS, and Photoshop"
      },
      answer: "B",
      hintAr: {
        questionExplain: "السؤال بيسأل عن مجموعة الأدوات البرمجية (`programming tools`) المعتمدة والمستخدمة على مدار كورس التعلم العميق ده (`12 weeks`).",
        conceptClue: "افتكر الأربع أدوات الأساسية في `Slide 3`: لغة البرمجة الأولى في الذكاء الاصطناعي، ومكتبة المصفوفات والحسابات الرقمية، ومكتبة التعلم العميق الاحترافية المقررة في الأسبوع `6`، وبيئة التشغيل السحابية اللي بتدينا `GPU` مجاني في المتصفح!",
        watchOut: "استبعد فوراً أي مجموعة فيها أدوات تطوير مواقع (`PHP`, `HTML`, `WordPress`) أو برامج تصميم (`Photoshop`) أو لغات منخفضة المستوى قديمة (`Assembly`, `Fortran`)."
      },
      whyEn: "Slide 3 specifies Python, NumPy, PyTorch, and Google Colab as the core course tools.",
      explanationAr: {
        questionExplain: "السؤال بيختبر معرفتك بالبنية الأداتية (`Course Tools`) المعلنة في مقدمة المحاضرة الأولى (`Slide 3`) واللي هيشتغل بيها الطالب طول الـ `12` أسبوع.",
        summary: "مجموعة الأدوات البرمجية المستخدمة في الكورس هي: `Python`، و `NumPy`، و `PyTorch`، و `Google Colab` — ودي بالظبط حزمة العمل القياسية في أبحاث وصناعة التعلم العميق.",
        details: [
          "`Python`: اللغة الأساسية لعلم البيانات والذكاء الاصطناعي لبساطتها وتكاملها مع مكتبات الحساب العلمي.",
          "`NumPy`: مكتبة العمليات المتجهة والمصفوفات السريعة، وبتُستخدم في الأسابيع الأولى لبناء الشبكات العصبية من المبادئ الأولى وفهم الرياضيات عملياً.",
          "`PyTorch`: إطار العمل الاحترافي للتعلم العميق (يُخصص له الأسبوع `6` بالكامل وما بعده) اللي بيوفر `Autograd` وتسريع الـ `GPU` وبناء المعماريات الحديثة.",
          "`Google Colab`: بيئة دفاتر تفاعلية سحابية بتشغّل كود بايثون على كروت شاشة `GPUs` من غير حاجة لجهاز غالي أو إعدادات معقدة."
        ],
        whyOthersWrong: "• الاختيار (A): `Assembly` و `Fortran` لغات منخفضة/قديمة و `Excel` برنامج جداول مكتبي، ومش هما أدوات بناء الشبكات العصبية في الكورس.\n• الاختيار (C): `PHP` و `MySQL` و `WordPress` هي أدوات تطوير مواقع ويب وإدارة محتوى، ملهاش علاقة بالتعلم العميق.\n• الاختيار (D): `HTML` و `CSS` و `Photoshop` هي أدوات تصميم واجهات ويب وجرافيكس، مش أدوات تدريب شبكات عصبية."
      }
    },
    {
      num: 17,
      questionEn: "What is the philosophy of this Deep Learning course as stated in Lecture 1?",
      options: {
        A: "Memorize equations first without any examples or code",
        B: "Build intuition before formalism, balancing theory and hands-on implementation",
        C: "Skip all mathematics and only use pre-built apps",
        D: "Focus exclusively on hardware manufacturing"
      },
      answer: "B",
      hintAr: {
        questionExplain: "السؤال بيسأل: إيه هي «فلسفة التدريس» (`course philosophy`) ومنهجية عرض الأفكار في كورس التعلم العميق ده كما وردت في المحاضرة الأولى؟",
        conceptClue: "افتكر المبدأ اللي الدكتور بدأ بيه الكورس في `Slide 2`: كل فكرة بتبدأ الأول بمثال ملموس أو رسمة عشان نبني «الحدس والفهم» (`intuition`) قبل الصياغة الرياضية الرسمية (`formalism`)، مع الموازنة بين الفهم النظري والتنفيذ العملي بالكود.",
        watchOut: "استبعد الطرفين المتطرفين: لا الكورس بيعتمد على حفظ المعادلات الصماء بدون أمثلة، ولا بيلغي الرياضيات تماماً ويكتفي بتطبيقات جاهزة!"
      },
      whyEn: "Every idea is first motivated with a concrete example or diagram, then expressed precisely — deep learning is learned by building, not only reading equations.",
      explanationAr: {
        questionExplain: "السؤال بيختبر فهمك لمنهجية وفلسفة التعلم المعلنة في مقدمة المحاضرة الأولى (`Slide 2`)، واللي بتوضح إزاي المفروض تذاكر وتفهم المادة.",
        summary: "فلسفة الكورس هي «بناء الحدس والفهم قبل الصياغة الرياضية الرسمية» (`Build intuition before formalism`)، مع تحقيق توازن بين النظرية والتطبيق العملي بالكود.",
        details: [
          "كل مفهوم جديد بيتقدّم الأول بمثال واقعي ملموس أو رسمة توضيحية عشان تفهم ليه الفكرة بتشتغل وإيه معناها، وبعدها مباشرة بنصيغها بمعادلات رياضية دقيقة.",
          "الكورس بيؤكد إن التعلم العميق بيُكتسب بالبناء الفعلي (`learned by building`) مش بس بقراءة المعادلات، عشان كده فيه تطبيق عملي بـ `NumPy` ثم `PyTorch`.",
          "في نفس الوقت، الرياضيات (أسابيع `1–3`) مش بتتتجاهل، لكنها بتتقدم كأداة لفهم إزاي خوارزميات التعلم بتشتغل مش كمعادلات للحفظ الأعمى."
        ],
        whyOthersWrong: "• الاختيار (A): حفظ المعادلات أولاً بدون أمثلة ولا كود يتعارض تماماً مع مبدأ «الحدس قبل الرسمية» ومع الجانب العملي للمادة.\n• الاختيار (C): تخطي كل الرياضيات والاكتفاء بتطبيقات جاهزة يتعارض مع تخصيص الأسابيع `1–3` للأساسيات والرياضيات والأسابيع `4–5` للبناء من الصفر.\n• الاختيار (D): التركيز حصرياً على تصنيع الهاردوير ده تخصص هندسة إلكترونيات وتصميم شرائح، وليس موضوع كورس التعلم العميق."
      }
    },
    {
      num: 18,
      questionEn: "Which of the following is one of the AI career pathways discussed at the end of Lecture 1?",
      options: {
        A: "MLOps / ML Infrastructure Engineer",
        B: "Civil Bridge Architect",
        C: "Manual Typesetter",
        D: "Radio Frequency Hardware Welder"
      },
      answer: "A",
      hintAr: {
        questionExplain: "السؤال بيسأل: أنهي وظيفة من الوظائف الأربعة دول هي واحدة من «المسارات الوظيفية في الذكاء الاصطناعي» (`AI career pathways`) اللي اتناقشت في آخر المحاضرة الأولى (`Slide 15`)؟",
        conceptClue: "افتكر الخمس مسارات الوظيفية في مجال الذكاء الاصطناعي المذكورة في `Slide 15`: مهندس تعلم آلة (`ML Engineer`)، عالم أبحاث/تطبيقي (`Applied/Research Scientist`)، عالم بيانات (`Data Scientist`)، أدوار إدارة منتجات الذكاء الاصطناعي (`AI Product Roles`)، والمهندس المسؤول عن تشغيل ونشر ومراقبة النماذج في الإنتاج!",
        watchOut: "ما تتخدعش بالمسميات الهندسية أو التقنية اللي في باقي الاختيارات — شوف مين فيهم مرتبط فعلاً بتشغيل وبنية أنظمة تعلم الآلة (`ML`)!"
      },
      whyEn: "Slide 15 lists ML Engineer, Applied/Research Scientist, Data Scientist, MLOps / ML Infrastructure Engineer, and AI Product Roles.",
      explanationAr: {
        questionExplain: "السؤال بيختبر إلمامك بالمسارات المهنية في سوق عمل الذكاء الاصطناعي (`AI Career Pathways`) اللي اتعرضت في ختام المحاضرة الأولى (`Slide 15`).",
        summary: "وظيفة مهندس تشغيل وبنية تعلم الآلة (`MLOps / ML Infrastructure Engineer`) هي أحد المسارات الوظيفية الخمسة الأساسية في الذكاء الاصطناعي اللي اتشرحت في نهاية المحاضرة الأولى.",
        details: [
          "مهندس `MLOps / ML Infrastructure` مسؤول عن تحويل النموذج من مجرد كود في دفتر `Colab` لنظام إنتاج حقيقي مستقر: أتمتة خطوط التدريب (`Pipelines`)، نشر النماذج على السيرفرات، إدارتها مع الضغط العالي، ومراقبة تدهور أدائها مع الوقت.",
          "الخمس مسارات اللي اتذكرت في `Slide 15` هي: `Machine Learning Engineer`، و `Applied / Research Scientist`، و `Data Scientist`، و `MLOps / ML Infrastructure Engineer`، و `AI Product Roles`.",
          "كل مسار بيحتاج مزيج مختلف من المهارات: بعضها بيميل أكتر للرياضيات والبحث، وبعضها لهندسة البرمجيات والبنية التحتية، وبعضها لفهم المنتج والمستخدمين."
        ],
        whyOthersWrong: "• الاختيار (B): مهندس تصميم الكباري المدنية (`Civil Bridge Architect`) مسار في الهندسة المدنية والإنشائية، ملوش علاقة بمسارات الذكاء الاصطناعي.\n• الاختيار (C): صفّاف الحروف اليدوي (`Manual Typesetter`) مهنة طباعة تقليدية قديمة جداً بعيدة تماماً عن وظائف الذكاء الاصطناعي.\n• الاختيار (D): فني لحام أجهزة الترددات اللاسلكية (`Radio Frequency Hardware Welder`) مهنة تصنيع وصيانة هاردوير إلكتروني، مش من مسارات الـ `AI`."
      }
    }
  ]
});
