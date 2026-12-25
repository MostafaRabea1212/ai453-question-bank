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
            { titleEn: "Step 1: Formula", math: "‖v‖ = √(v₁² + v₂²)" },
            { titleEn: "Step 2: Substitute & Evaluate", math: "‖v‖ = √(4² + 3²) = √(16 + 9) = √25 = 5" }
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
            { titleEn: "Step 1: Formula", math: "a · b = a₁b₁ + a₂b₂" },
            { titleEn: "Step 2: Substitute & Evaluate", math: "a · b = (2 × 4) + (3 × 1) = 8 + 3 = 11" }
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
          introAr: "نفس المصفوفتين في السؤال السابق بترتيب معكوس لإثبات عدم الإبدال.",
          given: ["A = [[2, 0], [1, 3]]", "B = [[1, 4], [2, 1]]"],
          required: ["Calculate D = B × A."],
          steps: [
            { titleEn: "Step 1: Calculate D₁₁", math: "D₁₁ = (1 × 2) + (4 × 1) = 6" },
            { titleEn: "Step 2: Calculate D₁₂", math: "D₁₂ = (1 × 0) + (4 × 3) = 12" },
            { titleEn: "Step 3: Calculate D₂₁", math: "D₂₁ = (2 × 2) + (1 × 1) = 5" },
            { titleEn: "Step 4: Calculate D₂₂", math: "D₂₂ = (2 × 0) + (1 × 3) = 3" }
          ],
          finalAnswer: "D = B × A = [[6, 12], [5, 3]]",
          noteAr: "Important: A × B ≠ B × A — Matrix multiplication is not commutative (ضرب المصفوفات غير إبدالي)."
        },
        {
          type: "example",
          titleEn: "Question 5: Matrix Multiplication Dimensions",
          given: ["A = (2 × 3),  B = (3 × 2)"],
          required: ["Determine the dimensions of the result."],
          steps: [
            { titleEn: "Step 1: Dimension Rule", math: "(m × n) × (n × p)  →  (m × p)" },
            { titleEn: "Step 2: Substitute Dimensions", math: "(2 × 3) × (3 × 2)  →  (2 × 2)" }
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
            { titleEn: "Step 1: Differentiate (Power Rule)", math: "d/dx (xⁿ) = n xⁿ⁻¹  →  f'(x) = 2x − 2", noteAr: "باستخدام قاعدة القوى (`Power Rule`)." },
            { titleEn: "Step 2: Substitute x = 2.5", math: "f'(2.5) = 2(2.5) − 2 = 5 − 2 = 3" }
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
            { titleEn: "Step 1: Differentiate with respect to x (treat y as constant)", math: "∂f/∂x = 2xy", noteAr: "نعتبر `y` ثابتاً ونفاضل بالنسبة لـ `x`." },
            { titleEn: "Step 2: Differentiate with respect to y (treat x as constant)", math: "∂f/∂y = x² + 3", noteAr: "نعتبر `x` ثابتاً ونفاضل بالنسبة لـ `y`." },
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
            { titleEn: "Step 3: Apply Chain Rule & Substitute u", math: "dy/dx = (dy/du) × (du/dx) = 2u × 3 = 6u = 6(3x + 1)", noteAr: "ضربنا المشتقتين وعوضنا عن `u = 3x + 1`." },
            { titleEn: "Step 4: Evaluate at x = 1", math: "dy/dx = 6(3(1) + 1) = 6(4) = 24" }
          ],
          finalAnswer: "dy/dx = 24",
          noteAr: "الترجمة والشرح: المطلوب إيجاد المشتقة باستخدام قاعدة السلسلة ثم التعويض عند `x = 1`. سمّينا الدالة الداخلية `u = 3x + 1` والخارجية `y = u²`، فاضلنا كل واحدة لوحدها وضربناهم في بعض ثم عوضنا بـ `x = 1`."
        },
        {
          type: "example",
          titleEn: "Question 9: Chain Rule – Composite Function sin(x²)",
          given: ["y = sin(x²)"],
          required: ["Find the derivative with respect to x."],
          steps: [
            { titleEn: "Step 1: Identify inner function", math: "u = x²  →  du/dx = 2x" },
            { titleEn: "Step 2: Identify outer function", math: "y = sin(u)  →  dy/du = cos(u)" },
            { titleEn: "Step 3: Apply Chain Rule & Substitute u = x²", math: "dy/dx = (dy/du) × (du/dx) = cos(u) × 2x = 2x cos(x²)", noteAr: "عوضنا عن `u = x²` لنحصل على الناتج النهائي." }
          ],
          finalAnswer: "dy/dx = 2x cos(x²)",
          noteAr: "الترجمة والشرح: الدالة `sin(x²)` هي تركيب من دالتين (الداخلية `x²` والخارجية `sin`) — وتُعمّم قاعدة السلسلة بنفس الطريقة لثلاث دوال متداخلة أو أكثر (كما في الشبكات العصبية العميقة): مشتقة الخارجية `cos(u)` مضروبة في مشتقة الداخلية `2x`."
        },
        {
          type: "example",
          titleEn: "Question 10: Matrix Multiplication (2×3) × (3×2) — Full Solution (Slide 9)",
          given: [
            "A (2×3) = [[1, 2, 3], [4, 5, 6]]",
            "B (3×2) = [[7, 8], [9, 10], [11, 12]]"
          ],
          required: ["Calculate all 4 entries of C = A × B (2×2)."],
          steps: [
            { titleEn: "Step 1: Calculate C[0,0]", math: "C[0,0] = 1×7 + 2×9 + 3×11 = 7 + 18 + 33 = 58" },
            { titleEn: "Step 2: Calculate C[0,1]", math: "C[0,1] = 1×8 + 2×10 + 3×12 = 8 + 20 + 36 = 64" },
            { titleEn: "Step 3: Calculate C[1,0]", math: "C[1,0] = 4×7 + 5×9 + 6×11 = 28 + 45 + 66 = 139" },
            { titleEn: "Step 4: Calculate C[1,1]", math: "C[1,1] = 4×8 + 5×10 + 6×12 = 32 + 50 + 72 = 154" }
          ],
          finalAnswer: "C = [[58, 64], [139, 154]]",
          noteAr: "الترجمة والشرح: الحل الكامل لمثال Slide 9 لضرب مصفوفة `(2 × 3)` في `(3 × 2)` لإنتاج مصفوفة `(2 × 2)`؛ كل عنصر `C[i,j]` هو الضرب النقطي للصف `i` من `A` مع العمود `j` من `B` (باستخدام الترقيم الصفري `0-indexed`)."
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
      hintAr: {
        questionExplain: "السؤال بيسأل عن التعريف الحسابي الجوهري للشبكات العصبية (`At their computational core, what are neural networks?`) كما ورد في بداية المحاضرة الثالثة.",
        conceptClue: "افتكر التعريف الأول في `Slide 3`: كل طبقة في الشبكة بتضرب مصفوفة أوزان في المدخلات، وبعدها بتعدّي الناتج على دالة غير خطية (`Non-linear activation`)، وهكذا طبقة ورا طبقة في سلسلة! ده اللي بيخلي الشبكة تتعلم علاقات معقدة مش مجرد خط مستقيم.",
        watchOut: "احذر من اختيار يصف الشبكة بأنها «معادلة خطية واحدة بدون دوال تفعيل»! بدون الدوال غير الخطية، حتى `100` طبقة ورا بعض بتنهار وتبقى معادلة خطية واحدة بسيطة."
      },
      whyEn: "Slide 3 defines neural networks as chains of matrix multiplications interleaved with non-linear functions.",
      explanationAr: {
        questionExplain: "السؤال بيختبر فهمك للتعريف الحسابي الموجز والدقيق للشبكات العصبية في `Slide 3`، واللي بيربط بين شقي المحاضرة الثالثة: الجبر الخطي والتفاضل.",
        summary: "في جوهرها الحسابي، الشبكات العصبية عبارة عن سلاسل متتابعة من عمليات ضرب المصفوفات تتخللها دوال غير خطية (`Chains of matrix multiplications interleaved with non-linear functions`).",
        details: [
          "في كل طبقة، يتم ضرب متجه/مصفوفة المدخلات في مصفوفة الأوزان وإضافة الانحياز (`z = W·x + b`) — وده هو دور الجبر الخطي (`Matrix Multiplications`).",
          "بعد كل عملية ضرب مصفوفات، بنطبّق دالة تفعيل غير خطية (`Non-linear function` مثل `ReLU` أو `Sigmoid`) عشان نكسر الخطية؛ لأن بدونها حاصل ضرب مصفوفتين `W₂(W₁x) = (W₂W₁)x` يختزل لطبقة خطية واحدة بس!",
          "تكرار السلسلة دي (`Matrix Mult → Non-linearity → Matrix Mult → ...`) هو اللي بيخلّي الشبكة دالة مركبة عميقة بنقدر ندربها بقاعدة السلسلة (`Chain Rule`) وتنفذها كروت الشاشة `GPUs` بسرعة فائقة."
        ],
        whyOthersWrong: "• الاختيار (B): المعادلة الخطية الواحدة بدون دوال تفعيل (`without activation functions`) لا تصف الشبكات العصبية العميقة وتفشل في حل حتى مسائل بسيطة زي `XOR`.\n• الاختيار (C): خوارزميات الترتيب على الملفات النصية (`Sorting algorithms`) خوارزميات برمجية تقليدية ملهاش علاقة ببنية الشبكات العصبية.\n• الاختيار (D): قواعد البيانات المخزّن فيها قواعد `if-else` ثابتة دي أنظمة قواعد صريحة جامدة، عكس الشبكات العصبية اللي بتتعلم الأوزان من البيانات."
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
      hintAr: {
        questionExplain: "مسألة حسابية مباشرة على المتجهات: المطلوب حساب مقدار أو طول المتجه (`magnitude / length` — ويُرمز له `‖v‖`) للمتجه الثنائي `v = (4, 3)`.",
        conceptClue: "طبّق قانون طول المتجه (وهو نفسه نظرية فيثاغورس) من المحاضرة الثالثة: `‖v‖ = √(v₁² + v₂²)`. ربّع المركّبة الأولى `4`، وربّع المركّبة التانية `3`، واجمع المربعين، وبعدين ما تنساش تاخد الجذر التربيعي في الآخر!",
        watchOut: "الفخ الكلاسيكي إن الطالب يحسب مجموع المربعين `v₁² + v₂²` ويختار الرقم ده فوراً وينسى ياخد الجذر التربيعي `√`! وكمان ما تجمعش الرقمين جمع عادي ولا تضربهم في بعض."
      },
      whyEn: "‖v‖ = √(4² + 3²) = √(16 + 9) = √25 = 5.",
      explanationAr: {
        questionExplain: "السؤال تطبيق مباشر على قانون مقدار (طول) المتجه (`Vector Magnitude`) المأخوذ من المثال الأول في المحاضرة الثالثة للمتجه `v = (4, 3)`.",
        summary: "مقدار أو طول المتجه `v = (4, 3)` يساوي `5`؛ لأننا نطبّق قانون الجذر التربيعي لمجموع مربعات المركّبات `‖v‖ = √(4² + 3²) = √(16 + 9) = √25 = 5`.",
        details: [
          "القانون العام لمقدار (طول) أي متجه في `n` بُعد هو: `‖v‖ = √(v₁² + v₂² + ... + vₙ²)`، وده المعروف باسم المعيار الإقليدي (`L2 norm / Euclidean length`).",
          "بالتعويض بمركّبات المتجه المعطى `v₁ = 4` و `v₂ = 3`: نربّع كل مركّبة (`4² = 16` و `3² = 9`)، ثم نجمع المربعين (`16 + 9 = 25`)، وأخيراً نأخذ الجذر التربيعي `√25 = 5`.",
          "التفسير الهندسي: المتجه `(4, 3)` هو سهم يبدأ من نقطة الأصل `(0, 0)` وينتهي عند النقطة `(4, 3)`، فبيشكّل وتر مثلث قائم ضلعاه `4` و `3` (مثلث فيثاغورس الشهير `3–4–5`)، وبنستخدم طول المتجه في التعلم العميق لقياس حجم التدرجات وتنظيم الأوزان (`L2 Regularization`)."
        ],
        whyOthersWrong: "• الاختيار (A): `7` هي ناتج الجمع العادي `4 + 3` (مسافة مانهاتن `L1`)، مش الطول الإقليدي `‖v‖`.\n• الاختيار (C): `12` هي حاصل ضرب المركّبتين `4 × 3`، وده مش قانون طول المتجه.\n• الاختيار (D): `25` هي مجموع المربعين `4² + 3² = ‖v‖²` قبل أخذ الجذر التربيعي!"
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
      hintAr: {
        questionExplain: "مسألة حسابية مباشرة: المطلوب حساب «الضرب النقطي» (`dot product` — ويُرمز له `a · b`) للمتجهين `a = (2, 3)` و `b = (4, 1)`.",
        conceptClue: "طبّق قانون الضرب النقطي: `a · b = a₁b₁ + a₂b₂`. اضرب العنصر الأول من `a` في العنصر الأول من `b`، واضرب العنصر التاني من `a` في العنصر التاني من `b`، ثم اجمع الناتجين في رقم واحد (كمية قياسية `Scalar`)!",
        watchOut: "خلّي بالك ما تضربش بالعكس (الأول في التاني والتاني في الأول)، وما تضربش الأربع أرقام كلهم في بعض، وما تجمعش كل الأرقام جمع عادي!"
      },
      whyEn: "a · b = (2 × 4) + (3 × 1) = 8 + 3 = 11.",
      explanationAr: {
        questionExplain: "السؤال تطبيق مباشر على قانون الضرب النقطي (`Dot Product`) من السؤال التاني المحلول في المحاضرة الثالثة لمتجهين في بعدين: `a = (2, 3)` و `b = (4, 1)`.",
        summary: "حاصل الضرب النقطي للمتجهين `a = (2, 3)` و `b = (4, 1)` يساوي `11`؛ لأننا نضرب كل عنصر في مقابله ثم نجمع النواتج: `(2 × 4) + (3 × 1) = 8 + 3 = 11`.",
        details: [
          "الخطوة 1 — كتابة القانون: الضرب النقطي لمتجهين من نفس الطول هو مجموع حواصل ضرب العناصر المتناظرة `a · b = Σ aᵢbᵢ = a₁b₁ + a₂b₂`.",
          "الخطوة 2 — التعويض والضرب: نضرب المركّبة الأولى في الأولى `2 × 4 = 8`، والمركّبة التانية في التانية `3 × 1 = 3`.",
          "الخطوة 3 — الجمع والمعنى: نجمع الناتجين `8 + 3 = 11`. لاحظ إن الضرب النقطي دايماً بيطلع «كمية قياسية» (`Scalar` — رقم واحد مفرد) بتقيس مدى توافق اتجاه المتجهين.",
          "ربط بالتعلم العميق: بالظبط بنفس الحساب البسيط ده بتحسب كل خلية عصبية (`Neuron`) مجموعها الموزون `w · x` بضرب متجه الأوزان في متجه مدخلاتها!"
        ],
        whyOthersWrong: "• الاختيار (A): `10` هي ناتج جمع كل الأرقام `2 + 3 + 4 + 1` بدل ضرب العناصر المتقابلة ثم جمعها.\n• الاختيار (C): `14` بتطلع لو ضربت بالعكس `(2 × 1) + (3 × 4) = 2 + 12 = 14` (خطأ في ترتيب مطابقة العناصر!).\n• الاختيار (D): `24` هي ناتج ضرب الأربع أرقام كلهم في بعض `2 × 3 × 4 × 1`، وده مش قانون الضرب النقطي."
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
      hintAr: {
        questionExplain: "السؤال بيسأل عن المعنى الهندسي (`geometrically`) لحالة خاصة مهمة: لو كان الضرب النقطي لمتجهين غير صفريين يساوي صفر (`a · b = 0`)، إيه العلاقة الهندسية بين المتجهين دول في الفراغ؟",
        conceptClue: "اكتب الصيغة الهندسية للضرب النقطي من المحاضرة الثالثة: `a · b = ‖a‖ · ‖b‖ · cos(θ)`. بما إن المتجهين غير صفريين (يعني `‖a‖ > 0` و `‖b‖ > 0`)، فالطريقة الوحيدة عشان حاصل الضرب يساوي `0` هي إن `cos(θ) = 0`. إيه الزاوية `θ` اللي جيب تمامها صفر؟",
        watchOut: "ما تخلطش بين `cos(0°) = 1` (نفس الاتجاه ← ضرب نقطي موجب وكبير) وبين `cos(90°) = 0` (ضرب نقطي = صفر)! وكمان التعامد ملوش علاقة بطول المتجهين."
      },
      whyEn: "Since a · b = ‖a‖ ‖b‖ cos(θ), a · b = 0 implies cos(θ) = 0 (θ = 90°), so the vectors are orthogonal.",
      explanationAr: {
        questionExplain: "السؤال بيختبر فهمك للمعنى الهندسي للضرب النقطي (`Dot Product`) وتعريف المتجهات المتعامدة (`Orthogonal Vectors`) في `Part 1` من المحاضرة الثالثة.",
        summary: "لما يساوي الضرب النقطي لمتجهين غير صفريين صفراً (`a · b = 0`)، فده معناه هندسياً إن الزاوية بينهما `90°` أي إنهما متعامدان (`perpendicular / orthogonal`).",
        details: [
          "من الصيغة الهندسية للضرب النقطي: `a · b = ‖a‖ · ‖b‖ · cos(θ)` حيث `θ` هي الزاوية المحصورة بين المتجهين.",
          "بما إن المتجهين غير صفريين (`‖a‖ ≠ 0` و `‖b‖ ≠ 0`)، فإن `a · b = 0` تقتضي بالضرورة إن `cos(θ) = 0`، وده بيحصل لما `θ = 90°` (زاوية قائمة).",
          "احفظ الحالات التلاتة لإشارة الضرب النقطي: لو `a · b > 0` يبقى المتجهين في اتجاه متقارب (زاوية حادة)، ولو `a · b = 0` يبقى متعامدين (لا تشابه في الاتجاه، زي `(1, 0)` و `(0, 1)`)، ولو `a · b < 0` يبقى في اتجاهين متضادين (زاوية منفرجة)."
        ],
        whyOthersWrong: "• الاختيار (A): لو المتجهان بيشاوروا في نفس الاتجاه تماماً تبقى الزاوية `0°` و `cos(0°) = 1`، فيكون الضرب النقطي أكبر قيمة موجبة (`+‖a‖‖b‖`) مش صفر!\n• الاختيار (C): التعامد بيعتمد على الزاوية `90°` فقط، وأي متجهين متعامدين بأي أطوال (مثلاً `(5, 0)` و `(0, 10)`) ضربهم النقطي صفر ومش شرط طولهم يكون `1`.\n• الاختيار (D): وجود متجهات متعامدة في شبكة عصبية طبيعي تماماً؛ ببساطة بيدّي مجموعاً موزوناً يساوي صفر قبل إضافة الـ `Bias` ومفيش أي مانع من ضربهم."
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
      hintAr: {
        questionExplain: "السؤال بيربط بين الجبر الخطي والشبكات العصبية: إيه العملية في الجبر الخطي اللي بتكافئ بالظبط «المجموع الموزون» (`weighted sum Σ wᵢxᵢ`) اللي بتحسبه «خلية عصبية واحدة» (`a single neuron`)؟",
        conceptClue: "بص على المعادلة `w₁x₁ + w₂x₂ + ... + wₙxₙ`: إحنا بناخد متجه الأوزان `w` ومتجه المدخلات `x`، وبنضرب كل عنصر في نظيره ونجمع النواتج في رقم واحد. راجع اسم العملية دي بالظبط في `Slide 4–14` و `Slide 24`!",
        watchOut: "فرّق بين مقياس العملية: خلية واحدة = عملية بين متجهين (`w` و `x`)، أما طبقة كاملة من خلايا كتير = ضرب مصفوفات! وما تخلطش عمليات الجبر الخطي بعمليات التفاضل (`partial derivative`)."
      },
      whyEn: "Every neuron's weighted sum Σ wᵢxᵢ is literally the dot product w · x, and a full layer computes many dot products at once via matrix multiplication.",
      explanationAr: {
        questionExplain: "السؤال بيختبر فهمك للرابط الذهبي في المحاضرة الثالثة (`Slides 4–14 & 24`): إزاي المعادلة الحسابية لخلية عصبية واحدة بتتكتب بوضوح في لغة الجبر الخطي.",
        summary: "المجموع الموزون `Σ wᵢxᵢ` اللي بتحسبه الخلية العصبية الواحدة هو بالظبط «الضرب النقطي» (`dot product`) بين متجه الأوزان `w` ومتجه المدخلات `x` (`w · x`).",
        details: [
          "لما يكون عندك `n` مدخلات `x = (x₁, x₂, ..., xₙ)` ولكل مدخل وزن `w = (w₁, w₂, ..., wₙ)`، الخلية بتحسب `w₁x₁ + w₂x₂ + ... + wₙxₙ`، وده التعريف الحرفي لـ `w · x`.",
          "النظرة الهندسية العميقة: بما إن الضرب النقطي بيقيس مدى توافق الاتجاهين، فكل خلية عصبية كأنها «كاشف أنماط» بيطلع رقم كبير كل ما المدخل `x` شابه النمط المخزّن في متجه أوزانها `w`!",
          "التعميم المهم من `Slide 24`: خلية عصبية واحدة = ضرب نقطي (`Dot Product`) | طبقة كاملة من `m` خلية = ضرب مصفوفات (`Matrix Multiplication`) بيحسب الـ `m` ضرب نقطي كلهم دفعة واحدة!"
        ],
        whyOthersWrong: "• الاختيار (B): المشتقة الجزئية (`partial derivative`) عملية تفاضل بنستخدمها في الـ `Backward Pass` لحساب التدرجات، مش المجموع الموزون في الـ `Forward Pass`.\n• الاختيار (C): المحدد (`determinant`) رقم يُحسب للمصفوفات المربعة فقط لقياس قابلية الانعكاس وتغير الحجم، ملوش علاقة بحساب الخلية العصبية.\n• الاختيار (D): مدوّر المصفوفة (`matrix transpose`) مجرد تبديل الصفوف بالأعمدة بدون أي ضرب أو جمع للأوزان في المدخلات."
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
      hintAr: {
        questionExplain: "مسألة على أبعاد ضرب المصفوفات: عندنا المصفوفة `A` أبعادها `(2 × 3)` والمصفوفة `B` أبعادها `(3 × 2)`. المطلوب تحديد أبعاد مصفوفة الناتج `C = A × B`.",
        conceptClue: "طبّق قاعدة الأبعاد القياسية من المحاضرة الثالثة: عند ضرب مصفوفة `(m × n)` في مصفوفة `(n × p)`، نتأكد الأول إن البعدين الداخليين (`n` و `n`) متساويين (يبقى الضرب معرف)، وبعدها نشيلهم وناخد البعدين الخارجيين `(m × p)` كأبعاد للناتج!",
        watchOut: "ركّز كويس في ترتيب الضرب المطلوب: السؤال طالب `A × B` مش `B × A`! لو عكست الترتيب هيطلعلك أبعاد خارجية مختلفة تماماً (وده أحد الاختيارات الفخ)!"
      },
      whyEn: "An (m × n) matrix times an (n × p) matrix produces an (m × p) matrix: (2 × 3) × (3 × 2) → (2 × 2).",
      explanationAr: {
        questionExplain: "السؤال تطبيق مباشر على قاعدة أبعاد ضرب المصفوفات (`Question 5` في المحاضرة الثالثة) للمصفوفتين `A (2 × 3)` و `B (3 × 2)` بالترتيب `C = A × B`.",
        summary: "بتطبيق القاعدة `(m × n) × (n × p) = (m × p)` على `(2 × 3) × (3 × 2)`، الرقمين الداخليين متساويين (`3 = 3`) فالضرب معرف، والرقمين الخارجيين يدّوا أبعاد الناتج `2 × 2`.",
        details: [
          "القاعدة الذهبية: نكتب أبعاد المصفوفتين جنب بعض بنفس ترتيب الضرب المطلوب: `(2 × 3) × (3 × 2)`.",
          "فحص الشرط الداخلي: عدد أعمدة المصفوفة الأولى `A` يساوي `3`، وعدد صفوف المصفوفة التانية `B` يساوي `3` — بما إنهما متساويان فالضرب معرّف وممكن رياضياً.",
          "قراءة أبعاد الناتج من الخارج: نلغي الرقمين الداخليين (`3`) وناخد الرقمين الخارجيين (صفوف الأولى × أعمدة التانية) ← إذن `C` أبعادها `2 × 2`.",
          "مقارنة وتطبيق عملي: لو عكست الترتيب وحسبت `B × A = (3 × 2) × (2 × 3)` كانت الأبعاد هتطلع `3 × 3`! والقاعدة دي أساسية جداً لتتبع أشكال البيانات (`Tensor Shapes`) عبر طبقات الشبكات العصبية في `PyTorch`."
        ],
        whyOthersWrong: "• الاختيار (A): `3 × 3` هي أبعاد `B × A` (`(3 × 2) × (2 × 3)`) مش `A × B` المطلوبة في السؤال!\n• الاختيار (B): `2 × 3` هي أبعاد المصفوفة `A` الأصلية، وليست أبعاد حاصل الضرب.\n• الاختيار (D): ادّعاء إن الناتج غير معرف (`Undefined`) غلط، لأن الشرط `columns(A) = rows(B) = 3` متحقق تماماً."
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
      hintAr: {
        questionExplain: "السؤال بيسأل عن الشرط الضروري اللي لازم يتحقق (`MUST hold`) عشان عملية ضرب المصفوفتين `A · B` تكون معرّفة وممكنة رياضياً.",
        conceptClue: "افتكر إزاي بنحسب كل عنصر في `A · B`: بنضرب صف من المصفوفة الأولى `A` ضرب نقطي في عمود من المصفوفة التانية `B`. طول الصف في `A` بيساوي عدد أعمدة `A`، وطول العمود في `B` بيساوي عدد صفوف `B` — وعشان الضرب النقطي ينفع لازم الطولين دول يتساووا!",
        watchOut: "ما تتلخبطش بين شرط ضرب المصفوفات وبين شرط جمع المصفوفات (`identical dimensions`)، وما تعكسش الأعمدة والصفوف: دايماً البعد التاني للأولى = البعد الأول للتانية!"
      },
      whyEn: "Columns of A must equal rows of B so each row of A has the same length as each column of B for the dot product.",
      explanationAr: {
        questionExplain: "السؤال بيختبر فهمك للشرط الرياضي الأساسي لتعريف ضرب المصفوفات `A · B` (`Matrix Multiplication Compatibility Condition`)، وده شرط حيوي جداً في تصميم طبقات الشبكات العصبية (عشان ميتطلعلكش `Shape Mismatch Error` في `PyTorch`!).",
        summary: "عشان يكون الضرب `A · B` معرفاً، يجب أن يساوي عدد أعمدة المصفوفة الأولى `A` عدد صفوف المصفوفة التانية `B` (`columns of A = rows of B`).",
        details: [
          "لو أبعاد `A` هي `(m × n)` وأبعاد `B` هي `(k × p)`، فكل صف في `A` بيحتوي على `n` عنصر (عدد الأعمدة)، وكل عمود في `B` بيحتوي على `k` عنصر (عدد الصفوف).",
          "بما إن كل عنصر `Cᵢⱼ` هو الضرب النقطي للصف `i` من `A` مع العمود `j` من `B`، فلازم يتساوى طول الصف مع طول العمود، أي `n = k`.",
          "أهمية عملية في `PyTorch`: لو عندك دفعة من `32` صورة كل واحدة بـ `784` خاصية `(32 × 784)` وعايز تضربها في مصفوفة أوزان طبقة فيها `128` خلية، لازم مصفوفة الأوزان تكون `(784 × 128)` عشان الـ `784` الداخلي يطابق ويطلعلك `(32 × 128)`!"
        ],
        whyOthersWrong: "• الاختيار (A): مش شرط أبداً إن المصفوفتين يكونوا مربعتين؛ بدليل إننا لسه ضاربين `(2 × 3) × (3 × 2)` في السؤال اللي فات وطلع ناتج صحيح.\n• الاختيار (C): عكس الشرط تماماً (`rows of A = columns of B`)؛ لو `A` أبعادها `2 × 5` و `B` أبعادها `3 × 2` فصفوف `A` = أعمدة `B` = `2` ومع ذلك `A · B` غير معرف!\n• الاختيار (D): تطابق الأبعاد التام (`identical dimensions`) هو شرط جمع وطرح المصفوفات، مش شرط ضربها (مثلاً `(2 × 3) · (2 × 3)` غير معرف للضرب!)."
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
      hintAr: {
        questionExplain: "مسألة حسابية ومفاهيمية من المحاضرة الثالثة: عندنا مصفوفتين مربعتين `A = [[2, 0], [1, 3]]` و `B = [[1, 4], [2, 1]]`، والسؤال بيسأل: أي عبارة من العبارات الأربعة صحيحة (`TRUE`) بخصوص `A × B` و `B × A`؟",
        conceptClue: "تقدر تحسمها في `10` ثواني بس! احسب أول عنصر فوق على الشمال (`الصف 1 × العمود 1`) في `A × B`: اضرب `(2, 0) · (1, 2)`، وبعدين احسب أول عنصر فوق على الشمال في `B × A`: اضرب `(1, 4) · (2, 1)`. قارن الرقمين وشوف هل ضرب المصفوفات إبدالي (`commutative`) ولا لأ، ومين فيهم هو ناتج `A × B`!",
        watchOut: "في الأرقام العادية `3 × 5 = 5 × 3` (إبدالي)، لكن أوعى تفترض إن ده ينطبق على المصفوفات حتى لو الاتنين مربعتين `2 × 2`! وكمان اتأكد إنك ما عكستش مصفوفة `A × B` بمصفوفة `B × A`."
      },
      whyEn: "A × B = [[2, 8], [7, 7]] and B × A = [[6, 12], [5, 3]], demonstrating that A × B ≠ B × A.",
      explanationAr: {
        questionExplain: "السؤال بيجمع بين السؤالين `3` و `4` المحلولين في المحاضرة الثالثة لإثبات خاصية جوهرية في الجبر الخطي باستخدام `A = [[2, 0], [1, 3]]` و `B = [[1, 4], [2, 1]]`: هل ضرب المصفوفات إبدالي أم لا؟",
        summary: "العبارة الصحيحة هي إن `A × B = [[2, 8], [7, 7]]` بينما `B × A = [[6, 12], [5, 3]]` — وده يثبت بالأرقام إن ضرب المصفوفات غير إبدالي (`A × B ≠ B × A`).",
        details: [
          "حساب `A × B` (صف من `A` × عمود من `B`): `C₁₁ = 2×1 + 0×2 = 2`، `C₁₂ = 2×4 + 0×1 = 8`، `C₂₁ = 1×1 + 3×2 = 7`، `C₂₂ = 1×4 + 3×1 = 7` ← الناتج `[[2, 8], [7, 7]]`.",
          "حساب `B × A` (صف من `B` × عمود من `A`): `D₁₁ = 1×2 + 4×1 = 6`، `D₁₂ = 1×0 + 4×3 = 12`، `D₂₁ = 2×2 + 1×1 = 5`، `D₂₂ = 2×0 + 1×3 = 3` ← الناتج `[[6, 12], [5, 3]]`.",
          "بما إن المصفوفتين الناتجتين مختلفتين تماماً رغم إن `A` و `B` مربعتان `2 × 2`، فده يثبت إن الترتيب في ضرب المصفوفات جوهري جداً (`NOT commutative`) — ولذلك ترتيب الطبقات في الشبكة العصبية (`W₂ · (W₁ · x)`) مينفعش يتبدل!"
        ],
        whyOthersWrong: "• الاختيار (A): يدّعي إن `A × B = B × A = [[2, 8], [7, 7]]`، وده خطأ حسابي لأن `B × A` طلعت `[[6, 12], [5, 3]]`.\n• الاختيار (C): كتب إن `A × B = [[6, 12], [5, 3]]`، والحقيقة إن المصفوفة دي هي ناتج `B × A` مش `A × B`!\n• الاختيار (D): يدّعي إن ضرب المصفوفات إبدالي دائماً لمصفوفات `2 × 2`، والمثال ده نفسه مثال مضاد قاطع يثبت بطلان الكلام ده."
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
      hintAr: {
        questionExplain: "مسألة حسابية من `Slide 9`: في مثال ضرب `(2 × 3) × (3 × 2)` حيث `A = [[1, 2, 3], [4, 5, 6]]` و `B = [[7, 8], [9, 10], [11, 12]]`، المطلوب حساب قيمة العنصر الأول `C[0, 0]` (الصف الأول رقم `0` والعمود الأول رقم `0`).",
        conceptClue: "عشان تحسب العنصر `C[0, 0]` في حاصل الضرب `C = A × B`، خد الصف رقم `0` من `A` (`[1, 2, 3]`) وخد العمود رقم `0` من `B` (العناصر الرأسية `[7, 9, 11]`)، واعمل بينهم ضرب نقطي: `1×7 + 2×9 + 3×11`.",
        watchOut: "خلّي بالك من فخّين مهمين: الأول إن الأربع اختيارات كلهم هما الأربع عناصر الحقيقية للمصفوفة الناتجة `C`، فلو لخبطت رقم الصف أو العمود هتلاقي رقمك موجود في الاختيارات! والتاني إنك تقرأ عمود `B` رأسياً (`7, 9, 11`) مش صفاً أفقياً!"
      },
      whyEn: "C[0,0] = 1×7 + 2×9 + 3×11 = 7 + 18 + 33 = 58.",
      explanationAr: {
        questionExplain: "السؤال تطبيق مباشر على مثال `Slide 9` (السؤال العاشر في المحاضرة الثالثة) لضرب مصفوفة `A (2 × 3)` في مصفوفة `B (3 × 2)` وحساب العنصر الأول `C[0, 0]` بترقيم يبدأ من الصفر.",
        summary: "العنصر `C[0, 0]` هو الضرب النقطي للصف الأول من `A` `[1, 2, 3]` في العمود الأول من `B` `[7, 9, 11]`: `(1 × 7) + (2 × 9) + (3 × 11) = 7 + 18 + 33 = 58`.",
        details: [
          "القاعدة العامة لضرب المصفوفات: العنصر `C[i, j]` بيجي من حساب الضرب النقطي للصف رقم `i` في المصفوفة الأولى `A` مع العمود رقم `j` في المصفوفة التانية `B` (`Cᵢⱼ = Σₖ Aᵢₖ Bₖⱼ`).",
          "لحساب `C[0, 0]` (بترقيم يبدأ من `0` زي `Python/NumPy`): نأخذ الصف الأول من `A` وهو `[1, 2, 3]`، ونأخذ العمود الأول من `B` رأسياً وهو `[7, 9, 11]`.",
          "نضرب العناصر المتقابلة ونجمعها: `(1 × 7) + (2 × 9) + (3 × 11) = 7 + 18 + 33 = 58`.",
          "للتأكيد والمراجعة من `Slide 9`: أبعاد الناتج هي `(2 × 3) × (3 × 2) → (2 × 2)`، والمصفوفة الكاملة هي `C = [[58, 64], [139, 154]]`."
        ],
        whyOthersWrong: "• الاختيار (B): `64` هو قيمة العنصر `C[0, 1]` (الصف `0` من `A` × العمود `1` من `B`: `1×8 + 2×10 + 3×12 = 64`).\n• الاختيار (C): `139` هو قيمة العنصر `C[1, 0]` (الصف `1` من `A` × العمود `0` من `B`: `4×7 + 5×9 + 6×11 = 139`).\n• الاختيار (D): `154` هو قيمة العنصر `C[1, 1]` (الصف `1` من `A` × العمود `1` من `B`: `4×8 + 5×10 + 6×12 = 154`)."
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
      hintAr: {
        questionExplain: "السؤال بيسأل عن الوجهين المتكاملين للمشتقة التفاضلية (`derivative`): إيه هي «النظرة الهندسية» (`geometric view`) وإيه هي «النظرة الجبرية» (`algebraic view`) للمشتقة؟",
        conceptClue: "تخيّل إنك عملت زوم كبير جداً على منحنى دالة عند نقطة معينة: هندسياً المنحنى بيبان كخط مستقيم بيلمس النقطة دي (والمشتقة هي ميل الخط ده)، وجبرياً المشتقة بتقيس الدالة بتتغير بسرعة قد إيه في اللحظة دي بالذات لكل تغيير متناهي الصغر في المدخل.",
        watchOut: "ما تتلخبطش بين «المشتقة» (`Derivative`) وبين «التكامل» (`Integral` اللي معناه المساحة تحت المنحنى `area under the curve`)، ولا تخلطها بمفاهيم الجبر الخطي زي طول المتجه!"
      },
      whyEn: "Geometrically, the derivative is the slope of the tangent line; algebraically, it is the instantaneous rate of change.",
      explanationAr: {
        questionExplain: "السؤال بيختبر فهمك لتعريف المشتقة التفاضلية (`Derivative` — `Slide 12`) من زاويتين متكاملتين: النظرة الهندسية على الرسم البياني والنظرة الجبرية كمعدل تغيّر.",
        summary: "هندسياً (`Geometric`): المشتقة هي «ميل خط المماس» (`slope of the tangent line`) للمنحنى عند نقطة معينة؛ وجبرياً (`Algebraic`): هي «معدل التغير اللحظي» (`instantaneous rate of change`) للدالة.",
        details: [
          "النظرة الهندسية: لو رسمت خط مماس يلمس منحنى `f(x)` عند النقطة `x`، فميله (`Slope`) هو `f'(x)` — لو موجب المنحنى طالع لفوق، لو سالب نازل لتحت، ولو صفر يبقى واقف عند قمة أو قاع!",
          "النظرة الجبرية: `f'(x) = lim(h→0) [f(x + h) − f(x)] / h`، وده بيقيس حساسية الخرج `f(x)` لتغيير متناهي الصغر في المدخل `x`.",
          "ربط مباشر بالتعلم العميق (`Slide 12`): مشتقة دالة الخسارة بالنسبة لوزن معين `∂L/∂w` بتقولنا بالظبط الخسارة هتزيد ولا هتقل وبمقدار قد إيه لو زقّينا الوزن `w` زقّة صغيرة!"
        ],
        whyOthersWrong: "• الاختيار (A): المساحة تحت المنحنى (`area under the curve`) هي المعنى الهندسي لـ التكامل (`Integral`) مش المشتقة، ومجموع المدخلات مش تعريفها الجبري.\n• الاختيار (C): طول المتجه والضرب النقطي مفاهيم من الجبر الخطي (`Linear Algebra`) للمتجهات، وليست تعريف المشتقة في التفاضل.\n• الاختيار (D): المسافة بين مصفوفتين ومتوسط الخطأ لا يعبّران عن المعنى الهندسي أو الجبري للمشتقة التفاضلية."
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
      hintAr: {
        questionExplain: "مسألة تفاضل مباشرة من المحاضرة الثالثة: عندنا الدالة التربيعية `f(x) = x² − 2x + 1`، والمطلوب إيجاد قيمة مشتقتها الأولى `f'(x)` عند النقطة `x = 2.5`.",
        conceptClue: "حلّها على خطوتين: أولاً هات المشتقة `f'(x)` حد بحد باستخدام قاعدة القوى (`d/dx(xⁿ) = n·xⁿ⁻¹`)، وافتكر إن مشتقة الثابت (`+1`) تساوي صفر. ثانياً عوّض بقيمة `x = 2.5` جوه المشتقة `f'(x)` مش جوه `f(x)`!",
        watchOut: "الفخ الأشهر هنا إنك تعوّض بـ `x = 2.5` في الدالة الأصلية `f(x)` بدل ما تعوّض في المشتقة `f'(x)` (والناتج ده موجود فعلاً كاختيار فخ!). وكمان انتبه لإشارة الطرح في `−2x`!"
      },
      whyEn: "f'(x) = 2x − 2; at x = 2.5, f'(2.5) = 2(2.5) − 2 = 5 − 2 = 3.",
      explanationAr: {
        questionExplain: "السؤال تطبيق مباشر على قاعدة القوى في التفاضل (`Power Rule` — السؤال السادس المحلول في `Slide 12`): إيجاد المشتقة الأولى للدالة `f(x) = x² − 2x + 1` ثم حساب قيمتها عند `x = 2.5`.",
        summary: "قيمة المشتقة عند `x = 2.5` تساوي `3`؛ لأننا بتطبيق قاعدة القوى نحصل على `f'(x) = 2x − 2`، وبالتعويض بـ `x = 2.5` يكون `f'(2.5) = 2(2.5) − 2 = 5 − 2 = 3`.",
        details: [
          "الخطوة 1 — الاشتقاق حد بحد باستخدام قاعدة القوى `d/dx(xⁿ) = n·xⁿ⁻¹`: مشتقة `x²` هي `2x`، ومشتقة `−2x` هي `−2`، ومشتقة العدد الثابت `+1` هي `0` ← فتصبح المشتقة `f'(x) = 2x − 2`.",
          "الخطوة 2 — التعويض بقيمة `x = 2.5` داخل المشتقة: `f'(2.5) = 2 × 2.5 − 2 = 5 − 2 = 3`.",
          "المعنى الهندسي (`Slide 12`): الدالة دي هي نفسها القطع المكافئ `(x − 1)²` اللي قاعه (أقل قيمة له) عند `x = 1` حيث `f'(1) = 0`؛ وعند `x = 2.5` إحنا على الجانب الصاعد يمين القاع، وميل المماس يساوي `+3` يعني الدالة بتزيد بمعدل `3` وحدات لكل وحدة زيادة في `x`."
        ],
        whyOthersWrong: "• الاختيار (A): `2.25` هي قيمة الدالة الأصلية نفسها `f(2.5) = (2.5)² − 2(2.5) + 1 = 6.25 − 5 + 1 = 2.25`، مش قيمة المشتقة `f'(2.5)`!\n• الاختيار (C): `5` هي قيمة `2 × 2.5` فقط بعد نسيان طرح الحد `−2` الناتج من اشتقاق `−2x`.\n• الاختيار (D): `7` بتطلع لو غلطت في الإشارة وجمعت `5 + 2` بدل ما تطرح `5 − 2`!"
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
      hintAr: {
        questionExplain: "مسألة على المشتقات الجزئية (`partial derivatives`): للدالة ذات المتغيرين `f(x, y) = x²y + 3y`، المطلوب حساب المشتقتين الجزئيتين `∂f/∂x` و `∂f/∂y` ثم تقييمهما عند النقطة `(x = 2, y = 1)`.",
        conceptClue: "قاعدة المشتقة الجزئية بسيطة جداً: عشان تحسب `∂f/∂x` اعتبر `y` كأنه رقم ثابت وفاضل بالنسبة لـ `x` بس (فيختفي الحد `+ 3y` لأنه ثابت بالنسبة لـ `x`)! وعشان تحسب `∂f/∂y` اعتبر `x` ثابت وفاضل بالنسبة لـ `y` بس (فتنزل معاملات `y`). بعدها عوّض بـ `x = 2, y = 1`.",
        watchOut: "احذر من فخّين: الأول عكس الترتيب بين `∂f/∂x` و `∂f/∂y` في الاختيارات! والتاني إنك تنسى الحد `+ 3` لما تشتق `3y` بالنسبة لـ `y`!"
      },
      whyEn: "∂f/∂x = 2xy → 2(2)(1) = 4; ∂f/∂y = x² + 3 → 2² + 3 = 7. So f is more sensitive to changes in y at (2, 1).",
      explanationAr: {
        questionExplain: "السؤال تطبيق مباشر على المشتقات الجزئية (`Partial Derivatives` — السؤال السابع المحلول في `Slide 14`) للدالة `f(x, y) = x²y + 3y` عند النقطة `(x = 2, y = 1)`.",
        summary: "المشتقة الجزئية بالنسبة لـ `x` هي `∂f/∂x = 2xy` وقيمتها عند `(2, 1)` تساوي `4`؛ والمشتقة الجزئية بالنسبة لـ `y` هي `∂f/∂y = x² + 3` وقيمتها عند `(2, 1)` تساوي `7`.",
        details: [
          "الخطوة 1 — حساب `∂f/∂x` (نثبّت `y` كرقم ثابت): مشتقة `x²y` بالنسبة لـ `x` هي `2xy`، ومشتقة `3y` بالنسبة لـ `x` هي `0` (لأن مفيهاش `x`) ← `∂f/∂x = 2xy`.",
          "الخطوة 2 — حساب `∂f/∂y` (نثبّت `x` كرقم ثابت): مشتقة `x²y` بالنسبة لـ `y` هي `x²`، ومشتقة `3y` بالنسبة لـ `y` هي `3` ← `∂f/∂y = x² + 3`.",
          "الخطوة 3 — التعويض عند `x = 2, y = 1`: `∂f/∂x = 2(2)(1) = 4`، و `∂f/∂y = 2² + 3 = 4 + 3 = 7`.",
          "معنى النتيجة (`Slide 14`): بما إن `7 > 4`، الدالة `f` أكثر حساسية للتغير في `y` منه في `x` عند النقطة `(2, 1)` — وبالظبط كده في الشبكات العصبية المشتقات الجزئية بتقولنا أي وزن بيأثر أكتر على الخسارة!"
        ],
        whyOthersWrong: "• الاختيار (A): عكس القيمتين وحط `∂f/∂x = 7` و `∂f/∂y = 4` — فخ التبديل الكلاسيكي!\n• الاختيار (C): جاب قيم غلط (`2` و `3`) نتيجة إهمال أس `x²` والتعويض الصحيح.\n• الاختيار (D): طلع `∂f/∂y = 4` لأنه نسي يشتق الحد `+ 3y` ويضيف `+ 3` إلى `x² = 4`."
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
      hintAr: {
        questionExplain: "السؤال بيسأل: ليه «قاعدة السلسلة» (`Chain Rule`) بتُعتبر أهم قاعدة تفاضل على الإطلاق في مجال التعلم العميق (`Deep Learning`)؟",
        conceptClue: "تذكّر تركيب أي شبكة عصبية عميقة: المدخل يدخل الطبقة الأولى، وخارجها يدخل الطبقة التانية، وهكذا لحد دالة الخسارة — يعني الشبكة كلها عبارة عن «دالة مركبة طويلة» (`composite function`). فكّر: أنهي خوارزمية تدريب محورية بتشتغل بفضل قاعدة السلسلة عشان تحسب تدرج الخسارة بالنسبة لكل وزن مهما كان عمقه؟",
        watchOut: "ما تخلطش بين الـ `Forward Pass` (اللي بتعتمد على ضرب المصفوفات) وبين الـ `Backward Pass` (اللي بتعتمد على قاعدة السلسلة)، وطبعاً مفيش أي قاعدة تفاضل بتضمن خسارة صفر في خطوة واحدة!"
      },
      whyEn: "A neural network composes layers (input → layer 1 → layer 2 → ... → loss), and the chain rule multiplies local derivatives to compute gradients via backpropagation.",
      explanationAr: {
        questionExplain: "السؤال بيختبر فهمك للدور المركزي لقاعدة السلسلة (`Chain Rule`) في ربط رياضيات التفاضل بتدريب الشبكات العصبية العميقة (`Part 1 · Definition 12 & Slide 24`).",
        summary: "لأن الشبكة العصبية عبارة عن دالة مركبة طويلة من طبقات متتالية (`long composite function`)، وقاعدة السلسلة هي اللي بتخلّي خوارزمية الانتشار العكسي (`Backpropagation`) ممكنة لحساب تدرج الخسارة بالنسبة لكل وزن.",
        details: [
          "معمارية الشبكة العميقة هي تركيب دوال: `Loss = L(fₙ(...f₂(f₁(x; W₁); W₂)...; Wₙ))` — يعني عشان نعرف تأثير وزن في الطبقة الأولى `W₁` على الخسارة النهائية، لازم نعدّي على كل الطبقات اللي بينهم.",
          "قاعدة السلسلة `dy/dx = (dy/du) × (du/dx)` بتحل المشكلة دي بتقسيم المشتقة المعقدة لحاصل ضرب مشتقات محلية بسيطة طبقة ورا طبقة من الآخر للأول.",
          "بالتالي: بدون قاعدة السلسلة مكنش هيبقى فيه `Backpropagation`، وبدون `Backpropagation` مكنش هينفع ندرّب شبكات عميقة بملايين أو مليارات الأوزان!"
        ],
        whyOthersWrong: "• الاختيار (A): قاعدة السلسلة لا تستبدل ضرب المصفوفات في الـ `Forward Pass`؛ ضرب المصفوفات بيحسب المخرجات للأمام، وقاعدة السلسلة بتحسب التدرجات للخلف.\n• الاختيار (C): قاعدة السلسلة بتحسب اتجاه ومقدار التدرج فقط، ولا تضمن أبداً وصول الخسارة للصفر في خطوة واحدة (التدريب بيحتاج خطوات تكرارية كثيرة).\n• الاختيار (D): قاعدة السلسلة قاعدة تفاضل عامة تُستخدم مع كل دوال الخسارة (`MSE` و `Cross-Entropy`) ولا تحوّل التصنيف إلى انحدار."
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
      hintAr: {
        questionExplain: "مسألة حسابية مباشرة على قاعدة السلسلة (`Chain Rule`): للدالة المركبة `y = (3x + 1)²`، المطلوب إيجاد قيمة المشتقة `dy/dx` عند النقطة `x = 1`.",
        conceptClue: "قسّم الدالة لجزأين: دالة داخلية `u = 3x + 1` ودالة خارجية `y = u²`. احسب مشتقة الخارجية `dy/du` ومشتقة الداخلية `du/dx`، واضربهم في بعض بقاعدة السلسلة `dy/dx = (dy/du) × (du/dx)`، وبعدين رجّع `u = 3x + 1` وعوّض بـ `x = 1`.",
        watchOut: "أشهر فخ في قاعدة السلسلة إنك تفاضل القوس الخارجي وتنسى تضرب في مشتقة ما بداخل القوس (`du/dx`)! وكمان اتأكد إنك بتحسب المشتقة `y'(1)` مش قيمة الدالة `y(1)`!"
      },
      whyEn: "u = 3x + 1 (du/dx = 3), y = u² (dy/du = 2u) → dy/dx = 6(3x + 1). At x = 1: 6(4) = 24.",
      explanationAr: {
        questionExplain: "السؤال تطبيق مباشر على قاعدة السلسلة (`Question 8` المحلول في المحاضرة الثالثة): اشتقاق الدالة `y = (3x + 1)²` ثم التعويض عند `x = 1`.",
        summary: "قيمة المشتقة عند `x = 1` هي `24`؛ لأن بقاعدة السلسلة `dy/dx = 2(3x + 1) × 3 = 6(3x + 1)`، وعند التعويض بـ `x = 1` نحصل على `6 × (3 + 1) = 6 × 4 = 24`.",
        details: [
          "الخطوة 1 — تفكيك الدالة المركبة: نسمّي الدالة الداخلية `u = 3x + 1`، فتصبح الدالة الخارجية `y = u²`.",
          "الخطوة 2 — تفاضل كل جزء على حدة: مشتقة الداخل `du/dx = 3`، ومشتقة الخارج `dy/du = 2u`.",
          "الخطوة 3 — تطبيق قاعدة السلسلة والرجوع لـ `x`: نضرب المشتقتين `dy/dx = (dy/du) × (du/dx) = 2u × 3 = 6u = 6(3x + 1)`.",
          "الخطوة 4 — التعويض والتحقق: عند `x = 1` نجد `6(3(1) + 1) = 6 × 4 = 24`. وللتأكيد بفك القوس: `y = 9x² + 6x + 1` ← `y' = 18x + 6` ← `y'(1) = 24` ✓ (وقاعدة السلسلة بتنقذنا لو الأس كان كبير زي `(3x + 1)⁵⁰`!)."
        ],
        whyOthersWrong: "• الاختيار (A): `8` بتطلع لو نسيت تضرب في مشتقة الداخل `3` وحسبت `2(3(1) + 1) = 2 × 4 = 8` — ده الفخ الأشهر في الامتحان!\n• الاختيار (B): `12` بتطلع لو نسيت تنزّل الأس `2` واكتفيت بـ `3(3(1) + 1) = 12`.\n• الاختيار (D): `16` هي قيمة الدالة الأصلية نفسها `y(1) = (3(1) + 1)² = 4² = 16`، مش المشتقة!"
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
      hintAr: {
        questionExplain: "مسألة اشتقاق باستخدام قاعدة السلسلة (`Chain Rule`): المطلوب إيجاد مشتقة الدالة المثلثية المركبة `y = sin(x²)` بالنسبة للمتغير `x` (حيث `x²` بداخل دالة الجيب `sin`).",
        conceptClue: "حدّد الدالة الخارجية `y = sin(u)` والدالة الداخلية `u = x²`. افتكر إن مشتقة `sin(u)` هي `cos(u)` مع ترك اللي جوه القوس (`u`) زي ما هو بالظبط بدون تغيير، وبعدين اضرب الناتج كله برّه في مشتقة الدالة الداخلية `du/dx`!",
        watchOut: "انتبه لفخّين مشهورين جداً هنا: (1) نسيان الضرب في مشتقة الداخل `du/dx` برّه القوس، و (2) استبدال `x²` جوه دالة الـ `cos` بمشتقتها — اللي جوه الدالة المثلثية يفضل `x²` زي ما هو!"
      },
      whyEn: "Inner u = x² (du/dx = 2x), outer y = sin(u) (dy/du = cos(u)) → dy/dx = 2x · cos(x²).",
      explanationAr: {
        questionExplain: "السؤال تطبيق مباشر على قاعدة السلسلة مع دالة مثلثية (`Question 9` المحلول في المحاضرة الثالثة): إيجاد `dy/dx` للدالة `y = sin(x²)`.",
        summary: "مشتقة الدالة الخارجية `sin(u)` هي `cos(u) = cos(x²)`، ومشتقة الدالة الداخلية `u = x²` هي `2x`؛ وبضربهم بقاعدة السلسلة يطلع الناتج `dy/dx = 2x · cos(x²)`.",
        details: [
          "الخطوة 1 — تحديد واشتقاق الدالة الداخلية: الدالة الموجودة جوه الـ `sin` هي `u = x²`، ومشتقتها بقاعدة القوى هي `du/dx = 2x`.",
          "الخطوة 2 — تحديد واشتقاق الدالة الخارجية: الدالة البرانية هي `y = sin(u)`، ومشتقتها بالنسبة لـ `u` هي `dy/du = cos(u) = cos(x²)` (انتبه إن الزاوية `x²` تفضل جوه `cos` بدون أي تغيير!).",
          "الخطوة 3 — الضرب بقاعدة السلسلة: `dy/dx = (dy/du) × (du/dx) = cos(x²) × 2x = 2x · cos(x²)`.",
          "جملة الحفظ الذهبية للامتحان: «اشتق البراني وسيب الجواني زي ما هو، وبعدين اضرب برّه في مشتقة الجواني» — وفرّق دايماً بين `sin(x²)` (مشتقتها `2x·cos(x²)`) وبين `sin²(x) = (sin x)²` (مشتقتها `2·sin(x)·cos(x)`)!"
        ],
        whyOthersWrong: "• الاختيار (A): `cos(x²)` نسي تماماً يضرب في مشتقة الدالة الداخلية `du/dx = 2x`.\n• الاختيار (C): `2x · sin(x²)` ضرب في مشتقة الداخل لكنه نسي يشتق الدالة الخارجية `sin` ويحوّلها إلى `cos`!\n• الاختيار (D): `cos(2x)` خطأ شهير جداً لما الطالب يحط مشتقة الداخل (`2x`) جوه دالة `cos` بدل ما يسيب `x²` جوه ويضرب في `2x` برّه!"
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
      hintAr: {
        questionExplain: "مسألة حسابية من تمرين المناقشة في `Slide 30`: بتطبيق قاعدة السلسلة (`Chain Rule`) على الدالة `f(x) = (2x + 3)³`، المطلوب حساب قيمة المشتقة عند الصفر `f'(0)`.",
        conceptClue: "افصل الدالة لداخلية `u = 2x + 3` وخارجية `f = u³`. هات مشتقة الخارجية `df/du = 3u²` ومشتقة الداخلية `du/dx`، واضربهم في بعض عشان تجيب `f'(x)`، وبعدين عوّض بـ `x = 0` (فالقوس `2(0) + 3` بيبقى `3` وتربّعه قبل الضرب!).",
        watchOut: "خلّي بالك من فخ مزدوج خبيث: لو نسيت تضرب في مشتقة الداخل `du/dx` هيطلعلك نفس الرقم بتاع قيمة الدالة `f(0)`! وكمان ما تنساش إن الأس بعد الاشتقاق بقى تربيع (`²`) مش أس واحد!"
      },
      whyEn: "f'(x) = 3(2x + 3)² × 2 = 6(2x + 3)². At x = 0: 6(3²) = 6 × 9 = 54.",
      explanationAr: {
        questionExplain: "السؤال هو بالظبط تمرين المناقشة (`Discussion Exercise` في `Slide 30` بالمحاضرة الثالثة): إيجاد مشتقة `f(x) = (2x + 3)³` بقاعدة السلسلة ثم حسابها عند `x = 0`.",
        summary: "قيمة المشتقة عند الصفر هي `f'(0) = 54`؛ لأننا بقاعدة السلسلة نجد `f'(x) = 3(2x + 3)² × 2 = 6(2x + 3)²`، وعند التعويض بـ `x = 0` يكون `6 × 3² = 6 × 9 = 54`.",
        details: [
          "الخطوة 1 — تفكيك الدالة الداخلية والخارجية: نضع `u = 2x + 3` فتكون مشتقتها `du/dx = 2`، وتصبح الدالة الخارجية `f = u³` ومشتقتها `df/du = 3u²`.",
          "الخطوة 2 — تطبيق قاعدة السلسلة: نضرب المشتقتين معاً ونعوّض عن `u`: `f'(x) = (df/du) × (du/dx) = 3u² × 2 = 6(2x + 3)²`.",
          "الخطوة 3 — التعويض عند `x = 0`: نضع `x = 0` جوه القوس أولاً (`2(0) + 3 = 3`)، ثم نربّع (`3² = 9`) قبل الضرب في `6` ← `f'(0) = 6 × 9 = 54`.",
          "تأكيد وتنبيه للامتحان: ترتيب العمليات الحسابية هنا حاسم (`الأسس قبل الضرب`)، وكمان لازم تفتكر دايماً تضرب في مشتقة ما بداخل القوس (`2`) عشان ما تقعش في فخ الإجابة `27`!"
        ],
        whyOthersWrong: "• الاختيار (A): `27` هي قيمة الدالة الأصلية `f(0) = 3³ = 27`، وفي نفس الوقت هي الناتج الغلط لو نسيت تضرب في مشتقة الداخل `2` (`3 × 3² = 27`)!\n• الاختيار (C): `18` بتطلع لو نسيت تربّع الـ `3` وحسبت `6 × 3 = 18` بدل `6 × 3² = 54`.\n• الاختيار (D): `6` هي مجرد المعامل الخارجي `3 × 2` مع إهمال القوس `(2(0) + 3)² = 9` بالكامل!"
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
      hintAr: {
        questionExplain: "السؤال بيسأل عن اتجاهين أساسيين في التفاضل والتعلم العميق: في أي اتجاه بيشير «متجه التدرج» (`gradient vector ∇f`)؟ وفي أي اتجاه بتتحرك خوارزمية «انحدار التدرج» (`gradient descent`)؟",
        conceptClue: "افتكر التعريف الجوهري للـ `Gradient` في `Slide 19`: المتجه `∇f` (اللي بيجمع كل المشتقات الجزئية) بيشير دايماً نحو أسرع صعود/زيادة (`steepest ascent/increase`) للدالة. وبما إننا في التدريب عايزين نقلّل الخسارة وننزل لأوطى نقطة، يبقى `Gradient Descent` هيمشي مع `∇f` ولا في الاتجاه المعاكس ليه؟",
        watchOut: "الفخ الأشهر هو عكس الإشارة والاعتقاد إن `∇f` نفسه بيشير لأسفل! افتكر معادلة تحديث الأوزان الشهيرة `w ← w − η · ∇L`: إشارة السالب (`−`) موجودة بالذات عشان نعكس اتجاه `∇L` وننزل لتحت!"
      },
      whyEn: "The gradient ∇f points in the direction of steepest ascent (increase), so gradient descent steps along −∇f to minimize loss fastest.",
      explanationAr: {
        questionExplain: "السؤال بيختبر فهمك للمعنى الاتجاهي لمتجه التدرج `∇f` مقابل اتجاه حركة خوارزمية انحدار التدرج (`Gradient Descent`) وسبب إشارة السالب في معادلة التحديث (`Slide 19`).",
        summary: "متجه التدرج `∇f` بيشير دايماً في اتجاه «أسرع زيادة» (`steepest increase`) للدالة، ولأن هدفنا في التدريب تقليل الخسارة، فـ `Gradient Descent` بتتحرك في الاتجاه المعاكس تماماً (`−∇f`).",
        details: [
          "متجه التدرج لدالة متعددة المتغيرات هو `∇f = (∂f/∂x₁, ∂f/∂x₂, ..., ∂f/∂xₙ)`، وخصائصه الرياضية بتضمن إنه يشير دايماً لأكثر اتجاه تزيد فيه الدالة `f` بسرعة (`Steepest Ascent`).",
          "جربها في بُعد واحد على دالة `f(x) = x²` عند `x = +3`: المشتقة `f'(3) = +6` (موجبة، يعني بتشاور يمين في اتجاه الزيادة لأعلى). عشان ننزل للقاع عند `x = 0`، لازم نمشي شمال في اتجاه `−6` (`−∇f`)!",
          "عشان كده معادلة الـ `Gradient Descent` هي `w(new) = w(old) − η · ∇L`: الـ `+∇L` صعود لأعلى، والـ `−∇L` نزول بأسرع طريق لأسفل الوادي!"
        ],
        whyOthersWrong: "• الاختيار (A): عكس الحقيقة تماماً فادّعى إن `∇f` بيشير لأسرع نقصان وإن `Gradient Descent` بيمشي مع `+∇f` (لو مشيت مع `+∇f` هتعمل `Gradient Ascent` وتكبّر الخسارة!).\n• الاختيار (C): التدرج ليس عمودياً على الميل (بل هو بالظبط اتجاه أكبر ميل)، و `Gradient Descent` خوارزمية موجهة بدقة مش عشوائية.\n• الاختيار (D): الـ `Gradient` (`∇f`) متجه مصمّم أصلاً للدوال متعددة المتغيرات (زي دالة خسارة فيها ملايين الأوزان)، مش لدالة بمتغير واحد فقط."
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
      hintAr: {
        questionExplain: "مسألة حسابية من `Slide 19`: للدالة `f(x, y) = x² + y²`، المطلوب إيجاد متجه التدرج `∇f` عند النقطة `(3, 4)`، وتحديد الاتجاه اللي بيقلّل الدالة `f` بأسرع شكل (`decreases f fastest`).",
        conceptClue: "حلّها في 3 خطوات بسيطة: (1) احسب المشتقتين الجزئيتين لتكوين متجه التدرج `∇f(x, y) = (∂f/∂x, ∂f/∂y)`، (2) عوّض بـ `x = 3` و `y = 4` عشان تجيب `∇f(3, 4)` (وده اتجاه أسرع زيادة)، (3) اعكس إشارات المركّبتين (`−∇f`) عشان تجيب اتجاه أسرع نزول!",
        watchOut: "احذر من فخّين هنا: الأول إنك تعوّض في `x²` و `y²` مباشرة بدل ما تشتقهم الأول (`d/dx(x²) = 2x`)! والتاني إنك تبدّل الإشارات السالبة والموجبة بين `∇f` و `−∇f`!"
      },
      whyEn: "∇f = (2x, 2y) = (6, 8) at (3, 4), so moving in (−6, −8) decreases f fastest.",
      explanationAr: {
        questionExplain: "السؤال هو المثال المحلول في `Slide 19` بالمحاضرة الثالثة على دالة وعاء القطع المكافئ `f(x, y) = x² + y²` عند النقطة `(3, 4)`، لحساب متجه التدرج واتجاه أسرع نزول.",
        summary: "المشتقتان الجزئيتان هما `(2x, 2y)`، فالتدرج عند `(3, 4)` هو `∇f = (6, 8)` (اتجاه أسرع زيادة)، وبعكس الإشارة يكون اتجاه أسرع نزول هو `−∇f = (−6, −8)`.",
        details: [
          "الخطوة 1 — حساب المشتقات الجزئية: `∂f/∂x = 2x` (لأن `y²` ثابت بالنسبة لـ `x`)، و `∂f/∂y = 2y` (لأن `x²` ثابت بالنسبة لـ `y`) ← إذن `∇f(x, y) = (2x, 2y)`.",
          "الخطوة 2 — التعويض عند النقطة `(3, 4)`: `∇f(3, 4) = (2 × 3, 2 × 4) = (6, 8)`، وده بيشاور لبرّه بعيد عن نقطة الأصل (أسرع صعود).",
          "الخطوة 3 — اتجاه أسرع نزول (`Steepest Descent`): نضرب التدرج في `−1` ← `−∇f(3, 4) = (−6, −8)`، ولاحظ هندسياً إنه بيشاور مباشرة ناحية نقطة الأصل `(0, 0)` اللي هي أدنى نقطة (`Minimum = 0`) للدالة `x² + y²`!"
        ],
        whyOthersWrong: "• الاختيار (B): `(9, 16)` هي قيم `(3², 4²)` نفسها قبل الاشتقاق — نسي يفاضل `x²` إلى `2x` و `y²` إلى `2y`!\n• الاختيار (C): كتب `∇f = (3, 4)` (نسي معامل الـ `2` في الاشتقاق)، وكمان حط `(6, 8)` الموجب كاتجاه نزول وهو في الحقيقة اتجاه الصعود!\n• الاختيار (D): عكس الإشارات تماماً فحط `−∇f` مكان `∇f` وحط `+∇f` مكان اتجاه النزول."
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
      hintAr: {
        questionExplain: "السؤال بيسأل عن الرسم الحسابي (`computational graph`): ماذا يحسب كل من «المرور الأمامي» (`Forward Pass`) و«المرور العكسي» (`Backward Pass`) على الترتيب (`respectively`)؟",
        conceptClue: "تخيّل الرسم الحسابي في `Slides 21–23` (واللي بتشتغل بيه مكتبة `PyTorch Autograd`): الأول بنمشي من المدخلات على الشمال لحد المخرج على اليمين عشان نحسب أرقام/قيم العقد، وبعدين نرجع بالعكس من اليمين للشمال نضرب المشتقات المحلية بقاعدة السلسلة عشان نحسب التدرجات!",
        watchOut: "اقرأ كلمة `respectively` (على الترتيب) بتركيز شديد! في اختيار فخ بيعكس الوظيفتين والاتجاهين بين `Forward` و `Backward` بالظبط!"
      },
      whyEn: "Forward pass evaluates node values left-to-right; backward pass propagates local gradients right-to-left via the chain rule (like PyTorch Autograd).",
      explanationAr: {
        questionExplain: "السؤال بيختبر فهمك لآلية عمل «الرسوم الحسابية» (`Computational Graphs` — `Slides 21–23`) واللي بتمثّل الأساس الحقيقي لمحرك التفاضل التلقائي `PyTorch Autograd`.",
        summary: "في الرسم الحسابي: الـ `Forward Pass` بيحسب «القيم العددية» من الشمال لليمين (`values left-to-right`)، والـ `Backward Pass` بيحسب «التدرجات المحلية» من اليمين للشمال باستخدام قاعدة السلسلة (`local gradients right-to-left using the chain rule`).",
        details: [
          "الرسم الحسابي بيحوّل أي معادلة رياضية (أو شبكة عصبية كاملة) لشبكة من العقد (العمليات زي `+`, `×`, `ReLU`) والأسهم (تدفق القيم).",
          "في المرور الأمامي (`Forward Pass`): بنمشي من المدخلات (`Left`) للناتج النهائي والخسارة (`Right`)، وبنحسب ونخزّن قيمة كل عقدة وسيطة عشان هنحتاجها وإحنا راجعين.",
          "في المرور العكسي (`Backward Pass`): بنبدأ من الناتج (`Right`) ونرجع للمدخلات (`Left`)، وكل عقدة بتضرب التدرج اللي جايلها من اليمين في مشتقتها المحلية (قاعدة السلسلة) — وده بالظبط اللي بيحصل لما تستدعي `loss.backward()` في `PyTorch`!"
        ],
        whyOthersWrong: "• الاختيار (A): عكس الوظيفتين والاتجاهين تماماً، فخلا الـ `Forward` يحسب التدرجات من اليمين للشمال والـ `Backward` يحسب القيم من الشمال لليمين!\n• الاختيار (C): المعاملات الفائقة (`hyperparameters`) وتقسيم البيانات (`dataset splits`) قرارات إعداد قبل التدريب وملهاش علاقة بعمليات المرور داخل الرسم الحسابي.\n• الاختيار (D): الرسم الحسابي بيدعم أي عملية رياضية (جمع، ضرب، دوال تفعيل، دوال خسارة)، مش مجرد ضرب نقطي فقط، والمرور العكسي بيحسب مشتقات مش نفس حساب المرور الأمامي."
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
      hintAr: {
        questionExplain: "مسألة شاملة على الرسم الحسابي المحلول في `Slide 22`: عندنا الدالة `f(x, y, z) = (x + y) × z` حيث العقدة الوسيطة `q = x + y`، والمدخلات هي `x = 2`, `y = −3`, `z = 4`. المطلوب حساب تلات قيم: الناتج الأمامي `f`، والتدرجين العكسيين `∂f/∂q` و `∂f/∂z`.",
        conceptClue: "امشِ على مرحلتين: (1) في الـ `Forward Pass`: احسب الأول `q = x + y` (وانتبه إن `y` سالبة!) ثم اضربها في `z` عشان تجيب `f = q × z`. (2) في الـ `Backward Pass` عند بوابة الضرب `f = q × z`: افتكر قاعدة «مبدّل القيم» لبوابة الضرب — لما تفاضل `q × z` بالنسبة لـ `q` بتثبّت `z` فالناتج `∂f/∂q = z`، ولما تفاضل بالنسبة لـ `z` بتثبّت `q` فالناتج `∂f/∂z = q`!",
        watchOut: "أشهر فخ في بوابة الضرب هو نسيان التبديل بين `∂f/∂q` و `∂f/∂z` (مشتقة الأول بتساوي قيمة التاني مش الأول)! وكمان احذر من غلط إشارة السالب عند جمع `2 + (−3)`!"
      },
      whyEn: "Forward: q = 2 + (−3) = −1, f = (−1) × 4 = −4. Backward: ∂f/∂q = z = 4 and ∂f/∂z = q = −1.",
      explanationAr: {
        questionExplain: "السؤال هو الرسم الحسابي الكامل المشروح في `Slide 22` للدالة `f(x, y, z) = (x + y) × z` مع `x = 2`, `y = −3`, `z = 4` و `q = x + y`، وبيختبر إتقانك للـ `Forward Pass` والـ `Backward Pass` عند بوابة الضرب.",
        summary: "في المرور الأمامي: `q = 2 + (−3) = −1` و `f = (−1) × 4 = −4`؛ وفي المرور العكسي لبوابة الضرب `f = q × z`: `∂f/∂q = z = 4` و `∂f/∂z = q = −1`.",
        details: [
          "الخطوة 1 — المرور الأمامي (`Forward Pass` من الشمال لليمين): أولاً بوابة الجمع `q = x + y = 2 + (−3) = −1`؛ ثانياً بوابة الضرب `f = q × z = (−1) × 4 = −4`.",
          "الخطوة 2 — المرور العكسي لبوابة الضرب (`f = q × z`): نشتق بالنسبة لـ `q` مع تثبيت `z` ← `∂f/∂q = z = 4`؛ ونشتق بالنسبة لـ `z` مع تثبيت `q` ← `∂f/∂z = q = −1`.",
          "حيلة ذهبية للامتحان: بوابة الضرب (`×`) بتشتغل زي «المبدّل» (`Gradient Switcher`) — تدرج كل فرع بياخد قيمة الفرع التاني! أما بوابة الجمع (`+`) فبتشتغل زي «الموزّع» (`Distributor`) فبتمرر نفس التدرج (`4`) لكل من `x` و `y` (`∂f/∂x = 4 × 1 = 4`, `∂f/∂y = 4 × 1 = 4`)."
        ],
        whyOthersWrong: "• الاختيار (B): غلط في إشارة `f` (طلعها `+4` بدل `−4`) وكمان عكس قيمتي `∂f/∂q` و `∂f/∂z`!\n• الاختيار (C): حسب `f = −20` (كأنه جمع `2 + 3 = 5` خطأً) وحط قيم `x = 2` و `y = −3` مكان التدرجات!\n• الاختيار (D): حسب `f = −4` صح، لكنه وقع في فخ بوابة الضرب الشهير وعكس التدرجين فحط `∂f/∂q = −1` (قيمة `q`) و `∂f/∂z = 4` (قيمة `z`) بدل تبديلهما!"
      }
    }
  ]
});
