window.AI453_LECTURES.push({
  id: 7,
  number: 7,
  titleEn: "Sound, Speech and the Voice",
  titleAr: "الصوت والكلام ونبرة الصوت",
  subtitleAr: "الطيف الصوتي، الديسيبل و SNR، كاشف الكلام والـ Hangover، و WER",
  mcqs: [
    {
      num: 1,
      questionEn: "Speech is recorded at 16 000 samples per second. Up to which frequency is the sound kept?",
      options: {
        A: "4000 Hz",
        B: "8000 Hz",
        C: "16 000 Hz",
        D: "32 000 Hz"
      },
      answer: "B",
      hintAr: "ارجع لنظرية نيكويست (`Nyquist theorem`): أعلى تردد تقدر تمثله من غير تداخل هو «نص» معدل أخذ العينات (`f_s ÷ 2`). اقسم `16000` على `2`.",
      whyEn: "By the sampling rule, f_s = 16 000 keeps everything below f_s ÷ 2 = 8000 Hz.",
      explanationAr: {
        summary: "حسب قاعدة أخذ العينات (Nyquist)، معدل العينات f_s بيقدر يحفظ الترددات لحد نص قيمته بس (f_s ÷ 2). هنا 16,000 ÷ 2 = 8000 Hz.",
        details: [
          "الـ 8000 Hz كافية جداً لوضوح الكلام البشري، عشان كده 16 kHz هو المعدل القياسي في أنظمة التعرف على الكلام."
        ],
        whyOthersWrong: "16000 Hz ده معدل العينات نفسه مش أعلى تردد، و 32000 ضعف المعدل، و 4000 هو ربع المعدل (بيكون لمعدل 8 kHz)."
      }
    },
    {
      num: 2,
      questionEn: "What do the axes and the brightness of a spectrogram show?",
      options: {
        A: "Time across, air pressure up, pitch as brightness",
        B: "Frequency across, energy up, time as brightness",
        C: "Time across, frequency up, energy as brightness",
        D: "Frequency across, time up, loudness as brightness"
      },
      answer: "C",
      hintAr: "الـ `Spectrogram` رسمة بتجمع تلات معلومات سوا: محور أفقي، ومحور رأسي، ولون أو سطوع كل نقطة. اربط التلاتة دول بالزمن، والتردد، وشدة/طاقة الصوت.",
      whyEn: "A spectrogram is a picture of the energy at each frequency over time.",
      explanationAr: {
        summary: "المخطط الطيفي (Spectrogram) هو صورة بتعرض طاقة الصوت في كل تردد عبر الزمن: المحور الأفقي هو الزمن (Time across)، المحور الرأسي هو التردد (Frequency up)، والسطوع أو اللون يمثّل الطاقة (Energy as brightness).",
        details: [
          "المحور الأفقي (X) = الزمن (Time).",
          "المحور الرأسي (Y) = التردد (Frequency).",
          "السطوع / اللون = شدة الطاقة الصوتية (Energy) عند هذا الزمن وهذا التردد."
        ],
        whyOthersWrong: "باقي الاختيارات بتلخبط بين المحاور وبين الطاقة وضغط الهواء."
      }
    },
    {
      num: 3,
      questionEn: "Spectrograms are made with 5 ms frames and with 40 ms frames. Which statement is right?",
      options: {
        A: "Short frames are sharp in time, long frames are sharp in frequency; one picture cannot be both",
        B: "The frame length does not change the picture",
        C: "Short frames are sharp in both time and frequency",
        D: "Long frames show exactly when each sound begins"
      },
      answer: "A",
      hintAr: "قاعدة المقايضة بين الزمن والتردد: الفريم القصير (`5 ms`) بيديك دقة «زمنية» ممتازة لكن دقة «ترددية» ضعيفة، والفريم الطويل (`40 ms`) العكس تماماً.",
      whyEn: "The 40 ms picture shows the pitch lines of the voice; the 5 ms picture shows exactly when sounds begin.",
      explanationAr: {
        summary: "في مبدأ عدم اليقين بين الزمن والتردد (Time-Frequency trade-off): الإطارات القصيرة (5 ms) دقيقة وحادة جداً في الزمن (بتبيّن إمتى كل صوت بدأ بالظبط) لكنها مشوشة في التردد، والإطارات الطويلة (40 ms) حادة جداً في التردد (بتبيّن خطوط الـ Pitch والنغمات) لكنها مشوشة في الزمن — ومستحيل صورة واحدة تبقى حادة في الاتنين معاً!",
        details: [
          "5 ms (قصير) ← دقة زمنية عالية (بداية الأصوات والانفجارات الصوتية).",
          "40 ms (طويل) ← دقة ترددية عالية (خطوط التردد الأساسي Pitch والتوافقيات)."
        ],
        whyOthersWrong: "طول الإطار بيغير الصورة جذرياً (B غلط)، ومستحيل صورة تكون حادة في الاتنين مع بعض (C غلط)، والطويل مشوش زمنياً (D غلط)."
      }
    },
    {
      num: 4,
      questionEn: "What does a difference of +20 dB between two sound levels mean?",
      options: {
        A: "Ten times the amplitude",
        B: "A hundred times the amplitude",
        C: "Twice the amplitude",
        D: "Twenty times the amplitude"
      },
      answer: "A",
      hintAr: "مقياس الديسيبل (`dB`) لوغاريتمي! افتكر العلاقة بين الديسيبل ونسبة السعة/الضغط (`20 × log10`) ونسبة القدرة/الطاقة (`10 × log10`): زيادة `+20 dB` بتساوي كام ضعف في السعة وكام ضعف في القدرة؟",
      whyEn: "+6 dB is about twice the amplitude, +20 dB is ten times.",
      explanationAr: {
        summary: "مقياس الديسيبل (dB) مقياس لوغاريتمي للسعة: كل +6 dB معناها ضعف السعة (×2 تقريباً)، وكل +20 dB معناها 10 أضعاف السعة (×10)!",
        details: [
          "احفظ الرقمين دول كويس جداً للامتحان:",
          "+6 dB ← ضعف السعة (×2) | −6 dB ← نصف السعة (÷2).",
          "+12 dB ← 4 أضعاف السعة (×4) | −12 dB ← ربع السعة (÷4).",
          "+20 dB ← 10 أضعاف السعة (×10) | لأن 20 × log₁₀(10) = 20 dB."
        ],
        whyOthersWrong: "100 ضعف (B) دي للطاقة/القدرة (Power) مش للسعة (Amplitude)، وضعف السعة (C) هو +6 dB، و20 ضعف (D) خطأ شائع بسبب الخلط مع الرقم 20."
      }
    },
    {
      num: 5,
      questionEn: "Speech is 60 dB at 1 m from the speaker, and the room noise is 40 dB everywhere. What is the signal-to-noise ratio at 4 m?",
      options: {
        A: "2 dB",
        B: "8 dB",
        C: "14 dB",
        D: "20 dB"
      },
      answer: "B",
      hintAr: "كل ما المسافة تتضاعف (`× 2`)، شدة الصوت بتقل بمقدار `6 dB`. من `1 m` إلى `4 m` المسافة اتضاعفت مرتين (`1 → 2 → 4`)، فاحسب شدة الكلام عند `4 m` الأول، وبعدين اطرح منها ضوضاء الأوضة (`40 dB`) عشان تجيب الـ `SNR`.",
      whyEn: "The voice falls 6 dB per doubling: 54 dB at 2 m, 48 dB at 4 m. 48 − 40 = 8 dB.",
      explanationAr: {
        summary: "مستوى الصوت بينزل 6 dB كل ما المسافة تتضاعف! من 1 م إلى 4 م في مضاعفتين (1→2 ثم 2→4)، إذن الصوت ينزل 6 × 2 = 12 dB، يعني يصبح 60 − 12 = 48 dB. والضوضاء ثابتة 40 dB، إذن SNR = 48 − 40 = 8 dB.",
        details: [
          "عند 1 م: الصوت = 60 dB (SNR = 20 dB).",
          "عند 2 م (أول مضاعفة): الصوت = 60 − 6 = 54 dB (SNR = 14 dB).",
          "عند 4 م (تاني مضاعفة): الصوت = 54 − 6 = 48 dB ← SNR = 48 − 40 = 8 dB."
        ],
        whyOthersWrong: "20 dB (D) عند 1 متر، 14 dB (C) عند 2 متر، و 2 dB (A) عند 8 متر."
      }
    },
    {
      num: 6,
      questionEn: "A voice command works at the desk and fails two metres away. What is the cheapest remedy?",
      options: {
        A: "Raise the sampling rate",
        B: "Move the microphone closer, for example with a headset",
        C: "Combine eight microphones",
        D: "Train a much larger recognizer"
      },
      answer: "B",
      hintAr: "المشكلة إن الميكروفون بعيد فالصوت وصل ضعيف قصاد الضوضاء والصدى (`low SNR`). قبل ما تلجأ لخوارزميات معقدة، إيه أرخص وأقوى حل فيزيائي لمكان الميكروفون؟",
      whyEn: "Distance lowers the voice, not the noise. Closing the distance raises the signal-to-noise ratio for free.",
      explanationAr: {
        summary: "المسافة بتضعف صوت المتكلم لكن الضوضاء ثابتة في الأوضة كلها! فأرخص وأقوى حل على الإطلاق هو تقريب الميكروفون من الفم (زي سماعة رأس Headset أو مايك لافالير)، وده بيرفع الـ SNR مجاناً بشكل هائل!",
        details: [
          "ترتيب الحلول من الأرخص للأغلى: 1) تقريب الميكروفون ← 2) غرفة بأسطح ناعمة تمتص الصدى ← 3) مصفوفة ميكروفونات (Beamforming)."
        ],
        whyOthersWrong: "رفع معدل العينات (A) ملوش علاقة بالضوضاء أو المسافة، ودمج 8 ميكروفونات (C) وتدريب موديل ضخم (D) أغلى وأصعب بكتير من مجرد مايك قريب."
      }
    },
    {
      num: 7,
      questionEn: "Why can the echo of a bare classroom not be removed like steady noise?",
      options: {
        A: "Echo exists only above 8000 Hz",
        B: "Echo is caused by the microphone, not the room",
        C: "Each sound is smeared over the following sounds, arriving over many paths",
        D: "Echo is always louder than speech"
      },
      answer: "C",
      hintAr: "الضوضاء الثابتة (زي المروحة) خصائصها ثابتة ومنفصلة عن صوتك فسهل تطرحها، لكن الصدى عبارة عن نسخ متأخرة من «صوتك إنت نفسه» متداخلة مع الكلام اللي بعده وبتتغير مع كل كلمة!",
      whyEn: "Echo is the speech itself, delayed and mixed in; it cannot simply be subtracted.",
      explanationAr: {
        summary: "الصدى (Echo / Reverberation) في قاعة فاضية أصعب بكتير من الضوضاء الثابتة لأنه عبارة عن صوت المتكلم نفسه بيرتد عن الحيطان ويوصل متأخر من مسارات كتير، فبيسيّح ويلخبط كل حرف على الحروف اللي بعده — ومينفعش ببساطة 'نطرحه' زي ضوضاء المروحة الثابتة!",
        details: [
          "الضوضاء الثابتة (زي مروحة البروجكتور) طيفها ثابت وسهل تقديره وطرحه.",
          "الصدى بيتغير لحظة بلحظة مع كل كلمة بتتقال وبيدخل جوه الصوت نفسه."
        ],
        whyOthersWrong: "الصدى موجود في كل ترددات الكلام (A غلط)، وسببه جدران الغرفة الصلبة مش الميكروفون (B غلط)، ومش شرط يكون أعلى من الكلام (D غلط)."
      }
    },
    {
      num: 8,
      questionEn: "The noise floor of a room is −50 dB. A speech detector switches on 10 dB above the floor and off 6 dB above it. What are its thresholds?",
      options: {
        A: "On −60 dB, off −56 dB",
        B: "On −40 dB, off −40 dB",
        C: "On −44 dB, off −40 dB",
        D: "On −40 dB, off −44 dB"
      },
      answer: "D",
      hintAr: "انتبه للإشارة السالبة! مستوى الضوضاء هو `−50 dB`. «أعلى بـ 10 dB» معناها اجمع `+10` على `−50`، و«أعلى بـ 6 dB» معناها اجمع `+6` على `−50`.",
      whyEn: "−50 + 10 = −40 and −50 + 6 = −44. The gap between them stops the detector from switching on every small change.",
      explanationAr: {
        summary: "أرضية الضوضاء (Noise floor) هي −50 dB. لما نطلع فوقها بـ 10 dB بنجمع: −50 + 10 = −40 dB (عتبة التشغيل On). ولما نطلع فوقها بـ 6 dB: −50 + 6 = −44 dB (عتبة الإيقاف Off).",
        details: [
          "خلي بالك من الإشارة السالبة في الديسيبل! −40 dB أعلى (أعلى صوتاً) من −50 dB بـ 10 dB.",
          "الفجوة بين −40 و −44 (عتبتين Hysteresis) بتمنع الكاشف من التقطيع والرمش مع أي تذبذب صغير."
        ],
        whyOthersWrong: "A طرح بدل ما يجمع (فراح لتحت الضوضاء!)، و C عكس عتبة التشغيل مع الإيقاف، و B لغى الفجوة بينهم."
      }
    },
    {
      num: 9,
      questionEn: "What is the purpose of a hangover in a speech detector?",
      options: {
        A: "To switch the detector on earlier",
        B: "To make the detector ignore loud sounds",
        C: "To keep quiet word endings and avoid cutting one utterance into many pieces",
        D: "To remove background noise from the recording"
      },
      answer: "C",
      hintAr: "الـ `hangover` بيخلّي كاشف الكلام يفضل شغال فترة قصيرة جداً بعد ما الصوت ينزل تحت العتبة. فكّر ليه: إيه اللي بيحصل بين المقاطع أو في آخر الكلمة (حروف هامسة زي `s` و `t` أو وقفات قصيرة)؟",
      whyEn: "The detector stays on for a few frames after the level falls, so short quiet parts inside speech are kept.",
      explanationAr: {
        summary: "فترة الـ Hangover بتخلّي كاشف الكلام يفضل شغال شوية إطارات زيادة بعد ما مستوى الصوت ينزل تحت عتبة الإيقاف؛ وده بيحافظ على نهايات الكلمات الهادئة وبيمنع تقطيع الجملة الواحدة لحتت صغيرة بسبب الوقفات القصيرة جوه الكلام!",
        details: [
          "أثناء الكلام الطبيعي في حروف هادية (زي s و t و f) ووقفات قصيرة بين المقاطع؛ بدون Hangover الكاشف بيقفل في نص الكلمة ويضيع آخرها!"
        ],
        whyOthersWrong: "الـ Hangover بيأخر الإيقاف مش بيقدّم التشغيل (A غلط)، ومش بيتجاهل الأصوات العالية (B) ومش بيفلتر ضوضاء الخلفية (D)."
      }
    },
    {
      num: 10,
      questionEn: "What are the four steps of the recognizer for a few voice commands, in order?",
      options: {
        A: "Detect, describe, compare, decide",
        B: "Compare, decide, detect, describe",
        C: "Describe, detect, decide, compare",
        D: "Decide, compare, describe, detect"
      },
      answer: "A",
      hintAr: "تتبّع رحلة الأمر الصوتي من الميكروفون لحد القرار: تقطيع الصوت لفريمات وحساب خصائصها، ثم مقارنتها بالقوالب المسجلة، ثم تطبيق عتبة الرفض واختيار الأمر.",
      whyEn: "Find the speech, turn each frame into about 13 numbers, compare with stored examples by time warping, accept the nearest word only if it is near enough.",
      explanationAr: {
        summary: "خطوات نظام التعرف على أوامر صوتية محدودة بالترتيب هي: Detect (اكتشف وجود كلام) ← Describe (حوّل كل إطار لخصائص صوتية مثل ~13 معامل MFCC) ← Compare (قارن بالقوالب المخزنة بـ DTW) ← Decide (اقبل أقرب كلمة لو تحت عتبة التكلفة وإلا قل 'لا شيء').",
        details: [
          "1) Detect: تحديد بداية ونهاية الكلام (VAD / Speech detector).",
          "2) Describe: استخراج حوالي 13 رقم (خصائص طيفية مثل MFCC) لكل إطار.",
          "3) Compare: مقارنة التتابع مع الكلمات المخزنة باستخدام DTW.",
          "4) Decide: اختيار الكلمة الأقرب بشرط تكون تكلفتها تحت العتبة."
        ],
        whyOthersWrong: "باقي الخيارات بترتب الخطوات بترتيب غير منطقي."
      }
    },
    {
      num: 11,
      questionEn: "The nearest stored word has a cost above the threshold. What does the recognizer answer?",
      options: {
        A: "The nearest word anyway",
        B: "The second nearest word",
        C: "It asks for a new recording",
        D: "\"Nothing\""
      },
      answer: "D",
      hintAr: "أقرب كلمة في القاموس برضه مسافتها وتكلفتها طلعت «أكبر» من العتبة المسموحة (`threshold`). يعني الصوت ده مش شبه أي أمر محفوظ — النظام المفروض يرد بإيه؟",
      whyEn: "The threshold turns a doubtful match into \"nothing\", which is the cheaper error for a presenter.",
      explanationAr: {
        summary: "لما تكون حتى أقرب كلمة مخزنة تكلفتها أعلى من عتبة القبول (Threshold)، فالمصنّف بيرفضها ويرد بـ \"Nothing\" (لا شيء) عشان ما ينفّذش أمر غلط وسط الكلام العادي.",
        details: [
          "فوات أمر (False negative) أرخص بكتير على المحاضر (مجرد يعيد الكلمة) من إن السلايد يتقلب بالغلط (False positive) قدام الجمهور."
        ],
        whyOthersWrong: "قبول أقرب كلمة رغم بعدها (A) هيخلّي كل كلام المحاضر أوامر كاذبة، والـ B أسوأ لأن التانية أبعد أصلاً!"
      }
    },
    {
      num: 12,
      questionEn: "Why does a command spotter need a background class?",
      options: {
        A: "So that ordinary speech, silence and noise are not forced into one of the keywords",
        B: "So that the spotter needs fewer stored examples",
        C: "So that the speaker can be identified",
        D: "So that the keywords are recognized faster"
      },
      answer: "A",
      hintAr: "ملتقِط الأوامر (`command spotter`) بيسمع صوت الأوضة والكلام العادي طول الوقت. لو مفيش فئة خلفية («مش أمر»)، هيضطر يصنّف أي كحة أو كلام عادي على إنه واحد من الأوامر!",
      whyEn: "Without it, every sound is the nearest keyword.",
      explanationAr: {
        summary: "ملتقط الكلمات المفتاحية (Command/Keyword spotter) محتاج فئة خلفية (Background / Filler class) عشان الكلام العادي والصمت والضوضاء يروحوا للفئة دي وما يتجبروش يتصنفوا كواحدة من الكلمات الأوامر!",
        details: [
          "في مصنّف بدون فئة خلفية، مجموع الاحتمالات بين الكلمات المفتاحية لازم يكون 100%، فأي كحة أو كلمة عادية هتتزق غصب عنها لأقرب أمر."
        ],
        whyOthersWrong: "الفئة الخلفية مش بتقلل عدد الأمثلة (B)، ومش لتحديد هوية المتكلم (C)، ومش لتسريع الحساب (D)."
      }
    },
    {
      num: 13,
      questionEn: "A spotter requires a high score in several consecutive windows and then ignores input for a short time. What does this achieve?",
      options: {
        A: "One spoken word fires one command, and single noisy windows do not fire",
        B: "The spotter needs no threshold",
        C: "The spotter recognizes more words",
        D: "The spotter becomes faster"
      },
      answer: "A",
      hintAr: "هنا في شرطين: (1) ثبات النتيجة العالية لعدة نوافذ متتالية عشان يمنع الإنذارات الكاذبة العابرة، و(2) فترة تهدئة/تجاهل بعدها (`cooldown`) عشان نفس الكلمة الواحدة ما تتنفذش مرتين ورا بعض!",
      whyEn: "This is persistence: the same idea as the duration rule of lecture 4.",
      explanationAr: {
        summary: "الدمج بين شرطين: (1) ثبات النتيجة العالية في عدة نوافذ متتالية (Persistence) ده بيمنع نافذة واحدة مزعجة إنها تطلق أمر غلط، و (2) تجاهل الإدخال لفترة قصيرة بعدها (Cooldown) ده بيضمن إن الكلمة الواحدة تطلق أمر واحد بس مش مرتين!",
        details: [
          "لاحظ الترابط بين المحاضرات: دي نفس فكرة الـ Duration rule من المحاضرة 4 وفكرة الـ Pause/Cooldown من المحاضرة 6!"
        ],
        whyOthersWrong: "النظام لسه محتاج Threshold (B غلط)، وده مش بيزود قاموس الكلمات (C) ولا بيسرّعه (D)."
      }
    },
    {
      num: 14,
      questionEn: "A spotter makes 10 decisions per second and 0.01% of them are false accepts. How many false commands occur per hour?",
      options: {
        A: "0.36",
        B: "3.6",
        C: "36",
        D: "360"
      },
      answer: "B",
      hintAr: "احسب الأول إجمالي عدد القرارات في الساعة الواحدة (`10` قرارات/ثانية × `3600` ثانية/ساعة)، وبعدين اضرب الناتج في نسبة القبول الخاطئ (`0.01% = 0.0001`).",
      whyEn: "10 × 3600 = 36 000 decisions per hour; 36 000 × 0.0001 = 3.6.",
      explanationAr: {
        summary: "الساعة فيها 3600 ثانية، وبمعدل 10 قرارات في الثانية يبقى عندنا 10 × 3600 = 36,000 قرار في الساعة. ونسبة 0.01% تساوي 0.01 ÷ 100 = 0.0001. نضربهم: 36,000 × 0.0001 = 3.6 أمر كاذب في الساعة!",
        details: [
          "انتبه جداً لتحويل النسبة المئوية: 1% = 0.01 | 0.1% = 0.001 | 0.01% = 0.0001.",
          "عدد القرارات في الساعة = 10 × 3600 = 36,000.",
          "عدد الأوامر الكاذبة = 36,000 × 0.0001 = 3.6."
        ],
        whyOthersWrong: "0.36 و 36 و 360 كلها أخطاء شائعة في موضع العلامة العشرية عند تحويل 0.01%."
      }
    },
    {
      num: 15,
      questionEn: "Which choice of command words is best?",
      options: {
        A: "Short one-syllable words",
        B: "Words that the lecturer says often, so they are easy to learn",
        C: "Words that sound alike, so they are easy to remember",
        D: "Words of two or three syllables that are not common in a lecture"
      },
      answer: "D",
      hintAr: "عشان النظام ما يتلخبطش بين الأوامر الصوتية، المفروض الكلمات المختارة تكون متشابهة في النطق ولا مختلفة جداً في الصوتيات ومقاطعها واضحة ومش شبه كلام عادي بيتقال كتير؟",
      whyEn: "Longer words separate better, and common words would fire during ordinary speech.",
      explanationAr: {
        summary: "أفضل اختيار لكلمات الأوامر الصوتية هو كلمات من مقطعين أو تلاتة (Two or three syllables) وتكون نادرة في الكلام العادي للمحاضرة ومختلفة صوتياً عن بعض!",
        details: [
          "ليه مقطعين أو تلاتة؟ لأن الكلمات الطويلة شوية فيها معلومات صوتية أكتر بكتير فسهل فصلها بدقة ومبتتكررش بالصدفة.",
          "ليه نادرة في المحاضرة؟ عشان المحاضر ميقولهاش بالغلط أثناء الشرح العادي فتعمل False alarms."
        ],
        whyOthersWrong: "كلمات المقطع الواحد (A) بتتشابه بسهولة، الكلمات الشائعة (B) هتشتغل لوحدها طول المحاضرة، والكلمات المتشابهة في الصوت (C) هتتلخبط مع بعضها."
      }
    },
    {
      num: 16,
      questionEn: "The gesture presenter should obey only the presenter's voice. Which task is that, and what must be kept in mind?",
      options: {
        A: "Tone recognition; it needs pitch",
        B: "Speech recognition; it needs more words",
        C: "Speech detection; it needs a hangover",
        D: "Speaker recognition; a voice print is personal data"
      },
      answer: "D",
      hintAr: "هنا النظام محتاج يجاوب على سؤال «مين» اللي بيتكلم مش «إيه» اللي اتقال. وكمان افتكر الاعتبار الأخلاقي المهم لما تتعامل مع بصمة صوت إنسان.",
      whyEn: "Who said it is a different task from what was said, and it handles personal data.",
      explanationAr: {
        summary: "معرفة 'مين اللي بيتكلم' عشان النظام يطيع صوت المحاضر فقط هي مهمة التعرف على المتحدث (Speaker recognition — سؤال Who)، ولازم نراعي أخلاقياً إن بصمة الصوت (Voice print) تعتبر بيانات شخصية (Personal data) تحتاج موافقة وحماية!",
        details: [
          "فرّق كويس بين: Speech recognition (ماذا قيل؟ — What) و Speaker recognition (مَن قاله؟ — Who)."
        ],
        whyOthersWrong: "التعرف على النبرة (A) والكلام (B) واكتشاف الكلام (C) كلها لا تحدد هوية الشخص المتكلم."
      }
    },
    {
      num: 17,
      questionEn: "Why are the features that work for recognizing words a poor choice for recognizing tone?",
      options: {
        A: "They are too slow to compute",
        B: "They throw the pitch away",
        C: "They only work for one speaker",
        D: "They need a spectrogram with 5 ms frames"
      },
      answer: "B",
      hintAr: "التعرّف على الكلمات محتاج خصائص «تتجاهل» طبقة الصوت والسرعة والعُلو عشان الكلمة تبقى واحدة مهما اختلف المتحدث — بس الحاجات اللي اترمت دي هي بالظبط اللي شايلة النبرة (`tone`)!",
      whyEn: "A statement and a question can use the same words; the difference is in the pitch contour.",
      explanationAr: {
        summary: "الخصائص المصممة للتعرف على الكلمات (زي MFCCs) مصممة عمداً إنها ترمي نبرة/طبقة الصوت (Pitch) عشان نفس الكلمة تتفهم سواء قالها راجل صوته تخين أو ست صوتها رفيع! لكن التعرف على النبرة (زي التفرقة بين سؤال وخبر بنفس الكلمات) بيعتمد أساساً على منحنى الـ Pitch.",
        details: [
          "راجع نفس مبدأ التطبيع من المحاضرة 4: كل خاصية بتتجاهل معلومة مش محتاجاها؛ خصائص الكلمات بتتجاهل الـ Pitch، فلو عاوز النبرة لازم تقيس الـ Pitch صراحة!"
        ],
        whyOthersWrong: "المشكلة ليست السرعة (A) ولا العمل لمتحدث واحد (C — بالعكس هي معمولة عشان تشتغل لكل المتحدثين) ولا 5 ms (D)."
      }
    },
    {
      num: 18,
      questionEn: "Which use of the voice is NOT supported by evidence, according to the lecture?",
      options: {
        A: "Measuring arousal relative to the same speaker's baseline",
        B: "Finding the end of a turn from response time",
        C: "Detecting lies",
        D: "Judging a question against a statement within one language variety"
      },
      answer: "C",
      hintAr: "المحاضرة وضّحت إن في ادعاء شهير عن تحليل الصوت غير مدعوم بأي دليل علمي لأن الصوت بيقيس بس درجة الاستثارة مش الحقيقة الخفية — دوّر على المهمة غير المثبتة علمياً بين الاختيارات.",
      whyEn: "No acoustic sign of lying is known; such systems measure arousal.",
      explanationAr: {
        summary: "كشف الكذب من الصوت (Detecting lies) غير مدعوم بأي دليل علمي! مفيش أي علامة صوتية معروفة للكذب؛ الأنظمة اللي بتدّعي كده بتقيس بس التوتر/الاستثارة (Arousal) وممكن شخص صادق يكون متوتر وشخص كاذب يكون هادي تماماً.",
        details: [
          "أما قياس الاستثارة مقارنة بالحالة الطبيعية لنفس الشخص (A)، وتحديد نهاية الدور في الحوار (B)، وتمييز السؤال من الخبر في نفس اللهجة (D) فهي استخدامات مدعومة علمياً."
        ],
        whyOthersWrong: "A و B و D كلها تطبيقات صوتية لها أساس علمي مقبول بشروطها المذكورة."
      }
    },
    {
      num: 19,
      questionEn: "Reference: \"open the next file\" (4 words). Recognized: \"open next files please\". What is the word error rate?",
      options: {
        A: "25%",
        B: "50%",
        C: "75%",
        D: "100%"
      },
      answer: "C",
      hintAr: "قانون معدل خطأ الكلمات هو `WER = (S + D + I) ÷ N` حيث `N = 4` كلمات في الجملة المرجعية. قارن بين الجملتين كلمة بكلمة وعدّ كام كلمة اتبدّلت (`S`)، وكام كلمة اتحذفت (`D`)، وكام كلمة زيادة اتضافت (`I`)، وبعدين اقسم مجموع الأخطاء على `4`.",
      whyEn: "\"the\" deleted (D = 1), \"file\" → \"files\" (S = 1), \"please\" inserted (I = 1). (1 + 1 + 1) ÷ 4 = 75%.",
      explanationAr: {
        summary: "قانون معدل خطأ الكلمات WER = (S + D + I) ÷ N، حيث N هو عدد كلمات الجملة المرجعية (4 كلمات). هنا عندنا 3 أخطاء: حذف \"the\" (D=1)، استبدال \"file\" بـ \"files\" (S=1)، وإضافة \"please\" (I=1). إذن WER = (1 + 1 + 1) ÷ 4 = 3 ÷ 4 = 75%.",
        details: [
          "Reference (N = 4): open | the | next | file",
          "Recognized:        open | [deleted] | next | files | please [inserted]",
          "D = 1 (the), S = 1 (file→files), I = 1 (please).",
          "WER = (1 + 1 + 1) ÷ 4 = 3 ÷ 4 = 0.75 = 75%."
        ],
        whyOthersWrong: "25% و 50% بتطلع لو نسيت تعد الإضافة أو الحذف أو اعتبرت file و files متطابقتين."
      }
    },
    {
      num: 20,
      questionEn: "Each command word was recorded in its own session, in a different room. The model works perfectly on the recordings and fails in use. Why?",
      options: {
        A: "The sampling rate was too high",
        B: "The model needs more layers",
        C: "The word error rate was computed wrongly",
        D: "The room and the session identify the word, so the model learned the sessions"
      },
      answer: "D",
      hintAr: "كل كلمة اتسجلت في أوضة مختلفة! يعني كل كلمة مرتبطة ببصمة ضوضاء وصدى الأوضة بتاعتها. فكّر النموذج اتعلم يميّز إيه فعلياً بدل الكلمات نفسها؟",
      whyEn: "Record every word in every session, so that nothing but the word separates the classes.",
      explanationAr: {
        summary: "لأن كل كلمة أمر اتسجلت في جلسة وغرفة مختلفة عن الكلمات التانية، فصدى الغرفة وضوضاء الخلفية بتاعة كل جلسة بقت مرتبطة بالكلمة — فالموديل 'استسهل' وتعلّم يميّز الغرفة والجلسة مش الكلمة نفسها! أول ما اتشغّل في غرفة واحدة حقيقية، انهار تماماً.",
        details: [
          "المشكلة دي اسمها Shortcut learning / Confounding variable.",
          "القاعدة الذهبية للتسجيل: سجّل كل الأوامر/الفئات جوه كل جلسة وكل غرفة، عشان ميكونش في أي فرق بين الفئات غير الكلمة نفسها!"
        ],
        whyOthersWrong: "رفع معدل العينات (A) وعدد الطبقات (B) وحساب WER (C) ملهمش أي علاقة بتسريب ظروف التسجيل جوه البيانات."
      }
    }
  ],
  problems: [
    {
      id: "7.1",
      titleEn: "How far may the presenter stand?",
      titleAr: "حساب مستوى الصوت و SNR مع المسافة ومعالجة الضوضاء والصدى",
      introEn: "In a lecture hall the presenter's voice measures 62 dB at 1 m from the mouth. The projector fan and the room give 44 dB of noise everywhere. The level of a voice falls by 6 dB for every doubling of the distance.",
      parts: [
        {
          label: "a",
          questionEn: "Compute the speech level and the signal-to-noise ratio at 0.25 m, 1 m, 2 m and 4 m.",
          directSolutionEn: "0.25 m: 62 + 12 = 74 dB, SNR 30 dB. 1 m: 62 dB, SNR 18 dB. 2 m: 56 dB, SNR 12 dB. 4 m: 50 dB, SNR 6 dB.",
          explanationAr: "القاعدة: كل مضاعفة للمسافة بتنقّص الصوت 6 dB، والعكس كل تنصيف للمسافة بيزوّد الصوت 6 dB. والضوضاء ثابتة 44 dB، فـ SNR = الصوت − 44:\n• عند 1 m (المرجع): الصوت = 62 dB ← SNR = 62 − 44 = 18 dB.\n• عند 0.25 m (تنصيف مرتين: 1 → 0.5 → 0.25): نضيف 6 × 2 = +12 dB ← الصوت = 74 dB ← SNR = 74 − 44 = 30 dB.\n• عند 2 m (مضاعفة مرة): نطرح 6 dB ← الصوت = 56 dB ← SNR = 56 − 44 = 12 dB.\n• عند 4 m (مضاعفة مرتين): نطرح 12 dB ← الصوت = 50 dB ← SNR = 50 − 44 = 6 dB."
        },
        {
          label: "b",
          questionEn: "The command recognizer needs at least 15 dB of signal-to-noise ratio. Between which two distances does it stop working? Estimate the distance.",
          directSolutionEn: "Between 1 m (18 dB) and 2 m (12 dB). 15 dB is 3 dB below the level at 1 m, half a doubling, so about 1.4 m.",
          explanationAr: "المصنّف محتاج SNR ≥ 15 dB:\nعند 1 m كان SNR = 18 dB (شغال)، وعند 2 m نزل لـ 12 dB (وقف!). إذن بيوقف بين 1 m و 2 m.\nالتقدير الدقيق: 15 dB أقل من 18 dB بمقدار 3 dB (يعني نص الـ 6 dB بتاعة المضاعفة)، ونص المضاعفة الهندسية هو √2 ≈ 1.41 ← إذن يشتغل لحد مسافة 1 × 1.41 ≈ 1.4 متر."
        },
        {
          label: "c",
          questionEn: "By how much does the amplitude of the voice change between 1 m and 4 m?",
          directSolutionEn: "Two doublings: −12 dB, so the amplitude falls to about one quarter.",
          explanationAr: "من 1 m إلى 4 m في مضاعفتين للمسافة (هبوط −12 dB).\nبما إن كل −6 dB بتقسم السعة على 2 (للنص)، يبقى −12 dB بتقسم السعة على 2 مرتين (÷4) ← السعة بتقل إلى الربع (One quarter)!"
        },
        {
          label: "d",
          questionEn: "Give three remedies in order of cost. Why does the echo of the hall remain a problem even when the noise is low?",
          directSolutionEn: "Move the microphone closer (a headset or a clip-on microphone); choose a room with soft surfaces; combine several microphones. Echo is the voice itself arriving late over many paths, so it smears every sound over the next ones; it cannot be subtracted like noise.",
          explanationAr: "الحلول الثلاثة مرتبة من الأرخص للأغلى:\n1) تقريب الميكروفون من الفم (سماعة رأس Headset أو مايك مشبك Clip-on) — الأرخص والأكثر فاعلية.\n2) استخدام قاعة بأسطح ناعمة تمتص الصوت (سجاد، ستائر، ألواح عزل).\n3) دمج عدة ميكروفونات (Microphone array / Beamforming).\nوليه الصدى بيفضل مشكلة حتى لو القاعة هادية؟ لأن الصدى هو صوت المتكلم نفسه بيوصل متأخر من مسارات متعددة فبيسيّح كل حرف فوق الحروف اللي بعده ومينفعش نطرحه ببساطة زي الضوضاء الثابتة."
        }
      ],
      quickSummaryEn: "SNR 30, 18, 12 and 6 dB; the recognizer works up to about 1.4 m; the amplitude falls to a quarter at 4 m; a closer microphone is the cheapest fix.",
      overallTakeawayAr: "قانون ذهبي للصوت في الامتحان: تضاعف المسافة = −6 dB = نصف السعة؛ تنصيف المسافة = +6 dB = ضعف السعة؛ ونص المضاعفة (−3 dB) يعني الضرب في √2 ≈ 1.4."
    },
    {
      id: "7.2",
      titleEn: "A speech detector with a hangover",
      titleAr: "تتبع كاشف الكلام بعتبتين وبدون ومع الـ Hangover",
      introEn: "The noise floor of a room was measured at −52 dB. The detector switches on when a frame is above −40 dB (12 dB above the floor) and off when a frame is below −45 dB (7 dB above the floor). Eleven frames have these levels:",
      dataBlock: {
        type: "table",
        headers: ["frame", "1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11"],
        rows: [
          ["dB", "−50", "−43", "−38", "−35", "−42", "−44", "−47", "−39", "−46", "−51", "−50"]
        ]
      },
      postIntroEn: "With a hangover of H frames, the detector stays on for H more frames after the level falls below −45 dB; if the level returns above −45 dB during the hangover, the count restarts.",
      parts: [
        {
          label: "a",
          questionEn: "Why is frame 2 not speech, although it is 9 dB above the noise floor?",
          directSolutionEn: "The detector is off, and it switches on only above −40 dB. −43 dB lies between the two thresholds, so the state does not change.",
          explanationAr: "الكاشف كان مقفول (Off) في الإطار 1 (−50 dB)، وشرط التشغيل (Switch on) هو إن الصوت يعدي فوق −40 dB.\nالإطار 2 قيمته −43 dB، وده رقم واقع في المنطقة الرمادية بين العتبتين (−45 و −40)، ففي آلية العتبتين (Hysteresis) الحالة مش بتتغير وبتفضل Off!"
        },
        {
          label: "b",
          questionEn: "Mark each frame as speech or not with no hangover. How many speech segments are there?",
          directSolutionEn: "Frames 3–6 are speech (frame 3 switches on; −42 and −44 are not below −45). Frame 7 (−47) switches off. Frame 8 (−39) switches on again; frame 9 (−46) switches off. Two segments: 3–6 and 8.",
          explanationAr: "نتتبع إطار بإطار بدون Hangover (يشتغل فوق −40، ويقفل تحت −45):\n• 1 (−50): Off.\n• 2 (−43): Off (لم يصل فوق −40).\n• 3 (−38 > −40): On! (كلام).\n• 4 (−35): On.\n• 5 (−42): لسه فوق −45 ← On.\n• 6 (−44): لسه فوق −45 ← On.\n• 7 (−47 < −45): Off! (انقطعت الجملة).\n• 8 (−39 > −40): On! (كلام تاني).\n• 9 (−46 < −45): Off.\n• 10 (−51) و 11 (−50): Off.\nالنتيجة: مقطعين كلام منفصلين (Two segments): الإطارات [3–6] والإطار [8]."
        },
        {
          label: "c",
          questionEn: "Repeat with a hangover of 2 frames. How many segments are there now, and which frames do they cover?",
          directSolutionEn: "Frame 7 is the first hangover frame (on); frame 8 is above −45, so the count restarts; frames 9 and 10 are the hangover; frame 11 is off. One segment: frames 3–10.",
          explanationAr: "مع Hangover = إطارين (H = 2)، الكاشف بيفضل On لإطارين زيادة بعد الهبوط تحت −45:\n• 1–2: Off.\n• 3–6: On.\n• 7 (−47 < −45): أول إطار في الـ Hangover ← يظل On! (عداد Hangover = 1).\n• 8 (−39 > −45): الصوت رجع فوق −45 أثناء الـ Hangover ← العداد يتصفر ويرجع On طبيعي!\n• 9 (−46 < −45): أول إطار Hangover ← يظل On (عداد = 1).\n• 10 (−51 < −45): تاني إطار Hangover ← يظل On (عداد = 2).\n• 11 (−50 < −45): خلص الـ Hangover ← يقفل Off!\nالنتيجة: مقطع واحد متصل (One segment) يغطي الإطارات [3–10]! شوف إزاي الـ Hangover لحم المقطعين وحافظ على نهاية الكلمة!"
        },
        {
          label: "d",
          questionEn: "The recognizer receives many recordings with the end of the word missing. Which two settings would you change, and in which direction?",
          directSolutionEn: "Lengthen the hangover, and lower the \"off\" threshold (towards the floor), so that quiet endings stay inside the segment.",
          explanationAr: "لما نهايات الكلمات الهادية تكون بتتقص وتضيع، نعدّل إعدادين:\n1) نطوّل مدة الـ Hangover (نزوّد H) عشان يفضل فاتح وقت أطول في آخر الكلمة.\n2) نخفّض عتبة الإيقاف \"off\" threshold (نقرّبها أكتر من أرضية الضوضاء، مثلاً من −45 إلى −48 dB) عشان الأصوات الهادية في آخر الكلمة تفضل محسوبة جوه المقطع."
        }
      ],
      quickSummaryEn: "Without hangover: two segments (3–6 and 8); with a hangover of 2: one segment (3–10).",
      overallTakeawayAr: "في مسائل الديسيبل السالبة، افتكر إن −38 أكبر من −40، وإن −47 أصغر من −45! وتتبع حالة الكاشف وعداد الـ Hangover إطار بإطار بدقة."
    },
    {
      id: "7.3",
      titleEn: "Measuring a voice-command system",
      titleAr: "حساب WER وتحليل نتائج اختبار نظام أوامر صوتية تحت الضوضاء",
      introEn: "Activity 7 tested four voice commands on 32 recordings:",
      dataBlock: {
        type: "table",
        headers: ["condition", "correct", "answered \"nothing\"", "wrong command"],
        rows: [
          ["clean", "32", "0", "0"],
          ["noise at 10 dB", "32", "0", "0"],
          ["noise at 0 dB", "11", "21", "0"],
          ["noise at 10 dB, examples from a quiet room", "14", "18", "0"]
        ]
      },
      parts: [
        {
          label: "a",
          questionEn: "Reference: \"please go to the previous slide\". Recognized: \"please go the previous slides now\". Compute the word error rate.",
          directSolutionEn: "\"to\" deleted (D = 1), \"slide\" → \"slides\" (S = 1), \"now\" inserted (I = 1), N = 6. WER = 3 ÷ 6 = 50%.",
          explanationAr: "نقارن الجملة المرجعية (N = 6 كلمات: please, go, to, the, previous, slide) بالجملة المتعرف عليها (please, go, the, previous, slides, now):\n• \"please\" ✓ | \"go\" ✓\n• \"to\" اتحذفت ← Deletion (D = 1)\n• \"the\" ✓ | \"previous\" ✓\n• \"slide\" اتبدلت بـ \"slides\" ← Substitution (S = 1)\n• \"now\" اتضافت في الآخر ← Insertion (I = 1)\nنطبق القانون: WER = (S + D + I) ÷ N = (1 + 1 + 1) ÷ 6 = 3 ÷ 6 = 0.50 = 50%."
        },
        {
          label: "b",
          questionEn: "Would a system that looks for the word \"previous\" take the right action in (a)? What does this say about the word error rate?",
          directSolutionEn: "Yes: \"previous\" was recognized, so the slide goes back. The word error rate measures the transcript; for commands also report how often the right action was taken.",
          explanationAr: "أيوة! كلمة \"previous\" اتعرفت صح، فالسلايد هيرجع لورا فعلاً والنظام هيعمل التصرف الصح 100% رغم إن الـ WER طالع 50%!\nالدرس المهم: الـ WER بيقيس دقة التفريغ النصي الحرفي (Transcript) بس، أما في أنظمة الأوامر فلازم دايماً نبلّغ كمان عن نسبة تنفيذ الفعل الصحيح (Action accuracy / Task success)."
        },
        {
          label: "c",
          questionEn: "Every error in the table is \"nothing\", never a wrong command. Which part of the recognizer causes this, and why is it the cheaper error for a presenter?",
          directSolutionEn: "The cost threshold: when the nearest stored word is not near enough, the answer is \"nothing\". A missed command can be repeated; a wrong slide change in front of an audience is worse.",
          explanationAr: "السبب إن عمود `wrong command` كله أصفار وكل الأخطاء راحت لعمود `nothing` هو عتبة التكلفة (Cost threshold): لما يكون في شك والضوضاء عالية، الكلفة بتعدّي العتبة فالنظام بيختار يقول 'لا شيء' بدل ما يخمّن أمر غلط.\nليه ده الأرخص للمحاضر؟ لأن الأمر اللي ضاع سهل المحاضر يكرره تاني، لكن تقليب سلايد غلط أو قفل العرض قدام الجمهور أسوأ وأحرج بكتير!"
        },
        {
          label: "d",
          questionEn: "Explain the last row. What rule for recording stored examples follows from it?",
          directSolutionEn: "With stored examples from a quiet room only, noisy commands are far from every example, so their costs rise above the threshold (14 of 32 instead of 32). Record the stored examples in the conditions of use: with the same noise, distance and microphone.",
          explanationAr: "بص على الفرق الرهيب بين الصف التاني (noise at 10 dB ← 32/32 صح!) والصف الرابع (نفس الضوضاء 10 dB بس القوالب متسجلة في غرفة هادية ← وقعت إلى 14/32 بس!).\nالتفسير: لما القوالب تكون متسجلة في هدوء تام، الأوامر اللي فيها ضوضاء بتكون بعيدة جداً عنها في الخصائص فتكلفتها تعدّي العتبة وتترفض كـ \"nothing\".\nالقاعدة الذهبية: سجّل القوالب/الأمثلة المخزنة في نفس ظروف الاستخدام الحقيقية (Domain matching) — بنفس نوع الميكروفون والمسافة ومستوى الضوضاء!"
        }
      ],
      quickSummaryEn: "WER = 50% but the action is right; errors are \"nothing\" because of the cost threshold; record examples in the conditions of use.",
      overallTakeawayAr: "افتكر إن WER يُقسم دايماً على عدد كلمات المرجع N فقط، وإن مطابقة ظروف التسجيل مع ظروف الاستخدام الحقيقية بترفع الأداء من 14/32 إلى 32/32 بدون تغيير سطر كود واحد!"
    }
  ]
});
