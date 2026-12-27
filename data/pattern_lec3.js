window.registerLecture('pattern', {
  id: 3,
  number: 3,
  pdfId: 'pattern-lec-3',
  badgeAr: 'المحاضرة 3',
  headerLabelEn: 'Lecture 03',
  titleEn: 'Bayes Classifier (Probability Review & Decision Rule)',
  titleAr: 'مراجعة الاحتمالات ونظرية بايز وقاعدة قرار بايز',
  subtitleAr: 'قواعد الاحتمالات الأساسية، الاحتمال الشرطي والمشترك والهامشي، نظرية بايز، قانون الاحتمال الكلي، PMF vs PDF، التباين والتغاير، وقاعدة قرار بايز',
  mcqs: [
    {
      num: 1,
      type: "mcq",
      questionEn: "In the probability review for Pattern Recognition (Slides 3–4), which statement correctly expresses the probability bounds and the equally-likely-outcomes calculation for a class of 100 students where 60 are female?",
      options: {
        A: "0 ≤ P(A) ≤ 1 (0 = impossible, 1 = certain, 0.5 = 50% chance), and for equally likely outcomes P(F) = 60 / 100 = 0.6 (60% probability)",
        B: "−1 ≤ P(A) ≤ 1, and P(F) = 100 / 60 = 1.67",
        C: "0 < P(A) < 1 strictly (impossible and certain events are excluded), and P(F) = 40 / 100 = 0.4",
        D: "P(A) can exceed 1 whenever there are more than 50 outcomes, and P(F) = 60 / 40 = 1.5"
      },
      answer: "A",
      hintAr: {
        questionExplain: "السؤال يختبر القواعد الأساسية للاحتمال ومثال الفصل المكون من `100` طالب (`60` طالبة) في `Slide 4`.",
        conceptClue: "تذكّر حدود أي احتمال `0 ≤ P(A) ≤ 1`، وقانون النتائج متساوية الاحتمال: «عدد طرق حدوث الحدث ÷ العدد الكلي للنتائج الممكنة».",
        watchOut: "الاحتمال لا يكون أبداً سالباً ولا أكبر من `1`، ويُسمح بالقيمتين الحديتين `0` (مستحيل) و `1` (مؤكد)."
      },
      whyEn: "Slide 4: 0 ≤ P(A) ≤ 1 (P(A)=0 impossible, P(A)=1 certain, P(A)=0.5 is 50% chance). For equally likely outcomes, P(F) = (Number of ways it can happen) / (Total number of outcomes) = 60 / 100 = 0.6 (60%).",
      explanationAr: {
        questionExplain: "السؤال يراجع تعريف الاحتمال وحدوده والمثال الافتتاحي في `Slides 3–4`.",
        summary: "أي احتمال يقع في الفترة المغلقة `0 ≤ P(A) ≤ 1` (حيث `0` مستحيل و `1` مؤكد و `0.5` فرصة `50%`)، وفي مثال الـ `100` طالب يكون احتمال اختيار طالبة `P(F) = 60 / 100 = 0.6` أي `60%`.",
        details: [
          "دافع مراجعة الاحتمالات في `Slide 3`: الإجابة عن مدى احتمالية نمط/فئة، تمثيل عدم اليقين `uncertainty`، تحديد الفئة الأرجح عند رصد خصائص، تقدير الاحتمالات من البيانات، واشتقاق `Bayes classifier` و `Naïve Bayes`.",
          "للنتائج متساوية الاحتمال (`Slide 4`): `P(Event) = (Number of ways it can happen) / (Total number of outcomes) = 60 / 100 = 0.6`."
        ],
        whyOthersWrong: "• الاختيار (B): خاطئ لأن الاحتمال لا يأخذ قيماً سالبة أو أكبر من `1`، والكسر `100 / 60` مقلوب.\n• الاختيار (C): خاطئ لأن `0` و `1` قيمتان مسموح بهما (متباينة `≤` لا `<`)، كما أن `40 / 100` هو احتمال عدم كون الطالب أنثى.\n• الاختيار (D): خاطئ لأن الاحتمال لا يتجاوز `1` أبداً مهما زاد عدد النتائج."
      }
    },
    {
      num: 2,
      type: "mcq",
      questionEn: "How are Sample Space (S) and Event defined, and how does an Event map to Pattern Recognition (Slides 5–6)?",
      options: {
        A: "The sample space S is a single outcome, and an event is always larger than S",
        B: "The sample space S contains only even numbers, and an event is a continuous feature vector",
        C: "The sample space S is the set of all possible outcomes (e.g., S = {1,2,3,4,5,6} for a die); an event is a subset of S (e.g., even A = {2,4,6} with P(A) = 3/6 = 0.5); in Pattern Recognition an event can be 'The object belongs to class C₁' (e.g., C₁ = Cat, C₂ = Dog)",
        D: "In Pattern Recognition, events and classes are unrelated to probability theory"
      },
      answer: "C",
      hintAr: {
        questionExplain: "السؤال يسأل عن تعريفي فضاء العينة `Sample Space (S)` والحدث `Event` وتطبيقهما في التعرف على الأنماط (`Slides 5–6`).",
        conceptClue: "فضاء العينة `S` يضم «كل» النتائج الممكنة، بينما الحدث `Event` هو «مجموعة جزئية» `subset` منه — فمثلاً عند رمي نرد يكون الحدث «عدد زوجي» هو `{2, 4, 6}` باحتمال `3/6 = 0.5`، وفي التعرف على الأنماط يمثل انتماء الكائن لفئة مثل `C₁ = Cat`.",
        watchOut: "الحدث لا يمكن أن يكون أكبر من فضاء العينة `S` لأنه مجموعة جزئية منه (`A ⊆ S`)."
      },
      whyEn: "Slides 5–6: Sample space S is the set of all possible outcomes (die roll: S = {1,2,3,4,5,6}); an event is a subset of S (even numbers A = {2,4,6}, P(A) = 3/6 = 0.5). In Pattern Recognition, an event might be 'The object belongs to class C₁' (e.g., C₁ = Cat, C₂ = Dog).",
      explanationAr: {
        questionExplain: "السؤال يختبر المفاهيم الأساسية لفضاء العينة والحدث وربطها بمفهوم الفئات في `Slides 5–6`.",
        summary: "فضاء العينة `S` هو مجموعة جميع النتائج الممكنة، والحدث `Event` هو مجموعة جزئية من `S` (مثل `A = {2, 4, 6}` باحتمال `3/6 = 0.5` عند رمي النرد)، وفي التعرف على الأنماط يمثل الحدث انتماء الكائن إلى فئة معينة مثل `C₁ = Cat` أو `C₂ = Dog`.",
        details: [
          "في `Slide 5`: رمي النرد يعطي `S = {1, 2, 3, 4, 5, 6}`، واحتمال العدد الزوجي `P(A) = |{2, 4, 6}| / 6 = 3/6 = 0.5`.",
          "في `Slide 6`: الحدث في التعرف على الأنماط هو عبارة مثل `The object belongs to class C₁`، وهو ما يمهد لتمثيل احتمالات الفئات رياضياً."
        ],
        whyOthersWrong: "• الاختيار (A): خاطئ لأن `S` هو جميع النتائج الممكنة لا نتيجة واحدة، والحدث مجموعة جزئية منه لا أكبر منه.\n• الاختيار (B): خاطئ لأن الأعداد الزوجية `{2, 4, 6}` هي «الحدث `A`» لا فضاء العينة `S`.\n• الاختيار (D): خاطئ لأن تمثيل الفئات كأحداث هو الجسر المباشر لبناء المصنف الإحصائي `Bayes Classifier`."
      }
    },
    {
      num: 3,
      type: "mcq",
      questionEn: "A dataset contains 200 images: 80 are cats and 120 are dogs (Slide 7). What are P(Cat) and P(Dog), and why are they called 'prior probabilities'?",
      options: {
        A: "P(Cat) = 0.8 and P(Dog) = 1.2; called prior because they are computed after extracting all image features",
        B: "P(Cat) = 80/200 = 0.4 and P(Dog) = 120/200 = 0.6 with P(Cat) + P(Dog) = 1; called prior probabilities because they describe class probabilities BEFORE observing any features",
        C: "P(Cat) = 80/120 = 0.67 and P(Dog) = 120/80 = 1.5; called prior because Dog is more common than Cat",
        D: "P(Cat) = 0.5 and P(Dog) = 0.5; prior probabilities must always be equal regardless of dataset counts"
      },
      answer: "B",
      hintAr: {
        questionExplain: "السؤال يختبر المسألة المحلولة في `Slide 7` (`200` صورة: `80` قطط و `120` كلاب) وسبب تسمية هذه الاحتمالات بـ «الاحتمالات القبلية» `prior probabilities`.",
        conceptClue: "اقسم عدد كل فئة على الإجمالي `200` وتأكد أن مجموعهما يساوي `1`. وكلمة `prior` تعني «مسبقاً / قبل» — قبل ماذا تحديداً في التعرف على الأنماط؟",
        watchOut: "لا تقسم `80` على `120`! المقام دائماً هو إجمالي الصور `200`، وتذكّر أن `Prior` تعني قبل ملاحظة أي خصائص `before observing features`."
      },
      whyEn: "Slide 7: P(Cat) = 80/200 = 0.4, P(Dog) = 120/200 = 0.6, and P(Cat) + P(Dog) = 1. They are called prior probabilities because they represent class probabilities before observing features.",
      explanationAr: {
        questionExplain: "السؤال يختبر حساب الاحتمالات القبلية ومعناها في التعرف على الأنماط كما وردت في `Slide 7`.",
        summary: "تبلغ الاحتمالات القبلية `P(Cat) = 80/200 = 0.4` و `P(Dog) = 120/200 = 0.6` ومجموعهما `1`، وتُسمى `prior probabilities` لأنها تصف احتمالات الفئات **قبل** رصد أي خصائص للكائن.",
        details: [
          "القاعدة المهمة في `Slide 7`: عندما تكون الفئات متنافية وتغطي كل الحالات، فإن مجموع احتمالاتها القبلية يساوي `1` (`P(Cat) + P(Dog) = 0.4 + 0.6 = 1`).",
          "تُقدَّر الاحتمالات القبلية من نسب تكرار كل فئة في مجموعة البيانات التدريبية، وتدخل لاحقاً كعنصر أساسي في نظرية بايز."
        ],
        whyOthersWrong: "• الاختيار (A): خاطئ لأن `1.2` ليس احتمالاً صالحاً، كما أن `prior` تُحسب قبل ملاحظة الخصائص لا بعدها.\n• الاختيار (C): خاطئ لأنه قسم عدد فئة على عدد الفئة الأخرى بدلاً من المجموع `200`.\n• الاختيار (D): خاطئ لأن الاحتمالات القبلية تعكس التوزيع الفعلي للفئات في البيانات ولا يشترط تساويها."
      }
    },
    {
      num: 4,
      type: "mcq",
      questionEn: "By the Complement Rule (Slide 8), if the probability that a patient has a disease is P(Disease) = 0.2, what is P(No Disease), and what notation represents the complement of event A?",
      options: {
        A: "Notation A², and P(No Disease) = 0.2² = 0.04",
        B: "Notation A⁻¹, and P(No Disease) = 1 / 0.2 = 5.0",
        C: "Notation A ∩ A, and P(No Disease) = 0.2",
        D: "Notation Aᶜ (meaning 'A does not happen'), with P(Aᶜ) = 1 − P(A), so P(No Disease) = 1 − 0.2 = 0.8"
      },
      answer: "D",
      hintAr: {
        questionExplain: "السؤال يختبر قاعدة المتمم `Complement Rule` ورمزه وحل مسألة `P(Disease) = 0.2` في `Slide 8`.",
        conceptClue: "المتمم `Aᶜ` يعني «عدم وقوع الحدث `A`»، ومجموع احتمال وقوع الحدث واحتمال عدم وقوعه يساوي `1` دائماً.",
        watchOut: "اطرح من `1` فقط: `1 − 0.2`، ولا تخلط بين المتمم `Aᶜ` والمعكوس أو التربيع."
      },
      whyEn: "Slide 8: Complement of A is written Aᶜ ('A does not happen'), with P(Aᶜ) = 1 − P(A). Thus P(No Disease) = 1 − 0.2 = 0.8.",
      explanationAr: {
        questionExplain: "السؤال يراجع قاعدة المتمم والمثال المحلول عليها في `Slide 8`.",
        summary: "يُرمز لمتمم الحدث `A` بالرمز `Aᶜ` (ويعني عدم وقوع `A`)، وقانونه `P(Aᶜ) = 1 − P(A)`؛ وبالتالي `P(No Disease) = 1 − 0.2 = 0.8`.",
        details: [
          "الحدث `A` ومتممه `Aᶜ` متنافيان ويشكلان معاً فضاء العينة بالكامل، لذلك `P(A) + P(Aᶜ) = 1`.",
          "يمكن أيضاً استخدام الرمز `A'` للمتمم كما سيظهر في جدول المرض والحمّى في `Slides 12–15`."
        ],
        whyOthersWrong: "• الاختيار (A): خاطئ لأن `A²` ليست رمز المتمم و `0.04` تمثل احتمال وقوع حدثين مستقلين كلاهما باحتمال `0.2`.\n• الاختيار (B): خاطئ لأن `5.0 > 1` ليس احتمالاً صالحاً.\n• الاختيار (C): خاطئ لأن `A ∩ A = A` يعطي نفس الحدث لا متممه."
      }
    },
    {
      num: 5,
      type: "mcq",
      questionEn: "In a group of 100 students, 60 study AI, 50 study IoT, and 20 study BOTH (Slide 9). Using the Addition Rule, what is the probability that a randomly selected student studies AI OR IoT, and why do we subtract P(A ∩ I)?",
      options: {
        A: "P(A ∪ I) = 0.6 + 0.5 − 0.2 = 0.9 (90%); we subtract P(A ∩ I) because the students studying both were counted twice",
        B: "P(A ∪ I) = 0.6 + 0.5 = 1.1 (110%); we never subtract the intersection",
        C: "P(A ∪ I) = 0.6 + 0.5 + 0.2 = 1.3; we add the intersection to boost the union",
        D: "P(A ∪ I) = 0.6 × 0.5 = 0.3 (30%); union always equals the product of individual probabilities"
      },
      answer: "A",
      hintAr: {
        questionExplain: "السؤال يطبّق قاعدة الجمع `Addition Rule` على مثال طلاب `AI` و `IoT` في `Slide 9` ويسأل عن سبب طرح التقاطع `P(A ∩ I)`.",
        conceptClue: "استخدم `P(A ∪ I) = P(A) + P(I) − P(A ∩ I)` حيث `P(A) = 0.6` و `P(I) = 0.5` و `P(A ∩ I) = 0.2`. وفكّر: الطلاب الـ `20` الذين يدرسون المادتين دخلوا ضمن الـ `60` ودخلوا أيضاً ضمن الـ `50`!",
        watchOut: "لو نسيت طرح التقاطع لحصلت على `1.1 > 1` وهو مستحيل رياضياً لأن التقاطع حُسب مرتين!"
      },
      whyEn: "Slide 9: P(A ∪ I) = P(A) + P(I) − P(A ∩ I) = 0.6 + 0.5 − 0.2 = 0.9 (90%). We subtract the intersection P(A ∩ I) because it was counted twice.",
      explanationAr: {
        questionExplain: "السؤال يختبر قانون الجمع `Addition Rule` والمثال الرقمي والسبب المنطقي لطرح التقاطع في `Slide 9`.",
        summary: "احتمال أن يدرس الطالب `AI` أو `IoT` هو `P(A ∪ I) = 0.6 + 0.5 − 0.2 = 0.9` (`90%`)، ونطرح `P(A ∩ I)` لأن المشتركين في المادتين تم عدّهم مرتين.",
        details: [
          "الرموز في `Slide 9`: الاتحاد `A ∪ B` يعني `A OR B`، والتقاطع `A ∩ B` يعني `A AND B`.",
          "عدد الطلاب الذين يدرسون `AI` فقط = `60 − 20 = 40`، و `IoT` فقط = `50 − 20 = 30`، والمادتين معاً = `20` ← المجموع `40 + 30 + 20 = 90` طالباً من `100` (`0.9`)."
        ],
        whyOthersWrong: "• الاختيار (B): خاطئ لأن `1.1` يتجاوز `1` بسبب إهمال طرح التقاطع المحسوب مرتين.\n• الاختيار (C): خاطئ لأن جمع التقاطع يضاعف الخطأ إلى `1.3`.\n• الاختيار (D): خاطئ لأن ضرب الاحتمالين `P(A)P(B)` يُستخدم للتقاطع `AND` للأحداث المستقلة وليس للاتحاد `OR`."
      }
    },
    {
      num: 6,
      type: "mcq",
      questionEn: "When are two events A and B called 'independent', and when flipping a fair coin twice (Slide 10), what is the probability of getting Head on BOTH the first flip (A) and second flip (B)?",
      options: {
        A: "Independent means A and B can never occur together; P(A ∩ B) = 0",
        B: "Independent means P(A ∩ B) = P(A) + P(B); so P(A ∩ B) = 0.5 + 0.5 = 1.0",
        C: "Independent means knowing one occurred does not change the probability of the other, so P(A ∩ B) = P(A)P(B) = 0.5 × 0.5 = 0.25",
        D: "Independent means P(A | B) = 1; so P(A ∩ B) = 0.5"
      },
      answer: "C",
      hintAr: {
        questionExplain: "السؤال يختبر تعريف الأحداث المستقلة `Independent Events` وحساب احتمال ظهور صورة `Head` في رميتين متتاليتين لعملة عادلة (`Slide 10`).",
        conceptClue: "هل معرفة نتيجة الرمية الأولى تغيّر احتمال الرمية الثانية؟ لا! وعندها يكون احتمال وقوعهما معاً `P(A ∩ B) = P(A) × P(B)`.",
        watchOut: "فخ شائع جداً: لا تخلط بين «أحداث مستقلة» (`Independent`: `P(A ∩ B) = P(A)P(B)`) وبين «أحداث متنافية» (`Mutually exclusive`: `P(A ∩ B) = 0`)!"
      },
      whyEn: "Slide 10: Two events are independent if knowing one occurred does not change the probability of the other; then P(A ∩ B) = P(A)P(B). For two coin flips: P(A ∩ B) = 0.5 × 0.5 = 0.25.",
      explanationAr: {
        questionExplain: "السؤال يغطي تعريف وقانون ومثال الأحداث المستقلة في `Slide 10`.",
        summary: "يكون الحدثان مستقلين إذا لم تغيّر معرفة وقوع أحدهما من احتمال وقوع الآخر، ويُحسب تقاطعهما بالضرب `P(A ∩ B) = P(A)P(B)`؛ وفي رميتين للعملة يكون `P(A ∩ B) = 0.5 × 0.5 = 0.25`.",
        details: [
          "فضاء العينة لرميتين هو `{HH, HT, TH, TT}` (أربع نتائج متساوية الاحتمال)، وحدث صورتين معاً `{HH}` احتماله `1/4 = 0.25`.",
          "رياضياً، الاستقلال يكافئ `P(A | B) = P(A)` و `P(B | A) = P(B)`."
        ],
        whyOthersWrong: "• الاختيار (A): خاطئ لأن عدم إمكانية وقوع الحدثين معاً (`P(A ∩ B) = 0`) هو تعريف التنافي `Mutually exclusive` وليس الاستقلال.\n• الاختيار (B): خاطئ لأن الجمع للاتحاد لا للتقاطع.\n• الاختيار (D): خاطئ لأن `P(A | B) = 1` يعني اعتماداً تاماً لا استقلالاً (للمستقلين `P(A | B) = P(A) = 0.5`)."
      }
    },
    {
      num: 7,
      type: "mcq",
      questionEn: "In the 100-patient medical dataset (Slides 11–12: Disease & Fever = 30, No Disease & Fever = 20, Disease & No Fever = 10, No Disease & No Fever = 40), what is the conditional probability P(Disease | Fever)?",
      options: {
        A: "0.30 (30%)",
        B: "0.60 (60%)",
        C: "0.75 (75%)",
        D: "0.40 (40%)"
      },
      answer: "B",
      hintAr: {
        questionExplain: "السؤال يطلب حساب الاحتمال الشرطي `P(A | B) = P(Disease | Fever)` من جدول الـ `100` مريض في `Slide 12`.",
        conceptClue: "استخدم قانون الاحتمال الشرطي `P(A | B) = P(A ∩ B) / P(B)`: البسط هو نسبة من لديهم المرض والحمّى معاً (`30/100 = 0.3`)، والمقام هو نسبة كل من لديهم حمّى (`50/100 = 0.5`)!",
        watchOut: "راقب المقام جيداً! الشرط المعطى هو `Fever (B)` (إجماليهم `50`) وليس `Disease (A)` (إجماليهم `40`) ولا كل المرضى (`100`)!"
      },
      whyEn: "Slides 11–12: P(A | B) = P(A ∩ B) / P(B) = (30/100) / (50/100) = 0.3 / 0.5 = 0.6 (60%). Among patients who have fever, 60% have the disease.",
      explanationAr: {
        questionExplain: "السؤال يختبر المسألة المحلولة الثالثة (`Solved Problem 3: Conditional Probability`) في `Slides 11–12`.",
        summary: "الاحتمال الشرطي لإصابة المريض بالمرض علماً بوجود الحمّى هو `P(Disease | Fever) = P(A ∩ B) / P(B) = 0.3 / 0.5 = 0.6` (`60%`).",
        details: [
          "من الجدول (`Slide 12`): عدد مرضى `Disease & Fever` هو `30` ← `P(A ∩ B) = 30/100 = 0.3`.",
          "إجمالي صف `Fever (B)` هو `30 + 20 = 50` ← `P(B) = 50/100 = 0.5`.",
          "بالتعويض: `P(A | B) = 0.3 / 0.5 = 30 / 50 = 0.6` — أي أن `60%` من أصحاب الحمّى مصابون بالمرض."
        ],
        whyOthersWrong: "• الاختيار (A): خاطئ لأن `0.30` هو الاحتمال المشترك `P(Disease ∩ Fever)` (مقسوماً على `100`) وليس الاحتمال الشرطي.\n• الاختيار (C): خاطئ لأن `0.75 = 0.3 / 0.4` هو الاحتمال الشرطي المعكوس `P(Fever | Disease)`!\n• الاختيار (D): خاطئ لأن `0.40 = 40 / 100` هو الاحتمال الهامشي `P(Disease)`."
      }
    },
    {
      num: 8,
      type: "mcq",
      questionEn: "Using the same 100-patient table (Slide 13: Disease & Fever = 30, No Disease & Fever = 20, Disease & No Fever = 10, No Disease & No Fever = 40), what does 'Joint Probability' mean, and what are P(Disease, Fever) and P(Disease, No Fever)?",
      options: {
        A: "Probability of one event regardless of another; P(Disease, Fever) = 0.4 and P(Disease, No Fever) = 0.5",
        B: "Probability of one event given another occurred; P(Disease, Fever) = 0.6 and P(Disease, No Fever) = 0.75",
        C: "Probability of either event occurring (OR); P(Disease, Fever) = 0.6 and P(Disease, No Fever) = 0.8",
        D: "Probability of two events occurring TOGETHER (AND), written P(A, B) or P(A ∩ B); P(Disease, Fever) = 30/100 = 0.3 and P(Disease, No Fever) = 10/100 = 0.1"
      },
      answer: "D",
      hintAr: {
        questionExplain: "السؤال يختبر تعريف وحساب الاحتمال المشترك `Joint Probability` من جدول المرض والحمّى في `Slide 13`.",
        conceptClue: "الاحتمال المشترك `P(A, B)` أو `P(A ∩ B)` يعني وقوع الحدثين **معاً** (`AND`) — فاقرأ الخلية المقابلة من الجدول واقسمها على الإجمالي الكلي `100`!",
        watchOut: "لا تقسم على مجموع الصف أو العمود عند حساب الاحتمال المشترك — القسمة دائماً على المجموع الكلي للجدول `100`."
      },
      whyEn: "Slide 13: Joint probability P(A, B) or P(A ∩ B) is the probability of two events occurring together (AND). From the 100-patient table: P(Disease, Fever) = 30/100 = 0.3 and P(Disease, No Fever) = 10/100 = 0.1.",
      explanationAr: {
        questionExplain: "السؤال يراجع مفهوم وحساب `Joint Probability` في `Slide 13`.",
        summary: "الاحتمال المشترك `P(A, B)` أو `P(A ∩ B)` هو احتمال وقوع حدثين **معاً** (`AND`)؛ ومن جدول الـ `100` مريض نحصل على `P(Disease, Fever) = 30/100 = 0.3` و `P(Disease, No Fever) = 10/100 = 0.1`.",
        details: [
          "بقية الاحتمالات المشتركة في الجدول: `P(No Disease, Fever) = 20/100 = 0.2`، و `P(No Disease, No Fever) = 40/100 = 0.4`.",
          "مجموع كل الخلايا المشتركة الأربعة يساوي `0.3 + 0.1 + 0.2 + 0.4 = 1.0` دائماً."
        ],
        whyOthersWrong: "• الاختيار (A): خاطئ لأنه يصف الاحتمال الهامشي `Marginal Probability` (`0.4` و `0.5`).\n• الاختيار (B): خاطئ لأنه يصف الاحتمال الشرطي `Conditional Probability` (`0.6` و `0.75`).\n• الاختيار (C): خاطئ لأن `OR` يخص الاتحاد `Union` وليس الاحتمال المشترك `AND`."
      }
    },
    {
      num: 9,
      type: "mcq",
      questionEn: "What is a 'Marginal Probability' (Slide 14), and how is P(Disease) obtained from the joint probabilities in the 100-patient table?",
      options: {
        A: "The probability of one variable regardless of another variable; P(Disease) = P(Disease, Fever) + P(Disease, noFever) = 0.3 + 0.1 = 0.4",
        B: "The ratio of two conditional probabilities; P(Disease) = 0.6 / 0.75 = 0.8",
        C: "The product of two joint probabilities; P(Disease) = 0.3 × 0.1 = 0.03",
        D: "The difference between Fever and No Fever probabilities; P(Disease) = 0.5 − 0.3 = 0.2"
      },
      answer: "A",
      hintAr: {
        questionExplain: "السؤال يختبر تعريف وحساب الاحتمال الهامشي `Marginal Probability` في `Slide 14`.",
        conceptClue: "كلمة `Marginal` جاءت من «هامش الجدول» (عمود أو صف المجاميع `Total`)! فنحن نجمع الاحتمالات المشتركة عبر كل حالات المتغير الآخر (`Fever` و `noFever`) لنحصل على احتمال `Disease` بغض النظر عن الحمّى.",
        watchOut: "العملية هي «جمع» الاحتمالات المشتركة (`0.3 + 0.1`) وليست ضرباً أو قسمة!"
      },
      whyEn: "Slide 14: A marginal probability is the probability of one variable regardless of another variable: P(Disease) = P(Disease, Fever) + P(Disease, noFever) = 0.3 + 0.1 = 0.4 (= 40/100).",
      explanationAr: {
        questionExplain: "السؤال يغطي تعريف ومعادلة الاحتمال الهامشي `Marginal Probability` في `Slide 14`.",
        summary: "الاحتمال الهامشي هو احتمال متغير واحد بغض النظر عن المتغير الآخر `regardless of another variable`، ويُحسب بجمع الاحتمالات المشتركة: `P(Disease) = P(Disease, Fever) + P(Disease, noFever) = 0.3 + 0.1 = 0.4`.",
        details: [
          "بالمثل نحصل على الاحتمال الهامشي للحمّى: `P(Fever) = P(Disease, Fever) + P(No Disease, Fever) = 0.3 + 0.2 = 0.5` (`50/100`).",
          "تذكر `Slide 14` أن فكرة التهميش (الجمع على المتغيرات الأخرى) أساسية جداً عند التعامل مع التوزيعات الاحتمالية `probability distributions`."
        ],
        whyOthersWrong: "• الاختيار (B): خاطئ لأن القسمة `0.6 / 0.75` لا تمثل تعريف الاحتمال الهامشي وتعطي `0.8`.\n• الاختيار (C): خاطئ لأن ضرب الاحتمالات المشتركة يعطي `0.03` وهو بلا معنى هنا.\n• الاختيار (D): خاطئ لأن `0.5 − 0.3 = 0.2` يعطي `P(No Disease, Fever)` لا `P(Disease)`."
      }
    },
    {
      num: 10,
      type: "mcq",
      questionEn: "From the Multiplication Rule and the 100-patient table (Slide 15), how is P(A ∩ B) written in terms of conditional probability, and what is the value of P(Fever | Disease) = P(B | A) compared to P(Disease | Fever) = P(A | B)?",
      options: {
        A: "P(A ∩ B) = P(A | B) / P(B); and P(B | A) = P(A | B) = 0.6",
        B: "P(A ∩ B) = P(A | B) + P(B); and P(B | A) = 0.4",
        C: "P(A ∩ B) = P(A | B) P(B); and P(Fever | Disease) = 0.3 / 0.4 = 0.75 (75%), which differs from P(Disease | Fever) = 0.3 / 0.5 = 0.60 (60%)",
        D: "P(A ∩ B) = P(A) − P(B); and P(Fever | Disease) = 0.5 / 0.4 = 1.25"
      },
      answer: "C",
      hintAr: {
        questionExplain: "السؤال يختبر قاعدة الضرب `Multiplication Rule` والتمييز بين `P(A | B)` و `P(B | A)` في `Slide 15`.",
        conceptClue: "أعد ترتيب `P(A | B) = P(A ∩ B) / P(B)` بضرب الطرفين في `P(B)` لتحصل على قاعدة الضرب! ثم احسب `P(B | A) = P(A ∩ B) / P(A) = 0.3 / 0.4` وقارنها بـ `0.6`.",
        watchOut: "تذكر دائماً أن `P(A | B) ≠ P(B | A)` عموماً! المقام يتغير من `P(B) = 0.5` إلى `P(A) = 0.4`."
      },
      whyEn: "Slide 15: Multiplication Rule gives P(A ∩ B) = P(A | B)P(B). In the 100-patient table, P(B | A) = P(Fever | Disease) = 0.3 / 0.4 = 0.75 (75%), whereas P(A | B) = P(Disease | Fever) = 0.3 / 0.5 = 0.60 (60%).",
      explanationAr: {
        questionExplain: "السؤال يختبر قاعدة الضرب `Multiplication Rule` وعدم تماثل الاحتمال الشرطي في `Slide 15`.",
        summary: "تنص قاعدة الضرب على `P(A ∩ B) = P(A | B) P(B)` (وكذلك `P(B | A) P(A)`)، وفي جدول الـ `100` مريض نجد أن `P(Fever | Disease) = 0.3 / 0.4 = 0.75` (`75%`) وهو مختلف عن `P(Disease | Fever) = 0.3 / 0.5 = 0.60` (`60%`).",
        details: [
          "تحقق بقاعدة الضرب من الاتجاهين: `P(A | B) P(B) = 0.6 × 0.5 = 0.3`، وأيضاً `P(B | A) P(A) = 0.75 × 0.4 = 0.3` — كلاهما يساوي `P(A ∩ B) = 0.3`!",
          "هذه المساواة بين الصيغتين `P(A | B) P(B) = P(B | A) P(A)` هي بالضبط الخطوة التي تشتق منها نظرية بايز في `Slide 16`."
        ],
        whyOthersWrong: "• الاختيار (A): خاطئ لأن قاعدة الضرب تضرب في `P(B)` لا تقسم عليه، ولأن `P(B | A) = 0.75 ≠ 0.6`.\n• الاختيار (B): خاطئ لأنه استبدل الضرب بالجمع وأعطى قيمة `P(A) = 0.4` بدلاً من `P(B | A) = 0.75`.\n• الاختيار (D): خاطئ لأن الطرح غير صحيح وقيمة `1.25 > 1` مستحيلة لاحتمال."
      }
    },
    {
      num: 11,
      type: "mcq",
      questionEn: "In Bayes' Theorem for Pattern Recognition, P(Cᵢ | X) = [P(X | Cᵢ) P(Cᵢ)] / P(X) (Slide 16), which option correctly names ALL FOUR probability terms?",
      options: {
        A: "P(Cᵢ) = Posterior, P(X | Cᵢ) = Evidence, P(X) = Prior, P(Cᵢ | X) = Likelihood",
        B: "P(Cᵢ) = Prior probability, P(X | Cᵢ) = Likelihood, P(X) = Evidence, P(Cᵢ | X) = Posterior probability",
        C: "P(Cᵢ) = Evidence, P(X | Cᵢ) = Posterior probability, P(X) = Likelihood, P(Cᵢ | X) = Prior probability",
        D: "P(Cᵢ) = Likelihood, P(X | Cᵢ) = Prior probability, P(X) = Posterior probability, P(Cᵢ | X) = Evidence"
      },
      answer: "B",
      hintAr: {
        questionExplain: "السؤال يختبر التسمية الدقيقة للمصطلحات الأربعة في معادلة نظرية بايز للتعرف على الأنماط (`Slide 16`).",
        conceptClue: "فكّر بالمعنى الزمني والسببي: `P(Cᵢ)` احتمال الفئة قبل رؤية الخصائص (`Prior`)، و `P(X | Cᵢ)` مدى ترجيح ظهور الخصائص `X` لو كانت الفئة `Cᵢ` (`Likelihood`)، و `P(X)` الدليل المرصود في المقام (`Evidence`)، و `P(Cᵢ | X)` الاحتمال المحدَّث للفئة بعد رؤية `X` (`Posterior`).",
        watchOut: "الفخ الأشهر هو الخلط بين `Likelihood` (`P(X | Cᵢ)`) وبين `Posterior` (`P(Cᵢ | X)`) — لاحظ موقع الشرط `|`!"
      },
      whyEn: "Slide 16: In P(Cᵢ | X) = [P(X | Cᵢ) P(Cᵢ)] / P(X), where Cᵢ is class and X is observed feature vector: P(Cᵢ) = prior probability, P(X | Cᵢ) = likelihood, P(X) = evidence, and P(Cᵢ | X) = posterior probability.",
      explanationAr: {
        questionExplain: "السؤال يغطي المعادلة المحورية للتعرف الإحصائي على الأنماط وتسمية حدودها الأربعة في `Slide 16`.",
        summary: "في معادلة بايز `P(Cᵢ | X) = [P(X | Cᵢ) P(Cᵢ)] / P(X)`: يُسمى `P(Cᵢ)` الاحتمال القبلي `Prior`، و `P(X | Cᵢ)` الإمكان/الترجيح `Likelihood`، و `P(X)` الدليل `Evidence`، و `P(Cᵢ | X)` الاحتمال البعدي `Posterior`.",
        details: [
          "الاشتقاق المباشر في `Slide 16`: نبدأ من `P(A | B) = P(A ∩ B) / P(B)` ونعوض بـ `P(A ∩ B) = P(B | A) P(A)` فنحصل على `P(A | B) = [P(B | A) P(A)] / P(B)`.",
          "نستبدل `A` بالفئة `Cᵢ` و `B` بمتجه الخصائص المرصود `X` فنحصل على أساس التصنيف البايزي `Bayesian classification`."
        ],
        whyOthersWrong: "• الاختيار (A): خاطئ لأنه خلط تسميات الحدود الأربعة بالكامل.\n• الاختيار (C): خاطئ لأنه عكس بين `Prior` و `Posterior` و `Likelihood` و `Evidence`.\n• الاختيار (D): خاطئ لأن `P(X)` في المقام هو `Evidence` لا `Posterior`، و `P(Cᵢ | X)` هو `Posterior` لا `Evidence`."
      }
    },
    {
      num: 12,
      type: "mcq",
      questionEn: "In the Disease (A) and Fever (B) interpretation of Bayes' Theorem (Slide 19), which option correctly matches Prior, Likelihood, and Posterior with their intuitive meanings and exact values?",
      options: {
        A: "Prior P(A) = 75% (updated belief); Likelihood P(B | A) = 60% (initial belief); Posterior P(A | B) = 40%",
        B: "Prior P(B) = 50%; Likelihood P(A | B) = 60%; Posterior P(B | A) = 75%",
        C: "Prior P(A) = 60%; Likelihood P(B | A) = 40%; Posterior P(A | B) = 30%",
        D: "Prior P(A) = 40% ('What did I believe before?' — initial probability before seeing fever); Likelihood P(B | A) = 75% ('How expected is this evidence?' — P(fever | disease)); Posterior P(A | B) = 60% ('What do I believe now?' — updated probability of disease after seeing fever)"
      },
      answer: "D",
      hintAr: {
        questionExplain: "السؤال يختبر الشرح الحدسي والأرقام الثلاثة (`40%`, `75%`, `60%`) للقبلي والترجيح والبعدي في مثال المرض `A` والحمّى `B` (`Slide 19`).",
        conceptClue: "تتبّع مسار التحديث في `Slide 19`: `Prior —(new evidence)→ Posterior`؛ اربط كل مصطلح من الثلاثة (`Prior`, `Likelihood`, `Posterior`) بسؤاله الحدسي وقيمته المحسوبة من جدول الـ `100` مريض (`P(A)`, `P(B | A)`, `P(A | B)`).",
        watchOut: "تذكّر القاعدة في `Slide 19`: `Likelihood` هو احتمال الدليل علماً بالفرضية، بينما `Posterior` هو الاحتمال المحدَّث للفرضية بعد رؤية الدليل."
      },
      whyEn: "Slide 19 (A = Disease, B = Fever): Prior P(A) = 40% (initial probability before evidence), Likelihood P(B | A) = 0.3/0.4 = 0.75 = 75% (probability of fever given disease), Posterior P(A | B) = 0.3/0.5 = 0.6 = 60% (updated probability of disease after seeing fever).",
      explanationAr: {
        questionExplain: "السؤال يختبر التفسير العملي والرقمي لنظرية بايز في `Slide 19`.",
        summary: "القبلي `Prior` هو `P(A) = 40%` (الاعتقاد الأولي قبل رؤية الحمّى)، والترجيح `Likelihood` هو `P(B | A) = 0.3/0.4 = 75%` (احتمال ظهور الدليل/الحمّى لو كان المرض موجوداً)، والبعدي `Posterior` هو `P(A | B) = 0.3/0.5 = 60%` (الاعتقاد المحدّث بالمرض بعد رؤية الحمّى).",
        details: [
          "الأسئلة الثلاثة في `Slide 19`: `Prior` = ماذا كنت أعتقد سابقاً؟، `Likelihood` = ما مدى توقع هذا الدليل؟، `Posterior` = ماذا أعتقد الآن؟.",
          "تحقق بنظرية بايز: `P(A | B) = [P(B | A) × P(A)] / P(B) = (0.75 × 0.4) / 0.5 = 0.3 / 0.5 = 0.6` (`60%`) — لاحظ كيف رفعت ملاحظة الحمّى احتمال المرض من `40%` إلى `60%`!"
        ],
        whyOthersWrong: "• الاختيار (A): خاطئ لأنه بدّل قيم ومعاني المصطلحات الثلاثة.\n• الاختيار (B): خاطئ لأن الفرضية المطلوب استنتاجها هي المرض `A` والدليل هو الحمّى `B`، فالقبلي هو `P(A) = 40%` لا `P(B)`، والبعدي هو `P(A | B)` لا `P(B | A)`.\n• الاختيار (C): خاطئ لأن كل القيم الثلاث غير مطابقة لحسابات الجدول (`0.4`, `0.75`, `0.6`)."
      }
    },
    {
      num: 13,
      type: "mcq",
      questionEn: "For mutually exclusive and exhaustive classes C₁, C₂, …, Cₖ, which formula is the MATHEMATICALLY CORRECT Total Probability Rule for computing the evidence P(X) (Slides 17–18)?",
      options: {
        A: "P(X) = Σᵢ₌₁ᵏ P(X | Cᵢ) P(Cᵢ)",
        B: "P(X) = Σᵢ₌₁ᵏ P(Cᵢ | X) P(Cᵢ)",
        C: "P(X) = Πᵢ₌₁ᵏ [P(X | Cᵢ) + P(Cᵢ)]",
        D: "P(X) = Σᵢ₌₁ᵏ P(Cᵢ) / P(X | Cᵢ)"
      },
      answer: "A",
      hintAr: {
        questionExplain: "السؤال يختبر الصيغة الرياضية الصحيحة لقانون الاحتمال الكلي `Total Probability Rule` لحساب الدليل `P(X)` في نظرية بايز (`Slides 17–18`).",
        conceptClue: "كيف نحصل على `P(X)` بجمع الاحتمالات المشتركة `P(X ∩ Cᵢ)` عبر كل الفئات `Cᵢ`؟ طبّق قاعدة الضرب: `P(X ∩ Cᵢ) = P(X | Cᵢ) P(Cᵢ)`، تماماً كما حُسبت في مثال القط والكلب: `P(X | Cat)P(Cat) + P(X | Dog)P(Dog)`!",
        watchOut: "احذر بشدة من خطأ مطبعي وقع في مربع القانون بـ `Slides 18 & 22`! تذكّر دائماً أن المطلوب هو `P(X | Cᵢ) P(Cᵢ)` لأننا لا نعرف `P(Cᵢ | X)` أصلاً قبل حساب `P(X)`!"
      },
      whyEn: "By marginalization and the multiplication rule, P(X) = Σᵢ P(X ∩ Cᵢ) = Σᵢ P(X | Cᵢ) P(Cᵢ), exactly as computed on Slide 17 and the right side of Slide 18: P(X|Cat)P(Cat) + P(X|Dog)P(Dog). (Note: Slides 18 & 22 had a slide typo writing P(Cᵢ|X)P(Cᵢ) inside the boxed formula.)",
      explanationAr: {
        questionExplain: "السؤال يرسّخ الصيغة الرياضية الصحيحة لقانون الاحتمال الكلي `Total Probability Rule` وينبّه لخطأ مطبعي مهم في السلايدات.",
        summary: "الصيغة الرياضية الصحيحة لقانون الاحتمال الكلي هي `P(X) = Σᵢ₌₁ᵏ P(X | Cᵢ) P(Cᵢ)`، حيث نضرب كل ترجيح `P(X | Cᵢ)` في الاحتمال القبلي لفئته `P(Cᵢ)` ثم نجمع على جميع الفئات.",
        details: [
          "الاشتقاق الرياضي: بما أن الفئات `C₁, …, Cₖ` متنافية وتغطي فضاء العينة، فإن `P(X) = Σᵢ P(X ∩ Cᵢ)`، وبقاعدة الضرب `P(X ∩ Cᵢ) = P(X | Cᵢ) P(Cᵢ)` نحصل على `P(X) = Σᵢ P(X | Cᵢ) P(Cᵢ)`.",
          "تنبيه هام جداً حول خطأ مطبعي في السلايدات (`Slides 18 & 22`): كُتب خطأً داخل صندوق القانون في `Slide 18` و `Slide 22` الصيغة `P(Cᵢ | X) P(Cᵢ)`، بينما الحل الرقمي بجانبها مباشرة في `Slide 17` والجانب الأيمن من `Slide 18` استخدم الصيغة الصحيحة `P(X | Cat)P(Cat) + P(X | Dog)P(Dog)`! احفظ وطبّق دائماً الصيغة الصحيحة `P(X | Cᵢ) P(Cᵢ)`."
        ],
        whyOthersWrong: "• الاختيار (B): خاطئ رياضياً (رغم وروده كخطأ مطبعي في صندوقي `Slides 18 & 22`) لأن `P(Cᵢ | X) P(Cᵢ)` لا تساوي `P(X ∩ Cᵢ)` أصلاً، كما أن `P(Cᵢ | X)` هو المجهول الذي نستخدم `P(X)` لحسابه!\n• الاختيار (C): خاطئ لأن القانون يجمع التقاطعات ولا يضرب حواصل جمع.\n• الاختيار (D): خاطئ لأن القسمة `P(Cᵢ) / P(X | Cᵢ)` لا تمثل احتمالاً مشتركاً."
      }
    },
    {
      num: 14,
      type: "mcq",
      questionEn: "In the Cat vs. Dog Bayes' Theorem example (Slide 17), we are given P(Cat) = 0.4, P(Dog) = 0.6, P(PointedEars | Cat) = 0.8, and P(PointedEars | Dog) = 0.3. What is the total probability (evidence) P(PointedEars) = P(X)?",
      options: {
        A: "0.32",
        B: "0.18",
        C: "0.50",
        D: "1.10"
      },
      answer: "C",
      hintAr: {
        questionExplain: "السؤال يطلب الخطوة الأولى من مثال القط والكلب (`Slide 17`): حساب الدليل `P(X) = P(PointedEars)` بقانون الاحتمال الكلي.",
        conceptClue: "طبّق `P(X) = P(X | Cat)P(Cat) + P(X | Dog)P(Dog)`: احسب `0.8 × 0.4` ثم احسب `0.3 × 0.6` واجمع الناتجين!",
        watchOut: "لا تكتفِ بأحد الحدين (`0.32` أو `0.18`) — فكلاهما احتمال مشترك منفرد، والمطلوب هو مجموعهما."
      },
      whyEn: "Slide 17: P(X) = P(X | Cat)P(Cat) + P(X | Dog)P(Dog) = (0.8 × 0.4) + (0.3 × 0.6) = 0.32 + 0.18 = 0.50.",
      explanationAr: {
        questionExplain: "السؤال يختبر الحساب المباشر للمقام (الدليل `P(X)`) في مثال القط والكلب في `Slide 17`.",
        summary: "بتطبيق قانون الاحتمال الكلي: `P(PointedEars) = (0.8 × 0.4) + (0.3 × 0.6) = 0.32 + 0.18 = 0.50`.",
        details: [
          "مساهمة فئة القطط: `P(PointedEars ∩ Cat) = 0.8 × 0.4 = 0.32`.",
          "مساهمة فئة الكلاب: `P(PointedEars ∩ Dog) = 0.3 × 0.6 = 0.18`.",
          "المجموع الكلي للدليل: `P(X) = 0.32 + 0.18 = 0.50` — أي أن `50%` من الحيوانات في هذه البيانات لها آذان مدببة."
        ],
        whyOthersWrong: "• الاختيار (A): خاطئ لأن `0.32` يمثل حد القطط وحده `P(X ∩ Cat)` دون إضافة حد الكلاب.\n• الاختيار (B): خاطئ لأن `0.18` يمثل حد الكلاب وحده `P(X ∩ Dog)`.\n• الاختيار (D): خاطئ لأن `1.10 = 0.8 + 0.3` جمع الترجيحين دون ضربهما في الاحتمالين القبليين، وهو رقم مستحيل كاحتمال."
      }
    },
    {
      num: 15,
      type: "mcq",
      questionEn: "Continuing the Cat vs. Dog example (Slide 17: P(Cat) = 0.4, P(Dog) = 0.6, P(X | Cat) = 0.8, P(X | Dog) = 0.3, and P(X) = 0.5), what are the posterior probabilities P(Cat | X) and P(Dog | X), and which class does the Bayes classifier choose?",
      options: {
        A: "P(Cat | X) = 0.32 and P(Dog | X) = 0.18 → chooses Cat",
        B: "P(Cat | X) = 0.64 and P(Dog | X) = 0.36 → chooses Cat because P(Cat | X) > P(Dog | X)",
        C: "P(Cat | X) = 0.40 and P(Dog | X) = 0.60 → chooses Dog because Dog has the higher prior",
        D: "P(Cat | X) = 0.36 and P(Dog | X) = 0.64 → chooses Dog"
      },
      answer: "B",
      hintAr: {
        questionExplain: "السؤال يطلب استكمال مثال `Slide 17` بحساب الاحتمالين البعديين `P(Cat | X)` و `P(Dog | X)` وتحديد قرار المصنف.",
        conceptClue: "اقسم بسط كل فئة على الدليل `P(X) = 0.5`: للقطط `0.32 / 0.5`، وللكلاب `0.18 / 0.5` (أو `1 − P(Cat | X)`). وتأكد أن مجموع الاحتمالين البعديين يساوي `1`!",
        watchOut: "لا تنسَ القسمة على `P(X) = 0.5` عندما يُطلب «الاحتمال البعدي الدقيق» (`0.32` و `0.18` هما البسطان قبل القسمة ومجموعهما `0.5` لا `1`!)."
      },
      whyEn: "Slide 17: P(Cat | X) = (0.8 × 0.4) / 0.5 = 0.32 / 0.5 = 0.64, and P(Dog | X) = (0.3 × 0.6) / 0.5 = 0.18 / 0.5 = 0.36. Since 0.64 > 0.36, the classifier chooses Cat.",
      explanationAr: {
        questionExplain: "السؤال يختبر حساب الاحتمالات البعدية واتخاذ قرار التصنيف في مثال `Slide 17`.",
        summary: "الاحتمالان البعديان هما `P(Cat | X) = 0.32 / 0.5 = 0.64` و `P(Dog | X) = 0.18 / 0.5 = 0.36`، ولأن `0.64 > 0.36` يختار المصنف فئة `Cat`.",
        details: [
          "للقطط: `P(Cat | PointedEars) = (0.8 × 0.4) / 0.5 = 0.32 / 0.5 = 0.64`.",
          "للكلاب: `P(Dog | PointedEars) = (0.3 × 0.6) / 0.5 = 0.18 / 0.5 = 0.36` (والتحقق: `0.64 + 0.36 = 1.00`).",
          "لاحظ أن احتمال `Cat` ارتفع من `0.40` (قبل رؤية الآذان المدببة) إلى `0.64` (بعد رؤية الآذان المدببة) متفوقاً على `Dog` رغم أن `P(Dog) = 0.6` كان أكبر مسبقاً!"
        ],
        whyOthersWrong: "• الاختيار (A): خاطئ لأن `0.32` و `0.18` هما البسطان `P(X ∩ Cᵢ)` قبل القسمة على `P(X) = 0.5`، ومجموعهما `0.5` وليس `1`.\n• الاختيار (C): خاطئ لأن `0.40` و `0.60` هما الاحتمالان القبليان فقط وتجاهلا الدليل المرصود `PointedEars`.\n• الاختيار (D): خاطئ لأنه عكس نتيجتي الفئتين."
      }
    },
    {
      num: 16,
      type: "mcq",
      questionEn: "What is a Random Variable, and how is it used in Pattern Recognition (Slide 20)?",
      options: {
        A: "A non-numeric text label assigned to a classifier; it cannot represent multiple features",
        B: "A fixed constant that never changes across samples, always equal to the sample space size",
        C: "An algorithm that randomly deletes features before classification",
        D: "A variable that assigns a numerical value to an outcome; in Pattern Recognition X commonly represents a single feature (e.g., age, blood pressure, pixel intensity) or a d-dimensional feature vector x = [x₁, x₂, …, x_d]ᵀ (e.g., [height, weight, age])"
      },
      answer: "D",
      hintAr: {
        questionExplain: "السؤال يسأل عن تعريف المتغير العشوائي `Random Variable` وكيفية تمثيله للخصائص في التعرف على الأنماط (`Slide 20`).",
        conceptClue: "المتغير العشوائي يسند قيمة **عددية** `numerical value` لكل نتيجة (مثل عدد المنتجات المعيبة `0, 1, 2, 3, …`)، وفي التعرف على الأنماط يمثل خاصية واحدة أو متجه خصائص عمودي `x = [x₁, x₂, …, x_d]ᵀ`.",
        watchOut: "تذكّر الأمثلة المذكورة في `Slide 20`: `age`، `blood pressure`، `pixel intensity`، ومتجه `[height, weight, age]`."
      },
      whyEn: "Slide 20: A random variable assigns a numerical value to an outcome (e.g., number of defective products 0,1,2,3,...). In Pattern Recognition, X represents a feature (age, blood pressure, pixel intensity) or a feature vector x = [x₁, x₂, …, x_d]ᵀ such as [height, weight, age].",
      explanationAr: {
        questionExplain: "السؤال يغطي تعريف المتغير العشوائي وربطه بمتجه الخصائص في `Slide 20`.",
        summary: "المتغير العشوائي `Random Variable` يسند قيمة عددية للنتيجة، وفي التعرف على الأنماط يمثل خاصية `feature` (كالعمر أو ضغط الدم أو شدة البكسل) أو متجه خصائص `x = [x₁, x₂, …, x_d]ᵀ` مثل `[height, weight, age]`.",
        details: [
          "مثال عام في `Slide 20`: `X = number of defective products` بقيم ممكنة `0, 1, 2, 3, …`.",
          "أمثلة خصائص مفردة في `Slide 20`: `age`، `blood pressure`، `pixel intensity`.",
          "رمز `ᵀ` (`Transpose`) في `x = [x₁, x₂, x₃, …, x_d]ᵀ` يعني أن متجه الخصائص يُعامل رياضياً كمتجه عمودي `column vector` من `d` بُعداً."
        ],
        whyOthersWrong: "• الاختيار (A): خاطئ لأن المتغير العشوائي يسند قيمة «عددية» وليس نصاً فقط، ويمكن تجميعه في متجه متعدد الخصائص.\n• الاختيار (B): خاطئ لأنه متغير تتغير قيمته باختلاف النتيجة العشوائية وليس ثابتاً.\n• الاختيار (C): خاطئ لأن المتغير العشوائي مفهوم رياضي/إحصائي وليس خوارزمية حذف."
      }
    },
    {
      num: 17,
      type: "mcq",
      questionEn: "How do Discrete and Continuous Random Variables differ in terms of possible values, probability function (PMF vs. PDF), and point probability P(X = x) (Slide 21)?",
      options: {
        A: "Discrete variables take countable values (e.g., 0,1,2,3,…) using a PMF P(X = x); Continuous variables take infinitely many values in an interval (e.g., height 170.1, 170.12,…) using a PDF f(x), where P(X = x) = 0 at any single exact point and interval probability is P(a ≤ X ≤ b) = ∫ₐᵇ f(x) dx",
        B: "Discrete variables use a PDF f(x) with P(X = x) = 0; Continuous variables use a PMF P(X = x) > 0 at every point",
        C: "Both discrete and continuous variables compute probabilities strictly by summing P(X = x) without integrals",
        D: "For a continuous variable, P(X = x) is always equal to 1 at the mean and 0 everywhere else"
      },
      answer: "A",
      hintAr: {
        questionExplain: "السؤال يقارن بين المتغير العشوائي المتقطع `Discrete` والمتصل `Continuous` في `Slide 21`.",
        conceptClue: "اربط `Discrete` بـ «قيم معدودة `countable` + دالة كتلة احتمالية `PMF` `P(X = x)`»، واربط `Continuous` بـ «قيم لا نهائية داخل فترة + دالة كثافة احتمالية `PDF` `f(x)` + `P(X = x) = 0` + تكامل على فترة `∫ₐᵇ f(x) dx`».",
        watchOut: "لا تخلط بين `PMF` (دالة كتلة للمتقطع) و `PDF` (دالة كثافة للمتصل)، وتذكّر القاعدة الذهبية: لأي متغير متصل، احتمال قيمة نقطية محددة بالضبط يساوي صفراً دائماً!"
      },
      whyEn: "Slide 21: Discrete takes countable values (e.g., number of defects 0,1,2,3,…) using PMF P(X = x). Continuous takes infinitely many values in an interval (e.g., height 170.1, 170.12, 170.123,…) using PDF f(x), with P(X = x) = 0 and P(a ≤ X ≤ b) = ∫ₐᵇ f(x) dx.",
      explanationAr: {
        questionExplain: "السؤال يختبر المقارنة الكاملة بين `Discrete` و `Continuous Random Variables` في `Slide 21`.",
        summary: "المتغير المتقطع `Discrete` يأخذ قيماً معدودة ويستخدم دالة الكتلة الاحتمالية `PMF: P(X = x)`، بينما المتصل `Continuous` يأخذ عدداً لا نهائياً من القيم داخل فترة ويستخدم دالة الكثافة `PDF: f(x)` حيث `P(X = x) = 0` وتُحسب الاحتمالات بالتكامل على فترة `P(a ≤ X ≤ b) = ∫ₐᵇ f(x) dx`.",
        details: [
          "مثال المتقطع في `Slide 21`: `X = number of defects` (`0, 1, 2, 3, …`).",
          "مثال المتصل في `Slide 21`: `X = height` (يمكن أن يكون `170.1` أو `170.12` أو `170.123` وهكذا إلى ما لا نهاية).",
          "هندسياً، احتمال وقوع `X` بين `a` و `b` هو المساحة تحت منحنى الكثافة `f(x)` بين `a` و `b`، ومساحة نقطة واحدة بلا عرض تساوي صفراً."
        ],
        whyOthersWrong: "• الاختيار (B): خاطئ لأنه عكس تماماً بين `PMF` و `PDF` وخصائص المتقطع والمتصل.\n• الاختيار (C): خاطئ لأن المتغير المتصل يتطلب التكامل `∫ f(x) dx` على فترة ولا يمكن جمع احتمالات نقطية كلها أصفار.\n• الاختيار (D): خاطئ لأن `P(X = x) = 0` عند أي نقطة مفردة للمتغير المتصل بما فيها المتوسط."
      }
    },
    {
      num: 18,
      type: "mcq",
      questionEn: "According to 'The most important formulas to memorize' (Slide 22), which triplet correctly states the formulas for Mean E[X], Variance Var(X), and Standard Deviation σ?",
      options: {
        A: "E[X] = Σₓ P(x) / x;   Var(X) = E[X]² − E[X²];   σ = Var(X)²",
        B: "E[X] = Σₓ x² P(x);   Var(X) = E[X²] + E[X]²;   σ = 1 / Var(X)",
        C: "E[X] = Σₓ x P(x);   Var(X) = E[X²] − (E[X])²;   σ = √Var(X)",
        D: "E[X] = Σₓ x;   Var(X) = √(E[X²] − E[X]);   σ = E[X]"
      },
      answer: "C",
      hintAr: {
        questionExplain: "السؤال يختبر حفظك الدقيق لثلاث معادلات أساسية من `Slide 22`: المتوسط `Mean`، التباين `Variance`، والانحراف المعياري `Standard Deviation`.",
        conceptClue: "تذكّر القاعدة المشهورة للتباين: «متوسط المربعات ناقص مربع المتوسط» `E[X²] − (E[X])²` (وهو دائماً غير سالب!)، والانحراف المعياري `σ` هو الجذر التربيعي للتباين `√Var(X)`.",
        watchOut: "فخ شائع في التباين: عكس الطرح إلى `(E[X])² − E[X²]` يعطي رقماً سالباً مستحيلاً للتباين!"
      },
      whyEn: "Slide 22: Mean E[X] = Σₓ x P(x), Variance Var(X) = E[X²] − E[X]², and Standard deviation σ = √Var(X).",
      explanationAr: {
        questionExplain: "السؤال يراجع المعادلات `5` و `6` و `7` من قائمة أهم القوانين للحفظ في `Slide 22`.",
        summary: "القوانين الصحيحة هي: المتوسط `E[X] = Σₓ x P(x)`، التباين `Var(X) = E[X²] − (E[X])²`، والانحراف المعياري `σ = √Var(X)`.",
        details: [
          "المتوسط `E[X]` (القيمة المتوقعة) هو المتوسط المرجَّح لقيم `x` باحتمالاتها `P(x)`.",
          "التباين `Var(X) = E[(X − μ)²] = E[X²] − (E[X])²` يقيس مدى تشتت القيم حول المتوسط، ويكون دائماً `≥ 0`.",
          "الانحراف المعياري `σ = √Var(X)` يعيد مقياس التشتت إلى نفس وحدة قياس المتغير الأصلي `X`."
        ],
        whyOthersWrong: "• الاختيار (A): خاطئ في المعادلات الثلاث (`P(x)/x`، وعكس طرح التباين الذي يعطي سالباً، وتربيع التباين بدلاً من جذره).\n• الاختيار (B): خاطئ لأن `Σ x² P(x)` هي `E[X²]` لا `E[X]`، والتباين فيه طرح لا جمع، و `σ` ليس مقلوب التباين.\n• الاختيار (D): خاطئ لأن `E[X]` يجب أن يضرب في `P(x)`، وصيغتا التباين والانحراف غير صحيحتين."
      }
    },
    {
      num: 19,
      type: "mcq",
      questionEn: "Which formula correctly defines the Covariance Cov(X, Y) between two random variables X and Y (Slide 22), and what does it measure?",
      options: {
        A: "Cov(X, Y) = E[(X + μₓ)(Y + μᵧ)]; measures only the sum of their means",
        B: "Cov(X, Y) = E[(X − μₓ)(Y − μᵧ)]; measures how two random variables (features) vary together relative to their means μₓ and μᵧ",
        C: "Cov(X, Y) = √(Var(X) + Var(Y)); measures the distance between two class labels",
        D: "Cov(X, Y) = E[X] / E[Y]; measures the conditional probability P(X | Y)"
      },
      answer: "B",
      hintAr: {
        questionExplain: "السؤال يختبر معادلة التغاير `Covariance` (المعادلة رقم `8` في `Slide 22`) ومعناها الإحصائي.",
        conceptClue: "قارن التغاير بالتباين `Var(X) = E[(X − μₓ)(X − μₓ)]`: كيف نعمم هذه الفكرة لتشمل متغيرين `X` و `Y` ومتوسطيهما `μₓ` و `μᵧ`؟",
        watchOut: "انتبه لإشارة الانحراف عن المتوسط داخل الأقواس (`−` لا `+`) ولنوع العملية بين انحرافَي `X` و `Y`."
      },
      whyEn: "Slide 22 (Formula 8): Cov(X, Y) = E[(X − μₓ)(Y − μᵧ)], measuring how X and Y co-vary around their respective means μₓ and μᵧ.",
      explanationAr: {
        questionExplain: "السؤال يراجع القانون الثامن في `Slide 22` وهو التغاير `Covariance` بين متغيرين (خاصيتين).",
        summary: "معادلة التغاير هي `Cov(X, Y) = E[(X − μₓ)(Y − μᵧ)]`، وهي تقيس كيفية تغيّر المتغيرين معاً بالنسبة لمتوسطيهما `μₓ` و `μᵧ`.",
        details: [
          "إذا كان `Cov(X, Y) > 0`: يميل المتغيران للزيادة والنقصان معاً في نفس الاتجاه.",
          "إذا كان `Cov(X, Y) < 0`: يميل أحدهما للزيادة عندما ينقص الآخر.",
          "حالة خاصة مهمة: `Cov(X, X) = E[(X − μₓ)²] = Var(X)` — أي أن التباين حالة خاصة من التغاير! وفي التعرف على الأنماط تبنى من التغايرات مصفوفة التغاير `Covariance Matrix` لوصف العلاقات بين الخصائص."
        ],
        whyOthersWrong: "• الاختيار (A): خاطئ لأن الانحراف عن المتوسط يكون بالطرح `−` وليس بالجمع `+`.\n• الاختيار (C): خاطئ لأن هذا الجذر لا يعبر عن التغاير المشترك بين `X` و `Y`.\n• الاختيار (D): خاطئ لأن قسمة المتوسطين لا علاقة لها بالتغاير ولا بالاحتمال الشرطي."
      }
    },
    {
      num: 20,
      type: "mcq",
      questionEn: "What is the fundamental Bayes Decision Rule (Slide 24), and WHY can we omit the evidence term P(X) when classifying a pattern X?",
      options: {
        A: "Ĉ = argmin P(X | Cᵢ)P(Cᵢ); P(X) is omitted because P(X) is always equal to 0",
        B: "Ĉ = argmax P(Cᵢ); P(X) and P(X | Cᵢ) are both omitted because features do not affect decisions",
        C: "Ĉ = argmax [P(X | Cᵢ) + P(Cᵢ)]; P(X) is omitted because it varies wildly across classes",
        D: "Ĉ = argmax_{Cᵢ} P(X | Cᵢ) P(Cᵢ); P(X) can be omitted because it is the exact same positive denominator for all classes, so removing it does not change which class maximizes the posterior"
      },
      answer: "D",
      hintAr: {
        questionExplain: "السؤال يختبر صيغة قاعدة قرار بايز `Bayes Decision Rule` في `Slide 24` وسبب الاستغناء عن حساب المقام `P(X)` أثناء التصنيف.",
        conceptClue: "تخيل مقارنة كسرين لهما **نفس المقام الموجب** مثل `0.32 / 0.5` مقابل `0.18 / 0.5`: أيهما أكبر؟ يكفي مقارنة البسطين `0.32` مقابل `0.18` (`P(X | Cᵢ) P(Cᵢ)`) واختيار `argmax`!",
        watchOut: "المقام `P(X)` يعتمد على الخصائص المرصودة `X` فقط ولا يعتمد على الفئة `Cᵢ` — لذلك يبقى ثابتاً لكل الفئات عند تصنيف نفس العينة."
      },
      whyEn: "Slide 24: Bayes decision rule is Ĉ = argmax_{Cᵢ} P(X | Cᵢ) P(Cᵢ). We do not need to calculate P(X) because it is the same denominator for all classes, so maximizing the numerator gives the exact same winning class.",
      explanationAr: {
        questionExplain: "السؤال يغطي خلاصة المحاضرة بأكملها في `Slide 24`: الانتقال من نظرية الاحتمالات إلى قاعدة قرار بايز.",
        summary: "قاعدة قرار بايز هي `Ĉ = argmax_{Cᵢ} P(X | Cᵢ) P(Cᵢ)`، ولا نحتاج لحساب الدليل `P(X)` لأنه مقام موجب واحد مشترك لجميع الفئات `Cᵢ` فلا يغيّر هوية الفئة الفائزة.",
        details: [
          "الأصل هو اختيار الفئة ذات الاحتمال البعدي الأكبر `argmax P(Cᵢ | X) = argmax [P(X | Cᵢ) P(Cᵢ) / P(X)]`.",
          "بما أن `P(X) > 0` ثابت بالنسبة لـ `Cᵢ`، فإن حذفه يبقي الترتيب كما هو تماماً ويوفر حساب قانون الاحتمال الكلي (لكن نحتاجه فقط إذا أردنا معرفة القيمة الدقيقة للاحتمال البعدي بين `0` و `1`).",
          "تصف `Slide 24` هذه القاعدة بأنها الجسر: `probability theory → statistical pattern recognition → classification`."
        ],
        whyOthersWrong: "• الاختيار (A): خاطئ لأننا نختار `argmax` (أكبر قيمة) لا `argmin`، و `P(X)` ليس صفراً.\n• الاختيار (B): خاطئ لأنه تجاهل الترجيح `P(X | Cᵢ)` وحذف أثر الخصائص تماماً.\n• الاختيار (C): خاطئ لأن العلاقة بين الترجيح والقبلي «ضرب» لا «جمع»، و `P(X)` ثابت عبر الفئات لا متغير."
      }
    },
    {
      num: 21,
      type: "mcq",
      questionEn: "In the medical Bayesian classification example (Slide 23), X = blood glucose, P(C₁ = Diabetic) = 0.3, P(C₂ = Non-diabetic) = 0.7, and for a patient with x = 150 we have p(x | C₁) = 0.04 and p(x | C₂) = 0.01. What are the two Bayesian scores p(x | Cᵢ)P(Cᵢ) and the resulting classification?",
      options: {
        A: "Diabetic: 0.04 × 0.3 = 0.012 vs. Non-diabetic: 0.01 × 0.7 = 0.007 → since 0.012 > 0.007, classify x = 150 as C₁ (Diabetic)",
        B: "Diabetic: 0.04 × 0.7 = 0.028 vs. Non-diabetic: 0.01 × 0.3 = 0.003 → classify as Non-diabetic",
        C: "Diabetic: 0.04 + 0.3 = 0.34 vs. Non-diabetic: 0.01 + 0.7 = 0.71 → classify as C₂ (Non-diabetic)",
        D: "Diabetic: 0.04 / 0.3 = 0.133 vs. Non-diabetic: 0.01 / 0.7 = 0.014 → classify as C₂ (Non-diabetic)"
      },
      answer: "A",
      hintAr: {
        questionExplain: "السؤال يطبق مسألة تشخيص السكري (`x = 150`) في `Slide 23` باستخدام قاعدة قرار بايز.",
        conceptClue: "اضرب ترجيح كل فئة في احتمالها القبلي: لـ `Diabetic` احسب `0.04 × 0.3`، ولـ `Non-diabetic` احسب `0.01 × 0.7`، ثم قارن الرقمين واختر الأكبر!",
        watchOut: "تأكد من ربط كل فئة باحتمالها القبلي الصحيح (`0.3` مع `C₁` و `0.7` مع `C₂`) وبالضرب وليس بالجمع أو القسمة."
      },
      whyEn: "Slide 23: Diabetic score = p(x | C₁)P(C₁) = 0.04 × 0.3 = 0.012; Non-diabetic score = p(x | C₂)P(C₂) = 0.01 × 0.7 = 0.007. Since 0.012 > 0.007, x = 150 is classified as C₁ (Diabetic).",
      explanationAr: {
        questionExplain: "السؤال يختبر التطبيق العملي لقاعدة قرار بايز على مسألة الجلوكوز والسكري في `Slide 23`.",
        summary: "درجة السكري هي `0.04 × 0.3 = 0.012` ودرجة غير السكري هي `0.01 × 0.7 = 0.007`، وبما أن `0.012 > 0.007` يُصنّف المريض عند `x = 150` ضمن الفئة `C₁ (Diabetic)`.",
        details: [
          "للفئة `C₁ (Diabetic)`: `p(x | C₁) P(C₁) = 0.04 × 0.3 = 0.012`.",
          "للفئة `C₂ (Non-diabetic)`: `p(x | C₂) P(C₂) = 0.01 × 0.7 = 0.007`.",
          "ملاحظة رمزية لطيفة: في الجانب الأيمن من `Slide 23` كُتب الرمز `P(x)` اختصاراً أمام `0.012` و `0.007`، لكن المقصود رياضياً هو بسط بايز `p(x | Cᵢ) P(Cᵢ)` لكل فئة على حدة؛ ولو أردت الاحتمال البعدي المطبّع لكان `0.012 / (0.012 + 0.007) = 0.012 / 0.019 ≈ 63.2%` مقابل `36.8%`، وهو يعطي نفس القرار `Diabetic` دون حاجة لحساب المقام!"
        ],
        whyOthersWrong: "• الاختيار (B): خاطئ لأنه عكس الاحتمالين القبليين (`0.7` مع `C₁` و `0.3` مع `C₂`) ثم اختار الفئة الأصغر.\n• الاختيار (C): خاطئ لأنه جمع الترجيح والقبلي بدلاً من ضربهما.\n• الاختيار (D): خاطئ لأنه قسم الترجيح على القبلي بدلاً من ضربهما ثم عكس قرار المقارنة."
      }
    },
    {
      num: 22,
      type: "mcq",
      questionEn: "Looking at BOTH the Cat/Dog example (Slide 17) and the Diabetic glucose example (Slide 23), what key property of Bayesian classification do they demonstrate?",
      options: {
        A: "The Bayes classifier always predicts whichever class has the larger prior probability P(Cᵢ), regardless of observed features",
        B: "The Bayes classifier ignores prior probabilities completely and only compares p(x | Cᵢ)",
        C: "The Bayes classifier multiplies prior P(Cᵢ) by likelihood P(X | Cᵢ), so a sufficiently strong likelihood can overturn a smaller prior (as happened for both Cat and Diabetic); when priors are equal, the decision reduces to comparing likelihoods alone",
        D: "A class with prior probability less than 0.5 can never be selected by Bayes' decision rule"
      },
      answer: "C",
      hintAr: {
        questionExplain: "سؤال فهم عميق يربط بين نتيجتي المثالين الرئيسيين في المحاضرة: مثال القط والكلب (`Slide 17`) ومثال السكري (`Slide 23`).",
        conceptClue: "لاحظ المفارقة المشتركة في المثالين: في مثال القط والكلب كان `P(Cat) = 0.4 < P(Dog) = 0.6` ومع ذلك فازت `Cat`! وفي مثال السكري كان `P(Diabetic) = 0.3 < P(Non-diabetic) = 0.7` ومع ذلك فازت `Diabetic`! لماذا؟",
        watchOut: "قرار بايز يوازن بين الاثنين معاً عبر الضرب `P(X | Cᵢ) × P(Cᵢ)`؛ فلا القبلي وحده يحسم ولا الترجيح وحده — إلا إذا تساوت الاحتمالات القبلية!"
      },
      whyEn: "In both Slide 17 (Cat prior 0.4 < Dog 0.6, yet 0.8×0.4 = 0.32 > 0.3×0.6 = 0.18) and Slide 23 (Diabetic prior 0.3 < Non-diabetic 0.7, yet 0.04×0.3 = 0.012 > 0.01×0.7 = 0.007), Bayes' rule multiplies likelihood and prior so strong feature evidence can overcome a smaller prior.",
      explanationAr: {
        questionExplain: "السؤال يختبر الفهم العميق لكيفية دمج الدليل المرصود مع المعرفة المسبقة في قاعدة قرار بايز (`Slides 17, 23–24`).",
        summary: "يجمع مصنف بايز بين الاحتمال القبلي `P(Cᵢ)` والترجيح `P(X | Cᵢ)` بالضرب، لذلك يستطيع ترجيح قوي من الخصائص أن يتغلب على احتمال قبلي أصغر (كما حدث لفئتي `Cat` و `Diabetic`)، وإذا تساوت الاحتمالات القبلية تؤول القاعدة لمقارنة الترجيح فقط.",
        details: [
          "في مثال القط والكلب (`Slide 17`): كان قبلي القطط أقل (`0.4` مقابل `0.6`)، لكن ترجيح الآذان المدببة كان أقوى بكثير (`0.8` مقابل `0.3`)، ففازت `Cat` بـ `0.32 > 0.18`.",
          "في مثال السكري (`Slide 23`): كان قبلي السكري أقل (`0.3` مقابل `0.7`)، لكن كثافة الجلوكوز `150` كانت `4` أضعاف (`0.04` مقابل `0.01`)، ففازت `Diabetic` بـ `0.012 > 0.007`.",
          "ولو كان `P(C₁) = P(C₂) = 0.5` لاختُصر العامل المشترك وأصبح القرار `argmax P(X | Cᵢ)` (أي `Maximum Likelihood`)."
        ],
        whyOthersWrong: "• الاختيار (A): خاطئ لأن المثالين أثبتا فوز الفئة ذات القبلي الأصغر عند وجود دليل قوي.\n• الاختيار (B): خاطئ لأن `P(Cᵢ)` جزء جوهري مضروب في `P(X | Cᵢ)` ولا يُهمل إلا عند تساوي القبليات.\n• الاختيار (D): خاطئ لأن كلا المثالين اختار فئة احتمالها القبلي أقل من `0.5` (`0.4` و `0.3`)."
      }
    },
    {
      num: 23,
      type: "mcq",
      questionEn: "Suppose two overlapping events have P(A) = 0.6 and P(B) = 0.5 (Slides 4 & 9). Why can their union probability P(A ∪ B) NEVER equal P(A) + P(B) = 1.1?",
      options: {
        A: "Because probability values must lie in [−1, 1], so only negative values are disallowed",
        B: "Because every valid probability must satisfy 0 ≤ P(E) ≤ 1 (0 = impossible, 1 = certain), and adding P(A) + P(B) for overlapping events double-counts the intersection P(A ∩ B), which must be subtracted via the Addition Rule",
        C: "Because P(A ∪ B) is always computed by multiplying P(A) × P(B) = 0.30 whenever two events overlap",
        D: "Because overlapping events automatically violate probability theory and cannot be assigned any probability"
      },
      answer: "B",
      hintAr: {
        questionExplain: "السؤال يربط بين قاعدة حدود الاحتمال في `Slide 4` وقاعدة الجمع للأحداث المتداخلة في `Slide 9`.",
        conceptClue: "تذكّر القاعدة الأساسية لأي احتمال `0 ≤ P(E) ≤ 1`، ثم فكّر: ماذا يحدث عند جمع احتمالَي حدثين بينهما عناصر مشتركة (`A ∩ B ≠ ∅`)؟",
        watchOut: "فرّق بين قيمة «دالة الكثافة» `f(x)` في المتغيرات المتصلة (التي قد تتجاوز `1`) وبين قيمة «الاحتمال» `P(E)` نفسها المحصورة دائماً بين `0` و `1`."
      },
      whyEn: "Slides 4 & 9: Every probability satisfies 0 ≤ P(E) ≤ 1 (0 = impossible, 1 = certain). For overlapping events, P(A) + P(B) counts P(A ∩ B) twice (producing impossible values like 1.1), so the Addition Rule P(A ∪ B) = P(A) + P(B) − P(A ∩ B) subtracts the overlap once.",
      explanationAr: {
        questionExplain: "السؤال يختبر الجمع بين بديهية حدود الاحتمال (`Slide 4`) وقاعدة الجمع (`Slide 9`).",
        summary: "أي احتمال صالح يجب أن يقع في الفترة المغلقة `0 ≤ P(E) ≤ 1` (`0` مستحيل و `1` مؤكد)، وعند تداخل حدثين يؤدي جمع `P(A) + P(B)` إلى عدّ التقاطع `P(A ∩ B)` مرتين مما قد يعطي قيمة أكبر من `1`، لذا نطرحه بقاعدة الجمع.",
        details: [
          "في مثال `Slide 9`: `P(AI) = 0.6` و `P(IoT) = 0.5`، ومجموعهما `1.1 > 1` (مستحيل كاحتمال)، وبعد طرح التقاطع `P(AI ∩ IoT) = 0.2` نحصل على القيمة الصحيحة `P(AI ∪ IoT) = 0.9 ≤ 1`.",
          "لا يوجد أبداً احتمال سالب ولا احتمال أكبر من `1` مهما كانت العلاقة بين الأحداث."
        ],
        whyOthersWrong: "• الاختيار (A): خاطئ لأن الاحتمال لا يأخذ قيماً سالبة أيضاً، والحد الأدنى له هو `0` لا `−1`.\n• الاختيار (C): خاطئ لأن الضرب `P(A)P(B)` يُستخدم لتقاطع `AND` للأحداث المستقلة لا لاتحاد `OR`.\n• الاختيار (D): خاطئ لأن الأحداث المتداخلة طبيعية جداً وتُعالج بقاعدة الجمع."
      }
    },
    {
      num: 24,
      type: "mcq",
      questionEn: "In a Pattern Recognition problem with k mutually exclusive and exhaustive classes C₁, C₂, …, Cₖ (extending Slide 7's Cat/Dog prior probability rule), if k = 3 with P(C₁) = 0.40 and P(C₂) = 0.35, what must P(C₃) equal and what do these probabilities represent?",
      options: {
        A: "P(C₃) = 0.75; they represent posterior probabilities computed after observing all feature values",
        B: "P(C₃) = 0.33; all prior probabilities must be equal regardless of dataset counts",
        C: "P(C₃) = 0.14; obtained by multiplying P(C₁) × P(C₂)",
        D: "P(C₃) = 1 − (0.40 + 0.35) = 0.25; they are prior probabilities satisfying Σᵢ₌₁ᵏ P(Cᵢ) = 1 and describing class probabilities BEFORE observing any features"
      },
      answer: "D",
      hintAr: {
        questionExplain: "السؤال يعمّم قاعدة الاحتمالات القبلية من مثال القطط والكلاب (`Slide 7`) على ثلاث فئات متنافية وشاملة.",
        conceptClue: "في `Slide 7` لاحظنا أن `P(Cat) + P(Dog) = 1`. عمّم هذه الخاصية على `k` فئات لحساب الفئة الثالثة، وتذكّر متى تُسمى هذه الاحتمالات `prior probabilities`.",
        watchOut: "انتبه للفارق الزمني بين `prior` (قبل ملاحظة الخصائص) و `posterior` (بعد ملاحظة الخصائص)."
      },
      whyEn: "Slide 7: For mutually exclusive, exhaustive classes, prior probabilities satisfy Σᵢ₌₁ᵏ P(Cᵢ) = 1 and describe class probabilities before observing features. Hence P(C₃) = 1 − 0.40 − 0.35 = 0.25.",
      explanationAr: {
        questionExplain: "السؤال يرسّخ خاصية مجموع الاحتمالات القبلية ومعناها في التعرف على الأنماط (`Slide 7`).",
        summary: "بما أن مجموع الاحتمالات القبلية لجميع الفئات المتنافية والشاملة يساوي `1` (`Σᵢ₌₁ᵏ P(Cᵢ) = 1`)، فإن `P(C₃) = 1 − (0.40 + 0.35) = 0.25`، وهذه احتمالات قبلية تصف احتمالات الفئات قبل رصد أي خصائص.",
        details: [
          "في `Slide 7` (حالة فئتين): `P(Cat) = 80/200 = 0.4` و `P(Dog) = 120/200 = 0.6` ومجموعهما `0.4 + 0.6 = 1`.",
          "بعد رصد الخصائص `X` تُحدَّث الاحتمالات القبلية `P(Cᵢ)` إلى احتمالات بعدية `P(Cᵢ | X)` عبر نظرية بايز."
        ],
        whyOthersWrong: "• الاختيار (A): خاطئ لأن `0.75` هو مجموع `P(C₁) + P(C₂)` لا المتبقي من `1`، كما أنها احتمالات قبلية لا بعدية.\n• الاختيار (B): خاطئ لأن القبليات تعكس نسب الفئات الفعلية ولا يشترط تساويها.\n• الاختيار (C): خاطئ لأننا نطرح المجموع من `1` ولا نضرب `P(C₁)` في `P(C₂)`."
      }
    },
    {
      num: 25,
      type: "mcq",
      questionEn: "In Slide 9's group of 100 students (60 study AI, 50 study IoT, 20 study both → P(A ∪ I) = 0.9), what is the probability that a randomly selected student studies NEITHER AI nor IoT, and when does the Addition Rule simplify to P(A ∪ B) = P(A) + P(B)?",
      options: {
        A: "P(Neither) = 1 − 0.9 = 0.1 (10% — i.e., 10 students); and P(A ∪ B) = P(A) + P(B) holds ONLY when A and B are mutually exclusive (P(A ∩ B) = 0)",
        B: "P(Neither) = 0.2 (20%); and P(A ∪ B) = P(A) + P(B) holds whenever A and B are independent",
        C: "P(Neither) = 0.0 (0%); and P(A ∪ B) = P(A) + P(B) holds for every pair of events",
        D: "P(Neither) = 0.6 − 0.5 = 0.1 (10%); and P(A ∪ B) = P(A) + P(B) holds whenever P(A ∩ B) = 1"
      },
      answer: "A",
      hintAr: {
        questionExplain: "السؤال يدمج بين قاعدة المتمم (`Slide 8`) وقاعدة الجمع (`Slide 9`) على مثال الـ `100` طالب (`AI` و `IoT`).",
        conceptClue: "حدث «لا يدرس `AI` ولا `IoT`» هو بالضبط **متمم** حدث «يدرس `AI` أو `IoT`» `(A ∪ I)ᶜ`! واسأل نفسك: متى يصبح الحد المطروح `− P(A ∩ B)` صفراً في قاعدة الجمع؟",
        watchOut: "فخ كلاسيكي: متى يكون `P(A ∩ B) = 0`؟ عند التنافي `Mutually exclusive` وليس عند الاستقلال `Independent`!"
      },
      whyEn: "Slides 8–9: 'Neither AI nor IoT' is the complement (A ∪ I)ᶜ, so P((A ∪ I)ᶜ) = 1 − P(A ∪ I) = 1 − 0.9 = 0.1 (10 students). In P(A ∪ B) = P(A) + P(B) − P(A ∩ B), the subtracted term vanishes iff P(A ∩ B) = 0 (mutually exclusive events).",
      explanationAr: {
        questionExplain: "السؤال يختبر الربط بين قاعدة الجمع والمتمم وحالة التنافي في `Slides 8–9`.",
        summary: "احتمال ألا يدرس الطالب أياً من المادتين هو متمم الاتحاد `P((A ∪ I)ᶜ) = 1 − 0.9 = 0.1` (`10%`)، ولا تختصر قاعدة الجمع إلى `P(A) + P(B)` إلا عندما يكون الحدثان متنافيين (`P(A ∩ B) = 0`).",
        details: [
          "التحقق بالعدّ في مثال `Slide 9`: `40` يدرسون `AI` فقط + `30` يدرسون `IoT` فقط + `20` يدرسون الاثنين = `90` طالباً، يتبقى `100 − 90 = 10` طلاب لا يدرسون أياً منهما (`10/100 = 0.1`).",
          "لو كان الحدثان مستقلين (واحتمال كل منهما أكبر من صفر) فإن `P(A ∩ B) = P(A)P(B) > 0`، وبالتالي لا يساوي صفراً!"
        ],
        whyOthersWrong: "• الاختيار (B): خاطئ لأن `0.2` هو احتمال دراسة «المادتين معاً» لا «لا شيء»، كما أن الاستقلال لا يعني `P(A ∩ B) = 0`.\n• الاختيار (C): خاطئ لأن `10%` من الطلاب خارج الاتحاد، وقاعدة `P(A) + P(B)` لا تصح للأحداث المتداخلة.\n• الاختيار (D): خاطئ لأن طريقة حساب `0.1` ليست `P(A) − P(I)`، وإذا كان `P(A ∩ B) = 1` فالحد المطروح يساوي `1` لا `0`."
      }
    },
    {
      num: 26,
      type: "mcq",
      questionEn: "In the 100-patient medical dataset (Slides 10 & 12–15), P(Disease) = 0.4, P(Fever) = 0.5, and P(Disease ∩ Fever) = 0.3. Are the events Disease (A) and Fever (B) independent, and which formula MUST be used to compute P(A ∩ B)?",
      options: {
        A: "Yes, they are independent because P(A ∩ B) > 0; we can always compute P(A ∩ B) = P(A)P(B) for any two events",
        B: "Yes, they are independent because P(A) + P(B) = 0.9 < 1; use P(A ∩ B) = P(A) + P(B)",
        C: "No, they are DEPENDENT because P(A)P(B) = 0.4 × 0.5 = 0.20 ≠ 0.30 = P(A ∩ B) (and P(A | B) = 0.6 ≠ 0.4 = P(A)); therefore we MUST use the general Multiplication Rule P(A ∩ B) = P(A | B)P(B)",
        D: "No, they are mutually exclusive because P(A | B) ≠ P(B | A); therefore P(A ∩ B) = 0"
      },
      answer: "C",
      hintAr: {
        questionExplain: "السؤال يختبر الفرق الحاسم بين قاعدة ضرب الأحداث المستقلة (`Slide 10`) وقاعدة الضرب العامة (`Slide 15`) عبر اختبار جدول المرض والحمّى.",
        conceptClue: "اختبر شرط الاستقلال مباشرةً: اضرب `P(Disease) × P(Fever)` وقارن الناتج بالقيمة الفعلية لـ `P(Disease ∩ Fever)` في الجدول! أو قارن `P(Disease | Fever)` مع `P(Disease)`.",
        watchOut: "المعادلة `P(A ∩ B) = P(A)P(B)` ليست صالحة لكل الأحداث — إنها حالة خاصة فقط عند الاستقلال!"
      },
      whyEn: "Slides 10 & 15: P(A ∩ B) = P(A)P(B) holds ONLY for independent events. Here P(A)P(B) = 0.4 × 0.5 = 0.20 ≠ 0.30 = P(A ∩ B) (equivalently P(A | B) = 0.6 ≠ 0.4 = P(A)), proving Disease and Fever are dependent and require P(A ∩ B) = P(A | B)P(B) = 0.6 × 0.5 = 0.30.",
      explanationAr: {
        questionExplain: "السؤال يثبّت متى نستخدم `P(A)P(B)` ومتى نلزم باستخدام قاعدة الضرب العامة `P(A | B)P(B)` (`Slides 10 & 15`).",
        summary: "المرض والحمّى حدثان **معتمدان على بعضهما** (`dependent`) لأن `P(A)P(B) = 0.4 × 0.5 = 0.20 ≠ 0.30 = P(A ∩ B)` (ولأن معرفة الحمّى رفعت احتمال المرض من `0.4` إلى `0.6`)، لذلك يجب استخدام قاعدة الضرب العامة `P(A ∩ B) = P(A | B)P(B)`.",
        details: [
          "معيارا اختبار الاستقلال المتكافئان: `P(A ∩ B) = P(A)P(B)` أو `P(A | B) = P(A)` — وكلاهما غير متحقق هنا (`0.3 ≠ 0.2` و `0.6 ≠ 0.4`).",
          "بقاعدة الضرب العامة (`Slide 15`): `P(A ∩ B) = P(A | B)P(B) = 0.6 × 0.5 = 0.30`، وأيضاً `P(B | A)P(A) = 0.75 × 0.4 = 0.30`."
        ],
        whyOthersWrong: "• الاختيار (A): خاطئ لأن `P(A ∩ B) > 0` لا يعني الاستقلال، ولا تصح `P(A)P(B)` إلا للأحداث المستقلة فقط.\n• الاختيار (B): خاطئ لأن مجموع الاحتمالين لا يختبر الاستقلال ولا يعطي التقاطع.\n• الاختيار (D): خاطئ لأن التنافي يعني `P(A ∩ B) = 0` بينما هنا `30` مريضاً لديهم المرض والحمّى معاً (`0.3`)."
      }
    },
    {
      num: 27,
      type: "mcq",
      questionEn: "Why is conditional probability NOT symmetric in general — i.e., why does P(A | B) generally differ from P(B | A), as seen in Slide 15 where P(Disease | Fever) = 0.60 while P(Fever | Disease) = 0.75?",
      options: {
        A: "Because P(A ∩ B) has a different value in the numerator of P(A | B) than in P(B | A)",
        B: "Because P(A | B) is always strictly greater than P(B | A) for every pair of events",
        C: "Because conditional probability is only defined when A and B are independent",
        D: "Because both share the same numerator P(A ∩ B) but divide by different denominators — P(B) vs. P(A) — so they differ whenever P(A) ≠ P(B); Bayes' Theorem is what converts P(B | A) into P(A | B)"
      },
      answer: "D",
      hintAr: {
        questionExplain: "السؤال يبحث في السبب الرياضي وراء اختلاف `P(A | B)` عن `P(B | A)` في `Slides 11, 15, 16`.",
        conceptClue: "اكتب القانونين جنباً إلى جنب: `P(A | B) = P(A ∩ B) / P(B)` و `P(B | A) = P(A ∩ B) / P(A)` — ما المتشابه بينهما وما المختلف؟",
        watchOut: "هل `P(A ∩ B)` يختلف عن `P(B ∩ A)`؟ لا، التقاطع تبديلي! إذاً مصدر الاختلاف يقع في مكان آخر من الكسر."
      },
      whyEn: "Slides 11, 15–16: P(A | B) = P(A ∩ B)/P(B) and P(B | A) = P(A ∩ B)/P(A) have the identical numerator P(A ∩ B) but different denominators P(B) vs. P(A) (here 0.5 vs. 0.4). Thus P(A | B) ≠ P(B | A) whenever P(A) ≠ P(B), and Bayes' Theorem links them via P(A | B) = [P(B | A)P(A)] / P(B).",
      explanationAr: {
        questionExplain: "السؤال يوضح سبب عدم تماثل الاحتمال الشرطي والدور الجوهري لنظرية بايز (`Slides 11, 15–16`).",
        summary: "يشترك `P(A | B)` و `P(B | A)` في البسط نفسه `P(A ∩ B)` لكنهما يقسمان على مقامين مختلفين (`P(B)` مقابل `P(A)`)، لذلك يختلفان كلما اختلف `P(A)` عن `P(B)`، وتأتي نظرية بايز للتحويل بينهما.",
        details: [
          "في `Slide 15`: البسط في الحالتين `0.3`، لكن `P(A | B) = 0.3 / 0.5 = 0.60` بينما `P(B | A) = 0.3 / 0.4 = 0.75` لأن `P(B) = 0.5 ≠ P(A) = 0.4`.",
          "في التعرف على الأنماط نستطيع تقدير `P(X | Cᵢ)` من بيانات التدريب لكل فئة بسهولة، ونستخدم نظرية بايز لعكس الشرط والحصول على `P(Cᵢ | X)` المطلوب للتصنيف."
        ],
        whyOthersWrong: "• الاختيار (A): خاطئ لأن التقاطع تبديلي (`A ∩ B = B ∩ A`) فالبسط متطابق تماماً.\n• الاختيار (B): خاطئ لأن أيهما أكبر يتوقف على أيهما أصغر في المقام (في المثال `0.60 < 0.75`).\n• الاختيار (C): خاطئ لأن الاحتمال الشرطي مُعرَّف لأي حدثين بشرط أن يكون مقام الشرط `> 0`، بل تبرز أهميته القصوى للأحداث غير المستقلة."
      }
    },
    {
      num: 28,
      type: "mcq",
      questionEn: "Using the 100-patient contingency table (Slides 12–14: Fever & Disease = 30, Fever & No Disease = 20, No Fever & Disease = 10, No Fever & No Disease = 40), how are the marginal probabilities P(Fever) and P(No Disease) computed by marginalization?",
      options: {
        A: "P(Fever) = 0.3 × 0.2 = 0.06 and P(No Disease) = 0.2 × 0.4 = 0.08",
        B: "P(Fever) = P(Disease, Fever) + P(No Disease, Fever) = 0.3 + 0.2 = 0.5, and P(No Disease) = P(No Disease, Fever) + P(No Disease, No Fever) = 0.2 + 0.4 = 0.6",
        C: "P(Fever) = 0.3 / 0.5 = 0.6 and P(No Disease) = 0.4 / 0.6 = 0.67",
        D: "P(Fever) = 0.3 + 0.1 = 0.4 and P(No Disease) = 0.1 + 0.4 = 0.5"
      },
      answer: "B",
      hintAr: {
        questionExplain: "السؤال يطبّق قاعدة الاحتمال الهامشي `Marginal Probability` من `Slide 14` على متغيرين آخرين في نفس جدول الـ `100` مريض.",
        conceptClue: "لحساب الاحتمال الهامشي لأي صف أو عمود، اجمع الاحتمالات المشتركة في ذلك الصف أو العمود عبر كل حالات المتغير الآخر (تذكّر أن الجدول مقسوم على `100`!).",
        watchOut: "لا تخلط بين صف `Fever` (خليتاه `30` و `20`) وعمود `Disease` (خليتاه `30` و `10`)، ولا تستخدم الضرب أو القسمة في التهميش."
      },
      whyEn: "Slides 12–14: Marginal probability sums joint probabilities over all states of the other variable: P(Fever) = 30/100 + 20/100 = 0.3 + 0.2 = 0.5, and P(No Disease) = 20/100 + 40/100 = 0.2 + 0.4 = 0.6.",
      explanationAr: {
        questionExplain: "السؤال يتدرب على التهميش `Marginalization` عبر الصفوف والأعمدة في جدول `Slides 12–14`.",
        summary: "بتطبيق التهميش (جمع الاحتمالات المشتركة على حالات المتغير الآخر): `P(Fever) = 0.3 + 0.2 = 0.5` (`50/100`) و `P(No Disease) = 0.2 + 0.4 = 0.6` (`60/100`).",
        details: [
          "تحقق بقاعدة المتمم: `P(Disease) + P(No Disease) = 0.4 + 0.6 = 1.0`، و `P(Fever) + P(No Fever) = 0.5 + 0.5 = 1.0`.",
          "تشير `Slide 14` إلى أن التهميش أساسي جداً عند العمل مع التوزيعات الاحتمالية `probability distributions`."
        ],
        whyOthersWrong: "• الاختيار (A): خاطئ لأنه ضرب الاحتمالات المشتركة بدلاً من جمعها.\n• الاختيار (C): خاطئ لأنه قسم على الهوامش فحسب احتمالات شرطية لا هامشية.\n• الاختيار (D): خاطئ لأن `0.3 + 0.1 = 0.4` هو `P(Disease)` لا `P(Fever)`، و `0.1 + 0.4 = 0.5` هو `P(No Fever)` لا `P(No Disease)`."
      }
    },
    {
      num: 29,
      type: "mcq",
      questionEn: "In Slide 19's belief-updating view of Bayes' Theorem ('Prior —(new evidence)→ Posterior') for A = Disease and B = Fever, which statement accurately contrasts Likelihood vs. Posterior and verifies the Bayesian update?",
      options: {
        A: "Likelihood P(B | A) = 0.75 is the probability of the EVIDENCE given the hypothesis ('75% of diseased patients have fever'); Posterior P(A | B) = [P(B | A)P(A)] / P(B) = (0.75 × 0.40) / 0.50 = 0.60 is the updated probability of the HYPOTHESIS after seeing fever (raising belief from 40% to 60%)",
        B: "Likelihood P(A | B) = 0.60 is the probability of the hypothesis given evidence, while Posterior P(B | A) = 0.75 is the probability of evidence given the hypothesis",
        C: "Observing fever lowers the probability of disease from 60% down to 40% because P(B) = 0.50",
        D: "Posterior P(A | B) equals P(B | A) × P(A) = 0.30 without dividing by P(B)"
      },
      answer: "A",
      hintAr: {
        questionExplain: "السؤال يختبر الفهم الدقيق لمخطط التحديث `Prior —(new evidence)→ Posterior` والتمييز بين `Likelihood` و `Posterior` في `Slide 19`.",
        conceptClue: "تذكّر التعريفين المظلَّلين بالسهم في `Slide 19`: أيهما `probability of the evidence given the hypothesis`، وأيهما `updated probability after seeing the evidence`؟ ثم عوض في معادلة بايز!",
        watchOut: "لا تنسَ القسمة على `P(B) = 0.50` عند حساب الاحتمال البعدي المطبّع `P(A | B)`!"
      },
      whyEn: "Slide 19: Likelihood P(B | A) = 0.75 = probability of evidence (fever) given hypothesis (disease). Posterior P(A | B) = [P(B | A)P(A)] / P(B) = (0.75 × 0.40) / 0.50 = 0.60 = updated probability of disease after seeing fever (up from the 40% prior).",
      explanationAr: {
        questionExplain: "السؤال يرسّخ التفسير الحدسي والحسابي لتحديث المعرفة بنظرية بايز في `Slide 19`.",
        summary: "الترجيح `Likelihood` `P(B | A) = 0.75` هو احتمال الدليل علماً بالفرضية (`75%` من المصابين بالمرض لديهم حمّى)، أما البعدي `Posterior` `P(A | B) = (0.75 × 0.40) / 0.50 = 0.60` فهو الاحتمال المحدَّث للفرضية بعد رؤية الدليل (حيث ارتفع من `40%` إلى `60%`).",
        details: [
          "مخطط `Slide 19`: نبدأ بالقبلي `Prior P(A) = 40%` ← نرصد الدليل الجديد `Fever (B)` ← نصل إلى البعدي `Posterior P(A | B) = 60%`.",
          "لاحظ التطابق التام بين حساب `P(A | B)` مباشرة من الجدول (`0.3 / 0.5 = 0.6`) وبين حسابه عبر نظرية بايز (`0.75 × 0.4 / 0.5 = 0.6`)."
        ],
        whyOthersWrong: "• الاختيار (B): خاطئ لأنه عكس بين `Likelihood` (`P(B | A)`) و `Posterior` (`P(A | B)`).\n• الاختيار (C): خاطئ لأن الاتجاه معكوس: القبلي كان `40%` وارتفع إلى `60%` بعد رؤية الحمّى.\n• الاختيار (D): خاطئ لأن `0.75 × 0.40 = 0.30` هو الاحتمال المشترك `P(A ∩ B)` قبل القسمة على `P(B) = 0.50`."
      }
    },
    {
      num: 30,
      type: "mcq",
      questionEn: "In the Cat vs. Dog example (Slides 17–18: P(Cat) = 0.4, P(Dog) = 0.6, P(PointedEars | Cat) = 0.8, P(PointedEars | Dog) = 0.3), what is P(Not PointedEars) using the mathematically correct Total Probability Rule, and why does each summand take the form P(X | Cᵢ)P(Cᵢ)?",
      options: {
        A: "P(Not PointedEars) = 0.2 + 0.7 = 0.90; each summand is just the likelihood without multiplying by the prior",
        B: "P(Not PointedEars) = (0.8 × 0.6) + (0.3 × 0.4) = 0.60; each summand multiplies the class likelihood by the opposite class prior",
        C: "P(Not PointedEars) = (0.4 × 0.6) + (0.6 × 0.4) = 0.48; each summand takes the form P(Cᵢ | X)P(Cᵢ)",
        D: "P(Not PointedEars) = P(Xᶜ | Cat)P(Cat) + P(Xᶜ | Dog)P(Dog) = (0.2 × 0.4) + (0.7 × 0.6) = 0.08 + 0.42 = 0.50 (matching 1 − 0.50); each summand equals the joint probability P(Xᶜ ∩ Cᵢ) by the Multiplication Rule"
      },
      answer: "D",
      hintAr: {
        questionExplain: "السؤال يختبر إتقانك لقانون الاحتمال الكلي `Total Probability Rule` (وتصحيح الخطأ المطبعي في `Slides 18 & 22`) عبر حساب احتمال الحدث المتمم `Not PointedEars`.",
        conceptClue: "أولاً أوجد الترجيحات المتممة داخل كل فئة: `P(Xᶜ | Cat) = 1 − 0.8` و `P(Xᶜ | Dog) = 1 − 0.3`. ثم طبّق الصيغة الصحيحة `Σ P(Xᶜ | Cᵢ)P(Cᵢ)` وتحقّق من مطابقتها لـ `1 − P(PointedEars)`!",
        watchOut: "تذكّر أن كل حد `P(E | Cᵢ)P(Cᵢ)` يساوي الاحتمال المشترك `P(E ∩ Cᵢ)`، على عكس الخطأ المطبعي `P(Cᵢ | X)P(Cᵢ)` الذي ورد في مربعي `Slides 18 & 22`."
      },
      whyEn: "Using the complement rule within each class: P(Xᶜ | Cat) = 1 − 0.8 = 0.2 and P(Xᶜ | Dog) = 1 − 0.3 = 0.7. By the mathematically correct Total Probability Rule, P(Xᶜ) = Σᵢ P(Xᶜ ∩ Cᵢ) = Σᵢ P(Xᶜ | Cᵢ)P(Cᵢ) = 0.2×0.4 + 0.7×0.6 = 0.08 + 0.42 = 0.50, matching 1 − P(X) = 1 − 0.50.",
      explanationAr: {
        questionExplain: "السؤال يختبر التطبيق الصحيح لقانون الاحتمال الكلي وربطه بقاعدة الضرب والمتمم (`Slides 17–18 & 22`).",
        summary: "بما أن `P(Xᶜ | Cat) = 0.2` و `P(Xᶜ | Dog) = 0.7`، فإن `P(Not PointedEars) = (0.2 × 0.4) + (0.7 × 0.6) = 0.08 + 0.42 = 0.50`، وكل حد في القانون الصحيح يساوي الاحتمال المشترك `P(Xᶜ ∩ Cᵢ)` عبر قاعدة الضرب.",
        details: [
          "التحقق بقاعدة المتمم: كان لدينا `P(PointedEars) = 0.50` في `Slide 17`، وبالتالي `P(Not PointedEars) = 1 − 0.50 = 0.50` — تطابق تام!",
          "تذكير مهم بالخطأ المطبعي: الصيغة المطبوعة خطأً في مربعي `Slides 18 & 22` هي `P(Cᵢ | X)P(Cᵢ)`، أما الصيغة الرياضية الصحيحة التي تعطي التقاطعات وتجمع لـ `1` فهي دائماً `P(X | Cᵢ)P(Cᵢ)`."
        ],
        whyOthersWrong: "• الاختيار (A): خاطئ لأنه أهمل الضرب في الاحتمالات القبلية `P(Cat)` و `P(Dog)`.\n• الاختيار (B): خاطئ لأنه استخدم ترجيحات `PointedEars` نفسها وضربها في قبليات الفئات المعاكسة.\n• الاختيار (C): خاطئ لأنه اعتمد الصيغة المطبوعة بالخطأ `P(Cᵢ | X)P(Cᵢ)` واستخدم أرقاماً خاطئة."
      }
    },
    {
      num: 31,
      type: "mcq",
      questionEn: "Using the Pattern Recognition examples from Slides 20–21, which classification of random variables and probability rules is COMPLETELY accurate?",
      options: {
        A: "Human height (170.1, 170.12, 170.123, …) is discrete with PMF P(X = 170.12) > 0, while number of defective products (0, 1, 2, 3, …) is continuous with PDF f(x)",
        B: "For a continuous variable like height, P(X = 170.12) is equal to f(170.12) and is always positive whenever f(170.12) > 0",
        C: "Number of defective products (0, 1, 2, 3, …) is a DISCRETE random variable modeled by a PMF P(X = x), whereas height (170.1, 170.12, 170.123, …) is a CONTINUOUS random variable modeled by a PDF f(x) where P(X = 170.12) = 0 and P(a ≤ X ≤ b) = ∫ₐᵇ f(x) dx",
        D: "Both discrete and continuous random variables have P(X = x) = 0 at every individual value x"
      },
      answer: "C",
      hintAr: {
        questionExplain: "السؤال يطبّق التمييز بين المتغير المتقطع `Discrete` والمتصل `Continuous` على الأمثلة الحقيقية المذكورة في `Slides 20–21`.",
        conceptClue: "تذكّر أمثلة `Slide 21`: «عدد المنتجات المعيبة `0, 1, 2, 3, …`» معدود `countable` ← `PMF`، أما «الطول `170.1, 170.12, 170.123, …`» غير معدود في فترة ← `PDF` مع `P(X = x) = 0`!",
        watchOut: "فخ شائع جداً في الإحصاء: قيمة الكثافة `f(x)` عند نقطة ليست هي الاحتمال `P(X = x)`! للمتغير المتصل، `P(X = x)` دائماً صفر، والاحتمال هو التكامل على فترة."
      },
      whyEn: "Slides 20–21: Number of defects (0,1,2,3,…) is discrete (countable) and uses PMF P(X = x). Height (170.1, 170.12, 170.123,…) is continuous (infinitely many values in an interval) and uses PDF f(x), where P(X = x) = 0 at any exact point and P(a ≤ X ≤ b) = ∫ₐᵇ f(x) dx.",
      explanationAr: {
        questionExplain: "السؤال يختبر التطبيق الدقيق لتصنيف المتغيرات المتقطعة والمتصلة ودوال `PMF` و `PDF` في `Slides 20–21`.",
        summary: "عدد العيوب (`0, 1, 2, 3, …`) متغير متقطع يستخدم دالة الكتلة `PMF: P(X = x)`، بينما الطول (`170.1, 170.12, …`) متغير متصل يستخدم دالة الكثافة `PDF: f(x)` ويكون احتمال أي قيمة نقطية محددة `P(X = 170.12) = 0` ويُحسب الاحتمال بالتكامل `∫ₐᵇ f(x) dx`.",
        details: [
          "لاحظ أنه في `Slide 23` (مثال السكري) استُخدم الحرف الصغير `p(x | Cᵢ)` للتعبير عن دالة الكثافة الاحتمالية `PDF` للخاصية المتصلة `blood glucose` عند `x = 150`.",
          "المساحة تحت منحنى `f(x)` فوق نقطة واحدة عرضها `0` تساوي `0`، لذا نكامل على فترة `[a, b]`."
        ],
        whyOthersWrong: "• الاختيار (A): خاطئ لأنه عكس بين المتقطع والمتصل.\n• الاختيار (B): خاطئ لأن `f(170.12)` هي قيمة الكثافة لا الاحتمال، بينما `P(X = 170.12) = 0`.\n• الاختيار (D): خاطئ لأن المتغير المتقطع يمكن أن يكون له `P(X = x) > 0` عند قيمه المعدودة."
      }
    },
    {
      num: 32,
      type: "mcq",
      questionEn: "Suppose a discrete random variable X (number of defects, Slide 21) takes values {0, 1, 2} with PMF P(0) = 0.6, P(1) = 0.2, and P(2) = 0.2. Using Slide 22's formulas for Mean, Variance, and Standard Deviation, what are E[X], Var(X), and σ?",
      options: {
        A: "E[X] = 0.6,   Var(X) = −0.64,   σ = 0.4096",
        B: "E[X] = 0.6,   E[X²] = 1.0,   Var(X) = 1.0 − (0.6)² = 0.64,   σ = √0.64 = 0.8",
        C: "E[X] = 1.0,   E[X²] = 0.6,   Var(X) = 0.6 + 1.0 = 1.60,   σ = 1.60",
        D: "E[X] = 0.6,   E[X²] = 0.6,   Var(X) = 0.6 − 0.36 = 0.24,   σ = 0.24² = 0.0576"
      },
      answer: "B",
      hintAr: {
        questionExplain: "السؤال يختبر التطبيق الرقمي المباشر لقوانين المتوسط والتباين والانحراف المعياري من `Slide 22` وتجنّب فخ عكس الطرح أو التربيع.",
        conceptClue: "احسب بالترتيب: أولاً `E[X] = Σ x P(x)`، ثانياً `E[X²] = Σ x² P(x)` (لا تنسَ تربيع `2² = 4`!)، ثالثاً `Var(X) = E[X²] − (E[X])²`، ورابعاً `σ = √Var(X)`.",
        watchOut: "انتبه لفخّين: التباين لا يكون سالباً أبداً (`E[X²] − (E[X])²` لا العكس)، والانحراف المعياري هو الجذر التربيعي للتباين لا مربعه!"
      },
      whyEn: "Slide 22 formulas: E[X] = 0(0.6) + 1(0.2) + 2(0.2) = 0.6; E[X²] = 0²(0.6) + 1²(0.2) + 2²(0.2) = 0 + 0.2 + 0.8 = 1.0; Var(X) = E[X²] − (E[X])² = 1.0 − 0.36 = 0.64; σ = √Var(X) = √0.64 = 0.8.",
      explanationAr: {
        questionExplain: "السؤال يطبّق المعادلات `5` و `6` و `7` من `Slide 22` بالأرقام للتأكد من إتقانها وتجنب الأخطاء الشائعة.",
        summary: "بحساب القيم خطوة بخطوة: `E[X] = 0.6`، و `E[X²] = 1.0`، ومن ثم التباين `Var(X) = 1.0 − (0.6)² = 0.64`، والانحراف المعياري `σ = √0.64 = 0.8`.",
        details: [
          "المتوسط: `E[X] = 0(0.6) + 1(0.2) + 2(0.2) = 0 + 0.2 + 0.4 = 0.6`.",
          "متوسط المربعات: `E[X²] = 0²(0.6) + 1²(0.2) + 2²(0.2) = 0 + 0.2 + 0.8 = 1.0`.",
          "التباين: `Var(X) = E[X²] − (E[X])² = 1.0 − 0.36 = 0.64 ≥ 0`.",
          "الانحراف المعياري: `σ = √Var(X) = √0.64 = 0.8` (لاحظ أنه جذر لا تربيع!)."
        ],
        whyOthersWrong: "• الاختيار (A): خاطئ لأنه عكس الطرح فأعطى تبايناً سالباً مستحيلاً `−0.64` ثم ربّع التباين بدلاً من أخذ جذره.\n• الاختيار (C): خاطئ لأنه بدّل `E[X]` و `E[X²]` وجمع بدلاً من الطرح ولم يأخذ الجذر.\n• الاختيار (D): خاطئ لأنه نسي تربيع `x = 2` إلى `4` عند حساب `E[X²]` ثم ربّع التباين بدلاً من جذره."
      }
    },
    {
      num: 33,
      type: "mcq",
      questionEn: "When using Bayes' Classifier in practice (Slides 17, 23, and 24), when can we OMIT calculating the evidence P(X), and when MUST we calculate it?",
      options: {
        A: "We must ALWAYS calculate P(X) first, because omitting it can change which class wins the argmax decision",
        B: "We NEVER need P(X) for any purpose — even if exact posterior probabilities summing to 1 are requested",
        C: "We omit P(X) only when there are more than two classes, and must compute it for two-class problems",
        D: "We can OMIT P(X) whenever we only need the predicted class label Ĉ = argmax_{Cᵢ} P(X | Cᵢ)P(Cᵢ) (since P(X) > 0 is identical for all classes, as in Slides 23–24), but we MUST calculate P(X) whenever we need exact normalized posterior probabilities P(Cᵢ | X) that sum to 1 (as in Slide 17)"
      },
      answer: "D",
      hintAr: {
        questionExplain: "السؤال يفرّق بين حالتين مهمتين جداً في الامتحان (`Slide 17` مقابل `Slides 23–24`): متى نحتاج حساب `P(X)` ومتى نستغني عنه؟",
        conceptClue: "قارن المطلوب في `Slide 17` (طلب القيمة الدقيقة لـ `P(Cat | PointedEars)`) مع المطلوب في `Slides 23–24` (طلب تصنيف المريض فقط أي اختيار الفئة الأرجح `Ĉ`).",
        watchOut: "المقام `P(X)` ثابت لكل الفئات عند نفس العينة `X`، لذا لا يغيّر هوية الفائز أبداً، لكنه عامل التطبيع الذي يجعل مجموع الاحتمالات البعدية يساوي `1`!"
      },
      whyEn: "Slides 17 & 23–24: For choosing the winning class Ĉ = argmax_{Cᵢ} P(X | Cᵢ)P(Cᵢ), P(X) is a shared positive constant across all classes and can be omitted. However, when exact normalized posterior probabilities P(Cᵢ | X) summing to 1 are needed (Slide 17: 0.64 and 0.36), we must compute P(X) via Total Probability.",
      explanationAr: {
        questionExplain: "السؤال يوضح الفرق العملي والامتحاني بين قرار التصنيف وبين حساب الاحتمال البعدي المطبّع (`Slides 17, 23–24`).",
        summary: "يمكننا الاستغناء عن حساب `P(X)` عندما نحتاج فقط تحديد الفئة الفائزة `Ĉ = argmax P(X | Cᵢ)P(Cᵢ)` لأنه مقام مشترك ثابت لجميع الفئات، لكن يجب حسابه عندما يُطلب منا استخراج قيم الاحتمالات البعدية الدقيقة `P(Cᵢ | X)` التي مجموعها `1`.",
        details: [
          "في `Slide 23–24`: المطلوب تصنيف المريض (`Diabetic` أم `Non-diabetic`) فكفى مقارنة `0.012 > 0.007` دون حساب `P(X)`.",
          "في `Slide 17`: المطلوب `P(Cat | PointedEars)` كاحتمال بعدي دقيق، فحسبنا `P(X) = 0.5` وقسمنا عليه لنحصل على `0.64` و `0.36` (ومجموعهما `1`)."
        ],
        whyOthersWrong: "• الاختيار (A): خاطئ لأن القسمة على نفس الثابت الموجب `P(X)` لا تغيّر الفئة الفائزة أبداً.\n• الاختيار (B): خاطئ لأن القيم غير المطبّعة `P(X | Cᵢ)P(Cᵢ)` لا تجمع إلى `1` (مثلاً `0.32 + 0.18 = 0.5` لا `1`).\n• الاختيار (C): خاطئ لأن `P(X)` ثابت في المسائل الثنائية ومتعددة الفئات على حد سواء (في `Slide 23` مسألة فئتين ومع ذلك أُهمل `P(X)`)."
      }
    },
    {
      num: 34,
      type: "mcq",
      questionEn: "In Slide 23's blood-glucose classification problem (x = 150, P(C₁ = Diabetic) = 0.3, P(C₂ = Non-diabetic) = 0.7, p(x | C₁) = 0.04, p(x | C₂) = 0.01), the unnormalized scores are 0.012 and 0.007. If we ALSO normalize them by computing the evidence density p(x), what are p(x) and the exact posterior P(Diabetic | x = 150)?",
      options: {
        A: "p(x) = 0.012 + 0.007 = 0.019, and P(Diabetic | x = 150) = 0.012 / 0.019 ≈ 0.6316 (63.16%), confirming C₁ (Diabetic) still beats Non-diabetic (36.84%)",
        B: "p(x) = 0.04 + 0.01 = 0.05, and P(Diabetic | x = 150) = 0.012 / 0.05 = 0.24 (24%), reversing the decision to Non-diabetic",
        C: "p(x) = 0.3 + 0.7 = 1.0, so P(Diabetic | x = 150) = 0.012 (1.2%)",
        D: "p(x) = 0.012 × 0.007 = 0.000084, so P(Diabetic | x = 150) > 1"
      },
      answer: "A",
      hintAr: {
        questionExplain: "السؤال يربط بين التبسيط في `Slide 23` وبين قانون الاحتمال الكلي لحساب الاحتمال البعدي الدقيق لمريض الجلوكوز `x = 150`.",
        conceptClue: "تذكّر أن الدليل `p(x)` بقانون الاحتمال الكلي هو مجموع البسطين `p(x | C₁)P(C₁) + p(x | C₂)P(C₂)`! احسب هذا المجموع أولاً ثم اقسم عليه بسط فئة `C₁`.",
        watchOut: "لا تجمع الكثافتين فقط (`0.04 + 0.01`) دون ضربهما في الاحتمالين القبليين، ولا تضرب البسطين بدلاً من جمعهما! وتذكّر أن القسمة على ثابت موجب لا تغيّر الفئة الفائزة."
      },
      whyEn: "From Slide 23: p(x | C₁)P(C₁) = 0.04×0.3 = 0.012 and p(x | C₂)P(C₂) = 0.01×0.7 = 0.007. By Total Probability, p(x) = 0.012 + 0.007 = 0.019, giving P(C₁ | x=150) = 0.012/0.019 ≈ 0.6316 (63.16%) and P(C₂ | x=150) = 0.007/0.019 ≈ 0.3684 (36.84%).",
      explanationAr: {
        questionExplain: "السؤال يتحقق رياضياً من أن إضافة التطبيع بـ `p(x)` لمثال `Slide 23` يعطي نفس قرار التصنيف بالضبط.",
        summary: "الدليل هو `p(x) = 0.012 + 0.007 = 0.019`، وبقسمة بسط السكري عليه نحصل على `P(Diabetic | x = 150) = 0.012 / 0.019 ≈ 0.6316` (`63.16%`) مقابل `36.84%` لغير السكري، وهو يؤكد فوز `C₁ (Diabetic)`.",
        details: [
          "لاحظ أن `0.6316 + 0.3684 = 1.0000` (`100%`).",
          "هذا يبرهن عملياً ملاحظة `Slide 24`: سواء قارنت `0.012` مقابل `0.007` أو قارنت `63.16%` مقابل `36.84%` فالقرار واحد وهو `C₁ (Diabetic)`!"
        ],
        whyOthersWrong: "• الاختيار (B): خاطئ لأنه جمع الكثافتين `0.04 + 0.01` دون ضربهما في الاحتمالين القبليين، ما أدى لقرار معكوس خاطئ.\n• الاختيار (C): خاطئ لأن مجموع القبليات `1.0` ليس هو الدليل `p(x)`.\n• الاختيار (D): خاطئ لأن قانون الاحتمال الكلي يجمع الحدين ولا يضربهما، واحتمال أكبر من `1` مستحيل."
      }
    },
    {
      num: 35,
      type: "mcq",
      questionEn: "According to the Agenda (Slide 3) and the conclusion (Slide 24), which set of questions motivates reviewing probability theory for Pattern Recognition, and what bridge does the Bayes Decision Rule establish?",
      options: {
        A: "Replacing all data with manual if-else rules and avoiding uncertainty completely; bridging hardware circuits → compilers → assembly",
        B: "Answering how likely a pattern/class is, how to represent uncertainty, which class is most probable given observed features, how to estimate probabilities from data, and how to derive Bayes and Naïve Bayes classifiers — establishing the bridge: probability theory → statistical pattern recognition → classification",
        C: "Only sorting feature vectors alphabetically and plotting bar charts; bridging sorting → databases → networking",
        D: "Eliminating class labels and maximizing variance across random noise; bridging random numbers → encryption → compression"
      },
      answer: "B",
      hintAr: {
        questionExplain: "السؤال يغطي الصورة الكلية للمحاضرة كما وردت في `Slide 3` (الأجندة) و `Slide 24` (الخلاصة).",
        conceptClue: "راجع الأسئلة الخمسة في `Slide 3` (احتمالية الفئة، تمثيل عدم اليقين، الفئة الأرجح عند رصد الخصائص، تقدير الاحتمالات من البيانات، واشتقاق مصنف بايز و `Naïve Bayes`) والجسر في آخر سطر بـ `Slide 24`.",
        watchOut: "ركّز على الربط الصحيح بين نظرية الاحتمالات والتعرف الإحصائي على الأنماط ثم التصنيف `classification`."
      },
      whyEn: "Slide 3 lists the 5 driving questions (likelihood of a pattern/class, representing uncertainty, most probable class given observed features, estimating probabilities from data, deriving Bayes classifier & Naïve Bayes), and Slide 24 concludes that Bayes' decision rule is the bridge from probability theory → statistical pattern recognition → classification.",
      explanationAr: {
        questionExplain: "السؤال يراجع الإطار المفاهيمي الذي يفتح المحاضرة في `Slide 3` ويختتمها في `Slide 24`.",
        summary: "ندرس الاحتمالات في التعرف على الأنماط للإجابة عن الأسئلة الخمسة (احتمالية النمط/الفئة، تمثيل عدم اليقين، الفئة الأرجح بمعلومية الخصائص، تقدير الاحتمالات من البيانات، واشتقاق `Bayes classifier` و `Naïve Bayes`)، وهو ما يبني الجسر `probability theory → statistical pattern recognition → classification`.",
        details: [
          "الأسئلة الخمسة في `Slide 3`: `How likely is a pattern/class?`، `How do we represent uncertainty?`، `Given observed features, which class is most probable?`، `How do we estimate probabilities from data?`، `How do we derive classifiers such as Bayes classifier and Naïve Bayes?`.",
          "الخلاصة في `Slide 24`: قاعدة قرار بايز `Ĉ = argmax P(X | Cᵢ)P(Cᵢ)` هي الجسر المباشر من نظرية الاحتمالات إلى التعرف الإحصائي على الأنماط ثم التصنيف."
        ],
        whyOthersWrong: "• الاختيارات (A) و (C) و (D): خاطئة تماماً لأنها تبتعد عن التعرف الإحصائي على الأنماط ولا تمتّ بصلة لأهداف `Slide 3` أو خلاصة `Slide 24`."
      }
    },
    {
      num: 36,
      type: "mcq",
      questionEn: "From the 100-patient contingency table (Slide 12: Fever & Disease = 30, Fever & No Disease = 20, No Fever & Disease = 10, No Fever & No Disease = 40), what are P(Disease | No Fever) and P(No Disease | Fever), and what check relates P(No Disease | Fever) to P(Disease | Fever) = 0.60?",
      options: {
        A: "P(Disease | No Fever) = 10/40 = 0.25 and P(No Disease | Fever) = 20/60 = 0.33; their sum is not constrained",
        B: "P(Disease | No Fever) = 10/100 = 0.10 and P(No Disease | Fever) = 20/100 = 0.20; both equal their joint probabilities",
        C: "P(Disease | No Fever) = 10/50 = 0.20 (20%) and P(No Disease | Fever) = 20/50 = 0.40 (40%); moreover P(Disease | Fever) + P(No Disease | Fever) = 0.60 + 0.40 = 1.0",
        D: "P(Disease | No Fever) = 40/50 = 0.80 and P(No Disease | Fever) = 30/50 = 0.60"
      },
      answer: "C",
      hintAr: {
        questionExplain: "السؤال يختبر قدرتك على استخراج أي احتمال شرطي من جدول الـ `100` مريض (`Slide 12`) مع التحقق بقاعدة المتمم الشرطي.",
        conceptClue: "حدّد صف الشرط المعطى أولاً (في الحالتين إجمالي صف `No Fever` = `50` وإجمالي صف `Fever` = `50`)، ثم اقسم الخلية المطلوبة على إجمالي ذلك الصف! وتذكّر: عند تثبيت نفس الشرط `Fever` يجب أن يكون مجموع `P(A | B) + P(A' | B) = 1`.",
        watchOut: "لا تقسم على الإجمالي الكلي `100` (فهذا يعطي الاحتمال المشترك لا الشرطي!) ولا تقسم على مجموع العمود بدل صف الشرط."
      },
      whyEn: "From Slide 12's contingency table: P(Disease | No Fever) = P(A ∩ B') / P(B') = 0.10 / 0.50 = 10/50 = 0.20 (20%), and P(No Disease | Fever) = P(A' ∩ B) / P(B) = 0.20 / 0.50 = 20/50 = 0.40 (40%). Conditioning on the same event Fever obeys the complement rule: P(A | B) + P(A' | B) = 0.60 + 0.40 = 1.0.",
      explanationAr: {
        questionExplain: "السؤال يعمّق إتقانك لقراءة الجدول التوافقي `Contingency Table` وحساب الاحتمالات الشرطية المكملة (`Slides 8 & 12`).",
        summary: "من الجدول: `P(Disease | No Fever) = 10 / 50 = 0.20` (`20%`)، و `P(No Disease | Fever) = 20 / 50 = 0.40` (`40%`)، وعند تثبيت نفس الشرط `Fever` يتحقق `P(Disease | Fever) + P(No Disease | Fever) = 0.60 + 0.40 = 1.0`.",
        details: [
          "في صف `No Fever (B')` يوجد `50` مريضاً، منهم `10` مصابين بالمرض ← `P(A | B') = 10/50 = 0.20` (مقابل `60%` عند وجود الحمّى!).",
          "في صف `Fever (B)` يوجد `50` مريضاً، منهم `20` غير مصابين بالمرض ← `P(A' | B) = 20/50 = 0.40 = 1 − P(A | B)`."
        ],
        whyOthersWrong: "• الاختيار (A): خاطئ لأنه قسم على مجاميع الأعمدة (`40` و `60`) فحسب `P(B' | A)` و `P(B | A')` بدلاً من الشرط المطلوب.\n• الاختيار (B): خاطئ لأنه قسم على `100` فأعطى الاحتمالين المشتركين `0.10` و `0.20` لا الشرطيين.\n• الاختيار (D): خاطئ لأن `40/50 = 0.80` هو `P(No Disease | No Fever)` و `30/50 = 0.60` هو `P(Disease | Fever)`."
      }
    }
  ],
  problems: [
    {
      id: "3.1",
      kind: "notebook",
      slideRef: "Slide 4",
      shortLabelAr: "الاحتمال الأساسي (100 طالب)",
      titleEn: "Basic Probability — Equally Likely Outcomes (Class of 100 Students)",
      titleAr: "الاحتمال الأساسي للنتائج متساوية الاحتمال (فصل من 100 طالب)",
      givenEn: "Suppose we randomly select a student from a class of 100 students, where 60 students are female. Let F = \"the selected student is female\".",
      requiredEn: "Find the probability P(F) that the randomly selected student is female, expressed as both a decimal and a percentage.",
      dataBlocks: [],
      formulas: [
        {
          labelEn: "Probability Bounds & Equally Likely Outcomes",
          math: "0 ≤ P(A) ≤ 1,   P(Event) = (Number of ways it can happen) / (Total number of outcomes)",
          latex: "0 \\le P(A) \\le 1, \\qquad P(\\text{Event}) = \\frac{\\text{Number of ways it can happen}}{\\text{Total number of outcomes}}",
          noteAr: "أي احتمال يقع بين `0` (مستحيل) و `1` (مؤكد)؛ وللنتائج متساوية الاحتمال نقسم عدد الحالات المواتية للحدث على العدد الكلي للنتائج الممكنة."
        }
      ],
      examSteps: [
        {
          titleEn: "Step 1: Identify the favorable outcomes and total outcomes",
          textEn: "Let event F denote selecting a female student. From the problem statement, there are 60 female students out of 100 total students.",
          math: "n(F) = 60,   N = 100",
          latex: "n(F) = 60, \\qquad N = 100",
          table: null
        },
        {
          titleEn: "Step 2: Apply the equally likely outcomes formula",
          textEn: "Divide the number of favorable ways by the total number of equally likely outcomes.",
          math: "P(F) = 60 / 100 = 0.6 = 60%",
          latex: "P(F) = \\frac{60}{100} = 0.6 = 60\\%",
          table: null
        }
      ],
      finalAnswerEn: "P(F) = 60 / 100 = 0.6 (60% probability that the selected student is female).",
      finalAnswerLatex: "P(F) = \\frac{60}{100} = 0.6 \\; (60\\%)",
      finalAnswerAr: "احتمال أن يكون الطالب المختار عشوائياً أنثى هو `P(F) = 0.6` أي `60%`.",
      explanationAr: {
        overview: "أبسط تطبيق لتعريف الاحتمال الكلاسيكي للنتائج متساوية الاحتمال (`Slide 4`): كل طالب له نفس فرصة الاختيار، فنقسم عدد الطالبات على العدد الكلي للطلاب.",
        steps: [
          "الخطوة 1: نحدد الحدث `F` = اختيار طالبة، وعدد حالات تحققه `60`، وإجمالي عدد طلاب الفصل `100`.",
          "الخطوة 2: نطبق القانون `P(F) = 60 / 100 = 0.6`، ونحوله إلى نسبة مئوية بالضرب في `100` فيصبح `60%`."
        ],
        examTip: "تأكد دائماً بعد أي حساب احتمال أن الناتج يقع داخل الفترة `0 ≤ P(A) ≤ 1`؛ لو ظهر معك رقم أكبر من `1` فاعلم فوراً أنك قلبت البسط والمقام!"
      }
    },
    {
      id: "3.2",
      kind: "notebook",
      slideRef: "Slides 5–6",
      shortLabelAr: "فضاء العينة والحدث (النرد)",
      titleEn: "Sample Space & Event Probability — Rolling a Fair Die",
      titleAr: "فضاء العينة واحتمال الحدث (رمي حجر نرد عادل)",
      givenEn: "We roll a standard six-sided fair die once. Let A = \"getting an even number\".",
      requiredEn: "Write the sample space S, list the outcomes in event A, and calculate P(A).",
      dataBlocks: [],
      formulas: [
        {
          labelEn: "Event Probability on a Finite Equiprobable Sample Space",
          math: "P(A) = |A| / |S|",
          latex: "P(A) = \\frac{|A|}{|S|}",
          noteAr: "فضاء العينة `S` هو مجموعة جميع النتائج الممكنة، والحدث `A` هو مجموعة جزئية من `S` (`A ⊆ S`)، واحتماله هو عدد عناصر `A` مقسوماً على عدد عناصر `S`."
        }
      ],
      examSteps: [
        {
          titleEn: "Step 1: Write the Sample Space S",
          textEn: "List all six possible outcomes of a single die roll.",
          math: "S = {1, 2, 3, 4, 5, 6},   |S| = 6",
          latex: "S = \\{1, 2, 3, 4, 5, 6\\}, \\qquad |S| = 6",
          table: null
        },
        {
          titleEn: "Step 2: Define the Event A as a subset of S",
          textEn: "Select all even numbers from S.",
          math: "A = {2, 4, 6} ⊆ S,   |A| = 3",
          latex: "A = \\{2, 4, 6\\} \\subseteq S, \\qquad |A| = 3",
          table: null
        },
        {
          titleEn: "Step 3: Compute P(A)",
          textEn: "Divide the number of outcomes in A by the size of the sample space S.",
          math: "P(A) = 3 / 6 = 0.5",
          latex: "P(A) = \\frac{3}{6} = 0.5 \\; (50\\%)",
          table: null
        }
      ],
      finalAnswerEn: "S = {1, 2, 3, 4, 5, 6}, A = {2, 4, 6}, and P(A) = 3/6 = 0.5 (50%).",
      finalAnswerLatex: "S = \\{1,2,3,4,5,6\\}, \\quad A = \\{2,4,6\\}, \\quad P(A) = \\frac{3}{6} = 0.5",
      finalAnswerAr: "فضاء العينة `S = {1, 2, 3, 4, 5, 6}`، وحدث العدد الزوجي `A = {2, 4, 6}`، واحتماله `P(A) = 3/6 = 0.5` (`50%`).",
      explanationAr: {
        overview: "المثال يوضح العلاقة بين فضاء العينة `Sample Space (S)` والحدث `Event (A)` (`Slides 5–6`)، وهو نفس المنطق المستخدم في التعرف على الأنماط عندما نُعرّف الحدث كـ «الكائن ينتمي إلى الفئة `C₁`» (مثل `C₁ = Cat` و `C₂ = Dog`).",
        steps: [
          "الخطوة 1: نكتب فضاء العينة الكامل `S = {1, 2, 3, 4, 5, 6}` وعدده `6` نتائج.",
          "الخطوة 2: نختار من `S` الأعداد الزوجية فتكوّن المجموعة الجزئية `A = {2, 4, 6}` وعددها `3`.",
          "الخطوة 3: نقسم `3 / 6 = 0.5` أي فرصة `50%`."
        ],
        examTip: "في أسئلة المفاهيم (`Slide 6`) تذكّر الربط المباشر: الحدث `Event` هو مجموعة جزئية من `S`، وفي `Pattern Recognition` يمثل انتماء النمط لفئة معينة مثل `C₁ = Cat` أو `C₂ = Dog`."
      }
    },
    {
      id: "3.3",
      kind: "notebook",
      slideRef: "Slide 7",
      shortLabelAr: "مسألة 1: الاحتمال القبلي (200 صورة)",
      titleEn: "Solved Problem 1 — Basic & Prior Probabilities (200-Image Dataset)",
      titleAr: "المسألة المحلولة 1: الاحتمال الأساسي والاحتمالات القبلية (200 صورة)",
      givenEn: "A dataset contains 200 images in total: 80 images are cats (C₁ = Cat) and 120 images are dogs (C₂ = Dog).",
      requiredEn: "Find the probability P(Cat) that a randomly selected image is a cat, compute P(Dog), verify that P(Cat) + P(Dog) = 1, and state why these are called prior probabilities.",
      dataBlocks: [
        {
          type: "table",
          headers: ["Class", "Count (Images)", "Prior Probability"],
          rows: [
            ["Cat (C₁)", "80", "80 / 200 = 0.4"],
            ["Dog (C₂)", "120", "120 / 200 = 0.6"],
            ["Total", "200", "0.4 + 0.6 = 1.0"]
          ]
        }
      ],
      formulas: [
        {
          labelEn: "Empirical Prior Probability & Normalization Condition",
          math: "P(C_i) = N(C_i) / N_total,   Σ P(C_i) = 1",
          latex: "P(C_i) = \\frac{N(C_i)}{N_{\\text{total}}}, \\qquad \\sum_{i=1}^{k} P(C_i) = 1",
          noteAr: "تُحسب الاحتمالات القبلية `Prior Probabilities` من نسب تكرار كل فئة في البيانات قبل رصد أي خصائص، ومجموعها لكل الفئات المتنافية الشاملة يساوي `1`."
        }
      ],
      examSteps: [
        {
          titleEn: "Step 1: Compute P(Cat)",
          textEn: "Divide the number of cat images (80) by the total number of images (200).",
          math: "P(Cat) = 80 / 200 = 0.4",
          latex: "P(\\text{Cat}) = \\frac{80}{200} = 0.4",
          table: null
        },
        {
          titleEn: "Step 2: Compute P(Dog)",
          textEn: "Divide the number of dog images (120) by the total number of images (200).",
          math: "P(Dog) = 120 / 200 = 0.6",
          latex: "P(\\text{Dog}) = \\frac{120}{200} = 0.6",
          table: null
        },
        {
          titleEn: "Step 3: Verify the sum-to-one property and interpret as prior probabilities",
          textEn: "Check that all class priors sum to 1. Because these probabilities are determined solely from class frequencies before observing any image features, they are called prior probabilities.",
          math: "P(Cat) + P(Dog) = 0.4 + 0.6 = 1",
          latex: "P(\\text{Cat}) + P(\\text{Dog}) = 0.4 + 0.6 = 1",
          table: null
        }
      ],
      finalAnswerEn: "P(Cat) = 0.4, P(Dog) = 0.6, P(Cat) + P(Dog) = 1 (prior probabilities before observing features).",
      finalAnswerLatex: "P(\\text{Cat}) = 0.4, \\quad P(\\text{Dog}) = 0.6, \\quad P(\\text{Cat}) + P(\\text{Dog}) = 1",
      finalAnswerAr: "احتمال القطط `P(Cat) = 0.4` (`40%`) واحتمال الكلاب `P(Dog) = 0.6` (`60%`)، ومجموعهما `1`، وتُسمى احتمالات قبلية `prior probabilities` لأنها تصف احتمالات الفئات قبل ملاحظة أي خصائص.",
      explanationAr: {
        overview: "المسألة المحلولة الأولى (`Slide 7`) تمهّد لأول عنصر في نظرية بايز وهو الاحتمال القبلي `Prior Probability`: كيف نقدر احتمال كل فئة من عدد صورها في مجموعة البيانات.",
        steps: [
          "الخطوة 1: نقسم عدد صور القطط `80` على الإجمالي `200` فنحصل على `P(Cat) = 0.4`.",
          "الخطوة 2: نقسم عدد صور الكلاب `120` على الإجمالي `200` فنحصل على `P(Dog) = 0.6`.",
          "الخطوة 3: نتحقق من أن `0.4 + 0.6 = 1`، ونلاحظ أن هذه هي نفسها الاحتمالات القبلية التي ستُستخدم لاحقاً في مسألة بايز بـ `Slide 17`!"
        ],
        examTip: "لا تقسم أبداً عدد فئة على عدد الفئة الأخرى (`80/120` خطأ شائع!)؛ المقام دائماً هو العدد الكلي للعينات `200`، ولا تنسَ التحقق أن مجموع القبليات يساوي `1`."
      }
    },
    {
      id: "3.4",
      kind: "notebook",
      slideRef: "Slide 8",
      shortLabelAr: "مسألة 2: قاعدة المتمم",
      titleEn: "Solved Problem 2 — Complement Rule (Disease vs. No Disease)",
      titleAr: "المسألة المحلولة 2: قاعدة المتمم (إصابة بالمرض مقابل عدم الإصابة)",
      givenEn: "The probability that a randomly chosen patient has a certain disease is P(Disease) = 0.2.",
      requiredEn: "Using the Complement Rule, find P(No Disease), the probability that a patient does NOT have the disease.",
      dataBlocks: [],
      formulas: [
        {
          labelEn: "Complement Rule",
          math: "P(Aᶜ) = 1 − P(A)",
          latex: "P(A^c) = 1 - P(A)",
          noteAr: "المتمم `Aᶜ` يعني «عدم وقوع الحدث `A`»، ومجموع احتمال الحدث ومتممه يساوي `1` دائماً."
        }
      ],
      examSteps: [
        {
          titleEn: "Step 1: Define the event and its complement",
          textEn: "Let A = Disease, so its complement Aᶜ = No Disease (the patient does not have the disease).",
          math: "P(A) = P(Disease) = 0.2",
          latex: "P(A) = P(\\text{Disease}) = 0.2",
          table: null
        },
        {
          titleEn: "Step 2: Apply the Complement Rule",
          textEn: "Subtract P(Disease) from 1 to obtain P(No Disease).",
          math: "P(No Disease) = P(Aᶜ) = 1 − 0.2 = 0.8",
          latex: "P(\\text{No Disease}) = P(A^c) = 1 - 0.2 = 0.8",
          table: null
        }
      ],
      finalAnswerEn: "P(No Disease) = 1 − 0.2 = 0.8 (80%).",
      finalAnswerLatex: "P(\\text{No Disease}) = 1 - 0.2 = 0.8 \\; (80\\%)",
      finalAnswerAr: "احتمال عدم إصابة المريض بالمرض هو `P(No Disease) = 0.8` (`80%`).",
      explanationAr: {
        overview: "تطبيق مباشر لقاعدة المتمم (`Slide 8`): بما أن المريض إما مصاب بالمرض أو غير مصاب (لا توجد حالة ثالثة)، فإن `P(Disease) + P(No Disease) = 1`.",
        steps: [
          "الخطوة 1: نحدد الحدث `A = Disease` باحتمال `0.2` ومتممه `Aᶜ = No Disease`.",
          "الخطوة 2: نطرح من `1`: `P(No Disease) = 1 − 0.2 = 0.8` (`80%`)."
        ],
        examTip: "تذكّر أن المتمم يُكتب أحياناً `Aᶜ` (كما في `Slide 8`) وأحياناً `A'` (كما في جدول `Slide 12`)، والرمزان يعنيان نفس الشيء: عدم وقوع الحدث `A`."
      }
    },
    {
      id: "3.5",
      kind: "notebook",
      slideRef: "Slide 9",
      shortLabelAr: "قاعدة الجمع (AI و IoT)",
      titleEn: "Addition Rule — Overlapping Events (Students Studying AI or IoT)",
      titleAr: "قاعدة الجمع للأحداث المتداخلة (طلاب يدرسون AI أو IoT)",
      givenEn: "Assume a group of 100 students: 60 students study AI (event A), 50 students study IoT (event I), and 20 students study BOTH AI and IoT (event A ∩ I).",
      requiredEn: "What is the probability P(A ∪ I) that a randomly selected student studies AI OR IoT? Also explain why P(A ∩ I) is subtracted.",
      dataBlocks: [
        {
          type: "table",
          headers: ["Category", "Students (out of 100)", "Probability"],
          rows: [
            ["Study AI (A)", "60", "P(A) = 60 / 100 = 0.6"],
            ["Study IoT (I)", "50", "P(I) = 50 / 100 = 0.5"],
            ["Study Both (A ∩ I)", "20", "P(A ∩ I) = 20 / 100 = 0.2"]
          ]
        }
      ],
      formulas: [
        {
          labelEn: "Addition Rule (Union of Two Events)",
          math: "P(A ∪ B) = P(A) + P(B) − P(A ∩ B)",
          latex: "P(A \\cup B) = P(A) + P(B) - P(A \\cap B)",
          noteAr: "الاتحاد `A ∪ B` يعني `A OR B`، والتقاطع `A ∩ B` يعني `A AND B`؛ نطرح التقاطع مرة واحدة لأنه حُسب مرتين داخل `P(A)` و `P(B)`."
        }
      ],
      examSteps: [
        {
          titleEn: "Step 1: Convert student counts into probabilities",
          textEn: "Divide each count by the total group size of 100 students.",
          math: "P(A) = 60/100 = 0.6,   P(I) = 50/100 = 0.5,   P(A ∩ I) = 20/100 = 0.2",
          latex: "P(A) = \\frac{60}{100} = 0.6, \\quad P(I) = \\frac{50}{100} = 0.5, \\quad P(A \\cap I) = \\frac{20}{100} = 0.2",
          table: null
        },
        {
          titleEn: "Step 2: Apply the Addition Rule",
          textEn: "Add P(A) and P(I), then subtract the intersection P(A ∩ I) because the 20 students studying both courses were counted twice.",
          math: "P(A ∪ I) = 0.6 + 0.5 − 0.2 = 0.9",
          latex: "P(A \\cup I) = P(A) + P(I) - P(A \\cap I) = 0.6 + 0.5 - 0.2 = 0.9 \\; (90\\%)",
          table: null
        }
      ],
      finalAnswerEn: "P(A ∪ I) = 0.9, so 90% of the students study AI or IoT.",
      finalAnswerLatex: "P(A \\cup I) = 0.9 \\; (90\\%)",
      finalAnswerAr: "احتمال أن يدرس الطالب `AI` أو `IoT` هو `P(A ∪ I) = 0.9` أي `90%` (ويبقى `10%` لا يدرسون أياً منهما).",
      explanationAr: {
        overview: "المثال يطبّق قاعدة الجمع (`Slide 9`) على حدثين متداخلين ويشرح بوضوح سبب طرح التقاطع حتى لا يتكرر العدّ.",
        steps: [
          "الخطوة 1: نحسب الاحتمالات الفردية والمشتركة بالقسمة على `100`: `P(A) = 0.6`، `P(I) = 0.5`، `P(A ∩ I) = 0.2`.",
          "الخطوة 2: نطبق `P(A ∪ I) = 0.6 + 0.5 − 0.2 = 0.9`؛ لاحظ أنك لو نسيت طرح `0.2` لحصلت على `1.1 > 1` وهو مستحيل!"
        ],
        examTip: "إذا سألك الامتحان «لماذا نطرح `P(A ∩ B)`؟» فالإجابة النموذجية القصيرة من `Slide 9` هي: `Because it was counted twice` (لأن التقاطع حُسب مرتين). ولو طُلب احتمال «لا `AI` ولا `IoT`» فالجواب هو المتمم `1 − 0.9 = 0.1`."
      }
    },
    {
      id: "3.6",
      kind: "notebook",
      slideRef: "Slide 10",
      shortLabelAr: "الأحداث المستقلة (رمي عملة مرتين)",
      titleEn: "Independent Events — Flipping a Fair Coin Twice",
      titleAr: "الأحداث المستقلة (رمي عملة معدنية عادلة مرتين)",
      givenEn: "Flip a fair coin twice. Let A = \"first flip is Head\" with P(A) = 0.5, and B = \"second flip is Head\" with P(B) = 0.5. The two flips are independent events.",
      requiredEn: "Find the probability P(A ∩ B) of getting Head on BOTH the first flip and the second flip.",
      dataBlocks: [],
      formulas: [
        {
          labelEn: "Joint Probability for Independent Events",
          math: "P(A ∩ B) = P(A) P(B)   (only when A and B are independent)",
          latex: "P(A \\cap B) = P(A)\\,P(B)",
          noteAr: "يكون الحدثان مستقلين إذا لم تغيّر معرفة وقوع أحدهما من احتمال وقوع الآخر؛ وعندها فقط يكون احتمال وقوعهما معاً هو حاصل ضرب احتماليهما."
        }
      ],
      examSteps: [
        {
          titleEn: "Step 1: Verify independence and list individual probabilities",
          textEn: "The outcome of the first coin flip does not affect the second flip, so A and B are independent.",
          math: "P(A) = 0.5,   P(B) = 0.5",
          latex: "P(A) = 0.5, \\qquad P(B) = 0.5",
          table: null
        },
        {
          titleEn: "Step 2: Multiply P(A) and P(B)",
          textEn: "Apply the independent-events product formula to get P(A ∩ B).",
          math: "P(A ∩ B) = P(A) × P(B) = 0.5 × 0.5 = 0.25",
          latex: "P(A \\cap B) = P(A)\\,P(B) = 0.5 \\times 0.5 = 0.25 \\; (25\\%)",
          table: null
        }
      ],
      finalAnswerEn: "P(A ∩ B) = 0.5 × 0.5 = 0.25 (25%, corresponding to {HH} out of {HH, HT, TH, TT}).",
      finalAnswerLatex: "P(A \\cap B) = 0.5 \\times 0.5 = 0.25 \\; (25\\%)",
      finalAnswerAr: "احتمال ظهور صورة `Head` في الرمية الأولى والثانية معاً هو `P(A ∩ B) = 0.25` (`25%`).",
      explanationAr: {
        overview: "مثال `Slide 10` يرسّخ قاعدة ضرب الأحداث المستقلة: نتيجة الرمية الأولى لا تؤثر إطلاقاً على احتمال الرمية الثانية.",
        steps: [
          "الخطوة 1: نتحقق أن الرميتين مستقلتان ونكتب `P(A) = 0.5` و `P(B) = 0.5`.",
          "الخطوة 2: نضرب الاحتمالين `0.5 × 0.5 = 0.25` (وهو يطابق `1/4` لأن فضاء العينة `{HH, HT, TH, TT}` فيه نتيجة واحدة فقط هي `HH`)."
        ],
        examTip: "احذر الخلط بين «مستقلين» (`P(A ∩ B) = P(A)P(B)`) وبين «متنافيين» (`P(A ∩ B) = 0`)! ولا تطبق `P(A)P(B)` أبداً على الأحداث المعتمدة على بعضها (مثل المرض والحمّى في المسألة التالية)."
      }
    },
    {
      id: "3.7",
      kind: "notebook",
      slideRef: "Slides 12–15 & 19",
      shortLabelAr: "مسألة 3: جدول 100 مريض (شرطي/مشترك/هامشي)",
      titleEn: "Solved Problem 3 — Conditional, Joint, Marginal Probability, Multiplication Rule & Bayes' Updating (100 Patients)",
      titleAr: "المسألة المحلولة 3: الاحتمال الشرطي والمشترك والهامشي وقاعدة الضرب وتحديث بايز (جدول 100 مريض)",
      givenEn: "Suppose a medical dataset contains 100 patients classified by whether they have a Disease (A) or No Disease (A'), and whether they have Fever (B) or No Fever (B'), as shown in the exact contingency table below.",
      requiredEn: "From the contingency table, compute: (1) Joint probability P(A ∩ B) = P(Disease, Fever) (Slide 13); (2) Marginal probabilities P(B) = P(Fever) and P(A) = P(Disease) via marginalization (Slide 14); (3) Conditional probability P(A | B) = P(Disease | Fever) (Slide 12); (4) Reverse conditional probability P(B | A) = P(Fever | Disease) and Multiplication Rule verification (Slide 15); and (5) Bayes' Theorem interpretation identifying Prior, Likelihood, and Posterior (Slide 19).",
      dataBlocks: [
        {
          type: "table",
          headers: ["", "Disease (A)", "No Disease (A')", "Total"],
          rows: [
            ["Fever (B)", "30", "20", "50"],
            ["No Fever (B')", "10", "40", "50"],
            ["Total", "40", "60", "100"]
          ]
        }
      ],
      formulas: [
        {
          labelEn: "Joint & Marginal Probabilities (Slides 13–14)",
          math: "P(A ∩ B) = n(A ∩ B) / N,   P(A) = P(A, B) + P(A, B')",
          latex: "P(A \\cap B) = \\frac{n(A \\cap B)}{N}, \\qquad P(A) = P(A, B) + P(A, B')",
          noteAr: "الاحتمال المشترك `Joint` يُحسب بقسمة الخلية على الإجمالي الكلي `100`، والاحتمال الهامشي `Marginal` يُحسب بجمع الاحتمالات المشتركة عبر حالات المتغير الآخر."
        },
        {
          labelEn: "Conditional Probability & Multiplication Rule (Slides 11–12, 15)",
          math: "P(A | B) = P(A ∩ B) / P(B),   P(A ∩ B) = P(A | B) P(B) = P(B | A) P(A)",
          latex: "P(A \\mid B) = \\frac{P(A \\cap B)}{P(B)}, \\qquad P(A \\cap B) = P(A \\mid B)\\,P(B) = P(B \\mid A)\\,P(A)",
          noteAr: "الاحتمال الشرطي يقسم الاحتمال المشترك على احتمال الشرط المعطى، وإعادة ترتيبه تعطي قاعدة الضرب العامة."
        },
        {
          labelEn: "Bayes' Theorem Belief Update (Slides 16 & 19)",
          math: "P(A | B) = [P(B | A) P(A)] / P(B)",
          latex: "P(A \\mid B) = \\frac{P(B \\mid A)\\,P(A)}{P(B)}",
          noteAr: "يربط بين الاحتمال القبلي `Prior P(A)` والترجيح `Likelihood P(B | A)` والدليل `P(B)` لإنتاج الاحتمال البعدي `Posterior P(A | B)`."
        }
      ],
      examSteps: [
        {
          titleEn: "Step 1: Compute Joint Probabilities from the table (Slide 13)",
          textEn: "Divide each interior cell by the grand total N = 100 to obtain the joint probabilities (AND).",
          math: "P(A ∩ B) = P(Disease, Fever) = 30/100 = 0.3,   P(A ∩ B') = P(Disease, No Fever) = 10/100 = 0.1",
          latex: "P(A \\cap B) = \\frac{30}{100} = 0.3, \\qquad P(A \\cap B') = \\frac{10}{100} = 0.1",
          table: null
        },
        {
          titleEn: "Step 2: Compute Marginal Probabilities by Marginalization (Slide 14)",
          textEn: "Obtain P(Disease) and P(Fever) either directly from the Total margins or by summing the joint probabilities over the other variable.",
          math: "P(B) = P(Fever) = 50/100 = 0.5;   P(A) = P(Disease) = P(Disease, Fever) + P(Disease, noFever) = 0.3 + 0.1 = 0.4",
          latex: "P(B) = \\frac{50}{100} = 0.5, \\qquad P(A) = P(\\text{Disease}, \\text{Fever}) + P(\\text{Disease}, \\text{noFever}) = 0.3 + 0.1 = 0.4",
          table: null
        },
        {
          titleEn: "Step 3: Compute Conditional Probability P(Disease | Fever) (Slide 12)",
          textEn: "Apply P(A | B) = P(A ∩ B) / P(B). Among patients who have fever, 60% have the disease.",
          math: "P(A | B) = P(Disease | Fever) = 0.3 / 0.5 = 0.6 (60%)",
          latex: "P(A \\mid B) = P(\\text{Disease} \\mid \\text{Fever}) = \\frac{P(A \\cap B)}{P(B)} = \\frac{0.3}{0.5} = 0.6 \\; (60\\%)",
          table: null
        },
        {
          titleEn: "Step 4: Compute Reverse Conditional Probability P(Fever | Disease) & Verify Multiplication Rule (Slide 15)",
          textEn: "Divide the same joint probability 0.3 by P(A) = 0.4, and verify that both directions of the Multiplication Rule recover P(A ∩ B) = 0.3.",
          math: "P(B | A) = P(Fever | Disease) = 0.3 / 0.4 = 0.75 (75%);   Check: 0.6 × 0.5 = 0.3 = 0.75 × 0.4",
          latex: "P(B \\mid A) = \\frac{P(A \\cap B)}{P(A)} = \\frac{0.3}{0.4} = 0.75 \\; (75\\%), \\qquad P(A \\mid B)P(B) = 0.6 \\times 0.5 = 0.3 = P(B \\mid A)P(A)",
          table: null
        },
        {
          titleEn: "Step 5: Verify Bayes' Theorem — Prior, Likelihood, and Posterior (Slide 19)",
          textEn: "Interpret A = Disease (hypothesis) and B = Fever (evidence). Observing fever updates our belief in disease from 40% (prior) to 60% (posterior).",
          math: "Prior P(A) = 0.40 (40%),  Likelihood P(B | A) = 0.75 (75%),  Posterior P(A | B) = (0.75 × 0.40) / 0.50 = 0.60 (60%)",
          latex: "P(A \\mid B) = \\frac{P(B \\mid A)\\,P(A)}{P(B)} = \\frac{0.75 \\times 0.40}{0.50} = \\frac{0.30}{0.50} = 0.60 \\; (60\\%)",
          table: {
            type: "table",
            headers: ["Bayes Term (Slide 19)", "Symbol", "Formula & Value", "Meaning"],
            rows: [
              ["Prior", "P(A)", "40 / 100 = 0.40 (40%)", "Initial belief in disease before seeing fever"],
              ["Likelihood", "P(B | A)", "0.3 / 0.4 = 0.75 (75%)", "Probability of fever given disease is present"],
              ["Evidence", "P(B)", "50 / 100 = 0.50 (50%)", "Overall probability of observing fever"],
              ["Posterior", "P(A | B)", "0.3 / 0.5 = 0.60 (60%)", "Updated belief in disease after seeing fever"]
            ]
          }
        }
      ],
      finalAnswerEn: "P(A ∩ B) = 0.3, P(B) = 0.5, P(A) = 0.4, P(Disease | Fever) = 0.6 (60%), and P(Fever | Disease) = 0.75 (75%).",
      finalAnswerLatex: "P(A \\cap B) = 0.3, \\quad P(A) = 0.4, \\quad P(B) = 0.5, \\quad P(A \\mid B) = 0.6 \\;(60\\%), \\quad P(B \\mid A) = 0.75 \\;(75\\%)",
      finalAnswerAr: "الاحتمال المشترك `0.3`، والهامشيان `P(Disease) = 0.4` و `P(Fever) = 0.5`، واحتمال المرض بمعلومية الحمّى `P(A | B) = 0.6` (`60%`)، واحتمال الحمّى بمعلومية المرض `P(B | A) = 0.75` (`75%`).",
      explanationAr: {
        overview: "هذه المسألة المحورية تمتد عبر `Slides 12–15 & 19` باستخدام نفس جدول الـ `100` مريض لتوضيح كل أنواع الاحتمالات الأساسية وعلاقتها المباشرة بنظرية بايز.",
        steps: [
          "الخطوة 1 (`Slide 13`): الاحتمال المشترك `Joint` يعني وقوع الحدثين معاً (`AND`)؛ فنأخذ خلية تقاطع `Disease` و `Fever` (`30`) ونقسمها على المجموع الكلي `100` فنحصل على `0.3`.",
          "الخطوة 2 (`Slide 14`): الاحتمال الهامشي `Marginal` هو احتمال متغير واحد بغض النظر عن الآخر؛ نجمع خلايا عمود المرض (`0.3 + 0.1 = 0.4`) وخلايا صف الحمّى (`0.3 + 0.2 = 0.5`).",
          "الخطوة 3 (`Slide 12`): الاحتمال الشرطي `P(Disease | Fever)` يحصرنا داخل صف الحمّى فقط (`50` مريضاً)، فنقسم `0.3 / 0.5 = 0.6` (`60%`).",
          "الخطوة 4 (`Slide 15`): نحسب الشرطي المعكوس `P(Fever | Disease) = 0.3 / 0.4 = 0.75` (`75%`)؛ لاحظ أنه مختلف عن `0.60` لأن المقام تغيّر من `0.5` إلى `0.4`!",
          "الخطوة 5 (`Slide 19`): نتحقق بنظرية بايز: بدأنا بقبلي `40%` قبل رؤية الحمّى، ومع ترجيح `75%` لظهور الحمّى لدى المصابين، قفز الاحتمال البعدي للمرض بعد رؤية الحمّى إلى `60%`."
        ],
        examTip: "أكثر خطأين في الامتحان على هذا الجدول هما: (1) القسمة على `100` عند طلب احتمال شرطي (القسمة تكون على مجموع صف/عمود الشرط المعطى فقط!)، و(2) الخلط بين `P(A | B) = 0.60` و `P(B | A) = 0.75`. وتذكّر أن `P(A)P(B) = 0.4 × 0.5 = 0.2 ≠ 0.3`، إذن المرض والحمّى غير مستقلين!"
      }
    },
    {
      id: "3.8",
      kind: "notebook",
      slideRef: "Slides 17–18",
      shortLabelAr: "بايز والاحتمال الكلي (قط أم كلب)",
      titleEn: "Bayes' Theorem & Total Probability Rule — Cat vs. Dog Classification (Pointed Ears)",
      titleAr: "نظرية بايز وقانون الاحتمال الكلي — تصنيف صورة قط أم كلب (آذان مدببة)",
      givenEn: "Suppose we want to classify an image into one of two classes: C₁ = Cat or C₂ = Dog. We observe the feature X = PointedEars. We are given the priors P(Cat) = 0.4, P(Dog) = 0.6, and the class-conditional likelihoods P(PointedEars | Cat) = 0.8 and P(PointedEars | Dog) = 0.3.",
      requiredEn: "1) Calculate the total probability (evidence) P(X) = P(PointedEars) using the Total Probability Rule. 2) Compute the posterior probabilities P(Cat | X) and P(Dog | X) using Bayes' Theorem. 3) Determine which class the Bayes classifier chooses.",
      dataBlocks: [
        {
          type: "table",
          headers: ["Class Cᵢ", "Prior P(Cᵢ)", "Likelihood P(X | Cᵢ)", "Joint P(X | Cᵢ)P(Cᵢ)", "Posterior P(Cᵢ | X)"],
          rows: [
            ["C₁ = Cat", "0.4", "0.8", "0.8 × 0.4 = 0.32", "0.32 / 0.50 = 0.64"],
            ["C₂ = Dog", "0.6", "0.3", "0.3 × 0.6 = 0.18", "0.18 / 0.50 = 0.36"],
            ["Total", "1.0", "—", "P(X) = 0.50", "1.00"]
          ]
        }
      ],
      formulas: [
        {
          labelEn: "Total Probability Rule (Mathematically Correct Formula)",
          math: "P(X) = Σᵢ₌₁ᵏ P(X | Cᵢ) P(Cᵢ) = P(X | Cat)P(Cat) + P(X | Dog)P(Dog)",
          latex: "P(X) = \\sum_{i=1}^{k} P(X \\mid C_i)\\,P(C_i) = P(X \\mid \\text{Cat})P(\\text{Cat}) + P(X \\mid \\text{Dog})P(\\text{Dog})",
          noteAr: "هذه هي الصيغة الرياضية الصحيحة لقانون الاحتمال الكلي (وهي التي استُخدمت فعلياً في الحل الرقمي بـ `Slide 17` ويمين `Slide 18`)؛ انتبه لتنبيه الخطأ المطبعي في صندوقي `Slides 18 & 22` أسفل الشرح!"
        },
        {
          labelEn: "Bayes' Theorem for Pattern Recognition (Slide 16)",
          math: "P(Cᵢ | X) = [P(X | Cᵢ) P(Cᵢ)] / P(X)",
          latex: "P(C_i \\mid X) = \\frac{P(X \\mid C_i)\\,P(C_i)}{P(X)}",
          noteAr: "لحساب الاحتمال البعدي الدقيق لكل فئة، نقسم حاصل ضرب الترجيح في القبلي على الدليل `P(X)`."
        }
      ],
      examSteps: [
        {
          titleEn: "Step 1: Compute the Evidence P(PointedEars) using the Total Probability Rule",
          textEn: "Sum the joint probabilities P(X | Cᵢ)P(Cᵢ) across both mutually exclusive classes (Cat and Dog).",
          math: "P(X) = P(X | Cat)P(Cat) + P(X | Dog)P(Dog) = (0.8 × 0.4) + (0.3 × 0.6) = 0.32 + 0.18 = 0.5",
          latex: "P(X) = P(X \\mid \\text{Cat})P(\\text{Cat}) + P(X \\mid \\text{Dog})P(\\text{Dog}) = (0.8 \\times 0.4) + (0.3 \\times 0.6) = 0.32 + 0.18 = 0.5",
          table: null
        },
        {
          titleEn: "Step 2: Compute the Posterior Probability P(Cat | X)",
          textEn: "Substitute P(X | Cat)P(Cat) = 0.32 and P(X) = 0.5 into Bayes' Theorem.",
          math: "P(Cat | X) = [P(X | Cat)P(Cat)] / P(X) = (0.8 × 0.4) / 0.5 = 0.32 / 0.5 = 0.64",
          latex: "P(\\text{Cat} \\mid X) = \\frac{P(X \\mid \\text{Cat})\\,P(\\text{Cat})}{P(X)} = \\frac{0.8 \\times 0.4}{0.5} = \\frac{0.32}{0.5} = 0.64",
          table: null
        },
        {
          titleEn: "Step 3: Compute the Posterior Probability P(Dog | X)",
          textEn: "Compute P(Dog | X) directly by Bayes' Theorem (or via the complement 1 − P(Cat | X)).",
          math: "P(Dog | X) = (0.3 × 0.6) / 0.5 = 0.18 / 0.5 = 0.36   (Check: 0.64 + 0.36 = 1.00)",
          latex: "P(\\text{Dog} \\mid X) = \\frac{P(X \\mid \\text{Dog})\\,P(\\text{Dog})}{P(X)} = \\frac{0.18}{0.5} = 0.36 \\quad (\\text{or } 1 - 0.64 = 0.36)",
          table: null
        },
        {
          titleEn: "Step 4: Make the Classification Decision",
          textEn: "Compare the two posterior probabilities and choose the class with the larger posterior.",
          math: "P(Cat | X) = 0.64 > P(Dog | X) = 0.36  →  Choose Cat",
          latex: "P(\\text{Cat} \\mid X) = 0.64 > P(\\text{Dog} \\mid X) = 0.36 \\implies \\text{Classifier chooses } \\mathbf{Cat}",
          table: null
        }
      ],
      finalAnswerEn: "P(PointedEars) = 0.5, P(Cat | X) = 0.64, P(Dog | X) = 0.36 → Classifier chooses Cat.",
      finalAnswerLatex: "P(X) = 0.5, \\quad P(\\text{Cat} \\mid X) = 0.64, \\quad P(\\text{Dog} \\mid X) = 0.36 \\implies \\hat{C} = \\text{Cat}",
      finalAnswerAr: "الدليل `P(PointedEars) = 0.5`، والاحتمالان البعديان `P(Cat | X) = 0.64` (`64%`) و `P(Dog | X) = 0.36` (`36%`)، وبالتالي يختار المصنف فئة `Cat`.",
      explanationAr: {
        overview: "المثال التطبيقي الأول لنظرية بايز في التصنيف (`Slides 17–18`): يوضح كيف نستطيع حساب الاحتمالات البعدية الدقيقة للفئات وكيف يتغلب دليل قوي (`PointedEars`) على احتمال قبلي أصغر (`0.4` مقابل `0.6`).",
        steps: [
          "الخطوة 1: نحسب الدليل `P(PointedEars)` بقانون الاحتمال الكلي: نضرب ترجيح كل فئة في قبليها (`0.8 × 0.4 = 0.32` للقطط، و `0.3 × 0.6 = 0.18` للكلاب) ثم نجمعهما فنحصل على `0.50`.",
          "الخطوة 2: نحسب `P(Cat | X) = 0.32 / 0.50 = 0.64` (`64%`).",
          "الخطوة 3: نحسب `P(Dog | X) = 0.18 / 0.50 = 0.36` (`36%`)، ونتحقق أن `0.64 + 0.36 = 1.00`.",
          "الخطوة 4: نقارن `0.64 > 0.36` فيكون قرار المصنف `Cat` — لاحظ أن احتمال القطط قفز من `40%` قبل رؤية الآذان المدببة إلى `64%` بعدها!"
        ],
        examTip: "تنبيه حاسم جداً بشأن خطأ مطبعي في السلايدات (`Slides 18 & 22`): كُتب خطأً في مربع قانون الاحتمال الكلي `P(X) = Σ P(Cᵢ | X) P(Cᵢ)` بعكس ترتيب الشرط! لكن الصيغة الرياضية الصحيحة (والتي طبّقها الدكتور فعلياً بالأرقام على يمين `Slide 18` وفي `Slide 17`) هي `P(X) = Σ P(X | Cᵢ) P(Cᵢ)`. احفظ واكتب دائماً `P(X | Cᵢ) P(Cᵢ)` في الامتحان!"
      }
    },
    {
      id: "3.9",
      kind: "notebook",
      slideRef: "Slides 23–24",
      shortLabelAr: "قاعدة قرار بايز (تشخيص السكري)",
      titleEn: "Pattern Recognition Example — Bayes Decision Rule (Blood Glucose Classification)",
      titleAr: "مثال التعرف على الأنماط: قاعدة قرار بايز لتصنيف مريض (جلوكوز الدم)",
      givenEn: "We want to classify a patient using a single continuous feature X = blood glucose into two classes: C₁ = Diabetic and C₂ = Non-diabetic. The class priors are P(C₁) = 0.3 and P(C₂) = 0.7. For a particular blood-glucose measurement x = 150, the class-conditional densities (likelihoods) are p(x | C₁) = 0.04 and p(x | C₂) = 0.01.",
      requiredEn: "Classify the patient with x = 150 using the Bayes Decision Rule by comparing the unnormalized posteriors p(x | Cᵢ)P(Cᵢ) without needing to calculate P(X), and verify that normalizing by p(x) yields the exact same decision.",
      dataBlocks: [
        {
          type: "table",
          headers: ["Class Cᵢ", "Prior P(Cᵢ)", "Likelihood p(x = 150 | Cᵢ)", "Score p(x | Cᵢ)P(Cᵢ)", "Normalized Posterior (Check)"],
          rows: [
            ["C₁ = Diabetic", "0.3", "0.04", "0.04 × 0.3 = 0.012", "0.012 / 0.019 ≈ 0.6316 (63.16%)"],
            ["C₂ = Non-diabetic", "0.7", "0.01", "0.01 × 0.7 = 0.007", "0.007 / 0.019 ≈ 0.3684 (36.84%)"]
          ]
        }
      ],
      formulas: [
        {
          labelEn: "Fundamental Bayes Decision Rule (Slide 24)",
          math: "Ĉ = argmax_{Cᵢ} P(X | Cᵢ) P(Cᵢ)   (for continuous features: argmax_{Cᵢ} p(x | Cᵢ) P(Cᵢ))",
          latex: "\\hat{C} = \\arg\\max_{C_i} \\, P(X \\mid C_i)\\,P(C_i) \\qquad \\left(\\text{continuous: } \\arg\\max_{C_i}\\, p(x \\mid C_i)\\,P(C_i)\\right)",
          noteAr: "لا نحتاج لحساب المقام `P(X)` عند اتخاذ قرار التصنيف لأنه نفس المقام الموجب الثابت لكل الفئات؛ نكتفي بتعظيم البسط `p(x | Cᵢ) P(Cᵢ)`."
        }
      ],
      examSteps: [
        {
          titleEn: "Step 1: Compute the unnormalized posterior score for C₁ (Diabetic)",
          textEn: "Multiply the class-conditional likelihood p(x = 150 | C₁) = 0.04 by the prior P(C₁) = 0.3.",
          math: "Score(C₁) = p(x | C₁) P(C₁) = 0.04 × 0.3 = 0.012",
          latex: "p(x \\mid C_1)\\,P(C_1) = 0.04 \\times 0.3 = 0.012",
          table: null
        },
        {
          titleEn: "Step 2: Compute the unnormalized posterior score for C₂ (Non-diabetic)",
          textEn: "Multiply the class-conditional likelihood p(x = 150 | C₂) = 0.01 by the prior P(C₂) = 0.7.",
          math: "Score(C₂) = p(x | C₂) P(C₂) = 0.01 × 0.7 = 0.007",
          latex: "p(x \\mid C_2)\\,P(C_2) = 0.01 \\times 0.7 = 0.007",
          table: null
        },
        {
          titleEn: "Step 3: Apply the Bayes Decision Rule (compare without P(X))",
          textEn: "Since P(X) is identical for both classes, compare the two numerator scores directly and pick the larger one.",
          math: "0.012 > 0.007  →  Classify x = 150 as C₁ (Diabetic)",
          latex: "0.012 > 0.007 \\implies x = 150 \\rightarrow C_1 \\; (\\text{Diabetic})",
          table: null
        },
        {
          titleEn: "Step 4: Optional Verification — Normalizing by p(x) confirms the same decision",
          textEn: "Even if we compute the evidence density p(x) = 0.012 + 0.007 = 0.019 and divide both scores by p(x), the winning class does not change.",
          math: "p(x) = 0.019;   P(C₁ | x=150) = 0.012/0.019 ≈ 0.6316 (63.16%) > P(C₂ | x=150) = 0.007/0.019 ≈ 0.3684 (36.84%)",
          latex: "p(x) = 0.012 + 0.007 = 0.019 \\implies P(C_1 \\mid x) = \\frac{0.012}{0.019} \\approx 0.6316 > P(C_2 \\mid x) = \\frac{0.007}{0.019} \\approx 0.3684",
          table: null
        }
      ],
      finalAnswerEn: "Since p(x | C₁)P(C₁) = 0.012 > p(x | C₂)P(C₂) = 0.007, we classify x = 150 → C₁ (Diabetic).",
      finalAnswerLatex: "0.012 > 0.007 \\implies \\hat{C} = C_1 \\; (\\text{Diabetic})",
      finalAnswerAr: "بما أن `0.012 > 0.007`، يُصنَّف المريض عند قراءة جلوكوز `x = 150` ضمن الفئة `C₁ (Diabetic)` — ودون الحاجة لحساب المقام `P(X)`.",
      explanationAr: {
        overview: "المثال الختامي للمحاضرة (`Slides 23–24`) يجسّد الجسر الكامل: `probability theory → statistical pattern recognition → classification`؛ نطبق قاعدة قرار بايز على خاصية متصلة (مستوى جلوكوز الدم `x = 150`) دون الحاجة لحساب `P(X)`.",
        steps: [
          "الخطوة 1: نحسب درجة فئة السكري `C₁` بضرب الكثافة في القبلي: `0.04 × 0.3 = 0.012`.",
          "الخطوة 2: نحسب درجة فئة غير السكري `C₂` بضرب الكثافة في القبلي: `0.01 × 0.7 = 0.007`.",
          "الخطوة 3: نقارن الرقمين مباشرةً (`0.012 > 0.007`) دون حساب المقام `P(X)` فنصنّف المريض كـ `C₁ (Diabetic)` — لاحظ مرة أخرى أن الترجيح القوي (`0.04` مقابل `0.01`، أي `4` أضعاف!) تغلّب على القبلي الأصغر (`0.3` مقابل `0.7`).",
          "الخطوة 4 (تحقق إضافي): لو حسبت الدليل `p(x) = 0.012 + 0.007 = 0.019` وقسمت عليه، ستجد `P(C₁ | x=150) ≈ 63.16%` مقابل `36.84%`، وهو نفس القرار تماماً!"
        ],
        examTip: "ملاحظتان مهمتان للامتحان من `Slides 23–24`: (1) لا تنسَ كتابة صيغة قاعدة قرار بايز `Ĉ = argmax_{Cᵢ} P(X | Cᵢ)P(Cᵢ)` وذكر أننا أهملنا `P(X)` لأنه مقام مشترك ثابت لجميع الفئات؛ (2) على يمين `Slide 23` كُتب اختصاراً `P(x) = 0.04(0.3) = 0.012` و `P(x) = 0.01(0.7) = 0.007`، لكن الأصح والأدق في ورقة الامتحان أن تكتب `p(x | C₁)P(C₁) = 0.012` و `p(x | C₂)P(C₂) = 0.007` حتى لا يُظن أن القيمتين هما الدليل `p(x)` نفسه!"
      }
    }
  ]
});
