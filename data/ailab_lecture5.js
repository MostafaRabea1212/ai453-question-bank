window.AILAB_LECTURES.push({
  id: 5,
  number: 5,
  titleEn: "Fitness Evaluation and Selection",
  titleAr: "تقييم الصلاحية وطرق الاختيار في الخوارزميات الجينية",
  subtitleAr: "عمليات GA السبع، تقييم الصلاحية ومثال الرسم البياني، اختيار عجلة الروليت وعيوبها، اختيار البطولة، اختيار الحالة المستقرة، والنخبوية (Elitism)",
  summarySections: [
    {
      id: "ail5-ops",
      titleEn: "Important GA Operations, Selection & Breeding",
      slideRef: "Lecture 5 · Slides 1–5",
      blocks: [
        {
          type: "list",
          ordered: true,
          titleEn: "Seven Important Genetic Algorithm Operations:",
          items: [
            "Encoding",
            "Fitness Evaluation and Selection (Focus of Lecture 5)",
            "Mating pool",
            "Crossover",
            "Mutation",
            "Inversion",
            "Convergence test"
          ]
        },
        {
          type: "definition",
          titleEn: "GA Selection",
          textEn: "After deciding an encoding scheme, the second important decision is how to perform selection from a population—choosing which individuals will create offspring for the next generation and how many offspring each will create. Its purpose is to emphasize the fittest individuals in hopes that their offspring will have even higher fitness."
        },
        {
          type: "list",
          ordered: true,
          titleEn: "Selection Operation — Breeding in GA (Generating a New Population):",
          items: [
            "Create a mating pool",
            "Select a pair",
            "Reproduce"
          ]
        }
      ],
      detailExplainAr: {
        summary: "المحاضرة الخامسة بتركّز على ثاني أهم عملية بعد التشفير في الخوارزميات الجينية (`GA`) وهي تقييم الصلاحية والاختيار (`Fitness Evaluation and Selection`)، واللي بتحدد مين الأفراد اللي هيتكاثروا ويكوّنوا الجيل الجديد.",
        points: [
          "العمليات السبع المهمة في الـ `GA` بالترتيب في السلايدز هي: `1. Encoding`، `2. Fitness Evaluation and Selection`، `3. Mating pool`، `4. Crossover`، `5. Mutation`، `6. Inversion`، `7. Convergence test`.",
          "عملية الاختيار (`Selection`) بتجاوب على سؤالين أساسيين: أنهي أفراد من الجيل الحالي هيدخلوا ينتجوا أبناء للجيل الجاي؟ وكل فرد هيطلع منه كام ابن؟",
          "الهدف الجوهري للاختيار هو إبراز وتمييز الأفراد الأعلى صلاحية (`Fittest individuals`) على أمل إن أبناءهم بعد التزاوج يكونوا أعلى صلاحية منهم.",
          "عملية التكاثر (`Breeding in GA`) لتوليد مجتمع جديد بتمشي في `3` خطوات ثابتة: (1) تكوين حوض التزاوج (`Create a mating pool`)، (2) اختيار زوج من الآباء (`Select a pair`)، (3) التكاثر (`Reproduce`)."
        ],
        examTip: "احفظ الـ `7` عمليات المهمة في الـ `GA` (وخصوصاً إن `Inversion` و `Mating pool` و `Convergence test` موجودين في القائمة!) واحفظ خطوات الـ `Breeding` الثلاثة بالترتيب."
      }
    },
    {
      id: "ail5-fitness",
      titleEn: "Fitness Evaluation, Graph Example & Selection Schemes Overview",
      slideRef: "Lecture 5 · Slides 6–9",
      blocks: [
        {
          type: "list",
          titleEn: "Why Fitness Evaluation & Biological Selection Are Needed:",
          items: [
            "In GA, the next generation should move toward the (global) optimum solution; random population generation is not a wise strategy.",
            "A better strategy follows the biological process of Selection, which involves: (1) Survival of the fittest, and (2) Struggle for the existence.",
            "Fitness evaluation evaluates the survivability of each individual in the current population."
          ]
        },
        {
          type: "list",
          titleEn: "How to Evaluate Fitness (Single vs. Multi-Objective):",
          items: [
            "Simplest strategy: use the value(s) of the objective function(s).",
            "Simple when there is a single objective function.",
            "Needs different treatment when there are two or more objective functions because: (a) they may be in different scales, and (b) all of them may not have the same significance level in the fitness calculation."
          ]
        },
        {
          type: "diagram",
          titleEn: "Weighted Graph Example (Slide 8 — Nodes A–F with Edge Weights)",
          svg: `<svg viewBox="0 0 640 250" width="620" height="245" xmlns="http://www.w3.org/2000/svg" font-family="Inter, sans-serif">
            <g stroke="#475569" stroke-width="2.4">
              <line x1="150" y1="45" x2="340" y2="45"/>
              <line x1="150" y1="45" x2="75" y2="125"/>
              <line x1="150" y1="45" x2="235" y2="125"/>
              <line x1="75" y1="125" x2="235" y2="125"/>
              <line x1="75" y1="125" x2="150" y2="210"/>
              <line x1="235" y1="125" x2="150" y2="210"/>
              <line x1="235" y1="125" x2="340" y2="45"/>
              <line x1="235" y1="125" x2="340" y2="210"/>
              <line x1="150" y1="210" x2="340" y2="210"/>
              <line x1="340" y1="45" x2="340" y2="210"/>
            </g>
            <g fill="currentColor" font-size="13.5" font-weight="800" text-anchor="middle">
              <text x="245" y="36">3</text>
              <text x="98" y="80">1</text>
              <text x="206" y="82">6</text>
              <text x="155" y="117">2</text>
              <text x="98" y="178">4</text>
              <text x="180" y="164">5</text>
              <text x="298" y="96">2</text>
              <text x="296" y="162">4</text>
              <text x="245" y="232">2</text>
              <text x="357" y="132">5</text>
            </g>
            <g stroke="#1e293b" stroke-width="2">
              <circle cx="150" cy="45" r="20" fill="#e0f2fe"/>
              <circle cx="340" cy="45" r="20" fill="#e0f2fe"/>
              <circle cx="75" cy="125" r="20" fill="#e0f2fe"/>
              <circle cx="235" cy="125" r="20" fill="#e0f2fe"/>
              <circle cx="150" cy="210" r="20" fill="#e0f2fe"/>
              <circle cx="340" cy="210" r="20" fill="#e0f2fe"/>
            </g>
            <g fill="#0f172a" font-size="14" font-weight="800" text-anchor="middle">
              <text x="150" y="50">A</text>
              <text x="340" y="50">E</text>
              <text x="75" y="130">B</text>
              <text x="235" y="130">D</text>
              <text x="150" y="215">C</text>
              <text x="340" y="215">F</text>
            </g>
            <g font-size="13" font-weight="700">
              <text x="410" y="55" fill="currentColor">P1: C B A D F E</text>
              <rect x="552" y="37" width="44" height="26" rx="5" fill="#e2e8f0" stroke="#64748b"/>
              <text x="574" y="55" fill="#0f172a" text-anchor="middle">11</text>

              <text x="410" y="96" fill="currentColor">P2: A B D C E F</text>
              <rect x="552" y="78" width="44" height="26" rx="5" fill="#fed7aa" stroke="#ea580c" stroke-width="1.8"/>
              <text x="574" y="96" fill="#9a3412" text-anchor="middle">19</text>

              <text x="410" y="137" fill="currentColor">P3: A C B F E D</text>
              <rect x="552" y="119" width="44" height="26" rx="5" fill="#fed7aa" stroke="#ea580c" stroke-width="1.8"/>
              <text x="574" y="137" fill="#9a3412" text-anchor="middle">16</text>

              <text x="410" y="178" fill="currentColor">P4: F C D B E A</text>
              <rect x="552" y="160" width="44" height="26" rx="5" fill="#e2e8f0" stroke="#64748b"/>
              <text x="574" y="178" fill="#0f172a" text-anchor="middle">12</text>

              <text x="410" y="219" fill="currentColor">P5: C F D A B E</text>
              <rect x="552" y="201" width="44" height="26" rx="5" fill="#e2e8f0" stroke="#64748b"/>
              <text x="574" y="219" fill="#0f172a" text-anchor="middle">10</text>
            </g>
          </svg>`
        },
        {
          type: "table",
          titleEn: "Candidate Chromosomes & Fitness Values (Slide 8):",
          headers: ["Individual", "Chromosome (Node Sequence)", "Fitness Value", "Selection Priority"],
          rows: [
            ["P1", "C B A D F E", "11", "Lower"],
            ["P2", "A B D C E F", "19", "Top fittest (highlighted)"],
            ["P3", "A C B F E D", "16", "2nd fittest (highlighted)"],
            ["P4", "F C D B E A", "12", "Moderate"],
            ["P5", "C F D A B E", "10", "Lowest"]
          ]
        },
        {
          type: "list",
          titleEn: "Four Main Selection Schemes in GAs (Slide 9):",
          items: [
            { leadEn: "Roulette Wheel selection:", textEn: "also called proportionate-based selection." },
            { leadEn: "Rank-based selection:", textEn: "also called ordinal-based selection." },
            { leadEn: "Tournament selection:", textEn: "random subset competitions choosing the fittest winner." },
            { leadEn: "Steady-state selection:", textEn: "selecting top N_U individuals while removing worst N_U individuals." }
          ]
        }
      ],
      detailExplainAr: {
        summary: "تقييم الصلاحية (`Fitness Evaluation`) هو المقياس اللي بيقيس قدرة كل فرد على البقاء (`Survivability`) عشان الجيل الجديد يتحرك ناحية الحل الأمثل العالمي (`Global optimum`) بدل البحث العشوائي، ومعاه بنستعرض مثال الرسم البياني وأربع طرق رئيسية للاختيار.",
        points: [
          "عملية الاختيار البيولوجية في الـ `GA` بتقوم على مبدأين شهيرين: البقاء للأصلح (`Survival of the fittest`) والصراع من أجل البقاء (`Struggle for the existence`).",
          "لو المسألة فيها دالة هدف واحدة (`Single objective function`)، حساب الـ `Fitness` بيكون مباشر وبسيط من قيمة الدالة. لكن لو عندنا أكتر من دالة هدف (`Multi-objective`) لازم معاملة خاصة لسببين: (1) الدوال ممكن تكون بمقاييس ووحدات مختلفة (`Different scales`)؛ (2) مش كل الأهداف ليها نفس درجة الأهمية (`Same significance level`) في حساب الصلاحية.",
          "في مثال سلايد `8` للرسم البياني الموزون (`A..F`)، عندنا `5` أفراد (`P1..P5`) بقيم صلاحية `11, 19, 16, 12, 10`؛ واضح إن `P2` (`19`) و `P3` (`16`) هما الأعلى صلاحية عشان كده مظلّلين في السلايد كأفضل المرشحين للاختيار.",
          "الـ `4` استراتيجيات للاختيار في المحاضرة هما: عجلة الروليت `Roulette Wheel` (وتُسمى أيضاً `Proportionate-based selection`)، الاختيار بالرتبة `Rank-based` (ويُسمى أيضاً `Ordinal-based selection`)، اختيار البطولة `Tournament selection`، واختيار الحالة المستقرة `Steady-state selection`."
        ],
        examTip: "احفظ الأسماء البديلة في `Slide 9` كويس جداً: `Roulette Wheel = Proportionate-based selection` و `Rank-based = Ordinal-based selection`، وكمان سببي صعوبة تعدد الأهداف (`Different scales` و `Different significance levels`)!"
      }
    },
    {
      id: "ail5-rw-mech",
      titleEn: "Roulette-Wheel Selection: Concept, Mechanism & Example",
      slideRef: "Lecture 5 · Slides 13–17",
      blocks: [
        {
          type: "definition",
          titleEn: "Roulette-Wheel (Proportionate-Based) Selection",
          textEn: "The probability of an individual being selected into the mating pool is proportional to its fitness value (if fᵢ > fⱼ, then individual i is preferable to individual j). The top surface area of the wheel is divided into N parts in proportion to f₁, f₂, ..., f_N."
        },
        {
          type: "list",
          titleEn: "Roulette-Wheel Selection Mechanism:",
          items: [
            "The wheel is rotated in a fixed direction (clockwise or anticlockwise) and a fixed pointer indicates the winning area when it stops.",
            "A particular sub-area representing a GA solution is selected probabilistically with probability pᵢ.",
            "The wheel is rotated N_p times (where N_p = p% N, for some p), and each spin identifies one winning area.",
            "Note 1: An individual may be selected more than once.",
            "Note 2: Convergence rate is fast."
          ]
        },
        {
          type: "formula",
          titleEn: "Selection Probability & Number of Spins",
          formula: "pᵢ = fᵢ / Σᵢ₌₁ᴺ fᵢ ,     N_p = p% N"
        },
        {
          type: "table",
          titleEn: "Roulette-Wheel 8-Individual Example (Slide 17 — Σ fᵢ = 23.25):",
          headers: ["Individual", "Fitness Value (fᵢ)", "Selection Probability (pᵢ)", "Wheel Area (%)"],
          rows: [
            ["1", "1.01", "0.05", "5%"],
            ["2", "2.11", "0.09", "9%"],
            ["3", "3.11", "0.13", "13%"],
            ["4", "4.01", "0.17", "17%"],
            ["5", "4.66", "0.20", "20%"],
            ["6", "1.91", "0.08", "8%"],
            ["7", "1.93", "0.08", "8%"],
            ["8", "4.51", "0.20", "20%"]
          ]
        },
        {
          type: "diagram",
          titleEn: "Proportional Roulette Wheel (Slide 17 — 8 Individuals)",
          svg: `<svg viewBox="0 0 430 310" width="420" height="305" xmlns="http://www.w3.org/2000/svg" font-family="Inter, sans-serif">
            <path d="M 210 155 L 210.0 40.0 A 115 115 0 0 1 319.4 119.5 Z" fill="#0ea5e9" stroke="#ffffff" stroke-width="2"/>
            <path d="M 210 155 L 319.4 119.5 A 115 115 0 0 1 325.0 155.0 Z" fill="#f59e0b" stroke="#ffffff" stroke-width="2"/>
            <path d="M 210 155 L 325.0 155.0 A 115 115 0 0 1 307.1 216.6 Z" fill="#10b981" stroke="#ffffff" stroke-width="2"/>
            <path d="M 210 155 L 307.1 216.6 A 115 115 0 0 1 231.5 268.0 Z" fill="#6366f1" stroke="#ffffff" stroke-width="2"/>
            <path d="M 210 155 L 231.5 268.0 A 115 115 0 0 1 121.4 228.3 Z" fill="#14b8a6" stroke="#ffffff" stroke-width="2"/>
            <path d="M 210 155 L 121.4 228.3 A 115 115 0 0 1 112.9 93.4 Z" fill="#2563eb" stroke="#ffffff" stroke-width="2"/>
            <path d="M 210 155 L 112.9 93.4 A 115 115 0 0 1 154.6 54.2 Z" fill="#f97316" stroke="#ffffff" stroke-width="2"/>
            <path d="M 210 155 L 154.6 54.2 A 115 115 0 0 1 210.0 40.0 Z" fill="#8b5cf6" stroke="#ffffff" stroke-width="2"/>
            <circle cx="210" cy="155" r="115" fill="none" stroke="#1e293b" stroke-width="2.2"/>
            <circle cx="210" cy="155" r="5" fill="#0f172a"/>
            <polygon points="348,155 328,147 328,163" fill="#dc2626"/>
            <text x="382" y="159" fill="#dc2626" font-size="11.5" font-weight="800" text-anchor="middle">Pointer</text>
            <g fill="#ffffff" font-size="13.5" font-weight="800" text-anchor="middle">
              <text x="252" y="101">8</text>
              <text x="282" y="147">1</text>
              <text x="279" y="179">2</text>
              <text x="250" y="218">3</text>
              <text x="186" y="226">4</text>
              <text x="139" y="163">5</text>
              <text x="161" y="107">6</text>
              <text x="192" y="90">7</text>
            </g>
            <g fill="currentColor" font-size="12" font-weight="700" text-anchor="middle">
              <text x="292" y="42">20%</text>
              <text x="348" y="132">5%</text>
              <text x="344" y="198">9%</text>
              <text x="289" y="274">13%</text>
              <text x="162" y="289">17%</text>
              <text x="72" y="164">20%</text>
              <text x="114" y="54">8%</text>
              <text x="176" y="24">8%</text>
            </g>
          </svg>`
        }
      ],
      detailExplainAr: {
        summary: "اختيار عجلة الروليت (`Roulette-Wheel Selection`) بيقسّم عجلة دائرية إلى `N` قطاع بحيث مساحة كل قطاع تتناسب طردياً مع صلاحية الفرد (`pᵢ = fᵢ / Σ fᵢ`)، فالأقوى ياخد شريحة أكبر وفرصة اختياره أعلى.",
        points: [
          "الفكرة البسيطة: لو `fᵢ > fⱼ`، يبقى الفرد `i` مساحته على العجلة أكبر، وبالتالي هو مفضل (`Preferable`) على الفرد `j` واحتمال وقوف المؤشر الثابت عليه أعلى.",
          "بنلف العجلة `N_p` مرة (حيث `N_p = p% N` هو حجم حوض التزاوج المطلوب)، وفي كل لفة المؤشر بيختار فائز واحد بس، لكن نفس الفرد ممكن يتختار أكتر من مرة (`More than once`) لأن العجلة ما بتتشالش منها شرائح!",
          "في مثال سلايد `17` لـ `8` أفراد، مجموع قيم الصلاحية `Σ fᵢ = 1.01 + 2.11 + 3.11 + 4.01 + 4.66 + 1.91 + 1.93 + 4.51 = 23.25`. لما نقسم كل `fᵢ` على `23.25` (مع التقريب في السلايد) بتطلع النسب `5%, 9%, 13%, 17%, 20%, 8%, 8%, 20%` ومجموعها `1.00` (`100%`).",
          "لاحظ إن الفرد `5` (`4.66`) والفرد `8` (`4.51`) واخدين أكبر قطاعين (`20%` لكل واحد = `72°` على العجلة)، بينما الفرد `1` (`1.01`) واخد أصغر قطاع (`5%` = `18°`).",
          "معدل التقارب (`Convergence rate`) في عجلة الروليت سريع، لكن السرعة دي نفسها ممكن تسبب مشكلة تقارب مبكر لو في فرد واحد مسيطر!"
        ],
        examTip: "اتأكد دايماً إن مجموع الاحتمالات `Σ pᵢ = 1` (`100%`)، وافتكر الملاحظتين من `Slide 16`: الفرد ممكن يُختار أكتر من مرة، ومعدل التقارب (`Convergence rate`) سريع."
      }
    },
    {
      id: "ail5-rw-impl",
      titleEn: "Roulette-Wheel Implementation, Worked Tally & Key Properties",
      slideRef: "Lecture 5 · Slides 18–20",
      blocks: [
        {
          type: "list",
          ordered: true,
          titleEn: "Implementation Algorithm (Input: Population of size N with fitness; Output: Mating pool of size N_p):",
          items: [
            "Compute selection probability pᵢ = fᵢ / Σᵢ₌₁ᴺ fᵢ, for all i = 1, 2, ..., N.",
            "Calculate the cumulative probability for each individual from the top of the list: Pᵢ = Σⱼ₌₁ⁱ pⱼ, for all i = 1, 2, ..., N.",
            "Generate a random number r between 0 and 1.",
            "Select the j-th individual such that P_{j−1} < r ≤ P_j (with P₀ = 0).",
            "Repeat Steps 3–4 to select N_p individuals.",
            "End."
          ]
        },
        {
          type: "formula",
          titleEn: "Cumulative Probability & Interval Selection Rule",
          formula: "Pᵢ = Σⱼ₌₁ⁱ pⱼ ,     Select j such that P_{j−1} < r ≤ P_j ,     Expected count Eᵢ = N × pᵢ"
        },
        {
          type: "table",
          titleEn: "Worked Roulette-Wheel Tally Example (Slide 19):",
          headers: ["Individual", "pᵢ (Prob.)", "Pᵢ (Cumulative)", "Interval (P_{i−1}, Pᵢ]", "r (Random 0..1)", "T (Slide Tally)"],
          rows: [
            ["1", "0.05", "0.05", "(0.00, 0.05]", "0.26", "I"],
            ["2", "0.09", "0.14", "(0.05, 0.14]", "0.04", "I"],
            ["3", "0.13", "0.27", "(0.14, 0.27]", "0.48", "II"],
            ["4", "0.17", "0.44", "(0.27, 0.44]", "0.43", "I"],
            ["5", "0.20", "0.64", "(0.44, 0.64]", "0.09", "II"],
            ["6", "0.08", "0.72", "(0.64, 0.72]", "0.30", "—"],
            ["7", "0.08", "0.80", "(0.72, 0.80]", "0.61", "—"],
            ["8", "0.20", "1.00", "(0.80, 1.00]", "0.89", "I"]
          ]
        },
        {
          type: "list",
          ordered: true,
          titleEn: "Five Important Points to Note (Slide 20):",
          items: [
            "The bottom-most individual in the population has a cumulative probability P_N = 1.",
            "The cumulative probability Pᵢ of any individual lies between 0 and 1.",
            "The i-th individual represents the cumulative probability interval from P_{i−1} to Pᵢ.",
            "The top-most individual represents cumulative probability values between 0 and p₁.",
            "The selection is consistent with the expected count Eᵢ = N × pᵢ for the i-th individual."
          ]
        },
        {
          type: "callout",
          kind: "exam",
          titleEn: "Slide 20 Conceptual Question: Is Selection Sensitive to Ordering?",
          textEn: "Question: Is Roulette-Wheel selection sensitive to ordering (e.g., sorting individuals in ascending order of fitness)? Answer: NO. Each individual i occupies an interval of exact width Pᵢ − P_{i−1} = pᵢ regardless of its row position. Since r is drawn uniformly from [0, 1], the probability that r falls inside individual i's interval is always pᵢ, completely independent of ordering."
        }
      ],
      detailExplainAr: {
        summary: "البرمجة الفعلية لعجلة الروليت على الكمبيوتر بتتم باستخدام الاحتمالات التراكمية (`Cumulative Probabilities Pᵢ`) وتوليد رقم عشوائي `r ∈ [0, 1]`؛ وفي التوبك ده بنمشي خطوة بخطوة على الخوارزمية وجدول الـ `Tally` والـ `5` ملاحظات الذهبية وسؤال الترتيب.",
        points: [
          "الاحتمال التراكمي `Pᵢ` هو مجموع الاحتمالات من أول فرد لحد الفرد `i`: مثلاً `P₁ = 0.05`، `P₂ = 0.05 + 0.09 = 0.14`، `P₃ = 0.14 + 0.13 = 0.27`، وهكذا لحد آخر فرد في الجدول اللي لازم يطلع `P_N = 1.0`.",
          "قاعدة الاختيار: لما نولّد رقم عشوائي `r` بين `0` و `1`، بندوّر على الفرد `j` اللي `r` بيقع جوه فترته `(P_{j−1}, P_j]`؛ مثلاً في جدول سلايد `19`: `r = 0.04` في `(0, 0.05]` يختار الفرد `1`، `r = 0.09` في `(0.05, 0.14]` يختار `2`، `r = 0.26` في `(0.14, 0.27]` يختار `3`، `r = 0.43` في `(0.27, 0.44]` يختار `4`، `r = 0.48` و `r = 0.61` في `(0.44, 0.64]` يختاروا `5` مرتين، و `r = 0.89` في `(0.80, 1.00]` يختار `8`. (وملحوظة دقيقة للفهم: الرقم `r = 0.30` رياضياً يقع في `(0.27, 0.44]` أي الفرد `4`، لكن جدول السلايد المطبوع عدّله في الـ `Tally` على الصف `3` فظهرت `II` عند `3` و `I` عند `4` — ففي الامتحان طبّق دايماً الشرط الرياضي الدقيق `P_{j−1} < r ≤ P_j`!).",
          "العدد المتوقع لاختيار كل فرد (`Expected Count`) هو `Eᵢ = N × pᵢ`؛ مثلاً للفرد `5` (`p₅ = 0.20, N = 8`) العدد المتوقع `8 × 0.20 = 1.6` وفعلاً اتختار مرتين (`II`).",
          "سؤال السلايد الأحمر المهم جداً: هل عجلة الروليت حساسة لترتيب الأفراد في الجدول (مثلاً تصاعدياً حسب الصلاحية)؟ الإجابة: **لأ، غير حساسة تماماً!** لأن كل فرد بياخد فترة طولها ثابت يساوي `Pᵢ − P_{i−1} = pᵢ` مهما كان ترتيبه فوق أو تحت، وبما إن `r` منتظم (`Uniform`) فاحتمال سقوطه داخل أي فترة يعتمد على طولها فقط وليس مكانها."
        ],
        examTip: "سؤالين مضمونين في الامتحان من هنا: (1) تطبيق قاعدة `P_{j−1} < r ≤ P_j` على رقم عشوائي `r` معطى؛ (2) سؤال «هل عجلة الروليت حساسة لترتيب الأفراد؟» — الإجابة القاطعة: لأ (`No`)!"
      }
    },
    {
      id: "ail5-rw-drawback",
      titleEn: "Drawback & Limitation of Roulette-Wheel Selection",
      slideRef: "Lecture 5 · Slides 21–22",
      blocks: [
        {
          type: "table",
          titleEn: "Super-Fit Dominance Example (Slides 21–22 — N = 4, Σ fᵢ = 0.50):",
          headers: ["Individual (i)", "Fitness (fᵢ)", "RW Area (pᵢ)", "Expected Count Eᵢ = 4 × pᵢ"],
          rows: [
            ["1", "0.40", "80%", "3.20"],
            ["2", "0.05", "10%", "0.40"],
            ["3", "0.03", "6%", "0.24"],
            ["4", "0.02", "4%", "0.16"]
          ]
        },
        {
          type: "diagram",
          titleEn: "Dominance Problem in Roulette-Wheel Selection (80% vs. 10%, 6%, 4%)",
          svg: `<svg viewBox="0 0 420 295" width="410" height="290" xmlns="http://www.w3.org/2000/svg" font-family="Inter, sans-serif">
            <path d="M 200 145 L 105.6 191.0 A 105 105 0 1 1 214.6 249.0 Z" fill="#ef4444" stroke="#ffffff" stroke-width="2.2"/>
            <path d="M 200 145 L 214.6 249.0 A 105 105 0 0 1 188.3 249.3 Z" fill="#94a3b8" stroke="#ffffff" stroke-width="2"/>
            <path d="M 200 145 L 188.3 249.3 A 105 105 0 0 1 150.7 237.7 Z" fill="#f59e0b" stroke="#ffffff" stroke-width="2"/>
            <path d="M 200 145 L 150.7 237.7 A 105 105 0 0 1 105.6 191.0 Z" fill="#0ea5e9" stroke="#ffffff" stroke-width="2"/>
            <circle cx="200" cy="145" r="105" fill="none" stroke="#1e293b" stroke-width="2.2"/>
            <text x="210" y="106" fill="#ffffff" font-size="22" font-weight="800" text-anchor="middle">80%</text>
            <text x="210" y="128" fill="#fee2e2" font-size="12" font-weight="700" text-anchor="middle">Individual 1 (f₁ = 0.4)</text>
            <g fill="currentColor" font-size="12.5" font-weight="700" text-anchor="middle">
              <text x="100" y="242">10% (Ind 2)</text>
              <text x="160" y="274">6% (Ind 3)</text>
              <text x="234" y="274">4% (Ind 4)</text>
            </g>
          </svg>`
        },
        {
          type: "callout",
          kind: "warning",
          titleEn: "Key Limitation: Loss of Diversity & Premature Convergence",
          textEn: "The individual with a much higher fitness value guards the others from being selected for mating. This leads to lesser diversity, fewer opportunities to explore alternative solutions, and premature (early) convergence to a local optimal solution."
        }
      ],
      detailExplainAr: {
        summary: "أكبر عيب في اختيار عجلة الروليت (`Roulette-Wheel Selection`) بيظهر لما فرد واحد يكون عنده `Fitness` أعلى بكتير من الباقي؛ فيستحوذ على معظم مساحة العجلة ويمنع باقي الأفراد من التزاوج، مما يقتل التنوع ويؤدي إلى التقارب المبكر لحل محلي (`Local optimum`).",
        points: [
          "في مثال السلايد (`Slides 21–22`) عندنا `4` أفراد بقيم صلاحية `0.40, 0.05, 0.03, 0.02` ومجموعها `0.50`؛ فالفرد الأول لوحده واخد `0.40 / 0.50 = 80%` من العجلة، بينما التلاتة التانيين متقسمين `10%` و `6%` و `4%` بس!",
          "بإجابة سؤال سلايد `21` عن العدد المتوقع لاختيار كل فرد (`Eᵢ = N × pᵢ` لـ `N = 4`): `E₁ = 4 × 0.80 = 3.20`، `E₂ = 4 × 0.10 = 0.40`، `E₃ = 4 × 0.06 = 0.24`، `E₄ = 4 × 0.04 = 0.16` — يعني الفرد الأول تقريباً هيملى حوض التزاوج لوحده!",
          "النتيجة الخطيرة لسيطرة الفرد ده (`Guards the others from being selected`): انخفاض شديد في التنوع (`Lesser diversity`)، قلة فرصة استكشاف حلول بديلة (`Fewer scope toward exploring alternative solutions`)، وبالتالي التقارب المبكر (`Premature / early convergence`) عند حل أمثل محلي (`Local optimal solution`) بدل الحل العالمي (`Global optimum`).",
          "العيب ده هو السبب اللي خلانا نحتاج طرق اختيار تانية زي `Rank-based` و `Tournament selection`."
        ],
        examTip: "اربط فوراً بين مثال `80% / 10% / 6% / 4%` وبين النتيجتين الكارثيتين في عجلة الروليت: `Lesser diversity` و `Premature / early convergence to a local optimum`!"
      }
    },
    {
      id: "ail5-tournament",
      titleEn: "Tournament Selection: Concept, Algorithm, Example & Variations",
      slideRef: "Lecture 5 · Slides 28–33",
      blocks: [
        {
          type: "diagram",
          titleEn: "Basic Concept of Tournament Selection (Knockout Bracket — Slide 29)",
          svg: `<svg viewBox="0 0 680 215" width="660" height="210" xmlns="http://www.w3.org/2000/svg" font-family="Inter, sans-serif">
            <rect x="20" y="158" width="640" height="44" rx="10" fill="#ecfdf5" stroke="#10b981" stroke-width="1.6"/>
            <g stroke="#475569" stroke-width="1.8">
              <line x1="65" y1="165" x2="105" y2="120"/>
              <line x1="145" y1="165" x2="105" y2="120"/>
              <line x1="225" y1="165" x2="265" y2="120"/>
              <line x1="305" y1="165" x2="265" y2="120"/>
              <line x1="385" y1="165" x2="425" y2="120"/>
              <line x1="465" y1="165" x2="425" y2="120"/>
              <line x1="545" y1="165" x2="585" y2="120"/>
              <line x1="625" y1="165" x2="585" y2="120"/>
              <line x1="105" y1="120" x2="185" y2="75"/>
              <line x1="265" y1="120" x2="185" y2="75"/>
              <line x1="425" y1="120" x2="505" y2="75"/>
              <line x1="585" y1="120" x2="505" y2="75"/>
              <line x1="185" y1="75" x2="345" y2="38"/>
              <line x1="505" y1="75" x2="345" y2="38"/>
            </g>
            <g fill="#f1f5f9" stroke="#334155" stroke-width="1.6">
              <circle cx="105" cy="120" r="14"/>
              <circle cx="265" cy="120" r="14"/>
              <circle cx="425" cy="120" r="14"/>
              <circle cx="585" cy="120" r="14"/>
              <circle cx="185" cy="75" r="14"/>
              <circle cx="505" cy="75" r="14"/>
              <circle cx="345" cy="38" r="16" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
            </g>
            <g fill="#0f172a" font-size="12" font-weight="800" text-anchor="middle">
              <text x="105" y="124">?</text><text x="265" y="124">?</text>
              <text x="425" y="124">?</text><text x="585" y="124">?</text>
              <text x="185" y="79">?</text><text x="505" y="79">?</text>
              <text x="345" y="42">★</text>
            </g>
            <text x="345" y="16" fill="#dc2626" font-size="12.5" font-weight="800" text-anchor="middle">Winner</text>
            <g font-size="10.5" font-weight="700" text-anchor="middle" fill="#0f172a">
              <rect x="30" y="168" width="70" height="24" rx="5" fill="#e2e8f0" stroke="#64748b"/><text x="65" y="184">India</text>
              <rect x="108" y="168" width="74" height="24" rx="5" fill="#e2e8f0" stroke="#64748b"/><text x="145" y="184">N. Zealand</text>
              <rect x="190" y="168" width="70" height="24" rx="5" fill="#e2e8f0" stroke="#64748b"/><text x="225" y="184">England</text>
              <rect x="270" y="168" width="70" height="24" rx="5" fill="#e2e8f0" stroke="#64748b"/><text x="305" y="184">Sri Lanka</text>
              <rect x="350" y="168" width="70" height="24" rx="5" fill="#e2e8f0" stroke="#64748b"/><text x="385" y="184">S. Africa</text>
              <rect x="430" y="168" width="70" height="24" rx="5" fill="#e2e8f0" stroke="#64748b"/><text x="465" y="184">Australia</text>
              <rect x="510" y="168" width="70" height="24" rx="5" fill="#e2e8f0" stroke="#64748b"/><text x="545" y="184">Pakistan</text>
              <rect x="588" y="168" width="66" height="24" rx="5" fill="#e2e8f0" stroke="#64748b"/><text x="621" y="184">Zimbabwe</text>
            </g>
          </svg>`
        },
        {
          type: "list",
          ordered: true,
          titleEn: "Tournament Selection Overview (Slide 30):",
          items: [
            "Select the tournament size n (e.g., 2 or 3) at random (or predetermined N_U).",
            "Pick n individuals from the population at random and determine the best one in terms of fitness.",
            "Copy the best individual into the mating pool.",
            "Only one individual is selected per tournament, so N_p tournaments are played to form a mating pool of size N_p."
          ]
        },
        {
          type: "callout",
          kind: "important",
          titleEn: "Key Properties of Tournament Selection",
          textEn: "(1) A good individual can be copied into the mating pool more than once. (2) Tournament selection is computationally faster than both Roulette-Wheel and Rank-based selection schemes."
        },
        {
          type: "list",
          ordered: true,
          titleEn: "Formal Implementation (Slide 31 — Input: N individuals with fitness; Output: Mating pool of size N_p ≤ N):",
          items: [
            "Select N_U individuals at random (N_U ≤ N).",
            "Out of the N_U individuals, choose the individual with the highest fitness value as the winner.",
            "Add the winner to the mating pool (initially empty).",
            "Repeat Steps 1–3 until the mating pool contains N_p individuals.",
            "Stop."
          ]
        },
        {
          type: "table",
          titleEn: "Worked Example Input (Slide 32 — N = 8, N_U = 2, N_p = 8):",
          headers: ["Individual", "1", "2", "3", "4", "5", "6", "7", "8"],
          rows: [
            ["Fitness", "1.0", "2.1", "3.1", "4.0", "4.6", "1.9", "1.8", "4.5"]
          ]
        },
        {
          type: "table",
          titleEn: "Worked Example Output — 8 Binary Tournament Trials:",
          headers: ["Trial", "Picked Individuals", "Fitness Comparison", "Selected Winner"],
          rows: [
            ["1", "2, 4", "2.1 vs. 4.0", "4"],
            ["2", "3, 8", "3.1 vs. 4.5", "8"],
            ["3", "1, 3", "1.0 vs. 3.1", "3"],
            ["4", "4, 5", "4.0 vs. 4.6", "5"],
            ["5", "1, 6", "1.0 vs. 1.9", "6"],
            ["6", "1, 2", "1.0 vs. 2.1", "2"],
            ["7", "4, 2", "4.0 vs. 2.1", "4"],
            ["8", "8, 3", "4.5 vs. 3.1", "8"]
          ]
        },
        {
          type: "callout",
          kind: "note",
          titleEn: "Slide 32 Tie-Breaking Question",
          textEn: "What if two individuals in a match have the exact same fitness (a tie)? Common tie-breaking rules: select one of the tied individuals uniformly at random (coin flip), pick the first encountered individual, or break ties using a secondary criterion."
        },
        {
          type: "list",
          ordered: true,
          titleEn: "Three Twists / Variations on Basic Tournament Selection (Slide 33):",
          items: [
            "Varying tournament size N_U: small value (2, 3), moderate (50% of N), or large (N_U ≈ N).",
            "Without replacement: once an individual is selected for the mating pool, it can be discarded from the current population, disallowing repetition of an individual more than once.",
            "Diversity preservation: replace the worst individual in the mating pool with those who were not winners in any trials."
          ]
        }
      ],
      detailExplainAr: {
        summary: "اختيار البطولة (`Tournament Selection`) بيشتغل زي مباريات خروج المغلوب: بنسحب `N_U` أفراد عشوائياً، والأعلى في الـ `Fitness` بينهم بيكسب ويدخل حوض التزاوج، وبنكرر الكلام ده `N_p` مرة؛ وميزته الكبرى إنه أسرع حسابياً من `Roulette-Wheel` و `Rank-based`!",
        points: [
          "ليه `Tournament Selection` أسرع حسابياً؟ لأنه مش محتاج يحسب مجموع صلاحية المجتمع كله ولا احتمالات تراكمية (زي عجلة الروليت)، ولا محتاج يرتب المجتمع بالكامل (زي `Rank-based`)؛ مجرد مقارنة سريعة بين `N_U` أفراد عشوائيين!",
          "كل بطولة بتطلع فائز واحد فقط، فلو عايزين حوض تزاوج حجمه `N_p` لازم نلعب `N_p` بطولة بالظبط، وفي النسخة الأساسية الفرد القوي ممكن يكسب ويدخل حوض التزاوج أكتر من مرة.",
          "في المثال المحلول (`N = 8, N_U = 2, N_p = 8`): في كل محاولة (`Trial`) بنقارن فردين ونختار الأعلى صلاحية: `(2,4) → 4`، `(3,8) → 8`، `(1,3) → 3`، `(4,5) → 5`، `(1,6) → 6`، `(1,2) → 2`، `(4,2) → 4`، `(8,3) → 8`. الناتج حوض تزاوج `{4, 8, 3, 5, 6, 2, 4, 8}` — لاحظ إن `4` و `8` اتكرروا مرتين، بينما `1` (أضعف فرد `1.0`) و `7` ما دخلوش خالص!",
          "لو حصل تعادل (`Tie`) بين فردين ليهم نفس الـ `Fitness` في نفس المباراة: بنفك التعادل غالباً باختيار أحدهما عشوائياً (`Random coin flip`) أو أخذ الأول.",
          "الـ `3` تعديلات (`Twists`) في سلايد `33`: (1) التحكم في حجم البطولة `N_U` (صغير `2` أو `3` للتنوع، متوسط `50%` من `N`، أو كبير `N_U ≈ N` لضغط اختيار شديد جداً)؛ (2) استبعاد الفائز من المجتمع بعد اختياره لمنع التكرار؛ (3) استبدال أسوأ فرد في حوض التزاوج بأفراد لم يفوزوا في أي جولة لزيادة التنوع."
        ],
        examTip: "احفظ الـ `3` أرقام الذهبية في `Tournament Selection`: فائز واحد لكل بطولة ← `N_p` بطولات، أسرع حسابياً من `Roulette-Wheel` و `Rank-based`، وتكبير `N_U` (حتى `N_U ≈ N`) يزود ضغط الاختيار ويقلل التنوع!"
      }
    },
    {
      id: "ail5-steadystate-elitism",
      titleEn: "Steady-State Selection, Elitism & Reference",
      slideRef: "Lecture 5 · Slides 34–38",
      blocks: [
        {
          type: "list",
          ordered: true,
          titleEn: "Steady-State Selection Algorithm (Slide 35 — Given sample size N and N_U < N):",
          items: [
            "N_U individuals with the highest fitness values are selected.",
            "The N_U individuals selected in Step 1 are added into the mating pool.",
            "N_U individuals with the worst fitness values are removed from the sample.",
            "Repeat the iteration until the mating pool of desired size is obtained."
          ]
        },
        {
          type: "definition",
          titleEn: "Elitism (Slide 37)",
          textEn: "In this scheme, an elite class (in terms of fitness) is identified first in a population of strings. It is then directly copied into the next generation to ensure their presence, while the remaining population is selected using any of the earlier discussed schemes."
        },
        {
          type: "diagram",
          titleEn: "Elitism Mechanism (Slide 37)",
          svg: `<svg viewBox="0 0 620 235" width="600" height="230" xmlns="http://www.w3.org/2000/svg" font-family="Inter, sans-serif">
            <g stroke="#334155" stroke-width="1.8">
              <rect x="70" y="20" width="150" height="40" fill="#fef3c7" stroke="#d97706" stroke-width="2.2"/>
              <rect x="70" y="60" width="150" height="38" fill="#e2e8f0"/>
              <rect x="70" y="98" width="150" height="38" fill="#e2e8f0"/>
              <rect x="70" y="136" width="150" height="38" fill="#e2e8f0"/>
              <rect x="70" y="174" width="150" height="38" fill="#e2e8f0"/>
            </g>
            <g fill="#0f172a" font-size="13" font-weight="800" text-anchor="middle">
              <text x="145" y="45">Top Elite Class</text>
              <text x="145" y="84">String Group 2</text>
              <text x="145" y="122">⋮</text>
              <text x="145" y="160">⋮</text>
              <text x="145" y="198">String Group n</text>
            </g>
            <g fill="currentColor" font-size="13.5" font-weight="800">
              <text x="236" y="45">Elite 1</text>
              <text x="236" y="84">Elite 2</text>
              <text x="252" y="114">.</text>
              <text x="252" y="130">.</text>
              <text x="252" y="146">.</text>
              <text x="252" y="162">.</text>
              <text x="236" y="198">Elite n</text>
            </g>
            <line x1="292" y1="40" x2="360" y2="40" stroke="#dc2626" stroke-width="2.4"/>
            <polygon points="360,34 374,40 360,46" fill="#dc2626"/>
            <rect x="382" y="16" width="218" height="48" rx="10" fill="#fee2e2" stroke="#dc2626" stroke-width="1.8"/>
            <text x="491" y="37" fill="#991b1b" font-size="12.5" font-weight="800" text-anchor="middle">Directly copied to next</text>
            <text x="491" y="54" fill="#991b1b" font-size="12.5" font-weight="800" text-anchor="middle">generation / mating pool</text>

            <line x1="292" y1="138" x2="360" y2="138" stroke="#0d9488" stroke-width="2.4"/>
            <polygon points="360,132 374,138 360,144" fill="#0d9488"/>
            <rect x="382" y="108" width="218" height="60" rx="10" fill="#d1fae5" stroke="#059669" stroke-width="1.8"/>
            <text x="491" y="132" fill="#065f46" font-size="12.5" font-weight="800" text-anchor="middle">Select remaining based on</text>
            <text x="491" y="151" fill="#065f46" font-size="12.5" font-weight="800" text-anchor="middle">any earlier discussed scheme</text>
          </svg>`
        },
        {
          type: "callout",
          kind: "note",
          titleEn: "Reference (Slide 38 — Survey on GA Selection Strategies)",
          textEn: "D. D. Goldberg and K. Deb, \"A comparison of selection schemes in foundation of GA\", Vol. 1, 1991, Pg. 69–93 (Web link: K. Deb Website, IIT Kanpur)."
        }
      ],
      detailExplainAr: {
        summary: "آخر طريقتين في المحاضرة هما اختيار الحالة المستقرة (`Steady-State Selection`) اللي بيختار أفضل `N_U` أفراد ويحذف أسوأ `N_U` أفراد في كل دورة، ومفهوم النخبوية (`Elitism`) اللي بيضمن عدم ضياع أفضل حل وصلناله أبداً بنسخه مباشرة للجيل التالي.",
        points: [
          "في خوارزمية `Steady-State Selection` (لعينة حجمها `N` ومعامل `N_U < N`): (1) نختار أعلى `N_U` أفراد في الصلاحية، (2) نضيفهم لحوض التزاوج (`Mating pool`)، (3) نحذف أسوأ `N_U` أفراد في الصلاحية من العينة — ونكرر الدورة حتى نصل لحجم حوض التزاوج المطلوب.",
          "مفهوم النخبوية (`Elitism`): في الطرق العشوائية زي عجلة الروليت أو البطولة، ممكن بالصدفة (أو بعد التزاوج والطفرة) نخسر أحسن فرد موجود في الجيل الحالي! عشان كده `Elitism` بتحدد طبقة النخبة (`Elite class`, الأعلى صلاحية) وتنسخها مباشرة (`Directly copied`) للجيل التالي لضمان بقائها.",
          "باقي الأفراد غير النخبة (`Elite 2 ... Elite n` في رسمة السلايد) بيتم اختيارهم بأي طريقة من الطرق السابقة (عجلة الروليت أو الرتبة أو البطولة أو الحالة المستقرة).",
          "المرجع الأساسي لمقارنة طرق الاختيار المذكور في السلايد هو ورقة `Goldberg & Deb (1991)`: «مقارنة بين طرق الاختيار في أسس الخوارزميات الجينية»."
        ],
        examTip: "فرّق بوضوح في الامتحان بين `Steady-State Selection` (اختيار أفضل `N_U` وحذف أسوأ `N_U` من العينة) وبين `Elitism` (نسخ فئة النخبة مباشرةً للجيل التالي لضمان عدم فقدان أفضل حل)!"
      }
    }
  ],
  mcqs: [
    {
      num: 1,
      questionEn: "Which list contains the seven Important GA Operations presented at the beginning of Lecture 5?",
      options: {
        A: "Encoding, Fitness/Selection, Pool, Crossover, Mutation, Inversion, Stop",
        B: "Norm, Backprop, Dropout, BatchNorm, Pooling, Softmax, Gradient Clip",
        C: "Sorting, Hashing, Binary Search, Recursion, DP, Greedy, Memoization",
        D: "Tokenizing, Stemming, Lemmatizing, TF-IDF, Parsing, MT, Summarizing"
      },
      answer: "A",
      hintAr: {
        questionExplain: "السؤال بيختبر حفظك لقائمة الـ `7` عمليات المهمة في الخوارزميات الجينية (`Important GA Operations`) اللي بدأت بيها المحاضرة الخامسة (`Slides 2–3`).",
        conceptClue: "افتكر أول عملية (التشفير) وتاني عملية (موضوع المحاضرة كلها: تقييم الصلاحية والاختيار)، ووراهم حوض التزاوج ومشغلات التغيير التلاتة (التزاوج والطفرة والعكس) واختبار التقارب في الآخر!",
        watchOut: "استبعد الاختيارات اللي فيها مصطلحات من مواد تانية زي التعلم العميق (`Backpropagation, Dropout`) أو هياكل البيانات أو معالجة اللغات الطبيعية."
      },
      whyEn: "Slides 2–3 list the 7 important GA operations: Encoding, Fitness Evaluation and Selection, Mating pool, Crossover, Mutation, Inversion, and Convergence test.",
      explanationAr: {
        questionExplain: "السؤال بيختبر معرفتك الدقيقة بالعمليات السبع المهمة التي تشكل الهيكل العام لدورة عمل الخوارزمية الجينية كما عُرضت في `Slides 2–3` في بداية المحاضرة الخامسة.",
        summary: "العمليات السبع المهمة في الخوارزمية الجينية هي: `Encoding`، ثم `Fitness Evaluation and Selection`، ثم `Mating pool`، ثم `Crossover`، ثم `Mutation`، ثم `Inversion`، وأخيراً `Convergence test`.",
        details: [
          "الخطوة `1` (`Encoding`) تناولناها بالتفصيل في المحاضرة الرابعة، والخطوة `2` (`Fitness Evaluation and Selection`) هي محور المحاضرة الخامسة اللي بتحدد مين هيدخل حوض التزاوج (`Mating pool`).",
          "لاحظ وجود عملية العكس (`Inversion`) كعملية سادسة قائمة بذاتها ضمن القائمة السبعية إلى جانب التزاوج (`Crossover`) والطفرة (`Mutation`)، وده تفصيل مهم جداً في سلايدات الدكتور.",
          "في النهاية تأتي الخطوة `7` (`Convergence test`) لفحص هل وصل المجتمع للتقارب أو حقق شرط التوقف المطلوب أم نكرر دورة جديدة لتوليد جيل أحدث."
        ],
        whyOthersWrong: "• الاختيار (B): هذه عمليات تدريب الشبكات العصبية العميقة (`Deep Learning`) وليست عمليات الخوارزميات الجينية.\n• الاختيار (C): هذه تقنيات خوارزميات تقليدية وهياكل بيانات (`Algorithms & Data Structures`) لا علاقة لها بـ `GA`.\n• الاختيار (D): هذه خطوات معالجة اللغات الطبيعية (`NLP`) وليست عمليات الخوارزميات الجينية."
      }
    },
    {
      num: 2,
      questionEn: "According to Lecture 5 (Slide 5), what are the three steps of Breeding in GA to generate a new population?",
      options: {
        A: "Sort population → Delete individuals → Re-initialize randomly",
        B: "Create mating pool → Select pair → Reproduce",
        C: "Mutate genes → Invert fitness → Drop the fittest candidate",
        D: "Compute gradient → Update weights → Evaluate training loss"
      },
      answer: "B",
      hintAr: {
        questionExplain: "السؤال بيسأل عن خطوات التكاثر الثلاثة في الخوارزميات الجينية (`Breeding in GA`) لتوليد مجتمع الجيل الجديد حسب `Slide 5`.",
        conceptClue: "تخيّل ترتيب عملية التكاثر منطقياً في الخوارزمية الجينية: أولاً بنجمع الأفراد الصالحين المختارين في وعاء واحد (حوض التزاوج)، ثانياً بنسحب منه فردين معاً (زوج آباء)، ثالثاً بنخليهم يتكاثروا لإنتاج أبناء الجيل التالي!",
        watchOut: "استبعد أي اختيار بيقترح حذف أفضل الأفراد أو إعادة تهيئة عشوائية كاملة أو حساب تدرج (`Gradient`)."
      },
      whyEn: "Slide 5 defines Breeding in GA as three steps: (1) Create a mating pool, (2) Select a pair, and (3) Reproduce.",
      explanationAr: {
        questionExplain: "السؤال بيختبر حفظك وفهمك لتعريف عملية الاختيار وخطوات التكاثر الثلاثة (`Breeding in GA`) المستخدمة في توليد مجتمع الجيل التالي كما وردت في `Slide 5`.",
        summary: "لتوليد مجتمع جديد، تمر عملية الـ `Breeding in GA` بثلاث خطوات متتالية: إنشاء حوض التزاوج (`Create a mating pool`)، ثم اختيار زوج من الآباء (`Select a pair`)، ثم التكاثر (`Reproduce`).",
        details: [
          "عملية الاختيار (`Selection`) هي المسؤولة عن الخطوة الأولى، وهي تعبئة حوض التزاوج (`Mating pool`) بنسخ من الأفراد الأعلى صلاحية من الجيل الحالي بحيث يحصل الأقوى على فرص أكبر.",
          "بعد بناء حوض التزاوج، ننتقل للخطوة الثانية (`Select a pair`) لاختيار زوج من الآباء من الحوض ثم الخطوة الثالثة (`Reproduce`) بتطبيق التزاوج والطفرة لإنتاج أبناء جدد.",
          "تتكرر عملية اختيار الأزواج والتكاثر حتى يكتمل مجتمع الجيل القادم على أمل أن يكون متوسط صلاحيته أعلى من الجيل الحالي ويقترب أكثر من الحل الأمثل."
        ],
        whyOthersWrong: "• الاختيار (A): حذف كل الأفراد وإعادة التهيئة العشوائية يضيع كل ما تعلمه الجيل السابق ويحول `GA` إلى بحث عشوائي أعمى.\n• الاختيار (C): التخلص من الأصلح (`Discard the fittest`) عكس مبدأ البقاء للأصلح تماماً!\n• الاختيار (D): حساب التدرج وتحديث الأوزان خاص بالانحدار التدريجي في الشبكات العصبية وليس التكاثر في `GA`."
      }
    },
    {
      num: 3,
      questionEn: "Which two biological principles form the foundation of Selection in Genetic Algorithms according to Slide 6?",
      options: {
        A: "Random drift and uniform elimination of candidates",
        B: "Equal selection chance and zero population competition",
        C: "Stochastic gradient descent and linear separability",
        D: "Survival of the fittest & Struggle for existence"
      },
      answer: "D",
      hintAr: {
        questionExplain: "السؤال بيسأل عن المبدأين البيولوجيين اللي بتقوم عليهم عملية الاختيار (`Selection`) في الخوارزميات الجينية كما ذُكر نصاً في `Slide 6`.",
        conceptClue: "ارجع لنظرية التطور الطبيعي لداروين التي استُلهمت منها الخوارزميات الجينية (`Biological process: Selection`): من الذي ينجو ويبقى في الطبيعة؟ وما طبيعة التنافس المستمر بين الأفراد على الموارد والبقاء؟",
        watchOut: "ما تختارش «احتمال متساوي لكل الأفراد بدون منافسة» لأن ده بحث عشوائي والسلايد قال صراحة إنه استراتيجية غير حكيمة!"
      },
      whyEn: "Slide 6 states that biological Selection involves 'Survival of the fittest' and 'Struggle for the existence', and fitness evaluation measures survivability.",
      explanationAr: {
        questionExplain: "السؤال بيختبر فهمك للأساس البيولوجي الذي تستند إليه عملية الاختيار وتقييم الصلاحية في الخوارزميات الجينية لتوجيه الجيل القادم نحو الحل الأمثل (`Slide 6`).",
        summary: "تعتمد عملية الاختيار في الخوارزميات الجينية على مبدأين بيولوجيين أساسيين هما: البقاء للأصلح (`Survival of the fittest`) والصراع من أجل البقاء (`Struggle for the existence`).",
        details: [
          "السلايد `6` يوضح أولاً أن الجيل القادم يجب أن يتحرك نحو الحل الأمثل العالمي (`Global optimum`)، وأن توليد مجتمع جديد عشوائياً (`Random population generation`) ليس استراتيجية حكيمة.",
          "الاستراتيجية الأفضل تحاكي عملية الاختيار البيولوجي (`Selection`) بمبدأيها الشهيرين: البقاء للأصلح (`Survival of the fittest`) والصراع من أجل البقاء (`Struggle for the existence`).",
          "وبناءً على ذلك يُعرّف تقييم الصلاحية (`Fitness evaluation`) بأنه قياس قابلية كل فرد للبقاء (`Survivability`) داخل المجتمع الحالي لتحديد مدى استحقاقه للانتقال والتكاثر."
        ],
        whyOthersWrong: "• الاختيار (A): الإقصاء المنتظم والانجراف العشوائي لا يمثلان المبدأين البيولوجيين المذكورين في السلايد.\n• الاختيار (B): إعطاء احتمال متساوي للجميع بلا منافسة يلغي تماماً ميزة الأعلى صلاحية ويكافئ البحث العشوائي.\n• الاختيار (C): الانحدار التدريجي والفصل الخطي مفاهيم رياضية من تعلم الآلة وليست مبادئ بيولوجية للاختيار."
      }
    },
    {
      num: 4,
      questionEn: "Why does fitness evaluation require different treatment when there are two or more objective functions compared to a single objective function?",
      options: {
        A: "Genetic algorithms cannot optimize over one variable",
        B: "Objectives differ in scale and relative importance",
        C: "Binary strings cannot encode multi-objective vectors",
        D: "Tournament selection fails unless all objectives equal 0"
      },
      answer: "B",
      hintAr: {
        questionExplain: "السؤال بيسأل: ليه تقييم الصلاحية (`Fitness evaluation`) بيحتاج معاملة مختلفة لما يكون عندنا دالتين هدف أو أكتر (`Multi-objective`) مقارنة بدالة هدف واحدة (`Single objective`) حسب `Slide 7`؟",
        conceptClue: "تخيّل إنك بتقيّم سيارة بناءً على السعر (بالألوف) واستهلاك البنزين (باللتر لكل كم) والأمان (من `1` لـ `10`): هل وحداتهم ومقاييسهم واحدة؟ وهل كلهم ليهم نفس درجة الأهمية في القرار النهائي؟",
        watchOut: "إوعى تصدق إن الـ `GA` ما بتعرفش تحل أكتر من متغير أو إن التشفير الثنائي ممنوع — السبب في السلايد متعلق بطبيعة دوال الهدف نفسها!"
      },
      whyEn: "Slide 7 notes that multiple objective functions may be in different scales and may not all have the same significance level in the fitness calculation.",
      explanationAr: {
        questionExplain: "السؤال بيختبر فهمك للفارق بين تقييم الصلاحية أحادي الهدف (`Single-objective`) ومتعدد الأهداف (`Multi-objective`) كما ورد في `Slide 7` من المحاضرة الخامسة.",
        summary: "عندما توجد دالتان هدف أو أكثر، يحتاج حساب الـ `Fitness` لمعاملة خاصة لأن الأهداف قد تكون بمقاييس مختلفة (`Different scales`) وقد لا يكون لها نفس مستوى الأهمية (`Same significance level`).",
        details: [
          "مشكلة اختلاف المقاييس (`Different scales`): لو هدف بيتقاس بالملايين وهدف تاني بين `0` و `1` وجمعتهم مباشرة، الهدف ذو المقياس الكبير هيكتسح الهدف الصغير تماماً فلازم توحيد أو تطبيع المقاييس أولاً.",
          "مشكلة اختلاف الأهمية (`Significance level`): ليس بالضرورة أن تتساوى كل الأهداف في أهميتها النسبية داخل حساب الصلاحية، لذلك نحتاج أوزاناً ترجيحية أو تقنيات تحسين متعدد الأهداف.",
          "أما في حالة وجود دالة هدف واحدة فقط (`Single objective function`)، فأبسط استراتيجية هي الاعتماد مباشرةً على قيمة دالة الهدف كقياس للصلاحية بدون تعقيد."
        ],
        whyOthersWrong: "• الاختيار (A): الخوارزميات الجينية ممتازة جداً في تحسين عدة متغيرات وعدة أهداف معاً (تحتاج فقط صياغة صلاحية مناسبة).\n• الاختيار (C): التشفير الثنائي أو الحقيقي أو التباديل كلها يمكن استخدامها مع مسائل متعددة الأهداف.\n• الاختيار (D): اختيار البطولة يعمل مع أي قيم صلاحية ولا يشترط أن تكون صفراً!"
      }
    },
    {
      num: 5,
      questionEn: "In the weighted graph fitness example from Slide 8 (P1=11, P2=19, P3=16, P4=12, P5=10), which two individuals have the highest fitness and are highlighted for selection?",
      options: {
        A: "P1 (11) and P5 (10)",
        B: "P4 (12) and P1 (11)",
        C: "P2 (19) and P3 (16)",
        D: "P2 (19) and P5 (10)"
      },
      answer: "C",
      hintAr: {
        questionExplain: "السؤال مباشر على مثال الرسم البياني الموزون في `Slide 8`، حيث عندنا `5` أفراد (`P1` إلى `P5`) بقيم صلاحية `11, 19, 16, 12, 10`، والمطلوب تحديد أعلى فردين في الصلاحية.",
        conceptClue: "قارن الأرقام الخمسة المعطاة لكل كروموسوم في الرسم البياني (`11` و `19` و `16` و `12` و `10`) ورتّب الأفراد تنازلياً من الأكبر للأصغر عشان تختار أعلى اثنين مرشحين للاختيار (`Top 2 fittest individuals`).",
        watchOut: "تأكد إنك بتختار الأعلى صلاحية (في مسألة تعظيم الـ `Fitness` المظلّلة في `Slide 8`) مش الأقل صلاحية ولا واحد عالي وواحد منخفض!"
      },
      whyEn: "P2 has fitness 19 and P3 has fitness 16, making them the top two fittest individuals highlighted in Slide 8.",
      explanationAr: {
        questionExplain: "السؤال بيراجع مثال الرسم البياني الموزون في `Slide 8` (`A..F` مع الأفراد `P1..P5`) لتوضيح كيف نميّز الأفراد الأعلى صلاحية داخل المجتمع الحالي.",
        summary: "الفردان الأعلى صلاحية والمظلّلان باللون البرتقالي للاختيار في `Slide 8` هما الفرد `P2: A B D C E F` بصلاحية `19` والفرد `P3: A C B F E D` بصلاحية `16`.",
        details: [
          "قيم الصلاحية الكاملة للأفراد الخمسة في `Slide 8`: `P1 (C B A D F E) = 11`، `P2 (A B D C E F) = 19`، `P3 (A C B F E D) = 16`، `P4 (F C D B E A) = 12`، و `P5 (C F D A B E) = 10`.",
          "بترتيب الأفراد تنازلياً حسب درجة الصلاحية نجد الترتيب: `P2 (19) > P3 (16) > P4 (12) > P1 (11) > P5 (10)`، وهو ما يبرز تفوق `P2` و `P3` بوضوح على بقية المجتمع.",
          "بمبدأ البقاء للأصلح (`Survival of the fittest`)، يحصل هذان الفردان على أعلى أولوية لدخول حوض التزاوج وإنتاج أبناء الجيل القادم بصفات وراثية أقوى."
        ],
        whyOthersWrong: "• الاختيار (A): `P1 (11)` و `P5 (10)` هما أضعف فردين في المجتمع بالكامل وليسا الأعلى صلاحية!\n• الاختيار (B): `P4 (12)` و `P1 (11)` أقل بكثير من `P2 (19)` و `P3 (16)` ويقعان في المرتبة الثالثة والرابعة.\n• الاختيار (D): جمع بشكل غير منطقي بين الفرد الأعلى صلاحية `P2 (19)` وبين الفرد الأضعف إطلاقاً `P5 (10)`."
      }
    },
    {
      num: 6,
      questionEn: "According to Slide 9, what are the alternative names for Roulette-Wheel selection and Rank-based selection respectively?",
      options: {
        A: "Ordinal-based selection and Proportionate-based selection",
        B: "Steady-state selection and Tournament selection",
        C: "Deterministic selection and Elitist selection",
        D: "Proportionate-based selection and Ordinal-based selection"
      },
      answer: "D",
      hintAr: {
        questionExplain: "السؤال بيختبر الأسماء البديلة (`Alternative names`) بالترتيب لكل من `Roulette-Wheel selection` و `Rank-based selection` كما وردت في `Slide 9`.",
        conceptClue: "اربط المعنى اللغوي والرياضي بالاسم: عجلة الروليت بتعتمد على «التناسب» المباشر مع قيمة الصلاحية (`Proportion`)، أما الاختيار بالرتبة فبيعتمد على «الترتيب» (`Order / Ordinal`)!",
        watchOut: "خلي بالك من كلمة `respectively` (على الترتيب) في السؤال — في اختيار عكس الترتيب بالظبط كفخ!"
      },
      whyEn: "Slide 9 explicitly calls Roulette-Wheel selection 'proportionate-based selection' and Rank-based selection 'ordinal-based selection'.",
      explanationAr: {
        questionExplain: "السؤال بيختبر حفظك الدقيق للتسميات المرادفة لاستراتيجيات الاختيار الأساسية المذكورة في `Slide 9` مع مراعاة الترتيب المطلوب (`respectively`).",
        summary: "تُسمى `Roulette-Wheel selection` أيضاً `Proportionate-based selection` (معتمدة على التناسب)، وتُسمى `Rank-based selection` أيضاً `Ordinal-based selection` (معتمدة على الترتيب/الرتبة).",
        details: [
          "في عجلة الروليت (`Proportionate-based`)، يتناسب احتمال اختيار الفرد تناسباً طردياً مباشراً مع قيمة صلاحيته الفعلية (`pᵢ = fᵢ / Σ fᵢ`)، ولذلك تتسع شريحته بقدر نسبته من المجموع.",
          "في الاختيار بالرتبة (`Ordinal-based`)، يتم ترتيب الأفراد حسب صلاحيتهم ثم تُمنح فرص الاختيار بناءً على رتبتهم (`Rank / Order`) لا القيمة الخام للصلاحية، مما يحدّ من سيطرة الأفراد فائقي الصلاحية.",
          "الاستراتيجيتان الأخريان المذكورتان في قائمة `Slide 9` هما اختيار البطولة (`Tournament selection`) واختيار الحالة المستقرة (`Steady-state selection`)."
        ],
        whyOthersWrong: "• الاختيار (A): عكس الترتيب تماماً فوضع `Ordinal-based` لعجلة الروليت و `Proportionate-based` للاختيار بالرتبة.\n• الاختيار (B): `Steady-state` و `Tournament` هما استراتيجيتان منفصلتان ومستقلتان في نفس القائمة وليستا أسماء بديلة.\n• الاختيار (C): `Deterministic` و `Elitist` ليست الأسماء البديلة المذكورة في `Slide 9` لهاتين الطريقتين."
      }
    },
    {
      num: 7,
      questionEn: "In Roulette-Wheel selection, a population of 4 individuals has fitness values f₁ = 10, f₂ = 20, f₃ = 30, and f₄ = 40. What is the selection probability p₃ of Individual 3?",
      options: {
        A: "0.20 (20%)",
        B: "0.25 (25%)",
        C: "0.30 (30%)",
        D: "0.40 (40%)"
      },
      answer: "C",
      hintAr: {
        questionExplain: "السؤال مسألة حسابية مباشرة على قانون احتمال الاختيار في عجلة الروليت (`pᵢ = fᵢ / Σ fᵢ`) لمجتمع من `4` أفراد قيم صلاحيتهم `10, 20, 30, 40`، والمطلوب احتمال اختيار الفرد الثالث `p₃`.",
        conceptClue: "طبّق قانون الاختيار المتناسب خطوة بخطوة: أولاً اجمع جميع قيم الصلاحية للأفراد الأربعة `Σ fᵢ = f₁ + f₂ + f₃ + f₄`، وبعدين اقسم صلاحية الفرد التالت `f₃` فقط على هذا المجموع الكلي!",
        watchOut: "تأكد إنك بتقسم صلاحية الفرد التالت (`f₃ = 30`) مش الرابع (`40`) ولا بتقسم على `4` (عدد الأفراد) بدل مجموع الصلاحيات!"
      },
      whyEn: "Total fitness Σ fᵢ = 10 + 20 + 30 + 40 = 100, so p₃ = f₃ / Σ fᵢ = 30 / 100 = 0.30 (30%).",
      explanationAr: {
        questionExplain: "السؤال بيختبر قدرتك على التطبيق العددي السليم لقانون احتمال اختيار الفرد في عجلة الروليت (`Slide 15`): `pᵢ = fᵢ / Σᵢ₌₁ᴺ fᵢ` لمجتمع من أربعة أفراد.",
        summary: "مجموع قيم الصلاحية هو `Σ fᵢ = 10 + 20 + 30 + 40 = 100`، وبقسمة صلاحية الفرد الثالث `f₃ = 30` على المجموع `100` نحصل على `p₃ = 0.30` (`30%`).",
        details: [
          "الخطوة `1`: حساب مجموع قيم الصلاحية لجميع أفراد المجتمع: `Σ fᵢ = 10 + 20 + 30 + 40 = 100`.",
          "الخطوة `2`: حساب احتمال الاختيار المتناسب لكل فرد بقسمة صلاحيته على `100`: `p₁ = 10/100 = 0.10`، `p₂ = 20/100 = 0.20`، `p₃ = 30/100 = 0.30`، و `p₄ = 40/100 = 0.40`.",
          "الخطوة `3`: التحقق من صحة التوزيع الاحتمالي: `0.10 + 0.20 + 0.30 + 0.40 = 1.00` (`100%`)؛ وبالتالي يشغل الفرد الثالث `30%` من سطح عجلة الروليت (زاوية `0.30 × 360° = 108°`)."
        ],
        whyOthersWrong: "• الاختيار (A): `0.20` هو احتمال اختيار الفرد الثاني (`f₂ = 20`) وليس الفرد الثالث.\n• الاختيار (B): `0.25` يفترض تساوي احتمالات الأفراد الأربعة (`1/4`) ويتجاهل قيم الصلاحية تماماً.\n• الاختيار (D): `0.40` هو احتمال اختيار الفرد الرابع (`f₄ = 40`) وليس الفرد الثالث."
      }
    },
    {
      num: 8,
      questionEn: "Which two operational notes about the Roulette-Wheel selection mechanism are highlighted in Slide 16?",
      options: {
        A: "Each candidate is picked at most once; convergence is slow",
        B: "Duplicates are allowed; convergence rate is fast",
        C: "Only the weakest repeats; the wheel spins once in total",
        D: "Ignores fitness scores and picks strictly in reverse order"
      },
      answer: "B",
      hintAr: {
        questionExplain: "السؤال بيسأل عن الملاحظتين المهمتين (`Note`) اللي ركّز عليهم `Slide 16` عن آلية دوران عجلة الروليت `N_p` مرة (حيث `N_p = p% N`).",
        conceptClue: "افتكر إن في كل لفة من الـ `N_p` لفات، العجلة كاملة بكل شرائحها بتلف من جديد بدون حذف أي فرد؛ فهل الفرد ممكن يكسب أكتر من مرة؟ وهل سرعة التقارب (`Convergence rate`) بطيئة ولا سريعة؟",
        watchOut: "ما تخلطش بين عجلة الروليت وبين النسخة المعدلة من `Tournament` (بدون إرجاع) — في عجلة الروليت العادية التكرار مسموح جداً!"
      },
      whyEn: "Slide 16 explicitly states two notes: (1) an individual may be selected more than once, and (2) convergence rate is fast.",
      explanationAr: {
        questionExplain: "السؤال بيختبر حفظك وفهمك للخصائص التشغيلية المهمة لآلية عجلة الروليت المذكورة في `Slide 16` عند تدوير العجلة `N_p = p% N` مرة لاختيار حوض التزاوج.",
        summary: "الملاحظتان الأساسيتان في `Slide 16` هما: (1) يمكن اختيار نفس الفرد أكثر من مرة (`More than once`) داخل حوض التزاوج، و (2) معدل التقارب سريع (`Convergence rate is fast`).",
        details: [
          "بما أن العجلة تُدار `N_p` مرة مستقلة (حيث `N_p = p% N` لنسبة معينة `p`) وفي كل لفة تظل جميع الشرائح موجودة على العجلة (`Sampling with replacement`)، فإن أي فرد (وخاصة ذي الشريحة الكبيرة) يمكن أن يختاره المؤشر عدة مرات.",
          "تضاعف نسخ الأفراد الأعلى صلاحية داخل حوض التزاوج يسرّع انتشار جيناتهم عبر الأجيال، مما يجعل معدل التقارب (`Convergence rate`) سريعاً.",
          "لكن هذه السرعة نفسها قد تتحول إلى سلاح ذي حدين كما في `Slide 22` إذا سيطر فرد واحد على مساحة ضخمة فحدث تقارب مبكر نحو حل محلي."
        ],
        whyOthersWrong: "• الاختيار (A): عكس الملاحظتين تماماً؛ في عجلة الروليت التكرار مسموح ومعدل التقارب سريع مش بطيء.\n• الاختيار (C): العجلة بتُدار `N_p` مرة مش مرة واحدة، والأفراد الأعلى صلاحية (مش الأسوأ) هي الأكثر عرضة للتكرار.\n• الاختيار (D): عجلة الروليت مبنية أساساً على قيم الصلاحية وبشكل احتمالي مش ترتيب فهرسي عكسي."
      }
    },
    {
      num: 9,
      questionEn: "In the algorithmic implementation of Roulette-Wheel selection (Slide 18), after generating a random number r ∈ [0, 1], which individual j is selected?",
      options: {
        A: "Individual j where P_{j−1} < r ≤ P_j",
        B: "Individual j whose exact probability satisfies p_j = r",
        C: "Every individual whose cumulative score satisfies P_j < r",
        D: "Always the last individual N regardless of random draw r"
      },
      answer: "A",
      hintAr: {
        questionExplain: "السؤال بيسأل عن شرط اختيار الفرد رقم `j` في الخطوة رقم `4` من خوارزمية تنفيذ عجلة الروليت (`Slide 18`) بعد ما نولّد رقم عشوائي `r` بين `0` و `1`.",
        conceptClue: "افتكر إن الاحتمالات التراكمية `P₀ = 0, P₁, P₂, ..., P_N = 1` بتقسّم خط الأعداد `[0, 1]` إلى فترات متلاصقة، والفرد `j` بياخد الفترة اللي بتبدأ من التراكمي بتاع اللي قبله وتنتهي عند التراكمي بتاعه هو!",
        watchOut: "انتبه لاتجاه علامات المتباينة (`<` و `≤`)! الرقم `r` لازم يكون أكبر من التراكمي السابق وأقل من أو يساوي التراكمي الحالي."
      },
      whyEn: "Step 4 of Roulette-Wheel implementation selects the j-th individual such that P_{j−1} < r ≤ P_j.",
      explanationAr: {
        questionExplain: "السؤال بيختبر حفظك وفهمك للخطوة المحورية (`Step 4`) في خوارزمية التنفيذ البرمجي لاختيار عجلة الروليت باستخدام الاحتمالات التراكمية (`Slide 18`).",
        summary: "يتم اختيار الفرد رقم `j` الذي يحقق المتباينة `P_{j−1} < r ≤ P_j`، حيث `P_j = Σ_{k=1}^j p_k` هو الاحتمال التراكمي للفرد `j` مع اعتبار `P₀ = 0`.",
        details: [
          "الاحتمالات التراكمية `P₁, P₂, ..., P_N` تتزايد تصاعدياً من `0` إلى `1` بحيث يملك كل فرد `j` فترة نصف مفتوحة `(P_{j−1}, P_j]` يساوي عرضها بالضبط احتماله الفردي `p_j`.",
          "لأن هذه الفترات متجاورة وغير متداخلة وتغطي النطاق `(0, 1]` كاملاً، فإن أي رقم عشوائي `r ∈ (0, 1]` سيقع داخل فترة فرد واحد فقط بشكل حاسم لا لبس فيه.",
          "بعد اختيار الفرد `j` وإضافته إلى حوض التزاوج، نكرر الخطوتين `3` و `4` (توليد `r` والبحث عن الفترة) حتى نختار `N_p` فرداً."
        ],
        whyOthersWrong: "• الاختيار (B): احتمال أن يتساوى رقم عشوائي مستمر `r` بالضبط مع `p_j` يساوي عملياً صفراً، ولا يُستخدم التساوي المباشر أبداً.\n• الاختيار (C): لو اخترت كل فرد يحقق `P_j < r` فهيبقى في عدة أفراد بيحققوا الشرط ده في نفس الوقت ومش هيديك الفرد المطلوب.\n• الاختيار (D): اختيار الفرد الأخير `N` دائماً يلغي العشوائية والصلاحية تماماً."
      }
    },
    {
      num: 10,
      questionEn: "Using the cumulative probability table from Slide 19 (P₁=0.05, P₂=0.14, P₃=0.27, P₄=0.44, P₅=0.64, P₆=0.72, P₇=0.80, P₈=1.00), which individual is selected when the random number is r = 0.48?",
      options: {
        A: "Individual 3",
        B: "Individual 4",
        C: "Individual 6",
        D: "Individual 5"
      },
      answer: "D",
      hintAr: {
        questionExplain: "السؤال بيدّيك جدول الاحتمالات التراكمية من مثال `Slide 19` (`P₁` لحد `P₈`) والرقم العشوائي `r = 0.48`، وبيطلب منك تحدد أنهي فرد هيتم اختياره.",
        conceptClue: "طبّق قاعدة الاختيار `P_{j−1} < r ≤ P_j` بمقارنة الرقم العشوائي `0.48` مع قيم العمود التراكمي بالترتيب: ابحث عن أول احتمال تراكمي `P_j` أكبر من أو يساوي `0.48` بينما التراكمي الذي يسبقه `P_{j−1}` أصغر من `0.48`!",
        watchOut: "ما تختارش الفرد اللي التراكمي بتاعه أصغر من `0.48` (`P₄ = 0.44`)! الفرد المختار هو صاحب أول `P_j` أكبر من أو يساوي `r`."
      },
      whyEn: "Since P₄ = 0.44 < 0.48 ≤ 0.64 = P₅, the rule P_{j−1} < r ≤ P_j selects Individual 5.",
      explanationAr: {
        questionExplain: "السؤال بيختبر قدرتك على تطبيق خطوة الاختيار بالاحتمال التراكمي من `Slides 18–19` على أحد الأرقام العشوائية الفعلية الواردة في المثال (`r = 0.48`).",
        summary: "بتطبيق قاعدة الاختيار `P_{j−1} < r ≤ P_j` نجد أن `0.44 < 0.48 ≤ 0.64` (أي `P₄ < 0.48 ≤ P₅`)، وبالتالي فإن الرقم العشوائي `0.48` يختار الفرد رقم `5`.",
        details: [
          "فترة الفرد `3` هي `(0.14, 0.27]` ولا تشمل `0.48`؛ وفترة الفرد `4` هي `(0.27, 0.44]` وهي أيضاً أقل من `0.48` لأن `0.48 > 0.44`.",
          "فترة الفرد `5` تمتد من `P₄ = 0.44` إلى `P₅ = 0.64` أي `(0.44, 0.64]`، والرقم `0.48` يقع بوضوح داخلها (`0.44 < 0.48 ≤ 0.64`)، إذن الفائز هو الفرد `5`!",
          "أما فترة الفرد `6` فتبدأ من `0.64` إلى `0.72` وهي أكبر من `0.48`؛ لاحظ أيضاً في جدول `Slide 19` أن الرقم `0.61` يقع هو الآخر داخل فترة الفرد `5` ولذلك حصل على إشارتين (`II`) في عمود الـ `Tally`."
        ],
        whyOthersWrong: "• الاختيار (A): الفرد `3` يغطي الفترة `(0.14, 0.27]` فقط وهي بعيدة عن `0.48`.\n• الاختيار (B): الفرد `4` ينتهي عند `P₄ = 0.44`، وبما أن `0.48 > 0.44` فقد تخطّى فترة الفرد `4`.\n• الاختيار (C): الفرد `6` يبدأ بعد `0.64` (`(0.64, 0.72]`)، والرقم `0.48` أصغر من `0.64`."
      }
    },
    {
      num: 11,
      questionEn: "Which statement about cumulative probabilities Pᵢ in Roulette-Wheel selection (Slide 20) is ALWAYS true?",
      options: {
        A: "P_N = 1 always, and first slot spans (0, p₁]",
        B: "Top individual always has P₁ = 1 while P_N equals 0",
        C: "Cumulative scores exceed 1 whenever fitness exceeds 1",
        D: "Every candidate receives an identical interval width"
      },
      answer: "A",
      hintAr: {
        questionExplain: "السؤال بيختبر خصائص الاحتمالات التراكمية الخمسة المذكورة في `Slide 20`: أي جملة صحيحة «دائماً» (`ALWAYS true`) بخصوص `P₁` و `P_N` وفترات الأفراد؟",
        conceptClue: "افتكر إننا بنجمع الاحتمالات `pᵢ` من أعلى الجدول لأسفله (`Pᵢ = Σⱼ₌₁ⁱ pⱼ`)، وبما إن مجموع كل الاحتمالات `Σ pᵢ = 1`، يبقى آخر صف تحت خالص بيساوي كام؟ وأول صف فوق بيبدأ من كام لحد كام؟",
        watchOut: "حتى لو قيم الـ `Fitness` نفسها بالملايين، بعد القسمة على `Σ fᵢ` تظل كل `pᵢ` و `Pᵢ` محصورة دايماً بين `0` و `1`!"
      },
      whyEn: "Slide 20 notes that the bottom-most individual always has P_N = 1, every Pᵢ lies in [0, 1], and the top-most individual represents values between 0 and p₁.",
      explanationAr: {
        questionExplain: "السؤال بيختبر استيعابك الدقيق للخصائص الرياضية الخمسة الخاصة بالاحتمالات التراكمية `Pᵢ` في عجلة الروليت كما لخّصتها المحاضرة في `Slide 20`.",
        summary: "دائماً يكون للفرد الأخير (في أسفل القائمة) احتمال تراكمي `P_N = 1`، ويمثل الفرد الأول (في أعلى القائمة) القيم من `0` إلى `p₁`، وتقع جميع قيم `Pᵢ` بين `0` و `1`.",
        details: [
          "الفرد الأول في أعلى الجدول له احتمال تراكمي `P₁ = p₁` فقط، ولذلك يغطي الفترة من `0` إلى `p₁` (`(0, p₁]`) كما في الملاحظة الرابعة من `Slide 20`.",
          "أي فرد وسيط رقم `i` يغطي الفترة الممتدة من `P_{i−1}` إلى `Pᵢ` بطول يساوي احتماله الفردي `pᵢ`، وتقع قيمة `Pᵢ` دائماً داخل الفترة المغلقة `[0, 1]`.",
          "الفرد الأخير في أسفل القائمة (رقم `N`) يجمع كل الاحتمالات `P_N = Σ_{j=1}^N p_j = (Σ f_j) / (Σ f_j) = 1` دائماً مهما كانت قيم الصلاحية الأصلية صغيرة أو كبيرة."
        ],
        whyOthersWrong: "• الاختيار (B): عكس الحقيقة تماماً؛ التراكمي يبدأ صغيراً عند `P₁ = p₁` ويزيد تدريجياً حتى يصل إلى `P_N = 1` في الأسفل.\n• الاختيار (C): مستحيل أن تتجاوز `Pᵢ` القيمة `1` لأننا نقسم على مجموع الصلاحيات `Σ fᵢ` فتكون كل `pᵢ` احتمالات مجموعها `1` دائماً.\n• الاختيار (D): عرض فترة كل فرد يساوي `pᵢ` ويتناسب مع صلاحيته، وبالتالي يختلف باختلاف قيم الصلاحية."
      }
    },
    {
      num: 12,
      questionEn: "In the 4-individual Roulette-Wheel drawback example (Slides 21–22), fitness values are f₁ = 0.40 (80%), f₂ = 0.05 (10%), f₃ = 0.03 (6%), and f₄ = 0.02 (4%). Using Eᵢ = N × pᵢ with N = 4, what are the expected selection counts E₁ and E₄?",
      options: {
        A: "E₁ = 0.80 and E₄ = 0.04",
        B: "E₁ = 3.20 and E₄ = 0.16",
        C: "E₁ = 1.60 and E₄ = 0.08",
        D: "E₁ = 4.00 and E₄ = 1.00"
      },
      answer: "B",
      hintAr: {
        questionExplain: "السؤال بيحل سؤال سلايد `21` مباشرة: عندك `N = 4` أفراد نسبهم على عجلة الروليت `80%, 10%, 6%, 4%`، والمطلوب حساب العدد المتوقع للاختيار (`Expected count`) `E₁` و `E₄` بقانون `Eᵢ = N × pᵢ`.",
        conceptClue: "حوّل النسب المئوية المطلوبة إلى أرقام عشرية أولاً (`80% = 0.80` للفرد الأول و `4% = 0.04` للفرد الرابع)، ثم اضرب كل احتمال في حجم المجتمع الكلي `N = 4` للحصول على العدد المتوقع!",
        watchOut: "ما تنساش تضرب في `N = 4` (لو ما ضربتش هتطلع `0.80` و `0.04` اللي هي `pᵢ` بس مش `Eᵢ`)!"
      },
      whyEn: "With N = 4: E₁ = 4 × 0.80 = 3.20 and E₄ = 4 × 0.04 = 0.16.",
      explanationAr: {
        questionExplain: "السؤال بيختبر قدرتك على تطبيق معادلة العدد المتوقع للاختيار `Eᵢ = N × pᵢ` (`Slide 20`) على مثال سيطرة الفرد المتفوق المذكور في `Slides 21–22`.",
        summary: "بالتعويض بـ `N = 4` في `Eᵢ = N × pᵢ` نجد أن العدد المتوقع لاختيار الفرد الأول هو `E₁ = 4 × 0.80 = 3.20`، وللفرد الرابع `E₄ = 4 × 0.04 = 0.16`.",
        details: [
          "بحساب العدد المتوقع لكل فرد من الأربعة: `E₁ = 4 × 0.80 = 3.20`، `E₂ = 4 × 0.10 = 0.40`، `E₃ = 4 × 0.06 = 0.24`، و `E₄ = 4 × 0.04 = 0.16`.",
          "للتحقق من دقة الحسابات: مجموع الأعداد المتوقعة كلها يجب أن يساوي حجم المجتمع `N`: `3.20 + 0.40 + 0.24 + 0.16 = 4.00` — والمجموع مطابق تماماً.",
          "هذه القيم تجسد رقمياً أزمة عجلة الروليت: من أصل `4` فرص اختيار، الفرد الأول متوقع يستحوذ على أكثر من `3` مقاعد بمفرده بينما تبقى فرصة الفرد الرابع `0.16` فقط (شبه منعدمة)!"
        ],
        whyOthersWrong: "• الاختيار (A): `0.80` و `0.04` هما الاحتمالان `p₁` و `p₄` فقط بدون ضربهما في `N = 4`.\n• الاختيار (C): `1.60` و `0.08` ناتجان عن الضرب في `2` بدل `N = 4`.\n• الاختيار (D): مجموع `4.00 + 1.00 = 5.00` يتجاوز أصلاً إجمالي حجم المجتمع `N = 4`."
      }
    },
    {
      num: 13,
      questionEn: "Slide 20 asks: 'Is Roulette-Wheel selection sensitive to the ordering of individuals (for example, sorting them in ascending order of fitness)?' What is the correct answer and reason?",
      options: {
        A: "Yes — top-row candidates always get higher selection odds",
        B: "Yes — ascending sorting reverses each candidate’s fitness",
        C: "No — each keeps the exact same width pᵢ",
        D: "No — Roulette-Wheel selects candidates alphabetically"
      },
      answer: "C",
      hintAr: {
        questionExplain: "السؤال هو نفس السؤال الأحمر المهم الموجود في آخر `Slide 20`: هل اختيار عجلة الروليت حساس لترتيب الأفراد في الجدول (مثلاً لو رتبناهم تصاعدياً حسب الصلاحية)؟ وإيه السبب الرياضي؟",
        conceptClue: "فكّر في عجلة الروليت الحقيقية أو خط الأعداد `[0, 1]`: لو بدّلت مكان شريحة مساحتها `20%` وحطيتها فوق أو تحت في الجدول، هل عرض الفترة بتاعتها `(P_{i−1}, Pᵢ]` اتغير؟ وهل احتمال وقوع رقم عشوائي منتظم `r` جوه فترة طولها `0.20` بيتغير بتغير مكانها على الخط؟",
        watchOut: "الفخ الشائع إن الطالب يشوف إن `Pᵢ` (الاحتمال التراكمي) بيتغير لما الترتيب يتغير فيفتكر إن الاختيار اتأثر — لكن اللي بيهم في الاحتمال هو «عرض الفترة» `Pᵢ − P_{i−1} = pᵢ` مش مكان بدايتها!"
      },
      whyEn: "Each individual always occupies an interval of width Pᵢ − P_{i−1} = pᵢ; under uniform r ∈ [0, 1], the selection probability depends only on interval width, not row order.",
      explanationAr: {
        questionExplain: "السؤال بيختبر فهمك العميق للسؤال النظري المطروح باللون الأحمر في `Slide 20` حول ما إذا كانت خوارزمية عجلة الروليت تتأثر بترتيب الأفراد في الجدول.",
        summary: "الإجابة هي **لا (`No`)**؛ عجلة الروليت غير حساسة تماماً لترتيب الأفراد لأن كل فرد يحتفظ بنفس عرض الفترة `pᵢ` مهما كان ترتيبه، وبالتالي لا يتغير احتمال اختياره تحت رقم عشوائي منتظم `r ∈ [0, 1]`.",
        details: [
          "عند إعادة ترتيب الأفراد تصاعدياً أو تنازلياً، تتغير فقط نقطتا بداية ونهاية الفترة `(P_{i−1}, Pᵢ]`، لكن الفرق بينهما (عرض الفترة `Pᵢ − P_{i−1}`) يظل ثابتاً دائماً ويساوي `pᵢ = fᵢ / Σ fᵢ`.",
          "هندسياً على عجلة الروليت نفسها: تبديل أماكن الشرائح على محيط الدائرة لا يغيّر مساحة أي قطاع ولا زاويته المركزية (`pᵢ × 360°`)، لذلك تبقى فرصة توقف المؤشر عليه متطابقة.",
          "وبما أن الرقم العشوائي `r` مسحوب بتوزيع منتظم (`Uniform(0, 1)`)، فإن احتمال سقوطه في أي فترة جزئية من `[0, 1]` يساوي طولها فقط (`pᵢ`) بغض النظر عن موقعها."
        ],
        whyOthersWrong: "• الاختيار (A): غير صحيح؛ الفرد في أعلى القائمة فترته `(0, p₁]` طولها `p₁` فقط ولا يأخذ أي ميزة إضافية بسبب مكانه في الأعلى.\n• الاختيار (B): الترتيب التصاعدي يرتّب الصفوف فقط ولا يعكس أو يغير قيم الصلاحية الفعلية للأفراد.\n• الاختيار (D): السبب المذكور خاطئ تماماً؛ عجلة الروليت تختار احتمالياً بناءً على الصلاحية وليس بالترتيب الأبجدي."
      }
    },
    {
      num: 14,
      questionEn: "What major drawback of Roulette-Wheel selection is demonstrated when one individual occupies 80% of the wheel area while the others occupy 10%, 6%, and 4% (Slide 22)?",
      options: {
        A: "Guaranteed discovery of the global optimum in one step",
        B: "Excessive diversity preventing any fitness improvement",
        C: "Low diversity and premature local convergence",
        D: "Inability to make cumulative probabilities sum to 1"
      },
      answer: "C",
      hintAr: {
        questionExplain: "السؤال بيسأل عن العيب الرئيسي في عجلة الروليت لما فرد واحد يستحوذ على `80%` من العجلة وباقي الأفراد ياخدوا `10%` و `6%` و `4%` حسب `Slide 22`.",
        conceptClue: "لما فرد واحد يسيطر على `80%` من عمليات الاختيار ويحجب الآخرين عن التزاوج، هيحصل إيه لتنوع المجتمع (`Diversity`)؟ والحل اللي هيوصله الـ `GA` بسرعة هيكون عالمي ولا محلي؟",
        watchOut: "إوعى تخلط بين «السرعة في التقارب» وبين «ضمان الوصول للحل الأمثل العالمي» — التقارب السريع بسبب هيمنة فرد واحد غالباً بيحبسك في حل محلي (`Local optimum`)!"
      },
      whyEn: "Slide 22 explains that the dominant individual guards others from mating, causing lesser diversity, less exploration, and premature/early convergence to a local optimum.",
      explanationAr: {
        questionExplain: "السؤال بيختبر فهمك للاستنتاج العملي المهم من مثال `80% / 10% / 6% / 4%` في `Slide 22` حول القيود والعيوب الجوهرية لاختيار عجلة الروليت المتناسب مع الصلاحية.",
        summary: "العيب الرئيسي هو انخفاض التنوع (`Lesser diversity`)، وقلة استكشاف الحلول البديلة، وحدوث تقارب مبكر (`Premature / early convergence`) إلى حل أمثل محلي (`Local optimal solution`).",
        details: [
          "الفرد ذو الصلاحية المرتفعة جداً يهيمن على العجلة (`Guards the others from being selected for mating`)، فيتكرر هو نفسه في معظم أزواج التزاوج وتختفي جينات الأفراد الآخرين سريعاً.",
          "فقدان الجينات المتنوعة مبكراً يضيّق نطاق استكشاف فضاء البحث (`Fewer scope toward exploring alternative solutions`).",
          "فيعلق الـ `GA` عند قمة محلية (`Local optimum`) كانت أفضل من جيرانها في البداية لكنها ليست الحل الأمثل العالمي (`Global optimum`)."
        ],
        whyOthersWrong: "• الاختيار (A): الهيمنة لا تضمن الحل الأمثل العالمي، بل على العكس تحبس الخوارزمية غالباً في حل أمثل محلي!\n• الاختيار (B): المشكلة هي «نقص» التنوع (`Lesser diversity`) وليست «زيادة مفرطة» في التنوع.\n• الاختيار (D): الاحتمالات التراكمية لا تزال تجمع إلى `1` بشكل طبيعي (`0.80 + 0.10 + 0.06 + 0.04 = 1.00`)."
      }
    },
    {
      num: 15,
      questionEn: "How does Tournament Selection compare computationally to Roulette-Wheel and Rank-based selection according to Slide 30?",
      options: {
        A: "Slower than both Roulette-Wheel and Rank-based selection",
        B: "Limited strictly to populations of 8 or fewer individuals",
        C: "Requires fully sorting the population before each bracket",
        D: "Faster than Roulette-Wheel and Rank-based selection"
      },
      answer: "D",
      hintAr: {
        questionExplain: "السؤال بيسأل عن مقارنة الكفاءة الحسابية (`Computational speed`) لاختيار البطولة (`Tournament Selection`) مع كل من `Roulette-Wheel` و `Rank-based selection` حسب `Slide 30`.",
        conceptClue: "افتكر الملاحظة التانية في `Slide 30`: اختيار البطولة مش محتاج يجمع صلاحية المجتمع كله ولا يحسب تراكمي ولا يرتب المجتمع بالكامل — بيقارن بس `N_U` أفراد عشوائيين!",
        watchOut: "ما تتلخبطش وتفتكر إن لعب `N_p` بطولات أبطأ من ترتيب المجتمع (`O(N log N)`) أو حساب التراكمي — السلايد نص صراحةً على أيهما أسرع!"
      },
      whyEn: "Slide 30 explicitly notes that Tournament selection is computationally faster than both Roulette-Wheel and Rank-based selection schemes.",
      explanationAr: {
        questionExplain: "السؤال بيختبر حفظك وفهمك للميزة الحسابية الأساسية لاختيار البطولة (`Tournament Selection`) مقارنة بطرق الاختيار الأخرى كما وردت في `Slide 30`.",
        summary: "اختيار البطولة (`Tournament Selection`) أسرع حسابياً (`Computationally faster`) من كلٍّ من اختيار عجلة الروليت (`Roulette-Wheel`) والاختيار بالرتبة (`Rank-based selection`).",
        details: [
          "في `Rank-based selection` لازم نرتب كل المجتمع (`O(N log N)`)، وفي `Roulette-Wheel` لازم نمر على المجتمع لحساب `Σ fᵢ` ثم التراكمي `Pᵢ` ثم البحث عن الفترة لكل `r`.",
          "أما في `Tournament Selection` فكل بطولة مجرد سحب عشوائي لعدد صغير `N_U` (مثلاً `2` أو `3`) ومقارنة قيم الصلاحية بينهم واختيار الأكبر — وده سريع جداً وقابل للتوازي بسهولة.",
          "وميزة إضافية: اختيار البطولة يشتغل بسهولة حتى مع قيم صلاحية سالبة أو متقاربة جداً بدون أي مشاكل مقياس!"
        ],
        whyOthersWrong: "• الاختيار (A): عكس النص الصريح في `Slide 30`؛ اختيار البطولة أسرع وليس أبطأ.\n• الاختيار (B): اختيار البطولة يعمل على أي حجم مجتمع `N` (والمثال `N = 8` في السلايد مجرد مثال توضيحي).\n• الاختيار (C): ترتيب المجتمع بالكامل خاص بـ `Rank-based selection` وليس مطلوباً أبداً في `Tournament Selection`."
      }
    },
    {
      num: 16,
      questionEn: "In basic Tournament Selection (Slides 30–31), how many individuals are selected per tournament, and how many tournaments must be played to build a mating pool of size N_p?",
      options: {
        A: "N_U winners per round; 1 tournament total",
        B: "2 winners per round; N_p / 2 tournaments total",
        C: "1 winner per round; N_p tournaments total",
        D: "All N candidates win; N! tournaments total"
      },
      answer: "C",
      hintAr: {
        questionExplain: "السؤال بيسأل عن رقمين أساسيين في آلية اختيار البطولة (`Slides 30–31`): كم فرد بيتم اختياره (الفائز) من البطولة الواحدة؟ وكم بطولة لازم تتلعب عشان نكوّن حوض تزاوج حجمه `N_p`؟",
        conceptClue: "تخيّل كل بطولة (`Trial`) بنسحب فيها `N_U` متنافسين، فكم فائز واحد بيطلع من البطولة ويدخل حوض التزاوج؟ إذن لو عايزين `N_p` أفراد في حوض التزاوج، هنلعب كام بطولة؟",
        watchOut: "فرق كويس بين `N_U` (عدد المشاركين في البطولة الواحدة) وبين عدد الفائزين اللي بيدخلوا حوض التزاوج من كل بطولة!"
      },
      whyEn: "Only one winner is selected per tournament, so N_p tournaments are played to fill a mating pool of size N_p.",
      explanationAr: {
        questionExplain: "السؤال بيختبر فهمك الدقيق لدورة التكرار في خوارزمية `Tournament Selection` (`Slides 30–31`) والفرق بين المتغيرات `N` و `N_U` و `N_p`.",
        summary: "في اختيار البطولة الأساسي يتم اختيار فرد واحد فقط (الفائز الأعلى صلاحية) في كل بطولة، وبالتالي يجب لعب `N_p` بطولة بالضبط لتكوين حوض تزاوج حجمه `N_p`.",
        details: [
          "في كل دورة من خوارزمية `Slide 31`: نسحب `N_U` أفراد عشوائياً (`N_U ≤ N`) من المجتمع، نقارن قيم الصلاحية بينهم، ونختار الفرد صاحب أعلى صلاحية فقط كفائز واحد (`1 winner`) ونضيفه لحوض التزاوج.",
          "لأن كل بطولة تضيف فرداً واحداً فقط إلى حوض التزاوج (الذي يبدأ فارغاً)، فإننا نكرر الخطوات `1` إلى `3` عدداً يساوي `N_p` بطولة حتى يمتلئ الحوض بـ `N_p` فرداً (`N_p ≤ N`).",
          "تطبيق عملي من `Slide 32`: عندما كان `N = 8, N_U = 2, N_p = 8`، لعبنا `8` بطولات (`Trials 1..8`) واختارت كل بطولة فائزاً واحداً بالضبط لتكوين حوض التزاوج المكون من `8` أفراد."
        ],
        whyOthersWrong: "• الاختيار (A): `N_U` هو عدد المتنافسين داخل البطولة الواحدة وليس عدد الفائزين؛ فائز واحد فقط يخرج من كل بطولة.\n• الاختيار (B): حتى في البطولة الثنائية (`N_U = 2`) لا يدخل المتنافسان معاً لحوض التزاوج، بل الفائز فقط، لذا نحتاج `N_p` بطولة لا `N_p / 2`.\n• الاختيار (D): اختيار الجميع ولعب `N!` بطولة غير منطقي ولا يمت لخوارزمية البطولة بصلة."
      }
    },
    {
      num: 17,
      questionEn: "In the Tournament Selection worked example from Slide 32 (N = 8, N_U = 2, N_p = 8) with fitness values [1.0, 2.1, 3.1, 4.0, 4.6, 1.9, 1.8, 4.5], if Trial 1 pits (2, 4) and Trial 4 pits (4, 5), which individuals win Trial 1 and Trial 4 respectively?",
      options: {
        A: "Individual 2 and Individual 4",
        B: "Individual 4 and Individual 5",
        C: "Individual 4 and Individual 4",
        D: "Individual 2 and Individual 5"
      },
      answer: "B",
      hintAr: {
        questionExplain: "السؤال تطبيق مباشر على المثال المحلول لاختيار البطولة في `Slide 32`: عندك قيم صلاحية الأفراد `1..8` هي `[1.0, 2.1, 3.1, 4.0, 4.6, 1.9, 1.8, 4.5]`، والمطلوب تحديد الفائز في الجولة `1` بين `(2, 4)` والفائز في الجولة `4` بين `(4, 5)`.",
        conceptClue: "استخرج قيمة الـ `Fitness` لكل فرد من المصفوفة حسب رقمه من `1` إلى `8`، ثم قارن بين المتنافسين في كل جولة على حدة — الفرد صاحب قيمة الصلاحية الأكبر في المباراة هو الفائز!",
        watchOut: "تأكد إنك بتقارن قيم الـ `Fitness` بتاعة الأفراد (`2.1, 4.0, 4.6`) مش أرقام الفهرس بتاعتهم بالصدفة، وتأكد من ترتيب الإجابة `respectively`!"
      },
      whyEn: "Trial 1 compares Ind 2 (2.1) vs Ind 4 (4.0) → winner is 4; Trial 4 compares Ind 4 (4.0) vs Ind 5 (4.6) → winner is 5.",
      explanationAr: {
        questionExplain: "السؤال بيختبر قدرتك على تتبّع جولات المثال المحلول لاختيار البطولة الثنائية (`N_U = 2`) في `Slide 32` واستخراج الفائز الصحيح في كل جولة بمقارنة الصلاحية.",
        summary: "في الجولة `1` يتنافس الفرد `2` (`2.1`) مع الفرد `4` (`4.0`) فيفوز الفرد `4`؛ وفي الجولة `4` يتنافس الفرد `4` (`4.0`) مع الفرد `5` (`4.6`) فيفوز الفرد `5`.",
        details: [
          "قيم الصلاحية المعطاة في جدول الإدخال: `f(1)=1.0`، `f(2)=2.1`، `f(3)=3.1`، `f(4)=4.0`، `f(5)=4.6`، `f(6)=1.9`، `f(7)=1.8`، و `f(8)=4.5`.",
          "في الجولة `1` (`Trial 1`): نقارن بين الفردين `2` و `4` ← `max(2.1, 4.0) = 4.0`، إذن الفائز الذي يدخل حوض التزاوج هو الفرد `4`.",
          "في الجولة `4` (`Trial 4`): نقارن بين الفردين `4` و `5` ← `max(4.0, 4.6) = 4.6`، إذن الفائز هو الفرد `5` (أعلى صلاحية في المجتمع كله).",
          "لاحظ خاصية التكرار في المثال نفسه: الفرد `4` فاز في الجولتين `1` و `7` فدخل حوض التزاوج مرتين، بينما خسر أمام الفرد الأقوى `5` في الجولة `4`."
        ],
        whyOthersWrong: "• الاختيار (A): اختار الأضعف في كلتا الجولتين (`2.1 < 4.0` و `4.0 < 4.6`) وده عكس قاعدة اختيار الأعلى صلاحية!\n• الاختيار (C): صحيح في الجولة `1` لكن خاطئ في الجولة `4` لأن `f(5) = 4.6 > 4.0 = f(4)`.\n• الاختيار (D): خاطئ في الجولة `1` لأن `f(4) = 4.0 > 2.1 = f(2)`."
      }
    },
    {
      num: 18,
      questionEn: "Which of the following is one of the three variations ('twists') to basic Tournament Selection listed in Slide 33?",
      options: {
        A: "Remove each winner from the population after picking",
        B: "Set tournament size N_U = 0 to avoid comparing fitness",
        C: "Scale every fitness score by 80% before roulette spins",
        D: "Discard the highest-fitness candidate prior to round 1"
      },
      answer: "A",
      hintAr: {
        questionExplain: "السؤال بيسأل عن واحد من الـ `3` تعديلات أو تنويعات (`Twists`) اللي ممكن إضافتها على خوارزمية اختيار البطولة الأساسية في `Slide 33`.",
        conceptClue: "افتكر التعديلات التلاتة في `Slide 33`: (1) تغيير حجم البطولة `N_U` (`2,3` أو `50% N` أو `N_U ≈ N`)؛ (2) منع تكرار نفس الفرد في حوض التزاوج إزاي؟ (3) استبدال أسوأ فرد في حوض التزاوج باللي ما فازوش في أي جولة.",
        watchOut: "استبعد أي تعديل غير منطقي زي جعل `N_U = 0` أو حذف الأعلى صلاحية أو خلطها بعجلة الروليت!"
      },
      whyEn: "Slide 33's second twist discards an individual from the current population once selected into the mating pool, disallowing repetition.",
      explanationAr: {
        questionExplain: "السؤال بيختبر حفظك وفهمك للتعديلات أو التنويعات الثلاثة (`Three Twists`) التي يمكن إدخالها على خوارزمية اختيار البطولة الأساسية كما وردت في `Slide 33`.",
        summary: "أحد التعديلات الثلاثة في `Slide 33` هو استبعاد الفرد المختار من المجتمع الحالي بمجرد دخوله حوض التزاوج (`Discarded from current population`) لمنع تكرار اختيار نفس الفرد أكثر من مرة.",
        details: [
          "التعديل `1`: تنويع حجم البطولة `N_U` بين قيم صغيرة (`2, 3` لتنوع أعلى)، أو متوسطة (`50%` من `N`)، أو كبيرة (`N_U ≈ N` لضغط اختيار مرتفع جداً يقرّبها من الاختيار الحتمي للأفضل).",
          "التعديل `2`: السحب بدون إرجاع (`Without replacement`) — بمجرد فوز فرد واختياره لحوض التزاوج يتم استبعاده من المجتمع الحالي فلا يُسمح بتكرار اختياره أكثر من مرة.",
          "التعديل `3`: تعزيز التنوع (`Diversity boost`) — استبدال أسوأ فرد موجود داخل حوض التزاوج بأفراد لم يفوزوا في أي جولة (`Not winners in any trials`)."
        ],
        whyOthersWrong: "• الاختيار (B): جعل `N_U = 0` مستحيل عملياً لأنه يعني عدم وجود متنافسين في البطولة أصلاً.\n• الاختيار (C): ضرب الصلاحية في `80%` وتدوير عجلة روليت لا علاقة له باختيار البطولة.\n• الاختيار (D): حذف أعلى فرد صلاحية قبل البدء يخالف تماماً هدف `GA` في ترقية أفضل الحلول."
      }
    },
    {
      num: 19,
      questionEn: "In the Steady-State Selection algorithm (Slide 35) with sample size N and parameter N_U < N, what happens during each iteration?",
      options: {
        A: "Mutate N_U random candidates and clone all remaining ones",
        B: "Spin a roulette wheel N_U times and reset cumulative sums",
        C: "Pick N_U weakest into pool and delete the N_U fittest",
        D: "Add top N_U to mating pool and drop worst N_U"
      },
      answer: "D",
      hintAr: {
        questionExplain: "السؤال بيسأل عن الخطوات الثلاثة اللي بتحصل في كل دورة (`Iteration`) من خوارزمية اختيار الحالة المستقرة (`Steady-State Selection`) في `Slide 35` لمعامل `N_U < N`.",
        conceptClue: "افتكر التناظر الواضح في الـ `3` خطوات لخوارزمية الحالة المستقرة: في كل دورة بناخد أفضل `N_U` أفراد من حيث الصلاحية ونضيفهم لحوض التزاوج، وفي المقابل بنعمل إيه لأسوأ `N_U` أفراد موجودين في العينة؟",
        watchOut: "انتبه للاختيار المعكوس اللي بيضيف الأسوأ ويحذف الأفضل! في `Steady-State` إحنا بنرقّي الأعلى صلاحية ونطرد الأسوأ صلاحية."
      },
      whyEn: "Slide 35 defines one iteration of Steady-State selection as: (1) select N_U highest-fitness individuals, (2) add them to the mating pool, and (3) remove N_U worst-fitness individuals from the sample.",
      explanationAr: {
        questionExplain: "السؤال بيختبر حفظك وفهمك للخطوات الثلاثة الدقيقة التي تُنفَّذ في كل تكرار داخل خوارزمية اختيار الحالة المستقرة (`Steady-State Selection`) في `Slide 35`.",
        summary: "في كل دورة من `Steady-State Selection` نختار أعلى `N_U` أفراد في الصلاحية ونضيفهم إلى حوض التزاوج (`Mating pool`)، ثم نحذف أسوأ `N_U` أفراد في الصلاحية من العينة، ونكرر حتى نصل للحجم المطلوب.",
        details: [
          "الخطوة `1`: من العينة المعطاة ذات الحجم `N` (بشرط `N_U < N`) نختار `N_U` أفراد أصحاب أعلى قيم صلاحية (`Highest fitness values`).",
          "الخطوة `2`: نضيف هؤلاء الـ `N_U` أفراد الذين تم اختيارهم في الخطوة الأولى مباشرةً إلى حوض التزاوج (`Mating pool`).",
          "الخطوة `3`: نقوم بإزالة وحذف `N_U` أفراد أصحاب أسوأ قيم صلاحية (`Worst fitness values`) من العينة الحالية.",
          "بهذا تكتمل دورة واحدة، ونكرر الخطوات الثلاث حتى نحصل على حوض التزاوج بالحجم المرغوب فيه مع التخلص التدريجي من أضعف الأفراد."
        ],
        whyOthersWrong: "• الاختيار (A): `Steady-State Selection` عملية اختيار لحوض التزاوج وليست طفرة عشوائية ونسخ للجميع.\n• الاختيار (B): دوران عجلة الروليت والاحتمالات التراكمية يخصان `Roulette-Wheel Selection` وليس `Steady-State`.\n• الاختيار (C): عكس الخوارزمية تماماً فاختار الأسوأ وحذف الأفضل، وده يدمّر جودة الجيل!"
      }
    },
    {
      num: 20,
      questionEn: "What is the main mechanism and purpose of Elitism in Genetic Algorithms (Slide 37)?",
      options: {
        A: "Copy top elite class directly into the next generation",
        B: "Replace the entire population with fresh random strings",
        C: "Force every candidate to share an identical fitness score",
        D: "Block the fittest candidate from entering next generation"
      },
      answer: "A",
      hintAr: {
        questionExplain: "السؤال بيسأل عن الآلية الأساسية والهدف من النخبوية (`Elitism`) في الخوارزميات الجينية كما اتشرحت في `Slide 37` (ورسمتها المميزة).",
        conceptClue: "افتكر رسمة `Slide 37`: قسمنا المجتمع إلى `Elite 1` اللي بيروح مباشرةً للجيل الجاي / حوض التزاوج عشان نضمن وجوده وما يضيعش، وباقي الأفراد (`Elite 2 ... Elite n`) بنختار منهم إزاي؟",
        watchOut: "انتبه من الخلط بين النخبوية وبين التخلص من الأفضل! كلمة `Elite` معناها «النخبة» يعني الأعلى صلاحية اللي لازم نحافظ عليهم."
      },
      whyEn: "Elitism identifies the fittest elite class first and copies them directly into the next generation to guarantee they are never lost, while selecting remaining individuals using any standard scheme.",
      explanationAr: {
        questionExplain: "السؤال بيختبر فهمك لمفهوم وآلية النخبوية (`Elitism`) كما وردت في `Slide 37` ودورها الحيوي في حماية أفضل الحلول المكتشفة من الضياع عبر الأجيال.",
        summary: "تقوم النخبوية (`Elitism`) بتحديد فئة النخبة الأعلى صلاحية أولاً ثم نسخها مباشرة (`Directly copied`) إلى الجيل التالي لضمان بقائها، بينما يتم اختيار باقي الأفراد بأي طريقة اختيار سابقة.",
        details: [
          "بدون `Elitism`، قد يُفقد أفضل حل وصل إليه الـ `GA` بسبب العشوائية في الاختيار أو تعديل جيناته أثناء `Crossover` و `Mutation`.",
          "رسمة `Slide 37` توضح بوضوح: `Elite 1` ينتقل مباشرةً لضمان وجوده في الجيل التالي، بينما `Elite 2 ... Elite n` يُختار منها باستخدام أي استراتيجية سبق شرحها (`Roulette-Wheel`, `Rank-based`, `Tournament`, `Steady-state`).",
          "لذلك تضمن النخبوية أن أفضل صلاحية في الجيل التالي لا تقل أبداً عن أفضل صلاحية في الجيل الحالي (تحسّن رتيب أو ثابت لأفضل حل)."
        ],
        whyOthersWrong: "• الاختيار (B): استبدال المجتمع بالكامل بسلاسل عشوائية يمسح كل التقدم المحرز وهو عكس فكرة النخبوية تماماً.\n• الاختيار (C): توحيد قيم الصلاحية للجميع يلغي التمييز بين النخبة والضعفاء.\n• الاختيار (D): منع الفرد الأصلح من دخول الجيل القادم يعاكس تعريف وهدف `Elitism` بنسبة `100%`."
      }
    }
  ]],
  problems: [
    {
      "id": "ail5-p1",
      "kind": "notebook",
      "slideRef": "Lecture 05 · Slides 17–19",
      "shortLabelAr": "عجلة الروليت (8 أفراد)",
      "titleEn": "Problem 1: Roulette-Wheel Selection — Probabilities, Cumulative Intervals & Tally",
      "titleAr": "المسألة 1: تطبيق عجلة الروليت كاملةً على 8 أفراد وحساب التراكمي والتكرارات",
      "givenEn": "Population of N = 8 individuals with fitness values f = [1.01, 2.11, 3.11, 4.01, 4.66, 1.91, 1.93, 4.51] (Σfᵢ = 23.25). Eight uniform random numbers generated in [0, 1] are: r = [0.26, 0.04, 0.48, 0.43, 0.09, 0.30, 0.61, 0.89].",
      "requiredEn": "Compute pᵢ = fᵢ / Σf, cumulative probabilities Pᵢ, selection intervals (Pᵢ₋₁, Pᵢ], and map all 8 random numbers to determine each individual's Tally.",
      "dataBlocks": [
        {
          "type": "table",
          "headers": [
            "Ind",
            "fᵢ",
            "pᵢ (≈)",
            "Pᵢ (Cum.)",
            "Interval (Pᵢ₋₁, Pᵢ]",
            "Random r (Row)",
            "Tally (Hits)"
          ],
          "rows": [
            [
              "1",
              "1.01",
              "0.05",
              "0.05",
              "(0.00, 0.05]",
              "0.26 → Ind 3",
              "I  (r=0.04)"
            ],
            [
              "2",
              "2.11",
              "0.09",
              "0.14",
              "(0.05, 0.14]",
              "0.04 → Ind 1",
              "I  (r=0.09)"
            ],
            [
              "3",
              "3.11",
              "0.13",
              "0.27",
              "(0.14, 0.27]",
              "0.48 → Ind 5",
              "I  (r=0.26)"
            ],
            [
              "4",
              "4.01",
              "0.17",
              "0.44",
              "(0.27, 0.44]",
              "0.43 → Ind 4",
              "II (r=0.30, 0.43)"
            ],
            [
              "5",
              "4.66",
              "0.20",
              "0.64",
              "(0.44, 0.64]",
              "0.09 → Ind 2",
              "II (r=0.48, 0.61)"
            ],
            [
              "6",
              "1.91",
              "0.08",
              "0.72",
              "(0.64, 0.72]",
              "0.30 → Ind 4",
              "— (0)"
            ],
            [
              "7",
              "1.93",
              "0.08",
              "0.80",
              "(0.72, 0.80]",
              "0.61 → Ind 5",
              "— (0)"
            ],
            [
              "8",
              "4.51",
              "0.20",
              "1.00",
              "(0.80, 1.00]",
              "0.89 → Ind 8",
              "I  (r=0.89)"
            ]
          ]
        }
      ],
      "formulas": [
        {
          "labelEn": "Roulette-Wheel Probability & Cumulative Selection Rule",
          "math": "pᵢ = fᵢ / Σfₖ,    Pⱼ = Σ_{k=1}^{j} pₖ,    Select j such that P_{j−1} < r ≤ Pⱼ",
          "latex": "p_i = \\frac{f_i}{\\sum_{k=1}^{N} f_k}, \\qquad P_j = \\sum_{k=1}^{j} p_k, \\qquad P_{j-1} < r \\le P_j",
          "noteAr": "دائماً آخر احتمال تراكمي `P_N = 1.00`، وأول فرد يغطي الفترة `(0, p₁]`."
        }
      ],
      "examSteps": [
        {
          "titleEn": "Step 1: Compute Total Fitness Σfᵢ and Individual Probabilities pᵢ",
          "textEn": "Sum all 8 fitness values: 1.01 + 2.11 + 3.11 + 4.01 + 4.66 + 1.91 + 1.93 + 4.51 = 23.25. Divide each fᵢ by 23.25:",
          "math": "p = [0.05, 0.09, 0.13, 0.17, 0.20, 0.08, 0.08, 0.20]   (sum = 1.00)",
          "latex": "\\sum f_i = 23.25 \\implies p_5 = \\frac{4.66}{23.25} \\approx 0.20,\\; p_8 = \\frac{4.51}{23.25} \\approx 0.20"
        },
        {
          "titleEn": "Step 2: Build Cumulative Probabilities Pᵢ",
          "textEn": "Add probabilities successively from top to bottom:",
          "math": "P = [0.05, 0.14, 0.27, 0.44, 0.64, 0.72, 0.80, 1.00]",
          "latex": "P_1=0.05,\\; P_2=0.14,\\; P_3=0.27,\\; P_4=0.44,\\; P_5=0.64,\\; P_6=0.72,\\; P_7=0.80,\\; P_8=1.00"
        },
        {
          "titleEn": "Step 3: Map Each Random r Using P_{j−1} < r ≤ Pⱼ",
          "textEn": "Match each of the 8 draws to its interval:",
          "math": "0.26→3, 0.04→1, 0.48→5, 0.43→4, 0.09→2, 0.30→4, 0.61→5, 0.89→8  ⇒  Pool = {1, 2, 3, 4, 4, 5, 5, 8}",
          "latex": "\\text{Selected Mating Pool} = \\{1,\\; 2,\\; 3,\\; 4,\\; 4,\\; 5,\\; 5,\\; 8\\}"
        }
      ],
      "finalAnswerEn": "Mating Pool = {1, 2, 3, 4, 4, 5, 5, 8} (Ind 4 & 5 selected twice; Ind 6 & 7 not selected).",
      "finalAnswerAr": "تجمع التزاوج الناتج هو `{1, 2, 3, 4, 4, 5, 5, 8}` (الفردان `4` و `5` تكررا مرتين لارتفاع صلاحيتهما، والفردان `6` و `7` لم يُختارا).",
      "explanationAr": {
        "overview": "دي أهم مسألة عملية في المحاضرة الخامسة: تحويل الصلاحيات إلى نسب `pᵢ`، ثم جمع تراكمي `Pᵢ`، ثم تسقيط كل رقم عشوائي `r` داخل الفترة المناسبة `P_{j−1} < r ≤ Pⱼ`.",
        "steps": [
          "اجمع كل الصلاحيات (`23.25`) واقسم كل فرد عليها للحصول على `pᵢ` (تأكد أن مجموعها يساوي `1.00`).",
          "كوّن العمود التراكمي `Pᵢ` بجمع كل `pᵢ` على ما قبله.",
          "لكل رقم عشوائي `r`، ابحث عن أول `Pⱼ` أكبر من أو يساوي `r`: مثلاً `r = 0.48` أكبر من `P₄ = 0.44` وأصغر من `P₅ = 0.64` إذن يختار الفرد `5`."
        ],
        "examTip": "تذكّر سؤال Slide 20: هل عجلة الروليت حساسة لترتيب الأفراد في الجدول؟ الإجابة **لا**، لأن عرض فترة كل فرد `pᵢ` يظل ثابتاً مهما غيّرت ترتيبه!"
      }
    },
    {
      "id": "ail5-p2",
      "kind": "notebook",
      "slideRef": "Lecture 05 · Slides 21–22",
      "shortLabelAr": "مشكلة الهيمنة في الروليت",
      "titleEn": "Problem 2: Super-Fit Dominance & Expected Selection Counts in Roulette-Wheel",
      "titleAr": "المسألة 2: حساب عدد مرات الاختيار المتوقعة وإثبات مشكلة هيمنة الفرد الفائق",
      "givenEn": "A population of N = 4 individuals has fitness values f₁ = 0.40, f₂ = 0.05, f₃ = 0.03, f₄ = 0.02.",
      "requiredEn": "Compute selection probabilities pᵢ, percentage wheel areas, and expected selection counts Eᵢ = N · pᵢ, then explain the drawback.",
      "dataBlocks": [
        {
          "type": "table",
          "headers": [
            "Individual",
            "Fitness fᵢ",
            "Probability pᵢ",
            "Wheel Share %",
            "Expected Count Eᵢ = 4 × pᵢ"
          ],
          "rows": [
            [
              "1 (Super-fit)",
              "0.40",
              "0.80",
              "80%",
              "3.20"
            ],
            [
              "2",
              "0.05",
              "0.10",
              "10%",
              "0.40"
            ],
            [
              "3",
              "0.03",
              "0.06",
              "6%",
              "0.24"
            ],
            [
              "4",
              "0.02",
              "0.04",
              "4%",
              "0.16"
            ]
          ]
        }
      ],
      "formulas": [
        {
          "labelEn": "Selection Share & Expected Count Formula",
          "math": "pᵢ = fᵢ / Σf,      Eᵢ = N × pᵢ",
          "latex": "p_i = \\frac{f_i}{\\sum f_k}, \\qquad E_i = N \\cdot p_i",
          "noteAr": "حاصل جمع القيم المتوقعة `ΣEᵢ` يساوي دائماً حجم المجتمع `N = 4`."
        }
      ],
      "examSteps": [
        {
          "titleEn": "Step 1: Sum Fitness & Compute Shares",
          "textEn": "Σf = 0.40 + 0.05 + 0.03 + 0.02 = 0.50:",
          "math": "p₁ = 0.40/0.50 = 0.80 (80%),  p₂ = 0.10 (10%),  p₃ = 0.06 (6%),  p₄ = 0.04 (4%)",
          "latex": "p_1 = 0.80,\\; p_2 = 0.10,\\; p_3 = 0.06,\\; p_4 = 0.04"
        },
        {
          "titleEn": "Step 2: Calculate Expected Counts Eᵢ = N · pᵢ (N = 4)",
          "textEn": "Multiply each probability by N = 4:",
          "math": "E₁ = 4(0.80) = 3.20,  E₂ = 4(0.10) = 0.40,  E₃ = 4(0.06) = 0.24,  E₄ = 4(0.04) = 0.16",
          "latex": "E_1 = 3.20,\\; E_2 = 0.40,\\; E_3 = 0.24,\\; E_4 = 0.16"
        },
        {
          "titleEn": "Step 3: State the Algorithmic Drawback",
          "textEn": "Individual 1 captures 80% of the mating pool (~3.2 out of 4 slots), crowding out Individuals 2–4.",
          "math": "Result: Loss of diversity → Premature convergence to a local optimum.",
          "latex": "\\text{80\\% dominance} \\implies \\text{Loss of diversity \\& Premature convergence}"
        }
      ],
      "finalAnswerEn": "E = [3.20, 0.40, 0.24, 0.16]; Individual 1 dominates 80% of the wheel → lesser diversity and premature convergence.",
      "finalAnswerAr": "عدد الاختيارات المتوقعة `[3.20, 0.40, 0.24, 0.16]`؛ سيطرة الفرد الأول على `80%` من العجلة تقتل التنوع وتسبب تقارباً مبكراً لحل محلي (`Local Optimum`).",
      "explanationAr": {
        "overview": "المثال ده بيشرح بالضبط ليه العلماء ابتكروا `Rank-based` و `Tournament Selection` كبدائل لعجلة الروليت لما يكون في فرد واحد صلاحيته أعلى بكثير من الباقي.",
        "steps": [
          "احسب المجموع `0.50` ثم اقسم كل صلاحية عليه لتحصل على النسب `80%, 10%, 6%, 4%`.",
          "اضرب كل نسبة في `N = 4` فتحصل على `E₁ = 3.20` مقابل `E₄ = 0.16` فقط."
        ],
        "examTip": "تأكد من حفظ المصطلحين بالإنجليزي لأنهم يتكرران في الأسئلة: `Loss of diversity` و `Premature convergence to a local optimum`."
      }
    },
    {
      "id": "ail5-p3",
      "kind": "notebook",
      "slideRef": "Lecture 05 · Slide 32",
      "shortLabelAr": "اختيار البطولة الثنائية Tournament",
      "titleEn": "Problem 3: Binary Tournament Selection Worked Trace (N = 8, N_U = 2, N_p = 8)",
      "titleAr": "المسألة 3: تتبّع 8 مباريات في اختيار البطولة الثنائية (Tournament Selection)",
      "givenEn": "Population size N = 8 with fitness values: Ind 1 = 1.0, Ind 2 = 2.1, Ind 3 = 3.1, Ind 4 = 4.0, Ind 5 = 4.6, Ind 6 = 1.9, Ind 7 = 1.8, Ind 8 = 4.5. Tournament size N_U = 2, Mating pool size N_p = 8. The 8 randomly paired trials are: (2,4), (3,8), (1,3), (4,5), (1,6), (1,2), (4,2), (8,3).",
      "requiredEn": "Determine the winner of each of the 8 binary tournaments and construct the resulting Mating Pool.",
      "dataBlocks": [
        {
          "type": "table",
          "headers": [
            "Trial",
            "Random Pair",
            "Fitness Comparison",
            "Winner"
          ],
          "rows": [
            [
              "1",
              "(2, 4)",
              "2.1 vs. 4.0",
              "Ind 4"
            ],
            [
              "2",
              "(3, 8)",
              "3.1 vs. 4.5",
              "Ind 8"
            ],
            [
              "3",
              "(1, 3)",
              "1.0 vs. 3.1",
              "Ind 3"
            ],
            [
              "4",
              "(4, 5)",
              "4.0 vs. 4.6",
              "Ind 5"
            ],
            [
              "5",
              "(1, 6)",
              "1.0 vs. 1.9",
              "Ind 6"
            ],
            [
              "6",
              "(1, 2)",
              "1.0 vs. 2.1",
              "Ind 2"
            ],
            [
              "7",
              "(4, 2)",
              "4.0 vs. 2.1",
              "Ind 4"
            ],
            [
              "8",
              "(8, 3)",
              "4.5 vs. 3.1",
              "Ind 8"
            ]
          ]
        }
      ],
      "formulas": [
        {
          "labelEn": "Binary Tournament Selection Rule (Slide 31)",
          "math": "Winner = arg max { f(a), f(b) }   repeated N_p = 8 times (1 winner per tournament)",
          "latex": "\\text{Winner}_t = \\arg\\max_{i \\in S_t} f(i), \\qquad |S_t| = N_U = 2, \\quad t = 1,\\dots,N_p",
          "noteAr": "في كل بطولة نقارن بين `N_U` أفراد عشوائيين ويفوز صاحب الصلاحية الأعلى (وعند التساوي نختار عشوائياً)."
        }
      ],
      "examSteps": [
        {
          "titleEn": "Step 1: Resolve Trials 1–4",
          "textEn": "Pick the higher fitness in each pair:",
          "math": "(2,4): 4.0>2.1→4;   (3,8): 4.5>3.1→8;   (1,3): 3.1>1.0→3;   (4,5): 4.6>4.0→5",
          "latex": "\\text{Trials 1–4 Winners} = \\{4,\\; 8,\\; 3,\\; 5\\}"
        },
        {
          "titleEn": "Step 2: Resolve Trials 5–8",
          "textEn": "Pick the higher fitness in the remaining 4 pairs:",
          "math": "(1,6): 1.9>1.0→6;   (1,2): 2.1>1.0→2;   (4,2): 4.0>2.1→4;   (8,3): 4.5>3.1→8",
          "latex": "\\text{Trials 5–8 Winners} = \\{6,\\; 2,\\; 4,\\; 8\\}"
        },
        {
          "titleEn": "Step 3: Assemble Final Mating Pool",
          "textEn": "Combine all 8 winners (notice Ind 1 with lowest fitness 1.0 never won, while Ind 4 & 8 won twice):",
          "math": "Mating Pool = {4, 8, 3, 5, 6, 2, 4, 8}",
          "latex": "\\text{Mating Pool} = \\{4,\\; 8,\\; 3,\\; 5,\\; 6,\\; 2,\\; 4,\\; 8\\}"
        }
      ],
      "finalAnswerEn": "Mating Pool = {4, 8, 3, 5, 6, 2, 4, 8} (8 tournaments total, 1 winner each).",
      "finalAnswerAr": "تجمع التزاوج الناتج = `{4, 8, 3, 5, 6, 2, 4, 8}` بعد إجراء `N_p = 8` بطولات (فائز واحد من كل بطولة).",
      "explanationAr": {
        "overview": "اختيار البطولة (`Tournament Selection`) أسرع حسابياً من عجلة الروليت ومن الاختيار بالرتبة لأنه لا يحتاج لحساب مجموع تراكمي ولا ترتيب المجتمع كله.",
        "steps": [
          "في كل محاولة، قارن صلاحية الفردين المختارين عشوائياً وأضف الفائز لتجمع التزاوج.",
          "لاحظ أن الفرد الأضعف (`Ind 1 = 1.0`) لم يفز بأي مباراة رغم دخوله 3 مرات، بينما الأقوياء (`Ind 4, 8`) فازوا مرتين."
        ],
        "examTip": "تذكّر القاعدة: كل بطولة تُخرج فائزاً واحداً فقط، لذلك نحتاج بالضبط `N_p` بطولة لتكوين حوض تزاوج حجمه `N_p`!"
      }
    }
  ]
});
