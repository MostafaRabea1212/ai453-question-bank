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
          textEn: "Corresponding form of a sigmoid function with range from −1 to +1:\nSlide 14 formula:  φ(v) = (1 − exp(−av)) / (1 + exp(−av))\n\nMathematical Note: Strictly speaking, (1 − exp(−av)) / (1 + exp(−av)) is the bipolar sigmoid equal to tanh(av / 2), whereas the standard mathematical tanh(av) is (1 − exp(−2av)) / (1 + exp(−2av)). Keep the Slide 14 formula in mind for exam parity with the lecture's worked examples.",
          arabicPrefix: "الشرح:",
          arabicNote: "النسخة ثنائية القطب من السيجمايد (مداها من `−1` إلى `+1`). ملاحظة رياضية مهمة جداً: صيغة السلايد `(1 − exp(−av)) / (1 + exp(−av))` تساوي رياضياً دالة السيجمايد ثنائية القطب `tanh(av / 2)`، بينما دالة `tanh(av)` القياسية هي `(1 − exp(−2av)) / (1 + exp(−2av))`؛ احفظ صيغة السلايد لمطابقة أرقام مسائل المحاضرة (مثل `−0.7163` في `Slide 20`) مع فهم الفرق الرياضي!"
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
          textEn: "A function whose graph is composed of straight-line sections:\nGeneral form:  f(x) = 0 if x ≤ xₘᵢₙ | mx + b if xₘᵢₙ < x < xₘₐₓ | 1 if x ≥ xₘₐₓ.\nStandard form: yₖ = φ(vₖ) = 1 if vₖ ≥ 1/2 | vₖ + 0.5 if −1/2 < vₖ < 1/2 | 0 if vₖ ≤ −1/2.",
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
          formula: "σ(z)ⱼ = exp(zⱼ) / Σₖ₌₁ᴷ exp(zₖ)    for j = 1, ..., K",
          latex: "\\sigma(\\mathbf{z})_j = \\frac{e^{z_j}}{\\sum_{k=1}^{K} e^{z_k}}, \\qquad j = 1, \\dots, K",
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
            { titleEn: "Step 2: Apply Sigmoid (a = 2)", math: "yₖ = φ(3) = 1 / (1 + exp(−2×3)) = 1 / (1 + e⁻⁶) ≈ 0.998", noteAr: "عوضنا بـ `a = 2` و `v = 3` في قانون السيجمايد، والخرج طلع تقريباً `0.998` (قريب جداً من `1`)." }
          ],
          finalAnswer: "yₖ ≈ 0.998"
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
            { titleEn: "i. Symmetrical Threshold (Signum)", math: "y = Symmetrical Threshold(−1.8) = −1   (since −1.8 < 0)", noteAr: "بما إن −1.8 أقل من الصفر، دالة Signum بتطلع −1." },
            { titleEn: "ii. Linear Transfer Function", math: "y = linear(−1.8) = −1.8", noteAr: "الدالة الخطية بتطلع الـ net زي ما هو (−1.8)." },
            { titleEn: "iii. Hyperbolic Tangent Sigmoid (Slide Formula)", math: "y = (1 − exp(−(−1.8))) / (1 + exp(−(−1.8)))\n  = (1 − exp(1.8)) / (1 + exp(1.8)) ≈ −0.7163", noteAr: "عوضنا بـ `v = −1.8` في صيغة السلايد `(1 − exp(−v)) / (1 + exp(−v))` فطلع الناتج تقريباً `−0.7163`. ملاحظة رياضية: هذه الصيغة تساوي السيجمايد ثنائي القطب `tanh(v / 2) = tanh(−0.9) ≈ −0.7163`، بينما دالة `tanh(−1.8)` القياسية `(1 − exp(−2v)) / (1 + exp(−2v))` تعطي `≈ −0.9468`." }
          ],
          finalAnswer: "(i) −1   |   (ii) −1.8   |   (iii) ≈ −0.7163  (Slide 20 bipolar sigmoid; standard tanh(−1.8) ≈ −0.9468)"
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
          formula: "x = +1  with probability P(v)\nx = −1  with probability 1 − P(v)\nwhere  P(v) = 1 / (1 + exp(−v / T))",
          latex: "P(v) = \\frac{1}{1 + e^{-v/T}}, \\qquad x = \\begin{cases} +1 & \\text{with probability } P(v) \\\\ -1 & \\text{with probability } 1 - P(v) \\end{cases}",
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
          formula: "O = F( W · X )\n[O₁ ... Oₘ]ᵀ = F( W (m × n) · [X₁ ... Xₙ]ᵀ )",
          latex: "\\mathbf{O} = F(\\mathbf{W}\\mathbf{X}), \\qquad \\begin{bmatrix} O_1 \\\\ \\vdots \\\\ O_m \\end{bmatrix} = F\\!\\left( \\mathbf{W}_{m \\times n} \\begin{bmatrix} X_1 \\\\ \\vdots \\\\ X_n \\end{bmatrix} \\right)",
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
          latex: "y_k(n) = \\frac{A}{1 - AB}\\, x_j(n)",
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
      hintAr: {
        questionExplain: "السؤال بيسأل عن السبب الأساسي لاحتياجنا لدوال تنشيط متصلة (`Continuous Activation Functions`) داخل الشبكات العصبية حسب ما اتشرح في المحاضرة الخامسة (`Slide 7`): إيه الثلاث أدوار اللي بتقدمها دالة التنشيط المتصلة للخلية العصبية؟",
        conceptClue: "فكّر في ثلاث مشاكل هتحصل لو مفيش دالة تنشيط متصلة: (1) لو الشبكة كلها جمع وضرب خطي بس، مهما زودت طبقات هتفضل دالة خطية واحدة محدودة القدرة! (2) قيم المجموع الموزون ممكن تكبر للانهاية فلازم نكبسها (`Squash`) في نطاق محدود. (3) عشان نستخدم التفاضل (`Gradient`) لتعديل الأوزان وتدريب الخلية، لازم الدالة تكون متصلة وقابلة للتفاضل!",
        watchOut: "انتبه لفخ عكس الكلمة: دالة التنشيط هدفها «إضافة» اللاخطية مش «إزالتها»، وهدفها جعل الأوزان قابلة للتعلم والتعديل مش تجميدها!"
      },
      whyEn: "Slide 7: Activation (squashing) functions provide non-linearity, limit the domain, and a continuous function is needed to make the neuron learnable.",
      explanationAr: {
        questionExplain: "السؤال بيختبر فهمك لجوهر الجزء الأول من المحاضرة الخامسة (`Slide 7` — `Why do we need activation functions?`): إيه الوظائف الأساسية اللي بتؤديها دالة التنشيط المتصلة (`Continuous Activation / Squashing Function`) عشان الخلية العصبية تكون مفيدة وقابلة للتدريب.",
        summary: "نحتاج دوال التنشيط المتصلة لثلاثة أسباب جوهرية في `Slide 7`: (1) إدخال اللاخطية (`Non-linearity`) للشبكة، (2) تقييد وحصر مدى الخرج (`Limit the output range / Squashing`)، و (3) جعل الخلية قابلة للتعلم (`Learnable`) لأن الاستمرارية شرط للتفاضل وحساب التدرج (`Gradient`).",
        details: [
          "السبب الأول — اللاخطية (`Non-linearity`): لو كل الطبقات كانت دوال خطية فقط، تركيب أي عدد من الدوال الخطية يساوي في النهاية دالة خطية واحدة، وبالتالي الشبكة العميقة تفقد ميزتها وما تقدرش تتعلم حدود قرار منحنية ومعقدة.",
          "السبب الثاني — تقييد المجال (`Squashing / Limiting Domain`): بدون دالة تنشيط، ناتج `vₖ = Σ wₖⱼ xⱼ + bₖ` ممكن يكبر أو يصغر بلا حدود؛ دالة الكبس بتحصر الخرج في نطاق مستقر ومنضبط زي `[0, 1]` أو `[−1, +1]`.",
          "السبب الثالث — قابلية التعلم (`Learnability requires continuity`): عشان ندرّب الشبكة بالـ `Gradient Descent` و `Backpropagation`، محتاجين نشتق دالة التنشيط؛ الدوال غير المتصلة زي `Step` فيها قفزة حادة ومشتقتها صفر في كل مكان وغير معرّفة عند الصفر، فعشان كده الاستمرارية (`Continuity`) أساسية للتعلم.",
          "القاعدة الذهبية للامتحان من `Slide 7`: احفظ المثلث ده لدالة التنشيط: `Non-linearity` + `Squashing (Limit Range)` + `Continuity → Learnable`."
        ],
        whyOthersWrong: "• الاختيار (A): غلط لأنه عكس الوظيفة الأولى بالظبط — دوال التنشيط بتُستخدم لـ «إضافة» اللاخطية (`Introduce non-linearity`) مش لإزالتها!\n• الاختيار (C): غلط لأن طبقة الإدخال (`Input Layer`) ضرورية لاستقبال البيانات من البيئة ودالة التنشيط لا تلغيها أبداً.\n• الاختيار (D): غلط لأن الاستمرارية بتخلي الأوزان قابلة للتعديل والتعلم (`Learnable`) مش تمنع تغيرها!"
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
      hintAr: {
        questionExplain: "السؤال بيديك معادلة دالة تنشيط بسيطة جداً من `Slide 8`: `yₖ = f(netₖ) = netₖ`، يعني بتعمل «تطابق مباشر» (`Identity Mapping`) وبتسألك إيه اسم دالة التنشيط اللي معادلتها كده؟",
        conceptClue: "بص على المعادلة نفسها: الدخل هو `netₖ` والخرج `yₖ` طلع هو نفسه `netₖ` بالظبط من غير أي تغيير أو كبس أو تقطيع! رياضياً، الدالة `f(x) = x` خط مستقيم ميله `1` بيمر بنقطة الأصل، واسمها مكتوب حرفياً كإشارة جوه نص السؤال (`Identity Mapping`).",
        watchOut: "ما تختارش دوال الكبس المشهورة زي `Sigmoid` أو `Softmax` لمجرد إنك متعود تشوفها كتير؛ الدوال دي بتغيّر قيمة `netₖ` وتحصرها بين `0` و `1`، بعكس المعادلة المطلوبة هنا."
      },
      whyEn: "Slide 8: In a linear unit, yₖ = f(netₖ) = netₖ, which is called the identity mapping.",
      explanationAr: {
        questionExplain: "السؤال بيختبر أول دالة تنشيط في المحاضرة الخامسة (`Slide 8`): لما الخلية العصبية تطلّع المدخل الصافي زي ما هو بالظبط وفق المعادلة `yₖ = f(netₖ) = netₖ` (تطبيق التطابق `Identity Mapping`)، إيه اسم دالة التنشيط دي.",
        summary: "الدالة اللي بتعطي `yₖ = f(netₖ) = netₖ` هي دالة التطابق أو الدالة الخطية (`Identity / Linear Function`)، وهي أبسط مثال لوحدة عصبية خطية بتمرر المدخل الصافي للخرج بدون أي تعديل.",
        details: [
          "في الوحدة الخطية (`Linear Unit`)، الرسم البياني لعلاقة `yₖ` مقابل `netₖ` بيكون خط مستقيم بزاوية `45°` (ميله `1`) ويمر بنقطة الأصل `(0, 0)`، ومداه مفتوح من `−∞` إلى `+∞`.",
          "عملياً، رغم إننا مش بنستخدم الـ `Identity Function` في الطبقات المخفية (لأنها ما بتضيفش لاخطية)، إلا إنها الدالة القياسية في طبقة الإخراج (`Output Layer`) لمسائل الانحدار (`Regression`) لما نحتاج نتوقع رقم حقيقي مستمر زي سعر بيت أو درجة حرارة.",
          "في مثال `Slide 20` لما حسبنا `net = −1.8` وطبّقنا الدالة الخطية، الخرج طلع فوراً `y = linear(−1.8) = −1.8` من غير أي حسابات إضافية.",
          "اربط المصطلحين ببعض للامتحان: `Identity Function` = `Linear Function` = `yₖ = netₖ`."
        ],
        whyOthersWrong: "• الاختيار (A): غلط لأن `Sigmoid` معادلتها `1 / (1 + exp(−a vₖ))` وبتكبس الخرج بين `0` و `1` ومش بتطلع `netₖ` زي ما هو.\n• الاختيار (C): غلط لأن `Threshold (Step)` بتطلع `0` أو `1` فقط حسب إشارة `vₖ` ومش `netₖ`.\n• الاختيار (D): غلط لأن `Softmax` بتحول متجه من `K` أرقام لاحتمالات موجبة مجموعها `1` باستخدام الدالة الأسية."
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
      hintAr: {
        questionExplain: "السؤال بيسأل: أي عبارة من العبارات الأربعة هي الصحيحة (`TRUE`) بخصوص دالة العتبة أو الخطوة (`Threshold / Step Function`) كما وردت بالتفصيل في المحاضرة الخامسة (`Slide 9`)؟",
        conceptClue: "استرجع الثلاث حقائق الأساسية المكتوبة في `Slide 9` عن دالة `Step`: (1) مين العالمين اللي اقترحوها سنة `1943`؟ (2) إيه الخاصية اللي بتوصف إن الخرج يا `1` يا `0` فقط (الكل أو لا شيء)؟ (3) إجابة سؤال السلايد الأحمر الشهير: هل الدالة دي متصلة (`Continuous`) ولا فيها قفزة مفاجئة عند الصفر؟",
        watchOut: "كل واحد من الاختيارات الثلاثة الغلط بيوصف دالة تنشيط «تانية» من نفس المحاضرة! فرّق كويس بين خصائص `Step` وبين خصائص `Sigmoid` و `Signum` و `Softmax`."
      },
      whyEn: "Slide 9: Proposed by McCulloch & Pitts (1943), outputs 1 if vₖ ≥ 0 and 0 if vₖ < 0 (all-or-none), and is discontinuous at v = 0.",
      explanationAr: {
        questionExplain: "السؤال بيختبر فهمك التفصيلي لدالة العتبة (`Threshold / Step Function`, `Slide 9`) وتاريخها وخصائصها الرياضية، وخصوصاً سؤال السلايد الشهير حول اتصالها (`Continuity`) وتمييزها عن باقي دوال التنشيط.",
        summary: "دالة العتبة (`Threshold / Step Function`) اقترحها `McCulloch` و `Pitts` عام `1943`، وتتميز بخاصية «الكل أو لا شيء» (`All-or-None Property`) حيث تخرج `1` إذا كان `vₖ ≥ 0` و `0` إذا كان `vₖ < 0`، وهي دالة «غير متصلة» (`NOT Continuous`) بسبب القفزة المفاجئة عند `v = 0`.",
        details: [
          "التعريف الرياضي في `Slide 9`: `yₖ = φ(vₖ) = 1` عندما `vₖ ≥ 0`، و `0` عندما `vₖ < 0` — يعني الخلية يا إما تطلق إشارة كاملة (`1`) أو لا تطلق شيئاً أبداً (`0`)، ودي اللي بنسميها خاصية `All-or-None`.",
          "تاريخياً، نموذج `McCulloch-Pitts (1943)` كان أول نموذج رياضي للخلية العصبية الاصطناعية في تاريخ الذكاء الاصطناعي، ووضع حجر الأساس للشبكات العصبية.",
          "سؤال الامتحان الأشهر في `Slide 9`: هل هي دالة متصلة (`Is it a continuous function?`)؟ الإجابة القاطعة: لأ (`NO`)! عند النقطة `v = 0` المنحنى بيقفز قفزة رأسية من `0` لـ `1`، وبالتالي غير قابلة للتفاضل ومش مناسبة لخوارزميات الـ `Backpropagation`.",
          "مدى دالة الـ `Step` هو `{0, 1}` فقط، عشان كده بتتصنف في `Slide 21` ضمن الدوال أحادية القطب (`Uni-polar`) مش ثنائية القطب."
        ],
        whyOthersWrong: "• الاختيار (B): غلط لأن الوصف ده (قابلة للتفاضل في كل مكان وميلها `a/4` عند نقطة الأصل) يخص دالة `Logistic Sigmoid` (`Slide 13`) وليس دالة `Step`.\n• الاختيار (C): غلط لأن المدى من `−1` إلى `+1` يخص الدوال ثنائية القطب مثل `Signum` و `tanh`، أما `Step` فمداها `0` و `1` فقط.\n• الاختيار (D): غلط لأن تحويل `K` مخرجات لاحتمالات مجموعها `1` هو وظيفة دالة `Softmax` (`Slides 17–18`) وليس `Step`."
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
      hintAr: {
        questionExplain: "مسألة حسابية مباشرة من `Slide 10`: عندنا خلية عصبية بتستخدم دالة `Step` بعتبة `threshold = 3`. متجه المدخلات هو `X = (3, 1, 0, −2)` ومتجه الأوزان هو `W = (0.3, −0.1, 2.1, −1.1)`. المطلوب حساب خرج الخلية النهائي (`Neuron's Output`).",
        conceptClue: "حلها على خطوتين بالترتيب: أولاً احسب المدخل الصافي `uₖ = WᵀX = Σ wⱼ xⱼ` بضرب كل عنصر في `X` في مقابله في `W` ثم جمعهم مع الانتباه الكامل للإشارات. ثانياً طبّق قاعدة دالة `Step` عند العتبة `θ = 3`: قارن `uₖ` اللي حسبته بالعتبة `3` — لو `uₖ ≥ 3` تطلع قيمة التشغيل العليا لدالة `Step`، ولو `uₖ < 3` تطلع قيمة الإطفاء.",
        watchOut: "فيه فخين مهمين جداً هنا: (1) ما تقفش عند حساب المدخل الصافي `uₖ` وتختاره كأنه هو الـ `Output`! الـ `Output` هو ناتج الدالة `f(uₖ)` مش `uₖ` نفسه. (2) افتكر إن `Step` مداها أحادي القطب (`0` أو `1`) مش سالب!"
      },
      whyEn: "Slide 10: uₖ = 3(0.3) + 1(−0.1) + 0(2.1) + (−2)(−1.1) = 0.9 − 0.1 + 2.2 = 3; since 3 ≥ threshold 3, f(3) = 1.",
      explanationAr: {
        questionExplain: "السؤال بينقل المثال المحلول في `Slide 10` (وهو تكملة لمثال المحاضرة الرابعة بعد تحديد دالة التنشيط): خلية عصبية لها `X = (3, 1, 0, −2)` و `W = (0.3, −0.1, 2.1, −1.1)` ودالة تنشيط `Step Function` بعتبة `threshold = 3`، والمطلوب إيجاد خرج الخلية `y`.",
        summary: "بعد حساب المدخل الصافي نجد `uₖ = 3`، وبما أن `uₖ = 3` يحقق الشرط `uₖ ≥ threshold` (`3 ≥ 3`)، فإن دالة العتبة (`Step Function`) تعطي خرجاً يساوي `1`.",
        details: [
          "الخطوة الأولى — حساب المدخل الصافي `uₖ = WᵀX`:\n`uₖ = 3(0.3) + 1(−0.1) + 0(2.1) + (−2)(−1.1)`.",
          "نفك الحدود بدقة: `0.9 + (−0.1) + 0 + (+2.2) = 0.8 + 2.2 = 3`. لاحظ إن `−2 × −1.1 = +2.2` لأن سالب في سالب يعطي موجب.",
          "الخطوة الثانية — تطبيق دالة `Step` بعتبة `θ = 3`: القاعدة هي `f(uₖ) = 1` إذا كان `uₖ ≥ 3`، و `0` إذا كان `uₖ < 3`.",
          "بما إن `uₖ = 3` بالظبط، وعلامة الشرط فيها «أكبر من أو يساوي» (`≥`)، إذن `y = f(3) = 1`! تذكّر دايماً إن التساوي مع العتبة بيخلي الخلية تطلق `1`."
        ],
        whyOthersWrong: "• الاختيار (A): غلط لأن الخرج `0` بيطلع فقط لو كان `uₖ < 3` (أصغر تماماً من العتبة)، وهنا `uₖ = 3` يعني بيساوي العتبة فبيحقق شرط `≥`.\n• الاختيار (C): فخ شهير! الرقم `3` هو المدخل الصافي (`Net Input uₖ`) قبل تطبيق دالة الـ `Step`، ومش خرج الخلية النهائي.\n• الاختيار (D): غلط لأن القيمة `−1` دي خرج دالة `Signum` ثنائية القطب لما تكون تحت العتبة، ومش موجودة أصلاً في مدى دالة `Step` الأحادية `{0, 1}`."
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
      hintAr: {
        questionExplain: "السؤال بيسأل عن الاسم الشائع التاني (`Another Common Name`) لدالة العتبة المتماثلة ذات الخرج ثنائي القطب (`Symmetric Threshold Function with Bi-Polar Output`) في `Slide 11`، واللي بتطلع `+1` لما `vₖ ≥ 0` و `−1` لما `vₖ < 0`.",
        conceptClue: "بص على سلوك الدالة دي: أي رقم موجب أو صفر بتحوّله لـ `+1`، وأي رقم سالب بتحوّله لـ `−1` — يعني حرفياً الدالة دي بترجع «إشارة» الرقم بس (`Sign`)! دوّر في الاختيارات على الكلمة اللاتينية/الرياضية المشتقة من كلمة `Sign`.",
        watchOut: "ما تتلخبطش بين الأسماء البديلة للدوال الثمانية في المحاضرة الخامسة: `Logistic` اسم بديل لـ `Sigmoid`، و `Ramp` اسم بديل لـ `ReLU`، فخليك صاحي مين الاسم البديل للعتبة المتماثلة!"
      },
      whyEn: "Slide 11: The symmetric threshold function (+1 / −1) is commonly referred to as the signum function.",
      explanationAr: {
        questionExplain: "السؤال بيختبر حفظك للأسماء المرادفة لدوال التنشيط في المحاضرة الخامسة (`Slide 11`): دالة العتبة المتماثلة ثنائية القطب (`Symmetric Threshold Function`) اللي مخرجاتها `+1` عند `vₖ ≥ 0` و `−1` عند `vₖ < 0` لها اسم رياضي مشهور جداً — إيه هو؟",
        summary: "الاسم الشائع لدالة العتبة المتماثلة ذات الخرج ثنائي القطب (`+1` و `−1`) هو دالة الإشارة (`Signum Function`)، لأنها ببساطة تستخرج إشارة جهد التنشيط `vₖ`.",
        details: [
          "التعريف الرياضي في `Slide 11`: `yₖ = φ(vₖ) = +1` إذا كان `vₖ ≥ 0`، و `−1` إذا كان `vₖ < 0`.",
          "الفرق الوحيد بينها وبين دالة `Step` (`Slide 9`) هو إن `Step` أحادية القطب (`Uni-polar`: `0` و `1`)، أما `Signum` فهي ثنائية القطب ومتماثلة عكسياً حول نقطة الأصل (`Bi-polar / Antisymmetric`: `−1` و `+1`).",
          "مجموعة الأسماء المرادفة اللي لازم تحفظها ككتلة واحدة للامتحان:\n`Identity = Linear` | `Threshold = Step` | `Symmetric Threshold = Signum` | `Sigmoid = Logistic` | `ReLU = Ramp` | `Softmax = Normalized Exponential`.",
          "تماماً زي دالة `Step`، دالة `Signum` برضه غير متصلة (`Discontinuous`) عند `v = 0` بسبب القفزة من `−1` إلى `+1`."
        ],
        whyOthersWrong: "• الاختيار (A): غلط لأن `Logistic Function` هو الاسم البديل لدالة `Sigmoid` المتصلة اللي مداها `(0, 1)` ومش دالة العتبة المتماثلة.\n• الاختيار (C): غلط لأن `Ramp Function` هو الاسم البديل لدالة `ReLU` (`y = max(0, v)`) ومش `Symmetric Threshold`.\n• الاختيار (D): غلط لأن `Softmax Function` هي الدالة الأسية المطبّعة لتحويل `K` أرقام لاحتمالات مجموعها `1` في التصنيف متعدد الفئات."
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
      hintAr: {
        questionExplain: "سؤال من أشهر أسئلة امتحانات الديب ليرنينج (`Slide 13`): لدالة السيجمايد اللوجستية `yₖ = 1 / (1 + exp(−a vₖ))` ذات معامل الميل `a`، مطلوب تحدّد حاجتين: (1) قيمة الميل (`Slope`) عند نقطة الأصل `vₖ = 0`، و (2) شكل الدالة النهائي لما `a → ∞`.",
        conceptClue: "تقدر تستنتج الجزئين بالرياضة في `10` ثواني من غير حفظ أعمى! أولاً: مشتقة دالة السيجمايد هي `φ'(v) = a · φ(v) · (1 − φ(v))`؛ احسب قيمة `φ(0)` عند `v = 0` (حيث `e⁰ = 1`) وبعدين عوّض بيها في المشتقة هتطلعلك قيمة الميل فوراً! ثانياً: لما `a → ∞`، بص على `exp(−a v)`: لو `v > 0` الأس بيروح لـ `−∞` فالكسر يقرب من `1`، ولو `v < 0` الأس بيروح لـ `+∞` فالكسر يقرب من `0` — دي قفزة أنهي دالة؟",
        watchOut: "الفخ الأشهر إن الطلبة يفتكروا معامل الميل `a` هو نفسه الميل عند نقطة الأصل! لأ، الميل عند الأصل بيتضرب في `φ(0)(1 − φ(0))`، فاحسبه كويس عشان ما تضيعش درجة مضمونة."
      },
      whyEn: "Slide 13: Slope at the origin equals a/4, and as the slope parameter a approaches infinity, the sigmoid becomes a threshold function.",
      explanationAr: {
        questionExplain: "السؤال بيختبر خاصيتين رياضيتين مهمتين جداً لدالة `Logistic Sigmoid` من `Slides 12–13`: معادلتها `yₖ = 1 / (1 + exp(−a vₖ))` حيث `a` معامل الميل (`Slope Parameter`)، والمطلوب إيجاد ميل المنحنى عند نقطة الأصل `v = 0` وسلوك المنحنى عندما يؤول `a` إلى ما لا نهاية (`a → ∞`).",
        summary: "ميل دالة `Logistic Sigmoid` عند نقطة الأصل يساوي `a / 4`، وعندما يكبر معامل الميل `a → ∞` يصبح المنحنى حاداً جداً ويتحول إلى دالة العتبة (`Threshold / Step Function`).",
        details: [
          "إثبات الميل عند الأصل خطوة بخطوة: نعلم أن مشتقة `φ(v) = 1 / (1 + exp(−av))` هي `φ'(v) = a · φ(v) · (1 − φ(v))`.",
          "عند نقطة الأصل (`v = 0`): نجد `φ(0) = 1 / (1 + e⁰) = 1 / (1 + 1) = 0.5`. بالتعويض في المشتقة: `φ'(0) = a × 0.5 × (1 − 0.5) = a × 0.25 = a / 4` بالظبط!",
          "إثبات النهاية عندما `a → ∞`: لأي `v > 0` يكون `−av → −∞` وبالتالي `exp(−av) → 0` فيؤول الخرج إلى `1 / (1 + 0) = 1`؛ ولأي `v < 0` يكون `−av → +∞` وبالتالي `exp(−av) → +∞` فيؤول الخرج إلى `1 / ∞ = 0` — وده بالظبط تعريف دالة `Threshold (Step)`!",
          "النتيجة الهندسية المهمة في `Slide 13`: دالة `Sigmoid` بتُستخدم كتقريب متصل وقابل للتفاضل لدالة `Step`، وكل ما نزود `a` كل ما تقرب أكتر من القفزة الحادة لـ `Step`."
        ],
        whyOthersWrong: "• الاختيار (A): غلط لأن الميل عند الأصل هو `a / 4` مش `a`، وكمان لما `a → ∞` المنحنى بيقفز من `0` لـ `1` (دالة `Step`) ومش بيتحول لدالة خطية (`Linear`).\n• الاختيار (C): غلط لأن `4a` ضرب في `4` بدل القسمة على `4`، والدالة لا تتحول أبداً إلى `ReLU` لأن مداها محصور بين `0` و `1`.\n• الاختيار (D): غلط لأن الميل عند الأصل موجب (`a / 4` وليس `0`)، وثبات الدالة عند `0.5` بيحصل لما `a → 0` مش لما `a → ∞`!"
      }
    },
    {
      num: 7,
      questionEn: "Using the sigmoid function with slope a = 2 for a neuron with net input uₖ = 3, what is its output yₖ = 1 / (1 + exp(−2×3))?",
      options: {
        A: "0.500",
        B: "0.998",
        C: "0.002",
        D: "3.000"
      },
      answer: "B",
      hintAr: {
        questionExplain: "مسألة تعويض مباشر من `Slide 19`: خلية عصبية مدخلها الصافي `uₖ = 3` وبتستخدم دالة `Sigmoid` بمعامل ميل `a = 2`. السؤال كاتبلك القانون جاهز `yₖ = 1 / (1 + exp(−2×3))` ومطلوب تحسب أو تقدّر القيمة الرقمية لخرج الخلية `yₖ`.",
        conceptClue: "حتى من غير آلة حاسبة تقدر تحسم الإجابة بدقة مذهلة! اضرب الأس الأول (`−2 × 3 = −6`)، وافتكر إن `e ≈ 2.718` فـ `e⁶` رقم كبير نسبياً (حوالي `403`)، وبالتالي مقلوبه `e⁻⁶ = 1 / e⁶` رقم موجب ضئيل جداً (أقل بكتير من `0.01`). دلوقتي اسأل نفسك: لما تجمع رقم ضئيل جداً على `1` في المقام وتقسم `1` على المقام ده، الكسر لازم يكون قريب جداً من أنهي عدد؟",
        watchOut: "انتبه لإشارة الأس! `e⁻⁶` مش بتساوي `e⁶`؛ لو غلطت في الإشارة وحطيت `+6` هيطلعلك رقم قريب من الصفر بدل ما يطلع قريب من `1`، وكمان ما تختارش قيمة `uₖ` نفسها!"
      },
      whyEn: "Slide 19: yₖ = 1 / (1 + e⁻⁶) ≈ 1 / (1 + 0.00248) ≈ 0.998.",
      explanationAr: {
        questionExplain: "السؤال يختبر المثال المحلول في `Slide 19` من المحاضرة الخامسة: عند تطبيق دالة `Sigmoid` بمعامل ميل `a = 2` على خلية مدخلها الصافي `uₖ = 3` (نفس خلية مثال `Slide 10`)، ما هي القيمة العددية لـ `yₖ = 1 / (1 + exp(−2×3))`.",
        summary: "بالتعويض المباشر في قانون السيجمايد نحصل على `yₖ = 1 / (1 + e⁻⁶) ≈ 1 / (1 + 0.00248) ≈ 0.998`، وهو رقم قريب جداً من الحد الأقصى لدالة السيجمايد (`1`).",
        details: [
          "الخطوة الأولى — حساب الأس: `−a · uₖ = −2 × 3 = −6`.",
          "الخطوة الثانية — حساب الدالة الأسية: بما أن `e ≈ 2.71828`، فإن `e⁶ ≈ 403.43`، ومنها `e⁻⁶ = 1 / 403.43 ≈ 0.002479`.",
          "الخطوة الثالثة — القسمة النهائية: `yₖ = 1 / (1 + 0.002479) = 1 / 1.002479 ≈ 0.99753`، وبالتقريب لثلاث خانات عشرية كما في `Slide 19` تساوي `≈ 0.998`.",
          "حدس سريع يفيدك في أي امتحان بدون آلة حاسبة: أي قيمة موجبة كبيرة لـ `a · uₖ` (هنا `+6`) بتدخل السيجمايد في منطقة التشبع العليا (`Upper Saturation`) فالناتج لازم يكون قريب جداً من `1` (أكبر من `0.99` وأصغر من `1`)."
        ],
        whyOthersWrong: "• الاختيار (A): غلط لأن القيمة `0.500` بتنتج من دالة السيجمايد فقط عندما يكون المدخل الصافي `uₖ = 0` (`1 / (1 + e⁰) = 0.5`)، مش عند `uₖ = 3`.\n• الاختيار (C): فخ عكس الإشارة! القيمة `0.002` بتطلع لو كان `uₖ = −3` (`1 / (1 + e⁶) ≈ 0.0025`)، لكن هنا `uₖ = +3` موجب.\n• الاختيار (D): غلط فادح لأن `3.000` هو المدخل الصافي `uₖ` نفسه، ومستحيل دالة `Sigmoid` تطلع رقم أكبر من `1` لأن مداها محصور في `(0, 1)`."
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
      hintAr: {
        questionExplain: "السؤال بيسأل عن مدى قيم الخرج (`Output Range`) لدالة الظل الزائدي السيجمايدية (`Hyperbolic Tangent / tanh`) المشروحة في `Slides 14 & 21` من المحاضرة الخامسة.",
        conceptClue: "اختبر معادلة السلايد للدالة `φ(v) = (1 − exp(−av)) / (1 + exp(−av))` عند الطرفين: لما `v → +∞` المقدار `exp(−av)` بيختفي للصفر فيتبقى `1 / 1`، ولما `v → −∞` المقدار `exp(−av)` بيبقى ضخم جداً في البسط بإشارة سالبة وفي المقام بإشارة موجبة فتطلع النسبة كام؟ افتكر كمان إن اسمها في `Slide 14` فيه وصف «ثنائية القطب» (`Bi-polar`).",
        watchOut: "الفخ الأشهر هو الخلط بين مدى `Logistic Sigmoid` ومدى `tanh`: الاتنين شكلهم حرف `S` لكن واحدة أحادية القطب (`Uni-polar`) والتانية متماثلة حوالين الصفر!"
      },
      whyEn: "Slide 14 & 21: Hyperbolic tangent sigmoid is an antisymmetric bi-polar activation function with range from −1 to +1.",
      explanationAr: {
        questionExplain: "السؤال بيختبر معرفتك بمدى خرج دالة الظل الزائدي (`Hyperbolic Tangent Sigmoid / tanh`) المذكورة في `Slides 14 & 21`، وتصنيفها من حيث القطبية (`Uni-polar` مقابل `Bi-polar`).",
        summary: "مدى خرج دالة `Hyperbolic Tangent (tanh)` هو من `−1` إلى `+1`، وهي دالة ثنائية القطب (`Bi-polar`) متماثلة عكسياً حول نقطة الأصل (`Antisymmetric`) بحيث تمر بالنقطة `(0, 0)`.",
        details: [
          "صيغة `Slide 14`: `φ(v) = (1 − exp(−av)) / (1 + exp(−av))` — وهي رياضياً دالة السيجمايد ثنائية القطب `tanh(av / 2)` (أما دالة `tanh(av)` القياسية فهي `(1 − exp(−2av)) / (1 + exp(−2av))`). كلتا الصيغتين تمران بـ `(0, 0)` وتشتركان في نفس المدى `(−1, +1)`.",
          "عند الأطراف: كلما `v → +∞` فإن `exp(−av) → 0` فيؤول الخرج إلى `+1`؛ وكلما `v → −∞` فإن `exp(−av) → +∞` فيؤول الخرج إلى `−exp(−av) / +exp(−av) = −1`.",
          "ميزة عملية مهمة لـ `tanh` مقارنة بـ `Logistic Sigmoid`: لأن خرجها متمركز حول الصفر (موجب وسالب من `−1` إلى `+1`)، غالباً بتدي تقارب أسرع أثناء التدريب في الطبقات المخفية مقارنة بـ `Sigmoid` اللي خرجها دايماً موجب.",
          "احفظ خريطة المدى للأربع دوال المشهورة عشان الامتحان: `Sigmoid`: `(0, +1)` | `tanh`: `(−1, +1)` | `ReLU`: `[0, +∞)` | `Identity/Linear`: `(−∞, +∞)`."
        ],
        whyOthersWrong: "• الاختيار (A): غلط لأن المدى من `0` إلى `+1` (`Uni-polar`) يخص دالة `Logistic Sigmoid` (وكذلك `Step` و `Piecewise-Linear`) وليس `tanh`.\n• الاختيار (C): غلط لأن المدى من `0` إلى `+∞` يخص دالة `ReLU` (غير محدودة من الأعلى)، بينما `tanh` دالة كبس محدودة.\n• الاختيار (D): غلط لأن المدى من `−∞` إلى `+∞` يخص الدالة الخطية (`Identity / Linear`) وليس `tanh`."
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
      hintAr: {
        questionExplain: "السؤال بيسأل عن التعريف الرياضي الدقيق لوحدة التصحيح الخطي (`Rectified Linear Unit / ReLU`) والتي تُسمى أيضاً دالة المنحدر (`Ramp Function`) كما وردت في `Slide 15`.",
        conceptClue: "فكّ اسم الدالة `Rectified Linear`: كلمة `Rectified` في الهندسة الكهربائية (المقوّم) معناها إنها بتقطع وتصفّر الجزء السالب تماماً، وكلمة `Linear` معناها إنها بتسيب الجزء غير السالب يمشي كخط مستقيم زي ما هو بدون تغيير! طابق السلوكين دول (`v < 0` مقابل `v ≥ 0`) مع الصيغة الرياضية في الاختيارات.",
        watchOut: "خد بالك ما تتلخبطش بين `ReLU` وبين دالة `Step`! في الجزء الموجب (`v ≥ 0`) دالة `Step` بتثبت عند `1`، أما `ReLU` فخرجها بيزيد خطياً مع المدخل مش بيثبت عند `1`."
      },
      whyEn: "Slide 15: '0 for negative inputs, output equals input for non-negative inputs' (y = v if v ≥ 0, else 0).",
      explanationAr: {
        questionExplain: "السؤال بيختبر حفظك وفهمك لتعريف أشهر دالة تنشيط في التعلم العميق الحديث — دالة `ReLU / Ramp Function` (`Slide 15`) — والتمييز بين معادلتها ومعادلات باقي دوال التنشيط.",
        summary: "تُعرّف دالة `ReLU` (أو `Ramp Function`) بأنها تعطي `y = v` لكل المدخلات غير السالبة (`v ≥ 0`) وتعطي `0` لكل المدخلات السالبة (`v < 0`)، أي ببساطة `y = max(0, v)`.",
        details: [
          "النص الحرفي في `Slide 15`: `0 for negative inputs, output equals input for non-negative inputs`، حيث `v = b + Σ wᵢxᵢ`، وتُسمى أحياناً `Linear Threshold Neurons` أو `Ramp Function`.",
          "شكلها البياني عبارة عن نصين: خط أفقي منطبق على الصفر لكل `v < 0`، وبعدين عند `v = 0` بتطلع كمنحدر خطي (`Ramp`) ميله `1` (`y = v`) لكل `v ≥ 0`.",
          "مثال رقمي سريع: لو `v = −4.5` يكون `ReLU(−4.5) = 0`؛ ولو `v = 0` يكون `ReLU(0) = 0`؛ ولو `v = +7.2` يكون `ReLU(+7.2) = +7.2`.",
          "ليه `ReLU` هي النجمة الأولى في شبكات التعلم العميق؟ لأن حسابها فائق السرعة (مجرد مقارنة بالصفر!)، وفي الجزء الموجب مشتقتها ثابتة بتساوي `1` فبتقلل مشكلة تلاشي التدرج (`Vanishing Gradient`) مقارنة بـ `Sigmoid` و `tanh`."
        ],
        whyOthersWrong: "• الاختيار (A): غلط لأن إخراج `1` لكل `v ≥ 0` و `0` خلاف ذلك هو تعريف دالة `Threshold (Step)` (`Slide 9`) وليس `ReLU`.\n• الاختيار (C): غلط لأن `y = −v` دالة خطية عاكسة للإشارة لجميع المدخلات ولا تصفر القيم السالبة.\n• الاختيار (D): غلط لأن `y = 1 / (1 + e⁻ᵛ)` هي معادلة دالة `Logistic Sigmoid` (`Slide 12`) وليست `ReLU`."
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
      hintAr: {
        questionExplain: "مسألة تعويض على الدالة الخطية المجزأة القياسية (`Standard Piecewise-Linear Function`, `Slide 16`): معرّفة بـ `3` فروع: تساوي `1` لو `v ≥ 0.5`، وتساوي `v + 0.5` لو `−0.5 < v < 0.5`، وتساوي `0` لو `v ≤ −0.5`. المطلوب حساب قيمة الخرج لما يكون المدخل `v = 0.2`.",
        conceptClue: "في أي دالة متعددة الفروع (`Piecewise Function`)، الخطوة الأولى والأهم هي تحديد «المنطقة» اللي بيقع فيها الرقم المعطى `v = 0.2`: اسأل نفسك هل `0.2` أكبر من أو يساوي `0.5`؟ لأ. هل هو أصغر من أو يساوي `−0.5`؟ لأ. إذن بيقع في الفترة الوسطى `−0.5 < v < 0.5`! دلوقتي عوّض بقيمة `v` مباشرة في صيغة الفرع الأوسط (`v + 0.5`).",
        watchOut: "الفخ المعتاد هنا هو إنك تنسى تجمع `+ 0.5` وتختار قيمة `v` نفسها، أو تستعجل وتفتكر أي رقم موجب بيطلع `1` زي دالة `Step`! الدالة دي بتوصل لـ `1` فقط لما `v` توصل أو تعدّي `0.5`."
      },
      whyEn: "Since −0.5 < 0.2 < 0.5, φ(0.2) = 0.2 + 0.5 = 0.7.",
      explanationAr: {
        questionExplain: "السؤال بيختبر تطبيقك العملي لصيغة الدالة الخطية المجزأة القياسية (`Standard Piecewise-Linear Function`, `Slide 16`): مدّيك القاعدة الكاملة لفروعها الثلاثة وطالب تحسب الخرج الدقيق عند المدخل `v = 0.2`.",
        summary: "بما أن `v = 0.2` تقع داخل الفترة الوسطى (`−0.5 < 0.2 < 0.5`)، نستخدم صيغة الجزء الخطي الأوسط `φ(v) = v + 0.5`، فنجد `φ(0.2) = 0.2 + 0.5 = 0.7`.",
        details: [
          "الخطوة الأولى — فحص شروط الفروع الثلاثة للقيمة `v = 0.2`:\nهل `0.2 ≥ 0.5`؟ خطأ.\nهل `0.2 ≤ −0.5`؟ خطأ.\nهل `−0.5 < 0.2 < 0.5`؟ نعم! إذن `v = 0.2` تقع في المنطقة الخطية الوسطى (منطقة التضخيم الخطي).",
          "الخطوة الثانية — التعويض في الفرع الأوسط: `φ(0.2) = v + 0.5 = 0.2 + 0.5 = 0.7`.",
          "فهم الشكل الهندسي (`Slide 16`): الدالة دي بتشتغل كتقريب بسيط لدالة `Sigmoid` لكن بثلاث قطع مستقيمة: صفر ثابت حتى `−0.5`، ثم خط مائل ميله `1` يصعد من `0` (عند `−0.5`) مروراً بـ `0.5` (عند `0`) حتى `1` (عند `+0.5`)، ثم يثبت عند `1` بعد `+0.5`.",
          "لاحظ إن مداها الكامل محصور من `0` إلى `+1`، وده سبب تصنيفها في `Slide 21` ضمن الدوال أحادية القطب (`Uni-polar`)."
        ],
        whyOthersWrong: "• الاختيار (A): غلط لأن الخرج `0` بيطلع بس لما تكون `v ≤ −0.5` (في منطقة التشبع السفلى)، بينما `0.2` موجبة وداخل الفترة الوسطى.\n• الاختيار (B): غلط لأن `0.2` هو المدخل `v` نفسه — الناتج ده بيطلع لو نسيت تضيف الإزاحة `+ 0.5` الموجودة في الفرع الأوسط `v + 0.5`.\n• الاختيار (D): غلط لأن الخرج `1` بيطلع بس لما تكون `v ≥ 0.5` (في منطقة التشبع العليا)، و `0.2` لسه أقل من `0.5`."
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
      hintAr: {
        questionExplain: "السؤال بيسأل عن وظيفة دالة التنشيط الثامنة في المحاضرة الخامسة — دالة `Softmax` (`Slides 17–18`) — والتطبيق الرئيسي اللي بتُستخدم فيه داخل الشبكات العصبية.",
        conceptClue: "تذكّر الاسم البديل لدالة `Softmax` في `Slide 17`: «الدالة الأسية المطبّعة» (`Normalized Exponential Function`) وتعميم لدالة اللوجستيك. من معادلتها `σ(z)ⱼ = exp(zⱼ) / Σ exp(zₖ)`، البسط دايماً موجب والمقام هو مجموع كل البسوط — ده يضمن إيه عن قيم المخرجات ومجموعها الكلي، وبيناسب أنهي نوع من مسائل التصنيف لما يكون عندك أكتر من فئتين؟",
        watchOut: "فرّق كويس بين مسائل التنبؤ بأرقام غير محدودة (`Regression`) وبين مسائل التصنيف لفئات متعددة (`Multiclass Classification`)؛ دالة `Softmax` بتطلع توزيع احتمالي محصور ومجموعه ثابت."
      },
      whyEn: "Slides 17–18: Softmax (normalized exponential function) generalizes logistic sigmoid to K classes, producing probabilities in (0, 1) that sum to 1 for multiclass classification.",
      explanationAr: {
        questionExplain: "السؤال بيختبر فهمك لدور دالة `Softmax` (`Slides 17–18 & 24`): إيه التحويل الرياضي اللي بتعمله على متجه من `K` أرقام حقيقية، وإيه نوع المسائل والطبقة اللي بتُستخدم فيها عادةً في الشبكات العصبية.",
        summary: "دالة `Softmax` بتحوّل متجه من `K` أرقام حقيقية إلى توزيع احتمالي من `K` احتمال، كل احتمال منها في الفترة `(0, 1)` ومجموعهم جميعاً يساوي `1`، وتُستخدم في الطبقة الأخيرة لمسائل التصنيف متعدد الفئات (`Multiclass Classification`).",
        details: [
          "القانون الرياضي في `Slide 18`: `σ(z)ⱼ = exp(zⱼ) / Σₖ₌₁ᴷ exp(zₖ)` لكل `j = 1, ..., K`، ولهذا تُسمى أيضاً الدالة الأسية المطبّعة (`Normalized Exponential Function`).",
          "ليه بنرفع `e` للأس قبل القسمة؟ لأن الدالة الأسية `exp(zⱼ)` بتضمن إن حتى الأرقام السالبة تتحول لقيم موجبة تماماً، وكمان بتضخّم الفروق بين أكبر رقم وباقي الأرقام، ثم القسمة على المجموع الكلي بتضمن إن مجموع كل المخرجات يساوي `1` بالظبط.",
          "مثال عملي من `Slide 43`: لو بنصنف صورة لـ `3` فئات (قطة، كلب، طائر)، طبقة الإخراج بعد `Softmax` ممكن تطلع `[0.1, 0.6, 0.3]` — كل رقم بين `0` و `1` ومجموعهم `0.1 + 0.6 + 0.3 = 1.0`، فنختار الفئة ذات الاحتمال الأعلى (كلب `60%`).",
          "ملحوظة امتحان مهمة في `Slide 17` و `Slide 24`: `Softmax` هي التعميم متعدد الفئات لدالة `Logistic Sigmoid`، وغالباً بتوضع في الطبقة الأخيرة لمصنّف الشبكة العصبية (`Final layer of a NN classifier`)."
        ],
        whyOthersWrong: "• الاختيار (B): غلط لأن تحويل القيم السالبة إلى `−1` ده سلوك دالة `Signum` مش `Softmax`، وكمان `Softmax` مش مقتصرة على شبكات `Hopfield`.\n• الاختيار (C): غلط لأن توقع أسعار مستمرة غير محدودة (`Regression`) بيستخدم غالباً دالة خطية (`Identity / Linear`)، بينما `Softmax` محصورة في `(0, 1)` ومجموعها `1`.\n• الاختيار (D): غلط لأن `Softmax` دالة تنشيط تُطبق على مخرجات الطبقة الأخيرة ومش بتحذف الطبقات المخفية من الشبكات العميقة."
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
      hintAr: {
        questionExplain: "مسألة حسابية من مثال الامتحان المهم جداً في `Slide 20`: خلية عصبية لها مدخلين بمعطيات `b = 1.2`، ومتجه الأوزان `W = [3, 2]`، ومتجه المدخلات `X = [−5, 6]ᵀ`. المطلوب حساب حاجتين: المدخل الصافي (`net input`)، وخرج الخلية عند استخدام دالة العتبة المتماثلة (`Symmetrical Threshold`).",
        conceptClue: "اشتغل بالترتيب: أولاً احسب `net = W · X + b = w₁x₁ + w₂x₂ + b` بالتعويض الدقيق عن الأرقام الموجبة والسالبة (لا تنسَ جمع الانحياز `b = 1.2`!). ثانياً حدد إشارة `net` اللي طلعتلك (هل هي أصغر من الصفر ولا أكبر من أو تساوي الصفر؟)، ثم طبّق قاعدة دالة العتبة المتماثلة (`Symmetrical Threshold / Signum`) ثنائية القطب.",
        watchOut: "فخ مزدوج قاتل في السؤال ده! أولاً ما تنساش إضافة الـ `Bias b = 1.2` وإلا هيطلعلك رقم تاني غلط؛ ثانياً افتكر إن `Symmetrical Threshold` دالة ثنائية القطب (`Bi-polar`) فلو `net < 0` بتطلع رقم سالب مش `0`!"
      },
      whyEn: "Slide 20: net = 3(−5) + 2(6) + 1.2 = −15 + 12 + 1.2 = −1.8; since −1.8 < 0, symmetrical threshold (signum) outputs −1.",
      explanationAr: {
        questionExplain: "السؤال يختبر الجزء الأول من مثال `Slide 20` المهم جداً للامتحان: خلية عصبية بمدخلين لها انحياز `b = 1.2` وأوزان `W = [3, 2]` ومدخلات `X = [−5, 6]ᵀ`، ومطلوب حساب `net` ثم تطبيق دالة العتبة المتماثلة (`Symmetrical Threshold`).",
        summary: "بالتعويض نجد `net = 3(−5) + 2(6) + 1.2 = −15 + 12 + 1.2 = −1.8`، وبما أن `−1.8 < 0` فإن دالة العتبة المتماثلة (`Symmetrical Threshold / Signum`) تعطي خرجاً يساوي `−1`.",
        details: [
          "الخطوة الأولى — حساب المدخل الصافي شاملاً الانحياز (`Bias`):\n`net = W · X + b = (3)(−5) + (2)(6) + 1.2`.",
          "نفك الضرب والجمع خطوة بخطوة: `3 × (−5) = −15`، و `2 × 6 = +12`؛ نجمعهم: `−15 + 12 = −3`؛ ثم نضيف الـ `Bias`: `−3 + 1.2 = −1.8`.",
          "الخطوة الثانية — تطبيق دالة `Symmetrical Threshold` (اللي هي `Signum Function`): القاعدة هي `+1` إذا كان `net ≥ 0` و `−1` إذا كان `net < 0`. بما أن `−1.8 < 0`، إذن الخرج = `−1`!",
          "للفائدة الكاملة ومراجعة باقي مثال `Slide 20`: لنفس قيمة `net = −1.8`، لو كانت الدالة `Linear` فالخرج `−1.8`؛ ولو كانت بصيغة السلايد ثنائية القطب `(1 − exp(1.8)) / (1 + exp(1.8))` فالخرج `≈ −0.7163` (وهي رياضياً `tanh(−1.8 / 2)`، بينما `tanh(−1.8)` القياسية تعطي `≈ −0.9468`)."
        ],
        whyOthersWrong: "• الاختيار (B): غلط في إشارة الحساب لأن `−15 + 12 + 1.2` يعطي `−1.8` سالب وليس `+1.8` موجب، وبالتالي الخرج `−1` وليس `+1`.\n• الاختيار (C): فخ نسيان الـ `Bias`! الرقم `−3.0` بيطلع لو حسبت `−15 + 12` ونسيت تجمع `+ 1.2`، وكمان غلط في الخرج (`0` بدل `−1`).\n• الاختيار (D): فخ التمييز بين `Step` و `Symmetrical Threshold`! هنا `net = −1.8` صح، لكن `Symmetrical Threshold` ثنائية القطب فبتطلع `−1` مش `0` (الصفر خاص بدالة `Step` العادية فقط)."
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
      hintAr: {
        questionExplain: "السؤال بيسأل عن تصنيف دوال التنشيط حسب مدى الخرج (`Slide 21`): أنهي مجموعة من دوال التنشيط بتنتج إشارات خرج «أحادية القطب» (`UNI-POLAR Output Signals`) يعني مداها محصور في الفترة من `0` إلى `+1` فقط؟",
        conceptClue: "استخدم طريقة الفحص والاستبعاد السريع على كل اختيار: شرط الـ `Uni-polar` في `Slide 21` هو إن المدى يكون محصور من `0` إلى `+1` بالظبط (لا يقبل قيم سالبة زي `−1`، ولا مفتوح إلى `+∞`). افحص كل دالة داخل كل اختيار: لو لقيت دالة بتطلع سالب أو بتوصل لما لا نهاية، اشطب الاختيار كله!",
        watchOut: "ما تقعش في فخ `ReLU` وتفتكر إنها `Uni-polar (0 to +1)` عشان ما فيهاش سالب! `ReLU` مداها مفتوح لحد `+∞` مش محصور عند `+1`، واللي في `Slide 21` هم ثلاث دوال كبس محددة بالاسم."
      },
      whyEn: "Slide 21 explicitly states: the range of threshold, piecewise-linear, and sigmoid activation functions is from 0 to +1 (uni-polar).",
      explanationAr: {
        questionExplain: "السؤال بيختبر جدول المقارنة في `Slide 21` (`Range of Activation Function`): التصنيف بين الدوال أحادية القطب (`Uni-polar`: مداها من `0` إلى `+1`) والدوال ثنائية القطب (`Bi-polar`: مداها من `−1` إلى `+1`).",
        summary: "حسب النص الصريح في `Slide 21`، المجموعة التي تنتج إشارات خرج أحادية القطب (`Uni-polar`, من `0` إلى `+1`) هي: دالة العتبة (`Threshold / Step`)، والدالة الخطية المجزأة (`Piecewise-Linear`)، ودالة السيجمايد اللوجستية (`Sigmoid / Logistic`).",
        details: [
          "تحقق من مدى كل دالة في المجموعة الصحيحة: دالة `Threshold (Step)` تخرج `{0, 1}`، ودالة `Piecewise-Linear` القياسية تخرج `[0, 1]`، ودالة `Logistic Sigmoid` تخرج `(0, 1)` — الثلاثة كلهم محصورين بين `0` و `+1` ولا يعطون قيماً سالبة أبداً.",
          "في المقابل، الدوال ثنائية القطب (`Bi-polar`) مداها من `−1` إلى `+1` وتكون متماثلة عكسياً حول نقطة الأصل (`Antisymmetric with respect to the origin`)، وتشمل `Signum` و `Hyperbolic Tangent (tanh)`.",
          "ليه بنفرّق بينهم؟ الإشارات الـ `Uni-polar` مفيدة لما نحب نفسّر الخرج كاحتمال أو نسبة تنشيط بين `0%` و `100%`، بينما الـ `Bi-polar` مفيدة لما نحب يكون التمثيل متمركز حول الصفر (موجب وسالب).",
          "خريطة سريعة للامتحان من `Slide 21`: الثلاثة الـ `Uni-polar` هم (`Step`, `Piecewise-Linear`, `Sigmoid`)، والاتنين الـ `Bi-polar` هم (`Signum`, `tanh`)."
        ],
        whyOthersWrong: "• الاختيار (B): غلط لأن `Signum` و `Hyperbolic Tangent (tanh)` هما الدالتان ثنائيتا القطب (`Bi-polar`, من `−1` إلى `+1`) وليستا أحاديتَي القطب.\n• الاختيار (C): غلط لأن `Linear` مداها `(−∞, +∞)` و `ReLU` مداها `[0, +∞)` — كلاهما غير محدود للأعلى ومش محصور في `[0, +1]`.\n• الاختيار (D): غلط لأن الخلية الاحتمالية (`Stochastic Neuron`, `Slide 24`) بتتبدل بين حالتين `+1` و `−1` (ثنائية القطب `Bi-polar`) وليس `[0, +1]`."
      }
    },
    {
      num: 14,
      questionEn: "In the Stochastic Model of a Neuron with P(v) = 1 / (1 + exp(−v/T)), what does parameter T control, and what happens when T → 0?",
      options: {
        A: "T controls the number of layers; when T → 0 the network has zero layers",
        B: "T controls the noise level (uncertainty in firing); when T → 0 the model reduces to the deterministic model",
        C: "T controls the learning rate; when T → 0 the output becomes completely random",
        D: "T controls the batch size; when T → 0 the neuron outputs 0"
      },
      answer: "B",
      hintAr: {
        questionExplain: "السؤال بيسأل عن النموذج الاحتمالي للخلية العصبية (`Stochastic Model of a Neuron`, `Slide 24`) اللي احتمال إطلاق الإشارة فيه معطى بالقانون `P(v) = 1 / (1 + exp(−v/T))`. المطلوب تحدد حاجتين: إيه اللي بيتحكم فيه المعامل `T`؟ وإيه اللي بيحصل للنموذج لما `T → 0`؟",
        conceptClue: "قارن المعادلة دي بمعادلة السيجمايد اللي أخدناها قبل كده `1 / (1 + exp(−av))`: لاحظ إن `1/T` هنا بيلعب نفس دور معامل الميل `a`! يعني لما `T → 0`، المقدار `1/T → ∞`، فاحتمال الإطلاق `P(v)` بيتحول لقفزة حادة يا `100%` (إطلاق مؤكد) يا `0%` (عدم إطلاق مؤكد) بدون أي عشوائية! اربط المعامل `T` (شبه «درجة الحرارة» في الفيزياء) بمستوى العشوائية/الضوضاء في الإطلاق.",
        watchOut: "الفخ المعتاد هو عكس تأثير `T`: كل ما `T` «يكبر» العشوائية بتزيد (`P(v) → 0.5` زي رمي عملة)، وكل ما `T` «يقرب من الصفر» العشوائية بتختفي تماماً! ما تلخبطش بين الاتجاهين."
      },
      whyEn: "Slide 24: T controls the noise level / uncertainty in firing; as T → 0, P(v) becomes a sharp step and the model reduces to the deterministic model.",
      explanationAr: {
        questionExplain: "السؤال بيختبر نقطة امتحان مضمونة من `Slides 22–24` عن النموذج الاحتمالي للخلية (`Stochastic Neuron`): حالة الخلية `x = +1` باحتمال `P(v) = 1 / (1 + exp(−v/T))` و `x = −1` باحتمال `1 − P(v)`. إيه الدور الفيزيائي للمعامل `T` وإيه حالة الحد لما `T → 0`.",
        summary: "المعامل `T` (يُعرف بدرجة الحرارة الزائفة `Pseudotemperature`) يتحكم في مستوى الضوضاء وعدم اليقين في إطلاق الخلية (`Noise level / uncertainty in firing`)، وعندما `T → 0` تختفي العشوائية تماماً ويتحول النموذج الاحتمالي إلى النموذج الحتمي (`Deterministic Model`).",
        details: [
          "إثبات الحالة الحدية `T → 0`: في القانون `P(v) = 1 / (1 + exp(−v/T))`، إذا كان `v > 0` فإن `−v/T → −∞` فتصبح `exp(−v/T) → 0` ويكون `P(v) = 1` (إطلاق مؤكد `+1` بنسبة `100%`).",
          "أما إذا كان `v < 0` فإن `−v/T → +∞` فتصبح `exp(−v/T) → +∞` ويكون `P(v) = 0` (حالة `−1` مؤكدة بنسبة `100%`). وبكده بتختفي العشوائية كلياً وتتحول الخلية لدالة `Signum` حتمية (`Deterministic`)!",
          "في المقابل، لو `T → ∞` (حرارة وضوضاء عالية جداً)، يصبح `−v/T → 0` وبالتالي `P(v) = 1 / (1 + 1) = 0.5`، يعني الخلية بتختار `+1` أو `−1` بعشوائية كاملة زي رمي عملة معدنية.",
          "تذكّر الفارق المذكور في جدول `Slide 23`: في النموذج الـ `Deterministic` عوامل عدم اليقين خارجية (`External`) والنتيجة ثابتة دائماً، أما في النموذج الـ `Stochastic` فعوامل عدم اليقين مدمجة داخل النموذج (`Built into the model`)."
        ],
        whyOthersWrong: "• الاختيار (A): غلط تماماً لأن `T` معامل حراري/احتمالي خاص بالخلية وليس عدد طبقات الشبكة.\n• الاختيار (C): غلط لأن `T` ليس معدل التعلم (`Learning Rate`)، وكمان لما `T → 0` الخرج يصبح حتمياً تماماً مش عشوائياً (العشوائية الكاملة تحصل عند `T → ∞`).\n• الاختيار (D): غلط لأن `T` لا علاقة له بحجم الدفعة (`Batch Size`)، وحالة الخلية الاحتمالية هي `+1` أو `−1` وليس `0`."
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
      hintAr: {
        questionExplain: "السؤال بيسأل: أي عبارة من العبارات الأربعة هي الصحيحة (`TRUE`) لوصف خصائص الشبكات العصبية الأمامية (`Feedforward Networks`) كما اتذكرت نصياً في المحاضرة الخامسة (`Slide 26`)؟",
        conceptClue: "اختبر كل اختيار ضد المعنى الحرفي لشبكة التغذية للأمام (`Feedforward`) في `Slide 26`: هل الإشارة مسموح لها ترجع للخلف وتكوّن حلقات؟ هل الخلايا جوه نفس الطبقة مسموح لها تتصل ببعض؟ وهل الترتيب بين الطبقات هرمي في اتجاه واحد فقط للأمام ولا ثنائي الاتجاه؟ استبعد أي عبارة بتخالف قاعدة واحدة من القواعد دي!",
        watchOut: "انتبه إن الاختيارات التانية بتدسلك خصائص شبكات `Recurrent` أو `Hopfield` (زي الحلقات الراجعة والوصلات ثنائية الاتجاه المتماثلة) أو وصلات جوه نفس الطبقة — وكل ده ممنوع تماماً في الـ `Feedforward`!"
      },
      whyEn: "Slide 26: Feedforward networks are hierarchical (separate layers), have no connections within the same layer, no loops, and unidirectional connections.",
      explanationAr: {
        questionExplain: "السؤال بيختبر الخمس خصائص الأساسية للشبكات الأمامية (`Feedforward Networks`) الواردة في `Slide 26`: التنظيم الهرمي، واتجاه الوصلات، ووضع الاتصالات داخل نفس الطبقة، ووجود الحلقات (`Loops`).",
        summary: "الشبكات الأمامية (`Feedforward Networks`) شبكات هرمية في طبقات منفصلة (`Hierarchical`)، وصلاتها أحادية الاتجاه للأمام فقط (`Unidirectional`)، لا تحتوي على أي وصلات بين خلايا نفس الطبقة (`No same-layer connections`)، ولا تحتوي على أي حلقات راجعة (`No loops`).",
        details: [
          "الخاصية الأولى — الهرمية (`Hierarchical`): الخلايا العصبية مرتبة في طبقات منفصلة متتابعة (دخل ← طبقات مخفية ← خرج)، وكل خلية في طبقة بتستقبل مدخلاتها من الطبقة السابقة وتسلم مخرجاتها للطبقة التالية فقط.",
          "الخاصية الثانية — لا توجد وصلات داخل نفس الطبقة: مفيش اتصال أفقي بين خليتين قاعدين في نفس الطبقة، وده السبب اللي شفناه في المحاضرة الرابعة إننا نقدر نحسب خلايا نفس الطبقة بالتوازي (`In Parallel`).",
          "الخاصية الثالثة — أحادية الاتجاه وبلا حلقات (`Strictly Feedforward / Acyclic`): تدفق الإشارة بيمشي في سهم واحد للأمام بس (`Unidirectional`) ومفيش أي دورة أو تغذية راجعة (`No Loops / Feedback`).",
          "مقارنة سريعة للامتحان: `Feedforward` = هرمية + اتجاه واحد + بلا حلقات + بلا وصلات في نفس الطبقة؛ أما `Recurrent` = فيها حلقة تغذية راجعة واحدة على الأقل."
        ],
        whyOthersWrong: "• الاختيار (A): غلط لأن `Slide 26` تنص صراحةً على إنه لا يوجد أي اتصال بين الخلايا داخل نفس الطبقة (`NO connection between neurons in the same layer`).\n• الاختيار (C): غلط لأن وجود حلقة تغذية راجعة واحدة على الأقل هو تعريف الشبكات المتكررة (`Recurrent Networks`) مش الأمامية.\n• الاختيار (D): غلط لأن الوصلات المتماثلة ثنائية الاتجاه (`Bidirectional & Symmetrical`) هي سمة شبكات مثل `Hopfield` و `Boltzmann Machine` وليست `Feedforward`."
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
      hintAr: {
        questionExplain: "السؤال بيسأل سؤال مفاهيمي مشهور جداً من `Slide 27`: لما يكون عندنا شبكة فيها طبقة إدخال (`Input Layer of Source Nodes`) وطبقة إخراج (`Output Layer of Neurons`) — يعني قدام عينك شايف طبقتين — ليه بنسميها شبكة أمامية «أحادية الطبقة» (`Single-Layer Feedforward Network`)؟",
        conceptClue: "فكّر في المعيار الهندسي اللي بنعدّ بيه عدد طبقات أي شبكة عصبية: إحنا بنعدّ فقط الطبقات اللي بيحصل فيها «حسابات فعلية» (`Computation Nodes` — يعني ضرب أوزان، وجمع، وتطبيق دالة تنشيط). بص على طبقة الإدخال (`Source Nodes`) واسأل نفسك: هل هي بتعمل أي حسابات ولا مجرد بتستقبل وتمرر البيانات الخام؟",
        watchOut: "ما تتلخبطش بين «عدد العقد» في الطبقة (`Nodes`) وبين «عدد الطبقات» (`Layers`)! الشبكة أحادية الطبقة ممكن يكون فيها `100` مدخل و `10` مخرجات وتفضل برضه `Single-Layer`."
      },
      whyEn: "Slide 27: We do not count the input layer of source nodes because no computation is performed there — 'single-layer' refers to the output layer.",
      explanationAr: {
        questionExplain: "السؤال بيختبر قاعدة عدّ الطبقات الذهبية في الشبكات العصبية (`Slide 27`): رغم وجود طبقة إدخال (`Input Layer`) وطبقة إخراج (`Output Layer`) في الشبكة الأمامية البسيطة، ليه بنطلق عليها رسمياً اسم `Single-Layer Feedforward Network`.",
        summary: "تُسمى شبكة أحادية الطبقة (`Single-Layer`) لأننا لا نعدّ طبقة الإدخال (`Input Layer`) في حساب عدد الطبقات، والسبب إنه لا يتم إجراء أي عمليات حسابية فيها (`No computation is performed there`) — فتسمية `Single-Layer` تشير لطبقة الإخراج فقط.",
        details: [
          "في `Slide 27`، طبقة الإدخال بتتكون من عقد مصدرية (`Source Nodes`) وظيفتها بس إنها تمرر قيم المتغيرات الداخلة (`x₁, ..., xₙ`) للشبكة من غير ما تضرب أوزان ولا تجمع ولا تطبق دالة تنشيط.",
          "الطبقة الوحيدة اللي بتقوم بحسابات (`Computation Nodes`: ضرب في أوزان `W` + جمع + دالة تنشيط `F`) هي طبقة الإخراج (`Output Layer`)، فعشان كده عدد الطبقات الحسابية = `1` (`Single-Layer`).",
          "نفس القاعدة دي بتفسّر تسمية الشبكات متعددة الطبقات (`Multilayer`): شبكة `10-4-2` (`Slide 29`) فيها `10` عقد دخل (لا تُعدّ!) + طبقة مخفية من `4` خلايا + طبقة خرج من `2` خلية = شبكتين حسابيتين (`2-Layer Network` أو `Multilayer`).",
          "اتجاه الإسقاط في `Slide 27` مهم جداً: طبقة الإدخال تُسقط على طبقة الإخراج (`Projects onto output layer`) وليس العكس (`NOT vice versa`)."
        ],
        whyOthersWrong: "• الاختيار (A): غلط لأنه عكس الحقيقة — طبقة الإخراج هي الطبقة اللي بتقوم بكل العمليات الحسابية، وطبقة الإدخال هي اللي لا تقوم بأي حسابات.\n• الاختيار (C): غلط لأن `Single-Layer` معناها طبقة حسابية واحدة مش عقدة إدخال واحدة؛ الطبقة دي ممكن تستقبل `n` مدخل (`X₁, ..., Xₙ`).\n• الاختيار (D): غلط تماماً لأن أي شبكة لازم يكون فيها طبقة إخراج (`Output Layer`)، والشبكة أحادية الطبقة ليس فيها طبقة مخفية أصلاً."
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
      hintAr: {
        questionExplain: "السؤال بيسأل عن هيكل مصفوفة الأوزان `W` في المعادلة المصفوفية للشبكة الأمامية أحادية الطبقة `O = F(W · X)` (`Slide 28`): المصفوفة `W` أبعادها `m × n` (حيث `m` عدد عقد الخرج `O₁..Oₘ` و `n` عدد عقد الدخل `X₁..Xₙ`) — ماذا يمثل الصف رقم `i` (`Row i`) وماذا يمثل العمود رقم `j` (`Column j`)؟",
        conceptClue: "اكتب معادلة حساب العنصر الواحد `Oᵢ` من ضرب المصفوفات `O = F(W · X)`: هتلاقي إنك بتضرب `Wᵢ₁ X₁ + Wᵢ₂ X₂ + ... + Wᵢₙ Xₙ`. بص بعينك على الدليل الثابت الأول (`i` = رقم الصف) وشوفه مرتبط بمدخل ولا بمخرج، وبص على الدليل التاني (`j` = رقم العمود) وشوفه بيتكرر دايماً قدام أنهي متغير في متجه المدخلات `X`!",
        watchOut: "فخ العكس بين الصف والعمود (`Row vs. Column`) متكرر جداً في الامتحانات! قبل ما تختار، راجع أبعاد المصفوفة `W` (`m × n`) وتأكد مين بيمثل عدد الصفوف ومين بيمثل عدد الأعمدة في المعادلة `O = F(W · X)`."
      },
      whyEn: "Slide 28: Row i (Wᵢ₁..Wᵢₙ) holds weights for output node Oᵢ; Column j (W₁ⱼ..Wₘⱼ) holds weights for input node Xⱼ.",
      explanationAr: {
        questionExplain: "السؤال بيختبر قراءة مصفوفة الأوزان `W` في العلاقة المصفوفية للشبكة أحادية الطبقة `O = F(W · X)` المذكورة في `Slide 28`: إيه العلاقة بين الصف رقم `i` والعمود رقم `j` في المصفوفة `W` وبين عقد الخرج `Oᵢ` وعقد الدخل `Xⱼ`.",
        summary: "في مصفوفة الأوزان `W` (`m × n`)، الصف رقم `i` (`Wᵢ₁, Wᵢ₂, ..., Wᵢₙ`) يمثّل جميع الأوزان المرتبطة بعقدة الخرج `Oᵢ`، بينما العمود رقم `j` (`W₁ⱼ, W₂ⱼ, ..., Wₘⱼ`) يمثّل جميع الأوزان الخارجة من عقدة الدخل `Xⱼ`.",
        details: [
          "إثبات الصف `i` من ضرب المصفوفات: عشان نحسب الخرج رقم `i`، بنضرب الصف رقم `i` في متجه المدخلات كله:\n`Oᵢ = F(Wᵢ₁ X₁ + Wᵢ₂ X₂ + ... + Wᵢₙ Xₙ)`، وده معناه إن كل الأوزان في الصف `i` داخلة ومصممة لخدمة خلية الخرج `Oᵢ`.",
          "إثبات العمود `j`: لو تتبّعت فين بيتضرب المدخل `Xⱼ` في كل معادلات المخرجات (`O₁` لحد `Oₘ`)، هتلاقيه دايماً مضروب في `W₁ⱼ` (للمخرج `O₁`) و `W₂ⱼ` (للمخرج `O₂`) ... لحد `Wₘⱼ` (للمخرج `Oₘ`) — ودول بالظبط عناصر العمود رقم `j`!",
          "لاحظ التوافق التام مع قاعدة الترميز من المحاضرة الرابعة (`wₖᵢ` = من `i` إلى `k`): العنصر `Wᵢⱼ` هو الوزن الواصل من المدخل `Xⱼ` (العمود) إلى المخرج `Oᵢ` (الصف).",
          "قاعدة حفظ فورية للامتحان: أبعاد المصفوفة `W` هي `Outputs × Inputs` (`m × n`) ← الصفوف (`Rows`) = `Outputs` | الأعمدة (`Columns`) = `Inputs`!"
        ],
        whyOthersWrong: "• الاختيار (B): غلط لأنه عكس الصف والعمود تماماً وخلّى الصف يمثل الدخل والعمود يمثل الخرج، وده يناقض أبعاد الضرب `W (m × n) · X (n × 1) = O (m × 1)`.\n• الاختيار (C): غلط لأن المصفوفة `W` هي مصفوفة أوزان الاتصالات بين كل `Xⱼ` وكل `Oᵢ` وليست مجرد `Biases`.\n• الاختيار (D): غلط لأن الشبكة هنا أحادية الطبقة (`Single-Layer`) فمفيهاش أصلاً طبقات مخفية، ودوال التنشيط بيمثلها الرمز `F` مش أعمدة `W`."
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
      hintAr: {
        questionExplain: "السؤال مقسم لجزئين من `Slide 29` عن الشبكات الأمامية متعددة الطبقات (`Multilayer Feedforward Networks`): (1) ماذا يعني الرمز المعماري `10-4-2 network`؟ و (2) إمتى بنوصف الشبكة بإنها «متصلة جزئياً» (`Partially Connected`)؟",
        conceptClue: "في الجزء الأول، الترتيب القياسي لوصف أي شبكة عصبية بيمشي مع اتجاه تدفق البيانات من الشمال لليمين: «طبقة الدخل — الطبقة المخفية — طبقة الخرج»، وكل رقم بيمثّل عدد العقد/الخلايا في الطبقة دي. وفي الجزء التاني، قارن بين `Fully Connected` (كل عقدة متوصلة بكل عقد الطبقة اللي بعدها بالكامل) وبين `Partially Connected` (عكسها: بعض الوصلات غير موجودة!).",
        watchOut: "ما تقراش الأرقام `10-4-2` بالعكس أو تفتكر إنها عدد طبقات مش عدد عقد! وكمان `Partially Connected` معناها «وصلات مفقودة» مش وجود حلقات راجعة ولا غياب الـ `Bias`."
      },
      whyEn: "Slide 29: A 10-4-2 network has 10 source nodes, 4 hidden neurons, and 2 output neurons; it is partially connected if some connections between adjacent layers are missing.",
      explanationAr: {
        questionExplain: "السؤال بيختبر فهمك لمثال وتصنيف `Slide 29` للشبكات الأمامية متعددة الطبقات (`Multilayer Feedforward Networks`): تفسير الترميز المعماري `10-4-2` والفرق بين الشبكة المتصلة كلياً (`Fully Connected`) والمتصلة جزئياً (`Partially Connected`).",
        summary: "شبكة `10-4-2` معناها `10` عقد إدخال (`Source Nodes`)، و `4` خلايا مخفية (`Hidden Neurons`)، و `2` خلية إخراج (`Output Neurons`)؛ وتُسمى الشبكة `Partially Connected` عندما تكون بعض وصلات الأوزان بين الطبقات المتجاورة مفقودة (`Missing`).",
        details: [
          "قراءة الترميز `10-4-2` دائماً من اليسار إلى اليمين بترتيب تدفق الإشارة: `Input (10)` → `Hidden (4)` → `Output (2)`.",
          "في الشبكة المتصلة كلياً (`Fully Connected`): كل عقدة في أي طبقة تكون متصلة بكل عقدة في الطبقة الأمامية المجاورة لها — يعني في شبكة `10-4-2` المتصلة كلياً عندنا `10 × 4 = 40` وزن بين الدخل والمخفية + `4 × 2 = 8` أوزان بين المخفية والخرج = `48` وزن اتصال (بخلاف الـ `Biases`).",
          "في الشبكة المتصلة جزئياً (`Partially Connected`): بعض وصلات الأوزان دي بتكون محذوفة أو مفقودة (`Missing`) بين طبقتين متجاورتين، فعدد الأوزان الفعلي بيكون أقل من `48` (وده فكرة قريبة من الـ `Pruning` أو الـ `Local Connectivity`).",
          "معلومة إضافية مهمة: لو شبكة `10-4-2` سُئلت عن عدد «الطبقات الحسابية» فيها، الإجابة `2` (المخفية + الإخراج) لأننا لا نعد طبقة الإدخال (`10 source nodes`)."
        ],
        whyOthersWrong: "• الاختيار (A): غلط في الترتيب (بدل الإدخال والمخفية)، وغلط في تعريف `Partially Connected` لأن وجود `Feedback Loops` يحوّلها لشبكة `Recurrent` وليس متصلة جزئياً.\n• الاختيار (C): غلط لأن الأرقام `10-4-2` هي أعداد العقد في كل طبقة وليست عدد طبقات و `Biases` وأوزان، كما أن الاتصال الجزئي يعني نقص وصلات أوزان وليس غياب الـ `Bias`.\n• الاختيار (D): غلط لأنه عكس الترتيب (بدأ بالـ `Output` بدل `Input`)، وكمان `Unidirectional` هي صفة لكل الشبكات الأمامية سواء كانت متصلة كلياً أو جزئياً."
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
      hintAr: {
        questionExplain: "السؤال بيسأل عن القائمة الدقيقة لخصائص شبكة هوبفيلد (`Hopfield Network`) كما وردت في المحاضرة الخامسة (`Slide 32`): إيه هي طبيعة وصلاتها، وعدد طبقاتها، وهل فيها ترتيب هرمي أو طبقة مخفية أو حلقات تغذية ذاتية (`Self-feedback Loops`)؟",
        conceptClue: "قارن شبكة `Hopfield` بباقي الشبكات المتكررة من ناحية `4` نقاط حاسمة في `Slide 32`: طبيعة وصلاتها (متماثلة في الاتجاهين `wᵢⱼ = wⱼᵢ` ولا أمامية؟)، وهل فيها طبقات مخفية وترتيب هرمي ولا كل عقدها في طبقة واحدة؟ وهل مسموح للخلية توصل مخرجها لنفسها مباشرة (`wᵢᵢ`) ولا لأ؟ طابق الشروط دي عشان تفرّقها بدقة عن باقي الاختيارات!",
        watchOut: "انتبه جداً للفخ المقارن بين `Slide 32` و `Slide 34`! فيه اختيار بيقول «وصلات متماثلة WITH hidden units» — ده وصف شبكة تانية مشهورة في المحاضرة مش `Hopfield`! راجع وجود الطبقة المخفية كويس."
      },
      whyEn: "Slide 32: Hopfield is a special recurrent network with symmetrical bidirectional weights, no hierarchy, single layer, no hidden layer, and no self-feedback loops.",
      explanationAr: {
        questionExplain: "السؤال بيختبر خصائص شبكة هوبفيلد (`Hopfield Network`, `Slide 32`) — وهي من أهم الشبكات المتكررة الترابطية — وبيقيس قدرتك على تمييزها بدقة عن الشبكات الأمامية وعن آلة بولتزمان (`Boltzmann Machine`).",
        summary: "تتميز شبكة `Hopfield` بأنها شبكة متكررة ذات وصلات متماثلة وثنائية الاتجاه (`Symmetrical Bidirectional Connections`)، وطبقة واحدة تعمل كدخل وخرج معاً، وبدون طبقة مخفية (`NO Hidden Layer`)، وبدون ترتيب هرمي (`NO Hierarchy`)، وبدون حلقات تغذية ذاتية (`NO Self-feedback Loops`).",
        details: [
          "معنى الوصلات المتماثلة ثنائية الاتجاه (`Symmetrical & Bidirectional`): لو فيه وصلة بين الخلية `i` والخلية `j`، بتكون الإشارة رايحة جاية في الاتجاهين وبنفس الوزن بالظبط (`wᵢⱼ = wⱼᵢ`).",
          "مفيش فيها ترتيب هرمي ولا طبقات مخفية: كل الخلايا في طبقة واحدة مترابطة ببعضها (مع مؤخر زمني لوحدة زمن `z⁻¹`)، ونفس الخلايا بتستقبل النمط المبدئي (`Input`) ثم تتحدث حالتها حتى تستقر على النمط المسترجع (`Output`).",
          "شرط عدم وجود حلقات ذاتية (`NO Self-feedback Loops`): يعني مفيش خلية بتوصل مخرجها لنفسها مباشرة (`wᵢᵢ = 0`)، وده شرط رياضي مهم لضمان استقرار دالة الطاقة (`Energy Function`) في شبكة `Hopfield`.",
          "الفرق الذهبي مع `Boltzmann Machine` (`Slide 34`): الاتنين وصلاتهم متماثلة، لكن `Hopfield` «بدون» خلايا مخفية (`NO Hidden Layer`)، أما `Boltzmann Machine` فـ «معها» خلايا مخفية (`WITH Hidden Units`)!"
        ],
        whyOthersWrong: "• الاختيار (A): غلط لأنه نسب لها ثلاث صفات عكس `Slide 32` تماماً (`Hierarchical`, `Multilayer`, `Self-feedback loops`).\n• الاختيار (C): غلط لأن `Hopfield` شبكة متكررة غير خاضعة للإشراف (`Recurrent Unsupervised`, `Slide 50`) وليست `Feedforward` ولا تُدرّب بـ `Backpropagation`.\n• الاختيار (D): فخ قريب جداً! الوصف «شبكة متصلة بشكل متماثل ومعاها وحدات مخفية» هو تعريف `Boltzmann Machine` (`Slide 34`) مش `Hopfield`."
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
      hintAr: {
        questionExplain: "السؤال بيسأل عن مقارنة آلات بولتزمان (`Boltzmann Machines`, `Slide 34`) بكلٍ من شبكات هوبفيلد (`Hopfield Networks`) والشبكات العصبية المتكررة العامة (`General Recurrent Neural Networks / RNNs`) من حيث وجود الوحدات المخفية، القوة الحسابية، وخوارزمية التعلم.",
        conceptClue: "رتّب الثلاث شبكات دول من الأقل قوة للأكثر قوة بناءً على القيود الهيكلية في كل واحدة: `Hopfield` متماثلة وبدون وحدات مخفية (الأكثر تقييداً)، بعدين `Boltzmann Machine` أضافت وحدات مخفية مع بقاء التماثل في الأوزان، بعدين `General RNNs` حرّرت الأوزان كمان (مفيش شرط تماثل). فين تقع `Boltzmann Machine` في الترتيب ده، وإيه ميزتها التعليمية المشهورة؟",
        watchOut: "انتبه لطرفي المقارنة: `Boltzmann Machine` مش أضعف من `Hopfield` ومش أقوى من كل الـ `General RNNs` — مكانها محصور بدقة «في النص» بين الاتنين!"
      },
      whyEn: "Slide 34: Boltzmann machines are symmetrically connected networks with hidden units — more powerful than Hopfield nets, less powerful than RNNs, with a simple learning algorithm.",
      explanationAr: {
        questionExplain: "السؤال بيختبر محتوى `Slide 34` بالكامل حول آلات بولتزمان (`Boltzmann Machines`): بنيتها (الوحدات المرئية والمخفية)، وموقعها من حيث القوة التعبيرية مقارنةً بـ `Hopfield` و `General RNNs`، وميزة خوارزمية تعلمها.",
        summary: "آلات بولتزمان (`Boltzmann Machines`) شبكات متصلة بشكل متماثل وتحتوي على وحدات مخفية (`Hidden Units`)، لذا فهي أقوى بكثير من شبكات `Hopfield`، لكنها أقل قوة من الشبكات المتكررة العامة (`General RNNs`)، وتتميز بأن لها خوارزمية تعلم بسيطة وجميلة جداً (`Beautifully simple learning algorithm`).",
        details: [
          "البنية الهيكلية في `Slide 34`: تتكون من نوعين من العقد — وحدات مرئية (`Visible Units`) ووحدات مخفية (`Hidden Units`) — متصلة ببعضها بوصلات متماثلة (`Symmetrical Connections`).",
          "ليه أقوى بكثير من `Hopfield`؟ لأن إضافة الوحدات المخفية (`Hidden Units`) بتخلي الشبكة قادرة تمثّل توزيعات احتمالية وأنماط داخلية معقدة جداً تعجز عنها طبقة `Hopfield` الواحدة.",
          "ليه أقل قوة من `General RNNs`؟ لأن اشتراط تماثل الأوزان (`wᵢⱼ = wⱼᵢ`) بيقيّد ديناميكية الشبكة مقارنة بالـ `RNN` العامة اللي أوزانها ممكن تكون غير متماثلة وموجهة لنمذجة أي تسلسل زمني معقد.",
          "احفظ سلم القوة الذهبي من `Slide 34` للامتحان: `Hopfield Networks` < `Boltzmann Machines` < `General RNNs`، وتذكّر إنها بتندرج تحت `Stochastic Learning` في `Slide 48` و `Recurrent + Supervised` في شجرة `Slide 50`."
        ],
        whyOthersWrong: "• الاختيار (B): غلط تماماً لأن `Boltzmann Machines` تحتوي على `Hidden Units` (وده سر تفوقها) وهي «أقوى» بكتير من `Hopfield` مش أضعف.\n• الاختيار (C): غلط لأنها شبكة متكررة (`Recurrent`) بوصلات متماثلة ثنائية الاتجاه وليست `Feedforward`.\n• الاختيار (D): غلط لأنها «أقل قوة» (`Less powerful`) من الشبكات المتكررة العامة (`General RNNs`) بسبب قيد التماثل في الوصلات."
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
      hintAr: {
        questionExplain: "مسألة جبرية مباشرة من مخطط تدفق الإشارة لنظام التغذية الراجعة ذي الحلقة الواحدة (`Single-Loop Feedback Signal-Flow Graph`, `Slide 35`): عندنا معادلتين للنظام: `yₖ(n) = A[x'ⱼ(n)]` و `x'ⱼ(n) = xⱼ(n) + B[yₖ(n)]`. المطلوب استنتاج المعادلة المغلقة النهائية التي تعبّر عن المخرج `yₖ(n)` بدلالة المدخل `xⱼ(n)` فقط.",
        conceptClue: "حلها بالجبر البسيط في `4` سطور سريعة: (1) عوّض بقيمة `x'ⱼ(n)` من المعادلة التانية جوه المعادلة الأولى. (2) وزّع المعامل `A` على القوس فينتج حدين: حد فيه `xⱼ(n)` وحد فيه `yₖ(n)`. (3) انقل الحد اللي فيه `yₖ(n)` للطرف الشمال عشان تجمع كل الـ `yₖ(n)` في ناحية واحدة (ركز في تغيير الإشارة!). (4) خد `yₖ(n)` عامل مشترك واقسم الطرفين على القوس اللي جنبه.",
        watchOut: "أكبر فخ في السؤال ده هو «إشارة المقام»! في المعادلة المعطاة التغذية الراجعة موجبة (`+ B[yₖ(n)]`)، فلما تنقل الحد `AB yₖ(n)` من الطرف اليمين للطرف الشمال، إشارته بتتقلب من موجب لسالب — إوعى تغلط وتسيبها موجب!"
      },
      whyEn: "Slide 35: Substituting x'ⱼ(n) gives yₖ = A xⱼ + AB yₖ → yₖ(1 − AB) = A xⱼ → yₖ(n) = (A / (1 − AB))[xⱼ(n)].",
      explanationAr: {
        questionExplain: "السؤال بيختبر اشتقاق معادلة النظام المغلق للتغذية الراجعة (`Closed-Loop Feedback Formula`, `Slide 35`): معطى أن `yₖ(n) = A[x'ⱼ(n)]` حيث `x'ⱼ(n) = xⱼ(n) + B[yₖ(n)]` (معامل أمامي `A` ومعامل تغذية راجعة موجبة `B`)، والمطلوب إيجاد `yₖ(n)` كدالة صريحة في `xⱼ(n)`.",
        summary: "بالتعويض وحل المعادلة الجبرية لـ `yₖ(n)`، نحصل على المعادلة المغلقة الشهيرة: `yₖ(n) = (A / (1 − AB)) [xⱼ(n)]`، حيث يظهر طرح `1 − AB` في المقام لأن التغذية الراجعة هنا موجبة.",
        details: [
          "الخطوة الأولى — التعويض المباشر بـ `x'ⱼ(n)` داخل معادلة `yₖ(n)`:\n`yₖ(n) = A[xⱼ(n) + B yₖ(n)]`.",
          "الخطوة الثانية — توزيع المعامل الخطي `A` على القوس:\n`yₖ(n) = A xⱼ(n) + AB yₖ(n)`.",
          "الخطوة الثالثة — نقل الحد `+ AB yₖ(n)` إلى الطرف الأيسر بعكس إشارته وأخذ `yₖ(n)` عاملاً مشتركاً:\n`yₖ(n) − AB yₖ(n) = A xⱼ(n)` ← `(1 − AB) yₖ(n) = A xⱼ(n)`.",
          "الخطوة الرابعة — القسمة على `(1 − AB)` لإيجاد دالة النقل المغلقة:\n`yₖ(n) = (A / (1 − AB)) [xⱼ(n)]`. لاحظ قاعدة هندسة التحكم الذهبية: تغذية راجعة موجبة (`+ B`) تعطي مقاماً سالباً (`1 − AB`)، أما السالبة (`− B`) فتعطي مقاماً موجباً (`1 + AB`)."
        ],
        whyOthersWrong: "• الاختيار (A): فخ الإشارة الأشهر! المقام `(1 + AB)` بيظهر بس لو كانت التغذية الراجعة سالبة (`x'ⱼ = xⱼ − B yₖ`)، أما هنا الإشارة المعطاة موجبة (`+ B`) فلازم المقام يبقى `(1 − AB)`.\n• الاختيار (C): غلط لأنه قلب الكسر تماماً (`(1 − AB) / A` بدل `A / (1 − AB)` — ده بيساوي `xⱼ / yₖ` مش `yₖ / xⱼ`).\n• الاختيار (D): غلط لأن `(A + B)` جمع عشوائي للمعاملين يتجاهل إن الحلقة مغلقة وإن `yₖ(n)` موجود في الطرفين."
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
      hintAr: {
        questionExplain: "السؤال بيسأل عن آلية تحديث الأوزان في التعلم الخاضع للإشراف أو التعلم بوجود معلم (`Supervised Learning / Learning with a Teacher`, `Slides 40–41`): تعديل أوزان الاتصالات (`Connection Weights`) في النوع ده من التعلم بيعتمد على أنهي ثلاث كميات بالظبط؟",
        conceptClue: "تخيّل رسمة الحلقة المغلقة (`Closed-Loop Feedback System`) في `Slide 40`: عشان المعلم يصحح خطأ الشبكة، أولاً بنحسب إشارة الخطأ `Error = Desired − Actual` (وده محتاج كميتين: الإجابة المطلوبة من المعلم، والخرج الفعلي بتاع الشبكة!)؛ وثانياً، عشان نعرف «أنهي وزن» نعدّله وبأي مقدار، لازم نعرف إيه هي إشارة الدخل اللي كانت واصلة للوزن ده! اجمع الثلاث كميات دول سوا.",
        watchOut: "احذر من الفخ القوي: الاعتماد على «إشارة الإدخال فقط» ده يخص «التعلم بدون معلم» (`Unsupervised Learning`) مش `Supervised Learning`! في وجود المعلم لازم نستخدم الاستجابة المطلوبة والخرج الفعلي كمان."
      },
      whyEn: "Slide 41: Weights are modified depending on (1) input signal received, (2) actual output value, and (3) desired response — forming a closed-loop feedback system.",
      explanationAr: {
        questionExplain: "السؤال بيختبر فهمك لآلية التعلم الخاضع للإشراف (`Supervised Learning`, `Slides 40–41`): إيه هي الثلاث كميات الأساسية اللي بتدخل في معادلة تعديل أوزان الاتصالات (`Weights Modification`) داخل نظام الحلقة المغلقة (`Closed-Loop Feedback System`).",
        summary: "في التعلم بإشراف المعلم (`Supervised Learning`)، يتم تعديل الأوزان بناءً على ثلاث كميات: (1) إشارة الإدخال المستقبَلة (`Input signal received`)، و (2) قيمة المخرج الفعلي للشبكة (`Actual output value`)، و (3) الاستجابة المطلوبة من المعلم (`Desired response`).",
        details: [
          "تأمل معادلة تصحيح الخطأ الكلاسيكية (مثل قاعدة دلتا و `LMS`): `Δw = η · (d − y) · x` — بص على الثلاث رموز اللي جوه المعادلة: `x` (إشارة الإدخال)، `y` (المخرج الفعلي)، `d` (الاستجابة المطلوبة من المعلم)!",
          "في مخطط `Slide 40`: البيئة (`Environment`) بتبعت نفس المدخل للمعلم (`Teacher`) وللشبكة العصبية (`Learning System`)؛ المعلم بيطلع `d` والشبكة بتطلع `y`، ونطرحهم في دائرة الجمع للحصول على إشارة الخطأ `e = d − y` اللي بترجع تعدّل أوزان الشبكة.",
          "بسبب رجوع إشارة الخطأ `e = d − y` لتعديل الأوزان باستمرار لتقليل الفرق بين `d` و `y`، يُسمى التعلم الخاضع للإشراف نظام تغذية راجعة بحلقة مغلقة (`Closed-Loop Feedback System`).",
          "مقارنة حاسمة مع `Unsupervised Learning` (`Slide 44`): بدون معلم مفيش `d` وبالتالي مفيش `e = d − y`، فالشبكة بتعدّل أوزانها بناءً على الإدخال `x` فقط (`Only the input`)."
        ],
        whyOthersWrong: "• الاختيار (A): غلط لأن تعديل الأوزان بناءً على إشارة الإدخال فقط (`Only the input signal`) هو تعريف التعلم غير الخاضع للإشراف (`Unsupervised Learning`, `Slide 44`) وليس `Supervised`.\n• الاختيار (C): غلط لأن عدد الطبقات المخفية معمارية ثابتة للشبكة وليس كمية الخطأ والدخل المستخدمة في تعديل كل وزن.\n• الاختيار (D): غلط لأن معامل الضوضاء `T` يخص الخلية الاحتمالية (`Stochastic Neuron`) وليس أساس تعديل الأوزان في التعلم بإشراف."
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
      hintAr: {
        questionExplain: "السؤال بيسأل عن خوارزميتين من خوارزميات التعلم غير الخاضع للإشراف (`Unsupervised Learning`, `Slide 45`) والمقترنين على الترتيب بمهمتين أساسيتين: (1) تقليل الأبعاد (`Dimensionality Reduction` — شبيهة بـ `PCA`)، و (2) التجميع التلقائي (`Clustering` — مثل خرائط `SOFM`).",
        conceptClue: "طبّق الاستبعاد الذكي: السؤال محدد بخوارزميات «بدون معلم» (`Unsupervised`)! استبعد فوراً أي اختيار فيه خوارزميات بتحتاج معلم وإجابة صحيحة (`Supervised`) أو دوال تنشيط وخسارة، وبعدين طابق بين تقليل الأبعاد وبين القاعدة اللي بتقوّي الارتباط بين الخلايا المتزامنة، وبين التجميع التلقائي والقاعدة اللي بتخلي الخلايا تتنافس للفوز بالمدخل.",
        watchOut: "انتبه للترتيب (`Respectively`): خوارزمية تقليل الأبعاد (`PCA`) تيجي الأول، وخوارزمية التجميع (`SOFM`) تيجي التانية — ما تبدّلش وظيفة الاتنين!"
      },
      whyEn: "Slide 45: Hebbian learning is used for dimensionality reduction (similar to PCA), and Competitive learning is used for clustering (e.g., Self-Organizing Feature Maps, SOFM).",
      explanationAr: {
        questionExplain: "السؤال بيختبر تفاصيل التعلم بدون معلم (`Unsupervised Learning`, `Slide 45`): إيه هما الخوارزميتين الرئيسيتين المذكورتين في السلايد، وأنهي واحدة بتُستخدم لتقليل الأبعاد (`Dimensionality Reduction`) وأنهي واحدة بتُستخدم للتجميع (`Clustering`).",
        summary: "في التعلم بدون معلم (`Slide 45`)، يُستخدم التعلم الهيبي (`Hebbian Learning`) لتقليل الأبعاد (`Dimensionality Reduction`, مثل `PCA`)، ويُستخدم التعلم التنافسي (`Competitive Learning`) للتجميع التلقائي (`Clustering`, وأشهر أمثلته خرائط `SOFM`).",
        details: [
          "في الـ `Unsupervised Learning` مفيش معلم ولا إشارة خطأ (`No desired response, no error signal`)، فالهدف هو اكتشاف البنية الكامنة (`Structure`) وأوجه التشابه والاختلاف في البيانات غير الموسومة (`Unlabeled Data`).",
          "الخوارزمية الأولى — `Hebbian Learning`: بتقوّي الأوزان بين الخلايا اللي بتنشط مع بعض وبتستخرج الاتجاهات ذات التباين الأعلى في البيانات، فبتعمل تقليل للأبعاد (`Dimensionality Reduction`) بشكل شبيه جداً بتحليل المكونات الرئيسية `PCA`.",
          "الخوارزمية الثانية — `Competitive Learning`: الخلايا بتتنافس مع بعض على تمثيل المدخل والخلية الفائزة بتعدّل أوزانها تقرّب من المدخل، وده بيكتشف الفئات تلقائياً (`Clustering`) زي خرائط الخصائص ذاتية التنظيم `Self-Organizing Feature Maps (SOFM)`.",
          "تطبيق مهم في `Slide 46` (النهج الكلاسيكي للتصنيف): بنستخدم شبكة `Unsupervised` أولاً لاستخراج الخصائص وتقليل الأبعاد من فضاء `m` إلى فضاء أصغر `q`، ثم نمررها لشبكة `Supervised` للتصنيف في فضاء القرار `r`!"
        ],
        whyOthersWrong: "• الاختيار (A): غلط لأن `Backpropagation` و `LMS` هما خوارزميات تصحيح خطأ تحت التعلم الخاضع للإشراف (`Supervised Learning`, `Slide 42`) وليستا `Unsupervised`.\n• الاختيار (C): غلط لأن `Perceptron` و `Adaline` شبكات أمامية تُدرّب بالتعلم الخاضع للإشراف (`Supervised`, `Slide 47`).\n• الاختيار (D): غلط لأن `Softmax` دالة تنشيط و `Cross-Entropy` دالة خسارة وليستا خوارزميتي تعلم بدون معلم لتقليل الأبعاد والتجميع."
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
      hintAr: {
        questionExplain: "السؤال بيسأل بشكل مباشر عن القائمة الرباعية في `Slides 48–49` من المحاضرة الخامسة: إيه هما الأربعة أنواع الأساسية لقواعد التعلم (`FOUR Basic Types of Learning Rules`) اللي بتحكم إزاي أوزان الشبكة العصبية بتتغير؟",
        conceptClue: "استخدم التمييز بين المفاهيم الأساسية في المادة: السؤال عايز «قواعد تعلم» (`Learning Rules` — يعني طرق تعديل الأوزان)، مش أسماء دوال تنشيط، ولا أسماء طبقات شبكة، ولا مقاييس تقييم أداء مصنّف! استرجع الفروع الأربعة لشجرة `Slide 48`: اتنين تحت الـ `Unsupervised` واتنين تحت الـ `Supervised`.",
        watchOut: "ما تتلخبطش بين «خصائص الشبكة الثلاثة» (`Slide 4`) وبين «قواعد التعلم الأربعة» (`Slide 49`)؛ كل اختيار غلط هنا بيعدّ لك عائلة مفاهيم مختلفة تماماً عن قواعد التعلم!"
      },
      whyEn: "Slide 49 lists the four basic types of learning rules: (1) Hebbian, (2) Error correction / Gradient descent, (3) Competitive, and (4) Stochastic learning (e.g., Boltzmann Machine).",
      explanationAr: {
        questionExplain: "السؤال بيختبر حفظك وفهمك للأنواع الأربعة الأساسية لقواعد التعلم (`Four Basic Types of Learning Rules`) المذكورة في `Slides 48–49` من المحاضرة الخامسة، وتمييزها عن دوال التنشيط والطبقات ومقاييس التقييم.",
        summary: "الأنواع الأربعة الأساسية لقواعد التعلم في المحاضرة الخامسة (`Slides 48–49`) هي: (1) التعلم الهيبي (`Hebbian`)، و (2) تصحيح الخطأ / انحدار التدرج (`Error Correction / Gradient Descent`)، و (3) التنافسي (`Competitive`)، و (4) التعلم الاحتمالي (`Stochastic Learning`).",
        details: [
          "في شجرة `Slide 48`، القواعد الأربعة موزعة كالتالي: تحت فرع `Unsupervised` عندنا `Hebbian Learning` و `Competitive Learning`؛ وتحت فرع `Supervised` عندنا `Error Correction` (مثل `LMS` و `Backpropagation`) و `Stochastic Learning` (مثل `Boltzmann Machine`).",
          "ملحوظة دقيقة جداً في `Slide 49`: رغم التقسيم الشائع في الشجرة، كل قاعدة من القواعد الأربعة يمكن تدريبها بمعلم أو بدون معلم حسب التصميم، ولكل منها معمارية وخوارزمية تعلم مناسبة لها.",
          "لمحة عن جوهر كل قاعدة: `Hebbian` يعتمد على التزامن والارتباط بين الخلايا؛ `Error Correction` يقلل الفرق `d − y`؛ `Competitive` يجعل الخلايا تتنافس للفوز بالمدخل؛ و `Stochastic` يضبط الأوزان باستخدام الاحتمالات والطاقة الحرارية.",
          "احفظ الأربع كلمات دول ككلمة سر للامتحان: `Hebbian` + `Error Correction` + `Competitive` + `Stochastic`."
        ],
        whyOthersWrong: "• الاختيار (A): غلط لأن `Linear, Step, Sigmoid, ReLU` هي أسماء «دوال تنشيط» (`Activation Functions`) وليست قواعد تعلم.\n• الاختيار (C): غلط لأن `Input, Hidden, Output, Bias` هي مكونات وطبقات بنية الشبكة (`Network Structure`) وليست قواعد تعلم.\n• الاختيار (D): غلط لأن `Accuracy, Precision, Recall, F1` هي «مقاييس تقييم» (`Evaluation Metrics`) لأداء المصنّف وليست قواعد لتحديث الأوزان."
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
      hintAr: {
        questionExplain: "سؤال شامل ومهم جداً من شجرة التصنيف الكاملة للشبكات العصبية في آخر المحاضرة الخامسة (`Slide 50`): السؤال طالب حاجتين معاً: (1) أنهي مجموعة شبكات بتنتمي لفرع المتكررة + الخاضعة للإشراف (`RECURRENT + SUPERVISED`)؟ و (2) ماذا يعني كل من الاختصارين `LAM` و `BAM`؟",
        conceptClue: "قسّم السؤال لجزئين لتحله بسهولة: أولاً، استبعد فوراً أي مجموعة فيها شبكات أمامية (`Feedforward` زي `Perceptron`, `MLP`, `PCA`) أو شبكات بدون معلم (`Unsupervised` زي `SOFM`, `ART`, `Hopfield`) عشان تحصر مجموعة المتكررة الخاضعة للإشراف؛ ثانياً، افتكر إن الاختصارين `LAM` و `BAM` بينتموا لعائلة «الذواكر الترابطية» في `Slide 50` فاستبعد أي تفسيرات مخترعة مالهاش علاقة بالذاكرة الترابطية.",
        watchOut: "الفخ الكلاسيكي هنا هو الخلط بين فرع `Recurrent + Unsupervised` (اللي فيه `Hopfield`, `SOFM`, `ART`, `BAM`) وبين فرع `Recurrent + Supervised`! راجع الأربعة فروع في `Slide 50` بعناية قبل الاختيار."
      },
      whyEn: "Slide 50 Taxonomy: Recurrent + Supervised = (Elman, Jordan, Boltzmann Machine); Recurrent + Unsupervised = (SOFM, ART, Hopfield, BAM); Feedforward + Supervised = (Perceptron, LMS, MLP(BP)); Feedforward + Unsupervised = (PCA, LAM). LAM = Linear Associative Memory, BAM = Bidirectional Associative Memory.",
      explanationAr: {
        questionExplain: "السؤال بيختبر حفظك الدقيق لشجرة التصنيف الكاملة للشبكات العصبية (`Taxonomy of Neural Networks — Architecture × Learning Method`) واختصارات الذاكرة الترابطية في `Slide 50`: مطلوب تحديد شبكات فرع `Recurrent + Supervised` وتفكيك الاختصارين `LAM` و `BAM`.",
        summary: "من شجرة التصنيف في `Slide 50`، مجموعة `Recurrent + Supervised` تضم شبكات `Elman` و `Jordan` و `Boltzmann Machine`؛ والاختصار `LAM` يعني `Linear Associative Memory`، والاختصار `BAM` يعني `Bidirectional Associative Memory`.",
        details: [
          "راجع الأربعة فروع الكاملة لشجرة `Slide 50` (مضمونة في الامتحان!):\n1) `Feedforward + Unsupervised` ← `PCA`، و `LAM` (`Linear Associative Memory`).",
          "2) `Feedforward + Supervised` ← `Perceptron`، و `LMS`، و `MLP (BP)` حيث `BP = Backpropagation algorithm`.",
          "3) `Recurrent + Unsupervised` ← `SOFM`، و `ART`، و `Hopfield`، و `BAM` (`Bidirectional Associative Memory`).",
          "4) `Recurrent + Supervised` ← `Elman`، و `Jordan`، و `Boltzmann Machine`. لاحظ إن `Elman` و `Jordan` هما أشهر شبكتين متكررتين تاريخيتين للبيانات المتسلسلة (فيهم طبقة سياق `Context Layer`)، ومعاهم `Boltzmann Machine` في الفرع ده."
        ],
        whyOthersWrong: "• الاختيار (A): غلط لأن `Perceptron, LMS, MLP(BP)` تنتمي لفرع `Feedforward + Supervised` (وليس `Recurrent`)، كما أن تفكيك `LAM` و `BAM` هنا تخمينات مختلقة خاطئة.\n• الاختيار (C): غلط لأن `SOFM, ART, Hopfield, BAM` تنتمي لفرع `Recurrent + Unsupervised` (وليس `Supervised`)، وتفكيك الاختصارات فيها غير صحيح.\n• الاختيار (D): غلط لأن `PCA, LAM` تنتمي لفرع `Feedforward + Unsupervised`، كما أن تفكيك `BAM` إلى `Binary Adaptive Model` غير صحيح."
      }
    }
  ]
});
