window.registerSheet('ailab', {
  titleEn: "Sheet AI Lab — Model Answers",
  titleAr: "حل الشيت الأول بالكامل (إجابات مبسّطة ومباشرة)",
  subtitleAr: "AI Lab (Soft Computing) · Sheet 1 · إجابات سهلة ومباشرة للحفظ والمراجعة",
  questions: [
    {
      id: "sh1-q1",
      num: 1,
      shortLabelAr: "مقارنة Hard و Soft",
      titleEn: "Compare Hard Computing and Soft Computing by addressing the following points:",
      titleAr: "قارن بين الحوسبة الصلبة والحوسبة المرنة من حيث التعريف والخصائص والأمثلة",
      slideRef: "Sheet AI Lab · Pages 1–2",
      blocks: [
        {
          type: "definition",
          titleEn: "A) Hard Computing",
          textEn: "Hard Computing is a traditional computing approach that uses precise mathematical models, exact algorithms, and clearly defined inputs to produce accurate results."
        },
        {
          type: "definition",
          titleEn: "A) Soft Computing",
          textEn: "Soft Computing is a computing approach that uses approximate solutions and techniques such as fuzzy logic, neural networks, and genetic algorithms to solve complex problems even when information is uncertain or incomplete."
        },
        {
          type: "table",
          titleEn: "B) Main characteristics of each approach:",
          headers: ["Hard Computing", "Soft Computing"],
          rows: [
            ["Guarantees precise results", "May not provide precise results"],
            ["Uses a mathematical model", "Does not require a mathematical model"],
            ["Requires certainty (unambiguous control)", "Can deal with uncertainty"],
            ["Uses clearly defined algorithms", "Uses adaptive algorithms"],
            ["Suitable for well-defined problems requiring exact solutions", "Suitable for complex problems with approximate solutions"]
          ]
        },
        {
          type: "list",
          titleEn: "C) Examples of Problems Solved by Each Approach — Hard Computing",
          items: [
            "Solving numerical problems",
            "Finding roots of polynomials",
            "Numerical integration",
            "Searching and sorting algorithms"
          ]
        },
        {
          type: "list",
          titleEn: "C) Examples of Problems Solved by Each Approach — Soft Computing",
          items: [
            "Medical diagnosis",
            "Person identification",
            "Computer vision"
          ]
        }
      ],
      detailExplainAr: {
        summary: "السؤال الأول بيطلب مقارنة سهلة ومباشرة بين `Hard Computing` (الحوسبة التقليدية الدقيقة) و `Soft Computing` (الحوسبة المرنة التقريبية) في تلات نقط: التعريف (`A`)، والخصائص (`B`)، والأمثلة (`C`).",
        points: [
          "في التعريف (`A`): الـ `Hard Computing` أسلوب تقليدي بيعتمد على نماذج رياضية دقيقة (`precise mathematical models`) وخوارزميات محددة ومدخلات واضحة عشان يطلع نتائج دقيقة. أما الـ `Soft Computing` فبيعتمد على حلول تقريبية (`approximate solutions`) وتقنيات زي `fuzzy logic` و `neural networks` و `genetic algorithms` عشان يحل مسائل معقدة حتى لو البيانات ناقصة أو غير مؤكدة.",
          "في الخصائص (`B`): الجدول فيه `5` فروقات سهلة جداً للحفظ وكل صف في `Hard Computing` عكس المقابل له في `Soft Computing`: (1) نتائج دقيقة مضمونة vs قد لا يعطي نتائج دقيقة، (2) يستخدم نموذجاً رياضياً vs لا يحتاج نموذجاً رياضياً، (3) يتطلب اليقين والتحكم غير الغامض vs يتعامل مع عدم اليقين، (4) خوارزميات محددة بوضوح vs خوارزميات متكيّفة، (5) مناسب للمسائل المحددة التي تتطلب حلولاً دقيقة vs مناسب للمسائل المعقدة بحلول تقريبية.",
          "في الأمثلة (`C`): أمثلة الـ `Hard Computing` هي `4` أمثلة حسابية وبرمجية واضحة (`Solving numerical problems`, `Finding roots of polynomials`, `Numerical integration`, `Searching and sorting algorithms`). وأمثلة الـ `Soft Computing` هي `3` أمثلة ذكية واقعية (`Medical diagnosis`, `Person identification`, `Computer vision`)."
        ],
        examTip: "احفظ الـ `5` سطور بتوع الجدول لأن كل سطر في `Hard Computing` هو بالظبط عكس السطر اللي قدامه في `Soft Computing`، وبكده تضمن درجة السؤال الأول كاملة بسهولة."
      }
    },
    {
      id: "sh1-q2",
      num: 2,
      shortLabelAr: "التعريفات السبعة",
      titleEn: "Define the following terms:",
      titleAr: "عرّف المصطلحات السبعة الأساسية باختصار ووضوح",
      slideRef: "Sheet AI Lab · Pages 2–3",
      blocks: [
        {
          type: "definition",
          titleEn: "Optimization problem",
          textEn: "An optimization problem is a problem that aims to find the best possible solution among a set of feasible solutions by minimizing or maximizing an objective function."
        },
        {
          type: "definition",
          titleEn: "Minimization problem",
          textEn: "A minimization problem is an optimization problem in which the objective is to find the minimum value of the objective function."
        },
        {
          type: "definition",
          titleEn: "Maximization problem",
          textEn: "A maximization problem is an optimization problem in which the objective is to find the maximum value of the objective function."
        },
        {
          type: "definition",
          titleEn: "Search space",
          textEn: "The search space is the set of all feasible solutions of a problem. Each point in the search space represents one feasible solution."
        },
        {
          type: "definition",
          titleEn: "Feasible solution",
          textEn: "A feasible solution is a solution that satisfies all the constraints and conditions of a problem."
        },
        {
          type: "definition",
          titleEn: "Objective function",
          textEn: "An objective function is a mathematical function that measures the quality of a solution and is used to determine the best solution by minimizing or maximizing its value."
        },
        {
          type: "definition",
          titleEn: "Elitism",
          textEn: "Elitism is a technique used in Genetic Algorithms in which at least one of the best solutions from the current population is copied without change to the next generation."
        }
      ],
      detailExplainAr: {
        summary: "السؤال التاني فيه `7` تعريفات قصيرة ومباشرة جداً وسهلة الحفظ بالترتيب، وكل تعريف جملة واحدة أو جملتين بس بدون تعقيد.",
        points: [
          "`Optimization problem`: مسألة هدفها إيجاد أحسن حل ممكن وسط مجموعة الحلول الممكنة (`feasible solutions`) عن طريق تصغير أو تعظيم دالة الهدف (`minimizing or maximizing an objective function`).",
          "`Minimization problem` و `Maximization problem`: نفس الجملة بالظبط مع تغيير كلمة واحدة! في `Minimization` الهدف إيجاد أصغر قيمة (`minimum value`) لدالة الهدف، وفي `Maximization` الهدف إيجاد أكبر قيمة (`maximum value`) لدالة الهدف.",
          "`Search space` و `Feasible solution`: فضاء البحث (`Search space`) هو مجموعة كل الحلول الممكنة، وكل نقطة فيه تمثل حلاً ممكناً واحداً. والحل الممكن (`Feasible solution`) هو الحل اللي بيحقق كل قيود وشروط المسألة (`satisfies all the constraints and conditions`).",
          "`Objective function`: دالة رياضية بتقيس جودة الحل وبتحدد أحسن حل عبر تصغير أو تعظيم قيمتها. و `Elitism`: تقنية في الخوارزمية الجينية بننسخ فيها على الأقل أحسن حل واحد من الجيل الحالي للجيل الجديد بدون أي تغيير (`copied without change`) عشان ما نخسروش."
        ],
        examTip: "اربط التعريفات ببعضها عشان تحفظها في دقيقة: `Minimization` عكس `Maximization`، و `Search space` مبني على `Feasible solution`، و `Elitism` مفتاحها جملة `copied without change to the next generation`."
      }
    },
    {
      id: "sh1-q3",
      num: 3,
      shortLabelAr: "الخوارزمية الجينية + Flowchart",
      titleEn: "In detail, write about Genetic Algorithm in terms of the following:",
      titleAr: "اكتب عن الخوارزمية الجينية من حيث التعريف ومصدر الإلهام والعمليات الأساسية والـ Flowchart",
      slideRef: "Sheet AI Lab · Page 4 + Flowchart",
      blocks: [
        {
          type: "definition",
          titleEn: "Its definition",
          textEn: "Genetic Algorithm is an optimization technique that belongs to evolutionary computing. It is used to find suitable or optimal solutions to complex problems by evolving a population of candidate solutions through selection, crossover, and mutation."
        },
        {
          type: "definition",
          titleEn: "From what it was inspired",
          textEn: "Genetic algorithms are inspired by Charles Darwin's theory of natural evolution and the concept of survival of the fittest."
        },
        {
          type: "list",
          titleEn: "Its building operators (simple step-by-step summary)",
          ordered: true,
          items: [
            { leadEn: "Initialization:", textEn: "generate a random population." },
            { leadEn: "Fitness Evaluation:", textEn: "evaluate each solution using the fitness function." },
            { leadEn: "Selection:", textEn: "select the best solutions (parents) according to their fitness." },
            { leadEn: "Crossover:", textEn: "combine parents to produce new offspring (children)." },
            { leadEn: "Mutation:", textEn: "make a small random change in the offspring to keep diversity." },
            { leadEn: "Termination:", textEn: "repeat until the stopping condition is satisfied." }
          ]
        },
        {
          type: "diagram",
          titleEn: "GA Flowchart",
          svg: `<svg viewBox="0 0 460 445" width="430" height="416" xmlns="http://www.w3.org/2000/svg" font-family="Inter, sans-serif">
            <!-- Step 1: Initialize Population -->
            <rect x="110" y="10" width="180" height="36" rx="4" fill="#f1f5f9" stroke="#334155" stroke-width="1.8"/>
            <text x="200" y="33" fill="#0f172a" font-size="13" font-weight="700" text-anchor="middle">Initialize Population</text>
            <line x1="200" y1="46" x2="200" y2="68" stroke="currentColor" stroke-width="2"/>
            <polygon points="195,64 205,64 200,72" fill="currentColor"/>

            <!-- Step 2: Evaluation -->
            <rect x="110" y="72" width="180" height="36" rx="4" fill="#ccfbf1" stroke="#0d9488" stroke-width="1.8"/>
            <text x="200" y="95" fill="#134e4a" font-size="13" font-weight="700" text-anchor="middle">Evaluation</text>
            <line x1="200" y1="108" x2="200" y2="128" stroke="currentColor" stroke-width="2"/>
            <polygon points="195,124 205,124 200,132" fill="currentColor"/>

            <!-- Step 3: Selection -->
            <rect x="110" y="132" width="180" height="36" rx="4" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.8"/>
            <text x="200" y="155" fill="#0c4a6e" font-size="13" font-weight="700" text-anchor="middle">Selection</text>
            <line x1="200" y1="168" x2="200" y2="188" stroke="currentColor" stroke-width="2"/>
            <polygon points="195,184 205,184 200,192" fill="currentColor"/>

            <!-- Step 4: Crossover -->
            <rect x="110" y="192" width="180" height="36" rx="4" fill="#fef3c7" stroke="#d97706" stroke-width="1.8"/>
            <text x="200" y="215" fill="#78350f" font-size="13" font-weight="700" text-anchor="middle">Crossover</text>
            <line x1="200" y1="228" x2="200" y2="248" stroke="currentColor" stroke-width="2"/>
            <polygon points="195,244 205,244 200,252" fill="currentColor"/>

            <!-- Step 5: Mutation -->
            <rect x="110" y="252" width="180" height="36" rx="4" fill="#fce7f3" stroke="#db2777" stroke-width="1.8"/>
            <text x="200" y="275" fill="#831843" font-size="13" font-weight="700" text-anchor="middle">Mutation</text>
            <line x1="200" y1="288" x2="200" y2="306" stroke="currentColor" stroke-width="2"/>
            <polygon points="195,302 205,302 200,310" fill="currentColor"/>

            <!-- Step 6: Termination Criterion? Diamond -->
            <polygon points="200,310 296,348 200,386 104,348" fill="#ede9fe" stroke="#7c3aed" stroke-width="1.8"/>
            <text x="200" y="344" fill="#3b0764" font-size="12" font-weight="700" text-anchor="middle">Termination</text>
            <text x="200" y="360" fill="#3b0764" font-size="12" font-weight="700" text-anchor="middle">Criterion ?</text>

            <!-- No Loop Back to Evaluation -->
            <polyline points="296,348 362,348 362,90 294,90" fill="none" stroke="#dc2626" stroke-width="2.2"/>
            <polygon points="298,85 298,95 290,90" fill="#dc2626"/>
            <text x="328" y="340" fill="#dc2626" font-size="12.5" font-weight="700" text-anchor="middle">No</text>

            <!-- Yes Branch to Solution Set -->
            <line x1="200" y1="386" x2="200" y2="404" stroke="#16a34a" stroke-width="2.2"/>
            <polygon points="195,400 205,400 200,408" fill="#16a34a"/>
            <text x="218" y="399" fill="#16a34a" font-size="12.5" font-weight="700" text-anchor="start">Yes</text>

            <!-- Final Output: Solution Set -->
            <rect x="110" y="408" width="180" height="32" rx="16" fill="#dcfce7" stroke="#16a34a" stroke-width="1.8"/>
            <text x="200" y="429" fill="#14532d" font-size="13" font-weight="700" text-anchor="middle">Solution Set</text>
          </svg>`
        }
      ],
      detailExplainAr: {
        summary: "السؤال التالت مبسّط ومباشر: تعريف قصير في جملتين، ومصدر الإلهام في سطر واحد، والعمليات الأساسية كل عملية في سطر بسيط وسهل الحفظ، وتحتها رسمة الـ `GA Flowchart`.",
        points: [
          "التعريف: الـ `Genetic Algorithm` تقنية تحسين (`optimization technique`) تابعة لـ `evolutionary computing`، بتستخدم لإيجاد حلول مناسبة أو مثلى للمسائل المعقدة عن طريق تطوير مجتمع من الحلول المرشحة عبر الاختيار والتزاوج والطفرة (`selection, crossover, and mutation`).",
          "مصدر الإلهام: مستوحاة من نظرية تشارلز داروين في التطور الطبيعي (`Charles Darwin's theory of natural evolution`) ومفهوم البقاء للأصلح (`survival of the fittest`).",
          "العمليات الأساسية (`Building operators`): ست خطوات بسيطة وسهلة الحفظ بالترتيب: `Initialization` (توليد مجتمع عشوائي)، `Fitness Evaluation` (تقييم كل حل)، `Selection` (اختيار أفضل الآباء)، `Crossover` (دمج الآباء لإنتاج أبناء جدد)، `Mutation` (تغيير عشوائي بسيط للحفاظ على التنوع)، و `Termination` (التكرار حتى يتحقق شرط التوقف).",
          "في رسمة الـ `Flowchart`: احفظ الترتيب بالخطوات الخمسة فوق بعض، ولو شرط التوقف `No` السهم بيرجع لـ `Evaluation`، ولو `Yes` بيطلع على `Solution Set`."
        ],
        examTip: "خلي بالك في رسمة الـ `Flowchart` إن سهم الـ `No` يرجع على `Evaluation` مش على `Initialize Population`، وكل خطوة من الـ `operators` سطر واحد سهل تكتبه بسرعة في الامتحان."
      }
    },
    {
      id: "sh1-q4",
      num: 4,
      shortLabelAr: "مسألة 2A+3B+2C+D=60",
      titleEn: "Apply Genetic Algorithm to 2A + 3B + 2C + D = 60 (First Generation)",
      titleAr: "حل المسألة الرابعة بخطوات بسيطة ومباشرة للحصول على الجيل الأول",
      slideRef: "Sheet 1 · Q4 (Step-by-Step)",
      blocks: [
        {
          type: "callout",
          kind: "note",
          titleEn: "Given",
          textEn: "Equation: 2A + 3B + 2C + D = 60  (Target = 60)\nPopulation size = 6  |  Number of mating parents = 3\nInitial population: C1 = [3, −1, 5, 2], C2 = [0, 7, 4, −1], C3 = [6, 2, 1, 5], C4 = [−1, 3, 7, 0], C5 = [4, 6, −1, 2], C6 = [1, 5, 3, 7]."
        },
        {
          type: "formula",
          titleEn: "Simple Formulas",
          formula: "y' = 2A + 3B + 2C + D\nerror = |60 − y'|\nFitness F = 1 / error   (Higher F = Better)",
          latex: "y' = 2A + 3B + 2C + D,\\quad \\text{error} = |60 - y'|,\\quad F = \\frac{1}{\\text{error}}"
        },
        {
          type: "table",
          titleEn: "Step 1 — Evaluate Initial Population (Gen 0) & Select Top 3 Parents",
          headers: ["#", "A", "B", "C", "D", "y' = 2A+3B+2C+D", "error = |60−y'|", "F = 1/error", "Selected?"],
          rows: [
            ["C1", "3", "−1", "5", "2", "15", "45", "0.0222", "No"],
            ["C2", "0", "7", "4", "−1", "28", "32", "0.0313", "Yes (P1)"],
            ["C3", "6", "2", "1", "5", "25", "35", "0.0286", "No"],
            ["C4", "−1", "3", "7", "0", "21", "39", "0.0256", "No"],
            ["C5", "4", "6", "−1", "2", "26", "34", "0.0294", "Yes (P2)"],
            ["C6", "1", "5", "3", "7", "30", "30", "0.0333", "Yes (P3)"]
          ],
          captionAr: "ملاحظة الترتيب: تم ترقيم الآباء الثلاثة المختارين (`P1 = C2, P2 = C5, P3 = C6`) بنفس ترتيب صفوفهم في الجدول، على نفس نهج الشرح البصري في المحاضرة الثالثة."
        },
        {
          type: "example",
          titleEn: "Steps 2 & 3 — Crossover (2 + 2 Split), Mutation (C ÷ 2) & Gen 1 Evaluation",
          badgeAr: "خطوات الحل المباشر",
          given: [
            "Selected parents kept in table row order (following Lecture 3's visual convention): P1 = C2, P2 = C5, P3 = C6"
          ],
          steps: [
            {
              titleEn: "Pair 1: P1 [0, 7 | 4, −1]  ×  P2 [4, 6 | −1, 2]",
              math: "Offspring 1 = [0, 7, −1, 2]   →   Mutation (C ÷ 2): New 1 = [0, 7, −0.5, 2]\ny' = 2(0) + 3(7) + 2(−0.5) + 2 = 22   |   error = |60 − 22| = 38   |   F ≈ 0.0263"
            },
            {
              titleEn: "Pair 2: P2 [4, 6 | −1, 2]  ×  P3 [1, 5 | 3, 7]",
              math: "Offspring 2 = [4, 6, 3, 7]    →   Mutation (C ÷ 2): New 2 = [4, 6, 1.5, 7]\ny' = 2(4) + 3(6) + 2(1.5) + 7 = 36   |   error = |60 − 36| = 24   |   F ≈ 0.0417"
            },
            {
              titleEn: "Pair 3: P3 [1, 5 | 3, 7]   ×  P1 [0, 7 | 4, −1]",
              math: "Offspring 3 = [1, 5, 4, −1]   →   Mutation (C ÷ 2): New 3 = [1, 5, 2, −1]\ny' = 2(1) + 3(5) + 2(2) + (−1) = 20  |   error = |60 − 20| = 40   |   F = 0.0250"
            }
          ],
          finalAnswer: "Generation 1 = 3 Best Old Parents (C2, C5, C6) + 3 New Mutants"
        },
        {
          type: "table",
          titleEn: "Step 4 — First Generation (Generation 1)",
          headers: ["#", "A", "B", "C", "D", "y'", "error", "F = 1/error"],
          rows: [
            ["Old 1 (C2)", "0", "7", "4", "−1", "28", "32", "0.0313"],
            ["Old 2 (C5)", "4", "6", "−1", "2", "26", "34", "0.0294"],
            ["Old 3 (C6)", "1", "5", "3", "7", "30", "30", "0.0333"],
            ["New 1", "0", "7", "−0.5", "2", "22", "38", "0.0263"],
            ["New 2 ★", "4", "6", "1.5", "7", "36", "24", "0.0417"],
            ["New 3", "1", "5", "2", "−1", "20", "40", "0.0250"]
          ]
        }
      ],
      detailExplainAr: {
        summary: "المسألة الرابعة خطواتها ثابتة وبسيطة جداً: بتحسب `y'` لكل صف، بعدين تختار أعلى `3` صفوف في الصلاحية `F`، تعمل تزاوج بالنص (`2 + 2`)، وتعمل طفرة بسيطة (قسمة `C` على `2`)، وتجمع الـ `3` القدام + الـ `3` الجداد في جدول الجيل الأول.",
        points: [
          "الخطوة 1: عوّض بكل صف في `2A + 3B + 2C + D` وهات الفرق عن `60` واقسم `1` على الفرق. أعلى `3` قيم صلاحية `F` (أقرب `3` قيم للهدف `60`) هي `C2` (`y'=28`, `F=0.0313`) و `C5` (`y'=26`, `F=0.0294`) و `C6` (`y'=30`, `F=0.0333`)، ورتّبناهم بنفس ترتيب صفوف الجدول (`P1 = C2, P2 = C5, P3 = C6`) زي المحاضرة التالتة.",
          "الخطوة 2 (`Crossover`): خد أول رقمين من الأب الأول + آخر رقمين من الأب التاني: `P1 × P2` يديك `[0, 7, −1, 2]`، و `P2 × P3` يديك `[4, 6, 3, 7]`، و `P3 × P1` يديك `[1, 5, 4, −1]`.",
          "الخطوة 3 (`Mutation`): زي طريقة المحاضرة التالتة، اقسم الجين قبل الأخير (`C`) على `2` في كل ابن جديد: `−1` تبقى `−0.5`، و `3` تبقى `1.5`، و `4` تبقى `2`.",
          "الخطوة 4 (الجيل الأول): حط الـ `3` آباء القدام (`C2, C5, C6`) مع الـ `3` أبناء الجداد في جدول واحد واحسبلهم `y'` و `F`. هتلاقي الابن التاني `New 2` جاب أحسن نتيجة جديدة (`y'=36`, `F≈0.0417`)."
        ],
        examTip: "في الامتحان احفظ الـ `4` خطوات بالترتيب: تقييم واختيار أفضل `3` ← تزاوج `2 + 2` ← طفرة بقسمة الجين `C` على `2` ← جدول الجيل الأول (الـ `3` القدام + الـ `3` الجداد)."
      }
    }
  ]
});
