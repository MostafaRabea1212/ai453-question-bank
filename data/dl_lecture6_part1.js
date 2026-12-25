window.DL_LECTURES.push({
  id: 6,
  number: 6,
  badgeAr: "المحاضرة 6 · ج1",
  headerLabelEn: "Lecture 6 (Part 1)",
  pdfId: "dl-lec-6-1",
  titleEn: "Perceptron, Linear Separability, ADALINE & Gradient Descent (Part 1)",
  titleAr: "البيرسبترون، القابلية للفصل الخطي، ADALINE وانحدار التدرج (الجزء الأول)",
  subtitleAr: "وحدة العتبة TLU، بوابات AND/OR/XOR، أسطح القرار، البيرسبترون وتقاربه، دالة الخسارة، Cross-Entropy، ADALINE، و Batch/SGD/Mini-batch",
  summarySections: [
    {
      id: "dl6-1-tlu-and-xor",
      titleEn: "Part 1: Threshold Logic Units (TLU), Pattern Classification & AND / OR / XOR Problems",
      isSupplement: false,
      slideRef: "Week 6 · Slides 4–9",
      blocks: [
        {
          type: "definition",
          titleEn: "Threshold Logic Unit (TLU) — McCulloch-Pitts Neuron Model (1943) · Slide 5",
          textEn: "• Going back to the McCulloch-Pitts neuron model (1943): inputs x₁, x₂ are multiplied by synaptic weights wₖ₁, wₖ₂, summed with a bias θ at the summing junction (Σ) to form vₖ, then passed through a threshold function φ(·) to produce output yₖ.\n• TLU tries to solve Simple Classification problems.\n• Goal of Pattern Classification: to assign a physical object or event to one of a set of pre-specified classes (or categories).\n• Examples: Boolean functions & Pixel Patterns.",
          arabicPrefix: "الترجمة والشرح:",
          arabicNote: "وحدة العتبة المنطقية (`TLU`) بترجع لنموذج `McCulloch-Pitts (1943)`: المدخلات `x₁, x₂` بتتضرب في الأوزان التشابكية `wₖ₁, wₖ₂` وتتجمع مع الانحياز `θ` جوه دائرة الجمع `Σ` عشان تدينا `vₖ`، وبعدها تعدي على دالة العتبة `φ(·)` لإنتاج الخرج `yₖ`. هدف «تصنيف الأنماط» (`Pattern Classification`) هو إسناد أي كائن أو حدث مادي لفئة محددة مسبقاً — ومن أشهر أمثلته البوابات المنطقية (`Boolean functions`) وأنماط البكسلات (`Pixel Patterns`)."
        },
        {
          type: "formula",
          titleEn: "TLU Mathematical Formula (Slide 5):",
          formula: "yₖ = φ(vₖ) = φ(wₖ₁ x₁ + wₖ₂ x₂ + θ)\n   = 1   if vₖ ≥ 0\n   = 0   if vₖ < 0",
          latex: "y_k = \\varphi(v_k) = \\varphi(w_{k1}x_1 + w_{k2}x_2 + \\theta) = \\begin{cases} 1 & \\text{if } v_k \\ge 0 \\\\ 0 & \\text{if } v_k < 0 \\end{cases}",
          noteAr: "دالة العتبة (`Step Function`): لو مجموع المدخلات الموزون مضافاً إليه الانحياز (`vₖ`) أكبر من أو يساوي `0`، فالخرج `yₖ = 1`؛ ولو أصغر من `0`، فالخرج `yₖ = 0`."
        },
        {
          type: "example",
          titleEn: "Worked Example 1: Solving the AND Problem with a TLU (Slide 6)",
          badgeAr: "مثال السلايد 6",
          introAr: "عايزين نصمم خلية `TLU` بمدخلين `x₁, x₂ ∈ {0, 1}` عشان تنفذ بوابة `AND` المنطقية بحيث تطلع `1` فقط لما يكون المدخلين `1` و `1`.",
          given: [
            "Truth table of AND: (1,1)→1, (1,0)→0, (0,1)→0, (0,0)→0",
            "Fix synaptic weights: w₁₁ = w₁₂ = 1",
            "Output rule: y = φ(w₁₁ x₁ + w₁₂ x₂ + θ)"
          ],
          required: ["Find a suitable bias value θ that satisfies all 4 input combinations of AND."],
          steps: [
            {
              titleEn: "Case 1: x₁ = 1, x₂ = 1 (target y = 1)",
              math: "y = φ(1×1 + 1×1 + θ) = φ(2 + θ) = 1   ⇒   2 + θ ≥ 0   ⇒   θ ≥ −2",
              noteAr: "عشان الخرج يساوي `1`، لازم المقدار `2 + θ` يكون أكبر من أو يساوي صفر، يعني `θ ≥ −2`."
            },
            {
              titleEn: "Cases 2 & 3: (x₁ = 1, x₂ = 0) and (x₁ = 0, x₂ = 1) (target y = 0)",
              math: "y = φ(1×1 + 1×0 + θ) = φ(1 + θ) = 0   ⇒   1 + θ < 0   ⇒   θ < −1",
              noteAr: "عشان الخرج يساوي `0` في الحالتين دول، لازم `1 + θ < 0`، يعني `θ < −1`."
            },
            {
              titleEn: "Case 4: x₁ = 0, x₂ = 0 (target y = 0)",
              math: "y = φ(1×0 + 1×0 + θ) = φ(θ) = 0   ⇒   θ < 0",
              noteAr: "والشرط ده متحقق تلقائياً طالما `θ < −1`."
            },
            {
              titleEn: "Combine All Inequalities",
              math: "2 + θ ≥ 0,   1 + θ < 0,   θ < 0   ⇒   −2 ≤ θ < −1   ⇒   Choose θ = −1.5",
              noteAr: "أي قيمة لـ `θ` بين `−2` (شامل `−2`) و `−1` (غير شامل `−1`) بتحل بوابة `AND` بنجاح — واختيار السلايد القياسي هو `θ = −1.5`!"
            }
          ],
          finalAnswer: "θ = −1.5  (any value in −2 ≤ θ < −1 solves AND with w₁₁ = w₁₂ = 1)",
          noteAr: "الخلاصة: بوابة `AND` «قابلة للفصل الخطي» (`Linearly Separable`) فخلية `TLU` واحدة بتحلها بسهولة."
        },
        {
          type: "example",
          titleEn: "Worked Example 2: Why a Single TLU CANNOT Solve the XOR Problem (Slide 7)",
          badgeAr: "إثبات السلايد 7",
          introAr: "نفس المحاولة دلوقتي مع بوابة `XOR` اللي بتطلع `1` فقط لما المدخلين يكونوا مختلفين (`(1,0)` و `(0,1)`) وتطلع `0` لما يكونوا متشابهين (`(1,1)` و `(0,0)`).",
          given: [
            "Truth table of XOR: (1,1)→0, (1,0)→1, (0,1)→1, (0,0)→0",
            "Let w₁₁ = w₁₂ = 1"
          ],
          required: ["Check whether any bias θ can simultaneously satisfy all 4 XOR conditions."],
          steps: [
            {
              titleEn: "Evaluate all 4 combinations",
              math: "(1,1) → y = φ(2 + θ) = 0   ⇒   2 + θ < 0   ⇒   θ < −2\n(1,0) → y = φ(1 + θ) = 1   ⇒   1 + θ ≥ 0   ⇒   θ ≥ −1\n(0,1) → y = φ(1 + θ) = 1   ⇒   1 + θ ≥ 0   ⇒   θ ≥ −1\n(0,0) → y = φ(θ) = 0       ⇒   θ < 0",
              noteAr: "بص على أول شرطين: حالة `(1,1)` بتشترط `2 + θ < 0` يعني `θ < −2`، وحالة `(1,0)` بتشترط `1 + θ ≥ 0` (أو `> 0`) يعني `θ ≥ −1`!"
            },
            {
              titleEn: "Mathematical Contradiction",
              math: "Required simultaneously:  θ < −2   AND   θ ≥ −1   ⇒   CONTRADICTION!",
              noteAr: "مستحيل رقم حقيقي واحد يكون في نفس الوقت أصغر من `−2` وأكبر من أو يساوي `−1`! (وحتى لو غيّرنا `w₁₁, w₁₂` لأي أرقام في الدنيا، جمع شرطي `(1,0)` و `(0,1)` بيدي `w₁₁ + w₁₂ + 2θ ≥ 0` بينما جمع `(1,1)` و `(0,0)` بيدي `w₁₁ + w₁₂ + 2θ < 0` — تناقض مطلق!)."
            }
          ],
          finalAnswer: "No suitable value for θ (and no single linear neuron) can solve the XOR problem!",
          noteAr: "نقطة امتحان حاسمة: بوابة `XOR` غير قابلة للفصل الخطي (`Not Linearly Separable`) ولا يمكن لخط مستقيم واحد فصل نقاطها."
        },
        {
          type: "diagram",
          titleEn: "Geometric Graph for AND, OR, and XOR Problems (Slide 8)",
          svg: `<svg viewBox="0 0 660 195" width="640" height="190" xmlns="http://www.w3.org/2000/svg" font-family="Inter, sans-serif">
            <!-- Panel 1: AND -->
            <g transform="translate(10,8)">
              <rect width="204" height="178" rx="10" fill="none" stroke="#94a3b8" stroke-width="1.3"/>
              <text x="102" y="21" fill="currentColor" font-size="13" font-weight="800" text-anchor="middle">AND (Linearly Separable)</text>
              <line x1="40" y1="148" x2="182" y2="148" stroke="#64748b" stroke-width="1.5"/>
              <line x1="40" y1="148" x2="40" y2="38" stroke="#64748b" stroke-width="1.5"/>
              <text x="184" y="152" fill="currentColor" font-size="11" font-weight="700">x₁</text>
              <text x="34" y="36" fill="currentColor" font-size="11" font-weight="700">x₂</text>
              <!-- Separating line -->
              <line x1="88" y1="42" x2="180" y2="124" stroke="#0284c7" stroke-width="2.4" stroke-dasharray="6,4"/>
              <!-- Points -->
              <circle cx="40" cy="148" r="6" fill="#dc2626"/>
              <circle cx="145" cy="148" r="6" fill="#dc2626"/>
              <circle cx="40" cy="60" r="6" fill="#dc2626"/>
              <circle cx="145" cy="60" r="7" fill="#16a34a" stroke="#ffffff" stroke-width="1.5"/>
              <text x="52" y="140" fill="#dc2626" font-size="10.5" font-weight="700">(0,0) Y=0</text>
              <text x="145" y="166" fill="#dc2626" font-size="10.5" font-weight="700" text-anchor="middle">(1,0) Y=0</text>
              <text x="50" y="56" fill="#dc2626" font-size="10.5" font-weight="700">(0,1) Y=0</text>
              <text x="145" y="47" fill="#16a34a" font-size="11" font-weight="800" text-anchor="middle">(1,1) Y=1</text>
              <text x="102" y="175" fill="#0284c7" font-size="10" font-weight="700" text-anchor="middle">1 line separates classes</text>
            </g>
            <!-- Panel 2: OR -->
            <g transform="translate(228,8)">
              <rect width="204" height="178" rx="10" fill="none" stroke="#94a3b8" stroke-width="1.3"/>
              <text x="102" y="21" fill="currentColor" font-size="13" font-weight="800" text-anchor="middle">OR (Linearly Separable)</text>
              <line x1="40" y1="148" x2="182" y2="148" stroke="#64748b" stroke-width="1.5"/>
              <line x1="40" y1="148" x2="40" y2="38" stroke="#64748b" stroke-width="1.5"/>
              <text x="184" y="152" fill="currentColor" font-size="11" font-weight="700">x₁</text>
              <text x="34" y="36" fill="currentColor" font-size="11" font-weight="700">x₂</text>
              <!-- Separating line -->
              <line x1="25" y1="98" x2="112" y2="168" stroke="#0284c7" stroke-width="2.4" stroke-dasharray="6,4"/>
              <!-- Points -->
              <circle cx="40" cy="148" r="6" fill="#dc2626"/>
              <circle cx="145" cy="148" r="7" fill="#16a34a" stroke="#ffffff" stroke-width="1.5"/>
              <circle cx="40" cy="60" r="7" fill="#16a34a" stroke="#ffffff" stroke-width="1.5"/>
              <circle cx="145" cy="60" r="7" fill="#16a34a" stroke="#ffffff" stroke-width="1.5"/>
              <text x="52" y="144" fill="#dc2626" font-size="10.5" font-weight="700">(0,0) Y=0</text>
              <text x="145" y="166" fill="#16a34a" font-size="10.5" font-weight="800" text-anchor="middle">(1,0) Y=1</text>
              <text x="50" y="56" fill="#16a34a" font-size="10.5" font-weight="800">(0,1) Y=1</text>
              <text x="145" y="47" fill="#16a34a" font-size="11" font-weight="800" text-anchor="middle">(1,1) Y=1</text>
              <text x="102" y="175" fill="#0284c7" font-size="10" font-weight="700" text-anchor="middle">1 line separates classes</text>
            </g>
            <!-- Panel 3: XOR -->
            <g transform="translate(446,8)">
              <rect width="204" height="178" rx="10" fill="none" stroke="#dc2626" stroke-width="1.5"/>
              <text x="102" y="21" fill="#dc2626" font-size="13" font-weight="800" text-anchor="middle">XOR (NOT Linearly Separable)</text>
              <line x1="40" y1="148" x2="182" y2="148" stroke="#64748b" stroke-width="1.5"/>
              <line x1="40" y1="148" x2="40" y2="38" stroke="#64748b" stroke-width="1.5"/>
              <text x="184" y="152" fill="currentColor" font-size="11" font-weight="700">x₁</text>
              <text x="34" y="36" fill="currentColor" font-size="11" font-weight="700">x₂</text>
              <!-- Two parallel lines required -->
              <line x1="25" y1="100" x2="106" y2="165" stroke="#d97706" stroke-width="2.2" stroke-dasharray="5,3"/>
              <line x1="88" y1="40" x2="182" y2="116" stroke="#d97706" stroke-width="2.2" stroke-dasharray="5,3"/>
              <!-- Points -->
              <circle cx="40" cy="148" r="6" fill="#dc2626"/>
              <circle cx="145" cy="60" r="6" fill="#dc2626"/>
              <circle cx="145" cy="148" r="7" fill="#16a34a" stroke="#ffffff" stroke-width="1.5"/>
              <circle cx="40" cy="60" r="7" fill="#16a34a" stroke="#ffffff" stroke-width="1.5"/>
              <text x="52" y="144" fill="#dc2626" font-size="10.5" font-weight="700">(0,0) Y=0</text>
              <text x="145" y="166" fill="#16a34a" font-size="10.5" font-weight="800" text-anchor="middle">(1,0) Y=1</text>
              <text x="50" y="56" fill="#16a34a" font-size="10.5" font-weight="800">(0,1) Y=1</text>
              <text x="145" y="47" fill="#dc2626" font-size="10.5" font-weight="700" text-anchor="middle">(1,1) Y=0</text>
              <text x="102" y="175" fill="#d97706" font-size="10" font-weight="700" text-anchor="middle">Needs 2 lines (MLP!)</text>
            </g>
          </svg>`,
          captionAr: "الرسم الهندسي لبوابات `AND` و `OR` و `XOR` (`Slide 8`): في `AND` و `OR` خط مستقيم واحد بيفصل فئة `Y = 1` (أخضر) عن فئة `Y = 0` (أحمر) تماماً، أما في `XOR` فالنقطتين `(0,0)` و `(1,1)` (`Y = 0`) متقابلتين قطرياً ومستحيل خط واحد يفصلهم — بتحتاج خطين متوازيين (يعني شبكة متعددة الطبقات `MLP`)!"
        },
        {
          type: "example",
          titleEn: "Worked Example 3: Identify the Logical Function of y = φ(−30 + 20x₁ + 20x₂) (Slide 9)",
          badgeAr: "مثال السلايد 9",
          introAr: "سؤال امتحانات متكرر جداً: بيديك معادلة خلية عصبية بأوزان وانحياز محددين ويسألك إيه البوابة المنطقية اللي الشبكة دي بتحسبها؟",
          given: [
            "Binary inputs: x₁, x₂ ∈ {0, 1}",
            "Neuron equation: y = φ(−30 + 20x₁ + 20x₂)  where φ(v) = 1 if v ≥ 0, else 0"
          ],
          required: ["Determine which logical function this neural network computes."],
          steps: [
            {
              titleEn: "Evaluate all 4 binary input pairs (x₁, x₂)",
              math: "(x₁=1, x₂=1):  v = −30 + 20(1) + 20(1) = −30 + 40 = +10 ≥ 0  ⇒  y = 1\n(x₁=1, x₂=0):  v = −30 + 20(1) + 20(0) = −30 + 20 = −10 < 0  ⇒  y = 0\n(x₁=0, x₂=1):  v = −30 + 20(0) + 20(1) = −30 + 20 = −10 < 0  ⇒  y = 0\n(x₁=0, x₂=0):  v = −30 + 20(0) + 20(0) = −30 < 0             ⇒  y = 0",
              noteAr: "عوضنا بكل الحالات الأربعة: الحالة الوحيدة اللي طلع فيها `v ≥ 0` (وبالتالي `y = 1`) هي `(1, 1)`، والباقي كله سالب يعني `y = 0`!"
            }
          ],
          finalAnswer: "Outputs (1, 0, 0, 0) for (1,1), (1,0), (0,1), (0,0)  ⇒  Computes logical AND!",
          noteAr: "ملحوظة ذكية للامتحان: لو كان الانحياز `−10` بدل `−30` (يعني `y = φ(−10 + 20x₁ + 20x₂)`) كانت هتطلع `(1, 1, 1, 0)` وتبقى بوابة `OR`!"
        }
      ]
    },
    {
      id: "dl6-1-decision-surface",
      titleEn: "Part 2: Decision Surface (Hyperplane), 2-D Geometry & Separating Line Example",
      isSupplement: false,
      slideRef: "Week 6 · Slides 10–13",
      blocks: [
        {
          type: "definition",
          titleEn: "Decision Surface / Boundary (Hyperplane) — Slide 10",
          textEn: "• The Decision Boundary means getting a break between two classes.\n• In binary classification, the break separates two classes so that no example of class 1 exists in class 2's region.\n• For m input variables x₁, x₂, …, xₘ, the decision surface is the surface at which the weighted sum + bias is precisely zero (output at threshold):\n  Σᵢ₌₁ᵐ wᵢ xᵢ + θ = 0\n• In m-dimensional space, this decision surface is called a hyperplane.\n• On one side of this surface, output y = 0; on the other side, output y = 1.",
          arabicPrefix: "الترجمة والشرح:",
          arabicNote: "سطح القرار أو حد القرار (`Decision Surface / Boundary`) هو الفاصل بين الفئتين بحيث ما تختلطش أمثلة الفئة الأولى بمنطقة الفئة التانية. معادلته لعدد `m` من المدخلات هي `Σᵢ₌₁ᵐ wᵢ xᵢ + θ = 0`، ويُسمى «مستوى فائق» (`Hyperplane` — يعني خط مستقيم في بُعدين، ومستوى في 3 أبعاد). على أحد جانبي السطح بيكون الخرج `y = 0` وعلى الجانب الآخر `y = 1`."
        },
        {
          type: "formula",
          titleEn: "Decision Surface in 2-D: Slope-Intercept Form (Slides 11–12):",
          formula: "w₁ x₁ + w₂ x₂ + θ = 0\n⇒   x₂ = −(w₁ / w₂) x₁ − (θ / w₂)\n\n• Slope (gradient) of line L   =  −w₁ / w₂\n• x₂-intercept of line L       =  −θ / w₂",
          latex: "w_1 x_1 + w_2 x_2 + \\theta = 0 \\implies x_2 = -\\frac{w_1}{w_2} x_1 - \\frac{\\theta}{w_2}",
          noteAr: "في بُعدين (`2-D`) سطح القرار هو خط مستقيم `L` معادلته `w₁ x₁ + w₂ x₂ + θ = 0`. لما نرتبها بدلالة `x₂` بنحصل فوراً على قانوني امتحان مهمين جداً: ميل الخط (`Slope / Gradient`) يساوي `−w₁ / w₂`، ونقطة التقاطع مع محور `x₂` (`Intercept`) تساوي `−θ / w₂`."
        },
        {
          type: "list",
          titleEn: "Four Key Geometric Properties of the 2-D Decision Boundary (Slide 11):",
          items: [
            { leadEn: "Bias shift from origin:", textEn: "The decision boundary line L is shifted away from the origin according to the bias θ.", arabicNote: "قيمة الانحياز `θ` هي اللي بتحرك الخط المستقيم وتبعده عن نقطة الأصل `(0, 0)`." },
            { leadEn: "Zero bias (θ = 0):", textEn: "If the bias is 0, then the decision surface MUST pass through the origin (0, 0).", arabicNote: "قانون مهم جداً في الامتحان: لو `θ = 0` (أو شيلنا الانحياز خالص زي مثال `Slide 21`)، حد القرار لازم يمر بنقطة الأصل!" },
            { leadEn: "Perpendicularity to W:", textEn: "The decision boundary line L is strictly perpendicular (orthogonal) to the weight vector W = [w₁, w₂]ᵀ.", arabicNote: "الخط الفاصل `L` دايماً عمودي (`Perpendicular`) على متجه الأوزان `W = [w₁, w₂]ᵀ` (ومتجه `W` بيشاور ناحية المنطقة الموجبة `y = 1`)." },
            { leadEn: "Why bias is essential:", textEn: "Adding a bias allows the neuron to solve problems where the two sets of input vectors are NOT located on different sides of the origin.", arabicNote: "إضافة الانحياز بتسمح للخلية بفصل فئتين حتى لو مش واقعين على جانبين مختلفين من نقطة الأصل (مثلاً لو النقطتين في الربع الأول فقط زي بوابة `AND`!)." }
          ]
        },
        {
          type: "diagram",
          titleEn: "2-D Decision Boundary L, Weight Vector W ⊥ L, and Bias Shift (Slides 11–12)",
          svg: `<svg viewBox="0 0 600 220" width="580" height="215" xmlns="http://www.w3.org/2000/svg" font-family="Inter, sans-serif">
            <defs>
              <marker id="arrDL6Dec" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M0,1 L9,5 L0,9 z" fill="#dc2626"/>
              </marker>
              <marker id="arrDL6Axis" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse">
                <path d="M0,1 L9,5 L0,9 z" fill="#64748b"/>
              </marker>
            </defs>
            <!-- Axes -->
            <line x1="70" y1="185" x2="355" y2="185" stroke="#64748b" stroke-width="1.8" marker-end="url(#arrDL6Axis)"/>
            <line x1="120" y1="205" x2="120" y2="20" stroke="#64748b" stroke-width="1.8" marker-end="url(#arrDL6Axis)"/>
            <text x="360" y="189" fill="currentColor" font-size="12.5" font-weight="700">x₁</text>
            <text x="115" y="15" fill="currentColor" font-size="12.5" font-weight="700" text-anchor="end">x₂</text>
            <text x="108" y="199" fill="#64748b" font-size="11" text-anchor="end">(0,0)</text>
            <!-- Shaded region indicators -->
            <polygon points="120,65 300,185 340,185 340,30 120,30" fill="#16a34a" fill-opacity="0.09"/>
            <!-- Decision boundary L -->
            <line x1="82" y1="40" x2="315" y2="195" stroke="#0284c7" stroke-width="3"/>
            <text x="278" y="152" fill="#0284c7" font-size="12" font-weight="800">L: w₁x₁ + w₂x₂ + θ = 0</text>
            <!-- Intercept dot -->
            <circle cx="120" cy="65" r="4.5" fill="#0284c7"/>
            <text x="112" y="68" fill="#0284c7" font-size="11" font-weight="700" text-anchor="end">−θ/w₂</text>
            <!-- Weight vector W perpendicular to L -->
            <line x1="186" y1="109" x2="238" y2="42" stroke="#dc2626" stroke-width="2.6" marker-end="url(#arrDL6Dec)"/>
            <!-- Right angle box -->
            <polyline points="194,99 203,105 196,115" fill="none" stroke="#dc2626" stroke-width="1.5"/>
            <text x="246" y="45" fill="#dc2626" font-size="12.5" font-weight="800">W = [w₁, w₂]ᵀ ⊥ L</text>
            <!-- Class points -->
            <circle cx="285" cy="70" r="6" fill="#16a34a"/>
            <circle cx="310" cy="105" r="6" fill="#16a34a"/>
            <circle cx="255" cy="95" r="6" fill="#16a34a"/>
            <text x="295" y="54" fill="#16a34a" font-size="11.5" font-weight="800">Class 1 (y = 1)</text>
            <circle cx="155" cy="155" r="5.5" fill="#d97706"/>
            <circle cx="195" cy="166" r="5.5" fill="#d97706"/>
            <circle cx="138" cy="128" r="5.5" fill="#d97706"/>
            <text x="165" y="144" fill="#d97706" font-size="11.5" font-weight="800">Class 0 (y = 0)</text>
            <!-- Summary box on right -->
            <rect x="382" y="34" width="206" height="148" rx="10" fill="#eef4fb" stroke="#1e3a5f" stroke-width="1.6"/>
            <text x="485" y="57" fill="#0f294a" font-size="12.5" font-weight="800" text-anchor="middle">2-D Hyperplane Facts</text>
            <text x="394" y="80" fill="#0f294a" font-size="11.2" font-weight="600">• Equation: w₁x₁ + w₂x₂ + θ = 0</text>
            <text x="394" y="102" fill="#0f294a" font-size="11.2" font-weight="600">• Slope: −w₁ / w₂</text>
            <text x="394" y="124" fill="#0f294a" font-size="11.2" font-weight="600">• x₂-intercept: −θ / w₂</text>
            <text x="394" y="146" fill="#0f294a" font-size="11.2" font-weight="600">• If θ = 0 ⇒ passes thru (0,0)</text>
            <text x="394" y="168" fill="#dc2626" font-size="11.2" font-weight="700">• Weight vector W ⊥ Line L</text>
          </svg>`,
          captionAr: "الخط الفاصل في بُعدين (`Slides 11–12`): المستقيم `L` معادلته `w₁x₁ + w₂x₂ + θ = 0`، ويكون عمودياً دائماً على متجه الأوزان `W = [w₁, w₂]ᵀ`، ويُزاح عن نقطة الأصل بمقدار يحدده الانحياز `θ` (تقاطع محور `x₂` عند `−θ/w₂`). لو `θ = 0` فالخط يمر حتماً بنقطة الأصل `(0, 0)`."
        },
        {
          type: "example",
          titleEn: "Worked Example 4: Finding the Separating Hyperplane Equation (Slide 13)",
          badgeAr: "مثال السلايد 13",
          introAr: "عندنا 4 نقاط بمدخلات حقيقية (`Real-valued vectors`) مصنّفة إلى فئتين (`yes` و `no`)، ومرسوم خط مستقيم بيفصل بينهم وبيمر بنقطتي التقاطع `(0, 6)` و `(6, 0)`.",
          given: [
            "Class 'yes' points: (3, 4) and (6, 1)",
            "Class 'no' points:  (4, 1) and (1, 2)",
            "Separating line intercepts the axes at (0, 6) and (6, 0)"
          ],
          required: ["Find the slope, x₂-intercept, and hyperplane equation of the separating line."],
          steps: [
            {
              titleEn: "Step 1: Calculate the Slope (Gradient)",
              math: "Slope = (6 − 0) / (0 − 6) = 6 / (−6) = −1",
              noteAr: "حسبنا الميل من نقطتي الخط `(0, 6)` و `(6, 0)` فطلع `−1`."
            },
            {
              titleEn: "Step 2: Write Slope-Intercept Form",
              math: "x₂-axis intersection (intercept) = 6\n⇒   x₂ = (−1) x₁ + 6   ⇒   x₂ = −x₁ + 6",
              noteAr: "بما إن التقاطع مع محور `x₂` بيساوي `6` والميل `−1`، معادلة المستقيم هي `x₂ = −x₁ + 6`."
            },
            {
              titleEn: "Step 3: Rearrange into Standard Hyperplane Form (w₁x₁ + w₂x₂ + θ = 0)",
              math: "x₁ + x₂ − 6 = 0     (so w₁ = 1, w₂ = 1, θ = −6)",
              noteAr: "نقلنا كل الحدود في طرف واحد عشان نطلع المعادلة القياسية للـ `Hyperplane`: `x₁ + x₂ − 6 = 0`."
            },
            {
              titleEn: "Step 4: Quick Verification on All 4 Points",
              math: "(3,4): 3 + 4 − 6 = +1 ≥ 0 (yes) ✓   |   (6,1): 6 + 1 − 6 = +1 ≥ 0 (yes) ✓\n(4,1): 4 + 1 − 6 = −1 < 0 (no)  ✓   |   (1,2): 1 + 2 − 6 = −3 < 0 (no)  ✓",
              noteAr: "تأكدنا إن كل نقاط `yes` بتطلع موجب (`≥ 0`) وكل نقاط `no` بتطلع سالب (`< 0`)!"
            }
          ],
          finalAnswer: "Hyperplane equation:  x₁ + x₂ − 6 = 0   (equivalently x₂ = −x₁ + 6)",
          noteAr: "تذكّر الطريقة دي كويس في الامتحان: هات نقطتين على الخط الفاصل ← احسب الميل ← اكتب `x₂ = m x₁ + c` ← انقلهم في طرف واحد عشان تجيب `w₁, w₂, θ`."
        }
      ]
    },
    {
      id: "dl6-1-notation-perceptron",
      titleEn: "Part 3: Unit Notation & Frank Rosenblatt's Perceptron (Architecture, Theorem & Algorithm)",
      isSupplement: false,
      slideRef: "Week 6 · Slides 14–21",
      blocks: [
        {
          type: "table",
          titleEn: "Complete Notation Used Throughout This Unit (Slide 15):",
          headers: ["Symbol / Model", "Definition & Mathematical Form", "Key Remark"],
          rows: [
            ["Bias b", "Added to weighted sum: v = Σᵢ wᵢ xᵢ + b", "Decision boundary is Σᵢ wᵢ xᵢ + b = 0"],
            ["Threshold θ", "Compare weighted sum with θ: y = 1 if Σᵢ wᵢ xᵢ ≥ θ", "Equivalent to bias form with b = −θ"],
            ["TLU (Threshold Unit)", "Step function: y = 1 if v ≥ 0, else y = 0", "Suited to Boolean functions ({0, 1})"],
            ["Perceptron", "Sign function: y = +1 if v ≥ 0, else y = −1; targets t ∈ {−1, +1}", "Same hyperplane as TLU; only output labels differ (0 ↔ −1)"],
            ["Error e & Learning rate η", "Error: e = t − y; Learning rate: η", "η is used throughout the unit (α denotes an angle)"],
            ["Later Models", "ADALINE: linear output y = v; MLP: differentiable activations", "MLP uses sigmoid, tanh, etc. for Backpropagation"]
          ],
          captionPrefix: "الترجمة والشرح:",
          captionAr: "جدول الرموز الرسمي للوحدة (`Slide 15`) — مهم جداً عشان ما تتلخبطش في الامتحان:\n• الانحياز `b` والعتبة `θ` بيدوا نفس سطح القرار بالظبط بالعلاقة `b = −θ` (انتبه إن في `Slides 5–12` استُخدمت `θ` كمضاف موجب مثل الانحياز `v = Σ wᵢxᵢ + θ`، بينما في المقارنة القياسية `Σ wᵢxᵢ ≥ θ` بيكون `b = −θ`).\n• الفرق بين `TLU` و `Perceptron` في تسمية الخرج بس (`0 / 1` مقابل `−1 / +1`) لكن الـ `Hyperplane` واحد!\n• الخطأ دايماً `e = t − y` (الهدف ناقص الفعلي)، ومعدل التعلم اسمه `η` (إيتا) لأن `α` بتشير للزاوية."
        },
        {
          type: "definition",
          titleEn: "Frank Rosenblatt's Perceptron (1958, 1962) — Slides 16–17",
          textEn: "• Simplest form of a neural network: a single-layer network whose synaptic weights are adjustable.\n• Limited to performing pattern classification on LINEARLY SEPARABLE classes (patterns lie on opposite sides of a hyperplane).\n• Nonlinear neuron using the hard-limit transfer function (signum activation function), returning +1 or −1.\n• Weights are adapted using an error-correction rule called the perceptron learning rule.",
          arabicPrefix: "الترجمة والشرح:",
          arabicNote: "البيرسبترون (`Perceptron`) اللي ابتكره `Frank Rosenblatt (1958, 1962)` هو أبسط صورة لشبكة عصبية: شبكة ذات طبقة واحدة بأوزان قابلة للتعديل (`Adjustable weights`)، لكنها محدودة بتصنيف الأنماط القابلة للفصل الخطي فقط (`Linearly Separable`). الخلية غير خطية لأنها بتستخدم دالة التنشيط الحادة `signum` (ترجع `+1` أو `−1`)، وبتتعدل أوزانها بقاعدة تصحيح خطأ تُسمى «قاعدة تعلم البيرسبترون» (`Perceptron Learning Rule`)."
        },
        {
          type: "formula",
          titleEn: "Perceptron Equations (Slide 17):",
          formula: "v = Σⱼ₌₁ᵐ wⱼ xⱼ + b  =  Σⱼ₌₀ᵐ wⱼ xⱼ  =  wᵀ x     (with x₀ = +1, w₀ = b)\ny = φ(v) = sgn(v) = +1   if v ≥ 0\n                  = −1   if v < 0",
          latex: "v = \\sum_{j=0}^{m} w_j x_j = \\mathbf{w}^\\top \\mathbf{x} \\quad (x_0 = +1,\\; w_0 = b), \\qquad y = \\operatorname{sgn}(v) = \\begin{cases} +1 & v \\ge 0 \\\\ -1 & v < 0 \\end{cases}",
          noteAr: "بدمج الانحياز `b` كوزن إضافي `w₀ = b` مع مدخل ثابت `x₀ = +1`، بيتكتب المدخل الصافي ببساطة كضرب قياسي `v = wᵀ x`، وبعدين دالة الإشارة `sgn(v)` بتطلع `+1` لو `v ≥ 0` و `−1` لو `v < 0`."
        },
        {
          type: "definition",
          titleEn: "Perceptron Convergence Theorem — Rosenblatt (1958, 1962) · Slide 18",
          textEn: "• Rosenblatt designed a learning law for weight adaptation in the McCulloch-Pitts model.\n• Theorem Statement: If a problem is linearly separable, then the perceptron WILL converge after some n iterations — the perceptron will learn in a FINITE number of steps.",
          arabicPrefix: "الترجمة والشرح:",
          arabicNote: "مبرهنة تقارب البيرسبترون (`Perceptron Convergence Theorem`): بتضمن رياضياً إنه «إذا كانت المسألة قابلة للفصل الخطي» (`Linearly Separable`)، فإن خوارزمية البيرسبترون ستتقارب وتصل للحل الصحيح حتماً بعد عدد محدود ومنتهي من الخطوات (`Finite number of steps`)!"
        },
        {
          type: "definition",
          titleEn: "Learning Rate η in the Perceptron (Slide 19)",
          textEn: "• η governs the rate at which the training rule converges toward the correct solution.\n• Typically: 0 < η ≤ 1.\n• Too small η → produces slow convergence.\n• Too large η → can cause oscillations in the learning process.",
          arabicPrefix: "الترجمة والشرح:",
          arabicNote: "معدل التعلم `η` بيتحكم في سرعة تقارب القاعدة نحو الحل الصحيح، ومداه المعتاد في البيرسبترون `0 < η ≤ 1`. لو `η` صغير جداً ← تقارب بطيء (`Slow convergence`)؛ ولو `η` كبير جداً ← تذبذبات (`Oscillations`) حوالين الحل."
        },
        {
          type: "list",
          titleEn: "Perceptron Convergence Algorithm (6 Steps) — Slide 20:",
          ordered: true,
          items: [
            { textEn: "Start with a randomly chosen weight vector w(0).", arabicNote: "ابدأ بمتجه أوزان عشوائي `w(0)`." },
            { textEn: "Repeat (outer epoch loop).", arabicNote: "كرر دورات التدريب (`Epochs`)." },
            { textEn: "For each training vector pair (Xᵢ, tᵢ):", arabicNote: "مرّ على كل مثال تدريبي `(Xᵢ, tᵢ)` في البيانات." },
            { textEn: "Evaluate the output yᵢ when Xᵢ is the input.", arabicNote: "احسب الخرج الفعلي `yᵢ = sgn(wᵀ Xᵢ)` للمدخل `Xᵢ`." },
            { textEn: "If yᵢ ≠ tᵢ, update weights: wᵢ₊₁ = wᵢ + Δwᵢ = wᵢ + η (tᵢ − yᵢ) Xᵢ; else do nothing.", arabicNote: "لو الخرج غلط (`yᵢ ≠ tᵢ`) عدّل الأوزان بالقاعدة `wᵢ₊₁ = wᵢ + η (tᵢ − yᵢ) Xᵢ` (حيث `tᵢ` الهدف و `yᵢ` الخرج الفعلي للمثال `i`)؛ ولو الخرج صح (`yᵢ = tᵢ`) ما تعملش أي تعديل!" },
            { textEn: "Until the stopping criterion (convergence) is reached: an entire epoch produces ZERO error (all patterns classified correctly y = t for the same w(n), with no weights changing in step 5).", arabicNote: "توقف عند تحقق شرط التقارب (`Convergence`): دورة كاملة (`Epoch`) تمر بصفر أخطاء — يعني كل أنماط التدريب تتصنف صح `y = t` بنفس الأوزان دون أي تعديل في الخطوة 5." }
          ]
        },
        {
          type: "callout",
          kind: "exam",
          titleAr: "مثال Slide 21 — البيرسبترون بدون انحياز (No-Bias Perceptron Example)",
          textEn: "A simplified 2-input, 1-output perceptron WITHOUT a bias has only two adjustable parameters: w₁₁ and w₁₂. Removing the bias leaves a network whose decision boundary MUST pass through the origin (0, 0)!",
          textAr: "نقطة امتحان مباشرة من `Slide 21`: لما نبسط الشبكة لمدخلين ومخرج واحد «بدون انحياز» (`Without a bias`)، بيتبقى عندنا معاملين اتنين بس للتعديل (`w₁₁` و `w₁₂`)، والنتيجة الهندسية الحتمية هي إن حد القرار لازم يمر بنقطة الأصل `(0, 0)`!"
        }
      ]
    },
    {
      id: "dl6-1-multi-output-limits",
      titleEn: "Part 4: Single vs. Multiple-Output Perceptrons, 1-of-M Coding & Limitations",
      isSupplement: false,
      slideRef: "Week 6 · Slides 22–26",
      blocks: [
        {
          type: "table",
          titleEn: "Single-Output vs. Multiple-Output Neuron Perceptrons (Slides 22–24):",
          headers: ["Architecture", "Output Values", "Maximum Categories", "Example"],
          rows: [
            ["Single-Output Neuron", "Scalar y ∈ {−1, +1}", "2 categories (binary classification)", "Yes vs. No, Class +1 vs. Class −1"],
            ["Multiple-Output Neuron (S outputs)", "Vector of S elements, each ∈ {−1, +1}", "2ˢ possible categories (binary coding)", "S = 2 outputs → 2² = 4 classes: (1,1), (1,−1), (−1,1), (−1,−1)"]
          ],
          captionPrefix: "الترجمة والشرح:",
          captionAr: "البيرسبترون أحادي الخرج (`Single-output`) بيصنف البيانات لفئتين فقط (`−1` أو `+1`). أما البيرسبترون متعدد المخارج (`Multiple-output`) اللي فيه `S` خلية خرج، فكل خلية بتطلع `−1` أو `+1` وبالتالي نقدر نمثل حتى `2ˢ` فئة مختلفة باستخدام متجهات الكود الثنائي (مثلاً لو `S = 2` نقدر نمثل `2² = 4` فئات بالأكواد `1 1` و `1 −1` و `−1 1` و `−1 −1`) — أو نستخدم ترميز `1-of-M`!"
        },
        {
          type: "definition",
          titleEn: "\"1-of-M\" (One-vs-All) Output Coding — Slide 25",
          textEn: "Training with \"1-of-M\" coding sets the target output to 1 for the correct class, and sets ALL other target outputs to 0 (unipolar) or −1 (bipolar). For M classes, we use M output neurons.",
          arabicPrefix: "الترجمة والشرح:",
          arabicNote: "ترميز `1-of-M` (أو `one-vs-all` / `One-hot`): بنخصص خلية خرج لكل فئة من الفئات الـ `M`؛ الفئة الصحيحة تاخد هدف `1` وكل باقي الخلايا تاخد `0` (أو `−1` في النظام ثنائي القطب)."
        },
        {
          type: "table",
          titleEn: "Example: 5-Face Recognition using \"1-of-M\" Output Coding (Slide 25):",
          headers: ["Class (Face)", "Unipolar {1, 0} Target Code", "Bipolar {1, −1} Target Code"],
          rows: [
            ["Class 1", "1  0  0  0  0", " 1  −1  −1  −1  −1"],
            ["Class 2", "0  1  0  0  0", "−1   1  −1  −1  −1"],
            ["Class 3", "0  0  1  0  0", "−1  −1   1  −1  −1"],
            ["Class 4", "0  0  0  1  0", "−1  −1  −1   1  −1"],
            ["Class 5", "0  0  0  0  1", "−1  −1  −1  −1   1"]
          ],
          captionPrefix: "الشرح:",
          captionAr: "مثال التعرف على `5` وجوه (`5` فئات): في كل صف، الخلية المقابلة للوجه الصحيح فقط هي اللي قيمتها `1` والباقي أصفار (أو `−1`)."
        },
        {
          type: "definition",
          titleEn: "Limit of the Perceptron Learning Rule (Slide 26)",
          textEn: "• If there is NO separating hyperplane (data is not linearly separable), the perceptron will NEVER classify 100% of the samples correctly — and nothing stops it from trying forever (infinite loop)!\n• Two practical stopping mechanisms:\n  1. Put a limit on the number of iterations, so the algorithm terminates even if the sample set is not linearly separable.\n  2. Include an error bound: stop as soon as the portion/amount of misclassified samples falls below this bound. This key idea is developed in the ADALINE training algorithm.",
          arabicPrefix: "الترجمة والشرح:",
          arabicNote: "قيد خطير في قاعدة البيرسبترون (`Slide 26`): لو البيانات مش قابلة للفصل الخطي، الخطأ عمره ما هيوصل لصفر والخوارزمية هتلف في حلقة لا نهائية (`Infinite loop`)! عشان نوقف التدريب بنضيف أحد حلين: (1) حد أقصى لعدد التكرارات (`Max iterations`)، أو (2) حد مقبول للخطأ (`Error bound`) نتوقف أول ما نسبة الأخطاء تقل عنه — ودي الفكرة الأساسية اللي اتطورت في خوارزمية `ADALINE`!"
        }
      ]
    },
    {
      id: "dl6-1-error-curve-components",
      titleEn: "Part 5: Error-Correcting Learning, Learning Curve, 5 NN Components & Cross-Entropy Loss",
      isSupplement: false,
      slideRef: "Week 6 · Slides 27–33",
      blocks: [
        {
          type: "definition",
          titleEn: "Error-Correcting Learning (Slide 27)",
          textEn: "• Objective: start from an arbitrary initial error point (determined by the initial synaptic weights) and move toward a global minimum error in a step-by-step fashion.\n• It is closed-loop feedback learning.\n• Two major examples:\n  1. The Least-Mean-Square (LMS) algorithm (Widrow and Hoff), also called the delta rule.\n  2. Its generalization known as the Back-Propagation (BP) algorithm.",
          arabicPrefix: "الترجمة والشرح:",
          arabicNote: "التعلم بتصحيح الخطأ (`Error-Correcting Learning`): بنبدأ من نقطة خطأ عشوائية بتحددها الأوزان الابتدائية، وبننزل خطوة بخطوة نحو أقل خطأ عالمي (`Global Minimum Error`) عبر تغذية راجعة بحلقة مغلقة (`Closed-loop feedback`). أشهر مثالين هما: خوارزمية `LMS` (أو قاعدة دلتا لـ `Widrow & Hoff`)، وتعميمها للطبقات المتعددة خوارزمية `Backpropagation (BP)`."
        },
        {
          type: "list",
          titleEn: "Learning Curve & Four State-Space Elements (Slides 28–29):",
          ordered: true,
          items: [
            { leadEn: "Initial state:", textEn: "A random set of weights.", arabicNote: "الحالة الابتدائية: مجموعة عشوائية من الأوزان." },
            { leadEn: "Goal state:", textEn: "A set of weights that minimizes the error on the training set.", arabicNote: "حالة الهدف: مجموعة الأوزان اللي بتصغّر الخطأ على بيانات التدريب." },
            { leadEn: "Evaluation function (performance index, cost function, or loss function):", textEn: "An error function measuring how far the model is from the goal.", arabicNote: "دالة التقييم (أو مؤشر الأداء / دالة التكلفة / دالة الخسارة): دالة خطأ بتقيس جودة الأوزان الحالية." },
            { leadEn: "Operators:", textEn: "How to move from one state to the other; defined by the learning algorithm.", arabicNote: "المشغلات (`Operators`): قواعد الانتقال من حالة أوزان للتانية، واللي بتحددها خوارزمية التعلم." }
          ],
          footerPrefix: "تعريف منحنى التعلم (Learning Curve):",
          footerAr: "منحنى التعلم (`Learning Curve`) بيوضح تطور وانخفاض الخطأ عبر دورات التدريب (`Epochs`)، وهدفه يكشف لنا هل الشبكة فعلاً بتتحسن وتتقدم في التعلم ولا لأ."
        },
        {
          type: "diagram",
          titleEn: "Error Surface (Local vs. Global Minimum) & Typical Learning Curve (Slides 27–29)",
          svg: `<svg viewBox="0 0 650 195" width="630" height="190" xmlns="http://www.w3.org/2000/svg" font-family="Inter, sans-serif">
            <defs>
              <marker id="arrDL6Curve" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse">
                <path d="M0,1 L9,5 L0,9 z" fill="#64748b"/>
              </marker>
            </defs>
            <!-- Left Panel: Local vs Global Minimum -->
            <g transform="translate(8,8)">
              <rect width="308" height="178" rx="10" fill="none" stroke="#94a3b8" stroke-width="1.3"/>
              <text x="154" y="21" fill="currentColor" font-size="12.5" font-weight="800" text-anchor="middle">Error Surface: Local vs. Global Minimum</text>
              <line x1="34" y1="154" x2="288" y2="154" stroke="#64748b" stroke-width="1.5" marker-end="url(#arrDL6Curve)"/>
              <line x1="34" y1="154" x2="34" y2="32" stroke="#64748b" stroke-width="1.5" marker-end="url(#arrDL6Curve)"/>
              <text x="275" y="168" fill="currentColor" font-size="11" font-weight="700">Weights (w)</text>
              <text x="26" y="42" fill="currentColor" font-size="11" font-weight="700" text-anchor="end">E</text>
              <!-- Non-convex curve -->
              <path d="M46,52 C72,118 106,118 130,90 C150,68 164,68 182,110 C200,152 232,152 268,54" fill="none" stroke="#0284c7" stroke-width="2.8"/>
              <!-- Initial point -->
              <circle cx="54" cy="68" r="5" fill="#d97706"/>
              <text x="64" y="64" fill="#d97706" font-size="10.5" font-weight="700">Initial Error</text>
              <!-- Local minimum -->
              <circle cx="94" cy="112" r="5.5" fill="#dc2626"/>
              <text x="94" y="132" fill="#dc2626" font-size="10.5" font-weight="800" text-anchor="middle">Local Minimum</text>
              <!-- Global minimum -->
              <circle cx="218" cy="144" r="6" fill="#16a34a"/>
              <text x="218" y="168" fill="#16a34a" font-size="10.5" font-weight="800" text-anchor="middle">Global Minimum</text>
            </g>
            <!-- Right Panel: Learning Curve -->
            <g transform="translate(332,8)">
              <rect width="308" height="178" rx="10" fill="none" stroke="#94a3b8" stroke-width="1.3"/>
              <text x="154" y="21" fill="currentColor" font-size="12.5" font-weight="800" text-anchor="middle">Learning Curve (Error vs. Epochs)</text>
              <line x1="42" y1="150" x2="288" y2="150" stroke="#64748b" stroke-width="1.5" marker-end="url(#arrDL6Curve)"/>
              <line x1="42" y1="150" x2="42" y2="32" stroke="#64748b" stroke-width="1.5" marker-end="url(#arrDL6Curve)"/>
              <text x="165" y="170" fill="currentColor" font-size="11" font-weight="700" text-anchor="middle">Training Epochs / Iterations</text>
              <text x="18" y="94" fill="currentColor" font-size="11" font-weight="700" transform="rotate(-90 18 94)" text-anchor="middle">Error / Loss</text>
              <!-- Decreasing curve -->
              <path d="M52,44 C78,108 128,130 276,136" fill="none" stroke="#16a34a" stroke-width="3"/>
              <!-- Dashed goal line -->
              <line x1="42" y1="138" x2="282" y2="138" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4,3"/>
              <text x="195" y="122" fill="#16a34a" font-size="11" font-weight="700">Error decreases</text>
              <text x="195" y="135" fill="#64748b" font-size="10">(approaches Goal State)</text>
              <circle cx="52" cy="44" r="4.5" fill="#d97706"/>
              <text x="64" y="48" fill="#d97706" font-size="10.5" font-weight="700">Initial State</text>
            </g>
          </svg>`,
          captionAr: "على اليسار (`Slide 27`): سطح الخطأ موضحاً الفرق بين القاع المحلي (`Local Minimum`) والقاع العالمي (`Global Minimum`). وعلى اليمين (`Slides 28–29`): منحنى التعلم (`Learning Curve`) يوضح تناقص الخطأ تدريجياً من الحالة الابتدائية حتى الوصول لحالة الهدف عبر دورات التدريب."
        },
        {
          type: "list",
          titleEn: "Five Important Components of a Neural Network (Apart from Neurons) — Slides 31–32:",
          ordered: true,
          items: [
            { leadEn: "Activation functions:", textEn: "Transform the sum of weights and biases of each layer — adds non-linearity to the model.", arabicNote: "دوال التنشيط: تحول المجموع الموزون + الانحياز وتضيف اللاخطية (`Non-linearity`) للنموذج." },
            { leadEn: "Loss function (cost / objective / error function):", textEn: "Measures how well the NN reproduces the training data by comparing target (actual) value and predicted value, so weights can be updated via gradient descent to reduce loss on the next evaluation.", arabicNote: "دالة الخسارة: بتقيس مدى جودة النموذج بمقارنة القيمة الحقيقية بالمتوقعة عشان نعدّل الأوزان بـ `Gradient Descent` ونقلل الخسارة في الخطوة الجاية." },
            { leadEn: "Optimization algorithm:", textEn: "Finds weights and bias values that minimize (locally) the Loss function. Deep learning neural networks are trained using Stochastic Gradient Descent (SGD).", arabicNote: "خوارزمية التحسين: بتدور على الأوزان والانحيازات اللي تصغّر دالة الخسارة؛ وفي التعلم العميق بنستخدم `Stochastic Gradient Descent (SGD)`." },
            { leadEn: "Hyperparameters:", textEn: "Settings that are difficult to optimize directly (Learning Rate, Momentum term, # of hidden layers, etc.). Settled at first — NO training for them!", arabicNote: "المعاملات الفائقة (`Hyperparameters`): إعدادات زي معدل التعلم `LR` و `Momentum` وعدد الطبقات المخفية — بتتحدد في البداية ومبيحصلهاش تدريب تلقائي زي الأوزان!" },
            { leadEn: "Regularization techniques:", textEn: "Prevent over-fitting of the NN to the training data.", arabicNote: "تقنيات التنظيم (`Regularization`): بتمنع الحفظ الزائد (`Over-fitting`) لبيانات التدريب." }
          ]
        },
        {
          type: "definition",
          titleEn: "Cross-Entropy Loss (Brief Introduction) — Slide 33",
          textEn: "• Why not only MSE? MSE suits regression and linear outputs (ADALINE). For classification with sigmoid or softmax outputs, cross-entropy is the standard choice.\n• Key Gradient Advantage: With sigmoid + binary CE or softmax + multi-class CE, the gradient simplifies cleanly to ∂L/∂z = y − t, so learning does NOT slow down when the output saturates (a major weakness of MSE with sigmoid outputs!).\n• Note: Softmax and other activations (ReLU, …) were covered in Lecture 5.",
          arabicPrefix: "الترجمة والشرح:",
          arabicNote: "سؤال امتحان ممتاز من `Slide 33`: ليه مش بنستخدم `MSE` بس في التصنيف؟ لأن `MSE` مناسب للانحدار والمخرجات الخطية زي `ADALINE`؛ أما في التصنيف مع `Sigmoid` أو `Softmax` فدالة `Cross-Entropy` هي الاختيار القياسي. السبب الرياضي الخطير: لما ندمج `Cross-Entropy` مع `Sigmoid` أو `Softmax`، مشتقة الخسارة بالنسبة للمدخل قبل التنشيط `z` بتتبسط لـ `∂L/∂z = y − t` (يعني مشتقة السيجمايد اللي كانت بتقرب من الصفر عند التشبع اختفت تماماً!)، وبالتالي التعلم ما بيبطّأش لما الخرج يتشبع — بعكس `MSE + Sigmoid`!"
        },
        {
          type: "formula",
          titleEn: "Binary & Multi-Class Cross-Entropy Loss Formulas (Slide 33):",
          formula: "1) Binary Cross-Entropy (sigmoid output y ∈ (0, 1), target t ∈ {0, 1}):\n   L = −[ t log y + (1 − t) log(1 − y) ]     (where log = ln, natural logarithm)\n\n2) Multi-Class Cross-Entropy (softmax outputs, one-hot targets tₖ):\n   L = − Σₖ tₖ log yₖ     where   yₖ = exp(zₖ) / Σₘ exp(zₘ)\n\n3) Gradient w.r.t. pre-activation z (both pairings):\n   ∂L / ∂z = y − t",
          latex: "\\begin{aligned} L_{\\text{BCE}} &= -\\bigl[t \\ln y + (1 - t)\\ln(1 - y)\\bigr] \\\\ L_{\\text{CE}} &= -\\sum_{k} t_k \\ln y_k, \\qquad y_k = \\frac{e^{z_k}}{\\sum_m e^{z_m}}, \\qquad \\frac{\\partial L}{\\partial z} = y - t \\end{aligned}",
          noteAr: "احفظ الثلاث معادلات دول من `Slide 33` (مع ملاحظة أن `log` هنا تعني اللوغاريتم الطبيعي `ln` للأساس `e`): (1) `Binary Cross-Entropy` للتصنيف الثنائي مع `Sigmoid`، (2) `Multi-class Cross-Entropy` للتصنيف متعدد الفئات مع `Softmax` وأهداف `One-hot`، (3) المشتقة الذهبية `∂L/∂z = y − t` اللي بتمنع بطء التعلم عند تشبع الخرج!"
        }
      ]
    },
    {
      id: "dl6-1-adaline-cost",
      titleEn: "Part 6: ADALINE Architecture, Empirical Risk (MSE) & Convex Error Landscape",
      isSupplement: false,
      slideRef: "Week 6 · Slides 34–37",
      blocks: [
        {
          type: "definition",
          titleEn: "ADALINE (Adaptive Linear Neuron) Networks — Slide 34",
          textEn: "• Introduced in 1960 by Bernard Widrow and his student Marcian Hoff.\n• Learning rule: Least Mean Square (LMS) algorithm — also called the Widrow-Hoff algorithm or the delta rule.\n• Can ONLY train a single-layer network.\n• Fundamental Limitation: Both Perceptron and ADALINE can ONLY solve linearly separable problems (where input patterns can be separated by a linear hyperplane, such as AND and OR).",
          arabicPrefix: "الترجمة والشرح:",
          arabicNote: "شبكة `ADALINE` (الخلية الخطية التكيفية — `Adaptive Linear Neuron`) قدمها `Bernard Widrow` وطالبه `Marcian Hoff` سنة `1960` ومعاها قاعدة التعلم `LMS` (بتتسمى كمان خوارزمية `Widrow-Hoff` أو قاعدة دلتا `Delta Rule`). هي شبكة طبقة واحدة فقط، وزي البيرسبترون بالظبط ما تقدرش تحل غير المسائل القابلة للفصل الخطي (`AND` و `OR`)."
        },
        {
          type: "diagram",
          titleEn: "ADALINE Architecture — Linear Activation y = v & LMS Feedback Loop (Slide 35)",
          svg: `<svg viewBox="0 0 650 225" width="630" height="220" xmlns="http://www.w3.org/2000/svg" font-family="Inter, sans-serif">
            <defs>
              <marker id="arrDL6Ada" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M0,1 L9,5 L0,9 z" fill="#1e3a5f"/>
              </marker>
              <marker id="arrDL6AdaR" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M0,1 L9,5 L0,9 z" fill="#dc2626"/>
              </marker>
            </defs>
            <!-- Inputs -->
            <rect x="18" y="18" width="54" height="28" rx="6" fill="#fef3c7" stroke="#b45309" stroke-width="1.5"/>
            <text x="45" y="37" fill="#92400e" font-size="12" font-weight="800" text-anchor="middle">x₀=+1</text>
            <rect x="18" y="62" width="54" height="28" rx="6" fill="#eef4fb" stroke="#1e3a5f" stroke-width="1.5"/>
            <text x="45" y="81" fill="#0f294a" font-size="12" font-weight="700" text-anchor="middle">x₁(n)</text>
            <rect x="18" y="106" width="54" height="28" rx="6" fill="#eef4fb" stroke="#1e3a5f" stroke-width="1.5"/>
            <text x="45" y="125" fill="#0f294a" font-size="12" font-weight="700" text-anchor="middle">x₂(n)</text>
            <text x="45" y="152" fill="currentColor" font-size="14" font-weight="800" text-anchor="middle">⋮</text>
            <rect x="18" y="160" width="54" height="28" rx="6" fill="#eef4fb" stroke="#1e3a5f" stroke-width="1.5"/>
            <text x="45" y="179" fill="#0f294a" font-size="12" font-weight="700" text-anchor="middle">xₘ(n)</text>
            <!-- Summing junction -->
            <circle cx="215" cy="100" r="28" fill="#e0f2fe" stroke="#0284c7" stroke-width="2.2"/>
            <text x="215" y="108" fill="#0c4a6e" font-size="24" font-weight="800" text-anchor="middle">Σ</text>
            <!-- Weighted edges -->
            <line x1="72" y1="32" x2="190" y2="85" stroke="#1e3a5f" stroke-width="2" marker-end="url(#arrDL6Ada)"/>
            <text x="128" y="48" fill="#b45309" font-size="11.5" font-weight="800">w₀ = b</text>
            <line x1="72" y1="76" x2="185" y2="95" stroke="#1e3a5f" stroke-width="2" marker-end="url(#arrDL6Ada)"/>
            <text x="128" y="79" fill="currentColor" font-size="11.5" font-weight="700">w₁</text>
            <line x1="72" y1="120" x2="185" y2="105" stroke="#1e3a5f" stroke-width="2" marker-end="url(#arrDL6Ada)"/>
            <text x="128" y="125" fill="currentColor" font-size="11.5" font-weight="700">w₂</text>
            <line x1="72" y1="174" x2="192" y2="117" stroke="#1e3a5f" stroke-width="2" marker-end="url(#arrDL6Ada)"/>
            <text x="132" y="160" fill="currentColor" font-size="11.5" font-weight="700">wₘ</text>
            <!-- Linear activation block -->
            <line x1="243" y1="100" x2="294" y2="100" stroke="#1e3a5f" stroke-width="2.2" marker-end="url(#arrDL6Ada)"/>
            <text x="268" y="90" fill="currentColor" font-size="12" font-weight="700" text-anchor="middle">v</text>
            <rect x="298" y="68" width="128" height="64" rx="8" fill="#ecfdf5" stroke="#0d9488" stroke-width="2"/>
            <text x="362" y="92" fill="#064e3b" font-size="12" font-weight="800" text-anchor="middle">Linear Transfer</text>
            <text x="362" y="110" fill="#064e3b" font-size="12" font-weight="700" text-anchor="middle">y = f(v) = v</text>
            <!-- Output to comparator -->
            <line x1="426" y1="100" x2="496" y2="100" stroke="#0d9488" stroke-width="2.2" marker-end="url(#arrDL6Ada)"/>
            <text x="462" y="89" fill="#0d9488" font-size="12" font-weight="800" text-anchor="middle">yₖ(n)</text>
            <!-- Error comparator -->
            <circle cx="522" cy="100" r="22" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/>
            <text x="522" y="106" fill="#991b1b" font-size="17" font-weight="800" text-anchor="middle">Σ</text>
            <text x="488" y="116" fill="#dc2626" font-size="16" font-weight="800">−</text>
            <text x="534" y="72" fill="#16a34a" font-size="15" font-weight="800">+</text>
            <!-- Desired target d(n) -->
            <line x1="522" y1="24" x2="522" y2="74" stroke="#16a34a" stroke-width="2.2" marker-end="url(#arrDL6Ada)"/>
            <text x="522" y="17" fill="#16a34a" font-size="12.5" font-weight="800" text-anchor="middle">Desired dₖ(n)</text>
            <!-- Output arrow right -->
            <line x1="544" y1="100" x2="628" y2="100" stroke="#dc2626" stroke-width="2" marker-end="url(#arrDL6AdaR)"/>
            <text x="588" y="89" fill="#dc2626" font-size="11.5" font-weight="800" text-anchor="middle">eₖ = dₖ − yₖ</text>
            <!-- Feedback loop to weights -->
            <path d="M522,122 L522,205 L128,205 L128,170" fill="none" stroke="#dc2626" stroke-width="2.2" stroke-dasharray="6,3" marker-end="url(#arrDL6AdaR)"/>
            <rect x="242" y="188" width="212" height="28" rx="6" fill="#fee2e2" stroke="#dc2626" stroke-width="1.5"/>
            <text x="348" y="206" fill="#991b1b" font-size="11.5" font-weight="800" text-anchor="middle">LMS Update: Δw = η (d − y) x</text>
          </svg>`,
          captionAr: "معمارية `ADALINE` (`Slide 35`): الفرق الجوهري عن البيرسبترون هو إن دالة التنشيط أثناء التعلم هي «الدالة الخطية» (`Linear Transfer Function: y = f(v) = v`)، فإشارة الخطأ `eₖ(n) = dₖ(n) − yₖ(n)` بتكون مستمرة وقابلة للتفاضل وبترجع تعدّل الأوزان بقاعدة `LMS`!"
        },
        {
          type: "formula",
          titleEn: "ADALINE Cost Function / Empirical Risk — Batch MSE (Slide 36):",
          formula: "Error signal for neuron k at iteration n:   eₖ(n) = dₖ(n) − yₖ(n)\n\nTotal Loss over entire dataset (Batch Mean Squared Error):\nE(n) = (1 / m) Σₚ₌₁ᵐ ½ (dᵖ − yᵖ)²",
          latex: "e_k(n) = d_k(n) - y_k(n), \\qquad E(n) = \\frac{1}{m} \\sum_{p=1}^{m} \\frac{1}{2}\\bigl(d^p - y^p\\bigr)^2",
          noteAr: "دالة التكلفة (اللي بتتسمى كمان `Objective function`, `Loss function`, `Empirical Risk`): بنحسب متوسط نصف مربع الخطأ على كل أمثلة التدريب الـ `m`. لاحظ وجود `½` عشان لما نشتق التربيع الـ `2` تطير مع النص وتتبسط المعادلة!"
        },
        {
          type: "callout",
          kind: "note",
          titleAr: "ميزة سطح الخطأ في ADALINE (Slide 37) — قاع واحد فقط!",
          textEn: "In the error space of linear networks (ADALINE), the MSE cost function is a convex bowl with ONLY ONE minimum — called the GLOBAL MINIMUM. Moving downhill as fast as possible (largest reduction in error) is called the direction of STEEPEST DESCENT.",
          textAr: "معلومة امتحان ذهبية من `Slide 37`: لأن `ADALINE` شبكة خطية بدالة تكلفة تربيعية (`MSE`)، سطح الخطأ في فضاء الأوزان له قاع واحد فقط هو «القاع العالمي» (`Global Minimum`) ومفيش قيعان محلية مضللة! وأسرع اتجاه للنزول لتقليل الخطأ اسمه «الانحدار الأشد» (`Steepest Descent`)."
        }
      ]
    },
    {
      id: "dl6-1-gradient-descent-lms",
      titleEn: "Part 7: Steepest Descent, Gradient Descent Algorithm & LMS Rule Derivation",
      isSupplement: false,
      slideRef: "Week 6 · Slides 38–42",
      blocks: [
        {
          type: "definition",
          titleEn: "Steepest Descent & Direction of the Gradient (Slide 39)",
          textEn: "• Any differentiable function:\n  – Increases most rapidly in the direction of the POSITIVE gradient (+∂E/∂w).\n  – Decreases most rapidly in the direction of the NEGATIVE gradient (−∂E/∂w).\n• Therefore, we change weights by a short step in the direction of the negative gradient (greatest rate of error decrease):\n  Δw = −η · ∂E/∂w",
          arabicPrefix: "الترجمة والشرح:",
          arabicNote: "التدرج الموجب (`+Gradient`) بيشاور دايماً لأسرع اتجاه لصعود الدالة، وبالتالي التدرج السالب (`−Gradient`) بيشاور لأسرع اتجاه لهبوط وتقليل الخطأ (`Steepest Descent`). عشان كده بنحرك الأوزان عكس إشارة الميل بمقدار خطوة صغيرة يحكمها معدل التعلم: `Δw = −η · ∂E/∂w`."
        },
        {
          type: "diagram",
          titleEn: "1-D Gradient Descent: Slope Sign Determines Direction of Weight Update (Slides 39–40)",
          svg: `<svg viewBox="0 0 620 205" width="600" height="200" xmlns="http://www.w3.org/2000/svg" font-family="Inter, sans-serif">
            <defs>
              <marker id="arrDL6Grad" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M0,1 L9,5 L0,9 z" fill="#16a34a"/>
              </marker>
            </defs>
            <!-- Axes -->
            <line x1="65" y1="168" x2="555" y2="168" stroke="#64748b" stroke-width="1.8"/>
            <line x1="310" y1="176" x2="310" y2="20" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4,3"/>
            <text x="562" y="172" fill="currentColor" font-size="13" font-weight="800">w</text>
            <text x="52" y="28" fill="currentColor" font-size="13" font-weight="800">E(w)</text>
            <line x1="65" y1="168" x2="65" y2="24" stroke="#64748b" stroke-width="1.8"/>
            <!-- Parabola -->
            <path d="M115,32 Q310,270 505,32" fill="none" stroke="#0284c7" stroke-width="3.2"/>
            <!-- Left point: negative slope -->
            <circle cx="178" cy="99" r="6" fill="#dc2626"/>
            <line x1="148" y1="62" x2="212" y2="140" stroke="#d97706" stroke-width="2" stroke-dasharray="5,3"/>
            <line x1="186" y1="106" x2="242" y2="132" stroke="#16a34a" stroke-width="2.6" marker-end="url(#arrDL6Grad)"/>
            <rect x="76" y="108" width="144" height="48" rx="7" fill="#fef3c7" stroke="#d97706" stroke-width="1.3"/>
            <text x="148" y="126" fill="#92400e" font-size="11" font-weight="800" text-anchor="middle">Slope ∂E/∂w &lt; 0</text>
            <text x="148" y="144" fill="#064e3b" font-size="11" font-weight="700" text-anchor="middle">⇒ Δw &gt; 0 (Increase w →)</text>
            <!-- Right point: positive slope -->
            <circle cx="442" cy="99" r="6" fill="#dc2626"/>
            <line x1="408" y1="140" x2="472" y2="62" stroke="#d97706" stroke-width="2" stroke-dasharray="5,3"/>
            <line x1="434" y1="106" x2="378" y2="132" stroke="#16a34a" stroke-width="2.6" marker-end="url(#arrDL6Grad)"/>
            <rect x="404" y="108" width="148" height="48" rx="7" fill="#fef3c7" stroke="#d97706" stroke-width="1.3"/>
            <text x="478" y="126" fill="#92400e" font-size="11" font-weight="800" text-anchor="middle">Slope ∂E/∂w &gt; 0</text>
            <text x="478" y="144" fill="#064e3b" font-size="11" font-weight="700" text-anchor="middle">⇒ Δw &lt; 0 (← Decrease w)</text>
            <!-- Global Minimum -->
            <circle cx="310" cy="151" r="6.5" fill="#16a34a"/>
            <text x="310" y="191" fill="#16a34a" font-size="12" font-weight="800" text-anchor="middle">Minimum (∂E/∂w = 0 ⇒ Δw = 0)</text>
          </svg>`,
          captionAr: "قانون إشارة الميل في `Gradient Descent` (`Slides 39–40`): لو الميل موجب (`∂E/∂w > 0` — على يمين القاع) يبقى `Δw = −η(∂E/∂w)` سالب فبننقص `w` ونمشي شمال ناحية القاع؛ ولو الميل سالب (`∂E/∂w < 0` — على يسار القاع) يبقى `Δw` موجب فبنزود `w` ونمشي يمين ناحية القاع!"
        },
        {
          type: "list",
          titleEn: "Gradient Descent Rule & 5-Step Algorithm (Slides 40–41):",
          ordered: true,
          items: [
            { textEn: "Initialize weights randomly (W).", arabicNote: "ابدأ بتهيئة الأوزان عشوائياً." },
            { textEn: "Loop until convergence.", arabicNote: "كرر الخطوات حتى يتحقق التقارب." },
            { textEn: "Compute the gradient ∂E/∂W (partial derivative of error w.r.t. each weight).", arabicNote: "احسب التدرج (المشتقة الجزئية لدالة الخطأ بالنسبة لكل وزن)." },
            { textEn: "Update weights: W ← W − η · ∂E/∂W.", arabicNote: "حدّث الأوزان بخطوة صغيرة في عكس اتجاه التدرج." },
            { textEn: "Return optimized weights W.", arabicNote: "أرجع الأوزان النهائية المثلى." }
          ],
          footerPrefix: "تحذير مهم (Slide 40):",
          footerAr: "في الشبكات غير الخطية العامة (بخلاف `ADALINE`)، خوارزمية `Gradient Descent` مش بتضمن دايماً الوصول للقاع العالمي وممكن «تتحشر» في قاع محلي (`Can get stuck at a local minimum`)!"
        },
        {
          type: "example",
          titleEn: "LMS Algorithm Derivation — Single Training Example (Slide 42)",
          badgeAr: "إثبات السلايد 42",
          introAr: "عشان نطبق `Gradient Descent` على `ADALINE`، لازم نشتق الطرف الأيمن `∂E/∂w`. بنبدأ بحالة مثال تدريبي واحد عشان نتخلص من علامة المجموع مؤقتاً:",
          given: [
            "Input xⱼ(n), desired target dₖ(n), linear output yₖ(n) = Σⱼ wₖⱼ xⱼ(n)",
            "Error signal: eₖ(n) = dₖ(n) − yₖ(n)",
            "Single-example cost: E(n) = ½ eₖ²(n)"
          ],
          required: ["Derive the LMS (Widrow-Hoff / delta) weight update rule Δwₖⱼ."],
          steps: [
            {
              titleEn: "Step 1: Apply Chain Rule to E(n) = ½ (dₖ − yₖ)²",
              math: "∂E / ∂wₖⱼ = ½ · 2 · eₖ(n) · (∂eₖ / ∂wₖⱼ) = eₖ(n) · ∂(dₖ − yₖ) / ∂wₖⱼ",
              noteAr: "الـ `2` اللي نزلت من التربيع طارت مع الـ `½`! وعشان `dₖ` ثابت لا يعتمد على الوزن، مشتقة `dₖ − yₖ` هي `−∂yₖ/∂wₖⱼ`."
            },
            {
              titleEn: "Step 2: Differentiate linear output yₖ = Σᵢ wₖᵢ xᵢ",
              math: "∂yₖ / ∂wₖⱼ = xⱼ(n)   ⇒   ∂E / ∂wₖⱼ = −eₖ(n) · xⱼ(n) = −(dₖ − yₖ) xⱼ",
              noteAr: "بما إن الخرج خطي (`y = v`)، فمشتقته بالنسبة للوزن `wₖⱼ` بتساوي المدخل المقابل `xⱼ` مباشرة!"
            },
            {
              titleEn: "Step 3: Substitute into Gradient Descent Δw = −η · ∂E/∂w",
              math: "Δwₖⱼ = −η · [ −(dₖ − yₖ) xⱼ ]  =  η (dₖ − yₖ) xⱼ  =  η · eₖ(n) · xⱼ(n)",
              noteAr: "السالب مع السالب بقى موجب، فحصلنا على قانون `LMS / Delta Rule` الشهير: `Δw = η (d − y) x`!"
            }
          ],
          finalAnswer: "LMS Update Rule:  Δwₖⱼ = η (dₖ − yₖ) xⱼ   (i.e., w(new) = w(old) + η (d − y) x)",
          noteAr: "لاحظ إن شكل المعادلة شبه قاعدة البيرسبترون، بس الفرق الجوهري إن `y` هنا هو الخرج الخطي المستمر `v` مش `sgn(v)`، فمقدار الخطأ `(d − y)` بيبقى دقيق ومتدرج!"
        }
      ]
    },
    {
      id: "dl6-1-gd-variants-lr",
      titleEn: "Part 8: Batch GD, SGD, Mini-Batch SGD & Choosing the Learning Rate η",
      isSupplement: false,
      slideRef: "Week 6 · Slides 43–49",
      blocks: [
        {
          type: "formula",
          titleEn: "Three Variants of Gradient Descent (Slides 43–48):",
          formula: "1) Batch Gradient Descent (entire dataset of m examples per step):\n   Δwᵢⱼ = −η ∇E(wᵢⱼ) = η Σₚ₌₁ᵐ (dᵢᵖ − yᵢᵖ) xⱼᵖ   (Slide 43 absorbs 1/m into η)\n\n2) Stochastic Gradient Descent — SGD / Incremental GD (1 example per step):\n   For p = 1 to m:   Δwᵢⱼ = −η ∇E(wᵢⱼ) = η (dᵢᵖ − yᵢᵖ) xⱼᵖ\n\n3) Mini-Batch SGD (B examples per step, e.g., B ≈ 100 — MIT 6.S191):\n   ∂J(W)/∂W = (1 / B) Σₖ₌₁ᴮ ∂Jₖ(W)/∂W   ⇒   W ← W − η · ∂J(W)/∂W",
          latex: "\\begin{aligned} \\text{Batch GD:} &\\quad \\Delta w_{ij} = \\eta \\sum_{p=1}^{m} (d_i^p - y_i^p) x_j^p \\\\ \\text{SGD:} &\\quad \\Delta w_{ij} = \\eta (d_i^p - y_i^p) x_j^p \\\\ \\text{Mini-Batch:} &\\quad \\frac{\\partial J}{\\partial W} = \\frac{1}{B} \\sum_{k=1}^{B} \\frac{\\partial J_k}{\\partial W}, \\quad W \\leftarrow W - \\eta \\frac{\\partial J}{\\partial W} \\end{aligned}",
          noteAr: "الثلاث صور لانحدار التدرج:\n1) `Batch GD`: بيمر على كل أمثلة التدريب الـ `m` ويجمع التدرجات كلها قبل ما ياخد خطوة تحديث واحدة (ملاحظة رياضية: `Slide 43` تدمج الثابت `1/m` من متوسط الـ `MSE` في `Slide 36` داخل معامل التعلم `η`).\n2) `SGD` (اسمه كمان `Incremental GD`): بيحسب التدرج ويحدث الأوزان فور كل مثال تدريبي واحد.\n3) `Mini-Batch SGD`: بياخد دفعة صغيرة من `B` مثال (عادةً `B ≈ 100`) ويحسب متوسط التدرج عليها — وده المعيار الأساسي في التعلم العميق!"
        },
        {
          type: "list",
          titleEn: "ADALINE Training Algorithm using SGD (5 Steps) — Slide 45:",
          ordered: true,
          items: [
            { textEn: "Initialize the weights to small random values and select a learning rate η.", arabicNote: "ابدأ بأوزان عشوائية صغيرة واختر معدل تعلم `η`." },
            { textEn: "Repeat (outer epoch loop).", arabicNote: "كرر دورات التدريب." },
            { textEn: "For each of m training patterns (X, t): compute v = b + wᵀx, linear output y = f(v) = v, error e = t − y, and update bias & weights: wᵢ(new) = wᵢ(old) + η (t − y) xᵢ.", arabicNote: "لكل نمط تدريبي: احسب `v` والخرج الخطي `y = v` والخطأ `e = t − y` وعدّل الانحياز والأوزان فوراً." },
            { textEn: "End for (finish one pass through all m patterns).", arabicNote: "أنهِ المرور على كل الأمثلة الـ `m`." },
            { textEn: "Until stopping criterion is reached: compute MSE across all training samples: mse(n) = (1/m) Σₖ₌₁ᵐ ½ eₖ²(n). Stop if MSE < specified threshold; otherwise cycle again (go to step 2).", arabicNote: "احسب متوسط مربع الخطأ `MSE` على كل الأمثلة؛ لو قلّ عن الحد المحدد (`Specified value`) وقف التدريب، وإلا ارجع للخطوة 2 لدورة جديدة!" }
          ]
        },
        {
          type: "table",
          titleEn: "Comparison: Batch GD vs. Stochastic GD (SGD) vs. Mini-Batch SGD (Slides 43–48):",
          headers: ["Variant", "Samples per Update", "Pros", "Cons / Key Notes"],
          rows: [
            ["Batch GD", "All m training samples", "Exact gradient of full cost E; smooth descent", "Must scan entire training set before taking 1 single step — very costly when m is large"],
            ["Stochastic GD (SGD / Incremental)", "1 single sample", "Gets close to minimum error much faster than Batch GD; preferred when training set is large", "Noisy gradient estimate per step (fluctuates around minimum)"],
            ["Mini-Batch SGD (MIT 6.S191)", "Small batch B (typically B ≈ 100); init W ~ N(0, σ²)", "More accurate gradient estimate → smoother convergence; allows larger learning rates; parallelizable on GPUs → fast training!", "Best trade-off; standard optimizer basis in modern Deep Learning"]
          ],
          captionPrefix: "الترجمة والشرح:",
          captionAr: "مقارنة امتحانات ممتازة بين الثلاث طرق (`Slides 46–48`): `Batch GD` مكلف جداً لما البيانات تكبر لأنه بيمسح الـ `m` مثال كاملين عشان خطوة واحدة بس؛ `SGD` بيقرب من الحد الأدنى أسرع بكتير في البيانات الضخمة؛ و `Mini-Batch SGD` (`B ≈ 100`) بيدمج مزايا الاتنين: تقدير أدق للتدرج ← تقارب أنعم (`Smoother convergence`) + يسمح بـ `Learning Rate` أكبر + بيتنفذ بالتوازي بسرعة هائلة على كروت الـ `GPU`!"
        },
        {
          type: "list",
          titleEn: "Convergence Phenomenon & How to Choose Learning Rate η (Slide 49):",
          items: [
            { leadEn: "Too big η:", textEn: "The system will oscillate and will NOT converge (may diverge).", arabicNote: "معدل تعلم كبير جداً ← النظام يتذبذب ولا يتقارب أبداً!" },
            { leadEn: "Too small η:", textEn: "The system will take a very long time to converge.", arabicNote: "معدل تعلم صغير جداً ← النظام بياخد وقت طويل جداً للتقارب." },
            { leadEn: "Selection method:", textEn: "Typically selected by trial and error (it is a hyperparameter you must experiment with).", arabicNote: "يُختار عادةً بالتجربة والخطأ (`Trial and error`) لأنه `Hyperparameter`." },
            { leadEn: "Typical range & starting point:", textEn: "Typical range: 0.01 < η < 1.0; often start at η = 0.1.", arabicNote: "المدى الشائع `0.01 < η < 1.0` وغالباً بنبدأ عند `0.1`." },
            { leadEn: "Rule of thumb with m inputs:", textEn: "Sometimes suggested: 0.1/m < η < 1.0/m, where m is the number of inputs.", arabicNote: "قاعدة عملية مهمة للامتحان: `0.1/m < η < 1.0/m` حيث `m` عدد المدخلات (كل ما المدخلات تزيد بنصغّر `η`!)." },
            { leadEn: "Common practical values:", textEn: "Usually we test η ∈ {0.1, 0.01, 0.001}.", arabicNote: "أشهر القيم اللي بنجربها عملياً: `0.1` أو `0.01` أو `0.001`." }
          ]
        }
      ]
    },
    {
      id: "dl6-1-comparison-mlp-bridge",
      titleEn: "Part 9: ADALINE vs. Perceptron Comparison & Bridge to MLP / Backpropagation",
      isSupplement: false,
      slideRef: "Week 6 · Slides 50–52",
      blocks: [
        {
          type: "table",
          titleEn: "Comprehensive Comparison: Perceptron vs. ADALINE (Slide 50):",
          headers: ["Aspect", "Perceptron (Rosenblatt, 1958)", "ADALINE (Widrow & Hoff, 1960)"],
          rows: [
            ["Shared Inherent Limitation", "Single-layer → linearly separable problems ONLY (AND, OR; fails on XOR)", "Single-layer → linearly separable problems ONLY (AND, OR; fails on XOR)"],
            ["Activation in Learning", "Hard-limit signum y = sgn(v) ∈ {−1, +1}", "Linear transfer function y = f(v) = v (continuous)"],
            ["Learning Rule", "Perceptron learning rule (discrete misclassification update)", "LMS / Widrow-Hoff / Delta rule (gradient descent on MSE)"],
            ["Non-Linearly Separable Data (e.g., XOR)", "Waits for error = 0, which NEVER happens → infinite loop!", "LMS is more powerful: finds best minimum-error fit & ALWAYS converges (stops at error bound, given small enough η)"],
            ["Noise Sensitivity & Generalization", "Stops immediately upon 0 training error → patterns often sit close to boundary → sensitive to noise & weaker accuracy on strange test cases", "Minimizes continuous squared error over all patterns → better-positioned boundary & stronger error control"]
          ],
          captionPrefix: "الترجمة والشرح:",
          captionAr: "مقارنة `Slide 50` من أهم سلايدات الامتحان! رغم إن `Perceptron` و `ADALINE` الاتنين طبقة واحدة وما بيحلوش غير المسائل القابلة للفصل الخطي، إلا إن قاعدة `LMS` في `ADALINE` أقوى بكتير: لو البيانات غير قابلة للفصل الخطي زي `XOR`، البيرسبترون بيدخل في «حلقة لا نهائية» (`Infinite loop`) لأنه مستني صفر أخطاء، بينما `ADALINE` دايماً بتتقارب وتلاقي أفضل حل بأقل خطأ وتقف عند حد الخطأ المسموح! كمان البيرسبترون حساس للضوضاء (`Sensitive to noise`) وضعيف التعميم لأنه بيوقف أول ما يجيب صفر خطأ على التدريب حتى لو النقاط لازقة في حد القرار!"
        },
        {
          type: "definition",
          titleEn: "From Single-Layer to Multilayer Networks — MLP & Backpropagation Preview (Slides 51–52)",
          textEn: "• Perceptron and ADALINE have only one layer of adjustable weights → linear hyperplane boundary → solve AND/OR and fail on XOR.\n• ADALINE's LMS (delta) rule updates weights using the gradient of a differentiable error: Δw = η (d − y) x.\n• To learn non-linear boundaries (like XOR), we add hidden layers of non-linear, differentiable units: the Multilayer Perceptron (MLP).\n• Core Challenge: Hidden units have NO target values of their own!\n• Solution: Backpropagation uses the chain rule to send output error backward and compute the gradient for every weight, generalizing the delta rule.",
          arabicPrefix: "الترجمة والشرح:",
          arabicNote: "التمهيد لمحاضرة الأسبوع الجاي (`Slides 51–52`): عشان نتعلم حدود قرار غير خطية ونحل مشكلة `XOR`، لازم نضيف طبقات مخفية (`Hidden Layers`) من وحدات غير خطية وقابلة للتفاضل — ودي شبكة `Multilayer Perceptron (MLP)`. المشكلة إن الخلايا المخفية مالهاش قيم هدف (`No target values of their own`)! فجاءت خوارزمية `Backpropagation` تستخدم «قاعدة السلسلة» (`Chain Rule`) عشان ترجّع خطأ الطبقة الأخيرة لورا وتحسب التدرج لكل وزن كـ تعميم مباشر لقاعدة دلتا!"
        },
        {
          type: "formula",
          titleEn: "Backpropagation Generalization of the Delta Rule (Slide 51):",
          formula: "Output units:   δₖ = (dₖ − yₖ) f′(netₖ)\nHidden units:   δⱼ = f′(netⱼ) Σₖ δₖ wₖⱼ",
          latex: "\\delta_k = (d_k - y_k)\\, f'(\\text{net}_k), \\qquad \\delta_j = f'(\\text{net}_j) \\sum_{k} \\delta_k w_{kj}",
          noteAr: "احفظ المعادلتين دول من `Slide 51` للامتحان وللأسبوع الجاي: إشارة الخطأ `δₖ` لوحدات الخرج بتساوي فرق الهدف والفعلي مضروب في مشتقة دالة التنشيط `f′(netₖ)`؛ أما إشارة الخطأ `δⱼ` للوحدات المخفية فبتتجمع من أخطاء الطبقة التالية موزونة بأوزان الوصلات `Σₖ δₖ wₖⱼ` ومضروبة في `f′(netⱼ)`!"
        }
      ]
    }
  ],
  mcqs: [
    {
      num: 1,
      questionEn: "In the McCulloch-Pitts Threshold Logic Unit (TLU, 1943), how is the output yₖ defined, and what is the goal of pattern classification?",
      options: {
        A: "yₖ = vₖ (linear output); goal is to predict continuous stock prices",
        B: "yₖ = +1 if vₖ ≥ 0 else −1; goal is to cluster unlabeled data without categories",
        C: "yₖ = φ(wₖ₁x₁ + wₖ₂x₂ + θ) = 1 if vₖ ≥ 0 else 0; goal is to assign an object/event to one of pre-specified classes (e.g., Boolean functions, pixel patterns)",
        D: "yₖ = exp(vₖ) / Σ exp(vₘ); goal is to reduce input dimensionality"
      },
      answer: "C",
      hintAr: {
        questionExplain: "السؤال بيسأل عن نقطتين أساسيتين من `Slide 5`: (1) التعريف الرياضي لخرج وحدة العتبة المنطقية `TLU (McCulloch-Pitts 1943)`، و (2) إيه هو الهدف من «تصنيف الأنماط» (`Pattern Classification`) وأمثلته المذكورة في السلايد؟",
        conceptClue: "افتكر الفرق بين دوال التنشيط في المحاضرة: `TLU` بتستخدم دالة الخطوة (`Step`) اللي مخرجاتها ثنائية `{0, 1}` ومناسبة للبوابات المنطقية (`Boolean functions`) وأنماط البكسلات (`Pixel Patterns`)! وتصنيف الأنماط هو تعيين كائن أو حدث لواحدة من فئات محددة مسبقاً (`Pre-specified classes`).",
        watchOut: "ما تتلخبطش بين خرج الـ `TLU` (`0` و `1`) وبين خرج الـ `Perceptron` (`−1` و `+1`) أو `ADALINE` (خطي `vₖ`)!"
      },
      whyEn: "Slide 5: TLU computes yₖ = φ(vₖ) = φ(wₖ₁x₁ + wₖ₂x₂ + θ) = 1 if vₖ ≥ 0, else 0; pattern classification assigns an object/event to one of a set of pre-specified classes (Boolean functions, pixel patterns).",
      explanationAr: {
        questionExplain: "السؤال بيختبر فهمك الأساسي لنموذج `McCulloch-Pitts TLU (1943)` ومفهوم تصنيف الأنماط (`Pattern Classification`) في بداية المحاضرة السادسة (`Slide 5`).",
        summary: "في وحدة العتبة المنطقية `TLU` يكون الخرج `yₖ = φ(wₖ₁x₁ + wₖ₂x₂ + θ)` ويساوي `1` إذا كان `vₖ ≥ 0` و `0` إذا كان `vₖ < 0`؛ وهدف تصنيف الأنماط هو إسناد كائن أو حدث لإحدى الفئات المحددة مسبقاً مثل الدوال المنطقية وأنماط البكسلات.",
        details: [
          "معادلة `TLU` في `Slide 5`: بتجمع المدخلات مضروبة في أوزانها مع الانحياز `θ` (`vₖ = wₖ₁x₁ + wₖ₂x₂ + θ`)، وبعدين دالة العتبة `φ(vₖ)` بتطلع `1` لو `vₖ ≥ 0` و `0` لو `vₖ < 0`.",
          "تعريف تصنيف الأنماط (`Pattern Classification`): إسناد كائن مادي أو حدث (`Physical object or event`) لواحدة من مجموعة فئات محددة مسبقاً (`Pre-specified classes / categories`).",
          "الأمثلة المذكورة حرفياً في `Slide 5`: الدوال المنطقية (`Boolean functions` مثل `AND` و `OR`) وأنماط البكسلات (`Pixel Patterns`)."
        ],
        whyOthersWrong: "• الاختيار (A): غلط لأن `yₖ = vₖ` وتوقع أسعار الأسهم يخص الوحدة الخطية (`ADALINE` / `Regression`) وليس `TLU`.\n• الاختيار (B): غلط لأن `{−1, +1}` هو خرج البيرسبترون (`Signum`)، وكمان الـ `Clustering` لبيانات غير موسومة ده `Unsupervised Learning` مش تصنيف لفئات محددة مسبقاً.\n• الاختيار (D): غلط لأن الصيغة الأسية دي هي دالة `Softmax` وتقليل الأبعاد مهمة غير خاضعة للإشراف (`PCA`)."
      }
    },
    {
      num: 2,
      questionEn: "In the AND problem (Slide 6) using a TLU with weights w₁₁ = w₁₂ = 1 and y = φ(w₁₁x₁ + w₁₂x₂ + θ), which conditions must θ satisfy, and what value is chosen in the slide?",
      options: {
        A: "2 + θ ≥ 0, 1 + θ < 0, and θ < 0  ⇒  −2 ≤ θ < −1 (e.g., θ = −1.5)",
        B: "2 + θ < 0, 1 + θ ≥ 0, and θ < 0  ⇒  θ = −0.5",
        C: "2 + θ ≥ 0, 1 + θ ≥ 0, and θ < 0  ⇒  θ = −0.5",
        D: "2 + θ ≥ 0, 1 + θ ≥ 0, and θ ≥ 0  ⇒  θ = +1.5"
      },
      answer: "A",
      hintAr: {
        questionExplain: "مسألة بوابة `AND` من `Slide 6`: الأوزان مثبتة عند `w₁₁ = w₁₂ = 1`، والخرج `y = φ(x₁ + x₂ + θ)`. إيه المتباينات اللي لازم يحققها الانحياز `θ` عشان الخلية تنفذ بوابة `AND`، وإيه القيمة اللي اختارها السلايد؟",
        conceptClue: "عوض بالحالات الأربعة في جدول الحقيقة لبوابة `AND`: الحالة الوحيدة اللي ناتجها `1` هي `(1, 1)` (لازم `1 + 1 + θ ≥ 0`)، أما `(1, 0)` و `(0, 1)` و `(0, 0)` فكلهم لازم يطلعوا `0` (يعني ناتج الجمع أقل تماماً من `0`). حل المتباينات وشوف `θ` لازم تقع بين أنهي رقمين!",
        watchOut: "فرق كويس بين شروط بوابة `AND` وشروط بوابة `OR`! في `OR` الحالتين `(1, 0)` و `(0, 1)` ناتجهم `1` (فـ `θ = −0.5` تحل `OR`)، لكن في `AND` ناتجهم `0`!"
      },
      whyEn: "Slide 6: For AND with w₁₁ = w₁₂ = 1, (1,1) gives 2 + θ ≥ 0, (1,0)/(0,1) give 1 + θ < 0, and (0,0) gives θ < 0, so −2 ≤ θ < −1 (slide selects θ = −1.5).",
      explanationAr: {
        questionExplain: "السؤال بيختبر اشتقاق قيمة الانحياز `θ` لحل بوابة `AND` المنطقية باستخدام وحدة `TLU` بأوزان `w₁₁ = w₁₂ = 1` كما في `Slide 6`.",
        summary: "لتحقيق جدول حقيقة `AND` يجب أن يتحقق `2 + θ ≥ 0` و `1 + θ < 0` و `θ < 0` معاً، وهو ما يعني `−2 ≤ θ < −1`، والقيمة المختارة في السلايد هي `θ = −1.5`.",
        details: [
          "عند `(1, 1)`: نريد `y = 1` ← `φ(2 + θ) = 1` ← إذن `2 + θ ≥ 0` ومنها `θ ≥ −2`.",
          "عند `(1, 0)` و `(0, 1)`: نريد `y = 0` ← `φ(1 + θ) = 0` ← إذن `1 + θ < 0` ومنها `θ < −1`.",
          "عند `(0, 0)`: نريد `y = 0` ← `φ(θ) = 0` ← إذن `θ < 0` (متحقق تلقائياً ما دامت `θ < −1`).",
          "بدمج الشروط نجد `−2 ≤ θ < −1`، واختيار المنتصف `θ = −1.5` يعطي هامش أمان ممتاز: `2 − 1.5 = +0.5 ≥ 0` (`y=1`)، و `1 − 1.5 = −0.5 < 0` (`y=0`)، و `−1.5 < 0` (`y=0`)."
        ],
        whyOthersWrong: "• الاختيار (B): غلط لأن `2 + θ < 0` و `1 + θ ≥ 0` دي شروط `XOR` المتناقضة ومستحيل تتحقق بأي رقم.\n• الاختيار (C): غلط لأن `1 + θ ≥ 0` مع `θ = −0.5` بتخلي `(1, 0)` و `(0, 1)` يطلعوا `1` — يعني دي بوابة `OR` مش `AND`!\n• الاختيار (D): غلط لأن `θ = +1.5` بتخلي حتى `(0, 0)` تطلع `1`، فكل الحالات تبقى `1`!"
      }
    },
    {
      num: 3,
      questionEn: "Why can NO single-layer TLU (or single Perceptron) solve the XOR problem?",
      options: {
        A: "Because XOR has 4 inputs instead of 2 inputs",
        B: "Because the step function cannot output 0 and 1 simultaneously",
        C: "Because bias θ must always equal 0 in Boolean functions",
        D: "Because XOR requires 2 + θ < 0 and 1 + θ ≥ 0 simultaneously (a contradiction) — it is NOT linearly separable and needs 2 separating lines"
      },
      answer: "D",
      hintAr: {
        questionExplain: "سؤال جوهري من `Slides 7–8`: ليه مستحيل أي وحدة `TLU` منفردة أو `Perceptron` بطبقة واحدة تحل بوابة `XOR` المنطقية؟",
        conceptClue: "افتكر الإثبات الجبري في `Slide 7` والرسم الهندسي في `Slide 8`: جبرياً، النقطة `(1, 1)` لازم تطلع `0` (يعني `2 + θ < 0`) وفي نفس الوقت `(1, 0)` و `(0, 1)` لازم يطلعوا `1` (يعني `1 + θ ≥ 0`) — ده تناقض مستحيل! وهندسياً، النقاط المتقابلة قطرياً محتاجة خطين مش خط واحد.",
        watchOut: "ما تنخدعش بالإجابات السطحية زي عدد المدخلات أو شرط `θ = 0`؛ المشكلة في `XOR` هي مشكلة «عدم القابلية للفصل الخطي» (`Non-linear separability`)!"
      },
      whyEn: "Slides 7–8: With w₁₁ = w₁₂ = 1, XOR requires 2 + θ < 0 (θ < −2) and 1 + θ ≥ 0 (θ ≥ −1) simultaneously, which is impossible; geometrically XOR is not linearly separable and requires 2 lines.",
      explanationAr: {
        questionExplain: "السؤال بيختبر فهمك الرياضي والهندسي لعدم قدرة الشبكة أحادية الطبقة (`TLU / Perceptron`) على حل مشكلة `XOR` (`Slides 7–8`).",
        summary: "بوابة `XOR` غير قابلة للفصل الخطي (`Not Linearly Separable`): جبرياً تشترط `2 + θ < 0` و `1 + θ ≥ 0` معاً (تناقض مستحيل)، وهندسياً لا يمكن لخط مستقيم واحد فصل `(0,0)` و `(1,1)` عن `(1,0)` و `(0,1)` بل نحتاج خطين مستقيمين.",
        details: [
          "البرهان الجبري (`Slide 7`): عند `w₁₁ = w₁₂ = 1`، شرط `(1,1)→0` يفرض `θ < −2` بينما شرط `(1,0)→1` يفرض `θ ≥ −1`، ولا يوجد أي عدد حقيقي يحقق الشرطين معاً.",
          "البرهان الهندسي (`Slide 8`): على المستوى الثنائي `(x₁, x₂)`، نقاط الفئة `Y = 0` تقع عند `(0,0)` و `(1,1)` ونقاط الفئة `Y = 1` تقع عند `(1,0)` و `(0,1)` في وضع قطري متعاكس؛ أي خط مستقيم واحد سيترك نقطة على الجانب الخطأ.",
          "الحل اللي هتتعلمه في `MLP` (`Slide 51`): استخدام طبقة مخفية بحدين خطيين (خطين متوازيين) ثم دمجهما لإنتاج حدود قرار غير خطية تحل `XOR`."
        ],
        whyOthersWrong: "• الاختيار (A): غلط لأن `XOR` في المثال لها مدخلين اتنين فقط (`x₁, x₂`) تماماً زي `AND` و `OR`.\n• الاختيار (B): غلط لأن دالة العتبة فعلاً بتطلع `0` أو `1` حسب المدخل ونجحت بيها في `AND` و `OR`.\n• الاختيار (C): غلط لأن الانحياز `θ` مش لازم يساوي `0` أبداً (بل استخدمنا `θ = −1.5` في `AND`)."
      }
    },
    {
      num: 4,
      questionEn: "A threshold neuron takes binary inputs x₁, x₂ ∈ {0, 1} and computes y = φ(−30 + 20x₁ + 20x₂), where φ(v) = 1 if v ≥ 0 else 0. Which logical function does it compute?",
      options: {
        A: "OR",
        B: "AND",
        C: "XOR",
        D: "NAND"
      },
      answer: "B",
      hintAr: {
        questionExplain: "مسألة حسابية مباشرة من `Slide 9`: معاك خلية عصبية بتاخد مدخلين ثنائيين `{0, 1}` ومعادلتها `y = φ(−30 + 20x₁ + 20x₂)`. احسب الخرج للحالات الأربعة وحدد أنهي بوابة منطقية بتطابق جدول الحقيقة الناتج!",
        conceptClue: "عوض بالحالات الأربعة بالترتيب:\n• `(1, 1)` ← `−30 + 20 + 20 = ?`\n• `(1, 0)` ← `−30 + 20 + 0 = ?`\n• `(0, 1)` ← `−30 + 0 + 20 = ?`\n• `(0, 0)` ← `−30 = ?`\nشوف كام حالة طلعت أكبر من أو تساوي الصفر (`y = 1`) وطابقها بالبوابة المنطقية الصحيحة.",
        watchOut: "ما تحكمش على الأوزان الموجبة `+20` لوحدها وتقول دي `OR`! بص على الانحياز السالب الكبير `−30` — عشان تغلب الـ `−30` محتاج واحد بس من المدخلين ولا الاتنين مع بعض؟"
      },
      whyEn: "Slide 9: (1,1)→+10→1, (1,0)→−10→0, (0,1)→−10→0, (0,0)→−30→0 — which is the truth table of logical AND.",
      explanationAr: {
        questionExplain: "السؤال بينقل المثال المحلول في `Slide 9`: تحديد البوابة المنطقية التي تحسبها الخلية `y = φ(−30 + 20x₁ + 20x₂)` لمدخلات ثنائية `{0, 1}`.",
        summary: "بالتعويض بالأزواج الأربعة نجد أن الخرج يساوي `1` فقط عند `(1, 1)` ويساوي `0` في الحالات الثلاث الأخرى، وهو بالضبط جدول حقيقة بوابة `AND`.",
        details: [
          "عند `(x₁=1, x₂=1)`: `v = −30 + 20(1) + 20(1) = +10 ≥ 0` ← إذن `y = 1`.",
          "عند `(x₁=1, x₂=0)`: `v = −30 + 20(1) + 20(0) = −10 < 0` ← إذن `y = 0`.",
          "عند `(x₁=0, x₂=1)`: `v = −30 + 20(0) + 20(1) = −10 < 0` ← إذن `y = 0`.",
          "عند `(x₁=0, x₂=0)`: `v = −30 + 0 + 0 = −30 < 0` ← إذن `y = 0`. إذن الجدول هو `(1, 0, 0, 0)` = بوابة `AND`!"
        ],
        whyOthersWrong: "• الاختيار (A): غلط لأن بوابة `OR` بتطلع `1` عند `(1, 0)` و `(0, 1)` (ودي كانت هتحتاج انحياز زي `−10` بدل `−30`).\n• الاختيار (C): غلط لأن بوابة `XOR` مستحيل تتحسب بخلية خطية واحدة أصلاً.\n• الاختيار (D): غلط لأن `NAND` عكس `AND` بتطلع `(0, 1, 1, 1)` ودي بتحتاج أوزان سالبة وانحياز موجب (مثل `+30 − 20x₁ − 20x₂`)."
      }
    },
    {
      num: 5,
      questionEn: "For a 2-D decision boundary line w₁x₁ + w₂x₂ + θ = 0, what are its slope (gradient), x₂-intercept, and geometric relationship to the weight vector W = [w₁, w₂]ᵀ?",
      options: {
        A: "Slope = w₁/w₂; x₂-intercept = θ/w₂; parallel to W",
        B: "Slope = −w₂/w₁; x₂-intercept = −θ/w₁; parallel to W",
        C: "Slope = −w₁/w₂; x₂-intercept = −θ/w₂; perpendicular to W",
        D: "Slope = θ/w₁; x₂-intercept = w₁/w₂; perpendicular to W"
      },
      answer: "C",
      hintAr: {
        questionExplain: "سؤال هندسي مهم من `Slides 11–12`: لخط حد القرار في بُعدين `w₁x₁ + w₂x₂ + θ = 0`، إيه هو ميل الخط (`Slope / Gradient`)، وإيه تقاطعه مع محور `x₂` (`Intercept`)، وإيه علاقته الهندسية بمتجه الأوزان `W = [w₁, w₂]ᵀ`؟",
        conceptClue: "اعزل `x₂` في طرف لوحدها من المعادلة `w₁x₁ + w₂x₂ + θ = 0`: أولاً انقل `w₁x₁` و `θ` للطرف التاني بإشارة سالبة، ثم اقسم الطرفين على `w₂`! المعامل المضروب في `x₁` هو الميل والحد الثابت هو التقاطع. وبعدها افتكر علاقة المتجه `[w₁, w₂]ᵀ` بأي خط معادلته `w₁x₁ + w₂x₂ + θ = 0`!",
        watchOut: "الفخ الأشهر هو نسيان الإشارة السالبة عند نقل الحدود للطرف التاني، أو الخلط بين «موازي» (`Parallel`) و «عمودي» (`Perpendicular`)!"
      },
      whyEn: "Slides 11–12: Rearranging w₁x₁ + w₂x₂ + θ = 0 gives x₂ = −(w₁/w₂)x₁ − θ/w₂ (slope = −w₁/w₂, intercept = −θ/w₂), and the line is perpendicular to weight vector W = [w₁, w₂]ᵀ.",
      explanationAr: {
        questionExplain: "السؤال بيختبر خصائص خط حد القرار في بُعدين (`2-D Decision Surface`) من `Slides 11–12`: الميل والتقاطع وعلاقة الخط بمتجه الأوزان `W`.",
        summary: "بكتابة معادلة الخط `w₁x₁ + w₂x₂ + θ = 0` بصورة `x₂ = −(w₁/w₂)x₁ − θ/w₂` نجد أن الميل يساوي `−w₁/w₂` والتقاطع مع محور `x₂` يساوي `−θ/w₂`، والخط يكون دائماً عمودياً (`Perpendicular`) على متجه الأوزان `W = [w₁, w₂]ᵀ`.",
        details: [
          "الخطوة الجبرية (`Slide 12`): `w₂x₂ = −w₁x₁ − θ` ← بالقسمة على `w₂` نحصل على `x₂ = −(w₁/w₂)x₁ − (θ/w₂)`.",
          "بالمقارنة بصيغة المستقيم `y = mx + c`: الميل (`Slope / Gradient`) هو `−w₁/w₂`، ونقطة تقاطع محور `x₂` هي `−θ/w₂`.",
          "إثبات التعامد (`Slide 11`): ميل الخط هو `−w₁/w₂` بينما ميل متجه الأوزان `W = [w₁, w₂]ᵀ` هو `w₂/w₁`؛ حاصل ضرب الميلين يساوي `(−w₁/w₂) × (w₂/w₁) = −1`، إذن الخط عمودي تماماً على `W`!"
        ],
        whyOthersWrong: "• الاختيار (A): غلط بسبب نسيان الإشارات السالبة في الميل والتقاطع، ولأن الخط عمودي على `W` وليس موازياً له.\n• الاختيار (B): غلط لأنه قلب الكسرين (`w₂/w₁` و `θ/w₁`) وادّعى التوازي مع `W`.\n• الاختيار (D): غلط لأن صيغتي الميل والتقاطع غير صحيحتين جبرياً عند عزل `x₂`."
      }
    },
    {
      num: 6,
      questionEn: "What happens to a neuron's decision boundary when the bias θ = 0 (no bias), and why is adding a bias important?",
      options: {
        A: "The decision boundary MUST pass through the origin (0,0); adding a bias shifts it away from the origin to separate classes not on opposite sides of the origin",
        B: "The decision boundary becomes curved; adding a bias forces it to stay straight",
        C: "The decision boundary disappears completely; bias is required for weights to exist",
        D: "The decision boundary becomes perpendicular to the x₁-axis only"
      },
      answer: "A",
      hintAr: {
        questionExplain: "سؤال هندسي متكرر في `Slide 11` و `Slide 21`: إيه اللي بيحصل لحد القرار (`Decision Boundary`) لما نلغي الانحياز (`θ = 0` أو `b = 0`)، وإيه الفائدة العملية من إضافة الانحياز للخلية العصبية؟",
        conceptClue: "عوض بـ `θ = 0` في معادلة الخط `w₁x₁ + w₂x₂ + θ = 0` ثم عوض بالنقطة `(x₁, x₂) = (0, 0)` — هل النقطة دي بتحقق المعادلة دايماً؟ ده معناه إن الخط مجبر يمر بفين؟ ودلوقتي فكر: إيه اللي يحصل لما نضيف `θ ≠ 0`؟",
        watchOut: "إضافة الانحياز بتعمل إزاحة (`Shift`) للخط المستقيم بس — مش بتحوله لمنحنى (`Curved`)! الخط بيفضل خط مستقيم في الحالتين."
      },
      whyEn: "Slides 11 & 21: If bias θ = 0, the decision surface passes through the origin; adding a bias shifts the line away from the origin so the neuron can separate classes not on opposite sides of the origin.",
      explanationAr: {
        questionExplain: "السؤال بيختبر الفهم الهندسي لدور الانحياز (`Bias θ`) كما ورد في `Slide 11` وتكرر في مثال البيرسبترون بدون انحياز في `Slide 21`.",
        summary: "عندما يكون الانحياز `θ = 0` يمر سطح القرار حتماً بنقطة الأصل `(0, 0)`؛ وإضافة الانحياز تُزيح حد القرار بعيداً عن نقطة الأصل لتمكين الخلية من فصل فئتين لا تقعان على جانبين مختلفين من نقطة الأصل.",
        details: [
          "عند `θ = 0` تصبح المعادلة `w₁x₁ + w₂x₂ = 0`، وهي تتحقق دائماً عند `(0, 0)` مهما تغيرت الأوزان `w₁, w₂` (يعني تقدر تلف الخط حوالين الأصل بس، مش تحركه!).",
          "في مثال `Slide 21`: لما أزلنا الانحياز وتبقى المعاملين `w₁₁, w₁₂` فقط، نص السلايد صراحة: `By removing the bias we are left with a network whose decision boundary must pass through the origin`.",
          "عملياً، في مسائل زي بوابة `AND` كل النقاط في الربع الأول ومش على جانبين متقابلين من `(0, 0)`، فبدون انحياز مستحيل فصل `(1, 1)` عن باقي النقاط!"
        ],
        whyOthersWrong: "• الاختيار (B): غلط لأن حد القرار لخلية خطية واحدة بيفضل خط مستقيم سواء بوجود انحياز أو بدونه؛ الانحياز بيزيحه فقط ولا يحوله لمنحنى.\n• الاختيار (C): غلط لأن الخط لا يختفي عند `θ = 0` بل موجود ويمر بنقطة الأصل.\n• الاختيار (D): غلط لأن اتجاه الخط يتحدد بنسب الأوزان `w₁, w₂` وليس مقيداً بالتعامد مع محور `x₁`."
      }
    },
    {
      num: 7,
      questionEn: "In Slide 13's example, a separating straight line passes through (0, 6) and (6, 0) to separate 'yes' points (3,4), (6,1) from 'no' points (4,1), (1,2). What is its hyperplane equation?",
      options: {
        A: "x₁ − x₂ − 6 = 0",
        B: "x₁ + x₂ + 6 = 0",
        C: "6x₁ + 6x₂ − 1 = 0",
        D: "x₁ + x₂ − 6 = 0"
      },
      answer: "D",
      hintAr: {
        questionExplain: "مسألة حسابية مباشرة من `Slide 13`: خط مستقيم فاصل بيمر بالنقطتين `(0, 6)` و `(6, 0)` عشان يفصل نقطتي `yes` `(3,4), (6,1)` عن نقطتي `no` `(4,1), (1,2)`. إيه معادلة الـ `Hyperplane` القياسية للخط ده؟",
        conceptClue: "تقدر تحلها بطريقتين: (1) الطريقة المباشرة: احسب الميل `Slope = (6 − 0) / (0 − 6)` والتقاطع مع `x₂` هو `6`، فـ `x₂ = (Slope)x₁ + 6` ثم انقل كل الحدود في طرف واحد. (2) طريقة التحقق السريع: عوض بالنقطتين `(0, 6)` و `(6, 0)` في كل اختيار — المعادلة الصحيحة لازم تطلع `0` عند النقطتين!",
        watchOut: "خد بالك من الإشارات لما تنقل `−x₁` و `+6` من الطرف اليمين للطرف الشمال (`x₂ = −x₁ + 6` ← إشارة `x₁` بتقلب موجب وإشارة `6` بتقلب سالب)!"
      },
      whyEn: "Slide 13: Slope = (6−0)/(0−6) = −1 and x₂-intercept = 6, so x₂ = −x₁ + 6, which rearranges to x₁ + x₂ − 6 = 0.",
      explanationAr: {
        questionExplain: "السؤال بينقل المثال المحلول في `Slide 13` لإيجاد معادلة الخط الفاصل المار بنقطتي المحاور `(0, 6)` و `(6, 0)`.",
        summary: "الميل يساوي `(6 − 0)/(0 − 6) = −1` وتقاطع محور `x₂` يساوي `6`، إذن `x₂ = −x₁ + 6`، وبنقل الحدود لطرف واحد نحصل على معادلة المستوى الفائق `x₁ + x₂ − 6 = 0`.",
        details: [
          "حساب الميل: `Slope = (6 − 0) / (0 − 6) = −1`.",
          "تقاطع محور `x₂` هو `6` ← إذن معادلة المستقيم هي `x₂ = −x₁ + 6` ← ومنها `x₁ + x₂ − 6 = 0` (`w₁ = 1, w₂ = 1, θ = −6`).",
          "التحقق على نقاط المثال: عند `(3, 4)` الناتج `3+4−6 = +1 ≥ 0` (`yes`)، وعند `(6, 1)` الناتج `+1 ≥ 0` (`yes`)؛ بينما عند `(4, 1)` الناتج `−1 < 0` (`no`)، وعند `(1, 2)` الناتج `−3 < 0` (`no`)."
        ],
        whyOthersWrong: "• الاختيار (A): غلط لأن عند `(0, 6)` يعطي `0 − 6 − 6 = −12 ≠ 0`، فهو لا يمر بالنقطة `(0, 6)`.\n• الاختيار (B): غلط لأن عند `(0, 6)` و `(6, 0)` يعطي `+12 ≠ 0` بسبب خطأ في إشارة الحد الثابت.\n• الاختيار (C): غلط لأن الخط ده يقطع المحورين عند `(1/6, 0)` و `(0, 1/6)` وليس عند `6`."
      }
    },
    {
      num: 8,
      questionEn: "According to the Unit Notation table (Slide 15), how are bias b and threshold θ related, and how do TLU and Perceptron outputs differ?",
      options: {
        A: "b = +θ; TLU outputs {−1, +1} while Perceptron outputs {0, 1}",
        B: "b = −θ; TLU uses step {0, 1} while Perceptron uses sign {−1, +1} (same hyperplane, only output labels differ)",
        C: "b = 1/θ; TLU uses sigmoid while Perceptron uses linear output y = v",
        D: "b = −θ; TLU and Perceptron produce completely different hyperplanes"
      },
      answer: "B",
      hintAr: {
        questionExplain: "سؤال توحيد الرموز من `Slide 15`: إيه العلاقة الدقيقة بين الانحياز `b` والعتبة `θ` (في الصيغتين `Σ wᵢxᵢ + b ≥ 0` و `Σ wᵢxᵢ ≥ θ`)، وإيه الفرق بين خرج `TLU` وخرج `Perceptron`؟",
        conceptClue: "ابدأ من المتباينة `Σ wᵢxᵢ ≥ θ` وانقل `θ` للطرف الشمال ← هتطلع `Σ wᵢxᵢ − θ ≥ 0`! قارنها بـ `Σ wᵢxᵢ + b ≥ 0` عشان تستنتج `b` بدلالة `θ` فوراً. وبعدين افتكر: هل تغيير التسمية من `{0, 1}` إلى `{−1, +1}` بيغير معادلة الحد الفاصل `v = 0` ولا لأ؟",
        watchOut: "ما تعكسش مخرجات `TLU` مع `Perceptron`! `TLU` بوابة منطقية (`0 / 1`)، والبيرسبترون دالة إشارة (`−1 / +1`)."
      },
      whyEn: "Slide 15: Σ wᵢxᵢ ≥ θ is equivalent to Σ wᵢxᵢ + b ≥ 0 with b = −θ; TLU outputs {0, 1} (step) while Perceptron outputs {−1, +1} (sign) with the exact same hyperplane.",
      explanationAr: {
        questionExplain: "السؤال بيختبر فهمك لجدول الرموز الموحد في `Slide 15`، وخصوصاً العلاقة الجبرية بين `b` و `θ` والفرق بين `TLU` و `Perceptron`.",
        summary: "صيغة الانحياز `Σ wᵢxᵢ + b ≥ 0` مكافئة تماماً لصيغة العتبة `Σ wᵢxᵢ ≥ θ` بالعلاقة `b = −θ`؛ و `TLU` تستخدم دالة الخطوة `{0, 1}` بينما البيرسبترون يستخدم دالة الإشارة `{−1, +1}` على نفس المستوى الفائق تماماً.",
        details: [
          "العلاقة بين `b` و `θ`: بنقل `θ` للطرف الأيسر في `Σ wᵢxᵢ ≥ θ` تصبح `Σ wᵢxᵢ + (−θ) ≥ 0`، إذن `b = −θ`.",
          "الـ `TLU` تستخدم دالة `step` (`1` لو `v ≥ 0` و `0` خلاف ذلك)، وده مناسب للدوال المنطقية (`Boolean functions`).",
          "البيرسبترون يستخدم دالة `sgn` (`+1` لو `v ≥ 0` و `−1` خلاف ذلك) مع أهداف `t ∈ {−1, +1}`؛ معادلة الفاصل `v = 0` لم تتغير إطلاقاً، فقط تسمية الفئة السالبة تغيرت من `0` إلى `−1`.",
          "باقي رموز `Slide 15`: الخطأ `e = t − y`، معدل التعلم `η` (بينما `α` تشير للزاوية)، `ADALINE` يستخدم `y = v`، و `MLP` يستخدم `sigmoid / tanh`."
        ],
        whyOthersWrong: "• الاختيار (A): غلط في نصّيه — العلاقة هي `b = −θ` مش `+θ`، وكمان عكس مخرجات `TLU` مع `Perceptron`.\n• الاختيار (C): غلط لأن `b ≠ 1/θ`، كما أن `sigmoid` يخص `MLP` و `y = v` يخص `ADALINE`.\n• الاختيار (D): غلط لأن السلايد يؤكد صراحة أن المستوى الفائق واحد (`The hyperplane is the same; only the output labels differ`)."
      }
    },
    {
      num: 9,
      questionEn: "What does Rosenblatt's Perceptron Convergence Theorem (1958, 1962) guarantee?",
      options: {
        A: "If a classification problem is linearly separable, the perceptron learning algorithm will converge to a solution in a finite number of steps",
        B: "The perceptron will always converge to zero error for any dataset, including XOR",
        C: "The perceptron requires an infinite number of epochs to converge even on AND",
        D: "The perceptron automatically finds the optimal number of hidden layers"
      },
      answer: "A",
      hintAr: {
        questionExplain: "السؤال بيسأل عن نص وضمان مبرهنة تقارب البيرسبترون (`Perceptron Convergence Theorem`) اللي أثبتها `Frank Rosenblatt (1958, 1962)` في `Slide 18`.",
        conceptClue: "المبرهنة دي فيها «شرط أساسي» (`If ...`) و «نتيجة مضمونة» (`Then ...`): إيه الشرط اللي لازم يتحقق في البيانات عشان نضمن التقارب، وهل التقارب بيتم في عدد منتهي (`Finite`) ولا لا نهائي من الخطوات؟",
        watchOut: "المبرهنة مش بتشتغل على «أي بيانات»! لو البيانات غير قابلة للفصل الخطي زي `XOR`، البيرسبترون مش هيتقارب أبداً."
      },
      whyEn: "Slide 18: Rosenblatt's Perceptron Convergence Theorem guarantees that if a problem is linearly separable, the perceptron will converge and learn in a finite number of steps.",
      explanationAr: {
        questionExplain: "السؤال بيختبر حفظك وفهمك الدقيق لمبرهنة تقارب البيرسبترون (`Perceptron Convergence Theorem`, `Slide 18`).",
        summary: "تضمن مبرهنة تقارب البيرسبترون (`Rosenblatt 1958, 1962`) أنه إذا كانت المسألة قابلة للفصل الخطي (`Linearly Separable`)، فإن خوارزمية تعلم البيرسبترون ستتقارب وتتعلم الحل الصحيح في عدد منتهي من الخطوات (`Finite number of steps`).",
        details: [
          "الشرط الحتمي للمبرهنة: قابلية البيانات للفصل الخطي (`Linear Separability`) — أي وجود مستوى فائق واحد على الأقل يفصل الفئتين تماماً.",
          "النتيجة المضمونة: بغض النظر عن الأوزان الابتدائية العشوائية `w(0)`، ستصل الخوارزمية لحل بصفر أخطاء بعد عدد محدود `n` من التكرارات.",
          "في المقابل (`Slide 26`): إذا لم يتحقق شرط القابلية للفصل الخطي، ينهار الضمان ولن تتوقف الخوارزمية أبداً عند صفر أخطاء."
        ],
        whyOthersWrong: "• الاختيار (B): غلط فادح لأن البيرسبترون يفشل تماماً في `XOR` ويدخل في حلقة لا نهائية ولا يصل لصفر أخطاء.\n• الاختيار (C): غلط لأن المبرهنة تثبت التقارب في عدد «منتهي» (`Finite`) وليس لا نهائياً من الخطوات.\n• الاختيار (D): غلط لأن البيرسبترون شبكة أحادية الطبقة بدون أي طبقات مخفية أصلاً."
      }
    },
    {
      num: 10,
      questionEn: "In the Perceptron Convergence Algorithm (Slide 20), when are weights updated, what is the update formula, and what defines convergence?",
      options: {
        A: "Updated on every pattern even when yᵢ = tᵢ; wᵢ₊₁ = wᵢ − η(t − y)Xᵢ; stops after 1 epoch",
        B: "Updated only when yᵢ = tᵢ; wᵢ₊₁ = wᵢ + η yᵢ Xᵢ; stops when weights reach 0",
        C: "Updated only when yᵢ ≠ tᵢ using wᵢ₊₁ = wᵢ + η(t − y)Xᵢ; converges when an entire epoch produces zero error (no weight changes for all training patterns)",
        D: "Updated once per epoch using MSE; converges when learning rate η reaches 1"
      },
      answer: "C",
      hintAr: {
        questionExplain: "السؤال بيختبر خطوات خوارزمية تقارب البيرسبترون (`Slide 20`) بالكامل: إمتى بنعدّل الأوزان؟ وإيه معادلة التعديل؟ وإيه هو تعريف التقارب (`Convergence`) اللي بنوقف عنده التدريب؟",
        conceptClue: "راجع الخطوات 4 و 5 و 6 في `Slide 20`: لو الخرج طلع صح (`yᵢ = tᵢ`) الخوارزمية بتعمل `do nothing`! التعديل بيحصل بس لما يكون فيه خطأ (`yᵢ ≠ tᵢ`) بإضافة `η (t − y) Xᵢ` (لاحظ إشارة `+` لأن `e = t − y`). والتقارب بيتحقق لما تمر دورة كاملة (`Epoch`) من غير ولا غلطة واحدة!",
        watchOut: "انتبه لإشارة التعديل: هي `+ η (t − y) Xᵢ` مش `− η (t − y) Xᵢ`! لأن لو `t = +1` و `y = −1` يبقى `t − y = +2` فبنجمع على الوزن عشان نزود `wᵀX` ويقرب من الموجب."
      },
      whyEn: "Slide 20: If yᵢ ≠ tᵢ, update wᵢ₊₁ = wᵢ + η(t − y)Xᵢ (else do nothing); convergence is reached when a complete epoch produces zero error (y = t and no weight changes for all training patterns).",
      explanationAr: {
        questionExplain: "السؤال بيختبر الخطوات التفصيلية لخوارزمية تقارب البيرسبترون ومعيار التوقف (`Convergence Criterion`) في `Slide 20`.",
        summary: "في خوارزمية البيرسبترون تُحدَّث الأوزان فقط عند حدوث خطأ (`yᵢ ≠ tᵢ`) بالقاعدة `wᵢ₊₁ = wᵢ + η(t − y)Xᵢ`، ويتحقق التقارب عندما تمر دورة تدريب كاملة (`Epoch`) بصفر أخطاء دون أي تغير في الأوزان.",
        details: [
          "شرط التعديل (الخطوة 5): `if yᵢ ≠ tᵢ` نحدّث الأوزان بـ `wᵢ₊₁ = wᵢ + Δwᵢ = wᵢ + η(t − y)Xᵢ`؛ `else do nothing` (لا نغير شيئاً لو التصنيف صحيح).",
          "التعريف الثلاثي المتكافئ للتقارب في `Slide 20`: (1) دورة لا تنتج أي خطأ، (2) تصنيف كل متجهات التدريب بشكل صحيح `y = t` بنفس متجه الأوزان `w(n)`، (3) عدم حدوث أي تعديل للأوزان في الخطوة 5 لكل الأنماط.",
          "لاحظ إن معدل التعلم المعتاد في البيرسبترون (`Slide 19`) هو `0 < η ≤ 1`."
        ],
        whyOthersWrong: "• الاختيار (A): غلط في ثلاث حاجات — لا نعدّل عند `yᵢ = tᵢ`، الإشارة `+` مش `−`، ولا نتوقف تلقائياً بعد دورة واحدة.\n• الاختيار (B): غلط لأنه عكس شرط التحديث (نعدّل عند الخطأ مش الصواب) وكتب معادلة غير صحيحة.\n• الاختيار (D): غلط لأن التحديث بالـ `MSE` ومرة كل دورة يخص `Batch ADALINE` وليس خوارزمية تقارب البيرسبترون."
      }
    },
    {
      num: 11,
      questionEn: "A no-bias perceptron has current weights w = [−0.5, 0.2], learning rate η = 0.25, and receives training sample X = [2, 1] with desired target t = +1. Using y = sgn(wᵀX) and w(new) = w + η(t − y)X, what is w(new)?",
      options: {
        A: "[−0.5, 0.2]",
        B: "[0.0, 0.45]",
        C: "[−1.5, −0.3]",
        D: "[0.5, 0.7]"
      },
      answer: "D",
      hintAr: {
        questionExplain: "مسألة حسابية تطبيقية على قاعدة تعلم البيرسبترون (`Slides 20–21`): معانا بيرسبترون بدون انحياز أوزانه `w = [−0.5, 0.2]` ومعدل التعلم `η = 0.25`، واستقبل المدخل `X = [2, 1]` بهدف `t = +1`. احسب الخرج `y` أولاً ثم طبّق قاعدة تحديث الأوزان لحساب `w(new)`.",
        conceptClue: "امشِ على ثلاث خطوات بالظبط:\n1) احسب `v = wᵀX = (−0.5)(2) + (0.2)(1)`.\n2) طبّق دالة الإشارة `y = sgn(v)` (`+1` لو `v ≥ 0`، و `−1` لو `v < 0`).\n3) بما إن `y ≠ t`، احسب `t − y` (انتبه! `1 − (−1)` مش بيساوي `1`!) ثم اضربه في `η` وفي `X` واجمعه على `w`.",
        watchOut: "فخ كلاسيكي قاتل في حسابات البيرسبترون: لما `t = +1` و `y = −1`، الفرق `t − y` بيساوي `+1 − (−1) = +2` مش `+1`! لو نسيت إشارة السالب هيطلعلك نص مقدار التعديل بس!"
      },
      whyEn: "v = (−0.5)(2) + (0.2)(1) = −0.8 < 0 ⇒ y = −1. Error e = t − y = 1 − (−1) = 2. Δw = 0.25 × 2 × [2, 1] = [1.0, 0.5], so w(new) = [−0.5, 0.2] + [1.0, 0.5] = [0.5, 0.7].",
      explanationAr: {
        questionExplain: "السؤال بيختبر التطبيق الرقمي الدقيق لخطوات خوارزمية البيرسبترون (`Slides 20–21`) مع الانتباه لإشارة دالة `signum` وحساب الفرق `t − y`.",
        summary: "المدخل الصافي `v = −0.8 < 0` يعطي خرجاً `y = −1`، إذن الخطأ `t − y = 1 − (−1) = 2`، ومقدار التعديل `Δw = 0.25 × 2 × [2, 1] = [1.0, 0.5]`، وبجمعه على `w` نحصل على `w(new) = [0.5, 0.7]`.",
        details: [
          "الخطوة 1 — حساب `v = wᵀX`: `v = (−0.5)(2) + (0.2)(1) = −1.0 + 0.2 = −0.8`.",
          "الخطوة 2 — حساب الخرج `y = sgn(−0.8)`: بما أن `−0.8 < 0` إذن `y = −1` (مخالف للهدف `t = +1`).",
          "الخطوة 3 — حساب التعديل `Δw = η(t − y)X`: هنا `t − y = (+1) − (−1) = +2` ← إذن `Δw = 0.25 × 2 × [2, 1] = 0.5 × [2, 1] = [1.0, 0.5]`.",
          "الخطوة 4 — الأوزان الجديدة: `w(new) = [−0.5, 0.2] + [1.0, 0.5] = [0.5, 0.7]`. وللتحقق: `w(new)ᵀX = 0.5(2) + 0.7(1) = +1.7 ≥ 0 ⇒ y = +1 = t` ✓!"
        ],
        whyOthersWrong: "• الاختيار (A): غلط لأن الأوزان تفضل كما هي فقط لو `y = t`، وهنا حدث خطأ تصنيف (`y = −1 ≠ +1`).\n• الاختيار (B): فخ نسيان العامل `2`! الناتج `[0.0, 0.45]` بيطلع لو حسبت `t − y = 1` بدل `1 − (−1) = 2`.\n• الاختيار (C): فخ عكس الإشارة! الناتج `[−1.5, −0.3]` بيطلع لو طرحت `Δw` بدل ما تجمعه (يعني استخدمت `w − Δw` بالغلط)."
      }
    },
    {
      num: 12,
      questionEn: "How many categories can a multiple-output perceptron with S bipolar output neurons represent in binary vector coding, and how does \"1-of-M\" (one-vs-all) coding represent Class 3 among 5 classes?",
      options: {
        A: "2 × S categories; Class 3 is coded as (1, 1, 1, 0, 0)",
        B: "2ˢ categories; Class 3 is coded as (0, 0, 1, 0, 0) or (−1, −1, 1, −1, −1)",
        C: "S² categories; Class 3 is coded as (0, 0, 3, 0, 0)",
        D: "S categories only; Class 3 is coded as (1, 1, −1, 1, 1)"
      },
      answer: "B",
      hintAr: {
        questionExplain: "سؤال مزدوج من `Slides 24–25`: (1) لو عندنا بيرسبترون بـ `S` خلية خرج (كل خلية بتطلع `−1` أو `+1`)، يقدر يمثل كام فئة بالترميز الثنائي؟ و (2) إزاي بنمثل الفئة التالتة (`Class 3`) من بين `5` فئات باستخدام ترميز `1-of-M` (`one-vs-all`)؟",
        conceptClue: "فكر ببساطة: كل خلية خرج لها حالتين (`−1` أو `+1`)، فلما يكون عندنا `S` خلايا يبقى عدد التركيبات الممكنة `2 × 2 × ... × 2` (`S` مرة) — يعني كام؟ (جرّبها على مثال السلايد `S = 2` ← `4` فئات!). أما في ترميز `1-of-M` فالفئة الصحيحة فقط بتاخد `1` وكل الباقي بياخد `0` أو `−1`.",
        watchOut: "ما تتلخبطش بين `2 × S` و `2ˢ`! عند `S = 3` مثلاً `2³ = 8` فئات مش `6` فئات، وكمان في `1-of-M` الفئة رقم `3` بتحط `1` في الموضع التالت بس!"
      },
      whyEn: "Slides 24–25: S bipolar output neurons give 2ˢ possible categories (e.g., S=2 gives 4 codes); in 1-of-M coding for 5 classes, Class 3 has 1 in position 3 and 0 or −1 elsewhere: (0,0,1,0,0) or (−1,−1,1,−1,−1).",
      explanationAr: {
        questionExplain: "السؤال بيختبر قدرتك على حساب سعة التصنيف في البيرسبترون متعدد المخارج وفهم ترميز `1-of-M` (`Slides 24–25`).",
        summary: "البيرسبترون المزود بـ `S` خلية خرج ثنائية القطب يمثل حتى `2ˢ` فئة، وفي ترميز `1-of-M` لخمس فئات تُرمّز الفئة الثالثة بالمتجه `(0, 0, 1, 0, 0)` أو `(−1, −1, 1, −1, −1)`.",
        details: [
          "سعة الترميز الثنائي (`Slide 24`): لأن كل عنصر في متجه الخرج يأخذ قيمتين (`−1` أو `+1`)، فعدد الفئات الممكنة هو `2ˢ`؛ ومثال السلايد: لـ `S = 2` نحصل على `2² = 4` فئات بأكواد `(1,1), (1,−1), (−1,1), (−1,−1)`.",
          "ترميز `1-of-M` أو `one-vs-all` (`Slide 25`): نضع `1` في خانة الفئة الصحيحة فقط ونضع `0` (أو `−1`) في جميع الخانات الأخرى.",
          "في مثال التعرف على `5` وجوه (`Slide 25`)، الفئة `Class 3` كودها `0 0 1 0 0` أو `−1 −1 1 −1 −1`."
        ],
        whyOthersWrong: "• الاختيار (A): غلط لأن عدد الفئات `2ˢ` (أسّي) مش `2 × S` (خطي)، وكود `1-of-M` يحتوي على `1` واحد فقط وليس ثلاثة.\n• الاختيار (C): غلط لأن عدد الفئات ليس `S²`، والخانة الصحيحة تأخذ القيمة `1` دائماً وليس رقم الفئة `3`.\n• الاختيار (D): غلط لأن السعة بالترميز الثنائي `2ˢ` وليس `S`، كما أن الكود عكس قيمة الفئة الصحيحة وجعلها `−1` والباقي `1`!"
      }
    },
    {
      num: 13,
      questionEn: "What happens if the Perceptron Learning Rule is applied to a dataset with NO separating hyperplane, and what two stopping remedies are stated in Slide 26?",
      options: {
        A: "It never reaches 100% accuracy and loops forever; remedies: (1) set a maximum limit on iterations, or (2) include an error bound (an idea developed in ADALINE)",
        B: "It automatically adds a hidden layer to separate the data",
        C: "It stops after 10 iterations and outputs the exact global minimum MSE",
        D: "It switches automatically from signum to Softmax activation"
      },
      answer: "A",
      hintAr: {
        questionExplain: "السؤال بيسأل عن القيد الأساسي لقاعدة تعلم البيرسبترون في `Slide 26`: إيه اللي بيحصل لما ندرب البيرسبترون على بيانات ملهاش مستوى فائق فاصل (غير قابلة للفصل الخطي)، وإيه الحلين العمليين المذكورين لإيقاف التدريب؟",
        conceptClue: "افتكر شرط توقف البيرسبترون في `Slide 20`: لازم دورة كاملة بصفر أخطاء! لو مفيش خط بيفصل البيانات، هل الشرط ده هيتحقق يوماً؟ لأ! فعشان الخوارزمية ما تلفش للأبد، إيه القيدين اللي بنضيفهم (والثاني منهم هو الفكرة اللي اتطورت في `ADALINE`)؟",
        watchOut: "البيرسبترون خوارزمية بسيطة ثابتة المعمارية — ما بتضيفش طبقات مخفية ولا بتغير دالة التنشيط من نفسها!"
      },
      whyEn: "Slide 26: Without a separating hyperplane, the perceptron never reaches 100% accuracy; we must either (1) limit the number of iterations or (2) include an error bound (as developed in ADALINE).",
      explanationAr: {
        questionExplain: "السؤال بيختبر فهمك لحدود قاعدة تعلم البيرسبترون (`Limit of Perceptron Learning Rule`, `Slide 26`) والحلول المقترحة لعدم توقفها على البيانات غير القابلة للفصل الخطي.",
        summary: "عند عدم وجود مستوى فائق فاصل لا يصل البيرسبترون أبداً إلى تصنيف `100%` صحيح ويدخل في حلقة لا نهائية؛ ولإيقافه نضيف حداً أقصى لعدد التكرارات أو حداً مقبولاً للخطأ (`Error Bound`) وهي الفكرة التي طُوِّرت في `ADALINE`.",
        details: [
          "السبب: شرط توقف البيرسبترون القياسي هو `error = 0` على جميع أنماط التدريب، وهو شرط مستحيل التحقق على بيانات غير قابلة للفصل الخطي.",
          "الحل الأول (`Max iterations`): وضع سقف لعدد الدورات/التكرارات لضمان إنهاء الخوارزمية حتماً.",
          "الحل الثاني (`Error bound`): السماح بالتوقف فور هبوط نسبة الأخطاء عن حد محدد — ودي البذرة المباشرة لفكرة `ADALINE` (`Slides 26 & 50`)."
        ],
        whyOthersWrong: "• الاختيار (B): غلط لأن البيرسبترون لا يعدّل معماريته ولا يضيف طبقات مخفية تلقائياً.\n• الاختيار (C): غلط لأن البيرسبترون لا يوقف نفسه بعد 10 تكرارات ولا يحسب أو يضمن القاع العالمي لـ `MSE`.\n• الاختيار (D): غلط لأن دالة التنشيط ثابتة (`signum`) ولا تتحول تلقائياً لـ `Softmax`."
      }
    },
    {
      num: 14,
      questionEn: "Which statement accurately describes Error-Correcting Learning and the FOUR state-space elements associated with a Learning Curve (Slides 27–29)?",
      options: {
        A: "Open-loop unsupervised learning; elements are Input, Hidden, Output, and Bias",
        B: "Closed-loop feedback starting at global minimum; elements are Precision, Recall, F1, and Accuracy",
        C: "Closed-loop feedback moving step-by-step from arbitrary initial error toward global minimum (e.g., LMS & Backpropagation); 4 elements: Initial state, Goal state, Evaluation/cost/loss function, and Operators",
        D: "Random search with no cost function; elements are AND, OR, XOR, and NOT"
      },
      answer: "C",
      hintAr: {
        questionExplain: "سؤال بيجمع `Slides 27–29`: إيه الوصف الصحيح للتعلم بتصحيح الخطأ (`Error-Correcting Learning`) وأمثلته، وإيه هي الأربعة عناصر اللي بتمثل مسألة التعلم ومنحنى التعلم (`Learning Curve`) في فضاء الحالات؟",
        conceptClue: "افتكر إن تصحيح الخطأ نظام تغذية راجعة بحلقة مغلقة (`Closed-loop feedback`) بيبدأ من نقطة خطأ عشوائية (من الأوزان الابتدائية) ويتحرك خطوة بخطوة نحو أقل خطأ، ومن أمثلته `LMS` و `Backpropagation`. أما عناصر فضاء الحالات الأربعة في `Slide 28` فهي: حالة البداية، حالة الهدف، دالة التقييم/الخسارة، والمشغلات!",
        watchOut: "خد بالك من عكس البداية والنهاية! إحنا بنبدأ من خطأ عشوائي (`Arbitrary initial error`) ونتجه نحو القاع العالمي، مش بنبدأ من القاع العالمي!"
      },
      whyEn: "Slides 27–28: Error-correcting learning is closed-loop feedback from an arbitrary initial error toward a global minimum (LMS / delta rule & Backpropagation); learning curve state-space elements are Initial state, Goal state, Evaluation (cost/loss) function, and Operators.",
      explanationAr: {
        questionExplain: "السؤال بيختبر فهمك للتعلم بتصحيح الخطأ (`Slide 27`) وعناصر فضاء البحث الأربعة المرتبطة بمنحنى التعلم (`Slide 28`).",
        summary: "التعلم بتصحيح الخطأ هو تعلم بتغذية راجعة بحلقة مغلقة يتحرك خطوة بخطوة من خطأ ابتدائي عشوائي نحو القاع العالمي (مثل `LMS` و `Backpropagation`)، وعناصره الأربعة في `Slide 28` هي: الحالة الابتدائية، حالة الهدف، دالة التقييم/الخسارة، والمشغلات (`Operators`).",
        details: [
          "في `Slide 27`: الخطأ الابتدائي يتحدد بالقيم العشوائية للأوزان الابتدائية، والخوارزمية تقلله تدريجياً عبر تغذية راجعة مغلقة؛ والمثالان هما `LMS (delta rule)` وتعميمها `Backpropagation (BP)`.",
          "في `Slide 28`: منحنى التعلم (`Learning Curve`) يعرض تطور الخطأ لنعرف هل الشبكة تتقدم في التعلم أم لا.",
          "العناصر الأربعة بالترتيب: (1) `Initial state`: أوزان عشوائية، (2) `Goal state`: أوزان تصغّر الخطأ، (3) `Evaluation function`: دالة الخطأ/الخسارة/التكلفة، (4) `Operators`: طريقة الانتقال من حالة لأخرى (خوارزمية التعلم)."
        ],
        whyOthersWrong: "• الاختيار (A): غلط لأن تصحيح الخطأ تعلم خاضع للإشراف بحلقة مغلقة (`Closed-loop`) وليس مفتوح الحلقة بدون إشراف، والعناصر المذكورة هي مكونات بنية الشبكة.\n• الاختيار (B): غلط لأنه لا يبدأ من القاع العالمي، و `Precision/Recall/F1` هي مقاييس تقييم وليس عناصر فضاء البحث في `Slide 28`.\n• الاختيار (D): غلط لأن التعلم ليس بحثاً عشوائياً بدون دالة تكلفة، و `AND/OR/XOR` بوابات منطقية."
      }
    },
    {
      num: 15,
      questionEn: "Among the FIVE important components of a neural network apart from neurons (Slide 31), which statement is TRUE about Hyperparameters and Optimization in Deep Learning?",
      options: {
        A: "Hyperparameters (learning rate, # of hidden layers) are learned automatically via backpropagation during training",
        B: "Hyperparameters (LR, momentum, # of hidden layers) are settled at first with NO training for them; deep learning NNs are trained using Stochastic Gradient Descent (SGD)",
        C: "Regularization increases overfitting while loss functions add non-linearity",
        D: "Activation functions replace the need for both loss functions and optimization algorithms"
      },
      answer: "B",
      hintAr: {
        questionExplain: "السؤال بيختبر قائمة الـ 5 مكونات الأساسية للشبكة العصبية بخلاف الخلايا نفسها (`Slide 31`)، وخصوصاً حقيقتين بارزتين عن الـ `Hyperparameters` وخوارزمية التحسين (`Optimization Algorithm`) في التعلم العميق.",
        conceptClue: "اسأل نفسك: هل معدل التعلم (`LR`) وعدد الطبقات المخفية بيتدربوا جوه الشبكة زي الأوزان، ولا بيتحددوا من الأول ومالهمش تدريب (`Settled at first. No training for them`)؟ وإيه اسم خوارزمية التحسين اللي السلايد قال إن شبكات التعلم العميق بتتدرب بيها؟",
        watchOut: "الفرق بين `Parameters` (الأوزان والانحيازات اللي بتتعلم بالتدريب) وبين `Hyperparameters` (الإعدادات اللي بتتحدد في البداية بدون تدريب) من أهم أسئلة امتحانات الديب ليرنينج!"
      },
      whyEn: "Slide 31: Hyperparameters (LR, momentum, # of hidden layers) are settled at first with NO training for them; deep learning NNs are trained using Stochastic Gradient Descent (SGD).",
      explanationAr: {
        questionExplain: "السؤال بيختبر المكونات الخمسة للشبكة العصبية (بخلاف الخلايا) في `Slide 31`: دوال التنشيط، دالة الخسارة، خوارزمية التحسين، المعاملات الفائقة (`Hyperparameters`)، وتقنيات التنظيم (`Regularization`).",
        summary: "المعاملات الفائقة (`Hyperparameters` مثل معدل التعلم والزخم وعدد الطبقات المخفية) تُحدد في البداية ولا يتم تدريبها داخل الشبكة، وتُدرَّب شبكات التعلم العميق باستخدام خوارزمية انحدار التدرج العشوائي (`SGD`).",
        details: [
          "الفرق الجوهري: الأوزان والانحيازات (`Weights & Biases`) تتعلم وتُحدَّث بخوارزمية التحسين لتقليل الخسارة؛ أما الـ `Hyperparameters` (`LR`, `Momentum`, `# of hidden layers`) فتُضبط مسبقاً قبل التدريب ولا يوجد تدريب لها (`No training for them`).",
          "الجملة النصية في `Slide 31`: `Deep learning neural networks are trained using the stochastic gradient descent optimization algorithm`.",
          "بقية المكونات الخمسة: `Activation functions` تضيف اللاخطية، `Loss function` تقيس مدى جودة تطابق الشبكة مع بيانات التدريب، و `Regularization techniques` تمنع فرط التخصيص (`Over-fitting`)."
        ],
        whyOthersWrong: "• الاختيار (A): غلط تماماً — اللي بيتعلم بـ `Backpropagation` هو الأوزان والانحيازات مش الـ `Hyperparameters`!\n• الاختيار (C): غلط لأن `Regularization` بتـ «تمنع» الـ `Overfitting` مش بتزوده، وإضافة اللاخطية وظيفة دوال التنشيط مش دالة الخسارة.\n• الاختيار (D): غلط لأن المكونات الخمسة متكاملة وكل مكون له دور مستقل لا يُغني عن الآخر."
      }
    },
    {
      num: 16,
      questionEn: "Why is Cross-Entropy preferred over MSE for classification with sigmoid or softmax outputs (Slide 33)?",
      options: {
        A: "Because MSE can only be computed for Boolean functions",
        B: "Because Cross-Entropy does not require target labels t",
        C: "Because Cross-Entropy forces all outputs to equal 0 or −1",
        D: "Because with sigmoid/softmax + Cross-Entropy, ∂L/∂z = y − t, so learning does NOT slow down when the output saturates (unlike MSE with sigmoid)"
      },
      answer: "D",
      hintAr: {
        questionExplain: "سؤال مهم جداً من `Slide 33`: ليه في مسائل التصنيف مع مخرجات `Sigmoid` أو `Softmax` بنفضل دالة خسارة `Cross-Entropy` على `MSE`؟ إيه الميزة الرياضية في التدرج `∂L/∂z`؟",
        conceptClue: "افتكر عيب `MSE` مع `Sigmoid`: لما الخرج يتشبع (يقرب جداً من `0` أو `1` حتى لو غلطان!)، مشتقة `Sigmoid` اللي هي `y(1−y)` بتقرب من الصفر فالتعلم بيقف أو يبطّأ جداً! أما مع `Cross-Entropy` فالمشتقة `y(1−y)` بتختصر من البسط والمقام فيتبقى تعبير بسيط جداً للتدرج `∂L/∂z` لا يحتوي على عامل التشبع!",
        watchOut: "ما تختارش إن `Cross-Entropy` ما بتحتاجش `target labels` — دي دالة خسارة في التعلم الخاضع للإشراف ومبنية مباشرة على مقارنة `y` مع `t`!"
      },
      whyEn: "Slide 33: Pairing sigmoid/softmax with cross-entropy yields ∂L/∂z = y − t, avoiding learning slowdown when outputs saturate (a known weakness of MSE + sigmoid).",
      explanationAr: {
        questionExplain: "السؤال بيختبر السبب الرياضي والعملي لتفضيل دالة خسارة `Cross-Entropy` على `MSE` في مسائل التصنيف (`Slide 33`).",
        summary: "عند اقتران `Sigmoid` أو `Softmax` مع `Cross-Entropy` يصبح التدرج بالنسبة للمدخل قبل التنشيط `∂L/∂z = y − t` فقط، فلا يتباطأ التعلم عند تشبع المخرجات — بخلاف `MSE` مع `Sigmoid`.",
        details: [
          "متى نستخدم `MSE`؟ `MSE` مناسب لمسائل الانحدار (`Regression`) والمخرجات الخطية مثل `ADALINE`.",
          "ضعف `MSE + Sigmoid`: عند اشتقاق `½(y − t)²` بالنسبة لـ `z` نحصل على `(y − t) · y(1 − y)`؛ فإذا كان الخرج متشبعاً (`y ≈ 0` أو `y ≈ 1`) حتى لو الخطأ كبير، فإن `y(1 − y) ≈ 0` فيتلاشى التدرج ويتباطأ التعلم بشدة!",
          "قوة `Cross-Entropy`: عند اشتقاق `L` بالنسبة لـ `z` يختصر العامل `y(1 − y)` تماماً ويتبقى `∂L/∂z = y − t`؛ كلما زاد الخطأ `|y − t|` زاد التدرج وتعلمت الشبكة بسرعة!"
        ],
        whyOthersWrong: "• الاختيار (A): غلط لأن `MSE` يُحسب لأي قيم حقيقية مستمرة (خاصة الانحدار و `ADALINE`) وليس للدوال المنطقية فقط.\n• الاختيار (B): غلط لأن `Cross-Entropy` تتطلب حتماً القيم المستهدفة `t` لحساب الخسارة.\n• الاختيار (C): غلط لأن مخرجات `Sigmoid` و `Softmax` احتمالات في `(0, 1)` وليست `{0, −1}`."
      }
    },
    {
      num: 17,
      questionEn: "Which pair correctly states the Binary Cross-Entropy (sigmoid output y ∈ (0,1), target t ∈ {0,1}) and Multi-Class Cross-Entropy (softmax outputs yₖ, one-hot targets tₖ) formulas (Slide 33)?",
      options: {
        A: "Binary: L = −[t log y + (1 − t) log(1 − y)];   Multi-class: L = −Σₖ tₖ log yₖ  where yₖ = exp(zₖ) / Σₘ exp(zₘ)",
        B: "Binary: L = ½(t − y)²;   Multi-class: L = Σₖ (tₖ − yₖ)",
        C: "Binary: L = +[t log y + (1 − t) log(1 − y)];   Multi-class: L = +Σₖ tₖ log yₖ",
        D: "Binary: L = −t · y;   Multi-class: L = −Σₖ yₖ / tₖ"
      },
      answer: "A",
      hintAr: {
        questionExplain: "سؤال قوانين مباشر من `Slide 33`: اختار الزوج الصحيح لمعادلتي (1) `Binary Cross-Entropy` مع مخرج `Sigmoid` وهدف `t ∈ {0, 1}`، و (2) `Multi-Class Cross-Entropy` مع مخرجات `Softmax` وأهداف `One-hot`.",
        conceptClue: "افتكر إشارة اللوغاريتم! لأن الاحتمال `y` محصور بين `0` و `1`، قيمة `log(y)` دايماً «سالبة»! وعشان الخسارة (`Loss`) تكون قيمة «موجبة» عايزين نصغّرها للصفر، لازم نحط إيه قدام القانون؟ وكمان في التصنيف متعدد الفئات بنضرب كل هدف `tₖ` في `log yₖ` ونجمع على كل الفئات `k`!",
        watchOut: "انتبه لإشارة اللوغاريتم! لو نسيت علامة السالب `−` قدام اللوغاريتم، الخسارة هتطلع رقم سالب وده خطأ رياضي شهير!"
      },
      whyEn: "Slide 33: Binary CE is L = −[t log y + (1 − t) log(1 − y)] and Multi-class CE is L = −Σₖ tₖ log yₖ with softmax yₖ = exp(zₖ) / Σₘ exp(zₘ).",
      explanationAr: {
        questionExplain: "السؤال بيختبر حفظك وفهمك لصيغتي دالة خسارة `Cross-Entropy` الثنائية ومتعددة الفئات كما وردتا في `Slide 33`.",
        summary: "صيغة `Binary Cross-Entropy` هي `L = −[t log y + (1 − t) log(1 − y)]`، وصيغة `Multi-Class Cross-Entropy` مع `Softmax` هي `L = −Σₖ tₖ log yₖ` حيث `yₖ = exp(zₖ) / Σₘ exp(zₘ)`.",
        details: [
          "ليه علامة السالب ضرورية؟ لأن `0 < y < 1` ← إذن `log(y) = ln(y) < 0` دائماً (حيث `log` في التعلم العميق تعني اللوغاريتم الطبيعي `ln` للأساس `e`)، فإشارة السالب تحوّل الخسارة إلى مقدار غير سالب (`L ≥ 0`).",
          "تتبع `Binary CE`: لما `t = 1` يتبقى `L = −ln(y)` (فلو `y → 1` الخسارة `→ 0`، ولو `y → 0` الخسارة `→ ∞`!)؛ ولما `t = 0` يتبقى `L = −ln(1 − y)`.",
          "تتبع `Multi-Class CE`: لأن `t` متجه `One-hot` (`1` للفئة الصحيحة فقط و `0` للباقي)، المجموع `−Σₖ tₖ ln yₖ` بيحتفظ فقط بـ `−ln(y(true))` للاحتمال اللي طلعته `Softmax` للفئة الصحيحة!"
        ],
        whyOthersWrong: "• الاختيار (B): غلط لأن `½(t − y)²` هي دالة `MSE` وليست `Cross-Entropy`.\n• الاختيار (C): غلط بسبب غياب الإشارة السالبة، مما يجعل قيمة الخسارة سالبة دائماً.\n• الاختيار (D): غلط لأن الصيغتين مختلقتان ولا تستخدمان اللوغاريتم (والقسمة على `tₖ = 0` غير معرّفة أصلاً!)."
      }
    },
    {
      num: 18,
      questionEn: "Who introduced ADALINE (Adaptive Linear Neuron) in 1960, what transfer function does it use during training, and what cost function does its LMS rule minimize?",
      options: {
        A: "Frank Rosenblatt; hard-limit signum y = sgn(v); minimizes discrete misclassification count",
        B: "McCulloch and Pitts; step function y ∈ {0, 1}; minimizes Binary Cross-Entropy",
        C: "Bernard Widrow & Marcian Hoff; linear transfer function y = f(v) = v; minimizes Mean Squared Error E(n) = (1/m) Σₚ ½(dᵖ − yᵖ)²",
        D: "Geoffrey Hinton; ReLU y = max(0, v); minimizes L1 absolute error"
      },
      answer: "C",
      hintAr: {
        questionExplain: "السؤال بيختبر بطاقة التعريف الكاملة لشبكة `ADALINE` من `Slides 34–36`: مين اللي قدمها سنة `1960`؟ وإيه دالة التنشيط المستخدمة فيها أثناء التعلم؟ وإيه دالة التكلفة اللي بتصغّرها قاعدة `LMS`؟",
        conceptClue: "فكّ الاختصارين نفسهم وهتجيب الإجابة على طول! `ADALINE` = `Adaptive LINEAR Neuron` (يعني دالة التحويل «خطية» `y = v`!)، و `LMS` = `Least MEAN SQUARE` (يعني بتصغّر متوسط مربع الخطأ `MSE`!)، والقاعدة دي معروفة تاريخياً باسم العالم وطالبه: `Widrow-Hoff algorithm`!",
        watchOut: "ما تخلطش بين مؤسس البيرسبترون (`Rosenblatt`, 1958) ومؤسسي `ADALINE` (`Widrow & Hoff`, 1960) ومؤسسي `TLU` (`McCulloch & Pitts`, 1943)!"
      },
      whyEn: "Slides 34–36: Introduced in 1960 by Bernard Widrow and Marcian Hoff, ADALINE uses a linear transfer function y = f(v) = v and minimizes Mean Squared Error E(n) = (1/m) Σₚ ½(dᵖ − yᵖ)² via LMS (Widrow-Hoff / delta rule).",
      explanationAr: {
        questionExplain: "السؤال بيختبر الحقائق الأساسية لمعمارية وتاريخ ودالة تكلفة شبكة `ADALINE` (`Slides 34–36`).",
        summary: "قدّم `Bernard Widrow` وطالبه `Marcian Hoff` شبكة `ADALINE` عام `1960`، وتعتمد على دالة تحويل خطية `y = f(v) = v` وتصغّر دالة متوسط مربع الخطأ (`MSE`): `E(n) = (1/m) Σₚ₌₁ᵐ ½(dᵖ − yᵖ)²` عبر خوارزمية `LMS` (قاعدة دلتا).",
        details: [
          "الخط الزمني الثلاثي المهم للامتحان: `McCulloch-Pitts TLU (1943)` ← `Rosenblatt Perceptron (1958, 1962)` ← `Widrow & Hoff ADALINE / LMS (1960)`.",
          "الأسماء الثلاثة المترادفة لنفس القاعدة (`Slide 34`): `Least Mean Square (LMS)` = `Widrow-Hoff algorithm` = `Delta rule`.",
          "معمارية `ADALINE` (`Slide 35`): تجمع `v = Σᵢ₌₀ᵐ xᵢwᵢ` وتمررها على دالة خطية `y = v` لحساب خطأ مستمر `eₖ(n) = dₖ(n) − yₖ(n)`، ومن ثم حساب `MSE` في `Slide 36`."
        ],
        whyOthersWrong: "• الاختيار (A): غلط لأنه يصف `Perceptron (1958)` لـ `Frank Rosenblatt` وليس `ADALINE`.\n• الاختيار (B): غلط لأن `McCulloch & Pitts (1943)` قدموا `TLU` الثابت بدون `Cross-Entropy`.\n• الاختيار (D): غلط لأن `ReLU` و `L1` لا تخص شبكة `ADALINE (1960)`."
      }
    },
    {
      num: 19,
      questionEn: "How does the error landscape of a linear ADALINE network compare to the error surface of general non-linear neural networks under Gradient Descent (Slides 37 & 40)?",
      options: {
        A: "ADALINE has infinitely many local minima, while general non-linear networks have only one global minimum",
        B: "ADALINE's error landscape has ONLY ONE minimum (a global minimum), whereas Gradient Descent on general non-linear surfaces can get stuck at a local minimum",
        C: "Neither ADALINE nor general networks have any minimum in weight space",
        D: "Gradient Descent guarantees finding the global minimum on all non-linear surfaces"
      },
      answer: "B",
      hintAr: {
        questionExplain: "سؤال مقارنة ذكي بين `Slide 37` و `Slide 40`: إيه شكل سطح الخطأ (`Error Landscape`) في فضاء الأوزان لشبكة `ADALINE` الخطية، وإزاي بيختلف عن أسطح الخطأ للشبكات غير الخطية العامة عند استخدام `Gradient Descent`؟",
        conceptClue: "افتكر إن دالة `MSE` لدالة خطية (`ADALINE`) هي معادلة من الدرجة التانية (قطع مكافئ / وعاء محدّب `Convex bowl`) — القطع المكافئ ليه كام قاع؟ قاع واحد بس (`Global Minimum`)! أما في الشبكات غير الخطية المعقدة (زي `Slide 27` و `Slide 40`) السطح فيه تموجات وتلال وقيعان كتير — فـ `Gradient Descent` ممكن يحصلها إيه؟",
        watchOut: "ما تقعش في فخ تعميم ضمان الـ `Global Minimum` على كل الشبكات! الضمان ده خاص بالأسطح المحدبة زي `ADALINE`، أما `Slide 40` فحذّر صراحة إن `Gradient Descent` في الحالة العامة ممكن تقف في `Local Minimum`."
      },
      whyEn: "Slides 37 & 40: Linear ADALINE MSE has only one minimum (the global minimum), while Gradient Descent in general does not always guarantee the global minimum and can get stuck in a local minimum.",
      explanationAr: {
        questionExplain: "السؤال بيختبر الربط بين طبيعة سطح الخطأ في `ADALINE` (`Slide 37`) وقيود `Gradient Descent` على الأسطح العامة (`Slide 40`).",
        summary: "سطح الخطأ في شبكة `ADALINE` الخطية له قاع واحد فقط هو «القاع العالمي» (`Global Minimum`)، بينما على الأسطح غير الخطية العامة لا تضمن `Gradient Descent` دائماً الوصول للقاع العالمي ويمكن أن تتوقف عند قاع محلي (`Local Minimum`).",
        details: [
          "في `Slide 37`: لأن خرج `ADALINE` خطي في الأوزان و `E` تربيعية (`MSE`)، السطح محدّب بالكامل وله نقطة صغرى وحيدة (`Only one minimum called the global minimum`).",
          "في `Slide 40`: نص السلايد صراحة: `Although this function does not always guarantee to find a global minimum and can get stuck at a local minimum` (عند التطبيق على دوال خطأ غير خطية عامة كما في `Slide 27`).",
          "لذلك في `ADALINE`، بشرط اختيار معدل تعلم صغير بما يكفي، هبوط التدرج مضمون أن يصل لأفضل حل ممكن (`Slide 50`)."
        ],
        whyOthersWrong: "• الاختيار (A): غلط لأنه عكس الحقيقتين تماماً!\n• الاختيار (C): غلط لأن دالة الخطأ التربيعية `E ≥ 0` لها حد أدنى دائماً.\n• الاختيار (D): غلط لأن `Slide 40` ينص صراحة أن `Gradient Descent` قد تعلق في قاع محلي (`Local minimum`) على الدوال غير الخطية."
      }
    },
    {
      num: 20,
      questionEn: "In Steepest Descent (Δw = −η · ∂E/∂w, Slides 39–40), which direction decreases error most rapidly, and how should w change when the slope ∂E/∂w is positive vs. negative?",
      options: {
        A: "Positive gradient direction; if ∂E/∂w > 0 increase w, if ∂E/∂w < 0 decrease w",
        B: "Zero gradient direction; always increase w regardless of slope sign",
        C: "Negative gradient direction; if ∂E/∂w > 0 increase w, if ∂E/∂w < 0 decrease w",
        D: "Negative gradient direction; if ∂E/∂w > 0 decrease w (Δw < 0), if ∂E/∂w < 0 increase w (Δw > 0)"
      },
      answer: "D",
      hintAr: {
        questionExplain: "سؤال أساسي على قانون الانحدار الأشد (`Steepest Descent`, `Slides 39–40`): `Δw = −η · ∂E/∂w`. أنهي اتجاه بيقلل الخطأ بأسرع ما يمكن، وإزاي المفروض نغير الوزن `w` لما الميل `∂E/∂w` يكون موجب مقابل لما يكون سالب؟",
        conceptClue: "عوض بإشارات بسيطة في القانون `Δw = −η · (∂E/∂w)` مع تذكر إن `η > 0` دايماً موجب:\n• لو `∂E/∂w > 0` (موجب) ← موجب × سالب = `Δw` سالب (يعني ننقص `w`!).\n• لو `∂E/∂w < 0` (سالب) ← سالب × سالب = `Δw` موجب (يعني نزود `w`!).\nوتخيل الكرة على حرف U: على اليمين الميل موجب فبتمشي شمال (تنقص `w`)، وعلى الشمال الميل سالب فبتمشي يمين (تزود `w`).",
        watchOut: "اقرأ العبارة للآخر! ممكن اختيار يبدأ صح بذكر اتجاه التدرج السالب (`Negative gradient direction`) لكنه يعكس اتجاه تغيير `w` في النص التاني من الجملة!"
      },
      whyEn: "Slides 39–40: Error decreases most rapidly in the negative gradient direction (Δw = −η ∂E/∂w): when slope ∂E/∂w > 0, Δw < 0 (decrease w); when slope ∂E/∂w < 0, Δw > 0 (increase w).",
      explanationAr: {
        questionExplain: "السؤال بيختبر فهمك الرياضي والهندسي لاتجاه الانحدار الأشد (`Steepest Descent`) وعلاقة إشارة الميل `∂E/∂w` بتحديث الوزن `w` (`Slides 39–40`).",
        summary: "الدالة تتناقص بأسرع معدل في اتجاه «التدرج السالب» (`−∂E/∂w`) وفقاً لـ `Δw = −η ∂E/∂w`: فإذا كان الميل موجباً (`∂E/∂w > 0`) نُنقِص `w` (`Δw < 0`)، وإذا كان الميل سالباً (`∂E/∂w < 0`) نزيد `w` (`Δw > 0`).",
        details: [
          "قاعدة التفاضل (`Slide 39`): أي دالة تتزايد بأسرع ما يمكن في اتجاه التدرج الموجب (`+gradient`)، وتتناقص بأسرع ما يمكن في اتجاه التدرج السالب (`−gradient`).",
          "عند `∂E/∂w > 0` (على يمين القاع): الصعود لليمين والهبوط لليسار ← `Δw = −η(+slope) < 0` ← ننقص `w` فنتحرك يساراً نحو القاع.",
          "عند `∂E/∂w < 0` (على يسار القاع): الهبوط لليمين ← `Δw = −η(−slope) > 0` ← نزيد `w` فنتحرك يميناً نحو القاع.",
          "عند القاع بالظبط: `∂E/∂w = 0` ← إذن `Δw = 0` وتستقر الأوزان!"
        ],
        whyOthersWrong: "• الاختيار (A): غلط لأن التحرك في اتجاه التدرج الموجب يُسمى `Gradient Ascent` وده بيزوّد الخطأ (للقمة) مش بيقلله!\n• الاختيار (B): غلط لأن زيادة `w` دائماً ستبعدنا عن القاع عندما نكون على يمينه.\n• الاختيار (C): غلط في نصّه التاني لأن `Δw = −η(∂E/∂w)` عكس إشارة الميل مش نفس إشارته."
      }
    },
    {
      num: 21,
      questionEn: "For a single training example in ADALINE with linear output yₖ = Σⱼ wₖⱼ xⱼ, error eₖ = dₖ − yₖ, and cost E(n) = ½ eₖ²(n), what is the derived LMS (delta) weight update rule (Slide 42)?",
      options: {
        A: "Δwₖⱼ = η (dₖ − yₖ) xⱼ",
        B: "Δwₖⱼ = −η (dₖ − yₖ) xⱼ",
        C: "Δwₖⱼ = ½ η (dₖ − yₖ)² xⱼ",
        D: "Δwₖⱼ = η (dₖ + yₖ) / xⱼ"
      },
      answer: "A",
      hintAr: {
        questionExplain: "سؤال اشتقاق قاعدة `LMS` من `Slide 42`: لمثال تدريبي واحد `E(n) = ½ eₖ²(n)` حيث `eₖ = dₖ − yₖ` و `yₖ = Σⱼ wₖⱼ xⱼ`، إيه الناتج النهائي لتحديث الوزن `Δwₖⱼ = −η ∂E/∂wₖⱼ`؟",
        conceptClue: "اعمل التفاضل في سطر واحد: مشتقة `½(d − y)²` بالنسبة لـ `w` هي `(d − y) × (−∂y/∂w)` = `−(d − y)x`. دلوقتي عوض بيها في `Δw = −η (∂E/∂w)` — السالب اللي في قانون `Gradient Descent` والسالب اللي طلع من تفاضل `(d − y)` يحصلهم إيه لما يتضربوا في بعض؟",
        watchOut: "انتبه لفخين في المشتقة: النص `½` بيطير مع أُسّ التربيع `2` عند التفاضل (فمفيش نص ولا تربيع في الناتج)، والسالب في سالب بيقلب موجب!"
      },
      whyEn: "Slide 42: ∂E/∂wₖⱼ = eₖ · (−xⱼ) = −(dₖ − yₖ)xⱼ, so Δwₖⱼ = −η ∂E/∂wₖⱼ = +η (dₖ − yₖ) xⱼ.",
      explanationAr: {
        questionExplain: "السؤال بيختبر اشتقاق قانون `LMS / Widrow-Hoff / Delta Rule` لمثال تدريبي واحد من `Slide 42`.",
        summary: "باشتقاق `E(n) = ½(dₖ − yₖ)²` نجد `∂E/∂wₖⱼ = −(dₖ − yₖ)xⱼ`، وبالتعويض في `Δw = −η ∂E/∂w` نحصل على قاعدة `LMS`: `Δwₖⱼ = η (dₖ − yₖ) xⱼ`.",
        details: [
          "الخطوة 1: `∂E/∂wₖⱼ = ½ · 2(dₖ − yₖ) · ∂(dₖ − yₖ)/∂wₖⱼ = (dₖ − yₖ) · (−∂yₖ/∂wₖⱼ)`.",
          "الخطوة 2: بما أن `yₖ = Σᵢ wₖᵢ xᵢ` خطي، إذن `∂yₖ/∂wₖⱼ = xⱼ`، فتصبح المشتقة `∂E/∂wₖⱼ = −(dₖ − yₖ)xⱼ`.",
          "الخطوة 3: بالتعويض في `Δwₖⱼ = −η · ∂E/∂wₖⱼ` تلغي الإشارتان السالبتان بعضهما فنحصل على `Δwₖⱼ = +η (dₖ − yₖ) xⱼ`!"
        ],
        whyOthersWrong: "• الاختيار (B): غلط لأنه نسي الإشارة السالبة الناتجة عن تفاضل `−yₖ`، ولو استخدم `−η(d−y)x` فالخطأ هيزيد بدل ما يقل!\n• الاختيار (C): غلط لأن مشتقة `½ e²` هي `e` بدون `½` وبدون تربيع.\n• الاختيار (D): غلط تماماً — القانون فيه طرح `(d − y)` وضرب في `xⱼ` وليس جمعاً ولا قسمة."
      }
    },
    {
      num: 22,
      questionEn: "What is the key difference between Batch Gradient Descent and Stochastic Gradient Descent (SGD / incremental GD), and why is SGD often preferred for large training sets (Slides 43–46)?",
      options: {
        A: "Batch GD updates after every single sample, while SGD scans the entire dataset before 1 update",
        B: "Batch GD scans the ENTIRE training set before taking 1 step (Δwᵢⱼ = η Σₚ (dᵢᵖ − yᵢᵖ)xⱼᵖ), whereas SGD updates per SINGLE sample (Δwᵢⱼ = η(dᵢᵖ − yᵢᵖ)xⱼᵖ) and gets close to the minimum much faster when m is large",
        C: "Batch GD is only for unsupervised learning, while SGD is only for linear classification",
        D: "SGD does not use a learning rate η, while Batch GD requires η = 0"
      },
      answer: "B",
      hintAr: {
        questionExplain: "السؤال بيقارن بين الطريقتين الأساسيتين لتطبيق `Gradient Descent` على مجموعة بيانات فيها `m` مثال (`Slides 43–46`): `Batch GD` مقابل `Stochastic GD (SGD / Incremental GD)`، وليه بنفضل `SGD` لما البيانات تكبر؟",
        conceptClue: "اربط الاسم بالعملية: `Batch` معناها «الدفعة الكاملة» (فـ `Batch GD` بيجمع `Σₚ₌₁ᵐ` على كل البيانات عشان يعمل تحديث واحد!)، أما `Stochastic / Incremental` معناها «تزايدي عينة بعينة» (بيحدث الأوزان فور كل مثال واحد). ولما `m` تبقى مليون مثال مثلاً، أنهي طريقة بتقرب أسرع بكتير من الحد الأدنى؟",
        watchOut: "ما تبدلش التعريفين ببعض! `Batch` = كل الأمثلة الـ `m` لخطوة واحدة؛ `SGD` = مثال واحد لكل خطوة."
      },
      whyEn: "Slides 43–46: Batch GD sums over all m examples before one update (costly for large m); SGD updates using each single training example and typically gets close to the minimum error much faster.",
      explanationAr: {
        questionExplain: "السؤال بيختبر المقارنة التفصيلية بين `Batch Gradient Descent` و `Stochastic Gradient Descent (SGD)` من `Slides 43–46`.",
        summary: "يمسح `Batch GD` جميع أمثلة التدريب الـ `m` قبل أخذ خطوة تحديث واحدة (`Δwᵢⱼ = η Σₚ (dᵢᵖ − yᵢᵖ)xⱼᵖ`) وهو مكلف عند كبر `m`، بينما يحدّث `SGD` الأوزان لكل مثال منفرد (`Δwᵢⱼ = η(dᵢᵖ − yᵢᵖ)xⱼᵖ`) فيقترب من الحد الأدنى أسرع بكثير في البيانات الضخمة.",
        details: [
          "معادلة `Batch GD` (`Slide 43`): `Δwᵢⱼ = −η ∇E(wᵢⱼ) = η Σₚ₌₁ᵐ (dᵢᵖ − yᵢᵖ) xⱼᵖ` — ينظر لكل مثال في مجموعة التدريب قبل خطوة واحدة.",
          "معادلة `SGD` / `Incremental GD` (`Slide 44`): جوه حلقة `for p = 1 to m` يحدّث فوراً بـ `Δwᵢⱼ = η (dᵢᵖ − yᵢᵖ) xⱼᵖ` لكل مثال منفرد.",
          "مقارنة الأداء (`Slide 46`): عندما يكون `m` كبيراً، مسح المجموعة كلها لخطوة واحدة عملية مكلفة جداً؛ لذا يُفضّل `SGD` لأنه يقترب من الحد الأدنى للخطأ أسرع بكثير."
        ],
        whyOthersWrong: "• الاختيار (A): غلط لأنه عكس تعريفي `Batch GD` و `SGD` تماماً.\n• الاختيار (C): غلط لأن كلاهما طريقتا تحسين للتعلم الخاضع للإشراف (والتعلم العميق عموماً) وليست `Batch GD` لـ `Unsupervised`.\n• الاختيار (D): غلط لأن كلا الطريقتين تستخدم معدل تعلم `η > 0` (لو `η = 0` الأوزان لن تتغير أبداً!)."
      }
    },
    {
      num: 23,
      questionEn: "Which list of properties correctly describes Mini-Batch SGD (Slides 47–48)?",
      options: {
        A: "Uses B = 1 example only; prevents GPU parallelization and requires tiny learning rates",
        B: "Uses all m examples; eliminates the need to compute gradients",
        C: "Uses a small portion of the training set (commonly B ≈ 100), computes ∂J/∂W = (1/B) Σₖ₌₁ᴮ ∂Jₖ/∂W, gives smoother convergence, allows larger learning rates, and parallelizes efficiently on GPUs",
        D: "Updates only the bias term while keeping all synaptic weights fixed"
      },
      answer: "C",
      hintAr: {
        questionExplain: "السؤال بيسأل عن خصائص ومميزات التدريب بالدفعات الصغيرة `Mini-Batch SGD` المذكورة في `Slides 47–48` (بما في ذلك سلايد `MIT 6.S191`).",
        conceptClue: "استرجع النقاط الأربعة الذهبية في `Slide 48` عن `Mini-batch`: حجم الدفعة الشائع كام (`B ≈ ?`)؟ إيه تأثيره على دقة تقدير التدرج وسلاسة التقارب؟ إيه تأثيره على حجم الـ `Learning Rate`؟ وإيه علاقته بالـ `GPUs`؟",
        watchOut: "فرق بين الثلاثة أحجام: `B = 1` ده `SGD` الفردي، `B = m` ده `Batch GD` الكامل، أما `Mini-Batch` فحجمه الشائع حوالي `100` مثال!"
      },
      whyEn: "Slides 47–48: Mini-batch SGD uses a small subset (commonly B ≈ 100), averages gradients (1/B) Σ ∂Jₖ/∂W for a more accurate estimate & smoother convergence, allows larger learning rates, and achieves fast GPU parallelization.",
      explanationAr: {
        questionExplain: "السؤال بيختبر فهمك لخوارزمية ومميزات `Mini-Batch SGD` كما وردت في `Slides 47–48`.",
        summary: "يستخدم `Mini-Batch SGD` جزءاً صغيراً من بيانات التدريب (شائعاً `B ≈ 100`) لحساب متوسط التدرج `(1/B) Σₖ₌₁ᴮ ∂Jₖ/∂W`، مما يمنح تقديراً أدق للتدرج وتقارباً أنعم، ويسمح بمعدلات تعلم أكبر، ويتيح التوازي السريع على كروت الـ `GPU`.",
        details: [
          "خوارزمية `MIT 6.S191` (`Slide 47`): نبدأ بأوزان عشوائية `~ N(0, σ²)`، وفي كل خطوة نختار دفعة من `B` نقطة ونحسب `∂J(W)/∂W = (1/B) Σₖ₌₁ᴮ ∂Jₖ(W)/∂W` ثم نحدّث `W ← W − η ∂J(W)/∂W`.",
          "الميزة الأولى (`Slide 48`): تقدير أدق للتدرج مقارنة بعينة واحدة ← تقارب أنعم (`Smoother convergence`) ويسمح بمعدلات تعلم أكبر (`Larger learning rates`).",
          "الميزة الثانية (`Slide 48`): تدريب سريع جداً لأنه يمكن تنفيذ حسابات الدفعة بالتوازي (`Parallelize computation`) وتحقيق تسريع هائل على الـ `GPUs`!"
        ],
        whyOthersWrong: "• الاختيار (A): غلط لأن `B = 1` هو `SGD` الفردي، و `Mini-batch` بالعكس يدعم توازي الـ `GPU` ويسمح بـ `LR` أكبر.\n• الاختيار (B): غلط لأن استخدام كل الأمثلة `m` هو `Batch GD`، وطبعاً لازم نحسب التدرجات.\n• الاختيار (D): غلط لأن التحديث يشمل جميع الأوزان والانحيازات `W` في الشبكة."
      }
    },
    {
      num: 24,
      questionEn: "Regarding the Convergence Phenomenon and choosing learning rate η in ADALINE (Slide 49), which statement is completely ACCURATE?",
      options: {
        A: "Too big η causes slow convergence; too small η causes wild oscillations",
        B: "η is strictly fixed at 5.0 and does not depend on the number of inputs m",
        C: "η is automatically learned by the LMS update rule, not a hyperparameter",
        D: "Too big η causes oscillation/non-convergence; too small η causes slow convergence; typical range is 0.01 < η < 1.0 (often start at 0.1), input rule of thumb 0.1/m < η < 1.0/m, common values 0.1, 0.01, 0.001"
      },
      answer: "D",
      hintAr: {
        questionExplain: "سؤال شامل لكل أرقام وقواعد اختيار معدل التعلم `η` في `ADALINE` من `Slide 49`: تأثير `η` الكبير جداً والصغير جداً، المدى المعتاد، قاعدة عدد المدخلات `m`، والقيم العملية الشائعة.",
        conceptClue: "تخيل خطوتك وأنت نازل الوادي: خطوة كبيرة جداً (`Too big`) هتخليك تعدي القاع وتتنطط يمين وشمال (`Oscillate / won't converge`)؛ خطوة صغيرة جداً (`Too small`) هتاخد وقت طويل جداً (`Slow`). وافتكر الأرقام في `Slide 49`: المدى `0.01` لـ `1.0`، البداية الشائعة `0.1`، والقاعدة مع عدد المدخلات `m` بتقسم على `m`!",
        watchOut: "ما تعكسش تأثير `Too big` مع `Too small`، وما تنساش إن `η` هو `Hyperparameter` بنختاره بالتجربة والخطأ مش بيتدرب بـ `LMS`!"
      },
      whyEn: "Slide 49: Too big η → oscillate & won't converge; too small η → slow convergence; typical range 0.01 < η < 1.0 (start at 0.1), rule of thumb 0.1/m < η < 1.0/m, common practical values 0.1, 0.01, 0.001.",
      explanationAr: {
        questionExplain: "السؤال بيختبر حفظك وفهمك الدقيق لظاهرة التقارب وقواعد اختيار معدل التعلم `η` في `Slide 49`.",
        summary: "معدل التعلم الكبير جداً يسبب تذبذباً وعدم تقارب، والصغير جداً يبطّئ التقارب؛ وهو معامل فائق يُختار بالتجربة والخطأ بمدى معتاد `0.01 < η < 1.0` (غالباً نبدأ بـ `0.1`)، وبقاعدة المدخلات `0.1/m < η < 1.0/m`، وأشهر قيمه العملية `0.1, 0.01, 0.001`.",
        details: [
          "سلوك التقارب: `Too big` ← النظام يتذبذب ولا يتقارب (`Oscillate and will not converge`)؛ `Too small` ← يستغرق وقتاً طويلاً جداً للتقارب.",
          "القواعد الرقمية في `Slide 49`: المدى المعتاد `0.01 < η < 1.0`، نقطة البداية المعتادة `0.1`، والقاعدة المعتمدة على عدد المدخلات `m` هي `0.1/m < η < 1.0/m` (لأن زيادة عدد المدخلات تزيد حجم المجموع الموزون فتتطلب خطوة أصغر).",
          "عملياً في التعلم العميق نجرّب غالباً القيم `0.1` أو `0.01` أو `0.001` لأنه `Hyperparameter` يحتاج تجريباً (`Trial and error`)."
        ],
        whyOthersWrong: "• الاختيار (A): غلط لأنه عكس أثر `η` الكبير مع أثر `η` الصغير تماماً.\n• الاختيار (B): غلط لأن `η = 5.0` أكبر بكثير من المدى المعتاد ويسبب تباعداً، كما أن قاعدة `0.1/m < η < 1.0/m` تعتمد مباشرة على `m`.\n• الاختيار (C): غلط لأن `η` هو `Hyperparameter` يُضبط مسبقاً بالتجربة والخطأ ولا تتعلمه قاعدة `LMS`."
      }
    },
    {
      num: 25,
      questionEn: "Comparing ADALINE vs. Perceptron and bridging to Multilayer Perceptrons (Slides 50–51), which statement is TRUE?",
      options: {
        A: "ADALINE solves XOR perfectly with 0 error, while Perceptron solves XOR only after 100 epochs",
        B: "Both are single-layer & limited to linearly separable problems, but on XOR ADALINE converges to the minimum-error fit while Perceptron loops forever; solving XOR requires an MLP with hidden layers trained by Backpropagation (δₖ = (dₖ − yₖ)f′(netₖ), δⱼ = f′(netⱼ) Σₖ δₖ wₖⱼ)",
        C: "Perceptron generalizes better than ADALINE because stopping at 0 training error eliminates noise sensitivity",
        D: "Hidden units in an MLP have known target values, so the simple LMS rule trains them without the chain rule"
      },
      answer: "B",
      hintAr: {
        questionExplain: "سؤال ختامي شامل يربط `Slide 50` (مقارنة `ADALINE` مع `Perceptron`) بـ `Slide 51` (الانتقال إلى `MLP` و `Backpropagation`): أي عبارة من الأربعة صحيحة بالكامل؟",
        conceptClue: "تحقق من الثلاث حقائق الحاسمة في آخر سلايدين:\n1) هل `ADALINE` تحل `XOR` بصفر خطأ؟ لأ! الاتنين طبقة واحدة؛ بس `ADALINE` بتقف عند أفضل حل بأقل خطأ بينما البيرسبترون بيدخل في حلقة لا نهائية.\n2) هل توقف البيرسبترون عند صفر خطأ تدريب بيخليه أقوى ولا «حساس للضوضاء»؟\n3) هل الخلايا المخفية في `MLP` ليها قيم هدف (`Targets`) ولا بنستخدم `Backpropagation` و `Chain Rule` بقوانين `δₖ` و `δⱼ`؟",
        watchOut: "فخ شائع جداً: بعض الطلبة بيفتكروا إن `ADALINE` بتحل `XOR` بصفر خطأ لمجرد إنها بتتقارب عليها! لأ — `ADALINE` ما بتقدرش تفصل `XOR` خطياً، هي بس بتلاقي أفضل خط بأقل خطأ ممكن وتقف بدل ما تلف للأبد!"
      },
      whyEn: "Slides 50–51: Both solve only linearly separable problems, but ADALINE converges to the best minimum-error solution on XOR while Perceptron loops infinitely; learning non-linear boundaries needs an MLP trained via Backpropagation generalizing the delta rule (δₖ = (dₖ − yₖ)f′(netₖ), δⱼ = f′(netⱼ) Σₖ δₖ wₖⱼ).",
      explanationAr: {
        questionExplain: "السؤال بيختبر استيعابك الشامل للمقارنة بين `ADALINE` و `Perceptron` (`Slide 50`) والجسر المفاهيمي والرياضي نحو `MLP` و `Backpropagation` (`Slide 51`).",
        summary: "كل من `Perceptron` و `ADALINE` محصور في المسائل القابلة للفصل الخطي، لكن على بيانات غير قابلة للفصل مثل `XOR` تتقارب `ADALINE` لأفضل حل بأقل خطأ بينما يدخل البيرسبترون في حلقة لا نهائية؛ ولحل `XOR` نضيف طبقات مخفية (`MLP`) ندرّبها بـ `Backpropagation` (`δₖ = (dₖ − yₖ)f′(netₖ)` و `δⱼ = f′(netⱼ) Σₖ δₖ wₖⱼ`).",
        details: [
          "مقارنة `Slide 50`: قاعدة `LMS` أقوى من قاعدة البيرسبترون لأنها تصغّر خطأً مستمراً وتتوقف عند حد خطأ محدد حتى على `XOR`؛ بينما البيرسبترون ينتظر `error = 0` فيعلق في حلقة لا نهائية.",
          "التعميم والضوضاء (`Slide 50`): توقف البيرسبترون فور بلوغ صفر خطأ على التدريب يجعل الأنماط قريبة جداً من حد القرار فيكون حساساً للضوضاء وضعيف الدقة على حالات الاختبار الجديدة.",
          "الانتقال لـ `MLP` (`Slide 51`): لأن الوحدات المخفية ليس لها قيم هدف خاصة بها (`No target values of their own`)، نستخدم `Backpropagation` مع قاعدة السلسلة (`Chain Rule`) لتعميم قاعدة دلتا عبر `δₖ = (dₖ − yₖ)f′(netₖ)` للمخرجات و `δⱼ = f′(netⱼ) Σₖ δₖ wₖⱼ` للوحدات المخفية."
        ],
        whyOthersWrong: "• الاختيار (A): غلط لأن لا `ADALINE` ولا `Perceptron` قادران على حل `XOR` بصفر خطأ (كلاهما أحادي الطبقة).\n• الاختيار (C): غلط لأن `Slide 50` يوضح العكس تماماً — توقف البيرسبترون عند صفر خطأ تدريب يجعله حساساً للضوضاء وأضعف في التعميم!\n• الاختيار (D): غلط لأن الوحدات المخفية «ليس» لها قيم هدف خاصة بها، ولهذا نحتاج حتماً لقاعدة السلسلة و `Backpropagation`."
      }
    }
  ]
});
