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
          titleEn: "3. Computing Power of Neural Networks (مهم للامتحان)",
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
          titleEn: "6. Main Architectures of Artificial Neural Networks (الشبكة العصبية بتتكون من 3 أنواع أساسية من Layers):",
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
          formula: "1. Weighted Sum (Net Input):   uₖ = Σ (j=1 to n) wₖⱼ xⱼ\n2. Bias:                        vₖ = uₖ + bₖ\n3. Output Signal:               yₖ = φ(uₖ + bₖ)",
          noteAr: "معلومة مهمة: wₖᵢ معناها الـ Weight من الوحدة i إلى الوحدة k.\n• uₖ: بنضرب كل Input في الـ Weight بتاعه وبعد كده نجمع النواتج.\n• vₖ: الـ Bias قيمة بنضيفها للـ Net Input.\n• yₖ: الـ Output بنحسبه عن طريق تطبيق الـ Activation Function (φ) على مجموع الـ Net Input والـ Bias."
        },
        {
          type: "definition",
          titleEn: "9. Effect of Adding a Bias",
          textEn: "Bias:\nA value added to the net input that works as a threshold and helps the weights converge to an acceptable solution.\n\nBias as Extra Input:\n1. x₀ = +1 (always)\n2. wₖ₀ = bₖ\n→ vₖ = Σ (j=0 to n) wₖⱼ xⱼ",
          arabicPrefix: "تأثير الـ Bias:",
          arabicNote: "قيمة بنضيفها للـ Net Input، وبتشتغل كأنها Threshold، وبتساعد الأوزان توصل لحل مناسب.\n• لو Bias موجب أو سالب، ده بيغير العلاقة بين vₖ و uₖ (تطبيق Affine Transformation — Slide 39).\n• الرسم البياني لـ vₖ مقابل uₖ مش بيعدي بنقطة الأصل (Origin) بعد إضافة Bias.\n• الـ Bias ممكن يكون موجب أو سالب.\n• يعني بدل ما تضيف الـ Bias بشكل منفصل، تقدر تتعامل معاه كـ Weight (wₖ₀) مرتبط بـ Input إضافي قيمته x₀ = +1."
        },
        {
          type: "formula",
          titleEn: "10. Vector-Matrix Formulation of Single Unit",
          formula: "vₖ = netₖ = Σ (j=0 to n) wₖⱼ xⱼ = Wᵀ X",
          noteAr: "حيث: W = Vector يحتوي على الـ Weights، و X = Vector يحتوي على الـ Inputs، و Wᵀ = Transpose of the weight vector.\nالفكرة إننا بنمثّل عملية ضرب وجمع الـ Inputs والـ Weights في صورة Matrix Multiplication."
        }
      ]
    },
    {
      id: "dl4-example",
      titleEn: "11. Example – Single Neuron (مسألة موجودة في المحاضرة)",
      isSupplement: false,
      slideRef: "Week 4 · Slides 43–44",
      blocks: [
        {
          type: "example",
          titleEn: "Example – Single Neuron (من تلخيصك الأصلي)",
          badgeAr: "مسألة موجودة في المحاضرة",
          given: ["The inputs (3, 1, 0, −2) are presented to a single neuron, and its weights are (0.3, −0.1, 2.1, 1.1)."],
          required: ["What is the net input to the transfer function?", "What is the neuron output?"],
          steps: [
            { titleEn: "Step 1: Calculate the Net Input", math: "uₖ = Σ wₖⱼ xⱼ = 3(0.3) + 1(−0.1) + 0(2.1) + (−2)(1.1)\n= 0.9 − 0.1 + 0 − 2.2 = −1.4" },
            { titleEn: "Step 2: Calculate the Neuron Output", math: "The output cannot be determined because the transfer function is not specified.", noteAr: "يعني مش هنقدر نحدد الـ Output، لأن السؤال مذكرش الـ Activation Function اللي هنستخدمها!" }
          ],
          finalAnswer: "uₖ = −1.4 (حسب الوزن +1.1) | Output cannot be determined",
          noteAr: "ملحوظة مهمة جداً (من تلخيصك): السلايد المكتوب في المحاضرة بيعرض الناتج النهائي 3، لكنه فيه خطأ حسابي، لأن: 0.9 − 0.1 + 0 − 2.2 = −1.4."
        },
        {
          type: "callout",
          kind: "correction",
          titleAr: "توضيح مهم جداً من صورة Slide 43 & 44 الأصليين!",
          textEn: "On Slide 43, the fourth weight is actually −1.1 (split across two lines as '2.1, -' then '1.1' on the next line!).\nWith W = (0.3, −0.1, 2.1, −1.1):\nuₖ = 3(0.3) + 1(−0.1) + 0(2.1) + (−2)(−1.1) = 0.9 − 0.1 + 0 + 2.2 = 3 !",
          textAr: "انتبه جداً للمفاجأة دي في الامتحان! السلايد الأصلي مفهوش خطأ حسابي — الوزن الرابع كان سالب (−1.1) بس علامة السالب جت في آخر السطر الأول و 1.1 في السطر التاني فاتقرأت في النسخ كأنها +1.1! ولما تضرب (−2) × (−1.1) بتطلع +2.2 فيبقى المجموع 0.9 − 0.1 + 0 + 2.2 = 3 بالظبط (وده نفس المثال اللي الدكتور كمّل عليه في المحاضرة الخامسة Slide 10 و 19)!"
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
          titleEn: "12. Main Characteristics of Neural Network (فيه 3 خصائص أساسية بتحدد الشبكة العصبية):",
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
          titleAr: "الجزء ده كان ناقص بعد صفحة 28 من تلخيصك — مهم جداً للامتحان!",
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
      hintAr: "تسمية «الصندوق الأسود» (`Black Box`) معناها إنك بتشوف المدخلات اللي داخلة والمخرجات اللي طالعة بس، لكن إيه اللي بيحصل جوه الأوزان والطبقات المخفية؟",
      whyEn: "Slide 9 describes neural networks as a trainable black-box strategy that learns input-output relationships from training samples.",
      explanationAr: {
        summary: "تُوصف الشبكة العصبية بأنها Black box strategy لأنها نهج قابل للتدريب يطوّر العلاقة بين المدخلات والمخرجات تلقائياً من أمثلة التدريب بدون ما نكتب كل قاعدة يدوياً.",
        details: [
          "بنغذيها بـ Training samples (مدخلات ومخرجات صحيحة) وهي بتتعلم الربط بينهم."
        ],
        whyOthersWrong: "هي قابلة للتدريب ولها مدخلات ومخرجات (فـ A و D غلط)، و C غير منطقي."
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
      hintAr: "تتبّع مسار أي مؤثر في الجهاز العصبي البشري بالترتيب: الأول أعضاء الاستقبال بتلقط المؤثر، بعدين المخ/الشبكة العصبية بتعالجه، وفي الآخر العضلات أو الأعضاء المنفّذة بتقوم برد الفعل.",
      whyEn: "Receptors convert stimuli to electrical impulses → Brain perceives and makes decisions → Effectors convert impulses into responses.",
      explanationAr: {
        summary: "الجهاز العصبي البشري نظام من 3 مراحل بالترتيب: Receptors (مستقبلات تحول المؤثرات لإشارات كهربائية) ← Brain (يستقبل ويدرك ويقرر) ← Effectors (تحول الإشارات لاستجابات وأفعال).",
        details: [
          "Stimulus → Receptors → Neural net (Brain) → Effectors → Response."
        ],
        whyOthersWrong: "A عكس الترتيب (بدأ بالاستجابة)، و C أجزاء خلية مش مراحل الجهاز، و D حلقة تدريب."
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
      hintAr: "قارن بين أسلوب عمل المخ البشري والكمبيوتر الرقمي: المخ وحداته الفردية أبطأ لكنه شغال بتوازي ضخم جداً ومقاوم للأعطال، بينما الكمبيوتر التقليدي سريع جداً في التنفيذ التسلسلي.",
      whyEn: "Humans use 1% calculation and 99% understanding (faster in vision/pattern recognition), while machines are the opposite (99% calculation, 1% understanding).",
      explanationAr: {
        summary: "الإنسان يعتمد على 1% حساب و 99% فهم (وأسرع بكتير في الرؤية والتعرف على الأنماط)، أما الكمبيوتر الرقمي فالعكس تماماً: 99% حساب و 1% فهم!",
        details: [
          "وكمان المخ البشري صغير ومضغوط ويستهلك طاقة أقل بكتير من الكمبيوتر."
        ],
        whyOthersWrong: "A و C و D كلها عكس الحقائق المذكورة في Slides 11–13."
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
      hintAr: "افتكر الأرقام التقريبية لضخامة المخ البشري اللي اتذكرت في المحاضرة الرابعة: عدد الخلايا العصبية بالمليارات، وكل خلية متصلة بكام ألف خلية تانية؟",
      whyEn: "Slide 15 states approximately 100,000,000,000 (100 billion) neurons, each connected to ~10,000 other neurons.",
      explanationAr: {
        summary: "المخ البشري فيه حوالي 100 مليار خلية عصبية (100,000,000,000)، وكل خلية متصلة بحوالي 10,000 خلية أخرى!",
        details: [
          "وكل خلية لوحدها بسيطة نسبياً في التصميم، لكن القوة بتيجي من العدد الهائل والعمل بالتوازي."
        ],
        whyOthersWrong: "C عكس الرقمين، و A و D أرقام بعيدة جداً عن الحقيقة."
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
      hintAr: "اربط التشريح البيولوجي بالاصطناعي: أنهي تفرعات شجرية في الخلية العصبية البيولوجية بتستقبل الإشارات القادمة من الخلايا التانية، وإيه المقابل بتاعها في الخلية العصبية الاصطناعية؟",
      whyEn: "Dendrites receive incoming signals (Inputs); Synapses map to Weights; Cell Body maps to Adder + Activation; Axon maps to Output.",
      explanationAr: {
        summary: "الزوائد الشجرية (Dendrites) هي اللي بتستقبل الإشارات الداخلة وتقابل الـ Inputs في الخلية الاصطناعية!",
        details: [
          "احفظ التحويل الكامل: Dendrites = Inputs | Synapses = Weights | Cell body (Soma) = Σ + Activation | Axon = Output."
        ],
        whyOthersWrong: "Axon هو الـ Output مش Inputs، و Synapse هو الـ Weight مش Output، و Cell body هو المعالجة مش الأوزان."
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
      hintAr: "لاحظ معنى الكلمتين: `Excitatory` (مُحفّز/مُثير) بيزوّد فرصة إن الخلية تطلق إشارة، بينما `Inhibitory` (مُثبّط/مانع) بيقللها — اربطهم بالإشارة الموجبة والسالبة.",
      whyEn: "Excitatory signals increase the likelihood of firing (positive weight effect), while inhibitory signals decrease it (negative weight effect).",
      explanationAr: {
        summary: "المواد المنشّطة (Excitatory) بتزود احتمالية إن الخلية تطلق إشارة (تشبه الأوزان الموجبة)، بينما المثبّطة (Inhibitory) بتقلل الاحتمالية (تشبه الأوزان السالبة)، وكلهم بيتجمعوا في جسم الخلية!",
        details: [
          "لو المجموع الكلي عدّى الـ Threshold، الخلية بتطلق نبضة كهربائية عبر الـ Axon."
        ],
        whyOthersWrong: "A عكس المعنى، و C و D غير صحيحين."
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
      hintAr: "بص على الخلايا اللي جوه «نفس الطبقة» في شبكة أمامية: هل حساب المجموع المرجّح في الخلية رقم `2` مستني نتيجة الخلية رقم `1` في نفس الطبقة، ولا كل خلية مستقلة عن جارتها في نفس الطبقة؟",
      whyEn: "Slide 27 states: summation at each node can occur in parallel using parallel programming because they are independent.",
      explanationAr: {
        summary: "عمليات الجمع الموزون في خلايا نفس الطبقة تقدر تشتغل بالتوازي (Parallel) لأن كل خلية مستقلة تماماً عن زميلاتها في نفس الطبقة أثناء حساب مجموعها!",
        details: [
          "وعشان كده الشبكات العصبية بتستفيد بقوة من المعالجة المتوازية على كروت الشاشة GPUs."
        ],
        whyOthersWrong: "B و C و D كلها عبارات خاطئة."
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
      hintAr: "ارجع لتعريف سايمون هايكين الرسمي للشبكة العصبية في المحاضرة الرابعة: بتشبه المخ البشري في حاجتين بالظبط — إزاي بتكتسب المعرفة من البيئة، وفين بتخزّن المعرفة دي؟",
      whyEn: "Slide 29: (1) Knowledge is acquired from the environment through a learning process, and (2) interneuron connection strengths (synaptic weights) store the acquired knowledge.",
      explanationAr: {
        summary: "الشبكة العصبية تشبه المخ البشري في نقطتين أساسيتين: (1) المعرفة تُكتسب من البيئة عبر عملية التعلم (Learning)، و (2) أوزان الاتصالات (Synaptic weights) هي اللي بتخزن المعرفة المكتسبة!",
        details: [
          "والتعريف الرسمي لها: Massively parallel distributed processor made up of simple processing units (neurons)."
        ],
        whyOthersWrong: "A غير علمي، و C و D يناقضان خصائص الشبكات العصبية تماماً."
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
      hintAr: "فرّق بدقة بين المفهومين: `Learning` هو عملية ضبط الأوزان باستخدام بيانات التدريب، أما `Generalization` فهو قدرة الشبكة على إعطاء نواتج صح على أي نوع من البيانات؟",
      whyEn: "Slide 30: Learning modifies synaptic weights during training; Generalization is the ability to produce outputs for inputs not encountered during training.",
      explanationAr: {
        summary: "الفرق الجوهري (مهم للامتحان): Learning هو تعديل الأوزان بشكل منظم أثناء التدريب للوصول للهدف، أما Generalization فهو قدرة الشبكة على إنتاج مخرجات صحيحة لمدخلات جديدة لم ترها أثناء التدريب!",
        details: [
          "قوة الشبكات العصبية تأتي من: (1) البنية الموزعة المتوازية، (2) القدرة على Learning وبالتالي Generalization."
        ],
        whyOthersWrong: "A عكس التعريفين، و C و D غير صحيحين."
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
      hintAr: "اقرأ السيناريو: بيئة غير مستقرة ظروفها بتتغير باستمرار، فالشبكة محتاجة تعدّل أوزانها لحظياً (`real-time`) عشان تواكب التغيير. دي أنهي خاصية من خصائص الشبكات العصبية في المحاضرة؟",
      whyEn: "Slide 31: Adaptivity allows NNs to be retrained for minor changes or designed to change synaptic weights in real-time in non-stationary environments.",
      explanationAr: {
        summary: "خاصية التكيّف (Adaptivity) هي قدرة الشبكة على تعديل أوزانها لما البيئة المحيطة تتغير — إما بإعادة التدريب (Retraining) أو بتعديل الأوزان لحظياً في الوقت الحقيقي (Real-time) في البيئات المتغيرة (Non-stationary).",
        details: [
          "الثلاث قدرات الرئيسية في Slide 31 هي: Nonlinearity، و Input-Output Mapping، و Adaptivity."
        ],
        whyOthersWrong: "Nonlinearity خاصة بتركيب الخلايا غير الخطية، و C و D ليست من القدرات الثلاث."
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
      hintAr: "السؤال بصيغة النفي (`NOT`): المحاضرة الرابعة عدّت `6` مسائل أساسية بتتحل بالشبكات العصبية (زي الانحدار والتصنيف والتنبؤ والتجميع والتحسين والتعرف على الأنماط) — طلّع المهمة الغريبة عنهم.",
      whyEn: "The six problems listed on Slide 32 are: Regression, Classification, Pattern recognition, Prediction, Optimization, and Clustering.",
      explanationAr: {
        summary: "الست مسائل الشائع حلها بالشبكات العصبية هي: Regression و Classification و Pattern Recognition و Prediction و Optimization و Clustering.",
        details: [
          "وضغط الملفات بـ Zip ليس ضمن القائمة المذكورة في المحاضرة."
        ],
        whyOthersWrong: "A و B و C كلها مذكورة نصياً في Slide 32."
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
      hintAr: "الطبقات المخفية بتقع «بين» طبقة الدخل وطبقة الخرج وما بيشوفهاش المستخدم من بره بشكل مباشر. دوّر على التسميتين البديلتين اللي بيعبروا عن موقعها الوسطي ده وإنها غير مرئية للخارج.",
      whyEn: "Slide 34 explicitly titles them: 'Hidden, intermediate, or invisible layers' — responsible for extracting patterns and internal processing.",
      explanationAr: {
        summary: "الطبقات المخفية (Hidden layers) لها اسمان بديلان في السلايدز: Intermediate layers (طبقات وسيطة) و Invisible layers (طبقات غير مرئية)، وهي المسؤولة عن استخراج الأنماط ومعظم المعالجة الداخلية.",
        details: [
          "الطبقة الأولى Input، والأخيرة Output، واللي بينهم Hidden/Intermediate/Invisible."
        ],
        whyOthersWrong: "Source nodes هي طبقة الإدخال (Input)، و C و D مسميات خاطئة."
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
      hintAr: "تتبّع رسمة الخلية العصبية الاصطناعية من الشمال لليمين: بتتكوّن من `3` عناصر أساسية — وصلات ليها أوزان، وعنصر بيجمع الإشارات الموزونة، ودالة بتحدد شكل الخرج النهائي.",
      whyEn: "Slide 35: (1) A set of synapses/connecting links, (2) an adder (linear combiner), and (3) an activation (squashing) function.",
      explanationAr: {
        summary: "العناصر الثلاثة الأساسية لنموذج الخلية العصبية الاصطناعية هي: 1) Synapses (الأوزان/الروابط)، 2) Adder / Linear combiner (الجامع الخطي)، 3) Activation / Squashing function (دالة التنشيط).",
        details: [
          "لا تخلط بين مكونات الخلية الواحدة (B) وبين طبقات الشبكة (A) أو مراحل الجهاز العصبي (D)!"
        ],
        whyOthersWrong: "A طبقات الشبكة ككل، C مكونات التعلم الخاضع للإشراف، و D مراحل الجهاز العصبي البشري."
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
      hintAr: "انتبه لترتيب الرموز في `wₖᵢ` حسب ترميز المحاضرة الرابعة: الحرف الأول `k` بيشير للخلية «المستقبِلة» (رقم النيورون)، والحرف التاني `i` بيشير للـ «مدخل» اللي جاي منه الإشارة.",
      whyEn: "Slide 36 explicitly notes: 'Note that wₖᵢ refers to the weight from unit i to unit k' (destination first, source second!).",
      explanationAr: {
        summary: "تنبيه مهم جداً في Slide 36: الرمز wₖᵢ معناه الوزن من الوحدة i إلى الوحدة k (يعني الوجهة k الأول، وبعدين المصدر i)!",
        details: [
          "مثال: wₖ₁ هو الوزن الواصل من المدخل x₁ إلى الخلية k."
        ],
        whyOthersWrong: "A هو الفخ الأشهر في الامتحان (عكس الاتجاه)!"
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
      hintAr: "بص على المعادلة `vₖ = uₖ + bₖ`: إضافة ثابت `bₖ` لمعادلة خط مستقيم بيعمل إيه في شكل الخط على الرسم البياني (بيغير ميله ولا بيزحزحه لفوق أو لتحت)؟",
      whyEn: "Slide 39–40: Bias applies an affine transformation (vₖ = uₖ + bₖ), shifting the line up (bₖ > 0) or down (bₖ < 0) so it no longer passes through the origin.",
      explanationAr: {
        summary: "إضافة الـ Bias (vₖ = uₖ + bₖ) بتعمل تحويل أفيني (Affine transformation) يزيح الخط لفوق (لو موجب) أو لتحت (لو سالب)، وبالتالي الخط مبقاش يمر بنقطة الأصل (Origin) وبيشتغل كـ Threshold يساعد الأوزان على التقارب!",
        details: [
          "بدون Bias (bₖ = 0) الخط مجبر دايماً يعدي بنقطة الأصل (0, 0)."
        ],
        whyOthersWrong: "A عكس تأثير الـ Bias تماماً، و C و D غير صحيحين."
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
      hintAr: "عشان تدمج الحد الثابت `+ bₖ` جوه الضرب القياسي `WᵀX` كأنه مدخل إضافي (`w₀ · x₀`)، لازم قيمة المدخل الإضافي الثابت `x₀` تكون كام، وقيمة وزنه `w₀` تكون إيه؟",
      whyEn: "Slide 41: A bias unit always has input value x₀ = +1 and weight wₖ₀ = bₖ, allowing vₖ = Σ_{j=0}^n wₖⱼxⱼ = WᵀX.",
      explanationAr: {
        summary: "نقدر نمثّل الـ Bias كمدخل إضافي قيمته ثابتة x₀ = +1 والوزن بتاعه wₖ₀ = bₖ، وبكده المعادلة كلها تبقى مجموع واحد من j = 0 إلى n وتنكتب بصورة مصفوفات WᵀX!",
        details: [
          "التحقق: wₖ₀ x₀ = bₖ × (+1) = bₖ!"
        ],
        whyOthersWrong: "لو x₀ = 0 (A) هيضيع الـ Bias تماماً (صفر × وزن = صفر)، و C و D غير صحيحين."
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
      hintAr: "خطوتين: أولاً احسب المجموع المرجّح `uₖ = Σ wᵢxᵢ` بدقة (انتبه لضرب سالب في سالب!). ثانياً — خدعة مهمة! — اسأل نفسك: هل السؤال ادّاك دالة تفعيل (`activation function`) عشان تقدر تحسب خرج الخلية النهائي؟",
      whyEn: "Slide 43–44: uₖ = 3(0.3) + 1(−0.1) + 0(2.1) + (−2)(−1.1) = 0.9 − 0.1 + 0 + 2.2 = 3. The output cannot be determined without knowing the activation function.",
      explanationAr: {
        summary: "نحسب المجموع الموزون: uₖ = 3(0.3) + 1(−0.1) + 0(2.1) + (−2)(−1.1) = 0.9 − 0.1 + 0 + 2.2 = 3. أما الـ Output فلا يمكن تحديده لأن السؤال لم يحدد دالة التنشيط (Transfer/Activation function)!",
        details: [
          "افتكر النقطة المهمة دي من Slide 44: طالما السؤال محددش دالة التنشيط، الإجابة هي 'لا يمكن تحديد الـ Output'!"
        ],
        whyOthersWrong: "ما نقدرش نفترض إن الدالة Linear فنقول Output = 3 (B غلط)، و C ناتجة عن قراءة الوزن الرابع +1.1 بدل −1.1."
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
      hintAr: "استبعد الشبكات متعددة الطبقات والشبكات الراجعة عشان تحصر اختيارك في الشبكتين أحاديتَي الطبقة الأماميتين (`single-layer feedforward`) اللي اتذكروا مع قاعدة هيب وقاعدة دلتا.",
      whyEn: "Slide 51: Perceptron and ADALINE belong to single-layer feedforward architecture, trained respectively by Hebb's rule and Delta rule.",
      explanationAr: {
        summary: "حسب Slide 51، أشهر شبكتين في معمارية Single-Layer Feedforward هما Perceptron (تُدرّب بـ Hebb's rule) و ADALINE (تُدرّب بـ Delta rule).",
        details: [
          "أما في Multiple-Layer Feedforward فعندنا MLP (generalized delta rule) و RBF (competitive/delta rule)."
        ],
        whyOthersWrong: "MLP و RBF متعددتي الطبقات (Slide 52)، و Hopfield و Boltzmann شبكات متكررة (Recurrent)."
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
      hintAr: "المطلوب شبكات أمامية «متعددة الطبقات» (`multiple-layer feedforward`) وقواعد التعلم الخاصة بكل واحدة منها — استبعد الشبكات أحادية الطبقة أو الشبكات الراجعة.",
      whyEn: "Slide 52: MLP uses the generalized delta rule and RBF uses the competitive/delta rule.",
      explanationAr: {
        summary: "حسب Slide 52، الشبكات الرئيسية في معمارية Multiple-Layer Feedforward هي Multilayer Perceptron (MLP) بقاعدة Generalized delta rule، و Radial Basis Function (RBF) بقاعدة Competitive/delta rule.",
        details: [
          "مقارنة Slide 51 مع Slide 52 من أهم أسئلة الاختيار من متعدد!"
        ],
        whyOthersWrong: "A لشبكات الطبقة الواحدة (Single-layer)، و C شبكات متكررة."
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
      hintAr: "إيه السمة الهيكلية الجوهرية اللي بتميز الشبكات الراجعة (`Recurrent / Feedback`) عن الشبكات الأمامية العادية؟ (فكّر في وجود حلقات تغذية راجعة وذاكرة للحالات السابقة).",
      whyEn: "Slide 54: Recurrent networks have at least one feedback loop, may or may not have hidden neurons, can have self-feedback links, are biologically realistic, and model sequential data well.",
      explanationAr: {
        summary: "الشبكات المتكررة (Recurrent) تحتوي على حلقة تغذية راجعة واحدة على الأقل (Feedback loop)، وهي أقرب للطبيعة البيولوجية، ومناسبة جداً للبيانات المتسلسلة (Sequential data) زي أسعار الأسهم لأنها تتذكر المعلومات السابقة في حالتها المخفية.",
        details: [
          "ملاحظة دقيقة: الشبكة المتكررة ممكن يكون فيها Hidden neurons وممكن لأ (مثل Hopfield)."
        ],
        whyOthersWrong: "منع الحلقات (A) يخص Feedforward، ومش شرط 5 طبقات مخفية (C)، وقدرتها على التذكر هي ميزتها الأساسية (عكس D)."
      }
    }
  ]
});
