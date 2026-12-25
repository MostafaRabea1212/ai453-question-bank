window.AILAB_LECTURES.push({
  id: 2,
  number: 2,
  titleEn: "Evolutionary Computing — Introduction to Genetic Algorithms",
  titleAr: "الحوسبة التطورية ومقدمة الخوارزميات الجينية",
  subtitleAr: "الخلفية البيولوجية، فضاء البحث، الهيكل والمخطط الكامل للخوارزمية الجينية، العمليات الوراثية، والنخبوية (Elitism)",
  summarySections: [
    {
      id: "ail2-intro",
      titleEn: "Agenda & Introduction to Genetic Algorithms",
      isSupplement: false,
      slideRef: "Lecture 2 · Slides 11–13",
      blocks: [
        {
          type: "list",
          titleEn: "Lecture Agenda (Slide 12)",
          ordered: true,
          items: [
            "Introduction",
            "Biological Background",
            "Search Space",
            "Genetic Algorithm outline",
            "Example (continued in Lecture 3)"
          ]
        },
        {
          type: "definition",
          titleEn: "What Are Genetic Algorithms? (Slide 13)",
          textEn: "• Genetic algorithms are a part of evolutionary computing, which is a rapidly growing area of artificial intelligence.\n• Genetic algorithms are inspired by Darwin's theory about evolution.\n• Simply said, the solution to a problem solved by genetic algorithms is evolved."
        }
      ],
      detailExplainAr: {
        summary: "المحاضرة الثانية بتدخلنا رسمياً في أول وأهم منهج تطبيقي في الكورس: الحوسبة التطورية (`Evolutionary Computing`) والخوارزميات الجينية (`Genetic Algorithms`). الفكرة الأساسية بسيطة وعبقرية: بدل ما تحسب الحل بمعادلة مباشرة، بتخلّي الحل «يتطور» عبر الأجيال زي الكائنات الحية في الطبيعة!",
        points: [
          "الخوارزميات الجينية (`Genetic Algorithms`) تُعد جزءاً من الحوسبة التطورية (`Evolutionary Computing`)، وهي فرع سريع النمو داخل الذكاء الاصطناعي (`Artificial Intelligence`) وأحد الركائز الرئيسية للـ `Soft Computing`.",
          "الفكرة كلها مستوحاة من نظرية داروين في التطور (`Darwin's theory about evolution`): البقاء للأصلح وتوريث الصفات القوية للأجيال الجديدة.",
          "الجملة الذهبية في `Slide 13`: الحل لمشكلة تُحل بالخوارزميات الجينية يتم تطويره تدريجياً (`Solution to a problem solved by genetic algorithms is evolved`)، يعني بنبدأ بحلول مبدئية عشوائية ونفضل نحسّنها جيل بعد جيل.",
          "خريطة المحاضرة بتمشي بالتدريج: الأول نفهم المصطلحات البيولوجية الأصلية (`Biological Background`)، بعدين نفهم يعني إيه فضاء البحث (`Search Space`)، بعدين الهيكل العام وخطوات الـ `GA` الخمسة، وأخيراً الملاحظات التصميمية والنخبوية (`Elitism`)."
        ],
        examTip: "ثلاث حقائق أساسية من `Slide 13` لازم تكون حاضرة في ذهنك: `GA` جزء من `Evolutionary Computing`، مستوحاة من `Darwin's theory of evolution`، والحل فيها `is evolved`."
      }
    },
    {
      id: "ail2-bio",
      titleEn: "Biological Background & Reproduction",
      isSupplement: false,
      slideRef: "Lecture 2 · Slides 14–15",
      blocks: [
        {
          type: "table",
          titleEn: "Core Biological Terminology (Slide 14)",
          headers: ["Biological Term", "Definition & Slide Example"],
          rows: [
            ["Cells", "All living organisms consist of cells."],
            ["Chromosomes & DNA", "Each cell contains the same set of chromosomes — strings of DNA that serve as a model for the whole organism."],
            ["Genes & Trait", "A chromosome consists of genes (blocks of DNA). Each gene encodes a particular protein — basically encoding a trait (e.g., color of eyes)."],
            ["Alleles", "Possible settings (values) for a trait (e.g., blue, brown)."],
            ["Locus", "Each gene's own specific position in the chromosome."],
            ["Genome", "Complete set of genetic material (all chromosomes)."],
            ["Genotype", "A particular set of genes in the genome."],
            ["Phenotype", "The organism's physical and mental characteristics developed after birth from the genotype (e.g., eye color, intelligence, etc.)."]
          ]
        },
        {
          type: "list",
          titleEn: "Reproduction & Fitness (Slide 15)",
          items: [
            { leadEn: "Recombination (Crossover):", textEn: "Occurs first during reproduction — genes from parents combine to form a whole new chromosome (offspring)." },
            { leadEn: "Mutation:", textEn: "The newly created offspring can then be mutated — elements of DNA are slightly changed, mainly caused by errors in copying genes from parents." },
            { leadEn: "Fitness:", textEn: "The fitness of an organism is measured by the success of the organism in its life." }
          ]
        }
      ],
      detailExplainAr: {
        summary: "الشريحتان `14` و `15` بيبنوا القاموس البيولوجي الكامل اللي بنستعير منه كل مصطلحات الخوارزميات الجينية. لازم تميز بدقة شديدة بين كل مصطلح والتاني (`Chromosome`, `Gene`, `Allele`, `Locus`, `Genome`, `Genotype`, `Phenotype`)، وكمان ترتيب عمليات التكاثر (`Crossover` ثم `Mutation`).",
        points: [
          "التسلسل من الكبير للصغير داخل الكائن الحي: الكائن بيتكوّن من خلايا (`Cells`)، جوه كل خلية نفس مجموعة الكروموسومات (`Chromosomes`) وهي سلاسل من الـ `DNA` بتمثل نموذج الكائن كله، والكروموسوم بيتكوّن من جينات (`Genes`) وهي كتل من الـ `DNA` كل جين منها بيشفّر بروتين معين أو صفة (`Trait`) زي لون العين (`Color of eyes`).",
          "الفرق المهم جداً بين `Alleles` و `Locus`: الـ `Alleles` هي القيم أو الإعدادات الممكنة للصفة (زي أزرق أو بني `blue, brown` لصفة لون العين)، أما الـ `Locus` فهو **الموقع أو المكان** المحدد للجين داخل الكروموسوم (`Position in the chromosome`).",
          "الفرق الحاسم بين الثلاثي `Genome` و `Genotype` و `Phenotype`: الـ `Genome` هو المجموعة الكاملة للمادة الوراثية (كل الكروموسومات)؛ الـ `Genotype` هو مجموعة جينات محددة داخل الـ `Genome`؛ أما الـ `Phenotype` فهو الصفات الجسدية والعقلية الظاهرة للكائن اللي بتتطور بعد الولادة بناءً على الـ `Genotype` (زي لون العين والذكاء `Eye color, intelligence`).",
          "أثناء التكاثر (`Reproduction` في `Slide 15`)، الترتيب ثابت: أولاً بيحصل التهجين أو إعادة التركيب (`Recombination / Crossover`) حيث تتجمع جينات الأبوين لتكوين كروموسوم جديد تماماً (`Offspring`)؛ وثانياً يمكن أن تحدث طفرة (`Mutation`) بتغيير بسيط في عناصر الـ `DNA`، وسببها الرئيسي هو أخطاء نسخ الجينات من الأبوين (`Errors in copying genes from parents`).",
          "مقياس الصلاحية البيولوجي (`Fitness`): بتتقاس صلاحية الكائن بمدى نجاحه في حياته (`Measured by success of the organism in its life`) — وفي الخوارزميات الجينية بنقابلها بدالة الصلاحية `f(x)` اللي بتقيس جودة الحل."
        ],
        examTip: "أكتر نقطتين بيوقعوا الطلبة في الامتحان من الشرائح دي: (1) الخلط بين `Alleles` (القيم الممكنة للصفة مثل `blue, brown`) و `Locus` (موقع الجين في الكروموسوم)؛ (2) الخلط بين `Genotype` (الجينات نفسها) و `Phenotype` (الصفات الجسدية والعقلية الظاهرة زي لون العين والذكاء)؛ (3) سبب الطفرة الرئيسي هو `Errors in copying genes from parents`."
      }
    },
    {
      id: "ail2-search-space",
      titleEn: "Search Space (State Space)",
      isSupplement: false,
      slideRef: "Lecture 2 · Slide 16",
      blocks: [
        {
          type: "definition",
          titleEn: "Definition of Search Space",
          textEn: "The space of all feasible solutions (the objects among which the desired solution lies) is called the search space (also called state space). Each point in the search space represents one feasible solution, and each feasible solution can be \"marked\" by its value or fitness for the problem."
        },
        {
          type: "list",
          titleEn: "Key Properties of Searching for a Solution",
          items: [
            { leadEn: "Target Solution:", textEn: "We look for one point (or more) among feasible solutions in the search space." },
            { leadEn: "Optimization as Finding an Extreme:", textEn: "Looking for a solution is equal to looking for some extreme (minimum or maximum) in the search space." },
            { leadEn: "Dynamic Generation of Points:", textEn: "At the beginning, the search space usually contains a few points, and we generate other points as the process of finding a solution continues." },
            { leadEn: "Suitable vs. Best Solution:", textEn: "When the search is very complicated (one does not know where to look or start), methods such as Genetic Algorithms are used to find a suitable solution (i.e., not necessarily the absolute best solution)." }
          ]
        }
      ],
      detailExplainAr: {
        summary: "الشريحة `16` بتربط بين حل المشكلات والبحث الرياضي: كل الحلول الممكنة لمشكلتنا بتكوّن حاجة اسمها فضاء البحث (`Search Space` أو `State Space`)، ومهمة الخوارزمية الجينية إنها تتحرك داخل الفضاء المعقد ده وتلاقي حل مناسب جداً (`Suitable solution`) حتى لو ما كانش مضمون إنه الأفضل مطلقاً.",
        points: [
          "تعريف `Search Space` (وله اسم مرادف مهم في الامتحان: `State Space`): هو الفضاء الذي يضم جميع الحلول الممكنة أو المقبولة (`All feasible solutions`). كل نقطة داخل هذا الفضاء تمثل حلاً ممكناً واحداً (`One feasible solution`).",
          "كل حل ممكن في فضاء البحث بنعلّمه أو نقيّمه بقيمته أو صلاحيته للمشكلة (`Marked by its value or fitness`) عشان نقدر نقارن بين النقاط ونعرف أيها أقرب للهدف.",
          "البحث عن الحل يكافئ رياضياً البحث عن قيمة قصوى أو صغرى (`Extreme: minimum or maximum`) داخل فضاء البحث — زي إنك تدور على أعلى ربح (`Maximum`) أو أقل تكلفة أو مسافة (`Minimum`).",
          "عملياً في البداية ما بنولدش كل نقاط الفضاء الضخم دفعة واحدة؛ بنبدأ بعدد قليل من النقاط (`A few points` — الجيل الابتدائي) ومع استمرار البحث بنولّد نقاط جديدة (`Generating other points`) عبر التهجين والطفرة.",
          "لما يكون فضاء البحث معقد جداً ومش عارفين نبدأ منين ولا ندور فين، بنستخدم طرق زي `Genetic Algorithm` للوصول لحل مناسب وعملي (`Suitable solution`) — وده بالظبط متسق مع طبيعة `Soft Computing` إنه مش بالضرورة يكون الحل الأمثل المطلق (`Not necessarily the best solution`)."
        ],
        examTip: "احفظ 4 كلمات مفتاحية من `Slide 16`: `Search space = State space`، كل نقطة = `One feasible solution`، البحث عن الحل = البحث عن `Extreme (minimum or maximum)`، والـ `GA` تبحث عن `Suitable solution (not necessarily the best solution)`."
      }
    },
    {
      id: "ail2-ga-outline",
      titleEn: "Genetic Algorithm Basic Description & Complete Flowchart",
      isSupplement: false,
      slideRef: "Lecture 2 · Slides 17–18",
      blocks: [
        {
          type: "list",
          titleEn: "Basic Description of a Genetic Algorithm (Slide 17)",
          items: [
            { leadEn: "Evolutionary Inspiration:", textEn: "Inspired by Darwin's theory about evolution — the solution to a problem solved by GA is evolved." },
            { leadEn: "Population:", textEn: "The algorithm starts with a set of solutions (represented by chromosomes) called the population." },
            { leadEn: "Generational Improvement:", textEn: "Solutions from one population are taken and used to form a new population, motivated by the hope that the new population will be better than the old one." },
            { leadEn: "Fitness-Based Selection:", textEn: "Solutions selected to form new solutions (offspring) are chosen according to their fitness — the more suitable they are, the more chances they have to reproduce." },
            { leadEn: "Repetition & Termination:", textEn: "This process is repeated until some termination condition (for example, number of populations or improvement of the best solution) is satisfied." }
          ]
        },
        {
          type: "diagram",
          titleEn: "Complete Genetic Algorithm Flowchart (Slide 18)",
          svg: `<svg viewBox="0 0 560 440" width="540" height="425" xmlns="http://www.w3.org/2000/svg" font-family="Inter, sans-serif">
            <defs>
              <marker id="gaArrow" markerWidth="9" markerHeight="9" refX="7.5" refY="3.5" orient="auto">
                <polygon points="0 0, 9 3.5, 0 7" fill="#0f172a"/>
              </marker>
              <marker id="gaLoopArrow" markerWidth="9" markerHeight="9" refX="7.5" refY="3.5" orient="auto">
                <polygon points="0 0, 9 3.5, 0 7" fill="#dc2626"/>
              </marker>
              <marker id="gaYesArrow" markerWidth="9" markerHeight="9" refX="7.5" refY="3.5" orient="auto">
                <polygon points="0 0, 9 3.5, 0 7" fill="#15803d"/>
              </marker>
            </defs>
            <rect x="8" y="8" width="544" height="424" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>

            <rect x="135" y="24" width="210" height="36" rx="7" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.8"/>
            <text x="240" y="47" fill="#0c4a6e" font-size="13.5" font-weight="700" text-anchor="middle">Initialize Population</text>
            <line x1="240" y1="60" x2="240" y2="82" stroke="#0f172a" stroke-width="2" marker-end="url(#gaArrow)"/>

            <rect x="135" y="85" width="210" height="36" rx="7" fill="#fef3c7" stroke="#d97706" stroke-width="1.8"/>
            <text x="240" y="108" fill="#78350f" font-size="13.5" font-weight="700" text-anchor="middle">Evaluation</text>
            <line x1="240" y1="121" x2="240" y2="143" stroke="#0f172a" stroke-width="2" marker-end="url(#gaArrow)"/>

            <rect x="135" y="146" width="210" height="36" rx="7" fill="#ede9fe" stroke="#7c3aed" stroke-width="1.8"/>
            <text x="240" y="169" fill="#4c1d95" font-size="13.5" font-weight="700" text-anchor="middle">Selection</text>
            <line x1="240" y1="182" x2="240" y2="204" stroke="#0f172a" stroke-width="2" marker-end="url(#gaArrow)"/>

            <rect x="135" y="207" width="210" height="36" rx="7" fill="#fce7f3" stroke="#db2777" stroke-width="1.8"/>
            <text x="240" y="230" fill="#831843" font-size="13.5" font-weight="700" text-anchor="middle">Crossover</text>
            <line x1="240" y1="243" x2="240" y2="265" stroke="#0f172a" stroke-width="2" marker-end="url(#gaArrow)"/>

            <rect x="135" y="268" width="210" height="36" rx="7" fill="#ffedd5" stroke="#ea580c" stroke-width="1.8"/>
            <text x="240" y="291" fill="#7c2d12" font-size="13.5" font-weight="700" text-anchor="middle">Mutation</text>
            <line x1="240" y1="304" x2="240" y2="320" stroke="#0f172a" stroke-width="2" marker-end="url(#gaArrow)"/>

            <polygon points="240,322 332,350 240,378 148,350" fill="#ffffff" stroke="#334155" stroke-width="2"/>
            <text x="240" y="346" fill="#0f172a" font-size="11.5" font-weight="700" text-anchor="middle">Termination</text>
            <text x="240" y="361" fill="#0f172a" font-size="11.5" font-weight="700" text-anchor="middle">Criterion ?</text>

            <polyline points="332,350 426,350 426,103 349,103" fill="none" stroke="#dc2626" stroke-width="2.4" marker-end="url(#gaLoopArrow)"/>
            <rect x="355" y="330" width="38" height="18" rx="4" fill="#fee2e2"/>
            <text x="374" y="343" fill="#b91c1c" font-size="11.5" font-weight="700" text-anchor="middle">NO</text>
            <text x="482" y="228" fill="#b91c1c" font-size="11" font-weight="600" text-anchor="middle">Next Generation</text>
            <text x="482" y="243" fill="#b91c1c" font-size="10.5" text-anchor="middle">(Back to Evaluation)</text>

            <line x1="240" y1="378" x2="240" y2="394" stroke="#15803d" stroke-width="2.2" marker-end="url(#gaYesArrow)"/>
            <rect x="249" y="378" width="36" height="17" rx="4" fill="#dcfce7"/>
            <text x="267" y="390" fill="#15803d" font-size="11.5" font-weight="700" text-anchor="middle">yes</text>

            <rect x="135" y="396" width="210" height="30" rx="7" fill="#dcfce7" stroke="#15803d" stroke-width="1.8"/>
            <text x="240" y="416" fill="#14532d" font-size="13.5" font-weight="700" text-anchor="middle">Solution Set</text>
          </svg>`
        }
      ],
      detailExplainAr: {
        summary: "الشريحتان `17` و `18` بيشرحوا الآلية العامة للخوارزمية الجينية والمخطط الانسيابي الرسمي (`Flowchart`) اللي هيفضل مرافقنا طول الكورس. ركّز جداً في ترتيب الخطوات وفي نقطة رجوع سهم الـ `NO` في حلقة التكرار!",
        points: [
          "البداية بتكون بتكوين مجتمع (`Population`) وهو مجموعة من الحلول الممثلة في صورة كروموسومات (`Set of solutions represented by chromosomes`).",
          "بناخد حلول من المجتمع الحالي ونكوّن منها مجتمع جديد على أمل إن الجيل الجديد يكون أحسن من الجيل القديم. اختيار الآباء لتكوين الأبناء (`Offspring`) بيتم بناءً على صلاحيتهم (`Fitness`): كل ما كان الحل أنسب وصلاحيته أعلى، زادت فرصته في التكاثر (`The more suitable they are, the more chances they have to reproduce`).",
          "ترتيب المراحل الست في مخطط `Slide 18` بالظبط: `Initialize Population` ← `Evaluation` ← `Selection` ← `Crossover` ← `Mutation` ← شرط التوقف `Termination Criterion ?`.",
          "نقطة امتحان خطيرة جداً في الرسمة: لو شرط التوقف لم يتحقق (`NO`)، السهم بيرجع لفين؟ بيرجع لمرحلة التقييم (`Evaluation`) مش لـ `Initialize Population`! لأن `Initialize Population` بتحصل مرة واحدة بس في البداية، أما الجيل الجديد اللي طلع من `Crossover` و `Mutation` محتاج يتقيّم في `Evaluation` عشان نبدأ الدورة اللي بعدها.",
          "أمثلة شروط التوقف (`Termination conditions`) المذكورة في `Slide 17`: الوصول لعدد محدد من الأجيال/المجتمعات (`Number of populations`) أو تحقق تحسّن معين في أفضل حل (`Improvement of the best solution`) — وعندها بيخرج فرع `yes` إلى `Solution Set`."
        ],
        examTip: "فخ كلاسيكي في الامتحان: في مخطط `GA` (`Slide 18`)، فرع `NO` من `Termination Criterion?` بيرجع إلى `Evaluation` (مش `Initialize Population` ومش `Selection`)!"
      }
    },
    {
      id: "ail2-ga-steps",
      titleEn: "Step-by-Step GA Operators (Initialize, Evaluation, Selection, Crossover & Mutation)",
      isSupplement: false,
      slideRef: "Lecture 2 · Slides 19–23",
      blocks: [
        {
          type: "list",
          titleEn: "The Five Core Steps of the Basic GA",
          ordered: true,
          items: [
            { leadEn: "Initialize Population (Slide 19):", textEn: "Generate a random population of n chromosomes (suitable solutions for the problem)." },
            { leadEn: "Evaluation (Slide 20):", textEn: "Evaluate the fitness f(x) of each chromosome x in the population." },
            { leadEn: "Selection (Slide 21):", textEn: "Select chromosomes from the population according to their fitness (the better fitness, the bigger chance to be selected) to be parents for crossover. Example selection methods: roulette wheel function, tournament, rank selection, and steady state selection." },
            { leadEn: "Crossover (Slide 22):", textEn: "With a crossover probability, cross over the parents to form new offspring (children). If no crossover was performed, offspring is an exact copy of parents. Various types exist, such as single-point and two-point crossover." },
            { leadEn: "Mutation (Slide 23):", textEn: "With a mutation probability, mutate new offspring at each locus (position in chromosome)." }
          ]
        },
        {
          type: "diagram",
          titleEn: "Single-Point vs. Two-Point Crossover Illustration (Slide 22)",
          svg: `<svg viewBox="0 0 650 220" width="630" height="214" xmlns="http://www.w3.org/2000/svg" font-family="Inter, sans-serif">
            <rect x="6" y="6" width="638" height="208" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>

            <!-- Left: Single-Point Crossover -->
            <text x="172" y="29" fill="#0f172a" font-size="13.5" font-weight="700" text-anchor="middle">Single-Point Crossover</text>
            <text x="58" y="66" fill="#334155" font-size="12.5" font-weight="600" text-anchor="end">Parents</text>
            <rect x="68" y="46" width="220" height="14" rx="2" fill="#dc2626"/>
            <rect x="68" y="68" width="220" height="14" rx="2" fill="#15803d"/>

            <text x="188" y="114" fill="#475569" font-size="11.5" font-weight="600" text-anchor="middle">crossover point</text>

            <text x="58" y="160" fill="#334155" font-size="12.5" font-weight="600" text-anchor="end">Children</text>
            <rect x="68" y="138" width="68" height="14" rx="2" fill="#dc2626"/>
            <rect x="136" y="138" width="152" height="14" rx="2" fill="#15803d"/>
            <rect x="68" y="160" width="68" height="14" rx="2" fill="#15803d"/>
            <rect x="136" y="160" width="152" height="14" rx="2" fill="#dc2626"/>

            <line x1="136" y1="38" x2="136" y2="184" stroke="#0f172a" stroke-width="2.4"/>

            <!-- Divider -->
            <line x1="325" y1="22" x2="325" y2="198" stroke="#cbd5e1" stroke-width="1.4" stroke-dasharray="5,4"/>

            <!-- Right: Two-Point Crossover -->
            <text x="488" y="29" fill="#0f172a" font-size="13.5" font-weight="700" text-anchor="middle">Two-Point Crossover</text>
            <text x="386" y="66" fill="#334155" font-size="12.5" font-weight="600" text-anchor="end">Parents</text>
            <rect x="396" y="46" width="220" height="14" rx="2" fill="#dc2626"/>
            <rect x="396" y="68" width="220" height="14" rx="2" fill="#15803d"/>

            <text x="506" y="114" fill="#475569" font-size="11.5" font-weight="600" text-anchor="middle">crossover points</text>

            <text x="386" y="160" fill="#334155" font-size="12.5" font-weight="600" text-anchor="end">Children</text>
            <rect x="396" y="138" width="54" height="14" rx="2" fill="#dc2626"/>
            <rect x="450" y="138" width="112" height="14" rx="2" fill="#15803d"/>
            <rect x="562" y="138" width="54" height="14" rx="2" fill="#dc2626"/>

            <rect x="396" y="160" width="54" height="14" rx="2" fill="#15803d"/>
            <rect x="450" y="160" width="112" height="14" rx="2" fill="#dc2626"/>
            <rect x="562" y="160" width="54" height="14" rx="2" fill="#15803d"/>

            <line x1="450" y1="38" x2="450" y2="184" stroke="#0f172a" stroke-width="2.4"/>
            <line x1="562" y1="38" x2="562" y2="184" stroke="#0f172a" stroke-width="2.4"/>
          </svg>`
        }
      ],
      detailExplainAr: {
        summary: "الشرائح من `19` إلى `23` بتفصّل كل مربع من المربعات الخمسة في مخطط الخوارزمية الجينية واحد ورا التاني. كل خطوة فيها معلومة امتحانية محددة جداً — خصوصاً أسماء طرق الاختيار الأربعة، وماذا يحدث لو ما حصلش `Crossover`، ومعنى الطفرة عند كل `Locus`.",
        points: [
          "الخطوة 1 — `Initialize Population` (`Slide 19`): توليد مجتمع عشوائي من `n` كروموسوم (`Random population of n chromosomes`) بحيث يمثل كل كروموسوم حلاً مناسباً للمشكلة.",
          "الخطوة 2 — `Evaluation` (`Slide 20`): حساب قيمة دالة الصلاحية `f(x)` لكل كروموسوم `x` موجود في المجتمع لتحديد مدى جودته.",
          "الخطوة 3 — `Selection` (`Slide 21`): اختيار كروموسومات من المجتمع حسب صلاحيتها (كل ما زادت الـ `Fitness` زادت فرصة اختيارها كآباء للتهجين). والسلايد بتذكر `4` طرق اختيار شهيرة لازم تحفظ أسماءهم بالظبط: عجلة الروليت (`Roulette wheel function`)، والبطولة (`Tournament`)، والاختيار بالرتبة (`Rank selection`)، واختيار الحالة المستقرة (`Steady state selection`).",
          "الخطوة 4 — `Crossover` (`Slide 22`): بناءً على احتمال التهجين (`Crossover probability`) بنزاوج الأبوين لتكوين أبناء (`Offspring / children`). قاعدة امتحان خطيرة جداً: **إذا لم يتم تنفيذ التهجين، فإن الأبناء يكونون نسخة طبق الأصل من الأبوين** (`If no crossover was performed, offspring is an exact copy of parents`). ومن أنواعه: التهجين أحادي النقطة (`Single-point`: نبدّل الجزء اللي بعد نقطة قطع واحدة) وثنائي النقطة (`Two-point`: نبدّل الجزء الأوسط المحصور بين نقطتي قطع).",
          "الخطوة 5 — `Mutation` (`Slide 23`): بناءً على احتمال الطفرة (`Mutation probability`) نعمل تغيير عشوائي في الأبناء الجدد عند كل موقع جيني (`At each locus / position in chromosome`) للحفاظ على التنوع ومنع الجمود."
        ],
        examTip: "احفظ ثلاث لقطات امتحان من الشرائح `21–23`: (1) طرق الاختيار الأربعة (`Roulette wheel`, `Tournament`, `Rank`, `Steady state`)؛ (2) لو لم يحدث `Crossover` فالأبناء `Exact copy of parents`؛ (3) الـ `Mutation` تُطبَّق باحتمال طفرة عند كل `Locus`."
      }
    },
    {
      id: "ail2-comments-elitism",
      titleEn: "Genetic Algorithm Design Comments & Elitism",
      isSupplement: false,
      slideRef: "Lecture 2 · Slide 24",
      blocks: [
        {
          type: "text",
          textEn: "The outline of a basic GA is very general; many components can be implemented differently depending on the problem."
        },
        {
          type: "list",
          titleEn: "Key Implementation Questions & Elitism",
          ordered: true,
          items: [
            { leadEn: "Chromosome Creation & Encoding:", textEn: "The first question is how to create chromosomes and what type of encoding to choose. Crossover and mutation are directly connected with this choice." },
            { leadEn: "Parent Selection:", textEn: "The next question is how to select parents for crossover. This can be done in many ways, with the main idea being to select the better parents (in the hope that better parents will produce better offspring)." },
            { leadEn: "Elitism (Preserving the Best Solution):", textEn: "Making a new population solely from new offspring can cause the loss of the best chromosome from the last population. To prevent this, elitism is often used: at least one best solution is copied without changes to the new population, so the best solution found can survive to the end of the run." }
          ]
        }
      ],
      detailExplainAr: {
        summary: "آخر شريحة محتوى في المحاضرة الثانية (`Slide 24`) بتناقش ثلاث قضايا تصميمية حاسمة لما تيجي تطبّق `GA` على أي مشكلة حقيقية: اختيار التشفير (`Encoding`) وعلاقته بالعمليات الوراثية، اختيار الآباء، وأخيراً مفهوم النخبوية (`Elitism`) اللي بيحمي أفضل حل من الضياع.",
        points: [
          "الهيكل العام للـ `GA` مرن جداً (`Very general`)، يعني الخطوات الأساسية ثابتة لكن تفاصيل التنفيذ بتختلف من مشكلة للتانية.",
          "أول سؤال تصميمي: إزاي نكوّن الكروموسومات ونختار نوع التشفير (`Encoding` — مثلاً ثنائي `Binary` أو أرقام حقيقية أو تبديلات)؟ ولاحظ المعلومة المهمة في السلايد: اختيار التشفير مرتبط ارتباطاً مباشراً بطريقتي `Crossover` و `Mutation` (مثلاً طفرة البت `0 ↔ 1` بتصلح للتشفير الثنائي بس، مش لتشفير القيم الحقيقية!).",
          "ثاني سؤال تصميمي: إزاي نختار الآباء للتهجين (`Select parents for crossover`)؟ رغم تعدد الطرق، الفكرة الأساسية واحدة: اختيار الآباء الأفضل على أمل إنهم ينتجوا أبناء أفضل (`Better parents will produce better offspring`).",
          "مشكلة خطيرة وحلّها (`Elitism`): لو كوّنا الجيل الجديد بالكامل من الأبناء الجدد (`Only by new offspring`)، ممكن الـ `Crossover` والـ `Mutation` يبوّظوا أو يضيعوا أفضل كروموسوم وصلنا له في الجيل السابق (`Loss of the best chromosome`)! الحل هو النخبوية (`Elitism`): بننسخ أفضل حل واحد على الأقل **بدون أي تعديل** (`At least one best solution is copied without changes`) مباشرة للجيل الجديد، عشان نضمن إن أفضل حل اكتشفناه يفضل عايش ومحفوظ لحد نهاية تشغيل الخوارزمية (`Survive to end of run`)."
        ],
        examTip: "سؤالين مضمونين من `Slide 24`: (1) الـ `Encoding` متصل مباشرة بـ `Crossover` و `Mutation`؛ (2) تعريف وفائدة `Elitism`: نسخ أفضل حل واحد على الأقل بدون تغييرات (`Without changes`) للمجتمع الجديد لمنع فقدان أفضل كروموسوم وضمان بقائه حتى نهاية التشغيل."
      }
    }
  ],
  mcqs: [
    {
      num: 1,
      questionEn: "According to Slide 13, Genetic Algorithms are part of which branch of AI, and what core biological theory inspires them?",
      options: {
        A: "Hard Computing; inspired by Newton's laws of motion",
        B: "Evolutionary computing; inspired by Darwin's theory about evolution (the solution is evolved)",
        C: "Computational Geometry; inspired by Euclidean axioms",
        D: "Statistical regression; inspired by Bayes' theorem"
      },
      answer: "B",
      hintAr: {
        questionExplain: "السؤال بيسأل عن معلومتين أساسيتين في شريحة المقدمة (`Slide 13`) من المحاضرة الثانية: الخوارزميات الجينية (`Genetic Algorithms`) بتنتمي لأنهي فرع من الذكاء الاصطناعي، ومستوحاة من نظرية مين؟",
        conceptClue: "افتكر عنوان المحاضرة الثانية بالكامل وشريحة `Introduction`: الكلمة الأساسية هي «التطور» — الفرع اسمه الحوسبة التطورية، والنظرية البيولوجية الشهيرة في التطور صاحبها عالم أحياء إنجليزي معروف، والنتيجة إن الحل نفسه «يتطور».",
        watchOut: "استبعد فوراً أي نظرية فيزيائية أو هندسية أو إحصائية كلاسيكية — الخوارزميات الجينية مستوحاة من نظرية بيولوجية تطورية!"
      },
      whyEn: "Slide 13 states: 'Genetic algorithms are a part of evolutionary computing, which is a rapidly growing area of artificial intelligence... inspired by Darwin's theory about evolution. Simply said, solution to a problem solved by genetic algorithms is evolved.'",
      explanationAr: {
        questionExplain: "السؤال بيختبر معرفتك الدقيقة بموقع الخوارزميات الجينية (`Genetic Algorithms`) داخل الذكاء الاصطناعي والنظرية البيولوجية الملهمة لها كما وردت في `Slide 13` من المحاضرة الثانية.",
        summary: "الخوارزميات الجينية (`Genetic Algorithms`) جزء من الحوسبة التطورية (`Evolutionary computing`) داخل الذكاء الاصطناعي، ومستوحاة من نظرية داروين في التطور (`Darwin's theory about evolution`)، حيث يتم تطوير الحل عبر الأجيال (`Solution is evolved`).",
        details: [
          "الشريحة `13` بتبدأ بتحديد موقع الخوارزميات الجينية في خريطة الذكاء الاصطناعي: هي جزء أساسي من الحوسبة التطورية (`Evolutionary computing`) الذي يُعد مجالاً سريع النمو في الذكاء الاصطناعي (`Rapidly growing area of AI`).",
          "مصدر الإلهام المباشر للخوارزميات الجينية هو نظرية التطور لداروين (`Darwin's theory about evolution`) القائمة على الانتخاب الطبيعي وتوريث الصفات الأصلح عبر الأجيال.",
          "الخلاصة الشهيرة في السلايد: الحل لمشكلة تُحل بالخوارزميات الجينية لا يُحسب بمعادلة مغلقة مباشرة بل «يتطور» (`Solution is evolved`) تدريجياً جيلاً بعد جيل."
        ],
        whyOthersWrong: "• الاختيار (A): غلط لأن `GA` تنتمي لـ `Soft Computing` وليس `Hard Computing`، وليست مستوحاة من قوانين نيوتن.\n• الاختيار (C): غلط لأن `Computational Geometry` تبع أمثلة `Hard Computing` في المحاضرة الأولى ومش مرتبطة بـ `GA`.\n• الاختيار (D): غلط لأن نظرية بايز تبع الاحتمالات والإحصاء وليست مصدر إلهام الخوارزميات الجينية."
      }
    },
    {
      num: 2,
      questionEn: "In the Biological Background (Slide 14), what are chromosomes and what are genes?",
      options: {
        A: "Chromosomes are strings of DNA serving as a model for the whole organism, and genes are blocks of DNA each encoding a particular protein / trait",
        B: "Chromosomes are mental characteristics after birth, and genes are errors in copying",
        C: "Chromosomes are possible settings like blue or brown, and genes are physical cells",
        D: "Chromosomes are termination criteria, and genes are fitness functions"
      },
      answer: "A",
      hintAr: {
        questionExplain: "السؤال بيسأل عن التعريف البيولوجي الدقيق لكل من الكروموسومات (`Chromosomes`) والجينات (`Genes`) وعلاقتهما بالـ `DNA` والصفات (`Traits`) كما وردت في `Slide 14`.",
        conceptClue: "تخيل السلسلة الوراثية داخل الخلية: الكروموسومات هي سلاسل طويلة من الـ `DNA` تمثل نموذج الكائن كله، والكروموسوم الواحد متقسم لكتل أصغر من الـ `DNA` اسمها الجينات، وكل جين بيشفّر بروتين معين أو صفة (`Trait`) زي لون العين.",
        watchOut: "ما تخلطش بين تعريف الكروموسوم والجين وبين تعريف `Alleles` (القيم زي أزرق/بني) أو `Phenotype` (الصفات العقلية والجسدية بعد الولادة)!"
      },
      whyEn: "Slide 14: Chromosomes are strings of DNA serving as a model for the whole organism; a chromosome consists of genes (blocks of DNA), and each gene encodes a particular protein / trait (e.g., color of eyes).",
      explanationAr: {
        questionExplain: "السؤال بيختبر فهمك وحفظك للتعريف البيولوجي الدقيق لكل من الكروموسومات (`Chromosomes`) والجينات (`Genes`) ودور الـ `DNA` في تمثيل الكائن الحي وصفاته في `Slide 14`.",
        summary: "الكروموسومات (`Chromosomes`) هي سلاسل من الـ `DNA` تعمل كنموذج للكائن الحي كله، بينما الجينات (`Genes`) هي كتل من الـ `DNA` داخل الكروموسوم يشفّر كل منها بروتيناً معيناً أو صفة (`Trait`) مثل لون العين.",
        details: [
          "جميع الكائنات الحية تتكون من خلايا (`Cells`)، وفي كل خلية داخل الكائن الحي توجد نفس مجموعة الكروموسومات (`Same set of chromosomes`).",
          "الكروموسومات عبارة عن سلاسل من الـ `DNA` (`Strings of DNA`) وتعمل كنموذج شامل للكائن الحي بأكمله (`Serves as a model for the whole organism`).",
          "يتكون الكروموسوم الواحد من جينات (`Blocks of DNA`)، وكل جين يشفّر بروتيناً معيناً (`Particular protein`) أو ببساطة يشفّر صفة محددة (`Trait`) مثل لون العين (`Color of eyes`) — وده المقابل المباشر لتمثيل الحل ومتغيراته في الخوارزميات الجينية."
        ],
        whyOthersWrong: "• الاختيار (B): غلط لأن الصفات العقلية بعد الولادة تخص `Phenotype`، وأخطاء النسخ هي سبب `Mutation` (`Slide 15`).\n• الاختيار (C): غلط لأن القيم الممكنة مثل `blue` أو `brown` تُسمى `Alleles` وليس `Chromosomes`.\n• الاختيار (D): غلط لأن شروط التوقف ودوال الصلاحية مصطلحات خوارزمية وليست التعريف البيولوجي للكروموسومات والجينات."
      }
    },
    {
      num: 3,
      questionEn: "In biological terminology (Slide 14), what is the exact difference between 'Alleles' and 'Locus'?",
      options: {
        A: "Alleles are all chromosomes in a cell, while Locus is the organism's intelligence",
        B: "Alleles are copying errors in DNA, while Locus is the process of recombination",
        C: "Alleles are the possible settings for a trait (e.g., blue, brown), while Locus is a gene's specific position in the chromosome",
        D: "Alleles are the gene's position in the chromosome, while Locus is the color of eyes"
      },
      answer: "C",
      hintAr: {
        questionExplain: "السؤال بيقارن بين مصطلحين بيولوجيين مهمين جداً في `Slide 14` (وبيظهروا تاني في خطوة الطفرة في `Slide 23`): الأليلات (`Alleles`) والموقع الجيني (`Locus`). إيه الفرق الدقيق بينهم؟",
        conceptClue: "فكّر في مثال لون العين من السلايد: لو الصفة هي «لون العين»، فيه كلمة بتعبر عن «القيم أو الإعدادات الممكنة» للصفة دي (زي أزرق أو بني)، وكلمة لاتينية معناها «مكان / موضع» بتعبر عن مكان الجين نفسه على شريط الكروموسوم.",
        watchOut: "الفخ المباشر هو الاختيار (D) اللي عكس التعريفين مع بعض! تأكد كويس مين فيهم «القيمة» ومين فيهم «الموقع»."
      },
      whyEn: "Slide 14: 'Possible settings for a trait (e.g. blue, brown) are called alleles. Each gene has its own position in the chromosome. This position is called locus.'",
      explanationAr: {
        questionExplain: "السؤال بيختبر التفرقة الدقيقة بين مصطلحين بيولوجيين أساسيين في `Slide 14`: الأليلات (`Alleles`) والموقع الجيني (`Locus`)، مع ربطهما بالأمثلة الواردة في المحاضرة.",
        summary: "الأليلات (`Alleles`) هي الإعدادات أو القيم الممكنة لصفة معينة (مثل `blue` و `brown` للون العين)، أما الـ `Locus` فهو الموضع المحدد للجين داخل الكروموسوم (`Position in the chromosome`).",
        details: [
          "مثال السلايد للتوضيح المباشر: الصفة (`Trait`) هي لون العين (`Color of eyes`) ← أما القيم أو الإعدادات الممكنة للصفة دي (`Possible settings`) فهي الأليلات (`Alleles`) مثل `blue` أو `brown`.",
          "في الخوارزميات الجينية لو عندك كروموسوم ثنائي مثل `10110`: كل خانة أو موضع في السلسلة يُسمى `Locus` (مثلاً الموضع رقم `1` أو `2`)، أما القيم الممكنة جوه الخانة (`0` أو `1`) فتقابل `Alleles`!",
          "مصطلح `Locus` مهم جداً لأنه هيتكرر تاني نصاً في `Slide 23` عند تعريف الطفرة: `Mutate new offspring at each locus (position in chromosome)`."
        ],
        whyOthersWrong: "• الاختيار (A): غلط لأن كل الكروموسومات في الخلية تُسمى `Genome`، والذكاء مثال على `Phenotype`.\n• الاختيار (B): غلط لأن أخطاء نسخ الـ `DNA` تسبب `Mutation`، وإعادة التركيب هي `Crossover`.\n• الاختيار (D): غلط لأنه عكس التعريفين تماماً؛ `Locus` هو الموقع في الكروموسوم وليس `Alleles`."
      }
    },
    {
      num: 4,
      questionEn: "Which statement accurately distinguishes Genome, Genotype, and Phenotype according to Slide 14?",
      options: {
        A: "Genome = a single allele; Genotype = physical traits; Phenotype = all chromosomes",
        B: "Genome = copying errors; Genotype = fitness score; Phenotype = crossover point",
        C: "Genome = eye color; Genotype = intelligence; Phenotype = complete DNA strings",
        D: "Genome = complete set of genetic material (all chromosomes); Genotype = particular set of genes in the genome; Phenotype = physical and mental characteristics (e.g., eye color, intelligence)"
      },
      answer: "D",
      hintAr: {
        questionExplain: "السؤال بيقارن بين الثلاثي البيولوجي الأشهر في `Slide 14`: `Genome`، و `Genotype`، و `Phenotype` — المطلوب مطابقة كل مصطلح بالتعريف الدقيق والأمثلة الواردة في السلايد.",
        conceptClue: "رتّبهم من الأشمل للأظهر: أول واحد بيضم المادة الوراثية كلها (كل الكروموسومات)؛ وتاني واحد هو مجموعة جينات محددة داخلها؛ وتالت واحد (اللي بيبدأ بـ `Pheno` من «ظاهري») هو الصفات الجسدية والعقلية اللي بتظهر بعد الولادة زي لون العين والذكاء.",
        watchOut: "ما تخلطش بين `Genotype` (التركيب الجيني الداخلي) و `Phenotype` (الصفات الجسدية والعقلية الظاهرة اللي بتتطور بعد الولادة)!"
      },
      whyEn: "Slide 14: Genome = complete set of genetic material (all chromosomes); Genotype = particular set of genes in genome; Phenotype = organism's physical and mental characteristics developed after birth (e.g., eye color, intelligence).",
      explanationAr: {
        questionExplain: "السؤال بيختبر حفظك الدقيق وفهمك للفرق بين الثلاثي البيولوجي `Genome` و `Genotype` و `Phenotype` مع الأمثلة المذكورة لكل منها في `Slide 14`.",
        summary: "الـ `Genome` هو المجموعة الكاملة للمادة الوراثية (جميع الكروموسومات)، والـ `Genotype` هو مجموعة معينة من الجينات داخل الـ `Genome`، أما الـ `Phenotype` فهو الصفات الجسدية والعقلية الظاهرة للكائن (مثل لون العين والذكاء) والتي تنشأ عن الـ `Genotype` مع التطور بعد الولادة.",
        details: [
          "`Genome`: كل المادة الوراثية للكائن (`Complete set of genetic material / all chromosomes`).",
          "`Genotype`: مجموعة محددة من الجينات داخل الـ `Genome` (`Particular set of genes in genome`) — وفي `GA` بنعتبر الكروموسوم المشفّر هو الـ `Genotype`.",
          "`Phenotype`: الصفات الجسدية والعقلية (`Physical and mental characteristics`) زي `Eye color` و `Intelligence` التي تتطور بعد الولادة اعتماداً على الـ `Genotype` — وفي `GA` بتقابل الحل الفعلي بعد فك تشفيره."
        ],
        whyOthersWrong: "• الاختيار (A): غلط لأنه خلط التعريفات تماماً فجعل `Genome` مجرد أليل واحد و `Phenotype` كل الكروموسومات.\n• الاختيار (B): غلط لأن أخطاء النسخ ودرجة الصلاحية ونقطة التهجين ليسوا تعريفات `Genome/Genotype/Phenotype`.\n• الاختيار (C): غلط لأن لون العين والذكاء كلاهما أمثلة على `Phenotype` وليسا تعريفاً لـ `Genome` و `Genotype`."
      }
    },
    {
      num: 5,
      questionEn: "During biological reproduction (Slide 15), which process occurs FIRST, and what mainly causes Mutation?",
      options: {
        A: "Recombination (or crossover) occurs first; mutation then slightly changes DNA elements, mainly caused by errors in copying genes from parents",
        B: "Mutation always occurs before cells exist; recombination is caused by fitness evaluation",
        C: "Elitism occurs first; mutation completely erases all chromosomes from both parents",
        D: "Selection occurs after termination; mutation is caused by mathematical integration"
      },
      answer: "A",
      hintAr: {
        questionExplain: "السؤال بيسأل عن نقطتين محددتين في `Slide 15` (`Biological Background cont'd`): أثناء التكاثر البيولوجي (`Reproduction`)، أنهي عملية بتحصل الأول، وإيه السبب الرئيسي لحدوث الطفرة (`Mutation`)؟",
        conceptClue: "تتبع سيناريو التكاثر في `Slide 15` بالترتيب: أولاً جينات الأبوين بتتجمع وتعيد التركيب لتكوين الكروموسوم الجديد، وبعدها الأبناء الجدد ممكن يحصل فيهم تغيير بسيط في الـ `DNA` بسبب أخطاء في نسخ الجينات.",
        watchOut: "ركز في «الترتيب» (مين بيحصل الأول) وفي «السبب الرئيسي للطفرة» (أخطاء النسخ من الأبوين مش مسح الكروموسومات بالكامل)!"
      },
      whyEn: "Slide 15: 'During reproduction, first occurs recombination (or crossover)... The new created offspring can then be mutated. Mutation means that the elements of DNA are a bit changed. These changes are mainly caused by errors in copying genes from parents.'",
      explanationAr: {
        questionExplain: "السؤال بيختبر تفاصيل عملية التكاثر البيولوجي (`Reproduction`) وترتيب حدوث التهجين والطفرة (`Mutation`) والسبب الرئيسي لحدوث الطفرة في `Slide 15`.",
        summary: "أثناء التكاثر البيولوجي تحدث أولاً عملية إعادة التركيب أو التهجين (`Recombination / Crossover`) لتكوين الكروموسوم الجديد من جينات الأبوين، ثم يمكن أن تحدث طفرة (`Mutation`) بتغيير بسيط في عناصر الـ `DNA`، وسببها الرئيسي هو أخطاء في نسخ الجينات من الأبوين (`Errors in copying genes from parents`).",
        details: [
          "الخطوة الأولى في التكاثر هي `Recombination (or crossover)`: تجمع جينات الأبوين بطريقة ما لتشكيل كروموسوم جديد كامل (`Whole new chromosome`).",
          "الخطوة الثانية هي `Mutation`: تغيير طفيف (`A bit changed`) في عناصر الـ `DNA` الخاصة بالابن الجديد (`New created offspring`).",
          "السبب الرئيسي للطفرة المذكور نصاً في السلايد: `Mainly caused by errors in copying genes from parents` — وده نفس الترتيب اللي بنطبّقه في `GA` (`Crossover` ثم `Mutation`)."
        ],
        whyOthersWrong: "• الاختيار (B): غلط لأنه عكس الترتيب وزعم إن إعادة التركيب ناتجة عن تقييم الصلاحية.\n• الاختيار (C): غلط لأن `Elitism` تقنية خوارزمية في `GA` (`Slide 24`) وليست أول خطوة في التكاثر البيولوجي، والطفرة تغير الـ `DNA` قليلاً فقط لا تمسح الكروموسومات بالكامل.\n• الاختيار (D): غلط لأن الاختيار لا يأتي بعد التوقف، والتكامل الرياضي لا علاقة له بالطفرة البيولوجية."
      }
    },
    {
      num: 6,
      questionEn: "According to Slide 15, how is the biological fitness of an organism measured?",
      options: {
        A: "By the total number of cells in its genome",
        B: "By the number of copying errors during mutation",
        C: "By the success of the organism in its life",
        D: "By the length of its DNA string in millimeters"
      },
      answer: "C",
      hintAr: {
        questionExplain: "السؤال بيسأل عن الجملة الأخيرة في `Slide 15`: في الخلفية البيولوجية، إزاي بتتقاس صلاحية الكائن الحي (`Fitness of an organism`)؟",
        conceptClue: "فكّر في المعنى الدارويني المباشر البسيط لكلمة «البقاء للأصلح»: الكائن الصالح هو الكائن اللي بينجح في التكيف والبقاء والتكاثر في حياته — السلايد عبرت عنها بجملة قصيرة جداً ومباشرة.",
        watchOut: "ماتتخدعش بالأرقام الفيزيائية زي عدد الخلايا أو طول سلسلة الـ `DNA` أو عدد أخطاء الطفرة — المعيار البيولوجي للـ `Fitness` سلوكي وحياتي!"
      },
      whyEn: "Slide 15 second bullet verbatim: 'The fitness of an organism is measured by success of the organism in its life.'",
      explanationAr: {
        questionExplain: "السؤال بيختبر التعريف البيولوجي المباشر لمقياس صلاحية الكائن الحي (`Fitness of an organism`) كما ورد بالنص في النقطة الثانية من `Slide 15`.",
        summary: "وفقاً للشريحة `15`، تُقاس صلاحية الكائن الحي (`Fitness of an organism`) بمدى نجاحه في حياته (`Measured by success of the organism in its life`).",
        details: [
          "النص الحرفي في `Slide 15` يقرر ببساطة: `The fitness of an organism is measured by success of the organism in its life`، أي أن المعيار هو النجاح الفعلي في البقاء والتكيف.",
          "في الطبيعة، الكائن الأكثر نجاحاً في البقاء والتكيف مع ظروف بيئته يمتلك فرصة أكبر للتكاثر وتمرير جيناته وخصائصه القوية للأجيال التالية.",
          "في الخوارزميات الجينية، نترجم هذا المفهوم البيولوجي مباشرة إلى دالة الصلاحية `f(x)` (`Fitness function`) التي تقيس مدى جودة أو نجاح الحل المرشح `x` في تحقيق هدف المشكلة."
        ],
        whyOthersWrong: "• الاختيار (A): غلط لأن عدد الخلايا لا يحدد صلاحية الكائن ولا يوجد مصطلح «خلايا داخل الجينوم».\n• الاختيار (B): غلط لأن أخطاء النسخ تسبب `Mutation` وليست مقياساً لصلاحية الكائن.\n• الاختيار (D): غلط لأن طول شريط الـ `DNA` بالمليمتر ليس مقياس الـ `Fitness` في السلايد ولا في البيولوجيا التطورية."
      }
    },
    {
      num: 7,
      questionEn: "In Slide 16, what is the 'Search Space' (also called 'State Space'), and what does each point in it represent?",
      options: {
        A: "The set of infeasible solutions that violate constraints; each point is an error message",
        B: "The space of all feasible solutions; each point represents one feasible solution marked by its value or fitness",
        C: "Only the single global optimum; each point represents one generation of the algorithm",
        D: "The computer memory allocated to store crossover points"
      },
      answer: "B",
      hintAr: {
        questionExplain: "السؤال بيسأل عن تعريف فضاء البحث (`Search Space` أو `State Space`) في `Slide 16`، وماذا تمثل كل نقطة داخل هذا الفضاء وكيف يتم تمييزها (`Marked`).",
        conceptClue: "افتكر إننا بندوّر على الحل جوه «كل الحلول الممكنة» (`Feasible solutions`): كل نقطة في الفضاء ده هي حل ممكن واحد، وبنحط عليه علامة أو تقييم يدل على قيمته أو صلاحيته للمشكلة.",
        watchOut: "استبعد فوراً أي اختيار بيقول «الحلول غير الممكنة» (`Infeasible`) أو بيحصر فضاء البحث في نقطة واحدة بس أو ذاكرة كمبيوتر!"
      },
      whyEn: "Slide 16: 'The space of all feasible solutions is called search space (also state space). Each point in the search space represents one feasible solution. Each feasible solution can be marked by its value or fitness for the problem.'",
      explanationAr: {
        questionExplain: "السؤال بيختبر تعريف فضاء البحث (`Search Space / State Space`) ومعنى كل نقطة داخله وكيفية تمييزها أو تقييمها وفقاً للشريحة `16` من المحاضرة الثانية.",
        summary: "فضاء البحث (`Search space` أو `State space`) هو فضاء جميع الحلول الممكنة (`All feasible solutions`)، وتمثل كل نقطة فيه حلاً ممكناً واحداً (`One feasible solution`) يمكن تقييمه أو تمييزه بقيمته أو صلاحيته (`Value or fitness`) للمشكلة.",
        details: [
          "الاسم المرادف المهم جداً في `Slide 16`: فضاء البحث (`Search space`) يُسمى أيضاً فضاء الحالات (`State space`)، وكلاهما يشير إلى نفس المفهوم.",
          "المقصود بالحلول الممكنة (`Feasible solutions`) هو كل الكائنات أو الحلول المرشحة التي يقع الحل المطلوب من بينها، وكل نقطة واحدة داخل الفضاء تمثل حلاً ممكناً واحداً.",
          "تمييز كل حل ممكن بقيمته أو صلاحيته (`Marked by its value or fitness for the problem`) هو ما يجعلنا قادرين على مقارنة النقاط وتوجيه البحث نحو أفضل نقطة (أو نقاط) في الفضاء."
        ],
        whyOthersWrong: "• الاختيار (A): غلط لأنه عكس التعريف تماماً؛ فضاء البحث يضم الحلول الممكنة (`Feasible`) وليس غير الممكنة (`Infeasible`).\n• الاختيار (C): غلط لأن فضاء البحث يضم كل الحلول الممكنة مش نقطة الحل الأمثل العالمي فقط، وكل نقطة تمثل حلاً واحداً مش جيلاً كاملاً.\n• الاختيار (D): غلط لأن فضاء البحث مفهوم رياضي/حوسبي يمثل كل الحلول الممكنة للمشكلة وليس مساحة رام لتخزين نقاط التهجين."
      }
    },
    {
      num: 8,
      questionEn: "According to Slide 16, looking for a solution in the search space is equivalent to looking for what, and how are points explored over time?",
      options: {
        A: "Looking for an average point; all points in the search space must be enumerated before starting",
        B: "Looking for a random mutation; points are deleted until the search space is empty",
        C: "Looking for a fixed constant; no new points are ever generated after initialization",
        D: "Looking for some extreme (minimum or maximum); at the beginning we have a few points and generate other points as the search continues"
      },
      answer: "D",
      hintAr: {
        questionExplain: "السؤال بيسأل عن الفقرة التانية في `Slide 16`: البحث عن الحل في فضاء البحث يكافئ رياضياً البحث عن إيه بالظبط، وإزاي عدد النقاط في الفضاء بيتطور من البداية مع استمرار عملية البحث؟",
        conceptClue: "في مسائل التحسين (`Optimization`) إحنا دايماً بندور على أعلى قيمة أو أقل قيمة (قيمة متطرفة)، وعشان فضاء البحث ضخم، ما بنبدأش بكل النقاط؛ بنبدأ بشوية نقط قليلة ونولّد نقط تانية وإحنا ماشيين.",
        watchOut: "استبعد أي اختيار بيقول بندور على المتوسط (`Average`) أو لازم نحصر كل النقاط قبل ما نبدأ أو ما بنولدش نقاط جديدة!"
      },
      whyEn: "Slide 16 bullet 2: 'The looking for a solution is then equal to looking for some extreme (minimum or maximum) in the search space. At the beginning search space usually contains a few points and we are generating other points as the process of finding solution continues.'",
      explanationAr: {
        questionExplain: "السؤال بيختبر فهمك لطبيعة البحث عن الحل باعتباره بحثاً عن قيمة متطرفة (`Extreme`) وكيفية توليد النقاط الجديدة في فضاء البحث كما ورد في `Slide 16`.",
        summary: "البحث عن الحل يكافئ البحث عن قيمة قصوى أو صغرى (`Extreme: minimum or maximum`) في فضاء البحث، وفي البداية نبدأ بعدد قليل من النقاط (`A few points`) ثم نولّد نقاطاً أخرى مع استمرار عملية البحث عن الحل.",
        details: [
          "الهدف في مسائل التحسين والبحث يكافئ إيجاد قيمة متطرفة (`Extreme`) — إما قيمة عظمى `Maximum` (مثل أعلى ربح أو أعلى صلاحية) أو قيمة صغرى `Minimum` (مثل أقل خطأ أو أقصر مسار).",
          "في البداية، يحتوي فضاء البحث المُستكشَف عادةً على عدد قليل من النقاط (`Usually contains a few points`) تمثل الجيل الابتدائي العشوائي في الخوارزمية الجينية.",
          "مع استمرار عملية البحث، نقوم بتوليد نقاط جديدة (`Generating other points`) عبر عمليات التكاثر (التهجين والطفرة) لاستكشاف مناطق أوسع والاقتراب من القيمة القصوى أو الصغرى."
        ],
        whyOthersWrong: "• الاختيار (A): غلط لأننا نبحث عن قيمة قصوى/صغرى (`Extreme`) لا متوسط، ولا نعدّد كل نقاط الفضاء قبل البدء.\n• الاختيار (B): غلط لأن الهدف ليس البحث عن طفرة عشوائية ولا إفراغ فضاء البحث.\n• الاختيار (C): غلط لأن الجوهر في `GA` والبحث التطوري هو توليد نقاط/حلول جديدة عبر الأجيال بعد البداية."
      }
    },
    {
      num: 9,
      questionEn: "Why are methods like Genetic Algorithms used when the search space is very complicated (Slide 16)?",
      options: {
        A: "To find a suitable solution (i.e., not necessarily the absolute best solution) when one does not know where to look or where to start",
        B: "To guarantee finding the single mathematically proven exact solution in one step",
        C: "To replace the need for any fitness evaluation of candidate points",
        D: "To convert complicated problems into simple sorting algorithms"
      },
      answer: "A",
      hintAr: {
        questionExplain: "السؤال بيسأل عن الفقرة التالتة في `Slide 16`: لما يكون البحث في فضاء البحث معقد جداً ومش عارفين نبدأ منين ولا ندور فين، بنستخدم طرق زي `Genetic Algorithm` علشان نلاقي إيه بالظبط؟",
        conceptClue: "افتكر الكلمتين اللي كانوا مكتوبين بالخط العريض (`Bold`) في آخر `Slide 16`: الفرق بين «حل مناسب» و «الحل الأفضل مطلقاً» — ده نفس المبدأ بتاع `Soft Computing` اللي درسناه في المحاضرة الأولى!",
        watchOut: "فخ شائع: ناس كتير بتفتكر إن `GA` بتضمن دايماً الحل الأفضل المطلق (`Best solution`) في خطوة واحدة — السلايد بتقول بوضوح `Suitable solution (i.e., not necessarily the best solution)`!"
      },
      whyEn: "Slide 16 bullet 3: 'Sometimes the search can be very complicated. One does not know where to look for the solution and where to start. There are many methods, how to find some suitable solution (i.e. not necessarily the best solution), for example Genetic Algorithm.'",
      explanationAr: {
        questionExplain: "السؤال بيختبر النقطة الختامية المهمة في `Slide 16` حول السبب وراء استخدام طرق مثل `Genetic Algorithm` في فضاءات البحث المعقدة، والفرق بين `Suitable` و `Best`.",
        summary: "عندما يكون فضاء البحث معقداً جداً ولا نعرف أين نبحث أو من أين نبدأ، نستخدم طرقاً مثل الخوارزمية الجينية (`Genetic Algorithm`) لإيجاد حل مناسب (`Suitable solution`)، أي ليس بالضرورة الحل الأمثل المطلق (`Not necessarily the best solution`).",
        details: [
          "في المشاكل المعقدة وفضاءات البحث الضخمة، لا يعرف الباحث مسبقاً أين يبحث عن الحل ولا من أين يبدأ (`One does not know where to look for the solution and where to start`).",
          "الخوارزميات الجينية (`Genetic Algorithms`) والأساليب الشبيهة تقدر تستكشف الفضاء المعقد بذكاء وتوصلنا لحل عملي ومناسب جداً (`Suitable solution`) في وقت وتكلفة معقولين.",
          "التمييز الصريح في السلايد بين `Suitable solution` و `Best solution` بيربط المحاضرة الثانية مباشرة بتعريف وخصائص `Soft Computing` في المحاضرة الأولى (قبول الحل التقريبي المفيد والمتين بدل اشتراط الحل الدقيق المطلق)."
        ],
        whyOthersWrong: "• الاختيار (B): غلط لأن `GA` خوارزمية تقريبية وتطورية لا تضمن إيجاد الحل الدقيق المطلق ولا تعمل في خطوة واحدة.\n• الاختيار (C): غلط لأن `GA` تعتمد أساساً على تقييم الصلاحية (`Fitness evaluation`) لتوجيه التطور.\n• الاختيار (D): غلط لأن `GA` لا تحوّل المشاكل المعقدة إلى خوارزميات ترتيب."
      }
    },
    {
      num: 10,
      questionEn: "In the basic description of a Genetic Algorithm (Slide 17), what is a 'population' and how are solutions chosen to produce offspring?",
      options: {
        A: "A population is a single chromosome, and offspring are created only from the weakest solutions",
        B: "A population is the termination criterion, and parents are always picked purely alphabetically",
        C: "A population is a set of solutions (represented by chromosomes), and solutions are selected according to their fitness — the more suitable they are, the more chances they have to reproduce",
        D: "A population is the set of mutation rates, and every solution has zero chance to reproduce"
      },
      answer: "C",
      hintAr: {
        questionExplain: "السؤال بيسأل عن مفهومين أساسيين في `Slide 17` (`Genetic Algorithm Basic Description`): يعني إيه مجتمع (`Population`)، وعلى أي أساس بنختار الحلول عشان تكوّن أبناء جدد (`Offspring`)؟",
        conceptClue: "افتكر إن الـ `GA` بتبدأ بمجموعة حلول (مش حل واحد!) كل حل منها مُمثّل بكروموسوم، ولما نيجي نختار الآباء بنمشي بمبدأ الانتخاب الطبيعي: كل ما كانت صلاحية الحل أعلى، زادت فرصته في التكاثر.",
        watchOut: "استبعد أي اختيار بيحصر الـ `Population` في كروموسوم واحد بس، أو بيختار أضعف الحلول، أو بيختار أبجدياً!"
      },
      whyEn: "Slide 17: 'Algorithm is started with a set of solutions (represented by chromosomes) called population... Solutions which are selected to form new solutions (offspring) are selected according to their fitness - the more suitable they are the more chances they have to reproduce.'",
      explanationAr: {
        questionExplain: "السؤال بيختبر تعريف المجتمع (`Population`) ومبدأ الاختيار المبني على الصلاحية (`Fitness`) لتكوين الأبناء الجدد في الوصف الأساسي للـ `GA` (`Slide 17`).",
        summary: "المجتمع (`Population`) هو مجموعة من الحلول الممثلة في صورة كروموسومات، ويتم اختيار الحلول لتكوين حلول جديدة (`Offspring`) بناءً على صلاحيتها (`Fitness`) — فكلما كانت أكثر ملاءمة زادت فرصها في التكاثر (`More chances to reproduce`).",
        details: [
          "الخوارزمية الجينية خوارزمية قائمة على المجتمع (`Population-based`): تبدأ بمجموعة كاملة من الحلول الممثلة بكروموسومات (`Set of solutions represented by chromosomes`) وليس بحل واحد منفرد.",
          "الدافع وراء أخذ حلول من المجتمع الحالي لتكوين مجتمع جديد هو الأمل في أن يكون المجتمع الجديد أفضل من المجتمع القديم (`Hope that the new population will be better than the old one`).",
          "لاحظ دقة الصياغة في السلايد: الحلول الأكثر ملاءمة وصلاحية تحصل على «فرص أكبر» (`More chances`) في التكاثر لتكوين الأبناء (`Offspring`)، مما يجمع بين تفضيل الأقوى والحفاظ على التنوع."
        ],
        whyOthersWrong: "• الاختيار (A): غلط لأن المجتمع مجموعة من الحلول (الكروموسومات) وليس كروموسوماً واحداً، ونحن نعطي فرصة أكبر للأقوى لا الأضعف.\n• الاختيار (B): غلط لأن `Population` ليست شرط التوقف، والاختيار يعتمد على الـ `Fitness` لا الترتيب الأبجدي.\n• الاختيار (D): غلط لأن المجتمع يتكون من حلول/كروموسومات لا معدلات طفرة."
      }
    },
    {
      num: 11,
      questionEn: "Which two examples of termination conditions are explicitly mentioned in Slide 17?",
      options: {
        A: "Memory overflow or syntax error",
        B: "Zero crossover rate or infinite mutation rate",
        C: "Sorting completion or matrix inversion",
        D: "Number of populations (generations) or improvement of the best solution"
      },
      answer: "D",
      hintAr: {
        questionExplain: "السؤال بيسأل عن المثالين اللي ذكرتهم `Slide 17` نصاً لشروط التوقف (`Condition` / `Termination criterion`) اللي عندها بتتوقف الخوارزمية الجينية عن التكرار.",
        conceptClue: "اسأل نفسك: إمتى توقّف دورة التطور في `GA`؟ يا إما لما تعدّي عدد معين من الأجيال/المجتمعات، يا إما لما تلاحظ إن أفضل حل وصل لمستوى التحسن المطلوب (أو مبقاش يتحسن أكتر).",
        watchOut: "الاختيارات التانية كلها أخطاء برمجية أو معادلات رياضية أو إعدادات غير منطقية — ركز على المثالين العمليين المذكورين بين قوسين في آخر سطر في `Slide 17`!"
      },
      whyEn: "Slide 17 bullet 3 verbatim: 'This is repeated until some condition (for example number of populations or improvement of the best solution) is satisfied.'",
      explanationAr: {
        questionExplain: "السؤال بيختبر حفظك الدقيق للمثالين المذكورين صراحةً لشروط التوقف (`Termination conditions`) في النقطة الثالثة والأخيرة من `Slide 17`.",
        summary: "المثالان المذكوران صراحةً في `Slide 17` لشرط التوقف هما: عدد المجتمعات/الأجيال (`Number of populations`) أو تحسن أفضل حل (`Improvement of the best solution`).",
        details: [
          "دورة الخوارزمية الجينية تستمر في تكوين أجيال جديدة وتقييمها واختيار الآباء منها بشكل متكرر حتى يتحقق شرط التوقف المحدد (`Termination criterion`).",
          "المثال الأول (`Number of populations`): وضع حد أقصى لعدد الأجيال أو المجتمعات (مثل `100` أو `500` جيل)، وبمجرد الوصول لهذا العدد تتوقف الخوارزمية وتخرج أفضل حل وصلت له.",
          "المثال الثاني (`Improvement of the best solution`): مراقبة تحسّن أفضل حل عبر الأجيال، والتوقف عند تحقيق درجة التحسن المستهدفة أو عند ثبات أفضل حل دون تحسن ملموس لعدة أجيال."
        ],
        whyOthersWrong: "• الاختيار (A): غلط لأن امتلاء الذاكرة وأخطاء الصياغة مشاكل تقنية وليست شروط توقف تصميمية للـ `GA`.\n• الاختيار (B): غلط لأن تصفير التهجين أو جعل الطفرة لا نهائية إعدادات خاطئة ليست شروط توقف.\n• الاختيار (C): غلط لأن اكتمال الترتيب وعكس المصفوفات يخصان الخوارزميات الكلاسيكية (`Hard Computing`) لا `GA`."
      }
    },
    {
      num: 12,
      questionEn: "What is the exact sequence of stages shown in the Genetic Algorithm Flowchart on Slide 18 (from start to output)?",
      options: {
        A: "Initialize Population → Mutation → Crossover → Selection → Evaluation → Solution Set",
        B: "Initialize Population → Evaluation → Selection → Crossover → Mutation → Termination Criterion? → Solution Set",
        C: "Evaluation → Initialize Population → Crossover → Selection → Termination Criterion? → Mutation",
        D: "Selection → Evaluation → Initialize Population → Mutation → Crossover → Solution Set"
      },
      answer: "B",
      hintAr: {
        questionExplain: "السؤال بيسأل عن الترتيب الدقيق للمراحل في المخطط الانسيابي الرسمي للخوارزمية الجينية (`GA Flowchart`, `Slide 18`) من البداية وحتى الحصول على `Solution Set`.",
        conceptClue: "فكّر فيها بالمنطق السليم خطوة ورا خطوة: الأول نكوّن المجتمع الابتدائي، وبعدين لازم نقيمه عشان نعرف صلاحية كل كروموسوم قبل ما نختار الآباء، وبعد اختيار الآباء نعمل التهجين، وبعد التهجين نعمل الطفرة على الأبناء الجدد، وأخيراً نفحص شرط التوقف!",
        watchOut: "إوعى تحط `Selection` قبل `Evaluation` (إزاي هتختار الأفضل قبل ما تقيمهم؟!) أو تحط `Mutation` قبل `Crossover`!"
      },
      whyEn: "Slide 18 Flowchart exact sequence: Initialize Population → Evaluation → Selection → Crossover → Mutation → Termination Criterion? → (yes) Solution Set.",
      explanationAr: {
        questionExplain: "السؤال بيختبر حفظك وفهمك المنطقي للتسلسل الكامل لخطوات المخطط الانسيابي الرسمي للخوارزمية الجينية (`GA Flowchart`) الموجود في `Slide 18`.",
        summary: "الترتيب الدقيق في مخطط `Slide 18` هو: `Initialize Population` ← `Evaluation` ← `Selection` ← `Crossover` ← `Mutation` ← `Termination Criterion?` ← `Solution Set`.",
        details: [
          "(1) `Initialize Population`: البداية بتوليد مجتمع عشوائي أولي من `n` كروموسوم يمثل كل منها حلاً مقترحاً للمشكلة.",
          "(2) `Evaluation`: حساب قيمة الصلاحية `f(x)` لكل كروموسوم في المجتمع — ولازم تيجي قبل `Selection` لأن الاختيار يعتمد على قيم الـ `Fitness`.",
          "(3) `Selection` ← (4) `Crossover` ← (5) `Mutation`: نختار الآباء ذوي الصلاحية الأعلى، ثم نزاوجهم لتكوين الأبناء الجدد، ثم نطبّق الطفرة على الأبناء الجدد عند كل `Locus`.",
          "(6) `Termination Criterion?`: فحص شرط التوقف؛ لو `yes` نخرج بمجموعة الحلول `Solution Set`، ولو `NO` نرجع إلى `Evaluation` لتقييم الجيل الجديد."
        ],
        whyOthersWrong: "• الاختيار (A): غلط لأنه عكس ترتيب العمليات تماماً وحط الطفرة والتهجين قبل الاختيار والتقييم.\n• الاختيار (C): غلط لأنه بدأ بـ `Evaluation` قبل ما ينشئ المجتمع أصلاً (`Initialize Population`) وحط الطفرة بعد شرط التوقف.\n• الاختيار (D): غلط لأنه بدأ بـ `Selection` قبل التقييم وقبل تهيئة المجتمع!"
      }
    },
    {
      num: 13,
      questionEn: "In the Genetic Algorithm Flowchart (Slide 18), if the 'Termination Criterion?' decision evaluates to NO, which exact stage does the arrow loop back to?",
      options: {
        A: "Evaluation",
        B: "Initialize Population",
        C: "Mutation",
        D: "Solution Set"
      },
      answer: "A",
      hintAr: {
        questionExplain: "سؤال دقيق جداً على المخطط الانسيابي في `Slide 18`: لما شرط التوقف (`Termination Criterion?`) تكون إجابته `NO` (يعني لسه هنكمل جيل جديد)، سهم الرجوع بيودّي لأني مربع بالظبط في الرسمة؟",
        conceptClue: "اسأل نفسك: الجيل الجديد اللي لسه طالع من `Crossover` و `Mutation` إيه أول حاجة محتاجها عشان يبدأ دورة جديدة؟ هل نمسحه ونرجع نولّد مجتمع عشوائي من الصفر؟ لأ طبعاً! إحنا محتاجين نقيس صلاحية الكروموسومات الجديدة دي الأول قبل ما نختار منها!",
        watchOut: "ده أشهر فخ في مخطط `GA`: ناس كتير بتغلط وتختار `Initialize Population`! تذكر إن `Initialize Population` بتتنفذ مرة واحدة فقط خارج الحلقة!"
      },
      whyEn: "Slide 18 Flowchart: The 'NO' arrow from 'Termination Criterion?' loops directly back to 'Evaluation' (not Initialize Population), because the newly produced offspring must be evaluated before the next Selection.",
      explanationAr: {
        questionExplain: "السؤال بيختبر دقة قراءتك وفهمك لنقطة رجوع حلقة التكرار (`NO branch`) في المخطط الانسيابي الرسمي للخوارزمية الجينية (`GA Flowchart`) في `Slide 18`.",
        summary: "عندما تكون نتيجة `Termination Criterion?` هي `NO`، يعود السهم مباشرة إلى مرحلة `Evaluation` لتقييم صلاحية الكروموسومات الجديدة الناتجة من `Crossover` و `Mutation` قبل بدء جولة `Selection` التالية.",
        details: [
          "مرحلة `Initialize Population` بتتنفذ مرة واحدة فقط في بداية تشغيل الخوارزمية لإنشاء الجيل الابتدائي الأول (`Generation 0`)، وتقع خارج حلقة التكرار تماماً.",
          "لو السهم رجع لـ `Initialize Population` كنا هنمسح كل التطور والتقدم اللي حققناه في الجيل السابق ونبدأ من العشوائية من الصفر في كل دورة — وده يهدم فكرة التطور تماماً!",
          "رجوع السهم لـ `Evaluation` معناه إننا بنحسب دالة الصلاحية `f(x)` لأفراد الجيل الجديد اللي طلعوا من التهجين والطفرة، عشان نقدر نختار الأفضل منهم في `Selection` ونستمر في التطور حتى يتحقق شرط التوقف."
        ],
        whyOthersWrong: "• الاختيار (B): غلط وفخ شهير جداً؛ `Initialize Population` خارج حلقة التكرار وبتحصل مرة واحدة بس في البداية.\n• الاختيار (C): غلط لأننا لسه طالعين من `Mutation` أصلاً ومينفعش نرجع لها قبل التقييم والاختيار والتهجين.\n• الاختيار (D): غلط لأن `Solution Set` هو مسار `yes` (نهاية الخوارزمية) وليس مسار `NO`."
      }
    },
    {
      num: 14,
      questionEn: "What are the exact actions performed in Step 1 (Initialize Population, Slide 19) and Step 2 (Evaluation, Slide 20) of the basic GA?",
      options: {
        A: "Step 1: Apply mutation at each locus; Step 2: Copy the best chromosome unchanged",
        B: "Step 1: Select parents by roulette wheel; Step 2: Perform two-point crossover",
        C: "Step 1: Generate a random population of n chromosomes (suitable solutions); Step 2: Evaluate the fitness f(x) of each chromosome x in the population",
        D: "Step 1: Output the final Solution Set; Step 2: Check whether the population size equals zero"
      },
      answer: "C",
      hintAr: {
        questionExplain: "السؤال بيسأل عن الوظيفة المحددة للخطوتين الأولى والثانية في الخوارزمية الجينية كما شرحتهما الشريحتان `19` و `20`: `Initialize Population` و `Evaluation`.",
        conceptClue: "افتكر دور أول مربعين في المخطط الانسيابي: المربع الأول مسؤول عن إنشاء البداية العشوائية لعدد `n` من الكروموسومات (حلول مناسبة للمشكلة)، والمربع الثاني مسؤول عن قياس جودة كل كروموسوم `x` في المجتمع عن طريق دالة الصلاحية `f(x)`.",
        watchOut: "ما تخلطش خطوات البداية والتقييم بخطوات الاختيار (`Roulette wheel`) أو التهجين (`Two-point`) أو الطفرة (`Locus`) اللي بتيجي في الشرائح `21–23`!"
      },
      whyEn: "Slide 19: Generate random population of n chromosomes (suitable solutions for the problem). Slide 20: Evaluate the fitness f(x) of each chromosome x in the population.",
      explanationAr: {
        questionExplain: "السؤال بيختبر التعريف الرسمي الدقيق لأول خطوتين في دورة الخوارزمية الجينية (`Initialize Population` و `Evaluation`) كما وردتا في الشريحتين `19` و `20`.",
        summary: "في الخطوة الأولى (`Initialize Population`) يتم توليد مجتمع عشوائي من `n` كروموسوم (حلول مناسبة للمشكلة)، وفي الخطوة الثانية (`Evaluation`) يتم تقييم دالة الصلاحية `f(x)` لكل كروموسوم `x` في المجتمع.",
        details: [
          "النص الرسمي في `Slide 19`: `Generate random population of n chromosomes (suitable solutions for the problem)` — التوليد العشوائي بيضمن تغطية مبدئية متنوعة لمناطق مختلفة من فضاء البحث.",
          "النص الرسمي في `Slide 20`: `Evaluate the fitness f(x) of each chromosome x in the population` — الخطوة دي بتطلع لنا الرقم اللي هنرتّب ونقارن بيه الحلول في خطوة `Selection` التالية.",
          "لاحظ الترابط الدقيق: الكروموسوم `x` يمثل نقطة واحدة (حلاً مرشحاً) في فضاء البحث، وقيمة `f(x)` هي العلامة (`Fitness`) التي تحدد مدى جودته."
        ],
        whyOthersWrong: "• الاختيار (A): غلط لأن الطفرة عند كل `Locus` هي الخطوة الخامسة (`Slide 23`) ونسخ أفضل كروموسوم هو `Elitism` (`Slide 24`).\n• الاختيار (B): غلط لأن عجلة الروليت هي الخطوة الثالثة (`Selection`, `Slide 21`) والتهجين ثنائي النقطة هو الخطوة الرابعة (`Crossover`, `Slide 22`).\n• الاختيار (D): غلط لأن إخراج `Solution Set` بيحصل في نهاية الخوارزمية بعد تحقق شرط التوقف."
      }
    },
    {
      num: 15,
      questionEn: "Which FOUR selection methods are explicitly listed as examples in Slide 21 (Selection step)?",
      options: {
        A: "Single-point, two-point, uniform, and arithmetic selection",
        B: "Fuzzy logic, neural networks, ant colony, and particle swarm",
        C: "Binary search, quick sort, merge sort, and heap sort",
        D: "Roulette wheel function, tournament, rank selection, and steady state selection"
      },
      answer: "D",
      hintAr: {
        questionExplain: "السؤال بيسأل عن الأربعة أمثلة لطرق الاختيار (`Selection methods`) اللي ذكرتهم `Slide 21` لاختيار أفضل الكروموسومات لتكون آباء للتهجين.",
        conceptClue: "افتكر أسماء طرق الاختيار الشهيرة في الخوارزميات الجينية: طريقة بتشبه عجلة القمار/الروليت (تتناسب مع الـ `Fitness`)، وطريقة بتعمل منافسة أو بطولة بين أفراد، وطريقة بترتّب الأفراد حسب الرتبة، وطريقة الحالة المستقرة.",
        watchOut: "استبعد فوراً الاختيار (A) لأنه بيذكر أنواع `Crossover` مش `Selection`! واستبعد طرق `Soft Computing` العامة وخوارزميات الترتيب."
      },
      whyEn: "Slide 21 verbatim: 'There are many methods how to select the best chromosomes, for example roulette wheel function, tournament, rank selection, and steady state selection.'",
      explanationAr: {
        questionExplain: "السؤال بيختبر حفظك الدقيق لطرق الاختيار الأربعة (`Selection Methods`) المذكورة بالنص كأمثلة في خطوة الاختيار (`Slide 21`) وتمييزها عن أنواع التهجين والترتيب.",
        summary: "طرق الاختيار الأربعة المذكورة في `Slide 21` هي: دالة عجلة الروليت (`Roulette wheel function`)، واختيار البطولة (`Tournament`)، والاختيار بالرتبة (`Rank selection`)، واختيار الحالة المستقرة (`Steady state selection`).",
        details: [
          "وظيفة خطوة `Selection` في `Slide 21`: اختيار كروموسومات من المجتمع وفقاً لصلاحيتها (`The better fitness, the bigger chance to be selected`) لتكون آباءً لعملية التهجين (`Crossover`).",
          "`Roulette wheel function` (دالة عجلة الروليت): يأخذ كل كروموسوم قطاعاً من العجلة يتناسب مع قيمة صلاحيته بحيث تزيد فرصة اختياره كلما زادت صلاحيته.",
          "الطرق الثلاث الأخرى: `Tournament` (منافسة بين مجموعة فرعية والفائز يختار كأب)، و `Rank selection` (اختيار مبني على رتبة وترتيب الأفراد)، و `Steady state selection` (استبدال عدد محدود من أسوأ الأفراد مع الإبقاء على أغلب المجتمع)."
        ],
        whyOthersWrong: "• الاختيار (A): غلط لأن `Single-point`, `Two-point`, `Uniform`, `Arithmetic` هي أنواع `Crossover` (تهجين) وليست طرق `Selection`.\n• الاختيار (B): غلط لأن هذه هي المناهج الأربعة الكبرى للـ `Soft Computing` في المحاضرة الأولى.\n• الاختيار (C): غلط لأن هذه خوارزميات بحث وترتيب من `Hard Computing`."
      }
    },
    {
      num: 16,
      questionEn: "According to Slide 22 (Crossover step), what happens if NO crossover is performed on the selected parents?",
      options: {
        A: "The parents are permanently deleted from the population",
        B: "The offspring is an exact copy of the parents",
        C: "The algorithm immediately terminates and outputs an empty Solution Set",
        D: "The fitness of both parents is automatically set to zero"
      },
      answer: "B",
      hintAr: {
        questionExplain: "السؤال بيسأل عن الحالة الخاصة المذكورة بالنص في `Slide 22` (`Crossover`): التهجين بيحصل باحتمال معين (`Crossover probability`) — طيب لو الاحتمال ما تحققش وما حصلش تهجين (`No crossover was performed`)، الأبناء (`Offspring`) بيبقوا إيه؟",
        conceptClue: "تخيل إن عندك أبوين جاهزين للتكاثر لكن قرار الـ `Crossover` طلع «لأ ما تخلطش جيناتهم»: هل بنرميهم؟ لأ! بننقلهم للجيل الجديد زي ما هما بالظبط بدون تبديل جينات.",
        watchOut: "فخ شائع إن الطالب يفتكر إن عدم حدوث `Crossover` بيوقف الخوارزمية أو بيمسح الآباء — النص في السلايد واضح ومباشر جداً!"
      },
      whyEn: "Slide 22 bullet 1 verbatim: 'With a crossover probability cross over the parents to form a new offspring (children). If no crossover was performed, offspring is an exact copy of parents.'",
      explanationAr: {
        questionExplain: "السؤال بيختبر القاعدة المهمة المذكورة بالنص في `Slide 22` (`Crossover`) حول مصير الأبناء (`Offspring`) في حالة عدم تنفيذ عملية التهجين بين الأبوين.",
        summary: "بحسب `Slide 22`، إذا لم يتم تنفيذ التهجين (تبعاً لاحتمال التهجين `Crossover probability`)، فإن الأبناء (`Offspring`) يكونون نسخة طبق الأصل من الأبوين (`Exact copy of parents`).",
        details: [
          "عملية `Crossover` لا تُنفَّذ بالضرورة على `100%` من أزواج الآباء، بل تُطبَّق وفقاً لاحتمال التهجين (`Crossover probability`) الذي يتحكم في نسبة الأزواج التي تتبادل الجينات.",
          "في الحالة التي لا يتحقق فيها التهجين (`If no crossover was performed`)، تنتقل كروموسومات الأبوين كما هي بالظبط لتكوّن الأبناء (`Exact copy of parents`) ثم تمر بعد ذلك على مرحلة الطفرة (`Mutation`).",
          "الحفاظ أحياناً على نسخ كاملة من الآباء بدون تقطيع بيساعد في عدم تفكيك التراكيب الجينية القوية (`Building blocks`) في كل دورة بشكل عشوائي."
        ],
        whyOthersWrong: "• الاختيار (A): غلط لأن الآباء لا يُحذفون عند عدم حدوث تهجين بل يُنسخون كما هم لتكوين الأبناء.\n• الاختيار (C): غلط لأن عدم حدوث تهجين لزوج معين أمر طبيعي يحكمه احتمال التهجين ولا يوقف الخوارزمية.\n• الاختيار (D): غلط لأن صلاحية الآباء تُحسب من دالة `f(x)` ولا تُصفَّر أبداً بسبب عدم التهجين."
      }
    },
    {
      num: 17,
      questionEn: "As illustrated in the Crossover diagram on Slide 22, how does Two-Point Crossover differ from Single-Point Crossover?",
      options: {
        A: "Single-point crossover swaps chromosome tails after one cut point, whereas two-point crossover swaps the middle segment between two cut points",
        B: "Single-point crossover uses one parent only, whereas two-point crossover uses four parents",
        C: "Single-point crossover changes only one random bit, whereas two-point crossover deletes two genes",
        D: "Single-point crossover requires elitism, whereas two-point crossover skips evaluation"
      },
      answer: "A",
      hintAr: {
        questionExplain: "السؤال بيسأل عن الفرق البصري والتنفيذي بين التهجين أحادي النقطة (`Single-point crossover`) والتهجين ثنائي النقطة (`Two-point crossover`) كما ظهرا في الرسمة الحمراء والخضراء في `Slide 22`.",
        conceptClue: "استحضر الرسمة بتاعة `Slide 22` في ذهنك: في الـ `Single-point` فيه خط رأسي واحد بيقسم الشريط الأحمر والشريط الأخضر لجزئين ويتبادلوا الجزء اللي بعد الخط؛ أما في الـ `Two-point` فيه خطين رأسيين بيقسموا الشريط لـ `3` أجزاء فالأبناء بيبقوا (أحمر-أخضر-أحمر) و (أخضر-أحمر-أخضر)!",
        watchOut: "الاتنين بيشتغلوا على نفس الأبوين (اتنين آباء بيطلعوا اتنين أبناء) والاتنين ما بيمسحوش جينات — الفرق فقط في عدد نقاط القطع والجزء اللي بيتبادل!"
      },
      whyEn: "Slide 22 diagram: Single-point crossover cuts at 1 point and swaps tails (Red|Green and Green|Red); Two-point crossover cuts at 2 points and swaps the middle segment (Red|Green|Red and Green|Red|Green).",
      explanationAr: {
        questionExplain: "السؤال بيختبر فهمك البصري والعملي للفرق بين التهجين أحادي النقطة (`Single-point crossover`) وثنائي النقطة (`Two-point crossover`) كما وردا في رسمة `Slide 22`.",
        summary: "في التهجين أحادي النقطة (`Single-point crossover`) يتم القطع عند نقطة واحدة وتبادل الجزء الذي يليها بين الأبوين، بينما في التهجين ثنائي النقطة (`Two-point crossover`) يتم القطع عند نقطتين وتبادل الجزء الأوسط المحصور بينهما.",
        details: [
          "في `Single-point crossover` (`Slide 22` يسار): لو الأب الأول أحمر بالكامل والثاني أخضر بالكامل وعملنا خط قطع واحد، فالابن الأول بيبقى `أحمر | أخضر` والابن الثاني `أخضر | أحمر`.",
          "في `Two-point crossover` (`Slide 22` يمين): بنحط خطين قطع، فالجزء الأول والأخير يفضلوا من نفس الأب ويتبادلوا الجزء الأوسط فقط: الابن الأول `أحمر | أخضر | أحمر` والابن الثاني `أخضر | أحمر | أخضر`.",
          "في الحالتين نستخدم أبوين وننتج ابنين بنفس طول الكروموسوم دون حذف أي جين."
        ],
        whyOthersWrong: "• الاختيار (B): غلط لأن كلا النوعين في `Slide 22` يأخذان أبوين (`2 Parents`) وينتجان ابنين (`2 Children`).\n• الاختيار (C): غلط لأن تغيير بت واحد عشوائياً ده توصيف الـ `Mutation` مش `Single-point crossover`، و `Two-point crossover` بيبدّل جزء أوسط مش بيمسح جينين.\n• الاختيار (D): غلط لأن لا علاقة لنوع التهجين باشتراط `Elitism` أو تخطي `Evaluation`."
      }
    },
    {
      num: 18,
      questionEn: "How is the Mutation step (Slide 23) defined in the basic Genetic Algorithm?",
      options: {
        A: "Always flip every gene in every chromosome with 100% certainty",
        B: "Copy the parents directly without modifying any position",
        C: "With a mutation probability, mutate new offspring at each locus (position in chromosome)",
        D: "Combine two populations together to double the number of chromosomes"
      },
      answer: "C",
      hintAr: {
        questionExplain: "السؤال بيسأل عن التعريف النصي الدقيق لخطوة الطفرة (`Mutation`) وكيفية تطبيقها على الأبناء الجدد (`Offspring`) في `Slide 23` من المحاضرة الثانية.",
        conceptClue: "افتكر إن الطفرة ما بتحصلش بشكل مضمون `100%` على كل الجينات، بل بتحكمها «احتمالية طفرة»، وبتُطبَّق على الأبناء الجدد عند كل موضع جيني في الكروموسوم (المصطلح اللي درسناه في الخلفية البيولوجية!).",
        watchOut: "لو قلبنا كل الجينات بنسبة `100%` هيبقى بحث عشوائي مش `GA`! ولو ما عدّلناش حاجة ده بيبقى نسخ بدون طفرة — ابحث عن الصياغة الدقيقة اللي فيها `Mutation probability` و `Locus`."
      },
      whyEn: "Slide 23 verbatim: 'With a mutation probability mutate new offspring at each locus (position in chromosome).'",
      explanationAr: {
        questionExplain: "السؤال بيختبر حفظك وفهمك للتعريف الرسمي الدقيق لخطوة الطفرة (`Mutation`) ودور احتمال الطفرة والموقع الجيني (`Locus`) في `Slide 23`.",
        summary: "تُعرَّف خطوة الطفرة في `Slide 23` بأنها: تطبيق الطفرة على الأبناء الجدد (`New offspring`) باحتمال طفرة (`Mutation probability`) عند كل موقع جيني (`At each locus / position in chromosome`).",
        details: [
          "النص الحرفي في `Slide 23` قصير ومحدد جداً: `With a mutation probability mutate new offspring at each locus (position in chromosome)`.",
          "الـ `Locus` يعني الموضع الفردي داخل الكروموسوم (مثل كل خانة بت في كروموسوم ثنائي أو كل متغير في كروموسوم عددي)، حيث نختبر احتمال الطفرة الصغير عادةً عند كل موضع على حدة.",
          "الوظيفة الاستراتيجية للطفرة في الخوارزميات الجينية هي إدخال تنوع جيني جديد (`Exploration`) ومنع المجتمع من التجمد عند حلول متشابهة أو الوقوع في حل محلي ضعيف (`Local optimum`)."
        ],
        whyOthersWrong: "• الاختيار (A): غلط لأن قلب كل الجينات باحتمال `100%` يدمّر الحلول الجيدة المكتسبة ويحوّل الخوارزمية لعشوائية تامة.\n• الاختيار (B): غلط لأن نسخ الأبوين بدون تعديل هو ما يحدث عند عدم تنفيذ `Crossover` (`Slide 22`) وليس تعريف `Mutation`.\n• الاختيار (D): غلط لأن الطفرة تغيّر مواضع داخل الأبناء الجدد ولا تضاعف حجم المجتمع بدمج مجتمعين."
      }
    },
    {
      num: 19,
      questionEn: "In the Genetic Algorithm Comments (Slide 24), the first major design question is choosing chromosome creation and encoding type. Which TWO GA operators are directly connected to this encoding choice?",
      options: {
        A: "Termination criterion and Solution Set",
        B: "Only Initialization and Elitism",
        C: "Only Fitness evaluation and Hard Computing",
        D: "Crossover and Mutation"
      },
      answer: "D",
      hintAr: {
        questionExplain: "السؤال بيسأل عن النقطة التانية في `Slide 24` (`Genetic Algorithm Comments`): أول سؤال تصميمي هو إزاي تنشئ الكروموسومات وتختار نوع التشفير (`Encoding`) — السلايد ذكرت صراحةً إن الاختيار ده مرتبط ارتباط مباشر بأي عمليتين في الـ `GA`؟",
        conceptClue: "فكّر منطقياً: طريقة تمثيل الجينات داخل الكروموسوم (هل هي `0/1` ولا أرقام حقيقية ولا ترتيب مدن) بتحدد فوراً إزاي هتقطع وتبدّل بين كروموسومين، وإزاي هتعدّل جين جوه كروموسوم!",
        watchOut: "ركز في السطرين دول في `Slide 24`: السؤال الأول عن `Encoding` متصل بعمليتين محددتين، والسؤال التاني مستقل عن `Parent selection`!"
      },
      whyEn: "Slide 24 bullet 2 verbatim: 'First question is how to create chromosomes, what type of encoding choose. With this is connected crossover and mutation.'",
      explanationAr: {
        questionExplain: "السؤال بيختبر الملاحظة التصميمية الأولى في `Slide 24` (`Genetic Algorithm Comments`) حول ارتباط اختيار نوع التشفير (`Encoding`) بعمليات الخوارزمية الجينية.",
        summary: "بحسب `Slide 24`، اختيار كيفية إنشاء الكروموسومات ونوع التشفير (`Encoding`) يرتبط ارتباطاً مباشراً بعمليتي التهجين (`Crossover`) والطفرة (`Mutation`).",
        details: [
          "النص في `Slide 24`: `First question is how to create chromosomes, what type of encoding choose. With this is connected crossover and mutation`.",
          "السبب العملي واضح جداً: التهجين والطفرة بيشتغلوا مباشرة على تركيب الجينات في الكروموسوم! فمثلاً في التشفير الثنائي (`Binary encoding`) الطفرة تكون بقلب البت (`0 ↔ 1`)، أما في تشفير الأرقام الحقيقية (`Real-valued`) فالطفرة تكون بإضافة قيمة عشوائية صغيرة.",
          "أما السؤال التصميمي الثاني في `Slide 24` فهو كيفية اختيار الآباء (`Select parents for crossover`) بحيث نختار الآباء الأفضل على أمل إنتاج أبناء أفضل."
        ],
        whyOthersWrong: "• الاختيار (A): غلط لأن شرط التوقف ومجموعة الحلول لا يحددان تفاصيل عمليات التعديل الجيني على التشفير.\n• الاختيار (B): غلط لأن `Elitism` مجرد نسخ بدون تغيير لأفضل حل ولا يرتبط بتصميم عمليات التعديل مثل `Crossover` و `Mutation`.\n• الاختيار (C): غلط لأن `Slide 24` نصّت صراحةً على `Crossover and mutation` وليس `Hard Computing`."
      }
    },
    {
      num: 20,
      questionEn: "Why is 'Elitism' often used in Genetic Algorithms, and how does it work according to Slide 24?",
      options: {
        A: "It mutates the best chromosome aggressively so it explores completely random regions",
        B: "Because forming a new population solely from new offspring can lose the best chromosome from the last population, elitism copies at least one best solution without changes to the new population so it can survive to the end of the run",
        C: "It deletes the top-performing chromosomes after every generation to keep all solutions weak",
        D: "It forces all chromosomes in the initial population to be identical copies of one solution"
      },
      answer: "B",
      hintAr: {
        questionExplain: "السؤال بيسأل عن أهم مفهوم في `Slide 24` (وملوّن بالأحمر في السلايد!): النخبوية (`Elitism`) — إيه المشكلة اللي ممكن تحصل لو الجيل الجديد اتكوّن من الأبناء الجدد بس، وإزاي `Elitism` بتحلها؟",
        conceptClue: "تخيل إنك في جيل معين لقيت كروموسوم ممتاز جداً، لكن لما دخل `Crossover` و `Mutation` مع غيره اتكسر وضاعت ميزته في الجيل اللي بعده! فكرة «النخبة» إنك تحمي أفضل حل واحد على الأقل وتنقله للجيل الجديد سليم من غير أي تعديل.",
        watchOut: "انتبه للكلمة السحرية في تعريف `Elitism`: النسخ بيكون **بدون أي تغييرات** (`Without changes`) — أي اختيار بيقول «يتم عمل طفرة شديدة لأفضل كروموسوم» أو «حذفه» هو عكس `Elitism` تماماً!"
      },
      whyEn: "Slide 24 bullet 4: 'Making new population only by new offspring can cause loss of the best chromosome from the last population. This is true, so-called elitism is often used. This means that at least one best solution is copied without changes to a new population, so the best solution found can survive to end of run.'",
      explanationAr: {
        questionExplain: "السؤال بيختبر فهمك الكامل لمفهوم النخبوية (`Elitism`)، والمشكلة التي يعالجها عند تكوين المجتمع الجديد، وآلية عمله الدقيقة كما وردت في `Slide 24`.",
        summary: "تكوين المجتمع الجديد من الأبناء الجدد فقط قد يؤدي إلى فقدان أفضل كروموسوم من المجتمع السابق؛ لذلك تُستخدم النخبوية (`Elitism`) بنسخ أفضل حل واحد على الأقل **بدون أي تغييرات** (`Without changes`) إلى المجتمع الجديد، مما يضمن بقاء أفضل حل تم اكتشافه حتى نهاية التشغيل (`Survive to end of run`).",
        details: [
          "المشكلة: التهجين والطفرة عمليتان احتماليتان؛ حتى لو اخترنا أفضل أب، ممكن التهجين أو الطفرة ينتجوا أبناء أقل كفاءة منه، فنفقد أفضل حل وصلنا له في الجيل السابق (`Loss of the best chromosome`).",
          "الحل (`Elitism`): نحتفظ بأفضل حل واحد على الأقل (`At least one best solution`) وننسخه مباشرة إلى الجيل الجديد بدون تهجين وبدون طفرة (`Copied without changes`).",
          "الفائدة الكبرى: تضمن `Elitism` إن جودة أفضل حل عبر الأجيال لا تتراجع أبداً (`Monotonically non-decreasing`) وإن أفضل حل يظل محفوظاً حتى نهاية التشغيل (`Survive to end of run`)."
        ],
        whyOthersWrong: "• الاختيار (A): غلط لأنه يناقض جوهر `Elitism`؛ أفضل حل يُنسخ **بدون تغييرات** ولا يُعرّض لطفرة عشوائية تدمره.\n• الاختيار (C): غلط لأن حذف أفضل الكروموسومات عكس `Elitism` تماماً ويؤدي لتدهور البحث.\n• الاختيار (D): غلط لأن جعل كل الجيل الابتدائي متطابقاً يقتل التنوع (`Diversity`) وليس له علاقة بـ `Elitism`."
      }
    }
  ]
});
