window.AI453_LECTURES.push({
  id: 5,
  number: 5,
  titleEn: "Gaze, Motion and Tracking",
  titleAr: "تتبع النظرة والحركة والتعقب الزمني",
  subtitleAr: "معايرة النظرة، مشكلة لمسة ميداس، التتبع بالتنبؤ والتصحيح، ومعامل k",
  mcqs: [
    {
      num: 1,
      questionEn: "About how large is the part of the visual field that the fovea, the sharp centre of vision, covers?",
      options: {
        A: "About 90°",
        B: "About 20°",
        C: "About 2°",
        D: "About 0.1°"
      },
      answer: "C",
      hintAr: "النقرة المركزية في العين (`fovea`) هي الجزء الصغير جداً المسؤول عن الرؤية الحادة الواضحة. افتكر الزاوية البصرية الصغيرة جداً اللي بتغطيها بالدرجات (رقم صغير جداً أقل من 5 درجات).",
      whyEn: "About the width of a thumbnail at arm's length. This limits gaze to about 1° or 2°, whatever the tracker.",
      explanationAr: {
        summary: "النقرة المركزية في شبكية العين (Fovea) — وهي الجزء الوحيد اللي بنشوف بيه بدقة حادة — بتغطي زاوية صغيرة جداً حوالي 2° فقط من مجال الرؤية (قد عرض ضفر الإبهام وإيدك مفرودة قدامك).",
        details: [
          "المعلومة البيولوجية دي بتحط حد طبيعي لدقة أي متتبع نظر بحوالي 1° إلى 2°، لأن العين نفسها مش محتاجة تصوّب أدق من كده عشان تشوف بوضوح."
        ],
        whyOthersWrong: "90° و 20° مساحات ضخمة تشمل الرؤية الطرفية غير الحادة، و 0.1° أصغر بكتير من حجم الـ Fovea الحقيقي."
      }
    },
    {
      num: 2,
      questionEn: "A gaze tracker shows that a student's gaze rested on a paragraph for 4 seconds. What may the system report?",
      options: {
        A: "That the student read the paragraph",
        B: "That the student understood the paragraph",
        C: "That the student was interested in the paragraph",
        D: "That the student looked at the paragraph"
      },
      answer: "D",
      hintAr: "الجهاز قاس بس إن نظر الطالب ثبت على الفقرة لمدة 4 ثواني (قياس مباشر). افتكر سلم الاستنتاج من المحاضرة الأولى: إيه اللي نقدر نصرّح بيه بأمان بدون ما نخمّن إنه فهم أو سرحان أو مستمتع؟",
      whyEn: "Looking and attending are different. \"Read\" or \"understood\" need other evidence.",
      explanationAr: {
        summary: "المتتبع شاف بس إن عين الطالب كانت موجهة نحو الفقرة لمدة 4 ثواني، فأقصى حاجة صادقة يقدر النظام يبلّغ عنها هي إن الطالب 'نظر إلى الفقرة' (Looked at the paragraph) — مش إنه قرأها أو فهمها أو مهتم بيها!",
        details: [
          "راجع سلم الاستنتاج من المحاضرة 1: 'نظر إلى' هي ملاحظة (Observation/Behaviour)، بينما 'قرأ' أو 'فهم' أو 'مهتم' كلها استنتاجات (Inferences) ممكن تكون غلط تماماً لو الطالب كان سرحان!"
        ],
        whyOthersWrong: "A و B و C كلها قفزات غير مبررة لحالات ذهنية داخلية تحتاج أدلة تانية (زي اختبار فهم أو أسئلة)."
      }
    },
    {
      num: 3,
      questionEn: "Which statement about an infrared eye tracker and a webcam gaze estimator is correct?",
      options: {
        A: "The webcam is more accurate because it sees the whole face",
        B: "The eye tracker reaches about 0.5°–1°; the webcam about 3°–6° on a new person",
        C: "Both reach about 0.5° without calibration",
        D: "The eye tracker needs no hardware beyond a normal camera"
      },
      answer: "B",
      hintAr: "قارن بين جهاز تتبع العين بالأشعة تحت الحمراء (`infrared eye tracker` — هاردوير مخصص ودقته عالية جداً) وبين تقدير النظرة بكاميرا الويب العادية (رخيص بس هامش خطأه أكبر بكتير).",
      whyEn: "Infrared light makes the pupil and the corneal reflection easy to locate. A webcam relies on a learned mapping from appearance.",
      explanationAr: {
        summary: "جهاز تتبع العين بالأشعة تحت الحمراء (Infrared eye tracker) بيوصل لدقة عالية حوالي 0.5° إلى 1°، بينما تقدير النظرة بكاميرا الويب العادية (Webcam) بيدّي خطأ أكبر حوالي 3° إلى 6° على شخص جديد.",
        details: [
          "ليه جهاز الـ IR أدق؟ لأنه بيسقط ضوء أشعة تحت حمراء فيعمل انعكاس واضح على القرنية (Corneal reflection) ويبين حدقة العين بدقة هندسية.",
          "كاميرا الويب العادية بتعتمد على شكل العين الظاهر فقط وبتخمن الاتجاه بنموذج متعلّم، فدقتها أقل بكتير."
        ],
        whyOthersWrong: "A عكس الحقيقة، و C غلط لأن كلاهما يحتاج معايرة وكاميرا الويب مستحيل توصل 0.5° بدون معايرة، و D غلط لأن جهاز الـ IR محتاج مصدر إضاءة وحساس أشعة تحت حمراء خاص."
      }
    },
    {
      num: 4,
      questionEn: "Seen from 60 cm, 1° covers about 1 cm on the screen, and in the lecture an error of 3° needed targets about 9 cm wide. About how wide must a target be for an error of 4°?",
      options: {
        A: "About 4 cm",
        B: "About 12 cm",
        C: "About 40 cm",
        D: "About 4 mm"
      },
      answer: "B",
      hintAr: "لاحظ النسبة في المحاضرة: عند خطأ `3°` (يعني `3 cm` على الشاشة) احتاجنا هدف عرضه `9 cm` (يعني `3` أضعاف الخطأ). طبّق نفس التناسب الطردي على خطأ `4°`.",
      whyEn: "The rule of thumb is a target about three times the error: 4° ≈ 4 cm, so about 12 cm.",
      explanationAr: {
        summary: "القاعدة العملية (Rule of thumb) لتصميم الأزرار بتتبع النظر هي إن عرض الزرار/الهدف لازم يكون حوالي 3 أضعاف الخطأ! هنا خطأ 4° عند مسافة 60 سم ≈ 4 سم، إذن عرض الهدف = 3 × 4 = حوالي 12 سم.",
        details: [
          "تأكد من المثال المذكور في السؤال نفسه: خطأ 3° (≈ 3 سم) احتاج 3 × 3 = 9 سم.",
          "بنفس القاعدة: خطأ 4° (≈ 4 سم) يحتاج 3 × 4 = 12 سم."
        ],
        whyOthersWrong: "4 سم (A) هي مقدار الخطأ نفسه فقط بدون ضرب في 3، و 40 سم (C) و 4 مم (D) بعيدة تماماً."
      }
    },
    {
      num: 5,
      questionEn: "What can a webcam gaze estimator with an error of about 6° tell reliably?",
      options: {
        A: "Which half of the screen is looked at, or screen against away",
        B: "Which word of a sentence is read",
        C: "The exact pixel under the gaze",
        D: "Which of two neighbouring icons is looked at"
      },
      answer: "A",
      hintAr: "لو الخطأ `6°` (يعني حوالي `6 cm` في كل اتجاه على الشاشة)، مستحيل تعرف الشخص بيبص على أنهي حرف أو زرار صغير، لكن إيه المساحات الكبيرة أوي اللي تقدر تميّز بينها بأمان؟",
      whyEn: "6° is several centimetres on the screen: enough for large regions, not for small targets.",
      explanationAr: {
        summary: "خطأ 6° عند مسافة 60 سم يعني حوالي 6 سم على الشاشة (وبقاعدة الـ 3 أضعاف محتاج أهداف عرضها ~18 سم!). فده يكفي فقط للتمييز الموثوق بين مناطق كبيرة جداً زي: أي نصف من الشاشة بتبص عليه، أو هل بتبص على الشاشة ولا بعيد عنها.",
        details: [
          "لازم دايماً نطابق دقة الحساس مع حجم القرار المطلوب في الواجهة.",
          "كاميرا الويب العادية مش قادرة أبداً تميّز كلمة جوه سطر أو أيقونة صغيرة."
        ],
        whyOthersWrong: "الكلمة (B)، البكسل الدقيق (C)، والأيقونات المتجاورة (D) كلها أصغر بكتير من خطأ 6 سم."
      }
    },
    {
      num: 6,
      questionEn: "What are the four steps of a calibration, in order?",
      options: {
        A: "Validate, present, record, fit",
        B: "Present, record, fit, validate",
        C: "Record, fit, present, validate",
        D: "Fit, present, validate, record"
      },
      answer: "B",
      hintAr: "تخيل إنت بتعمل معايرة (`calibration`) لجهاز تتبع النظرة: الأول تعرض نقاط معروفة المكان على الشاشة للمستخدم يبص عليها، ثم تسجّل قراءات العين، ثم تحسب دالة التحويل، وأخيراً تختبر الدقة على نقاط تانية.",
      whyEn: "Show a target, store the measurement, fit the mapping, then measure the error on targets left out of the fit.",
      explanationAr: {
        summary: "خطوات المعايرة (Calibration) الأربع بالترتيب المنطقي هي: Present (اعرض الأهداف) ← Record (سجّل قياسات العين) ← Fit (احسب دالة التحويل/الخط) ← Validate (اختبر الخطأ على أهداف جديدة لم تدخل في الـ Fit).",
        details: [
          "1) Present: عرض نقاط معروفة الموقع على الشاشة ليحدق فيها المستخدم.",
          "2) Record: تسجيل قيمة خاصية العين عند كل نقطة.",
          "3) Fit: ملاءمة معادلة رياضية تربط قياس العين بموقع الشاشة.",
          "4) Validate: التحقق من دقة المعادلة على نقاط منفصلة محجوزة (Held-out targets)."
        ],
        whyOthersWrong: "مستحيل تعمل Validate أو Fit قبل ما تعرض النقاط (Present) وتسجّل البيانات (Record) الأول."
      }
    },
    {
      num: 7,
      questionEn: "A nine-point calibration reports an error of 1.9 mm on its own targets. Why does this number flatter the system?",
      options: {
        A: "Nine points are too many for a fit",
        B: "It describes how well the fit passes through the points it was made from, not the error in use",
        C: "It was measured in millimetres instead of degrees",
        D: "The error on calibration targets is always larger than in use"
      },
      answer: "B",
      hintAr: "هنا إنت قست الخطأ على «نفس» التسع نقاط اللي درّبت وظبطت عليهم المعايرة! افتكر نفس مبدأ تقييم النماذج: الاختبار على بيانات التدريب نفسها بيدي رقم متفائل ولا واقعي؟",
      whyEn: "Only the error on held-out targets is an accuracy. In the lecture it was 3.9 mm inside the grid and 6.2 mm at the corners.",
      explanationAr: {
        summary: "قياس الخطأ على نفس النقاط التسعة اللي اتعملت بيهم المعادلة (Training/Calibration error) بيجمّل النتيجة ويخدعك، لأنه مجرد بيقيس قد إيه المنحنى عدّى على النقاط اللي اترسم عشانها — مش الخطأ الحقيقي وقت الاستخدام على نقاط جديدة!",
        details: [
          "في المحاضرة: الخطأ على نقاط المعايرة كان 1.9 مم فقط، لكن لما اختبرنا على نقاط جديدة (Held-out) كان 3.9 مم جوه الشبكة ووصل 6.2 مم عند الأركان!",
          "نفس فكرة الـ Training score vs Test score في تعلم الآلة."
        ],
        whyOthersWrong: "C غلط لأن القياس بالملليمتر عادي ومفيد، و D عكس الحقيقة تماماً (الخطأ على نقاط المعايرة دايماً أصغر مش أكبر)، و A غلط."
      }
    },
    {
      num: 8,
      questionEn: "Where is the gaze error of a calibrated system usually largest?",
      options: {
        A: "At the calibration targets themselves",
        B: "In the centre of the screen",
        C: "It is the same everywhere",
        D: "At the corners, outside the area of the calibration targets"
      },
      answer: "D",
      hintAr: "المعايرة بتبقى أدق حاجة في نص الشاشة حيث العين مرتاحة وزاوية الرؤية مباشرة. طب فين أكبر خطأ عادةً على الشاشة: عند المركز ولا عند الأطراف والزوايا؟",
      whyEn: "The mapping is used outside the area where it was fitted. Put calibration targets where the interface has its buttons.",
      explanationAr: {
        summary: "أكبر خطأ في نظام معاير بيظهر عادة عند أركان الشاشة وحوافها (At the corners)، خارج المنطقة اللي اتوزعت فيها نقاط المعايرة، لأن النموذج بيضطر يعمل استكمال خارجي (Extrapolation) بعيد عن البيانات اللي شافها.",
        details: [
          "الدرس العملي لتصميم الواجهات: حط نقاط المعايرة قريبة من الأماكن اللي فيها أزرار الواجهة، ولو عندك أزرار في الأركان كبّر حجمها!"
        ],
        whyOthersWrong: "عند نقاط المعايرة نفسها (A) وفي مركز الشاشة (B) الخطأ بيكون أصغر ما يمكن، ومش متساوي في كل مكان (C غلط)."
      }
    },
    {
      num: 9,
      questionEn: "Why is \"select whatever the user looks at\" a poor replacement for a mouse click?",
      options: {
        A: "Gaze trackers cannot run in real time",
        B: "Users cannot look at small buttons at all",
        C: "The eye moves too slowly",
        D: "Every glance becomes a possible command (the Midas touch)"
      },
      answer: "D",
      hintAr: "دي المشكلة الشهيرة باسم لمسة ميداس (`Midas touch`). عينك بتبص طول الوقت عشان تقرأ وتستكشف مش عشان تدوس! إيه اللي هيحصل لو كل حاجة تبص عليها تتفعل وتداس لوحدها؟",
      whyEn: "The eye has no button and never rests. A confirmation, such as a dwell or a key press, is needed.",
      explanationAr: {
        summary: "مشكلة 'لمسة ميداس' (The Midas Touch problem): العين أداة استكشاف مش أداة ضغط وملهاش زرار وعمرها ما بتوقف — فلو كل حاجة تبص عليها تتضغط فوراً، أي نظرة عابرة هتتحول لأمر غير مقصود وتبهدل الواجهة!",
        details: [
          "عشان نحل مشكلة Midas touch بنفصل بين التحديد والتنفيذ: النظرة تحدد المكان، لكن التأكيد يكون إما بالثبات مدة معينة (Dwell time) أو بالضغط على مفتاح أو إيماءة."
        ],
        whyOthersWrong: "متتبعات النظر سريعة وبتشتغل Real-time (A غلط)، وحركة العين سريعة جداً مش بطيئة (C غلط)، و B مش هو السبب الجوهري لمشكلة اختيار كل ما ننظر إليه."
      }
    },
    {
      num: 10,
      questionEn: "What can tracking do that detecting in every frame cannot?",
      options: {
        A: "Work without any detector",
        B: "Remove the need for a camera calibration",
        C: "Say that this is the same hand as before, and fill short gaps with a prediction",
        D: "Find a hand in a single still image"
      },
      answer: "C",
      hintAr: "الكاشف (`detector`) في كل فريم بيشتغل من الصفر وميعرفش المربع ده هو نفس الشخص اللي كان في الفريم اللي فات ولا لأ. المتتبع (`tracker`) بيضيف إيه عبر الزمن؟",
      whyEn: "Detection has no memory. Tracking keeps the last position and speed.",
      explanationAr: {
        summary: "الكشف (Detection) بلا ذاكرة — كل صورة بالنسبة له عالم جديد! أما التتبع (Tracking) فبيحتفظ بذاكرة لآخر موقع وسرعة، فيقدر يقول إن دي 'نفس اليد اللي كانت في الإطار اللي فات' وكمان يسدّ الفجوات القصيرة بالتنبؤ لما اليد تختفي لحظياً.",
        details: [
          "ميزتين حصريتين للتتبع: 1) استمرارية الهوية عبر الإطارات (Data association)، 2) التنبؤ وسد فجوات الحجب القصيرة (Occlusion handling) وتنعيم الضوضاء."
        ],
        whyOthersWrong: "التتبع لسه محتاج كاشف في البداية وعند التصحيح (A غلط)، وملوش علاقة بإلغاء معايرة الكاميرا (B)، ومش بيقدر يلاقي يد في صورة ثابتة واحدة لوحده (D ده شغل الكاشف)."
      }
    },
    {
      num: 11,
      questionEn: "Position 50 px, speed 4 px per frame, k = 0.5. The detector reports 60 px. What is the new estimate?",
      options: {
        A: "54",
        B: "55",
        C: "57",
        D: "60"
      },
      answer: "C",
      hintAr: "مسألة التنبؤ ثم التصحيح: أولاً احسب الموقع المتوقّع `x_pred = position + speed`، وبعدين طبّق معادلة التصحيح `x_new = x_pred + k × (z − x_pred)` حيث `z = 60` و `k = 0.5`.",
      whyEn: "Prediction 50 + 4 = 54. Estimate 54 + 0.5 × (60 − 54) = 57.",
      explanationAr: {
        summary: "نمشي على خطوتين (تنبؤ ثم تصحيح): التنبؤ = الموقع السابق + السرعة = 50 + 4 = 54 px. ثم التصحيح: التقدير الجديد = التنبؤ + k × (القياس − التنبؤ) = 54 + 0.5 × (60 − 54) = 54 + 0.5 × 6 = 54 + 3 = 57 px.",
        details: [
          "الخطوة 1 (Predict): x_pred = 50 + 4 = 54.",
          "الخطوة 2 (Correct): x_est = 54 + 0.5 × (60 − 54) = 54 + 3 = 57."
        ],
        whyOthersWrong: "54 (A) هو التنبؤ قبل التصحيح، 55 (B) ناتج لو نسيت تضيف السرعة 4 وحسبت متوسط 50 و 60 بس، و 60 (D) هو قياس الكاشف الخام (كأن k = 1)."
      }
    },
    {
      num: 12,
      questionEn: "A tracker uses a correction factor k close to 1. How does it behave?",
      options: {
        A: "It follows the detector at once and shakes when the hand is still",
        B: "It ignores the detector completely",
        C: "It deletes the track after every frame",
        D: "It is smooth and reacts late"
      },
      answer: "A",
      hintAr: "بص على معادلة التصحيح `x_new = x_pred + k × (z − x_pred)`: لما `k` تقرب من `1`، التقدير الجديد بيثق في قراءة الكاشف (`z`) أكتر ولا في التنبؤ (`x_pred`)؟ وبالتالي إيه اللي هيحصل لسرعة الاستجابة وللارتعاش؟",
      whyEn: "k near 1 trusts the measurement; k near 0 trusts the prediction.",
      explanationAr: {
        summary: "معامل التصحيح k بيحدد بتثق في مين أكتر: لما k قريب من 1، المتتبع بيثق جداً في الكاشف (Measurement) فيلاحق الحركة فوراً بدون تأخير، لكن لما اليد تثبت بينقل ضوضاء الكاشف وبيتهز (Shakes)!",
        details: [
          "k قريب من 1 (مثل 0.9) ← استجابة فورية + رعشة عالية (مناسب للـ Quick swipe).",
          "k قريب من 0 (مثل 0.1) ← ناعم وثابت جداً + تأخير بعد تغيير الاتجاه (مناسب للـ Steady cursor)."
        ],
        whyOthersWrong: "B و D هما سلوك k القريب من 0 مش من 1، و C غير صحيح."
      }
    },
    {
      num: 13,
      questionEn: "The target is hidden and the detector reports nothing. What does the tracker do in this frame?",
      options: {
        A: "It doubles the correction factor",
        B: "It deletes the track at once",
        C: "It predicts only and keeps the prediction as the estimate",
        D: "It sets the estimate to (0, 0)"
      },
      answer: "C",
      hintAr: "لما الكاشف ما يطلعش قياس جديد في الفريم ده، مفيش خطوة تصحيح — طب المتتبع بيقف ولا بيكمل باستخدام خطوة التنبؤ فقط مع زيادة عدم اليقين؟",
      whyEn: "It coasts on the prediction, and counts the missed frames.",
      explanationAr: {
        summary: "لما الهدف يختفي لحظياً والكاشف ميرجعش حاجة، المتتبع مش بيمسح المسار فوراً؛ بيعمل خطوة التنبؤ فقط (Predict only) ويعتمد التنبؤ كتقدير حالي (Coasting)، ويزوّد عداد الإطارات المفقودة (Missed frames counter).",
        details: [
          "ده بالظبط اللي بيخلّي المتتبع يعبر فجوات الحجب القصيرة (زي مرور اليد ورا عمود) بسلاسة.",
          "لو عدد الإطارات المفقودة عدّى الحد الأقصى (مثلاً 15 إطار)، ساعتها بس بيتم حذف المسار."
        ],
        whyOthersWrong: "حذفه فوراً (B) بيضيع فايدة التتبع عند أي حجب لحظي، وتصفير الموقع لـ (0,0) (D) هيخلّي المؤشر ينط لزاوية الشاشة، و A غير صحيح."
      }
    },
    {
      num: 14,
      questionEn: "Why is a new track shown to the user only after it is seen in 3 of the last 5 frames?",
      options: {
        A: "To remove false detections that last a single frame",
        B: "To save memory",
        C: "To make the tracker faster",
        D: "Because the speed needs exactly 5 frames to compute"
      },
      answer: "A",
      hintAr: "ده شرط تأكيد المسار الجديد. ليه ما نعرضش أي كشف ظهر في فريم واحد فوراً للمستخدم؟ فكّر في الكشوفات الوهمية العابرة اللي بتظهر فريم واحد وتختفي.",
      whyEn: "One frame is not enough evidence. The tentative state filters short false detections.",
      explanationAr: {
        summary: "الانتظار حتى يظهر الكشف الجديد في 3 من آخر 5 إطارات (الحالة المؤقتة Tentative state) هدفه فلترة الاكتشافات الكاذبة العابرة اللي بتظهر في إطار واحد بس وتختفي!",
        details: [
          "دورة حياة المسار (Track lifecycle): Tentative (تحت الاختبار) ← Confirmed (مؤكد ويظهر للمستخدم) ← Deleted (محذوف بعد عدد من الإطارات المفقودة).",
          "إطار واحد مش دليل كافي إنه جسم حقيقي، فالحالة المؤقتة بتنضف الشاشة من الوميض الكاذب."
        ],
        whyOthersWrong: "مش لتوفير الذاكرة (B) ولا التسريع (C)، والسرعة بتتحسب من آخر إطارين فقط مش محتاجة 5 إطارات (D)."
      }
    },
    {
      num: 15,
      questionEn: "A track is deleted after 15 frames without a detection. At 30 frames per second, how long may the target be hidden?",
      options: {
        A: "0.05 s",
        B: "0.5 s",
        C: "2 s",
        D: "15 s"
      },
      answer: "B",
      hintAr: "مسألة تحويل فريمات لثواني: اقسم عدد الفريمات المسموح باختفاء الهدف فيها (`15`) على معدل الفريمات في الثانية (`30`).",
      whyEn: "15 ÷ 30 = 0.5 s. After that the prediction is too uncertain to keep.",
      explanationAr: {
        summary: "المدة القصوى للاختفاء قبل حذف المسار = 15 إطار ÷ 30 إطار/ثانية = 0.5 ثانية (نصف ثانية).",
        details: [
          "بعد نص ثانية كاملة بدون أي قياس من الكاشف، عدم اليقين (Uncertainty) بيكون كبر أوي والتنبؤ بقى غير موثوق، فالأفضل حذف المسار."
        ],
        whyOthersWrong: "0.05 و 15 خطأ في العلامة العشرية، و 2 هي قسمة 30 ÷ 15 بالعكس."
      }
    },
    {
      num: 16,
      questionEn: "The tracked dot is smooth but always behind the hand after a quick change of direction. What is the likely cause?",
      options: {
        A: "The calibration targets are too few",
        B: "The gate is too wide",
        C: "The correction factor is too large",
        D: "The correction factor is too small"
      },
      answer: "D",
      hintAr: "النقطة ناعمة جداً لكنها متأخرة (`lag`) ورا الإيد لما الإيد تغير اتجاهها بسرعة. فكّر هل معامل التصحيح `k` كبير أوي ولا صغير أوي (بيثق في التنبؤ القديم زيادة ومبيصححش بسرعة من القياس الجديد)؟",
      whyEn: "A small k ignores real changes of speed. Raise k and measure the delay on a fast movement.",
      explanationAr: {
        summary: "لما النقطة المتتبَّعة تكون ناعمة جداً بس متأخرة دايماً ورا اليد بعد أي تغيير سريع في الاتجاه، السبب هو إن معامل التصحيح k صغير جداً! لأنه بيثق في التنبؤ القديم بزيادة ومش بيتجاوب بسرعة مع قياس الكاشف الجديد.",
        details: [
          "الحل: ارفع قيمة k شوية وقِس التأخير على حركة سريعة لحد ما تلاقي التوازن بين النعومة وسرعة الاستجابة."
        ],
        whyOthersWrong: "لو k كبير أوي (C) النقطة كانت هتجري ورا اليد فوراً بس هتتهز كتير، و A و B ملهمش علاقة بالتأخير بعد المنعطفات."
      }
    },
    {
      num: 17,
      questionEn: "The track suddenly jumps from the presenter's hand to a student's hand. What fix does the lecture give?",
      options: {
        A: "Accept a detection only within a set distance of the prediction (a gate)",
        B: "Use a higher frame rate",
        C: "Delete the track after every frame",
        D: "Lower the correction factor to 0"
      },
      answer: "A",
      hintAr: "المسار نط مسافة كبيرة فجأة لجسم تاني بعيد! عشان تمنع المسار يربط نفسه بكشف بعيد مش منطقي، إيه القيد المكاني اللي بنحطه حوالين المكان المتوقّع؟",
      whyEn: "The nearest detection was accepted however far away it was. A gate rejects it.",
      explanationAr: {
        summary: "قفز المسار فجأة من يد المحاضر ليد طالب بعيد سببه إننا كنا بنقبل أقرب كشف مهما كان بعيد! الحل هو وضع بوابة مسافات (Validation Gate): متقبلش أي كشف إلا لو كان جوه مسافة محددة من الموقع المتنبأ به.",
        details: [
          "لما يد المحاضر تختفي وتظهر يد طالب على بُعد 150 بكسل والـ Gate هو 40 بكسل، الـ Gate بيرفض يد الطالب والمتتبع بيكمل بالتنبؤ في مكانه الصح."
        ],
        whyOthersWrong: "حذف المسار كل إطار (C) بيلغي التتبع، وخفض k لصفر (D) بيخلي المتتبع أعمى تماماً عن الكاشف، ورفع الـ fps (B) مش هيمنع القفز لما يد المحاضر تختفي."
      }
    },
    {
      num: 18,
      questionEn: "A cursor moved by the hand must rest on a button for one second. Which k suits it best?",
      options: {
        A: "0.1",
        B: "Any k; it makes no difference",
        C: "1.0",
        D: "0.9"
      },
      answer: "A",
      hintAr: "المطلوب هنا إن المؤشر يثبت بهدوء فوق زرار لمدة ثانية من غير ما يرتعش، مش إنه يلاحق حركات سريعة جداً. فكّر هل محتاج `k` صغيرة (تنعيم أعلى وثبات أكبر) ولا `k` قريبة من `1`؟",
      whyEn: "A small k keeps the cursor still when the hand is still. A quick swipe detector would need a large k.",
      explanationAr: {
        summary: "المؤشر اللي لازم يثبت فوق زرار لمدة ثانية كاملة أهم صفة محتاجها هي الثبات وقلة الرعشة (Low shake) لما اليد تكون ثابتة، وده بيتحقق بقيمة صغيرة لـ k زي 0.1.",
        details: [
          "مقارنة سريعة للامتحان: مؤشر يقف على زرار (Dwell cursor) ← k صغير (زي 0.1). كاشف تلويحة سريعة (Quick swipe) ← k كبير (زي 0.9)."
        ],
        whyOthersWrong: "0.9 و 1.0 هيخلّوا المؤشر يترعش باستمرار مع ضوضاء الكاشف ومش هيعرف يثبت جوه الزرار ثانية كاملة."
      }
    },
    {
      num: 19,
      questionEn: "The last two estimates of a tracker were 120 px and then 126 px. With no measurement in the next frame, what is the estimate?",
      options: {
        A: "120 px",
        B: "123 px",
        C: "126 px",
        D: "132 px"
      },
      answer: "D",
      hintAr: "مفيش قياس جديد في الفريم الجاي، فالمتتبع بيتنبأ بناءً على السرعة الثابتة! احسب السرعة من آخر تقديرين (`126 − 120`) وزوّدها على آخر تقدير (`126`).",
      whyEn: "Speed = 126 − 120 = 6 px per frame. Prediction 126 + 6 = 132, kept as the estimate.",
      explanationAr: {
        summary: "نحسب السرعة كفرق آخر تقديرين: السرعة = 126 − 120 = +6 بكسل/إطار. بما إنه مفيش قياس في الإطار الجاي، نستخدم التنبؤ كتقدير: 126 + 6 = 132 px.",
        details: [
          "v = x_t − x_{t-1} = 126 − 120 = +6 px/frame.",
          "x_{t+1} = 126 + 6 = 132 px."
        ],
        whyOthersWrong: "126 px (C) بتحصل بس لو مفيش تنبؤ بالسرعة (التجميد في المكان)، و 123 (B) هو المتوسط، و 120 (A) الموقع القديم."
      }
    },
    {
      num: 20,
      questionEn: "In the \"predict, then correct\" picture, what happens to the uncertainty?",
      options: {
        A: "It stays the same throughout",
        B: "It grows without limit even when measurements arrive",
        C: "It grows at each prediction and shrinks when a measurement arrives",
        D: "It shrinks at each prediction and grows when a measurement arrives"
      },
      answer: "C",
      hintAr: "في دورة «التنبؤ ثم التصحيح»: لما «تتنبأ» لقدام من غير قياس جديد، عدم اليقين بيزيد ولا بيقل؟ ولما يجيلك «قياس» جديد وتصحّح، عدم اليقين بيحصله إيه؟",
      whyEn: "Time passing adds uncertainty; a measurement removes some. Without measurements it keeps growing.",
      explanationAr: {
        summary: "في نموذج التتبع الاحتمالي (زي فلتر كالمان — Predict then Correct): مع كل خطوة تنبؤ ومرور زمن، عدم اليقين (Uncertainty) بيكبر لأننا بنخمّن ومش شايفين، وأول ما يوصل قياس جديد من الحساس، عدم اليقين بيصغر تاني!",
        details: [
          "Predict (مرور وقت) ← عدم اليقين يكبر (الدائرة تتسع).",
          "Correct (وصول قياس) ← عدم اليقين يصغر (الدائرة تضيق).",
          "ولو فضلت الإطارات من غير قياسات، عدم اليقين بيفضل يكبر لحد ما نحذف المسار."
        ],
        whyOthersWrong: "D عكس الحقيقة تماماً، و A و B غير صحيحين لأن القياس الجديد بيجيب معلومة تقلل عدم اليقين."
      }
    }
  ],
  problems: [
    {
      id: "5.1",
      titleEn: "Calibrating a webcam gaze estimator",
      titleAr: "معايرة مقدّر النظرة وحساب الخطأ بالبكسل والملليمتر والدرجات",
      introEn: "A one-dimensional calibration uses two targets on the screen. At x = 200 px the eye feature is v = 1.5; at x = 1000 px it is v = 5.5. The screen has 0.27 mm per pixel and is viewed from 60 cm, where 1° ≈ 10.5 mm.",
      parts: [
        {
          label: "a",
          questionEn: "Fit the line x̂ = a + b v through the two targets.",
          directSolutionEn: "b = (1000 − 200) ÷ (5.5 − 1.5) = 800 ÷ 4 = 200 px per unit. a = 200 − 200 × 1.5 = −100 px. So x̂ = −100 + 200 v.",
          explanationAr: "عندنا نقطتين على خط مستقيم (v, x): النقطة الأولى (1.5, 200) والتانية (5.5, 1000).\n1) نحسب الميل (Slope) b:\nb = (x₂ − x₁) ÷ (v₂ − v₁) = (1000 − 200) ÷ (5.5 − 1.5) = 800 ÷ 4 = 200 بكسل لكل وحدة.\n2) نحسب الجزء المقطوع (Intercept) a بالتعويض بالنقطة الأولى:\n200 = a + 200 × 1.5 ← 200 = a + 300 ← a = −100 px.\nإذن معادلة خط المعايرة هي: x̂ = −100 + 200 v.\n(تأكد بالتعويض بالنقطة التانية: −100 + 200 × 5.5 = −100 + 1100 = 1000 px ✓)."
        },
        {
          label: "b",
          questionEn: "A third target at x = 600 px, which was not used in the fit, gives v = 3.8. Compute the error in pixels, millimetres and degrees.",
          directSolutionEn: "x̂ = −100 + 200 × 3.8 = 660 px. Error 60 px = 60 × 0.27 = 16.2 mm = 16.2 ÷ 10.5 ≈ 1.5°.",
          explanationAr: "نعوّض بـ v = 3.8 في معادلة الخط اللي طلعناها:\nx̂ = −100 + 200 × 3.8 = −100 + 760 = 660 px.\nدلوقتي نحسب الخطأ مقارنة بالمكان الحقيقي (600 px) بالثلاث وحدات:\n• بالبكسل: |660 − 600| = 60 px.\n• بالملليمتر: 60 × 0.27 = 16.2 mm.\n• بالدرجات (حيث 1° ≈ 10.5 mm): 16.2 ÷ 10.5 ≈ 1.54° ≈ 1.5°."
        },
        {
          label: "c",
          questionEn: "What is the error of the fit on the two calibration targets? What does that number tell you?",
          directSolutionEn: "Zero: a line through two points always passes through them. It says nothing about accuracy; only held-out targets do.",
          explanationAr: "الخطأ على نقطتي المعايرة نفسهم بيساوي صفر (Zero)! لأن أي خط مستقيم مرسوم بين نقطتين لازم يمر بيهم بالظبط.\nالرقم ده (صفر) ما بيقولش أي حاجة عن الدقة الحقيقية للنظام؛ الوحيد اللي بيقيس الدقة بصدق هو الخطأ على نقاط الاختبار المحجوزة (Held-out targets زي النقطة التالتة)."
        },
        {
          label: "d",
          questionEn: "In the lecture an error of 3° (about 3 cm) needed targets about 9 cm wide: three times the error. How wide must a button be for the error found in (b)?",
          directSolutionEn: "About 3 × 16 mm ≈ 49 mm, so about 5 cm. At the corners, outside the calibrated area, the error is larger and the buttons must be larger too.",
          explanationAr: "بنطبّق قاعدة الـ 3 أضعاف الخطأ:\nالخطأ في (b) كان 16.2 مم (≈ 1.6 سم).\nإذن عرض الزرار المناسب = 3 × 16.2 = 48.6 مم ≈ 49 مم، أي حوالي 5 سم!\nونضيف ملاحظة مهمة: عند أركان الشاشة (خارج منطقة نقاط المعايرة) الخطأ بيكون أكبر، فلازم الأزرار هناك تكون أكبر كمان."
        }
      ],
      quickSummaryEn: "x̂ = −100 + 200 v; held-out error 60 px = 16 mm ≈ 1.5°; buttons about 5 cm wide.",
      overallTakeawayAr: "مسألة مباشرة وسهلة جداً لجمع الدرجات: احسب الميل والمقطوع، عوض في نقطة الاختبار، حول px → mm → degrees، واضرب الخطأ في 3 لحجم الزرار."
    },
    {
      id: "5.2",
      titleEn: "Tracking a hand through an occlusion",
      titleAr: "تتبع يد عبر فجوة حجب وحساب التنبؤ والتصحيح والبوابة",
      introEn: "A tracker follows the presenter's hand along x. Its last estimate is 300 px, its speed −8 px per frame, and k = 0.5. After each frame the speed is updated as the difference of the last two estimates. The detector reports:",
      dataBlock: {
        type: "code",
        content: "frame 1: 290    frame 2: nothing    frame 3: nothing    frame 4: 268"
      },
      parts: [
        {
          label: "a",
          questionEn: "Compute the prediction and the estimate in each of the four frames.",
          directSolutionEn: "Frame 1: prediction 300 − 8 = 292; estimate 292 + 0.5 × (290 − 292) = 291; new speed 291 − 300 = −9. Frame 2: prediction 291 − 9 = 282, kept (no measurement); speed −9. Frame 3: prediction 273, kept; speed −9. Frame 4: prediction 264; estimate 264 + 0.5 × (268 − 264) = 266.",
          explanationAr: "نحلها إطار بإطار بهدوء (خلي بالك إن السرعة بتتحدث بعد كل إطار كفرق آخر تقديرين):\n• البداية: التقدير = 300، السرعة = −8.\n\n• Frame 1 (القياس = 290):\n  - التنبؤ = 300 + (−8) = 292.\n  - التقدير = 292 + 0.5 × (290 − 292) = 292 − 1 = 291.\n  - السرعة الجديدة = 291 − 300 = −9.\n\n• Frame 2 (مفيش قياس):\n  - التنبؤ = 291 + (−9) = 282.\n  - مفيش قياس ← التقدير = التنبؤ = 282.\n  - السرعة = 282 − 291 = −9 (ثابتة).\n\n• Frame 3 (مفيش قياس):\n  - التنبؤ = 282 + (−9) = 273.\n  - مفيش قياس ← التقدير = 273.\n  - السرعة = 273 − 282 = −9.\n\n• Frame 4 (القياس = 268):\n  - التنبؤ = 273 + (−9) = 264.\n  - التقدير = 264 + 0.5 × (268 − 264) = 264 + 2 = 266."
        },
        {
          label: "b",
          questionEn: "In frame 4 the detector instead reports 150 px: the hand of a student. The tracker accepts detections within 40 px of its prediction. What happens?",
          directSolutionEn: "|150 − 264| = 114 px, far outside the 40 px gate. The detection is rejected, the tracker coasts on its prediction (264), and the missed-frame counter increases.",
          explanationAr: "التنبؤ في الإطار 4 هو 264 px، والقياس اللي جالنا هو 150 px.\nنحسب المسافة عن التنبؤ: |150 − 264| = 114 px.\nبما إن 114 px أكبر بكتير من البوابة (40 px)، فالبوابة بترفض الكشف ده فوراً! المتتبع مش بينط ليد الطالب، بيكمّل على تنبؤه (264 px) وبيزوّد عداد الإطارات المفقودة بواحد (تبقى 3 إطارات مفقودة ورا بعض)."
        },
        {
          label: "c",
          questionEn: "The rule deletes a track after 15 frames without an accepted detection. At 30 frames per second, how long may the hand be hidden?",
          directSolutionEn: "15 ÷ 30 = 0.5 s.",
          explanationAr: "عدد الإطارات المسموح بيها بدون كشف مقبول (15) ÷ معدل الإطارات (30 fps) = 0.5 ثانية (نصف ثانية)."
        },
        {
          label: "d",
          questionEn: "Which k would you choose for a cursor that must rest on a button, and which for detecting a quick swipe? Why?",
          directSolutionEn: "Cursor: a small k such as 0.1, so the dot stands still when the hand is still. Swipe: a large k such as 0.9, so the speed is followed at once; shaking matters less there.",
          explanationAr: "• لمؤشر يثبت على زرار (Cursor): نختار k صغير زي 0.1 عشان يفلتر ضوضاء الكاشف ويخلي المؤشر ثابت ومستقر لما اليد تقف.\n• لاكتشاف تلويحة سريعة (Quick swipe): نختار k كبير زي 0.9 عشان يلاحق التغير المفاجئ في السرعة والمكان فوراً بدون تأخير، والاهتزاز البسيط مش مهم أوي في حركة سريعة."
        }
      ],
      quickSummaryEn: "Estimates 291, 282, 273, 266; the student's hand is rejected by the gate; up to 0.5 s hidden; small k for the cursor, large k for the swipe.",
      overallTakeawayAr: "افتكر إنك بعد كل إطار في التتبع بتحدّث السرعة (التقدير الجديد − التقدير القديم)، ولما مفيش قياس بتكمّل بنفس السرعة (Coasting)، والـ Gate بيقارن القياس بالتنبؤ مش بالتقدير القديم."
    },
    {
      id: "5.3",
      titleEn: "Reading the tracking table of Activity 5",
      titleAr: "تحليل جدول أخطاء التتبع من النشاط الخامس",
      introEn: "Activity 5 prints the errors (in pixels) of a tracker against the true position of a target that turns and passes behind a pillar. The detector alone has an error of 5.3 px when the target is visible.",
      dataBlock: {
        type: "table",
        headers: ["k", "predict when hidden", "visible", "hidden", "after a turn", "shake per frame"],
        rows: [
          ["0.1", "on", "8.5", "20.7", "14.8", "1.2"],
          ["0.4", "on", "3.1", "19.4", "3.6", "2.3"],
          ["0.4", "off", "3.2", "30.7", "3.6", "2.3"],
          ["0.9", "on", "4.6", "16.6", "4.6", "6.2"]
        ]
      },
      parts: [
        {
          label: "a",
          questionEn: "Which k gives the smallest error while the target is visible? Is it better than the detector alone?",
          directSolutionEn: "k = 0.4: 3.1 px, better than the detector alone (5.3 px), because it averages away part of the detector noise while still following the movement.",
          explanationAr: "لو بصينا على عمود `visible`، أصغر خطأ هو 3.1 px عند `k = 0.4` (مع التنبؤ شغال).\nونعم، هو أفضل بكتير من الكاشف لوحده (5.3 px)! السبب إن المتتبع بيدمج التنبؤ الناعم مع قياس الكاشف فبيعمل نوع من المتوسط يشيل جزء من ضوضاء الكاشف من غير ما يتأخر أوي عن الحركة."
        },
        {
          label: "b",
          questionEn: "Explain why k = 0.1 has the largest error after a turn but the smallest shake.",
          directSolutionEn: "With k = 0.1 the tracker trusts its prediction and corrects only a little, so after a change of direction it keeps moving the old way for a while (14.8 px behind). The same reluctance to follow the detector filters its noise, so the dot hardly shakes (1.2 px).",
          explanationAr: "عند k = 0.1، المتتبع بيثق بنسبة 90% في التنبؤ القديم و10% بس في قياس الكاشف:\n• بعد تغيير الاتجاه (after a turn): بيفضل مكمل في اتجاهه القديم لفترة قبل ما يقتنع إن الهدف لفّ، فبيتخلف وراه بـ 14.8 px!\n• في المقابل، نفس العند ده بيخليه يتجاهل ضوضاء الكاشف العشوائية، فبيطلع أنعم مؤشر بأقل رعشة في الجدول (1.2 px بس)."
        },
        {
          label: "c",
          questionEn: "Compare the two rows with k = 0.4. What does predicting while hidden achieve?",
          directSolutionEn: "With prediction the hidden error is 19.4 px instead of 30.7 px: the estimate keeps moving behind the pillar instead of freezing where the target disappeared. The visible errors are the same.",
          explanationAr: "لما نقارن الصف التاني (predict on) بالصف التالت (predict off) عند نفس k = 0.4:\n• أخطاء الرؤية (visible) والمنعطف (after a turn) والرعشة (shake) كلها متطابقة تقريباً.\n• لكن الفرق الضخم في عمود `hidden` (وقت الاختفاء ورا العمود): مع التنبؤ الخطأ 19.4 px بدل 30.7 px! لأن المتتبع بيكمل حركة مع الهدف ورا العمود بدل ما يتجمد في المكان اللي اختفى فيه."
        },
        {
          label: "d",
          questionEn: "A group wants a steady cursor and also wants the target kept through the pillar. Which row would you start from, and what would you change?",
          directSolutionEn: "Start from k = 0.4 with prediction on (a good balance) and lower k a little, towards 0.2, for a steadier cursor, accepting some delay after turns; keep prediction on, and end the track after a limited number of missed frames.",
          explanationAr: "أفضل نقطة بداية هي الصف التاني (`k = 0.4`, `predict = on`) لأنه أفضل توازن في الجدول.\nالتعديل المطلوب: عشان المؤشر يكون أثبت (Steadier cursor)، ننزّل k شوية ناحية مثلاً 0.2 (ونقبل شوية تأخير زيادة بعد المنعطفات)، ونسيب التنبؤ أثناء الاختفاء شغال (`on`) عشان يعبر ورا العمود، مع تحديد حد أقصى للإطارات المفقودة عشان نحذف المسار لو الهدف مرجعش."
        }
      ],
      quickSummaryEn: "k = 0.4 is best when visible (3.1 px < 5.3 px); a small k is steady but late; predicting while hidden cuts the hidden error from 30.7 to 19.4 px.",
      overallTakeawayAr: "في قراءة جداول التجارب: دايماً اربط الأرقام بالـ Trade-off النظري — k صغير = ثبات أكتر وتأخير أكتر؛ k كبير = سرعة أكتر ورعشة أكتر؛ k متوسط (0.4) بيغلب حتى الكاشف نفسه!"
    }
  ]
});
