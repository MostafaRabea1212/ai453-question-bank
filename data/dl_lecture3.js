window.DL_LECTURES.push({
  id: 3,
  number: 3,
  titleEn: "Mathematics for Deep Learning",
  titleAr: "رياضيات التعلم العميق",
  subtitleAr: "المتجهات والمصفوفات، الضرب النقطي، التفاضل والمشتقات الجزئية، قاعدة السلسلة، التدرج، والرسوم الحسابية",
  summarySections: [
    {
      id: "dl3-part1",
      titleEn: "Part 1: Important Definitions",
      isSupplement: false,
      slideRef: "Week 3 · Slides 3–16",
      blocks: [
        { type: "definition", titleEn: "1. Neural Networks", textEn: "Definition:\nNeural networks are chains of matrix multiplications and non-linear functions.", arabicPrefix: "المعنى:", arabicNote: "الشبكات العصبية عبارة عن عمليات ضرب مصفوفات متتابعة مع دوال غير خطية." },
        { type: "definition", titleEn: "2. Vector", textEn: "Definition:\nA vector is an ordered list of numbers.", arabicPrefix: "المعنى:", arabicNote: "المتجه عبارة عن مجموعة من الأرقام مرتبة." },
        { type: "definition", titleEn: "3. Geometric View of Vector", textEn: "Definition:\nA vector is a point in space or an arrow from the origin to that point.", arabicPrefix: "المعنى:", arabicNote: "المتجه عبارة عن نقطة في الفراغ أو سهم يبدأ من نقطة الأصل." },
        { type: "definition", titleEn: "4. Vector Magnitude", textEn: "Definition:\nThe magnitude is the length of a vector.", arabicPrefix: "المعنى:", arabicNote: "مقدار المتجه هو طوله." },
        { type: "definition", titleEn: "5. Matrix", textEn: "Definition:\nA matrix is a rectangular array of numbers arranged in rows and columns.", arabicPrefix: "المعنى:", arabicNote: "المصفوفة عبارة عن أرقام مرتبة في صفوف وأعمدة." },
        { type: "definition", titleEn: "6. Dot Product", textEn: "Definition:\nThe dot product measures how much two vectors point in the same direction.", arabicPrefix: "المعنى:", arabicNote: "حاصل الضرب النقطي بيقيس مدى تشابه اتجاه متجهين." },
        { type: "definition", titleEn: "7. Orthogonal Vectors", textEn: "Definition:\nTwo vectors are orthogonal if their dot product equals zero.", arabicPrefix: "المعنى:", arabicNote: "متجهان متعامدان إذا كان حاصل الضرب النقطي يساوي صفر." },
        { type: "definition", titleEn: "8. Matrix Multiplication", textEn: "Definition:\nMatrix multiplication calculates each result entry using the dot product of a row and a column.", arabicPrefix: "المعنى:", arabicNote: "ضرب المصفوفات بيحسب كل عنصر عن طريق ضرب صف في عمود." },
        { type: "definition", titleEn: "9. Derivative", textEn: "Definition:\nThe derivative is the slope of the tangent line and measures the instantaneous rate of change of a function.", arabicPrefix: "المعنى:", arabicNote: "المشتقة هي ميل المماس، وبتقيس معدل التغير اللحظي للدالة." },
        { type: "definition", titleEn: "10. Partial Derivative", textEn: "Definition:\nA partial derivative measures the rate of change of a function with respect to one variable, keeping other variables fixed.", arabicPrefix: "المعنى:", arabicNote: "المشتقة الجزئية بتقيس التغير بالنسبة لمتغير واحد مع تثبيت باقي المتغيرات." },
        { type: "definition", titleEn: "11. Chain Rule", textEn: "Definition:\nThe chain rule calculates the derivative of a composite function by multiplying the derivatives of its parts.", arabicPrefix: "المعنى:", arabicNote: "قاعدة السلسلة بتحسب مشتقة الدالة المركبة عن طريق ضرب مشتقات أجزائها." },
        { type: "definition", titleEn: "12. Why Chain Rule Is Important", textEn: "Definition:\nThe chain rule makes backpropagation possible in neural networks.", arabicPrefix: "المعنى:", arabicNote: "قاعدة السلسلة هي اللي بتسمح بتنفيذ الـ Backpropagation في الشبكات العصبية." }
      ]
    },
    {
      id: "dl3-la-conn",
      titleEn: "How Linear Algebra & Derivatives Connect to Neural Networks",
      isSupplement: true,
      slideRef: "Week 3 · Slides 4–14",
      blocks: [
        {
          type: "list",
          titleEn: "Key Connections Highlighted in Slides:",
          items: [
            { leadEn: "Training Example = Vector:", textEn: "A single training example is represented as a vector of its features, e.g. (square footage, bedrooms, age) is a 3-dimensional vector.", arabicNote: "كل مثال تدريب بيتمثل كمتجه للخصائص بتاعته." },
            { leadEn: "Geometric Dot Product:", textEn: "a · b = a₁b₁ + a₂b₂ + ... + aₙbₙ = ‖a‖ ‖b‖ cos(θ) (projection / measure of alignment). In a neural network, the weighted sum Σ wᵢxᵢ computed by every neuron is exactly a dot product between the weight vector and the input vector.", arabicNote: "المجموع الموزون جوه كل Neuron هو بالظبط Dot Product بين متجه الأوزان ومتجه المدخلات." },
            { leadEn: "Full Layer = Matrix Multiplication:", textEn: "The weight matrix W stores all connection weights between one layer and the next. Matrix multiplication computes all weighted sums of a full layer simultaneously instead of one dot product at a time.", arabicNote: "ضرب المصفوفات بيحسب كل خلايا الطبقة دفعة واحدة." },
            { leadEn: "Derivative in Deep Learning:", textEn: "The derivative of the loss with respect to each weight tells us how much — and in which direction — the loss would change if we nudged that weight.", arabicNote: "مشتقة الخسارة بالنسبة لكل وزن بتقولنا الخسارة هتتغير بقد إيه وفي أي اتجاه لو حركنا الوزن ده شوية." }
          ]
        }
      ]
    },
    {
      id: "dl3-part2",
      titleEn: "Part 2: Important Formulas",
      isSupplement: false,
      slideRef: "Week 3 · Formula Summary",
      blocks: [
        {
          type: "table",
          headers: ["Topic", "Formula"],
          rows: [
            ["Vector Magnitude", "‖v‖ = √(v₁² + v₂² + ... + vₙ²)"],
            ["Dot Product", "a · b = Σ aᵢbᵢ  (= ‖a‖ ‖b‖ cos θ)"],
            ["Matrix Multiplication", "Cᵢⱼ = Σₖ Aᵢₖ Bₖⱼ"],
            ["Derivative Power Rule", "d/dx (xⁿ) = n · xⁿ⁻¹"],
            ["Partial Derivative", "∂f / ∂x"],
            ["Chain Rule", "dy/dx = (dy/du) × (du/dx)"]
          ],
          captionPrefix: "الترجمة:",
          captionAr: "ملخص أهم قوانين المحاضرة الثالثة بالترتيب: طول المتجه (`Vector Magnitude`)، الضرب النقطي (`Dot Product`)، ضرب المصفوفات (`Matrix Multiplication`)، قاعدة القوى للتفاضل (`Power Rule`)، المشتقة الجزئية (`Partial Derivative`)، وقاعدة السلسلة (`Chain Rule`)."
        }
      ]
    },
    {
      id: "dl3-part3",
      titleEn: "Part 3: Exam Questions with Model Answers",
      isSupplement: false,
      slideRef: "Week 3 · Worked Examples",
      blocks: [
        {
          type: "example",
          titleEn: "Question 1: Vector Magnitude",
          given: ["v = (4, 3)"],
          required: ["Calculate the magnitude of the vector."],
          steps: [
            { titleEn: "القانون:", math: "‖v‖ = √(v₁² + v₂²)" },
            { titleEn: "نعوض:", math: "= √(4² + 3²) = √(16 + 9)" }
          ],
          finalAnswer: "‖v‖ = 5",
          noteAr: "الترجمة والشرح: المطلوب حساب طول (مقدار) المتجه `v = (4, 3)` بتطبيق قانون الجذر التربيعي لمجموع مربعات المركّبات."
        },
        {
          type: "example",
          titleEn: "Question 2: Dot Product",
          given: ["a = (2, 3),  b = (4, 1)"],
          required: ["Calculate the Dot Product."],
          steps: [
            { titleEn: "القانون:", math: "a · b = a₁b₁ + a₂b₂" },
            { titleEn: "نعوض:", math: "= (2 × 4) + (3 × 1) = 8 + 3" }
          ],
          finalAnswer: "a · b = 11",
          noteAr: "الترجمة والشرح: المطلوب حساب الضرب النقطي بضرب كل عنصر في نظيره من المتجه الثاني ثم جمع النواتج."
        },
        {
          type: "example",
          titleEn: "Question 3: Matrix Multiplication (A × B)",
          given: ["A = [[2, 0], [1, 3]]", "B = [[1, 4], [2, 1]]"],
          required: ["Calculate C = A × B."],
          steps: [
            { titleEn: "Step 1: Calculate C₁₁", math: "C₁₁ = (2 × 1) + (0 × 2) = 2" },
            { titleEn: "Step 2: Calculate C₁₂", math: "C₁₂ = (2 × 4) + (0 × 1) = 8" },
            { titleEn: "Step 3: Calculate C₂₁", math: "C₂₁ = (1 × 1) + (3 × 2) = 7" },
            { titleEn: "Step 4: Calculate C₂₂", math: "C₂₂ = (1 × 4) + (3 × 1) = 7" }
          ],
          finalAnswer: "C = [[2, 8], [7, 7]]",
          noteAr: "الترجمة والشرح: المطلوب حساب حاصل ضرب المصفوفتين `A × B`. كل عنصر `Cᵢⱼ` هو الضرب النقطي للصف `i` من المصفوفة `A` في العمود `j` من المصفوفة `B`."
        },
        {
          type: "example",
          titleEn: "Question 4: Matrix Multiplication (B × A)",
          introAr: "نفس المصفوفتين في السؤال السابق.",
          required: ["Calculate B × A."],
          steps: [
            { titleEn: "Step 1:", math: "C₁₁ = (1 × 2) + (4 × 1) = 6" },
            { titleEn: "Step 2:", math: "C₁₂ = (1 × 0) + (4 × 3) = 12" },
            { titleEn: "Step 3:", math: "C₂₁ = (2 × 2) + (1 × 1) = 5" },
            { titleEn: "Step 4:", math: "C₂₂ = (2 × 0) + (1 × 3) = 3" }
          ],
          finalAnswer: "B × A = [[6, 12], [5, 3]]",
          noteAr: "Important: A × B ≠ B × A — Matrix multiplication is not commutative (ضرب المصفوفات غير إبدالي)."
        },
        {
          type: "example",
          titleEn: "Question 5: Matrix Multiplication Dimensions",
          given: ["A = (2 × 3),  B = (3 × 2)"],
          required: ["Determine the dimensions of the result."],
          steps: [
            { titleEn: "القاعدة:", math: "(m × n) × (n × p)  →  الناتج: (m × p)" },
            { titleEn: "بالتعويض:", math: "(2 × 3) × (3 × 2)" }
          ],
          finalAnswer: "Result = (2 × 2)",
          noteAr: "الترجمة والشرح: المطلوب تحديد أبعاد مصفوفة الناتج — بما إن عدد أعمدة الأولى (`3`) بيساوي عدد صفوف التانية (`3`)، فالضرب ممكن وأبعاد الناتج هي الرقمين الخارجيين `(2 × 2)`."
        },
        {
          type: "example",
          titleEn: "Question 6: Derivative",
          given: ["f(x) = x² − 2x + 1"],
          required: ["Find the derivative.", "Calculate the derivative at x = 2.5."],
          steps: [
            { titleEn: "Step 1: Differentiate (باستخدام Power Rule)", math: "d/dx (xⁿ) = n xⁿ⁻¹  →  f'(x) = 2x − 2" },
            { titleEn: "Step 2: Substitute x = 2.5", math: "f'(2.5) = 2(2.5) − 2 = 5 − 2" }
          ],
          finalAnswer: "f'(2.5) = 3",
          noteAr: "التفسير من Slide 12: عند x = 2.5 الدالة بتزيد بمعدل 3 وحدات لكل وحدة من x (ميل المماس = 3)."
        },
        {
          type: "example",
          titleEn: "Question 7: Partial Derivatives",
          given: ["f(x, y) = x²y + 3y"],
          required: ["Find ∂f/∂x.", "Find ∂f/∂y.", "Calculate both at x = 2, y = 1."],
          steps: [
            { titleEn: "Step 1: Differentiate with respect to x (اعتبر y ثابت)", math: "∂f/∂x = 2xy" },
            { titleEn: "Step 2: Differentiate with respect to y (اعتبر x ثابت)", math: "∂f/∂y = x² + 3" },
            { titleEn: "Step 3: Substitute x = 2, y = 1", math: "∂f/∂x = 2(2)(1) = 4\n∂f/∂y = 2² + 3 = 7" }
          ],
          finalAnswer: "∂f/∂x = 4,   ∂f/∂y = 7",
          noteAr: "إضافة من Slide 14: بما إن 7 أكبر من 4، الدالة أكثر حساسية بكتير للتغير في y عند النقطة (2, 1)."
        },
        {
          type: "example",
          titleEn: "Question 8: Chain Rule",
          given: ["y = (3x + 1)²"],
          required: ["Find the derivative using Chain Rule.", "Calculate the derivative at x = 1."],
          steps: [
            { titleEn: "Step 1: Identify inner and outer functions", math: "u = 3x + 1,   y = u²" },
            { titleEn: "Step 2: Differentiate each function", math: "du/dx = 3,   dy/du = 2u" },
            { titleEn: "Step 3: Apply Chain Rule (نعوض عن u)", math: "dy/dx = (dy/du) × (du/dx) = 2u × 3 = 6u = 6(3x + 1)" },
            { titleEn: "Step 4: At x = 1", math: "dy/dx = 6(3(1) + 1) = 6(4)" }
          ],
          finalAnswer: "dy/dx = 24",
          noteAr: "الترجمة والشرح: المطلوب إيجاد المشتقة باستخدام قاعدة السلسلة ثم التعويض عند `x = 1`. سمّينا الدالة الداخلية `u = 3x + 1` والخارجية `y = u²`، فاضلنا كل واحدة لوحدها وضربناهم في بعض ثم عوضنا بـ `x = 1`."
        },
        {
          type: "example",
          titleEn: "Question 9: Chain Rule – Three Functions Deep",
          given: ["y = sin(x²)"],
          required: ["Find the derivative with respect to x."],
          steps: [
            { titleEn: "Step 1: Identify inner function", math: "u = x²  →  du/dx = 2x" },
            { titleEn: "Step 2: Identify outer function", math: "y = sin(u)  →  dy/du = cos(u)" },
            { titleEn: "Step 3: Apply Chain Rule (نعوض عن u = x²)", math: "dy/dx = (dy/du) × (du/dx) = cos(u) × 2x" }
          ],
          finalAnswer: "dy/dx = 2x cos(x²)",
          noteAr: "الترجمة والشرح: المطلوب إيجاد المشتقة بالنسبة لـ `x` بقاعدة السلسلة: مشتقة الدالة الخارجية `sin(u)` هي `cos(u)` مضروبة في مشتقة الدالة الداخلية `x²` وهي `2x`."
        },
        {
          type: "example",
          titleEn: "Question 10: Matrix Multiplication (2×3) × (3×2)",
          introAr: "المحاضرة أعطت جزءاً من المسألة فقط وهو حساب أول عنصر في الناتج.",
          given: ["C₀₀ = 1 × 7 + 2 × 9 + 3 × 11"],
          required: ["Calculate C₀₀."],
          steps: [
            { titleEn: "Solution:", math: "= 7 + 18 + 33" }
          ],
          finalAnswer: "C₀₀ = 58",
          noteAr: "ملحوظة: باقي عناصر المصفوفة لا يمكن حسابها من النص المرسل لأن باقي القيم غير موجودة."
        }
      ]
    },
    {
      id: "dl3-q10-full",
      titleEn: "Complete Matrix Values for Question 10 (from Slide 9 Image)",
      isSupplement: true,
      slideRef: "Week 3 · Slide 9",
      blocks: [
        {
          type: "example",
          titleEn: "Full Worked Solution of (2×3) × (3×2) from Slide 9",
          badgeAr: "استكمال من صورة السلايد",
          given: [
            "A (2×3) = [[1, 2, 3], [4, 5, 6]]",
            "B (3×2) = [[7, 8], [9, 10], [11, 12]]"
          ],
          required: ["Calculate all 4 entries of C = A · B (2×2)."],
          steps: [
            { titleEn: "C[0,0]:", math: "1×7 + 2×9 + 3×11 = 7 + 18 + 33 = 58" },
            { titleEn: "C[0,1]:", math: "1×8 + 2×10 + 3×12 = 8 + 20 + 36 = 64" },
            { titleEn: "C[1,0]:", math: "4×7 + 5×9 + 6×11 = 28 + 45 + 66 = 139" },
            { titleEn: "C[1,1]:", math: "4×8 + 5×10 + 6×12 = 32 + 50 + 72 = 154" }
          ],
          finalAnswer: "C = [[58, 64], [139, 154]]",
          noteAr: "القيم دي كانت جوه صورة في Slide 9 فما ظهرتش في النص، كده معاك الحل الكامل للأربع عناصر!"
        }
      ]
    },
    {
      id: "dl3-part5",
      titleEn: "Part 5: Gradients and Computational Graphs",
      isSupplement: true,
      slideRef: "Week 3 · Slides 19–24 & 30",
      blocks: [
        {
          type: "definition",
          titleEn: "The Gradient — ∇f(x, y) = (∂f/∂x, ∂f/∂y)",
          textEn: "The gradient of a multivariate function is the vector of all its partial derivatives.\n• It points in the direction of steepest increase (ascent) of the function.\n• Gradient descent moves in the opposite direction (−∇f) to decrease the loss as quickly as possible.",
          arabicPrefix: "المعنى:",
          arabicNote: "الـ Gradient (التدرج) هو متجه بيجمع كل المشتقات الجزئية للدالة. بيشاور دايماً نحو أسرع زيادة (Steepest ascent)، وعشان كده Gradient Descent بتمشي في الاتجاه المعاكس (−∇f) عشان تنزل للخسارة الأقل بأسرع طريقة!"
        },
        {
          type: "example",
          titleEn: "Worked Gradient Example (Slide 19)",
          badgeAr: "مثال السلايد",
          given: ["f(x, y) = x² + y²", "Point: (3, 4)"],
          required: ["Find the gradient ∇f(x, y) and the steepest descent direction at (3, 4)."],
          steps: [
            { titleEn: "Step 1: Partial derivatives", math: "∂f/∂x = 2x,   ∂f/∂y = 2y  →  ∇f = (2x, 2y)" },
            { titleEn: "Step 2: Evaluate at (3, 4)", math: "∇f(3, 4) = (6, 8)  [steepest increase]" },
            { titleEn: "Step 3: Opposite direction (−∇f)", math: "−∇f(3, 4) = (−6, −8)  [decreases f fastest]" }
          ],
          finalAnswer: "∇f = (6, 8)  |  Descent direction = (−6, −8)",
          noteAr: "الترجمة والشرح: المطلوب إيجاد متجه التدرج `∇f` واتجاه أسرع نزول عند النقطة `(3, 4)`. حسبنا المشتقتين الجزئيتين `(2x, 2y)` وعوضنا فطلع `(6, 8)` (اتجاه أسرع زيادة)، وبعكس الإشارات `−∇f = (−6, −8)` نحصل على اتجاه أسرع نقصان للدالة."
        },
        {
          type: "definition",
          titleEn: "Computational Graphs & Autograd (Slides 21–23)",
          textEn: "A computational graph represents a sequence of operations as nodes and edges, making it possible to compute gradients systematically via repeated application of the chain rule.\n• Forward pass: Compute values by traversing the graph left to right.\n• Backward pass: Compute local gradients by traversing right to left, multiplying along the way (chain rule applied graph-wide).\n• This is the exact mechanism behind PyTorch's Autograd.",
          arabicPrefix: "الشرح:",
          arabicNote: "الرسم الحسابي بيمثّل العمليات الحسابية كعقد وأسهم: في الـ Forward Pass بنحسب القيم من الشمال لليمين، وفي الـ Backward Pass بنحسب الـ Gradients من اليمين للشمال بضرب المشتقات المحلية (قاعدة السلسلة) — وده بالظبط اللي بتعمله مكتبة PyTorch Autograd تلقائياً!"
        },
        {
          type: "diagram",
          titleEn: "Worked Computational Graph: f(x, y, z) = (x + y) × z  (Slide 22)",
          svg: `<svg viewBox="0 0 640 230" width="620" height="225" xmlns="http://www.w3.org/2000/svg" font-family="Inter, sans-serif">
            <defs><marker id="arrCG" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,1 L9,5 L0,9 z" fill="#1e3a5f"/></marker></defs>
            <rect x="30" y="18" width="84" height="44" rx="7" fill="#eef4fb" stroke="#1e3a5f" stroke-width="1.6"/>
            <text x="72" y="45" fill="#0f294a" font-size="13" font-weight="700" text-anchor="middle">y = −3</text>
            <rect x="30" y="94" width="84" height="44" rx="7" fill="#eef4fb" stroke="#1e3a5f" stroke-width="1.6"/>
            <text x="72" y="121" fill="#0f294a" font-size="13" font-weight="700" text-anchor="middle">x = 2</text>
            <rect x="190" y="164" width="84" height="44" rx="7" fill="#eef4fb" stroke="#1e3a5f" stroke-width="1.6"/>
            <text x="232" y="191" fill="#0f294a" font-size="13" font-weight="700" text-anchor="middle">z = 4</text>
            <rect x="215" y="54" width="96" height="58" rx="8" fill="#e6b84c" stroke="#92400e" stroke-width="1.6"/>
            <text x="263" y="77" fill="#1e293b" font-size="15" font-weight="800" text-anchor="middle">+</text>
            <text x="263" y="98" fill="#1e293b" font-size="13" font-weight="700" text-anchor="middle">q = −1</text>
            <rect x="415" y="54" width="96" height="58" rx="8" fill="#e6b84c" stroke="#92400e" stroke-width="1.6"/>
            <text x="463" y="77" fill="#1e293b" font-size="15" font-weight="800" text-anchor="middle">×</text>
            <text x="463" y="98" fill="#1e293b" font-size="13" font-weight="700" text-anchor="middle">f = −4</text>
            <line x1="114" y1="40" x2="211" y2="74" stroke="#1e3a5f" stroke-width="2" marker-end="url(#arrCG)"/>
            <line x1="114" y1="116" x2="211" y2="92" stroke="#1e3a5f" stroke-width="2" marker-end="url(#arrCG)"/>
            <line x1="311" y1="83" x2="411" y2="83" stroke="#1e3a5f" stroke-width="2" marker-end="url(#arrCG)"/>
            <path d="M274 186 Q390 184 452 116" fill="none" stroke="#1e3a5f" stroke-width="2" marker-end="url(#arrCG)"/>
            <text x="530" y="88" fill="currentColor" font-size="14" font-weight="800">f = −4</text>
            <text x="360" y="74" fill="#b91c1c" font-size="12" font-weight="700" text-anchor="middle">∂f/∂q = z = 4</text>
            <text x="155" y="132" fill="#b91c1c" font-size="11.5" font-weight="700" text-anchor="middle">∂f/∂x = 4</text>
            <text x="164" y="42" fill="#b91c1c" font-size="11.5" font-weight="700" text-anchor="middle">∂f/∂y = 4</text>
            <text x="424" y="175" fill="#b91c1c" font-size="12" font-weight="700">∂f/∂z = q = −1</text>
          </svg>`,
          captionAr: "Forward pass (بالأسود من الشمال لليمين): q = 2 + (−3) = −1، ثم f = (−1) × 4 = −4. Backward pass (بالأحمر من اليمين للشمال): ∂f/∂q = z = 4، ∂f/∂z = q = −1، وبقاعدة السلسلة ∂f/∂x = 4 × 1 = 4 و ∂f/∂y = 4 × 1 = 4."
        },
        {
          type: "list",
          titleEn: "Synthesis — How Today's Ideas Fit Together (Slide 24):",
          ordered: true,
          items: [
            { leadEn: "A neuron computes a dot product", textEn: "of its inputs and weights (linear algebra).", arabicNote: "الخلية العصبية بتحسب ضرب نقطي (`Dot product`) بين مدخلاتها وأوزانها (جبر خطي)." },
            { leadEn: "A layer computes a matrix multiplication", textEn: "— many dot products at once (linear algebra).", arabicNote: "الطبقة الكاملة بتحسب ضرب مصفوفات — يعني عدة عمليات ضرب نقطي دفعة واحدة (جبر خطي)." },
            { leadEn: "The loss function measures error", textEn: "as a function of the weights (calculus begins here).", arabicNote: "دالة الخسارة بتقيس الخطأ كدالة في الأوزان (وهنا بيبدأ دور التفاضل)." },
            { leadEn: "The chain rule lets us differentiate", textEn: "the loss with respect to every weight, however deep the network.", arabicNote: "قاعدة السلسلة بتسمحلنا نفاضل الخسارة بالنسبة لكل وزن مهما كان عمق الشبكة." },
            { leadEn: "The gradient tells the optimizer", textEn: "which direction to adjust each weight (gradient descent).", arabicNote: "متجه التدرج (`Gradient`) بيقول للمُحسّن في أي اتجاه يعدّل كل وزن (انحدار التدرج `Gradient Descent`)." }
          ]
        },
        {
          type: "example",
          titleEn: "Discussion Exercise (Slide 30): Chain Rule",
          badgeAr: "تمرين السلايد",
          given: ["f(x) = (2x + 3)³"],
          required: ["Find f'(x) using the chain rule, then evaluate at x = 0."],
          steps: [
            { titleEn: "Step 1: Inner & Outer", math: "u = 2x + 3 (du/dx = 2),   f = u³ (df/du = 3u²)" },
            { titleEn: "Step 2: Multiply", math: "f'(x) = 3u² × 2 = 6(2x + 3)²" },
            { titleEn: "Step 3: At x = 0", math: "f'(0) = 6(0 + 3)² = 6 × 9 = 54" }
          ],
          finalAnswer: "f'(x) = 6(2x + 3)²,   f'(0) = 54",
          noteAr: "الترجمة والشرح: المطلوب إيجاد المشتقة `f'(x)` بقاعدة السلسلة ثم حسابها عند `x = 0`. فاضلنا القوس الخارجي `3(2x + 3)²` وضربنا في مشتقة ما بداخل القوس (`2`) ثم عوضنا بصفر فطلع `54`."
        }
      ]
    }
  ],
  mcqs: [
    {
      num: 1,
      questionEn: "At their computational core, what are neural networks?",
      options: {
        A: "Chains of matrix multiplications interleaved with non-linear functions",
        B: "Single linear equations without activation functions",
        C: "Sorting algorithms applied to text files",
        D: "Databases storing fixed if-else rules"
      },
      answer: "A",
      hintAr: "تحت الكود والطبقات، كل حسابات الشبكات العصبية وتدريبها بتتلخّص في فرعين أساسيين من الرياضيات هم عنوان ومحتوى المحاضرة التالتة: واحد لتنظيم وضرب الأرقام، والتاني لحساب التدرج والتحديث.",
      whyEn: "Slide 3 defines neural networks as chains of matrix multiplications interleaved with non-linear functions.",
      explanationAr: {
        summary: "في جوهرها الحسابي، الشبكات العصبية عبارة عن سلسلة متتابعة من عمليات ضرب المصفوفات تتخللها دوال غير خطية (Non-linear functions).",
        details: [
          "عشان كده الجبر الخطي (ضرب المصفوفات) والتفاضل (قاعدة السلسلة) هما أساس فهم التعلم العميق."
        ],
        whyOthersWrong: "بدون الدوال غير الخطية (B) تتحول الشبكة لعملية خطية واحدة بسيطة، و C و D لا علاقة لهما ببنية الشبكات العصبية."
      }
    },
    {
      num: 2,
      questionEn: "What is the magnitude (length) ‖v‖ of the vector v = (4, 3)?",
      options: {
        A: "7",
        B: "5",
        C: "12",
        D: "25"
      },
      answer: "B",
      hintAr: "قانون طول أو مقدار المتجه (`Magnitude`) لمتجه ثنائي `(x, y)` هو `‖v‖ = √(x² + y²)`. ربّع الـ `4` والـ `3` واجمعهم وخد الجذر (مثلث فيثاغورس الشهير!).",
      whyEn: "‖v‖ = √(4² + 3²) = √(16 + 9) = √25 = 5.",
      explanationAr: {
        summary: "مقدار المتجه v = (4, 3) هو √(4² + 3²) = √(16 + 9) = √25 = 5.",
        details: [
          "قانون طول المتجه: ‖v‖ = √(v₁² + v₂² + ... + vₙ²)."
        ],
        whyOthersWrong: "25 (D) هي قبل أخذ الجذر، 7 (A) هي الجمع العادي (4+3)، و 12 (C) حاصل الضرب."
      }
    },
    {
      num: 3,
      questionEn: "What is the dot product of a = (2, 3) and b = (4, 1)?",
      options: {
        A: "10",
        B: "11",
        C: "14",
        D: "24"
      },
      answer: "B",
      hintAr: "قانون الضرب القياسي (`Dot Product`) لمتجهين: اضرب كل عنصر في نظيره واجمع النواتج: `a1·b1 + a2·b2`.",
      whyEn: "a · b = (2 × 4) + (3 × 1) = 8 + 3 = 11.",
      explanationAr: {
        summary: "الضرب النقطي = (2 × 4) + (3 × 1) = 8 + 3 = 11.",
        details: [
          "بنضرب كل عنصر في المقابل له ونجمع النواتج."
        ],
        whyOthersWrong: "باقي الأرقام ناتجة عن ضرب أو جمع خاطئ."
      }
    },
    {
      num: 4,
      questionEn: "If the dot product of two non-zero vectors equals zero (a · b = 0), what does that mean geometrically?",
      options: {
        A: "They point in the exact same direction",
        B: "They are perpendicular (orthogonal)",
        C: "Both vectors must have magnitude 1",
        D: "They cannot be multiplied in a neural network"
      },
      answer: "B",
      hintAr: "افتكر العلاقة الهندسية للضرب القياسي: `a · b = ‖a‖ ‖b‖ cos(θ)`. بما إن المتجهين مش صفريين وناتج ضربهم صفر، يبقى `cos(θ) = 0` — ده معناه الزاوية `θ` بينهم كام درجة؟",
      whyEn: "Since a · b = ‖a‖ ‖b‖ cos(θ), a · b = 0 implies cos(θ) = 0 (θ = 90°), so the vectors are orthogonal.",
      explanationAr: {
        summary: "لما يكون الضرب النقطي بيساوي صفر (a · b = 0)، ده معناه إن cos(θ) = 0 يعني الزاوية 90° والمتجهين متعامدين (Orthogonal / Perpendicular).",
        details: [
          "لو الضرب النقطي كبير وموجب ← بيشاوروا في اتجاه متقارب."
        ],
        whyOthersWrong: "في نفس الاتجاه (A) بيكون الضرب النقطي موجب وكبير، و C و D غير صحيحين."
      }
    },
    {
      num: 5,
      questionEn: "In a neural network, what linear algebra operation corresponds to the weighted sum Σ wᵢxᵢ computed by a single neuron?",
      options: {
        A: "The dot product between the weight vector and the input vector",
        B: "A partial derivative",
        C: "A determinant",
        D: "A matrix transpose only"
      },
      answer: "A",
      hintAr: "المجموع المرجّح `Σ wᵢxᵢ` بياخد متجه الأوزان `w` ومتجه المدخلات `x`، ويضرب كل عنصر في مقابله ويجمعهم في رقم واحد! دي بالظبط أنهي عملية في الجبر الخطي؟",
      whyEn: "Every neuron's weighted sum Σ wᵢxᵢ is literally the dot product w · x, and a full layer computes many dot products at once via matrix multiplication.",
      explanationAr: {
        summary: "المجموع الموزون Σ wᵢxᵢ اللي بتحسبه كل خلية عصبية هو بالظبط الضرب النقطي (Dot Product) بين متجه الأوزان ومتجه المدخلات!",
        details: [
          "خلية واحدة = Dot product | طبقة كاملة من الخلايا = Matrix multiplication."
        ],
        whyOthersWrong: "باقي العمليات ليست هي المجموع الموزون لخلية واحدة."
      }
    },
    {
      num: 6,
      questionEn: "Matrix A has dimensions (2 × 3) and matrix B has dimensions (3 × 2). What are the dimensions of C = A × B?",
      options: {
        A: "3 × 3",
        B: "2 × 3",
        C: "2 × 2",
        D: "Undefined"
      },
      answer: "C",
      hintAr: "عند ضرب مصفوفة أبعادها `(m × n)` في مصفوفة أبعادها `(n × p)`، البُعد الداخلي (`n`) بيروح وبتطلع المصفوفة الناتجة بالأبعاد الخارجية `(m × p)`. طبّق ده على `(2 × 3)` في `(3 × 2)`.",
      whyEn: "An (m × n) matrix times an (n × p) matrix produces an (m × p) matrix: (2 × 3) × (3 × 2) → (2 × 2).",
      explanationAr: {
        summary: "القاعدة: (m × n) × (n × p) = (m × p). هنا الرقمين الداخليين متساويين (3 = 3) فالضرب معرف، وأبعاد الناتج هي الرقمين الخارجيين (2 × 2).",
        details: [
          "لو عكستهم B × A = (3 × 2) × (2 × 3) ← كان الناتج هيبقى (3 × 3)!"
        ],
        whyOthersWrong: "3×3 هو ناتج B×A مش A×B، والضرب معرف لأن أعمدة A = صفوف B = 3."
      }
    },
    {
      num: 7,
      questionEn: "For matrix multiplication A · B to be defined, which condition MUST hold?",
      options: {
        A: "Both matrices must be square",
        B: "The number of columns of A must equal the number of rows of B",
        C: "The number of rows of A must equal the number of columns of B",
        D: "A and B must have identical dimensions"
      },
      answer: "B",
      hintAr: "عشان ضرب المصفوفات `A · B` يكون معرف رياضياً، لازم البعدين «الداخليين» يتساووا: عدد أعمدة الأولى (`A`) لازم يساوي إيه في التانية (`B`)؟",
      whyEn: "Columns of A must equal rows of B so each row of A has the same length as each column of B for the dot product.",
      explanationAr: {
        summary: "شرط تعريف ضرب المصفوفتين A · B هو إن عدد أعمدة الأولى (A) لازم يساوي عدد صفوف التانية (B).",
        details: [
          "لأن كل عنصر في الناتج هو ضرب نقطي لصف من A في عمود من B، فلازم يكون لهم نفس الطول."
        ],
        whyOthersWrong: "مش شرط يكونوا مربعتين (A) ولا متطابقتين في الأبعاد (D)، و C عكس الشرط."
      }
    },
    {
      num: 8,
      questionEn: "Given A = [[2, 0], [1, 3]] and B = [[1, 4], [2, 1]], which statement is TRUE?",
      options: {
        A: "A × B = B × A = [[2, 8], [7, 7]]",
        B: "A × B = [[2, 8], [7, 7]], while B × A = [[6, 12], [5, 3]] (matrix multiplication is NOT commutative)",
        C: "A × B = [[6, 12], [5, 3]]",
        D: "Matrix multiplication is always commutative for 2×2 matrices"
      },
      answer: "B",
      hintAr: "هل ضرب المصفوفات إبدالي (`A · B = B · A`)؟ اختبرها بسرعة بحساب أول عنصر فوق شمال `[0, 0]` في `A · B` وقارنه بأول عنصر `[0, 0]` في `B · A`!",
      whyEn: "A × B = [[2, 8], [7, 7]] and B × A = [[6, 12], [5, 3]], demonstrating that A × B ≠ B × A.",
      explanationAr: {
        summary: "بحساب الصف × العمود: A × B = [[2, 8], [7, 7]]، بينما B × A = [[6, 12], [5, 3]] — وده يثبت إن ضرب المصفوفات غير إبدالي (A × B ≠ B × A)!",
        details: [
          "في A×B: الصف الأول (2,0) × العمود الأول (1,2) = 2×1 + 0×2 = 2.",
          "في B×A: الصف الأول (1,4) × العمود الأول (2,1) = 1×2 + 4×1 = 6."
        ],
        whyOthersWrong: "A و D يدّعيان إن الضرب إبدالي وده خطأ رياضي شهير، و C عكس الناتجين."
      }
    },
    {
      num: 9,
      questionEn: "In the (2×3) × (3×2) worked example with A = [[1, 2, 3], [4, 5, 6]] and B = [[7, 8], [9, 10], [11, 12]], what is the entry C[0, 0]?",
      options: {
        A: "58",
        B: "64",
        C: "139",
        D: "154"
      },
      answer: "A",
      hintAr: "عشان تحسب العنصر `C[0, 0]` في حاصل الضرب `A × B`، خد الصف الأول (`0`) من `A` (`[1, 2, 3]`) واضربه ضرب قياسي في العمود الأول (`0`) من `B` (`[7, 9, 11]`).",
      whyEn: "C[0,0] = 1×7 + 2×9 + 3×11 = 7 + 18 + 33 = 58.",
      explanationAr: {
        summary: "نضرب الصف الأول من A (1, 2, 3) في العمود الأول من B (7, 9, 11): 1×7 + 2×9 + 3×11 = 7 + 18 + 33 = 58.",
        details: [
          "وباقي العناصر: C[0,1] = 64، C[1,0] = 139، C[1,1] = 154."
        ],
        whyOthersWrong: "64 و 139 و 154 هي باقي عناصر المصفوفة الناتجة."
      }
    },
    {
      num: 10,
      questionEn: "What are the geometric and algebraic views of the derivative?",
      options: {
        A: "Geometric: area under the curve; Algebraic: sum of inputs",
        B: "Geometric: slope of the tangent line at a point; Algebraic: instantaneous rate of change",
        C: "Geometric: length of a vector; Algebraic: dot product",
        D: "Geometric: distance between two matrices; Algebraic: average error"
      },
      answer: "B",
      hintAr: "المشتقة (`Derivative`) ليها وجهين متكافئين: وجه هندسي على الرسم البياني (ميل المماس عند النقطة)، ووجه جبري (معدل التغيّر اللحظي للخرج بالنسبة للدخل).",
      whyEn: "Geometrically, the derivative is the slope of the tangent line; algebraically, it is the instantaneous rate of change.",
      explanationAr: {
        summary: "للمشتقة نظرتان متكاملتان: هندسياً (Geometric) هي ميل خط المماس للدالة عند نقطة، وجبرياً (Algebraic) هي معدل التغير اللحظي للدالة.",
        details: [
          "في التعلم العميق: مشتقة الخسارة بالنسبة لوزن معين تقولنا إزاي الخسارة هتتغير لو حركنا الوزن ده شوية."
        ],
        whyOthersWrong: "المساحة تحت المنحنى (A) هي التكامل مش المشتقة، و C و D مفاهيم جبر خطي."
      }
    },
    {
      num: 11,
      questionEn: "For f(x) = x² − 2x + 1, what is the value of the derivative f'(x) at x = 2.5?",
      options: {
        A: "2.25",
        B: "3",
        C: "5",
        D: "7"
      },
      answer: "B",
      hintAr: "فاضل الدالة `f(x) = x² − 2x + 1` حد بحد باستخدام قاعدة القوى (`d/dx(xⁿ) = n·xⁿ⁻¹`) عشان تجيب `f'(x)`، وبعدين عوّض بـ `x = 2.5`.",
      whyEn: "f'(x) = 2x − 2; at x = 2.5, f'(2.5) = 2(2.5) − 2 = 5 − 2 = 3.",
      explanationAr: {
        summary: "بقاعدة القوى (Power rule): f'(x) = 2x − 2. نعوض بـ x = 2.5 ← f'(2.5) = 2(2.5) − 2 = 5 − 2 = 3.",
        details: [
          "معنى الرقم 3: عند x = 2.5 ميل المماس بيساوي 3 والدالة بتزيد بمعدل 3 وحدات لكل وحدة زيادة في x."
        ],
        whyOthersWrong: "2.25 هي قيمة الدالة نفسها f(2.5) مش مشتقتها، و 5 هي 2×2.5 قبل طرح 2."
      }
    },
    {
      num: 12,
      questionEn: "Given f(x, y) = x²y + 3y, what are the partial derivatives ∂f/∂x and ∂f/∂y evaluated at (x = 2, y = 1)?",
      options: {
        A: "∂f/∂x = 7, ∂f/∂y = 4",
        B: "∂f/∂x = 4, ∂f/∂y = 7",
        C: "∂f/∂x = 2, ∂f/∂y = 3",
        D: "∂f/∂x = 4, ∂f/∂y = 4"
      },
      answer: "B",
      hintAr: "للمشتقة الجزئية `∂f/∂x` اعتبر `y` رقم ثابت وفاضل بالنسبة لـ `x` بس؛ ولـ `∂f/∂y` اعتبر `x` ثابت وفاضل بالنسبة لـ `y` بس؛ وبعدين عوّض بالنقطة `(x = 2, y = 1)`.",
      whyEn: "∂f/∂x = 2xy → 2(2)(1) = 4; ∂f/∂y = x² + 3 → 2² + 3 = 7. So f is more sensitive to changes in y at (2, 1).",
      explanationAr: {
        summary: "نشتق بالنسبة لـ x مع تثبيت y: ∂f/∂x = 2xy، عند (2,1) = 2×2×1 = 4. ونشتق بالنسبة لـ y مع تثبيت x: ∂f/∂y = x² + 3، عند (2,1) = 4 + 3 = 7.",
        details: [
          "بما إن ∂f/∂y = 7 أكبر من ∂f/∂x = 4، فالدالة أكثر حساسية للتغير في y عند هذه النقطة."
        ],
        whyOthersWrong: "A عكس القيمتين، و C و D أخطاء في الاشتقاق الجزئي."
      }
    },
    {
      num: 13,
      questionEn: "Why is the Chain Rule the most important calculus rule in Deep Learning?",
      options: {
        A: "It replaces matrix multiplication in the forward pass",
        B: "Because a neural network is a long composite function, and the chain rule makes backpropagation possible",
        C: "It guarantees zero training loss in one step",
        D: "It converts classification into regression"
      },
      answer: "B",
      hintAr: "الشبكة العصبية العميقة عبارة عن دوال متداخلة جوه بعضها طبقة ورا طبقة (`f(g(h(x)))`). قاعدة السلسلة (`Chain Rule`) هي الأساس الرياضي لأي خوارزمية محورية بتحسب التدرجات لكل طبقة في التدريب؟",
      whyEn: "A neural network composes layers (input → layer 1 → layer 2 → ... → loss), and the chain rule multiplies local derivatives to compute gradients via backpropagation.",
      explanationAr: {
        summary: "الشبكة العصبية نفسها عبارة عن دالة مركبة طويلة (Input → Layer 1 → Layer 2 → ... → Loss)، وقاعدة السلسلة (Chain Rule) هي الفكرة الرياضية اللي بتخلّي خوارزمية Backpropagation ممكنة!",
        details: [
          "القانون: dy/dx = (dy/du) × (du/dx) — ويتسلسل لأي عدد من الطبقات."
        ],
        whyOthersWrong: "هي لا تستبدل ضرب المصفوفات (A) ولا تضمن خسارة صفر في خطوة (C) ولا تغير نوع المهمة (D)."
      }
    },
    {
      num: 14,
      questionEn: "Using the Chain Rule on y = (3x + 1)², what is dy/dx at x = 1?",
      options: {
        A: "8",
        B: "12",
        C: "24",
        D: "16"
      },
      answer: "C",
      hintAr: "طبّق قاعدة السلسلة على `y = (3x + 1)²`: اشتق القوس الخارجي `2(3x + 1)` واضرب في مشتقة ما بداخل القوس (`3`)، وبعدين عوّض بـ `x = 1`.",
      whyEn: "u = 3x + 1 (du/dx = 3), y = u² (dy/du = 2u) → dy/dx = 6(3x + 1). At x = 1: 6(4) = 24.",
      explanationAr: {
        summary: "الدالة الداخلية u = 3x + 1 مشتقتها 3، والدالة الخارجية y = u² مشتقتها 2u. إذن dy/dx = 2u × 3 = 6(3x + 1). عند x = 1: 6 × (3 + 1) = 6 × 4 = 24.",
        details: [
          "فخ شائع: لو نسيت تضرب في مشتقة ما بداخل القوس (3)، هتطلعلك 8 بدل 24!"
        ],
        whyOthersWrong: "8 (A) ناتج نسيان الضرب في مشتقة الداخل (3)، و 16 (D) هي قيمة y(1) نفسها مش مشتقتها."
      }
    },
    {
      num: 15,
      questionEn: "Using the Chain Rule, what is the derivative of y = sin(x²) with respect to x?",
      options: {
        A: "cos(x²)",
        B: "2x · cos(x²)",
        C: "2x · sin(x²)",
        D: "cos(2x)"
      },
      answer: "B",
      hintAr: "طبّق قاعدة السلسلة على `y = sin(x²)`: مشتقة الدالة الخارجية `sin(u)` هي `cos(u)`، واضربها في مشتقة الدالة الداخلية `u = x²`.",
      whyEn: "Inner u = x² (du/dx = 2x), outer y = sin(u) (dy/du = cos(u)) → dy/dx = 2x · cos(x²).",
      explanationAr: {
        summary: "مشتقة sin(u) هي cos(u)، ومشتقة الداخل u = x² هي 2x. نضربهم بقاعدة السلسلة: dy/dx = 2x · cos(x²).",
        details: [
          "الخطأ الأشهر هو نسيان ضرب 2x (الاختيار A) أو استبدال x² بـ 2x جوه الـ cos (الاختيار D)."
        ],
        whyOthersWrong: "A نسي مشتقة الداخل 2x، و C لم يشتق sin إلى cos، و D وضع المشتقة داخل الدالة المثلثية خطأً."
      }
    },
    {
      num: 16,
      questionEn: "Using the Chain Rule on f(x) = (2x + 3)³, what is f'(0)?",
      options: {
        A: "27",
        B: "54",
        C: "18",
        D: "6"
      },
      answer: "B",
      hintAr: "طبّق قاعدة السلسلة على `f(x) = (2x + 3)³`: مشتقة الخارج `3(2x + 3)²` مضروبة في مشتقة الداخل (`2`)، وبعدين عوّض بـ `x = 0`.",
      whyEn: "f'(x) = 3(2x + 3)² × 2 = 6(2x + 3)². At x = 0: 6(3²) = 6 × 9 = 54.",
      explanationAr: {
        summary: "مشتقة الخارج 3u² ومشتقة الداخل (2x + 3) هي 2، إذن f'(x) = 6(2x + 3)². عند x = 0: 6 × 3² = 6 × 9 = 54.",
        details: [
          "ده تمرين الـ Discussion في Slide 30 من المحاضرة التالتة!"
        ],
        whyOthersWrong: "27 (A) هي f(0) أو نتيجة نسيان الضرب في مشتقة الداخل (2)."
      }
    },
    {
      num: 17,
      questionEn: "In which direction does the gradient vector ∇f point, and in which direction does gradient descent move?",
      options: {
        A: "∇f points toward steepest decrease; gradient descent moves along +∇f",
        B: "∇f points toward steepest increase; gradient descent moves in the opposite direction (−∇f)",
        C: "∇f is always perpendicular to the slope; gradient descent moves randomly",
        D: "∇f only applies to single-variable functions"
      },
      answer: "B",
      hintAr: "متجه التدرج `∇f` بيشير دايماً لاتجاه أسرع «زيادة» للدالة (طلوع الجبل). وبما إن هدفنا في التدريب هو «تصغير» الخسارة، يبقى `Gradient Descent` بيمشي في نفس اتجاه `∇f` ولا عكسه؟",
      whyEn: "The gradient ∇f points in the direction of steepest ascent (increase), so gradient descent steps along −∇f to minimize loss fastest.",
      explanationAr: {
        summary: "متجه التدرج ∇f بيشير دايماً لاتجاه أسرع زيادة (Steepest increase)، وعشان إحنا عايزين نقلل الخسارة فـ Gradient Descent بتمشي في الاتجاه العكسي تماماً (−∇f)!",
        details: [
          "تذكر: +∇f = صعود لأعلى | −∇f = نزول لأسفل (تقليل الخسارة)."
        ],
        whyOthersWrong: "A عكس الإشارة تماماً، و C و D غير صحيحين."
      }
    },
    {
      num: 18,
      questionEn: "For f(x, y) = x² + y², what is the gradient ∇f at (3, 4), and which direction decreases f fastest?",
      options: {
        A: "∇f = (6, 8); steepest descent direction is (−6, −8)",
        B: "∇f = (9, 16); steepest descent direction is (−9, −16)",
        C: "∇f = (3, 4); steepest descent direction is (6, 8)",
        D: "∇f = (−6, −8); steepest descent direction is (6, 8)"
      },
      answer: "A",
      hintAr: "احسب المشتقتين الجزئيتين `(∂f/∂x, ∂f/∂y)` للدالة `f(x, y) = x² + y²` وعوّض بـ `(3, 4)` عشان تجيب `∇f`، وبعدين اعكس الإشارات (`−∇f`) عشان تجيب اتجاه أسرع نزول.",
      whyEn: "∇f = (2x, 2y) = (6, 8) at (3, 4), so moving in (−6, −8) decreases f fastest.",
      explanationAr: {
        summary: "∂f/∂x = 2x و ∂f/∂y = 2y، فعند النقطة (3, 4) يكون ∇f = (6, 8)، والاتجاه المعاكس لأسرع نزول هو −∇f = (−6, −8).",
        details: [
          "ده المثال المحلول في Slide 19 من المحاضرة التالتة."
        ],
        whyOthersWrong: "(9, 16) هما x² و y² مش المشتقات، و D عكس إشارة الـ Gradient."
      }
    },
    {
      num: 19,
      questionEn: "In a computational graph, what do the Forward Pass and Backward Pass compute respectively?",
      options: {
        A: "Forward: gradients right-to-left; Backward: values left-to-right",
        B: "Forward: values left-to-right; Backward: local gradients right-to-left using the chain rule",
        C: "Forward: hyperparameters; Backward: dataset splits",
        D: "Both passes only compute dot products"
      },
      answer: "B",
      hintAr: "الرسم البياني الحسابي (`Computational Graph`) بيمر بمشوارين: المشوار الأمامي (`Forward`) بيحسب قيم العمليات لحد الناتج النهائي، طب المشوار العكسي (`Backward`) بيحسب إيه باستخدام قاعدة السلسلة؟",
      whyEn: "Forward pass evaluates node values left-to-right; backward pass propagates local gradients right-to-left via the chain rule (like PyTorch Autograd).",
      explanationAr: {
        summary: "في الرسم الحسابي (Computational Graph): الـ Forward pass بتحسب قيم العقد من الشمال لليمين، والـ Backward pass بتحسب المشتقات/التدرجات من اليمين للشمال باستخدام قاعدة السلسلة — وده بالظبط أساس PyTorch Autograd.",
        details: [
          "الآلية دي واحدة سواء في رسم من 3 مدخلات أو شبكة عميقة فيها ملايين الأوزان."
        ],
        whyOthersWrong: "A عكس الاتجاهين والوظيفتين، و C و D غير صحيحين."
      }
    },
    {
      num: 20,
      questionEn: "In the worked computational graph f(x, y, z) = (x + y) × z with x = 2, y = −3, z = 4 (where q = x + y), what are the forward output f and the backward gradients ∂f/∂q and ∂f/∂z?",
      options: {
        A: "f = −4, ∂f/∂q = 4, ∂f/∂z = −1",
        B: "f = 4, ∂f/∂q = −1, ∂f/∂z = 4",
        C: "f = −20, ∂f/∂q = 2, ∂f/∂z = −3",
        D: "f = −4, ∂f/∂q = −1, ∂f/∂z = 4"
      },
      answer: "A",
      hintAr: "احسب الأول القيم الأمامية: `q = x + y` ثم `f = q × z` عند `x = 2, y = −3, z = 4`. وللرجوع الخلفي في عملية الضرب `f = q × z`، افتكر إن `∂f/∂q = z` و `∂f/∂z = q`!",
      whyEn: "Forward: q = 2 + (−3) = −1, f = (−1) × 4 = −4. Backward: ∂f/∂q = z = 4 and ∂f/∂z = q = −1.",
      explanationAr: {
        summary: "في الـ Forward: q = 2 + (−3) = −1، و f = q × z = (−1) × 4 = −4. وفي الـ Backward لبوابة الضرب (q × z)، مشتقة كل طرف هي قيمة الطرف التاني: ∂f/∂q = z = 4، و ∂f/∂z = q = −1!",
        details: [
          "وبما إن q = x + y (بوابة جمع مشتقتها 1)، بقاعدة السلسلة ∂f/∂x = ∂f/∂q × 1 = 4، و ∂f/∂y = 4."
        ],
        whyOthersWrong: "D عكس قيمتي ∂f/∂q و ∂f/∂z (تذكّر في الضرب: مشتقة الأول = التاني!)، و B و C قيم خاطئة."
      }
    }
  ]
});
