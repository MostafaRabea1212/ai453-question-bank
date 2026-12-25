window.AILAB_SHEET1 = {
  titleEn: "Sheet 1 — Model Answers",
  titleAr: "الشيت الأول المحلول بالكامل (بناءً على المحاضرات الرسمية)",
  subtitleAr: "AI Lab (Soft Computing) · الشيت الأول · 4 أسئلة محلولة بالخطوات والرسومات",
  questions: [
    {
      id: "sh1-q1",
      num: 1,
      shortLabelAr: "مقارنة Hard و Soft",
      titleEn: "Compare Hard Computing and Soft Computing (Definitions, Characteristics & Examples)",
      titleAr: "قارن بين الحوسبة الصلبة (Hard Computing) والحوسبة المرنة (Soft Computing) من حيث التعريف والخصائص والأمثلة",
      slideRef: "Lecture 1 · Slides 7–10",
      blocks: [
        {
          type: "callout",
          kind: "note",
          titleEn: "Question Statement (Sheet 1 — Q1)",
          textEn: "Compare Hard Computing and Soft Computing by addressing the following points:\nA. Definition of each approach.\nB. Main characteristics of each approach.\nC. Examples of problems that can be solved by each approach."
        },
        {
          type: "definition",
          titleEn: "A. Definition of Hard Computing (Slide 7 — L. A. Zadeh, 1996)",
          textEn: "In 1996, L. A. Zadeh (LAZ) introduced the term 'Hard Computing'. According to LAZ, computing is termed Hard Computing if:\n• A precise result is guaranteed.\n• The control action is unambiguous.\n• The control action is formally defined (i.e., with an explicit mathematical model)."
        },
        {
          type: "definition",
          titleEn: "A. Definition of Soft Computing (Slide 9)",
          textEn: "Soft Computing is a collection of computational methodologies that tolerate imprecision, uncertainty, and approximation to achieve tractable, robust, and useful solutions to complex problems.\n(Major approaches related to Soft Computing — Slide 10: Fuzzy Logic, Artificial Neural Networks, Evolutionary Computation [Optimization], and Swarm Intelligence.)"
        },
        {
          type: "table",
          titleEn: "B. Main Characteristics Comparison (Slides 7 & 9)",
          headers: ["Comparison Aspect", "Hard Computing (Slide 7)", "Soft Computing (Slide 9)"],
          rows: [
            ["Mathematical Modeling", "Requires a formal, explicit mathematical model defining the control action.", "Does NOT require any explicit mathematical modeling of problem solving."],
            ["Precision of Solution", "Precise (exact) result is strictly guaranteed.", "May NOT yield the exact precise solution; produces approximate, tractable, robust, and useful solutions."],
            ["Control Action & Certainty", "Control action is unambiguous and deterministic.", "Tolerates imprecision, uncertainty, partial truth, and approximation."],
            ["Adaptivity", "Rigid / fixed algorithmic steps (not inherently adaptive to dynamic changes).", "Algorithms are adaptive (can adjust to changes in a dynamic environment)."],
            ["Inspiration / Methodology", "Formal logic, exact numerical analysis, deterministic algorithms.", "Uses biologically inspired methodologies (genetics, evolution, ant behaviors, particle swarming, human nervous systems, etc.)."]
          ]
        },
        {
          type: "table",
          titleEn: "C. Examples of Problems Solved by Each Approach (Slides 7 & 8)",
          headers: ["Hard Computing Examples (Slide 7)", "Soft Computing Examples (Slide 8)"],
          rows: [
            ["Solving numerical problems (e.g., Roots of polynomials, Integration, etc.)", "Medical diagnosis"],
            ["Searching and sorting techniques", "Person identification / Computer vision"],
            ["Solving 'Computational Geometry' problems (e.g., Shortest tour in Graph theory, Finding closest pair of points, etc.)", "Hand written character recognition"],
            ["—", "Pattern recognition and Machine Intelligence (MI)"],
            ["—", "Weather forecasting"],
            ["—", "Network optimization"]
          ]
        }
      ],
      detailExplainAr: {
        summary: "السؤال الأول بيطلب مقارنة شاملة ومنظمة بين الـ `Hard Computing` (الحوسبة الصلبة/التقليدية) والـ `Soft Computing` (الحوسبة المرنة) من تلات نواحي محددة بالظبط من المحاضرة الأولى (`Slides 7–10`): التعريف، والخصائص الأساسية، وأمثلة المسائل لكل نوع.",
        points: [
          "أولاً — التعريف (`Part A`): في الـ `Hard Computing` لازم تذكر اسم العالم والسنة من `Slide 7`: قدّمه `L. A. Zadeh (LAZ)` سنة `1996` وعرّفه بتلات شروط صارمة (نتيجة دقيقة مضمونة + إجراء تحكم واضح غير غامض + نموذج رياضي رسمي). أما الـ `Soft Computing` (`Slide 9`) فهو مجموعة منهجيات حسابية تتسامح مع عدم الدقة والغموض والتقريب (`tolerate imprecision, uncertainty, and approximation`) عشان توصل لحلول عملية وقوية وممكنة (`tractable, robust, and useful`) للمسائل المعقدة.",
          "ثانياً — الخصائص (`Part B`): قارن نقطة بنقطة زي الجدول! الـ `Hard` يحتاج نموذج رياضي رسمي ويضمن الحل الدقيق وخطواته ثابتة لا تقبل الغموض؛ بينما الـ `Soft` لا يحتاج نموذجاً رياضياً صريحاً، وقد لا يعطي الحل الدقيق بالظبط، لكنه متكيّف (`adaptive`) مع البيئات الديناميكية ومستوحى من الطبيعة والبيولوجيا (`genetics, evolution, ants, swarming, nervous systems`).",
          "ثالثاً — الأمثلة (`Part C`): احفظ أمثلة `Slide 7` للـ `Hard Computing` التلاتة بالظبط: المسائل العددية (`Roots of polynomials, Integration`)، والبحث والترتيب (`Searching and sorting`)، والهندسة الحسابية (`Computational Geometry: Shortest tour in Graph theory, Finding closest pair of points`). واحفظ أمثلة `Slide 8` الستة للـ `Soft Computing`: التشخيص الطبي، التعرف على الأشخاص ورؤية الحاسوب، التعرف على خط اليد، تمييز الأنماط والذكاء الآلي، التنبؤ بالطقس، وتحسين الشبكات.",
          "كمعلومة مكملة من `Slide 10`: لو حبيت تزوّد سطر إضافي يبيّن تمكّنك، اذكر إن فروع الـ `Soft Computing` الأربعة هي: `Fuzzy Logic`، و `Artificial Neural Networks`، و `Evolutionary Computation (Optimization)`، و `Swarm Intelligence`."
        ],
        examTip: "في أي امتحان نظري على المقارنة بين `Hard` و `Soft Computing`، اعرض الخصائص في جدول مقارنة منظم واذكر سنة `1996` واسم `LA Zadeh (LAZ)` واكتب على الأقل `3` أمثلة دقيقة من `Slide 7` و `4–6` أمثلة من `Slide 8` عشان تاخد الدرجة النهائية!"
      }
    },
    {
      id: "sh1-q2",
      num: 2,
      shortLabelAr: "التعريفات السبعة",
      titleEn: "Define the Seven Key Optimization & Genetic Algorithm Terms",
      titleAr: "عرّف المصطلحات السبعة الأساسية في التحسين والخوارزمية الجينية بدقة",
      slideRef: "Lectures 1–3 · Slides 16, 24, 66",
      blocks: [
        {
          type: "callout",
          kind: "note",
          titleEn: "Question Statement (Sheet 1 — Q2)",
          textEn: "Define the following terms:\nA. Optimization algorithm  |  B. Minimization problems  |  C. Maximization problems  |  D. Search space  |  E. Feasible solution  |  F. Objective function  |  G. Elitism"
        },
        {
          type: "definition",
          titleEn: "A. Optimization Algorithm",
          textEn: "A computational procedure/method that systematically searches for the best (optimal or near-optimal) solution from a set of feasible solutions by minimizing or maximizing an objective function, typically subject to a set of problem constraints (e.g., Genetic Algorithms, Swarm Intelligence)."
        },
        {
          type: "definition",
          titleEn: "B. Minimization Problems",
          textEn: "Optimization problems whose goal is to find the feasible solution that yields the smallest (minimum) possible value of the objective (cost/error) function f(x) — for example, minimizing prediction error |y − y'|, minimizing travel distance in TSP, or minimizing production cost."
        },
        {
          type: "definition",
          titleEn: "C. Maximization Problems",
          textEn: "Optimization problems whose goal is to find the feasible solution that yields the largest (maximum) possible value of the objective (reward/fitness) function f(x) — for example, maximizing fitness F(c) = 1 / |y − y'|, maximizing total profit/value in the Knapsack problem, or maximizing accuracy."
        },
        {
          type: "definition",
          titleEn: "D. Search Space (Lecture 2 — Slide 16)",
          textEn: "Also called State Space: the space of all feasible solutions among which the desired solution lies. Each point in the search space represents one feasible solution and can be 'marked' by its value or fitness for the problem. Searching for a solution is equivalent to searching for an extreme (minimum or maximum) in the search space."
        },
        {
          type: "definition",
          titleEn: "E. Feasible Solution",
          textEn: "A candidate solution (a point inside the search space) that satisfies all the constraints and requirements of the problem (e.g., staying within the capacity limit in the Knapsack problem or obeying variable bounds). Every optimal solution must be feasible, though a feasible solution is not necessarily optimal."
        },
        {
          type: "definition",
          titleEn: "F. Objective Function",
          textEn: "A mathematical function f(x) that quantitatively evaluates and measures the quality of each feasible solution in the search space, defining the criterion to be minimized or maximized. (In Genetic Algorithms, it is directly used as—or transformed into—the Fitness Function.)"
        },
        {
          type: "definition",
          titleEn: "G. Elitism (Lecture 2 — Slide 24 & Lecture 3 — Slide 66)",
          textEn: "A technique in Genetic Algorithms in which at least one best solution (fittest chromosome) from the current population is copied without changes directly into the new population, so that the best solution found so far is not lost and can survive to the end of the run (saving results from getting worse)."
        }
      ],
      detailExplainAr: {
        summary: "السؤال التاني بيغطي `7` تعريفات محورية بتبني عليها مادة الـ `Soft Computing` و الـ `Genetic Algorithms` كلها. التعريفات هنا مصاغة بدقة أكاديمية ومطابقة نصاً لـ `Slide 16` (`Search Space`) و `Slide 24` (`Elitism`)، مع تصحيح الأخطاء الشائعة في بعض الملخصات.",
        points: [
          "انتبه للتصحيح المهم في (`A`) و (`F`): خوارزمية التحسين (`Optimization Algorithm`) والدالة الهدف (`Objective Function`) مش للتقليل بس ولا للتعظيم بس — هما لإيجاد أفضل حل سواء بالـ **تقليل (`Minimization`) أو التعظيم (`Maximization`)** حسب طبيعة المسألة! (بعض الملخصات بتغلط وتكتب `minimization only` وده غير دقيق).",
          "الفرق بين (`B`) و (`C`): مسائل الـ `Minimization` هدفها أصغر قيمة للدالة (زي تقليل الخطأ أو المسافة أو التكلفة)، ومسائل الـ `Maximization` هدفها أكبر قيمة للدالة (زي تعظيم الربح أو قيمة الحقيبة في `Knapsack` أو تعظيم الصلاحية `F(c) = 1 / error`).",
          "الفرق بين (`D`) و (`E`): فضاء البحث (`Search Space` وبيُسمّى برضه `State Space` في `Slide 16`) هو **مجموعة كل الحلول الممكنة (`all feasible solutions`)**، وكل نقطة فيه هي حل ممكن واحد (`Feasible Solution`) بيحقق كل القيود (`satisfies all constraints`) وبيتقاس بجودته أو صلاحيته (`value or fitness`). لاحظ إن مش كل حل ممكن (`feasible`) لازم يكون أمثل (`optimal`)!",
          "تعريف (`G`) النخبوية (`Elitism`) من `Slide 24` مهم جداً في كل الامتحانات: لو كوّنا الجيل الجديد من الأبناء الجداد فقط ممكن نخسر أحسن كروموسوم وصلناله، فـ `Elitism` بتنسخ على الأقل أحسن حل واحد **بدون أي تعديل** (`copied without changes`) للجيل الجديد عشان نضمن استمراره وما نرجعش لورا!"
        ],
        examTip: "لو جالك سؤال `Define Search Space` اوعى تنسى كلمة `(also state space)` وإن البحث عن حل يكافئ البحث عن قيمة عظمى أو صغرى (`extreme: minimum or maximum`)، وفي `Elitism` اكتب نصاً `at least one best solution is copied without changes to a new population`!"
      }
    },
    {
      id: "sh1-q3",
      num: 3,
      shortLabelAr: "الخوارزمية الجينية + Flowchart",
      titleEn: "Genetic Algorithm in Detail: Definition, Inspiration, Operators & GA Flowchart",
      titleAr: "اشرح الخوارزمية الجينية بالتفصيل: التعريف، مصدر الإلهام، العمليات الأساسية، ومخطط التدفق (Flowchart)",
      slideRef: "Lecture 2 · Slides 13–24",
      blocks: [
        {
          type: "callout",
          kind: "note",
          titleEn: "Question Statement (Sheet 1 — Q3)",
          textEn: "In details, write about Genetic Algorithm in terms of the following:\nA. Its definition.\nB. From what it was inspired?\nC. Its building operators (support your answer with the GA flowchart)."
        },
        {
          type: "definition",
          titleEn: "A. Definition of Genetic Algorithm (Slides 13 & 17)",
          textEn: "Genetic Algorithms (GAs) are search and optimization algorithms that belong to Evolutionary Computing (a major branch of Soft Computing / Artificial Intelligence). A GA starts with a set of candidate solutions (represented by chromosomes) called a population. Solutions from one population are selected according to their fitness—the more suitable they are, the more chances they have to reproduce—and combined to form a new, hopefully better population. This process repeats until a termination condition (e.g., number of generations/populations or sufficient improvement of the best solution) is satisfied."
        },
        {
          type: "definition",
          titleEn: "B. Source of Inspiration (Slides 13–15 & 17)",
          textEn: "Genetic Algorithms are inspired by Charles Darwin's theory of natural evolution and the principle of 'Survival of the Fittest'—simply said, the solution to a problem solved by GA is evolved.\n• Biological basis (Slides 14–15): Living organisms consist of cells containing chromosomes (strings of DNA) made up of genes (each encoding a trait at a position called a locus, with possible settings called alleles; all chromosomes = genome; specific gene set = genotype; expressed traits = phenotype).\n• During reproduction, parental genes undergo recombination (crossover) and occasional mutation (small DNA copying changes), and organism fitness measures its success in life."
        },
        {
          type: "diagram",
          titleEn: "C. Official Genetic Algorithm Flowchart (Exact from Lecture 2 — Slide 18)",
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

            <!-- NO Loop Back to Evaluation -->
            <polyline points="296,348 362,348 362,90 294,90" fill="none" stroke="#dc2626" stroke-width="2.2"/>
            <polygon points="298,85 298,95 290,90" fill="#dc2626"/>
            <text x="328" y="340" fill="#dc2626" font-size="12.5" font-weight="700" text-anchor="middle">NO</text>

            <!-- Yes Branch to Solution Set -->
            <line x1="200" y1="386" x2="200" y2="404" stroke="#16a34a" stroke-width="2.2"/>
            <polygon points="195,400 205,400 200,408" fill="#16a34a"/>
            <text x="218" y="399" fill="#16a34a" font-size="12.5" font-weight="700" text-anchor="start">Yes</text>

            <!-- Final Output: Solution Set -->
            <rect x="110" y="408" width="180" height="32" rx="16" fill="#dcfce7" stroke="#16a34a" stroke-width="1.8"/>
            <text x="200" y="429" fill="#14532d" font-size="13" font-weight="700" text-anchor="middle">Solution Set</text>
          </svg>`
        },
        {
          type: "list",
          titleEn: "C. Building Operators of Genetic Algorithm (Slides 19–24)",
          ordered: true,
          items: [
            { leadEn: "1. Initialization (Initialize Population — Slide 19):", textEn: "Generate a random initial population of n chromosomes (suitable encoded candidate solutions for the problem)." },
            { leadEn: "2. Fitness Evaluation (Evaluation — Slide 20):", textEn: "Evaluate the fitness f(x) of each chromosome x in the population to quantify how well it solves the problem." },
            { leadEn: "3. Selection (Slide 21):", textEn: "Select chromosomes from the population according to their fitness (the better the fitness, the bigger the chance to be selected) to serve as parents for crossover. Common selection methods include Roulette Wheel, Tournament, Rank Selection, and Steady-State Selection." },
            { leadEn: "4. Crossover / Recombination (Slide 22):", textEn: "With a crossover probability, cross over selected parents to form new offspring (children). If no crossover is performed, the offspring is an exact copy of the parents. Common types include Single-Point Crossover and Two-Point Crossover." },
            { leadEn: "5. Mutation (Slide 23):", textEn: "With a mutation probability, mutate the new offspring at each locus (position in the chromosome) to introduce small random variations and maintain genetic diversity." },
            { leadEn: "6. Elitism, Replacement & Termination (Slides 17–18 & 24):", textEn: "Apply Elitism (copy at least one best solution unchanged to the new population so the fittest chromosome is never lost), form the new population, and test the Termination Criterion (e.g., max generations or target fitness). If NO, loop back to Evaluation; if Yes, output the Solution Set." }
          ]
        }
      ],
      detailExplainAr: {
        summary: "السؤال التالت سؤال مقالي شامل على المحاضرة التانية (`Slides 13–24`) وبيتقسم لـ `3` أجزاء واضحة: تعريف الـ `Genetic Algorithm`، ومصدر إلهامه البيولوجي، والعمليات البنائية الأساسية (`Building Operators`) مدعومة برسمة الـ `GA Flowchart` الرسمية من `Slide 18`.",
        points: [
          "في الجزء (`A` — التعريف): وضّح إنها جزء من الـ `Evolutionary Computing` (الحوسبة التطورية)، وإنها بتبدأ بمجموعة حلول عشوائية اسمها `Population` (كل حل مُمثّل بـ `Chromosome`)، وبنختار الأصلح للتزاوج وتوليد أجيال جديدة أفضل بالتدريج لحد ما يتحقق شرط التوقف (`Termination Criterion`).",
          "في الجزء (`B` — مصدر الإلهام): مستوحاة من نظرية داروين في التطور الطبيعي (`Darwin's theory of evolution`) ومبدأ البقاء للأصلح (`Survival of the Fittest`). اذكر باختصار المفردات البيولوجية من `Slides 14–15`: الخلايا `Cells`، الكروموسومات `Chromosomes`، الجينات `Genes`، الأليلات `Alleles`، الموضع `Locus`، الجينوم `Genome`، `Genotype`، و `Phenotype`، والتكاثر عبر `Crossover` و `Mutation`.",
          "في الجزء (`C` — العمليات والـ `Flowchart`): لازم ترسم المستطيلات الخمسة بالترتيب الدقيق: `Initialize Population` ← `Evaluation` ← `Selection` ← `Crossover` ← `Mutation` ← معيّن القرار `Termination Criterion ?`. لو `Yes` يطلع `Solution Set`، ولو `NO` السهم يرجع لفوق لـ **`Evaluation`** (مش لـ `Initialize Population`!).",
          "اذكر تفاصيل العمليات من السلايدز عشان إجابتك تكون كاملة `100%`: في `Selection` اذكر الطرق الأربعة (`Roulette Wheel, Tournament, Rank, Steady-State`)، وفي `Crossover` اذكر النوعين (`Single-Point, Two-Point`) وملاحظة إن لو مفيش `Crossover` الابن بيكون نسخة طبق الأصل من الأب، وفي `Mutation` اذكر إنها بتحصل باحتمال عند كل `locus`، وما تنساش ذكر `Elitism` من `Slide 24`!"
        ],
        examTip: "أكبر غلطة بيقع فيها الطلبة في رسمة الـ `GA Flowchart` هي إرجاع سهم الـ `NO` إلى `Initialize Population`! السهم الصحيح بيرجع لـ `Evaluation` لأنك مش بتبدأ من الصفر عشوائي كل مرة — أنت بتقيّم الجيل الجديد اللي طلع من `Mutation`!"
      }
    },
    {
      id: "sh1-q4",
      num: 4,
      shortLabelAr: "مسألة 2A+3B+2C+D=60",
      titleEn: "Apply GA to 2A + 3B + 2C + D = 60 (Obtain the First Generation Step-by-Step)",
      titleAr: "طبّق الخوارزمية الجينية على المعادلة 2A + 3B + 2C + D = 60 للحصول على الجيل الأول بالكامل",
      slideRef: "Lecture 3 Methodology · Gen 0 → Gen 1",
      blocks: [
        {
          type: "callout",
          kind: "note",
          titleEn: "Question Statement & Given Settings (Sheet 1 — Q4)",
          textEn: "Apply Genetic Algorithm to estimate the optimal values of A, B, C, and D which satisfy: 2A + 3B + 2C + D = 60 (obtain the first generation of solutions).\n• Population size = 6\n• Number of mating parents = 3\n• Initial Population: C1 = [3, −1, 5, 2], C2 = [0, 7, 4, −1], C3 = [6, 2, 1, 5], C4 = [−1, 3, 7, 0], C5 = [4, 6, −1, 2], C6 = [1, 5, 3, 7]."
        },
        {
          type: "formula",
          titleEn: "Problem Encoding & Fitness Function (Following Lecture 3)",
          formula: "Chromosome = [Gene 0, Gene 1, Gene 2, Gene 3] = [A, B, C, D]\ny' = 2A + 3B + 2C + D   (Target y = 60)\nerror = |y − y'| = |60 − y'|\nF(c) = 1 / error = 1 / |60 − y'|   (Higher F(c) = Better Solution)"
        },
        {
          type: "table",
          titleEn: "Step 1 — Generation 0 Fitness Evaluation & Top-3 Selection",
          headers: ["#", "A", "B", "C", "D", "Calculation (y' = 2A + 3B + 2C + D)", "y'", "error = |60 − y'|", "F(c) = 1 / error", "Mating Pool?"],
          rows: [
            ["C1", "3", "-1", "5", "2", "2(3) + 3(−1) + 2(5) + 2 = 6 − 3 + 10 + 2", "15", "45", "0.0222", "No"],
            ["C2 ★", "0", "7", "4", "-1", "2(0) + 3(7) + 2(4) + (−1) = 0 + 21 + 8 − 1", "28", "32", "0.0313", "Yes (P1 — Rank 2)"],
            ["C3", "6", "2", "1", "5", "2(6) + 3(2) + 2(1) + 5 = 12 + 6 + 2 + 5", "25", "35", "0.0286", "No"],
            ["C4", "-1", "3", "7", "0", "2(−1) + 3(3) + 2(7) + 0 = −2 + 9 + 14 + 0", "21", "39", "0.0256", "No"],
            ["C5 ★", "4", "6", "-1", "2", "2(4) + 3(6) + 2(−1) + 2 = 8 + 18 − 2 + 2", "26", "34", "0.0294", "Yes (P2 — Rank 3)"],
            ["C6 ★", "1", "5", "3", "7", "2(1) + 3(5) + 2(3) + 7 = 2 + 15 + 6 + 7", "30", "30", "0.0333", "Yes (P3 — Rank 1)"]
          ]
        },
        {
          type: "list",
          titleEn: "Step 2 — Mating Pool (Top 3 Parents by Highest Fitness)",
          items: [
            "P1 = C2 = [0, 7, 4, −1]   (y' = 28, error = 32, F = 0.0313)",
            "P2 = C5 = [4, 6, −1, 2]   (y' = 26, error = 34, F = 0.0294)",
            "P3 = C6 = [1, 5, 3, 7]    (y' = 30, error = 30, F = 0.0333 — Best in Gen 0)",
            "Note: Whether listed in table order (C2, C5, C6 as in Lecture 3 Slides 50–51) or ranked descending by fitness (C6, C2, C5), cyclic pairing yields the exact same 3 parent pairs!"
          ]
        },
        {
          type: "example",
          titleEn: "Steps 3 & 4 — Single-Point Crossover (Midpoint 2 + 2) & Mutation (Gene C ÷ 2)",
          badgeAr: "التزاوج والطفرة",
          given: [
            "Crossover rule: Single-point crossover at the midpoint (first 2 genes [A, B] from first parent + last 2 genes [C, D] from second parent).",
            "Mutation rule (exact Lecture 3 slide convention): Divide the second-to-last gene (Gene 2 = C) of each new offspring by 2. (Note: In GA, the mutated gene index and mutation operation are design choices.)"
          ],
          steps: [
            {
              titleEn: "Pair 1: P1 [0, 7 | 4, −1]  ×  P2 [4, 6 | −1, 2]",
              math: "Offspring 1 = [0, 7, −1, 2]\nMutation (C ÷ 2: −1 / 2 = −0.5) → Mutant 1 = [0, 7, −0.5, 2]\ny' = 2(0) + 3(7) + 2(−0.5) + 2 = 22  |  error = 38  |  F = 1/38 = 0.0263"
            },
            {
              titleEn: "Pair 2: P2 [4, 6 | −1, 2]  ×  P3 [1, 5 | 3, 7]",
              math: "Offspring 2 = [4, 6, 3, 7]\nMutation (C ÷ 2: 3 / 2 = 1.5) → Mutant 2 = [4, 6, 1.5, 7]\ny' = 2(4) + 3(6) + 2(1.5) + 7 = 36  |  error = 24  |  F = 1/24 = 0.0417  ★ NEW BEST!"
            },
            {
              titleEn: "Pair 3: P3 [1, 5 | 3, 7]  ×  P1 [0, 7 | 4, −1]",
              math: "Offspring 3 = [1, 5, 4, −1]\nMutation (C ÷ 2: 4 / 2 = 2) → Mutant 3 = [1, 5, 2, −1]\ny' = 2(1) + 3(5) + 2(2) + (−1) = 20  |  error = 40  |  F = 1/40 = 0.0250"
            }
          ],
          finalAnswer: "First Generation (Gen 1) = 3 Old Best Parents (Elitism) + 3 New Mutants = 6 Chromosomes"
        },
        {
          type: "table",
          titleEn: "Step 5 — Complete First Generation Population (Generation 1)",
          headers: ["Type", "A", "B", "C", "D", "y' = 2A + 3B + 2C + D", "error = |60 − y'|", "F(c) = 1 / error", "Status"],
          rows: [
            ["Old 1 (C2)", "0", "7", "4", "-1", "28", "32", "0.0313", "Kept (Elitism)"],
            ["Old 2 (C5)", "4", "6", "-1", "2", "26", "34", "0.0294", "Kept (Elitism)"],
            ["Old 3 (C6)", "1", "5", "3", "7", "30", "30", "0.0333", "Kept (Elitism)"],
            ["New 1 (Mutant 1)", "0", "7", "-0.5", "2", "22", "38", "0.0263", "New Offspring"],
            ["New 2 (Mutant 2) ★", "4", "6", "1.5", "7", "36", "24", "0.0417", "★ New Best Solution!"],
            ["New 3 (Mutant 3)", "1", "5", "2", "-1", "20", "40", "0.0250", "New Offspring"]
          ]
        },
        {
          type: "callout",
          kind: "tip",
          titleEn: "Result Analysis — Clear Convergence Improvement",
          textEn: "Best solution improved from Generation 0 (C6 = [1, 5, 3, 7] with y' = 30, error = 30, F = 0.0333) to Generation 1 (Mutant 2 = [4, 6, 1.5, 7] with y' = 36, error = 24, F = 0.0417). Meanwhile, retaining the 3 old best parents via Elitism protected the population against the two weaker mutants (y' = 22 and y' = 20)."
        }
      ],
      detailExplainAr: {
        summary: "المسألة الرابعة في الشيت تطبيق مباشر وجميل جداً على نفس منهجية المحاضرة التالتة بالظبط، لكن على معادلة من `4` متغيرات بدل `6` وهي `2A + 3B + 2C + D = 60`، والمطلوب بس إننا نطلع الجيل الأول (`Generation 1`) خطوة بخطوة.",
        points: [
          "الخطوة 1 — التقييم (`Fitness Evaluation`): كل كروموسوم فيه `4` جينات `[A, B, C, D]`. بنحسب `y' = 2A + 3B + 2C + D`، وبعدين الخطأ المطلق `error = |60 − y'|`، ثم الصلاحية `F(c) = 1 / error`. النواتج الستة للجيل الابتدائي طلعت بالترتيب: `15` (`F=0.0222`)، `28` (`F=0.0313`)، `25` (`F=0.0286`)، `21` (`F=0.0256`)، `26` (`F=0.0294`)، و `30` (`F=0.0333`).",
          "الخطوة 2 — الاختيار (`Mating Pool`): بما إن عدد الآباء `3`، بنختار أعلى `3` قيم صلاحية (أقل `3` أخطاء) وهم: `C2 = [0, 7, 4, −1]` و `C5 = [4, 6, −1, 2]` و `C6 = [1, 5, 3, 7]`. ولاحظ الميزة الرياضية الظريفة: سواء رتبتهم بترتيب الجدول `(C2, C5, C6)` زي `Slide 51` أو رتبتهم تنازلياً `(C6, C2, C5)` زي الكود، التزاوج الدائري هيديك نفس الـ `3` أزواج بالظبط!",
          "الخطوة 3 — التزاوج (`Crossover`): بنقسم كل أب من النص (`2 + 2` جينات): أول جينين `[A, B]` من الأب الأول + آخر جينين `[C, D]` من الأب التاني:\n• `P1 × P2` ← `[0, 7, −1, 2]`\n• `P2 × P3` ← `[4, 6, 3, 7]`\n• `P3 × P1` ← `[1, 5, 4, −1]`.",
          "الخطوة 4 و 5 — الطفرة وتكوين الجيل الأول: طبقاً لنفس قاعدة سلايدز المحاضرة التالتة (قسمة الجين قبل الأخير على `2`، وهنا الجين قبل الأخير هو `C`): فـ `−1 → −0.5`، و `3 → 1.5`، و `4 → 2`. بعدين بنحط الـ `3` آباء القدام (`Elitism`) + الـ `3` أبناء الجداد في جدول الجيل الأول! ولاحظ إن `Mutant 2 = [4, 6, 1.5, 7]` حقق أحسن نتيجة جديدة (`y' = 36` وخطأ نزل من `30` لـ `24` وصلاحية طلعت لـ `0.0417`)، بينما `Elitism` حمتنا من إن `Mutant 1` (`y'=22`) و `Mutant 3` (`y'=20`) يبوظوا المجتمع!"
        ],
        examTip: "في أي مسألة معادلة `GA` في الامتحان: (1) اكتب قانون `F(c) = 1 / |y − y'|` بوضوح، (2) اذكر صراحة نقطة القطع في الـ `Crossover` (المنتصف) وقاعدة الـ `Mutation` اللي اخترتها (لأنها خيار تصميمي)، (3) ما تنساش تضم أفضل الآباء القدام مع الأبناء الجداد في جدول الجيل الأول وتختم بتقييم الجيل الأول!"
      }
    }
  ]
};
