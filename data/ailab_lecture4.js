window.AILAB_LECTURES.push({
  id: 4,
  number: 4,
  titleEn: "Solution Encoding in Genetic Algorithms",
  titleAr: "طرق تمثيل وتشفير الحلول في الخوارزميات الجينية",
  subtitleAr: "مصطلحات GA، الجينوتايب والفينوتايب، التشفير الثنائي ومسألة Knapsack، التشفير الحقيقي، تشفير التباديل ومسألة TSP، ومشغلات التباديل",
  summarySections: [
    {
      id: "ail4-fit",
      titleEn: "Where Does Encoding Fit in a Genetic Algorithm?",
      slideRef: "Lecture 4 · Slides 1–3",
      blocks: [
        {
          type: "list",
          titleEn: "Lecture Agenda:",
          items: [
            "Introduction to Solution Encoding.",
            "Chromosome, Gene, Allele, Genotype, and Phenotype.",
            "Why Is Solution Encoding Important?",
            "Types of Solution Encoding: Binary Encoding (Application 1: 0/1 Knapsack Problem), Real-Valued Encoding, Permutation Encoding (Application 2: Travelling Salesman Problem), Tree Encoding (brief introduction).",
            "Comparison Between Different Encoding Techniques."
          ]
        },
        {
          type: "list",
          ordered: true,
          titleEn: "Where Encoding Fits in the GA Workflow (6 Steps):",
          items: [
            "Define the problem and its decision variables.",
            "Choose a representation (encoding).",
            "Initialize a population of chromosomes.",
            "Decode and evaluate candidates using a fitness function.",
            "Select parents; apply crossover and mutation.",
            "Replace individuals and repeat until a stopping condition is met."
          ]
        },
        {
          type: "callout",
          kind: "important",
          titleEn: "Core Role of Solution Encoding",
          textEn: "Encoding defines how candidate solutions are represented before evaluation and variation."
        }
      ],
      detailExplainAr: {
        summary: "التشفير (`Solution Encoding`) هو حجر الأساس في تصميم أي خوارزمية جينية (`GA`)؛ لأنه يحدد الشكل الداخلي اللي هتمثل بيه كل حل مقترح قبل ما تقيّمه أو تعمل عليه تزاوج وطفرة.",
        points: [
          "في الخطوة `1` بنفهم المسألة كويس ونحدد متغيرات القرار (`Decision Variables`) اللي بنحاول نلاقي لها أفضل قيم (زي هل ناخد العنصر ولا لأ في `Knapsack`، أو ترتيب المدن في `TSP`).",
          "في الخطوة `2` — وده مكان الـ `Encoding` — بنختار طريقة التمثيل المناسبة لطبيعة المتغيرات (ثنائي `Binary`، أعداد حقيقية `Real-Valued`، تباديل `Permutation`، أو شجرة `Tree`).",
          "من الخطوة `3` لحد الخطوة `6` كل عمليات الـ `GA` (تكوين الـ `Population`، فك التشفير `Decode` وحساب الـ `Fitness`، الاختيار `Selection`، التزاوج `Crossover` والطفرة `Mutation`، ثم الإحلال والتكرار حتى شرط التوقف) بتعتمد بالكامل على التشفير اللي اخترناه في الخطوة `2`.",
          "اختيار تمثيل غلط من البداية ممكن يخلي التزاوج والطفرة يطلعوا حلول غير صالحة (`Invalid Solutions`) أو يصعّب الوصول للحل الأمثل."
        ],
        examTip: "احفظ ترتيب الـ `6` خطوات كويس: التشفير (`Choose a representation / encoding`) هو الخطوة رقم `2` مباشرة بعد تعريف المسألة وقبل تهيئة الـ `Population`!"
      }
    },
    {
      id: "ail4-terms",
      titleEn: "Core GA Terminology & Genotype vs. Phenotype",
      slideRef: "Lecture 4 · Slides 4–5",
      blocks: [
        {
          type: "table",
          titleEn: "Core Genetic Algorithm Terminology:",
          headers: ["Term", "Meaning", "Example in Knapsack"],
          rows: [
            ["Individual", "One candidate solution", "One selection of items"],
            ["Population", "A set of candidate solutions", "Several binary strings"],
            ["Chromosome", "Encoded representation of an individual", "10110"],
            ["Gene", "One component of a chromosome", "Bit x₃ = 1"],
            ["Allele", "A value that a gene can take", "0 or 1"],
            ["Fitness", "Numerical measure used to evaluate a candidate", "Total value with capacity handling"]
          ]
        },
        {
          type: "definition",
          titleEn: "Genotype",
          textEn: "The internal representation manipulated by GA operators (the solution in encoded form)."
        },
        {
          type: "definition",
          titleEn: "Phenotype",
          textEn: "The interpreted candidate solution in the original problem domain (the problem-level solution). A clear genotype-to-phenotype mapping is essential for correct evaluation."
        },
        {
          type: "diagram",
          titleEn: "Genotype-to-Phenotype Decoding (Knapsack Example)",
          svg: `<svg viewBox="0 0 680 185" width="660" height="180" xmlns="http://www.w3.org/2000/svg" font-family="Inter, sans-serif">
            <rect x="16" y="24" width="248" height="106" rx="14" fill="#e2e8f0" stroke="#475569" stroke-width="1.8"/>
            <text x="140" y="50" fill="#0f172a" font-size="13.5" font-weight="800" text-anchor="middle">GENOTYPE</text>
            <text x="140" y="75" fill="#1e3a8a" font-size="14" font-weight="700" text-anchor="middle">Chromosome: 1  0  1  1  0</text>
            <g font-size="11" font-weight="600" text-anchor="middle">
              <rect x="44" y="88" width="32" height="24" rx="5" fill="#0d9488"/>
              <text x="60" y="104" fill="#ffffff">x₁=1</text>
              <rect x="82" y="88" width="32" height="24" rx="5" fill="#94a3b8"/>
              <text x="98" y="104" fill="#ffffff">x₂=0</text>
              <rect x="120" y="88" width="32" height="24" rx="5" fill="#0d9488"/>
              <text x="136" y="104" fill="#ffffff">x₃=1</text>
              <rect x="158" y="88" width="32" height="24" rx="5" fill="#0d9488"/>
              <text x="174" y="104" fill="#ffffff">x₄=1</text>
              <rect x="196" y="88" width="32" height="24" rx="5" fill="#94a3b8"/>
              <text x="212" y="104" fill="#ffffff">x₅=0</text>
            </g>
            <text x="140" y="156" fill="currentColor" font-size="12" text-anchor="middle">The solution in encoded form</text>

            <line x1="274" y1="77" x2="388" y2="77" stroke="#0d9488" stroke-width="3"/>
            <polygon points="388,70 404,77 388,84" fill="#0d9488"/>
            <rect x="292" y="48" width="88" height="22" rx="6" fill="#0d9488"/>
            <text x="336" y="63" fill="#ffffff" font-size="11.5" font-weight="700" text-anchor="middle">DECODE →</text>

            <rect x="414" y="24" width="250" height="106" rx="14" fill="#d1fae5" stroke="#059669" stroke-width="1.8"/>
            <text x="539" y="52" fill="#065f46" font-size="13.5" font-weight="800" text-anchor="middle">PHENOTYPE</text>
            <text x="539" y="84" fill="#064e3b" font-size="15" font-weight="700" text-anchor="middle">Select items 1, 3, and 4</text>
            <text x="539" y="108" fill="#047857" font-size="11.5" font-weight="600" text-anchor="middle">(Reject items 2 and 5)</text>
            <text x="539" y="156" fill="currentColor" font-size="12" text-anchor="middle">The problem-level solution</text>
          </svg>`
        }
      ],
      detailExplainAr: {
        summary: "الجدول ده والرسمة بتوضح المصطلحات الستة الأساسية اللي بتتكرر في كل مسائل الخوارزميات الجينية، مع التفرقة الجوهرية بين الـ `Genotype` (الشكل المشفر) والـ `Phenotype` (المعنى الحقيقي للحل في المسألة).",
        points: [
          "الفرق بين `Individual` و `Population` و `Chromosome`: الفرد (`Individual`) هو حل مقترح واحد، والـ `Population` هي مجموعة من الحلول المقترحة معاً، أما الـ `Chromosome` فهو التمثيل المشفر لهذا الفرد (مثل السلسلة الثنائية `10110`).",
          "الفرق الدقيق جداً بين `Gene` و `Allele`: الـ `Gene` هو خانة أو مكوّن داخل الكروموسوم (زي البت الثالث `x₃ = 1`)، بينما الـ `Allele` هي القيمة المسموح للجين ياخدها (في التشفير الثنائي هي `0` أو `1`).",
          "الـ `Fitness` هي الرقم اللي بنقيّم بيه جودة الفرد، وفي مسألة الـ `Knapsack` بتعبر عن مجموع القيم (`Total Value`) مع مراعاة قيد السعة (`Capacity Handling`).",
          "الفرق بين `Genotype` و `Phenotype`: الـ `Genotype` هو التمثيل الداخلي اللي مشغلات الـ `GA` (`Crossover`, `Mutation`) بتشتغل عليه مباشرة (`1 0 1 1 0`)، أما الـ `Phenotype` فهو تفسير الكروموسوم في مجال المسألة الأصلي بعد فك التشفير (`Decode`: اختيار العناصر `1` و `3` و `4` ورفض `2` و `5`).",
          "وجود علاقة تحويل واضحة (`Genotype-to-Phenotype mapping`) شرط أساسي عشان نقدر نقيّم كل فرد بدقة."
        ],
        examTip: "سؤال امتحان مشهور جداً: لا تخلط بين `Gene` (مكوّن/خانة الكروموسوم) و `Allele` (القيمة اللي ياخدها الجين زي `0` أو `1`)، ولا بين `Genotype` (المشفّر) و `Phenotype` (الحل المفسّر في المسألة)!"
      }
    },
    {
      id: "ail4-importance",
      titleEn: "Why Choice of Encoding Matters & Main Encoding Schemes",
      slideRef: "Lecture 4 · Slides 6–7",
      blocks: [
        {
          type: "list",
          titleEn: "Six Factors Explaining Why the Choice of Encoding Is Important:",
          items: [
            { leadEn: "Validity:", textEn: "Does every chromosome represent a legal solution?" },
            { leadEn: "Search behavior:", textEn: "Do crossover and mutation produce useful candidates?" },
            { leadEn: "Efficiency:", textEn: "How costly are encoding, decoding, and fitness evaluation?" },
            { leadEn: "Precision:", textEn: "Can the representation express the required solution accurately?" },
            { leadEn: "Operator design:", textEn: "Are standard operators suitable, or are problem-specific operators needed?" },
            { leadEn: "Problem structure:", textEn: "Does the representation preserve order, adjacency, or variable relationships?" }
          ]
        },
        {
          type: "table",
          titleEn: "Main Solution Encoding Schemes:",
          headers: ["Encoding", "Chromosome Form", "Typical Applications"],
          rows: [
            ["Binary", "A string of 0s and 1s", "Knapsack, feature selection, discrete decisions"],
            ["Integer / symbol", "A sequence of discrete values or labels", "Scheduling, assignment, allocation"],
            ["Real-valued", "A vector of real numbers", "Continuous parameter optimization"],
            ["Permutation / order", "An ordered sequence with no repeated elements", "TSP, sequencing, routing"],
            ["Tree", "A hierarchical tree of operators and operands", "Program evolution, symbolic regression"]
          ]
        },
        {
          type: "callout",
          kind: "note",
          titleEn: "Tree Encoding (Brief Introduction)",
          textEn: "Tree encoding represents each candidate solution as a hierarchical tree of operators (internal nodes) and operands (leaf nodes), commonly used in Genetic Programming for program evolution and symbolic regression."
        }
      ],
      detailExplainAr: {
        summary: "اختيار طريقة التشفير المناسبة ليس قراراً شكلياً، بل يتحكم في صلاحية الحلول، وسرعة التقارب، ودقة النتائج، ونوع مشغلات التزاوج والطفرة اللي هتحتاجها، وفي السلايدز عندنا `5` عائلات رئيسية للتشفير.",
        points: [
          "أهمية التشفير بتتلخص في `6` معايير: الصلاحية (`Validity`: هل كل كروموسوم بيمثل حل قانوني؟)، سلوك البحث (`Search behavior`: هل التزاوج والطفرة بيطلعوا حلول مفيدة؟)، الكفاءة (`Efficiency`: تكلفة التشفير وفك التشفير وتقييم الصلاحية)، الدقة (`Precision`: هل التمثيل يعبّر عن الحل بالدقة المطلوبة؟)، تصميم المشغلات (`Operator design`: هل المشغلات القياسية تنفع ولا محتاجين مشغلات خاصة بالمسألة؟)، وهيكل المسألة (`Problem structure`: هل بيحافظ على الترتيب والتجاور وعلاقات المتغيرات؟).",
          "التشفير الثنائي (`Binary`) يستخدم سلسلة من `0` و `1` وهو مثالي لمسائل الـ `Knapsack` واختيار الخصائص (`Feature selection`) والقرارات المتقطعة (`Discrete decisions`).",
          "تشفير الأعداد الصحيحة أو الرموز (`Integer / symbol`) يستخدم متتالية من قيم أو تسميات متقطعة للجدولة (`Scheduling`) والتعيين (`Assignment`) والتوزيع (`Allocation`).",
          "التشفير الحقيقي (`Real-valued`) يستخدم متجه من الأعداد الحقيقية لمسائل التحسين المستمر (`Continuous parameter optimization`).",
          "تشفير التباديل أو الترتيب (`Permutation / order`) يستخدم متتالية مرتبة بدون تكرار لمسائل `TSP` والتوجيه (`Routing`) والترتيب (`Sequencing`).",
          "تشفير الشجرة (`Tree`) يمثل الحل كشجرة هرمية من المعاملات (`Operators`) والقيم (`Operands`) ويُستخدم في تطور البرامج (`Program evolution`) والانحدار الرمزي (`Symbolic regression`)."
        ],
        examTip: "اربط كل تطبيق بالتشفير بتاعه فوراً في الامتحان: `Knapsack / Feature selection → Binary`، `Scheduling / Assignment → Integer/symbol`، `Continuous optimization → Real-valued`، `TSP / Routing → Permutation`، و `Program evolution / Symbolic regression → Tree`!"
      }
    },
    {
      id: "ail4-binary-knapsack",
      titleEn: "Binary Encoding & Application 1: The 0/1 Knapsack Problem",
      slideRef: "Lecture 4 · Slides 8–11",
      blocks: [
        {
          type: "definition",
          titleEn: "Binary Encoding",
          textEn: "A chromosome is a fixed- or variable-length string of bits (0 and 1), e.g., Individual A: [0 1 1 0 0 1 0 1] and Individual B: [1 0 0 1 1 0 1 0]. Each bit or group of bits encodes one decision variable, making binary encoding natural for yes/no or selected/not-selected decisions."
        },
        {
          type: "table",
          titleEn: "0/1 Knapsack Illustration (Slide 9 — Capacity C = 8):",
          headers: ["Object", "Weight (Wᵢ)", "Value (Vᵢ)"],
          rows: [
            ["1", "2", "10"],
            ["2", "3", "20"],
            ["3", "4", "50"],
            ["4", "5", "60"]
          ]
        },
        {
          type: "callout",
          kind: "warning",
          titleEn: "Important 0/1 Constraint",
          textEn: "Objective: Select a subset of items that maximizes total value without exceeding capacity C. Important constraint: Each item can either be selected (1) or rejected (0); we cannot select a fraction of an item, and each item can be selected at most once."
        },
        {
          type: "list",
          ordered: true,
          titleEn: "0/1 Knapsack Problem Definition & Binary Representation:",
          items: [
            "Given n items, each item has a weight (Wᵢ) and a value (Vᵢ).",
            "A knapsack has a maximum weight capacity C.",
            "Choose whether to include each item: selected (xᵢ = 1) or rejected (xᵢ = 0), so xᵢ ∈ {0, 1}.",
            "Each item can be selected at most once.",
            "Goal: maximize total value without exceeding capacity C; Chromosome length = number of items (n)."
          ]
        },
        {
          type: "formula",
          titleEn: "Mathematical Formulation: 0/1 Knapsack Objective",
          formula: "Maximize  Z = Σᵢ₌₁ⁿ Vᵢ xᵢ"
        },
        {
          type: "formula",
          titleEn: "Subject to Capacity & Binary Constraints",
          formula: "Σᵢ₌₁ⁿ Wᵢ xᵢ ≤ C ,    xᵢ ∈ {0, 1}"
        },
        {
          type: "list",
          titleEn: "Where:",
          items: [
            "Vᵢ : Value of item i.",
            "Wᵢ : Weight of item i.",
            "xᵢ = 1 : Item i is selected (included).",
            "xᵢ = 0 : Item i is not selected (excluded).",
            "C : Maximum knapsack capacity."
          ]
        }
      ],
      detailExplainAr: {
        summary: "التشفير الثنائي (`Binary Encoding`) هو التمثيل الطبيعي والأبسط لمسألة حقيبة الظهر `0/1 Knapsack Problem`؛ لأن قرار كل عنصر عبارة عن «آخده (`1`) ولا أسيبه (`0`)» بدون أي كسور.",
        points: [
          "في التشفير الثنائي، الكروموسوم بيكون سلسلة من `0` و `1` بطول ثابت أو متغير (`Fixed- or variable-length`)، وكل بت أو مجموعة بتات بتمثل متغير قرار واحد.",
          "في مسألة `0/1 Knapsack`، عندنا `n` عنصر، لكل عنصر وزن `Wᵢ` وقيمة `Vᵢ`، والشنطة ليها سعة قصوى `C`. الشرط الصارم إن كل عنصر إما يتاخد بالكامل (`xᵢ = 1`) أو يترفض (`xᵢ = 0`) — ممنوع ناخد كسر من العنصر وممنوع نكرره أكتر من مرة.",
          "طول الكروموسوم يساوي بالضبط عدد العناصر `n`، يعني في مثال سلايد `9` (`4` عناصر و `C = 8`) طول الكروموسوم `4` بتات؛ ولو جربنا الحل `0101` (العنصر `2` بوزن `3` وقيمة `20` + العنصر `4` بوزن `5` وقيمة `60`) هنلاقي الوزن الكلي `8 ≤ 8` والقيمة `80` وده الحل الأمثل في الجدول ده!",
          "الصياغة الرياضية بتتكون من دالة هدف عايزين نعظّمها `Maximize Z = Σ Vᵢ xᵢ`، تحت قيد السعة `Σ Wᵢ xᵢ ≤ C` وقيد الثنائية `xᵢ ∈ {0, 1}`."
        ],
        examTip: "خد بالك من شرط `0/1`: لو جالك في الامتحان اختيار بيقول «ممكن ناخد نص العنصر» فده `Fractional Knapsack` مش `0/1 Knapsack`! وكمان طول الكروموسوم دايماً يساوي عدد العناصر `n`."
      }
    },
    {
      id: "ail4-knapsack-example",
      titleEn: "Worked Example, Capacity Constraint Handling & Binary Trade-offs",
      slideRef: "Lecture 4 · Slides 12–15",
      blocks: [
        {
          type: "table",
          titleEn: "Worked Example — Items & Knapsack Capacity (C = 50):",
          headers: ["Item", "Weight (wᵢ)", "Value (vᵢ)"],
          rows: [
            ["1", "10", "60"],
            ["2", "20", "100"],
            ["3", "30", "120"]
          ]
        },
        {
          type: "text",
          textEn: "A chromosome has three genes: [x₁ x₂ x₃]. Example: [1 0 1] means select Item 1 and Item 3; reject Item 2. For 3 items there are 2³ = 8 possible chromosomes, including 000 (empty selection: weight 0, value 0, feasible)."
        },
        {
          type: "table",
          titleEn: "Decoding All Non-Empty Knapsack Chromosomes (C = 50):",
          headers: ["Chromosome", "Selected Items", "Total Weight", "Total Value", "Feasible? (C = 50)"],
          rows: [
            ["100", "1", "10", "60", "Yes"],
            ["010", "2", "20", "100", "Yes"],
            ["001", "3", "30", "120", "Yes"],
            ["110", "1, 2", "30", "160", "Yes"],
            ["101", "1, 3", "40", "180", "Yes"],
            ["011", "2, 3", "50", "220", "Yes (Best)"],
            ["111", "1, 2, 3", "60", "280", "No"]
          ]
        },
        {
          type: "example",
          titleEn: "Interpreting the Best Feasible Knapsack Solution",
          badgeAr: "Worked Example",
          given: [
            "Items: (w₁=10, v₁=60), (w₂=20, v₂=100), (w₃=30, v₃=120)",
            "Capacity C = 50"
          ],
          steps: [
            { titleEn: "Best Chromosome:", math: "[0 1 1]  →  Item 1: rejected, Item 2: selected, Item 3: selected" },
            { titleEn: "Total Weight:", math: "20 + 30 = 50 ≤ 50  (Feasible)" },
            { titleEn: "Total Value:", math: "100 + 120 = 220  (Maximum among all feasible combinations)" }
          ],
          finalAnswer: "Best Feasible Solution: [0 1 1] with Total Weight = 50 and Total Value = 220"
        },
        {
          type: "list",
          titleEn: "How GA Handles the Capacity Constraint:",
          items: [
            { leadEn: "Feasible chromosome:", textEn: "total weight ≤ capacity (C)." },
            { leadEn: "Infeasible chromosome:", textEn: "total weight > capacity (C)." },
            { leadEn: "Penalty approach:", textEn: "reduce fitness when capacity is exceeded using a penalty factor λ." },
            { leadEn: "Repair approach:", textEn: "remove selected items until the chromosome becomes feasible." },
            { leadEn: "Alternative:", textEn: "use constraint-aware selection or specialized operators." }
          ]
        },
        {
          type: "formula",
          titleEn: "Example Penalty Fitness Function (λ controls penalty severity)",
          formula: "Fitness = Total Value − λ × Excess Weight ,    Excess Weight = max(0, Total Weight − C)"
        },
        {
          type: "table",
          titleEn: "Binary Encoding: Advantages and Limitations:",
          headers: ["Advantages", "Limitations"],
          rows: [
            ["Simple and compact for discrete decisions.", "Real variables require an encoding/decoding scheme."],
            ["Easy to implement standard bit-level crossover and mutation.", "Precision depends on chromosome length."],
            ["Naturally represents inclusion/exclusion and Boolean variables.", "Some binary operators may disrupt meaningful groups of bits."]
          ]
        }
      ],
      detailExplainAr: {
        summary: "المثال المحلول لـ `3` عناصر بسعة `C = 50` بيوريك إزاي نفك تشفير كل كروموسوم ونحسب وزنه وقيمته، وإزاي الخوارزمية الجينية تتعامل مع الكروموسومات غير الصالحة (`Infeasible`) زي `[1 1 1]`، مع مقارنة مزايا وعيوب التشفير الثنائي.",
        points: [
          "بما إن عندنا `3` عناصر، يبقى إجمالي عدد الكروموسومات الممكنة في فضاء البحث هو `2³ = 8` (السبعة المذكورين في الجدول + الكروموسوم `000` اللي بيمثل شنطة فاضية بوزن `0` وقيمة `0`).",
          "الكروموسوم `[1 1 1]` قيمته `280` لكنه غير صالح (`Infeasible`) لأن وزنه الكلي `60 > 50`؛ بالتالي أفضل حل صالح (`Best Feasible`) هو `[0 1 1]` (العنصرين `2` و `3`) بوزن `50` وقيمة `220`.",
          "للتعامل مع قيد السعة عند ظهور حل `Infeasible` في الـ `GA` عندنا `3` طرق: طريقة العقوبة (`Penalty approach`) ودي بتنقص الـ `Fitness` بمقدار `λ × Excess Weight` حيث `Excess Weight = max(0, Total Weight − C)` (مثلاً لو `λ = 10` للكروموسوم `[1 1 1]` هيبقى `Excess = 60 − 50 = 10` وتصبح `Fitness = 280 − 10 × 10 = 180` أقل من `220`!)، وطريقة الإصلاح (`Repair approach`) اللي بتحذف عناصر مختارة لحد ما الوزن يرجع `≤ C`، أو استخدام اختيار/مشغلات واعية بالقيود (`Constraint-aware selection / specialized operators`).",
          "مزايا الـ `Binary Encoding`: بسيط ومضغوط للقرارات المتقطعة، سهل ننفذ عليه التزاوج والطفرة القياسيين على مستوى البت، وبيمثل بطبيعته القرارات الثنائية (`Inclusion/Exclusion` و `Boolean`).",
          "عيوب الـ `Binary Encoding`: المتغيرات الحقيقية المستمرة بتحتاج خطة تشفير وفك تشفير إضافية، والدقة (`Precision`) بتعتمد على طول الكروموسوم، وبعض مشغلات البتات ممكن تكسّر مجموعات بتات ليها معنى مترابط مع بعض."
        ],
        examTip: "احفظ معادلة الـ `Penalty Fitness` زي اسمك: `Fitness = Total Value − λ × max(0, Total Weight − C)` — وافتكر إن لو الحل صالح (`Total Weight ≤ C`) فـ `Excess Weight = 0` والـ `Fitness = Total Value` من غير أي خصم!"
      }
    },
    {
      id: "ail4-real",
      titleEn: "Real-Valued Encoding & Continuous Optimization Example",
      slideRef: "Lecture 4 · Slides 16–17",
      blocks: [
        {
          type: "definition",
          titleEn: "Real-Valued Encoding",
          textEn: "A chromosome directly stores numerical values rather than bit strings. Example chromosome: [ 5.28, −475.36, 0.72, 12.4 ]."
        },
        {
          type: "list",
          titleEn: "Key Properties & Common Variation Operators:",
          items: [
            "Suitable for continuous optimization problems.",
            "Usually avoids binary decoding and precision limitations caused by bit length.",
            "Common operators include arithmetic crossover, blend crossover, and Gaussian mutation."
          ]
        },
        {
          type: "example",
          titleEn: "Simple Continuous Optimization Example",
          badgeAr: "Slide 17 Example",
          given: [
            "Problem: minimize f(x, y) = (x − 3)² + (y + 2)²",
            "One candidate chromosome: [ 4.2, −1.5 ]"
          ],
          steps: [
            { titleEn: "Direct Mapping (No Binary Decoding):", math: "Gene 1 → x = 4.2 ,    Gene 2 → y = −1.5" },
            { titleEn: "Phenotype Interpretation:", math: "The phenotype is the exact same numerical pair (4.2, −1.5)." },
            { titleEn: "Objective Evaluation:", math: "f(4.2, −1.5) = (4.2 − 3)² + (−1.5 + 2)² = (1.2)² + (0.5)² = 1.44 + 0.25 = 1.69" },
            { titleEn: "Global Minimum Reference:", math: "Minimum is f(3, −2) = 0 at chromosome [ 3.0, −2.0 ]." }
          ],
          finalAnswer: "Bounds on real variables can be enforced by clipping, repair, or bounded variation operators."
        }
      ],
      detailExplainAr: {
        summary: "لما المسألة تكون تحسين لدوال مستمرة (`Continuous Optimization`)، التشفير الحقيقي (`Real-Valued Encoding`) بيخزن الأرقام العشرية مباشرة جوه الكروموسوم بدل ما نضيع وقت ودقة في التحويل لبتات `0` و `1`.",
        points: [
          "في التشفير الحقيقي الكروموسوم عبارة عن متجه أرقام حقيقية زي `[5.28, −475.36, 0.72, 12.4]`؛ وبالتالي مفيش خطوة فك تشفير ثنائي (`No binary decoding`) ومفيش مشكلة دقة محدودة بطول سلسلة البتات (`Bit-length precision`).",
          "لأن الجينات هنا أرقام حقيقية مش بتات، بنستخدم مشغلات مناسبة للأرقام الحقيقية مثل: التزاوج الحسابي (`Arithmetic crossover`، بياخد متوسط مرجّح بين الأبوين)، التزاوج المزجي (`Blend crossover`)، والطفرة الغاوسية (`Gaussian mutation`، بتضيف ضوضاء عشوائية صغيرة من توزيع طبيعي لقيمة الجين).",
          "في المثال العملي `minimize f(x, y) = (x − 3)² + (y + 2)²`، الكروموسوم `[4.2, −1.5]` يعني مباشرة `x = 4.2` و `y = −1.5` (الـ `Genotype` والـ `Phenotype` هما نفس الزوج الرقمي)، وقيمة الدالة عنده هي `(1.2)² + (0.5)² = 1.69` بينما القيمة الصغرى الحقيقية هي `0` عند `[3, −2]`.",
          "لو المتغيرات ليها حدود مسموحة (`Bounds` زي `x ∈ [−10, 10]`)، بنضمن احترام الحدود عن طريق القص (`Clipping`) أو الإصلاح (`Repair`) أو استخدام مشغلات تغيير مقيدة بالحدود (`Bounded variation operators`)."
        ],
        examTip: "احفظ الثلاثي بتاع مشغلات التشفير الحقيقي (`Arithmetic crossover`, `Blend crossover`, `Gaussian mutation`) وثلاثي فرض الحدود (`Clipping`, `Repair`, `Bounded variation operators`) — دايماً بيجوا في أسئلة الـ `MCQ`!"
      }
    },
    {
      id: "ail4-perm-tsp",
      titleEn: "Permutation Encoding & Application 2: Travelling Salesperson Problem (TSP)",
      slideRef: "Lecture 4 · Slides 18–22",
      blocks: [
        {
          type: "definition",
          titleEn: "Permutation (Order) Encoding",
          textEn: "A chromosome represents an ordered sequence of distinct elements, e.g., [ A C E B D ]. Every required element appears exactly once, and the order carries the meaning of the candidate solution."
        },
        {
          type: "list",
          titleEn: "Key Characteristics of Permutation Encoding:",
          items: [
            "Every required element appears exactly once.",
            "The order carries the meaning of the candidate solution.",
            "Useful for routing, sequencing, scheduling, and ordering problems.",
            "Operators must preserve permutation validity."
          ]
        },
        {
          type: "list",
          titleEn: "Application 2 — Travelling Salesperson Problem (TSP):",
          items: [
            "A salesperson must visit a set of cities.",
            "Each city must be visited exactly once.",
            "The tour must return to its starting city (the return leg is included in the cost).",
            "Each travel connection has a distance or cost.",
            "Objective: find a minimum-cost closed tour. Example: chromosome [ A B E C D ] decodes to tour A → B → E → C → D → A."
          ]
        },
        {
          type: "table",
          titleEn: "TSP Worked Example — 5-City Distance Matrix (∞ = no direct connection):",
          headers: ["From / To", "A", "B", "C", "D", "E"],
          rows: [
            ["A", "0", "2", "∞", "6", "4"],
            ["B", "2", "0", "7", "∞", "5"],
            ["C", "∞", "7", "0", "3", "1"],
            ["D", "6", "∞", "3", "0", "∞"],
            ["E", "4", "5", "1", "∞", "0"]
          ]
        },
        {
          type: "table",
          titleEn: "Calculating the Cost of Candidate Tour A → B → E → C → D → A:",
          headers: ["Travel Leg", "Distance"],
          rows: [
            ["A → B", "2"],
            ["B → E", "5"],
            ["E → C", "1"],
            ["C → D", "3"],
            ["D → A (return to start)", "6"],
            ["Total tour cost", "17"]
          ]
        },
        {
          type: "formula",
          titleEn: "TSP Objective Function (Minimize Total Closed Tour Cost)",
          formula: "Cost = Σᵢ₌₀ⁿ⁻² d(cᵢ, cᵢ₊₁) + d(cₙ₋₁, c₀)"
        },
        {
          type: "list",
          titleEn: "TSP Constraints & Search Space Size:",
          items: [
            "Every city appears exactly once in the chromosome.",
            "The final city cₙ₋₁ is connected back to the starting city c₀.",
            "A tour containing a missing edge (distance = ∞) is invalid when the graph is incomplete.",
            "For n cities, there are (n − 1)! possible tours when the start city is fixed (e.g., for n = 5, 4! = 24 tours)."
          ]
        }
      ],
      detailExplainAr: {
        summary: "تشفير التباديل (`Permutation / Order Encoding`) بيستخدم لما يكون الحل نفسه عبارة عن «ترتيب» لعناصر بدون تكرار ولا حذف، وأشهر تطبيق عليه هو مسألة البائع المتجول `Travelling Salesperson Problem (TSP)`.",
        points: [
          "القاعدة الذهبية في تشفير التباديل: كل عنصر مطلوب لازم يظهر مرة واحدة بالضبط (`Exactly once`)، والترتيب نفسه هو اللي بيحمل معنى الحل (مثلاً `[A B E C D]` يختلف تماماً عن `[A C E B D]`).",
          "في مسألة `TSP` البائع بيزور كل مدينة مرة واحدة ويرجع تاني لمدينة البداية، وخط الرجوع ده (`d(cₙ₋₁, c₀)`) لازم يتحسب ضمن التكلفة الإجمالية! الكروموسوم `[A B E C D]` بيتفك للرحلة المغلقة `A → B → E → C → D → A`.",
          "في مصفوفة المسافات (`Distance Matrix`) لـ `5` مدن، الرمز `∞` معناه مفيش طريق مباشر بين المدينتين، وأي رحلة فيها ضلع مفقود (`∞`) تبقى غير صالحة (`Invalid`) في الرسم البياني غير المكتمل (`Incomplete Graph`).",
          "حساب تكلفة الرحلة `A → B → E → C → D → A`: بنقرأ من الجدول `A→B = 2`، `B→E = 5`، `E→C = 1`، `C→D = 3`، وما ننساش الرجوع `D→A = 6` ← المجموع الكلي `2 + 5 + 1 + 3 + 6 = 17`.",
          "عدد الرحلات الممكنة لـ `n` مدينة مع تثبيت مدينة البداية هو `(n − 1)!` (وليس `n!`) لأننا بنثبّت أول مدينة وبنبدّل الـ `n − 1` الباقيين فقط؛ يعني لـ `5` مدن عندنا `4! = 24` رحلة ممكنة."
        ],
        examTip: "فخين كلاسيكيين في الامتحان: (1) إوعى تنسى ضلع الرجوع `d(cₙ₋₁, c₀)` وإنت بتجمع تكلفة رحلة `TSP` (بدون `D→A = 6` هتطلع `11` غلط بدل `17`!)؛ (2) عدد الرحلات عند تثبيت مدينة البداية هو `(n − 1)!` مش `n!`."
      }
    },
    {
      id: "ail4-perm-ops",
      titleEn: "Why Ordinary Crossover Fails for TSP & Permutation-Specific Operators",
      slideRef: "Lecture 4 · Slides 23–24",
      blocks: [
        {
          type: "diagram",
          titleEn: "Why Ordinary One-Point Crossover Fails on Permutation Chromosomes",
          svg: `<svg viewBox="0 0 680 215" width="660" height="210" xmlns="http://www.w3.org/2000/svg" font-family="Inter, sans-serif">
            <text x="165" y="24" fill="#0d9488" font-size="13" font-weight="800" text-anchor="middle">Parent 1</text>
            <rect x="35" y="34" width="260" height="44" rx="10" fill="#e2e8f0" stroke="#475569" stroke-width="1.6"/>
            <text x="115" y="61" fill="#0f172a" font-size="16" font-weight="800" text-anchor="middle">A   B   C</text>
            <line x1="184" y1="30" x2="184" y2="82" stroke="#dc2626" stroke-width="2.2" stroke-dasharray="5,3"/>
            <text x="238" y="61" fill="#64748b" font-size="16" font-weight="700" text-anchor="middle">D   E</text>

            <text x="515" y="24" fill="#0d9488" font-size="13" font-weight="800" text-anchor="middle">Parent 2</text>
            <rect x="385" y="34" width="260" height="44" rx="10" fill="#e2e8f0" stroke="#475569" stroke-width="1.6"/>
            <text x="465" y="61" fill="#64748b" font-size="16" font-weight="700" text-anchor="middle">A   C   E</text>
            <line x1="534" y1="30" x2="534" y2="82" stroke="#dc2626" stroke-width="2.2" stroke-dasharray="5,3"/>
            <text x="588" y="61" fill="#0f172a" font-size="16" font-weight="800" text-anchor="middle">B   D</text>

            <path d="M 115 80 C 115 108, 250 100, 270 124" fill="none" stroke="#0d9488" stroke-width="2.2"/>
            <path d="M 588 80 C 588 108, 430 100, 410 124" fill="none" stroke="#0284c7" stroke-width="2.2"/>

            <rect x="95" y="128" width="490" height="52" rx="12" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/>
            <text x="340" y="150" fill="#991b1b" font-size="13" font-weight="800" text-anchor="middle">Naïve One-Point Child (INVALID):   [ A   B   C   B   D ]</text>
            <text x="340" y="170" fill="#b91c1c" font-size="12" font-weight="700" text-anchor="middle">✗ City B appears TWICE   |   ✗ City E is MISSING</text>

            <text x="340" y="203" fill="currentColor" font-size="12" font-weight="600" text-anchor="middle">Solution: Use permutation-preserving operators such as OX or PMX.</text>
          </svg>`
        },
        {
          type: "list",
          titleEn: "Why Naïve One-Point Crossover Fails:",
          items: [
            "Given Parent 1 = [A B C D E] and Parent 2 = [A C E B D], cutting after position 3 gives naïve child [A B C B D].",
            "City B appears twice, while city E is missing.",
            "The child is not a valid permutation and does not represent a valid TSP tour.",
            "Use permutation-preserving crossover such as Order Crossover (OX) or Partially Matched Crossover (PMX)."
          ]
        },
        {
          type: "table",
          titleEn: "Permutation-Specific Genetic Operators:",
          headers: ["Operator", "Main Idea", "Why It Is Useful"],
          rows: [
            ["Order Crossover (OX)", "Copy a segment from one parent; fill remaining positions in the order found in the other parent.", "Preserves a segment and relative ordering."],
            ["Partially Matched Crossover (PMX)", "Exchange a segment and use a mapping to resolve duplicates.", "Maintains a valid permutation."],
            ["Swap mutation", "Select two positions and swap their elements.", "Changes order without duplicating or losing elements."],
            ["Inversion mutation", "Reverse a selected subsequence.", "Creates a different route while preserving all cities."]
          ]
        },
        {
          type: "callout",
          kind: "exam",
          titleEn: "Golden Rule for Permutation Operators",
          textEn: "Always verify that each offspring contains every city exactly once."
        }
      ],
      detailExplainAr: {
        summary: "لو طبّقنا التزاوج التقليدي ذي النقطة الواحدة (`Ordinary One-Point Crossover`) على كروموسومات التباديل في `TSP`، هيطلع أطفال بايظة فيها مدن مكررة ومدن ضايعة! عشان كده بنحتاج مشغلات مصممة خصيصاً للتباديل.",
        points: [
          "مثال الفشل من السلايد: لو عندنا الأب الأول `[A B C | D E]` والأب التاني `[A C E | B D]` وعملنا قص بعد الخانة التالتة، الطفل الناتج هيكون `[A B C B D]` — لاحظ إن المدينة `B` اتكررت مرتين والمدينة `E` اختفت تماماً، فمبقاش لا `Permutation` ولا رحلة `TSP` صالحة.",
          "التزاوج الترتيبي `Order Crossover (OX)`: بينسخ مقطع (`Segment`) من أحد الأبوين زي ما هو، وبعدين يملأ باقي الخانات الفاضية بالمدن المتبقية بنفس ترتيب ظهورها في الأب التاني — وده بيحافظ على المقطع وعلى الترتيب النسبي (`Relative ordering`).",
          "التزاوج المتطابق جزئياً `Partially Matched Crossover (PMX)`: بيبدّل مقطع بين الأبوين ويستخدم خريطة مطابقة (`Mapping`) لحل أي تكرارات تلقائياً، فبيضمن إنتاج تبديل سليم (`Valid permutation`).",
          "طفرة التبديل `Swap mutation`: بتختار موضعين عشوائياً وتبدّل العنصرين اللي فيهم — بتغيّر الترتيب من غير ما تكرر ولا تضيع أي مدينة.",
          "طفرة العكس `Inversion mutation`: بتختار مقطع فرعي (`Subsequence`) وتعكس ترتيبه بالكامل — بتخلق مسار جديد مع الحفاظ على كل المدن مرة واحدة."
        ],
        examTip: "ميز بين الـ `4` مشغلات في الجدول بكلمة مفتاحية لكل واحد: `OX` ← `Copy segment + fill in order of other parent`، `PMX` ← `Exchange segment + mapping to resolve duplicates`، `Swap` ← `Swap two positions`، `Inversion` ← `Reverse a subsequence`."
      }
    }
  ],
  mcqs: [
    {
      num: 1,
      questionEn: "In the 6-step Genetic Algorithm workflow from Lecture 4, at which step do we choose a solution representation (encoding)?",
      options: {
        A: "Step 1 — prior to defining decision variables and goals",
        B: "Step 2 — after problem definition, before initialization",
        C: "Step 4 — only after decoding and fitness evaluation",
        D: "Step 6 — immediately before testing termination rules"
      },
      answer: "B",
      hintAr: {
        questionExplain: "السؤال بيسألك عن ترتيب خطوة اختيار طريقة التمثيل أو التشفير (`Choose a representation / encoding`) داخل خطوات عمل الخوارزمية الجينية الـ `6` في المحاضرة الرابعة.",
        conceptClue: "فكّر بالمنطق التسلسلي لتصميم أي خوارزمية جينية: أول حاجة لازم تعرف المسألة ومتغيرات القرار بتاعتها، وقبل ما تقدر تنشئ مجتمع أولي (`Population`) من الكروموسومات أو تفك تشفيرها أو تعمل تزاوج لازم تكون حددت شكل الكروموسوم الأول!",
        watchOut: "إوعى تخلط بين خطوة التشفير نفسها وبين خطوة فك التشفير والتقييم (`Decode and evaluate`) — التشفير بييجي بدري جداً قبل حتى ما ننشئ أول جيل!"
      },
      whyEn: "Step 1 defines the problem and decision variables; Step 2 chooses the encoding before Step 3 initializes the population of chromosomes.",
      explanationAr: {
        questionExplain: "السؤال بيختبر حفظك وفهمك لتسلسل الخطوات الستة الكاملة التي توضح أين يقع اختيار التشفير (`Solution Encoding`) داخل دورة عمل الخوارزمية الجينية كما ورد في `Slide 3`.",
        summary: "اختيار طريقة التمثيل (`Choose a representation / encoding`) هو الخطوة رقم `2`؛ مباشرة بعد تعريف المسألة ومتغيرات القرار (`Step 1`) وقبل تهيئة مجتمع الكروموسومات (`Step 3`).",
        details: [
          "الخطوات الستة بالترتيب الدقيق في السلايد: `1` تعريف المسألة ومتغيرات القرار ← `2` اختيار التمثيل (`Encoding`) ← `3` تهيئة مجتمع من الكروموسومات (`Initialize population`) ← `4` فك التشفير وتقييم الصلاحية (`Decode & evaluate`) ← `5` اختيار الآباء والتزاوج والطفرة ← `6` الإحلال والتكرار حتى شرط التوقف.",
          "السبب المنطقي لكون التشفير في الخطوة `2` إنك مستحيل تنفذ الخطوة `3` (`Initialize a population of chromosomes`) قبل ما تكون قررت بالفعل هل الكروموسوم عبارة عن بتات ثنائية ولا أرقام حقيقية ولا تبديل مدن.",
          "كما يؤكد السلايد بجملة واضحة: `Encoding defines how candidate solutions are represented before evaluation and variation`؛ أي أن التمثيل يسبق التقييم ومشغلات التغيير كلها."
        ],
        whyOthersWrong: "• الاختيار (A): مينفعش تختار طريقة تشفير في الخطوة `1` قبل ما تعرف أصلاً إيه هي المسألة وإيه متغيرات القرار بتاعتها.\n• الاختيار (C): الخطوة `4` هي فك التشفير وتقييم الصلاحية (`Decode and evaluate`)، ودي بتحتاج أصلاً إن الكروموسومات تكون مشفرة وموجودة من الخطوات السابقة.\n• الاختيار (D): الخطوة `6` هي الإحلال والتكرار حتى تحقق شرط التوقف (`Stopping condition`)، ودي آخر خطوة في الدورة."
      }
    },
    {
      num: 2,
      questionEn: "In Genetic Algorithm terminology applied to the 0/1 Knapsack Problem, what is the difference between a Gene and an Allele?",
      options: {
        A: "Gene = whole population; allele = single candidate solution",
        B: "Gene = fitness score; allele = knapsack weight capacity C",
        C: "Gene = chromosome slot (x₃); allele = its value (0 or 1)",
        D: "Gene = decoded phenotype; allele = crossover cut operator"
      },
      answer: "C",
      hintAr: {
        questionExplain: "السؤال بيختبر الفرق الدقيق بين مصطلحين أساسيين في جدول مصطلحات الـ `GA` (`Slide 4`): الجين (`Gene`) والأليل (`Allele`) مع تطبيقهم على مسألة `0/1 Knapsack`.",
        conceptClue: "افتكر الفرق بين «المكان أو المكوّن» جوه الكروموسوم وبين «القيم الممكنة» اللي يقدر ياخدها المكوّن ده. في الكروموسوم `10110` مثلاً، الخانة التالتة `x₃` تُسمى مصطلحاً، والقيم `0` أو `1` تُسمى المصطلح التاني!",
        watchOut: "طلبة كتير بيبدلوا بين `Gene` و `Allele` أو يفتكروا إن `Allele` هي الكروموسوم كله — ركّز إن `Allele` دايماً معناها «القيمة» اللي يقدر الجين ياخدها."
      },
      whyEn: "A gene is one component/position of a chromosome (e.g., bit x₃ = 1), whereas an allele is a possible value that a gene can take (0 or 1).",
      explanationAr: {
        questionExplain: "السؤال بيقيس قدرتك على التمييز الدقيق بين مفهومي `Gene` و `Allele` حسب الجدول الرسمي للمصطلحات الأساسية للخوارزميات الجينية في المحاضرة الرابعة (`Slide 4`).",
        summary: "الـ `Gene` هو مكوّن واحد داخل الكروموسوم (مثل البت `x₃ = 1` في مسألة `Knapsack`)، بينما الـ `Allele` هي القيمة اللي يقدر الجين ياخدها (مثل `0` أو `1` في التشفير الثنائي).",
        details: [
          "الهرمية الصحيحة لمصطلحات الـ `GA` من الأكبر للأصغر: `Population` (مجموعة أفراد) ← `Individual` (حل مقترح واحد) ← `Chromosome` (التمثيل المشفر للفرد زي `10110`) ← `Gene` (مكوّن واحد في الكروموسوم زي `x₃`) ← `Allele` (القيمة اللي ياخدها الجين زي `0` أو `1`).",
          "لو شغالين على تشفير حقيقي (`Real-valued`) فالجين هو متغير زي `x` أو `y` والـ `Allele` هي أي رقم حقيقي مسموح، ولو شغالين على `TSP` فالجين هو موضع في المسار والـ `Allele` هي اسم مدينة زي `A` أو `B`.",
          "الـ `Fitness` مصطلح منفصل تماماً يعبر عن مقياس رقمي لتقييم جودة الفرد (مثل القيمة الكلية في `Knapsack` مع مراعاة قيد السعة)."
        ],
        whyOthersWrong: "• الاختيار (A): خلط تماماً بين `Population` و `Individual` وبين `Gene` و `Allele`، فالجين أصغر من الكروموسوم مش هو المجتمع كله.\n• الاختيار (B): الـ `Fitness` مقياس تقييم الحل والـ `Capacity` قيد المسألة، ولا واحد منهم هو تعريف الجين أو الأليل.\n• الاختيار (D): الـ `Phenotype` هو الحل المفسر بعد فك التشفير، والـ `Crossover` مشغل جيني، ومفيش علاقة بتعريف `Gene` و `Allele`."
      }
    },
    {
      num: 3,
      questionEn: "For a 5-item 0/1 Knapsack problem, the genotype (chromosome) is [1 0 1 1 0]. What is the corresponding phenotype?",
      options: {
        A: "Select items 2 and 5; leave out items 1, 3, and 4",
        B: "A closed TSP tour visiting cities 1→3→4→2→5→1",
        C: "Select all 5 items using fractional partial weights",
        D: "Select items 1, 3, 4; reject items 2, 5"
      },
      answer: "D",
      hintAr: {
        questionExplain: "السؤال مدّيك الـ `Genotype` (الكروموسوم المشفر) `[1 0 1 1 0]` لمسألة `0/1 Knapsack` فيها `5` عناصر، وبيسألك إيه هو الـ `Phenotype` (الحل المفسّر في مجال المسألة) المقابل ليه.",
        conceptClue: "عدّ المواضع من الشمال لليمين من `1` لـ `5`، وافتكر قاعدة فك التشفير (`Decode`) في التشفير الثنائي لمسألة `Knapsack`: البت اللي قيمته `1` معناه اختيار العنصر (`Include`)، والبت اللي قيمته `0` معناه رفض العنصر (`Exclude`).",
        watchOut: "خد بالك من عكس معنى `1` و `0` أو بدء الترقيم غلط — العنصر الأول هو أول خانة من الشمال (`x₁`)، والتاني (`x₂`)، وهكذا لحد الخامس (`x₅`)."
      },
      whyEn: "Bits at positions 1, 3, and 4 equal 1 (selected), while positions 2 and 5 equal 0 (rejected).",
      explanationAr: {
        questionExplain: "السؤال بيطبق مباشرة مثال التحويل من `Genotype` إلى `Phenotype` الموجود في `Slide 5` على الكروموسوم الثنائي `[1 0 1 1 0]` لفك تشفيره إلى قرار فعلي في مسألة حقيبة الظهر.",
        summary: "فك تشفير الكروموسوم `[1 0 1 1 0]` بيعطي الـ `Phenotype`: اختيار العناصر `1` و `3` و `4` ورفض العنصرين `2` و `5`؛ لأن القيم عند المواضع `1, 3, 4` تساوي `1` وعند `2, 5` تساوي `0`.",
        details: [
          "بترقيم البتات من اليسار لليمين بالترتيب: `x₁ = 1` (العنصر `1` مختار)، `x₂ = 0` (العنصر `2` مرفوض)، `x₃ = 1` (العنصر `3` مختار)، `x₄ = 1` (العنصر `4` مختار)، `x₅ = 0` (العنصر `5` مرفوض).",
          "الكروموسوم `[1 0 1 1 0]` نفسه يُسمى `Genotype` لأنه التمثيل الداخلي المشفّر اللي بتتعامل معاه مشغلات الخوارزمية الجينية (`Crossover` و `Mutation`) بشكل مباشر.",
          "جملة «اختيار العناصر `1, 3, 4`» هي الـ `Phenotype` لأنها التفسير الواقعي للحل داخل مجال المسألة الأصلي، وعلى أساسها بنحسب الوزن الكلي والقيمة الكلية، ولذلك وجود `Genotype-to-Phenotype mapping` واضح شرط جوهري للتقييم الصحيح."
        ],
        whyOthersWrong: "• الاختيار (A): عكس معنى الـ `0` والـ `1` تماماً، فاختار المواضع اللي فيها `0` (`2` و `5`) ورفض اللي فيها `1`.\n• الاختيار (B): ده تفسير لرحلة `TSP` (تشفير تباديل) مش لمسألة حقيبة الظهر الثنائية.\n• الاختيار (C): في `0/1 Knapsack` ممنوع أخذ أجزاء أو كسور من العناصر (`partial weights`)، وكمان الكروموسوم فيه أصفار مش كله وحايد."
      }
    },
    {
      num: 4,
      questionEn: "Which encoding-importance factor asks: 'Does the representation preserve order, adjacency, or variable relationships?'",
      options: {
        A: "Efficiency",
        B: "Precision",
        C: "Problem structure",
        D: "Validity"
      },
      answer: "C",
      hintAr: {
        questionExplain: "السؤال بيديك سؤالاً توجيهياً من السلايد رقم `6` (أسباب أهمية اختيار التشفير)، وعايزك تحدد أنهي عامل من العوامل الستة بيطرح السؤال: هل التمثيل بيحافظ على الترتيب (`Order`) والتجاور (`Adjacency`) وعلاقات المتغيرات (`Variable relationships`)؟",
        conceptClue: "اربط الكلمات المفتاحية `order, adjacency, variable relationships` بطبيعة وبنية المسألة نفسها — كل عامل من الستة ليه سؤال محدد: واحد للتكلفة الحسابية، وواحد لدقة التمثيل، وواحد لقانونية الحل، وواحد لهيكل المسألة.",
        watchOut: "ما تتلخبطش بين «هل الكروموسوم قانوني» (`Validity`) وبين «هل التمثيل بيحافظ على الترتيب والتجاور وعلاقات المتغيرات»!"
      },
      whyEn: "'Problem structure' specifically evaluates whether the encoding preserves order, adjacency, or variable relationships.",
      explanationAr: {
        questionExplain: "السؤال بيختبر حفظك وفهمك للعوامل الستة التي تشرح لماذا يُعد اختيار طريقة التشفير قراراً حاسماً في `Slide 6` (`Validity, Search behavior, Efficiency, Precision, Operator design, Problem structure`).",
        summary: "العامل المقصود هو `Problem structure` (هيكل/بنية المسألة)، واللي بيسأل هل طريقة التمثيل بتحافظ على الترتيب (`Order`) والتجاور (`Adjacency`) وعلاقات المتغيرات داخل المسألة ولا لأ.",
        details: [
          "مثلاً في مسألة البائع المتجول `TSP`، التجاور بين مدينتين متتاليتين وترتيب زيارة المدن هو جوهر بنية المسألة؛ عشان كده `Permutation Encoding` بيحافظ على `Problem structure` بعكس التشفير الثنائي اللي ممكن يضيّع علاقة الترتيب.",
          "المقارنة الكاملة للـ `6` عوامل من `Slide 6`: الصلاحية (`Validity`: هل كل كروموسوم حل قانوني؟)، سلوك البحث (`Search behavior`: هل التزاوج والطفرة ينتجان مرشحين مفيدين؟)، الكفاءة (`Efficiency`: تكلفة التشفير وفك التشفير والتقييم).",
          "وتكملة العوامل الستة: الدقة (`Precision`: هل التمثيل يعبر عن الحل المطلوب بدقة كافية؟)، تصميم المشغلات (`Operator design`: هل المشغلات القياسية مناسبة أم نحتاج مشغلات خاصة بالمسألة؟)، وبنية المسألة (`Problem structure`)."
        ],
        whyOthersWrong: "• الاختيار (A): `Efficiency` (الكفاءة) بيسأل عن مدى تكلفة عمليات التشفير وفك التشفير وتقييم الصلاحية، مش عن الترتيب والتجاور.\n• الاختيار (B): `Precision` (الدقة) بيسأل هل التمثيل قادر يعبر عن الحل المطلوب بدقة كافية (مثل دقة الأرقام المستمرة).\n• الاختيار (D): `Validity` (الصلاحية) بيسأل هل كل كروموسوم يمثل حلاً قانونياً (`Legal solution`) بغض النظر عن التجاور أو علاقات المتغيرات."
      }
    },
    {
      num: 5,
      questionEn: "Which solution encoding scheme uses 'a hierarchical tree of operators and operands' and is typically applied to program evolution and symbolic regression?",
      options: {
        A: "Tree encoding",
        B: "Permutation / order encoding",
        C: "Integer / symbol encoding",
        D: "Real-valued encoding"
      },
      answer: "A",
      hintAr: {
        questionExplain: "السؤال بيطلب منك تحدد نوع التشفير اللي بيستخدم «شجرة هرمية من المعاملات والقيم» (`hierarchical tree of operators and operands`) وتطبيقاته المعتادة هي تطور البرامج (`program evolution`) والانحدار الرمزي (`symbolic regression`).",
        conceptClue: "ارجع لجدول `Main Solution Encoding Schemes` في `Slide 7` — شكل الكروموسوم نفسه متسمي على اسم البنية الهرمية اللي فيه (`Operators` في العقد الداخلية و `Operands` في الأوراق الطرفية).",
        watchOut: "فرّق بين التشفير المناسب للجدولة (`Integer/symbol`)، والتشفير المناسب لـ `TSP` (`Permutation`)، والتشفير المناسب للتحسين المستمر (`Real-valued`)، والتشفير المناسب لتطور البرامج."
      },
      whyEn: "Tree encoding represents chromosomes as hierarchical trees of operators and operands, used in program evolution and symbolic regression.",
      explanationAr: {
        questionExplain: "السؤال بيختبر جدول مقارنة طرق التشفير الخمسة الرئيسية في `Slide 7`، وتحديداً ربط شكل الكروموسوم والتطبيقات النموذجية لتشفير الشجرة (`Tree Encoding`).",
        summary: "تشفير الشجرة (`Tree encoding`) هو اللي بيستخدم شجرة هرمية من المعاملات (`Operators` زي `+`, `*`, `sin`) والقيم أو المتغيرات (`Operands` زي `x`, `3`)، وتطبيقاته الأساسية هي تطور البرامج (`Program evolution`) والانحدار الرمزي (`Symbolic regression`).",
        details: [
          "في `Tree encoding` (الأساس اللي قامت عليه البرمجة الجينية `Genetic Programming`)، كل كروموسوم عبارة عن شجرة تعبير رياضي أو برنامج حاسوبي بدل سلسلة خطية من أرقام أو بتات.",
          "العقد الداخلية (`Internal nodes`) تمثل العمليات والدوال (`Operators`)، بينما الأوراق (`Leaves`) تمثل المتغيرات والثوابت (`Operands`)، وبيتم التزاوج غالباً بتبديل أفرع شجرية (`Subtrees`).",
          "للمقارنة من `Slide 7`: `Binary` (`0` و `1` لـ `Knapsack` و `Feature selection`)، `Integer/symbol` (`Scheduling, assignment, allocation`)، `Real-valued` (`Continuous parameter optimization`)، `Permutation/order` (`TSP, sequencing, routing`)، و `Tree` (`Program evolution, symbolic regression`)."
        ],
        whyOthersWrong: "• الاختيار (B): `Permutation / order encoding` متتالية مرتبة بدون تكرار وتطبيقاته هي `TSP` والتوجيه والترتيب.\n• الاختيار (C): `Integer / symbol encoding` بيستخدم متتالية خطية من قيم أو رموز متقطعة وتطبيقاته هي الجدولة والتعيين والتوزيع، مش شجرة معاملات.\n• الاختيار (D): `Real-valued encoding` متجه أرقام حقيقية للتحسين المستمر للمعاملات، مش شجرة هرمية لتطور البرامج."
      }
    },
    {
      num: 6,
      questionEn: "Which encoding scheme is most typically used for scheduling, assignment, and allocation problems using a sequence of discrete values or labels?",
      options: {
        A: "Integer / symbol encoding",
        B: "Binary encoding",
        C: "Real-valued encoding",
        D: "Tree encoding"
      },
      answer: "A",
      hintAr: {
        questionExplain: "السؤال بيسأل: أنهي نوع تشفير بيستخدم متتالية من القيم المتقطعة أو التسميات (`sequence of discrete values or labels`) وبيُستخدم عادةً في مسائل الجدولة (`scheduling`) والتعيين (`assignment`) والتوزيع (`allocation`)؟",
        conceptClue: "افتكر الفرق بين اختيار نعم/لا فقط (`0` و `1`) وبين تعيين كل مهمة لموظف أو ماكينة من بين عدة تسميات أو أرقام صحيحة متقطعة (`Discrete values or labels`) كما في جدول `Slide 7`.",
        watchOut: "الـ `Binary` للقرارات الثنائية (`Yes/No`) بس، أما لو عندك عدة اختيارات أو تسميات متقطعة لكل موضع فده نوع تاني من الجدول!"
      },
      whyEn: "Integer / symbol encoding uses a sequence of discrete values or labels, making it natural for scheduling, assignment, and allocation.",
      explanationAr: {
        questionExplain: "السؤال بيختبر حفظك لصفوف جدول `Main Solution Encoding Schemes` (`Slide 7`)، وتحديداً التمييز الدقيق لوظيفة تشفير الأعداد الصحيحة أو الرموز (`Integer / symbol encoding`).",
        summary: "تشفير الأعداد الصحيحة أو الرموز (`Integer / symbol encoding`) بيمثل الكروموسوم كمتتالية من القيم المتقطعة أو التسميات (`Discrete values or labels`)، وبيُستخدم في مسائل الجدولة (`Scheduling`) والتعيين (`Assignment`) والتوزيع (`Allocation`).",
        details: [
          "مثلاً لو عندك `5` مهام وعايز توزعهم على `3` ماكينات (`M1, M2, M3`)، تقدر تمثل الحل بالكروموسوم `[1, 3, 2, 1, 2]` — هنا كل جين بياخد رقم صحيح أو تسمية متقطعة وده بيسمح بتكرار نفس الماكينة لمهمتين مختلفتين.",
          "الفرق المهم بينه وبين `Permutation`: في `Integer / symbol` مسموح إن نفس القيمة أو التسمية تتكرر في أكتر من موضع، بينما في `Permutation` كل عنصر لازم يظهر مرة واحدة فقط.",
          "وبالمقارنة مع باقي طرق الجدول في `Slide 7`: `Binary` لثنائيات `0/1` فقط، `Real-valued` للأعداد المستمرة، `Permutation` للترتيب بلا تكرار، و `Tree` لتطور البرامج والانحدار الرمزي."
        ],
        whyOthersWrong: "• الاختيار (B): `Binary encoding` يستخدم `0` و `1` فقط ومخصص لمسائل `Knapsack` و `Feature selection` وقرارات نعم/لا.\n• الاختيار (C): `Real-valued encoding` يستخدم أرقام حقيقية مستمرة (`Continuous`) للتحسين المستمر للمعاملات، مش قيم وتسميات متقطعة.\n• الاختيار (D): `Tree encoding` يستخدم شجرة هرمية لتطور البرامج والانحدار الرمزي، مش متتالية قيم للجدولة والتوزيع."
      }
    },
    {
      num: 7,
      questionEn: "What is the key constraint that distinguishes the 0/1 Knapsack Problem as formulated in Lecture 4?",
      options: {
        A: "Items may be split into arbitrary fractions to fill capacity",
        B: "Each item may be picked unlimited times to raise value",
        C: "Total selected weight must strictly exceed capacity C",
        D: "Each item is taken (1) or skipped (0) once; no fractions"
      },
      answer: "D",
      hintAr: {
        questionExplain: "السؤال بيسأل عن القيد الجوهري اللي بيميز مسألة `0/1 Knapsack Problem` زي ما اتشرحت في سلايدات المحاضرة الرابعة (`Slides 9–11`).",
        conceptClue: "الاسم نفسه `0/1 Knapsack` بيشرح القيد بالكامل! متغير القرار `xᵢ ∈ {0, 1}` بيقبل قيمتين فقط: إما تاخد العنصر كامل مرة واحدة على الأكثر أو ترفضه تماماً بدون تقسيمه لكسور، وطبعاً لازم مجموع الأوزان ما يتخطاش السعة `C`.",
        watchOut: "انتبه من الخلط مع `Fractional Knapsack` (اللي بتسمح بكسور) أو `Unbounded Knapsack` (اللي بتسمح بتكرار نفس العنصر)!"
      },
      whyEn: "In 0/1 Knapsack, xᵢ ∈ {0, 1}: each item is either selected once or excluded completely; fractions of an item cannot be taken.",
      explanationAr: {
        questionExplain: "السؤال بيختبر فهمك الدقيق لشروط وصياغة مسألة `0/1 Knapsack Problem` كما وردت في `Slides 9–11`، خصوصاً قيد `xᵢ ∈ {0, 1}` ومنع الكسور والتكرار.",
        summary: "القيد الجوهري في مسألة `0/1 Knapsack` إن كل عنصر إما يُختار بالكامل (`xᵢ = 1`) مرة واحدة على الأكثر أو يُرفض بالكامل (`xᵢ = 0`)، ولا يُسمح إطلاقاً بأخذ كسر من أي عنصر (`No fractions`).",
        details: [
          "السلايد `9` شدّد بوضوح على القيد الأهم: `Important constraint: Each item can either be selected or rejected. We cannot select a fraction of an item`، وهو ما يميزها عن مسألة الحقيبة الكسرية.",
          "والسلايد `10` أكمل تعريف المشكلة بوضوح: `Each item can be selected at most once` مع متغير القرار الثنائي `xᵢ ∈ {0, 1}` حيث `1` يعني تضمين العنصر و `0` يعني استبعاده.",
          "كما أن قيد السعة الرياضي في `Slide 11` هو `Σ Wᵢ xᵢ ≤ C` بحيث نعظّم دالة الهدف `Maximize Z = Σ Vᵢ xᵢ` بدون تجاوز سعة الشنطة القصوى `C`."
        ],
        whyOthersWrong: "• الاختيار (A): تقسيم العناصر لكسور يصف مسألة مختلفة (`Fractional Knapsack`) وده ممنوع صراحةً في `0/1 Knapsack`.\n• الاختيار (B): اختيار نفس العنصر عدد غير محدود من المرات بيخالف قاعدة «على الأكثر مرة واحدة» (`at most once`) وقيد `xᵢ ∈ {0, 1}`.\n• الاختيار (C): الوزن الكلي لازم يكون أقل من أو يساوي السعة (`≤ C`) عشان الحل يكون صالح (`Feasible`)، مش أكبر منها!"
      }
    },
    {
      num: 8,
      questionEn: "In a 0/1 Knapsack problem with n = 5 items using standard binary encoding, what are the chromosome length and the total number of possible chromosomes (including the empty selection)?",
      options: {
        A: "Length = 5; 2⁵ = 32 chromosomes",
        B: "Length = 10; 5! = 120 chromosomes",
        C: "Length = 5; (5 − 1)! = 24 chromosomes",
        D: "Length = 4; 2⁴ = 16 chromosomes"
      },
      answer: "A",
      hintAr: {
        questionExplain: "السؤال بيدّيك مسألة `0/1 Knapsack` فيها `n = 5` عناصر باستخدام التشفير الثنائي القياسي، وبيسألك عن حاجتين: طول الكروموسوم (`Chromosome length`) وإجمالي عدد الكروموسومات الممكنة (شاملاً الاختيار الفارغ `00000`).",
        conceptClue: "افتكر القاعدتين من `Slides 10 & 13`: كل عنصر ليه جين (بت) واحد بياخد `0` أو `1`، ففي مثال الـ `3` عناصر كان الطول `3` وعدد الكروموسومات `2³ = 8`. طبّق نفس القاعدتين على `n = 5`!",
        watchOut: "إوعى تخلط بين قاعدة التشفير الثنائي (`2ⁿ`) وبين قاعدة التباديل في `TSP` اللي هي `(n − 1)!`!"
      },
      whyEn: "Chromosome length equals the number of items n = 5, and since each bit has 2 alleles {0, 1}, there are 2⁵ = 32 possible binary strings.",
      explanationAr: {
        questionExplain: "السؤال بيختبر تطبيقك لقواعد التشفير الثنائي في مسألة `0/1 Knapsack` (`Slides 10 & 13`) لحساب طول الكروموسوم وحجم فضاء البحث الكلي لعدد عام من العناصر `n = 5`.",
        summary: "طول الكروموسوم بيساوي عدد العناصر `n = 5` (بت لكل عنصر)، وبما إن كل بت ليه قيمتين (`0` أو `1`) فإجمالي الكروموسومات الممكنة هو `2⁵ = 32` (بما فيها `00000`).",
        details: [
          "في `Slide 10` القاعدة الصريحة هي `Chromosome length = number of items (n)`؛ إذن لـ `5` عناصر طول الكروموسوم `5` بتات `[x₁ x₂ x₃ x₄ x₅]` حيث يمثل كل بت قرار عنصر واحد.",
          "في `Slide 13` لاحظنا إنه لـ `3` عناصر يوجد `2³ = 8` كروموسومات ممكنة تشمل `000` (الاختيار الفارغ). وبنفس مبدأ العد الثنائي، لكل `n` عنصر يوجد `2ⁿ` سلسلة ثنائية ممكنة.",
          "بالتعويض `n = 5` نحصل على `2⁵ = 32` كروموسوماً محتملاً في فضاء البحث (تتوزع بين حلول صالحة `Feasible` وحلول تتجاوز السعة `Infeasible` حسب أوزان العناصر وسعة الحقيبة `C`)."
        ],
        whyOthersWrong: "• الاختيار (B): ضاعف طول الكروموسوم بلا سبب واستخدم المضروب `5! = 120` الخاص بالتباديل مش بالتشفير الثنائي.\n• الاختيار (C): الصيغة `(5 − 1)! = 24` خاصة بعدد رحلات مسألة `TSP` عند تثبيت مدينة البداية، مش بحجم فضاء البحث الثنائي لـ `Knapsack`.\n• الاختيار (D): نقص الطول إلى `4` (`n − 1`)، مع إن كل عنصر من الـ `5` لازم يكون له بت مخصص داخل الكروموسوم."
      }
    },
    {
      num: 9,
      questionEn: "In the 3-item Knapsack worked example from Lecture 4 (Weights: 10, 20, 30; Values: 60, 100, 120; Capacity C = 50), which chromosome is the best feasible solution and what are its weight and value?",
      options: {
        A: "[1 1 1] with weight = 60 and value = 280",
        B: "[1 0 1] with weight = 40 and value = 180",
        C: "[0 1 1] with weight = 50 and value = 220",
        D: "[1 1 0] with weight = 30 and value = 160"
      },
      answer: "C",
      hintAr: {
        questionExplain: "السؤال على المثال المحلول من `Slides 12–13`: `3` عناصر أوزانها `10, 20, 30` وقيمها `60, 100, 120` وسعة الشنطة `C = 50`، والمطلوب تحديد أفضل كروموسوم «صالح» (`Best feasible solution`) ووزنه وقيمته.",
        conceptClue: "احسب لكل اختيار الوزن الكلي وتأكد إنه لا يتجاوز السعة `C = 50` أولاً! وبعد استبعاد أي اختيار غير صالح يتعدى السعة، قارن القيم الكلية للاختيارات الصالحة واختار الأعلى قيمة.",
        watchOut: "أكبر فخ في السؤال ده هو اختيار الكروموسوم صاحب أعلى قيمة (`280`) من غير ما تلاحظ إنه عدّى السعة `C = 50` وبالتالي فهو `Infeasible`!"
      },
      whyEn: "[0 1 1] selects Items 2 and 3, giving Total Weight = 20 + 30 = 50 ≤ 50 (feasible) and maximum feasible Total Value = 100 + 120 = 220.",
      explanationAr: {
        questionExplain: "السؤال بيختبر فهمك للجدول الكامل لفك تشفير كروموسومات الـ `Knapsack` في `Slides 12–13` والتمييز بين أعلى قيمة مطلقة وبين أفضل حل صالح يحترم قيد السعة.",
        summary: "أفضل حل صالح (`Best feasible chromosome`) هو `[0 1 1]` (اختيار العنصرين `2` و `3` ورفض العنصر `1`)؛ لأنه يعطي وزناً كلياً `20 + 30 = 50 ≤ 50` وقيمة قصوى صالحة `100 + 120 = 220`.",
        details: [
          "الكروموسوم `[0 1 1]` يختار العنصر `2` (`w₂ = 20, v₂ = 100`) والعنصر `3` (`w₃ = 30, v₃ = 120`) ← الوزن الكلي `50` (صالح لأن `50 ≤ 50`) والقيمة الكلية `220`.",
          "الكروموسوم `[1 1 1]` يعطي قيمة `280` لكنه يزن `10 + 20 + 30 = 60 > 50`، وبالتالي فهو غير صالح (`Infeasible`) ولا يمكن اعتباره أفضل حل صالح.",
          "كل الحلول الصالحة الأخرى أقل قيمة من `220`: `[1 0 1] → 180`، `[1 1 0] → 160`، `[0 0 1] → 120`، `[0 1 0] → 100`، `[1 0 0] → 60`، `[0 0 0] → 0`."
        ],
        whyOthersWrong: "• الاختيار (A): `[1 1 1]` غير صالح (`Infeasible`) لأن وزنه الكلي `60` يتجاوز سعة الحقيبة `C = 50` بمقدار `10`.\n• الاختيار (B): `[1 0 1]` صالح (`40 ≤ 50`) لكن قيمته `180` أقل من القيمة `220` اللي بيحققها `[0 1 1]`.\n• الاختيار (D): `[1 1 0]` صالح (`30 ≤ 50`) لكن قيمته `160` أقل بكتير من القيمة المثلى الصالحة `220`."
      }
    },
    {
      num: 10,
      questionEn: "Using the penalty fitness formula Fitness = Total Value − λ × max(0, Total Weight − C) on the infeasible chromosome [1 1 1] (Total Weight = 60, Total Value = 280, C = 50) with penalty severity λ = 10, what is its penalized fitness?",
      options: {
        A: "280",
        B: "270",
        C: "100",
        D: "180"
      },
      answer: "D",
      hintAr: {
        questionExplain: "السؤال مسألة حسابية مباشرة على قانون العقوبة (`Penalty Fitness`) من `Slide 14`: عندك الكروموسوم `[1 1 1]` بوزن كلي `60` وقيمة `280` وسعة `50` ومعامل عقوبة `λ = 10`، والمطلوب حساب الـ `Fitness` بعد العقوبة.",
        conceptClue: "امشِ على خطوتين منظمتين: أولاً احسب الوزن الزائد عن السعة (`Total Weight` ناقص السعة، أو صفر لو ما تجاوزش السعة)، وبعدين اضرب الوزن الزائد في معامل العقوبة `λ` واطرح الناتج من القيمة الكلية `Total Value`.",
        watchOut: "إوعى تنسى تضرب الوزن الزائد في `λ = 10` (يعني ما تطرحش الوزن الزائد لوحده بس من `280`، وما تختارش قيمة العقوبة نفسها بدل الناتج بعد الطرح)!"
      },
      whyEn: "Excess Weight = max(0, 60 − 50) = 10, so Fitness = 280 − 10 × 10 = 280 − 100 = 180.",
      explanationAr: {
        questionExplain: "السؤال بيختبر قدرتك على تطبيق معادلة أسلوب العقوبة (`Penalty Approach`) المذكورة في `Slide 14` عملياً على الكروموسوم غير الصالح `[1 1 1]` من مثال الحقيبة.",
        summary: "بحساب الوزن الزائد نجد `Excess Weight = max(0, 60 − 50) = 10`، ثم نطرح العقوبة `10 × 10 = 100` من القيمة الكلية `280` فتصبح الصلاحية المعاقَبة `Fitness = 180`.",
        details: [
          "الخطوة `1`: حساب مقدار تجاوز سعة الحقيبة: `Excess Weight = max(0, Total Weight − C) = max(0, 60 − 50) = 10`.",
          "الخطوة `2`: حساب قيمة العقوبة بضرب الوزن الزائد في معامل شدة العقوبة `λ`: `Penalty = λ × Excess Weight = 10 × 10 = 100`.",
          "الخطوة `3`: طرح العقوبة من القيمة الكلية للحل: `Fitness = 280 − 100 = 180`. لاحظ روعة اختيار `λ = 10` هنا: صلاحية `[1 1 1]` هبطت إلى `180` وهي أقل من صلاحية الحل الصالح `[0 1 1]` (`220`)، مما يدفع الخوارزمية الجينية لتفضيل الحل الصالح!"
        ],
        whyOthersWrong: "• الاختيار (A): `280` هي القيمة الكلية قبل تطبيق أي عقوبة، وده بيتجاهل إن الحل مخالف لقيد السعة (`60 > 50`).\n• الاختيار (B): `270` ناتج عن طرح الوزن الزائد `10` مباشرة من `280` من غير ضربه في معامل العقوبة `λ = 10`.\n• الاختيار (C): `100` هو مقدار العقوبة نفسها (`λ × Excess Weight`) وليس قيمة الـ `Fitness` المتبقية بعد الطرح من `280`."
      }
    },
    {
      num: 11,
      questionEn: "In the 4-object Knapsack example from Slide 9 (Weights: 2, 3, 4, 5; Values: 10, 20, 50, 60; Capacity C = 8), what are the total weight, total value, and feasibility of chromosome [0 1 0 1]?",
      options: {
        A: "Total weight = 6, Total value = 60, Feasible",
        B: "Total weight = 8, Total value = 80, Feasible",
        C: "Total weight = 9, Total value = 110, Infeasible",
        D: "Total weight = 7, Total value = 70, Feasible"
      },
      answer: "B",
      hintAr: {
        questionExplain: "السؤال بيختبر فك تشفير وتقييم الكروموسوم `[0 1 0 1]` على جدول الـ `4` عناصر الموجود في `Slide 9` (الأوزان `2, 3, 4, 5`، القيم `10, 20, 50, 60`، والسعة `C = 8`).",
        conceptClue: "حدد الأول أنهي عنصرين عندهم بت يساوي `1` في الكروموسوم `[0 1 0 1]` (الموضع التاني والموضع الرابع من الشمال لليمين)، وبعدين اجمع أوزانهم مع بعض وقيمهم مع بعض وقارن الوزن الكلي بالسعة القصوى `8`.",
        watchOut: "تأكد إنك بتجمع العنصرين `2` و `4` بالظبط مش `1` و `3` أو `3` و `4` — راجع ترتيب البتات من الشمال لليمين بهدوء!"
      },
      whyEn: "[0 1 0 1] selects Object 2 (w=3, v=20) and Object 4 (w=5, v=60): Total weight = 3 + 5 = 8 ≤ 8 (Feasible), Total value = 20 + 60 = 80.",
      explanationAr: {
        questionExplain: "السؤال بيطبق مهارة فك تشفير الكروموسوم الثنائي (`Decoding`) وحساب الوزن والقيمة والتحقق من الصلاحية على مثال العناصر الأربعة من `Slide 9`.",
        summary: "الكروموسوم `[0 1 0 1]` يختار العنصر الثاني والرابع فقط، فيعطي وزناً كلياً `3 + 5 = 8` (صالح لأن `8 ≤ 8`) وقيمة كلية `20 + 60 = 80`، وهو أفضل حل صالح في الجدول.",
        details: [
          "بقراءة جينات الكروموسوم `[0 1 0 1]` من اليسار لليمين: `x₁ = 0` (العنصر `1` مرفوض)، `x₂ = 1` (العنصر `2`: وزن `3`، قيمة `20`)، `x₃ = 0` (العنصر `3` مرفوض)، `x₄ = 1` (العنصر `4`: وزن `5`، قيمة `60`).",
          "حساب الوزن الكلي والتحقق من الصلاحية: `W = 3 + 5 = 8`، وبما أن `8 ≤ C` (`8 ≤ 8`) فإن الكروموسوم يحترم قيد السعة ويُعد حلاً صالحاً (`Feasible`).",
          "حساب القيمة الكلية لدالة الهدف: `Z = 20 + 60 = 80`؛ وبمقارنة جميع التوليفات الممكنة التي لا يتجاوز وزنها `8` نجد أن `80` هي القيمة العظمى الممكنة لهذا المثال!"
        ],
        whyOthersWrong: "• الاختيار (A): وزن `6` وقيمة `60` ينتجان من اختيار العنصرين `1` و `3` (`[1 0 1 0]`) مش `[0 1 0 1]`.\n• الاختيار (C): وزن `9` وقيمة `110` (`Infeasible`) ينتجان من اختيار العنصرين `3` و `4` (`[0 0 1 1]`).\n• الاختيار (D): وزن `7` وقيمة `70` ينتجان من `[1 0 0 1]` (العنصرين `1` و `4`) أو `[0 1 1 0]` (العنصرين `2` و `3`)."
      }
    },
    {
      num: 12,
      questionEn: "Which approach handles an infeasible Knapsack chromosome by directly removing selected items until total weight becomes less than or equal to capacity C?",
      options: {
        A: "Repair approach",
        B: "Penalty approach",
        C: "Gaussian mutation",
        D: "Order Crossover (OX)"
      },
      answer: "A",
      hintAr: {
        questionExplain: "السؤال بيسأل عن اسم الأسلوب اللي بيعالج كروموسوم الـ `Knapsack` غير الصالح (`Infeasible`) عن طريق «حذف عناصر مختارة مباشرة» لحد ما الوزن الكلي يرجع أقل من أو يساوي السعة `C`.",
        conceptClue: "فرّق بين الأسلوب اللي بيعدل الـ `Fitness` بس بخصم عقوبة من غير ما يغير جينات الكروموسوم، وبين الأسلوب اللي «بيصلّح» الكروموسوم فعلياً ويحوّله لحل صالح بإزالة عناصر زائدة (`Slide 14`).",
        watchOut: "الـ `Penalty` بيقلل رقم الـ `Fitness` بس ويسيب الكروموسوم زي ما هو، لكن السؤال هنا بيقول بيحذف عناصر فعلاً لحد ما يبقى `Feasible`!"
      },
      whyEn: "The repair approach modifies an infeasible chromosome by removing selected items until total weight ≤ C.",
      explanationAr: {
        questionExplain: "السؤال بيختبر تمييزك الدقيق بين استراتيجيات التعامل مع قيد سعة الحقيبة (`Capacity Constraint Handling`) المذكورة في `Slide 14` من المحاضرة الرابعة.",
        summary: "أسلوب الإصلاح (`Repair approach`) هو اللي بيعالج الكروموسوم غير الصالح عن طريق إزالة عناصر مختارة (تحويل بعض الـ `1`s إلى `0`s) حتى يصبح الوزن الكلي `≤ C` ويصبح الكروموسوم صالحاً.",
        details: [
          "في `Slide 14` عندنا ثلاثة مسارات لمعالجة قيد السعة: أولاً أسلوب العقوبة (`Penalty approach`) الذي يخصم `λ × Excess Weight` من الـ `Fitness` مع ترك جينات الكروموسوم بدون تعديل.",
          "ثانياً أسلوب الإصلاح (`Repair approach`): يعدّل الكروموسوم نفسه مباشرةً بحذف عناصر مختارة واحداً تلو الآخر حتى ينخفض الوزن الكلي إلى `≤ C` ويعود الكروموسوم صالحاً (`Feasible`).",
          "ثالثاً البديل (`Alternative`): استخدام اختيار واعٍ بالقيود (`Constraint-aware selection`) أو مشغلات متخصصة (`Specialized operators`) تمنع أصلاً توليد كروموسومات مخالفة للسعة."
        ],
        whyOthersWrong: "• الاختيار (B): `Penalty approach` لا يحذف أي عناصر من الكروموسوم؛ بل يبقي الكروموسوم كما هو ويخصم عقوبة من الـ `Fitness` الخاصة به.\n• الاختيار (C): `Gaussian mutation` مشغل طفرة للتشفير الحقيقي (`Real-valued`) وليس طريقة إصلاح لقيود `Knapsack`.\n• الاختيار (D): `Order Crossover (OX)` مشغل تزاوج خاص بتشفير التباديل (`TSP`) وليس طريقة لمعالجة سعة الحقيبة."
      }
    },
    {
      num: 13,
      questionEn: "Which of the following is a recognized LIMITATION of Binary Encoding according to Lecture 4?",
      options: {
        A: "Cannot encode yes/no inclusion decisions cleanly",
        B: "Bit-level crossover and mutation are hard to code",
        C: "Real values need decoding; precision depends on length",
        D: "Needs an explicit ∞ distance matrix for every problem"
      },
      answer: "C",
      hintAr: {
        questionExplain: "السؤال بيطلب منك تحدد أنهي عبارة من الأربعة تُعد «عيباً أو قيداً» (`Limitation`) حقيقياً في التشفير الثنائي (`Binary Encoding`) حسب جدول المزايا والعيوب في `Slide 15`.",
        conceptClue: "افتكر جدول المقارنة في `Slide 15`: الـ `Binary` ممتاز وبسيط للقرارات الثنائية (`Yes/No`) والعمليات على مستوى البت، لكنه بيتعب لما نيجي نمثل أرقام حقيقية مستمرة عشان الدقة وفك التشفير وتكسير مجموعات البتات!",
        watchOut: "استبعد الاختيارات اللي بتعكس مزايا الـ `Binary` (زي إنه سهل لـ `Boolean` وسهل للـ `bit-level operators`) لأن السؤال بيسأل عن الـ `Limitation` الحقيقي!"
      },
      whyEn: "Binary encoding's limitations include needing an encoding/decoding scheme for real variables, bit-length-dependent precision, and disruption of meaningful bit groups.",
      explanationAr: {
        questionExplain: "السؤال بيختبر فهمك الكامل لجدول مزايا وعيوب التشفير الثنائي (`Binary Encoding: Advantages and Limitations`) في `Slide 15`، وقدرتك على تمييز القيود الحقيقية عن المزايا.",
        summary: "من أهم قيود التشفير الثنائي إن المتغيرات الحقيقية المستمرة بتحتاج خطة تشفير وفك تشفير (`Encoding/decoding scheme`)، وإن الدقة (`Precision`) بتعتمد على طول الكروموسوم (عدد البتات).",
        details: [
          "العيوب الثلاثة المذكورة نصاً في `Slide 15`: (1) المتغيرات الحقيقية تتطلب خطة تشفير وفك تشفير إضافية؛ (2) الدقة الرقمية (`Precision`) مقيدة بطول الكروموسوم فزيادة الدقة تتطلب بتات أطول.",
          "(3) بعض المشغلات الثنائية القياسية قد تكسّر مجموعات بتات ذات معنى مترابط (`Disrupt meaningful groups of bits`) أثناء التزاوج أو الطفرة.",
          "هذه القيود الثلاثة هي السبب المباشر الذي جعل المحاضرة تنتقل في `Slide 16` إلى تقديم `Real-Valued Encoding` كبديل أنسب وأدق لمسائل التحسين المستمر."
        ],
        whyOthersWrong: "• الاختيار (A): ده عكس الحقيقة تماماً؛ تمثيل متغيرات `Boolean` وقرارات التضمين/الاستبعاد (`Yes/No`) هو إحدى أهم مزايا التشفير الثنائي!\n• الاختيار (B): برضه عكس الحقيقة؛ سهولة تنفيذ الـ `bit-level crossover and mutation` هي ميزة أساسية في التشفير الثنائي.\n• الاختيار (D): مصفوفة المسافات بـ `∞` تخص مسألة `TSP` (تشفير التباديل) ومالهاش أي علاقة بعيوب التشفير الثنائي."
      }
    },
    {
      num: 14,
      questionEn: "Which set of variation operators is commonly used with Real-Valued Encoding?",
      options: {
        A: "Order Crossover (OX), PMX, and inversion mutation",
        B: "Arithmetic, blend crossover, and Gaussian mutation",
        C: "Bit-flip mutation and binary one-point crossover only",
        D: "Subtree swapping over hierarchical operator trees only"
      },
      answer: "B",
      hintAr: {
        questionExplain: "السؤال بيسأل عن مجموعة مشغلات التغيير (`Variation operators` — يعني التزاوج والطفرة) اللي بتُستخدم عادةً مع التشفير الحقيقي (`Real-Valued Encoding`) حسب `Slide 16`.",
        conceptClue: "اربط نوع الكروموسوم (متجه من أرقام حقيقية مستمرة زي `[5.28, −475.36, 0.72, 12.4]`) بالعمليات الرياضية المناسبة للأرقام الحقيقية: عمليات حسابية ومزج للأرقام وتغيير عشوائي بضوضاء غاوسية!",
        watchOut: "إوعى تختار مشغلات التباديل (`OX`, `PMX`, `Inversion`) ولا مشغلات البتات (`Bit-flip`) — كل تشفير ليه مشغلاته الخاصة!"
      },
      whyEn: "Slide 16 lists arithmetic crossover, blend crossover, and Gaussian mutation as the common operators for real-valued encoding.",
      explanationAr: {
        questionExplain: "السؤال بيختبر حفظك للمشغلات المخصصة للتشفير الحقيقي (`Real-Valued Encoding`) كما وردت في `Slide 16` ومقارنتها بمشغلات التشفير الثنائي والتباديل والشجرة.",
        summary: "المشغلات الشائعة مع التشفير الحقيقي هي التزاوج الحسابي (`Arithmetic crossover`)، والتزاوج المزجي (`Blend crossover`)، والطفرة الغاوسية (`Gaussian mutation`).",
        details: [
          "في `Real-Valued Encoding` الجينات أرقام حقيقية مستمرة مخزنة مباشرة في المتجه؛ لذلك يعمل التزاوج الحسابي (`Arithmetic crossover`) والمزجي (`Blend crossover`) على توليد أرقام جديدة متدرجة بين أو قرب قيم الأبوين بشكل سلس.",
          "وتقوم الطفرة الغاوسية (`Gaussian mutation`) بإضافة إزاحة عشوائية صغيرة مسحوبة من التوزيع الطبيعي الغاوسي (`Normal distribution`) إلى الجين لاستكشاف الجوار القريب بدقة عالية.",
          "استخدام هذه المشغلات المباشرة يجنبنا تماماً خطوات التحويل الثنائي وفك التشفير وحدود الدقة المرتبطة بعدد البتات."
        ],
        whyOthersWrong: "• الاختيار (A): `OX` و `PMX` و `Inversion mutation` مشغلات خاصة بتشفير التباديل (`Permutation Encoding`) لمسائل زي `TSP`.\n• الاختيار (C): `Bit-flip mutation` خاص بالسلاسل الثنائية (`0` و `1`) مش بمتجهات الأرقام الحقيقية.\n• الاختيار (D): تبديل الأشجار الفرعية (`Subtree swapping`) خاص بتشفير الشجرة (`Tree Encoding`) في البرمجة الجينية."
      }
    },
    {
      num: 15,
      questionEn: "In the real-valued optimization example from Slide 17, we minimize f(x, y) = (x − 3)² + (y + 2)². What is the objective value f(x, y) for the candidate chromosome [4.2, −1.5]?",
      options: {
        A: "0.00",
        B: "5.44",
        C: "1.70",
        D: "1.69"
      },
      answer: "D",
      hintAr: {
        questionExplain: "السؤال بيطلب حساب قيمة دالة الهدف `f(x, y) = (x − 3)² + (y + 2)²` عند الكروموسوم المرشح `[4.2, −1.5]` المذكور في `Slide 17`.",
        conceptClue: "في التشفير الحقيقي، الجين الأول هو `x = 4.2` والجين التاني هو `y = −1.5` مباشرةً بدون فك تشفير ثنائي. احسب `(x − 3)` وربّعه، واحسب `(y + 2)` وربّعه، ثم اجمع المربعين بدقة!",
        watchOut: "خد بالك من الإشارة السالبة في `y = −1.5`: قيمة `−1.5 + 2` بتساوي `+0.5` مش `−3.5`! وتربيع `0.5` بيساوي `0.25` مش `0.5`."
      },
      whyEn: "x = 4.2 and y = −1.5 give (4.2 − 3)² + (−1.5 + 2)² = (1.2)² + (0.5)² = 1.44 + 0.25 = 1.69.",
      explanationAr: {
        questionExplain: "السؤال بيختبر فهمك للتشفير الحقيقي (`Real-Valued Encoding`) في مثال `Slide 17` بحيث تأخذ القيم من الكروموسوم مباشرةً كـ `Phenotype` وتعوّض بها في دالة الهدف بدقة.",
        summary: "بالتعويض المباشر للجينين `x = 4.2` و `y = −1.5` في الدالة `f(x, y) = (x − 3)² + (y + 2)²` نحصل على `(1.2)² + (0.5)² = 1.44 + 0.25 = 1.69`.",
        details: [
          "الخطوة `1`: قراءة الجينات مباشرةً بدون أي فك تشفير ثنائي لأن الـ `Phenotype` هو نفس الزوج الرقمي: `Gene 1 → x = 4.2` و `Gene 2 → y = −1.5`.",
          "الخطوة `2`: حساب مربع الفرق الأول: `(x − 3)² = (4.2 − 3)² = (1.2)² = 1.44`.",
          "الخطوة `3`: حساب مربع الفرق الثاني: `(y + 2)² = (−1.5 + 2)² = (+0.5)² = 0.25`.",
          "الخطوة `4`: الجمع النهائي: `f(4.2, −1.5) = 1.44 + 0.25 = 1.69`؛ ولأن المسألة `Minimization` فالقيمة الصغرى المطلقة هي `0` عند `[3, −2]` وكلما اقتربت `f` من `0` زادت جودة الحل."
        ],
        whyOthersWrong: "• الاختيار (A): `0.00` هي القيمة عند الحل الأمثل العالمي `[3, −2]` وليس عند الكروموسوم المرشح `[4.2, −1.5]`.\n• الاختيار (B): `5.44` ينتج من خطأ في حساب القوس الثاني (كاعتباره `4` بدل `0.25`).\n• الاختيار (C): `1.70` نتيجة خطأ حسابي شائع بجمع `1.2 + 0.5 = 1.70` بدون تربيع القوسين!"
      }
    },
    {
      num: 16,
      questionEn: "In Real-Valued Encoding, how can variable bounds (allowed min/max ranges) be enforced during evolution according to Lecture 4?",
      options: {
        A: "Converting every real vector into a TSP permutation",
        B: "Clipping, repair, or bounded operators",
        C: "Ignoring min/max bounds until the final generation",
        D: "Running binary 1-point crossover on ASCII characters"
      },
      answer: "B",
      hintAr: {
        questionExplain: "السؤال بيسأل: في التشفير الحقيقي (`Real-Valued Encoding`)، إزاي بنفرض حدود المتغيرات (`Variable bounds` — زي الحد الأدنى والأقصى المسموح لقيمة `x` و `y`) أثناء التطور حسب `Slide 17`؟",
        conceptClue: "افتكر النقطة الثالثة والأخيرة في المربع بتاع `Slide 17`: في `3` طرق صريحة بتضمن إن الأرقام الحقيقية بعد التزاوج أو الطفرة ما تطلعش بره النطاق المسموح (قص القيمة للحد، إصلاحها، أو مشغلات مقيدة).",
        watchOut: "استبعد أي إجابة بتقترح تجاهل الحدود أو تحويل الأرقام الحقيقية لتباديل أو نصوص `ASCII`!"
      },
      whyEn: "Slide 17 explicitly states that bounds can be enforced by clipping, repair, or bounded variation operators.",
      explanationAr: {
        questionExplain: "السؤال بيختبر حفظك وفهمك للنقطة المهمة في نهاية `Slide 17` حول كيفية الحفاظ على القيم الحقيقية داخل حدودها القانونية (`Bounds`) بعد تطبيق مشغلات التزاوج والطفرة.",
        summary: "يمكن فرض حدود المتغيرات في التشفير الحقيقي باستخدام القص (`Clipping`)، أو الإصلاح (`Repair`)، أو مشغلات التغيير المقيدة (`Bounded variation operators`).",
        details: [
          "أسلوب القص (`Clipping`): إذا خرجت قيمة جين بعد الطفرة الغاوسية فوق الحد الأعلى `max` يتم قصها وإرجاعها إلى `max`، وإذا هبطت تحت الحد الأدنى `min` يتم إرجاعها إلى `min`.",
          "أسلوب الإصلاح (`Repair`): يتم تعديل الكروموسوم الذي تخطى الحدود أو القيود بآلية إصلاح تعيده إلى المجال المسموح (`Feasible domain`).",
          "مشغلات التغيير المقيدة (`Bounded variation operators`): يتم تصميم معادلات التزاوج والطفرة نفسها بحيث تنتج دائماً أرقاماً داخل النطاق المسموح تلقائياً دون الحاجة لتدخل لاحق."
        ],
        whyOthersWrong: "• الاختيار (A): تحويل الأرقام الحقيقية لتباديل `TSP` غير منطقي لأن المسألة تحسين مستمر مش مسألة ترتيب مدن.\n• الاختيار (C): تجاهل الحدود طوال الأجيال يجعل البحث يضيع في مناطق غير قانونية وقد يعطي قيماً غير صالحة لدالة الهدف.\n• الاختيار (D): التزاوج الثنائي على رموز `ASCII` غير مستخدم في التشفير الحقيقي ويدمر البنية العددية للحل."
      }
    },
    {
      num: 17,
      questionEn: "Using the 5-city TSP distance matrix from Slide 20 (A→B=2, B→E=5, E→C=1, C→D=3, D→A=6), what is the total closed tour cost of chromosome [A B E C D]?",
      options: {
        A: "11",
        B: "15",
        C: "17",
        D: "21"
      },
      answer: "C",
      hintAr: {
        questionExplain: "السؤال بيدّيك كروموسوم التباديل `[A B E C D]` لمسألة `TSP` مع مسافات الأضلاع من `Slide 20–21`، وبيطلب حساب التكلفة الكلية للرحلة المغلقة (`Total closed tour cost`).",
        conceptClue: "افتكر إن رحلة `TSP` رحلة مغلقة: بتبدأ من `A` وتمر على `B` ثم `E` ثم `C` ثم `D` وبعدين لازم ترجع تاني لنقطة البداية `A`! طبق المعادلة `Cost = Σ d(cᵢ, cᵢ₊₁) + d(cₙ₋₁, c₀)`.",
        watchOut: "الفخ الأشهر في كل امتحانات `TSP`: جمع الأربع مسافات الأولى بس (`2 + 5 + 1 + 3 = 11`) ونسيان مسافة العودة من المدينة الأخيرة `D` إلى الأولى `A`!"
      },
      whyEn: "The closed tour A → B → E → C → D → A has total cost 2 + 5 + 1 + 3 + 6 = 17, including the return leg D → A.",
      explanationAr: {
        questionExplain: "السؤال بيطبق معادلة تكلفة رحلة البائع المتجول (`Slides 19–22`) على المثال المحلول للكروموسوم `[A B E C D]` مع التأكد من تضمين ضلع العودة لنقطة البداية.",
        summary: "التكلفة الكلية للرحلة المغلقة `A → B → E → C → D → A` هي `2 + 5 + 1 + 3 + 6 = 17`، بعد احتساب جميع الأضلاع الخمسة بما فيها العودة من `D` إلى `A`.",
        details: [
          "الخطوات التفصيلية من جدول `Slide 21` لكل ضلع في الرحلة: `A → B = 2`، ثم `B → E = 5`، ثم `E → C = 1`، ثم `C → D = 3`، ثم خط العودة الإلزامي إلى مدينة البداية `D → A = 6`.",
          "المجموع الكلي بالتعويض في قانون `Cost = Σᵢ₌₀ⁿ⁻² d(cᵢ, cᵢ₊₁) + d(cₙ₋₁, c₀)` يساوي `2 + 5 + 1 + 3 + 6 = 17`.",
          "التحقق من الصلاحية: جميع الأضلاع الخمسة موجودة فعلياً في مصفوفة المسافات (لا يوجد أي ضلع قيمته `∞`)، وكل مدينة من المدن الخمس ظهرت مرة واحدة بالضبط، إذن الرحلة صالحة وتكلفتها `17`."
        ],
        whyOthersWrong: "• الاختيار (A): `11` هو مجموع الأضلاع الأربعة الأولى فقط (`2 + 5 + 1 + 3`) بعد نسيان ضلع العودة `D → A = 6` — وده خطأ قاتل في `TSP`.\n• الاختيار (B): `15` لا يطابق مجموع مسافات هذه الرحلة من الجدول.\n• الاختيار (D): `21` أكبر من التكلفة الفعلية للرحلة المحددة (`17`)."
      }
    },
    {
      num: 18,
      questionEn: "For a Travelling Salesperson Problem with n cities when the starting city is fixed, how many possible tours exist, and when is a tour considered invalid on an incomplete graph?",
      options: {
        A: "(n − 1)! tours; invalid if an edge has ∞ cost",
        B: "2ⁿ tours; invalid whenever any edge exceeds 1",
        C: "n² tours; invalid if the path returns to start",
        D: "n! tours; every permutation is always feasible"
      },
      answer: "A",
      hintAr: {
        questionExplain: "السؤال من شقين من `Slide 22` عن مسألة `TSP`: أولاً كم عدد الرحلات الممكنة لـ `n` مدينة لما نثبّت مدينة البداية؟ وثانياً إمتى بتكون الرحلة غير صالحة (`Invalid`) في رسم بياني غير مكتمل (`Incomplete graph`)؟",
        conceptClue: "لما تثبّت أول مدينة، بيتبقى عندك `n − 1` مدينة ترتبهم بأي ترتيب ممكن (مضروب عددهم). وفي مصفوفة مسافات غير مكتملة زي `Slide 20`، وجود `∞` بين مدينتين معناه إيه؟",
        watchOut: "فرق بين `n!` (لو نقطة البداية غير مثبتة) وبين `(n − 1)!` (عند تثبيت مدينة البداية، زي ما مكتوب نصاً في `Slide 22`)!"
      },
      whyEn: "With a fixed start city, there are (n − 1)! possible tours, and any tour using a missing edge (∞) is invalid on an incomplete graph.",
      explanationAr: {
        questionExplain: "السؤال بيختبر فهمك لقواعد وقيود مسألة `TSP` في `Slide 20` و `Slide 22`: صيغة عدد الرحلات الممكنة وشروط صلاحية الرحلة على رسم بياني غير مكتمل.",
        summary: "عند تثبيت مدينة البداية لـ `n` مدينة يوجد `(n − 1)!` رحلة ممكنة (مثلاً لـ `5` مدن: `4! = 24`)، وأي رحلة تمر بضلع مفقود (`∞`) تُعد غير صالحة (`Invalid`) في الرسم البياني غير المكتمل.",
        details: [
          "ليه `(n − 1)!` مش `n!`؟ لأن الرحلة دورة مغلقة، فلو ثبّتنا مدينة البداية `c₀` (مثل `A`)، كل اللي بنبدّل ترتيبه هو الـ `n − 1` مدينة الباقية، وعدد تباديلهم الممكنة هو `(n − 1)!` (وللخمس مدن يساوي `4! = 24`).",
          "في مثال مصفوفة المسافات بـ `Slide 20`، لاحظ وجود `∞` بين `A` و `C` وبين `B` و `D` وبين `D` و `E`؛ لو كروموسوم وضع `A` وراها `C` مباشرة فمفيش طريق مباشر بينهم وتصبح الرحلة غير صالحة.",
          "وتذكّر الشرطين الآخرين لـ `Slide 22`: كل مدينة تظهر مرة واحدة بالضبط في الكروموسوم، والمدينة الأخيرة تتصل راجعة بمدينة البداية (`d(cₙ₋₁, c₀)`)."
        ],
        whyOthersWrong: "• الاختيار (B): `2ⁿ` هي صيغة التشفير الثنائي (`Knapsack`) مش `TSP`، ووزن الضلع الأكبر من `1` طبيعي جداً وليس سبب عدم صلاحية.\n• الاختيار (C): `n²` صيغة خاطئة لعدد التباديل، والرجوع لمدينة البداية شرط أساسي في `TSP` مش سبب بطلان!\n• الاختيار (D): لما تثبّت مدينة البداية العدد هو `(n − 1)!` مش `n!`، وكمان في الرسم غير المكتمل الرحلة اللي فيها ضلع مفقود (`∞`) غير صالحة إطلاقاً."
      }
    },
    {
      num: 19,
      questionEn: "When applying naïve one-point crossover to Parent 1 = [A B C | D E] and Parent 2 = [A C E | B D], why is the resulting child [A B C B D] invalid for TSP?",
      options: {
        A: "The chromosome length increased from 5 to 6 cities",
        B: "City B is duplicated and city E is missing",
        C: "The tour begins at city A instead of city E",
        D: "Continuous values were not clipped inside bounds"
      },
      answer: "B",
      hintAr: {
        questionExplain: "السؤال بيختبر مثال فشل التزاوج التقليدي ذي النقطة الواحدة (`Slide 23`): لما دمجنا الجزء الأول من `[A B C | D E]` مع الجزء التاني من `[A C E | B D]` طلع الطفل `[A B C B D]` — ليه الطفل ده بايظ وغير صالح كرحلة `TSP`؟",
        conceptClue: "افحص الخمس حروف جوه الطفل `[A B C B D]` وقارنهم بمجموعة المدن الخمس المطلوبة `{A, B, C, D, E}`: راجع شرط التباديل الصارم وشوف هل في مدينة اتكررت أكتر من مرة وهل في مدينة اختفت من الرحلة؟",
        watchOut: "طول الكروموسوم لسه `5` عادي وبيبدأ بـ `A` عادي — المشكلة الحقيقية في قاعدة التباديل (`Every city appears exactly once`)!"
      },
      whyEn: "In [A B C B D], city B is duplicated and city E is missing, so it is not a valid permutation and cannot represent a valid TSP tour.",
      explanationAr: {
        questionExplain: "السؤال بيوضح السبب العملي وراء حاجتنا لمشغلات خاصة بتشفير التباديل (`OX` و `PMX`) بدل التزاوج التقليدي ذي النقطة الواحدة (`Slide 23`).",
        summary: "الطفل `[A B C B D]` غير صالح لأن المدينة `B` ظهرت مرتين بينما المدينة `E` مفقودة تماماً، وده بيكسر الشرط الأساسي للتباديل ومسألة `TSP` (زيارة كل مدينة مرة واحدة بالضبط).",
        details: [
          "الأب الأول `[A B C | D E]` أعطى الطفل الجزء الأول `[A B C]` (ويحتوي بالفعل على `B`)، بينما الأب الثاني `[A C E | B D]` أعطى الجزء الثاني `[B D]` (ويحتوي أيضاً على `B` بينما `E` كانت في النصف الأول اللي اتقص!).",
          "النتيجة `[A B C B D]` فيها تكرار (`Duplicate B`) وحذف (`Missing E`)، فالبائع هيزور المدينة `B` مرتين ومش هيزور المدينة `E` إطلاقاً، وبالتالي لا يمثل تبديلاً ولا رحلة `TSP` قانونية.",
          "عشان نتفادى الفشل ده بنستخدم مشغلات تزاوج تحافظ على التباديل (`Permutation-preserving crossover`) مثل `Order Crossover (OX)` أو `Partially Matched Crossover (PMX)`."
        ],
        whyOthersWrong: "• الاختيار (A): طول الطفل `[A B C B D]` ما زال `5` عناصر تماماً زي الأبوين، المشكلة مش في الطول بل في التكرار والنقص.\n• الاختيار (C): البدء بمدينة `A` ليس خطأ إطلاقاً (بل هو نفسه بداية الأبوين والرحلة في المثال).\n• الاختيار (D): الـ `Clipping` يخص التشفير الحقيقي (`Real-valued`) ومالوش أي علاقة بتكرار المدن في تباديل `TSP`."
      }
    },
    {
      num: 20,
      questionEn: "Which permutation-specific genetic operator works by 'exchanging a segment between parents and using a mapping to resolve duplicates'?",
      options: {
        A: "Swap mutation (exchanging two positions)",
        B: "Inversion mutation (reversing a sub-segment)",
        C: "Order Crossover (OX, preserving relative order)",
        D: "Partially Matched Crossover (PMX)"
      },
      answer: "D",
      hintAr: {
        questionExplain: "السؤال بيديك الفكرة الأساسية لواحد من المشغلات الأربعة الخاصة بالتباديل في جدول `Slide 24`: «تبديل مقطع بين الأبوين واستخدام خريطة مطابقة (`Mapping`) لحل التكرارات» — أي مشغل هو ده؟",
        conceptClue: "فرّق بين نوعي التزاوج في الجدول: واحد بينسخ مقطع ويكمّل الباقي بنفس ترتيب الأب التاني، والتاني بيبدّل مقطع وبيستخدم `Mapping` (علاقة مطابقة) عشان يشيل التكرارات ويحافظ على تبديل سليم!",
        watchOut: "إوعى تخلط بين `Order Crossover (OX)` و `Partially Matched Crossover (PMX)` — كلمة `mapping to resolve duplicates` هي البصمة المميزة لواحد منهم بالذات!"
      },
      whyEn: "Partially Matched Crossover (PMX) exchanges a segment between parents and uses a mapping to resolve duplicates so that the offspring stays a valid permutation.",
      explanationAr: {
        questionExplain: "السؤال بيختبر حفظك الدقيق لجدول `Permutation-Specific Genetic Operators` في `Slide 24`، والتفريق بين آلية عمل `PMX` و `OX` و `Swap` و `Inversion`.",
        summary: "التزاوج المتطابق جزئياً `Partially Matched Crossover (PMX)` هو المشغل اللي بيبدّل مقطع (`Segment`) بين الأبوين ويستخدم خريطة مطابقة (`Mapping`) لحل التكرارات وضمان الحفاظ على تبديل صالح.",
        details: [
          "في `PMX`: نختار مقطعين بين نقطتي قص في الأبوين، نبدّلهم بين الطفلين، والعناصر المتبادلة بتحدد علاقة مطابقة (`Mapping`) بنصلّح بيها أي مدينة متكررة خارج المقطع لضمان وجود كل مدينة مرة واحدة.",
          "أما في `Order Crossover (OX)`: بننسخ مقطع من أب واحد، ونملأ باقي المواضع بالمدن المتبقية بنفس ترتيب ظهورها في الأب التاني للحفاظ على المقطع والترتيب النسبي (`Relative ordering`).",
          "وبالنسبة للطفرات: `Swap mutation` بتبدّل عنصرين في موضعين دون تكرار أو فقدان، بينما `Inversion mutation` بتعكس ترتيب مقطع فرعي (`Reverse a selected subsequence`) لخلق مسار مختلف مع حفظ جميع المدن."
        ],
        whyOthersWrong: "• الاختيار (A): `Swap mutation` عملية طفرة على فرد واحد بتبديل عنصرين في موضعين، مش تزاوج بين أبوين بخريطة مطابقة.\n• الاختيار (B): `Inversion mutation` عملية طفرة على فرد واحد بعكس مقطع فرعي، مش تزاوج.\n• الاختيار (C): `Order Crossover (OX)` ينسخ مقطعاً ويكمل الباقي بترتيب الأب الآخر بدون استخدام خريطة مطابقة (`Mapping`) لحل التكرارات."
      }
    }
  ]],
  problems: [
    {
      "id": "ail4-p1",
      "kind": "notebook",
      "slideRef": "Lecture 04 · Slides 9–14",
      "shortLabelAr": "حقيبة الظهر 0/1 ودالة العقوبة",
      "titleEn": "Problem 1: 0/1 Knapsack Binary Decoding, Optimal Feasible Solution & Penalty Fitness",
      "titleAr": "المسألة 1: فك تشفير حقيبة الظهر الثنائية (0/1 Knapsack) وحساب دالة العقوبة",
      "givenEn": "Part A (C = 50): 3 items with (weight, value) = Item 1: (10, 60), Item 2: (20, 100), Item 3: (30, 120). Penalty formula: Fitness = Total Value − λ · max(0, Total Weight − C) with λ = 10.\nPart B (Slide 9, C = 8): 4 items with weights [2, 3, 4, 5] and values [10, 20, 50, 60]. Evaluate chromosome [0 1 0 1].",
      "requiredEn": "(1) Decode all non-empty chromosomes for C = 50 and identify the optimal feasible solution. (2) Compute the penalized fitness of infeasible chromosome [1 1 1] at λ = 10. (3) Check feasibility and value of [0 1 0 1] for C = 8.",
      "dataBlocks": [
        {
          "type": "table",
          "headers": [
            "Chromosome",
            "Selected Items",
            "Total Weight",
            "Total Value",
            "Feasible (W ≤ 50)?"
          ],
          "rows": [
            [
              "100",
              "Item 1",
              "10",
              "60",
              "Yes"
            ],
            [
              "010",
              "Item 2",
              "20",
              "100",
              "Yes"
            ],
            [
              "001",
              "Item 3",
              "30",
              "120",
              "Yes"
            ],
            [
              "110",
              "Items 1, 2",
              "30",
              "160",
              "Yes"
            ],
            [
              "101",
              "Items 1, 3",
              "40",
              "180",
              "Yes"
            ],
            [
              "011 ★",
              "Items 2, 3",
              "50",
              "220",
              "Yes (Optimal!)"
            ],
            [
              "111",
              "Items 1, 2, 3",
              "60",
              "280",
              "No (Exceeds by 10)"
            ]
          ]
        }
      ],
      "formulas": [
        {
          "labelEn": "0/1 Knapsack Objective & Penalty Fitness Function",
          "math": "Max Σ vᵢxᵢ   s.t.   Σ wᵢxᵢ ≤ C,  xᵢ ∈ {0, 1};      Fitness_pen = TotalValue − λ · max(0, TotalWeight − C)",
          "latex": "\\max \\sum_{i=1}^{n} v_i x_i \\quad \\text{s.t.} \\quad \\sum_{i=1}^{n} w_i x_i \\le C,\\;\\; \\text{Fitness} = V - \\lambda \\max(0, W - C)",
          "noteAr": "كل بت يساوي `1` يعني أخذ العنصر بالكامل، و `0` يعني تركه بدون تجزئة؛ والكروموسوم المتجاوز للسعة إما يُعاقَب بـ `λ` أو يُصلَح بحذف عناصر."
        }
      ],
      "examSteps": [
        {
          "titleEn": "Step 1: Find Optimal Feasible Solution (C = 50)",
          "textEn": "From the decoded table, [1 1 1] has weight 60 > 50 (infeasible). The highest feasible value is [0 1 1] (Items 2 & 3):",
          "math": "Best = [0 1 1] → Weight = 20 + 30 = 50 ≤ 50,  Value = 100 + 120 = 220",
          "latex": "[0\\,1\\,1] \\implies W = 20+30 = 50 \\le 50,\\quad V = 100+120 = 220"
        },
        {
          "titleEn": "Step 2: Apply Penalty Fitness to Infeasible [1 1 1] (λ = 10)",
          "textEn": "Excess weight is 60 − 50 = 10:",
          "math": "Fitness([1 1 1]) = 280 − 10 × max(0, 60 − 50) = 280 − 100 = 180",
          "latex": "\\text{Fitness}([1\\,1\\,1]) = 280 - 10(60 - 50) = 280 - 100 = 180 < 220"
        },
        {
          "titleEn": "Step 3: Evaluate Slide 9 Chromosome [0 1 0 1] (C = 8)",
          "textEn": "Bit 2 = 1 (Item 2: w=3, v=20) and Bit 4 = 1 (Item 4: w=5, v=60):",
          "math": "Weight = 3 + 5 = 8 ≤ 8 (Feasible),  Value = 20 + 60 = 80",
          "latex": "[0\\,1\\,0\\,1] \\implies W = 3+5 = 8 \\le 8\\;(\\text{Feasible}),\\quad V = 20+60 = 80"
        }
      ],
      "finalAnswerEn": "C=50 optimal: [0 1 1] (W=50, V=220); Penalized [1 1 1] = 180; Slide 9 [0 1 0 1] is Feasible with W=8, V=80.",
      "finalAnswerAr": "الحل الأمثل لسعة `50` هو `[0 1 1]` بقيمة `220`، وصلاحية `[1 1 1]` بعد العقوبة تنخفض إلى `180`، وفي مثال السعة `8` الكروموسوم `[0 1 0 1]` مقبول (`W = 8, V = 80`).",
      "explanationAr": {
        "overview": "دي أهم مسألة على التشفير الثنائي (`Binary Encoding`): بنترجم كل كروموسوم (`Genotype`) لمجموعة العناصر المختارة (`Phenotype`) ونفحص شرط السعة `W ≤ C`.",
        "steps": [
          "اجمع أوزان وقيم العناصر التي يقابلها الرقم `1` فقط.",
          "إذا تجاوز الوزن السعة `C` فالحل غير مقبول (`Infeasible`)؛ بطرح العقوبة `λ × (W − C)` تنزل صلاحية `[1 1 1]` من `280` إلى `180` فتصبح أقل من الحل المقبول `220`.",
          "تذكّر: عدد كل الكروموسومات الممكنة لـ `n` عنصر هو `2ⁿ` (ولـ 3 عناصر = `8` شاملة `[0 0 0]`)."
        ],
        "examTip": "تأكد إن قيمة العقوبة `λ` كبيرة بما يكفي لتجعل أي حل غير مقبول أقل صلاحية من الحلول المقبولة!"
      }
    },
    {
      "id": "ail4-p2",
      "kind": "notebook",
      "slideRef": "Lecture 04 · Slide 17",
      "shortLabelAr": "التشفير الحقيقي والتحسين المستمر",
      "titleEn": "Problem 2: Real-Valued Encoding — Continuous Function Minimization",
      "titleAr": "المسألة 2: التشفير الحقيقي وتقييم دالة هدف متصلة",
      "givenEn": "Minimize the continuous objective function f(x, y) = (x − 3)² + (y + 2)² using Real-Valued Encoding (direct mapping, no binary decoding). Candidate chromosome is c = [4.2, −1.5].",
      "requiredEn": "Decode the phenotype directly, evaluate f(x, y) for [4.2, −1.5], and compare against the global minimum.",
      "formulas": [
        {
          "labelEn": "Continuous Objective Function (Slide 17)",
          "math": "f(x, y) = (x − 3)² + (y + 2)²",
          "latex": "f(x, y) = (x - 3)^2 + (y + 2)^2",
          "noteAr": "في التشفير الحقيقي `Genotype = Phenotype` مباشرة بدون الحاجة لفك تشفير ثنائي."
        }
      ],
      "examSteps": [
        {
          "titleEn": "Step 1: Direct Phenotype Mapping",
          "textEn": "Read decision variables directly from the real-valued vector:",
          "math": "x = 4.2,   y = −1.5",
          "latex": "x = 4.2, \\qquad y = -1.5"
        },
        {
          "titleEn": "Step 2: Evaluate Objective Value f(4.2, −1.5)",
          "textEn": "Substitute x = 4.2 and y = −1.5 into f(x, y):",
          "math": "f(4.2, −1.5) = (4.2 − 3)² + (−1.5 + 2)² = (1.2)² + (0.5)² = 1.44 + 0.25 = 1.69",
          "latex": "f(4.2, -1.5) = (1.2)^2 + (0.5)^2 = 1.44 + 0.25 = 1.69"
        },
        {
          "titleEn": "Step 3: Compare with Global Minimum",
          "textEn": "Because squares are ≥ 0, f(x, y) = 0 at (x*, y*) = (3, −2):",
          "math": "Global minimum = [3.0, −2.0] with f* = 0  (candidate error = 1.69)",
          "latex": "(x^*, y^*) = (3, -2) \\implies f^* = 0"
        }
      ],
      "finalAnswerEn": "f(4.2, −1.5) = 1.69; global minimum is (3, −2) with f* = 0.",
      "finalAnswerAr": "قيمة دالة الهدف للكروموسوم `[4.2, −1.5]` تساوي `1.69`، بينما القيمة الصغرى العالمية تتحقق عند `[3, −2]` بقيمة `0`.",
      "explanationAr": {
        "overview": "مثال مباشر على التشفير بالأرقام الحقيقية (`Real-Valued Encoding`): ميزته الدقة العالية وعدم الحاجة لتحويل ثنائي، ومعاملاته المناسبة هي `Arithmetic / Blend Crossover` و `Gaussian Mutation`.",
        "steps": [
          "خذ `x = 4.2` و `y = −1.5` مباشرة من الكروموسوم.",
          "احسب `(4.2 − 3)² = 1.44` و `(−1.5 + 2)² = 0.25` ثم اجمع `1.44 + 0.25 = 1.69`."
        ],
        "examTip": "انتبه للإشارة في `(y + 2)`! عند `y = −1.5` يكون `−1.5 + 2 = +0.5` وليس `−3.5`."
      }
    },
    {
      "id": "ail4-p3",
      "kind": "notebook",
      "slideRef": "Lecture 04 · Slides 20–24",
      "shortLabelAr": "مسألة البائع المتجول TSP",
      "titleEn": "Problem 3: 5-City TSP Tour Cost, Search Space Size & Naïve Crossover Failure",
      "titleAr": "المسألة 3: حساب تكلفة رحلة البائع المتجول (TSP) وفشل التزاوج العادي",
      "givenEn": "Given 5 cities {A, B, C, D, E} with distance matrix (∞ = no direct edge): A→B=2, B→E=5, E→C=1, C→D=3, D→A=6. Candidate permutation chromosome is [A B E C D]. Also test naïve 1-point crossover after position 3 on Parent 1 = [A B C | D E] and Parent 2 = [A C E | B D].",
      "requiredEn": "(1) Compute the closed tour cost of [A B E C D]. (2) State the search space size with fixed start city. (3) Show why naïve 1-point crossover produces an invalid child.",
      "dataBlocks": [
        {
          "type": "table",
          "headers": [
            "From \\ To",
            "A",
            "B",
            "C",
            "D",
            "E"
          ],
          "rows": [
            [
              "A",
              "0",
              "2",
              "∞",
              "6",
              "4"
            ],
            [
              "B",
              "2",
              "0",
              "7",
              "∞",
              "5"
            ],
            [
              "C",
              "∞",
              "7",
              "0",
              "3",
              "1"
            ],
            [
              "D",
              "6",
              "∞",
              "3",
              "0",
              "∞"
            ],
            [
              "E",
              "4",
              "5",
              "1",
              "∞",
              "0"
            ]
          ]
        }
      ],
      "formulas": [
        {
          "labelEn": "Closed TSP Tour Cost & Search Space Size",
          "math": "Cost = Σ d(cᵢ, cᵢ₊₁) + d(cₙ, c₁),    Number of tours (fixed start) = (n − 1)!",
          "latex": "\\text{Cost} = \\sum_{i=1}^{n-1} d(c_i, c_{i+1}) + d(c_n, c_1), \\qquad \\text{Tours} = (n - 1)!",
          "noteAr": "لا تنسَ أبداً إضافة مسافة العودة من آخر مدينة `D` إلى مدينة البداية `A`!"
        }
      ],
      "examSteps": [
        {
          "titleEn": "Step 1: Sum All 5 Directed Legs (Including Return to A)",
          "textEn": "Trace A → B → E → C → D → A from the matrix:",
          "math": "Cost = d(A,B) + d(B,E) + d(E,C) + d(C,D) + d(D,A) = 2 + 5 + 1 + 3 + 6 = 17",
          "latex": "\\text{Cost} = 2 + 5 + 1 + 3 + 6 = 17"
        },
        {
          "titleEn": "Step 2: Compute Search Space Size (n = 5, Fixed Start)",
          "textEn": "Fix city A at position 1 and permute the remaining 4 cities:",
          "math": "(n − 1)! = (5 − 1)! = 4! = 24 possible tours",
          "latex": "(5 - 1)! = 4! = 24\\text{ tours}"
        },
        {
          "titleEn": "Step 3: Demonstrate Naïve One-Point Crossover Failure",
          "textEn": "Cross [A B C | D E] and [A C E | B D] after slot 3:",
          "math": "Child 1 = [A B C B D] (Invalid: B repeated twice, E missing!);   Child 2 = [A C E D E] (Invalid: E repeated, B missing!)",
          "latex": "\\text{Child}_1 = [A\\,B\\,C\\,\\mathbf{B}\\,D]\\;(\\text{Invalid: duplicate } B,\\text{ missing } E)"
        }
      ],
      "finalAnswerEn": "Closed tour cost = 17; (5−1)! = 24 tours; Naïve 1-point crossover yields invalid [A B C B D] (use OX or PMX instead).",
      "finalAnswerAr": "التكلفة الإجمالية للرحلة المغلقة = `17`، وعدد الرحلات الممكنة = `(5−1)! = 24`، والتزاوج العادي يفشل لأنه يكرر `B` ويسقط `E` (لذلك نستخدم `OX` أو `PMX`).",
      "explanationAr": {
        "overview": "مسألة البائع المتجول (`TSP`) هي التطبيق الأهم على التشفير الترتيبي (`Permutation Encoding`): كل مدينة لازم تتزار مرة واحدة بالضبط بدون تكرار ولا نقصان.",
        "steps": [
          "اجمع الأضلاع الأربعة بالترتيب (`2 + 5 + 1 + 3 = 11`) ثم أضف ضلع العودة `D → A = 6` ليصبح المجموع `17`.",
          "لو الرحلة احتوت على ضلع قيمته `∞` فتعتبر رحلة غير صالحة (`Invalid`).",
          "لتجنب التكرار في الأبناء نستخدم مشغلات التباديل المخصصة مثل `Order Crossover (OX)` و `PMX` و `Swap / Inversion Mutation`."
        ],
        "examTip": "أشهر غلطة في الامتحان: نسيان ضلع العودة لمدينة البداية `D → A` فينتج `11` بدل `17`!"
      }
    }
  ]
});
