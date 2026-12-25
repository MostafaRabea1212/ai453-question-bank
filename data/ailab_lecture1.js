window.AILAB_LECTURES.push({
  id: 1,
  number: 1,
  titleEn: "Introduction to Soft Computing",
  titleAr: "مقدمة في الحوسبة المرنة",
  subtitleAr: "استراتيجية التقييم، مفهوم حل المشكلات والحوسبة، الحوسبة الصلبة مقابل المرنة، تطبيقاتها، ومناهجها الرئيسية",
  summarySections: [
    {
      id: "ail1-overview",
      titleEn: "Course Assessment Strategy & Lecture Agenda",
      isSupplement: false,
      slideRef: "Lecture 1 · Slides 1–3",
      blocks: [
        {
          type: "table",
          titleEn: "Assessment Strategy (Total = 100 Degrees)",
          headers: ["Assessment", "Degree"],
          rows: [
            ["Quizzes and Assignments", "10"],
            ["Midterm Exam", "10"],
            ["Project", "10"],
            ["Oral Exam", "10"],
            ["Final Written Exam", "60"],
            ["Total", "100"]
          ]
        },
        {
          type: "list",
          titleEn: "Agenda — By the end of the lecture, students should be able to:",
          ordered: true,
          items: [
            "Explain what problem-solving means in Computer Science.",
            "Understand that a problem can be modeled from different perspectives.",
            "Concept of computing.",
            "Important characteristics of \"Computing\".",
            "\"Soft\" computing vs. \"Hard\" computing.",
            "Understand the basic motivation behind Soft Computing.",
            "Few examples of Soft computing applications.",
            "Characteristics of Soft computing.",
            "Identify the major areas related to Soft Computing.",
            "Explain why Genetic Algorithms and Swarm Intelligence are relevant to this course.",
            "Understand the concepts of exploration and exploitation at a basic intuitive level."
          ]
        }
      ],
      detailExplainAr: {
        summary: "أول ثلاث شرائح في المحاضرة الأولى بيوضحوا خريطة الكورس بالكامل: إزاي درجات مادة `AI Lab (Soft Computing)` متوزعة على مدار الترم، وإيه هما الـ `11` هدف تعليمي اللي لازم تطلع بيهم فاهمهم كويس من المحاضرة التمهيدية دي قبل ما ندخل في الخوارزميات الجينية وذكاء الأسراب.",
        points: [
          "توزيع الدرجات (`Assessment Strategy`) إجماليه `100` درجة: `40` درجة أعمال سنة وتقييمات مستمرة متقسمة بالتساوي (`10` للـ `Quizzes and Assignments`، و `10` للـ `Midterm Exam`، و `10` للـ `Project`، و `10` للـ `Oral Exam`)، قصاد `60` درجة للامتحان التحريري النهائي (`Final Written Exam`).",
          "أول أربع نقاط في الـ `Agenda` بتأسس للمفاهيم العامة في علوم الحاسب: يعني إيه `Problem Solving`، إزاي نفس المشكلة ليها أكثر من منظور نمذجة (`Modeling Perspectives`)، وإيه مفهوم الحوسبة (`Computing`) وخصائصها.",
          "النقاط من `5` إلى `9` هي قلب المحاضرة: المقارنة بين الحوسبة الصلبة (`Hard Computing`) والحوسبة المرنة (`Soft Computing`)، والدافع وراء ظهور `Soft Computing`، وأمثلة تطبيقاتها العملية، وخصائصها الأربعة، وأهم المجالات الرئيسية المرتبطة بيها.",
          "آخر نقطتين (`10` و `11`) بيربطوا المقدمة بباقي محاضرات الكورس: ليه `Genetic Algorithms` و `Swarm Intelligence` هما محور التركيز العملي عندنا، وإيه الفرق البديهي بين الاستكشاف (`Exploration`) والاستغلال (`Exploitation`) في خوارزميات البحث والتحسين."
        ],
        examTip: "أكبر وزن في التقييم هو `Final Written Exam` بـ `60` درجة، وأعمال السنة مجموعها `40` درجة (`4 × 10`). وكمان آخر بندين في الـ `Agenda` (`Exploration vs. Exploitation` وارتباط `GA` و `Swarm Intelligence` بالكورس) موضع أسئلة فهم أساسية."
      }
    },
    {
      id: "ail1-problem-solving",
      titleEn: "Opening Question & What Is Problem Solving (Concept of Computing)?",
      isSupplement: false,
      slideRef: "Lecture 1 · Slides 4–5",
      blocks: [
        {
          type: "callout",
          kind: "note",
          titleEn: "Opening Questions (Slide 4)",
          textEn: "• When you are given a problem in Computer Science, how do you decide how to solve it?\n• Do all these problems require the same computational approach?"
        },
        {
          type: "definition",
          titleEn: "Problem Solving Definition",
          textEn: "Problem solving is the process of defining a problem, understanding its requirements, developing a solution strategy, and evaluating the result."
        },
        {
          type: "list",
          titleEn: "Core Principles of Problem Solving",
          items: [
            { leadEn: "Typical elements:", textEn: "Input, desired output (objective), constraints, and a success criterion." },
            { leadEn: "Algorithm selection rule:", textEn: "The choice of algorithm should follow problem analysis and formulation." }
          ]
        },
        {
          type: "formula",
          titleEn: "Concept of Computing — Mapping Function",
          formula: "y = f(x)   (f is a mapping function, also called a formal method or an algorithm to solve a problem)"
        },
        {
          type: "diagram",
          titleEn: "Concept of Computing Model (Slide 5)",
          svg: `<svg viewBox="0 0 640 200" width="620" height="195" xmlns="http://www.w3.org/2000/svg" font-family="Inter, sans-serif">
            <defs>
              <marker id="ail1Arrow" markerWidth="9" markerHeight="9" refX="8" refY="3.5" orient="auto">
                <polygon points="0 0, 9 3.5, 0 7" fill="#0284c7"/>
              </marker>
              <marker id="ail1ArrowDark" markerWidth="9" markerHeight="9" refX="8" refY="3.5" orient="auto">
                <polygon points="0 0, 9 3.5, 0 7" fill="#d97706"/>
              </marker>
            </defs>
            <rect x="8" y="8" width="624" height="184" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
            <line x1="70" y1="95" x2="232" y2="95" stroke="#0284c7" stroke-width="2.6" marker-end="url(#ail1Arrow)"/>
            <text x="148" y="82" fill="#0f172a" font-size="14" font-weight="700" text-anchor="middle">Antecedent</text>
            <text x="148" y="116" fill="#475569" font-size="11.5" text-anchor="middle">(Input x)</text>
            <circle cx="315" cy="95" r="72" fill="#eff6ff" stroke="#1d4ed8" stroke-width="2.4"/>
            <text x="315" y="88" fill="#1e3a8a" font-size="15.5" font-weight="700" text-anchor="middle">Computing</text>
            <text x="315" y="112" fill="#1d4ed8" font-size="15" font-weight="700" text-anchor="middle">Y = f(x)</text>
            <line x1="387" y1="95" x2="555" y2="95" stroke="#0284c7" stroke-width="2.6" marker-end="url(#ail1Arrow)"/>
            <text x="472" y="82" fill="#0f172a" font-size="14" font-weight="700" text-anchor="middle">Consequent</text>
            <text x="472" y="116" fill="#475569" font-size="11.5" text-anchor="middle">(Output Y)</text>
            <line x1="468" y1="158" x2="368" y2="122" stroke="#d97706" stroke-width="2.4" marker-end="url(#ail1ArrowDark)"/>
            <text x="498" y="172" fill="#b45309" font-size="13.5" font-weight="700" text-anchor="middle">Control action</text>
          </svg>`
        }
      ],
      detailExplainAr: {
        summary: "قبل ما نعرف الفرق بين الحوسبة الصلبة والمرنة، الشرائح `4` و `5` بتسأل سؤال مفتاحي: هل كل مشاكل علوم الحاسب بتتحل بنفس الأسلوب الحوسبي؟ الإجابة طبعاً لأ؛ الأول لازم نفهم يعني إيه حل مشكلة (`Problem Solving`) وإيه هو النموذج الأساسي لعملية الحوسبة (`Computing`).",
        points: [
          "الـ `Opening Questions` هدفها تنبّهك إن اختيار طريقة الحل مش عشوائي ومش واحد لكل المسائل — المشكلة الرياضية الدقيقة غير مشكلة تشخيص طبي أو توقع طقس.",
          "تعريف `Problem Solving` بيتكوّن من `4` خطوات متتالية: تعريف المشكلة (`Defining a problem`)، وفهم متطلباتها (`Understanding its requirements`)، وتطوير استراتيجية حل (`Developing a solution strategy`)، وتقييم النتيجة (`Evaluating the result`).",
          "أي مشكلة حوسبة ليها `4` عناصر أساسية (`Typical elements`): المدخلات (`Input`)، والمخرج المطلوب أو الهدف (`Desired output / objective`)، والقيود (`Constraints`)، ومعيار النجاح اللي بنقيس بيه جودة الحل (`Success criterion`).",
          "قاعدة ذهبية في الامتحان: اختيار الخوارزمية لازم يجي **بعد** تحليل المشكلة وصياغتها (`The choice of algorithm should follow problem analysis and formulation`) — مش نختار خوارزمية الأول وبعدين نفكر المشكلة عايزة إيه!",
          "في نموذج الحوسبة (`y = f(x)`): الـ `Antecedent` يمثل المدخل أو الشرط الابتدائي `x`، والدائرة في النص هي عملية الحوسبة `Computing Y = f(x)` اللي بتتحكم فيها `Control action`، والـ `Consequent` هو النتيجة أو المخرج `Y`. والدالة `f` هي دالة التحويل (`Mapping function`) وبتتسمى كمان طريقة رسمية (`Formal method`) أو خوارزمية (`Algorithm`) لحل المشكلة."
        ],
        examTip: "احفظ مصطلحات رسمة `Slide 5` كويس جداً: الدخل اسمه `Antecedent`، والخرج اسمه `Consequent`، واللي بيوجه عملية الحوسبة هو `Control action`، والدالة `f` هي `Mapping function / Formal method / Algorithm`."
      }
    },
    {
      id: "ail1-perspectives",
      titleEn: "Different Perspectives for a Problem",
      isSupplement: false,
      slideRef: "Lecture 1 · Slide 6",
      blocks: [
        {
          type: "text",
          textEn: "The same problem can be viewed and solved from different perspectives:"
        },
        {
          type: "list",
          items: [
            { leadEn: "Mathematical modeling —", textEn: "Represent relationships explicitly." },
            { leadEn: "Statistical methods —", textEn: "Analyze patterns, variation, and uncertainty." },
            { leadEn: "Algorithmic methods —", textEn: "Specify computational steps." },
            { leadEn: "Machine Learning —", textEn: "Learn patterns from data." }
          ]
        }
      ],
      detailExplainAr: {
        summary: "الشريحة `6` بتوضح فكرة محورية في علوم الحاسب والذكاء الاصطناعي: نفس المشكلة ممكن تبص لها وتصيغها وتحلها من `4` زوايا أو منظورات مختلفة حسب طبيعة البيانات والعلاقات المتاحة قدامك.",
        points: [
          "النمذجة الرياضية (`Mathematical modeling`): هنا بنمثّل العلاقات بين المتغيرات بشكل صريح ودقيق في صورة معادلات أو دوال واضحة (`Represent relationships explicitly`) — زي معادلات الحركة في الفيزياء أو البرمجة الخطية.",
          "الطرق الإحصائية (`Statistical methods`): بتركز على تحليل الأنماط والتباين وعدم اليقين (`Analyze patterns, variation, and uncertainty`) باستخدام الاحتمالات والتوزيعات الإحصائية.",
          "الطرق الخوارزمية (`Algorithmic methods`): بتركز على تحديد خطوات حوسبية مرتبة وواضحة خطوة بخطوة (`Specify computational steps`) للوصول للحل، زي خوارزميات البحث والترتيب وأقصر مسار.",
          "تعلم الآلة (`Machine Learning`): بدل ما نكتب المعادلات أو القواعد بإيدينا، النظام بيتعلم الأنماط تلقائياً من البيانات (`Learn patterns from data`) عشان يتنبأ أو يصنّف حالات جديدة."
        ],
        examTip: "ركز في الكلمة المفتاحية لكل منظور لأنها بتيجي مطابقة مباشرة في الـ `MCQ`: الرياضي ← `explicitly`، الإحصائي ← `variation and uncertainty`، الخوارزمي ← `computational steps`، وتعلم الآلة ← `learn patterns from data`."
      }
    },
    {
      id: "ail1-hard-computing",
      titleEn: "Hard Computing",
      isSupplement: false,
      slideRef: "Lecture 1 · Slide 7",
      blocks: [
        {
          type: "definition",
          titleEn: "Origin & Definition (LA Zade / LAZ, 1996)",
          textEn: "In 1996, LA Zade (LAZ) introduced the term \"hard computing\".\nAccording to LAZ, we term a computing as \"Hard\" computing if:"
        },
        {
          type: "list",
          titleEn: "Three Criteria of Hard Computing",
          ordered: true,
          items: [
            "Precise result is guaranteed.",
            "Control action is unambiguous.",
            "Control action is formally defined (i.e. with mathematical model)."
          ]
        },
        {
          type: "list",
          titleEn: "Examples of Hard Computing",
          items: [
            { leadEn: "Solving numerical problems:", textEn: "e.g., Roots of polynomials, Integration, etc." },
            { leadEn: "Searching and sorting techniques:", textEn: "Deterministic data structure search and sorting algorithms." },
            { leadEn: "Solving \"Computational Geometry\" problems:", textEn: "e.g., Shortest tour in Graph theory, Finding closest pair of points, etc." }
          ]
        }
      ],
      detailExplainAr: {
        summary: "الشريحة `7` بتقدم مفهوم الحوسبة الصلبة (`Hard Computing`) اللي قدّمه العالم لطفي زاده (`LA Zade / LAZ`) سنة `1996` — ودي الحوسبة التقليدية الدقيقة اللي بتعتمد على نماذج رياضية صريحة ومفيهاش أي غموض أو تقريب.",
        points: [
          "الاسم والتاريخ مهمين جداً للامتحان: اللي قدّم مصطلح `Hard Computing` هو `LA Zade (LAZ)` (لطفي زاده، مؤسس المنطق الضبابي `Fuzzy Logic` والحوسبة المرنة) سنة `1996`.",
          "الشرط الأول للـ `Hard Computing`: النتيجة الدقيقة مضمونة (`Precise result is guaranteed`) — لو شغلت الخوارزمية على نفس المدخلات بتديك الإجابة المضبوطة بالملّي.",
          "الشرط الثاني والثالث مرتبطين بالـ `Control action` اللي شفناه في رسمة `Slide 5`: لازم يكون غير غامض تماماً (`Unambiguous`)، ومعرّف بشكل رسمي بنموذج رياضي واضح (`Formally defined with mathematical model`).",
          "الأمثلة الثلاثة المذكورة في السلايد لازم تتحفظ بالظبط: (1) حل المسائل العددية (`Numerical problems`) زي جذور كثيرات الحدود (`Roots of polynomials`) والتكامل (`Integration`)؛ (2) تقنيات البحث والترتيب (`Searching and sorting techniques`)؛ (3) مسائل الهندسة الحاسوبية (`Computational Geometry`) زي أقصر جولة في نظرية الرسوم (`Shortest tour in Graph theory`) وإيجاد أقرب زوج من النقاط (`Finding closest pair of points`)."
        ],
        examTip: "اربط فوراً: `1996` + `LA Zade (LAZ)` + ثلاث كلمات سحرية للـ `Hard Computing`: `Precise guaranteed`، `Unambiguous`، `Formally defined (mathematical model)`. وماتتلخبطش: `Shortest tour in Graph theory` مذكور في السلايد كمثال على `Computational Geometry` تحت `Hard Computing`!"
      }
    },
    {
      id: "ail1-applications",
      titleEn: "Problems in Other Areas of Applications & Motivation for Soft Computing",
      isSupplement: false,
      slideRef: "Lecture 1 · Slide 8",
      blocks: [
        {
          type: "list",
          titleEn: "Application Areas Where Exact Solutions Are Hard to Obtain",
          items: [
            "Medical diagnosis",
            "Person identification / Computer vision",
            "Hand written character recognition",
            "Pattern recognition and Machine Intelligence (MI)",
            "Weather forecasting",
            "Network optimization"
          ]
        },
        {
          type: "callout",
          kind: "tip",
          titleEn: "Core Motivation Behind Soft Computing",
          textEn: "In these problems, we may not always be able to obtain the exact optimal solution efficiently.\n• Traditional exact methods may be insufficient or computationally expensive for some such problems.\n• This motivates approaches that can provide approximate, adaptive, or more intelligent solutions."
        }
      ],
      detailExplainAr: {
        summary: "الشريحة `8` بتجاوب على سؤال: طالما `Hard Computing` دقيقة ومضمونة، ليه أصلاً احتجنا `Soft Computing`؟ لأن في عالم الواقع في مشاكل ضخمة ومعقدة ومليانة عدم يقين وضوضاء، الطرق التقليدية الدقيقة بتعجز قدامها أو بتاخد وقت وحسابات مهولة.",
        points: [
          "السلايد بتعدد `6` مجالات تطبيقية شهيرة صعب نحلها بدقة تامة وكفاءة بالطرق التقليدية: التشخيص الطبي (`Medical diagnosis`)، والتعرف على الأشخاص / الرؤية الحاسوبية (`Person identification / Computer vision`)، والتعرف على الحروف المكتوبة بخط اليد (`Hand written character recognition`)، والتعرف على الأنماط وذكاء الآلة (`Pattern recognition and Machine Intelligence (MI)`)، والتنبؤ بالطقس (`Weather forecasting`)، وتحسين الشبكات (`Network optimization`).",
          "المشكلة الجوهرية في المجالات دي إننا مش دايماً بنقدر نحصل على الحل الأمثل الدقيق بكفاءة (`May not always be able to obtain the exact optimal solution efficiently`). مثلاً خط اليد بيختلف من شخص للتاني، والطقس فيه ملايين المتغيرات المتداخلة.",
          "الطرق التقليدية الدقيقة (`Traditional exact methods`) بتكون إما غير كافية (`Insufficient`) لأن مفيش معادلة رياضية مقفولة توصف المشكلة، أو مكلفة حسابياً جداً (`Computationally expensive`) يعني تاخد سنين عشان تجرب كل الاحتمالات.",
          "النتيجة والدافع (`Motivation`): احتجنا طرق جديدة تقدر تدينا حلول تقريبية (`Approximate`)، ومتكيفة مع التغيرات (`Adaptive`)، وأكثر ذكاءً (`More intelligent`) — وده بالظبط دور `Soft Computing`!"
        ],
        examTip: "ميز بوضوح بين قايمة أمثلة `Slide 7` (`Hard Computing`: تكامل، جذور، ترتيب، أقرب نقطتين) وبين قايمة أمثلة `Slide 8` (`Soft Computing`: تشخيص طبي، رؤية حاسوبية، خط يد، طقس، تحسين شبكات)."
      }
    },
    {
      id: "ail1-soft-computing",
      titleEn: "Definition, Characteristics, Major Approaches & Exploration vs. Exploitation",
      isSupplement: false,
      slideRef: "Lecture 1 · Slides 9–10 & Agenda 5, 10–11",
      blocks: [
        {
          type: "definition",
          titleEn: "Definition of Soft Computing (Slide 9)",
          textEn: "Soft Computing is a collection of computational methodologies that tolerate imprecision, uncertainty, and approximation to achieve tractable, robust, and useful solutions to complex problems."
        },
        {
          type: "list",
          titleEn: "Four Characteristics of Soft Computing (Slide 9)",
          ordered: true,
          items: [
            "It does not require any mathematical modeling of problem solving.",
            "It may not yield the precise solution.",
            "Algorithms are adaptive (i.e., they can adjust to the change of a dynamic environment).",
            "Use biologically inspired methodologies such as genetics, evolution, Ant's behaviors, particles swarming, human nervous systems, etc."
          ]
        },
        {
          type: "table",
          titleEn: "Hard Computing vs. Soft Computing (Summary Comparison)",
          headers: ["Aspect", "Hard Computing", "Soft Computing"],
          rows: [
            ["Mathematical Model", "Formally defined (required)", "Not required"],
            ["Result Precision", "Precise result is guaranteed", "May not yield exact/precise solution (approximate, robust, useful)"],
            ["Control Action / Nature", "Unambiguous and exact", "Tolerates imprecision, uncertainty, and approximation"],
            ["Adaptiveness", "Static formal rules", "Adaptive to changes in dynamic environments"],
            ["Inspiration", "Classical math & exact algorithms", "Biologically inspired (genetics, evolution, ants, swarms, nervous systems)"]
          ]
        },
        {
          type: "list",
          titleEn: "Major Approaches Related to Soft Computing (Slide 10)",
          items: [
            { leadEn: "Fuzzy Logic:", textEn: "Handles vagueness, partial truth, and linguistic uncertainty." },
            { leadEn: "Artificial Neural Networks:", textEn: "Inspired by human nervous systems for learning patterns from data." },
            { leadEn: "Evolutionary Computation (Optimization) [Course Focus]:", textEn: "Includes Genetic Algorithms — evolves solutions inspired by natural selection and genetics." },
            { leadEn: "Swarm Intelligence [Course Focus]:", textEn: "Inspired by collective biological behaviors such as ant colonies and particle swarming." }
          ]
        },
        {
          type: "table",
          titleEn: "Exploration vs. Exploitation — Intuitive Concept (Agenda 11)",
          headers: ["Concept", "Intuitive Meaning in Search & Optimization", "Goal / Benefit"],
          rows: [
            ["Exploration", "Searching broadly across diverse, unvisited regions of the search space.", "Maintain diversity and avoid getting trapped in poor local optima."],
            ["Exploitation", "Intensifying and refining the search around the best/promising solutions already found.", "Improve solution quality and converge toward an optimal or near-optimal solution."]
          ]
        }
      ],
      detailExplainAr: {
        summary: "الشرائح `9` و `10` بتلخص جوهر المادة كلها: التعريف الرسمي للحوسبة المرنة (`Soft Computing`)، وخصائصها الأربعة، والأربع مناهج الرئيسية بتوعها (مع إبراز `Evolutionary Computation` و `Swarm Intelligence` باللون الأحمر في السلايد كمحور الكورس)، بالإضافة لمفهوم التوازن بين `Exploration` و `Exploitation`.",
        points: [
          "تعريف `Soft Computing` مقسوم نصين مهمين جداً: هي مجموعة منهجيات حوسبية بتتسامح مع (`Tolerate`) ثلاث حاجات: عدم الدقة (`Imprecision`)، وعدم اليقين (`Uncertainty`)، والتقريب (`Approximation`)؛ علشان تحقق ثلاث صفات في الحلول للمشاكل المعقدة: القابلية للمعالجة في وقت معقول (`Tractable`)، والمتانة (`Robust`)، والحلول المفيدة عملياً (`Useful solutions`).",
          "الخصائص الأربعة للـ `Soft Computing` عكس `Hard Computing` تماماً: (1) لا تتطلب نمذجة رياضية لحل المشكلة؛ (2) قد لا تعطي الحل الدقيق بالظبط؛ (3) خوارزمياتها متكيفة (`Adaptive`) يعني تقدر تتأقلم مع تغير البيئة الديناميكية؛ (4) بتستخدم طرق مستوحاة من الطبيعة والبيولوجيا (`Biologically inspired`) زي الوراثة (`Genetics`) والتطور (`Evolution`) وسلوك النمل (`Ant's behaviors`) وتجمع الجسيمات (`Particles swarming`) والجهاز العصبي البشري (`Human nervous systems`).",
          "المناهج الأربعة الرئيسية في `Slide 10`: المنطق الضبابي (`Fuzzy Logic`)، والشبكات العصبية الاصطناعية (`Artificial Neural Networks`)، والحوسبة التطورية / التحسين (`Evolutionary Computation (Optimization)`)، وذكاء الأسراب (`Swarm Intelligence`). والدكتور لوّن آخر اتنين بالأحمر لأن الكورس ده (معمل الذكاء الاصطناعي) بيركز بشكل أساسي على الخوارزميات الجينية (`Genetic Algorithms`) وخوارزميات الأسراب (`Swarm Intelligence`) في حل مسائل التحسين المعقدة.",
          "مفهوم `Exploration` مقابل `Exploitation` (بند `11` في الـ `Agenda`): تخيل نفسك بتدور على أعلى قمة جبل في خريطة ضخمة؛ الاستكشاف (`Exploration`) هو إنك تلف في مناطق جديدة وبعيدة عشان متفوتش جبل أعلى، والاستغلال (`Exploitation`) هو إنك تركز تسلّقك حوالين أعلى قمة لقيتها لحد دلوقتي عشان توصل لأعلى نقطة فيها. نجاح الـ `GA` و `Swarm Intelligence` بيعتمد على التوازن الذكي بينهم!"
        ],
        examTip: "احفظ الثلاثيات في تعريف `Soft Computing`: بتتسامح مع (`Imprecision, Uncertainty, Approximation`) عشان تحقق (`Tractable, Robust, Useful`). واحفظ كمان إن `Evolutionary Computation` و `Swarm Intelligence` هما الاتنين المميزين بالأحمر في `Slide 10`."
      }
    }
  ],
  mcqs: [
    {
      num: 1,
      questionEn: "According to the course Assessment Strategy in Lecture 1, what is the degree allocated to the Final Written Exam and how are the remaining 40 degrees distributed?",
      options: {
        A: "50 degrees for the Final Written Exam, and 50 degrees split across Midterm and Project",
        B: "60 degrees for the Final Written Exam, with 10 degrees each for Quizzes & Assignments, Midterm Exam, Project, and Oral Exam",
        C: "70 degrees for the Final Written Exam, with 15 degrees for Midterm and 15 degrees for Project",
        D: "60 degrees for the Final Written Exam, with 20 degrees for Midterm Exam and 20 degrees for Lab Assignments"
      },
      answer: "B",
      hintAr: {
        questionExplain: "السؤال بيسأل بشكل مباشر عن جدول استراتيجية التقييم (`Assessment Strategy`) الموجود في `Slide 2` من المحاضرة الأولى: كام درجة مخصصة للامتحان التحريري النهائي (`Final Written Exam`) وإزاي باقي الدرجات متقسمة لحد إجمالي `100` درجة؟",
        conceptClue: "افتكر إن المجموع الكلي هو `100` درجة، وإن كل تقييمات أعمال السنة والتقييم المستمر الأربعة (`Quizzes & Assignments`, `Midterm`, `Project`, `Oral`) واخدة نفس الوزن بالظبط بدون أي عنصر أكبر من التاني، والباقي كله رايح للامتحان النهائي.",
        watchOut: "إوعى تتلخبط وتفتكر إن الميدترم أو المشروع واخد `20` درجة أو إن الامتحان النهائي `50` أو `70` — راجع عدد عناصر أعمال السنة الأربعة المتساوية!"
      },
      whyEn: "Slide 2 Assessment Strategy table: Quizzes and Assignments = 10, Midterm Exam = 10, Project = 10, Oral Exam = 10, Final Written Exam = 60 (Total = 100).",
      explanationAr: {
        questionExplain: "السؤال بيختبر معرفتك الدقيقة بتوزيع درجات مادة `AI Lab (Soft Computing)` حسب جدول استراتيجية التقييم الرسمي (`Assessment Strategy`) في `Slide 2` من المحاضرة الأولى، وتحديد وزن الامتحان التحريري النهائي مقابل باقي التقييمات.",
        summary: "حسب جدول التقييم الرسمي، الامتحان التحريري النهائي (`Final Written Exam`) عليه `60` درجة، والـ `40` درجة المتبقية متوزعة بالتساوي بواقع `10` درجات لكل من: `Quizzes and Assignments`، و `Midterm Exam`، و `Project`، و `Oral Exam`.",
        details: [
          "إجمالي درجات المادة هو `100` درجة مقسمة إلى `5` بنود رئيسية واضحة ومحددة بدقة في جدول `Slide 2` من المحاضرة الأولى.",
          "البنود الأربعة الأولى تمثل أعمال السنة والتقييمات العملية والشفوية، وكل بند منها له وزن متساوٍ تماماً يبلغ `10` درجات: `Quizzes and Assignments = 10`، `Midterm Exam = 10`، `Project = 10`، `Oral Exam = 10` (بمجموع `40` درجة).",
          "البند الخامس هو الامتحان التحريري النهائي (`Final Written Exam`) وله النصيب الأكبر بـ `60` درجة (`40 + 60 = 100` درجة إجمالية)، وده معناه إن الفهم النظري والعملي للامتحان النهائي عليه `60%` من التقدير الكلي."
        ],
        whyOthersWrong: "• الاختيار (A): غلط لأن الامتحان النهائي مش `50` درجة ومفيش إلغاء للكويزات والشفوي (`Oral Exam`).\n• الاختيار (C): غلط لأن الامتحان النهائي `60` مش `70`، والميدترم والمشروع كل واحد منهم `10` درجات مش `15`.\n• الاختيار (D): غلط لأنه رغم ذكر `60` للنهائي، لكنه تجاهل الـ `Project` والـ `Oral Exam` وخلى الميدترم `20` درجة وده غير صحيح."
      }
    },
    {
      num: 2,
      questionEn: "In Computer Science problem solving (Slide 5), what are the FOUR typical elements of a problem?",
      options: {
        A: "Input, desired output (objective), constraints, and a success criterion",
        B: "Population, chromosome, crossover rate, and mutation rate",
        C: "Hardware specification, compiler version, programming language, and execution time",
        D: "Fuzzy rules, neural weights, swarm particles, and fitness function"
      },
      answer: "A",
      hintAr: {
        questionExplain: "السؤال بيسأل عن العناصر الأربعة النمطية (`Typical elements`) لأي مشكلة في علوم الحاسب كما وردت بالنص في `Slide 5` تحت عنوان `What Is Problem Solving`.",
        conceptClue: "فكر بشكل عام ينطبق على أي مشكلة برمجية أو حوسبية (قبل ما نختار خوارزمية معينة أصلاً): بتحتاج تعرف إيه اللي داخل لك، وإيه الهدف اللي عايز توصله، وإيه القيود اللي ملتزم بيها، وإزاي هتحكم إن الحل نجح.",
        watchOut: "استبعد فوراً أي اختيار بيدخل تفاصيل خوارزمية معينة (زي `GA` أو `ANN`) أو تفاصيل هاردوير ولغات برمجة — السؤال عن عناصر صياغة المشكلة العامة!"
      },
      whyEn: "Slide 5 explicitly lists the typical elements of problem solving as: input, desired output (objective), constraints, and a success criterion.",
      explanationAr: {
        questionExplain: "السؤال بيختبر حفظك وفهمك للعناصر الأربعة الأساسية لأي مشكلة في علوم الحاسب (`Typical elements of problem solving`) المذكورة في `Slide 5`.",
        summary: "العناصر الأربعة الأساسية لأي مشكلة هي: المدخلات (`Input`)، والمخرج المطلوب أو الهدف (`Desired output / objective`)، والقيود (`Constraints`)، ومعيار النجاح (`Success criterion`).",
        details: [
          "عملية حل المشكلات (`Problem solving`) في علوم الحاسب تبدأ بتعريف المشكلة (`Defining a problem`)، وفهم متطلباتها (`Understanding its requirements`)، وتطوير استراتيجية حل (`Developing a solution strategy`)، ثم تقييم النتيجة (`Evaluating the result`).",
          "علشان تصيغ أي مشكلة صح قبل ما تختار خوارزمية أو تكتب كود، لازم تحدد `4` عناصر أساسية: الـ `Input` المعطى، والـ `Desired output (objective)` المطلوب، والـ `Constraints` (القيود والحدود)، والـ `Success criterion` (معيار الحكم على جودة الحل).",
          "العناصر الأربعة دول عامين لكل فروع علوم الحاسب وتنطبق سواء كانت المشكلة بتتحل بأسلوب `Hard Computing` الدقيق أو بأسلوب `Soft Computing` المرن."
        ],
        whyOthersWrong: "• الاختيار (B): غلط لأن `Population`, `Chromosome`, `Crossover`, `Mutation` دي مكونات خاصة بالخوارزميات الجينية (`Genetic Algorithms`) فقط مش عناصر المشكلة العامة.\n• الاختيار (C): غلط لأن مواصفات الهاردوير ولغة البرمجة دي أدوات تنفيذ لاحقة مش عناصر تعريف وصياغة المشكلة.\n• الاختيار (D): غلط لأن دي مصطلحات متفرقة من مناهج `Soft Computing` وليست العناصر العامة الأربعة لمفهوم `Problem Solving`."
      }
    },
    {
      num: 3,
      questionEn: "According to Slide 5, when should the choice of an algorithm take place during problem solving?",
      options: {
        A: "Before understanding the problem requirements to save development time",
        B: "Only after evaluating the final result of a random implementation",
        C: "It should follow problem analysis and formulation",
        D: "It is fixed once and for all because all Computer Science problems use the same computational approach"
      },
      answer: "C",
      hintAr: {
        questionExplain: "السؤال بيسأل عن التوقيت الصحيح لاختيار الخوارزمية (`Choice of algorithm`) أثناء عملية حل المشكلات، بناءً على القاعدة المذكورة في `Slide 5` والسؤال الافتتاحي في `Slide 4`.",
        conceptClue: "اسأل نفسك منطقياً: ينفع تختار الدواء قبل ما تشخّص المرض؟ بنفس المنطق في علوم الحاسب، فيه خطوتين لازم يحصلوا الأول لتفهم المشكلة وتصيغها، وبعدهم مباشرة ييجي اختيار الخوارزمية المناسبة.",
        watchOut: "خد بالك من الاختيارات المتطرفة اللي بتقول تختار الخوارزمية قبل فهم المتطلبات أو إن كل المشاكل بتستخدم نفس الأسلوب الحوسبي!"
      },
      whyEn: "Slide 5 states verbatim: 'The choice of algorithm should follow problem analysis and formulation.'",
      explanationAr: {
        questionExplain: "السؤال بيختبر القاعدة الأساسية في `Slide 5` الخاصة بالتوقيت المنهجي الصحيح لاختيار الخوارزمية المناسبة (`Choice of algorithm`) أثناء مراحل حل المشكلات الحاسوبية.",
        summary: "اختيار الخوارزمية يجب أن يتبع تحليل المشكلة وصياغتها (`The choice of algorithm should follow problem analysis and formulation`)، لأن طبيعة المشكلة هي اللي بتحدد أنسب أسلوب حوسبي لها.",
        details: [
          "في `Slide 4`، السؤال الافتتاحي بينبّه إن مش كل مشاكل علوم الحاسب بتحتاج نفس النهج الحوسبي (`Not all problems require the same computational approach`).",
          "في `Slide 5`، بتأكد المحاضرة إننا الأول بنحلل المشكلة (`Problem analysis`) ونصيغ مدخلاتها وهدفها وقيودها (`Formulation`)، وبعدها فقط بنختار الخوارزمية المناسبة.",
          "لو المشكلة دقيقة وليها نموذج رياضي صريح نختار `Hard Computing`؛ ولو معقدة ومليانة عدم يقين نختار `Soft Computing`."
        ],
        whyOthersWrong: "• الاختيار (A): غلط تماماً لأن اختيار الخوارزمية قبل فهم المتطلبات بيؤدي لحلول غير مناسبة أو فاشلة.\n• الاختيار (B): غلط لأن تقييم النتيجة بيجي في آخر خطوة بعد تنفيذ الخوارزمية، مش قبل اختيارها.\n• الاختيار (D): غلط لأن `Slide 4` و `Slide 6` بيأكدوا إن المشاكل المختلفة ليها منظورات وطرق حوسبية مختلفة وليست واحدة للكل."
      }
    },
    {
      num: 4,
      questionEn: "In the Concept of Computing diagram (Slide 5), how are the input, output, and guiding mechanism labeled around the central Computing unit Y = f(x)?",
      options: {
        A: "Input = Consequent, Output = Antecedent, Guiding mechanism = Fitness",
        B: "Input = Antecedent, Output = Consequent, Guiding mechanism = Control action",
        C: "Input = Phenotype, Output = Genotype, Guiding mechanism = Mutation",
        D: "Input = Constraint, Output = Objective, Guiding mechanism = Exploration"
      },
      answer: "B",
      hintAr: {
        questionExplain: "السؤال بيسأل عن التسميات الرسمية الثلاثة الموجودة على الأسهم المحيطة بدائرة الحوسبة `Computing Y = f(x)` في مخطط `Slide 5`: اسم المدخل، واسم المخرج، واسم آلية التحكم الداخلة للدائرة.",
        conceptClue: "افتكر المعنى اللغوي للمصطلحين: المقدم أو السابق (اللي بيجي قبل الحوسبة كمدخل) اسمه مشتق من معنى «السابق»، واللاحق أو النتيجة (اللي بيخرج بعد الحوسبة) اسمه مشتق من معنى «النتيجة المترتبة»، والسهم الثالث المائل من تحت اسمه «فعل التحكم».",
        watchOut: "أشهر فخ في السؤال ده هو عكس مكان `Antecedent` و `Consequent`! ركز كويس مين فيهم الدخل ومين الخرج."
      },
      whyEn: "Slide 5 diagram shows: Antecedent (arrow into Computing Y = f(x)), Consequent (arrow out), and Control action (arrow pointing into the Computing circle from below-right).",
      explanationAr: {
        questionExplain: "السؤال بيختبر حفظك الدقيق لمسميات الأسهم والمكونات المرسومة حول دائرة الحوسبة `Computing Y = f(x)` في مخطط مفهوم الحوسبة (`Concept of Computing Diagram`) في `Slide 5`.",
        summary: "في مخطط `Slide 5`، السهم الداخل لعملية الحوسبة `Computing Y = f(x)` اسمه `Antecedent` (المدخل)، والسهم الخارج اسمه `Consequent` (المخرج/النتيجة)، والسهم الموجّه للدائرة من الأسفل اسمه `Control action`.",
        details: [
          "`Antecedent` معناها المقدّم أو الشرط الابتدائي، وبتمثل المدخل `x` اللي داخل إلى وحدة الحوسبة ليتم تحويله ومعالجته.",
          "`Consequent` معناها النتيجة المترتبة، وبتمثل المخرج `Y` الناتج عن تطبيق الدالة `f(x)` على المدخلات.",
          "`Control action` هو إجراء أو فعل التحكم اللي بيحكم ويوجه عملية الحوسبة داخل الدائرة — وده نفس المصطلح المحوري اللي هنبني عليه تعريف `Hard Computing` في `Slide 7` (حيث يُشترط أن يكون `Control action` غير غامض ومعرّفاً بنموذج رياضي رسمي)."
        ],
        whyOthersWrong: "• الاختيار (A): غلط لأنه عكس تماماً بين `Antecedent` و `Consequent`، واستبدل `Control action` بـ `Fitness`.\n• الاختيار (C): غلط لأن `Phenotype`, `Genotype`, `Mutation` دي مصطلحات بيولوجية للخوارزميات الجينية في المحاضرة التانية مش رسمة `Slide 5`.\n• الاختيار (D): غلط لأن `Constraint` و `Objective` من عناصر صياغة المشكلة وليست التسميات المرسومة على أسهم مخطط `Slide 5`."
      }
    },
    {
      num: 5,
      questionEn: "In the computing expression y = f(x) shown on Slide 5, what does the symbol f represent?",
      options: {
        A: "A random noise variable added to the output",
        B: "A hardware sensor reading physical inputs",
        C: "A biological chromosome storing DNA genes",
        D: "A mapping function, also called a formal method or an algorithm to solve a problem"
      },
      answer: "D",
      hintAr: {
        questionExplain: "السؤال بيسأل عن المعنى المحدد للرمز `f` في المعادلة الأساسية لمفهوم الحوسبة `y = f(x)` كما كُتب نصاً في السطرين أسفل الرسمة في `Slide 5`.",
        conceptClue: "بص للمعادلة `y = f(x)`: الحرف `f` بيربط كل مدخل `x` بمخرج `y`، يعني هو دالة تحويل/ربط، والسلايد بتقول إن ليه اسمين مرادفين في علوم الحاسب: طريقة رسمية أو خطوات حل.",
        watchOut: "ماتخلطش بين الرمز `f` هنا في المحاضرة الأولى وبين دالة الصلاحية `f(x)` بتاعة الخوارزميات الجينية أو متغيرات عشوائية — التزم بنص `Slide 5`!"
      },
      whyEn: "Slide 5 states: 'y = f(x), f is a mapping function; f is also called a formal method or an algorithm to solve a problem.'",
      explanationAr: {
        questionExplain: "السؤال بيختبر التعريف النصي الدقيق للرمز `f` في تعبير الحوسبة الرياضي `y = f(x)` المذكور في السطرين أسفل المخطط التوضيحي في `Slide 5` من المحاضرة الأولى.",
        summary: "الرمز `f` في `y = f(x)` يمثل دالة تحويل أو ربط (`Mapping function`)، وتُسمى أيضاً طريقة رسمية (`Formal method`) أو خوارزمية (`Algorithm`) لحل المشكلة.",
        details: [
          "السطر الأول تحت الرسمة في `Slide 5` بيقول نصاً: `y = f(x), f is a mapping function`، أي أنها الدالة الرياضية أو الحوسبية التي تحول المدخل `x` (`Antecedent`) إلى المخرج `y` (`Consequent`).",
          "السطر الثاني بيكمل التعريف بمرادفين مهمين جداً في علوم الحاسب: `f is also called a formal method or an algorithm to solve a problem`.",
          "استيعاب المعادلة البسيطة دي مهم جداً لأنها بتمثل الإطار العام لأي عملية حوسبة: سواء كانت الخوارزمية `f` حتمية ودقيقة في `Hard Computing` أو تقريبية ومتكيفة في `Soft Computing`."
        ],
        whyOthersWrong: "• الاختيار (A): غلط لأن `f` ليست ضوضاء عشوائية بل هي الدالة/الخوارزمية الأساسية التي تجري الحوسبة.\n• الاختيار (B): غلط لأن `f` مفهوم رياضي وخوارزمي مجرد وليس حساس هاردوير فيزيائي.\n• الاختيار (C): غلط لأن الكروموسوم البيولوجي ينتمي لموضوع الخوارزميات الجينية في المحاضرة التانية."
      }
    },
    {
      num: 6,
      questionEn: "Which problem-solving perspective (Slide 6) aims to 'represent relationships explicitly'?",
      options: {
        A: "Machine Learning",
        B: "Statistical methods",
        C: "Algorithmic methods",
        D: "Mathematical modeling"
      },
      answer: "D",
      hintAr: {
        questionExplain: "السؤال بيسأل عن واحد من المنظورات الأربعة لحل المشكلات في `Slide 6` (`Different Perspectives for a Problem`): أنهي منظور فيهم وظيفته الأساسية هي تمثيل العلاقات بشكل صريح (`Represent relationships explicitly`)؟",
        conceptClue: "اربط كل منظور بكلمته المميزة في `Slide 6`: في منظور بيتعلم من البيانات، ومنظور بيحدد خطوات حوسبية، ومنظور بيحلل التباين وعدم اليقين، ومنظور بيكتب المعادلات والعلاقات بين المتغيرات بصراحة ووضوح.",
        watchOut: "ما تتلخبطش بين تمثيل العلاقات بشكل صريح وبين تحديد الخطوات الحوسبية (`Computational steps`) — كل واحد منهم له منظور مستقل في السلايد!"
      },
      whyEn: "Slide 6 lists: Mathematical modeling — represent relationships explicitly; Statistical methods — analyze patterns, variation, and uncertainty; Algorithmic methods — specify computational steps; Machine Learning — learn patterns from data.",
      explanationAr: {
        questionExplain: "السؤال بيختبر التمييز بين المنظورات الأربعة لصياغة وحل المشكلة (`Different Perspectives for a Problem`) في `Slide 6`، وتحديداً المنظور الذي يمثّل العلاقات بصراحة.",
        summary: "النمذجة الرياضية (`Mathematical modeling`) هي المنظور الذي يهدف إلى تمثيل العلاقات بين متغيرات المشكلة بشكل صريح (`Represent relationships explicitly`).",
        details: [
          "الشريحة `6` بتوضح إن نفس المشكلة الواحدة في علوم الحاسب يمكن النظر إليها وحلها من `4` منظورات مختلفة، ولكل منظور توصيف محدد ودقيق.",
          "منظور `Mathematical modeling` وظيفته تمثيل العلاقات بين متغيرات المشكلة صراحةً (`Represent relationships explicitly`) باستخدام معادلات وصيغ رياضية واضحة وقابلة للتحليل.",
          "لمراجعة باقي المنظورات الثلاثة بوضوح: `Statistical methods` لتحليل الأنماط والتباين وعدم اليقين (`Variation and uncertainty`)، و `Algorithmic methods` لتحديد الخطوات الحوسبية (`Computational steps`)، و `Machine Learning` لتعلم الأنماط مباشرةً من البيانات (`Learn patterns from data`)."
        ],
        whyOthersWrong: "• الاختيار (A): غلط لأن `Machine Learning` وظيفته تعلم الأنماط من البيانات (`Learn patterns from data`) مش كتابة العلاقات صراحةً.\n• الاختيار (B): غلط لأن `Statistical methods` بتركز على تحليل الأنماط والتباين وعدم اليقين (`Analyze patterns, variation, and uncertainty`).\n• الاختيار (C): غلط لأن `Algorithmic methods` بتركز على تحديد الخطوات الحوسبية (`Specify computational steps`)."
      }
    },
    {
      num: 7,
      questionEn: "How do Statistical methods differ from Machine Learning according to Slide 6 ('Different Perspectives for a Problem')?",
      options: {
        A: "Statistical methods analyze patterns, variation, and uncertainty, whereas Machine Learning learns patterns from data",
        B: "Statistical methods specify computational steps, whereas Machine Learning represents relationships explicitly",
        C: "Statistical methods guarantee exact roots of polynomials, whereas Machine Learning sorts arrays",
        D: "Both are identical terms for Hard Computing"
      },
      answer: "A",
      hintAr: {
        questionExplain: "السؤال بيقارن بين منظورين من المنظورات الأربعة المذكورة في `Slide 6`: الطرق الإحصائية (`Statistical methods`) وتعلم الآلة (`Machine Learning`) — إيه الوصف الرسمي لكل واحد منهم في السلايد؟",
        conceptClue: "افتكر إن كلمة «إحصاء» دايماً مرتبطة بتحليل التباين (`Variation`) وعدم اليقين (`Uncertainty`)، بينما «تعلم الآلة» اسمه نفسه بيدل على إنه بيتعلم الأنماط مباشرة من البيانات (`Data`).",
        watchOut: "ركز عشان ما تتبدلش أوصاف المنظورين مع أوصاف `Algorithmic methods` و `Mathematical modeling`!"
      },
      whyEn: "Slide 6: Statistical methods — analyze patterns, variation, and uncertainty; Machine Learning — learn patterns from data.",
      explanationAr: {
        questionExplain: "السؤال بيقيس قدرتك على التفرقة الدقيقة بين توصيف الطرق الإحصائية (`Statistical methods`) وتوصيف تعلم الآلة (`Machine Learning`) ضمن المنظورات الأربعة في `Slide 6`.",
        summary: "وفقاً للشريحة `6`، الطرق الإحصائية (`Statistical methods`) تحلل الأنماط والتباين وعدم اليقين (`Analyze patterns, variation, and uncertainty`)، بينما تعلم الآلة (`Machine Learning`) يتعلم الأنماط من البيانات (`Learn patterns from data`).",
        details: [
          "الفرق الدقيق في الصياغة الرسمية في `Slide 6`: الطرق الإحصائية (`Statistical methods`) بتركز على تحليل الأنماط والتباين (`Variation`) وعدم اليقين (`Uncertainty`) في الظاهرة باستخدام أدوات الإحصاء والاحتمالات.",
          "أما منظور `Machine Learning` فهدفه إن الخوارزمية تستخلص وتتعلم الأنماط تلقائياً من أمثلة البيانات (`Learn patterns from data`) بدون برمجة قواعد صريحة لكل حالة.",
          "كلا المنظورين يختلف عن `Mathematical modeling` (اللي بيمثّل العلاقات صراحةً بمعادلات) وعن `Algorithmic methods` (اللي بيحدد الخطوات الحوسبية المرتبة خطوة بخطوة)."
        ],
        whyOthersWrong: "• الاختيار (B): غلط لأن توصيف `Specify computational steps` يخص `Algorithmic methods`، وتوصيف `Represent relationships explicitly` يخص `Mathematical modeling`.\n• الاختيار (C): غلط لأن جذور كثيرات الحدود وترتيب المصفوفات دي أمثلة على `Hard Computing` في `Slide 7` مش تعريف الإحصاء وتعلم الآلة.\n• الاختيار (D): غلط لأنهم منظورين مختلفين ومش مرادفين لـ `Hard Computing`."
      }
    },
    {
      num: 8,
      questionEn: "Who introduced the term 'Hard Computing', and in which year (Slide 7)?",
      options: {
        A: "Charles Darwin in 1859",
        B: "Alan Turing in 1950",
        C: "LA Zade (LAZ) in 1996",
        D: "John Holland in 1975"
      },
      answer: "C",
      hintAr: {
        questionExplain: "سؤال تاريخي مباشر من أول سطر في `Slide 7` (`Hard Computing`): مين العالم اللي قدّم مصطلح الحوسبة الصلبة (`Hard Computing`) وفي أي سنة بالظبط؟",
        conceptClue: "العالم ده شهير جداً في مجال الذكاء الاصطناعي والمنطق الضبابي (`Fuzzy Logic`)، واختصاره في السلايد مكون من ثلاث حروف (`LAZ`)، والمصطلح طلع في التسعينيات عشان يميّز الحوسبة التقليدية عن الحوسبة المرنة.",
        watchOut: "ما تتلخبطش بين مؤسس نظرية التطور (اللي هنقابله في المحاضرة التانية مع `GA`) وبين العالم اللي صاغ مصطلح `Hard Computing` في التسعينيات!"
      },
      whyEn: "Slide 7 first line: 'In 1996, LA Zade (LAZ) introduced the term hard computing.'",
      explanationAr: {
        questionExplain: "السؤال بيختبر المعلومة التاريخية المباشرة الواردة في السطر الأول من `Slide 7` حول العالم الذي قدّم مصطلح الحوسبة الصلبة (`Hard Computing`) والسنة التي ظهر فيها.",
        summary: "العالم لطفي زاده — المكتوب في السلايد بصيغة `LA Zade (LAZ)` — هو من قدّم مصطلح الحوسبة الصلبة (`Hard Computing`) رسمياً عام `1996` لتمييز الحوسبة التقليدية الدقيقة عن الحوسبة المرنة.",
        details: [
          "السطر الأول في `Slide 7` بيذكر المعلومة نصاً: `In 1996, LA Zade (LAZ) introduced the term hard computing`، وهي من أشهر الأسئلة المباشرة في امتحانات المادة.",
          "العالم لطفي زاده (`Lotfi A. Zadeh`) هو رائد المنطق الضبابي (`Fuzzy Logic`) والحوسبة المرنة (`Soft Computing`)، وقدّم مصطلح `Hard Computing` ليصف الحوسبة التقليدية الصارمة التي تشترط الدقة الكاملة والنماذج الرياضية.",
          "مهم جداً تربط في ذاكرتك بين الثلاثية دي مع بعض: الاسم `LA Zade`، والاختصار `LAZ`، والسنة `1996`، لأنها غالباً بتيجي في أسئلة الاختيار من متعدد والصح والغلط."
        ],
        whyOthersWrong: "• الاختيار (A): غلط لأن تشارلز داروين صاحب نظرية التطور البيولوجي (ملهم الخوارزميات الجينية في المحاضرة `2`) مش مصطلح `Hard Computing`.\n• الاختيار (B): غلط لأن آلان تورينج رائد الحوسبة الكلاسيكية واختبار تورينج في `1950` وليس صاحب مصطلح `Hard Computing`.\n• الاختيار (D): غلط لأن جون هولاند رائد الخوارزميات الجينية في `1975` وليس من قدّم مصطلح `Hard Computing` عام `1996`."
      }
    },
    {
      num: 9,
      questionEn: "According to LA Zade (LAZ), which set of THREE conditions defines a computing approach as 'Hard' computing?",
      options: {
        A: "Approximate result, adaptive algorithm, and biologically inspired mechanism",
        B: "Precise result is guaranteed, control action is unambiguous, and control action is formally defined with a mathematical model",
        C: "No mathematical modeling required, tolerates uncertainty, and handles dynamic environments",
        D: "Uses neural networks, fuzzy logic, and swarm particles simultaneously"
      },
      answer: "B",
      hintAr: {
        questionExplain: "السؤال بيسأل عن الشروط الثلاثة اللي وضعها `LA Zade (LAZ)` في `Slide 7` عشان نقدر نسمّي أي عملية حوسبة إنها حوسبة صلبة (`Hard Computing`).",
        conceptClue: "افتكر معنى كلمة «صلبة / صارمة» (`Hard`): النتيجة لازم تكون مضمونة ودقيقة، وفعل التحكم (`Control action`) لازم يتصف بصفتين صارمتين: ما فيهوش أي لبس أو غموض، وله تعريف رياضي رسمي.",
        watchOut: "الاختيارات الخاطئة بتخلط صفات `Soft Computing` (التقريب، التكيف، عدم الحاجة لنموذج رياضي) بصفات `Hard Computing` — فَرّق بينهم بدقة!"
      },
      whyEn: "Slide 7: According to LAZ, computing is 'Hard' if (1) Precise result is guaranteed, (2) Control action is unambiguous, and (3) Control action is formally defined (i.e. with mathematical model).",
      explanationAr: {
        questionExplain: "السؤال بيختبر حفظك وفهمك للمعايير الثلاثة الصارمة التي وضعها العالم `LA Zade (LAZ)` لتصنيف أي عملية حوسبة على أنها حوسبة صلبة (`Hard Computing`) في `Slide 7`.",
        summary: "بحسب `LAZ`، تُصنَّف الحوسبة كـ `Hard Computing` إذا تحققت ثلاثة شروط: (1) ضمان النتيجة الدقيقة (`Precise result is guaranteed`)، و (2) أن يكون فعل التحكم غير غامض (`Control action is unambiguous`)، و (3) أن يكون فعل التحكم معرّفاً رسمياً بنموذج رياضي (`Formally defined with mathematical model`).",
        details: [
          "الشرط الأول (`Precise result is guaranteed`): بيضمن إن مفيش مجال للتقريب أو التفاوت، فالإجابة المضبوطة مضمونة دايماً عند تشغيل الخوارزمية على نفس المدخلات.",
          "الشرط الثاني (`Control action is unambiguous`): معناه إن كل خطوة وقرار تحكم في الخوارزمية واضح وحاسم ومفيش فيه أي لبس أو غموض لغوي أو احتمالي.",
          "الشرط الثالث (`Control action is formally defined with mathematical model`): معناه وجود معادلات أو صياغة رياضية صريحة تحكم سلوك النظام بالكامل — وده بالظبط عكس الخاصية الأولى لـ `Soft Computing` في `Slide 9`."
        ],
        whyOthersWrong: "• الاختيار (A): غلط لأن النتائج التقريبية والتكيف والطرق المستوحاة من الطبيعة هي خصائص `Soft Computing` مش `Hard Computing`.\n• الاختيار (C): غلط لأن عدم اشتراط نموذج رياضي والتسامح مع عدم اليقين والتعامل مع البيئات الديناميكية هي خصائص `Soft Computing` في `Slide 9`.\n• الاختيار (D): غلط لأن الشبكات العصبية والمنطق الضبابي والأسراب هي مناهج `Soft Computing` في `Slide 10`."
      }
    },
    {
      num: 10,
      questionEn: "Which of the following examples is specifically listed under 'Computational Geometry' problems as an example of Hard Computing on Slide 7?",
      options: {
        A: "Medical diagnosis and weather forecasting",
        B: "Handwritten character recognition and computer vision",
        C: "Shortest tour in Graph theory and finding the closest pair of points",
        D: "Ant colony behavior and particle swarming"
      },
      answer: "C",
      hintAr: {
        questionExplain: "السؤال بيسأل عن الأمثلة المحددة اللي ذكرتها `Slide 7` تحت بند مسائل الهندسة الحاسوبية (`Computational Geometry`) كأمثلة على `Hard Computing`.",
        conceptClue: "راجع التلات بنود بتوع أمثلة `Hard Computing` في `Slide 7`: (1) مسائل عددية (`Roots of polynomials`, `Integration`)، (2) بحث وترتيب (`Searching & sorting`)، و (3) هندسة حاسوبية — دور على الأمثلة اللي فيها رسوم بيانية (`Graph theory`) ونقاط في الفراغ (`Points`).",
        watchOut: "ممكن حد يشك إن `Shortest tour` تبع `Soft Computing` عشان `TSP`، لكن التزم بنص `Slide 7`: الدكتور حاطط `Shortest tour in Graph theory` و `Finding closest pair of points` تحديداً تحت أمثلة `Computational Geometry` في `Hard Computing`!"
      },
      whyEn: "Slide 7 lists under Hard Computing examples: Solving 'Computational Geometry' problems (e.g. Shortest tour in Graph theory, Finding closest pair of points, etc.).",
      explanationAr: {
        questionExplain: "السؤال بيختبر حفظك الدقيق للأمثلة المحددة المذكورة تحت الفئة الثالثة من أمثلة `Hard Computing` في `Slide 7` وهي مسائل الهندسة الحاسوبية (`Computational Geometry`).",
        summary: "الأمثلة المذكورة نصاً تحت مسائل `Computational Geometry` في `Hard Computing` (`Slide 7`) هي: أقصر جولة في نظرية الرسوم (`Shortest tour in Graph theory`) وإيجاد أقرب زوج من النقاط (`Finding closest pair of points`).",
        details: [
          "الشريحة `7` قسمت أمثلة `Hard Computing` إلى `3` مجموعات واضحة: المسائل العددية (`Numerical problems` زي جذور كثيرات الحدود والتكامل)، وتقنيات البحث والترتيب (`Searching and sorting`)، والهندسة الحاسوبية (`Computational Geometry`).",
          "تحت `Computational Geometry` ذُكر مثالان بالنص: `Shortest tour in Graph theory` و `Finding closest pair of points`.",
          "المسائل دي ليها صياغة رياضية وهندسية دقيقة وخوارزميات محددة تضمن النتيجة الدقيقة (بالمعنى النظري الكلاسيكي للـ `Hard Computing`)."
        ],
        whyOthersWrong: "• الاختيار (A): غلط لأن `Medical diagnosis` و `Weather forecasting` موجودين في `Slide 8` كأمثلة على المجالات التي تدفعنا لاستخدام `Soft Computing`.\n• الاختيار (B): غلط لأن `Handwritten character recognition` و `Computer vision` برضه في `Slide 8` تحت التطبيقات المعقدة المحفزة للـ `Soft Computing`.\n• الاختيار (D): غلط لأن `Ant's behaviors` و `Particles swarming` دي أمثلة على طرق مستوحاة من البيولوجيا في `Soft Computing` (`Slide 9`)."
      }
    },
    {
      num: 11,
      questionEn: "Which of the following is NOT listed among the three example categories of Hard Computing on Slide 7?",
      options: {
        A: "Solving numerical problems (e.g., roots of polynomials, integration)",
        B: "Searching and sorting techniques",
        C: "Solving Computational Geometry problems",
        D: "Pattern recognition and Machine Intelligence (MI)"
      },
      answer: "D",
      hintAr: {
        questionExplain: "السؤال بيسأل بصيغة النفي (`NOT listed`): أنهي واحد من الاختيارات الأربعة **مش** موجود ضمن الفئات الثلاثة لأمثلة `Hard Computing` في `Slide 7` (وبالتالي بينتمي لتطبيقات `Slide 8`)؟",
        conceptClue: "عدّ الأمثلة الثلاثة بتوع `Hard Computing` في ذهنك: المسائل العددية، والبحث والترتيب، والهندسة الحاسوبية — أي حاجة برا التلاتة دول وفيها تعرف على الأنماط أو ذكاء آلي أو تشخيص طبي تبقى هي الإجابة المطلوبة!",
        watchOut: "اقرأ كلمة `NOT` كويس جداً! تلات اختيارات صحيحة وموجودة فعلاً في `Slide 7` وواحد بس هو اللي موجود في `Slide 8`."
      },
      whyEn: "Slide 7 lists numerical problems, searching & sorting, and computational geometry under Hard Computing. Pattern recognition and Machine Intelligence (MI) is listed on Slide 8 as an area motivating Soft Computing.",
      explanationAr: {
        questionExplain: "السؤال بيختبر قدرتك على الفصل التام بين أمثلة `Hard Computing` (`Slide 7`) وبين تطبيقات العالم الحقيقي المحفّزة للـ `Soft Computing` (`Slide 8`).",
        summary: "التعرف على الأنماط وذكاء الآلة (`Pattern recognition and Machine Intelligence (MI)`) غير موجود ضمن أمثلة `Hard Computing` في `Slide 7`، بل هو مذكور في `Slide 8` ضمن التطبيقات المعقدة التي تحتاج لحلول `Soft Computing`.",
        details: [
          "الفئات الثلاثة لأمثلة `Hard Computing` المذكورة نصاً في `Slide 7` هي بالترتيب: (1) حل المسائل العددية (`Numerical problems` مثل جذور كثيرات الحدود والتكامل)، (2) تقنيات البحث والترتيب (`Searching and sorting techniques`)، (3) مسائل الهندسة الحاسوبية (`Computational Geometry`).",
          "أما التعرف على الأنماط وذكاء الآلة (`Pattern recognition and Machine Intelligence (MI)`) فهي النقطة الرابعة في قائمة التطبيقات الستة في `Slide 8`.",
          "المسائل في `Slide 8` بطبيعتها فيها ضوضاء وغموض وتنوع ضخم في الأنماط فصعب نصيغها بمعادلة رياضية صارمة أو نحصل فيها على الحل الأمثل الدقيق بكفاءة."
        ],
        whyOthersWrong: "• الاختيار (A): غلط لأنه أول مثال مذكور بالنص تحت `Hard Computing` في `Slide 7`.\n• الاختيار (B): غلط لأنه ثاني مثال مذكور بالنص تحت `Hard Computing` في `Slide 7`.\n• الاختيار (C): غلط لأنه ثالث مثال مذكور بالنص تحت `Hard Computing` في `Slide 7`."
      }
    },
    {
      num: 12,
      questionEn: "Which of the following is a valid example from Slide 8 of complex application areas where obtaining the exact optimal solution efficiently may not always be possible?",
      options: {
        A: "Medical diagnosis, handwritten character recognition, weather forecasting, and network optimization",
        B: "Computing the exact integral of a linear function",
        C: "Sorting an array of integers in ascending order",
        D: "Finding the roots of a quadratic polynomial"
      },
      answer: "A",
      hintAr: {
        questionExplain: "السؤال بيدوّر على المجموعة الصحيحة من المجالات التطبيقية المذكورة في `Slide 8` اللي فيها صعب نحصل دايماً على الحل الأمثل الدقيق بكفاءة بالطرق التقليدية.",
        conceptClue: "فرّق بين المسائل المدرسية/الرياضية المحددة بدقة (زي الترتيب والتكامل وحل المعادلات التربيعية) وبين المشاكل الواقعية المعقدة والمفتوحة (زي الطب والطقس وخط اليد والشبكات والرؤية الحاسوبية).",
        watchOut: "الاختيارات الثلاثة التانية كلها حالات فرعية مباشرة من أمثلة `Hard Computing` في `Slide 7`!"
      },
      whyEn: "Slide 8 lists 6 such application areas: Medical diagnosis, Person identification / Computer vision, Hand written character recognition, Pattern recognition and MI, Weather forecasting, and Network optimization.",
      explanationAr: {
        questionExplain: "السؤال بيختبر معرفتك بقائمة المجالات التطبيقية الستة الواردة في `Slide 8` التي يصعب فيها الحصول على الحل الأمثل الدقيق بكفاءة وتمثل الدافع العملي وراء `Soft Computing`.",
        summary: "التشخيص الطبي (`Medical diagnosis`)، والتعرف على خط اليد (`Handwritten character recognition`)، والتنبؤ بالطقس (`Weather forecasting`)، وتحسين الشبكات (`Network optimization`) كلها أمثلة مباشرة من `Slide 8`.",
        details: [
          "الشريحة `8` بتذكر `6` مجالات تطبيقية كاملة: `Medical diagnosis`، و `Person identification / Computer vision`، و `Hand written character recognition`، و `Pattern recognition and Machine Intelligence (MI)`، و `Weather forecasting`، و `Network optimization`.",
          "القاسم المشترك بين المجالات الستة إن البيانات فيها ضوضاء أو عدم يقين، أو فضاء البحث فيها ضخم جداً لدرجة إن الطرق الدقيقة بتبقى غير كافية أو بطيئة ومكلفة جداً.",
          "عشان كده بنلجأ لمنهجيات تدينا حلول تقريبية ومتكيفة وذكية."
        ],
        whyOthersWrong: "• الاختيار (B): غلط لأن التكامل (`Integration`) مثال صريح على المسائل العددية في `Hard Computing` (`Slide 7`).\n• الاختيار (C): غلط لأن ترتيب الأرقام (`Sorting`) مثال صريح على `Searching and sorting techniques` في `Hard Computing` (`Slide 7`).\n• الاختيار (D): غلط لأن جذور كثيرات الحدود (`Roots of polynomials`) مثال صريح على المسائل العددية في `Hard Computing` (`Slide 7`)."
      }
    },
    {
      num: 13,
      questionEn: "What is the primary motivation behind Soft Computing as explained on Slide 8?",
      options: {
        A: "Traditional exact methods are always faster but produce too many random results",
        B: "Computers can no longer perform searching, sorting, or numerical integration",
        C: "Soft Computing guarantees a 100% exact mathematical proof for every NP-hard problem",
        D: "Traditional exact methods may be insufficient or computationally expensive for complex real-world problems, motivating approximate, adaptive, or more intelligent solutions"
      },
      answer: "D",
      hintAr: {
        questionExplain: "السؤال بيسأل عن الدافع الأساسي (`Motivation`) وراء ظهور الحوسبة المرنة (`Soft Computing`) كما شرحته النقطتان في أسفل `Slide 8`.",
        conceptClue: "افتكر ليه بنلجأ لـ `Soft Computing` في مشاكل زي التنبؤ بالطقس وتحسين الشبكات: الطرق التقليدية الدقيقة بتعاني من مشكلتين (عدم الكفاية أو التكلفة الحسابية العالية)، فبنحتاج بديل يقدم `3` صفات في الحل: تقريبي، متكيف، وذكي.",
        watchOut: "استبعد أي عبارة بتزعم إن `Soft Computing` بتضمن حل رياضي دقيق `100%` — العكس تماماً، هي بتتقبل التقريب عشان تقدر تحل المشكلة أصلاً!"
      },
      whyEn: "Slide 8: Traditional exact methods may be insufficient or computationally expensive for some complex problems, motivating approaches that provide approximate, adaptive, or more intelligent solutions.",
      explanationAr: {
        questionExplain: "السؤال بيختبر فهمك للدافع الرئيسي (`Basic motivation`) وراء نشأة واستخدام `Soft Computing` كما ورد في `Slide 8` (وبند `6` في الـ `Agenda`).",
        summary: "الدافع الأساسي لـ `Soft Computing` هو أن الطرق التقليدية الدقيقة قد تكون غير كافية (`Insufficient`) أو مكلفة حسابياً جداً (`Computationally expensive`) في المشاكل المعقدة، مما يحفّز استخدام طرق تقدم حلولاً تقريبية (`Approximate`) أو متكيفة (`Adaptive`) أو أكثر ذكاءً (`More intelligent`).",
        details: [
          "في كثير من التطبيقات الواقعية (زي `Slide 8`)، لا يمكن دائماً الحصول على الحل الأمثل الدقيق بكفاءة (`Cannot always obtain the exact optimal solution efficiently`).",
          "السبب المزدوج المذكور في السلايد: إما إن الطريقة التقليدية `Insufficient` (مش قادرة تصيغ المشكلة أصلاً)، أو `Computationally expensive` (بتستهلك وقت وموارد ضخمة جداً).",
          "لذلك بتقدم `Soft Computing` بديلاً عملياً يعطي حلولاً مفيدة وتقريبية وقابلة للتكيف في وقت معقول."
        ],
        whyOthersWrong: "• الاختيار (A): غلط لأن الطرق التقليدية الدقيقة (`Hard Computing`) حتمية وليست عشوائية، ومشكلتها في المسائل المعقدة إنها بطيئة/مكلفة أو غير كافية مش إنها أسرع.\n• الاختيار (B): غلط لأن الحواسيب ما زالت ممتازة في البحث والترتيب والتكامل (`Hard Computing`) — الحوسبة المرنة بتكملها للمشاكل المعقدة مش بتلغيها.\n• الاختيار (C): غلط لأن `Soft Computing` لا تضمن حلاً دقيقاً `100%` بل تتسامح مع التقريب."
      }
    },
    {
      num: 14,
      questionEn: "According to the formal definition on Slide 9, Soft Computing tolerates ________ to achieve ________ solutions to complex problems.",
      options: {
        A: "imprecision, uncertainty, and approximation  /  tractable, robust, and useful",
        B: "exact equations, fixed rules, and rigidity  /  slow, brittle, and theoretical",
        C: "hardware failures, memory leaks, and syntax errors  /  compiled, binary, and static",
        D: "unambiguous control actions and formal proofs  /  exact, unique, and deterministic"
      },
      answer: "A",
      hintAr: {
        questionExplain: "سؤال على التعريف الرسمي نصاً للـ `Soft Computing` في `Slide 9`: الحوسبة المرنة بتتسامح مع أنهي ثلاث حاجات (`Tolerates ...`) علشان تحقق أنهي ثلاث صفات في الحلول (`To achieve ... solutions`)؟",
        conceptClue: "افتكر الثلاثيتين الشهيرتين في تعريف لطفي زاده والسلايد: الحوسبة المرنة بتتقبل «عدم الدقة وعدم اليقين والتقريب» في المدخلات والنماذج، وفي المقابل بتديك حلول «قابلة للمعالجة عملياً، متينة، ومفيدة».",
        watchOut: "الاختيار (D) بيحاول يخدعك بصفات `Hard Computing` (`Unambiguous`, `Exact`, `Deterministic`) — ما تقعش في الفخ!"
      },
      whyEn: "Slide 9 Definition verbatim: 'Soft Computing is a collection of computational methodologies that tolerate imprecision, uncertainty, and approximation to achieve tractable, robust, and useful solutions to complex problems.'",
      explanationAr: {
        questionExplain: "السؤال بيختبر حفظك الدقيق لصياغة التعريف الرسمي للحوسبة المرنة (`Definition of Soft Computing`) الوارد في `Slide 9` بثلاثيتي التسامح (`Tolerates`) والأهداف (`Achieve`).",
        summary: "الحوسبة المرنة (`Soft Computing`) هي مجموعة منهجيات حوسبية تتسامح مع عدم الدقة (`Imprecision`)، وعدم اليقين (`Uncertainty`)، والتقريب (`Approximation`)، لتحقيق حلول قابلة للمعالجة (`Tractable`)، ومتينة (`Robust`)، ومفيدة (`Useful`) للمشاكل المعقدة.",
        details: [
          "الثلاثية الأولى (ما تتسامح معه الحوسبة المرنة): `Imprecision` (عدم الدقة المطلقة)، و `Uncertainty` (عدم اليقين والشك في البيانات)، و `Approximation` (قبول حل تقريبي جيد بدل البحث المستحيل عن المثالي).",
          "الثلاثية الثانية (ما تحققه في المقابل): `Tractable` (قابل للحل في زمن وتكلفة معقولين)، و `Robust` (متين ومستقر لا ينهار مع الضوضاء أو التغير البسيط)، و `Useful` (مفيد وعملي في التطبيقات الحقيقية).",
          "التعريف الرسمي ده هو حجر الزاوية في الكورس كله وبيفسر ليه سُميت «حوسبة مرنة» (`Soft`) مقابل صرامة `Hard Computing`."
        ],
        whyOthersWrong: "• الاختيار (B): غلط تماماً لأنه يعكس المعنى؛ الحوسبة المرنة تهدف لحلول متينة (`Robust`) وعملية مش بطيئة وهشة (`Brittle`).\n• الاختيار (C): غلط لأن أخطاء الصياغة وتسريب الذاكرة دي مشاكل برمجية مش مفهوم الحوسبة المرنة.\n• الاختيار (D): غلط لأن `Unambiguous`, `Exact`, `Deterministic` دي خصائص `Hard Computing` (`Slide 7`) وليست تعريف `Soft Computing`."
      }
    },
    {
      num: 15,
      questionEn: "Which statement is TRUE about the four characteristics of Soft Computing listed on Slide 9?",
      options: {
        A: "It strictly requires a complete mathematical model of problem solving",
        B: "It always guarantees the exact optimal solution on every run",
        C: "It does not require mathematical modeling, may not yield the precise solution, is adaptive to dynamic environments, and uses biologically inspired methodologies",
        D: "Its algorithms are static and cannot adjust when the environment changes"
      },
      answer: "C",
      hintAr: {
        questionExplain: "السؤال بيسأل عن الجملة الصحيحة اللي بتلخص الخصائص الأربعة للحوسبة المرنة (`Characteristics of Soft Computing`) كما وردت في النصف التاني من `Slide 9`.",
        conceptClue: "راجع الأربع نقط بتوع `Slide 9`: هل بتشترط نموذج رياضي؟ لأ! هل بتضمن الحل الدقيق؟ مش شرط! هل بتتكيف مع البيئة الديناميكية؟ أيوة (`Adaptive`)! ومنين بتستوحي طرقها؟ من البيولوجيا والطبيعة!",
        watchOut: "أي اختيار فيه كلمات مطلقة زي `Strictly requires mathematical model` أو `Always guarantees exact` أو `Static / cannot adjust` بيتعارض مباشرة مع طبيعة `Soft Computing`."
      },
      whyEn: "Slide 9 lists the 4 characteristics: (1) does not require mathematical modeling, (2) may not yield the precise solution, (3) algorithms are adaptive to dynamic environments, (4) uses biologically inspired methodologies (genetics, evolution, Ant's behaviors, particles swarming, human nervous systems).",
      explanationAr: {
        questionExplain: "السؤال بيختبر إلمامك الشامل بالخصائص الأربعة للحوسبة المرنة (`Characteristics of Soft Computing`) في `Slide 9` وتمييزها عن خصائص `Hard Computing`.",
        summary: "الحوسبة المرنة لا تتطلب نمذجة رياضية، وقد لا تعطي الحل الدقيق تماماً، وخوارزمياتها متكيفة مع تغير البيئة الديناميكية (`Adaptive`)، وتعتمد على منهجيات مستوحاة من البيولوجيا والطبيعة (`Biologically inspired`).",
        details: [
          "الخاصية (1): لا تتطلب أي نمذجة رياضية لحل المشكلة (`Does not require any mathematical modeling of problem solving`).",
          "الخاصية (2): قد لا تعطي الحل الدقيق (`May not yield the precise solution`)، لأنها بتقبل بحل تقريبي جيد ومفيد.",
          "الخاصية (3): الخوارزميات متكيفة (`Adaptive`)، يعني تقدر تعدّل نفسها مع تغير البيئة الديناميكية (`Adjust to the change of dynamic environment`).",
          "الخاصية (4): تستفيد من منهجيات مستوحاة من الطبيعة مثل الوراثة (`Genetics`) والتطور (`Evolution`) وسلوك النمل (`Ant's behaviors`) وتجمع الجسيمات (`Particles swarming`) والجهاز العصبي البشري (`Human nervous systems`)."
        ],
        whyOthersWrong: "• الاختيار (A): غلط لأنه يناقض الخاصية الأولى نصاً — اشتراط النموذج الرياضي الرسمي ده من شروط `Hard Computing`.\n• الاختيار (B): غلط لأنه يناقض الخاصية الثانية — ضمان الحل الدقيق يخص `Hard Computing` مش `Soft Computing`.\n• الاختيار (D): غلط لأنه يناقض الخاصية الثالثة — خوارزميات `Soft Computing` متكيفة (`Adaptive`) مع التغيرات الديناميكية وليست جامدة (`Static`)."
      }
    },
    {
      num: 16,
      questionEn: "Which of the following correctly lists biologically inspired methodologies cited in Slide 9 as part of Soft Computing's characteristics?",
      options: {
        A: "Binary search trees, hash tables, and merge sort",
        B: "Genetics, evolution, Ant's behaviors, particles swarming, and human nervous systems",
        C: "Gaussian elimination, Simpson's integration rule, and Newton-Raphson method",
        D: "Relational databases, SQL queries, and compiler optimization"
      },
      answer: "B",
      hintAr: {
        questionExplain: "السؤال بيسأل عن الأمثلة البيولوجية المستوحاة من الطبيعة (`Biologically inspired methodologies`) اللي ذكرتها الخاصية الرابعة في `Slide 9`.",
        conceptClue: "بص على الكلمات اللي بتيجي من عالم الأحياء والكائنات الحية: الجينات والتطور (مصدر الخوارزميات الجينية)، سلوك النمل وتجمع الجسيمات (مصدر ذكاء الأسراب)، والجهاز العصبي البشري (مصدر الشبكات العصبية).",
        watchOut: "الاختيارات الثلاثة التانية كلها أدوات حاسوبية ورياضية كلاسيكية مالهاش أي علاقة بالطبيعة أو البيولوجيا!"
      },
      whyEn: "Slide 9 bullet 4 verbatim: 'Use some biological inspired methodologies such as genetics, evolution, Ant's behaviors, particles swarming, human nervous systems etc.'",
      explanationAr: {
        questionExplain: "السؤال بيختبر حفظك الدقيق للأمثلة البيولوجية المستوحاة من الطبيعة (`Biologically inspired methodologies`) المذكورة نصاً في الخاصية الرابعة للحوسبة المرنة في `Slide 9`.",
        summary: "الخاصية الرابعة في `Slide 9` تذكر أن الحوسبة المرنة تستخدم منهجيات مستوحاة من البيولوجيا مثل: الوراثة (`Genetics`)، والتطور (`Evolution`)، وسلوك النمل (`Ant's behaviors`)، وتجمع الجسيمات (`Particles swarming`)، والجهاز العصبي البشري (`Human nervous systems`).",
        details: [
          "كل مصدر بيولوجي في القائمة دي بينعكس مباشرةً على منهج عملي من مناهج `Soft Computing` الأربعة في `Slide 10` وده بيسهّل حفظهم وفهمهم معاً!",
          "`Genetics` (الوراثة) و `Evolution` (التطور) هما الإلهام المباشر للحوسبة التطورية والخوارزميات الجينية (`Evolutionary Computation / Genetic Algorithms`).",
          "`Ant's behaviors` (سلوك النمل) و `Particles swarming` (تجمع الجسيمات) هما الإلهام المباشر لذكاء الأسراب (`Swarm Intelligence` مثل `ACO` و `PSO`).",
          "`Human nervous systems` (الجهاز العصبي البشري) هو الإلهام المباشر للشبكات العصبية الاصطناعية (`Artificial Neural Networks`)."
        ],
        whyOthersWrong: "• الاختيار (A): غلط لأن `Binary search trees`, `Hash tables`, `Merge sort` دي خوارزميات بحث وترتيب تقليدية (`Hard Computing`).\n• الاختيار (C): غلط لأن `Gaussian elimination`, `Simpson's rule`, `Newton-Raphson` دي طرق تحليل عددي تقليدية (`Hard Computing`).\n• الاختيار (D): غلط لأن قواعد البيانات والـ `SQL` والمترجمات ليست منهجيات مستوحاة من البيولوجيا."
      }
    },
    {
      num: 17,
      questionEn: "What are the FOUR major approaches related to Soft Computing on Slide 10, and which TWO are highlighted as the main optimization focus of this AI Lab course?",
      options: {
        A: "Numerical Integration, Sorting, Graph Theory, and Databases (focus: Sorting & Databases)",
        B: "Compiler Design, Operating Systems, Fuzzy Logic, and Computer Vision (focus: Operating Systems & Vision)",
        C: "Fuzzy Logic, Artificial Neural Networks, Evolutionary Computation (Optimization), and Swarm Intelligence (course focus: Evolutionary Computation & Swarm Intelligence)",
        D: "Hard Computing, Linear Algebra, Statistics, and Artificial Neural Networks (focus: Hard Computing & Statistics)"
      },
      answer: "C",
      hintAr: {
        questionExplain: "السؤال بيسأل عن شقين من `Slide 10` وبند `10` في الـ `Agenda`: إيه هما الأربعة مناهج الرئيسية المرتبطة بـ `Soft Computing`، وأنهي اتنين منهم ملوّنين بالأحمر في السلايد كمحور التركيز الأساسي للكورس؟",
        conceptClue: "افتكر الأركان الأربعة للحوسبة المرنة: منطق ضبابي، شبكات عصبية، حوسبة تطورية (ومنها `Genetic Algorithms`)، وذكاء أسراب. وبعدين اربط بـ `Agenda 10`: الكورس ده بيركز تحديداً على الاتنين بتوع البحث والتحسين المستوحى من التطور والأسراب!",
        watchOut: "استبعد فوراً أي اختيار بيدخل فيه مواد تانية زي `Operating Systems`, `Databases`, `Compiler Design` أو بيحط `Hard Computing` كمنهج جوه `Soft Computing`!"
      },
      whyEn: "Slide 10 lists: Fuzzy Logic, Artificial Neural Networks, Evolutionary Computation (Optimization) [in red], and Swarm Intelligence [in red] — matching Agenda item 10 on the relevance of Genetic Algorithms and Swarm Intelligence to this course.",
      explanationAr: {
        questionExplain: "السؤال بيختبر معرفتك الدقيقة بالمناهج الأربعة الرئيسية المرتبطة بـ `Soft Computing` (`Slide 10`) وربطها بمحور التركيز الأساسي للكورس (`Agenda 10`).",
        summary: "المناهج الأربعة في `Slide 10` هي: `Fuzzy Logic`، و `Artificial Neural Networks`، و `Evolutionary Computation (Optimization)`، و `Swarm Intelligence` — والاتنين الأخيرين مبرَزين بالأحمر في السلايد كمحور أساسي لكورس `AI Lab` (الخوارزميات الجينية وذكاء الأسراب).",
        details: [
          "الأركان الأربعة الكبرى في `Slide 10`: (1) المنطق الضبابي (`Fuzzy Logic`) للتعامل مع الغموض، (2) الشبكات العصبية (`Artificial Neural Networks`) للتعلم من البيانات، (3) الحوسبة التطورية (`Evolutionary Computation (Optimization)` وتشمل الخوارزميات الجينية `GA`)، (4) ذكاء الأسراب (`Swarm Intelligence` مثل `PSO` و `ACO`).",
          "في `Slide 10`، البندان الثالث والرابع مكتوبين باللون الأحمر لتأكيد إنهم جوهر هذا الكورس العملي — وده متطابق مع البند `10` في الـ `Agenda` (`Explain why Genetic Algorithms and Swarm Intelligence are relevant to this course`).",
          "السبب في أهميتهم إنهم خوارزميات تحسين ذكية (`Optimization metaheuristics`) قادرة على حل مشاكل بحث ضخمة ومعقدة بدون معادلات رياضية مغلقة."
        ],
        whyOthersWrong: "• الاختيار (A): غلط لأن التكامل والترتيب وقواعد البيانات ليست من مناهج `Soft Computing`.\n• الاختيار (B): غلط لأن تصميم المترجمات ونظم التشغيل ليست مناهج `Soft Computing`.\n• الاختيار (D): غلط لأن `Hard Computing` هو المقابل النقيض لـ `Soft Computing` وليس أحد مناهجه الأربعة."
      }
    },
    {
      num: 18,
      questionEn: "At a basic intuitive level (Agenda 11), what is the difference between Exploration and Exploitation in optimization algorithms like Genetic Algorithms and Swarm Intelligence?",
      options: {
        A: "Exploration means stopping the algorithm early, while Exploitation means initializing random numbers",
        B: "Exploration is used only in Hard Computing, while Exploitation is used only in sorting algorithms",
        C: "Exploration guarantees an exact analytical solution, while Exploitation removes all constraints",
        D: "Exploration searches broadly across new and diverse regions of the search space, while Exploitation refines and intensifies the search around promising solutions already found"
      },
      answer: "D",
      hintAr: {
        questionExplain: "السؤال بيختبر البند `11` في الـ `Agenda` بتاعة المحاضرة الأولى: على المستوى البديهي البسيط (`Basic intuitive level`)، إيه الفرق بين مفهومي الاستكشاف (`Exploration`) والاستغلال (`Exploitation`) في خوارزميات التحسين؟",
        conceptClue: "ترجم الكلمتين حرفياً وهتلاقي المعنى واضح لوحده: كلمة `Explore` (يستكشف) معناها يفتح مناطق جديدة ومتنوعة في فضاء البحث عشان ما يفوّتش حلول أحسن؛ وكلمة `Exploit` (يستغل) معناها يستثمر ويحسّن حوالين أحسن الحلول اللي لقاها لحد دلوقتي.",
        watchOut: "ما تعكسش المعنيين وما تصدقش أي اختيار بيقول إنهم بيضمنوا حل تحليلي دقيق أو إنهم خاصين بالترتيب و `Hard Computing`!"
      },
      whyEn: "Exploration diversifies the search across broad/unvisited regions to avoid local optima, while Exploitation intensifies the search around good solutions found so far to converge toward an optimum.",
      explanationAr: {
        questionExplain: "السؤال بيختبر فهمك البديهي للفرق بين `Exploration` (الاستكشاف) و `Exploitation` (الاستغلال) كما ورد في الهدف التعليمي رقم `11` من أجندة المحاضرة الأولى.",
        summary: "الاستكشاف (`Exploration`) يعني البحث على نطاق واسع في مناطق جديدة ومتنوعة من فضاء البحث للحفاظ على التنوع وتجنب الحلول المحلية الضعيفة، بينما الاستغلال (`Exploitation`) يعني تكثيف وتحسين البحث حول الحلول الجيدة التي تم اكتشافها بالفعل للوصول إلى أفضل قيمة ممكنة.",
        details: [
          "لو الخوارزمية ركزت على `Exploration` بس (استكشاف عشوائي طول الوقت)، هتلف كتير من غير ما تستقر وتدقق حوالين الحل الأمثل (تقارب بطيء).",
          "ولو ركزت على `Exploitation` بس (تضييق البحث بدري حوالين أول حل معقول)، ممكن تتحبس في حل أمثل محلي (`Local optimum`) وتفوّت الحل الأفضل عالمياً (`Global optimum`).",
          "قوة خوارزميات الحوسبة المرنة زي `Genetic Algorithms` و `Swarm Intelligence` جاية من قدرتها على عمل توازن بين `Exploration` و `Exploitation` أثناء التطور عبر الأجيال."
        ],
        whyOthersWrong: "• الاختيار (A): غلط تماماً لأن الاستكشاف مش معناه إيقاف الخوارزمية بدري والاستغلال مش معناه التوليد العشوائي الأولي.\n• الاختيار (B): غلط لأن مفهومي `Exploration` و `Exploitation` محوريان في خوارزميات البحث والتحسين التطورية والأسراب (`Soft Computing`) وليسا خاصين بالترتيب و `Hard Computing`.\n• الاختيار (C): غلط لأن الاستكشاف لا يضمن حلاً تحليلياً دقيقاً، والاستغلال لا يلغي قيود المشكلة."
      }
    }
  ]
});
