window.AILAB_LECTURES.push({
  id: 3,
  number: 3,
  titleEn: "GA Optimization — Step-by-Step Example & Python Implementation",
  titleAr: "مثال تطبيقي خطوة بخطوة على الخوارزمية الجينية وكود البايثون",
  subtitleAr: "صياغة مسألة تدريب النموذج الخطي، التناظر البيولوجي، حساب الأجيال 0 و1 و2 خطوة بخطوة، وكود البايثون الكامل (GARI)",
  summarySections: [
    {
      id: "ail3-problem",
      titleEn: "1. Problem Formulation: Training a Machine Learning Model",
      slideRef: "Lecture 3 · Slides 26–31",
      blocks: [
        {
          type: "definition",
          titleEn: "Machine Learning Optimization Goal (Slide 27)",
          textEn: "Given a linear model y = w₁x₁ + w₂x₂ + w₃x₃ + w₄x₄ + w₅x₅ + w₆x₆, the goal is to find the set of 6 parameters (weights w₁ : w₆) that maps the given input sample to its target output y = 44.1."
        },
        {
          type: "table",
          titleEn: "Given Data Sample (Slide 27)",
          headers: ["x₁", "x₂", "x₃", "x₄", "x₅", "x₆", "Target y"],
          rows: [
            ["4", "-2", "7", "5", "11", "1", "44.1"]
          ]
        },
        {
          type: "formula",
          titleEn: "Predicted Output & Absolute Error (Slides 27–28)",
          formula: "y' = 4w₁ − 2w₂ + 7w₃ + 5w₄ + 11w₅ + w₆\nerror = |y − y'| = |44.1 − y'|",
          latex: "y' = 4w_1 - 2w_2 + 7w_3 + 5w_4 + 11w_5 + w_6, \\qquad \\text{error} = |y - y'| = |44.1 - y'|"
        },
        {
          type: "table",
          titleEn: "Manual Trial Solutions (Slides 28–30)",
          headers: ["Trial", "w₁", "w₂", "w₃", "w₄", "w₅", "w₆", "y'", "error = |44.1 − y'|"],
          rows: [
            ["Solution 1", "2.4", "0.7", "8", "-2", "5", "1.1", "110.3", "|44.1 − 110.3| = 66.2"],
            ["Solution 2", "-0.4", "2.7", "5", "-1", "7", "0.1", "100.1", "|44.1 − 100.1| = 56"],
            ["Solution 3", "-1", "2", "2", "-3", "2", "0.9", "13.9", "|44.1 − 13.9| = 30.2"]
          ]
        },
        {
          type: "callout",
          kind: "important",
          titleEn: "Why Manual Search Fails (Slide 31)",
          textEn: "Difficult to find the best solution manually. Use an optimization technique such as Genetic Algorithm (GA)."
        }
      ],
      detailExplainAr: {
        summary: "الفكرة الأساسية في بداية المحاضرة التالتة إننا عندنا مسألة تدريب نموذج تعلم آلي (`Machine Learning Model`) خطي بسيط عايزين نضبط أوزانه الستة (`w₁` لحد `w₆`) بحيث لما نضربهم في بيانات الدخل المعطاة يطلع الناتج قريب جداً من القيمة الحقيقية المطلوبة `y = 44.1`. وبتثبت السلايدز إن التخمين اليدوي صعب وبطيء جداً، فبنحتاج خوارزمية تحسين زي الخوارزمية الجينية (`GA`).",
        points: [
          "بيانات الدخل الثابتة (`Data`) في `Slide 27` هي `x = (4, −2, 7, 5, 11, 1)` والخرج الحقيقي المطلوب هو `y = 44.1`. لما نعوّض بقيم `x` جوا المعادلة الخطية بنحصل على معادلة التوقع `y' = 4w₁ − 2w₂ + 7w₃ + 5w₄ + 11w₅ + w₆`.",
          "لقياس جودة أي مجموعة أوزان مقترحة بنحسب الخطأ المطلق (`Absolute Error`): `error = |y − y'| = |44.1 − y'|`. خد بالك من القيمة المطلقة `|...|` لأننا بنهتم ببُعد الناتج عن `44.1` سواء كان أكبر منها (زي `110.3`) أو أصغر منها (زي `13.9`).",
          "في `Slides 28–30` جرّبنا `3` حلول عشوائية يدوياً: الحل الأول طلع `y' = 110.3` بخطأ `66.2`، والحل التاني طلع `y' = 100.1` بخطأ `56`، والحل التالت طلع `y' = 13.9` بخطأ `30.2` (الأفضل بينهم لكنه لسه بعيد جداً عن الصفر).",
          "لأن كل وزن ممكن ياخد عدد لا نهائي من القيم الحقيقية الموجبة والسالبة، مستحيل نجرب يدوياً لحد ما نوصل للحل الأمثل، وده بالظبط السبب اللي بيخلينا نلجأ لـ `Genetic Algorithm (GA)` كخوارزمية تحسين (`Optimization Technique`)."
        ],
        examTip: "في الامتحان اوعى تتلخبط بين `x₁..x₆` (دي بيانات دخل ثابتة ما بتتغيرش) وبين `w₁..w₆` (دي الأوزان/المتغيرات اللي الـ `GA` بتدور على أفضل قيم ليها)!"
      }
    },
    {
      id: "ail3-bio-genes",
      titleEn: "2. Biological-to-GA Mapping & What Are the Genes?",
      slideRef: "Lecture 3 · Slides 32–36",
      blocks: [
        {
          type: "list",
          titleEn: "Biological Foundation of GA (Slides 32–35)",
          items: [
            "Genetic Algorithm (GA) is based on the natural evolution of organisms.",
            "A brief biological background (Organism → Cells → Chromosomes → Genes) maps directly onto GA terminology (GA → Individuals/Solutions → Chromosome → Genes)."
          ]
        },
        {
          type: "diagram",
          titleEn: "Biological Hierarchy vs. Genetic Algorithm Hierarchy (Slide 35)",
          svg: `<svg viewBox="0 0 640 275" width="620" height="266" xmlns="http://www.w3.org/2000/svg" font-family="Inter, sans-serif">
            <!-- Left Column: Biology -->
            <text x="165" y="20" fill="currentColor" font-size="13" font-weight="700" text-anchor="middle">Natural Biology</text>
            <rect x="95" y="30" width="140" height="34" rx="6" fill="#fef3c7" stroke="#d97706" stroke-width="1.6"/>
            <text x="165" y="52" fill="#1e293b" font-size="13.5" font-weight="700" text-anchor="middle">Organism</text>
            <line x1="165" y1="64" x2="165" y2="85" stroke="#c2410c" stroke-width="2.5"/>
            <polygon points="159,82 171,82 165,91" fill="#c2410c"/>

            <rect x="95" y="92" width="140" height="34" rx="6" fill="#fef3c7" stroke="#d97706" stroke-width="1.6"/>
            <text x="165" y="114" fill="#1e293b" font-size="13.5" font-weight="700" text-anchor="middle">Cells</text>
            <line x1="165" y1="126" x2="165" y2="147" stroke="#c2410c" stroke-width="2.5"/>
            <polygon points="159,144 171,144 165,153" fill="#c2410c"/>

            <rect x="75" y="154" width="180" height="34" rx="6" fill="#fef3c7" stroke="#d97706" stroke-width="1.6"/>
            <text x="165" y="176" fill="#1e293b" font-size="13.5" font-weight="700" text-anchor="middle">Chromosomes</text>
            <line x1="165" y1="188" x2="165" y2="207" stroke="#c2410c" stroke-width="2.5"/>
            <polygon points="159,204 171,204 165,213" fill="#c2410c"/>

            <rect x="95" y="214" width="140" height="24" rx="5" fill="#fef3c7" stroke="#d97706" stroke-width="1.4"/>
            <text x="165" y="230" fill="#1e293b" font-size="12.5" font-weight="700" text-anchor="middle">Genes</text>

            <rect x="52" y="241" width="74" height="26" rx="4" fill="#bfdbfe" stroke="#2563eb" stroke-width="1.4"/>
            <text x="89" y="258" fill="#1e293b" font-size="11.5" font-weight="700" text-anchor="middle">Eye Color</text>
            <rect x="128" y="241" width="74" height="26" rx="4" fill="#bfdbfe" stroke="#2563eb" stroke-width="1.4"/>
            <text x="165" y="258" fill="#1e293b" font-size="11.5" font-weight="700" text-anchor="middle">Dimples</text>
            <rect x="204" y="241" width="74" height="26" rx="4" fill="#bfdbfe" stroke="#2563eb" stroke-width="1.4"/>
            <text x="241" y="258" fill="#1e293b" font-size="11.5" font-weight="700" text-anchor="middle">Freckles</text>

            <!-- Center Equivalence Arrows -->
            <text x="320" y="52" fill="#0d9488" font-size="16" font-weight="700" text-anchor="middle">↔</text>
            <text x="320" y="114" fill="#0d9488" font-size="16" font-weight="700" text-anchor="middle">↔</text>
            <text x="320" y="176" fill="#0d9488" font-size="16" font-weight="700" text-anchor="middle">↔</text>
            <text x="320" y="232" fill="#0d9488" font-size="16" font-weight="700" text-anchor="middle">↔</text>

            <!-- Right Column: Genetic Algorithm -->
            <text x="475" y="20" fill="currentColor" font-size="13" font-weight="700" text-anchor="middle">Genetic Algorithm (GA)</text>
            <rect x="405" y="30" width="140" height="34" rx="6" fill="#ccfbf1" stroke="#0d9488" stroke-width="1.6"/>
            <text x="475" y="52" fill="#134e4a" font-size="13.5" font-weight="700" text-anchor="middle">GA</text>
            <line x1="475" y1="64" x2="475" y2="85" stroke="#c2410c" stroke-width="2.5"/>
            <polygon points="469,82 481,82 475,91" fill="#c2410c"/>

            <rect x="372" y="92" width="206" height="34" rx="6" fill="#ccfbf1" stroke="#0d9488" stroke-width="1.6"/>
            <text x="475" y="114" fill="#134e4a" font-size="13.5" font-weight="700" text-anchor="middle">Individuals / Solutions</text>
            <line x1="475" y1="126" x2="475" y2="147" stroke="#c2410c" stroke-width="2.5"/>
            <polygon points="469,144 481,144 475,153" fill="#c2410c"/>

            <rect x="390" y="154" width="170" height="34" rx="6" fill="#ccfbf1" stroke="#0d9488" stroke-width="1.6"/>
            <text x="475" y="176" fill="#134e4a" font-size="13.5" font-weight="700" text-anchor="middle">Chromosome</text>
            <line x1="475" y1="188" x2="475" y2="207" stroke="#c2410c" stroke-width="2.5"/>
            <polygon points="469,204 481,204 475,213" fill="#c2410c"/>

            <rect x="405" y="214" width="140" height="24" rx="5" fill="#ccfbf1" stroke="#0d9488" stroke-width="1.4"/>
            <text x="475" y="230" fill="#134e4a" font-size="12.5" font-weight="700" text-anchor="middle">Genes</text>

            <rect x="366" y="241" width="218" height="26" rx="4" fill="#dcfce7" stroke="#16a34a" stroke-width="1.4"/>
            <text x="475" y="258" fill="#14532d" font-size="11.5" font-weight="700" text-anchor="middle">w₁ | w₂ | w₃ | w₄ | w₅ | w₆</text>
          </svg>`
        },
        {
          type: "definition",
          titleEn: "What Are the Genes? (Slide 36)",
          textEn: "A Gene is anything that is able to enhance the results when changed. By exploring the model y = w₁x₁ + w₂x₂ + w₃x₃ + w₄x₄ + w₅x₅ + w₆x₆, the 6 weights are able to enhance the results; thus each weight represents one gene in GA."
        },
        {
          type: "table",
          titleEn: "Chromosome Representation (Zero-Indexed Genes — Slide 36)",
          headers: ["Gene 0", "Gene 1", "Gene 2", "Gene 3", "Gene 4", "Gene 5"],
          rows: [
            ["w₁", "w₂", "w₃", "w₄", "w₅", "w₆"]
          ]
        }
      ],
      detailExplainAr: {
        summary: "الجزء ده بيربط بين التطور البيولوجي في الطبيعة وبين الخوارزمية الجينية (`GA`) بشكل مباشر وواضح، وبيجاوب على أهم سؤال قبل كتابة أي مسألة `GA`: إيه اللي هيمثل الجينات (`Genes`) وإيه اللي هيمثل الكروموسوم (`Chromosome`) في المسألة بتاعتنا؟",
        points: [
          "التناظر البيولوجي في `Slide 35` بيتكون من `4` مستويات متقابلة: الكائن الحي (`Organism`) يقابله نظام الـ `GA` ككل، والخلايا (`Cells`) تقابلها الأفراد أو الحلول (`Individuals/Solutions`)، والكروموسومات (`Chromosomes`) يقابلها الكروموسوم (`Chromosome`) اللي بيمثل حل واحد، وأخيراً الجينات (`Genes` زي لون العين `Eye Color` والغمازات `Dimples` والنمش `Freckles`) تقابلها الجينات في الـ `GA`.",
          "تعريف الجين في `Slide 36` مهم جداً للامتحان: الجين هو أي حاجة تقدر تحسّن النتائج لما نغيّر قيمتها (`anything that is able to enhance the results when changed`).",
          "في النموذج `y = w₁x₁ + ... + w₆x₆`، قيم `x₁..x₆` هي بيانات الدخل المعطاة فمش بنغيّرها؛ إنما الأوزان الستة `w₁..w₆` هي اللي بتتحكم في دقة الناتج، وبالتالي كل وزن بيمثل جين واحد داخل الكروموسوم.",
          "خد بالك من الترقيم اللي بادئ من الصفر (`0-indexed`) في `Slide 36`: الجين الأول هو `Gene 0 = w₁` والجين الخامس هو `Gene 4 = w₅` والجين السادس هو `Gene 5 = w₆` — وده هيكون مهم جداً لما نيجي نطبق الطفرة (`Mutation`) وكود البايثون بعد شوية!"
        ],
        examTip: "احفظ قاعدة الترقيم كويس: `Gene 4` (فهرس `4` في بايثون) هو الوزن الخامس `w₅` مش الرابع! دي لخبطة مشهورة جداً في أسئلة التعديل والـ `Mutation`."
      }
    },
    {
      id: "ail3-gen0",
      titleEn: "3. Generation 0: Initial Population, Fitness Function & Mating Pool",
      slideRef: "Lecture 3 · Slides 37–51",
      blocks: [
        {
          type: "list",
          titleEn: "Initial Population & Survival of the Fittest (Slides 37–39)",
          items: [
            { leadEn: "Population Size = 6:", textEn: "Generation 0 consists of 6 initial candidate solutions (6 rows)." },
            { leadEn: "Chromosome vs. Gene:", textEn: "Each row is a Chromosome (1 complete solution of 6 weights); each cell inside a row is a Gene (1 weight)." },
            { leadEn: "Selection Pipeline:", textEn: "Survival of the Fittest → Fitness Function → Fitness Value → The Higher the Value, the Better the Solution." }
          ]
        },
        {
          type: "formula",
          titleEn: "Fitness Function (Slide 40)",
          formula: "F(c) = 1 / error = 1 / |y − y'|\n(Smaller error → Larger F(c) → Better solution)",
          latex: "F(c) = \\frac{1}{\\text{error}} = \\frac{1}{|y - y'|}"
        },
        {
          type: "example",
          titleEn: "Worked Evaluation of Solution 1 (Slides 42–46)",
          badgeAr: "خطوات السلايد",
          given: [
            "Chromosome 1: [2.4, 0.7, 8, -2, 5, 1.1]",
            "Target y = 44.1, Input x = [4, -2, 7, 5, 11, 1]"
          ],
          steps: [
            { titleEn: "Step 1: Compute Predicted Output y'", math: "y' = 4(2.4) − 2(0.7) + 7(8) + 5(−2) + 11(5) + 1.1\n   = 9.6 − 1.4 + 56 − 10 + 55 + 1.1 = 110.3" },
            { titleEn: "Step 2: Compute Fitness Value F(c)", math: "F(c) = 1 / error = 1 / |44.1 − 110.3| = 1 / 66.2 ≈ 0.015" }
          ],
          finalAnswer: "Solution 1 → y' = 110.3,  F(c) ≈ 0.015"
        },
        {
          type: "table",
          titleEn: "Generation 0 — Complete Evaluation & Top-3 Mating Pool Selection (Slides 47–50)",
          headers: ["#", "w₁", "w₂", "w₃", "w₄", "w₅", "w₆", "y'", "|y − y'|", "F(c)", "Mating Pool?"],
          rows: [
            ["Sol 1", "2.4", "0.7", "8", "-2", "5", "1.1", "110.3", "66.2", "0.015", "No"],
            ["Sol 2", "-0.4", "2.7", "5", "-1", "7", "0.1", "100.1", "56.0", "0.018", "No"],
            ["Sol 3 ★", "-1", "2", "2", "-3", "2", "0.9", "13.9", "30.2", "0.033", "Yes (P1)"],
            ["Sol 4", "4", "7", "12", "6.1", "1.4", "-4", "127.9", "83.8", "0.012", "No"],
            ["Sol 5 ★", "3.1", "4", "0", "2.4", "4.8", "0", "69.2", "25.1", "0.0398 (0.04)", "Yes (P2)"],
            ["Sol 6 ★", "-2", "3", "-7", "6", "3", "3", "3", "41.1", "0.024", "Yes (P3)"]
          ]
        },
        {
          type: "callout",
          kind: "tip",
          titleEn: "Mating Pool & Parent Pairing (Slides 48–51)",
          textEn: "Select the best 3 individuals (Sol 3, Sol 5, Sol 6) as parents in the Mating Pool. They mate cyclically in 3 pairs: (P1 × P2), (P2 × P3), and (P3 × P1) to produce 3 new offspring."
        }
      ],
      detailExplainAr: {
        summary: "هنا بنبدأ أول جيل فعلي في الخوارزمية الجينية (`Generation 0`) بحجم مجتمع `Population Size = 6`، وبنتعلم إزاي نقيّم كل كروموسوم بدالة الصلاحية (`Fitness Function`) عشان نختار أفضل `3` آباء نحطهم في حوض التزاوج (`Mating Pool`).",
        points: [
          "المجتمع الابتدائي عبارة عن جدول من `6` صفوف و `6` أعمدة: كل صف كامل يمثل كروموسوم (`Chromosome`) يعني حل مرشح كامل، وكل خلية جوه الصف تمثل جين واحد (`Gene`) يعني وزن واحد من `w₁..w₆`.",
          "مبدأ البقاء للأصلح (`Survival of the Fittest`) بيحتاج دالة تقييم بحيث الرقم الأكبر معناه حل أفضل (`The Higher the Value, the Better the Solution`). وبما إننا عايزين نقلل الخطأ `error = |y − y'|`، بنقلب الكسر فتبقى دالة الصلاحية `F(c) = 1 / error = 1 / |44.1 − y'|` — كل ما الخطأ يصغر، المقلوب بتاعه يكبر!",
          "لما نحسب لكل الـ `6` صفوف: الصف 1 بيدي `110.3` (`F=0.015`)، الصف 2 بيدي `100.1` (`F=0.018`)، الصف 3 بيدي `13.9` (`F=0.033`)، الصف 4 بيدي `127.9` (`F=0.012`)، الصف 5 بيدي `69.2` (`F=0.0398` اللي بتتقرب في سلايد 49 لـ `0.04`)، والصف 6 بيدي `3` (`F=0.024`).",
          "أعلى `3` قيم صلاحية هم `0.04` (الصف 5) و `0.033` (الصف 3) و `0.024` (الصف 6)، فبنختارهم هما التلاتة في الـ `Mating Pool` مع الحفاظ على ترتيب صفوفهم الأصلي في الجدول (`P1 = Sol 3, P2 = Sol 5, P3 = Sol 6` كما في `Slide 50`)، وبنزاوجهم بشكل دائري: `P1 × P2`، ثم `P2 × P3`، ثم `P3 × P1`!"
        ],
        examTip: "خد بالك إن قيمة `F(c)` للحل الخامس مكتوبة في `Slide 47` كـ `0.0398` وتتقرب في `Slide 49` لـ `0.04` (لأن `1 / 25.1 = 0.03984`). الاتنين نفس الرقم بس بالتقريب لخانتين عشريتين!"
      }
    },
    {
      id: "ail3-gen1",
      titleEn: "4. Generation 1: Crossover, Mutation, Elitism & Evaluation",
      slideRef: "Lecture 3 · Slides 52–71",
      blocks: [
        {
          type: "list",
          titleEn: "Generation 1 Genetic Operators (Slides 52–63)",
          items: [
            { leadEn: "Single-Point Crossover (Midpoint):", textEn: "Split each parent chromosome into two halves (3 genes + 3 genes). Take genes 0–2 from the first parent and genes 3–5 from the second parent." },
            { leadEn: "Mutation Operator:", textEn: "Select the 5th gene (Gene 4, index 4) of each new offspring and divide its value by 2." }
          ]
        },
        {
          type: "example",
          titleEn: "Generation 1 — Crossover & Mutation for All 3 Parent Pairs (Slides 52–63)",
          badgeAr: "التزاوج والطفرة",
          steps: [
            {
              titleEn: "Pair 1: P1 [-1, 2, 2 | -3, 2, 0.9]  ×  P2 [3.1, 4, 0 | 2.4, 4.8, 0]  (Slides 52–59)",
              math: "Offspring 1 = [-1, 2, 2, 2.4, 4.8, 0]\nMutation (Gene 4 ÷ 2): 4.8 / 2 = 2.4\nMutant 1    = [-1, 2, 2, 2.4, 2.4, 0]"
            },
            {
              titleEn: "Pair 2: P2 [3.1, 4, 0 | 2.4, 4.8, 0]  ×  P3 [-2, 3, -7 | 6, 3, 3]  (Slides 60–61)",
              math: "Offspring 2 = [3.1, 4, 0, 6, 3, 3]\nMutation (Gene 4 ÷ 2): 3 / 2 = 1.5\nMutant 2    = [3.1, 4, 0, 6, 1.5, 3]"
            },
            {
              titleEn: "Pair 3: P3 [-2, 3, -7 | 6, 3, 3]  ×  P1 [-1, 2, 2 | -3, 2, 0.9]  (Slides 62–63)",
              math: "Offspring 3 = [-2, 3, -7, -3, 2, 0.9]\nMutation (Gene 4 ÷ 2): 2 / 2 = 1\nMutant 3    = [-2, 3, -7, -3, 1, 0.9]"
            }
          ],
          finalAnswer: "New Population (Gen 1) = 3 Old Best Parents + 3 New Mutants = 6 Individuals"
        },
        {
          type: "callout",
          kind: "warning",
          titleEn: "Why Reusing Old Individuals? (Slides 65–66 & 69)",
          textEn: "GA is a random-based optimization technique. There is no guarantee that the new individuals will be better than the previous individuals. Keeping the old individuals at least saves the results from getting worse. (For example, New Individual 3 gives y' = −66.1 and F(c) = 0.009, much worse than its parent F(c) = 0.024.)"
        },
        {
          type: "formula",
          titleEn: "GA Iteration Cycle (Slide 67)",
          formula: "Population  →  Fitness Value  →  Mating Pool  →  Crossover  →  Mutation",
          latex: "\\text{Population} \\longrightarrow \\text{Fitness Value} \\longrightarrow \\text{Mating Pool} \\longrightarrow \\text{Crossover} \\longrightarrow \\text{Mutation}"
        },
        {
          type: "table",
          titleEn: "Generation 1 — Complete Population Evaluation & Next Mating Pool (Slides 64–71)",
          headers: ["Type", "w₁", "w₂", "w₃", "w₄", "w₅", "w₆", "y'", "|y − y'|", "F(c)", "Gen 2 Pool?"],
          rows: [
            ["Old 1", "-1", "2", "2", "-3", "2", "0.9", "13.9", "30.2", "0.033", "No"],
            ["Old 2 ★", "3.1", "4", "0", "2.4", "4.8", "0", "69.2", "25.1", "0.04", "Yes (P1)"],
            ["Old 3", "-2", "3", "-7", "6", "3", "3", "3", "41.1", "0.024", "No"],
            ["New 1 ★", "-1", "2", "2", "2.4", "2.4", "0", "44.4", "0.3", "3.333", "Yes (P2)"],
            ["New 2 ★", "3.1", "4", "0", "6", "1.5", "3", "53.9", "9.8", "0.102", "Yes (P3)"],
            ["New 3", "-2", "3", "-7", "-3", "1", "0.9", "-66.1", "110.2", "0.009", "No (Worse!)"]
          ]
        }
      ],
      detailExplainAr: {
        summary: "في الجيل الأول (`Generation 1`) بنشوف القوة الحقيقية للخوارزمية الجينية: من خلال التزاوج (`Crossover`) والطفرة (`Mutation`) قفز أفضل حل من صلاحية `0.04` إلى `3.333` (بناتج `44.4` قريب جداً من `44.1`!)، وفي نفس الوقت بنشوف دليل عملي ليه لازم نحتفظ بالأفراد القدام (`Elitism`).",
        points: [
          "في الـ `Crossover` بنقسم كل أب من النص بالظبط (`3` جينات شمال + `3` جينات يمين): بناخد أول `3` جينات من الأب الأول مع آخر `3` جينات من الأب التاني. مثلاً الزوج الأول بيدي الابن `[-1, 2, 2, 2.4, 4.8, 0]`.",
          "في الـ `Mutation` بنمسك الجين الخامس (`Gene 4`، اللي هو قبل الأخير) في كل ابن جديد ونقسمه على `2`: فـ `4.8` بتبقى `2.4`، و `3` بتبقى `1.5`، و `2` بتبقى `1`.",
          "بنكوّن مجتمع الجيل الأول (`6` أفراد) عن طريق دمج أفضل `3` آباء قدام (`Old Individuals`) + الـ `3` أبناء الجداد بعد الطفرة (`New Individuals`). سؤال الامتحان المشهور في `Slide 66`: ليه بنحتفظ بالآباء القدام؟ لأن الـ `GA` خوارزمية عشوائية مفيش ضمان إن الأبناء الجداد هيكونوا أحسن، فالحفاظ على القدام بيضمن على الأقل إن النتائج ما تسوءش (`saves the results from getting worse`)!",
          "الدليل العملي في `Slide 69`: الابن الجديد التالت `[-2, 3, -7, -3, 1, 0.9]` طلع `y' = −66.1` بصلاحية `0.009` أسوأ بكتير من كل القدام، بينما الابن الجديد الأول `[-1, 2, 2, 2.4, 2.4, 0]` حقق طفرة هائلة: `y' = 4(-1) − 2(2) + 7(2) + 5(2.4) + 11(2.4) + 0 = 44.4` بخطأ `0.3` بس وصلاحية `1 / 0.3 = 3.333`! وبنختار أعلى `3` (`0.04`، `3.333`، `0.102`) للجيل التاني."
        ],
        examTip: "سؤال نظري مضمون في الامتحان: «Why do we reuse old individuals in GA?» — احفظ جملة `Slide 66`: لأنها `random-based optimization technique` ولا يوجد ضمان أن الأفراد الجدد أفضل، فالإبقاء على القدام يمنع تدهور النتائج!"
      }
    },
    {
      id: "ail3-gen2",
      titleEn: "5. Generation 2: Next Mating Pool, Crossover, Mutation & Convergence",
      slideRef: "Lecture 3 · Slides 72–83",
      blocks: [
        {
          type: "list",
          titleEn: "Generation 2 Mating Pool (Top 3 from Gen 1 — Slide 72)",
          items: [
            "P1 = [3.1, 4, 0, 2.4, 4.8, 0]  (y' = 69.2, F = 0.04)",
            "P2 = [-1, 2, 2, 2.4, 2.4, 0]   (y' = 44.4, F = 3.333)",
            "P3 = [3.1, 4, 0, 6, 1.5, 3]    (y' = 53.9, F = 0.102)"
          ]
        },
        {
          type: "example",
          titleEn: "Generation 2 — Crossover (3+3 Split) & Mutation (Gene 4 ÷ 2) (Slides 73–78)",
          badgeAr: "الجيل الثاني",
          steps: [
            {
              titleEn: "Pair 1: P1 [3.1, 4, 0 | 2.4, 4.8, 0]  ×  P2 [-1, 2, 2 | 2.4, 2.4, 0]  (Slides 73–74)",
              math: "Offspring 1 = [3.1, 4, 0, 2.4, 2.4, 0]\nMutation (2.4 / 2 = 1.2) → Mutant 1 = [3.1, 4, 0, 2.4, 1.2, 0]"
            },
            {
              titleEn: "Pair 2: P2 [-1, 2, 2 | 2.4, 2.4, 0]  ×  P3 [3.1, 4, 0 | 6, 1.5, 3]  (Slides 75–76)",
              math: "Offspring 2 = [-1, 2, 2, 6, 1.5, 3]\nMutation (1.5 / 2 = 0.75) → Mutant 2 = [-1, 2, 2, 6, 0.75, 3]"
            },
            {
              titleEn: "Pair 3: P3 [3.1, 4, 0 | 6, 1.5, 3]  ×  P1 [3.1, 4, 0 | 2.4, 4.8, 0]  (Slides 77–78)",
              math: "Offspring 3 = [3.1, 4, 0, 2.4, 4.8, 0]\nMutation (4.8 / 2 = 2.4) → Mutant 3 = [3.1, 4, 0, 2.4, 2.4, 0]"
            }
          ],
          finalAnswer: "New Population (Gen 2) = 3 Old Best Parents + 3 New Mutants → Evaluate & Continue."
        },
        {
          type: "table",
          titleEn: "Generation 2 — Complete Population Evaluation & Top-3 Selection (Slides 79–83)",
          headers: ["Type", "w₁", "w₂", "w₃", "w₄", "w₅", "w₆", "y'", "|y − y'|", "F(c)", "Gen 3 Pool?"],
          rows: [
            ["Old 1", "3.1", "4", "0", "2.4", "4.8", "0", "69.2", "25.1", "0.04", "No"],
            ["Old 2 ★", "-1", "2", "2", "2.4", "2.4", "0", "44.4", "0.3", "3.333", "Yes"],
            ["Old 3", "3.1", "4", "0", "6", "1.5", "3", "53.9", "9.8", "0.102", "No"],
            ["New 1", "3.1", "4", "0", "2.4", "1.2", "0", "29.6", "14.5", "0.069", "No"],
            ["New 2 ★", "-1", "2", "2", "6", "0.75", "3", "47.25", "3.15", "0.317 (0.318 in slide)", "Yes"],
            ["New 3 ★", "3.1", "4", "0", "2.4", "2.4", "0", "42.8", "1.3", "0.77", "Yes"]
          ]
        },
        {
          type: "callout",
          kind: "tip",
          titleEn: "Convergence Progress & Continue (Slide 83)",
          textEn: "All top 3 individuals in Generation 2 are now tightly clustered around target y = 44.1 (y' = 44.4, 42.8, and 47.25 with fitness 3.333, 0.77, and 0.317 — note Slide 81 rounds 1 / 3.15 = 0.31746… as 0.318). The cycle continues until a termination criterion is met."
        }
      ],
      detailExplainAr: {
        summary: "في الجيل التاني (`Generation 2`) بنكرر نفس دورة الـ `GA` بالظبط على أفضل `3` أفراد طلعوا من الجيل الأول، وبنلاحظ إن كل الأفراد المختارين بقوا متجمعين جداً حوالين الهدف `44.1` — يعني الخوارزمية فعلاً بتتقارب (`Converging`) ناحية الحل الأمثل!",
        points: [
          "الآباء التلاتة للجيل التاني هم `[3.1, 4, 0, 2.4, 4.8, 0]` و `[-1, 2, 2, 2.4, 2.4, 0]` و `[3.1, 4, 0, 6, 1.5, 3]`. بنعمل تزاوج من المنتصف (`3+3`) ثم طفرة بقسمة الجين الخامس (`Gene 4`) على `2`: فبتتحول `2.4 → 1.2` و `1.5 → 0.75` و `4.8 → 2.4`.",
          "حساب الأبناء الجداد في الجيل التاني:\n• الابن 1 `[3.1, 4, 0, 2.4, 1.2, 0]`: `y' = 12.4 − 8 + 0 + 12 + 13.2 + 0 = 29.6`، خطأ `14.5`، صلاحية `0.069`.\n• الابن 2 `[-1, 2, 2, 6, 0.75, 3]`: `y' = −4 − 4 + 14 + 30 + 8.25 + 3 = 47.25`، خطأ `3.15`، صلاحية `1 / 3.15 = 0.31746… ≈ 0.317` (لاحظ أن `Slide 81` قرّبتها كـ `0.318`).\n• الابن 3 `[3.1, 4, 0, 2.4, 2.4, 0]`: `y' = 12.4 − 8 + 0 + 12 + 26.4 + 0 = 42.8`، خطأ `1.3`، صلاحية `0.77`.",
          "لاحظ التطور الرهيب مقارنة بالجيل 0: في الجيل 0 كان أفضل `3` نواتج (`13.9`، `69.2`، `3`) بعيدة جداً بصلاحية أقل من `0.04`، بينما في الجيل التاني أفضل `3` نواتج هم `44.4` (`F=3.333`) و `42.8` (`F=0.77`) و `47.25` (`F≈0.317` وتظهر في السلايد `0.318`)!",
          "كلمة `Continue.` في `Slide 83` معناها إن الدورة دي بتفضل تتكرر جيل ورا جيل لحد ما يتحقق شرط التوقف (`Termination Criterion`) زي الوصول لعدد معين من الأجيال أو خطأ مقبول."
        ],
        examTip: "خلي بالك من ميزة مهمة في الزوج التالت في الجيل التاني (`P3 × P1`): أول `3` جينات في `P3` هي `[3.1, 4, 0]` ونفسها أول `3` جينات في `P1`، فالناتج قبل الطفرة طلع نسخة طبق الأصل من `P1` — واللي أنقذه وخلّاه يتحسن لـ `y' = 42.8` هو الطفرة (`Mutation`: `4.8 ÷ 2 = 2.4`)! ده بيوضح أهمية الـ `Mutation` في كسر التكرار."
      }
    },
    {
      id: "ail3-python-main",
      titleEn: "6. Python Implementation — Main Driver Script",
      slideRef: "Lecture 3 · Slides 84–87",
      blocks: [
        {
          type: "list",
          titleEn: "Four Main Parts of the Driver Script (Slides 84–87)",
          ordered: true,
          items: [
            { leadEn: "GA Parameters (Slide 84):", textEn: "Define population size (sol_per_pop = 6) and mating pool size (num_parents_mating = 3)." },
            { leadEn: "Initial Population (Slide 85):", textEn: "Allocate a 6×6 NumPy matrix via numpy.zeros((6, 6)) and assign the 6 initial chromosomes." },
            { leadEn: "Evolution Loop (Slide 86):", textEn: "Iterate for 10 generations (for iteration in range(10):), calling pop_fitness, select_mating_pool, crossover, and mutation." },
            { leadEn: "Print Final Predictions (Slide 87):", textEn: "Compute and print y' = numpy.sum(new_population[k, :] * in_sample) for all 6 chromosomes." }
          ]
        },
        {
          type: "code",
          titleEn: "Main Python Script (Verbatim from Slides 84–87)",
          content: `import numpy
import GARI

# Population size
sol_per_pop = 6
# Mating pool size
num_parents_mating = 3

# Creating an initial population randomly.
new_population = numpy.zeros((6, 6))
new_population[0, :] = [2.4, 0.7, 8, -2, 5, 1.1]
new_population[1, :] = [-0.4, 2.7, 5, -1, 7, 0.1]
new_population[2, :] = [-1, 2, 2, -3, 2, 0.9]
new_population[3, :] = [4, 7, 12, 6.1, 1.4, -4]
new_population[4, :] = [3.1, 4, 0, 2.4, 4.8, 0]
new_population[5, :] = [-2, 3, -7, 6, 3, 3]

for iteration in range(10):
    # Measing the fitness of each chromosome in the population.
    qualities = GARI.pop_fitness(new_population)

    # Selecting the best parents in the population for mating.
    parents = GARI.select_mating_pool(new_population, qualities,
                                      num_parents_mating)
    # Generating next generation using crossover.
    new_population = GARI.crossover(parents,
                                    n_individuals=sol_per_pop)

    new_population = GARI.mutation(new_population)

in_sample = [4, -2, 7, 5, 11, 1]
for k in range(6):
    print(numpy.sum(new_population[k, :] * in_sample))`
        }
      ],
      detailExplainAr: {
        summary: "السلايدز `84` لـ `87` بتعرض الكود الرئيسي في بايثون (`Main Driver Script`) اللي بيشغل نفس المثال اللي حلّيناه بإيدينا لمدة `10` أجيال متتالية باستخدام مكتبة `numpy` وموديول مساعد اسمه `GARI`.",
        points: [
          "أول جزئية (`Slide 84`): بنستورد `numpy` للحسابات المصفوفية و `GARI` (ملف الدوال الجينية)، وبنحدد متغيرين أساسيين: حجم المجتمع `sol_per_pop = 6` وعدد الآباء في حوض التزاوج `num_parents_mating = 3`.",
          "تاني جزئية (`Slide 85`): بننشئ مصفوفة أصفار مقاسها `(6, 6)` باستخدام `numpy.zeros((6, 6))`، بحيث كل صف `new_population[i, :]` يمثل كروموسوم واحد من الـ `6` كروموسومات الابتدائية اللي كانت في جدول `Generation 0`.",
          "تالت جزئية (`Slide 86`): حلقة `for iteration in range(10):` بتكرر `4` خطوات بالترتيب في كل جيل: (1) حساب صلاحية المجتمع `GARI.pop_fitness`، (2) اختيار أفضل `3` آباء `GARI.select_mating_pool`، (3) التزاوج وتكوين مجتمع من `6` أفراد `GARI.crossover`، (4) تطبيق الطفرة `GARI.mutation`.",
          "رابع جزئية (`Slide 87`): بعد انتهاء الـ `10` أجيال بنعرّف مدخلات المسألة `in_sample = [4, -2, 7, 5, 11, 1]` وبنطبع قيمة `y'` لكل كروموسوم من الستة باستخدام ضرب العناصر المتناظرة `new_population[k, :] * in_sample` ثم جمعها بدالة `numpy.sum(...)`."
        ],
        examTip: "في أسئلة الكود احفظ ترتيب استدعاء الدوال الأربعة داخل الحلقة: `pop_fitness` ← `select_mating_pool` ← `crossover` ← `mutation`، وتذكّر إن عدد الأجيال في الكود هو `10` (`range(10)`)."
      }
    },
    {
      id: "ail3-python-gari",
      titleEn: "7. Python Implementation — GARI Module Functions & References",
      slideRef: "Lecture 3 · Slides 88–89",
      blocks: [
        {
          type: "code",
          titleEn: "GARI.py Module (Verbatim from Slide 88)",
          content: `import numpy

def fitness_fun(indiv_chrom):
    in_sample = [4,-2,7,5,11,1]
    quality = 1/numpy.abs(44.1-numpy.sum(indiv_chrom*in_sample))
    return quality

def pop_fitness(pop):
    qualities = numpy.zeros(pop.shape[0])
    for indv_num in range(pop.shape[0]):
        qualities[indv_num] = fitness_fun(pop[indv_num, :])
    return qualities

def select_mating_pool(pop, qualities, num_parents):
    parents = numpy.empty((num_parents, pop.shape[1]))
    for parent_num in range(num_parents):
        max_qual_idx = numpy.where(qualities == numpy.max(qualities))
        max_qual_idx = max_qual_idx[0][0]
        parents[parent_num, :] = pop[max_qual_idx, :]
        qualities[max_qual_idx] = -1
    return parents

def crossover(parents, n_individuals=6):
    new_population = numpy.empty((6,6))

    #Previous parents (best elements).
    new_population[0:parents.shape[0], :] = parents
    new_population[3, 0:3] = parents[0, 0:3]
    new_population[3, 3:] = parents[1, 3:]
    new_population[4, 0:3] = parents[1, 0:3]
    new_population[4, 3:] = parents[2, 3:]
    new_population[5, 0:3] = parents[2, 0:3]
    new_population[5, 3:] = parents[0, 3:]

    return new_population

def mutation(population):
    for idx in range(population.shape[0]):
        population[idx, 4] = population[idx, 4]/3
    return population`
        },
        {
          type: "table",
          titleEn: "Summary of the 5 Functions in GARI (Slide 88)",
          headers: ["Function", "Role", "Key Operation"],
          rows: [
            ["fitness_fun(indiv_chrom)", "Evaluate 1 chromosome", "1 / numpy.abs(44.1 - numpy.sum(indiv_chrom * in_sample))"],
            ["pop_fitness(pop)", "Evaluate full population", "Loops over pop.shape[0] and calls fitness_fun for each row"],
            ["select_mating_pool(pop, qualities, num_parents)", "Select top parents", "Finds numpy.max(qualities), copies row, sets qualities[idx] = -1"],
            ["crossover(parents, n_individuals=6)", "Keep parents + 3+3 split", "Copies parents to rows 0:3; fills rows 3, 4, 5 using slices 0:3 & 3:"],
            ["mutation(population)", "Mutate 5th gene (index 4)", "Divides population[idx, 4] by 3 for idx in range(population.shape[0])"]
          ]
        },
        {
          type: "callout",
          kind: "warning",
          titleEn: "Important Note: Slide 88 Code vs. Visual Walkthrough Slides",
          textEn: "In the visual slides (58–78), mutation divides the 5th gene (index 4) by 2 on the 3 new offspring only. In Slide 88's GARI.mutation(population) code, line 38 divides population[idx, 4] by 3 across range(population.shape[0]) (all 6 rows)."
        },
        {
          type: "list",
          titleEn: "Official Lecture References (Slide 89)",
          items: [
            "Yu, Xinjie, and Mitsuo Gen. Introduction to evolutionary algorithms. Springer Science & Business Media, 2010.",
            "https://www.kdnuggets.com/2018/03/introduction-optimization-with-genetic-algorithm.html",
            "https://www.linkedin.com/pulse/introduction-optimization-genetic-algorithm-ahmed-gad"
          ]
        }
      ],
      detailExplainAr: {
        summary: "سلايد `88` فيها القلب البرمجي كله: الـ `5` دوال اللي جوا ملف `GARI.py` من السطر `1` للسطر `39`. فهم كل دالة وكل سطر `NumPy` هنا مهم جداً سواء للعملي أو لأسئلة تتبع الكود في الامتحان.",
        points: [
          "دالتا التقييم: `fitness_fun` بتحسب صلاحية فرد واحد بسطر واحد `1 / numpy.abs(44.1 - numpy.sum(indiv_chrom * in_sample))`، و `pop_fitness` بتلف على كل الصفوف `pop.shape[0]` وتملا مصفوفة `qualities` بقيمة صلاحية كل كروموسوم.",
          "دالة الاختيار `select_mating_pool`: بتدور في كل لفة على مكان أكبر صلاحية باستخدام `numpy.where(qualities == numpy.max(qualities))` وبتاخد الرقم الأول `[0][0]`، وبعد ما تنسخ الكروموسوم ده لـ `parents` بتحط قيمته في `qualities` تساوي `-1`! ليه `-1`؟ لأن كل قيم الصلاحية الحقيقية موجبة (`> 0`)، فـ `-1` بيضمن إن نفس الأب ما يتختارش مرتين!",
          "دالة التزاوج `crossover`: السطر `new_population[0:parents.shape[0], :] = parents` بيحفظ الآباء التلاتة القدام في الصفوف `0, 1, 2` (تطبيق الـ `Elitism`)، وبعدين الصفوف `3, 4, 5` بتتكون من أول `3` جينات (`0:3`) من أب وآخر `3` جينات (`3:`) من الأب اللي بعده بشكل دائري `(0×1), (1×2), (2×0)`.",
          "دالة الطفرة `mutation`: بتلف على صفوف المجتمع وبتنفذ `population[idx, 4] = population[idx, 4] / 3`. لاحظ الفرقين الدقيقين بين السلايدز البصرية (`58–78`) وكود سلايد `88`: الكود بيقسم على `3` مش `2`، وكمان اللوب `range(population.shape[0])` بيعدّي على كل الصفوف الـ `6` مش الجداد بس — خليك عارف الفرق ده كويس!"
        ],
        examTip: "سؤال كود عبقري ممكن ييجي في الامتحان: ما وظيفة السطر `qualities[max_qual_idx] = -1` في `select_mating_pool`؟ الإجابة: استبعاد الفرد الذي تم اختياره بالفعل حتى لا يُختار مرة أخرى في اللفة التالية لأن كل قيم `fitness` موجبة!"
      }
    }
  ],
  mcqs: [
    {
      num: 1,
      questionEn: "In the Lecture 3 linear ML model y = w₁x₁ + w₂x₂ + w₃x₃ + w₄x₄ + w₅x₅ + w₆x₆ with data (4, −2, 7, 5, 11, 1) → y = 44.1, what is the goal of the Genetic Algorithm?",
      options: {
        A: "Find the 6 inputs (x₁ : x₆) that maximize prediction error",
        B: "Find the 6 weights (w₁ : w₆) giving y = 44.1",
        C: "Compress the 6 input variables down to 3 features",
        D: "Sort the input vector (4, −2, 7, 5, 11, 1) in order"
      },
      answer: "B",
      hintAr: {
        questionExplain: "السؤال بيسأل عن الهدف الأساسي (`Goal`) من استخدام الخوارزمية الجينية (`GA`) في مسألة تدريب النموذج الخطي في `Slide 27`، لما يكون معانا عيّنة البيانات `(4, −2, 7, 5, 11, 1)` والخرج المطلوب `y = 44.1`.",
        conceptClue: "فرّق كويس في أي نموذج تعلم آلي بين البيانات المُدخَلة (`Inputs x`) وبين معاملات النموذج القابلة للتعديل (`Parameters / Weights w`). البيانات معطاة وثابتة في الجدول، فمين اللي الخوارزمية بتبحث عن أفضل قيم ليه عشان تحقق الخرج المطلوب؟",
        watchOut: "ما تقعش في فخ الخلط بين المتغيرات `x` والأوزان `w`، ولا في فخ تعظيم الخطأ (`maximize the error`) لأن الهدف دايماً تقليل الخطأ مش تكبيره!"
      },
      whyEn: "Slide 27: The goal is to find the set of parameters (w₁ : w₆) that maps the given input (4, −2, 7, 5, 11, 1) to its output y = 44.1.",
      explanationAr: {
        questionExplain: "السؤال يختبر فهمك لصياغة مسألة التحسين في بداية المحاضرة الثالثة (`Slide 27`): لدينا نموذج خطي `y = w₁x₁ + ... + w₆x₆` ومدخل ثابت `x = (4, −2, 7, 5, 11, 1)` وخرج مطلوب `y = 44.1`، والمطلوب تحديد الهدف الدقيق للـ `GA`.",
        summary: "الهدف من الخوارزمية الجينية في هذه المسألة هو إيجاد مجموعة الأوزان الستة (`w₁ : w₆`) التي تحوّل عيّنة الدخل المعطاة إلى الخرج المطلوب `y = 44.1` بأقل خطأ ممكن.",
        details: [
          "في تدريب أي نموذج تعلم آلي (`Training a Machine Learning Model`)، تكون عيّنة الدخل `x₁..x₆` والخرج الحقيقي `y` بيانات معطاة وثابتة لا نغيّرها.",
          "بالتعويض بقيم الدخل `(4, −2, 7, 5, 11, 1)` تصبح معادلة التوقع `y' = 4w₁ − 2w₂ + 7w₃ + 5w₄ + 11w₅ + w₆`، وتصبح مهمة الـ `GA` البحث عن قيم `w₁..w₆` التي تجعل `y'` أقرب ما يمكن إلى `44.1`.",
          "لذلك تمثل كل قيمة وزن من `w₁..w₆` جيناً (`Gene`) داخل الكروموسوم في `Slide 36`، وتمثل المجموعة الكاملة للأوزان الستة حلاً مرشحاً (`Chromosome`)."
        ],
        whyOthersWrong: "• الاختيار (A): غلط من ناحيتين؛ أولاً `x₁ : x₆` بيانات دخل ثابتة وليست ما نبحث عنه، وثانياً الهدف هو تقليل الخطأ (`minimize error`) لا تعظيمه.\n• الاختيار (C): غلط لأننا نحتفظ بالمعاملات الستة كلها (`6` جينات) ولا نقوم بتقليل عدد المدخلات إلى `3`.\n• الاختيار (D): غلط لأن ترتيب المتجه (`Sorting`) مشكلة `Hard Computing` تقليدية ولا علاقة لها بتدريب أوزان النموذج الخطي."
      }
    },
    {
      num: 2,
      questionEn: "For Manual Solution 1 with weights [2.4, 0.7, 8, −2, 5, 1.1] and equation y' = 4w₁ − 2w₂ + 7w₃ + 5w₄ + 11w₅ + w₆ (target y = 44.1), what are y' and the absolute error |y − y'|?",
      options: {
        A: "y' = 100.1, error = 56.0",
        B: "y' = 13.9, error = 30.2",
        C: "y' = 110.3, error = 66.2",
        D: "y' = 127.9, error = 83.8"
      },
      answer: "C",
      hintAr: {
        questionExplain: "السؤال مسألة تعويض مباشر من `Slide 28`: معانا أوزان الحل الأول `[2.4, 0.7, 8, −2, 5, 1.1]` ومعادلة التوقع `y' = 4w₁ − 2w₂ + 7w₃ + 5w₄ + 11w₅ + w₆` والهدف `y = 44.1`، ومطلوب قيمة `y'` والخطأ المطلق `|y − y'|`.",
        conceptClue: "اضرب كل وزن في المعامل المقابل ليه واجمع بهدوء: `4 × 2.4`، و `−2 × 0.7`، و `7 × 8`، و `5 × (−2)`، و `11 × 5`، و `1 × 1.1`. لاحظ إن عندك `56 + 55 = 111` ومع باقي الحدود تقدر توصل لقيمة `y'` الدقيقة، وبعدها اطرح `44.1` وخد القيمة المطلقة.",
        watchOut: "ركز في الإشارات السالبة كويس جداً! المعامل التاني `−2` بيتضرب في `+0.7` (سالب)، والوزن الرابع `−2` بيتضرب في `+5` (سالب)، فما تجمعهمش بالموجب!"
      },
      whyEn: "Slide 28: y' = 4(2.4) − 2(0.7) + 7(8) + 5(−2) + 11(5) + 1.1 = 9.6 − 1.4 + 56 − 10 + 55 + 1.1 = 110.3; error = |44.1 − 110.3| = 66.2.",
      explanationAr: {
        questionExplain: "السؤال يختبر حساب التوقع `y'` والخطأ المطلق `error = |y − y'|` للحل اليدوي الأول `[2.4, 0.7, 8, −2, 5, 1.1]` كما ورد في `Slide 28` و `Slide 43` من المحاضرة الثالثة.",
        summary: "بالتعويض المباشر في معادلة النموذج الخطي ينتج `y' = 110.3`، وبحساب الفرق المطلق عن الهدف `44.1` يكون الخطأ `error = |44.1 − 110.3| = 66.2`.",
        details: [
          "الخطوة الأولى — حساب كل حد مضروب في معامله من عيّنة الدخل `(4, −2, 7, 5, 11, 1)`: `4 × 2.4 = 9.6`، و `−2 × 0.7 = −1.4`، و `7 × 8 = 56`، و `5 × (−2) = −10`، و `11 × 5 = 55`، و `1 × 1.1 = 1.1`.",
          "الخطوة الثانية — تجميع النواتج الجزئية بعناية مع مراعاة الإشارات السالبة: `9.6 − 1.4 = 8.2`، ثم `8.2 + 56 = 64.2`، ثم `64.2 − 10 = 54.2`، ثم `54.2 + 55 = 109.2`، وأخيراً `109.2 + 1.1 = 110.3`.",
          "الخطوة الثالثة — حساب الخطأ المطلق (`Absolute Error`): `error = |y − y'| = |44.1 − 110.3| = |−66.2| = 66.2`. وبما أن الخطأ كبير جداً (`66.2`) تكون صلاحية هذا الحل في `Generation 0` ضعيفة جداً (`F(c) = 1 / 66.2 ≈ 0.015`)."
        ],
        whyOthersWrong: "• الاختيار (A): غلط لأن `y' = 100.1` و `error = 56` هما ناتج الحل اليدوي الثاني `[-0.4, 2.7, 5, -1, 7, 0.1]` في `Slide 29` وليس الحل الأول.\n• الاختيار (B): غلط لأن `y' = 13.9` و `error = 30.2` هما ناتج الحل اليدوي الثالث `[-1, 2, 2, -3, 2, 0.9]` في `Slide 30`.\n• الاختيار (D): غلط لأن `y' = 127.9` و `error = 83.8` هما ناتج الحل الرابع `[4, 7, 12, 6.1, 1.4, -4]` في جدول `Generation 0` بـ `Slide 47`."
      }
    },
    {
      num: 3,
      questionEn: "In the biological-to-GA hierarchy mapping shown in Slide 35, what directly corresponds to biological 'Cells'?",
      options: {
        A: "Individuals / Solutions",
        B: "Fitness Function",
        C: "Mutation Operator",
        D: "Mating Pool"
      },
      answer: "A",
      hintAr: {
        questionExplain: "السؤال بيسأل عن التناظر البيولوجي في الرسمة المزدوجة في `Slide 35` (`Organism → Cells → Chromosomes → Genes`) وإيه المصطلح المقابل مباشرة لـ `Cells` (الخلايا) في عمود الـ `GA`.",
        conceptClue: "افتكر الهرم الرباعي على اليمين والشمال بالترتيب من فوق لتحت: المستوى الأول هو النظام كله (`Organism ↔ GA`)، والمستوى التالت هو `Chromosomes ↔ Chromosome`، والمستوى الرابع هو `Genes ↔ Genes`. يبقى المستوى التاني اللي بين الـ `GA` والكروموسوم هو إيه؟",
        watchOut: "ما تختارش عملية أو دالة زي `Fitness Function` أو `Mutation` — الهرم في `Slide 35` بيربط بين المكونات الهيكلية (`Structural Hierarchy`) مش بين العمليات!"
      },
      whyEn: "Slide 35 maps: Organism ↔ GA, Cells ↔ Individuals/Solutions, Chromosomes ↔ Chromosome, Genes ↔ Genes.",
      explanationAr: {
        questionExplain: "السؤال يختبر التناظر البيولوجي المرسوم في `Slide 35` من المحاضرة الثالثة، وتحديداً العنصر المقابل للخلايا البيولوجية (`Cells`) في هيكل الخوارزمية الجينية (`GA`).",
        summary: "في مخطط التناظر بـ `Slide 35`، تقابل الخلايا (`Cells`) في الكائن الحي الأفراد أو الحلول (`Individuals / Solutions`) داخل الخوارزمية الجينية.",
        details: [
          "المستوى الأول (قمة الهرم): الكائن الحي بالكامل (`Organism`) يقابله نظام الخوارزمية الجينية (`GA`) كإطار شامل للتطور.",
          "المستوى الثاني: الخلايا (`Cells`) التي يتكوّن منها الكائن الحي تقابلها الأفراد أو الحلول المرشحة (`Individuals / Solutions`) التي يتكوّن منها المجتمع (`Population`).",
          "المستوى الثالث والرابع: بداخل كل خلية توجد الكروموسومات (`Chromosomes`) ويقابلها الكروموسوم (`Chromosome`) الممثّل لحل واحد، وبداخل الكروموسوم توجد الجينات (`Genes` مثل `Eye Color`, `Dimples`, `Freckles`) ويقابلها `Genes` (الأوزان الستة `w₁..w₆` في مسألتنا)."
        ],
        whyOthersWrong: "• الاختيار (B): غلط لأن `Fitness Function` هي دالة قياس جودة الحل وليست عنصراً في هرم المكونات البيولوجية المرسوم في `Slide 35`.\n• الاختيار (C): غلط لأن `Mutation Operator` هو مشغّل تعديل عشوائي يطبق على الجينات بعد التزاوج وليس مقابلاً لـ `Cells`.\n• الاختيار (D): غلط لأن `Mating Pool` هي مجموعة الآباء المختارين للتزاوج وليست المستوى المقابل للخلايا في الرسم."
      }
    },
    {
      num: 4,
      questionEn: "According to Slide 36 ('What are the Genes?'), how is a Gene defined in a GA optimization problem, and which gene index represents weight w₅?",
      options: {
        A: "A fixed constant input; w₅ is indexed as Gene 5",
        B: "A full population row; w₅ is indexed as Gene 3",
        C: "The absolute error |y − y'|; w₅ is indexed as Gene 5",
        D: "Any tunable parameter; w₅ is Gene 4 (0-indexed)"
      },
      answer: "D",
      hintAr: {
        questionExplain: "السؤال من شقين مبنيين على `Slide 36`: أولاً، إيه تعريف الـ `Gene` (الجين) في سياق مسألة التحسين بالـ `GA`؟ وتانياً، أنهي فهرس (`Gene index`) بيمثل الوزن الخامس `w₅` في الجدول؟",
        conceptClue: "افتكر إن في السلايد عرّفوا الجين بناءً على تأثير تغييره على جودة الحل/النتائج. وبالنسبة للترقيم، بص كويس هل الجدول في `Slide 36` بيبدأ من `Gene 1` ولا من `Gene 0`؟ عدّ على صوابعك من أول وزن `w₁` لحد `w₅`!",
        watchOut: "فخ الترقيم من الصفر (`0-based indexing`)! لما `w₁` ياخد `Gene 0`، يبقى أي وزن `wₖ` بياخد `Gene (k − 1)` — يعني ما تنخدعش وتقول `w₅` هو `Gene 5`!"
      },
      whyEn: "Slide 36: 'Gene is anything that is able to enhance the results when changed.' Because indexing starts at Gene 0 (w₁), w₅ corresponds to Gene 4.",
      explanationAr: {
        questionExplain: "السؤال يختبر نقطتين أساسيتين من `Slide 36` ('What are the Genes?'): التعريف الوظيفي للجين في مسائل التحسين، وتحديد الفهرس الصحيح للوزن الخامس `w₅` في تمثيل الكروموسوم.",
        summary: "يُعرَّف الجين بأنه أي عنصر قادر على تحسين النتائج عند تغييره (`anything that is able to enhance the results when changed`)، وبسبب الترقيم الصفري يمثل الوزن `w₅` الجين رقم `4` (`Gene 4`).",
        details: [
          "النص الحرفي في `Slide 36`: `Gene is anything that is able to enhance the results when changed` — ولأن الأوزان الستة `w₁..w₆` هي التي تغيّر دقة التوقع `y'`، فإن كل وزن يُمثَّل كجين.",
          "جدول التشفير في `Slide 36` يبدأ من الصفر (متوافقاً مع فهارس بايثون و `NumPy`): `Gene 0 = w₁`، `Gene 1 = w₂`، `Gene 2 = w₃`، `Gene 3 = w₄`، `Gene 4 = w₅`، `Gene 5 = w₆`.",
          "لذلك عندما يذكر الكود في `Slide 88` السطر `population[idx, 4]` فهو يعدّل بالفعل الجين الخامس `Gene 4` أي الوزن `w₅`."
        ],
        whyOthersWrong: "• الاختيار (A): غلط لأن الجين ليس ثابتاً بل متغير قابل للتعديل، كما أن `Gene 5` يمثل الوزن السادس `w₆` وليس `w₅`.\n• الاختيار (B): غلط لأن الصف الكامل في مصفوفة المجتمع يمثل `Chromosome` وليس `Gene`، و `Gene 3` يمثل `w₄` وليس `w₅`.\n• الاختيار (C): غلط لأن الخطأ المطلق `|y − y'|` يُستخدم لحساب `Fitness` وليس جيناً، وأيضاً الفهرس `Gene 5` غير صحيح لـ `w₅`."
      }
    },
    {
      num: 5,
      questionEn: "In the Initial Population table of Generation 0 (Slides 37–38), which statement accurately describes the structure?",
      options: {
        A: "Pop size = 3; columns are chromosomes, rows are genes",
        B: "Pop size = 6; rows are genes, cells are chromosomes",
        C: "Pop size = 6; rows are chromosomes, cells are genes",
        D: "Pop size = 36; every single cell is a full chromosome"
      },
      answer: "C",
      hintAr: {
        questionExplain: "السؤال بيختبر فهمك لشكل جدول المجتمع الابتدائي (`Initial Population`) في `Slides 37–38`: حجم المجتمع كام، والصف الكامل بيمثل إيه، والخلية الواحدة جوه الصف بتمثل إيه؟",
        conceptClue: "افتكر السهمين البرتقاليين في `Slide 38`: السهم الكبير اللي بيشاور على صف كامل من `6` أرقام مكتوب جنبه إيه، والسهم الصغير اللي بيشاور على رقم واحد بس (`0.1`) مكتوب جنبه إيه؟ وكم صف موجود في الجدول؟",
        watchOut: "ما تعكسش العلاقة بين الكروموسوم والجين! الكروموسوم هو الحاوية الأكبر (الحل الكامل المكون من `6` أوزان)، والجين هو الوحدة الأصغر (وزن واحد بس داخل الكروموسوم)."
      },
      whyEn: "Slides 37–38: Population Size = 6 (6 rows); each row is a Chromosome (a full candidate solution), and each cell inside a row is a Gene.",
      explanationAr: {
        questionExplain: "السؤال يراجع التمثيل المصفوفي للمجتمع الابتدائي في `Slides 37–38`: حجم المجتمع (`Population Size`) وماذا يمثل الصف الواحد مقابل الخلية الواحدة داخل جدول الـ `6 × 6`.",
        summary: "حجم المجتمع يساوي `6` (`Population Size = 6`)، حيث يمثل كل صف كروموسوماً كاملاً (`Chromosome`) بينما تمثل كل خلية فردية داخله جيناً واحداً (`Gene`).",
        details: [
          "الجدول في `Slide 37` يحتوي على `6` صفوف (حلول مرشحة) و `6` أعمدة (أوزان)، ولذلك فإن `Population Size = 6` وطول الكروموسوم = `6` جينات.",
          "في `Slide 38` يشير السهم الأفقي إلى الصف الثاني بالكامل `[-0.4, 2.7, 5, -1, 7, 0.1]` بوصفه `Chromosome`، بينما يشير السهم المائل إلى القيمة `0.1` وحدها بوصفها `Gene`.",
          "في كود بايثون (`Slide 85`) ينعكس هذا التركيب مباشرة في المصفوفة `new_population = numpy.zeros((6, 6))`: المحور الأول `shape[0] = 6` هو عدد الكروموسومات، والمحور الثاني `shape[1] = 6` هو عدد الجينات."
        ],
        whyOthersWrong: "• الاختيار (A): غلط لأن `3` هو حجم حوض التزاوج (`num_parents_mating`) وليس حجم المجتمع، كما أن الصفوف هي الكروموسومات وليست الأعمدة.\n• الاختيار (B): غلط لأنه يعكس التعريف تماماً فيجعل الصف جيناً والخلية كروموسوماً.\n• الاختيار (D): غلط لأن `36` هو إجمالي عدد الخلايا/الجينات في الجدول (`6 × 6`) وليس عدد الكروموسومات."
      }
    },
    {
      num: 6,
      questionEn: "Why is the fitness function in Lecture 3 defined as F(c) = 1 / |y − y'| rather than F(c) = |y − y'|?",
      options: {
        A: "Selection requires negative fitness scores to rank parents",
        B: "Reciprocal makes smaller error give higher fitness",
        C: "Reciprocal guarantees zero prediction error in Gen 0",
        D: "NumPy cannot evaluate absolute differences without division"
      },
      answer: "B",
      hintAr: {
        questionExplain: "السؤال بيسأل عن السبب الرياضي وراء تعريف دالة الصلاحية في `Slides 39–40` على إنها مقلوب الخطأ `F(c) = 1 / |y − y'|` بدل ما نستخدم الخطأ نفسه `|y − y'|` مباشرة.",
        conceptClue: "افتكر القاعدة المكتوبة في المربع الأصفر بـ `Slide 39`: `The Higher the Value, the Better the Solution`! دلوقتي فكر: الحل الكويس خطأه كبير ولا صغير؟ وإزاي بنحوّل «الخطأ الأصغر» إلى «رقم صلاحية أكبر»؟",
        watchOut: "ما تنخدعش بأي إجابة بتتكلم عن قيم سالبة (لأن القيمة المطلقة دايماً موجبة) أو عن ضمان خطأ صفري من أول جيل!"
      },
      whyEn: "Slides 39–40: Under survival of the fittest, a higher fitness value indicates a better solution. Taking 1 / error maps smaller errors to higher fitness scores.",
      explanationAr: {
        questionExplain: "السؤال يستوضح الحكمة من استخدام مقلوب الخطأ `F(c) = 1 / |y − y'|` كدالة صلاحية في `Slides 39–40` بدلاً من استخدام قيمة الخطأ المطلق `|y − y'|` نفسها.",
        summary: "أخذ المقلوب `1 / error` يحوّل مسألة تقليل الخطأ إلى مسألة تعظيم للصلاحية، بحيث كلما صغر الخطأ زادت قيمة `F(c)` تطبيقاً لقاعدة «كلما زادت القيمة كان الحل أفضل».",
        details: [
          "في `Slide 39` يتبع التقييم التسلسل: `Survival of the Fittest → Fitness Function → Fitness Value → The Higher the Value, the Better the Solution`.",
          "الحل الأفضل هو الذي يكون فيه `y'` أقرب إلى `44.1`، أي أن `error = |44.1 − y'|` يكون أصغر ما يمكن. لو استخدمنا `error` مباشرة لكان الحل الأسوأ هو صاحب الرقم الأكبر!",
          "بأخذ المقلوب `F(c) = 1 / error`: الحل بخطأ كبير (`66.2`) يحصل على صلاحية ضئيلة (`0.015`)، بينما الحل بخطأ صغير (`0.3` في الجيل الأول) يقفز لصلاحية عالية جداً (`3.333`)."
        ],
        whyOthersWrong: "• الاختيار (A): غلط تماماً لأن `F(c) = 1 / |y − y'|` دائماً موجبة (`> 0`)، بل إن كود `select_mating_pool` يستخدم `-1` تحديداً كعلامة استبعاد خارج نطاق الصلاحية الموجب.\n• الاختيار (C): غلط لأن تعريف دالة التقييم لا يغيّر قيم الأوزان الابتدائية ولا يضمن وصول الخطأ للصفر في الجيل `0`.\n• الاختيار (D): غلط لأن `numpy.abs` تحسب القيمة المطلقة مستقلة تماماً عن القسمة."
      }
    },
    {
      num: 7,
      questionEn: "In Generation 0 (Slides 47–49), which individual has the highest fitness value, and what are its y' and F(c)?",
      options: {
        A: "Solution 3: y' = 13.9, F(c) = 0.033 (error 30.2)",
        B: "Solution 6: y' = 3.0, F(c) = 0.024 (error 41.1)",
        C: "Solution 1: y' = 110.3, F(c) = 0.015 (error 66.2)",
        D: "Solution 5: y' = 69.2, F(c) = 0.04"
      },
      answer: "D",
      hintAr: {
        questionExplain: "السؤال بيسأل عن أفضل حل (صاحب أعلى قيمة صلاحية `F(c)`) في جدول الجيل الابتدائي `Generation 0` (`Slides 47–49`)، مع تحديد قيمتي `y'` و `F(c)` بتوعه.",
        conceptClue: "قارن بين قيم الصلاحية الموجودة في الاختيارات الأربعة (أو قارن بُعد كل `y'` عن الهدف `44.1`!): مين فيهم الفرق بين `y'` بتاعه و `44.1` هو الأصغر على الإطلاق؟ صاحب أصغر خطأ هو تلقائياً صاحب أعلى `F(c)`!",
        watchOut: "ما تختارش الحل اللي عنده أكبر `y'` (`110.3`) ولا أصغر `y'` (`3`) — العبرة دايماً بأقرب `y'` للهدف `44.1` (`|44.1 − y'|` الأصغر)!"
      },
      whyEn: "Slides 47 & 49: Solution 5 ([3.1, 4, 0, 2.4, 4.8, 0]) yields y' = 69.2, error = |44.1 − 69.2| = 25.1, and F(c) = 1 / 25.1 = 0.0398 (0.04), the highest in Gen 0.",
      explanationAr: {
        questionExplain: "السؤال يختبر قدرتك على تحديد الفرد الأعلى صلاحية في الجيل الابتدائي `Generation 0` (`Slides 47–49`) بمقارنة قيم `y'` و `F(c)` للحلول الستة.",
        summary: "الحل الخامس `[3.1, 4, 0, 2.4, 4.8, 0]` هو الأفضل في الجيل `0` بقيمة `y' = 69.2` وخطأ `25.1`، مما يعطي أعلى صلاحية `F(c) = 1 / 25.1 = 0.0398` (المقربة إلى `0.04`).",
        details: [
          "نحسب خطأ كل حل من الأربعة المذكورين مقارنة بالهدف `y = 44.1`:\n• الحل 5: `|44.1 − 69.2| = 25.1` → `F = 1 / 25.1 = 0.03984 ≈ 0.04` (الأعلى!).\n• الحل 3: `|44.1 − 13.9| = 30.2` → `F = 1 / 30.2 = 0.033` (الثاني).",
          "• الحل 6: `|44.1 − 3| = 41.1` → `F = 1 / 41.1 = 0.024` (الثالث).\n• الحل 1: `|44.1 − 110.3| = 66.2` → `F = 1 / 66.2 = 0.015` (الخامس).",
          "لذلك يتصدر الحل الخامس جدول `Generation 0`، ويدخل هو والحل الثالث والحل السادس إلى حوض التزاوج (`Mating Pool`) في `Slide 50`."
        ],
        whyOthersWrong: "• الاختيار (A): غلط لأن الحل الثالث يحتل المركز الثاني (`F = 0.033`) وليس الأول، فخطؤه `30.2` أكبر من خطأ الحل الخامس `25.1`.\n• الاختيار (B): غلط لأن الحل السادس يحتل المركز الثالث (`F = 0.024`) بخطأ `41.1`.\n• الاختيار (C): غلط لأن الحل الأول من أضعف الحلول (`F = 0.015`, خطأ `66.2`) ولم يدخل حوض التزاوج أصلاً."
      }
    },
    {
      num: 8,
      questionEn: "Which 3 individuals from Generation 0 are selected to enter the Mating Pool (Slides 49–51)?",
      options: {
        A: "Solutions 1, 2, and 4 (F = 0.015, 0.018, 0.012)",
        B: "Solutions 3, 5, and 6 (F = 0.033, 0.04, 0.024)",
        C: "Solutions 1, 3, and 5 (F = 0.015, 0.033, 0.04)",
        D: "Solutions 2, 5, and 6 (F = 0.018, 0.04, 0.024)"
      },
      answer: "B",
      hintAr: {
        questionExplain: "السؤال بيسأل عن الـ `3` أفراد اللي تم اختيارهم باللون الأصفر من جدول الجيل `0` (`Slides 49–51`) عشان يدخلوا حوض التزاوج (`Mating Pool`) ويُنتجوا الجيل الأول.",
        conceptClue: "افتكر قاعدة الاختيار في `Slide 49`: بنختار أعلى `3` قيم صلاحية (`best 3 individuals`) من بين الستة حلول الابتدائية! بص على قيم `F(c)` الموجودة جوا كل اختيار، وقارنها كويس مع باقي قيم الجدول عشان تتأكد إنهم فعلاً أكبر `3` أرقام ومفيش أي رقم تاني أعلى منهم.",
        watchOut: "ركز كويس عند مقارنة الأعداد العشرية الصغيرة، وما تفترضش إن أول صفوف في الجدول هي الأفضل — المهم دايماً أكبر قيمة صلاحية `F(c)` (أصغر خطأ عن `44.1`)!"
      },
      whyEn: "Slides 49–51: The top 3 fitness values in Gen 0 are 0.04 (Sol 5), 0.033 (Sol 3), and 0.024 (Sol 6), so Solutions 3, 5, and 6 form the Mating Pool.",
      explanationAr: {
        questionExplain: "السؤال يختبر قدرتك على تطبيق قاعدة الانتقاء (`Mating Pool Selection`) لتحديد الآباء الثلاثة الفائزين من جدول الجيل الابتدائي `Generation 0` (`Slides 49–51`).",
        summary: "الأفراد الثلاثة المختارون هم الحلول `3` و `5` و `6` لأنهم يملكون أعلى ثلاث قيم صلاحية في الجيل `0`: `0.033` و `0.04` (`0.0398`) و `0.024`.",
        details: [
          "ترتيب جميع أفراد الجيل `0` تنازلياً حسب `F(c)`: Sol 5 (`0.0398`) > Sol 3 (`0.033`) > Sol 6 (`0.024`) > Sol 2 (`0.018`) > Sol 1 (`0.015`) > Sol 4 (`0.012`).",
          "بما أن حجم حوض التزاوج `num_parents_mating = 3`، نختار الصفوف الثلاثة العليا فقط: `[-1, 2, 2, -3, 2, 0.9]`، `[3.1, 4, 0, 2.4, 4.8, 0]`، و `[-2, 3, -7, 6, 3, 3]`.",
          "يتم استبعاد الحلول الثلاثة الأضعف (`Sol 1`, `Sol 2`, `Sol 4`) ولا تشارك في التزاوج أو في تكوين الجيل الأول."
        ],
        whyOthersWrong: "• الاختيار (A): غلط تماماً لأن الحلول `1, 2, 4` هي أسوأ `3` حلول في المجتمع (`0.015, 0.018, 0.012`) وهي التي تم استبعادها!\n• الاختيار (C): غلط لأنه أدخل الحل `1` (`0.015`) بدلاً من الحل `6` (`0.024`) الأعلى منه صلاحية.\n• الاختيار (D): غلط لأنه أدخل الحل `2` (`0.018`) بدلاً من الحل `3` (`0.033`) ثاني أفضل حل في الجيل."
      }
    },
    {
      num: 9,
      questionEn: "In Generation 1 Crossover (Slides 53–55), crossing P1 = [−1, 2, 2, −3, 2, 0.9] and P2 = [3.1, 4, 0, 2.4, 4.8, 0] at the midpoint (3 + 3 genes) produces which Offspring before mutation?",
      options: {
        A: "[−1, 2, 2, 2.4, 4.8, 0]",
        B: "[3.1, 4, 0, −3, 2, 0.9]",
        C: "[−1, 2, 2, 2.4, 2.4, 0]",
        D: "[−1, 2, 0, 2.4, 4.8, 0]"
      },
      answer: "A",
      hintAr: {
        questionExplain: "السؤال بيطلب ناتج التزاوج (`Crossover`) بين الأب الأول `P1 = [−1, 2, 2, −3, 2, 0.9]` والأب التاني `P2 = [3.1, 4, 0, 2.4, 4.8, 0]` من المنتصف (`3 + 3`) **قبل تطبيق الطفرة** (`before mutation`) زي `Slide 55`.",
        conceptClue: "القاعدة في `Slides 54–55` بسيطة جداً: خط القطع الأحمر محطوط بعد الجين التالت (نص الكروموسوم). بناخد أول `3` جينات (الجزء الشمال) من الأب اللي فوق (`P1`) ونلزق معاهم آخر `3` جينات (الجزء اليمين) من الأب اللي تحت (`P2`).",
        watchOut: "اقرأ آخر كلمتين في السؤال كويس جداً: `before mutation` (قبل الطفرة)! في اختيار موجود هنا هو الناتج **بعد** الطفرة — اوعى تقع فيه!"
      },
      whyEn: "Slide 55: First 3 genes of P1 [−1, 2, 2] + last 3 genes of P2 [2.4, 4.8, 0] = [−1, 2, 2, 2.4, 4.8, 0] before mutation.",
      explanationAr: {
        questionExplain: "السؤال يختبر تنفيذ التزاوج أحادي النقطة من المنتصف (`3 + 3`) للزوج الأول في الجيل الأول (`Slides 53–55`) مع التمييز الدقيق بين الابن الناتج من الـ `Crossover` وبين الابن بعد الـ `Mutation`.",
        summary: "بدمج أول `3` جينات من `P1` (`[−1, 2, 2]`) مع آخر `3` جينات من `P2` (`[2.4, 4.8, 0]`) ينتج الابن `[−1, 2, 2, 2.4, 4.8, 0]` قبل تطبيق الطفرة.",
        details: [
          "الخط الأحمر في `Slide 54` يقسم الكروموسوم ذا الـ `6` جينات إلى نصفين متساويين تماماً: الجزء الأيسر يشمل الفهارس `0:3` (أول `3` جينات) والجزء الأيمن يشمل الفهارس `3:` (آخر `3` جينات).",
          "في `Slide 55`: تنقل الأسهم الزرقاء أول `3` جينات `[−1, 2, 2]` من الأب الأول `P1`، وتنقل آخر `3` جينات `[2.4, 4.8, 0]` من الأب الثاني `P2` لتكوين الابن `Offspring = [−1, 2, 2, 2.4, 4.8, 0]`.",
          "بعد تكوين الابن فقط (في `Slides 56–59`) تُطبَّق خطوة الطفرة (`Mutation`) على الجين الخامس (`4.8 ÷ 2 = 2.4`) فيتحول الابن إلى `Mutant = [−1, 2, 2, 2.4, 2.4, 0]`."
        ],
        whyOthersWrong: "• الاختيار (B): غلط لأنه أخذ أول `3` جينات من `P2` وآخر `3` جينات من `P1` (عكس الترتيب المتبع في `Slide 55` وكود `crossover`).\n• الاختيار (C): فخ ممتاز! ده الناتج **بعد** الطفرة (`Mutant` في `Slide 59`) وليس الابن **قبل** الطفرة المطلوب في السؤال.\n• الاختيار (D): غلط لأنه غيّر الجين الثالث من `2` إلى `0` دون أي مبرر من نقطة القطع."
      }
    },
    {
      num: 10,
      questionEn: "In the visual walkthrough slides (Slides 56–63 & 74–78), how is Mutation performed on each newly created offspring?",
      options: {
        A: "By swapping Gene 0 and Gene 5 in every child",
        B: "By multiplying Gene 2 by a constant factor of 2",
        C: "By dividing Gene 4 (5th gene) by 2",
        D: "By resetting the whole offspring vector to zeros"
      },
      answer: "C",
      hintAr: {
        questionExplain: "السؤال بيسأل عن القاعدة المحددة اللي اتطبقت في خطوة الطفرة (`Mutation`) في السلايدز البصرية (`Slides 56–63` و `74–78`) على كل ابن جديد طلع من التزاوج.",
        conceptClue: "افتكر الخلية اللي اتلونت بالأحمر في كل ابن جديد في الجيل الأول (`4.8 → 2.4`، `3 → 1.5`، `2 → 1`) وفي الجيل التاني (`2.4 → 1.2`، `1.5 → 0.75`، `4.8 → 2.4`). الخلية الحمرا دي ترتيبها الكام في الكروموسوم، والعملية الحسابية اللي اتعملت عليها إيه؟",
        watchOut: "خلي بالك من الفرق بين السلايدز البصرية (`Visual walkthrough slides`) وبين كود بايثون في `Slide 88` — السؤال هنا محدد السلايدز البصرية (`Slides 56–63 & 74–78`)!"
      },
      whyEn: "Slides 58, 61, 63, 74, 76, 78: In every visual mutation step, the 5th gene (Gene 4, index 4) is divided by 2.",
      explanationAr: {
        questionExplain: "السؤال يراجع قاعدة الطفرة (`Mutation`) المستخدمة في الشرح اليدوي والبصري في المحاضرة الثالثة (`Slides 56–63` و `74–78`) خلال الجيلين الأول والثاني.",
        summary: "في جميع خطوات الطفرة بالسلايدز البصرية، يتم اختيار الجين الخامس (`Gene 4`، أي الفهرس `4` — الخانة قبل الأخيرة) وقسمة قيمته على `2`.",
        details: [
          "في الجيل الأول (`Slides 58, 61, 63`): تغير الجين الخامس في الأبناء الثلاثة كالتالي: `4.8 / 2 = 2.4`، ثم `3 / 2 = 1.5`، ثم `2 / 2 = 1`.",
          "في الجيل الثاني (`Slides 74, 76, 78`): استمرت نفس القاعدة بالضبط: `2.4 / 2 = 1.2`، ثم `1.5 / 2 = 0.75`، ثم `4.8 / 2 = 2.4`.",
          "ملاحظة للامتحان: بينما استخدمت السلايدز البصرية القسمة على `2`، استخدمت دالة `GARI.mutation` في كود `Slide 88` القسمة على `3` (`population[idx, 4] / 3`) على نفس الجين الخامس."
        ],
        whyOthersWrong: "• الاختيار (A): غلط لأن التبديل بين `Gene 0` و `Gene 5` (`Swap Mutation`) لم يُستخدم في هذا المثال.\n• الاختيار (B): غلط لأنه يضرب `Gene 2` في `2`، بينما المثال يقسم `Gene 4` على `2`.\n• الاختيار (D): غلط لأن تصفير الكروموسوم بالكامل يدمّر الحل ولا يمثل طفرة محدودة (`small change`)."
      }
    },
    {
      num: 11,
      questionEn: "Why does Slide 66 emphasize keeping (reusing) the best old individuals alongside the new individuals in the next generation?",
      options: {
        A: "Random offspring may worsen, so keeping elites protects quality",
        B: "Single-point crossover can only ever output one offspring",
        C: "All old parents automatically achieve zero prediction error",
        D: "Fitness scoring requires doubling population size each round"
      },
      answer: "A",
      hintAr: {
        questionExplain: "السؤال بيسأل عن التعليل الأساسي في `Slide 66` تحت عنوان `Why Reusing Old Individuals?` (ليه بنحتفظ بأفضل الأفراد القدام مع الأفراد الجداد في الجيل الجديد؟).",
        conceptClue: "افتكر طبيعة الـ `GA`: هل هي خوارزمية حتمية بتضمن إن كل ابن جديد يكون أحسن من أبوه، ولا خوارزمية عشوائية (`random-based`) ممكن أحياناً تطلّع أبناء أسوأ من الجيل اللي قبله؟ وبالتالي الاحتفاظ بالقدام بيحمي النتيجة من إيه؟",
        watchOut: "ما تختارش أي إجابة بتقول إن حجم المجتمع بيتضاعف (`doubles`) لأن حجم المجتمع بيفضل ثابت (`6 = 3 قديم + 3 جديد`)، ولا إن القدام خطؤهم صفر!"
      },
      whyEn: "Slide 66 verbatim: 'GA is a random-based optimization technique. There is no guarantee that the new individuals will be better than the previous individuals. Keeping the old individuals at least saves the results from getting worse.'",
      explanationAr: {
        questionExplain: "السؤال يختبر نصاً محورياً من `Slide 66` (والمرتبط بمفهوم `Elitism` من المحاضرة الثانية): ما السبب الجوهري وراء الاحتفاظ بأفضل الأفراد القدامى عند بناء الجيل الجديد؟",
        summary: "لأن الخوارزمية الجينية تقنية تحسين عشوائية (`random-based`) ولا يوجد ضمان أن الأفراد الجدد أفضل من السابقين، فإن الإبقاء على أفضل القدامى يحمي النتائج على الأقل من التدهور.",
        details: [
          "النص الرسمي في `Slide 66`: `GA is a random-based optimization technique. There is no guarantee that the new individuals will be better than the previous individuals. Keeping the old individuals at least saves the results from getting worse.`",
          "هذا الإجراء هو تطبيق عملي لمبدأ النخبوية (`Elitism`): نحتفظ بأفضل `3` آباء من الجيل السابق ونضيف إليهم `3` أبناء جدد فيظل حجم المجتمع ثابتاً عند `6`.",
          "تم إثبات هذه الفكرة بالأرقام في `Slide 69` عندما أعطى الابن الجديد الثالث صلاحية `0.009` أسوأ بكثير من آبائه (`0.024` و `0.033` و `0.04`)."
        ],
        whyOthersWrong: "• الاختيار (B): غلط لأن التزاوج في المثال أنتج `3` أبناء جدد وليس فرداً واحداً، وكان بإمكانه تقنياً إنتاج `6` لكننا اخترنا إبقاء `3` قدامى لحماية الجودة.\n• الاختيار (C): غلط لأن الأفراد القدامى في الجيل `0` كانت أخطاؤهم `25.1` و `30.2` و `41.1` وليست صفراً.\n• الاختيار (D): غلط لأن حجم المجتمع يظل ثابتاً عند `6` (`3 Old + 3 New`) ولا يتضاعف في كل جيل."
      }
    },
    {
      num: 12,
      questionEn: "Which new individual in Generation 1 (Slide 69) proves that some new offspring can actually make the results worse than their parents?",
      options: {
        A: "[−1, 2, 2, 2.4, 2.4, 0] with y' = 44.4 and F(c) = 3.333",
        B: "[3.1, 4, 0, 6, 1.5, 3] with y' = 53.9 and F(c) = 0.102",
        C: "[−2, 3, −7, −3, 1, 0.9] with y' = −66.1 and F(c) = 0.009",
        D: "[3.1, 4, 0, 2.4, 4.8, 0] with y' = 69.2 and F(c) = 0.04"
      },
      answer: "C",
      hintAr: {
        questionExplain: "السؤال بيشير للرسمة والسهم الأزرق في `Slide 69` ('Some new individuals make the results worse')، وبيسأل مين الابن الجديد في الجيل الأول اللي طلع ناتجه وصلاحيته أسوأ بكتير من الآباء القدام؟",
        conceptClue: "قارن قيم الصلاحية `F(c)` في الاختيارات الأربعة: الأصغر قيمة والأبعد عن الهدف `44.1` هو الحل اللي بوّظ النتيجة! وكمان خد بالك إن فيه اختيار واحد منهم مش ابن جديد أصلاً بل أب قديم من الجيل `0`!",
        watchOut: "افتكر إن الهدف `44.1` موجب، فلو طلع `y'` برقم سالب كبير هيبقى الخطأ المطلق عبارة عن جمع المسافتين (`|44.1 − (−value)| = 44.1 + value`) وده بيخلي الصلاحية ضئيلة جداً!"
      },
      whyEn: "Slide 69: Mutant 3 [−2, 3, −7, −3, 1, 0.9] gives y' = −66.1, error = |44.1 − (−66.1)| = 110.2, and F(c) = 0.009, worse than Old Individual 3 (F = 0.024).",
      explanationAr: {
        questionExplain: "السؤال يختبر قراءتك لنتائج الجيل الأول في `Slides 68–69`، وتحديداً الفرد الجديد الذي قدّمه المحاضر كدليل رقمي على أن التزاوج والطفرة قد يُنتجان أحياناً حلاً أسوأ من الآباء.",
        summary: "الفرد الجديد الثالث `[−2, 3, −7, −3, 1, 0.9]` أعطى `y' = −66.1` بخطأ هائل قدره `110.2` وصلاحية `0.009`، وهو أسوأ من أبيه (`F = 0.024`) ومن كل الأفراد القدامى.",
        details: [
          "الحساب التفصيلي للابن الثالث من معادلة النموذج الخطي: `y' = 4(−2) − 2(3) + 7(−7) + 5(−3) + 11(1) + 1(0.9) = −8 − 6 − 49 − 15 + 11 + 0.9 = −66.1`.",
          "حساب الخطأ المطلق والصلاحية: لأن `y'` سالب والهدف `44.1` موجب يكون `error = |44.1 − (−66.1)| = |44.1 + 66.1| = 110.2`، ومنها `F(c) = 1 / 110.2 ≈ 0.009`.",
          "في `Slide 69` يرسم المحاضر سهماً أزرق يقارن بين الأب القديم الثالث (`F = 0.024`) وهذا الابن الجديد (`F = 0.009`) مع التعليق `Some new individuals make the results worse` لإثبات ضرورة الاحتفاظ بأفضل الأفراد القدامى."
        ],
        whyOthersWrong: "• الاختيار (A): غلط لأن `[−1, 2, 2, 2.4, 2.4, 0]` حقق تحسناً خارقاً (`y' = 44.4`, `F = 3.333`) وكان أفضل حل في الجيل الأول بالكامل.\n• الاختيار (B): غلط لأن `[3.1, 4, 0, 6, 1.5, 3]` تحسّن أيضاً (`y' = 53.9`, `F = 0.102`) ودخل حوض التزاوج للجيل الثاني.\n• الاختيار (D): غلط لأن `[3.1, 4, 0, 2.4, 4.8, 0]` هو أحد الأفراد القدامى (`Old 2`) وليس ابناً جديداً، وصلاحيته `0.04` أعلى من `0.009`."
      }
    },
    {
      num: 13,
      questionEn: "What is the predicted value y' and fitness F(c) of Mutant 1 = [−1, 2, 2, 2.4, 2.4, 0] in Generation 1 (Slide 68)?",
      options: {
        A: "y' = 44.4, F(c) = 3.333",
        B: "y' = 53.9, F(c) = 0.102",
        C: "y' = 42.8, F(c) = 0.77",
        D: "y' = 47.25, F(c) = 0.318"
      },
      answer: "A",
      hintAr: {
        questionExplain: "السؤال مسألة حسابية مباشرة على النجم الأول في الجيل الأول (`Slide 68`): الكروموسوم `Mutant 1 = [−1, 2, 2, 2.4, 2.4, 0]`، مطلوب حساب `y'` وصلاحيته `F(c) = 1 / |44.1 − y'|`.",
        conceptClue: "عوّض في `y' = 4w₁ − 2w₂ + 7w₃ + 5w₄ + 11w₅ + w₆`: أول تلات حدود هما `−4 − 4 + 14 = +6`، والحد الرابع `5 × 2.4 = 12`، والحد الخامس `11 × 2.4 = 26.4`، والأخير `0`. اجمع `6 + 12 + 26.4`، بعدين احسب الفرق عن `44.1` واقلبه (`1 / error`)!",
        watchOut: "لما الخطأ يكون أصغر من `1` (مثلاً `0.3`)، مقلوبه `1 / error` بيطلع رقم **أكبر من `1`**! فما تستغربش لما تشوف قيمة صلاحية فوق `3`!"
      },
      whyEn: "Slide 68: y' = 4(−1) − 2(2) + 7(2) + 5(2.4) + 11(2.4) + 0 = −4 − 4 + 14 + 12 + 26.4 + 0 = 44.4; error = |44.1 − 44.4| = 0.3; F(c) = 1 / 0.3 = 3.333.",
      explanationAr: {
        questionExplain: "السؤال يختبر حساب قيمة التوقع `y'` ودالة الصلاحية `F(c)` لأفضل فرد ظهر في الجيل الأول (`Mutant 1 = [−1, 2, 2, 2.4, 2.4, 0]` في `Slide 68`).",
        summary: "بتعويض الأوزان الستة في معادلة النموذج ينتج `y' = 44.4` بفارق ضئيل جداً قدره `0.3` فقط عن الهدف `44.1`، مما يرفع الصلاحية بشكل كبير إلى `F(c) = 1 / 0.3 = 3.333`.",
        details: [
          "الخطوة 1 — حساب التوقع بضرب كل وزن في معامله من `(4, −2, 7, 5, 11, 1)`: `y' = 4(−1) − 2(2) + 7(2) + 5(2.4) + 11(2.4) + 1(0) = −4 − 4 + 14 + 12 + 26.4 + 0 = 44.4`.",
          "الخطوة 2 — حساب الخطأ المطلق مقارنة بالهدف `y = 44.1`: `error = |44.1 − 44.4| = |−0.3| = 0.3` (أقل من واحد صحيح، مما يدل على قرب شديد من الحل المطلوب).",
          "الخطوة 3 — حساب دالة الصلاحية: `F(c) = 1 / 0.3 = 10 / 3 = 3.333` — وهي قفزة نوعية هائلة تقارب `83` ضعفاً مقارنة بأفضل صلاحية في الجيل `0` (`0.04`)!"
        ],
        whyOthersWrong: "• الاختيار (B): غلط لأن `y' = 53.9` و `F = 0.102` هما ناتج `Mutant 2 = [3.1, 4, 0, 6, 1.5, 3]` في الجيل الأول.\n• الاختيار (C): غلط لأن `y' = 42.8` و `F = 0.77` هما ناتج `Mutant 3 = [3.1, 4, 0, 2.4, 2.4, 0]` في الجيل الثاني (`Slide 81`).\n• الاختيار (D): غلط لأن `y' = 47.25` و `F = 1 / 3.15 ≈ 0.317` (المقربة في `Slide 81` كـ `0.318`) هما ناتج `Mutant 2 = [−1, 2, 2, 6, 0.75, 3]` في الجيل الثاني (`Slide 81`)."
      }
    },
    {
      num: 14,
      questionEn: "Which 3 fitness values from Generation 1 are selected for the Generation 2 Mating Pool (Slides 70–72)?",
      options: {
        A: "0.033, 0.04, and 0.024",
        B: "0.033, 3.333, and 0.102",
        C: "3.333, 0.102, and 0.009",
        D: "0.04, 3.333, and 0.102"
      },
      answer: "D",
      hintAr: {
        questionExplain: "السؤال بيسأل عن أعلى `3` قيم صلاحية في جدول الجيل الأول (`Slide 70`) اللي تم اختيارهم باللون الأصفر عشان يكونوا حوض التزاوج للجيل التاني (`Slide 72`).",
        conceptClue: "افتكر إن مجتمع الجيل الأول بيتكوّن من الـ `3` آباء القدام من الجيل `0` مع الـ `3` أبناء الجداد بعد الطفرة! راجع قيم الصلاحية الستة وشوف مين الابنين اللي تفوقوا جداً ومين أفضل أب قديم يكمل معاهم التلاتة.",
        watchOut: "لما تقارن رقم عشري من خانتين بعد العلامة برقم عشري من ثلاث خانات، زوّد صفر على يمين الرقم الأول عشان المقارنة تكون واضحة وما تتلخبطش مين الأكبر!"
      },
      whyEn: "Slides 70–72: The top 3 fitness values in Generation 1 are 3.333 (New 1), 0.102 (New 2), and 0.04 (Old 2).",
      explanationAr: {
        questionExplain: "السؤال يختبر اختيار أفضل `3` أفراد من مجتمع الجيل الأول (`Slides 70–72`) لتكوين حوض التزاوج (`Mating Pool`) الذي سيولّد الجيل الثاني.",
        summary: "القيم الثلاث العليا المختارة من الجيل الأول هي `3.333` (`New 1`) و `0.102` (`New 2`) و `0.04` (`Old 2`)، وهي مزيج من فردين جديدين وفرد قديم واحد.",
        details: [
          "ترتيب جميع أفراد الجيل الأول الستة تنازلياً: `3.333` (`New 1`) > `0.102` (`New 2`) > `0.04` (`Old 2`) > `0.033` (`Old 1`) > `0.024` (`Old 3`) > `0.009` (`New 3`).",
          "لاحظ التوازن الجميل: دخل الابنان الناجحان (`New 1`, `New 2`) وبقي أفضل فرد قديم (`Old 2 = [3.1, 4, 0, 2.4, 4.8, 0]`)، بينما استُبعد الفردان القديمان الأضعف والابن الفاشل (`0.009`).",
          "هؤلاء الثلاثة بالترتيب في الجدول يشكّلون `Mating Pool` في `Slide 72`: `[3.1, 4, 0, 2.4, 4.8, 0]`، `[−1, 2, 2, 2.4, 2.4, 0]`، `[3.1, 4, 0, 6, 1.5, 3]`."
        ],
        whyOthersWrong: "• الاختيار (A): غلط لأن `0.033, 0.04, 0.024` هي قيم الآباء القدامى الثلاثة من الجيل `0`، متجاهلة تماماً الابنين المتفوقين `3.333` و `0.102`.\n• الاختيار (B): غلط لأن `0.033` أصغر من `0.04` (`0.040 > 0.033`)، لذلك يدخل `0.04` وليس `0.033`.\n• الاختيار (C): غلط لأنها أخذت الابن السيئ `0.009` (الأضعف في الجيل كله!) بدلاً من `0.04`."
      }
    },
    {
      num: 15,
      questionEn: "In Generation 2 (Slides 77–82), Mutant 3 is [3.1, 4, 0, 2.4, 2.4, 0]. What are its predicted output y' and fitness F(c)?",
      options: {
        A: "y' = 29.6, F(c) = 0.069",
        B: "y' = 47.25, F(c) = 0.318",
        C: "y' = 69.2, F(c) = 0.04",
        D: "y' = 42.8, F(c) = 0.77"
      },
      answer: "D",
      hintAr: {
        questionExplain: "السؤال مسألة حسابية مباشرة على الفرد السادس في الجيل التاني (`Slide 81`): مطلوب حساب قيمة التوقع `y'` ودالة الصلاحية `F(c)` لـ `Mutant 3 = [3.1, 4, 0, 2.4, 2.4, 0]`.",
        conceptClue: "لاحظ حاجة ذكية جداً: الكروموسوم ده هو نفسه `[3.1, 4, 0, 2.4, 4.8, 0]` اللي ناتجه `69.2`، بس الجين الخامس `w₅` اتقسم على `2` (نقص بمقدار `2.4`)! وبما إن معامل `w₅` هو `11`، يبقى `y'` هيقل بمقدار `11 × 2.4 = 26.4` عن `69.2`! احسب `69.2 − 26.4` وهتلاقي الناتج في ثانية!",
        watchOut: "بعد ما تطلع `y'` ما تنساش تحسب `error = |44.1 − y'|` وتقلبها `1 / error` عشان تتأكد إن الصلاحية مطابقة للاختيار."
      },
      whyEn: "Slide 81: y' = 4(3.1) − 2(4) + 7(0) + 5(2.4) + 11(2.4) + 0 = 12.4 − 8 + 0 + 12 + 26.4 + 0 = 42.8; error = |44.1 − 42.8| = 1.3; F(c) = 1 / 1.3 ≈ 0.77.",
      explanationAr: {
        questionExplain: "السؤال يختبر حساب قيمة التوقع `y'` ودالة الصلاحية `F(c)` للفرد السادس (`Mutant 3 = [3.1, 4, 0, 2.4, 2.4, 0]`) في جدول الجيل الثاني (`Slides 78 & 81`).",
        summary: "بالتعويض المباشر في معادلة النموذج الخطي ينتج `y' = 42.8` بخطأ صغير قدره `1.3` فقط عن `44.1`، وبالتالي `F(c) = 1 / 1.3 ≈ 0.77`، ليحتل المركز الثاني في الجيل الثاني!",
        details: [
          "الخطوة 1 — حساب التوقع بضرب الأوزان في `(4, −2, 7, 5, 11, 1)`: `y' = 4(3.1) − 2(4) + 7(0) + 5(2.4) + 11(2.4) + 1(0) = 12.4 − 8 + 0 + 12 + 26.4 + 0 = 42.8`.",
          "الخطوة 2 — حساب الخطأ المطلق والصلاحية: `error = |44.1 − 42.8| = 1.3`، وقيمة الصلاحية `F(c) = 1 / 1.3 = 0.7692 ≈ 0.77` كما ظهرت في `Slide 81`.",
          "الخطوة 3 — دلالة النتيجة في `Slide 82`: يدخل هذا الفرد ضمن أفضل `3` أفراد في الجيل الثاني بجانب `44.4` (`F = 3.333`) و `47.25` (`F ≈ 0.317`، وتُقرّب في `Slide 81` كـ `0.318`)، مما يثبت تقارب المجتمع نحو الهدف `44.1`."
        ],
        whyOthersWrong: "• الاختيار (A): غلط لأن `y' = 29.6` و `F = 0.069` هما ناتج `Mutant 1 = [3.1, 4, 0, 2.4, 1.2, 0]` في الجيل الثاني (حيث `w₅ = 1.2` وليس `2.4`).\n• الاختيار (B): غلط لأن `y' = 47.25` و `F = 1 / 3.15 ≈ 0.317` (تظهر مقربة في `Slide 81` كـ `0.318`) هما ناتج `Mutant 2 = [−1, 2, 2, 6, 0.75, 3]` في الجيل الثاني.\n• الاختيار (C): غلط لأن `y' = 69.2` و `F = 0.04` هما ناتج الأب `Old 1 = [3.1, 4, 0, 2.4, 4.8, 0]` قبل قسمة `w₅` على `2`."
      }
    },
    {
      num: 16,
      questionEn: "What is the exact sequence of GA steps repeated in every generation according to Slides 67, 80, and 86?",
      options: {
        A: "Population → Mutation → Crossover → Mating Pool → Fitness Value",
        B: "Population → Fitness Value → Mating Pool → Crossover → Mutation",
        C: "Population → Crossover → Fitness Value → Mutation → Mating Pool",
        D: "Mating Pool → Population → Mutation → Fitness Value → Crossover"
      },
      answer: "B",
      hintAr: {
        questionExplain: "السؤال بيسأل عن الترتيب المنطقي الدقيق لخطوات الجيل الواحد في الخوارزمية الجينية كما ظهرت في الشريط الأفقي بـ `Slides 67 & 80` وداخل حلقة `for` في كود `Slide 86`.",
        conceptClue: "فكّر بالمنطق: قبل ما تختار أفضل آباء (`Mating Pool`) لازم الأول تعرف جودة كل فرد (`Fitness Value`)؛ وبعد ما تختار الآباء بتعمل إيه بينهم الأول؟ بتزاوجهم (`Crossover`) عشان يطلعوا أبناء، وبعدين تعمل تغيير عشوائي بسيط (`Mutation`) على الأبناء!",
        watchOut: "اوعى تسبق `Mating Pool` قبل `Fitness Value` (إزاي هتختار الأفضل قبل ما تقيمهم؟) ولا تسبق `Mutation` قبل `Crossover`!"
      },
      whyEn: "Slides 67, 80 & 86: Population → Fitness Value (pop_fitness) → Mating Pool (select_mating_pool) → Crossover (crossover) → Mutation (mutation).",
      explanationAr: {
        questionExplain: "السؤال يراجع التسلسل القياسي لخطوات دورة الـ `GA` المتكررة في كل جيل كما جاءت في `Slides 67, 80` وفي حلقة التنفيذ ببايثون (`Slide 86`).",
        summary: "الترتيب الصحيح في كل جيل هو: `Population → Fitness Value → Mating Pool → Crossover → Mutation`، وهو نفسه ترتيب استدعاء الدوال في كود `Slide 86`.",
        details: [
          "أولاً نبدأ بالمجتمع الحالي (`Population`) من الحلول المرشحة، ثم نحسب قيمة الصلاحية لكل كروموسوم (`Fitness Value`) عبر الدالة `GARI.pop_fitness(new_population)`.",
          "ثانياً نختار أفضل الأفراد بناءً على قيم صلاحيتهم ليدخلوا حوض التزاوج (`Mating Pool`) عبر الدالة `GARI.select_mating_pool(new_population, qualities, num_parents_mating)`.",
          "ثالثاً نزاوج الآباء المختارين لتوليد الأبناء الجدد وتكوين الجيل التالي (`Crossover` عبر `GARI.crossover`)، وأخيراً نطبّق التعديل العشوائي (`Mutation` عبر `GARI.mutation`) ثم نعود للتقييم في الجيل التالي."
        ],
        whyOthersWrong: "• الاختيار (A): غلط لأنه يطبق الطفرة والتزاوج قبل حساب الصلاحية وقبل اختيار الآباء!\n• الاختيار (C): غلط لأنه يجري التزاوج قبل تقييم الصلاحية ويجعل اختيار حوض التزاوج آخر خطوة.\n• الاختيار (D): غلط لأن `Mating Pool` لا يمكن أن يسبق وجود `Population` وحساب `Fitness Value`."
      }
    },
    {
      num: 17,
      questionEn: "In the Python driver script (Slides 84–87), how many generations (iterations) are executed and what is the shape of new_population?",
      options: {
        A: "6 iterations; shape (10, 6)",
        B: "3 iterations; shape (6, 3)",
        C: "10 iterations; shape (6, 6)",
        D: "100 iterations; shape (3, 6)"
      },
      answer: "C",
      hintAr: {
        questionExplain: "السؤال بيختبر قراءتك للكود الرئيسي في بايثون (`Slides 84–87`): حلقة `for iteration in range(...)` بتلف كام جيل، والمصفوفة `new_population = numpy.zeros(...)` أبعادها `(rows, cols)` كام في كام؟",
        conceptClue: "افتكر أبعاد جدول الجيل `0`: عندنا `6` حلول (`sol_per_pop = 6`) وكل حل فيه `6` أوزان (`w₁..w₆`)، فمصفوفة المجتمع مربع مقاسه كام؟ وكمان افتكر الرقم اللي جوه `range(...)` في `Slide 86`!",
        watchOut: "ما تلخبطش بين عدد الآباء (`num_parents_mating = 3`، وهو عدد صفوف `parents`) وبين عدد صفوف `new_population`، ولا بين عدد التكرارات في الحلقة وحجم المجتمع!"
      },
      whyEn: "Slides 85–86: new_population = numpy.zeros((6, 6)) has shape (6, 6), and the GA loop runs 'for iteration in range(10):' (10 iterations).",
      explanationAr: {
        questionExplain: "السؤال يتحقق من التفاصيل البرمجية الدقيقة في الكود الرئيسي (`Slides 84–87`): عدد أجيال التشغيل (`iterations`) وشكل مصفوفة المجتمع `new_population`.",
        summary: "يشغّل الكود الخوارزمية لمدة `10` تكرارات/أجيال (`for iteration in range(10):`)، وتكون مصفوفة المجتمع `new_population` بأبعاد `(6, 6)` أي `6` كروموسومات في `6` جينات.",
        details: [
          "في `Slide 85`: السطر `new_population = numpy.zeros((6, 6))` ينشئ مصفوفة ثنائية الأبعاد ذات `6` صفوف (عدد الحلول `sol_per_pop = 6`) و `6` أعمدة (الأوزان الستة `w₁..w₆`).",
          "في `Slide 86`: السطر `for iteration in range(10):` يكرر دورة التقييم والاختيار والتزاوج والطفرة `10` مرات متتالية (`iteration = 0, 1, ..., 9`).",
          "بينما المصفوفة `parents` فقط (وليست `new_population`) هي التي يكون شكلها `(3, 6)` لأن `num_parents_mating = 3`."
        ],
        whyOthersWrong: "• الاختيار (A): غلط لأنه عكس عدد التكرارات (`10`) مع عدد الصفوف (`6`).\n• الاختيار (B): غلط لأن `3` هو عدد الآباء وليس عدد التكرارات، وعدد الأعمدة `6` جينات وليس `3`.\n• الاختيار (D): غلط لأن الكود يستخدم `range(10)` لا `range(100)`، والشكل `(3, 6)` يخص `parents` وليس `new_population`."
      }
    },
    {
      num: 18,
      questionEn: "In GARI.select_mating_pool (Slide 88, line 20), what is the purpose of the line 'qualities[max_qual_idx] = -1'?",
      options: {
        A: "Prevent picking the same top parent twice",
        B: "Delete that chromosome permanently from the population",
        C: "Mutate the best parent’s fitness into a negative error",
        D: "Terminate the selection loop after picking one parent"
      },
      answer: "A",
      hintAr: {
        questionExplain: "سؤال تتبع كود ذكي من `Slide 88` (السطر `20` في دالة `select_mating_pool`): ليه المبرمج بعد ما لقى أعلى صلاحية `max_qual_idx` ونسخ الكروموسوم لمصفوفة `parents`، كتب السطر `qualities[max_qual_idx] = -1`؟",
        conceptClue: "تخيّل لو شلنا السطر ده! في اللفة التانية بتاعة `for parent_num in range(num_parents):` الدالة هتستدعي `numpy.max(qualities)` تاني — هتلاقي مين أكبر رقم؟ نفس الكروموسوم الأولاني بالظبط! طب ليه اختار القيمة `−1` تحديداً مش `+1`؟ لأن كل قيم `F(c) = 1 / |err|` دايماً موجبة!",
        watchOut: "السطر ده بيعدّل مصفوفة `qualities` مش مصفوفة `pop`، وكمان مفيش `break` في الكود — فاستبعد الاختيارات اللي بتتكلم عن حذف من `pop` أو إيقاف اللوب!"
      },
      whyEn: "Slide 88 lines 16–20: Since all fitness values F(c) = 1/|err| are positive, setting qualities[max_qual_idx] = -1 marks that parent as already chosen so numpy.max() selects the next best parent.",
      explanationAr: {
        questionExplain: "السؤال يشرح سطراً جوهرياً في دالة `select_mating_pool` بـ `Slide 88`: ما الغرض البرمجي من تعيين `qualities[max_qual_idx] = -1` بعد نسخ الفرد الأفضل إلى `parents`؟",
        summary: "بما أن جميع قيم الصلاحية الحقيقية موجبة (`> 0`)، فإن وضع `-1` مكان صلاحية الفرد المختار يمنع `numpy.max(qualities)` من اختياره مرة أخرى في اللفة التالية، فتختار اللفة التالية ثاني وثالث أفضل أب.",
        details: [
          "الدالة تستخدم حلقة `for parent_num in range(num_parents):` لاختيار أفضل `3` آباء واحداً تلو الآخر دون الحاجة لفرز المصفوفة بالكامل.",
          "في اللفة الأولى يجد السطر `numpy.where(qualities == numpy.max(qualities))` فهرس أعلى صلاحية وينسخ صفه الكامل إلى `parents[0, :]`، ثم يضع `-1` في موضع هذا الفرد داخل مصفوفة `qualities`.",
          "لأن دالة الصلاحية `1 / |44.1 − y'|` تعطي دائماً قيماً موجبة تماماً، تكون القيمة `-1` أصغر من كل القيم المتبقية، فتضمن اختيار ثاني أفضل ثم ثالث أفضل كروموسوم في اللفات التالية دون تكرار."
        ],
        whyOthersWrong: "• الاختيار (B): غلط لأن السطر يعدّل مصفوفة `qualities` فقط ولا يحذف أي صف من مصفوفة `pop`.\n• الاختيار (C): غلط لأن هذه الخطوة جزء من عملية الاختيار (`Selection`) وليست طفرة (`Mutation`)، ولا تغيّر جينات الأب.\n• الاختيار (D): غلط لأن وضع `-1` لا يوقف الحلقة (`no break`)، بل يسمح للحلقة بالاستمرار لاختيار كل الـ `num_parents` آباء."
      }
    },
    {
      num: 19,
      questionEn: "In GARI.crossover (Slide 88, lines 26–32), what do the lines 'new_population[0:parents.shape[0], :] = parents' and 'new_population[3, 0:3] = parents[0, 0:3]; new_population[3, 3:] = parents[1, 3:]' do?",
      options: {
        A: "Discard all 3 parents and fill all 6 rows randomly",
        B: "Keep 3 parents in rows 0–2; cross P0 & P1 into row 3",
        C: "Average every gene of parent 0 and parent 1 across columns",
        D: "Copy only Gene 3 from parent 0 into output row 3"
      },
      answer: "B",
      hintAr: {
        questionExplain: "السؤال بيختبر فهمك لشرائح `NumPy` (`Slicing`) في دالة `crossover` في `Slide 88`: إيه اللي بيعمله السطر `new_population[0:parents.shape[0], :] = parents`، وإيه اللي بيعمله `0:3` و `3:` في الصف رقم `3`؟",
        conceptClue: "افتكر قواعد الـ `Slicing` في بايثون: `0:3` معناها الفهارس `0, 1, 2` (أول `3` عناصر، لأن النهاية `3` غير شاملة)، و `3:` معناها من الفهرس `3` لحد الآخر (`3, 4, 5` يعني آخر `3` عناصر). و `parents.shape[0]` بتساوي `3` (عدد الآباء)!",
        watchOut: "اوعى تفتكر `0:3` بتشمل العنصر الرابع (فهرس `3`)، ولا تفتكر إن `crossover` بتمسح الآباء القدام — بالعكس ده أول سطر فيها بينسخ الآباء القدام نصاً!"
      },
      whyEn: "Slide 88 lines 26–28: Rows 0–2 store the 3 previous best parents (elitism), while row 3 receives genes 0..2 from parents[0] and genes 3..5 from parents[1].",
      explanationAr: {
        questionExplain: "السؤال يختبر ترجمة سطور التقطيع (`NumPy Slicing`) داخل دالة `GARI.crossover` في `Slide 88` إلى معناها الخوارزمي في الخوارزمية الجينية.",
        summary: "ينسخ السطر الأول الآباء الثلاثة الأفضل كما هم إلى الصفوف `0–2` (تطبيقاً للـ `Elitism`)، ثم يبني الصف `3` (الابن الأول) بأخذ أول `3` جينات (`0:3`) من الأب `0` وآخر `3` جينات (`3:`) من الأب `1`.",
        details: [
          "بما أن `parents.shape[0] = 3`، فإن `new_population[0:3, :] = parents` يملأ الصفوف `0, 1, 2` بالآباء القدامى الثلاثة دون تغيير (`#Previous parents (best elements)`).",
          "في بايثون، الشريحة `0:3` تعني الأعمدة `0, 1, 2` (أول `3` جينات `w₁, w₂, w₃`)، والشريحة `3:` تعني الأعمدة `3, 4, 5` (آخر `3` جينات `w₄, w₅, w₆`).",
          "وبالمثل تملأ السطور `29–32` الصف `4` من `(parents[1], parents[2])` والصف `5` من `(parents[2], parents[0])` لتكوين مجتمع كامل من `6` أفراد."
        ],
        whyOthersWrong: "• الاختيار (A): غلط تماماً لأن الكود يحفظ الآباء القدامى في أول `3` صفوف ولا يملأ المصفوفة بأرقام عشوائية.\n• الاختيار (C): غلط لأن العملية تقطيع ودمج (`Single-Point Crossover`) وليست حساب متوسط حسابي (`Averaging`).\n• الاختيار (D): غلط لأن `0:3` و `3:` تنسخان جميع الجينات الستة (ثلاثة من كل أب) وليس الجين الثالث فقط."
      }
    },
    {
      num: 20,
      questionEn: "What subtle difference exists in Slide 88's GARI.mutation(population) code ('population[idx, 4] = population[idx, 4]/3') compared to the visual walkthrough slides (Slides 58–78)?",
      options: {
        A: "Python mutates index 0 (first gene) instead of index 4",
        B: "Python skips mutation entirely and fills rows with zeros",
        C: "Python multiplies index 4 by 3 instead of dividing it",
        D: "Python divides index 4 by 3 (slides divided offspring by 2)"
      },
      answer: "D",
      hintAr: {
        questionExplain: "سؤال دقة ملاحظة ومقارنة بين الكود في `Slide 88` وبين الشرح البصري في `Slides 58–78`: إيه الفرق الدقيق في سطر الطفرة `population[idx, 4] = population[idx, 4]/3` في دالة `GARI.mutation`؟",
        conceptClue: "قارن حاجتين بين `Slide 58` و `Slide 88`: أولاً، الكود بيقسم على كام (`/3` vs `/2`)؟ وثانياً، الحلقة `for idx in range(population.shape[0]):` بتبدأ من `0` لحد `6` (يعني كل صفوف `population`) ولا من `3` لحد `6` بس؟",
        watchOut: "الاتنين بيعدّلوا نفس الجين بالظبط (`index 4` = الجين الخامس `w₅`)، والاتنين بيستخدموا عملية قسمة مش ضرب — فالاختلاف في رقم المقسوم عليه ونطاق الصفوف!"
      },
      whyEn: "Slide 88 lines 36–39 loop over all rows in range(population.shape[0]) and execute population[idx, 4] = population[idx, 4]/3, whereas Slides 58–78 divided gene index 4 by 2 on the 3 offspring.",
      explanationAr: {
        questionExplain: "السؤال يختبر انتباهك للتفاصيل البرمجية في `Slide 88` (`GARI.mutation`) ومقارنتها بالخطوات اليدوية المشروحة بصرياً في `Slides 58–78`.",
        summary: "في كود `Slide 88` تقسم الدالة الجين الخامس (`index 4`) على `3` لجميع صفوف `population` (`range(population.shape[0])`)، بينما كانت السلايدز البصرية تقسمه على `2` للأبناء الثلاثة الجدد فقط.",
        details: [
          "السطور `36–39` في `Slide 88` حرفياً:\n`def mutation(population):`\n`    for idx in range(population.shape[0]):`\n`        population[idx, 4] = population[idx, 4]/3`\n`    return population`",
          "لاحظ أن الموضع المعدَّل واحد في الحالتين وهو العمود ذو الفهرس `4` (أي الجين الخامس `Gene 4 = w₅`).",
          "الفرق الأول: القسمة في الكود على `3` بينما في السلايدز البصرية على `2`. الفرق الثاني: الحلقة في الكود تمر على كل الصفوف الـ `6` (`0..5`) بينما في السلايدز البصرية طُبقت الطفرة على الأبناء الجدد الثلاثة فقط مع إبقاء الآباء القدامى دون تغيير."
        ],
        whyOthersWrong: "• الاختيار (A): غلط لأن الكود يعدّل الفهرس `4` (`Gene 4`) نفسه وليس `Gene 0`.\n• الاختيار (B): غلط لأن الدالة تنفّذ التعديل بالفعل وتُرجع `population` المعدَّلة وليس أصفاراً.\n• الاختيار (C): غلط لأن العملية في الكود هي القسمة `/3` وليست الضرب `*3`."
      }
    }
  ]],
  problems: [
    {
      "id": "ail3-p1",
      "kind": "notebook",
      "slideRef": "Lecture 03 · Slides 37–51",
      "shortLabelAr": "الجيل 0 وتجمع التزاوج",
      "titleEn": "Problem 1: Generation 0 — Fitness Evaluation & Top-3 Mating Pool",
      "titleAr": "المسألة 1: تقييم الجيل المبدئي (Generation 0) واختيار أفضل 3 آباء لتجمع التزاوج",
      "givenEn": "Linear ML model y' = w₁x₁ + w₂x₂ + w₃x₃ + w₄x₄ + w₅x₅ + w₆x₆ with input sample X = (4, −2, 7, 5, 11, 1) and target output y = 44.1. Initial population has 6 chromosomes (6 weights each). Fitness function is F(c) = 1 / |y − y'| and number of mating parents = 3.",
      "requiredEn": "Compute y', absolute error |y − y'|, and fitness F(c) for all 6 solutions, then select the top 3 parents for the Mating Pool.",
      "dataBlocks": [
        {
          "type": "table",
          "headers": [
            "Solution",
            "w₁",
            "w₂",
            "w₃",
            "w₄",
            "w₅",
            "w₆",
            "y'",
            "|y − y'|",
            "F(c)",
            "Mating Pool"
          ],
          "rows": [
            [
              "Sol 1",
              "2.4",
              "0.7",
              "8",
              "-2",
              "5",
              "1.1",
              "110.3",
              "66.2",
              "0.015",
              "No"
            ],
            [
              "Sol 2",
              "-0.4",
              "2.7",
              "5",
              "-1",
              "7",
              "0.1",
              "100.1",
              "56.0",
              "0.018",
              "No"
            ],
            [
              "Sol 3 ★",
              "-1",
              "2",
              "2",
              "-3",
              "2",
              "0.9",
              "13.9",
              "30.2",
              "0.033",
              "Yes (P1)"
            ],
            [
              "Sol 4",
              "4",
              "7",
              "12",
              "6.1",
              "1.4",
              "-4",
              "127.9",
              "83.8",
              "0.012",
              "No"
            ],
            [
              "Sol 5 ★",
              "3.1",
              "4",
              "0",
              "2.4",
              "4.8",
              "0",
              "69.2",
              "25.1",
              "0.040",
              "Yes (P2)"
            ],
            [
              "Sol 6 ★",
              "-2",
              "3",
              "-7",
              "6",
              "3",
              "3",
              "3.0",
              "41.1",
              "0.024",
              "Yes (P3)"
            ]
          ]
        }
      ],
      "formulas": [
        {
          "labelEn": "Predicted Output & Fitness Function (Slides 27 & 40)",
          "math": "y' = 4w₁ − 2w₂ + 7w₃ + 5w₄ + 11w₅ + w₆,    F(c) = 1 / |44.1 − y'|",
          "latex": "y' = 4w_1 - 2w_2 + 7w_3 + 5w_4 + 11w_5 + w_6, \\qquad F(c) = \\frac{1}{|44.1 - y'|}",
          "noteAr": "أخذ المقلوب يحوّل الخطأ الأصغر إلى صلاحية أكبر (كلما زادت F(c) كان الحل أفضل)."
        }
      ],
      "examSteps": [
        {
          "titleEn": "Step 1: Evaluate Sol 1 (Detailed Sample Calculation)",
          "textEn": "Substitute weights [2.4, 0.7, 8, −2, 5, 1.1] into y' and F(c):",
          "math": "y' = 4(2.4) − 2(0.7) + 7(8) + 5(−2) + 11(5) + 1(1.1) = 9.6 − 1.4 + 56 − 10 + 55 + 1.1 = 110.3",
          "latex": "y'_1 = 110.3, \\quad |44.1 - 110.3| = 66.2 \\implies F_1 = \\frac{1}{66.2} = 0.015"
        },
        {
          "titleEn": "Step 2: Evaluate Remaining Solutions (Sol 2 to Sol 6)",
          "textEn": "Apply the exact same dot product to Solutions 2–6:",
          "math": "F₂ = 1/56.0 = 0.018,  F₃ = 1/30.2 = 0.033,  F₄ = 1/83.8 = 0.012,  F₅ = 1/25.1 = 0.0398 ≈ 0.04,  F₆ = 1/41.1 = 0.024",
          "latex": "F_2 = 0.018,\\; F_3 = 0.033,\\; F_4 = 0.012,\\; F_5 = 0.0398 \\approx 0.04,\\; F_6 = 0.024"
        },
        {
          "titleEn": "Step 3: Rank and Select Top 3 Parents for Mating Pool",
          "textEn": "Sort fitness values descending: 0.04 (Sol 5) > 0.033 (Sol 3) > 0.024 (Sol 6) > 0.018 > 0.015 > 0.012.",
          "math": "Mating Pool = {Sol 3, Sol 5, Sol 6}",
          "latex": "\\text{Mating Pool} = \\{\\text{Sol 3}\\;(0.033),\\; \\text{Sol 5}\\;(0.040),\\; \\text{Sol 6}\\;(0.024)\\}"
        }
      ],
      "finalAnswerEn": "Best in Gen 0: Sol 5 (y' = 69.2, F = 0.04). Selected Mating Pool: Sol 3 (P1), Sol 5 (P2), Sol 6 (P3).",
      "finalAnswerAr": "أفضل حل في الجيل المبدئي هو `Sol 5` بصلاحية `0.04`، وأفضل 3 آباء لتجمع التزاوج هم `Sol 3` و `Sol 5` و `Sol 6`.",
      "explanationAr": {
        "overview": "المسألة دي هي أساس المحاضرة الثالثة: بنعوّض بأوزان كل كروموسوم في المعادلة الخطية، نحسب الفرق المطلق عن `44.1`، نقلبه عشان نجيب الصلاحية، وبعدين نختار أعلى `3` أفراد.",
        "steps": [
          "اضرب كل صف أوزان في متجه المدخلات `(4, −2, 7, 5, 11, 1)` واجمع النواتج لتحصل على `y'`.",
          "احسب الخطأ المطلق `|44.1 − y'|` واقسم `1` عليه للحصول على الصلاحية `F(c)`.",
          "رتّب الصلاحيات تنازلياً واختار أعلى `3` حلول (`Sol 5`, `Sol 3`, `Sol 6`) لتكوين تجمع التزاوج (`Mating Pool`)."
        ],
        "examTip": "خلي بالك من الإشارات السالبة عند الضرب في `x₂ = −2`! أي غلطة إشارة واحدة تغيّر `y'` وترتيب الـ `Mating Pool` بالكامل."
      }
    },
    {
      "id": "ail3-p2",
      "kind": "notebook",
      "slideRef": "Lecture 03 · Slides 52–72",
      "shortLabelAr": "الجيل 1 (تزاوج + طفرة)",
      "titleEn": "Problem 2: Generation 1 — Midpoint Crossover, Mutation (Gene 4 ÷ 2) & New Fitness",
      "titleAr": "المسألة 2: إنتاج الجيل الأول (التزاوج المنتصفي + طفرة الجين الخامس + التقييم)",
      "givenEn": "Using the Generation 0 Mating Pool: P1 = [−1, 2, 2, −3, 2, 0.9], P2 = [3.1, 4, 0, 2.4, 4.8, 0], P3 = [−2, 3, −7, 6, 3, 3]. Apply single-point midpoint crossover (first 3 genes + last 3 genes) on pairs (P1×P2), (P2×P3), (P3×P1), mutate each new offspring by dividing Gene 4 (index 4, 5th gene) by 2, and keep the 3 old parents (elitism).",
      "requiredEn": "Produce the 3 mutated offspring, evaluate all 6 Generation 1 chromosomes, and pick the Generation 2 Mating Pool.",
      "dataBlocks": [
        {
          "type": "table",
          "headers": [
            "Individual",
            "Chromosome (w₁..w₆)",
            "y'",
            "|44.1 − y'|",
            "F(c)",
            "Gen 2 Pool"
          ],
          "rows": [
            [
              "Old 1 (P1)",
              "[-1, 2, 2, -3, 2, 0.9]",
              "13.9",
              "30.2",
              "0.033",
              "No"
            ],
            [
              "Old 2 (P2) ★",
              "[3.1, 4, 0, 2.4, 4.8, 0]",
              "69.2",
              "25.1",
              "0.040",
              "Yes"
            ],
            [
              "Old 3 (P3)",
              "[-2, 3, -7, 6, 3, 3]",
              "3.0",
              "41.1",
              "0.024",
              "No"
            ],
            [
              "New 1 ★",
              "[-1, 2, 2, 2.4, 2.4, 0]",
              "44.4",
              "0.3",
              "3.333",
              "Yes (Best!)"
            ],
            [
              "New 2 ★",
              "[3.1, 4, 0, 6, 1.5, 3]",
              "53.9",
              "9.8",
              "0.102",
              "Yes"
            ],
            [
              "New 3",
              "[-2, 3, -7, -3, 1, 0.9]",
              "-66.1",
              "110.2",
              "0.009",
              "No (Worse)"
            ]
          ]
        }
      ],
      "formulas": [
        {
          "labelEn": "Midpoint Crossover (3+3) & Gene-4 Mutation",
          "math": "Offspring = [ParentA[0:3], ParentB[3:6]],    Mutant[4] = Offspring[4] / 2",
          "latex": "\\text{Offspring} = [P_A(0:3),\\; P_B(3:6)], \\qquad \\text{Mutant}[4] = \\frac{\\text{Offspring}[4]}{2}",
          "noteAr": "في السلايدز بنقسّم الجين رقم 5 (فهرس 4) على 2 لكل ابن جديد، وبنحتفظ بالآباء الـ 3 القدامى عشان نمنع تدهور الحل."
        }
      ],
      "examSteps": [
        {
          "titleEn": "Step 1: Midpoint Crossover on All 3 Pairs",
          "textEn": "Combine first 3 genes of first parent with last 3 genes of second parent:",
          "math": "C1 (P1×P2) = [−1, 2, 2 | 2.4, 4.8, 0];   C2 (P2×P3) = [3.1, 4, 0 | 6, 3, 3];   C3 (P3×P1) = [−2, 3, −7 | −3, 2, 0.9]",
          "latex": "C_1 = [-1, 2, 2, 2.4, 4.8, 0],\\; C_2 = [3.1, 4, 0, 6, 3, 3],\\; C_3 = [-2, 3, -7, -3, 2, 0.9]"
        },
        {
          "titleEn": "Step 2: Apply Mutation (Divide Gene 4 / 5th Gene by 2)",
          "textEn": "Mutate index 4 on each offspring:",
          "math": "New 1: 4.8/2 = 2.4 → [−1, 2, 2, 2.4, 2.4, 0];   New 2: 3/2 = 1.5 → [3.1, 4, 0, 6, 1.5, 3];   New 3: 2/2 = 1 → [−2, 3, −7, −3, 1, 0.9]",
          "latex": "\\text{New 1}: w_5=2.4,\\quad \\text{New 2}: w_5=1.5,\\quad \\text{New 3}: w_5=1.0"
        },
        {
          "titleEn": "Step 3: Evaluate New Offspring & Select Next Mating Pool",
          "textEn": "Compute y' and F(c) for New 1, New 2, and New 3:",
          "math": "New 1: y' = −4−4+14+12+26.4+0 = 44.4 → F = 1/0.3 = 3.333;   New 2: y' = 53.9 → F = 0.102;   New 3: y' = −66.1 → F = 0.009",
          "latex": "F(\\text{New 1}) = \\frac{1}{0.3} = 3.333,\\quad F(\\text{New 2}) = \\frac{1}{9.8} = 0.102,\\quad F(\\text{New 3}) = \\frac{1}{110.2} = 0.009"
        }
      ],
      "finalAnswerEn": "Best jumps from F = 0.04 to F = 3.333 (New 1, y' = 44.4). Gen 2 Mating Pool = {Old 2 (0.04), New 1 (3.333), New 2 (0.102)}.",
      "finalAnswerAr": "قفزت أعلى صلاحية من `0.04` إلى `3.333` عند `New 1` (`y' = 44.4` بخطأ `0.3` فقط)، بينما `New 3` ساءت نتيجته (`F = 0.009`) مما يثبت أهمية الاحتفاظ بالآباء القدامى.",
      "explanationAr": {
        "overview": "هنا بنشوف قوة التزاوج والطفرة عملياً: في جيل واحد فقط نزل الخطأ من `25.1` إلى `0.3`! لكن لاحظ كمان إن `New 3` طلع أسوأ بكثير (`−66.1`)، وعشان كده بنسيب الآباء الـ 3 القدامى جوه المجتمع.",
        "steps": [
          "اعمل التزاوج الدائري: `P1×P2` و `P2×P3` و `P3×P1` بأخذ أول `3` جينات من الأب الأول وآخر `3` من الأب الثاني.",
          "طبّق الطفرة بقسمة الجين الخامس (الفهرس `4`) على `2` في الأبناء الجدد فقط.",
          "قيّم الـ 6 أفراد (3 قدامى + 3 جدد) واختار أعلى `3` صلاحيات (`3.333` و `0.102` و `0.040`)."
        ],
        "examTip": "انتبه: في الشرح البصري الطفرة بتقسم الجين الخامس على `2`، بينما في كود البايثون `GARI.mutation` بتقسمه على `3` — احفظ الفرق ده عشان بييجي في الاختياري!"
      }
    },
    {
      "id": "ail3-p3",
      "kind": "notebook",
      "slideRef": "Lecture 03 · Slides 73–83",
      "shortLabelAr": "الجيل 2 وتتبع التحسّن",
      "titleEn": "Problem 3: Generation 2 — Second Cycle Evolution & Convergence Analysis",
      "titleAr": "المسألة 3: حساب الجيل الثاني (Generation 2) وتتبع تقارب الحلول",
      "givenEn": "Generation 2 Mating Pool: P1 = [3.1, 4, 0, 2.4, 4.8, 0] (F=0.04), P2 = [−1, 2, 2, 2.4, 2.4, 0] (F=3.333), P3 = [3.1, 4, 0, 6, 1.5, 3] (F=0.102). Repeat 3+3 midpoint crossover on (P1×P2), (P2×P3), (P3×P1) and divide Gene 4 by 2.",
      "requiredEn": "Calculate the 3 new mutated individuals of Generation 2, evaluate their fitness, and identify the top 3 individuals for Generation 3.",
      "dataBlocks": [
        {
          "type": "table",
          "headers": [
            "Individual",
            "Chromosome (w₁..w₆)",
            "y'",
            "|44.1 − y'|",
            "F(c)",
            "Selected"
          ],
          "rows": [
            [
              "Old 1 (P1)",
              "[3.1, 4, 0, 2.4, 4.8, 0]",
              "69.2",
              "25.1",
              "0.040",
              "No"
            ],
            [
              "Old 2 (P2) ★",
              "[-1, 2, 2, 2.4, 2.4, 0]",
              "44.4",
              "0.3",
              "3.333",
              "Yes (#1)"
            ],
            [
              "Old 3 (P3)",
              "[3.1, 4, 0, 6, 1.5, 3]",
              "53.9",
              "9.8",
              "0.102",
              "No"
            ],
            [
              "New 1",
              "[3.1, 4, 0, 2.4, 1.2, 0]",
              "29.6",
              "14.5",
              "0.069",
              "No"
            ],
            [
              "New 2 ★",
              "[-1, 2, 2, 6, 0.75, 3]",
              "47.25",
              "3.15",
              "0.317",
              "Yes (#3)"
            ],
            [
              "New 3 ★",
              "[3.1, 4, 0, 2.4, 2.4, 0]",
              "42.8",
              "1.3",
              "0.770",
              "Yes (#2)"
            ]
          ]
        }
      ],
      "formulas": [
        {
          "labelEn": "Generation 2 New Offspring Evaluation",
          "math": "New 3 = [3.1, 4, 0, 2.4, 4.8/2, 0] → y' = 42.8,  F = 1 / |44.1 − 42.8| = 1 / 1.3 ≈ 0.77",
          "latex": "y'_{\\text{New3}} = 12.4 - 8 + 0 + 12 + 26.4 + 0 = 42.8 \\implies F = \\frac{1}{1.3} \\approx 0.77",
          "noteAr": "لاحظ ارتفاع متوسط جودة المجتمع كله في الجيل الثاني وظهور حلّين قويين جداً (`0.77` و `0.317`) بجوار الأفضل (`3.333`)."
        }
      ],
      "examSteps": [
        {
          "titleEn": "Step 1: Midpoint Crossover + Gene-4 Mutation (÷2)",
          "textEn": "Form the 3 pairs and divide index 4 by 2:",
          "math": "New 1 (P1×P2): [3.1, 4, 0, 2.4, 2.4/2=1.2, 0];   New 2 (P2×P3): [−1, 2, 2, 6, 1.5/2=0.75, 3];   New 3 (P3×P1): [3.1, 4, 0, 2.4, 4.8/2=2.4, 0]",
          "latex": "\\text{New 1}: w_5=1.2,\\quad \\text{New 2}: w_5=0.75,\\quad \\text{New 3}: w_5=2.4"
        },
        {
          "titleEn": "Step 2: Compute y' and Fitness F(c)",
          "textEn": "Evaluate each mutated child against target y = 44.1:",
          "math": "New 1: y' = 29.6 (F = 0.069);   New 2: y' = 47.25 (F = 1/3.15 = 0.317 ≈ 0.318);   New 3: y' = 42.8 (F = 1/1.3 = 0.77)",
          "latex": "F_1 = 0.069,\\quad F_2 = 0.317\\;(0.318),\\quad F_3 = 0.77"
        },
        {
          "titleEn": "Step 3: Select Next Mating Pool",
          "textEn": "Top 3 fitness values in Generation 2 are 3.333 (Old 2), 0.77 (New 3), and 0.317 (New 2).",
          "math": "Gen 3 Mating Pool = {Old 2 (3.333), New 3 (0.77), New 2 (0.317)}",
          "latex": "\\text{Top 3} = \\{3.333,\\; 0.770,\\; 0.317\\}"
        }
      ],
      "finalAnswerEn": "Gen 2 top 3 fitness scores rise to 3.333, 0.77, and 0.317 (0.318 in slide), showing clear convergence toward y = 44.1.",
      "finalAnswerAr": "أفضل 3 أفراد للجيل الثالث هم `Old 2 (3.333)` و `New 3 (0.77)` و `New 2 (0.317)` — مما يوضح تقارب المجتمع كله تدريجياً نحو الهدف `44.1`.",
      "explanationAr": {
        "overview": "الجيل الثاني يوضح فكرة التقارب (`Convergence`): في الجيل الأول كان عندنا حل واحد بس ممتاز (`3.333`) والباقي ضعيف (`0.102, 0.04`)، أما في الجيل الثاني فأصبح الثلاثة الكبار كلهم ممتازين (`3.333, 0.77, 0.317`).",
        "steps": [
          "لاحظ إن `P3` و `P1` يشتركان في نفس الـ 3 جينات الأولى `[3.1, 4, 0]`، فلما زوجنا `P3×P1` وقسمنا `4.8/2 = 2.4` طلع `New 3` بقيمة قريبة جداً من الهدف (`42.8`).",
          "احسب `New 2` بدقة: `4(−1) − 2(2) + 7(2) + 5(6) + 11(0.75) + 1(3) = −4 − 4 + 14 + 30 + 8.25 + 3 = 47.25`."
        ],
        "examTip": "تأكد دائماً إن أعلى فرد من الجيل السابق (`3.333`) لا يزال محفوظاً ضمن الـ `3` الكبار في الجيل التالي بفضل الـ `Elitism`."
      }
    }
  ]
});
