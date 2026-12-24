window.AI453_LECTURES.push({
  id: 1,
  number: 1,
  titleEn: "What Computational Perception Is",
  titleAr: "ما هو الإدراك الحاسوبي",
  subtitleAr: "التعريف، مراحل النظام الإدراكي، سلم الاستنتاج، وتراكم الأخطاء",
  mcqs: [
    {
      num: 1,
      questionEn: "Which three verbs define computational perception in this course?",
      options: {
        A: "Record, transmit and display sound and video",
        B: "Detect, track and render the body of a person",
        C: "Sense, recognize and interpret the activities of people",
        D: "Capture, compress and store pictures of people"
      },
      answer: "C",
      hintAr: "السؤال بيسألك إيه التلات أفعال الأساسية اللي بتعرّف مجال الإدراك الحاسوبي في الكورس. فكّر في التدرج المنطقي: الأول تاخد إشارة من الحساس، وبعدين تميّز وتصنّف إيه اللي بيحصل، وفي الآخر تفهم المعنى الأعمق ورا نشاط الشخص — واستبعد أي اختيار بيقف عند مجرد التسجيل أو العرض أو الرسم.",
      whyEn: "The definition is to sense, recognize and interpret the activities of people with statistical and algorithmic methods.",
      explanationAr: {
        summary: "التعريف الأساسي لمادة الإدراك الحاسوبي (Computational Perception) مبني على 3 أفعال بالترتيب: الاستشعار (Sense)، ثم التعرّف (Recognize)، ثم التفسير (Interpret) لأنشطة الناس باستخدام طرق إحصائية وخوارزميات.",
        details: [
          "Sense (الاستشعار): التقاط إشارة فيزيائية من العالم الحقيقي زي كاميرا أو ميكروفون وتحويلها لأرقام.",
          "Recognize (التعرّف): تحويل الأرقام دي لتصنيف أو فئة معينة زي (شخص بيلوّح بيده أو بيتكلم).",
          "Interpret (التفسير): استنتاج معنى أعمق غير مقاس مباشرة زي حالة المستخدم أو قصده."
        ],
        whyOthersWrong: "الاختيارات A و D بتتكلم عن مجرد تسجيل ونقل وضغط وعرض ملفات ميديا بدون فهم أو ذكاء، والاختيار B بيركز على رسم مجسم (Render) وده أقرب للجرافيكس مش للتفسير الإدراكي لأنشطة البشر."
      }
    },
    {
      num: 2,
      questionEn: "Of sensing, recognizing and interpreting, which one is a direct measurement?",
      options: {
        A: "Interpreting",
        B: "Recognizing and interpreting together",
        C: "Sensing",
        D: "Recognizing"
      },
      answer: "C",
      hintAr: "السؤال بيقارن بين تلات عمليات: الاستشعار والتعرّف والتفسير، وعايز يعرف مين فيهم اللي بيعتبر قياس مباشر من الواقع. اسأل نفسك: أنهي عملية اللي بتحوّل كمية فيزيائية زي الضوء أو الصوت لأرقام مباشرة من غير تصنيف ولا تخمين؟",
      whyEn: "Only sensing turns a physical quantity into numbers. Recognizing maps numbers to a category; interpreting states something that was not measured.",
      explanationAr: {
        summary: "عملية الاستشعار (Sensing) هي الوحيدة اللي بتعتبر قياس مباشر (Direct Measurement) لأن الحساس بيحوّل كمية فيزيائية حقيقية (زي الضوء أو الصوت أو التسارع) إلى أرقام مباشرة.",
        details: [
          "Sensing: قياس فيزيائي مباشر من الهاردوير (بكسل الكاميرا أو عينات الميكروفون).",
          "Recognizing: خطوة تصنيف بتربط الأرقام بـ Label أو فئة معينة (مثلاً إيماءة معينة)، ففيها قرار خوارزمي واحتمال خطأ.",
          "Interpreting: استنتاج شيء لم يُقَس أصلاً (زي إن الشخص متوتر أو منتبه)، فده أبعد ما يكون عن القياس المباشر."
        ],
        whyOthersWrong: "كل من Recognizing و Interpreting يعتمدون على نماذج وتخمينات واستنتاجات فوق البيانات الخام، مش قياس مباشر من حساس."
      }
    },
    {
      num: 3,
      questionEn: "What is the correct order of the four stages of a perceptual system?",
      options: {
        A: "Sense, infer, represent, act",
        B: "Represent, sense, act, infer",
        C: "Sense, represent, infer, act",
        D: "Infer, sense, represent, act"
      },
      answer: "C",
      hintAr: "السؤال عايز الترتيب الصح لأربع مراحل في حلقة أي نظام إدراكي. ابدأ من لحظة دخول الإشارة من الحساس، وبعدها تحويل البيانات الخام لوصف مضغوط ومفيد، ثم اتخاذ القرار أو الاستنتاج، وأخيراً تنفيذ رد فعل على الواجهة.",
      whyEn: "The loop runs sense → represent → infer → act, and the user closes it by reacting.",
      explanationAr: {
        summary: "أي نظام إدراك حاسوبي بيمشي في حلقة (Loop) ثابتة من 4 مراحل بالترتيب: Sense ← Represent ← Infer ← Act، والمستخدم بيقفل الحلقة برد فعله.",
        details: [
          "1) Sense (استشعار): الحساس بياخد الإشارة الخام زي صورة الكاميرا.",
          "2) Represent (تمثيل): تحويل البيانات الخام لوصف مضغوط ومفيد زي 21 نقطة على اليد.",
          "3) Infer (استنتاج): اتخاذ قرار أو تصنيف بناءً على التمثيل (مثلاً: اليد بتعمل حركة Next).",
          "4) Act (تنفيذ فعل): النظام ينفّذ الإجراء في الواجهة (زي تقليب السلايد)، فيشوفه المستخدم ويتفاعل معاه."
        ],
        whyOthersWrong: "باقي الاختيارات بتلخبط الترتيب المنطقي: مستحيل تستنتج (Infer) أو تمثّل (Represent) قبل ما تستشعر البيانات (Sense) الأول."
      }
    },
    {
      num: 4,
      questionEn: "In the gesture presenter, \"21 points on the hand in every frame\" is the output of which stage?",
      options: {
        A: "Infer",
        B: "Sense",
        C: "Represent",
        D: "Act"
      },
      answer: "C",
      hintAr: "النظام أخد صورة الكاميرا الخام وحوّلها لوصف مضغوط عبارة عن 21 نقطة على الإيد في كل فريم، ولسه ما قررش الإيماءة دي معناها إيه ولا نفّذ أمر. دي مخرجات أنهي مرحلة من المراحل الأربعة؟",
      whyEn: "The frame (sense) is turned into a compact description of the hand: that is representing.",
      explanationAr: {
        summary: "تحويل صورة الكاميرا الكاملة إلى 21 نقطة بتوصف مفاصل اليد في كل إطار هو بالظبط ناتج مرحلة التمثيل (Represent).",
        details: [
          "مرحلة Sense بتطلع الصورة الخام (مئات الآلاف من البكسلات).",
          "مرحلة Represent بتلخّص الصورة الضخمة دي في تمثيل مضغوط ومعبّر (21 نقطة x,y لليد) يسهل التعامل معه.",
          "بعدها مرحلة Infer بتاخد الـ 21 نقطة وتقرر إيه الإيماءة، ومرحلة Act بتغيّر السلايد."
        ],
        whyOthersWrong: "Sense بتطلع البكسلات الخام، و Infer بتطلع قرار زي 'swipe right'، و Act بتنفذ الأمر على الشاشة، فكلهم غير الـ 21 نقطة."
      }
    },
    {
      num: 5,
      questionEn: "A system outputs \"the user is waving\", chosen from {waving, typing, drinking}. Which of the four questions does it answer?",
      options: {
        A: "Where",
        B: "When",
        C: "Who",
        D: "What"
      },
      answer: "D",
      hintAr: "النظام بيختار فئة واحدة من مجموعة أنشطة محددة عشان يقولك إيه النشاط اللي بيحصل دلوقتي (مش مكانه ولا وقته ولا مين الشخص). راجع الأسئلة الأربعة في المحاضرة (`Who / What / Where / When`) وشوف ده يجاوب على أنهي سؤال.",
      whyEn: "A label from a fixed set answers what. Who gives identity or a count, where gives coordinates, when gives start and end times.",
      explanationAr: {
        summary: "اختيار تصنيف (Label) من مجموعة أنشطة محددة مسبقاً {waving, typing, drinking} بيجاوب على سؤال What (ماذا يفعل المستخدم؟).",
        details: [
          "Who (مَن): بيجاوب على الهوية أو العدد أو مجرد وجود شخص (Presence).",
          "What (ماذا): تصنيف النشاط أو الإيماءة ضمن قائمة فئات محددة.",
          "Where (أين): إحداثيات وموقع في المكان (زي مكان اليد أو الشخص).",
          "When (متى): أوقات البداية والنهاية للحدث أو الإيماءة."
        ],
        whyOthersWrong: "المخرج هنا مش إحداثيات مكان (Where)، ولا زمن بداية ونهاية (When)، ولا هوية أو عدد أشخاص (Who)."
      }
    },
    {
      num: 6,
      questionEn: "A system must report when a gesture started and ended. Which measure suits this output?",
      options: {
        A: "Identification error rate",
        B: "Precision and recall of the labels only",
        C: "Error in centimetres, median and worst case",
        D: "Temporal overlap (IoU) and detection delay"
      },
      answer: "D",
      hintAr: "النظام هنا لازم يحدد إمتى الإيماءة بدأت وإمتى انتهت، يعني فترات زمنية مش مجرد تصنيف لقطة واحدة. فكّر في المقياس اللي بيقيس دقة حدود البداية والنهاية أو التداخل بين الفترة المتوقّعة والفترة الحقيقية.",
      whyEn: "A when task outputs start and end times, so it is judged by how well the intervals overlap and how late they are reported.",
      explanationAr: {
        summary: "لما المهمة تكون من نوع When (تحديد بداية ونهاية الإيماءة في الزمن)، لازم نقيسها بمقياس زمني يقيس مدى تطابق الفترة الزمنية المتوقعة مع الحقيقية (Temporal IoU) ومقدار التأخير (Detection Delay).",
        details: [
          "Temporal overlap (IoU): بيقيس نسبة التقاطع بين الفترة الزمنية اللي النظام حددها والفترة الحقيقية للإيماءة.",
          "Detection delay: بيقيس النظام اتأخر قد إيه بعد بداية أو نهاية الإيماءة عشان يبلّغ عنها.",
          "كل نوع من الأسئلة الأربعة (Who, What, Where, When) ليه مقاييس تقييم مناسبة لطبيعته."
        ],
        whyOthersWrong: "A مقياس لمهمة Who (الهوية)، و B لمهمة What (تسميات فقط بدون توقيت)، و C بالسنتيمترات وده لمهمة Where (تحديد المواقع)."
      }
    },
    {
      num: 7,
      questionEn: "Why are precision and recall preferred to accuracy for what tasks?",
      options: {
        A: "They are faster to compute",
        B: "The classes are rarely balanced",
        C: "They do not need a test set",
        D: "Accuracy cannot be computed for labels"
      },
      answer: "B",
      hintAr: "السؤال بيسأل ليه بنفضّل مقياسي `Precision` و `Recall` بدل `Accuracy` في مهام تحديد الحدث؟ فكّر لما يكون الحدث نفسه نادر ومعظم الوقت مفيش حاجة بتحصل: نموذج كسول بيقول «مفيش حدث» طول الوقت ممكن يجيب دقة عالية جداً مع إنه فاشل!",
      whyEn: "When one class is rare, a system that never predicts it still has high accuracy. Precision and recall expose this.",
      explanationAr: {
        summary: "بنفضّل الـ Precision والـ Recall على الـ Accuracy في مهام التصنيف (What) لأن الفئات في الواقع نادراً ما تكون متوازنة (Classes are rarely balanced).",
        details: [
          "لو حدث معين (زي إيماءة تقليب السلايد) بيحصل في 1% بس من الوقت، و99% من الوقت مفيش إيماءة، فنظام فاشل بيقول دايماً 'لا شيء' هياخد دقة Accuracy = 99%!",
          "الـ Recall بيكشف فوراً إن النظام ده لقط 0% من الإيماءات الحقيقية.",
          "والـ Precision بيكشف كام في المية من الإنذارات اللي طلعها النظام كانت حقيقية مش إنذارات كاذبة."
        ],
        whyOthersWrong: "A غلط لأن حساب Accuracy أسرع وأبسط، و C غلط لأن كل المقاييس محتاجة Test set، و D غلط لأن Accuracy ممكن تتحسب عادي للـ Labels لكنها بتكون مضللة."
      }
    },
    {
      num: 8,
      questionEn: "A video call keeps transmitting after the last person has left the room. What is missing?",
      options: {
        A: "A model of the user's emotions",
        B: "A presence detector, for which a cheap infrared sensor is enough",
        C: "A better speech recognizer",
        D: "A higher camera resolution"
      },
      answer: "B",
      hintAr: "مكالمة فيديو شغالة وبتبث حتى بعد ما آخر شخص ساب الأوضة. يعني النظام مش عارف أصلاً هل في حد موجود قدامه ولا الأوضة فاضية — فكّر أنهي قدرة إدراكية أساسية ناقصة هنا.",
      whyEn: "The system does not know whether anyone is there. Presence is the simplest who question and needs very little sensing.",
      explanationAr: {
        summary: "النظام هنا مش عارف أصلاً هل في حد في الأوضة ولا لأ، فالحل الناقص هو كاشف وجود (Presence Detector) وده أبسط صور سؤال Who ويكفي له حساس أشعة تحت حمراء رخيص (IR sensor).",
        details: [
          "مبدأ مهم في الكورس: اختار أبسط وأرخص حساس يجاوب على السؤال المطلوب بس بدون تعقيد أو انتهاك للخصوصية.",
          "سؤال 'هل يوجد أحد في الغرفة؟' مش محتاج كاميرا عالية الدقة ولا ذكاء اصطناعي معقد لتحليل المشاعر."
        ],
        whyOthersWrong: "تحليل المشاعر (A) أو تحسين التعرف على الكلام (C) أو رفع دقة الكاميرا (D) مش هيحل مشكلة إن النظام مش بيتحقق أصلاً من وجود أشخاص."
      }
    },
    {
      num: 9,
      questionEn: "Moving from explicit commands towards implicit sensing on the interaction spectrum…",
      options: {
        A: "lowers the effort for the user and raises the cost of a false positive",
        B: "raises the effort for the user and lowers the cost of a false positive",
        C: "makes every decision a direct measurement",
        D: "removes the need for any feedback on the screen"
      },
      answer: "A",
      hintAr: "السؤال بيتكلم عن طيف التفاعل لما تتحرك من الأوامر الصريحة (زي الضغط على زرار) ناحية الاستشعار الضمني التلقائي (النظام يفهمك لوحده من سلوكك). فكّر في الميزة والمقايضة: الجهد المطلوب من المستخدم بيقل، لكن إيه اللي بيحصل لاحتمال سوء الفهم والغموض؟",
      whyEn: "The less the user has to do, the more the system acts on its own guesses, so a wrong guess costs more.",
      explanationAr: {
        summary: "كل ما نتحرك من الأوامر الصريحة (Explicit Commands زي الضغط على زرار) نحو الاستشعار الضمني (Implicit Sensing زي إن النظام يتصرف من نفسه لما يحس بحركتك)، مجهود المستخدم بيقل لكن تكلفة الخطأ الإيجابي الكاذب (False Positive) بتزيد!",
        details: [
          "في الأوامر الصريحة: المستخدم بيبذل مجهود يضغط زرار، بس النظام متأكد 100% إن المستخدم قصد كده.",
          "في الاستشعار الضمني: المستخدم مرتاح ومش بيضغط حاجة، بس النظام بيخمّن من نفسه — فلو خمّن غلط (False Positive) هيتصرف تصرف غير مرغوب يفاجئ ويزعج المستخدم."
        ],
        whyOthersWrong: "B عكس الحقيقة تماماً، و C غلط لأن الاستشعار الضمني بيعتمد على استنتاجات مش قياس مباشر، و D غلط لأن الأنظمة الضمنية بتحتاج Feedback أوضح على الشاشة عشان المستخدم يفهم النظام بيعمل إيه."
      }
    },
    {
      num: 10,
      questionEn: "\"The head is turned 25° to the left of the screen, ±3°.\" Which rung of the ladder is this?",
      options: {
        A: "Cue",
        B: "Measurement",
        C: "Behaviour",
        D: "State"
      },
      answer: "A",
      hintAr: "الجملة بتوصف رقم فيزيائي مقاس مباشرة بالدرجات ومعاه هامش خطأ (`±3°`) بدون ما تستنتج هل الشخص منتبه ولا متشتت. افتكر درجات سلم الاستنتاج في المحاضرة: دي أنهي درجة من تحت لفوق؟",
      whyEn: "A quantity with a unit and an error, computed from the raw pixels, is a cue.",
      explanationAr: {
        summary: "درجة السلم (Rung of the ladder) المناسبة هنا هي Cue (مؤشر مُستخرج)، لأنها كمية لها وحدة قياس (25 درجة) وهامش خطأ (±3 درجات) محسوبة من البكسلات الخام.",
        details: [
          "Measurement (القياس الخام): أرقام الهاردوير المباشرة زي البكسلات أو عينات الصوت الخام بدون معالجة.",
          "Cue (المؤشر): كمية محسوبة من القياسات الخام ولها وحدة وهامش خطأ زي زاوية الرأس 25° ± 3° أو تردد الصوت 180 Hz ± 5 Hz.",
          "Behaviour (السلوك): فعل بشري مبني من عدة مؤشرات عبر الزمن زي هزّ الرأس.",
          "State (الحالة): حالة داخلية مؤقتة مُستنتَجة زي الارتباك أو التعب."
        ],
        whyOthersWrong: "ليست Measurement لأن الكاميرا مش بتقيس زاوية الرأس مباشرة بل بتقيس بكسلات؛ وليست Behaviour ولا State لأنها مجرد زاوية هندسية لحظية."
      }
    },
    {
      num: 11,
      questionEn: "\"The student is confused.\" Which rung of the ladder is this?",
      options: {
        A: "Behaviour",
        B: "Trait",
        C: "State",
        D: "Cue"
      },
      answer: "C",
      hintAr: "الجملة بتقول إن الطالب «مرتبك أو متلخبط» — ودي حالة ذهنية داخلية ما بتتقاسش مباشرة بالحساس ولا بتتلاحظ بالعين كحركة جسدية صريحة. افتكر سلم الاستنتاج وشوف الحالات الداخلية بتكون في أنهي درجة.",
      whyEn: "Confusion is a temporary internal condition: a state. It cannot be observed, only inferred.",
      explanationAr: {
        summary: "عبارة 'الطالب مرتبك / مشتت (confused)' تصف حالة داخلية مؤقتة، وبالتالي فهي على درجة State في سلم الاستنتاج.",
        details: [
          "الفرق الجوهري بين State و Trait:",
          "State (حالة مؤقتة): وضع داخلي بيتغير مع الوقت زي (مرتبك، غاضب، نعسان، متوتر الآن).",
          "Trait (سمة دائمة): صفة شخصية ثابتة نسبياً زي (شخص غير صبور، شخص انطوائي)."
        ],
        whyOthersWrong: "ليست Cue ولا Behaviour لأننا مش بنشوف الارتباك بعيننا مباشرة بل بنستنتجه من ملامح أو حركات، وليست Trait لأن الارتباك مؤقت مش صفة شخصية دائمة."
      }
    },
    {
      num: 12,
      questionEn: "Which three rungs of the ladder can be observed?",
      options: {
        A: "Measurement, cue and behaviour",
        B: "State, trait and intent",
        C: "Measurement, state and intent",
        D: "Cue, behaviour and state"
      },
      answer: "A",
      hintAr: "سلم الاستنتاج فيه درجات يمكن ملاحظتها أو قياسها من بره، ودرجات تانية داخلية جوه دماغ الشخص (زي حالته النفسية أو قصده) ما نقدرش نلاحظها مباشرة. اختار التلات درجات اللي تحت اللي نقدر نشوفهم أو نقيسهم.",
      whyEn: "State, trait and intent are inferred. Report at the highest rung that your evidence supports.",
      explanationAr: {
        summary: "سلم الاستنتاج فيه 6 درجات: أول 3 درجات قابلة للملاحظة (Observable) وهي Measurement و Cue و Behaviour، وآخر 3 درجات هي استنتاجات (Inferred) وهي State و Trait و Intent.",
        details: [
          "الدرجات القابلة للملاحظة (Observations): 1) Measurement، 2) Cue، 3) Behaviour.",
          "الدرجات المُستنتَجة (Inferences): 4) State، 5) Trait، 6) Intent.",
          "القاعدة الذهبية في الكورس: دايماً بلّغ عند أعلى درجة يدعمها دليلك فقط، وماتقفزش للاستنتاجات بدون دليل."
        ],
        whyOthersWrong: "الاختيارات B و C و D كلها تحتوي على واحدة أو أكتر من درجات الاستنتاج غير القابلة للملاحظة المباشرة (State, Trait, Intent)."
      }
    },
    {
      num: 13,
      questionEn: "How do interfaces usually obtain the user's intent?",
      options: {
        A: "By asking a trained classifier for the user's state",
        B: "By measuring it directly with a camera",
        C: "By inferring it from facial expression",
        D: "By convention, for example a wake word or a button"
      },
      answer: "D",
      hintAr: "السؤال بيسأل إزاي الواجهات العادية بتعرف نية المستخدم وقصده. بما إن النية حالة داخلية ما بتتقاسش مباشرة، فكّر هل الواجهة بتقرأ أفكاره ولا بتستنتجها بفرضيات من سلوكه أو بتسأله بأمر صريح وتأكيد؟",
      whyEn: "Intent is the hardest rung to infer, so most interfaces let the user state it with an agreed action.",
      explanationAr: {
        summary: "النية أو القصد (Intent) هي أصعب درجة ممكن النظام يخمنها، عشان كده معظم الواجهات بتحصل عليها بالاتفاق الصريح (By convention)، زي كلمة تنبيه (Wake word مثل 'يا سيري') أو ضغطة زرار أو إيماءة متفق عليها.",
        details: [
          "بدل ما النظام يحاول يقرأ أفكار المستخدم ويعرف هل هو قاصد يقلب السلايد ولا بيحرك إيده وهو بيتكلم، بنعمل 'اتفاق' واضح بين المستخدم والنظام.",
          "بكده بنحوّل مشكلة استنتاج Intent (صعبة جداً ومليئة بالأخطاء) إلى مشكلة التعرف على أمر واضح (What task) دقتها قابلة للقياس."
        ],
        whyOthersWrong: "النية لا يمكن قياسها مباشرة بالكاميرا (B)، واستنتاجها من الحالة (A) أو تعبيرات الوجه (C) غير موثوق وبيعمل أخطاء كتير."
      }
    },
    {
      num: 14,
      questionEn: "A system measures head orientation to decide whether a user is paying attention. What is still assumed?",
      options: {
        A: "That facing the screen means attending to it",
        B: "That the camera delivers pixel values",
        C: "That the head can be found in the frame",
        D: "Nothing; attention is measured directly"
      },
      answer: "A",
      hintAr: "النظام بيقيس اتجاه الراس بس، وبناءً عليه بيحكم هل المستخدم منتبه ولا لأ. إيه الافتراض غير المضمون اللي النظام بانيه هنا؟ (هل دايماً الشخص اللي راسه ناحية الشاشة بيبقى فعلاً مركز ومنتبه، أو العكس؟)",
      whyEn: "Head orientation is measured; attention is inferred from it. The step from one to the other is an assumption with its own error.",
      explanationAr: {
        summary: "لما النظام يقيس اتجاه الرأس ليقرر هل المستخدم منتبه (Paying attention) أم لا، فهو بيفترض افتراضاً إضافياً وهو أن النظر نحو الشاشة يعني الانتباه لها فعلاً!",
        details: [
          "اتجاه الرأس هو Cue (مؤشر مقاس)، بينما الانتباه هو State (حالة ذهنية داخلية).",
          "الانتقال من درجة Cue إلى درجة State مش مجاني — ممكن شخص يكون باصص للشاشة وسرحان تماماً، أو بيبص في النوتة بتاعته وهو منتبه جداً.",
          "الافتراض ده ليه نسبة خطأ خاصة بيه لازم تتحط في الحسبان."
        ],
        whyOthersWrong: "B و C مجرد خطوات تقنية في المراحل الأولى، و D غلط تماماً لأن الانتباه لا يُقاس مباشرة أبداً."
      }
    },
    {
      num: 15,
      questionEn: "A system has three steps, each correct 90% of the time, failing independently. What is the end-to-end accuracy?",
      options: {
        A: "0.27",
        B: "0.73",
        C: "0.81",
        D: "0.90"
      },
      answer: "B",
      hintAr: "مسألة حسابية: عندك 3 مراحل ورا بعض، كل مرحلة دقتها `0.90` وبتفشل بشكل مستقل. عشان النظام كله ينجح لازم التلات مراحل ينجحوا سوا — طبّق قانون حاصل الضرب `p1 × p2 × p3` وحوّل الناتج لنسبة مئوية.",
      whyEn: "0.9 × 0.9 × 0.9 = 0.729. Errors multiply along a chain.",
      explanationAr: {
        summary: "لما يكون النظام عبارة عن سلسلة خطوات مستقلة، الدقة الكلية (End-to-end accuracy) بتساوي حاصل ضرب دقة كل خطوة في التانية: 0.9 × 0.9 × 0.9 = 0.729، أي بالتقريب 0.73 (73%).",
        details: [
          "الخطوة الأولى صح بنسبة 0.9، والتانية 0.9، والتالتة 0.9.",
          "عشان النظام كله ينجح لازم التلاتة ينجحوا مع بعض: 0.9 × 0.9 × 0.9 = 0.729 ≈ 0.73.",
          "الدرس المهم: حتى لو كل خطوة لوحدها شكلها ممتازة (90%)، السلسلة الطويلة بتوقّع الدقة الكلية بسرعة!"
        ],
        whyOthersWrong: "0.90 (D) هي دقة خطوة واحدة فقط، 0.81 (C) هي ضرب خطوتين بس (0.9×0.9)، و 0.27 (A) هي نسبة الخطأ (1 - 0.73) مش نسبة الدقة!"
      }
    },
    {
      num: 16,
      questionEn: "A chain has three steps with accuracies 0.95, 0.90 and 0.80. Which change gives the highest end-to-end accuracy?",
      options: {
        A: "Replace the third step by a button that works 99% of the time",
        B: "Raise the second step from 0.90 to 0.95",
        C: "Raise the first step from 0.95 to 0.99",
        D: "Raise the third step from 0.80 to 0.85"
      },
      answer: "A",
      hintAr: "مسألة مقارنة في سلسلة مراحل دقتها `0.95` و `0.90` و `0.80`. الدقة الكلية هي حاصل ضربهم؛ فكّر رياضياً أو جرّب تحسب: لو زوّدت نفس المقدار على مرحلة واحدة، تحسين أنهي مرحلة (الأقوى ولا الأضعف) هيدي أكبر قفزة في حاصل الضرب؟",
      whyEn: "0.95 × 0.90 × 0.99 = 0.85, against 0.71, 0.72 and 0.73 for the other changes. Removing the weakest step helps most.",
      explanationAr: {
        summary: "استبدال أضعف خطوة في السلسلة (0.80) بزرار دقته 0.99 بيرفع الدقة الكلية إلى 0.85 (85%)، وده أكبر تحسّن بفارق ضخم عن أي خيار تاني.",
        details: [
          "الدقة الأصلية: 0.95 × 0.90 × 0.80 = 0.684.",
          "الاختيار A: 0.95 × 0.90 × 0.99 = 0.846 ≈ 0.85 (الأعلى بفارق كبير!).",
          "الاختيار B: 0.95 × 0.95 × 0.80 = 0.722.",
          "الاختيار C: 0.99 × 0.90 × 0.80 = 0.713.",
          "الاختيار D: 0.95 × 0.90 × 0.85 = 0.727.",
          "القاعدة الذهبية: دايماً اصلح أو استبدل أضعف حلقة في السلسلة الأول (Bottleneck)."
        ],
        whyOthersWrong: "تحسين أي خطوة قوية أصلاً بيدّي زيادة بسيطة جداً (من 0.68 لـ 0.71 أو 0.72) لأن أضعف خطوة (0.80) لسه بتشد النتيجة لتحت."
      }
    },
    {
      num: 17,
      questionEn: "In Activity 1 the presence decision changes only after 15 equal frames in a row. At 30 frames per second, what is the shortest delay before the screen reacts?",
      options: {
        A: "0.15 s",
        B: "0.5 s",
        C: "2 s",
        D: "15 s"
      },
      answer: "B",
      hintAr: "النظام محتاج يستنى `15` فريم متتاليين قبل ما يغيّر قراره، والكاميرا شغالة بمعدل `30` فريم في الثانية. عشان تحسب أقل زمن تأخير بالثانية، اقسم عدد الفريمات المطلوبة على معدل الفريمات في الثانية (`frames ÷ fps`).",
      whyEn: "15 frames ÷ 30 frames per second = 0.5 s. The hold buys stability with delay.",
      explanationAr: {
        summary: "بما أن الكاميرا بتصوّر 30 إطار في الثانية، والنظام مستني 15 إطار متتالي بنفس القرار قبل ما يغيّر حالته، يبقى أقل تأخير زمني = 15 ÷ 30 = 0.5 ثانية (نصف ثانية).",
        details: [
          "القانون: الزمن (بالثواني) = عدد الإطارات ÷ معدل الإطارات في الثانية (fps).",
          "الحساب: 15 ÷ 30 = 0.5 ثانية.",
          "القاعدة الهندسية: الانتظار لعدة إطارات متتالية (Hold / Persistence) بيشتري استقرار ويمنع التذبذب، لكن ثمنه دايماً هو إضافة تأخير (Delay)."
        ],
        whyOthersWrong: "0.15 ثانية و 15 ثانية ناتجين عن لخبطة في القسمة، و 2 ثانية ناتجة عن قسمة 30 ÷ 15 بالعكس."
      }
    },
    {
      num: 18,
      questionEn: "In Activity 1 a tilted face is reported as \"nobody\". Where in the loop is the error?",
      options: {
        A: "In the act stage: the screen draws the box in the wrong place",
        B: "In the represent stage: the face model covers only upright frontal faces",
        C: "In the sense stage: the camera delivers wrong pixels",
        D: "Nowhere: a tilted face is not a person"
      },
      answer: "B",
      hintAr: "الكاميرا صوّرت الشخص عادي (يعني الإشارة دخلت)، لكن عشان وشه مايل، النظام ما عرفش يطلع وجود وجه واعتبر إن مفيش حد. فكّر الغلط حصل في مرحلة الاستشعار ولا التمثيل ولا الاستنتاج ولا التنفيذ؟",
      whyEn: "The pixels are correct. The detector that turns them into face boxes was trained on upright faces only.",
      explanationAr: {
        summary: "الخطأ هنا في مرحلة التمثيل (Represent stage)، لأن الكاميرا صوّرت البكسلات صح عادي، لكن نموذج اكتشاف الوجه (Face detector) اللي بيحوّل الصورة لمربعات وجوه متدرّب فقط على الوجوه المستقيمة المواجهة للكاميرا (Upright frontal faces).",
        details: [
          "مرحلة Sense سليمة تماماً: الضوء والبكسلات موجودين صح في الصورة.",
          "مرحلة Represent هي المسؤولة عن استخراج مربع الوجه من الصورة، ولما الوجه مال ما قدرتش تتعرف عليه فأرجعت قائمة فاضية.",
          "نتيجة كده مرحلة Infer قالت 'مفيش حد' بناءً على التمثيل الناقص اللي وصلها."
        ],
        whyOthersWrong: "الكاميرا مش بتغلط في البكسلات لما تميل راسك (C غلط)، ومرحلة Act مجرد بترسم النتيجة اللي جتلها (A غلط)، و D طبعاً غير منطقي."
      }
    },
    {
      num: 19,
      questionEn: "\"Keep 21 hand points in place of the video, when that is enough.\" Which recording rule is this?",
      options: {
        A: "Store and delete",
        B: "Mind the others",
        C: "Ask first",
        D: "Record less"
      },
      answer: "D",
      hintAr: "القواعد الأخلاقية الأربعة للتسجيل في الكورس بتغطي الاستئذان، وحماية الموجودين، وحذف البيانات، وتقليل حجم وحساسية البيانات المسجلة. الاحتفاظ بـ 21 نقطة بس بدل الفيديو الكامل بيطبّق أنهي قاعدة منهم؟",
      whyEn: "Keep the smallest data that answers the question.",
      explanationAr: {
        summary: "الاحتفاظ بـ 21 نقطة لليد بدل حفظ الفيديو الكامل هو تطبيق مباشر لقاعدة التسجيل Record less (سجّل أقل قدر ممكن من البيانات).",
        details: [
          "قواعد التسجيل الأخلاقية الأربع في الكورس هي:",
          "1) Ask first: استأذن الناس وعرّفهم قبل التسجيل.",
          "2) Record less: احتفظ بأصغر وأقل تمثيل للبيانات يجاوب على سؤالك فقط (زي 21 نقطة بدل فيديو يكشف الوجه والغرفة).",
          "3) Mind the others: احترم خصوصية المارة والناس اللي في الخلفية.",
          "4) Store and delete: احفظ البيانات بأمان وامسحها أول ما تخلص منها."
        ],
        whyOthersWrong: "Ask first خاصة بالموافقة، Mind the others خاصة بالناس التانية في الخلفية، و Store and delete خاصة بالحفظ والحذف بعد الاستخدام."
      }
    },
    {
      num: 20,
      questionEn: "By which lecture must the project have a first prototype that runs from start to end?",
      options: {
        A: "Lecture 9",
        B: "Lecture 3",
        C: "Lecture 12",
        D: "Lecture 6"
      },
      answer: "D",
      hintAr: "السؤال عن الجدول الزمني لمشروع الكورس في المحاضرة الأولى: إمتى المفروض يكون عندك أول نموذج مبدئي (`prototype`) شغال من أول مرحلة لآخر مرحلة؟ افتكر ترتيب مواعيد المشروع (اختيار المهمة ← أول نموذج شغال ← التقييم ← العرض النهائي).",
      whyEn: "Task chosen by lecture 3, first prototype by lecture 6, evaluation in lectures 9–11, presentation in lecture 12.",
      explanationAr: {
        summary: "حسب الجدول الزمني لمشروع المادة، لازم يكون عندك أول نموذج أولي شغال من البداية للنهاية (First end-to-end prototype) بحلول المحاضرة 6 (Lecture 6).",
        details: [
          "خريطة مواعيد المشروع المهمة للحفظ:",
          "المحاضرة 3: اختيار المهمة (Task chosen).",
          "المحاضرة 6: أول نموذج أولي شغال بالكامل من الاستشعار للفعل (First prototype).",
          "المحاضرات 9–11: التقييم والاختبار (Evaluation).",
          "المحاضرة 12: العرض النهائي (Presentation)."
        ],
        whyOthersWrong: "المحاضرة 3 لاختيار الفكرة فقط، والمحاضرة 9 بداية مرحلة التقييم، والمحاضرة 12 هي العرض النهائي."
      }
    }
  ],
  problems: [
    {
      id: "1.1",
      titleEn: "Errors along a chain",
      titleAr: "حساب تراكم الأخطاء عبر سلسلة خطوات",
      introEn: "A gesture presenter works in four steps that fail independently:",
      dataBlock: {
        type: "table",
        headers: ["Step", "Accuracy"],
        rows: [
          ["person found in the frame", "0.98"],
          ["hand keypoints correct", "0.93"],
          ["gesture classified correctly", "0.90"],
          ["\"the presenter meant it\"", "0.85"]
        ]
      },
      postIntroEn: "The presenter gives 60 commands in one lecture.",
      parts: [
        {
          label: "a",
          questionEn: "Compute the end-to-end accuracy and the expected number of wrong commands in one lecture.",
          directSolutionEn: "0.98 × 0.93 × 0.90 × 0.85 = 0.697 (about 0.70). Wrong commands: 60 × (1 − 0.70) ≈ 18 per lecture.",
          explanationAr: "عشان الأمر ينجح من أوله لآخره، لازم الأربع خطوات المستقلة تنجح مع بعض، فبنضرب دقة كل خطوة في اللي بعدها:\n0.98 × 0.93 × 0.90 × 0.85 = 0.697 ≈ 0.70 (يعني 70% بس!).\nوبالتالي نسبة الأوامر الغلط هي المكمّل: 1 − 0.70 = 0.30 (يعني 30%).\nبما إن المحاضر بيدّي 60 أمر في المحاضرة، يبقى العدد المتوقع للأوامر الغلط = 60 × 0.30 ≈ 18 أمر غلط في المحاضرة الواحدة! (ولو استخدمت 0.697 بدقة هتطلع 60 × 0.303 ≈ 18.2)."
        },
        {
          label: "b",
          questionEn: "The gesture classifier is improved from 0.90 to 0.97. Compute the new end-to-end accuracy.",
          directSolutionEn: "0.98 × 0.93 × 0.97 × 0.85 = 0.751 (about 0.75).",
          explanationAr: "هنا بدلنا دقة المصنّف (الخطوة التالتة) من 0.90 إلى 0.97، وسبنا باقي الخطوات زي ما هي:\n0.98 × 0.93 × 0.97 × 0.85 = 0.751 ≈ 0.75 (يعني 75%).\nلاحظ إننا بذلنا مجهود كبير نرفع المصنّف 7% كاملين، بس الدقة الكلية زادت 5% بس لأن الخطوة الرابعة لسه ضعيفة (0.85)."
        },
        {
          label: "c",
          questionEn: "Instead, the last step is replaced: the presenter shows an open palm for one second to confirm, and this works 99% of the time. Compute the new end-to-end accuracy and the expected number of wrong commands.",
          directSolutionEn: "0.98 × 0.93 × 0.90 × 0.99 = 0.812 (about 0.81). Wrong commands: 60 × 0.19 ≈ 11 per lecture.",
          explanationAr: "هنا رجعنا المصنّف لأصله (0.90)، لكن استبدلنا أضعف خطوة وهي استنتاج النية (0.85) بتأكيد صريح بالاتفاق (فتح الكف لمدة ثانية) دقته 0.99:\n0.98 × 0.93 × 0.90 × 0.99 = 0.812 ≈ 0.81 (يعني 81%).\nنسبة الأخطاء الجديدة = 1 − 0.81 = 0.19.\nعدد الأوامر الغلط المتوقع = 60 × 0.19 ≈ 11 أمر غلط في المحاضرة (بدل 18!)."
        },
        {
          label: "d",
          questionEn: "Which of the two changes would you make first, and why?",
          directSolutionEn: "The confirmation. It replaces the weakest step (0.85), so it raises the product more than a large improvement of a stronger step, and it costs no new model.",
          explanationAr: "نختار تغيير (c) وهو إضافة التأكيد (Confirmation) أولاً لسببين أقوى من بعض:\n1) رياضياً: لأنه بيصلّح أضعف حلقة في السلسلة (0.85 → 0.99)، فرفع الدقة الكلية من 70% إلى 81% وقلّل الأخطاء من 18 إلى 11، وده أكبر بكتير من تحسين المصنّف اللي وصلها لـ 75% بس.\n2) عملياً: مش محتاج تدريب موديل ذكاء اصطناعي جديد ولا داتا جديدة — ده مجرد تعديل تصميم ذكي في الواجهة (تحويل Intent إلى Convention)."
        }
      ],
      quickSummaryEn: "0.70 and about 18 wrong commands; 0.75 with the better classifier; 0.81 and about 11 wrong commands with the confirmation.",
      overallTakeawayAr: "في أي سلسلة مراحل مستقلة، الدقة الكلية = حاصل ضرب دقات المراحل، ودايماً إصلاح أضعف مرحلة (خاصة استنتاج النية بتحويلها لاتفاق واضح) بيجيب أكبر مكسب بأقل تكلفة."
    },
    {
      id: "1.2",
      titleEn: "Placing statements on the ladder",
      titleAr: "تصنيف العبارات على سلم الاستنتاج",
      introEn: "A voice assistant writes these six statements in its log:",
      dataBlock: {
        type: "code",
        content: "1. \"The microphone delivered 16 000 samples in the last second.\"\n2. \"The speaker's pitch is 180 Hz, ±5 Hz.\"\n3. \"The user nodded twice while the question was asked.\"\n4. \"The user is frustrated.\"\n5. \"The user is an impatient person.\"\n6. \"The user wants the answer to be repeated.\""
      },
      parts: [
        {
          label: "a",
          questionEn: "Place each statement on the ladder: measurement, cue, behaviour, state, trait or intent.",
          directSolutionEn: "1 measurement (raw samples from the hardware). 2 cue (a quantity with a unit and an error). 3 behaviour (an action built from several cues over a few seconds). 4 state. 5 trait. 6 intent.",
          explanationAr: "تعال نصنّف كل جملة من أسفل السلم لأعلاه:\n1) Measurement (قياس خام): عدد العينات اللي طلعها الميكروفون مباشرة من الهاردوير (16000 عينة).\n2) Cue (مؤشر): كمية محسوبة ليها وحدة وهامش خطأ (تردد الصوت 180 هرتز ± 5 هرتز).\n3) Behaviour (سلوك): حركة أو فعل ظاهر بيحصل على مدار ثواني ومبني من عدة مؤشرات (هزّ الرأس مرتين).\n4) State (حالة مؤقتة): شعور أو وضع داخلي مؤقت (المستخدم محبط الآن).\n5) Trait (سمة شخصية دائمة): حكم على شخصية الإنسان ككل (شخص غير صبور بطبعه).\n6) Intent (نية / قصد): إيه الفعل اللي المستخدم عاوز النظام يعمله (يريد إعادة الإجابة)."
        },
        {
          label: "b",
          questionEn: "Which statements are observations and which are inferences?",
          directSolutionEn: "Observations: 1, 2 and 3. Inferences: 4, 5 and 6. They need extra evidence, and 5 is the hardest to support and the most sensitive.",
          explanationAr: "العبارات 1 و 2 و 3 هي ملاحظات (Observations) يمكن التحقق منها من الإشارة مباشرة.\nأما العبارات 4 و 5 و 6 فهي استنتاجات (Inferences) غير مقاسة مباشرة وتحتاج أدلة إضافية، وخلي بالك إن رقم 5 (Trait - الحكم على شخصية الإنسان إنه غير صبور) هي أصعب واحدة في إثباتها وأكثرها حساسية وأخلاقياً خطيرة."
        },
        {
          label: "c",
          questionEn: "The assistant should repeat the answer only when the user wants it. Suggest a way to obtain statement 6 by convention instead of by inference.",
          directSolutionEn: "Let the user say a fixed phrase such as \"say again\", or press a button. The system then only has to recognize a command, which is a what task with a measurable error, not infer a wish.",
          explanationAr: "بدل ما المساعد يحاول يخمّن من نبرة الصوت أو هزّة الرأس إن المستخدم عايز يعيد الإجابة (Inference)، بنحصل عليها بالاتفاق (Convention): نخلي المستخدم يقول جملة ثابتة زي \"say again\" أو \"عيد تاني\" أو يضغط على زرار إعادة.\nبكده حولنا المشكلة من تخمين رغبة داخلية لمهمة تصنيف أمر (What task) نقدر نقيس دقتها ونضمنها بسهولة."
        }
      ],
      quickSummaryEn: "1 measurement, 2 cue, 3 behaviour, 4 state, 5 trait, 6 intent; obtain 6 with a fixed phrase or a button.",
      overallTakeawayAr: "احفظ ترتيب درجات السلم الستة بالترتيب: أول 3 ملاحظات (Measurement → Cue → Behaviour) وآخر 3 استنتاجات (State → Trait → Intent)، ودايماً استبدل استنتاج Intent باتفاق صريح (Convention)."
    },
    {
      id: "1.3",
      titleEn: "Designing a room-occupancy system",
      titleAr: "تصميم نظام لكشف إشغال قاعة محاضرات",
      introEn: "A university wants the projector of a lecture hall to switch off when the hall has been empty for a while. A camera on the ceiling delivers 10 frames per second. A person detector runs on every frame.",
      parts: [
        {
          label: "a",
          questionEn: "Describe the four stages of this system. For each stage give its concrete output.",
          directSolutionEn: "Sense: one camera frame (pixel values) ten times per second. Represent: a list of person boxes, or simply the number of people found in the frame. Infer: \"the hall is empty\" when no person was found for 5 minutes. Act: switch the projector off, and show a warning one minute before.",
          explanationAr: "بنقسّم النظام للأربع مراحل القياسية مع تحديد المخرج الملموس لكل مرحلة:\n• Sense (الاستشعار): صورة واحدة من كاميرا السقف (قيم البكسلات) بمعدل 10 مرات في الثانية.\n• Represent (التمثيل): قائمة بمربعات الأشخاص المكتشفين في الإطار، أو ببساطة رقم واحد يمثل عدد الأشخاص في الصورة.\n• Infer (الاستنتاج): استنتاج أن \"القاعة فارغة\" فقط عندما يظل عدد الأشخاص = 0 لمدة 5 دقائق متواصلة.\n• Act (الفعل): إطفاء البروجكتور، ومن الذكاء في التصميم عرض رسالة تحذير قبل الإطفاء بدقيقة عشان لو حد موجود يلحق يتحرك."
        },
        {
          label: "b",
          questionEn: "Which of the four questions (who, what, where, when) does the system answer? Name a measure you would use to test it.",
          directSolutionEn: "Who, in its simplest form: a count (is anyone there?). Test it with the count error, or with the number of wrong switch-offs per week and the delay after the last person leaves.",
          explanationAr: "النظام بيجاوب على سؤال Who (مَن) في أبسط صوره، وهو مجرد العدد أو الوجود (هل يوجد أي شخص في القاعة أم لا؟).\nللاختبار والتقييم: نقدر نقيس خطأ العدّ (Count error)، والأهم عملياً نقيس مقياسين بيحس بيهم المستخدم: عدد مرات الإطفاء الخاطئ في الأسبوع والناس لسه موجودة (False switch-offs per week)، ومدة التأخير بعد خروج آخر شخص."
        },
        {
          label: "c",
          questionEn: "The rule is: switch off after 5 minutes in which no person was found. Explain what the 5-minute wait protects against and what it costs.",
          directSolutionEn: "A single frame can miss a person who is bent over a desk or hidden behind another person. Waiting 5 minutes means that one or a few missed frames never switch the projector off while people are still there. The cost is delay: the projector stays on for 5 more minutes after the hall is really empty.",
          explanationAr: "فايدة الانتظار 5 دقائق (الحماية): ممكن كاشف الأشخاص يغلط في إطار واحد أو شوية إطارات لو الطالب موطّي على المكتب أو مستخبي ورا عمود أو طالب تاني. فانتظار 5 دقائق كاملة بصفر أشخاص بيضمن إن غلطة لحظية عمرها ما تطفي البروجكتور والمحاضرة شغالة!\nتكلفة الانتظار: التأخير واستهلاك كهرباء زيادة لمدة 5 دقائق بعد ما آخر شخص يخرج فعلياً من القاعة — ودي تكلفة رخيصة جداً مقارنة بإزعاج إطفاء البروجكتور أثناء الشرح."
        },
        {
          label: "d",
          questionEn: "Apply two of the four recording rules to this system and say what they mean here.",
          directSolutionEn: "Record less: the system needs only the number of people, so it should not store any video; it can discard each frame after counting. Ask first (or inform): people in the hall must be told that a camera counts them, for example with a sign at the door.",
          explanationAr: "نطبّق قاعدتين من قواعد الخصوصية والتسجيل هنا:\n1) Record less (سجّل أقل): النظام مش محتاج غير رقم (عدد الأشخاص)، فممنوع تماماً يخزّن أي فيديو أو صور — يمسح كل إطار في نفس اللحظة بعد ما يعدّ الأشخاص.\n2) Ask first / Inform (أعلم الناس واستأذنهم): لازم أي حد داخل القاعة يعرف إن في كاميرا في السقف بتعدّ الحضور عشان البروجكتور، وده مثلاً بوضع لافتة واضحة على باب القاعة."
        }
      ],
      quickSummaryEn: "A count-based presence system; the 5-minute hold trades a later switch-off for no wrong switch-offs; store counts, not video.",
      overallTakeawayAr: "في تصميم أي نظام إدراكي: حدد الـ 4 مراحل ومخرج كل مرحلة، اختار مقياس يناسب طبيعة السؤال، وازن بين الأمان والتأخير (Trade-off)، والتزم بقاعدة Record less لحماية الخصوصية."
    }
  ]
});
