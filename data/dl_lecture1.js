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
      hintAr: "الرمز `⊃` معناه «أوسع ويحتوي على». رتّب المجالات الأربعة من المظلة الأكبر والأعم لحد التخصص الأدق والأضيق جوه كل مجال.",
      whyEn: "Each inner ring is a strict subset of the one containing it: DL ⊂ ANN ⊂ ML ⊂ AI.",
      explanationAr: {
        summary: "الترتيب الصحيح من الأوسع للأضيق هو: AI ⊃ ML ⊃ ANN ⊃ DL (يعني التعلم العميق جزء من الشبكات العصبية، اللي هي جزء من تعلم الآلة، اللي هو جزء من الذكاء الاصطناعي).",
        details: [
          "AI هو المظلة الأكبر (أي تقنية تخلي الآلة تتصرف بذكاء).",
          "ML جزء من AI (التعلم من البيانات بدون برمجة صريحة لكل حالة).",
          "ANN جزء من ML (نماذج مستوحاة من المخ البشري).",
          "DL جزء من ANN (شبكات عصبية عميقة متعددة الطبقات)."
        ],
        whyOthersWrong: "باقي الاختيارات بتعكس العلاقة أو بتخلط مين جوه مين."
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
      hintAr: "السؤال بيدوّر على التعريف الأوسع والأدق للذكاء الاصطناعي (`AI`) في المحاضرة الأولى — استبعد أي اختيار بيحصَره في الشبكات العميقة فقط أو في نوع واحد من البيانات أو في مكتبة برمجية.",
      whyEn: "AI is the broadest field: enabling machines to think, learn, and act like humans to solve complex problems.",
      explanationAr: {
        summary: "الذكاء الاصطناعي (AI) هو قدرة الآلات على التفكير والتعلم والتصرف مثل البشر لحل المشكلات وأداء المهام.",
        details: [
          "الذكاء الاصطناعي بيشمل طرق تقليدية (زي القواعد والبحث والمنطق) بالإضافة لتعلم الآلة والتعلم العميق."
        ],
        whyOthersWrong: "A يصف التعلم العميق فقط، و C يصف مكتبات مثل PyTorch، و D يضيق المجال بشكل غير صحيح."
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
      hintAr: "فكّر إيه اللي يفرّق التعلم العميق (`DL`) عن باقي تعلم الآلة: هل بيعتمد على قواعد يدوية ولا بيستخدم طبقات عميقة عشان يتعلم تمثيلات وخصائص متدرجة تلقائياً من البيانات الضخمة؟",
      whyEn: "Deep learning uses many-layered neural networks to automatically build a hierarchy of representations from large structured and unstructured datasets.",
      explanationAr: {
        summary: "التعلم العميق بيستخدم شبكات عصبية عميقة متعددة الطبقات عشان يتعلم تسلسل هرمي للتمثيلات (Hierarchy of representations) تلقائياً من كميات ضخمة من البيانات المنظمة وغير المنظمة.",
        details: [
          "بدل ما المهندس يصمم الخصائص بإيده، الطبقات العميقة بتستخلص الخصائص تلقائياً من البيانات الخام."
        ],
        whyOthersWrong: "DL بيتفوق أصلاً على البيانات غير المنظمة (A غلط)، ومبيعتمدش على قواعد يدوية (C غلط)، وبيعتمد بقوة على GPUs وضرب المصفوفات (D غلط)."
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
      hintAr: "سؤال تاريخي عن سنة `1943` (بداية الموجة الأولى): مين العالِمين اللي قدموا أول نموذج رياضي للخلية العصبية قبل ظهور الـ `Perceptron` في الخمسينات؟",
      whyEn: "1943 marks McCulloch & Pitts' formal mathematical neuron model.",
      explanationAr: {
        summary: "في عام 1943، قدّم عالما الأعصاب والرياضيات McCulloch & Pitts أول نموذج رياضي للخلية العصبية.",
        details: [
          "احفظ التواريخ الأهم في تاريخ المادة: 1943 McCulloch & Pitts ← 1958 Rosenblatt (Perceptron) ← 1969 Minsky & Papert ← 1986 Backpropagation ← 2012 AlexNet."
        ],
        whyOthersWrong: "Rosenblatt عمل Perceptron سنة 1958، Minsky & Papert انتقدوه سنة 1969، و Rumelhart/Hinton/Williams نشروا Backpropagation سنة 1986."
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
      hintAr: "في سنة `1969` نُشر كتاب ونقد شهير أثبت إن الـ `Perceptron` أحادي الطبقة مش بيقدر يحل مسائل غير خطية بسيطة زي بوابة `XOR`، وده أدى لأول «شتاء للذكاء الاصطناعي». دوّر على الحدث ده.",
      whyEn: "Minsky & Papert (1969) exposed limitations of the single-layer perceptron, causing funding and interest to collapse into the first AI winter.",
      explanationAr: {
        summary: "كتاب Minsky & Papert سنة 1969 اللي انتقد حدود البيرسبترون ذي الطبقة الواحدة (مثل عجزه عن حل XOR) أدى لفقدان الثقة والتمويل وبدء أول AI Winter.",
        details: [
          "الشتاء الأول استمر تقريباً من أواخر الستينات لأواخر السبعينات."
        ],
        whyOthersWrong: "AlexNet (2012) أطلق النهضة الحديثة، والـ GPUs من عوامل النجاح، و LeNet (1989–1998) كانت إنجاز في الرؤية الحاسوبية."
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
      hintAr: "في سنة `1986` (الموجة التانية)، ظهرت خوارزمية خلتنا أخيراً نقدر ندرب شبكات عصبية متعددة الطبقات عن طريق إرجاع الخطأ للخلف وتحديث الأوزان. افتكر اسمها.",
      whyEn: "In 1986, Rumelhart, Hinton & Williams popularized backpropagation, enabling effective training of multilayer neural networks.",
      explanationAr: {
        summary: "في عام 1986، نشر Rumelhart و Hinton و Williams خوارزمية الانتشار العكسي (Backpropagation)، وده سمح بتدريب الشبكات متعددة الطبقات وأطلق الموجة التانية.",
        details: [
          "Backpropagation حلت مشكلة تدريب الطبقات المخفية اللي كانت سبب الانتقاد في 1969."
        ],
        whyOthersWrong: "AlexNet كان سنة 2012، و Rosenblatt كان سنة 1958، والـ TPUs ظهرت لاحقاً في العصر الحديث."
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
      hintAr: "السؤال عن نقطة التحول الشهيرة في سنة `2012` اللي أطلقت عصر التعلم العميق الحالي لما شبكة عصبية عميقة سحقت كل الطرق التقليدية في مسابقة تصنيف الصور.",
      whyEn: "AlexNet's dramatic 2012 ImageNet victory sparked the rapid modern resurgence across vision, speech, and language.",
      explanationAr: {
        summary: "فوز شبكة AlexNet بمسابقة ImageNet سنة 2012 بفارق ضخم هو اللحظة المتفق عليها كبداية عصر التعلم العميق الحديث!",
        details: [
          "ملاحظة للتمييز: سنة 2006 شبكات Hinton (DBN) أعادت إشعال الاهتمام (reignite interest)، لكن 2012 AlexNet هي بداية العصر الحديث الفعلي."
        ],
        whyOthersWrong: "2006 أعادت الاهتمام فقط، و 1943 و 1989 مراحل أقدم سبقت شتاء الذكاء الاصطناعي التاني."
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
      hintAr: "افتكر مثلث نجاح التعلم العميق في المحاضرة الأولى: تلات عوامل اجتمعوا سوا في نفس الوقت عشان يخلوه ينفجر — البيانات، والهاردوير، وتطوير طرق التدريب.",
      whyEn: "Massive internet-era Data, parallel Compute (GPUs/TPUs), and better Algorithms (ReLU, Dropout, BatchNorm, initialization) jointly drove deep learning's success.",
      explanationAr: {
        summary: "الثلاث عوامل اللي اجتمعت معاً ونجّحت التعلم العميق هي: Data (بيانات ضخمة)، Compute (قوة حسابية متوازية GPUs/TPUs)، و Algorithms (ابتكارات خوارزمية زي ReLU و Dropout و Batch Normalization).",
        details: [
          "بدون أي واحد من التلاتة، التعلم العميق مكنش هينجح بالشكل ده."
        ],
        whyOthersWrong: "باقي الاختيارات تمثل تقنيات تقليدية أو برمجيات لا علاقة لها بعوامل طفرة التعلم العميق الثلاثة."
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
      hintAr: "كروت الشاشة (`GPUs`) اتصممت أصلاً للرسوميات، لكن إيه العملية الرياضية الأساسية في تدريب الشبكات العصبية اللي بتخلي المعالجة المتوازية على آلاف الأنوية في الـ `GPU` مثالية ليها؟",
      whyEn: "Neural networks rely heavily on matrix multiplications, and GPUs perform many parallel matrix calculations simultaneously.",
      explanationAr: {
        summary: "كروت الشاشة (GPUs) اتصممت أصلاً لحساب آلاف البكسلات بالتوازي في الجرافيكس، وطلع إن تدريب الشبكات العصبية عبارة عن عمليات ضرب مصفوفات متوازية ضخمة — فبقت مثالية لها، وتبعتها شرائح TPUs المخصصة!",
        details: [
          "الحساب بالتوازي (Parallelism) قلّل وقت التدريب من شهور لأيام أو ساعات."
        ],
        whyOthersWrong: "GPUs ليست وحدات تخزين (A)، ولا تغني عن البيانات (C)، ولا تكتب كود (D)."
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
      hintAr: "السؤال عايز مثال بينتمي لعامل «الخوارزميات» (`Algorithms`) اللي سهّلت تدريب الشبكات العميقة (زي دوال التفعيل الحديثة أو خوارزميات التحسين أو التطبيع)، مش الهاردوير ولا حجم البيانات.",
      whyEn: "ReLU, Dropout, Batch Normalization, and better weight initialization are the key algorithmic innovations highlighted in Lecture 1.",
      explanationAr: {
        summary: "من أهم الابتكارات الخوارزمية اللي سهّلت تدريب الشبكات العميقة وجعلتها موثوقة: دالة ReLU، تقنية Dropout، التطبيع الدفعي Batch Normalization، وطرق تهيئة الأوزان الأفضل (Initialization).",
        details: [
          "كلها تقنيات في الخوارزمية نفسها ساعدت في التغلب على مشاكل التدريب في الطبقات الكتيرة."
        ],
        whyOthersWrong: "B و C و D كلها هاردوير أو أدوات مكتبية ليست خوارزميات تدريب."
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
      hintAr: "بعد `2012`، أنهي عائلة معمارية سيطرت على الرؤية الحاسوبية (الصور)، وأنهي عائلات سيطرت على معالجة اللغة الطبيعية (النصوص) على الترتيب؟",
      whyEn: "From 2012 onward, CNNs dominated computer vision, while RNNs and later Transformers dominated language.",
      explanationAr: {
        summary: "من بعد 2012، الشبكات الالتفافية (CNNs) سيطرت على الرؤية الحاسوبية (Vision)، بينما الشبكات المتكررة (RNNs) وبعدها الـ Transformers سيطرت على معالجة اللغة (Language).",
        details: [
          "الـ CNNs ممتازة في استخراج أنماط الصور، والـ RNNs/Transformers ممتازة في التتابعات والنصوص."
        ],
        whyOthersWrong: "باقي الاختيارات لا تطابق التطور التاريخي المذكور في Slide 7."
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
      hintAr: "السؤال بصيغة النفي (`NOT`): تلات اختيارات فيها تطبيقات حقيقية متقدمة للتعلم العميق اتذكرت في المحاضرة، واختيار واحد لمهمة حسابية بدائية مش محتاجة ذكاء اصطناعي أصلاً!",
      whyEn: "Deep learning shines on vision, NLP, speech, recommendation, games, protein folding, and generative media — not trivial exact arithmetic.",
      explanationAr: {
        summary: "مجالات تفوق التعلم العميق هي الرؤية الحاسوبية، اللغات الطبيعية، الصوتيات، أنظمة التوصية، الألعاب، التنبؤ ببنية البروتين، والوسائط التوليدية — أما العمليات الحسابية البسيطة فالكود التقليدي يحسبها بدقة 100% ومش محتاجة شبكة عميقة!",
        details: [
          "اختيارات A و B و C كلها مذكورة نصياً في Slides 10–11."
        ],
        whyOthersWrong: "A و B و C كلها تطبيقات حقيقية رائدة للتعلم العميق."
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
      hintAr: "ارجع لقائمة القرار (`Decision Checklist`) في المحاضرة الأولى: إمتى التعلم العميق بيتفوّق بوضوح على تعلم الآلة الكلاسيكي من حيث حجم البيانات ونوعها (منظمة في جداول ولا غير منظمة زي الصور والنصوص)؟",
      whyEn: "DL excels with abundant, unstructured data and highly non-linear input-output relationships.",
      explanationAr: {
        summary: "التعلم العميق بيتفوق على طرق تعلم الآلة التقليدية لما تتوفر 3 شروط: بيانات وفيرة/ضخمة (Abundant)، غير منظمة (Unstructured مثل الصور والصوت والنص)، والعلاقة بين المدخل والمخرج غير خطية بدرجة عالية (Highly non-linear).",
        details: [
          "احفظ الثلاثية دي: Abundant + Unstructured + Highly non-linear → Deep Learning."
        ],
        whyOthersWrong: "في البيانات الصغيرة والمنظمة والخطية (A و D) الطرق التقليدية بتكسب، والتعلم العميق ليس الأفضل دائماً (C غلط)."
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
      hintAr: "اقرأ معطيات الحالة كويس: بيانات «صغيرة» (`500` صف بس)، «منظمة في جدول»، ومحتاجين تدريب سريع وسهولة في التفسير. حسب الـ `Decision Checklist`، أنهي مدرسة أنسب هنا؟",
      whyEn: "For small, structured/tabular datasets, classical ML methods often perform as well or better, train faster, and are easier to interpret.",
      explanationAr: {
        summary: "للبيانات الصغيرة المنظمة في جداول (Small structured/tabular)، طرق تعلم الآلة التقليدية (زي Gradient-Boosted Trees والنماذج الخطية) غالباً بتدّي أداء مساوي أو أفضل، وبتدرب أسرع، وأسهل في التفسير!",
        details: [
          "ده جوهر قائمة الفحص (Decision Checklist) في Slide 12."
        ],
        whyOthersWrong: "شبكة عميقة ضخمة (B) هتعمل Overfitting وتبقى بطيئة وصعبة التفسير على 500 صف بس."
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
      hintAr: "سؤال عن إنجاز يان ليكون (`LeNet` بين `1989` و `1998`): ده كان أول تطبيق عملي ناجح للشبكات التلافيفية (`CNNs`) في التعرف على إيه في البنوك والبريد؟",
      whyEn: "LeCun's LeNet applied convolutional neural networks (CNNs) successfully to handwritten digit recognition.",
      explanationAr: {
        summary: "شبكة LeNet اللي طوّرها Yann LeCun بين 1989 و 1998 كانت تطبيقاً رائداً للشبكات الالتفافية (CNNs) في التعرف على الأرقام المكتوبة بخط اليد.",
        details: [
          "ورغم نجاحها، دخل المجال بعدها في شتاء الذكاء الاصطناعي التاني قبل نهضة 2006 و 2012."
        ],
        whyOthersWrong: "C يخص Minsky & Papert (1969)، و B و D ليست ما قدمته LeNet."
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
      hintAr: "افتكر الأدوات البرمجية الأساسية اللي الدكتور أعلن إنها هتُستخدم طول الكورس (لغة البرمجة ومكتبات الحساب والشبكات وبيئة التشغيل السحابية).",
      whyEn: "Slide 3 specifies Python, NumPy, PyTorch, and Google Colab as the core course tools.",
      explanationAr: {
        summary: "الأدوات الأساسية المستخدمة على مدار الكورس هي: Python و NumPy و PyTorch و Google Colab.",
        details: [
          "الأسبوع 6 تحديداً مخصص للأدوات الاحترافية باستخدام PyTorch."
        ],
        whyOthersWrong: "باقي الاختيارات ليست أدوات التعلم العميق المقررة في الكورس."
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
      hintAr: "السؤال عن فلسفة التدريس في الكورس ده: هل الاعتماد على حفظ المعادلات بس ولا تجاهل الرياضيات تماماً ولا بناء الفهم والحدس الأول ثم الصياغة الرياضية والتطبيق العملي؟",
      whyEn: "Every idea is first motivated with a concrete example or diagram, then expressed precisely — deep learning is learned by building, not only reading equations.",
      explanationAr: {
        summary: "فلسفة الكورس هي بناء الحدس والفهم قبل الصياغة الرياضية الرسمية (Build intuition before formalism)، مع توازن بين النظرية والتطبيق العملي لأن التعلم العميق يُكتسب بالبناء وليس بقراءة المعادلات فقط.",
        details: [
          "كل فكرة بتبدأ بمثال ملموس أو رسمة توضيحية وبعدها الصياغة الرياضية الدقيقة."
        ],
        whyOthersWrong: "A و C و D تتعارض مع التوازن بين الفهم والرياضيات والتنفيذ العملي."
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
      hintAr: "راجع المسارات الوظيفية في مجال الذكاء الاصطناعي في آخر سلايد من المحاضرة الأولى، واستبعد الوظائف الهندسية التقليدية اللي ملهاش علاقة بالـ `AI`.",
      whyEn: "Slide 15 lists ML Engineer, Applied/Research Scientist, Data Scientist, MLOps / ML Infrastructure Engineer, and AI Product Roles.",
      explanationAr: {
        summary: "مسارات العمل في الذكاء الاصطناعي المذكورة في المحاضرة تشمل: ML Engineer، و Applied/Research Scientist، و Data Scientist، و MLOps / ML Infrastructure Engineer، و AI Product Roles.",
        details: [
          "مهندس MLOps مسؤول عن نشر النماذج وتشغيلها ومراقبتها في بيئة الإنتاج."
        ],
        whyOthersWrong: "باقي الاختيارات مجالات بعيدة تماماً عن مسارات الذكاء الاصطناعي."
      }
    }
  ]
});
