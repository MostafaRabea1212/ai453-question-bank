window.DL_LECTURES.push({
  id: 4,
  number: 4,
  titleEn: "Artificial Neural Networks — Foundations (Part 1)",
  titleAr: "أساسيات الشبكات العصبية الاصطناعية (الجزء الأول)",
  subtitleAr: "المخ البشري والخلية العصبية، تحويلها لخلية صناعية، النماذج الرياضية، الـ Bias، ومعماريات الشبكات",
  summarySections: [
    {
      id: "dl4-intro",
      titleEn: "1–3. What is a Neural Network? · Black Box Strategy · Human Nervous System",
      isSupplement: false,
      slideRef: "Week 4 · Slides 8–10",
      blocks: [
        {
          type: "definition",
          titleEn: "1. What is a Neural Network?",
          textEn: "Definition:\nNeural Networks are inspired by how neurons in the human brain work and learn.",
          arabicPrefix: "الشرح:",
          arabicNote: "الشبكات العصبية مستوحاة من طريقة عمل وتعلم الخلايا العصبية في مخ الإنسان."
        },
        {
          type: "definition",
          titleEn: "Artificial Neural Networks (ANN):",
          textEn: "Researchers simulate the human brain using artificial neural networks.",
          arabicPrefix: "الشرح:",
          arabicNote: "الباحثين بيحاولوا يحاكوا طريقة عمل المخ باستخدام شبكات عصبية صناعية."
        },
        {
          type: "definition",
          titleEn: "2. Black Box Strategy",
          textEn: "Definition:\nA black box is a trainable approach that develops relationships between inputs and outputs.",
          arabicPrefix: "الشرح:",
          arabicNote: "نظام قابل للتدريب بيتعلم العلاقة بين المدخلات والمخرجات من غير ما نحتاج نحدد كل خطوة بنفسنا."
        },
        {
          type: "list",
          titleEn: "Important:",
          items: [
            { leadEn: "Input:", textEn: "The information given to the system.", arabicNote: "المدخلات: المعلومات أو البيانات اللي بندخّلها للنظام." },
            { leadEn: "Output:", textEn: "The response produced by the system.", arabicNote: "المخرجات: الاستجابة أو النتيجة اللي بيطلعها النظام." },
            { leadEn: "Training Samples:", textEn: "Examples used to train the system.", arabicNote: "عينات التدريب: الأمثلة المستخدمة لتدريب النظام." }
          ],
          footerPrefix: "الشرح:",
          footerAr: "بنستخدم أمثلة تدريب علشان النظام يتعلم يطلع الاستجابة الصحيحة لكل Input."
        },
        {
          type: "definition",
          titleEn: "3. The Human Nervous System",
          textEn: "Definition:\nThe human nervous system is a three-stage system: Receptors, Brain, and Effectors.",
          arabicPrefix: "الشرح:",
          arabicNote: "الجهاز العصبي بيتكون من 3 أجزاء أساسية:"
        },
        {
          type: "list",
          ordered: true,
          items: [
            { leadEn: "Receptors:", textEn: "Convert stimuli into electrical impulses.", arabicNote: "بتحول المؤثرات لإشارات كهربائية وتنقلها للمخ." },
            { leadEn: "Brain:", textEn: "Receives information, perceives it, and makes decisions.", arabicNote: "بيستقبل المعلومات ويفهمها وياخد القرارات المناسبة." },
            { leadEn: "Effectors:", textEn: "Convert electrical impulses into responses.", arabicNote: "بتحول الإشارات الكهربائية لاستجابات أو أفعال." }
          ]
        }
      ]
    },
    {
      id: "dl4-brain",
      titleEn: "4–6. Characteristics of the Human Brain · Brain vs Digital Computer · How Brain Learns",
      isSupplement: false,
      slideRef: "Week 4 · Slides 11–14",
      blocks: [
        {
          type: "definition",
          titleEn: "4. Characteristics of the Human Brain",
          textEn: "The brain is a highly complex, nonlinear, and parallel computing system.",
          arabicPrefix: "الشرح:",
          arabicNote: "المخ نظام حسابي معقد وغير خطي وبيعالج المعلومات بالتوازي."
        },
        {
          type: "list",
          titleEn: "Main Characteristics:",
          ordered: true,
          items: [
            { leadEn: "Robust and Fault-Tolerant:", textEn: "Small changes in input do not normally change the output.", arabicNote: "قوي وبيتحمل الأخطاء والتغييرات البسيطة." },
            { leadEn: "Flexible:", textEn: "Can adjust to a new environment by learning.", arabicNote: "يقدر يتأقلم مع بيئة جديدة عن طريق التعلم." },
            { leadEn: "Handles Noisy Information:", textEn: "Can deal with probabilistic, noisy, or inconsistent information.", arabicNote: "يقدر يتعامل مع معلومات مش دقيقة أو متضاربة." },
            { leadEn: "Low Power:", textEn: "Small, compact, and requires less power than digital computers.", arabicNote: "صغير ومضغوط وبيستهلك طاقة أقل من الكمبيوتر الرقمي." }
          ]
        },
        {
          type: "table",
          titleEn: "5. Human Brain vs Digital Computer — Important Comparison:",
          headers: ["Human Brain", "Digital Computer"],
          rows: [
            ["Slower in mathematical computation", "Faster in mathematical computation"],
            ["Faster in vision and pattern recognition", "Slower in these tasks"],
            ["1% Calculation, 99% Understanding", "99% Calculation, 1% Understanding"]
          ],
          captionPrefix: "الشرح:",
          captionAr: "المخ متميز في فهم الصور والتعرف على الأنماط والإدراك والتحكم الحركي، بينما الكمبيوتر متميز في الحسابات الرياضية."
        },
        {
          type: "definition",
          titleEn: "6. How Does the Human Brain Learn?",
          textEn: "Definition:\nThe brain builds its own rules through experience.",
          arabicPrefix: "الشرح:",
          arabicNote: "المخ بيبني قواعده وبيطور قدرته على التعلم من خلال التجارب والخبرات مع الوقت."
        },
        {
          type: "list",
          titleEn: "Important:",
          items: [
            "Experience builds up over time.",
            "Dramatic development happens within the first 2 years after birth.",
            "Development continues afterward."
          ],
          footerPrefix: "الشرح:",
          footerAr: "الخبرة بتزيد مع الوقت، وبيحصل تطور كبير في أول سنتين بعد الولادة ويستمر بعدها."
        }
      ]
    },
    {
      id: "dl4-bioneuron",
      titleEn: "7–10. Biological Neuron · Structure · How It Works",
      isSupplement: false,
      slideRef: "Week 4 · Slides 15–20",
      blocks: [
        {
          type: "definition",
          titleEn: "7. Biological Neuron",
          textEn: "Definition:\nA neuron is the basic element in a biological brain.",
          arabicPrefix: "الشرح:",
          arabicNote: "الـ Neuron هي الوحدة الأساسية في المخ البشري."
        },
        {
          type: "list",
          titleEn: "Important Facts:",
          items: [
            "Approximately 100 billion neurons in the human brain.",
            "One neuron connects with approximately 10,000 other neurons.",
            "Each neuron is relatively simple in design."
          ],
          footerPrefix: "الشرح:",
          footerAr: "المخ فيه حوالي 100 مليار خلية عصبية، وكل خلية متصلة بحوالي 10,000 خلية تانية."
        },
        {
          type: "list",
          titleEn: "8. How Does the Computer Simulate the Human Brain? — Important Points:",
          items: [
            "Computers learn from experience using training examples.",
            "Understand the world as a hierarchy of concepts.",
            "Build computers in a hierarchical way like the brain.",
            "Biological neurons = Nodes.",
            "Neurons are connected to each other.",
            "Complex concepts are built from simpler ones."
          ],
          footerPrefix: "الشرح:",
          footerAr: "الكمبيوتر بيتعلم من أمثلة التدريب، وبيحاكي تنظيم المخ عن طريق Nodes متصلة ببعض، وبيتعلم المفاهيم المعقدة من مفاهيم أبسط."
        },
        {
          type: "definition",
          titleEn: "9. Biological Neuron Structure",
          textEn: "Definition:\nA biological neuron consists of four major parts.",
          arabicPrefix: "الشرح:",
          arabicNote: "الخلية العصبية البيولوجية بتتكون من 4 أجزاء أساسية:"
        },
        {
          type: "diagram",
          titleEn: "Biological Neuron Structure",
          svg: `<svg viewBox="0 0 640 200" width="620" height="195" xmlns="http://www.w3.org/2000/svg" font-family="Inter, sans-serif">
            <path d="M90 100 L42 60 M90 100 L35 92 M90 100 L42 136 M66 80 L48 45 M62 120 L48 158" stroke="#2563eb" stroke-width="3" fill="none" stroke-linecap="round"/>
            <circle cx="130" cy="100" r="42" fill="#dbeafe" stroke="#1e40af" stroke-width="2.5"/>
            <circle cx="130" cy="100" r="14" fill="#1e3a8a"/>
            <line x1="172" y1="100" x2="455" y2="100" stroke="#1e40af" stroke-width="6"/>
            <rect x="200" y="88" width="52" height="24" rx="10" fill="#93c5fd" stroke="#1e40af" stroke-width="1.5"/>
            <rect x="266" y="88" width="52" height="24" rx="10" fill="#93c5fd" stroke="#1e40af" stroke-width="1.5"/>
            <rect x="332" y="88" width="52" height="24" rx="10" fill="#93c5fd" stroke="#1e40af" stroke-width="1.5"/>
            <rect x="398" y="88" width="44" height="24" rx="10" fill="#93c5fd" stroke="#1e40af" stroke-width="1.5"/>
            <path d="M455 100 L520 62 M455 100 L525 100 M455 100 L520 138" stroke="#1e40af" stroke-width="3" fill="none" stroke-linecap="round"/>
            <circle cx="526" cy="60" r="6" fill="#0d9488"/><circle cx="531" cy="100" r="6" fill="#0d9488"/><circle cx="526" cy="140" r="6" fill="#0d9488"/>
            <path d="M555 48 Q544 100 555 152" stroke="#16a34a" stroke-width="4" fill="none" stroke-linecap="round"/>
            <text x="58" y="34" fill="#1e40af" font-size="12" font-weight="700" text-anchor="middle">Dendrites (Inputs)</text>
            <text x="130" y="162" fill="currentColor" font-size="12" font-weight="700" text-anchor="middle">Cell Body (Soma)</text>
            <text x="315" y="72" fill="#1e40af" font-size="12.5" font-weight="700" text-anchor="middle">Axon (Signal direction →)</text>
            <text x="546" y="34" fill="#0d9488" font-size="12" font-weight="700" text-anchor="middle">Synapse</text>
            <text x="585" y="104" fill="#16a34a" font-size="11.5" font-weight="700">Next</text>
            <text x="585" y="118" fill="#16a34a" font-size="11.5" font-weight="700">Dendrite</text>
          </svg>`,
          captionAr: "رسم توضيحي لأجزاء الخلية العصبية البيولوجية: الزوائد الشجرية (`Dendrites`) تستقبل الإشارات ← جسم الخلية (`Soma`) يعالجها ← المحور (`Axon`) ينقل الإشارة للأمام ← منطقة التشابك العصبي (`Synapse`) تصلها بالخلية التالية."
        },
        {
          type: "list",
          ordered: true,
          items: [
            { leadEn: "Cell Body:", textEn: "Processes signals.", arabicNote: "جسم الخلية بيعالج الإشارات." },
            { leadEn: "Dendrites:", textEn: "Receive signals (Inputs).", arabicNote: "بتستقبل الإشارات أو المدخلات." },
            { leadEn: "Axon:", textEn: "Outputs the result.", arabicNote: "بينقل الإشارة للخارج." },
            { leadEn: "Synapse:", textEn: "Connects the axon to each dendrite.", arabicNote: "منطقة الاتصال بين الـ Axon والـ Dendrite." }
          ]
        },
        {
          type: "list",
          titleEn: "10. How Does a Biological Neuron Work? — Important Steps:",
          ordered: true,
          items: [
            { textEn: "Electrical signals enter the dendrites through synapses.", arabicNote: "الإشارات الكهربائية بتدخل من خلال الـ Dendrites." },
            { textEn: "Signals cause changes in synaptic potential and release transmitter chemicals.", arabicNote: "الإشارات بتسبب تغير في الجهد وإفراز مواد كيميائية ناقلة." },
            { textEn: "Chemicals can have two effects:\n• Excitatory: Makes the neuron more likely to fire.\n• Inhibitory: Makes the neuron less likely to fire.", arabicNote: "الأول بيزود احتمالية إن الخلية تطلق إشارة، والتاني بيقلل الاحتمالية." },
            { textEn: "All excitatory and inhibitory signals are summed in the cell body.", arabicNote: "كل الإشارات الموجبة والمثبطة بتتجمع في جسم الخلية." },
            { textEn: "If the sum exceeds the threshold, the neuron fires and sends an impulse through the axon.", arabicNote: "لو مجموع الإشارات عدى حد معين (Threshold)، الخلية بتطلق إشارة من خلال الـ Axon." }
          ]
        }
      ]
    },
    {
      id: "dl4-bio2art",
      titleEn: "Translating Biological Neuron to Artificial Neuron & Feature Hierarchy",
      isSupplement: true,
      slideRef: "Week 4 · Slides 17, 21–24",
      blocks: [
        {
          type: "table",
          titleEn: "Biological Neuron ↔ Artificial Neuron Mapping (Exam Favorite!):",
          headers: ["Biological Neuron", "Artificial Neuron Equivalent", "الدور"],
          rows: [
            ["Dendrites", "Inputs (x₁, x₂, ..., xₙ)", "استقبال إشارات الإدخال"],
            ["Synapses (size changes in learning)", "Variable Weights (wᵢ₁, ..., wᵢₙ)", "تخزين قوة الاتصال والمعرفة المكتسبة"],
            ["Cell Body (Soma)", "Summing Junction (Σ) + Activation f(netᵢ)", "جمع الإشارات الموزونة وتطبيق دالة التنشيط"],
            ["Axon", "Output (oᵢ / yₖ)", "إرسال النتيجة النهائية للخارج"]
          ]
        },
        {
          type: "callout",
          kind: "note",
          titleAr: "التسلسل الهرمي للخصائص في الشبكة العميقة (Slide 17)",
          textEn: "Deep Neural Network hierarchy: Raw input → Hidden Layer 1 (edges) → Hidden Layer 2 (combinations of edges) → Hidden Layer 3 (object models) → Output Layer.",
          textAr: "الطبقات المخفية بتبني المفاهيم المعقدة تدريجياً من الأبسط للأعقد: بكسلات خام ← حواف ← تركيبات حواف (عين/أنف) ← نماذج كاملة للأجسام والوجوه."
        }
      ]
    },
    {
      id: "dl4-network",
      titleEn: "1–5. Network of Neurons · Formal Definition · Computing Power · Capabilities · Problems",
      isSupplement: false,
      slideRef: "Week 4 · Slides 27–32",
      blocks: [
        {
          type: "definition",
          titleEn: "1. Network of Neurons",
          textEn: "A neural network is a group of simple processing units (nodes) that work together to produce an output for a given input.",
          arabicNote: "الـ Neural Network عبارة عن مجموعة Nodes بسيطة بتشتغل مع بعض علشان تطلع Output مناسب للـ Input."
        },
        {
          type: "definition",
          titleEn: "Forward Propagation:",
          textEn: "The process of passing information through the network to produce an output.",
          arabicNote: "يعني البيانات بتتحرك من طبقة للتانية لحد ما توصل للـ Output.\n• كل Node بتعمل عملية Summation.\n• عمليات الـ Summation ممكن تحصل بالتوازي (Parallel)، لأن كل Node مستقلة عن التانية في العملية دي."
        },
        {
          type: "definition",
          titleEn: "2. What is a Neural Network?",
          textEn: "Neural Network:\nA method of computing based on multiple connected processing elements, inspired by the human brain.\n\nFormal Definition:\nA massively parallel distributed processor made up of simple processing units called neurons.",
          arabicNote: "طريقة للحوسبة مبنية على مجموعة عناصر معالجة متصلة ببعض، ومستوحاة من طريقة عمل المخ البشري.\nمعالج موزع بيحتوي على عدد كبير من وحدات المعالجة البسيطة، واللي بنسميها Neurons.\nملاحظات مهمة:\n• الـ Neurons البسيطة عندها القدرة على تخزين المعرفة المكتسبة من الخبرة واستخدامها.\n• الـ Neural Network بتشبه المخ في نقطتين:\n1. Knowledge is acquired from the environment through learning.\n2. Synaptic weights are used to store the acquired knowledge.\nيعني الشبكة بتتعلم من البيئة، وبتخزن المعرفة اللي اكتسبتها عن طريق أوزان الاتصالات بين الـ Neurons."
        },
        {
          type: "callout",
          kind: "note",
          titleAr: "إضافة صغيرة من Slide 28",
          textEn: "It is a machine designed to model the way in which the brain performs a practical task; usually implemented by using electronic components or simulated in software.",
          textAr: "الشبكة العصبية بتُنفّذ عادة إما بمكونات إلكترونية أو بالمحاكاة في السوفتوير."
        },
        {
          type: "definition",
          titleEn: "3. Computing Power of Neural Networks",
          textEn: "1. Massively Parallel Distributed Structure.\n2. Ability to Learn and Generalize.\n\nLearning:\nModifying synaptic weights in an orderly way to achieve a desired objective.\n\nGeneralization:\nThe ability of a neural network to produce outputs for inputs not seen during training.",
          arabicNote: "الشبكات العصبية بتستمد قوتها من حاجتين:\n1. وجود عدد كبير من وحدات المعالجة التي بتشتغل بالتوازي.\n2. قدرتها على التعلم والتعامل مع بيانات جديدة.\n• Learning: تعديل أوزان الاتصالات بطريقة منظمة علشان نوصل للنتيجة المطلوبة (تعديل الأوزان أثناء التدريب).\n• Generalization: قدرة الشبكة إنها تطلع نتائج لمدخلات مش شافتها أثناء التدريب (التعامل مع Inputs جديدة بعد التدريب)."
        },
        {
          type: "list",
          titleEn: "4. Properties and Capabilities of Neural Networks:",
          ordered: true,
          items: [
            { leadEn: "Nonlinearity:", textEn: "A neural network made of interconnected nonlinear neurons is itself nonlinear.", arabicNote: "لو الشبكة مكونة من Neurons غير خطية ومتصلة ببعض، فالشبكة نفسها بتكون Nonlinear." },
            { leadEn: "Input-Output Mapping:", textEn: "It learns from examples to minimize the difference between the desired and actual output.", arabicNote: "الشبكة بتتعلم من الأمثلة علشان تقلل الفرق بين الـ Output المطلوب والـ Output الفعلي." },
            { leadEn: "Adaptivity:", textEn: "The ability to change synaptic weights according to changes in the surrounding environment.", arabicNote: "قدرة الشبكة على تعديل الأوزان لما البيئة المحيطة تتغير:\n• ممكن نعمل Retraining للشبكة علشان تتعامل مع التغييرات البسيطة.\n• في Non-stationary environment ممكن الشبكة تعدل أوزانها في Real-time." }
          ]
        },
        {
          type: "table",
          titleEn: "5. Problems Commonly Solved With Neural Networks:",
          titleAr: "دي أنواع المسائل اللي الـ Neural Networks بتستخدم في حلها:",
          headers: ["Problem", "المعنى"],
          rows: [
            ["Regression", "تقريب دالة غير معروفة (Approximate an unknown function)."],
            ["Classification", "تصنيف البيانات."],
            ["Pattern Recognition", "التعرف على الأنماط."],
            ["Prediction", "التنبؤ."],
            ["Optimization", "إيجاد أفضل حل."],
            ["Clustering", "تجميع البيانات في مجموعات."]
          ]
        }
      ]
    },
    {
      id: "dl4-arch-neuron",
      titleEn: "6–10. Layers · Artificial Neuron · Mathematical Model · Bias · Vector-Matrix Form",
      isSupplement: false,
      slideRef: "Week 4 · Slides 34–42",
      blocks: [
        {
          type: "list",
          titleEn: "6. Main Architectures of Artificial Neural Networks",
          titleAr: "الشبكة العصبية بتتكون من 3 أنواع أساسية من الطبقات (Layers):",
          ordered: true,
          items: [
            { leadEn: "Input Layer:", textEn: "Receives data, features, or measurements from the external environment. (Slide 34 note: These inputs are usually normalized within the limit values produced by activation functions.)", arabicNote: "مسؤولة عن استقبال البيانات والـ Features من البيئة الخارجية (وعادة يتم تطبيعها Normalized لتناسب مدى دوال التنشيط)." },
            { leadEn: "Hidden Layers:", textEn: "Extract patterns and perform most of the internal processing. Also called: Hidden Layers / Intermediate Layers / Invisible Layers.", arabicNote: "بتستخرج الأنماط من البيانات، وبتنفذ معظم عمليات المعالجة الداخلية." },
            { leadEn: "Output Layer:", textEn: "Produces and presents the final network output.", arabicNote: "مسؤولة عن إنتاج وإظهار النتيجة النهائية للشبكة." }
          ]
        },
        {
          type: "list",
          titleEn: "7. Artificial Neuron — Three Basic Elements of the Neural Model:",
          ordered: true,
          items: [
            { leadEn: "Synapses (Connecting Links):", textEn: "Connections between neurons, characterized by weights or strengths.", arabicNote: "الاتصالات بين الـ Neurons، وكل اتصال ليه Weight بيحدد قوته." },
            { leadEn: "Adder (Linear Combiner):", textEn: "Sums the input signals multiplied by their synaptic weights.", arabicNote: "بيجمع كل Input بعد ما يضربه في الـ Weight الخاص بيه." },
            { leadEn: "Activation Function (Squashing Function):", textEn: "A function that limits the output to a finite range of values.", arabicNote: "دالة بتحدد أو تحدّ من نطاق قيم الـ Output." }
          ]
        },
        {
          type: "diagram",
          titleEn: "Nonlinear Model of an Artificial Neuron",
          svg: `<svg viewBox="0 0 640 215" width="620" height="210" xmlns="http://www.w3.org/2000/svg" font-family="Inter, sans-serif">
            <defs><marker id="arrN4" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,1 L9,5 L0,9 z" fill="#b45309"/></marker></defs>
            <circle cx="52" cy="48" r="10" fill="#dc2626"/><text x="24" y="53" fill="currentColor" font-size="13" font-weight="700">x₁</text>
            <circle cx="52" cy="100" r="10" fill="#dc2626"/><text x="24" y="105" fill="currentColor" font-size="13" font-weight="700">x₂</text>
            <text x="52" y="138" fill="#64748b" font-size="18" text-anchor="middle">⋮</text>
            <circle cx="52" cy="172" r="10" fill="#dc2626"/><text x="24" y="177" fill="currentColor" font-size="13" font-weight="700">xₙ</text>
            <circle cx="152" cy="48" r="22" fill="#eef4fb" stroke="#1e3a5f" stroke-width="1.6"/><text x="152" y="53" fill="#0f294a" font-size="12" font-weight="700" text-anchor="middle">wₖ₁</text>
            <circle cx="152" cy="100" r="22" fill="#eef4fb" stroke="#1e3a5f" stroke-width="1.6"/><text x="152" y="105" fill="#0f294a" font-size="12" font-weight="700" text-anchor="middle">wₖ₂</text>
            <circle cx="152" cy="172" r="22" fill="#eef4fb" stroke="#1e3a5f" stroke-width="1.6"/><text x="152" y="177" fill="#0f294a" font-size="12" font-weight="700" text-anchor="middle">wₖₙ</text>
            <circle cx="305" cy="112" r="32" fill="#fef3c7" stroke="#b45309" stroke-width="2"/><text x="305" y="120" fill="#92400e" font-size="24" font-weight="800" text-anchor="middle">Σ</text>
            <text x="305" y="164" fill="currentColor" font-size="11.5" font-weight="700" text-anchor="middle">Summing Junction</text>
            <circle cx="305" cy="24" r="7" fill="#fff" stroke="#b45309" stroke-width="2"/>
            <text x="342" y="28" fill="currentColor" font-size="12" font-weight="700">Bias bₖ</text>
            <circle cx="458" cy="112" r="32" fill="#e0f2fe" stroke="#0369a1" stroke-width="2"/><text x="458" y="118" fill="#0c4a6e" font-size="17" font-weight="700" text-anchor="middle">φ(·)</text>
            <text x="458" y="164" fill="currentColor" font-size="11.5" font-weight="700" text-anchor="middle">Activation Function</text>
            <g stroke="#b45309" stroke-width="1.8" marker-end="url(#arrN4)">
              <line x1="62" y1="48" x2="126" y2="48"/><line x1="62" y1="100" x2="126" y2="100"/><line x1="62" y1="172" x2="126" y2="172"/>
              <line x1="174" y1="48" x2="274" y2="96"/><line x1="174" y1="100" x2="270" y2="108"/><line x1="174" y1="172" x2="276" y2="128"/>
              <line x1="305" y1="31" x2="305" y2="76"/>
              <line x1="337" y1="112" x2="422" y2="112"/>
              <line x1="490" y1="112" x2="565" y2="112"/>
            </g>
            <text x="380" y="102" fill="currentColor" font-size="12.5" font-weight="700" text-anchor="middle">vₖ = uₖ + bₖ</text>
            <text x="580" y="117" fill="currentColor" font-size="13.5" font-weight="800">yₖ</text>
          </svg>`,
          captionAr: "النموذج غير الخطي للخلية العصبية الاصطناعية: المدخلات (`x₁..xₙ`) تُضرب في الأوزان (`wₖ₁..wₖₙ`) وتُجمع في وحدة الجمع (`Σ`) مع قيمة الانحياز (`Bias bₖ`) لإنتاج `vₖ = uₖ + bₖ` ثم تمر على دالة التنشيط (`φ`) لإنتاج الخرج `yₖ`."
        },
        {
          type: "formula",
          titleEn: "8. Mathematical Terms of Nonlinear Neuron Model",
          formula: "1. Weighted Sum (Net Input):   uₖ = Σⱼ₌₁ⁿ wₖⱼ xⱼ\n2. Bias:                        vₖ = uₖ + bₖ\n3. Output Signal:               yₖ = φ(uₖ + bₖ)",
          latex: "\\begin{aligned} u_k &= \\sum_{j=1}^{n} w_{kj} x_j \\\\ v_k &= u_k + b_k \\\\ y_k &= \\varphi(u_k + b_k) \\end{aligned}",
          noteAr: "معلومة مهمة: wₖᵢ معناها الـ Weight من الوحدة i إلى الوحدة k.\n• uₖ: بنضرب كل Input في الـ Weight بتاعه وبعد كده نجمع النواتج.\n• vₖ: الـ Bias قيمة بنضيفها للـ Net Input.\n• yₖ: الـ Output بنحسبه عن طريق تطبيق الـ Activation Function (φ) على مجموع الـ Net Input والـ Bias."
        },
        {
          type: "definition",
          titleEn: "9. Effect of Adding a Bias",
          textEn: "Bias:\nA value added to the net input that works as a threshold and helps the weights converge to an acceptable solution.\n\nBias as Extra Input:\n1. x₀ = +1 (always)\n2. wₖ₀ = bₖ\n→ vₖ = Σⱼ₌₀ⁿ wₖⱼ xⱼ",
          arabicPrefix: "تأثير الـ Bias:",
          arabicNote: "قيمة بنضيفها للـ Net Input، وبتشتغل كأنها Threshold، وبتساعد الأوزان توصل لحل مناسب.\n• لو Bias موجب أو سالب، ده بيغير العلاقة بين vₖ و uₖ (تطبيق Affine Transformation — Slide 39).\n• الرسم البياني لـ vₖ مقابل uₖ مش بيعدي بنقطة الأصل (Origin) بعد إضافة Bias.\n• الـ Bias ممكن يكون موجب أو سالب.\n• يعني بدل ما تضيف الـ Bias بشكل منفصل، تقدر تتعامل معاه كـ Weight (wₖ₀) مرتبط بـ Input إضافي قيمته x₀ = +1."
        },
        {
          type: "formula",
          titleEn: "10. Vector-Matrix Formulation of Single Unit",
          formula: "vₖ = netₖ = Σⱼ₌₀ⁿ wₖⱼ xⱼ = Wᵀ X",
          latex: "v_k = \\text{net}_k = \\sum_{j=0}^{n} w_{kj} x_j = W^\\top X",
          noteAr: "حيث: W = Vector يحتوي على الـ Weights، و X = Vector يحتوي على الـ Inputs، و Wᵀ = Transpose of the weight vector.\nالفكرة إننا بنمثّل عملية ضرب وجمع الـ Inputs والـ Weights في صورة Matrix Multiplication."
        }
      ]
    },
    {
      id: "dl4-example",
      titleEn: "11. Example – Single Neuron (Slides 43–44)",
      isSupplement: false,
      slideRef: "Week 4 · Slides 43–44",
      blocks: [
        {
          type: "example",
          titleEn: "Example – Single Neuron (Slides 43–44)",
          badgeAr: "مثال المحاضرة",
          given: ["The inputs X = (3, 1, 0, −2) are presented to a single neuron, and its weights are W = (0.3, −0.1, 2.1, −1.1)."],
          required: ["What is the net input to the transfer function?", "What is the neuron output?"],
          steps: [
            { titleEn: "Step 1: Calculate the Net Input", math: "uₖ = Σ wₖⱼ xⱼ = 3(0.3) + 1(−0.1) + 0(2.1) + (−2)(−1.1)\n   = 0.9 − 0.1 + 0 + 2.2 = 3" },
            { titleEn: "Step 2: Calculate the Neuron Output", math: "The output cannot be determined because the transfer (activation) function is not specified.", noteAr: "يعني مش هنقدر نحدد الـ Output، لأن السؤال مذكرش الـ Activation Function اللي هنستخدمها!" }
          ],
          finalAnswer: "uₖ = 3  |  Output cannot be determined (transfer function not specified)",
          noteAr: "الترجمة والشرح: حسبنا المدخل الصافي `uₖ = 3` (انتبه أن `(−2) × (−1.1) = +2.2`)، أما خرج الخلية النهائي `yₖ = φ(3)` فلا يمكن تحديده بدون معرفة دالة التنشيط (ونفس هذا المثال يُستكمل في المحاضرة الخامسة Slides 10 & 19 بعد تحديد دالة التنشيط)."
        },
        {
          type: "callout",
          kind: "warning",
          titleAr: "تنبيه فخ قراءة في الامتحان (Slide 43)",
          textEn: "Watch the sign of the 4th weight on Slide 43! The minus sign of −1.1 wraps at the end of the previous line ('2.1, -' followed by '1.1'). Do NOT misread −1.1 as +1.1 — misreading it as +1.1 gives 0.9 − 0.1 + 0 − 2.2 = −1.4 instead of the true uₖ = 3.",
          textAr: "انتبه جداً للفخ ده عند قراءة Slide 43: إشارة السالب للوزن الرابع (`−1.1`) موجودة في آخر السطر اللي قبله فسهل تتقري بالغلط `+1.1` وتديك `−1.4` بدل الناتج الصحيح `3`! ركّز دايماً في الإشارات: `(−2) × (−1.1) = +2.2`."
        }
      ]
    },
    {
      id: "dl4-chars-cats",
      titleEn: "12–13. Main Characteristics & Categories Based on Architectures",
      isSupplement: false,
      slideRef: "Week 4 · Slides 46–50",
      blocks: [
        {
          type: "list",
          titleEn: "12. Main Characteristics of a Neural Network",
          titleAr: "فيه 3 خصائص أساسية بتحدد الشبكة العصبية:",
          ordered: true,
          items: [
            { leadEn: "Activation Function:", textEn: "Mathematical functions that limit the range of output values of a node.", arabicNote: "دوال رياضية بتحدد نطاق قيم الـ Output بتاع الـ Node." },
            { leadEn: "Architecture or Structure:", textEn: "The connectivity of neurons determines the neural network structure.", arabicNote: "طريقة اتصال الـ Neurons ببعض هي اللي بتحدد شكل الشبكة." },
            { leadEn: "Learning Algorithm (Training Method):", textEn: "A method for determining the weights of connections.", arabicNote: "طريقة بنحدد بيها أوزان الاتصالات بين الـ Neurons.\nالعلاقة بينهم: طريقة تنظيم الـ Neurons في الشبكة مرتبطة بشكل كبير بالـ Learning Algorithm المستخدم في تدريبها." }
          ]
        },
        {
          type: "definition",
          titleEn: "13. Main Categories Based on Architectures",
          textEn: "Architecture:\nThe way in which neurons are connected together.\n\n1. Feedforward Networks\n   • Single-layer Feedforward Network\n   • Multilayer Feedforward Network\n2. Recurrent Networks\n\nA. Feedforward Networks:\nA neural network in which information moves from the input layer to the output layer.",
          arabicNote: "يعني الطريقة اللي الـ Neurons متصلة بيها ببعض.\n• شبكة البيانات فيها بتتحرك من الـ Input ناحية الـ Output.\n• أول Layer هي Input، وآخر Layer هي Output.\n• لو الشبكة فيها أكتر من Hidden Layer بنسميها Deep Neural Network.\n• ده أكثر نوع شائع في التطبيقات العملية حسب المحاضرة."
        }
      ]
    },
    {
      id: "dl4-rest-arch",
      titleEn: "Single-Layer vs. Multi-Layer Feedforward & B. Recurrent (Feedback) Architecture",
      isSupplement: true,
      slideRef: "Week 4 · Slides 51–56",
      blocks: [
        {
          type: "callout",
          kind: "exam",
          titleAr: "معماريات الشبكات وقواعد التعلم — مهم جداً للامتحان! (Slides 51–56)",
          textAr: "السلايدز من 51 لـ 56 بتحدد أمثلة كل معمارية وقواعد التعلم بتاعتها وخصائص الشبكات المتكررة (Recurrent)."
        },
        {
          type: "table",
          titleEn: "Feedforward Network Types & Their Learning Rules (Slides 51–52):",
          headers: ["Architecture", "Main Network Types", "Learning Algorithms / Rules"],
          rows: [
            ["Single-Layer Feedforward", "Perceptron & ADALINE", "Hebb's rule (Perceptron) & Delta rule (ADALINE)"],
            ["Multiple-Layer Feedforward", "Multilayer Perceptron (MLP) & Radial Basis Function (RBF)", "Generalized delta rule (MLP) & Competitive/Delta rule (RBF)"]
          ],
          captionAr: "احفظ الربط ده كويس جداً: Perceptron ← Hebb's rule | ADALINE ← Delta rule | MLP ← Generalized delta rule | RBF ← Competitive/Delta rule."
        },
        {
          type: "definition",
          titleEn: "B. Recurrent or Feedback Architecture (Slides 54–56)",
          textEn: "• It has at least one feedback loop.\n• The network may have or not hidden neurons.\n• There could be neurons with self-feedback links (output of a neuron fed back into itself as input).\n• They are more biologically realistic.\n• Very natural way to model sequential data (e.g., predicting stock prices).\n• Feedback connection takes the output of the previous data in a series as its next input.\n• They have the ability to remember information in their hidden state for a long time.",
          arabicPrefix: "الشرح:",
          arabicNote: "الشبكة المتكررة (Recurrent) فيها على الأقل حلقة تغذية راجعة واحدة (Feedback loop) وممكن يكون فيها Self-feedback (مخرج الخلية يرجع كمدخل لنفسها). هي أقرب للواقع البيولوجي وممتازة للبيانات المتسلسلة (Sequential data) زي توقع أسعار الأسهم لأنها بتحتفظ بذاكرة في الـ Hidden state."
        }
      ]
    }
  ],
  mcqs: [
    {
      num: 1,
      questionEn: "Why is a neural network considered a 'black box strategy'?",
      options: {
        A: "Because it cannot be trained with samples",
        B: "Because it is a trainable approach that develops relationships between inputs and outputs from training samples",
        C: "Because it only works in dark rooms",
        D: "Because it has no inputs or outputs"
      },
      answer: "B",
      hintAr: {
        questionExplain: "السؤال بيسأل ليه بنوصف الشبكة العصبية الاصطناعية (`Neural Network`) بإنها استراتيجية «الصندوق الأسود» (`Black Box Strategy`) حسب تعريف المحاضرة الرابعة (`Slide 9`). المطلوب تحدّد التفسير العلمي الدقيق للمصطلح ده في سياق التدريب وعلاقة المدخلات (`Inputs`) بالمخرجات (`Outputs`).",
        conceptClue: "فكّر في الفرق بين البرمجة التقليدية وبين الشبكات العصبية: في البرمجة العادية إنت بتكتب القواعد والشروط سطر بسطر بنفسك، أما في نهج `Black Box` فإنت بتقدّم للنظام عينات تدريب (`Training Samples`) فيها مدخلات ومخرجاتها المطلوبة، والنظام بيتدرب لوحده عشان يبني العلاقة الداخلية بينهم.",
        watchOut: "الفخ الشائع إن طلاب كتير يفتكروا «صندوق أسود» معناه نظام مفيهوش مدخلات أو مخرجات أو غير قابل للتدريب، وده عكس المعنى العلمي تماماً! الصندوق الأسود له مدخلات ومخرجات وقابل للتدريب."
      },
      whyEn: "Slide 9 describes neural networks as a trainable black-box strategy that learns input-output relationships from training samples.",
      explanationAr: {
        questionExplain: "السؤال بيختبر فهمك لمصطلح `Black Box Strategy` المذكور في بداية المحاضرة الرابعة (`Slide 9`): ليه الباحثين والمهندسين بيعتبروا الشبكة العصبية الاصطناعية (`Artificial Neural Network`) شغالة بأسلوب الصندوق الأسود، وإيه دور عينات التدريب (`Training Samples`) في بناء العلاقة بين المدخلات والمخرجات.",
        summary: "تُوصف الشبكة العصبية بأنها `Black Box Strategy` لأنها نهج قابل للتدريب (`Trainable Approach`) بيبني ويطوّر العلاقات بين المدخلات (`Inputs`) والمخرجات (`Outputs`) تلقائياً من خلال عينات التدريب (`Training Samples`) بدون ما نحتاج نبرمج القواعد الداخلية خطوة بخطوة.",
        details: [
          "في النظم البرمجية التقليدية (`Rule-based systems`) المبرمج لازم يكتب المعادلة أو القاعدة الصريحة لكل حالة (`if-else`)؛ أما في الشبكات العصبية، فإحنا بنعامل الشبكة كصندوق أسود بندخّل له البيانات (`Input`) ونشوف النتيجة (`Output`) ونعلّمه باستخدام أمثلة تدريب (`Training Samples`).",
          "السبب التاني لتسميتها «صندوق أسود» في الواقع العملي إن المعرفة بتتخزن بشكل موزع داخل آلاف أو ملايين الأوزان (`Synaptic Weights`) والطبقات المخفية، فصعب على الإنسان يفسّر بمجرد النظر ليه وزن معين خد رقم معين، لكنه يقدر يثق في دقة العلاقة اللي اتعلمها النظام بين الدخل والخرج.",
          "تخيّل طفل بيتعلم يفرّق بين القطة والكلب: مش بنشرح له معادلات هندسية لزاوية الودن أو طول الأنف، لكن بنورّيه صور كتير (`Training Samples`) ومخه بيبني القواعد لوحده؛ نفس المنطق بالظبط بيحصل جوه الـ `Black Box` بتاع الشبكة العصبية.",
          "خلاصة الامتحان من `Slide 9`: ثلاث كلمات مفتاحية اربطهم ببعض دايماً: `Black Box` + `Trainable Approach` + `Input-Output Relationships from Training Samples`."
        ],
        whyOthersWrong: "• الاختيار (A): غلط تماماً لأنه بيقول إن الشبكة غير قابلة للتدريب بالعينات (`cannot be trained with samples`)، مع إن جوهر الـ `Black Box Strategy` هو إنها `trainable` وبتعتمد أساساً على عينات التدريب.\n• الاختيار (C): اختيار هزلي غير علمي بيترجم كلمة `black` حرفياً كأنها «أوضة ضلمة» (`dark rooms`)، وده مالوش أي علاقة بالمعنى الهندسي للمصطلح.\n• الاختيار (D): غلط لأن أي شبكة عصبية لازم يكون لها مدخلات (`Inputs`) بتستقبلها ومخرجات (`Outputs`) بتنتجها، وإلا مكانتش هتقدر تتعلم أي علاقة أصلاً."
      }
    },
    {
      num: 2,
      questionEn: "What are the three stages of the Human Nervous System in order?",
      options: {
        A: "Effectors → Brain → Receptors",
        B: "Receptors → Brain (Neural net) → Effectors",
        C: "Brain → Synapses → Dendrites",
        D: "Inputs → Loss → Optimizer"
      },
      answer: "B",
      hintAr: {
        questionExplain: "السؤال طالب منك الترتيب الصحيح للمراحل الثلاثة الأساسية اللي بيتكون منها الجهاز العصبي البشري (`Human Nervous System`) كما وردت في المحاضرة الرابعة (`Slide 10`)، بدايةً من استقبال المؤثر الخارجي (`Stimulus`) لحد تنفيذ رد الفعل (`Response`).",
        conceptClue: "تخيّل إن إيدك لمست كوباية شاي سخنة جداً: أول حاجة الجلد والخلايا الحسية بتلقط الحرارة وتحولها لإشارة كهربائية، بعدين الإشارة بتطلع للعضو المركزي اللي بيفهم الخطر وياخد القرار، وفي الآخر العضلات بتنفّذ الحركة وتسحب إيدك. طابق المراحل الثلاثة دي مع مصطلحاتها الإنجليزية بالترتيب!",
        watchOut: "انتبه للترتيب المعكوس وللخلط بين مستويات الدراسة: فيه اختيارات بتعكس البداية والنهاية، وفيه اختيارات بتجيب أجزاء الخلية الواحدة أو خطوات تدريب شبكة صناعية بدل مراحل الجهاز العصبي الكامل."
      },
      whyEn: "Receptors convert stimuli to electrical impulses → Brain perceives and makes decisions → Effectors convert impulses into responses.",
      explanationAr: {
        questionExplain: "السؤال بيختبر حفظك وفهمك لتسلسل تدفق الإشارة في الجهاز العصبي البشري (`Human Nervous System`) المذكور في `Slide 10`: إيه هما المراحل الثلاثة بالترتيب المنطقي من لحظة وقوع المؤثر الخارجي (`Stimulus`) لحد صدور الاستجابة (`Response`).",
        summary: "المراحل الثلاثة للجهاز العصبي البشري بالترتيب الصحيح هي: المستقبلات (`Receptors`) ← المخ أو الشبكة العصبية (`Brain / Neural Net`) ← الأعضاء المنفّذة (`Effectors`)، لأن الإشارة دايماً بتبدأ بالاستقبال ثم المعالجة واتخاذ القرار ثم التنفيذ.",
        details: [
          "المرحلة الأولى هي المستقبلات (`Receptors`): وظيفتها إنها تستشعر المؤثرات الخارجية (`Stimuli`) زي الضوء أو الصوت أو الحرارة وتحولها لإشارات كهربائية (`Electrical Impulses`) مفهومة للجهاز العصبي.",
          "المرحلة الثانية هي المخ (`Brain` أو `Neural Net`): بيستقبل الإشارات الكهربائية من المستقبلات، يدركها ويفهم معناها (`Perceives`)، وبناءً على الخبرة بياخد القرار المناسب (`Makes Decisions`).",
          "المرحلة الثالثة هي الأعضاء المنفّذة (`Effectors`): زي العضلات أو الغدد، وظيفتها تحول الإشارات الكهربائية اللي جاية من المخ إلى أفعال واستجابات فعلية (`Responses`) في العالم الخارجي.",
          "التسلسل الكامل اللي ممكن تحفظه للامتحان زي السهم الواحد: `Stimulus → Receptors → Brain (Neural Net) → Effectors → Response`، وده بالظبط الإلهام اللي بنينا عليه فكرة `Input Layer → Hidden Processing → Output Layer` في الشبكات الاصطناعية."
        ],
        whyOthersWrong: "• الاختيار (A): غلط لأنه عكس الترتيب تماماً وبدأ بالـ `Effectors` (التنفيذ) وانتهى بالـ `Receptors` (الاستقبال)، وده مستحيل منطقياً لأن رد الفعل لازم ييجي بعد الإحساس مش قبله.\n• الاختيار (C): غلط لأن `Synapses` و `Dendrites` هي أجزاء داخل الخلية العصبية الواحدة (`Biological Neuron Structure`) ومش المراحل الثلاثة الكلية للجهاز العصبي.\n• الاختيار (D): غلط لأن `Inputs → Loss → Optimizer` دي مكونات حلقة التدريب البرمجية في التعلم العميق ومش الجهاز العصبي البشري."
      }
    },
    {
      num: 3,
      questionEn: "Which comparison between the Human Brain and a Digital Computer is stated in Lecture 4?",
      options: {
        A: "Human: 99% calculation, 1% understanding; Computer: 1% calculation, 99% understanding",
        B: "Human: 1% calculation, 99% understanding; Computer: 99% calculation, 1% understanding",
        C: "The brain is faster at mathematical calculation and slower at pattern recognition",
        D: "The brain requires much more power than a digital computer"
      },
      answer: "B",
      hintAr: {
        questionExplain: "السؤال بيسأل عن المقارنة الشهيرة اللي اتذكرت في المحاضرة الرابعة (`Slides 11–13`) بين المخ البشري (`Human Brain`) والكمبيوتر الرقمي (`Digital Computer`) من حيث نسبة الحساب (`Calculation`) مقابل الفهم (`Understanding`)، والسرعة في المهام المختلفة، واستهلاك الطاقة.",
        conceptClue: "فكّر في نقاط القوة الطبيعية لكل واحد فيهم: مين اللي بيحسب ضرب رقمين من 10 خانات في جزء من المليون من الثانية لكن بيتعب عشان يفهم وش صاحبه في إضاءة ضعيفة؟ ومين اللي العكس تماماً — أبطأ في الحسابات الرياضية المجردة لكنه خارق في الإدراك البصري والتعرف على الأنماط وبيستهلك طاقة قليلة جداً؟",
        watchOut: "خد بالك من التبديل بين النسبتين (`1%` و `99%`)! اقرأ كل جملة ببطء وتأكد مين الموصوف بـ `Calculation` ومين الموصوف بـ `Understanding` عشان ما تتلخبطش في السرعة."
      },
      whyEn: "Humans use 1% calculation and 99% understanding (faster in vision/pattern recognition), while machines are the opposite (99% calculation, 1% understanding).",
      explanationAr: {
        questionExplain: "السؤال بيراجع جدول المقارنة المحوري في المحاضرة الرابعة (`Slides 11–13`) بين المخ البشري (`Human Brain`) والكمبيوتر الرقمي (`Digital Computer`) من حيث التوازن بين الحساب (`Calculation`) والفهم (`Understanding`)، ومهارة الرؤية والتعرف على الأنماط (`Pattern Recognition`)، واستهلاك الطاقة (`Power`).",
        summary: "حسب المحاضرة الرابعة، المخ البشري يعمل بنسبة `1%` حساب (`Calculation`) و `99%` فهم (`Understanding`)، بينما الكمبيوتر الرقمي عكسه تماماً: `99%` حساب (`Calculation`) و `1%` فهم (`Understanding`).",
        details: [
          "المخ البشري نظام حسابي معقد، غير خطي (`Nonlinear`)، ومتوازي بشكل ضخم (`Parallel`)، عشان كده بيتفوق بمراحل في الرؤية (`Vision`)، والتعرف على الأنماط (`Pattern Recognition`)، والإدراك والتحكم الحركي حتى مع وجود ضوضاء (`Noisy Information`).",
          "الكمبيوتر الرقمي مبني على تنفيذ تعليمات رياضية متسلسلة بسرعات تردد عالية جداً (`GHz`)، فبيكون أسرع بكتير من الإنسان في العمليات الحسابية البحتة (`Mathematical Computation`)، لكنه أبطأ وأصعب بكتير في الفهم السياقي وإدراك الصور المعقدة بدون شبكات عميقة.",
          "من ناحية كفاءة الطاقة والحجم (`Slide 11`): المخ البشري صغير ومضغوط (`Small and Compact`) وبيشتغل بقدرة حوالي `20 Watts` بس (زي لمبة صغيرة!)، بعكس مراكز البيانات وأجهزة الكمبيوتر الرقمية اللي بتستهلك طاقة هائلة وتحتاج تبريد مستمر.",
          "افتكر المعادلة الذهبية للامتحان: الإنسان = ملك الـ `Understanding` (`99%`) والـ `Pattern Recognition` بطاقة منخفضة؛ الكمبيوتر = ملك الـ `Calculation` (`99%`) بطاقة أعلى."
        ],
        whyOthersWrong: "• الاختيار (A): غلط لأنه عكس النسب بالظبط فخلّى الإنسان `99%` حساب و `1%` فهم، والكمبيوتر العكس، وده عكس نص `Slide 13` تماماً.\n• الاختيار (C): غلط لأنه عكس سرعة المهام: المخ البشري أبطأ في الحسابات الرياضية (`Slower in mathematical computation`) وأسرع في التعرف على الأنماط (`Faster in pattern recognition`)، مش العكس.\n• الاختيار (D): غلط لأن من أهم خصائص المخ البشري (`Slide 11`) إنه صغير ومضغوط ويحتاج طاقة أقل بكتير (`Requires less power`) من الكمبيوتر الرقمي مش أكتر."
      }
    },
    {
      num: 4,
      questionEn: "Approximately how many neurons are in the human brain, and how many other neurons does one neuron connect with?",
      options: {
        A: "1 million neurons, each connecting to 100 others",
        B: "100 billion neurons, each connecting to approximately 10,000 other neurons",
        C: "10,000 neurons, each connecting to 100 billion others",
        D: "1,000 neurons, each connecting to 10 others"
      },
      answer: "B",
      hintAr: {
        questionExplain: "السؤال بيسأل عن رقمين تقريبيين أساسيين اتذكروا في `Slide 15` عن حجم المخ البشري: إجمالي عدد الخلايا العصبية (`Neurons`) الموجودة في المخ البشري، وعدد الخلايا العصبية التانية اللي بتتصل بيها الخلية الواحدة في المتوسط.",
        conceptClue: "استخدم المنطق العددي قبل الحفظ: أولاً، مستحيل عدد الوصلات بتاعة خلية واحدة يكون أكبر من إجمالي عدد خلايا المخ نفسه! ثانياً، عدد خلايا المخ البشري ضخم جداً على مقياس مئات المليارات (`Billions`)، بينما كل خلية واحدة بترتبط بشبكة محلية على مقياس عشرات الآلاف (`Thousands`) من الخلايا المجاورة.",
        watchOut: "الفخ الكلاسيكي هنا هو عكس الرقمين بين عدد خلايا المخ الكلي وعدد الوصلات لكل خلية، أو اختيار أرقام صغيرة جداً زي الألف والمليون اللي ما تليقش بضخامة المخ البشري."
      },
      whyEn: "Slide 15 states approximately 100,000,000,000 (100 billion) neurons, each connected to ~10,000 other neurons.",
      explanationAr: {
        questionExplain: "السؤال بيختبر الأرقام الإحصائية التقريبية المذكورة في `Slide 15` عن بنية المخ البشري: كم عدد الخلايا العصبية (`Biological Neurons`) الموجودة إجمالاً في مخ الإنسان، وبكم خلية أخرى تقريباً ترتبط الخلية العصبية الواحدة.",
        summary: "المخ البشري يحتوي على حوالي `100 billion` (`100,000,000,000`) خلية عصبية، وكل خلية عصبية واحدة متصلة في المتوسط بحوالي `10,000` خلية عصبية أخرى.",
        details: [
          "بضرب الرقمين دول مع بعض (`10¹¹` خلية × `10⁴` وصلة لكل خلية)، بنكتشف إن المخ البشري فيه ما يقرب من `10¹⁵` (ألف تريليون!) تشابك عصبي (`Synaptic Connections`)، وده سر قدرته الجبارة على التعلم والتعميم.",
          "النقطة الأهم في `Slide 15` هي إن كل خلية عصبية لوحدها بسيطة نسبياً في تصميمها (`Relatively simple in design`) وبطيئة مقارنة بالترانزستور الإلكتروني، لكن الذكاء والقوة الحسابية بتيجي من التوصيل الهائل والعمل المتوازي الضخم (`Massively Parallel Processing`).",
          "علشان تحفظ الرقمين وما تنساهمش في الامتحان: دايماً الكبير جداً (`100 billion`) هو إجمالي خلايا المخ (عشان مخك فيه خلايا أكتر من عدد سكان الأرض بأكتر من `12` ضعف!)، والأصغر (`10,000`) هو عدد أصدقاء الخلية الواحدة.",
          "الفكرة دي هي اللي ألهمت مهندسي الذكاء الاصطناعي يبنوا شبكات من وحدات حسابية بسيطة جداً (`Nodes`) لكن بأعداد ضخمة وطبقات مترابطة."
        ],
        whyOthersWrong: "• الاختيار (A): غلط لأن `1 million` خلية و `100` وصلة أرقام أصغر بمئة ألف مرة من الحقيقة (ده أقرب لحجم مخ حشرة صغيرة مش مخ إنسان!).\n• الاختيار (C): فخ العكس الكلاسيكي! مستحيل المخ يكون فيه `10,000` خلية بس وكل خلية تتصل بـ `100 billion` خلية — هتجيب باقي الخلايا منين؟\n• الاختيار (D): غلط لأن `1,000` خلية و `10` وصلات رقم ضئيل جداً لا يعكس البنية الضخمة للمخ البشري المذكورة في `Slide 15`."
      }
    },
    {
      num: 5,
      questionEn: "Which part of a biological neuron receives incoming signals, and what is its equivalent in an artificial neuron?",
      options: {
        A: "Axon → Inputs",
        B: "Dendrites → Inputs (x₁, ..., xₙ)",
        C: "Synapse → Output",
        D: "Cell Body → Weights"
      },
      answer: "B",
      hintAr: {
        questionExplain: "السؤال بيتكون من جزئين مترابطين من جدول المقارنة الشهير بين الخلية العصبية البيولوجية (`Biological Neuron`) والخلية العصبية الاصطناعية (`Artificial Neuron`): أنهي جزء في الخلية البيولوجية هو اللي بيستقبل الإشارات القادمة من بره، وإيه الجزء المقابل له بالظبط في الخلية الاصطناعية؟",
        conceptClue: "تتبّع مسار الإشارة جوه الخلية البيولوجية من المدخل للمخرج: فيه تفرعات شجرية دقيقة بتستقبل الإشارات الداخلة، ثم التشابكات العصبية اللي بتتحكم في قوة كل إشارة، ثم جسم الخلية اللي بيجمع ويعالج الإشارات، وأخيراً المحور الطويل اللي بيطلع النتيجة للخارج. طابق أول مرحلة بس مع مقابلها الرياضي!",
        watchOut: "كتير بيتلخبطوا بين الجزء اللي «بيستقبل» الإشارة والجزء اللي «بيخرج» الإشارة (`Axon`) أو نقطة التلامس (`Synapse`) اللي بتمثل الوزن مش الإدخال نفسه."
      },
      whyEn: "Dendrites receive incoming signals (Inputs); Synapses map to Weights; Cell Body maps to Adder + Activation; Axon maps to Output.",
      explanationAr: {
        questionExplain: "السؤال بيختبر جدول التحويل الأساسي بين علم الأحياء وهندسة الشبكات العصبية (`Slides 18–24`): مين الجزء المسؤول عن استقبال الإشارات الواردة (`Incoming Signals`) في الخلية البيولوجية، وإيه المفهوم الرياضي المقابل له في نموذج الخلية الاصطناعية.",
        summary: "الزوائد الشجرية (`Dendrites`) هي الجزء اللي بيستقبل الإشارات الكهربائية القادمة للخلية البيولوجية، وهي بتقابل المدخلات (`Inputs: x₁, ..., xₙ`) في الخلية العصبية الاصطناعية.",
        details: [
          "الجدول الرباعي الكامل اللي لازم تحفظه صم للامتحان (من `Slides 18–24`) هو:\n`Dendrites` (الزوائد الشجرية) ↔ `Inputs (x₁, x₂, ..., xₙ)` (المدخلات).",
          "التشابكات العصبية (`Synapses`) ↔ الأوزان المتغيرة (`Weights: wᵢ₁, ..., wᵢₙ`)، لأن حجم وقوة الـ `Synapse` في المخ بيتغير مع التعلم زي ما الـ `Weight` بيتعدل أثناء التدريب لتخزين المعرفة.",
          "جسم الخلية (`Cell Body / Soma`) ↔ وحدة الجمع ودالة التنشيط (`Summing Junction Σ + Activation f(netᵢ)`)، لأن الجسم هو اللي بيجمع كل الإشارات المحفزة والمثبطة ويقرر الخلية هتطلق إشارة ولا لأ.",
          "المحور (`Axon`) ↔ المخرج النهائي (`Output: oᵢ` أو `yₖ`)، لأنه الكابل الطويل اللي بينقل الإشارة الناتجة للخلية اللي بعدها."
        ],
        whyOthersWrong: "• الاختيار (A): غلط لأن الـ `Axon` بينقل الإشارة للخارج وبيقابل الـ `Output` مش الـ `Inputs`.\n• الاختيار (C): غلط لأن الـ `Synapse` هي منطقة الاتصال اللي بتقابل الأوزان (`Weights`) ومش الـ `Output`.\n• الاختيار (D): غلط لأن الـ `Cell Body` (جسم الخلية) بيقابل وحدة الجمع والتنشيط (`Σ + Activation`)، أما الأوزان (`Weights`) فبتقابل الـ `Synapses`."
      }
    },
    {
      num: 6,
      questionEn: "In a biological neuron, what is the difference between excitatory and inhibitory neurotransmitter chemicals?",
      options: {
        A: "Excitatory makes the neuron less likely to fire; inhibitory makes it more likely",
        B: "Excitatory makes the neuron more likely to fire; inhibitory makes it less likely to fire",
        C: "Both always prevent the neuron from firing",
        D: "Excitatory signals come from the axon while inhibitory come from the nucleus"
      },
      answer: "B",
      hintAr: {
        questionExplain: "السؤال بيسأل عن الفرق الوظيفي في الخلية العصبية البيولوجية (`Biological Neuron`) بين نوعين من المواد الكيميائية الناقلة (`Neurotransmitter Chemicals`) اللي بتتفرز عند التشابكات العصبية: المواد المحفّزة (`Excitatory`) والمواد المثبّطة (`Inhibitory`).",
        conceptClue: "استخدم معنى الكلمتين بالإنجليزي كدليل مباشر: كلمة `Excitatory` جاية من `Excite` (يُثير أو يُحفّز)، وكلمة `Inhibitory` جاية من `Inhibit` (يُثبّط أو يمنع أو يكبح). في الخلية العصبية، ده معناه إيه بالنسبة لاحتمالية إن الخلية توصل للعتبة وتطلق نبضة (`Fire`)؟",
        watchOut: "ما تتسرعش وتختار الجملة اللي بتعكس التأثيرين! اقرأ أول كلمتين كويس وتأكد إن الـ `Excitatory` مربوطة بزيادة احتمالية الإطلاق، مش تقليلها."
      },
      whyEn: "Excitatory signals increase the likelihood of firing (positive weight effect), while inhibitory signals decrease it (negative weight effect).",
      explanationAr: {
        questionExplain: "السؤال بيختبر آلية عمل الخلية العصبية البيولوجية في `Slide 20`: لما الإشارات الكهربائية تدخل عبر الـ `Dendrites` وتفرز نواقل كيميائية (`Transmitter Chemicals`)، إيه الفرق الدقيق بين التأثير الـ `Excitatory` والتأثير الـ `Inhibitory` على قرار إطلاق الخلية لإشارة (`Firing`).",
        summary: "النواقل المنشّطة (`Excitatory`) بتزود احتمالية إن الخلية تطلق إشارة (`More likely to fire`)، بينما النواقل المثبّطة (`Inhibitory`) بتقلل احتمالية الإطلاق (`Less likely to fire`)، وكل الإشارات دي بتتجمع مع بعض في جسم الخلية.",
        details: [
          "في الخلية البيولوجية (`Slide 20`)، الإشارات الكهربائية بتدخل عن طريق الـ `Dendrites` وتغيّر الجهد عند الـ `Synapses` فتفرز مواد كيميائية يا إما تزق جهد الخلية لفوق ناحية عتبة الإطلاق (`Excitatory`) أو تشده لتحت بعيد عن العتبة (`Inhibitory`).",
          "في الخلية العصبية الاصطناعية (`Artificial Neuron`)، التأثير الـ `Excitatory` بيتمثل بأوزان موجبة (`Positive Weights: w > 0`) بتزود المجموع الموزون `uₖ` وتقربه من التنشيط، والتأثير الـ `Inhibitory` بيتمثل بأوزان سالبة (`Negative Weights: w < 0`) بتقلل `uₖ` وتثبط الخلية.",
          "تخيّل إنك بتقرر تشتري موبايل جديد: السعر الحلو والكاميرا الممتازة دي إشارات `Excitatory` (موجبة) بتشجعك تشتري، والبطارية الضعيفة إشارة `Inhibitory` (سالبة) بتفرملك؛ في الآخر مخك بيجمع الكل ولو المجموع عدّى العتبة (`Threshold`) بتاخد القرار (`Fire`)!",
          "الخطوة الأخيرة في `Slide 20`: لو مجموع كل الإشارات الـ `Excitatory` والـ `Inhibitory` في جسم الخلية عدّى الـ `Threshold`، الخلية بتطلق نبضة كهربائية عبر الـ `Axon`."
        ],
        whyOthersWrong: "• الاختيار (A): غلط تماماً لأنه عكس التعريفين وخلّى `Excitatory` تقلل الإطلاق و `Inhibitory` تزوده.\n• الاختيار (C): غلط لأن لو الاتنين كانوا دايماً بيمنعوا الإطلاق (`Always prevent firing`)، مفيش أي خلية عصبية في المخ كانت هتشتغل أو تنقل إشارات أصلاً.\n• الاختيار (D): غلط تشريحياً ووظيفياً لأن الإشارات الواردة سواء `Excitatory` أو `Inhibitory` بتدخل عبر التشابكات العصبية على الـ `Dendrites` مش من الـ `Axon` أو النواة (`Nucleus`)."
      }
    },
    {
      num: 7,
      questionEn: "Why can the summation at each node in a neural network layer be executed in parallel?",
      options: {
        A: "Because every node in the same layer is independent of the others during summation",
        B: "Because neural networks only have one node per layer",
        C: "Because there are no weights in neural networks",
        D: "Because forward propagation runs backward"
      },
      answer: "A",
      hintAr: {
        questionExplain: "السؤال بيسأل عن سبب هندسي مهم جداً في `Slide 27`: ليه عملية الجمع الموزون (`Summation`) اللي بتحصل عند كل عقدة (`Node`) في نفس الطبقة من الشبكة العصبية نقدر ننفذها بالتوازي (`In Parallel`) في نفس اللحظة بدل ما نحسب عقدة بعد عقدة بالتسلسل؟",
        conceptClue: "بص على معادلة حساب العقدة رقم `1` والعقدة رقم `2` اللي موجودين في نفس الطبقة: كل واحدة فيهم بتاخد مدخلاتها من الطبقة السابقة بس وتضربها في أوزانها الخاصة. اسأل نفسك: هل العقدة `2` محتاجة تستنى العقدة `1` تخلص حسابها، ولا كل واحدة فيهم شغالة باستقلالية تامة عن زميلاتها في نفس الطبقة؟",
        watchOut: "ما تتلخبطش بين الطبقات المتتالية وبين الخلايا داخل «نفس» الطبقة: الطبقة التانية لازم تستنى الطبقة الأولى، لكن الخلايا اللي جنب بعض في نفس الطبقة وضعهم مختلف تماماً."
      },
      whyEn: "Slide 27 states: summation at each node can occur in parallel using parallel programming because they are independent.",
      explanationAr: {
        questionExplain: "السؤال بيختبر فهمك لمفهوم التوازي (`Parallelism`) أثناء الانتشار الأمامي (`Forward Propagation`) المذكور في `Slide 27`: ليه كل خلية (`Node`) في نفس الطبقة تقدر تحسب المجموع الموزون بتاعها (`Summation`) في نفس الوقت بالتوازي مع باقي خلايا طبقتها.",
        summary: "نقدر ننفذ عمليات الجمع (`Summation`) في خلايا نفس الطبقة بالتوازي (`In Parallel`) لأن كل عقدة (`Node`) مستقلة تماماً (`Independent`) عن باقي العقد اللي في نفس الطبقة أثناء حساب مجموعها الموزون، ولا تنتظر نتائجهم.",
        details: [
          "في الشبكة العصبية الأمامية (`Feedforward Network`)، كل خلية في الطبقة `l` بتحسب `uₖ = Σ wₖⱼ xⱼ` اعتماداً فقط على مخرجات الطبقة السابقة `l − 1` وأوزانها الخاصة، ومفيش أي اتصال أفقي بين خليتين في نفس الطبقة.",
          "الاستقلالية (`Independence`) دي بتسمح لنا نكتب عمليات الطبقة كلها في صورة ضرب مصفوفات واحد (`W · X`) وننفّذه بآلاف الأنوية في نفس اللحظة على كروت الشاشة (`GPUs`) أو الـ `TPUs` باستخدام البرمجة المتوازية (`Parallel Programming`).",
          "تخيّل `50` مصحح في لجنة امتحانات، وكل مصحح معاه ورقة إجابة مختلفة مستقلة عن التاني: يقدروا الـ `50` يصححوا في نفس الدقيقة بالتوازي لأن مفيش حد مستني نتيجة زميله؛ ده بالظبط اللي بتعمله الخلايا المستقلة في نفس الطبقة.",
          "نقطة مهمة للامتحان: التوازي هنا بيكون «داخل» الطبقة الواحدة (`Within the same layer`)، أما «بين» طبقة والطبقة اللي بعدها فالتدفق تسلسلي من الـ `Input` إلى الـ `Output`."
        ],
        whyOthersWrong: "• الاختيار (B): غلط تماماً لأن الشبكة العصبية فيها عشرات أو آلاف العقد في الطبقة الواحدة مش عقدة واحدة بس، ولو كانت عقدة واحدة مكناش أصلاً هنحتاج كلام عن التوازي بين العقد.\n• الاختيار (C): غلط لأن الأوزان (`Weights`) هي أساس عمل الشبكة العصبية وهي اللي بنضربها في المدخلات جوه عملية الجمع.\n• الاختيار (D): غلط لأن الانتشار الأمامي (`Forward Propagation`) اسمه واضح: بيمشي للأمام من المدخلات إلى المخرجات مش للخلف (`Backward`)."
      }
    },
    {
      num: 8,
      questionEn: "According to the formal definition of a Neural Network, in which TWO respects does it resemble the human brain?",
      options: {
        A: "It runs on electricity and has a skull",
        B: "Knowledge is acquired from the environment through learning, and synaptic weights store the acquired knowledge",
        C: "It cannot adapt to changes and stores no knowledge",
        D: "It only performs arithmetic calculations and never generalizes"
      },
      answer: "B",
      hintAr: {
        questionExplain: "السؤال بيسأل عن التعريف الرسمي للشبكة العصبية (`Formal Definition of a Neural Network`) المذكور في المحاضرة الرابعة (`Slide 29`): إيه هما النقطتين بالتحديد (`TWO respects`) اللي بتتشابه فيهم الشبكة العصبية الاصطناعية مع المخ البشري؟",
        conceptClue: "ركّز على عمليتين أساسيتين لأي كائن ذكي بيتعلم: أولاً، إزاي ومنين بيجيب المعرفة (`Knowledge`)؟ وثانياً، بعد ما يكتسب المعرفة دي، فين بالظبط بيخزّنها جوه الشبكة؟ دوّر على الاختيار اللي بيحدد مصدر اكتساب المعرفة ومكان تخزينها!",
        watchOut: "استبعد فوراً أي اختيار بيقول إن الشبكة ما بتخزنش معرفة أو ما بتتكيفش أو بيذكر تشابهات مادية سطحية زي الجمجمة والكهرباء؛ السؤال عايز الصياغة العلمية الدقيقة من التعريف الرسمي."
      },
      whyEn: "Slide 29: (1) Knowledge is acquired from the environment through a learning process, and (2) interneuron connection strengths (synaptic weights) store the acquired knowledge.",
      explanationAr: {
        questionExplain: "السؤال بيختبر حفظك وفهمك للتعريف الرسمي للشبكة العصبية (`Formal Definition`, `Slide 29` — تعريف سايمون هايكين الشهير): الشبكة معالج موزع متوازي ضخم (`Massively parallel distributed processor`)، وبتشبه المخ البشري في جانبين رئيسيين بالظبط. إيه هما الجانبين دول؟",
        summary: "بتشبه الشبكة العصبية المخ البشري في نقطتين أساسيتين: (1) المعرفة (`Knowledge`) تُكتسب من البيئة المحيطة عبر عملية التعلم (`Learning`)، و (2) قوة الاتصالات بين الخلايا أو الأوزان التشابكية (`Synaptic Weights`) هي اللي بتخزّن المعرفة المكتسبة.",
        details: [
          "النص الرسمي في `Slide 29` بيقول: الشبكة العصبية هي `A massively parallel distributed processor made up of simple processing units (neurons)` عندها ميل طبيعي لتخزين المعرفة التجريبية (`Experiential Knowledge`) وإتاحتها للاستخدام.",
          "التشابه الأول مع المخ (`Acquisition`): المعرفة مش بتيجي متبرمجة جاهزة من المصنع، لكن الشبكة بتكتسبها من البيئة (`Environment`) عبر أمثلة التدريب وخوارزمية التعلم (`Learning Process`).",
          "التشابه الثاني مع المخ (`Storage`): المعرفة مش بتتخزن في ملف قاعدة بيانات منفصل، لكنها بتتخزن بشكل موزع داخل قيم الأوزان (`Synaptic Weights`) بين الخلايا — زي ما المخ بيخزن الذكريات والمهارات بتقوية أو إضعاف التشابكات العصبية (`Synapses`).",
          "ملاحظة امتحان سريعة من `Slide 28`: الشبكة العصبية عادةً بتُنفّذ إما باستخدام مكونات إلكترونية (`Electronic Components`) أو بالمحاكاة البرمجية (`Simulated in Software`)."
        ],
        whyOthersWrong: "• الاختيار (A): اختيار ساخر غير علمي تماماً (`has a skull`)، فالشبكة العصبية البرمجية ملهاش جمجمة!\n• الاختيار (C): غلط لأنه بينفي أهم ميزتين في الشبكة العصبية وهما التكيّف (`Adaptivity`) وتخزين المعرفة في الأوزان.\n• الاختيار (D): غلط لأن الشبكة العصبية قوتها الأساسية في الفهم والتعميم (`Generalization`) ومش مجرد آلة حاسبة رياضية فقط."
      }
    },
    {
      num: 9,
      questionEn: "What is the exact difference between Learning and Generalization in neural networks?",
      options: {
        A: "Learning means testing on unseen data; Generalization means updating weights",
        B: "Learning modifies synaptic weights in an orderly fashion; Generalization produces accurate outputs for inputs not seen during training",
        C: "They are two names for the exact same step",
        D: "Generalization happens only before training starts"
      },
      answer: "B",
      hintAr: {
        questionExplain: "السؤال طالب الفرق الدقيق بين مفهومين أساسيين من `Slide 30` بيمثلوا مصدر القوة الحسابية للشبكات العصبية: التعلم (`Learning`) مقابل التعميم (`Generalization`).",
        conceptClue: "قارن بين وقت «المذاكرة» ووقت «الامتحان»: في مرحلة المذاكرة (`Training`) إنت بتعدّل فهمك وأوزانك بطريقة منظمة من خلال حل الأمثلة عشان تقلل أخطاءك؛ أما يوم الامتحان بتشوف مسائل «جديدة ما شفتهاش قبل كده» والمفروض تحلها صح! اربط كل مرحلة بالمصطلح الإنجليزي الصح بتاعها.",
        watchOut: "الفخ الأخطر هو تبديل التعريفين مكان بعض (تقول الـ `Learning` هو الاختبار على بيانات جديدة والـ `Generalization` هو تعديل الأوزان) — ركّز جداً مين اللي بيحصل أثناء التدريب ومين اللي بيظهر على البيانات غير المرئية (`Unseen Data`)."
      },
      whyEn: "Slide 30: Learning modifies synaptic weights during training; Generalization is the ability to produce outputs for inputs not encountered during training.",
      explanationAr: {
        questionExplain: "السؤال بيختبر تمييزك الدقيق بين مفهومي `Learning` و `Generalization` المذكورين في `Slide 30` تحت عنوان `Computing Power of Neural Networks`: إيه تعريف كل واحد فيهم، وإمتى بيحصل كل واحد في دورة حياة الشبكة العصبية.",
        summary: "التعلم (`Learning`) هو عملية تعديل الأوزان التشابكية (`Synaptic Weights`) بطريقة منظمة أثناء التدريب لتحقيق الهدف المطلوب، أما التعميم (`Generalization`) فهو قدرة الشبكة على إنتاج مخرجات صحيحة لمدخلات جديدة لم ترها أثناء التدريب (`Unseen Inputs`).",
        details: [
          "حسب `Slide 30`، القوة الحسابية للشبكة العصبية بتيجي من ركيزتين: (1) بنيتها الموزعة المتوازية الضخمة (`Massively Parallel Distributed Structure`)، و (2) قدرتها على التعلم (`Learn`) وبالتالي التعميم (`Generalize`).",
          "في الـ `Learning` بنقارن خرج الشبكة بالهدف ونعدّل الأوزان خطوة بخطوة بانتظام (`Orderly Fashion`) عشان المعرفة تتخزن صح في الشبكة.",
          "في الـ `Generalization` بنقيس الذكاء الحقيقي للنموذج: هل هو حفظ أمثلة التدريب صم (`Memorization / Overfitting`)، ولا فعلاً فهم القاعدة العامة ويقدر يجاوب صح على بيانات جديدة تماماً (`Inputs not seen during training`)؟",
          "مثال عملي: لو طالب حفظ إجابات `10` أسئلة من غير فهم ده ما عندوش `Generalization`؛ لكن لو فهم الفكرة وحل أسئلة جديدة في الفاينال بنجاح، يبقى حقق الـ `Learning` والـ `Generalization` معاً!"
        ],
        whyOthersWrong: "• الاختيار (A): غلط لأنه عكس التعريفين بالظبط فخلّى `Learning` هو الاختبار على البيانات غير المرئية و `Generalization` هو تحديث الأوزان.\n• الاختيار (C): غلط لأنهم مرحلتين ومفهومين مختلفين تماماً: الأول عملية ضبط الأوزان أثناء التدريب، والتاني قدرة الأداء على بيانات جديدة بعد التدريب.\n• الاختيار (D): غلط لأن التعميم (`Generalization`) هو ثمرة التدريب وبيتم قياسه واستخدامه بعد التعلم، مش قبل ما التدريب يبدأ أصلاً."
      }
    },
    {
      num: 10,
      questionEn: "In a non-stationary environment (where conditions keep changing), which capability allows a neural network to adjust its synaptic weights in real-time?",
      options: {
        A: "Nonlinearity",
        B: "Adaptivity",
        C: "Orthogonality",
        D: "Static memorization"
      },
      answer: "B",
      hintAr: {
        questionExplain: "السؤال بيديك سيناريو عملي من `Slide 31`: بيئة غير مستقرة (`Non-stationary Environment`) ظروفها وبياناتها بتتغير باستمرار مع الوقت، فالشبكة العصبية بتحتاج تعدّل أوزانها التشابكية لحظياً (`In Real-Time`) عشان تواكب التغيير. أنهي خاصية من خصائص الشبكات العصبية بتوصف القدرة دي؟",
        conceptClue: "راجع الثلاث قدرات الأساسية للشبكات العصبية في المحاضرة الرابعة (`Properties and Capabilities`): واحدة بتتكلم عن إن الشبكة غير خطية، والتانية عن ربط الدخل بالخرج، والتالتة جاية من كلمة «التأقلم والتكيّف» مع تغيرات البيئة المحيطة. أي مصطلح في الاختيارات معناه القدرة على التكيّف؟",
        watchOut: "ما تختارش `Nonlinearity` بمجرد إنها من الخصائص الثلاثة المذكورة في السلايد؛ السؤال محدد جداً وبيركز على تعديل الأوزان مع تغير البيئة (`Changes in the surrounding environment`)."
      },
      whyEn: "Slide 31: Adaptivity allows NNs to be retrained for minor changes or designed to change synaptic weights in real-time in non-stationary environments.",
      explanationAr: {
        questionExplain: "السؤال بيختبر إحدى القدرات الثلاث الرئيسية للشبكات العصبية المذكورة في `Slide 31`: لما البيئة المحيطة بالشبكة تكون متغيرة وغير ثابتة الإحصائيات (`Non-stationary Environment`)، أنهي قدرة بتسمح للشبكة إنها تعيد ضبط أوزانها (`Synaptic Weights`) في الوقت الحقيقي (`Real-Time`) لمواكبة التغيرات دي.",
        summary: "القدرة المسؤولة عن تعديل الأوزان لمواكبة تغير البيئة المحيطة هي التكيّف (`Adaptivity`)، واللي بتسمح بإعادة التدريب للتغيرات البسيطة أو بتعديل الأوزان لحظياً (`Real-Time`) في البيئات المتغيرة (`Non-stationary Environments`).",
        details: [
          "الثلاث خصائص وقدرات أساسية في `Slide 31` هي: (1) اللاخطية (`Nonlinearity`)، (2) ربط الدخل بالخرج (`Input-Output Mapping`)، و (3) التكيّف (`Adaptivity`).",
          "ميزة الـ `Adaptivity` بتشتغل بمستويين حسب سرعة تغير البيئة: لو التغييرات بسيطة أو بطيئة بنقدر نعمل إعادة تدريب سهلة (`Retraining`)؛ ولو البيئة متغيرة باستمرار (`Non-stationary`) زي إشارات الرادار أو أسعار البورصة أو تآكل مستشعرات الروبوت، بنصمم الشبكة بحيث تعدّل أوزانها لحظياً (`Real-Time`).",
          "تخيّل إنك سايق عربية وفجأة الدنيا مطرت والأرض بقت زحلقة: مخك بيتكيّف فوراً ويغير طريقة ضغطك على الفرامل؛ الـ `Adaptivity` هي بالظبط نفس القدرة دي في الشبكات العصبية.",
          "كلمة السر في الامتحان: أول ما تلمح في السؤال `Non-stationary environment` أو `Changing environment` أو `Real-time weight update`، على طول افتكر `Adaptivity`."
        ],
        whyOthersWrong: "• الاختيار (A): `Nonlinearity` معناها إن الشبكة المكونة من خلايا غير خطية بتكون نفسها غير خطية عشان تتعلم علاقات معقدة، ومش هي المسؤولة عن مواكبة تغير البيئة لحظياً.\n• الاختيار (C): `Orthogonality` مصطلح رياضي معناه التعامد بين المتجهات، ولم يُذكر ضمن قدرات الشبكات العصبية في المحاضرة.\n• الاختيار (D): `Static memorization` (الحفظ الثابت) ده عكس المطلوب تماماً! الحفظ الثابت بيفشل فوراً لما ظروف البيئة تتغير."
      }
    },
    {
      num: 11,
      questionEn: "Which of the following is NOT one of the six problems commonly solved with neural networks listed in Lecture 4?",
      options: {
        A: "Regression and Classification",
        B: "Pattern Recognition and Prediction",
        C: "Optimization and Clustering",
        D: "File Compression via Zip archiving"
      },
      answer: "D",
      hintAr: {
        questionExplain: "السؤال بصيغة النفي (`NOT`) وبيختبر قائمة الست مسائل الشائعة اللي بتتحل بالشبكات العصبية في المحاضرة الرابعة (`Slide 32`): ثلاثة من الاختيارات بتحتوي على مسائل مذكورة فعلاً في القائمة، واختيار واحد بس بيذكر مهمة تقليدية مش ضمن الست مسائل دول.",
        conceptClue: "استرجع الست مسائل الشهيرة في `Slide 32` كأزواج متكاملة: (1) الانحدار والتصنيف (`Regression`, `Classification`)، (2) التعرف على الأنماط والتنبؤ (`Pattern Recognition`, `Prediction`)، (3) التحسين والتجميع (`Optimization`, `Clustering`). استبعد كل اختيار فيه مسائل من القائمة دي، وهيتبقى لك المهمة الدخيلة بوضوح.",
        watchOut: "انتبه لكلمة `NOT` المكتوبة بحروف كبيرة في السؤال! طلاب كتير بيقروا أول اختيار ويلاقوه صح في السلايد فيختاروه فوراً وينسوا إن السؤال طالب الاختيار «المستثنى»."
      },
      whyEn: "The six problems listed on Slide 32 are: Regression, Classification, Pattern recognition, Prediction, Optimization, and Clustering.",
      explanationAr: {
        questionExplain: "السؤال بيطلب منك تحدد المهمة التي «ليست» (`NOT`) ضمن قائمة المشاكل الست الشائع حلها بالشبكات العصبية في `Slide 32`. ده سؤال استبعاد مباشر بيقيس معرفتك بنطاق تطبيقات الشبكات العصبية مقابل الخوارزميات الحتمية التقليدية.",
        summary: "ضغط الملفات بأرشفة `Zip` (`File Compression via Zip archiving`) ليس ضمن المسائل الست المذكورة في `Slide 32`، لأن الست مسائل هي: `Regression`، `Classification`، `Pattern Recognition`، `Prediction`، `Optimization`، و `Clustering`.",
        details: [
          "راجع الست مسائل ومعنى كل واحدة منها كما وردت في `Slide 32`: `Regression` لتقريب دالة غير معروفة، و `Classification` لتصنيف البيانات لفئات محددة.",
          "`Pattern Recognition` للتعرف على الأنماط (زي الوجوه والحروف)، و `Prediction` للتنبؤ بقيم مستقبلية (زي الطقس أو الأسهم).",
          "`Optimization` لإيجاد أفضل حل لمشكلة قيود، و `Clustering` لتجميع البيانات المتشابهة في مجموعات بدون تصنيف مسبق.",
          "أما ضغط الملفات بصيغة `Zip` فبيعتمد على خوارزميات ضغط غير فاقدة وحتمية (`Lossless Deterministic Compression`) زي `LZ77` و `Huffman Coding` لازم ترجع كل `bit` زي ما كان بنسبة `100%`، بعكس طبيعة الشبكات العصبية التقريبية والاحتمالية."
        ],
        whyOthersWrong: "• الاختيار (A): غلط لأنه يحتوي على `Regression` و `Classification`، ودول أول مسألتين مذكورين نصياً في `Slide 32`.\n• الاختيار (B): غلط لأنه يحتوي على `Pattern Recognition` و `Prediction`، ودول مسألتين أساسيتين في قائمة المحاضرة.\n• الاختيار (C): غلط لأنه يحتوي على `Optimization` و `Clustering`، ودول آخر مسألتين في القائمة السداسية بـ `Slide 32`."
      }
    },
    {
      num: 12,
      questionEn: "Hidden layers in an ANN are also known by which alternative names?",
      options: {
        A: "Source layers or external layers",
        B: "Intermediate layers or invisible layers",
        C: "Output layers or target layers",
        D: "Bias layers or weight layers"
      },
      answer: "B",
      hintAr: {
        questionExplain: "السؤال بيسأل عن الأسماء البديلة (`Alternative Names`) اللي أطلقتها المحاضرة الرابعة (`Slide 34`) على الطبقات المخفية (`Hidden Layers`) في الشبكة العصبية الاصطناعية (`ANN`).",
        conceptClue: "فكّر في مكان ودور الطبقات المخفية جوه المعمارية: هي بتقع «في النص» بين طبقة الإدخال وطبقة الإخراج، وكمان المستخدم اللي بره الشبكة ما بيشوفش مخرجاتها مباشرة (بتشتغل في الخفاء جوه الصندوق الأسود). دوّر على الاختيار اللي بيترجم المعنيين دول: «وسيط» و «غير مرئي».",
        watchOut: "ما تتلخبطش بين مسميات طبقة الدخل (`Source nodes / External`) أو طبقة الخرج (`Target / Output`) وبين الطبقات اللي في الوسط؛ السؤال بيسأل عن الـ `Hidden Layers` فقط."
      },
      whyEn: "Slide 34 explicitly titles them: 'Hidden, intermediate, or invisible layers' — responsible for extracting patterns and internal processing.",
      explanationAr: {
        questionExplain: "السؤال بيختبر المصطلحات المرادفة للطـبقات المخفية (`Hidden Layers`) في معمارية الشبكات العصبية كما وردت نصياً في `Slide 34`، عشان ما تتلخبطش لو الدكتور استخدم أي اسم بديل منهم في الامتحان.",
        summary: "الطبقات المخفية (`Hidden Layers`) بتُعرف أيضاً باسم الطبقات الوسيطة (`Intermediate Layers`) أو الطبقات غير المرئية (`Invisible Layers`)، وهي المسؤولة عن استخراج الأنماط وتنفيذ معظم عمليات المعالجة الداخلية في الشبكة.",
        details: [
          "أي شبكة عصبية متعددة الطبقات بتتكون من `3` أنواع أساسية من الطبقات (`Slide 34`): طبقة الإدخال (`Input Layer`)، والطبقات المخفية (`Hidden Layers`)، وطبقة الإخراج (`Output Layer`).",
          "سمّيناها `Intermediate Layers` لأنها بتتوسط الطريق بين الدخل والخرج، وسمّيناها `Invisible Layers` أو `Hidden Layers` لأن العالم الخارجي ما بيتعاملش معاها بشكل مباشر — المستخدم بيدي الـ `Input` ويستلم الـ `Output` بس.",
          "الوظيفة الجوهرية للطبقات دي هي استخراج الخصائص والأنماط (`Extract Patterns`) بشكل هرمي تدريجي (`Slide 17`): الطبقة المخفية الأولى بتلقط الحواف (`Edges`)، والتانية بتجمع الحواف لأجزاء، والتالتة بتكوّن نماذج كاملة للأجسام.",
          "ملحوظة امتحان مهمة من `Slide 34`: مدخلات الـ `Input Layer` عادةً بيتم تطبيعها (`Normalized`) عشان تكون مناسبة لمدى قيم دوال التنشيط."
        ],
        whyOthersWrong: "• الاختيار (A): غلط لأن `Source` و `External` دي أوصاف تخص طبقة الإدخال (`Input Layer`) اللي بتستقبل البيانات من البيئة الخارجية.\n• الاختيار (C): غلط لأن `Output` و `Target` دي مسميات الطبقة الأخيرة المسؤولة عن إظهار النتيجة النهائية ومش الطبقات المخفية.\n• الاختيار (D): غلط لأن `Bias` و `Weights` هي معاملات (`Parameters`) موجودة عند كل خلية عصبية ومش أسماء بديلة للطبقات المخفية."
      }
    },
    {
      num: 13,
      questionEn: "What are the three basic elements of an Artificial Neuron model?",
      options: {
        A: "Input layer, Hidden layer, Output layer",
        B: "Synapses (weights), Adder (linear combiner), Activation (squashing) function",
        C: "Dataset, Optimizer, Evaluation",
        D: "Receptors, Brain, Effectors"
      },
      answer: "B",
      hintAr: {
        questionExplain: "السؤال بيسأل عن الثلاث عناصر الأساسية (`Three Basic Elements`) اللي بيتكون منها نموذج الخلية العصبية الاصطناعية الواحدة (`Artificial Neuron Model`) كما اتشرح في المحاضرة الرابعة (`Slide 35`).",
        conceptClue: "ارسم في خيالك نموذج الخلية العصبية الواحدة من الشمال لليمين (`Slide 35`): أولاً فيه روابط ليها أوزان بتضرب المدخلات، ثانياً فيه دائرة الجمع (`Σ`) اللي بتجمع كل المدخلات الموزونة مع بعض خطياً، وثالثاً فيه الدالة اللي بتحدد وتقيّد مدى الخرج النهائي. طابق الثلاث خطوات دول مع الاختيارات!",
        watchOut: "فخ كبير جداً بيقع فيه الطلبة: الخلط بين مكونات «الخلية الواحدة» وبين مكونات «الشبكة كلها» (طبقات الدخل والمخفية والخرج) أو مراحل «الجهاز العصبي البشري»! اقرأ السؤال تاني وتأكد إنه بيسأل عن `Artificial Neuron` مفرد."
      },
      whyEn: "Slide 35: (1) A set of synapses/connecting links, (2) an adder (linear combiner), and (3) an activation (squashing) function.",
      explanationAr: {
        questionExplain: "السؤال بيختبر معرفتك بالمكونات الثلاثة الأساسية لنموذج الخلية العصبية الاصطناعية الواحدة (`Artificial Neuron Model`, `Slide 35`) وتمييزها بدقة عن طبقات الشبكة الكاملة أو مراحل الجهاز العصبي البشري.",
        summary: "العناصر الثلاثة الأساسية في نموذج الخلية العصبية الاصطناعية هي: (1) التشابكات أو الروابط الموزونة (`Synapses / Weights`)، و (2) الجامع الخطي (`Adder / Linear Combiner`)، و (3) دالة التنشيط أو الكبس (`Activation / Squashing Function`).",
        details: [
          "العنصر الأول — الروابط الموزونة (`Synapses / Connecting Links`): كل مدخل `xⱼ` بيمر عبر رابط له وزن `wₖⱼ` يحدد قوة وتأثير المدخل ده (موجب لو محفّز، سالب لو مثبّط).",
          "العنصر الثاني — الجامع (`Adder` أو `Linear Combiner`): بيجمع كل الإشارات بعد ضربها في أوزانها لإنتاج المجموع الموزون `uₖ = Σ wₖⱼ xⱼ` (ومعه الـ `Bias bₖ` لو موجود لإعطاء `vₖ = uₖ + bₖ`).",
          "العنصر الثالث — دالة التنشيط (`Activation Function` أو `Squashing Function`): بتاخد القيمة الناتجة وتضغطها (`Squash`) داخل نطاق محدود ومناسب (زي `[0, 1]` أو `[−1, +1]`) عشان تطلع الخرج النهائي `yₖ = φ(vₖ)`.",
          "احفظ الفرق الثلاثي ده للامتحان عشان ما تتلخبطش أبداً: `Nervous System` = (`Receptors, Brain, Effectors`) | `ANN Layers` = (`Input, Hidden, Output`) | `Single Neuron` = (`Synapses, Adder, Activation`)."
        ],
        whyOthersWrong: "• الاختيار (A): غلط لأن `Input, Hidden, Output layers` دي طبقات الشبكة العصبية الكاملة (`Network Architecture`) ومش العناصر الداخلية للخلية الواحدة.\n• الاختيار (C): غلط لأن `Dataset, Optimizer, Evaluation` دي خطوات ومكونات سير عمل التدريب في التعلم الآلي ومش المكونات الرياضية للخلية.\n• الاختيار (D): غلط لأن `Receptors, Brain, Effectors` هي المراحل الثلاثة للجهاز العصبي البشري (`Human Nervous System`) مش نموذج الخلية الاصطناعية."
      }
    },
    {
      num: 14,
      questionEn: "In the mathematical notation wₖᵢ of a neuron model, what does the subscript kᵢ refer to?",
      options: {
        A: "The weight from unit k to unit i",
        B: "The weight from unit i to unit k",
        C: "The bias of unit i",
        D: "The output of unit k multiplied by unit i"
      },
      answer: "B",
      hintAr: {
        questionExplain: "السؤال بيسأل عن اصطلاح الترميز الرياضي (`Mathematical Notation`) المستخدم في المحاضرة الرابعة (`Slide 36`) للوزن `wₖᵢ`: الرمزين السفليين `k` و `i` بيشيروا لاتجاه الوزن من أنهي وحدة لأي وحدة؟",
        conceptClue: "افتكر معادلة الخلية رقم `k` في المحاضرة: `uₖ = Σ wₖⱼ xⱼ`. لاحظ إن الحرف الأول `k` ثابت لأنه بيعبّر عن رقم الخلية اللي إحنا بنحسب عندها (الوجهة/المستقبِل)، بينما الحرف التاني بيتغير مع رقم المدخل اللي جاي منه الإشارة (المصدر). طبق القاعدة دي (`Destination` الأول ثم `Source`) على `wₖᵢ`!",
        watchOut: "ده أشهر فخ في مسائل الشبكات العصبية! الناس بتقرأ من الشمال لليمين فبتفتكر `wₖᵢ` معناها «من `k` إلى `i`»، لكن في ترميز هايكين (`Slide 36`) القاعدة معكوسة: الحرف الأول هو الوجهة (`To`) والتاني هو المصدر (`From`)."
      },
      whyEn: "Slide 36 explicitly notes: 'Note that wₖᵢ refers to the weight from unit i to unit k' (destination first, source second!).",
      explanationAr: {
        questionExplain: "السؤال بيختبر انتباهك لملحوظة الترميز المهمة جداً في `Slide 36`: في النموذج الرياضي للخلية العصبية، الرمز `wₖᵢ` بيمثّل وزن الاتصال بين وحدتين `i` و `k` — السؤال عايز يتأكد إنك عارف مين فيهم نقطة البداية (`Source`) ومين نقطة الوصول (`Destination`).",
        summary: "حسب اصطلاح `Slide 36`، الرمز `wₖᵢ` يشير إلى الوزن القادم من الوحدة `i` إلى الوحدة `k` (`From unit i to unit k`)، يعني بنكتب رقم الخلية المستقبِلة (`k`) أولاً، ثم رقم المدخل أو الخلية المصدر (`i`) ثانياً.",
        details: [
          "السبب الهندسي للترتيب ده يبان فوراً في صيغة المصفوفات (`Matrix Multiplication`): لما نكتب `v = W · X`، الصف رقم `k` في المصفوفة `W` بيحتوي على `[wₖ₁, wₖ₂, ..., wₖₙ]` عشان يتضرب في متجه المدخلات `[x₁, x₂, ..., xₙ]ᵀ` ويطلع ناتج الخلية `k`.",
          "لو طبقناها بمثال ملموس: الوزن `w₃₁` معناه الوزن الواصل من المدخل الأول `x₁` إلى الخلية العصبية رقم `3`، والوزن `wₖ₂` معناه الوزن الواصل من المدخل التاني `x₂` إلى الخلية `k`.",
          "طريقة سريعة لحفظها في الامتحان: اقرأ `wₖᵢ` بالعربي من اليمين للشمال أو افتكر جملة «رايح لـ `k` وجاي من `i`» (`To k, From i`) — الوجهة أولاً ثم المصدر!",
          "الترميز ده مش بس في المحاضرة الرابعة، ده مستمر معاك في المحاضرة الخامسة (`Slide 28`) في مصفوفة أوزان الشبكة ذات الطبقة الواحدة `O = F(W · X)`."
        ],
        whyOthersWrong: "• الاختيار (A): ده الفخ الأول في الامتحان! عكس الاتجاه وافتكر `wₖᵢ` معناها من `k` إلى `i`، وده عكس التنبيه الصريح في `Slide 36`.\n• الاختيار (C): غلط لأن الـ `Bias` بيتكتب بالرمز `bₖ` (أو `wₖ₀`) ومش `wₖᵢ`.\n• الاختيار (D): غلط لأن `wₖᵢ` هو معامل وزن (`Weight`) بين وحدتين، مش حاصل ضرب مخرج وحدة في وحدة أخرى."
      }
    },
    {
      num: 15,
      questionEn: "What geometric effect does adding a bias bₖ have on the graph of induced local field vₖ versus linear combiner output uₖ?",
      options: {
        A: "It forces the line to always pass through the origin (0, 0)",
        B: "It applies an affine transformation so the line no longer passes through the origin",
        C: "It turns the line into a circle",
        D: "It sets all weights to zero"
      },
      answer: "B",
      hintAr: {
        questionExplain: "السؤال بيسأل عن التأثير الهندسي (`Geometric Effect`) لإضافة قيمة الانحياز (`Bias bₖ`) على الرسم البياني للعلاقة بين المجال الموضعي المستحث (`Induced Local Field vₖ`) ومخرج الجامع الخطي (`Linear Combiner Output uₖ`)، حيث `vₖ = uₖ + bₖ`.",
        conceptClue: "تخيّل معادلة خط مستقيم بسيطة في الهندسة التحليلية: بدون انحياز المعادلة هي `vₖ = uₖ` (خط ميله `1` بيمر بنقطة الأصل `(0, 0)`). لما نضيف ثابت غير صفري فتصبح `vₖ = uₖ + bₖ`، إيه اللي بيتغير في مكان الخط على المحور الرأسي؟ هل لسه بيمر بنقطة الأصل، وإيه اسم التحويل الرياضي `y = x + c`؟",
        watchOut: "انتبه إن الـ `Bias` ممكن يكون موجب (يزيح الخط لأعلى) أو سالب (يزيحه لأسفل)، لكن في الحالتين هو ما بيغيرش شكل الخط لدايرة ولا بيصفّر الأوزان — هو بيعمل إزاحة (`Shift`) بس."
      },
      whyEn: "Slide 39–40: Bias applies an affine transformation (vₖ = uₖ + bₖ), shifting the line up (bₖ > 0) or down (bₖ < 0) so it no longer passes through the origin.",
      explanationAr: {
        questionExplain: "السؤال بيختبر فهمك الهندسي والرياضي لدور الانحياز (`Bias bₖ`) كما اتشرح في `Slides 39–40`: لما نرسم `vₖ` على المحور الرأسي مقابل `uₖ` على المحور الأفقي في المعادلة `vₖ = uₖ + bₖ`، إيه التأثير اللي بيحصل على شكل وموضع الخط المستقيم.",
        summary: "إضافة الانحياز `bₖ` بتطبّق تحويلاً أفينياً (`Affine Transformation`) على ناتج الجامع الخطي `uₖ` بحيث يزاح الخط المستقيم لأعلى (لو `bₖ > 0`) أو لأسفل (لو `bₖ < 0`)، وبالتالي الخط لم يعد يمر بنقطة الأصل `(0, 0)`.",
        details: [
          "بدون `Bias` (يعني `bₖ = 0`)، العلاقة `vₖ = uₖ` بتكون خطية بحتة (`Linear Transformation`) والخط المستقيم مجبر يمر بنقطة الأصل `(0, 0)`، وده بيقيّد قدرة الشبكة على فصل البيانات أو ملاءمتها.",
          "عند إضافة `bₖ ≠ 0`، بتتحول العلاقة إلى `vₖ = uₖ + bₖ`، وهو ما يُعرف رياضياً بـ `Affine Transformation`: الميل يفضل ثابت بيساوي `1`، لكن نقطة التقاطع مع المحور الرأسي (`y-intercept`) بتتحرك من `0` إلى `bₖ`.",
          "وظيفياً، الـ `Bias` بيشتغل كأنه عتبة قابلة للتعلم (`Learnable Threshold`) بتحدد مدى سهولة أو صعوبة تنشيط الخلية، وبتساعد أوزان الشبكة إنها تتقارب (`Converge`) لحل مقبول أثناء التدريب.",
          "تخيّل إنك بترسم خط فاصل بين نقطتين على ورقة، بس مسمار مثبّت المسطرة عند نقطة الأصل `(0, 0)` — مش هتعرف تفصل كل الحالات! الـ `Bias` بيشيل المسمار ده ويسمح للخط يتحرك بحرية لفوق وتحت."
        ],
        whyOthersWrong: "• الاختيار (A): غلط لأنه عكس الحقيقة تماماً — المرور بنقطة الأصل `(0, 0)` بيحصل بس في غياب الـ `Bias` (`bₖ = 0`)، وإضافة `bₖ` هي اللي بتحرر الخط من نقطة الأصل.\n• الاختيار (C): غلط لأن إضافة ثابت لمعادلة خطية بتسيبها خط مستقيم مزاح (`Shifted Line`) ومش بتحوله أبداً لدايرة (`Circle`).\n• الاختيار (D): غلط لأن الـ `Bias` قيمة إضافية مستقلة بتُجمع على `uₖ` ومالهاش أي علاقة بتصفير باقي الأوزان."
      }
    },
    {
      num: 16,
      questionEn: "How can the bias bₖ be formulated as an extra input in the vector-matrix equation vₖ = WᵀX?",
      options: {
        A: "Set x₀ = 0 and wₖ₀ = 1",
        B: "Set x₀ = +1 and wₖ₀ = bₖ, then sum from j = 0 to n",
        C: "Multiply all inputs by bₖ",
        D: "Drop bₖ from the equation completely"
      },
      answer: "B",
      hintAr: {
        questionExplain: "السؤال بيسأل عن الحيلة الرياضية الشهيرة في `Slides 41–42` لدمج الانحياز (`Bias bₖ`) داخل معادلة الضرب القياسي للمتجهات والمصفوفات `vₖ = WᵀX` كأنه مدخل إضافي (`Extra Input`) عشان نكتب المعادلة كمجموع واحد موحد بدون حد `+ bₖ` منفصل.",
        conceptClue: "إحنا عندنا `vₖ = bₖ + wₖ₁ x₁ + ... + wₖₙ xₙ` وعايزين نخلي الحد الأول `bₖ` يأخذ نفس شكل باقي الحدود `wₖ₀ · x₀`. اسأل نفسك ببساطة: لو اعتبرنا الوزن الجديد `wₖ₀` بيمثل `bₖ`، لازم قيمة المدخل الإضافي الثابت `x₀` تكون كام عشان حاصل الضرب `wₖ₀ · x₀` يطلع دايماً بيساوي `bₖ` بدون أي تغيير؟",
        watchOut: "انتبه لفخ الصفر! لو حطيت المدخل الإضافي بيساوي `0`، أي وزن هتضربه في `0` هيطير ويبقى `0` ويختفي الـ `Bias` تماماً من المعادلة!"
      },
      whyEn: "Slide 41: A bias unit always has input value x₀ = +1 and weight wₖ₀ = bₖ, allowing vₖ = Σⱼ₌₀ⁿ wₖⱼxⱼ = WᵀX.",
      explanationAr: {
        questionExplain: "السؤال بيختبر فهمك لصياغة الـ `Bias` كمدخل إضافي في الصيغة المتجهية المصفوفية (`Vector-Matrix Formulation`, `Slides 41–42`): إزاي بنضم `+ bₖ` جوه صيغة الضرب الداخلي `vₖ = WᵀX` عشان نبسّط الحسابات والبرمجة.",
        summary: "بندمج الـ `Bias bₖ` كمدخل إضافي عن طريق تثبيت مدخل وهمي قيمته دايماً `x₀ = +1` وتعيين وزنه `wₖ₀ = bₖ`، وبكده يبدأ الجمع من `j = 0` إلى `n` وتُكتب المعادلة كلها ببساطة `vₖ = Σⱼ₌₀ⁿ wₖⱼ xⱼ = WᵀX`.",
        details: [
          "تحقق بالرياضة المباشرة: الحد الأول في المجموع الجديد عند `j = 0` هو `wₖ₀ · x₀ = bₖ · (+1) = bₖ`، ولما نجمع عليه باقي الحدود من `j = 1` إلى `n` نرجع لنفس المعادلة الأصلية `vₖ = bₖ + Σⱼ₌₁ⁿ wₖⱼ xⱼ` بالظبط.",
          "بالشكل ده متجه المدخلات بيبقى `X = [+1, x₁, x₂, ..., xₙ]ᵀ` ومتجه الأوزان بيبقى `W = [bₖ, wₖ₁, wₖ₂, ..., wₖₙ]ᵀ`، ويبقى حساب `vₖ` مجرد عملية `Dot Product` واحدة هي `WᵀX`.",
          "الميزة العملية الكبيرة للحيلة دي في التدريب إن خوارزمية التعلم بتعدّل الـ `Bias` (`wₖ₀`) بنفس قاعدة تحديث باقي الأوزان بالظبط بدون ما نكتب كود أو معادلة تحديث منفصلة للـ `Bias`.",
          "خد بالك من علامة السلايد (`Slide 41`): قيمة `x₀` دايماً `+1` (ثابتة لا تتغير بتغير العينة)، بينما `wₖ₀ = bₖ` هو القيمة القابلة للتعلم اللي ممكن تبقى موجبة أو سالبة أو صفر."
        ],
        whyOthersWrong: "• الاختيار (A): غلط فادح لأن لو `x₀ = 0` و `wₖ₀ = 1` فحاصل ضربهم `0 × 1 = 0`، يعني لغينا الـ `Bias` ومسحنا قيمته `bₖ` تماماً!\n• الاختيار (C): غلط لأن ضرب كل المدخلات في `bₖ` بيغيّر الميل (`Scaling`) مش بيعمل إزاحة (`Adding bₖ`)، وده بيغيّر المعادلة لمعادلة تانية خالص.\n• الاختيار (D): غلط لأن حذف `bₖ` تماماً بيفقد الشبكة ميزة الـ `Affine Transformation` ويجبرها تمر بنقطة الأصل."
      }
    },
    {
      num: 17,
      questionEn: "A single neuron receives inputs X = (3, 1, 0, −2) with weights W = (0.3, −0.1, 2.1, −1.1). What are its net input uₖ and its neuron output?",
      options: {
        A: "uₖ = 3; output cannot be determined because the transfer (activation) function is not specified",
        B: "uₖ = 3; output is always 3",
        C: "uₖ = −1.4; output is 0",
        D: "uₖ = 0; output is 1"
      },
      answer: "A",
      hintAr: {
        questionExplain: "مسألة حسابية ومفاهيمية شهيرة من `Slides 43–44`: خلية عصبية واحدة بتستقبل متجه المدخلات `X = (3, 1, 0, −2)` ولها متجه الأوزان `W = (0.3, −0.1, 2.1, −1.1)`. المطلوب حاجتين: حساب المدخل الصافي (`Net Input uₖ`)، وتحديد خرج الخلية النهائي (`Neuron Output`).",
        conceptClue: "امشِ على خطوتين: أولاً احسب المجموع الموزون باستخدام القانون `uₖ = Σ wⱼ xⱼ = w₁x₁ + w₂x₂ + w₃x₃ + w₄x₄` بضرب كل مدخل في وزنه المقابل وجمع النواتج الأربعة مع التركيز التام في الإشارات. ثانياً، عشان تحسب خرج الخلية `yₖ = φ(uₖ)` محتاج تعوّض بالـ `uₖ` جوه دالة التنشيط `φ(·)` — ارجع لنص السؤال ودور: هل السؤال حدّدلك أنهي دالة تنشيط تستخدمها؟",
        watchOut: "فيه فخين في السؤال ده! الفخ الأول في الإشارة عند ضرب الحد الرابع (`−2` في `−1.1` = سالب في سالب يعطي موجب!). والفخ التاني إنك تفترض من دماغك إن دالة التنشيط خطية أو `Step` رغم إن السؤال ما ذكرهاش!"
      },
      whyEn: "Slide 43–44: uₖ = 3(0.3) + 1(−0.1) + 0(2.1) + (−2)(−1.1) = 0.9 − 0.1 + 0 + 2.2 = 3. The output cannot be determined without knowing the activation function.",
      explanationAr: {
        questionExplain: "السؤال بينقل نص مسألة المحاضرة الرابعة (`Slides 43–44`): مدينا متجه مدخلات `X = (3, 1, 0, −2)` ومتجه أوزان `W = (0.3, −0.1, 2.1, −1.1)` لخلية عصبية واحدة بدون ذكر دالة تنشيط (`Transfer / Activation Function`)، وطالب نحسب المدخل الصافي `uₖ` وخرج الخلية النهائي.",
        summary: "المدخل الصافي `uₖ = 3` بعد الضرب والجمع السليم للإشارات، أما خرج الخلية النهائي (`Neuron Output`) فلا يمكن تحديده (`Cannot be determined`) لأن السؤال لم يحدد دالة التنشيط (`Transfer / Activation Function`) المستخدمة.",
        details: [
          "الخطوة الأولى — حساب المدخل الصافي `uₖ = WᵀX` بالتعويض التفصيلي:\n`uₖ = (3)(0.3) + (1)(−0.1) + (0)(2.1) + (−2)(−1.1)`.",
          "نفك كل حد لوحده بدقة:\n`3 × 0.3 = +0.9`، و `1 × (−0.1) = −0.1`، و `0 × 2.1 = 0`، و `(−2) × (−1.1) = +2.2` (انتبه: سالب × سالب = موجب!).",
          "نجمع النواتج الأربعة: `uₖ = 0.9 − 0.1 + 0 + 2.2 = 0.8 + 2.2 = 3` بالظبط.",
          "الخطوة الثانية — خرج الخلية `yₖ = φ(uₖ) = φ(3)`: بما إن السؤال ما قالش إذا كانت `φ` هي `Linear` (فتطلع `3`) ولا `Sigmoid` (فتطلع `0.953`) ولا `Step` بعتبة `5` (فتطلع `0`)، إذن مستحيل نحدد `yₖ` بدون معرفة دالة التنشيط! وده بالظبط الدرس الذهبي في `Slide 44`."
        ],
        whyOthersWrong: "• الاختيار (B): غلط لأنه حسب `uₖ = 3` صح لكنه افترض إن الخرج «دايماً `3`» (`output is always 3`)، وده بيحصل بس لو الدالة `Identity / Linear` ومينفعش نفترضها من غير نص السؤال.\n• الاختيار (C): فخ الإشارة الشهير! الناتج `−1.4` بيطلع لو غلطت وقرأت الوزن الرابع `+1.1` بدل `−1.1` (`0.9 − 0.1 − 2.2 = −1.4`)، وكمان افترض إن الخرج `0` بدون دالة.\n• الاختيار (D): غلط حسابياً في `uₖ` (المجموع `3` مش `0`)، وغلط مفاهيمياً في تخمين الخرج بـ `1`."
      }
    },
    {
      num: 18,
      questionEn: "Which two single-layer feedforward networks are paired with Hebb's rule and the Delta rule respectively?",
      options: {
        A: "MLP and RBF",
        B: "Perceptron (Hebb's rule) and ADALINE (Delta rule)",
        C: "Hopfield and Boltzmann Machine",
        D: "RNN and Transformer"
      },
      answer: "B",
      hintAr: {
        questionExplain: "السؤال بيسأل عن تصنيف الشبكات الأمامية أحادية الطبقة (`Single-Layer Feedforward Networks`) المذكور في `Slide 51`: إيه هما أشهر شبكتين من النوع ده، والمقترنين على الترتيب بقاعدة هيب (`Hebb's Rule`) وقاعدة دلتا (`Delta Rule`)؟",
        conceptClue: "استخدم استراتيجية الاستبعاد الذكي: السؤال محدد بشرطين — الشبكتين لازم يكونوا «أمامية» (`Feedforward`) و «أحادية الطبقة» (`Single-Layer`). استبعد فوراً أي شبكات متعددة الطبقات (زي اللي في اسمها `Multilayer`) أو أي شبكات متكررة (`Recurrent`) أو معماريات حديثة لم تُذكر في `Slide 51`.",
        watchOut: "ما تتلخبطش بين قائمة `Slide 51` (الشبكات أحادية الطبقة) وقائمة `Slide 52` (الشبكات متعددة الطبقات)، وركز إن الترتيب في السؤال مطلوب على التوالي (`Respectively`) مع `Hebb's rule` ثم `Delta rule`."
      },
      whyEn: "Slide 51: Perceptron and ADALINE belong to single-layer feedforward architecture, trained respectively by Hebb's rule and Delta rule.",
      explanationAr: {
        questionExplain: "السؤال بيختبر ربط المعمارية بقواعد التعلم في `Slide 51` من المحاضرة الرابعة: مين هما الشبكتين الأساسيتين التابعتين لمعمارية `Single-Layer Feedforward`، وأنهي واحدة بتتدرّب بـ `Hebb's Rule` وأنهي واحدة بتتدرّب بـ `Delta Rule`.",
        summary: "حسب `Slide 51`، أشهر شبكتين في معمارية `Single-Layer Feedforward` هما الـ `Perceptron` (المقترنة بـ `Hebb's Rule`) والـ `ADALINE` (المقترنة بـ `Delta Rule`).",
        details: [
          "الـ `Perceptron` (البيرسبترون) هي أول وأبسط شبكة أمامية بطبقة حسابية واحدة لتصنيف البيانات القابلة للفصل خطياً، وقد ارتبطت في `Slide 51` بقاعدة `Hebb's Rule`.",
          "الـ `ADALINE` (اختصار `Adaptive Linear Neuron`) هي أيضاً شبكة أمامية أحادية الطبقة، لكنها بتستخدم قاعدة دلتا (`Delta Rule` أو `Widrow-Hoff / LMS`) لتقليل الخطأ التربيعي بين الناتج الخطي والهدف.",
          "احفظ جدول المقارنة السريع بين `Slide 51` و `Slide 52` للامتحان:\n`Single-Layer Feedforward` ← `Perceptron (Hebb's rule)` + `ADALINE (Delta rule)`.\n`Multiple-Layer Feedforward` ← `MLP (Generalized delta rule)` + `RBF (Competitive/Delta rule)`.",
          "لاحظ التدرج المنطقي في أسماء القواعد: في الطبقة الواحدة استخدمنا `Delta Rule`، ولما بقينا طبقات متعددة (`MLP`) عمّمناها فبقت `Generalized Delta Rule`!"
        ],
        whyOthersWrong: "• الاختيار (A): غلط لأن `MLP` و `RBF` هما شبكات أمامية «متعددة الطبقات» (`Multiple-Layer Feedforward`, `Slide 52`) ومش أحادية الطبقة.\n• الاختيار (C): غلط لأن `Hopfield` و `Boltzmann Machine` دي شبكات متكررة فيها تغذية راجعة (`Recurrent Networks`) ومش `Feedforward`.\n• الاختيار (D): غلط لأن `RNN` شبكة متكررة و `Transformer` معمارية عميقة حديثة مش ضمن شبكات الطبقة الواحدة المذكورة في `Slide 51`."
      }
    },
    {
      num: 19,
      questionEn: "Which networks use Multiple-Layer Feedforward Architecture, and what are their respective learning rules?",
      options: {
        A: "Perceptron (Hebb's rule) and ADALINE (Delta rule)",
        B: "Multilayer Perceptron (generalized delta rule) and Radial Basis Function (competitive/delta rule)",
        C: "Hopfield (unsupervised) and Elman (recurrent)",
        D: "Linear Regression and k-NN"
      },
      answer: "B",
      hintAr: {
        questionExplain: "السؤال بيسأل عن الشق التاني من تصنيف الشبكات الأمامية في المحاضرة الرابعة (`Slide 52`): أنهي شبكات عصبية بتتبع معمارية الشبكات الأمامية متعددة الطبقات (`Multiple-Layer Feedforward Architecture`)، وإيه هي قواعد التعلم (`Learning Rules`) الخاصة بكل واحدة منهم؟",
        conceptClue: "بص على شرط السؤال: شبكات أمامية «متعددة الطبقات» (`Multiple-Layer Feedforward`) في `Slide 52`، يعني فيها طبقة مخفية واحدة على الأقل. فكّر في الشبكتين المشهورتين في السلايد ده: واحدة بتوسّع البيرسبترون لطبقات متعددة وتستخدم النسخة المعمّمة من قاعدة دلتا، والتانية بتعتمد على دوال شعاعية في طبقتها المخفية. استبعد شبكات الطبقة الواحدة والشبكات الراجعة وخوارزميات التعلم الآلي الكلاسيكية.",
        watchOut: "الفخ المباشر هنا هو الخلط بينها وبين `Perceptron` و `ADALINE` (دول `Single-Layer` في `Slide 51`) — تأكد إنك بتختار زوج الطبقات المتعددة ومعاه قواعد تعلمه الصحيحة."
      },
      whyEn: "Slide 52: MLP uses the generalized delta rule and RBF uses the competitive/delta rule.",
      explanationAr: {
        questionExplain: "السؤال بيختبر حفظك الدقيق لـ `Slide 52` في المحاضرة الرابعة: مين الشبكتين الرئيسيتين اللي بيمثلوا معمارية `Multiple-Layer Feedforward`، وما هي خوارزمية أو قاعدة التعلم المرتبطة بكل واحدة منهما.",
        summary: "الشبكات الرئيسية في معمارية `Multiple-Layer Feedforward` (`Slide 52`) هي البيرسبترون متعدد الطبقات `Multilayer Perceptron (MLP)` بقاعدة `Generalized Delta Rule`، وشبكة الدوال الشعاعية `Radial Basis Function (RBF)` بقاعدة `Competitive / Delta Rule`.",
        details: [
          "شبكة `MLP` بتضيف طبقة مخفية واحدة أو أكتر بين الإدخال والإخراج عشان تحل مشاكل غير قابلة للفصل خطياً (زي مسألة `XOR`)، وبتدرب بـ `Generalized Delta Rule` (اللي هي أساس خوارزمية `Backpropagation`).",
          "شبكة `RBF` (`Radial Basis Function`) بتتكون من طبقة مخفية بتستخدم دوال شعاعية (غالباً `Gaussian`) وطبقة إخراج خطية، وبتتدرّب بمزيج من التعلم التنافسي وقاعدة دلتا (`Competitive / Delta Rule`).",
          "الفرق الجوهري بين `Single-Layer` (`Slide 51`) و `Multiple-Layer` (`Slide 52`) هو وجود `Hidden Layers`، واللي خلا الشبكات الأمامية قادرة على تقريب أي دالة غير خطية معقدة.",
          "قاعدة ربط سريعة للامتحان: `Single-Layer` = (`Perceptron`, `ADALINE`) | `Multi-Layer` = (`MLP`, `RBF`) — احفظ الزوجين دول مع قواعدهم زي اسمك."
        ],
        whyOthersWrong: "• الاختيار (A): غلط لأن `Perceptron (Hebb's rule)` و `ADALINE (Delta rule)` بيتبعوا معمارية الطبقة الواحدة (`Single-Layer Feedforward`, `Slide 51`) ومش متعددة الطبقات.\n• الاختيار (C): غلط لأن `Hopfield` و `Elman` شبكات متكررة فيها حلقات تغذية راجعة (`Recurrent Networks`) وليست `Feedforward`.\n• الاختيار (D): غلط لأن `Linear Regression` و `k-NN` خوارزميات تعلم آلي تقليدية ومش معماريات شبكات عصبية متعددة الطبقات."
      }
    },
    {
      num: 20,
      questionEn: "Which statement is TRUE about Recurrent (Feedback) Neural Networks?",
      options: {
        A: "They strictly forbid feedback loops and self-feedback links",
        B: "They have at least one feedback loop, are more biologically realistic, and naturally model sequential data such as stock prices",
        C: "They must always have at least five hidden layers",
        D: "They cannot remember information from previous time steps"
      },
      answer: "B",
      hintAr: {
        questionExplain: "السؤال بيسأل: أي عبارة من العبارات الأربعة هي الصحيحة (`TRUE`) بخصوص الشبكات العصبية المتكررة أو ذات التغذية الراجعة (`Recurrent / Feedback Neural Networks`) حسب ما اتشرح في نهاية المحاضرة الرابعة (`Slides 54–56`)؟",
        conceptClue: "افتكر المعنى الحرفي لكلمة `Recurrent / Feedback`: الإشارة مش بتمشي في اتجاه واحد وبس، لكن فيه على الأقل حلقة تغذية راجعة واحدة بترجّع المخرج (أو الحالة السابقة) تاني كمدخل! ده بيخلق «ذاكرة» للخطوات السابقة، ففكّر: أنهي نوع من البيانات (متسلسلة زمنياً ولا ثابتة؟) بتتألق فيه الشبكات دي؟",
        watchOut: "خد بالك من عبارات التعميم الصارمة الغلط زي «لازم يكون فيها 5 طبقات مخفية» أو «تمنع الحلقات تماماً»؛ الشبكة المتكررة ممكن يكون فيها خلايا مخفية وممكن لأ، وميزتها الأساسية هي وجود التغذية الراجعة والذاكرة."
      },
      whyEn: "Slide 54: Recurrent networks have at least one feedback loop, may or may not have hidden neurons, can have self-feedback links, are biologically realistic, and model sequential data well.",
      explanationAr: {
        questionExplain: "السؤال بيختبر فهمك للخصائص الجوهرية للشبكات العصبية المتكررة (`Recurrent / Feedback Neural Networks`, `Slides 54–56`) وتمييزها بدقة عن الشبكات الأمامية (`Feedforward Networks`).",
        summary: "الشبكات المتكررة (`Recurrent Networks`) تحتوي على حلقة تغذية راجعة واحدة على الأقل (`At least one feedback loop`)، وهي أكثر واقعية بيولوجياً (`More biologically realistic`)، ومصممة بشكل طبيعي لنمذجة البيانات المتسلسلة (`Sequential Data`) مثل التنبؤ بأسعار الأسهم.",
        details: [
          "الشرط الفاصل بين `Feedforward` و `Recurrent` هو وجود حلقة تغذية راجعة (`Feedback Loop`) واحدة على الأقل، وممكن كمان الخلية الواحدة يكون لها تغذية راجعة ذاتية (`Self-feedback link`) بحيث مخرجها يرجع كمدخل لنفسها.",
          "في البيانات المتسلسلة زمنياً (`Sequential Data`) زي أسعار الأسهم (`Stock Prices`) أو الكلام أو النصوص، القيمة الحالية بتعتمد على القيم اللي قبلها؛ وصلة التغذية الراجعة بتاخد مخرج الخطوة السابقة وتدخله كمدخل للخطوة التالية، وبكده الشبكة بتحتفظ بذاكرة في حالتها المخفية (`Hidden State`).",
          "ميزة بيولوجية مهمة في `Slide 54`: المخ البشري نفسه مليان وصلات راجعة وتغذية عكسية بين الخلايا، فعشان كده الشبكات الـ `Recurrent` أقرب للواقع البيولوجي من الـ `Feedforward`.",
          "ملاحظة امتحان دقيقة: الشبكة المتكررة «قد تحتوي أو لا تحتوي» على خلايا مخفية (`May or may not have hidden neurons`) — يعني مش مفروض عليها عدد معين من الطبقات المخفية (مثال: شبكة `Hopfield` متكررة ومفيهاش طبقات مخفية!)."
        ],
        whyOthersWrong: "• الاختيار (A): غلط تماماً لأن منع الحلقات والتغذية الراجعة (`Strictly forbid feedback loops`) هو وصف الشبكات الأمامية (`Feedforward`) وعكس تعريف الـ `Recurrent`.\n• الاختيار (C): غلط لأن مفيش أي شرط بيفرض وجود `5` طبقات مخفية على الأقل؛ بالعكس `Slide 54` بتنص إن الشبكة المتكررة ممكن ما يكونش فيها طبقات مخفية أصلاً.\n• الاختيار (D): غلط لأنه بينفي أهم ميزة للـ `Recurrent Networks` وهي قدرتها على تذكر المعلومات من الخطوات الزمنية السابقة داخل حالتها المخفية (`Hidden State`)."
      }
    }
  ]
});
