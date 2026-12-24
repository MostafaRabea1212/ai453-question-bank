window.DL_LECTURES.push({
  id: 5,
  number: 5,
  titleEn: "Artificial Neural Networks — Activation, Architectures & Learning (Part 2)",
  titleAr: "دوال التنشيط، معماريات الشبكات، والتعلم في الشبكات العصبية (الجزء الثاني)",
  subtitleAr: "دوال التنشيط الثمانية بالأمثلة والرسومات، النموذج الاحتمالي، المعماريات المتقدمة، وقواعد وتصنيف التعلم",
  summarySections: [
    {
      id: "dl5-chars",
      titleEn: "The Main Characteristics of Neural Network",
      isSupplement: false,
      slideRef: "Week 5 · Slides 4–5",
      blocks: [
        {
          type: "list",
          titleEn: "Three Main Characteristics Defining Any Neural Network:",
          ordered: true,
          items: [
            { leadEn: "Activation function:", textEn: "Mathematical functions that limit the range of output values of a node.", arabicPrefix: "الشرح:", arabicNote: "دوال رياضية بتحدد وتقيّد مدى قيم الخرج بتاع كل خلية عصبية." },
            { leadEn: "Architecture or Structure:", textEn: "The connectivity of neurons (nodes) determines the neural network structure (architecture).", arabicPrefix: "الشرح:", arabicNote: "طريقة توصيل الخلايا ببعض هي اللي بتحدد معمارية وشكل الشبكة." },
            { leadEn: "Learning algorithm (training method):", textEn: "Method for determining weights of the connections. The manner in which the neurons of a neural network are structured is intimately linked with the learning algorithm used to train the network.", arabicPrefix: "الشرح:", arabicNote: "طريقة تحديد وتعديل أوزان الاتصالات — وطريقة تنظيم الشبكة مرتبطة ارتباط وثيق بخوارزمية التدريب المناسبة لها." }
          ]
        }
      ]
    },
    {
      id: "dl5-act-intro",
      titleEn: "Part 1: Activation Function and Squashing — Why Do We Need Them?",
      isSupplement: false,
      slideRef: "Week 5 · Slides 6–7",
      blocks: [
        {
          type: "definition",
          titleEn: "Activation / Squashing Function",
          textEn: "The mapping from net unit activation to output may be characterized by an activation or squashing function.",
          arabicPrefix: "الشرح:",
          arabicNote: "التحويل من مجموع المدخلات الموزون (net) إلى الخرج النهائي للخلية بيتم عبر دالة التنشيط أو دالة الكبس (Squashing function)."
        },
        {
          type: "list",
          titleEn: "Why do we need activation functions?",
          items: [
            { leadEn: "Non-linearity:", textEn: "Non-linearity is achieved through activation functions, which limit or squash the range of values a neuron can express.", arabicNote: "بتضيف اللاخطية (Non-linearity) للشبكة عشان تقدر تتعلم علاقات معقدة مش مجرد خطوط مستقيمة." },
            { leadEn: "Limit the domain:", textEn: "The squashing function serves to limit the domain (e.g., 0 to 1 or −1 to +1 — note slide typo says '−1 to 2').", arabicNote: "بتحصر قيم الخرج في نطاق محدود ومستقر (زي 0 إلى 1 أو −1 إلى +1)." },
            { leadEn: "Learnability requires continuity:", textEn: "To make the neuron learnable, some kind of continuous function is needed.", arabicNote: "مهم جداً للامتحان: علشان الخلية تكون قابلة للتعلم (بالتفاضل/Gradient)، لازم دالة التنشيط تكون دالة متصلة (Continuous function)!" }
          ]
        }
      ]
    },
    {
      id: "dl5-act-1-3",
      titleEn: "Activation Functions (1 to 3): Identity · Threshold (Step) · Symmetric Threshold (Signum)",
      isSupplement: false,
      slideRef: "Week 5 · Slides 8–11",
      blocks: [
        {
          type: "definition",
          titleEn: "1- Identity Function (Linear Function) — Slide 8",
          textEn: "The simplest example is a linear unit, where:\nyₖ = f(netₖ) = netₖ\nIn this case, the activation function is the identity mapping.",
          arabicPrefix: "الشرح:",
          arabicNote: "أبسط دالة: بتطلع الـ net input زي ما هو بالظبط من غير أي تغيير (خط مستقيم ميله 1 بيمر بنقطة الأصل)."
        },
        {
          type: "definition",
          titleEn: "2- Threshold (Step) Function — Slide 9",
          textEn: "yₖ = φ(vₖ) = 1 if vₖ ≥ 0, else 0 if vₖ < 0.\n• Proposed by McCulloch and Pitts in 1943.\n• The neuron has an output signal only if its activation potential is non-negative — a property known as all-or-none.\n• Slide Question: Is it a continuous function? → NO! It has a sharp jump (discontinuity) at v = 0, so it is not continuously differentiable.",
          arabicPrefix: "الشرح:",
          arabicNote: "دالة العتبة (Step / McCulloch-Pitts 1943): بتطلع 1 لو vₖ ≥ 0 و 0 لو vₖ < 0 (خاصية الكل أو لا شيء: all-or-none). وسؤال السلايد الأحمر المهم: هل هي متصلة؟ لأ! فيها قفزة مفاجئة عند الصفر."
        },
        {
          type: "example",
          titleEn: "Worked Example — Step Function (Slide 10)",
          badgeAr: "مثال السلايد",
          given: [
            "Activation: Step function with threshold = 3",
            "Input X = (3, 1, 0, −2)",
            "Weight W = (0.3, −0.1, 2.1, −1.1)"
          ],
          required: ["Calculate the output of that neuron."],
          steps: [
            { titleEn: "Step 1: Net Input uₖ = Wᵀ X", math: "uₖ = 3(0.3) + 1(−0.1) + 0(2.1) + (−2)(−1.1)\n   = 0.9 + (−0.1) + 0 + 2.2 = 3" },
            { titleEn: "Step 2: Apply Step Function (threshold = 3)", math: "f(uₖ) = f(3) = 1   (since 3 ≥ 3)", noteAr: "لأن المجموع الموزون = 3 وهو أكبر من أو يساوي العتبة 3، إذن الخرج = 1." }
          ],
          finalAnswer: "uₖ = 3  →  y = f(3) = 1"
        },
        {
          type: "definition",
          titleEn: "3- Symmetric Threshold Function with Bi-Polar Output (Signum Function) — Slide 11",
          textEn: "yₖ = φ(vₖ) = +1 if vₖ ≥ 0, else −1 if vₖ < 0.\nCommonly referred to as the signum function.",
          arabicPrefix: "الشرح:",
          arabicNote: "نفس دالة العتبة بس الخرج ثنائي القطب (Bi-polar) بدل 0 و 1 بقى −1 و +1، واسمها الشائع Signum function."
        },
        {
          type: "diagram",
          titleEn: "Graphs of Identity, Step (Threshold), and Signum (Symmetric Threshold)",
          svg: `<svg viewBox="0 0 640 165" width="620" height="160" xmlns="http://www.w3.org/2000/svg" font-family="Inter, sans-serif">
            <g transform="translate(15,10)">
              <rect width="190" height="145" rx="8" fill="none" stroke="#cbd5e1"/>
              <text x="95" y="18" fill="currentColor" font-size="11.5" font-weight="700" text-anchor="middle">1. Identity: y = v</text>
              <line x1="20" y1="84" x2="170" y2="84" stroke="#94a3b8" stroke-width="1.2"/>
              <line x1="95" y1="28" x2="95" y2="136" stroke="#94a3b8" stroke-width="1.2"/>
              <line x1="38" y1="130" x2="152" y2="38" stroke="#dc2626" stroke-width="2.5"/>
            </g>
            <g transform="translate(225,10)">
              <rect width="190" height="145" rx="8" fill="none" stroke="#cbd5e1"/>
              <text x="95" y="18" fill="currentColor" font-size="11.5" font-weight="700" text-anchor="middle">2. Step (0 to 1)</text>
              <line x1="20" y1="114" x2="170" y2="114" stroke="#94a3b8" stroke-width="1.2"/>
              <line x1="95" y1="28" x2="95" y2="136" stroke="#94a3b8" stroke-width="1.2"/>
              <polyline points="26,114 95,114 95,46 164,46" fill="none" stroke="#0284c7" stroke-width="2.6"/>
              <text x="86" y="50" fill="#0284c7" font-size="10.5" font-weight="700" text-anchor="end">+1</text>
              <text x="86" y="128" fill="#64748b" font-size="10.5" text-anchor="end">0</text>
            </g>
            <g transform="translate(435,10)">
              <rect width="190" height="145" rx="8" fill="none" stroke="#cbd5e1"/>
              <text x="95" y="18" fill="currentColor" font-size="11.5" font-weight="700" text-anchor="middle">3. Signum (−1 to +1)</text>
              <line x1="20" y1="84" x2="170" y2="84" stroke="#94a3b8" stroke-width="1.2"/>
              <line x1="95" y1="28" x2="95" y2="136" stroke="#94a3b8" stroke-width="1.2"/>
              <polyline points="26,122 95,122 95,46 164,46" fill="none" stroke="#b91c1c" stroke-width="2.6"/>
              <text x="86" y="50" fill="#b91c1c" font-size="10.5" font-weight="700" text-anchor="end">+1</text>
              <text x="86" y="126" fill="#b91c1c" font-size="10.5" font-weight="700" text-anchor="end">−1</text>
            </g>
          </svg>`,
          captionAr: "الرسوم البيانية لأول 3 دوال تنشيط: 1) الخطية (`y = v`) خط مستقيم، 2) العتبة (`Step`) تقفز من `0` إلى `+1`، 3) الإشارة (`Signum`) تقفز من `−1` إلى `+1`."
        }
      ]
    },
    {
      id: "dl5-act-4-8",
      titleEn: "Activation Functions (4 to 8): Sigmoid · Tanh · ReLU · Piecewise-Linear · Softmax",
      isSupplement: false,
      slideRef: "Week 5 · Slides 12–18",
      blocks: [
        {
          type: "definition",
          titleEn: "4- Sigmoid Function (Logistic Function) — Slides 12–13",
          textEn: "• Continuously differentiable & strictly increasing.\n• Has an S-shaped graph.\n• Formula: yₖ = φ(vₖ) = 1 / (1 + exp(−a vₖ)), where a is the slope parameter.\n• Varying a produces different slopes.\n• Slope at the origin equals a / 4.\n• Often used to approximate the step function: if slope parameter a → ∞, the sigmoid becomes a threshold (step) function!",
          arabicPrefix: "الشرح:",
          arabicNote: "دالة السيجمايد (Logistic) شكلها حرف S، متصلة وقابلة للتفاضل وتزايدية دايماً ومداها (0 إلى 1). احفظ نقطتين امتحان خطيرتين جداً: (1) الميل عند نقطة الأصل = a / 4، (2) لما معامل الميل a يقترب من ∞ بتتحول لدالة Step!"
        },
        {
          type: "definition",
          titleEn: "5- Hyperbolic Tangent Sigmoid with Bi-Polar Output (tanh) — Slide 14",
          textEn: "Corresponding form of a sigmoid function with range from −1 to +1:\nφ(v) = tanh(av) = (1 − exp(−av)) / (1 + exp(−av))",
          arabicPrefix: "الشرح:",
          arabicNote: "النسخة ثنائية القطب من السيجمايد (مداها من −1 إلى +1). احفظ المعادلة المكتوبة في السلايد بالظبط لأن الدكتور بيستخدمها في المسائل: (1 − exp(−av)) ÷ (1 + exp(−av))."
        },
        {
          type: "definition",
          titleEn: "6- Ramp Function / Rectified Linear Unit (ReLU) — Slide 15",
          textEn: "Sometimes called linear threshold neurons.\nDefinition: \"0 for negative inputs, output equals input for non-negative inputs\".\nv = b + Σ wᵢxᵢ\ny = v if v ≥ 0, else 0 otherwise.",
          arabicPrefix: "الشرح:",
          arabicNote: "دالة ReLU (Ramp): لو المدخل سالب بتطلع 0، ولو صفر أو موجب بتطلعه زي ما هو (y = max(0, v)). أشهر دالة في التعلم العميق الحديث!"
        },
        {
          type: "definition",
          titleEn: "7- Piecewise-Linear Function — Slide 16",
          textEn: "A function whose graph is composed of straight-line sections:\nGeneral form:  f(x) = 0 if x ≤ x_min | mx + b if x_min < x < x_max | 1 if x ≥ x_max.\nStandard form: yₖ = φ(vₖ) = 1 if vₖ ≥ 1/2 | vₖ + 0.5 if −1/2 < vₖ < 1/2 | 0 if vₖ ≤ −1/2.",
          arabicPrefix: "الشرح:",
          arabicNote: "دالة خطية مجزأة: بتطلع 0 تحت −0.5، وتطلع خط مستقيم (vₖ + 0.5) بين −0.5 و +0.5، وتثبت عند 1 فوق +0.5 (مداها من 0 إلى 1)."
        },
        {
          type: "diagram",
          titleEn: "Graphs of Sigmoid (varying a), Tanh, ReLU, and Piecewise-Linear",
          svg: `<svg viewBox="0 0 640 165" width="620" height="160" xmlns="http://www.w3.org/2000/svg" font-family="Inter, sans-serif">
            <g transform="translate(8,10)">
              <rect width="148" height="145" rx="8" fill="none" stroke="#cbd5e1"/>
              <text x="74" y="18" fill="currentColor" font-size="11" font-weight="700" text-anchor="middle">4. Sigmoid (0..1)</text>
              <line x1="14" y1="118" x2="134" y2="118" stroke="#94a3b8" stroke-width="1"/>
              <line x1="74" y1="28" x2="74" y2="132" stroke="#94a3b8" stroke-width="1"/>
              <path d="M18 117 C54 116 62 42 130 40" fill="none" stroke="#dc2626" stroke-width="2.4"/>
              <path d="M18 110 C50 105 90 58 130 48" fill="none" stroke="#f59e0b" stroke-width="1.6" stroke-dasharray="3,2"/>
              <text x="68" y="44" fill="#64748b" font-size="9.5" text-anchor="end">1</text>
              <text x="68" y="83" fill="#64748b" font-size="9.5" text-anchor="end">0.5</text>
            </g>
            <g transform="translate(166,10)">
              <rect width="148" height="145" rx="8" fill="none" stroke="#cbd5e1"/>
              <text x="74" y="18" fill="currentColor" font-size="11" font-weight="700" text-anchor="middle">5. Tanh (−1..+1)</text>
              <line x1="14" y1="82" x2="134" y2="82" stroke="#94a3b8" stroke-width="1"/>
              <line x1="74" y1="28" x2="74" y2="134" stroke="#94a3b8" stroke-width="1"/>
              <path d="M18 124 C56 123 64 42 130 40" fill="none" stroke="#7c3aed" stroke-width="2.4"/>
              <text x="68" y="44" fill="#64748b" font-size="9.5" text-anchor="end">+1</text>
              <text x="68" y="128" fill="#64748b" font-size="9.5" text-anchor="end">−1</text>
            </g>
            <g transform="translate(324,10)">
              <rect width="148" height="145" rx="8" fill="none" stroke="#cbd5e1"/>
              <text x="74" y="18" fill="currentColor" font-size="11" font-weight="700" text-anchor="middle">6. ReLU / Ramp</text>
              <line x1="14" y1="116" x2="134" y2="116" stroke="#94a3b8" stroke-width="1"/>
              <line x1="74" y1="28" x2="74" y2="132" stroke="#94a3b8" stroke-width="1"/>
              <polyline points="18,116 74,116 130,38" fill="none" stroke="#0d9488" stroke-width="2.6"/>
              <text x="74" y="132" fill="#dc2626" font-size="10" font-weight="700" text-anchor="middle">0</text>
            </g>
            <g transform="translate(482,10)">
              <rect width="148" height="145" rx="8" fill="none" stroke="#cbd5e1"/>
              <text x="74" y="18" fill="currentColor" font-size="11" font-weight="700" text-anchor="middle">7. Piecewise-Linear</text>
              <line x1="14" y1="116" x2="134" y2="116" stroke="#94a3b8" stroke-width="1"/>
              <line x1="74" y1="28" x2="74" y2="132" stroke="#94a3b8" stroke-width="1"/>
              <polyline points="18,116 52,116 96,44 130,44" fill="none" stroke="#1e40af" stroke-width="2.6"/>
              <text x="52" y="131" fill="#64748b" font-size="9" text-anchor="middle">−0.5</text>
              <text x="96" y="131" fill="#64748b" font-size="9" text-anchor="middle">+0.5</text>
            </g>
          </svg>`,
          captionAr: "الرسوم البيانية لدوال التنشيط من 4 إلى 7: منحنى `Sigmoid` على شكل S من `0` إلى `1`، منحنى `Tanh` من `−1` إلى `+1`، دالة `ReLU` تصفر السالب وتبقي الموجب، و `Piecewise-Linear` خط مائل بين `−0.5` و `+0.5`."
        },
        {
          type: "definition",
          titleEn: "8- Softmax Function — Slides 17–18",
          textEn: "• Also called the normalized exponential function; generalization of the logistic function.\n• Takes as input a vector z of K real numbers and normalizes it into a probability distribution of K probabilities proportional to the exponentials of the input numbers.\n• Each output is in the range (0, 1) and the sum of all outputs equals 1.\n• Used in various multiclass classification methods.",
          arabicPrefix: "الشرح:",
          arabicNote: "دالة Softmax هي تعميم لدالة Logistic للتصنيف متعدد الفئات (Multiclass classification): بتاخد K رقم حقيقي وتحولهم لاحتمالات كل واحد منها بين 0 و 1 ومجموعهم كله = 1!"
        },
        {
          type: "formula",
          titleEn: "Softmax Formula (Slide 18):",
          formula: "σ(z)ⱼ = e^(zⱼ) / Σ (k=1 to K) e^(zₖ)    for j = 1, ..., K",
          noteAr: "القانون: بنرفع `e` لأس كل رقم في المدخلات ثم نقسم كل قيمة على مجموعهم، فبتطلع كلها احتمالات موجبة مجموعها يساوي `1`."
        }
      ]
    },
    {
      id: "dl5-act-examples",
      titleEn: "Worked Examples on Activation Functions & Uni-polar vs. Bi-polar Range",
      isSupplement: false,
      slideRef: "Week 5 · Slides 19–21",
      blocks: [
        {
          type: "example",
          titleEn: "Example 1: Sigmoid with Slope a = 2 (Slide 19)",
          badgeAr: "مثال السلايد",
          given: [
            "Sigmoid function with slope a = 2",
            "Input X = (3, 1, 0, −2)",
            "Weight W = (0.3, −0.1, 2.1, −1.1)"
          ],
          required: ["Calculate the output of that neuron."],
          steps: [
            { titleEn: "Step 1: Net Input", math: "uₖ = Wᵀ X = 3(0.3) + 1(−0.1) + 0(2.1) + (−2)(−1.1) = 0.9 − 0.1 + 2.2 = 3" },
            { titleEn: "Step 2: Apply Sigmoid (a = 2)", math: "yₖ = φ(3) = 1 / (1 + e^(−2×3)) = 1 / (1 + e^(−6)) = 0.998", noteAr: "عوضنا بـ a = 2 و v = 3 في قانون السيجمايد، والخرج طلع 0.998 (قريب جداً من 1)." }
          ],
          finalAnswer: "yₖ = 0.998"
        },
        {
          type: "example",
          titleEn: "Example 2: Two-Input Neuron with 3 Transfer Functions (Slide 20)",
          badgeAr: "مثال امتحان مهم جداً",
          given: [
            "b = 1.2,  W = [3  2],  X = [−5  6]ᵀ"
          ],
          required: [
            "Calculate output for: (i) Symmetrical Threshold, (ii) Linear, (iii) Hyperbolic tangent sigmoid."
          ],
          steps: [
            { titleEn: "Step 1: Calculate net input (with bias)", math: "net = [3  2] [−5; 6] + 1.2 = −15 + 12 + 1.2 = −1.8" },
            { titleEn: "i. Symmetrical Threshold (Signum)", math: "y = symmetricthreshold(−1.8) = −1   (since −1.8 < 0)", noteAr: "بما إن −1.8 أقل من الصفر، دالة Signum بتطلع −1." },
            { titleEn: "ii. Linear Transfer Function", math: "y = linear(−1.8) = −1.8", noteAr: "الدالة الخطية بتطلع الـ net زي ما هو (−1.8)." },
            { titleEn: "iii. Hyperbolic Tangent Sigmoid (Slide Formula)", math: "y = (1 − exp(−(−1.8))) / (1 + exp(−(−1.8)))\n  = (1 − exp(1.8)) / (1 + exp(1.8)) = −0.7163", noteAr: "عوضنا بـ v = −1.8 في قانون السلايد (1 − exp(−v)) ÷ (1 + exp(−v))، والسالب مع السالب بقى +1.8 والناتج −0.7163." }
          ],
          finalAnswer: "(i) −1   |   (ii) −1.8   |   (iii) −0.7163"
        },
        {
          type: "table",
          titleEn: "Range of Activation Function — Uni-polar vs. Bi-polar (Slide 21):",
          headers: ["Output Type", "Range", "Properties & Examples"],
          rows: [
            ["Uni-polar", "0 to +1", "Threshold (Step), Piecewise-Linear, Sigmoid (Logistic)"],
            ["Bi-polar", "−1 to +1", "Antisymmetric form with respect to the origin (e.g., Signum, Hyperbolic tangent tanh)"]
          ],
          captionPrefix: "الشرح:",
          captionAr: "احفظ التصنيف ده: Uni-polar = (0 إلى +1) مثل Step و Piecewise-Linear و Sigmoid. أما Bi-polar = (−1 إلى +1) وتكون متماثلة عكسياً (Antisymmetric) حول نقطة الأصل مثل Signum و tanh."
        }
      ]
    },
    {
      id: "dl5-stochastic",
      titleEn: "Deterministic vs. Stochastic Model of a Neuron",
      isSupplement: false,
      slideRef: "Week 5 · Slides 22–24",
      blocks: [
        {
          type: "table",
          titleEn: "Deterministic vs. Stochastic Neuron Models:",
          headers: ["Feature", "Deterministic Model", "Stochastic Model"],
          rows: [
            ["Output behavior", "Precisely known; exact same results every time for same inputs", "Inherently random; produces different outcomes under diverse conditions"],
            ["Uncertain factors", "External to the model", "Built into the model (uses random variables)"],
            ["Decision to fire", "Fixed mathematical formula; only one answer", "Probabilistic switch between states +1 ('on') and −1 ('off')"],
            ["Examples", "All previous neuron models (Step, Sigmoid, ReLU...)", "Predicting future company balance sheets; stock profitability ratio over next 6 months"]
          ],
          captionPrefix: "الترجمة والشرح:",
          captionAr: "المقارنة بين النموذج الحتمي (`Deterministic`) والاحتمالي (`Stochastic`):\n• سلوك الخرج: الحتمي معروف بدقة ويطلع نفس النتيجة كل مرة لنفس المدخلات؛ الاحتمالي فيه عشوائية بطبيعته وممكن يطلع نواتج مختلفة.\n• عوامل عدم اليقين: في الحتمي بتكون خارج النموذج؛ في الاحتمالي بتكون جزء مدمج جوه النموذج بمتغيرات عشوائية.\n• قرار الإطلاق: الحتمي معادلة ثابتة لها إجابة واحدة؛ الاحتمالي مفتاح احتمالي بيتبدّل بين حالتين `+1` (يعمل) و `−1` (لا يعمل).\n• أمثلة: كل دوال التنشيط السابقة حتمية؛ أما الاحتمالي فزي توقع الميزانيات المستقبلية للشركات أو نسب ربحية الأسهم."
        },
        {
          type: "formula",
          titleEn: "Stochastic Neuron Mathematical Model (Slide 24):",
          formula: "x = +1  with probability P(v)\nx = −1  with probability 1 − P(v)\nwhere  P(v) = 1 / (1 + e^(−v / T))",
          noteAr: "حيث x هي حالة الخلية (+1 أو −1)، و v هو جهد التنشيط (Activation potential)، و P(v) احتمال إطلاق الإشارة.\n• المعامل T يتحكم في مستوى الضوضاء (Noise level) وعدم اليقين في الإطلاق.\n• نقطة امتحان مضمونة: عندما T → 0، النموذج الاحتمالي يؤول ويتحول إلى النموذج الحتمي (Deterministic model)!\n• ملاحظة آخر السلايد: دالة Softmax تُستخدم غالباً في الطبقة الأخيرة من مصنّف الشبكة العصبية."
        }
      ]
    },
    {
      id: "dl5-arch-ff",
      titleEn: "Part 2: Neural Network Architectures — Feedforward Networks (Single & Multilayer)",
      isSupplement: false,
      slideRef: "Week 5 · Slides 25–30",
      blocks: [
        {
          type: "list",
          titleEn: "1- Feedforward Networks Characteristics (Slide 26):",
          items: [
            { leadEn: "Hierarchical:", textEn: "The neurons are arranged in separate layers." },
            { textEn: "There is NO connection between neurons in the same layer." },
            { textEn: "Strictly Feedforward: graphs have NO loops." },
            { textEn: "Connections are unidirectional (one direction only)." },
            { textEn: "Neurons in one layer receive inputs from the previous layer and deliver output to the next layer." }
          ],
          footerPrefix: "الشرح:",
          footerAr: "الشبكة الأمامية هرمية في طبقات منفصلة، مفيش وصلات جوه نفس الطبقة، مفيش حلقات راجعة (No loops)، والاتجاه واحد فقط للأمام."
        },
        {
          type: "definition",
          titleEn: "Type 1: Single-Layer Feedforward Networks (Slides 27–28)",
          textEn: "• Simplest form of layered network.\n• \"Single-layer\" refers to the output layer (computation nodes).\n• Input layer of source nodes projects onto output layer, NOT vice versa.\n• IMPORTANT: We do NOT count the input layer because NO computation is performed there!",
          arabicPrefix: "الشرح:",
          arabicNote: "أبسط شبكة طبقية: سميناها 'طبقة واحدة' لأننا بنعد طبقة الـ Output بس ومش بنعد طبقة الـ Input عشان مبيحصلش فيها أي عمليات حسابية!"
        },
        {
          type: "formula",
          titleEn: "Input-Output Matrix Relation of Single-Layer Network (Slide 28):",
          formula: "O = F( W · X )\n[O₁ ... Oₘ]ᵀ = F( [W_{m×n}] · [X₁ ... Xₙ]ᵀ )",
          noteAr: "حيث O₁..Oₘ عقد الخرج، و X₁..Xₙ عقد الدخل، و F دالة التنشيط.\n• الصف رقم i في مصفوفة الأوزان (Wᵢ₁, Wᵢ₂, ..., Wᵢₙ) يمثّل الأوزان المرتبطة بعقدة الخرج Oᵢ.\n• العمود رقم j في مصفوفة الأوزان (W₁ⱼ, W₂ⱼ, ..., Wₘⱼ) يمثّل الأوزان المرتبطة بعقدة الدخل Xⱼ."
        },
        {
          type: "definition",
          titleEn: "Type 2: Multilayer Feedforward Networks (Slides 29–30)",
          textEn: "• Contains: Input layer (source nodes) + one or more hidden layers (hidden neurons / hidden units) + one output layer.\n• Example: 10-4-2 network → 10 source nodes, 4 hidden neurons, 2 output neurons.\n• Fully connected: every node in each layer is connected to every other node in the adjacent forward layer.\n• Partially connected: if some of the weight connections are missing from the network.",
          arabicPrefix: "الشرح:",
          arabicNote: "مثال 10-4-2 يعني 10 مداخل ← 4 خلايا مخفية ← 2 مخرجات. لو كل خلية متوصلة بكل خلايا الطبقة اللي بعدها تبقى Fully connected، ولو في وصلات ناقصة تبقى Partially connected."
        }
      ]
    },
    {
      id: "dl5-arch-rec",
      titleEn: "Recurrent Networks · Hopfield · Boltzmann Machines · Feedback Connection",
      isSupplement: false,
      slideRef: "Week 5 · Slides 31–35",
      blocks: [
        {
          type: "list",
          titleEn: "2- Recurrent Networks Overview (Slide 31):",
          items: [
            { textEn: "Has at least one feedback loop; may or may not have hidden neurons." },
            { textEn: "Can have neurons with self-feedback links (output of a neuron fed back into itself as input)." },
            { textEn: "More biologically realistic; very natural way to model sequential data (e.g., predicting stock prices)." },
            { textEn: "Feedback connection takes output of previous data in a series as next input; remembers information in hidden state for a long time." }
          ],
          footerPrefix: "الترجمة والشرح:",
          footerAr: "الشبكات المتكررة (`Recurrent`) فيها على الأقل حلقة تغذية راجعة واحدة (وممكن يكون فيها خلايا مخفية أو حلقات راجعة لنفس الخلية `self-feedback`). هي أقرب للواقع البيولوجي ومثالية للبيانات المتسلسلة زي توقع أسعار الأسهم، لأن مخرج الخطوة السابقة بيرجع كمدخل للخطوة التالية وتقدر تحتفظ بذاكرة في الحالة المخفية (`hidden state`) لفترة طويلة."
        },
        {
          type: "table",
          titleEn: "Special Recurrent Network Examples (Slides 32–34):",
          headers: ["Network", "Key Properties"],
          rows: [
            ["Hopfield Network (Slide 32)", "Symmetrical connections (same weight both ways) & bidirectional; NO hierarchical arrangement; single layer of neurons (I/P & O/P); NO hidden layer; NO self-feedback loops; uses unit-time delay z⁻¹."],
            ["Recurrent with Hidden & Self-Feedback (Slide 33)", "Includes hidden neurons, self-feedback connections, and unit-time delay operators z⁻¹."],
            ["Boltzmann Machines (Slide 34)", "Symmetrically connected networks WITH hidden units (Visible + Hidden neurons); much more powerful than Hopfield nets; less powerful than general RNNs; beautifully simple learning algorithm."]
          ],
          captionPrefix: "الشرح:",
          captionAr: "فرّق كويس جداً بين Hopfield و Boltzmann Machine في الامتحان:\n• Hopfield: متماثلة + ثنائية الاتجاه + طبقة واحدة بدون Hidden layer + بدون Self-feedback loops.\n• Boltzmann Machine: متماثلة + فيها Hidden units ← أقوى من Hopfield وأقل من RNN العامة، ولها خوارزمية تعلم بسيطة جداً!"
        },
        {
          type: "definition",
          titleEn: "Feedback Connection & Signal-Flow Graph (Slide 35)",
          textEn: "Feedback exists in dynamic systems whenever the output of a node influences in part the input of that particular node (very important in recurrent networks).\nyₖ(n) = A[x'ⱼ(n)]   and   x'ⱼ(n) = xⱼ(n) + B[yₖ(n)]",
          arabicPrefix: "الشرح:",
          arabicNote: "لما مخرج العقدة يرجع يأثر في مدخلها عبر معامل التغذية الراجعة B، بنعوض x'ⱼ(n) جوه المعادلة الأولى عشان نجيب المعادلة النهائية للنظام:"
        },
        {
          type: "diagram",
          titleEn: "Signal-Flow Graph of a Single-Loop Feedback System (Slide 35)",
          svg: `<svg viewBox="0 0 600 135" width="580" height="130" xmlns="http://www.w3.org/2000/svg" font-family="Inter, sans-serif">
            <defs><marker id="arrFB" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,1 L9,5 L0,9 z" fill="#1e3a5f"/></marker></defs>
            <circle cx="95" cy="48" r="6" fill="#fff" stroke="#1e3a5f" stroke-width="2.2"/>
            <text x="58" y="53" fill="currentColor" font-size="13.5" font-weight="700">xⱼ(n)</text>
            <circle cx="255" cy="48" r="6" fill="#fff" stroke="#1e3a5f" stroke-width="2.2"/>
            <text x="255" y="28" fill="currentColor" font-size="13.5" font-weight="700" text-anchor="middle">x'ⱼ(n)</text>
            <circle cx="435" cy="48" r="6" fill="#fff" stroke="#1e3a5f" stroke-width="2.2"/>
            <text x="485" y="53" fill="currentColor" font-size="13.5" font-weight="700">yₖ(n)</text>
            <line x1="101" y1="48" x2="245" y2="48" stroke="#1e3a5f" stroke-width="2.4" marker-end="url(#arrFB)"/>
            <line x1="261" y1="48" x2="425" y2="48" stroke="#1e3a5f" stroke-width="2.4" marker-end="url(#arrFB)"/>
            <text x="345" y="36" fill="#b45309" font-size="14" font-weight="800" text-anchor="middle">A</text>
            <path d="M432 54 C405 112 285 112 258 56" fill="none" stroke="#0284c7" stroke-width="2.4" marker-end="url(#arrFB)"/>
            <text x="345" y="118" fill="#0284c7" font-size="14" font-weight="800" text-anchor="middle">B</text>
          </svg>`,
          captionAr: "مخطط تدفق الإشارة لنظام تغذية راجعة بحلقة واحدة: المدخل `xⱼ(n)` بيتجمع مع المخرج الراجع عبر معامل التغذية الراجعة `B` عشان يدينا `x'ⱼ(n)`، واللي بيدخل على الكتلة `A` لإنتاج المخرج `yₖ(n)`."
        },
        {
          type: "formula",
          titleEn: "Closed-Loop Feedback Formula (Slide 35):",
          formula: "yₖ(n) = ( A / (1 − AB) ) [ xⱼ(n) ]",
          noteAr: "احفظ القانون ده زي اسمك: yₖ(n) = A[xⱼ(n) + B yₖ(n)] ← yₖ(1 − AB) = A xⱼ ← yₖ(n) = (A / (1 − AB)) [xⱼ(n)]."
        }
      ]
    },
    {
      id: "dl5-learning-sup",
      titleEn: "Part 3: Learning in Neural Networks & Supervised Learning (With a Teacher)",
      isSupplement: false,
      slideRef: "Week 5 · Slides 36–43",
      blocks: [
        {
          type: "definition",
          titleEn: "Learning & Learning Rules (Slides 37–38)",
          textEn: "• Learning is a process to store information into the network and defines how the system 'adapts' to new knowledge.\n• Two modes: On-line learning and Off-line learning.\n• Learning rules (for a connectionist system) are algorithms or equations governing changes in the weights of connections.\n• Two basic learning approaches (based on presence/absence of teacher & information provided):\n  1. Learning with a Teacher (Supervised Learning)\n  2. Learning without Teacher (Unsupervised Learning)",
          arabicPrefix: "الشرح:",
          arabicNote: "التعلم هو تخزين المعلومات في الأوزان وتكيف الشبكة مع المعرفة الجديدة (ممكن يكون On-line أو Off-line)، وقواعد التعلم هي المعادلات اللي بتحدد إزاي الأوزان تتغير."
        },
        {
          type: "definition",
          titleEn: "1- Supervised Learning — Learning with a Teacher (Slides 39–42)",
          textEn: "• Problem of finding an input-output mapping from empirical data.\n• Teacher has knowledge of the environment and provides the desired response for each training vector → labeled training patterns (xᵢ, dᵢ).\n• Algorithm tries to minimize the error between desired response t (or d) and actual output y.\n• Weights are modified depending on: (1) input signal received, (2) actual output value, (3) desired response.\n• Constitutes a closed-loop feedback system.\n• Properties: Adaptivity & Generalization ability.\n• Algorithms: Perceptron learning algorithm; Error Correction Learning → Least Mean Square (LMS) & Back-propagation algorithm.\n• Tasks: Pattern classification, Object Recognition, Regression.",
          arabicPrefix: "الشرح:",
          arabicNote: "في التعلم بوجود معلم (Supervised): المعلم بيدّي الإجابة الصحيحة (Desired response) فبنحسب إشارة الخطأ (Error = Desired − Actual) ونرجّعها نعدّل بيها الأوزان — عشان كده اسمه Closed-loop feedback system!"
        },
        {
          type: "diagram",
          titleEn: "Supervised Learning: Closed-Loop Feedback System (Slides 40–41)",
          svg: `<svg viewBox="0 0 640 190" width="620" height="185" xmlns="http://www.w3.org/2000/svg" font-family="Inter, sans-serif">
            <defs><marker id="arrSL" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,1 L9,5 L0,9 z" fill="#1e3a5f"/></marker></defs>
            <rect x="24" y="28" width="122" height="44" rx="6" fill="#eef4fb" stroke="#1e3a5f" stroke-width="1.8"/>
            <text x="85" y="55" fill="#0f294a" font-size="13" font-weight="700" text-anchor="middle">Environment</text>
            <rect x="240" y="28" width="116" height="44" rx="6" fill="#eef4fb" stroke="#1e3a5f" stroke-width="1.8"/>
            <text x="298" y="55" fill="#0f294a" font-size="13" font-weight="700" text-anchor="middle">Teacher</text>
            <rect x="240" y="106" width="116" height="44" rx="6" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.8"/>
            <text x="298" y="125" fill="#0c4a6e" font-size="12.5" font-weight="700" text-anchor="middle">Learning</text>
            <text x="298" y="141" fill="#0c4a6e" font-size="12.5" font-weight="700" text-anchor="middle">System (NN)</text>
            <circle cx="496" cy="128" r="22" fill="#fef3c7" stroke="#b45309" stroke-width="2"/>
            <text x="496" y="135" fill="#92400e" font-size="18" font-weight="800" text-anchor="middle">Σ</text>
            <line x1="146" y1="50" x2="236" y2="50" stroke="#1e3a5f" stroke-width="2.4" marker-end="url(#arrSL)"/>
            <path d="M192 50 L192 128 L236 128" fill="none" stroke="#1e3a5f" stroke-width="2.4" marker-end="url(#arrSL)"/>
            <path d="M356 50 L496 50 L496 102" fill="none" stroke="#1e3a5f" stroke-width="2" marker-end="url(#arrSL)"/>
            <line x1="356" y1="128" x2="470" y2="128" stroke="#0284c7" stroke-width="2" marker-end="url(#arrSL)"/>
            <path d="M496 150 L496 174 L298 174 L298 154" fill="none" stroke="#0284c7" stroke-width="2" marker-end="url(#arrSL)"/>
            <text x="514" y="96" fill="#16a34a" font-size="14" font-weight="800">+</text>
            <text x="460" y="144" fill="#dc2626" font-size="16" font-weight="800">−</text>
            <text x="508" y="72" fill="currentColor" font-size="11.5" font-weight="700">Desired (d)</text>
            <text x="415" y="119" fill="#0284c7" font-size="11.5" font-weight="700" text-anchor="middle">Actual (y)</text>
            <text x="398" y="168" fill="#0284c7" font-size="12" font-weight="700" text-anchor="middle">Error signal (e = d − y)</text>
          </svg>`,
          captionAr: "نظام الحلقة المغلقة للتعلم بإشراف المعلم: البيئة بتغذي المعلم والشبكة العصبية بنفس المدخل، المعلم يطلع الإجابة الصحيحة (`Desired d`) والشبكة تطلع خرجها الفعلي (`Actual y`)، ونطرحهم للحصول على إشارة الخطأ (`e = d − y`) اللي بترجع تعدّل أوزان الشبكة."
        },
        {
          type: "table",
          titleEn: "Neural Networks: Classifier vs. Regressor (Slide 43):",
          headers: ["Type", "Target Output (t)", "Output Layer & Examples"],
          rows: [
            ["Regression", "A real number or a whole vector of real numbers", "Often one scalar output value. Examples: stock price in 6 months; temperature at 12 tomorrow."],
            ["Classification", "A class label", "Binary (0 or 1) or one output value per class (e.g., [0.1, 0.6, 0.3] for multiple classes)."]
          ],
          captionPrefix: "الترجمة والشرح:",
          captionAr: "الفرق بين الشبكة كـ `Regressor` (انحدار) وكـ `Classifier` (تصنيف):\n• الانحدار (`Regression`): الهدف رقم حقيقي مستمر (أو متجه أرقام) وغالباً طبقة الخرج فيها قيمة واحدة — أمثلة: توقع سعر سهم بعد 6 شهور أو درجة الحرارة بكره الساعة 12.\n• التصنيف (`Classification`): الهدف فئة (`Class label`)، وطبقة الخرج إما ثنائية (`0` أو `1`) أو قيمة احتمال لكل فئة (زي `[0.1, 0.6, 0.3]` للتصنيف متعدد الفئات)."
        }
      ]
    },
    {
      id: "dl5-learning-unsup",
      titleEn: "Unsupervised Learning (Without a Teacher) & Supervised vs. Unsupervised",
      isSupplement: false,
      slideRef: "Week 5 · Slides 44–47",
      blocks: [
        {
          type: "definition",
          titleEn: "2- Learning without a Teacher — Unsupervised Learning (Slides 44–45)",
          textEn: "• The teacher's response is NOT available, and NO error signal is available.\n• The NN modifies its weights based ONLY on the input.\n• Problem of finding structure in data.\n• Tasks: Dimensionality reduction & Clustering.\n• Algorithms:\n  1. Hebbian Learning → Used for Dimensionality reduction (similar to Principal Component Analysis, PCA).\n  2. Competitive Learning → Used for Clustering (discovers classes automatically); e.g., Self-Organizing Feature Map (SOFM).",
          arabicPrefix: "الشرح:",
          arabicNote: "بدون معلم (Unsupervised): مفيش إجابة صحيحة ولا إشارة خطأ، الشبكة بتعدّل أوزانها من الـ Input فقط لاكتشاف البنية والأنماط!\n• Hebbian Learning ← لتقليل الأبعاد (زي PCA).\n• Competitive Learning ← للتجميع التلقائي Clustering (زي SOFM)."
        },
        {
          type: "diagram",
          titleEn: "Classical Approach to Pattern Classification (Slide 46)",
          svg: `<svg viewBox="0 0 640 120" width="620" height="115" xmlns="http://www.w3.org/2000/svg" font-family="Inter, sans-serif">
            <defs><marker id="arrCL" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,1 L9,5 L0,9 z" fill="#1e3a5f"/></marker></defs>
            <text x="52" y="50" fill="#0284c7" font-size="12" font-weight="700" text-anchor="middle">Input pattern x</text>
            <text x="52" y="66" fill="#64748b" font-size="10.5" text-anchor="middle">(m-dim obs. space)</text>
            <rect x="132" y="24" width="160" height="62" rx="8" fill="#eef4fb" stroke="#1e3a5f" stroke-width="1.8"/>
            <text x="212" y="47" fill="#0f294a" font-size="12" font-weight="700" text-anchor="middle">Unsupervised Network</text>
            <text x="212" y="64" fill="#0f294a" font-size="11.5" text-anchor="middle">for Feature Extraction</text>
            <text x="212" y="79" fill="#64748b" font-size="10" text-anchor="middle">(Dimensionality Reduction)</text>
            <rect x="372" y="24" width="150" height="62" rx="8" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.8"/>
            <text x="447" y="49" fill="#0c4a6e" font-size="12" font-weight="700" text-anchor="middle">Supervised Network</text>
            <text x="447" y="67" fill="#0c4a6e" font-size="11.5" text-anchor="middle">for Classification</text>
            <line x1="100" y1="55" x2="128" y2="55" stroke="#1e3a5f" stroke-width="2.4" marker-end="url(#arrCL)"/>
            <line x1="292" y1="55" x2="368" y2="55" stroke="#1e3a5f" stroke-width="2.4" marker-end="url(#arrCL)"/>
            <line x1="522" y1="55" x2="564" y2="55" stroke="#1e3a5f" stroke-width="2.4" marker-end="url(#arrCL)"/>
            <text x="330" y="42" fill="currentColor" font-size="11" font-weight="700" text-anchor="middle">Feature y</text>
            <text x="330" y="74" fill="#64748b" font-size="10" text-anchor="middle">(q-dim)</text>
            <text x="598" y="52" fill="#0d9488" font-size="12" font-weight="700" text-anchor="middle">Outputs</text>
            <text x="598" y="68" fill="#64748b" font-size="10" text-anchor="middle">(r-dim)</text>
          </svg>`,
          captionAr: "النهج الكلاسيكي: نستخدم تقليل الأبعاد (Unsupervised) كخطوة تمهيدية لاستخراج الخصائص y من فضاء المشاهدة m، وبعدها نمررها لشبكة Supervised للتصنيف في فضاء القرار r!"
        },
        {
          type: "table",
          titleEn: "Learning Tasks Comparison: Supervised vs. Unsupervised (Slide 47):",
          headers: ["Aspect", "Supervised", "Unsupervised"],
          rows: [
            ["Goal", "Learn to predict an output when given an input vector", "Discover a good internal representation (find similarities & differences)"],
            ["Data", "Labeled examples (input, desired output)", "Unlabeled examples"],
            ["Tasks", "Pattern classification, Object recognition, Regression", "Clustering, Dimensionality reduction"],
            ["NN Models", "Perceptron, Adaline, Multilayer feed-forward NN, Radial basis function (RBF)", "Self-organizing maps (SOM), Hopfield networks, Principal Component Analysis (PCA)"]
          ],
          captionPrefix: "الترجمة والشرح:",
          captionAr: "مقارنة مهام التعلم بإشراف (`Supervised`) وبدون إشراف (`Unsupervised`):\n• الهدف: بإشراف نتعلم التنبؤ بالخرج من الدخل؛ وبدون إشراف نكتشف تمثيل داخلي جيد وأوجه التشابه والاختلاف في البيانات.\n• البيانات: بإشراف أمثلة موسومة (`Labeled`)؛ وبدون إشراف أمثلة غير موسومة (`Unlabeled`).\n• المهام: بإشراف التصنيف والتعرف على الأجسام والانحدار؛ وبدون إشراف التجميع (`Clustering`) وتقليل الأبعاد.\n• أشهر الشبكات: بإشراف `Perceptron` و `Adaline` و `MLP` و `RBF`؛ وبدون إشراف `SOM` و `Hopfield` و `PCA`."
        }
      ]
    },
    {
      id: "dl5-taxonomy",
      titleEn: "Four Basic Learning Rules & Complete Taxonomy of Neural Networks",
      isSupplement: false,
      slideRef: "Week 5 · Slides 48–50",
      blocks: [
        {
          type: "list",
          titleEn: "Four Basic Types of Learning Rules (Slides 48–49):",
          ordered: true,
          items: [
            { leadEn: "Hebbian", textEn: "(Unsupervised branch in Slide 48 tree)", arabicNote: "التعلم الهيبي — ضمن فرع التعلم بدون معلم في شجرة Slide 48." },
            { leadEn: "Error correction / Gradient descent", textEn: "(Supervised branch → Least Mean Square [LMS] & Backpropagation Algorithm)", arabicNote: "تصحيح الخطأ / انحدار التدرج — ضمن فرع التعلم بإشراف (يشمل `LMS` وخوارزمية `Backpropagation`)." },
            { leadEn: "Competitive", textEn: "(Unsupervised branch in Slide 48 tree)", arabicNote: "التعلم التنافسي — ضمن فرع التعلم بدون معلم في شجرة Slide 48." },
            { leadEn: "Stochastic learning", textEn: "(ex.: Boltzmann Machine — under Supervised branch in Slide 48 tree)", arabicNote: "التعلم الاحتمالي (مثل `Boltzmann Machine`) — ضمن فرع التعلم بإشراف في شجرة Slide 48." }
          ],
          footerPrefix: "ملحوظة Slide 49:",
          footerAr: "كل قاعدة من الأربعة يمكن تدريبها بـ معلم أو بدون معلم، ولها معمارية وخوارزمية تعلم خاصة بها."
        },
        {
          type: "callout",
          kind: "exam",
          titleAr: "اختصارات وتصنيف Slide 50 — مهمة جداً جداً في أسئلة الاختيار من متعدد!",
          textEn: "LAM = Linear Associative Memory   |   BAM = Bidirectional Associative Memory   |   BP = Backpropagation algorithm",
          textAr: "احفظ الثلاث اختصارات دول والتصنيف الرباعي اللي تحتهم لأنهم بيجوا مباشرة في الامتحانات!"
        },
        {
          type: "diagram",
          titleEn: "Taxonomy of Neural Networks — Architecture × Learning Method (Slide 50)",
          svg: `<svg viewBox="0 0 640 215" width="620" height="210" xmlns="http://www.w3.org/2000/svg" font-family="Inter, sans-serif">
            <rect x="215" y="8" width="210" height="34" rx="8" fill="#0f294a"/>
            <text x="320" y="30" fill="#fff" font-size="13" font-weight="700" text-anchor="middle">Neural Networks Taxonomy</text>
            <line x1="270" y1="42" x2="170" y2="70" stroke="#64748b" stroke-width="2"/>
            <line x1="370" y1="42" x2="470" y2="70" stroke="#64748b" stroke-width="2"/>
            <rect x="96" y="70" width="148" height="32" rx="7" fill="#1e40af"/>
            <text x="170" y="91" fill="#fff" font-size="13" font-weight="700" text-anchor="middle">Feedforward</text>
            <rect x="396" y="70" width="148" height="32" rx="7" fill="#0d9488"/>
            <text x="470" y="91" fill="#fff" font-size="13" font-weight="700" text-anchor="middle">Recurrent</text>
            <line x1="140" y1="102" x2="88" y2="128" stroke="#64748b" stroke-width="1.8"/>
            <line x1="200" y1="102" x2="246" y2="128" stroke="#64748b" stroke-width="1.8"/>
            <line x1="440" y1="102" x2="394" y2="128" stroke="#64748b" stroke-width="1.8"/>
            <line x1="500" y1="102" x2="552" y2="128" stroke="#64748b" stroke-width="1.8"/>
            <rect x="14" y="128" width="142" height="76" rx="8" fill="#eef4fb" stroke="#1e40af" stroke-width="1.5"/>
            <text x="85" y="148" fill="#be185d" font-size="12" font-weight="800" text-anchor="middle">Unsupervised</text>
            <text x="85" y="172" fill="#0f294a" font-size="12" font-weight="700" text-anchor="middle">PCA, LAM</text>
            <rect x="170" y="128" width="146" height="76" rx="8" fill="#eef4fb" stroke="#1e40af" stroke-width="1.5"/>
            <text x="243" y="148" fill="#be185d" font-size="12" font-weight="800" text-anchor="middle">Supervised</text>
            <text x="243" y="168" fill="#0f294a" font-size="11.5" font-weight="700" text-anchor="middle">Perceptron, LMS,</text>
            <text x="243" y="185" fill="#0f294a" font-size="11.5" font-weight="700" text-anchor="middle">MLP (BP)</text>
            <rect x="330" y="128" width="140" height="76" rx="8" fill="#ecfdf5" stroke="#0d9488" stroke-width="1.5"/>
            <text x="400" y="148" fill="#be185d" font-size="12" font-weight="800" text-anchor="middle">Unsupervised</text>
            <text x="400" y="168" fill="#064e3b" font-size="11.5" font-weight="700" text-anchor="middle">SOFM, ART,</text>
            <text x="400" y="185" fill="#064e3b" font-size="11.5" font-weight="700" text-anchor="middle">Hopfield, BAM</text>
            <rect x="484" y="128" width="144" height="76" rx="8" fill="#ecfdf5" stroke="#0d9488" stroke-width="1.5"/>
            <text x="556" y="148" fill="#be185d" font-size="12" font-weight="800" text-anchor="middle">Supervised</text>
            <text x="556" y="168" fill="#064e3b" font-size="11.5" font-weight="700" text-anchor="middle">Elman, Jordan,</text>
            <text x="556" y="185" fill="#064e3b" font-size="11.5" font-weight="700" text-anchor="middle">Boltzmann Machine</text>
          </svg>`,
          captionAr: "التصنيف الكامل للشبكات العصبية حسب المعمارية وطريقة التعلم:\n• أمامية (`Feedforward`) بدون إشراف: `PCA` و `LAM` — وبإشراف: `Perceptron` و `LMS` و `MLP (BP)`.\n• متكررة (`Recurrent`) بدون إشراف: `SOFM` و `ART` و `Hopfield` و `BAM` — وبإشراف: `Elman` و `Jordan` و `Boltzmann Machine`."
        }
      ]
    }
  ],
  mcqs: [
    {
      num: 1,
      questionEn: "Why do we need continuous activation functions in neural networks?",
      options: {
        A: "To remove all non-linearity from the network",
        B: "To introduce non-linearity, limit the output range, and make the neuron learnable",
        C: "To eliminate the input layer completely",
        D: "To prevent weights from ever changing"
      },
      answer: "B",
      hintAr: "عشان ندرب الشبكة بخوارزمية `Gradient Descent` و `Backpropagation`، محتاجين نحسب المشتقة (`derivative`) لدالة التفعيل. إيه المشكلة اللي بتحصل لو الدالة فيها قفزات حادة ومش متصلة؟",
      whyEn: "Slide 7: Activation (squashing) functions provide non-linearity, limit the domain, and a continuous function is needed to make the neuron learnable.",
      explanationAr: {
        summary: "بنحتاج دوال التنشيط المتصلة لـ 3 أسباب رئيسية: إضافة اللاخطية (Non-linearity)، وتحديد مدى الخرج (Squashing)، ولأن الاستمرارية (Continuity) ضرورية لجعل الخلية قابلة للتعلم!",
        details: [
          "بدون دالة متصلة قابلة للتفاضل (زي دالة Step)، منقدرش نستخدم خوارزميات التعلم المعتمدة على الـ Gradient."
        ],
        whyOthersWrong: "هي بتضيف اللاخطية مش بتزيلها (A)، و C و D غير صحيحين."
      }
    },
    {
      num: 2,
      questionEn: "Which activation function gives yₖ = f(netₖ) = netₖ (identity mapping)?",
      options: {
        A: "Sigmoid function",
        B: "Identity (linear) function",
        C: "Threshold (Step) function",
        D: "Softmax function"
      },
      answer: "B",
      hintAr: "المعادلة `yₖ = f(netₖ) = netₖ` معناها الخرج بيساوي الدخل زي ما هو بالظبط بدون أي تغيير (`y = x`). أنهي اسم دالة تفعيل بيوصف العلاقة دي؟",
      whyEn: "Slide 8: In a linear unit, yₖ = f(netₖ) = netₖ, which is called the identity mapping.",
      explanationAr: {
        summary: "دالة التطابق أو الدالة الخطية (Identity / Linear function) بتطلع المدخل الصافي زي ما هو بالظبط: yₖ = netₖ.",
        details: [
          "وهي أبسط مثال لدالة تنشيط وتُستخدم غالباً في مخرج مسائل الـ Regression."
        ],
        whyOthersWrong: "Sigmoid و Step و Softmax كلها دوال غير خطية بتحوّل وتقيّد المدخل."
      }
    },
    {
      num: 3,
      questionEn: "Which statement is TRUE about the Threshold (Step) function?",
      options: {
        A: "It was proposed by McCulloch and Pitts in 1943, exhibits the all-or-none property, and is NOT continuous",
        B: "It is continuously differentiable everywhere with slope a/4 at the origin",
        C: "Its output ranges from −1 to +1",
        D: "It normalizes K outputs into probabilities summing to 1"
      },
      answer: "A",
      hintAr: "افتكر خصائص دالة العتبة (`Threshold / Step`): بتقفز فجأة من `0` إلى `1` عند `v = 0`. فكّر هل هي متصلة وقابلة للتفاضل عند الصفر، وهل مداها أحادي القطب ولا ثنائي القطب؟",
      whyEn: "Slide 9: Proposed by McCulloch & Pitts (1943), outputs 1 if vₖ ≥ 0 and 0 if vₖ < 0 (all-or-none), and is discontinuous at v = 0.",
      explanationAr: {
        summary: "دالة العتبة (Step) اقترحها McCulloch و Pitts سنة 1943، مداها {0, 1}، تتميز بخاصية الكل أو لا شيء (all-or-none)، وهي غير متصلة (Not continuous) بسبب القفزة عند الصفر!",
        details: [
          "سؤال Slide 9: 'Is it continuous function?' ← الإجابة القاطعة: لأ (No)!"
        ],
        whyOthersWrong: "B يصف Sigmoid، و C يصف Signum/tanh، و D يصف Softmax."
      }
    },
    {
      num: 4,
      questionEn: "Using a Step function with threshold = 3, a neuron has input (3, 1, 0, −2) and weights (0.3, −0.1, 2.1, −1.1). What is the neuron's output?",
      options: {
        A: "0",
        B: "1",
        C: "3",
        D: "−1"
      },
      answer: "B",
      hintAr: "احسب الأول `net = Σ wᵢxᵢ` من المدخلات والأوزان المعطاة، وبعدين قارن الناتج بعتبة السؤال (`threshold = 3`): هل `net ≥ 3` (فيطلع `1`) ولا أقل من `3` (فيطلع `0`)؟",
      whyEn: "Slide 10: uₖ = 3(0.3) + 1(−0.1) + 0(2.1) + (−2)(−1.1) = 0.9 − 0.1 + 2.2 = 3; since 3 ≥ threshold 3, f(3) = 1.",
      explanationAr: {
        summary: "أولاً نحسب uₖ = 3(0.3) + 1(−0.1) + 0(2.1) + (−2)(−1.1) = 0.9 − 0.1 + 0 + 2.2 = 3. وبما إن uₖ = 3 ≥ العتبة 3، إذن دالة Step بتطلع f(3) = 1!",
        details: [
          "انتبه: 3 هو الـ net input (uₖ) مش الـ output!"
        ],
        whyOthersWrong: "3 (C) هو الـ net input قبل تطبيق الدالة، و −1 (D) ده لـ Signum مش Step، و 0 بتطلع بس لو أقل من 3."
      }
    },
    {
      num: 5,
      questionEn: "What is another common name for the Symmetric Threshold function with bi-polar output (+1 if vₖ ≥ 0, −1 if vₖ < 0)?",
      options: {
        A: "Logistic function",
        B: "Signum function",
        C: "Ramp function",
        D: "Softmax function"
      },
      answer: "B",
      hintAr: "الدالة دي بتطلع `+1` لو الدخل موجب أو صفر، و `−1` لو الدخل سالب — يعني بتطلع «إشارة» الرقم بس! إيه الاسم الرياضي الشهير للدالة دي؟",
      whyEn: "Slide 11: The symmetric threshold function (+1 / −1) is commonly referred to as the signum function.",
      explanationAr: {
        summary: "دالة العتبة المتماثلة ذات الخرج ثنائي القطب (+1 و −1) اسمها الشائع هو دالة الإشارة (Signum function).",
        details: [
          "تذكر: Step = uni-polar (0, 1) | Signum = bi-polar (−1, +1)."
        ],
        whyOthersWrong: "Logistic هي Sigmoid، و Ramp هي ReLU، و Softmax للاحتمالات متعددة الفئات."
      }
    },
    {
      num: 6,
      questionEn: "For the logistic sigmoid function yₖ = 1 / (1 + exp(−a vₖ)), what is the slope at the origin, and what happens as a → ∞?",
      options: {
        A: "Slope = a; becomes linear as a → ∞",
        B: "Slope = a/4; becomes a threshold (step) function as a → ∞",
        C: "Slope = 4a; becomes ReLU as a → ∞",
        D: "Slope = 0; becomes a constant 0.5 as a → ∞"
      },
      answer: "B",
      hintAr: "للدالة اللوجستية `y = 1 / (1 + e^(−a v))`، مشتقتها هي `a · y · (1 − y)`؛ عوّض عند نقطة الأصل (`v = 0` حيث `y = 0.5`) عشان تجيب الميل! وكمان تخيّل المنحنى لما الميل `a` يكبر لما لا نهاية هيتحول لشكل أنهي دالة؟",
      whyEn: "Slide 13: Slope at the origin equals a/4, and as the slope parameter a approaches infinity, the sigmoid becomes a threshold function.",
      explanationAr: {
        summary: "سؤال امتحان مشهور جداً من Slide 13: ميل دالة Sigmoid عند نقطة الأصل بيساوي a/4، وكل ما معامل الميل a يكبر ويقرب من ∞، المنحنى بيبقى حاد جداً ويتحول لدالة العتبة (Threshold/Step function)!",
        details: [
          "عند v = 0، قيمة السيجمايد = 0.5 ومشتقتها = a · σ(0)(1 − σ(0)) = a × 0.5 × 0.5 = a/4."
        ],
        whyOthersWrong: "باقي الاختيارات قيم خاطئة للميل وللنهاية عند ∞."
      }
    },
    {
      num: 7,
      questionEn: "Using the sigmoid function with slope a = 2 for a neuron with net input uₖ = 3, what is its output yₖ = 1 / (1 + e^(−2×3))?",
      options: {
        A: "0.500",
        B: "0.998",
        C: "0.002",
        D: "3.000"
      },
      answer: "B",
      hintAr: "قيمة `e^(−6)` صغيرة جداً جداً (حوالي `0.0025`)، فالمقام `1 + e^(−6)` أكبر من `1` بحاجة بسيطة جداً. ده يخلي ناتج الكسر قريب جداً من أنهي رقم؟",
      whyEn: "Slide 19: yₖ = 1 / (1 + e⁻⁶) ≈ 1 / (1 + 0.00248) ≈ 0.998.",
      explanationAr: {
        summary: "بالتعويض في قانون السيجمايد مع a = 2 و uₖ = 3: yₖ = 1 ÷ (1 + e⁻⁶) ≈ 1 ÷ 1.00248 ≈ 0.998.",
        details: [
          "ده المثال المحلول في Slide 19 من المحاضرة الخامسة."
        ],
        whyOthersWrong: "0.5 بتطلع عند uₖ = 0، و 0.002 بتطلع عند uₖ = −3، و 3 هو الـ net input."
      }
    },
    {
      num: 8,
      questionEn: "What is the output range of the Hyperbolic Tangent (tanh) sigmoid function?",
      options: {
        A: "0 to +1 (uni-polar)",
        B: "−1 to +1 (bi-polar)",
        C: "0 to +∞",
        D: "−∞ to +∞"
      },
      answer: "B",
      hintAr: "قارن بين دالة `tanh` ودالة `Sigmoid` اللوجستية: الـ `Sigmoid` مداها من `0` إلى `+1`، أما `tanh` فمتماثلة حوالين الصفر (ثنائية القطب) — يبقى مداها من كام لكام؟",
      whyEn: "Slide 14 & 21: Hyperbolic tangent sigmoid is an antisymmetric bi-polar activation function with range from −1 to +1.",
      explanationAr: {
        summary: "دالة الظل الزائدي (Hyperbolic tangent / tanh) هي دالة ثنائية القطب (Bi-polar) متماثلة عكسياً حول نقطة الأصل ومداها من −1 إلى +1.",
        details: [
          "معادلة السلايد: φ(v) = (1 − exp(−av)) / (1 + exp(−av))."
        ],
        whyOthersWrong: "0 إلى +1 (A) ده مدى Logistic sigmoid، و 0 إلى +∞ (C) ده مدى ReLU، و −∞ إلى +∞ (D) ده مدى Linear."
      }
    },
    {
      num: 9,
      questionEn: "How is the Rectified Linear Unit (ReLU / Ramp function) defined?",
      options: {
        A: "y = 1 for all v ≥ 0, and 0 otherwise",
        B: "y = v for v ≥ 0, and 0 for negative inputs",
        C: "y = −v for all inputs",
        D: "y = 1 / (1 + e⁻ᵛ)"
      },
      answer: "B",
      hintAr: "افتكر تعريف `ReLU` (أو دالة المنحدر `Ramp`): لو الدخل سالب بتصفّره (`0`)، ولو الدخل موجب بتسيبه زي ما هو (`v`). اختار الصيغة الرياضية المطابقة.",
      whyEn: "Slide 15: '0 for negative inputs, output equals input for non-negative inputs' (y = v if v ≥ 0, else 0).",
      explanationAr: {
        summary: "دالة ReLU (ويُطلق عليها أيضاً Ramp function أو linear threshold neurons) بتطلع 0 لأي مدخل سالب، وبتطلع المدخل نفسه v لأي مدخل غير سالب (v ≥ 0).",
        details: [
          "يعني ببساطة y = max(0, v)."
        ],
        whyOthersWrong: "A هي دالة Step، و D هي Sigmoid، و C خطية سالبة."
      }
    },
    {
      num: 10,
      questionEn: "For the standard Piecewise-Linear function (1 if v ≥ 0.5; v + 0.5 if −0.5 < v < 0.5; 0 if v ≤ −0.5), what is the output when v = 0.2?",
      options: {
        A: "0",
        B: "0.2",
        C: "0.7",
        D: "1"
      },
      answer: "C",
      hintAr: "بص على الفروع التلاتة في السؤال وشوف `v = 0.2` بتقع في أنهي فترة (`−0.5 < v < 0.5`)، وبعدين عوّض بيها في المعادلة المقابلة (`v + 0.5`).",
      whyEn: "Since −0.5 < 0.2 < 0.5, φ(0.2) = 0.2 + 0.5 = 0.7.",
      explanationAr: {
        summary: "بما إن v = 0.2 تقع في الفترة الوسطى (−0.5 < v < 0.5)، بنعوض في الفرع الأوسط: φ(v) = v + 0.5 = 0.2 + 0.5 = 0.7!",
        details: [
          "لو كانت v = 0.8 (≥ 0.5) كانت هتطلع 1، ولو v = −0.6 (≤ −0.5) كانت هتطلع 0."
        ],
        whyOthersWrong: "0.2 (B) ناتج نسيان إضافة 0.5، و 0 و 1 خاصين بالقيم خارج الفترة (−0.5, +0.5)."
      }
    },
    {
      num: 11,
      questionEn: "What does the Softmax activation function do, and where is it typically used?",
      options: {
        A: "Converts a vector of K real numbers into K probabilities in (0, 1) summing to 1; used in multiclass classification",
        B: "Sets all negative values to −1; used only in Hopfield networks",
        C: "Outputs unbounded continuous prices; used in regression",
        D: "Removes hidden layers from deep networks"
      },
      answer: "A",
      hintAr: "دالة `Softmax` بتاخد متجه أرقام خام (`logits`) وتحوله لتوزيع احتمالات كلها موجبة ومجموعها بيساوي `1`. فكّر بنحطها في أنهي طبقة ولأنهي نوع من مسائل التصنيف؟",
      whyEn: "Slides 17–18: Softmax (normalized exponential function) generalizes logistic sigmoid to K classes, producing probabilities in (0, 1) that sum to 1 for multiclass classification.",
      explanationAr: {
        summary: "دالة Softmax (الدالة الأسية المطبّعة) بتاخد متجه من K رقم حقيقي وتحوّله لتوزيع احتمالي من K احتمال، كل واحد بين 0 و 1 ومجموعهم = 1، وتُستخدم في الطبقة الأخيرة لمسائل التصنيف متعدد الفئات (Multiclass classification)!",
        details: [
          "القانون: σ(z)ⱼ = e^(zⱼ) / Σ e^(zₖ)."
        ],
        whyOthersWrong: "باقي الخيارات لا تنطبق على دالة Softmax."
      }
    },
    {
      num: 12,
      questionEn: "A two-input neuron has b = 1.2, W = [3, 2], and X = [−5, 6]ᵀ. What are its net input and its Symmetrical Threshold output?",
      options: {
        A: "net = −1.8; Symmetrical Threshold output = −1",
        B: "net = +1.8; Symmetrical Threshold output = +1",
        C: "net = −3.0; Symmetrical Threshold output = 0",
        D: "net = −1.8; Symmetrical Threshold output = 0"
      },
      answer: "A",
      hintAr: "احسب الأول `net = (3 × −5) + (2 × 6) + 1.2` بدقة. بعدين شوف إشارة الناتج، وانتبه إن دالة «العتبة المتماثلة» (`Symmetrical Threshold`) بتطلع `+1` أو `−1` مش `0`!",
      whyEn: "Slide 20: net = 3(−5) + 2(6) + 1.2 = −15 + 12 + 1.2 = −1.8; since −1.8 < 0, symmetrical threshold (signum) outputs −1.",
      explanationAr: {
        summary: "نحسب net = 3(−5) + 2(6) + 1.2 = −15 + 12 + 1.2 = −1.8. ولأن −1.8 < 0، دالة Symmetrical Threshold (Signum) بتطلع −1!",
        details: [
          "نفس المثال في Slide 20: للخطية = −1.8، ولـ tanh السلايد = (1 − e^1.8)/(1 + e^1.8) = −0.7163."
        ],
        whyOthersWrong: "D غلط لأن Symmetrical threshold مخرجاتها {−1, +1} مش 0 (الصفر ده في Step العادية)!"
      }
    },
    {
      num: 13,
      questionEn: "Which group of activation functions generates UNI-POLAR output signals (range 0 to +1)?",
      options: {
        A: "Threshold (Step), Piecewise-Linear, and Sigmoid (Logistic)",
        B: "Signum and Hyperbolic Tangent (tanh)",
        C: "Linear and ReLU",
        D: "Only Stochastic neurons"
      },
      answer: "A",
      hintAr: "معنى `Uni-polar` (أحادي القطب) إن الخرج كله في نطاق غير سالب من `0` إلى `+1` (عكس `Bi-polar` من `−1` إلى `+1`). استبعد أي اختيار فيه `Signum` أو `tanh` أو دوال غير محدودة.",
      whyEn: "Slide 21 explicitly states: the range of threshold, piecewise-linear, and sigmoid activation functions is from 0 to +1 (uni-polar).",
      explanationAr: {
        summary: "حسب Slide 21: دوال Threshold و Piecewise-Linear و Sigmoid مداها من 0 إلى +1 وتنتج إشارات أحادية القطب (Uni-polar).",
        details: [
          "أما Signum و tanh فمداها من −1 إلى +1 (Bi-polar / Antisymmetric)."
        ],
        whyOthersWrong: "B دوال ثنائية القطب (Bi-polar)، و C مداها غير محدود للأعلى."
      }
    },
    {
      num: 14,
      questionEn: "In the Stochastic Model of a Neuron with P(v) = 1 / (1 + e^(−v/T)), what does parameter T control, and what happens when T → 0?",
      options: {
        A: "T controls the number of layers; when T → 0 the network has zero layers",
        B: "T controls the noise level (uncertainty in firing); when T → 0 the model reduces to the deterministic model",
        C: "T controls the learning rate; when T → 0 the output becomes completely random",
        D: "T controls the batch size; when T → 0 the neuron outputs 0"
      },
      answer: "B",
      hintAr: "في النموذج الاحتمالي للخلية `P(v) = 1 / (1 + e^(−v/T))`، المعامل `T` بيتحكم في درجة العشوائية/الحرارة. تخيّل لما `T → 0`: الأس `−v/T` بيروح لـ `±∞`، فالدالة بتفقد عشوائيتها وتتحول لأي دالة حتمية؟",
      whyEn: "Slide 24: T controls the noise level / uncertainty in firing; as T → 0, P(v) becomes a sharp step and the model reduces to the deterministic model.",
      explanationAr: {
        summary: "في النموذج الاحتمالي للخلية (Stochastic neuron)، المعامل T (يشبه درجة الحرارة) بيتحكم في مستوى الضوضاء وعدم اليقين في الإطلاق. وعندما T → 0، تختفي العشوائية تماماً ويتحول النموذج إلى النموذج الحتمي (Deterministic model)!",
        details: [
          "ملحوظة: في النموذج الحتمي العوامل غير المؤكدة خارجية (External)، أما في النموذج الاحتمالي فهي مدمجة داخل الموديل (Built into the model)."
        ],
        whyOthersWrong: "A و C و D تفسيرات غير صحيحة لدور المعامل T."
      }
    },
    {
      num: 15,
      questionEn: "Which statement is TRUE about Feedforward Networks?",
      options: {
        A: "Neurons within the same layer are fully connected to each other",
        B: "They are hierarchical, unidirectional, have no same-layer connections, and have no loops",
        C: "They must contain at least one feedback loop",
        D: "Connections are always bidirectional and symmetrical"
      },
      answer: "B",
      hintAr: "في الشبكات الأمامية (`Feedforward Networks`)، اتجاه تدفق الإشارة بيبقى إزاي؟ هل فيها حلقات راجعة للخلف ولا الإشارة بتمشي في اتجاه واحد بس من الدخل للخرج؟",
      whyEn: "Slide 26: Feedforward networks are hierarchical (separate layers), have no connections within the same layer, no loops, and unidirectional connections.",
      explanationAr: {
        summary: "خصائص شبكات Feedforward من Slide 26: هرمية في طبقات منفصلة، مفيش اتصالات بين خلايا نفس الطبقة، مفيش حلقات (No loops)، والاتصالات أحادية الاتجاه للأمام فقط (Unidirectional).",
        details: [
          "كل طبقة تستقبل من الطبقة السابقة وتسلم للطبقة التالية فقط."
        ],
        whyOthersWrong: "C يصف Recurrent networks، و D يصف Hopfield/Boltzmann، و A يخالف شرط عدم وجود اتصال في نفس الطبقة."
      }
    },
    {
      num: 16,
      questionEn: "Why is a network with an input layer of source nodes and an output layer of neurons called a 'Single-Layer' Feedforward Network?",
      options: {
        A: "Because the output layer performs no computation",
        B: "Because we do NOT count the input layer since no computation is performed there",
        C: "Because it can only have one single input node",
        D: "Because it has one hidden layer and zero output layers"
      },
      answer: "B",
      hintAr: "افتكر قاعدة عدّ الطبقات في المحاضرة الخامسة: طبقة الدخل (`input source nodes`) ما بتعملش أي عمليات حسابية (لا أوزان ولا تفعيل)، عشان كده بنعدّ إيه بس لما نسمّي الشبكة؟",
      whyEn: "Slide 27: We do not count the input layer of source nodes because no computation is performed there — 'single-layer' refers to the output layer.",
      explanationAr: {
        summary: "تُسمى 'طبقة واحدة' (Single-layer) لأننا لا نعد طبقة الإدخال (Input layer) بسبب إنه لا يتم فيها أي عمليات حسابية — والطبقة الوحيدة المحسوبة هي طبقة الإخراج (Output layer)!",
        details: [
          "نفس القاعدة: شبكة 10-4-2 فيها طبقة مخفية + طبقة إخراج = طبقتين حسابيتين (Multilayer)."
        ],
        whyOthersWrong: "الحساب بيتم في طبقة الإخراج مش العكس (A غلط)، وممكن يكون فيها n مدخل مش واحد بس (C غلط)."
      }
    },
    {
      num: 17,
      questionEn: "In the weight matrix W of a single-layer feedforward network O = F(W X), what do row i and column j represent?",
      options: {
        A: "Row i represents weights associated with output node Oᵢ; column j represents weights associated with input node Xⱼ",
        B: "Row i represents input node Xᵢ; column j represents output node Oⱼ",
        C: "Both rows and columns represent biases only",
        D: "Row i represents hidden layers; column j represents activation functions"
      },
      answer: "A",
      hintAr: "اكتب ناتج العنصر رقم `i` في ضرب المصفوفة `W X`: هو `Σⱼ wᵢⱼ xⱼ`. لاحظ مين اللي بيمثله الصف `i` (أنهي خلية خرج) ومين اللي بيمثله العمود `j` (أنهي مدخل).",
      whyEn: "Slide 28: Row i (Wᵢ₁..Wᵢₙ) holds weights for output node Oᵢ; Column j (W₁ⱼ..Wₘⱼ) holds weights for input node Xⱼ.",
      explanationAr: {
        summary: "حسب معادلة Slide 28: الصف رقم i (Wᵢ₁, ..., Wᵢₙ) يمثل الأوزان المرتبطة بعقدة الخرج Oᵢ، والعمود رقم j (W₁ⱼ, ..., Wₘⱼ) يمثل الأوزان المرتبطة بعقدة الدخل Xⱼ!",
        details: [
          "راجعها من ضرب المصفوفات: عشان تحسب Oᵢ بتضرب الصف i في متجه المدخلات X."
        ],
        whyOthersWrong: "B عكس الصف والعمود، و C و D غير صحيحين."
      }
    },
    {
      num: 18,
      questionEn: "What does '10-4-2 network' mean, and when is a multilayer feedforward network called 'partially connected'?",
      options: {
        A: "10 hidden, 4 input, 2 output; partially connected means it has feedback loops",
        B: "10 input source nodes, 4 hidden neurons, 2 output neurons; partially connected means some weight connections are missing",
        C: "10 layers, 4 biases, 2 weights; partially connected means no bias is used",
        D: "10 output nodes, 4 hidden layers, 2 inputs; partially connected means unidirectional"
      },
      answer: "B",
      hintAr: "اقرأ الأرقام `10-4-2` من الشمال لليمين (دخل ← مخفية ← خرج). وكمان فرّق بين «متصلة كلياً» (كل خلية متصلة بكل خلايا الطبقة اللي بعدها) وبين «متصلة جزئياً» (`partially connected`).",
      whyEn: "Slide 29: A 10-4-2 network has 10 source nodes, 4 hidden neurons, and 2 output neurons; it is partially connected if some connections between adjacent layers are missing.",
      explanationAr: {
        summary: "شبكة 10-4-2 معناها 10 عقد إدخال (Source nodes) ← 4 خلايا مخفية (Hidden) ← 2 خلية إخراج (Output). وتسمى Partially connected لو بعض وصلات الأوزان بين الطبقات المتجاورة ناقصة (مفقودة)، وإلا فهي Fully connected.",
        details: [
          "الترتيب دايماً من اليسار لليمين: Input - Hidden - Output."
        ],
        whyOthersWrong: "A و C و D خلطوا الترتيب ومعنى Partially connected."
      }
    },
    {
      num: 19,
      questionEn: "Which properties accurately describe a Hopfield Network?",
      options: {
        A: "Hierarchical multilayer network with self-feedback loops",
        B: "Symmetrical bidirectional connections, single layer (I/P & O/P), NO hidden layer, NO hierarchical arrangement, and NO self-feedback loops",
        C: "Feedforward network trained with backpropagation",
        D: "Symmetrically connected network WITH hidden units"
      },
      answer: "B",
      hintAr: "شبكة `Hopfield` نوع خاص من الشبكات الراجعة لها وصلات متماثلة ثنائية الاتجاه — افتكر تفاصيلها المميزة في السلايد: هل فيها طبقة مخفية ولا طبقة واحدة؟ وهل فيها حلقات راجعة لنفس الخلية (`self-feedback`) ولا لأ؟",
      whyEn: "Slide 32: Hopfield is a special recurrent network with symmetrical bidirectional weights, no hierarchy, single layer, no hidden layer, and no self-feedback loops.",
      explanationAr: {
        summary: "شبكة Hopfield نوع خاص من الشبكات المتكررة تتميز بـ: وصلات متماثلة وثنائية الاتجاه (نفس الوزن في الاتجاهين)، بدون ترتيب هرمي، طبقة واحدة (دخل وخرج معاً)، بدون طبقة مخفية، وبدون حلقات ذاتية (No self-feedback loops)!",
        details: [
          "انتبه جداً: اللي فيها Hidden units ووصلات متماثلة هي Boltzmann Machine (الاختيار D)، أما Hopfield فبدون Hidden layer!"
        ],
        whyOthersWrong: "D يصف Boltzmann Machine، و A و C يتعارضان مع بنية Hopfield."
      }
    },
    {
      num: 20,
      questionEn: "How do Boltzmann Machines compare to Hopfield networks and general Recurrent Neural Networks?",
      options: {
        A: "Boltzmann machines have hidden units, are much more powerful than Hopfield nets, less powerful than general RNNs, and have a beautifully simple learning algorithm",
        B: "Boltzmann machines have no hidden units and are weaker than Hopfield nets",
        C: "Boltzmann machines are strictly feedforward networks",
        D: "Boltzmann machines are more powerful than all general RNNs"
      },
      answer: "A",
      hintAr: "قارن بين قوة `Boltzmann Machines` وبين شبكات `Hopfield` (بسبب إضافة الوحدات المخفية) وبين الشبكات الراجعة العامة (`general RNNs`) — هل هي أقوى من الاتنين ولا مكانها في النص بينهم؟",
      whyEn: "Slide 34: Boltzmann machines are symmetrically connected networks with hidden units — more powerful than Hopfield nets, less powerful than RNNs, with a simple learning algorithm.",
      explanationAr: {
        summary: "آلات بولتزمان (Boltzmann Machines) هي شبكات متصلة بشكل متماثل ومعاها وحدات مخفية (Visible + Hidden)، فبقت أقوى بكتير من Hopfield، لكنها أقل قوة من الشبكات المتكررة العامة (RNNs)، وميزتها إن لها خوارزمية تعلم بسيطة جداً!",
        details: [
          "الترتيب حسب القوة من Slide 34: Hopfield < Boltzmann Machines < General RNNs."
        ],
        whyOthersWrong: "B و C و D تخالف المقارنة المباشرة في Slide 34."
      }
    },
    {
      num: 21,
      questionEn: "For the single-loop feedback signal-flow graph where yₖ(n) = A[x'ⱼ(n)] and x'ⱼ(n) = xⱼ(n) + B[yₖ(n)], what is the resulting equation for yₖ(n)?",
      options: {
        A: "yₖ(n) = (A / (1 + AB)) [xⱼ(n)]",
        B: "yₖ(n) = (A / (1 − AB)) [xⱼ(n)]",
        C: "yₖ(n) = (1 − AB) / A · [xⱼ(n)]",
        D: "yₖ(n) = (A + B) [xⱼ(n)]"
      },
      answer: "B",
      hintAr: "عوّض بالمعادلة التانية جوه الأولى: `yₖ = A xⱼ + A B yₖ`. بعدين انقل حد `A B yₖ` للطرف الشمال بإشارة سالبة، وخد `yₖ` عامل مشترك، واقسم عشان تجيب `yₖ` لوحدها!",
      whyEn: "Slide 35: Substituting x'ⱼ(n) gives yₖ = A xⱼ + AB yₖ → yₖ(1 − AB) = A xⱼ → yₖ(n) = (A / (1 − AB))[xⱼ(n)].",
      explanationAr: {
        summary: "بالتعويض: yₖ = A(xⱼ + B yₖ) = A xⱼ + AB yₖ ← ننقل AB yₖ للطرف التاني: yₖ(1 − AB) = A xⱼ ← نقسم على (1 − AB): إذن yₖ(n) = (A / (1 − AB))[xⱼ(n)]!",
        details: [
          "انتبه لإشارة الناقص في المقام (1 − AB) لأن التغذية الراجعة هنا موجبة (+ B[yₖ])!"
        ],
        whyOthersWrong: "A فيها علامة (+) في المقام بالخطأ، و C مقلوب الكسر، و D جمع خاطئ."
      }
    },
    {
      num: 22,
      questionEn: "In Supervised Learning (Learning with a Teacher), the connection weights are modified depending on which three quantities?",
      options: {
        A: "Only the input signal",
        B: "The input signal received, the actual output value, and the desired response",
        C: "Only the number of hidden layers",
        D: "Only random noise T"
      },
      answer: "B",
      hintAr: "في التعلم بإشراف المعلم، الشبكة بتقارن اللي طلعته فعلياً باللي كان المفروض تطلعه عشان تحسب الخطأ، ومعاهم الإشارة اللي دخلت للخلية عشان تعرف تعدّل أنهي أوزان. دوّر على الاختيار اللي يجمع التلات كميات دول.",
      whyEn: "Slide 41: Weights are modified depending on (1) input signal received, (2) actual output value, and (3) desired response — forming a closed-loop feedback system.",
      explanationAr: {
        summary: "في التعلم بوجود معلم (Supervised Learning)، تعديل الأوزان يعتمد على 3 حاجات: (1) إشارة الإدخال، (2) المخرج الفعلي للشبكة، (3) الاستجابة المطلوبة من المعلم — وده بيشكّل Closed-loop feedback system!",
        details: [
          "بعكس Unsupervised Learning اللي بتعدّل الأوزان بناءً على الإدخال فقط (الاختيار A)!"
        ],
        whyOthersWrong: "A يصف Unsupervised Learning مش Supervised Learning."
      }
    },
    {
      num: 23,
      questionEn: "Which two unsupervised learning algorithms are paired with Dimensionality Reduction (similar to PCA) and Clustering (e.g., SOFM) respectively?",
      options: {
        A: "Backpropagation and LMS",
        B: "Hebbian Learning (Dimensionality reduction / PCA) and Competitive Learning (Clustering / SOFM)",
        C: "Perceptron and Adaline",
        D: "Softmax and Cross-Entropy"
      },
      answer: "B",
      hintAr: "استبعد خوارزميات التعلم بإشراف ودوال الخسارة عشان تحصر اختيارك في خوارزميتين من التعلم «غير الخاضع للإشراف» (`unsupervised`): واحدة لتقليل الأبعاد شبه `PCA` والتانية للتجميع زي `SOFM`.",
      whyEn: "Slide 45: Hebbian learning is used for dimensionality reduction (similar to PCA), and Competitive learning is used for clustering (e.g., Self-Organizing Feature Maps, SOFM).",
      explanationAr: {
        summary: "في Unsupervised Learning (Slide 45): تعلم هيب (Hebbian Learning) يُستخدم لتقليل الأبعاد ويشبه PCA، والتعلم التنافسي (Competitive Learning) يُستخدم للـ Clustering وأشهر نماذجه خرائط التنظيم الذاتي SOFM!",
        details: [
          "وفي Slide 46: تقليل الأبعاد Unsupervised يُستخدم كخطوة تمهيدية (Feature extraction) قبل شبكة تصنيف Supervised."
        ],
        whyOthersWrong: "Backpropagation و LMS و Perceptron و Adaline كلها خوارزميات Supervised."
      }
    },
    {
      num: 24,
      questionEn: "What are the FOUR basic types of learning rules listed in Lecture 5?",
      options: {
        A: "Linear, Step, Sigmoid, and ReLU",
        B: "Hebbian, Error correction (Gradient descent), Competitive, and Stochastic learning",
        C: "Input, Hidden, Output, and Bias",
        D: "Accuracy, Precision, Recall, and F1"
      },
      answer: "B",
      hintAr: "السؤال عايز الأربعة أنواع الأساسية لـ «قواعد التعلم» (`learning rules`) اللي بتحدد إزاي الأوزان بتتحدث — استبعد الاختيارات اللي بتعدّ دوال تفعيل أو أسماء طبقات أو مقاييس تقييم!",
      whyEn: "Slide 49 lists the four basic types of learning rules: (1) Hebbian, (2) Error correction / Gradient descent, (3) Competitive, and (4) Stochastic learning (e.g., Boltzmann Machine).",
      explanationAr: {
        summary: "الأنواع الأربعة الأساسية لقواعد التعلم (Slide 49) هي: 1) Hebbian، 2) Error correction / Gradient descent (تشمل LMS و Backpropagation)، 3) Competitive، 4) Stochastic learning (مثال: Boltzmann Machine).",
        details: [
          "لاحظ إن Slide 49 تذكر إن كل واحدة منها يمكن تدريبها بمعلم أو بدون معلم ولها معمارية وخوارزمية خاصة."
        ],
        whyOthersWrong: "A دوال تنشيط، C طبقات شبكة، و D مقاييس تقييم."
      }
    },
    {
      num: 25,
      questionEn: "According to the Taxonomy of Neural Networks (Slide 50), which group belongs to RECURRENT + SUPERVISED, and what do LAM and BAM stand for?",
      options: {
        A: "Perceptron, LMS, MLP(BP); LAM = Learning Activation Model, BAM = Basic Artificial Memory",
        B: "Elman, Jordan, Boltzmann Machine; LAM = Linear Associative Memory, BAM = Bidirectional Associative Memory",
        C: "SOFM, ART, Hopfield, BAM; LAM = Layer Average Matrix, BAM = Backprop Activation Map",
        D: "PCA, LAM; BAM = Binary Adaptive Model"
      },
      answer: "B",
      hintAr: "اقسم السؤال لجزئين: الأول استبعد الشبكات الأمامية (`Perceptron`, `MLP`) والشبكات غير الخاضعة للإشراف (`SOFM`, `ART`, `PCA`) عشان تلاقي المجموعة الراجعة الخاضعة للإشراف؛ والتاني طابق اختصارات الذاكرة الترابطية `LAM` و `BAM`.",
      whyEn: "Slide 50 Taxonomy: Recurrent + Supervised = (Elman, Jordan, Boltzmann Machine); Recurrent + Unsupervised = (SOFM, ART, Hopfield, BAM); Feedforward + Supervised = (Perceptron, LMS, MLP(BP)); Feedforward + Unsupervised = (PCA, LAM). LAM = Linear Associative Memory, BAM = Bidirectional Associative Memory.",
      explanationAr: {
        summary: "من شجرة التصنيف الكاملة في Slide 50:\n• Recurrent + Supervised = Elman, Jordan, Boltzmann Machine.\n• والاختصارات: LAM = Linear Associative Memory، و BAM = Bidirectional Associative Memory، و BP = Backpropagation algorithm.",
        details: [
          "راجع الأربع فروع كاملة: Feedforward Unsupervised (PCA, LAM) | Feedforward Supervised (Perceptron, LMS, MLP(BP)) | Recurrent Unsupervised (SOFM, ART, Hopfield, BAM) | Recurrent Supervised (Elman, Jordan, Boltzmann Machine)."
        ],
        whyOthersWrong: "A هي Feedforward Supervised، و C هي Recurrent Unsupervised، و D هي Feedforward Unsupervised — بالإضافة لتخمينات خاطئة للاختصارات."
      }
    }
  ]
});
