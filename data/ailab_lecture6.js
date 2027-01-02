// AI Lab (Soft Computing) — Lecture 6: Crossover Techniques in Genetic Algorithms
// Strictly derived from official curriculum PDF pages 146–170 (Debasis Samanta, IIT Kharagpur)
window.AILAB_LECTURES.push({
  "id": 6,
  "number": 6,
  "titleEn": "Crossover Techniques in Genetic Algorithms",
  "titleAr": "تقنيات التزاوج في الخوارزميات الجينية",
  "subtitleAr": "عمليات الـ GA، تجمع التزاوج ومحاكاة مونت كارلو، تقنيات التزاوج الثنائي الخمسة، وتقنيات التزاوج الترتيبي (Order GAs) بالرسوم والأمثلة المحلولة",
  "summarySections": [
    {
      "id": "ail6-ga-ops",
      "titleEn": "Important GA Operations & Reproduction Overview",
      "isSupplement": false,
      "slideRef": "Slides 1–4 · PDF pp. 146–149",
      "blocks": [
        {
          "type": "list",
          "titleEn": "Seven Important Operations in a Genetic Algorithm (Focus: #4 Crossover):",
          "ordered": true,
          "items": [
            {
              "leadEn": "Encoding:",
              "textEn": "Representing candidate solutions as chromosomes."
            },
            {
              "leadEn": "Fitness Evaluation and Selection:",
              "textEn": "Evaluating objective quality and selecting strong individuals."
            },
            {
              "leadEn": "Mating Pool:",
              "textEn": "Grouping selected parents before reproduction."
            },
            {
              "leadEn": "Crossover (Current Focus):",
              "textEn": "Exchanging genetic material between pairs of parents to produce offspring."
            },
            {
              "leadEn": "Mutation:",
              "textEn": "Introducing random gene perturbations to maintain diversity."
            },
            {
              "leadEn": "Inversion:",
              "textEn": "Reversing a segment of genes within a chromosome."
            },
            {
              "leadEn": "Convergence Test:",
              "textEn": "Checking whether termination criteria have been reached."
            }
          ]
        },
        {
          "type": "list",
          "titleEn": "Reproduction Operators in Genetic Algorithms:",
          "ordered": false,
          "items": [
            {
              "leadEn": "Crossover",
              "textEn": "(Primary recombination operator — focus of this lecture)"
            },
            {
              "leadEn": "Mutation",
              "textEn": ""
            },
            {
              "leadEn": "Inversion",
              "textEn": ""
            }
          ]
        },
        {
          "type": "callout",
          "kind": "note",
          "titleEn": "Encoding Dependency of Genetic Operators",
          "textEn": "Reproduction operators (Crossover, Mutation, Inversion) vary from one encoding scheme to another: Binary-coded GAs, Real-coded GAs, Tree-coded GAs, and Order-coded (Permutation) GAs."
        }
      ],
      "detailExplainAr": {
        "summary": "البداية بتحط عملية التزاوج (`Crossover`) في مكانها الصحيح جوه دورة حياة الخوارزمية الجينية (`Genetic Algorithm`): بعد ما نعمل تشفير للحلول (`Encoding`) ونقيّم صلاحيتها ونختار الأفراد الأقوى (`Fitness Evaluation and Selection`) ونكوّن تجمع التزاوج (`Mating Pool`)، بيجي الدور الأهم وهو التكاثر (`Reproduction`) وعلى رأسه التزاوج.",
        "points": [
          "العمليات السبعة الأساسية في أي `GA` بالترتيب كما في `Slides 2–3` هي: (1) `Encoding`، (2) `Fitness Evaluation and Selection`، (3) `Mating pool`، (4) `Crossover`، (5) `Mutation`، (6) `Inversion`، (7) `Convergence test`.",
          "عمليات التكاثر (`Reproduction`) الثلاثة المذكورة في `Slide 4` هي بالظبط: التزاوج (`Crossover`)، والطفرة (`Mutation`)، والانعكاس (`Inversion`). والتزاوج هو الآلية الأساسية لتبادل الصفات الجيدة بين الآباء لإنتاج أبناء أفضل.",
          "ملاحظة محورية جداً في `Slide 4`: نفس العملية الجينية (`Crossover` أو `Mutation` أو `Inversion`) مش بتتطبق بنفس الطريقة على كل المسائل — بل بتتغير حسب نظام التشفير (`Encoding Scheme`) المستخدم!",
          "أمثلة أنظمة التشفير المذكورة في المحاضرة: الخوارزميات الثنائية (`Binary-coded GAs`)، والحقيقية (`Real-coded GAs`)، والشجرية (`Tree-coded GAs`)، بالإضافة إلى الخوارزميات الترتيبية (`Order-coded GAs`) اللي هنغطيها في الجزء الثاني من المحاضرة."
        ],
        "examTip": "لو جالك سؤال عن عمليات الـ `Reproduction` الثلاثة في الـ `GA` افتكر دايماً: `Crossover` و `Mutation` و `Inversion` (الطلبة كتير بتنسى `Inversion`!)، وتذكر إن كل نظام تشفير له طرق التزاوج الخاصة بيه."
      }
    },
    {
      "id": "ail6-mating-general",
      "titleEn": "Mating Pool (Prior to Crossover) & General Crossover Operation",
      "isSupplement": false,
      "slideRef": "Slides 5–6 · PDF pp. 150–151",
      "blocks": [
        {
          "type": "list",
          "titleEn": "Mating Pool Preparation (Prior to Crossover Operation — Slide 5):",
          "ordered": false,
          "items": [
            {
              "leadEn": "Random Mating:",
              "textEn": "A mating pair (each pair consists of two strings) is selected at random. Thus, if the size of the mating pool is N, then N/2 mating pairs are formed."
            },
            {
              "leadEn": "Monte Carlo Simulation:",
              "textEn": "Each pair is checked to determine whether it will participate in reproduction or not by tossing a coin with crossover probability p_c. If the outcome is head (within p_c), the parents participate in reproduction; otherwise, they remain intact in the population."
            }
          ]
        },
        {
          "type": "formula",
          "titleEn": "Mating Pool Pairs & Typical Crossover Probability:",
          "formula": "Number of Mating Pairs = N / 2      |      Generally, p_c = 1.0"
        },
        {
          "type": "callout",
          "kind": "important",
          "titleEn": "Slide 5 Note on p_c",
          "textEn": "Generally, p_c = 1.0, so that almost all parents in the mating pool can participate in reproduction."
        },
        {
          "type": "list",
          "titleEn": "General Crossover Operation — 3 Fundamental Steps (Slide 6):",
          "ordered": true,
          "items": [
            {
              "textEn": "In crossover, there is an exchange of properties between two parents, as a result of which two offspring solutions are produced."
            },
            {
              "textEn": "The crossover point(s) (also called k-point(s)) is(are) decided using a random number generator generating integer(s) between 1 and L, where L is the length of the chromosome."
            },
            {
              "textEn": "Exchange of gene values is then performed with respect to the chosen k-point(s). Many exchange mechanisms exist, yielding different crossover strategies."
            }
          ]
        }
      ],
      "detailExplainAr": {
        "summary": "قبل ما نعمل تزاوج فعلي (`Crossover`) لازم نجهز أزواج الآباء من تجمع التزاوج (`Mating Pool`) عبر خطوتين: التزاوج العشوائي (`Random Mating`) لتقسيم التجمع لأزواج، ثم محاكاة مونت كارلو (`Monte Carlo Simulation`) باحتمال التزاوج `p_c` عشان نقرر كل زوج هيتزاوج ولا هيفضل زي ما هو.",
        "points": [
          "التزاوج العشوائي (`Random Mating`): لو حجم تجمع التزاوج هو `N` كروموسوم (أو سترينج)، بنسحب كل اتنين عشوائياً كزوج واحد (`Mating Pair`)، فبيطلع عندنا بالظبط `N / 2` زوج تزاوج.",
          "محاكاة مونت كارلو (`Monte Carlo Simulation`): لكل زوج بنرمي عملة احتمالية (`Coin Toss`) باحتمال تزاوج `p_c`. لو طلعت صورة (`Head` — يعني تحقق الاحتمال `p_c`)، الزوج يدخل عملية التزاوج ويولّد أبناء؛ ولو ما تحققتش، الآباء يفضلوا سليمين بدون تغيير (`Remain intact`) في الجيل الجديد.",
          "ملاحظة السلايد المهمة جداً (`Slide 5`): عموماً بنختار `p_c = 1.0` علشان تقريباً كل الآباء في تجمع التزاوج يشاركوا في عملية التكاثر وإنتاج الحلول الجديدة.",
          "خطوات عملية التزاوج العامة (`Slide 6`): (1) كل زوج من الآباء بيتبادل الخصائص وينتج **اتنين** من الأبناء (`Two offspring solutions`)، (2) بنحدد نقطة أو نقاط القطع اللي اسمها `k-point(s)` بمولد أرقام عشوائية (`Random Number Generator`) يختار أعداد صحيحة بين `1` و `L` حيث `L` هو طول الكروموسوم، (3) بنبدل قيم الجينات بناءً على نقاط `k` المختارة."
        ],
        "examTip": "تلات أرقام وقواعد مضمونة في الامتحان من `Slides 5–6`: عدد الأزواج = `N / 2`، الاحتمال المعتاد للتزاوج = `p_c = 1.0`، والزوج اللي ما ينجحش في رمية مونت كارلو بيفضل `intact` (بدون تغيير) في الجيل مش بيتحذف!"
      }
    },
    {
      "id": "ail6-bin-overview-single",
      "titleEn": "Binary-Coded GA: Overview & Single-Point Crossover",
      "isSupplement": false,
      "slideRef": "Slides 7–10 · PDF pp. 152–155",
      "blocks": [
        {
          "type": "list",
          "titleEn": "Important Crossover Schemes in Binary-Coded GAs (Slide 8):",
          "ordered": true,
          "items": [
            {
              "leadEn": "Single-point crossover",
              "textEn": ""
            },
            {
              "leadEn": "Two-point crossover",
              "textEn": ""
            },
            {
              "leadEn": "Multi-point crossover",
              "textEn": "(also called n-point crossover)"
            },
            {
              "leadEn": "Uniform crossover (UX)",
              "textEn": "(coin tossing & binary crossover mask variants)"
            }
          ]
        },
        {
          "type": "list",
          "titleEn": "Single-Point Crossover — 4 Steps (Slide 9):",
          "ordered": true,
          "items": [
            {
              "textEn": "Select a K-point lying between 1 and L at random. Let it be k."
            },
            {
              "textEn": "Select this single crossover point at k on both parents' strings."
            },
            {
              "textEn": "All data beyond point k in either string is swapped between the two parents."
            },
            {
              "textEn": "The resulting strings are the chromosomes of the two offsprings produced."
            }
          ]
        },
        {
          "type": "example",
          "titleEn": "Slide 10 Worked Illustration — Single-Point Crossover (L = 8, k = 2)",
          "badgeAr": "مثال السلايد",
          "given": [
            "Parent 1 (diploid 1): 0 1 1 0 0 0 1 0",
            "Parent 2 (diploid 2): 1 0 1 0 1 1 0 0",
            "Randomly selected crossover point: k = 2 (cut after bit 2)"
          ],
          "steps": [
            {
              "titleEn": "Step 1: Split both parents at k = 2",
              "math": "P1 = 01 | 100010\nP2 = 10 | 101100"
            },
            {
              "titleEn": "Step 2: Swap all bits beyond k = 2",
              "math": "O1 = 01 + 101100 = 01101100\nO2 = 10 + 100010 = 10100010"
            }
          ],
          "finalAnswer": "Offspring 1 = 01101100   |   Offspring 2 = 10100010"
        },
        {
          "type": "diagram",
          "titleEn": "Single-Point Crossover Visual Illustration (Slide 10)",
          "svg": "<svg viewBox=\"0 0 650 234\" width=\"650\" height=\"234\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, sans-serif\"><text x=\"290\" y=\"18\" fill=\"currentColor\" font-size=\"12.5\" font-weight=\"700\" text-anchor=\"middle\">Before Crossover</text><text x=\"98\" y=\"51\" fill=\"currentColor\" font-size=\"12.5\" font-weight=\"700\" text-anchor=\"end\">Parent 1:</text><text x=\"98\" y=\"91\" fill=\"currentColor\" font-size=\"12.5\" font-weight=\"700\" text-anchor=\"end\">Parent 2:</text><rect x=\"108\" y=\"30\" width=\"42\" height=\"32\" rx=\"5\" fill=\"#fee2e2\" stroke=\"#ef4444\" stroke-width=\"1.4\"/><text x=\"129.0\" y=\"51.0\" fill=\"#b91c1c\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">0</text><rect x=\"108\" y=\"70\" width=\"42\" height=\"32\" rx=\"5\" fill=\"#dcfce7\" stroke=\"#22c55e\" stroke-width=\"1.4\"/><text x=\"129.0\" y=\"91.0\" fill=\"#15803d\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">1</text><rect x=\"154\" y=\"30\" width=\"42\" height=\"32\" rx=\"5\" fill=\"#fee2e2\" stroke=\"#ef4444\" stroke-width=\"1.4\"/><text x=\"175.0\" y=\"51.0\" fill=\"#b91c1c\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">1</text><rect x=\"154\" y=\"70\" width=\"42\" height=\"32\" rx=\"5\" fill=\"#dcfce7\" stroke=\"#22c55e\" stroke-width=\"1.4\"/><text x=\"175.0\" y=\"91.0\" fill=\"#15803d\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">0</text><rect x=\"200\" y=\"30\" width=\"42\" height=\"32\" rx=\"5\" fill=\"#fee2e2\" stroke=\"#ef4444\" stroke-width=\"1.4\"/><text x=\"221.0\" y=\"51.0\" fill=\"#b91c1c\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">1</text><rect x=\"200\" y=\"70\" width=\"42\" height=\"32\" rx=\"5\" fill=\"#dcfce7\" stroke=\"#22c55e\" stroke-width=\"1.4\"/><text x=\"221.0\" y=\"91.0\" fill=\"#15803d\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">1</text><rect x=\"246\" y=\"30\" width=\"42\" height=\"32\" rx=\"5\" fill=\"#fee2e2\" stroke=\"#ef4444\" stroke-width=\"1.4\"/><text x=\"267.0\" y=\"51.0\" fill=\"#b91c1c\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">0</text><rect x=\"246\" y=\"70\" width=\"42\" height=\"32\" rx=\"5\" fill=\"#dcfce7\" stroke=\"#22c55e\" stroke-width=\"1.4\"/><text x=\"267.0\" y=\"91.0\" fill=\"#15803d\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">0</text><rect x=\"292\" y=\"30\" width=\"42\" height=\"32\" rx=\"5\" fill=\"#fee2e2\" stroke=\"#ef4444\" stroke-width=\"1.4\"/><text x=\"313.0\" y=\"51.0\" fill=\"#b91c1c\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">0</text><rect x=\"292\" y=\"70\" width=\"42\" height=\"32\" rx=\"5\" fill=\"#dcfce7\" stroke=\"#22c55e\" stroke-width=\"1.4\"/><text x=\"313.0\" y=\"91.0\" fill=\"#15803d\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">1</text><rect x=\"338\" y=\"30\" width=\"42\" height=\"32\" rx=\"5\" fill=\"#fee2e2\" stroke=\"#ef4444\" stroke-width=\"1.4\"/><text x=\"359.0\" y=\"51.0\" fill=\"#b91c1c\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">0</text><rect x=\"338\" y=\"70\" width=\"42\" height=\"32\" rx=\"5\" fill=\"#dcfce7\" stroke=\"#22c55e\" stroke-width=\"1.4\"/><text x=\"359.0\" y=\"91.0\" fill=\"#15803d\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">1</text><rect x=\"384\" y=\"30\" width=\"42\" height=\"32\" rx=\"5\" fill=\"#fee2e2\" stroke=\"#ef4444\" stroke-width=\"1.4\"/><text x=\"405.0\" y=\"51.0\" fill=\"#b91c1c\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">1</text><rect x=\"384\" y=\"70\" width=\"42\" height=\"32\" rx=\"5\" fill=\"#dcfce7\" stroke=\"#22c55e\" stroke-width=\"1.4\"/><text x=\"405.0\" y=\"91.0\" fill=\"#15803d\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">0</text><rect x=\"430\" y=\"30\" width=\"42\" height=\"32\" rx=\"5\" fill=\"#fee2e2\" stroke=\"#ef4444\" stroke-width=\"1.4\"/><text x=\"451.0\" y=\"51.0\" fill=\"#b91c1c\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">0</text><rect x=\"430\" y=\"70\" width=\"42\" height=\"32\" rx=\"5\" fill=\"#dcfce7\" stroke=\"#22c55e\" stroke-width=\"1.4\"/><text x=\"451.0\" y=\"91.0\" fill=\"#15803d\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">0</text><line x1=\"198.0\" y1=\"22\" x2=\"198.0\" y2=\"112\" stroke=\"#dc2626\" stroke-width=\"2.6\" stroke-dasharray=\"5,3\"/><text x=\"206.0\" y=\"124\" fill=\"#dc2626\" font-size=\"11.5\" font-weight=\"700\">Crossover Point k = 2 (swap all bits beyond k)</text><text x=\"486\" y=\"61\" fill=\"currentColor\" font-size=\"11.5\" font-weight=\"600\">Two diploid from</text><text x=\"486\" y=\"77\" fill=\"currentColor\" font-size=\"11.5\" font-weight=\"600\">a mating pair</text><text x=\"290\" y=\"146\" fill=\"currentColor\" font-size=\"12.5\" font-weight=\"700\" text-anchor=\"middle\">After Crossover</text><text x=\"98\" y=\"176\" fill=\"currentColor\" font-size=\"12.5\" font-weight=\"700\" text-anchor=\"end\">Offspring 1:</text><text x=\"98\" y=\"216\" fill=\"currentColor\" font-size=\"12.5\" font-weight=\"700\" text-anchor=\"end\">Offspring 2:</text><rect x=\"108\" y=\"155\" width=\"42\" height=\"32\" rx=\"5\" fill=\"#fee2e2\" stroke=\"#ef4444\" stroke-width=\"1.4\"/><text x=\"129.0\" y=\"176.0\" fill=\"#b91c1c\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">0</text><rect x=\"108\" y=\"195\" width=\"42\" height=\"32\" rx=\"5\" fill=\"#dcfce7\" stroke=\"#22c55e\" stroke-width=\"1.4\"/><text x=\"129.0\" y=\"216.0\" fill=\"#15803d\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">1</text><rect x=\"154\" y=\"155\" width=\"42\" height=\"32\" rx=\"5\" fill=\"#fee2e2\" stroke=\"#ef4444\" stroke-width=\"1.4\"/><text x=\"175.0\" y=\"176.0\" fill=\"#b91c1c\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">1</text><rect x=\"154\" y=\"195\" width=\"42\" height=\"32\" rx=\"5\" fill=\"#dcfce7\" stroke=\"#22c55e\" stroke-width=\"1.4\"/><text x=\"175.0\" y=\"216.0\" fill=\"#15803d\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">0</text><rect x=\"200\" y=\"155\" width=\"42\" height=\"32\" rx=\"5\" fill=\"#dcfce7\" stroke=\"#22c55e\" stroke-width=\"1.4\"/><text x=\"221.0\" y=\"176.0\" fill=\"#15803d\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">1</text><rect x=\"200\" y=\"195\" width=\"42\" height=\"32\" rx=\"5\" fill=\"#fee2e2\" stroke=\"#ef4444\" stroke-width=\"1.4\"/><text x=\"221.0\" y=\"216.0\" fill=\"#b91c1c\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">1</text><rect x=\"246\" y=\"155\" width=\"42\" height=\"32\" rx=\"5\" fill=\"#dcfce7\" stroke=\"#22c55e\" stroke-width=\"1.4\"/><text x=\"267.0\" y=\"176.0\" fill=\"#15803d\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">0</text><rect x=\"246\" y=\"195\" width=\"42\" height=\"32\" rx=\"5\" fill=\"#fee2e2\" stroke=\"#ef4444\" stroke-width=\"1.4\"/><text x=\"267.0\" y=\"216.0\" fill=\"#b91c1c\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">0</text><rect x=\"292\" y=\"155\" width=\"42\" height=\"32\" rx=\"5\" fill=\"#dcfce7\" stroke=\"#22c55e\" stroke-width=\"1.4\"/><text x=\"313.0\" y=\"176.0\" fill=\"#15803d\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">1</text><rect x=\"292\" y=\"195\" width=\"42\" height=\"32\" rx=\"5\" fill=\"#fee2e2\" stroke=\"#ef4444\" stroke-width=\"1.4\"/><text x=\"313.0\" y=\"216.0\" fill=\"#b91c1c\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">0</text><rect x=\"338\" y=\"155\" width=\"42\" height=\"32\" rx=\"5\" fill=\"#dcfce7\" stroke=\"#22c55e\" stroke-width=\"1.4\"/><text x=\"359.0\" y=\"176.0\" fill=\"#15803d\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">1</text><rect x=\"338\" y=\"195\" width=\"42\" height=\"32\" rx=\"5\" fill=\"#fee2e2\" stroke=\"#ef4444\" stroke-width=\"1.4\"/><text x=\"359.0\" y=\"216.0\" fill=\"#b91c1c\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">0</text><rect x=\"384\" y=\"155\" width=\"42\" height=\"32\" rx=\"5\" fill=\"#dcfce7\" stroke=\"#22c55e\" stroke-width=\"1.4\"/><text x=\"405.0\" y=\"176.0\" fill=\"#15803d\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">0</text><rect x=\"384\" y=\"195\" width=\"42\" height=\"32\" rx=\"5\" fill=\"#fee2e2\" stroke=\"#ef4444\" stroke-width=\"1.4\"/><text x=\"405.0\" y=\"216.0\" fill=\"#b91c1c\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">1</text><rect x=\"430\" y=\"155\" width=\"42\" height=\"32\" rx=\"5\" fill=\"#dcfce7\" stroke=\"#22c55e\" stroke-width=\"1.4\"/><text x=\"451.0\" y=\"176.0\" fill=\"#15803d\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">0</text><rect x=\"430\" y=\"195\" width=\"42\" height=\"32\" rx=\"5\" fill=\"#fee2e2\" stroke=\"#ef4444\" stroke-width=\"1.4\"/><text x=\"451.0\" y=\"216.0\" fill=\"#b91c1c\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">0</text><line x1=\"198.0\" y1=\"151\" x2=\"198.0\" y2=\"231\" stroke=\"#dc2626\" stroke-width=\"2\" stroke-dasharray=\"4,3\"/><text x=\"486\" y=\"184\" fill=\"currentColor\" font-size=\"11.5\" font-weight=\"600\">Two diploid for two</text><text x=\"486\" y=\"200\" fill=\"currentColor\" font-size=\"11.5\" font-weight=\"600\">new offspring produced</text></svg>"
        }
      ],
      "detailExplainAr": {
        "summary": "أبسط وأشهر تقنية تزاوج في الخوارزميات الثنائية (`Binary-Coded GAs`) هي التزاوج أحادي النقطة (`Single-Point Crossover`): بنختار نقطة قطع واحدة `k` عشوائياً بين `1` و `L` على طول الأبوين، وبعدين نبدّل كل البتات اللي بعد النقطة `k` بين الأب الأول والأب التاني.",
        "points": [
          "التقنيات الأربعة الأساسية للتزاوج الثنائي في `Slide 8` هي: التزاوج أحادي النقطة (`Single-point`)، ثنائي النقطة (`Two-point`)، متعدد النقاط (`Multi-point / n-point`)، والتزاوج المنتظم (`Uniform Crossover / UX`) بشكليه (رمي العملة والقناع الثنائي).",
          "خطوات التزاوج أحادي النقطة (`Slide 9`): (1) نختار نقطة عشوائية `k` بين `1` و `L`، (2) نضع نفس خط القطع عند `k` في كلا الأبوين، (3) نبدّل كل البيانات بعد النقطة `k` بين السلسلتين، (4) السلسلتان الناتجتان هما كروموسوما الابنين الجديدين.",
          "تطبيق خطوة بخطوة على مثال `Slide 10`: لدينا `P1 = 01100010` و `P2 = 10101100` (طول `L = 8`، وبيسميهم السلايد `Two diploid from a mating pair`). اخترنا القطع بعد البت الثاني (`k = 2`): الجزء الأيسر من `P1` هو `01` والجزء الأيمن `100010`؛ والجزء الأيسر من `P2` هو `10` والأيمن `101100`.",
          "بعد تبديل الجزء الأيمن فقط: الابن الأول `O1` يأخذ يسار `P1` مع يمين `P2` فيصبح `01 + 101100 = 01101100`؛ والابن الثاني `O2` يأخذ يسار `P2` مع يمين `P1` فيصبح `10 + 100010 = 10100010`."
        ],
        "examTip": "في مسائل التزاوج أحادي النقطة، دايماً ارسم خط عمودي واضح `|` بعد البت رقم `k` في الأبوين، وتأكد إن الجزء اللي قبل الخط بيفضل في مكانه والجزء اللي بعد الخط فقط هو اللي بيتبدل، وعدّ طول الابن في الآخر للتأكد إنه ما زال `L`."
      }
    },
    {
      "id": "ail6-bin-two-multi",
      "titleEn": "Binary-Coded GA: Two-Point & Multi-Point (n-Point) Crossover",
      "isSupplement": false,
      "slideRef": "Slides 11–13 · PDF pp. 156–158",
      "blocks": [
        {
          "type": "list",
          "titleEn": "Two-Point Crossover — 3 Steps (Slide 11):",
          "ordered": true,
          "items": [
            {
              "textEn": "Select two different crossover points k₁ and k₂ lying between 1 and L at random such that k₁ ≠ k₂."
            },
            {
              "textEn": "The middle parts (between k₁ and k₂) are swapped between the two strings."
            },
            {
              "textEn": "Alternatively, the left and right parts can also be swapped instead of the middle parts."
            }
          ]
        },
        {
          "type": "example",
          "titleEn": "Slide 12 Worked Illustration — Two-Point Crossover (L = 8, k₁ = 2, k₂ = 5)",
          "badgeAr": "مثال السلايد",
          "given": [
            "Parent 1: 0 1 1 0 0 0 1 0",
            "Parent 2: 1 0 1 0 1 1 0 0",
            "Two random crossover points: k₁ = 2 (after bit 2) and k₂ = 5 (after bit 5)"
          ],
          "steps": [
            {
              "titleEn": "Step 1: Partition into Left | Middle | Right",
              "math": "P1 = 01 | 100 | 010\nP2 = 10 | 101 | 100"
            },
            {
              "titleEn": "Step 2: Swap middle segments (positions 3, 4, 5)",
              "math": "O1 = 01 | 101 | 010 = 01101010\nO2 = 10 | 100 | 100 = 10100100"
            }
          ],
          "finalAnswer": "Offspring 1 = 01101010   |   Offspring 2 = 10100100"
        },
        {
          "type": "diagram",
          "titleEn": "Two-Point Crossover Visual Illustration (Slide 12)",
          "svg": "<svg viewBox=\"0 0 640 246\" width=\"640\" height=\"246\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, sans-serif\"><text x=\"326\" y=\"18\" fill=\"currentColor\" font-size=\"12.5\" font-weight=\"700\" text-anchor=\"middle\">Before Crossover (Swap Middle Part Between k₁ and k₂)</text><text x=\"116\" y=\"51\" fill=\"currentColor\" font-size=\"12.5\" font-weight=\"700\" text-anchor=\"end\">Parent 1:</text><text x=\"116\" y=\"91\" fill=\"currentColor\" font-size=\"12.5\" font-weight=\"700\" text-anchor=\"end\">Parent 2:</text><rect x=\"128\" y=\"30\" width=\"46\" height=\"32\" rx=\"5\" fill=\"#fee2e2\" stroke=\"#ef4444\" stroke-width=\"1.4\"/><text x=\"151.0\" y=\"51.0\" fill=\"#b91c1c\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">0</text><rect x=\"128\" y=\"70\" width=\"46\" height=\"32\" rx=\"5\" fill=\"#dcfce7\" stroke=\"#22c55e\" stroke-width=\"1.4\"/><text x=\"151.0\" y=\"91.0\" fill=\"#15803d\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">1</text><rect x=\"178\" y=\"30\" width=\"46\" height=\"32\" rx=\"5\" fill=\"#fee2e2\" stroke=\"#ef4444\" stroke-width=\"1.4\"/><text x=\"201.0\" y=\"51.0\" fill=\"#b91c1c\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">1</text><rect x=\"178\" y=\"70\" width=\"46\" height=\"32\" rx=\"5\" fill=\"#dcfce7\" stroke=\"#22c55e\" stroke-width=\"1.4\"/><text x=\"201.0\" y=\"91.0\" fill=\"#15803d\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">0</text><rect x=\"228\" y=\"30\" width=\"46\" height=\"32\" rx=\"5\" fill=\"#fee2e2\" stroke=\"#ef4444\" stroke-width=\"1.4\"/><text x=\"251.0\" y=\"51.0\" fill=\"#b91c1c\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">1</text><rect x=\"228\" y=\"70\" width=\"46\" height=\"32\" rx=\"5\" fill=\"#dcfce7\" stroke=\"#22c55e\" stroke-width=\"1.4\"/><text x=\"251.0\" y=\"91.0\" fill=\"#15803d\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">1</text><rect x=\"278\" y=\"30\" width=\"46\" height=\"32\" rx=\"5\" fill=\"#fee2e2\" stroke=\"#ef4444\" stroke-width=\"1.4\"/><text x=\"301.0\" y=\"51.0\" fill=\"#b91c1c\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">0</text><rect x=\"278\" y=\"70\" width=\"46\" height=\"32\" rx=\"5\" fill=\"#dcfce7\" stroke=\"#22c55e\" stroke-width=\"1.4\"/><text x=\"301.0\" y=\"91.0\" fill=\"#15803d\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">0</text><rect x=\"328\" y=\"30\" width=\"46\" height=\"32\" rx=\"5\" fill=\"#fee2e2\" stroke=\"#ef4444\" stroke-width=\"1.4\"/><text x=\"351.0\" y=\"51.0\" fill=\"#b91c1c\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">0</text><rect x=\"328\" y=\"70\" width=\"46\" height=\"32\" rx=\"5\" fill=\"#dcfce7\" stroke=\"#22c55e\" stroke-width=\"1.4\"/><text x=\"351.0\" y=\"91.0\" fill=\"#15803d\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">1</text><rect x=\"378\" y=\"30\" width=\"46\" height=\"32\" rx=\"5\" fill=\"#fee2e2\" stroke=\"#ef4444\" stroke-width=\"1.4\"/><text x=\"401.0\" y=\"51.0\" fill=\"#b91c1c\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">0</text><rect x=\"378\" y=\"70\" width=\"46\" height=\"32\" rx=\"5\" fill=\"#dcfce7\" stroke=\"#22c55e\" stroke-width=\"1.4\"/><text x=\"401.0\" y=\"91.0\" fill=\"#15803d\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">1</text><rect x=\"428\" y=\"30\" width=\"46\" height=\"32\" rx=\"5\" fill=\"#fee2e2\" stroke=\"#ef4444\" stroke-width=\"1.4\"/><text x=\"451.0\" y=\"51.0\" fill=\"#b91c1c\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">1</text><rect x=\"428\" y=\"70\" width=\"46\" height=\"32\" rx=\"5\" fill=\"#dcfce7\" stroke=\"#22c55e\" stroke-width=\"1.4\"/><text x=\"451.0\" y=\"91.0\" fill=\"#15803d\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">0</text><rect x=\"478\" y=\"30\" width=\"46\" height=\"32\" rx=\"5\" fill=\"#fee2e2\" stroke=\"#ef4444\" stroke-width=\"1.4\"/><text x=\"501.0\" y=\"51.0\" fill=\"#b91c1c\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">0</text><rect x=\"478\" y=\"70\" width=\"46\" height=\"32\" rx=\"5\" fill=\"#dcfce7\" stroke=\"#22c55e\" stroke-width=\"1.4\"/><text x=\"501.0\" y=\"91.0\" fill=\"#15803d\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">0</text><line x1=\"226.0\" y1=\"22\" x2=\"226.0\" y2=\"112\" stroke=\"#dc2626\" stroke-width=\"2.6\" stroke-dasharray=\"5,3\"/><line x1=\"376.0\" y1=\"22\" x2=\"376.0\" y2=\"112\" stroke=\"#dc2626\" stroke-width=\"2.6\" stroke-dasharray=\"5,3\"/><text x=\"226.0\" y=\"128\" fill=\"#dc2626\" font-size=\"11.5\" font-weight=\"700\" text-anchor=\"middle\">k₁ = 2</text><text x=\"376.0\" y=\"128\" fill=\"#dc2626\" font-size=\"11.5\" font-weight=\"700\" text-anchor=\"middle\">k₂ = 5</text><text x=\"301.0\" y=\"128\" fill=\"#0284c7\" font-size=\"11\" font-weight=\"700\" text-anchor=\"middle\">⇄ Swap Middle ⇄</text><text x=\"326\" y=\"154\" fill=\"currentColor\" font-size=\"12.5\" font-weight=\"700\" text-anchor=\"middle\">After Crossover</text><text x=\"116\" y=\"184\" fill=\"currentColor\" font-size=\"12.5\" font-weight=\"700\" text-anchor=\"end\">Offspring 1:</text><text x=\"116\" y=\"224\" fill=\"currentColor\" font-size=\"12.5\" font-weight=\"700\" text-anchor=\"end\">Offspring 2:</text><rect x=\"128\" y=\"163\" width=\"46\" height=\"32\" rx=\"5\" fill=\"#fee2e2\" stroke=\"#ef4444\" stroke-width=\"1.4\"/><text x=\"151.0\" y=\"184.0\" fill=\"#b91c1c\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">0</text><rect x=\"128\" y=\"203\" width=\"46\" height=\"32\" rx=\"5\" fill=\"#dcfce7\" stroke=\"#22c55e\" stroke-width=\"1.4\"/><text x=\"151.0\" y=\"224.0\" fill=\"#15803d\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">1</text><rect x=\"178\" y=\"163\" width=\"46\" height=\"32\" rx=\"5\" fill=\"#fee2e2\" stroke=\"#ef4444\" stroke-width=\"1.4\"/><text x=\"201.0\" y=\"184.0\" fill=\"#b91c1c\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">1</text><rect x=\"178\" y=\"203\" width=\"46\" height=\"32\" rx=\"5\" fill=\"#dcfce7\" stroke=\"#22c55e\" stroke-width=\"1.4\"/><text x=\"201.0\" y=\"224.0\" fill=\"#15803d\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">0</text><rect x=\"228\" y=\"163\" width=\"46\" height=\"32\" rx=\"5\" fill=\"#dcfce7\" stroke=\"#22c55e\" stroke-width=\"1.4\"/><text x=\"251.0\" y=\"184.0\" fill=\"#15803d\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">1</text><rect x=\"228\" y=\"203\" width=\"46\" height=\"32\" rx=\"5\" fill=\"#fee2e2\" stroke=\"#ef4444\" stroke-width=\"1.4\"/><text x=\"251.0\" y=\"224.0\" fill=\"#b91c1c\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">1</text><rect x=\"278\" y=\"163\" width=\"46\" height=\"32\" rx=\"5\" fill=\"#dcfce7\" stroke=\"#22c55e\" stroke-width=\"1.4\"/><text x=\"301.0\" y=\"184.0\" fill=\"#15803d\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">0</text><rect x=\"278\" y=\"203\" width=\"46\" height=\"32\" rx=\"5\" fill=\"#fee2e2\" stroke=\"#ef4444\" stroke-width=\"1.4\"/><text x=\"301.0\" y=\"224.0\" fill=\"#b91c1c\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">0</text><rect x=\"328\" y=\"163\" width=\"46\" height=\"32\" rx=\"5\" fill=\"#dcfce7\" stroke=\"#22c55e\" stroke-width=\"1.4\"/><text x=\"351.0\" y=\"184.0\" fill=\"#15803d\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">1</text><rect x=\"328\" y=\"203\" width=\"46\" height=\"32\" rx=\"5\" fill=\"#fee2e2\" stroke=\"#ef4444\" stroke-width=\"1.4\"/><text x=\"351.0\" y=\"224.0\" fill=\"#b91c1c\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">0</text><rect x=\"378\" y=\"163\" width=\"46\" height=\"32\" rx=\"5\" fill=\"#fee2e2\" stroke=\"#ef4444\" stroke-width=\"1.4\"/><text x=\"401.0\" y=\"184.0\" fill=\"#b91c1c\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">0</text><rect x=\"378\" y=\"203\" width=\"46\" height=\"32\" rx=\"5\" fill=\"#dcfce7\" stroke=\"#22c55e\" stroke-width=\"1.4\"/><text x=\"401.0\" y=\"224.0\" fill=\"#15803d\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">1</text><rect x=\"428\" y=\"163\" width=\"46\" height=\"32\" rx=\"5\" fill=\"#fee2e2\" stroke=\"#ef4444\" stroke-width=\"1.4\"/><text x=\"451.0\" y=\"184.0\" fill=\"#b91c1c\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">1</text><rect x=\"428\" y=\"203\" width=\"46\" height=\"32\" rx=\"5\" fill=\"#dcfce7\" stroke=\"#22c55e\" stroke-width=\"1.4\"/><text x=\"451.0\" y=\"224.0\" fill=\"#15803d\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">0</text><rect x=\"478\" y=\"163\" width=\"46\" height=\"32\" rx=\"5\" fill=\"#fee2e2\" stroke=\"#ef4444\" stroke-width=\"1.4\"/><text x=\"501.0\" y=\"184.0\" fill=\"#b91c1c\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">0</text><rect x=\"478\" y=\"203\" width=\"46\" height=\"32\" rx=\"5\" fill=\"#dcfce7\" stroke=\"#22c55e\" stroke-width=\"1.4\"/><text x=\"501.0\" y=\"224.0\" fill=\"#15803d\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">0</text><line x1=\"226.0\" y1=\"159\" x2=\"226.0\" y2=\"239\" stroke=\"#dc2626\" stroke-width=\"2\" stroke-dasharray=\"4,3\"/><line x1=\"376.0\" y1=\"159\" x2=\"376.0\" y2=\"239\" stroke=\"#dc2626\" stroke-width=\"2\" stroke-dasharray=\"4,3\"/></svg>"
        },
        {
          "type": "list",
          "titleEn": "Multi-Point (n-Point) Crossover — 2 Steps (Slide 13):",
          "ordered": true,
          "items": [
            {
              "textEn": "A number of crossover points (e.g., k₁, k₂, k₃, ...) are selected along the length of the string at random."
            },
            {
              "textEn": "The bits lying between alternate pairs of sites are then swapped (e.g., Swap 1 between k₁–k₂, keep k₂–k₃, Swap 2 beyond k₃)."
            }
          ]
        },
        {
          "type": "diagram",
          "titleEn": "Multi-Point Crossover with k₁, k₂, k₃ — Alternate Swaps (Slide 13)",
          "svg": "<svg viewBox=\"0 0 650 175\" width=\"650\" height=\"175\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, sans-serif\"><defs><pattern id=\"mp-p1\" width=\"8\" height=\"8\" patternUnits=\"userSpaceOnUse\" patternTransform=\"rotate(45)\"><rect width=\"8\" height=\"8\" fill=\"#fee2e2\"/><line x1=\"0\" y1=\"0\" x2=\"0\" y2=\"8\" stroke=\"#ef4444\" stroke-width=\"3.2\"/></pattern><pattern id=\"mp-p2\" width=\"10\" height=\"10\" patternUnits=\"userSpaceOnUse\"><rect width=\"10\" height=\"10\" fill=\"#dcfce7\"/><rect width=\"5\" height=\"5\" fill=\"#22c55e\"/><rect x=\"5\" y=\"5\" width=\"5\" height=\"5\" fill=\"#22c55e\"/></pattern></defs><text x=\"195\" y=\"18\" fill=\"currentColor\" font-size=\"12\" font-weight=\"700\" text-anchor=\"middle\">Parents (3 Crossover Points)</text><text x=\"72\" y=\"61\" fill=\"currentColor\" font-size=\"12\" font-weight=\"700\" text-anchor=\"end\">Parent 1</text><text x=\"72\" y=\"116\" fill=\"currentColor\" font-size=\"12\" font-weight=\"700\" text-anchor=\"end\">Parent 2</text><rect x=\"82\" y=\"42\" width=\"225\" height=\"28\" rx=\"4\" fill=\"url(#mp-p1)\" stroke=\"#b91c1c\" stroke-width=\"1.8\"/><rect x=\"82\" y=\"97\" width=\"225\" height=\"28\" rx=\"4\" fill=\"url(#mp-p2)\" stroke=\"#15803d\" stroke-width=\"1.8\"/><line x1=\"114\" y1=\"30\" x2=\"114\" y2=\"136\" stroke=\"#dc2626\" stroke-width=\"2.2\"/><line x1=\"202\" y1=\"30\" x2=\"202\" y2=\"136\" stroke=\"#dc2626\" stroke-width=\"2.2\"/><line x1=\"274\" y1=\"30\" x2=\"274\" y2=\"136\" stroke=\"#dc2626\" stroke-width=\"2.2\"/><text x=\"114\" y=\"152\" fill=\"#dc2626\" font-size=\"11.5\" font-weight=\"700\" text-anchor=\"middle\">k₁</text><text x=\"202\" y=\"152\" fill=\"#dc2626\" font-size=\"11.5\" font-weight=\"700\" text-anchor=\"middle\">k₂</text><text x=\"274\" y=\"152\" fill=\"#dc2626\" font-size=\"11.5\" font-weight=\"700\" text-anchor=\"middle\">k₃</text><line x1=\"318\" y1=\"84\" x2=\"352\" y2=\"84\" stroke=\"currentColor\" stroke-width=\"2.4\"/><polygon points=\"352,78 364,84 352,90\" fill=\"currentColor\"/><text x=\"485\" y=\"18\" fill=\"currentColor\" font-size=\"12\" font-weight=\"700\" text-anchor=\"middle\">Offspring (Alternate Segments Swapped)</text><rect x=\"372\" y=\"42\" width=\"32\" height=\"28\" fill=\"url(#mp-p1)\" stroke=\"#1d4ed8\" stroke-width=\"1.6\"/><rect x=\"404\" y=\"42\" width=\"88\" height=\"28\" fill=\"url(#mp-p2)\" stroke=\"#1d4ed8\" stroke-width=\"1.6\"/><rect x=\"492\" y=\"42\" width=\"72\" height=\"28\" fill=\"url(#mp-p1)\" stroke=\"#1d4ed8\" stroke-width=\"1.6\"/><rect x=\"564\" y=\"42\" width=\"33\" height=\"28\" fill=\"url(#mp-p2)\" stroke=\"#1d4ed8\" stroke-width=\"1.6\"/><rect x=\"372\" y=\"97\" width=\"32\" height=\"28\" fill=\"url(#mp-p2)\" stroke=\"#1d4ed8\" stroke-width=\"1.6\"/><rect x=\"404\" y=\"97\" width=\"88\" height=\"28\" fill=\"url(#mp-p1)\" stroke=\"#1d4ed8\" stroke-width=\"1.6\"/><rect x=\"492\" y=\"97\" width=\"72\" height=\"28\" fill=\"url(#mp-p2)\" stroke=\"#1d4ed8\" stroke-width=\"1.6\"/><rect x=\"564\" y=\"97\" width=\"33\" height=\"28\" fill=\"url(#mp-p1)\" stroke=\"#1d4ed8\" stroke-width=\"1.6\"/><text x=\"448\" y=\"88\" fill=\"#0284c7\" font-size=\"13\" font-weight=\"800\" text-anchor=\"middle\">⇅</text><text x=\"580\" y=\"88\" fill=\"#0284c7\" font-size=\"13\" font-weight=\"800\" text-anchor=\"middle\">⇅</text><text x=\"448\" y=\"150\" fill=\"#0284c7\" font-size=\"11.5\" font-weight=\"700\" text-anchor=\"middle\">Swap 1 (k₁–k₂)</text><text x=\"580\" y=\"150\" fill=\"#0284c7\" font-size=\"11.5\" font-weight=\"700\" text-anchor=\"middle\">Swap 2 (after k₃)</text><text x=\"604\" y=\"61\" fill=\"currentColor\" font-size=\"11.5\" font-weight=\"700\">O1</text><text x=\"604\" y=\"116\" fill=\"currentColor\" font-size=\"11.5\" font-weight=\"700\">O2</text></svg>"
        }
      ],
      "detailExplainAr": {
        "summary": "لتقليل التقييد الموضعي لنقطة القطع الواحدة، بنستخدم التزاوج ثنائي النقطة (`Two-Point Crossover`) اللي بيقطع الكروموسوم لـ `3` أجزاء ويبدل الجزء الأوسط، أو تعميمه وهو التزاوج متعدد النقاط (`Multi-Point / n-Point Crossover`) اللي بيبدل القطع بالتبادل (`Alternate Pairs of Sites`).",
        "points": [
          "قواعد التزاوج ثنائي النقطة (`Slide 11`): لازم نختار نقطتين مختلفتين عشوائياً `k₁` و `k₂` بين `1` و `L` بشرط `k₁ ≠ k₂`. بعدها بنبدّل الجزء الأوسط بين الأبوين — أو كبديل مكافئ بنبدّل الجزئين الأيسر والأيمن معاً (وهينتج نفس الزوج من الأبناء بالظبط بس بترتيب معكوس!).",
          "تطبيق مثال `Slide 12`: نفس الأبوين `P1 = 01100010` و `P2 = 10101100` مع `k₁ = 2` و `k₂ = 5`. بتتقسم السلسلتين لـ `01 | 100 | 010` و `10 | 101 | 100`. لما نبدل الوسط (`100` مع `101`)، بيطلع `O1 = 01101010` و `O2 = 10100100`.",
          "فكرة التزاوج متعدد النقاط (`Multi-point / n-point Crossover`, `Slide 13`): بنختار عدة نقاط قطع عشوائية زي `k₁, k₂, k₃` بتقسم الكروموسوم لـ `4` قطع (`S1, S2, S3, S4`). التبديل بيتم على القطع المتبادلة (`Alternate pairs of sites`): القطعة الأولى تفضل ثابتة، القطعة الثانية بين `k₁` و `k₂` تتبدل (`Swap 1`)، القطعة الثالثة بين `k₂` و `k₃` تفضل ثابتة، والقطعة الرابعة بعد `k₃` تتبدل (`Swap 2`).",
          "لاحظ العلاقة الهرمية: `Single-point` هو حالة خاصة بـ `n = 1`، و `Two-point` هو حالة خاصة بـ `n = 2`، و `Multi-point` يعممها لأي عدد `n` من نقاط القطع."
        ],
        "examTip": "خلي بالك من الشرط الأساسي في `Two-point crossover` وهو `k₁ ≠ k₂` (لو اتساووا مش هيكون فيه جزء أوسط أصلاً!)، ومن كلمة المفتاح في `Multi-point crossover` وهي تبديل البتات بين `alternate pairs of sites` (القطع المتبادلة، مش كل القطع!)."
      }
    },
    {
      "id": "ail6-bin-uniform",
      "titleEn": "Binary-Coded GA: Uniform Crossover (UX) & Crossover Mask",
      "isSupplement": false,
      "slideRef": "Slides 14–17 · PDF pp. 159–162",
      "blocks": [
        {
          "type": "definition",
          "titleEn": "Uniform Crossover (UX) — Coin Tossing Method (Slides 14–15)",
          "textEn": "• Uniform crossover is a more general version of multi-point crossover.\n• At each bit position of the parent strings, a coin is tossed with swap probability p_s to determine whether the two bits will be swapped or remain unaltered.\n• Slide 15 Rule: If the coin toss is 0, then swap the bits between P1 and P2 (if 1, keep unchanged)."
        },
        {
          "type": "example",
          "titleEn": "Slide 15 Worked Illustration — Uniform Crossover (UX, L = 12)",
          "badgeAr": "مثال السلايد",
          "given": [
            "Parent 1   : 1 1 0 0 0 1 0 1 1 0 0 1",
            "Parent 2   : 0 1 1 0 0 1 1 1 0 1 0 1",
            "Coin Toss  : 1 0 0 1 1 1 0 1 1 0 0 1",
            "Swap Rule  : If toss = 0 → swap bits between P1 and P2"
          ],
          "steps": [
            {
              "titleEn": "Positions where Coin = 0 (Swapped): positions 2, 3, 7, 10, 11",
              "math": "Pos 2: (1,1)→(1,1) | Pos 3: (0,1)→(1,0) | Pos 7: (0,1)→(1,0)\nPos 10: (0,1)→(1,0) | Pos 11: (0,0)→(0,0)"
            },
            {
              "titleEn": "Positions where Coin = 1 (Unchanged): positions 1, 4, 5, 6, 8, 9, 12",
              "math": "O1 = 1 1 1 0 0 1 1 1 1 1 0 1\nO2 = 0 1 0 0 0 1 0 1 0 0 0 1"
            }
          ],
          "finalAnswer": "Offspring 1 = 111001111101   |   Offspring 2 = 010001010001"
        },
        {
          "type": "diagram",
          "titleEn": "Uniform Crossover (UX) Coin-Tossing Illustration (Slide 15)",
          "svg": "<svg viewBox=\"0 0 650 264\" width=\"650\" height=\"264\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, sans-serif\"><text x=\"366\" y=\"16\" fill=\"currentColor\" font-size=\"12\" font-weight=\"700\" text-anchor=\"middle\">Before Crossover (L = 12 bits)</text><text x=\"94\" y=\"47\" fill=\"currentColor\" font-size=\"12\" font-weight=\"700\" text-anchor=\"end\">Parent 1:</text><text x=\"94\" y=\"83\" fill=\"currentColor\" font-size=\"12\" font-weight=\"700\" text-anchor=\"end\">Parent 2:</text><text x=\"94\" y=\"124\" fill=\"currentColor\" font-size=\"11.5\" font-weight=\"700\" text-anchor=\"end\">Coin toss:</text><text x=\"366\" y=\"157\" fill=\"currentColor\" font-size=\"12\" font-weight=\"700\" text-anchor=\"middle\">After Crossover</text><text x=\"94\" y=\"188\" fill=\"currentColor\" font-size=\"12\" font-weight=\"700\" text-anchor=\"end\">Offspring 1:</text><text x=\"94\" y=\"224\" fill=\"currentColor\" font-size=\"12\" font-weight=\"700\" text-anchor=\"end\">Offspring 2:</text><rect x=\"104\" y=\"26\" width=\"40\" height=\"30\" rx=\"5\" fill=\"#fee2e2\" stroke=\"#ef4444\" stroke-width=\"1.4\"/><text x=\"124.0\" y=\"46.0\" fill=\"#b91c1c\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">1</text><rect x=\"104\" y=\"62\" width=\"40\" height=\"30\" rx=\"5\" fill=\"#dcfce7\" stroke=\"#22c55e\" stroke-width=\"1.4\"/><text x=\"124.0\" y=\"82.0\" fill=\"#15803d\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">0</text><circle cx=\"124.0\" cy=\"119\" r=\"14\" fill=\"#e2e8f0\" stroke=\"#64748b\" stroke-width=\"1.8\"/><text x=\"124.0\" y=\"124\" fill=\"#1e293b\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\">1</text><rect x=\"104\" y=\"167\" width=\"40\" height=\"30\" rx=\"5\" fill=\"#fee2e2\" stroke=\"#ef4444\" stroke-width=\"1.4\"/><text x=\"124.0\" y=\"187.0\" fill=\"#b91c1c\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">1</text><rect x=\"104\" y=\"203\" width=\"40\" height=\"30\" rx=\"5\" fill=\"#dcfce7\" stroke=\"#22c55e\" stroke-width=\"1.4\"/><text x=\"124.0\" y=\"223.0\" fill=\"#15803d\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">0</text><rect x=\"148\" y=\"26\" width=\"40\" height=\"30\" rx=\"5\" fill=\"#fee2e2\" stroke=\"#ef4444\" stroke-width=\"1.4\"/><text x=\"168.0\" y=\"46.0\" fill=\"#b91c1c\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">1</text><rect x=\"148\" y=\"62\" width=\"40\" height=\"30\" rx=\"5\" fill=\"#dcfce7\" stroke=\"#22c55e\" stroke-width=\"1.4\"/><text x=\"168.0\" y=\"82.0\" fill=\"#15803d\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">1</text><circle cx=\"168.0\" cy=\"119\" r=\"14\" fill=\"#fef3c7\" stroke=\"#d97706\" stroke-width=\"1.8\"/><text x=\"168.0\" y=\"124\" fill=\"#92400e\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\">0</text><rect x=\"148\" y=\"167\" width=\"40\" height=\"30\" rx=\"5\" fill=\"#dcfce7\" stroke=\"#22c55e\" stroke-width=\"1.4\"/><text x=\"168.0\" y=\"187.0\" fill=\"#15803d\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">1</text><rect x=\"148\" y=\"203\" width=\"40\" height=\"30\" rx=\"5\" fill=\"#fee2e2\" stroke=\"#ef4444\" stroke-width=\"1.4\"/><text x=\"168.0\" y=\"223.0\" fill=\"#b91c1c\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">1</text><rect x=\"192\" y=\"26\" width=\"40\" height=\"30\" rx=\"5\" fill=\"#fee2e2\" stroke=\"#ef4444\" stroke-width=\"1.4\"/><text x=\"212.0\" y=\"46.0\" fill=\"#b91c1c\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">0</text><rect x=\"192\" y=\"62\" width=\"40\" height=\"30\" rx=\"5\" fill=\"#dcfce7\" stroke=\"#22c55e\" stroke-width=\"1.4\"/><text x=\"212.0\" y=\"82.0\" fill=\"#15803d\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">1</text><circle cx=\"212.0\" cy=\"119\" r=\"14\" fill=\"#fef3c7\" stroke=\"#d97706\" stroke-width=\"1.8\"/><text x=\"212.0\" y=\"124\" fill=\"#92400e\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\">0</text><rect x=\"192\" y=\"167\" width=\"40\" height=\"30\" rx=\"5\" fill=\"#dcfce7\" stroke=\"#22c55e\" stroke-width=\"1.4\"/><text x=\"212.0\" y=\"187.0\" fill=\"#15803d\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">1</text><rect x=\"192\" y=\"203\" width=\"40\" height=\"30\" rx=\"5\" fill=\"#fee2e2\" stroke=\"#ef4444\" stroke-width=\"1.4\"/><text x=\"212.0\" y=\"223.0\" fill=\"#b91c1c\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">0</text><rect x=\"236\" y=\"26\" width=\"40\" height=\"30\" rx=\"5\" fill=\"#fee2e2\" stroke=\"#ef4444\" stroke-width=\"1.4\"/><text x=\"256.0\" y=\"46.0\" fill=\"#b91c1c\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">0</text><rect x=\"236\" y=\"62\" width=\"40\" height=\"30\" rx=\"5\" fill=\"#dcfce7\" stroke=\"#22c55e\" stroke-width=\"1.4\"/><text x=\"256.0\" y=\"82.0\" fill=\"#15803d\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">0</text><circle cx=\"256.0\" cy=\"119\" r=\"14\" fill=\"#e2e8f0\" stroke=\"#64748b\" stroke-width=\"1.8\"/><text x=\"256.0\" y=\"124\" fill=\"#1e293b\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\">1</text><rect x=\"236\" y=\"167\" width=\"40\" height=\"30\" rx=\"5\" fill=\"#fee2e2\" stroke=\"#ef4444\" stroke-width=\"1.4\"/><text x=\"256.0\" y=\"187.0\" fill=\"#b91c1c\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">0</text><rect x=\"236\" y=\"203\" width=\"40\" height=\"30\" rx=\"5\" fill=\"#dcfce7\" stroke=\"#22c55e\" stroke-width=\"1.4\"/><text x=\"256.0\" y=\"223.0\" fill=\"#15803d\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">0</text><rect x=\"280\" y=\"26\" width=\"40\" height=\"30\" rx=\"5\" fill=\"#fee2e2\" stroke=\"#ef4444\" stroke-width=\"1.4\"/><text x=\"300.0\" y=\"46.0\" fill=\"#b91c1c\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">0</text><rect x=\"280\" y=\"62\" width=\"40\" height=\"30\" rx=\"5\" fill=\"#dcfce7\" stroke=\"#22c55e\" stroke-width=\"1.4\"/><text x=\"300.0\" y=\"82.0\" fill=\"#15803d\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">0</text><circle cx=\"300.0\" cy=\"119\" r=\"14\" fill=\"#e2e8f0\" stroke=\"#64748b\" stroke-width=\"1.8\"/><text x=\"300.0\" y=\"124\" fill=\"#1e293b\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\">1</text><rect x=\"280\" y=\"167\" width=\"40\" height=\"30\" rx=\"5\" fill=\"#fee2e2\" stroke=\"#ef4444\" stroke-width=\"1.4\"/><text x=\"300.0\" y=\"187.0\" fill=\"#b91c1c\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">0</text><rect x=\"280\" y=\"203\" width=\"40\" height=\"30\" rx=\"5\" fill=\"#dcfce7\" stroke=\"#22c55e\" stroke-width=\"1.4\"/><text x=\"300.0\" y=\"223.0\" fill=\"#15803d\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">0</text><rect x=\"324\" y=\"26\" width=\"40\" height=\"30\" rx=\"5\" fill=\"#fee2e2\" stroke=\"#ef4444\" stroke-width=\"1.4\"/><text x=\"344.0\" y=\"46.0\" fill=\"#b91c1c\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">1</text><rect x=\"324\" y=\"62\" width=\"40\" height=\"30\" rx=\"5\" fill=\"#dcfce7\" stroke=\"#22c55e\" stroke-width=\"1.4\"/><text x=\"344.0\" y=\"82.0\" fill=\"#15803d\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">1</text><circle cx=\"344.0\" cy=\"119\" r=\"14\" fill=\"#e2e8f0\" stroke=\"#64748b\" stroke-width=\"1.8\"/><text x=\"344.0\" y=\"124\" fill=\"#1e293b\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\">1</text><rect x=\"324\" y=\"167\" width=\"40\" height=\"30\" rx=\"5\" fill=\"#fee2e2\" stroke=\"#ef4444\" stroke-width=\"1.4\"/><text x=\"344.0\" y=\"187.0\" fill=\"#b91c1c\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">1</text><rect x=\"324\" y=\"203\" width=\"40\" height=\"30\" rx=\"5\" fill=\"#dcfce7\" stroke=\"#22c55e\" stroke-width=\"1.4\"/><text x=\"344.0\" y=\"223.0\" fill=\"#15803d\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">1</text><rect x=\"368\" y=\"26\" width=\"40\" height=\"30\" rx=\"5\" fill=\"#fee2e2\" stroke=\"#ef4444\" stroke-width=\"1.4\"/><text x=\"388.0\" y=\"46.0\" fill=\"#b91c1c\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">0</text><rect x=\"368\" y=\"62\" width=\"40\" height=\"30\" rx=\"5\" fill=\"#dcfce7\" stroke=\"#22c55e\" stroke-width=\"1.4\"/><text x=\"388.0\" y=\"82.0\" fill=\"#15803d\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">1</text><circle cx=\"388.0\" cy=\"119\" r=\"14\" fill=\"#fef3c7\" stroke=\"#d97706\" stroke-width=\"1.8\"/><text x=\"388.0\" y=\"124\" fill=\"#92400e\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\">0</text><rect x=\"368\" y=\"167\" width=\"40\" height=\"30\" rx=\"5\" fill=\"#dcfce7\" stroke=\"#22c55e\" stroke-width=\"1.4\"/><text x=\"388.0\" y=\"187.0\" fill=\"#15803d\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">1</text><rect x=\"368\" y=\"203\" width=\"40\" height=\"30\" rx=\"5\" fill=\"#fee2e2\" stroke=\"#ef4444\" stroke-width=\"1.4\"/><text x=\"388.0\" y=\"223.0\" fill=\"#b91c1c\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">0</text><rect x=\"412\" y=\"26\" width=\"40\" height=\"30\" rx=\"5\" fill=\"#fee2e2\" stroke=\"#ef4444\" stroke-width=\"1.4\"/><text x=\"432.0\" y=\"46.0\" fill=\"#b91c1c\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">1</text><rect x=\"412\" y=\"62\" width=\"40\" height=\"30\" rx=\"5\" fill=\"#dcfce7\" stroke=\"#22c55e\" stroke-width=\"1.4\"/><text x=\"432.0\" y=\"82.0\" fill=\"#15803d\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">1</text><circle cx=\"432.0\" cy=\"119\" r=\"14\" fill=\"#e2e8f0\" stroke=\"#64748b\" stroke-width=\"1.8\"/><text x=\"432.0\" y=\"124\" fill=\"#1e293b\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\">1</text><rect x=\"412\" y=\"167\" width=\"40\" height=\"30\" rx=\"5\" fill=\"#fee2e2\" stroke=\"#ef4444\" stroke-width=\"1.4\"/><text x=\"432.0\" y=\"187.0\" fill=\"#b91c1c\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">1</text><rect x=\"412\" y=\"203\" width=\"40\" height=\"30\" rx=\"5\" fill=\"#dcfce7\" stroke=\"#22c55e\" stroke-width=\"1.4\"/><text x=\"432.0\" y=\"223.0\" fill=\"#15803d\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">1</text><rect x=\"456\" y=\"26\" width=\"40\" height=\"30\" rx=\"5\" fill=\"#fee2e2\" stroke=\"#ef4444\" stroke-width=\"1.4\"/><text x=\"476.0\" y=\"46.0\" fill=\"#b91c1c\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">1</text><rect x=\"456\" y=\"62\" width=\"40\" height=\"30\" rx=\"5\" fill=\"#dcfce7\" stroke=\"#22c55e\" stroke-width=\"1.4\"/><text x=\"476.0\" y=\"82.0\" fill=\"#15803d\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">0</text><circle cx=\"476.0\" cy=\"119\" r=\"14\" fill=\"#e2e8f0\" stroke=\"#64748b\" stroke-width=\"1.8\"/><text x=\"476.0\" y=\"124\" fill=\"#1e293b\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\">1</text><rect x=\"456\" y=\"167\" width=\"40\" height=\"30\" rx=\"5\" fill=\"#fee2e2\" stroke=\"#ef4444\" stroke-width=\"1.4\"/><text x=\"476.0\" y=\"187.0\" fill=\"#b91c1c\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">1</text><rect x=\"456\" y=\"203\" width=\"40\" height=\"30\" rx=\"5\" fill=\"#dcfce7\" stroke=\"#22c55e\" stroke-width=\"1.4\"/><text x=\"476.0\" y=\"223.0\" fill=\"#15803d\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">0</text><rect x=\"500\" y=\"26\" width=\"40\" height=\"30\" rx=\"5\" fill=\"#fee2e2\" stroke=\"#ef4444\" stroke-width=\"1.4\"/><text x=\"520.0\" y=\"46.0\" fill=\"#b91c1c\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">0</text><rect x=\"500\" y=\"62\" width=\"40\" height=\"30\" rx=\"5\" fill=\"#dcfce7\" stroke=\"#22c55e\" stroke-width=\"1.4\"/><text x=\"520.0\" y=\"82.0\" fill=\"#15803d\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">1</text><circle cx=\"520.0\" cy=\"119\" r=\"14\" fill=\"#fef3c7\" stroke=\"#d97706\" stroke-width=\"1.8\"/><text x=\"520.0\" y=\"124\" fill=\"#92400e\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\">0</text><rect x=\"500\" y=\"167\" width=\"40\" height=\"30\" rx=\"5\" fill=\"#dcfce7\" stroke=\"#22c55e\" stroke-width=\"1.4\"/><text x=\"520.0\" y=\"187.0\" fill=\"#15803d\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">1</text><rect x=\"500\" y=\"203\" width=\"40\" height=\"30\" rx=\"5\" fill=\"#fee2e2\" stroke=\"#ef4444\" stroke-width=\"1.4\"/><text x=\"520.0\" y=\"223.0\" fill=\"#b91c1c\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">0</text><rect x=\"544\" y=\"26\" width=\"40\" height=\"30\" rx=\"5\" fill=\"#fee2e2\" stroke=\"#ef4444\" stroke-width=\"1.4\"/><text x=\"564.0\" y=\"46.0\" fill=\"#b91c1c\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">0</text><rect x=\"544\" y=\"62\" width=\"40\" height=\"30\" rx=\"5\" fill=\"#dcfce7\" stroke=\"#22c55e\" stroke-width=\"1.4\"/><text x=\"564.0\" y=\"82.0\" fill=\"#15803d\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">0</text><circle cx=\"564.0\" cy=\"119\" r=\"14\" fill=\"#fef3c7\" stroke=\"#d97706\" stroke-width=\"1.8\"/><text x=\"564.0\" y=\"124\" fill=\"#92400e\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\">0</text><rect x=\"544\" y=\"167\" width=\"40\" height=\"30\" rx=\"5\" fill=\"#dcfce7\" stroke=\"#22c55e\" stroke-width=\"1.4\"/><text x=\"564.0\" y=\"187.0\" fill=\"#15803d\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">0</text><rect x=\"544\" y=\"203\" width=\"40\" height=\"30\" rx=\"5\" fill=\"#fee2e2\" stroke=\"#ef4444\" stroke-width=\"1.4\"/><text x=\"564.0\" y=\"223.0\" fill=\"#b91c1c\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">0</text><rect x=\"588\" y=\"26\" width=\"40\" height=\"30\" rx=\"5\" fill=\"#fee2e2\" stroke=\"#ef4444\" stroke-width=\"1.4\"/><text x=\"608.0\" y=\"46.0\" fill=\"#b91c1c\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">1</text><rect x=\"588\" y=\"62\" width=\"40\" height=\"30\" rx=\"5\" fill=\"#dcfce7\" stroke=\"#22c55e\" stroke-width=\"1.4\"/><text x=\"608.0\" y=\"82.0\" fill=\"#15803d\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">1</text><circle cx=\"608.0\" cy=\"119\" r=\"14\" fill=\"#e2e8f0\" stroke=\"#64748b\" stroke-width=\"1.8\"/><text x=\"608.0\" y=\"124\" fill=\"#1e293b\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\">1</text><rect x=\"588\" y=\"167\" width=\"40\" height=\"30\" rx=\"5\" fill=\"#fee2e2\" stroke=\"#ef4444\" stroke-width=\"1.4\"/><text x=\"608.0\" y=\"187.0\" fill=\"#b91c1c\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">1</text><rect x=\"588\" y=\"203\" width=\"40\" height=\"30\" rx=\"5\" fill=\"#dcfce7\" stroke=\"#22c55e\" stroke-width=\"1.4\"/><text x=\"608.0\" y=\"223.0\" fill=\"#15803d\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">1</text><text x=\"366\" y=\"253\" fill=\"#d97706\" font-size=\"11.5\" font-weight=\"700\" text-anchor=\"middle\">Rule: If coin toss = 0 (amber), swap bits between P1 and P2; if 1, keep unchanged.</text></svg>"
        },
        {
          "type": "definition",
          "titleEn": "Uniform Crossover with Binary Crossover Mask (Slides 16–17)",
          "textEn": "• Each gene in an offspring is copied from one parent or the other according to a randomly generated binary crossover mask of the same length L as the chromosome.\n• Offspring 1 Rule: Where there is a 1 in the mask → copy gene from Parent 1; where there is a 0 → copy gene from Parent 2.\n• Offspring 2 Rule (Reverse): Where there is a 1 in the mask → copy gene from Parent 2; where there is a 0 → copy gene from Parent 1."
        },
        {
          "type": "example",
          "titleEn": "Slide 17 Worked Illustration — Uniform Crossover with Mask (L = 8)",
          "badgeAr": "مثال السلايد",
          "given": [
            "Parent 1 : 1 1 0 0 0 1 0 1",
            "Parent 2 : 0 1 1 0 0 1 1 1",
            "Mask     : 1 0 0 1 1 1 0 1"
          ],
          "steps": [
            {
              "titleEn": "Build Offspring 1 (1 → P1, 0 → P2)",
              "math": "Mask: 1   0   0   1   1   1   0   1\nSrc : P1  P2  P2  P1  P1  P1  P2  P1\nO1  : 1   1   1   0   0   1   1   1"
            },
            {
              "titleEn": "Build Offspring 2 (1 → P2, 0 → P1)",
              "math": "Mask: 1   0   0   1   1   1   0   1\nSrc : P2  P1  P1  P2  P2  P2  P1  P2\nO2  : 0   1   0   0   0   1   0   1"
            }
          ],
          "finalAnswer": "Offspring 1 = 11100111   |   Offspring 2 = 01000101"
        },
        {
          "type": "diagram",
          "titleEn": "Uniform Crossover with Binary Crossover Mask Illustration (Slide 17)",
          "svg": "<svg viewBox=\"0 0 650 248\" width=\"650\" height=\"248\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, sans-serif\"><text x=\"286\" y=\"16\" fill=\"currentColor\" font-size=\"12\" font-weight=\"700\" text-anchor=\"middle\">Before Crossover (L = 8 bits)</text><text x=\"94\" y=\"47\" fill=\"currentColor\" font-size=\"12\" font-weight=\"700\" text-anchor=\"end\">Parent 1:</text><text x=\"94\" y=\"83\" fill=\"currentColor\" font-size=\"12\" font-weight=\"700\" text-anchor=\"end\">Parent 2:</text><text x=\"94\" y=\"123\" fill=\"currentColor\" font-size=\"12\" font-weight=\"700\" text-anchor=\"end\">Mask:</text><text x=\"286\" y=\"157\" fill=\"currentColor\" font-size=\"12\" font-weight=\"700\" text-anchor=\"middle\">After Crossover</text><text x=\"94\" y=\"187\" fill=\"currentColor\" font-size=\"12\" font-weight=\"700\" text-anchor=\"end\">Offspring 1:</text><text x=\"94\" y=\"223\" fill=\"currentColor\" font-size=\"12\" font-weight=\"700\" text-anchor=\"end\">Offspring 2:</text><rect x=\"104\" y=\"26\" width=\"42\" height=\"30\" rx=\"5\" fill=\"#fee2e2\" stroke=\"#ef4444\" stroke-width=\"1.4\"/><text x=\"125.0\" y=\"46.0\" fill=\"#b91c1c\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">1</text><rect x=\"104\" y=\"62\" width=\"42\" height=\"30\" rx=\"5\" fill=\"#dcfce7\" stroke=\"#22c55e\" stroke-width=\"1.4\"/><text x=\"125.0\" y=\"82.0\" fill=\"#15803d\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">0</text><rect x=\"104\" y=\"102\" width=\"42\" height=\"30\" rx=\"5\" fill=\"#ffedd5\" stroke=\"#f97316\" stroke-width=\"1.4\"/><text x=\"125.0\" y=\"122.0\" fill=\"#9a3412\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">1</text><rect x=\"104\" y=\"166\" width=\"42\" height=\"30\" rx=\"5\" fill=\"#fee2e2\" stroke=\"#ef4444\" stroke-width=\"1.4\"/><text x=\"125.0\" y=\"186.0\" fill=\"#b91c1c\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">1</text><rect x=\"104\" y=\"202\" width=\"42\" height=\"30\" rx=\"5\" fill=\"#dcfce7\" stroke=\"#22c55e\" stroke-width=\"1.4\"/><text x=\"125.0\" y=\"222.0\" fill=\"#15803d\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">0</text><rect x=\"150\" y=\"26\" width=\"42\" height=\"30\" rx=\"5\" fill=\"#fee2e2\" stroke=\"#ef4444\" stroke-width=\"1.4\"/><text x=\"171.0\" y=\"46.0\" fill=\"#b91c1c\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">1</text><rect x=\"150\" y=\"62\" width=\"42\" height=\"30\" rx=\"5\" fill=\"#dcfce7\" stroke=\"#22c55e\" stroke-width=\"1.4\"/><text x=\"171.0\" y=\"82.0\" fill=\"#15803d\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">1</text><rect x=\"150\" y=\"102\" width=\"42\" height=\"30\" rx=\"5\" fill=\"#ffedd5\" stroke=\"#f97316\" stroke-width=\"1.4\"/><text x=\"171.0\" y=\"122.0\" fill=\"#9a3412\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">0</text><rect x=\"150\" y=\"166\" width=\"42\" height=\"30\" rx=\"5\" fill=\"#dcfce7\" stroke=\"#22c55e\" stroke-width=\"1.4\"/><text x=\"171.0\" y=\"186.0\" fill=\"#15803d\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">1</text><rect x=\"150\" y=\"202\" width=\"42\" height=\"30\" rx=\"5\" fill=\"#fee2e2\" stroke=\"#ef4444\" stroke-width=\"1.4\"/><text x=\"171.0\" y=\"222.0\" fill=\"#b91c1c\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">1</text><rect x=\"196\" y=\"26\" width=\"42\" height=\"30\" rx=\"5\" fill=\"#fee2e2\" stroke=\"#ef4444\" stroke-width=\"1.4\"/><text x=\"217.0\" y=\"46.0\" fill=\"#b91c1c\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">0</text><rect x=\"196\" y=\"62\" width=\"42\" height=\"30\" rx=\"5\" fill=\"#dcfce7\" stroke=\"#22c55e\" stroke-width=\"1.4\"/><text x=\"217.0\" y=\"82.0\" fill=\"#15803d\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">1</text><rect x=\"196\" y=\"102\" width=\"42\" height=\"30\" rx=\"5\" fill=\"#ffedd5\" stroke=\"#f97316\" stroke-width=\"1.4\"/><text x=\"217.0\" y=\"122.0\" fill=\"#9a3412\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">0</text><rect x=\"196\" y=\"166\" width=\"42\" height=\"30\" rx=\"5\" fill=\"#dcfce7\" stroke=\"#22c55e\" stroke-width=\"1.4\"/><text x=\"217.0\" y=\"186.0\" fill=\"#15803d\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">1</text><rect x=\"196\" y=\"202\" width=\"42\" height=\"30\" rx=\"5\" fill=\"#fee2e2\" stroke=\"#ef4444\" stroke-width=\"1.4\"/><text x=\"217.0\" y=\"222.0\" fill=\"#b91c1c\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">0</text><rect x=\"242\" y=\"26\" width=\"42\" height=\"30\" rx=\"5\" fill=\"#fee2e2\" stroke=\"#ef4444\" stroke-width=\"1.4\"/><text x=\"263.0\" y=\"46.0\" fill=\"#b91c1c\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">0</text><rect x=\"242\" y=\"62\" width=\"42\" height=\"30\" rx=\"5\" fill=\"#dcfce7\" stroke=\"#22c55e\" stroke-width=\"1.4\"/><text x=\"263.0\" y=\"82.0\" fill=\"#15803d\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">0</text><rect x=\"242\" y=\"102\" width=\"42\" height=\"30\" rx=\"5\" fill=\"#ffedd5\" stroke=\"#f97316\" stroke-width=\"1.4\"/><text x=\"263.0\" y=\"122.0\" fill=\"#9a3412\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">1</text><rect x=\"242\" y=\"166\" width=\"42\" height=\"30\" rx=\"5\" fill=\"#fee2e2\" stroke=\"#ef4444\" stroke-width=\"1.4\"/><text x=\"263.0\" y=\"186.0\" fill=\"#b91c1c\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">0</text><rect x=\"242\" y=\"202\" width=\"42\" height=\"30\" rx=\"5\" fill=\"#dcfce7\" stroke=\"#22c55e\" stroke-width=\"1.4\"/><text x=\"263.0\" y=\"222.0\" fill=\"#15803d\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">0</text><rect x=\"288\" y=\"26\" width=\"42\" height=\"30\" rx=\"5\" fill=\"#fee2e2\" stroke=\"#ef4444\" stroke-width=\"1.4\"/><text x=\"309.0\" y=\"46.0\" fill=\"#b91c1c\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">0</text><rect x=\"288\" y=\"62\" width=\"42\" height=\"30\" rx=\"5\" fill=\"#dcfce7\" stroke=\"#22c55e\" stroke-width=\"1.4\"/><text x=\"309.0\" y=\"82.0\" fill=\"#15803d\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">0</text><rect x=\"288\" y=\"102\" width=\"42\" height=\"30\" rx=\"5\" fill=\"#ffedd5\" stroke=\"#f97316\" stroke-width=\"1.4\"/><text x=\"309.0\" y=\"122.0\" fill=\"#9a3412\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">1</text><rect x=\"288\" y=\"166\" width=\"42\" height=\"30\" rx=\"5\" fill=\"#fee2e2\" stroke=\"#ef4444\" stroke-width=\"1.4\"/><text x=\"309.0\" y=\"186.0\" fill=\"#b91c1c\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">0</text><rect x=\"288\" y=\"202\" width=\"42\" height=\"30\" rx=\"5\" fill=\"#dcfce7\" stroke=\"#22c55e\" stroke-width=\"1.4\"/><text x=\"309.0\" y=\"222.0\" fill=\"#15803d\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">0</text><rect x=\"334\" y=\"26\" width=\"42\" height=\"30\" rx=\"5\" fill=\"#fee2e2\" stroke=\"#ef4444\" stroke-width=\"1.4\"/><text x=\"355.0\" y=\"46.0\" fill=\"#b91c1c\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">1</text><rect x=\"334\" y=\"62\" width=\"42\" height=\"30\" rx=\"5\" fill=\"#dcfce7\" stroke=\"#22c55e\" stroke-width=\"1.4\"/><text x=\"355.0\" y=\"82.0\" fill=\"#15803d\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">1</text><rect x=\"334\" y=\"102\" width=\"42\" height=\"30\" rx=\"5\" fill=\"#ffedd5\" stroke=\"#f97316\" stroke-width=\"1.4\"/><text x=\"355.0\" y=\"122.0\" fill=\"#9a3412\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">1</text><rect x=\"334\" y=\"166\" width=\"42\" height=\"30\" rx=\"5\" fill=\"#fee2e2\" stroke=\"#ef4444\" stroke-width=\"1.4\"/><text x=\"355.0\" y=\"186.0\" fill=\"#b91c1c\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">1</text><rect x=\"334\" y=\"202\" width=\"42\" height=\"30\" rx=\"5\" fill=\"#dcfce7\" stroke=\"#22c55e\" stroke-width=\"1.4\"/><text x=\"355.0\" y=\"222.0\" fill=\"#15803d\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">1</text><rect x=\"380\" y=\"26\" width=\"42\" height=\"30\" rx=\"5\" fill=\"#fee2e2\" stroke=\"#ef4444\" stroke-width=\"1.4\"/><text x=\"401.0\" y=\"46.0\" fill=\"#b91c1c\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">0</text><rect x=\"380\" y=\"62\" width=\"42\" height=\"30\" rx=\"5\" fill=\"#dcfce7\" stroke=\"#22c55e\" stroke-width=\"1.4\"/><text x=\"401.0\" y=\"82.0\" fill=\"#15803d\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">1</text><rect x=\"380\" y=\"102\" width=\"42\" height=\"30\" rx=\"5\" fill=\"#ffedd5\" stroke=\"#f97316\" stroke-width=\"1.4\"/><text x=\"401.0\" y=\"122.0\" fill=\"#9a3412\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">0</text><rect x=\"380\" y=\"166\" width=\"42\" height=\"30\" rx=\"5\" fill=\"#dcfce7\" stroke=\"#22c55e\" stroke-width=\"1.4\"/><text x=\"401.0\" y=\"186.0\" fill=\"#15803d\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">1</text><rect x=\"380\" y=\"202\" width=\"42\" height=\"30\" rx=\"5\" fill=\"#fee2e2\" stroke=\"#ef4444\" stroke-width=\"1.4\"/><text x=\"401.0\" y=\"222.0\" fill=\"#b91c1c\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">0</text><rect x=\"426\" y=\"26\" width=\"42\" height=\"30\" rx=\"5\" fill=\"#fee2e2\" stroke=\"#ef4444\" stroke-width=\"1.4\"/><text x=\"447.0\" y=\"46.0\" fill=\"#b91c1c\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">1</text><rect x=\"426\" y=\"62\" width=\"42\" height=\"30\" rx=\"5\" fill=\"#dcfce7\" stroke=\"#22c55e\" stroke-width=\"1.4\"/><text x=\"447.0\" y=\"82.0\" fill=\"#15803d\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">1</text><rect x=\"426\" y=\"102\" width=\"42\" height=\"30\" rx=\"5\" fill=\"#ffedd5\" stroke=\"#f97316\" stroke-width=\"1.4\"/><text x=\"447.0\" y=\"122.0\" fill=\"#9a3412\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">1</text><rect x=\"426\" y=\"166\" width=\"42\" height=\"30\" rx=\"5\" fill=\"#fee2e2\" stroke=\"#ef4444\" stroke-width=\"1.4\"/><text x=\"447.0\" y=\"186.0\" fill=\"#b91c1c\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">1</text><rect x=\"426\" y=\"202\" width=\"42\" height=\"30\" rx=\"5\" fill=\"#dcfce7\" stroke=\"#22c55e\" stroke-width=\"1.4\"/><text x=\"447.0\" y=\"222.0\" fill=\"#15803d\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">1</text><text x=\"484\" y=\"179\" fill=\"currentColor\" font-size=\"11\" font-weight=\"700\">Mask = 1 → copy P1</text><text x=\"484\" y=\"193\" fill=\"currentColor\" font-size=\"11\">Mask = 0 → copy P2</text><text x=\"484\" y=\"215\" fill=\"currentColor\" font-size=\"11\" font-weight=\"700\">Mask = 1 → copy P2</text><text x=\"484\" y=\"229\" fill=\"currentColor\" font-size=\"11\">Mask = 0 → copy P1</text></svg>"
        }
      ],
      "detailExplainAr": {
        "summary": "التزاوج المنتظم (`Uniform Crossover / UX`) هو النسخة الأكثر عمومية من التزاوج متعدد النقاط؛ بدل ما نحدد نقاط قطع ثابتة، بنقرر بشكل مستقل عند **كل بت** هل هيحصل تبديل ولا لأ — إما برمي عملة احتمالية (`p_s`) لكل خانة أو باستخدام قناع ثنائي عشوائي (`Crossover Mask`) بنفس طول الكروموسوم `L`.",
        "points": [
          "الطريقة الأولى (`UX` برمي العملة — `Slides 14–15`): عند كل موضع بت بنرمي عملة باحتمال تبديل `p_s`. وقاعدة `Slide 15` الصريحة هي: **لو نتيجة الرمية `0` نبدّل البتين بين `P1` و `P2`**، ولو `1` يفضلوا زي ما هما بدون تبديل!",
          "تطبيق مثال الـ `12` بت في `Slide 15`: الأب الأول `110001011001`، والأب التاني `011001110101`، ونتائج رمي العملة `100111011001`. الخانات اللي فيها `0` في العملة هي المواضع `2, 3, 7, 10, 11` (نعد من اليسار بدءاً من `1`). بتبديل البتات في المواضع دي فقط، ينتج `O1 = 111001111101` و `O2 = 010001010001`.",
          "الطريقة الثانية (`UX` باستخدام قناع التزاوج `Crossover Mask` — `Slides 16–17`): بنولّد سلسلة ثنائية عشوائية اسمها `Mask` بنفس طول الكروموسوم `L`. للابن الأول `O1`: لما يكون في القناع `1` ننسخ من `Parent 1` ولما يكون `0` ننسخ من `Parent 2`. وللابن التاني `O2` بنعكس القاعدة بالظبط: `1` ننسخ من `Parent 2` و `0` ننسخ من `Parent 1`.",
          "تطبيق مثال الـ `8` بت في `Slide 17`: `P1 = 11000101` و `P2 = 01100111` و `Mask = 10011101`. عند الخانات `1, 4, 5, 6, 8` (قناع = `1`) `O1` ياخد من `P1` و `O2` ياخد من `P2`؛ وعند الخانات `2, 3, 7` (قناع = `0`) `O1` ياخد من `P2` و `O2` ياخد من `P1` — فينتج `O1 = 11100111` و `O2 = 01000101`.",
          "لاحظ الذكاء الرياضي بين الطريقتين: في `Slide 15` لما كانت العملة `1` سيبنا البتات في مكانها (`O1` خد من `P1`)، ولما كانت `0` بدلناهم (`O1` خد من `P2`) — وده مكافئ رياضياً 100% لقاعدة القناع (`1 → P1`, `0 → P2`)! عشان كده أول `8` بتات في مثال `Slide 15` طلعت نفس ناتج مثال `Slide 17` بالظبط!"
        ],
        "examTip": "انتبه لقاعدة كل طريقة بدقة في الامتحان: في مثال رمي العملة (`Slide 15`) الـ `0` هو اللي بيعمل `Swap` والـ `1` بيبقي البت بدون تغيير؛ وفي مثال القناع (`Slide 17`) الـ `1` بيختار `P1` للابن الأول `O1` وبيختار `P2` للابن التاني `O2`."
      }
    },
    {
      "id": "ail6-order-why",
      "titleEn": "Order-Coded GAs: Why Binary & Real-Coded Crossovers Fail",
      "isSupplement": false,
      "slideRef": "Slides 42–44 · PDF pp. 163–165",
      "blocks": [
        {
          "type": "list",
          "titleEn": "Why Standard Crossover Operators Cannot Be Applied to Order-Coded GAs (Slide 43):",
          "ordered": false,
          "items": [
            {
              "leadEn": "Binary crossover techniques are NOT applicable:",
              "textEn": "In order-coded (permutation) chromosomes such as TSP tours, every gene must appear exactly once. Direct bit/segment swapping creates duplicate genes and omits required genes, producing invalid chromosomes."
            },
            {
              "leadEn": "Real-coded crossover techniques are ALSO NOT applicable:",
              "textEn": "Since the sequence (ordering) of discrete gene values is what matters, real-coded crossover techniques — which produce a new real number from two given real numbers — cannot be applied to order-coded GAs."
            }
          ]
        },
        {
          "type": "example",
          "titleEn": "Slide 43 Counterexample — Single-Point Binary Crossover on TSP Chromosomes",
          "badgeAr": "مثال السلايد",
          "given": [
            "Reference Problem: Traveling Salesperson Problem (TSP) with 8 cities {A, B, C, D, E, F, G, H}",
            "Parent 1: A B C D E | F G H",
            "Parent 2: H G F E D | C B A",
            "K-point cut after 5th city"
          ],
          "steps": [
            {
              "titleEn": "Apply naive single-point binary swap beyond K = 5",
              "math": "Offspring 1 = A B C D E C B A   (Duplicates: A, B, C | Missing: F, G, H)\nOffspring 2 = H G F E D F G H   (Duplicates: F, G, H | Missing: A, B, C)"
            }
          ],
          "finalAnswer": "Result: Both offspring are INVALID TSP chromosomes!"
        },
        {
          "type": "diagram",
          "titleEn": "Failure of Single-Point Binary Crossover on TSP Order Chromosomes (Slide 43)",
          "svg": "<svg viewBox=\"0 0 650 242\" width=\"650\" height=\"242\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, sans-serif\"><text x=\"294\" y=\"16\" fill=\"currentColor\" font-size=\"12\" font-weight=\"700\" text-anchor=\"middle\">TSP Order-Coded Parents (Valid Permutations)</text><text x=\"94\" y=\"47\" fill=\"currentColor\" font-size=\"12\" font-weight=\"700\" text-anchor=\"end\">Parent 1:</text><text x=\"94\" y=\"83\" fill=\"currentColor\" font-size=\"12\" font-weight=\"700\" text-anchor=\"end\">Parent 2:</text><rect x=\"104\" y=\"26\" width=\"44\" height=\"30\" rx=\"5\" fill=\"#dbeafe\" stroke=\"#3b82f6\" stroke-width=\"1.4\"/><text x=\"126.0\" y=\"46.0\" fill=\"#1d4ed8\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">A</text><rect x=\"104\" y=\"62\" width=\"44\" height=\"30\" rx=\"5\" fill=\"#ffedd5\" stroke=\"#f97316\" stroke-width=\"1.4\"/><text x=\"126.0\" y=\"82.0\" fill=\"#c2410c\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">H</text><rect x=\"152\" y=\"26\" width=\"44\" height=\"30\" rx=\"5\" fill=\"#dbeafe\" stroke=\"#3b82f6\" stroke-width=\"1.4\"/><text x=\"174.0\" y=\"46.0\" fill=\"#1d4ed8\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">B</text><rect x=\"152\" y=\"62\" width=\"44\" height=\"30\" rx=\"5\" fill=\"#ffedd5\" stroke=\"#f97316\" stroke-width=\"1.4\"/><text x=\"174.0\" y=\"82.0\" fill=\"#c2410c\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">G</text><rect x=\"200\" y=\"26\" width=\"44\" height=\"30\" rx=\"5\" fill=\"#dbeafe\" stroke=\"#3b82f6\" stroke-width=\"1.4\"/><text x=\"222.0\" y=\"46.0\" fill=\"#1d4ed8\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">C</text><rect x=\"200\" y=\"62\" width=\"44\" height=\"30\" rx=\"5\" fill=\"#ffedd5\" stroke=\"#f97316\" stroke-width=\"1.4\"/><text x=\"222.0\" y=\"82.0\" fill=\"#c2410c\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">F</text><rect x=\"248\" y=\"26\" width=\"44\" height=\"30\" rx=\"5\" fill=\"#dbeafe\" stroke=\"#3b82f6\" stroke-width=\"1.4\"/><text x=\"270.0\" y=\"46.0\" fill=\"#1d4ed8\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">D</text><rect x=\"248\" y=\"62\" width=\"44\" height=\"30\" rx=\"5\" fill=\"#ffedd5\" stroke=\"#f97316\" stroke-width=\"1.4\"/><text x=\"270.0\" y=\"82.0\" fill=\"#c2410c\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">E</text><rect x=\"296\" y=\"26\" width=\"44\" height=\"30\" rx=\"5\" fill=\"#dbeafe\" stroke=\"#3b82f6\" stroke-width=\"1.4\"/><text x=\"318.0\" y=\"46.0\" fill=\"#1d4ed8\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">E</text><rect x=\"296\" y=\"62\" width=\"44\" height=\"30\" rx=\"5\" fill=\"#ffedd5\" stroke=\"#f97316\" stroke-width=\"1.4\"/><text x=\"318.0\" y=\"82.0\" fill=\"#c2410c\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">D</text><rect x=\"344\" y=\"26\" width=\"44\" height=\"30\" rx=\"5\" fill=\"#dbeafe\" stroke=\"#3b82f6\" stroke-width=\"1.4\"/><text x=\"366.0\" y=\"46.0\" fill=\"#1d4ed8\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">F</text><rect x=\"344\" y=\"62\" width=\"44\" height=\"30\" rx=\"5\" fill=\"#ffedd5\" stroke=\"#f97316\" stroke-width=\"1.4\"/><text x=\"366.0\" y=\"82.0\" fill=\"#c2410c\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">C</text><rect x=\"392\" y=\"26\" width=\"44\" height=\"30\" rx=\"5\" fill=\"#dbeafe\" stroke=\"#3b82f6\" stroke-width=\"1.4\"/><text x=\"414.0\" y=\"46.0\" fill=\"#1d4ed8\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">G</text><rect x=\"392\" y=\"62\" width=\"44\" height=\"30\" rx=\"5\" fill=\"#ffedd5\" stroke=\"#f97316\" stroke-width=\"1.4\"/><text x=\"414.0\" y=\"82.0\" fill=\"#c2410c\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">B</text><rect x=\"440\" y=\"26\" width=\"44\" height=\"30\" rx=\"5\" fill=\"#dbeafe\" stroke=\"#3b82f6\" stroke-width=\"1.4\"/><text x=\"462.0\" y=\"46.0\" fill=\"#1d4ed8\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">H</text><rect x=\"440\" y=\"62\" width=\"44\" height=\"30\" rx=\"5\" fill=\"#ffedd5\" stroke=\"#f97316\" stroke-width=\"1.4\"/><text x=\"462.0\" y=\"82.0\" fill=\"#c2410c\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">A</text><line x1=\"342.0\" y1=\"20\" x2=\"342.0\" y2=\"102\" stroke=\"#dc2626\" stroke-width=\"2.6\" stroke-dasharray=\"5,3\"/><text x=\"342.0\" y=\"117\" fill=\"#dc2626\" font-size=\"11.5\" font-weight=\"700\" text-anchor=\"middle\">K-point (after 5th city)</text><text x=\"294\" y=\"143\" fill=\"#dc2626\" font-size=\"12\" font-weight=\"700\" text-anchor=\"middle\">After Single-Point Binary Crossover → INVALID Chromosomes!</text><text x=\"94\" y=\"174\" fill=\"currentColor\" font-size=\"12\" font-weight=\"700\" text-anchor=\"end\">Offspring 1:</text><text x=\"94\" y=\"210\" fill=\"currentColor\" font-size=\"12\" font-weight=\"700\" text-anchor=\"end\">Offspring 2:</text><rect x=\"104\" y=\"153\" width=\"44\" height=\"30\" rx=\"5\" fill=\"#fecaca\" stroke=\"#dc2626\" stroke-width=\"2.0\"/><text x=\"126.0\" y=\"173.0\" fill=\"#991b1b\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">A</text><rect x=\"104\" y=\"189\" width=\"44\" height=\"30\" rx=\"5\" fill=\"#fecaca\" stroke=\"#dc2626\" stroke-width=\"2.0\"/><text x=\"126.0\" y=\"209.0\" fill=\"#991b1b\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">H</text><rect x=\"152\" y=\"153\" width=\"44\" height=\"30\" rx=\"5\" fill=\"#fecaca\" stroke=\"#dc2626\" stroke-width=\"2.0\"/><text x=\"174.0\" y=\"173.0\" fill=\"#991b1b\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">B</text><rect x=\"152\" y=\"189\" width=\"44\" height=\"30\" rx=\"5\" fill=\"#fecaca\" stroke=\"#dc2626\" stroke-width=\"2.0\"/><text x=\"174.0\" y=\"209.0\" fill=\"#991b1b\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">G</text><rect x=\"200\" y=\"153\" width=\"44\" height=\"30\" rx=\"5\" fill=\"#fecaca\" stroke=\"#dc2626\" stroke-width=\"2.0\"/><text x=\"222.0\" y=\"173.0\" fill=\"#991b1b\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">C</text><rect x=\"200\" y=\"189\" width=\"44\" height=\"30\" rx=\"5\" fill=\"#fecaca\" stroke=\"#dc2626\" stroke-width=\"2.0\"/><text x=\"222.0\" y=\"209.0\" fill=\"#991b1b\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">F</text><rect x=\"248\" y=\"153\" width=\"44\" height=\"30\" rx=\"5\" fill=\"#dbeafe\" stroke=\"#3b82f6\" stroke-width=\"1.4\"/><text x=\"270.0\" y=\"173.0\" fill=\"#1d4ed8\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">D</text><rect x=\"248\" y=\"189\" width=\"44\" height=\"30\" rx=\"5\" fill=\"#ffedd5\" stroke=\"#f97316\" stroke-width=\"1.4\"/><text x=\"270.0\" y=\"209.0\" fill=\"#c2410c\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">E</text><rect x=\"296\" y=\"153\" width=\"44\" height=\"30\" rx=\"5\" fill=\"#dbeafe\" stroke=\"#3b82f6\" stroke-width=\"1.4\"/><text x=\"318.0\" y=\"173.0\" fill=\"#1d4ed8\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">E</text><rect x=\"296\" y=\"189\" width=\"44\" height=\"30\" rx=\"5\" fill=\"#ffedd5\" stroke=\"#f97316\" stroke-width=\"1.4\"/><text x=\"318.0\" y=\"209.0\" fill=\"#c2410c\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">D</text><rect x=\"344\" y=\"153\" width=\"44\" height=\"30\" rx=\"5\" fill=\"#fecaca\" stroke=\"#dc2626\" stroke-width=\"2.0\"/><text x=\"366.0\" y=\"173.0\" fill=\"#991b1b\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">C</text><rect x=\"344\" y=\"189\" width=\"44\" height=\"30\" rx=\"5\" fill=\"#fecaca\" stroke=\"#dc2626\" stroke-width=\"2.0\"/><text x=\"366.0\" y=\"209.0\" fill=\"#991b1b\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">F</text><rect x=\"392\" y=\"153\" width=\"44\" height=\"30\" rx=\"5\" fill=\"#fecaca\" stroke=\"#dc2626\" stroke-width=\"2.0\"/><text x=\"414.0\" y=\"173.0\" fill=\"#991b1b\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">B</text><rect x=\"392\" y=\"189\" width=\"44\" height=\"30\" rx=\"5\" fill=\"#fecaca\" stroke=\"#dc2626\" stroke-width=\"2.0\"/><text x=\"414.0\" y=\"209.0\" fill=\"#991b1b\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">G</text><rect x=\"440\" y=\"153\" width=\"44\" height=\"30\" rx=\"5\" fill=\"#fecaca\" stroke=\"#dc2626\" stroke-width=\"2.0\"/><text x=\"462.0\" y=\"173.0\" fill=\"#991b1b\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">A</text><rect x=\"440\" y=\"189\" width=\"44\" height=\"30\" rx=\"5\" fill=\"#fecaca\" stroke=\"#dc2626\" stroke-width=\"2.0\"/><text x=\"462.0\" y=\"209.0\" fill=\"#991b1b\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">H</text><text x=\"498\" y=\"167\" fill=\"#dc2626\" font-size=\"11\" font-weight=\"700\">✗ Dup: A, B, C</text><text x=\"498\" y=\"181\" fill=\"#dc2626\" font-size=\"10.5\">Missing: F, G, H</text><text x=\"498\" y=\"203\" fill=\"#dc2626\" font-size=\"11\" font-weight=\"700\">✗ Dup: F, G, H</text><text x=\"498\" y=\"217\" fill=\"#dc2626\" font-size=\"10.5\">Missing: A, B, C</text></svg>"
        },
        {
          "type": "list",
          "titleEn": "Important Crossover Techniques Designed for Order-Coded GAs (Slide 44):",
          "ordered": true,
          "items": [
            {
              "leadEn": "Single-point order crossover",
              "textEn": ""
            },
            {
              "leadEn": "Two-point order crossover",
              "textEn": ""
            }
          ]
        }
      ],
      "detailExplainAr": {
        "summary": "في مسائل الترتيب (`Order-Coded GAs`) زي مسألة البائع المتجول (`TSP`)، الكروموسوم لازم يكون تبديلة صحيحة (`Valid Permutation`) يعني كل مدينة تظهر مرة واحدة فقط بدون تكرار وبدون نقصان — ولذلك لا ينفع نطبق عليها لا التزاوج الثنائي (`Binary Crossover`) ولا التزاوج الحقيقي (`Real-Coded Crossover`).",
        "points": [
          "ليه التزاوج الثنائي (`Binary Crossover`) بيفشل في `Order-Coded GAs`؟ شوف مثال `Slide 43` على `TSP`: لو عندنا الأب الأول `ABCDEFGH` والأب التاني `HGFEDCBA` وعملنا قطع أحادي بعد المدينة الخامسة (`E / D`) وبدّلنا الذيلين، بيطلع `O1 = ABCDECBA` (المدن `A, B, C` اتكررت والمدن `F, G, H` اختفت!) و `O2 = HGFEDFGH` (المدن `F, G, H` اتكررت والمدن `A, B, C` اختفت!). ده معناه إن البائع هيزور مدن مرتين ويتجاهل مدن تانية خالص — إذن الحلول غير صالحة (`Invalid Chromosomes`).",
          "ليه التزاوج الحقيقي (`Real-Coded Crossover`) كمان ما ينفعش (`Slide 43`)؟ لأن تقنيات `Real-coded crossover` مصممة لإنتاج رقم حقيقي جديد من رقمين حقيقيين (مثلاً متوسطات أو تركيبات خطية)، بينما في `Order-coded GAs` المهم هو **تسلسل وترتيب** (`Sequence`) الرموز المنفصلة مش قيم عددية متصلة.",
          "عشان نحل المشكلة دي بنستخدم تقنيات مخصصة تحافظ على صحة التبديلة، وأهم اتنين في `Slide 44` هما: التزاوج الترتيبي أحادي النقطة (`Single-point order crossover`) والتزاوج الترتيبي ثنائي النقطة (`Two-point order crossover`)."
        ],
        "examTip": "لو جالك سؤال نظري «ليه التزاوج الثنائي أو الحقيقي ما ينفعش في `Order-coded GAs`؟» احفظ السببين بوضوح: الثنائي بيطلع كروموسومات غير صالحة فيها تكرار ونقصان، والحقيقي بيولد أرقام حقيقية بينما هنا المهم هو ترتيب التسلسل (`Sequence of gene values`)."
      }
    },
    {
      "id": "ail6-order-single",
      "titleEn": "Order-Coded GA: Single-Point Order Crossover",
      "isSupplement": false,
      "slideRef": "Slides 45–46 · PDF pp. 166–167",
      "blocks": [
        {
          "type": "list",
          "titleEn": "Single-Point Order Crossover — 4 Steps (Slide 45):",
          "ordered": true,
          "items": [
            {
              "textEn": "Given two parents P₁ and P₂ of length L, randomly generate a crossover point K such that 1 < K < L."
            },
            {
              "textEn": "Copy the left schema of P₁ into C₁ (initially empty) and the left schema of P₂ into C₂ (also initially empty)."
            },
            {
              "textEn": "For the schema in the right side of C₁, copy the gene values from P₂ in the same order as they appear, excluding any genes already present in the left schema of C₁."
            },
            {
              "textEn": "Repeat the same procedure to complete C₂ from P₁."
            }
          ]
        },
        {
          "type": "example",
          "titleEn": "Slide 46 Worked Illustration — Single-Point Order Crossover (L = 10, K = 4)",
          "badgeAr": "مثال السلايد",
          "given": [
            "P1 = A  C  D  E | B  F  G  H  J  I",
            "P2 = E  D  C  J | I  H  B  A  F  G",
            "Crossover point K = 4 (after 4th gene)"
          ],
          "steps": [
            {
              "titleEn": "Step 1 — Copy Left Schemas into C1 and C2",
              "math": "C1 left (from P1): A  C  D  E  | _ _ _ _ _ _\nC2 left (from P2): E  D  C  J  | _ _ _ _ _ _"
            },
            {
              "titleEn": "Step 2 — Complete C1 right side by scanning P2 (skip {A, C, D, E})",
              "math": "Scan P2: [E] [D] [C]  J  I  H  B  [A]  F  G  →  J  I  H  B  F  G\nC1 = A  C  D  E  J  I  H  B  F  G"
            },
            {
              "titleEn": "Step 3 — Complete C2 right side by scanning P1 (skip {E, D, C, J})",
              "math": "Scan P1:  A  [C] [D] [E]  B  F  G  H  [J]  I  →  A  B  F  G  H  I\nC2 = E  D  C  J  A  B  F  G  H  I"
            }
          ],
          "finalAnswer": "C1 = A C D E J I H B F G   |   C2 = E D C J A B F G H I"
        },
        {
          "type": "diagram",
          "titleEn": "Single-Point Order Crossover Illustration (Slide 46)",
          "svg": "<svg viewBox=\"0 0 640 228\" width=\"640\" height=\"228\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, sans-serif\"><text x=\"350\" y=\"16\" fill=\"currentColor\" font-size=\"12\" font-weight=\"700\" text-anchor=\"middle\">Single-Point Order Crossover (L = 10, K = 4)</text><text x=\"90\" y=\"47\" fill=\"currentColor\" font-size=\"12.5\" font-weight=\"700\" text-anchor=\"end\">P1:</text><text x=\"90\" y=\"85\" fill=\"currentColor\" font-size=\"12.5\" font-weight=\"700\" text-anchor=\"end\">P2:</text><text x=\"90\" y=\"147\" fill=\"currentColor\" font-size=\"12.5\" font-weight=\"700\" text-anchor=\"end\">C1:</text><text x=\"90\" y=\"185\" fill=\"currentColor\" font-size=\"12.5\" font-weight=\"700\" text-anchor=\"end\">C2:</text><rect x=\"102\" y=\"26\" width=\"46\" height=\"30\" rx=\"5\" fill=\"#dbeafe\" stroke=\"#3b82f6\" stroke-width=\"1.4\"/><text x=\"125.0\" y=\"46.0\" fill=\"#1d4ed8\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">A</text><rect x=\"102\" y=\"64\" width=\"46\" height=\"30\" rx=\"5\" fill=\"#ffedd5\" stroke=\"#f97316\" stroke-width=\"1.4\"/><text x=\"125.0\" y=\"84.0\" fill=\"#c2410c\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">E</text><rect x=\"102\" y=\"126\" width=\"46\" height=\"30\" rx=\"5\" fill=\"#dbeafe\" stroke=\"#3b82f6\" stroke-width=\"1.4\"/><text x=\"125.0\" y=\"146.0\" fill=\"#1d4ed8\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">A</text><rect x=\"102\" y=\"164\" width=\"46\" height=\"30\" rx=\"5\" fill=\"#ffedd5\" stroke=\"#f97316\" stroke-width=\"1.4\"/><text x=\"125.0\" y=\"184.0\" fill=\"#c2410c\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">E</text><rect x=\"152\" y=\"26\" width=\"46\" height=\"30\" rx=\"5\" fill=\"#dbeafe\" stroke=\"#3b82f6\" stroke-width=\"1.4\"/><text x=\"175.0\" y=\"46.0\" fill=\"#1d4ed8\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">C</text><rect x=\"152\" y=\"64\" width=\"46\" height=\"30\" rx=\"5\" fill=\"#ffedd5\" stroke=\"#f97316\" stroke-width=\"1.4\"/><text x=\"175.0\" y=\"84.0\" fill=\"#c2410c\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">D</text><rect x=\"152\" y=\"126\" width=\"46\" height=\"30\" rx=\"5\" fill=\"#dbeafe\" stroke=\"#3b82f6\" stroke-width=\"1.4\"/><text x=\"175.0\" y=\"146.0\" fill=\"#1d4ed8\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">C</text><rect x=\"152\" y=\"164\" width=\"46\" height=\"30\" rx=\"5\" fill=\"#ffedd5\" stroke=\"#f97316\" stroke-width=\"1.4\"/><text x=\"175.0\" y=\"184.0\" fill=\"#c2410c\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">D</text><rect x=\"202\" y=\"26\" width=\"46\" height=\"30\" rx=\"5\" fill=\"#dbeafe\" stroke=\"#3b82f6\" stroke-width=\"1.4\"/><text x=\"225.0\" y=\"46.0\" fill=\"#1d4ed8\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">D</text><rect x=\"202\" y=\"64\" width=\"46\" height=\"30\" rx=\"5\" fill=\"#ffedd5\" stroke=\"#f97316\" stroke-width=\"1.4\"/><text x=\"225.0\" y=\"84.0\" fill=\"#c2410c\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">C</text><rect x=\"202\" y=\"126\" width=\"46\" height=\"30\" rx=\"5\" fill=\"#dbeafe\" stroke=\"#3b82f6\" stroke-width=\"1.4\"/><text x=\"225.0\" y=\"146.0\" fill=\"#1d4ed8\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">D</text><rect x=\"202\" y=\"164\" width=\"46\" height=\"30\" rx=\"5\" fill=\"#ffedd5\" stroke=\"#f97316\" stroke-width=\"1.4\"/><text x=\"225.0\" y=\"184.0\" fill=\"#c2410c\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">C</text><rect x=\"252\" y=\"26\" width=\"46\" height=\"30\" rx=\"5\" fill=\"#dbeafe\" stroke=\"#3b82f6\" stroke-width=\"1.4\"/><text x=\"275.0\" y=\"46.0\" fill=\"#1d4ed8\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">E</text><rect x=\"252\" y=\"64\" width=\"46\" height=\"30\" rx=\"5\" fill=\"#ffedd5\" stroke=\"#f97316\" stroke-width=\"1.4\"/><text x=\"275.0\" y=\"84.0\" fill=\"#c2410c\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">J</text><rect x=\"252\" y=\"126\" width=\"46\" height=\"30\" rx=\"5\" fill=\"#dbeafe\" stroke=\"#3b82f6\" stroke-width=\"1.4\"/><text x=\"275.0\" y=\"146.0\" fill=\"#1d4ed8\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">E</text><rect x=\"252\" y=\"164\" width=\"46\" height=\"30\" rx=\"5\" fill=\"#ffedd5\" stroke=\"#f97316\" stroke-width=\"1.4\"/><text x=\"275.0\" y=\"184.0\" fill=\"#c2410c\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">J</text><rect x=\"302\" y=\"26\" width=\"46\" height=\"30\" rx=\"5\" fill=\"#dbeafe\" stroke=\"#3b82f6\" stroke-width=\"1.4\"/><text x=\"325.0\" y=\"46.0\" fill=\"#1d4ed8\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">B</text><rect x=\"302\" y=\"64\" width=\"46\" height=\"30\" rx=\"5\" fill=\"#ffedd5\" stroke=\"#f97316\" stroke-width=\"1.4\"/><text x=\"325.0\" y=\"84.0\" fill=\"#c2410c\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">I</text><rect x=\"302\" y=\"126\" width=\"46\" height=\"30\" rx=\"5\" fill=\"#ffedd5\" stroke=\"#f97316\" stroke-width=\"1.4\"/><text x=\"325.0\" y=\"146.0\" fill=\"#c2410c\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">J</text><rect x=\"302\" y=\"164\" width=\"46\" height=\"30\" rx=\"5\" fill=\"#dbeafe\" stroke=\"#3b82f6\" stroke-width=\"1.4\"/><text x=\"325.0\" y=\"184.0\" fill=\"#1d4ed8\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">A</text><rect x=\"352\" y=\"26\" width=\"46\" height=\"30\" rx=\"5\" fill=\"#dbeafe\" stroke=\"#3b82f6\" stroke-width=\"1.4\"/><text x=\"375.0\" y=\"46.0\" fill=\"#1d4ed8\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">F</text><rect x=\"352\" y=\"64\" width=\"46\" height=\"30\" rx=\"5\" fill=\"#ffedd5\" stroke=\"#f97316\" stroke-width=\"1.4\"/><text x=\"375.0\" y=\"84.0\" fill=\"#c2410c\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">H</text><rect x=\"352\" y=\"126\" width=\"46\" height=\"30\" rx=\"5\" fill=\"#ffedd5\" stroke=\"#f97316\" stroke-width=\"1.4\"/><text x=\"375.0\" y=\"146.0\" fill=\"#c2410c\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">I</text><rect x=\"352\" y=\"164\" width=\"46\" height=\"30\" rx=\"5\" fill=\"#dbeafe\" stroke=\"#3b82f6\" stroke-width=\"1.4\"/><text x=\"375.0\" y=\"184.0\" fill=\"#1d4ed8\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">B</text><rect x=\"402\" y=\"26\" width=\"46\" height=\"30\" rx=\"5\" fill=\"#dbeafe\" stroke=\"#3b82f6\" stroke-width=\"1.4\"/><text x=\"425.0\" y=\"46.0\" fill=\"#1d4ed8\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">G</text><rect x=\"402\" y=\"64\" width=\"46\" height=\"30\" rx=\"5\" fill=\"#ffedd5\" stroke=\"#f97316\" stroke-width=\"1.4\"/><text x=\"425.0\" y=\"84.0\" fill=\"#c2410c\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">B</text><rect x=\"402\" y=\"126\" width=\"46\" height=\"30\" rx=\"5\" fill=\"#ffedd5\" stroke=\"#f97316\" stroke-width=\"1.4\"/><text x=\"425.0\" y=\"146.0\" fill=\"#c2410c\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">H</text><rect x=\"402\" y=\"164\" width=\"46\" height=\"30\" rx=\"5\" fill=\"#dbeafe\" stroke=\"#3b82f6\" stroke-width=\"1.4\"/><text x=\"425.0\" y=\"184.0\" fill=\"#1d4ed8\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">F</text><rect x=\"452\" y=\"26\" width=\"46\" height=\"30\" rx=\"5\" fill=\"#dbeafe\" stroke=\"#3b82f6\" stroke-width=\"1.4\"/><text x=\"475.0\" y=\"46.0\" fill=\"#1d4ed8\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">H</text><rect x=\"452\" y=\"64\" width=\"46\" height=\"30\" rx=\"5\" fill=\"#ffedd5\" stroke=\"#f97316\" stroke-width=\"1.4\"/><text x=\"475.0\" y=\"84.0\" fill=\"#c2410c\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">A</text><rect x=\"452\" y=\"126\" width=\"46\" height=\"30\" rx=\"5\" fill=\"#ffedd5\" stroke=\"#f97316\" stroke-width=\"1.4\"/><text x=\"475.0\" y=\"146.0\" fill=\"#c2410c\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">B</text><rect x=\"452\" y=\"164\" width=\"46\" height=\"30\" rx=\"5\" fill=\"#dbeafe\" stroke=\"#3b82f6\" stroke-width=\"1.4\"/><text x=\"475.0\" y=\"184.0\" fill=\"#1d4ed8\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">G</text><rect x=\"502\" y=\"26\" width=\"46\" height=\"30\" rx=\"5\" fill=\"#dbeafe\" stroke=\"#3b82f6\" stroke-width=\"1.4\"/><text x=\"525.0\" y=\"46.0\" fill=\"#1d4ed8\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">J</text><rect x=\"502\" y=\"64\" width=\"46\" height=\"30\" rx=\"5\" fill=\"#ffedd5\" stroke=\"#f97316\" stroke-width=\"1.4\"/><text x=\"525.0\" y=\"84.0\" fill=\"#c2410c\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">F</text><rect x=\"502\" y=\"126\" width=\"46\" height=\"30\" rx=\"5\" fill=\"#ffedd5\" stroke=\"#f97316\" stroke-width=\"1.4\"/><text x=\"525.0\" y=\"146.0\" fill=\"#c2410c\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">F</text><rect x=\"502\" y=\"164\" width=\"46\" height=\"30\" rx=\"5\" fill=\"#dbeafe\" stroke=\"#3b82f6\" stroke-width=\"1.4\"/><text x=\"525.0\" y=\"184.0\" fill=\"#1d4ed8\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">H</text><rect x=\"552\" y=\"26\" width=\"46\" height=\"30\" rx=\"5\" fill=\"#dbeafe\" stroke=\"#3b82f6\" stroke-width=\"1.4\"/><text x=\"575.0\" y=\"46.0\" fill=\"#1d4ed8\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">I</text><rect x=\"552\" y=\"64\" width=\"46\" height=\"30\" rx=\"5\" fill=\"#ffedd5\" stroke=\"#f97316\" stroke-width=\"1.4\"/><text x=\"575.0\" y=\"84.0\" fill=\"#c2410c\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">G</text><rect x=\"552\" y=\"126\" width=\"46\" height=\"30\" rx=\"5\" fill=\"#ffedd5\" stroke=\"#f97316\" stroke-width=\"1.4\"/><text x=\"575.0\" y=\"146.0\" fill=\"#c2410c\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">G</text><rect x=\"552\" y=\"164\" width=\"46\" height=\"30\" rx=\"5\" fill=\"#dbeafe\" stroke=\"#3b82f6\" stroke-width=\"1.4\"/><text x=\"575.0\" y=\"184.0\" fill=\"#1d4ed8\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">I</text><line x1=\"300.0\" y1=\"20\" x2=\"300.0\" y2=\"204\" stroke=\"#dc2626\" stroke-width=\"2.6\" stroke-dasharray=\"5,3\"/><text x=\"300.0\" y=\"114\" fill=\"#dc2626\" font-size=\"11.5\" font-weight=\"700\" text-anchor=\"middle\">Crossover Point K = 4</text><text x=\"350\" y=\"219\" fill=\"currentColor\" font-size=\"10.8\" text-anchor=\"middle\">Left schema copied intact; right filled in order from the other parent without duplicates.</text></svg>"
        }
      ],
      "detailExplainAr": {
        "summary": "في التزاوج الترتيبي أحادي النقطة (`Single-Point Order Crossover`)، بنضمن إن الأبناء يطلعوا تبديلات صحيحة `100%` بدون أي تكرار: كل ابن بينسخ الجزء الأيسر (`Left Schema`) من أحد الأبوين زي ما هو، وبعدين يكمّل الجزء الأيمن بمسح الأب التاني من الشمال لليمين وأخذ العناصر اللي لسه ما ظهرتش في الابن بنفس ترتيب ظهورها!",
        "points": [
          "الشرط على نقطة القطع (`Slide 45`): بنختار عشوائياً نقطة `K` بحيث `1 < K < L` (طول الكروموسوم `L`).",
          "تتبع تكوين `C1` في مثال `Slide 46` (`P1 = A C D E B F G H J I` و `P2 = E D C J I H B A F G` عند `K = 4`): أول خطوة بننسخ أول `4` عناصر من `P1` وهي `A C D E` في يسار `C1`. تاني خطوة بنمشي على `P2` من أول عنصر لآخر عنصر: نعدّي `E, D, C` (موجودين)، ناخد `J, I, H, B`، نعدّي `A` (موجود)، ناخد `F, G`. فتطلع البقية بالترتيب `J I H B F G` ويكون `C1 = A C D E J I H B F G`.",
          "تتبع تكوين `C2` بنفس القاعدة بالظبط: بننسخ أول `4` عناصر من `P2` وهي `E D C J` في يسار `C2`. بعدين نمشي على `P1` من أول عنصر لآخر عنصر ونستبعد `{E, D, C, J}`: ناخد `A`، نعدّي `C, D, E`، ناخد `B, F, G, H`، نعدّي `J`، ناخد `I`. فينتج `C2 = E D C J A B F G H I`.",
          "ملاحظة ظريفة عن `Slide 46` في ملف الـ PDF الأصلي: السلايد فيها خطأ مطبعي بسيط حيث كُتب اسم السطر الثاني `P1:` بدل `P2:`، وطبعاً المقصود هو `P2` (الصف الأحمر)، وهنا عرضناهلك مظبوط `P2` عشان ما تتلخبطش."
        ],
        "examTip": "غلطة شائعة في الامتحان: الطلبة بتبدأ تمسح `P2` من بعد خط القطع `K` بدل ما تمسحه من **أوله (من أقصى الشمال)**! في قاعدة `Slide 45` بنمسح الأب التاني كامل من البداية للنهاية ونشطب العناصر الموجودة بالفعل في الجزء الأيسر."
      }
    },
    {
      "id": "ail6-order-two",
      "titleEn": "Order-Coded GA: Two-Point Order Crossover & Complete Summary Table",
      "isSupplement": false,
      "slideRef": "Slides 47–48 · PDF pp. 168–169",
      "blocks": [
        {
          "type": "list",
          "titleEn": "Two-Point Order Crossover — 3 Steps (Slide 47):",
          "ordered": true,
          "items": [
            {
              "textEn": "Randomly generate two crossover points K₁ and K₂ such that 1 < K₁, K₂ < L."
            },
            {
              "textEn": "Copy the middle schema of P₁ into C₁ and the middle schema of P₂ into C₂ (both initially empty), keeping the exact same locations and the exact same order."
            },
            {
              "textEn": "Fill the remaining schema (left and right empty slots) of C₁ from P₂ and of C₂ from P₁ in order of appearance, skipping elements already selected in the child so no element appears more than once."
            }
          ]
        },
        {
          "type": "example",
          "titleEn": "Slide 48 Worked Illustration — Two-Point Order Crossover (L = 10, K₁ = 4, K₂ = 7)",
          "badgeAr": "مثال السلايد",
          "given": [
            "P1 = A  C  D  E | B  F  G | H  J  I",
            "P2 = E  D  C  J | I  H  B | A  F  G",
            "Crossover points: K₁ = 4 (after 4th gene) and K₂ = 7 (after 7th gene)"
          ],
          "steps": [
            {
              "titleEn": "Step 1 — Copy Middle Schemas into Exact Positions (slots 5, 6, 7)",
              "math": "C1: _ _ _ _ | B  F  G | _ _ _\nC2: _ _ _ _ | I  H  B | _ _ _"
            },
            {
              "titleEn": "Step 2 — Complete C1 by scanning P2 from left to right (skip {B, F, G})",
              "math": "Scan P2: E  D  C  J  I  H  [B]  A  [F]  [G]  →  E D C J  |  I H A\nFill slots 1..4 then 8..10  →  C1 = E D C J | B F G | I H A"
            },
            {
              "titleEn": "Step 3 — Complete C2 by scanning P1 from left to right (skip {I, H, B})",
              "math": "Scan P1: A  C  D  E  [B]  F  G  [H]  J  [I]  →  A C D E  |  F G J\nFill slots 1..4 then 8..10  →  C2 = A C D E | I H B | F G J"
            }
          ],
          "finalAnswer": "C1 = E D C J B F G I H A   |   C2 = A C D E I H B F G J"
        },
        {
          "type": "diagram",
          "titleEn": "Two-Point Order Crossover Illustration (Slide 48)",
          "svg": "<svg viewBox=\"0 0 640 228\" width=\"640\" height=\"228\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, sans-serif\"><text x=\"350\" y=\"16\" fill=\"currentColor\" font-size=\"12\" font-weight=\"700\" text-anchor=\"middle\">Two-Point Order Crossover (L = 10, K₁ = 4, K₂ = 7)</text><text x=\"90\" y=\"47\" fill=\"currentColor\" font-size=\"12.5\" font-weight=\"700\" text-anchor=\"end\">P1:</text><text x=\"90\" y=\"85\" fill=\"currentColor\" font-size=\"12.5\" font-weight=\"700\" text-anchor=\"end\">P2:</text><text x=\"90\" y=\"147\" fill=\"currentColor\" font-size=\"12.5\" font-weight=\"700\" text-anchor=\"end\">C1:</text><text x=\"90\" y=\"185\" fill=\"currentColor\" font-size=\"12.5\" font-weight=\"700\" text-anchor=\"end\">C2:</text><rect x=\"102\" y=\"26\" width=\"46\" height=\"30\" rx=\"5\" fill=\"#dbeafe\" stroke=\"#3b82f6\" stroke-width=\"1.4\"/><text x=\"125.0\" y=\"46.0\" fill=\"#1d4ed8\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">A</text><rect x=\"102\" y=\"64\" width=\"46\" height=\"30\" rx=\"5\" fill=\"#ffedd5\" stroke=\"#f97316\" stroke-width=\"1.4\"/><text x=\"125.0\" y=\"84.0\" fill=\"#c2410c\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">E</text><rect x=\"102\" y=\"126\" width=\"46\" height=\"30\" rx=\"5\" fill=\"#ffedd5\" stroke=\"#f97316\" stroke-width=\"1.4\"/><text x=\"125.0\" y=\"146.0\" fill=\"#c2410c\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">E</text><rect x=\"102\" y=\"164\" width=\"46\" height=\"30\" rx=\"5\" fill=\"#dbeafe\" stroke=\"#3b82f6\" stroke-width=\"1.4\"/><text x=\"125.0\" y=\"184.0\" fill=\"#1d4ed8\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">A</text><rect x=\"152\" y=\"26\" width=\"46\" height=\"30\" rx=\"5\" fill=\"#dbeafe\" stroke=\"#3b82f6\" stroke-width=\"1.4\"/><text x=\"175.0\" y=\"46.0\" fill=\"#1d4ed8\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">C</text><rect x=\"152\" y=\"64\" width=\"46\" height=\"30\" rx=\"5\" fill=\"#ffedd5\" stroke=\"#f97316\" stroke-width=\"1.4\"/><text x=\"175.0\" y=\"84.0\" fill=\"#c2410c\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">D</text><rect x=\"152\" y=\"126\" width=\"46\" height=\"30\" rx=\"5\" fill=\"#ffedd5\" stroke=\"#f97316\" stroke-width=\"1.4\"/><text x=\"175.0\" y=\"146.0\" fill=\"#c2410c\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">D</text><rect x=\"152\" y=\"164\" width=\"46\" height=\"30\" rx=\"5\" fill=\"#dbeafe\" stroke=\"#3b82f6\" stroke-width=\"1.4\"/><text x=\"175.0\" y=\"184.0\" fill=\"#1d4ed8\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">C</text><rect x=\"202\" y=\"26\" width=\"46\" height=\"30\" rx=\"5\" fill=\"#dbeafe\" stroke=\"#3b82f6\" stroke-width=\"1.4\"/><text x=\"225.0\" y=\"46.0\" fill=\"#1d4ed8\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">D</text><rect x=\"202\" y=\"64\" width=\"46\" height=\"30\" rx=\"5\" fill=\"#ffedd5\" stroke=\"#f97316\" stroke-width=\"1.4\"/><text x=\"225.0\" y=\"84.0\" fill=\"#c2410c\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">C</text><rect x=\"202\" y=\"126\" width=\"46\" height=\"30\" rx=\"5\" fill=\"#ffedd5\" stroke=\"#f97316\" stroke-width=\"1.4\"/><text x=\"225.0\" y=\"146.0\" fill=\"#c2410c\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">C</text><rect x=\"202\" y=\"164\" width=\"46\" height=\"30\" rx=\"5\" fill=\"#dbeafe\" stroke=\"#3b82f6\" stroke-width=\"1.4\"/><text x=\"225.0\" y=\"184.0\" fill=\"#1d4ed8\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">D</text><rect x=\"252\" y=\"26\" width=\"46\" height=\"30\" rx=\"5\" fill=\"#dbeafe\" stroke=\"#3b82f6\" stroke-width=\"1.4\"/><text x=\"275.0\" y=\"46.0\" fill=\"#1d4ed8\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">E</text><rect x=\"252\" y=\"64\" width=\"46\" height=\"30\" rx=\"5\" fill=\"#ffedd5\" stroke=\"#f97316\" stroke-width=\"1.4\"/><text x=\"275.0\" y=\"84.0\" fill=\"#c2410c\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">J</text><rect x=\"252\" y=\"126\" width=\"46\" height=\"30\" rx=\"5\" fill=\"#ffedd5\" stroke=\"#f97316\" stroke-width=\"1.4\"/><text x=\"275.0\" y=\"146.0\" fill=\"#c2410c\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">J</text><rect x=\"252\" y=\"164\" width=\"46\" height=\"30\" rx=\"5\" fill=\"#dbeafe\" stroke=\"#3b82f6\" stroke-width=\"1.4\"/><text x=\"275.0\" y=\"184.0\" fill=\"#1d4ed8\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">E</text><rect x=\"302\" y=\"26\" width=\"46\" height=\"30\" rx=\"5\" fill=\"#dbeafe\" stroke=\"#3b82f6\" stroke-width=\"1.4\"/><text x=\"325.0\" y=\"46.0\" fill=\"#1d4ed8\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">B</text><rect x=\"302\" y=\"64\" width=\"46\" height=\"30\" rx=\"5\" fill=\"#ffedd5\" stroke=\"#f97316\" stroke-width=\"1.4\"/><text x=\"325.0\" y=\"84.0\" fill=\"#c2410c\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">I</text><rect x=\"302\" y=\"126\" width=\"46\" height=\"30\" rx=\"5\" fill=\"#dbeafe\" stroke=\"#3b82f6\" stroke-width=\"1.4\"/><text x=\"325.0\" y=\"146.0\" fill=\"#1d4ed8\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">B</text><rect x=\"302\" y=\"164\" width=\"46\" height=\"30\" rx=\"5\" fill=\"#ffedd5\" stroke=\"#f97316\" stroke-width=\"1.4\"/><text x=\"325.0\" y=\"184.0\" fill=\"#c2410c\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">I</text><rect x=\"352\" y=\"26\" width=\"46\" height=\"30\" rx=\"5\" fill=\"#dbeafe\" stroke=\"#3b82f6\" stroke-width=\"1.4\"/><text x=\"375.0\" y=\"46.0\" fill=\"#1d4ed8\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">F</text><rect x=\"352\" y=\"64\" width=\"46\" height=\"30\" rx=\"5\" fill=\"#ffedd5\" stroke=\"#f97316\" stroke-width=\"1.4\"/><text x=\"375.0\" y=\"84.0\" fill=\"#c2410c\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">H</text><rect x=\"352\" y=\"126\" width=\"46\" height=\"30\" rx=\"5\" fill=\"#dbeafe\" stroke=\"#3b82f6\" stroke-width=\"1.4\"/><text x=\"375.0\" y=\"146.0\" fill=\"#1d4ed8\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">F</text><rect x=\"352\" y=\"164\" width=\"46\" height=\"30\" rx=\"5\" fill=\"#ffedd5\" stroke=\"#f97316\" stroke-width=\"1.4\"/><text x=\"375.0\" y=\"184.0\" fill=\"#c2410c\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">H</text><rect x=\"402\" y=\"26\" width=\"46\" height=\"30\" rx=\"5\" fill=\"#dbeafe\" stroke=\"#3b82f6\" stroke-width=\"1.4\"/><text x=\"425.0\" y=\"46.0\" fill=\"#1d4ed8\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">G</text><rect x=\"402\" y=\"64\" width=\"46\" height=\"30\" rx=\"5\" fill=\"#ffedd5\" stroke=\"#f97316\" stroke-width=\"1.4\"/><text x=\"425.0\" y=\"84.0\" fill=\"#c2410c\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">B</text><rect x=\"402\" y=\"126\" width=\"46\" height=\"30\" rx=\"5\" fill=\"#dbeafe\" stroke=\"#3b82f6\" stroke-width=\"1.4\"/><text x=\"425.0\" y=\"146.0\" fill=\"#1d4ed8\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">G</text><rect x=\"402\" y=\"164\" width=\"46\" height=\"30\" rx=\"5\" fill=\"#ffedd5\" stroke=\"#f97316\" stroke-width=\"1.4\"/><text x=\"425.0\" y=\"184.0\" fill=\"#c2410c\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">B</text><rect x=\"452\" y=\"26\" width=\"46\" height=\"30\" rx=\"5\" fill=\"#dbeafe\" stroke=\"#3b82f6\" stroke-width=\"1.4\"/><text x=\"475.0\" y=\"46.0\" fill=\"#1d4ed8\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">H</text><rect x=\"452\" y=\"64\" width=\"46\" height=\"30\" rx=\"5\" fill=\"#ffedd5\" stroke=\"#f97316\" stroke-width=\"1.4\"/><text x=\"475.0\" y=\"84.0\" fill=\"#c2410c\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">A</text><rect x=\"452\" y=\"126\" width=\"46\" height=\"30\" rx=\"5\" fill=\"#ffedd5\" stroke=\"#f97316\" stroke-width=\"1.4\"/><text x=\"475.0\" y=\"146.0\" fill=\"#c2410c\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">I</text><rect x=\"452\" y=\"164\" width=\"46\" height=\"30\" rx=\"5\" fill=\"#dbeafe\" stroke=\"#3b82f6\" stroke-width=\"1.4\"/><text x=\"475.0\" y=\"184.0\" fill=\"#1d4ed8\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">F</text><rect x=\"502\" y=\"26\" width=\"46\" height=\"30\" rx=\"5\" fill=\"#dbeafe\" stroke=\"#3b82f6\" stroke-width=\"1.4\"/><text x=\"525.0\" y=\"46.0\" fill=\"#1d4ed8\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">J</text><rect x=\"502\" y=\"64\" width=\"46\" height=\"30\" rx=\"5\" fill=\"#ffedd5\" stroke=\"#f97316\" stroke-width=\"1.4\"/><text x=\"525.0\" y=\"84.0\" fill=\"#c2410c\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">F</text><rect x=\"502\" y=\"126\" width=\"46\" height=\"30\" rx=\"5\" fill=\"#ffedd5\" stroke=\"#f97316\" stroke-width=\"1.4\"/><text x=\"525.0\" y=\"146.0\" fill=\"#c2410c\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">H</text><rect x=\"502\" y=\"164\" width=\"46\" height=\"30\" rx=\"5\" fill=\"#dbeafe\" stroke=\"#3b82f6\" stroke-width=\"1.4\"/><text x=\"525.0\" y=\"184.0\" fill=\"#1d4ed8\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">G</text><rect x=\"552\" y=\"26\" width=\"46\" height=\"30\" rx=\"5\" fill=\"#dbeafe\" stroke=\"#3b82f6\" stroke-width=\"1.4\"/><text x=\"575.0\" y=\"46.0\" fill=\"#1d4ed8\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">I</text><rect x=\"552\" y=\"64\" width=\"46\" height=\"30\" rx=\"5\" fill=\"#ffedd5\" stroke=\"#f97316\" stroke-width=\"1.4\"/><text x=\"575.0\" y=\"84.0\" fill=\"#c2410c\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">G</text><rect x=\"552\" y=\"126\" width=\"46\" height=\"30\" rx=\"5\" fill=\"#ffedd5\" stroke=\"#f97316\" stroke-width=\"1.4\"/><text x=\"575.0\" y=\"146.0\" fill=\"#c2410c\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">A</text><rect x=\"552\" y=\"164\" width=\"46\" height=\"30\" rx=\"5\" fill=\"#dbeafe\" stroke=\"#3b82f6\" stroke-width=\"1.4\"/><text x=\"575.0\" y=\"184.0\" fill=\"#1d4ed8\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">J</text><line x1=\"300.0\" y1=\"20\" x2=\"300.0\" y2=\"204\" stroke=\"#dc2626\" stroke-width=\"2.6\" stroke-dasharray=\"5,3\"/><line x1=\"450.0\" y1=\"20\" x2=\"450.0\" y2=\"204\" stroke=\"#dc2626\" stroke-width=\"2.6\" stroke-dasharray=\"5,3\"/><text x=\"300.0\" y=\"114\" fill=\"#dc2626\" font-size=\"11.5\" font-weight=\"700\" text-anchor=\"middle\">K₁ = 4</text><text x=\"450.0\" y=\"114\" fill=\"#dc2626\" font-size=\"11.5\" font-weight=\"700\" text-anchor=\"middle\">K₂ = 7</text><text x=\"375.0\" y=\"114\" fill=\"#0284c7\" font-size=\"10.5\" font-weight=\"700\" text-anchor=\"middle\">Middle Preserved</text><text x=\"350\" y=\"219\" fill=\"currentColor\" font-size=\"10.8\" text-anchor=\"middle\">Middle kept in exact slots; left &amp; right filled in order from the other parent without duplicates.</text></svg>"
        },
        {
          "type": "table",
          "titleEn": "Complete Comparison of All Crossover Techniques in Lecture 6:",
          "headers": [
            "Technique",
            "Encoding",
            "Key Parameter(s)",
            "Exchange Mechanism",
            "Slide Ref"
          ],
          "rows": [
            [
              "Single-point crossover",
              "Binary-coded",
              "1 random point k (1..L)",
              "Swap all bits beyond k",
              "Slides 9–10"
            ],
            [
              "Two-point crossover",
              "Binary-coded",
              "2 points k₁ ≠ k₂ (1..L)",
              "Swap middle part (or left & right)",
              "Slides 11–12"
            ],
            [
              "Multi-point (n-point)",
              "Binary-coded",
              "n random points k₁..kₙ",
              "Swap bits between alternate pairs of sites",
              "Slide 13"
            ],
            [
              "Uniform Crossover (UX)",
              "Binary-coded",
              "Coin prob p_s per bit",
              "Per-bit coin toss (toss = 0 → swap)",
              "Slides 14–15"
            ],
            [
              "UX with Crossover Mask",
              "Binary-coded",
              "Random binary mask (len L)",
              "O1: 1→P1, 0→P2; O2: reverse (1→P2, 0→P1)",
              "Slides 16–17"
            ],
            [
              "Single-point order crossover",
              "Order-coded",
              "1 point 1 < K < L",
              "Keep left schema; fill right in order from other parent",
              "Slides 45–46"
            ],
            [
              "Two-point order crossover",
              "Order-coded",
              "2 points 1 < K₁, K₂ < L",
              "Keep middle schema in place; fill left & right from other parent",
              "Slides 47–48"
            ]
          ]
        }
      ],
      "detailExplainAr": {
        "summary": "التزاوج الترتيبي ثنائي النقطة (`Two-Point Order Crossover`) بيطبق نفس فكرة الحفاظ على صحة التبديلة لكن باستخدام نقطتي قطع `K₁` و `K₂`: بنثبّت **الجزء الأوسط** (`Middle Schema`) من كل أب في نفس موضعه وبنفس ترتيبه داخل الابن، وبعدين نملأ الخانات الفاضية (اليسار ثم اليمين) بالعناصر المتبقية من الأب التاني بنفس ترتيب ظهورها.",
        "points": [
          "الخطوة الأولى (`Slide 47`): اختيار نقطتين عشوائيتين `K₁` و `K₂` بحيث `1 < K₁, K₂ < L` (في مثال `Slide 48`: `K₁ = 4` و `K₂ = 7` لطول `L = 10`).",
          "الخطوة الثانية — تثبيت الوسط في نفس الخانات: الجزء الأوسط في `P1` (المواضع `5, 6, 7`) هو `B F G` فيُنقل كما هو في المواضع `5, 6, 7` من `C1`. والجزء الأوسط في `P2` هو `I H B` فيُنقل كما هو في المواضع `5, 6, 7` من `C2`.",
          "تتبع إكمال `C1` في `Slide 48`: بنمسح `P2 = E D C J I H B A F G` من أقصى الشمال لليمين ونشطب العناصر اللي اتثبتت في الوسط `{B, F, G}`. اللي يتبقى بالترتيب هو `7` عناصر: `E, D, C, J, I, H, A`. بنحط أول `4` عناصر في الخانات الفاضية على اليسار (`E D C J`)، وآخر `3` عناصر في الخانات الفاضية على اليمين (`I H A`) — فيطلع `C1 = E D C J B F G I H A`!",
          "تتبع إكمال `C2` في `Slide 48`: بنمسح `P1 = A C D E B F G H J I` من اليسار لليمين ونشطب `{I, H, B}`. اللي يتبقى بالترتيب هو `7` عناصر: `A, C, D, E, F, G, J`. بنحط أول `4` عناصر على اليسار (`A C D E`) وآخر `3` عناصر على اليمين (`F G J`) — فيطلع `C2 = A C D E I H B F G J`!",
          "تنبيه مهم جداً مقارنة بالمراجع الخارجية: في سلايد الدكتور دي (`Slides 47–48`)، ملء الخانات المتبقية بيبدأ من **أقصى اليسار (أول خانة فاضية `1..K₁`) ثم يقفز بعد الوسط ليكمّل (`K₂+1..L`)** بمسح الأب التاني من البداية للنهاية (عكس نسخة Davis الدائرية اللي بتبدأ بعد `K₂`). التزم 100% بطريقة السلايد في الامتحان!"
        ],
        "examTip": "قارن بسرعة قبل الامتحان بين `Single-point order` و `Two-point order`: في أحادي النقطة بنثبت **اليسار** (`Left schema`)، أما في ثنائي النقطة بنثبت **الوسط** (`Middle schema`) في نفس الخانات بالظبط، وفي الحالتين نمسح الأب التاني من البداية للنهاية ونستبعد المكرر."
      }
    }
  ],
  "mcqs": [
    {
      "num": 1,
      "questionEn": "Which three genetic operators belong to Reproduction in Genetic Algorithms, and what determines how they are implemented?",
      "options": {
        "A": "Encoding, Selection, Stop test; identical across encodings",
        "B": "Crossover, Mutation, Inversion; depend on encoding",
        "C": "Fitness, Mating pool, Elitism; limited to binary strings",
        "D": "Crossover, Scaling, Ranking; depend only on pop size N"
      },
      "answer": "B",
      "whyEn": "Slide 4 explicitly lists Reproduction as Crossover, Mutation, and Inversion, and notes that these genetic operators vary from one encoding scheme to another (Binary-coded, Real-coded, Tree-coded, Order-coded GAs).",
      "hintAr": {
        "questionExplain": "السؤال بيسأل عن نقطتين أساسيتين من بداية المحاضرة (`Slide 4`): إيه هي الثلاث عمليات اللي بتندرج تحت مسمى التكاثر (`Reproduction`) في الخوارزميات الجينية، وإيه العامل اللي بيحدد طريقة تنفيذها؟",
        "conceptClue": "افتكر القائمة السباعية لعمليات الـ `GA` (`Slides 2–3`): التشفير والتقييم وتجمع التزاوج خطوات تحضيرية قبل التكاثر، واختبار التقارب في الآخر خالص. أما الثلاث خطوات اللي في النص (رقم `4` و `5` و `6`) فهم عمليات التكاثر الفعلية! كمان افتكر ليه المحاضرة اتقسمت لجزء للـ `Binary-coded` وجزء للـ `Order-coded` — ده معناه إن طريقة التنفيذ بتتغير حسب إيه؟",
        "watchOut": "الفخ المعتاد إن الطلبة تفتكر عمليات التكاثر هي التزاوج والطفرة بس وتنسى العملية الثالثة، أو تفتكر إن نفس القاعدة تنفع لكل أنواع الكروموسومات!"
      },
      "explanationAr": {
        "questionExplain": "السؤال يختبر تصنيف عمليات الخوارزمية الجينية في `Slide 4` تحت عنوان `Reproduction in Genetic Algorithm`: ما هي العمليات الجينية الثلاثة المكونة للتكاثر، وهل لها تنفيذ واحد ثابت أم يتغير بتغير نوع التشفير؟",
        "summary": "عمليات التكاثر (`Reproduction`) الثلاثة في الخوارزميات الجينية هي التزاوج (`Crossover`) والطفرة (`Mutation`) والانعكاس (`Inversion`)، وتختلف آلية تنفيذ هذه العمليات من نظام تشفير (`Encoding Scheme`) إلى آخر.",
        "details": [
          "حسب `Slide 4` حرفياً: تندرج تحت `Reproduction` ثلاث عمليات أساسية هي `Crossover` (التزاوج)، و `Mutation` (الطفرة)، و `Inversion` (الانعكاس — عكس ترتيب مقطع داخل الكروموسوم).",
          "ينص السلايد بوضوح: `These genetic operators varies from one encoding scheme to another`، ويذكر أمثلة لأنظمة التشفير: `Binary-coded GAs`، و `Real-coded GAs`، و `Tree-coded GAs` (ويُضاف إليها لاحقاً `Order-coded GAs`).",
          "السبب العملي واضح جداً في المحاضرة نفسها: مثلاً التزاوج الثنائي (`Single-point binary crossover`) يشتغل ممتاز على سلاسل الأصفار والآحاد، لكنه يفسد كروموسومات الـ `TSP` الترتيبية ويطلع مدن مكررة!",
          "أما العمليات الأخرى في `Slide 2` مثل `Encoding` و `Fitness Evaluation & Selection` و `Mating pool` و `Convergence test` فهي مراحل أساسية في دورة الـ `GA` لكنها ليست عمليات التكاثر الجيني المباشرة."
        ],
        "whyOthersWrong": "• الاختيار (A): غلط لأن `Encoding` و `Selection` و `Convergence test` مراحل تحضيرية وإنهاء وليست عمليات التكاثر، وكمان العمليات الجينية ليست متطابقة لكل أنظمة التشفير.\n• الاختيار (C): غلط لأن `Fitness evaluation` و `Mating pool` و `Elitism` عمليات تقييم واختيار قبل التكاثر، كما أن الـ `GA` لا يقتصر على السلاسل الثنائية فقط.\n• الاختيار (D): غلط لأن `Scaling` و `Ranking` أساليب اختيار وتعديل صلاحية (من المحاضرة الخامسة) وليست عمليات تكاثر، وتنفيذ العمليات يتبع نوع التشفير وليس حجم المجتمع `N`."
      }
    },
    {
      "num": 2,
      "questionEn": "Under Random Mating prior to crossover, if the mating pool has size N = 24 chromosomes, how many mating pairs are formed?",
      "options": {
        "A": "12 mating pairs (each consisting of 2 strings)",
        "B": "24 mating pairs (each consisting of 2 strings)",
        "C": "48 mating pairs (each consisting of 1 string)",
        "D": "6 mating pairs (each consisting of 4 strings)"
      },
      "answer": "A",
      "whyEn": "Slide 5 (Random Mating): Each mating pair consists of two strings selected at random, so a mating pool of size N forms N/2 = 24/2 = 12 mating pairs.",
      "hintAr": {
        "questionExplain": "السؤال بيطبق قاعدة التزاوج العشوائي (`Random Mating`) من `Slide 5`: لو حجم تجمع التزاوج (`Mating Pool`) فيه `N = 24` كروموسوم، هيتكوّن كام زوج تزاوج (`Mating Pairs`) وكل زوج بيضم كام كروموسوم؟",
        "conceptClue": "كلمة «زوج» (`Pair`) في التزاوج معناها كم أب في كل زوج؟ اتنين طبعاً! فلو عندك `N` كروموسوم وبتقسمهم لأزواج كل زوج فيه سلسلتين عشوائيتين، تبقى المعادلة المباشرة لعدد الأزواج هي `N / 2`. طبّق القسمة دي على `N = 24`.",
        "watchOut": "ما تتلخبطش بين عدد الكروموسومات الكلي `N` في تجمع التزاوج وبين عدد الأزواج (`N / 2`) — كل زوج بياخد اتنين من التجمع!"
      },
      "explanationAr": {
        "questionExplain": "السؤال يختبر قاعدة تكوين أزواج التزاوج (`Random Mating`) قبل عملية التزاوج كما وردت في `Slide 5`: إذا كان حجم تجمع التزاوج `N = 24` كروموسوم، فما عدد أزواج التزاوج المتكونة؟",
        "summary": "في التزاوج العشوائي (`Random Mating`) يتكون كل زوج تزاوج من سلسلتين (`Two strings`)، لذلك إذا كان حجم تجمع التزاوج `N = 24` ينتج `N / 2 = 24 / 2 = 12` زوج تزاوج.",
        "details": [
          "ينص `Slide 5` حرفياً على أن كل زوج تزاوج يتكون من سلسلتين يتم اختيارهما عشوائياً (`each pair consists of two strings selected at random`).",
          "بالتالي القانون العام لعدد أزواج التزاوج هو `Number of Mating Pairs = N / 2`.",
          "بالتعويض عن `N = 24`: نحصل على `24 / 2 = 12` زوج تزاوج، وكل زوج ينتج لاحقاً ابنين (`2` offspring) فيحافظ على حجم الجيل `12 × 2 = 24` كروموسوم!",
          "تأكد من هذه القاعدة دائماً لأن حجم الـ `Mating Pool` عادة ما يكون عدداً زوجياً حتى تتقسم جميع الكروموسومات لأزواج كاملة."
        ],
        "whyOthersWrong": "• الاختيار (B): غلط لأن `24` هو عدد الكروموسومات الفردية `N` في التجمع وليس عدد الأزواج؛ تكوين `24` زوج يحتاج `48` كروموسوم.\n• الاختيار (C): غلط لأنه ضرب في `2` بدل القسمة على `2`، وكمان الزوج لا يتكون من سلسلة واحدة بل من سلسلتين.\n• الاختيار (D): غلط لأنه قسم `24` على `4`، بينما في الـ `GA` التزاوج القياسي يتم بين أبوين (`2` strings) في كل زوج وليس `4`."
      }
    },
    {
      "num": 3,
      "questionEn": "During the Monte Carlo Simulation step prior to crossover, what happens to a mating pair if the coin toss with probability p_c does NOT come up head?",
      "options": {
        "A": "Both parents are immediately deleted from the pool",
        "B": "Both parents undergo mandatory mutation instead",
        "C": "They skip crossover and stay intact",
        "D": "One parent is dropped while the other is cloned twice"
      },
      "answer": "C",
      "whyEn": "Slide 5 (Monte Carlo Simulation): If p_c is head, the parents participate in reproduction; otherwise, they remain intact in the population.",
      "hintAr": {
        "questionExplain": "السؤال بيسأل عن خطوة محاكاة مونت كارلو (`Monte Carlo Simulation`) في `Slide 5` قبل تنفيذ التزاوج: بنرمي عملة باحتمال `p_c` عشان نقرر الزوج هيتزاوج ولا لأ — إيه اللي بيحصل للزوج ده لو رمية العملة ما طلعتش صورة (`Head`)؟",
        "conceptClue": "فكّر في الغرض من الحفاظ على حجم الجيل ثابتاً: لو زوج من الآباء المختارين (اللي هم أصلاً أقوياء لأنهم وصلوا للـ `Mating Pool`!) ما حصلش بينهم تزاوج في الدورة دي، هل منطقي نحذفهم من الجيل ولا نسيبهم يكمّلوا زي ما هم بدون تغيير؟ افتكر الكلمة الإنجليزية الدقيقة في `Slide 5` اللي معناها «سليمين بدون تغيير».",
        "watchOut": "الفخ الشائع هو الظن إن عدم نجاح رمية `p_c` معناه حذف الآباء أو إجبارهم على طفرة فورية — لأ، مصيرهم إنهم يفضلوا زي ما هم في المجتمع!"
      },
      "explanationAr": {
        "questionExplain": "السؤال يختبر فهمك لآلية محاكاة مونت كارلو (`Monte Carlo Simulation`) في `Slide 5`: ماذا يحدث لزوج الآباء المختار إذا لم تنجح رمية العملة الاحتمالية `p_c` (لم تظهر صورة `Head`)؟",
        "summary": "إذا لم يتحقق احتمال التزاوج `p_c` (لم تظهر `Head`)، فإن الأبوين لا يشاركان في عملية التزاوج بل يبقيان سليمين بدون أي تغيير (`Remain intact`) داخل المجتمع (`Population`).",
        "details": [
          "آلية `Monte Carlo Simulation` في `Slide 5`: لكل زوج تزاوج بنرمي عملة احتمالها `p_c`.",
          "الحالة الأولى (نجاح الرمية / `Head`): يشارك الأبوان في عملية التزاوج (`Reproduction`) ويتبادلان الجينات لإنتاج ابنين جديدين.",
          "الحالة الثانية (فشل الرمية / `Otherwise`): لا يتزاوج الأبوان ويتم نسخهما كما هما بدون تعديل (`They will remain intact in the population`) للحفاظ على حجم الجيل `N` والاحتفاظ بالحلول الجيدة التي وصلت لتجمع التزاوج.",
          "هذه الخاصية مفيدة نظرياً لأنها تمنع تدمير كل الكروموسومات الممتازة عند استخدام قيمة `p_c < 1.0`."
        ],
        "whyOthersWrong": "• الاختيار (A): غلط لأن حذف الأبوين سيقلل حجم المجتمع `N` ويضيع كروموسومات جيدة فازت أصلاً في مرحلة الاختيار.\n• الاختيار (B): غلط لأن الطفرة (`Mutation`) مرحلة منفصلة لاحقة لها احتمالها الخاص `p_m` ولا تُفرض كبديل تلقائي عند فشل رمية `p_c`.\n• الاختيار (D): غلط لأن السلايد لم يذكر أبداً التخلص من أحد الأبوين ومضاعفة الآخر؛ بل يظل كلا الأبوين سليمين (`intact`) في الجيل."
      }
    },
    {
      "num": 4,
      "questionEn": "According to the lecture notes, what value is generally chosen for the crossover probability p_c, and for what reason?",
      "options": {
        "A": "p_c = 0.01 so crossover occurs rarely like mutation",
        "B": "p_c = 0.25 so three-quarters remain completely intact",
        "C": "p_c = 0.50 so exactly half of all pairs are skipped",
        "D": "p_c = 1.0 so nearly all pairs reproduce"
      },
      "answer": "D",
      "whyEn": "Slide 5 Note: 'Generally, p_c = 1.0, so that almost all the parents can participate in (re)production.'",
      "hintAr": {
        "questionExplain": "السؤال بيسأل عن الملاحظة المميزة (`Note`) في أسفل `Slide 5`: إيه القيمة اللي عادةً بتُختار لاحتمال التزاوج `p_c`، وليه بنختار القيمة دي تحديداً؟",
        "conceptClue": "قارن بين دور التزاوج (`Crossover`) ودور الطفرة (`Mutation`): الطفرة بتكون باحتمال صغير جداً، أما التزاوج فهو المحرك الرئيسي للاستكشاف وإنتاج حلول جديدة من الآباء المختارين! لذلك في ملاحظة `Slide 5` بنختار أكبر قيمة احتمالية ممكنة بحيث يشارك تقريباً كل الآباء في التكاثر.",
        "watchOut": "اوعى تخلط بين احتمال الطفرة الصغير جداً (زي `0.01`) وبين احتمال التزاوج المرتفع جداً في `Slide 5`!"
      },
      "explanationAr": {
        "questionExplain": "السؤال يختبر الملاحظة النصية المهمة (`Note`) في `Slide 5` حول القيمة المعتادة لاحتمال التزاوج `p_c` والسبب وراء اختيارها في الخوارزميات الجينية.",
        "summary": "عموماً يتم اختيار `p_c = 1.0` حتى يتمكن تقريباً جميع الآباء الموجودين في تجمع التزاوج من المشاركة في عملية التكاثر وإنتاج أبناء جدد.",
        "details": [
          "النص المباشر في `Slide 5`: `Note: Generally, p_c = 1.0, so that almost all the parents can participate in (re)production.`",
          "السبب العملي: الأفراد الذين وصلوا إلى الـ `Mating Pool` تم اختيارهم بالفعل لارتفاع صلاحيتهم (`Fitness`)، ونريد أقصى استفادة من دمج صفاتهم عبر التزاوج لإنتاج حلول جديدة أقوى.",
          "للتفريق السريع في الامتحان: احتمال التزاوج `p_c` بيكون عالي جداً (عادةً `0.8` إلى `1.0`، وفي السلايد `p_c = 1.0`)، بينما احتمال الطفرة `p_m` بيكون صغير جداً (مثلاً `0.001` إلى `0.05`) عشان ما ندمرش الحلول الجيدة بعشوائية زائدة."
        ],
        "whyOthersWrong": "• الاختيار (A): غلط لأن `0.01` قيمة نموذجية لاحتمال الطفرة (`Mutation`) وليس للتزاوج (`Crossover`)، ولو كانت `p_c = 0.01` لتوقف التطور تقريباً.\n• الاختيار (B): غلط لأن `0.25` تجعل `75%` من الآباء لا يتزاوجون، وهو عكس الهدف المذكور في `Slide 5`.\n• الاختيار (C): غلط لأن السلايد يحدد `p_c = 1.0`، وحتى لو لم يتزاوج زوج فإنه لا يُحذف (`discarded`) بل يبقى سليماً (`intact`)."
      }
    },
    {
      "num": 5,
      "questionEn": "In the general crossover operation on chromosomes of length L, how are crossover point(s) determined and how many offspring are produced from a mating pair?",
      "options": {
        "A": "Fixed strictly at midpoint L/2; yields 1 offspring",
        "B": "Random integer(s) in [1, L]; yields 2 offspring",
        "C": "Picked deterministically by top gene; yields 4 offspring",
        "D": "Random float in [0, 1]; yields 1 single offspring"
      },
      "answer": "B",
      "whyEn": "Slide 6: Crossover exchanges properties between two parents to produce TWO offspring solutions, and k-point(s) are decided using a random number generator generating integer(s) between 1 and L.",
      "hintAr": {
        "questionExplain": "السؤال بيختبر الخطوات الثلاثة العامة لعملية التزاوج (`Crossover Operation`) في `Slide 6`: إزاي بنحدد مكان نقطة أو نقاط التزاوج (`k-point(s)`) على كروموسوم طوله `L`، وكم عدد الأبناء (`Offspring`) اللي بينتجوا من كل زوج آباء؟",
        "conceptClue": "افتكر نقطتين مهمتين من `Slide 6`: أولاً، الكلمة اللي كانت متلونة بالأزرق العريض في السلايد هي عدد الحلول الناتجة من تبادل الخصائص بين أبوين (نفس عدد الآباء عشان حجم الجيل يفضل ثابت!). ثانياً، موضع القطع `k` بيتحدد بشكل عشوائي كعدد صحيح (`Integer`) في أنهي مدى يعتمد على طول الكروموسوم `L`؟",
        "watchOut": "ما تختارش إن نقطة القطع ثابتة دايماً في النص (`L/2`) ولا إنها رقم عشري — في التزاوج العام هي عدد صحيح عشوائي بين `1` و `L`!"
      },
      "explanationAr": {
        "questionExplain": "السؤال يختبر القواعد العامة لعملية التزاوج المذكورة في `Slide 6`: كيفية تحديد نقاط القطع (`k-point(s)`) لكروموسوم طوله `L` وعدد الأبناء الناتجين من كل زوج تزاوج.",
        "summary": "يتم تحديد نقطة أو نقاط التزاوج (`k-point(s)`) بواسطة مولد أرقام عشوائية (`Random Number Generator`) يولّد أعداداً صحيحة بين `1` و `L`، وينتج عن تبادل الجينات بين الأبوين **ابنان** (`Two offspring solutions`).",
        "details": [
          "الخطوة `1` في `Slide 6`: في عملية التزاوج يحدث تبادل للخصائص بين أبوين، وينتج عن ذلك بالضبط حلّان جديدان (`two offspring solutions are produced`).",
          "الخطوة `2` في `Slide 6`: يتم اختيار نقاط التزاوج (`k-point(s)`) باستخدام مولد أرقام عشوائية (`RNG`) يولّد عدداً صحيحاً (أو عدة أعداد صحيحة) في المدى بين `1` و `L`، حيث `L` هو طول الكروموسوم.",
          "الخطوة `3` في `Slide 6`: بعد تحديد نقاط `k` يتم تنفيذ تبادل قيم الجينات بناءً على استراتيجية التزاوج المختارة (أحادي النقطة، ثنائي النقطة، متعدد النقاط، إلخ).",
          "إنتاج ابنين من كل أبوين يضمن بقاء حجم الجيل (`N`) ثابتاً عبر الأجيال عندما نطبق التزاوج على `N / 2` زوج."
        ],
        "whyOthersWrong": "• الاختيار (A): غلط لأن نقطة القطع ليست ثابتة عند `L/2` بل عشوائية، وكمان التزاوج ينتج ابنين (`2`) وليس ابناً واحداً (`1`).\n• الاختيار (C): غلط لأن نقاط القطع تُختار عشوائياً وليس بناءً على جين معين، وعدد الأبناء الناتجين من الزوج هو `2` وليس `4`.\n• الاختيار (D): غلط لأن نقاط التزاوج `k-point(s)` أعداد صحيحة بين `1` و `L` (مواقع جينات) وليست كسوراً عشرية بين `0` و `1`، وينتج ابنان وليس ابناً واحداً."
      }
    },
    {
      "num": 6,
      "questionEn": "Given binary parents P1 = 01100010 and P2 = 10101100, apply Single-Point Crossover with cut point k = 2 (after the 2nd bit). What are Offspring 1 (O1) and Offspring 2 (O2)?",
      "options": {
        "A": "O1 = 01101100,  O2 = 10100010",
        "B": "O1 = 01101010,  O2 = 10100100",
        "C": "O1 = 10100010,  O2 = 01100010",
        "D": "O1 = 01001100,  O2 = 10100010"
      },
      "answer": "A",
      "whyEn": "Slide 10: Split after bit 2 → P1 = 01|100010 and P2 = 10|101100. Swapping everything beyond k = 2 gives O1 = 01+101100 = 01101100 and O2 = 10+100010 = 10100010.",
      "hintAr": {
        "questionExplain": "مسألة تطبيق مباشر على مثال `Slide 10`: معاك أبين ثنائيين طول كل واحد `8` بتات (`P1 = 01100010` و `P2 = 10101100`) ونقطة التزاوج أحادي النقطة `k = 2` (بعد البت الثاني). المطلوب إيجاد الابنين `O1` و `O2`.",
        "conceptClue": "ارسم خط قطع `|` بعد أول بتين في كل أب: كده `P1` هينقسم لـ `2` بت شمال + `6` بت يمين، و `P2` هينقسم لـ `2` بت شمال + `6` بت يمين. في التزاوج أحادي النقطة، كل ابن بياخد الجزء الشمال من أبيه زي ما هو، وياخد الجزء اليمين (الـ `6` بتات اللي بعد `k = 2`) من الأب التاني!",
        "watchOut": "ركز في آخر `3` بتات من اليمين عشان ما تخلطش بين التزاوج أحادي النقطة (تبديل الذيل كله للنهاية) وبين التزاوج ثنائي النقطة (تبديل الوسط بس)!"
      },
      "explanationAr": {
        "questionExplain": "السؤال يختبر مثال التزاوج الثنائي أحادي النقطة (`Single-Point Crossover`) الموجود بالضبط في `Slide 10`: عند تطبيق القطع بعد البت الثاني (`k = 2`) على `P1 = 01100010` و `P2 = 10101100`، ما هما الابنان الناتجان؟",
        "summary": "بتقسيم الأبوين بعد البت الثاني وتبديل كل البتات الستة الواقعة بعد `k = 2` بين الأبوين، نحصل على `O1 = 01101100` و `O2 = 10100010`.",
        "details": [
          "تقسيم `Parent 1` عند `k = 2`: الجزء الأيسر (أول بتّين) = `01`، والجزء الأيمن (البتات الستة بعد `k = 2`) = `100010`.",
          "تقسيم `Parent 2` عند `k = 2`: الجزء الأيسر (أول بتّين) = `10`، والجزء الأيمن (البتات الستة بعد `k = 2`) = `101100`.",
          "تبديل كل البيانات بعد نقطة القطع `k = 2` (`Slide 9 Step 3`): يأخذ `O1` يسار `P1` (`01`) مع يمين `P2` (`101100`) فيصبح `01101100`.",
          "وبالمثل يأخذ `O2` يسار `P2` (`10`) مع يمين `P1` (`100010`) فيصبح `10100010` — وهو مطابق حرفياً للرسم في `Slide 10` (`Two diploid for two new offspring produced`)."
        ],
        "whyOthersWrong": "• الاختيار (B): ده ناتج التزاوج **ثنائي النقطة** (`Two-Point Crossover`, `Slide 12`) عند `k₁ = 2, k₂ = 5` اللي بيبدل البتات `3, 4, 5` بس ويسيب آخر `3` بتات ثابتة، مش أحادي النقطة!\n• الاختيار (C): غلط لأن `O2` فيه هو نفسه `P1` الأصلي ولم يأخذ الجزء الأيسر `10` من `P2`، كما عكس ترتيب `O1`.\n• الاختيار (D): غلط لأن البت الثالث في `O1` تحوّل لـ `0` مع إن البت الثالث في `P2` (وفي `P1` كمان!) هو `1`."
      }
    },
    {
      "num": 7,
      "questionEn": "Apply Single-Point Binary Crossover at k = 4 (after the 4th bit) to P1 = 11010011 and P2 = 00101100. What are O1 and O2?",
      "options": {
        "A": "O1 = 11010011,  O2 = 00101100",
        "B": "O1 = 00101100,  O2 = 11010011",
        "C": "O1 = 11011100,  O2 = 00100011",
        "D": "O1 = 11001100,  O2 = 00110011"
      },
      "answer": "C",
      "whyEn": "Split after bit 4: P1 = 1101 | 0011 and P2 = 0010 | 1100. Swapping tails beyond k = 4 yields O1 = 11011100 and O2 = 00100011.",
      "hintAr": {
        "questionExplain": "مسألة تدريبية على التزاوج أحادي النقطة (`Single-Point Binary Crossover`): عندك `P1 = 11010011` و `P2 = 00101100` (طول `8` بتات) والقطع عند `k = 4` (في المنتصف بالظبط بعد البت الرابع). المطلوب تحدد الابنين `O1` و `O2`.",
        "conceptClue": "اقسم كل سلسلة نصين متساويين (أول `4` بتات على الشمال وآخر `4` بتات على اليمين). للابن الأول `O1`: خُد النص الشمال من `P1` والزق جنبه النص اليمين من `P2`. وللابن التاني `O2`: خُد النص الشمال من `P2` والزق جنبه النص اليمين من `P1`.",
        "watchOut": "انتبه عند البت الرابع بالظبط! البت الرابع تبع النص الشمال (قبل خط القطع `k = 4`) فمش بيتبدل؛ التبديل بيبدأ من البت الخامس لحد البت الثامن."
      },
      "explanationAr": {
        "questionExplain": "السؤال يختبر قدرتك العملية على تنفيذ التزاوج الثنائي أحادي النقطة (`Single-Point Crossover`) عند موضع قطع جديد `k = 4` على الزوج `P1 = 11010011` و `P2 = 00101100`.",
        "summary": "بتقسيم السلسلتين بعد البت الرابع إلى نصفين (`1101 | 0011` و `0010 | 1100`) وتبديل النصف الأيمن بينهما، ينتج `O1 = 11011100` و `O2 = 00100011`.",
        "details": [
          "تقسيم `P1 = 11010011` بعد البت الرابع (`k = 4`): الجزء الأيسر الثابت = `1101` (المواضع `1..4`)، والجزء الأيمن القابل للتبديل = `0011` (المواضع `5..8`).",
          "تقسيم `P2 = 00101100` بعد البت الرابع (`k = 4`): الجزء الأيسر الثابت = `0010` (المواضع `1..4`)، والجزء الأيمن القابل للتبديل = `1100` (المواضع `5..8`).",
          "تكوين `Offspring 1`: نحتفظ بالنصف الأيسر من `P1` (`1101`) ونضع بعده النصف الأيمن من `P2` (`1100`) فنحصل على `O1 = 11011100`.",
          "تكوين `Offspring 2`: نحتفظ بالنصف الأيسر من `P2` (`0010`) ونضع بعده النصف الأيمن من `P1` (`0011`) فنحصل على `O2 = 00100011` (لاحظ حفظ طول `L = 8` بتات بالضبط)."
        ],
        "whyOthersWrong": "• الاختيار (A): غلط لأنه أعاد الأبوين كما هما بدون أي تبديل (وكأن التزاوج لم يحدث أصلاً).\n• الاختيار (B): غلط لأنه بدّل الأبوين بالكامل (`O1 = P2` و `O2 = P1`) بدون قطع عند `k = 4`.\n• الاختيار (D): فخ القطع الخطأ! هذا الناتج ينتج لو تم القطع عند `k = 3` (`110 | 10011` و `001 | 01100`) وليس عند `k = 4`."
      }
    },
    {
      "num": 8,
      "questionEn": "In Two-Point Binary Crossover, what condition must hold for the two randomly selected points k₁ and k₂ (between 1 and L), and which parts can be swapped?",
      "options": {
        "A": "k₁ = k₂; only the single bit at k₁ gets flipped",
        "B": "k₁ + k₂ = L; only the trailing half gets swapped",
        "C": "k₁ = 1 and k₂ = L; full strings are swapped whole",
        "D": "k₁ ≠ k₂; swap middle (or swap left & right)"
      },
      "answer": "D",
      "whyEn": "Slide 11: Select two different crossover points k₁ and k₂ lying between 1 and L at random such that k₁ ≠ k₂; swap the middle parts (or alternatively, swap the left and right parts).",
      "hintAr": {
        "questionExplain": "السؤال بيختبر القواعد النظرية الثلاثة للتزاوج ثنائي النقطة (`Two-Point Crossover`) من `Slide 11`: إيه الشرط الرياضي الواجب تحققه بين النقطتين `k₁` و `k₂`، وإيه الأجزاء اللي ممكن نبدلها بين الأبوين؟",
        "conceptClue": "عشان نقدر نقسم السلسلة لثلاث أجزاء واضحة (يسار، وسط، يمين)، لازم النقطتين `k₁` و `k₂` ما يكونوش منطبقين على بعض! وبعد التقسيم لثلاث أجزاء، بنبدّل الجزء الأوسط — أو البديل المذكور في الخطوة `3` من `Slide 11` وهو تبديل الطرفين اللي بره الوسط مع بعض.",
        "watchOut": "ما تختارش شرط غير موجود زي `k₁ + k₂ = L`! الشرط الوحيد بين النقطتين العشوائيتين هو إنهما مختلفتان."
      },
      "explanationAr": {
        "questionExplain": "السؤال يختبر الشروط والخطوات الدقيقة لتقنية التزاوج الثنائي ثنائي النقطة (`Two-Point Binary Crossover`) كما وردت حرفياً في `Slide 11`، من حيث الشرط بين نقطتي القطع والأجزاء التي يمكن تبديلها.",
        "summary": "في التزاوج ثنائي النقطة نختار نقطتين عشوائيتين مختلفتين `k₁ ≠ k₂` بين `1` و `L`، ثم نبدل الأجزاء الوسطى بين السلسلتين، أو بدلاً من ذلك يمكن تبديل الأجزاء اليسرى واليمنى معاً.",
        "details": [
          "الخطوة `1` في `Slide 11`: اختيار نقطتي تزاوج عشوائيتين `k₁` و `k₂` تقعان بين `1` و `L` بشرط `k₁ ≠ k₂` حتى ينشأ مقطع أوسط غير فارغ.",
          "الخطوة `2` في `Slide 11`: يتم تبديل الجزئين الأوسطين (المحصورين بين `k₁` و `k₂`) بين الأب الأول والأب الثاني.",
          "الخطوة `3` في `Slide 11`: كخيار بديل (`Alternatively`)، يمكن تبديل الجزئين الأيسر والأيمن معاً والإبقاء على الوسط — والملاحظة الرياضية الجميلة إن الطريقتين بتطلع نفس الابنين بالظبط بس بترتيب معكوس (`O1` و `O2` يبدّلوا أسماءهم)!"
        ],
        "whyOthersWrong": "• الاختيار (A): غلط تماماً لأن لو `k₁ = k₂` لن يكون هناك نقطتان مختلفتان، كما أن قلب بت واحد هو طفرة (`Bit-flip Mutation`) وليس تزاوجاً.\n• الاختيار (B): غلط لأنه لا يوجد شرط `k₁ + k₂ = L` (في مثال `Slide 12` نفسه كان `L = 8` و `k₁ = 2, k₂ = 5` ومجموعهما `7 ≠ 8`)، ولا نبدّل النصف الأيمن فقط.\n• الاختيار (C): غلط لأن تثبيت `k₁ = 1` و `k₂ = L` وتبديل الكروموسومين كاملين لا ينتج أي توليفة جينية جديدة."
      }
    },
    {
      "num": 9,
      "questionEn": "Given P1 = 01100010 and P2 = 10101100, apply Two-Point Binary Crossover with k₁ = 2 (after bit 2) and k₂ = 5 (after bit 5) by swapping the middle parts. What are O1 and O2?",
      "options": {
        "A": "O1 = 01101100,  O2 = 10100010",
        "B": "O1 = 01101010,  O2 = 10100100",
        "C": "O1 = 01100100,  O2 = 10101010",
        "D": "O1 = 10101010,  O2 = 01100100"
      },
      "answer": "B",
      "whyEn": "Slide 12: P1 = 01 | 100 | 010 and P2 = 10 | 101 | 100. Swapping middle segments (100 ↔ 101) produces O1 = 01|101|010 = 01101010 and O2 = 10|100|100 = 10100100.",
      "hintAr": {
        "questionExplain": "مسألة تطبيق مباشر على مثال `Slide 12`: نفس الأبوين (`P1 = 01100010` و `P2 = 10101100`) لكن المرة دي بتزاوج ثنائي النقطة عند `k₁ = 2` (بعد البت الثاني) و `k₂ = 5` (بعد البت الخامس) مع تبديل الجزء الأوسط.",
        "conceptClue": "قسّم كل سلسلة لثلاث قطع بالخطوط: `2` بت يسار `|` `3` بت وسط (المواضع `3, 4, 5`) `|` `3` بت يمين (المواضع `6, 7, 8`). سيب اليسار واليمين في مكانهم بالظبط، وبدّل الـ `3` بتات اللي في النص بس بين `P1` و `P2`!",
        "watchOut": "تأكد إن آخر `3` بتات في `O1` هي نفسها آخر `3` بتات بتاعة `P1` (`010`) مش بتاعة `P2` (`100`) — لأننا بنبدل الجزء الأوسط فقط!"
      },
      "explanationAr": {
        "questionExplain": "السؤال يختبر مثال التزاوج ثنائي النقطة (`Two-Point Crossover`) الموجود حرفياً في `Slide 12` على الزوج `P1 = 01100010` و `P2 = 10101100` بنقطتي القطع `k₁ = 2` و `k₂ = 5`.",
        "summary": "بقسمة السلسلتين إلى `01 | 100 | 010` و `10 | 101 | 100` ثم تبديل الجزء الأوسط (`100` مع `101`)، نحصل على `O1 = 01101010` و `O2 = 10100100`.",
        "details": [
          "تقسيم `Parent 1 = 01100010` عند `k₁ = 2` و `k₂ = 5`: الجزء الأيسر = `01` (المواضع `1..2`)، والجزء الأوسط = `100` (المواضع `3..5`)، والجزء الأيمن = `010` (المواضع `6..8`).",
          "تقسيم `Parent 2 = 10101100` عند `k₁ = 2` و `k₂ = 5`: الجزء الأيسر = `10` (المواضع `1..2`)، والجزء الأوسط = `101` (المواضع `3..5`)، والجزء الأيمن = `100` (المواضع `6..8`).",
          "تبديل الجزء الأوسط فقط (`100` مع `101`): يأخذ `O1` يسار `P1` (`01`) + وسط `P2` (`101`) + يمين `P1` (`010`) ← `O1 = 01101010`.",
          "وبالمثل يأخذ `O2` يسار `P2` (`10`) + وسط `P1` (`100`) + يمين `P2` (`100`) ← `O2 = 10100100` — مطابق حرفياً لـ `Slide 12` (ولو بدّلنا اليسار واليمين معاً سينتج نفس الزوجين بترتيب معكوس!)."
        ],
        "whyOthersWrong": "• الاختيار (A): ده ناتج التزاوج أحادي النقطة (`Slide 10`) عند `k = 2` حيث بُدّل الذيل كله بدل الجزء الأوسط فقط.\n• الاختيار (C): غلط لأنه بدّل الجزء الأيمن (`010` مع `100`) وساب الجزء الأوسط مكانه — أي نفذ تزاوجاً أحادي النقطة عند `k = 5`!\n• الاختيار (D): غلط لأنه بدّل الجزء الأيسر (`01` مع `10`) فقط بدون تبديل الجزء الأوسط."
      }
    },
    {
      "num": 10,
      "questionEn": "In Multi-Point (n-point) Crossover with three random crossover points k₁ < k₂ < k₃ dividing each parent into 4 segments (S1 | S2 | S3 | S4), how are segments exchanged?",
      "options": {
        "A": "Alternate segments swap (S2 & S4 swap; S1 & S3 stay)",
        "B": "All four segments S1, S2, S3, and S4 swap simultaneously",
        "C": "Only segment S1 swaps while S2, S3, and S4 stay fixed",
        "D": "Segments are randomly shuffled inside each single parent"
      },
      "answer": "A",
      "whyEn": "Slide 13: In multi-point crossover, bits lying between alternate pairs of sites are swapped (Swap 1 between k₁–k₂, i.e., S2; and Swap 2 after k₃, i.e., S4).",
      "hintAr": {
        "questionExplain": "السؤال بيختبر آلية التزاوج متعدد النقاط (`Multi-Point / n-Point Crossover`) الموضحة بالرسم في `Slide 13`: لما `3` نقاط قطع `k₁ < k₂ < k₃` تقسم الكروموسوم لـ `4` قطع (`S1 | S2 | S3 | S4`)، أنهي قطع بتتبدل بين الأبوين؟",
        "conceptClue": "افتكر كلمة المفتاح في الخطوة `2` من `Slide 13`: التبديل بيحصل على القطع المتبادلة (`Alternate pairs of sites`)! يعني قطعة تثبت، واللي بعدها تتبدل، واللي بعدها تثبت، واللي بعدها تتبدل — زي نظام (ثابت | تبديل `1` | ثابت | تبديل `2`). طبّق النمط ده على `S1, S2, S3, S4`!",
        "watchOut": "لو بدّلت الـ `4` قطع كلهم هتحصل على نفس الأبوين بالظبط بس مبدولين أسماءهم! الفكرة كلها إن التبديل يكون بالتناوب (واحدة لأ وواحدة آه)."
      },
      "explanationAr": {
        "questionExplain": "السؤال يختبر القاعدة والشكل التوضيحي للتزاوج متعدد النقاط (`Multi-Point / n-Point Crossover`) في `Slide 13` عند وجود `3` نقاط قطع (`k₁, k₂, k₃`) تقسم كل أب إلى `4` مقاطع (`S1, S2, S3, S4`).",
        "summary": "في التزاوج متعدد النقاط يتم تبديل البتات الواقعة بين أزواج المواقع المتناوبة (`Alternate pairs of sites`): فتُبدّل القطعة `S2` (بين `k₁` و `k₂` — `Swap 1`) والقطعة `S4` (بعد `k₃` — `Swap 2`)، بينما تبقى `S1` و `S3` بدون تبديل.",
        "details": [
          "الخطوة `2` في `Slide 13` حرفياً: `The bits lying between alternate pairs of sites are then swapped.`",
          "في الرسم التوضيحي لـ `Slide 13`: نرى `Parent 1` و `Parent 2` مقسومين بالنقاط `k₁, k₂, k₃` إلى `4` مقاطع.",
          "النتيجة في `Offspring 1`: `[P1 من S1 | P2 من S2 | P1 من S3 | P2 من S4]` — أي حصل `Swap 1` في المقطع الثاني و `Swap 2` في المقطع الرابع.",
          "النتيجة في `Offspring 2`: `[P2 من S1 | P1 من S2 | P2 من S3 | P1 من S4]`، وهو ما يخلط الجينات على طول السلسلة بشكل أغنى من القطع الأحادي والثنائي."
        ],
        "whyOthersWrong": "• الاختيار (B): غلط لأن تبديل كل المقاطع الأربعة معاً يجعل `O1 = P2` و `O2 = P1` بدون أي دمج جديد للجينات.\n• الاختيار (C): غلط لأن تبديل `S1` فقط يختزل العملية لتزاوج أحادي النقطة عند `k₁` ويلغي دور `k₂` و `k₃`.\n• الاختيار (D): غلط لأن التزاوج متعدد النقاط يحافظ على موضع كل مقطع ويبدله فقط بين الأبوين في نفس الموقع، ولا يعيد ترتيب المقاطع عشوائياً."
      }
    },
    {
      "num": 11,
      "questionEn": "Which statement accurately describes Uniform Crossover (UX) in binary-coded Genetic Algorithms?",
      "options": {
        "A": "Fixes crossover sites uniformly at every second bit slot",
        "B": "Swaps strictly the first and last bits of both parents",
        "C": "Tosses a coin (prob p_s) at each bit to decide swapping",
        "D": "Averages the decimal values of both binary parents"
      },
      "answer": "C",
      "whyEn": "Slide 14: Uniform crossover is a more general version of multi-point crossover; at each bit position, a coin is tossed with probability p_s to decide whether the two bits are swapped or remain unaltered.",
      "hintAr": {
        "questionExplain": "السؤال بيختبر التعريف الدقيق للتزاوج المنتظم (`Uniform Crossover / UX`) كما ورد في `Slide 14`: أي وصف من الأربعة يعبر بدقة عن فكرة `UX`؟",
        "conceptClue": "افتكر الجمل الثلاثة بتاعة `Slide 14`: `UX` هو نسخة أكثر عمومية من أنهي تزاوج؟ وإزاي بنقرر التبديل عند **كل موضع بت** (`Each bit position`) باستخدام رمي عملة باحتمال `p_s`؟",
        "watchOut": "فخ لغوي شهير: كلمة `Uniform` هنا معناها إن كل بت له نفس فرصة التبديل المستقلة (`p_s`)، مش إن نقاط القطع بتتحط على مسافات متساوية ثابتة كل بتّين!"
      },
      "explanationAr": {
        "questionExplain": "السؤال يختبر التعريف المفاهيمي الدقيق لتقنية التزاوج المنتظم (`Uniform Crossover / UX`) في الخوارزميات الجينية الثنائية كما وردت في `Slide 14`، وعلاقتها بالتزاوج متعدد النقاط.",
        "summary": "التزاوج المنتظم (`UX`) هو نسخة أكثر عمومية من التزاوج متعدد النقاط، حيث يتم عند كل موضع بت في السلسلتين رمي عملة باحتمال `p_s` لتقرير ما إذا كان البتّان سيتبادلان أم يبقيان بدون تغيير.",
        "details": [
          "ينص `Slide 14` على أن `Uniform crossover is a more general version of the multi-point crossover` لأن عدد مواقع التبديل غير مقيد بنقطة أو نقطتين بل يمكن أن يحدث التبديل عند أي مجموعة جزئية من مواضع البتات.",
          "عند كل موضع بت (`Bit position`) من `1` إلى `L`، نقوم برمي عملة احتمالية باحتمال تبديل `p_s` (`Swap probability`).",
          "تبعاً لنتيجة الرمية عند كل خانة، إما يتم تبديل البتّين بين الأب الأول والأب الثاني أو يبقيان بدون تغيير (`Swapped or remain unaltered`).",
          "الميزة الكبرى لـ `UX` هي عدم وجود تحيز موضعي (`Positional bias`) — فالجينات المتباعدة أو المتجاورة لها نفس الحرية في الانتقال معاً أو الانفصال."
        ],
        "whyOthersWrong": "• الاختيار (A): فخ لفظي! كلمة `Uniform` لا تعني وضع نقاط قطع ثابتة كل بتّين، بل قرار عشوائي مستقل عند كل بت باحتمال `p_s`.\n• الاختيار (B): غلط لأن القرار يُتخذ عند كل موضع بت على طول السلسلة وليس للبت الأول والأخير فقط.\n• الاختيار (D): غلط لأن أخذ المتوسط الحسابي للأعداد العشرية أسلوب عددي (أقرب لـ `Real-coded`) وليس تزاوجاً ثنائياً منتظماً، وكمان الـ `UX` ينتج ابنين."
      }
    },
    {
      "num": 12,
      "questionEn": "Using the Slide 15 Uniform Crossover (UX) rule ('If the coin toss is 0, swap the bits between P1 and P2'), given P1 = 110001011001, P2 = 011001110101, and Coin = 100111011001, what is Offspring 1?",
      "options": {
        "A": "010001010001",
        "B": "110001011001",
        "C": "011001110101",
        "D": "111001111101"
      },
      "answer": "D",
      "whyEn": "Slide 15: Coin = 0 at positions 2, 3, 7, 10, 11 → O1 takes P2 at those positions and P1 at positions with Coin = 1 → O1 = 111001111101 (and O2 = 010001010001).",
      "hintAr": {
        "questionExplain": "مسألة تطبيقية مباشرة على مثال الـ `12` بت في `Slide 15`: معاك `P1 = 110001011001` و `P2 = 011001110101` ونتائج رمي العملة `Coin = 100111011001`، والقاعدة الصريحة هي: «لو العملة `0` بدّل البتّين بين `P1` و `P2`». المطلوب إيجاد الابن الأول `Offspring 1`.",
        "conceptClue": "اشتغلها بذكاء وسرعة خانة بخانة من اليسار لليمين: عند أي خانة فيها `Coin = 1` الابن الأول `O1` بيحتفظ ببت `P1` زي ما هو؛ وعند أي خانة فيها `Coin = 0` (المواضع `2, 3, 7, 10, 11`) بيحصل تبديل يعني `O1` بياخد بت `P2`! راقب خاصةً المواضع `3` و `7` و `10` لأن فيها بت `P1` يساوي `0` وبت `P2` يساوي `1`!",
        "watchOut": "اوعى تعكس القاعدة وتبدّل عند `1` بدل `0`، واوعى تختار سلسلة `Offspring 2` بدل `Offspring 1`!"
      },
      "explanationAr": {
        "questionExplain": "السؤال يختبر تتبعك الدقيق لمثال التزاوج المنتظم (`UX`) ذي الـ `12` بت من `Slide 15` باستخدام قاعدته المحددة: تبديل البتّين عندما تكون نتيجة رمية العملة `0` وإبقاؤهما بدون تغيير عندما تكون `1`.",
        "summary": "بتبديل البتات بين `P1` و `P2` عند المواضع التي تساوي فيها العملة `0` (المواضع `2, 3, 7, 10, 11`) وإبقاء الباقي كما هو، ينتج `Offspring 1 = 111001111101`.",
        "details": [
          "نكتب السلاسل الثلاث تحت بعضها من الموضع `1` إلى `12`: `P1 = 1 1 0 0 0 1 0 1 1 0 0 1`، و `P2 = 0 1 1 0 0 1 1 1 0 1 0 1`، و `Coin = 1 0 0 1 1 1 0 1 1 0 0 1`.",
          "المواضع التي فيها `Coin = 1` (لا تبديل ← `O1` يأخذ من `P1`): الموضع `1` (`1`)، `4` (`0`)، `5` (`0`)، `6` (`1`)، `8` (`1`)، `9` (`1`)، `12` (`1`).",
          "المواضع التي فيها `Coin = 0` (تبديل ← `O1` يأخذ من `P2`): الموضع `2` (`1`)، `3` (`1`)، `7` (`1`)، `10` (`1`)، `11` (`0`).",
          "بتجميع الخانات الـ `12` بالترتيب: `O1 = 1 1 1 0 0 1 1 1 1 1 0 1` = `111001111101` — مطابق حرفياً لـ `Slide 15` (بينما `O2 = 010001010001`)."
        ],
        "whyOthersWrong": "• الاختيار (A): فخ شهير! السلسلة `010001010001` هي `Offspring 2` وليست `Offspring 1` (السؤال طلب `Offspring 1`).\n• الاختيار (B): غلط لأن `110001011001` هي نسخة طبق الأصل من `Parent 1` بدون تنفيذ أي تبديل.\n• الاختيار (C): غلط لأن `011001110101` هي نسخة طبق الأصل من `Parent 2` بدون تنفيذ أي تبديل."
      }
    },
    {
      "num": 13,
      "questionEn": "In Uniform Crossover with a randomly generated binary Crossover Mask of length L, how are Offspring 1 (O1) and Offspring 2 (O2) formed?",
      "options": {
        "A": "O1 applies bitwise AND with mask; O2 applies bitwise OR",
        "B": "O1: 1→P1, 0→P2; O2 reverses (1→P2, 0→P1)",
        "C": "Both O1 and O2 take P1 on 1 and force zero on 0",
        "D": "Mask bits specify how far each parent shifts rightward"
      },
      "answer": "B",
      "whyEn": "Slides 16–17: For Offspring 1, a 1 in the mask copies from Parent 1 and a 0 copies from Parent 2; the reverse is followed to create Offspring 2 (1 → Parent 2, 0 → Parent 1).",
      "hintAr": {
        "questionExplain": "السؤال بيختبر قاعدة التزاوج المنتظم باستخدام قناع التزاوج الثنائي (`Uniform Crossover with Crossover Mask`) من `Slides 16–17`: إزاي القناع بيحدد مصدر كل جين في الابن الأول `O1` وفي الابن التاني `O2`؟",
        "conceptClue": "القناع الثنائي شغال زي «مفتاح اختيار» (`Selector`) مش عملية ضرب منطقي! للابن الأول `O1`: لما القناع يقول `1` بننسخ الجين المقابل من أنهي أب، ولما يقول `0` بننسخه من أنهي أب؟ وافتكر الجملة الأخيرة في `Slide 16` عن كيفية تكوين الابن التاني: «يُتبع العكس» (`The reverse is followed`).",
        "watchOut": "ما تخلطش بين القناع في التزاوج وبين الـ `Bitmask` في البرمجة اللي بيعمل `AND` ويصفّر الخانات! هنا الـ `0` مش بيصفّر البت، ده بيختار البت من الأب التاني!"
      },
      "explanationAr": {
        "questionExplain": "السؤال يختبر القواعد الصريحة لآلية التزاوج المنتظم باستخدام قناع التزاوج (`Crossover Mask`) المذكورة في `Slides 16–17` لتكوين كل من `Offspring 1` و `Offspring 2`.",
        "summary": "في التزاوج المنتظم بقناع التزاوج: لتكوين `O1` ننسخ الجين من `P1` حيثما يوجد `1` في القناع ومن `P2` حيثما يوجد `0`؛ ولتكوين `O2` نعكس القاعدة فننسخ من `P2` عند `1` ومن `P1` عند `0`.",
        "details": [
          "ينص `Slide 16` على توليد قناع ثنائي عشوائي (`Random binary crossover mask`) بنفس طول الكروموسوم `L`.",
          "قاعدة الابن الأول (`Offspring 1`, `Slide 17`): `When there is a 1 in the mask, the gene is copied from Parent 1 else from Parent 2.`",
          "قاعدة الابن الثاني (`Offspring 2`, `Slide 17`): `When there is a 1 in the mask, the gene is copied from Parent 2 else from Parent 1` (أي عكس القاعدة الأولى تماماً).",
          "هذه الخاصية العكسية تضمن حفظ جميع الجينات من الأبوين دون فقدان أي بت (أي بت يذهب من `P1` إلى `O1` يذهب مقابله من `P2` إلى `O2` والعكس صحيح)."
        ],
        "whyOthersWrong": "• الاختيار (A): غلط لأن القناع يعمل كأداة اختيار بين الأبوين ولا يقوم بعمليات `AND` أو `OR` منطقية مع قيم البتات.\n• الاختيار (C): غلط لأن وجود `0` في القناع لا يُجبر بت الابن على أن يصبح `0` بل ينسخ قيمة الجين من الأب الثاني (وقد تكون `1` أو `0`)، كما أن قاعدة `O2` عكس `O1`.\n• الاختيار (D): غلط تماماً؛ القناع لا يدوّر البتات (`Rotation`) بل يختار مصدر النسخ عند نفس الموضع."
      }
    },
    {
      "num": 14,
      "questionEn": "Given P1 = 11000101, P2 = 01100111, and binary Crossover Mask = 10011101, what are Offspring 1 (O1) and Offspring 2 (O2)?",
      "options": {
        "A": "O1 = 11100111,  O2 = 01000101",
        "B": "O1 = 01000101,  O2 = 11100111",
        "C": "O1 = 10000101,  O2 = 01100111",
        "D": "O1 = 11000101,  O2 = 01100111"
      },
      "answer": "A",
      "whyEn": "Slide 17: With Mask = 10011101, O1 copies P1 at mask=1 (positions 1,4,5,6,8) and P2 at mask=0 (positions 2,3,7) → O1 = 11100111; O2 reverses this → O2 = 01000101.",
      "hintAr": {
        "questionExplain": "مسألة تطبيق مباشر على مثال الـ `8` بتات في `Slide 17`: معاك `P1 = 11000101` و `P2 = 01100111` والقناع `Mask = 10011101`. المطلوب إيجاد الابنين `O1` و `O2`.",
        "conceptClue": "حط السلاسل التلاتة فوق بعض وطبق قاعدة `Slide 17` على أول خانة على اليسار فوراً عشان تحسم نصف الاختيارات في ثانية: في الموضع `1` القناع يساوي `1`، إذن `O1` ياخد بت `P1` و `O2` ياخد بت `P2`! وبعدين كمل بنفس النظام عند المواضع `2, 3, 7` (حيث القناع `0`: `O1` ياخد من `P2` و `O2` ياخد من `P1`).",
        "watchOut": "احذر من تبديل `O1` مكان `O2`! دايماً شيك على البت الأول (حيث `Mask = 1`): `O1` لازم يبدأ بنفس بداية `P1` مش `P2`."
      },
      "explanationAr": {
        "questionExplain": "السؤال يختبر مثال التزاوج المنتظم باستخدام القناع الثنائي (`Crossover Mask`) الموجود حرفياً في `Slide 17` على `P1 = 11000101` و `P2 = 01100111` و `Mask = 10011101`.",
        "summary": "بتطبيق قاعدة القناع (`O1`: عند `1` ننسخ من `P1` وعند `0` من `P2`، والعكس لـ `O2`) على المواضع الثمانية، ينتج `O1 = 11100111` و `O2 = 01000101`.",
        "details": [
          "مقارنة المواضع من `1` إلى `8` — `Mask = 1 0 0 1 1 1 0 1`، و `P1 = 1 1 0 0 0 1 0 1`، و `P2 = 0 1 1 0 0 1 1 1`.",
          "حساب `O1` (`1 → P1`, `0 → P2`): موضع `1` (`P1=1`)، موضع `2` (`P2=1`)، موضع `3` (`P2=1`)، موضع `4` (`P1=0`)، موضع `5` (`P1=0`)، موضع `6` (`P1=1`)، موضع `7` (`P2=1`)، موضع `8` (`P1=1`) ← `11100111`.",
          "حساب `O2` (`1 → P2`, `0 → P1`): موضع `1` (`P2=0`)، موضع `2` (`P1=1`)، موضع `3` (`P1=0`)، موضع `4` (`P2=0`)، موضع `5` (`P2=0`)، موضع `6` (`P2=1`)، موضع `7` (`P1=0`)، موضع `8` (`P2=1`) ← `01000101`.",
          "تأكد سريع: في كل موضع، مجموع بتات `(O1, O2)` يساوي نفس بتات `(P1, P2)` بدون زيادة أو نقصان."
        ],
        "whyOthersWrong": "• الاختيار (B): غلط لأنه عكس `O1` و `O2` (اعتبر إن `Mask = 1` ينسخ من `P2` لـ `O1`، وهو عكس قاعدة `Slides 16–17`).\n• الاختيار (C): فخ عملية `Bitwise AND`! السلسلة `10000101` هي ناتج `P1 AND Mask`، وهو تطبيق خاطئ تماماً لفكرة قناع التزاوج.\n• الاختيار (D): غلط لأنه أعاد `P1` و `P2` الأصليين كما هما بدون أي نسخ متبادل عند أصفار القناع."
      }
    },
    {
      "num": 15,
      "questionEn": "Given P1 = 10110010, P2 = 01001101, and Crossover Mask = 11001010, what is Offspring 2 (O2) using the lecture rule (for O2: 1 → copy from P2, 0 → copy from P1)?",
      "options": {
        "A": "10000111",
        "B": "10110010",
        "C": "01111000",
        "D": "01001101"
      },
      "answer": "C",
      "whyEn": "For O2 (1 → P2, 0 → P1): pos1(1→P2=0), pos2(1→P2=1), pos3(0→P1=1), pos4(0→P1=1), pos5(1→P2=1), pos6(0→P1=0), pos7(1→P2=0), pos8(0→P1=0) → O2 = 01111000.",
      "hintAr": {
        "questionExplain": "مسألة جديدة على التزاوج المنتظم بالقناع الثنائي: معاك `P1 = 10110010` و `P2 = 01001101` والقناع `Mask = 11001010`، والمطلوب إيجاد **الابن الثاني** (`Offspring 2`) تحديداً باستخدام القاعدة المعكوسة (`1 → P2` و `0 → P1`).",
        "conceptClue": "اكتب السلاسل التلاتة فوق بعض وخليك مركز إن المطلوب هو `O2` مش `O1`! يعني في أي خانة فيها `Mask = 1` (المواضع `1, 2, 5, 7`) انسخ من `P2`، وفي أي خانة فيها `Mask = 0` (المواضع `3, 4, 6, 8`) انسخ من `P1`. جرب أول أربع خانات هتلاقى الإجابة بتتحدد بوضوح تام!",
        "watchOut": "الفخ الأكبر هنا هو التسرع وحساب `Offspring 1` بالعادة بدل `Offspring 2` — اقرأ السؤال تاني واتأكد إنك شغال بالقاعدة العكسية للابن الثاني!"
      },
      "explanationAr": {
        "questionExplain": "السؤال يختبر مهارتك في تطبيق قاعدة الابن الثاني (`Offspring 2`) لتقنية `Uniform Crossover with Mask` على مسألة جديدة (`P1 = 10110010` و `P2 = 01001101` و `Mask = 11001010`).",
        "summary": "بتطبيق قاعدة `O2` (`1` في القناع ينسخ من `P2`، و `0` في القناع ينسخ من `P1`) خانةً بخانة على السلاسل الثلاث، نحصل على `O2 = 01111000`.",
        "details": [
          "نرتب الخانات من `1` إلى `8`: `P1 = 1 0 1 1 0 0 1 0`، و `P2 = 0 1 0 0 1 1 0 1`، و `Mask = 1 1 0 0 1 0 1 0`.",
          "الخانات الأربع الأولى لـ `O2`: موضع `1` (`Mask=1 → P2=0`)، موضع `2` (`Mask=1 → P2=1`)، موضع `3` (`Mask=0 → P1=1`)، موضع `4` (`Mask=0 → P1=1`) ← `0111`.",
          "الخانات الأربع الأخيرة لـ `O2`: موضع `5` (`Mask=1 → P2=1`)، موضع `6` (`Mask=0 → P1=0`)، موضع `7` (`Mask=1 → P2=0`)، موضع `8` (`Mask=0 → P1=0`) ← `1000`.",
          "إذن السلسلة الكاملة للابن الثاني هي `O2 = 01111000` (وللمراجعة، يكون الابن الأول `O1 = 10000111`، ولاحظ أن `O1` و `O2` متكاملان عند كل خانة لأن `P1` و `P2` متكاملان!)."
        ],
        "whyOthersWrong": "• الاختيار (A): فخ محكم! السلسلة `10000111` هي `Offspring 1` (`1 → P1`, `0 → P2`) وليست `Offspring 2` المطلوبة في السؤال.\n• الاختيار (B): غلط لأن `10110010` هو `Parent 1` نفسه بدون أي تزاوج.\n• الاختيار (D): غلط لأن `01001101` هو `Parent 2` نفسه بدون أي تزاوج."
      }
    },
    {
      "num": 16,
      "questionEn": "When standard single-point binary crossover is applied after the 5th gene to TSP order-coded parents ABCDEFGH and HGFEDCBA, it yields ABCDECBA and HGFEDFGH. Why are these offspring rejected?",
      "options": {
        "A": "Their chromosome length expanded from 8 to 10 cities",
        "B": "They are exact clones of the original parent tours",
        "C": "Alphabetical city order is mandatory in every TSP tour",
        "D": "Invalid tours with duplicate and missing cities"
      },
      "answer": "D",
      "whyEn": "Slide 43: Binary crossover is not applicable to Order-coded GAs because ABCDECBA repeats A, B, C (missing F, G, H) and HGFEDFGH repeats F, G, H (missing A, B, C), making them invalid chromosomes.",
      "hintAr": {
        "questionExplain": "السؤال بيختبر المثال المضاد الشهير في `Slide 43` على مسألة البائع المتجول (`TSP`): لما طبقنا التزاوج الثنائي أحادي النقطة على `ABCDEFGH` و `HGFEDCBA` طلع `ABCDECBA` و `HGFEDFGH`. ليه الابنين دول مرفوضين؟",
        "conceptClue": "بص بعينك في حروف الابن الأول `A B C D E C B A`: كم مرة ظهر حرف `A` أو `B` أو `C`؟ وفين راحت الحروف `F` و `G` و `H`؟ وافتكر شرط التشفير الترتيبي (`Order-coded / Permutation`) في مسألة `TSP`: كل مدينة لازم تُزار بالظبط كم مرة؟",
        "watchOut": "عدّ حروف `ABCDECBA` كويس — طولهم لسه `8` زي ما هو ومش متطابقين مع الآباء! المشكلة الحقيقية هي كسر شرط التبديلة الصحيحة."
      },
      "explanationAr": {
        "questionExplain": "السؤال يختبر سبب عدم صلاحية التزاوج الثنائي (`Binary Crossover`) في الخوارزميات الجينية ذات التشفير الترتيبي (`Order-coded GAs`) باستخدام مثال `TSP` الوارد في `Slide 43`.",
        "summary": "يُرفض الابنان `ABCDECBA` و `HGFEDFGH` لأنهما كروموسومان غير صالحين (`Invalid chromosomes`) يخالفان شرط التبديلة؛ إذ يحتوي كل منهما على مدن مكررة ويغفل مدناً أخرى بالكامل.",
        "details": [
          "في مسألة البائع المتجول (`TSP`)، يمثل الكروموسوم مساراً يمر بجميع المدن الثمانية `{A, B, C, D, E, F, G, H}` مرة واحدة بالضبط لكل مدينة.",
          "بفحص `Offspring 1 = A B C D E C B A`: نلاحظ تكرار المدن `A` و `B` و `C` مرتين، واختفاء المدن `F` و `G` و `H` نهائياً!",
          "وبفحص `Offspring 2 = H G F E D F G H`: نلاحظ تكرار المدن `F` و `G` و `H` مرتين، واختفاء المدن `A` و `B` و `C` نهائياً!",
          "لذلك يقرر `Slide 43` قاعدة حاسمة: `Any binary crossover techniques are not applicable to Order-coded GAs`، ويجب استخدام تقنيات تزاوج ترتيبي مخصصة."
        ],
        "whyOthersWrong": "• الاختيار (A): غلط لأن طول كل من `ABCDECBA` و `HGFEDFGH` لا يزال `8` جينات ولم يتغير إلى `10`.\n• الاختيار (B): غلط لأن الابنين مختلفان تماماً عن `ABCDEFGH` و `HGFEDCBA`.\n• الاختيار (C): غلط لأن الترتيب الأبجدي ليس شرطاً في `TSP` (فالأب التاني `HGFEDCBA` عكس الأبجدي ومع ذلك هو حل صالح تماماً!)؛ الشرط هو عدم التكرار وعدم النقصان."
      }
    },
    {
      "num": 17,
      "questionEn": "According to Slide 43, why are Real-coded crossover techniques ALSO not applicable to Order-coded GAs?",
      "options": {
        "A": "Order-coded chromosomes only allow binary 0/1 symbols",
        "B": "Order matters; real crossover outputs continuous numbers",
        "C": "Real-coded crossover requires chromosome length L > 100",
        "D": "Real-coded crossover cannot generate two child vectors"
      },
      "answer": "B",
      "whyEn": "Slide 43: 'Since sequence of gene values are important, Real-coded crossover techniques, which are to produce real number from two given real numbers are also not applicable to Order-coded GAs.'",
      "hintAr": {
        "questionExplain": "السؤال بيختبر النقطة النظرية الثانية في أسفل `Slide 43`: بعد ما عرفنا ليه التزاوج الثنائي ما ينفعش لـ `Order-coded GAs`، إيه السبب اللي بيخلي تقنيات التزاوج الحقيقي (`Real-coded Crossover`) هي كمان غير صالحة لـ `Order-coded GAs`؟",
        "conceptClue": "قارن بين طبيعة اللي بيتعالج في كل نوع: تقنيات `Real-coded crossover` شغلتها تعمل حسابات رياضية تطلع أرقام حقيقية (`Real numbers`) من رقمين حقيقيين، بينما في `Order-coded GAs` (زي ترتيب المدن `A, B, C...`) إيه الحاجة الجوهرية المهمة في الكروموسوم؟",
        "watchOut": "ما تختارش إن `Order-coded` فيها أصفار وآحاد بس! الأصفار والآحاد دي بتاعة `Binary-coded`، أما `Order-coded` ففيها رموز أو مدن يهمنا **تسلسلها** (`Sequence`)."
      },
      "explanationAr": {
        "questionExplain": "السؤال يختبر التعليل النظري المذكور في أسفل `Slide 43` لعدم إمكانية تطبيق تقنيات التزاوج الحقيقي (`Real-coded Crossover`) على الخوارزميات الجينية ذات التشفير الترتيبي (`Order-coded GAs`).",
        "summary": "لا تصلح تقنيات التزاوج الحقيقي للخوارزميات الترتيبية لأن المهم في `Order-coded GAs` هو **تسلسل وترتيب** قيم الجينات (`Sequence of gene values`)، بينما تقنيات `Real-coded` مصممة لإنتاج رقم حقيقي جديد من رقمين حقيقيين.",
        "details": [
          "النص الحرفي في `Slide 43`: `Since, sequence of gene values are important, Real-coded crossover techniques, which are to produce real number from two given real numbers are also not applicable to Order-coded GAs.`",
          "في المسائل الحقيقية (`Real-coded`) يكون كل جين عدداً حقيقياً متصلاً (مثل وزن أو درجة حرارة)، والتزاوج الحقيقي يحسب قيماً وسطية أو تركيبات خطية لإنتاج أرقام حقيقية جديدة.",
          "أما في المسائل الترتيبية (`Order-coded`) مثل `TSP` أو الجدولة، فالجينات عبارة عن معرّفات منفصلة (مدن أو مهام) ولا معنى لأخذ متوسط حسابي بين مدينة `C` ومدينة `F` — بل المهم هو ترتيب ظهورها دون تكرار."
        ],
        "whyOthersWrong": "• الاختيار (A): غلط لأن السلاسل المكونة من `0` و `1` فقط تخص `Binary-coded GAs` وليست `Order-coded GAs`.\n• الاختيار (C): غلط تماماً؛ لا يوجد أي شرط لطول كروموسوم أكبر من `100` في التزاوج الحقيقي.\n• الاختيار (D): غلط لأن التزاوج الحقيقي ينتج أبناءً (عادةً ابنين) مثل باقي أنواع التزاوج، لكن المشكلة في نوع البيانات والاعتماد على التسلسل."
      }
    },
    {
      "num": 18,
      "questionEn": "Apply Single-Point Order Crossover (Slide 45–46) to P1 = A C D E B F G H J I and P2 = E D C J I H B A F G with crossover point K = 4 (after the 4th element). What are C1 and C2?",
      "options": {
        "A": "C1 = A C D E J I H B F G,  C2 = E D C J A B F G H I",
        "B": "C1 = A C D E I H B A F G,  C2 = E D C J B F G H J I",
        "C": "C1 = A C D E B F G H I J,  C2 = E D C J A B C D F G",
        "D": "C1 = E D C J B F G I H A,  C2 = A C D E I H B F G J"
      },
      "answer": "A",
      "whyEn": "Slide 46: C1 keeps left of P1 (A C D E) and appends unseen genes from P2 in order (J I H B F G) → A C D E J I H B F G; C2 keeps left of P2 (E D C J) and appends unseen genes from P1 in order (A B F G H I) → E D C J A B F G H I.",
      "hintAr": {
        "questionExplain": "مسألة تطبيق مباشر على مثال التزاوج الترتيبي أحادي النقطة في `Slide 46`: معاك `P1 = A C D E B F G H J I` و `P2 = E D C J I H B A F G` والقطع بعد العنصر الرابع (`K = 4`). المطلوب إيجاد الابنين `C1` و `C2`.",
        "conceptClue": "طبّق خطوات `Slide 45` بدقة: أولاً `C1` ياخد أول `4` عناصر من `P1` زي ما هم (`A C D E`). ثانياً عشان تملأ الـ `6` خانات اليمين في `C1`، امسح `P2` من **أول حرف لآخر حرف** واشطب أي حرف موجود في `{A, C, D, E}` — شوف أنهي حرف هيظهر الأول بعد ما تشطب `E, D, C`! نفس الكلام لـ `C2` (يسار `P2` ثم مسح `P1` من أوله).",
        "watchOut": "الفخين الكلاسيكيين هنا: (1) نسخ يمين `P2` زي ما هو فينتج تكرار (كروموسوم غير صالح)، أو (2) البدء في مسح `P2` من بعد خط القطع `K` فتنسى حرف مهم كان موجود في يسار `P2` ومش موجود في يسار `P1`!"
      },
      "explanationAr": {
        "questionExplain": "السؤال يختبر تطبيقك الكامل لخوارزمية التزاوج الترتيبي أحادي النقطة (`Single-Point Order Crossover`) على المثال الرسمي في `Slide 46` (`L = 10`، `K = 4`).",
        "summary": "بنسخ الجزء الأيسر من `P1` إلى `C1` وإكماله من `P2` بالترتيب دون تكرار، وتكرار نفس الإجراء لـ `C2` من `P1`، نحصل على `C1 = A C D E J I H B F G` و `C2 = E D C J A B F G H I`.",
        "details": [
          "تكوين `C1` — الخطوة `1`: نسخ أول `4` عناصر من `P1` ← `A C D E`.",
          "تكوين `C1` — الخطوة `2`: مسح `P2 = E D C J I H B A F G` من البداية مع استبعاد `{A, C, D, E}`: نشطب `E, D, C`، نأخذ `J, I, H, B`، نشطب `A`، نأخذ `F, G` ← يتبقى `J I H B F G`، فيصبح `C1 = A C D E J I H B F G`.",
          "تكوين `C2` — الخطوة `1`: نسخ أول `4` عناصر من `P2` ← `E D C J`.",
          "تكوين `C2` — الخطوة `2`: مسح `P1 = A C D E B F G H J I` من البداية مع استبعاد `{E, D, C, J}`: نأخذ `A`، نشطب `C, D, E`، نأخذ `B, F, G, H`، نشطب `J`، نأخذ `I` ← يتبقى `A B F G H I`، فيصبح `C2 = E D C J A B F G H I` — مطابق حرفياً لـ `Slide 46`."
        ],
        "whyOthersWrong": "• الاختيار (B): فخ التزاوج الثنائي الساذج! نسخ الذيلين مباشرة فأنتج `A` مكررة في `C1` و `J` مكررة في `C2` (كروموسومات غير صالحة!).\n• الاختيار (C): غلط لأن `C1` هنا رتب الباقي أبجدياً بدل ترتيب `P2` (وأعاد `P1` تقريباً)، كما أن `C2` فيه `C` و `D` مكررتان.\n• الاختيار (D): فخ ذكي جداً! هذه الإجابة هي ناتج التزاوج الترتيبي **ثنائي النقطة** (`Two-Point Order Crossover`, `Slide 48`) وليست أحادي النقطة!"
      }
    },
    {
      "num": 19,
      "questionEn": "Apply Two-Point Order Crossover (Slide 47–48) to P1 = A C D E B F G H J I and P2 = E D C J I H B A F G with K₁ = 4 (after 4th gene) and K₂ = 7 (after 7th gene). What are C1 and C2?",
      "options": {
        "A": "C1 = A C D E J I H B F G,  C2 = E D C J A B F G H I",
        "B": "C1 = A C D E I H B H J I,  C2 = E D C J B F G A F G",
        "C": "C1 = E D C J B F G I H A,  C2 = A C D E I H B F G J",
        "D": "C1 = E D C J I H B A F G,  C2 = A C D E B F G H J I"
      },
      "answer": "C",
      "whyEn": "Slide 48: C1 keeps P1's middle (B F G) in slots 5–7 and fills remaining slots (1–4, 8–10) from P2 skipping {B,F,G} → E D C J | B F G | I H A. C2 keeps P2's middle (I H B) in slots 5–7 and fills remaining from P1 skipping {I,H,B} → A C D E | I H B | F G J.",
      "hintAr": {
        "questionExplain": "مسألة تطبيق مباشر على مثال التزاوج الترتيبي ثنائي النقطة في `Slide 48`: معاك نفس الأبوين `P1 = A C D E B F G H J I` و `P2 = E D C J I H B A F G` مع `K₁ = 4` و `K₂ = 7`. المطلوب إيجاد الابنين `C1` و `C2`.",
        "conceptClue": "طبّق خطوات `Slide 47` بالترتيب: أولاً ثبّت الجزء الأوسط (المواضع `5, 6, 7`) من `P1` في نفس مواضعه داخل `C1`، والجزء الأوسط من `P2` في نفس مواضعه داخل `C2`. ثانياً لملء الخانات الفاضية السبعة في `C1` (أول `4` خانات ثم آخر `3` خانات)، امسح `P2` من أقصى اليسار لليمين واشطب العناصر الثلاثة اللي اتثبتت في الوسط!",
        "watchOut": "تذكر إن في `Two-point order crossover` (`Slide 48`)، الابن `C1` بيحتفظ بـ **الوسط** بتاع `P1` (`B F G`) في مكانه وياخد اليسار واليمين من `P2` — مش العكس زي التزاوج الثنائي اللي بيبدل الوسط!"
      },
      "explanationAr": {
        "questionExplain": "السؤال يختبر التطبيق الدقيق لخوارزمية التزاوج الترتيبي ثنائي النقطة (`Two-Point Order Crossover`) على المثال الرسمي في `Slide 48` (`L = 10`، `K₁ = 4`، `K₂ = 7`).",
        "summary": "بتثبيت وسط `P1` (`B F G`) في المواضع `5–7` من `C1` وملء باقي الخانات من `P2` دون تكرار، وتثبيت وسط `P2` (`I H B`) في المواضع `5–7` من `C2` وملء باقي الخانات من `P1`، نحصل على `C1 = E D C J B F G I H A` و `C2 = A C D E I H B F G J`.",
        "details": [
          "الخطوة `1` — تثبيت الوسط في نفس المواضع (`5, 6, 7`): `C1 = _ _ _ _ | B F G | _ _ _`، و `C2 = _ _ _ _ | I H B | _ _ _`.",
          "الخطوة `2` — إكمال `C1` بمسح `P2 = E D C J I H B A F G` من اليسار لليمين مع حذف `{B, F, G}`: العناصر المتبقية بالترتيب هي `E, D, C, J, I, H, A` (`7` عناصر). نضع أول `4` على اليسار (`E D C J`) وآخر `3` على اليمين (`I H A`) ← `C1 = E D C J B F G I H A`.",
          "الخطوة `3` — إكمال `C2` بمسح `P1 = A C D E B F G H J I` من اليسار لليمين مع حذف `{I, H, B}`: العناصر المتبقية بالترتيب هي `A, C, D, E, F, G, J` (`7` عناصر). نضع أول `4` على اليسار (`A C D E`) وآخر `3` على اليمين (`F G J`) ← `C2 = A C D E I H B F G J`.",
          "تحقق فوري: كل من `C1` و `C2` يحتوي على جميع الحروف العشرة `{A..J}` مرة واحدة فقط — ومطابق تماماً لـ `Slide 48`."
        ],
        "whyOthersWrong": "• الاختيار (A): غلط لأنه ناتج التزاوج الترتيبي **أحادي النقطة** (`Slide 46`) عند `K = 4` وليس ثنائي النقطة.\n• الاختيار (B): فخ التبديل الثنائي الساذج للوسط! فيه `H` و `I` مكررتان في `C1` و `F` و `G` مكررتان في `C2` (كروموسومات غير صالحة).\n• الاختيار (D): غلط لأنه مجرد تبديل كامل للأبوين (`C1 = P2` و `C2 = P1`) بدون أي عملية تزاوج."
      }
    },
    {
      "num": 20,
      "questionEn": "Apply Single-Point Order Crossover with cut point K = 3 (after the 3rd city) to 6-city TSP parents P1 = B D F A C E and P2 = D C B E F A. What is the resulting valid child C1?",
      "options": {
        "A": "B D F E F A",
        "B": "B D F A C E",
        "C": "B D F A E C",
        "D": "B D F C E A"
      },
      "answer": "D",
      "whyEn": "Left schema of P1 (first 3 cities) = B D F. Scanning P2 (D C B E F A) from left to right and skipping {B, D, F} yields C, E, A → C1 = B D F C E A.",
      "hintAr": {
        "questionExplain": "مسألة امتحان عملية جديدة على التزاوج الترتيبي أحادي النقطة (`Single-Point Order Crossover`): معاك أبوين لـ `6` مدن (`P1 = B D F A C E` و `P2 = D C B E F A`) ونقطة القطع `K = 3` (بعد المدينة الثالثة). المطلوب إيجاد الابن الأول الصالح `C1`.",
        "conceptClue": "امشِ على القاعدة في ثانيتين: أول `3` مدن في `C1` هم نفسهم أول `3` مدن في `P1` (`B D F`). دلوقتي اقرأ `P2` حرف حرف من أقصى الشمال لليمين (`D, C, B, E, F, A`)، وكل ما تقابل حرف موجود بالفعل في `{B, D, F}` اشطبه، واكتب الحروف التلاتة اللي فاضلة **بنفس ترتيب ظهورها** في `P2`!",
        "watchOut": "انتبه لفخين: أولاً ما تنسخش آخر `3` حروف من `P2` زي ما هم وإلا هيتكرر حرف `F`! ثانياً ما ترتبش الحروف التلاتة المتبقية أبجدياً (`A C E`) — لازم يفضلوا بنفس ترتيب ظهورهم في `P2`!"
      },
      "explanationAr": {
        "questionExplain": "السؤال يختبر قدرتك على تطبيق خوارزمية التزاوج الترتيبي أحادي النقطة (`Single-Point Order Crossover`, `Slide 45`) على مثال `TSP` جديد مكون من `6` مدن (`P1 = B D F A C E` و `P2 = D C B E F A`، `K = 3`).",
        "summary": "بنسخ الجزء الأيسر من `P1` (`B D F`) ثم مسح `P2` من اليسار لليمين واستبعاد `{B, D, F}` نحصل على الترتيب المتبقي `C E A`، فيكون الابن الأول الصالح `C1 = B D F C E A`.",
        "details": [
          "الخطوة `1` — نسخ الجزء الأيسر (`Left schema`) من `P1` حتى `K = 3`: أول `3` مدن في `C1` هي `B D F`.",
          "الخطوة `2` — مسح `P2 = D C B E F A` من أول عنصر لآخر عنصر مع استبعاد `{B, D, F}`: نشطب `D` (موجود)، نأخذ `C`، نشطب `B` (موجود)، نأخذ `E`، نشطب `F` (موجود)، نأخذ `A`.",
          "الخطوة `3` — ضم الجزء الأيمن `C E A` بعد الجزء الأيسر `B D F`: ينتج `C1 = B D F C E A`.",
          "فحص الصلاحية: يحتوي `C1` على المدن الست `{A, B, C, D, E, F}` مرة واحدة لكل مدينة بدون أي تكرار أو نقصان (وللمعلومية يكون `C2 = D C B F A E`)."
        ],
        "whyOthersWrong": "• الاختيار (A): غلط فادح! هذا ناتج التزاوج الثنائي الساذج (نسخ آخر `3` حروف من `P2`) فنتج كروموسوم غير صالح يكرر `F` مرتين ويفتقد المدينة `C`.\n• الاختيار (B): غلط لأنه أعاد `P1` نفسه (أو رتب الحروف المتبقية أبجدياً `A C E` بدل اتباع ترتيب ظهورها في `P2`).\n• الاختيار (C): غلط لأن ترتيب `A E C` عكس ترتيب ظهور `C, E, A` في `P2` (`D C B E F A`)."
      }
    }
  ],
  "problems": [
    {
      "id": "ail6-p1",
      "kind": "notebook",
      "slideRef": "Lecture 06 · Slides 9–10",
      "shortLabelAr": "التزاوج أحادي النقطة الثنائي",
      "titleEn": "Problem 1: Single-Point Binary Crossover (L = 8, k = 2)",
      "titleAr": "المسألة 1: التزاوج الثنائي أحادي النقطة (Single-Point Crossover)",
      "givenEn": "Binary parents of length L = 8: P1 = 01100010 and P2 = 10101100. Randomly selected crossover point is k = 2 (after the 2nd bit).",
      "requiredEn": "Apply Single-Point Binary Crossover at k = 2 to generate Offspring 1 (O1) and Offspring 2 (O2).",
      "formulas": [
        {
          "labelEn": "Single-Point Split & Tail Swap (k = 2)",
          "math": "O1 = P1[1..k] + P2[k+1..L],      O2 = P2[1..k] + P1[k+1..L]",
          "latex": "O_1 = P_1[1..k] \\parallel P_2[k+1..L], \\qquad O_2 = P_2[1..k] \\parallel P_1[k+1..L]",
          "noteAr": "نُبقي الجزء الأيسر (أول `k` بت) كما هو ونبدّل كل البتات بعد الموضع `k`."
        }
      ],
      "examSteps": [
        {
          "titleEn": "Step 1: Split Both Parents After Bit k = 2",
          "textEn": "Draw the cut line after the 2nd bit:",
          "math": "P1 = 01 | 100010       P2 = 10 | 101100",
          "latex": "P_1 = 01 \\mid 100010, \\qquad P_2 = 10 \\mid 101100"
        },
        {
          "titleEn": "Step 2: Swap All Bits Beyond k = 2",
          "textEn": "Attach P2's tail to P1's head for O1, and P1's tail to P2's head for O2:",
          "math": "O1 = 01 + 101100 = 01101100       O2 = 10 + 100010 = 10100010",
          "latex": "O_1 = 01101100, \\qquad O_2 = 10100010"
        }
      ],
      "finalAnswerEn": "O1 = 01101100,  O2 = 10100010",
      "finalAnswerAr": "الابن الأول `O1 = 01101100` والابن الثاني `O2 = 10100010`.",
      "explanationAr": {
        "overview": "أبسط أنواع التزاوج الثنائي: نختار نقطة قطع واحدة `k` بين `1` و `L` ونبدّل الذيلين بالكامل بعد `k`.",
        "steps": [
          "قسّم `P1 = 01 | 100010` و `P2 = 10 | 101100` بعد البت الثاني.",
          "بدّل الذيلين فينتج `O1 = 01101100` و `O2 = 10100010`."
        ],
        "examTip": "تأكد دائماً إن طول كل ابن يظل مساوياً لطول الأب (`L = 8`) ومجموع الآحاد في الابنين يساوي مجموع الآحاد في الأبوين!"
      }
    },
    {
      "id": "ail6-p2",
      "kind": "notebook",
      "slideRef": "Lecture 06 · Slides 11–12",
      "shortLabelAr": "التزاوج ثنائي النقطة الثنائي",
      "titleEn": "Problem 2: Two-Point Binary Crossover (L = 8, k₁ = 2, k₂ = 5)",
      "titleAr": "المسألة 2: التزاوج الثنائي ذو النقطتين (Two-Point Crossover)",
      "givenEn": "Binary parents P1 = 01100010 and P2 = 10101100 (L = 8) with two distinct cut points k₁ = 2 (after bit 2) and k₂ = 5 (after bit 5).",
      "requiredEn": "Partition both parents into Left | Middle | Right segments and swap the middle segments to obtain O1 and O2.",
      "formulas": [
        {
          "labelEn": "Two-Point Middle Segment Swap (k₁ ≠ k₂)",
          "math": "O1 = P1_Left | P2_Mid | P1_Right,      O2 = P2_Left | P1_Mid | P2_Right",
          "latex": "O_1 = P_{1,L} \\parallel P_{2,M} \\parallel P_{1,R}, \\qquad O_2 = P_{2,L} \\parallel P_{1,M} \\parallel P_{2,R}",
          "noteAr": "تبديل الجزء الأوسط بين `k₁` و `k₂` يكافئ رياضياً تبديل الطرفين الأيسر والأيمن (ينتج نفس الابنين مع تبديل ترتيبهما)."
        }
      ],
      "examSteps": [
        {
          "titleEn": "Step 1: Partition at k₁ = 2 and k₂ = 5",
          "textEn": "Split into bits (1–2) | (3–5) | (6–8):",
          "math": "P1 = 01 | 100 | 010       P2 = 10 | 101 | 100",
          "latex": "P_1 = 01 \\mid 100 \\mid 010, \\qquad P_2 = 10 \\mid 101 \\mid 100"
        },
        {
          "titleEn": "Step 2: Swap the Middle Segments (Positions 3, 4, 5)",
          "textEn": "Exchange '100' and '101' between P1 and P2:",
          "math": "O1 = 01 | 101 | 010 = 01101010       O2 = 10 | 100 | 100 = 10100100",
          "latex": "O_1 = 01101010, \\qquad O_2 = 10100100"
        }
      ],
      "finalAnswerEn": "O1 = 01101010,  O2 = 10100100",
      "finalAnswerAr": "الابن الأول `O1 = 01101010` والابن الثاني `O2 = 10100100`.",
      "explanationAr": {
        "overview": "في التزاوج ثنائي النقطة بنختار نقطتين مختلفتين `k₁ ≠ k₂` ونبدّل المقطع الأوسط المحصور بينهما (هنا البتات 3 و 4 و 5).",
        "steps": [
          "الجزء الأوسط في `P1` هو `100` وفي `P2` هو `101`.",
          "بعد التبديل: `O1` يأخذ `101` في الوسط ليصبح `01101010`، و `O2` يأخذ `100` ليصبح `10100100`."
        ],
        "examTip": "في Multi-Point Crossover (`k₁ < k₂ < k₃`) نبدّل المقاطع المتناوبة فقط (`S2` و `S4`) ونترك `S1` و `S3` ثابتة."
      }
    },
    {
      "id": "ail6-p3",
      "kind": "notebook",
      "slideRef": "Lecture 06 · Slides 14–17",
      "shortLabelAr": "التزاوج المنتظم (العملة والقناع)",
      "titleEn": "Problem 3: Uniform Crossover (UX) — Coin-Tossing (L = 12) & Binary Mask (L = 8)",
      "titleAr": "المسألة 3: التزاوج المنتظم (UX) بطريقة رمي العملة وبطريقة القناع الثنائي",
      "givenEn": "Part A (Coin Toss, Slide 15 — rule: Coin = 0 ⇒ swap, Coin = 1 ⇒ keep):\nP1 = 110001011001, P2 = 011001110101, Coin = 100111011001.\nPart B (Binary Mask, Slide 17 — rule: O1 takes 1→P1, 0→P2; O2 takes 1→P2, 0→P1):\nP1 = 11000101, P2 = 01100111, Mask = 10011101.",
      "requiredEn": "Compute Offspring 1 (O1) and Offspring 2 (O2) for both Part A and Part B.",
      "dataBlocks": [
        {
          "type": "table",
          "headers": [
            "Part B Bit Pos",
            "1",
            "2",
            "3",
            "4",
            "5",
            "6",
            "7",
            "8"
          ],
          "rows": [
            [
              "P1",
              "1",
              "1",
              "0",
              "0",
              "0",
              "1",
              "0",
              "1"
            ],
            [
              "P2",
              "0",
              "1",
              "1",
              "0",
              "0",
              "1",
              "1",
              "1"
            ],
            [
              "Mask",
              "1",
              "0",
              "0",
              "1",
              "1",
              "1",
              "0",
              "1"
            ],
            [
              "O1 (1→P1, 0→P2)",
              "1",
              "1",
              "1",
              "0",
              "0",
              "1",
              "1",
              "1"
            ],
            [
              "O2 (1→P2, 0→P1)",
              "0",
              "1",
              "0",
              "0",
              "0",
              "1",
              "0",
              "1"
            ]
          ]
        }
      ],
      "formulas": [
        {
          "labelEn": "Uniform Crossover Rules (Slides 15 & 17)",
          "math": "Coin = 0 ⇒ Swap;  Coin = 1 ⇒ Keep    |    Mask: O1(1→P1, 0→P2),  O2(1→P2, 0→P1)",
          "latex": "\\text{Mask Rule: } O_1[i]=\\begin{cases}P_1[i]&M_i=1\\\\P_2[i]&M_i=0\\end{cases},\\quad O_2[i]=\\begin{cases}P_2[i]&M_i=1\\\\P_1[i]&M_i=0\\end{cases}",
          "noteAr": "القواعد متكافئة تماماً: كل موضع فيه `0` يتم فيه التبديل بين الأبوين، وكل موضع فيه `1` يبقى كما هو!"
        }
      ],
      "examSteps": [
        {
          "titleEn": "Step 1: Solve Part A (Coin Toss, L = 12)",
          "textEn": "Coin = 0 occurs at positions {2, 3, 7, 10, 11} → swap those 5 positions between P1 and P2; keep positions {1, 4, 5, 6, 8, 9, 12}:",
          "math": "O1 = 111001111101,      O2 = 010001010001",
          "latex": "O_1 = 111001111101, \\qquad O_2 = 010001010001"
        },
        {
          "titleEn": "Step 2: Solve Part B (Binary Crossover Mask, L = 8)",
          "textEn": "Mask = 0 occurs at positions {2, 3, 7} → swap those 3 bits between P1 and P2 (notice bit 2 is 1 in both, bit 3 swaps 0↔1, bit 7 swaps 0↔1):",
          "math": "O1 = 11100111,      O2 = 01000101",
          "latex": "O_1 = 11100111, \\qquad O_2 = 01000101"
        }
      ],
      "finalAnswerEn": "Part A: O1 = 111001111101, O2 = 010001010001.  Part B: O1 = 11100111, O2 = 01000101.",
      "finalAnswerAr": "الجزء أ (رمي العملة): `O1 = 111001111101` و `O2 = 010001010001`؛ الجزء ب (القناع): `O1 = 11100111` و `O2 = 01000101`.",
      "explanationAr": {
        "overview": "التزاوج المنتظم (`UX`) أعم من متعدد النقاط لأنه يتخذ قرار التبديل بشكل مستقل عند **كل بت على حدة**.",
        "steps": [
          "اكتب `P1` و `P2` و `Coin/Mask` في ثلاثة صفوف متراصة عمودياً في كشكولك عشان مستحيل تتلخبط في أي خانة!",
          "عند كل عمود فيه `0`: بدّل البت بين `P1` و `P2`. وعند كل عمود فيه `1`: نزّل كل بت زي ما هو."
        ],
        "examTip": "رصّ الصفوف التلاتة تحت بعض بمسافات متساوية يضمن لك الدرجة النهائية في أقل من 30 ثانية!"
      }
    },
    {
      "id": "ail6-p4",
      "kind": "notebook",
      "slideRef": "Lecture 06 · Slides 45–46",
      "shortLabelAr": "التزاوج الترتيبي أحادي النقطة",
      "titleEn": "Problem 4: Single-Point Order Crossover (L = 10, K = 4)",
      "titleAr": "المسألة 4: التزاوج الترتيبي أحادي النقطة (Single-Point Order Crossover)",
      "givenEn": "Order-coded parents (L = 10): P1 = A C D E B F G H J I and P2 = E D C J I H B A F G. Cut point is K = 4 (after the 4th gene).",
      "requiredEn": "Construct valid permutation children C1 and C2 without any duplicate or missing symbols.",
      "formulas": [
        {
          "labelEn": "Single-Point Order Crossover Rule (Slide 45)",
          "math": "1) Copy Left[1..K] directly;   2) Fill remaining slots by scanning OTHER parent left-to-right, skipping already copied genes.",
          "latex": "C_1[1..K] = P_1[1..K], \\quad C_1[K+1..L] = [g \\in P_2 \\mid g \\notin P_1[1..K]]",
          "noteAr": "القاعدة الذهبية: احفظ الترتيب النسبي لظهور العناصر المتبقية في الأب الآخر من اليسار لليمين!"
        }
      ],
      "examSteps": [
        {
          "titleEn": "Step 1: Copy Left Prefix (First K = 4 Elements)",
          "textEn": "Copy first 4 elements of P1 into C1, and first 4 of P2 into C2:",
          "math": "C1 starts with: A C D E _ _ _ _ _ _     (Copied set = {A, C, D, E})\nC2 starts with: E D C J _ _ _ _ _ _     (Copied set = {E, D, C, J})",
          "latex": "C_1 = [A\\,C\\,D\\,E\\;\\square\\;\\square\\;\\square\\;\\square\\;\\square\\;\\square], \\qquad C_2 = [E\\,D\\,C\\,J\\;\\square\\;\\square\\;\\square\\;\\square\\;\\square\\;\\square]"
        },
        {
          "titleEn": "Step 2: Complete C1 by Scanning P2 Left-to-Right (Skip {A, C, D, E})",
          "textEn": "Scan P2 = E D C J I H B A F G → skip E, D, C → take J, I, H, B → skip A → take F, G:",
          "math": "Remaining from P2 in order: J I H B F G  ⇒  C1 = A C D E J I H B F G",
          "latex": "C_1 = A\\,C\\,D\\,E\\,J\\,I\\,H\\,B\\,F\\,G"
        },
        {
          "titleEn": "Step 3: Complete C2 by Scanning P1 Left-to-Right (Skip {E, D, C, J})",
          "textEn": "Scan P1 = A C D E B F G H J I → take A → skip C, D, E → take B, F, G, H → skip J → take I:",
          "math": "Remaining from P1 in order: A B F G H I  ⇒  C2 = E D C J A B F G H I",
          "latex": "C_2 = E\\,D\\,C\\,J\\,A\\,B\\,F\\,G\\,H\\,I"
        }
      ],
      "finalAnswerEn": "C1 = A C D E J I H B F G,   C2 = E D C J A B F G H I",
      "finalAnswerAr": "الابن الأول `C1 = A C D E J I H B F G` والابن الثاني `C2 = E D C J A B F G H I` (كل حرف يظهر مرة واحدة بالضبط).",
      "explanationAr": {
        "overview": "دي أهم طريقة للتزاوج في مسائل الترتيب مثل `TSP`: بتضمن 100% إن ولا مدينة تتكرر ولا مدينة تختفي.",
        "steps": [
          "انسخ أول `K = 4` حروف من `P1` كما هي في بداية `C1`، واشطب هذه الحروف الأربعة بالقلم الرصاص من `P2`.",
          "الحروف الستة اللي فضلت في `P2` بنفس ترتيبها (`J I H B F G`) هي اللي بتكمّل بيها باقي `C1`!",
          "كرّر نفس الخطوة بالعكس لتكوين `C2`."
        ],
        "examTip": "تأكد بعد الحل من عدّ الحروف (`10` حروف) ومراجعة إن كل حرف من `A` إلى `J` موجود مرة واحدة بس!"
      }
    },
    {
      "id": "ail6-p5",
      "kind": "notebook",
      "slideRef": "Lecture 06 · Slides 47–48",
      "shortLabelAr": "التزاوج الترتيبي ثنائي النقطة",
      "titleEn": "Problem 5: Two-Point Order Crossover (L = 10, K₁ = 4, K₂ = 7)",
      "titleAr": "المسألة 5: التزاوج الترتيبي ذو النقطتين (Two-Point Order Crossover)",
      "givenEn": "Order-coded parents (L = 10): P1 = A C D E | B F G | H J I and P2 = E D C J | I H B | A F G. Cut points are K₁ = 4 (after 4th gene) and K₂ = 7 (after 7th gene).",
      "requiredEn": "Apply Two-Point Order Crossover (Slide 47–48 rule) to construct valid children C1 and C2.",
      "formulas": [
        {
          "labelEn": "Two-Point Order Crossover Rule (Slide 47)",
          "math": "1) Copy middle segment [K₁+1..K₂] into SAME exact slots;   2) Scan OTHER parent left-to-right to fill left slots [1..K₁] then right slots [K₂+1..L].",
          "latex": "C_1[5..7] = P_1[5..7] = [B\\,F\\,G], \\qquad C_2[5..7] = P_2[5..7] = [I\\,H\\,B]",
          "noteAr": "في السلايدز نملأ الفراغات اليسرى أولاً ثم اليمنى بترتيب ظهور العناصر غير المنسوخة في الأب الآخر من اليسار لليمين."
        }
      ],
      "examSteps": [
        {
          "titleEn": "Step 1: Copy Middle Segments into Exact Positions (Slots 5, 6, 7)",
          "textEn": "Preserve middle segments from each parent in place:",
          "math": "C1 = _ _ _ _ | B F G | _ _ _   (Skip {B, F, G})\nC2 = _ _ _ _ | I H B | _ _ _   (Skip {I, H, B})",
          "latex": "C_1 = [\\square\\;\\square\\;\\square\\;\\square\\mid B\\,F\\,G\\mid \\square\\;\\square\\;\\square], \\qquad C_2 = [\\square\\;\\square\\;\\square\\;\\square\\mid I\\,H\\,B\\mid \\square\\;\\square\\;\\square]"
        },
        {
          "titleEn": "Step 2: Complete C1 by Scanning P2 Left-to-Right (Skip {B, F, G})",
          "textEn": "Scan P2 = E D C J I H B A F G → remaining 7 genes in order are [E, D, C, J, I, H, A]. Put first 4 on left, last 3 on right:",
          "math": "Left 4: E D C J   |   Middle: B F G   |   Right 3: I H A  ⇒  C1 = E D C J B F G I H A",
          "latex": "C_1 = E\\,D\\,C\\,J\\,B\\,F\\,G\\,I\\,H\\,A"
        },
        {
          "titleEn": "Step 3: Complete C2 by Scanning P1 Left-to-Right (Skip {I, H, B})",
          "textEn": "Scan P1 = A C D E B F G H J I → remaining 7 genes in order are [A, C, D, E, F, G, J]. Put first 4 on left, last 3 on right:",
          "math": "Left 4: A C D E   |   Middle: I H B   |   Right 3: F G J  ⇒  C2 = A C D E I H B F G J",
          "latex": "C_2 = A\\,C\\,D\\,E\\,I\\,H\\,B\\,F\\,G\\,J"
        }
      ],
      "finalAnswerEn": "C1 = E D C J B F G I H A,   C2 = A C D E I H B F G J",
      "finalAnswerAr": "الابن الأول `C1 = E D C J B F G I H A` والابن الثاني `C2 = A C D E I H B F G J`.",
      "explanationAr": {
        "overview": "التزاوج الترتيبي ثنائي النقطة يحافظ على المقطع الأوسط من كل أب في نفس موضعه تماماً، ويكمّل الـ `7` خانات الفارغة (4 على اليسار + 3 على اليمين) من الأب الآخر بترتيب الظهور.",
        "steps": [
          "نزّل المقطع الأوسط (`B F G` في `C1`) في الخانات `5, 6, 7` بالضبط.",
          "اشطب `B, F, G` من `P2` فيتبقى `E D C J I H A`.",
          "ضع أول `4` حروف (`E D C J`) في الخانات اليسرى `1..4` وآخر `3` حروف (`I H A`) في الخانات اليمنى `8..10`."
        ],
        "examTip": "انتبه لفرق مهم: في شرح د. سامانتا (`Slide 48`) بنبدأ المسح في الأب الآخر من أول عنصر على اليسار (`Left-to-Right`) ونملأ اليسار ثم اليمين — التزم بنفس طريقة السلايد بالضبط!"
      }
    }
  ]
});
