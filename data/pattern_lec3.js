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
      type: "tf",
      questionEn: "True or False: For any event A, its probability P(A) can occasionally be negative or greater than 1 when dealing with overlapping events.",
      options: {
        T: "True (صح)",
        F: "False (غلط)"
      },
      answer: "F",
      hintAr: {
        questionExplain: "العبارة تختبر القاعدة الأساسية لحدود قيمة أي احتمال `P(A)` في `Slide 4`.",
        conceptClue: "راجع أول متباينة في `Slide 4` حول الحدود المسموح بها لأي احتمال `P(A)`.",
        watchOut: "فرّق بين قيمة «دالة الكثافة» `f(x)` في المتغيرات المتصلة وبين قيمة «الاحتمال» `P(A)` نفسها، وتذكّر كيف تتعامل قاعدة الجمع مع الأحداث المتداخلة."
      },
      whyEn: "Slide 4: Every probability must satisfy 0 ≤ P(A) ≤ 1 (0 = impossible, 1 = certain). Overlapping events use the Addition Rule subtracting P(A ∩ B) so probabilities never exceed 1.",
      explanationAr: {
        questionExplain: "العبارة تختبر البديهية الأساسية لحدود الاحتمال في `Slide 4`.",
        summary: "العبارة خاطئة (`False — غلط`): أي احتمال `P(A)` محصور دائماً بين `0` و `1` (`0 ≤ P(A) ≤ 1`) ولا يمكن أبداً أن يكون سالباً أو أكبر من `1`.",
        details: [
          "`P(A) = 0` تعني حدثاً مستحيلاً، و `P(A) = 1` تعني حدثاً مؤكداً.",
          "عند تداخل الأحداث نطبق قاعدة الجمع `P(A ∪ B) = P(A) + P(B) − P(A ∩ B)` التي تضمن بقاء الناتج `≤ 1`."
        ],
        whyOthersWrong: "الاختيار (`True — صح`) خاطئ لأنه يخالف القاعدة الجوهرية `0 ≤ P(A) ≤ 1` في `Slide 4`."
      }
    },
    {
      num: 24,
      type: "tf",
      questionEn: "True or False: In a two-class pattern recognition problem containing only Cat and Dog images (Slide 7), the prior probabilities satisfy P(Cat) + P(Dog) = 1 and represent class probabilities before observing any features.",
      options: {
        T: "True (صح)",
        F: "False (غلط)"
      },
      answer: "T",
      hintAr: {
        questionExplain: "العبارة تراجع حقيقتين أساسيتين حول الاحتمالات القبلية `prior probabilities` في `Slide 7`.",
        conceptClue: "تحقق من النقطتين في `Slide 7`: هل مجموع الاحتمالين القبليين للفئتين الشاملتين المتنافيتين يساوي `1`؟ وهل تُحسب `prior probabilities` قبل ملاحظة الخصائص؟",
        watchOut: "في المثال: `P(Cat) = 80/200 = 0.4` و `P(Dog) = 120/200 = 0.6` ومجموعهما `1`."
      },
      whyEn: "Slide 7 explicitly highlights P(Cat) + P(Dog) = 1 and defines prior probabilities as class probabilities before observing features.",
      explanationAr: {
        questionExplain: "العبارة تختبر تعريف وخاصية المجموع للاحتمالات القبلية في `Slide 7`.",
        summary: "العبارة صحيحة (`True — صح`): مجموع الاحتمالات القبلية لجميع الفئات المتنافية والشاملة يساوي `1` (`0.4 + 0.6 = 1`)، وهي تمثل احتمالات الفئات قبل رصد أي خصائص.",
        details: [
          "بشكل عام لأي `k` فئة متنافية تغطي كل العينات: `Σᵢ₌₁ᵏ P(Cᵢ) = 1`.",
          "بعد رصد الخصائص `X` تتحول الاحتمالات القبلية `P(Cᵢ)` إلى احتمالات بعدية `P(Cᵢ | X)` عبر نظرية بايز."
        ],
        whyOthersWrong: "الاختيار (`False — غلط`) خاطئ لأن كلا الجزأين في العبارة وردا صراحةً في `Slide 7`."
      }
    },
    {
      num: 25,
      type: "tf",
      questionEn: "True or False: In the Addition Rule P(A ∪ B) = P(A) + P(B) − P(A ∩ B), subtracting P(A ∩ B) is necessary because outcomes belonging to both A and B were counted twice when adding P(A) and P(B) (Slide 9).",
      options: {
        T: "True (صح)",
        F: "False (غلط)"
      },
      answer: "T",
      hintAr: {
        questionExplain: "العبارة تتحقق من صيغة قاعدة الجمع `Addition Rule` والسبب المباشر لطرح التقاطع في `Slide 9`.",
        conceptClue: "تذكّر السؤال القصير أسفل يسار `Slide 9`: لماذا نطرح `P(A ∩ B)` في قاعدة الجمع `Addition Rule`؟",
        watchOut: "فكّر في عدد المرات التي تدخل بها العناصر المشتركة بين `A` و `B` عند جمع `P(A)` و `P(B)`."
      },
      whyEn: "Slide 9 explicitly asks 'Why subtract the intersection?' and answers: 'Because it was counted twice.'",
      explanationAr: {
        questionExplain: "العبارة تراجع المبرر المنطقي لقاعدة الجمع في `Slide 9`.",
        summary: "العبارة صحيحة (`True — صح`): عند جمع `P(A)` و `P(B)` تُحسب عناصر التقاطع `A ∩ B` مرتين (مرة داخل `A` ومرة داخل `B`)، لذا يجب طرح `P(A ∩ B)` مرة واحدة.",
        details: [
          "في مثال `Slide 9`: `60` يدرسون `AI` و `50` يدرسون `IoT` و `20` يدرسون كليهما ← `P(A ∪ I) = 0.6 + 0.5 − 0.2 = 0.9`."
        ],
        whyOthersWrong: "الاختيار (`False — غلط`) خاطئ لأن هذا هو التفسير الحرفي الوارد في `Slide 9`."
      }
    },
    {
      num: 26,
      type: "tf",
      questionEn: "True or False: For ANY two events A and B — whether they are independent or dependent — their joint probability is always computed by the simple product P(A ∩ B) = P(A)P(B) (Slides 10 & 15).",
      options: {
        T: "True (صح)",
        F: "False (غلط)"
      },
      answer: "F",
      hintAr: {
        questionExplain: "العبارة تعمّم قاعدة الضرب البسيطة `P(A ∩ B) = P(A)P(B)` على **كل** الأحداث حتى غير المستقلة `dependent`. هل هذا صحيح؟",
        conceptClue: "قارن بين قاعدة `Slide 10` (الأحداث المستقلة) وقاعدة `Slide 15` (قاعدة الضرب العامة `Multiplication Rule`)، واختبر هل `P(A)P(B)` تطابق `P(A ∩ B)` دائماً في جدول المرض والحمّى!",
        watchOut: "تحقق من شمول كلمة `ANY` في العبارة: هل يكفي ضرب الاحتمالين الهامشيين عندما يؤثر وقوع أحد الحدثين على احتمال الآخر؟"
      },
      whyEn: "Slides 10 & 15: P(A ∩ B) = P(A)P(B) holds ONLY for independent events. For general (including dependent) events, the Multiplication Rule is P(A ∩ B) = P(A | B)P(B). For instance, in the Disease/Fever table P(A)P(B) = 0.4×0.5 = 0.2 ≠ 0.3 = P(A ∩ B).",
      explanationAr: {
        questionExplain: "العبارة تختبر التمييز الحاسم بين قاعدة ضرب الأحداث المستقلة (`Slide 10`) وقاعدة الضرب العامة (`Slide 15`).",
        summary: "العبارة خاطئة (`False — غلط`): المعادلة `P(A ∩ B) = P(A)P(B)` تصح فقط للأحداث **المستقلة** `independent`؛ أما في الحالة العامة (شاملة الأحداث المعتمدة على بعضها) فنستخدم قاعدة الضرب العامة `P(A ∩ B) = P(A | B) P(B)`.",
        details: [
          "مثال مضاد مباشر من المحاضرة (`Slides 12–15`): `P(Disease) = 0.4` و `P(Fever) = 0.5`، وحاصل ضربهما `0.4 × 0.5 = 0.2`، بينما الاحتمال المشترك الفعلي في الجدول هو `P(Disease ∩ Fever) = 0.3` لأن المرض والحمّى حدثان مترابطان (غير مستقلين)!",
          "أما بقاعدة الضرب العامة: `P(Disease | Fever) × P(Fever) = 0.6 × 0.5 = 0.3` بالضبط."
        ],
        whyOthersWrong: "الاختيار (`True — صح`) خاطئ لأنه عمّم شرط الاستقلال على الأحداث المعتمدة على بعضها `dependent events`."
      }
    },
    {
      num: 27,
      type: "tf",
      questionEn: "True or False: Conditional probability is always symmetric, meaning P(A | B) is always equal to P(B | A) (Slides 12 & 15).",
      options: {
        T: "True (صح)",
        F: "False (غلط)"
      },
      answer: "F",
      hintAr: {
        questionExplain: "العبارة تدّعي أن الاحتمال الشرطي متماثل دائماً، أي أن `P(A | B) = P(B | A)` في كل الحالات.",
        conceptClue: "راجع قانوني `P(A | B)` و `P(B | A)` ومقارنتهما الرقمية في المربع السفلي الأيمن من `Slide 15`.",
        watchOut: "انظر إلى المقام في كلتا الصيغتين (`P(B)` مقابل `P(A)`): هل يجب أن يتساوى الكسران دائماً؟"
      },
      whyEn: "Slide 15 clearly proves asymmetry: P(A | B) = P(Disease | Fever) = 0.3 / 0.5 = 0.60, while P(B | A) = P(Fever | Disease) = 0.3 / 0.4 = 0.75.",
      explanationAr: {
        questionExplain: "العبارة تختبر أحد أهم أخطاء الاحتمالات الشائعة وهو افتراض تساوي `P(A | B)` مع `P(B | A)` (`Slide 15`).",
        summary: "العبارة خاطئة (`False — غلط`): الاحتمال الشرطي ليس متماثلاً عموماً؛ ففي جدول المرض والحمّى (`Slide 15`) نجد `P(Disease | Fever) = 0.6` بينما `P(Fever | Disease) = 0.75`.",
        details: [
          "`P(A | B) = P(A ∩ B) / P(B)` بينما `P(B | A) = P(A ∩ B) / P(A)` — نفس البسط لكن بمقامين مختلفين.",
          "والحاجة للتحويل من `P(X | Cᵢ)` (السهل تقديره) إلى `P(Cᵢ | X)` (المطلوب للتصنيف) هي بالضبط سبب أهمية نظرية بايز!"
        ],
        whyOthersWrong: "الاختيار (`True — صح`) خاطئ لأن `P(A | B)` و `P(B | A)` يختلفان كلما اختلف `P(A)` عن `P(B)` (ومثال المحاضرة أعطى `0.6 ≠ 0.75`)."
      }
    },
    {
      num: 28,
      type: "tf",
      questionEn: "True or False: A marginal probability such as P(Disease) can be computed by summing the joint probabilities over all possible states of the other variable: P(Disease) = P(Disease, Fever) + P(Disease, No Fever) (Slide 14).",
      options: {
        T: "True (صح)",
        F: "False (غلط)"
      },
      answer: "T",
      hintAr: {
        questionExplain: "العبارة تختبر طريقة استنتاج الاحتمال الهامشي `Marginal Probability` من الاحتمالات المشتركة في `Slide 14`.",
        conceptClue: "راجع تعريف ومعادلة `Marginal Probability` في `Slide 14` وكيف يرتبط هامش الجدول بالاحتمالات المشتركة في العمود نفسه.",
        watchOut: "تأكد هل الحدثان `Fever` و `No Fever` متنافيان ويغطيان جميع الحالات الممكنة للمرضى."
      },
      whyEn: "Slide 14 directly demonstrates marginalization: P(Disease) = P(Disease, Fever) + P(Disease, noFever) = 0.3 + 0.1 = 0.4.",
      explanationAr: {
        questionExplain: "العبارة تتحقق من قاعدة حساب الاحتمال الهامشي بالجمع على المتغير الآخر (`Slide 14`).",
        summary: "العبارة صحيحة (`True — صح`): نحصل على الاحتمال الهامشي بجمع الاحتمالات المشتركة عبر جميع حالات المتغير الآخر، ففي جدول المحاضرة `P(Disease) = 0.3 + 0.1 = 0.4`.",
        details: [
          "هذه العملية تُسمى التهميش `Marginalization` لأنها توافق جمع خلايا العمود أو الصف للحصول على الهامش `Total` في الجدول."
        ],
        whyOthersWrong: "الاختيار (`False — غلط`) خاطئ لأن المعادلة في العبارة هي بالضبط قاعدة الاحتمال الهامشي الواردة في `Slide 14`."
      }
    },
    {
      num: 29,
      type: "tf",
      questionEn: "True or False: In Bayes' Theorem for Pattern Recognition P(Cᵢ | X) = [P(X | Cᵢ) P(Cᵢ)] / P(X), the term P(X | Cᵢ) is called the posterior probability, while P(Cᵢ | X) is called the likelihood (Slides 16 & 19).",
      options: {
        T: "True (صح)",
        F: "False (غلط)"
      },
      answer: "F",
      hintAr: {
        questionExplain: "العبارة تسمّي الحدين `P(X | Cᵢ)` و `P(Cᵢ | X)` في معادلة بايز (`Slides 16 & 19`) — تحقق من مطابقة كل مصطلح لرمزه الصحيح.",
        conceptClue: "اربط كل مصطلح بسؤاله في `Slide 19`: أيهما احتمال الفئة «بعد» رؤية الخصائص `X`، وأيهما احتمال ظهور الخصائص `X` إذا كانت الفئة `Cᵢ`؟",
        watchOut: "راقب بدقة ما يقع قبل وبعد شرطة الشرط `|` في كل من `P(X | Cᵢ)` و `P(Cᵢ | X)`."
      },
      whyEn: "Slides 16 & 19 state the exact opposite: P(X | Cᵢ) is the likelihood (probability of observed features given the class), while P(Cᵢ | X) is the posterior probability (updated probability of the class after seeing the features).",
      explanationAr: {
        questionExplain: "العبارة تختبر عدم الخلط بين مصطلحي `Likelihood` و `Posterior` في `Slides 16 & 19`.",
        summary: "العبارة خاطئة (`False — غلط`): تم عكس التسميتين! فـ `P(X | Cᵢ)` هو الترجيح `Likelihood` (احتمال الخصائص علماً بالفئة)، بينما `P(Cᵢ | X)` هو الاحتمال البعدي `Posterior probability` (احتمال الفئة بعد رؤية الخصائص).",
        details: [
          "راجع المصطلحات الأربعة من `Slide 16` معاً: `P(Cᵢ)` = `Prior`، `P(X | Cᵢ)` = `Likelihood`، `P(X)` = `Evidence`، `P(Cᵢ | X)` = `Posterior`."
        ],
        whyOthersWrong: "الاختيار (`True — صح`) خاطئ لأن العبارة بدّلت بين تعريفي `Likelihood` و `Posterior`."
      }
    },
    {
      num: 30,
      type: "tf",
      questionEn: "True or False: By the Total Probability Rule for mutually exclusive and exhaustive classes C₁, …, Cₖ, the evidence P(X) equals Σᵢ₌₁ᵏ P(X | Cᵢ) P(Cᵢ) (Slides 17–18).",
      options: {
        T: "True (صح)",
        F: "False (غلط)"
      },
      answer: "T",
      hintAr: {
        questionExplain: "العبارة تعرض الصيغة الرياضية لقانون الاحتمال الكلي لحساب `P(X)` عبر جميع الفئات `C₁, …, Cₖ`.",
        conceptClue: "تحقق من صيغة كل حد داخل المجموع في قانون الاحتمال الكلي (تذكّر كيف يُفك الاحتمال المشترك `P(X ∩ Cᵢ)` بقاعدة الضرب، وكيف حُسب `P(PointedEars)` في `Slide 17`).",
        watchOut: "تأكد من ترتيب الشرط `P(X | Cᵢ)` مقابل `P(Cᵢ | X)`، وتذكّر أننا نعتمد الصيغة الرياضية الصحيحة دائماً."
      },
      whyEn: "Mathematically and as computed in Slide 17 and the right-hand calculation of Slide 18, P(X) = Σᵢ₌₁ᵏ P(X | Cᵢ) P(Cᵢ) = P(X | Cat)P(Cat) + P(X | Dog)P(Dog). (Note: the boxed formula on Slides 18 & 22 had a typo printing P(Cᵢ | X)P(Cᵢ).)",
      explanationAr: {
        questionExplain: "العبارة تثبّت الصيغة الرياضية الصحيحة لقانون الاحتمال الكلي وتذكّر بالتنبيه الخاص بالخطأ المطبعي في السلايدات.",
        summary: "العبارة صحيحة (`True — صح`): قانون الاحتمال الكلي الصحيح رياضياً هو `P(X) = Σᵢ₌₁ᵏ P(X | Cᵢ) P(Cᵢ)`، وهو ما استُخدم فعلياً في حساب مثال القط والكلب في `Slide 17` (`0.8 × 0.4 + 0.3 × 0.6 = 0.5`).",
        details: [
          "كل حد في المجموع يمثل الاحتمال المشترك `P(X ∩ Cᵢ) = P(X | Cᵢ) P(Cᵢ)`، ومجموعها عبر الفئات المتنافية الشاملة يعطي الاحتمال الهامشي `P(X)`.",
          "ملاحظة للطلاب: احتوت مربعات القانون في `Slides 18 & 22` على خطأ مطبعي بكتابة `P(Cᵢ | X) P(Cᵢ)`، بينما الحل الرقمي بجانبها مباشرة استخدم الصيغة الصحيحة `P(X | Cᵢ) P(Cᵢ)` المذكورة في هذا السؤال."
        ],
        whyOthersWrong: "الاختيار (`False — غلط`) خاطئ لأن الصيغة `P(X) = Σᵢ₌₁ᵏ P(X | Cᵢ) P(Cᵢ)` هي الصيغة الصحيحة والمثبتة رياضياً والمطبقة عددياً في `Slide 17`."
      }
    },
    {
      num: 31,
      type: "tf",
      questionEn: "True or False: For a continuous random variable X (such as human height), the probability of observing any single exact value P(X = x) is 0, so probability must be computed over an interval by integrating its PDF f(x) (Slide 21).",
      options: {
        T: "True (صح)",
        F: "False (غلط)"
      },
      answer: "T",
      hintAr: {
        questionExplain: "العبارة تختبر الخاصية الجوهرية للمتغير العشوائي المتصل `Continuous Random Variable` ودالة الكثافة `PDF` في `Slide 21`.",
        conceptClue: "انظر للنقطة المميزة بكلمة `Important` أسفل يمين `Slide 21` حول المتغيرات المتصلة: ما احتمال قيمة مفردة بالضبط مقابل احتمال فترة؟",
        watchOut: "فرّق بين المتغير المتقطع الذي يستخدم `PMF` وبين المتغير المتصل الذي يستخدم `PDF` والمساحة تحت المنحنى."
      },
      whyEn: "Slide 21 highlights: 'Important: P(X = x) = 0, for a continuous variable. Instead: P(a ≤ X ≤ b) = ∫ₐᵇ f(x) dx.'",
      explanationAr: {
        questionExplain: "العبارة تراجع الخاصية الأساسية لدالة الكثافة الاحتمالية `PDF` للمتغيرات المتصلة في `Slide 21`.",
        summary: "العبارة صحيحة (`True — صح`): للمتغير العشوائي المتصل يوجد عدد لا نهائي غير معدود من القيم، لذا يكون احتمال أي قيمة محددة بالضبط `P(X = x) = 0`، وتُحسب الاحتمالات على فترة عبر تكامل `f(x)`: `P(a ≤ X ≤ b) = ∫ₐᵇ f(x) dx`.",
        details: [
          "مثال `Slide 21`: الطول `X = height` يمكن أن يأخذ قيماً مثل `170.1` أو `170.12` أو `170.123`، فالمساحة فوق نقطة واحدة `x` عرضها صفر تساوي صفراً.",
          "أما في المتغير المتقطع `Discrete` (مثل عدد العيوب `0, 1, 2, …`) فتُستخدم دالة الكتلة `PMF` ويمكن أن يكون `P(X = x) > 0`."
        ],
        whyOthersWrong: "الاختيار (`False — غلط`) خاطئ لأن هذه القاعدة منصوص عليها صراحة تحت كلمة `Important` في `Slide 21`."
      }
    },
    {
      num: 32,
      type: "tf",
      questionEn: "True or False: From the formula summary on Slide 22, the Variance is given by Var(X) = (E[X])² − E[X²], and the Standard Deviation is σ = Var(X)².",
      options: {
        T: "True (صح)",
        F: "False (غلط)"
      },
      answer: "F",
      hintAr: {
        questionExplain: "العبارة تختبر دقة معادلتي التباين `Var(X)` والانحراف المعياري `σ` من `Slide 22`.",
        conceptClue: "افحص كلا القانونين في `Slide 22` بدقة: في التباين أيهما يُطرح من الآخر، وهل التباين يمكن أن يكون سالباً؟ وفي الانحراف المعياري ما علاقته الجبرية بـ `Var(X)`؟",
        watchOut: "دقّق في ترتيب الطرح داخل معادلة التباين وفي الأس/الجذر في معادلة الانحراف المعياري!"
      },
      whyEn: "Slide 22: Var(X) = E[X²] − (E[X])² (not (E[X])² − E[X²], which would be negative), and σ = √Var(X) (not Var(X)²).",
      explanationAr: {
        questionExplain: "العبارة تختبر حفظك الدقيق للمعادلتين `6` و `7` في `Slide 22`.",
        summary: "العبارة خاطئة (`False — غلط`): الصيغة الصحيحة للتباين هي `Var(X) = E[X²] − (E[X])²` (وليس العكس)، والصيغة الصحيحة للانحراف المعياري هي `σ = √Var(X)` (الجذر التربيعي وليس التربيع).",
        details: [
          "دائماً `E[X²] ≥ (E[X])²` لأن التباين `E[(X − μ)²]` غير سالب؛ فلو عكسنا الطرح إلى `(E[X])² − E[X²]` لحصلنا على رقم سالب مستحيل!",
          "والانحراف المعياري `σ = √Var(X)` يزيل أثر التربيع عن وحدات القياس."
        ],
        whyOthersWrong: "الاختيار (`True — صح`) خاطئ لأن كلتا المعادلتين في العبارة غير صحيحتين رياضياً ومخالفتان لـ `Slide 22`."
      }
    },
    {
      num: 33,
      type: "tf",
      questionEn: "True or False: When applying the Bayes Decision Rule to pick the most probable class Ĉ, we MUST always compute the evidence denominator P(X) first, otherwise the selected winning class may change (Slide 24).",
      options: {
        T: "True (صح)",
        F: "False (غلط)"
      },
      answer: "F",
      hintAr: {
        questionExplain: "العبارة تتناول دور المقام `P(X)` في قاعدة قرار بايز (`Slide 24`) — هل حذفه يغيّر الفئة الفائزة `Ĉ`؟",
        conceptClue: "راجع الملاحظة الأولى في `Slide 24` قبل معادلة `Bayes decision rule`: هل يعتمد المقام `P(X)` على الفئة `Cᵢ` أم يبقى ثابتاً لكل الفئات؟",
        watchOut: "فكّر في أثر قسمة عدة أرقام موجبة على نفس المقام الموجب الثابت: هل يتغير أيها الأكبر؟"
      },
      whyEn: "Slide 24 explicitly states: 'Notice that we did not even need to calculate P(X) because it is the same denominator for both classes,' yielding Ĉ = argmax_{Cᵢ} P(X | Cᵢ) P(Cᵢ).",
      explanationAr: {
        questionExplain: "العبارة تختبر الفكرة المركزية وراء تبسيط قاعدة قرار بايز في `Slide 24`.",
        summary: "العبارة خاطئة (`False — غلط`): لا نحتاج لحساب المقام `P(X)` لتحديد الفئة الفائزة `Ĉ`، لأن `P(X)` رقم موجب واحد ثابت لجميع الفئات فلا يغيّر نتيجة `argmax`.",
        details: [
          "لهذا تُكتب قاعدة قرار بايز مباشرة بصورة: `Ĉ = argmax_{Cᵢ} P(X | Cᵢ) P(Cᵢ)`.",
          "نحتاج لحساب `P(X)` فقط إذا أردنا الحصول على قيم الاحتمالات البعدية الحقيقية المطبّعة (التي مجموعها `1`)، كما فعلنا في مثال `Cat/Dog` في `Slide 17`."
        ],
        whyOthersWrong: "الاختيار (`True — صح`) خاطئ لأنه يناقض مباشرةً التبسيط الجوهري لقاعدة قرار بايز المشروح في `Slide 24`."
      }
    },
    {
      num: 34,
      type: "tf",
      questionEn: "True or False: In the Diabetic blood-glucose example at x = 150 (Slide 23), although Non-diabetic has a higher prior probability (0.7 vs. 0.3), Bayes' decision rule classifies the patient as Diabetic because 0.04 × 0.3 = 0.012 > 0.01 × 0.7 = 0.007.",
      options: {
        T: "True (صح)",
        F: "False (غلط)"
      },
      answer: "T",
      hintAr: {
        questionExplain: "العبارة تراجع الحساب والقرار النهائي في مثال جلوكوز الدم `x = 150` في `Slide 23`.",
        conceptClue: "تحقق من معطيات `Slide 23` وحاصل ضرب `p(x | Cᵢ) P(Cᵢ)` لكل من الفئتين `Diabetic` و `Non-diabetic` عند `x = 150`.",
        watchOut: "انتبه لموضع الفاصلة العشرية عند ضرب `0.04 × 0.3` و `0.01 × 0.7` وتأكد من اتجاه المقارنة والقرار."
      },
      whyEn: "Slide 23: P(C₁ = Diabetic) = 0.3, P(C₂ = Non-diabetic) = 0.7, p(x=150 | C₁) = 0.04, p(x=150 | C₂) = 0.01 → 0.012 > 0.007 → classify x = 150 as C₁ (Diabetic).",
      explanationAr: {
        questionExplain: "العبارة تتحقق من الأرقام والحساب والقرار النهائي في المثال التطبيقي لقاعدة بايز في `Slide 23`.",
        summary: "العبارة صحيحة (`True — صح`): رغم أن الاحتمال القبلي لغير المصابين أكبر (`0.7` مقابل `0.3`)، فإن ارتفاع ترجيح مستوى الجلوكوز `150` لدى مرضى السكري (`0.04` مقابل `0.01`) جعل حاصل الضرب `0.012 > 0.007` فصُنّف المريض كـ `Diabetic`.",
        details: [
          "السكري `C₁`: `p(x | C₁) P(C₁) = 0.04 × 0.3 = 0.012`.",
          "غير السكري `C₂`: `p(x | C₂) P(C₂) = 0.01 × 0.7 = 0.007`.",
          "النتيجة: `0.012 > 0.007` ← `x = 150 → C₁ (Diabetic)`."
        ],
        whyOthersWrong: "الاختيار (`False — غلط`) خاطئ لأن كل المعطيات وناتجي الضرب والقرار النهائي مطابقة تماماً لـ `Slide 23`."
      }
    }
  ]
});
