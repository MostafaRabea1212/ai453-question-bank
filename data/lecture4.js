window.AI453_LECTURES.push({
  id: 4,
  number: 4,
  titleEn: "Faces, Landmarks, Pose and Simple Rules",
  titleAr: "الوجوه، النقاط المرجعية، وضعية الجسم، والقواعد البسيطة",
  subtitleAr: "NMS و IoU، نسبة فتح العين EAR، إخفاء النقاط، التطبيع، والبوابات",
  mcqs: [
    {
      num: 1,
      questionEn: "In the gesture presenter, what does a landmark model add to the output of a detector?",
      options: {
        A: "A decision such as \"hand raised\"",
        B: "A cleaner image with less noise",
        C: "Named points inside the box, such as the wrist or the eye corners",
        D: "A name for the person in the box"
      },
      answer: "C",
      hintAr: "الكاشف (`detector`) بيديك بس مستطيل (`bounding box`) حوالين الإيد أو الوش. نموذج المعالم (`landmark model`) بيدخل جوه المستطيل ده ويطلع إيه زيادة؟",
      whyEn: "A detector gives a box; a landmark model gives named points; a rule written by you turns the points into a decision.",
      explanationAr: {
        summary: "الكاشف (Detector) بيدّيلك مربع (Bounding box) حوالين الوجه أو اليد، ونموذج النقاط المرجعية (Landmark model) بيضيف جوه المربع ده نقاط مُسمّاة محددة (Named points) زي المعصم أو زوايا العين أو الكتف.",
        details: [
          "الـ Pipeline الكامل: Detector (مربع) ← Landmark model (نقاط مُسمّاة x, y) ← Rule / Classifier (قرار زي 'اليد مرفوعة')."
        ],
        whyOthersWrong: "القرار (A) بتعمله القاعدة أو المصنّف اللي إنت بتكتبه فوق النقاط، والاسم (D) ده Identification مش Landmarks، وتنظيف الصورة (B) شغل الفلاتر."
      }
    },
    {
      num: 2,
      questionEn: "A face detector returns 46 overlapping windows around one face. What does non-maximum suppression do?",
      options: {
        A: "It removes every box with a low score, however far apart",
        B: "It adds a box for every face that was missed",
        C: "It averages all boxes into one large box",
        D: "It keeps one box per object"
      },
      answer: "D",
      hintAr: "الكاشف طلع 46 مربع متداخلين حوالين وش واحد. خوارزمية `Non-Maximum Suppression` بتعمل إيه في المربعات المتداخلة دي عشان في الآخر يتبقى ناتج نضيف للوش؟",
      whyEn: "NMS sorts by score, keeps the best box, removes boxes that overlap it too much, and repeats.",
      explanationAr: {
        summary: "خوارزمية Non-Maximum Suppression (NMS) وظيفتها تنظيف المربعات المتداخلة حوالين نفس الجسم بحيث تحتفظ بمربع واحد بس (الأعلى ثقة) لكل وجه أو جسم.",
        details: [
          "طريقة عمل NMS في 4 خطوات: رتّب المربعات حسب الـ Score من الأعلى للأقل ← احتفظ بأعلى مربع ← امسح كل المربعات اللي بتتداخل معاه بنسبة IoU أعلى من العتبة ← كرّر للباقي."
        ],
        whyOthersWrong: "هي مش بتمسح المربعات البعيدة (A) لأنها ممكن تكون وجوه تانية، ولا بتعمل متوسط لمربع كبير (C)، ولا بتقدر تخترع وجوه فاتت الكاشف (B)."
      }
    },
    {
      num: 3,
      questionEn: "Box A runs from (0, 0) to (10, 10) and box B from (5, 0) to (15, 10). What is their IoU?",
      options: {
        A: "0.25",
        B: "0.33",
        C: "0.50",
        D: "0.67"
      },
      answer: "B",
      hintAr: "مسألة `IoU = Intersection ÷ Union`. احسب مساحة مربع `A` ومساحة مربع `B`، وبعدين احسب مساحة منطقة التقاطع (من `x = 5` لـ `10` و `y = 0` لـ `10`)، ومساحة الاتحاد هي `Area(A) + Area(B) − Intersection`، واقسم التقاطع على الاتحاد.",
      whyEn: "Overlap 5 × 10 = 50. Union 100 + 100 − 50 = 150. IoU = 50 ÷ 150 = 0.33.",
      explanationAr: {
        summary: "مساحة كل مربع 10 × 10 = 100. منطقة التقاطع بينهما في x من 5 إلى 10 (عرض 5) وفي y من 0 إلى 10 (ارتفاع 10) ← مساحة التقاطع = 5 × 10 = 50. مساحة الاتحاد = 100 + 100 − 50 = 150. إذن IoU = 50 ÷ 150 = 1/3 ≈ 0.33.",
        details: [
          "القانون: IoU = Intersection ÷ Union.",
          "قانون الاتحاد: Union = Area(A) + Area(B) − Intersection.",
          "التعويض: 50 ÷ (100 + 100 − 50) = 50 ÷ 150 = 0.333 ≈ 0.33."
        ],
        whyOthersWrong: "0.50 (C) بتطلع لو قسمت التقاطع على مساحة مربع واحد (50÷100) ونسيت الاتحاد، و 0.25 (A) لو جمعت المساحتين من غير ما تطرح التقاطع (50÷200)."
      }
    },
    {
      num: 4,
      questionEn: "The IoU threshold of non-maximum suppression is set too high. What goes wrong?",
      options: {
        A: "One face is reported twice",
        B: "Two faces standing close together are merged into one",
        C: "No face is ever found",
        D: "The boxes become larger"
      },
      answer: "A",
      hintAr: "في `NMS` بنحذف المربع المتداخل بس لما يكون الـ `IoU` بتاعه «أكبر» من العتبة. لو رفعت العتبة جداً (مثلاً `0.95`)، يبقى مربعات كتير متداخلة حوالين نفس الجسم مش هتتخطى العتبة ومش هتتحذف — فإيه اللي هيفضل في الناتج؟",
      whyEn: "A high threshold removes only boxes that overlap almost completely, so a second box on the same face survives.",
      explanationAr: {
        summary: "لما عتبة الـ IoU في NMS تكون عالية جداً (مثلاً 0.9)، الخوارزمية مش بتمسح المربع التاني غير لو كان منطبق تقريباً بالكامل على الأول! وبالتالي مربعين على نفس الوجه تداخلهم 0.6 هيفضلوا الاتنين والوجه الواحد يتعدّ مرتين!",
        details: [
          "عتبة IoU عالية أوي ← مسح أقل ← تكرار المربعات على نفس الوجه (Duplicate detections).",
          "عتبة IoU منخفضة أوي ← مسح زيادة ← دمج وجهين قريبين من بعض في مربع واحد (الاختيار B)."
        ],
        whyOthersWrong: "B بيحصل لما العتبة تكون منخفضة جداً مش عالية، و NMS مش بتغير حجم المربعات (D) ولا بتمسح أعلى مربع (C)."
      }
    },
    {
      num: 5,
      questionEn: "What does identification need that detection does not?",
      options: {
        A: "Nothing; both use the same output",
        B: "A stored example of every person, taken with their consent",
        C: "A landmark model",
        D: "A higher frame rate"
      },
      answer: "B",
      hintAr: "الكشف (`Detection`) بيقولك بس «فيه وش هنا». لكن التعرّف على الهوية (`Identification`) عايز يقولك «ده فلان بالاسم». فكّر إيه الزيادة المطلوبة عشان تربط الوش بشخص معين.",
      whyEn: "Identification says whose face it is, which needs enrolled people. It handles personal data and is rarely needed for an interface.",
      explanationAr: {
        summary: "التعرف على الهوية (Identification — مين الشخص ده بالاسم؟) محتاج قاعدة بيانات فيها صور/أمثلة مخزنة لكل شخص مسجل بموافقته (Consent)، وده عكس مجرد الكشف (Detection — هل هنا وجه؟) اللي مش محتاج يعرف مين الشخص.",
        details: [
          "Detection: هل يوجد وجه هنا؟ (مش محتاج بيانات شخصية).",
          "Identification: وجه مَن هذا؟ (محتاج تسجيل مسبق وبيتعامل مع بيانات شخصية حساسة ونادراً ما تحتاجه الواجهات العادية)."
        ],
        whyOthersWrong: "A غلط لأنهم مهمتين مختلفتين تماماً، و C و D ليسوا الشرط الفارق الأساسي بين الكشف وتحديد الهوية."
      }
    },
    {
      num: 6,
      questionEn: "Why is the eye aspect ratio divided by the width of the eye?",
      options: {
        A: "To turn pixels into millimetres",
        B: "To make the ratio larger than 1",
        C: "To remove the effect of the light",
        D: "To remove the size of the face and the distance to the camera"
      },
      answer: "D",
      hintAr: "نسبة فتحة العين (`EAR`) بتقسم المسافة الرأسية بين الجفنين على عرض العين. فكّر لو الشخص قرب من الكاميرا أو بعد عنها: البسط والمقام بيكبروا ويصغروا بنفس النسبة — فالقسمة دي بتلغي تأثير إيه؟",
      whyEn: "All lengths shrink together when the person moves away, so their ratio stays the same.",
      explanationAr: {
        summary: "بنقسم فتحة الجفن الرأسية على عرض العين الأفقي في حساب الـ Eye Aspect Ratio (EAR) عشان نلغي تأثير حجم الوجه والمسافة عن الكاميرا (Scale invariance).",
        details: [
          "لما الشخص يبعد عن الكاميرا للنص، فتحة الجفن بتصغر للنص وعرض العين بيصغر للنص برضه، فلما نقسمهم على بعض النسبة بتفضل ثابتة!",
          "نفس مبدأ القسمة على طول مرجعي اللي اتعلمناه في المحاضرة 2 و 3."
        ],
        whyOthersWrong: "القسمة بتطلع رقم بدون وحدة مش ملليمترات (A)، وقيمة EAR عادة حوالي 0.2–0.3 يعني أصغر من 1 (B غلط)، وملهاش علاقة بالإضاءة (C)."
      }
    },
    {
      num: 7,
      questionEn: "For one eye the two lid gaps are 9 and 7 pixels and the eye is 32 pixels wide. What is the eye aspect ratio (mean gap ÷ width)?",
      options: {
        A: "0.13",
        B: "0.25",
        C: "0.28",
        D: "0.50"
      },
      answer: "B",
      hintAr: "السؤال مديك القانون جاهز: هات متوسط المسافتين الرأسيتين بين الجفنين `(9 + 7) ÷ 2`، وبعدين اقسم المتوسط ده على عرض العين (`32`).",
      whyEn: "(9 + 7) ÷ (2 × 32) = 16 ÷ 64 = 0.25.",
      explanationAr: {
        summary: "متوسط فتحتي الجفن = (9 + 7) ÷ 2 = 16 ÷ 2 = 8 بكسل. نقسم المتوسط على عرض العين (32): 8 ÷ 32 = 1/4 = 0.25.",
        details: [
          "القانون: EAR = (gap1 + gap2) ÷ (2 × width).",
          "التعويض: (9 + 7) ÷ (2 × 32) = 16 ÷ 64 = 0.25."
        ],
        whyOthersWrong: "0.50 (D) بتطلع لو نسيت تقسم على 2 (يعني جمعت 9+7=16 وقسمتها على 32 مباشرة — غلطة امتحان شائعة جداً!)."
      }
    },
    {
      num: 8,
      questionEn: "A blink rule closes the eye below 0.20 and opens it again only above 0.25. The eye is currently \"closed\" and the ratio rises to 0.22. What is its state?",
      options: {
        A: "Unknown until the next blink",
        B: "Half open",
        C: "Open",
        D: "Still closed"
      },
      answer: "D",
      hintAr: "دي فكرة العتبتين (`hysteresis`). العين حالياً في حالة «مقفولة»، وعشان تتقلب «مفتوحة» لازم النسبة تعدّي `0.25`. اسأل نفسك: هل `0.22` عدّت `0.25`؟",
      whyEn: "Between the two thresholds the state does not change. This stops a ratio near one threshold from switching many times.",
      explanationAr: {
        summary: "العين حالتها الحالية 'مغلقة' (Closed)، وقاعدة الفتح بتشترط النسبة تطلع فوق 0.25. بما إن 0.22 لسه بين العتبتين (أكبر من 0.20 بس أقل من 0.25)، فالحالة مش بتتغير وبتفضل 'لسه مغلقة' (Still closed).",
        details: [
          "دي فكرة الـ Hysteresis (العتبتين): المنطقة الرمادية بين 0.20 و 0.25 بتحافظ على الحالة السابقة.",
          "الفايدة: لو النسبة بتتهز شوية بسبب الضوضاء (مثلاً 0.19 ← 0.21 ← 0.19) ما تتحسبش كأنها 3 رمشات غلط!"
        ],
        whyOthersWrong: "في القاعدة دي مفيش حالة اسمها Half open (B) ولا Unknown (A)، ومينفعش تبقى Open (C) غير لما تعدي 0.25."
      }
    },
    {
      num: 9,
      questionEn: "Why does the blink rule require the closed state to last at least 2 frames?",
      options: {
        A: "To ignore a single low frame caused by noise",
        B: "To make the rule faster",
        C: "Because a blink always lasts exactly 2 frames",
        D: "Because the model returns points only every second frame"
      },
      answer: "A",
      hintAr: "لو اكتفينا بفريم واحد بس تحت العتبة عشان نعدّه رمشة، إيه اللي ممكن يحصل لو حصل خطأ لحظي أو هزة في نقطة عين واحدة؟ اشتراط فريمين ورا بعض بيحمينا من إيه؟",
      whyEn: "A real blink lasts about 4–5 frames at 30 fps; one bad frame is rejected by the duration rule.",
      explanationAr: {
        summary: "شرط استمرار الإغلاق لإطارين على الأقل (Duration rule) هدفه تجاهل أي إطار واحد شاذ هبطت فيه النسبة بالغلط بسبب ضوضاء في نقاط العين!",
        details: [
          "الرمشة البشرية الحقيقية بتاخد حوالي 4–5 إطارات عند 30 fps، فعمرها ما تكون إطار واحد بس.",
          "أي غلطة لحظية في إطار واحد بتترفض فوراً بالشرط ده."
        ],
        whyOthersWrong: "الشرط ده بيضيف تأخير مش بيسرّع (B غلط)، والرمشة بتدوم 4–5 إطارات مش 2 بالظبط (C غلط)، والموديل شغال في كل إطار عادي (D غلط)."
      }
    },
    {
      num: 10,
      questionEn: "A wrist is outside the picture. What does the pose model return for it?",
      options: {
        A: "The position (0, 0) with visibility 1",
        B: "Nothing; the point is missing from the list",
        C: "A guessed position with a lower visibility score",
        D: "An error message"
      },
      answer: "C",
      hintAr: "لما يكون المعصم بره كادر الكاميرا، نموذج الـ `Pose` ما بيحذفش العنصر من المصفوفة، لكنه بيطلع إحداثيات مخمّنة ومعاها رقم تاني بيحذرك إن النقطة مش شايفاها الكاميرا كويس — إيه هو الرقم ده وقيمته بتبقى إيه؟",
      whyEn: "The model always returns all 33 points. Check the visibility before you use a point.",
      explanationAr: {
        summary: "نموذج وضعية الجسم (Pose model مثل MediaPipe) دايماً بيرجّع كل الـ 33 نقطة حتى لو المعصم بره الكادر! لكنه بيرجّع للنقطة المختفية مكان مُخمّن (Guessed position) ومعاه درجة رؤية (Visibility score) منخفضة.",
        details: [
          "عشان كده قاعدة برمجية أساسية: لازم دايماً تفحص `visibility > threshold` قبل ما تعتمد على إحداثيات أي نقطة من نموذج الـ Pose!"
        ],
        whyOthersWrong: "الموديل مش بيحذف النقطة من القائمة (B) ولا بيوقف برسالة خطأ (D)، ولا بيرجّع visibility = 1 لنقطة مش شايفها (A)."
      }
    },
    {
      num: 11,
      questionEn: "In image coordinates, which test means \"the wrist is higher than the shoulder\"?",
      options: {
        A: "wrist.y > shoulder.y",
        B: "wrist.visibility > shoulder.visibility",
        C: "wrist.x < shoulder.x",
        D: "wrist.y < shoulder.y"
      },
      answer: "D",
      hintAr: "انتبه لإحداثيات الصور! في الصور نقطة الأصل `(0, 0)` بتكون في الزاوية اللي «فوق» شمال، ومحور `y` بيزيد كل ما تنزل «لتحت». يعني النقطة اللي «أعلى» في الصورة بيكون الـ `y` بتاعها أكبر ولا أصغر؟",
      whyEn: "y grows downward in an image, so a higher point has a smaller y.",
      explanationAr: {
        summary: "في إحداثيات الصور الرقمية (Image coordinates)، نقطة الأصل (0, 0) موجودة في أعلى اليسار، ومحور y بيزيد كل ما ننزل لتحت! لذلك النقطة الأعلى في الصورة بيكون لها قيمة y أصغر، يعني `wrist.y < shoulder.y`.",
        details: [
          "أعلى الصورة: y = 0 (أو قريب من 0).",
          "أسفل الصورة: y = 1 (في الإحداثيات المطبّعة) أو ارتفاع الصورة بالبكسل.",
          "فلو المعصم فوق الكتف، مثلاً المعصم عند y = 0.35 والكتف عند y = 0.40 ← إذن 0.35 < 0.40."
        ],
        whyOthersWrong: "A عكس الحقيقة (معناها المعصم أسفل الكتف)، و C بتقارن يمين وشمال (محور x)، و B بتقارن درجة الوضوح مش الارتفاع."
      }
    },
    {
      num: 12,
      questionEn: "The \"hand raised\" rule requires the condition in 10 frames in a row at 30 frames per second. What is the delay after the wrist passes the shoulder?",
      options: {
        A: "About 0.33 s",
        B: "About 1 s",
        C: "About 0.03 s",
        D: "About 3 s"
      },
      answer: "A",
      hintAr: "محتاجين `10` فريمات متتالية والكاميرا شغالة بـ `30` فريم في الثانية. احسب زمن التأخير بقسمة عدد الفريمات على معدل الفريمات (`10 ÷ 30`) بالثانية.",
      whyEn: "10 ÷ 30 = 0.33 s. This is the price of ignoring short movements such as scratching the head.",
      explanationAr: {
        summary: "التأخير الزمني = عدد الإطارات المطلوبة ÷ معدل الإطارات = 10 ÷ 30 = 1/3 ≈ 0.33 ثانية.",
        details: [
          "10 إطارات ÷ 30 إطار/ثانية = 0.333 ثانية.",
          "التأخير البسيط ده (ثلث ثانية) هو الثمن اللي بندفعه عشان نتجاهل الحركات السريعة العابرة زي هرش الرأس أو تعديل النظارة."
        ],
        whyOthersWrong: "0.03 ثانية هي إطار واحد (1÷30)، 1 ثانية هي 30 إطار، و 3 ثواني ناتجة عن قسمة 30 ÷ 10 بالعكس."
      }
    },
    {
      num: 13,
      questionEn: "In Activity 4 the visibility threshold was lowered from 0.8 to 0.5. What happened?",
      options: {
        A: "The hidden hand was reported as raised twice more",
        B: "Nothing changed",
        C: "The delay grew to one second",
        D: "Every real command was missed"
      },
      answer: "A",
      hintAr: "في `Activity 4`، عتبة الرؤية (`visibility threshold`) بتفلتر النقاط اللي النموذج مش واثق إنها ظاهرة فعلاً. لما تقلل العتبة من `0.8` لـ `0.5`، إنت بتقبل نقاط ثقتها أقل (أو متغطية/بره الكادر) — فكّر ده عمل إيه في الاستقرار والنتائج الغلط.",
      whyEn: "With a low threshold the guessed position of a hidden wrist is accepted as a measurement.",
      explanationAr: {
        summary: "لما خفّضنا عتبة الوضوح (Visibility threshold) من 0.8 إلى 0.5 في Activity 4، قبلنا النقاط المُخمّنة اللي درجة ثقتها متوسطة (مثلاً 0.6) لليد المستخبية ورا الرأس، فاتبلّغ عن اليد المخفية كأنها مرفوعة مرتين زيادة بالغلط!",
        details: [
          "عتبة 0.8 كانت بتمنع قبول التخمينات لما اليد تستخبى.",
          "لما نزلناها لـ 0.5، التخمين دخل في القاعدة وعمل False triggers."
        ],
        whyOthersWrong: "تغيير عتبة الوضوح مش بيزود التأخير (C) ومش بيضيع الأوامر الحقيقية (D — العكس، رفع العتبة أوي هو اللي ممكن يضيعها) وأكيد النتيجة اتغيرت (B غلط)."
      }
    },
    {
      num: 14,
      questionEn: "Hand points are divided by the distance from the wrist to the middle knuckle. What does this remove?",
      options: {
        A: "The size of the hand in the image",
        B: "The rotation of the hand",
        C: "The position of the hand in the image",
        D: "The noise of the points"
      },
      answer: "A",
      hintAr: "لما تقسم إحداثيات كل نقاط الإيد على طول مرجعي جوه الإيد نفسها (المسافة من المعصم لمفصل الصباع الأوسط)، الإيد القريبة الكبيرة والإيد البعيدة الصغيرة بيطلعوا نفس الأرقام. فكّر ده بيشيل تأثير إيه من الاختيارات.",
      whyEn: "Subtracting the wrist removes position; dividing by a length removes size.",
      explanationAr: {
        summary: "القسمة على المسافة من المعصم لمفصل الإصبع الأوسط (Middle knuckle — طول مرجعي ثابت في اليد) بتشيل تأثير حجم اليد في الصورة (وبالتالي بتشيل تأثير القرب أو البعد عن الكاميرا).",
        details: [
          "راجع القاعدتين جنب بعض عشان متتلخبطش في الامتحان:",
          "طرح نقطة المعصم ← يزيل الموقع (Position).",
          "القسمة على طول المعصم-المفصل ← يزيل الحجم (Size / Scale)."
        ],
        whyOthersWrong: "الموقع (C) بيتشال بالطرح مش بالقسمة، والدوران (B) بيتشال بتدوير المحاور، والضوضاء (D) بتتعالج بالتنعيم عبر الزمن (Smoothing)."
      }
    },
    {
      num: 15,
      questionEn: "After rotating every hand to a standard orientation, \"thumb up\" and \"thumb down\" give the same numbers. What should you conclude?",
      options: {
        A: "Rotation must be done before subtracting the wrist",
        B: "These two gestures can never be told apart",
        C: "The landmark model is broken",
        D: "Do not rotate when a gesture depends on its orientation"
      },
      answer: "D",
      hintAr: "إيماءة «صباع لفوق» و«صباع لتحت» الفرق الوحيد بينهم هو الاتجاه/الدوران. لما لغيت الدوران بالتطبيع، بقوا الاتنين متطابقين! إيه الدرس المستفاد عن إزالة خاصية مفيدة للمهمة؟",
      whyEn: "Every normalization throws information away. Keep the information that your gestures need.",
      explanationAr: {
        summary: "بما إن الفرق الوحيد بين 'إبهام لأعلى' (Thumb up) و'إبهام لأسفل' (Thumb down) هو الاتجاه/الدوران (Orientation)، فلو طبّعت الدوران ولفّيت كل يد لنفس الاتجاه القياسي هتخليهم متطابقين! الاستنتاج: متعملش تطبيع للدوران لو إيماءاتك بتعتمد على الاتجاه.",
        details: [
          "قاعدة ذهبية في التطبيع (Normalization): كل خطوة تطبيع بترمي معلومة معينة في الزبالة — فإرمِ بس المعلومة اللي مش محتاجها واحتفظ باللي بيفرق بين فئاتك!"
        ],
        whyOthersWrong: "النموذج مش بايظ (C) والإيماءتين سهل جداً نفرقهم لو ما لفّيناش اليد (B غلط)، وتغيير ترتيب الطرح والدوران (A) مش هيحل إننا رمينا معلومة الاتجاه."
      }
    },
    {
      num: 16,
      questionEn: "A cursor driven by a fingertip trembles while the hand is still. What is the cause, and the cost of the usual fix?",
      options: {
        A: "Occlusion; smoothing removes it at no cost",
        B: "Jitter, because each frame is estimated on its own; smoothing removes it and adds delay",
        C: "Aliasing; a higher frame rate removes it",
        D: "A wrong visibility threshold; raising it removes the tremor"
      },
      answer: "B",
      hintAr: "المؤشر بيتهز وإيدك ثابتة بسبب ذبذبة صغيرة في تقدير نقطة طرف الصباع من فريم للتاني (`jitter`). الحل المعتاد هو التنعيم الزمني، بس افتكر التنعيم دايماً تمنه إيه في سرعة الاستجابة؟",
      whyEn: "Landmark points move by a pixel or two from frame to frame. Smoothing over time trades tremor for delay.",
      explanationAr: {
        summary: "اهتزاز المؤشر واليد ثابتة اسمه Jitter (رعشة)، وسببه إن نموذج النقاط بيخمّن مكان طرف الإصبع في كل إطار لوحده فبيتغير بكسل أو اتنين كل إطار. الحل المعتاد هو التنعيم عبر الزمن (Smoothing)، وتكلفته دايماً إضافة تأخير (Delay).",
        details: [
          "الـ Trade-off الأبدي في الكورس: التنعيم بيزيل الرعشة (Jitter) بس مقابل تأخير الاستجابة (Delay)."
        ],
        whyOthersWrong: "لا يوجد حل مجاني بدون تكلفة (A غلط)، وده مش Occlusion ولا Aliasing (C) ولا مشكلة Visibility (D)."
      }
    },
    {
      num: 17,
      questionEn: "A hand covers the mouth. What does the face landmark model do?",
      options: {
        A: "It returns no points for the whole face",
        B: "It returns the hidden points at their last known position",
        C: "It returns a complete face with the hidden points in the wrong place, and no warning",
        D: "It reports that the face is occluded"
      },
      answer: "C",
      hintAr: "لما الإيد تغطي البق، نموذج معالم الوش (اللي متعود دايماً يرجع عدد ثابت من النقاط) ما بيوقفش ولا بيرجع فاضي — بيعمل إيه في نقاط البق المتغطية؟ وهل نقدر نعتمد عليها؟",
      whyEn: "Occlusion is a silent failure. Add your own check, for example on the eye distance compared with its recent median.",
      explanationAr: {
        summary: "الـ Occlusion (الحجب — زي يد مغطية الفم) بيعمل فشل صامت (Silent failure): نموذج نقاط الوجه بيرجّع نقاط الوجه كاملة وكأن مفيش أي مشكلة، لكن النقاط المستخبية بتكون محطوطة في أماكن غلط وبدون أي تحذير!",
        details: [
          "لأن الموديل مش بيقولك إن الوجه محجوب، لازم إنت كمبرمج تضيف فحص بنفسك (مثلاً تقارن المسافة بين العينين بالوسيط بتاعها في الإطارات الأخيرة عشان تكتشف لو القياس باظ)."
        ],
        whyOthersWrong: "الموديل مش بيرجع فاضي (A) ومش بيبلّغ عن الحجب (D)، ومش بيحتفظ بذاكرة لآخر موقع (B) لأنه بيشتغل على كل إطار لوحده."
      }
    },
    {
      num: 18,
      questionEn: "The system works at the desk and fails in a corridor with a window behind the presenter. What is the most likely cause and fix?",
      options: {
        A: "The face is too large; move the camera closer",
        B: "The landmark model needs retraining for corridors",
        C: "Backlight; turn the camera away from the window or lock the exposure on the face",
        D: "The frame rate is too high; lower it"
      },
      answer: "C",
      hintAr: "شباك منوّر ورا الشخص (إضاءة خلفية قوية) بيخلي الكاميرا تظبط التعريض على الشباك فيطلع وش وجسم الشخص خيال أسود. فكّر في سبب الفشل وأبسط حل عملي للمكان أو الإضاءة.",
      whyEn: "In front of a bright window the face is dark, so detection and landmarks get worse.",
      explanationAr: {
        summary: "وجود شباك منوّر ورا المحاضر بيعمل إضاءة خلفية قوية (Backlight)، فالكاميرا بتقلل التعريض بسبب نور الشباك فيطلع الوجه أسود ومظلم تماماً وتنهار النقاط! الحل: وجّه الكاميرا بعيد عن الشباك أو اقفِل التعريض (Lock exposure) على الوجه.",
        details: [
          "إضاءة خلفية (Backlight) = خلفية ساطعة جداً + وجه مظلم بدون ملامح.",
          "دايماً خلي مصدر الضوء قدام وجه الشخص مش وراه."
        ],
        whyOthersWrong: "النموذج مش محتاج إعادة تدريب للممرات (B)، وتقريب الكاميرا (A) أو تقليل معدل الإطارات (D) مش هيحل مشكلة إن الوجه مظلم قدام الشباك."
      }
    },
    {
      num: 19,
      questionEn: "A program stops with \"mediapipe has no attribute solutions\". What is the correct fix?",
      options: {
        A: "Rename the import to mp.solution",
        B: "Install opencv-python next to MediaPipe",
        C: "Use the Tasks interface with a .task model file, as in the course activity",
        D: "Upgrade to MediaPipe 1.0, where the interface was restored"
      },
      answer: "C",
      hintAr: "الإصدارات الحديثة من `MediaPipe` شالت الواجهة القديمة `mp.solutions` اللي لسه موجودة في شروحات قديمة على النت. افتكر إيه الواجهة البديلة الجديدة اللي استخدمناها في الكورس مع ملف الموديل.",
      whyEn: "The old mp.solutions interface is absent from MediaPipe 0.10.30 and later; most tutorials still use it.",
      explanationAr: {
        summary: "في إصدارات MediaPipe الحديثة (من 0.10.30 وما بعدها) اتشالت الواجهة القديمة `mp.solutions` اللي لسه موجودة في أغلب الشروحات القديمة على الإنترنت. الحل الصحيح هو استخدام واجهة Tasks الجديدة مع ملف نموذج `.task` زي اللي في نشاط الكورس.",
        details: [
          "ملاحظة عملية مهمة جداً في الشغل والامتحان: `mp.solutions` قديمة واتلغت في الإصدارات الجديدة، والبديل الرسمي هو `mediapipe.tasks` مع ملف `.task`."
        ],
        whyOthersWrong: "لا يوجد `mp.solution` بالمفرد (A)، وتثبيت OpenCV (B) ملوش علاقة بواجهة MediaPipe، و D غير صحيح."
      }
    },
    {
      num: 20,
      questionEn: "What is the purpose of a gate, such as \"the hand is above the waist and the presenter faces the screen\"?",
      options: {
        A: "It identifies who the presenter is",
        B: "Movements outside the gate are never classified, so ordinary movements cause fewer false commands",
        C: "It makes the classifier more accurate on the gestures it sees",
        D: "It replaces the need for a duration rule"
      },
      answer: "B",
      hintAr: "البوابة (`gate`) هي شرط مسبق لازم يتحقق قبل ما النظام يبدأ يستمع للأوامر أو ينفذ الإيماءة. فكّر إيه اللي هيحصل لو المقدم بيحرك إيده وهو بيتكلم مع الجمهور أو إيده تحت — البوابة بتحمي النظام من إيه؟",
      whyEn: "Most false commands come from ordinary activity. The gate does the work before the classifier sees it.",
      explanationAr: {
        summary: "وظيفة البوابة (Gate — زي شرط إن اليد فوق الوسط والمحاضر باصص للشاشة) إنها تمنع إرسال الحركات العادية للمصنّف أصلاً! وبالتالي معظم الحركات اليومية بتترفض بدري وبتقل الأوامر الكاذبة (False commands) بشكل ضخم.",
        details: [
          "معظم الإنذارات الكاذبة في الواقع مش بتيجي من إيماءات متشابهة، بل من حركة عادية زي شرب مياه أو كلام بالإيد واليد تحت الوسط أو الشخص بيكلم الجمهور.",
          "البوابة بتقفل المصنّف في الأوقات دي وبتشتغل كفلتر ذكي قبل التصنيف."
        ],
        whyOthersWrong: "البوابة مش بتحدد هوية الشخص (A)، ومش بتغير دقة المصنّف نفسه جوه البوابة (C)، ومش بتلغي الحاجة لشرط المدة الزمنية (D)."
      }
    }
  ],
  problems: [
    {
      id: "4.1",
      titleEn: "One box per face",
      titleAr: "حساب IoU وتطبيق خوارزمية NMS على مربعات الوجوه",
      introEn: "A face detector returns four boxes, written as (left, top) to (right, bottom), with a score:",
      dataBlock: {
        type: "table",
        headers: ["Box", "(left, top) to (right, bottom)", "Score"],
        rows: [
          ["A", "(40, 40) to (140, 160)", "0.92"],
          ["B", "(60, 50) to (160, 170)", "0.80"],
          ["C", "(150, 60) to (230, 160)", "0.70"],
          ["D", "(45, 35) to (135, 155)", "0.60"]
        ]
      },
      parts: [
        {
          label: "a",
          questionEn: "Compute the area of each box.",
          directSolutionEn: "A: 100 × 120 = 12 000. B: 100 × 120 = 12 000. C: 80 × 100 = 8000. D: 90 × 120 = 10 800.",
          explanationAr: "المساحة = العرض × الارتفاع = (right − left) × (bottom − top):\n• A: (140 − 40) × (160 − 40) = 100 × 120 = 12,000.\n• B: (160 − 60) × (170 − 50) = 100 × 120 = 12,000.\n• C: (230 − 150) × (160 − 60) = 80 × 100 = 8,000.\n• D: (135 − 45) × (155 − 35) = 90 × 120 = 10,800."
        },
        {
          label: "b",
          questionEn: "Compute IoU(A, B), IoU(A, C) and IoU(A, D).",
          directSolutionEn: "A–B: overlap x 60–140 (80), y 50–160 (110): 8800; union 12 000 + 12 000 − 8800 = 15 200; IoU = 0.58. A–C: the boxes do not overlap (C starts at x = 150, A ends at 140): IoU = 0. A–D: overlap 90 × 115 = 10 350; union 12 000 + 10 800 − 10 350 = 12 450; IoU = 0.83.",
          explanationAr: "لحساب التقاطع بين أي مربعين: x المشترك من max(left) إلى min(right)، و y المشترك من max(top) إلى min(bottom):\n\n1) بين A و B:\n• x المشترك: من 60 إلى 140 → العرض = 80.\n• y المشترك: من 50 إلى 160 → الارتفاع = 110.\n• التقاطع = 80 × 110 = 8,800.\n• الاتحاد = 12,000 + 12,000 − 8,800 = 15,200.\n• IoU(A, B) = 8,800 ÷ 15,200 ≈ 0.58.\n\n2) بين A و C:\n• A ينتهي عند x = 140 بينما C يبدأ عند x = 150! إذن لا يوجد أي تقاطع ← IoU(A, C) = 0.\n\n3) بين A و D:\n• x المشترك: من 45 إلى 135 → العرض = 90.\n• y المشترك: من 40 إلى 155 → الارتفاع = 115.\n• التقاطع = 90 × 115 = 10,350.\n• الاتحاد = 12,000 + 10,800 − 10,350 = 12,450.\n• IoU(A, D) = 10,350 ÷ 12,450 ≈ 0.83."
        },
        {
          label: "c",
          questionEn: "Apply non-maximum suppression with a threshold of 0.5. Which boxes remain, and how many faces are reported?",
          directSolutionEn: "Sorted by score: A, B, C, D. Keep A. Remove B (0.58 > 0.5) and D (0.83 > 0.5). C does not overlap A and is kept. Boxes A and C remain: two faces.",
          explanationAr: "نرتب المربعات تنازلياً حسب الـ Score: A (0.92), B (0.80), C (0.70), D (0.60).\n• نأخذ أعلى مربع وهو A ونحتفظ بيه.\n• نقارن الباقي مع A عند عتبة 0.5:\n  - B: IoU = 0.58 > 0.5 ← يُحذف!\n  - C: IoU = 0 < 0.5 ← يبقى.\n  - D: IoU = 0.83 > 0.5 ← يُحذف!\n• المتبقي في القائمة هو C فقط، فنحتفظ بيه.\nالنتيجة النهائية: يتبقى المربعان A و C، يعني وجهين (Two faces)."
        },
        {
          label: "d",
          questionEn: "Repeat with a threshold of 0.6. What goes wrong? (IoU(B, C) = 0.05.)",
          directSolutionEn: "B now survives (0.58 < 0.6), and B and C hardly overlap, so A, B and C remain. A and B are the same face, which is now reported twice.",
          explanationAr: "لما نرفع العتبة إلى 0.6:\n• نحتفظ بـ A.\n• نقارن مع A: D يُحذف (0.83 > 0.6)، لكن B ينجو المرة دي لأن 0.58 < 0.6! و C ينجو لأن 0 < 0.6.\n• ننتقل لأعلى مربع متبقي وهو B ونحتفظ بيه؛ نقارنه مع C: IoU(B, C) = 0.05 < 0.6 فـ C كمان ينجو.\nالنتيجة: يتبقى A و B و C (3 مربعات)، والمشكلة هنا إن A و B حوالين نفس الوجه فكده النظام عدّ نفس الوجه مرتين (Double detection)!"
        }
      ],
      quickSummaryEn: "IoU(A, B) = 0.58, IoU(A, C) = 0, IoU(A, D) = 0.83; at 0.5 boxes A and C remain (two faces); at 0.6 one face is counted twice.",
      overallTakeawayAr: "مسألة NMS مضمونة في الامتحان: احسب المساحات ← احسب التقاطع بالـ max/min ← احسب الاتحاد بطرح التقاطع ← رتب حسب Score وامسح اللي IoU بتاعه أكبر من العتبة."
    },
    {
      id: "4.2",
      titleEn: "Counting blinks with two thresholds",
      titleAr: "عدّ الرمشات باستخدام عتبتين وشرط المدة الزمنية",
      introEn: "The eye of a driver is 28 pixels wide in the image.\nThe rule: the eye becomes \"closed\" when the ratio falls below 0.20, and \"open\" again only when it rises above 0.25. A blink is counted when the closed state lasts at least 2 frames. Over ten frames the ratio is:",
      dataBlock: {
        type: "table",
        headers: ["frame", "1", "2", "3", "4", "5", "6", "7", "8", "9", "10"],
        rows: [
          ["ratio", "0.31", "0.30", "0.18", "0.12", "0.22", "0.27", "0.30", "0.19", "0.29", "0.31"]
        ]
      },
      parts: [
        {
          label: "a",
          questionEn: "In one frame the two lid gaps are 8 and 9 pixels; in another they are 2 and 3 pixels. Compute both ratios.",
          directSolutionEn: "(8 + 9) ÷ (2 × 28) = 17 ÷ 56 = 0.30 (open). (2 + 3) ÷ 56 = 0.09 (closed).",
          explanationAr: "عرض العين = 28 بكسل، فالمقام دايماً = 2 × 28 = 56:\n• الإطار الأول (فتحتين 8 و 9): EAR = (8 + 9) ÷ 56 = 17 ÷ 56 ≈ 0.30 (عين مفتوحة).\n• الإطار التاني (فتحتين 2 و 3): EAR = (2 + 3) ÷ 56 = 5 ÷ 56 ≈ 0.09 (عين مغلقة)."
        },
        {
          label: "b",
          questionEn: "Apply the rule to the ten frames. Give the state in each frame and the number of blinks.",
          directSolutionEn: "Frames 1–2 open. Frame 3 (0.18) closed; frame 4 closed; frame 5 (0.22) stays closed, because it is not above 0.25. Frame 6 (0.27) open: the closed state lasted 3 frames, so one blink. Frame 8 (0.19) closed; frame 9 (0.29) open: only 1 frame, so it is ignored. One blink.",
          explanationAr: "نتتبع الحالة إطار بإطار (تُغلق تحت 0.20، وتُفتح فقط فوق 0.25):\n• إطار 1 (0.31) و 2 (0.30): open.\n• إطار 3 (0.18 < 0.20): تصبح closed (عداد الإغلاق = 1).\n• إطار 4 (0.12): تظل closed (العداد = 2).\n• إطار 5 (0.22): خلي بالك! 0.22 أقل من عتبة الفتح 0.25، إذن تظل closed (العداد = 3).\n• إطار 6 (0.27 > 0.25): تصبح open ← الإغلاق استمر 3 إطارات (≥ 2) ← تُحسب رمشة واحدة!\n• إطار 7 (0.30): open.\n• إطار 8 (0.19 < 0.20): تصبح closed (العداد = 1).\n• إطار 9 (0.29 > 0.25): تصبح open ← الإغلاق استمر إطار واحد فقط (< 2) ← يُتجاهل كضوضاء!\n• إطار 10 (0.31): open.\nالإجمالي: رمشة واحدة فقط (One blink)."
        },
        {
          label: "c",
          questionEn: "Apply a simpler rule: closed whenever the ratio is below 0.20, with no duration. How many blinks does it count?",
          directSolutionEn: "Frames 3–4 are closed (one blink, ended by 0.22 in frame 5) and frame 8 is closed alone (a second blink). Two blinks: the noisy frame 8 is counted.",
          explanationAr: "بالقاعدة البسيطة (مغلق تحت 0.20 ومفتوح فوقها بدون شرط مدة):\n• إطار 3 و 4 مغلقين، وإطار 5 (0.22) بيفتحها ← الرمشة الأولى.\n• إطار 8 (0.19) مغلق، وإطار 9 (0.29) بيفتحه ← الرمشة التانية!\nالإجمالي: رمشتين (Two blinks) — يعني القاعدة البسيطة اتخدعت وعدّت إطار الضوضاء رقم 8 كرمشة."
        },
        {
          label: "d",
          questionEn: "The driver leans back and the eye is now 14 pixels wide. What happens to the ratios, and when would you stop trusting them?",
          directSolutionEn: "All gaps and the width halve, so the ratios do not change. But the measurement becomes noisier: below about 40 pixels between the eyes the ratios are no longer reliable, and the system should say \"too far\".",
          explanationAr: "لما السائق يرجع لورا وعرض العين يصغر للنص (من 28 لـ 14 بكسل)، فتحة الجفن كمان بتصغر للنص، فالنسبة (EAR) نظرياً مش بتتغير.\nلكن عملياً: القياس بيبقى مليان ضوضاء لأن خطأ بكسل واحد من أصل 14 بيعمل فرق كبير جداً! والقاعدة العملية في الكورس: لما المسافة بين العينين تقل عن حوالي 40 بكسل، النسب مبقتش موثوقة ولازم النظام يبلّغ 'المستخدم بعيد جداً' (too far)."
        }
      ],
      quickSummaryEn: "0.30 and 0.09; the two-threshold rule counts 1 blink; the simple rule counts 2; the ratio survives distance until the face becomes too small.",
      overallTakeawayAr: "في مسائل الـ Hysteresis (العتبتين)، عينك دايماً على الأرقام اللي بين العتبتين (زي 0.22 هنا) لأنها بتحافظ على الحالة السابقة، وشرط المدة الزمنية هو اللي بيمسح الضوضاء ذات الإطار الواحد."
    },
    {
      id: "4.3",
      titleEn: "Diagnosing a \"hand raised\" rule",
      titleAr: "تشخيص قاعدة رفع اليد وتأثير عتبة الرؤية (Visibility)",
      introEn: "The rule: up = (wrist.y < shoulder.y) and (wrist.visibility > 0.8), and the hand is \"raised\" when up holds in 3 frames in a row. The pose model gives, for eight frames at 30 frames per second:",
      dataBlock: {
        type: "table",
        headers: ["frame", "1", "2", "3", "4", "5", "6", "7", "8"],
        rows: [
          ["wrist.y", "0.70", "0.36", "0.35", "0.37", "0.72", "0.38", "0.36", "0.34"],
          ["shoulder.y", "0.40", "0.40", "0.40", "0.40", "0.41", "0.40", "0.40", "0.40"],
          ["visibility", "0.95", "0.62", "0.58", "0.60", "0.94", "0.92", "0.94", "0.95"]
        ]
      },
      postIntroEn: "In frames 2–4 the presenter scratched the back of the head; the hand was hidden behind it.",
      parts: [
        {
          label: "a",
          questionEn: "Mark each frame as up or not up. In which frame does the rule report \"raised\"?",
          directSolutionEn: "Frame 1: not up (wrist below shoulder). Frames 2–4: not up (visibility below 0.8). Frame 5: not up. Frames 6, 7, 8: up. The counter reaches 3 in frame 8: \"raised\" in frame 8.",
          explanationAr: "نفحص الشرطين معاً (wrist.y < shoulder.y AND visibility > 0.8) لكل إطار:\n• إطار 1: 0.70 < 0.40؟ خطأ ← not up.\n• إطارات 2 و 3 و 4: الارتفاع متحقق (0.36, 0.35, 0.37 < 0.40)، لكن الـ visibility هي 0.62, 0.58, 0.60 وكلها أقل من 0.8 ← not up! (ممتاز، تجاهلنا اليد المستخبية!).\n• إطار 5: 0.72 < 0.41؟ خطأ ← not up.\n• إطار 6: 0.38 < 0.40 و 0.92 > 0.8 ← up (عداد = 1).\n• إطار 7: 0.36 < 0.40 و 0.94 > 0.8 ← up (عداد = 2).\n• إطار 8: 0.34 < 0.40 و 0.95 > 0.8 ← up (عداد = 3)!\nإذن القاعدة بتبلّغ \"raised\" في الإطار رقم 8."
        },
        {
          label: "b",
          questionEn: "The visibility threshold is lowered to 0.5. Repeat (a). What has happened?",
          directSolutionEn: "Frames 2, 3 and 4 now count as up, so \"raised\" is reported already in frame 4. This is a false trigger: the wrist was hidden, and the model only guessed its position.",
          explanationAr: "لو خفّضنا عتبة الرؤية إلى 0.5:\nقيم الـ visibility في الإطارات 2 و 3 و 4 (وهي 0.62 و 0.58 و 0.60) بقت كلها أكبر من 0.5!\nفالإطارات 2 و 3 و 4 هتتحسب up ورا بعض (عداد = 3 في الإطار 4)، فالنظام هيبلّغ \"raised\" بدري في الإطار رقم 4!\nاللي حصل هنا هو إنذار كاذب (False trigger) لأن اليد كانت مستخبية ورا الرأس والموديل كان بس بيخمّن مكانها، والعتبة المنخفضة صدّقت التخمين."
        },
        {
          label: "c",
          questionEn: "Explain why the comparison wrist.y < shoulder.y works at any distance from the camera.",
          directSolutionEn: "It compares two points of the same image, with no threshold on pixel values or sizes. Moving away shrinks the picture but keeps the wrist above the shoulder.",
          explanationAr: "المقارنة النسبية `wrist.y < shoulder.y` بتشتغل على أي مسافة من الكاميرا لأنها بتقارن نقطتين في نفس الصورة ببعض من غير أي عتبة ثابتة بالبكسل أو الحجم.\nلو المحاضر بعد عن الكاميرا، جسمه كله بيصغر بنفس النسبة، بس المعصم المرفوع بيفضل برضه فوق الكتف (يعني y بتاعته أصغر)."
        },
        {
          label: "d",
          questionEn: "The real rule uses 10 frames instead of 3. What does this change for the presenter, in seconds?",
          directSolutionEn: "10 frames ÷ 30 = 0.33 s of delay instead of 3 ÷ 30 = 0.1 s. In exchange, short movements such as scratching the head (a few frames) are ignored even when the wrist is visible.",
          explanationAr: "عند 30 إطار/ثانية:\n• بـ 3 إطارات كان التأخير = 3 ÷ 30 = 0.1 ثانية.\n• بـ 10 إطارات بقى التأخير = 10 ÷ 30 = 0.33 ثانية (زيادة 0.23 ثانية).\nالمكسب المقابل للتأخير ده: الحركات القصيرة العابرة زي هرش الرأس أو تعديل الشعر (اللي بتاخد شوية إطارات) هيتم تجاهلها تماماً حتى لو كانت اليد ظاهرة وواضحة للكاميرا!"
        }
      ],
      quickSummaryEn: "\"Raised\" in frame 8 at visibility 0.8; a false trigger in frame 4 at 0.5; 10 frames cost 0.33 s of delay.",
      overallTakeawayAr: "افتكر 3 حاجات من المسألة دي: (1) محور y مقلوب لفوق أصغر، (2) فحص visibility ضروري لرفض تخمينات النقاط المخفية، (3) المقارنات النسبية بين نقطتين على الجسم بتشتغل على أي مسافة من الكاميرا."
    }
  ]
});
