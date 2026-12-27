window.registerLecture('pattern', {
  id: 1,
  number: 1,
  pdfId: 'pattern-lec-1',
  badgeAr: 'المحاضرة 1',
  headerLabelEn: 'Lecture 01',
  titleEn: 'Introduction to Pattern Recognition',
  titleAr: 'مقدمة في التعرف على الأنماط ومراحل النظام وتقسيم البيانات',
  subtitleAr: 'تعريف Pattern و Class، التطبيقات التسعة، مراحل النظام التسع، حساب حجم العينة، طرق تقسيم البيانات الخمس، Curse of Dimensionality، PCA vs LDA، وأنواع التعلم',
  mcqs: [
    {
      num: 1,
      type: "mcq",
      questionEn: "Which statement BEST distinguishes a 'Pattern', a 'Class', 'Pattern Recognition', and 'Classification' according to Lecture 01?",
      options: {
        A: "A Pattern is a group of identical objects; a Class is a single raw measurement; Classification is only used when there is a single category",
        B: "A Pattern includes all objects we might want to classify; a Class is a collection of similar (not necessarily identical) objects sharing common attributes; Pattern Recognition captures and identifies a pattern as a member of a known class; Classification sorts an object into one of several categories",
        C: "A Pattern must always be a 2D digital image; a Class requires objects to be 100% identical; Pattern Recognition and Classification exclude non-visual data such as speech or medical measurements",
        D: "A Class is the raw physical sensor hardware; a Pattern is the final output decision; Classification occurs before any data are observed"
      },
      answer: "B",
      hintAr: {
        questionExplain: "السؤال يطلب التفريق الدقيق بين أربعة مصطلحات تأسيسية في `Slides 5–6`: النمط `Pattern`، الفئة `Class`، التعرف على الأنماط `Pattern Recognition`، والتصنيف `Classification`.",
        conceptClue: "تذكّر مثال الحروف المكتوبة بخط اليد `A` و `B` ومثال صور الوجوه: هل كل حروف `A` متطابقة تماماً أم «متشابهة» وليست بالضرورة متطابقة؟ وهل النمط محصور في الصور فقط أم يشمل الصوت والإيميل والقياسات الطبية؟",
        watchOut: "انتبه من فخ كلمة `identical` (متطابقة تماماً) وفخ حصر الأنماط في الصور فقط — فالأنماط تشمل الصوت والإيميلات والقياسات الطبية وغيرها."
      },
      whyEn: "Slides 5–6: Pattern = any object we want to classify (digit image, voice, email, medical measurement, face); Class = collection of similar, not necessarily identical objects sharing common attributes; Pattern Recognition identifies a pattern as belonging to a known class; Classification sorts an object into one of several classes.",
      explanationAr: {
        questionExplain: "السؤال يختبر التعريفات الأساسية الأربعة التي افتتحت بها المحاضرة الأولى في `Slides 4–6`.",
        summary: "النمط `Pattern` هو أي كائن نرغب في تصنيفه، والفئة `Class` هي مجموعة كائنات متشابهة (وليس بالضرورة متطابقة) تشترك في صفات عامة ومميزة عن غيرها، والتعرف على الأنماط `Pattern Recognition` هو التقاط النمط وتمييز انتمائه لفئة معروفة، بينما التصنيف `Classification` هو فرز الكائن داخل إحدى الفئات المتعددة.",
        details: [
          "في `Slide 5`: الحروف المكتوبة بخط اليد كلها أمثلة على `Pattern`، بينما فئة `Class A` وفئة `Class B` تجمعان كائنات متشابهة وليست متطابقة وتتمايز عن بعضها.",
          "في `Slide 6`: الأنماط لا تقتصر على الصور، بل تشمل: صورة رقم مكتوب باليد `handwritten digit`، صوت بشري `human voice`، رسالة بريد إلكتروني `email message`، قياس طبي `medical measurement`، أو وجه في صورة `face in a photograph`.",
          "الهدف العام للعلم (`Slides 4 & 6`): إعطاء الآلات قدرات مشابهة للبشر لملاحظة البيئة `observe the environment` وتعلم تمييز الأنماط واتخاذ قرارات سليمة حول فئاتها."
        ],
        whyOthersWrong: "• الاختيار (A): خاطئ لأنه عكس تعريفي `Pattern` و `Class`، كما أن `Classification` يُستخدم عندما توجد عدة فئات `several categories` وليس فئة واحدة.\n• الاختيار (C): خاطئ لأن النمط ليس محصوراً في الصور (`Slide 6` يذكر الصوت والإيميل والقياسات الطبية)، والفئة لا تشترط التطابق التام `100% identical`.\n• الاختيار (D): خاطئ لأن المستشعرات والقرار النهائي مراحل ضمن نظام التصنيف وليست تعريفات لـ `Class` و `Pattern`."
      }
    },
    {
      num: 2,
      type: "mcq",
      questionEn: "In the Applications of Pattern Recognition table (Slide 7), which mapping of (Problem Domain → Application → Input Pattern → Pattern Class) is COMPLETELY CORRECT?",
      options: {
        A: "Bioinformatics → Sequence Analysis → DNA/Protein sequence → Known type of genes/patterns; and Industrial automation → Printed circuit board inspection → Intensity or range image → Defective / non-defective nature of product",
        B: "Data mining → Internet search → Text document → Alphanumeric characters / words",
        C: "Document classification → Reading machine for the blind → Points in multi-dimension space → Compact and well-separated clusters",
        D: "Document image analysis → Printed circuit board inspection → DNA/Protein sequence → Semantic categories"
      },
      answer: "A",
      hintAr: {
        questionExplain: "السؤال يختبر جدول التطبيقات الخمسة الأولى في `Slide 7` ومطابقة كل مجال مع التطبيق والمدخل والفئة الناتجة.",
        conceptClue: "راجع الصفوف الخمسة في `Slide 7`: ركّز على مدخلات ومخرجات `Bioinformatics` و `Industrial automation`، وقارنها بمدخلات `Data mining` (`Points in multi-dimension space`) و `Document classification` (`Text document`) و `Document image analysis` (`Document image`).",
        watchOut: "الاختيارات الخاطئة تخلط أعمدة الجدول بين المجالات الخمسة (مثل خلط `Document classification` مع `Document image analysis` أو `Data mining`)."
      },
      whyEn: "Slide 7 table: Bioinformatics maps to Sequence Analysis (DNA/Protein sequence → Known type of genes/patterns) and Industrial automation maps to PCB inspection (Intensity or range image → Defective / non-defective nature of product).",
      explanationAr: {
        questionExplain: "السؤال يطلب تحديد الصفوف المطابقة تماماً لجدول تطبيقات التعرف على الأنماط في `Slide 7`.",
        summary: "الاختيار الصحيح يطابق بدقة مجالي `Bioinformatics` (تحليل تسلسل `DNA/Protein` لتصنيف الجينات/الأنماط المعروفة) و `Industrial automation` (فحص لوحات `PCB` من صور `Intensity or range image` لتحديد هل المنتج سليم أم معيب `Defective / non-defective`).",
        details: [
          "الجدول الكامل في `Slide 7` يضم `5` مجالات: `Bioinformatics` (`Sequence Analysis` ← `DNA/Protein sequence` ← `Known type of genes/patterns`).",
          "`Data mining`: التطبيق `Searching for meaningful patterns` ← المدخل `Points in multi-dimension space` ← الفئة `Compact and well-separated clusters`.",
          "`Document classification`: التطبيق `Internet search` ← المدخل `Text document` ← الفئة `Semantic categories`.",
          "`Document image analysis`: التطبيق `Reading machine for the blind` ← المدخل `Document image` ← الفئة `Alphanumeric characters / words`.",
          "`Industrial automation`: التطبيق `Printed circuit board inspection` ← المدخل `Intensity or range image` ← الفئة `Defective / non-defective nature of product`."
        ],
        whyOthersWrong: "• الاختيار (B): خاطئ لأنه خلط بين `Data mining` و `Document classification` و `Document image analysis`.\n• الاختيار (C): خاطئ لأنه نسب تطبيق `Reading machine for the blind` ومدخلات/فئات `Data mining` إلى `Document classification`.\n• الاختيار (D): خاطئ لأنه خلط بين أربعة صفوف مختلفة في الجدول."
      }
    },
    {
      num: 3,
      type: "mcq",
      questionEn: "According to the second Applications table (Slide 8), which Problem Domain uses a 'Multispectral image' as its Input Pattern to classify 'Land use categories, growth pattern of crops'?",
      options: {
        A: "Multimedia database retrieval",
        B: "Biometric recognition",
        C: "Speech recognition",
        D: "Remote sensing"
      },
      answer: "D",
      hintAr: {
        questionExplain: "السؤال يختبر المجالات الأربعة في جدول `Slide 8`، ويسأل عن المجال الذي يأخذ صورة متعددة الأطياف `Multispectral image` كمدخل لتصنيف استخدامات الأراضي ونمو المحاصيل.",
        conceptClue: "اربط كلمة `Multispectral image` (صور الأقمار الصناعية متعددة الأطياف) وتطبيق `Forecasting crop yield` (التنبؤ بإنتاجية المحاصيل) بأحد المجالات الأربعة في `Slide 8`.",
        watchOut: "لا تخلط بين الصور متعددة الأطياف الخاصة بالاستشعار عن بعد وبين مقاطع الفيديو `Video clip` أو صور الوجه والقزحية والبصمة."
      },
      whyEn: "Slide 8 table: Remote sensing → Application: Forecasting crop yield → Input Pattern: Multispectral image → Pattern Class: Land use categories, growth pattern of crops.",
      explanationAr: {
        questionExplain: "السؤال يختبر حفظ وفهم التطبيقات الأربعة في الجزء الثاني من جدول تطبيقات التعرف على الأنماط (`Slide 8`).",
        summary: "الاستشعار عن بعد `Remote sensing` هو المجال الذي يستخدم `Multispectral image` كمدخل في تطبيق التنبؤ بإنتاجية المحاصيل `Forecasting crop yield` لتصنيف `Land use categories, growth pattern of crops`.",
        details: [
          "الصفوف الأربعة الكاملة في `Slide 8` هي:",
          "1) `Multimedia database retrieval`: التطبيق `Internet search` ← المدخل `Video clip` ← الفئة `Video genres e.g. action, dialogue etc`.",
          "2) `Biometric recognition`: التطبيق `Personal identification` ← المدخل `Face, iris & fingerprint` ← الفئة `Authorized user for access control`.",
          "3) `Remote sensing`: التطبيق `Forecasting crop yield` ← المدخل `Multispectral image` ← الفئة `Land use categories, growth pattern of crops`.",
          "4) `Speech recognition`: التطبيق `Telephone directory enquiry with operator` ← المدخل `Speech waveform` ← الفئة `Spoken words`."
        ],
        whyOthersWrong: "• الاختيار (A): خاطئ لأن `Multimedia database retrieval` يأخذ `Video clip` ويصنف أنواع الفيديو `Video genres`.\n• الاختيار (B): خاطئ لأن `Biometric recognition` يأخذ `Face, iris & fingerprint` للتحقق من المستخدم المصرح له.\n• الاختيار (C): خاطئ لأن `Speech recognition` يأخذ `Speech waveform` لتصنيف الكلمات المنطوقة `Spoken words`."
      }
    },
    {
      num: 4,
      type: "mcq",
      questionEn: "In the General Classification System (Slides 9 & 13), which pair CORRECTLY matches Stage 2 (Data Acquisition / Sensing) and Stage 3 (Pre-processing)?",
      options: {
        A: "Stage 2 removes noise and deskews the image; Stage 3 uses spell-checking to correct character output",
        B: "Stage 2 is the real-world physical scene itself; Stage 3 maps feature vectors to target classes via SVM",
        C: "Stage 2 transduces physical signals into digital data using sensors (addressing bandwidth and resolution); Stage 3 cleans, normalizes, and enhances the raw digital signal via noise filtering, contrast enhancement, deskewing, or thresholding",
        D: "Stage 2 computes low-dimensional vector embeddings; Stage 3 routes defective products on an assembly line"
      },
      answer: "C",
      hintAr: {
        questionExplain: "السؤال يسأل عن التطابق الصحيح لوظيفتي المرحلة الثانية `Data Acquisition / Sensing` والمرحلة الثالثة `Pre-processing` في نظام التصنيف العام (`Slides 9 & 13`).",
        conceptClue: "فرّق بين «تحويل الإشارة الفيزيائية إلى بيانات رقمية عبر حساسات مثل الكاميرا والميكروفون» (وما يتعلق بها من `bandwidth` و `resolution`)، وبين «تنظيف وتنقية الإشارة الرقمية الخام من الضوضاء والتشوهات» مثل `noise filtering` و `deskewing` و `thresholding`.",
        watchOut: "لا تخلط بين البيئة الفيزيائية نفسها (المرحلة `1`) وبين عملية الاستشعار والتحويل الرقمي (المرحلة `2`)، ولا بين تنظيف الضوضاء (المرحلة `3`) وبين تصحيح السياق بعد التصنيف (المرحلة `8`)."
      },
      whyEn: "Slides 9 & 13: Stage 2 (Data Acquisition/Sensing) transduces physical signals into digital data via hardware sensors (measuring physical variables; key issues: bandwidth, resolution). Stage 3 (Pre-processing) cleans, normalizes, and enhances the raw signal (noise filtering, contrast enhancement, dynamic range normalization, deskewing, thresholding).",
      explanationAr: {
        questionExplain: "السؤال يختبر الفارق الدقيق بين المراحل الثلاث الأولى من نظام التصنيف العام الموضح في `Slide 9` وملخص `Slide 13`.",
        summary: "المرحلة الثانية `Data Acquisition / Sensing` تحوّل الإشارات الفيزيائية إلى بيانات رقمية عبر حساسات (مثل الكاميرات والميكروفونات والماسحات) وتهتم بقضايا مثل `bandwidth` و `resolution`، بينما المرحلة الثالثة `Pre-processing` تنظف وتطبع وتحسن الإشارة الرقمية الخام لتقليل الضوضاء `noise` وإزالة الشوائب `artifacts`.",
        details: [
          "المرحلة `1` (`Physical Environment`): المصدر الحقيقي في العالم الواقعي (مستند مكتوب باليد، وجه أمام كاميرا، موجة صوتية).",
          "المرحلة `2` (`Data Acquisition / Sensing`): قياس المتغيرات الفيزيائية وتحويلها لبيانات رقمية مثل مصفوفة بكسلات `matrix of digital pixel values` أو إشارة صوتية رقمية `sampled digital audio signal`، وأبرز قضاياها في `Slide 13` هما `bandwidth` و `resolution`.",
          "المرحلة `3` (`Pre-processing`): تشمل عمليات مثل `Noise filtering`، `Contrast enhancement`، `Dynamic range normalization`، تعديل الميل `Deskewing`، وتحديد العتبة `Thresholding`."
        ],
        whyOthersWrong: "• الاختيار (A): خاطئ لأنه وضع عمليات `Pre-processing` في المرحلة `2`، ووضع مثال `Post-processing` (`spell-checking`) في المرحلة `3`.\n• الاختيار (B): خاطئ لأن المشهد الفيزيائي هو المرحلة `1`، واستخدام `SVM` هو المرحلة `7` (`Classification`).\n• الاختيار (D): خاطئ لأن حساب `vector embeddings` يخص المرحلة `5` (`Feature Extraction`)، وتوجيه المنتج المعيب يخص المرحلة `9` (`Decision`)."
      }
    },
    {
      num: 5,
      type: "mcq",
      questionEn: "How do Stage 4 (Segmentation) and Stage 5 (Feature Extraction) differ in the General Classification System (Slide 10)?",
      options: {
        A: "Segmentation partitions pre-processed data to isolate target objects from the background or adjacent entities; Feature Extraction computes informative, low-dimensional measurements (e.g., edges, textures, shapes, spectral coefficients) from the segmented region while discarding irrelevant variance",
        B: "Segmentation reduces feature vector dimensions using PCA; Feature Extraction converts optical light waves into raw analog voltages",
        C: "Segmentation assigns a final class label using a trained Decision Tree; Feature Extraction applies spell-checking to refine the predicted label",
        D: "Segmentation and Feature Extraction are identical stages that always occur after the final Decision stage"
      },
      answer: "A",
      hintAr: {
        questionExplain: "السؤال يقارن بين المرحلة الرابعة `Segmentation` والمرحلة الخامسة `Feature Extraction` في `Slide 10`.",
        conceptClue: "تخيل سطر نص مكتوب باليد أو صورة فيها وجه إنسان: أيهما «يفصل كل حرف على حدة أو يضع إطاراً حول الوجه لعزله عن الخلفية»، وأيهما «يحسب قياسات موجزة ومعبرة مثل الحواف `edges` والنسيج `textures` والأشكال الهندسية `geometrical shapes` لإيجاد تمثيل جديد للنمط»؟",
        watchOut: "رتّب المراحل في ذهنك: أولاً نعزل الكائن المستهدف عن الخلفية (`Segmentation`)، ثم نستخلص خصائصه المميزة (`Feature Extraction`)."
      },
      whyEn: "Slide 10: Segmentation isolates meaningful components/ROIs from the background or adjacent entities (e.g., individual letters, bounding a face, active speech regions). Feature Extraction computes informative, low-dimensional features (edges, textures, shapes, spectral coefficients, embeddings) while discarding irrelevant variance.",
      explanationAr: {
        questionExplain: "السؤال يختبر دور كل من مرحلتي التجزئة `Segmentation` واستخراج الخصائص `Feature Extraction` في `Slide 10`.",
        summary: "مرحلة `Segmentation` تفصل الكائنات المستهدفة أو مناطق الاهتمام `regions of interest` عن الخلفية أو الكائنات المجاورة، بينما مرحلة `Feature Extraction` تحسب قياسات منخفضة الأبعاد وغنية بالمعلومات من المنطقة المجزّأة لتمثيل الخصائص الجوهرية للنمط مع تجاهل التباين غير المهم.",
        details: [
          "أمثلة `Segmentation` في `Slide 10`: عزل الحروف الفردية من سطر نص مكتوب باليد، إحاطة وجه بشري داخل إطار صورة `bounding a human face`، أو اكتشاف مناطق الكلام النشط في إشارة صوتية `active speech regions`.",
          "أمثلة `Feature Extraction` في `Slide 10`: حساب الحواف `edges`، النسيج `textures`، الأشكال الهندسية `geometrical shapes`، المعاملات الطيفية `spectral coefficients`، أو التضمينات المتجهة `vector embeddings`.",
          "الهدف المختصر في `Slide 10 & 13` لاستخراج الخصائص هو: إيجاد تمثيل جديد بدلالة الخصائص `find new representation in terms of features`."
        ],
        whyOthersWrong: "• الاختيار (B): خاطئ لأن `Segmentation` لا تقوم بتقليص أبعاد بـ `PCA`، كما أن تحويل الضوء إلى إشارة رقمية يحدث في `Data Acquisition / Sensing`.\n• الاختيار (C): خاطئ لأن إسناد الفئة بـ `Decision Tree` هو `Classification`، والتدقيق الإملائي هو `Post-processing`.\n• الاختيار (D): خاطئ لأنهما مرحلتان متمايزتان وتقعان قبل التصنيف والقرار النهائي وليس بعدهما."
      }
    },
    {
      num: 6,
      type: "mcq",
      questionEn: "In Stages 6 & 7 of the General Classification System (Slide 11), what is passed to the Classification stage, and what does the external side arrow entering Classification represent?",
      options: {
        A: "Raw unprocessed optical waves are passed in, and the side arrow represents hardware sensor noise",
        B: "A structured numeric feature vector x = [x₁, x₂, …, xₙ] is passed in, and the side arrow represents external inputs such as prior domain knowledge, labeled training datasets, or pre-computed class models used to establish decision boundaries",
        C: "Only binary ASCII characters are passed in, and the side arrow represents post-processing spell-check dictionaries",
        D: "A single scalar reward value is passed in, and the side arrow represents the final actionable actuator command"
      },
      answer: "B",
      hintAr: {
        questionExplain: "السؤال يسأل عن المرحلة السادسة `Features` والمرحلة السابعة `Classification` في `Slide 11`، وبالذات عن شكل المدخل للمصنف ومعنى السهم الجانبي `side arrow` في المخطط.",
        conceptClue: "انظر لصندوق `Features` قبل `Classification`: إنه متجه رقمي منظم `x = [x₁, x₂, …, xₙ]` (مثل الطول والعرض ونسبة الأبعاد والانحناء وكثافة البكسلات). وما الذي يعتمد عليه المصنف من خارج التدفق الرئيسي ليبني حدود القرار `boundary conditions`؟",
        watchOut: "تذكّر وجود مربع `Model Learning` بجانب `Classification` في `Slide 11`: المصنف يحتاج نماذج متعلَّمة ومعرفة مسبقة بالمجال وبيانات تدريب مصنّفة!"
      },
      whyEn: "Slide 11: Stage 6 produces the structured numeric feature vector x = [x₁, x₂, …, xₙ] (e.g., height, width, aspect ratio, curvature, pixel density). Stage 7 (Classification) maps it to a target class using a learned model (SVM, Neural Networks, Decision Trees) supported by external inputs: prior domain knowledge, labeled training datasets, or pre-computed class models.",
      explanationAr: {
        questionExplain: "السؤال يغطي تفاصيل المرحلتين السادسة والسابعة ومفهوم `Model Learning` في `Slide 11`.",
        summary: "المصنف يستقبل متجه الخصائص الرقمي المنظّم `x = [x₁, x₂, …, xₙ]` (المرحلة `6`)، بينما يمثل السهم الجانبي الخارجي مدخلات مثل المعرفة المسبقة بالمجال `prior domain knowledge`، ومجموعات التدريب المصنفة `labeled training datasets`، أو نماذج الفئات المحسوبة مسبقاً `pre-computed class models` لبناء حدود القرار.",
        details: [
          "مثال متجه الخصائص في `Slide 11`: `x = [x₁, x₂, …, xₙ]` يمثل الطول `height`، العرض `width`، نسبة الأبعاد `aspect ratio`، الانحناء `curvature`، وتوزيع كثافة البكسلات `pixel density distribution`.",
          "تعريف `Model Learning` في `Slide 11`: تعلم دالة ربط بين الخصائص ومجموعات الأنماط والفئات `Learning a mapping between features, pattern groups and categories`.",
          "أمثلة نماذج التصنيف المذكورة في `Slide 11`: `SVM`، الشبكات العصبية `Neural Networks`، وأشجار القرار `Decision Trees`."
        ],
        whyOthersWrong: "• الاختيار (A): خاطئ لأن الموجات الضوئية الخام موجودة في `Physical Environment`، والضوضاء ليست المدخل الخارجي للمصنف.\n• الاختيار (C): خاطئ لأن عرض حرف `ASCII` يخص `Decision`، وقاموس التدقيق الإملائي يخص `Post-processing`.\n• الاختيار (D): خاطئ لأن المكافأة العددية `scalar reward` تخص `Reinforcement Learning`، والأمر التنفيذي النهائي يخص مرحلة `Decision`."
      }
    },
    {
      num: 7,
      type: "mcq",
      questionEn: "In a character recognition system, a preliminary classifier outputs 'c-a-t-e', and a language model/spell-checker refines it to 'cat' before displaying the final ASCII text. Which two stages of the General Classification System (Slide 12) perform these two actions respectively?",
      options: {
        A: "Pre-processing, then Segmentation",
        B: "Feature Extraction, then Classification",
        C: "Data Acquisition, then Model Learning",
        D: "Post-processing, then Decision"
      },
      answer: "D",
      hintAr: {
        questionExplain: "السؤال يطبق المثال الحرفي في `Slide 12` (`\"c-a-t-e\"` ← `\"cat\"` ثم عرض نص `ASCII`) ويسأل عن اسمي المرحلتين الأخيرتين في نظام التصنيف العام.",
        conceptClue: "المرحلة الأولى في السؤال «تستغل السياق وتقيّم الثقة لتصحيح النتيجة الأولية للمصنف وتقليل الـ `false positives`»، والمرحلة الثانية «تُخرج الفعل النهائي القابل للتنفيذ» مثل عرض الحرف أو فتح قفل الجهاز.",
        watchOut: "لا تخلط بين `Pre-processing` (تنقية الإشارة قبل استخراج الخصائص) وبين `Post-processing` (تنقيح نتيجة التصنيف بعد المصنف باستخدام السياق ودمج الخبراء)."
      },
      whyEn: "Slide 12: Stage 8 (Post-processing) refines the preliminary classification using context, confidence evaluation, and combination of experts (e.g., changing 'c-a-t-e' to 'cat'). Stage 9 (Decision) delivers the final actionable output (e.g., displaying the recognized ASCII character, unlocking a device, issuing a medical alert, or routing a defective product).",
      explanationAr: {
        questionExplain: "السؤال يختبر المرحلتين الثامنة `Post-processing` والتاسعة `Decision` وأمثلتهما المباشرة في `Slide 12`.",
        summary: "تصحيح `'c-a-t-e'` إلى `'cat'` باستخدام نمذجة اللغة/التدقيق الإملائي يتم في مرحلة المعالجة اللاحقة `Post-processing` (المرحلة `8`)، بينما عرض النص النهائي بصيغة `ASCII` هو مرحلة القرار النهائي `Decision` (المرحلة `9`).",
        details: [
          "الركائز الثلاث لمرحلة `Post-processing` في `Slide 12` هي: (1) تقييم الثقة في القرارات `Evaluation of confidence in decisions`، (2) استغلال السياق لتحسين الأداء `Exploitation of context to improve performance`، (3) دمج الخبراء `Combination of experts` — بهدف تقليل الإنذارات الكاذبة `reduce false positives`.",
          "أمثلة مرحلة `Decision` (المخرج النهائي القابل للتنفيذ) في `Slide 12`: عرض حرف `ASCII` المتعرَّف عليه، فتح قفل جهاز `unlocking a device`، إصدار تنبيه طبي آلي `automated medical alert`، أو تحويل منتج معيب على خط الإنتاج الصناعي."
        ],
        whyOthersWrong: "• الاختيار (A): خاطئ لأن `Pre-processing` و `Segmentation` تحدثان في بداية النظام قبل التصنيف.\n• الاختيار (B): خاطئ لأن `Feature Extraction` و `Classification` تنتجان النتيجة الأولية `'c-a-t-e'` قبل تنقيحها.\n• الاختيار (C): خاطئ لأن `Data Acquisition` تحويل حسي أولي و `Model Learning` تدريب للنموذج."
      }
    },
    {
      num: 8,
      type: "mcq",
      questionEn: "What is the exact 5-step sequence of the Pattern Recognition Design Cycle (Slide 14), and which dataset split and augmentation examples are listed under Step 1 (Collect Data)?",
      options: {
        A: "Train classifier → Collect data → Select model → Evaluate classifier → Select features; split 50%/50% with no validation set",
        B: "Collect data → Evaluate classifier → Train classifier → Select features → Select model; split 90%/5%/5%",
        C: "Collect data → Select features → Select model → Train classifier → Evaluate classifier; example split Training 70% / Validation 15% / Test 15%, with augmentation such as rotations, cropping, and noise injection",
        D: "Select model → Select features → Collect data → Evaluate classifier → Train classifier; augmentation includes only deleting missing rows"
      },
      answer: "C",
      hintAr: {
        questionExplain: "السؤال يسأل عن الترتيب الدقيق للمراحل الخمس في دورة تصميم نظام التعرف على الأنماط `Design Cycle` (`Slide 14`)، مع نسب تقسيم البيانات وأمثلة `Data Augmentation`.",
        conceptClue: "تتبّع السلسلة المنطقية للدوائر الخمس أعلى `Slide 14`: تبدأ بجمع البيانات، ثم اختيار الخصائص، ثم اختيار النموذج، ثم تدريب المصنف، ثم تقييمه! وتذكر النسب المئوية الثلاثية الشائعة في نفس السلايد (`70%` و `15%` و `15%`).",
        watchOut: "لاحظ أن `Data Augmentation` (الدوران والقص وحقن الضوضاء) ذُكرت تحت بند `Data Preprocessing & Cleaning` ضمن خطوة `1. Collect Data`."
      },
      whyEn: "Slide 14: Design Cycle order is Collect data → Select features → Select model → Train classifier → Evaluate classifier. Under Collect Data: Training (e.g., 70%), Validation (e.g., 15%), Test (e.g., 15%), plus preprocessing/cleaning and data augmentation (rotations, cropping, noise injection).",
      explanationAr: {
        questionExplain: "السؤال يختبر عناصر `Slide 14` كاملة: مراحل دورة التصميم الخمس وتقنيات مرحلة جمع البيانات `Collect Data`.",
        summary: "الترتيب الصحيح لدورة التصميم هو: `Collect data → Select features → Select model → Train classifier → Evaluate classifier`، ومن أمثلة تقسيم البيانات في الخطوة الأولى: `Training 70%` و `Validation 15%` و `Test 15%`، مع تعزيز البيانات `data augmentation` عبر `rotations` و `cropping` و `noise injection`.",
        details: [
          "الخطوة `1. Collect Data` في `Slide 14` تتضمن ثلاثة فروع رئيسية:",
          "• `Data Acquisition`: عبر الحساسات `sensors`، التقاط الصور الرقمية، التسجيلات الصوتية، أو `web scraping`.",
          "• `Data Split`: تقسيم العينات إلى `Training (e.g., 70%)` و `Validation (e.g., 15%)` و `Test (e.g., 15%)`.",
          "• `Data Preprocessing & Cleaning`: إزالة الضوضاء `denoising`، التطبيع/التدريج `scaling/normalization`، معالجة القيم المفقودة `handling missing values`، وتعزيز البيانات `data augmentation` (تدوير، قص، حقن ضوضاء)."
        ],
        whyOthersWrong: "• الاختيار (A): خاطئ لأن الترتيب مقلوب (لا يمكن تدريب مصنف قبل جمع البيانات) والنسب لا تطابق السلايد.\n• الاختيار (B): خاطئ لأن التقييم لا يسبق التدريب واختيار الخصائص.\n• الاختيار (D): خاطئ لأن الترتيب غير صحيح وحذف الصفوف المفقودة ليس `data augmentation`."
      }
    },
    {
      num: 9,
      type: "mcq",
      questionEn: "To answer the Core Question in Data Collection — 'How do we ensure our sample dataset is large enough and representative of the true underlying distribution?' (Slide 15) — which of the following lists ALL FIVE recommended steps?",
      options: {
        A: "(1) Determine sample size via statistical power analysis or learning curves, (2) Ensure diversity across groups/conditions/scenarios, (3) Random sampling to reduce selection bias, (4) Compare distributions with true population, (5) Validate on an independent representative test set",
        B: "(1) Train and test on the same data, (2) Remove all minority groups, (3) Select samples manually by convenience, (4) Ignore population distributions, (5) Deploy without a test set",
        C: "(1) Collect exactly 100 samples for every task, (2) Duplicate training samples 10 times, (3) Apply PCA before sensing, (4) Skip validation, (5) Use only one sensor condition",
        D: "(1) Maximize selection bias, (2) Minimize diversity so accuracy reaches 100%, (3) Avoid random sampling, (4) Use non-independent test data, (5) Never plot learning curves"
      },
      answer: "A",
      hintAr: {
        questionExplain: "السؤال يختبر الخطوات الخمس في `Slide 15` لضمان أن تكون عينة البيانات كبيرة بما يكفي `large enough` وممثِّلة للتوزيع الحقيقي `representative`.",
        conceptClue: "ابحث عن الاختيار الذي يجمع: تحديد حجم العينة (`statistical power analysis` أو `learning curves`) + التنوع `diversity` + الاختيار العشوائي `random sampling` لتقليل `selection bias` + مقارنة التوزيعات + التحقق على مجموعة اختبار مستقلة.",
        watchOut: "الاختيار العشوائي هدفه «تقليل» تحيز الاختيار `reduce selection bias`، والتقييم النهائي يجب أن يكون على مجموعة اختبار «مستقلة» وممثِّلة."
      },
      whyEn: "Slide 15 lists the 5 steps to ensure a sample dataset is large enough and representative: (1) Determine sample size (statistical power analysis / learning curves), (2) Ensure diversity, (3) Random sampling (reduce selection bias), (4) Compare distributions with true population, (5) Validate on an independent, representative test dataset.",
      explanationAr: {
        questionExplain: "السؤال يغطي السؤال المحوري وخطواته الخمس لضمان جودة وحجم وتمثيل البيانات في `Slide 15`.",
        summary: "لضمان أن العينة كبيرة وممثِّلة للتوزيع الحقيقي، نطبق الخطوات الخمس: تحديد حجم العينة، ضمان التنوع، أخذ العينات عشوائياً لتقليل تحيز الاختيار، مقارنة التوزيعات مع المجتمع الحقيقي، والتحقق على مجموعة اختبار مستقلة وممثِّلة.",
        details: [
          "1) `Determine sample size`: استخدام تحليل القوة الإحصائية `statistical power analysis` أو منحنيات التعلم `learning curves` لمعرفة العدد المطلوب من العينات.",
          "2) `Ensure diversity`: تضمين بيانات من مجموعات وظروف وسيناريوهات مختلفة `different groups, conditions, and scenarios`.",
          "3) `Random sampling`: اختيار العينات عشوائياً لتقليل تحيز الاختيار `reduce selection bias`.",
          "4) `Compare distributions`: مقارنة خصائص العينة بالتوزيع الحقيقي للمجتمع `true population distribution`.",
          "5) `Validate`: اختبار النموذج على مجموعة اختبار مستقلة وممثِّلة `independent, representative test dataset`."
        ],
        whyOthersWrong: "• الاختيار (B): خاطئ لأن التدريب والاختبار على نفس البيانات وحذف المجموعات والاختيار غير العشوائي تدمر التمثيل والتعميم.\n• الاختيار (C): خاطئ لأن حجم العينة لا يكون ثابتاً على `100` لكل مسألة وتكرار البيانات لا يخلق تنوعاً حقيقياً.\n• الاختيار (D): خاطئ لأنه يعكس كل مبدأ إحصائي صحيح (تعظيم التحيز وتقليل التنوع وتجنب الاختبار المستقل)."
      }
    },
    {
      num: 10,
      type: "mcq",
      questionEn: "Using the initial sample size formula n₀ = [Z² × p(1 − p)] / e² (Slide 16) with Confidence Level C = 95% (Z = 1.96), expected proportion p = 0.5, and margin of error e = 0.05, what is the exact value of n₀?",
      options: {
        A: "196.00",
        B: "384.16",
        C: "278.00",
        D: "663.58"
      },
      answer: "B",
      hintAr: {
        questionExplain: "السؤال يطلب حساب حجم العينة المبدئي `n₀` (قبل تعديل المجتمع المحدود) باستخدام معادلة `Slide 16` عند مستوى ثقة `95%` (`Z = 1.96`) و `p = 0.5` وهامش خطأ `e = 0.05`.",
        conceptClue: "عوّض مباشرة في `n₀ = (Z² × p(1 − p)) / e²`: احسب `1.96² = 3.8416`، واضربها في `0.5 × 0.5 = 0.25`، ثم اقسم الناتج على `0.05² = 0.0025` (لاحظ أن `0.25 / 0.0025 = 100`!).",
        watchOut: "لا تتسرع وتختار `278` — فرقم `278` هو الناتج النهائي `n` بعد خطوة التعديل للمجتمع المحدود (`N = 1,000`) في `Slide 18`، وليس `n₀` المبدئي!"
      },
      whyEn: "Slide 16: n₀ = (1.96² × 0.5 × 0.5) / 0.05² = (3.8416 × 0.25) / 0.0025 = 0.9604 / 0.0025 = 384.16.",
      explanationAr: {
        questionExplain: "السؤال يختبر تطبيق الخطوة الأولى لحساب حجم العينة (`n₀`) المذكورة بالتفصيل في `Slide 16`.",
        summary: "بالتعويض المباشر في `n₀ = (Z² × p(1 − p)) / e²` عند `Z = 1.96` و `p = 0.5` و `e = 0.05` نحصل على `n₀ = 384.16`.",
        details: [
          "البسط: `Z² × p(1 − p) = 1.96² × 0.5 × (1 − 0.5) = 3.8416 × 0.25 = 0.9604`.",
          "المقام: `e² = 0.05² = 0.0025`.",
          "القسمة: `n₀ = 0.9604 / 0.0025 = 384.16` (لاحظ الحيلة السريعة: `0.25 / 0.0025 = 100`، إذن `n₀ = 100 × 1.96² = 384.16`).",
          "اختيار `p = 0.5` يُستخدم كأكثر تقدير متحفظ لأن حاصل ضرب `p(1 − p)` يبلغ أقصى قيمة ممكنة له (`0.25`) عند `p = 0.5`."
        ],
        whyOthersWrong: "• الاختيار (A): خاطئ (`196.00 = 100 × 1.96` ناتج عن نسيان تربيع `Z`!).\n• الاختيار (C): خاطئ لأن `278` هو حجم العينة المعدَّل `n` بعد تطبيق تصحيح المجتمع المحدود لـ `N = 1,000` وليس `n₀`.\n• الاختيار (D): خاطئ لأن `663.58` هو `n₀` عند مستوى ثقة `99%` (`Z = 2.576`) وليس `95%`."
      }
    },
    {
      num: 11,
      type: "mcq",
      questionEn: "How is the critical value Z computed from a confidence level C using the inverse standard normal CDF Φ⁻¹ (Slide 17), and what probability P is passed to InvNorm for C = 0.95?",
      options: {
        A: "Z = Φ⁻¹(C), so for C = 0.95 we compute InvNorm(0.95, 0, 1)",
        B: "Z = Φ⁻¹(1 − C), so for C = 0.95 we compute InvNorm(0.05, 0, 1)",
        C: "Z = Φ⁻¹(C / 2), so for C = 0.95 we compute InvNorm(0.475, 0, 1)",
        D: "Z = Φ⁻¹((1 + C) / 2), so for C = 0.95 we compute P = (1 + 0.95) / 2 = 0.975 and Z = InvNorm(0.975, 0, 1) ≈ 1.960"
      },
      answer: "D",
      hintAr: {
        questionExplain: "السؤال يختبر قانون استخراج قيمة `Z` من مستوى الثقة `C` في `Slide 17` باستخدام دالة التوزيع الطبيعي القياسي العكسية `Φ⁻¹` والآلة الحاسبة `InvNorm`.",
        conceptClue: "مستوى الثقة `C = 0.95` يقع في «منتصف» منحنى التوزيع الطبيعي، مما يترك `0.05` مقسومة بالتساوي على الذيلين (`0.025` يميناً و `0.025` يساراً). إذن المساحة التراكمية من `−∞` حتى `+Z` تساوي `0.95 + 0.025 = (1 + C) / 2`!",
        watchOut: "الفخ الأشهر هو إدخال `0.95` مباشرة في `InvNorm(0.95, 0, 1)` — ده يدّي `1.645` (قيمة ذيل واحد أو ثقة `90%`) وليس `1.960`!"
      },
      whyEn: "Slide 17: Z = Φ⁻¹((1 + C) / 2). For C = 0.95, P = (1 + 0.95) / 2 = 0.975, giving Z = InvNorm(0.975, 0, 1) ≈ 1.960 (calculator path: MENU → Distribution → Normal → InvN).",
      explanationAr: {
        questionExplain: "السؤال يختبر فهم معادلة حساب `Z` في `Slide 17` وطريقة استخراجها بالآلة الحاسبة.",
        summary: "القانون الصحيح هو `Z = Φ⁻¹((1 + C) / 2)`؛ وعند `C = 0.95` نحسب `P = (1 + 0.95) / 2 = 0.975` ثم `Z = InvNorm(0.975, 0, 1) ≈ 1.960`.",
        details: [
          "لأن فترة الثقة ذات ذيلين `two-sided`، فإن النسبة المتبقية `1 − C = 0.05` تُقسم على ذيلين (`0.025` في كل طرف)، فتكون المساحة التراكمية أسفل `+Z` هي `1 − 0.025 = 0.975 = (1 + 0.95) / 2`.",
          "مسار الآلة الحاسبة المذكور حرفياً في `Slide 17`: `MENU → Distribution → Normal → InvN`، مع وسط `0` وانحراف معياري `1` (`InvNorm(0.975, 0, 1)`).",
          "تحقق سريع على `C = 0.90`: `P = (1 + 0.90) / 2 = 0.95` و `InvNorm(0.95, 0, 1) = 1.645` مطابق تماماً لجدول `Slide 16`!"
        ],
        whyOthersWrong: "• الاختيار (A): خاطئ لأن `InvNorm(0.95, 0, 1) = 1.645` وهي قيمة `Z` لمستوى ثقة `90%` وليس `95%`.\n• الاختيار (B): خاطئ لأن `InvNorm(0.05, 0, 1) = −1.645` (قيمة سالبة للذيل الأيسر).\n• الاختيار (C): خاطئ لأن `0.475 < 0.5` فيعطي قيمة `Z` سالبة قريبة من الصفر (`−0.0627`)."
      }
    },
    {
      num: 12,
      type: "mcq",
      questionEn: "For a finite population of N = 1,000 students with initial sample size n₀ = 384.16 (Slide 18), what is the adjusted sample size n = (N × n₀) / (N + n₀ − 1), and what important scope limitation does the slide note?",
      options: {
        A: "n ≈ 384; this formula is the primary statistical power analysis method for comparing deep neural networks",
        B: "n ≈ 616; this formula requires testing on the training set without replacement",
        C: "n ≈ 278; this calculation estimates sample size for a population proportion, NOT statistical power analysis for comparing machine learning algorithms",
        D: "n ≈ 138; this calculation only applies when the population size N is infinite"
      },
      answer: "C",
      hintAr: {
        questionExplain: "السؤال يجمع بين الخطوة الثانية لحساب حجم العينة لمجتمع محدود (`N = 1,000` و `n₀ = 384.16`) والملاحظة المهمة داخل المربع الأحمر أسفل `Slide 18`.",
        conceptClue: "عوّض في `n = (1000 × 384.16) / (1000 + 384.16 − 1) = 384160 / 1383.16`، وتذكّر التحذير المهم في أسفل `Slide 18`: هل هذا القانون يُعد `statistical power analysis` لمقارنة خوارزميات التعلم الآلي أم لا؟",
        watchOut: "الملاحظة في `Slide 18` صريحة جداً: هذه المعادلة لتقدير حجم عينة لنسبة في مجتمع `population proportion`، وليست تحليل قوة إحصائية لمقارنة خوارزميات `ML`."
      },
      whyEn: "Slide 18: n = (1000 × 384.16) / (1000 + 384.16 − 1) = 384160 / 1383.16 ≈ 277.74 ≈ 278. Slide Note: 'This calculation estimates sample size for a population proportion, not statistical power analysis for comparing machine learning algorithms.'",
      explanationAr: {
        questionExplain: "السؤال يختبر حساب التعديل للمجتمع المحدود وفهم النطاق العلمي الصحيح للمعادلة في `Slide 18`.",
        summary: "حجم العينة المعدَّل هو `n ≈ 278` طالباً، وتنبه المحاضرة إلى أن هذا الحساب يقدّر حجم العينة لنسبة سكانية `population proportion` وليس `statistical power analysis` لمقارنة خوارزميات التعلم الآلي.",
        details: [
          "الحساب الدقيق: `n = (1000 × 384.16) / (1000 + 384.16 − 1) = 384160 / 1383.16 = 277.7408 ≈ 278`.",
          "فائدة تعديل المجتمع المحدود (`Finite Population Correction`): عندما يكون حجم المجتمع `N` صغيراً نسبياً (مثل `1,000` طالب)، يقل حجم العينة المطلوب من `384.16` إلى `278` فقط دون فقدان الدقة المطلوبة.",
          "الملاحظة التحذيرية في `Slide 18`: لا يجب الخلط بين قانون حجم عينة استطلاع رأي/نسبة مجتمعية `population proportion` وبين `statistical power analysis` المستخدم عند مقارنة أداء خوارزميات تعلم الآلة."
        ],
        whyOthersWrong: "• الاختيار (A): خاطئ لأنه لم يطبّق تعديل المجتمع المحدود وعكس الملاحظة التحذيرية في السلايد.\n• الاختيار (B): خاطئ لأن `616 = 1000 − 384` حساب غير صحيح.\n• الاختيار (D): خاطئ لأن `138` حساب غير صحيح ولأن الخطوة `2` مخصصة تحديداً للمجتمع المحدود `finite population` لا اللانهائي."
      }
    },
    {
      num: 13,
      type: "mcq",
      questionEn: "Using the Confidence Level Z-table on Slide 16 (90% → 1.645, 95% → 1.960, 99% → 2.576), if we keep p = 0.5 and e = 0.05 fixed and raise the confidence level from 90% to 99%, what happens to the initial sample size n₀?",
      options: {
        A: "n₀ increases substantially, from approximately 270.60 (at 90%) to 663.58 (at 99%), because n₀ is proportional to Z²",
        B: "n₀ decreases by half because higher confidence requires fewer samples",
        C: "n₀ stays fixed at 384.16 because confidence level does not appear in the formula",
        D: "n₀ increases linearly from 1.645 to 2.576"
      },
      answer: "A",
      hintAr: {
        questionExplain: "السؤال يختبر قراءتك لجدول قيم `Z` في `Slide 16` وفهمك لتأثير رفع مستوى الثقة `C` (من `90%` إلى `99%`) على حجم العينة المبدئي `n₀`.",
        conceptClue: "انظر لمعادلة `n₀ = Z² × p(1 − p) / e²`: بما أن `p(1 − p)/e² = 0.25 / 0.0025 = 100` ثابت، إذن `n₀ = 100 × Z²`! قارن `100 × 1.645²` مع `100 × 2.576²`.",
        watchOut: "كلما أردت «ثقة أعلى» (زيادة `Z`) أو «هامش خطأ أصغر» (تقليل `e` في المقام)، احتجت عينة «أكبر» — والعلاقة مع `Z` تربيعية `Z²` وليست خطية!"
      },
      whyEn: "Slide 16 Z-table: at 90% (Z = 1.645), n₀ = 1.645² × 0.25 / 0.0025 = 270.60; at 99% (Z = 2.576), n₀ = 2.576² × 0.25 / 0.0025 = 663.58. Since n₀ ∝ Z² / e², higher confidence dramatically increases n₀.",
      explanationAr: {
        questionExplain: "السؤال يختبر استيعاب جدول `Z` في `Slide 16` وتحليل حساسية معادلة حجم العينة لتغير مستوى الثقة.",
        summary: "رفع مستوى الثقة من `90%` (`Z = 1.645`) إلى `99%` (`Z = 2.576`) يزيد حجم العينة المبدئي `n₀` بشكل كبير من `270.60` إلى `663.58` لأن `n₀` يتناسب طردياً مع مربع `Z` (`Z²`).",
        details: [
          "عند `C = 90%` (`Z = 1.645`): `n₀ = (1.645² × 0.25) / 0.05² = 2.706025 × 100 = 270.60`.",
          "عند `C = 95%` (`Z = 1.960`): `n₀ = 1.960² × 100 = 384.16`.",
          "عند `C = 99%` (`Z = 2.576`): `n₀ = 2.576² × 100 = 663.58`.",
          "باقي قيم جدول `Slide 16` للمراجعة: `80% → 1.282`، `85% → 1.440`، `98% → 2.326`، `99.9% → 3.291`."
        ],
        whyOthersWrong: "• الاختيار (B): خاطئ لأن الثقة الأعلى تتطلب «أكثر» من العينات وليس أقل.\n• الاختيار (C): خاطئ لأن `Z` يعتمد مباشرة على مستوى الثقة `C` ويؤثر تربيعياً في `n₀`.\n• الاختيار (D): خاطئ لأن `1.645` و `2.576` هما قيمتا `Z` نفسها وليس `n₀`، كما أن العلاقة تربيعية لا خطية."
      }
    },
    {
      num: 14,
      type: "mcq",
      questionEn: "What is the main disadvantage of the Resubstitution data-split technique (Slide 19)?",
      options: {
        A: "It wastes half of the dataset by leaving it unused during training",
        B: "Because it trains and tests on the exact same dataset, it causes optimistic bias by measuring empirical training error R_emp(θ), which systematically underestimates generalization error due to overfitting",
        C: "It requires training N separate models and is therefore the slowest evaluation technique",
        D: "It randomly draws N samples with replacement so ~36.8% of samples are excluded from training"
      },
      answer: "B",
      hintAr: {
        questionExplain: "السؤال يسأل عن العيب الرئيسي لطريقة `Resubstitution` ضمن تقنيات تقسيم البيانات في `Slide 19`.",
        conceptClue: "في `Resubstitution` ندرّب النموذج على **كل البيانات** ونختبره على **نفس البيانات بالضبط**! هل النتيجة التي نراها حينها متفائلة أكثر من اللازم أم متشائمة؟ وهل `R_emp(θ)` يقلل من تقدير خطأ التعميم `underestimates` أم يبالغ فيه؟",
        watchOut: "تذكّر ميزة `Resubstitution` الوحيدة: تعظيم البيانات المتاحة لبناء النموذج؛ أما عيبها القاتل فهو `optimistic bias` بسبب الـ `overfitting`!"
      },
      whyEn: "Slide 19: Resubstitution trains on ALL data and tests on the EXACT SAME data. Although it maximizes training data, it causes optimistic bias because it measures training error R_emp(θ), systematically underestimating generalization error due to overfitting.",
      explanationAr: {
        questionExplain: "السؤال يختبر فهم آلية وميزة وعيب طريقة `Resubstitution` في `Slide 19`.",
        summary: "العيب الجوهري في `Resubstitution` هو أنه يدرّب ويختبر على نفس البيانات بالضبط، مما يسبب تحيزاً متفائلاً `optimistic bias` لأن ما يُقاس هو خطأ التدريب `R_emp(θ)` الذي يقلل بشكل منهجي من تقدير خطأ التعميم بسبب `overfitting`.",
        details: [
          "المنهجية (`Slide 19`): التدريب على كل البيانات ← الاختبار على نفس البيانات بالضبط (`Train on ALL data → Test on the EXACT SAME data`).",
          "الميزة: تعظم كمية البيانات المتاحة لبناء النموذج `Maximizes the data available for building the model`.",
          "العيب: قياس `R_emp(θ)` (الخطأ التجريبي على بيانات التدريب) يعطي انطباعاً زائفاً بأن النموذج ممتاز بينما خطأه الحقيقي على بيانات جديدة أعلى بكثير (`underestimates generalization error`)."
        ],
        whyOthersWrong: "• الاختيار (A): خاطئ لأن `Resubstitution` تستخدم `100%` من البيانات للتدريب ولا تهدر أي عينة.\n• الاختيار (C): خاطئ لأن تدريب `N` نموذجاً منفصلاً هو عيب `Leave-One-Out (LOO)` وليس `Resubstitution`.\n• الاختيار (D): خاطئ لأن السحب مع الإرجاع وترك `~36.8%` للاختبار هو وصف طريقة `Bootstrap`."
      }
    },
    {
      num: 15,
      type: "mcq",
      questionEn: "Comparing the Hold-out method (Slide 19) with K-fold Cross-Validation (Slide 20), which statement is TRUE?",
      options: {
        A: "Hold-out uses 33.3% for training and 66.7% for testing, while K-fold tests each data point k − 1 times",
        B: "Hold-out always has lower variance than K-fold on small datasets, while K-fold ignores how error averages across folds",
        C: "Hold-out splits data into 66.7% training and 33.3% testing (unbiased but higher variance on small samples), whereas K-fold splits into k equal subsets so every data point is tested exactly once and trained on k − 1 times, averaging error across all k trials",
        D: "In K-fold Cross-Validation with K = 4, only 1 fold is used for training and 3 folds are used for testing in each experiment"
      },
      answer: "C",
      hintAr: {
        questionExplain: "السؤال يقارن بين طريقة `Hold-out` (`Slide 19`) وطريقة `K-fold Cross-Validation` (`Slide 20`).",
        conceptClue: "راجع نسبتَي `Hold-out` (`two-thirds` للتدريب و `one-third` للاختبار) ثم راجع قاعدة `K-fold` الذهبية في `Slide 20`: كم مرة يظهر كل عنصر في مجموعة الاختبار، وكم مرة يظهر في مجموعة التدريب؟",
        watchOut: "احذر من عكس الأدوار في `K-fold`: في كل تجربة، `1` فقط من الـ `k` أجزاء يكون للاختبار و `k − 1` أجزاء تكون للتدريب!"
      },
      whyEn: "Slides 19–20: Hold-out uses 66.7% (2/3) training and 33.3% (1/3) testing (cleaner/unbiased evaluation on unseen data, but reduces training size and increases variance when sample size is small). K-fold repeats holdout k times: 1 subset tests and k−1 train each time, so every point is in a test set exactly once and in a training set k−1 times, then averages error across all k trials.",
      explanationAr: {
        questionExplain: "السؤال يختبر المقارنة الدقيقة بين طريقتي `Hold-out` و `K-fold Cross-Validation` كما وردتا في `Slides 19–20`.",
        summary: "طريقة `Hold-out` تقسم البيانات إلى `66.7%` (ثلثين) للتدريب و `33.3%` (ثلث) للاختبار لتعطي تقديراً غير متحيز لكنه عالي التباين عند صغر العينة، بينما تقسم `K-fold` البيانات إلى `k` أجزاء متساوية فيُختبر كل عنصر مرة واحدة بالضبط ويُدرَّب عليه `k − 1` مرة ثم يُحسب متوسط الخطأ عبر الـ `k` تجارب.",
        details: [
          "في `Hold-out` (`Slide 19`): التقييم أنظف وغير متحيز لأن بيانات الاختبار غير مرئية `unseen`، لكن العيب هو تقليل حجم بيانات التدريب والاعتماد على عينة اختبار صغيرة مما يزيد التباين `variance` مع العينات الصغيرة.",
          "في `K-fold` (`Slide 20`): مثال `K = 4` يجري `4` تجارب، في كل تجربة جزء واحد `[TEST]` و `3` أجزاء `[Train]`.",
          "أهم ميزة في `K-fold`: يقل اعتماد النتيجة على كيفية تقسيم البيانات بالصدفة `matters less how the data gets divided` لأن كل نقطة بيانات تدخل الاختبار مرة واحدة والتدريب `k − 1` مرة."
        ],
        whyOthersWrong: "• الاختيار (A): خاطئ لأنه عكس نسب `Hold-out` (`66.7%` للتدريب لا للاختبار) وعكس عدد مرات الاختبار والتدريب في `K-fold`.\n• الاختيار (B): خاطئ لأن `Hold-out` يعاني من زيادة التباين مع العينات الصغيرة، و `K-fold` يقوم بحساب متوسط الخطأ عبر كل الـ `k` تجارب.\n• الاختيار (D): خاطئ لأن `K = 4` يستخدم `3` أجزاء للتدريب وجزءاً واحداً فقط للاختبار في كل تجربة."
      }
    },
    {
      num: 16,
      type: "mcq",
      questionEn: "Which statement accurately describes Leave-One-Out (LOO) Cross-Validation and its key trade-off (Slide 21)?",
      options: {
        A: "It is a special case of K-fold with K = 2, giving the fastest possible runtime on large datasets",
        B: "Each model is trained on 1 sample and tested on N − 1 samples, causing severe optimistic bias",
        C: "It randomly removes 36.8% of samples in each fold to speed up computation",
        D: "It is a special case of K-fold with K = N where each model trains on N − 1 samples and tests on 1 sample; it provides an accurate, nearly unbiased (low-bias) error estimate but incurs high computational cost for large N"
      },
      answer: "D",
      hintAr: {
        questionExplain: "السؤال يسأل عن تعريف ومفاضلة `Leave-One-Out (LOO) Cross-Validation` الموضحة في `Slide 21`.",
        conceptClue: "الاسم نفسه يشرح الطريقة: «اترك عينة واحدة فقط للاختبار»! إذن `K` يساوي كم؟ وعلى كم عينة يتدرب كل نموذج؟ وكم نموذجاً منفصلاً نضطر لتدريبه؟",
        watchOut: "المفاضلة (`Trade-off`) في `Slide 21` واضحة جداً: تقدير دقيق منخفض التحيز `accurate, low-bias` مقابل تكلفة حسابية مرتفعة `high computational cost` عند كبر `N`."
      },
      whyEn: "Slide 21: LOO is a special kind of K-fold with K = N. Each model trains on N − 1 samples (almost the entire dataset) and tests on 1 sample, making it nearly unbiased (accurate, low-bias), but training N separate models is computationally expensive for large N.",
      explanationAr: {
        questionExplain: "السؤال يختبر تعريف وخصائص ومفاضلة طريقة `Leave-One-Out (LOO)` في `Slide 21`.",
        summary: "طريقة `LOO` هي حالة خاصة من `K-fold` حيث `K = N`؛ في كل تجربة ندرّب النموذج على `N − 1` عينة ونختبره على عينة واحدة، مما يعطي تقديراً دقيقاً وشبه غير متحيز للخطأ لكن بتكلفة حسابية عالية جداً عند كبر `N` لأننا ندرّب `N` نموذجاً منفصلاً.",
        details: [
          "في التجربة `1`: الاختبار `[x₁]` والتدريب `[x₂ … xₙ]`؛ وفي التجربة `2`: الاختبار `[x₂]` والتدريب `[x₁, x₃ … xₙ]`؛ وهكذا حتى التجربة `N`.",
          "سبب قلة التحيز (`nearly unbiased`): كل نموذج يتدرب على كامل مجموعة البيانات تقريباً (`N − 1` عينة).",
          "المفاضلة (`Trade-off` في `Slide 21`): تقدير خطأ دقيق ومنخفض التحيز `accurate, low-bias error estimate` مقابل تكلفة حسابية عالية `high computational cost` عند كبر `N`."
        ],
        whyOthersWrong: "• الاختيار (A): خاطئ لأن `LOO` تعني `K = N` وليس `K = 2`، وهي مكلفة حسابياً وليست الأسرع.\n• الاختيار (B): خاطئ لأنه عكس حجم التدريب والاختبار؛ التدريب على `N − 1` والاختبار على `1`.\n• الاختيار (C): خاطئ لأن نسبة `~36.8%` تخص طريقة `Bootstrap` لا `LOO`."
      }
    },
    {
      num: 17,
      type: "mcq",
      questionEn: "In the Bootstrap data-split method (Slide 22), how are the training and test sets formed, what approximate percentage of original data ends up in the test set, and when is Bootstrap MOST effective?",
      options: {
        A: "N samples are randomly drawn WITH replacement for training (allowing duplicates); the unselected samples (~36.8% of original data) form the test set; repeated B times (e.g., 200); most effective for small datasets (N < 30) such as rare clinical datasets",
        B: "N samples are drawn WITHOUT replacement for training; ~63.2% of original data form the test set; most effective only when N > 100,000",
        C: "Data are divided into K equal non-overlapping folds; 0% of samples are duplicated; produces optimal individual classifiers with zero computation cost",
        D: "Exactly 50% of samples are picked sequentially for training and 50% for testing; executed only once without averaging"
      },
      answer: "A",
      hintAr: {
        questionExplain: "السؤال يختبر تفاصيل طريقة `Bootstrap` الأربعة في `Slide 22`: آلية السحب، نسبة عينات الاختبار التقريبية، عدد التكرارات `B`، وأفضل حالة استخدام.",
        conceptClue: "تذكّر الكلمة المظللة بالأصفر في `Slide 22`: السحب يتم «مع الإرجاع» `WITH REPLACEMENT` (فتتكرر بعض العينات في التدريب)، والعيّنات التي لم تُختر أبداً تذهب للاختبار وتمثل `1/e ≈ 36.8%`، وتكون فعّالة عندما تكون العينة صغيرة `N < 30`!",
        watchOut: "تذكّر أيضاً عيوب `Bootstrap` في `Slide 22`: مكلفة حسابياً/بطيئة `computationally intensive (slow)` وتنتج مصنفات فردية دون المستوى الأمثل `never optimal / sub-optimal`."
      },
      whyEn: "Slide 22: Bootstrap samples N items WITH replacement for training (allowing duplicates), uses never-picked samples (~36.8% of original data) for testing, repeats B times (e.g., 200) and averages test errors. Best use case: small sample sizes (N < 30), e.g., rare clinical medical datasets; trade-off: computationally intensive and produces sub-optimal individual classifiers.",
      explanationAr: {
        questionExplain: "السؤال يغطي كل تفاصيل طريقة `Bootstrap` الموضحة في `Slide 22`.",
        summary: "في `Bootstrap` نسحب `N` عينة عشوائياً **مع الإرجاع** `with replacement` لتكوين مجموعة التدريب (مع وجود تكرارات)، وتُستخدم العينات التي لم تُختر (`~36.8%` من البيانات الأصلية) للاختبار، ونكرر العملية `B` مرة (مثل `200`) ثم نأخذ متوسط الأخطاء؛ وهي فعّالة جداً للعينات الصغيرة `N < 30`.",
        details: [
          "السبب الرياضي لنسبة `~36.8%`: احتمال ألا يتم اختيار عينة محددة في أي من السحبات الـ `N` هو `(1 − 1/N)^N ≈ e⁻¹ ≈ 0.3679 ≈ 36.8%`، وبالتالي يدخل التدريب نحو `~63.2%` من العينات الفريدة.",
          "أفضل استخدام (`Best Use Case` في `Slide 22`): عندما يكون حجم العينة صغيراً `N < 30` في البيئات شحيحة البيانات مثل `rare clinical medical datasets` حيث لا تصلح التقسيمات التقليدية.",
          "المفاضلة (`Trade-off`): بطيئة ومكلفة حسابياً `computationally intensive`، والمصنفات الفردية الناتجة غير مثلى `sub-optimal / never optimal`."
        ],
        whyOthersWrong: "• الاختيار (B): خاطئ لأن السحب في `Bootstrap` يكون «مع الإرجاع» لا بدونه، ونسبة الاختبار `~36.8%` وليس `~63.2%`، وأفضل استخدام لها عند `N < 30`.\n• الاختيار (C): خاطئ لأن التقسيم لأجزاء متساوية بلا تداخل هو `K-fold`، كما أن `Bootstrap` عالية التكلفة وتنتج مصنفات دون المثلى.\n• الاختيار (D): خاطئ لأن `Bootstrap` تعتمد على السحب العشوائي مع الإرجاع والتكرار العديد من المرات (مثل `200`) وأخذ المتوسط."
      }
    },
    {
      num: 18,
      type: "mcq",
      questionEn: "What is the 'Curse of Dimensionality' (Slides 23–25), and what are its direct consequences as the number of measured features grows?",
      options: {
        A: "As dimensionality increases, feature space volume shrinks to zero, eliminating storage needs and preventing overfitting",
        B: "As dimensionality increases, the volume of feature space grows exponentially, making data sparse and causing higher computational demands, increased storage requirements, and an elevated risk of overfitting",
        C: "Measuring more features always reduces classification complexity and guarantees higher generalization accuracy",
        D: "It refers specifically to using fewer than 3 features when classifying handwritten digits"
      },
      answer: "B",
      hintAr: {
        questionExplain: "السؤال يسأل عن مفهوم «لعنة الأبعاد» `Curse of Dimensionality` وتبعاتها المباشرة الموضحة في `Slides 23–25`.",
        conceptClue: "كلما قسنا خصائص أكثر ← زاد بُعد فضاء الخصائص ← حجم الفضاء ينمو **أُسيّاً** `exponentially` ← البيانات تصبح متناثرة `sparse`! ما الثلاث نتائج المباشرة لذلك؟",
        watchOut: "زيادة عدد الخصائص ليست مفيدة دائماً! بل ترفع التعقيد والحسابات والتخزين وتزيد خطر `overfitting` — ولهذا نحتاج `feature reduction`."
      },
      whyEn: "Slides 23–25: In the Curse of Dimensionality, as dimensionality increases, the volume of feature space grows exponentially, making data sparse. Consequences: higher computational demands, increased storage requirements, more complicated classification, and elevated risk of overfitting.",
      explanationAr: {
        questionExplain: "السؤال يختبر فهم ظاهرة `Curse of Dimensionality` وتداعياتها الثلاث المحددة في `Slides 23–25`.",
        summary: "مع زيادة عدد الخصائص والأبعاد، ينمو حجم فضاء الخصائص بشكل أُسيّ `exponentially` مما يجعل البيانات متناثرة `sparse`، ويؤدي ذلك إلى ارتفاع متطلبات الحساب والتخزين وتعقيد التصنيف وزيادة خطر الـ `overfitting`.",
        details: [
          "الاستراتيجية العملية الموصى بها في `Slides 23 & 25`: قياس مجموعة واسعة من الخصائص المرشحة أولاً، ثم تطبيق تقنيات تقليص الخصائص `feature reduction` لاستخلاص المجموعة الفرعية الأكثر إفادة `most informative subset` وإزالة الخصائص غير ذات الصلة `irrelevant` والمكررة `redundant`.",
          "فوائد تقليص الخصائص (`Slide 25`): تقليل العبء الحسابي `reduces computational overhead`، تحسين تعميم النموذج `improves model generalization`، وتقليل الـ `overfitting`."
        ],
        whyOthersWrong: "• الاختيار (A): خاطئ لأن حجم الفضاء ينمو أُسيّاً ولا يتقلص، وخطر الـ `overfitting` يرتفع لا يختفي.\n• الاختيار (C): خاطئ لأن زيادة الخصائص تعقّد التصنيف وقد تُضعف التعميم بسبب التناثر والـ `overfitting`.\n• الاختيار (D): خاطئ لأن الظاهرة تتعلق «بارتفاع» الأبعاد `High Dimensionality` لا بانخفاضها."
      }
    },
    {
      num: 19,
      type: "mcq",
      questionEn: "Which of the following accurately summarizes the 4 Key Considerations for Feature Selection (Slide 24) — especially Discriminative Power and Invariance Properties?",
      options: {
        A: "Domain independence, maximum computational cost, high intra-class variation with low inter-class variation, and high sensitivity to rotation and scale",
        B: "Only using pixel intensity without prior knowledge, while maximizing within-class spread",
        C: "Domain dependence only; discriminative power and invariance are unnecessary once a classifier is chosen",
        D: "(1) Domain dependence & prior knowledge, (2) Computational feasibility & cost, (3) Discriminative power (similar values for intra-class patterns and distinct values for inter-class patterns), and (4) Invariance properties (robust to translation, rotation, and scale variations)"
      },
      answer: "D",
      hintAr: {
        questionExplain: "السؤال يختبر الاعتبارات الأربعة الرئيسية لاختيار الخصائص في `Slide 24`، وبالأخص شرطَي القدرة التمييزية `Discriminative Power` والثبات `Invariance Properties`.",
        conceptClue: "لكي تميّز الخاصية بين فئتين بكفاءة: هل يجب أن تكون قيمها «متقاربة» داخل نفس الفئة (`intra-class`) و«متباعدة» بين الفئات المختلفة (`inter-class`) أم العكس؟ وما التحويلات الهندسية الثلاثة التي يجب أن تكون الخاصية صامدة ضدها؟",
        watchOut: "فخ كلاسيكي جداً: `intra-class` (داخل نفس الفئة) = تشابه وتباين منخفض؛ `inter-class` (بين الفئات المختلفة) = تمايز وتباين مرتفع (`Slide 24` و `Slide 30`)."
      },
      whyEn: "Slide 24 lists 4 key considerations: (1) Domain Dependence & Prior Knowledge, (2) Computational Feasibility & Cost, (3) Discriminative Power (similar values for intra-class patterns; distinct values for inter-class patterns), and (4) Invariance Properties (robust to Translation, Rotation, and Scale variations).",
      explanationAr: {
        questionExplain: "السؤال يغطي الاعتبارات الأربعة لاختيار الخصائص في `Slide 24` ويربطها بقاعدة التباين في `Slide 30`.",
        summary: "الاعتبارات الأربعة هي: الاعتماد على المجال والمعرفة المسبقة، الجدوى والتكلفة الحسابية، القدرة التمييزية (قيم متقاربة داخل نفس الفئة `intra-class` ومتميزة بين الفئات المختلفة `inter-class`)، وخصائص الثبات (المقاومة لتغيرات الإزاحة `Translation` والدوران `Rotation` والمقياس `Scale`).",
        details: [
          "1) `Domain Dependence & Prior Knowledge`: اختيار الخصائص يعتمد بشدة على طبيعة المشكلة والمعرفة المسبقة بالمجال.",
          "2) `Computational Feasibility & Cost`: يجب أن يكون حساب الخاصية ممكناً وغير مكلف حسابياً.",
          "3) `Discriminative Power`: تشابه القيم داخل الفئة الواحدة `Similar values for intra-class patterns` وتباينها الواضح بين الفئات المختلفة `Distinct values for inter-class patterns` (وهو ما يؤكده `Slide 30`: `in-class variations < between-class variations`).",
          "4) `Invariance Properties`: صمود الخاصية أمام تغيرات الإزاحة `Translation` والدوران `Rotation` والتكبير/التصغير `Scale`."
        ],
        whyOthersWrong: "• الاختيار (A): خاطئ لأنه عكس كل اعتبار من الاعتبارات الأربعة (الاعتماد على المجال، التكلفة، التباين الداخلي والخارجي، والحساسية للتحويلات).\n• الاختيار (B): خاطئ لأنه يتجاهل المعرفة المسبقة ويدعو لتعظيم التشتت داخل الفئة الواحدة وهو عكس المطلوب.\n• الاختيار (C): خاطئ لأن كل الاعتبارات الأربعة جوهرية ولا تغني عنها خوارزمية التصنيف وحدها."
      }
    },
    {
      num: 20,
      type: "mcq",
      questionEn: "How do the two primary feature-reduction approaches — Feature Selection and Feature Extraction — differ (Slide 26), and what reduction example is given for handwritten digit images?",
      options: {
        A: "Feature Selection creates new linear combinations via PCA/LDA, while Feature Extraction picks raw pixel subsets via Filter/Wrapper/Embedded methods",
        B: "Both approaches double the number of pixels from 784 to 1,568 to preserve all image details",
        C: "Feature Selection (Filter/Wrapper/Embedded) selects a subset d' of the original d features without changing their fundamental definition, whereas Feature Extraction (e.g., PCA, LDA) projects data into a lower-dimensional subspace via functional mappings (e.g., reducing a 28×28 = 784-pixel digit image to 20 informative features)",
        D: "Feature Extraction removes only missing labels, whereas Feature Selection is used exclusively in Reinforcement Learning"
      },
      answer: "C",
      hintAr: {
        questionExplain: "السؤال يقارن بين المنهجين الرئيسيين لتقليص الخصائص في `Slide 26`: اختيار الخصائص `Feature Selection` واستخراج الخصائص `Feature Extraction`، مع مثال صورة الرقم المكتوب بخط اليد.",
        conceptClue: "فرّق بكلمتين مفتاحيتين: أيهما «ينتقي مجموعة فرعية `d'` من الخصائص الأصلية `d` دون تغيير تعريفها الأساسي» (بأساليب `Filter/Wrapper/Embedded`)، وأيهما «يحوّل الفضاء الأصلي إلى فضاء فرعي أقل أبعاداً عبر دوال تحويل `functional mappings`» مثل `PCA` و `LDA`؟",
        watchOut: "لا تبدّل بين تعريفي `Selection` و `Extraction`! كلمة `Selection` تعني انتقاء نفس الخصائص الأصلية كما هي، بينما `Extraction` تعني اشتقاق/تحويل خصائص جديدة."
      },
      whyEn: "Slide 26: Feature Selection (Filter/Wrapper/Embedded) chooses a subset d' of the original d features without altering their definition. Feature Extraction (e.g., PCA, LDA) maps from high-dimensional space to a lower-dimensional subspace via functional mappings. Example: a 28×28 = 784-pixel handwritten digit image reduced to 20 informative features.",
      explanationAr: {
        questionExplain: "السؤال يختبر التفريق الجوهري بين `Feature Selection` و `Feature Extraction` والمثال الرقمي في `Slide 26`.",
        summary: "اختيار الخصائص `Feature Selection` (`Filter / Wrapper / Embedded`) ينتقي مجموعة فرعية `d'` من الخصائص الأصلية `d` دون تغيير تعريفها الأساسي، بينما استخراج الخصائص `Feature Extraction` (`PCA`, `LDA`) يُسقط الفضاء عالي الأبعاد إلى فضاء فرعي أقل أبعاداً عبر دوال تحويل `functional mappings` (مثل اختزال صورة `28×28 = 784` بكسل إلى `20` خاصية معبرة).",
        details: [
          "فئات `Feature Selection` الثلاث في `Slide 26`: `Filter`، `Wrapper`، و `Embedded` — جميعها تحتفظ بالخصائص الأصلية المختارة كما هي.",
          "أمثلة `Feature Extraction` في `Slide 26`: `Principal Component Analysis (PCA)` و `Linear Discriminant Analysis (LDA)` — تنتج أبعاداً جديدة عبر دوال رياضية `functional mappings`.",
          "المثال التوضيحي في `Slide 26`: صورة رقم مكتوب باليد بأبعاد `28 × 28` تحتوي على `784` بكسل؛ بدلاً من استخدام جميع الـ `784` بكسل، نستخرج عدداً أصغر مثل `20` خاصية تمثل الأنماط المهمة في الصورة."
        ],
        whyOthersWrong: "• الاختيار (A): خاطئ لأنه عكس تماماً بين `Feature Selection` و `Feature Extraction`.\n• الاختيار (B): خاطئ لأن الهدف هو «تقليص» الأبعاد من `784` إلى `20` وليس مضاعفتها.\n• الاختيار (D): خاطئ لأنه ينسب وظائف غير صحيحة تماماً لكلا المنهجين."
      }
    },
    {
      num: 21,
      type: "mcq",
      questionEn: "What is the key conceptual difference between PCA (Principal Component Analysis) and LDA (Linear Discriminant Analysis) as presented on Slide 27?",
      options: {
        A: "PCA reduces features while preserving maximum variance/information (finding directions of largest data variation, commonly used for dimensionality reduction and visualization), whereas LDA reduces features to separate different classes by maximizing between-class separation and minimizing within-class variation",
        B: "PCA maximizes between-class separation using class labels, whereas LDA ignores class labels and only maximizes total variance",
        C: "PCA increases 10 original features into 100 components, whereas LDA removes all variance between classes",
        D: "PCA and LDA optimize the exact same objective function and always produce identical projections"
      },
      answer: "A",
      hintAr: {
        questionExplain: "السؤال يقارن بين هدفي وفكرتي `PCA` و `LDA` في `Slide 27`.",
        conceptClue: "اسأل نفسك: أيهما يهتم بالحفاظ على أكبر قدر من «التباين/المعلومات» `variance/information` في البيانات (`100` خاصية ← `10` مكونات رئيسية) ويُستخدم للتمثيل البصري `visualization`، وأيهما يهتم بـ «فصل الفئات» (مثل القطط مقابل الكلاب) بتعظيم التباعد بين الفئات وتقليل التشتت داخل الفئة؟",
        watchOut: "لا تخلط بين الهدفين: `PCA` = تعظيم التباين الكلي `largest variation`؛ أما `LDA` = تعظيم الفصل بين الفئات `between-class` وتقليل التباين داخل الفئة `within-class`!"
      },
      whyEn: "Slide 27: PCA preserves maximum variance/information by finding new directions capturing the largest variation (e.g., 100 features → 10 principal components; dimensionality reduction & visualization). LDA reduces features while separating classes (e.g., cats vs. dogs) by maximizing between-class separation and minimizing within-class variation.",
      explanationAr: {
        questionExplain: "السؤال يختبر المقارنة الأساسية بين `PCA` و `LDA` في `Slide 27`.",
        summary: "تحليل المكونات الرئيسية `PCA` يقلص الخصائص مع الحفاظ على أكبر قدر من التباين/المعلومات (إيجاد اتجاهات التغير الأعظم في البيانات، ومفيد للتصور البصري `visualization`)، بينما التحليل التمييزي الخطي `LDA` يقلص الخصائص بهدف فصل الفئات عبر تعظيم التباعد بين الفئات `between-class separation` وتقليل التباين داخل الفئة `within-class variation`.",
        details: [
          "مثال `PCA` في `Slide 27`: تحويل `100` خاصية أصلية إلى `10` مكونات رئيسية `principal components`.",
          "مثال `LDA` في `Slide 27`: في التمييز بين القطط والكلاب `cats vs. dogs`، تبحث `LDA` عن خصائص تجعل الفئتين متباعدتين قدر الإمكان.",
          "بصورة مختصرة: `PCA` تركز على تمثيل البيانات (غير موجهة بالفئات)، بينما `LDA` تركز على التمييز التصنيفي بين الفئات."
        ],
        whyOthersWrong: "• الاختيار (B): خاطئ لأنه عكس تماماً بين هدفي `PCA` و `LDA`.\n• الاختيار (C): خاطئ لأن `PCA` تقلص من `100` إلى `10` لا العكس، و `LDA` تعظم التباين بين الفئات ولا تزيله.\n• الاختيار (D): خاطئ لأن دالتي الهدف مختلفتان تماماً وقد ينتج عنهما اتجاهات إسقاط مختلفة كلياً."
      }
    },
    {
      num: 22,
      type: "mcq",
      questionEn: "In the Model stage of the Design Cycle (Slides 28–29), how do the Maximum Likelihood / Discriminant Framework and the Minimum Distance Classifier make their classification decisions?",
      options: {
        A: "Maximum Likelihood picks the class minimizing dᵢ(x), whereas Minimum Distance assigns x to the farthest class mean mᵢ",
        B: "Maximum Likelihood / Discriminant Framework evaluates a set of functions dᵢ(x) and selects the class index i maximizing dᵢ(x), whereas the Minimum Distance Classifier measures distance between input x and class mean vectors mᵢ and assigns x to the nearest mean class",
        C: "Both classifiers ignore the input feature vector x and assign all inputs to the 'reject' class",
        D: "Minimum Distance Classifier requires a teacher signal at test time, whereas Maximum Likelihood requires no functions dᵢ(x)"
      },
      answer: "B",
      hintAr: {
        questionExplain: "السؤال يقارن بين نموذجي التصنيف المرسومين والمشروحين في `Slides 28–29`: `Maximum Likelihood / Discriminant Framework` و `Minimum Distance Classifier`.",
        conceptClue: "انظر للرسمين في `Slides 28–29`: الأول يحسب دوال `d₁(x), d₂(x), …, dₙ(x)` ويختار الفئة التي تجعل `dᵢ(x)` «أكبر ما يمكن» (`maximum`)؛ والثاني يحسب المسافة بين `x` ومتجهات المتوسط `m₁, m₂, …, m_c` ويمررها إلى `Minimum Selector` لاختيار «أقرب» متوسط!",
        watchOut: "تذكّر أيضاً من `Slide 28` أن المصنف عموماً يأخذ متجه الخصائص ويصنفه لإحدى الفئات المحددة أو إلى فئة الرفض `\"reject\" class` عند الغموض."
      },
      whyEn: "Slides 28–29: Maximum Likelihood / Discriminant Framework evaluates functions dᵢ(x) and selects class i maximizing dᵢ(x). Minimum Distance Classifier computes distances between input x and class mean vectors mᵢ and uses a Minimum Selector to assign x to the nearest mean class.",
      explanationAr: {
        questionExplain: "السؤال يختبر آلية عمل نموذجي التصنيف المعروضين في `Slides 28–29`.",
        summary: "إطار `Maximum Likelihood / Discriminant Framework` يقيّم مجموعة دوال `dᵢ(x)` ويختار الفئة `i` التي تعظم `dᵢ(x)`، بينما `Minimum Distance Classifier` يقيس المسافة بين المدخل `x` ومتجهات متوسط الفئات `mᵢ` ويصنّف `x` لأقرب متوسط فئة.",
        details: [
          "التعريفات الثلاثة في `Slide 28`: `Class` (مجموعة كائنات تشترك في خصائص مهمة)، `Feature extractor` (برنامج يأخذ البيانات/الصورة ويستخرج الخصائص)، `Classifier` (برنامج يأخذ متجه الخصائص ويسنده لإحدى الفئات المحددة أو لفئة الرفض `\"reject\" class`).",
          "في رسم `Maximum likelihood classifier`: المدخل `x` يدخل على `d₁(x) … dₙ(x)` وقاعدة القرار تسند البكسل للفئة التي يكون عندها `d(x)` أعظم ما يمكن.",
          "في رسم `Minimum distance classifier`: تُحسب المسافة بين `x` وكل متوسط `m₁, m₂, …, m_c` ثم يختار `Minimum Selector` الفئة ذات المسافة الأصغر."
        ],
        whyOthersWrong: "• الاختيار (A): خاطئ لأنه عكس قاعدة القرار في كلا النموذجين (`maximum` لـ `dᵢ(x)` و `nearest/minimum` للمسافة مع `mᵢ`).\n• الاختيار (C): خاطئ لأن كليهما يعتمد أساساً على متجه الخصائص `x`، وفئة الرفض `reject` للحالات غير المؤكدة فقط.\n• الاختيار (D): خاطئ لأن التصنيف وقت الاختبار لا يتلقى إجابة المعلم، كما أن `Maximum Likelihood` يعتمد جوهرياً على دوال `dᵢ(x)`."
      }
    },
    {
      num: 23,
      type: "mcq",
      questionEn: "Based on the Machine Learning comparison diagram and definitions (Slides 30–31), which row accurately contrasts Supervised, Unsupervised, and Reinforcement Learning?",
      options: {
        A: "Supervised uses unlabeled data to output actions; Unsupervised uses teacher labels to minimize error; Reinforcement uses labeled tables with no environment",
        B: "All three learning paradigms require explicit correct target labels from a teacher for every input",
        C: "Supervised outputs only clusters; Unsupervised outputs continuous regression values; Reinforcement outputs a fixed confusion matrix",
        D: "Supervised learns a mapping from labeled data using error/target feedback (regression & classification); Unsupervised discovers natural clusters/classes from unlabeled data; Reinforcement learns a policy/actions from states + actions using scalar reward/penalty evaluation feedback without explicit correct target labels"
      },
      answer: "D",
      hintAr: {
        questionExplain: "السؤال يقارن بين أنواع التعلم الآلي الثلاثة (`Supervised`, `Unsupervised`, `Reinforcement`) من حيث المدخلات ونوع التغذية الراجعة والمخرجات في `Slides 30–31`.",
        conceptClue: "تذكّر أعمدة الرسم الثلاثة في `Slide 31`: العمود الأول (`Data with Labels` + `Error/Targets` ← `Mapping`)، العمود الثاني (`Data without Labels` ← `Classes/Clusters`)، والعمود الثالث (`States + Actions` + `Reward/Evaluations` ← `Action`).",
        watchOut: "ميّز بدقة بين تغذية `Supervised` (تسمية صحيحة صريحة من معلم `explicit class labels`) وبين تغذية `Reinforcement` (لا توجد تسمية هدف صحيحة صريحة، بل مكافأة أو عقوبة عددية `scalar reward/penalty feedback`!)."
      },
      whyEn: "Slides 30–31: Supervised Learning uses labeled data/targets with error feedback to learn a mapping (continuous prediction & class/label prediction); Unsupervised Learning uses unlabeled data to discover clusters/structures; Reinforcement Learning receives states + actions and learns a policy via scalar reward/penalty feedback with no explicit correct target label.",
      explanationAr: {
        questionExplain: "السؤال يغطي المخطط التفصيلي وتعريفات أنواع التعلم الثلاثة في `Slides 30–31`.",
        summary: "التعلم الموجَّه `Supervised Learning` يستخدم بيانات مصنفة وتغذية خطأ `Error/Targets` لتعلم دالة ربط `Mapping` (تنبؤ بقيم متصلة أو فئات)، والتعلم غير الموجَّه `Unsupervised Learning` يكتشف تجمعات طبيعية `Clusters` من بيانات غير مصنفة، والتعلم المعزز `Reinforcement Learning` يتعلم سياسة أفعال `policy/Action` من حالات وأفعال عبر مكافأة/عقوبة عددية `scalar reward/penalty` دون تسمية هدف صريحة.",
        details: [
          "`Supervised Learning` (`Slides 30–31`): المدخل `Data with Labels` (تسميات صريحة أو أهداف تكلفة يوفرها معلم)، والمهام تشمل `Continuous value prediction` و `Class/Label Prediction`.",
          "`Unsupervised Learning`: المدخل `Data without Labels` (لا توجد فئات محددة مسبقاً)، والمهمة `Clustering/Labeling based on similarity` لاكتشاف التجمعات الطبيعية والبنية الجوهرية.",
          "`Reinforcement Learning`: المدخل `States + Actions`، والتغذية الراجعة `Reward / Evaluations`، حيث يتفاعل الوكيل `Agent` مع البيئة لتعلم سياسة تعظم المكافأة."
        ],
        whyOthersWrong: "• الاختيار (A): خاطئ لأنه بدّل مدخلات ومخرجات الأنواع الثلاثة بشكل غير صحيح.\n• الاختيار (B): خاطئ لأن التسميات الصريحة من المعلم موجودة فقط في `Supervised Learning`، وغائبة في `Unsupervised` و `Reinforcement`.\n• الاختيار (C): خاطئ لأنه عكس المخرجات (`Clusters` تخص `Unsupervised`، والتنبؤ المستمر يخص `Supervised`)."
      }
    },
    {
      num: 24,
      type: "mcq",
      questionEn: "In the Supervised Learning workflow and failure-scenario walkthrough (Slide 32), if a trained classifier achieves only 55% accuracy on the test set ('Is OK? → [NO]'), what does the workflow prescribe?",
      options: {
        A: "Deploy the classifier immediately because any accuracy above 50% is considered final",
        B: "Discard the test set and report training accuracy instead so the metric appears higher",
        C: "Take a feedback loop back to earlier stages — such as parameter/hyperparameter tuning, algorithm selection, training-set/feature re-definition (feature engineering), or additional data acquisition — before final deployment",
        D: "Switch directly to Resubstitution testing without modifying the model or data"
      },
      answer: "C",
      hintAr: {
        questionExplain: "السؤال يسأل عن مخطط سير العمل وحلقات التغذية الراجعة `Feedback Loop` في التعلم الموجّه، وبالتحديد سيناريو الفشل عند دقة `55%` في `Slide 32`.",
        conceptClue: "انظر للأسهم الحمراء الخارجة من معيّن القرار `Is OK?` على فرع `[NO]` في `Slide 32`: إلى أي خطوات سابقة تعود هذه الأسهم؟ (`Training / Parameter Tuning`, `Algorithm Selection`, `Define Training Set`, `Data Identification`).",
        watchOut: "الانتقال إلى `Final Classifier Deployment` لا يحدث إلا على فرع `[YES]` عندما يكون الأداء مرضياً!"
      },
      whyEn: "Slide 32: Workflow is Problem Definition → Data Identification → Data Pre-processing → Define Training Set → Algorithm Selection → Training (Parameter Tuning) → Evaluate on Test Set → Is OK?. When accuracy is unsatisfactory (e.g., 55%, [NO]), the feedback loop returns to parameter tuning, algorithm selection, training-set/feature re-definition, or additional data acquisition.",
      explanationAr: {
        questionExplain: "السؤال يختبر سير عمل التعلم الموجّه وحلقات التغذية الراجعة عند فشل الأداء (`55%`) في `Slide 32`.",
        summary: "عند حصول النموذج على دقة غير مرضية مثل `55%` (`Is OK? → [NO]`)، لا يتم النشر، بل نعود عبر حلقة التغذية الراجعة `Feedback Loop` إلى ضبط المعاملات الفائقة `hyperparameter tuning`، أو اختيار خوارزمية أخرى `algorithm selection`، أو إعادة تعريف مجموعة التدريب وهندسة الخصائص `feature engineering`، أو جمع بيانات إضافية `data acquisition`.",
        details: [
          "ترتيب المخطط الكامل في `Slide 32`: `Problem Definition → Data Identification → Data Pre-processing → Define Training Set → Algorithm Selection → Training (Parameter Tuning) → Evaluate on Test Set → Is OK?`.",
          "فرع `[YES]` يقود إلى `Final Classifier Deployment`.",
          "فرع `[NO]` يفتح أسهم رجوع (`Feedback Loops`) إلى: `Algorithm Selection`، و `Define Training Set`، و `Data Identification` (مع ضبط المعاملات `Parameter Tuning` وهندسة الخصائص)."
        ],
        whyOthersWrong: "• الاختيار (A): خاطئ لأن `55%` في السلايد مثال صريح لسيناريو فشل `failure scenario` يستدعي التوقف والرجوع للخلف لا النشر.\n• الاختيار (B): خاطئ لأن الاستغناء عن مجموعة الاختبار والاكتفاء بدقة التدريب يُخفي الفشل بسبب الـ `optimistic bias`.\n• الاختيار (D): خاطئ لأن التحول إلى `Resubstitution` يغش التقييم ولا يحل مشكلة الأداء الحقيقية."
      }
    },
    {
      num: 25,
      type: "mcq",
      questionEn: "Which option states the definition of Unsupervised Learning AND lists ALL FOUR key theoretical & practical questions highlighted on Slide 33?",
      options: {
        A: "Partitioning unlabeled feature vectors Z into disjoint clusters where each sample belongs to one cluster; the 4 questions are: (1) Is there intrinsic structure or does the algorithm impose it? (2) How many clusters K exist? (3) How should similarity (distance metric) be defined? (4) How do we measure clustering quality?",
        B: "Assigning labeled feature vectors to predefined classes; the 4 questions are about confidence level Z, margin of error e, population size N, and proportion p",
        C: "Partitioning labeled data into overlapping classes; the 4 questions are about sensor bandwidth, resolution, spell-checking, and ASCII display",
        D: "Learning a policy from scalar rewards; the 4 questions are about translation, rotation, scale, and aspect ratio"
      },
      answer: "A",
      hintAr: {
        questionExplain: "السؤال يختبر تعريف التعلم غير الموجّه `Unsupervised Learning` والأسئلة النظرية والعملية الأربعة في الصندوق الأيمن من `Slide 33`.",
        conceptClue: "المدخل هو مجموعة بيانات غير مصنفة `Z` والهدف تقسيمها إلى مجموعات منفصلة `disjoint clusters` بحيث ينتمي كل عنصر لمجموعة واحدة. ثم راجع الأسئلة الأربعة: البنية الجوهرية `intrinsic structure`؟ عدد المجموعات `K`؟ مقياس التشابه/المسافة `distance metric`؟ قياس جودة التجميع `quality`؟",
        watchOut: "لاحظ كلمة `disjoint clusters` (مجموعات منفصلة غير متداخلة حيث ينتمي كل نموذج لمجموعة واحدة) — وهي مفتاح التعريف في `Slide 33`."
      },
      whyEn: "Slide 33: Unsupervised Learning partitions unlabeled feature vectors Z into disjoint clusters where each sample belongs to one cluster. The 4 key questions are: (1) Intrinsic structure vs. algorithm-imposed? (2) How many clusters (K)? (3) How to define similarity (distance metric)? (4) How to measure quality of clustering results?",
      explanationAr: {
        questionExplain: "السؤال يغطي محتوى `Slide 33` بالكامل: تعريف `Unsupervised Learning` والأسئلة الأربعة الجوهرية في التجميع `Clustering`.",
        summary: "التعلم غير الموجّه يقسم متجهات الخصائص غير المصنفة `Z` إلى تجمعات منفصلة `disjoint clusters` ينتمي فيها كل نموذج إلى تجمع واحد، وتدور أسئلته الأربعة حول: وجود بنية حقيقية مقابل فرضها من الخوارزمية، عدد التجمعات `K`، تعريف التشابه (مقياس المسافة)، وكيفية قياس جودة نتائج التجميع.",
        details: [
          "المدخل والهدف في صندوق `Slide 33`: `Input: Unlabeled dataset Z` و `Goal: Partition data points into disjoint sets (Clusters)`.",
          "السؤال `1`: هل توجد بنية جوهرية فعلية في البيانات أم أن الخوارزمية هي التي تفرضها `intrinsic structure vs. imposed`؟",
          "السؤال `2`: كم عدد التجمعات `K` الموجودة في البيانات؟",
          "السؤال `3`: كيف نعرّف التشابه (مقياس المسافة `distance metric`) في فضاء الخصائص؟",
          "السؤال `4`: كيف نقيس جودة نتائج التجميع `quality of clustering results`؟"
        ],
        whyOthersWrong: "• الاختيار (B): خاطئ لأن التسميات المسبقة تخص `Supervised Learning`، والرموز `Z, e, N, p` تخص معادلة حجم العينة (`Slide 16`).\n• الاختيار (C): خاطئ لأن التجمعات في تعريف `Slide 33` منفصلة `disjoint` لا متداخلة، والبنود الأربعة تخص مراحل الاستشعار والمعالجة اللاحقة والقرار.\n• الاختيار (D): خاطئ لأن تعلم السياسة من المكافآت يخص `Reinforcement Learning`، والبنود الأربعة تخص خصائص الثبات للخصائص."
      }
    },
    {
      num: 26,
      type: "mcq",
      questionEn: "A hospital collects a rare clinical dataset of only N = 22 patients (N < 30), while an e-commerce company has N = 100,000 labeled transactions. Based on the Data Split trade-offs (Slides 19–22), which evaluation choice is MOST appropriate for each?",
      options: {
        A: "Use Resubstitution for the hospital (to eliminate overfitting) and Leave-One-Out (K = 100,000) for the e-commerce company (for maximum speed)",
        B: "Use Bootstrap (effective when N < 30 despite slowness) or LOO for the tiny hospital dataset, and use K-fold Cross-Validation (e.g., K = 4 or 10) or Hold-out instead of LOO for the 100,000-sample dataset to avoid training 100,000 separate models",
        C: "Use Hold-out (14 train / 8 test) for the hospital because it minimizes variance on small samples, and use Bootstrap for the e-commerce company because it produces optimal classifiers",
        D: "Use Resubstitution for both because empirical training error R_emp(θ) is always an unbiased estimate of generalization error"
      },
      answer: "B",
      hintAr: {
        questionExplain: "سؤال تطبيقي يربط مفاضلات طرق تقسيم البيانات الخمس (`Slides 19–22`) بسيناريوهين عمليين: بيانات طبية نادرة صغيرة جداً (`N = 22 < 30`) وبيانات ضخمة (`N = 100,000`).",
        conceptClue: "تذكّر قاعدة كل طريقة من السلايدات: أي طريقة نُصّ صراحةً في `Slide 22` على أنها الأنسب لـ `N < 30` (مثل `rare clinical medical datasets`)؟ وأي طريقة في `Slide 21` تصبح مكلفة حسابياً جداً عند كبر `N` لأنها تدرب `N` نموذجاً منفصلاً؟",
        watchOut: "تجنب تماماً `Resubstitution` لتقدير التعميم، وتجنب `LOO` عند `N = 100,000` (تدريب مائة ألف نموذج!)، وتذكّر أن `Hold-out` ترفع التباين عند العينات الصغيرة جداً."
      },
      whyEn: "Slides 19–22: Bootstrap is explicitly recommended for small datasets (N < 30, e.g., rare clinical medical datasets); LOO is infeasible for N = 100,000 because it trains N separate models, so K-fold CV or Hold-out is far more practical. Resubstitution always gives optimistically biased estimates.",
      explanationAr: {
        questionExplain: "السؤال يختبر قدرتك على اختيار أسلوب التقسيم الأنسب عملياً بناءً على المزايا والعيوب المذكورة في `Slides 19–22`.",
        summary: "للبيانات الطبية النادرة (`N = 22 < 30`) يناسبها `Bootstrap` (كما نُصّ صراحة في `Slide 22`) أو `LOO`، أما للبيانات الضخمة (`N = 100,000`) فيناسبها `K-fold Cross-Validation` أو `Hold-out` لتجنب التكلفة الفلكية لتدريب `100,000` نموذج منفصل في `LOO`.",
        details: [
          "في `Slide 22`: ذُكر مثال `rare clinical medical datasets` مع شرط `N < 30` تحديداً كأفضل حالة استخدام لـ `Bootstrap`.",
          "في `Slide 21`: `LOO` تدرب `N` نموذجاً منفصلاً، وهو مقبول عند `N = 22` لكنه غير عملي ومكلف جداً عند `N = 100,000`.",
          "في `Slide 19`: `Hold-out` على `22` مريضاً فقط يترك `~7` مرضى للاختبار مما يرفع التباين بشدة، بينما على `100,000` عينة تكون `Hold-out` أو `K-fold` مستقرة وسريعة."
        ],
        whyOthersWrong: "• الاختيار (A): خاطئ لأن `Resubstitution` لا تزيل الـ `overfitting` بل تعاني من تحيز متفائل، و `LOO` على `100,000` عينة شديدة البطء لا الأسرع.\n• الاختيار (C): خاطئ لأن `Hold-out` تزيد التباين عند العينات الصغيرة، و `Bootstrap` تنتج مصنفات دون المثلى (`sub-optimal`).\n• الاختيار (D): خاطئ لأن `R_emp(θ)` متحيز بشكل متفائل ويقلل من تقدير خطأ التعميم."
      }
    },
    {
      num: 27,
      type: "tf",
      questionEn: "True or False: According to the definition of a Class in Pattern Recognition (Slide 5), all objects belonging to the same class must be strictly identical to one another.",
      options: {
        T: "True (صح)",
        F: "False (غلط)"
      },
      answer: "F",
      hintAr: {
        questionExplain: "تأكد من الصياغة الدقيقة لتعريف `Class` في `Slide 5`: هل يشترط تطابق الكائنات تماماً `strictly identical` داخل نفس الفئة؟",
        conceptClue: "انظر إلى صور الحروف المكتوبة بخط اليد في `Slides 3 & 5`: قارن بين الطرق المختلفة لكتابة حرف `A` أو رقم `2`، وتذكّر الصفة التي استخدمتها المحاضرة لوصف العلاقة بين عناصر الفئة الواحدة.",
        watchOut: "انتبه للكلمات المطلقة مثل `strictly identical` وتأكد هل تطابق النص الدقيق لتعريف `Class` في `Slide 5` أم تخالفه."
      },
      whyEn: "Slide 5 explicitly defines a Class as 'a collection of objects that are similar, but not necessarily identical, and which is distinguishable from other classes.'",
      explanationAr: {
        questionExplain: "العبارة تختبر الشرط الدقيق في تعريف الفئة `Class` في `Slide 5`.",
        summary: "العبارة خاطئة (`False — غلط`): الفئة `Class` هي مجموعة كائنات متشابهة وليست بالضرورة متطابقة (`similar, but not necessarily identical`) ويمكن تمييزها عن الفئات الأخرى.",
        details: [
          "في مثال الحروف المكتوبة باليد (`Slide 5`)، تختلف كل كتابة لحرف `A` عن الأخرى في الحجم والميل والشكل، ومع ذلك تنتمي جميعها إلى `Class A` لأنها تشترك في صفات عامة وتميّزها عن `Class B`.",
          "لو اشترطنا التطابق التام، لفشلت أنظمة التعرف على الأنماط مع أي تغير طفيف في خط اليد أو الإضاءة أو نبرة الصوت."
        ],
        whyOthersWrong: "الاختيار (`True — صح`) خاطئ لأن `Slide 5` ينص صراحةً على أن عناصر الفئة متشابهة وليست بالضرورة متطابقة `not necessarily identical`."
      }
    },
    {
      num: 28,
      type: "tf",
      questionEn: "True or False: In the Applications tables (Slides 7–8), Industrial automation (PCB inspection) takes an intensity or range image to classify products as defective/non-defective, whereas Speech recognition takes a speech waveform to classify spoken words.",
      options: {
        T: "True (صح)",
        F: "False (غلط)"
      },
      answer: "T",
      hintAr: {
        questionExplain: "العبارة تراجع صفّين من جدولي التطبيقات (`Slides 7–8`): الأتمتة الصناعية `Industrial automation` والتعرف على الكلام `Speech recognition`.",
        conceptClue: "راجع صفّي `Industrial automation` في `Slide 7` و `Speech recognition` في `Slide 8`، وطابق لكل منهما التطبيق والمدخل `Input Pattern` والفئة الناتجة `Pattern Class`.",
        watchOut: "تحقق من كل جزء في الجملة قبل الحكم (المجال، التطبيق، المدخل، والفئة الناتجة) للتأكد من عدم وجود أي تبديل خفي بين الصفوف."
      },
      whyEn: "Slide 7: Industrial automation → PCB inspection → Intensity or range image → Defective / non-defective nature of product. Slide 8: Speech recognition → Telephone directory enquiry with operator → Speech waveform → Spoken words.",
      explanationAr: {
        questionExplain: "العبارة تتحقق من دقة حفظك لمدخلات ومخرجات تطبيقين رئيسيين في جدولي `Slides 7–8`.",
        summary: "العبارة صحيحة (`True — صح`): كلا التطابقين مطابقان حرفياً لجدولي التطبيقات في `Slides 7–8`.",
        details: [
          "في `Slide 7`: `Industrial automation` ← التطبيق `Printed circuit board inspection` ← المدخل `Intensity or range image` ← الفئة `Defective / non-defective nature of product`.",
          "في `Slide 8`: `Speech recognition` ← التطبيق `Telephone directory enquiry with operator` ← المدخل `Speech waveform` ← الفئة `Spoken words`."
        ],
        whyOthersWrong: "الاختيار (`False — غلط`) خاطئ لأن كل التفاصيل الواردة في العبارة صحيحة ومطابقة تماماً للجدولين في المحاضرة."
      }
    },
    {
      num: 29,
      type: "tf",
      questionEn: "True or False: In the General Classification System (Slides 9–10 & 13), Segmentation occurs BEFORE Pre-processing and is responsible for transducing physical signals into digital data while managing sensor bandwidth and resolution.",
      options: {
        T: "True (صح)",
        F: "False (غلط)"
      },
      answer: "F",
      hintAr: {
        questionExplain: "العبارة تدمج بين ثلاث مراحل مبكرة في نظام التصنيف العام (`Data Acquisition / Sensing`, `Pre-processing`, `Segmentation`). راجع الترتيب والوظيفة بدقة!",
        conceptClue: "اسأل نفسك سؤالين من مخطط `Slides 9–10`: (1) أيهما يأتي أولاً: `Pre-processing` أم `Segmentation`؟ (2) أي مرحلة مسؤولة عن تحويل الإشارات الفيزيائية إلى بيانات رقمية وعن `bandwidth` و `resolution`؟",
        watchOut: "افحص كلاً من «ترتيب المراحل» و«الوظيفة المسندة لكل مرحلة» في العبارة قبل اختيار إجابتك."
      },
      whyEn: "Slides 9–10 & 13: Data Acquisition/Sensing (Stage 2) transduces physical signals into digital data (bandwidth, resolution); Pre-processing (Stage 3) cleans noise; Segmentation (Stage 4) comes AFTER Pre-processing to isolate target objects from background.",
      explanationAr: {
        questionExplain: "العبارة تختبر الترتيب الصحيح ووظيفة كل مرحلة من المراحل المبكرة في نظام التصنيف العام (`Slides 9–10 & 13`).",
        summary: "العبارة خاطئة (`False — غلط`): تأتي مرحلة التجزئة `Segmentation` (المرحلة `4`) **بعد** المعالجة الأولية `Pre-processing` (المرحلة `3`)، كما أن تحويل الإشارات الفيزيائية وإدارة `bandwidth` و `resolution` هي وظيفة المرحلة `2` (`Data Acquisition / Sensing`).",
        details: [
          "الترتيب الصحيح للمراحل الأولى: `1. Physical Environment → 2. Data Acquisition / Sensing → 3. Pre-processing → 4. Segmentation → 5. Feature Extraction`.",
          "تنظيف الضوضاء يتم في `Pre-processing` أولاً، ثم تعزل `Segmentation` الكائنات المستهدفة عن الخلفية أو الكائنات المجاورة."
        ],
        whyOthersWrong: "الاختيار (`True — صح`) خاطئ لأنه عكس ترتيب `Pre-processing` و `Segmentation` ونسب وظيفة `Data Acquisition / Sensing` إلى `Segmentation`."
      }
    },
    {
      num: 30,
      type: "tf",
      questionEn: "True or False: Refining a character classifier's output from 'c-a-t-e' to 'cat' using language modeling/spell-checking, evaluating decision confidence, and combining experts are all functions of the Post-processing stage (Slide 12).",
      options: {
        T: "True (صح)",
        F: "False (غلط)"
      },
      answer: "T",
      hintAr: {
        questionExplain: "العبارة تراجع المهام الثلاث والمثال التطبيقي لمرحلة `Post-processing` في `Slide 12`.",
        conceptClue: "راجع النقاط الثلاث والمثال التطبيقي تحت المرحلة `8. Post-processing` في `Slide 12`، وتأكد من مطابقتها للوظائف المذكورة في العبارة.",
        watchOut: "فرّق بين المعالجة التي تسبق استخراج الخصائص (`Pre-processing`) وبين التنقيح الذي يأتي بعد التصنيف الأولي (`Post-processing`)."
      },
      whyEn: "Slide 12 explicitly lists evaluation of confidence in decisions, exploitation of context to improve performance, combination of experts, and the spell-checking example ('c-a-t-e' → 'cat') under Stage 8: Post-processing.",
      explanationAr: {
        questionExplain: "العبارة تختبر محتوى المرحلة الثامنة `Post-processing` في `Slide 12`.",
        summary: "العبارة صحيحة (`True — صح`): جميع العناصر المذكورة (التصحيح اللغوي من `'c-a-t-e'` إلى `'cat'`، تقييم مستوى الثقة، ودمج الخبراء) تمثل صميم وظائف مرحلة `Post-processing`.",
        details: [
          "الهدف من `Post-processing` هو تنقيح نتيجة التصنيف الأولية عبر دمج السياق وقيود المجال وعتبات القرار لتقليل الإيجابيات الكاذبة `reduce false positives`.",
          "بعد إتمام `Post-processing`، تنتقل النتيجة المنقّحة إلى المرحلة `9` (`Decision`) لتنفيذ الفعل النهائي."
        ],
        whyOthersWrong: "الاختيار (`False — غلط`) خاطئ لأن كل المهام والمثال المذكور وردت حرفياً ضمن وصف `Post-processing` في `Slide 12`."
      }
    },
    {
      num: 31,
      type: "tf",
      questionEn: "True or False: In Step 1 (Collect Data) of the Pattern Recognition Design Cycle (Slide 14), data augmentation techniques include rotations, cropping, and noise injection.",
      options: {
        T: "True (صح)",
        F: "False (غلط)"
      },
      answer: "T",
      hintAr: {
        questionExplain: "العبارة تتحقق من أمثلة تعزيز البيانات `Data Augmentation` المذكورة تحت الخطوة الأولى `Collect Data` في `Slide 14`.",
        conceptClue: "راجع السطر الأخير في `Slide 14` تحت بند `Data Preprocessing & Cleaning`: ماذا كُتب بين قوسين بعد `data augmentation`؟",
        watchOut: "هذه التحويلات تُستخدم لتنويع وزيادة عينات التدريب بشكل مصطنع لتحسين تعميم النموذج."
      },
      whyEn: "Slide 14 under '1. Collect Data → Data Preprocessing & Cleaning' explicitly lists: 'data augmentation (rotations, cropping, noise injection).'",
      explanationAr: {
        questionExplain: "العبارة تختبر تفاصيل بند `Data Preprocessing & Cleaning` ضمن خطوة جمع البيانات في `Slide 14`.",
        summary: "العبارة صحيحة (`True — صح`): تدوير الصور `rotations`، والقص `cropping`، وحقن الضوضاء `noise injection` هي الأمثلة الثلاثة المذكورة حرفياً لـ `data augmentation` في `Slide 14`.",
        details: [
          "يشمل البند نفسه أيضاً إزالة الضوضاء `denoising`، التطبيع/التدريج `scaling/normalization`، ومعالجة القيم المفقودة `handling missing values`.",
          "يساعد `data augmentation` على توسيع بيانات التدريب وجعل المصنف أكثر صموداً أمام التغيرات الواقعية."
        ],
        whyOthersWrong: "الاختيار (`False — غلط`) خاطئ لأن الأمثلة الثلاثة وردت نصاً ضمن `Slide 14` في خطوة `Collect Data`."
      }
    },
    {
      num: 32,
      type: "tf",
      questionEn: "True or False: The sample size calculation n = (N × n₀) / (N + n₀ − 1) shown on Slides 16–18 is a form of statistical power analysis designed specifically for comparing machine learning algorithms.",
      options: {
        T: "True (صح)",
        F: "False (غلط)"
      },
      answer: "F",
      hintAr: {
        questionExplain: "العبارة تختبر الملاحظة التحذيرية الموجودة في المربع الأحمر أسفل `Slide 18` حول الغرض الحقيقي من معادلة حجم العينة.",
        conceptClue: "راجع المربع الأحمر أسفل `Slide 18` حول الغرض من هذه المعادلة: هل هي لحساب حجم عينة لنسبة في مجتمع `population proportion` أم هي `statistical power analysis` لمقارنة خوارزميات تعلم الآلة؟",
        watchOut: "دقّق في الملاحظة المرفقة بالمعادلة في `Slide 18` لمعرفة نطاق استخدامها وما استثنته المحاضرة صراحةً."
      },
      whyEn: "Slide 18 explicitly warns: 'Note: This calculation estimates sample size for a population proportion, NOT statistical power analysis for comparing machine learning algorithms.'",
      explanationAr: {
        questionExplain: "العبارة تختبر انتباهك للملاحظة المهمة التي أبرزها الدكتور في مربع أحمر في `Slide 18`.",
        summary: "العبارة خاطئة (`False — غلط`): هذه المعادلة تقدّر حجم العينة لنسبة سكانية `population proportion` فقط، وليست `statistical power analysis` لمقارنة خوارزميات التعلم الآلي.",
        details: [
          "النص الحرفي للملاحظة في `Slide 18`: `This calculation estimates sample size for a population proportion, not statistical power analysis for comparing machine learning algorithms`.",
          "بينما لمقارنة خوارزميات تعلم الآلة أو تحديد حجم بيانات التدريب، نستخدم أدوات أخرى مثل `statistical power analysis` المخصصة لاختبارات الفروض أو منحنيات التعلم `learning curves` (`Slide 15`)."
        ],
        whyOthersWrong: "الاختيار (`True — صح`) خاطئ لأنه يعارض التحذير الصريح الموجود في `Slide 18`."
      }
    },
    {
      num: 33,
      type: "tf",
      questionEn: "True or False: The Resubstitution method systematically overestimates generalization error because it tests the classifier on completely unseen data.",
      options: {
        T: "True (صح)",
        F: "False (غلط)"
      },
      answer: "F",
      hintAr: {
        questionExplain: "العبارة تتحدث عن اتجاه التحيز في طريقة `Resubstitution` (`Slide 19`) ونوع بيانات الاختبار المستخدمة فيها.",
        conceptClue: "تذكّر كيف تعمل `Resubstitution` في `Slide 19`: على أي بيانات تُدرَّب وعلى أي بيانات تُختبر؟ وهل ذلك يجعل الخطأ المقاس أعلى من خطأ التعميم الحقيقي (`overestimates`) أم أقل منه (`underestimates`)؟",
        watchOut: "افحص كلمتين محوريتين في العبارة: `overestimates` و `completely unseen data` وقارنهما بوصف `Resubstitution` في `Slide 19`."
      },
      whyEn: "Slide 19: Resubstitution tests on the EXACT SAME training data (not unseen data) and measures training error R_emp(θ), which systematically UNDERESTIMATES generalization error (optimistic bias) due to overfitting.",
      explanationAr: {
        questionExplain: "العبارة تختبر فهم اتجاه التحيز في طريقة `Resubstitution` في `Slide 19`.",
        summary: "العبارة خاطئة (`False — غلط`): طريقة `Resubstitution` تختبر على **نفس بيانات التدريب** لا على بيانات غير مرئية، ولذلك فهي **تقلل بشكل منهجي من تقدير خطأ التعميم** (`underestimates generalization error`) مما يسبب تحيزاً متفائلاً `optimistic bias`.",
        details: [
          "الخطأ المقاس هو `R_emp(θ)` (خطأ التدريب التجريبي)، وعند حدوث `overfitting` يصبح صغيراً جداً بشكل مضلِّل مقارنة بالخطأ الحقيقي على بيانات جديدة.",
          "أما التقييم على بيانات غير مرئية `unseen` فتوفره طرق مثل `Hold-out` و `K-fold Cross-Validation`."
        ],
        whyOthersWrong: "الاختيار (`True — صح`) خاطئ لأن `Resubstitution` لا تستخدم بيانات غير مرئية ولأنها تقلل من تقدير خطأ التعميم (`underestimates`) لا تبالغ فيه (`overestimates`)."
      }
    },
    {
      num: 34,
      type: "tf",
      questionEn: "True or False: In K-fold Cross-Validation (Slide 20), every data point appears in a test set exactly once and in a training set k − 1 times.",
      options: {
        T: "True (صح)",
        F: "False (غلط)"
      },
      answer: "T",
      hintAr: {
        questionExplain: "العبارة تراجع الميزة المحورية لطريقة `K-fold Cross-Validation` في `Slide 20`.",
        conceptClue: "تخيل تقسيم البيانات إلى `k` أجزاء وتكرار التجربة `k` مرة بحيث يُخصَّص جزء مختلف للاختبار في كل مرة؛ احسب عدد مرات ظهور كل نقطة بيانات في الاختبار وفي التدريب.",
        watchOut: "تحقق من الرقمين المذكورين في العبارة (`exactly once` و `k − 1 times`) وتأكد أن مجموعهما يساوي إجمالي عدد التجارب `k`."
      },
      whyEn: "Slide 20 explicitly states: 'Every data point gets to be in a test set exactly once and gets to be in a training set k − 1 times.'",
      explanationAr: {
        questionExplain: "العبارة تختبر النص المباشر لميزة `K-fold Cross-Validation` في `Slide 20`.",
        summary: "العبارة صحيحة (`True — صح`): لأن البيانات تُقسم إلى `k` أجزاء متساوية وتتكرر العملية `k` مرة بحيث يصبح جزء مختلف هو الاختبار في كل مرة، فإن كل نقطة بيانات تدخل الاختبار مرة واحدة بالضبط والتدريب `k − 1` مرة.",
        details: [
          "في النهاية يتم حساب متوسط الخطأ عبر جميع التجارب الـ `k` (`average error across all k trials`).",
          "هذا يقلل اعتماد نتيجة التقييم على تقسيم عشوائي واحد كما يحدث في `Hold-out`."
        ],
        whyOthersWrong: "الاختيار (`False — غلط`) خاطئ لأن هذه الخاصية هي الميزة الأساسية المنصوص عليها حرفياً باللون الأحمر في `Slide 20`."
      }
    },
    {
      num: 35,
      type: "tf",
      questionEn: "True or False: In Bootstrap resampling (Slide 22), N training samples are drawn WITHOUT replacement, guaranteeing zero duplicate samples in the training set and leaving 50% of the data for testing.",
      options: {
        T: "True (صح)",
        F: "False (غلط)"
      },
      answer: "F",
      hintAr: {
        questionExplain: "العبارة تختبر شرط السحب في طريقة `Bootstrap` (`Slide 22`): هل يتم بدون إرجاع `without replacement` وهل تبقى `50%` للاختبار؟",
        conceptClue: "فكّر منطقياً في السحب في `Bootstrap` (`Slide 22`): إذا سحبت `N` عينة من مجموعة حجمها `N`، هل السحب يتم مع الإرجاع أم بدونه؟ وما النسبة التقريبية التي تذهب لمجموعة الاختبار؟",
        watchOut: "افحص ثلاثة تفاصيل في العبارة معاً: شرط الإرجاع، وجود التكرارات `duplicates`، ونسبة `50%` مقارنة بما ورد في `Slide 22`."
      },
      whyEn: "Slide 22: Bootstrap selects N items WITH replacement (so samples can be selected more than once, producing duplicates), leaving approximately 36.8% of original data unselected for the test set.",
      explanationAr: {
        questionExplain: "العبارة تختبر آلية السحب ونسبة عينات الاختبار في `Bootstrap` (`Slide 22`).",
        summary: "العبارة خاطئة (`False — غلط`): في `Bootstrap` يتم السحب **مع الإرجاع** `WITH replacement` مما يسمح بتكرار العينات في مجموعة التدريب، وتبقى حوالي `~36.8%` من البيانات الأصلية غير مختارة فتُستخدم كمجموعة اختبار.",
        details: [
          "لو تم سحب `N` عينة من مجموعة حجمها `N` بدون إرجاع، لكانت مجموعة التدريب هي كل البيانات بالكامل ولن يتبقى أي عنصر للاختبار.",
          "مثال `Slide 22` يوضح: `Training Set: [x₂, x₂, x₅, x₈, ...] (Some duplicates)` و `Test Set: (~36.8% of original data)`."
        ],
        whyOthersWrong: "الاختيار (`True — صح`) خاطئ لأن السحب مع الإرجاع يسمح بالتكرارات ولأن نسبة مجموعة الاختبار حوالي `36.8%` وليس `50%`."
      }
    },
    {
      num: 36,
      type: "tf",
      questionEn: "True or False: Strong discriminative features should have smaller in-class (intra-class) variation than between-class (inter-class) variation, and should ideally be invariant to translation, rotation, and scale (Slides 24 & 30).",
      options: {
        T: "True (صح)",
        F: "False (غلط)"
      },
      answer: "T",
      hintAr: {
        questionExplain: "العبارة تجمع بين مبدأ القدرة التمييزية والثبات في `Slide 24` وقاعدة التباين داخل الفئة مقابل بين الفئات في `Slide 30`.",
        conceptClue: "تخيل فئتين في فضاء الخصائص: كلما كانت نقاط الفئة الواحدة متقاربة من بعضها (`small in-class variation`) وبعيدة عن الفئة الأخرى (`large between-class variation`) ولم تتأثر بالإزاحة أو الدوران أو الحجم، سهُل التصنيف!",
        watchOut: "تأكد من اتجاه المقارنة في الجملة: التباين الداخلي `smaller than` التباين بين الفئات."
      },
      whyEn: "Slide 24 (Discriminative Power & Invariance Properties) and Slide 30 ('Features need to be identified such that the in-class variations are less than the between-class variations') confirm both parts.",
      explanationAr: {
        questionExplain: "العبارة تتحقق من أهم شرطين لجودة الخصائص في `Slides 24 & 30`.",
        summary: "العبارة صحيحة (`True — صح`): الخصائص القوية تمييزياً تحقق تبايناً داخلياً أقل من التباين بين الفئات (`in-class < between-class`) وتكون ثابتة أمام تغيرات الإزاحة والدوران والمقياس.",
        details: [
          "في `Slide 24`: `Similar values for intra-class patterns` + `Distinct values for inter-class patterns` + `Robust to Translation, Rotation, and Scale variations`.",
          "في `Slide 30`: نصّ صريح باللون الأحمر يؤكد وجوب اختيار الخصائص بحيث تكون `the in-class variations are less than the between-class variations`."
        ],
        whyOthersWrong: "الاختيار (`False — غلط`) خاطئ لأن العبارة تطابق تماماً ما ورد في `Slides 24 & 30` دون أي تحريف."
      }
    },
    {
      num: 37,
      type: "tf",
      questionEn: "True or False: Feature Selection (Filter/Wrapper/Embedded) projects data into a lower-dimensional subspace via functional mappings like PCA and LDA, whereas Feature Extraction simply selects an unchanged subset of the original features (Slide 26).",
      options: {
        T: "True (صح)",
        F: "False (غلط)"
      },
      answer: "F",
      hintAr: {
        questionExplain: "العبارة تعرّف كلاً من `Feature Selection` و `Feature Extraction` من `Slide 26` — تحقق هل التعريفان في موضعهما الصحيح أم تم تبديلهما؟",
        conceptClue: "اربط بين الاسم والوظيفة في `Slide 26`: أيهما ينتقي مجموعة فرعية من الخصائص الأصلية كما هي، وأيهما يُسقط البيانات إلى فضاء فرعي جديد عبر دوال تحويل مثل `PCA` و `LDA`؟",
        watchOut: "راجع العبارة بحذر للتأكد من أن تعريف `Feature Selection` وتعريف `Feature Extraction` لم يتم تبديلهما!"
      },
      whyEn: "Slide 26 states the exact opposite: Feature Selection (Filter/Wrapper/Embedded) selects a subset d' of original d features without changing their definition, while Feature Extraction (PCA, LDA) projects into a lower-dimensional subspace via functional mappings.",
      explanationAr: {
        questionExplain: "العبارة تختبر عدم الخلط بين مصطلحي `Feature Selection` و `Feature Extraction` في `Slide 26`.",
        summary: "العبارة خاطئة (`False — غلط`): لقد تم عكس التعريفين تماماً! `Feature Selection` (`Filter/Wrapper/Embedded`) تختار مجموعة فرعية `d'` من الخصائص الأصلية دون تغيير تعريفها، بينما `Feature Extraction` (`PCA`, `LDA`) تُسقط البيانات إلى فضاء فرعي أقل أبعاداً عبر `functional mappings`.",
        details: [
          "في `Feature Selection`: تبقى الخصائص المختارة محتفظة بمعناها الأصلي (مثل اختيار الطول والوزن وحذف العمر).",
          "في `Feature Extraction`: تتولد خصائص جديدة مركّبة رياضياً من الخصائص الأصلية (مثل المكونات الرئيسية في `PCA`)."
        ],
        whyOthersWrong: "الاختيار (`True — صح`) خاطئ لأن العبارة عكست تماماً بين دوري `Feature Selection` و `Feature Extraction`."
      }
    },
    {
      num: 38,
      type: "tf",
      questionEn: "True or False: Linear Discriminant Analysis (LDA) reduces features by maximizing between-class separation and minimizing within-class variation, whereas Principal Component Analysis (PCA) focuses on preserving maximum variance/information in the data (Slide 27).",
      options: {
        T: "True (صح)",
        F: "False (غلط)"
      },
      answer: "T",
      hintAr: {
        questionExplain: "العبارة تراجع الفرق الجوهري بين `LDA` و `PCA` كما عُرض في `Slide 27`.",
        conceptClue: "تحقق من كل نصف: هل `LDA` تعظم `between-class separation` وتقلل `within-class variation`؟ وهل `PCA` تحافظ على أكبر قدر من `variance/information`؟",
        watchOut: "تأكد أن كل خوارزمية مقترنة بهدفها الصحيح ولم يتم تبديلهما."
      },
      whyEn: "Slide 27: PCA preserves maximum variance/information by capturing the largest variation in data; LDA separates different classes by maximizing between-class separation and minimizing within-class variation.",
      explanationAr: {
        questionExplain: "العبارة تختبر التمييز الدقيق بين هدفي `PCA` و `LDA` في `Slide 27`.",
        summary: "العبارة صحيحة (`True — صح`): تعظم `LDA` التباعد بين الفئات وتقلل التشتت داخل الفئة، بينما تحافظ `PCA` على أكبر قدر من التباين والمعلومات في البيانات.",
        details: [
          "`PCA` شائعة في تقليص الأبعاد والتصور البصري `dimensionality reduction and visualization` (مثال: `100` خاصية ← `10` مكونات رئيسية).",
          "`LDA` موجهة لفصل الفئات مثل تصنيف `cats vs. dogs` بأقصى قدر من التمايز."
        ],
        whyOthersWrong: "الاختيار (`False — غلط`) خاطئ لأن الوصفين مطابقان تماماً لما جاء في `Slide 27`."
      }
    },
    {
      num: 39,
      type: "tf",
      questionEn: "True or False: According to Slide 28, a classifier must always force every input feature vector into one of the designated target classes and can never assign it to a 'reject' class.",
      options: {
        T: "True (صح)",
        F: "False (غلط)"
      },
      answer: "F",
      hintAr: {
        questionExplain: "العبارة تتناول تعريف المصنف `Classifier` في `Slide 28` — هل يمكن للمصنف رفض تصنيف نمط غامض وإسناده لفئة الرفض `reject class`؟",
        conceptClue: "تذكّر الجملة الثالثة في `Slide 28` التي تعرّف `Classifier`: إلى أي خيارات يمكن أن يسند المصنف متجه الخصائص عند عدم اليقين؟",
        watchOut: "كلمات مطلقة مثل `must always` و `can never` تستدعي دائماً مراجعة النص الحرفي للتعريف في `Slide 28`."
      },
      whyEn: "Slide 28 explicitly defines a classifier as 'a program that inputs the feature vector and assigns it to one of a set of designated classes or to the \"reject\" class.'",
      explanationAr: {
        questionExplain: "العبارة تختبر تفصيلة مهمة في تعريف المصنف `Classifier` في `Slide 28` وهي وجود فئة الرفض `reject class`.",
        summary: "العبارة خاطئة (`False — غلط`): يمكن للمصنف أن يسند متجه الخصائص إما إلى إحدى الفئات المحددة أو إلى فئة الرفض `'reject' class` عندما يكون النمط غامضاً أو غير واثق من تصنيفه.",
        details: [
          "النص الحرفي في `Slide 28`: `A classifier is a program that inputs the feature vector and assigns it to one of a set of designated classes or to the \"reject\" class`.",
          "فئة الرفض مفيدة جداً في الأنظمة الحساسة (مثل التشخيص الطبي أو الأمن البيومتري) لتجنب قرارات خاطئة منخفضة الثقة وطلب مراجعة بشرية."
        ],
        whyOthersWrong: "الاختيار (`True — صح`) خاطئ لأنه ينكر وجود فئة الرفض `'reject' class` المذكورة صراحة في `Slide 28`."
      }
    },
    {
      num: 40,
      type: "tf",
      questionEn: "True or False: In Reinforcement Learning, no explicit correct target label is provided and the agent learns a policy via scalar reward/penalty feedback, whereas Unsupervised Learning partitions an unlabeled dataset Z into disjoint clusters (Slides 31 & 33).",
      options: {
        T: "True (صح)",
        F: "False (غلط)"
      },
      answer: "T",
      hintAr: {
        questionExplain: "العبارة تجمع بين تعريفي `Reinforcement Learning` (`Slide 31`) و `Unsupervised Learning` (`Slide 33`).",
        conceptClue: "تحقق من النصفين: (1) هل يتعلم الوكيل في `RL` سياسة `policy` من مكافأة/عقوبة عددية دون تسمية هدف صحيحة صريحة؟ (2) هل يقسم `Unsupervised Learning` مجموعة `Z` غير المصنفة إلى `disjoint clusters`؟",
        watchOut: "انتبه للفرق بين `scalar reward/penalty` في `RL` وبين `explicit class labels` في `Supervised Learning`."
      },
      whyEn: "Slide 31: Reinforcement Learning provides no explicit correct target label; the agent learns a policy via scalar reward/penalty feedback. Slide 33: Unsupervised Learning partitions unlabeled feature vectors Z into disjoint clusters.",
      explanationAr: {
        questionExplain: "العبارة تتحقق من التعريفين الحرفيين لكل من `Reinforcement Learning` و `Unsupervised Learning` في `Slides 31 & 33`.",
        summary: "العبارة صحيحة (`True — صح`): لا يقدم التعلم المعزز تسمية هدف صريحة بل يعلّم الوكيل سياسة عبر مكافأة/عقوبة عددية، بينما يقسم التعلم غير الموجَّه البيانات غير المصنفة `Z` إلى تجمعات منفصلة `disjoint clusters`.",
        details: [
          "في `Slide 31`: تم إبراز جملة `agent learns policy via scalar reward/penalty feedback` بالأصفر لأهميتها.",
          "في `Slide 33`: هدف `Unsupervised Learning` هو `Partition data points into disjoint sets (Clusters)` حيث ينتمي كل عنصر إلى تجمع واحد."
        ],
        whyOthersWrong: "الاختيار (`False — غلط`) خاطئ لأن شطري العبارة مطابقان نصاً ومضموناً لـ `Slides 31 & 33`."
      }
    }
  ]
});
