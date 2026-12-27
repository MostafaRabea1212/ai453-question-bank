window.registerLecture('embedded', {
  id: 2,
  number: 2,
  pdfId: 'embedded-lec-2',
  badgeAr: 'المحاضرة 2',
  headerLabelEn: 'Lecture 2',
  titleEn: 'Hill Climbing Algorithm',
  titleAr: 'خوارزمية تسلق التل (Hill Climbing)',
  subtitleAr: 'البحث المحلي، تشبيه الجبل الضبابي، القمة المحلية، خوارزمية Steepest-Ascent، المثال العددي -x²+10، وتطبيق 2-change Swap على TSP',
  mcqs: [
    {
      num: 1,
      type: "mcq",
      questionEn: "In the Classification Hierarchy of Metaheuristic Optimization Algorithms shown in Lecture 2 (Slide 2), where is Hill Climbing placed?",
      options: {
        A: "Nature-Inspired Metaheuristics → Swarm Intelligence (SI)",
        B: "Non-Nature-Inspired Metaheuristics → Local Search Based",
        C: "Nature-Inspired Metaheuristics → Evolutionary Algorithms (EA)",
        D: "Non-Nature-Inspired Metaheuristics → Population-Based (Non-Biological)"
      },
      answer: "B",
      hintAr: {
        questionExplain: "في شجرة تصنيف خوارزميات الـ `Metaheuristics` المعروضة في `Slide 2` من المحاضرة التانية، المربع البرتقالي بيحدد موقع خوارزمية `Hill Climbing` تحت أنهي فرع رئيسي وأنهي فرع ثانوي بالظبط؟",
        conceptClue: "اسأل نفسك سؤالين: (1) هل `Hill Climbing` بتحاكي ظاهرة طبيعية زي الجينات أو النمل أو الفيزياء، ولا هي خوارزمية غير مستوحاة من الطبيعة؟ (2) وهل هي بتشتغل على مجتمع من الحلول (`population`) ولا على حل واحد حالي بالبحث المحلي (`local search`)؟",
        watchOut: "اوعى تنخدع بكلمة `Hill` (تل) وتظن إنها `Nature-Inspired`! وكمان فرّق بين فرعي `Non-Nature-Inspired`: الـ `Local Search Based` مقابل `Population-Based`!"
      },
      whyEn: "Slide 2 highlights Hill Climbing under Metaheuristics Optimization → Non-Nature-Inspired Metaheuristics → Local Search Based (alongside Tabu Search, Variable Neighborhood Search, and Guided Local Search).",
      explanationAr: {
        questionExplain: "السؤال بيختبر موقع خوارزمية تسلق التل (`Hill Climbing`) داخل التصنيف الهرمي للـ `Metaheuristics` المبرز في `Slide 2`.",
        summary: "الاختيار الصحيح هو (`B`): تندرج خوارزمية `Hill Climbing` تحت الخوارزميات غير المستوحاة من الطبيعة (`Non-Nature-Inspired Metaheuristics`) ثم فرع البحث المحلي (`Local Search Based`).",
        details: [
          "الفرع `Local Search Based` تحت `Non-Nature-Inspired` يضم أربع خوارزميات: `Hill Climbing`، و `Tabu Search`، و `Variable Neighborhood Search`، و `Guided Local Search`.",
          "أما الفرع الثاني تحت `Non-Nature-Inspired` فهو `Population-Based (Non-Biological)` ويضم `Scatter Search` و `Path Relinking`.",
          "ورغم استخدام تشبيه «تسلق الجبل في الضباب» لشرح الفكرة، فإن آلية الخوارزمية نفسها هي بحث محلي رياضي بحت وليست محاكاة لظاهرة بيولوجية أو فيزيائية."
        ],
        whyOthersWrong: "• الاختيار (A): `Swarm Intelligence` تضم `PSO, ACO, ABC, GWO` وليست `Hill Climbing`.\n• الاختيار (C): `Evolutionary Algorithms` تضم `GA, DE, Evolution Strategies` وليست `Hill Climbing`.\n• الاختيار (D): `Population-Based (Non-Biological)` تضم `Scatter Search` و `Path Relinking`، بينما `Hill Climbing` تعمل على حالة واحدة (`single current state`) بالبحث المحلي."
      }
    },
    {
      num: 2,
      type: "mcq",
      questionEn: "How does a Local Search algorithm differ fundamentally from systematic search algorithms (Slide 3)?",
      options: {
        A: "Local search explores every single path in the entire search space simultaneously",
        B: "Local search does not use an objective function to evaluate states",
        C: "Local search starts with a single candidate solution (operating on a single current state) and iteratively makes small, incremental shifts to an adjacent neighboring solution until a stopping condition is met",
        D: "Local search is only used when the search space is tiny and easy to enumerate exhaustively"
      },
      answer: "C",
      hintAr: {
        questionExplain: "السؤال بيسأل عن الفرق الجوهري بين خوارزميات البحث المحلي `Local Search` وبين الخوارزميات المنهجية الشاملة `systematic algorithms` كما ورد في `Slide 3`.",
        conceptClue: "افتكر إن البحث المنهجي بيفحص كل المسارات الممكنة، أما البحث المحلي فيشتغل على «حالة حالية واحدة» (`single current state`) بس، وبيعمل تغييرات صغيرة وتدريجية (`small, incremental shifts`) للانتقال لحل مجاور أفضل!",
        watchOut: "استبعد أي اختيار بيقول إن البحث المحلي بيستكشف كل المسارات بالتوازي أو بيُستخدم لما يكون فضاء البحث صغيراً جداً!"
      },
      whyEn: "Slide 3 explains that unlike systematic algorithms exploring all paths, local search operates on a single current state, iteratively making small incremental shifts to neighboring solutions evaluated by an objective function.",
      explanationAr: {
        questionExplain: "السؤال بيختبر تعريف وخصائص البحث المحلي (`Local Search`) المذكورة بالتفصيل في `Slide 3`.",
        summary: "الاختيار الصحيح هو (`C`): خوارزمية البحث المحلي تبدأ بحل مرشح واحد (تعمل على حالة حالية واحدة `single current state`) وتُجري تحركات صغيرة وتدريجية (`small, incremental shifts`) إلى حل مجاور حتى يتحقق شرط التوقف.",
        details: [
          "البحث المنهجي (`Systematic algorithms`) يستكشف كل المسارات الممكنة، وهو غير عملي حين يكون فضاء البحث ضخماً جداً.",
          "البحث المحلي (`Local search`) يركّز فقط على الحالة الحالية (`single current state`) ولا يحتفظ بمسارات متعددة.",
          "يعتمد في قرار الانتقال على دالة هدف (`objective function`) تقيس جودة كل حالة؛ فإذا أدت الخطوة لتحسين (`improvement`) يقبلها ويواصل البحث."
        ],
        whyOthersWrong: "• الاختيار (A): استكشاف جميع المسارات يصف الخوارزميات المنهجية الشاملة (`systematic algorithms`) وليس البحث المحلي.\n• الاختيار (B): البحث المحلي يعتمد أساساً على دالة الهدف (`objective function`) لتقييم جودة الحالات المجاورة.\n• الاختيار (D): العكس تماماً؛ يُستخدم البحث المحلي تحديداً عندما يكون فضاء البحث «أكبر من أن يُستكشف بشكل شامل» (`too large to explore exhaustively`)."
      }
    },
    {
      num: 3,
      type: "mcq",
      questionEn: "When are Local Search techniques most appropriate, and what is their practical aim?",
      options: {
        A: "When the search space is too large to explore exhaustively, aiming to find a good-enough solution through small improving changes rather than checking every possibility for the perfect one",
        B: "Only when finding any arbitrary infeasible state is required without evaluating quality",
        C: "When mathematical derivatives guarantee finding the exact solution in one analytical step",
        D: "When memory is unlimited so every visited and unvisited path in the tree must be stored"
      },
      answer: "A",
      hintAr: {
        questionExplain: "السؤال بيسأل: إمتى بنلجأ لتقنيات البحث المحلي `Local Search` وإيه هدفها العملي كما جاء في `Slide 3`؟",
        conceptClue: "اربط الموضوع بالمحاضرة الأولى: لما فضاء البحث يكون ضخم جداً لدرجة استحالة فحص كل الاحتمالات، بندوّر على حل «جيد بما يكفي» (`good enough`) عن طريق تجريب تعديلات صغيرة وملاحظة هل بتحسّن النتيجة ولا لأ.",
        watchOut: "استبعد أي اختيار بيقول «حساب المشتقات في خطوة تحليلية واحدة» أو «تخزين كل مسارات الشجرة بذاكرة لا نهائية»!"
      },
      whyEn: "Slide 3 states local search is used when the search space is too large to explore exhaustively; instead of checking every possibility for the perfect solution, we seek a good-enough solution via small improving changes.",
      explanationAr: {
        questionExplain: "السؤال بيختبر فهمك لسبب استخدام تقنيات البحث المحلي ومتى تكون كفؤة ومناسبة (`Slide 3`).",
        summary: "الاختيار الصحيح هو (`A`): تُستخدم تقنيات البحث المحلي عندما يكون فضاء البحث أضخم من أن يُستكشف بالكامل، وتهدف لإيجاد حل جيد بما يكفي (`good enough`) بإجراء تغييرات صغيرة وقبول ما يحسّن النتيجة منها.",
        details: [
          "بدلاً من البحث الشامل عن الحل المثالي عبر كل الاحتمالات الممكنة، يختبر البحث المحلي تعديلات محلية صغيرة ويتحقق مما إذا كانت تحسّن قيمة دالة الهدف.",
          "لأنه يعمل على حالة حالية واحدة فقط، فهو خفيف جداً على الذاكرة وفعّال في مسائل التحسين حيث يهمنا جودة الحل النهائي (`optimal/good solution`) وليس تتبع كل المسارات.",
          "ده يجعله مناسباً جداً أيضاً للأنظمة المدمجة ذات الموارد المحدودة."
        ],
        whyOthersWrong: "• الاختيار (B): البحث المحلي يقيّم جودة الحلول بدالة هدف لقبول التحسينات فقط، ولا يقبل حلولاً عشوائية غير صالحة.\n• الاختيار (C): الحل التحليلي بالمشتقات في خطوة واحدة يخص الطرق الدقيقة (`Exact / Calculus`) وليس البحث المحلي.\n• الاختيار (D): البحث المحلي لا يخزن كل المسارات في شجرة؛ بل يعمل على حالة حالية واحدة فقط."
      }
    },
    {
      num: 4,
      type: "mcq",
      questionEn: "In the 'foggy landscape of hills and valleys' analogy for Hill Climbing (Slide 4), what does the thick fog represent?",
      options: {
        A: "The algorithm's ability to jump randomly to any distant mountain on the map",
        B: "The requirement to evaluate every single point in the entire search space before taking step 1",
        C: "A software bug that prevents computing the objective function of the current state",
        D: "The algorithm's limited visibility — it cannot see far ahead across the whole landscape, only immediate neighboring states around its current position"
      },
      answer: "D",
      hintAr: {
        questionExplain: "في تشبيه «المشهد الضبابي من التلال والوديان» (`foggy landscape of hills and valleys`) في `Slide 4` لشرح خوارزمية `Hill Climbing`، «الضباب الكثيف» بيرمز لإيه بالظبط في سلوك الخوارزمية؟",
        conceptClue: "تخيّل نفسك واقف في ضباب تقيل وعايز توصل لأعلى قمة: إنت مش شايف بعيد خالص، شايف بس خطوة واحدة حواليك! فبتعمل إيه؟ بتاخد خطوة واحدة لفوق ناحية الجار الأفضل اللي شايفه قدامك.",
        watchOut: "الضباب مش معناه عطل برمجي ولا قفز عشوائي لجبال بعيدة؛ هو تشبيه لمحدودية نطاق رؤية الخوارزمية!"
      },
      whyEn: "Slide 4 explains that in the foggy landscape, you cannot see very far ahead — only a little around you (immediate neighbors) — so you take one upward step at a time until no better neighbor exists.",
      explanationAr: {
        questionExplain: "السؤال بيختبر فهمك لتشبيه المتسلق في الجبل الضبابي الموضح بالرسم في `Slides 4–5`.",
        summary: "الاختيار الصحيح هو (`D`): الضباب يرمز لمحدودية رؤية الخوارزمية؛ فهي لا تستطيع رؤية المشهد الكامل عن بُعد، بل ترى فقط الحالات المجاورة المباشرة (`immediate neighbors`) حول موقعها الحالي.",
        details: [
          "بسبب هذه الرؤية المحلية المحدودة، تأخذ خوارزمية `Hill Climbing` خطوة واحدة في كل مرة نحو الجار الذي يبدو أعلى (أفضل).",
          "تكرر الانتقال إلى الجار الأفضل باستمرار حتى لا تجد أي تحسن حولها، فتتوقف.",
          "نفس هذا «الضباب» هو بالضبط السبب الجذري في القيد الأكبر للخوارزمية (الوقوع في قمة محلية `local maximum` في `Slide 5`)."
        ],
        whyOthersWrong: "• الاختيار (A): `Hill Climbing` لا تقفز عشوائياً لجبال بعيدة، بل تتحرك خطوة بخطوة إلى الجيران المباشرين فقط.\n• الاختيار (B): لو كانت تقيّم كل نقاط فضاء البحث قبل أول خطوة، لما كان هناك «ضباب» أصلاً (ولكان بحثاً شاملاً).\n• الاختيار (C): الخوارزمية تحسب قيمة دالة الهدف للحالة الحالية ولجيرانها بدقة؛ الضباب يرمز لقصر النظر المكاني في فضاء البحث وليس لعطل."
      }
    },
    {
      num: 5,
      type: "mcq",
      questionEn: "What is the major limitation of Hill Climbing illustrated in Slide 5, and why does it occur?",
      options: {
        A: "It runs infinitely forever without ever stopping on any problem",
        B: "It can get stuck in a local maximum — stopping at a small bump higher than all nearby points because it cannot see beyond immediate neighbors to reach a higher global peak farther away",
        C: "It always moves downhill toward the worst possible solution",
        D: "It requires a massive population of thousands of candidate solutions in memory"
      },
      answer: "B",
      hintAr: {
        questionExplain: "إيه هو القيد أو العيب الأكبر لخوارزمية `Hill Climbing` الموضح في `Slide 5`، وليه بيحصل بالظبط؟",
        conceptClue: "تخيّل المتسلق في الضباب طلع فوق نتوء صغير (`small bump`) أعلى من كل النقط اللي حواليه مباشرة، فافتكر إنه وصل للقمة ووقف — رغم إن في قمة أعلى بكتير ورا الضباب! الحالة دي اسمها إيه؟",
        watchOut: "استبعد الاختيار اللي بيقول إنها بتتحرك دايماً لتحت أو بتحتاج آلاف الحلول في الذاكرة!"
      },
      whyEn: "Slide 5 highlights that Hill Climbing can get stuck in a local maximum: a small bump higher than all nearby points where it stops, unaware of a much higher peak farther away.",
      explanationAr: {
        questionExplain: "السؤال بيختبر فهمك لأهم نقطة ضعف في خوارزمية `Hill Climbing` كما شُرحت في `Slide 5`.",
        summary: "الاختيار الصحيح هو (`B`): العيب الأكبر لخوارزمية `Hill Climbing` أنها قد تعلق في قمة محلية (`local maximum`)؛ فتتوقف عند نتوء صغير أعلى من كل النقاط المجاورة له، لأنها لا ترى ما وراء الجيران ولا تقبل النزول مؤقتاً للوصول لقمة عالمية أعلى.",
        details: [
          "بمجرد أن تكون كل النقاط المجاورة أسوأ من النقطة الحالية، تظن الخوارزمية أنها وصلت لأعلى قمة وتتوقف.",
          "في `Slide 5` يظهر في الرسم علامتا `X` فوق قمتين صغيرتين مقابل القمة الحقيقية التي عليها العلم الأصفر في الأعلى!",
          "بسبب غياب آلية الاستكشاف العالمي (`Exploration`) أو قبول خطوات أسوأ مؤقتاً (كما في `Simulated Annealing`)، لا تستطيع `Hill Climbing` الخروج من القمة المحلية."
        ],
        whyOthersWrong: "• الاختيار (A): بل بالعكس، `Hill Climbing` تتوقف بسرعة بمجرد ألا تجد جاراً أفضل (ويمكن أيضاً تحديد عدد أقصى للتكرارات).\n• الاختيار (C): في مسائل التعظيم، تتحرك `Hill Climbing` دائماً للأعلى (`upward`) نحو التحسن وليس نحو الأسوأ.\n• الاختيار (D): `Hill Climbing` تعمل على حالة حالية واحدة فقط ولا تحتاج مجتمعاً ضخماً من الحلول."
      }
    },
    {
      num: 6,
      type: "mcq",
      questionEn: "In the general 4-step flow of the Hill Climbing algorithm (Slide 6), what are the termination conditions that stop the loop?",
      options: {
        A: "Only when the algorithm visits every single state in the entire search space",
        B: "Only when the objective value reaches exactly zero",
        C: "When the neighbor solution is not better than the best solution, OR when another termination condition is met (such as a maximum number of iterations)",
        D: "Immediately after generating the initial solution before checking any neighbor"
      },
      answer: "C",
      hintAr: {
        questionExplain: "في الخطوة الرابعة من التدفق العام لخوارزمية `Hill Climbing` في `Slide 6`، إمتى بالظبط حلقة التكرار بتقف؟",
        conceptClue: "افتكر إن في شرط توقف «طبيعي» (لما الجار ما يكونش أفضل من الحل الحالي الأفضل)، وكمان السلايد ذكرت شرط توقف «إضافي/بديل» عملي عشان الخوارزمية ما تطولش أكتر من اللازم!",
        watchOut: "استبعد الاختيارات اللي فيها كلمة `Only` المقيدة — لأن في شرطين للتوقف مذكورين في `Slide 6`!"
      },
      whyEn: "Slide 6 states to repeat selecting/comparing neighbors 'until the neighbour solution is not better than the best solution or some other termination condition is met such as a number of iterations.'",
      explanationAr: {
        questionExplain: "السؤال بيختبر تفاصيل خطوات التدفق العام الأربع لخوارزمية `Hill Climbing` في `Slide 6`.",
        summary: "الاختيار الصحيح هو (`C`): تتكرر خطوتا اختيار الجار والمقارنة حتى لا يكون الحل المجاور أفضل من الحل الأفضل الحالي، أو حتى يتحقق شرط توقف آخر مثل الوصول لعدد محدد من التكرارات (`number of iterations`).",
        details: [
          "الخطوة `1`: توليد حل مبدئي واعتباره الآن أفضل حل (`best solution`).",
          "الخطوة `2`: اختيار حل مجاور (`neighbour solution`) من أفضل حل.",
          "الخطوة `3`: إذا كان الحل المجاور أفضل من الحل الأفضل، اجعل الحل الأفضل يساوي الحل المجاور.",
          "الخطوة `4`: كرر الخطوتين السابقتين حتى لا يكون المجاور أفضل من الحل الأفضل أو يتحقق شرط توقف آخر (مثل عدد التكرارات `number of iterations`)."
        ],
        whyOthersWrong: "• الاختيار (A): `Hill Climbing` لا تزور كل حالات فضاء البحث أصلاً.\n• الاختيار (B): الوصول لقيمة صفر ليس شرط التوقف العام للخوارزمية (مثلاً في `-x² + 10` القمة عند `10` وليس `0`).\n• الاختيار (D): التوقف قبل فحص أي جار يعني أن الخوارزمية لم تبحث أصلاً."
      }
    },
    {
      num: 7,
      type: "mcq",
      questionEn: "In the Steepest-Ascent Hill Climbing pseudocode for maximization (Slide 7), why is 'BestNeighborValue' initialized to '-INFINITY' at the start of every loop iteration?",
      options: {
        A: "So that the first evaluated neighbor's finite value (even if negative) is guaranteed to satisfy 'Value > BestNeighborValue' and become the initial best neighbor",
        B: "Because objective functions in Hill Climbing can never produce positive numbers",
        C: "To force the algorithm to immediately terminate on iteration 1",
        D: "Because Hill Climbing always minimizes the objective function to negative infinity"
      },
      answer: "A",
      hintAr: {
        questionExplain: "في كود الـ `Pseudocode` المرسوم في `Slide 7` لخوارزمية `Steepest-Ascent Hill Climbing`، في أول كل لفة بنكتب السطر `BestNeighborValue = -INFINITY`. ليه بالظبط بنبدأ بسالب ما لا نهاية ومش بصفر مثلاً؟",
        conceptClue: "تخيّل لو كل الجيران قيمهم سالبة (زي ما هيحصل في مثال `-x² + 10` لو بدأت عند `x = 10` مثلاً، فكل الجيران قيمهم سالبة!). لو بدأت `BestNeighborValue = 0`، الشرط `Value > BestNeighborValue` عمره ما هيتحقق لأي جار سالب! لكن لما تبدأ بـ `-INFINITY`، أي رقم حقيقي هيكون أكبر منه!",
        watchOut: "استبعد أي اختيار بيقول إن الدوال عمرها ما بتطلع موجبة أو إن ده عشان نوقف الخوارزمية فوراً!"
      },
      whyEn: "Initializing BestNeighborValue = -INFINITY guarantees that any finite neighbor evaluation (even negative values) will be strictly greater than -INFINITY during the FOR loop that searches for the maximum neighbor.",
      explanationAr: {
        questionExplain: "السؤال بيختبر فهمك البرمجي والرياضي للسطر `BestNeighborValue = -INFINITY` في كود `Slide 7`.",
        summary: "الاختيار الصحيح هو (`A`): نُهيّئ `BestNeighborValue = -INFINITY` حتى نضمن أن أي قيمة منتهية لأول جار يتم تقييمه (حتى لو كانت سالبة) تحقق الشرط `Value > BestNeighborValue` وتُسجَّل كأفضل جار مبدئي في تلك الدورة.",
        details: [
          "في كل دورة `LOOP`، نمسح قائمة الجيران `Neighbors = GetNeighbors(CurrentState)` ونضبط `BestNeighbor = None` و `BestNeighborValue = -INFINITY`.",
          "داخل حلقة `FOR each Neighbor in Neighbors`: نحسب `Value = Evaluate(Neighbor)`، وإذا كانت `Value > BestNeighborValue` نحدّث `BestNeighbor` و `BestNeighborValue`.",
          "لو كنا بدأنا بـ `0` وكانت كل الجيران سالبة (مثلاً `-15` و `-6`)، لفشل الشرط وبقي `BestNeighbor = None`! استخدام `-INFINITY` (أو `+INFINITY` في حالة التقليل `Minimization`) هو الأسلوب البرمجي السليم تماماً."
        ],
        whyOthersWrong: "• الاختيار (B): دوال الهدف في `Hill Climbing` تنتج قيماً موجبة وسالبة وصفرية عادي (كما في `-x² + 10`).\n• الاختيار (C): تهيئة `-INFINITY` لا توقف الخوارزمية؛ بل هي فقط القيمة الابتدائية قبل فحص الجيران في حلقة `FOR`.\n• الاختيار (D): الكود في `Slide 7` مكتوب لمسألة تعظيم (`Maximization`) بدليل مقارنة `Value > BestNeighborValue` و `-INFINITY`."
      }
    },
    {
      num: 8,
      type: "mcq",
      questionEn: "Looking closely at the Steepest-Ascent Hill Climbing pseudocode (Slide 7), what characterizes its neighbor selection and its exact stopping condition?",
      options: {
        A: "It picks the first random neighbor without checking the others, and stops only when BestNeighborValue < CurrentValue",
        B: "It moves to the worst neighbor first, and stops when BestNeighborValue > CurrentValue",
        C: "It evaluates only one neighbor per iteration, and continues forever on plateaus where BestNeighborValue == CurrentValue",
        D: "It evaluates ALL neighbors in Neighbors to find the highest-valued BestNeighbor, and stops whenever BestNeighborValue <= CurrentValue (returning CurrentState)"
      },
      answer: "D",
      hintAr: {
        questionExplain: "السؤال بيدقق في تفصيلتين مهمتين جداً في كود `Slide 7`: (1) إزاي الكود بيختار `BestNeighbor` من قائمة `Neighbors`؟ (2) وإيه بالظبط علامة المقارنة في شرط التوقف `IF BestNeighborValue ... CurrentValue: RETURN CurrentState`؟",
        conceptClue: "شوف حلقة `FOR each Neighbor in Neighbors` في `Slide 7`: هي بتلف على «كل» الجيران عشان تجيب أعلاهم (وده معنى كلمة `Steepest-Ascent` — أشد صعود!). وبعدين بص لشرط `IF`: هل العلامة `<` بس ولا `<=` (يعني حتى لو التساوي حصل، الخوارزمية بتقف)؟",
        watchOut: "الفرق بين `<` و `<=` في شرط التوقف فخ امتحان كلاسيكي جداً — راجع كود `Slide 7` بدقة!"
      },
      whyEn: "Slide 7 loops over every Neighbor in Neighbors to pick the single best (steepest-ascent) neighbor, and terminates with 'IF BestNeighborValue <= CurrentValue: RETURN CurrentState' — stopping if no neighbor is strictly better.",
      explanationAr: {
        questionExplain: "السؤال بيختبر قراءتك الدقيقة لسطور كود `Steepest-Ascent Hill Climbing` في `Slide 7`.",
        summary: "الاختيار الصحيح هو (`D`): الكود يقيّم جميع الجيران في `Neighbors` لاختيار أعلى جار (`BestNeighbor`)، ويتوقف ويعيد `CurrentState` كلما تحقق `BestNeighborValue <= CurrentValue` (أي عندما يكون أفضل جار أسوأ من أو مساوياً للقيمة الحالية).",
        details: [
          "سبب التسمية `Steepest-Ascent` (أشد صعود — والمذكورة أيضاً في `Slide 13`): لأن الخوارزمية تفحص كل الجيران عبر `FOR each Neighbor in Neighbors` ثم تختار صاحب القيمة الأعلى بينهم جميعاً بدلاً من أول جار محسن تقابله.",
          "شرط التوقف الصريح في `Slide 7`: `IF BestNeighborValue <= CurrentValue: RETURN CurrentState` مع التعليق `// No neighbor is better than the current state; we reached a peak`.",
          "وجود علامة `<=` يعني أن الخوارزمية تتطلب تحسناً صارماً (`strictly better`) للتحرك؛ فإذا تساوى أفضل جار مع القيمة الحالية (هضبة مسطحة `plateau`) تتوقف الخوارزمية فوراً.",
          "وإذا كان أفضل جار أفضل فعلاً (`BestNeighborValue > CurrentValue`)، تُحدّث `CurrentState = BestNeighbor` و `CurrentValue = BestNeighborValue` وتبدأ دورة جديدة."
        ],
        whyOthersWrong: "• الاختيار (A): الكود يفحص كل الجيران في حلقة `FOR` لا اختياراً عشوائياً واحداً، وشرط التوقف هو `<=` وليس `<` فقط.\n• الاختيار (B): الكود يختار أفضل جار (`Value > BestNeighborValue`) ويتوقف عند `<=` وليس `>`.\n• الاختيار (C): الكود يقيّم جميع الجيران في كل دورة، وبسبب علامة `<=` فإنه يتوقف عند التساوي (`==`) ولا يستمر للأبد."
      }
    },
    {
      num: 9,
      type: "mcq",
      questionEn: "In the numerical example maximizing f(x) = -x² + 10 starting at x = 4 with step size 1 (Slide 8), what are f(4), f(3), and f(5), and which neighbor does Hill Climbing move to first?",
      options: {
        A: "f(4) = 6, f(3) = 1, f(5) = 15; moves to x = 5",
        B: "f(4) = -16, f(3) = -9, f(5) = -25; moves to x = 5",
        C: "f(4) = -6, f(3) = 1, f(5) = -15; moves to x = 3",
        D: "f(4) = 26, f(3) = 19, f(5) = 35; moves to x = 5"
      },
      answer: "C",
      hintAr: {
        questionExplain: "في المثال العددي في `Slide 8` لتعظيم الدالة `f(x) = -x² + 10` بدايةً من `x = 4` وبحجم خطوة `1` (فالجيران هما `x = 3` و `x = 5`)، احسب قيم `f(4)` و `f(3)` و `f(5)`، وحدد الخوارزمية هتتحرك لأي جار أولاً.",
        conceptClue: "انتبه جداً لأولوية العمليات الحسابية في `-x² + 10`: الإشارة السالبة برّه التربيع، يعني `-(x²) + 10` مش `(-x)² + 10`! عوّض بالقيم `4` و `3` و `5` وقارن أنهي جار بيدي قيمة أكبر من القيمة الحالية.",
        watchOut: "الفخ الحسابي القاتل هو تربيع الإشارة السالبة (`(-x)²`) بدل تطبيق القوس `-(x²) + 10` كما هو موضح في `Slide 8`!"
      },
      whyEn: "Slide 8 computes f(4) = -(4²) + 10 = -6, f(3) = -(3²) + 10 = 1, and f(5) = -(5²) + 10 = -15. Since 1 > -6 (and 1 > -15), the algorithm moves to x = 3.",
      explanationAr: {
        questionExplain: "السؤال بيختبر تتبعك للخطوة الأولى من المثال العددي `f(x) = -x² + 10` في `Slide 8`.",
        summary: "الاختيار الصحيح هو (`C`): القيم هي `f(4) = -6`، و `f(3) = 1`، و `f(5) = -15`؛ ولأن `1` أعلى من `-6` ومن `-15`، تنتقل الخوارزمية إلى `x = 3`.",
        details: [
          "الحالة الابتدائية `x = 4`: `f(4) = -(4²) + 10 = -16 + 10 = -6`.",
          "الجار الأيسر `x = 3`: `f(3) = -(3²) + 10 = -9 + 10 = 1`.",
          "الجار الأيمن `x = 5`: `f(5) = -(5²) + 10 = -25 + 10 = -15`.",
          "المقارنة: أفضل جار هو `x = 3` بقيمة `1`، وهي أكبر من القيمة الحالية `-6`، لذا تتحرك الخوارزمية إلى `x = 3`."
        ],
        whyOthersWrong: "• الاختيار (A): أخطأ في الإشارة السالبة عند `x = 4` و `x = 5`.\n• الاختيار (B): نسي جمع `+ 10` في كل القيم، واختار `x = 5` رغم أنه الأصغر.\n• الاختيار (D): ربّع الإشارة السالبة خطأً فحسب `(+x²) + 10` بدل `-(x²) + 10`."
      }
    },
    {
      num: 10,
      type: "mcq",
      questionEn: "Continuing the f(x) = -x² + 10 example from x = 4 (step size 1) in Slide 8, what sequence of states does Hill Climbing visit, and why does it terminate at x = 0?",
      options: {
        A: "4 → 2 → 0; terminates because step size becomes 0",
        B: "4 → 3 → 2 → 1 → 0 (values -6 → 1 → 6 → 9 → 10); terminates at x = 0 because both neighbors x = -1 and x = 1 give f = 9, which is not higher than 10",
        C: "4 → 3 → 2 → 1 → 0 → -1; moves to x = -1 because f(-1) = 11",
        D: "4 → 3 → 2 → 1; terminates at x = 1 because f(0) = 0 is lower than f(1) = 9"
      },
      answer: "B",
      hintAr: {
        questionExplain: "كمّل تتبع مسار خوارزمية `Hill Climbing` على `f(x) = -x² + 10` من `x = 4` بحجم خطوة `1` لحد التوقف (`Slide 8`): إيه سلسلة قيم `x` اللي بتزورها، وليه بالظبط بتتوقف عند `x = 0`؟",
        conceptClue: "امشِ خطوة واحدة في كل مرة (`step size = 1`) بدايةً من `x = 4` ناحية الجار الأعلى قيمة، وشوف إمتى هتوصل لنقطة كلا جاريها (يمين وشمال) أقل منها فتضطر الخوارزمية للتوقف!",
        watchOut: "انتبه للإشارة السالبة برّه التربيع عند حساب قيمة الدالة عند العدد السالب `x = -1` (`-((-1)²) + 10`)!"
      },
      whyEn: "From x=4, Hill Climbing steps 4→3→2→1→0 with values -6→1→6→9→10. At x=0, neighbors x=-1 and x=1 both yield f=9 ≤ 10, so it terminates and outputs x=0.",
      explanationAr: {
        questionExplain: "السؤال بيختبر تتبعك الكامل لمسار التنفيذ وشرط التوقف في المثال العددي بـ `Slide 8`.",
        summary: "الاختيار الصحيح هو (`B`): تمر الخوارزمية بالتسلسل `4 → 3 → 2 → 1 → 0` (بقيم `-6 → 1 → 6 → 9 → 10`)، وتتوقف عند `x = 0` لأن جاريها `x = -1` و `x = 1` يعطيان `f = 9` وهي ليست أكبر من القيمة الحالية `10`.",
        details: [
          "عند `x = 3` (`f(3) = 1`): الجاران `x = 2` (`f(2) = 6`) و `x = 4` (`f(4) = -6`) ← ننتقل لـ `x = 2`.",
          "عند `x = 2` (`f(2) = 6`): ننتقل لـ `x = 1` (`f(1) = -(1²) + 10 = 9`).",
          "عند `x = 1` (`f(1) = 9`): ننتقل لـ `x = 0` (`f(0) = -(0²) + 10 = 10`).",
          "التوقف عند `x = 0`: الجاران `x = -1` (`f(-1) = -1 + 10 = 9`) و `x = 1` (`f(1) = 9`). كلاهما يعطي `9 ≤ 10`، لذا تتوقف الخوارزمية وتُخرج `x = 0` كأفضل حل."
        ],
        whyOthersWrong: "• الاختيار (A): حجم الخطوة ثابت يساوي `1`، فلا تقفز الخوارزمية بمقدار `2` (`4 → 2 → 0`).\n• الاختيار (C): أخطأ في حساب `f(-1)` فظنها `11` بينما قيمتها الصحيحة `-( (-1)² ) + 10 = 9`.\n• الاختيار (D): أخطأ في حساب `f(0)` فظنها `0` بينما `f(0) = -0² + 10 = 10 > 9`."
      }
    },
    {
      num: 11,
      type: "mcq",
      questionEn: "In the 5-step Hill Climbing pseudocode adapted for the Travelling Salesman Problem (Slide 10), how are neighborhood solutions evaluated and when does the best solution get updated?",
      options: {
        A: "Produce neighbors by swapping two cities, pick the neighbor with the shortest distance as the current solution, update the best solution if the current solution is shorter, and repeat until the current solution is worse than the best",
        B: "Produce neighbors by deleting two cities, pick the neighbor with the longest distance, and update the best solution if it is longer",
        C: "Generate a completely new random tour every iteration without swapping cities from the best solution",
        D: "Always replace the best solution with any neighbor even if its distance is longer"
      },
      answer: "A",
      hintAr: {
        questionExplain: "السؤال بيسأل عن خطوات الـ `pseudocode` المكيّف لتطبيق `Hill Climbing` على مسألة `TSP` في `Slide 10`: إزاي بنولّد الجيران، وأنهي جار بنختاره، وإمتى بنحدّث `best solution`؟",
        conceptClue: "افتكر إن `TSP` مسألة تقليل مسافة (`Minimization`) مش تعظيم! فالجيران بيتولّدوا بتبديل مدينتين (`swapping two cities`)، وبنختار الجار صاحب «أقصر مسافة» (`shortest distance`)، وبنحدّث الحل الأفضل بس لو طلع أقصر (`shorter`)!",
        watchOut: "استبعد أي اختيار بيقول «أطول مسافة» (`longest`) أو «حذف مدينتين» أو «استبدال الحل حتى لو كان أسوأ»!"
      },
      whyEn: "Slide 10 defines the TSP Hill Climbing loop: generate initial tour as best, produce neighbors by swapping two cities, pick the shortest neighbor as current, replace best if current is shorter, and repeat until current is worse than best.",
      explanationAr: {
        questionExplain: "السؤال بيختبر فهمك لـ `5` خطوات الـ `pseudocode` الخاصة بتطبيق `Hill Climbing` على `TSP` في `Slide 10`.",
        summary: "الاختيار الصحيح هو (`A`): نولّد قائمة الجيران بتبديل مدينتين من أفضل حل حالي، ونختار الجار صاحب أقصر مسافة كحل حالي (`current solution`)، وإذا كان أقصر من `best solution` نحدّثه، ونكرر حتى يصبح الحل الحالي أسوأ من الحل الأفضل.",
        details: [
          "الخطوة `1`: توليد جولة ابتدائية وتعيينها كأفضل حل (`best solution`).",
          "الخطوة `2`: توليد قائمة الجيران بتبديل مدينتين (`swapping two cities`) في أفضل حل حالي.",
          "الخطوة `3`: اختيار أفضل جار (أقصر مسافة `shortest distance`) وتعيينه كـ `current solution`.",
          "الخطوة `4`: مقارنة `current solution` بـ `best solution`؛ إذا كان أقصر (`shorter`) يصبح هو الـ `best solution`.",
          "الخطوة `5`: تكرار العملية حتى يصبح الحل الحالي أسوأ (`worse`) من الحل الأفضل."
        ],
        whyOthersWrong: "• الاختيار (B): حذف مدينتين يفسد صحة الجولة، وهدف `TSP` أقصر مسافة لا أطولها.\n• الاختيار (C): توليد جولة عشوائية بالكامل في كل دورة هو بحث عشوائي (`Random Search`) وليس بحثاً محلياً بـ `Hill Climbing`.\n• الاختيار (D): قبول جار مسافته أطول يخالف جوهر `Hill Climbing` التي تقبل التحسن فقط."
      }
    },
    {
      num: 12,
      type: "mcq",
      questionEn: "According to Slide 11, what three elements must be defined first to apply Hill Climbing to the 4-city TSP, and what is the total initial cost of the starting route A → B → C → D → A?",
      options: {
        A: "Crossover rate, mutation rate, and population size; initial cost = 80",
        B: "Temperature schedule, cooling rate, and Boltzmann constant; initial cost = 100",
        C: "Learning rate, batch size, and number of epochs; initial cost = 85",
        D: "Initial state, neighborhood transition operator, and total distance (fitness) for each route; initial cost = 95"
      },
      answer: "D",
      hintAr: {
        questionExplain: "في `Slide 11`، عشان نطبّق `Hill Climbing` على مسألة `TSP`، إيه هم التلات عناصر اللي لازم نعرّفهم الأول؟ وكام التكلفة الابتدائية للجولة `A → B → C → D → A`؟",
        conceptClue: "افتكر لغة البحث المحلي في أول جملة بـ `Slide 11`: لازم نحدد (1) هنبدأ منين (`initial state`)، (2) إزاي هنجيب الجيران (`neighborhood transition operator`)، (3) إزاي هنقيّم كل مسار (`total distance / fitness`). واجمع `10 + 35 + 30 + 20`!",
        watchOut: "الاختيارات التانية فيها مصطلحات من خوارزميات تانية خالص (`Genetic Algorithms`, `Simulated Annealing`, `Deep Learning`) — استبعدها فوراً!"
      },
      whyEn: "Slide 11 specifies defining (1) initial state, (2) neighborhood transition operator, and (3) total distance (fitness) for each route, with initial route A→B→C→D→A costing 10 + 35 + 30 + 20 = 95.",
      explanationAr: {
        questionExplain: "السؤال بيختبر خطوة التهيئة والتجهيز (`1. Initialization`) لتطبيق `Hill Climbing` على مثال الـ `4` مدن في `Slide 11`.",
        summary: "الاختيار الصحيح هو (`D`): العناصر الثلاثة هي الحالة الابتدائية (`initial state`)، ومُعامل الانتقال للجوار (`neighborhood transition operator`)، وحساب المسافة الكلية أو الملاءمة (`total distance / fitness`)، وتكلفة الجولة الابتدائية `A → B → C → D → A` هي `95`.",
        details: [
          "العنصر `1`: الحالة الابتدائية (`initial state`) — اخترنا مساراً عشوائياً يبدأ عند `A`: `A → B → C → D → A`.",
          "العنصر `2`: مُعامل الانتقال للجوار (`neighborhood transition operator`) — مُعامل التبديل الثنائي `2-change (swap)`.",
          "العنصر `3`: دالة التقييم (`total distance / fitness`) — مجموع مسافات الأضلاع في الجولة.",
          "حساب التكلفة الابتدائية: `A→B (10) + B→C (35) + C→D (30) + D→A (20) = 95`."
        ],
        whyOthersWrong: "• الاختيار (A): `Crossover` و `mutation` و `population size` تخص الخوارزميات الجينية (`GA`)، والتكلفة الابتدائية `95` لا `80`.\n• الاختيار (B): `Temperature schedule` و `cooling rate` تخص `Simulated Annealing`.\n• الاختيار (C): `Learning rate` و `batch size` و `epochs` تخص تدريب الشبكات العصبية في التعلم العميق."
      }
    },
    {
      num: 13,
      type: "mcq",
      questionEn: "In the TSP Hill Climbing walkthrough (Slide 12), how does the standard '2-change (swap)' neighborhood generator create a neighboring route?",
      options: {
        A: "By reversing the entire distance matrix",
        B: "By replacing the starting city A with a brand-new fifth city E",
        C: "By swapping the positions of two intermediate cities while keeping the fixed start/end city A unchanged",
        D: "By visiting one intermediate city twice and skipping another city"
      },
      answer: "C",
      hintAr: {
        questionExplain: "في `Slide 12`، إزاي مُولّد الجيران القياسي المسمى `2-change (swap) operator` بيشتغل عشان ينتج مسار مجاور صالح في مسألة `TSP`؟",
        conceptClue: "افتكر إن مدينة البداية والنهاية `A` ثابتة (`fixed start/end at A`)، والمدن الوسطى (`intermediate cities`) هي `B, C, D`. الـ `2-change (swap)` بيعمل إيه في اتنين من المدن الوسطى دي؟",
        watchOut: "خلي بالك إن الجار الناتج لازم يفضل جولة `TSP` صالحة — يعني ما ينفعش نزور مدينة مرتين أو نسيب مدينة أو نضيف مدينة خامسة!"
      },
      whyEn: "Slide 12 defines the standard TSP neighborhood generator as a 2-change (swap) operator that swaps the positions of two intermediate cities while keeping start/end fixed at A.",
      explanationAr: {
        questionExplain: "السؤال بيختبر تعريف وآلية عمل مُعامل الجوار `2-change (swap) operator` في `Slide 12`.",
        summary: "الاختيار الصحيح هو (`C`): مُعامل `2-change (swap)` يُنشئ حلاً مجاوراً بتبديل موقعي مدينتين وسطيتين (`two intermediate cities`) مع إبقاء مدينة البداية والنهاية (`A`) ثابتة.",
        details: [
          "من الجولة الابتدائية `A → B → C → D → A` (المدن الوسطى `B, C, D`): تبديل `B` و `C` ينتج `A → C → B → D → A`، وتبديل `C` و `D` ينتج `A → B → D → C → A`.",
          "ميزة مُعامل الـ `2-change (swap)`: يضمن دائماً أن كل مسار مجاور ناتج هو جولة `TSP` صالحة (تزور كل مدينة مرة واحدة وتعود إلى `A`) دون كسر أي قيد.",
          "وهو يمثّل «التغيير الصغير التدريجي» (`small incremental shift`) المناسب تماماً لفلسفة البحث المحلي."
        ],
        whyOthersWrong: "• الاختيار (A): مصفوفة المسافات معطى ثابت للمسألة لا يتم تغييره أو عكسه.\n• الاختيار (B): لا نضيف مدناً جديدة غير موجودة في المسألة؛ نحتفظ بنفس المدن الأربع مع تثبيت `A`.\n• الاختيار (D): زيارة مدينة مرتين وتخطي أخرى يخرق قيود مسألة `TSP` ويجعل الحل غير صالح."
      }
    },
    {
      num: 14,
      type: "mcq",
      questionEn: "In Iteration 1 of the 4-city TSP Hill Climbing walkthrough starting from A → B → C → D → A (cost 95) in Slide 12, what are the results of Alternative 1 (Swap B & C) and Alternative 2 (Swap C & D)?",
      options: {
        A: "Alternative 1 gives A → C → B → D → A with cost 80 (improvement); Alternative 2 gives cost 95 (no improvement)",
        B: "Alternative 1 gives A → C → B → D → A with cost 95 (no improvement); Alternative 2 gives A → B → D → C → A with cost 80 (improvement found!)",
        C: "Both alternatives reduce the cost to 80 simultaneously",
        D: "Both alternatives increase the cost to 105 (worse)"
      },
      answer: "B",
      hintAr: {
        questionExplain: "في الدورة الأولى `Iteration 1` بـ `Slide 12` (انطلاقاً من `A → B → C → D → A` بتكلفة `95`)، قارن بين نتيجتي البديلين: `Alternative 1` (تبديل `B` و `C`) و `Alternative 2` (تبديل `C` و `D`).",
        conceptClue: "احسب كل بديل بجدول المسافات (`A-B=10, A-C=15, A-D=20, B-C=35, B-D=25, C-D=30`): الأول `A→C→B→D→A = 15 + 35 + 25 + 20`، والثاني `A→B→D→C→A = 10 + 25 + 30 + 15`. مين فيهم جاب تحسين أقل من `95`؟",
        watchOut: "انتبه للعكس المقصود بين البديل الأول والبديل الثاني في أحد الاختيارات!"
      },
      whyEn: "Slide 12 calculates: Alternative 1 (Swap B & C) → A→C→B→D→A = 15+35+25+20 = 95 (No improvement); Alternative 2 (Swap C & D) → A→B→D→C→A = 10+25+30+15 = 80 (Improvement found!).",
      explanationAr: {
        questionExplain: "السؤال بيختبر تتبعك الرقمي للخطوة الثانية (`2. Exploring the Neighborhood — Iteration 1`) في `Slide 12`.",
        summary: "الاختيار الصحيح هو (`B`): البديل الأول (تبديل `B` و `C`) يعطي `A → C → B → D → A` بتكلفة `95` (لا يوجد تحسن)، بينما البديل الثاني (تبديل `C` و `D`) يعطي `A → B → D → C → A` بتكلفة `80` (تم إيجاد تحسين!).",
        details: [
          "البديل `1` (تبديل `B` و `C`): المسار `A → C → B → D → A` ← المسافة = `15 + 35 + 25 + 20 = 95` (مساوية لـ `95` — لا يوجد تحسين `No improvement`).",
          "البديل `2` (تبديل `C` و `D`): المسار `A → B → D → C → A` ← المسافة = `10 + 25 + 30 + 15 = 80` (أقصر من `95` — تم إيجاد تحسين `Improvement found!`).",
          "في الخطوة `3` (`Slide 13`): تنتقل خوارزمية `steepest ascent Hill Climbing` إلى أفضل جار وهو `A → B → D → C → A` بتكلفة `80` ليصبح الحالة الحالية الجديدة."
        ],
        whyOthersWrong: "• الاختيار (A): عكس نتيجتي البديل الأول والبديل الثاني.\n• الاختيار (C): البديل الأول يظل عند `95` ولم ينخفض إلى `80`.\n• الاختيار (D): لا يوجد أي مسار بتكلفة `105`؛ القيم هي `95` و `80`."
      }
    },
    {
      num: 15,
      type: "mcq",
      questionEn: "In Iteration 2 (Slide 13), after moving to current best route A → B → D → C → A (cost 80), what happens when evaluating Alternative 3 (Swap B & D) and Alternative 4 (Swap D & C)?",
      options: {
        A: "Alternative 3 gives A → D → B → C → A with cost 95 (worse), and Alternative 4 reverts to the initial route A → B → C → D → A with cost 95 (worse)",
        B: "Alternative 3 gives a new optimal route with cost 70, so the algorithm continues to Iteration 3",
        C: "Alternative 4 gives cost 65 by skipping city B",
        D: "Both Alternative 3 and Alternative 4 give cost 75"
      },
      answer: "A",
      hintAr: {
        questionExplain: "في الدورة التانية `Iteration 2` (`Slide 13`) بعد ما بقى المسار الحالي الأفضل هو `A → B → D → C → A` بتكلفة `80`، إيه اللي بيحصل لما نجرب `Alternative 3` (تبديل `B` و `D`) و `Alternative 4` (تبديل `D` و `C`)؟",
        conceptClue: "احسب البديل التالت `A → D → B → C → A`: `20 + 25 + 35 + 15 = ؟`، وشوف البديل الرابع (تبديل `D` و `C`) هيرجّعنا لإيه بالظبط (ده نفس التبديل اللي عملناه في الدورة الأولى بالعكس!).",
        watchOut: "لاحظ إن أي تبديل هنا بيدّي مسافة أعلى من `80` (أسوأ) — مفيش أي مسار في المصفوفة دي أقل من `80`!"
      },
      whyEn: "Slide 13 computes Alternative 3 (Swap B & D) → A→D→B→C→A = 20+25+35+15 = 95 (Worse), and Alternative 4 (Swap D & C) reverts to A→B→C→D→A with cost 95 (Worse).",
      explanationAr: {
        questionExplain: "السؤال بيختبر تتبعك للخطوة الرابعة (`4. Check for Further Improvements — Iteration 2`) في `Slide 13`.",
        summary: "الاختيار الصحيح هو (`A`): البديل الثالث (تبديل `B` و `D`) يعطي `A → D → B → C → A` بتكلفة `95` (أسوأ)، والبديل الرابع (تبديل `D` و `C`) يعود للمسار الابتدائي `A → B → C → D → A` بتكلفة `95` (أسوأ).",
        details: [
          "الحالة الحالية في بداية الدورة `2`: `A → B → D → C → A` بتكلفة `80`.",
          "البديل `3` (تبديل `B` و `D`): المسار الجديد `A → D → B → C → A` ← `d(A,D) + d(D,B) + d(B,C) + d(C,A) = 20 + 25 + 35 + 15 = 95` (`Worse`).",
          "البديل `4` (تبديل `D` و `C`): يعكس التبديل السابق فيرجع للجولة الابتدائية `A → B → C → D → A` بتكلفة `95` (`Worse`).",
          "وبالتالي لم نجد أي جار أفضل (أقصر) من `80`، مما يقود مباشرةً إلى التوقف في الخطوة `5`."
        ],
        whyOthersWrong: "• الاختيار (B): لا يوجد مسار بتكلفة `70` في هذه المصفوفة، والخوارزمية لا تدخل دورة ثالثة.\n• الاختيار (C): تخطي المدينة `B` يخرق قواعد `TSP` والبديل الرابع يعطي `95`.\n• الاختيار (D): كلا البديلين يعطيان `95` وليس `75`."
      }
    },
    {
      num: 16,
      type: "mcq",
      questionEn: "In the Final Conclusion of the 4-city TSP example (Slide 14), why does the local peak found by Hill Climbing (A → B → D → C → A, distance 80) match the absolute global optimum?",
      options: {
        A: "Because Hill Climbing mathematically guarantees finding the global optimum on every TSP instance of any size",
        B: "Because 2-change swaps automatically explore all (n - 1)!/2 tours simultaneously for large n",
        C: "Because Hill Climbing escaped multiple deeper local traps using simulated temperature cooling",
        D: "Because this is a very small 4-city problem, so the local peak happens to perfectly match the absolute global optimum for this dataset (along with its exact reverse clone A → C → D → B → A)"
      },
      answer: "D",
      hintAr: {
        questionExplain: "في الخلاصة النهائية بـ `Slide 14`، خوارزمية `Hill Climbing` وقفت عند المسار `A → B → D → C → A` بمسافة `80` (وعكسه `A → C → D → B → A`)، والحل ده طلع فعلاً هو الأمثل العالمي `global optimum`! إيه السبب الحقيقي اللي ذكرته السلايد لتطابق القمة المحلية مع الأمثل العالمي هنا؟",
        conceptClue: "افتكر إن `Hill Climbing` بطبيعتها ممكن تتوقف عند `local peak` مش عالمي! لكن في المثال ده بالذات، ليه القمة المحلية صادفت إنها هي نفسها الأمثل العالمي؟ بص لحجم المسألة (`4` مدن فقط — يعني `3` جولات متميزة بس)!",
        watchOut: "اوعى تقع في فخ التعميم وتختار إن `Hill Climbing` بتضمن الأمثل العالمي لكل مسائل `TSP` مهما كان حجمها!"
      },
      whyEn: "Slide 14 concludes that the best route is A→B→D→C→A (or reverse clone A→C→D→B→A) with distance 80, and notes that 'Because this is a very small 4-city problem, this local peak happens to perfectly match the absolute global optimum for this dataset.'",
      explanationAr: {
        questionExplain: "السؤال بيختبر فهمك الدقيق للاستنتاج النهائي في `Slide 14` وتجنب التعميم الخاطئ حول ضمان الأمثلية العالمية في `Hill Climbing`.",
        summary: "الاختيار الصحيح هو (`D`): تطابق القمة المحلية (`80`) مع الأمثل العالمي المطلق هنا يرجع تحديداً إلى أن المسألة صغيرة جداً (`4` مدن فقط)، مع كون المسار `A → C → D → B → A` نسخة عكسية مطابقة له بنفس المسافة `80`.",
        details: [
          "عند التوقف (`Slide 14`): كل حركة مجاورة من `A → B → D → C → A` تعطي تكلفة أعلى (مسار أسوأ أو مساوٍ)، فتتوقف الخوارزمية عند القمة المحلية.",
          "المسار العكسي المطابق (`exact reverse clone`) هو `A → C → D → B → A` وله نفس الحد الأدنى للمسافة (`80`).",
          "الدرس العلمي المهم: مع `4` مدن فقط (فضاء بحث به `3` جولات متميزة)، صادف أن القمة المحلية هي الأمثل العالمي؛ أما في مسائل `TSP` الكبيرة (مثل `50` أو `100` مدينة) فقد تتوقف `Hill Climbing` بسهولة في حل محلي بعيد عن الأمثل العالمي."
        ],
        whyOthersWrong: "• الاختيار (A): خطأ جوهري؛ `Hill Climbing` لا تضمن أبداً الوصول للأمثل العالمي على المسائل العامة أو الكبيرة.\n• الاختيار (B): التبديل الثنائي لا يستكشف كل الـ `(n - 1)!/2` جولة في المسائل الكبيرة.\n• الاختيار (C): تبريد درجة الحرارة (`temperature cooling`) يخص `Simulated Annealing` وليس `Hill Climbing`."
      }
    },
    {
      num: 17,
      type: "tf",
      questionEn: "True or False: In the metaheuristic classification hierarchy (Slide 2), Hill Climbing is categorized under Nature-Inspired Evolutionary Algorithms.",
      options: {
        T: "True (صح)",
        F: "False (غلط)"
      },
      answer: "F",
      hintAr: {
        questionExplain: "العبارة بتدّعي إن في شجرة التصنيف بـ `Slide 2`، خوارزمية `Hill Climbing` متصنفة تحت الخوارزميات التطورية المستوحاة من الطبيعة `Nature-Inspired Evolutionary Algorithms`.",
        conceptClue: "افتكر المربع البرتقالي في `Slide 2` كان في النص اليمين (`Non-Nature-Inspired`) ولا في النص الشمال (`Nature-Inspired`)؟",
        watchOut: "ما تخلطش بين `Hill Climbing` وبين الخوارزميات التطورية زي `Genetic Algorithm (GA)`!"
      },
      whyEn: "Slide 2 places Hill Climbing under Non-Nature-Inspired Metaheuristics → Local Search Based, not Nature-Inspired Evolutionary Algorithms.",
      explanationAr: {
        questionExplain: "العبارة بتختبر معرفتك بموقع `Hill Climbing` في شجرة تصنيف `Slide 2`.",
        summary: "العبارة خاطئة (`False` — غلط): تندرج `Hill Climbing` تحت الخوارزميات غير المستوحاة من الطبيعة القائمة على البحث المحلي (`Non-Nature-Inspired → Local Search Based`)، وليس الخوارزميات التطورية المستوحاة من الطبيعة.",
        details: [
          "الفرع `Evolutionary Algorithms (EA)` تحت `Nature-Inspired` يضم `GA`, `DE`, و `Evolution Strategies`.",
          "أما `Hill Climbing` فتقع تحت `Non-Nature-Inspired → Local Search Based` إلى جانب `Tabu Search` و `Variable Neighborhood Search` و `Guided Local Search`."
        ],
        whyOthersWrong: "الاختيار (`True` — صح) خاطئ لأن `Hill Climbing` ليست خوارزمية تطورية ولا مستوحاة من الطبيعة وفق تصنيف `Slide 2`."
      }
    },
    {
      num: 18,
      type: "tf",
      questionEn: "True or False: Unlike systematic algorithms that explore multiple or all possible paths, local search algorithms operate on a single current state and make small, incremental moves to neighboring states.",
      options: {
        T: "True (صح)",
        F: "False (غلط)"
      },
      answer: "T",
      hintAr: {
        questionExplain: "العبارة بتقارن البحث المحلي `local search` بالخوارزميات المنهجية `systematic algorithms`: هل فعلاً البحث المحلي بيشتغل على حالة حالية واحدة `single current state` وبيعمل حركات صغيرة وتدريجية لحالات مجاورة؟",
        conceptClue: "راجع الفقرتين الأولى والثالثة في `Slide 3` بخصوص `single candidate solution / single current state` و `small, incremental shifts`.",
        watchOut: "تأكد إن مفيش نفي مقلوب في الجملة — اقرأها من أول كلمة `Unlike` لآخرها."
      },
      whyEn: "Slide 3 explicitly states that local search algorithms operate on a single current state rather than exploring multiple paths, iteratively making small incremental shifts to neighboring solutions.",
      explanationAr: {
        questionExplain: "العبارة بتختبر السمة المعمارية الأساسية لخوارزميات البحث المحلي في `Slide 3`.",
        summary: "العبارة صحيحة (`True` — صح): خوارزميات البحث المحلي تعمل على حالة حالية واحدة (`single current state`) بدلاً من تتبع مسارات متعددة، وتنتقل بحركات صغيرة وتدريجية إلى حالات مجاورة.",
        details: [
          "هذه الخاصية هي سر بساطة البحث المحلي وانخفاض استهلاكه للذاكرة مقارنة بالبحث الشامل.",
          "عند كل خطوة، يتم تقييم الحالات المجاورة بدالة الهدف، وإذا أدت الخطوة لتحسين تُقبل وتصبح هي الحالة الحالية الجديدة."
        ],
        whyOthersWrong: "الاختيار (`False` — غلط) خاطئ لأن العبارة تلخّص بدقة تامة ما جاء في `Slide 3`."
      }
    },
    {
      num: 19,
      type: "tf",
      questionEn: "True or False: Because Hill Climbing can see across the entire search landscape at once, it easily skips over small local bumps to guarantee reaching the highest global peak.",
      options: {
        T: "True (صح)",
        F: "False (غلط)"
      },
      answer: "F",
      hintAr: {
        questionExplain: "العبارة بتقول إن `Hill Climbing` بتشوف كامل مشهد البحث مرة واحدة فبتتخطى بسهولة النتوءات المحلية الصغيرة وتضمن الوصول لأعلى قمة عالمية.",
        conceptClue: "افتكر تشبيه «الضباب» في `Slides 4–5`! هل المتسلق في الضباب شايف المشهد كله؟ وهل بيقدر يعدّي النتوء الصغير (`small bump`) ولا بيتحبس عنده؟",
        watchOut: "قارن مدى الرؤية المذكور في العبارة مع تشبيه الضباب والقيد الرئيسي للخوارزمية في `Slides 4–5` قبل ما تقرر!"
      },
      whyEn: "Slides 4–5 emphasize that Hill Climbing can only see immediate neighbors (like standing in thick fog) and therefore can get stuck on a local maximum instead of reaching a higher global peak.",
      explanationAr: {
        questionExplain: "العبارة بتختبر فهمك لمحدودية الرؤية ومشكلة القمة المحلية (`Local Maximum`) في `Slides 4–5`.",
        summary: "العبارة خاطئة (`False` — غلط): خوارزمية `Hill Climbing` لا ترى المشهد الكامل، بل ترى الجيران القريبين فقط (مثل المشي في الضباب)، ولذلك قد تعلق في قمة محلية صغيرة (`local maximum`) ولا تضمن الوصول للقمة العالمية.",
        details: [
          "في `Slide 4`: `You can't see very far ahead, only a little around you.`",
          "في `Slide 5`: `Because you can't see beyond nearby states, you stop climbing thinking you've reached the top even though there's a much higher peak farther away. This is called getting stuck in a local maximum.`"
        ],
        whyOthersWrong: "الاختيار (`True` — صح) خاطئ لأن العبارة تنفي تماماً القيد الرئيسي لخوارزمية `Hill Climbing`."
      }
    },
    {
      num: 20,
      type: "tf",
      questionEn: "True or False: In the general flow of Hill Climbing (Slide 6), execution can stop either when the neighbor solution is not better than the best solution or when another termination condition such as a specified number of iterations is met.",
      options: {
        T: "True (صح)",
        F: "False (غلط)"
      },
      answer: "T",
      hintAr: {
        questionExplain: "العبارة بتراجع الخطوة الأخيرة من التدفق العام في `Slide 6`: هل التنفيذ ممكن يقف إما لما الجار ما يكونش أفضل من أفضل حل، أو لما يتحقق شرط توقف تاني زي عدد محدد من التكرارات (`number of iterations`)؟",
        conceptClue: "راجع نص النقطة الرابعة في `Slide 6` كلمة بكلمة وشوف هل ذكر `number of iterations` كمثال على شرط توقف بديل ولا لأ.",
        watchOut: "فكر: ليه في التطبيق العملي بنضيف حد أقصى للتكرارات؟ عشان نضمن زمن تنفيذ محدود حتى لو فضاء البحث كبير جداً!"
      },
      whyEn: "Slide 6 explicitly specifies repeating until 'the neighbour solution is not better than the best solution or some other termination condition is met such as a number of iterations.'",
      explanationAr: {
        questionExplain: "العبارة بتختبر حفظك وفهمك لشروط التوقف في التدفق العام للخوارزمية (`Slide 6`).",
        summary: "العبارة صحيحة (`True` — صح): يمكن أن تتوقف `Hill Climbing` إما لعدم وجود جار أفضل من الحل الأفضل الحالي، أو عند تحقق شرط توقف آخر مثل بلوغ عدد معين من التكرارات (`number of iterations`).",
        details: [
          "شرط عدم التحسن يُنهي الخوارزمية تلقائياً عند الوصول لقمة (محلية أو عالمية).",
          "شرط عدد التكرارات (أو حد زمني) يضمن ألا تستغرق الخوارزمية وقتاً مفتوحاً في المسائل الضخمة أو ذات الخطوات الدقيقة جداً."
        ],
        whyOthersWrong: "الاختيار (`False` — غلط) خاطئ لأن الشرطين مذكوران نصياً في الخطوة الرابعة من `Slide 6`."
      }
    },
    {
      num: 21,
      type: "tf",
      questionEn: "True or False: In the Steepest-Ascent Hill Climbing pseudocode for maximization (Slide 7), if BestNeighborValue is equal to CurrentValue (BestNeighborValue == CurrentValue), the algorithm updates CurrentState to BestNeighbor and keeps looping.",
      options: {
        T: "True (صح)",
        F: "False (غلط)"
      },
      answer: "F",
      hintAr: {
        questionExplain: "بناءً على كود `Steepest-Ascent Hill Climbing` في `Slide 7`، العبارة بتقول لو قيمة أفضل جار طلعت «مساوية» للقيمة الحالية (`BestNeighborValue == CurrentValue`)، فالخوارزمية بتتحرك لـ `BestNeighbor` وتكمل الدوران!",
        conceptClue: "افتكر شرط الـ `IF` اللي فيه `RETURN CurrentState` في `Slide 7`: هل هو `<` بس (أصغر من فقط)، ولا `<=` (أصغر من أو يساوي)؟",
        watchOut: "ده سؤال دقيق جداً عن علامة المقارنة في شرط التوقف بـ `Slide 7`: تحقق هل حالة التساوي تُنهي الحلقة أم تسمح بالاستمرار!"
      },
      whyEn: "Slide 7's stopping test is 'IF BestNeighborValue <= CurrentValue: RETURN CurrentState'. When BestNeighborValue == CurrentValue, the <= condition is true, so the algorithm immediately terminates and returns CurrentState.",
      explanationAr: {
        questionExplain: "العبارة بتختبر انتباهك للفرق بين `<` و `<=` في شرط التوقف بكود `Slide 7`.",
        summary: "العبارة خاطئة (`False` — غلط): شرط التوقف في `Slide 7` هو `IF BestNeighborValue <= CurrentValue: RETURN CurrentState`؛ ولذلك عند التساوي (`==`) يتحقق الشرط وتتوقف الخوارزمية فوراً ولا تكمل الدوران.",
        details: [
          "العلامة `<=` تشمل حالتين: أن يكون أفضل جار أسوأ (`<`) أو مساوياً (`==`) للقيمة الحالية.",
          "السبب المنطقي: التساوي يعني عدم وجود تحسن (`No neighbor is better than the current state`)، ولو قبلت الخوارزمية التحرك عند التساوي بدون ذاكرة لمنع الرجوع (مثل `Tabu Search`) فقد تتأرجح للأبد بين حالتين متساويتين!"
        ],
        whyOthersWrong: "الاختيار (`True` — صح) خاطئ لأن شرط `<=` في `Slide 7` يُرجع `CurrentState` ويُنهي الحلقة فوراً عند التساوي."
      }
    },
    {
      num: 22,
      type: "tf",
      questionEn: "True or False: When maximizing f(x) = -x² + 10 starting at x = 4 with step size 1 (Slide 8), the algorithm first moves to x = 5 because f(5) = -15 is farther from zero than f(3) = 1.",
      options: {
        T: "True (صح)",
        F: "False (غلط)"
      },
      answer: "F",
      hintAr: {
        questionExplain: "في مثال تعظيم `f(x) = -x² + 10` بداية من `x = 4` (`Slide 8`)، العبارة بتقول إن الخوارزمية بتتحرك أولاً إلى `x = 5` عشان `f(5) = -15` أبعد عن الصفر من `f(3) = 1`.",
        conceptClue: "إحنا عايزين «أكبر» قيمة جبرية للدالة (`maximize`) ولا «أبعد رقم عن الصفر بالسالب»؟ قارن بين `-15` و `-6` و `+1` على خط الأعداد!",
        watchOut: "الأرقام السالبة الأكبر في القيمة المطلقة (زي `-15`) هي في الحقيقة «أصغر» وأسوأ في مسائل التعظيم!"
      },
      whyEn: "We are maximizing f(x), and f(3) = 1 > f(4) = -6 > f(5) = -15. Therefore the algorithm moves to x = 3, not x = 5 (Slide 8).",
      explanationAr: {
        questionExplain: "العبارة بتختبر مقارنة الأرقام الموجبة والسالبة في خطوة القرار الأولى بمثال `Slide 8`.",
        summary: "العبارة خاطئة (`False` — غلط): في مسألة التعظيم (`maximization`) نختار الجار صاحب القيمة الأكبر؛ ولأن `f(3) = 1` أكبر من `f(4) = -6` وأكبر بكثير من `f(5) = -15`، تنتقل الخوارزمية إلى `x = 3` وليس `x = 5`.",
        details: [
          "قيمة الحالة الحالية: `f(4) = -6`.",
          "قيمة `x = 5`: `f(5) = -15` (أصغر من `-6`، أي أسوأ بهبوط مقداره `9` وحدات).",
          "قيمة `x = 3`: `f(3) = +1` (أكبر من `-6`، أي تحسن بصعود مقداره `7` وحدات)."
        ],
        whyOthersWrong: "الاختيار (`True` — صح) خاطئ لأن `-15` أصغر (أسوأ) من `-6` ومن `1`، ولا نختار الجار بناءً على بُعده عن الصفر."
      }
    },
    {
      num: 23,
      type: "tf",
      questionEn: "True or False: In the f(x) = -x² + 10 example starting at x = 4 with step size 1 (Slide 8), Hill Climbing visits x = 4 → 3 → 2 → 1 → 0 and stops at x = 0 because both neighbors x = -1 and x = 1 produce f = 9, which is not higher than f(0) = 10.",
      options: {
        T: "True (صح)",
        F: "False (غلط)"
      },
      answer: "T",
      hintAr: {
        questionExplain: "العبارة بتلخّص الرحلة الكاملة لخوارزمية `Hill Climbing` في مثال `Slide 8`: من `4` لـ `3` لـ `2` لـ `1` لـ `0`، والتوقف عند `0` لأن الجارين `-1` و `1` بيدّوا `9` اللي مش أكبر من `10`.",
        conceptClue: "عوّض بكل قيمة في المسار في `-(x²) + 10`، وتحقق من خطوة التحرك (`step size = 1`) ومن قيمتي جاري نقطة التوقف (`x = -1` و `x = 1`).",
        watchOut: "راجع إشارة القيمة عند `x = -1` بدقة لتتأكد من تحقق شرط التوقف في `Slide 8`."
      },
      whyEn: "Slide 8 traces 4 → 3 → 2 → 1 → 0 and stops at x = 0 where f(0) = 10, since both neighbors x = -1 and x = 1 give f = 9 ≤ 10.",
      explanationAr: {
        questionExplain: "العبارة بتختبر تتبعك الدقيق لمسار التنفيذ وشرط التوقف عند القمة في `Slide 8`.",
        summary: "العبارة صحيحة (`True` — صح): تتحرك الخوارزمية عبر `4 → 3 → 2 → 1 → 0` وتتوقف عند `x = 0` (`f(0) = 10`) لأن جاريها `x = -1` و `x = 1` يعطيان `f = 9` وهي ليست أعلى من `10`.",
        details: [
          "قيم الدالة على طول المسار: `f(4) = -6` ← `f(3) = 1` ← `f(2) = 6` ← `f(1) = 9` ← `f(0) = 10`.",
          "عند `x = 0`: `f(-1) = -((-1)²) + 10 = 9` و `f(1) = -(1²) + 10 = 9`، كلاهما `≤ 10` فيتحقق شرط التوقف وتُخرج الخوارزمية `x = 0`."
        ],
        whyOthersWrong: "الاختيار (`False` — غلط) خاطئ لأن تسلسل الحالات وقيم الدالة وسبب التوقف كلها مطابقة تماماً لـ `Slide 8`."
      }
    },
    {
      num: 24,
      type: "tf",
      questionEn: "True or False: In the 4-city TSP Hill Climbing walkthrough with start and end fixed at city A, the standard neighborhood generator is a 2-change (swap) operator that swaps the positions of two intermediate cities.",
      options: {
        T: "True (صح)",
        F: "False (غلط)"
      },
      answer: "T",
      hintAr: {
        questionExplain: "العبارة بتؤكد إن في مثال الـ `4` مدن لـ `TSP` مع تثبيت البداية والنهاية عند `A`، مُولّد الجيران القياسي هو مُعامل `2-change (swap)` اللي بيبدّل مواقع مدينتين وسطيتين.",
        conceptClue: "راجع السطر الأول من `Slide 12` تحت عنوان `2. Exploring the Neighborhood (Iteration 1)`.",
        watchOut: "تأكد إن التبديل بيتم بين مدينتين وسطيتين (`intermediate cities`) مع بقاء `A` ثابتة في البداية والنهاية."
      },
      whyEn: "Slide 12 explicitly states: 'In a TSP, the standard neighborhood generator is a 2-change (swap) operator, where we swap the positions of two intermediate cities to see if the route improves.'",
      explanationAr: {
        questionExplain: "العبارة بتختبر تعريف مُولّد الجيران المستخدم لحل `TSP` بخوارزمية `Hill Climbing` في `Slide 12`.",
        summary: "العبارة صحيحة (`True` — صح): مُولّد الجيران القياسي في هذا المثال هو مُعامل `2-change (swap)` الذي يبدّل موقعي مدينتين وسطيتين مع تثبيت البداية والنهاية عند `A`.",
        details: [
          "المدن الوسطى في المثال هي `B, C, D`، وتبديل أي مدينتين منهما يعطي جولة مجاورة صالحة تبدأ وتنتهي عند `A`.",
          "في الدورة `1` جربنا تبديل `(B, C)` ثم `(C, D)`، وفي الدورة `2` جربنا تبديل `(B, D)` ثم `(D, C)`."
        ],
        whyOthersWrong: "الاختيار (`False` — غلط) خاطئ لأن العبارة مطابقة نصياً لما ورد في `Slide 12`."
      }
    },
    {
      num: 25,
      type: "tf",
      questionEn: "True or False: In Iteration 1 of the 4-city TSP walkthrough starting from A → B → C → D → A (cost 95), swapping cities B and C produces A → C → B → D → A with an improved total cost of 80.",
      options: {
        T: "True (صح)",
        F: "False (غلط)"
      },
      answer: "F",
      hintAr: {
        questionExplain: "العبارة بتقول إن في الدورة الأولى (`Slide 12`) لما نبدّل المدينتين `B` و `C` في الجولة الابتدائية `A → B → C → D → A` (تكلفتها `95`)، المسار الناتج `A → C → B → D → A` بيدي تكلفة محسّنة بتساوي `80`.",
        conceptClue: "احسب طول `A → C → B → D → A` من جدول المسافات (`A→C = 15`, `C→B = 35`, `B→D = 25`, `D→A = 20`)، وقارن المجموع بالتكلفة المذكورة في العبارة وبنتيجة البديل الآخر في `Slide 12`.",
        watchOut: "ما تكتفيش بمراجعة اسم المسار الناتج بس — لازم تجمع الأربعة أضلاع وتقارن الناتج بالرقم المذكور في آخر العبارة!"
      },
      whyEn: "Swapping B and C gives A → C → B → D → A with cost 15 + 35 + 25 + 20 = 95 (No improvement). It is swapping C and D (A → B → D → C → A) that yields the improved cost of 80 (Slide 12).",
      explanationAr: {
        questionExplain: "العبارة بتختبر دقتك الحسابية في التمييز بين البديل `1` والبديل `2` خلال الدورة الأولى في `Slide 12`.",
        summary: "العبارة خاطئة (`False` — غلط): تبديل `B` و `C` يعطي المسار `A → C → B → D → A` بتكلفة `15 + 35 + 25 + 20 = 95` (لا يوجد تحسين)؛ أما التكلفة المحسّنة `80` فتنتج عن تبديل `C` و `D` (`A → B → D → C → A`).",
        details: [
          "البديل `1` (`Swap B and C`): `A → C → B → D → A` = `15 + 35 + 25 + 20 = 95` (`No improvement`).",
          "البديل `2` (`Swap C and D`): `A → B → D → C → A` = `10 + 25 + 30 + 15 = 80` (`Improvement found!`)."
        ],
        whyOthersWrong: "الاختيار (`True` — صح) خاطئ لأن مجموع مسافات `A → C → B → D → A` يساوي `95` وليس `80`."
      }
    },
    {
      num: 26,
      type: "tf",
      questionEn: "True or False: At termination in the 4-city TSP example (Slide 14), every neighboring move from A → B → D → C → A results in a worse or equal route, and the resulting optimal distance of 80 is also shared by its exact reverse clone A → C → D → B → A.",
      options: {
        T: "True (صح)",
        F: "False (غلط)"
      },
      answer: "T",
      hintAr: {
        questionExplain: "العبارة بتلخّص خطوة التوقف والاستنتاج النهائي في `Slide 14`: هل كل حركة مجاورة من `A → B → D → C → A` بتدي مسار أسوأ أو مساوٍ، وهل المسافة المثلى `80` مشتركة أيضاً مع النسخة العكسية المطابقة `A → C → D → B → A`؟",
        conceptClue: "راجع `5. Termination` و `Final Conclusion` في `Slide 14`: لماذا توقفت الخوارزمية، وما هو المسار العكسي المكتوب بين قوسين؟",
        watchOut: "اقرأ المسار المكتوب بين قوسين بالعكس وتأكد من مطابقته ومطابقة سبب التوقف لما جاء في `Slide 14`."
      },
      whyEn: "Slide 14 states that every neighboring move results in a higher cost (worse or equal route), terminating at A → B → D → C → A (or its exact reverse clone A → C → D → B → A) with minimal distance 80.",
      explanationAr: {
        questionExplain: "العبارة بتراجع الاستنتاج النهائي وسبب توقف خوارزمية `Hill Climbing` في `Slide 14`.",
        summary: "العبارة صحيحة (`True` — صح): تتوقف الخوارزمية لأن كل حركة مجاورة من `A → B → D → C → A` تؤدي لمسار أسوأ أو مساوٍ، والمسافة المثلى `80` تتحقق أيضاً في النسخة العكسية المطابقة `A → C → D → B → A`.",
        details: [
          "تبديل `B` و `D` أعطى `95` (أسوأ)، وتبديل `D` و `C` أعاد `95` (أسوأ)، وتبديل `B` و `C` يعطي النسخة العكسية `A → C → D → B → A` بتكلفة `80` (مساوٍ، وليس أفضل بصرامة).",
          "لذا لا توجد أي خطوة فورية تقلل التكلفة (`no immediate step downward in cost`), فتتوقف الخوارزمية عند `80` — وهي هنا مطابقة للأمثل العالمي لصغر حجم مسألة الأربع مدن."
        ],
        whyOthersWrong: "الاختيار (`False` — غلط) خاطئ لأن كلتا الجملتين في العبارة تطابقان نصاً ومعنى ما ورد في `Slide 14`."
      }
    }
  ]
});
