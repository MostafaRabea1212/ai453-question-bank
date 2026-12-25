window.DL_LECTURES.push({
  id: 7,
  number: 7,
  badgeAr: "المحاضرة 6 · ج2",
  headerLabelEn: "Lecture 6 (Part 2)",
  pdfId: "dl-lec-6-2",
  titleEn: "MLP, Backpropagation, Improving Training & Regularization (Part 2)",
  titleAr: "الشبكات متعددة الطبقات، الانتشار الخلفي، تحسين التدريب والتنظيم (الجزء الثاني)",
  subtitleAr: "معمارية MLP وخوارزمية Backpropagation، حل XOR، Local Minima، Momentum، Adaptive LR، Batch Normalization، و Regularization (Early Stopping, L2, Dropout, Augmentation)",
  summarySections: [
    {
      id: "dl6p2-recap-mlp",
      titleEn: "Roadmap, Recap of Part 1 & Multilayer Perceptron (MLP) Architecture",
      isSupplement: false,
      slideRef: "Week 6 Part 2 · Slides 4–8",
      blocks: [
        {
          type: "list",
          titleEn: "Lecture Roadmap (Slide 4):",
          ordered: false,
          items: [
            { leadEn: "Recap:", textEn: "From the Perceptron and ADALINE to multilayer networks.", arabicPrefix: "الشرح:", arabicNote: "مراجعة سريعة لانتقالنا من `Perceptron` و `ADALINE` إلى الشبكات متعددة الطبقات." },
            { leadEn: "Part 3 – Multilayer Perceptron & Backpropagation:", textEn: "Hidden layers, differentiable activations, and the XOR example.", arabicPrefix: "الشرح:", arabicNote: "الجزء الثالث: الشبكات متعددة الطبقات `MLP` وخوارزمية الانتشار الخلفي `Backpropagation`، الطبقات المخفية، دوال التنشيط القابلة للتفاضل، وحل مشكلة `XOR`." },
            { leadEn: "Part 4 – Improving Training:", textEn: "Local minima, momentum, adaptive learning rate, input normalization, and batch normalization.", arabicPrefix: "الشرح:", arabicNote: "الجزء الرابع: تسريع وتحسين التدريب عبر التعامل مع الـ `Local Minima`، الـ `Momentum`، معدل التعلم التكيفي `Adaptive LR`، تطبيع المدخلات، و `Batch Normalization`." },
            { leadEn: "Part 5 – Overfitting and Regularization:", textEn: "Early stopping, weight decay, dropout, data augmentation, and exercises.", arabicPrefix: "الشرح:", arabicNote: "الجزء الخامس: منع الـ `Overfitting` وتطبيق التنظيم `Regularization` (الإيقاف المبكر `Early Stopping`، اضمحلال الأوزان `Weight Decay`، الإسقاط `Dropout`، وزيادة البيانات `Data Augmentation`)." }
          ]
        },
        {
          type: "table",
          titleEn: "Recap of Part 1 — Why We Need Multilayer Networks (Slide 5):",
          headers: ["Model / Concept", "Rule & Behavior", "Key Limitation"],
          rows: [
            ["Perceptron", "Hard-limit neuron trained by w ← w + η(t − y)x", "Converges ONLY if the training data are linearly separable"],
            ["ADALINE / LMS", "Linear output; minimizes Mean Squared Error (MSE) via gradient descent: Δw = η(d − y)x", "Still a single layer → produces only a linear decision boundary"],
            ["Single-Layer Limitation", "One layer produces only a single straight line / hyperplane", "Cannot solve non-linearly separable problems such as XOR"],
            ["Today's Solution", "Add hidden layers + Backpropagation, then improve training & apply regularization", "Overcomes linear separability limit and improves convergence & generalization"]
          ],
          captionPrefix: "الترجمة والشرح:",
          captionAr: "مراجعة الجزء الأول (`Slide 5`): الـ `Perceptron` بيستخدم دالة عتبة حادة (`Hard-limit`) وقاعدة تحديث `w ← w + η(t − y)x` لكنه ما بيتقاربش غير لو البيانات قابلة للفصل الخطي. أما `ADALINE / LMS` فخرجه خطي وبيقلل الـ `MSE` بـ `Gradient Descent` بالقاعدة `Δw = η(d − y)x`، بس الاتنين طبقة واحدة فحدود قرارهم خط مستقيم وبيفشلوا في `XOR` — وده اللي هتحله الطبقات المخفية مع `Backpropagation` النهاردة!"
        },
        {
          type: "definition",
          titleEn: "Architecture of Multilayer Perceptron (MLP) Networks (Slide 7)",
          textEn: "• It is a feed-forward network: full connections between nodes in adjacent layers, and NO connections within the same layer.\n• An MLP consists of three or more layers: an input layer, an output layer, and one or more hidden layers of nonlinearly activating nodes that are differentiable.\n• The most commonly used nonlinear activation functions are sigmoid functions.",
          arabicPrefix: "الشرح:",
          arabicNote: "معمارية الـ `MLP` ثلاث شروط لازم تحفظهم للامتحان: (1) شبكة أمامية (`Feed-forward`) فيها توصيل كامل بين كل طبقتين متجاورتين، ومفيش أي توصيلات بين خلايا نفس الطبقة (`NO intra-layer connections`)، (2) تتكون من 3 طبقات فأكثر (طبقة دخل + طبقة مخفية واحدة على الأقل + طبقة خرج)، (3) خلاياها بتستخدم دوال تنشيط لا خطية وقابلة للتفاضل (`Nonlinear & Differentiable`)، وأشهرها دوال الـ `Sigmoid`."
        },
        {
          type: "definition",
          titleEn: "Two-Layer Network Notation (Slide 8)",
          textEn: "We concentrate on a two-layer network (two computational weight layers: hidden + output), which easily generalizes to more layers:\n• Inputs: xᵢ  (x₁, x₂, …, xₙ)\n• Input-to-hidden weights: wⱼᵢ  (weight from input unit i to hidden unit j)\n• Outputs of hidden layer: zⱼ\n• Hidden-to-output weights: wₖⱼ  (weight from hidden unit j to output unit k)\n• Network outputs: yₖ  (y₁, …, yₘ)",
          arabicPrefix: "الترجمة والشرح:",
          arabicNote: "لاحظ الترميز الدقيق في `Slide 8` عشان هتستخدمه في كل قوانين الـ `Backpropagation`: المدخلات اسمها `xᵢ` (`i` من `1` إلى `n`)، الوزن `wⱼᵢ` معناه من العقدة `i` إلى العقدة `j` (الوجهة الأول وبعدين المصدر!)، ومخرجات الطبقة المخفية اسمها `zⱼ`، والأوزان للطبقة الأخيرة `wₖⱼ` (من `j` إلى `k`)، والمخرجات النهائية `yₖ` (`k` من `1` إلى `m`)."
        },
        {
          type: "diagram",
          titleEn: "Two-Layer Multilayer Perceptron (MLP) Architecture & Weight Notation (Slides 7–8)",
          svg: `<svg viewBox="0 0 650 230" width="630" height="225" xmlns="http://www.w3.org/2000/svg" font-family="Inter, sans-serif">
            <defs><marker id="arrMLP" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#64748b"/></marker></defs>
            <text x="100" y="22" fill="currentColor" font-size="12" font-weight="700" text-anchor="middle">Input Layer (xᵢ)</text>
            <text x="325" y="22" fill="#0284c7" font-size="12" font-weight="700" text-anchor="middle">Hidden Layer (zⱼ)</text>
            <text x="550" y="22" fill="#0d9488" font-size="12" font-weight="700" text-anchor="middle">Output Layer (yₖ)</text>
            <!-- Connections input -> hidden -->
            <g stroke="#94a3b8" stroke-width="1.4" opacity="0.85">
              <line x1="122" y1="62" x2="300" y2="54" marker-end="url(#arrMLP)"/>
              <line x1="122" y1="62" x2="300" y2="112" marker-end="url(#arrMLP)"/>
              <line x1="122" y1="62" x2="300" y2="170" marker-end="url(#arrMLP)"/>
              <line x1="122" y1="115" x2="300" y2="54" marker-end="url(#arrMLP)"/>
              <line x1="122" y1="115" x2="300" y2="112" marker-end="url(#arrMLP)"/>
              <line x1="122" y1="115" x2="300" y2="170" marker-end="url(#arrMLP)"/>
              <line x1="122" y1="180" x2="300" y2="54" marker-end="url(#arrMLP)"/>
              <line x1="122" y1="180" x2="300" y2="112" marker-end="url(#arrMLP)"/>
              <line x1="122" y1="180" x2="300" y2="170" marker-end="url(#arrMLP)"/>
            </g>
            <!-- Connections hidden -> output -->
            <g stroke="#94a3b8" stroke-width="1.4" opacity="0.85">
              <line x1="347" y1="54" x2="525" y2="75" marker-end="url(#arrMLP)"/>
              <line x1="347" y1="54" x2="525" y2="155" marker-end="url(#arrMLP)"/>
              <line x1="347" y1="112" x2="525" y2="75" marker-end="url(#arrMLP)"/>
              <line x1="347" y1="112" x2="525" y2="155" marker-end="url(#arrMLP)"/>
              <line x1="347" y1="170" x2="525" y2="75" marker-end="url(#arrMLP)"/>
              <line x1="347" y1="170" x2="525" y2="155" marker-end="url(#arrMLP)"/>
            </g>
            <!-- Highlighted representative weights -->
            <line x1="122" y1="62" x2="300" y2="54" stroke="#1e40af" stroke-width="2.4" marker-end="url(#arrMLP)"/>
            <line x1="347" y1="54" x2="525" y2="75" stroke="#0d9488" stroke-width="2.4" marker-end="url(#arrMLP)"/>
            <!-- Input nodes -->
            <circle cx="100" cy="62" r="20" fill="#eef4fb" stroke="#1e3a5f" stroke-width="2"/>
            <text x="100" y="67" fill="#0f294a" font-size="13" font-weight="700" text-anchor="middle">x₁</text>
            <circle cx="100" cy="115" r="20" fill="#eef4fb" stroke="#1e3a5f" stroke-width="2"/>
            <text x="100" y="120" fill="#0f294a" font-size="13" font-weight="700" text-anchor="middle">x₂</text>
            <text x="100" y="152" fill="currentColor" font-size="16" font-weight="800" text-anchor="middle">⋮</text>
            <circle cx="100" cy="180" r="20" fill="#eef4fb" stroke="#1e3a5f" stroke-width="2"/>
            <text x="100" y="185" fill="#0f294a" font-size="13" font-weight="700" text-anchor="middle">xₙ</text>
            <!-- Hidden nodes -->
            <circle cx="325" cy="54" r="20" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
            <text x="325" y="59" fill="#0c4a6e" font-size="13" font-weight="700" text-anchor="middle">z₁</text>
            <circle cx="325" cy="112" r="20" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
            <text x="325" y="117" fill="#0c4a6e" font-size="13" font-weight="700" text-anchor="middle">zⱼ</text>
            <circle cx="325" cy="170" r="20" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
            <text x="325" y="175" fill="#0c4a6e" font-size="13" font-weight="700" text-anchor="middle">zₕ</text>
            <!-- Output nodes -->
            <circle cx="550" cy="75" r="20" fill="#ecfdf5" stroke="#0d9488" stroke-width="2"/>
            <text x="550" y="80" fill="#064e3b" font-size="13" font-weight="700" text-anchor="middle">y₁</text>
            <text x="550" y="120" fill="currentColor" font-size="16" font-weight="800" text-anchor="middle">⋮</text>
            <circle cx="550" cy="155" r="20" fill="#ecfdf5" stroke="#0d9488" stroke-width="2"/>
            <text x="550" y="160" fill="#064e3b" font-size="13" font-weight="700" text-anchor="middle">yₘ</text>
            <!-- Weight captions -->
            <rect x="148" y="198" width="136" height="24" rx="6" fill="#eef4fb" stroke="#1e40af" stroke-width="1.2"/>
            <text x="216" y="214" fill="#1e40af" font-size="11.5" font-weight="700" text-anchor="middle">wⱼᵢ (from i to j)</text>
            <rect x="372" y="198" width="140" height="24" rx="6" fill="#ecfdf5" stroke="#0d9488" stroke-width="1.2"/>
            <text x="442" y="214" fill="#065f46" font-size="11.5" font-weight="700" text-anchor="middle">wₖⱼ (from j to k)</text>
          </svg>`,
          captionAr: "معمارية شبكة `MLP` ذات الطبقتين الحسابيتين (`Slide 8`): المدخلات `x₁…xₙ` متصلة اتصالاً كاملاً بالطبقة المخفية عبر الأوزان `wⱼᵢ` لإنتاج `zⱼ`، والطبقة المخفية متصلة بالخرج عبر `wₖⱼ` لإنتاج `y₁…yₘ` — بدون أي وصلات داخل نفس الطبقة أو حلقات راجعة."
        }
      ]
    },
    {
      id: "dl6p2-backprop-activations",
      titleEn: "Backpropagation Algorithm, Stopping Criteria & Differentiable Activations",
      isSupplement: false,
      slideRef: "Week 6 Part 2 · Slides 9–13",
      blocks: [
        {
          type: "formula",
          titleEn: "Back-Propagation Algorithm — Complete Summary (Slide 9):",
          formula: "1. Initialize all weights to small random values.\n2. Repeat for each training example ⟨(x₁, …, xₙ), d⟩:\n   • Forward step:\n       Hidden:  netⱼ = Σᵢ wⱼᵢ xᵢ ,   zⱼ = f(netⱼ)\n       Output:  netₖ = Σⱼ wₖⱼ zⱼ ,   yₖ = f(netₖ)\n   • Backward step (error signals):\n       Output units:  δₖ = (dₖ − yₖ) · f′(netₖ)\n       Hidden units:  δⱼ = f′(netⱼ) · Σₖ δₖ wₖⱼ\n   • Update step:\n       Δwⱼᵢ = η · δⱼ · xᵢ   and   Δwₖⱼ = η · δₖ · zⱼ\n3. Repeat until overall error E(avg) becomes acceptably low.",
          latex: "\\begin{aligned} \\text{Forward:} &\\quad \\text{net}_j = \\sum_i w_{ji} x_i,\\; z_j = f(\\text{net}_j), \\quad \\text{net}_k = \\sum_j w_{kj} z_j,\\; y_k = f(\\text{net}_k) \\\\ \\text{Backward:} &\\quad \\delta_k = (d_k - y_k)\\, f'(\\text{net}_k), \\quad \\delta_j = f'(\\text{net}_j) \\sum_k \\delta_k w_{kj} \\\\ \\text{Update:} &\\quad \\Delta w_{ji} = \\eta\\, \\delta_j x_i, \\quad \\Delta w_{kj} = \\eta\\, \\delta_k z_j \\end{aligned}",
          noteAr: "ملخص خوارزمية الانتشار الخلفي `Backpropagation` كامل في 4 مراحل سهلة الحفظ:\n• التهيئة: نبدأ بأوزان عشوائية صغيرة.\n• المرور الأمامي (`Forward`): نحسب مجموع المدخلات الموزون `net` ثم دالة التنشيط `f` للطبقة المخفية (`zⱼ`) وبعدين لطبقة الخرج (`yₖ`).\n• المرور الخلفي (`Backward`): نحسب إشارة الخطأ `δₖ` عند الخرج من الفرق `(dₖ − yₖ)` مضروباً في المشتقة `f′(netₖ)`، وبعدين نرجّع الخطأ للوراء للطبقة المخفية بضرب `δₖ` في أوزانها `wₖⱼ` وجمعهم وضرب الناتج في `f′(netⱼ)`!\n• التحديث (`Update`): كل وزن يتعدل بـ `η × δ(الوجهة) × خرج(المصدر)` — يعني `Δwₖⱼ = η δₖ zⱼ` و `Δwⱼᵢ = η δⱼ xᵢ`."
        },
        {
          type: "list",
          titleEn: "Stopping Criteria of Backpropagation Training (Slide 10):",
          ordered: true,
          items: [
            { leadEn: "Fix the number of iterations:", textEn: "Stop training once a predetermined maximum number of epochs/iterations is reached.", arabicPrefix: "الشرح:", arabicNote: "تحديد عدد ثابت من التكرارات (`Epochs`) مسبقاً، والتوقف عند الوصول إليه." },
            { leadEn: "Threshold the output Mean Square Error (MSE):", textEn: "Stop when the overall training MSE / SSE drops below an acceptable threshold (e.g., < 0.001).", arabicPrefix: "الشرح:", arabicNote: "وضع عتبة لمتوسط مربعات الخطأ (`MSE`)، والتوقف بمجرد أن يقل الخطأ عنها (مثلاً أقل من `0.001`)." },
            { leadEn: "Use Cross-Validation (Early Stopping):", textEn: "Monitor error on a separate validation set and stop when validation error starts increasing (covered in detail in Part 5).", arabicPrefix: "الشرح:", arabicNote: "استخدام التحقق المتقاطع والإيقاف المبكر (`Cross-Validation / Early Stopping`) — وهنعرف في الجزء الخامس إنه أقوى معيار توقف لأنه يقف عند أفضل تعميم!" }
          ],
          footerPrefix: "ملحوظة التهيئة (Slide 10):",
          footerAr: "لبدء الـ `Backpropagation` لازم نحمّل قيمة مبدئية لكل وزن (عادة قيمة عشوائية صغيرة `Small random value`)، ثم نكرر التدريب حتى يتحقق أحد معايير التوقف الثلاثة."
        },
        {
          type: "callout",
          kind: "exam",
          titleAr: "سؤال امتحان كلاسيكي (Slide 11): ليه ما ينفعش نستخدم دالة Step أو Linear في MLP؟",
          textEn: "• Step function: NOT continuous and NOT differentiable → cannot compute gradient for Backpropagation.\n• Linear function: IS continuous & differentiable, BUT a multi-layer network with linear activations collapses into a single linear transformation — NO more powerful than a single-layer network!\n• Therefore, MLP activations MUST model biological firing rates and be: nonlinear, normalizable, and differentiable.",
          textAr: "انتبه للفرق القاتل ده في أسئلة الـ `MCQ`:\n• دالة `Step` مرفوضة لأنها غير متصلة وغير قابلة للتفاضل (`Not continuous / not differentiable`) فمفيش `Gradient`.\n• الدالة الخطية `Linear` متصلة وقابلة للتفاضل فعلاً، لكنها مرفوضة في الطبقات المخفية لأن تركيب أي عدد من الطبقات الخطية بيساوي طبقة خطية واحدة بس (`No more powerful than a single-layer network`)!\n• عشان كده دالة التنشيط في `MLP` لازم تكون: لا خطية (`Nonlinear`)، وقابلة للتطبيع (`Normalizable`)، وقابلة للتفاضل (`Differentiable`)."
        },
        {
          type: "table",
          titleEn: "Two Classical Differentiable Activation Functions for Backpropagation (Slides 12–13):",
          headers: ["Property", "1. Logistic Sigmoid (Slide 12)", "2. Hyperbolic Tangent (Slide 13)"],
          rows: [
            ["Definition", "yⱼ = f(netⱼ) = 1 / (1 + exp(−a · netⱼ)),   a > 0", "yⱼ = f(netⱼ) = a · tanh(b · netⱼ),   a, b > 0"],
            ["Output Range", "(0, 1)  [Uni-polar]", "(−a, a)  [Bi-polar]"],
            ["Derivative f′(netⱼ)", "f′(netⱼ) = a · yⱼ (1 − yⱼ)\nSpecial case a = 1:  f′ = y(1 − y)", "f′(netⱼ) = a b (1 − tanh²(b · netⱼ))\n        = (b / a)(a − yⱼ)(a + yⱼ)"],
            ["Output Node δₖ", "δₖ = (dₖ − yₖ) f′(netₖ)\n   = a (dₖ − yₖ) yₖ (1 − yₖ)", "δₖ = (b / a)(dₖ − yₖ)(a − yₖ)(a + yₖ)"],
            ["Hidden Node δⱼ", "δⱼ = f′(netⱼ) Σₖ δₖ wₖⱼ\n   = a zⱼ (1 − zⱼ) Σₖ δₖ wₖⱼ", "δⱼ = (b / a)(a − zⱼ)(a + zⱼ) Σₖ δₖ wₖⱼ"]
          ],
          captionPrefix: "الترجمة والشرح:",
          captionAr: "احفظ الجدول ده صم لأنه قلب مسائل الـ `Backpropagation` في الامتحان (`Slides 12–13`):\n• في `Logistic Sigmoid`: المشتقة بدلالة الخرج مباشرة `a · y(1 − y)`، ولما `a = 1` تبقى ببساطة `y(1 − y)`، والمدى `(0, 1)`.\n• في `Hyperbolic Tangent` العامة `a · tanh(b · net)`: المشتقة بتساوي `ab(1 − tanh²(b·net))` وبدلالة الخرج `y` بتتكتب بشكل عبقري `(b/a)(a − y)(a + y)`، والمدى `(−a, a)`.\n• ملحوظة `Slide 13`: دوال التنشيط التانية مثل `ReLU` و `Softmax` اتغطت بالفعل في المحاضرة الخامسة."
        }
      ]
    },
    {
      id: "dl6p2-xor-problem",
      titleEn: "Solving the XOR Problem with a Multilayer Perceptron",
      isSupplement: false,
      slideRef: "Week 6 Part 2 · Slides 14–19",
      blocks: [
        {
          type: "table",
          titleEn: "XOR Truth Table & Why Single-Layer Perceptron Fails (Slide 14):",
          headers: ["Input X (x₁)", "Input Y (x₂)", "Output F (XOR)", "Geometric Class"],
          rows: [
            ["0", "0", "0", "Class 0 (bottom-left corner)"],
            ["0", "1", "1", "Class 1 (top-left corner)"],
            ["1", "0", "1", "Class 1 (bottom-right corner)"],
            ["1", "1", "0", "Class 0 (top-right corner)"]
          ],
          captionPrefix: "الشرح:",
          captionAr: "في الـ `Single-Layer Perceptron` مفيش خلايا مخفية فما يقدرش يصنف الأنماط غير القابلة للفصل الخطي زي `XOR` (مستحيل ترسم خط مستقيم واحد يفصل النقطتين `(0,1)` و `(1,0)` عن النقطتين `(0,0)` و `(1,1)`)."
        },
        {
          type: "definition",
          titleEn: "XOR MLP Architecture & Final Trained Parameters (Slides 15–18)",
          textEn: "• Architecture: 1 hidden layer with 2 neurons (Neuron 1 & Neuron 2) + 1 output neuron (Neuron 3).\n• Every computational neuron has a bias (weights w₁₀ = b₁, w₂₀ = b₂, w₃₀ = b₃ with input +1) and uses a logistic sigmoid activation function.\n• Stopping condition: Training repeated until Sum of Squared Errors (SSE) < 0.001 → reached in 224 Epochs (Slide 17).\n• Final weights & biases (Slides 16 & 18):\n  – Hidden Neuron 1: w₁₁ = +1, w₁₂ = +1, b₁ = −3/2 = −1.5   → boundary: x₁ + x₂ − 1.5 = 0\n  – Hidden Neuron 2: w₂₁ = +1, w₂₂ = +1, b₂ = −1/2 = −0.5   → boundary: x₁ + x₂ − 0.5 = 0\n  – Output Neuron 3: w₃₁ = −2, w₃₂ = +1, b₃ = −1/2 = −0.5",
          arabicPrefix: "الشرح:",
          arabicNote: "حل `XOR` بشبكة `MLP` (طبقة مخفية واحدة فيها خليتين + خلية خرج واحدة، وكل خلية لها `Bias` ودالة `Logistic Sigmoid`): وصلت لخطأ `SSE < 0.001` بعد `224 Epoch` بالظبط! الخلية المخفية الأولى بتعمل خط فاصل `x₁ + x₂ − 1.5 = 0` (زي بوابة `AND`)، والخلية المخفية التانية بتعمل خط فاصل `x₁ + x₂ − 0.5 = 0` (زي بوابة `OR`)، وخلية الخرج التالتة بتجمعهم بأوزان `w₃₁ = −2, w₃₂ = +1, b₃ = −0.5` عشان تقفل المنطقة اللي بين الخطين وتحل `XOR`!"
        },
        {
          type: "diagram",
          titleEn: "XOR MLP Signal-Flow Graph & Three Decision-Boundary Panels (Slides 15–19)",
          svg: `<svg viewBox="0 0 650 315" width="635" height="310" xmlns="http://www.w3.org/2000/svg" font-family="Inter, sans-serif">
            <defs><marker id="arrXOR" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#1e3a5f"/></marker></defs>
            <!-- Top half: XOR Network Graph -->
            <rect x="10" y="6" width="630" height="148" rx="10" fill="none" stroke="#cbd5e1"/>
            <text x="325" y="23" fill="currentColor" font-size="11.5" font-weight="700" text-anchor="middle">Trained XOR Network (224 Epochs to SSE &lt; 0.001)</text>
            <!-- Inputs -->
            <circle cx="70" cy="60" r="16" fill="#eef4fb" stroke="#1e3a5f" stroke-width="2"/>
            <text x="70" y="65" fill="#0f294a" font-size="12.5" font-weight="700" text-anchor="middle">x₁</text>
            <circle cx="70" cy="118" r="16" fill="#eef4fb" stroke="#1e3a5f" stroke-width="2"/>
            <text x="70" y="123" fill="#0f294a" font-size="12.5" font-weight="700" text-anchor="middle">x₂</text>
            <!-- Hidden Neurons -->
            <circle cx="285" cy="58" r="20" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
            <text x="285" y="56" fill="#0c4a6e" font-size="11" font-weight="700" text-anchor="middle">N1</text>
            <text x="285" y="69" fill="#0c4a6e" font-size="9.5" text-anchor="middle">b₁=−1.5</text>
            <circle cx="285" cy="120" r="20" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
            <text x="285" y="118" fill="#0c4a6e" font-size="11" font-weight="700" text-anchor="middle">N2</text>
            <text x="285" y="131" fill="#0c4a6e" font-size="9.5" text-anchor="middle">b₂=−0.5</text>
            <!-- Output Neuron -->
            <circle cx="515" cy="89" r="22" fill="#ecfdf5" stroke="#0d9488" stroke-width="2.2"/>
            <text x="515" y="87" fill="#064e3b" font-size="11.5" font-weight="700" text-anchor="middle">N3</text>
            <text x="515" y="100" fill="#064e3b" font-size="9.5" text-anchor="middle">b₃=−0.5</text>
            <!-- Arrows & Weights -->
            <line x1="86" y1="60" x2="262" y2="58" stroke="#1e3a5f" stroke-width="1.8" marker-end="url(#arrXOR)"/>
            <text x="170" y="51" fill="#1e40af" font-size="10.5" font-weight="700">+1</text>
            <line x1="86" y1="66" x2="263" y2="115" stroke="#1e3a5f" stroke-width="1.8" marker-end="url(#arrXOR)"/>
            <text x="148" y="83" fill="#1e40af" font-size="10.5" font-weight="700">+1</text>
            <line x1="86" y1="112" x2="263" y2="63" stroke="#1e3a5f" stroke-width="1.8" marker-end="url(#arrXOR)"/>
            <text x="195" y="83" fill="#1e40af" font-size="10.5" font-weight="700">+1</text>
            <line x1="86" y1="118" x2="262" y2="120" stroke="#1e3a5f" stroke-width="1.8" marker-end="url(#arrXOR)"/>
            <text x="170" y="133" fill="#1e40af" font-size="10.5" font-weight="700">+1</text>
            <line x1="305" y1="62" x2="490" y2="84" stroke="#dc2626" stroke-width="2" marker-end="url(#arrXOR)"/>
            <text x="402" y="65" fill="#dc2626" font-size="11" font-weight="800">w₃₁ = −2</text>
            <line x1="305" y1="116" x2="490" y2="94" stroke="#0d9488" stroke-width="2" marker-end="url(#arrXOR)"/>
            <text x="402" y="120" fill="#0d9488" font-size="11" font-weight="800">w₃₂ = +1</text>
            <line x1="537" y1="89" x2="585" y2="89" stroke="#0d9488" stroke-width="2.2" marker-end="url(#arrXOR)"/>
            <text x="612" y="94" fill="currentColor" font-size="12.5" font-weight="800" text-anchor="middle">XOR</text>

            <!-- Bottom half: 3 Decision Boundary Panels (Slide 19) -->
            <!-- Panel (a): Neuron 1: x1 + x2 - 1.5 = 0 -->
            <g transform="translate(10,164)">
              <rect width="198" height="145" rx="8" fill="none" stroke="#cbd5e1"/>
              <text x="99" y="17" fill="currentColor" font-size="10.5" font-weight="700" text-anchor="middle">(a) N1: x₁ + x₂ − 1.5 = 0</text>
              <line x1="36" y1="116" x2="176" y2="116" stroke="#94a3b8" stroke-width="1.2"/>
              <line x1="46" y1="26" x2="46" y2="126" stroke="#94a3b8" stroke-width="1.2"/>
              <!-- Shaded region x1+x2 > 1.5 -->
              <polygon points="88,44 130,44 130,80" fill="#e0f2fe" opacity="0.75"/>
              <line x1="78" y1="36" x2="146" y2="94" stroke="#0284c7" stroke-width="2.2"/>
              <!-- 4 corners: (0,0)=46,116; (1,0)=130,116; (0,1)=46,44; (1,1)=130,44 -->
              <circle cx="46" cy="116" r="5" fill="#fff" stroke="#1e3a5f" stroke-width="2"/>
              <circle cx="130" cy="44" r="5" fill="#dc2626" stroke="#991b1b" stroke-width="1.5"/>
              <circle cx="46" cy="44" r="5" fill="#fff" stroke="#1e3a5f" stroke-width="2"/>
              <circle cx="130" cy="116" r="5" fill="#fff" stroke="#1e3a5f" stroke-width="2"/>
              <text x="46" y="136" fill="#64748b" font-size="9.5" text-anchor="middle">0</text>
              <text x="130" y="136" fill="#64748b" font-size="9.5" text-anchor="middle">1 (x₁)</text>
              <text x="34" y="48" fill="#64748b" font-size="9.5" text-anchor="end">1</text>
              <text x="166" y="130" fill="#0284c7" font-size="9.5" font-weight="700" text-anchor="end">AND-like</text>
            </g>
            <!-- Panel (b): Neuron 2: x1 + x2 - 0.5 = 0 -->
            <g transform="translate(226,164)">
              <rect width="198" height="145" rx="8" fill="none" stroke="#cbd5e1"/>
              <text x="99" y="17" fill="currentColor" font-size="10.5" font-weight="700" text-anchor="middle">(b) N2: x₁ + x₂ − 0.5 = 0</text>
              <line x1="36" y1="116" x2="176" y2="116" stroke="#94a3b8" stroke-width="1.2"/>
              <line x1="46" y1="26" x2="46" y2="126" stroke="#94a3b8" stroke-width="1.2"/>
              <!-- Shaded region x1+x2 > 0.5 -->
              <polygon points="46,80 46,44 130,44 130,116 88,116" fill="#ecfdf5" opacity="0.75"/>
              <line x1="34" y1="70" x2="100" y2="126" stroke="#0d9488" stroke-width="2.2"/>
              <circle cx="46" cy="116" r="5" fill="#fff" stroke="#1e3a5f" stroke-width="2"/>
              <circle cx="130" cy="44" r="5" fill="#0d9488" stroke="#065f46" stroke-width="1.5"/>
              <circle cx="46" cy="44" r="5" fill="#0d9488" stroke="#065f46" stroke-width="1.5"/>
              <circle cx="130" cy="116" r="5" fill="#0d9488" stroke="#065f46" stroke-width="1.5"/>
              <text x="46" y="136" fill="#64748b" font-size="9.5" text-anchor="middle">0</text>
              <text x="130" y="136" fill="#64748b" font-size="9.5" text-anchor="middle">1 (x₁)</text>
              <text x="34" y="48" fill="#64748b" font-size="9.5" text-anchor="end">1</text>
              <text x="166" y="130" fill="#0d9488" font-size="9.5" font-weight="700" text-anchor="end">OR-like</text>
            </g>
            <!-- Panel (c): Complete XOR band -->
            <g transform="translate(442,164)">
              <rect width="198" height="145" rx="8" fill="none" stroke="#cbd5e1"/>
              <text x="99" y="17" fill="currentColor" font-size="10.5" font-weight="700" text-anchor="middle">(c) Complete Network (XOR)</text>
              <line x1="36" y1="116" x2="176" y2="116" stroke="#94a3b8" stroke-width="1.2"/>
              <line x1="46" y1="26" x2="46" y2="126" stroke="#94a3b8" stroke-width="1.2"/>
              <!-- Shaded XOR band between lines -->
              <polygon points="46,80 46,44 88,44 130,80 130,116 88,116" fill="#fef3c7" opacity="0.85"/>
              <line x1="78" y1="36" x2="146" y2="94" stroke="#0284c7" stroke-width="2"/>
              <line x1="34" y1="70" x2="100" y2="126" stroke="#0d9488" stroke-width="2"/>
              <circle cx="46" cy="116" r="5" fill="#fff" stroke="#1e3a5f" stroke-width="2"/>
              <circle cx="130" cy="44" r="5" fill="#fff" stroke="#1e3a5f" stroke-width="2"/>
              <circle cx="46" cy="44" r="5.5" fill="#d97706" stroke="#92400e" stroke-width="1.8"/>
              <circle cx="130" cy="116" r="5.5" fill="#d97706" stroke="#92400e" stroke-width="1.8"/>
              <text x="46" y="136" fill="#64748b" font-size="9.5" text-anchor="middle">0</text>
              <text x="130" y="136" fill="#64748b" font-size="9.5" text-anchor="middle">1 (x₁)</text>
              <text x="34" y="48" fill="#64748b" font-size="9.5" text-anchor="end">1</text>
              <text x="172" y="130" fill="#b45309" font-size="9.5" font-weight="700" text-anchor="end">Band = 1</text>
            </g>
          </svg>`,
          captionAr: "مخطط شبكة `XOR` المدربة وحدود القرار الثلاثة (`Slides 16–19`): في `(a)` الخلية المخفية الأولى `N1` تعزل النقطة `(1,1)` فوق الخط `x₁ + x₂ − 1.5 = 0`، وفي `(b)` الخلية التانية `N2` تعزل `(0,0)` تحت الخط `x₁ + x₂ − 0.5 = 0`، وفي `(c)` خلية الخرج `N3` تدمج الخطين فتنشئ شريطاً قطرياً يعزل `(0,1)` و `(1,0)` كفئة `1` عن `(0,0)` و `(1,1)` كفئة `0`!"
        },
        {
          type: "example",
          titleEn: "Worked Verification — All 4 XOR Patterns Through the Trained MLP (Slides 16 & 18)",
          badgeAr: "تطبيق عملي مهم",
          introAr: "تعال نتحقق خطوة بخطوة إزاي أوزان الكتاب المدرسي في `Slide 18` بتصنف أنماط `XOR` الأربعة صح تماماً (بافتراض دالة عتبة `Threshold` أو سيجمايد شديدة الانحدار `a ≫ 1` بحيث تخرج `1` عند `net > 0` و `0` عند `net < 0`):",
          given: [
            "Hidden Neuron 1: net₁ = x₁ + x₂ − 1.5",
            "Hidden Neuron 2: net₂ = x₁ + x₂ − 0.5",
            "Output Neuron 3: net₃ = −2·z₁ + 1·z₂ − 0.5",
            "Activation assumption: Slide 18's textbook weights assume a threshold / very steep sigmoid (a ≫ 1) so net > 0 → 1 and net < 0 → 0."
          ],
          required: ["Verify the hidden activations (z₁, z₂) and final output y for all four XOR inputs (0,0), (0,1), (1,0), (1,1)."],
          steps: [
            { titleEn: "Pattern 1: (x₁, x₂) = (0, 0)  [Desired F = 0]", math: "net₁ = 0 + 0 − 1.5 = −1.5 (< 0 → z₁ = 0)\nnet₂ = 0 + 0 − 0.5 = −0.5 (< 0 → z₂ = 0)\nnet₃ = −2(0) + 1(0) − 0.5 = −0.5 (< 0 → y = 0)  ✓", noteAr: "المدخلين بصفر، فكل الخلايا مدخلها الصافي سالب والخرج النهائي `0`." },
            { titleEn: "Patterns 2 & 3: (x₁, x₂) = (0, 1) or (1, 0)  [Desired F = 1]", math: "net₁ = 1 − 1.5 = −0.5 (< 0 → z₁ = 0)\nnet₂ = 1 − 0.5 = +0.5 (> 0 → z₂ = 1)\nnet₃ = −2(0) + 1(1) − 0.5 = +0.5 (> 0 → y = 1)  ✓", noteAr: "هنا `N2` بس هي اللي اشتغلت (`z₂ = 1`) و `N1` مطفية (`z₁ = 0`)، فخلية الخرج جالها `+0.5 > 0` وطلعت `1`!" },
            { titleEn: "Pattern 4: (x₁, x₂) = (1, 1)  [Desired F = 0]", math: "net₁ = 1 + 1 − 1.5 = +0.5 (> 0 → z₁ = 1)\nnet₂ = 1 + 1 − 0.5 = +1.5 (> 0 → z₂ = 1)\nnet₃ = −2(1) + 1(1) − 0.5 = −1.5 (< 0 → y = 0)  ✓", noteAr: "لما الاتنين بـ `1`، الخليتين اشتغلوا، لكن الوزن السالب القوي `w₃₁ = −2` لغى تأثير `w₃₂ = +1` وخلى `net₃ = −1.5 < 0` فالخرج رجع `0`!" }
          ],
          finalAnswer: "(0,0)→0  |  (0,1)→1  |  (1,0)→1  |  (1,1)→0  — Exact XOR Classification!",
          noteAr: "ملاحظة رياضية مهمة: أوزان `Slide 18` المبسطة (`+1, +1, −1.5, −0.5, −2, +1, −0.5`) هي أوزان الكتاب المدرسي بافتراض دالة عتبة (`Threshold`) أو سيجمايد حادة جداً (`a ≫ 1`)؛ أما مع سيجمايد قياسية بميل `a = 1` فتحتاج الشبكة المدربة أوزاناً أكبر بالمقدار لتقترب مخرجاتها من `0` و `1` بدقة (`SSE < 0.001`)."
        }
      ]
    },
    {
      id: "dl6p2-bp-pros-local-minima",
      titleEn: "Backpropagation Advantages, Limitations, History & Local Minima",
      isSupplement: false,
      slideRef: "Week 6 Part 2 · Slides 20–24",
      blocks: [
        {
          type: "table",
          titleEn: "Advantages & Limitations of Backpropagation Using Gradient Descent (Slide 20):",
          headers: ["Advantages", "Limitations (4 Key Challenges)"],
          rows: [
            ["1. Relatively simple implementation", "1. Very slow convergence during learning"],
            ["2. Standard method after the 1980s; generally works well to solve both linear & non-linear problems", "2. If trained too long, high risk of overfitting!\n3. Convergence in backpropagation learning is NOT guaranteed\n4. Can get stuck in local minima resulting in sub-optimal solutions"]
          ],
          captionPrefix: "الترجمة والشرح:",
          captionAr: "مزايا وعيوب `Backpropagation` باستخدام `Gradient Descent` (`Slide 20`):\n• المزايا: تنفيذها بسيط نسبياً، وأصبحت الطريقة القياسية بعد التمانينات وبتحل المسائل الخطية واللاخطية بكفاءة.\n• العيوب الأربعة المهمة للامتحان: (1) التقارب بطيء جداً، (2) التدريب لفترة أطول من اللازم يعرّضك للـ `Overfitting`، (3) التقارب غير مضمون (`Not guaranteed`)، (4) ممكن تعلق في قاع محلي (`Local Minimum`) وتدي حل غير مثالي (`Sub-optimal`)."
        },
        {
          type: "list",
          titleEn: "Backpropagation Improvement History (Slide 21):",
          ordered: false,
          items: [
            { leadEn: "Momentum:", textEn: "Rumelhart et al. (1986)", arabicNote: "إضافة حد الزخم (`Momentum`) — روملهارت وآخرون عام `1986`." },
            { leadEn: "Bounded Weights:", textEn: "Stinchcombe and White (1990)", arabicNote: "تقييد الأوزان (`Bounded Weights`) — ستينشكومب ووايت عام `1990`." },
            { leadEn: "Adaptive Learning Rates:", textEn: "Smith (1993); LeCun et al. (1993)", arabicNote: "معدلات التعلم التكيفية (`Adaptive LR`) — سميث `1993` و لوكون وآخرون `1993`." },
            { leadEn: "Normalizing Input Values:", textEn: "LeCun et al. (1993)", arabicNote: "تطبيع قيم المدخلات (`Normalizing Input Values`) — لوكون وآخرون عام `1993`." },
            { leadEn: "Penalty Terms:", textEn: "e.g., Saito & Nakano (2000)", arabicNote: "حدود العقوبة في دالة الخطأ (`Penalty Terms`) — سايتو وناكانو عام `2000`." }
          ]
        },
        {
          type: "definition",
          titleEn: "The Local Minima Problem (Slide 23)",
          textEn: "It is possible that the backpropagation network may converge into a local minimum instead of the desired global minimum. A local minimum has a higher error level than other regions of the error surface, and standard gradient descent will not converge to the global minimum once trapped.",
          arabicPrefix: "الشرح:",
          arabicNote: "على عكس `ADALINE` اللي سطح الخطأ بتاعها وعاء واحد له قاع وحيد، سطح الخطأ في `MLP` متعرج ومليان حفر! فممكن الـ `Gradient Descent` ينزل في حفرة صغيرة (`Local Minimum`) خطأها عالي وميقدرش يخرج منها عشان يوصل لأعمق قاع (`Global Minimum`)."
        },
        {
          type: "list",
          titleEn: "Four Strategies for Dealing with Local Minima (Slide 24):",
          ordered: true,
          items: [
            { leadEn: "Vary network architecture:", textEn: "Try networks with different numbers of hidden layers and hidden nodes — they lead to different error surfaces, some of which may be much better than others.", arabicPrefix: "الشرح:", arabicNote: "تغيير عدد الطبقات المخفية وعدد الخلايا المخفية بيغير شكل سطح الخطأ نفسه، فممكن يختفي القاع المحلي." },
            { leadEn: "Try different random initial weights:", textEn: "Start from different points on the error surface — repeat training several times with new random weights and pick the network giving the best generalization performance.", arabicPrefix: "الشرح:", arabicNote: "إعادة التدريب عدة مرات بأوزان مبدئية عشوائية مختلفة (نقاط بداية مختلفة على السطح) واختيار الشبكة صاحبة أفضل تعميم." },
            { leadEn: "Train a committee / ensemble of networks:", textEn: "Train and test an ensemble (committee) of networks, then use the average of the network outputs.", arabicPrefix: "الشرح:", arabicNote: "تدريب لجنة أو مجموعة شبكات (`Committee / Ensemble`) ثم أخذ متوسط مخرجاتها لتقليل أثر أي شبكة علقت في `Local Minimum`." },
            { leadEn: "Utilize Momentum:", textEn: "Add a momentum term, which gradually increases weight adjustments and helps carry the optimization past shallow local minima.", arabicPrefix: "الشرح:", arabicNote: "استخدام الـ `Momentum` (قوة الدفع) اللي بتدي حركة التحديث قصور ذاتي يساعدها تتخطى الحفر المحلية الضحلة." }
          ]
        }
      ]
    },
    {
      id: "dl6p2-momentum-adaptive-lr",
      titleEn: "Momentum (Generalized Delta Rule) & Adaptive Learning Rate Control",
      isSupplement: false,
      slideRef: "Week 6 Part 2 · Slides 25–33",
      blocks: [
        {
          type: "definition",
          titleEn: "Why Plain Gradient Descent Needs Momentum (Slides 25–26)",
          textEn: "• Plain update rule: wᵢⱼ(t + 1) = wᵢⱼ(t) − η (∂E / ∂wᵢⱼ)\n• If learning rate η is too small → backpropagation becomes VERY SLOW.\n• If learning rate η is too large → gradient descent OSCILLATES wildly (instability).\n• Solution: Make the current weight change depend on the past weight change by adding a momentum term α > 0 — called the Generalized Delta Rule.",
          arabicPrefix: "الشرح:",
          arabicNote: "المعضلة في القاعدة العادية `w(t+1) = w(t) − η(∂E/∂w)`: لو `η` صغير جداً التدريب بيكون سلحفاة، ولو `η` كبير جداً الأوزان بتتذبذب يمين وشمال ومبتستقرش! الحل العبقري: نربط خطوة التعديل الحالية بجزء من خطوة التعديل السابقة باستخدام معامل الزخم `α > 0` — والمعادلة الناتجة اسمها `Generalized Delta Rule`."
        },
        {
          type: "formula",
          titleEn: "Generalized Delta Rule — Momentum Update Equation (Slide 26):",
          formula: "Δwᵢⱼ(t) = −η (∂E / ∂wᵢⱼ) + α ( wᵢⱼ(t) − wᵢⱼ(t − 1) ),     α > 0",
          latex: "\\Delta w_{ij}(t) = -\\eta \\frac{\\partial E}{\\partial w_{ij}} + \\alpha\\bigl(w_{ij}(t) - w_{ij}(t - 1)\\bigr), \\qquad \\alpha > 0",
          noteAr: "حيث `α` عدد موجب يُسمى معامل الزخم (`Momentum Term`)، والمقدار `(wᵢⱼ(t) − wᵢⱼ(t − 1))` هو نفس التغير السابق في الوزن `Δwᵢⱼ(t − 1)`. لو التدرج ماشي في نفس الاتجاه الخطوة بتتسرّع، ولو بيتذبذب يمين وشمال الخطوة السابقة بتكبح التذبذب!"
        },
        {
          type: "list",
          titleEn: "Three Advantages of Adding Momentum to Weights & Biases (Slide 27):",
          ordered: true,
          items: [
            { leadEn: "Speeds up convergence:", textEn: "Accelerates progress along consistent gradient directions (e.g., XOR drops from 224 epochs down to 126 epochs — Slide 28!).", arabicNote: "بيسرّع التقارب جداً (في مسألة `XOR` قلل التدريب من `224` إلى `126 Epoch`!)." },
            { leadEn: "Provides some immunity to local minima:", textEn: "Accumulated velocity helps roll past shallow local minima.", arabicNote: "بيدي مناعة جزئية ضد الـ `Local Minima` لأن قوة الدفع بتساعد الوزن يتخطى الحفر الصغيرة." },
            { leadEn: "Smooths the learning process:", textEn: "Avoids sudden changes of direction in weight updates (damps oscillations at large η).", arabicNote: "بينعّم عملية التعلم ويمنع التغييرات المفاجئة في اتجاه التحديث ويقلل التذبذب مع `η` الكبير." }
          ]
        },
        {
          type: "diagram",
          titleEn: "Local vs. Global Minimum & Learning Rate vs. Momentum Dynamics (Slides 23, 25–26)",
          svg: `<svg viewBox="0 0 650 185" width="635" height="180" xmlns="http://www.w3.org/2000/svg" font-family="Inter, sans-serif">
            <!-- Panel 1: Local vs Global Minimum (Slide 23) -->
            <g transform="translate(8,8)">
              <rect width="152" height="168" rx="8" fill="none" stroke="#cbd5e1"/>
              <text x="76" y="18" fill="currentColor" font-size="10.5" font-weight="700" text-anchor="middle">Local vs Global Min</text>
              <path d="M16 42 Q38 118 56 96 Q70 80 86 122 Q108 164 138 48" fill="none" stroke="#1e40af" stroke-width="2.4"/>
              <circle cx="52" cy="100" r="4.5" fill="#dc2626"/>
              <text x="52" y="84" fill="#dc2626" font-size="9" font-weight="700" text-anchor="middle">Local Min</text>
              <circle cx="106" cy="144" r="4.5" fill="#0d9488"/>
              <text x="106" y="160" fill="#0d9488" font-size="9" font-weight="700" text-anchor="middle">Global Min</text>
            </g>
            <!-- Panel (a): Small LR -->
            <g transform="translate(170,8)">
              <rect width="152" height="168" rx="8" fill="none" stroke="#cbd5e1"/>
              <text x="76" y="18" fill="currentColor" font-size="10.5" font-weight="700" text-anchor="middle">(a) Small η (Slow)</text>
              <path d="M18 38 Q76 168 134 38" fill="none" stroke="#64748b" stroke-width="2"/>
              <circle cx="28" cy="58" r="3.5" fill="#0284c7"/>
              <circle cx="34" cy="70" r="3.5" fill="#0284c7"/>
              <circle cx="40" cy="80" r="3.5" fill="#0284c7"/>
              <circle cx="47" cy="90" r="3.5" fill="#0284c7"/>
              <circle cx="54" cy="98" r="3.5" fill="#0284c7"/>
              <text x="76" y="156" fill="#0284c7" font-size="9.5" font-weight="700" text-anchor="middle">Tiny slow steps</text>
            </g>
            <!-- Panel (b): Large LR Oscillations -->
            <g transform="translate(332,8)">
              <rect width="152" height="168" rx="8" fill="none" stroke="#cbd5e1"/>
              <text x="76" y="18" fill="currentColor" font-size="10.5" font-weight="700" text-anchor="middle">(b) Large η (Oscillate)</text>
              <path d="M18 38 Q76 168 134 38" fill="none" stroke="#64748b" stroke-width="2"/>
              <polyline points="26,54 122,62 34,76 114,84 44,96 104,102" fill="none" stroke="#dc2626" stroke-width="2"/>
              <circle cx="26" cy="54" r="3.5" fill="#dc2626"/>
              <circle cx="122" cy="62" r="3.5" fill="#dc2626"/>
              <circle cx="34" cy="76" r="3.5" fill="#dc2626"/>
              <circle cx="114" cy="84" r="3.5" fill="#dc2626"/>
              <text x="76" y="156" fill="#dc2626" font-size="9.5" font-weight="700" text-anchor="middle">Zig-zag instability</text>
            </g>
            <!-- Panel (c): Large LR + Momentum -->
            <g transform="translate(494,8)">
              <rect width="150" height="168" rx="8" fill="none" stroke="#cbd5e1"/>
              <text x="75" y="18" fill="currentColor" font-size="10.5" font-weight="700" text-anchor="middle">(c) Large η + α</text>
              <path d="M18 38 Q75 168 132 38" fill="none" stroke="#64748b" stroke-width="2"/>
              <polyline points="26,54 44,86 62,102 75,104" fill="none" stroke="#0d9488" stroke-width="2.4"/>
              <circle cx="26" cy="54" r="3.5" fill="#0d9488"/>
              <circle cx="44" cy="86" r="3.5" fill="#0d9488"/>
              <circle cx="62" cy="102" r="3.5" fill="#0d9488"/>
              <circle cx="75" cy="104" r="4.5" fill="#0d9488"/>
              <text x="75" y="156" fill="#0d9488" font-size="9.5" font-weight="700" text-anchor="middle">Smooth &amp; fast!</text>
            </g>
          </svg>`,
          captionAr: "مقارنة سلوك التدريب (`Slides 23, 25–26`): أول لوحة توضح القاع المحلي (`Local Min`) مقابل القاع العالمي (`Global Min`)، و `(a)` مع `η` صغير جداً الخطوات بطيئة، و `(b)` مع `η` كبير يحصل تذبذب عنيف، أما `(c)` فإضافة الـ `Momentum α` مع `η` كبير بتخلي النزول سريع وسلس بدون تذبذب!"
        },
        {
          type: "list",
          titleEn: "Adaptive Control of the Learning Rate — All 6 Methods (Slides 29–31):",
          ordered: true,
          items: [
            { leadEn: "Equal learning rate goal:", textEn: "All neurons should learn at the same learning rate.", arabicNote: "الهدف العام: نخلي كل الخلايا العصبية في الشبكة تتعلم بنفس المعدل المتوازن." },
            { leadEn: "Layer-depth adjustment:", textEn: "The last layer usually has larger local gradients than front layers → assign a SMALLER η in the last layers than in the front layers of the MLP.", arabicNote: "مهم جداً للامتحان: الطبقة الأخيرة غالباً عندها تدرجات محلية (`Local gradients`) أكبر من الطبقات الأمامية، عشان كده نديها `η` أصغر من الطبقات الأمامية!" },
            { leadEn: "Fan-in (number of inputs) rule:", textEn: "Neurons with MANY inputs should have a SMALLER learning rate η than neurons with FEW inputs.", arabicNote: "الخلية اللي داخلها مدخلات كتير تاخد `η` أصغر من الخلية اللي داخلها مدخلات قليلة." },
            { leadEn: "LeCun (1993) square-root rule:", textEn: "For a given neuron, the learning rate parameter η should be inversely proportional to the square root of the number of synaptic connections made to that neuron: η ∝ 1 / √(Nᵢₙ).", arabicNote: "قاعدة `LeCun (1993)`: قيمة `η` لأي خلية تتناسب عكسياً مع الجذر التربيعي لعدد الوصلات التشابكية الداخلة لها (`η ∝ 1 / √(fan-in)`)." },
            { leadEn: "Sign-of-gradient per-weight adaptation (Slide 30):", textEn: "Each weight gets its own η determined by the sign of the gradient from the last iteration:\n• Same sign in consecutive iterations → moving steadily toward minimum → INCREASE η.\n• Sign changes between consecutive iterations → overshooting/oscillating → DECREASE η.\nSpeeds up progress on gradual slopes and damps oscillations.", arabicNote: "تكييف `η` لكل وزن حسب إشارة الـ `Gradient` في التكرارات المتتالية (`Slide 30`): نفس الإشارة ← ماشي صح ← زوّد `η`! الإشارة انقلبت ← بيتذبذب وبيعدّي القاع ← قلّل `η`!" },
            { leadEn: "On-line learning time schedule — Darken & Moody (1991) (Slide 31):", textEn: "The learning rate plays a MORE important role in on-line learning than in batch learning, so on-line learning needs a built-in adaptive schedule:\nη(t) = ( τ / (t + τ) ) · η₀\nwhere η₀ and τ are positive tuning parameters (t = iteration number, τ relates to total iterations).", arabicNote: "في الـ `On-line learning` دور معدل التعلم أهم من الـ `Batch learning`، فاقترح `Darken & Moody (1991)` معادلة تناقص زمني `η(t) = (τ / (t + τ)) · η₀` — كل ما رقم التكرار `t` يزيد، معدل التعلم `η(t)` بيقل تدريجياً." }
          ]
        },
        {
          type: "table",
          titleEn: "XOR Training Speedup Comparison Across Optimization Improvements (Slides 17, 28, 32, 33):",
          headers: ["Training Method", "Epochs to SSE < 0.001", "Relative Speedup"],
          rows: [
            ["Standard Backpropagation (Slide 17)", "224 Epochs", "Baseline (1.0×)"],
            ["BP + Momentum (Slide 28)", "126 Epochs", "1.78× faster (−44% epochs)"],
            ["BP + Adaptive Learning Rate (Slide 32)", "103 Epochs", "2.17× faster (−54% epochs)"],
            ["BP + Adaptive LR & Momentum (Slide 33)", "85 Epochs", "2.64× faster (−62% epochs!)"]
          ],
          captionPrefix: "الترجمة والشرح:",
          captionAr: "احفظ أرقام التحسن على مسألة `XOR` في السلايدات لأنها بتبين قوة دمج الطرق: الـ `Backprop` العادي أخد `224` دورة، مع `Momentum` نزل لـ `126`، ومع `Adaptive LR` نزل لـ `103`، ولما دمجنا `Adaptive LR + Momentum` مع بعض نزل لـ `85 Epoch` فقط!"
        }
      ]
    },
    {
      id: "dl6p2-preprocessing-bn",
      titleEn: "Data Preprocessing, Input Normalization & Batch Normalization (BN)",
      isSupplement: false,
      slideRef: "Week 6 Part 2 · Slides 34–44",
      blocks: [
        {
          type: "list",
          titleEn: "Why Preprocessing? Two Fundamental Reasons (Slides 35–36):",
          ordered: true,
          items: [
            { leadEn: "1. The Curse of Dimensionality:", textEn: "The quantity of training data needed grows EXPONENTIALLY with the dimension of the input space. In practice we have limited data, so high dimensionality gives a poor representation of the mapping.\n→ Solution (Slide 36): Component Reduction — build fewer new input variables while keeping as much information about their distribution as possible (e.g., PCA).", arabicPrefix: "الشرح:", arabicNote: "لعنة الأبعاد (`Curse of Dimensionality`): كمية البيانات المطلوبة للتدريب بتكبر أسيّاً (`Exponentially`) مع زيادة عدد الأبعاد، وبما إن بياناتنا محدودة فالتمثيل بيبقى ضعيف. الحل: تقليل الأبعاد (`Component Reduction`) زي `PCA` لتقليل عدد المتغيرات مع الحفاظ على أكبر قدر من المعلومات." },
            { leadEn: "2. Inputs with Different Orders of Magnitude:", textEn: "Inputs are often of different types with vastly different scales (e.g., Pressure vs. Temperature). We must normalize them so all features have equal impact on the model and the cost function optimizes much faster (Slide 38: Gradient descent converges much faster with feature scaling).", arabicPrefix: "الشرح:", arabicNote: "المدخلات غالباً مقاساتها مختلفة جداً (زي الضغط بآلاف ودرجة الحرارة بعشرات) — فلازم نعمل تطبيع (`Normalization`) عشان كل الخصائص يكون لها نفس التأثير و `Gradient Descent` يتقارب أسرع بكتير!" }
          ]
        },
        {
          type: "definition",
          titleEn: "Normalizing Input Training Data (LeCun et al., 1993 — Slide 37)",
          textEn: "• Each input value should be preprocessed so that its mean value, averaged over the entire training sample, is close to zero (zero-centered data).\n• Training data should be scaled into the region (−1, +1) or (0, +1) to ensure initial operation in the high-sensitivity region of the activation functions.",
          arabicPrefix: "الشرح:",
          arabicNote: "حسب `LeCun et al. (1993)`: نخلّي متوسط كل مدخل قريب من الصفر (`Zero-centered`) ونكبس قيمه في النطاق `(−1, +1)` أو `(0, +1)` عشان يقع في المنطقة عالية الحساسية (المنطقة المائلة مش منطقة التشبع) لدوال التنشيط زي `Sigmoid` و `tanh`."
        },
        {
          type: "formula",
          titleEn: "Two Common Normalization Methods (Slide 39):",
          formula: "1. Min-Max Rescaling to [0, 1]:\n       x(new) = (x − xₘᵢₙ) / (xₘₐₓ − xₘᵢₙ)\n\n2. Standardization (z-score — zero mean & unit variance):\n       x(new) = (x − μ) / σ",
          latex: "x_{\\text{new}} = \\frac{x - x_{\\min}}{x_{\\max} - x_{\\min}}, \\qquad x_{\\text{new}} = \\frac{x - \\mu}{\\sigma}",
          noteAr: "أشهر طريقتين لتطبيع البيانات الرقمية (`Slide 39`):\n• طريقة `Min-Max`: بتحصر كل القيم في الفترة `[0, 1]` بطرح أصغر قيمة والقسمة على المدى `(xₘₐₓ − xₘᵢₙ)`.\n• طريقة التقييس (`Standardization / z-score`): بتطرح المتوسط `μ` وتقسم على الانحراف المعياري `σ`، فتخلي المتوسط الجديد = `0` والتباين = `1`."
        },
        {
          type: "definition",
          titleEn: "Internal Covariate Shift & Batch Normalization (BN) (Slides 40–43)",
          textEn: "• Internal Covariate Shift (Slide 40): During training, as earlier layers update their weights, layer k receives inputs whose distribution keeps changing from iteration to iteration. Each layer is forced to keep adapting to a shifting input distribution, slowing down convergence.\n• Batch Normalization (BN) (Slide 41): A normalization technique/layer applied BETWEEN the layers of a neural network (not just on raw inputs). It normalizes each scalar feature independently per mini-batch to have mean 0 and variance 1, then applies a learnable scale and shift — stabilizing layer input distributions and reducing internal covariate shift.\n• Important Constraint (Slide 42): Batch Normalization CANNOT be applied on a very small batch (batch statistics μ and σ become unreliable).\n• Extra Learnable Layer (Slide 43): After normalizing x̂⁽ᵏ⁾, BN adds learnable parameters γ⁽ᵏ⁾ (scale) and β⁽ᵏ⁾ (shift): y⁽ᵏ⁾ = γ⁽ᵏ⁾ x̂⁽ᵏ⁾ + β⁽ᵏ⁾ — so the gradient can 'see' the normalization and make adjustments if needed.",
          arabicPrefix: "الترجمة والشرح:",
          arabicNote: "افهم فكرة الـ `Batch Normalization` ببساطة (`Slides 40–43`): مشكلة `Internal Covariate Shift` إن كل طبقة مخفية بتاخد مدخلات توزيعها بيتغير باستمرار مع كل تعديل في الطبقات اللي قبلها فبتتشتت وتتعلم ببطء. الـ `BN` بتتحط «بين طبقات الشبكة» مش في البيانات الخام بس، وبتطبّع كل خاصية في الـ `Mini-batch` عشان يبقى متوسطها `0` وتباينها `1`، وبعدين تضيف طبقة `Scale & Shift` (`y = γ x̂ + β`) عشان الـ `Gradient` يقدر يشوف التطبيع ويعدله لو احتاج! واحفظ التنبيه الأحمر في `Slide 42`: ما ينفعش تطبق `BN` على `Small batch`!"
        },
        {
          type: "formula",
          titleEn: "Batch Normalization Equations for a Mini-Batch of Size m (Slides 42–43):",
          formula: "1. Mini-batch mean:        μ = (1 / m) Σᵢ₌₁ᵐ zᵢ\n2. Mini-batch std dev:     σ = √( (1 / m) Σᵢ₌₁ᵐ (zᵢ − μ)² )\n3. Normalize:              x̂ᵢ = (zᵢ − μ) / σ   (zero mean, unit variance)\n4. Scale & Shift layer:    yᵢ = γ · x̂ᵢ + β     (learnable γ, β)",
          latex: "\\mu = \\frac{1}{m}\\sum_{i=1}^{m} z_i, \\quad \\sigma = \\sqrt{\\frac{1}{m}\\sum_{i=1}^{m}(z_i - \\mu)^2}, \\quad \\hat{x}_i = \\frac{z_i - \\mu}{\\sigma}, \\quad y_i = \\gamma \\hat{x}_i + \\beta",
          noteAr: "في مثال `Slide 42` لـ `Mini-batch` حجمه `m = 3` (`x₁, x₂, x₃` تدخل على `W¹` وتطلع `z₁, z₂, z₃`): نحسب المتوسط `μ` والانحراف المعياري `σ` عبر الثلاث عينات، ثم نطبّع `x̂ = (z − μ) / σ`، ثم نمرره على الطبقة الإضافية `y = γ x̂ + β` لتمكين التدرج من ضبط المقياس والإزاحة."
        },
        {
          type: "diagram",
          titleEn: "Batch Normalization Pipeline & Extra Learnable Scale/Shift Layer (Slides 41–43)",
          svg: `<svg viewBox="0 0 650 170" width="635" height="165" xmlns="http://www.w3.org/2000/svg" font-family="Inter, sans-serif">
            <defs><marker id="arrBN" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#1e3a5f"/></marker></defs>
            <!-- Mini-batch inputs -->
            <rect x="12" y="20" width="76" height="32" rx="6" fill="#eef4fb" stroke="#1e3a5f" stroke-width="1.6"/>
            <text x="50" y="40" fill="#0f294a" font-size="11.5" font-weight="700" text-anchor="middle">x₁ → z₁</text>
            <rect x="12" y="66" width="76" height="32" rx="6" fill="#eef4fb" stroke="#1e3a5f" stroke-width="1.6"/>
            <text x="50" y="86" fill="#0f294a" font-size="11.5" font-weight="700" text-anchor="middle">x₂ → z₂</text>
            <rect x="12" y="112" width="76" height="32" rx="6" fill="#eef4fb" stroke="#1e3a5f" stroke-width="1.6"/>
            <text x="50" y="132" fill="#0f294a" font-size="11.5" font-weight="700" text-anchor="middle">x₃ → z₃</text>
            <!-- Arrows to stats -->
            <line x1="88" y1="36" x2="132" y2="68" stroke="#1e3a5f" stroke-width="1.6" marker-end="url(#arrBN)"/>
            <line x1="88" y1="82" x2="132" y2="82" stroke="#1e3a5f" stroke-width="1.6" marker-end="url(#arrBN)"/>
            <line x1="88" y1="128" x2="132" y2="96" stroke="#1e3a5f" stroke-width="1.6" marker-end="url(#arrBN)"/>
            <!-- Stats Box -->
            <rect x="136" y="42" width="136" height="80" rx="8" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.8"/>
            <text x="204" y="64" fill="#0c4a6e" font-size="11.5" font-weight="700" text-anchor="middle">Batch Stats</text>
            <text x="204" y="84" fill="#0c4a6e" font-size="11" text-anchor="middle">μ = (1/m) Σ zᵢ</text>
            <text x="204" y="104" fill="#0c4a6e" font-size="10.5" text-anchor="middle">σ = √((1/m) Σ(zᵢ−μ)²)</text>
            <!-- Arrow to Normalize -->
            <line x1="272" y1="82" x2="306" y2="82" stroke="#1e3a5f" stroke-width="2" marker-end="url(#arrBN)"/>
            <!-- Normalize Box -->
            <rect x="310" y="48" width="128" height="68" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.8"/>
            <text x="374" y="72" fill="#92400e" font-size="11.5" font-weight="700" text-anchor="middle">Normalize</text>
            <text x="374" y="92" fill="#92400e" font-size="11.5" font-weight="700" text-anchor="middle">x̂ = (z − μ) / σ</text>
            <text x="374" y="108" fill="#92400e" font-size="9.5" text-anchor="middle">mean=0, var=1</text>
            <!-- Arrow to Scale & Shift -->
            <line x1="438" y1="82" x2="472" y2="82" stroke="#1e3a5f" stroke-width="2" marker-end="url(#arrBN)"/>
            <!-- Extra Learnable BN Layer -->
            <rect x="476" y="42" width="160" height="80" rx="8" fill="#ecfdf5" stroke="#0d9488" stroke-width="2"/>
            <text x="556" y="64" fill="#064e3b" font-size="11.5" font-weight="700" text-anchor="middle">Extra BN Layer</text>
            <text x="556" y="84" fill="#064e3b" font-size="12" font-weight="800" text-anchor="middle">y = γ · x̂ + β</text>
            <text x="556" y="104" fill="#065f46" font-size="9.5" text-anchor="middle">Gradient "sees" BN</text>
            <!-- Warning footer -->
            <text x="325" y="158" fill="#dc2626" font-size="11" font-weight="700" text-anchor="middle">Note: Batch Normalization CANNOT be applied on a very small batch!</text>
          </svg>`,
          captionAr: "مسار عمل `Batch Normalization` بين طبقات الشبكة (`Slides 41–43`): نجمع مخرجات الـ `Mini-batch` (`z₁, z₂, z₃`) لحساب `μ` و `σ`، ثم نطبّع `x̂ = (z − μ)/σ`، ثم نمرره على طبقة `Scale & Shift` القابلة للتعلم (`y = γ x̂ + β`) حتى يتمكن التدرج من رؤية التطبيع وضبطه."
        },
        {
          type: "list",
          titleEn: "Three Practical Benefits of Batch Normalization (Slide 44):",
          ordered: true,
          items: [
            { leadEn: "Reduces training times & enables very deep networks:", textEn: "Less internal covariate shift and less exploding/vanishing gradients make very deep networks trainable much faster.", arabicNote: "يقلل وقت التدريب جداً (بسبب تقليل `Covariate Shift` وتقليل تلاشي/انفجار التدرجات) ويخلي الشبكات العميقة جداً قابلة للتدريب." },
            { leadEn: "Reduces demand for regularization:", textEn: "Provides a slight regularizing effect for generalization, reducing the need for heavy Dropout or L2 regularization.", arabicNote: "بيقلل الحاجة المفرطة لوسائل التنظيم زي `Dropout` و `L2` لأنه بيدي تأثير تنظيمي طبيعي." },
            { leadEn: "Enables training with saturating nonlinearities (e.g., Sigmoid):", textEn: "Normalization prevents activations from getting stuck in extreme saturating regions (very high or very low values where sigmoid derivative ≈ 0).", arabicNote: "بيسمح بتدريب شبكات عميقة حتى مع دوال مشبّعة زي `Sigmoid` لأنه بيمنع القيم إنها تهرب للأطراف المشبّعة اللي مشتقتها تقترب من الصفر!" }
          ]
        }
      ]
    },
    {
      id: "dl6p2-overfit-early-stopping",
      titleEn: "Regularization, Underfitting vs. Overfitting, Cross-Validation & Early Stopping",
      isSupplement: false,
      slideRef: "Week 6 Part 2 · Slides 45–50",
      blocks: [
        {
          type: "definition",
          titleEn: "Regularization Definition (Slide 46)",
          textEn: "Regularization is ANY modification we make to a learning algorithm that is intended to reduce its GENERALIZATION error, NOT its training error — i.e., any method that prevents overfitting or helps optimization.",
          arabicPrefix: "الشرح:",
          arabicNote: "احفظ التعريف ده حرفياً للامتحان (`Slide 46`): الـ `Regularization` هو أي تعديل بنعمله على خوارزمية التعلم بهدف تقليل «خطأ التعميم» (`Generalization Error`) — مش خطأ التدريب (`NOT training error`)! يعني أي طريقة تمنع الـ `Overfitting` أو تساعد التحسين."
        },
        {
          type: "table",
          titleEn: "ML Performance Goals: Underfitting vs. Overfitting / Overtraining (Slides 47–48):",
          headers: ["Concept", "Exact Definition (Slides 47–48)", "Behavior on Train vs. Test Data"],
          rows: [
            ["Two ML Goals", "1. Make the training error small\n2. Make the gap between training and test errors small", "Good generalization: low training error AND low test error"],
            ["Underfitting", "Inability to obtain a low enough error rate on the training set", "High training error AND high test error (model too simple / undertrained)"],
            ["Overfitting (Overtraining)", "Gap between training error and testing error is too large", "Very good on training set, POOR on unseen test set (memorizes noise, poor generalization)"]
          ],
          captionPrefix: "الترجمة والشرح:",
          captionAr: "مقارنة `Underfitting` و `Overfitting` (`Slides 47–48`, نقلاً عن `Fei-Fei Li, Justin Johnson & Serena Yeung 2019`):\n• نجاح أي خوارزمية `ML` يتحدد بهدفين: تقليل خطأ التدريب + تقليل الفجوة بين خطأ التدريب وخطأ الاختبار.\n• `Underfitting`: عجز النموذج عن تحقيق خطأ منخفض أصلاً على بيانات التدريب.\n• `Overfitting / Overtraining`: تدريب الشبكة أكتر من اللازم فتبقى ممتازة على بيانات التدريب وسيئة على البيانات الجديدة (الفجوة بين التدريب والاختبار كبيرة جداً، وتعميمها ضعيف)."
        },
        {
          type: "list",
          titleEn: "Implementing Cross-Validation & Early Stopping (Slides 49–50):",
          ordered: true,
          items: [
            { leadEn: "Dataset Partitioning (Slide 49):", textEn: "Randomly partition the available dataset into a Training Set and a Test Set; further split the Training Set into two DISJOINT subsets:\n(a) Training subset\n(b) Validation subset (10% to 20% of the training set).", arabicPrefix: "الشرح:", arabicNote: "بنقسم البيانات عشوائياً إلى `Training Set` و `Test Set`، ونقسم الـ `Training Set` نفسها إلى جزأين منفصلين تماماً (`Disjoint`): جزء للتدريب وجزء للتحقق (`Validation Subset`) يمثل من `10%` إلى `20%` من مجموعة التدريب." },
            { leadEn: "Periodic Validation Check (Slide 49):", textEn: "Test the trained network on the validation subset periodically (e.g., every 100 training epochs). When validation performance starts to degrade, training should be stopped.", arabicPrefix: "الشرح:", arabicNote: "بنختبر الشبكة على الـ `Validation Subset` بشكل دوري (مثلاً كل `100 Epoch`)، وأول ما يبدأ الأداء عليها يسوء (يعني خطأ التحقق يزيد)، نوقف التدريب." },
            { leadEn: "Early Stopping (Slide 50):", textEn: "Periodically present the validation set, record the error, and store the weights at the same time — finding the optimum set of weights achieving the MINIMUM error on the validation set. Implemented using statistical cross-validation.", arabicPrefix: "الشرح:", arabicNote: "في `Early Stopping` بنسجّل خطأ التحقق ونخزّن نسخة من الأوزان مع كل فحص دوري، فنحتفظ بالأوزان المثلى اللي حققت أقل خطأ على الـ `Validation Set`." },
            { leadEn: "Why It Is the Most Powerful Stopping Criterion (Slide 50):", textEn: "Cross-validation is the most powerful stopping criterion because it stops training right at the point of BEST GENERALIZATION (minimum validation error).", arabicPrefix: "الشرح:", arabicNote: "جملة امتحان مهمة: `Cross-Validation / Early Stopping` هو أقوى معيار توقف (`Most powerful stopping criterion`) لأنه يوقف التدريب عند لحظة «أفضل تعميم» بالظبط!" }
          ]
        },
        {
          type: "diagram",
          titleEn: "Training vs. Validation Error Curve — Underfitting, Early Stopping & Overfitting (Slides 47–50)",
          svg: `<svg viewBox="0 0 640 205" width="625" height="200" xmlns="http://www.w3.org/2000/svg" font-family="Inter, sans-serif">
            <!-- Regions shading -->
            <rect x="70" y="24" width="235" height="142" fill="#e0f2fe" opacity="0.3"/>
            <rect x="305" y="24" width="275" height="142" fill="#fef2f2" opacity="0.4"/>
            <!-- Axes -->
            <line x1="70" y1="166" x2="590" y2="166" stroke="#64748b" stroke-width="1.8"/>
            <line x1="70" y1="20" x2="70" y2="166" stroke="#64748b" stroke-width="1.8"/>
            <text x="330" y="192" fill="currentColor" font-size="11.5" font-weight="700" text-anchor="middle">Training Epochs (Model Capacity / Training Time)</text>
            <text x="26" y="96" fill="currentColor" font-size="11.5" font-weight="700" text-anchor="middle" transform="rotate(-90 26 96)">Error</text>
            <!-- Training error curve (keeps decreasing) -->
            <path d="M85 38 Q180 120 305 140 T565 156" fill="none" stroke="#1e40af" stroke-width="2.8"/>
            <text x="520" y="148" fill="#1e40af" font-size="11" font-weight="700">Training Error</text>
            <!-- Validation error curve (U-shape) -->
            <path d="M85 30 Q185 110 305 114 Q425 116 565 48" fill="none" stroke="#dc2626" stroke-width="2.8"/>
            <text x="515" y="42" fill="#dc2626" font-size="11" font-weight="700">Validation Error</text>
            <!-- Early stopping vertical line -->
            <line x1="305" y1="24" x2="305" y2="166" stroke="#0d9488" stroke-width="2.2" stroke-dasharray="5,4"/>
            <circle cx="305" cy="114" r="5.5" fill="#0d9488"/>
            <rect x="214" y="26" width="182" height="24" rx="6" fill="#ecfdf5" stroke="#0d9488" stroke-width="1.4"/>
            <text x="305" y="42" fill="#065f46" font-size="10.5" font-weight="800" text-anchor="middle">Early Stopping (Best Gen.)</text>
            <!-- Zone labels -->
            <text x="155" y="156" fill="#0284c7" font-size="11" font-weight="700" text-anchor="middle">Underfitting Zone</text>
            <text x="455" y="102" fill="#b91c1c" font-size="11" font-weight="700" text-anchor="middle">Overfitting Zone</text>
            <text x="455" y="117" fill="#b91c1c" font-size="9.5" text-anchor="middle">(Large train–test gap)</text>
          </svg>`,
          captionAr: "منحنى خطأ التدريب مقابل خطأ التحقق (`Slides 47–50`): على اليسار منطقة `Underfitting` حيث كلا الخطأين مرتفع، وفي المنتصف نقطة الإيقاف المبكر `Early Stopping` عند أقل `Validation Error` (أفضل تعميم)، وعلى اليمين منطقة `Overfitting` حيث خطأ التدريب يستمر في النزول بينما خطأ التحقق يرتفع والفجوة تتسع."
        }
      ]
    },
    {
      id: "dl6p2-weight-decay-dropout-aug",
      titleEn: "Penalty Terms (L1/L2/Elastic Net), Weight Decay, Dropout & Data Augmentation",
      isSupplement: false,
      slideRef: "Week 6 Part 2 · Slides 51–56",
      blocks: [
        {
          type: "formula",
          titleEn: "Regularization by Adding a Penalty Term to the Loss Function (Slide 51):",
          formula: "L(W) = (1 / N) Σᵢ₌₁ᴺ Lᵢ( f(xᵢ, W), yᵢ ) + λ · R(W)\n\n• L2 Regularization (Weight Decay):   R(W) = Σₖ Σₗ Wₖ,ₗ²\n• L1 Regularization:                  R(W) = Σₖ Σₗ |Wₖ,ₗ|\n• Elastic Net (L1 + L2):              R(W) = Σₖ Σₗ ( β Wₖ,ₗ² + |Wₖ,ₗ| )\n• Complex examples: Dropout, Batch normalization, Stochastic depth, Fractional pooling",
          latex: "\\begin{aligned} L(W) &= \\frac{1}{N} \\sum_{i=1}^{N} L_i\\bigl(f(x_i, W), y_i\\bigr) + \\lambda\\, R(W) \\\\ R_{L2}(W) &= \\sum_{k}\\sum_{l} W_{k,l}^2, \\quad R_{L1}(W) = \\sum_{k}\\sum_{l} |W_{k,l}|, \\quad R_{\\text{EN}}(W) = \\sum_{k}\\sum_{l}\\bigl(\\beta W_{k,l}^2 + |W_{k,l}|\\bigr) \\end{aligned}",
          noteAr: "الطريقة الرياضية الأشهر للـ `Regularization` (`Slide 51`): بنضيف لدالة الخسارة حد عقوبة `λ R(W)` حيث `λ` هو معامل قوة التنظيم (`Hyperparameter`). في `L2` نجمع مربعات الأوزان، وفي `L1` نجمع القيم المطلقة للأوزان، وفي `Elastic Net` ندمج `L1 + L2` معاً!"
        },
        {
          type: "definition",
          titleEn: "Weight Decay — L2 Regularization Mechanism (Slides 52–53)",
          textEn: "• Encourages weights to stay SMALL in magnitude so they do not grow too large and overfit.\n• Regularized cost function: Ẽ(w) = E(w) + (λ / 2) w²  (adds penalty proportional to sum of squared weights; λ trades off original cost E vs. large-weight penalization).\n• Gradient descent update:\n  w ← w − η (∂E / ∂w + λw) = (1 − ηλ) w − η (∂E / ∂w)\n• After each update, weights are multiplied by (1 − ηλ) < 1, causing weights to EXPONENTIALLY DECAY toward zero in proportion to their size.\n• As hyperparameter λ increases, weights are pushed smaller (closer to 0).",
          arabicPrefix: "الشرح:",
          arabicNote: "اضمحلال الأوزان (`Weight Decay` / `L2`): بنضيف `(λ/2) w²` لدالة الخطأ `E(w)`، فلما نشتقها بالنسبة لـ `w` بينزل حد `+ λw`، ومعادلة تحديث الوزن تتحول إلى `w ← (1 − ηλ)w − η(∂E/∂w)`. لاحظ المعامل `(1 − ηλ)` اللي دايماً أقل من `1` — يعني في كل خطوة تدريب الوزن بيتضرب في رقم أصغر من `1` فيضمحل أسيّاً (`Exponentially decay`) تجاه الصفر، وكل ما نزوّد `λ` كل ما الأوزان تتضغط أكتر ناحية الصفر!"
        },
        {
          type: "example",
          titleEn: "Worked Derivation & Numerical Example — Weight Decay Update (Slides 52–53)",
          badgeAr: "اشتقاق ومسألة",
          given: [
            "Regularized cost: Ẽ(w) = E(w) + (λ / 2) w²",
            "Current weight w = 2.0, learning rate η = 0.1, λ = 0.5, gradient ∂E/∂w = 1.0"
          ],
          required: ["Derive the weight-decay update rule and compare one update step with λ = 0.5 vs. unregularized λ = 0."],
          steps: [
            { titleEn: "Step 1: Differentiate Ẽ(w) and substitute into Gradient Descent", math: "∂Ẽ/∂w = ∂E/∂w + λw\nw(new) = w − η (∂E/∂w + λw) = (1 − ηλ) w − η (∂E/∂w)", noteAr: "الحد الجديد `−ηλw` يطرح جزءاً من الوزن يتناسب طردياً مع حجم الوزن الحالي `w`." },
            { titleEn: "Step 2: Unregularized update (λ = 0)", math: "w(new) = 2.0 − (0.1)(1.0) = 1.90" },
            { titleEn: "Step 3: With Weight Decay (λ = 0.5)", math: "Decay factor: (1 − ηλ) = 1 − (0.1)(0.5) = 0.95 < 1\nw(new) = 0.95(2.0) − (0.1)(1.0) = 1.90 − 0.10 = 1.80", noteAr: "مع `Weight Decay` انكمش الوزن لـ `1.80` بدل `1.90` (بخصم إضافي `5%` من قيمته)، وحتى لو كان التدرج `∂E/∂w = 0` فالوزن هيستمر يضرب في `0.95` ويضمحل أسيّاً نحو الصفر!" }
          ],
          finalAnswer: "w ← (1 − ηλ)w − η(∂E/∂w)   |   With λ = 0.5: w(new) = 1.80 (vs. 1.90 without decay)"
        },
        {
          type: "definition",
          titleEn: "Dropout — Randomly Setting Neurons to Zero (Srivastava et al., 2014 — Slides 54–55)",
          textEn: "• Proposed by Srivastava et al. (JMLR, 2014); famously used for training fully connected layers in ImageNet.\n• During Training:\n  – Randomly drop hidden units (along with all their connections) by setting each hidden neuron's output to 0 with drop probability p (hyperparameter; p = 0.5 / 50% is common).\n  – Dropped neurons do NOT contribute to the forward pass AND do NOT participate in backpropagation.\n  – Every input presentation samples a different thinned architecture, yet all sampled architectures share weights.\n• During Test Time:\n  – Use ALL neurons, scaling their outputs by the keep probability (or equivalently use 'inverted dropout' during training so no scaling is needed at test time).",
          arabicPrefix: "الترجمة والشرح:",
          arabicNote: "تقنية الـ `Dropout` (اقترحها `Srivastava et al. 2014` واستُخدمت في طبقات الـ `Fully Connected` في `ImageNet`): أثناء التدريب بنطفي عشوائياً نسبة من الخلايا المخفية (غالباً `p = 0.5` يعني `50%`) — الخلايا المطفية لا تشارك في الـ `Forward pass` ولا في الـ `Backpropagation`! فمع كل مثال تدريب الشبكة بتجرب معمارية مختلفة فرعية بتتشارك نفس الأوزان (زي `Ensemble` مدمج). أما وقت الاختبار (`Test time`) فبنستخدم «كل» الخلايا ونضرب مخرجاتها في احتمال الإبقاء (`Keep probability`) أو نستخدم `Inverted Dropout` أثناء التدريب!"
        },
        {
          type: "diagram",
          titleEn: "Standard Neural Network vs. After Applying Dropout During Training (Slides 54–55)",
          svg: `<svg viewBox="0 0 640 190" width="625" height="185" xmlns="http://www.w3.org/2000/svg" font-family="Inter, sans-serif">
            <!-- Left: Standard NN -->
            <g transform="translate(10,8)">
              <rect width="295" height="174" rx="10" fill="none" stroke="#cbd5e1"/>
              <text x="148" y="20" fill="currentColor" font-size="11.5" font-weight="700" text-anchor="middle">(a) Standard Neural Network</text>
              <!-- Edges -->
              <g stroke="#94a3b8" stroke-width="1.3">
                <line x1="65" y1="66" x2="148" y2="48"/><line x1="65" y1="66" x2="148" y2="94"/><line x1="65" y1="66" x2="148" y2="140"/>
                <line x1="65" y1="122" x2="148" y2="48"/><line x1="65" y1="122" x2="148" y2="94"/><line x1="65" y1="122" x2="148" y2="140"/>
                <line x1="148" y1="48" x2="232" y2="94"/><line x1="148" y1="94" x2="232" y2="94"/><line x1="148" y1="140" x2="232" y2="94"/>
              </g>
              <circle cx="65" cy="66" r="14" fill="#eef4fb" stroke="#1e3a5f" stroke-width="1.8"/>
              <circle cx="65" cy="122" r="14" fill="#eef4fb" stroke="#1e3a5f" stroke-width="1.8"/>
              <circle cx="148" cy="48" r="14" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.8"/>
              <circle cx="148" cy="94" r="14" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.8"/>
              <circle cx="148" cy="140" r="14" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.8"/>
              <circle cx="232" cy="94" r="15" fill="#ecfdf5" stroke="#0d9488" stroke-width="2"/>
              <text x="148" y="166" fill="#64748b" font-size="10" text-anchor="middle">All units active (also used at Test with scaling)</text>
            </g>
            <!-- Right: After Dropout -->
            <g transform="translate(335,8)">
              <rect width="295" height="174" rx="10" fill="none" stroke="#cbd5e1"/>
              <text x="148" y="20" fill="currentColor" font-size="11.5" font-weight="700" text-anchor="middle">(b) After Applying Dropout (p = 0.5)</text>
              <!-- Dropped dashed edges -->
              <g stroke="#cbd5e1" stroke-width="1.2" stroke-dasharray="3,3">
                <line x1="65" y1="66" x2="148" y2="48"/><line x1="65" y1="122" x2="148" y2="48"/><line x1="148" y1="48" x2="232" y2="94"/>
                <line x1="65" y1="66" x2="148" y2="140"/><line x1="65" y1="122" x2="148" y2="140"/><line x1="148" y1="140" x2="232" y2="94"/>
              </g>
              <!-- Active edges -->
              <g stroke="#0d9488" stroke-width="2.2">
                <line x1="65" y1="66" x2="148" y2="94"/><line x1="65" y1="122" x2="148" y2="94"/><line x1="148" y1="94" x2="232" y2="94"/>
              </g>
              <circle cx="65" cy="66" r="14" fill="#eef4fb" stroke="#1e3a5f" stroke-width="1.8"/>
              <circle cx="65" cy="122" r="14" fill="#eef4fb" stroke="#1e3a5f" stroke-width="1.8"/>
              <!-- Dropped nodes -->
              <circle cx="148" cy="48" r="14" fill="#fef2f2" stroke="#dc2626" stroke-width="1.6" stroke-dasharray="3,2"/>
              <line x1="139" y1="39" x2="157" y2="57" stroke="#dc2626" stroke-width="2.2"/>
              <line x1="157" y1="39" x2="139" y2="57" stroke="#dc2626" stroke-width="2.2"/>
              <!-- Active hidden node -->
              <circle cx="148" cy="94" r="14" fill="#e0f2fe" stroke="#0284c7" stroke-width="2.2"/>
              <!-- Dropped node -->
              <circle cx="148" cy="140" r="14" fill="#fef2f2" stroke="#dc2626" stroke-width="1.6" stroke-dasharray="3,2"/>
              <line x1="139" y1="131" x2="157" y2="149" stroke="#dc2626" stroke-width="2.2"/>
              <line x1="157" y1="131" x2="139" y2="149" stroke="#dc2626" stroke-width="2.2"/>
              <circle cx="232" cy="94" r="15" fill="#ecfdf5" stroke="#0d9488" stroke-width="2"/>
              <text x="148" y="166" fill="#dc2626" font-size="10" font-weight="700" text-anchor="middle">Dropped units: NO forward pass &amp; NO backprop</text>
            </g>
          </svg>`,
          captionAr: "تأثير `Dropout` (`Slides 54–55`): على اليسار الشبكة الكاملة، وعلى اليمين بعد إسقاط بعض الخلايا المخفية عشوائياً مع وصلاتها (المعلّمة بـ `×`) — الخلايا المسقطة لا تشارك في المرور الأمامي ولا الخلفي أثناء التدريب، بينما تعمل كل الخلايا وقت الاختبار مع تعديل المقياس."
        },
        {
          type: "list",
          titleEn: "Regularization: Data Augmentation — Dealing with Limited Data (Slide 56):",
          ordered: false,
          items: [
            { leadEn: "Core Idea:", textEn: "The best way to improve generalization is to collect more training data. When data is limited, we augment training data by transforming existing examples.", arabicPrefix: "الشرح:", arabicNote: "أفضل طريقة لتحسين التعميم هي جمع بيانات تدريب أكتر — ولو البيانات محدودة بنصنع أمثلة إضافية بتحويل أمثلة التدريب الموجودة (`Data Augmentation`)." },
            { leadEn: "7 Visual Recognition Transformations:", textEn: "(1) Translation, (2) Horizontal or vertical flip, (3) Rotation, (4) Smooth warping, (5) Noise (e.g., flip random pixels), (6) Padding, (7) Cropping.", arabicPrefix: "الشرح:", arabicNote: "أمثلة السلايد السبعة للرؤية الحاسوبية: الإزاحة (`Translation`)، القلب الأفقي أو الرأسي (`Flip`)، الدوران (`Rotation`)، التشويه السلس (`Smooth warping`)، إضافة ضوضاء (`Noise` زي قلب بكسلات عشوائية)، الحشو (`Padding`)، والقص (`Cropping`)." },
            { leadEn: "Golden Rule 1 — Training ONLY:", textEn: "ONLY warp/augment the TRAINING examples, NEVER the test examples!", arabicPrefix: "الشرح:", arabicNote: "قاعدة امتحان ذهبية: بنطبق التحويلات على بيانات التدريب `Training` فقط — ممنوع تطبيقها على بيانات الاختبار `Test`!" },
            { leadEn: "Golden Rule 2 — Task-Dependent Choice:", textEn: "The choice of transformations depends on the task: e.g., horizontal flip works for object recognition, but NOT for handwritten digit recognition!", arabicPrefix: "الشرح:", arabicNote: "اختيار التحويل يعتمد على طبيعة المهمة: القلب الأفقي (`Horizontal flip`) ينفع في تمييز الأجسام (قطة مقلوبة تظل قطة)، لكنه غلط في تمييز الأرقام المكتوبة بخط اليد (`Handwritten digits`) لأنه يبوظ شكل الأرقام!" }
          ]
        }
      ]
    },
    {
      id: "dl6p2-14-strategies-summary",
      titleEn: "All 14 Regularization Strategies & Final Week 6 Summary",
      isSupplement: false,
      slideRef: "Week 6 Part 2 · Slides 57–59",
      blocks: [
        {
          type: "list",
          titleEn: "14 Regularization Strategies in Deep Learning (Slide 57):",
          ordered: true,
          items: [
            { leadEn: "Parameter Norm Penalties", textEn: "(L2- and L1-regularization)", arabicNote: "عقوبات معيار المعاملات (`L2` و `L1`)." },
            { leadEn: "Norm Penalties as Constrained Optimization", textEn: "", arabicNote: "معاملة عقوبات المعيار كمسألة تحسين مقيدة (`Constrained Optimization`)." },
            { leadEn: "Regularization and Under-constrained Problems", textEn: "", arabicNote: "التنظيم لحل المسائل غير المقيدة بشكل كافٍ." },
            { leadEn: "Data Set Augmentation", textEn: "", arabicNote: "توسيع وزيادة مجموعة البيانات." },
            { leadEn: "Noise Robustness", textEn: "", arabicNote: "المتانة ضد الضوضاء (إضافة ضوضاء للمدخلات أو الأوزان)." },
            { leadEn: "Semi-supervised learning", textEn: "", arabicNote: "التعلم شبه الموجه (دمج بيانات موسومة مع غير موسومة)." },
            { leadEn: "Multi-task learning", textEn: "", arabicNote: "التعلم متعدد المهام (تدريب النموذج على أكثر من مهمة معاً)." },
            { leadEn: "Early Stopping", textEn: "", arabicNote: "الإيقاف المبكر عند أقل خطأ تحقق." },
            { leadEn: "Parameter tying and parameter sharing", textEn: "", arabicNote: "ربط ومشاركة المعاملات (مثل فلاتر الـ `CNN`)." },
            { leadEn: "Sparse representations", textEn: "", arabicNote: "التمثيلات المتناثرة (تصفير أغلب التنشيطات)." },
            { leadEn: "Bagging and other ensemble methods", textEn: "", arabicNote: "طرق التجميع والـ `Ensemble` مثل `Bagging`." },
            { leadEn: "Dropout", textEn: "", arabicNote: "الإسقاط العشوائي للخلايا أثناء التدريب." },
            { leadEn: "Adversarial training", textEn: "", arabicNote: "التدريب التنافسي/العدائي لتحصين النموذج." },
            { leadEn: "Tangent methods", textEn: "", arabicNote: "طرق المماس (`Tangent propagation / distance`)." }
          ],
          footerPrefix: "خلاصة Slide 57:",
          footerAr: "أفضل النماذج أداءً في أغلب الاختبارات القياسية (`Benchmarks`) بتستخدم بعض أو كل هذه الحيل الـ `14` معاً!"
        },
        {
          type: "table",
          titleEn: "Complete Week 6 (Part 1 + Part 2) Lecture Summary (Slides 58–59):",
          headers: ["Topic", "Core Takeaway (Slide 58)"],
          rows: [
            ["Perceptron", "Hard-limit neuron trained by w ← w + η(t − y)x; converges in a finite number of steps ONLY if data are linearly separable."],
            ["ADALINE / LMS", "Linear output; minimizes Mean Squared Error by gradient descent (batch, stochastic, or mini-batch); error surface has a single global minimum."],
            ["MLP + Backpropagation", "Hidden layers with differentiable non-linear activations solve non-linearly separable problems such as XOR (forward pass, error back-propagation, weight update)."],
            ["Improving Training", "Momentum, adaptive learning rates, input normalization, and batch normalization speed up and stabilize learning; local minima remain a risk."],
            ["Generalization", "Monitor validation error (early stopping) and use weight decay (L2), dropout, data augmentation, or fewer parameters. (Slide 59 Next: Convolutional Neural Networks — CNN)"]
          ],
          captionPrefix: "الترجمة والشرح:",
          captionAr: "الخلاصة الذهبية للأسبوع السادس بالكامل (`Slides 58–59`): بدأنا بـ `Perceptron` (فصل خطي فقط) و `ADALINE/LMS` (قاع وحيد عالمي)، ثم انتقلنا لـ `MLP + Backpropagation` لحل `XOR` بالطبقات المخفية والدوال اللاخطية القابلة للتفاضل، ثم حسّنا التدريب بـ `Momentum` و `Adaptive LR` و `Normalization` و `BN`، وأخيراً ضمنّا التعميم بـ `Early Stopping` و `Weight Decay` و `Dropout` و `Data Augmentation` — تمهيداً للمحاضرة الجاية عن الشبكات الالتفافية `CNN`!"
        }
      ]
    }
  ],
  mcqs: [
    {
      num: 1,
      questionEn: "Which statement accurately describes the architecture of a Multilayer Perceptron (MLP) network?",
      options: {
        A: "A feed-forward network with full connections between adjacent layers, no connections within the same layer, and three or more layers of differentiable nonlinear nodes",
        B: "A recurrent network where every neuron connects laterally to other neurons inside the same layer",
        C: "A single-layer network using discontinuous hard-limit step functions only",
        D: "A two-layer network where hidden layers are optional and activations must be strictly linear"
      },
      answer: "A",
      hintAr: {
        questionExplain: "السؤال بيسأل عن الوصف المعماري الدقيق لشبكة الـ `Multilayer Perceptron (MLP)` كما ورد في `Slide 7` من المحاضرة السادسة (الجزء الثاني).",
        conceptClue: "راجع الشروط الثلاثة الأساسية اللي في `Slide 7`: (1) اتجاه التدفق وشكل التوصيلات (أمامية ولا متكررة؟ وهل فيه وصلات جوه نفس الطبقة؟)، (2) الحد الأدنى لعدد الطبقات (دخل + مخفية + خرج)، (3) نوع دوال التنشيط المطلوبة في الخلايا (لا خطية وقابلة للتفاضل).",
        watchOut: "انتبه للكلمات المقلوبة في الاختيارات الغلط: `MLP` شبكة أمامية (`Feed-forward`) مش `Recurrent`، ومفيش فيها أي توصيلات داخل نفس الطبقة (`No connections within a layer`)!"
      },
      whyEn: "Slide 7: MLP is feed-forward (full connections between adjacent layers, no connections within a layer) with 3+ layers (input, output, 1+ hidden) of differentiable nonlinear nodes.",
      explanationAr: {
        questionExplain: "السؤال بيختبر حفظك وفهمك لتعريف معمارية شبكة `MLP` في `Slide 7` بخصائصها الثلاث: نوع التوصيل، عدد الطبقات، وطبيعة دوال التنشيط.",
        summary: "شبكة `MLP` هي شبكة أمامية (`Feed-forward`) ذات توصيل كامل بين الطبقات المتجاورة ولا توجد فيها وصلات داخل نفس الطبقة، وتتكون من `3` طبقات فأكثر (طبقة دخل + طبقة مخفية واحدة على الأقل + طبقة خرج) من خلايا ذات دوال تنشيط لا خطية وقابلة للتفاضل.",
        details: [
          "التوصيل الأمامي (`Feed-forward`): المعلومات تتحرك للأمام فقط من طبقة لأخرى، ويكون التوصيل كاملاً بين العقد في الطبقات المتجاورة (`Full connections between adjacent layers`) بدون أي وصلات جانبية داخل نفس الطبقة (`No connection within a layer`).",
          "عدد الطبقات: تتكون من `3` طبقات على الأقل (`Input + ≥ 1 Hidden + Output`)؛ وبحسب اصطلاح `Slide 8` بنسمي الشبكة ذات الطبقة المخفية الواحدة `Two-layer network` باعتبار طبقتين حسابيتين للأوزان (`wⱼᵢ` و `wₖⱼ`).",
          "طبيعة العقد: كل خلية حسابية تستخدم دالة تنشيط لا خطية وقابلة للتفاضل (`Differentiable nonlinear activation`)، وأشهرها تاريخياً دوال الـ `Sigmoid` (`Logistic` و `tanh`)."
        ],
        whyOthersWrong: "• الاختيار (B): غلط لأن `MLP` شبكة أمامية وليست `Recurrent`، ولا تحتوي على توصيلات جانبية داخل نفس الطبقة.\n• الاختيار (C): غلط لأن ده وصف الـ `Single-Layer Perceptron` الذي يفشل في `XOR` ولا يصلح للـ `Backpropagation`.\n• الاختيار (D): غلط لأن الطبقات المخفية والدوال اللاخطية شرطان أساسيان في `MLP` لتمثيل حدود قرار غير خطية."
      }
    },
    {
      num: 2,
      questionEn: "A linear activation function is continuous and differentiable everywhere. Why do we STILL avoid using linear activations in the hidden layers of an MLP?",
      options: {
        A: "Because linear functions cannot compute derivatives at zero",
        B: "Because linear functions always output binary values {0, 1}",
        C: "Because a multi-layer network with linear activation functions would be no more powerful than a single-layer network",
        D: "Because linear functions cause the network to require infinite hidden layers"
      },
      answer: "C",
      hintAr: {
        questionExplain: "سؤال جوهري جداً من `Slide 11`: رغم إن الدالة الخطية (`Linear Function`) متصلة وقابلة للتفاضل في كل مكان (بعكس دالة `Step`)، ليه مع ذلك ما بنستخدمهاش كدالة تنشيط في الطبقات المخفية للـ `MLP`؟",
        conceptClue: "فكّر رياضياً: لو الطبقة الأولى بتحسب `z = W₁ x` والطبقة التانية بتحسب `y = W₂ z` من غير أي دالة لا خطية بينهم، الناتج النهائي هيبقى `y = (W₂ W₁) x = W(eff) x`! مهما حطيت `100` طبقة خطية ورا بعض، القوة التعبيرية للشبكة هتكون عاملة إزاي مقارنة بشبكة من طبقة واحدة؟",
        watchOut: "ما تخلطش بين سبب رفض دالة `Step` (غير متصلة/غير قابلة للتفاضل) وبين سبب رفض الدالة الخطية (`Linear`)! الدالة الخطية مشتقتها موجودة وسهلة جداً، فالمشكلة مش في التفاضل."
      },
      whyEn: "Slide 11: Even though linear activation is continuous and differentiable, a multi-layer network with linear activation functions is no more powerful than a single-layer network.",
      explanationAr: {
        questionExplain: "السؤال بيختبر الفكرة المحورية في `Slide 11` (`Differentiable activation functions`): إيه العيب الرياضي اللي بيخلينا نرفض الدالة الخطية في الطبقات المخفية للـ `MLP` رغم إنها متصلة وقابلة للتفاضل.",
        summary: "تركيب أي عدد من الدوال الخطية المتتالية يختزل رياضياً إلى دالة خطية واحدة فقط، لذلك فإن شبكة متعددة الطبقات بدوال تنشيط خطية لا تكون أقوى بأي حال من شبكة أحادية الطبقة (`No more powerful than a single-layer network`).",
        details: [
          "رياضياً: إذا كانت `z = W₁ x` و `y = W₂ z`، فإن `y = W₂(W₁ x) = (W₂ W₁) x = W(single) x`؛ أي أن الطبقات المخفية تنهار كلها في مصفوفة أوزان واحدة وتفقد قدرتها على فصل مسائل غير خطية مثل `XOR`.",
          "قارن بين سببي الرفض في `Slide 11`: دالة `Step` مرفوضة لغياب الاستمرارية والتفاضل، أما `Linear` فمرفوضة لغياب اللاخطية (`Non-linearity`).",
          "الشرط الثلاثي لدالة تنشيط الـ `MLP` (`Slide 11`): يجب أن تكون لا خطية (`Nonlinear`)، وقابلة للتطبيع (`Normalizable`)، وقابلة للتفاضل (`Differentiable`)."
        ],
        whyOthersWrong: "• الاختيار (A): غلط لأن الدالة الخطية `f(v) = c·v` قابلة للتفاضل في كل مكان بما فيها الصفر (`f′(v) = c`).\n• الاختيار (B): غلط لأن إخراج `{0, 1}` فقط خاص بدالة العتبة (`Step`) وليس الدالة الخطية.\n• الاختيار (D): غلط لأن الدوال الخطية لا تجبر الشبكة على طبقات لا نهائية، بل بالعكس تجعل زيادة الطبقات عديمة الفائدة لأنها تختزل لطبقة واحدة."
      }
    },
    {
      num: 3,
      questionEn: "In the standard Backpropagation algorithm for a two-layer MLP (inputs xᵢ, hidden outputs zⱼ, final outputs yₖ), what is the error signal δⱼ for a hidden unit j?",
      options: {
        A: "δⱼ = (dⱼ − zⱼ) f′(netⱼ)",
        B: "δⱼ = f′(netⱼ) Σₖ δₖ wₖⱼ",
        C: "δⱼ = η Σᵢ wⱼᵢ xᵢ",
        D: "δⱼ = f(netⱼ) / Σₖ wₖⱼ"
      },
      answer: "B",
      hintAr: {
        questionExplain: "السؤال بيختبر حفظك الدقيق لقانون إشارة الخطأ للخلية المخفية (`Hidden Unit Error Signal δⱼ`) في المرحلة الخلفية (`Backward Step`) من خوارزمية `Backpropagation` في `Slide 9`.",
        conceptClue: "اسأل نفسك: هل عندنا هدف مطلوب `dⱼ` مباشر لكل خلية في الطبقة المخفية؟ لأ طبعاً! الهدف `dₖ` موجود عند طبقة الخرج فقط! عشان كده إشارة الخطأ `δⱼ` للخلية المخفية لازم تتحسب عن طريق «إرجاع» إشارات خطأ طبقة الخرج `δₖ` للخلف عبر الأوزان الموصلة بينهما `wₖⱼ` (مجموع موزون) ثم ضرب الناتج في مشتقة دالة تنشيط الخلية المخفية `f′(netⱼ)`.",
        watchOut: "الفخ الأول هو الاختيار اللي فيه `dⱼ − zⱼ` — ده قانون خلية «الخرج» بس بأسماء متغيرات مخفية! مفيش قيمة هدف `dⱼ` مباشرة للطبقة المخفية."
      },
      whyEn: "Slide 9: Output units use δₖ = (dₖ − yₖ)f′(netₖ), whereas hidden units backpropagate output deltas via δⱼ = f′(netⱼ) Σₖ δₖ wₖⱼ.",
      explanationAr: {
        questionExplain: "السؤال بيختبر التمييز بين معادلة إشارة الخطأ عند طبقة الخرج `δₖ` ومعادلة إشارة الخطأ عند الطبقة المخفية `δⱼ` في ملخص `Backpropagation` (`Slide 9`).",
        summary: "لأن الخلايا المخفية لا تملك قيماً مستهدفة مباشرة `dⱼ`، يتم حساب إشارة الخطأ لكل خلية مخفية `j` بنشر أخطاء طبقة الخرج للخلف: `δⱼ = f′(netⱼ) Σₖ δₖ wₖⱼ`.",
        details: [
          "عند طبقة الخرج (`Output units`): نعرف الهدف `dₖ` والخرج الفعلي `yₖ`، فنحسب فوراً `δₖ = (dₖ − yₖ) f′(netₖ)`.",
          "عند الطبقة المخفية (`Hidden units`): نجمع مساهمة الخلية `j` في أخطاء كل خلايا الخرج `k` عبر المجموع الموزون `Σₖ δₖ wₖⱼ` ثم نضربها في مشتقة تنشيط الخلية المخفية `f′(netⱼ)`.",
          "بعد حساب `δⱼ` و `δₖ`، تأتي خطوة التحديث في `Slide 9`: `Δwₖⱼ = η δₖ zⱼ` لأوزان الخرج، و `Δwⱼᵢ = η δⱼ xᵢ` لأوزان الطبقة المخفية."
        ],
        whyOthersWrong: "• الاختيار (A): غلط لأن `dⱼ` غير موجود أصلاً للخلايا المخفية؛ الصيغة `(d − y) f′(net)` خاصة بطبقة الخرج فقط (`δₖ`).\n• الاختيار (C): غلط لأن `Σᵢ wⱼᵢ xᵢ` هو المدخل الصافي `netⱼ` وليس إشارة الخطأ `δⱼ`.\n• الاختيار (D): غلط لأن الخوارزمية تضرب مشتقة التنشيط `f′` في مجموع `δₖ wₖⱼ` ولا تقسم `f` على مجموع الأوزان."
      }
    },
    {
      num: 4,
      questionEn: "For the Logistic Sigmoid activation function yⱼ = 1 / (1 + exp(−a · netⱼ)) with a > 0, what are its output range and derivative f′(netⱼ)?",
      options: {
        A: "Range (−a, a) and f′(netⱼ) = (b/a)(a − yⱼ)(a + yⱼ)",
        B: "Range [0, ∞) and f′(netⱼ) = 1 for all netⱼ",
        C: "Range (−1, 1) and f′(netⱼ) = 1 − yⱼ²",
        D: "Range (0, 1) and f′(netⱼ) = a · yⱼ (1 − yⱼ)"
      },
      answer: "D",
      hintAr: {
        questionExplain: "السؤال بيسأل عن خاصيتين أساسيتين لدالة السيجمايد اللوجستية (`Logistic Sigmoid Function`) في `Slide 12`: مدى الخرج (`Output Range`) وصيغة مشتقتها `f′(netⱼ)` بدلالة الخرج `yⱼ` ومعامل الميل `a`.",
        conceptClue: "افتكر إن السيجمايد اللوجستية أحادية القطب (`Uni-polar`) — يعني دايماً موجبة وأصغر من الواحد! وكمان مشتقتها الشهيرة جداً لما `a = 1` بتساوي `y(1 − y)`؛ طب لما يكون فيه معامل ميل `a` في الأس `−a·netⱼ`، بتضرب قاعدة السلسلة في كام؟",
        watchOut: "ما تلخبطش بين `Logistic Sigmoid` (`Slide 12`) وبين `Hyperbolic Tangent` (`Slide 13`)! التانية هي اللي مداها متماثل حول الصفر `(−a, a)` أو `(−1, 1)` ومشتقتها فيها `(1 − y²)` أو `(a − y)(a + y)`."
      },
      whyEn: "Slide 12: Logistic sigmoid lies in (0, 1) and has derivative f′(netⱼ) = a · yⱼ(1 − yⱼ) (reducing to y(1 − y) when a = 1).",
      explanationAr: {
        questionExplain: "السؤال يختبر المعادلات الدقيقة لدالة `Logistic Sigmoid` في `Slide 12`: مداها ومشتقتها المستخدمة مباشرة في معادلات `δₖ` و `δⱼ`.",
        summary: "دالة `Logistic Sigmoid` (`yⱼ = 1 / (1 + exp(−a·netⱼ))`, `a > 0`) يقع خرجها في الفترة `(0, 1)` ومشتقتها تساوي `f′(netⱼ) = a · yⱼ (1 − yⱼ)`.",
        details: [
          "المدى: بما أن `exp(−a·netⱼ) > 0` دائماً، فالمقام أكبر من `1` دائماً وبالتالي `0 < yⱼ < 1`.",
          "المشتقة: بتطبيق قاعدة السلسلة نجد `f′(netⱼ) = a · yⱼ (1 − yⱼ)`، وفي الحالة الخاصة `a = 1` تصبح `f′ = y(1 − y)`.",
          "بالتعويض في `Backpropagation`: تصبح إشارة الخطأ لخلية الخرج `δₖ = a(dₖ − yₖ) yₖ (1 − yₖ)` وللخلية المخفية `δⱼ = a zⱼ (1 − zⱼ) Σₖ δₖ wₖⱼ`."
        ],
        whyOthersWrong: "• الاختيار (A): غلط لأن ده مدى ومشتقة دالة `Hyperbolic Tangent` العامة `a·tanh(b·netⱼ)` (`Slide 13`).\n• الاختيار (B): غلط لأن المدى `[0, ∞)` يخص `ReLU`، وحتى `ReLU` مشتقتها `0` للقيم السالبة.\n• الاختيار (C): غلط لأن المدى `(−1, 1)` والمشتقة `1 − yⱼ²` يخصان `tanh(netⱼ)` عندما `a = b = 1`."
      }
    },
    {
      num: 5,
      questionEn: "For the scaled Hyperbolic Tangent activation yⱼ = a · tanh(b · netⱼ) with a, b > 0, what are its output range and derivative f′(netⱼ) in terms of yⱼ?",
      options: {
        A: "Range (−a, a) and f′(netⱼ) = (b / a)(a − yⱼ)(a + yⱼ)",
        B: "Range (−b, b) and f′(netⱼ) = (a / b)(b − yⱼ)(b + yⱼ)",
        C: "Range (0, a) and f′(netⱼ) = a · b · yⱼ (1 − yⱼ)",
        D: "Range (−1, 1) and f′(netⱼ) = a · b · tanh²(b · netⱼ)"
      },
      answer: "A",
      hintAr: {
        questionExplain: "السؤال بيسأل عن الصيغة العامة لدالة الظل الزائدي (`Hyperbolic Tangent`) في `Slide 13`: `yⱼ = a · tanh(b · netⱼ)` حيث `a, b > 0`. المطلوب تحديد مداها (`Output Range`) ومشتقتها `f′(netⱼ)` بدلالة `yⱼ`.",
        conceptClue: "استنتجها بسهولة في 5 ثواني! دالة `tanh(...)` العادية مداها `(−1, +1)`، ولما تضربها من بره في `a` يبقى المدى الجديد إيه؟ وكمان فكّر في المشتقة: مشتقة `a·tanh(b·u)` هي `a b (1 − tanh²(bu))`؛ وبما إن `tanh(bu) = y/a`، عوض بيها وحلل فرق المربعين `1 − (y/a)² = (a² − y²)/a² = (a − y)(a + y)/a²` واضرب في `ab` — شوف إيه اللي هيتبقى بره القوسين!",
        watchOut: "الفخ الأشهر هو تبديل `a` و `b` في البسط والمقام (`a/b` بدل `b/a`) أو في المدى! افتكر إن `a` هو سعة الـ `y` (المضروب بره)، فـ `y` بتتراوح بين `−a` و `+a`."
      },
      whyEn: "Slide 13: yⱼ = a·tanh(b·netⱼ) lies in (−a, a) and f′(netⱼ) = ab(1 − tanh²(b·netⱼ)) = (b/a)(a − yⱼ)(a + yⱼ).",
      explanationAr: {
        questionExplain: "السؤال بيختبر المعادلة الدقيقة لدالة `Hyperbolic Tangent` بمُعامليها `a` و `b` كما وردت في `Slide 13`.",
        summary: "الدالة `yⱼ = a · tanh(b · netⱼ)` يقع خرجها في الفترة `(−a, a)`، وتُكتب مشتقتها بدلالة الخرج `yⱼ` على الصورة `f′(netⱼ) = (b / a)(a − yⱼ)(a + yⱼ)`.",
        details: [
          "المدى: بما أن `−1 < tanh(b · netⱼ) < +1`، وبضرب المتباينة في `a > 0` ينتج أن `yⱼ ∈ (−a, a)`.",
          "اشتقاق المشتقة خطوة بخطوة: `f′(netⱼ) = ab(1 − tanh²(b·netⱼ))`. ومن التعريف `tanh(b·netⱼ) = yⱼ / a`، بالتعويض:\n`f′ = ab (1 − yⱼ² / a²) = (ab / a²)(a² − yⱼ²) = (b / a)(a − yⱼ)(a + yⱼ)`.",
          "الاستخدام في `Backpropagation` (`Slide 13`): لخلية الخرج `δₖ = (b/a)(dₖ − yₖ)(a − yₖ)(a + yₖ)` وللخلية المخفية `δⱼ = (b/a)(a − zⱼ)(a + zⱼ) Σₖ δₖ wₖⱼ`."
        ],
        whyOthersWrong: "• الاختيار (B): غلط لأنه عكس دور `a` و `b` — المعامل `a` يتحكم في السعة الرأسية `(−a, a)` بينما `b` يتحكم في الميل الأفقي.\n• الاختيار (C): غلط لأن `tanh` ثنائية القطب متماثلة حول الصفر وليست `(0, a)`، والصيغة `y(1−y)` تخص `Logistic Sigmoid`.\n• الاختيار (D): غلط لأن المدى هو `(−a, a)` وليس `(−1, 1)` إلا لو `a=1`، والمشتقة تحتوي `1 − tanh²` وليس `tanh²`."
      }
    },
    {
      num: 6,
      questionEn: "An output neuron uses Logistic Sigmoid activation with a = 1. If its desired output is dₖ = 1 and its actual output is yₖ = 0.5, what is its Backpropagation error signal δₖ?",
      options: {
        A: "0.500",
        B: "0.250",
        C: "0.125",
        D: "−0.125"
      },
      answer: "C",
      hintAr: {
        questionExplain: "مسألة تطبيق مباشر على قانون إشارة الخطأ لخلية الخرج في `Slide 12`: عندنا خلية خرج بتستخدم `Logistic Sigmoid` بمعامل `a = 1`، القيمة المطلوبة `dₖ = 1` والخرج الفعلي `yₖ = 0.5`. المطلوب حساب `δₖ`.",
        conceptClue: "اكتب القانون من `Slide 12`: `δₖ = a · (dₖ − yₖ) · yₖ · (1 − yₖ)`. دلوقتي عوّض بكل رقم في مكانه: احسب الخطأ `(dₖ − yₖ)` أولاً، وبعدين احسب المشتقة `yₖ(1 − yₖ)`، واضربهم في بعض!",
        watchOut: "فخين مشهورين: (1) ما تقفش عند `(dₖ − yₖ)` بس وتنسى تضرب في المشتقة `yₖ(1 − yₖ)`! (2) انتبه للإشارة: القانون `(dₖ − yₖ)` (المطلوب ناقص الفعلي) وليس العكس."
      },
      whyEn: "Slide 12: δₖ = a(dₖ − yₖ)yₖ(1 − yₖ) = 1 × (1 − 0.5) × 0.5 × (1 − 0.5) = 0.5 × 0.25 = 0.125.",
      explanationAr: {
        questionExplain: "السؤال تطبيق عددي مباشر على قانون إشارة خطأ طبقة الخرج (`Output Node δₖ`) لدالة `Logistic Sigmoid` من `Slide 12`.",
        summary: "بالتعويض في `δₖ = a(dₖ − yₖ) yₖ (1 − yₖ)` بالقيم `a = 1, dₖ = 1, yₖ = 0.5` نجد `δₖ = 1 × 0.5 × 0.5 × 0.5 = 0.125`.",
        details: [
          "الخطوة 1 — حساب خطأ الخرج: `eₖ = dₖ − yₖ = 1 − 0.5 = +0.5`.",
          "الخطوة 2 — حساب مشتقة السيجمايد عند `a = 1`: `f′(netₖ) = yₖ(1 − yₖ) = 0.5 × (1 − 0.5) = 0.25` (لاحظ إنها أقصى قيمة ممكنة لمشتقة السيجمايد عند `y = 0.5`!).",
          "الخطوة 3 — حساب إشارة الخطأ: `δₖ = eₖ × f′(netₖ) = 0.5 × 0.25 = 0.125`."
        ],
        whyOthersWrong: "• الاختيار (A): غلط لأن `0.500` هو الخطأ الخام `(dₖ − yₖ)` قبل ضربه في مشتقة دالة التنشيط `f′(netₖ)`.\n• الاختيار (B): غلط لأن `0.250` هو قيمة المشتقة `yₖ(1 − yₖ)` فقط قبل ضربها في `(dₖ − yₖ)`.\n• الاختيار (D): غلط لأن إشارة `dₖ − yₖ = 1 − 0.5 = +0.5` موجبة وليست سالبة."
      }
    },
    {
      num: 7,
      questionEn: "Which list gives the THREE most common stopping criteria for Backpropagation training?",
      options: {
        A: "Wait until all weights equal zero; stop after 1 epoch; or remove hidden layers",
        B: "Fix the number of iterations; threshold the output MSE; or use cross-validation (early stopping)",
        C: "Set learning rate to 10; apply PCA; or double the dataset",
        D: "Use only batch size 1; drop 90% of inputs; or convert sigmoid to step"
      },
      answer: "B",
      hintAr: {
        questionExplain: "السؤال بيسأل عن الثلاثة معايير الأكثر شيوعاً لإيقاف تدريب الـ `Backpropagation` (`Three Most Common Stopping Criteria`) كما ذُكرت بالنص في `Slide 10`.",
        conceptClue: "افتكر إننا بنبدأ الـ `Backpropagation` بأوزان عشوائية صغيرة ونستمر في التكرار لحد ما يتحقق شرط توقف واحد من ثلاثة: يا إما عدد محدد من الدورات، يا إما الخطأ (`MSE`) ينزل تحت عتبة معينة، يا إما طريقة إحصائية لمراقبة التعميم على بيانات تحقق منفصلة!",
        watchOut: "تصفير الأوزان أو التوقف بعد دورة واحدة مش معايير تدريب حقيقية — دوّر على الثلاثي القياسي المذكور في `Slide 10`."
      },
      whyEn: "Slide 10 lists the three most common stopping criteria: (1) fix the number of iterations, (2) threshold output MSE, (3) cross-validation (early stopping).",
      explanationAr: {
        questionExplain: "السؤال بيختبر حفظك لمعايير التوقف الثلاثة الأكثر شيوعاً لتدريب الشبكة العصبية بالانتشار الخلفي في `Slide 10`.",
        summary: "المعايير الثلاثة الأكثر شيوعاً لإيقاف تدريب `Backpropagation` هي: (1) تثبيت عدد التكرارات (`Fix the number of iterations`)، (2) وضع عتبة لمتوسط مربعات خطأ الخرج (`Threshold the output MSE`)، و (3) استخدام التحقق المتقاطع / الإيقاف المبكر (`Cross-validation / Early stopping`).",
        details: [
          "المعيار الأول (عدد تكرارات ثابت): سهل التنفيذ لكنه قد يوقف الشبكة مبكراً (`Underfitting`) أو متأخراً جداً (`Overfitting`).",
          "المعيار الثاني (عتبة للـ `MSE`): مثل تدريب `XOR` في `Slide 16` حتى يصبح `SSE < 0.001`؛ لكنه يراقب خطأ التدريب فقط ولا يمنع الـ `Overfitting`.",
          "المعيار الثالث (`Cross-validation / Early Stopping`): كما يوضح `Slide 50` لاحقاً، هو الأقوى بين الثلاثة لأنه يوقف التدريب عند نقطة أفضل تعميم (`Minimum validation error`)."
        ],
        whyOthersWrong: "• الاختيار (A): غلط تماماً لأن تصفير الأوزان يدمّر النموذج، ودورة واحدة لا تكفي للتعلم.\n• الاختيار (C): غلط لأن `PCA` معالجة مسبقة للبيانات وليس معيار إيقاف، ومعدل تعلم `10` يسبب انفجاراً وتذبذباً.\n• الاختيار (D): غلط لأن تحويل `Sigmoid` إلى `Step` يكسر التفاضل وليس معيار توقف."
      }
    },
    {
      num: 8,
      questionEn: "In the lecture's MLP solution to the XOR problem, what architecture is used, what are the two hidden-layer decision boundaries, and how many epochs did standard BP take to reach SSE < 0.001?",
      options: {
        A: "0 hidden layers; one line x₁ − x₂ = 0; 50 epochs",
        B: "2 hidden layers with 4 neurons each; circular boundaries; 1000 epochs",
        C: "1 hidden layer with 1 neuron; x₁ + x₂ = 1; 85 epochs",
        D: "1 hidden layer with 2 neurons + 1 output neuron (with biases & logistic sigmoid); boundaries x₁ + x₂ − 1.5 = 0 and x₁ + x₂ − 0.5 = 0; 224 epochs"
      },
      answer: "D",
      hintAr: {
        questionExplain: "السؤال بيدمج أهم ثلاث حقائق رقمية وهندسية من مثال حل `XOR` بالـ `MLP` (`Slides 15–19`): المعمارية المستخدمة، معادلتا خطي القرار للخليتين المخفيتين، وعدد الـ `Epochs` في الـ `Backpropagation` القياسي للوصول إلى `SSE < 0.001`.",
        conceptClue: "افتكر إن `XOR` محتاج خطين متوازيين عشان نحصر النقطتين `(0,1)` و `(1,0)` في شريط قطري واحد — وكل خط محتاج خلية مخفية واحدة! يعني محتاجين كام خلية مخفية؟ وافتكر رقم الدورات الأساسي في `Slide 17` (قبل إضافة `Momentum` اللي نزلته لـ `126` وقبل `Adaptive LR + Momentum` اللي نزلته لـ `85`).",
        watchOut: "فخ الرقم `85 epochs`! الرقم `85` كان بعد إضافة `Adaptive LR + Momentum` معاً (`Slide 33`)، أما السؤال بيسأل عن `Standard BP` (`Slide 17`)!"
      },
      whyEn: "Slides 15–19: XOR is solved with 1 hidden layer of 2 neurons + 1 output neuron (biases + logistic sigmoid); hidden lines are x₁ + x₂ − 1.5 = 0 and x₁ + x₂ − 0.5 = 0; standard BP reaches SSE < 0.001 in 224 epochs.",
      explanationAr: {
        questionExplain: "السؤال بيختبر إلمامك الكامل بمثال `XOR` في `Slides 15–19`: عدد الطبقات والخلايا، معادلات حدود القرار، وعدد دورات التدريب القياسي.",
        summary: "تم حل مشكلة `XOR` باستخدام طبقة مخفية واحدة فيها خليتان (`Neuron 1, Neuron 2`) + خلية خرج واحدة (`Neuron 3`) مع `Bias` ودالة `Logistic Sigmoid` لكل خلية، وحدود القرار هما `x₁ + x₂ − 1.5 = 0` و `x₁ + x₂ − 0.5 = 0`، ووصل `Standard BP` إلى `SSE < 0.001` في `224 Epoch`.",
        details: [
          "الخلية المخفية الأولى (`w₁₁ = w₁₂ = +1, b₁ = −3/2 = −1.5`) ترسم الخط `x₁ + x₂ − 1.5 = 0` فتعزل `(1,1)` وحدها.",
          "الخلية المخفية الثانية (`w₂₁ = w₂₂ = +1, b₂ = −1/2 = −0.5`) ترسم الخط `x₁ + x₂ − 0.5 = 0` فتعزل `(0,0)` وحدها.",
          "خلية الخرج الثالثة (`w₃₁ = −2, w₃₂ = +1, b₃ = −0.5`) تدمج الخطين معاً لتشكيل منطقة وسطية (شريط قطري) تحقق جدول صواب `XOR` بالكامل في `224 Epoch` بالخوارزمية القياسية."
        ],
        whyOthersWrong: "• الاختيار (A): غلط لأن `0` طبقات مخفية يعني `Single-Layer Perceptron` وهو يعجز عن حل `XOR` أصلاً.\n• الاختيار (B): غلط لأن الحل المقدم يستخدم طبقة مخفية واحدة فقط بخليتين وحدود خطية متوازية لا دائرية.\n• الاختيار (C): غلط لأن خلية مخفية واحدة لا ترسم إلا خطاً واحداً ولا تحل `XOR`، والرقم `85 epochs` يخص `Adaptive LR + Momentum` وليس `Standard BP`."
      }
    },
    {
      num: 9,
      questionEn: "Using the lecture's final XOR hidden-layer parameters (N1: w₁₁ = w₁₂ = +1, b₁ = −1.5; N2: w₂₁ = w₂₂ = +1, b₂ = −0.5), what are the net inputs (net₁, net₂) for input pattern (x₁, x₂) = (1, 0)?",
      options: {
        A: "net₁ = −0.5,  net₂ = +0.5",
        B: "net₁ = +0.5,  net₂ = +1.5",
        C: "net₁ = −1.5,  net₂ = −0.5",
        D: "net₁ = +1.0,  net₂ = −1.0"
      },
      answer: "A",
      hintAr: {
        questionExplain: "مسألة تعويض سريعة على أوزان شبكة `XOR` النهائية من `Slides 16 & 18`: مديك أوزان وانحياز الخليتين المخفيتين `N1` و `N2`، وطالب تحسب المدخلين الصافيين `(net₁, net₂)` للنمط `(x₁, x₂) = (1, 0)`.",
        conceptClue: "احسب لكل خلية مخفية `net = w₁ x₁ + w₂ x₂ + b`: للخلية الأولى `net₁ = (1)(1) + (1)(0) + (−1.5)`، وللخلية التانية `net₂ = (1)(1) + (1)(0) + (−0.5)`. لاحظ إن واحدة هتطلع سالبة والتانية موجبة — وده بالظبط اللي بيحط النقطة `(1, 0)` بين الخطين!",
        watchOut: "ما تنساش إشارة الـ `Bias` السالبة (`−1.5` و `−0.5`)، وكمان اتأكد إنك بتعوض بالنقطة `(1, 0)` مش `(1, 1)` ولا `(0, 0)`!"
      },
      whyEn: "Slides 16 & 18: For (1, 0), net₁ = 1(1) + 1(0) − 1.5 = −0.5 and net₂ = 1(1) + 1(0) − 0.5 = +0.5.",
      explanationAr: {
        questionExplain: "السؤال يختبر قدرتك على حساب المدخلات الصافية للطبقة المخفية في شبكة `XOR` المدربة (`Slides 16 & 18`) عند النمط `(x₁, x₂) = (1, 0)`.",
        summary: "عند `(x₁, x₂) = (1, 0)` يكون `net₁ = 1 + 0 − 1.5 = −0.5` و `net₂ = 1 + 0 − 0.5 = +0.5`، ما يجعل الخلية الأولى غير نشطة (`0`) والثانية نشطة (`1`) فينتج الخرج النهائي `1`.",
        details: [
          "للخلية المخفية الأولى `N1`: `net₁ = w₁₁ x₁ + w₁₂ x₂ + b₁ = 1(1) + 1(0) − 1.5 = −0.5 < 0`.",
          "للخلية المخفية الثانية `N2`: `net₂ = w₂₁ x₁ + w₂₂ x₂ + b₂ = 1(1) + 1(0) − 0.5 = +0.5 > 0`.",
          "بالتالي عند خلية الخرج `N3` (`w₃₁ = −2, w₃₂ = +1, b₃ = −0.5`): بافتراض دالة عتبة أو سيجمايد شديدة الانحدار (`a ≫ 1`، كما تفترض أوزان الكتاب المدرسي في `Slide 18`) بتاخد `z₁ ≈ 0, z₂ ≈ 1` فبيكون `net₃ = −2(0) + 1(1) − 0.5 = +0.5 > 0` → الفئة `1`، وهو المطلوب لأن `1 XOR 0 = 1`!"
        ],
        whyOthersWrong: "• الاختيار (B): غلط لأن `(+0.5, +1.5)` هي قيم `(net₁, net₂)` للنمط `(1, 1)` وليس `(1, 0)`.\n• الاختيار (C): غلط لأن `(−1.5, −0.5)` هي قيم `(net₁, net₂)` للنمط `(0, 0)` وليس `(1, 0)`.\n• الاختيار (D): غلط ناتج عن نسيان انحياز الخليتين `b₁ = −1.5` و `b₂ = −0.5` أو الخطأ في الجمع."
      }
    },
    {
      num: 10,
      questionEn: "Which of the following is NOT listed as a limitation of standard Backpropagation using Gradient Descent?",
      options: {
        A: "Very slow convergence",
        B: "Risk of overfitting if trained too long",
        C: "Inability to solve non-linear problems",
        D: "Convergence is not guaranteed and it can get stuck in local minima"
      },
      answer: "C",
      hintAr: {
        questionExplain: "السؤال بيسأل بصيغة النفي (`NOT a limitation`): أي واحدة من العبارات الأربعة «ليست» من عيوب `Backpropagation` المذكورة في `Slide 20`؟",
        conceptClue: "افتكر جدول المزايا والعيوب في `Slide 20`: العيوب الأربعة هي: بطء التقارب، خطر الـ `Overfitting` لو دربت كتير، عدم ضمان التقارب، والوقوع في الـ `Local Minima`. طب إيه كانت «ميزة» الـ `Backpropagation` الأساسية اللي بسببها أصلاً اتعلمناها بعد الـ `Perceptron`؟",
        watchOut: "اقرأ كلمة `NOT` في رأس السؤال كويس جداً! العجز عن حل المسائل اللاخطية ده عيب الـ `Single-Layer Perceptron` مش عيب الـ `MLP + Backpropagation`."
      },
      whyEn: "Slide 20 lists solving BOTH linear & non-linear problems as an ADVANTAGE of backpropagation, not a limitation.",
      explanationAr: {
        questionExplain: "السؤال بيختبر تمييزك بين مزايا وعيوب `Backpropagation` في `Slide 20` وعدم الخلط بين عيوب الطبقة الواحدة وعيوب الشبكة متعددة الطبقات.",
        summary: "العجز عن حل المسائل اللاخطية (`Inability to solve non-linear problems`) ليس من عيوب `Backpropagation`؛ بل على العكس، قدرتها على حل المسائل الخطية واللاخطية هي أهم «ميزة» لها في `Slide 20`!",
        details: [
          "مزايا `Backpropagation` (`Slide 20`): (1) تنفيذ بسيط نسبياً، (2) الطريقة القياسية بعد التمانينات وتعمل جيداً للمسائل الخطية واللاخطية (`Linear & non-linear problems`).",
          "عيوب `Backpropagation` الأربعة (`Slide 20`): (1) تقارب بطيء جداً، (2) خطر الـ `Overfitting` عند التدريب المفرط، (3) التقارب غير مضمون، (4) يمكن أن تعلق في قيعان محلية (`Local minima`) تعطي حلولاً دون المثالية.",
          "لذلك الخيار `(C)` هو الوحيد المخالف للحقيقة لأنه يصف عيب الـ `Single-Layer Perceptron` لا `Backpropagation`."
        ],
        whyOthersWrong: "• الاختيار (A): غلط لأن بطء التقارب هو أول عيب مذكور نصاً في `Slide 20`.\n• الاختيار (B): غلط لأن خطر الـ `Overfitting` مع التدريب الطويل مذكور نصاً في `Slide 20` بعلامات تعجب.\n• الاختيار (D): غلط لأن عدم ضمان التقارب والوقوع في `Local minima` هما العيبان الثالث والرابع في `Slide 20`."
      }
    },
    {
      num: 11,
      questionEn: "According to the Backpropagation Improvement History slide, which researcher(s) introduced Momentum (1986) and which introduced Input Normalization & Adaptive Learning Rates (1993)?",
      options: {
        A: "Srivastava et al. (2014) for Momentum; Saito & Nakano (2000) for Input Normalization",
        B: "Rumelhart et al. (1986) for Momentum; LeCun et al. (1993) for Input Normalization and Adaptive Learning Rates (also Smith, 1993)",
        C: "Stinchcombe & White (1990) for Momentum; Darken & Moody (1991) for Input Normalization",
        D: "McCulloch & Pitts (1943) for Momentum; Widrow & Hoff (1960) for Penalty Terms"
      },
      answer: "B",
      hintAr: {
        questionExplain: "السؤال بيختبر الخط الزمني لتطويرات الـ `Backpropagation` في `Slide 21`: مين الباحثين اللي قدموا الـ `Momentum (1986)`، ومين قدموا `Input Normalization` و `Adaptive Learning Rates (1993)`؟",
        conceptClue: "اربط كل تطوير بالباحث الأشهر له في السلايد: صاحب ورقة الـ `Backprop` والزخم سنة `1986` هو أحد مؤسسي خوارزمية الانتشار الخلفي الحديثة، أما صاحب تطبيع المدخلات ومعدل التعلم التكيفي سنة `1993` فهو نفس الباحث الشهير المرتبط بتطبيع المدخلات وقاعدة `1 / √(fan-in)` في بقية المحاضرة!",
        watchOut: "ما تلخبطش بين `Srivastava et al. (2014)` (صاحب الـ `Dropout` في `Slide 54`) وبين باحثي تطوير `Backprop` في `Slide 21`!"
      },
      whyEn: "Slide 21: Momentum (Rumelhart et al., 1986), Bounded Weights (Stinchcombe & White, 1990), Adaptive LR (Smith, 1993; LeCun et al., 1993), Normalizing Inputs (LeCun et al., 1993), Penalty Terms (Saito & Nakano, 2000).",
      explanationAr: {
        questionExplain: "السؤال بيختبر أسماء الباحثين والسنوات في شريحة تاريخ تحسينات الانتشار الخلفي (`Backpropagation Improvement History`, `Slide 21`).",
        summary: "الـ `Momentum` قدمه `Rumelhart et al. (1986)`، بينما تطبيع المدخلات ومعدل التعلم التكيفي قدمهما `LeCun et al. (1993)` (ومعه `Smith, 1993` في معدل التعلم التكيفي).",
        details: [
          "الخريطة التاريخية الكاملة من `Slide 21` للمراجعة السريعة:\n• `Momentum` ← `Rumelhart et al. (1986)`.\n• `Bounded Weights` ← `Stinchcombe & White (1990)`.",
          "• `Adaptive Learning Rates` ← `Smith (1993); LeCun et al. (1993)`.\n• `Normalizing Input Values` ← `LeCun et al. (1993)`.\n• `Penalty Terms` ← `Saito & Nakano (2000)`.",
          "ملاحظة ربط مع باقي المحاضرة: `Darken & Moody (1991)` خاص بمعادلة تناقص معدل التعلم في التعلم الفوري (`Slide 31`)، و `Srivastava et al. (2014)` خاص بالـ `Dropout` (`Slide 54`)."
        ],
        whyOthersWrong: "• الاختيار (A): غلط لأن `Srivastava et al. (2014)` قدموا `Dropout` و `Saito & Nakano (2000)` قدموا `Penalty Terms`.\n• الاختيار (C): غلط لأن `Stinchcombe & White (1990)` قدموا `Bounded Weights` و `Darken & Moody (1991)` قدموا جدول `η(t)` للتعلم الفوري.\n• الاختيار (D): غلط لأن `McCulloch & Pitts (1943)` نموذج الخلية الأول و `Widrow & Hoff (1960)` قاعدة `LMS/ADALINE`."
      }
    },
    {
      num: 12,
      questionEn: "Which of the following is NOT one of the four strategies presented for dealing with local minima in backpropagation?",
      options: {
        A: "Trying networks with different numbers of hidden layers and hidden nodes",
        B: "Repeating training with different random initial weights and picking the best generalization",
        C: "Training a committee (ensemble) of networks and averaging their outputs, or using momentum",
        D: "Initializing every weight in the network to the exact same value 0 so gradient descent always finds the global minimum"
      },
      answer: "D",
      hintAr: {
        questionExplain: "السؤال بيسأل عن استراتيجيات التعامل مع القيعان المحلية (`Local Minima`, `Slide 24`): أي اختيار من الأربعة «ليس» من الاستراتيجيات الأربعة الصحيحة؟",
        conceptClue: "راجع الأربع استراتيجيات في `Slide 24`: (1) تغيير عدد الطبقات والخلايا المخفية (يغير سطح الخطأ)، (2) تجربة أوزان مبدئية عشوائية مختلفة (نقاط بداية مختلفة)، (3) تدريب `Committee / Ensemble` وأخذ متوسط المخرجات، (4) استخدام الـ `Momentum`. قارنهم بالاختيارات هتلاقي اختيار واحد خطير وغلط علمياً تماماً!",
        watchOut: "تصفير كل الأوزان بنفس القيمة (`0`) عمره ما بيضمن الوصول للـ `Global Minimum`، بل بالعكس بيخلي كل الخلايا متطابقة ومتماثلة ويكسر التنوع في التعلم!"
      },
      whyEn: "Slide 24 lists 4 strategies: varying hidden layers/nodes, different random initial weights, committee/ensemble averaging, and momentum — never initializing all weights identically to zero.",
      explanationAr: {
        questionExplain: "السؤال بيختبر فهمك للاستراتيجيات الأربعة لمواجهة مشكلة `Local Minima` في `Slide 24` ورفض فكرة التهيئة الصفرية المتماثلة.",
        summary: "تهيئة جميع الأوزان بالقيمة الصفرية `0` ليست من استراتيجيات حل الـ `Local Minima` (بل خطأ فادح يسبب مشكلة التماثل `Symmetry` ويمنع الشبكة من التعلم)، بينما الاستراتيجيات الصحيحة هي تغيير المعمارية، وتجربة أوزان عشوائية مختلفة، واللجان (`Ensembles`)، والزخم (`Momentum`).",
        details: [
          "الاستراتيجية 1: تغيير عدد الطبقات المخفية وعدد الخلايا المخفية يغيّر هندسة سطح الخطأ (`Error surface`) نفسه.",
          "الاستراتيجية 2: إعادة التدريب بأوزان عشوائية ابتدائية مختلفة يعني البدء من نقاط مختلفة على سطح الخطأ ثم اختيار الشبكة ذات أفضل تعميم.",
          "الاستراتيجيتان 3 و 4: تدريب لجنة شبكات (`Committee / Ensemble`) وأخذ متوسط مخرجاتها، أو استخدام `Momentum` للمساعدة على تخطي القيعان المحلية الضحلة."
        ],
        whyOthersWrong: "• الاختيار (A): غلط لأن تغيير عدد الطبقات والعقد المخفية هو الاستراتيجية رقم `1` في `Slide 24`.\n• الاختيار (B): غلط لأن تجربة أوزان مبدئية عشوائية مختلفة هو الاستراتيجية رقم `2` في `Slide 24`.\n• الاختيار (C): غلط لأن `Committee/Ensemble` و `Momentum` هما الاستراتيجيتان رقم `3` و `4` في `Slide 24`."
      }
    },
    {
      num: 13,
      questionEn: "What is the Generalized Delta Rule (momentum update equation) and what are its three main advantages?",
      options: {
        A: "Δwᵢⱼ(t) = −η(∂E/∂wᵢⱼ) + α(wᵢⱼ(t) − wᵢⱼ(t−1)) with α > 0; speeds up convergence, gives some immunity to local minima, and smooths weight updates",
        B: "Δwᵢⱼ(t) = −η(∂E/∂wᵢⱼ) − α wᵢⱼ(t); forces all weights to zero and stops oscillations only when η = 0",
        C: "Δwᵢⱼ(t) = +η(∂E/∂wᵢⱼ) / α; guarantees reaching the global minimum in 1 epoch",
        D: "Δwᵢⱼ(t) = (wᵢⱼ(t) − μ) / σ; removes the need for any learning rate η"
      },
      answer: "A",
      hintAr: {
        questionExplain: "السؤال بيسأل عن معادلة قاعدة دلتا المعممة (`Generalized Delta Rule` / `Momentum`) في `Slides 26–27` ومزاياها الثلاث الرئيسية.",
        conceptClue: "افتكر إن فكرة الـ `Momentum` هي إضافة جزء (`α > 0`) من «التغير السابق في الوزن» `Δwᵢⱼ(t−1) = wᵢⱼ(t) − wᵢⱼ(t−1)` إلى خطوة الـ `Gradient Descent` العادية `−η(∂E/∂wᵢⱼ)`! وشوف إيه الثلاث مزايا اللي في `Slide 27`: تسريع التقارب + مناعة جزئية ضد `Local minima` + تنعيم وتقليل التذبذب.",
        watchOut: "ما تلخبطش بين معادلة `Momentum` (`+ α(w(t) − w(t−1))`) وبين معادلة `Weight Decay` (`− ηλw`)! الأولى بتضيف التغير السابق للوزن، والتانية بتطرح جزء من الوزن الحالي."
      },
      whyEn: "Slides 26–27: Δwᵢⱼ(t) = −η(∂E/∂wᵢⱼ) + α(wᵢⱼ(t) − wᵢⱼ(t−1)) (α > 0) speeds up convergence, provides some immunity to local minima, and smooths learning / avoids sudden direction changes.",
      explanationAr: {
        questionExplain: "السؤال بيختبر حفظك الدقيق لمعادلة الـ `Momentum` (المسماة `Generalized Delta Rule`) وفوائدها الثلاث المذكورة في `Slides 26–27`.",
        summary: "معادلة `Generalized Delta Rule` هي `Δwᵢⱼ(t) = −η(∂E/∂wᵢⱼ) + α(wᵢⱼ(t) − wᵢⱼ(t−1))` حيث `α > 0`، ومزاياها الثلاث هي: تسريع التقارب، إعطاء مناعة جزئية ضد الـ `Local Minima`، وتنعيم عملية التعلم بمنع التغيرات المفاجئة في اتجاه التحديث.",
        details: [
          "لماذا نحتاجها (`Slide 25`)؟ لأن القاعدة العادية `w(t+1) = w(t) − η(∂E/∂w)` تكون بطيئة جداً مع `η` الصغير، وتتذبذب بعنف وتفقد الاستقرار مع `η` الكبير.",
          "الحد `+ α(wᵢⱼ(t) − wᵢⱼ(t−1))` يعمل كقصور ذاتي فيزيائي: يجمع الزخم عندما تكون التدرجات متفقة الاتجاه (تسريع)، ويلغي جزءاً من التذبذب عندما تتعاكس الاتجاهات (استقرار).",
          "عملياً على مشكلة `XOR` (`Slide 28`): إضافة `Momentum` خفّضت عدد دورات التدريب من `224 Epoch` إلى `126 Epoch` فقط!"
        ],
        whyOthersWrong: "• الاختيار (B): غلط لأن طرح `α wᵢⱼ(t)` يشبه `Weight Decay` وليس `Momentum`، والـ `Momentum` لا يجبر الأوزان على الصفر.\n• الاختيار (C): غلط لأن علامة `+η(∂E/∂w)` تمشي عكس النزول (صعود نحو زيادة الخطأ!)، ولا يوجد خوارزمية تضمن القاع العالمي في `1 epoch`.\n• الاختيار (D): غلط لأن `(w − μ)/σ` هي معادلة `Standardization` وليست قاعدة تحديث `Momentum`."
      }
    },
    {
      num: 14,
      questionEn: "Regarding adaptive learning rate rules across layers and neurons (including LeCun 1993), which statement is TRUE?",
      options: {
        A: "The last layer should get a LARGER learning rate than front layers, and neurons with more inputs should get a LARGER η",
        B: "LeCun (1993) suggested η should be directly proportional to the square of the number of inputs",
        C: "The last layer should get a SMALLER η than front layers (due to larger local gradients), and LeCun (1993) proposed η inversely proportional to √(number of synaptic connections)",
        D: "All neurons must share the exact same constant η regardless of layer depth or fan-in"
      },
      answer: "C",
      hintAr: {
        questionExplain: "السؤال بيسأل عن قواعد ضبط معدل التعلم التكيفي `η` حسب عمق الطبقة وعدد المدخلات للخلية (وقاعدة `LeCun 1993`) المذكورة في `Slide 29`.",
        conceptClue: "فكّر في السبب المنطقي اللي ذكره السلايد: (1) الطبقة الأخيرة عندها تدرجات محلية `Local gradients` «أكبر» من الطبقات الأمامية، فلو عايزين كل الخلايا تتعلم بنفس السرعة، ندي الطبقة الأخيرة `η` أصغر ولا أكبر؟ (2) الخلية اللي داخلها مدخلات كتير (`Fan-in` عالي) مجموعها وتأثيرها أكبر، فقاعدة `LeCun (1993)` قالت إن `η` يتناسب «عكسياً» مع إيه؟",
        watchOut: "الفخ الأشهر هو عكس التناسب! `η` «أصغر» للطبقة الأخيرة، و«أصغر» للخلية ذات المدخلات الكثيرة، وعكسياً مع الجذر التربيعي (`1 / √N`) مش طردياً مع المربع!"
      },
      whyEn: "Slide 29: Last layers have larger local gradients → assign smaller η than front layers; neurons with many inputs get smaller η; LeCun (1993): η ∝ 1 / √(synaptic connections).",
      explanationAr: {
        questionExplain: "السؤال بيختبر البنود الأربعة الأولى من طرق التحكم التكيفي في معدل التعلم (`Slide 29`)، وخصوصاً علاقة عمق الطبقة وعلاقة `LeCun (1993)` بعدد الوصلات التشابكية.",
        summary: "لكي تتعلم جميع الخلايا بمعدل متوازن، تُعطى الطبقات الأخيرة `η` أصغر من الطبقات الأمامية (لأن تدرجاتها المحلية أكبر)، وتُعطى الخلية ذات المدخلات الكثيرة `η` أصغر، حيث اقترح `LeCun (1993)` أن يتناسب `η` عكسياً مع الجذر التربيعي لعدد الوصلات التشابكية الداخلة للخلية (`η ∝ 1 / √(fan-in)`).",
        details: [
          "القاعدة 2 (`Slide 29`): في `MLP`، الطبقة الأخيرة عادة تدرجاتها المحلية أكبر من الطبقات الأمامية (التي تضعف تدرجاتها بالرجوع للخلف)، لذا نعوض ذلك بإعطاء `η` أصغر في الطبقات الأخيرة وأكبر في الأمامية.",
          "القاعدة 3 (`Slide 29`): الخلايا التي تستقبل عدداً كبيراً من المدخلات (`Many inputs`) يجب أن تأخذ `η` أصغر من الخلايا ذات المدخلات القليلة.",
          "القاعدة 4 (`LeCun, 1993`): صياغة كمية دقيقة للقاعدة 3، حيث `η ∝ 1 / √(number of synaptic connections)`."
        ],
        whyOthersWrong: "• الاختيار (A): غلط لأنه عكس القاعدتين معاً — الصحيح هو `η` أصغر للطبقة الأخيرة وأصغر للخلايا كثيرة المدخلات.\n• الاختيار (B): غلط لأن قاعدة `LeCun` تناسب عكسي مع الجذر التربيعي (`1 / √N`) لا طردي مع المربع (`N²`).\n• الاختيار (D): غلط لأن الهدف في `Slide 29` هو أن تتعلم الخلايا بنفس السرعة (`Learn at the same rate`) وذلك «بتكييف» وتنويع `η` لا بتثبيته على رقم واحد لكل الطبقات."
      }
    },
    {
      num: 15,
      questionEn: "In per-weight adaptive learning rate control based on the sign of the gradient (Slide 30), how is a weight's learning rate η updated across consecutive iterations?",
      options: {
        A: "If the gradient sign stays the same, decrease η; if the sign flips, increase η",
        B: "If the gradient keeps the same sign, increase η (steady descent); if the sign changes, decrease η (overshooting/oscillation)",
        C: "Always set η = 0 whenever the gradient is negative",
        D: "Increase η exponentially on every iteration regardless of gradient sign"
      },
      answer: "B",
      hintAr: {
        questionExplain: "السؤال بيسأل عن الطريقة الخامسة للتحكم التكيفي في معدل التعلم (`Slide 30`): تعديل `η` لكل وزن بناءً على «إشارة الـ `Gradient`» في التكرارات المتتالية.",
        conceptClue: "تخيّل نفسك نازل وادي خطوة خطوة: لو الخطوة اللي فاتت والخطوة دي ماشيين في «نفس الاتجاه» (نفس إشارة الميل)، يبقى إنت لسه ماشي بثبات ناحية القاع فتقدر تسرّع وتكبر خطوتك! أما لو الاتجاه «انقلب» (الإشارة اتغيرت من موجب لسالب أو العكس)، يبقى خطوتك كانت كبيرة زيادة عن اللزوم فعدّيت القاع وعمال تتذبذب — ساعتها لازم تعمل إيه في `η`؟",
        watchOut: "ما تعكسش الحالتين! نفس الإشارة = ثبات نحو الهدف = زوّد `η`؛ تغير الإشارة = تجاوز وتذبذب (`Overshooting`) = قلّل `η`."
      },
      whyEn: "Slide 30: Same consecutive gradient sign → moving steadily toward minimum → increase η; sign flip → overshooting/oscillating → decrease η.",
      explanationAr: {
        questionExplain: "السؤال بيختبر فهمك لقاعدة تعديل معدل التعلم لكل وزن اعتماداً على إشارة تدرج دالة الخطأ (`Slide 30`).",
        summary: "إذا حافظ التدرج على نفس الإشارة في تكرارات متتالية فإن الوزن يتحرك بثبات نحو القاع فنزيد `η`؛ وإذا تغيرت الإشارة بين تكرارين متتاليين فإن الوزن يتجاوز القاع ويتذبذب فنقلل `η`.",
        details: [
          "حالة ثبات الإشارة (`+` ثم `+`، أو `−` ثم `−`): تعني أننا على منحدر تدريجي ولم نصل للقاع بعد، لذا زيادة `η` تسرّع التقدم (`Speeds up progress on gradual slopes`).",
          "حالة انقلاب الإشارة (`+` ثم `−`، أو `−` ثم `+`): تعني أن الخطوة قفزت فوق القاع إلى الجانب المقابل (`Overshooting / Oscillating`)، لذا تقليل `η` يكبح التذبذب (`Damps oscillations`).",
          "النتيجة العملية (`Slide 32`): استخدام التحكم التكيفي في `η` خفّض تدريب `XOR` من `224 Epoch` إلى `103 Epoch` فقط!"
        ],
        whyOthersWrong: "• الاختيار (A): غلط لأنه عكس القاعدة بالظبط — تقليل `η` عند ثبات الإشارة يبطئ التدريب، وزيادته عند انقلاب الإشارة يفاقم التذبذب والانفجار.\n• الاختيار (C): غلط لأن التدرج السالب أمر طبيعي جداً (يعني زيادة الوزن تقلل الخطأ) ولا نوقف التعلم بسببه.\n• الاختيار (D): غلط لأن زيادة `η` عشوائياً بدون مراقبة الإشارة تؤدي فوراً لعدم الاستقرار والتذبذب."
      }
    },
    {
      num: 16,
      questionEn: "Which formula is the Darken & Moody (1991) adaptive learning rate schedule for on-line learning, and how many epochs did XOR take when combining BOTH Adaptive LR and Momentum?",
      options: {
        A: "η(t) = (t + τ) · η₀;  XOR took 224 epochs",
        B: "η(t) = η₀ · exp(+t);  XOR took 126 epochs",
        C: "η(t) = (t / τ) · η₀;  XOR took 103 epochs",
        D: "η(t) = (τ / (t + τ)) · η₀;  XOR took 85 epochs"
      },
      answer: "D",
      hintAr: {
        questionExplain: "سؤال مزدوج من `Slides 31 & 33`: المطلوب (1) معادلة `Darken & Moody (1991)` لتعديل معدل التعلم مع الزمن `t` في التعلم الفوري (`On-line learning`)، و (2) عدد الـ `Epochs` لمسألة `XOR` لما دمجنا الـ `Adaptive LR` مع الـ `Momentum` معاً.",
        conceptClue: "اختبر المعادلة عند `t = 0` وعند `t → ∞`! في بداية التدريب (`t = 0`) المفروض `η(0)` يساوي القيمة الابتدائية `η₀`، ومع مرور التكرارات (`t` بيكبر) المفروض معدل التعلم «يقل» تدريجياً تجاه الصفر (مش يكبر!). أي كسر فيه `t` في المقام ويحقق الشرطين دول؟ وكمان افتكر أصغر رقم في جدول `XOR`: `224 → 126 → 103 → ؟`.",
        watchOut: "فخ الكسر المقلوب! لو `t` في البسط (`t / τ`) فمعدل التعلم هيبقى `0` في البداية ويكبر للانهاية وده عكس المطلوب! لازم `τ` تكون في البسط و `(t + τ)` في المقام."
      },
      whyEn: "Slides 31 & 33: Darken & Moody (1991) schedule is η(t) = (τ / (t + τ)) · η₀; combining Adaptive LR + Momentum reduced XOR training to 85 epochs.",
      explanationAr: {
        questionExplain: "السؤال بيختبر قانون `Darken & Moody (1991)` في `Slide 31` وأفضل نتيجة تدريب على `XOR` في `Slide 33`.",
        summary: "معادلة `Darken & Moody (1991)` للتعلم الفوري هي `η(t) = (τ / (t + τ)) · η₀`، وعند دمج معدل التعلم التكيفي مع الزخم انخفض تدريب `XOR` إلى `85 Epoch` فقط.",
        details: [
          "تحقق من سلوك المعادلة: عند `t = 0` يكون `η(0) = (τ / τ) η₀ = η₀`؛ وعندما `t = τ` يصبح `η(τ) = 0.5 η₀`؛ وكلما كبر `t` يتناقص `η(t)` بسلاسة، وهو مهم في `On-line learning` أكثر من `Batch learning` (`Slide 31`).",
          "تدرج أرقام `XOR` الأربعة في السلايدات (مهمة جداً للامتحان):\n• `Standard BP` (`Slide 17`): `224 Epochs`.\n• `+ Momentum` (`Slide 28`): `126 Epochs`.",
          "• `+ Adaptive LR` (`Slide 32`): `103 Epochs`.\n• `+ Adaptive LR & Momentum` (`Slide 33`): `85 Epochs` — أسرع نتيجة بفارق كبير!"
        ],
        whyOthersWrong: "• الاختيار (A): غلط لأن `(t + τ) η₀` بيزود معدل التعلم إلى ما لا نهاية، و `224` عدد دورات `Standard BP`.\n• الاختيار (B): غلط لأن `exp(+t)` بينفجر أسيّاً، و `126` عدد دورات `Momentum` وحده.\n• الاختيار (C): غلط لأن `(t/τ) η₀` يبدأ من الصفر ويكبر مع الزمن، و `103` عدد دورات `Adaptive LR` وحده."
      }
    },
    {
      num: 17,
      questionEn: "What are the TWO main reasons we preprocess input data before feeding it into a neural network, and how do we address the Curse of Dimensionality?",
      options: {
        A: "(1) Curse of Dimensionality (data needed grows exponentially with dimension → solve via component reduction such as PCA), and (2) inputs with different orders of magnitude (e.g., Pressure, Temperature → normalize)",
        B: "(1) To make all features have huge ranges like [−10⁶, +10⁶], and (2) to intentionally increase the number of redundant input dimensions",
        C: "(1) To replace backpropagation with hard-limit perceptrons, and (2) to eliminate the need for a test set",
        D: "(1) Curse of Dimensionality (data needed decreases with dimension), and (2) to ensure activation functions always stay saturated"
      },
      answer: "A",
      hintAr: {
        questionExplain: "السؤال بيسأل عن السببين الرئيسيين لضرورة المعالجة المسبقة للبيانات (`Why Preprocessing?`, `Slides 35–36`) وكيفية حل مشكلة «لعنة الأبعاد» (`Curse of Dimensionality`).",
        conceptClue: "تذكّر شريحتي `35` و `36`: المشكلة الأولى إن عدد أمثلة التدريب المطلوبة بيكبر «أسيّاً» مع زيادة أبعاد المدخلات (وبنحلها بتقليل الأبعاد زي `PCA`)، والمشكلة التانية إن المدخلات زي الضغط ودرجة الحرارة لها مقاسات مختلفة جداً فلازم نطبّعها (`Normalize`) عشان تأثر بالتساوي و `Gradient Descent` يشتغل أسرع!",
        watchOut: "اقرأ بدقة: في لعنة الأبعاد البيانات المطلوبة بتزيد «أسيّاً» مش بتقل، والهدف من التطبيع هو إبعاد الخلايا عن التشبع مش إدخالها في التشبع!"
      },
      whyEn: "Slides 35–36: (1) Curse of Dimensionality (training data needed grows exponentially with input dimension → solved by component reduction like PCA); (2) inputs have different orders of magnitude (e.g., Pressure, Temperature) → normalize for equal impact & faster optimization.",
      explanationAr: {
        questionExplain: "السؤال بيختبر فهمك لدوافع وطرق المعالجة المسبقة (`Preprocessing`, `Slides 35–36`) قبل تدريب الشبكة العصبية.",
        summary: "نحتاج الـ `Preprocessing` لسببين: (1) لعنة الأبعاد (`Curse of Dimensionality`) حيث تنمو البيانات المطلوبة أسيّاً مع الأبعاد ونعالجها بتقليل المركبات مثل `PCA`، و (2) اختلاف مقاسات المدخلات (كالضغط والحرارة) ونعالجه بالتطبيع (`Normalization`).",
        details: [
          "لعنة الأبعاد (`Slide 35`): مع زيادة عدد الأبعاد ومحدودية البيانات المتاحة عملياً، يصبح التمثيل ضعيفاً؛ والحل في `Slide 36` هو `Component Reduction` لبناء متغيرات دخل أقل تحافظ على أكبر قدر من معلومات التوزيع (مثل `PCA`).",
          "اختلاف المقاييس (`Slides 35 & 38`): إذا كان الضغط بالألوف والحرارة بالعشرات، فالمتغير ذو الأرقام الضخمة يهيمن على دالة التكلفة ويبطئ `Gradient Descent`؛ والتطبيع يعطي كل المداخل تأثيراً متكافئاً ويسرّع التقارب.",
          "توصية `LeCun et al. (1993)` (`Slide 37`): جعل المتوسط قريباً من الصفر (`Zero-centered`) وتحجيم القيم في `(−1, +1)` أو `(0, +1)` للعمل في المنطقة عالية الحساسية لدوال التنشيط."
        ],
        whyOthersWrong: "• الاختيار (B): غلط لأنه عكس الهدفين تماماً — نحن نُصغّر المقاييس ونقلل الأبعاد الزائدة لا العكس.\n• الاختيار (C): غلط لأن المعالجة المسبقة لا تلغي `Backpropagation` ولا تلغي مجموعة الاختبار.\n• الاختيار (D): غلط لأن البيانات المطلوبة تزداد أسيّاً مع الأبعاد، والتطبيع يبعد الخلايا عن مناطق التشبع لا يبقيها فيها."
      }
    },
    {
      num: 18,
      questionEn: "A numeric feature has xₘᵢₙ = 10, xₘₐₓ = 30, mean μ = 20, and standard deviation σ = 5. For a data point x = 25, what are its Min-Max [0, 1] rescaled value and its Standardization (z-score) value?",
      options: {
        A: "Min-Max = 0.25;  z-score = −1.0",
        B: "Min-Max = 1.25;  z-score = +5.0",
        C: "Min-Max = 0.75;  z-score = +1.0",
        D: "Min-Max = 0.50;  z-score = +0.5"
      },
      answer: "C",
      hintAr: {
        questionExplain: "مسألة حسابية مباشرة على طريقتي التطبيع الشائعتين في `Slide 39`: معطى `xₘᵢₙ = 10` و `xₘₐₓ = 30` والمتوسط `μ = 20` والانحراف المعياري `σ = 5`، لقيمة `x = 25` مطلوب حساب الناتج بـ `Min-Max [0, 1]` وبـ `Standardization (z-score)`.",
        conceptClue: "طبّق القانونين من `Slide 39` مباشرة:\n1) `Min-Max`: `(x − xₘᵢₙ) / (xₘₐₓ − xₘᵢₙ)` — اطرح `10` من `25` واقسم على الفرق `30 − 10`.\n2) `z-score`: `(x − μ) / σ` — اطرح المتوسط `20` من `25` واقسم على `5`!",
        watchOut: "اتأكد إنك بتطرح `xₘᵢₙ` (مش `xₘₐₓ`) في الـ `Min-Max`، وتقسم على `σ` (مش تسيب الفرق `x − μ` زي ما هو) في الـ `z-score`!"
      },
      whyEn: "Slide 39: Min-Max = (25 − 10)/(30 − 10) = 15/20 = 0.75; Standardization (z-score) = (25 − 20)/5 = 5/5 = +1.0.",
      explanationAr: {
        questionExplain: "السؤال تطبيق عددي مباشر على قانوني التطبيع في `Slide 39`: إعادة التحجيم `[0, 1]` (`Min-Max`) والتقييس (`Standardization / z-score`).",
        summary: "بقانون `Min-Max` نحصل على `(25 − 10) / (30 − 10) = 0.75`، وبقانون التقييس (`z-score`) نحصل على `(25 − 20) / 5 = +1.0`.",
        details: [
          "الطريقة الأولى — `Min-Max Rescaling` إلى `[0, 1]`:\n`x(new) = (x − xₘᵢₙ) / (xₘₐₓ − xₘᵢₙ) = (25 − 10) / (30 − 10) = 15 / 20 = 0.75` (وفعلاً `25` تقع عند ثلاثة أرباع المسافة بين `10` و `30`!).",
          "الطريقة الثانية — `Standardization (z-score)` لمتوسط `0` وتباين `1`:\n`x(new) = (x − μ) / σ = (25 − 20) / 5 = 5 / 5 = +1.0` (يعني النقطة أعلى من المتوسط بمقدار انحراف معياري واحد).",
          "تذكّر أن ناتج `Min-Max` لأي قيمة داخل المدى `[xₘᵢₙ, xₘₐₓ]` يجب أن يكون محصوراً دائماً في `[0, 1]`."
        ],
        whyOthersWrong: "• الاختيار (A): غلط لأن `0.25` و `−1.0` هما ناتجا `x = 15` (أقل من المتوسط بـ `5`) وليس `x = 25`.\n• الاختيار (B): غلط لأن `1.25` خارج المدى `[0, 1]` أصلاً، و `+5.0` هو `x − μ` بدون القسمة على `σ`.\n• الاختيار (D): غلط لأن `0.50` تناظر منتصف المدى `x = 20` وليس `25`."
      }
    },
    {
      num: 19,
      questionEn: "What is Internal Covariate Shift, where is Batch Normalization (BN) applied, and what is a key constraint on batch size for BN?",
      options: {
        A: "Shifting of test labels; BN is applied only to raw input files; BN works best with batch size = 1",
        B: "Constant shifting of each layer's input distribution during training as earlier layers update; BN is applied BETWEEN network layers normalizing each scalar feature to mean 0 & variance 1 per mini-batch; BN CANNOT be applied on a very small batch",
        C: "Overfitting caused by too much training data; BN deletes half of the neurons randomly; BN requires no mini-batches",
        D: "A hardware memory error; BN replaces sigmoid with step functions; BN only works on single-layer perceptrons"
      },
      answer: "B",
      hintAr: {
        questionExplain: "السؤال بيختبر فهمك لثلاث نقاط أساسية عن `Batch Normalization` (`Slides 40–42`): ما هو `Internal Covariate Shift`؟ أين تُطبّق `BN`؟ وما القيد المهم على حجم الـ `Batch`؟",
        conceptClue: "افتكر صورة `Slide 40`: كل طبقة `k` بتستقبل مدخلات توزيعها عمّال يتغير مع كل تكرار لأن الطبقات اللي قبلها بتتعدل، وده بيبطئ التدريب! وعشان كده `BN` بتتعمل «بين الطبقات» مش على البيانات الخام فقط، وتحسب `μ` و `σ` للـ `Mini-batch` — طب لو الـ `Batch` صغير جداً إيه المشكلة اللي نبه عليها `Slide 42`؟",
        watchOut: "فخ حجم الـ `Batch`! الملحوظة الصريحة في `Slide 42` هي أن `Batch Normalization` لا يمكن تطبيقه على `Small batch` (`Batch size = 1` مثلاً هيدي تباين صفر ومش هيعبر عن التوزيع)!"
      },
      whyEn: "Slides 40–42: Internal covariate shift is the constantly shifting input distribution to layer k during training; BN operates between layers per mini-batch (mean 0, var 1); BN cannot be applied on a small batch.",
      explanationAr: {
        questionExplain: "السؤال يجمع المفاهيم الأساسية في `Slides 40–42`: مشكلة إزاحة التغاير الداخلي (`Internal Covariate Shift`)، مكان عمل `Batch Normalization`، والقيد المتعلق بحجم الدفعة (`Batch Size`).",
        summary: "`Internal Covariate Shift` هو التغير المستمر في توزيع مدخلات كل طبقة `k` أثناء التدريب بسبب تحديث الطبقات السابقة؛ وتُطبّق `BN` بين طبقات الشبكة لتطبيع كل خاصية في الـ `Mini-batch` إلى متوسط `0` وتباين `1`، ولا يمكن تطبيقها على `Small batch`.",
        details: [
          "لماذا يبطئ `Internal Covariate Shift` التدريب (`Slide 40`)؟ لأن الطبقة `k` تُجبر في كل تكرار على إعادة التكيف مع توزيع مدخلات جديد، مما يطيل زمن التقارب.",
          "الفرق بين تطبيع المدخلات و `BN` (`Slide 41`): التطبيع العادي يتم على البيانات الخام فقط، بينما `Batch Norm` يُجرى «بين طبقات الشبكة» لتثبيت توزيع مدخلات الطبقات المخفية طوال التدريب.",
          "القيد المهم (`Slide 42`): لأن `μ = (1/m) Σ zᵢ` و `σ = √((1/m) Σ(zᵢ − μ)²)` يعتمدان على عينات الـ `Mini-batch`، فلا يمكن تطبيق `BN` على دفعة صغيرة جداً (`Small batch`) لأن التقديرات تصبح غير دقيقة."
        ],
        whyOthersWrong: "• الاختيار (A): غلط من ثلاث جهات: `Internal Covariate Shift` يخص مدخلات الطبقات الداخلية لا تسميات الاختبار، و `BN` بين الطبقات لا على الملفات الخام فقط، ولا يعمل مع `batch size = 1`.\n• الاختيار (C): غلط لأن حذف نصف الخلايا عشوائياً هو `Dropout` وليس `BN`.\n• الاختيار (D): غلط لأن `BN` تقنية رياضية لتدريب الشبكات العميقة وليست خطأ ذاكرة ولا تستبدل `Sigmoid` بـ `Step`."
      }
    },
    {
      num: 20,
      questionEn: "Why does Batch Normalization add an extra learnable scale-and-shift layer (y = γ x̂ + β), and what are its practical benefits in deep networks?",
      options: {
        A: "It forces all outputs to remain strictly 0 forever, eliminating the need for activation functions",
        B: "It increases internal covariate shift to make the model memorize training examples faster",
        C: "It only works with ReLU and forbids using sigmoid in deep networks",
        D: "It lets the gradient 'see' the normalization and adjust scale/shift if needed; practically it reduces training time, lowers demand for Dropout/L2, and enables training deep nets even with saturating nonlinearities like sigmoid"
      },
      answer: "D",
      hintAr: {
        questionExplain: "السؤال بيسأل عن نقطتين مهمتين في `Slides 43–44`: ليه `Batch Normalization` بتضيف طبقة إضافية (`Scale & Shift`: `y = γ x̂ + β`)؟ وإيه الفوائد العملية الثلاث لـ `BN` في الشبكات العميقة؟",
        conceptClue: "افتكر نص `Slide 43`: أضفنا الطبقة الجديدة عشان «الـ `Gradient` يقدر يشوف التطبيع ويعمل تعديلات لو احتاج»! وافتكر الفوائد الثلاث في `Slide 44`: (1) تسريع التدريب وتقليل `Vanishing/Exploding gradients`، (2) تقليل الحاجة لـ `Dropout` و `L2`، (3) السماح بتدريب الشبكات العميقة حتى بدوال مشبعة زي `Sigmoid` لأنها بتمنعها تعلق في الأطراف المشبعة!",
        watchOut: "فخ شائع في الامتحانات: الطلبة أحياناً تفتكر إن `BN` بتشتغل مع `ReLU` بس وبتمنع `Sigmoid` — العكس تماماً! راجع الفائدة التالتة في `Slide 44` عن علاقة `BN` بالدوال المشبعة (`Saturating nonlinearities`)."
      },
      whyEn: "Slides 43–44: The extra layer lets the gradient 'see' the normalization and adjust; benefits are faster training / trainable very deep nets, less demand for Dropout/L2, and enabling saturating nonlinearities like sigmoid.",
      explanationAr: {
        questionExplain: "السؤال بيختبر فهمك لهدف طبقة الـ `Scale & Shift` الإضافية في `Slide 43` والفوائد العملية الثلاث لـ `Batch Normalization` في `Slide 44`.",
        summary: "الطبقة الإضافية (`y = γ x̂ + β`) تسمح للـ `Gradient` بـ «رؤية» التطبيع وتعديل المقياس والإزاحة عند الحاجة؛ ومن فوائد `BN` العملية: تقليل زمن التدريب، وتقليل الحاجة لـ `Dropout` و `L2`، وتمكين التدريب بدوال مشبعة مثل `Sigmoid` في الشبكات العميقة.",
        details: [
          "فائدة `Slide 43`: بدون `γ` و `β` قد يقيّد التطبيع الصارم (متوسط `0` وتباين `1`) قدرة الطبقة التعبيرية؛ وبإضافتهما يتعلم الـ `Backpropagation` القيم المثلى للمقياس والإزاحة.",
          "فائدتا `Slide 44` الأوليان: تقليل زمن التدريب بشكل كبير (بسبب تقليل `Covariate Shift` وتقليل `Vanishing/Exploding gradients`) مما يجعل الشبكات العميقة جداً قابلة للتدريب، مع تقليل الاعتماد الثقيل على `Dropout` و `L2`.",
          "الفائدة الثالثة في `Slide 44` (مهمة للامتحان): تمكين التدريب باستخدام دوال لا خطية مشبعة (`Saturating nonlinearities`) مثل `Sigmoid` في الشبكات العميقة لأن التطبيع يمنع القيم من التطرف في مناطق التشبع حيث المشتقة تقترب من الصفر."
        ],
        whyOthersWrong: "• الاختيار (A): غلط لأن `BN` لا تثبّت الخرج عند الصفر ولا تلغي دوال التنشيط.\n• الاختيار (B): غلط لأن `BN` «يقلل» `Internal Covariate Shift` ويحسّن التعميم ولا يزيد الحفظ الأعمى.\n• الاختيار (C): غلط لأنه عكس الميزة الثالثة في `Slide 44` — فـ `BN` يمكّن بالفعل التدريب مع `Sigmoid` في الشبكات العميقة."
      }
    },
    {
      num: 21,
      questionEn: "Which statement correctly defines Regularization, Underfitting, and Overfitting?",
      options: {
        A: "Regularization modifies a learning algorithm to reduce generalization error (not training error); Underfitting is inability to get low enough training error; Overfitting is too large a gap between training and test error",
        B: "Regularization always reduces training error to 0%; Underfitting is a large train–test gap; Overfitting is high error on the training set",
        C: "Regularization adds more hidden layers until training error reaches zero; Underfitting and Overfitting mean the exact same thing",
        D: "Regularization modifies only the test labels; Underfitting occurs only when validation error is zero"
      },
      answer: "A",
      hintAr: {
        questionExplain: "السؤال بيختبر التعريفات الدقيقة لثلاثة مصطلحات محورية من `Slides 46–48`: التنظيم (`Regularization`)، نقص الملاءمة (`Underfitting`)، وفرط الملاءمة (`Overfitting`).",
        conceptClue: "ركّز على الكلمتين المفتاحيتين في كل تعريف: (1) `Regularization` هدفه تقليل خطأ «التعميم» مش خطأ التدريب! (2) `Underfitting` معناه الشبكة مش قادرة حتى تقلل خطأ «التدريب»! (3) `Overfitting` معناه خطأ التدريب صغير بس «الفجوة» بين خطأ التدريب وخطأ الاختبار كبيرة جداً!",
        watchOut: "فخ شائع: `Regularization` غالباً بيخلي خطأ التدريب «يزيد شوية» مش ينزل لصفر، لأن هدفه الحقيقي هو تقليل خطأ الاختبار/التعميم (`Generalization Error`)!"
      },
      whyEn: "Slides 46–48: Regularization reduces generalization error (not training error); underfitting = inability to get low enough training error; overfitting = gap between training and test error is too large.",
      explanationAr: {
        questionExplain: "السؤال بيختبر حفظك وفهمك للتعريفات الأساسية في بداية الجزء الخامس (`Slides 46–48`).",
        summary: "الـ `Regularization` هو أي تعديل يهدف لتقليل خطأ التعميم لا خطأ التدريب؛ و `Underfitting` هو العجز عن خفض خطأ التدريب؛ و `Overfitting` هو اتساع الفجوة بين خطأ التدريب وخطأ الاختبار.",
        details: [
          "تعريف `Regularization` (`Slide 46`): `Any modification we make to a learning algorithm that is intended to reduce its generalization error but not its training error`.",
          "هدفا أداء الـ `ML` (`Slide 47`): (1) جعل خطأ التدريب صغيراً، (2) جعل الفجوة بين خطأ التدريب وخطأ الاختبار صغيرة.",
          "تشخيص المشكلتين (`Slides 47–48`): الفشل في الهدف الأول = `Underfitting`؛ والفشل في الهدف الثاني (ممتاز على التدريب وضعيف على البيانات غير المرئية) = `Overfitting / Overtraining`."
        ],
        whyOthersWrong: "• الاختيار (B): غلط لأنه عكس الثلاث تعريفات كلها (`Regularization` يستهدف التعميم لا تصفير التدريب، وعكس `Underfitting` مع `Overfitting`).\n• الاختيار (C): غلط لأن إضافة طبقات حتى تصفير خطأ التدريب يسبب `Overfitting` لا `Regularization`، والمصطلحان متضادان.\n• الاختيار (D): غلط لأننا لا نعدل تسميات الاختبار أبداً، و `Underfitting` يعني خطأ تدريبياً عالياً لا خطأ تحقق صفرياً."
      }
    },
    {
      num: 22,
      questionEn: "When implementing Cross-Validation and Early Stopping (Slides 49–50), what percentage of the training set is typically used for the validation subset, and why is Early Stopping considered the most powerful stopping criterion?",
      options: {
        A: "50% to 80% of the test set; because it minimizes training error to exactly zero",
        B: "1% to 2% of the training set; because it trains faster than gradient descent without storing weights",
        C: "10% to 20% of the training set (disjoint from the training subset); because it stores the weights achieving minimum validation error and stops right at the point of best generalization",
        D: "100% of the training set reused identically; because it never needs periodic evaluation"
      },
      answer: "C",
      hintAr: {
        questionExplain: "السؤال بيسأل عن تفاصيل تنفيذ التحقق المتقاطع والإيقاف المبكر (`Cross-Validation & Early Stopping`, `Slides 49–50`): كام في المية من مجموعة التدريب بنخصصها للـ `Validation Subset`؟ وليه يعتبر أقوى معيار توقف؟",
        conceptClue: "افتكر التقسيم في `Slide 49`: أولاً نقسم البيانات كلها لـ `Training` و `Test`، ثم نقسم الـ `Training` لجزأين منفصلين (`Disjoint`): جزء تدريب وجزء تحقق نسبته شريحة صغيرة ومحددة من مجموعة التدريب (مش أغلبها ولا `1%` فقط!). وفي `Slide 50` ليه هو أقوى معيار توقف؟ لأنه بيراقب خطأ التحقق ويسجل الأوزان اللي بتحقق أقل خطأ تحقق — يعني بيقف عند لحظة إيه بالظبط؟",
        watchOut: "انتبه: الـ `Validation Subset` بيتاخد من «مجموعة التدريب» (ومنفصل تماماً عن جزء التدريب)، مش من مجموعة الاختبار (`Test Set`) ومش نسخة مكررة من التدريب!"
      },
      whyEn: "Slides 49–50: Validation subset is 10% to 20% of the training set (disjoint); Early Stopping stores the weights giving minimum validation error and stops at the point of best generalization.",
      explanationAr: {
        questionExplain: "السؤال بيختبر النسبة الرقمية والآلية العملية وأفضلية تقنية `Cross-Validation / Early Stopping` كما وردت في `Slides 49–50`.",
        summary: "تُقتطع مجموعة التحقق (`Validation Subset`) بنسبة `10%` إلى `20%` من مجموعة التدريب بشكل منفصل عن جزء التدريب، ويُعد الإيقاف المبكر أقوى معيار توقف لأنه يخزّن الأوزان صاحبة أقل خطأ تحقق ويوقف التدريب عند نقطة أفضل تعميم (`Best Generalization`).",
        details: [
          "التقسيم الطبقي للبيانات (`Slide 49`): البيانات الكلية ← `Training Set` + `Test Set`؛ ثم تنقسم `Training Set` إلى جزأين منفصلين (`Disjoint`): `Training Subset` + `Validation Subset (10%–20%)`.",
          "المراقبة الدورية (`Slides 49–50`): يتم اختبار الشبكة على الـ `Validation Subset` كل فترة (مثلاً كل `100 Epoch`) مع تسجيل الخطأ وحفظ الأوزان، وعندما يبدأ الأداء على التحقق بالتدهور نوقف التدريب ونسترجع أفضل أوزان محفوظة.",
          "لماذا هو الأقوى (`Slide 50`)؟ لأنه بعكس تثبيت عدد الدورات أو عتبة `MSE` على التدريب، يوقف التدريب بالضبط عند لحظة «أفضل تعميم» قبل الدخول في الـ `Overfitting`."
        ],
        whyOthersWrong: "• الاختيار (A): غلط لأن الـ `Validation` يُؤخذ من `Training Set` لا من `Test Set`، ولا يهدف لتصفير خطأ التدريب.\n• الاختيار (B): غلط لأن النسبة في السلايد `10%–20%` لا `1%–2%`، والـ `Early Stopping` يقوم فعلياً بحفظ الأوزان المثلى (`Storing the weights`).\n• الاختيار (D): غلط لأن مجموعة التحقق يجب أن تكون منفصلة (`Disjoint`) عن التدريب ويتم تقييمها دورياً."
      }
    },
    {
      num: 23,
      questionEn: "With Weight Decay (L2 regularization) using Ẽ(w) = E(w) + (λ/2) w², what is the gradient descent update rule, and what happens to the weights as λ increases?",
      options: {
        A: "w ← (1 + ηλ) w − η(∂E/∂w); weights grow exponentially larger as λ increases",
        B: "w ← (1 − ηλ) w − η(∂E/∂w); weights are multiplied by a factor < 1 (exponentially decaying toward 0) and are pushed smaller/closer to 0 as λ increases",
        C: "w ← w − η(∂E/∂w) + λ|w|; weights stay unchanged when ∂E/∂w = 0",
        D: "w ← w / λ − η(∂E/∂w); weights converge to +1 as λ increases"
      },
      answer: "B",
      hintAr: {
        questionExplain: "السؤال بيسأل عن معادلة التحديث في اضمحلال الأوزان (`Weight Decay / L2`, `Slides 52–53`) وتأثير زيادة معامل التنظيم `λ` على قيم الأوزان.",
        conceptClue: "اشتق `Ẽ(w) = E(w) + (λ/2) w²` بالنسبة لـ `w` هتديلك `∂E/∂w + λw`؛ دلوقتي عوض في قاعدة الـ `Gradient Descent`: `w ← w − η(∂E/∂w + λw)` وجمّع حدود `w` مع بعضها (`w − ηλw = (1 − ηλ)w`)! بما إن `η > 0` و `λ > 0`، المعامل `(1 − ηλ)` أكبر ولا أصغر من `1`؟ وكل ما `λ` يكبر الأوزان تقرب من إيه؟",
        watchOut: "ركز في الإشارة جوه القوس: هي `(1 − ηλ)` مش `(1 + ηλ)`! لو كانت `+` كانت الأوزان هتنفجر مش تضمحل!"
      },
      whyEn: "Slides 52–53: w ← (1 − ηλ)w − η(∂E/∂w); the term −ηλw decays weights proportionally to their size (factor < 1), and larger λ pushes weights smaller / closer to 0.",
      explanationAr: {
        questionExplain: "السؤال بيختبر اشتقاق وفهم معادلة اضمحلال الأوزان (`Weight Decay / L2 Regularization`) من `Slides 52–53`.",
        summary: "معادلة التحديث هي `w ← (1 − ηλ)w − η(∂E/∂w)`؛ حيث يضرب المعامل `(1 − ηλ) < 1` الوزن في كل خطوة مما يسبب اضمحلاله أسيّاً نحو الصفر، وكلما زادت قيمة `λ` تندفع الأوزان لتصبح أصغر وأقرب إلى الصفر.",
        details: [
          "الاشتقاق الدقيق (`Slides 52–53`): من `Ẽ(w) = E(w) + (λ/2)w²` نجد `∂Ẽ/∂w = ∂E/∂w + λw`، وبالتعويض في `w ← w − η(∂Ẽ/∂w)` نحصل على `w ← w − η(∂E/∂w) − ηλw = (1 − ηλ)w − η(∂E/∂w)`.",
          "تفسير الحد الجديد `−ηλw`: يسبب اضمحلال الوزن بنسبة طردية مع حجمه الحالي (`Proportional to its size`) ويمنع الأوزان من التضخم الزائد المسبب للـ `Overfitting`.",
          "الفرق مع `L1` و `Elastic Net` (`Slide 51`): في `L2` العقوبة `Σ W²`، وفي `L1` العقوبة `Σ |W|`، وفي `Elastic Net` نجمع الاثنين `Σ (β W² + |W|)`."
        ],
        whyOthersWrong: "• الاختيار (A): غلط بسبب إشارة الجمع في `(1 + ηλ)` التي تجعل الأوزان تتضخم بدلاً من أن تضمحل.\n• الاختيار (C): غلط لأن `|w|` تخص `L1`، ومع `Weight Decay` حتى لو `∂E/∂w = 0` فالوزن ينكمش بمقدار `(1 − ηλ)`.\n• الاختيار (D): غلط لأن التحديث يضرب في `(1 − ηλ)` ولا يقسم على `λ`، والأوزان تقترب من `0` لا `+1`."
      }
    },
    {
      num: 24,
      questionEn: "How does Dropout (Srivastava et al., 2014) behave during TRAINING vs. TEST time?",
      options: {
        A: "During training, dropped units still participate in backpropagation; at test time, 50% of neurons remain permanently deleted",
        B: "Dropout is applied only at test time to speed up inference, while training uses all neurons",
        C: "During training, weights of all dropped architectures are completely independent and never shared",
        D: "During training, hidden units are randomly zeroed (commonly p = 0.5) and skip BOTH forward pass and backpropagation (sampling shared-weight architectures); at test time, ALL neurons are used with outputs scaled by keep probability (or inverted dropout during training)"
      },
      answer: "D",
      hintAr: {
        questionExplain: "السؤال بيسأل عن آلية عمل `Dropout` (`Srivastava et al., 2014`, `Slides 54–55`) أثناء التدريب (`Training`) مقارنة بوقت الاختبار (`Test Time`).",
        conceptClue: "راجع الأربع حقائق الذهبية في `Slide 55`: (1) وقت التدريب نصفر خرج الخلايا المخفية عشوائياً (شائع `50%`)، (2) الخلايا المطفية لا تشارك في المرور الأمامي ولا في الـ `Backpropagation`، (3) كل المعماريات الفرعية تتشارك نفس الأوزان (`Share weights`)، (4) وقت الاختبار بنشغّل «كل» الخلايا مع تعديل المقياس بضرب الخرج في احتمال الإبقاء (أو استخدام `Inverted Dropout` أثناء التدريب)!",
        watchOut: "أكبر فخين في `Dropout`: (1) الخلية المسقطة لا تشارك في الـ `Backprop` أيضاً (مش بس الـ `Forward`)! (2) وقت الاختبار ما بنرميش خلايا أبداً — بنستخدم الشبكة كاملة!"
      },
      whyEn: "Slides 54–55: In training, dropped neurons (often p = 0.5) skip both forward pass & backpropagation across shared-weight sub-architectures; at test time, all neurons are used with keep-probability scaling (or inverted dropout in training).",
      explanationAr: {
        questionExplain: "السؤال بيختبر فهمك التفصيلي لطريقة عمل الـ `Dropout` في مرحلتي التدريب والاختبار كما وردت في `Slides 54–55`.",
        summary: "أثناء التدريب يتم تصفير خرج الخلايا المخفية عشوائياً (غالباً باحتمال `0.5`) فلا تشارك في الـ `Forward pass` ولا في الـ `Backpropagation` مع مشاركة الأوزان بين المعماريات المأخوذة؛ أما وقت الاختبار فنستخدم «جميع» الخلايا مع ضرب المخرجات في احتمال الإبقاء (أو استخدام `Inverted Dropout` أثناء التدريب).",
        details: [
          "المرجع والتطبيق (`Slides 54–55`): اقترحها `Srivastava et al. (JMLR 2014)` واستُخدمت بنجاح في تدريب الطبقات المتصلة بالكامل (`Fully connected layers`) في `ImageNet`.",
          "المشاركة في الأوزان (`Weight Sharing`): مع كل مثال تدريب يتم أخذ عينة لمعمارية فرعية مختلفة، لكن جميع هذه المعماريات تتشارك نفس الأوزان — مما يقلل الاعتماد المتبادل المفرط بين الخلايا (`Co-adaptation`) ويحقق أثراً شبيهاً بالـ `Ensemble`.",
          "وقت الاختبار (`Test Time`): لأننا نشغّل كل الخلايا (أي ضعف عدد الخلايا النشطة لو `p = 0.5`)، يجب ضرب المخرجات في احتمال الإبقاء (`Keep probability`) لتحقيق نفس القيمة المتوقعة، أو عمل القسمة مسبقاً أثناء التدريب فيما يُعرف بـ `Inverted Dropout`."
        ],
        whyOthersWrong: "• الاختيار (A): غلط لأن الخلايا المسقطة لا تشارك في `Backpropagation`، ولا تُحذف خلايا وقت الاختبار.\n• الاختيار (B): غلط لأنه عكس المفهوم تماماً — الـ `Dropout` يُطبق في التدريب لا الاختبار.\n• الاختيار (C): غلط لأن `Slide 55` ينص صراحة على أن كل المعماريات الفرعية تتشارك الأوزان (`All these architectures share weights`)."
      }
    },
    {
      num: 25,
      questionEn: "Which statement is TRUE regarding Data Augmentation and the 14 Regularization Strategies (Slides 56–57)?",
      options: {
        A: "Data augmentation should be applied equally to both training and test sets, and horizontal flip is ideal for handwritten digit recognition",
        B: "Data augmentation is only useful when you already have infinite training data",
        C: "Data augmentation transforms ONLY training examples (never test examples) using task-dependent transforms (e.g., horizontal flip works for object recognition but NOT handwritten digits); and Early Stopping, Dropout, L1/L2, Bagging, Multi-task learning & Adversarial training are all among the 14 regularization strategies",
        D: "Only L2 weight decay counts as a regularization strategy; noise robustness and parameter sharing are unrelated to regularization"
      },
      answer: "C",
      hintAr: {
        questionExplain: "السؤال بيختبر القاعدتين الذهبيتين لتوسيع البيانات (`Data Augmentation`, `Slide 56`) ومعرفتك بقائمة استراتيجيات التنظيم الـ `14` في `Slide 57`.",
        conceptClue: "افتكر قاعدتي `Slide 56`: (1) التحويلات والتشويه (`Translation, flip, rotation, warping, noise, padding, cropping`) بتتعمل على أنهي بيانات بالظبط؟ التدريب بس ولا الاختبار كمان؟ (2) هل القلب الأفقي (`Horizontal flip`) ينفع للأرقام المكتوبة بخط اليد (تخيّل رقم `2` أو `5` أو `6` لما يتقلب أفقياً!)? وراجع أسماء الاستراتيجيات الـ `14` في `Slide 57`.",
        watchOut: "فخ المثال الشهير في `Slide 56`: الـ `Horizontal flip` ممتاز لتمييز الأجسام (`Object recognition`)، لكنه «غير صالح» لتمييز الأرقام المكتوبة بخط اليد (`Handwritten digit recognition`)!"
      },
      whyEn: "Slides 56–57: Augment ONLY training data (not test), choose task-dependent transforms (horizontal flip valid for object recognition, NOT handwritten digits), and all listed methods appear among the 14 regularization strategies.",
      explanationAr: {
        questionExplain: "السؤال يجمع القواعد العملية لـ `Data Augmentation` (`Slide 56`) والنظرة الشاملة لاستراتيجيات التنظيم الأربعة عشر (`Slide 57`).",
        summary: "يُطبّق `Data Augmentation` على أمثلة التدريب «فقط» (أبداً على الاختبار) باستخدام تحويلات تعتمد على المهمة (القلب الأفقي مناسب لتمييز الأجسام لا للأرقام المكتوبة بخط اليد)، وتُعد `Early Stopping` و `Dropout` و `L1/L2` و `Bagging` و `Multi-task` و `Adversarial training` جميعها ضمن استراتيجيات التنظيم الـ `14`.",
        details: [
          "متى نستخدم `Data Augmentation` (`Slide 56`)؟ عندما تكون بيانات التدريب محدودة، حيث نحول الأمثلة الموجودة عبر: `Translation`, `Horizontal/Vertical flip`, `Rotation`, `Smooth warping`, `Noise`, `Padding`, `Cropping`.",
          "القاعدتان الذهبيتان في `Slide 56`: (1) `Only warp the training, not the test, examples`، و (2) اختيار التحويل يعتمد على المهمة (`Horizontal flip` صحيح للصور العامة لكنه يفسد الأرقام المكتوبة بخط اليد).",
          "من قائمة `Slide 57` الـ `14`: تشمل أيضاً `Noise Robustness`, `Semi-supervised learning`, `Parameter tying & sharing`, `Sparse representations`, و `Tangent methods` — وأقوى النماذج تستخدم عدة استراتيجيات منها معاً."
        ],
        whyOthersWrong: "• الاختيار (A): غلط من ناحيتين: ممنوع تطبيق الـ `Augmentation` على الـ `Test set`، والقلب الأفقي غير صالح للأرقام المكتوبة بخط اليد.\n• الاختيار (B): غلط لأن `Slide 56` يطرح `Data Augmentation` تحديداً لحل مشكلة البيانات المحدودة (`Limited Data`).\n• الاختيار (D): غلط لأن `Noise robustness` (رقم `5`) و `Parameter tying & sharing` (رقم `9`) كلاهما ضمن قائمة الـ `14` استراتيجية تنظيم في `Slide 57`."
      }
    }
  ]
});
