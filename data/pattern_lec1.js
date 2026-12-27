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
      type: "mcq",
      questionEn: "Which statement accurately captures the definition of a Class (Slide 5) together with the human sensing skills and pattern examples introduced in Lecture 01 (Slides 4 & 6)?",
      options: {
        A: "All objects belonging to the same Class must be 100% strictly identical, and patterns are restricted strictly to grayscale digital images",
        B: "Human sensing examples exclude smell and speech, and a Pattern Class is any random collection of unrelated measurements",
        C: "A Class is a collection of objects that are similar (not necessarily identical) and distinguishable from other classes; human examples include recognizing faces, spoken words, handwriting, and distinguishing fresh food from its smell; patterns include digit images, human voices, emails, medical measurements, and face photographs",
        D: "Pattern recognition only applies after objects are made identical via hardware sensors, excluding emails and medical measurements"
      },
      answer: "C",
      hintAr: {
        questionExplain: "السؤال يجمع بين شرط تعريف الفئة `Class` في `Slide 5` وبين أمثلة الحواس البشرية (`Slide 4`) وأمثلة الأنماط الخمسة (`Slide 6`).",
        conceptClue: "انظر لأمثلة الحروف المكتوبة باليد `A` و `B` في `Slide 5`، وراجع الأمثلة الأربعة لقدرات الإنسان في `Slide 4` (الوجه، الكلام، خط اليد، ورائحة الطعام الطازج) والأمثلة الخمسة للنمط في `Slide 6`.",
        watchOut: "احذر من الكلمات المطلقة مثل `strictly identical` (متطابقة تماماً) أو حصر الأنماط في الصور فقط — فالنمط يشمل الصوت والإيميلات والقياسات الطبية."
      },
      whyEn: "Slides 4–6: Slide 4 lists recognizing a face, understanding spoken words, reading handwriting, and distinguishing fresh food from its smell; Slide 5 defines a Class as similar (not necessarily identical) objects distinguishable from other classes; Slide 6 lists handwritten digit image, human voice, email message, medical measurement, and face photograph as patterns.",
      explanationAr: {
        questionExplain: "السؤال يختبر التعريف الدقيق للفئة `Class` وأمثلة المحاضرة التمهيدية في `Slides 4–6`.",
        summary: "الفئة `Class` هي مجموعة كائنات متشابهة وليست بالضرورة متطابقة (`similar, but not necessarily identical`) ومتميزة عن الفئات الأخرى؛ وتشمل أمثلة القدرات البشرية الوجه والكلام وخط اليد وتمييز الطعام الطازج برائحته، بينما تشمل الأنماط صور الأرقام والصوت البشري والإيميل والقياسات الطبية وصور الوجوه.",
        details: [
          "في `Slide 4`: الأربع مهارات البشرية المذكورة حرفياً هي: `recognizing a face`، `understanding spoken words`، `reading handwriting`، و `distinguishing fresh food from its smell`.",
          "في `Slide 5`: حروف `A` المكتوبة بخط اليد ليست متطابقة شكلاً لكنها متشابهة وتنتمي إلى `Class A` وتتمايز عن `Class B`.",
          "في `Slide 6`: الأنماط تتنوع بين الصور (`handwritten digit`, `face in a photograph`) وغير الصور (`human voice`, `email message`, `medical measurement`)، وأحد معامل المادة يهدف لتعرف الكمبيوتر على الأرقام المكتوبة باليد."
        ],
        whyOthersWrong: "• الاختيار (A): خاطئ لأن `Slide 5` ينص صراحةً على `not necessarily identical`، ولأن الأنماط ليست محصورة في الصور الرمادية.\n• الاختيار (B): خاطئ لأن `Slide 4` يذكر صراحةً الرائحة `smell` والكلام `spoken words`، ولأن `Pattern Class` تجمع أنماطاً تشترك في صفات عامة لا قياسات عشوائية.\n• الاختيار (D): خاطئ لأن الأنماط لا تُجبر لتكون متطابقة وتشمل الإيميلات والقياسات الطبية صراحةً في `Slide 6`."
      }
    },
    {
      num: 28,
      type: "mcq",
      questionEn: "Which set of mappings from the Applications of Pattern Recognition tables (Slides 7–8) is COMPLETELY ACCURATE across Problem Domain, Application, Input Pattern, and Pattern Class?",
      options: {
        A: "Data mining (Points in multi-dimension space → Compact & well-separated clusters); Document image analysis (Reading machine for the blind → Document image → Alphanumeric characters/words); Biometric recognition (Face, iris & fingerprint → Authorized user for access control); Speech recognition (Speech waveform → Spoken words)",
        B: "Document classification (Document image → Alphanumeric characters/words); Multimedia database retrieval (Multispectral image → Spoken words)",
        C: "Biometric recognition (Text document → Semantic categories); Data mining (Speech waveform → Defective / non-defective nature of product)",
        D: "Speech recognition (Video clip → Video genres); Document image analysis (DNA/Protein sequence → Compact & well-separated clusters)"
      },
      answer: "A",
      hintAr: {
        questionExplain: "السؤال يختبر بقية الصفوف المهمة في جدولي تطبيقات التعرف على الأنماط (`Slides 7–8`): التنقيب في البيانات، تحليل صور المستندات، التعرف البيومتري، والتعرف على الكلام.",
        conceptClue: "طابق كل مجال مع مدخله ومخرجه: ما الذي يأخذ `Points in multi-dimension space`؟ ما الذي يشغل `Reading machine for the blind`؟ ما الذي يأخذ `Face, iris & fingerprint`؟ وما الذي يأخذ `Speech waveform`؟",
        watchOut: "فرّق بدقة بين `Document classification` (مدخلها `Text document` ومخرجها `Semantic categories`) وبين `Document image analysis` (مدخلها `Document image` ومخرجها `Alphanumeric characters / words`)."
      },
      whyEn: "Slides 7–8 tables: Data mining uses points in multi-dimension space → compact and well-separated clusters; Document image analysis (Reading machine for the blind) uses document image → alphanumeric characters/words; Biometric recognition (Personal identification) uses face, iris & fingerprint → authorized user for access control; Speech recognition (Telephone directory enquiry with operator) uses speech waveform → spoken words.",
      explanationAr: {
        questionExplain: "السؤال يغطي بقية صفوف جدولي التطبيقات التسعة في `Slides 7–8` بدقة كاملة.",
        summary: "الاختيار الصحيح يطابق تماماً أربعة مجالات من الجدولين: `Data mining` (`Points in multi-dimension space → Compact and well-separated clusters`)، و `Document image analysis` (`Reading machine for the blind → Document image → Alphanumeric characters/words`)، و `Biometric recognition` (`Face, iris & fingerprint → Authorized user for access control`)، و `Speech recognition` (`Speech waveform → Spoken words`).",
        details: [
          "في `Slide 7`: `Document classification` تطبيقها `Internet search` ومدخلها `Text document` وفئتها `Semantic categories`، بينما `Document image analysis` تطبيقها `Reading machine for the blind` ومدخلها `Document image` وفئتها `Alphanumeric characters / words`.",
          "في `Slide 8`: `Multimedia database retrieval` تطبيقها `Internet search` ومدخلها `Video clip` وفئتها `Video genres e.g. action, dialogue etc`.",
          "في `Slide 8`: `Speech recognition` تطبيقها `Telephone directory enquiry with operator` ومدخلها `Speech waveform` وفئتها `Spoken words`."
        ],
        whyOthersWrong: "• الاختيار (B): خاطئ لأنه نسب مدخلات ومخرجات `Document image analysis` إلى `Document classification`، وخلط `Multimedia database retrieval` مع `Remote sensing` و `Speech recognition`.\n• الاختيار (C): خاطئ لأنه نسب مدخلات `Document classification` إلى `Biometric recognition` ومدخلات `Speech recognition` و `Industrial automation` إلى `Data mining`.\n• الاختيار (D): خاطئ لأنه نسب `Video clip` إلى `Speech recognition` ونسب `DNA/Protein sequence` (التي تخص `Bioinformatics`) إلى `Document image analysis`."
      }
    },
    {
      num: 29,
      type: "mcq",
      questionEn: "What is the EXACT end-to-end sequence of the 9 stages in the General Classification System (Slides 9–13), and which stage manages sensor bandwidth and resolution?",
      options: {
        A: "Physical environment → Segmentation → Data acquisition/sensing → Pre-processing → Features → Feature extraction → Classification → Decision → Post-processing; Segmentation manages bandwidth and resolution",
        B: "Data acquisition/sensing → Physical environment → Feature extraction → Pre-processing → Segmentation → Classification → Features → Post-processing → Decision; Pre-processing manages bandwidth and resolution",
        C: "Physical environment → Data acquisition/sensing → Segmentation → Pre-processing → Feature extraction → Features → Post-processing → Classification → Decision; Feature extraction manages bandwidth and resolution",
        D: "Physical environment → Data acquisition/sensing → Pre-processing → Segmentation → Feature extraction → Features → Classification → Post-processing → Decision; Data acquisition/sensing (Stage 2) manages bandwidth and resolution"
      },
      answer: "D",
      hintAr: {
        questionExplain: "السؤال يختبر الترتيب الكامل الدقيق للمراحل التسع في مخطط نظام التصنيف العام (`Slides 9–12`) ومعرفة المرحلة المسؤولة عن قضايا `bandwidth` و `resolution` (`Slide 13`).",
        conceptClue: "تتبّع المخطط الأخضر على يمين `Slides 9–12` من الأعلى للأسفل: هل ننظف الإشارة (`Pre-processing`) أولاً أم نعزل الكائن (`Segmentation`)؟ وهل `Post-processing` يأتي قبل `Decision` أم بعده؟",
        watchOut: "فخ شائع في الامتحانات: عكس ترتيب `Pre-processing` و `Segmentation` أو نسب قضايا `bandwidth` و `resolution` إلى مرحلة التجزئة بدلاً من مرحلة الاستشعار `Data acquisition/sensing`!"
      },
      whyEn: "Slides 9–13: Exact 9-stage order is Physical environment → Data acquisition/sensing → Pre-processing → Segmentation → Feature extraction → Features → Classification → Post-processing → Decision. Slide 13 explicitly places bandwidth and resolution under Data acquisition and sensing (Stage 2).",
      explanationAr: {
        questionExplain: "السؤال يثبّت الترتيب التسلسلي الكامل للمراحل التسع في نظام التصنيف العام ومهام المرحلة الثانية في `Slides 9–13`.",
        summary: "الترتيب الدقيق للمراحل هو: `Physical environment → Data acquisition/sensing → Pre-processing → Segmentation → Feature extraction → Features → Classification → Post-processing → Decision`، والمرحلة المسؤولة عن `bandwidth` و `resolution` هي `Data acquisition/sensing` (المرحلة `2`).",
        details: [
          "المرحلة `2` (`Data acquisition/sensing`): قياس المتغيرات الفيزيائية وتحويل الإشارات إلى بيانات رقمية، وأبرز قضاياها في `Slide 13` هما `bandwidth` و `resolution`.",
          "المرحلة `3` (`Pre-processing`) تسبق المرحلة `4` (`Segmentation`): ننظف الضوضاء والشوائب أولاً ثم نفصل الكائنات المستهدفة عن الخلفية.",
          "المرحلة `8` (`Post-processing`) تسبق المرحلة `9` (`Decision`): ننقّح التصنيف الأولي ونقيّم الثقة أولاً ثم نُخرج الفعل النهائي القابل للتنفيذ."
        ],
        whyOthersWrong: "• الاختيار (A): خاطئ لأنه قدّم `Segmentation` قبل `Data acquisition` و `Pre-processing` وعكس `Features` مع `Feature extraction` وعكس `Decision` مع `Post-processing`.\n• الاختيار (B): خاطئ لأنه بدأ بـ `Data acquisition` قبل `Physical environment` ووضع `Feature extraction` قبل `Pre-processing` و `Segmentation`.\n• الاختيار (C): خاطئ لأنه وضع `Segmentation` قبل `Pre-processing` ووضع `Post-processing` قبل `Classification` ونسب `bandwidth/resolution` لمرحلة `Feature extraction`."
      }
    },
    {
      num: 30,
      type: "mcq",
      questionEn: "Which option correctly lists ALL THREE pillars of Stage 8 (Post-processing) and distinguishes them from the actionable outputs of Stage 9 (Decision) on Slide 12?",
      options: {
        A: "Post-processing pillars: noise filtering, deskewing, and thresholding; Decision outputs: feature vector extraction and model learning",
        B: "Post-processing pillars: (1) evaluation of confidence in decisions, (2) exploitation of context to improve performance, and (3) combination of experts (to reduce false positives); Decision outputs: displaying the recognized ASCII character, unlocking a device, issuing an automated medical alert, or routing a defective product",
        C: "Post-processing pillars: sensor bandwidth control, random sampling, and PCA projection; Decision outputs: spell-checking 'c-a-t-e' into 'cat'",
        D: "Post-processing pillars: splitting training and test sets, computing sample size, and data augmentation; Decision outputs: removing background noise"
      },
      answer: "B",
      hintAr: {
        questionExplain: "السؤال يختبر العناصر الثلاثة المكتوبة باللون الأحمر تحت المرحلة `8. Post-processing` في `Slide 12`، ويفرّق بينها وبين أمثلة المخرجات النهائية في المرحلة `9. Decision`.",
        conceptClue: "تذكّر ما تفعله `Post-processing` لتقليل الـ `false positives` (تقييم الثقة + استغلال السياق + دمج الخبراء)، ثم قارن ذلك بالأفعال التنفيذية النهائية الأربعة المذكورة في `Decision`.",
        watchOut: "لا تخلط بين عمليات تنقية الصورة الأولية (`noise filtering, deskewing, thresholding` في المرحلة `3`) وبين ركائز المعالجة اللاحقة (`Post-processing` في المرحلة `8`)."
      },
      whyEn: "Slide 12 lists the three Post-processing pillars — evaluation of confidence in decisions, exploitation of context to improve performance, and combination of experts — to refine preliminary classification and reduce false positives, whereas Stage 9 (Decision) delivers final actionable outputs (displaying ASCII character, unlocking a device, issuing an automated medical alert, routing a defective product).",
      explanationAr: {
        questionExplain: "السؤال يختبر تفاصيل المرحلتين الثامنة والتاسعة في `Slide 12` بصورة دقيقة وشاملة.",
        summary: "الركائز الثلاث لمرحلة `Post-processing` هي: تقييم الثقة في القرارات، استغلال السياق لتحسين الأداء، ودمج الخبراء (لتقليل الإنذارات الكاذبة `false positives`)؛ أما مرحلة `Decision` فتسلم المخرج التنفيذي النهائي مثل عرض حرف `ASCII` أو فتح قفل جهاز أو إصدار تنبيه طبي أو توجيه منتج معيب.",
        details: [
          "الركيزة `1`: `Evaluation of confidence in decisions` — قياس مدى موثوقية التصنيف الأولي وفق عتبات القرار `decision thresholds`.",
          "الركيزة `2`: `Exploitation of context to improve performance` — مثل التدقيق الإملائي لتحويل `'c-a-t-e'` إلى `'cat'`.",
          "الركيزة `3`: `Combination of experts` — دمج قرارات عدة نماذج أو خبراء لرفع الدقة وتقليل `false positives`.",
          "أمثلة `Decision` الأربعة الحرفية في `Slide 12`: `Displaying the recognized ASCII character`، `unlocking a device`، `issuing an automated medical alert`، `routing a defective product on an industrial assembly line`."
        ],
        whyOthersWrong: "• الاختيار (A): خاطئ لأن `noise filtering` و `deskewing` و `thresholding` تخص `Pre-processing` (المرحلة `3`) لا `Post-processing`.\n• الاختيار (C): خاطئ لأن التدقيق الإملائي مثال لـ `Post-processing` وليس `Decision`، كما أن `bandwidth` و `PCA` يخصان مراحل أخرى.\n• الاختيار (D): خاطئ لأن تقسيم البيانات وحساب حجم العينة وتعزيز البيانات تخص مرحلة `Collect Data` في دورة التصميم (`Slides 14–16`)."
      }
    },
    {
      num: 31,
      type: "mcq",
      questionEn: "Under Step 1 (Collect Data) of the Pattern Recognition Design Cycle (Slide 14), which option accurately groups the Data Acquisition sources AND the Data Preprocessing & Cleaning techniques?",
      options: {
        A: "Data Acquisition: PCA and LDA only; Data Preprocessing & Cleaning: Maximum Likelihood and Minimum Distance rules",
        B: "Data Acquisition: spell-checking and ASCII display; Data Preprocessing & Cleaning: training N separate LOO models",
        C: "Data Acquisition: only physical hardware microphones; Data Preprocessing & Cleaning: removing all validation data without normalization",
        D: "Data Acquisition: sensors, digital image capturing, audio recordings, or web scraping; Data Preprocessing & Cleaning: denoising, scaling/normalization, handling missing values, and data augmentation (rotations, cropping, noise injection)"
      },
      answer: "D",
      hintAr: {
        questionExplain: "السؤال يختبر التفاصيل الفرعية تحت الخطوة الأولى `1. Collect Data` في `Slide 14`: مصادر جمع البيانات (`Data Acquisition`) وعمليات التنظيف والتعزيز (`Data Preprocessing & Cleaning`).",
        conceptClue: "راجع النقطتين الأولى والثالثة تحت `Types / Techniques` في `Slide 14`: لاحظ تضمين `web scraping` ضمن مصادر الجمع، ولاحظ الأربع عمليات في التنظيف والتي تختتم بـ `data augmentation` وأمثلتها الثلاثة.",
        watchOut: "تذكّر أن `rotations` و `cropping` و `noise injection` هي أمثلة `data augmentation` المذكورة نصاً في `Slide 14`!"
      },
      whyEn: "Slide 14 (1. Collect Data): Data Acquisition includes sensors, digital image capturing, audio recordings, or web scraping; Data Preprocessing & Cleaning includes denoising, scaling/normalization, handling missing values, and data augmentation (rotations, cropping, noise injection).",
      explanationAr: {
        questionExplain: "السؤال يختبر جميع البنود الفرعية للخطوة الأولى `Collect Data` في دورة التصميم (`Slide 14`).",
        summary: "تشمل مصادر `Data Acquisition` كلاً من الحساسات والتقاط الصور الرقمية والتسجيلات الصوتية و `web scraping`، بينما تشمل `Data Preprocessing & Cleaning` إزالة الضوضاء `denoising` والتطبيع/التدريج `scaling/normalization` ومعالجة القيم المفقودة `handling missing values` وتعزيز البيانات `data augmentation` (`rotations, cropping, noise injection`).",
        details: [
          "البند الأول (`Data Acquisition`): `Sensors, digital image capturing, audio recordings, or web scraping`.",
          "البند الثاني (`Data Split`): تقسيم العينات إلى `Training (70%)` و `Validation (15%)` و `Test (15%)`.",
          "البند الثالث (`Data Preprocessing & Cleaning`): `Denoising`، `scaling/normalization`، `handling missing values`، و `data augmentation (rotations, cropping, noise injection)`."
        ],
        whyOthersWrong: "• الاختيار (A): خاطئ لأن `PCA` و `LDA` تقنيات استخراج خصائص (`Slide 27`) و `Maximum Likelihood` و `Minimum Distance` نماذج تصنيف (`Slide 29`).\n• الاختيار (B): خاطئ لأن التدقيق الإملائي وعرض `ASCII` يخصان `Post-processing` و `Decision`، و `LOO` طريقة تقسيم بيانات.\n• الاختيار (C): خاطئ لأن `Slide 14` يذكر أربعة مصادر جمع بيانات متنوعة ويؤكد على التطبيع `scaling/normalization` والاحتفاظ بمجموعة التحقق."
      }
    },
    {
      num: 32,
      type: "mcq",
      questionEn: "Regarding the sample size procedure on Slides 16–18, which statement is COMPLETELY CORRECT about both the calculator probability P = (1 + C) / 2 and the scope note on Slide 18?",
      options: {
        A: "For C = 99%, we enter P = 0.99 into InvNorm to get Z = 2.576, and the formula n = (N × n₀)/(N + n₀ − 1) is the standard statistical power analysis for comparing ML algorithms",
        B: "For C = 80%, we enter P = 0.80 into InvNorm to get Z = 1.960, and the formula applies only when comparing two deep learning architectures",
        C: "For C = 99%, P = (1 + 0.99)/2 = 0.995 gives Z = InvNorm(0.995, 0, 1) ≈ 2.576 (and for C = 80%, P = 0.90 gives Z ≈ 1.282); moreover, Slide 18 explicitly notes this calculation estimates sample size for a population proportion, NOT statistical power analysis for comparing machine learning algorithms",
        D: "For any confidence level C, P = C / 2 is passed to InvNorm, and the finite population adjustment increases n above n₀"
      },
      answer: "C",
      hintAr: {
        questionExplain: "السؤال يجمع بين تطبيق معادلة استخراج `Z` بالآلة الحاسبة (`Slide 17`) على قيم جدول `Slide 16` (`C = 99%` و `C = 80%`) وبين الملاحظة التحذيرية في المربع الأحمر بـ `Slide 18`.",
        conceptClue: "احسب `P = (1 + C) / 2` لكل من `C = 0.99` و `C = 0.80` وتأكد من قيمتي `Z` في جدول `Slide 16`، ثم تذكّر نص التحذير الأحمر في أسفل `Slide 18` حول الغرض الحقيقي من المعادلة.",
        watchOut: "فخّان مهمان هنا: (1) لا تُدخل `C` مباشرة في `InvNorm` بل أدخل `(1 + C) / 2`، (2) المعادلة لتقدير نسبة في مجتمع `population proportion` وليست `statistical power analysis` لمقارنة خوارزميات `ML`!"
      },
      whyEn: "Slides 16–18: Using Z = Φ⁻¹((1 + C)/2), C = 0.99 gives P = 0.995 → Z = 2.576, and C = 0.80 gives P = 0.90 → Z = 1.282. Slide 18's boxed note states: 'This calculation estimates sample size for a population proportion, not statistical power analysis for comparing machine learning algorithms.'",
      explanationAr: {
        questionExplain: "السؤال يختبر دقة حساب `P` و `Z` من `Slides 16–17` وفهم الملاحظة التحذيرية الجوهرية في `Slide 18`.",
        summary: "عند `C = 99%` نحسب `P = (1 + 0.99)/2 = 0.995` فتعطي `Z = 2.576`، وعند `C = 80%` نحسب `P = (1 + 0.80)/2 = 0.90` فتعطي `Z = 1.282`؛ كما ينبه `Slide 18` صراحةً إلى أن هذا الحساب يقدّر حجم عينة لنسبة سكانية `population proportion` وليس `statistical power analysis` لمقارنة خوارزميات التعلم الآلي.",
        details: [
          "تحقق بقانون `Slide 17`: `P = (1 + 0.99) / 2 = 0.995` ← `InvNorm(0.995, 0, 1) = 2.576` (مطابق لجدول `Slide 16`).",
          "تحقق عند `C = 80%`: `P = (1 + 0.80) / 2 = 0.90` ← `InvNorm(0.90, 0, 1) = 1.282` (مطابق لجدول `Slide 16`).",
          "التعديل للمجتمع المحدود `n = (N × n₀) / (N + n₀ − 1)` يُقلّص حجم العينة المطلوب دائماً مقارنةً بـ `n₀` (مثل انخفاضه من `384.16` إلى `278` عند `N = 1,000`).",
          "الملاحظة التحذيرية في `Slide 18`: هذه المعادلة لاستطلاع نسبة في مجتمع وليست تحليل قوة إحصائية لمقارنة خوارزميات تعلم الآلة."
        ],
        whyOthersWrong: "• الاختيار (A): خاطئ لأنه أدخل `0.99` بدلاً من `0.995` (والأول يعطي `2.326` وهو لثقة `98%`!) وعكس الملاحظة التحذيرية في `Slide 18`.\n• الاختيار (B): خاطئ لأن `InvNorm(0.80, 0, 1) ≈ 0.842` لا `1.960` ولأنه عكس نطاق استخدام المعادلة.\n• الاختيار (D): خاطئ لأن `P = (1 + C) / 2` لا `C / 2`، كما أن تصحيح المجتمع المحدود يخفض `n` أقل من `n₀` لا يرفعه فوقها."
      }
    },
    {
      num: 33,
      type: "mcq",
      questionEn: "Why is the Resubstitution error estimate R_emp(θ) considered optimistically biased rather than pessimistic (Slide 19), and how does Hold-out address this bias?",
      options: {
        A: "Resubstitution evaluates the model on the exact same training dataset, so R_emp(θ) systematically UNDERESTIMATES generalization error due to overfitting (optimistic bias); Hold-out evaluates on an unseen 33.3% test set to provide an unbiased estimate, though variance increases when sample sizes are small",
        B: "Resubstitution evaluates on completely unseen test data and therefore systematically OVERESTIMATES generalization error; Hold-out eliminates variance completely on small samples",
        C: "Resubstitution discards 66.7% of the dataset before training, whereas Hold-out trains and tests on 100% of the exact same data",
        D: "Both Resubstitution and Hold-out systematically overestimate generalization error because neither uses replacement sampling"
      },
      answer: "A",
      hintAr: {
        questionExplain: "السؤال يدقّق في اتجاه التحيز في `Resubstitution` (`Slide 19`): لماذا يُسمّى «تحيزاً متفائلاً» `optimistic bias`؟ وماذا تفعل طريقة `Hold-out` لمعالجته؟",
        conceptClue: "عندما يمتحن الطالب في نفس الأسئلة التي حفظها أثناء المذاكرة (`training data`)، هل ستبدو نسبة خطئه «أقل من الحقيقة» (`underestimates`) أم «أعلى من الحقيقة» (`overestimates`)؟ وكيف توفر `Hold-out` تقييماً أنظف؟",
        watchOut: "اتجاه الخطأ هنا حساس جداً في الامتحانات: التحيز المتفائل `optimistic bias` يعني أن خطأ التدريب `R_emp(θ)` **يقلل من تقدير** خطأ التعميم (`underestimates`) وليس يبالغ فيه (`overestimates`)!"
      },
      whyEn: "Slide 19: Resubstitution tests on the exact same training data, measuring R_emp(θ) which systematically UNDERESTIMATES generalization error due to overfitting (optimistic bias). Hold-out splits 66.7% train / 33.3% unseen test, giving a cleaner, unbiased estimate of generalization error, though it reduces training data and increases variance for small sample sizes.",
      explanationAr: {
        questionExplain: "السؤال يختبر فهم اتجاه التحيز في `Resubstitution` والمفاضلة الدقيقة لطريقة `Hold-out` في `Slide 19`.",
        summary: "لأن `Resubstitution` تختبر النموذج على نفس بيانات التدريب، فإن الخطأ التجريبي `R_emp(θ)` يقلل بشكل منهجي من تقدير خطأ التعميم (`underestimates generalization error`) بسبب `overfitting` مما يخلق تحيزاً متفائلاً؛ بينما تعالج `Hold-out` هذا التحيز بالاختبار على `33.3%` بيانات غير مرئية فتعطي تقديراً غير متحيز لكنه يعاني من زيادة التباين عند صغر العينة.",
        details: [
          "التمييز اللغوي والرياضي: «تحيز متفائل» `optimistic bias` = الخطأ المقاس أصغر من الخطأ الحقيقي (`R_emp(θ) < R_true(θ)`) أي تقليل من تقدير الخطأ `underestimation`.",
          "في `Hold-out` (`Slide 19`): التخصيص `66.7%` (ثلثين) للتدريب و `33.3%` (ثلث) للاختبار يضمن بيانات غير مرئية `unseen`، لكنه يقلص بيانات التدريب ويعتمد على عينة اختبار صغيرة فيرفع التباين مع العينات الصغيرة."
        ],
        whyOthersWrong: "• الاختيار (B): خاطئ لأنه عكس عمل `Resubstitution` (تستخدم بيانات التدريب لا بيانات غير مرئية، وتقلل تقدير الخطأ لا تبالغ فيه) وعكس أثر `Hold-out` على التباين مع العينات الصغيرة.\n• الاختيار (C): خاطئ لأنه عكس تماماً بين `Resubstitution` و `Hold-out`.\n• الاختيار (D): خاطئ لأن `Hold-out` تعطي تقديراً غير متحيز `unbiased` و `Resubstitution` تقلل تقدير الخطأ لا تبالغ فيه."
      }
    },
    {
      num: 34,
      type: "mcq",
      questionEn: "Suppose a dataset contains N = 200 samples. Comparing 4-fold Cross-Validation (K = 4, Slide 20) with Leave-One-Out Cross-Validation (LOO, Slide 21), which breakdown of model trainings, per-trial split sizes, and per-sample usage is EXACT?",
      options: {
        A: "4-fold CV trains 1 model (50 train / 150 test) and tests each sample 3 times; LOO trains 2 models (100 train / 100 test)",
        B: "4-fold CV trains 4 models (150 train / 50 test each), testing each sample 4 times; LOO trains 199 models (1 train / 199 test each)",
        C: "4-fold CV trains 4 models (150 train / 50 test each) where every sample appears in a test set exactly 1 time and in a training set k − 1 = 3 times; LOO sets K = N = 200, training 200 separate models (199 train / 1 test each) where every sample is tested once and trained on 199 times",
        D: "Both 4-fold CV and LOO train 200 models, and in both methods ~36.8% of samples are never tested"
      },
      answer: "C",
      hintAr: {
        questionExplain: "سؤال حسابي تطبيقي على `N = 200` عينة يختبر قواعد `K-fold CV` (`K = 4` في `Slide 20`) و `Leave-One-Out` (`K = N` في `Slide 21`).",
        conceptClue: "اقسم `200` على `K = 4` لمعرفة حجم كل جزء (`fold`)؛ في كل تجربة من الـ `4` تجارب يُستخدم جزء واحد للاختبار و `3` أجزاء للتدريب. وفي `LOO` يكون `K = N = 200`، كم نموذجاً ندرّب وكم عينة تدريب في كل مرة؟",
        watchOut: "تذكّر القاعدة المكتوبة بالأحمر في `Slide 20`: كل نقطة بيانات تدخل مجموعة الاختبار **مرة واحدة بالضبط** ومجموعة التدريب **`k − 1` مرة** — في كل من `K-fold` و `LOO`!"
      },
      whyEn: "Slides 20–21: For N = 200 and K = 4, each fold has 200/4 = 50 samples, so 4 models train on 3×50 = 150 samples and test on 50; every point is tested once and trained k−1 = 3 times. For LOO (K = N = 200), 200 separate models train on N−1 = 199 samples and test on 1 sample, with every point tested once and trained 199 times.",
      explanationAr: {
        questionExplain: "السؤال يطبق قوانين `K-fold Cross-Validation` و `Leave-One-Out (LOO)` بالأرقام الدقيقة على عينة حجمها `N = 200` (`Slides 20–21`).",
        summary: "في `4-fold CV` ندرّب `4` نماذج (`150` تدريب و `50` اختبار في كل تجربة) فتُختبر كل عينة مرة واحدة وتُدرَّب `3` مرات؛ أما في `LOO` فيكون `K = N = 200` فندرّب `200` نموذج منفصل (`199` تدريب و `1` اختبار في كل تجربة) وتُختبر كل عينة مرة واحدة وتُدرَّب `199` مرة.",
        details: [
          "في `4-fold CV` (`Slide 20`): حجم الجزء الواحد `200 / 4 = 50` عينة؛ في كل تجربة نستخدم `k − 1 = 3` أجزاء للتدريب (`150` عينة) وجزءاً واحداً للاختبار (`50` عينة)، ثم نحسب متوسط الخطأ عبر الـ `4` تجارب.",
          "في `LOO` (`Slide 21`): حالة خاصة بـ `K = N = 200`؛ كل نموذج يتدرب على `N − 1 = 199` عينة ويُختبر على عينة واحدة، مما يعطي تقديراً شبه غير متحيز لكنه يتطلب تدريب `200` نموذج منفصل."
        ],
        whyOthersWrong: "• الاختيار (A): خاطئ لأنه عكس حجم التدريب والاختبار (`150` تدريب لا `50`) وعدد مرات الاختبار، كما أن `LOO` تعني `K = N = 200` وليس `K = 2`.\n• الاختيار (B): خاطئ لأنه ذكر أن كل عينة تُختبر `4` مرات في `4-fold` (الصواب مرة واحدة) وعكس حجم التدريب والاختبار في `LOO`.\n• الاختيار (D): خاطئ لأن `4-fold` تدرب `4` نماذج فقط، وفي `K-fold` و `LOO` تُختبر `100%` من العينات (لا تُترك `36.8%` كما في تجربة `Bootstrap` واحدة)."
      }
    },
    {
      num: 35,
      type: "mcq",
      questionEn: "In Bootstrap resampling (Slide 22), WHY must the N training items be drawn WITH replacement rather than WITHOUT replacement, and what are the resulting test-set fraction and classifier trade-off?",
      options: {
        A: "Sampling without replacement creates duplicates; sampling with replacement guarantees zero duplicates, a 50% test set, and optimal individual classifiers",
        B: "Sampling N items from a size-N dataset WITH replacement allows duplicates in the training set so ~36.8% of original samples are never picked and form the test set (repeated B times, e.g., 200); however, Bootstrap is computationally intensive (slow) and produces sub-optimal individual classifiers",
        C: "Sampling with replacement ensures every original sample appears exactly once in training and once in testing, making Bootstrap the fastest evaluation method",
        D: "Sampling with replacement is only valid when N > 10,000 and guarantees zero bias and optimal individual models"
      },
      answer: "B",
      hintAr: {
        questionExplain: "السؤال يختبر المنطق الرياضي والخصائص العملية لطريقة `Bootstrap` في `Slide 22`: لماذا «مع الإرجاع» `WITH replacement`؟ وما نسبة مجموعة الاختبار؟ وما العيبان المذكوران باللون الأحمر؟",
        conceptClue: "فكّر: لو كان لديك `N` عينة وسحبت منها `N` عينة **بدون إرجاع**، كم عينة ستتبقى للاختبار؟ (صفر!). إذن السحب **مع الإرجاع** ضروري لتكرار بعض العينات في التدريب وترك نحو `~36.8%` للاختبار!",
        watchOut: "تذكّر المفاضلة المذكورة صراحةً في `Slide 22`: بطيئة/مكلفة حسابياً `computationally intensive (slow)` وتنتج مصنفات فردية دون المثلى `never optimal / sub-optimal`."
      },
      whyEn: "Slide 22: Drawing N items WITH replacement allows duplicates in training, leaving ~36.8% (unselected samples) for testing (sampling N of N without replacement would leave 0 test samples). Repeated B times (e.g., 200), Bootstrap is computationally intensive (slow) and produces sub-optimal individual classifiers (most effective for small N < 30).",
      explanationAr: {
        questionExplain: "السؤال يختبر الآلية الدقيقة لطريقة `Bootstrap` وسبب السحب مع الإرجاع والمفاضلات الواردة في `Slide 22`.",
        summary: "سحب `N` عينة من مجموعة حجمها `N` **مع الإرجاع** يسمح بتكرار بعض العينات داخل مجموعة التدريب، فتبقى حوالي `~36.8%` من البيانات الأصلية غير مختارة فتُستخدم كمجموعة اختبار (وتتكرر العملية `B` مرة مثل `200`)؛ لكن `Bootstrap` مكلفة حسابياً وبطيئة وتنتج مصنفات فردية دون المثلى `sub-optimal`.",
        details: [
          "لو سُحبت `N` عينة من أصل `N` بدون إرجاع، لكانت مجموعة التدريب مطابقة لكامل البيانات الأصلية بنسبة `100%` ولن يتبقى أي عنصر للاختبار.",
          "السبب الرياضي لـ `~36.8%`: احتمال عدم اختيار عنصر معين خلال `N` سحبات مستقلة مع الإرجاع هو `(1 − 1/N)^N → e⁻¹ ≈ 0.3679 ≈ 36.8%`.",
          "رغم أنها بطيئة ومصنفاتها الفردية `never optimal / sub-optimal`، إلا أنها قيّمة جداً عندما تكون البيانات شحيحة `N < 30`."
        ],
        whyOthersWrong: "• الاختيار (A): خاطئ لأنه عكس أثر الإرجاع على التكرارات وذكر `50%` بدلاً من `~36.8%` ومصنفات `optimal` بدلاً من `sub-optimal`.\n• الاختيار (C): خاطئ لأن السحب مع الإرجاع يسبب تكرارات ويستبعد `~36.8%` من التدريب، كما أن `Bootstrap` بطيئة وليست الأسرع.\n• الاختيار (D): خاطئ لأن أفضل حالة استخدام لـ `Bootstrap` في `Slide 22` هي العينات الصغيرة `N < 30` لا `N > 10,000`، ومصنفاتها الفردية غير مثلى."
      }
    },
    {
      num: 36,
      type: "mcq",
      questionEn: "According to the Feature Selection strategy and discriminative criteria (Slides 23–25 & 30), how should a designer select features and what variance & invariance properties must strong features satisfy?",
      options: {
        A: "Measure as few candidate features as possible initially, ensure in-class variation is much larger than between-class variation, and make features highly sensitive to rotation and scale",
        B: "Keep all redundant and irrelevant features so feature space volume grows exponentially and makes data denser",
        C: "Discard domain knowledge completely and choose features whose values are identical across different classes",
        D: "Measure a broad set of candidate features first then apply feature reduction to remove redundant and irrelevant dimensions (reducing overhead, improving generalization, mitigating overfitting); strong features must have smaller in-class (intra-class) variation than between-class (inter-class) variation and be invariant to translation, rotation, and scale"
      },
      answer: "D",
      hintAr: {
        questionExplain: "السؤال يجمع بين استراتيجية اختيار الخصائص وفوائدها (`Slides 23 & 25`) وبين شرطَي التباين والثبات الهندسي (`Slides 24 & 30`).",
        conceptClue: "راجع الاستراتيجية الموصى بها في `Slides 23 & 25` (قياس مجموعة واسعة من الخصائص المرشحة أولاً ثم التقليص وإزالة المكرر وغير المفيد)، وتحقّق من علاقة `in-class variation` مقارنة بـ `between-class variation` (`Slide 30`) والثبات أمام `Translation, Rotation, Scale` (`Slide 24`).",
        watchOut: "تذكّر دائماً: التباين داخل نفس الفئة `in-class` يجب أن يكون **أصغر** من التباين بين الفئات المختلفة `between-class`، وزيادة الأبعاد تجعل البيانات **متناثرة** `sparse` لا كثيفة!"
      },
      whyEn: "Slides 23–25 & 30: Strategy is to measure a broad set of candidate features then apply feature reduction to remove redundant/irrelevant dimensions (reducing computational overhead, improving generalization, mitigating overfitting). Good features require in-class variation < between-class variation and invariance to translation, rotation, and scale.",
      explanationAr: {
        questionExplain: "السؤال يربط بين الاستراتيجية العملية لتقليص الخصائص (`Slides 23 & 25`) ومعايير جودة الخصائص (`Slides 24 & 30`).",
        summary: "الاستراتيجية الموصى بها هي قياس مجموعة واسعة من الخصائص المرشحة ثم تطبيق تقنيات تقليص الخصائص لإزالة الأبعاد المكررة وغير ذات الصلة (لتقليل العبء الحسابي وتحسين التعميم والحد من `overfitting`)، ويجب أن تحقق الخصائص القوية تبايناً داخلياً أقل من التباين بين الفئات (`in-class < between-class`) مع الثبات ضد الإزاحة والدوران والمقياس.",
        details: [
          "المخطط في `Slide 25`: `High-Dimensional Features → [Feature Selection: Removes redundant & irrelevant features] → Informative Subspace (Reduced Dimension)`.",
          "المبدأ الأحمر في `Slide 30`: `Features need to be identified such that the in-class variations are less than the between-class variations`.",
          "خصائص الثبات الثلاث في `Slide 24`: مقاومة تغيرات الإزاحة `Translation` والدوران `Rotation` والمقياس/الحجم `Scale`."
        ],
        whyOthersWrong: "• الاختيار (A): خاطئ لأنه عكس الاستراتيجية (`measure more / broad set first`) وعكس شرط التباين (`in-class < between-class`) وعكس شرط الثبات.\n• الاختيار (B): خاطئ لأن النمو الأسي لحجم الفضاء يجعل البيانات متناثرة `sparse` لا كثيفة ويسبب `overfitting`.\n• الاختيار (C): خاطئ لأن `Domain Dependence & Prior Knowledge` أول اعتبار في `Slide 24`، وتطابق القيم بين فئات مختلفة يفقد الخاصية قدرتها التمييزية تماماً."
      }
    },
    {
      num: 37,
      type: "mcq",
      questionEn: "A medical team starts with d = 50 clinical measurements and wants to keep d' = 12 of those original measurements with their exact physical meanings unchanged, whereas a vision team maps a 28×28 = 784-pixel digit image into 20 newly transformed features. Based on Slide 26, which approaches are they using respectively?",
      options: {
        A: "Feature Extraction (PCA/LDA) for the medical team, and Feature Selection (Filter/Wrapper/Embedded) for the vision team",
        B: "Feature Selection (Filter/Wrapper/Embedded — selecting a subset d' of original d features without changing their fundamental definition) for the medical team, and Feature Extraction (projecting into a lower-dimensional subspace via functional mappings such as PCA/LDA) for the vision team",
        C: "Feature Selection for both teams because both reduce the dimensionality of data",
        D: "Feature Extraction for both teams because Filter/Wrapper/Embedded methods alter the physical definition of every selected feature"
      },
      answer: "B",
      hintAr: {
        questionExplain: "سؤال تطبيقي يضعك أمام حالتين عمليتين لاختبار التفريق الحاسم في `Slide 26` بين `Feature Selection` و `Feature Extraction`.",
        conceptClue: "اسأل نفسك سؤالاً واحداً: هل احتفظنا بالخصائص الأصلية نفسها دون تغيير تعريفها الأساسي (`subset d' of original d features`)، أم أنشأنا خصائص جديدة في فضاء فرعي أقل أبعاداً عبر دوال تحويل `functional mappings`؟",
        watchOut: "فخ شائع جداً في الامتحانات: الخلط بين طرق `Feature Selection` (`Filter / Wrapper / Embedded`) وبين طرق `Feature Extraction` (`PCA / LDA`)!"
      },
      whyEn: "Slide 26: Feature Selection (Filter/Wrapper/Embedded) selects a subset d' of original d features without changing their fundamental definition (medical team). Feature Extraction (PCA, LDA) projects from high-dimensional space to a lower-dimensional subspace via functional mappings (vision team: 28×28 = 784 pixels → 20 features).",
      explanationAr: {
        questionExplain: "السؤال يطبق التفريق الجوهري بين `Feature Selection` و `Feature Extraction` في `Slide 26` على سيناريوهين واضحين.",
        summary: "الفريق الطبي يستخدم `Feature Selection` (`Filter/Wrapper/Embedded`) لأنه ينتقي مجموعة فرعية `d' = 12` من القياسات الأصلية `d = 50` دون تغيير معناها الفيزيائي، بينما فريق الرؤية الحاسوبية يستخدم `Feature Extraction` (`PCA/LDA`) لأنه يُسقط الـ `784` بكسل إلى `20` خاصية جديدة عبر دوال تحويل `functional mappings`.",
        details: [
          "قاعدة `Feature Selection` (`Slide 26`): انتقاء `d' < d` من الخصائص الأصلية كما هي (`without changing their fundamental definition`) بأساليب `Filter` أو `Wrapper` أو `Embedded`.",
          "قاعدة `Feature Extraction` (`Slide 26`): إسقاط الفضاء عالي الأبعاد إلى فضاء فرعي أقل أبعاداً عبر `functional mappings` مثل `PCA` و `LDA`.",
          "المثال الحرفي في `Slide 26`: اختزال صورة رقم مكتوب باليد `28 × 28 = 784` بكسل إلى `20` خاصية معبرة (تقليص بنسبة `97.45%`)."
        ],
        whyOthersWrong: "• الاختيار (A): خاطئ لأنه عكس تماماً بين `Feature Selection` و `Feature Extraction`.\n• الاختيار (C): خاطئ لأن تحويل `784` بكسل إلى `20` خاصية جديدة محوَّلة رياضياً هو `Feature Extraction` وليس مجرد انتقاء بكسلات أصلية.\n• الاختيار (D): خاطئ لأن أساليب `Filter/Wrapper/Embedded` تنتمي إلى `Feature Selection` ولا تغيّر التعريف الأساسي للخصائص المختارة."
      }
    },
    {
      num: 38,
      type: "mcq",
      questionEn: "An analyst needs to (1) compress 100 original features into 10 components for dimensionality reduction and visualization while preserving maximum data variance, and (2) project labeled 'cats vs. dogs' features to maximize between-class separation while minimizing within-class variation. Which pair of techniques from Slide 27 matches tasks (1) and (2) respectively?",
      options: {
        A: "(1) PCA (Principal Component Analysis), and (2) LDA (Linear Discriminant Analysis)",
        B: "(1) LDA (Linear Discriminant Analysis), and (2) PCA (Principal Component Analysis)",
        C: "(1) Hold-out splitting, and (2) Bootstrap resampling",
        D: "(1) Resubstitution, and (2) Leave-One-Out Cross-Validation"
      },
      answer: "A",
      hintAr: {
        questionExplain: "السؤال يعرض المهمتين الحرفيتين المذكورتين كأمثلة في `Slide 27` (`100 → 10` للتصور البصري وحفظ التباين، و `cats vs. dogs` لتعظيم الفصل بين الفئات) ويطلب مطابقة كل مهمة مع خوارزميتها.",
        conceptClue: "تذكّر الكلمتين المفتاحيتين في `Slide 27`: `variance/information + visualization` تشير لإحدى الخوارزميتين، بينما `separate different classes + maximize between-class separation & minimize within-class variation` تشير للأخرى!",
        watchOut: "لا تبدّل بين `PCA` و `LDA`! حرف `D` في `LDA` هو `Discriminant` (تمييزي — أي هدفه التمييز والفصل بين الفئات!)."
      },
      whyEn: "Slide 27 explicitly gives (1) PCA: 100 original features → 10 principal components, preserving maximum variance/information for dimensionality reduction and visualization; and (2) LDA: cats vs. dogs, maximizing between-class separation and minimizing within-class variation.",
      explanationAr: {
        questionExplain: "السؤال يختبر التطبيق المباشر لمقارنة `PCA` مقابل `LDA` وأمثلتهما الحرفية في `Slide 27`.",
        summary: "المهمة (1) هي `PCA` (تحويل `100` خاصية إلى `10` مكونات رئيسية للحفاظ على أكبر تباين ومعلومات وللتصور البصري)، والمهمة (2) هي `LDA` (تعظيم الفصل بين الفئات `between-class` وتقليل التشتت داخل الفئة `within-class` كما في مثال `cats vs. dogs`).",
        details: [
          "في `Slide 27 — PCA`: الهدف الحفاظ على أكبر قدر من `variance/information` عبر إيجاد اتجاهات التغير الأعظم في البيانات، واستخدامها الشائع `Dimensionality reduction and visualization`.",
          "في `Slide 27 — LDA`: الهدف تقليص الخصائص مع فصل الفئات المختلفة `separate different classes` عبر تعظيم `between-class separation` وتقليل `within-class variation`."
        ],
        whyOthersWrong: "• الاختيار (B): خاطئ لأنه عكس تماماً بين وظيفتَي `PCA` و `LDA`.\n• الاختيار (C): خاطئ لأن `Hold-out` و `Bootstrap` تقنيات تقسيم بيانات (`Slides 19 & 22`) وليست تقنيات استخراج خصائص.\n• الاختيار (D): خاطئ لأن `Resubstitution` و `LOO` طرق تقييم/تقسيم بيانات (`Slides 19 & 21`) وليست تقنيات تقليص أبعاد."
      }
    },
    {
      num: 39,
      type: "mcq",
      questionEn: "According to the formal definitions in Step 3 (Model) on Slide 28, how are a 'Feature Extractor' and a 'Classifier' defined, and what special output option can a Classifier choose when an input pattern is ambiguous?",
      options: {
        A: "A feature extractor assigns final class labels directly from raw pixels; a classifier must always force every input into one of the target classes and can never reject any input",
        B: "A feature extractor collects raw survey data from students; a classifier performs only unsupervised clustering into unlabeled sets",
        C: "A feature extractor and a classifier are the exact same program that ignores feature vectors and outputs only raw sensor waveforms",
        D: "A feature extractor is a program that inputs raw data (e.g., an image) and extracts features for classification; a classifier is a program that inputs the feature vector and assigns it to one of a set of designated classes OR to the 'reject' class"
      },
      answer: "D",
      hintAr: {
        questionExplain: "السؤال يختبر التعريفات الثلاثة الرسمية في `Slide 28` (خصوصاً `Feature extractor` و `Classifier`) والخيار الخاص المتاح للمصنف عند غموض النمط.",
        conceptClue: "راجع النقطتين الثانية والثالثة في `Slide 28`: ما مدخل ومخرج `feature extractor`؟ وما مدخل ومخرج `classifier` — وبالتحديد ماذا يفعل عند عدم القدرة على الجزم بفئة معينة؟",
        watchOut: "تذكّر مصطلح `\"reject\" class` المذكور نصاً في آخر سطر بالجهة اليسرى من `Slide 28`: المصنف غير مُلزم دائماً بإجبار النمط الغامض على دخول إحدى الفئات المستهدفة!"
      },
      whyEn: "Slide 28 defines: (1) A feature extractor is a program that inputs the data (image) and extracts features that can be used in classification; (2) A classifier is a program that inputs the feature vector and assigns it to one of a set of designated classes or to the 'reject' class.",
      explanationAr: {
        questionExplain: "السؤال يختبر التعريفات الحرفية لـ `Feature extractor` و `Classifier` ودور فئة الرفض `reject class` في `Slide 28`.",
        summary: "مستخرج الخصائص `Feature extractor` برنامج يأخذ البيانات (مثل الصورة) ويستخرج منها الخصائص اللازمة للتصنيف، بينما المصنف `Classifier` برنامج يأخذ متجه الخصائص ويسنده إما إلى إحدى الفئات المحددة أو إلى فئة الرفض `'reject' class` عند الغموض.",
        details: [
          "التعريفات الثلاثة الكاملة في `Slide 28`: `Class` (مجموعة كائنات تشترك في خصائص مهمة)، `Feature extractor` (برنامج يستخرج الخصائص من البيانات/الصورة)، و `Classifier` (برنامج يأخذ متجه الخصائص ويسنده لإحدى الفئات أو لـ `'reject' class`).",
          "أهمية فئة الرفض `'reject' class`: تحمي النظام من اتخاذ قرار تصنيفي خاطئ عندما يكون النمط غامضاً أو خارج التوزيع المعروف، فتسمح بإحالته للمراجعة البشرية أو طلب قياس إضافي."
        ],
        whyOthersWrong: "• الاختيار (A): خاطئ لأنه خلط بين دوري مستخرج الخصائص والمصنف، ونفى وجود فئة الرفض `'reject' class` المذكورة صراحةً في `Slide 28`.\n• الاختيار (B): خاطئ لأن جمع الاستبيانات يخص `Data Collection`، والمصنف يخصص متجه الخصائص لفئات محددة أو فئة الرفض لا تجميعاً غير موجّه فقط.\n• الاختيار (C): خاطئ لأن مستخرج الخصائص والمصنف برنامجان/مرحلتان منفصلتان متكاملتان تعتمد الثانية على متجه الخصائص الناتج من الأولى."
      }
    },
    {
      num: 40,
      type: "mcq",
      questionEn: "In the Machine Learning paradigm architecture diagram (Slides 30–31 & 33), which option EXACTLY matches each paradigm's Input, Feedback mechanism, and Output?",
      options: {
        A: "Supervised: Data without Labels → Classes; Unsupervised: States + Actions + Reward → Action; Reinforcement: Data with Labels + Error → Mapping",
        B: "Supervised: States + Actions + Targets → Action; Unsupervised: Data with Labels + Error → Disjoint Clusters; Reinforcement: Data without Labels → Mapping",
        C: "Supervised: Data with Labels + Targets/Error feedback → Mapping (continuous value prediction & class/label prediction); Unsupervised: Data without Labels (dataset Z) → Classes / disjoint clusters based on similarity; Reinforcement: States + Actions + Evaluations/Reward scalar feedback (no explicit target label) → Action / learned policy",
        D: "Supervised, Unsupervised, and Reinforcement Learning all require explicit teacher labels and differ only in whether PCA or LDA is applied first"
      },
      answer: "C",
      hintAr: {
        questionExplain: "السؤال يختبر المخطط التفصيلي في `Slide 31` (صفوف `Input` و `Feedback` و `Output`) مع تصنيف المهام في `Slide 30` وتعريف `Z` و `disjoint clusters` في `Slide 33`.",
        conceptClue: "تتبّع الأعمدة الثلاثة في رسم `Slide 31` من أعلى (`Input`) إلى أسفل (`Output`): العمود الأيسر (`Data with Labels` + `Targets/Error` ← `Mapping`)، الأوسط (`Data without Labels` ← `Classes/Clusters`)، والأيمن (`States + Actions` + `Evaluations/Reward` ← `Action`).",
        watchOut: "تذكّر أن `Reinforcement Learning` لا تتلقى `explicit correct target label` أبداً، بل تتعلم سياسة `policy` عبر تغذية راجعة عددية `scalar reward/penalty feedback`!"
      },
      whyEn: "Slides 30–31 & 33: Supervised takes Data with Labels + Targets/Error → Mapping (continuous value & class/label prediction); Unsupervised takes Data without Labels (unlabeled dataset Z) → Classes / disjoint clusters based on similarity; Reinforcement takes States + Actions + Evaluations/Reward (scalar reward/penalty, no explicit target label) → Action / policy.",
      explanationAr: {
        questionExplain: "السؤال يغطي الترابط الكامل بين `Slides 30, 31 & 33` حول بنية أنماط التعلم الثلاثة.",
        summary: "في `Supervised Learning` المدخل `Data with Labels` مع تغذية `Targets/Error` والمخرج `Mapping` (تنبؤ مستمر أو تصنيف فئات)؛ وفي `Unsupervised Learning` المدخل `Data without Labels` (`Z`) والمخرج `Classes` / تجمعات منفصلة `disjoint clusters`؛ وفي `Reinforcement Learning` المدخل `States + Actions` مع تغذية `Evaluations/Reward` عددية دون تسمية هدف صريحة والمخرج `Action` (سياسة متعلَّمة).",
        details: [
          "العمود `1` (`Supervised Learning` — `Slides 30–31`): يشمل مهمتين: التنبؤ بقيم متصلة `Continuous value prediction` والتنبؤ بالفئات `Class/Label Prediction`، مع تصحيح الخطأ عبر `Targets` و `Error`.",
          "العمود `2` (`Unsupervised Learning` — `Slides 30, 31 & 33`): لا توجد تغذية خطأ من معلم ولا فئات مسبقة؛ بل تقسيم بيانات `Z` غير المصنفة إلى `disjoint clusters` بناءً على التشابه `similarity`.",
          "العمود `3` (`Reinforcement Learning` — `Slides 30–31`): تفاعل الوكيل مع البيئة عبر `States + Actions` لتعلم سياسة `policy` تعظّم المكافأة العددية `scalar reward/penalty feedback`."
        ],
        whyOthersWrong: "• الاختيار (A): خاطئ لأنه دوّر الأعمدة الثلاثة بشكل خاطئ فخلط مدخلات ومخرجات كل نمط.\n• الاختيار (B): خاطئ لأنه أعطى `States + Actions` للتعلم الموجّه و `Data with Labels` للتعلم غير الموجّه.\n• الاختيار (D): خاطئ لأن التسميات الصريحة من المعلم تقتصر على `Supervised Learning` فقط ولا توجد في `Unsupervised` أو `Reinforcement`."
      }
    }
  ],
  problems: [
    {
      id: "1.1",
      kind: "notebook",
      slideRef: "Slides 16–18",
      shortLabelAr: "حساب حجم العينة Sample Size",
      titleEn: "Representative Sample Size Calculation (Cochran's Formula, Z-Score via InvNorm & Finite Population Adjustment)",
      titleAr: "حساب حجم العينة الممثِّلة لمجتمع محدود (حساب قيمة Z بالآلة الحاسبة + حجم العينة المبدئي n₀ + التعديل للمجتمع المحدود n)",
      givenEn: "Suppose that the population is N = 1,000 students, and we want to collect a representative sample to study their satisfaction with an online learning system. Given: Population size N = 1,000, Confidence level C = 95% (0.95), Margin of error e = 5% (0.05), and Expected proportion p = 50% (0.5).",
      requiredEn: "1) Find the critical Z-value using the inverse standard normal CDF and calculator steps. 2) Calculate the initial sample size n_0. 3) Adjust n_0 for the finite population N = 1,000 to obtain the required sample size n. 4) Compare n_0 and n across 90%, 95%, and 99% confidence levels using the Slide 16 Z-table.",
      dataBlocks: [
        {
          type: "table",
          headers: ["Confidence Level (C)", "Cumulative Prob P = (1 + C)/2", "Critical Value (Z)"],
          rows: [
            ["80%", "0.9000", "1.282"],
            ["85%", "0.9250", "1.440"],
            ["90%", "0.9500", "1.645"],
            ["95%", "0.9750", "1.960"],
            ["98%", "0.9900", "2.326"],
            ["99%", "0.9950", "2.576"],
            ["99.9%", "0.9995", "3.291"]
          ]
        }
      ],
      formulas: [
        {
          labelEn: "Critical Z-Value (Inverse Standard Normal CDF — Slide 17)",
          math: "Z = Φ⁻¹((1 + C) / 2) = InvNorm(P, 0, 1),   where P = (1 + C) / 2",
          latex: "Z = \\Phi^{-1}\\!\\left(\\frac{1 + C}{2}\\right) = \\text{InvNorm}(P,\\, 0,\\, 1), \\quad P = \\frac{1 + C}{2}",
          noteAr: "مسار الآلة الحاسبة (Slide 17): `MENU → Distribution → Normal → InvN` مع وسط `0` وانحراف معياري `1`."
        },
        {
          labelEn: "Step 1 — Initial Sample Size (Cochran's Formula — Slide 16)",
          math: "n_0 = [Z² × p(1 − p)] / e²",
          latex: "n_0 = \\frac{Z^2 \\cdot p(1 - p)}{e^2}",
          noteAr: "`Z`: القيمة الحرجة لمستوى الثقة، `p`: النسبة المتوقعة (`0.5` تعطي أكبر حجم عينة متحفّظ)، `e`: هامش الخطأ المسموح به."
        },
        {
          labelEn: "Step 2 — Finite Population Adjustment (Slide 18)",
          math: "n = (N × n_0) / (N + n_0 − 1) = n_0 / [1 + (n_0 − 1) / N]",
          latex: "n = \\frac{N \\times n_0}{N + n_0 - 1} = \\frac{n_0}{1 + \\dfrac{n_0 - 1}{N}}",
          noteAr: "الصيغتان متكافئتان جبرياً تماماً؛ نستخدمهما عندما يكون حجم المجتمع `N` معلوماً ومحدوداً (مثل `1,000` طالب)."
        }
      ],
      examSteps: [
        {
          titleEn: "Step 1: Compute the Critical Value Z for C = 95% (Slide 17)",
          textEn: "Convert C = 95% to decimal (C = 0.95), compute the cumulative two-tailed probability P, then evaluate InvNorm(P, 0, 1) (Calculator path: MENU → Distribution → Normal → InvN).",
          math: "P = (1 + 0.95) / 2 = 0.975  ⇒  Z = InvNorm(0.975, 0, 1) ≈ 1.960",
          latex: "P = \\frac{1 + 0.95}{2} = 0.975 \\implies Z = \\text{InvNorm}(0.975,\\, 0,\\, 1) \\approx 1.960",
          table: null
        },
        {
          titleEn: "Step 2: Calculate Initial Sample Size n_0 (Slide 16)",
          textEn: "Substitute Z = 1.96, p = 0.5, and e = 0.05 into Cochran's initial sample size formula.",
          math: "n_0 = (1.96² × 0.5(1 − 0.5)) / 0.05² = (3.8416 × 0.25) / 0.0025 = 0.9604 / 0.0025 = 384.16",
          latex: "n_0 = \\frac{1.96^2 \\times 0.5(1 - 0.5)}{0.05^2} = \\frac{3.8416 \\times 0.25}{0.0025} = \\frac{0.9604}{0.0025} = 384.16",
          table: null
        },
        {
          titleEn: "Step 3: Adjust for the Finite Population N = 1,000 (Slide 18)",
          textEn: "Apply the finite population correction formula with N = 1,000 and n_0 = 384.16, and round up to a whole number of students.",
          math: "n = (1000 × 384.16) / (1000 + 384.16 − 1) = 384160 / 1383.16 = 277.7408 ≈ 278 students",
          latex: "n = \\frac{1000 \\times 384.16}{1000 + 384.16 - 1} = \\frac{384160}{1383.16} \\approx 277.74 \\approx 278",
          table: null
        },
        {
          titleEn: "Step 4: Confidence Level Sensitivity Check (Using Slide 16 Z-Table, N = 1,000, p = 0.5, e = 0.05)",
          textEn: "Verify how changing the confidence level C affects Z, n_0, and adjusted n (note the quick shortcut: with p = 0.5 and e = 0.05, n_0 = 100 × Z²).",
          math: "C = 90% ⇒ n_0 = 270.60, n = 213.14 (214);  C = 95% ⇒ n_0 = 384.16, n = 277.74 (278);  C = 99% ⇒ n_0 = 663.58, n = 399.13 (400)",
          latex: "n_0 = 100 \\cdot Z^2 \\quad (\\text{when } p=0.5,\\; e=0.05)",
          table: {
            type: "table",
            headers: ["Confidence C", "P = (1+C)/2", "Z", "Initial n₀ = 100·Z²", "Adjusted n (N = 1,000)", "Required Students (ceil)"],
            rows: [
              ["90%", "0.950", "1.645", "270.60", "213.14", "214"],
              ["95% (Slide Example)", "0.975", "1.960", "384.16", "277.74", "278"],
              ["99%", "0.995", "2.576", "663.58", "399.13", "400"]
            ]
          }
        }
      ],
      finalAnswerEn: "Z ≈ 1.960,  n_0 = 384.16,  and  n = 277.74 ≈ 278 students (required sample size for N = 1,000 at 95% confidence and 5% margin of error).",
      finalAnswerLatex: "Z = 1.96, \\quad n_0 = 384.16, \\quad n \\approx 278\\text{ students}",
      finalAnswerAr: "حجم العينة المبدئي هو `n₀ = 384.16`، وبعد التعديل للمجتمع المحدود (`N = 1,000` طالب) يصبح حجم العينة المطلوب `n ≈ 278` طالباً.",
      explanationAr: {
        overview: "المثال ده هو المسألة الحسابية الرئيسية في المحاضرة الأولى (`Slides 16–18`). فكرته ببساطة: عايزين نعرف كام طالب نحتاج نسألهم من أصل `1,000` طالب عشان نضمن نسبة ثقة `95%` وهامش خطأ لا يتعدى `±5%` بدون ما نضطر نجمع بيانات المجتمع كله.",
        steps: [
          "الخطوة 1: نحوّل النسب المئوية إلى أرقام عشرية (`C = 0.95`، `e = 0.05`، `p = 0.5`). لاستخراج `Z` بالآلة الحاسبة لا نضع `0.95` مباشرة بل نحسب المساحة التراكمية `P = (1 + 0.95)/2 = 0.975` ثم `InvNorm(0.975, 0, 1) = 1.960`.",
          "الخطوة 2: نطبّق قانون كوكران المبدئي `n₀ = (Z² × p(1 − p)) / e²`. اختصار ذهني سريع للمراجعة في الامتحان: لما يكون `p = 0.5` و `e = 0.05` بيكون `0.25 / 0.0025 = 100`، يعني `n₀ = 100 × 1.96² = 384.16` مباشرة!",
          "الخطوة 3: لأن حجم المجتمع معلوم ومحدود (`N = 1,000`) نطبق معادلة التصحيح `n = (N × n₀) / (N + n₀ − 1) = 384160 / 1383.16 = 277.74`، ونقرّبها للأعلى لعدد صحيح فتصبح `278` طالباً.",
          "الخطوة 4: لاحظ من جدول المقارنة إن رفع الثقة من `90%` إلى `99%` يرفع العينة المطلوبة بقوة لأن `n₀` تتناسب طردياً مع مربع `Z` (`Z²`)."
        ],
        examTip: "تحذيران مهمان جداً للامتحان من `Slides 17–18`: (1) أوعى تنسى تقسم `(1 + C) / 2` قبل `InvNorm`، وإلا `InvNorm(0.95, 0, 1)` هتطلع `1.645` (بتاعة `90%`) بدل `1.96`! (2) تذكّر المربع الأحمر في `Slide 18`: هذه المعادلة تقدّر حجم العينة لنسبة مجتمعية `population proportion`، وليست `statistical power analysis` لمقارنة خوارزميات التعلم الآلي."
      }
    },
    {
      id: "1.2",
      kind: "notebook",
      slideRef: "Slides 14 & 19–22",
      shortLabelAr: "تقسيم البيانات و K-Fold و Bootstrap",
      titleEn: "Data Splitting & Cross-Validation Calculations: 3-Way Split, Resubstitution, Hold-out, K-Fold CV (K = 4), LOO (K = N), and Bootstrap",
      titleAr: "حسابات طرق تقسيم البيانات الخمس: Resubstitution و Hold-out و 4-Fold CV و Leave-One-Out و Bootstrap",
      givenEn: "Consider a labeled dataset of N = 120 samples. Apply every data-split protocol presented in Slides 14 & 19–22: (a) 3-way Design Cycle split (70% / 15% / 15%), (b) Resubstitution, (c) Hold-out (66.7% / 33.3%), (d) 4-Fold Cross-Validation (K = 4, Slide 20) with fold test errors E_1 = 8%, E_2 = 12%, E_3 = 10%, E_4 = 6%, (e) Leave-One-Out (LOO, K = N, Slide 21), and (f) Bootstrap resampling (B = 200 repetitions with replacement, Slide 22).",
      requiredEn: "Compute exact training/test sizes, total models trained, per-sample train/test counts, the 4-fold average cross-validation error E_CV, and derive why Bootstrap leaves ~36.8% of original samples for testing.",
      dataBlocks: [
        {
          type: "table",
          headers: ["4-Fold Experiment (Slide 20)", "Fold 1 (30)", "Fold 2 (30)", "Fold 3 (30)", "Fold 4 (30)", "Fold Test Error Eᵢ"],
          rows: [
            ["Experiment 1", "[ TEST ]", "[ Train ]", "[ Train ]", "[ Train ]", "E₁ = 8%"],
            ["Experiment 2", "[ Train ]", "[ TEST ]", "[ Train ]", "[ Train ]", "E₂ = 12%"],
            ["Experiment 3", "[ Train ]", "[ Train ]", "[ TEST ]", "[ Train ]", "E₃ = 10%"],
            ["Experiment 4", "[ Train ]", "[ Train ]", "[ Train ]", "[ TEST ]", "E₄ = 6%"]
          ]
        }
      ],
      formulas: [
        {
          labelEn: "Hold-out Split (Slide 19) & 3-Way Split (Slide 14)",
          math: "Hold-out: N_train = (2/3)N (66.7%),  N_test = (1/3)N (33.3%)   |   3-Way: 70% Train / 15% Val / 15% Test",
          latex: "N_{\\text{train}} = \\frac{2}{3}N \\;(66.7\\%), \\quad N_{\\text{test}} = \\frac{1}{3}N \\;(33.3\\%)",
          noteAr: "في `Hold-out` ندرّب على ثلثَي البيانات ونختبر على الثلث غير المرئي؛ وفي `Slide 14` نضيف `Validation 15%` لضبط المعاملات."
        },
        {
          labelEn: "K-Fold Cross-Validation & LOO (Slides 20–21)",
          math: "Fold size = N / K,   N_train = ((K − 1) / K) N,   E_CV = (1 / K) Σ_{i=1}^{K} E_i   |   LOO: K = N, N_train = N − 1, N_test = 1",
          latex: "\\text{Fold size} = \\frac{N}{K}, \\quad E_{\\text{CV}} = \\frac{1}{K}\\sum_{i=1}^{K} E_i, \\quad \\text{LOO: } K = N,\\; N_{\\text{train}} = N - 1",
          noteAr: "في `K-fold` كل عينة تدخل الاختبار `1` مرة بالضبط وتدخل التدريب `K − 1` مرة، وفي `LOO` يكون `K = N`."
        },
        {
          labelEn: "Bootstrap Out-of-Bag Test Fraction (Slide 22)",
          math: "P(sample never picked in N draws with replacement) = (1 − 1/N)^N → e⁻¹ ≈ 0.3679 ≈ 36.8%",
          latex: "P(\\text{never picked}) = \\left(1 - \\frac{1}{N}\\right)^N \\xrightarrow{N \\to \\infty} e^{-1} \\approx 0.3679 \\approx 36.8\\%",
          noteAr: "بما أننا نسحب `N` مرة مع الإرجاع، يتبقى ~`36.8%` من العينات الأصلية للاختبار وتدخل ~`63.2%` فريدة في التدريب (مع تكرارات)."
        }
      ],
      examSteps: [
        {
          titleEn: "Step 1: 3-Way Split (Slide 14), Resubstitution & Hold-out (Slide 19) for N = 120",
          textEn: "Compute exact sample counts for the standard 70/15/15 split, Resubstitution (train = test = all N), and Hold-out (2/3 train, 1/3 test).",
          math: "3-Way: 84 Train, 18 Val, 18 Test  |  Resubstitution: 120 Train, 120 Test (same data; measures R_emp(θ))  |  Hold-out: 80 Train, 40 Test",
          latex: "\\begin{aligned} \\text{3-Way (70/15/15): } & 0.70(120)=84\\text{ Train},\\; 0.15(120)=18\\text{ Val},\\; 18\\text{ Test} \\\\ \\text{Resubstitution: } & 120\\text{ Train},\\; 120\\text{ Test (exact same data; } R_{\\text{emp}}(\\theta)\\text{)} \\\\ \\text{Hold-out (2/3, 1/3): } & \\tfrac{2}{3}(120)=80\\text{ Train},\\; \\tfrac{1}{3}(120)=40\\text{ Test} \\end{aligned}",
          table: null
        },
        {
          titleEn: "Step 2: 4-Fold Cross-Validation (K = 4, Slide 20)",
          textEn: "Divide N = 120 into K = 4 equal folds of 30 samples each. Train 4 separate models (90 train / 30 test per trial), verify per-sample counts, and average the 4 fold errors.",
          math: "Fold size = 120/4 = 30;  Train/trial = 3×30 = 90;  E_CV = (8% + 12% + 10% + 6%) / 4 = 36% / 4 = 9.0%",
          latex: "\\text{Fold} = \\frac{120}{4} = 30, \\quad N_{\\text{train}} = 3 \\times 30 = 90, \\quad E_{\\text{CV}} = \\frac{8\\% + 12\\% + 10\\% + 6\\%}{4} = \\frac{36\\%}{4} = 9.0\\%",
          table: null
        },
        {
          titleEn: "Step 3: Leave-One-Out Cross-Validation (LOO: K = N = 120, Slide 21)",
          textEn: "Set K = N = 120: each experiment holds out 1 single sample for testing and trains on the remaining N − 1 = 119 samples, requiring 120 separate trained models.",
          math: "K = 120 models;  Each trial: 119 Train, 1 Test;  Every sample tested 1 time and trained 119 times",
          latex: "K = N = 120\\text{ models}, \\quad N_{\\text{train}} = 120 - 1 = 119, \\quad N_{\\text{test}} = 1",
          table: null
        },
        {
          titleEn: "Step 4: Bootstrap Resampling (B = 200, Slide 22) & Full Comparison Table",
          textEn: "In each of B = 200 experiments, sample N = 120 items WITH replacement. Compute the exact probability a sample is never picked and the expected test/unique-training counts.",
          math: "P(not picked) = (1 − 1/120)^120 = 0.3663 ≈ 36.8% ⇒ ~44 Test samples, ~76 unique Train samples (120 with duplicates), 200 models averaged",
          latex: "P(\\text{test}) = \\left(1 - \\frac{1}{120}\\right)^{120} \\approx 0.3663 \\approx 36.8\\% \\implies N_{\\text{test}} \\approx 44,\\; N_{\\text{unique train}} \\approx 76",
          table: {
            type: "table",
            headers: ["Method", "Models Trained", "Train / Trial", "Test / Trial", "Bias / Variance / Cost Trade-off"],
            rows: [
              ["Resubstitution", "1", "120", "120 (same)", "Optimistic bias (underestimates error)"],
              ["Hold-out (2/3, 1/3)", "1", "80 (66.7%)", "40 (33.3%)", "Unbiased, higher variance on small N"],
              ["4-Fold CV (K = 4)", "4", "90 (75%)", "30 (25%)", "Every sample tested 1×, trained 3×; E_CV = 9.0%"],
              ["LOO (K = N)", "120", "119", "1", "Nearly unbiased (low bias), high cost for large N"],
              ["Bootstrap (B = 200)", "200", "120 (~76 unique)", "~44 (~36.8%)", "Best when N < 30; slow & sub-optimal models"]
            ]
          }
        }
      ],
      finalAnswerEn: "For N = 120: Hold-out = 80/40 (1 model); 4-Fold CV = 90/30 across 4 models with E_CV = 9.0%; LOO = 119/1 across 120 models; Bootstrap (B = 200) ≈ 76 unique train (120 with duplicates) / ~44 test (~36.8%).",
      finalAnswerLatex: "E_{\\text{CV}} = 9.0\\%, \\quad \\text{LOO: } 120\\text{ models } (119/1), \\quad \\text{Bootstrap test} \\approx e^{-1} \\approx 36.8\\% \\;(\\approx 44\\text{ samples})",
      finalAnswerAr: "لبيانات حجمها `N = 120`: في `Hold-out` التقسيم `80/40`، وفي `4-Fold CV` ندرّب `4` نماذج (`90` تدريب و `30` اختبار) بمتوسط خطأ `E_CV = 9.0%`، وفي `LOO` ندرّب `120` نموذجاً (`119/1`)، وفي `Bootstrap` تتبقى `~36.8%` (`~44` عينة) للاختبار وتتكرر `B = 200` مرة.",
      explanationAr: {
        overview: "المسألة دي بتلمّ كل قوانين وأرقام طرق تقسيم البيانات الخمسة في `Slides 14 & 19–22` على مثال واحد سهل الأرقام (`N = 120`) عشان تعرف تحسب عدد العينات وعدد النماذج ومتوسط الخطأ في أي سؤال امتحاني.",
        steps: [
          "الخطوة 1: في `Resubstitution` نستخدم نفس الـ `120` عينة للتدريب والاختبار، فالمقياس `R_emp(θ)` متفائل ومضلِّل؛ أما في `Hold-out` فنأخذ الثلثين (`80`) للتدريب والثلث (`40`) للاختبار غير المرئي.",
          "الخطوة 2: في `4-Fold CV` نقسم `120 / 4 = 30` لكل جزء؛ كل تجربة تدرب على `3` أجزاء (`90`) وتختبر على جزء (`30`)، وكل نقطة تُختبر مرة وتُدرَّب `3` مرات، والناتج النهائي هو متوسط الأخطاء الأربعة `(8 + 12 + 10 + 6)/4 = 9.0%`.",
          "الخطوة 3: في `LOO` تكون `K = N = 120`، يعني ندرب `120` نموذجاً منفصلاً، كل واحد على `119` عينة ويُختبر على `1` عينة — دقة ممتازة وتحيز منخفض جداً لكنه بطيء مع البيانات الضخمة.",
          "الخطوة 4: في `Bootstrap` نسحب `120` مرة **مع الإرجاع**؛ احتمال أن عينة ما لم تُسحب أبداً هو `(1 − 1/120)^120 ≈ 0.3663 ≈ 36.8%` (حوالي `44` عينة للاختبار و `76` عينة فريدة في التدريب مع تكرارات)، ونكرر `B = 200` مرة ونأخذ المتوسط."
        ],
        examTip: "في الامتحان: لو شفت `N < 30` (زي `rare clinical medical datasets`) اختار `Bootstrap` (`Slide 22`)؛ ولو شفت `N` ضخمة جداً (مثل `100,000`) تجنّب `LOO` تماماً واختار `K-fold` أو `Hold-out`؛ ولا تستخدم `Resubstitution` لتقدير التعميم أبداً!"
      }
    },
    {
      id: "1.3",
      kind: "notebook",
      slideRef: "Slides 11 & 23–27",
      shortLabelAr: "متجه الخصائص وتقليص الأبعاد PCA vs LDA",
      titleEn: "Feature Vector Formulation & Dimensionality Reduction Calculations: Digit Image (28×28 = 784 → 20) and PCA (100 → 10) vs. LDA",
      titleAr: "صياغة متجه الخصائص وحسابات تقليص الأبعاد: مثال الأرقام (28×28 = 784 ← 20) ومقارنة PCA (100 ← 10) مع LDA",
      givenEn: "From Slides 11, 26, and 27: (a) A pattern is represented by a structured feature vector x = [x_1, x_2, ..., x_d]^T (e.g., height, width, aspect ratio, curvature, pixel density). (b) Handwritten Digit Recognition example (Slide 26): a 28 × 28 digit image has d = 784 raw pixel features and is reduced via Feature Extraction to d' = 20 informative features. (c) PCA example (Slide 27): d = 100 original features are projected to d' = 10 principal components. (d) LDA example (Slide 27): separating 'cats vs. dogs' classes.",
      requiredEn: "1) Formulate the input feature vector x and feature-reduction mapping f: R^d → R^{d'}. 2) Compute the exact dimensionality reduction percentage and compression factor for both the 784 → 20 digit image example and the 100 → 10 PCA example. 3) Contrast Feature Selection vs. Feature Extraction and PCA vs. LDA using the discriminative variance rule (in-class < between-class).",
      dataBlocks: [
        {
          type: "table",
          headers: ["Slide Example", "Original Dimension (d)", "Reduced Dimension (d')", "Features Eliminated", "Reduction (%)", "Compression Factor"],
          rows: [
            ["Handwritten Digit Image (28×28, Slide 26)", "784 pixels", "20 features", "764", "97.45%", "39.2×"],
            ["PCA Projection (Slide 27)", "100 features", "10 PCs", "90", "90.00%", "10.0×"]
          ]
        }
      ],
      formulas: [
        {
          labelEn: "Feature Vector & Dimensionality Reduction Mapping (Slides 11 & 26)",
          math: "x = [x_1, x_2, ..., x_d]^T ∈ R^d   →   z = f(x) ∈ R^{d'}   (d' ≪ d)",
          latex: "\\mathbf{x} = [x_1, x_2, \\dots, x_d]^T \\in \\mathbb{R}^d \\xrightarrow{\\;f\\;} \\mathbf{z} = [z_1, \\dots, z_{d'}]^T \\in \\mathbb{R}^{d'}, \\quad d' \\ll d",
          noteAr: "في `Feature Selection` ننتقي `d'` من نفس مكونات `x` دون تغيير تعريفها، بينما في `Feature Extraction` (`PCA/LDA`) ننشئ `z = f(x)` عبر تحويل رياضي."
        },
        {
          labelEn: "Dimensionality Reduction Percentage & Compression Factor",
          math: "Reduction (%) = [(d − d') / d] × 100%,    Compression Factor = d / d'",
          latex: "\\text{Reduction} = \\frac{d - d'}{d} \\times 100\\%, \\qquad \\text{Compression Factor} = \\frac{d}{d'}",
          noteAr: "تقيس مقدار التوفير في الأبعاد والذاكرة ووقت الحساب للحد من لعنة الأبعاد `Curse of Dimensionality`."
        },
        {
          labelEn: "Discriminative Feature Criterion (Slides 24, 27 & 30)",
          math: "In-class (within-class) variation  <  Between-class (inter-class) variation",
          latex: "\\text{In-class (within-class) variation} \\;<\\; \\text{Between-class (inter-class) variation}",
          noteAr: "القاعدة الأساسية لاختيار الخصائص وتقنية `LDA`: تقليص التشتت داخل نفس الفئة وتعظيم التباعد بين الفئات المختلفة."
        }
      ],
      examSteps: [
        {
          titleEn: "Step 1: Handwritten Digit Image Reduction (Slide 26: 28×28 = 784 → 20)",
          textEn: "Compute the raw feature vector dimension d from the 28×28 pixel grid, then compute the number of removed dimensions, percentage reduction, and compression ratio when reduced to d' = 20 features.",
          math: "d = 28 × 28 = 784;  Removed = 784 − 20 = 764;  Reduction = (764 / 784) × 100% = 97.45%;  Factor = 784 / 20 = 39.2×",
          latex: "d = 28 \\times 28 = 784, \\quad \\text{Reduction} = \\frac{784 - 20}{784} \\times 100\\% = \\frac{764}{784} \\times 100\\% \\approx 97.45\\%, \\quad \\frac{d}{d'} = \\frac{784}{20} = 39.2\\times",
          table: null
        },
        {
          titleEn: "Step 2: PCA Dimensionality Reduction Example (Slide 27: 100 → 10)",
          textEn: "Project d = 100 original features onto d' = 10 principal components capturing the directions of maximum variance/information.",
          math: "Removed = 100 − 10 = 90;  Reduction = (90 / 100) × 100% = 90.0%;  Factor = 100 / 10 = 10×",
          latex: "\\text{Reduction} = \\frac{100 - 10}{100} \\times 100\\% = 90.0\\%, \\qquad \\text{Factor} = \\frac{100}{10} = 10\\times",
          table: null
        },
        {
          titleEn: "Step 3: Contrast Feature Selection vs. Feature Extraction & PCA vs. LDA (Slides 26–27)",
          textEn: "Summarize the exact technical distinction required in exam questions comparing the two reduction families and the two linear projection methods.",
          math: "Feature Selection: Filter/Wrapper/Embedded (subset d' of original d) | Feature Extraction: PCA (max variance) & LDA (max between-class / min within-class)",
          latex: "\\text{Selection: } S \\subset \\{1,\\dots,d\\}\\;(|S|=d') \\quad \\text{vs.} \\quad \\text{Extraction: } \\mathbf{z} = W^T\\mathbf{x} \\in \\mathbb{R}^{d'}",
          table: {
            type: "table",
            headers: ["Technique", "Category", "Objective / Principle", "Slide Example & Common Use"],
            rows: [
              ["Filter / Wrapper / Embedded", "Feature Selection", "Select subset d' of original d features without altering definition", "Removes redundant & irrelevant features directly"],
              ["PCA", "Feature Extraction", "Preserve maximum variance/information (largest data variation)", "100 features → 10 PCs; dimensionality reduction & visualization"],
              ["LDA", "Feature Extraction", "Maximize between-class separation & minimize within-class variation", "Cats vs. dogs classification; supervised class separation"]
            ]
          }
        }
      ],
      finalAnswerEn: "Digit image (28×28 = 784 → 20): 97.45% reduction (39.2× compression). PCA (100 → 10): 90.0% reduction (10× compression). PCA maximizes total variance; LDA maximizes between-class / minimizes within-class variation.",
      finalAnswerLatex: "784 \\to 20:\\; 97.45\\%\\;(39.2\\times), \\qquad 100 \\to 10:\\; 90.0\\%\\;(10\\times)",
      finalAnswerAr: "في مثال الأرقام (`28×28 = 784` ← `20` خاصية) تحقق تقليص أبعاد بنسبة `97.45%` (ضغط `39.2` ضعفاً)، وفي مثال `PCA` (`100` ← `10`) تحقق تقليص بنسبة `90.0%` (`10` أضعاف)، مع التفريق بين `PCA` (أكبر تباين) و `LDA` (أفضل فصل بين الفئات).",
      explanationAr: {
        overview: "المثال ده بيدمج الأرقام المذكورة في `Slides 26–27` مع تعريف متجه الخصائص في `Slide 11` وظاهرة لعنة الأبعاد `Curse of Dimensionality` (`Slides 23–25`)، عشان تفهم ليه مش بنرمي البكسلات الخام كلها على المصنف مباشرة.",
        steps: [
          "الخطوة 1: صورة الرقم مقاس `28 × 28` تساوي `784` بكسل كمتجه خصائص خام `x ∈ R^784`. اختزالها إلى `20` خاصية معبرة يحذف `764` بُعداً بنسبة توفير `97.45%`، فيقل وقت الحساب والذاكرة ويقل خطر الـ `overfitting`.",
          "الخطوة 2: في مثال `PCA` بـ `Slide 27`، تحويل `100` خاصية أصلية إلى `10` مكونات رئيسية يوفر `90%` من الأبعاد مع الحفاظ على أكبر قدر ممكن من التباين/المعلومات.",
          "الخطوة 3: فرّق في ورقة الامتحان بدقة: `Feature Selection` (`Filter/Wrapper/Embedded`) تختار جزءاً من الخصائص الأصلية كما هي، أما `Feature Extraction` (`PCA/LDA`) فتنشئ خصائص جديدة عبر دوال تحويل `functional mappings` — وتختار `PCA` للحفاظ على التباين والتصور البصري، بينما تختار `LDA` لفصل الفئات (`cats vs. dogs`) بتعظيم التباعد بين الفئات وتقليل التشتت داخل الفئة."
        ],
        examTip: "أوعى تنسى الأربعة اعتبارات في `Slide 24` لو جت في سؤال مقالي أو مسألة تصميم: (1) الاعتماد على المجال والمعرفة المسبقة، (2) التكلفة والجدوى الحسابية، (3) القدرة التمييزية (`in-class < between-class`)، و (4) الثبات ضد الإزاحة والدوران والمقياس (`Translation, Rotation, Scale`)."
      }
    },
    {
      id: "1.4",
      kind: "notebook",
      slideRef: "Slides 28–33",
      shortLabelAr: "قواعد المصنفات (ML & Min Distance) وأنماط التعلم",
      titleEn: "Classifier Decision Rules Formulation: Maximum Likelihood / Discriminant Framework, Minimum Distance Classifier, Reject Class & Learning Paradigms",
      titleAr: "تطبيق قواعد قرار المصنفات: Maximum Likelihood و Minimum Distance وفئة الرفض وصياغة التعلم الموجّه مقابل غير الموجّه",
      givenEn: "From Slides 28–29, two fundamental classifier models operate on an input feature vector x: (1) Maximum Likelihood / Discriminant Framework evaluating d_i(x) and choosing max d_i(x), and (2) Minimum Distance Classifier measuring distances to class mean vectors m_1, ..., m_c and applying a Minimum Selector. Exam-style application: Suppose a 2D feature vector x = [4, 5]^T (e.g., [height, width]) is tested against 3 classes with mean vectors m_1 = [1, 1]^T, m_2 = [4, 2]^T, m_3 = [7, 9]^T, and discriminant scores d_1(x) = 0.15, d_2(x) = 0.72, d_3(x) = 0.13 (reject threshold τ = 0.50).",
      requiredEn: "1) Apply the Minimum Distance Classifier rule to classify x. 2) Apply the Maximum Likelihood / Discriminant rule (and check the 'reject' class condition from Slide 28). 3) Contrast Supervised, Unsupervised (unlabeled dataset Z → disjoint clusters, Slide 33), and Reinforcement Learning formulations (Slides 30–33).",
      dataBlocks: [
        {
          type: "table",
          headers: ["Class (ωᵢ)", "Class Mean Vector mᵢ", "Discriminant Score dᵢ(x)"],
          rows: [
            ["Class 1 (ω₁)", "m₁ = [1, 1]ᵀ", "d₁(x) = 0.15"],
            ["Class 2 (ω₂)", "m₂ = [4, 2]ᵀ", "d₂(x) = 0.72"],
            ["Class 3 (ω₃)", "m₃ = [7, 9]ᵀ", "d₃(x) = 0.13"]
          ]
        }
      ],
      formulas: [
        {
          labelEn: "Maximum Likelihood / Discriminant Decision Rule (Slides 28–29)",
          math: "Assign x to class ω_{i*}  where  i* = argmax_{i ∈ {1,...,c}} d_i(x)   (or 'reject' class if confidence < τ)",
          latex: "i^* = \\arg\\max_{i \\in \\{1,\\dots,c\\}} d_i(\\mathbf{x}) \\quad (\\text{assign to } \\omega_{i^*},\\text{ or } \\text{``reject'' class if } d_{i^*}(\\mathbf{x}) < \\tau)",
          noteAr: "المصنف يقيّم جميع الدوال `d₁(x), …, d_c(x)` ويختار الفئة ذات القيمة العظمى (`maximum`)، أو فئة الرفض `'reject'` عند انخفاض الثقة."
        },
        {
          labelEn: "Minimum Distance Classifier Decision Rule (Slides 28–29)",
          math: "D_i(x) = ||x − m_i||_2 = sqrt(Σ_j (x_j − m_{ij})²),    i* = argmin_{i ∈ {1,...,c}} D_i(x)",
          latex: "D_i(\\mathbf{x}) = \\|\\mathbf{x} - \\mathbf{m}_i\\|_2 = \\sqrt{\\sum_{j=1}^{d} (x_j - m_{ij})^2}, \\qquad i^* = \\arg\\min_{i \\in \\{1,\\dots,c\\}} D_i(\\mathbf{x})",
          noteAr: "يحسب المسافة الإقليدية بين متجه الخصائص `x` ومتوسط كل فئة `mᵢ`، ثم يختار `Minimum Selector` الفئة الأقرب (`nearest mean`)."
        },
        {
          labelEn: "Unsupervised Clustering Formulation (Slide 33)",
          math: "Input: Unlabeled Z   →   Partition into K disjoint clusters:  Z = C_1 ∪ C_2 ∪ ... ∪ C_K,  C_i ∩ C_j = ∅ (i ≠ j)",
          latex: "Z = \\bigcup_{k=1}^{K} C_k, \\qquad C_i \\cap C_j = \\emptyset \\;\\;(i \\neq j)",
          noteAr: "التعلم غير الموجّه يأخذ مجموعة `Z` غير مصنفة ويقسمها إلى تجمعات منفصلة `disjoint clusters` ينتمي فيها كل عنصر لتجمع واحد فقط."
        }
      ],
      examSteps: [
        {
          titleEn: "Step 1: Compute Euclidean Distances D_i(x) to Each Class Mean m_i (Minimum Distance Classifier)",
          textEn: "Compute the Euclidean distance from x = [4, 5]^T to each class mean m_1 = [1, 1]^T, m_2 = [4, 2]^T, and m_3 = [7, 9]^T.",
          math: "D_1 = sqrt((4−1)² + (5−1)²) = sqrt(9+16) = 5;  D_2 = sqrt((4−4)² + (5−2)²) = sqrt(0+9) = 3;  D_3 = sqrt((4−7)² + (5−9)²) = sqrt(9+16) = 5",
          latex: "\\begin{aligned} D_1(\\mathbf{x}) &= \\sqrt{(4-1)^2 + (5-1)^2} = \\sqrt{9 + 16} = \\sqrt{25} = 5 \\\\ D_2(\\mathbf{x}) &= \\sqrt{(4-4)^2 + (5-2)^2} = \\sqrt{0 + 9} = \\sqrt{9} = 3 \\\\ D_3(\\mathbf{x}) &= \\sqrt{(4-7)^2 + (5-9)^2} = \\sqrt{9 + 16} = \\sqrt{25} = 5 \\end{aligned}",
          table: null
        },
        {
          titleEn: "Step 2: Apply the Minimum Selector (Slide 29)",
          textEn: "Select the class index with the smallest distance to x.",
          math: "min(D_1, D_2, D_3) = min(5, 3, 5) = 3  ⇒  Assign x to Class 2 (ω_2)",
          latex: "i^* = \\arg\\min_{i \\in \\{1,2,3\\}} \\{5,\\, 3,\\, 5\\} = 2 \\implies \\mathbf{x} \\in \\omega_2",
          table: null
        },
        {
          titleEn: "Step 3: Apply the Maximum Likelihood / Discriminant Rule & Reject Check (Slides 28–29)",
          textEn: "Select the class index maximizing d_i(x) and verify against the confidence threshold τ = 0.50 (if no score exceeded τ, assign to the 'reject' class).",
          math: "max(d_1, d_2, d_3) = max(0.15, 0.72, 0.13) = 0.72 ≥ 0.50  ⇒  Assign x to Class 2 (ω_2) (not rejected)",
          latex: "i^* = \\arg\\max_{i \\in \\{1,2,3\\}} \\{0.15,\\, 0.72,\\, 0.13\\} = 2, \\quad d_2(\\mathbf{x}) = 0.72 \\ge \\tau = 0.50 \\implies \\mathbf{x} \\in \\omega_2",
          table: null
        },
        {
          titleEn: "Step 4: Contrast Supervised, Unsupervised, and Reinforcement Formulations (Slides 30–33)",
          textEn: "Map how the classifier/model is learned in each Machine Learning paradigm, including the Supervised feedback loop on test failure (e.g., 55% accuracy on Slide 32) and the 4 Unsupervised clustering questions (Slide 33).",
          math: "Supervised: Labels + Error → Mapping (Loop on [NO]) | Unsupervised: Unlabeled Z → Disjoint Clusters | RL: States + Actions + Scalar Reward → Policy",
          latex: "\\text{Supervised: } (\\mathbf{x}, y) \\to f(\\mathbf{x}) \\quad | \\quad \\text{Unsupervised: } Z \\to \\{C_1,\\dots,C_K\\} \\quad | \\quad \\text{RL: } (s, a) \\xrightarrow{r} \\pi(s)",
          table: {
            type: "table",
            headers: ["Paradigm", "Input", "Feedback Signal", "Output / Goal", "Key Exam Detail"],
            rows: [
              ["Supervised Learning", "Data with Labels", "Targets / Error (teacher)", "Mapping (Regression & Classification)", "55% test accuracy → [NO] feedback loop (Slide 32)"],
              ["Unsupervised Learning", "Data without Labels (Z)", "None (similarity metric)", "Classes / Disjoint Clusters", "4 Key Questions: intrinsic structure, K, distance metric, quality (Slide 33)"],
              ["Reinforcement Learning", "States + Actions", "Evaluations / Scalar Reward-Penalty", "Action / Policy", "No explicit correct target label (Slide 31)"]
            ]
          }
        }
      ],
      finalAnswerEn: "Minimum Distance Classifier: D_2(x) = 3 (smallest among {5, 3, 5}) → Class 2 (ω_2). Maximum Likelihood / Discriminant Classifier: d_2(x) = 0.72 (largest & ≥ 0.50) → Class 2 (ω_2).",
      finalAnswerLatex: "D_2(\\mathbf{x}) = 3 = \\min\\{5,3,5\\}, \\quad d_2(\\mathbf{x}) = 0.72 = \\max\\{0.15,0.72,0.13\\} \\implies \\mathbf{x} \\in \\omega_2",
      finalAnswerAr: "بقاعدة `Minimum Distance` نختار الفئة الثانية `ω₂` لأن مسافتها الأصغر (`D₂ = 3`)، وبقاعدة `Maximum Likelihood` نختار أيضاً الفئة الثانية `ω₂` لأن `d₂(x) = 0.72` هي القيمة العظمى وتتجاوز عتبة الرفض (`0.50`).",
      explanationAr: {
        overview: "المثال ده بيحوّل الرسومات والقواعد المجردة في `Slides 28–33` لتطبيق حسابي مباشر واضح جداً: إزاي مصنف `Minimum Distance` بياخد أقرب متوسط فئة، وإزاي مصنف `Maximum Likelihood / Discriminant` بياخد أعلى قيمة دالة `dᵢ(x)`، وإمتى بنروح لفئة الرفض `'reject' class`.",
        steps: [
          "الخطوة 1: في `Minimum Distance Classifier` بنحسب المسافة الإقليدية بين المدخل `x = [4, 5]ᵀ` وكل متجه متوسط فئة `mᵢ`: طلعت `D₁ = 5` و `D₂ = 3` و `D₃ = 5`.",
          "الخطوة 2: وحدة `Minimum Selector` بتختار أصغر مسافة (`3`) فتُسند `x` إلى الفئة الثانية `ω₂`.",
          "الخطوة 3: في `Maximum Likelihood / Discriminant Framework` بنقارن قيم الدوال `dᵢ(x)` ونختار الأكبر (`d₂ = 0.72`)؛ وبما إنها أكبر من عتبة الثقة (`0.50`) لا يتم رفض العينة وتُصنَّف في `ω₂` (ولو كانت كل القيم منخفضة ومتقاربة نُرسلها لـ `'reject' class` كما في `Slide 28`).",
          "الخطوة 4: الجدول الأخير بيلخص الفرق بين أنماط التعلم الثلاثة (`Slides 30–33`) عشان تربط بين مرحلة النموذج (`Model`) ومرحلة التدريب والتعلم (`Training & Learning`)."
        ],
        examTip: "انتبه للفرق العكسي في الامتحان: `Maximum Likelihood / Discriminant` يختار **الأكبر** (`argmax dᵢ(x)`)، بينما `Minimum Distance` يختار **الأصغر** (`argmin ||x − mᵢ||`)! ولا تنسَ أن المصنف قد يسند النمط الغامض لفئة الرفض `'reject' class`."
      }
    }
  ]
});
