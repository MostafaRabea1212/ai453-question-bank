window.AI453_LECTURES.push({
  id: 8,
  number: 8,
  titleEn: "Motion Sensors and Signals from the Body",
  titleAr: "حساسات الحركة وإشارات الجسم الحيوية",
  subtitleAr: "مقياس التسارع والجيروسكوب، المقدار الكلي، عدّ الخطوات، وإشارات الجسم",
  mcqs: [
    {
      num: 1,
      questionEn: "What does an accelerometer measure?",
      options: {
        A: "Gravity plus the linear acceleration of the device",
        B: "The direction of the magnetic field",
        C: "The rate of rotation about each axis",
        D: "Only the movement of the device, without gravity"
      },
      answer: "A",
      hintAr: "حساس التسارع (`accelerometer`) بيقيس التسارع الخطي على التلات محاور — بس افتكر حاجة مهمة جداً: حتى والجهاز ثابت تماماً، في قوة دايماً بيقيسها الحساس! إيه هما الحاجتين اللي بيقيس مجموعهم؟",
      whyEn: "That is why a phone lying still reads about 1 g: it measures gravity.",
      explanationAr: {
        summary: "مقياس التسارع (Accelerometer) بيقيس حاجتين مجموعين مع بعض: الجاذبية الأرضية (Gravity) + التسارع الخطي لحركة الجهاز (Linear acceleration).",
        details: [
          "عشان كده الموبايل وهو ساكن تماماً على الترابيزة مش بيقرأ صفر، بل بيقرأ حوالي 1 g (اللي هي عجلة الجاذبية الأرضية 9.81 m/s²)."
        ],
        whyOthersWrong: "اتجاه المجال المغناطيسي (B) ده شغل الماجنتوميتر (Magnetometer)، ومعدل الدوران (C) ده شغل الجيروسكوب (Gyroscope)، و D غلط لأنه بيقيس الجاذبية دايماً."
      }
    },
    {
      num: 2,
      questionEn: "A phone lies still on a table. What is the magnitude √(x² + y² + z²) of its accelerometer reading?",
      options: {
        A: "About 0 g",
        B: "About 1 g, whatever its orientation",
        C: "It depends on which side is up",
        D: "About 9.81 g"
      },
      answer: "B",
      hintAr: "الموبايل ثابت تماماً على الترابيزة يعني مفيش تسارع حركة، لكن الجاذبية الأرضية شغالة عليه دايماً! مقدار قراءة حساس التسارع وهو ثابت بيساوي كام بوحدة `g`؟",
      whyEn: "At rest the sensor measures only gravity, and the length of that vector does not depend on how the phone lies.",
      explanationAr: {
        summary: "لما الموبايل يكون ساكن على الترابيزة، الحساس بيقيس الجاذبية فقط. ومقدار متجه الجاذبية (طول المتجه √(x² + y² + z²)) بيساوي دايماً حوالي 1 g مهما كان اتجاه الموبايل (مقلوب، مايل، على جنبه)!",
        details: [
          "المقدار (Magnitude) هو طول المتجه، فميلان الموبايل بيغيّر قيم x و y و z لوحدهم بس مجموع مربعاتهم تحت الجذر يفضل دايماً 1 g.",
          "خلي بالك من الفخ في الاختيار D: القيمة هي 9.81 m/s² واللي تساوي 1 g — مش 9.81 g!"
        ],
        whyOthersWrong: "0 g (A) غلط بسبب وجود الجاذبية، و C غلط لأن الطول لا يعتمد على الاتجاه، و 9.81 g (D) خطأ في الوحدة (9.81 بالمتر/ث² مش بالـ g)."
      }
    },
    {
      num: 3,
      questionEn: "What is the main weakness of a gyroscope?",
      options: {
        A: "It measures gravity together with movement",
        B: "A small bias adds up when the rate is integrated, so the angle drifts",
        C: "It cannot measure fast rotations",
        D: "It is disturbed by steel and cables"
      },
      answer: "B",
      hintAr: "الجيروسكوب (`gyroscope`) بيقيس «معدل» الدوران، وعشان تجيب الزاوية لازم تجمع القراءات مع الوقت. أي خطأ بسيط بيتراكم تدريجياً مع الزمن — الظاهرة دي اسمها إيه؟",
      whyEn: "The gyroscope measures the rate of turning; adding up a small constant error over time gives drift.",
      explanationAr: {
        summary: "الجيروسكوب (Gyroscope) بيقيس سرعة/معدل الدوران مش الزاوية مباشرة. فعشان نحسب الزاوية بنعمل تكامل (تجميع) للسرعة عبر الزمن — ونقطة ضعفه الأساسية هي الانجراف (Drift): أي خطأ ثابت صغير جداً (Bias) بيتراكم مع التجميع فيخلي الزاوية تنحرف وتبعد عن الحقيقة مع الوقت!",
        details: [
          "مقارنة سريعة لنقاط ضعف الحساسات الثلاثة في وحدة IMU:",
          "Accelerometer: بيخلط الجاذبية مع الحركة.",
          "Gyroscope: بيحصل له Drift مع الزمن بسبب تكامل الـ Bias.",
          "Magnetometer: بيتأثر بالحديد والمواتير والكابلات جوه المباني."
        ],
        whyOthersWrong: "A ده مقياس التسارع، و D ده الماجنتوميتر، و C غلط لأن الجيروسكوب ممتاز في قياس الدورانات السريعة."
      }
    },
    {
      num: 4,
      questionEn: "Why is a magnetometer a poor compass inside a building?",
      options: {
        A: "It needs a GPS signal",
        B: "Steel, motors and cables disturb the magnetic field",
        C: "It measures acceleration instead",
        D: "It only works when the device moves"
      },
      answer: "B",
      hintAr: "المغناطيسومتر بيقيس المجال المغناطيسي للأرض عشان يحدد الشمال، بس جوه المباني بيكون فيه حديد تسليح وهياكل معدنية وأسلاك وأجهزة كهربائية بتعمل إيه في المجال المغناطيسي؟",
      whyEn: "Outdoors it gives a heading; indoors the local field is distorted.",
      explanationAr: {
        summary: "البوصلة المغناطيسية (Magnetometer) بتشتغل كويس في الأماكن المفتوحة بره، لكن جوه المباني الحديد المسلح والمواتير (زي الأسانسير والتكييف) وكابلات الكهرباء بيشوّهوا المجال المغناطيسي المحلي فالبوصلة بتشاور غلط!",
        details: [
          "المجال المغناطيسي للأرض ضعيف نسبياً، فأي معدن أو تيار كهربائي قريب بيغلبه ويشوّهه."
        ],
        whyOthersWrong: "الماجنتوميتر مش محتاج GPS (A)، ومش بيقيس تسارع (C)، وبيشتغل والجهاز ساكن عادي (D)."
      }
    },
    {
      num: 5,
      questionEn: "An accelerometer reads (0.6, 0.0, 0.8) g. What is its magnitude?",
      options: {
        A: "0.48 g",
        B: "0.7 g",
        C: "1.0 g",
        D: "1.4 g"
      },
      answer: "C",
      hintAr: "طبّق قانون المقدار (المعيار الإقليدي): `√(0.6² + 0.0² + 0.8²)`. احسب مربعات القيم واجمعها وخد الجذر التربيعي.",
      whyEn: "√(0.36 + 0 + 0.64) = √1.00 = 1.0 g.",
      explanationAr: {
        summary: "المقدار = √(x² + y² + z²) = √(0.6² + 0.0² + 0.8²) = √(0.36 + 0 + 0.64) = √1.00 = 1.0 g.",
        details: [
          "نفس مثلث فيثاغورس الشهير (6, 8, 10) بس مقسوم على 10: (0.6, 0.8, 1.0)!",
          "والنتيجة 1.0 g بتقولنا إن الجهاز هنا على الأرجح ساكن ومايل بزاوية."
        ],
        whyOthersWrong: "1.4 g (D) ده مجموعهم بدون تربيع وجذر (0.6 + 0.8)، و 0.48 (A) حاصل ضربهم، و 0.7 (B) متوسطهم."
      }
    },
    {
      num: 6,
      questionEn: "What do features of the magnitude gain and lose, compared with per-axis features?",
      options: {
        A: "They are more accurate in every task",
        B: "They tell which way the device points, but change when it is turned",
        C: "They remove gravity from the signal",
        D: "They survive a phone turned in the pocket, but cannot tell which way the device points"
      },
      answer: "D",
      hintAr: "لما تحسب المقدار الكلي `√(x² + y² + z²)` بدل ما تتعامل مع `x` و `y` و `z` منفصلين، القيمة ما بتتأثرش بلفّة الموبايل — بس في المقابل بتخسر معلومة إيه؟",
      whyEn: "The magnitude is the length of the vector; its direction is gone.",
      explanationAr: {
        summary: "خصائص المقدار الكلي (Magnitude) بتكسب ميزة إنها بتنجو لو الموبايل لفّ أو اتقلب في الجيب (Orientation invariant)، لكنها بتخسر معلومة الاتجاه فمش بتعرف الجهاز باصص فين (مثلاً صعب تفرّق بيها بين القعود والنوم أو الوقوف لوحدها)!",
        details: [
          "المكسب: ثبات تام ضد دوران الجهاز في الجيب.",
          "الخسارة: فقدان الاتجاه (Direction is gone)، فالأنشطة اللي الفرق بينها في وضعية الجسم (زي الجلوس مقابل الاستلقاء) بتبقى أصعب."
        ],
        whyOthersWrong: "ليست أدق في كل المهام (A — هي أقل من per-axis لما الموبايل يكون ثابت الاتجاه)، و B يصف خصائص المحاور المنفصلة مش المقدار، والمقدار لسه فيه الجاذبية 1 g (C غلط)."
      }
    },
    {
      num: 7,
      questionEn: "In Activity 8, how was the walking threshold of 0.084 g chosen?",
      options: {
        A: "Halfway between the two classes in the test people",
        B: "As the average spread of all windows",
        C: "Halfway between the largest standing spread and the smallest walking spread in the training people",
        D: "By trying values until the test score was 100%"
      },
      answer: "C",
      hintAr: "انتبه لنقطتين: أولاً لازم العتبة تتحسب من بيانات «التدريب» بس (مش الاختبار عشان منع التسريب)، وثانياً افتكر إزاي بنحدد نقطة الفصل بين فئة الوقوف وفئة المشي بناءً على حدود تشتت كل فئة.",
      whyEn: "Choosing it from the test people would be tuning on the test set.",
      explanationAr: {
        summary: "عتبة التفرقة بين الوقوف والمشي (0.084 g) في النشاط الثامن اتحددت بأنها نقطة المنتصف بين أكبر تشتت (Spread) لنافذة وقوف وأصغر تشتت لنافذة مشي في أشخاص التدريب فقط (Training people)!",
        details: [
          "Threshold = (max_standing_train + min_walking_train) ÷ 2.",
          "الأهم هنا: تُحسب من أشخاص التدريب فقط (Training) وممنوع تلمس أشخاص الاختبار (Test)!"
        ],
        whyOthersWrong: "A و D فيهم تسريب وغش بالتضبيط على مجموعة الاختبار (Tuning on test set)، و B مش بيضمن الفصل الصحيح بين حدود الفئتين."
      }
    },
    {
      num: 8,
      questionEn: "A window of the stream contains 1.5 s of standing and 1 s of walking. What does the lecture recommend?",
      options: {
        A: "Keep it with both labels",
        B: "Split it into two windows of different lengths",
        C: "Give it the majority label or drop it, and state which rule was used",
        D: "Always give it the label \"walking\""
      },
      answer: "C",
      hintAr: "دي نافذة انتقالية مختلطة فيها نشاطين مختلفين سوا (وقوف ومشي). افتكر توصية المحاضرة بخصوص النوافذ المختلطة دي في التدريب والتقييم.",
      whyEn: "Either rule is acceptable if it is written down.",
      explanationAr: {
        summary: "لما نافذة زمنية تقع على الحد بين نشاطين (Mixed/boundary window — هنا 1.5 ثانية وقوف و1 ثانية مشي)، المحاضرة بتوصي بأحد حلين: إما تديها تسمية الأغلبية (Majority label = standing) أو تحذفها (Drop it) من التدريب، والأهم إنك تكتب بوضوح في تقريرك أي قاعدة استخدمت!",
        details: [
          "الشفافية وتوثيق القاعدة المستخدمة مع النوافذ الانتقالية جزء أساسي من المنهجية العلمية الصادقة."
        ],
        whyOthersWrong: "مينفعش تديها تسميتين معاً في مصنّف أحادي الفئة (A)، وتغيير طول النوافذ (B) بيبوظ ثبات أبعاد الخصائص، و D قاعدة اعتباطية."
      }
    },
    {
      num: 9,
      questionEn: "Averaged over 30 people, walking shows a clear peak at 1.76 Hz. What does this correspond to?",
      options: {
        A: "About 10 steps per minute",
        B: "About 1760 steps per minute",
        C: "About 106 steps per minute",
        D: "About 18 steps per minute"
      },
      answer: "C",
      hintAr: "التردد `1.76 Hz` معناه `1.76` دورة أو خطوة في الثانية الواحدة. حوّله لعدد خطوات في الدقيقة (`× 60`) أو فكّر ده بيمثل إيقاع إيه في المشي الطبيعي للإنسان.",
      whyEn: "1.76 steps per second × 60 = 105.6 steps per minute.",
      explanationAr: {
        summary: "تردد 1.76 Hz معناه 1.76 خطوة في الثانية الواحدة. عشان نحولها لخطوات في الدقيقة نضرب في 60: 1.76 × 60 = 105.6 ≈ 106 خطوة في الدقيقة!",
        details: [
          "القانون: معدل الخطوات في الدقيقة (steps/min) = التردد (Hz) × 60.",
          "الحساب: 1.76 × 60 = 105.6 ≈ 106 steps/min (وده فعلاً معدل المشي الطبيعي للإنسان حوالي 100–110 خطوة/دقيقة)."
        ],
        whyOthersWrong: "باقي الأرقام ناتجة عن الضرب في 10 أو 1000 بدل 60."
      }
    },
    {
      num: 10,
      questionEn: "The magnitude shows 9 clear peaks in a window of 5 s, one per step. What is the step rate?",
      options: {
        A: "1.8 steps per minute",
        B: "9 steps per minute",
        C: "45 steps per minute",
        D: "108 steps per minute"
      },
      answer: "D",
      hintAr: "عندك `9` خطوات في `5` ثواني. اقسم عدد الخطوات على الزمن بالثانية (`9 ÷ 5`) عشان تجيب معدل الخطوات بالهرتز (`steps/s`).",
      whyEn: "9 ÷ 5 = 1.8 Hz; 1.8 × 60 = 108 steps per minute.",
      explanationAr: {
        summary: "9 قمم (خطوات) في 5 ثواني ← التردد = 9 ÷ 5 = 1.8 خطوة في الثانية (1.8 Hz). نضرب في 60 للتحويل للدقيقة: 1.8 × 60 = 108 خطوة في الدقيقة!",
        details: [
          "طريقة تانية سريعة: الدقيقة 60 ثانية فيها (60 ÷ 5 = 12) نافذة، إذن 9 × 12 = 108 خطوة في الدقيقة."
        ],
        whyOthersWrong: "1.8 (A) هي بالثانية مش بالدقيقة! (فخ وحدات شهير جداً!)، و 9 هي عدد الخطوات في 5 ثواني، و 45 حاصل ضرب 9×5."
      }
    },
    {
      num: 11,
      questionEn: "Activity recognition gives 96% with a random split and 86% when whole persons are held out. Why the difference, and which number should be reported?",
      options: {
        A: "Overlapping windows of the same person are in both sets; report 86%",
        B: "The random split had more data; report 96%",
        C: "There is no real difference; report the mean",
        D: "The held-out persons were recorded badly; report 96%"
      },
      answer: "A",
      hintAr: "في التقسيم العشوائي نوافذ متجاورة لنفس الشخص بتدخل في التدريب والاختبار فالنموذج بيغشّ من أسلوب الشخص وتداخل النوافذ، أما حجز أشخاص كاملين للاختبار فبيقيس الأداء الحقيقي على شخص جديد. أنهي رقم هو اللي لازم يتبلغ؟",
      whyEn: "A new user was never seen in training, as in the split by person.",
      explanationAr: {
        summary: "في التقسيم العشوائي للنوافذ (Random split)، نوافذ متداخلة ومتجاورة لنفس الشخص بتدخل في التدريب وفي الاختبار معاً، فالموديل بيحفظ 'طريقة مشي الشخص' ويجيب 96% وهمية. الرقم الصادق اللي لازم نبلّغه هو 86% (فصل أشخاص كاملين — Split by person) لأنه بيمثّل الأداء مع مستخدم جديد!",
        details: [
          "الفرق 10% ده بين 96% و 86% هو ثمن تسريب الهوية والنوافذ المتداخلة في الـ Random split."
        ],
        whyOthersWrong: "التبليغ عن 96% (B و D) أو المتوسط (C) بيخدع القارئ لأن المستخدم الجديد في الواقع هيشوف 86% بس."
      }
    },
    {
      num: 12,
      questionEn: "With the phone turned by 90° in the test data, accuracy fell from 86% to 22%. Why?",
      options: {
        A: "The sampling rate changed",
        B: "The magnitude changed when the phone was turned",
        C: "The test people walked differently",
        D: "The per-axis features no longer mean the same thing"
      },
      answer: "D",
      hintAr: "لما الموبايل لف `90°`، الجاذبية والحركة اتبدلوا بين المحاور `x` و `y` و `z`! لو الدقة انهارت بالشكل ده، يبقى الخصائص اللي النموذج اتدرب عليها كانت معتمدة على إيه؟",
      whyEn: "The axes belong to the device. Turning it moves the movement onto other axes.",
      explanationAr: {
        summary: "محاور الحساس (x, y, z) مرتبطة بجسم الموبايل مش بجسم الإنسان! فلما الموبايل لف 90°، حركة المشي اللي كانت بتظهر على محور y اتنقلت لمحور x، وبالتالي خصائص كل محور (Per-axis features) فقدت معناها اللي الموديل اتدرّب عليه وانهارت الدقة من 86% إلى 22%!",
        details: [
          "لو الموديل استخدم خصائص المقدار (Magnitude) بس، كان هيحافظ على دقة عالية (~77%) رغم الدوران."
        ],
        whyOthersWrong: "معدل العينات (A) والمقدار الكلي (B) وطريقة مشي الناس (C) متغيروش نهائياً لما لفينا الموبايل."
      }
    },
    {
      num: 13,
      questionEn: "A model trained with the phone on the wrist is used with the phone in a trouser pocket. What should you expect, and what is the fix?",
      options: {
        A: "No change, because the movement of the body is the same",
        B: "A large loss of accuracy; train on all positions that will occur, or fix the position and say so",
        C: "Higher accuracy, because the thigh moves more",
        D: "A small loss that a majority vote removes"
      },
      answer: "B",
      hintAr: "حركة المعصم مختلفة تماماً عن حركة الجيب أثناء نفس النشاط! فتوقّع إيه يحصل للدقة لما تغيّر مكان الحساس، وإيه الحل عشان النموذج يشتغل في المكان الجديد؟",
      whyEn: "The wrist sees the arm, the pocket sees the thigh: different signals for the same activity.",
      explanationAr: {
        summary: "المعصم بيقيس حركة الذراع، والجيب بيقيس حركة الفخذ — إشارتين مختلفتين تماماً لنفس النشاط! فنتوقع هبوط حاد في الدقة. والحل إما إنك تدرّب الموديل على كل الأماكن المحتملة لحمل الموبايل، أو تشترط مكان واحد ثابت وتصرح بده كقيد (Limit) للنظام.",
        details: [
          "تغيير مكان الحساس على الجسم (Sensor placement) من أكبر أسباب فشل أنظمة الأجهزة القابلة للارتداء."
        ],
        whyOthersWrong: "الإشارة بتختلف جذرياً (A و C غلط)، والتصويت بالأغلبية (D) مش بيصلّح موديل متدرب على إشارة عضو مختلف تماماً."
      }
    },
    {
      num: 14,
      questionEn: "A system must know whether a study room is occupied. Which sensor reveals the least and still does the job?",
      options: {
        A: "A camera on the ceiling",
        B: "A door contact or movement sensor in the room",
        C: "A microphone in the room",
        D: "A wristband on every student"
      },
      answer: "B",
      hintAr: "مبدأ تقليل البيانات والخصوصية: إنت بس عايز تعرف الأوضة فيها حد ولا لأ (مش عايز تعرف مين أو بيقول إيه). قارن بين الكاميرا والميكروفون والحساسات البسيطة واختار أقل حساس يكشف معلومات شخصية.",
      whyEn: "Choose the sensor that reveals the least and still supports the decision. For presence in a fixed space this is rarely the camera.",
      explanationAr: {
        summary: "مبدأ تقليل كشف الخصوصية: اختار الحساس اللي يكشف أقل معلومات ممكنة عن الناس ولسه يأدي المهمة! لمعرفة هل غرفة مذاكرة مشغولة أم لا، حساس باب (Door contact) أو حساس حركة بسيط يكفي تماماً ومش بيكشف وجوه ولا كلام ولا هوية حد!",
        details: [
          "الكاميرا بتكشف الوجوه والملابس والأنشطة، والميكروفون بيسجل المحادثات الخاصة، والسوار بيلزم كل طالب يلبس جهاز ويكشف إشارات جسمه."
        ],
        whyOthersWrong: "A و C و D كلها حساسات بتنتهك الخصوصية وتجمع بيانات ضخمة مش محتاجينها لمجرد سؤال 'هل الغرفة مشغولة؟'."
      }
    },
    {
      num: 15,
      questionEn: "What is a known failure of a passive infrared (movement) sensor?",
      options: {
        A: "A person who sits still disappears",
        B: "It identifies people by their face",
        C: "It records the speech in the room",
        D: "It does not work in the dark"
      },
      answer: "A",
      hintAr: "حساس الأشعة تحت الحمراء السلبي (`PIR`) بيلقط «التغير» في الإشعاع الحراري يعني «الحركة». طب لو شخص قاعد في الأوضة بس ساكن تماماً بيقرأ أو بيشتغل على اللابتوب من غير ما يتحرك؟",
      whyEn: "It detects a warm body that moves.",
      explanationAr: {
        summary: "حساس الأشعة تحت الحمراء السلبي (PIR — Passive Infrared) بيلقط تغير الحرارة الناتج عن 'جسم دافئ بيتحرك'. أشهر نقطة ضعف فيه إن الشخص اللي قاعد ساكن بدون حركة (زي طالب بيقرأ أو بيشتغل على اللابتوب) 'بيختفي' بالنسبة للحساس والأنوار بتطفي عليه!",
        details: [
          "الميزة: بيشتغل في الضلمة عادي تماماً ومش بيكشف وجوه ولا صوت.",
          "العيب: محتاج حركة عشان يحس بالشخص."
        ],
        whyOthersWrong: "هو بيشتغل في الضلمة ممتاز (D غلط)، ومش بيسجل صوت (C) ولا صور وجوه (B)."
      }
    },
    {
      num: 16,
      questionEn: "Which three questions does the lecture ask of every sensor?",
      options: {
        A: "Where it is worn, how it is charged, and how it is cleaned",
        B: "How much it costs, how big it is, and who makes it",
        C: "What it measures, when it fails, and what it reveals",
        D: "How fast it samples, how many bits it has, and how much power it uses"
      },
      answer: "C",
      hintAr: "قبل ما تختار أي حساس لنظام إدراكي، المحاضرة بتركّز على تلات جوانب أساسية: قدرته الفيزيائية، ونقاط ضعفه العملية، وأثره على خصوصية الناس — استبعد الاختيارات اللي بتركز بس على السعر أو البطارية أو المواصفات التقنية الصرفة.",
      whyEn: "Then prefer the sensor that reveals the least about people.",
      explanationAr: {
        summary: "الثلاث أسئلة الذهبية اللي بتسألها المحاضرة لأي حساس قبل اختياره هي: 1) ماذا يقيس؟ (What it measures)، 2) متى يفشل؟ (When it fails)، 3) ماذا يكشف عن الناس؟ (What it reveals) — وبعدها نفضّل اللي يكشف أقل!",
        details: [
          "السؤال الأول (Measures): الإشارة الفيزيائية اللي بيلقطها.",
          "السؤال التاني (Fails): ظروف الفشل (الضلمة، الجلوس الساكن، الضوضاء، الدوران...).",
          "السؤال التالت (Reveals): أثره على الخصوصية والمعلومات الجانبية اللي بيكشفها."
        ],
        whyOthersWrong: "A و B و D أسئلة هندسية/تجارية تانية مش إطار التقييم الإدراكي والأخلاقي الثلاثي للمحاضرة."
      }
    },
    {
      num: 17,
      questionEn: "A signal from the body should respond within milliseconds to a small muscle activity that cannot be seen. Which signal is that?",
      options: {
        A: "Muscle activity (EMG)",
        B: "Skin conductance (EDA)",
        C: "Heart rate variability",
        D: "Breathing rate"
      },
      answer: "A",
      hintAr: "السؤال بيدوّر على إشارة حيوية سريعة جداً (أجزاء من الثانية) بتلقط النشاط الكهربائي المباشر للعضلات حتى لو الحركة صغيرة ومش باينة بالعين — فرّق بين إشارات العضلات والقلب وتوصيل الجلد.",
      whyEn: "EMG responds within milliseconds. Skin conductance takes 1–4 s, and heart rate variability needs at least 30 s of data.",
      explanationAr: {
        summary: "إشارة النشاط الكهربائي للعضلات EMG (Electromyography) هي الإشارة الوحيدة من دول اللي بتستجيب في أجزاء من الألف من الثانية (Milliseconds) وتقدر تلقط انقباض عضلي بسيط جداً حتى لو مش باين بالعين!",
        details: [
          "قارن سرعة استجابة إشارات الجسم للامتحان:",
          "EMG (العضلات) ← مللي ثواني (أسرع إشارة).",
          "EDA / Skin conductance (توصيل الجلد) ← 1 إلى 4 ثواني.",
          "HRV (تقلب معدل ضربات القلب) ← يحتاج 30 ثانية بيانات على الأقل.",
          "Breathing rate (معدل التنفس) ← بطيء (ثواني لكل نفس)."
        ],
        whyOthersWrong: "EDA (B) و HRV (C) والتنفس (D) كلها إشارات بطيئة بتاخد ثواني أو عشرات الثواني."
      }
    },
    {
      num: 18,
      questionEn: "A wristband shows that skin conductance has risen during an exam. What may be concluded?",
      options: {
        A: "The student is more stressed than the other students",
        B: "The student is cheating",
        C: "The student is afraid",
        D: "Arousal has risen compared with this student at rest; not which emotion it is"
      },
      answer: "D",
      hintAr: "ارتفاع توصيل الجلد (`skin conductance`) بيعكس زيادة التعرّق وتنشيط الاستثارة العصبية العامة — بس خلي بالك! هل ده يثبت بالضرورة «توتر وخوف» ولا ممكن يكون حماس أو مجهود أو حر أو أي استثارة عامة؟",
      whyEn: "The body activates in the same way for fear, anger, joy, exercise, caffeine and a warm room, and raw values cannot be compared between people.",
      explanationAr: {
        summary: "ارتفاع توصيل الجلد (Skin conductance / EDA) أثناء الامتحان بيسمح لنا نستنتج حاجة واحدة بس بصدق: مستوى الاستثارة/التنشيط الفسيولوجي (Arousal) زاد مقارنة بنفس الطالب في حالة الراحة — لكن مستحيل نعرف نوع المشاعر (خوف ولا فرحة ولا حماس ولا حتى القاعة حارة أو شرب قهوة)!",
        details: [
          "قيدين مهمين في إشارات الجسم: 1) لا تميّز نوع الشعور (فرح = خوف = كافيين = حرّ)، 2) القيم الخام لا تُقارن بين شخصين مختلفين، لازم تقارن الشخص بخط أساسه هو (Baseline)!"
        ],
        whyOthersWrong: "مقارنته بباقي الطلاب بالقيم الخام غلط (A)، واستنتاج الغش (B) أو الخوف تحديداً (C) استنتاجات باطلة وغير مدعومة."
      }
    },
    {
      num: 19,
      questionEn: "In a study, a \"stress\" measure rises steadily from the first task to the last, for every participant. What is the likely cause and fix?",
      options: {
        A: "The sensor is broken; replace it",
        B: "The participants were tired; record fewer of them",
        C: "The last task is the most stressful; remove it",
        D: "Body signals change through any session; change the order of the tasks between participants"
      },
      answer: "D",
      hintAr: "لو المقياس بيزيد بنفس الشكل مع كل المشاركين من أول مهمة لآخر مهمة، ممكن السبب يكون «الترتيب الزمني» نفسه (تعب أو تراكم أو انحراف الحساس) مش صعوبة المهمة الأخيرة! إزاي بنلغي تأثير الترتيب في تصميم التجارب؟",
      whyEn: "When every participant does the tasks in the same order, the order and the task cannot be separated.",
      explanationAr: {
        summary: "إشارات الجسم بطبيعتها بتتغير وتتصاعد تدريجياً على مدار أي جلسة (بسبب الوقت أو الحرارة أو التعرق أو الإرهاق). فلما كل المشاركين يعملوا المهام بنفس الترتيب، مستحيل تفصل تأثير 'المهمة' عن تأثير 'الترتيب الزمني'! والحل: موازنة وتبديل ترتيب المهام بين المشاركين (Counterbalancing / Changing order).",
        details: [
          "لو نص المشاركين بدأوا بمهمة A ثم B والنص التاني بـ B ثم A، تأثير مرور الوقت والتعب بيتوازن ويبان الأثر الحقيقي للمهمة."
        ],
        whyOthersWrong: "مش معناه الحساس بايظ (A) ولا إن المهمة الأخيرة فعلاً أصعب (C — ده مجرد خلط مع الترتيب!)، وتقليل عدد المشاركين (B) بيبوظ الدراسة أكتر."
      }
    },
    {
      num: 20,
      questionEn: "While recording heart signals for a project, a group sees an irregular rhythm in one participant. What should already have been decided?",
      options: {
        A: "To say that they are not qualified to interpret it, and advise the person to see a doctor",
        B: "To publish the case as a finding",
        C: "To delete the recording without telling the person",
        D: "To diagnose the rhythm from the recording"
      },
      answer: "A",
      hintAr: "ده موضوع أخلاقيات جمع البيانات الحيوية والاكتشافات العرضية (`incidental findings`): إنت مش طبيب وجهاز المشروع مش جهاز تشخيص طبي، فلازم يكون متحدد مسبقاً في خطة الأخلاقيات والموافقة إزاي الفريق يتصرف في حالة زي دي.",
      whyEn: "Signals from the body can concern health. Plan this before the first recording.",
      explanationAr: {
        summary: "إشارات الجسم ممكن تكشف مؤشرات صحية خطيرة (Incidental findings)، وعشان كده لازم يكون متفق ومخطط قبل أول تسجيل على البروتوكول الأخلاقي: الفريق يصرح إنه غير مؤهل طبياً للتشخيص، ويُعلم المشارك وينصحه يراجع طبيب مختص!",
        details: [
          "ممنوع تماماً إنك تشخّص طبياً (إنت مهندس مش طبيب)، وممنوع تخبي المعلومة أو تنشرها!"
        ],
        whyOthersWrong: "التشخيص الطبي (D) خارج صلاحيتك وقد يضر المشارك، وحذف التسجيل بدون إبلاغه (C) غير أخلاقي، ونشر حالته (B) انتهاك صارخ للخصوصية."
      }
    }
  ],
  problems: [
    {
      id: "8.1",
      titleEn: "Standing or walking from one feature",
      titleAr: "التمييز بين الوقوف والمشي باستخدام خاصية تشتت المقدار",
      introEn: "A phone in a trouser pocket records the accelerometer at 50 Hz. Windows of 2.56 s are cut from the stream, and for each window the spread (standard deviation) of the magnitude is computed. In the training people the largest spread of a standing window is 0.03 g and the smallest spread of a walking window is 0.21 g.",
      parts: [
        {
          label: "a",
          questionEn: "Two single readings are (0.0, 0.6, 0.8) g and (0.36, −0.48, 1.20) g. Compute both magnitudes. Can either reading tell whether the person is walking?",
          directSolutionEn: "√(0 + 0.36 + 0.64) = 1.00 g. √(0.1296 + 0.2304 + 1.44) = √1.80 = 1.34 g. No: one reading near 1 g may be standing or a calm moment of walking, and 1.34 g is one moment. Movement shows in how much the magnitude changes over a window.",
          explanationAr: "نحسب المقدار √(x² + y² + z²) لكل قراءة:\n• الأولى: √(0² + 0.6² + 0.8²) = √(0 + 0.36 + 0.64) = √1.00 = 1.00 g.\n• التانية: √(0.36² + (−0.48)² + 1.20²) = √(0.1296 + 0.2304 + 1.44) = √1.80 ≈ 1.34 g.\nهل قراءة واحدة كافية تعرفنا إن الشخص بيمشي؟ لأ! القراءة 1.00 g ممكن تكون وقوف أو لحظة هادية في نص خطوة مشي، وحتى 1.34 g دي مجرد لحظة (ممكن هزة واحدة وهو واقف). المشي بيبان من مدى تغير المقدار وتشتته عبر نافذة زمنية كاملة (Spread over a window)."
        },
        {
          label: "b",
          questionEn: "Choose the threshold as in Activity 8 and classify four test windows with spreads 0.05, 0.18, 0.09 and 0.40 g.",
          directSolutionEn: "Threshold = (0.03 + 0.21) ÷ 2 = 0.12 g. 0.05: standing. 0.18: walking. 0.09: standing. 0.40: walking.",
          explanationAr: "بنفس قاعدة Activity 8، العتبة = منتصف المسافة بين أكبر تشتت وقوف في التدريب (0.03) وأصغر تشتت مشي في التدريب (0.21):\nThreshold = (0.03 + 0.21) ÷ 2 = 0.24 ÷ 2 = 0.12 g.\nدلوقتي نصنّف نوافذ الاختبار الأربع (أقل من 0.12 ← standing، أكبر من 0.12 ← walking):\n• 0.05 < 0.12 ← standing.\n• 0.18 > 0.12 ← walking.\n• 0.09 < 0.12 ← standing.\n• 0.40 > 0.12 ← walking."
        },
        {
          label: "c",
          questionEn: "The phone is put into the pocket upside down. Which of your answers in (a) and (b) change?",
          directSolutionEn: "None. Upside down, the single axes change sign, but the magnitude and its spread stay the same.",
          explanationAr: "ولا حاجة هتتغير (None)! لما تحط الموبايل بالمقلوب، إشارات المحاور x و y و z بتتعكس (الموجب يبقى سالب)، لكن لما بنربّعهم جوه حساب المقدار √(x² + y² + z²) الإشارة السالبة بتروح تماماً! فالمقدار وتشتته بيفضلوا زي ما هما بالظبط."
        },
        {
          label: "d",
          questionEn: "Why must the threshold not be chosen from the test windows?",
          directSolutionEn: "A threshold tuned on the test windows fits them by construction, so the test score no longer tells how the rule works on new data. Choose it from the training people, then test.",
          explanationAr: "لو اخترت العتبة من نوافذ الاختبار، يبقى إنت فصلتها على مقاس بيانات الاختبار عمداً (Data leakage)، وبالتالي درجة الاختبار مبقاش لها أي مصداقية عن أداء النظام مع ناس جديدة. لازم دايماً تختار العتبة من أشخاص التدريب فقط وبعدها تختبر على أشخاص الاختبار."
        }
      ],
      quickSummaryEn: "Magnitudes 1.00 g and 1.34 g; threshold 0.12 g gives standing, walking, standing, walking; nothing changes when the phone is turned.",
      overallTakeawayAr: "المقدار √(x²+y²+z²) وتشتته ثابتين 100% ضد قلب الموبايل أو تدويره، والعتبة بتتحسب كمتوسط حدود الفئتين من بيانات التدريب فقط."
    },
    {
      id: "8.2",
      titleEn: "From a window to a step rate",
      titleAr: "حساب عدد العينات ومعدل الخطوات ومعدل أخذ العينات المناسب",
      introEn: "A step counter samples the accelerometer at 25 Hz. In a window of 6 s the magnitude shows 10 clear peaks, one per step. A step has sharp details up to about 15 Hz.",
      parts: [
        {
          label: "a",
          questionEn: "How many samples does the window hold?",
          directSolutionEn: "25 × 6 = 150 samples.",
          explanationAr: "عدد العينات = معدل أخذ العينات × طول النافذة بالثواني = 25 × 6 = 150 عينة."
        },
        {
          label: "b",
          questionEn: "Compute the step frequency and the step rate per minute.",
          directSolutionEn: "10 ÷ 6 = 1.67 Hz; 1.67 × 60 = 100 steps per minute.",
          explanationAr: "• تردد الخطوات (Step frequency) = عدد الخطوات ÷ الزمن = 10 ÷ 6 = 1.667 ≈ 1.67 Hz (خطوة/ثانية).\n• معدل الخطوات في الدقيقة = 1.667 × 60 = 100 خطوة في الدقيقة! (أو ببساطة: 10 خطوات في 6 ثواني × 10 = 100 خطوة في 60 ثانية)."
        },
        {
          label: "c",
          questionEn: "Is 25 Hz enough to find the steps? Is it enough to keep the sharp details of each step? What rate would you choose?",
          directSolutionEn: "For the steps, the sampling rule needs more than 2 × 1.67 = 3.3 Hz, so 25 Hz is enough. For details up to 15 Hz it needs more than 30 Hz, so 25 Hz is too low and they are aliased. Choose about 50 Hz (2.5 × 15 = 37.5 Hz, rounded up to a usual rate).",
          explanationAr: "نطبق قاعدة Nyquist على الحالتين:\n1) لاكتشاف الخطوات نفسها (1.67 Hz): نحتاج f_s > 2 × 1.67 = 3.34 Hz ← إذن 25 Hz كافية جداً وأكتر من المطلوب.\n2) للحفاظ على التفاصيل الحادة للخطوة (لحد 15 Hz): نحتاج f_s > 2 × 15 = 30 Hz ← إذن 25 Hz قليلة جداً وهيحصل Aliasing للتفاصيل الحادة!\nالمعدل المناسب بالهامش العملي: 2.5 × 15 = 37.5 Hz، وبالتقريب لمعدل قياسي شائع في حساسات الموبايل نختار 50 Hz."
        },
        {
          label: "d",
          questionEn: "The window should contain at least three steps. What is the shortest window at this walking speed?",
          directSolutionEn: "3 steps ÷ 1.67 steps per second = 1.8 s. A window of about 2 s or more.",
          explanationAr: "عند سرعة مشي 1.67 خطوة/ثانية (يعني 10 خطوات في 6 ثواني، الخطوة الواحدة بتاخد 0.6 ثانية):\nالزمن اللازم لـ 3 خطوات = 3 ÷ 1.667 = 1.8 ثانية (أو 3 × 0.6 = 1.8 ثانية).\nإذن أقصر نافذة مناسبة هي 1.8 ثانية، وعملياً نختار نافذة 2 ثانية أو أكتر."
        }
      ],
      quickSummaryEn: "150 samples; 1.67 Hz = 100 steps per minute; 25 Hz finds the steps but not their details, so use about 50 Hz; at least about 2 s per window.",
      overallTakeawayAr: "المسألة دي بتربط المحاضرة 2 بالمحاضرة 8: عدد العينات = f_s × T، تردد الخطوات = القمم ÷ T، في الدقيقة × 60، وقاعدة Nyquist (2 × f_max والهامش 2.5 × f_max) شغالة على حساسات الحركة بنفس الطريقة!"
    },
    {
      id: "8.3",
      titleEn: "Testing a wearable activity recognizer",
      titleAr: "تحليل اختبارات مصنّف الأنشطة القابل للارتداء ومقارنة الحساسات",
      introEn: "A random forest recognizes six daily activities from a phone worn on the waist (30 people). The same data was tested four ways:",
      dataBlock: {
        type: "table",
        headers: ["test", "accuracy"],
        rows: [
          ["random split of the windows", "96%"],
          ["whole persons held out", "86%"],
          ["persons held out, phone turned by 90°", "22%"],
          ["persons held out, phone turned, magnitude only", "77%"]
        ]
      },
      parts: [
        {
          label: "a",
          questionEn: "Why is the random split higher than the test on held-out persons? Which number would you report?",
          directSolutionEn: "In a random split, overlapping windows of the same person are in both the training and the test set, so the model recognizes the person's way of moving. Report 86%: a new user was never seen.",
          explanationAr: "الـ Random split طلع أعلى بـ 10% (96% بدل 86%) لأن نوافذ متداخلة لنفس الأشخاص موجودة في التدريب والاختبار معاً، فالموديل بيتعرف على 'بصمة حركة الشخص' مش النشاط بس.\nالرقم الصادق اللي لازم نبلّغه في التقرير هو 86% (فصل أشخاص كاملين — Whole persons held out) لأنه بيعبّر عن أداء النظام مع مستخدم جديد لم يره من قبل."
        },
        {
          label: "b",
          questionEn: "Explain the fall to 22%.",
          directSolutionEn: "The per-axis features describe the device's axes. Turned by 90°, the movement appears on other axes, so the features no longer mean what the model learned.",
          explanationAr: "الانهيار من 86% إلى 22% (قريب من التخمين العشوائي لـ 6 فئات = 16.7%!) سببه إن الموديل كان معتمد على خصائص المحاور المنفصلة (x, y, z) المرتبطة بجسم الموبايل؛ ولما الموبايل لف 90°، الحركة اتنقلت لمحاور تانية فكل الخصائص بقت بتقرأ أرقام مختلفة تماماً عن اللي الموديل اتعلمها."
        },
        {
          label: "c",
          questionEn: "Explain why the magnitude features keep 77%, and what they cannot do.",
          directSolutionEn: "The magnitude is the length of the acceleration vector and does not depend on how the phone lies, so turning it changes nothing. It cannot tell which way the device points, so activities that differ by direction are harder.",
          explanationAr: "خصائص المقدار (Magnitude only) حافظت على 77% رغم الدوران 90° لأن طول متجه التسارع √(x²+y²+z²) ما بيتغيرش أبداً لما تلف الموبايل!\nلكن ليه 77% أقل من 86% الأصلية؟ لأن المقدار بيفقد معلومة 'الاتجاه'، فالأنشطة اللي الفرق الأساسي بينها هو وضعية واتجاه الجسم (زي الوقوف والجلوس والاستلقاء) بتبقى أصعب في التمييز."
        },
        {
          label: "d",
          questionEn: "The gesture presenter should ignore gestures while the presenter walks to the back of the hall. Compare the phone in the pocket with the ceiling camera using the three questions for every sensor.",
          directSolutionEn: "Phone: measures how the wearer moves; fails if left on the desk or carried in another position; reveals the activity of one person only. Camera: measures where things are; fails when the presenter leaves its view, in darkness or backlight; reveals faces and bystanders. The phone fits better: it works behind the lectern and reveals less.",
          explanationAr: "نقارن الحساسين باستخدام الأسئلة الثلاثة القياسية (يقيس إيه؟ يفشل إمتى؟ يكشف إيه؟):\n1) الموبايل في الجيب (Phone in pocket):\n• ماذا يقيس؟ حركة وتسارع الشخص اللي شايله.\n• متى يفشل؟ لو المحاضر ساب الموبايل على المكتب أو شاله في مكان مختلف (زي إيده أو شنطته).\n• ماذا يكشف؟ نشاط شخص واحد بس (المحاضر) بدون أي صور أو صوت.\n\n2) كاميرا السقف (Ceiling camera):\n• ماذا تقيس؟ مواقع الأجسام والأشخاص في القاعة.\n• متى تفشل؟ لما المحاضر يطلع بره مجال رؤيتها أو ورا المنصة، أو في الضلمة والإضاءة الخلفية.\n• ماذا تكشف؟ وجوه وهويات المحاضر وكل الطلاب والمارة في القاعة!\n\nالاختيار الأفضل: الموبايل في الجيب أنسب بكتير للمهمة دي لأنه شغال حتى ورا المنصة وبعيد عن الكاميرا، وكمان بيكشف بيانات أقل بكتير ويحفظ خصوصية الطلاب."
        }
      ],
      quickSummaryEn: "Report 86% (persons held out); per-axis features break when the phone turns; the magnitude survives it; the phone in the pocket is the better sensor for walking.",
      overallTakeawayAr: "جدول المقارنة ده بيلخص المحاضرة 8 كلها: Split by person هو الصادق، Per-axis ممتازة بس بتنهار بالدوران، Magnitude بتنجو من الدوران على حساب الاتجاه، ومقارنة أي حساسين بتكون بالأسئلة التلاتة (Measures / Fails / Reveals)."
    }
  ]
});
