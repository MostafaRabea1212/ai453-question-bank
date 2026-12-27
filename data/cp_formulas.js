/* ============================================================================
   Computational Perception (AI453) — All-in-One Exam Formulas Cheat Sheet
   Lectures 1 – 8 (Synced 100% with the 24 Solved Problems in data/lecture1-8.js)
   ============================================================================ */

(function () {
  'use strict';

  window.SUBJECT_FORMULAS = window.SUBJECT_FORMULAS || {};

  window.SUBJECT_FORMULAS.cp = [
    {
      lectureNum: 1,
      lectureBadgeAr: 'المحاضرة 1',
      lectureTitleAr: 'ما هو الإدراك الحاسوبي (سلسلة الأخطاء وسلم الاستنتاج)',
      lectureTitleEn: 'What Computational Perception Is',
      formulas: [
        {
          problemId: '1.1',
          labelEn: 'Chain Reliability (Independent Pipeline Stages)',
          math: 'P_total = p₁ × p₂ × ... × p_k',
          latex: 'P_{\\text{total}} = \\prod_{i=1}^{k} p_i = p_1 \\cdot p_2 \\cdots p_k',
          noteAr: 'احتمال نجاح النظام الكلي يساوي حاصل ضرب دقة كل مرحلة. تحسين أضعف مرحلة (الأقل قيمة) يرفع الناتج أكثر من تحسين مرحلة قوية.'
        },
        {
          problemId: '1.1',
          labelEn: 'Expected Number of Wrong Decisions / Commands',
          math: 'Wrong = N × (1 − P_total)',
          latex: '\\text{Wrong} = N \\cdot (1 - P_{\\text{total}})',
          noteAr: 'لحساب عدد الأوامر أو القرارات الخاطئة المتوقعة من إجمالي N محاولة.'
        }
      ]
    },
    {
      lectureNum: 2,
      lectureBadgeAr: 'المحاضرة 2',
      lectureTitleAr: 'الإشارات والخصائص وأول مصنّف (Nyquist و 1-NN والمقاييس)',
      lectureTitleEn: 'Signals, Features and a First Classifier',
      formulas: [
        {
          problemId: '2.1',
          labelEn: 'Number of Captured Frames',
          math: 'N_frames = Duration (s) × fps',
          latex: 'N_{\\text{frames}} = T \\cdot f_s',
          noteAr: 'عدد الفريمات الملتقطة لحركة مدتها T ثانية بكاميرا سرعتها f_s فريم في الثانية.'
        },
        {
          problemId: '2.1',
          labelEn: 'Nyquist Sampling Rule & Practical Margin',
          math: 'f_s > 2 × f_max    (Practical margin: f_s ≥ 2.5 × f_max)',
          latex: 'f_s > 2 f_{\\max} \\qquad (\\text{Practical: } f_s \\ge 2.5 f_{\\max})',
          noteAr: 'معدل أخذ العينات يجب أن يكون أكبر من ضعف أعلى تردد في الإشارة لمنع التزييف (Aliasing).'
        },
        {
          problemId: '2.1',
          labelEn: 'Aliased (False) Frequency',
          math: 'f_alias = |f_signal − f_s|',
          latex: 'f_{\\text{alias}} = |f_{\\text{signal}} - f_s|',
          noteAr: 'عند أخذ عينات بمعدل أقل من Nyquist يظهر تردد بطيء وهمي لا يمكن لأي نموذج إصلاحه لاحقاً.'
        },
        {
          problemId: '2.2',
          labelEn: 'Euclidean Distance (1-NN Classifier)',
          math: 'd(x, y) = √( Σ (x_i − y_i)² )',
          latex: 'd(x, y) = \\sqrt{\\sum_{i=1}^{n} (x_i - y_i)^2}',
          noteAr: 'تُحسب المسافة الإقليدية بعد عمل توحيد للمقاييس (Scaling) حتى لا تطغى خاصية بأرقام كبيرة على باقي الخصائص.'
        },
        {
          problemId: '2.2',
          labelEn: 'Z-Score Feature Standardization (Scaling)',
          math: 'z = (x − μ) / σ ,   σ = √( Σ (x_i − μ)² / N )',
          latex: 'z = \\frac{x - \\mu}{\\sigma}, \\qquad \\sigma = \\sqrt{\\frac{1}{N}\\sum_{i=1}^{N}(x_i - \\mu)^2}',
          noteAr: 'يحوّل كل خاصية لمتوسط 0 وانحراف معياري 1 فتصبح جميع الخصائص على نفس المقياس العادل قبل حساب المسافة.'
        },
        {
          problemId: '2.3',
          labelEn: 'Precision, Recall (TPR) & Accuracy',
          math: 'Precision = TP / (TP + FP),   Recall = TP / (TP + FN),   Acc = (TP + TN) / N',
          latex: '\\text{Precision} = \\frac{TP}{TP + FP}, \\quad \\text{Recall} = \\frac{TP}{TP + FN}, \\quad \\text{Accuracy} = \\frac{TP + TN}{N}',
          noteAr: 'عندما يكون الحدث نادراً (Class Imbalance) تكون الـ Accuracy خادعة جداً؛ نستخدم Precision و Recall وعدد الإنذارات الكاذبة.'
        }
      ]
    },
    {
      lectureNum: 3,
      lectureBadgeAr: 'المحاضرة 3',
      lectureTitleAr: 'الخصائص البصرية والإضاءة والضوضاء',
      lectureTitleEn: 'Visual Features, Light and Noise',
      formulas: [
        {
          problemId: '3.1',
          labelEn: '3×3 Mean Filter vs. Median Filter',
          math: 'Mean = (Σ_{i=1}^9 I_i) / 9 ,    Median = 5th sorted pixel',
          latex: '\\text{Mean} = \\frac{1}{9}\\sum_{i=1}^{9} I_i, \\qquad \\text{Median} = \\text{sorted}[5]',
          noteAr: 'فلتر الوسيط (Median) يزيل ضوضاء الملح والفلفل (Salt & Pepper) ويحافظ على الحواف، بينما المتوسط (Mean) يطمس الحافة.'
        },
        {
          problemId: '3.1',
          labelEn: 'Vertical Edge Filter Response (Right − Left)',
          math: 'G_x = Σ_rows (I_right − I_left)',
          latex: 'G_x = \\sum_{\\text{rows}} (I_{\\text{right}} - I_{\\text{left}})',
          noteAr: 'قيمة موجبة كبيرة تعني حافة قوية تزداد فيها الإضاءة من اليسار إلى اليمين.'
        },
        {
          problemId: '3.2',
          labelEn: 'Lighting-Invariant Relative Contrast Ratio',
          math: 'Contrast Ratio = |I₂ − I₁| / ((I₁ + I₂) / 2)',
          latex: 'C = \\frac{|I_2 - I_1|}{(I_1 + I_2)/2}',
          noteAr: 'الفرق المطلق يتأثر بمستوى الإضاءة، أما النسبة (Ratio) فتبقى ثابتة تماماً مهما تغيرت الإضاءة.'
        },
        {
          problemId: '3.3',
          labelEn: 'Real-Time Per-Frame Time Budget',
          math: 't_budget = 1000 ms / fps',
          latex: 't_{\\text{budget}} = \\frac{1000\\text{ ms}}{\\text{fps}}',
          noteAr: 'يجب أن يكون مجموع أزمنة جميع مراحل المعالجة أقل من الميزانية الزمنية للفريم الواحد (مثلاً 33.3 ms عند 30 fps).'
        }
      ]
    },
    {
      lectureNum: 4,
      lectureBadgeAr: 'المحاضرة 4',
      lectureTitleAr: 'الوجوه والنقاط المرجعية والرمش ورفع اليد (IoU و NMS و EAR)',
      lectureTitleEn: 'Faces, Landmarks, Pose and Simple Rules',
      formulas: [
        {
          problemId: '4.1',
          labelEn: 'Intersection over Union (IoU) & NMS Rule',
          math: 'IoU = Area(A ∩ B) / (Area(A) + Area(B) − Area(A ∩ B))',
          latex: '\\text{IoU}(A, B) = \\frac{\\text{Area}(A \\cap B)}{\\text{Area}(A) + \\text{Area}(B) - \\text{Area}(A \\cap B)}',
          noteAr: 'في خوارزمية NMS نرتب المربعات تنازلياً حسب الثقة (Score)، نحتفظ بالأعلى، ونحذف أي مربع تداخله معه IoU > τ.'
        },
        {
          problemId: '4.2',
          labelEn: 'Eye Aspect Ratio (EAR) for Blink Detection',
          math: 'EAR = (v₁ + v₂) / (2 × w)',
          latex: '\\text{EAR} = \\frac{v_1 + v_2}{2w}',
          noteAr: 'نسبة الارتفاعين الرأسيين للعين على ضعف عرض العين. نسبة لا تتأثر بالبعد عن الكاميرا (Scale-Invariant)، وتُستخدم مع عتبتين (Hysteresis).'
        },
        {
          problemId: '4.3',
          labelEn: 'Frame Confirmation Delay',
          math: 'Delay (s) = N_confirm / fps',
          latex: '\\text{Delay} = \\frac{N_{\\text{confirm}}}{\\text{fps}}',
          noteAr: 'اشتراط استمرار الشرط لعدد N فريمات متتالية يقلل الإنذارات الكاذبة مقابل زيادة بسيطة محسوبة في التأخير.'
        }
      ]
    },
    {
      lectureNum: 5,
      lectureBadgeAr: 'المحاضرة 5',
      lectureTitleAr: 'النظرة والحركة والتتبع (المعايرة وفلتر التتبع)',
      lectureTitleEn: 'Gaze, Motion and Tracking',
      formulas: [
        {
          problemId: '5.1',
          labelEn: 'Linear Gaze Calibration & Visual Angle Error',
          math: 'b = (x₂ − x₁)/(v₂ − v₁),   a = x₁ − b·v₁,   x̂ = a + b·v',
          latex: 'b = \\frac{x_2 - x_1}{v_2 - v_1}, \\quad a = x_1 - b v_1, \\quad \\hat{x} = a + b v',
          noteAr: 'لتحويل الخطأ من بكسل إلى درجات: اضرب البكسل في (mm/px) ثم اقسم على (mm/degree). اختبر الدقة دائماً على نقاط خارج المعايرة.'
        },
        {
          problemId: '5.2',
          labelEn: 'Constant-Velocity Tracker: Predict, Correct & Velocity Update',
          math: 'x_pred = x_{t-1} + v_{t-1},   x̂_t = x_pred + k·(z_t − x_pred),   v_t = x̂_t − x_{t-1}',
          latex: '\\begin{aligned} x_{\\text{pred}} &= x_{t-1} + v_{t-1} \\\\ \\hat{x}_t &= x_{\\text{pred}} + k\\,(z_t - x_{\\text{pred}}) \\\\ v_t &= \\hat{x}_t - x_{t-1} \\end{aligned}',
          noteAr: 'معامل k الصغير (مثل 0.1) يعطي ثباتاً عالياً لكن تأخيراً عند الانعطاف، والكبير (مثل 0.9) يستجيب فوراً لكن يتأثر بالضوضاء.'
        },
        {
          problemId: '5.2',
          labelEn: 'Validation Gate (Outlier Rejection)',
          math: 'Accept measurement iff  |z_t − x_pred| ≤ Gate',
          latex: '|z_t - x_{\\text{pred}}| \\le G',
          noteAr: 'إذا كان القياس خارج البوابة نرفضه ونكمل التتبع بالتنبؤ (Coast) مع زيادة عدّاد الفريمات المفقودة.'
        }
      ]
    },
    {
      lectureNum: 6,
      lectureBadgeAr: 'المحاضرة 6',
      lectureTitleAr: 'الحركات عبر الزمن (التصويت بالأغلبية و DTW)',
      lectureTitleEn: 'Movements in Time',
      formulas: [
        {
          problemId: '6.1',
          labelEn: 'Majority-Vote Smoothing Delay & Window Bound',
          math: 'Delay ≈ N / 2 frames ,    N < 2 × L_shortest_event',
          latex: '\\text{Delay} \\approx \\frac{N}{2}, \\qquad N < 2 L_{\\min}',
          noteAr: 'حجم نافذة التصويت N يجب أن يكون أصغر من ضعف أقصر حدث حقيقي حتى لا يُلغى الحدث بالتصويت.'
        },
        {
          problemId: '6.2',
          labelEn: 'Dynamic Time Warping (DTW) Recurrence & Normalized Cost',
          math: 'D(i,j) = |a_i − b_j| + min(D(i−1,j), D(i,j−1), D(i−1,j−1)),   Cost_norm = D(M,N) / (M + N)',
          latex: 'D(i,j) = |a_i - b_j| + \\min\\big(D(i-1,j),\\; D(i,j-1),\\; D(i-1,j-1)\\big), \\qquad \\text{Cost}_{\\text{norm}} = \\frac{D(M,N)}{M + N}',
          noteAr: 'DTW يتحمل تسريع وتبطيء الحركة (تمديد الزمن)، لكنه يرفض الحركة المعكوسة الاتجاه بتكلفة عالية.'
        },
        {
          problemId: '6.3',
          labelEn: 'Sliding Window Step & Decision Latency',
          math: 'Step ≈ Window / 4 ,    Latency ≈ Window / 2 + Step',
          latex: '\\text{Step} \\approx \\frac{W}{4}, \\qquad \\text{Latency} \\approx \\frac{W}{2} + \\text{Step}',
          noteAr: 'نختار طول النافذة W مساوياً لأبطأ حركة، والخطوة ربع النافذة، ونضيف فترة وقف مؤقت (Cooldown) لمنع تكرار نفس الأمر.'
        }
      ]
    },
    {
      lectureNum: 7,
      lectureBadgeAr: 'المحاضرة 7',
      lectureTitleAr: 'الصوت والكلام والنبرة (SNR و VAD و WER)',
      lectureTitleEn: 'Sound, Speech and the Voice',
      formulas: [
        {
          problemId: '7.1',
          labelEn: 'Inverse-Square Sound Level Drop & SNR (dB)',
          math: 'Every 2× distance ⇒ −6 dB (Amplitude ÷ 2),    SNR = L_speech − L_noise',
          latex: 'L(d) = L(d_0) - 20\\log_{10}\\!\\left(\\frac{d}{d_0}\\right), \\qquad \\text{SNR} = L_{\\text{speech}} - L_{\\text{noise}}',
          noteAr: 'مضاعفة المسافة تقلل مستوى الصوت بمقدار 6 dB (وتخفض السعة للنصف)، ونصف المضاعفة يقلله 3 dB تقريباً.'
        },
        {
          problemId: '7.3',
          labelEn: 'Word Error Rate (WER)',
          math: 'WER = (S + D + I) / N × 100%',
          latex: '\\text{WER} = \\frac{S + D + I}{N} \\times 100\\%',
          noteAr: 'حيث S عدد الاستبدالات (Substitutions)، و D المحذوفات (Deletions)، و I الإضافات (Insertions)، و N عدد كلمات النص المرجعي الصحيح.'
        }
      ]
    },
    {
      lectureNum: 8,
      lectureBadgeAr: 'المحاضرة 8',
      lectureTitleAr: 'حساسات الحركة وإشارات الجسم (التسارع ومعدل الخطوات)',
      lectureTitleEn: 'Motion Sensors and Signals from the Body',
      formulas: [
        {
          problemId: '8.1',
          labelEn: 'Orientation-Invariant Acceleration Magnitude & Midpoint Threshold',
          math: '|a| = √(a_x² + a_y² + a_z²) ,    τ = (μ_1 + μ_2) / 2',
          latex: '|\\mathbf{a}| = \\sqrt{a_x^2 + a_y^2 + a_z^2}, \\qquad \\tau = \\frac{\\mu_1 + \\mu_2}{2}',
          noteAr: 'مقدار متجه التسارع لا يتغير أبداً عند قلب أو تدوير الهاتف، ولذلك يُستخدم للتمييز بين الوقوف والمشي بأمان.'
        },
        {
          problemId: '8.2',
          labelEn: 'Window Samples, Step Frequency & Steps Per Minute (SPM)',
          math: 'N_samples = f_s × T,    f_step = N_steps / T (Hz),    SPM = 60 × f_step',
          latex: 'N_{\\text{samples}} = f_s \\cdot T, \\qquad f_{\\text{step}} = \\frac{N_{\\text{steps}}}{T}, \\qquad \\text{SPM} = 60 \\cdot f_{\\text{step}}',
          noteAr: 'تأكد أيضاً أن معدل العينات يحقق Nyquist لتردد الخطوات والتفاصيل المطلوبة (f_s > 2 f_max)، واختر العتبات من بيانات التدريب فقط.'
        }
      ]
    }
  ];
})();
